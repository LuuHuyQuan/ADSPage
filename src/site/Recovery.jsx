import Photo from './Photo.jsx';

export default function Recovery({ data }) {
  if (!data.visible || !data.items.length) return null;
  return (
    <section id="recovery" className="section recovery">
      <div className="wrap recovery-grid">
        <div className="recovery-photo">
          <div className="head"><h2 data-fx="">{data.title}</h2><p>{data.description}</p></div>
          {data.image && <Photo src={data.image} />}
        </div>
        <ol className="story">
          {data.items.map((s, i) => <li key={i} data-fx=""><h3>{s.title}</h3><p className="prose">{s.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}
