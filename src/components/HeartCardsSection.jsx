import useScrollReveal from '../hooks/useScrollReveal'

const cards = [
  {
    title: 'Your smile',
    text: 'Your smile means more to me than you probably realize, and I never want to be the reason it disappears.',
    accent: 'from-blue-50/80 to-indigo-50/60',
    border: 'border-blue-100/50',
  },
  {
    title: 'You matter',
    text: 'I never want my mistakes to make you question how special and important you are to me.',
    accent: 'from-purple-50/60 to-blue-50/70',
    border: 'border-purple-100/40',
  },
  {
    title: 'If I could go back...',
    text: 'If I could go back and handle things differently, I would.',
    accent: 'from-indigo-50/60 to-purple-50/50',
    border: 'border-indigo-100/40',
  },
]

/**
 * HeartCard — a single pastel card with a decorative heart,
 * scroll-triggered reveal, and a gentle hover lift on desktop.
 */
function HeartCard({ title, text, accent, border, delay = 0 }) {
  const [ref, isVisible] = useScrollReveal(0.15)

  return (
    <div
      ref={ref}
      className={`
        group relative rounded-2xl border bg-gradient-to-br
        px-7 py-8 sm:px-9 sm:py-10
        shadow-lg shadow-blue-50/40
        transition-all duration-[900ms] ease-out
        hover:shadow-xl hover:shadow-blue-100/40 hover:-translate-y-1
        ${accent} ${border}
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
      `}
      style={{ transitionDelay: isVisible ? '0s' : `${delay}s` }}
    >
      {/* Decorative tiny hearts — top-right corner */}
      <div className="pointer-events-none absolute top-4 right-5 flex gap-1 text-[11px] text-blue-200/60 select-none" aria-hidden="true">
        <span>💙</span>
        <span className="mt-1 text-[9px]">💙</span>
      </div>

      {/* Title */}
      <h3 className="mb-3 font-script text-xl font-semibold text-slate-600/90 sm:text-2xl">
        {title}
      </h3>

      {/* Body */}
      <p className="font-sans text-[1.02rem] leading-relaxed font-light text-slate-500/85 sm:text-[1.08rem]">
        {text}
      </p>

      {/* Bottom decorative dot */}
      <div className="mt-6 flex justify-center">
        <span className="inline-block h-1 w-1 rounded-full bg-blue-200/50" />
      </div>
    </div>
  )
}

/**
 * HeartCardsSection — the "things my heart wants you to know" section
 * with three soft pastel cards that reveal on scroll.
 */
export default function HeartCardsSection() {
  const [headingRef, headingVisible] = useScrollReveal(0.2)

  return (
    <section className="relative z-10 px-4 pb-28 pt-8 sm:px-6">
      {/* Section heading */}
      <h2
        ref={headingRef}
        className={`
          mx-auto mb-14 max-w-lg text-center font-script text-2xl font-semibold
          text-slate-500/80 sm:text-3xl md:text-4xl
          transition-all duration-[1200ms] ease-out
          ${headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
        `}
      >
        A few things my heart wants you to know...
      </h2>

      {/* Cards grid — 3 columns on desktop, stacked on mobile */}
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
        {cards.map((card, i) => (
          <HeartCard key={i} {...card} delay={0.15 * i} />
        ))}
      </div>
    </section>
  )
}
