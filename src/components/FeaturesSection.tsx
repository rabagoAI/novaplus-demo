import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
      </svg>
    ),
    label: 'Incredible Sound',
    desc: '40W peak power with custom-tuned DSP for studio-quality audio anywhere.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M3.75 18h15A2.25 2.25 0 0021 15.75v-6a2.25 2.25 0 00-2.25-2.25h-15A2.25 2.25 0 001.5 9.75v6A2.25 2.25 0 003.75 18z" />
      </svg>
    ),
    label: '20h Battery',
    desc: 'All-day playback on a single charge. Quick charge gives 3h in 15 minutes.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
      </svg>
    ),
    label: 'IPX7 Waterproof',
    desc: 'Submersible up to 1m for 30 minutes. Built for pool, beach and beyond.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z" />
      </svg>
    ),
    label: 'Bluetooth 5.3',
    desc: '30m range with multipoint connection. Pair two devices simultaneously.',
  },
]

export default function FeaturesSection() {
  const cardsRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(titleRef.current,
      { opacity: 0, x: 60 },
      {
        opacity: 1, x: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#section-4',
          start: 'top 60%',
          toggleActions: 'play none none reverse',
        },
      }
    )

    const cards = cardsRef.current?.querySelectorAll('.feature-card')
    if (cards) {
      gsap.fromTo(cards,
        { opacity: 0, x: 50 },
        {
          opacity: 1, x: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#section-4',
            start: 'top 55%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }
  }, [])

  return (
    <section
      id="section-4"
      className="section relative"
      style={{ height: '200vh' }}
    >
      <div className="sticky top-0 h-screen flex items-center justify-end pr-[6vw] md:pr-[8vw]">
        <div className="relative z-10 max-w-md w-full">
          {/* Encabezado */}
          <div ref={titleRef} className="mb-10">
            <div className="h-px mb-5" style={{ width: '40px', background: '#ff6b35' }} />
            <p className="text-xs tracking-[0.35em] text-gray-500 uppercase mb-3 font-space">
              Features
            </p>
            <h2
              className="font-space font-bold text-white leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            >
              Everything you<br />
              <span style={{ color: '#ff6b35' }}>need. Nothing</span><br />
              you don't.
            </h2>
          </div>

          {/* Cards */}
          <div ref={cardsRef} className="grid grid-cols-1 gap-4">
            {features.map((f) => (
              <div
                key={f.label}
                className="feature-card flex gap-4 p-4 rounded-xl border border-white/5 bg-white/3 cursor-default"
                style={{ backdropFilter: 'blur(10px)', backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(255,107,53,0.15)', color: '#ff6b35' }}
                >
                  {f.icon}
                </div>
                <div>
                  <p className="font-space font-semibold text-white text-sm mb-0.5">{f.label}</p>
                  <p className="font-space font-light text-gray-500 text-xs leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
