import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function Footer() {
  const { t, language } = useLanguage()
  const { footer, brandName } = t
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const linkClass =
    'text-sm text-ivory/70 transition-colors hover:text-bronze-gold'

  return (
    <footer className="bg-bronze text-ivory">
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12">
          {/* Brand */}
          <div>
            <p className={`text-2xl tracking-wide text-bronze-gold ${displayFont}`}>
              {brandName}
            </p>
            <p className={`mt-4 max-w-xs text-sm leading-relaxed text-ivory/70 ${bodyFont}`}>
              {footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label={footer.quickLinksTitle}>
            <h3 className={`text-sm font-semibold uppercase tracking-[0.2em] text-bronze-gold ${bodyFont}`}>
              {footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footer.quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Explore */}
          <nav aria-label={footer.exploreTitle}>
            <h3 className={`text-sm font-semibold uppercase tracking-[0.2em] text-bronze-gold ${bodyFont}`}>
              {footer.exploreTitle}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {footer.explore.map((link) => (
                <li key={link.to + link.label}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className={`text-sm font-semibold uppercase tracking-[0.2em] text-bronze-gold ${bodyFont}`}>
              {footer.contactTitle}
            </h3>
            <p className={`mt-4 text-sm leading-relaxed text-ivory/70 ${bodyFont}`}>
              {footer.contactText}
            </p>
            <Link
              to="/contact"
              className={`mt-4 inline-flex items-center gap-2 rounded-md border border-bronze-gold/40 px-4 py-2 text-sm font-medium text-bronze-gold transition-colors hover:bg-bronze-gold hover:text-bronze ${bodyFont}`}
            >
              {footer.quickLinks.find((l) => l.to === '/contact')?.label}
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 sm:flex-row">
          <p className={`text-xs text-ivory/50 ${bodyFont}`}>{footer.copyright}</p>
          <p className={`text-xs tracking-wide text-ivory/40 ${displayFont}`}>{brandName}</p>
        </div>
      </div>
    </footer>
  )
}
