import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 })
    tl.from(titleRef.current, { opacity: 0, y: 40, duration: 1.2, ease: 'power3.out' })
      .from(subtitleRef.current, { opacity: 0, y: 20, duration: 0.9, ease: 'power2.out' }, '-=0.6')
      .from(scrollRef.current, { opacity: 0, duration: 0.8 }, '-=0.3')
  }, [])

  return (
    <section
      id="section-1"
      className="section relative flex flex-col items-center justify-center"
      style={{ height: '200vh' }}
    >
      {/* Contenido sticky centrado */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center w-full">
        {/* Glow detrás del altavoz */}
        <div
          className="absolute rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, #ff6b35 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Texto superior */}
        <div className="text-center mt-[38vh]">
          <p className="text-xs tracking-[0.4em] text-gray-500 uppercase mb-4 font-space">
            Premium Bluetooth Speaker
          </p>

          <h1
            ref={titleRef}
            className="font-space font-bold text-white leading-none mb-6"
            style={{ fontSize: 'clamp(4rem, 10vw, 9rem)', letterSpacing: '-0.02em' }}
          >
            Nova<span style={{ color: '#ff6b35' }}>Pulse</span>
          </h1>

          <p
            ref={subtitleRef}
            className="font-space font-light text-gray-300 text-xl md:text-2xl tracking-wide"
          >
            Sound that moves you
          </p>
        </div>

        {/* Scroll indicator */}
        <div
          ref={scrollRef}
          className="absolute bottom-12 flex flex-col items-center gap-3"
        >
          <span className="text-xs tracking-[0.3em] text-gray-600 uppercase font-space">Scroll</span>
          <div className="scroll-bounce w-px h-12 bg-gradient-to-b from-gray-600 to-transparent" />
        </div>
      </div>
    </section>
  )
}
