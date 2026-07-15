import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'

/**
 * FinalSection — the concluding message of the apology page.
 * Displays a glowing blue heart, a sincere final apology, the signature,
 * and response buttons for Dora.
 */
export default function FinalSection() {
  const [ref, isVisible] = useScrollReveal(0.2)
  const [showYay, setShowYay] = useState(false)

  return (
    <section
      ref={ref}
      className={`
        relative z-10 flex min-h-[80vh] flex-col items-center justify-center px-6 pb-24 text-center
        transition-all duration-[1200ms] ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
      `}
    >
      {/* Large Glowing Blue Heart */}
      <div className="relative mb-12 flex items-center justify-center">
        {/* Glow Ring */}
        <div className="absolute h-40 w-40 animate-glow-ring rounded-full sm:h-52 sm:w-52" />
        
        {/* Heart SVG */}
        <svg
          viewBox="0 0 200 185"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 h-36 w-36 animate-gentle-pulse drop-shadow-xl sm:h-48 sm:w-48"
        >
          <defs>
            <linearGradient id="finalHeartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff93c2" />
              <stop offset="50%" stopColor="#ff6c9c" />
              <stop offset="100%" stopColor="#e65a85" />
            </linearGradient>
            <filter id="finalHeartShadow">
              <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#ff6c9c" floodOpacity="0.4" />
            </filter>
          </defs>
          <path
            d="M100 175
               C 40 120, -10 70, 30 35
               C 55 10, 85 20, 100 50
               C 115 20, 145 10, 170 35
               C 210 70, 160 120, 100 175Z"
            fill="url(#finalHeartGrad)"
            filter="url(#finalHeartShadow)"
          />
        </svg>
      </div>

      {/* Sincere final message & signature */}
      <h2 className="mb-4 font-script text-4xl font-semibold leading-relaxed text-slate-600/90 sm:text-5xl md:text-6xl">
        I'm sorry, <span className="text-pink-400">Dora</span>. Truly. 💖
      </h2>
      <p className="mb-14 font-script text-2xl text-slate-500/80 sm:text-3xl">
        — Swastick
      </p>

      {/* Response Buttons */}
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <button 
          onClick={() => setShowYay(true)}
          className="rounded-full bg-pink-400/90 px-8 py-3.5 font-sans text-lg font-medium tracking-wide text-white shadow-lg shadow-pink-400/30 transition-all duration-300 hover:scale-105 hover:bg-pink-500 hover:shadow-pink-400/50"
        >
          I forgive you 💖
        </button>
        <button className="rounded-full border border-pink-200 bg-white/80 px-8 py-3.5 font-sans text-lg font-medium tracking-wide text-slate-500 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-pink-50 hover:text-pink-500 hover:shadow-lg">
          I need more time
        </button>
      </div>

      {/* Yay Sticker Overlay */}
      {showYay && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-sm animate-fade-in" 
          onClick={() => setShowYay(false)}
        >
          <img 
            src="/yay-sticker.png" 
            alt="Yay!" 
            className="w-64 sm:w-80 h-auto drop-shadow-2xl animate-scroll-bounce transition-transform duration-300" 
          />
        </div>
      )}
    </section>
  )
}
