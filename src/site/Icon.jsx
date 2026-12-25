import { BadgeCheck, Camera, ChartLine, Clapperboard, Clock, Compass, Handshake, Heart, KeyRound, LockKeyhole, Megaphone, MessagesSquare, ReceiptText, Search, ShieldCheck, ShoppingCart, Star, Store, TriangleAlert, UserRound } from 'lucide-react';

// Tên biểu tượng chọn được trong trang quản trị (src/admin/schema.js).
const ICONS = {
  key: KeyRound, megaphone: Megaphone, video: Clapperboard, camera: Camera, badge: BadgeCheck, alert: TriangleAlert, heart: Heart, store: Store, shield: ShieldCheck, cart: ShoppingCart,
  search: Search, compass: Compass, user: UserRound, chat: MessagesSquare, lock: LockKeyhole, receipt: ReceiptText, clock: Clock, star: Star, handshake: Handshake, chart: ChartLine,
};

export default function Icon({ name, ...props }) {
  const Shape = ICONS[name] || Star;
  return <Shape aria-hidden="true" strokeWidth={1.8} {...props} />;
}
