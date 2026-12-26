import { Link } from 'react-router-dom'
import { Compass, FileText, Map, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext.jsx'
import { responsiveImage } from '../utils/images.js'
import Reveal from '../components/common/Reveal.jsx'

const WHY_ICONS = [Compass, Map, FileText, Sparkles]

export default function AboutPage() {
  const { t, language } = useLanguage()
  const ab = t.about
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const heroImage = responsiveImage('/images/welcome-egypt/welcome-egypt.jpg', '100vw')

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[440px] items-end overflow-hidden bg-primary-dark sm:min-h-[540px]">
        <img
          {...heroImage}
          alt={ab.hero.heading}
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
              {ab.hero.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h1 className={`max-w-3xl text-3xl leading-snug text-ivory sm:text-4xl lg:text-5xl ${displayFont}`}>
              {ab.hero.heading}
            </h1>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <p className={`max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg ${bodyFont}`}>
              {ab.hero.description}
            </p>
          </Reveal>
          <Reveal delay={300} className="mt-8">
            <Link
              to="/trips"
              className="inline-flex items-center gap-2 rounded-md bg-bronze-gold px-7 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
            >
              {ab.hero.cta}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto w-full max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
              {ab.story.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{ab.story.heading}</h2>
          </Reveal>
          <div className="mt-6 space-y-5">
            {ab.story.paragraphs.map((paragraph, index) => (
              <Reveal key={index} delay={index * 80}>
                <p className={`text-base leading-relaxed text-ink/75 sm:text-lg ${bodyFont}`}>{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#FBF9F3] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
              {ab.missionVision.eyebrow}
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-bronze-gold/25 bg-white p-7 shadow-sm sm:p-8">
                <h3 className={`text-xl text-bronze ${displayFont}`}>{ab.missionVision.missionTitle}</h3>
                <p className={`mt-3 text-sm leading-relaxed text-ink/70 sm:text-base ${bodyFont}`}>
                  {ab.missionVision.mission}
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="h-full rounded-3xl bg-bronze p-7 text-ivory shadow-sm sm:p-8">
                <h3 className={`text-xl ${displayFont}`}>{ab.missionVision.visionTitle}</h3>
                <p className={`mt-3 text-sm leading-relaxed text-ivory/80 sm:text-base ${bodyFont}`}>
                  {ab.missionVision.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose EGYPTA */}
      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
              {ab.why.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h2 className={`text-2xl text-bronze sm:text-3xl ${displayFont}`}>{ab.why.heading}</h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ab.why.items.map((item, index) => {
              const Icon = WHY_ICONS[index % WHY_ICONS.length]
              return (
                <Reveal key={item.title} delay={index * 80} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-ink/8 bg-white p-6 shadow-sm transition-shadow duration-500 hover:shadow-xl hover:shadow-primary/15 sm:p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bronze text-bronze-gold">
                      <Icon size={18} />
                    </span>
                    <h3 className={`mt-5 text-base text-ink ${displayFont}`}>{item.title}</h3>
                    <p className={`mt-2 text-sm leading-relaxed text-ink/60 ${bodyFont}`}>{item.description}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Explore CTA */}
      <section className="bg-bronze py-14 sm:py-16">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-5 text-center sm:px-8">
          <Reveal>
            <h2 className={`text-2xl text-ivory sm:text-3xl ${displayFont}`}>{ab.cta.heading}</h2>
          </Reveal>
          <Reveal delay={100} className="mt-3">
            <p className={`text-base text-ivory/70 ${bodyFont}`}>{ab.cta.description}</p>
          </Reveal>
          <Reveal delay={200} className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/trips"
              className="rounded-md bg-bronze-gold px-7 py-3.5 text-sm font-semibold text-bronze transition-colors hover:bg-accent-gold"
            >
              {ab.cta.tripsButton}
            </Link>
            <Link
              to="/destinations"
              className="rounded-md border border-ivory/30 px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
            >
              {ab.cta.destinationsButton}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
