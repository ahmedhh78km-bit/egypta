import { Compass, Landmark, Palmtree, Waves } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { responsiveImage } from '../../utils/images.js'
import Reveal from '../common/Reveal.jsx'

// Photos live in /images/experiences/ and are added manually.
const PANELS = [
  { key: 'history', image: '/images/experiences/history-culture.jpg', icon: Landmark },
  { key: 'beaches', image: '/images/experiences/beaches-relaxation.jpg', icon: Waves },
  { key: 'nature', image: '/images/experiences/nature-oases.jpg', icon: Palmtree },
  { key: 'adventure', image: '/images/experiences/adventure-exploration.jpg', icon: Compass },
]

function ExperiencePanel({ panel, t, displayFont, bodyFont }) {
  const content = t.discover.panels[panel.key]
  const Icon = panel.icon
  const imageProps = responsiveImage(panel.image, '(min-width: 1024px) 25vw, 100vw')

  return (
    <div
      tabIndex={0}
      role="group"
      aria-label={content.title}
      className="group relative min-h-[380px] overflow-hidden rounded-3xl outline-none transition-[flex-grow] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-accent-gold motion-safe:hover:flex-[1.6] motion-safe:focus-within:flex-[1.6] sm:min-h-[440px] lg:h-[78vh] lg:min-h-0 lg:flex-1 lg:rounded-none"
    >
      {/* Elegant placeholder — visible only while the photo is missing/loading */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-dark/90 via-bronze to-primary-dark/80"
      >
        <Icon size={56} strokeWidth={1} className="text-bronze-gold/25" />
      </div>
      <img
        {...imageProps}
        alt={content.title}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.style.display = 'none'
        }}
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 group-focus-within:scale-105"
      />

      {/* Gradient + counter-skewed content (parent strip is -skew-x-6) */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-primary-dark/85 via-primary-dark/20 to-transparent p-6 sm:p-8 skew-x-6">
        <div className="transition-all duration-500">
          <span className="flex items-center gap-3 text-accent-gold">
            <Icon size={22} strokeWidth={1.5} />
            <span className={`text-lg text-white sm:text-xl ${displayFont}`}>
              {content.title}
            </span>
          </span>
          <p
            className={`mt-2 max-w-xs translate-y-2 text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 ${bodyFont}`}
          >
            {content.description}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function DiscoverEgypt() {
  const { t, language } = useLanguage()
  const { discover } = t
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  return (
    <section className="overflow-hidden bg-ivory py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal delay={0}>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
              {discover.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h2 className={`text-3xl leading-snug text-bronze sm:text-4xl lg:text-5xl ${displayFont}`}>
              {discover.heading}
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <p className={`text-base leading-relaxed text-bronze/70 sm:text-lg ${bodyFont}`}>
              {discover.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Diagonal panel strip — skewed on desktop, stacked on mobile */}
        <Reveal delay={250} className="mt-14 lg:mt-16">
          <div className="flex flex-col gap-5 lg:flex-row lg:-skew-x-6 lg:scale-[1.04]">
            {PANELS.map((panel) => (
              <ExperiencePanel
                key={panel.key}
                panel={panel}
                t={t}
                displayFont={displayFont}
                bodyFont={bodyFont}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
