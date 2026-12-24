import { useEffect } from 'react';

const clamp = (n) => Math.min(1, Math.max(0, n));

/**
 * Hiệu ứng khi cuộn, phần hình ảnh nằm trong effects.css:
 * - [data-fx]: hiện ra một lần khi vào khung nhìn (được gắn data-in)
 * - [data-panel]: --p chạy 0 → 1 khi phần đó trượt lên thay phần trước
 * - [data-parallax]: --y chạy -1 → 1 khi đi qua màn hình
 * - .steps: --drawn là độ dài đường tiến trình
 * Người dùng bật "giảm chuyển động" thì không có gì chạy và mọi thứ hiện sẵn.
 */
export function useScrollFx(ready) {
  useEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    root.classList.add('fx');

    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.dataset.in = ''; seen.unobserve(e.target); }
    }, { rootMargin: '0px 0px -12% 0px' });
    const watch = () => document.querySelectorAll('[data-fx]:not([data-in])').forEach((el) => seen.observe(el));
    watch();
    const added = new MutationObserver(watch); // ví dụ: ô dịch vụ hiện lại sau khi tìm kiếm
    added.observe(document.getElementById('main'), { childList: true, subtree: true });

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      root.style.setProperty('--scroll', clamp(window.scrollY / (root.scrollHeight - vh || 1)));
      root.style.setProperty('--out', clamp(window.scrollY / vh));
      for (const el of document.querySelectorAll('[data-panel], [data-parallax], .steps')) {
        const box = el.getBoundingClientRect();
        if (el.matches('[data-panel]')) el.style.setProperty('--p', clamp((vh - box.top) / (vh * 0.75)));
        if (el.matches('[data-parallax]')) el.style.setProperty('--y', Math.max(-1, Math.min(1, (box.top + box.height / 2 - vh / 2) / vh)));
        if (el.matches('.steps')) {
          const line = clamp((vh * 0.8 - box.top) / (Math.max(box.height, vh * 0.45)));
          el.style.setProperty('--drawn', line);
          [...el.children].forEach((li, i) => li.classList.toggle('is-on', line >= i / el.children.length + 0.02));
        }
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
