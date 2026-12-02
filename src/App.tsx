import {useState} from 'react';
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

export default function App(){const [welcome,setWelcome]=useState(false);return <div className="min-h-screen bg-[#151310] text-[#1C1917]">
<section className="relative flex flex-col w-full min-h-[max(100svh,44rem)] pt-[16svh] overflow-hidden" aria-label="Queen’s Hall">
<img src={import.meta.env.BASE_URL+'queens-hall-no-caption.webp'} alt="Queen’s Hall, London" className="absolute inset-0 w-full h-full object-cover object-center"/>
<div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{background: 'radial-gradient(ellipse at 50% 37%, rgba(0,0,0,0.24) 0%, rgba(0,0,0,0.12) 27%, transparent 58%), radial-gradient(ellipse at 50% 42%, transparent 28%, rgba(0,0,0,0.18) 70%, rgba(0,0,0,0.42) 100%), linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.05) 48%, rgba(0,0,0,0.34) 100%)'}}/>
<div className="relative flex flex-col items-center gap-3 sm:gap-4 text-center font-serif px-4" style={{textShadow:'0 2px 6px rgba(0,0,0,.9)'}}>
<h1 style={{fontFamily:"'Cormorant Garamond', Georgia, serif",textShadow:"0 2px 4px rgba(0,0,0,.95), 0 5px 12px rgba(0,0,0,.65)"}} className="text-[clamp(2.0625rem,4.125vw,4.375rem)] font-bold leading-none text-white">Forgotten Composers</h1>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="text-[clamp(1.25rem,2.25vw,2.375rem)] leading-none text-[#e5c16b]">Orchestral Music 1850–1950</p>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="text-[clamp(0.9375rem,1.25vw,1.125rem)] leading-snug font-normal italic text-[#eee6d6]">Music the concerthall left behind</p>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="max-w-[38rem] text-[clamp(1rem,1.65vw,1.625rem)] leading-snug font-normal text-[#eee6d6]">&ldquo;Hear complete works and samples of forgotten orchestral music, recreated from surviving scores.&rdquo;</p>
</div>
<div className="absolute right-3 top-3 sm:right-6 sm:top-4 text-right font-serif text-[#e5c16b]" style={{textShadow:'0 1px 4px #000'}}><p className="text-xs sm:text-base font-bold tracking-widest uppercase">Queen’s Hall</p><p className="mt-1 text-[8px] sm:text-xs tracking-wide text-stone-100">Langham Place, London · 1893–1941</p></div>

<div className="relative z-10 flex min-h-24 flex-1 items-center justify-center py-4"><button type="button" onClick={()=>setWelcome(true)} style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="self-center inline-flex items-center justify-center rounded border border-[#b08a36] px-3 py-0.5 bg-[#eee1c7] bg-[radial-gradient(ellipse_at_top_left,rgba(255,250,231,0.75),transparent_70%),linear-gradient(115deg,rgba(159,116,47,0.08),transparent_50%,rgba(159,116,47,0.12))] text-sm sm:text-base font-bold tracking-wider uppercase text-[#99712e] shadow-md hover:text-[#6f4d17] hover:scale-105 focus-visible:scale-105 transition-transform cursor-pointer">WELCOME</button></div>
<nav aria-label="Regional guides" className="relative z-10 pb-[calc(3svh+1rem)]">
  <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:gap-5">
  <p style={{fontFamily:"'Cormorant Garamond', Georgia, serif",textShadow:'0 1px 4px #000'}} className="px-4 text-center text-lg sm:text-xl font-normal tracking-wide text-[#e5c16b]">Choose a country to explore</p>
  {[['great-britain','france','belgium','russia'],['austria','germany','usa']].map((row,rowIndex)=><ul key={rowIndex} className={"flex justify-center gap-3 px-3 sm:gap-6 "+(rowIndex===0?"mt-8 sm:mt-10":"")}>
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
<WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/></div>;}
