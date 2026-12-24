import { useEffect, useState } from 'react';
import { api } from '../api.js';
import Header from './Header.jsx';
import Hero from './Hero.jsx';
import Channels from './Channels.jsx';
import Recovery from './Recovery.jsx';
import Services from './Services.jsx';
import Contact from './Contact.jsx';
import { About, Faq, Footer, Highlights, Policy, Process, Stats, Team, Testimonials } from './Sections.jsx';
import { useScrollFx } from './useScrollFx.js';
import './site.css';
import './effects.css';

export default function Site() {
  const [content, setContent] = useState(window.__CONTENT__ || null);
  const [error, setError] = useState('');
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!window.__CONTENT__) api('GET', '/content').then(setContent, (e) => setError(e.message));
  }, []);

  useScrollFx(Boolean(content));

  if (!content) return error ? <p className="load-error">{error}</p> : null;
  const { settings } = content;
  const zaloUrl = `https://zalo.me/${settings.zalo.replace(/\D/g, '')}`;

  return (
    <>
      <a className="skip" href="#main">Đến nội dung chính</a>
      <Header content={content} zaloUrl={zaloUrl} />
      <main id="main">
        <Hero hero={content.hero} zaloUrl={zaloUrl} />
        <Highlights data={content.highlights} />
        <Services data={content.services} zaloUrl={zaloUrl} />
        <Recovery data={content.recovery} />
        <Channels data={content.ads} />
        <About data={content.about} />
        <Process data={content.process} />
        <Stats data={content.stats} />
        <Team data={content.team} />
        <Testimonials data={content.testimonials} />
        <Policy data={content.policy} />
        <Faq data={content.faq} zaloUrl={zaloUrl} />
        <Contact data={content.contact} settings={settings} services={content.services} zaloUrl={zaloUrl} />
      </main>
      <Footer content={content} />
      <a className={pastHero ? 'float-zalo is-shown' : 'float-zalo'} href={zaloUrl} target="_blank" rel="noreferrer">Nhắn Zalo</a>
    </>
  );
}
