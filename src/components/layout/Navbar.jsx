import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

const SCROLL_TOP_THRESHOLD = 80
const SCROLL_DIRECTION_THRESHOLD = 6
const SCROLL_BG_THRESHOLD = 24

const linkBase =
  'relative px-1 py-2 text-sm tracking-wide transition-colors duration-300 hover:text-bronze-gold'

export default function Navbar() {
  const { t, language, setLanguage } = useLanguage()
  const [scrolled, setScrolled] = useState(() => window.scrollY > SCROLL_BG_THRESHOLD)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  const lastScrollY = useRef(window.scrollY)
  const rafId = useRef(null)

  // Single rAF-throttled scroll handler: background state on all pages,
  // smart hide/show on the home page only.
  useEffect(() => {
    const update = () => {
      rafId.current = null
      const y = window.scrollY
      setScrolled(y > SCROLL_BG_THRESHOLD)

      if (!isHome) return

      const delta = y - lastScrollY.current
      lastScrollY.current = y

      if (y <= SCROLL_TOP_THRESHOLD || menuOpen) {
        setHidden(false)
      } else if (delta > SCROLL_DIRECTION_THRESHOLD) {
        setHidden(true)
      } else if (delta < -SCROLL_DIRECTION_THRESHOLD) {
        setHidden(false)
      }
    }

    const onScroll = () => {
      if (rafId.current === null) {
        rafId.current = requestAnimationFrame(update)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId.current !== null) cancelAnimationFrame(rafId.current)
    }
  }, [isHome, menuOpen])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const switchLanguage = () => setLanguage(language === 'ar' ? 'en' : 'ar')

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isHome && hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled
          ? 'border-b border-transparent bg-transparent lg:border-b lg:border-bronze-gold/20 lg:bg-bronze/90 lg:backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link
          to="/"
          className="font-latin-display text-2xl font-semibold tracking-[0.25em] text-bronze-gold"
        >
          {t.brandName}
        </Link>

        <ul className="hidden items-center gap-8 font-body text-ivory/90 lg:flex">
          {t.navLinks.map(({ to, key }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${linkBase} ${isActive ? 'text-bronze-gold' : ''}`
                }
              >
                {t.nav[key]}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={switchLanguage}
            aria-label={t.languageLabel}
            className="rounded-full border border-ivory/30 px-3 py-1.5 text-xs font-medium tracking-widest text-ivory/90 transition-colors duration-300 hover:border-bronze-gold hover:text-bronze-gold"
          >
            {language === 'ar' ? 'EN' : 'AR'}
          </button>

          <Link
            to="/contact"
            className="hidden rounded-full bg-bronze-gold px-5 py-2 text-sm font-medium text-bronze transition-colors duration-300 hover:bg-accent-gold lg:inline-block"
          >
            {t.nav.contact}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ivory transition-colors hover:text-bronze-gold lg:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-bronze-gold/20 bg-bronze/95 backdrop-blur-md lg:hidden">
          <ul className="flex flex-col gap-1 px-5 py-4 font-body text-ivory/90">
            {t.navLinks.map(({ to, key }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-3 text-base transition-colors hover:bg-white/5 hover:text-bronze-gold ${
                      isActive ? 'text-bronze-gold' : ''
                    }`
                  }
                >
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
            <li className="mt-2 border-t border-ivory/10 pt-3">
              <Link
                to="/contact"
                className="block rounded-full bg-bronze-gold px-5 py-2.5 text-center text-sm font-medium text-bronze"
              >
                {t.nav.contact}
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
