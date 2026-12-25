// Đường dẫn các trang, dùng chung cho máy chủ và trình duyệt. Trang tiếng Anh có thêm /en ở đầu.
export const PATHS = { home: '', about: 'gioi-thieu', services: 'dich-vu', blog: 'bai-viet', contact: 'lien-he', policy: 'chinh-sach' };
const WITH_DETAIL = new Set(['services', 'blog']);

/** "Mở khóa tài khoản" -> "mo-khoa-tai-khoan" */
export const slugify = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').slice(0, 80).replace(/^-+|-+$/g, '');

/** Đường dẫn riêng cho từng mục, lấy từ ô "slug" hoặc từ tên. Hai mục trùng tên thì mục sau có thêm số. */
export function slugsOf(items) {
  const used = new Set();
  const take = (wanted) => {
    let slug = wanted;
    for (let n = 2; used.has(slug); n++) slug = `${wanted.slice(0, 79 - String(n).length)}-${n}`; // không vượt 80 ký tự, để lần sau đọc lại vẫn y nguyên
    used.add(slug);
    return slug;
  };
  // Mục đã có đường dẫn được giữ chỗ trước, mục mới trùng tên không chiếm mất địa chỉ cũ.
  const saved = items.map((item) => slugify(item.slug) && take(slugify(item.slug)));
  return items.map((item, i) => saved[i] || take(slugify(item.title) || 'muc'));
}

/** "/en/dich-vu/abc" -> { lang: 'en', page: 'services', slug: 'abc' }. Không phải trang nào của mình thì trả về null. */
export function parsePath(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  const lang = parts[0] === 'en' ? (parts.shift(), 'en') : 'vi';
  const [name = '', slug = '', ...rest] = parts;
  const page = Object.keys(PATHS).find((key) => PATHS[key] === name);
  if (!page || rest.length || (slug && !WITH_DETAIL.has(page))) return null;
  return { lang, page, slug };
}

export const linkTo = (lang, page, slug = '') => `/${[lang === 'en' && 'en', PATHS[page], slug].filter(Boolean).join('/')}`;

/** Đường dẫn chủ trang gõ cho menu: { page, slug, rest } là trang của mình, { href } là nơi khác, null là chưa dùng được. */
export function readLink(value) {
  const link = value.trim();
  if (/^(https?:\/\/|#|tel:|mailto:)./i.test(link)) return { href: link };
  if (!link || link.startsWith('//')) return null;
  const [, path, rest] = `/${link.replace(/^\//, '')}`.match(/^([^?#]*)(.*)$/);
  const own = parsePath(path.toLowerCase());
  if (own) return { page: own.page, slug: own.slug, rest };
  if (link.startsWith('/')) return { href: link };
  return /^[\w-]+(\.[\w-]+)*\.[a-z]{2,}(:\d+)?([/?#]|$)/i.test(link) ? { href: `https://${link}` } : null;
}
