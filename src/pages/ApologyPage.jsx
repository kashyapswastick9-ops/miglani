import FloatingParticles from '../components/FloatingParticles'
import ScrollArrow from '../components/ScrollArrow'
import ApologyLetter from '../components/ApologyLetter'
import PhotoGallery from '../components/PhotoGallery'
import HeartCardsSection from '../components/HeartCardsSection'
import FinalSection from '../components/FinalSection'

/**
 * ApologyPage – the main emotional apology content.
 * Fades in gracefully after the landing page transition completes.
 * Starts with a tender greeting and an invitation to keep reading.
 */
export default function ApologyPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* Soft background particles (fewer, more subtle) */}
      <FloatingParticles count={12} />

      {/* Soft radial accents */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          background: `
            radial-gradient(ellipse at 30% 20%, rgba(190, 210, 255, 0.25) 0%, transparent 50%),
            radial-gradient(ellipse at 70% 80%, rgba(230, 200, 230, 0.18) 0%, transparent 50%)
          `,
        }}
      />

      {/* Hero section — first viewport */}
      <section className="relative z-10 flex min-h-dvh flex-col items-center justify-center px-6 text-center">
        {/* Greeting */}
        <h1
          className="animate-fade-in-up font-script text-4xl leading-relaxed font-semibold text-slate-600/90 sm:text-5xl md:text-6xl"
          style={{ animationDelay: '0.2s', animationFillMode: 'both' }}
        >
          Dear{' '}
          <span className="text-blue-400">Dora</span>,{' '}
          <span className="inline-block">💙</span>
        </h1>

        {/* Message */}
        <p
          className="animate-fade-in-up mt-8 max-w-md font-sans text-lg leading-relaxed font-light text-slate-500/90 sm:max-w-lg sm:text-xl md:max-w-xl md:text-[1.35rem]"
          style={{ animationDelay: '0.8s', animationFillMode: 'both' }}
        >
          There are some things that are difficult to say properly in just a message...
          <br />
          <span className="mt-2 inline-block text-slate-500/70">
            so I made this for you.
          </span>
        </p>

        {/* Scroll arrow */}
        <ScrollArrow />
      </section>

      {/* Apology letter card */}
      <ApologyLetter />

      {/* Photo Gallery — precious moments */}
      <PhotoGallery />

      {/* Heart cards — things my heart wants you to know */}
      <HeartCardsSection />

      {/* Concluding message and response buttons */}
      <FinalSection />
    </div>
  )
}

