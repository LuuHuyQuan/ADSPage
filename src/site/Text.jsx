/** "Bạn cần *việc gì*?" -> phần giữa hai dấu * được tô xanh. */
export function Rich({ text }) {
  const parts = text.split('*');
  return parts.length % 2 ? parts.map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part)) : text;
}

/** Tiêu đề và câu mô tả của một phần. */
export function Head({ title, text, left = false }) {
  return (
    <div className={left ? 'head' : 'head is-center'} data-fx="head">
      <h2><Rich text={title} /></h2>
      {text && <p>{text}</p>}
    </div>
  );
}

/** "Tên: mô tả" trên mỗi dòng -> [tên, mô tả]. */
export const pairs = (text, mark = ':') => (text || '').split('\n').map((l) => l.trim()).filter(Boolean).map((line) => {
  const at = line.indexOf(mark);
  return at < 0 ? [line, ''] : [line.slice(0, at + (mark === '?' ? 1 : 0)).trim(), line.slice(at + 1).trim()];
});
