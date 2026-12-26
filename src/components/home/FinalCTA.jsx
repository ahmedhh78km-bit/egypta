import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext.jsx'
import Reveal from '../common/Reveal.jsx'

export default function FinalCTA() {
  const { t, language } = useLanguage()
  const { finalCta } = t
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'
  const Arrow = isRtl ? ArrowLeft : ArrowRight

  return (
    <section className="relative overflow-hidden bg-bronze">
      {/* Decorative gold glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 start-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-bronze-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 end-[-10%] h-80 w-80 rounded-full bg-accent-gold/10 blur-3xl"
      />

      {/* Top hairline */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bronze-gold/50 to-transparent" />

      <div className="relative mx-auto w-full max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <Reveal delay={0}>
          <p className={`text-xs font-semibold uppercase tracking-[0.4em] text-bronze-gold ${bodyFont}`}>
            {finalCta.eyebrow}
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-5">
          <h2 className={`text-3xl leading-snug text-ivory sm:text-4xl lg:text-5xl ${displayFont}`}>
            {finalCta.heading}
          </h2>
        </Reveal>

        {/* Ornamental divider */}
        <Reveal delay={180} className="mt-6 flex items-center justify-center gap-3" >
          <span className="h-px w-12 bg-bronze-gold/50" />
          <span className="h-1.5 w-1.5 rotate-45 bg-bronze-gold" />
          <span className="h-px w-12 bg-bronze-gold/50" />
        </Reveal>

        <Reveal delay={220} className="mt-5">
          <p className={`mx-auto max-w-2xl text-base leading-relaxed text-ivory/70 sm:text-lg ${bodyFont}`}>
            {finalCta.description}
          </p>
        </Reveal>

        <Reveal delay={300} className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/trips"
            className="group inline-flex items-center gap-2 rounded-md bg-bronze-gold px-7 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
          >
            {finalCta.primaryCta}
            <Arrow size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
          </Link>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 rounded-md border border-ivory/25 px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:border-bronze-gold hover:text-bronze-gold"
          >
            {finalCta.secondaryCta}
          </Link>
        </Reveal>
      </div>

      {/* Bottom hairline */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-bronze-gold/50 to-transparent" />
    </section>
  )
}
