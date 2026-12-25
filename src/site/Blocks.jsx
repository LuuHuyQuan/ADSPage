import { MapPin, Mail, MessageCircle, MessagesSquare, Phone } from 'lucide-react';
import CallToAction from './CallToAction.jsx';
import Channels from './Channels.jsx';
import Compare from './Compare.jsx';
import Form from './Form.jsx';
import { useLanguage } from './i18n.jsx';
import { askLink, has, linkOf, newTab, telOf, zaloOf } from './links.js';
import { PostCards } from './Posts.jsx';
import { About, Duo, Faq, Gallery, Process, Recovery, ServiceCards, Stats, Team, Testimonials, Why } from './Sections.jsx';
import Socials from './Socials.jsx';
import { Head } from './Text.jsx';

/** Vài mục đầu và nút xem tất cả. limit là số mục chủ trang chọn, "all" là hiện hết. */
function Latest({ page, className, part, button, children }) {
  const { to } = useLanguage();
  if (!has(part)) return null;
  const shown = part.items.slice(0, Number(part.homeCount) || Infinity);
  return (
    <section id={page} className={`section ${className}`}>
      <div className="wrap">
        <Head title={part.title} text={part.description} />
        {children(shown)}
        {part.items.length > shown.length && <p className="all"><a className="btn btn-outline" href={to(page)}>{button}</a></p>}
      </div>
    </section>
  );
}

function Story({ about }) {
  return (
    <section className="section about">
      <div className={about.image2 ? 'wrap split' : 'wrap split is-text'}>
        {about.image2 && <Duo image={about.image2} />}
        <div>
          <Head left title={about.storyTitle} />
          <p className="prose" data-fx="">{about.story}</p>
        </div>
      </div>
      {about.values.length > 0 && <ol className="wrap values">{about.values.map((v, i) => <li key={i} data-fx="" style={{ '--i': i % 3 }}><h3>{v.title}</h3><p>{v.text}</p></li>)}</ol>}
    </section>
  );
}

/** Kênh nào để trống trong quản trị thì không có thẻ. */
function Ways({ contact, settings }) {
  const { t } = useLanguage();
  const messenger = linkOf(settings.messenger);
  const ways = [
    settings.phone && [Phone, t('Điện thoại'), settings.phone, contact.phoneText, telOf(settings.phone), t('Gọi ngay')],
    settings.zalo && [MessagesSquare, 'Zalo', settings.zalo, contact.zaloText, zaloOf(settings), t('Mở Zalo')],
    messenger && [MessageCircle, 'Messenger', settings.brand, contact.messengerText, messenger, t('Mở Messenger')],
    settings.email && [Mail, 'Email', settings.email, contact.emailText, `mailto:${settings.email}`, t('Gửi email')],
  ].filter(Boolean);
  if (!ways.length) return null;
  return (
    <section className="section ways" aria-label={t('Kênh liên hệ')}>
      <ul className="wrap">
        {ways.map(([Shape, name, value, text, href, action], i) => (
          <li key={name} data-fx="" style={{ '--i': i }}>
            <Shape size={28} strokeWidth={1.7} aria-hidden="true" />
            <h2>{name}</h2><strong>{value}</strong><p>{text}</p>
            <a className="btn btn-small" href={href} {...newTab(href)}>{action}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FullForm({ contact, settings, services }) {
  return (
    <section id="contact" className="section contact">
      <div className="wrap split">
        <div>
          <Head left title={contact.prepareTitle} />
          <ol className="numbered">{contact.prepare.map((p, i) => <li key={i} data-fx="" style={{ '--i': i }}><div><h3>{p.title}</h3><p>{p.text}</p></div></li>)}</ol>
        </div>
        <Form settings={settings} services={services} />
      </div>
    </section>
  );
}

function Visit({ contact, settings }) {
  const { t } = useLanguage();
  const map = contact.showMap && settings.mapQuery;
  return (
    <section className="section visit">
      <div className={map ? 'wrap visit-grid' : 'wrap'}>
        <div className="visit-card dark">
          <h2>{contact.visitTitle}</h2>
          {settings.address && <p><MapPin size={18} aria-hidden="true" />{settings.address}</p>}
          {settings.hours && <p>{t('Giờ làm việc')}: {settings.hours}</p>}
          {contact.visitText && <p>{contact.visitText}</p>}
          {settings.mapQuery && <a className="btn btn-white btn-small" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.mapQuery)}`} target="_blank" rel="noreferrer">{t('Mở Google Maps')}</a>}
          <Socials settings={settings} iconsOnly />
        </div>
        {map && <iframe className="map" title={`${t('Bản đồ')}: ${settings.address}`} loading="lazy" referrerPolicy="no-referrer" src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.mapQuery)}&z=14&output=embed`} />}
      </div>
    </section>
  );
}

/** Vẽ các khối theo thứ tự chủ trang đã xếp. own: những khối chỉ trang này có, hoặc thay cho khối chung. */
export default function Blocks({ layout, content, own = {} }) {
  const { t, to } = useLanguage();
  const { settings } = content;
  // Chọn trùng một khối thì chỉ hiện lần đầu.
  const names = [...new Set(content.layout[layout].map(({ section }) => section))];
  const draw = {
    stats: () => <Stats data={content.stats} />,
    services: () => <Latest page="services" className="services" part={content.services} button={t('Xem tất cả dịch vụ')}>{(items) => <ServiceCards items={items} />}</Latest>,
    blog: () => <Latest page="blog" className="blog" part={content.blog} button={t('Xem tất cả bài viết')}>{(items) => <PostCards items={items} />}</Latest>,
    why: () => <Why data={content.why} />,
    about: () => <About data={content.about} />,
    story: () => <Story about={content.about} />,
    gallery: () => <Gallery data={content.gallery} settings={settings} />,
    compare: () => <Compare data={content.compare} />,
    process: () => <Process data={content.process} />,
    recovery: () => <Recovery data={content.recovery} />,
    ads: () => <Channels data={content.ads} ask={askLink(content, layout, to)} />,
    team: () => <Team data={content.team} />,
    testimonials: () => <Testimonials data={content.testimonials} />,
    faq: () => content.faq.visible && <Faq title={content.faq.title} items={content.faq.items.map((f) => [f.question, f.answer])} settings={settings} />,
    cta: () => <CallToAction content={content} anchor={!names.includes('form')} />,
    form: () => <FullForm contact={content.contact} settings={settings} services={content.services} />,
    ways: () => <Ways contact={content.contact} settings={settings} />,
    visit: () => <Visit contact={content.contact} settings={settings} />,
    ...own,
  };
  return names.map((name) => draw[name] && <Block key={name} draw={draw[name]} />);
}
const Block = ({ draw }) => draw();
