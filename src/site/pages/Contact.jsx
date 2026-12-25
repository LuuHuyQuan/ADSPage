import Blocks from '../Blocks.jsx';
import PageHero from '../PageHero.jsx';

export default function ContactPage({ content }) {
  const { contact } = content;
  return (
    <>
      <PageHero title={contact.title} text={contact.description} image={contact.image} />
      <Blocks layout="contact" content={content} />
    </>
  );
}
