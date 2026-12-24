import { useState } from 'react';
import { CircleCheck, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { api } from '../api.js';
import { useLanguage } from './i18n.jsx';
import Socials from './Socials.jsx';

export default function Contact({ data, settings, services, zaloUrl }) {
  const { t, lang } = useLanguage();
  const [state, setState] = useState({ status: 'idle', error: '' });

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

  return (
    <section id="contact" className="contact" data-panel>
      <div className="wrap contact-grid">
        <div className="contact-info">
          <h2 data-fx="title">{data.title}</h2>
          <p>{data.description}</p>
          <ul className="contact-list" data-fx="left">
            <li><Phone size={22} aria-hidden="true" /><a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}>{settings.phone}</a></li>
            <li><MessageCircle size={22} aria-hidden="true" /><a href={zaloUrl} target="_blank" rel="noreferrer">Zalo: {settings.zalo}</a></li>
            <li><Mail size={22} aria-hidden="true" /><a href={`mailto:${settings.email}`}>{settings.email}</a></li>
            <li><MapPin size={22} aria-hidden="true" />{settings.address}</li>
            <li><Clock size={22} aria-hidden="true" />{settings.hours}</li>
          </ul>
          <Socials settings={settings} />
          {data.image && <img className="contact-photo" src={data.image} alt="" loading="lazy" />}
        </div>

        <div data-fx="rise">
        {state.status === 'sent' ? (
          <div className="form form-done" role="status">
            <CircleCheck size={48} aria-hidden="true" />
            <h3>{t('Đã gửi yêu cầu')}</h3>
            <p>{t('Chúng tôi sẽ gọi lại trong giờ làm việc')} ({settings.hours}).</p>
            <a className="btn" href={zaloUrl} target="_blank" rel="noreferrer">{t('Nhắn Zalo nếu cần gấp')}</a>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            <label>{t('Tên của bạn')}<input name="name" required maxLength={100} autoComplete="name" /></label>
            <label>{t('Số điện thoại')}<input name="phone" type="tel" required maxLength={30} autoComplete="tel" /></label>
            <label className="full">{t('Dịch vụ cần hỗ trợ')}
              <select name="service" defaultValue="">
                <option value="">{t('Chưa rõ, cần tư vấn')}</option>
                {services.items.map((s, i) => <option key={i}>{s.title}</option>)}
              </select>
            </label>
            <label className="full">{t('Bạn đang gặp vấn đề gì?')}<textarea name="text" rows={4} maxLength={3000} /></label>
            <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {state.error && <p className="form-error full" role="alert">{state.error}</p>}
            <button className="btn full" disabled={state.status === 'sending'}>{t(state.status === 'sending' ? 'Đang gửi…' : 'Gửi yêu cầu')}</button>
            <p className="form-note full">{t('Đừng gửi mật khẩu hoặc mã OTP qua biểu mẫu này.')}</p>
          </form>
        )}
        </div>
      </div>
      {data.showMap && settings.mapQuery && (
        <iframe className="map" title={`${t('Bản đồ')}: ${settings.address}`} loading="lazy" referrerPolicy="no-referrer" src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.mapQuery)}&z=14&output=embed`} />
      )}
    </section>
  );
}
