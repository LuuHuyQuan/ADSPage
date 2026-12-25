import { createContext, use } from 'react';
import { linkTo } from '../../shared/routes.js';

export const PageContext = createContext({ lang: 'vi', page: 'home', slug: '', labels: {} });
export function useLanguage() {
  const { lang, page, slug, labels } = use(PageContext);
  return {
    lang, page, slug,
    t: (text) => labels[text] || text, // khai báo ở shared/labels.js, sửa trong trang quản trị
    to: (target, targetSlug) => linkTo(lang, target, targetSlug),
  };
}

export function LanguageSwitch() {
  const { lang, page, slug } = useLanguage();
  return (
    <div className="lang" role="group" aria-label="Ngôn ngữ / Language">
      {[['vi', 'VI', 'Tiếng Việt'], ['en', 'EN', 'English']].map(([code, short, name]) => (
        <a key={code} href={linkTo(code, page, slug)} hrefLang={code} lang={code} aria-label={name} aria-current={lang === code ? 'true' : undefined}>{short}</a>
      ))}
    </div>
  );
}
