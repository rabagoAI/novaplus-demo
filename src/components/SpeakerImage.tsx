import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const IMAGE_KEYS = ['front', 'left34', 'right34', 'side', 'top', 'cap'] as const
type ImageKey = typeof IMAGE_KEYS[number]

const IMAGE_SRCS: Record<ImageKey, string> = {
  front:   '/images/speaker-front.jpeg',
  left34:  '/images/speaker-34left.jpeg',
  right34: '/images/speaker-34right.jpeg',
  side:    '/images/speaker-side.jpeg',
  top:     '/images/speaker-top.jpeg',
  cap:     '/images/speaker-cap.jpeg',
}

async function removeWhite(src: string): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const maxW = 1000
      const scale = Math.min(1, maxW / img.naturalWidth)
      const w = Math.round(img.naturalWidth * scale)
      const h = Math.round(img.naturalHeight * scale)
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0, w, h)
      const imageData = ctx.getImageData(0, 0, w, h)
      const d = imageData.data
      const LOW = 150
      const RANGE = 255 - LOW
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2]
        if (r > LOW && g > LOW && b > LOW) {
          const brightness = Math.max(r, g, b)
          const t = (brightness - LOW) / RANGE
          d[i + 3] = Math.round(Math.max(0, 1 - t * 1.5) * 255)
        }
      }
      ctx.putImageData(imageData, 0, 0)
      canvas.toBlob(blob => resolve(blob ? URL.createObjectURL(blob) : src), 'image/png')
    }
    img.src = src
  })
}

// El wrapper se renderiza como div absoluto dentro de un sticky container en App.tsx
// — de esta forma queda en el mismo stacking context que las secciones
export default function SpeakerImage() {
  const [processedSrcs, setProcessedSrcs] = useState<Partial<Record<ImageKey, string>>>({})
  const wrapperRef = useRef<HTMLDivElement>(null)
  const imgRefs    = useRef<Partial<Record<ImageKey, HTMLImageElement | null>>>({})

  useEffect(() => {
    let cancelled = false
    Promise.all(IMAGE_KEYS.map(async key => [key, await removeWhite(IMAGE_SRCS[key])] as [ImageKey, string]))
      .then(entries => { if (!cancelled) setProcessedSrcs(Object.fromEntries(entries)) })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (Object.keys(processedSrcs).length < IMAGE_KEYS.length) return
    const imgs = imgRefs.current
    const wrapper = wrapperRef.current
    if (!wrapper) return

    IMAGE_KEYS.forEach(k => { const el = imgs[k]; if (el) gsap.set(el, { opacity: k === 'front' ? 1 : 0 }) })

    const showOnly = (key: ImageKey, dur = 0.7) => {
      IMAGE_KEYS.forEach(k => { const el = imgs[k]; if (el) gsap.to(el, { opacity: k === key ? 1 : 0, duration: dur, ease: 'power2.inOut' }) })
    }

    gsap.to(wrapper, { y: -16, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })

    ScrollTrigger.create({ trigger: '#section-2', start: 'top 70%', onEnter: () => showOnly('right34'), onLeaveBack: () => showOnly('front') })
    ScrollTrigger.create({ trigger: '#section-2', start: '40% center', onEnter: () => showOnly('left34'), onLeaveBack: () => showOnly('right34') })
    ScrollTrigger.create({ trigger: '#section-2', start: '75% center', onEnter: () => showOnly('side'), onLeaveBack: () => showOnly('left34') })
    ScrollTrigger.create({ trigger: '#section-3', start: 'top 60%', onEnter: () => showOnly('cap'), onLeaveBack: () => showOnly('side') })

    gsap.fromTo(wrapper, { scale: 1 }, { scale: 1.3, ease: 'none', scrollTrigger: { trigger: '#section-3', start: 'top bottom', end: '40% center', scrub: 1.5 } })
    gsap.to(wrapper, { scale: 1, ease: 'none', scrollTrigger: { trigger: '#section-3', start: '70% center', end: 'bottom top', scrub: 1.5 } })

    ScrollTrigger.create({ trigger: '#section-4', start: 'top 70%', onEnter: () => showOnly('left34'), onLeaveBack: () => showOnly('cap') })
    gsap.to(wrapper, { x: '-27vw', ease: 'none', scrollTrigger: { trigger: '#section-4', start: 'top bottom', end: '30% center', scrub: 1.5 } })
    gsap.to(wrapper, { x: 0, ease: 'none', scrollTrigger: { trigger: '#section-4', start: '80% center', end: 'bottom top', scrub: 1.5 } })

    ScrollTrigger.create({ trigger: '#section-5', start: 'top 70%', onEnter: () => showOnly('front'), onLeaveBack: () => showOnly('left34') })

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()) }
  }, [processedSrcs])

  return (
    // Contenedor viewport dentro del sticky wrapper de App.tsx
    <div style={{ width: '100vw', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
      <div ref={wrapperRef} style={{ position: 'relative', width: 'clamp(300px, 46vw, 700px)', aspectRatio: '4/3' }}>
        {IMAGE_KEYS.map(key =>
          processedSrcs[key] ? (
            <img
              key={key}
              src={processedSrcs[key]}
              alt="NovaPulse speaker"
              ref={el => { imgRefs.current[key] = el }}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', userSelect: 'none' }}
            />
          ) : null
        )}
        {/* Glow naranja inferior */}
        <div style={{ position: 'absolute', bottom: '-8%', left: '50%', transform: 'translateX(-50%)', width: '55%', height: '36px', background: 'radial-gradient(ellipse, rgba(255,107,53,0.4) 0%, transparent 70%)', filter: 'blur(14px)' }} />
      </div>
    </div>
  )
}
