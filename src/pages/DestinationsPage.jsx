import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowDown, ArrowUpLeft, Search, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { destinations, DESTINATION_CATEGORIES } from '../data/destinations.js'
import { responsiveImage } from '../utils/images.js'
import Reveal from '../components/common/Reveal.jsx'
import DestinationCard from '../components/destinations/DestinationCard.jsx'

const FEATURED_ID = 'luxor'
const HIDDEN_DESTINATION_IDS = new Set(['sharm-el-sheikh'])
const visibleDestinations = destinations.filter((d) => !HIDDEN_DESTINATION_IDS.has(d.id))

export default function DestinationsPage() {
  const { t, language } = useLanguage()
  const dp = t.destinationsPage
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? ''

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: true })
  }

  const clearFilters = () => setSearchParams(new URLSearchParams(), { replace: true })
  const hasActiveFilters = Boolean(search || category)

  const results = useMemo(() => {
    const query = search.trim().toLowerCase()
    return visibleDestinations.filter((destination) => {
      if (category && destination.category !== category) return false
      if (!query) return true
      const haystack = [
        destination.name,
        destination.nameAr,
        destination.location,
        destination.locationAr,
        destination.description,
        destination.descriptionAr,
        destination.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return haystack.includes(query)
    })
  }, [search, category])

  const featured = visibleDestinations.find((d) => d.id === FEATURED_ID) ?? visibleDestinations[0]
  const featuredName = isRtl && featured.nameAr ? featured.nameAr : featured.name
  const featuredDescription =
    isRtl && featured.descriptionAr ? featured.descriptionAr : featured.description

  const heroImage = responsiveImage('/images/trips/grand-egyptian-museum.jpg', '100vw')
  const featuredImage = responsiveImage(featured.heroImage, '(min-width: 1024px) 60vw, 100vw')

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[440px] items-end overflow-hidden bg-primary-dark sm:min-h-[540px]">
        <img
          {...heroImage}
          alt=""
          fetchPriority="high"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
          className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/50 to-primary-dark/30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
          <Reveal>
            <p className={`text-xs font-semibold uppercase tracking-[0.4em] text-bronze-gold ${bodyFont}`}>
              {dp.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h1 className={`max-w-3xl text-3xl leading-snug text-ivory sm:text-4xl lg:text-5xl ${displayFont}`}>
              {dp.hero.heading}
            </h1>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <p className={`max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg ${bodyFont}`}>
              {dp.hero.description}
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-8">
            <a
              href="#destinations-collection"
              className="inline-flex items-center gap-2 rounded-md bg-bronze-gold px-7 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
            >
              {dp.hero.cta}
              <ArrowDown size={16} className="rtl:rotate-180" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="border-b border-ink/8 bg-ivory py-8 sm:py-10">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-5">
            <div className="relative">
              <Search
                size={18}
                className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-ink/40"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => updateParam('q', event.target.value)}
                placeholder={dp.filters.searchPlaceholder}
                aria-label={dp.filters.searchLabel}
                className={`w-full rounded-full border border-ink/15 bg-white py-3 ps-11 pe-11 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-ink/40 focus:border-bronze-gold ${bodyFont}`}
              />
              {search && (
                <button
                  type="button"
                  onClick={() => updateParam('q', '')}
                  aria-label={dp.filters.clearSearch}
                  className="absolute end-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink/50 transition-colors hover:bg-ink/5 hover:text-ink"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={dp.filters.categoryLabel}>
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
                {dp.filters.allLabel}
              </button>
              {DESTINATION_CATEGORIES.map((item) => (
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
                  {dp.filters.categories[item] ?? item}
                </button>
              ))}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className={`ms-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-bronze-gold transition-colors hover:text-bronze ${bodyFont}`}
                >
                  <X size={14} />
                  {dp.filters.reset}
                </button>
              )}
            </div>

            <p className={`text-sm text-ink/50 ${bodyFont}`} aria-live="polite">
              {dp.filters.results.replace('{count}', results.length)}
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section id="destinations-collection" className="scroll-mt-24 bg-ivory py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          {results.length === 0 ? (
            <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-bronze-gold/30 bg-white">
                <Search size={24} className="text-bronze-gold" />
              </span>
              <h2 className={`mt-6 text-2xl text-ink ${displayFont}`}>{dp.filters.emptyTitle}</h2>
              <p className={`mt-2 text-sm leading-relaxed text-ink/60 ${bodyFont}`}>
                {dp.filters.emptyMessage}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-full bg-bronze px-6 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-primary-dark"
              >
                {dp.filters.reset}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {results.map((destination) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  t={t}
                  displayFont={displayFont}
                  bodyFont={bodyFont}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Destination */}
      <section className="bg-[#FBF9F3] py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <img
                {...featuredImage}
                alt={featuredName}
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
                {dp.featured.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={100} className="mt-4">
              <h2 className={`text-3xl leading-snug text-bronze sm:text-4xl ${displayFont}`}>
                {featuredName}
              </h2>
            </Reveal>
            <Reveal delay={200} className="mt-4">
              <p className={`text-base leading-relaxed text-bronze/70 sm:text-lg ${bodyFont}`}>
                {featuredDescription}
              </p>
            </Reveal>
            <Reveal delay={300} className="mt-7">
              <Link
                to={`/destinations/${featured.id}`}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-bronze-gold transition-colors hover:text-bronze"
              >
                {dp.featured.cta}
                <ArrowUpLeft
                  size={16}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5 rtl:-scale-x-100"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-bronze py-14 sm:py-16">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-ivory sm:text-3xl ${displayFont}`}>
              {dp.finalCta.heading}
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-3">
            <p className={`text-base text-ivory/70 ${bodyFont}`}>{dp.finalCta.description}</p>
          </Reveal>
          <Reveal delay={200} className="mt-7">
            <Link
              to="/trips"
              className="inline-flex items-center gap-2 rounded-md bg-bronze-gold px-7 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
            >
              {dp.finalCta.button}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
