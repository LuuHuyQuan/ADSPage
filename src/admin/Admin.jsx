import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, Inbox, KeyRound, LogOut, Trash2 } from 'lucide-react';
import { api } from '../api.js';
import { isTranslatable } from '../../shared/languages.js';
import Fields from './Fields.jsx';
import { SECTIONS } from './schema.js';
import { PagesContext, pagesOf } from './pages.js';
import { UploadingContext } from './uploading.js';
import './admin.css';

const setupCode = new URLSearchParams(window.location.search).get('setup');

const hasText = (f) => (f.type === 'list' ? f.fields.some(hasText) : ['text', 'area'].includes(f.type) && isTranslatable(f.key));

/** Lấy bản máy chủ vừa lưu, nhưng giữ những gì chủ trang gõ thêm trong lúc chờ. */
function merge(now, sent, stored) {
  if (now === sent) return stored;
  if (!now || !sent || !stored || typeof now !== 'object') return now;
  if (Array.isArray(now)) return now.length === sent.length && now.length === stored.length ? now.map((v, i) => merge(v, sent[i], stored[i])) : now;
  return Object.fromEntries(Object.keys(now).map((k) => [k, merge(now[k], sent[k], stored[k])]));
}

function PasswordForm({ needsSetup, onDone, expired }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const { password, repeat } = Object.fromEntries(new FormData(e.currentTarget));
    if (needsSetup && password !== repeat) return setError('Hai mật khẩu chưa giống nhau.');
    setBusy(true);
    setError('');
    try {
      if (needsSetup) {
        await api('POST', '/setup', { code: setupCode, password });
        window.history.replaceState(null, '', '/admin');
      } else await api('POST', '/login', { password });
      onDone();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (needsSetup && !setupCode) {
    return <div className="ad-login"><div><h1>Chưa có mật khẩu quản trị</h1><p>Mở liên kết thiết lập hiện trong cửa sổ đang chạy máy chủ để tạo mật khẩu.</p></div></div>;
  }
  return (
    <div className="ad-login">
      <form onSubmit={submit}>
        <h1>{needsSetup ? 'Tạo mật khẩu quản trị' : 'Đăng nhập quản trị'}</h1>
        {expired && <p>Phiên đăng nhập đã hết. Đăng nhập lại để lưu tiếp, nội dung đang sửa vẫn còn.</p>}
        <label>Mật khẩu<input name="password" type="password" required minLength={needsSetup ? 8 : undefined} autoFocus autoComplete={needsSetup ? 'new-password' : 'current-password'} /></label>
        {needsSetup && <label>Nhập lại mật khẩu<input name="repeat" type="password" required autoComplete="new-password" /></label>}
        {needsSetup && <p className="ad-hint">Ít nhất 8 ký tự.</p>}
        {error && <p className="ad-error" role="alert">{error}</p>}
        <button className="ad-btn is-main" disabled={busy}>{needsSetup ? 'Tạo mật khẩu' : 'Đăng nhập'}</button>
      </form>
    </div>
  );
}

function Messages({ messages, setMessages, fail }) {
  const act = (promise, next) => promise.then(() => setMessages(next), fail);
  const markRead = (m) => act(api('PATCH', `/admin/messages/${m.id}`, { read: !m.read }), (all) => all.map((x) => (x.id === m.id ? { ...x, read: !m.read } : x)));
  const remove = (m) => window.confirm(`Xóa vĩnh viễn yêu cầu của ${m.name}?`) && act(api('DELETE', `/admin/messages/${m.id}`), (all) => all.filter((x) => x.id !== m.id));

  if (!messages) return <p className="ad-empty">Đang tải…</p>;
  if (!messages.length) return <p className="ad-empty">Chưa có yêu cầu nào. Khi khách gửi biểu mẫu liên hệ, thông tin sẽ hiện ở đây.</p>;
  return messages.map((m) => (
    <article key={m.id} className={m.read ? 'ad-message' : 'ad-message is-new'}>
      <header>
        <h3>{m.name}</h3>
        <a href={`tel:${m.phone.replace(/[^\d+]/g, '')}`}>{m.phone}</a>
        <time dateTime={m.at}>{new Date(m.at).toLocaleString('vi-VN')}</time>
      </header>
      <p><b>{m.service || 'Chưa rõ, cần tư vấn'}</b></p>
      {m.text && <p className="ad-message-text">{m.text}</p>}
      <div className="ad-row">
        <button type="button" className="ad-btn" onClick={() => markRead(m)}>{m.read ? 'Đánh dấu chưa xử lý' : 'Đánh dấu đã xử lý'}</button>
        <button type="button" className="ad-btn is-plain" onClick={() => remove(m)}><Trash2 size={17} aria-hidden="true" /> Xóa</button>
      </div>
    </article>
  ));
}

function ChangePassword({ fail }) {
  const [note, setNote] = useState(null);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      await api('POST', '/admin/password', Object.fromEntries(new FormData(form)));
      form.reset();
      setNote({ ok: true, text: 'Đã đổi mật khẩu. Các thiết bị khác đã bị đăng xuất.' });
    } catch (err) {
      if (err.status === 401) fail(err);
      else setNote({ text: err.message });
    }
  }
  return (
    <form className="ad-form ad-narrow" onSubmit={submit}>
      <div className="ad-field"><label htmlFor="current">Mật khẩu hiện tại</label><input id="current" name="current" type="password" required autoComplete="current-password" /></div>
      <div className="ad-field"><label htmlFor="password">Mật khẩu mới</label><input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" /></div>
      {note && <p className={note.ok ? 'ad-ok' : 'ad-error'} role="status">{note.text}</p>}
      <button className="ad-btn is-main">Đổi mật khẩu</button>
    </form>
  );
}

