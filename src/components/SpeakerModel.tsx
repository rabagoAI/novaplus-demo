import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Crea la textura de grille (tela acústica) usando Canvas 2D
function createGrilleTexture(): THREE.CanvasTexture {
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!

  ctx.fillStyle = '#1a1a1a'
  ctx.fillRect(0, 0, size, size)

  const dotRadius = 2.5
  const spacing = 10
  ctx.fillStyle = '#333333'

  for (let y = spacing / 2; y < size; y += spacing) {
    const offset = ((y / spacing) % 2 === 0) ? 0 : spacing / 2
    for (let x = spacing / 2 + offset; x < size + spacing; x += spacing) {
      ctx.beginPath()
      ctx.arc(x, y, dotRadius, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  return new THREE.CanvasTexture(canvas)
}

// Construye el mesh completo del altavoz
function buildSpeaker(): THREE.Group {
  const group = new THREE.Group()

  const matBody = new THREE.MeshStandardMaterial({
    color: 0x2a2a2a,
    roughness: 0.85,
    metalness: 0.1,
  })

  const matCap = new THREE.MeshStandardMaterial({
    color: 0x222222,
    roughness: 0.7,
    metalness: 0.3,
  })

  const matGrille = new THREE.MeshStandardMaterial({
    map: createGrilleTexture(),
    roughness: 0.95,
    metalness: 0.0,
  })

  const matButton = new THREE.MeshStandardMaterial({
    color: 0x444444,
    roughness: 0.6,
    metalness: 0.4,
  })

  const matLogo = new THREE.MeshStandardMaterial({
    color: 0xff6b35,
    roughness: 0.5,
    metalness: 0.2,
    emissive: 0xff4400,
    emissiveIntensity: 0.3,
  })

  // ── Cuerpo principal (cápsula horizontal) ──────────────────────────
  const bodyGeo = new THREE.CapsuleGeometry(0.55, 2.2, 16, 32)
  bodyGeo.rotateZ(Math.PI / 2)
  const body = new THREE.Mesh(bodyGeo, matBody)
  group.add(body)

  // ── Panel frontal con textura grille ──────────────────────────────
  const grilleGeo = new THREE.CylinderGeometry(0.54, 0.54, 2.0, 48, 1, true)
  const grille = new THREE.Mesh(grilleGeo, matGrille)
  grille.rotation.z = Math.PI / 2
  grille.rotation.y = Math.PI / 2
  group.add(grille)

  // ── Caps laterales ─────────────────────────────────────────────────
  const capGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.12, 32)
  const capL = new THREE.Mesh(capGeo, matCap)
  capL.rotation.z = Math.PI / 2
  capL.position.x = -1.22
  const capR = capL.clone()
  capR.position.x = 1.22
  group.add(capL, capR)

  // ── Anillo decorativo en caps ──────────────────────────────────────
  const ringGeo = new THREE.TorusGeometry(0.42, 0.025, 8, 48)
  const ringL = new THREE.Mesh(ringGeo, matLogo)
  ringL.rotation.y = Math.PI / 2
  ringL.position.x = -1.26
  const ringR = ringL.clone()
  ringR.position.x = 1.26
  group.add(ringL, ringR)

  // ── Botones superiores ─────────────────────────────────────────────
  const btnPositions = [-0.45, -0.1, 0.25, 0.6]
  btnPositions.forEach((xPos, i) => {
    const btnGeo = new THREE.SphereGeometry(0.075, 12, 8)
    const btn = new THREE.Mesh(btnGeo, i === 0 ? matLogo : matButton)
    btn.position.set(xPos, 0.6, 0)
    btn.scale.y = 0.45
    group.add(btn)
  })

  // ── Logo NovaPulse (pequeño cilindro plano) ────────────────────────
  const logoGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.02, 24)
  const logo = new THREE.Mesh(logoGeo, matLogo)
  logo.position.set(0.85, 0.62, 0)
  logo.rotation.x = Math.PI / 2
  group.add(logo)

  // ── Pie de soporte (semiesfera aplastada) ──────────────────────────
  const standGeo = new THREE.CylinderGeometry(0.28, 0.35, 0.12, 24)
  const stand = new THREE.Mesh(standGeo, matCap)
  stand.position.y = -0.62
  group.add(stand)

  return group
}

export default function SpeakerModel() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // ── Renderer ───────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.shadowMap.enabled = true
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    renderer.domElement.id = 'three-canvas'
    renderer.domElement.style.position = 'fixed'
    renderer.domElement.style.top = '0'
    renderer.domElement.style.left = '0'
    renderer.domElement.style.zIndex = '0'
    renderer.domElement.style.pointerEvents = 'none'
    document.body.prepend(renderer.domElement)

    // ── Escena y cámara ────────────────────────────────────────────────
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.set(0, 0, 5.5)

    // ── Iluminación ────────────────────────────────────────────────────
    const ambient = new THREE.AmbientLight(0xffffff, 0.3)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2)
    keyLight.position.set(3, 4, 5)
    scene.add(keyLight)

    const orangeLight = new THREE.PointLight(0xff6b35, 2.5, 8)
    orangeLight.position.set(0, -2.5, 2)
    scene.add(orangeLight)

    const rimLight = new THREE.DirectionalLight(0x4488ff, 0.4)
    rimLight.position.set(-3, 1, -2)
    scene.add(rimLight)

    // ── Modelo ─────────────────────────────────────────────────────────
    const speaker = buildSpeaker()
    scene.add(speaker)

    // ── Estado animado ─────────────────────────────────────────────────
    const state = {
      rotY: 0,
      posY: 0,
      camZ: 5.5,
      orangeIntensity: 2.5,
      speakerX: 0,
    }

    // ── Animación idle (bob suave) ─────────────────────────────────────
    gsap.to(state, {
      posY: 0.12,
      duration: 2,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
    })

    // ── ScrollTrigger: Sección 2 – rotación 360° ──────────────────────
    gsap.to(state, {
      rotY: Math.PI * 2,
      scrollTrigger: {
        trigger: '#section-2',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    })

    // ── ScrollTrigger: Sección 3 – zoom + luz naranja ─────────────────
    gsap.to(state, {
      camZ: 3.2,
      orangeIntensity: 6,
      scrollTrigger: {
        trigger: '#section-3',
        start: 'top bottom',
        end: '30% center',
        scrub: 1.5,
      },
    })
    // Zoom out al salir sección 3
    gsap.to(state, {
      camZ: 5.5,
      orangeIntensity: 2.5,
      scrollTrigger: {
        trigger: '#section-3',
        start: '70% center',
        end: 'bottom top',
        scrub: 1.5,
      },
    })

    // ── ScrollTrigger: Sección 4 – altavoz se mueve a la izquierda ────
    gsap.to(state, {
      speakerX: -2.2,
      scrollTrigger: {
        trigger: '#section-4',
        start: 'top bottom',
        end: '30% center',
        scrub: 1.5,
      },
    })
    gsap.to(state, {
      speakerX: 0,
      scrollTrigger: {
        trigger: '#section-4',
        start: '80% center',
        end: 'bottom top',
        scrub: 1.5,
      },
    })

    // ── ScrollTrigger: Sección 5 – vuelve al centro ───────────────────
    gsap.to(state, {
      camZ: 5.5,
      orangeIntensity: 1.5,
      speakerX: 0,
      scrollTrigger: {
        trigger: '#section-5',
        start: 'top bottom',
        end: '30% center',
        scrub: 1.5,
      },
    })

    // ── Render loop ────────────────────────────────────────────────────
    let animId: number
    const clock = new THREE.Clock()

    function animate() {
      animId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()

      speaker.rotation.y = state.rotY
      speaker.position.y = state.posY + Math.sin(elapsed * 0.8) * 0.03
      speaker.position.x = state.speakerX
      camera.position.z = state.camZ
      orangeLight.intensity = state.orangeIntensity

      renderer.render(scene, camera)
    }
    animate()

    // ── Resize ─────────────────────────────────────────────────────────
    function onResize() {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      renderer.domElement.remove()
      renderer.dispose()
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  // El canvas se inserta directamente en el body; este div es solo un mount point
  return <div ref={mountRef} style={{ display: 'none' }} />
}
