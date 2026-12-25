import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Pause, Play } from 'lucide-react';
import { srcSet } from './images.js';
import { useLanguage } from './i18n.jsx';
import { lines } from './lines.js';
import { zaloOf } from './links.js';

const SIZES = '(max-width: 900px) 88vw, 480px';

/** Chữ và ảnh đổi cùng nhau. Ảnh nằm trong khung vòm, phía sau là tên các nền tảng viết rỗng. */
export default function Hero({ hero, settings, hasServices }) {
  const { t, to } = useLanguage();
  const { slides } = hero;
  const many = slides.length > 1;
  const slideMs = (Number(hero.seconds) || 0) * 1000; // 0: khách tự bấm
  const [{ now, before }, setSlide] = useState({ now: 0, before: null });
  const [playing, setPlaying] = useState(many && slideMs > 0);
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

  const go = (target) => setSlide((s) => {
    const next = (target + slides.length) % slides.length;
    return next === s.now ? s : { now: next, before: s.now };
  });

  useEffect(() => {
    if (!playing || held) return;
    const timer = setTimeout(() => !document.hidden && go(now + 1), slideMs);
    const onVisible = () => !document.hidden && go(now + 1);
    document.addEventListener('visibilitychange', onVisible);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', onVisible); };
  }, [playing, held, now, slideMs]);

  const slide = slides[now];

  return (
    <section
      className="hero" aria-roledescription={t('băng ảnh')} aria-label={t('Giới thiệu')}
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
      <div className="wrap hero-grid">
        <div className="hero-side">
          {hero.badge && <p className="badge"><i aria-hidden="true" />{hero.badge}</p>}
          <div className="hero-texts">
            {!slides.length && <div className="hero-copy is-now"><h1>{settings.brand}</h1></div>}
            {slides.map((s, i) => {
              const Title = i === 0 ? 'h1' : 'h2';
              return (
                <div key={i} className={i === now ? 'hero-copy is-now' : 'hero-copy'} aria-hidden={i !== now}>
                  <Title>{s.title} <em>{s.highlight}</em></Title>
                  <p>{s.description}</p>
                </div>
              );
            })}
          </div>
          <ul className="checks">{lines(hero.checks).map((c) => <li key={c}><Check size={16} strokeWidth={3} aria-hidden="true" />{c}</li>)}</ul>
          <div className="actions">
            {hero.primaryButton && <a className="btn" href={zaloOf(settings)} target="_blank" rel="noreferrer">{hero.primaryButton}</a>}
            {hasServices && hero.secondaryButton && <a className="btn btn-outline" href={to('services')}>{hero.secondaryButton}</a>}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-words" aria-hidden="true">{lines(hero.words).map((w) => <span key={w}>{w}</span>)}</div>
          {many || slide?.image ? <div className="hero-frame" aria-hidden="true">
            {slides.map((s, i) => (
              <div key={i} className={`hero-slide${i === now ? ' is-now' : ''}${i === before ? ' is-before' : ''}`}>
                {s.image && (warm || i === now || i === before) && <img src={s.image} srcSet={srcSet(s.image)} sizes={SIZES} alt="" style={{ objectPosition: s.focus || 'center' }} fetchPriority={i === 0 ? 'high' : 'low'} />}
              </div>
            ))}
          </div> : null}
          {slide?.noteTop && <p key={`a${now}`} className="note is-top"><Check size={16} strokeWidth={3} aria-hidden="true" />{slide.noteTop}</p>}
          {slide?.noteBottom && <p key={`b${now}`} className="note is-bottom"><Check size={16} strokeWidth={3} aria-hidden="true" />{slide.noteBottom}</p>}
          {many && (
            <div className="hero-nav">
              <button type="button" onClick={() => go(now - 1)} aria-label={t('Ảnh trước')}><ArrowLeft size={18} /></button>
              <div className={playing && !held ? 'hero-dots is-running' : 'hero-dots'} style={{ '--slide': `${slideMs}ms` }}>
                {slides.map((s, i) => <button type="button" key={i} aria-label={`${t('Ảnh')} ${i + 1}: ${s.title}`} aria-current={i === now} onClick={() => go(i)}><i /></button>)}
              </div>
              {slideMs > 0 && <button type="button" onClick={() => setPlaying(!playing)} aria-label={t(playing ? 'Dừng tự chuyển ảnh' : 'Tự chuyển ảnh')}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>}
              <button type="button" onClick={() => go(now + 1)} aria-label={t('Ảnh sau')}><ArrowRight size={18} /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
