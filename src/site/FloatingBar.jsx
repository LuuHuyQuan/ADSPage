import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from './i18n.jsx';
import { linkOf, telOf, zaloOf } from './links.js';

/** Điện thoại: thanh gọi, Zalo, Messenger ở cuối màn hình, ẩn khi form đang hiện. Máy tính: nút lên đầu trang. */
export default function FloatingBar({ settings, bar }) {
  const { t } = useLanguage();
  const [shown, setShown] = useState(false);
  const [atForm, setAtForm] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const seen = new Set();
    const forms = new IntersectionObserver((entries) => {
      for (const e of entries) seen[e.isIntersecting ? 'add' : 'delete'](e.target);
      setAtForm(seen.size > 0);
    }, { rootMargin: '0px 0px -25% 0px' });
    document.querySelectorAll('.form').forEach((form) => forms.observe(form));
    return () => { window.removeEventListener('scroll', onScroll); forms.disconnect(); };
  }, []);

  const messenger = linkOf(settings.messenger);
  return (
    <>
      {bar && <div className={shown && !atForm ? 'mobile-bar is-shown' : 'mobile-bar'}>
        {settings.phone && <a className="is-main" href={telOf(settings.phone)}>{t('Gọi ngay')}</a>}
        <a href={zaloOf(settings)} target="_blank" rel="noreferrer">Zalo</a>
        {messenger && <a href={messenger} target="_blank" rel="noreferrer">Messenger</a>}
      </div>}
      <a className={shown ? 'to-top is-shown' : 'to-top'} href="#top" aria-label={t('Lên đầu trang')}><ArrowUp size={20} aria-hidden="true" /></a>
    </>
  );
}
