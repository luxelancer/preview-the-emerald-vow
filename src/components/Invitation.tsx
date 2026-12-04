import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { invitation, displayDate, displayTime, names, type Celebration } from '../data'
import { Brand, Bouquet, Divider, FoilMonogram, Icon } from './Ornaments'
import { FiligreePortrait } from './FiligreePortrait'
import { Gallery } from './Gallery'
import { Rsvp } from './Rsvp'
import { Venue } from './Venue'
import { RosePetals } from './RosePetals'
import '../sticky-stack.css'

function Countdown({event=invitation.event}:{event?:Celebration}){
  const [now,setNow]=useState(Date.now)
  const anchor=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    let timer:number|undefined
    let inView=true
    function sync(){
      clearInterval(timer)
      if(inView && !document.hidden){
        setNow(Date.now())
        timer=window.setInterval(()=>setNow(Date.now()),1000)
      }
    }
    const observer='IntersectionObserver' in window ? new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting
      sync()
    }) : null
    if(anchor.current)observer?.observe(anchor.current)
    sync()
    document.addEventListener('visibilitychange',sync)
    return ()=>{clearInterval(timer);observer?.disconnect();document.removeEventListener('visibilitychange',sync)}
  },[])
  const seconds=Math.max(0,Math.floor((Date.parse(event.date)-now)/1000))
  if(now>=Date.parse(event.date))return <div ref={anchor}><p className="event-state">{now>=Date.parse(event.end)?'Thank you for celebrating with us.':'The celebration has begun.'}</p></div>
  const values=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60]
  return <div ref={anchor} className="countdown" role="timer" aria-label={'Time until '+event.title}>{['Days','Hours','Minutes','Seconds'].map((label,i)=><span key={label}><b key={values[i]}>{String(values[i]).padStart(2,'0')}</b><small>{label}</small></span>)}</div>
}

function Hero({children}: {children?: ReactNode}){
  const {couple,event}=invitation
  return <section id="announcement" className="hero ivory panel" tabIndex={-1}>
    <Bouquet className="corner-tl"/><Bouquet className="corner-br"/>
    {children}
    <div className="hero-copy"><p>Together with our families</p><h1><span>{couple.brideName}</span><em>&amp;</em><span>{couple.groomName}</span></h1><p>Invite you to celebrate<br/> their {event.occasion}</p><Divider/><Countdown/>
    <div className="hero-details"><span><Icon name="calendar"/>{displayDate(event,true)}</span><span><Icon name="clock"/>{displayTime()} onwards</span><span><Icon name="pin"/>{event.city}</span></div>
    <a className="explore" href="#couple"><span><Icon name="down"/></span>Scroll to explore</a></div>
  </section>
}
function Couple({range}: {range: RefObject<HTMLSpanElement | null>}){
  const c=invitation.couple
  return <section id="couple" className="panel couple-section"><Bouquet className="corner-tl"/><h2>Our Couple</h2><Divider/>
    <div className="portraits">{[[c.brideName,c.bridePortrait,c.brideIntroduction],[c.groomName,c.groomPortrait,c.groomIntroduction]].map(([name,src,intro])=><figure key={src} className="reveal"><FiligreePortrait src={src} name={name} range={range}/><Divider/><figcaption><h3>{name}</h3><p>{intro}</p></figcaption></figure>)}</div>
  </section>
}
function Story(){
  const icons=['heart','spark','flower','feather'] as const
  return <section id="story" className="story-section panel"><h2>Our Story</h2><Divider/><ol className="timeline">{invitation.story.map((item,i)=>{
    const photo=invitation.gallery[item.image]
    return <li className="reveal" key={item.title}>{photo&&<div className="polaroid"><img src={photo.src} alt={photo.alt} width="200" height="240" loading="lazy"/></div>}<span className="milestone"><Icon name={icons[i%icons.length]}/></span><div className="timeline-copy"><h3>{item.title}</h3><p>{item.text}</p></div></li>
  })}</ol><Bouquet className="section-corner"/></section>
}
function Events(){
  return <section id="celebration" className="events-section panel"><Bouquet className="corner-br"/>{[invitation.event,...invitation.events].map(event=><article className="event-card ivory reveal" key={event.title+event.date}><span className="event-flourish" aria-hidden="true">❧</span><h2>Save the Date</h2><Divider/><p className="event-title">{event.title}</p><h3>{displayDate(event,true)}</h3><p className="time"><Icon name="clock"/>{displayTime(event)} onwards</p><Icon name="pin" size={25}/><h3>{event.venueName}</h3><p>{event.venueAddress}</p>{event.dressCode&&<p>Dress code · {event.dressCode}</p>}{event.mapUrl&&<a className="dark-button" target="_blank" rel="noreferrer" href={event.mapUrl}>Open in Google Maps <Icon name="right"/></a>}<Countdown event={event}/></article>)}</section>
}
function Message(){
  return <section className="message ivory panel"><Bouquet className="corner-tl"/><Bouquet className="corner-br"/><div className="reveal">
    <svg className="wedding-rings" viewBox="0 0 100 54" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <g transform="rotate(-18 40 32)"><ellipse pathLength="1" cx="40" cy="32" rx="18" ry="16"/><path d="m34 11 4-5h5l4 5-7 6zM34 11h13"/></g>
      <ellipse pathLength="1" cx="61" cy="31" rx="18" ry="16" transform="rotate(18 61 31)"/>
    </svg>
    <p>With love and the blessings<br/>of our families</p><Divider/>
    <blockquote>{['“We joyfully invite you', 'to join us', 'as we celebrate', 'the beginning', 'of our forever.”'].map(phrase=>
      <span key={phrase}><span className="message-phrase">{phrase}</span>{' '}</span>
    )}</blockquote>
    <h2>{names}</h2><p className="message-date">{displayDate()}</p></div></section>
}

