import express from 'express';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const prod = process.argv.includes('--prod');
const port = Number(process.env.PORT) || 5180;
const host = process.env.HOST || '127.0.0.1';
const { app, setupCode, renderHtml } = createApp({ dataDir: path.resolve(process.env.DATA_DIR || path.join(root, 'data')) });
const server = http.createServer(app);
const pageInfo = (req) => ({ lang: /^\/en\/?$/.test(req.path) ? 'en' : 'vi', origin: `${req.protocol}://${req.get('host')}` });

if (prod) {
  const dist = path.join(root, 'dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    console.error('Chưa có bản build. Hãy chạy "npm run build" trước.');
    process.exit(1);
  }
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  app.use('/assets', express.static(path.join(dist, 'assets'), { maxAge: '1y', immutable: true, fallthrough: false }));
  app.use(express.static(dist, { index: false }));
  app.get(['/', '/en', '/admin'], (req, res) => res.set('Cache-Control', 'no-cache').type('html').send(renderHtml(html, pageInfo(req))));
  app.use((req, res) => res.redirect('/'));
} else {
  const { createServer } = await import('vite');
  const vite = await createServer({ root, appType: 'custom', server: { middlewareMode: true, ws: { server } } });
  // Vite phục vụ cả thư mục dự án khi phát triển, nên chặn riêng dữ liệu và mã máy chủ.
  app.use(['/data', '/server'], (req, res) => res.sendStatus(404));
  app.use(vite.middlewares);
  app.get(['/', '/en', '/admin'], async (req, res) => {
    const html = await vite.transformIndexHtml(req.originalUrl, fs.readFileSync(path.join(root, 'index.html'), 'utf8'));
    res.type('html').send(renderHtml(html, pageInfo(req)));
  });
}

server.on('error', (err) => {
  console.error(err.code === 'EADDRINUSE' ? `Cổng ${port} đang được dùng. Đóng chương trình kia hoặc đặt biến PORT khác.` : err);
  process.exit(1);
});
server.listen(port, host, () => {
  console.log(`\n  Trang web:  http://localhost:${port}`);
  console.log(`  Quản trị:   http://localhost:${port}/admin`);
  if (setupCode) console.log(`\n  Lần đầu sử dụng, mở liên kết này để tạo mật khẩu quản trị:\n  http://localhost:${port}/admin?setup=${setupCode}\n`);
});
