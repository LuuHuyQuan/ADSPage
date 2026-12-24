import { useEffect } from 'react';

/**
 * Hiệu ứng khi cuộn, phần hình ảnh nằm trong effects.css:
 * - [data-fx]: hiện ra khi vào khung nhìn (được gắn data-in), ẩn đi khi cuộn ngược lên
 * - .photo: --y chạy -1 → 1 khi khung ảnh đi qua màn hình
 * Người dùng bật "giảm chuyển động" thì không có gì chạy và mọi thứ hiện sẵn.
 */
export function useScrollFx(ready) {
  useEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('fx');

    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) e.target.dataset.in = '';
        else if (e.boundingClientRect.top > 0) delete e.target.dataset.in; // ra khỏi mép dưới thì ẩn, để lần sau hiện lại
      }
    }, { rootMargin: '0px 0px -10% 0px' });
    const watch = () => document.querySelectorAll('[data-fx]:not([data-in])').forEach((el) => seen.observe(el));
    watch();
    const added = new MutationObserver(watch); // ví dụ: dịch vụ hiện lại sau khi tìm kiếm
    added.observe(document.getElementById('main'), { childList: true, subtree: true });

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of document.querySelectorAll('.photo')) {
        const box = el.getBoundingClientRect();
        el.style.setProperty('--y', Math.max(-1, Math.min(1, (box.top + box.height / 2 - vh / 2) / vh)));
      }
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    return () => {
      root.classList.remove('fx');
      seen.disconnect();
      added.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    };
  }, [ready]);
}
