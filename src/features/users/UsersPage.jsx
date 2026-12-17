import { useMemo, useState } from 'react'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

const initialUsers = [
  { id: 1, name: 'آرش رضایی', email: 'arash@example.com', role: 'مدیر', status: 'فعال', initials: 'آر', color: 'blue' },
  { id: 2, name: 'سارا محمدی', email: 'sara@example.com', role: 'مدیر محتوا', status: 'فعال', initials: 'سم', color: 'pink' },
  { id: 3, name: 'نیما احمدی', email: 'nima@example.com', role: 'ویرایشگر', status: 'فعال', initials: 'نآ', color: 'mint' },
  { id: 4, name: 'رها کریمی', email: 'raha@example.com', role: 'مشاهده‌گر', status: 'غیرفعال', initials: 'رک', color: 'purple' },
]

export default function UsersPage({ toast }) {
  const [users, setUsers] = useState(initialUsers)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('همه‌ی نقش‌ها')
  const [modalOpen, setModalOpen] = useState(false)
  const [deleteId, setDeleteId] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', role: 'ویرایشگر' })
  const filtered = useMemo(() => users.filter((user) => (roleFilter === 'همه‌ی نقش‌ها' || user.role === roleFilter) && `${user.name} ${user.email}`.toLowerCase().includes(query.toLowerCase().trim())), [users, roleFilter, query])

  const addUser = (event) => {
    event.preventDefault()
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { toast.error('نام و یک ایمیل معتبر وارد کنید.'); return }
    if (users.some((user) => user.email.toLowerCase() === form.email.toLowerCase())) { toast.error('این ایمیل قبلاً ثبت شده است.'); return }
    const initials = form.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('')
    setUsers((current) => [...current, { id: Date.now(), ...form, status: 'فعال', initials, color: 'blue' }])
    setForm({ name: '', email: '', role: 'ویرایشگر' }); setModalOpen(false); toast.success('کاربر جدید اضافه شد.')
  }

  return <div className="page-stack" id="users-top"><PageHeader title="کاربران" description="دسترسی اعضای تیم و نقش‌های آن‌ها را مدیریت کنید." action={<button className="primary-button" onClick={() => setModalOpen(true)}><Icon name="plus" size={17}/> افزودن کاربر</button>}/>
    <section id="users-summary" className="activity-summary-grid"><article className="summary-tile"><span className="summary-tile-icon blue-bg"><Icon name="users"/></span><div><span>همه‌ی کاربران</span><strong>{users.length.toLocaleString('fa-IR')}</strong></div></article><article className="summary-tile"><span className="summary-tile-icon green-bg"><Icon name="check"/></span><div><span>کاربران فعال</span><strong>{users.filter((user) => user.status === 'فعال').length.toLocaleString('fa-IR')}</strong></div></article><article className="summary-tile"><span className="summary-tile-icon amber-bg"><Icon name="activity"/></span><div><span>نقش‌های تعریف‌شده</span><strong>۴</strong></div></article></section>
    <section id="users-list" className="surface-card table-card"><div className="table-toolbar"><div><h2>فهرست کاربران</h2><p>اعضای تیم و سطح دسترسی</p></div><div className="toolbar-controls"><label className="search-box"><Icon name="search" size={17}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="نام یا ایمیل…" aria-label="جست‌وجوی کاربران"/>{query && <button onClick={() => setQuery('')} aria-label="پاک کردن جست‌وجو"><Icon name="close" size={14}/></button>}</label><label className="select-wrap"><Icon name="filter" size={16}/><select aria-label="فیلتر نقش" value={roleFilter} onChange={(event) => setRoleFilter(event.target.value)}><option>همه‌ی نقش‌ها</option><option>مدیر</option><option>مدیر محتوا</option><option>ویرایشگر</option><option>مشاهده‌گر</option></select></label></div></div>
      <div className="table-scroll"><table><thead><tr><th>کاربر</th><th>نقش</th><th>وضعیت</th><th>عملیات</th></tr></thead><tbody>{filtered.map((user) => <tr key={user.id}><td><div className="user-cell"><span className={`user-avatar ${user.color}`}>{user.initials}</span><span><strong>{user.name}</strong><small>{user.email}</small></span></div></td><td>{user.role}</td><td><button className={`status-toggle ${user.status === 'فعال' ? 'enabled' : ''}`} onClick={() => { const next = user.status === 'فعال' ? 'غیرفعال' : 'فعال'; setUsers((current) => current.map((entry) => entry.id === user.id ? { ...entry, status: next } : entry)); toast.success(`وضعیت ${user.name} ${next} شد.`) }} aria-label={`${user.status === 'فعال' ? 'غیرفعال کردن' : 'فعال کردن'} ${user.name}`}><span/>{user.status}</button></td><td><div className="table-row-actions">{deleteId === user.id ? <><button className="confirm-delete" onClick={() => { setUsers((current) => current.filter((entry) => entry.id !== user.id)); setDeleteId(null); toast.success('کاربر حذف شد.') }}>حذف</button><button className="cancel-delete" onClick={() => setDeleteId(null)}>لغو</button></> : <button className="row-action remove-action" onClick={() => setDeleteId(user.id)} aria-label={`حذف ${user.name}`} title="حذف کاربر"><Icon name="close" size={16}/></button>}</div></td></tr>)}{filtered.length === 0 && <tr><td colSpan="4" className="empty-state">کاربری با این مشخصات پیدا نشد.</td></tr>}</tbody></table></div><div className="table-footer"><span>{filtered.length.toLocaleString('fa-IR')} کاربر</span><span className="privacy-note">اطلاعات نمونه در همین مرورگر نگهداری می‌شود.</span></div>
    </section>
    {modalOpen && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModalOpen(false) }}><form className="modal-card" onSubmit={addUser}><div className="modal-heading"><div><h2>افزودن کاربر</h2><p>اطلاعات عضو جدید را وارد کنید.</p></div><button type="button" className="icon-button" onClick={() => setModalOpen(false)} aria-label="بستن"><Icon name="close"/></button></div><label className="form-field">نام و نام خانوادگی<input autoFocus value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="مثلاً نیلوفر احمدی"/></label><label className="form-field">ایمیل<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="name@example.com" dir="ltr"/></label><label className="form-field">نقش<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}><option>مدیر محتوا</option><option>ویرایشگر</option><option>مشاهده‌گر</option></select></label><div className="modal-actions"><button type="button" className="soft-button" onClick={() => setModalOpen(false)}>انصراف</button><button className="primary-button" type="submit"><Icon name="plus" size={16}/> افزودن کاربر</button></div></form></div>}
  </div>
}
