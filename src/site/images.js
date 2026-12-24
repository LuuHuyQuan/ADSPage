/** Cho trình duyệt chọn cỡ ảnh vừa với màn hình, để điện thoại không phải tải ảnh của máy tính. */
export function srcSet(src) {
  if (/^\/uploads\/[\w-]+\.webp$/.test(src)) return `${src.replace('.webp', '-800.webp')} 800w, ${src} 1920w`;
  const max = src.startsWith('https://images.unsplash.com/') && Number(src.match(/[?&]w=(\d+)/)?.[1]);
  if (!max) return undefined;
  return [400, 600, 800, 1200, 1600].filter((w) => w < max).concat(max).map((w) => `${src.replace(/([?&]w=)\d+/, `$1${w}`)} ${w}w`).join(', ');
}

export const SIZES = {
  hero: '(max-width: 760px) 100vw, 52vw',
  half: '(max-width: 760px) 100vw, 50vw',
  card: '(max-width: 900px) 64vw, 430px',
};
