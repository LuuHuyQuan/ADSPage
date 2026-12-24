import { useState } from 'react';
import { Plus, UserRound } from 'lucide-react';
import { useLanguage } from './i18n.jsx';
import { SIZES, srcSet } from './images.js';
import Photo from './Photo.jsx';
import Socials from './Socials.jsx';
import { Brand, navLinks } from './Header.jsx';

export function Highlights({ data }) {
  if (!data.visible) return null;
  return (
    <div className="wrap">
      <ul className="highlights">
        {data.items.map((h, i) => (
          <li key={i}><strong>{h.title}</strong><span>{h.text}</span></li>
        ))}
      </ul>
    </div>
  );
}

export function About({ data }) {
  if (!data.visible) return null;
  return (
    <section id="about" className="section about">
      <div className={data.image ? 'wrap about-grid' : 'wrap about-grid is-text'}>
        {data.image && <Photo src={data.image} />}
        <div data-fx="">
          <h2>{data.title}</h2>
          <p>{data.description}</p>
          <ul className="points">{data.points.map((p, i) => <li key={i}>{p.text}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}

export function Process({ data }) {
  if (!data.visible) return null;
  return (
    <section id="process" className="section">
      <div className="wrap">
        <div className="head"><h2 data-fx="">{data.title}</h2><p>{data.description}</p></div>
        <ol className="steps">
          {data.items.map((s, i) => (
            <li key={i} data-fx="" style={{ '--i': i }}><span className="step-time">{s.time}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Stats({ data }) {
  const { t } = useLanguage();
  if (!data.visible) return null;
  return (
    <section className="stats dark" aria-label={t('Thông tin nhanh')}>
      <dl className="wrap">
        {data.items.map((s, i) => <div key={i}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
      </dl>
    </section>
  );
}

function Portrait({ person }) {
  return person.photo
    ? <img className="portrait" src={person.photo} srcSet={srcSet(person.photo)} sizes={SIZES.card} alt={person.name} loading="lazy" />
    : <div className="portrait is-empty" aria-hidden="true"><UserRound strokeWidth={1.4} /></div>;
}

export function Team({ data }) {
  if (!data.visible || !data.items.length) return null;
  return (
    <section id="team" className="section">
      <div className="wrap">
        <div className="head"><h2 data-fx="">{data.title}</h2><p>{data.description}</p></div>
        <div className="team">
          {data.items.map((m, i) => (
            <article key={i} data-fx="" style={{ '--i': i % 4 }}>
              <Portrait person={m} />
              <h3>{m.name}</h3><strong>{m.role}</strong><p>{m.text}</p>
            </article>
          ))}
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
        <div className="head"><h2 data-fx="">{data.title}</h2></div>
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

export function Policy({ data }) {
  const [active, setActive] = useState(0);
  if (!data.visible || !data.items.length) return null;
  const onKeyDown = (e) => {
    const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const next = (active + move + data.items.length) % data.items.length;
    setActive(next);
    document.getElementById(`tab-${next}`).focus();
  };
  return (
    <section id="policy" className="section policy">
      <div className="wrap">
        <div className="head"><h2 data-fx="">{data.title}</h2></div>
        <div className="policy-grid" data-fx="">
          <div role="tablist" aria-label={data.title} onKeyDown={onKeyDown}>
            {data.items.map((p, i) => (
              <button key={i} type="button" role="tab" id={`tab-${i}`} aria-controls="policy-panel" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
                {p.title}
              </button>
            ))}
          </div>
          <div id="policy-panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
            <h3>{data.items[active].title}</h3>
            <p className="prose">{data.items[active].text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ data, zaloUrl }) {
  const { t } = useLanguage();
  if (!data.visible) return null;
  return (
    <section id="faq" className="section">
      <div className="wrap faq-grid">
        <div>
          <h2 data-fx="">{data.title}</h2>
          <p>{t('Chưa thấy câu trả lời?')} <a className="link" href={zaloUrl} target="_blank" rel="noreferrer">{t('Hỏi qua Zalo')}</a></p>
        </div>
        <div>
          {data.items.map((f, i) => (
            <details key={i} name="faq" open={i === 0}>
              <summary>{f.question}<Plus size={22} aria-hidden="true" /></summary>
              <p className="prose">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer({ content }) {
  const { t } = useLanguage();
  const { settings } = content;
  return (
    <footer className="footer dark">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Brand settings={settings} />
            <p>{settings.seoDescription}</p>
            <Socials settings={settings} />
          </div>
          <nav aria-label={t('Liên kết cuối trang')}>
            {navLinks(content).map(([id, label]) => <a key={id} href={`#${id}`}>{t(label)}</a>)}
            {content.policy.visible && <a href="#policy">{t('Chính sách')}</a>}
          </nav>
          <address>
            <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            <span>{settings.address}</span>
            <span>{settings.hours}</span>
          </address>
        </div>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} {settings.brand}</p>
          {settings.disclaimer && <p>{settings.disclaimer}</p>}
        </div>
      </div>
    </footer>
  );
}
