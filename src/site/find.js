// Bỏ dấu để gõ "mo khoa" vẫn tìm thấy "mở khóa", bỏ dấu câu để "tiktok?" vẫn tìm thấy "TikTok".
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/** Ưu tiên tên, rồi đúng cả cụm, cuối cùng mới tìm từng từ rời. */
export function find(items, query, keys) {
  const phrase = plain(query);
  const words = phrase.split(' ').filter(Boolean);
  if (!words.length) return [];
  const hay = (item) => plain(keys.map((key) => item[key] || '').join(' '));
  return [
    (item) => plain(item.title).includes(phrase),
    (item) => hay(item).includes(phrase),
    (item) => words.every((w) => hay(item).includes(w)),
  ].map((test) => items.filter(test)).find((hits) => hits.length) || [];
}
