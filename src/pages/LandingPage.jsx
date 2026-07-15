import FloatingParticles from '../components/FloatingParticles'
import HeartButton from '../components/HeartButton'
import HeartBurst from '../components/HeartBurst'

/**
 * LandingPage – the emotional opening screen.
 * Soft pastel gradient, floating particles, a tender message,
 * and a pulsing blue heart inviting Dora to continue.
 *
 * When isTransitioning is true, the heart expands, burst hearts
 * float upward, and the text fades out before the apology page appears.
 */
export default function LandingPage({ onHeartClick, isTransitioning }) {
  return (
    <div
      className={`
        fixed inset-0 z-20 flex items-center justify-center overflow-hidden
        transition-opacity duration-700 ease-in-out
        ${isTransitioning ? 'pointer-events-none' : ''}
      `}
      style={{
        opacity: isTransitioning ? 0 : 1,
        transitionDelay: isTransitioning ? '1.1s' : '0s',
      }}
    >
      {/* Floating background particles */}
      <FloatingParticles count={20} />

      {/* Soft radial overlay for extra depth */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(190, 210, 255, 0.35) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-10 px-6 text-center sm:gap-14">
        {/* Heading — fades out quickly when transitioning */}
        <h1
          className={`
            font-script text-3xl leading-snug font-medium tracking-wide
            text-slate-600/90 sm:text-4xl md:text-5xl
            transition-all duration-600 ease-in-out
            ${isTransitioning ? 'opacity-0 -translate-y-6' : 'animate-fade-in-up'}
          `}
          style={!isTransitioning ? { animationDelay: '0.3s', animationFillMode: 'both' } : {}}
        >
          I made something for you,{' '}
          <span className="text-blue-400">Dora</span>
          <span className="animate-text-shimmer inline-block">...</span>
        </h1>

        {/* Heart Button + Burst */}
        <div
          className={`
            relative
            ${!isTransitioning ? 'animate-fade-in' : ''}
          `}
          style={!isTransitioning ? { animationDelay: '1.2s', animationFillMode: 'both' } : {}}
        >
          {/* Burst hearts that appear on click */}
          {isTransitioning && <HeartBurst />}

          <HeartButton
            onClick={onHeartClick}
            expanding={isTransitioning}
          />
        </div>
      </div>
    </div>
  )
}
