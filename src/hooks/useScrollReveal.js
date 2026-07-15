import { useEffect, useRef, useState } from 'react'

/**
 * useScrollReveal — returns a ref and a boolean `isVisible`.
 * When the element scrolls into view (crossing the threshold),
 * `isVisible` flips to true and stays true (one-shot reveal).
 *
 * @param {number} threshold  Fraction of the element visible before triggering (0–1)
 * @param {string} rootMargin Extra margin around the viewport
 */
export default function useScrollReveal(threshold = 0.15, rootMargin = '0px 0px -40px 0px') {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(el) // one-shot
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return [ref, isVisible]
}
