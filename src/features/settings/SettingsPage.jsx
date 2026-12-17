import { useEffect, useRef, useState } from 'react'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

const initial = { name: 'آرش رضایی', email: 'arash@example.com', language: 'فارسی', timezone: 'تهران (UTC+03:30)' }

export default function SettingsPage({ toast }) {
  const [profile, setProfile] = useState(initial)
  const [saved, setSaved] = useState(initial)
  const [preferences, setPreferences] = useState({ email: true, weekly: false, security: true, compact: false })
  const [section, setSection] = useState('profile')
  const [saving, setSaving] = useState(false)
  const [avatarUrl, setAvatarUrl] = useState('')
  const avatarInput = useRef(null)

  useEffect(() => {
    const openNotificationSettings = () => setSection('notifications')
    window.addEventListener('panel-settings-tab', openNotificationSettings)
    return () => window.removeEventListener('panel-settings-tab', openNotificationSettings)
  }, [])

  useEffect(() => () => { if (avatarUrl) URL.revokeObjectURL(avatarUrl) }, [avatarUrl])

  const saveProfile = (event) => {
    event.preventDefault()
    if (!profile.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) { toast.error('نام و ایمیل معتبر وارد کنید.'); return }
    setSaving(true)
    window.setTimeout(() => { setSaved(profile); setSaving(false); toast.success('تنظیمات ذخیره شد.') }, 450)
  }
  const toggle = (key) => setPreferences((current) => ({ ...current, [key]: !current[key] }))

  return <div className="page-stack" id="settings-top"><PageHeader title="تنظیمات" description="پروفایل، اعلان‌ها و نحوه‌ی نمایش پنل را تنظیم کنید."/>
    <div className="settings-layout"><nav className="surface-card settings-nav" aria-label="بخش‌های تنظیمات">{[{ id: 'profile', title: 'اطلاعات حساب', icon: 'users' }, { id: 'notifications', title: 'اعلان‌ها', icon: 'bell' }, { id: 'display', title: 'نمایش پنل', icon: 'dashboard' }].map((item) => <button id={item.id === 'notifications' ? 'settings-preferences' : undefined} key={item.id} className={section === item.id ? 'active' : ''} onClick={() => setSection(item.id)}><Icon name={item.icon} size={18}/>{item.title}<span>←</span></button>)}</nav>
      <section id="settings-content" className="surface-card settings-content">{section === 'profile' && <form onSubmit={saveProfile}><div className="section-heading"><div><h2>اطلاعات حساب</h2><p>اطلاعات پایه‌ی حساب کاربری خود را ویرایش کنید.</p></div></div><div className="profile-preview"><div className="large-avatar">{avatarUrl ? <img src={avatarUrl} alt="تصویر پروفایل انتخاب‌شده"/> : 'آر'}</div><div><strong>{saved.name}</strong><span>{saved.email}</span></div><input ref={avatarInput} className="hidden" type="file" accept="image/png,image/jpeg,image/webp" aria-label="انتخاب تصویر پروفایل" onChange={(event) => { const file = event.target.files?.[0]; if (!file) return; if (!file.type.startsWith('image/')) { toast.error('یک فایل تصویری انتخاب کنید.'); return } if (file.size > 4 * 1024 * 1024) { toast.error('حجم تصویر باید کمتر از ۴ مگابایت باشد.'); return } setAvatarUrl(URL.createObjectURL(file)); toast.success('تصویر پروفایل برای پیش‌نمایش انتخاب شد.') }}/><button type="button" className="soft-button" onClick={() => avatarInput.current?.click()}>تغییر تصویر</button></div><div className="form-grid"><label className="form-field">نام و نام خانوادگی<input value={profile.name} onChange={(event) => setProfile({ ...profile, name: event.target.value })}/></label><label className="form-field">ایمیل<input type="email" dir="ltr" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })}/></label><label className="form-field">زبان پنل<select value={profile.language} onChange={(event) => setProfile({ ...profile, language: event.target.value })}><option>فارسی</option><option>English</option></select></label><label className="form-field">منطقه‌ی زمانی<select value={profile.timezone} onChange={(event) => setProfile({ ...profile, timezone: event.target.value })}><option>تهران (UTC+03:30)</option><option>گرینویچ (UTC+00:00)</option></select></label></div><div className="settings-actions"><span>{JSON.stringify(saved) !== JSON.stringify(profile) ? 'تغییرات ذخیره‌نشده دارید' : 'همه‌چیز به‌روز است'}</span><button className="primary-button" disabled={saving}>{saving ? <span className="loading-spinner"/> : <Icon name="check" size={16}/>} {saving ? 'در حال ذخیره…' : 'ذخیره‌ی تغییرات'}</button></div></form>}
        {section === 'notifications' && <><div className="section-heading"><div><h2>تنظیم اعلان‌ها</h2><p>انتخاب کنید چه پیام‌هایی را دریافت کنید.</p></div></div><div className="preference-list"><Preference title="اعلان‌های ایمیلی" description="دریافت خبرهای مهم حساب از طریق ایمیل" checked={preferences.email} onChange={() => toggle('email')}/><Preference title="خلاصه‌ی هفتگی" description="دریافت گزارش کوتاه از عملکرد هفته" checked={preferences.weekly} onChange={() => toggle('weekly')}/><Preference title="هشدارهای امنیتی" description="اطلاع‌رسانی درباره‌ی ورودهای جدید و تغییرات امنیتی" checked={preferences.security} onChange={() => toggle('security')}/></div><div className="settings-actions"><span>وضعیت اعلان‌ها به‌صورت محلی ذخیره می‌شود.</span><button className="primary-button" onClick={() => toast.success('تنظیمات اعلان ذخیره شد.')}><Icon name="check" size={16}/> ذخیره‌ی تنظیمات</button></div></>}
        {section === 'display' && <><div className="section-heading"><div><h2>نمایش پنل</h2><p>چیدمان و تراکم محتوای صفحه را انتخاب کنید.</p></div></div><div className="display-choice-grid"><button className="display-choice selected" onClick={() => toast.success('چیدمان راست‌چین انتخاب شده است.')}><span className="layout-preview rtl-preview"><i/><i/><i/><b/></span><strong>راست‌چین</strong><small>مناسب زبان فارسی</small></button><button className="display-choice" onClick={() => toast('این نمونه‌ی اولیه فعلاً برای زبان فارسی بهینه شده است.', { icon: 'ℹ️' })}><span className="layout-preview"><i/><i/><i/><b/></span><strong>چپ‌چین</strong><small>مناسب زبان انگلیسی</small></button></div><Preference title="فشرده‌سازی کارت‌ها" description="نمایش اطلاعات بیشتر در فضای کمتر" checked={preferences.compact} onChange={() => toggle('compact')}/><div className="settings-actions"><span>تنظیمات نمایش برای همین نشست اعمال می‌شود.</span><button className="primary-button" onClick={() => toast.success('تنظیمات نمایش ذخیره شد.')}><Icon name="check" size={16}/> ذخیره‌ی تنظیمات</button></div></>}
      </section></div>
  </div>
}

function Preference({ title, description, checked, onChange }) {
  return <div className="preference-row"><div><strong>{title}</strong><span>{description}</span></div><button type="button" role="switch" aria-checked={checked} className={`switch ${checked ? 'on' : ''}`} onClick={onChange}><i/></button></div>
}
