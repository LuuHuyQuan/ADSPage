import { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { localize } from '../../shared/languages.js';
import { api } from '../api.js';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import Channels from './Channels.jsx';
import Recovery from './Recovery.jsx';
import Compare from './Compare.jsx';
import { CallToAction, Platforms } from './Banners.jsx';
import { LanguageContext, langFromPath, useLanguage } from './i18n.jsx';
import Services from './Services.jsx';
import Contact from './Contact.jsx';
import { About, Faq, Footer, Highlights, Policy, Process, Stats, Team, Testimonials } from './Sections.jsx';
import { useScrollFx } from './useScrollFx.js';
import './site.css';
import './effects.css';

function SkipLink() {
  const { t } = useLanguage();
  return <a className="skip" href="#main">{t('Đến nội dung chính')}</a>;
}
function FloatingZalo({ shown, href }) {
  const { t } = useLanguage();
  return <a className={shown ? 'float-zalo is-shown' : 'float-zalo'} href={href} target="_blank" rel="noreferrer">{t('Nhắn Zalo')}</a>;
}

export default function Site() {
  const [full, setFull] = useState(window.__CONTENT__ || null); // nội dung cả hai ngôn ngữ
  const [lang, setLang] = useState(langFromPath);
  const content = useMemo(() => full && localize(full, lang), [full, lang]);
  const [error, setError] = useState('');
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!window.__CONTENT__) api('GET', '/content').then(setFull, (e) => setError(e.message));
  }, []);

  useEffect(() => {
    const onPop = () => setLang(langFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    if (content) document.title = content.settings.seoTitle;
  }, [lang, content]);

  const language = useMemo(() => ({
    lang,
    switchTo(next) {
      if (next === lang) return;
      window.history.pushState(null, '', (next === 'en' ? '/en' : '/') + window.location.hash);
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (document.startViewTransition && !calm) document.startViewTransition(() => flushSync(() => setLang(next)));
      else setLang(next);
    },
  }), [lang]);

  useScrollFx(Boolean(content));

  if (!content) return error ? <p className="load-error">{error}</p> : null;
  const { settings } = content;
  const zaloUrl = `https://zalo.me/${settings.zalo.replace(/\D/g, '')}`;

  return (
    <LanguageContext value={language}>
      <SkipLink />
      <Header content={content} zaloUrl={zaloUrl} />
      <main id="main">
        <Hero hero={content.hero} zaloUrl={zaloUrl} />
        <Highlights data={content.highlights} />
        <Platforms />
        <Services data={content.services} zaloUrl={zaloUrl} />
        <Compare data={content.compare} brand={settings.brand} />
        <Recovery data={content.recovery} />
        <Channels data={content.ads} />
        <About data={content.about} />
        <Process data={content.process} />
        <Stats data={content.stats} />
        <Team data={content.team} />
        <Testimonials data={content.testimonials} />
        <Policy data={content.policy} />
        <Faq data={content.faq} zaloUrl={zaloUrl} />
        <CallToAction data={content.cta} zaloUrl={zaloUrl} />
        <Contact data={content.contact} settings={settings} services={content.services} zaloUrl={zaloUrl} />
      </main>
      <Footer content={content} />
      <FloatingZalo shown={pastHero} href={zaloUrl} />
    </LanguageContext>
  );
}
