import { useEffect, useRef, type RefObject } from 'react'
import '../rose-petals.css'

const tau = Math.PI * 2

function makePetals(count: number, portrait: boolean) {
  return Array.from({ length: count }, (_, i) => {
    const left = i % 2 === 0
    const depth = Math.random()
    return {
      left,
      delay: .24 + (left ? 0 : .14) + Math.random() ** 2.3 * 3.3,
      period: 4.4 + Math.random() * .65,
      originY: .70 + Math.random() * .055,
      reach: portrait ? .09 + Math.random() * .22 : .18 + Math.random() * .77,
      lift: portrait ? .58 + Math.random() * 1.25 : .63 + Math.random() * 1.66,
      settle: .28 + Math.random() * .24,
      size: 5 + 14 * depth,
      opacity: .54 + depth * .37,
      phase: Math.random() * tau,
      flutter: 3 + Math.random() * 4,
      spin: (Math.random() - .5) * 5,
      life: 2.85 + Math.random() * 1.35,
    }
  })
}

export function RosePetals({range, portrait = false}: {
  range: RefObject<HTMLSpanElement | null>
  portrait?: boolean
}) {
  const surface = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = surface.current
    const area = range.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || !area) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const count = portrait ? 26 : window.innerWidth < 641 ? 124 : 208
    const petals = makePetals(count, portrait)
    // Rasterize the layered SVG once, then reuse the tiny stamp for every fold.
    const stamp = document.createElement('canvas')
    stamp.width = stamp.height = 56
    const image = new Image()
    let ready = false
    const visible = new Set<Element>()
    let elapsed = 0
    let previousTime: number | undefined
    let frame = 0
    let width = 0
    let height = 0
    let ratio = 1

    function resize() {
      if (!canvas) return
      width = canvas.clientWidth
      height = canvas.clientHeight
      ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
    }

    function draw(now: number) {
      if (!context) return
      frame = 0
      if (previousTime !== undefined) elapsed += (now - previousTime) / 1000
      previousTime = now
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      context.clearRect(0, 0, width, height)

      for (const p of petals) {
        // Recycle only after this petal has faded, so adjacent waves can overlap.
        const age = (elapsed - p.delay) % p.period
        if (age <= 0 || age >= p.life) continue

        // A quick inward toss loses horizontal speed as gravity takes over.
        const drag = (1 - Math.exp(-1.9 * age)) / 1.9
        const flutter = age * p.flutter + p.phase
        const drift = Math.sin(flutter) * Math.min(age, 1) * 8
        const travel = width * (-.022 + p.reach * 1.9 * drag) + drift
        const x = p.left ? travel : width - travel
        const y = height * (p.originY - p.lift * drag + p.settle * (age - drag))
        if (y < -24 || y > height + 24) continue

        const tilt = p.phase + p.spin * drag + .64 * Math.sin(flutter)
        const fold = Math.cos(flutter)
        const size = p.size * (portrait ? .55 : width < 641 ? .77 : 1)
        const across = size * (.16 + .84 * Math.abs(fold)) * Math.sign(fold)
        const cos = Math.cos(tilt), sin = Math.sin(tilt)
        context.globalAlpha = p.opacity * Math.min(1, age / .12, (p.life - age) / .68)
        context.setTransform(ratio * across * cos, ratio * across * sin,
          -ratio * size * sin, ratio * size * cos, ratio * x, ratio * y)
        context.drawImage(stamp, -.5, -.5, 1, 1)
      }
      frame = requestAnimationFrame(draw)
    }

    function sync() {
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      previousTime = undefined
      if (motion.matches) {
        elapsed = 0
        context?.setTransform(1, 0, 0, 1, 0, 0)
        context?.clearRect(0, 0, width * ratio, height * ratio)
      } else if (ready && visible.size === 2 && !document.hidden) {
        frame = requestAnimationFrame(draw)
      }
    }

    // Both the canvas and its chapter's unpinned scroll range must be on screen.
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      sync()
    })
    observer.observe(area)
    observer.observe(canvas)
    const sizes = new ResizeObserver(resize)
    sizes.observe(canvas)
    resize()
    document.addEventListener('visibilitychange', sync)
    motion.addEventListener('change', sync)
    image.onload = () => {
      stamp.getContext('2d')?.drawImage(image, 0, 0, 56, 56)
      ready = true
      sync()
    }
    image.src = '/assets/botanical/rose-petal.svg'
    return () => {
      image.onload = null
      observer.disconnect()
      sizes.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', sync)
      motion.removeEventListener('change', sync)
    }
  }, [range, portrait])

  return <canvas ref={surface} className="rose-petals" aria-hidden="true"/>
}
