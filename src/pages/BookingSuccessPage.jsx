import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Clock, MapPin, Users } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { getBookings, getLastResult } from '../utils/booking.js'
import { responsiveImage } from '../utils/images.js'
import { TRIP_IMAGES } from '../data/tripImages.js'
import { getTripById } from '../utils/trips.js'
import Reveal from '../components/common/Reveal.jsx'

const priceFormatter = {
  ar: new Intl.NumberFormat('ar-EG'),
  en: new Intl.NumberFormat('en-US'),
}

function formatPrice(price, language) {
  if (price == null) return '—'
  const formatted = priceFormatter[language].format(price)
  return language === 'ar' ? `${formatted} ج.م` : `EGP ${formatted}`
}

const METHOD_LABEL = { card: 'methods.card.name', wallet: 'methods.wallet.name', arrival: 'methods.arrival.name' }

export default function BookingSuccessPage() {
  const { t, language } = useLanguage()
  const bk = t.booking
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const result = useMemo(() => {
    const last = getLastResult()
    if (!last) return null
    if (last.status === 'failed') return last
    // Success/pending must correspond to a booking actually persisted.
    const saved = getBookings().some((booking) => booking.reference === last.reference)
    return saved ? last : null
  }, [])

  // ---- Graceful empty state ----
  if (!result) {
    return (
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto flex max-w-md flex-col items-center px-5 text-center sm:px-8">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-bronze-gold/30 bg-white">
            <Clock size={24} className="text-bronze-gold" />
          </span>
          <h1 className={`mt-6 text-2xl text-ink ${displayFont}`}>{bk.noBooking}</h1>
          <Link
            to="/trips"
            className="mt-6 rounded-full bg-bronze px-6 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-primary-dark"
          >
            {bk.browseTrips}
          </Link>
        </div>
      </section>
    )
  }

  const trip = getTripById(result.tripId)
  const tripName = isRtl && (result.tripNameAr || trip?.titleAr) ? result.tripNameAr || trip.titleAr : result.tripName || trip?.title
  const methodName = bk[METHOD_LABEL[result.paymentMethod]]?.name ?? result.paymentMethod
  const isFailed = result.status === 'failed'
  const isPending = result.status === 'pending'
  const tripImage = trip ? TRIP_IMAGES[trip.id] ?? trip.images?.[0] : null
  const tripImageProps = tripImage ? responsiveImage(tripImage, '200px') : null

  return (
    <section className="bg-ivory py-14 sm:py-20">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        {/* Status banner */}
        <Reveal>
          <div
            className={`flex flex-col items-center rounded-3xl px-6 py-10 text-center sm:px-10 ${
              isFailed ? 'bg-white' : 'bg-bronze'
            }`}
          >
            <span
              className={`flex h-16 w-16 items-center justify-center rounded-full ${
                isFailed ? 'border border-red-200 bg-red-50' : 'bg-bronze-gold/20'
              }`}
            >
              {isFailed ? (
                <AlertCircle size={28} className="text-red-500" />
              ) : isPending ? (
                <Clock size={28} className="text-bronze-gold" />
              ) : (
                <CheckCircle2 size={28} className="text-bronze-gold" />
              )}
            </span>
            <h1 className={`mt-5 text-2xl sm:text-3xl ${isFailed ? 'text-ink' : 'text-ivory'} ${displayFont}`}>
              {isFailed ? bk.failedTitle : isPending ? bk.pendingTitle : bk.successTitle}
            </h1>
            {!isFailed && (
              <p className={`mt-3 max-w-md text-sm leading-relaxed text-ivory/75 ${bodyFont}`}>
                {bk.demoNote}
              </p>
            )}
            {isFailed && (
              <p className={`mt-3 max-w-md text-sm leading-relaxed text-ink/60 ${bodyFont}`}>
                {bk.failedMessage}
              </p>
            )}
          </div>
        </Reveal>

        {/* Booking details card */}
        {!isFailed && (
          <Reveal delay={100}>
            <div className="mt-8 overflow-hidden rounded-3xl border border-ink/8 bg-white shadow-sm">
              <div className="flex items-center gap-4 border-b border-ink/8 p-6">
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/90 via-bronze to-primary-dark/80" />
                  {tripImage && (
                    <img
                      {...tripImageProps}
                      alt={tripName}
                      loading="lazy"
                      decoding="async"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                      }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0">
                  <h2 className={`text-lg text-ink ${displayFont}`}>{tripName}</h2>
                  {trip?.location && (
                    <p className={`mt-1 flex items-center gap-1.5 text-xs text-ink/55 ${bodyFont}`}>
                      <MapPin size={12} className="shrink-0 text-bronze-gold" />
                      {isRtl && trip.locationAr ? trip.locationAr : trip.location}
                    </p>
                  )}
                </div>
              </div>

              <dl className={`grid grid-cols-2 gap-x-6 gap-y-5 p-6 text-sm sm:grid-cols-3 ${bodyFont}`}>
                <div>
                  <dt className="text-ink/50">{bk.reference}</dt>
                  <dd className="mt-1 font-mono font-semibold text-bronze" dir="ltr">{result.reference}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">{bk.fullName}</dt>
                  <dd className="mt-1 font-medium text-ink">{result.travelerName}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">{bk.dateLabel}</dt>
                  <dd className="mt-1 font-medium text-ink" dir="ltr">{result.travelDate}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">{bk.travelers}</dt>
                  <dd className="mt-1 flex items-center gap-1.5 font-medium text-ink">
                    <Users size={14} className="text-bronze-gold" />
                    {result.travelers}
                  </dd>
                </div>
                <div>
                  <dt className="text-ink/50">{bk.methodLabel}</dt>
                  <dd className="mt-1 font-medium text-ink">{methodName}</dd>
                </div>
                <div>
                  <dt className="text-ink/50">{bk.total}</dt>
                  <dd className="mt-1 text-base font-bold text-bronze">
                    {formatPrice(result.total, language)}
                  </dd>
                </div>
              </dl>

              <div className="border-t border-ink/8 bg-bronze/5 px-6 py-4">
                <p className={`flex items-start gap-2 text-xs leading-relaxed text-ink/55 ${bodyFont}`}>
                  <AlertCircle size={14} className="mt-0.5 shrink-0 text-bronze-gold" />
                  {bk.demoNote}
                </p>
                {!isPending && (
                  <p className={`mt-2 text-xs font-semibold uppercase tracking-wider text-bronze ${bodyFont}`}>
                    {bk.statusConfirmed}
                  </p>
                )}
                {isPending && (
                  <p className={`mt-2 text-xs font-semibold uppercase tracking-wider text-bronze ${bodyFont}`}>
                    {bk.statusPending}
                  </p>
                )}
              </div>
            </div>
          </Reveal>
        )}

        {/* Actions */}
        <Reveal delay={isFailed ? 100 : 200}>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            {isFailed ? (
              <>
                <Link
                  to={`/booking?trip=${result.tripId}`}
                  className="rounded-md bg-bronze-gold px-8 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
                >
                  {bk.retry}
                </Link>
                <Link
                  to={result.tripId ? `/trips/${result.tripId}` : '/trips'}
                  className="rounded-md border border-bronze-gold/40 px-8 py-3.5 text-sm font-semibold text-bronze-gold transition-colors hover:bg-bronze-gold/10"
                >
                  {bk.backToTrip}
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/"
                  className="rounded-md bg-bronze-gold px-8 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
                >
                  {bk.returnHome}
                </Link>
                <Link
                  to="/trips"
                  className="rounded-md border border-bronze-gold/40 px-8 py-3.5 text-sm font-semibold text-bronze-gold transition-colors hover:bg-bronze-gold/10"
                >
                  {bk.moreTrips}
                </Link>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
