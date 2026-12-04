import { useEffect, useState, type CSSProperties, type RefObject } from 'react'
import '../rose-petals.css'

const paths = [
  {left: 7, size: 24, sway: 38, duration: 13, phase: 4, opacity: .57},
  {left: 89, size: 29, sway: -34, duration: 15, phase: 9, opacity: .55},
  {left: 19, size: 13, sway: -21, duration: 16, phase: 13, opacity: .47},
  {left: 79, size: 17, sway: 25, duration: 17, phase: 11, opacity: .48},
  {left: 3, size: 11, sway: 22, duration: 12, phase: 8, opacity: .43},
  {left: 95, size: 15, sway: -27, duration: 13, phase: 2, opacity: .51},
  {left: 13, size: 21, sway: 29, duration: 18, phase: 11, opacity: .54},
  {left: 87, size: 14, sway: 25, duration: 16, phase: 14, opacity: .42},
  {left: 29, size: 10, sway: -21, duration: 17, phase: 4, opacity: .37},
  {left: 66, size: 13, sway: 36, duration: 18, phase: 10, opacity: .37},
  {left: 9, size: 14, sway: 32, duration: 14, phase: 11, opacity: .47},
  {left: 94, size: 22, sway: -25, duration: 16, phase: 14, opacity: .54},
  {left: 24, size: 23, sway: 45, duration: 19, phase: 10, opacity: .47},
  {left: 72, size: 23, sway: 42, duration: 15, phase: 5, opacity: .47},
  {left: 34, size: 15, sway: -24, duration: 18, phase: 13, opacity: .36},
  {left: 58, size: 11, sway: 36, duration: 20, phase: 5, opacity: .33},
  {left: 83, size: 19, sway: -41, duration: 16, phase: 7, opacity: .46},
  {left: 16, size: 9, sway: 30, duration: 19, phase: 17, opacity: .4}
]

// Stagger each group across lanes and phases so the denser petals fall separately.
const extraPaths = Array.from({length: 36}, (_, index)=>{
  const lane = (index * 29) % 37 / 37
  const inCenter = index % 6 === 5
  const duration = 12 + (index * 7) % 10
  return {
    left: inCenter ? 38 + 24 * lane : lane < .5 ? 2 + 61 * lane : 66 + 62 * (lane - .5),
    size: inCenter ? 7 + index % 6 : 8 + (index * 11) % 16,
    sway: (index % 2 === 0 ? 1 : -1) * (15 + (index * 13) % 28),
    duration,
    phase: duration * (((index * 17) % 37 + .5) / 37),
    opacity: inCenter ? .29 : .37 + ((index * 7) % 15) / 100
  }
})
const petalPaths = [...paths, ...extraPaths]

export function RosePetals({range}: {range: RefObject<HTMLSpanElement | null>}) {
  const [visible, setVisible] = useState(false)

  useEffect(()=>{
    const area = range.current
    if (!area || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting), {threshold: .01})
    observer.observe(area)
    return ()=>observer.disconnect()
  },[range])

  return <div className="rose-petals" data-visible={visible} aria-hidden="true">
    {petalPaths.map(({left,size,sway,duration,phase,opacity},i)=><span className="rose-petal" key={i} style={{
      '--petal-left': `${left}%`,
      '--petal-size': `${size}px`,
      '--petal-sway': `${sway}px`,
      '--petal-duration': `${duration}s`,
      '--petal-phase': `${-phase}s`,
      '--petal-opacity': opacity,
      '--petal-turn': i % 2 === 0 ? 1 : -1
    } as CSSProperties}><i/></span>)}
  </div>
}
