import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LanguageSwitch, useLanguage } from './i18n.jsx';

export function Brand({ settings }) {
  if (settings.logo) return <img className="brand-logo" src={settings.logo} alt={settings.brand} />;
  return (
    <span className="brand">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path d="M10 15v-4.500a6 6 0 0 1 11.500-2.300" fill="none" stroke="currentColor" strokeWidth="3.600" strokeLinecap="round" />
        <rect x="5" y="14" width="22" height="15" rx="4.500" fill="currentColor" />
      </svg>
      {settings.brand}
    </span>
  );
}

export function navLinks(content) {
  return [
    ['services', 'Dịch vụ'], ['ads', 'Quảng cáo'], ['about', 'Về chúng tôi'], ['process', 'Quy trình'], ['team', 'Đội ngũ'], ['faq', 'Hỏi đáp'],
  ].filter(([id]) => content[id].visible);
}

export default function Header({ content, zaloUrl }) {
  const { t } = useLanguage();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); };
  }, []);

  return (
    <header className={`header${solid || open ? ' is-solid' : ''}`}>
      <div className="wrap header-row">
        <a href="#main" aria-label={`${content.settings.brand}, ${t('về đầu trang')}`}><Brand settings={content.settings} /></a>
        <nav id="nav" className={open ? 'nav is-open' : 'nav'} aria-label={t('Điều hướng chính')} onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {navLinks(content).map(([id, label]) => <a key={id} href={`#${id}`}>{t(label)}</a>)}
          <a href="#contact">{t('Liên hệ')}</a>
        </nav>
        <LanguageSwitch />
        <a className="btn btn-small header-cta" href={zaloUrl} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" aria-label={t(open ? 'Đóng menu' : 'Mở menu')} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
