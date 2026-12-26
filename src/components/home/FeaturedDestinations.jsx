import { Link } from 'react-router-dom'
import { ArrowUpLeft } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { DESTINATION_IMAGES } from '../../constants/index.js'
import { responsiveImage } from '../../utils/images.js'
import { useInView } from '../../hooks/useInView.js'
import Button from '../common/Button.jsx'
import Reveal from '../common/Reveal.jsx'

const CARDS = [
  {
    key: 'giza',
    destinationId: 'cairo',
    image: DESTINATION_IMAGES.giza,
    sizeClass: 'sm:col-span-2 lg:col-span-2 lg:row-span-2',
    nameClass: 'text-3xl sm:text-4xl lg:text-5xl',
  },
  {
    key: 'luxor',
    destinationId: 'luxor',
    image: DESTINATION_IMAGES.luxor,
    sizeClass: '',
    nameClass: 'text-2xl sm:text-3xl',
  },
  {
    key: 'aswan',
    destinationId: 'aswan',
    image: DESTINATION_IMAGES.aswan,
    sizeClass: '',
    nameClass: 'text-2xl sm:text-3xl',
  },
  {
    key: 'redSea',
    destinationId: 'hurghada',
    image: DESTINATION_IMAGES.redSea,
    sizeClass: 'lg:col-span-2',
    nameClass: 'text-2xl sm:text-3xl',
  },
  {
    key: 'siwa',
    destinationId: 'siwa',
    image: DESTINATION_IMAGES.siwa,
    sizeClass: '',
    nameClass: 'text-2xl sm:text-3xl',
  },
]

function DestinationCard({ card, index, t, displayFont, bodyFont }) {
  const { ref, inView } = useInView()
  const content = t.destinations.cards[card.key]
  const imageProps = responsiveImage(
    card.image,
    '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw'
  )

  return (
    <Link
      ref={ref}
      to={`/destinations/${card.destinationId}`}
      className={`group relative block min-h-[300px] overflow-hidden rounded-3xl transition-all duration-700 ease-out sm:min-h-[320px] lg:min-h-[360px] ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      } ${card.sizeClass}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <img
        {...imageProps}
        alt={content.name}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Readability gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-primary-dark/25 to-transparent" />
      <div className="absolute inset-0 bg-primary-dark/10 transition-colors duration-500 group-hover:bg-primary-dark/0" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
        <div>
          <h3 className={`text-white ${card.nameClass} ${displayFont}`}>
            {content.name}
          </h3>
          <p
            className={`mt-2 max-w-xs text-sm leading-relaxed text-white/80 transition-all duration-500 sm:text-base ${bodyFont} ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: `${index * 100 + 200}ms` }}
          >
            {content.description}
          </p>
        </div>

        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent-gold/60 text-accent-gold transition-all duration-500 group-hover:bg-accent-gold group-hover:text-primary">
          <ArrowUpLeft
            size={18}
            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 rtl:translate-x-0"
          />
        </span>
      </div>
    </Link>
  )
}

export default function FeaturedDestinations() {
  const { t, language } = useLanguage()
  const { destinations } = t
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Section heading */}
        <div className="max-w-2xl">
          <Reveal delay={0}>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-gold ${bodyFont}`}>
              {destinations.label}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h2 className={`text-3xl leading-snug text-ink sm:text-4xl lg:text-5xl ${displayFont}`}>
              {destinations.heading}
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <p className={`text-base leading-relaxed text-ink/70 sm:text-lg ${bodyFont}`}>
              {destinations.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {CARDS.map((card, index) => (
            <DestinationCard
              key={card.key}
              card={card}
              index={index}
              t={t}
              displayFont={displayFont}
              bodyFont={bodyFont}
            />
          ))}
        </div>

        <Reveal delay={200} className="mt-12 flex justify-center">
          <Button to="/destinations" variant="gold" className="px-8 py-3.5">
            {destinations.button}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
