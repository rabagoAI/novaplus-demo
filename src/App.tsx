import { useSmoothScroll } from './hooks/useScrollAnimation'
import SpeakerImage from './components/SpeakerImage'
import Hero from './components/Hero'
import RotationSection from './components/RotationSection'
import ZoomSection from './components/ZoomSection'
import FeaturesSection from './components/FeaturesSection'
import CTASection from './components/CTASection'

export default function App() {
  useSmoothScroll()

  return (
    <>
      {/* Navegación — fixed, por encima de todo */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-6">
        <span
          className="font-space font-bold text-white text-lg tracking-tight"
          style={{ letterSpacing: '-0.02em' }}
        >
          Nova<span style={{ color: '#ff6b35' }}>Pulse</span>
        </span>
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Sound',    href: '#section-3' },
            { label: 'Design',   href: '#section-2' },
            { label: 'Features', href: '#section-4' },
            { label: 'Buy',      href: '#section-5' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-space text-xs text-gray-500 hover:text-white transition-colors duration-200 tracking-[0.1em] uppercase"
            >
              {label}
            </a>
          ))}
        </div>
        <button
          className="font-space text-xs tracking-[0.15em] uppercase px-5 py-2.5 rounded-full text-white"
          style={{ background: 'rgba(255,107,53,0.15)', border: '1px solid rgba(255,107,53,0.3)' }}
        >
          Buy €299
        </button>
      </nav>

      {/* Secciones + altavoz sticky en el mismo stacking context */}
      <main style={{ background: '#0a0a0a', position: 'relative' }}>

        {/*
          Sticky speaker wrapper:
          - height: 0 → no ocupa espacio en el flujo
          - position: sticky top: 0 → se queda pegado al top
          - z-index: 1 → por DEBAJO de las secciones (z-index: 20)
          - overflow: visible → el hijo de 100vh sobresale
          Soluciona el conflicto con el transform de Lenis:
          al estar dentro del elemento transformado, compite en
          el mismo stacking context que las secciones.
        */}
        <div
          style={{
            position: 'sticky',
            top: 0,
            height: 0,
            zIndex: 1,
            overflow: 'visible',
            pointerEvents: 'none',
          }}
        >
          <SpeakerImage />
        </div>

        <Hero />
        <RotationSection />
        <ZoomSection />
        <FeaturesSection />
        <CTASection />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5" style={{ background: '#0a0a0a' }}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-space font-bold text-white">
            Nova<span style={{ color: '#ff6b35' }}>Pulse</span>
          </span>
          <p className="font-space text-xs text-gray-700">
            © 2026 NovaPulse Audio. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Support'].map((link) => (
              <a
                key={link}
                href="#"
                className="font-space text-xs text-gray-700 hover:text-gray-400 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}
