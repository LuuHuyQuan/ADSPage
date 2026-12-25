import { Check, ChevronRight, Phone, Plus, UserRound } from 'lucide-react';
import { useLanguage } from './i18n.jsx';
import Icon from './Icon.jsx';
import { SIZES, srcSet } from './images.js';
import { telOf, zaloOf } from './links.js';
import { Head, Rich } from './Text.jsx';

const Img = ({ src, sizes = SIZES.half, ...props }) => <img src={src} srcSet={srcSet(src)} sizes={sizes} alt="" loading="lazy" {...props} />;

export function Stats({ data }) {
  const { t } = useLanguage();
  if (!data.visible || !data.items.length) return null;
  return (
    <section className="stats" aria-label={t('Thông tin nhanh')}>
      <dl className="wrap">{data.items.map((s, i) => <div key={i}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
    </section>
  );
}

/** Thẻ dịch vụ. Các thẻ trong một hàng luôn cao bằng nhau. */
export function ServiceCards({ items }) {
  const { t, to } = useLanguage();
  return (
    <ul className="cards">
      {items.map((s, i) => (
        <li key={s.slug} data-fx="" style={{ '--i': i % 3 }}>
          <a className="card" href={to('services', s.slug)}>
            <span className="card-icon"><Icon name={s.icon} size={26} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="more">{t('Tìm hiểu thêm')}<ChevronRight size={16} aria-hidden="true" /></span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Why({ data }) {
  if (!data.visible || !data.items.length) return null;
  return (
    <section className="section why">
      <div className="wrap">
        <Head title={data.title} />
        <ul className="why-list">
          {data.items.map((w, i) => <li key={i} data-fx="" style={{ '--i': i % 4 }}><Icon name={w.icon} size={52} strokeWidth={1.3} /><h3>{w.title}</h3><p>{w.text}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

export function Duo({ image, image2 }) {
  return (
    <div className={image && image2 ? 'duo' : 'duo is-one'}>
      {image && <div className="photo" data-fx="photo"><Img src={image} /></div>}
      {image2 && <div className="duo-small" data-fx=""><Img src={image2} sizes="320px" /></div>}
    </div>
  );
}

export function About({ data }) {
  const { to } = useLanguage();
  if (!data.visible) return null;
  return (
    <section className="section about">
      <div className={data.image || data.image2 ? 'wrap split' : 'wrap split is-text'}>
        {(data.image || data.image2) && <Duo image={data.image} image2={data.image2} />}
        <div>
          <Head left title={data.title} text={data.description} />
          <ul className="ticks">{data.points.map((p, i) => <li key={i} data-fx="" style={{ '--i': i }}><Check size={16} strokeWidth={3} aria-hidden="true" />{p.text}</li>)}</ul>
          {data.button && <a className="btn" href={to('about')}>{data.button}</a>}
        </div>
      </div>
    </section>
  );
}

export function Gallery({ data, settings }) {
  const { t } = useLanguage();
  if (!data.visible || !data.items.length) return null;
  const tiles = data.items.slice(0, 3);
  return (
    <section className="section gallery">
      <div className="wrap">
        <Head title={data.title} text={data.description} />
        <div className={`tiles has-${tiles.length}`}>
          {tiles.map((g, i) => (
            <figure key={i} className="tile" data-fx="" style={{ '--i': i }}>
              {g.image && <Img src={g.image} />}
              <figcaption>
                {g.tag && <span className="tag">{g.tag}</span>}
                <strong>{g.title}</strong>
                {g.text && <p>{g.text}</p>}
              </figcaption>
            </figure>
          ))}
          <div className="tile is-card dark" data-fx="" style={{ '--i': 3 }}>
            <h3>{data.cardTitle}</h3>
            <p>{data.cardText}</p>
            {settings.phone && <a className="tile-phone" href={telOf(settings.phone)}><Phone size={20} aria-hidden="true" />{settings.phone}</a>}
            <a className="link" href={zaloOf(settings)} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Các bước trên nền tối. Đường nối chạy từ bước đầu đến bước cuối khi cuộn tới. */
export function Process({ data }) {
  if (!data.visible || !data.items.length) return null;
  return (
    <section className="section process dark">
      <div className="wrap">
        <Head title={data.title} text={data.description} />
        <ol className="steps">
          {data.items.map((s, i) => <li key={i} data-fx="" style={{ '--i': i }}><span className="step-time">{s.time || i + 1}</span><h3>{s.title}</h3><p className="prose">{s.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

function Portrait({ person }) {
  return person.photo
    ? <Img className="portrait" src={person.photo} sizes={SIZES.card} alt={person.name} />
    : <div className="portrait is-empty" aria-hidden="true"><UserRound strokeWidth={1.4} /></div>;
}

export function Team({ data }) {
  if (!data.visible || !data.items.length) return null;
  return (
    <section className="section team">
      <div className="wrap">
        <Head title={data.title} text={data.description} />
        <div className="team-list">
          {data.items.map((m, i) => <article key={i} data-fx="" style={{ '--i': i % 4 }}><Portrait person={m} /><h3>{m.name}</h3><strong>{m.role}</strong><p>{m.text}</p></article>)}
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ data }) {
  if (!data.visible || !data.items.length) return null;
  return (
    <section className="section quotes">
      <div className="wrap">
        <Head title={data.title} />
        <div className="quotes-row">
          {data.items.map((q, i) => (
            <figure key={i} data-fx="" style={{ '--i': i % 3 }}>
              <blockquote>{q.text}</blockquote>
              <figcaption><Portrait person={q} /><div><strong>{q.name}</strong><span>{q.role}</span></div></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Diễn biến khi mở khóa tài khoản. */
export function Recovery({ data }) {
  if (!data.visible || !data.items.length) return null;
  return (
    <section className="section recovery">
      <div className="wrap">
        <Head title={data.title} text={data.description} />
        {data.image && <div className="photo" data-fx="photo"><Img src={data.image} sizes="(max-width: 1240px) 100vw, 1200px" /></div>}
        <ol className="story">{data.items.map((s, i) => <li key={i} data-fx="" style={{ '--i': i % 4 }}><h3>{s.title}</h3><p className="prose">{s.text}</p></li>)}</ol>
      </div>
    </section>
  );
}

// Câu phía trên thu lại có thể kéo câu vừa bấm lên dưới thanh menu.
const keepInView = (e) => {
  const row = e.currentTarget;
  setTimeout(() => { if (row.parentElement.open && row.getBoundingClientRect().top < 90) row.scrollIntoView(); }, 400);
};

/** Câu hỏi và trả lời, items là các cặp [câu hỏi, trả lời]. */
export function Faq({ title, items, settings }) {
  const { t } = useLanguage();
  if (!items.length) return null;
  return (
    <section id="faq" className="section faq">
      <div className="wrap faq-grid">
        <div>
          <div className="head" data-fx="head"><h2><Rich text={title} /></h2><p>{t('Chưa thấy câu trả lời?')} <a className="link" href={zaloOf(settings)} target="_blank" rel="noreferrer">{t('Hỏi qua Zalo')}</a></p></div>
        </div>
        <div>
          {items.map(([question, answer], i) => (
            <details key={i} data-fx="" style={{ '--i': i % 6 }} name="faq" open={i === 0}>
              <summary onClick={keepInView}>{question}<Plus size={20} aria-hidden="true" /></summary>
              <p className="prose">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
