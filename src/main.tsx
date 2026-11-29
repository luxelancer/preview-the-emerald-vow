import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { invitation } from './data'
import { Cover } from './components/Envelope'
import { Brand, Icon } from './components/Ornaments'
import { InvitationContent } from './components/Invitation'
import './styles.css'
import './envelope.css'
import './sections.css'

function Music(){
  const audio=useRef<HTMLAudioElement>(null)
  const [playing,setPlaying]=useState(false),[error,setError]=useState('')
  const music=invitation.music
  if(!music.enabled||!music.source)return null
  async function toggle(){
    const player=audio.current
    if(!player)return
    if(!player.paused){player.pause();return}
    try{player.volume=.33;await player.play();setError('')}catch{setError('Music could not play. Tap to try again.')}
  }
  return <><audio ref={audio} src={music.source} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><button className={'music round '+(playing?'playing':'')} onClick={toggle} aria-label={playing?'Pause music':'Play music'} title={playing?'Pause music':'Play music'} aria-pressed={playing}><Icon name="music" size={18}/></button><span className="music-error" role="status">{error}</span></>
}
function App(){
  const [opened,setOpened]=useState(false),[opening,setOpening]=useState(false)
  const timer=useRef<number|undefined>(undefined),focusNext=useRef(false)
  useEffect(()=>()=>clearTimeout(timer.current),[])
  useEffect(()=>{
    if(!focusNext.current)return
    window.scrollTo({top:0,behavior:'instant'}); document.getElementById(opened?'announcement':'cover-start')?.focus({preventScroll:true})
    focusNext.current=false
  },[opened])
  function enter(){
    clearTimeout(timer.current);focusNext.current=true
    setOpened(true);setOpening(false)
  }
  function open(){
    if(opening)return
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){enter();return}
    setOpening(true)
    // Also finish when a browser or custom stylesheet suppresses animation events.
    timer.current=window.setTimeout(enter,4200)
  }
  function replay(){
    focusNext.current=true;setOpened(false)
    history.replaceState(null,'',location.pathname+location.search)
  }
  return <div className={opened?'opened-site':opening?'opening-site':'sealed-site'}>
    <header className="masthead">{(opened || opening) && <Brand/>}
      <div className="header-controls"><Music/>{!opened&&<button className="skip" onClick={enter}>Skip intro <Icon name="right" size={15}/></button>}</div>
    </header>
    {(opened || opening) && <InvitationContent replay={replay} preview={opening}/>}
    {!opened && <Cover opening={opening} open={open} onOpened={enter}/>}
  </div>
}
createRoot(document.getElementById('root')!).render(<App/>)

