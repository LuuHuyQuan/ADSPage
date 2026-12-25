import { slugify } from '../../shared/routes.js';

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
      const base = slugify(heading[1]) || 'muc';
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      blocks.push({ type: 'h2', text: heading[1], id });
      open = null;
    } else if (/^[-•]\s+/.test(line)) add('ul', line.replace(/^[-•]\s+/, ''));
    else if (/^\d+[.)]\s+/.test(line)) add('ol', line.replace(/^\d+[.)]\s+/, ''), parseInt(line, 10)) // giữ số chủ trang đã gõ khi danh sách bị ngắt quãng;
    else add('p', line);
  }
  return blocks;
}

export const minutesOf = (text) => Math.max(1, Math.round((text || '').split(/\s+/).length / 220));
