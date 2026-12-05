import {useEffect,useRef,useState} from 'react';
import {Menu,X} from 'lucide-react';
import {CountryMenuLinks} from './components/CountryMenuLinks';
import {WelcomeModal} from './components/WelcomeModal';
import {ContactModal} from './components/ContactModal';
export default function App(){const [welcome,setWelcome]=useState(false);const [contact,setContact]=useState(false);const menu=useRef<HTMLDialogElement>(null);useEffect(()=>{const reopen=()=>menu.current?.showModal();window.addEventListener('fc-reopen-menu',reopen);return()=>window.removeEventListener('fc-reopen-menu',reopen);},[]);return <div className="min-h-screen bg-[#151310] text-[#1C1917]">
<section className="index-hero" aria-label="Queen’s Hall">
 <img src={import.meta.env.BASE_URL+'queens-hall-no-caption.webp'} alt="Queen’s Hall, London" className="index-hall-image"/>
 <div className="index-vignette" aria-hidden="true"/>
 <div className="index-top-bar">
  <div className="index-about-links"><button type="button" onClick={()=>setWelcome(true)}>About &amp; Score Methodology</button><button type="button" aria-haspopup="dialog" onClick={()=>menu.current?.showModal()}><Menu size={15} aria-hidden="true"/>Menu</button></div>
  <div className="index-venue"><strong>QUEEN’S HALL</strong><span>Langham Place, London · 1893–1941</span></div>
 </div>
 <div className="index-hero-center">
  <h1>Forgotten Composers</h1>
  <p className="index-subtitle">Orchestral Music 1850–1950</p>
  <p className="index-tagline">“Rediscover neglected symphonic works from Europe and beyond — newly realised from surviving archival scores.”</p>
  <p className="index-explore-label">Select a country to explore</p>
  <nav className="index-country-nav" aria-label="Countries">
   <a href="https://martinrobertwalsh.github.io/british-composers-orchestral-music-1850-1950/" className="index-country-pill">Britain</a>
   <a href="https://martinrobertwalsh.github.io/french-orchestral-music-1850-1950/" className="index-country-pill">France</a>
   <a href="https://martinrobertwalsh.github.io/belgian-orchestral-music-1850-1950/" className="index-country-pill">Belgium</a>
   <a href="https://martinrobertwalsh.github.io/russian-orchestral-music-1850-1950/" className="index-country-pill">Russia</a>
   <a href="https://martinrobertwalsh.github.io/austrian-orchestral-music-1859-1950/" className="index-country-pill">Austria</a>
   <a href="https://martinrobertwalsh.github.io/german-orchestral-music-1850-1950/" className="index-country-pill">Germany</a>
   <a href="https://martinrobertwalsh.github.io/american-orchestral-music-1850-1950/" className="index-country-pill">USA</a>
  </nav>
 </div>
 <div className="index-featured-player">
  <div className="index-track-meta"><span className="index-track-badge">Featured audio realisation</span><p className="index-track-title">Guy Ropartz — Carnaval (1889)</p><a className="index-work-link" href="https://martinrobertwalsh.github.io/french-orchestral-music-1850-1950/share/archive/ropartz/">Explore this work →</a></div>
  <audio controls preload="none" aria-label="Guy Ropartz — Carnaval (1889)" src="https://archive.org/download/ropartz-carnaval/Ropartz%20Carnaval.mp3">Your browser does not support audio playback.</audio>
 </div>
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
