import { useState } from 'react'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

const stats = [
  { title: 'کاربران فعال', number: '۳,۹۲۰', growth: '۱۲٪', tone: 'blue', icon: 'users', series: 'M2 29 C14 26 15 11 27 17 S41 31 54 12 S74 22 91 3' },
  { title: 'درخواست‌های امروز', number: '۱,۳۴۶', growth: '۸٪', tone: 'mint', icon: 'activity', series: 'M2 20 C14 4 23 30 36 15 S57 25 67 11 S80 19 91 4' },
  { title: 'وظایف تکمیل‌شده', number: '۴,۸۹۰', growth: '۲۱٪', tone: 'green', icon: 'reports', series: 'M2 29 C13 25 18 17 28 22 S44 8 56 14 S76 8 91 2' },
]

const days = ['۱', '۵', '۱۰', '۱۵', '۲۰', '۲۵', '۳۰']

export default function DashboardPage({ toast }) {
  const [range, setRange] = useState('۳۰ روز گذشته')
  const [showRange, setShowRange] = useState(false)
  const [chartType, setChartType] = useState('فعالیت')

  return (
    <div className="page-stack" id="dashboard-top">
      <PageHeader id="dashboard-top-heading" title="داشبورد" description="نمای کلی فعالیت‌های پنل، آمارها و آخرین تغییرات" action={<button className="primary-button" onClick={() => toast.success('گزارش داشبورد آماده‌ی دریافت است.')}><Icon name="download" size={17} /> دریافت گزارش</button>} />
      <section className="stats-grid" id="dashboard-metrics" aria-label="شاخص‌های کلیدی">
        {stats.map((item, index) => <article key={item.title} className={`stat-card card-enter delay-${index + 1}`}><div className={`stat-icon ${item.tone}`}><Icon name={item.icon} /></div><div className="stat-copy"><span>{item.title}</span><strong>{item.number}</strong><small><b>↑ {item.growth}</b> نسبت به ماه قبل</small></div><svg className={`mini-spark ${item.tone}`} viewBox="0 0 95 36" preserveAspectRatio="none"><path d={item.series} /></svg></article>)}
      </section>

      <section className="dashboard-grid">
        <article id="dashboard-chart" className="surface-card chart-card">
          <div className="section-heading"><div><h2>روند عملکرد</h2><p>فعالیت‌های ثبت‌شده در بازه‌ی انتخابی</p></div><div className="chart-tools"><div className="range-wrap"><button className="soft-button" onClick={() => setShowRange((value) => !value)} aria-expanded={showRange}><Icon name="calendar" size={16} />{range}<Icon name="chevron" size={14} /></button>{showRange && <div className="range-menu">{['۷ روز گذشته', '۳۰ روز گذشته', '۹۰ روز گذشته'].map((item) => <button key={item} onClick={() => { setRange(item); setShowRange(false); toast.success(`بازه روی «${item}» تنظیم شد`) }}>{item}</button>)}</div>}</div><div className="segmented-control" role="group" aria-label="نوع نمودار">{['فعالیت', 'کاربران'].map((item) => <button key={item} className={chartType === item ? 'selected' : ''} onClick={() => setChartType(item)}>{item}</button>)}</div></div></div>
          <div className="large-chart"><div className="chart-axis">{['۱,۲۰۰', '۹۰۰', '۶۰۰', '۳۰۰', '۰'].map((item) => <span key={item}>{item}</span>)}</div><div className="chart-canvas"><svg viewBox="0 0 720 250" preserveAspectRatio="none" role="img" aria-label={`نمودار روند ${chartType}`}><defs><linearGradient id="dashboardFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#4386f5" stopOpacity=".2"/><stop offset="100%" stopColor="#4386f5" stopOpacity="0"/></linearGradient></defs>{[20,72,124,176,228].map((y) => <line key={y} x1="0" x2="720" y1={y} y2={y} className="chart-grid-line"/>)}<path d={chartType === 'فعالیت' ? 'M0 188 C45 173 55 137 108 150 S170 181 214 145 S285 91 330 110 S396 146 438 104 S505 57 548 71 S650 93 720 47 L720 230 L0 230Z' : 'M0 205 C55 185 77 169 110 178 S172 152 214 159 S281 126 328 137 S384 98 438 111 S505 72 550 93 S654 51 720 39 L720 230 L0 230Z'} fill="url(#dashboardFill)"/><path d={chartType === 'فعالیت' ? 'M0 188 C45 173 55 137 108 150 S170 181 214 145 S285 91 330 110 S396 146 438 104 S505 57 548 71 S650 93 720 47' : 'M0 205 C55 185 77 169 110 178 S172 152 214 159 S281 126 328 137 S384 98 438 111 S505 72 550 93 S654 51 720 39'} className="dashboard-chart-line"/></svg><div className="chart-days">{days.map((day) => <span key={day}>{day} بهمن</span>)}</div></div></div>
          <div className="chart-legend"><span><i className="legend-blue"/>{chartType} این ماه</span><span><i className="legend-gray"/>دوره‌ی قبل</span></div>
        </article>

        <article className="surface-card summary-card"><div className="section-heading"><div><h2>خلاصه‌ی سامانه</h2><p>وضعیت هدف‌های این ماه</p></div><button className="icon-button small" aria-label="اطلاعات خلاصه" onClick={() => toast('هدف‌ها از ابتدای ماه محاسبه شده‌اند.', { icon: 'ℹ️' })}><Icon name="dots"/></button></div><div className="completion-ring" style={{ '--progress': '78%' }}><div><strong>۷۸٪</strong><span>میانگین تکمیل</span></div></div><div className="goal-list"><div><span><i className="goal-dot blue-dot"/>پاسخ‌گویی درخواست‌ها</span><strong>۸۶٪</strong></div><div><span><i className="goal-dot mint-dot"/>تکمیل وظایف</span><strong>۷۲٪</strong></div><div><span><i className="goal-dot purple-dot"/>رضایت کاربران</span><strong>۹۱٪</strong></div></div><button className="inline-link" onClick={() => toast.success('گزارش هدف‌ها برای شما آماده شد.')}>جزئیات هدف‌ها <span>←</span></button></article>
      </section>

      <section className="surface-card latest-card" id="dashboard-activity"><div className="section-heading"><div><h2>فعالیت‌های اخیر</h2><p>آخرین اتفاق‌های مهم در پنل</p></div><button className="inline-link" onClick={() => toast('برای دیدن همه‌ی رویدادها، بخش «فعالیت‌ها» را باز کنید.', { icon: 'ℹ️' })}>همه‌ی فعالیت‌ها <span>←</span></button></div><div className="latest-list"><div className="latest-row"><span className="event-avatar blue">گ</span><div><strong>گزارش ماهانه آماده شد</strong><small>گزارش عملکرد به‌روزرسانی شد</small></div><time>۱۰ دقیقه پیش</time><span className="status-pill done">تکمیل شد</span></div><div className="latest-row"><span className="event-avatar mint">ک</span><div><strong>کاربر جدید اضافه شد</strong><small>یک عضو جدید به پنل پیوست</small></div><time>۲ ساعت پیش</time><span className="status-pill new">جدید</span></div><div className="latest-row"><span className="event-avatar purple">ط</span><div><strong>وظیفه‌ی طراحی رابط کاربری</strong><small>به‌روزرسانی وضعیت پروژه</small></div><time>دیروز</time><span className="status-pill done">تکمیل شد</span></div></div></section>
    </div>
  )
}
