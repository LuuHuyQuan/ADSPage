import Blocks from '../Blocks.jsx';
import Hero from '../Hero.jsx';
import { has } from '../links.js';

export default function Home({ content }) {
  return (
    <>
      <Hero hero={content.hero} settings={content.settings} hasServices={has(content.services)} />
      <Blocks layout="home" content={content} />
    </>
  );
}
