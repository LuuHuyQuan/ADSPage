import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { useLanguage } from './i18n.jsx';

const SLIDE_MS = 6500;

export default function Hero({ hero, zaloUrl }) {
  const { t } = useLanguage();
  const { slides } = hero;
  const many = slides.length > 1;
  const [{ now, before }, setSlide] = useState({ now: 0, before: null });
  const [playing, setPlaying] = useState(() => many && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [held, setHeld] = useState(false); // tạm dừng khi rê chuột hoặc đang dùng bàn phím trong banner
  const touchX = useRef(null);

  const go = (to) => setSlide((s) => {
    const next = (to + slides.length) % slides.length;
    return next === s.now ? s : { now: next, before: s.now };
  });

  useEffect(() => {
    if (!playing || held) return;
    const timer = setTimeout(() => !document.hidden && go(now + 1), SLIDE_MS);
    const onVisible = () => !document.hidden && go(now + 1);
    document.addEventListener('visibilitychange', onVisible);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', onVisible); };
  }, [playing, held, now]);

  return (
    <section
      className="hero" aria-roledescription={t('băng ảnh')} aria-label={t('Giới thiệu')}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', (e.clientX - box.left) / box.width - 0.5);
        e.currentTarget.style.setProperty('--my', (e.clientY - box.top) / box.height - 0.5);
      }}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (many && Math.abs(dx) > 60) go(now + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="hero-media" aria-hidden="true">
        {slides.map((s, i) => s.image && (
          <div key={i} className={`hero-slide${i === now ? ' is-now' : ''}${i === before ? ' is-before' : ''}`}>
            <img src={s.image} alt="" style={{ objectPosition: s.focus || 'center' }} fetchPriority={i === 0 ? 'high' : 'low'} />
          </div>
        ))}
      </div>
      <div className="wrap hero-grid">
        <div>
          <div className="hero-texts">
            {slides.map((s, i) => {
              const Title = i === 0 ? 'h1' : 'h2';
              return (
                <div key={i} className={i === now ? 'hero-copy is-now' : 'hero-copy'} aria-hidden={i !== now}>
                  <Title>{s.title} <span>{s.highlight}</span></Title>
                  <p>{s.description}</p>
                </div>
              );
            })}
          </div>
          <div className="actions">
            <a className="btn btn-white" href={zaloUrl} target="_blank" rel="noreferrer">{hero.primaryButton}</a>
            <a className="btn btn-ghost" href="#services">{hero.secondaryButton}</a>
          </div>
          {many && (
            <div className="hero-nav">
              <button type="button" onClick={() => go(now - 1)} aria-label={t('Ảnh trước')}><ArrowLeft size={20} /></button>
              <button type="button" onClick={() => go(now + 1)} aria-label={t('Ảnh sau')}><ArrowRight size={20} /></button>
              <button type="button" onClick={() => setPlaying(!playing)} aria-label={t(playing ? 'Dừng tự chuyển ảnh' : 'Tự chuyển ảnh')}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
              <div className="hero-dots">
                {slides.map((s, i) => (
                  <button type="button" key={i} aria-label={`${t('Ảnh')} ${i + 1}: ${s.title}`} aria-current={i === now} onClick={() => go(i)}>
                    {s.image && <img src={s.image} alt="" style={{ objectPosition: s.focus || 'center' }} />}
                    <i key={`${i === now}-${playing && !held}`} className={i === now && playing && !held ? 'is-running' : ''} style={{ animationDuration: `${SLIDE_MS}ms` }} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
