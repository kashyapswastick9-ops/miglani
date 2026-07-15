import useScrollReveal from '../hooks/useScrollReveal'

// Replace these URLs with the actual paths to Dora's photos once uploaded
// For example: '/photos/dora-1.jpg' if placed in the public/photos folder.
const photos = [
  {
    id: 1,
    url: '/dora1.jpg',
    caption: 'My favourite smile 💖',
    rotation: '-rotate-2',
  },
  {
    id: 2,
    url: '/dora2.jpg',
    caption: '',
    rotation: 'rotate-1',
  },
  {
    id: 3,
    url: '/dora3.jpg',
    caption: 'A moment worth keeping.',
    rotation: 'rotate-2',
  },
  {
    id: 4,
    url: '/dora4.jpg',
    caption: 'You, being you.',
    rotation: '-rotate-1',
  },
  {
    id: 5,
    url: '/dora5.jpg',
    caption: 'Some memories stay close to the heart.',
    rotation: 'rotate-3',
  },
  {
    id: 6,
    url: '/dora1.jpg',
    caption: '',
    rotation: '-rotate-2',
  },
]

/**
 * Polaroid — a single photo card with a soft white border,
 * subtle rotation, and scroll-triggered fade-in.
 */
function Polaroid({ photo, index }) {
  const [ref, isVisible] = useScrollReveal(0.1)

  return (
    <div
      ref={ref}
      className={`
        break-inside-avoid mb-8 sm:mb-12
        transition-all duration-[1000ms] ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
      `}
      style={{ transitionDelay: `${(index % 3) * 0.15}s` }}
    >
      <div
        className={`
          group relative rounded-xl border border-white/60 bg-white/95
          p-3 pb-14 shadow-lg shadow-rose-900/5
          transition-all duration-500 ease-out 
          hover:z-10 hover:-translate-y-2 hover:shadow-xl hover:shadow-rose-900/10
          ${photo.rotation}
          sm:p-4 sm:pb-16
        `}
      >
        <img
          src={photo.url}
          alt={photo.caption || 'A beautiful memory'}
          className="h-auto w-full rounded-md object-cover"
          loading="lazy"
        />
        {photo.caption && (
          <div className="absolute bottom-4 left-0 right-0 px-4 text-center sm:bottom-5">
            <p className="font-script text-xl text-slate-600/90 sm:text-2xl">
              {photo.caption}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * PhotoGallery — a scrapbook-style masonry grid of photos.
 */
export default function PhotoGallery() {
  const [headingRef, headingVisible] = useScrollReveal(0.2)

  return (
    <section className="relative z-10 px-4 pb-20 pt-16 sm:px-6">
      {/* Section heading */}
      <h2
        ref={headingRef}
        className={`
          mx-auto mb-16 max-w-2xl text-center font-script text-3xl font-semibold
          text-slate-500/80 sm:text-4xl md:text-5xl
          transition-all duration-[1200ms] ease-out
          ${headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
        `}
      >
        Some smiles I could never forget...{' '}
        <span className="text-pink-400">💖</span>
      </h2>

      {/* Masonry layout */}
      <div className="mx-auto max-w-5xl columns-1 gap-6 sm:columns-2 sm:gap-8 md:columns-3 md:gap-10">
        {photos.map((photo, i) => (
          <Polaroid key={photo.id} photo={photo} index={i} />
        ))}
      </div>
    </section>
  )
}
