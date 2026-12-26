export default function ErrorMessage({ title = 'Something went wrong', message }) {
  return (
    <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-red-800" role="alert">
      <p className="font-medium">{title}</p>
      {message && <p className="text-sm">{message}</p>}
    </div>
  )
}
