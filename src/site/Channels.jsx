import { Check } from 'lucide-react';
import { useLanguage } from './i18n.jsx';
import { lines } from './lines.js';

/** Mỗi kênh quảng cáo là một trang lớn, trang sau trượt lên đè trang trước. */
export default function Channels({ data }) {
  const { t } = useLanguage();
  if (!data.visible || !data.items.length) return null;
  return (
    <section id="ads" className="section channels">
      <div className="wrap">
        <div className="head"><h2 data-fx="title">{data.title}</h2><p>{data.description}</p></div>
        <div className="stack">
          {data.items.map((c, i) => (
            <article key={i} className={i % 2 ? 'channel is-dark' : 'channel'} style={{ '--n': i }}>
              <div className="channel-text">
                <h3>{c.title}</h3>
                <p className="prose">{c.text}</p>
                <ul className="points">{lines(c.points).map((p) => <li key={p}><Check size={20} strokeWidth={2.6} aria-hidden="true" />{p}</li>)}</ul>
                {c.goodFor && <p className="good-for"><strong>{t('Phù hợp với:')}</strong> {c.goodFor}</p>}
                <a className="btn" href="#contact">{t('Hỏi về')} {c.title}</a>
              </div>
              {c.image && <img src={c.image} alt="" loading="lazy" />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
