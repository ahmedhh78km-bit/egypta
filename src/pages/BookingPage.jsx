import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, CreditCard, MapPin, Smartphone, Wallet } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { getTripById } from '../utils/trips.js'
import { trips } from '../data/trips.js'
import { TRIP_IMAGES } from '../data/tripImages.js'
import { responsiveImage } from '../utils/images.js'
import { buildBooking, saveBooking, setLastResult, simulatePayment } from '../utils/booking.js'
import Reveal from '../components/common/Reveal.jsx'

const priceFormatter = {
  ar: new Intl.NumberFormat('ar-EG'),
  en: new Intl.NumberFormat('en-US'),
}

function formatPrice(price, language) {
  if (price == null) return null
  const formatted = priceFormatter[language].format(price)
  return language === 'ar' ? `${formatted} ج.م` : `EGP ${formatted}`
}

const METHOD_ICONS = { card: CreditCard, wallet: Wallet, arrival: MapPin }
const METHOD_KEYS = ['card', 'wallet', 'arrival']
const COUNTRIES = ['eg', 'sa', 'ae', 'kw', 'qa', 'bh', 'om', 'jo', 'lb', 'us', 'gb', 'ca', 'de', 'fr', 'other']

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+()\-.\s\d]{7,20}$/
const TODAY = new Date().toISOString().slice(0, 10)

