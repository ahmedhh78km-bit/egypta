import { useInView } from '../../hooks/useInView.js'

/**
 * Scroll-triggered reveal wrapper.
 * Fades content up (and optionally scales it down from 105%) the first
 * time ~15% of it enters the viewport. Animations never replay.
 */
export default function Reveal({
  children,
  delay = 0,
  zoom = false,
  className = '',
  as: Tag = 'div',
}) {
  const { ref, inView } = useInView({ threshold: 0.15 })

  const hidden = zoom ? 'opacity-0 translate-y-6 scale-105' : 'opacity-0 translate-y-6'
  const shown = zoom ? 'opacity-100 translate-y-0 scale-100' : 'opacity-100 translate-y-0'

  return (
    <Tag
      ref={ref}
      className={`transition-all duration-700 ease-out ${inView ? shown : hidden} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
