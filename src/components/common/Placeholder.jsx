import Container from './Container.jsx'

export default function Placeholder({ title, description }) {
  return (
    <Container className="py-12">
      <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 px-6 py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">Placeholder</p>
        <h1 className="mt-2 text-3xl font-semibold">{title}</h1>
        {description && <p className="mt-2 text-neutral-600">{description}</p>}
      </div>
    </Container>
  )
}
