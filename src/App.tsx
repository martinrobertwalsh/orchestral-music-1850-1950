import {useRef,useState} from 'react';
import {CountryMenuLinks} from './components/CountryMenuLinks';
import {WelcomeModal} from './components/WelcomeModal';
import {ContactModal} from './components/ContactModal';
import type {ContentsEntry} from './types';
const DEFAULT_ENTRIES: ContentsEntry[] = [
  { id: 'great-britain', country: 'Britain', url: 'https://martinrobertwalsh.github.io/british-composers-orchestral-music-1850-1950/' },
  { id: 'france', country: 'France', url: 'https://martinrobertwalsh.github.io/french-orchestral-music-1850-1950/' },
  { id: 'austria', country: 'Austria', url: 'https://martinrobertwalsh.github.io/austrian-orchestral-music-1859-1950/' },
  { id: 'belgium', country: 'Belgium', url: 'https://martinrobertwalsh.github.io/belgian-orchestral-music-1850-1950/' },
  { id: 'russia', country: 'Russia', url: 'https://martinrobertwalsh.github.io/russian-orchestral-music-1850-1950/' },
  { id: 'usa', country: 'USA', url: 'https://martinrobertwalsh.github.io/american-orchestral-music-1850-1950/' },
  { id: 'germany', country: 'Germany', url: 'https://martinrobertwalsh.github.io/german-orchestral-music-1850-1950/' },
];

export default function App(){const [welcome,setWelcome]=useState(false);const [contact,setContact]=useState(false);const menuDialog=useRef<HTMLDialogElement>(null);return <div className="min-h-screen bg-[#151310] text-[#1C1917]">
<section className="relative w-full min-h-[100svh] min-h-[max(100svh,44rem)] overflow-hidden" aria-label="Queen’s Hall">
<img src={import.meta.env.BASE_URL+'queens-hall-no-caption.webp'} alt="Queen’s Hall, London" className="absolute inset-0 w-full h-full object-cover object-center"/>
<div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{background: 'radial-gradient(ellipse at 50% 37%, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.12) 27%, transparent 58%), radial-gradient(ellipse at 50% 42%, transparent 28%, rgba(0,0,0,0.18) 70%, rgba(0,0,0,0.42) 100%), linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.05) 48%, rgba(0,0,0,0.34) 100%)'}}/>
<div className="absolute inset-x-0 top-[16%] flex flex-col items-center gap-3 sm:gap-4 text-center font-serif px-4" style={{textShadow:'0 2px 6px rgba(0,0,0,.9)'}}>
<h1 style={{fontFamily:"'Cormorant Garamond', Georgia, serif",textShadow:"0 2px 4px rgba(0,0,0,.95), 0 5px 12px rgba(0,0,0,.65)"}} className="text-[clamp(2.0625rem,4.125vw,4.375rem)] font-bold leading-none text-white">Forgotten Composers</h1>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="text-[clamp(1.25rem,2.25vw,2.375rem)] leading-none text-[#e5c16b]">Orchestral Music 1850–1950</p>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="text-[clamp(1rem,1.65vw,1.625rem)] leading-snug font-normal italic text-[#eee6d6]">Music the concerthall left behind</p>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="max-w-[38rem] text-[clamp(0.9375rem,1.25vw,1.125rem)] leading-snug font-normal text-[#eee6d6]">&ldquo;Hear complete works and samples of forgotten orchestral music, recreated from surviving scores.&rdquo;</p>
</div>
<div className="absolute right-3 top-3 sm:right-6 sm:top-4 text-right font-serif text-[#e5c16b]" style={{textShadow:'0 1px 4px #000'}}><p className="text-xs sm:text-base font-bold tracking-widest uppercase">Queen’s Hall</p><p className="mt-1 text-[8px] sm:text-xs tracking-wide text-stone-100">Langham Place, London · 1893–1941</p></div>

<nav aria-label="Information" className="absolute inset-x-0 bottom-[4%] flex justify-center gap-3 z-10">{(['Welcome','Menu','Contact'] as const).map(label=><button key={label} type="button" onClick={()=>label==='Welcome'?setWelcome(true):label==='Menu'?menuDialog.current?.showModal():setContact(true)} aria-haspopup={label==='Menu'?'dialog':undefined} className="w-28 min-h-8 px-2 py-1 font-serif text-lg font-normal tracking-wider uppercase text-[#e5c16b] hover:text-[#f3d994] [text-shadow:0_1px_4px_#000] cursor-pointer">{label}</button>)}</nav><nav aria-label="Regional guides" className="absolute inset-x-0 bottom-[12%] z-10 py-4">
  <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:gap-5">
  <p style={{fontFamily:"'Cormorant Garamond', Georgia, serif",textShadow:'0 1px 4px #000'}} className="px-4 text-center text-lg sm:text-xl font-normal tracking-wide text-[#e5c16b]">Choose a country to explore</p>
  {[['great-britain','france','belgium','russia'],['austria','germany','usa']].map((row,rowIndex)=><ul key={rowIndex} className="flex justify-center gap-3 px-3 sm:gap-6">
    {row.map(id => DEFAULT_ENTRIES.find(entry=>entry.id===id)!).map(entry => {
      const content = <>
        <span className="block text-center font-serif text-[18.75px] leading-tight font-normal text-white [text-shadow:0_1px_4px_#000] sm:text-[28.125px]">
          {entry.country}
        </span>
      </>;
      const style = 'flex w-full min-h-14 items-center justify-center rounded px-2 py-4 transition-transform';

      return <li key={entry.id} className="min-w-0 w-[20vw] max-w-[110px] sm:max-w-[130px] shrink-0">
        {entry.url
          ? <a href={entry.url} className={style + ' hover:scale-105 focus-visible:outline-2 focus-visible:outline-amber-300'}>{content}</a>
          : <div aria-disabled="true" className={style + ' opacity-60'}>{content}</div>}
      </li>;
    })}
  </ul>)}
  </div>
</nav>
</section>
<dialog ref={menuDialog} aria-labelledby="country-menu-title" className="m-auto w-[calc(100%-2rem)] max-w-[460px] max-h-[80dvh] overflow-y-auto p-5 rounded-lg border border-stone-300 bg-[#FAF8F5] shadow-xl backdrop:bg-black/60" onClick={event=>{if(event.target===event.currentTarget){const b=event.currentTarget.getBoundingClientRect();if(event.clientX<b.left||event.clientX>b.right||event.clientY<b.top||event.clientY>b.bottom)menuDialog.current?.close();}}}><div className="flex items-center justify-between gap-3 mb-4"><h2 id="country-menu-title" className="font-serif text-2xl text-amber-900" style={{fontFamily:"'Cormorant Garamond',Georgia,serif"}}>Countries</h2><button type="button" aria-label="Close menu" onClick={()=>menuDialog.current?.close()} className="px-2 text-2xl cursor-pointer">×</button></div><div className="flex flex-col gap-2"><CountryMenuLinks onSelect={()=>menuDialog.current?.close()}/></div></dialog><WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/><ContactModal isOpen={contact} onClose={()=>setContact(false)}/></div>;}
