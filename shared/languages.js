// Dùng chung cho máy chủ và trình duyệt. Bản tiếng Anh của trường "title" nằm ngay cạnh, tên là "title_en".
const SAME_IN_BOTH = new Set([
  'brand', 'logo', 'phone', 'zalo', 'email', 'facebook', 'messenger', 'tiktok', 'instagram', 'youtube',
  'mapQuery', 'image', 'image2', 'photo', 'icon', 'focus', 'slug', 'date',
  'favicon', 'shareImage', 'color', 'dark', 'section', 'page', 'url', 'goes', 'seconds', 'homeCount',
]);

export const isTranslatable = (key) => !SAME_IN_BOTH.has(key) && !key.endsWith('_en');

/** Trả về nội dung theo ngôn ngữ. Chỗ nào chưa dịch thì dùng tiếng Việt. */
export function localize(value, lang) {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang));
  if (!value || typeof value !== 'object') return value;
  const out = {};
  for (const [key, v] of Object.entries(value)) {
    if (key.endsWith('_en')) continue;
    out[key] = lang === 'en' && value[`${key}_en`]?.trim() ? value[`${key}_en`] : localize(v, lang);
  }
  return out;
}

/** Ghép bản dịch vào nội dung tiếng Việt thành các cặp title / title_en. */
export function withEnglish(vi, en) {
  if (Array.isArray(vi)) return vi.map((v, i) => withEnglish(v, en?.[i]));
  if (!vi || typeof vi !== 'object') return vi;
  const out = {};
  for (const [key, v] of Object.entries(vi)) {
    out[key] = withEnglish(v, en?.[key]);
    if (typeof v === 'string' && isTranslatable(key)) out[`${key}_en`] = en?.[key] ?? '';
  }
  return out;
}
