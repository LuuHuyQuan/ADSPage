import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { createApp, conform } from '../server/app.js';
import { defaultContent } from '../server/default-content.js';
import { localize } from '../shared/languages.js';
import { LAYOUTS } from '../shared/blocks.js';
import { LABELS } from '../shared/labels.js';
import { contrast, DEFAULT_THEME, themeStyle } from '../server/theme.js';
import { linkTo, parsePath, readLink, slugsOf } from '../shared/routes.js';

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
  for (const [m, u] of [['PUT', '/content'], ['POST', '/upload'], ['POST', '/password'], ['GET', '/messages'], ['GET', '/content'], ['DELETE', '/messages/1']])
    assert.equal((await call(m, `/api/admin${u}`, m === 'GET' ? undefined : {})).status, 401, u);
});

test('lưu nội dung, tải ảnh lên và chặn file giả ảnh', async (t) => {
  const { call, setupCode, base, renderHtml, pageOf } = await start(t);
  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  const up = await call('POST', '/api/admin/upload', image(PNG));
  assert.match(up.body.url, /^\/uploads\/.+\.webp$/);
  assert.equal((await fetch(base + up.body.url)).status, 200);
  assert.equal((await call('POST', '/api/admin/upload', image(Buffer.from('<svg onload=alert(1)></svg>')))).status, 400);
  assert.equal((await call('POST', '/api/admin/upload', image(Buffer.alloc(9 * 1024 * 1024)))).status, 413);

  const content = (await call('GET', '/api/admin/content')).body;
  content.about.image = up.body.url;
  content.settings.brand = '</script><b>$&';
  content.la = 'bỏ';
  assert.equal((await call('PUT', '/api/admin/content', content)).status, 200);
  const saved = (await call('GET', '/api/admin/content')).body;
  assert.equal(saved.about.image, up.body.url);
  assert.equal(saved.la, undefined);
  const html = renderHtml('<!--content-->', { data: pageOf('/') });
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
    if (v && typeof v === 'object') for (const k of Object.keys(v)) { if (k.endsWith('_en') && !v[k] && v[k.slice(0, -3)]) missing.push(`${at}.${k}`); walk(v[k], `${at}.${k}`); }
  })(defaultContent, '');
  assert.deepEqual(missing, []);
});

test('localize dùng tiếng Việt khi chưa dịch', () => {
  const v = { a: 'Chào', a_en: 'Hello', list: [{ b: 'Một', b_en: ' ' }], image: '/x' };
  assert.deepEqual(localize(v, 'en'), { a: 'Hello', list: [{ b: 'Một' }], image: '/x' });
  assert.deepEqual(localize(v, 'vi'), { a: 'Chào', list: [{ b: 'Một' }], image: '/x' });
});

