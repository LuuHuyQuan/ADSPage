/** Tách ô nhập nhiều dòng thành danh sách, bỏ dòng trống. */
export const lines = (text) => text.split('\n').map((l) => l.trim()).filter(Boolean);
