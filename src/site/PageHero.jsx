import { useLanguage } from './i18n.jsx';
import { srcSet } from './images.js';
import { Rich } from './Text.jsx';

/** Phần đầu của các trang trong. trail: các cặp [tên, đường dẫn] nằm giữa Trang chủ và trang này. */
export default function PageHero({ title, text, image, trail = [], children }) {
  const { t, to } = useLanguage();
  return (
    <section className={image ? 'page-hero' : 'page-hero is-text'}>
      <div className="wrap">
        <div className="page-hero-text">
          {trail.length > 0 && <nav className="trail" aria-label={t('Đường dẫn trang')}><a href={to('home')}>{t('Trang chủ')}</a>{trail.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav>}
          <h1><Rich text={title} /></h1>
          {text && <p>{text}</p>}
          {children}
        </div>
        {image && <div className="page-hero-photo"><img src={image} srcSet={srcSet(image)} sizes="(max-width: 900px) 100vw, 520px" alt="" fetchPriority="high" /></div>}
      </div>
    </section>
  );
}
