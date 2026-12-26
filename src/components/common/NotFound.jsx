import { Link } from 'react-router-dom'
import Container from './Container.jsx'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function NotFound({ title, message }) {
  const { t } = useLanguage()
  const nf = t.notFound
  return (
    <Container className="py-16 text-center">
      <h1 className="text-3xl font-semibold">{title ?? nf.title}</h1>
      <p className="mt-2 text-neutral-600">{message ?? nf.message}</p>
      <Link to="/" className="mt-6 inline-block text-sm font-medium underline">
        {nf.backHome}
      </Link>
    </Container>
  )
}
