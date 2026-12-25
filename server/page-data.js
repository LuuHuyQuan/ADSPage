import { localize } from '../shared/languages.js';
import { linkTo, slugsOf } from '../shared/routes.js';

/** Dấu * trong tiêu đề dùng để tô xanh chữ, không đưa vào thẻ của trang. */
const bare = (text) => text.replace(/\*/g, '');
const drop = (item, keys) => Object.fromEntries(Object.entries(item).filter(([key]) => !keys.includes(key)));

/** Bỏ mục chưa đặt tên (bản nháp) và mục đang tạm ẩn. Đường dẫn tính trước khi bỏ, để không đổi theo. */
const listed = (part) => {
  const slugs = slugsOf(part.items);
  return { ...part, items: part.items.map((item, i) => ({ ...item, slug: slugs[i] })).filter((item) => item.title.trim() && !item.hidden) };
};
/** Bài chưa dịch chủ đề thì lấy bản dịch từ bài khác cùng chủ đề, để trang tiếng Anh không tách làm hai. */
const sameTopics = (blog) => {
  const known = new Map(blog.items.filter((p) => p.category_en.trim()).map((p) => [p.category.trim(), p.category_en]));
  return { ...blog, items: blog.items.map((p) => (p.category_en.trim() ? p : { ...p, category_en: known.get(p.category.trim()) || '' })) };
};

/** Phần nội dung một trang cần, theo đúng ngôn ngữ. Trả về null khi không có trang này. */
export function pageData(full, route) {
  const { lang, page, slug } = route;
  const { theme: _, ...shown } = full; // màu đã nằm trong thẻ html
  const content = localize({ ...shown, services: listed(full.services), blog: sameTopics(listed(full.blog)) }, lang);
  content.blog.items.sort((a, b) => b.date.localeCompare(a.date)); // bài mới lên đầu

  if (['services', 'blog', 'policy'].includes(page) && (!content[page].visible || !content[page].items.length)) return null;
  const current = slug && content[page].items.find((item) => item.slug === slug);
  if (slug && !current) return null;

  // Chữ dài của các trang khác không gửi kèm, để trang nhẹ.
  const others = (part, keys) => ({ ...part, items: part.items.map((item) => (item === current ? item : drop(item, keys))) });
  content.services = others(content.services, ['problems', 'prepare', 'questions']);
  content.blog = others(content.blog, ['body']);
  return { route, content };
}

/** Tiêu đề, mô tả và ảnh hiện khi chia sẻ của một trang. */
export function pageMeta({ route: { page, slug }, content }) {
  const { settings } = content;
  const fallback = settings.shareImage || content.about.image;
  if (page === 'home') return { title: settings.seoTitle, description: settings.seoDescription, image: settings.shareImage || content.hero.slides.find((s) => s.image)?.image };
  const item = slug ? content[page].items.find((i) => i.slug === slug) : content[page];
  return {
    title: `${bare(item.title)} | ${settings.brand}`,
    description: bare(item.excerpt || item.text || item.description || settings.seoDescription).slice(0, 300),
    image: item.image || fallback,
  };
}

/** Mọi trang đang hiện, để làm sơ đồ trang cho Google. */
export function allPages(full) {
  const pages = [['home'], ['about'], ['contact']];
  if (full.policy.visible && full.policy.items.length) pages.push(['policy']);
  for (const page of ['services', 'blog']) {
    const { visible, items } = listed(full[page]);
    if (visible && items.length) pages.push([page], ...items.map(({ slug }) => [page, slug]));
  }
  return pages.map(([page, slug]) => ({ vi: linkTo('vi', page, slug), en: linkTo('en', page, slug) }));
}
