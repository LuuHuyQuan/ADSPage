import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { SIZES, srcSet } from './images.js';
import { useLanguage } from './i18n.jsx';

const SLIDE_MS = 6500;

export default function Hero({ hero, zaloUrl, hasServices }) {
  const { t } = useLanguage();
  const { slides } = hero;
  const many = slides.length > 1;
  const [{ now, before }, setSlide] = useState({ now: 0, before: null });
  const [playing, setPlaying] = useState(many);
  const [held, setHeld] = useState(false); // tạm dừng khi rê chuột hoặc đang dùng bàn phím trong banner
  const [warm, setWarm] = useState(false); // ảnh các banner sau chỉ tải khi trang đã tải xong
  const touch = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
    const start = () => setWarm(true);
    if (document.readyState === 'complete') { start(); return; }
    window.addEventListener('load', start);
    return () => window.removeEventListener('load', start);
  }, []);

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
      className="hero dark" aria-roledescription={t('băng ảnh')} aria-label={t('Giới thiệu')}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => { const { clientX, clientY } = e.touches[0]; touch.current = { clientX, clientY }; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current.clientX;
        const dy = e.changedTouches[0].clientY - touch.current.clientY;
        // Ngón tay cuộn trang thường hơi chéo, chỉ đổi ảnh khi vuốt ngang rõ ràng.
        if (many && Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(now + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="hero-media" aria-hidden="true">
        {slides.map((s, i) => (
          <div key={i} className={`hero-slide${i === now ? ' is-now' : ''}${i === before ? ' is-before' : ''}`}>
            {s.image && (warm || i === now || i === before) && <img src={s.image} srcSet={srcSet(s.image)} sizes={SIZES.hero} alt="" style={{ objectPosition: s.focus || 'center' }} fetchPriority={i === 0 ? 'high' : 'low'} />}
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
            <a className="btn" href={zaloUrl} target="_blank" rel="noreferrer">{hero.primaryButton}</a>
            {hasServices && <a className="btn btn-outline" href="#services">{hero.secondaryButton}</a>}
          </div>
          {many && (
            <div className="hero-nav">
              <button type="button" onClick={() => go(now - 1)} aria-label={t('Ảnh trước')}><ArrowLeft size={20} /></button>
              <button type="button" onClick={() => go(now + 1)} aria-label={t('Ảnh sau')}><ArrowRight size={20} /></button>
              <button type="button" onClick={() => setPlaying(!playing)} aria-label={t(playing ? 'Dừng tự chuyển ảnh' : 'Tự chuyển ảnh')}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
              <div className={playing && !held ? 'hero-dots is-running' : 'hero-dots'} style={{ '--slide': `${SLIDE_MS}ms` }}>
                {slides.map((s, i) => (
                  <button type="button" key={i} aria-label={`${t('Ảnh')} ${i + 1}: ${s.title}`} aria-current={i === now} onClick={() => go(i)}>
                    <i />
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
