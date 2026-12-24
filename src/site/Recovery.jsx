import Photo from './Photo.jsx';

export default function Recovery({ data }) {
  if (!data.visible || !data.items.length) return null;
  return (
    <section id="recovery" className="section recovery dark">
      <div className="wrap">
        <div className="recovery-head" data-fx="head"><h2>{data.title}</h2><p>{data.description}</p></div>
        {data.image && <Photo src={data.image} sizes="(max-width: 1240px) 100vw, 1200px" />}
        <ol className="story">
          {data.items.map((s, i) => <li key={i} data-fx="line" style={{ '--i': i % 4 }}><div><h3>{s.title}</h3><p className="prose">{s.text}</p></div></li>)}
        </ol>
      </div>
    </section>
  );
}
