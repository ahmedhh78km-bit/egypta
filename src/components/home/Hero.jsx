import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { HERO_SLIDES } from '../../constants/index.js'
import { responsiveImage } from '../../utils/images.js'

const SLIDE_DURATION = 6000
const RETRY_DELAY = 400
const PREV_SLIDE_LINGER = 1300
const DEFERRED_PRELOAD_DELAY = 1500

const primaryButton =
  'inline-flex items-center justify-center rounded-full bg-accent-gold px-8 py-3.5 text-sm font-semibold tracking-wide text-primary transition-all duration-300 hover:bg-gold hover:shadow-lg hover:shadow-black/30'

const secondaryButton =
  'inline-flex items-center justify-center rounded-full border border-white/50 px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:border-accent-gold hover:text-accent-gold'

export default function Hero() {
  const { t, language } = useLanguage()
  const { hero } = t
  const slides = hero.slides
  const slideCount = slides.length

  const [activeIndex, setActiveIndex] = useState(0)
  const [prevIndex, setPrevIndex] = useState(null)
  const [statuses, setStatuses] = useState(() => HERO_SLIDES.map(() => 'loading'))
  const [pendingIndex, setPendingIndex] = useState(null)
  const [timerReset, setTimerReset] = useState(0)

  const activeRef = useRef(activeIndex)
  const requestedRef = useRef(new Set())

  useEffect(() => {
    activeRef.current = activeIndex
  }, [activeIndex])

  const isRtl = language === 'ar'
  const displayFont = isRtl ? 'font-display' : 'font-latin-display'
  const bodyFont = isRtl ? 'font-body' : 'font-latin-body'

  const markStatus = useCallback((index, status) => {
    setStatuses((prev) => {
      if (prev[index] === status || prev[index] === 'error') return prev
      const next = [...prev]
      next[index] = status
      return next
    })
  }, [])

  // Fetch + decode a slide once. The browser cache dedupes this against
  // the rendered <img>, so mounting a slide is instant.
  const ensurePreloaded = useCallback(
    (index) => {
      if (requestedRef.current.has(index)) return
      requestedRef.current.add(index)

      const img = new Image()
      const props = responsiveImage(HERO_SLIDES[index], '100vw')
      img.src = props.src
      img.srcset = props.srcSet
      img.sizes = props.sizes

      const onReady = () => markStatus(index, 'ready')
      if (typeof img.decode === 'function') {
        img.decode().then(onReady).catch(() => {
          if (img.complete && img.naturalWidth > 0) onReady()
        })
      } else {
        img.onload = onReady
      }
      img.onerror = () => markStatus(index, 'error')
    },
    [markStatus]
  )

  // Staged loading: first slide + next slide immediately, the rest
  // opportunistically after a short delay so they don't compete with LCP.
  useEffect(() => {
    ensurePreloaded(0)
    ensurePreloaded(1 % slideCount)

    const timers = []
    for (let i = 2; i < slideCount; i++) {
      timers.push(setTimeout(() => ensurePreloaded(i), DEFERRED_PRELOAD_DELAY + i * 400))
    }
    return () => timers.forEach(clearTimeout)
  }, [ensurePreloaded, slideCount])

  // Always keep the upcoming slide ready.
  useEffect(() => {
    ensurePreloaded((activeIndex + 1) % slideCount)
  }, [activeIndex, ensurePreloaded, slideCount])

  const activate = useCallback(
    (index, { resetTimer = false } = {}) => {
      if (index === activeRef.current) return
      setPrevIndex(activeRef.current)
      activeRef.current = index
      setActiveIndex(index)
      if (resetTimer) setTimerReset((count) => count + 1)
    },
    []
  )

  // Keep the outgoing slide mounted briefly so the crossfade can finish.
  useEffect(() => {
    if (prevIndex === null) return
    const timer = setTimeout(() => setPrevIndex(null), PREV_SLIDE_LINGER)
    return () => clearTimeout(timer)
  }, [prevIndex])

  // Automatic advance: waits until the next image is decoded and ready.
  useEffect(() => {
    let timer

    const tick = () => {
      if (document.hidden) {
        timer = setTimeout(tick, 1000)
        return
      }

      const current = activeRef.current
      let next = -1
      for (let step = 1; step <= slideCount; step++) {
        const candidate = (current + step) % slideCount
        if (candidate !== current && statuses[candidate] === 'ready') {
          next = candidate
          break
        }
      }

      if (next !== -1) activate(next)
      timer = setTimeout(tick, next !== -1 ? SLIDE_DURATION : RETRY_DELAY)
    }

    timer = setTimeout(tick, SLIDE_DURATION)
    return () => clearTimeout(timer)
  }, [slideCount, statuses, activate, timerReset])

  // Manual navigation also waits for the target image to be ready.
  useEffect(() => {
    if (pendingIndex === null) return
    if (statuses[pendingIndex] === 'ready') {
      activate(pendingIndex, { resetTimer: true })
      setPendingIndex(null)
    } else if (statuses[pendingIndex] === 'error') {
      setPendingIndex(null)
    }
  }, [pendingIndex, statuses, activate])

  const goToSlide = (index) => {
    if (index === activeIndex || pendingIndex === index) return
    ensurePreloaded(index)
    if (statuses[index] === 'ready') {
      activate(index, { resetTimer: true })
    } else if (statuses[index] === 'loading') {
      setPendingIndex(index)
    }
  }

  const activeSlide = slides[activeIndex]
  const visibleIndices = [...new Set([activeIndex, prevIndex].filter((i) => i !== null))]

  return (
    <section
      id="home-hero"
      className="relative h-svh w-full overflow-hidden"
      aria-roledescription="carousel"
      aria-label={activeSlide.heading}
    >
      {/* Slide images — only active + outgoing slide are mounted */}
      {visibleIndices.map((index) => {
        const isActive = index === activeIndex
        const props = responsiveImage(HERO_SLIDES[index], '100vw')
        return (
          <img
            key={index}
            src={props.src}
            srcSet={props.srcSet}
            sizes={props.sizes}
            alt={isActive ? activeSlide.label : ''}
            aria-hidden={!isActive}
            fetchPriority={isActive ? 'high' : 'auto'}
            decoding="async"
            onError={() => markStatus(index, 'error')}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1100ms] ease-out ${
              isActive ? 'animate-slide-reveal opacity-100' : 'opacity-0'
            }`}
          />
        )
      })}

      {/* Cinematic gradient overlays — kept subtle to preserve image detail */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/70 via-primary-dark/35 to-primary-dark/80" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25" />

      {/* Text + CTA layer — fixed layout, only text content changes per slide */}
      <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-6 text-center">
        <div key={`label-${activeIndex}`} className="min-h-[2.5rem] sm:min-h-[1.25rem]">
          <p
            className={`animate-text-rise text-sm font-medium uppercase tracking-[0.35em] text-accent-gold ${bodyFont}`}
            style={{ animationDelay: '0.1s' }}
          >
            {activeSlide.label}
          </p>
        </div>

        <div
          key={`heading-${activeIndex}`}
          className="flex min-h-[6rem] items-center justify-center sm:min-h-[8rem] lg:min-h-[11.5rem]"
        >
          <h1
            className={`animate-text-rise text-4xl leading-tight text-white sm:text-5xl lg:text-7xl ${displayFont}`}
            style={{ animationDelay: '0.22s' }}
          >
            {activeSlide.heading}
          </h1>
        </div>

        <div
          key={`desc-${activeIndex}`}
          className="mx-auto flex min-h-[6rem] max-w-2xl items-center justify-center sm:min-h-[4rem] lg:min-h-[4rem]"
        >
          <p
            className={`animate-[fade-in_0.9s_ease-out_0.38s_both] text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg ${bodyFont}`}
          >
            {activeSlide.description}
          </p>
        </div>

        {/* Fixed CTA buttons — identical position on every slide */}
        <div className={`mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row ${bodyFont}`}>
          <Link to="/trips" className={primaryButton}>
            {hero.primaryCta}
          </Link>
          <Link to="/destinations" className={secondaryButton}>
            {hero.secondaryCta}
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#main-content"
        className={`absolute bottom-20 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-white/70 transition-colors hover:text-accent-gold ${bodyFont}`}
        aria-label={hero.scrollLabel}
      >
        <span className="text-[11px] tracking-[0.3em] uppercase">{hero.scrollLabel}</span>
        <ChevronDown size={20} className="animate-scroll-cue" />
      </a>

      {/* Slide indicators */}
      <div
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2"
        role="tablist"
        aria-label="Hero slides"
      >
        {slides.map((slide, index) => (
          <button
            key={slide.label}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={slide.label}
            onClick={() => goToSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-500 ${
              index === activeIndex
                ? 'w-8 bg-accent-gold'
                : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
