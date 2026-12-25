import fs from 'node:fs';
import path from 'node:path';

/** Chỉ cho trang chạy mã của chính nó. Ảnh được lấy từ mọi địa chỉ https, bản đồ từ Google. */
export const CSP = [
  "default-src 'self'", "script-src 'self'", "style-src 'self'", "style-src-attr 'unsafe-inline'", "img-src 'self' https: data: blob:", "font-src 'self' data:", "connect-src 'self'",
  'frame-src https://maps.google.com https://www.google.com', "object-src 'none'", "base-uri 'none'", "form-action 'self'", "frame-ancestors 'self'",
].join('; ');

/** Các thẻ giúp trình duyệt tải mã và kiểu chữ cùng lúc, thay vì phát hiện lần lượt. */
export function createPreloads(dist) {
  const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite/manifest.json'), 'utf8'));
  const page = manifest['src/site/Site.jsx'];
  const scripts = [page.file, ...page.imports.map((key) => manifest[key]).filter((c) => !c.isEntry).map((c) => c.file)];
  const fonts = fs.readdirSync(path.join(dist, 'assets')).filter((f) => /-(latin|vietnamese)-(400|700)-normal-.+\.woff2$/.test(f));
  const styles = page.css.map((f) => `<link rel="stylesheet" crossorigin href="/${f}" />`).join('');
  const head = [
    ...scripts.map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`),
    ...fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${f}" />`),
  ].join('');
  return { head, styles };
}
