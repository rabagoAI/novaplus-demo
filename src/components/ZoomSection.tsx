import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ZoomSection() {
  const textRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    gsap.from(textRef.current, {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#section-3',
        start: 'top 55%',
        toggleActions: 'play none none reverse',
      },
    })

    // Contador animado
    const obj = { val: 0 }
    gsap.to(obj, {
      val: 40,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => setCount(Math.round(obj.val)),
      scrollTrigger: {
        trigger: '#section-3',
        start: 'top 50%',
        toggleActions: 'play none none reverse',
      },
    })
  }, [])

  return (
    <section
      id="section-3"
      className="section relative"
      style={{ height: '200vh', zIndex: 20 }}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
        <div ref={textRef} className="text-center relative z-10">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border font-space text-xs tracking-widest uppercase"
            style={{ borderColor: 'rgba(255,107,53,0.3)', color: '#ff6b35' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Pure audio power
          </div>

          {/* Número enorme */}
          <div className="flex items-end justify-center gap-1 mb-4">
            <span
              ref={counterRef}
              className="font-space font-bold leading-none tabular-nums"
              style={{
                fontSize: 'clamp(6rem, 18vw, 16rem)',
                color: '#ff6b35',
                textShadow: '0 0 80px rgba(255,107,53,0.4)',
              }}
            >
              {count}
            </span>
            <span
              className="font-space font-light text-white mb-6"
              style={{ fontSize: 'clamp(2rem, 5vw, 5rem)' }}
            >
              W
            </span>
          </div>

          <p className="font-space font-bold text-white tracking-tight" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
            of pure sound
          </p>

          <p className="text-gray-500 mt-4 max-w-sm mx-auto text-sm leading-relaxed font-space font-light">
            Dual passive radiators and a custom-tuned DSP deliver room-filling sound from a palm-sized package.
          </p>
        </div>

        {/* Líneas decorativas */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="absolute opacity-5"
              style={{
                width: `${200 + i * 120}px`,
                height: `${200 + i * 120}px`,
                border: '1px solid #ff6b35',
                borderRadius: '50%',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
