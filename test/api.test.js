import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { createApp, conform } from '../server/app.js';
import { defaultContent } from '../server/default-content.js';
import { localize } from '../shared/languages.js';

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

async function start(t) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fagepage-'));
  const made = createApp({ dataDir });
  made.finish();
  const server = made.app.listen(0, '127.0.0.1');
  await new Promise((r) => server.once('listening', r));
  t.after(() => { server.close(); server.closeAllConnections(); fs.rmSync(dataDir, { recursive: true }); });
  const base = `http://127.0.0.1:${server.address().port}`;
  let cookie = '';
  const call = async (method, url, body, auth = true) => {
    const form = body instanceof FormData;
    const res = await fetch(base + url, {
      method,
      headers: { ...(auth && cookie ? { cookie } : {}), ...(body && !form ? { 'Content-Type': 'application/json' } : {}) },
      body: form ? body : body && JSON.stringify(body),
    });
    const set = res.headers.get('set-cookie');
    if (set && auth) cookie = set.split(';')[0];
    return { status: res.status, headers: res.headers, body: await res.json().catch(() => null) };
  };
  return { ...made, call, base, dataDir };
}
const image = (buf) => { const f = new FormData(); f.append('image', new Blob([buf]), 'x.png'); return f; };

test('chỉ tạo được mật khẩu bằng đúng mã và chỉ một lần', async (t) => {
  const { call, setupCode } = await start(t);
  assert.equal((await call('POST', '/api/setup', { code: 'sai', password: 'test-only-pass' })).status, 403);
  assert.equal((await call('POST', '/api/setup', { code: setupCode, password: 'ngan' })).status, 400);
  assert.equal((await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' })).status, 200);
  assert.equal((await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' })).status, 409);
});

test('mọi API quản trị đều cần đăng nhập', async (t) => {
  const { call } = await start(t);
  for (const [m, u] of [['PUT', '/content'], ['POST', '/upload'], ['POST', '/password'], ['GET', '/messages'], ['DELETE', '/messages/1']])
    assert.equal((await call(m, `/api/admin${u}`, m === 'GET' ? undefined : {})).status, 401, u);
});

test('lưu nội dung, tải ảnh lên và chặn file giả ảnh', async (t) => {
  const { call, setupCode, base, renderHtml } = await start(t);
  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  const up = await call('POST', '/api/admin/upload', image(PNG));
  assert.match(up.body.url, /^\/uploads\/.+\.webp$/);
  assert.equal((await fetch(base + up.body.url)).status, 200);
  assert.equal((await call('POST', '/api/admin/upload', image(Buffer.from('<svg onload=alert(1)></svg>')))).status, 400);
  assert.equal((await call('POST', '/api/admin/upload', image(Buffer.alloc(9 * 1024 * 1024)))).status, 413);

  const content = (await call('GET', '/api/content')).body;
  content.about.image = up.body.url;
  content.settings.brand = '</script><b>$&';
  content.la = 'bỏ';
  assert.equal((await call('PUT', '/api/admin/content', content)).status, 200);
  const saved = (await call('GET', '/api/content', undefined, false)).body;
  assert.equal(saved.about.image, up.body.url);
  assert.equal(saved.la, undefined);
  const html = renderHtml('<!--content-->');
  assert.equal(html.match(/<\/script>/g).length, 1);
});

test('đăng nhập sai nhiều lần thì bị khóa tạm', async (t) => {
  const { call, setupCode } = await start(t);
  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  assert.equal((await call('POST', '/api/login', { password: 'test-only-pass' }, false)).status, 200);
  for (let i = 0; i < 8; i++) assert.equal((await call('POST', '/api/login', { password: 'sai' }, false)).status, 401);
  assert.equal((await call('POST', '/api/login', { password: 'test-only-pass' }, false)).status, 429);
});

test('đổi mật khẩu và đăng xuất', async (t) => {
  const { call, setupCode } = await start(t);
  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  assert.equal((await call('POST', '/api/admin/password', { current: 'sai', password: 'test-only-pass-2' })).status, 400);
  assert.equal((await call('POST', '/api/admin/password', { current: 'test-only-pass', password: 'test-only-pass-2' })).status, 200);
  assert.equal((await call('POST', '/api/login', { password: 'test-only-pass' }, false)).status, 401);
  assert.equal((await call('POST', '/api/logout')).status, 200);
  assert.equal((await call('GET', '/api/admin/messages')).status, 401);
});

test('tin nhắn khách gửi: kiểm tra, lưu, đánh dấu đọc, xóa', async (t) => {
  const { call, setupCode } = await start(t);
  assert.equal((await call('POST', '/api/contact', { name: '', phone: '0900000000' })).status, 400);
  assert.equal((await call('POST', '/api/contact', { name: 'An', phone: '12' })).status, 400);
  assert.equal((await call('POST', '/api/contact', { name: 'An', phone: '0900 000 000', text: 'Chào' })).status, 200);
  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  const [m] = (await call('GET', '/api/admin/messages')).body;
  assert.equal(m.text, 'Chào');
  await call('PATCH', `/api/admin/messages/${m.id}`, { read: true });
  assert.equal((await call('GET', '/api/admin/messages')).body[0].read, true);
  await call('DELETE', `/api/admin/messages/${m.id}`);
  assert.equal((await call('GET', '/api/admin/messages')).body.length, 0);
});

test('conform giữ danh sách rỗng và điền trường thiếu', () => {
  const tpl = { a: 'x', list: [{ t: 'mẫu', on: true }] };
  assert.deepEqual(conform(tpl, { list: [] }), { a: 'x', list: [] });
  assert.deepEqual(conform(tpl, { a: 1, list: [{ t: 'b', z: 1 }] }), { a: 'x', list: [{ t: 'b', on: false }] });
});

test('nội dung mặc định có đủ bản tiếng Anh', () => {
  const missing = [];
  (function walk(v, at) {
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${at}[${i}]`));
    if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (k.endsWith('_en') && !v[k]) missing.push(`${at}.${k}`); walk(v[k], `${at}.${k}`); }
  })(defaultContent, '');
  assert.deepEqual(missing, []);
});

test('localize dùng tiếng Việt khi chưa dịch', () => {
  const v = { a: 'Chào', a_en: 'Hello', list: [{ b: 'Một', b_en: ' ' }], image: '/x' };
  assert.deepEqual(localize(v, 'en'), { a: 'Hello', list: [{ b: 'Một' }], image: '/x' });
  assert.deepEqual(localize(v, 'vi'), { a: 'Chào', list: [{ b: 'Một' }], image: '/x' });
});

test('trang /en có tiêu đề tiếng Anh và liên kết hai ngôn ngữ', async (t) => {
  const { renderHtml, call } = await start(t);
  const html = renderHtml('<html lang="vi"><title>__TITLE__</title><!--languages-->', { lang: 'en', origin: 'https://a.vn"' });
  assert.match(html, /<html lang="en"><title>FagePage \| Facebook, Instagram, TikTok and/);
  assert.match(html, /hreflang="en" href="https:\/\/a\.vn&quot;\/en"/);
  assert.match((await call('POST', '/api/contact', { name: '', lang: 'en' })).body.error, /enter your name/);
});

test('ảnh tải lên được thu nhỏ, có bản cho điện thoại và không còn thông tin vị trí', async (t) => {
  const { call, setupCode, dataDir } = await start(t);
  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  const photo = await sharp({ create: { width: 2600, height: 1300, channels: 3, background: '#888' } }).withExif({ IFD3: { GPSLatitudeRef: 'N' } }).jpeg().toBuffer();
  assert.ok((await sharp(photo).metadata()).exif);
  const { url } = (await call('POST', '/api/admin/upload', image(photo))).body;
  const read = (u) => sharp(fs.readFileSync(path.join(dataDir, u))).metadata();
  const [large, small] = [await read(url), await read(url.replace('.webp', '-800.webp'))];
  assert.deepEqual([large.width, small.width, large.exif], [1920, 800, undefined]);
  assert.equal((await call('POST', '/api/admin/upload', image(PNG.subarray(0, 30)))).status, 400);
});

test('trang lỗi không lộ đường dẫn máy chủ', async (t) => {
  const { base } = await start(t);
  for (const url of ['/uploads/khong-co.png', '/khong-co', '/uploads/%E0%A4%A', '/uploads/..%5cadmin.json']) {
    const res = await fetch(base + url);
    assert.ok(res.status >= 400 && res.status < 500, url);
    assert.doesNotMatch(await res.text(), /node_modules|[A-Z]:\\|at /);
  }
});

test('chặn yêu cầu từ trang khác và dữ liệu quá lớn khi chưa đăng nhập', async (t) => {
  const { base } = await start(t);
  const post = (headers, body) => fetch(`${base}/api/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body }).then((r) => r.status);
  const body = JSON.stringify({ name: 'An', phone: '0900000000' });
  assert.equal(await post({ 'Sec-Fetch-Site': 'cross-site' }, body), 403);
  assert.equal(await post({ 'Sec-Fetch-Site': 'same-origin' }, body), 200);
  assert.equal(await post({}, JSON.stringify({ text: 'a'.repeat(100_000) })), 413);
});

test('hộp thư đầy thì giữ lại yêu cầu chưa xử lý', async (t) => {
  const { call, dataDir } = await start(t);
  const box = path.join(dataDir, 'messages.json');
  const full = Array.from({ length: 5000 }, (_, i) => ({ id: String(i), read: i === 100 }));
  fs.writeFileSync(box, JSON.stringify(full));
  await call('POST', '/api/contact', { name: 'An', phone: '0900000000' });
  const kept = JSON.parse(fs.readFileSync(box, 'utf8'));
  assert.equal(kept.length, 5000);
  assert.ok(kept.some((m) => m.id === '4999') && !kept.some((m) => m.id === '100'));
});

async function signedIn(t) {
  const made = await start(t);
  await made.call('POST', '/api/setup', { code: made.setupCode, password: 'test-only-pass' });
  const read = async () => (await made.call('GET', '/api/content')).body;
  return { ...made, read, save: (body) => made.call('PUT', '/api/admin/content', body) };
}

test('chữ quá dài hoặc danh sách quá nhiều mục thì báo lỗi, không cắt bớt', async (t) => {
  const { read, save } = await signedIn(t);
  const long = await read();
  long.policy.items[0].text = 'a'.repeat(15000);
  assert.equal((await save(long)).status, 200);
  assert.equal((await read()).policy.items[0].text.length, 15000);
  long.policy.items[0].text = 'a'.repeat(20001);
  assert.equal((await save(long)).status, 400);
  const many = await read();
  many.faq.items = Array.from({ length: 61 }, () => many.faq.items[0]);
  assert.equal((await save(many)).status, 400);
});

test('tab cũ không ghi đè thay đổi mới, nhưng gửi lại cùng nội dung thì vẫn được', async (t) => {
  const { read, save } = await signedIn(t);
  const [first, old] = [await read(), await read()];
  const base = structuredClone(old);
  first.settings.phone = '0912 345 678';
  assert.equal((await save({ ...first, base })).status, 200);
  assert.equal((await save({ ...first, base })).status, 200);
  old.faq.title = 'Hỏi nhanh';
  assert.equal((await save({ ...old, base })).status, 409);
  assert.equal((await read()).settings.phone, '0912 345 678');
  assert.equal((await save(old)).status, 200);
});

test('đổi chữ tiếng Việt thì bỏ bản tiếng Anh mẫu không còn đúng', async (t) => {
  const { read, save } = await signedIn(t);
  const base = await read();
  const next = structuredClone(base);
  next.settings.address = '12 Lê Lợi';
  next.services.items.reverse();
  const { body } = await save({ ...next, base });
  assert.equal(body.untranslated, 1);
  assert.equal(body.content.settings.address_en, '');
  assert.deepEqual(body.content.services, next.services);
  body.content.settings.address_en = base.settings.address_en; // chủ trang tự gõ lại thì giữ
  assert.equal((await save({ ...body.content, base: await read() })).body.untranslated, 0);
  assert.equal(conform({ a: 'Mẫu', a_en: 'Sample' }, { a: 'Riêng' }).a_en, '');
  assert.equal(conform({ a: 'Mẫu', a_en: 'Sample' }, {}).a_en, 'Sample');
});

test('giới hạn đăng nhập tính theo địa chỉ, bỏ qua số cổng mà IIS gửi kèm', async (t) => {
  const { base, setupCode, call } = await start(t);
  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  const login = (ip) => fetch(`${base}/api/login`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip }, body: '{"password":"sai"}' }).then((r) => r.status);
  for (let i = 0; i < 8; i++) assert.equal(await login(`203.0.113.7:${4000 + i}`), 401);
  assert.equal(await login('203.0.113.7:5000'), 429);
  assert.equal(await login('203.0.113.8:5000'), 401);
});

test('không ghi được yêu cầu thì báo khách bằng đúng ngôn ngữ và không tính vào giới hạn', async (t) => {
  const { call, dataDir } = await start(t);
  t.mock.method(console, 'error', () => {});
  const box = path.join(dataDir, 'messages.json');
  fs.writeFileSync(box, 'hỏng');
  for (let i = 0; i < 6; i++) {
    const res = await call('POST', '/api/contact', { name: 'An', phone: '0900000000', lang: 'en' });
    assert.equal(res.status, 500);
    assert.match(res.body.error, /could not send/);
  }
  fs.rmSync(box);
  assert.equal((await call('POST', '/api/contact', { name: 'An', phone: '0900000000' })).status, 200);
});
