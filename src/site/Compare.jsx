import { useState } from 'react';
import { Lock, MessageCircle, MoveHorizontal } from 'lucide-react';
import { useLanguage } from './i18n.jsx';

function PageMock({ live, title, text, brand }) {
  const { t } = useLanguage();
  return (
    <div className={live ? 'mock is-live' : 'mock'}>
      <div className="mock-cover" />
      <div className="mock-head">
        <span className="mock-avatar">{brand.slice(0, 1)}</span>
        <div><strong>{t('Cửa hàng của bạn')}</strong><span className="mock-state">{t(live ? 'Đang hoạt động' : 'Tạm khóa')}</span></div>
      </div>
      <div className="mock-body">
        <div className="mock-note">
          {live ? <MessageCircle size={30} /> : <Lock size={30} />}
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
        {live ? (
          <div className="mock-chat">
            <p className="bubble">{t('Shop còn mẫu này không ạ?')}</p>
            <p className="bubble">{t('Mình đặt 2 cái nhé')}</p>
          </div>
        ) : <div className="mock-lines"><i /><i /><i /></div>}
      </div>
    </div>
  );
}

/** Kéo để so sánh trang bị khóa và trang đã mở. Dùng thanh trượt chuẩn nên bàn phím vẫn điều khiển được. */
export default function Compare({ data, brand }) {
  const { t } = useLanguage();
  const [cut, setCut] = useState(50);
  if (!data.visible) return null;
  return (
    <section id="compare" className="section compare" data-panel>
      <div className="wrap compare-grid">
        <div>
          <h2 data-fx="title">{data.title}</h2>
          <p>{data.description}</p>
        </div>
        <div className="compare-box" data-fx="rise" style={{ '--cut': `${cut}%` }}>
          <PageMock live title={data.afterTitle} text={data.afterText} brand={brand} />
          <div className="compare-before"><PageMock title={data.beforeTitle} text={data.beforeText} brand={brand} /></div>
          <span className="compare-tag">{t('Trước')}</span>
          <span className="compare-tag is-after">{t('Sau')}</span>
          <div className="compare-line" aria-hidden="true"><span><MoveHorizontal size={22} /></span></div>
          <input type="range" min="0" max="100" value={cut} onChange={(e) => setCut(Number(e.target.value))} aria-label={t('Kéo để so sánh trước và sau')} />
        </div>
      </div>
    </section>
  );
}
