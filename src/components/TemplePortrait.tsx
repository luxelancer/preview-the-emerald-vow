export function TemplePortrait({src, name}: {src: string; name: string}) {
  return <div className="portrait-frame">
    <svg className="gopuram-crown" viewBox="0 0 240 83" aria-hidden="true" fill="#25392b" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round">
      {[96,108,120,132,144].map(x=><g key={x} transform={`translate(${x} 1)`}>
        <path d="M0 0v4m0-1q-5 4 0 7 5-3 0-7Z" fill="currentColor"/>
      </g>)}
      <path d="M85 18q6-2 8-8h54q2 6 8 8l-4 3H89Z"/>
      {[{y:21,left:76,count:5},{y:39,left:52,count:7},{y:57,left:25,count:9}].map(({y,left,count})=>{
        const right=240-left
        return <g key={y} transform={`translate(0 ${y})`}>
          <path d={`M${left+8} 0h${right-left-16}l5 12H${left+3}Z`}/>
          {Array.from({length:count},(_,i)=>{
            const x=left+14+i*(right-left-28)/(count-1)
            return <path key={i} d={`M${x-3} 11V8q0-3 3-5 3 2 3 5v3Z`} strokeWidth=".9"/>
          })}
          <path d={`M${left-5} 10q5 3 10 2h${right-left-10}q5 1 10-2l-6 8H${left+1}Z`}/>
        </g>
      })}
      <path d="M1 73q7 4 17 2h204q10 2 17-2l-5 9H6Z" fill="#705635"/>
    </svg>
    <div className="portrait-doorway"><img src={src} alt={name} width="460" height="600" loading="lazy"/></div>
  </div>
}
