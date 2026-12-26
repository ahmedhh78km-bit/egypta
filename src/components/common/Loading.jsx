export default function Loading({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center py-12">
      <p className="text-neutral-500" role="status" aria-live="polite">
        {label}
      </p>
    </div>
  )
}
