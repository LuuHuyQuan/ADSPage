import { useLanguage } from './i18n.jsx';

const NAMES = [['Facebook', 'TikTok', 'Messenger', 'Instagram'], ['YouTube', 'Zalo', 'Shopee', 'Google']];

/** Hai dải tên nền tảng trôi ngược chiều nhau theo thao tác cuộn. */
export function Platforms() {
  return (
    <div className="platforms" data-parallax aria-hidden="true">
      {NAMES.map((row, i) => (
        <p key={i}>{[...row, ...row, ...row].map((n, j) => <span key={j}>{n}</span>)}</p>
      ))}
    </div>
  );
}

/** Ảnh lớn nở ra kín màn hình khi cuộn tới. */
export function CallToAction({ data, zaloUrl }) {
  const { t } = useLanguage();
  if (!data.visible) return null;
  return (
    <section className="cta" data-panel>
      {data.image && <img src={data.image} alt="" loading="lazy" />}
      <div className="wrap">
        <h2>{data.title}</h2>
        <p>{data.text}</p>
        <div className="actions">
          <a className="btn btn-white" href="#contact">{data.button}</a>
          <a className="btn btn-ghost" href={zaloUrl} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
        </div>
      </div>
    </section>
  );
}
