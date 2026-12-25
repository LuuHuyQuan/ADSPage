import { srcSet } from './images.js';
import { useLanguage } from './i18n.jsx';

export function PostDate({ date }) {
  const { lang } = useLanguage();
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) return null;
  // Giờ chuẩn UTC ở cả máy chủ và trình duyệt, nếu không hai nơi có thể lệch nhau một ngày.
  const text = lang === 'en' ? new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d)) : `${d}/${m}/${y}`;
  return <time dateTime={date}>{text}</time>;
}

export function PostCards({ items, lead = false }) {
  const { to } = useLanguage();
  return (
    <ul className={lead ? 'posts has-lead' : items.length === 3 ? 'posts is-three' : 'posts'}>
      {items.map((p, i) => (
        <li key={p.slug} data-fx="" style={{ '--i': i % 3 }}>
          <a className="post-card" href={to('blog', p.slug)}>
            <span className="post-photo">{p.image && <img src={p.image} srcSet={srcSet(p.image)} sizes={lead && i === 0 ? '(max-width: 900px) 100vw, 780px' : '(max-width: 700px) 100vw, 400px'} alt="" loading="lazy" />}</span>
            <span className="post-text">
              <span className="post-meta">{p.category && <b>{p.category}</b>}<PostDate date={p.date} /></span>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