test('trang /en có tiêu đề tiếng Anh và liên kết hai ngôn ngữ', async (t) => {
  const { renderHtml, pageOf, call } = await start(t);
  const html = renderHtml('<html lang="vi"><title>__TITLE__</title><!--languages-->', { data: pageOf('/en'), origin: 'https://a.vn"' });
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
  const read = async () => (await made.call('GET', '/api/admin/content')).body;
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

test('đường dẫn của mọi trang đọc và ghi khớp nhau', () => {
  for (const lang of ['vi', 'en']) for (const [page, slug] of [['home'], ['about'], ['services'], ['services', 'mo-khoa'], ['blog', 'bai-1'], ['contact'], ['policy']]) {
    const route = parsePath(linkTo(lang, page, slug));
    assert.deepEqual([route.lang, route.page, route.slug || undefined], [lang, page, slug]);
  }
  for (const wrong of ['/khong-co', '/en/khong-co', '/lien-he/abc', '/dich-vu/a/b', '/%E0%A4%A']) assert.equal(parsePath(wrong), null, wrong);
  assert.equal(new Set(slugsOf(['Đổi tên', 'đổi  tên!', '???', ''].map((title) => ({ title, slug: '' })))).size, 4);
});

test('trang dịch vụ và bài viết có đủ chữ, trang không có hoặc đã ẩn thì trả về rỗng', async (t) => {
  const { pageOf, call, setupCode, base } = await start(t);
  for (const lang of ['vi', 'en']) for (const page of ['services', 'blog']) for (const { slug } of pageOf(linkTo(lang, page)).content[page].items) {
    const item = pageOf(linkTo(lang, page, slug)).content[page].items.find((i) => i.slug === slug);
    for (const key of page === 'blog' ? ['body', 'excerpt', 'date', 'image'] : ['problems', 'prepare', 'questions', 'image', 'icon']) assert.ok(item[key], `${lang} ${slug} ${key}`);
  }
  assert.equal(pageOf('/dich-vu/khong-co'), null);
  assert.equal(pageOf('/bai-viet').content.blog.items[0].body, undefined); // danh sách không gửi kèm cả bài

  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  const content = (await call('GET', '/api/admin/content')).body;
  const map = async () => (await fetch(`${base}/sitemap.xml`)).text();
  assert.match(await map(), /\/en\/bai-viet/);
  content.blog.visible = false;
  assert.equal((await call('PUT', '/api/admin/content', content)).status, 200);
  assert.equal(pageOf('/bai-viet'), null);
  assert.doesNotMatch(await map(), /bai-viet/);
  assert.match(await (await fetch(`${base}/robots.txt`)).text(), /Sitemap: http.+\/sitemap\.xml/);
});

test('mọi chữ trong giao diện đều sửa được ở quản trị', async (t) => {
  const known = new Set(LABELS.map(([vi]) => vi));
  assert.equal(known.size, LABELS.length);
  const root = new URL('../src/site/', import.meta.url);
  for (const name of fs.readdirSync(root, { recursive: true }).filter((f) => /\.jsx?$/.test(f))) {
    const code = fs.readFileSync(new URL(name.replaceAll('\\', '/'), root), 'utf8');
    for (const [, text] of code.matchAll(/\bt\((?:[^()']*\? )?'([^']+)'/g)) assert.ok(known.has(text), `${name}: ${text}`);
  }
  const { call, setupCode, pageOf, renderHtml, base } = await start(t);
  await call('POST', '/api/setup', { code: setupCode, password: 'test-only-pass' });
  const content = (await call('GET', '/api/admin/content')).body;
  content.labels['Hãy nhập tên của bạn.'] = 'Cho tôi biết tên bạn.';
  content.labels['Không tìm thấy trang_en'] = 'Nothing <here>';
  content.theme.color = '#ffee00';
  content.settings.favicon = '/uploads/x.webp';
  await call('PUT', '/api/admin/content', content);
  assert.equal((await call('POST', '/api/contact', { name: '' })).body.error, 'Cho tôi biết tên bạn.');
  assert.match(await (await fetch(`${base}/en/khong-co`)).text(), /<h1[^>]*>Nothing &lt;here&gt;<\/h1>/);
  assert.equal(pageOf('/').content.theme, undefined);
  const html = renderHtml('<html lang="vi"><link rel="icon" type="image/svg+xml" href="/favicon.svg" />', { data: pageOf('/') });
  assert.match(html, /<html lang="vi" style="--main:#\w{6};/);
  assert.match(html, /<link rel="icon" href="\/uploads\/x\.webp" \/>/);
});

test('màu nào chủ trang chọn cũng giữ chữ dễ đọc', () => {
  assert.equal(themeStyle(DEFAULT_THEME), '');
  assert.equal(themeStyle({ color: 'red;}', dark: '"' }), '');
  for (const color of ['#ffee00', '#ffffff', '#000000', '#e11d48', '#22c55e', '#7c3aed']) for (const dark of ['#0a2a4d', '#ffffff', '#3b0764', '#000000']) {
    const v = Object.fromEntries(themeStyle({ color, dark }).split(';').map((x) => x.slice(2).split(':')));
    assert.ok(contrast(v.main, '#ffffff') >= 5, `${color} nút`);
    assert.ok(contrast(v['main-deep'], v.sky) >= 4.5, `${color} chữ trên nền nhạt`);
    assert.ok(contrast(v['main-lite'], v.navy) >= 4.5, `${color} ${dark} chữ trên nền tối`);
    assert.ok(contrast(v.inky, v.sky) >= 4.5, `${color} ${dark} tiêu đề`);
  }
});

test('sửa tên dịch vụ thì địa chỉ cũ vẫn dùng được, mục chưa có tên hoặc tạm ẩn thì không hiện', async (t) => {
  const { read, save, pageOf } = await signedIn(t);
  const content = await read();
  assert.equal(content.services.items[0].slug, 'mo-khoa-tai-khoan');
  content.services.items[0].title = 'Tên khác';
  content.services.items[1].hidden = true;
  content.services.items[2].title = ' ';
  await save(content);
  assert.equal(pageOf('/dich-vu/mo-khoa-tai-khoan').content.services.items[0].title, 'Tên khác');
  assert.equal(pageOf('/dich-vu').content.services.items.length, content.services.items.length - 2);
  assert.equal(pageOf('/dich-vu/quang-cao-facebook'), null);
});

test('đổi chủ đề bài viết sang chủ đề đã có thì bản tiếng Anh đổi theo', async (t) => {
  const { read, save } = await signedIn(t);
  const base = await read();
  const next = structuredClone(base);
  next.blog.items[0].category = 'Bảo mật';
  const { body } = await save({ ...next, base });
  assert.deepEqual([body.untranslated, body.content.blog.items[0].category_en], [0, 'Security']);
});

test('trang vẫn hiện khi mọi danh sách trống, mọi khối đều ẩn hoặc xếp ở bất kỳ trang nào', async (t) => {
  const { createServer } = await import('vite');
  const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error' });
  t.after(() => vite.close());
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const { read, save, pageOf } = await signedIn(t);
  const content = await read();
  const paths = ['/', '/en', '/gioi-thieu', '/dich-vu', '/dich-vu/mo-khoa-tai-khoan', '/bai-viet', `/bai-viet/${content.blog.items[0].slug}`, '/lien-he', '/chinh-sach'];
  const drawAll = (names) => names.map((p) => { const html = render(pageOf(p)); assert.match(html, /<h1/, p); assert.match(html, /<footer/, p); return html; });
  drawAll(paths);
  for (const [name, [, options]] of Object.entries(LAYOUTS)) content.layout[name] = [...Object.keys(options), 'khong-co'].map((section) => ({ section }));
  await save(content);
  drawAll(paths);
  const empty = (v) => (Array.isArray(v) ? [] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, empty(x)])) : v === true ? false : v);
  const { layout, ...rest } = content;
  await save({ ...empty(rest), layout });
  drawAll(['/', '/en', '/gioi-thieu', '/lien-he']);
  const blank = (v) => (Array.isArray(v) ? v.map(blank) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)])) : typeof v === 'string' ? '' : v);
  await save({ ...blank(rest), layout });
  drawAll(['/', '/gioi-thieu', '/lien-he']);
});

test('địa chỉ đã lưu không đổi khi xếp lại, xóa bớt hay thêm mục trùng tên, kể cả tên dài', () => {
  const title = 'Hướng dẫn mở khóa tài khoản Facebook bị vô hiệu hóa do vi phạm tiêu chuẩn cộng đồng, phần';
  const name = (items) => { const slugs = slugsOf(items); return items.map((it, i) => ({ ...it, slug: slugs[i] })); };
  const [a, b] = name([{ title: `${title} 1`, slug: '' }, { title: `${title} 2`, slug: '' }]);
  assert.notEqual(a.slug, b.slug);
  assert.ok(b.slug.length <= 80);
  assert.deepEqual(slugsOf([b, a]), [b.slug, a.slug]);
  assert.deepEqual(slugsOf([b]), [b.slug]);
  assert.deepEqual(slugsOf([{ title: `${title} 1`, slug: '' }, a, b]).slice(1), [a.slug, b.slug]);
});

test('chỉ bỏ câu tiếng Anh khi đó đúng là câu mẫu cũ, không đụng chữ chủ trang vừa gõ', async (t) => {
  const { read, save } = await signedIn(t);
  const change = async (edit) => { const base = await read(); const next = structuredClone(base); edit(next); return (await save({ ...next, base })).body; };
  let out = await change((c) => { c.labels['Nhắn Zalo_en'] = 'Ask on Zalo'; c.menu.items[1].label = 'Về chúng tôi'; c.menu.items[1].label_en = 'About'; });
  assert.deepEqual([out.untranslated, out.content.labels['Nhắn Zalo_en'], out.content.menu.items[1].label_en], [0, 'Ask on Zalo', 'About']);
  out = await change((c) => { c.labels['Gọi lại cho tôi'] = 'Gọi mình nhé'; });
  assert.deepEqual([out.untranslated, out.content.labels['Gọi lại cho tôi_en']], [1, '']);
});

test('liên kết trong menu: nhận nhiều cách gõ, đúng ngôn ngữ, bỏ địa chỉ không an toàn', async () => {
  const { menuLinks } = await import('../src/site/links.js');
  const part = { visible: true, items: [{ slug: 'mo-khoa' }] };
  const go = (url, lang = 'vi') => menuLinks([{ page: 'link', label: 'A', url }], { services: part, blog: part, policy: { visible: false, items: [] } }, { t: (x) => x, to: (page, slug) => linkTo(lang, page, slug) })[0]?.href;
  assert.equal(go('www.shoplan.vn'), 'https://www.shoplan.vn');
  assert.equal(go('shopee.vn/a?b=1'), 'https://shopee.vn/a?b=1');
  assert.equal(go('dich-vu/mo-khoa'), '/dich-vu/mo-khoa');
  assert.equal(go('/dich-vu/mo-khoa#contact', 'en'), '/en/dich-vu/mo-khoa#contact');
  assert.equal(go('/en/lien-he'), '/lien-he');
  assert.equal(go('/uploads/bang-gia.webp'), '/uploads/bang-gia.webp');
  assert.equal(go('tel:0912'), 'tel:0912');
  for (const bad of ['', ' ', 'javascript:alert(1)', ' JavaScript:alert(1)', 'data:text/html,x', '//evil.vn', 'abc', '/dich-vu/khong-co', '/chinh-sach']) assert.equal(go(bad), undefined, bad);
  assert.equal(readLink('javascript:alert(1)//a.vn/'), null);
});

test('nâng cấp từ bản cũ: chân trang giữ mô tả của chủ trang', (t) => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fagepage-'));
  t.after(() => fs.rmSync(dataDir, { recursive: true }));
  fs.writeFileSync(path.join(dataDir, 'content.json'), JSON.stringify({ settings: { brand: 'Shop Lan', seoDescription: 'Lan sửa điện thoại tại Huế' } }));
  const { footer } = createApp({ dataDir }).pageOf('/').content;
  assert.equal(footer.text, 'Lan sửa điện thoại tại Huế');
  assert.equal(footer.helpButton, 'Nhắn Zalo');
});