export default function BookingPage() {
  const { t, language } = useLanguage()
  const bk = t.booking
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()

  const tripId = searchParams.get('trip')
  const trip = tripId ? getTripById(tripId) : null

  const [form, setForm] = useState({ name: '', phone: '', email: '', country: '', date: '', travelers: '2', payment: '' })
  const [errors, setErrors] = useState({})
  const [processing, setProcessing] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const today = TODAY
  const travelers = Math.max(1, parseInt(form.travelers, 10) || 1)
  const total = trip?.price != null ? trip.price * travelers : null

  const tripName = trip ? (isRtl && trip.titleAr ? trip.titleAr : trip.title) : ''
  const tripLocation = trip
    ? isRtl && trip.locationAr
      ? trip.locationAr
      : trip.location
    : ''
  const tripDuration = trip ? (isRtl && trip.durationAr ? trip.durationAr : trip.duration) : ''
  const tripImage = trip ? TRIP_IMAGES[trip.id] ?? trip.images?.[0] : null
  const tripImageProps = tripImage ? responsiveImage(tripImage, '400px') : null

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
    setSubmitError('')
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = bk.errors.required
    if (!PHONE_RE.test(form.phone.trim())) next.phone = bk.errors.phone
    if (!EMAIL_RE.test(form.email.trim())) next.email = bk.errors.email
    if (!form.country) next.country = bk.errors.required
    if (!form.date || form.date < today) next.date = bk.errors.date
    if (!Number.isFinite(travelers) || travelers < 1) next.travelers = bk.errors.travelers
    if (!METHOD_KEYS.includes(form.payment)) next.payment = bk.errors.payment
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (processing || !validate() || !trip) return

    setProcessing(true)
    setSubmitError('')

    // Simulated gateway delay — no real payment is ever processed.
    await new Promise((resolve) => setTimeout(resolve, 1200))

    const booking = buildBooking({
      trip,
      traveler: { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim(), country: form.country },
      travelDate: form.date,
      travelers,
      paymentMethod: form.payment,
      total,
    })

    const outcome = simulatePayment(form.payment, { email: form.email })
    if (outcome === 'failed') {
      booking.status = 'failed'
      setLastResult({ ...booking, tripTitle: tripName, tripTitleAr: trip.titleAr })
      setProcessing(false)
      navigate('/booking/success')
      return
    }

    saveBooking(booking)
    setLastResult({ ...booking, tripTitle: tripName, tripTitleAr: trip.titleAr })
    setProcessing(false)
    navigate('/booking/success')
  }

  const fieldClass = (hasError) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-bronze-gold ${
      hasError ? 'border-red-400' : 'border-ink/15'
    } ${bodyFont}`

  const errorText = (key) =>
    errors[key] ? (
      <p className={`mt-1.5 flex items-center gap-1 text-xs text-red-600 ${bodyFont}`} role="alert">
        <AlertCircle size={13} className="shrink-0" />
        {errors[key]}
      </p>
    ) : null

  // ---- States: invalid trip / no trip selected ----
  if (tripId && !trip) {
    return (
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto flex max-w-md flex-col items-center px-5 text-center sm:px-8">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-bronze-gold/30 bg-white">
            <AlertCircle size={24} className="text-bronze-gold" />
          </span>
          <h1 className={`mt-6 text-2xl text-ink ${displayFont}`}>{bk.invalidTripTitle}</h1>
          <p className={`mt-2 text-sm text-ink/60 ${bodyFont}`}>{bk.invalidTripMessage}</p>
          <Link
            to="/trips"
            className="mt-6 rounded-full bg-bronze px-6 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-primary-dark"
          >
            {bk.backToTrips}
          </Link>
        </div>
      </section>
    )
  }

  if (!trip) {
    return (
      <section className="bg-ivory py-20 sm:py-28">
        <div className="mx-auto flex max-w-lg flex-col items-center px-5 text-center sm:px-8">
          <h1 className={`text-2xl text-ink sm:text-3xl ${displayFont}`}>{bk.selectTripTitle}</h1>
          <p className={`mt-3 text-sm leading-relaxed text-ink/60 sm:text-base ${bodyFont}`}>
            {bk.selectTripMessage}
          </p>
          <select
            value=""
            onChange={(event) => {
              if (event.target.value) setSearchParams({ trip: event.target.value }, { replace: true })
            }}
            className={`mt-8 w-full max-w-sm rounded-full border border-ink/15 bg-white px-5 py-3 text-sm text-ink shadow-sm outline-none focus:border-bronze-gold ${bodyFont}`}
            aria-label={bk.selectTripTitle}
          >
            <option value="" disabled>
              {bk.selectTripTitle}
            </option>
            {trips.map((item) => (
              <option key={item.id} value={item.id}>
                {isRtl && item.titleAr ? item.titleAr : item.title}
              </option>
            ))}
          </select>
          <Link
            to="/trips"
            className="mt-5 text-sm font-semibold text-bronze-gold transition-colors hover:text-bronze"
          >
            {bk.browseTrips}
          </Link>
        </div>
      </section>
    )
  }

  // ---- Booking form ----
  return (
    <>
      {/* Compact header */}
      <section className="bg-bronze pb-10 pt-24 sm:pb-14 sm:pt-28">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h1 className={`text-2xl text-ivory sm:text-3xl ${displayFont}`}>{bk.title}</h1>
            <p className={`mt-2 text-sm text-ivory/70 sm:text-base ${bodyFont}`}>{bk.subtitle}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-10 sm:py-14">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-5 lg:gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-3">
            {/* Traveler info */}
            <Reveal>
              <h2 className={`text-lg text-bronze ${displayFont}`}>{bk.travelerInfo}</h2>
            </Reveal>
            <div className="mt-5 grid grid-cols-1 gap-5 rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-7">
              <div className="sm:col-span-2">
                <label htmlFor="bk-name" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                  {bk.fullName}
                </label>
                <input
                  id="bk-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  className={fieldClass(errors.name)}
                  autoComplete="name"
                />
                {errorText('name')}
              </div>
              <div>
                <label htmlFor="bk-phone" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                  {bk.phone}
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setField('phone', e.target.value)}
                  className={fieldClass(errors.phone)}
                  autoComplete="tel"
                  dir="ltr"
                />
                {errorText('phone')}
              </div>
              <div>
                <label htmlFor="bk-email" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                  {bk.email}
                </label>
                <input
                  id="bk-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  className={fieldClass(errors.email)}
                  autoComplete="email"
                  dir="ltr"
                />
                {errorText('email')}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="bk-country" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                  {bk.country}
                </label>
                <select
                  id="bk-country"
                  value={form.country}
                  onChange={(e) => setField('country', e.target.value)}
                  className={fieldClass(errors.country)}
                >
                  <option value="" disabled>
                    {bk.country}
                  </option>
                  {COUNTRIES.map((key) => (
                    <option key={key} value={key}>
                      {bk.countries[key]}
                    </option>
                  ))}
                </select>
                {errorText('country')}
              </div>
            </div>

            {/* Trip details */}
            <Reveal delay={80}>
              <h2 className={`mt-10 text-lg text-bronze ${displayFont}`}>{bk.tripInfo}</h2>
            </Reveal>
            <div className="mt-5 grid grid-cols-1 gap-5 rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:grid-cols-2 sm:p-7">
              <div>
                <label htmlFor="bk-date" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                  {bk.travelDate}
                </label>
                <input
                  id="bk-date"
                  type="date"
                  value={form.date}
                  min={today}
                  onChange={(e) => setField('date', e.target.value)}
                  className={fieldClass(errors.date)}
                />
                {errorText('date')}
              </div>
              <div>
                <label htmlFor="bk-travelers" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                  {bk.travelers}
                </label>
                <input
                  id="bk-travelers"
                  type="number"
                  min="1"
                  max="20"
                  value={form.travelers}
                  onChange={(e) => setField('travelers', e.target.value)}
                  className={fieldClass(errors.travelers)}
                />
                {errorText('travelers')}
              </div>
            </div>

            {/* Payment */}
            <Reveal delay={120}>
              <h2 className={`mt-10 text-lg text-bronze ${displayFont}`}>{bk.paymentTitle}</h2>
            </Reveal>
            <div className="mt-5 rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:p-7">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {METHOD_KEYS.map((key) => {
                  const Icon = METHOD_ICONS[key]
                  const method = bk.methods[key]
                  const selected = form.payment === key
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setField('payment', key)}
                      aria-pressed={selected}
                      className={`flex flex-col items-start gap-2 rounded-2xl border p-4 text-start transition-colors ${
                        selected
                          ? 'border-bronze bg-bronze-gold/10'
                          : 'border-ink/12 bg-white hover:border-bronze-gold/60'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon size={18} className="text-bronze-gold" />
                        <span className={`text-sm font-semibold text-ink ${bodyFont}`}>{method.name}</span>
                      </span>
                      <span className={`text-xs leading-relaxed text-ink/55 ${bodyFont}`}>{method.desc}</span>
                      {selected && (
                        <CheckCircle2 size={16} className="mt-1 text-bronze-gold" />
                      )}
                    </button>
                  )
                })}
              </div>
              {form.payment === 'card' && (
                <p className={`mt-4 flex items-start gap-2 rounded-xl bg-bronze/5 px-4 py-3 text-xs leading-relaxed text-ink/60 ${bodyFont}`}>
                  <Smartphone size={14} className="mt-0.5 shrink-0 text-bronze-gold" />
                  {bk.cardHint}
                </p>
              )}
              {errorText('payment')}
            </div>

            {/* Demo notice + submit */}
            <div className="mt-8 flex flex-col items-center gap-4">
              <p
                className={`flex items-center gap-2 rounded-full border border-bronze-gold/30 bg-white px-5 py-2.5 text-xs font-medium text-bronze ${bodyFont}`}
                role="note"
              >
                <AlertCircle size={14} className="shrink-0 text-bronze-gold" />
                {bk.demoNotice}
              </p>
              {submitError && (
                <p className={`text-sm text-red-600 ${bodyFont}`} role="alert">{submitError}</p>
              )}
              <button
                type="submit"
                disabled={processing}
                className="w-full max-w-md rounded-md bg-bronze-gold px-8 py-4 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:px-12"
              >
                {processing ? bk.processing : bk.submit}
              </button>
            </div>
          </form>

          {/* Summary */}
          <aside className="lg:col-span-2">
            <div className="lg:sticky lg:top-28">
              <Reveal delay={100}>
                <div className="overflow-hidden rounded-3xl border border-bronze-gold/25 bg-white shadow-lg">
                  <div className="bg-bronze px-6 py-5">
                    <h2 className={`text-lg text-ivory ${displayFont}`}>{bk.summary}</h2>
                  </div>
                  <div className="p-6">
                    <div className="flex gap-4">
                      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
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
                        <h3 className={`text-base leading-snug text-ink ${displayFont}`}>{tripName}</h3>
                        <p className={`mt-1 flex items-center gap-1.5 text-xs text-ink/55 ${bodyFont}`}>
                          <MapPin size={12} className="shrink-0 text-bronze-gold" />
                          {tripLocation}
                        </p>
                        <p className={`mt-0.5 text-xs text-ink/55 ${bodyFont}`}>{tripDuration}</p>
                      </div>
                    </div>

                    <dl className={`mt-6 space-y-3 border-t border-ink/8 pt-5 text-sm ${bodyFont}`}>
                      <div className="flex items-center justify-between">
                        <dt className="text-ink/55">{bk.travelDate}</dt>
                        <dd className="font-medium text-ink" dir="ltr">
                          {form.date || '—'}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-ink/55">{bk.travelers}</dt>
                        <dd className="font-medium text-ink">{travelers}</dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-ink/55">{bk.perPerson}</dt>
                        <dd className="font-medium text-ink">{formatPrice(trip.price, language) ?? '—'}</dd>
                      </div>
                      <div className="flex items-center justify-between border-t border-ink/8 pt-4">
                        <dt className="font-semibold text-ink">{bk.total}</dt>
                        <dd className="text-xl font-bold text-bronze">
                          {formatPrice(total, language) ?? '—'}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </Reveal>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
