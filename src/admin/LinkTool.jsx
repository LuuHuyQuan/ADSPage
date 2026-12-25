import { use, useEffect, useId, useRef, useState } from 'react';
import { Link2 } from 'lucide-react';
import { readLink } from '../../shared/routes.js';
import { PagesContext } from './pages.js';

/** Nút chèn liên kết cho ô nội dung bài viết. Chữ đang bôi đen trở thành chữ của liên kết. */
export default function LinkTool({ area, value, onChange }) {
  const id = useId();
  const pages = use(PagesContext);
  const [open, setOpen] = useState(null); // { from, to, label, url }
  const [error, setError] = useState('');
  const first = useRef(null);
  const caret = useRef(null); // chỗ đặt con trỏ sau khi chèn, chờ ô nhận chữ mới

  useEffect(() => {
    if (caret.current === null) return;
    area.current.focus();
    area.current.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  }, [value, area]);
  const isOpen = Boolean(open);
  useEffect(() => {
    if (!isOpen) return;
    first.current.focus();
    first.current.closest('.ad-link').scrollIntoView({ block: 'center' }); // không để thanh Lưu thay đổi che nút Chèn
  }, [isOpen]);

  function start() {
    const { selectionStart: from, selectionEnd: to } = area.current;
    setError('');
    setOpen({ from, to, label: value.slice(from, to).replace(/\s+/g, ' ').trim(), url: '' });
  }
  function insert() {
    const url = open.url.trim();
    const name = pages.flatMap((g) => g.items).find(([path]) => path === url)?.[1];
    const label = (open.label.trim() || name || url).replace(/\[/g, '(').replace(/\]/g, ')');
    if (!url) return setError('Hãy chọn một trang hoặc dán đường dẫn.');
    if (!readLink(url) || /[\s()[\]]/.test(url)) return setError('Đường dẫn chưa đúng. Hãy sao chép nguyên địa chỉ từ thanh địa chỉ của trình duyệt.');
    // Bôi đen dư khoảng trắng thì giữ khoảng trắng đó ở ngoài liên kết.
    const [, before, after] = value.slice(open.from, open.to).match(/^(\s*)[^]*?(\s*)$/);
    const link = `${before}[${label}](${url})${open.to > open.from ? after : ''}`;
    caret.current = open.from + link.length;
    onChange(value.slice(0, open.from) + link + value.slice(open.to));
    setOpen(null);
  }
  const close = () => { setOpen(null); area.current.focus(); };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); insert(); }
  };

  if (!open) return <button type="button" className="ad-btn ad-link-btn" onClick={start}><Link2 size={18} aria-hidden="true" /> Chèn liên kết</button>;
  return (
    <div className="ad-link" role="group" aria-label="Chèn liên kết" onKeyDown={onKey}>
      <div className="ad-field"><label htmlFor={`${id}-label`}>Chữ hiển thị</label><input ref={first} id={`${id}-label`} value={open.label} placeholder="Để trống thì dùng tên trang" onChange={(e) => setOpen({ ...open, label: e.target.value })} /></div>
      <div className="ad-field">
        <label htmlFor={`${id}-page`}>Dẫn đến trang của bạn</label>
        <div className="ad-row">
          <select id={`${id}-page`} value={pages.some((g) => g.items.some(([path]) => path === open.url)) ? open.url : ''} onChange={(e) => { setError(''); setOpen({ ...open, url: e.target.value }); }}>
            <option value="">Chọn trang</option>
            {pages.map((g) => g.items.length > 0 && <optgroup key={g.group} label={g.group}>{g.items.map(([path, name]) => <option key={path} value={path}>{name}</option>)}</optgroup>)}
          </select>
        </div>
      </div>
      <div className="ad-field"><label htmlFor={`${id}-url`}>Hoặc dán đường dẫn khác</label><input id={`${id}-url`} value={open.url} placeholder="https://" onChange={(e) => { setError(''); setOpen({ ...open, url: e.target.value }); }} /></div>
      {error && <p className="ad-error" role="alert">{error}</p>}
      <div className="ad-row"><button type="button" className="ad-btn is-main" onClick={insert}>Chèn</button><button type="button" className="ad-btn is-plain" onClick={close}>Thôi</button></div>
    </div>
  );
}
