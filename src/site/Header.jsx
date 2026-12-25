import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { LanguageSwitch, useLanguage } from './i18n.jsx';
import Icon from './Icon.jsx';
import SearchDialog from './SearchDialog.jsx';
import { goLink, menuLinks, newTab } from './links.js';

export function Brand({ settings }) {
  if (settings.logo) return <img className="brand-logo" src={settings.logo} alt={settings.brand} />;
  const letters = [...settings.brand.trim()]; // tách theo ký tự để biểu tượng cảm xúc không bị cắt đôi
  return <span className={letters.length > 14 ? 'brand is-long' : 'brand'}><span className="brand-mark" aria-hidden="true">{letters[0]}</span>{settings.brand}</span>;
}

function ServicesMenu({ services, current, label }) {
  const { t, to, slug } = useLanguage();
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  // Bấm nút quay lại, trình duyệt có thể đưa về đúng trạng thái cũ của trang: đóng lại danh sách đang mở.
  useEffect(() => {
    const onShow = (e) => e.persisted && setOpen(false);
    window.addEventListener('pageshow', onShow);
    return () => window.removeEventListener('pageshow', onShow);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (box.current.contains(document.activeElement)) box.current.querySelector('button').focus();
      setOpen(false);
    };
    const onDown = (e) => !box.current.contains(e.target) && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown); };
  }, [open]);
  return (
    <div className={open ? 'nav-group is-open' : 'nav-group'} ref={box} onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <a href={to('services')} aria-current={current ? 'page' : undefined}>{label}</a>
      <button type="button" aria-expanded={open} aria-controls="nav-services" aria-label={t('Mở danh sách dịch vụ')} onClick={() => setOpen(!open)}><ChevronDown size={18} aria-hidden="true" /></button>
      <ul id="nav-services" className="nav-drop">
        {services.items.map((s) => <li key={s.slug}><a href={to('services', s.slug)} aria-current={current && s.slug === slug ? 'page' : undefined}><Icon name={s.icon} size={20} />{s.title}</a></li>)}
      </ul>
    </div>
  );
}

export default function Header({ content }) {
  const language = useLanguage();
  const { t, to, page } = language;
  const { settings, menu } = content;
  const goes = goLink(menu.goes, settings, to);
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false); // trong suốt khi ở đầu trang, nền trắng khi đã cuộn
  const [size, setSize] = useState(''); // menu dài thì thu hẹp khoảng cách, vẫn không vừa thì gom vào nút menu
  const search = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 12);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onShow = (e) => { if (e.persisted) { setOpen(false); search.current?.close(); } };
    onScroll();
    window.addEventListener('pageshow', onShow);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('pageshow', onShow); window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); };
  }, []);

  useEffect(() => {
    const bar = header.current;
    const row = bar.firstElementChild;
    const fit = () => {
      const long = () => row.lastElementChild.getBoundingClientRect().right > row.getBoundingClientRect().right - parseFloat(getComputedStyle(row).paddingRight) + 1;
      bar.classList.remove('is-tight', 'is-compact');
      let next = '';
      if (long()) bar.classList.add(next = 'is-tight');
      if (long()) bar.classList.replace('is-tight', next = 'is-compact');
      setSize(next);
    };
    const watch = new ResizeObserver(fit);
    watch.observe(row);
    document.fonts?.ready.then(fit);
    return () => watch.disconnect();
  }, []);

  return (
    <header ref={header} className={`header${lifted || open ? ' is-lifted' : ''}${size && ` ${size}`}`}>
      <div className="wrap header-row">
        <a className="header-brand" href={to('home')} aria-label={`${settings.brand}, ${t('Trang chủ')}`}><Brand settings={settings} /></a>
        {/* Nút đứng trước menu trong mã để phím Tab đi thẳng vào menu vừa mở. */}
        <button className="icon-btn menu-btn" type="button" aria-expanded={open} aria-controls="nav" aria-label={t(open ? 'Đóng menu' : 'Mở menu')} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="nav" className={open ? 'nav is-open' : 'nav'} aria-label={t('Điều hướng chính')} onClick={(e) => e.target.closest('a') && setOpen(false)}>
          {menuLinks(menu.items, content, language).map((link, i) => (link.page === 'services'
            ? <ServicesMenu key={i} services={content.services} current={page === 'services'} label={link.label} />
            : <a key={i} href={link.href} {...newTab(link.href)} aria-current={page === link.page ? 'page' : undefined}>{link.label}</a>))}
        </nav>
        {menu.showSearch && <button className="icon-btn header-search" type="button" aria-label={t('Tìm kiếm')} onClick={() => search.current.showModal()}><Search size={21} aria-hidden="true" /></button>}
        {menu.showLanguage && <LanguageSwitch />}
        {menu.button.trim() && <a className="btn btn-small header-cta" href={goes} {...newTab(goes)}>{menu.button}</a>}
      </div>
      <SearchDialog dialog={search} content={content} />
    </header>
  );
}
