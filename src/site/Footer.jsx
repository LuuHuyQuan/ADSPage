import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from './i18n.jsx';
import { Brand } from './Header.jsx';
import Socials from './Socials.jsx';
import { has, menuLinks, newTab, telOf, zaloOf } from './links.js';

/** Ô mời nhắn Zalo ở chân trang và cạnh bài viết. */
export function Help({ content, className }) {
  const { footer, settings } = content;
  if (!footer.showHelp) return null;
  return (
    <div className={className}>
      <h2>{footer.helpTitle}</h2>
      <p>{footer.helpText}</p>
      {footer.helpButton && <a className="btn btn-white btn-small" href={zaloOf(settings)} target="_blank" rel="noreferrer">{footer.helpButton}</a>}
      <span>{settings.hours}</span>
    </div>
  );
}

export default function Footer({ content }) {
  const language = useLanguage();
  const { t, to } = language;
  const { settings, footer } = content;
  const column = (shown, id, title) => shown && has(content[id]) && (
    <nav aria-label={title}>
      <h2>{title}</h2>
      <ul>{content[id].items.slice(0, 6).map((item) => <li key={item.slug}><a href={to(id, item.slug)}>{item.title}</a></li>)}</ul>
    </nav>
  );
  const copyright = footer.copyright.replaceAll('{năm}', new Date().getFullYear()).replaceAll('{tên}', settings.brand);
  return (
    <footer className="footer dark">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-about">
            <Brand settings={settings} />
            {footer.text && <p>{footer.text}</p>}
            <address>
              {settings.phone && <a href={telOf(settings.phone)}><Phone size={18} aria-hidden="true" />{settings.phone}</a>}
              {settings.email && <a href={`mailto:${settings.email}`}><Mail size={18} aria-hidden="true" />{settings.email}</a>}
              {settings.address && <span><MapPin size={18} aria-hidden="true" />{settings.address}</span>}
            </address>
            <Socials settings={settings} iconsOnly />
          </div>
          {column(footer.showServices, 'services', footer.servicesTitle)}
          {column(footer.showPosts, 'blog', footer.postsTitle)}
          <Help content={content} className="footer-help" />
        </div>
        <div className="footer-end">
          <p suppressHydrationWarning>{copyright}</p>
          <nav aria-label={t('Liên kết cuối trang')}>
            {menuLinks(footer.links, content, language).map((link, i) => <a key={i} href={link.href} {...newTab(link.href)}>{link.label}</a>)}
          </nav>
          {settings.disclaimer && <p className="footer-note">{settings.disclaimer}</p>}
        </div>
      </div>
    </footer>
  );
}
