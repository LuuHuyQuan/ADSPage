import { useState } from 'react';
import { Check, Search } from 'lucide-react';
import Blocks from '../Blocks.jsx';
import CallToAction from '../CallToAction.jsx';
import { find } from '../find.js';
import { useLanguage } from '../i18n.jsx';
import Icon from '../Icon.jsx';
import { lines } from '../lines.js';
import { telOf, zaloOf } from '../links.js';
import PageHero from '../PageHero.jsx';
import { Faq, ServiceCards } from '../Sections.jsx';
import { Head, Rich, pairs } from '../Text.jsx';

export default function ServicesPage({ content }) {
  const { t } = useLanguage();
  const { services, settings } = content;
  const [query, setQuery] = useState('');
  const found = query.trim() ? find(services.items, query, ['title', 'text', 'details']) : services.items;
  return (
    <>
      <PageHero title={services.title} text={services.description}>
        <label className="search">
          <Search size={20} aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Ví dụ: bị hack, tick xanh')} aria-label={t('Tìm dịch vụ')} />
        </label>
      </PageHero>
      <section className="section services">
        <div className="wrap">
          <ServiceCards items={found} />
          <p className="services-empty" role="status">
            {!found.length && <>{t('Chưa có dịch vụ nào khớp với')} “{query}”. <a className="link" href={zaloOf(settings)} target="_blank" rel="noreferrer">{t('Nhắn Zalo để hỏi trực tiếp')}</a></>}
          </p>
        </div>
      </section>
      <Blocks layout="services" content={content} />
    </>
  );
}

export function ServiceDetail({ content, item }) {
  const { t, to } = useLanguage();
  const { services, settings } = content;
  const at = services.items.indexOf(item);
  const others = [...services.items.slice(at + 1), ...services.items.slice(0, at)].slice(0, 3);
  const problems = pairs(item.problems);
  const prepare = pairs(item.prepare);
  const includes = lines(item.includes);
  const own = {
    intro: () => (includes.length > 0 || item.details) && (
      <section className="section service-intro">
        <div className="wrap split">
          <div className="lead" data-fx=""><Icon name={item.icon} size={44} strokeWidth={1.4} /><p className="prose">{item.details || item.text}</p></div>
          {includes.length > 0 && <div className="includes" data-fx=""><h2><Rich text={t('Bạn *nhận được gì*')} /></h2><ul className="ticks">{includes.map((l) => <li key={l}><Check size={16} strokeWidth={3} aria-hidden="true" />{l}</li>)}</ul></div>}
        </div>
      </section>
    ),
    cases: () => problems.length > 0 && (
      <section className="section cases">
        <div className="wrap">
          <Head title={t('Trường hợp *thường gặp*')} />
          <ul className={`case-list has-${problems.length}`}>{problems.map(([name, text], i) => <li key={i} data-fx="" style={{ '--i': i % 3 }}><h3>{name}</h3><p>{text}</p></li>)}</ul>
        </div>
      </section>
    ),
    prepare: () => prepare.length > 0 && (
      <section className="section prepare">
        <div className="wrap split">
          <Head left title={t('Chuẩn bị *trước khi nhắn*')} />
          <ol className="numbered">{prepare.map(([name, text], i) => <li key={i} data-fx="" style={{ '--i': i }}><div><h3>{name}</h3><p>{text}</p></div></li>)}</ol>
        </div>
      </section>
    ),
    questions: () => <Faq title={t('Hỏi thêm về *dịch vụ này*')} items={pairs(item.questions, '?')} settings={settings} />,
    cta: () => <CallToAction content={content} service={item.title} anchor={!content.layout.service.some((b) => b.section === 'form')} />,
    related: () => others.length > 0 && <section className="section services is-related"><div className="wrap"><Head title={t('Dịch vụ *khác*')} /><ServiceCards items={others} /></div></section>,
  };
  return (
    <>
      <PageHero title={item.title} text={item.text} image={item.image} trail={[[t('Dịch vụ'), to('services')]]}>
        <div className="actions">
          <a className="btn" href={zaloOf(settings)} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>
          {settings.phone && <a className="btn btn-outline" href={telOf(settings.phone)}>{settings.phone}</a>}
        </div>
      </PageHero>
      <Blocks layout="service" content={content} own={own} />
    </>
  );
}
