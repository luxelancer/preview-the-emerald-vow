import { useId } from 'react'

type IconName = 'hand'|'music'|'muted'|'right'|'left'|'down'|'envelope'|'heart'|'flower'|'calendar'|'gallery'|'feather'|'check'|'close'|'copy'|'share'|'replay'|'pin'|'clock'|'spark'|'expand'
const paths:Record<IconName,React.ReactNode> = {
 hand:<><path d="M9 13V6a1.4 1.4 0 0 1 2.8 0v5-1a1.4 1.4 0 0 1 2.8 0v1a1.3 1.3 0 0 1 2.6 0v1.2a1.3 1.3 0 0 1 2.6 0v4c0 3.8-2.1 5.8-5.4 5.8h-1.2c-2 0-3.8-1.4-5.2-3.5l-3.4-5a1.5 1.5 0 0 1 2.2-1.9L9 14"/><path d="M5.3 7a5 5 0 1 1 10 0"/></>,
 music:<><path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/></>,
 muted:<><path d="M9 17V5l11-2v9M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><path d="m16 16 5 5m0-5-5 5"/></>,
 right:<path d="M4 12h15m-6-6 6 6-6 6"/>,left:<path d="M20 12H5m6-6-6 6 6 6"/>,down:<path d="M12 3v17m-6-6 6 6 6-6"/>,
 envelope:<><rect x="2.5" y="5" width="19" height="14" rx="1.5"/><path d="m3 6 9 7 9-7"/></>,
 heart:<path d="M12 20 3.5 12C-2 5.5 7.5-.5 12 7c5-7.5 14-1.5 8.5 5Z"/>,
 flower:<>{[0,72,144,216,288].map(x=><path key={x} transform={'rotate('+x+' 12 12)'} d="M12 11C5 7 9 2 12 2s7 5 0 9Z"/>)}<circle cx="12" cy="12" r="2"/></>,
 calendar:<><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18m-13 5h2m4 0h2"/></>,
 gallery:<><rect x="2.5" y="4" width="19" height="16" rx="2"/><circle cx="8" cy="9" r="1.5"/><path d="m4 18 5-5 4 3 4-6 4 5"/></>,
 feather:<><path d="M4 21 17 7m-9 9C4 7 14 1 21 3c1 10-7 17-13 13Zm4-5h5"/></>,
 check:<path d="m4 12 5 5L20 6"/>,close:<path d="m5 5 14 14M19 5 5 19"/>,copy:<><rect x="8" y="7" width="12" height="15" rx="2"/><path d="M16 7V2H3v15h5"/></>,
 share:<><circle cx="18" cy="5" r="3"/><circle cx="5" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8 11 7-5m-7 7 7 5"/></>,
 replay:<><path d="M4 10a8 8 0 1 1 0 5m0-11v6h6"/></>,pin:<><path d="M12 22s8-8 8-14A8 8 0 0 0 4 8c0 6 8 14 8 14Z"/><circle cx="12" cy="8" r="2.5"/></>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,spark:<path d="m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z"/>,expand:<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>
}
export function Icon({name,size=18}:{name:IconName,size?:number}) { return <svg width={size} height={size} viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg> }
export function FoilMonogram({initials}:{initials:string}) {
  const foil = useId()
  const enamel = useId()
  const gold = `url(#${foil})`
  return <svg className="foil-monogram" viewBox="-59 -50 118 100" aria-hidden="true" fill="none" stroke={gold} strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <linearGradient id={foil} gradientUnits="userSpaceOnUse" x1="-38" y1="-36" x2="38" y2="39">
        <stop stopColor="#ae793f"/><stop offset=".29" stopColor="#f7dfa8"/><stop offset=".56" stopColor="#bc8e50"/><stop offset=".78" stopColor="#e9c480"/><stop offset="1" stopColor="#9d6c3a"/>
      </linearGradient>
      <radialGradient id={enamel} cx="35%" cy="20%" r="80%">
        <stop stopColor="#843243"/><stop offset="1" stopColor="#46111f"/>
      </radialGradient>
    </defs>
    <path d="M0-48c2 4 4 6 8 8-4 2-6 4-8 8-2-4-4-6-8-8 4-2 6-4 8-8Z"/>
    <circle cy="-40" r="1.3" fill="#f7dfa8" stroke="none"/>
    <circle cy="3" r="35" fill={`url(#${enamel})`} strokeWidth="1.6"/>
    <circle cy="3" r="31.8" strokeWidth=".65"/>
    <circle cy="3" r="29" strokeWidth="1.05" strokeDasharray=".01 2.55"/>
    {[-1,1].map(side=><g key={side} transform={`scale(${side} 1)`}>
      <path d="M14 39Q36 30 45 13Q57-8 44-26q-5-5-8-1-2 4 3 5" strokeWidth="1.15"/>
      <path d="M28 31q-1-9 7-13 2 6-7 13Zm10-8q4-10 14-9-2 8-14 9Zm6-9q-8-6-2-14 5 4 2 14Zm4-8q1-11 8-14 3 7-8 14Zm1-9q-9-2-9-11 7 0 9 11Z"/>
      <path d="M15 41q13-1 19-7m8-55q2-12 10-12-1 8-10 12"/>
      <circle cx="26" cy="41" r="1.25" fill={gold} stroke="none"/>
    </g>)}
    <path d="M-4 43 0 39 4 43 0 47Z" fill={gold} stroke="none"/>
    <text x="-1.5" y="9" textAnchor="middle" fill="#f2d397" stroke="none">{initials}</text>
  </svg>
}
export function Divider() {
  const flourish = 'M2 8h55c5 0 6-4 11-4 6 0 8 8 13 8 3 0 5-2 7-4-4-4-9-6-12-3-3 4 5 7 12 3'
  return <div className="divider" aria-hidden="true">
    <svg width="184" height="16" viewBox="0 0 184 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path d={flourish}/>
      <path d={flourish} transform="translate(184 0) scale(-1 1)"/>
      <path d="m88 8 4-4 4 4-4 4z"/>
    </svg>
  </div>
}
export function Bouquet({className=''}:{className?:string}){return <img className={'bouquet '+className} src="/assets/botanical/hibiscus.webp" alt="" aria-hidden="true" draggable="false"/>}
export function Brand(){return <span className="brand"><svg width="34" height="35" viewBox="0 0 40 42" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.15"><path d="M20 36C4 31 3 17 3 12c10 0 15 9 17 16C21 17 28 12 37 12c-1 14-8 21-17 24Z"/><path d="M20 33C8 22 13 10 20 3c8 10 11 20 0 30Zm0 3C8 36 3 31 1 25c8 0 13 5 19 11Zm0 0c12 0 17-5 19-11-8 0-13 5-19 11Z"/></svg>Luxelancer</span>}

