import { useMemo, useState } from 'react'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'
import { downloadCsv } from '../../utils/downloadCsv'

const initialReports = [
  { id: 'R-1048', title: 'گزارش عملکرد ماهانه', category: 'عملکرد', date: '۱۴۰۳/۱۱/۳۰', status: 'آماده', owner: 'آرش رضایی' },
  { id: 'R-1047', title: 'گزارش کاربران فعال', category: 'کاربران', date: '۱۴۰۳/۱۱/۲۹', status: 'آماده', owner: 'سارا محمدی' },
  { id: 'R-1046', title: 'گزارش درخواست‌ها', category: 'درخواست‌ها', date: '۱۴۰۳/۱۱/۲۸', status: 'در حال ساخت', owner: 'آرش رضایی' },
  { id: 'R-1045', title: 'گزارش تکمیل وظایف', category: 'وظایف', date: '۱۴۰۳/۱۱/۲۶', status: 'آماده', owner: 'نیما احمدی' },
]

export default function ReportsPage({ toast }) {
  const [reports, setReports] = useState(initialReports)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('همه')
  const filtered = useMemo(() => reports.filter((row) => (filter === 'همه' || row.status === filter) && `${row.title} ${row.owner} ${row.category}`.includes(query.trim())), [reports, filter, query])

  const exportRows = (rows = filtered) => {
    if (!rows.length) { toast.error('موردی برای دریافت وجود ندارد.'); return }
    downloadCsv('panel-reports.csv', [['شناسه', 'عنوان گزارش', 'دسته', 'تاریخ', 'وضعیت', 'مسئول'], ...rows.map((item) => [item.id, item.title, item.category, item.date, item.status, item.owner])])
    toast.success('فایل گزارش‌ها دانلود شد.')
  }

  const createReport = () => {
    const id = `R-${1049 + reports.length - initialReports.length}`
    setReports((current) => [{ id, title: 'گزارش جدید', category: 'سفارشی', date: 'امروز', status: 'در حال ساخت', owner: 'آرش رضایی' }, ...current])
    toast.success('گزارش جدید ساخته شد.')
  }

  return <div className="page-stack" id="reports-top"><PageHeader title="گزارش‌ها" description="گزارش‌های سامانه را جست‌وجو، بررسی و دریافت کنید." action={<button className="primary-button" onClick={createReport}><Icon name="plus" size={17}/> گزارش جدید</button>}/>
    <section id="reports-summary" className="stats-grid compact-stats"><article className="stat-card"><div className="stat-icon blue"><Icon name="reports"/></div><div className="stat-copy"><span>کل گزارش‌ها</span><strong>{reports.length.toLocaleString('fa-IR')}</strong><small>در این بازه‌ی زمانی</small></div></article><article className="stat-card"><div className="stat-icon green"><Icon name="check"/></div><div className="stat-copy"><span>گزارش‌های آماده</span><strong>{reports.filter((item) => item.status === 'آماده').length.toLocaleString('fa-IR')}</strong><small>قابل دریافت</small></div></article><article className="stat-card"><div className="stat-icon mint"><Icon name="activity"/></div><div className="stat-copy"><span>در حال ساخت</span><strong>{reports.filter((item) => item.status !== 'آماده').length.toLocaleString('fa-IR')}</strong><small>به‌روزرسانی خودکار</small></div></article></section>
    <section id="report-list" className="surface-card table-card"><div className="table-toolbar"><div><h2>فهرست گزارش‌ها</h2><p>{filtered.length.toLocaleString('fa-IR')} گزارش نمایش داده می‌شود</p></div><div className="toolbar-controls"><label className="search-box"><Icon name="search" size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="جست‌وجوی گزارش…" aria-label="جست‌وجوی گزارش‌ها"/>{query && <button onClick={() => setQuery('')} aria-label="پاک کردن جست‌وجو"><Icon name="close" size={14}/></button>}</label><label className="select-wrap"><Icon name="filter" size={16}/><select aria-label="فیلتر وضعیت" value={filter} onChange={(event) => setFilter(event.target.value)}><option>همه</option><option>آماده</option><option>در حال ساخت</option></select></label><button className="soft-button" onClick={() => exportRows()}><Icon name="download" size={16}/> دریافت CSV</button></div></div>
      <div className="table-scroll"><table><thead><tr><th>عنوان گزارش</th><th>شناسه</th><th>دسته</th><th>تاریخ ایجاد</th><th>وضعیت</th><th>مسئول</th><th>عملیات</th></tr></thead><tbody>{filtered.map((row) => <tr key={row.id}><td><strong>{row.title}</strong></td><td className="muted-cell">{row.id}</td><td>{row.category}</td><td>{row.date}</td><td><span className={`status-pill ${row.status === 'آماده' ? 'done' : 'pending'}`}><i/>{row.status}</span></td><td>{row.owner}</td><td><button className="row-action" onClick={() => row.status === 'آماده' ? exportRows([row]) : toast('این گزارش هنوز در حال آماده‌سازی است.', { icon: '⏳' })} aria-label={`دریافت ${row.title}`} title={row.status === 'آماده' ? 'دریافت گزارش' : 'در حال آماده‌سازی'}><Icon name={row.status === 'آماده' ? 'download' : 'dots'} size={17}/></button></td></tr>)}{filtered.length === 0 && <tr><td colSpan="7" className="empty-state">گزارشی با این مشخصات پیدا نشد. فیلترها را تغییر دهید.</td></tr>}</tbody></table></div>
      <div className="table-footer"><span>نمایش {filtered.length.toLocaleString('fa-IR')} مورد</span><div className="pagination"><button disabled aria-label="صفحه‌ی قبل">قبلی</button><button className="current-page" aria-current="page">۱</button><button disabled aria-label="صفحه‌ی بعد">بعدی</button></div></div>
    </section></div>
}
