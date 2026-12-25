import Header from './Header.jsx';
import Footer from './Footer.jsx';
import FloatingBar from './FloatingBar.jsx';
import { PageContext, useLanguage } from './i18n.jsx';
import { useScrollFx } from './useScrollFx.js';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Services, { ServiceDetail } from './pages/Services.jsx';
import Blog, { Post } from './pages/Blog.jsx';
import ContactPage from './pages/Contact.jsx';
import Policy from './pages/Policy.jsx';
import './site.css';
import './effects.css';

// Máy chủ nhúng sẵn dữ liệu của trang vào HTML nên không phải chờ thêm một lượt tải.
const embedded = typeof document === 'undefined' ? null : JSON.parse(document.getElementById('content')?.textContent || 'null');
const VIEWS = { home: Home, about: About, services: Services, blog: Blog, contact: ContactPage, policy: Policy };

function SkipLink() {
  const { t } = useLanguage();
  return <a className="skip" href="#main">{t('Đến nội dung chính')}</a>;
}

/** Máy chủ truyền data khi dựng sẵn trang, trình duyệt tự lấy từ trang. */
export default function Site({ data = embedded }) {
  const { route, content } = data;
  useScrollFx();
  const item = route.slug && content[route.page].items.find((i) => i.slug === route.slug);
  const View = item ? (route.page === 'blog' ? Post : ServiceDetail) : VIEWS[route.page];
  return (
    <PageContext value={{ ...route, labels: content.labels }}>
      <SkipLink />
      <Header content={content} />
      <main id="main"><View content={content} item={item} /></main>
      <Footer content={content} />
      <FloatingBar settings={content.settings} bar={content.menu.showBar} />
    </PageContext>
  );
}
