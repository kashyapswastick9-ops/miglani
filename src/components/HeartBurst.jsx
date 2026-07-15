import { useMemo } from 'react'

/**
 * HeartBurst – a cluster of small blue & white hearts that
 * burst outward and float upward when the main heart is clicked.
 * Purely decorative transition effect.
 */
export default function HeartBurst() {
  const hearts = useMemo(() => {
    const colors = ['💙', '🤍', '💙', '🤍', '💙', '💙', '🤍', '💙', '💙', '🤍', '💙', '🤍']
    return colors.map((emoji, i) => {
      const angle = (i / colors.length) * 360
      const distance = 60 + Math.random() * 80     // 60–140px outward
      const size = 12 + Math.random() * 14          // 12–26px
      const duration = 1 + Math.random() * 0.6      // 1–1.6s
      const delay = Math.random() * 0.25            // 0–0.25s stagger

      // Convert angle to x/y offsets
      const rad = (angle * Math.PI) / 180
      const tx = Math.cos(rad) * distance
      const ty = Math.sin(rad) * distance - 40      // bias upward

      return { id: i, emoji, size, duration, delay, tx, ty }
    })
  }, [])

  return (
    <div
      className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
      aria-hidden="true"
    >
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute animate-burst-heart"
          style={{
            fontSize: `${h.size}px`,
            '--burst-tx': `${h.tx}px`,
            '--burst-ty': `${h.ty}px`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}
