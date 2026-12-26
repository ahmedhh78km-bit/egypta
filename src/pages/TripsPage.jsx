import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Search, SlidersHorizontal, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { filterTrips, getTripCategories } from '../utils/trips.js'
import { responsiveImage } from '../utils/images.js'
import Reveal from '../components/common/Reveal.jsx'
import TripCard from '../components/trips/TripCard.jsx'
import { TRIP_IMAGES } from '../data/tripImages.js'

const SORTS = ['recommended', 'priceAsc', 'priceDesc', 'rating']
const CATEGORY_ORDER = ['History', 'Culture', 'Beach', 'Nature', 'Adventure', 'Cruise']

function sortTrips(trips, sort) {
  const copy = [...trips]
  switch (sort) {
    case 'priceAsc':
      return copy.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity))
    case 'priceDesc':
      return copy.sort((a, b) => (b.price ?? -Infinity) - (a.price ?? -Infinity))
    case 'rating':
      return copy.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1))
    default:
      return copy
  }
}

export default function TripsPage() {
  const { t, language } = useLanguage()
  const tp = t.tripsPage
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? ''
  const sort = SORTS.includes(searchParams.get('sort')) ? searchParams.get('sort') : 'recommended'

  const categories = useMemo(() => {
    const available = getTripCategories()
    const ordered = CATEGORY_ORDER.filter((c) => available.includes(c))
    return [...ordered, ...available.filter((c) => !CATEGORY_ORDER.includes(c))]
  }, [])

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  const clearFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  const hasActiveFilters = Boolean(search || category || sort !== 'recommended')

  const results = useMemo(() => {
    const filtered = filterTrips({ search, category })
    return sortTrips(filtered, sort)
  }, [search, category, sort])

  const heroImage = responsiveImage('/images/trips/trips-hero.jpg', '100vw')
  const experienceImage = responsiveImage('/images/welcome-egypt/welcome-egypt.jpg', '(min-width: 1024px) 50vw, 100vw')

  return (
    <>
      {/* Section 01 — Trips Hero */}
      <section className="relative flex min-h-[440px] items-end overflow-hidden bg-primary-dark sm:min-h-[540px]">
        <img
          {...heroImage}
          alt=""
          fetchPriority="high"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/50 to-primary-dark/30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
          <Reveal>
            <p className={`text-xs font-semibold uppercase tracking-[0.4em] text-bronze-gold ${bodyFont}`}>
              {tp.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h1 className={`max-w-3xl text-3xl leading-snug text-ivory sm:text-4xl lg:text-5xl ${displayFont}`}>
              {tp.hero.heading}
            </h1>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <p className={`max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg ${bodyFont}`}>
              {tp.hero.description}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 02 — Search & Filters */}
      <section className="border-b border-ink/8 bg-ivory py-8 sm:py-10">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-5">
            {/* Search + sort row */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ink/40"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => updateParam('q', event.target.value)}
                  placeholder={tp.filters.searchPlaceholder}
                  aria-label={tp.filters.searchLabel}
                  className={`w-full rounded-full border border-ink/15 bg-white py-3 ps-11 pe-11 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-ink/40 focus:border-bronze-gold ${bodyFont}`}
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => updateParam('q', '')}
                    aria-label={tp.filters.clearSearch}
                    className="absolute end-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 text-sm text-ink/70">
                  <SlidersHorizontal size={15} className="text-bronze-gold" />
                  <span className={bodyFont}>{tp.filters.sortLabel}</span>
                </label>
                <select
                  value={sort}
                  onChange={(event) => updateParam('sort', event.target.value === 'recommended' ? '' : event.target.value)}
                  aria-label={tp.filters.sortLabel}
                  className={`rounded-full border border-ink/15 bg-white px-4 py-2.5 text-sm text-ink shadow-sm outline-none transition-colors focus:border-bronze-gold ${bodyFont}`}
                >
                  {SORTS.map((key) => (
                    <option key={key} value={key}>
                      {tp.filters.sorts[key]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Category chips */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={tp.filters.categoryLabel}>
              <button
                type="button"
                onClick={() => updateParam('category', '')}
                aria-pressed={!category}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  !category
                    ? 'border-bronze bg-bronze text-ivory'
                    : 'border-ink/15 bg-white text-ink/70 hover:border-bronze-gold hover:text-bronze'
                } ${bodyFont}`}
              >
                {tp.filters.allLabel}
              </button>
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => updateParam('category', item)}
                  aria-pressed={category === item}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                    category === item
                      ? 'border-bronze bg-bronze text-ivory'
                      : 'border-ink/15 bg-white text-ink/70 hover:border-bronze-gold hover:text-bronze'
                  } ${bodyFont}`}
                >
                  {tp.filters.categories[item] ?? item}
                </button>
              ))}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className={`ms-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-bronze-gold transition-colors hover:text-bronze ${bodyFont}`}
                >
                  <X size={14} />
                  {tp.filters.reset}
                </button>
              )}
            </div>

            <p className={`text-sm text-ink/50 ${bodyFont}`} aria-live="polite">
              {tp.filters.results.replace('{count}', results.length)}
            </p>
          </div>
        </div>
      </section>

      {/* Section 03 — Trips Collection */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          {results.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-bronze-gold/30 bg-white">
                <Search size={24} className="text-bronze-gold" />
              </span>
              <h2 className={`mt-6 text-2xl text-ink ${displayFont}`}>{tp.filters.emptyTitle}</h2>
              <p className={`mt-2 text-sm leading-relaxed text-ink/60 ${bodyFont}`}>
                {tp.filters.emptyMessage}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-full bg-bronze px-6 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-primary-dark"
              >
                {tp.filters.reset}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {results.map((trip) => (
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
        </div>
      </section>

      {/* Section 04 — Featured Travel Experience */}
      <section className="bg-[#FBF9F3] py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <img
                {...experienceImage}
                alt={tp.experience.heading}
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.style.display = 'none'
                }}
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -end-5 -z-10 h-full w-full rounded-3xl border border-bronze-gold/30"
            />
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
                {tp.experience.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={100} className="mt-4">
              <h2 className={`text-3xl leading-snug text-bronze sm:text-4xl ${displayFont}`}>
                {tp.experience.heading}
              </h2>
            </Reveal>
            <Reveal delay={200} className="mt-4">
              <p className={`text-base leading-relaxed text-bronze/70 sm:text-lg ${bodyFont}`}>
                {tp.experience.description}
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-7">
              <Link
                to="/destinations"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-bronze-gold transition-colors hover:text-bronze"
              >
                {tp.finalCta.button}
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 05 — Final CTA */}
      <section className="bg-bronze py-14 sm:py-16">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-ivory sm:text-3xl ${displayFont}`}>
              {tp.finalCta.heading}
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-3">
            <p className={`text-base text-ivory/70 ${bodyFont}`}>{tp.finalCta.description}</p>
          </Reveal>
          <Reveal delay={200} className="mt-7">
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 rounded-md bg-bronze-gold px-7 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
            >
              {tp.finalCta.button}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
