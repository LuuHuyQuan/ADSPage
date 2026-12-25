import { useState } from 'react';
import Blocks from '../Blocks.jsx';
import { Help } from '../Footer.jsx';
import { minutesOf, parseArticle, plainOf, splitLinks } from '../article.js';
import { useLanguage } from '../i18n.jsx';
import { srcSet } from '../images.js';
import { hrefOf, newTab } from '../links.js';
import PageHero from '../PageHero.jsx';
import { PostCards, PostDate } from '../Posts.jsx';
import { Head } from '../Text.jsx';

export default function BlogPage({ content }) {
  const { t } = useLanguage();
  const { blog } = content;
  const topics = [...new Set(blog.items.map((p) => p.category).filter(Boolean))];
  const [topic, setTopic] = useState('');
  const shown = topic ? blog.items.filter((p) => p.category === topic) : blog.items;
  return (
    <>
      <PageHero title={blog.title} text={blog.description}>
        {topics.length > 1 && (
          <div className="topics" role="group" aria-label={t('Chủ đề')}>
            {['', ...topics].map((name) => <button key={name} type="button" aria-pressed={topic === name} onClick={() => setTopic(name)}>{name || t('Tất cả')}</button>)}
          </div>
        )}
      </PageHero>
      <section className="section blog is-list"><div className="wrap"><PostCards key={topic} lead={!topic && shown.length > 2} items={shown} /></div></section>
      <Blocks layout="blog" content={content} />
    </>
  );
}

const bold = (text) => {
  const parts = text.split('**');
  return parts.length % 2 ? parts.map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part)) : text;
};

/** Một dòng chữ trong bài. Liên kết đến trang đang ẩn thì chỉ còn chữ. */
function Line({ text, content }) {
  const { to } = useLanguage();
  const links = [];
  // Giữ chỗ cho liên kết trước khi tách chữ đậm, để "**xem [bài này](...) trước**" vẫn đậm cả câu.
  const marked = splitLinks(text).map((part) => (part.url ? `\uE000${links.push(part) - 1}\uE001` : part.text)).join('');
  const put = (words) => words.split(/\uE000(\d+)\uE001/).map((word, i) => {
    if (i % 2 === 0 || !links[word]) return word;
    const { text: label, url } = links[word];
    const href = hrefOf(url, content, to);
    return href ? <a key={i} href={href} {...newTab(href)}>{bold(label)}</a> : <span key={i}>{bold(label)}</span>;
  });
  const parts = marked.split('**');
  return parts.length % 2 ? parts.map((part, i) => (i % 2 ? <strong key={i}>{put(part)}</strong> : <span key={i}>{put(part)}</span>)) : put(marked);
}

function Block({ block, content }) {
  if (block.type === 'h2') return <h2 id={block.id}><Line text={block.text} content={content} /></h2>;
  if (block.type === 'p') return <p>{block.lines.map((l, i) => <span key={i}>{i > 0 && <br />}<Line text={l} content={content} /></span>)}</p>;
  const List = block.type;
  return <List start={block.start}>{block.lines.map((l, i) => <li key={i}><Line text={l} content={content} /></li>)}</List>;
}

export function Post({ content, item }) {
  const { t, to } = useLanguage();
  const blocks = parseArticle(item.body);
  const headings = blocks.filter((b) => b.type === 'h2');
  const others = content.blog.items.filter((p) => p !== item).sort((a, b) => (b.category === item.category) - (a.category === item.category)).slice(0, 3);
  return (
    <>
      <PageHero title={item.title} text={item.excerpt} trail={[[t('Bài viết'), to('blog')]]}>
        <p className="post-meta">{item.category && <b>{item.category}</b>}<PostDate date={item.date} /><span>{minutesOf(item.body)} {t('phút đọc')}</span></p>
      </PageHero>
      <div className="wrap article-grid">
        <article className="article">
          {item.image && <img className="article-photo" src={item.image} srcSet={srcSet(item.image)} sizes="(max-width: 900px) 100vw, 780px" alt="" />}
          {blocks.map((b, i) => <Block key={i} block={b} content={content} />)}
        </article>
        <aside>
          {headings.length > 1 && <nav className="toc" aria-label={t('Trong bài này')}><h2>{t('Trong bài này')}</h2><ol>{headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{plainOf(h.text)}</a></li>)}</ol></nav>}
          <Help content={content} className="help dark" />
        </aside>
      </div>
      <Blocks layout="post" content={content} own={{ others: () => others.length > 0 && <section className="section blog"><div className="wrap"><Head title={t('Bài viết *khác*')} /><PostCards items={others} /></div></section> }} />
    </>
  );
}
