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
          <li key={i} data-fx="" style={{ '--i': i }}><strong>{h.title}</strong><span>{h.text}</span></li>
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
        <div>
          <div data-fx="head"><h2>{data.title}</h2><p>{data.description}</p></div>
          <ul className="about-points">{data.points.map((p, i) => <li key={i} data-fx="" style={{ '--i': i + 1 }}>{p.text}</li>)}</ul>
        </div>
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
        <div className="head" data-fx="head"><h2>{data.title}</h2><p>{data.description}</p></div>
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
        <div className="head" data-fx="head"><h2>{data.title}</h2></div>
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

// Câu phía trên thu lại có thể kéo câu vừa bấm lên dưới thanh menu.
const keepInView = (e) => {
  const row = e.currentTarget;
  setTimeout(() => { if (row.parentElement.open && row.getBoundingClientRect().top < 84) row.scrollIntoView(); }, 400);
};

function Rows({ name, items, firstOpen = false }) {
  return items.map(([title, text], i) => (
    <details key={i} data-fx="" style={{ '--i': i % 6 }} name={name} open={firstOpen && i === 0}>
      <summary onClick={keepInView}>{title}<Plus size={20} aria-hidden="true" /></summary>
      <p className="prose">{text}</p>
    </details>
  ));
}

/** Câu hỏi và chính sách nằm cạnh nhau. Tắt một phần thì phần còn lại dùng cả chiều ngang. */
export function Answers({ faq, policy, zaloUrl }) {
  const { t } = useLanguage();
  const hasFaq = faq.visible && faq.items.length > 0;
  const hasPolicy = policy.visible && policy.items.length > 0;
  if (!hasFaq && !hasPolicy) return null;
  return (
    <section className="section answers">
      <div className={hasFaq && hasPolicy ? 'wrap answers-grid' : 'wrap'}>
        {hasFaq && (
          <div id="faq">
            <div className="answers-head" data-fx="head">
              <h2>{faq.title}</h2>
              <p>{t('Chưa thấy câu trả lời?')} <a className="link" href={zaloUrl} target="_blank" rel="noreferrer">{t('Hỏi qua Zalo')}</a></p>
            </div>
            <Rows name="faq" firstOpen items={faq.items.map((f) => [f.question, f.answer])} />
          </div>
        )}
        {hasPolicy && (
          <div id="policy">
            <div className="answers-head" data-fx="head"><h2>{policy.title}</h2></div>
            <Rows name="policy" items={policy.items.map((p) => [p.title, p.text])} />
          </div>
        )}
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
          <div data-fx="">
            <Brand settings={settings} />
            <p>{settings.seoDescription}</p>
            <Socials settings={settings} />
          </div>
          <nav aria-label={t('Liên kết cuối trang')}>
            {navLinks(content).map(([id, label]) => <a key={id} href={`#${id}`}>{t(label)}</a>)}
            {content.policy.visible && content.policy.items.length > 0 && <a href="#policy">{t('Chính sách')}</a>}
          </nav>
          <address>
            <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
            <span>{settings.address}</span>
            <span>{settings.hours}</span>
          </address>
        </div>
        <div className="footer-end">
          <p suppressHydrationWarning>© {new Date().getFullYear()} {settings.brand}</p>
          {settings.disclaimer && <p>{settings.disclaimer}</p>}
        </div>
      </div>
    </footer>
  );
}
