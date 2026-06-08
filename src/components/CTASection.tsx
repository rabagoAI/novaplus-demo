import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CTASection() {
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.from(contentRef.current?.children ?? [], {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#section-5',
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    })
  }, [])

  return (
    <section
      id="section-5"
      className="section relative"
      style={{ height: '200vh' }}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
        {/* Glow central */}
        <div
          className="absolute rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, #ff6b35 0%, transparent 65%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        <div ref={contentRef} className="relative z-10 text-center flex flex-col items-center gap-6">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase font-space"
            style={{ border: '1px solid rgba(255,107,53,0.25)', color: '#ff6b35' }}
          >
            Available Now
          </div>

          {/* Precio */}
          <div className="flex items-start gap-2">
            <span className="font-space font-light text-gray-400 text-xl mt-3">€</span>
            <span
              className="font-space font-bold text-white leading-none"
              style={{ fontSize: 'clamp(5rem, 14vw, 12rem)', letterSpacing: '-0.04em' }}
            >
              299
            </span>
          </div>

          {/* Descripción */}
          <p className="font-space font-light text-gray-400 max-w-xs text-center text-sm leading-relaxed">
            Including premium carry bag, charging cable, and 2-year warranty.
          </p>

          {/* CTA Button */}
          <button
            className="cta-btn relative font-space font-semibold text-sm tracking-[0.15em] uppercase px-10 py-4 rounded-full border mt-2"
            style={{ borderColor: '#ff6b35', color: '#ff6b35', zIndex: 1 }}
          >
            Get yours now
          </button>

          {/* Tagline */}
          <div className="flex items-center gap-6 mt-2">
            <span className="flex items-center gap-2 text-xs text-gray-600 font-space">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-600">
                <path d="M6.5 3c-1.051 0-2.093.04-3.125.117A1.49 1.49 0 002 4.607V10.5h9V4.606c0-.73-.505-1.373-1.243-1.489A31.504 31.504 0 006.5 3zM2 12v2.5A1.5 1.5 0 003.5 16h.041a3 3 0 015.918 0h.791a.75.75 0 00.75-.75V12H2z" />
                <path d="M6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM13.25 5a.75.75 0 00-.75.75v8.514a3.001 3.001 0 014.893 1.44c.37-.275.607-.719.607-1.204v-1a3 3 0 00-3-3h-.25V5.75a.75.75 0 00-.75-.75h-.75zM14 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
              </svg>
              Free shipping worldwide
            </span>
            <span className="text-gray-800">·</span>
            <span className="flex items-center gap-2 text-xs text-gray-600 font-space">
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-gray-600">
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
