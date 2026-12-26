import { useRef } from 'react'
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { responsiveImage } from '../../utils/images.js'
import Reveal from '../common/Reveal.jsx'

// Photo order matches moments.cards order in translations.js.
// Photos live in /images/travel-moments/ and are added manually.
const CARD_IMAGES = [
  '/images/travel-moments/timeless-pyramids.jpg',
  '/images/travel-moments/magic-of-the-nile.jpg',
  '/images/travel-moments/red-sea-escapes.jpg',
  '/images/travel-moments/serenity-of-siwa.jpg',
]
const TILTS = ['rotate-2', '-rotate-2', 'rotate-2', '-rotate-2']
const CARD_SIZES = '(min-width: 1024px) 30vw, (min-width: 640px) 380px, 78vw'

export default function TravelMoments() {
  const { t, language } = useLanguage()
  const { moments } = t
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'
  const trackRef = useRef(null)

  const scrollCards = (direction) => {
    const track = trackRef.current
    if (!track) return
    const firstCard = track.firstElementChild
    const amount = firstCard ? firstCard.offsetWidth + 24 : track.clientWidth * 0.8
    // In RTL, later cards sit to the left (negative scroll direction).
    const forward = (direction === 1) !== isRtl ? 1 : -1
    track.scrollBy({ left: forward * amount, behavior: 'smooth' })
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollCards(isRtl ? -1 : 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollCards(isRtl ? 1 : -1)
    }
  }

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <Reveal delay={0}>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
              {moments.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h2 className={`text-3xl leading-snug text-bronze sm:text-4xl lg:text-5xl ${displayFont}`}>
              {moments.heading}
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <p className={`text-base leading-relaxed text-bronze/70 sm:text-lg ${bodyFont}`}>
              {moments.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Carousel */}
        <Reveal delay={250} className="relative mt-14 lg:mt-16">
          <div
            ref={trackRef}
            role="region"
            aria-label={moments.heading}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="flex snap-x snap-proximity gap-6 overflow-x-auto overflow-y-hidden scroll-smooth pb-4 outline-none motion-reduce:scroll-auto overscroll-x-contain [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-accent-gold [&::-webkit-scrollbar]:hidden"
          >
            {moments.cards.map((card, index) => {
              const imageProps = responsiveImage(CARD_IMAGES[index], CARD_SIZES)
              return (
                <div
                  key={card.title}
                  className="w-[78vw] shrink-0 snap-start sm:w-[380px] lg:w-[30%]"
                >
                  <article
                    className={`group relative h-[420px] overflow-hidden rounded-3xl shadow-lg transition-transform duration-500 ease-out hover:-translate-y-2 sm:h-[480px] ${TILTS[index]}`}
                  >
                    {/* Elegant placeholder — visible only while the photo is missing/loading */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-dark/90 via-bronze to-primary-dark/80"
                    >
                      <Camera size={44} strokeWidth={1} className="text-bronze-gold/25" />
                    </div>
                    <img
                      {...imageProps}
                      alt={card.title}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                      }}
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-primary-dark/30 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <h3 className={`text-2xl text-white ${displayFont}`}>{card.title}</h3>
                      <p className={`mt-1.5 flex items-center gap-2 text-sm text-accent-gold ${bodyFont}`}>
                        <span className="h-px w-6 bg-accent-gold/70" />
                        {card.location}
                      </p>
                    </div>
                  </article>
                </div>
              )
            })}
          </div>

          {/* Arrow controls */}
          <button
            type="button"
            onClick={() => scrollCards(-1)}
            aria-label={moments.previous}
            className="absolute start-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-bronze-gold/40 bg-[#FBF9F3]/90 text-bronze shadow-md backdrop-blur-sm transition-colors hover:bg-bronze-gold sm:start-4 lg:-start-6"
          >
            <ChevronLeft size={20} className={isRtl ? '' : 'rotate-180'} />
          </button>
          <button
            type="button"
            onClick={() => scrollCards(1)}
            aria-label={moments.next}
            className="absolute end-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-bronze-gold/40 bg-[#FBF9F3]/90 text-bronze shadow-md backdrop-blur-sm transition-colors hover:bg-bronze-gold sm:end-4 lg:-end-6"
          >
            <ChevronRight size={20} className={isRtl ? 'rotate-180' : ''} />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
