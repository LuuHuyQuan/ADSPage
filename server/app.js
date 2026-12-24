import express from 'express';
import multer from 'multer';
import compression from 'compression';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { localize } from '../shared/languages.js';
import { isImage, saveImage } from './images.js';
import { defaultContent } from './default-content.js';

const scrypt = promisify(crypto.scrypt);
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_IMAGE_MB = 8;
const MAX_MESSAGES = 5000;
const COOKIE = 'fagepage_session';
const MAX_TEXT = 20000;
const MAX_ITEMS = 60;

/** Ép dữ liệu về đúng khuôn mặc định: bỏ trường lạ, sửa kiểu sai, giới hạn độ dài. */
export function conform(template, value) {
  if (Array.isArray(template)) {
    if (!Array.isArray(value)) return template;
    const blank = blankOf(template[0]);
    return value.slice(0, MAX_ITEMS).map((item) => conform(blank, item));
  }
  if (template && typeof template === 'object') {
    const source = value && typeof value === 'object' ? value : {};
    return Object.fromEntries(Object.entries(template).map(([k, t]) => {
      // Nội dung lưu từ trước khi có tiếng Anh: không ghép bản dịch mẫu vào chữ chủ trang đã đổi.
      const vi = k.endsWith('_en') && source[k] === undefined ? k.slice(0, -3) : null;
      return [k, vi && typeof source[vi] === 'string' && source[vi] !== template[vi] ? '' : conform(t, source[k])];
    }));
  }
  if (typeof value !== typeof template) return template;
  return typeof value === 'string' ? value.slice(0, MAX_TEXT) : value;
}
/** Báo lỗi thay vì lẳng lặng cắt bớt chữ của chủ trang. */
const tooBig = (v) => (typeof v === 'string' ? v.length > MAX_TEXT
  : Boolean(v) && typeof v === 'object' && ((Array.isArray(v) && v.length > MAX_ITEMS) || Object.values(v).some(tooBig)));

/** Gọi visit(đối tượng, tên trường) cho mỗi cặp chữ Việt và Anh. */
function eachPair(value, visit) {
  if (!value || typeof value !== 'object') return;
  for (const [key, v] of Object.entries(value)) {
    if (typeof v === 'string' && typeof value[`${key}_en`] === 'string') visit(value, key);
    else eachPair(v, visit);
  }
}
const shipped = new Map(); // bản dịch mẫu -> các câu tiếng Việt mà nó dịch
eachPair(defaultContent, (o, k) => shipped.set(o[`${k}_en`], (shipped.get(o[`${k}_en`]) || new Set()).add(o[k])));

/** Chữ tiếng Việt vừa đổi mà bản tiếng Anh vẫn là câu mẫu cũ thì bỏ câu mẫu đó, để trang tiếng Anh không ghi sai. */
function dropStaleEnglish(content, previous) {
  const known = new Set();
  eachPair(previous, (o, k) => known.add(o[k]));
  let dropped = 0;
  eachPair(content, (o, k) => {
    const meant = shipped.get(o[`${k}_en`]);
    if (!o[`${k}_en`] || !meant || meant.has(o[k]) || known.has(o[k])) return;
    o[`${k}_en`] = '';
    dropped++;
  });
  return dropped;
}
function blankOf(item) {
  return Object.fromEntries(Object.entries(item).map(([k, v]) => [k, typeof v === 'boolean' ? false : '']));
}

/** Một người dùng IPv6 có cả dải /64, nên gộp cả dải đó làm một. */
const clientOf = (req) => {
  const ip = (req.ip || '').replace(/^(\d+\.\d+\.\d+\.\d+):\d+$/, '$1').replace(/^\[(.+)\](:\d+)?$/, '$1'); // IIS gửi kèm số cổng
  return ip.includes(':') && !ip.includes('.') ? ip.split(':').slice(0, 4).join(':') : ip;
};

function limiter(max, windowMs) {
  const hits = new Map();
  const live = (ip) => (hits.get(ip) || []).filter((t) => Date.now() - t < windowMs);
  setInterval(() => { for (const ip of hits.keys()) if (!live(ip).length) hits.delete(ip); }, windowMs).unref();
  return {
    blocked: (ip) => live(ip).length >= max,
    hit: (ip) => hits.set(ip, [...live(ip), Date.now()]),
    clear: (ip) => hits.delete(ip),
  };
}

