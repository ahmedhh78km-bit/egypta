import { useLanguage } from '../../context/LanguageContext.jsx'
import { WELCOME_IMAGE } from '../../constants/index.js'
import { responsiveImage } from '../../utils/images.js'
import Button from '../common/Button.jsx'
import Reveal from '../common/Reveal.jsx'

export default function WelcomeSection() {
  const { t, language } = useLanguage()
  const { welcome } = t
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'
  const imageProps = responsiveImage(WELCOME_IMAGE, '(min-width: 1024px) 580px, 100vw')

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Text column */}
        <div className="order-2 text-center lg:order-1 lg:text-start">
          <Reveal delay={0}>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-gold ${bodyFont}`}>
              {welcome.label}
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-5">
            <h2 className={`text-3xl leading-snug text-ink sm:text-4xl lg:text-5xl ${displayFont}`}>
              {welcome.heading}
            </h2>
          </Reveal>

          <Reveal delay={200} className="mx-auto mt-6 max-w-xl lg:mx-0">
            <p className={`text-base leading-relaxed text-ink/70 sm:text-lg ${bodyFont}`}>
              {welcome.description}
            </p>
          </Reveal>

          <Reveal delay={300} className="mt-9">
            <Button to="/about" variant="gold" className="px-8 py-3.5">
              {welcome.button}
            </Button>
          </Reveal>
        </div>

        {/* Image column */}
        <Reveal delay={150} zoom className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-3xl shadow-2xl shadow-primary/20">
            <img
              {...imageProps}
              alt={welcome.heading}
              loading="lazy"
              decoding="async"
              onError={(event) => {
                event.currentTarget.closest('div')?.classList.add('hidden')
              }}
              className="aspect-[4/3] w-full object-cover object-center sm:aspect-[5/4] lg:aspect-[4/3]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
