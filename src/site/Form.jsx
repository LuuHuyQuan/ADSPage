import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useLanguage } from './i18n.jsx';
import { has, zaloOf } from './links.js';

/** short: chỉ tên và số điện thoại, dùng trong khung kêu gọi. service: dịch vụ khách đang xem. */
export default function Form({ settings, services, short = false, service = '' }) {
  const { t, lang } = useLanguage();
  const [state, setState] = useState({ status: 'idle', error: '' });
  // Bấm gửi trước khi mã tải xong sẽ mất yêu cầu, nên nút chỉ dùng được khi trang đã sẵn sàng.
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  async function submit(e) {
    e.preventDefault();
    setState({ status: 'sending', error: '' });
    try {
      await api('POST', '/contact', { ...Object.fromEntries(new FormData(e.currentTarget)), lang });
      setState({ status: 'sent', error: '' });
    } catch (err) {
      setState({ status: 'idle', error: t(err.message) });
    }
  }

  if (state.status === 'sent') {
    return (
      <div className="form form-done light" role="status">
        <h3>{t('Đã gửi yêu cầu')}</h3>
        <p>{t('Chúng tôi sẽ gọi lại trong giờ làm việc')}{settings.hours && ` (${settings.hours})`}.</p>
        <a className="btn" href={zaloOf(settings)} target="_blank" rel="noreferrer">{t('Nhắn Zalo nếu cần gấp')}</a>
      </div>
    );
  }
  return (
    <form className={short ? 'form is-short light' : 'form light'} onSubmit={submit}>
      {short && <h3>{t('Để lại số, chúng tôi gọi lại')}</h3>}
      <label>{t('Tên của bạn')}<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>{t('Số điện thoại')}<input name="phone" type="tel" required maxLength={30} autoComplete="tel" /></label>
      {short ? <input type="hidden" name="service" value={service} /> : <>
        {has(services) && <label className="full">{t('Dịch vụ cần hỗ trợ')}
          <select name="service" defaultValue="">
            <option value="">{t('Chưa rõ, cần tư vấn')}</option>
            {services.items.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>
        </label>}
        <label className="full">{t('Bạn đang gặp vấn đề gì?')}<textarea name="text" rows={4} maxLength={3000} /></label>
      </>}
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {state.error && <p className="form-error full" role="alert">{state.error}</p>}
      <noscript className="form-note full">{t('Trình duyệt đang tắt JavaScript nên chưa gửi được. Hãy gọi hoặc nhắn Zalo cho chúng tôi.')}</noscript>
      <button className="btn full" disabled={!ready || state.status === 'sending'}>{t(state.status === 'sending' ? 'Đang gửi…' : short ? 'Gọi lại cho tôi' : 'Gửi yêu cầu')}</button>
      <p className="form-note full">{t('Đừng gửi mật khẩu hoặc mã OTP qua biểu mẫu này.')}</p>
    </form>
  );
}
