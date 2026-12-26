import { Link } from 'react-router-dom'
import { ArrowUpLeft, MapPin } from 'lucide-react'
import { responsiveImage } from '../../utils/images.js'

export default function DestinationCard({ destination, t, displayFont, bodyFont }) {
  const isRtl = t.dir === 'rtl'
  const name = isRtl && destination.nameAr ? destination.nameAr : destination.name
  const description =
    isRtl && destination.descriptionAr ? destination.descriptionAr : destination.description
  const location = isRtl && destination.locationAr ? destination.locationAr : destination.location
  const categoryLabel = t.destinationsPage.filters.categories[destination.category] ?? destination.category
  const imageProps = responsiveImage(
    destination.cardImage,
    '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw'
  )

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
          alt={name}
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
        <h3 className={`text-xl text-ink ${displayFont}`}>{name}</h3>

        <p className={`mt-1.5 flex items-center gap-1.5 text-sm text-ink/60 ${bodyFont}`}>
          <MapPin size={14} className="shrink-0 text-bronze-gold" />
          {location}
        </p>

        <p className={`mt-3 line-clamp-2 text-sm leading-relaxed text-ink/70 ${bodyFont}`}>
          {description}
        </p>

        <div className={`mt-auto pt-5 ${bodyFont}`}>
          <Link
            to={`/destinations/${destination.id}`}
            className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-bronze-gold transition-colors hover:text-bronze"
          >
            {t.destinationsPage.viewDestination}
            <ArrowUpLeft
              size={16}
              className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:-translate-x-0.5 rtl:-scale-x-100"
            />
          </Link>
        </div>
      </div>
    </article>
  )
}
