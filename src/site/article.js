import { readLink, slugify } from '../../shared/routes.js';

// [chữ](địa chỉ), hoặc địa chỉ https:// viết thẳng trong bài. Địa chỉ được phép có một cặp ngoặc tròn bên trong.
const LINK = /\[([^[\]\n]+)\]\(\s*((?:[^()\s]|\([^()\s]*\))+)\s*\)|https?:\/\/[^\s<>[\]]+/gi;

/** Tách một dòng thành [{ text, url }]. Mục không có url là chữ thường. */
export function splitLinks(text) {
  const parts = [];
  let at = 0;
  for (const found of text.matchAll(LINK)) {
    let [whole, label, url] = found;
    if (!url) {
      // Dấu câu ngay sau địa chỉ là của câu văn, không phải của địa chỉ.
      whole = whole.replace(/[.,;:!?'"”’*]+$/, '');
      if (whole.endsWith(')') && !whole.includes('(')) whole = whole.replace(/[.,;:!?)]+$/, '');
      label = url = whole;
    }
    if (found.index > at) parts.push({ text: text.slice(at, found.index) });
    parts.push({ text: label, url });
    at = found.index + whole.length;
  }
  if (at < text.length) parts.push({ text: text.slice(at) });
  return parts;
}

/** Bỏ dấu soạn thảo, chỉ còn chữ người đọc thấy. */
export const plainOf = (text) => splitLinks(text).map((part) => part.text).join('').replace(/\*\*/g, '');

/** Các địa chỉ trong bài mà trang chưa hiểu, để báo cho người viết. */
export const badLinks = (text) => splitLinks(text || '').filter((part) => part.url && !readLink(part.url)).map((part) => part.url);

/** Đọc chữ soạn trong quản trị: "## " tiêu đề, "- " gạch đầu dòng, "1. " đánh số, dòng trống tách đoạn. */
export function parseArticle(text) {
  const blocks = [];
  const used = new Set();
  let open = null; // danh sách hoặc đoạn đang viết dở
  const add = (type, line, start) => {
    if (open?.type !== type) blocks.push(open = { type, lines: [], start });
    open.lines.push(line);
  };
  for (const raw of (text || '').split('\n')) {
    const line = raw.trim();
    const heading = line.match(/^#{1,4}\s+(.+)/);
    if (!line) open = null;
    else if (heading) {
      const base = slugify(plainOf(heading[1])) || 'muc';
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      blocks.push({ type: 'h2', text: heading[1], id });
      open = null;
    } else if (/^[-•]\s+/.test(line)) add('ul', line.replace(/^[-•]\s+/, ''));
    else if (/^\d+[.)]\s+/.test(line)) add('ol', line.replace(/^\d+[.)]\s+/, ''), parseInt(line, 10)); // giữ số chủ trang đã gõ khi danh sách bị ngắt quãng
    else add('p', line);
  }
  return blocks;
}

export const minutesOf = (text) => Math.max(1, Math.round((text || '').split(/\s+/).length / 220));
