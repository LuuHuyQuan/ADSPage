import { createContext } from 'react';
import { linkTo } from '../../shared/routes.js';

/** Các trang đang có, để chọn khi chèn liên kết: [{ group, items: [[địa chỉ, tên]] }]. */
export const PagesContext = createContext([]);

export function pagesOf(content) {
  const detail = (id) => content[id].items.filter((item) => item.slug && item.title.trim() && !item.hidden).map((item) => [linkTo('vi', id, item.slug), item.title]);
  return [
    { group: 'Trang', items: [['home', 'Trang chủ'], ['about', 'Giới thiệu'], ['services', 'Dịch vụ'], ['blog', 'Bài viết'], ['contact', 'Liên hệ'], ['policy', 'Chính sách']].map(([id, name]) => [linkTo('vi', id), name]) },
    { group: 'Dịch vụ', items: detail('services') },
    { group: 'Bài viết', items: detail('blog') },
  ];
}
