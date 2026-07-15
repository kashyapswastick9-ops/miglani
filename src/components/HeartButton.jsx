/**
 * A soft, glowing blue heart SVG button that pulses gently.
 * When `expanding` is true, the heart scales up and glows brighter
 * as part of the transition to the apology page.
 */
export default function HeartButton({ onClick, expanding = false }) {
  return (
    <button
      onClick={onClick}
      disabled={expanding}
      className={`
        heart-btn group relative flex flex-col items-center focus:outline-none
        ${expanding ? 'animate-heart-expand cursor-default' : 'animate-gentle-pulse cursor-pointer'}
      `}
      aria-label="Open my heart"
    >
      {/* Glow ring behind the heart */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`
            w-36 h-36 sm:w-44 sm:h-44 rounded-full
            ${expanding ? 'animate-glow-expand' : 'animate-glow-ring'}
          `}
        />
      </div>

      {/* Heart SVG */}
      <svg
        viewBox="0 0 200 185"
        xmlns="http://www.w3.org/2000/svg"
        className="w-32 h-32 sm:w-40 sm:h-40 relative z-10 drop-shadow-lg"
      >
        <defs>
          <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#93b5ff" />
            <stop offset="50%" stopColor="#6c9cff" />
            <stop offset="100%" stopColor="#5a85e6" />
          </linearGradient>
          <filter id="heartShadow">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#6c9cff" floodOpacity="0.35" />
          </filter>
        </defs>
        <path
          d="M100 175
             C 40 120, -10 70, 30 35
             C 55 10, 85 20, 100 50
             C 115 20, 145 10, 170 35
             C 210 70, 160 120, 100 175Z"
          fill="url(#heartGrad)"
          filter="url(#heartShadow)"
        />
      </svg>

      {/* Label — hides during expansion */}
      <span
        className={`
          relative z-10 mt-4 text-base sm:text-lg font-sans tracking-wide
          text-blue-400/90 group-hover:text-blue-300
          transition-all duration-500
          ${expanding ? 'opacity-0 translate-y-2' : ''}
        `}
      >
        Open my heart
      </span>
    </button>
  )
}
