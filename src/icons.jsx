import { BadgeCheck, FileText, LockOpen, Megaphone, Search, ShieldAlert, ShieldCheck, ShoppingCart, Store, TrendingUp, UserX, Video, Wrench } from 'lucide-react';

/** Biểu tượng chọn được trong trang quản trị. */
export const ICONS = {
  unlock: ['Mở khóa', LockOpen],
  shield: ['Bảo vệ', ShieldCheck],
  megaphone: ['Loa quảng cáo', Megaphone],
  video: ['Video', Video],
  search: ['Tìm kiếm', Search],
  store: ['Cửa hàng', Store],
  cart: ['Giỏ hàng', ShoppingCart],
  badge: ['Xác minh', BadgeCheck],
  userx: ['Tài khoản giả', UserX],
  trend: ['Tăng trưởng', TrendingUp],
  alert: ['Cảnh báo', ShieldAlert],
  file: ['Tài liệu', FileText],
  wrench: ['Sửa chữa', Wrench],
};

export function Icon({ name, size = 24 }) {
  const Glyph = (ICONS[name] || ICONS.shield)[1];
  return <Glyph size={size} strokeWidth={1.9} aria-hidden="true" />;
}

export function FacebookIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
    </svg>
  );
}
