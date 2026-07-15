import RevealParagraph from './RevealParagraph'
import useScrollReveal from '../hooks/useScrollReveal'

/**
 * ApologyLetter — a glassmorphic card containing the full
 * heartfelt apology. Each paragraph fades in gently as
 * Dora scrolls, prioritizing readability and sincerity.
 */
export default function ApologyLetter() {
  const [headingRef, headingVisible] = useScrollReveal(0.2)

  const paragraphs = [
    'Dear Dora,',
    'I know I made a mistake, and I know that simply saying sorry doesn\u2019t automatically make everything okay.',
    'But I want you to know that I am genuinely sorry for hurting you. The last thing I ever wanted was to be the reason behind your sadness.',
    'You mean so much to me, more than I sometimes know how to put into words. And knowing that something I did hurt you is something I deeply regret.',
    'I can\u2019t change what has already happened, but I can acknowledge my mistake, learn from it, and try to be better.',
    'I\u2019m not asking you to forget what happened. I just hope that, with time, you can see how sincerely sorry I am.',
    'You are incredibly special to me, Dora.',
    'I\u2019m sorry. Truly.',
  ]

  return (
    <section className="relative z-10 flex justify-center px-4 pb-32 pt-12 sm:px-6">
      {/* Glassmorphic card */}
      <div className="w-full max-w-2xl rounded-3xl border border-white/50 bg-white/45 px-8 py-12 shadow-xl shadow-pink-100/30 backdrop-blur-xl sm:px-12 sm:py-16 md:px-16">

        {/* Section heading */}
        <h2
          ref={headingRef}
          className={`
            mb-12 text-center font-script text-2xl font-semibold text-slate-500/80
            sm:text-3xl md:text-4xl
            transition-all duration-[1200ms] ease-out
            ${headingVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}
          `}
        >
          A letter from my heart...
        </h2>

        {/* Letter body */}
        <div className="space-y-7 font-sans text-[1.05rem] leading-[1.85] font-light text-slate-600/90 sm:text-lg sm:leading-[1.9]">
          {paragraphs.map((text, i) => (
            <RevealParagraph key={i} delay={0.08 * i}>
              {i === 0 ? (
                /* "Dear Dora," — slightly styled salutation */
                <p className="font-script text-xl font-medium text-slate-600 sm:text-2xl">
                  {text}
                </p>
              ) : (
                <p>{text}</p>
              )}
            </RevealParagraph>
          ))}

          <RevealParagraph delay={0.07 * paragraphs.length}>
            <p className="font-sans text-lg leading-relaxed text-slate-700/80 sm:text-xl">
              Just give me last chance, last wala pakka. I need U please sach mein.
            </p>
          </RevealParagraph>

          {/* Closing — sign-off with name & heart */}
          <RevealParagraph delay={0.08 * paragraphs.length}>
            <div className="mt-6 pt-4 border-t border-pink-100/40">
              <p className="italic text-slate-500/80">With all my heart,</p>
              <p className="mt-2 font-script text-xl font-semibold text-pink-400 sm:text-2xl">
                Swastick 💖
              </p>
            </div>
          </RevealParagraph>
        </div>
      </div>
    </section>
  )
}