const errorPage = (vi, en) => `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${vi}</title><h1>${vi}</h1><p lang="en">${en}</p><p><a href="/">Về trang chủ / Home</a></p></html>`;

export function createApp({ dataDir }) {
  const uploadsDir = path.join(dataDir, 'uploads');
  fs.mkdirSync(uploadsDir, { recursive: true });
  const file = (name) => path.join(dataDir, name);

  function readJson(name, fallback) {
    try {
      return JSON.parse(fs.readFileSync(file(name), 'utf8'));
    } catch (err) {
      if (err.code === 'ENOENT') return fallback;
      throw new Error(`Không đọc được ${file(name)}: ${err.message}`);
    }
  }
  // Ghi ra file tạm rồi đổi tên, để mất điện giữa chừng không làm hỏng dữ liệu.
  function writeJson(name, data) {
    const tmp = file(`${name}.tmp`);
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2), { mode: 0o600, flush: true });
    // Trên Windows, chương trình sao lưu đang đọc file sẽ chặn việc đổi tên trong chốc lát.
    for (let tries = 0; ; tries++) {
      try { return fs.renameSync(tmp, file(name)); } catch (err) {
        if (tries >= 10 || !['EPERM', 'EACCES', 'EBUSY'].includes(err.code)) throw err;
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 50);
      }
    }
  }

  let cached = null; // đọc file một lần, bỏ khi lưu nội dung mới
  const getContent = () => (cached ||= conform(defaultContent, readJson('content.json', {})));
  const getAdmin = () => readJson('admin.json', null);

  async function setPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = (await scrypt(password, salt, 64)).toString('hex');
    writeJson('admin.json', { salt, hash });
  }
  async function checkPassword(password) {
    const admin = getAdmin();
    if (!admin || typeof password !== 'string') return false;
    return crypto.timingSafeEqual(await scrypt(password, admin.salt, 64), Buffer.from(admin.hash, 'hex'));
  }

  const setupCode = getAdmin() ? null : crypto.randomBytes(12).toString('hex');
  const sessions = new Map();
  const logins = limiter(8, 15 * 60 * 1000);
  const contacts = limiter(5, 10 * 60 * 1000);

  const tokenOf = (req) =>
    (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  function isAuthed(req) {
    const expires = sessions.get(tokenOf(req));
    return Boolean(expires && expires > Date.now());
  }
  const cookieOptions = (req) => ({ httpOnly: true, sameSite: 'strict', secure: req.secure, path: '/' });
  function startSession(req, res) {
    for (const [t, exp] of sessions) if (exp < Date.now()) sessions.delete(t);
    const token = crypto.randomBytes(32).toString('hex');
    sessions.set(token, Date.now() + SESSION_MS);
    res.cookie(COOKIE, token, { ...cookieOptions(req), maxAge: SESSION_MS });
  }
  const requireAuth = (req, res, next) =>
    isAuthed(req) ? next() : res.status(401).json({ error: 'Phiên đăng nhập đã hết. Hãy đăng nhập lại.' });
  const passwordProblem = (p) =>
    typeof p !== 'string' || p.length < 8 || p.length > 200 ? 'Mật khẩu cần có ít nhất 8 ký tự.' : null;

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 'loopback');
  app.use((req, res, next) => {
    res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'SAMEORIGIN', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()' });
    if (req.secure) res.set('Strict-Transport-Security', 'max-age=15552000');
    next();
  });
  app.use(compression());
  app.use('/uploads', express.static(uploadsDir, { maxAge: '30d', immutable: true, fallthrough: false }));

  const api = express.Router();
  // Trang khác không được gửi lệnh vào API qua trình duyệt của người đang đăng nhập.
  api.use((req, res, next) => (req.method !== 'GET' && req.headers['sec-fetch-site'] === 'cross-site' ? res.status(403).json({ error: 'Yêu cầu không hợp lệ.' }) : next()));
  // Chỉ người đã đăng nhập mới được gửi dữ liệu lớn.
  api.use('/admin', requireAuth, express.json({ limit: '4mb' }));
  api.use(express.json({ limit: '32kb' }));
  api.use((req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });

  api.get('/content', (req, res) => res.json(getContent()));

  api.post('/contact', (req, res) => {
    const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
    const body = req.body || {};
    if (body.website) return res.json({ ok: true }); // ô ẩn, chỉ bot mới điền
    const message = { name: clean(body.name, 100), phone: clean(body.phone, 30), service: clean(body.service, 150), text: clean(body.text, 3000) };
    const say = (vi, en) => ({ error: body.lang === 'en' ? en : vi });
    if (!message.name) return res.status(400).json(say('Hãy nhập tên của bạn.', 'Please enter your name.'));
    if (message.phone.replace(/\D/g, '').length < 9) return res.status(400).json(say('Số điện thoại chưa đúng. Hãy kiểm tra lại.', 'That phone number doesn’t look right. Please check it.'));
    if (contacts.blocked(clientOf(req))) return res.status(429).json(say('Bạn đã gửi nhiều lần. Hãy thử lại sau 10 phút hoặc nhắn Zalo.', 'You have sent several requests. Try again in 10 minutes or message us on Zalo.'));
    try {
      addMessage(message);
    } catch (err) {
      console.error(err);
      return res.status(500).json(say('Chưa gửi được. Hãy thử lại hoặc nhắn Zalo cho chúng tôi.', 'We could not send your request. Please try again or message us on Zalo.'));
    }
    contacts.hit(clientOf(req));
    res.json({ ok: true });
  });
  function addMessage(message) {
    const all = [{ id: crypto.randomUUID(), at: new Date().toISOString(), read: false, ...message }, ...readJson('messages.json', [])];
    // Khi đầy, bỏ yêu cầu cũ nhất đã xử lý trước, để thư rác không đẩy mất khách chưa được gọi lại.
    if (all.length > MAX_MESSAGES) all.splice(Math.max(all.findLastIndex((m) => m.read), 0) || all.length - 1, 1);
    writeJson('messages.json', all);
  }

  api.get('/session', (req, res) => res.json({ authed: isAuthed(req), needsSetup: !getAdmin() }));

  api.post('/setup', async (req, res) => {
    if (getAdmin()) return res.status(409).json({ error: 'Mật khẩu quản trị đã được tạo.' });
    if (!setupCode || req.body?.code !== setupCode) return res.status(403).json({ error: 'Liên kết thiết lập không đúng. Hãy mở liên kết mới nhất trong cửa sổ chạy máy chủ.' });
    const problem = passwordProblem(req.body.password);
    if (problem) return res.status(400).json({ error: problem });
    await setPassword(req.body.password);
    startSession(req, res);
    res.json({ ok: true });
  });

  api.post('/login', async (req, res) => {
    if (logins.blocked(clientOf(req))) return res.status(429).json({ error: 'Sai mật khẩu quá nhiều lần. Hãy thử lại sau 15 phút.' });
    logins.hit(clientOf(req));
    if (!(await checkPassword(req.body?.password))) return res.status(401).json({ error: 'Mật khẩu không đúng.' });
    logins.clear(clientOf(req));
    startSession(req, res);
    res.json({ ok: true });
  });

  api.post('/logout', (req, res) => {
    sessions.delete(tokenOf(req));
    res.clearCookie(COOKIE, cookieOptions(req));
    res.json({ ok: true });
  });

  api.put('/admin/content', (req, res) => {
    if (!req.body || typeof req.body !== 'object' || !req.body.settings) return res.status(400).json({ error: 'Dữ liệu không hợp lệ.' });
    if (tooBig(req.body)) return res.status(400).json({ error: 'Chưa lưu được: có ô dài quá 20.000 ký tự hoặc danh sách quá 60 mục. Hãy rút gọn rồi lưu lại.' });
    // base là bản mà trang quản trị đã tải về lúc bắt đầu sửa.
    const base = req.body.base && conform(defaultContent, req.body.base);
    const content = conform(defaultContent, req.body);
    const untranslated = dropStaleEnglish(content, base || getContent());
    const now = JSON.stringify(getContent());
    if (base && JSON.stringify(base) !== now && JSON.stringify(content) !== now) return res.status(409).json({ error: 'Chưa lưu. Nội dung đã được sửa ở tab hoặc máy khác. Hãy chép lại phần đang sửa rồi tải lại trang.' });
    if (fs.existsSync(file('content.json'))) fs.copyFileSync(file('content.json'), file('content.backup.json'));
    writeJson('content.json', content);
    cached = null;
    res.json({ content, untranslated });
  });

  api.post('/admin/password', async (req, res) => {
    if (logins.blocked(clientOf(req))) return res.status(429).json({ error: 'Sai mật khẩu quá nhiều lần. Hãy thử lại sau 15 phút.' });
    logins.hit(clientOf(req));
    if (!(await checkPassword(req.body?.current))) return res.status(400).json({ error: 'Mật khẩu hiện tại không đúng.' });
    logins.clear(clientOf(req));
    const problem = passwordProblem(req.body.password);
    if (problem) return res.status(400).json({ error: problem });
    await setPassword(req.body.password);
    sessions.clear();
    startSession(req, res);
    res.json({ ok: true });
  });

  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_IMAGE_MB * 1024 * 1024, files: 1 } });
  api.post('/admin/upload', upload.single('image'), async (req, res) => {
    if (!req.file || !isImage(req.file.buffer)) return res.status(400).json({ error: 'File này không phải ảnh JPG, PNG, WebP hoặc GIF.' });
    try {
      res.json({ url: `/uploads/${await saveImage(req.file.buffer, uploadsDir, crypto.randomUUID())}` });
    } catch (err) {
      if (['ENOSPC', 'EACCES', 'ENOENT'].includes(err.code)) throw err;
      res.status(400).json({ error: 'Ảnh bị hỏng hoặc quá lớn. Hãy chọn ảnh khác.' });
    }
  });

  api.get('/admin/messages', (req, res) => res.json(readJson('messages.json', [])));
  api.patch('/admin/messages/:id', (req, res) => {
    writeJson('messages.json', readJson('messages.json', []).map((m) => (m.id === req.params.id ? { ...m, read: Boolean(req.body?.read) } : m)));
    res.json({ ok: true });
  });
  api.delete('/admin/messages/:id', (req, res) => {
    writeJson('messages.json', readJson('messages.json', []).filter((m) => m.id !== req.params.id));
    res.json({ ok: true });
  });

  api.use((req, res) => res.status(404).json({ error: 'Không tìm thấy.' }));
  api.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if (err.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: `Ảnh lớn hơn ${MAX_IMAGE_MB} MB. Hãy chọn ảnh nhỏ hơn.` });
    const status = err.status || (err instanceof multer.MulterError ? 400 : 500);
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status >= 500 ? 'Máy chủ gặp lỗi. Xem chi tiết trong cửa sổ chạy máy chủ.' : 'Yêu cầu không hợp lệ.' });
  });
  app.use('/api', api);

  /** Chèn tiêu đề, mô tả và nội dung vào HTML để trang hiện ngay, không phải chờ tải. */
  function renderHtml(html, { lang = 'vi', origin = '', head = '', render } = {}) {
    const content = getContent();
    const { seoTitle, seoDescription } = localize(content.settings, lang);
    const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const json = JSON.stringify(content).replace(/</g, '\\u003c');
    return html
      .replace('<html lang="vi">', `<html lang="${lang}">`)
      .replace('<!--languages-->', () => [['vi', '/'], ['en', '/en'], ['x-default', '/']]
        .map(([code, url]) => `<link rel="alternate" hreflang="${code}" href="${esc(origin + url)}" />`).join(''))
      .replace('__TITLE__', () => esc(seoTitle))
      .replace('__DESCRIPTION__', () => esc(seoDescription))
      .replace('<!--content-->', () => `${head}<script type="application/json" id="content">${json}</script>`)
      .replace('<div id="root"></div>', (empty) => (render ? `<div id="root">${render(content, lang)}</div>` : empty));
  }

  /** Đặt sau cùng: không để lộ đường dẫn và mã nguồn trong trang lỗi. */
  function finish() {
    app.use((req, res) => res.status(404).type('html').send(errorPage('Không tìm thấy trang', 'Page not found')));
    app.use((err, req, res, next) => {
      if (res.headersSent) return next(err);
      const status = err.status >= 400 && err.status < 500 ? err.status : 500;
      if (status === 500) console.error(err);
      res.status(status).set('Cache-Control', 'no-store').type('html').send(status === 500 ? errorPage('Máy chủ gặp lỗi', 'Server error') : errorPage('Không tìm thấy trang', 'Page not found'));
    });
  }

  return { app, setupCode, renderHtml, finish };
}
