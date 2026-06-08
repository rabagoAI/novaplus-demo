import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTASection() {
  const topRef    = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(topRef.current,
      { opacity: 0, y: -20 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '#section-5', start: 'top 65%', toggleActions: 'play none none reverse' },
      }
    )
    gsap.fromTo(bottomRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '#section-5', start: 'top 60%', toggleActions: 'play none none reverse' },
      }
    )
  }, [])

  return (
    <section
      id="section-5"
      className="section"
      style={{ height: '200vh', position: 'relative', zIndex: 20 }}
    >
      <div className="sticky top-0 h-screen" style={{ zIndex: 20 }}>

        {/* PRECIO — zona superior, encima del altavoz */}
        <div
          ref={topRef}
          className="absolute inset-x-0 flex flex-col items-center text-center"
          style={{ top: '12%' }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase font-space mb-6"
            style={{ border: '1px solid rgba(255,107,53,0.25)', color: '#ff6b35' }}
          >
            Available Now
          </div>

          <div className="flex items-start gap-1">
            <span className="font-space font-light text-gray-400 text-2xl mt-2">€</span>
            <span
              className="font-space font-bold text-white leading-none"
              style={{ fontSize: 'clamp(4rem, 11vw, 10rem)', letterSpacing: '-0.04em' }}
            >
              299
            </span>
          </div>
        </div>

        {/* CTA — zona inferior, debajo del altavoz */}
        <div
          ref={bottomRef}
          className="absolute inset-x-0 flex flex-col items-center text-center px-6"
          style={{ bottom: '14%' }}
        >
          <p className="font-space font-light text-gray-400 max-w-xs text-sm leading-relaxed mb-6">
            Including premium carry bag, charging cable, and 2-year warranty.
          </p>

          <button
            className="cta-btn font-space font-semibold text-sm tracking-[0.15em] uppercase px-10 py-4 rounded-full border mb-6"
            style={{ borderColor: '#ff6b35', color: '#ff6b35' }}
          >
            Get yours now
          </button>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 text-xs text-gray-600 font-space">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path d="M6.5 3c-1.051 0-2.093.04-3.125.117A1.49 1.49 0 002 4.607V10.5h9V4.606c0-.73-.505-1.373-1.243-1.489A31.504 31.504 0 006.5 3zM2 12v2.5A1.5 1.5 0 003.5 16h.041a3 3 0 015.918 0h.791a.75.75 0 00.75-.75V12H2z" />
                <path d="M6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM13.25 5a.75.75 0 00-.75.75v8.514a3.001 3.001 0 014.893 1.44c.37-.275.607-.719.607-1.204v-1a3 3 0 00-3-3h-.25V5.75a.75.75 0 00-.75-.75h-.75zM14 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              Free shipping worldwide
            </span>
            <span className="text-gray-800">·</span>
            <span className="flex items-center gap-2 text-xs text-gray-600 font-space">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305-.001 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
              </svg>
              30-day returns
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}
