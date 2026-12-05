import {useEffect,useRef,useState} from 'react';
import {X} from 'lucide-react';
import {CountryMenuLinks} from './components/CountryMenuLinks';
import {WelcomeModal} from './components/WelcomeModal';
import {ContactModal} from './components/ContactModal';
export default function App(){const [welcome,setWelcome]=useState(false);const [contact,setContact]=useState(false);const menu=useRef<HTMLDialogElement>(null);useEffect(()=>{const reopen=()=>menu.current?.showModal();window.addEventListener('fc-reopen-menu',reopen);return()=>window.removeEventListener('fc-reopen-menu',reopen);},[]);return <div className="min-h-screen bg-[#151310] text-[#1C1917]">
<section className="index-hero relative flex flex-col w-full min-h-[max(100svh,44rem)] pt-[16svh] overflow-hidden" aria-label="Queen’s Hall">
<img src={import.meta.env.BASE_URL+'queens-hall-no-caption.webp'} alt="Queen’s Hall, London" className="absolute inset-0 w-full h-full object-cover object-center"/>
<div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{background: 'radial-gradient(ellipse at 50% 37%, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.12) 27%, transparent 58%), radial-gradient(ellipse at 50% 42%, transparent 28%, rgba(0,0,0,0.18) 70%, rgba(0,0,0,0.42) 100%), linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.05) 48%, rgba(0,0,0,0.34) 100%)'}}/>
<div className="relative flex flex-col items-center gap-3 sm:gap-4 text-center font-serif px-4" style={{textShadow:'0 2px 6px rgba(0,0,0,.9)'}}>
<h1 style={{fontFamily:"'Cormorant Garamond', Georgia, serif",textShadow:"0 2px 4px rgba(0,0,0,.95), 0 5px 12px rgba(0,0,0,.65)"}} className="text-[clamp(2.0625rem,4.125vw,4.375rem)] font-bold leading-none text-white">Forgotten Composers</h1>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="text-[clamp(1.25rem,2.25vw,2.375rem)] leading-none text-[#e5c16b]">Orchestral Music 1850–1950</p>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="max-w-[38rem] text-[clamp(1rem,1.65vw,1.625rem)] leading-snug font-normal text-[#eee6d6]">&ldquo;Hear complete works and samples of forgotten orchestral music, recreated from surviving scores.&rdquo;</p>
</div>
<div className="absolute right-3 top-3 sm:right-6 sm:top-4 text-right font-serif text-[#e5c16b]" style={{textShadow:'0 1px 4px #000'}}><p className="text-xs sm:text-base font-bold tracking-widest uppercase">Queen’s Hall</p><p className="mt-1 text-[8px] sm:text-xs tracking-wide text-stone-100">Langham Place, London · 1893–1941</p></div>

<nav aria-label="Explore countries" className="index-explore absolute left-0 right-0 top-[56%] z-10 flex flex-col items-center gap-4 px-4">
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif",textShadow:'0 1px 4px #000'}} className="text-center text-lg sm:text-xl font-normal tracking-wide text-[#e5c16b]">Choose a country to explore</p>
<button type="button" aria-haspopup="dialog" onClick={()=>menu.current?.showModal()} className="index-composer-link">Explore the composers <span aria-hidden="true">→</span></button>
</nav>
<section className="index-featured-audio" aria-labelledby="featured-audio-title">
<h2 id="featured-audio-title">Featured audio: William Henry Speer - Nocturne for strings</h2>
<audio controls preload="none" aria-label="William Henry Speer — Nocturne for strings" src="https://archive.org/download/william-henry-speer-nocturne/William%20Henry%20Speer%20Nocturne.mp3" />
</section>
</section>
<dialog ref={menu} aria-labelledby="country-menu-title" className="m-auto w-[460px] max-w-[calc(100vw-2rem)] max-h-[85dvh] overflow-y-auto rounded-lg border border-[#bda77e] bg-[#f1e7d4] p-4 sm:p-5 text-[#493b29] shadow-2xl backdrop:bg-stone-950/75" onClick={event=>{if(event.target===event.currentTarget){const r=event.currentTarget.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)menu.current?.close();}}}>
<div className="flex items-center justify-between mb-3"><h2 id="country-menu-title" className="font-serif text-xl">Menu</h2><button type="button" aria-label="Close menu" onClick={()=>menu.current?.close()} className="cursor-pointer"><X/></button></div>
<div className="menu-quick-links grid grid-cols-3 items-center gap-2 rounded border border-[#bda77e] bg-[#f4eddf] px-3 py-2 mb-4 font-serif text-sm sm:text-base text-amber-900">
<button type="button" onClick={()=>menu.current?.close()} className="justify-self-start cursor-pointer">HOME PAGE</button>
<button type="button" data-menu-popup="welcome" onClick={()=>{menu.current?.close();setWelcome(true);}} className="justify-self-center cursor-pointer">WELCOME</button>
<button type="button" data-menu-popup="contact" onClick={()=>{menu.current?.close();setContact(true);}} className="justify-self-end cursor-pointer">CONTACT</button>
</div>
<CountryMenuLinks onSelect={()=>menu.current?.close()}/>
</dialog>
<WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/><ContactModal isOpen={contact} onClose={()=>setContact(false)}/></div>;}
