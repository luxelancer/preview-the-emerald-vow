import { useEffect, useRef, type RefObject } from 'react'
import { RosePetals } from './RosePetals'

const quarters = [0, 90, 180, 270]

export function FiligreePortrait({src, name, range}: {src: string; name: string; range: RefObject<HTMLSpanElement | null>}) {
  const frame = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = frame.current
    if (!element || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      element.classList.toggle('in-view', entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div className="portrait-frame" ref={frame}>
    <img src={src} alt={name} width="460" height="600" loading="lazy"/>
    <RosePetals range={range} portrait/>
    <svg className="portrait-filigree" viewBox="-116 -116 232 232" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <circle r="83" strokeWidth="1.6"/>
      <circle r="87" className="filigree-copper" strokeWidth=".85"/>
      {quarters.map(angle => <g key={angle} transform={`rotate(${angle})`}>
        <path className="filigree-copper" strokeWidth="1.5" d="M-30-81C-24-96-11-96 0-113 11-96 24-96 30-81M-24-84Q-11-91 0-106 11-91 24-84"/>
        <path d="M0-88C-9-92-6-99 0-103 6-99 9-92 0-88ZM0-90v-7"/>
        {[-1, 1].map(side => <g key={side} transform={`scale(${side} 1)`}>
          <path d="M6-88q7-3 8-11 7 2 2 9m6 3q13-3 15-13 1-5-3-5-4 0-3 4 1 2 3 1"/>
          <path className="filigree-copper" d="M29-84q19-3 22-16 1-5-3-5-4 0-3 4 1 2 3 0"/>
          <circle cx="39" cy="-91" r="1.4" fill="currentColor" stroke="none"/>
        </g>)}
        <g transform="rotate(45)">
          <path strokeWidth="1.2" d="M-15-85-11-99Q0-94 11-99l4 14M-10-86l2-8 8 4 8-4 2 8"/>
          <circle cy="-103" r="1.3" fill="currentColor" stroke="none"/>
        </g>
      </g>)}
    </svg>
  </div>
}