async function copy(text:string){
  try{await navigator.clipboard.writeText(text);return}catch{
    const box=document.createElement('textarea')
    box.value=text;box.style.cssText='position:fixed;top:0;left:-9999px'
    document.body.append(box);box.select()
    const ok=document.execCommand('copy');box.remove()
    if(!ok)throw new Error('Clipboard unavailable')
  }
}
function Closing({replay}:{replay:()=>void}){
  const [feedback,setFeedback]=useState('')
  const url=invitation.siteUrl||location.origin+location.pathname
  async function share(){
    const text=names+' invite you to celebrate their '+invitation.event.occasion+' on '+displayDate()+'.'
    try{
      if(navigator.share){await navigator.share({title:names+' | Invitation',text,url});setFeedback('Invitation shared.')}
      else {await copy(text+' '+url);setFeedback('Invitation copied and ready to share.')}
    }catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))setFeedback('Sharing is unavailable. You can copy this link: '+url)}
  }
  return <footer id="closing" className="closing panel"><Bouquet className="corner-tl"/><Bouquet className="corner-br"/><FoilMonogram initials={invitation.couple.initials}/><p>Your presence will make our celebration even more special.</p><h2>{names}</h2><p>With love, we look forward to celebrating with you.</p><Divider/>
    <div className="closing-actions">
      <button onClick={share}><Icon name="share"/>Share invitation</button>
      <button onClick={replay}><Icon name="replay"/>Replay invitation</button>
    </div><p className="feedback" role="status">{feedback}</p><Brand/></footer>
}

export function InvitationContent({replay,preview=false}:{replay:()=>void;preview?:boolean}){
  const stack = useRef<HTMLElement>(null)
  const petalRange = useRef<HTMLSpanElement>(null)
  const coupleRange = useRef<HTMLSpanElement>(null)
  useEffect(()=>{
    const main = stack.current
    if(preview || !main || !('ResizeObserver' in window))return

    // The height determines when a chapter has scrolled far enough to pin.
    // Measure only on layout changes, leaving scroll frames to the browser.
    const observer = new ResizeObserver(entries=>{
      for(const entry of entries){
        const chapter = entry.target as HTMLElement
        const height = entry.borderBoxSize?.[0]?.blockSize ?? chapter.offsetHeight
        if(height <= 0)continue
        chapter.style.setProperty('--chapter-height', `${height}px`)
        if(chapter.id==='announcement')main.style.setProperty('--announcement-height', `${height}px`)
        if(chapter.id==='couple')main.style.setProperty('--couple-height', `${height}px`)
      }
    })
    for(const chapter of main.querySelectorAll(':scope > .panel, :scope > .spread, :scope > .spread > .panel')){
      observer.observe(chapter,{box:'border-box'})
    }

    let focusFrame = 0
    function keepFocusVisible(event: FocusEvent){
      const control = event.target
      if(!(control instanceof HTMLElement) ||
          !control.matches(':is(a[href], button, input, select, textarea):focus-visible') ||
          matchMedia('(prefers-reduced-motion: reduce)').matches)return

      // Wait for the focused chapter to return to normal flow before checking its position.
      cancelAnimationFrame(focusFrame)
      focusFrame = requestAnimationFrame(()=>{
        if(document.activeElement !== control)return
        const rect = control.getBoundingClientRect()
        const viewport = window.visualViewport
        const top = viewport?.offsetTop ?? 0
        const bottom = top + (viewport?.height ?? window.innerHeight)
        if(rect.top < top || rect.bottom > bottom)control.scrollIntoView({block:'nearest',behavior:'instant'})
      })
    }
    main.addEventListener('focusin', keepFocusVisible)
    return ()=>{
      observer.disconnect()
      cancelAnimationFrame(focusFrame)
      main.removeEventListener('focusin', keepFocusVisible)
    }
  },[preview])

  useEffect(()=>{
    if(preview||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        target.classList.add(target.classList.contains('reveal') ? 'visible' : 'text-arrived')
        observer.unobserve(target)
      }
    }, { threshold: .07 })

    document.querySelectorAll('.reveal').forEach(element => {
      element.classList.add('observed')
      observer.observe(element)
    })
    const text = [
      '.spread .panel > h2', '.portraits figcaption', '.timeline-copy',
      '.event-card h2', '.event-card .event-title', '.venue-copy',
      '.message blockquote', '.message h2', '.message p:not(.message-date)',
      '.form-paper > h2', '.form-paper > p', '.closing > h2', '.closing > p:not(.feedback)',
      '.closing .foil-monogram', '.panel .divider'
    ].join(', ')
    document.querySelectorAll(text).forEach(element => observer.observe(element))
    return ()=>observer.disconnect()
  },[preview])
  return <main ref={stack} className={preview?'invitation':'invitation invitation-stack'} inert={preview}>
      {!preview && <span className="rose-petal-range" ref={petalRange} aria-hidden="true"/>}
      <Hero>{!preview && <RosePetals range={petalRange}/>}</Hero>
      {!preview && <>
        <span className="rose-petal-range couple-petal-range" ref={coupleRange} aria-hidden="true"/>
        <div className="spread"><Couple range={coupleRange}/><Story/></div>
        <div className="spread"><Events/><Gallery/></div>
        <Venue/>
        <Message/>
        {invitation.rsvp.enabled && <Rsvp/>}
        <Closing replay={replay}/>
      </>}
  </main>
}
