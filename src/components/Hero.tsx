import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const titleRef  = useRef<HTMLHeadingElement>(null)
  const subRef    = useRef<HTMLParagraphElement>(null)
  const labelRef  = useRef<HTMLParagraphElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.fromTo(labelRef.current,
        { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' })
      .fromTo(titleRef.current,
        { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, '-=0.4')
      .fromTo(subRef.current,
        { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5')
      .fromTo(scrollRef.current,
        { opacity: 0 }, { opacity: 1, duration: 0.7 }, '-=0.2')
  }, [])

  return (
    <section
      id="section-1"
      className="section"
      style={{ height: '200vh', position: 'relative', zIndex: 20 }}
    >
      <div className="sticky top-0 h-screen" style={{ zIndex: 20 }}>

        {/* TÍTULO — zona superior, no se solapa con el altavoz */}
        <div
          className="absolute inset-x-0 flex flex-col items-center text-center px-6"
          style={{ top: '14%' }}
        >
          <p
            ref={labelRef}
            className="font-space text-xs tracking-[0.4em] uppercase mb-5"
            style={{ color: '#ff6b35' }}
          >
            Premium Bluetooth Speaker
          </p>
          <h1
            ref={titleRef}
            className="font-space font-bold text-white leading-none"
            style={{ fontSize: 'clamp(3.5rem, 8vw, 7.5rem)', letterSpacing: '-0.02em' }}
          >
            Nova<span style={{ color: '#ff6b35' }}>Pulse</span>
          </h1>
        </div>

        {/* SUBTÍTULO — zona inferior, debajo del altavoz */}
        <div
          className="absolute inset-x-0 flex flex-col items-center text-center px-6"
          style={{ bottom: '18%' }}
        >
          <p
            ref={subRef}
            className="font-space font-light text-gray-300 tracking-wide"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.4rem)' }}
          >
            Sound that moves you
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          ref={scrollRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="font-space text-xs tracking-[0.3em] text-gray-600 uppercase">Scroll</span>
          <div className="scroll-bounce w-px h-10 bg-gradient-to-b from-gray-600 to-transparent" />
        </div>

      </div>
    </section>
  )
}
