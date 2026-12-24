import path from 'node:path';
import sharp from 'sharp';

/** Nhận diện ảnh bằng nội dung thật của file, không tin đuôi file. SVG bị loại vì có thể chứa mã độc. */
export function isImage(buf) {
  if (buf.length < 12) return false;
  const start = (n) => buf.toString('latin1', 0, n);
  return start(3) === '\xff\xd8\xff' || start(8) === '\x89PNG\r\n\x1a\n' || start(4) === 'GIF8'
    || (start(4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP');
}

/**
 * Lưu ảnh thành WebP: bản lớn cho máy tính và bản "-800" cho điện thoại (xem src/site/images.js).
 * Tạo lại ảnh từ điểm ảnh nên vị trí GPS và mọi dữ liệu kèm theo trong file gốc đều bị bỏ.
 */
export async function saveImage(buf, dir, id) {
  const open = () => sharp(buf, { animated: true, limitInputPixels: 120_000_000 }).rotate();
  const save = (width, name) => open().resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(dir, name));
  await save(1920, `${id}.webp`);
  await save(800, `${id}-800.webp`);
  return `${id}.webp`;
}
