import useScrollReveal from '../hooks/useScrollReveal'

/**
 * RevealParagraph — wraps text content with a scroll-triggered
 * fade-in-up animation. Each paragraph fades in independently
 * as Dora scrolls it into view.
 *
 * @param {number}  delay   Extra CSS delay in seconds
 * @param {string}  className  Additional classes
 */
export default function RevealParagraph({ children, delay = 0, className = '' }) {
  const [ref, isVisible] = useScrollReveal(0.12)

  return (
    <div
      ref={ref}
      className={`
        transition-all duration-[1000ms] ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
        ${className}
      `}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  )
}
