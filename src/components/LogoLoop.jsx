import { motion, useAnimationFrame, useMotionValue, useMotionValueEvent } from 'framer-motion'
import { useLayoutEffect, useMemo, useRef } from 'react'

const LOGOS = [
  { name: 'Aurora', color: '/logos/aurora-color.svg', gray: '/logos/aurora-gray.svg' },
  { name: 'Lumen', color: '/logos/lumen-color.svg', gray: '/logos/lumen-gray.svg' },
  { name: 'Orbit', color: '/logos/orbit-color.svg', gray: '/logos/orbit-gray.svg' },
  { name: 'Pulse', color: '/logos/pulse-color.svg', gray: '/logos/pulse-gray.svg' },
  { name: 'Quant', color: '/logos/quant-color.svg', gray: '/logos/quant-gray.svg' },
  { name: 'Vertex', color: '/logos/vertex-color.svg', gray: '/logos/vertex-gray.svg' },
]

export const LogoLoop = () => {
  const baseX = useMotionValue(0)
  const speedValue = useMotionValue(1)
  const speedRef = useRef(1)
  const trackRef = useRef(null)
  const widthRef = useRef(0)

  const duplicatedLogos = useMemo(() => [...LOGOS, ...LOGOS], [])

  useLayoutEffect(() => {
    const trackEl = trackRef.current
    if (!trackEl) return

    const updateWidth = () => {
      widthRef.current = trackEl.scrollWidth / 2
    }

    updateWidth()

    const observer = new ResizeObserver(() => updateWidth())
    observer.observe(trackEl)

    return () => observer.disconnect()
  }, [])

  useMotionValueEvent(speedValue, 'change', (latest) => {
    speedRef.current = latest
  })

  useAnimationFrame((_, delta) => {
    const width = widthRef.current
    if (!width) return

    const baseVelocity = 55 // px per second
    const moveBy = baseVelocity * (delta / 1000) * speedRef.current
    let nextX = baseX.get() - moveBy

    if (Math.abs(nextX) >= width) {
      nextX += width
    }

    baseX.set(nextX)
  })

  return (
    <section className="w-full rounded-[2.5rem] bg-white px-6 py-10 shadow-[0_30px_80px_rgba(15,23,42,0.12)] ring-1 ring-black/5">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Alliance Network</p>
        <p className="text-base font-medium text-slate-600">Loved by global fintech and enterprise leaders</p>
      </div>

      <motion.div
        className="group/logo mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white"
        style={{ '--loop-speed': speedValue }}
        whileHover={{ '--loop-speed': 0.5 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          ref={trackRef}
          className="flex items-center gap-12 px-12 py-6"
          style={{ x: baseX }}
        >
          {duplicatedLogos.map((logo, index) => (
            <div key={`${logo.name}-${index}`} className="group relative flex h-16 w-32 items-center justify-center">
              <img
                src={logo.gray}
                alt={`${logo.name} monochrome logo`}
                className="h-12 w-auto opacity-100 transition-opacity duration-300 group-hover:opacity-0"
                loading="lazy"
              />
              <img
                src={logo.color}
                alt={`${logo.name} color logo`}
                className="absolute h-12 w-auto opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

