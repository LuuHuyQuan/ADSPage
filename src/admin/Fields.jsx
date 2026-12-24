import { useId, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2 } from 'lucide-react';
import { api } from '../api.js';
import { isTranslatable } from '../../shared/languages.js';
import { ICONS, Icon } from '../icons.jsx';

function ImageField({ value, onChange, labelId, onExpired }) {
  const input = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);

  async function upload(file) {
    if (!file) return;
    setBusy(true);
    setError('');
    try {
      const body = new FormData();
      body.append('image', file);
      onChange((await api('POST', '/admin/upload', body)).url);
    } catch (err) {
      setError(err.message);
      if (err.status === 401) onExpired();
    }
    setBusy(false);
  }

  return (
    <div
      className={over ? 'ad-image is-over' : 'ad-image'}
      role="group" aria-labelledby={labelId}
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files[0]); }}
    >
      {value ? <img src={value} alt="Ảnh đang dùng" /> : <span className="ad-image-empty"><ImagePlus size={28} aria-hidden="true" /></span>}
      <div>
        <div className="ad-row">
          <button type="button" className="ad-btn" disabled={busy} onClick={() => input.current.click()}>{busy ? 'Đang tải lên…' : value ? 'Đổi ảnh' : 'Chọn ảnh'}</button>
          {value && <button type="button" className="ad-btn is-plain" onClick={() => onChange('')}>Gỡ ảnh</button>}
        </div>
        <p className="ad-hint">Hoặc kéo ảnh thả vào đây. JPG, PNG, WebP, GIF, tối đa 8 MB.</p>
        {error && <p className="ad-error" role="alert">{error}</p>}
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(e) => { upload(e.target.files[0]); e.target.value = ''; }} />
    </div>
  );
}

function ListField({ field, value, onChange, onExpired, lang }) {
  const english = lang === 'en';
  // Mỗi mục có khóa riêng để khi đổi thứ tự, ô đang mở vẫn đi theo đúng mục.
  const nextKey = useRef(value.length);
  const [keys, setKeys] = useState(() => value.map((_, i) => i));
  const [open, setOpen] = useState(null);

  const swap = (arr, a, b) => { const copy = [...arr]; [copy[a], copy[b]] = [copy[b], copy[a]]; return copy; };
  const move = (i, by) => { setKeys(swap(keys, i, i + by)); onChange(swap(value, i, i + by)); };
  const remove = (i) => {
    if (!window.confirm(`Xóa ${field.noun} "${value[i][field.titleKey] || 'chưa đặt tên'}"?`)) return;
    setKeys(keys.filter((_, j) => j !== i));
    onChange(value.filter((_, j) => j !== i));
  };
  const add = () => {
    const key = nextKey.current++;
    const blank = Object.fromEntries(field.fields.map((f) => [f.key, f.type === 'toggle' ? false : f.type === 'icon' ? 'shield' : f.type === 'select' ? 'center' : '']));
    for (const f of field.fields) if (typeof blank[f.key] === 'string' && isTranslatable(f.key)) blank[`${f.key}_en`] = '';
    setKeys([...keys, key]);
    setOpen(key);
    onChange([...value, blank]);
  };

  return (
    <fieldset className="ad-list">
      <legend>{field.label}</legend>
      {value.map((item, i) => {
        const title = (english && item[`${field.titleKey}_en`]) || item[field.titleKey] || 'Chưa đặt tên';
        const isOpen = open === keys[i];
        return (
          <div className="ad-item" key={keys[i]}>
            <div className="ad-item-head">
              <button type="button" className="ad-item-title" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : keys[i])}>
                {item.photo || item.image ? <img src={item.photo || item.image} alt="" /> : item.icon && <Icon name={item.icon} size={20} />}
                <span>{title}</span>
                <em>{isOpen ? 'Thu gọn' : 'Sửa'}</em>
              </button>
              {!english && <>
              <button type="button" className="ad-icon" disabled={i === 0} aria-label={`Đưa "${title}" lên trên`} onClick={() => move(i, -1)}><ArrowUp size={18} /></button>
              <button type="button" className="ad-icon" disabled={i === value.length - 1} aria-label={`Đưa "${title}" xuống dưới`} onClick={() => move(i, 1)}><ArrowDown size={18} /></button>
              <button type="button" className="ad-icon is-danger" aria-label={`Xóa "${title}"`} onClick={() => remove(i)}><Trash2 size={18} /></button>
              </>}
            </div>
            {isOpen && (
              <div className="ad-item-body">
                <Fields fields={field.fields} lang={lang} value={item} onExpired={onExpired} onChange={(update) => onChange((current) => current.map((it, j) => (j === i ? update(it) : it)))} />
              </div>
            )}
          </div>
        );
      })}
      {!english && <button type="button" className="ad-btn" onClick={add}><Plus size={18} aria-hidden="true" /> Thêm {field.noun}</button>}
    </fieldset>
  );
}

function Field({ field, value, onChange, onExpired, lang, original }) {
  const id = useId();
  if (field.type === 'list') return <ListField lang={lang} field={field} value={value} onChange={onChange} onExpired={onExpired} />;
  if (field.type === 'toggle') {
    return <label className="ad-toggle"><input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />{field.label}</label>;
  }
  return (
    <div className="ad-field">
      <label id={`${id}-label`} htmlFor={field.type === 'image' ? undefined : id}>{field.label}</label>
      {original !== undefined && <p className="ad-original" lang="vi">{original || 'Bản tiếng Việt đang để trống.'}</p>}
      {field.hint && <p className="ad-hint" id={`${id}-hint`}>{field.hint}</p>}
      {field.type === 'image' && <ImageField value={value} onChange={onChange} labelId={`${id}-label`} onExpired={onExpired} />}
      {field.type === 'text' && <input id={id} value={value} aria-describedby={field.hint && `${id}-hint`} onChange={(e) => onChange(e.target.value)} />}
      {field.type === 'area' && <textarea id={id} rows={4} value={value} aria-describedby={field.hint && `${id}-hint`} onChange={(e) => onChange(e.target.value)} />}
      {field.type === 'select' && (
        <div className="ad-row">
          <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
            {Object.entries(field.options).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </div>
      )}
      {field.type === 'icon' && (
        <div className="ad-row">
          <Icon name={value} />
          <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
            {Object.entries(ICONS).map(([key, [label]]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </div>
      )}
    </div>
  );
}

/** onChange nhận một hàm cập nhật, nên ảnh tải xong trễ không ghi đè chữ vừa gõ. */
export default function Fields({ fields, value, onChange, onExpired, lang = 'vi' }) {
  const isText = (f) => f.type === 'text' || f.type === 'area';
  // Khi sửa tiếng Anh chỉ hiện phần chữ cần dịch, kèm bản tiếng Việt để đối chiếu.
  const shown = lang === 'en' ? fields.filter((f) => f.type === 'list' || (isText(f) && isTranslatable(f.key))) : fields;
  return shown.map((field) => {
    const translating = lang === 'en' && field.type !== 'list';
    const key = translating ? `${field.key}_en` : field.key;
    return (
      <Field
        key={key} field={field} lang={lang} value={value[key]} original={translating ? value[field.key] : undefined} onExpired={onExpired}
        onChange={(next) => onChange((current) => ({ ...current, [key]: typeof next === 'function' ? next(current[key]) : next }))}
      />
    );
  });
}
