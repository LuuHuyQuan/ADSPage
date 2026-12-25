import PageHero from '../PageHero.jsx';

export default function PolicyPage({ content: { policy } }) {
  return (
    <>
      <PageHero title={policy.title} />
      <div className="wrap policy">{policy.items.map((p, i) => <section key={i}><h2>{p.title}</h2><p className="prose">{p.text}</p></section>)}</div>
    </>
  );
}
