import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Mountain,
  Ship,
  Sparkles,
  Waves,
  X,
} from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { responsiveImage } from '../utils/images.js'
import { getDestinationById, getTripsByDestination } from '../utils/destinations.js'
import { getTripById } from '../utils/trips.js'
import { TRIP_IMAGES } from '../data/tripImages.js'
import NotFound from '../components/common/NotFound.jsx'
import Reveal from '../components/common/Reveal.jsx'
import TripCard from '../components/trips/TripCard.jsx'

const ACTIVITY_ICONS = [Mountain, Ship, Waves, Sparkles, CalendarDays, MapPin]

function DestinationGallery({ images, title, bodyFont }) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((i) => (i - 1 + images.length) % images.length)
      if (event.key === 'ArrowLeft') setActive((i) => (i + 1) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, images.length])

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {images.map((image, index) => {
          const imageProps = responsiveImage(image, '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw')
          const isLead = index === 0
          return (
            <button
              key={image}
              type="button"
              onClick={() => setActive(index)}
              className={`group relative block overflow-hidden rounded-2xl aspect-[4/3] ${isLead ? 'col-span-2' : ''}`}
              aria-label={title}
            >
              <img
                {...imageProps}
                alt={title}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          )
        })}
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-dark/95 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setActive(null)}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute end-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10"
          >
            <X size={20} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setActive((active - 1 + images.length) % images.length)
            }}
            aria-label="Previous"
            className="absolute start-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10"
          >
            <ChevronLeft size={20} className="rtl:-scale-x-100" />
          </button>
          <img
            {...responsiveImage(images[active], '90vw')}
            alt={title}
            className="max-h-[85vh] max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setActive((active + 1) % images.length)
            }}
            aria-label="Next"
            className="absolute end-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10"
          >
            <ChevronRight size={20} className="rtl:-scale-x-100" />
          </button>
          <p className={`absolute bottom-5 text-sm text-ivory/60 ${bodyFont}`}>
            {active + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  )
}

