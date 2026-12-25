import Blocks from '../Blocks.jsx';
import { useLanguage } from '../i18n.jsx';
import { has, zaloOf } from '../links.js';
import PageHero from '../PageHero.jsx';

export default function AboutPage({ content }) {
  const { t, to } = useLanguage();
  const { about, settings } = content;
  return (
    <>
      <PageHero title={about.title} text={about.description} image={about.image}>
        <div className="actions">
          <a className="btn" href={zaloOf(settings)} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
          {has(content.services) && <a className="btn btn-outline" href={to('services')}>{t('Xem tất cả dịch vụ')}</a>}
        </div>
      </PageHero>
      <Blocks layout="about" content={content} />
    </>
  );
}
