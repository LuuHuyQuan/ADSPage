import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SIZES, srcSet } from './images.js';
import { useLanguage } from './i18n.jsx';

function PageMock({ live, title, text, image }) {
  const { t } = useLanguage();
  return (
    <div className={live ? 'mock is-live' : 'mock'}>
      {image ? <img className="mock-cover" src={image} srcSet={srcSet(image)} sizes={SIZES.half} alt="" loading="lazy" /> : <div className="mock-cover" />}
      <div className="mock-head">
        <strong>{t('Cửa hàng của bạn')}</strong>
        <span className="mock-state">{t(live ? 'Đang hoạt động' : 'Tạm khóa')}</span>
      </div>
      <div className="mock-body">
        <h3>{title}</h3>
        <p>{text}</p>
        {live && (
          <div className="mock-chat">
            <p className="bubble">{t('Shop còn mẫu này không ạ?')}</p>
            <p className="bubble">{t('Mình đặt 2 cái nhé')}</p>
          </div>
        )}
      </div>
    </div>
  );
}

/** Kéo để so sánh trang bị khóa và trang đã mở. Dùng thanh trượt chuẩn nên bàn phím vẫn điều khiển được. */
export default function Compare({ data }) {
  const { t } = useLanguage();
  const [cut, setCut] = useState(50);
  if (!data.visible) return null;
  return (
    <section id="compare" className="section compare dark">
      <div className="wrap compare-grid">
        <div data-fx="head">
          <h2>{data.title}</h2>
          <p>{data.description}</p>
        </div>
        <div className="compare-box light" data-fx="" style={{ '--cut': `${cut}%` }}>
          <PageMock live title={data.afterTitle} text={data.afterText} image={data.image} />
          <div className="compare-before"><PageMock title={data.beforeTitle} text={data.beforeText} image={data.image} /></div>
          <span className="compare-tag">{t('Trước')}</span>
          <span className="compare-tag is-after">{t('Sau')}</span>
          <div className="compare-line" aria-hidden="true"><span><MoveHorizontal size={22} /></span></div>
          <input type="range" min="0" max="100" value={cut} onChange={(e) => setCut(Number(e.target.value))} aria-label={t('Kéo để so sánh trước và sau')} />
        </div>
      </div>
    </section>
  );
}
