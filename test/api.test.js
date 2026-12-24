import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createApp, conform } from '../server/app.js';

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

async function start(t) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'fagepage-'));
  const made = createApp({ dataDir });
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
  return { ...made, call, base };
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
  assert.match(up.body.url, /^\/uploads\/.+\.png$/);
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
