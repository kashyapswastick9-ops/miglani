/**
 * ScrollArrow – a gentle downward-bouncing arrow
 * encouraging the user to scroll and discover more.
 */
export default function ScrollArrow() {
  return (
    <div className="mt-14 flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '1.6s', animationFillMode: 'both' }}>
      <span className="text-sm font-sans tracking-widest text-blue-300/70 uppercase">
        scroll
      </span>
      <svg
        className="w-6 h-6 text-blue-300/60 animate-scroll-bounce"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    </div>
  )
}