export default function DestinationDetailsPage() {
  const { id } = useParams()
  const { t, language } = useLanguage()
  const dd = t.destinationDetails
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const destination = getDestinationById(id)

  if (!destination) {
    return <NotFound title={dd.notFoundTitle} message={dd.notFoundMessage} />
  }

  const name = isRtl && destination.nameAr ? destination.nameAr : destination.name
  const location = isRtl && destination.locationAr ? destination.locationAr : destination.location
  const description = isRtl && destination.descriptionAr ? destination.descriptionAr : destination.description
  const about = isRtl && destination.aboutAr ? destination.aboutAr : destination.about
  const bestTime = isRtl && destination.bestTimeAr ? destination.bestTimeAr : destination.bestTime
  const categoryLabel = t.destinationsPage.filters.categories[destination.category] ?? destination.category

  const heroImage = responsiveImage(destination.heroImage, '100vw')
  const galleryImages = (destination.gallery?.length ? destination.gallery : [destination.heroImage]).slice(0, 6)

  const relatedTrips = (destination.relatedTrips ?? [])
    .map(getTripById)
    .filter(Boolean)
    .slice(0, 3)
  const fallbackTrips = relatedTrips.length
    ? relatedTrips
    : getTripsByDestination(destination.id).slice(0, 3)

  const firstTrip = fallbackTrips[0]

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[420px] items-end overflow-hidden bg-primary-dark sm:min-h-[500px]">
        {destination.heroImage && (
          <img
            {...heroImage}
            alt={name}
            fetchPriority="high"
            onError={(event) => {
              event.currentTarget.style.display = 'none'
            }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/95 via-primary-dark/55 to-primary-dark/25" />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-32 sm:px-8 sm:pb-16">
          <nav aria-label="Breadcrumb" className={`mb-6 flex items-center gap-2 text-xs text-ivory/70 ${bodyFont}`}>
            <Link to="/" className="transition-colors hover:text-bronze-gold">{dd.home}</Link>
            <ChevronRight size={12} className="rtl:-scale-x-100" />
            <Link to="/destinations" className="transition-colors hover:text-bronze-gold">{dd.destinations}</Link>
            <ChevronRight size={12} className="rtl:-scale-x-100" />
            <span className="text-bronze-gold">{name}</span>
          </nav>

          <span className="inline-block rounded-full border border-bronze-gold/50 bg-bronze/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-gold backdrop-blur-sm">
            {categoryLabel}
          </span>
          <h1 className={`mt-4 text-3xl leading-snug text-ivory sm:text-4xl lg:text-5xl ${displayFont}`}>
            {name}
          </h1>
          <p className={`mt-2 flex items-center gap-2 text-sm text-ivory/80 ${bodyFont}`}>
            <MapPin size={15} className="text-bronze-gold" />
            {location}
          </p>
          <p className={`mt-4 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg ${bodyFont}`}>
            {description}
          </p>
        </div>
      </section>

      {/* About */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
              {dd.about}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <p className={`text-base leading-relaxed text-ink/75 sm:text-lg ${bodyFont}`}>{about}</p>
          </Reveal>
        </div>
      </section>

      {/* Attractions */}
      <section className="bg-[#FBF9F3] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{dd.attractions}</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {destination.attractions.map((attraction, index) => {
              const attractionName = isRtl && attraction.nameAr ? attraction.nameAr : attraction.name
              const attractionDesc =
                isRtl && attraction.descriptionAr ? attraction.descriptionAr : attraction.description
              const imageProps = responsiveImage(attraction.image, '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw')
              return (
                <Reveal key={attraction.name} delay={index * 80} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-primary/15">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        {...imageProps}
                        alt={attractionName}
                        loading="lazy"
                        decoding="async"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none'
                        }}
                        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className={`text-base text-ink ${displayFont}`}>{attractionName}</h3>
                      <p className={`mt-2 text-sm leading-relaxed text-ink/60 ${bodyFont}`}>{attractionDesc}</p>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Things to Do + Best Time */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <Reveal>
              <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{dd.thingsToDo}</h2>
            </Reveal>
            <ul className="mt-8 space-y-6">
              {destination.activities.map((activity, index) => {
                const activityTitle = isRtl && activity.titleAr ? activity.titleAr : activity.title
                const activityDesc =
                  isRtl && activity.descriptionAr ? activity.descriptionAr : activity.description
                const Icon = ACTIVITY_ICONS[index % ACTIVITY_ICONS.length]
                return (
                  <Reveal key={activity.title} delay={index * 60}>
                    <li className="flex gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bronze-gold/40 bg-white text-bronze-gold">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className={`text-base text-ink ${displayFont}`}>{activityTitle}</h3>
                        <p className={`mt-1 text-sm leading-relaxed text-ink/60 ${bodyFont}`}>{activityDesc}</p>
                      </div>
                    </li>
                  </Reveal>
                )
              })}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <Reveal>
              <div className="rounded-3xl border border-bronze-gold/25 bg-white p-7 shadow-sm sm:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bronze text-bronze-gold">
                  <Clock size={18} />
                </span>
                <h2 className={`mt-5 text-xl text-bronze ${displayFont}`}>{dd.bestTime}</h2>
                <p className={`mt-3 text-sm leading-relaxed text-ink/70 sm:text-base ${bodyFont}`}>
                  {bestTime}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-[#FBF9F3] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{dd.gallery}</h2>
          </Reveal>
          <Reveal delay={100} className="mt-8">
            <DestinationGallery images={galleryImages} title={name} bodyFont={bodyFont} />
          </Reveal>
        </div>
      </section>

      {/* Related Trips */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{dd.related}</h2>
          </Reveal>
          {fallbackTrips.length === 0 ? (
            <Reveal delay={100} className="mt-8">
              <p className={`rounded-3xl border border-ink/8 bg-white p-8 text-center text-sm text-ink/60 ${bodyFont}`}>
                {dd.relatedEmpty}
              </p>
            </Reveal>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {fallbackTrips.map((trip) => (
                <TripCard
                  key={trip.id}
                  trip={trip}
                  image={TRIP_IMAGES[trip.id] ?? trip.images?.[0]}
                  t={t}
                  displayFont={displayFont}
                  bodyFont={bodyFont}
                />
              ))}
            </div>
          )}
          <Reveal delay={150} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/trips"
              className="inline-flex items-center gap-2 rounded-md bg-bronze px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-primary-dark"
            >
              {dd.exploreTrips}
              <ArrowRight size={16} className="rtl:-scale-x-100" />
            </Link>
            {firstTrip && (
              <Link
                to={`/trips/${firstTrip.id}`}
                className="inline-flex items-center gap-2 rounded-md border border-bronze-gold px-7 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-bronze-gold/10"
              >
                {dd.bookTrip}
                <ArrowRight size={16} className="rtl:-scale-x-100" />
              </Link>
            )}
          </Reveal>
        </div>
      </section>
    </>
  )
}
