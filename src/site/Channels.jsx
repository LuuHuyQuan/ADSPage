import Photo from './Photo.jsx';
import { useLanguage } from './i18n.jsx';
import { lines } from './lines.js';

export default function Channels({ data }) {
  const { t } = useLanguage();
  if (!data.visible || !data.items.length) return null;
  return (
    <section id="ads" className="section channels">
      <div className="wrap">
        <div className="head"><h2 data-fx="">{data.title}</h2><p>{data.description}</p></div>
        <div className="stack">
          {data.items.map((c, i) => (
            <article key={i} className={i % 4 ? 'channel dark' : 'channel'} style={{ '--i': Math.min(i, 4) }}>
              <div className="channel-text" data-fx="side">
                <h3>{c.title}</h3>
                <p className="prose">{c.text}</p>
                <ul className="points">{lines(c.points).map((p) => <li key={p}>{p}</li>)}</ul>
                {c.goodFor && <p className="good-for"><strong>{t('Phù hợp với:')}</strong> {c.goodFor}</p>}
                <a className="link" href="#contact">{t('Hỏi về')} {c.title}</a>
              </div>
              {c.image && <Photo src={c.image} />}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
