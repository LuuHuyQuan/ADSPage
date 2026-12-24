import { useEffect, useRef, useState } from 'react';
import { Check, Plus, UserRound } from 'lucide-react';
import { Icon } from '../icons.jsx';
import { useLanguage } from './i18n.jsx';
import Socials from './Socials.jsx';
import { Brand, navLinks } from './Header.jsx';

export function Highlights({ data }) {
  if (!data.visible) return null;
  return (
    <div className="wrap">
      <ul className="highlights">
        {data.items.map((h, i) => (
          <li key={i}>
            <Icon name={h.icon} size={28} />
            <div><strong>{h.title}</strong><span>{h.text}</span></div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Hình minh họa hiện khi chưa tải ảnh lên. */
function ReportArt() {
  const { t } = useLanguage();
  const bars = [34, 46, 40, 58, 66, 61, 82, 96];
  return (
    <div className="report" aria-hidden="true">
      <p>{t('Tin nhắn từ khách, theo tuần')}</p>
      <div className="bars">{bars.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
    </div>
  );
}

export function About({ data }) {
  const { t } = useLanguage();
  if (!data.visible) return null;
  return (
    <section id="about" className="section about" data-panel>
      <div className="wrap about-grid">
        <div className="about-art">
          <div data-fx="wipe">{data.image ? <img className="about-photo" src={data.image} alt="" loading="lazy" /> : <ReportArt />}</div>
          <div className="chat" aria-hidden="true">
            <p className="bubble" data-fx="pop" style={{ '--i': 5 }}>{t('Cho mình hỏi giá mẫu này với ạ')}</p>
            <p className="bubble is-reply" data-fx="pop" style={{ '--i': 12 }}>{t('Dạ em gửi anh/chị bảng giá ngay')}</p>
          </div>
        </div>
        <div>
          <h2 data-fx="title">{data.title}</h2>
          <p>{data.description}</p>
          <ul className="points">
            {data.points.map((p, i) => <li key={i} data-fx="right" style={{ '--i': i }}><Check size={22} strokeWidth={2.600} aria-hidden="true" />{p.text}</li>)}
          </ul>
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
        <div className="head"><h2 data-fx="title">{data.title}</h2><p>{data.description}</p></div>
        <ol className="steps">
          {data.items.map((s, i) => (
            <li key={i}><span className="step-time">{s.time}</span><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Đếm từ 0 lên khi vào khung nhìn. Giá trị không phải một số đơn (như 7/7) thì hiện nguyên. */
function CountUp({ value }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    setShown(value);
    const [, digits, suffix] = value.match(/^(\d+)(\D*)$/) || [];
    if (!(Number(digits) > 1) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min(1, Math.max(0, (t - start) / 1400));
        setShown(Math.round(Number(digits) * (1 - (1 - k) ** 3)) + suffix);
        if (k < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(ref.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

export function Stats({ data }) {
  const { t } = useLanguage();
  if (!data.visible) return null;
  return (
    <section className="stats" aria-label={t('Thông tin nhanh')} data-panel data-parallax>
      {data.image && <img className="stats-photo" src={data.image} alt="" loading="lazy" />}
      <dl className="wrap">
        {data.items.map((s, i) => <div key={i}><dt>{s.label}</dt><dd><CountUp value={s.value} /></dd></div>)}
      </dl>
    </section>
  );
}

function Portrait({ person }) {
  return person.photo
    ? <img className="portrait" src={person.photo} alt={person.name} loading="lazy" />
    : <div className="portrait is-empty" aria-hidden="true"><UserRound strokeWidth={1.4} /></div>;
}

export function Team({ data }) {
  if (!data.visible || !data.items.length) return null;
  const [lead, ...others] = data.items;
  return (
    <section id="team" className="section">
      <div className="wrap">
        <div className="head"><h2 data-fx="title">{data.title}</h2><p>{data.description}</p></div>
        <div className={others.length ? 'team' : 'team is-solo'}>
          <article className="lead" data-fx="unveil">
            <Portrait person={lead} />
            <div><h3>{lead.name}</h3><strong>{lead.role}</strong><p>{lead.text}</p></div>
          </article>
          <div className="members">
            {others.map((m, i) => (
              <article key={i} data-fx="unveil" style={{ '--i': i }}>
                <Portrait person={m} />
                <div><h3>{m.name}</h3><strong>{m.role}</strong><p>{m.text}</p></div>
              </article>
            ))}
          </div>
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
        <div className="head"><h2 data-fx="title">{data.title}</h2></div>
        <div className="quotes-row" tabIndex={0} role="group" aria-label={data.title}>
          {data.items.map((q, i) => (
            <figure key={i} data-fx="card" style={{ '--i': i % 3 }}>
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
        <div className="head"><h2 data-fx="title">{data.title}</h2></div>
        <div className="policy-grid" data-fx="rise">
          <div role="tablist" aria-label={data.title} onKeyDown={onKeyDown}>
            {data.items.map((p, i) => (
              <button key={i} type="button" role="tab" id={`tab-${i}`} aria-controls="policy-panel" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>
                <Icon name={p.icon} size={22} />{p.title}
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
          <h2 data-fx="title">{data.title}</h2>
          <p>{t('Chưa thấy câu trả lời?')} <a className="link" href={zaloUrl} target="_blank" rel="noreferrer">{t('Hỏi qua Zalo')}</a></p>
        </div>
        <div>
          {data.items.map((f, i) => (
            <details key={i} name="faq" open={i === 0} data-fx="right" style={{ '--i': i }}>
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
    <footer className="footer">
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
        <p className="footer-word" data-parallax aria-hidden="true">{settings.brand}</p>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} {settings.brand}</p>
          {settings.disclaimer && <p>{settings.disclaimer}</p>}
        </div>
      </div>
    </footer>
  );
}
