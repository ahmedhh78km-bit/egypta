import { Link } from 'react-router-dom'
import { ArrowUpLeft, Clock, MapPin, Star } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { responsiveImage } from '../../utils/images.js'
import { getDestinationById } from '../../utils/destinations.js'

const priceFormatter = {
  ar: new Intl.NumberFormat('ar-EG'),
  en: new Intl.NumberFormat('en-US'),
}

function formatPrice(price, language) {
  if (price == null) return null
  const formatted = priceFormatter[language].format(price)
  return language === 'ar' ? `${formatted} ج.م` : `EGP ${formatted}`
}

export default function TripCard({ trip, image, t, displayFont, bodyFont }) {
  const { language } = useLanguage()
  const destination = getDestinationById(trip.destination)
  const imageProps = responsiveImage(image, '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw')
  const price = formatPrice(trip.price, language)
  const isRtl = language === 'ar'

  const title = isRtl && trip.titleAr ? trip.titleAr : trip.title
  const description = isRtl && trip.descriptionAr ? trip.descriptionAr : trip.description
  const location = isRtl && trip.locationAr ? trip.locationAr : trip.location
  const duration = isRtl && trip.durationAr ? trip.durationAr : trip.duration
  const destinationName = destination ? (isRtl && destination.nameAr ? destination.nameAr : destination.name) : ''
  const categoryLabel = t.tripsPage.filters.categories[trip.category] ?? trip.category

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-primary/15">
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* Elegant placeholder — visible only while the photo is missing/loading */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary-dark/90 via-bronze to-primary-dark/80"
        >
          <MapPin size={40} strokeWidth={1} className="text-bronze-gold/30" />
        </div>
        <img
          {...imageProps}
          alt={title}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
          className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute start-4 top-4 rounded-full bg-bronze/85 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze-gold backdrop-blur-sm">
          {categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className={`text-xl text-ink ${displayFont}`}>{title}</h3>

        <p className={`mt-1.5 flex items-center gap-1.5 text-sm text-ink/60 ${bodyFont}`}>
          <MapPin size={14} className="shrink-0 text-bronze-gold" />
          {location}
          {destinationName ? ` · ${destinationName}` : ''}
        </p>

        <p className={`mt-3 line-clamp-2 text-sm leading-relaxed text-ink/70 ${bodyFont}`}>
          {description}
        </p>

        <div className={`mt-4 flex items-center gap-4 text-xs text-ink/60 ${bodyFont}`}>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} className="text-bronze-gold" />
            {duration}
          </span>
          {trip.rating != null && (
            <span className="inline-flex items-center gap-1.5">
              <Star size={14} className="fill-bronze-gold text-bronze-gold" />
              {trip.rating}/5
            </span>
          )}
        </div>

        <div className={`mt-auto flex items-center justify-between border-t border-ink/8 pt-5 ${bodyFont}`}>
          <div>
            {price ? (
              <p className="text-lg font-semibold text-ink">{price}</p>
            ) : (
              <p className="text-sm text-ink/60">
                {isRtl ? 'تواصل لمعرفة السعر' : 'Contact for price'}
              </p>
            )}
          </div>
          <Link
            to={`/trips/${trip.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-bronze-gold transition-colors hover:text-bronze"
          >
            {t.trips.viewDetails}
            <ArrowUpLeft size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </article>
  )
}
