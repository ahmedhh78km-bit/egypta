import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight, Clock, MapPin, Star, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { trips } from '../data/trips.js'
import { getTripById } from '../utils/trips.js'
import { getDestinationById } from '../utils/destinations.js'
import { responsiveImage } from '../utils/images.js'
import { TRIP_IMAGES, TRIP_GALLERIES, TRIP_HERO_CONTAIN, TRIP_HERO_POSITION } from '../data/tripImages.js'
import Reveal from '../components/common/Reveal.jsx'
import NotFound from '../components/common/NotFound.jsx'
import TripCard from '../components/trips/TripCard.jsx'

const priceFormatter = {
  ar: new Intl.NumberFormat('ar-EG'),
  en: new Intl.NumberFormat('en-US'),
}

function formatPrice(price, language) {
  if (price == null) return null
  const formatted = priceFormatter[language].format(price)
  return language === 'ar' ? `${formatted} ج.م` : `EGP ${formatted}`
}

function Gallery({ images, title, td, bodyFont, fit = 'cover' }) {
  const [active, setActive] = useState(null)
  const thumbs = images.slice(1, 4)

  useEffect(() => {
    if (active === null) return
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((i) => (i + 1) % images.length)
      if (event.key === 'ArrowLeft') setActive((i) => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, images.length])

  const openAt = (index) => setActive(index)

  return (
    <section className="bg-ivory py-12 sm:py-16">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
            {td.gallery}
          </p>
        </Reveal>
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <button
            type="button"
            onClick={() => openAt(0)}
            className={`group relative block aspect-[16/10] w-full overflow-hidden rounded-3xl lg:aspect-auto lg:h-full lg:min-h-[420px] ${thumbs.length ? 'lg:col-span-2' : 'lg:col-span-3'}`}
            aria-label={td.gallery}
          >
            <img
              {...responsiveImage(images[0], '(min-width: 1024px) 66vw, 100vw')}
              alt={title}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-center ${fit === 'contain' ? 'lg:object-contain' : ''} transition-transform duration-700 group-hover:scale-105`}
            />
          </button>
          {thumbs.length > 0 && (
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
            {thumbs.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => openAt(i + 1)}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl lg:aspect-auto lg:h-full lg:min-h-[200px]"
                aria-label={td.gallery}
              >
                <img
                  {...responsiveImage(src, '(min-width: 1024px) 30vw, 50vw')}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-dark/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={td.gallery}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10"
          >
            <X size={20} />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setActive((active - 1 + images.length) % images.length) }}
                aria-label="Previous"
                className="absolute start-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10 sm:start-6"
              >
                <ChevronLeft size={20} className="rtl:-scale-x-100" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setActive((active + 1) % images.length) }}
                aria-label="Next"
                className="absolute end-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10 sm:end-6"
              >
                <ChevronRight size={20} className="rtl:-scale-x-100" />
              </button>
            </>
          )}
          <img
            {...responsiveImage(images[active], '90vw')}
            alt={title}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}

export default function TripDetailsPage() {
  const { id } = useParams()
  const { t, language } = useLanguage()
  const td = t.tripDetails
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const trip = getTripById(id)

  const related = useMemo(() => {
    if (!trip) return []
    return trips
      .filter((item) => item.id !== trip.id)
      .map((item) => ({
        item,
        score: (item.destination === trip.destination ? 2 : 0) + (item.category === trip.category ? 1 : 0),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ item }) => item)
  }, [trip])

  if (!trip) {
    return <NotFound title={td.notFoundTitle} message={td.notFoundMessage} />
  }

  const destination = getDestinationById(trip.destination)
  const title = isRtl && trip.titleAr ? trip.titleAr : trip.title
  const description = isRtl && trip.descriptionAr ? trip.descriptionAr : trip.description
  const location = isRtl && trip.locationAr ? trip.locationAr : trip.location
  const duration = isRtl && trip.durationAr ? trip.durationAr : trip.duration
  const destinationName = destination ? (isRtl && destination.nameAr ? destination.nameAr : destination.name) : ''
  const categoryLabel = t.tripsPage.filters.categories[trip.category] ?? trip.category
  const price = formatPrice(trip.price, language)
  const itinerary = isRtl && trip.itineraryAr ? trip.itineraryAr : trip.itinerary
  const included = isRtl && trip.includedAr ? trip.includedAr : trip.included
  const excluded = isRtl && trip.excludedAr ? trip.excludedAr : trip.excluded

  const heroImage = TRIP_GALLERIES[trip.id]?.[0] ?? TRIP_IMAGES[trip.id]
  const galleryImages = TRIP_GALLERIES[trip.id] ?? [TRIP_IMAGES[trip.id]]
  const heroFit = TRIP_HERO_CONTAIN.has(trip.id) ? 'contain' : 'cover'

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[400px] items-end overflow-hidden bg-primary-dark sm:min-h-[460px]">
        {heroImage && (
          <img
            {...responsiveImage(heroImage, '100vw')}
            alt={title}
            fetchPriority="high"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
            className={`absolute inset-0 h-full w-full object-cover ${TRIP_HERO_POSITION[trip.id] || 'object-center'}`}
          />
        )}
        <div
          className={`absolute inset-0 ${
            trip.id === 'new-alamein-experience'
              ? 'bg-gradient-to-t from-primary-dark/95 via-primary-dark/70 to-primary-dark/50'
              : 'bg-gradient-to-t from-primary-dark/95 via-primary-dark/55 to-primary-dark/25'
          }`}
        />
        {trip.id === 'new-alamein-experience' && (
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-primary-dark/70 to-transparent" />
        )}

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className={`mb-6 flex items-center gap-2 text-xs text-ivory/70 ${bodyFont}`}>
            <Link to="/" className="transition-colors hover:text-bronze-gold">{td.home}</Link>
            <ChevronRight size={12} className="rtl:-scale-x-100" />
            <Link to="/trips" className="transition-colors hover:text-bronze-gold">{td.trips}</Link>
            <ChevronRight size={12} className="rtl:-scale-x-100" />
            <span className="text-bronze-gold">{title}</span>
          </nav>

          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-bronze-gold/40 bg-primary-dark/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-gold backdrop-blur-sm">
              {categoryLabel}
            </span>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h1 className={`max-w-3xl text-3xl leading-snug text-ivory sm:text-4xl lg:text-5xl ${displayFont}`}>
              {title}
            </h1>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <div className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ivory/80 ${bodyFont}`}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-bronze-gold" />
                {location}{destinationName ? ` · ${destinationName}` : ''}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={15} className="text-bronze-gold" />
                {duration}
              </span>
              {trip.rating != null && (
                <span className="inline-flex items-center gap-1.5">
                  <Star size={15} className="fill-bronze-gold text-bronze-gold" />
                  {trip.rating}/5
                </span>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <Gallery images={galleryImages} title={title} td={td} bodyFont={bodyFont} fit={heroFit} />

      {/* Overview + Booking */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_360px] lg:gap-14">
          <div>
            <Reveal>
              <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
                {td.overview}
              </p>
              <h2 className={`mt-3 text-2xl text-ink sm:text-3xl ${displayFont}`}>{title}</h2>
              <p className={`mt-5 text-base leading-relaxed text-ink/75 sm:text-lg ${bodyFont}`}>
                {description}
              </p>
            </Reveal>

            {/* Facts row */}
            <Reveal delay={100} className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: td.category, value: categoryLabel },
                { label: td.duration, value: duration },
                { label: td.price, value: price ?? '—' },
                ...(trip.rating != null ? [{ label: td.rating, value: `${trip.rating}/5` }] : []),
              ].map((fact) => (
                <div key={fact.label} className="rounded-2xl border border-ink/8 bg-white p-4 text-center shadow-sm">
                  <p className={`text-[11px] font-semibold uppercase tracking-[0.15em] text-ink/50 ${bodyFont}`}>{fact.label}</p>
                  <p className={`mt-1.5 text-sm font-semibold text-ink ${bodyFont}`}>{fact.value}</p>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Booking card */}
          <Reveal delay={150} className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-3xl border border-bronze-gold/25 bg-white shadow-lg">
              <div className="bg-bronze px-6 py-5">
                <h3 className={`text-lg text-ivory ${displayFont}`}>{td.bookingTitle}</h3>
              </div>
              <div className="p-6">
                {price && <p className={`text-2xl font-bold text-ink ${bodyFont}`}>{price}</p>}
                <p className={`mt-1 text-sm text-ink/60 ${bodyFont}`}>{duration}</p>
                <div className="mt-6 space-y-3">
                  <Link
                    to={`/booking?trip=${trip.id}`}
                    className="block rounded-md bg-bronze-gold px-6 py-3.5 text-center text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
                  >
                    {td.bookNow}
                  </Link>
                  <Link
                    to="/contact"
                    className="block rounded-md border border-bronze-gold/40 px-6 py-3.5 text-center text-sm font-semibold text-bronze-gold transition-colors hover:bg-bronze-gold/10"
                  >
                    {td.contactUs}
                  </Link>
                </div>
                <p className={`mt-5 text-center text-xs leading-relaxed text-ink/50 ${bodyFont}`}>
                  {td.bookingNote}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Itinerary */}
      <section className="bg-[#FBF9F3] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <Reveal className="text-center">
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
              {td.itinerary}
            </p>
            <h2 className={`mt-3 text-2xl text-bronze sm:text-3xl ${displayFont}`}>{td.itinerary}</h2>
          </Reveal>

          <div className="relative mt-12">
            {/* Timeline line */}
            <div aria-hidden="true" className="absolute bottom-6 top-2 start-5 w-px bg-gradient-to-b from-bronze-gold/60 via-bronze-gold/30 to-transparent sm:start-6" />
            <ol className="space-y-6">
              {itinerary.map((item, index) => (
                <Reveal as="li" key={item.day} delay={index * 60} className="relative flex gap-5">
                  <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bronze-gold/50 bg-ivory text-sm font-bold text-bronze shadow-sm">
                    {item.day}
                  </span>
                  <div className="flex-1 rounded-2xl border border-ink/8 bg-white p-5 shadow-sm">
                    <h3 className={`text-lg text-ink ${displayFont}`}>
                      {td.day.replace('{n}', item.day)} · {item.title}
                    </h3>
                    <p className={`mt-1.5 text-sm leading-relaxed text-ink/70 ${bodyFont}`}>
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Included / Excluded */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-bronze-gold/25 bg-white p-7 shadow-sm sm:p-9">
            <h3 className={`flex items-center gap-2.5 text-xl text-bronze ${displayFont}`}>
              <Check size={20} className="text-bronze-gold" />
              {td.included}
            </h3>
            <ul className="mt-5 space-y-3">
              {included.map((item) => (
                <li key={item} className={`flex items-start gap-3 text-sm leading-relaxed text-ink/75 ${bodyFont}`}>
                  <Check size={16} className="mt-0.5 shrink-0 text-bronze-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120} className="rounded-3xl border border-ink/10 bg-[#FBF9F3] p-7 shadow-sm sm:p-9">
            <h3 className={`flex items-center gap-2.5 text-xl text-bronze ${displayFont}`}>
              <X size={20} className="text-ink/50" />
              {td.excluded}
            </h3>
            <ul className="mt-5 space-y-3">
              {excluded.map((item) => (
                <li key={item} className={`flex items-start gap-3 text-sm leading-relaxed text-ink/70 ${bodyFont}`}>
                  <X size={16} className="mt-0.5 shrink-0 text-ink/40" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Related trips */}
      {related.length > 0 && (
        <section className="bg-ivory pb-20 sm:pb-28">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <Reveal className="text-center">
              <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{td.related}</h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {related.map((item) => (
                <TripCard
                  key={item.id}
                  trip={item}
                  image={TRIP_IMAGES[item.id]}
                  t={t}
                  displayFont={displayFont}
                  bodyFont={bodyFont}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
