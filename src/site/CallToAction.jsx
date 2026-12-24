import Photo from './Photo.jsx';
import { useLanguage } from './i18n.jsx';

export default function CallToAction({ data, zaloUrl }) {
  const { t } = useLanguage();
  if (!data.visible) return null;
  return (
    <section className={data.image ? 'cta dark' : 'cta dark is-text'}>
      {data.image && <Photo src={data.image} />}
      <div className="cta-text" data-fx="side">
        <h2>{data.title}</h2>
        <p>{data.text}</p>
        <div className="actions">
          <a className="btn" href="#contact">{data.button}</a>
          <a className="btn btn-outline" href={zaloUrl} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
        </div>
      </div>
    </section>
  );
}
