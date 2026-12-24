import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LanguageSwitch, useLanguage } from './i18n.jsx';

export function Brand({ settings }) {
  if (settings.logo) return <img className="brand-logo" src={settings.logo} alt={settings.brand} />;
  const letters = [...settings.brand.trim()]; // tách theo ký tự để biểu tượng cảm xúc không bị cắt đôi
  return <span className={letters.length > 14 ? 'brand is-long' : 'brand'}><span className="brand-mark" aria-hidden="true">{letters[0]}</span>{settings.brand}</span>;
}

export function navLinks(content) {
  return [
    ['services', 'Dịch vụ'], ['ads', 'Quảng cáo'], ['about', 'Về chúng tôi'], ['process', 'Quy trình'], ['team', 'Đội ngũ'], ['faq', 'Hỏi đáp'],
  ].filter(([id]) => content[id].visible && content[id].items?.length !== 0);
}

export default function Header({ content, zaloUrl }) {
  const { t } = useLanguage();
  const { settings } = content;
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false); // cuộn xuống thì ẩn để nhường chỗ, cuộn lên thì hiện lại

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setAway(y > last && y > 500);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={away && !open ? 'header is-away' : 'header'}>
      <div className="topbar dark">
        <div className="wrap">
          <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>Hotline: {settings.phone}</a>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          <span>{settings.hours}</span>
        </div>
      </div>
      <div className="wrap header-row">
        <a href="#main" aria-label={`${settings.brand}, ${t('về đầu trang')}`}><Brand settings={settings} /></a>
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
