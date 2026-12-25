import { useState } from 'react';
import { Plus } from 'lucide-react';
import { SIZES, srcSet } from './images.js';
import { useLanguage } from './i18n.jsx';
import { lines } from './lines.js';
import { Head } from './Text.jsx';

/** Các kênh nằm cạnh nhau, bấm kênh nào thì kênh đó mở rộng. Màn hình hẹp thì xếp dọc. */
export default function Channels({ data, ask }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  if (!data.visible || !data.items.length) return null;
  const many = data.items.length;
  const choose = (i, button) => {
    setOpen(i);
    // Khi xếp dọc, kênh phía trên thu lại có thể đẩy kênh vừa bấm lên dưới thanh menu.
    setTimeout(() => { if (window.innerWidth <= 1000 && button.getBoundingClientRect().top < 84) button.scrollIntoView(); }, 480);
  };
  return (
    <section id="ads" className="section channels">
      <div className="wrap">
        <Head title={data.title} text={data.description} />
        <div className={many <= 5 ? 'panels is-row' : 'panels'} style={{ '--n': many }}>
          {data.items.map((c, i) => (
            <article key={i} data-fx="" style={{ '--i': Math.min(i, 5) }} className={`panel${i % 4 ? ' dark' : ''}${i === open ? ' is-open' : ''}`}>
              <h3>
                <button type="button" aria-expanded={i === open} aria-disabled={i === open} aria-controls={`channel-${i}`} onClick={(e) => i !== open && choose(i, e.currentTarget)}>
                  <span>{c.title}</span><Plus size={24} aria-hidden="true" />
                </button>
              </h3>
              <div className="panel-body" id={`channel-${i}`}>
                <div className="panel-inner">
                  <div className="panel-text">
                    <p className="prose">{c.text}</p>
                    <ul className="points">{lines(c.points).map((p) => <li key={p}>{p}</li>)}</ul>
                    {c.goodFor && <p className="good-for"><strong>{t('Phù hợp với:')}</strong> {c.goodFor}</p>}
                    <a className="link" href={ask}>{t('Hỏi về')} {c.title}</a>
                  </div>
                  {c.image && <img src={c.image} srcSet={srcSet(c.image)} sizes={SIZES.card} alt="" loading="lazy" />}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
