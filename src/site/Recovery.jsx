import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

/** Cuộn qua từng bước thì ổ khóa tích dần, đến bước cuối thì bật mở. */
export default function Recovery({ data }) {
  const list = useRef(null);
  const [done, setDone] = useState(0);
  const { visible, items } = data;

  useEffect(() => {
    if (!visible) return;
    const update = () => setDone([...list.current.children].filter((li) => li.getBoundingClientRect().top < window.innerHeight * 0.62).length);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [visible]);

  if (!visible || !items.length) return null;
  return (
    <section id="recovery" className="section recovery" data-panel>
      <div className="wrap">
        <div className="head"><h2 data-fx="title">{data.title}</h2><p>{data.description}</p></div>
        <div className="recovery-grid">
          <ol ref={list} className="story">
            {items.map((s, i) => (
              <li key={i} className={i < done ? 'is-on' : ''}><h3>{s.title}</h3><p className="prose">{s.text}</p></li>
            ))}
          </ol>
          <div className="lock-holder" aria-hidden="true">
            <div className={done >= items.length ? 'lock is-open' : 'lock'}>
              <svg className="shackle" viewBox="0 0 240 190">
                <path d="M40 190V100a80 80 0 0 1 160 0v90" fill="none" stroke="currentColor" strokeWidth="38" />
              </svg>
              <div className="lock-body">
                <p className="lock-title">{data.caseTitle}</p>
                <ul>
                  {items.map((s, i) => (
                    <li key={i} className={i < done ? 'is-on' : ''}><span className="tick"><Check size={16} strokeWidth={3.5} /></span>{s.title}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
