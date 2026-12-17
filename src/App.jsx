import { useEffect, useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'
import Icon from './components/Icon'
import DashboardPage from './features/dashboard/DashboardPage'
import ReportsPage from './features/reports/ReportsPage'
import ActivityPage from './features/activity/ActivityPage'
import UsersPage from './features/users/UsersPage'
import SettingsPage from './features/settings/SettingsPage'
import './App.css'

const navigation = [
  { id: 'dashboard', title: 'داشبورد', caption: 'نمای کلی سامانه', icon: 'dashboard', links: [['dashboard-top', 'نمای کلی'], ['dashboard-metrics', 'شاخص‌های کلیدی'], ['dashboard-chart', 'روند عملکرد'], ['dashboard-activity', 'فعالیت‌های اخیر']] },
  { id: 'reports', title: 'گزارش‌ها', caption: 'مرکز گزارش‌های سامانه', icon: 'reports', links: [['reports-top', 'مرور گزارش‌ها'], ['reports-summary', 'خلاصه‌ی آمار'], ['report-list', 'فهرست گزارش‌ها']] },
  { id: 'activity', title: 'فعالیت‌ها', caption: 'رویدادها و اعلان‌ها', icon: 'activity', links: [['activity-top', 'مرور رویدادها'], ['activity-summary', 'خلاصه‌ی اعلان‌ها'], ['event-list', 'فهرست رویدادها']] },
  { id: 'users', title: 'کاربران', caption: 'اعضا و سطح دسترسی', icon: 'users', links: [['users-top', 'مدیریت کاربران'], ['users-summary', 'آمار کاربران'], ['users-list', 'فهرست اعضا']] },
  { id: 'settings', title: 'تنظیمات', caption: 'شخصی‌سازی پنل', icon: 'settings', links: [['settings-top', 'تنظیمات حساب'], ['settings-content', 'تنظیمات بخش'], ['settings-preferences', 'ترجیحات']] },
]

const pageComponents = { dashboard: DashboardPage, reports: ReportsPage, activity: ActivityPage, users: UsersPage, settings: SettingsPage }
const today = new Intl.DateTimeFormat('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())

function App() {
  const [active, setActive] = useState('dashboard')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [unread, setUnread] = useState(2)
  const section = navigation.find((item) => item.id === active) ?? navigation[0]
  const Page = pageComponents[active] ?? DashboardPage

  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === 'Escape') { setDrawerOpen(false); setNotificationOpen(false); setProfileOpen(false) } }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const choosePage = (id) => { setActive(id); setNotificationOpen(false); setProfileOpen(false) }
  const goToSection = (id) => {
    setDrawerOpen(false)
    if (id === 'settings-preferences') window.dispatchEvent(new CustomEvent('panel-settings-tab', { detail: 'notifications' }))
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100)
  }

  return <div className="app-shell min-h-screen w-full" dir="rtl">
    <Toaster position="bottom-left" reverseOrder={false} toastOptions={{ duration: 3200, className: 'toast-item', success: { iconTheme: { primary: '#39aa82', secondary: '#fff' } }, error: { iconTheme: { primary: '#e45f66', secondary: '#fff' } } }}/>

    <aside className={`sidebar ${drawerOpen ? 'is-expanded' : ''}`} aria-label="ناوبری پنل">
      <div className="sidebar-rail"><button className="brand-mark" aria-label="رفتن به داشبورد" onClick={() => choosePage('dashboard')}>ن</button><div className="sidebar-rule"/><nav className="nav-list" aria-label="بخش‌های پنل">
        {navigation.map((item) => <button key={item.id} className={`nav-button ${active === item.id ? 'is-active' : ''}`} onClick={() => choosePage(item.id)} onDoubleClick={() => { choosePage(item.id); setDrawerOpen(true) }} aria-label={`${item.title}؛ برای منوی کشویی دوبار کلیک کنید`} aria-current={active === item.id ? 'page' : undefined} title={`${item.title} · دوبار کلیک برای منو`}><Icon name={item.icon}/><span className="nav-tooltip">{item.title}</span></button>)}
      </nav><button className="profile-button" onClick={() => { setProfileOpen((value) => !value); setNotificationOpen(false) }} aria-label="منوی پروفایل" aria-expanded={profileOpen}><span>آر</span></button></div>
      {drawerOpen && <div className="sidebar-drawer"><div className="drawer-heading"><div><span className="drawer-eyebrow">بخش انتخاب‌شده</span><h2>{section.title}</h2><p>{section.caption}</p></div><button className="icon-button" aria-label="بستن منوی کشویی" onClick={() => setDrawerOpen(false)}><Icon name="close" size={18}/></button></div><div className="drawer-link-list"><span className="drawer-list-title">دسترسی سریع</span>{section.links.map(([target, title], index) => <button key={target} className="drawer-link" onClick={() => goToSection(target)}><span className="drawer-link-number">{String(index + 1).padStart(2, '0').replace(/[0-9]/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[digit])}</span>{title}<span className="drawer-arrow">←</span></button>)}</div><div className="drawer-help"><Icon name="spark" size={17}/><span>برای باز و بسته کردن این منو، روی آیکون بخش دوبار کلیک کن.</span></div></div>}
    </aside>

    <main className="main-content" onClick={() => { if (drawerOpen) setDrawerOpen(false) }}>
      <header className="topbar" onClick={(event) => event.stopPropagation()}><div className="breadcrumb"><span>پنل مدیریت</span><i>/</i><strong>{section.title}</strong></div><div className="topbar-actions"><span className="today-label">{today}</span><div className="popover-wrap"><button className={`icon-button notification-button ${notificationOpen ? 'pressed' : ''}`} aria-label="اعلان‌ها" aria-expanded={notificationOpen} onClick={() => { setNotificationOpen((value) => !value); setProfileOpen(false) }}><Icon name="bell" size={19}/>{unread > 0 && <i className="notification-dot"/>}</button>{notificationOpen && <div className="top-popover notification-popover"><div className="popover-heading"><strong>اعلان‌ها</strong>{unread > 0 && <span>{unread.toLocaleString('fa-IR')} جدید</span>}</div><button className="popover-event" onClick={() => { setUnread(0); setNotificationOpen(false); choosePage('activity'); toast.success('همه‌ی اعلان‌ها خوانده شدند.') }}><span className="popover-event-icon blue-bg"><Icon name="reports" size={16}/></span><span><b>گزارش ماهانه آماده شد</b><small>۱۰ دقیقه پیش</small></span><i/></button><button className="popover-event" onClick={() => { setUnread(0); setNotificationOpen(false); choosePage('activity'); toast.success('همه‌ی اعلان‌ها خوانده شدند.') }}><span className="popover-event-icon mint-bg"><Icon name="users" size={16}/></span><span><b>کاربر جدید اضافه شد</b><small>۲ ساعت پیش</small></span><i/></button><button className="popover-footer" onClick={() => { setUnread(0); choosePage('activity'); setNotificationOpen(false) }}>مشاهده‌ی همه‌ی فعالیت‌ها <span>←</span></button></div>}</div><div className="popover-wrap"><button className="account-chip" onClick={() => { setProfileOpen((value) => !value); setNotificationOpen(false) }} aria-expanded={profileOpen}><span className="account-avatar">آر</span><span className="account-details"><b>آرش رضایی</b><small>مدیر سامانه</small></span><Icon name="chevron" size={15}/></button>{profileOpen && <div className="top-popover profile-popover"><div className="profile-popover-head"><span className="account-avatar">آر</span><span><b>آرش رضایی</b><small>arash@example.com</small></span></div><button onClick={() => choosePage('settings')}><Icon name="settings" size={16}/>تنظیمات حساب</button><button className="logout-link" onClick={() => { setProfileOpen(false); choosePage('dashboard'); toast('از این نمونه‌ی نمایشی خارج شدید.', { icon: '👋' }) }}><Icon name="logout" size={16}/>خروج از حساب</button></div>}</div></div></header>
      <div className="page-transition" key={active} onClick={(event) => event.stopPropagation()}><Page toast={toast}/></div>
      <footer className="app-footer"><span>© ۱۴۰۴ پنل مدیریت</span><span><i/>وضعیت سامانه: پایدار</span><button onClick={() => toast('نسخه‌ی نمایشی پنل ۱.۰.۰', { icon: 'ℹ️' })}>درباره‌ی پنل</button></footer>
    </main>
  </div>
}

export default App
