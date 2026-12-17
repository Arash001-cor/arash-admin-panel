export default function PageHeader({ eyebrow = 'نمای کلی سامانه', title, description, action, id }) {
  return (
    <div id={id} className="page-heading flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-subtitle">{description}</p>
      </div>
      {action && <div className="page-heading-action">{action}</div>}
    </div>
  )
}
