import { FacebookIcon } from '../icons.jsx';

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinejoin: 'round' };
const svg = (children) => <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">{children}</svg>;

const CHANNELS = [
  ['facebook', 'Facebook', <FacebookIcon size={22} />],
  ['messenger', 'Messenger', svg(<><path {...stroke} d="M12 3c-5.2 0-9 3.7-9 8.5 0 2.6 1.1 4.8 3 6.300V21l3-1.600c.9.3 1.9.400 3 .400 5.2 0 9-3.6 9-8.300S17.2 3 12 3z" /><path {...stroke} strokeLinecap="round" d="m7.5 13.5 3-3 3 2.5 3-3" /></>)],
  ['tiktok', 'TikTok', svg(<path fill="currentColor" d="M16 3c.3 2.3 1.7 3.9 4 4.100v3.400c-1.5 0-2.8-.4-4-1.200v6.200A6.5 6.5 0 1 1 9.5 9c.4 0 .7 0 1 .1v3.500a3 3 0 1 0 2 2.900V3H16z" />)],
  ['instagram', 'Instagram', svg(<><rect {...stroke} x="3" y="3" width="18" height="18" rx="5" /><circle {...stroke} cx="12" cy="12" r="4" /><circle fill="currentColor" cx="17.2" cy="6.8" r="1.3" /></>)],
  ['youtube', 'YouTube', svg(<><rect {...stroke} x="2" y="5" width="20" height="14" rx="4" /><path fill="currentColor" d="m10 9 5 3-5 3z" /></>)],
];

/** Thiếu https:// thì thêm vào. Chữ không giống đường dẫn (ví dụ "@tenkenh") thì bỏ qua. */
function linkOf(value) {
  const link = value.trim();
  if (/^https?:\/\//i.test(link)) return link;
  return /^[\w-]+(\.[\w-]+)+\//.test(link) ? `https://${link}` : '';
}

/** Kênh nào để trống trong trang quản trị thì không hiện. */
export default function Socials({ settings }) {
  const shown = CHANNELS.filter(([key]) => linkOf(settings[key]));
  if (!shown.length) return null;
  return (
    <ul className="socials">
      {shown.map(([key, name, icon]) => (
        <li key={key}><a href={linkOf(settings[key])} target="_blank" rel="noreferrer">{icon}{name}</a></li>
      ))}
    </ul>
  );
}
