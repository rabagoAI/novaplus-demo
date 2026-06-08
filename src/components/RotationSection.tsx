import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function RotationSection() {
  const textRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.from(textRef.current, {
      opacity: 0,
      x: -80,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#section-2',
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    })

    gsap.from(lineRef.current, {
      scaleX: 0,
      duration: 1.2,
      ease: 'power3.out',
      transformOrigin: 'left center',
      scrollTrigger: {
        trigger: '#section-2',
        start: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    })
  }, [])

  return (
    <section
      id="section-2"
      className="section relative"
      style={{ height: '200vh' }}
    >
      <div className="sticky top-0 h-screen flex items-center">
        {/* Fondo sutil */}
        <div
          className="absolute inset-0 transition-all duration-1000"
          style={{ background: 'linear-gradient(180deg, #0a0a0a 0%, #111111 100%)' }}
        />

        {/* Texto lado izquierdo */}
        <div ref={textRef} className="relative z-10 max-w-xs ml-[6vw] md:ml-[8vw]">
          <div
            ref={lineRef}
            className="h-px mb-6"
            style={{ width: '60px', background: '#ff6b35' }}
          />
          <p className="text-xs tracking-[0.35em] text-gray-500 uppercase mb-3 font-space">
            Design
          </p>
          <h2
            className="font-space font-bold text-white leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            Crafted for<br />
            <span style={{ color: '#ff6b35' }}>perfection</span>
          </h2>
          <p className="text-gray-400 mt-4 text-sm leading-relaxed font-space font-light">
            Every curve, every material, every detail engineered to deliver an audio experience that transcends expectation.
          </p>
        </div>

        {/* Indicador de rotación */}
        <div className="absolute bottom-16 right-[6vw] flex items-center gap-3 opacity-40">
          <div className="w-8 h-px bg-gray-600" />
          <span className="text-xs tracking-[0.3em] text-gray-600 uppercase font-space">360°</span>
        </div>
      </div>
    </section>
  )
}
