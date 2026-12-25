import { readLink } from '../../shared/routes.js';

export const telOf = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;
export const zaloOf = (settings) => `https://zalo.me/${(settings.zalo.trim() || settings.phone).replace(/\D/g, '')}`;

/** Thiếu https:// thì thêm vào. Chữ không giống đường dẫn (ví dụ "@tenkenh") thì bỏ qua. */
export function linkOf(value) {
  const link = value.trim();
  if (/^https?:\/\//i.test(link)) return link;
  return /^[\w-]+(\.[\w-]+)+\//.test(link) ? `https://${link}` : '';
}

export const has = (part) => part.visible && part.items.length > 0;

const PAGE_NAMES = { home: 'Trang chủ', about: 'Giới thiệu', services: 'Dịch vụ', blog: 'Bài viết', contact: 'Liên hệ', policy: 'Chính sách' };
export const newTab = (href) => (/^https?:/i.test(href) ? { target: '_blank', rel: 'noreferrer' } : {});

/** Các mục của menu hoặc chân trang do chủ trang xếp. Bỏ trang đang ẩn và liên kết chưa điền đúng. */
export function menuLinks(items, content, { t, to }) {
  const shown = (page, slug) => PAGE_NAMES[page] && (!['services', 'blog', 'policy'].includes(page) || has(content[page])) && (!slug || content[page].items.some((item) => item.slug === slug));
  return items.map(({ page, label, url }) => {
    if (page !== 'link') return shown(page) && { page, label: label.trim() || t(PAGE_NAMES[page]), href: to(page) };
    const link = readLink(url);
    if (!link || !label.trim() || (link.page && !shown(link.page, link.slug))) return null;
    return { page, label, href: link.href || to(link.page, link.slug) + link.rest };
  }).filter(Boolean);
}

/** Nơi các nút "Hỏi về..." đưa khách đến: form trên trang này nếu có, không thì trang Liên hệ. */
export const askLink = (content, layout, to) => (content.layout[layout].some(({ section }) => section === 'form' || (section === 'cta' && content.cta.visible)) ? '#contact' : to('contact'));

/** Nút nổi bật trên đầu trang dẫn đến đâu. */
export function goLink(goes, settings, to) {
  if (goes === 'zalo') return zaloOf(settings);
  if (goes === 'messenger') return linkOf(settings.messenger) || to('contact');
  return goes === 'contact' || !settings.phone.trim() ? to('contact') : telOf(settings.phone);
}
