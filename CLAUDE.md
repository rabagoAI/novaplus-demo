# NovaPulse — Landing Page Premium

Landing page de producto al estilo Apple/Bose para el altavoz bluetooth "NovaPulse". Scroll storytelling donde el altavoz es el protagonista visual.

## Stack

| Capa | Tecnología | Versión |
|---|---|---|
| Frontend | React | 19 |
| Build | Vite | 8 |
| Tipado | TypeScript | 6 |
| Estilos | Tailwind CSS | v4 |
| Animaciones | GSAP + ScrollTrigger | 3.15 |
| Smooth scroll | @studio-freight/lenis | 1.0.42 |
| 3D (no usado) | Three.js | 0.184 |
| Fuente | Space Grotesk (Google Fonts) | — |

## Estructura

```
novaplus-demo/
├── public/
│   └── images/           # Fotos reales del altavoz (6 ángulos)
│       ├── speaker-front.jpeg
│       ├── speaker-34left.jpeg
│       ├── speaker-34right.jpeg
│       ├── speaker-side.jpeg
│       ├── speaker-top.jpeg
│       └── speaker-cap.jpeg
├── src/
│   ├── components/
│   │   ├── SpeakerImage.tsx   # Imagen real + eliminación fondo blanco por Canvas
│   │   ├── Hero.tsx           # Sección 1 — título arriba, altavoz centro, subtítulo abajo
│   │   ├── RotationSection.tsx # Sección 2 — texto izquierda, altavoz rota (cross-fade)
│   │   ├── ZoomSection.tsx    # Sección 3 — contador "40W", zoom al cap circular
│   │   ├── FeaturesSection.tsx # Sección 4 — altavoz izquierda, 4 features derecha
│   │   └── CTASection.tsx     # Sección 5 — €299 arriba, CTA abajo
│   ├── hooks/
│   │   └── useScrollAnimation.ts  # Inicializa Lenis y lo conecta con GSAP ticker
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   └── vite-env.d.ts
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── postcss.config.js
```

## Colores

| Token | Hex | Uso |
|---|---|---|
| `nova-black` | `#0a0a0a` | Fondo general |
| `nova-orange` | `#ff6b35` | Acento, CTAs, textos destacados |
| `nova-anthracite` | `#2a2a2a` | Referencia color altavoz |

## Arquitectura de scroll storytelling

### Problema de stacking context (resuelto)

Lenis aplica `transform: translateY()` al body en cada frame, creando un stacking context. Los elementos `position: fixed` quedan en el ICB (fuera del stacking context del body) y ganan en z-index a cualquier sección, aunque tengan z-index mayor.

**Solución**: el altavoz usa `position: sticky; height: 0; overflow: visible; z-index: 1` en lugar de `position: fixed`. De esta forma compite en el mismo stacking context que las secciones (z-index: 20), que lo superan correctamente.

```tsx
// App.tsx — patrón sticky speaker
<div style={{ position: 'sticky', top: 0, height: 0, zIndex: 1, overflow: 'visible' }}>
  <SpeakerImage />   // renderiza un div 100vw × 100vh que desborda el wrapper
</div>
<Hero />            // z-index: 20 — siempre por encima del altavoz
```

### Eliminación de fondo blanco (Canvas API)

Las fotos tienen fondo blanco. `mix-blend-mode: multiply` no funciona sobre fondo negro. Se usa Canvas 2D para procesar cada imagen al montar:

- Píxeles con los 3 canales > 150 (neutros/claros) → alpha reducido proporcionalmente
- Fórmula: `alpha = max(0, 1 - t * 1.5)` donde `t = (brightness - 150) / 105`
- El cuerpo oscuro del altavoz (~42,42,42) no supera el umbral → intacto

### Secciones — cada una tiene 200vh para dar tiempo a las animaciones

| Sección | Scroll trigger | Imagen activa | Animación GSAP |
|---|---|---|---|
| Hero | — | `front` | Flotación idle (bob) |
| Rotation | top 70% / 40% center / 75% center | `right34` → `left34` → `side` | Cross-fade entre ángulos |
| Zoom | top 60% | `cap` | Scale 1→1.3 (scrub) |
| Features | top 70% | `left34` | translateX –27vw (scrub) |
| CTA | top 70% | `front` | Vuelve a centro |

## Estado actual

- [x] Build sin errores (`npm run build`)
- [x] Fondo blanco eliminado por Canvas API
- [x] Stacking context de Lenis resuelto con sticky pattern
- [x] Todas las secciones con texto visible sobre el altavoz
- [x] Hero: título arriba + subtítulo abajo (sin solapamiento)
- [x] Rotation: "Crafted for perfection" + altavoz 3/4 lateral
- [x] Zoom: contador 40W animado + vista cap circular
- [x] Features: layout izquierda/derecha perfectamente separado
- [x] CTA: precio arriba + botón abajo (sin solapamiento)
- [ ] Despliegue en Vercel (pendiente — subir a GitHub primero)

## Comandos

```bash
npm run dev      # Servidor de desarrollo (http://localhost:5173)
npm run build    # Build de producción → dist/
npm run preview  # Preview del build
```

## Notas técnicas

- `SpeakerModel.tsx` existe pero **no se usa** — era el modelo Three.js generativo inicial, sustituido por las fotos reales. Se puede eliminar.
- Tailwind v4 requiere `@tailwindcss/postcss` en lugar de `tailwindcss` directo en `postcss.config.js`.
- Las imágenes originales con nombres largos siguen en `public/images/` junto a las copias renombradas — se pueden borrar las originales antes del deploy.
- El canvas processing se ejecuta al montar el componente (~1-2s). Durante ese tiempo el altavoz no es visible (carga progresiva).