test('liên kết trong bài viết', async (t) => {
  const { badLinks, parseArticle, plainOf, splitLinks } = await import('../src/site/article.js');
  assert.deepEqual(splitLinks('Xem [bài này](/bai-viet/a) nhé'), [{ text: 'Xem ' }, { text: 'bài này', url: '/bai-viet/a' }, { text: ' nhé' }]);
  assert.deepEqual(splitLinks('(https://a.vn/b?c=1).'), [{ text: '(' }, { text: 'https://a.vn/b?c=1', url: 'https://a.vn/b?c=1' }, { text: ').' }]);
  assert.equal(splitLinks('[Wiki](https://vi.wikipedia.org/wiki/A_(b))')[0].url, 'https://vi.wikipedia.org/wiki/A_(b)');
  assert.deepEqual(splitLinks('mảng [1] và (2)'), [{ text: 'mảng [1] và (2)' }]);
  assert.equal(plainOf('**Xem** [chỗ này](/a)'), 'Xem chỗ này');
  assert.equal(parseArticle('## Xem [chỗ này](https://a.vn)')[0].id, 'xem-cho-nay');
  assert.deepEqual(badLinks('[a](javascript:alert(1)) [b](https://a.vn) [c](khong)'), ['javascript:alert(1)', 'khong']);

  const { createServer } = await import('vite');
  const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', logLevel: 'error' });
  t.after(() => vite.close());
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const { read, save, pageOf } = await signedIn(t);
  const content = await read();
  // Bài mẫu: liên kết nào cũng mở được, ở cả hai ngôn ngữ.
  for (const post of content.blog.items) for (const lang of ['vi', 'en']) {
    const html = render(pageOf(linkTo(lang, 'blog', post.slug)));
    const links = [...html.match(/<article class="article">.*?<\/article>/s)[0].matchAll(/<a href="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(links.length >= 2, post.title);
    for (const href of links.filter((h) => h.startsWith('/'))) { assert.ok(pageOf(href), href); assert.equal(href.startsWith('/en/'), lang === 'en', href); }
    assert.ok(!/\]\(|<span>https?:/.test(html), post.title);
  }
  const post = content.blog.items[0];
  post.body = '**Xem [mở khóa](/dich-vu/mo-khoa-tai-khoan) trước**\n\n- [xấu](javascript:alert(1))\n- [ngoài](https://a.vn/?x="><b>)\n- [**đậm**](tel:0912)\n- [ẩn](/dich-vu/quang-cao-tiktok)';
  content.services.items.find((s) => s.slug === 'quang-cao-tiktok').hidden = true;
  await save(content);
  const html = render(pageOf(linkTo('vi', 'blog', post.slug))).match(/<article class="article">.*?<\/article>/s)[0];
  assert.match(html, /<strong>Xem <a href="\/dich-vu\/mo-khoa-tai-khoan">mở khóa<\/a> trước<\/strong>/);
  assert.match(html, /<a href="https:\/\/a\.vn\/\?x=&quot;&gt;&lt;b&gt;" target="_blank" rel="noreferrer">ngoài<\/a>/);
  assert.match(html, /<a href="tel:0912"><strong>đậm<\/strong><\/a>/);
  assert.ok(!html.includes('javascript:') && !html.includes('quang-cao-tiktok') && html.includes('xấu') && html.includes('ẩn'));
});
