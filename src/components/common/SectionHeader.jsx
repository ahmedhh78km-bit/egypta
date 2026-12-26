export default function SectionHeader({ title, subtitle, className = '' }) {
  return (
    <header className={className}>
      <h2 className="text-2xl font-semibold">{title}</h2>
      {subtitle && <p className="mt-1 text-neutral-600">{subtitle}</p>}
    </header>
  )
}
