import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { invitation } from './data'
import { Cover } from './components/Envelope'
import { Icon } from './components/Ornaments'
import { InvitationContent } from './components/Invitation'
import './styles.css'
import './envelope.css'
import './sections.css'
import './motion.css'

type MusicProps = {
  audio: React.RefObject<HTMLAudioElement | null>
  play: () => void
  error: string
}

function Music({audio,play,error}: MusicProps){
  const [playing,setPlaying]=useState(false)
  const music=invitation.music
  if(!music.enabled||!music.source)return null
  function toggle(){
    const player=audio.current
    if(!player)return
    if(!player.paused){player.pause();return}
    play()
  }
  const label = playing ? 'Pause music' : 'Play music'
  return <>
    <audio ref={audio} src={music.source} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
    <button className="music" onClick={toggle} aria-label={label} title={label} aria-pressed={playing}>
      <Icon name="music" size={17}/>
      {playing && <span className="music-notes" aria-hidden="true">
        <Icon name="music" size={11}/>
        <Icon name="music" size={9}/>
        <Icon name="music" size={8}/>
        <Icon name="music" size={10}/>
        <Icon name="music" size={8}/>
      </span>}
    </button>
    <span className="music-error" role="status">{error}</span>
  </>
}
function App(){
  const audio=useRef<HTMLAudioElement>(null)
  const [musicError,setMusicError]=useState('')
  async function playMusic(){
    const player=audio.current
    if(!player || !player.paused)return
    setMusicError('')
    try {
      player.volume=.33
      await player.play()
    } catch(error) {
      if(!(error instanceof DOMException && error.name==='AbortError')){
        setMusicError('Music could not play. Tap to try again.')
      }
    }
  }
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
    void playMusic()
  }
  function open(){
    if(opening)return
    if(audio.current?.readyState === 0) audio.current.load()
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){enter();return}
    setOpening(true)
    // Also finish when a browser or custom stylesheet suppresses animation events.
    timer.current=window.setTimeout(enter,4200)
  }
  function replay(){
    if(audio.current){audio.current.pause();audio.current.currentTime=0}
    focusNext.current=true;setOpened(false)
    history.replaceState(null,'',location.pathname+location.search)
  }
  return <div className={opened?'opened-site':opening?'opening-site':'sealed-site'}>
    <div className="music-control">
      <Music audio={audio} play={playMusic} error={musicError}/>
    </div>
    {(opened || opening) && <InvitationContent replay={replay} preview={opening}/>}
    {!opened && <Cover opening={opening} open={open} onOpened={enter}/>}
  </div>
}
createRoot(document.getElementById('root')!).render(<App/>)

