// Từ hai màu chủ trang chọn, tính ra mọi sắc độ dùng trên trang và bảo đảm chữ luôn đọc được.
export const DEFAULT_THEME = { color: '#0870be', dark: '#0a2a4d' };

const parse = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const hexOf = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const mix = (hex, other, part) => { const b = parse(other); return hexOf(parse(hex).map((v, i) => v + (b[i] - v) * part)); };
const light = (hex) => {
  const [r, g, b] = parse(hex).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a, b) => { const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
/** Pha dần với màu kia đến khi đủ tương phản với nền. */
const until = (hex, other, on, wanted) => { let out = hex; for (let i = 1; contrast(out, on) < wanted && i <= 50; i++) out = mix(hex, other, i / 50); return out; };
const valid = (hex, fallback) => (/^#[0-9a-f]{6}$/i.test(hex) ? hex.toLowerCase() : fallback);

/** Các biến CSS ghi đè trong src/index.css. Rỗng khi đang dùng màu mặc định. */
export function themeStyle(theme) {
  const color = valid(theme.color, DEFAULT_THEME.color);
  const dark = valid(theme.dark, DEFAULT_THEME.dark);
  if (color === DEFAULT_THEME.color && dark === DEFAULT_THEME.dark) return '';
  const white = '#ffffff';
  const main = until(color, '#000000', white, 5.2);
  const navy = until(dark, '#000000', white, 12);
  const deep = mix(navy, '#000000', 0.35);
  const sky = mix(main, white, 0.76);
  const vars = {
    main, 'main-deep': until(mix(main, '#000000', 0.2), '#000000', sky, 4.8), 'main-dark': mix(main, '#000000', 0.34), 'main-bright': mix(main, white, 0.05),
    'main-lite': until(mix(main, white, 0.45), white, navy, 7), 'main-lite2': until(mix(main, white, 0.6), white, navy, 8.5),
    navy, 'navy-deep': deep, glow: mix(main, navy, 0.35), inky: until(mix(navy, '#000000', 0.2), '#000000', white, 14),
    sky, 'sky-soft': mix(main, white, 0.85), pale: mix(main, white, 0.94), 'main-tint': mix(main, white, 0.86), 'main-line': mix(main, white, 0.82),
  };
  return Object.entries(vars).map(([k, v]) => `--${k}:${v}`).join(';');
}
export const themeColor = (theme) => (themeStyle(theme) ? mix(valid(theme.color, DEFAULT_THEME.color), '#ffffff', 0.76) : '#cbe8f9');
