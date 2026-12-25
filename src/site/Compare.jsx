import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SIZES, srcSet } from './images.js';
import { useLanguage } from './i18n.jsx';
import { lines } from './lines.js';
import { Head } from './Text.jsx';

function PageMock({ live, shop, state, title, text, image, chat = '' }) {
  return (
    <div className={live ? 'mock is-live' : 'mock'}>
      {image ? <img className="mock-cover" src={image} srcSet={srcSet(image)} sizes={SIZES.half} alt="" loading="lazy" /> : <div className="mock-cover" />}
      <div className="mock-head">
        <strong>{shop}</strong>
        <span className="mock-state">{state}</span>
      </div>
      <div className="mock-body">
        <h3>{title}</h3>
        <p>{text}</p>
        {chat && <div className="mock-chat">{lines(chat).map((line, i) => <p key={i} className="bubble">{line}</p>)}</div>}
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
    <section id="compare" className="section compare">
      <div className="wrap compare-grid">
        <Head left title={data.title} text={data.description} />
        <div className="compare-box light" data-fx="" style={{ '--cut': `${cut}%` }}>
          <PageMock live shop={data.shop} state={data.afterState} chat={data.chat} title={data.afterTitle} text={data.afterText} image={data.image} />
          <div className="compare-before"><PageMock shop={data.shop} state={data.beforeState} title={data.beforeTitle} text={data.beforeText} image={data.image} /></div>
          {data.beforeTag && <span className="compare-tag">{data.beforeTag}</span>}
          {data.afterTag && <span className="compare-tag is-after">{data.afterTag}</span>}
          <div className="compare-line" aria-hidden="true"><span><MoveHorizontal size={22} /></span></div>
          <input type="range" min="0" max="100" value={cut} onChange={(e) => setCut(Number(e.target.value))} aria-label={t('Kéo để so sánh trước và sau')} />
        </div>
      </div>
    </section>
  );
}