export default function Admin() {
  const [session, setSession] = useState(null);
  const [draft, setDraft] = useState(null);
  const [saved, setSaved] = useState(null);
  const [messages, setMessages] = useState(null);
  const [tab, setTab] = useState('settings');
  const [lang, setLang] = useState('vi');
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState(null);
  const [query, setQuery] = useState({ text: '', keys: null }); // lọc ô chữ trong mục có nhiều ô
  const [revision, setRevision] = useState(0); // tăng lên để dựng lại biểu mẫu khi bỏ thay đổi

  const [uploads, setUploads] = useState(0);
  const trackUpload = useCallback((by) => setUploads((n) => n + by), []);
  const handled = useRef(0); // đếm số lần đánh dấu hoặc xóa yêu cầu

  const dirty = draft !== saved;
  const expire = useCallback(() => setSession({ authed: false, needsSetup: false }), []);
  const fail = useCallback((err) => { setNote({ text: err.message }); if (err.status === 401) expire(); }, [expire]);

  useEffect(() => { document.title = 'Quản trị trang web'; api('GET', '/session').then(setSession, fail); }, [fail]);
  useEffect(() => {
    // Có draft nghĩa là vừa đăng nhập lại: giữ bản đang sửa.
    if (session?.authed && !draft) api('GET', '/admin/content').then((c) => { setDraft(c); setSaved(c); }, fail);
  }, [session?.authed, draft, fail]);
  // Yêu cầu mới của khách tự hiện, không cần tải lại trang. Mất mạng thoáng qua thì không báo lỗi khi đang sửa phần khác.
  useEffect(() => {
    if (!session?.authed) return;
    const load = () => {
      const before = handled.current;
      // Danh sách lấy từ trước khi đánh dấu hoặc xóa thì đã cũ, bỏ qua.
      return api('GET', '/admin/messages').then((all) => before === handled.current && setMessages(all), (err) => (err.status === 401 || tab === 'messages') && fail(err));
    };
    load();
    const timer = setInterval(() => !document.hidden && load(), 60000);
    window.addEventListener('focus', load);
    return () => { clearInterval(timer); window.removeEventListener('focus', load); };
  }, [session?.authed, tab, fail]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  async function save() {
    setSaving(true);
    setNote(null);
    try {
      const send = (base) => api('PUT', '/admin/content', { ...draft, base });
      const { content, untranslated } = await send(saved).catch((err) => {
        if (err.status !== 409 || !window.confirm('Nội dung đã được sửa ở tab hoặc máy khác sau khi bạn mở trang này. Vẫn lưu đè bằng bản ở đây?')) throw err;
        return send();
      });
      setSaved(content);
      setDraft((d) => merge(d, draft, content));
      setNote({ ok: true, text: untranslated ? `Đã lưu. ${untranslated} ô tiếng Anh vẫn là câu mẫu cũ nên đã được bỏ trống, hãy dịch lại ở tab English.` : 'Đã lưu. Trang web đã được cập nhật.' });
    } catch (err) { fail(err); }
    setSaving(false);
  }
  async function logout() {
    if (dirty && !window.confirm('Có thay đổi chưa lưu. Vẫn đăng xuất?')) return;
    try {
      await api('POST', '/logout');
      setDraft(null);
      setSaved(null);
      setNote(null);
      expire();
    } catch (err) { fail(err); }
  }

  if (!session) return note ? <p className="ad-empty">{note.text}</p> : null;
  if (!session.authed) return <PasswordForm needsSetup={session.needsSetup} expired={dirty} onDone={() => { setNote(null); setSession({ authed: true }); }} />;
  if (!draft) return <p className="ad-empty">{note ? note.text : 'Đang tải nội dung…'}</p>;

  const section = SECTIONS.find((s) => s.id === tab);
  const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').replace(/[‘’]/g, "'").replace(/\*/g, '').toLowerCase();
  // Chỉ lọc lại khi gõ ô tìm. Lọc theo chữ đang sửa thì ô vừa tìm được sẽ biến mất giữa lúc gõ.
  const find = (text) => {
    const wanted = plain(text.trim());
    const matches = (f) => [f.label, draft[tab][f.key], draft[tab][`${f.key}_en`]].some((v) => plain(v || '').includes(wanted));
    setQuery({ text, keys: wanted ? section.fields.filter((f) => f.type !== 'heading' && matches(f)).map((f) => f.key) : null });
  };
  const fields = query.keys ? section.fields.filter((f) => query.keys.includes(f.key)) : section?.fields;
  const unread = (messages || []).filter((m) => !m.read).length;
  const tabButton = (id, children) => <button key={id} type="button" disabled={uploads > 0} aria-current={tab === id ? 'page' : undefined} onClick={() => { setTab(id); setQuery({ text: '', keys: null }); window.scrollTo(0, 0); }}>{children}</button>;

  return (
    <div className="ad">
      <aside>
        <strong className="ad-brand">{draft.settings.brand}</strong>
        <nav aria-label="Các phần của trang">
          {tabButton('messages', <><Inbox size={18} aria-hidden="true" /> Yêu cầu của khách {unread > 0 && <b>{unread}</b>}</>)}
          <hr />
          {SECTIONS.map((s) => <Fragment key={s.id}>{s.group && <h2>{s.group}</h2>}{tabButton(s.id, <>{s.name}{draft[s.id].visible === false && <em>Đang ẩn</em>}</>)}</Fragment>)}
          <hr />
          {tabButton('password', <><KeyRound size={18} aria-hidden="true" /> Đổi mật khẩu</>)}
          <button type="button" onClick={logout}><LogOut size={18} aria-hidden="true" /> Đăng xuất</button>
        </nav>
      </aside>
      <main>
        <div className="ad-top">
          <h1>{section ? section.name : tab === 'messages' ? 'Yêu cầu của khách' : 'Đổi mật khẩu'}</h1>
          <a className="ad-btn is-plain" href="/" target="_blank" rel="noreferrer">Xem trang <ExternalLink size={16} aria-hidden="true" /></a>
        </div>
        {section && (
          <div className="ad-lang" role="group" aria-label="Ngôn ngữ đang sửa">
            {[['vi', 'Tiếng Việt'], ['en', 'English']].map(([code, name]) => <button key={code} type="button" disabled={uploads > 0} aria-pressed={lang === code} onClick={() => setLang(code)}>{name}</button>)}
            {lang === 'en' && <p className="ad-hint">Ô nào để trống thì trang tiếng Anh dùng chữ tiếng Việt. Ảnh, thứ tự và việc ẩn hiện sửa ở tab Tiếng Việt.</p>}
          </div>
        )}
        {section && (
          <div className="ad-form" key={`${section.id}-${revision}-${lang}`}>
            {section.search && <div className="ad-field"><label htmlFor="loc">Tìm câu cần sửa</label><input id="loc" type="search" value={query.text} aria-describedby="loc-hint" onChange={(e) => find(e.target.value)} placeholder="Gõ chữ bạn thấy trên trang" /><p className="ad-hint" id="loc-hint">{lang === 'vi' ? 'Tên mỗi ô bên dưới là câu mẫu. Xóa trống ô nào thì trang dùng lại câu mẫu đó.' : 'Tên mỗi ô bên dưới là câu mẫu tiếng Việt.'}</p></div>}
            {!fields.length && <p className="ad-hint">Không có câu nào khớp.</p>}
            {lang === 'en' && !fields.some(hasText) && <p className="ad-hint">Phần này không có chữ cần dịch.</p>}
            <UploadingContext value={trackUpload}><PagesContext value={pagesOf(draft)}>
            <Fields lang={lang} fields={fields} value={draft[section.id]} onExpired={expire} onChange={(update) => { setNote(null); setDraft((d) => ({ ...d, [section.id]: update(d[section.id]) })); }} />
            </PagesContext></UploadingContext>
          </div>
        )}
        {tab === 'messages' && <Messages messages={messages} setMessages={(next) => { handled.current++; setMessages(next); }} fail={fail} />}
        {tab === 'password' && <ChangePassword fail={fail} />}
      </main>
      {(dirty || note) && (
        <div className="ad-save">
          <p role="status" className={note ? (note.ok ? 'ad-ok' : 'ad-error') : undefined}>{note ? note.text : 'Có thay đổi chưa lưu'}</p>
          {dirty ? (
            <div className="ad-row">
              <button type="button" className="ad-btn is-plain" disabled={saving || uploads > 0} onClick={() => window.confirm('Bỏ mọi thay đổi chưa lưu?') && (setDraft(saved), setNote(null), setRevision(revision + 1))}>Bỏ thay đổi</button>
              <button type="button" className="ad-btn is-main" disabled={saving} onClick={save}>{saving ? 'Đang lưu…' : 'Lưu thay đổi'}</button>
            </div>
          ) : <button type="button" className="ad-btn is-plain" onClick={() => setNote(null)}>Đóng</button>}
        </div>
      )}
    </div>
  );
}
