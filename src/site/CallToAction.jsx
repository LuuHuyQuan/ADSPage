import { Phone } from 'lucide-react';
import { useLanguage } from './i18n.jsx';
import Form from './Form.jsx';
import { telOf, zaloOf } from './links.js';
import { Rich } from './Text.jsx';

export default function CallToAction({ content, anchor = true, service }) {
  const { t } = useLanguage();
  const { cta: data, settings } = content;
  if (!data.visible) return null;
  return (
    <section id={anchor ? 'contact' : undefined} className="section cta">
      <div className="wrap">
        <div className="cta-box dark" data-fx="">
          <div className="cta-text">
            <h2><Rich text={data.title} /></h2>
            <p>{data.text}</p>
            <div className="actions">
              {settings.phone && <a className="btn btn-white" href={telOf(settings.phone)}><Phone size={18} aria-hidden="true" />{t('Gọi')} {settings.phone}</a>}
              <a className="btn btn-outline" href={zaloOf(settings)} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
            </div>
          </div>
          <Form short settings={settings} service={service} />
        </div>
      </div>
    </section>
  );
}
