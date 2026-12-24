import { useEffect, useRef, useState } from 'react';
import { SIZES, srcSet } from './images.js';

/** Bước đang đọc sáng lên và ảnh bên cạnh đổi theo. Trên điện thoại, mỗi bước có một ảnh nhỏ bên phải. */
export default function Process({ data }) {
  const [active, setActive] = useState(0);
  const list = useRef(null);
  const shown = data.visible && data.items.length > 0;

  useEffect(() => {
    if (!shown) return;
    const rows = [...list.current.children];
    const reading = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(rows.indexOf(e.target));
    }, { rootMargin: '-50% 0px -50% 0px' });
    rows.forEach((row) => reading.observe(row));
    return () => reading.disconnect();
  }, [shown, data.items.length]);

  if (!shown) return null;
  const pictured = data.items.some((s) => s.image);
  const photo = (s, sizes) => <img src={s.image} srcSet={srcSet(s.image)} sizes={sizes} alt="" loading="lazy" />;

  return (
    <section id="process" className="section">
      <div className={pictured ? 'wrap process-grid' : 'wrap'}>
        <div>
          <div className="head" data-fx="head"><h2>{data.title}</h2><p>{data.description}</p></div>
          <ol className="steps" ref={list}>
            {data.items.map((s, i) => (
              <li key={i} data-fx="line" className={i === active ? 'is-active' : undefined} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
                <span className="step-time">{s.time}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                {s.image && <div className="step-photo">{photo(s, '120px')}</div>}
              </li>
            ))}
          </ol>
        </div>
        {pictured && (
          <div className="process-photos" data-fx="photo" aria-hidden="true">
            {data.items.map((s, i) => s.image && <div key={i} className={i === active ? 'is-active' : undefined}>{photo(s, SIZES.half)}</div>)}
          </div>
        )}
      </div>
    </section>
  );
}
