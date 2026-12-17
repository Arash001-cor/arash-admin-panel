import { useMemo, useState } from 'react'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

const seed = [
  { id: 1, type: 'report', title: 'گزارش عملکرد ماهانه آماده شد', body: 'گزارش بهمن‌ماه آماده‌ی دریافت است.', time: '۱۰ دقیقه پیش', read: false },
  { id: 2, type: 'user', title: 'کاربر جدید به پنل پیوست', body: 'سارا محمدی به‌عنوان مدیر محتوا اضافه شد.', time: '۲ ساعت پیش', read: false },
  { id: 3, type: 'task', title: 'وظیفه‌ی طراحی داشبورد تکمیل شد', body: 'وضعیت وظیفه توسط آرش رضایی تغییر کرد.', time: 'دیروز، ۱۶:۴۰', read: true },
  { id: 4, type: 'security', title: 'ورود جدید به حساب کاربری', body: 'ورود از مرورگر Chrome در همین دستگاه.', time: 'دیروز، ۰۹:۱۲', read: true },
  { id: 5, type: 'report', title: 'گزارش کاربران به‌روزرسانی شد', body: 'داده‌های کاربران برای بازه‌ی جدید ثبت شد.', time: '۲ روز پیش', read: true },
]

const iconFor = { report: 'reports', user: 'users', task: 'check', security: 'settings' }

export default function ActivityPage({ toast }) {
  const [items, setItems] = useState(seed)
  const [filter, setFilter] = useState('همه')
  const unread = items.filter((item) => !item.read).length
  const visible = useMemo(() => filter === 'خوانده‌نشده' ? items.filter((item) => !item.read) : items, [filter, items])
  const markRead = (id) => setItems((current) => current.map((item) => item.id === id ? { ...item, read: true } : item))
  const markAll = () => { if (!unread) { toast('همه‌ی رویدادها خوانده شده‌اند.', { icon: 'ℹ️' }); return } setItems((current) => current.map((item) => ({ ...item, read: true }))); toast.success('همه‌ی رویدادها خوانده شدند.') }

  return <div className="page-stack" id="activity-top"><PageHeader title="فعالیت‌ها" description="رویدادها و اعلان‌های مهم پنل را دنبال کنید." action={<button className="soft-button" onClick={markAll}><Icon name="check" size={16}/> خواندن همه</button>}/>
    <section id="activity-summary" className="activity-summary-grid"><article className="summary-tile"><span className="summary-tile-icon blue-bg"><Icon name="bell"/></span><div><span>همه‌ی رویدادها</span><strong>{items.length.toLocaleString('fa-IR')}</strong></div></article><article className="summary-tile"><span className="summary-tile-icon amber-bg"><Icon name="activity"/></span><div><span>خوانده‌نشده</span><strong>{unread.toLocaleString('fa-IR')}</strong></div></article><article className="summary-tile"><span className="summary-tile-icon green-bg"><Icon name="check"/></span><div><span>خوانده‌شده</span><strong>{(items.length - unread).toLocaleString('fa-IR')}</strong></div></article></section>
    <section id="event-list" className="surface-card event-card"><div className="event-toolbar"><div><h2>رویدادهای اخیر</h2><p>رویدادها به ترتیب زمان نمایش داده می‌شوند.</p></div><div className="filter-tabs">{['همه', 'خوانده‌نشده'].map((tab) => <button key={tab} className={filter === tab ? 'active' : ''} onClick={() => setFilter(tab)}>{tab}{tab === 'خوانده‌نشده' && unread > 0 && <b>{unread.toLocaleString('fa-IR')}</b>}</button>)}</div></div>
      <div className="event-list">{visible.map((item) => <article className={`event-row ${item.read ? '' : 'unread'}`} key={item.id}><span className={`event-symbol ${item.type}`}><Icon name={iconFor[item.type]} size={18}/></span><div className="event-description"><div><h3>{item.title}</h3>{!item.read && <span className="unread-dot" title="خوانده‌نشده"/>}</div><p>{item.body}</p><time>{item.time}</time></div><div className="event-actions"><button className="row-action" aria-label={item.read ? 'خوانده شده' : 'علامت‌گذاری به‌عنوان خوانده‌شده'} title={item.read ? 'خوانده شده' : 'علامت‌گذاری به‌عنوان خوانده‌شده'} onClick={() => { markRead(item.id); if (!item.read) toast.success('اعلان خوانده شد.') }}><Icon name={item.read ? 'check' : 'dots'} size={17}/></button><button className="row-action remove-action" aria-label="حذف اعلان" title="حذف اعلان" onClick={() => { setItems((current) => current.filter((entry) => entry.id !== item.id)); toast.success('اعلان حذف شد.') }}><Icon name="close" size={16}/></button></div></article>)}{visible.length === 0 && <div className="empty-state roomy">اعلان خوانده‌نشده‌ای ندارید. همه‌چیز مرتب است!</div>}</div>
    </section></div>
}
