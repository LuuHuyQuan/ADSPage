import { useRef, useState } from 'react';
import { Check, ChevronRight, Search, X } from 'lucide-react';
import { Icon } from '../icons.jsx';
import { useLanguage } from './i18n.jsx';
import { lines } from './lines.js';

// Bỏ dấu để gõ "mo khoa" vẫn tìm thấy "mở khóa".
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

export default function Services({ data, zaloUrl }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(null);
  const dialog = useRef(null);

  const phrase = plain(query).trim().replace(/\s+/g, ' ');
  const words = phrase.split(' ').filter(Boolean);
  const hay = (s) => plain(`${s.title} ${s.text} ${s.details}`);
  // Ưu tiên tên dịch vụ, rồi đúng cả cụm, cuối cùng mới tìm từng từ rời.
  const found = [
    (s) => plain(s.title).includes(phrase),
    (s) => hay(s).includes(phrase),
    (s) => words.every((w) => hay(s).includes(w)),
  ].map((test) => data.items.filter(test)).find((hits) => hits.length) || [];
  if (!data.visible) return null;

  const open = (service) => { setActive(service); dialog.current.showModal(); };
  const close = () => dialog.current.close();

  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="services-head">
          <div>
            <h2 data-fx="title">{data.title}</h2>
            <p>{data.description}</p>
          </div>
          <label className="search">
            <Search size={20} aria-hidden="true" />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Ví dụ: mất giỏ hàng')} aria-label={t('Tìm dịch vụ')} />
          </label>
        </div>

        <div
          className="services-grid"
          onPointerMove={(e) => {
            const card = e.target.closest('.service');
            if (!card) return;
            const box = card.getBoundingClientRect();
            card.style.setProperty('--x', `${e.clientX - box.left}px`);
            card.style.setProperty('--y', `${e.clientY - box.top}px`);
          }}
        >
          {found.map((s, i) => (
            <button type="button" key={`${s.title}-${i}`} data-fx="card" style={{ '--i': i % 4 }} className={`service${s.featured && !words.length ? ' is-featured' : ''}${s.image ? ' has-photo' : ''}`} onClick={() => open(s)}>
              {s.image && <img src={s.image} alt="" loading="lazy" />}
              <span className="service-icon"><Icon name={s.icon} size={28} /></span>
              <span className="service-title">{s.title}</span>
              <span className="service-text">{s.text}</span>
              <span className="service-more">{t('Xem chi tiết')} <ChevronRight size={17} aria-hidden="true" /></span>
            </button>
          ))}
        </div>
        <p className="services-empty" role="status">
          {!found.length && <>{t('Chưa có dịch vụ nào khớp với')} “{query}”. <a href={zaloUrl} target="_blank" rel="noreferrer">{t('Nhắn Zalo để hỏi trực tiếp')}</a></>}
        </p>
      </div>

      <dialog ref={dialog} className="dialog" aria-labelledby="service-title" onClick={(e) => e.target === dialog.current && close()}>
        {active && (
          <div className="dialog-inner">
            <button type="button" className="dialog-close" onClick={close} aria-label={t('Đóng')}><X /></button>
            {active.image ? <img src={active.image} alt="" /> : <Icon name={active.icon} size={40} />}
            <h3 id="service-title">{active.title}</h3>
            <p className="prose">{active.details || active.text}</p>
            {lines(active.includes).length > 0 && <>
              <h4>{t('Bạn nhận được')}</h4>
              <ul className="points">{lines(active.includes).map((l) => <li key={l}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{l}</li>)}</ul>
            </>}
            <div className="actions">
              <a className="btn" href={zaloUrl} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
              <a className="btn btn-outline" href="#contact" onClick={close}>{t('Để lại số điện thoại')}</a>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
