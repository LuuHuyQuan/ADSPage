import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { linkTo } from '../shared/routes.js';
import { createApp } from './app.js';
import { CSP, createPreloads } from './page.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prod = process.argv.includes('--prod');
const port = Number(process.env.PORT) || 5180;
const host = process.env.HOST || '127.0.0.1';
const { app, setupCode, originOf, pageOf, renderHtml, finish } = createApp({ dataDir: path.resolve(process.env.DATA_DIR || path.join(root, 'data')), siteUrl: process.env.SITE_URL });
const server = http.createServer(app);
const isAdmin = (req) => /^\/admin\/?$/.test(req.path);

// Gõ /Admin hoặc /EN vẫn vào đúng trang.
app.use((req, res, next) => {
  const lower = req.path.toLowerCase();
  if (req.path === lower || !['GET', 'HEAD'].includes(req.method)) return next();
  const route = pageOf(lower)?.route;
  const to = route ? linkTo(route.lang, route.page, route.slug) : isAdmin({ path: lower }) && '/admin';
  if (!to) return next();
  res.redirect(301, to + req.originalUrl.slice(req.path.length));
});

/** Gọi send(data, req, res) khi đường dẫn là một trang của mình. Trang quản trị dùng dữ liệu của trang chủ. */
const pages = (send) => (req, res, next) => {
  const data = ['GET', 'HEAD'].includes(req.method) && pageOf(isAdmin(req) ? '/' : req.path);
  if (!data) return next();
  if (isAdmin(req)) res.set('X-Robots-Tag', 'noindex');
  return send(data, req, res);
};

if (prod) {
  const dist = path.join(root, 'dist');
  if (![path.join(dist, 'index.html'), path.join(root, 'dist-ssr/entry-server.js')].every(fs.existsSync)) {
    console.error('Chưa có bản build. Hãy chạy "npm run build" trước.');
    process.exit(1);
  }
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  app.use('/assets', express.static(path.join(dist, 'assets'), { maxAge: '1y', immutable: true, fallthrough: false }));
  app.get('/index.html', (req, res) => res.redirect(301, '/')); // bản mẫu chưa có nội dung
  app.use(express.static(dist, { index: false }));
  const { head, styles } = createPreloads(dist);
  const siteHtml = html.replace('</head>', `${styles}</head>`); // sau kiểu dáng chung, đúng thứ tự như khi phát triển
  const { render: draw } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')));
  // Dựng mỗi trang một lần, dựng lại khi nội dung thay đổi hoặc sang năm mới (chân trang có ghi năm).
  const drawn = new WeakMap();
  const render = (data) => {
    const year = new Date().getFullYear();
    if (drawn.get(data)?.year !== year) drawn.set(data, { year, html: draw(data) });
    return drawn.get(data).html;
  };
  app.use(pages((data, req, res) => {
    const extra = isAdmin(req) ? { admin: true } : { head, render };
    res.set({ 'Cache-Control': 'no-cache', 'Content-Security-Policy': CSP }).type('html').send(renderHtml(isAdmin(req) ? html : siteHtml, { data, origin: originOf(req), ...extra }));
  }));
} else {
  const { createServer } = await import('vite');
  const vite = await createServer({ root, appType: 'custom', server: { middlewareMode: true, ws: { server } } });
  // Vite phục vụ cả thư mục dự án khi phát triển, nên chặn riêng dữ liệu và mã máy chủ.
  app.use(['/data', '/server'], (req, res) => res.sendStatus(404));
  app.use(vite.middlewares);
  app.use(pages(async (data, req, res) => {
    const html = await vite.transformIndexHtml(req.originalUrl, fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
    res.type('html').send(renderHtml(html, { data, origin: originOf(req), admin: isAdmin(req) }));
  }));
}
finish();

server.on('error', (err) => {
  console.error(err.code === 'EADDRINUSE' ? `Cổng ${port} đang được dùng. Đóng chương trình kia hoặc đặt biến PORT khác.` : err);
  process.exit(1);
});
server.listen(port, host, () => {
  console.log(`\n  Trang web:  http://localhost:${port}`);
  console.log(`  Quản trị:   http://localhost:${port}/admin`);
  if (setupCode) console.log(`\n  Lần đầu sử dụng, mở liên kết này để tạo mật khẩu quản trị:\n  http://localhost:${port}/admin?setup=${setupCode}\n`);
});
