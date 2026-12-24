import { useEffect, useState } from 'react';
import { useLanguage } from './i18n.jsx';

/** Thanh gọi và nhắn Zalo ở cuối màn hình điện thoại. Ẩn ở banner và phần liên hệ vì ở đó đã có sẵn. */
export default function MobileBar({ phone, zaloUrl }) {
  const { t } = useLanguage();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact').getBoundingClientRect().top;
      setShown(window.scrollY > window.innerHeight * 0.7 && contact > window.innerHeight * 0.7);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={shown ? 'mobile-bar is-shown' : 'mobile-bar'}>
      <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{t('Gọi điện')}</a>
      <a href={zaloUrl} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
    </div>
  );
}
