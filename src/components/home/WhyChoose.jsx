import { Compass, Gem, Headset, Map } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import Reveal from '../common/Reveal.jsx'

const ICONS = [Compass, Gem, Headset, Map]

function TimelineNode({ index }) {
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-bronze-gold/60 bg-ivory text-sm font-semibold text-bronze-gold shadow-sm">
      {String(index + 1).padStart(2, '0')}
    </span>
  )
}

function TimelineItem({ item, index, displayFont, bodyFont }) {
  const Icon = ICONS[index]
  const isLeft = index % 2 === 0

  return (
    <Reveal as="li" delay={index * 120} className="relative">
      <div className="grid grid-cols-[3rem_1fr] items-center gap-x-5 lg:grid-cols-[1fr_7rem_1fr] lg:gap-x-0">
        {/* Node — centered column on desktop, rail column on mobile */}
        <div className="col-start-1 row-start-1 flex justify-center lg:col-start-2">
          <TimelineNode index={index} />
        </div>

        {/* Card — alternates sides on desktop via source order */}
        <div
          className={`col-start-2 row-start-1 flex ${
            isLeft
              ? 'lg:col-start-1 lg:justify-end lg:pe-10 lg:text-end'
              : 'lg:col-start-3 lg:justify-start lg:ps-10 lg:text-start'
          }`}
        >
          <div className="flex w-full items-center gap-5 rounded-2xl border border-bronze-gold/40 bg-[#FBF9F3] px-7 py-7 shadow-md shadow-primary/10 transition-shadow duration-500 hover:shadow-xl hover:shadow-primary/15 sm:px-8 lg:w-[88%]">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-bronze-gold/40 bg-bronze-gold/10 text-bronze-gold">
              <Icon size={22} strokeWidth={1.5} />
            </span>
            <span>
              <span className={`block text-xl font-semibold text-bronze ${displayFont}`}>{item.title}</span>
              <span className={`mt-1.5 block text-[15px] leading-relaxed text-bronze/70 ${bodyFont}`}>
                {item.description}
              </span>
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function WhyChoose() {
  const { t, language } = useLanguage()
  const { whyChoose } = t
  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  return (
    <section className="bg-ivory py-20 sm:py-28">
      <div className="relative mx-auto w-full max-w-5xl px-5 sm:px-8">
        {/* Section heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center sm:mb-20">
          <Reveal delay={0}>
            <p className={`text-xs font-semibold uppercase tracking-[0.35em] text-bronze-gold ${bodyFont}`}>
              {whyChoose.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={100} className="mt-4">
            <h2 className={`text-3xl leading-snug text-bronze sm:text-4xl lg:text-5xl ${displayFont}`}>
              {whyChoose.heading}
            </h2>
          </Reveal>
          <Reveal delay={200} className="mt-4">
            <p className={`text-base leading-relaxed text-bronze/70 sm:text-lg ${bodyFont}`}>
              {whyChoose.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Continuous gold timeline line — beside content on mobile,
            centered on desktop */}
        <div
          aria-hidden="true"
          className="absolute bottom-10 start-6 top-10 w-px bg-gradient-to-b from-transparent via-bronze-gold/60 to-transparent lg:start-1/2 lg:-translate-x-1/2"
        />

        <ol className="relative space-y-12 sm:space-y-16">
          {whyChoose.items.map((item, index) => (
            <TimelineItem
              key={item.title}
              item={item}
              index={index}
              displayFont={displayFont}
              bodyFont={bodyFont}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}
