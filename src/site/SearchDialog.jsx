import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { useLanguage } from './i18n.jsx';
import { find } from './find.js';
import { has, zaloOf } from './links.js';

/** Tìm trong cả dịch vụ và bài viết. Chưa gõ gì thì gợi ý vài mục đầu. */
export default function SearchDialog({ dialog, content }) {
  const { t, to } = useLanguage();
  const [query, setQuery] = useState('');
  const groups = [['services', 'Dịch vụ', 'text', 'details'], ['blog', 'Bài viết', 'excerpt', 'category']]
    .filter(([id]) => has(content[id]))
    .map(([id, label, ...keys]) => [id, label, query.trim() ? find(content[id].items, query, ['title', ...keys]) : content[id].items.slice(0, 4)])
    .filter(([, , found]) => found.length);
  const close = () => dialog.current.close();
  return (
    <dialog ref={dialog} className="search-dialog" aria-label={t('Tìm kiếm')} onClick={(e) => e.target === dialog.current && close()}>
      <div className="search-inner">
        <label className="search">
          <Search size={20} aria-hidden="true" />
          <input type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('Ví dụ: bị hack, tick xanh')} aria-label={t('Bạn cần tìm gì?')} />
          <button type="button" className="icon-btn" onClick={close} aria-label={t('Đóng')}><X size={20} aria-hidden="true" /></button>
        </label>
        <div className="search-results">
          {groups.map(([id, label, found]) => (
            <section key={id} aria-label={t(label)}>
              <h2>{t(label)}</h2>
              <ul>{found.slice(0, 6).map((item) => <li key={item.slug}><a href={to(id, item.slug)}><strong>{item.title}</strong><span>{item.text || item.excerpt}</span></a></li>)}</ul>
            </section>
          ))}
          <p role="status">{query.trim() && !groups.length ? <>{t('Không tìm thấy gì cho')} “{query}”. <a className="link" href={zaloOf(content.settings)} target="_blank" rel="noreferrer">{t('Nhắn Zalo để hỏi trực tiếp')}</a></> : null}</p>
        </div>
      </div>
    </dialog>
  );
}
