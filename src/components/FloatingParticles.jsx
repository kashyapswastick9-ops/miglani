import { useMemo } from 'react'

/**
 * Floating particles (tiny hearts & circles) that drift upward
 * across the full viewport. Each particle gets randomized size,
 * position, duration, and delay so the effect feels organic.
 */
export default function FloatingParticles({ count = 18 }) {
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const isHeart = i % 3 === 0
      const size = Math.random() * 10 + 6        // 6–16px
      const left = Math.random() * 100            // 0–100%
      const duration = Math.random() * 10 + 10    // 10–20s
      const delay = Math.random() * 14            // 0–14s stagger
      const opacity = Math.random() * 0.25 + 0.08 // 0.08–0.33

      return { id: i, isHeart, size, left, duration, delay, opacity }
    })
  }, [count])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {particles.map((p) => {
        const emojis = ['💖', '🌸', '✨', '🤍', '🎀'];
        const emoji = emojis[p.id % emojis.length];
        return (
          <span
            key={p.id}
            className="absolute animate-float-up"
            style={{
              left: `${p.left}%`,
              bottom: '-20px',
              fontSize: `${p.size}px`,
              opacity: p.opacity,
              '--duration': `${p.duration}s`,
              '--delay': `${p.delay}s`,
            }}
          >
            {p.isHeart ? '💖' : emoji}
          </span>
        );
      })}
    </div>
  )
}
