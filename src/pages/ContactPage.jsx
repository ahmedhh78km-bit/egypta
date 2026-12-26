import { useState } from 'react'
import { CheckCircle2, Mail, MessageCircle, Phone } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { responsiveImage } from '../utils/images.js'
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../components/common/WhatsAppFloat.jsx'
import Reveal from '../components/common/Reveal.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+()\-.\s\d]{7,20}$/
const SUBJECTS = ['general', 'booking', 'suggestion', 'other']

export default function ContactPage() {
  const { t, language } = useLanguage()
  const ct = t.contact
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [botcheck, setBotcheck] = useState('')
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const heroImage = responsiveImage('/images/hero/hero-aswan.jpg', '100vw')

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = ct.form.errors.required
    if (!EMAIL_RE.test(form.email.trim())) next.email = ct.form.errors.email
    if (form.phone.trim() && !PHONE_RE.test(form.phone.trim())) next.phone = ct.form.errors.phone
    if (!form.subject) next.subject = ct.form.errors.required
    if (!form.message.trim()) next.message = ct.form.errors.required
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending || !validate()) return

    // Honeypot: silently accept bot submissions without calling the API.
    if (botcheck) {
      setSent(true)
      return
    }

    setSending(true)
    setSubmitError('')

    try {
      const payload = new FormData()
      payload.append('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ?? '')
      payload.append('name', form.name.trim())
      payload.append('email', form.email.trim())
      if (form.phone.trim()) payload.append('phone', form.phone.trim())
      payload.append('subject', ct.form.subjects[form.subject] ?? form.subject)
      payload.append('message', form.message.trim())
      payload.append('from_name', 'EGYPTA Website')

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      })
      const data = await response.json().catch(() => null)

      if (!response.ok || !data?.success) {
        throw new Error('web3forms rejected submission')
      }

      setSent(true)
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch {
      setSubmitError(ct.form.submitError)
    } finally {
      setSending(false)
    }
  }

  const fieldClass = (hasError) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-bronze-gold ${
      hasError ? 'border-red-400' : 'border-ink/15'
    } ${bodyFont}`

  const errorText = (key) =>
    errors[key] ? (
      <p className={`mt-1.5 flex items-center gap-1 text-xs text-red-600 ${bodyFont}`} role="alert">
        {errors[key]}
      </p>
    ) : null

  const contactCards = [
    {
      icon: Phone,
      label: ct.info.phone,
      value: WHATSAPP_DISPLAY,
      href: `tel:${WHATSAPP_DISPLAY}`,
      external: false,
    },
    {
      icon: MessageCircle,
      label: ct.info.whatsapp,
      value: WHATSAPP_DISPLAY,
      href: WHATSAPP_URL,
      external: true,
      note: ct.info.whatsappNote,
    },
    {
      icon: Mail,
      label: ct.info.email,
      value: CONTACT_EMAIL,
      href: `mailto:${CONTACT_EMAIL}`,
      external: false,
    },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[420px] items-end overflow-hidden bg-primary-dark sm:min-h-[480px]">
        <img
          {...heroImage}
          alt={ct.hero.heading}
          fetchPriority="high"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/50 to-primary-dark/30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 sm:pb-16">
          <Reveal>
            <p className={`text-xs font-semibold uppercase tracking-[0.4em] text-bronze-gold ${bodyFont}`}>
              {ct.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h1 className={`max-w-3xl text-3xl leading-snug text-ivory sm:text-4xl ${displayFont}`}>
              {ct.hero.heading}
            </h1>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <p className={`max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg ${bodyFont}`}>
              {ct.hero.description}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="bg-ivory py-12 sm:py-16">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{ct.info.title}</h2>
            <p className={`mt-2 text-sm text-ink/60 sm:text-base ${bodyFont}`}>{ct.info.subtitle}</p>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {contactCards.map((card, index) => {
              const Icon = card.icon
              const inner = (
                <>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-bronze text-bronze-gold">
                    <Icon size={20} />
                  </span>
                  <span className={`mt-4 block text-xs font-semibold uppercase tracking-[0.15em] text-ink/50 ${bodyFont}`}>
                    {card.label}
                  </span>
                  <span className={`mt-1.5 block break-all text-base font-semibold text-ink ${displayFont}`} dir="ltr">
                    {card.value}
                  </span>
                  {card.note && (
                    <span className={`mt-1.5 block text-xs text-ink/50 ${bodyFont}`}>{card.note}</span>
                  )}
                </>
              )
              const cls =
                'flex flex-col rounded-3xl border border-ink/8 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:shadow-primary/15 sm:p-7'
              return (
                <Reveal key={card.label} delay={index * 80} className="h-full">
                  {card.external ? (
                    <a href={card.href} target="_blank" rel="noopener noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <a href={card.href} className={cls}>
                      {inner}
                    </a>
                  )}
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="bg-[#FBF9F3] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{ct.form.title}</h2>
            <p className={`mt-2 text-sm text-ink/60 sm:text-base ${bodyFont}`}>{ct.form.subtitle}</p>
          </Reveal>

          {sent ? (
            <Reveal delay={100}>
              <div className="mt-8 rounded-3xl border border-bronze-gold/30 bg-white p-8 text-center shadow-sm sm:p-10">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-bronze text-bronze-gold">
                  <CheckCircle2 size={26} />
                </span>
                <h3 className={`mt-5 text-xl text-ink ${displayFont}`}>{ct.form.successTitle}</h3>
                <p className={`mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink/65 sm:text-base ${bodyFont}`}>
                  {ct.form.successMessage.replace('{name}', form.name.trim())}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-bronze-gold px-6 py-3 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
                  >
                    {ct.whatsappCta.button}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false)
                      setSubmitError('')
                      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
                    }}
                    className="rounded-md border border-bronze-gold/40 px-6 py-3 text-sm font-semibold text-bronze-gold transition-colors hover:bg-bronze-gold/10"
                  >
                    {ct.form.submit}
                  </button>
                </div>
              </div>
            </Reveal>
          ) : (
            <Reveal delay={100}>
              <form onSubmit={handleSubmit} noValidate className="mt-8 rounded-3xl border border-ink/8 bg-white p-6 shadow-sm sm:p-8">
                {/* Honeypot — hidden from users, bots fill it */}
                <input
                  type="text"
                  name="botcheck"
                  value={botcheck}
                  onChange={(e) => setBotcheck(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="ct-name" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                      {ct.form.name}
                    </label>
                    <input
                      id="ct-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setField('name', e.target.value)}
                      className={fieldClass(errors.name)}
                      autoComplete="name"
                    />
                    {errorText('name')}
                  </div>
                  <div>
                    <label htmlFor="ct-email" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                      {ct.form.email}
                    </label>
                    <input
                      id="ct-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setField('email', e.target.value)}
                      className={fieldClass(errors.email)}
                      autoComplete="email"
                      dir="ltr"
                    />
                    {errorText('email')}
                  </div>
                  <div>
                    <label htmlFor="ct-phone" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                      {ct.form.phone}
                    </label>
                    <input
                      id="ct-phone"
                      name="phone"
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
                    <label htmlFor="ct-subject" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                      {ct.form.subject}
                    </label>
                    <select
                      id="ct-subject"
                      name="subject"
                      value={form.subject}
                      onChange={(e) => setField('subject', e.target.value)}
                      className={fieldClass(errors.subject)}
                    >
                      <option value="" disabled>
                        {ct.form.subject}
                      </option>
                      {SUBJECTS.map((key) => (
                        <option key={key} value={key}>
                          {ct.form.subjects[key]}
                        </option>
                      ))}
                    </select>
                    {errorText('subject')}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="ct-message" className={`mb-1.5 block text-sm font-medium text-ink/80 ${bodyFont}`}>
                      {ct.form.message}
                    </label>
                    <textarea
                      id="ct-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setField('message', e.target.value)}
                      className={`${fieldClass(errors.message)} resize-y`}
                    />
                    {errorText('message')}
                  </div>
                </div>
                {submitError && (
                  <p className={`mt-5 text-center text-sm text-red-600 ${bodyFont}`} role="alert">
                    {submitError}
                  </p>
                )}
                <div className="mt-7 flex justify-center">
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full rounded-md bg-bronze-gold px-10 py-4 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {sending ? ct.form.sending : ct.form.submit}
                  </button>
                </div>
              </form>
            </Reveal>
          )}
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="bg-bronze py-14 sm:py-16">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-ivory sm:text-3xl ${displayFont}`}>{ct.whatsappCta.heading}</h2>
          </Reveal>
          <Reveal delay={100} className="mt-3">
            <p className={`text-base text-ivory/70 ${bodyFont}`}>{ct.whatsappCta.description}</p>
          </Reveal>
          <Reveal delay={200} className="mt-7">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#1fb857]"
            >
              <MessageCircle size={18} />
              {ct.whatsappCta.button}
            </a>
          </Reveal>
          <Reveal delay={250} className="mt-6">
            <p className={`text-sm text-ivory/60 ${bodyFont}`} dir="ltr">{WHATSAPP_DISPLAY}</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
