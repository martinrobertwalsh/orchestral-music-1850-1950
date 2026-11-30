import {useState} from 'react';
import {WelcomeModal} from './components/WelcomeModal';
import {ContactModal} from './components/ContactModal';
import type {ContentsEntry} from './types';
const DEFAULT_ENTRIES: ContentsEntry[] = [
  { id: 'great-britain', country: 'Great Britain', url: 'https://martinrobertwalsh.github.io/british-composers-orchestral-music-1850-1950/' },
  { id: 'france', country: 'France', url: 'https://martinrobertwalsh.github.io/french-orchestral-music-1850-1950/' },
  { id: 'austria', country: 'Austria', url: 'https://martinrobertwalsh.github.io/austrian-orchestral-music-1859-1950/' },
  { id: 'belgium', country: 'Belgium', url: 'https://martinrobertwalsh.github.io/belgian-orchestral-music-1850-1950/' },
  { id: 'russia', country: 'Russia', url: 'https://martinrobertwalsh.github.io/russian-orchestral-music-1850-1950/' },
  { id: 'usa', country: 'USA', url: 'https://martinrobertwalsh.github.io/american-orchestral-music-1850-1950/' },
  { id: 'germany', country: 'Germany', url: 'https://martinrobertwalsh.github.io/german-orchestral-music-1850-1950/' },
];

export default function App(){const [welcome,setWelcome]=useState(false);const [contact,setContact]=useState(false);return <div className="min-h-screen bg-[#151310] text-[#1C1917]">
<section className="relative w-full min-h-[100svh] min-h-[max(100svh,36rem)] overflow-hidden" aria-label="Queen’s Hall">
<img src={import.meta.env.BASE_URL+'queens-hall-no-caption.webp'} alt="Queen’s Hall, London" className="absolute inset-0 w-full h-full object-cover object-center"/>
<div className="absolute inset-0 bg-black/15"/>
<div className="absolute inset-x-0 top-[20%] flex flex-col items-center gap-5 sm:gap-7 text-center font-serif px-4" style={{textShadow:'0 2px 6px rgba(0,0,0,.9)'}}>
<h1 style={{fontFamily:"'Cormorant Garamond', Georgia, serif",textShadow:"0 2px 4px rgba(0,0,0,.95), 0 5px 12px rgba(0,0,0,.65)"}} className="text-[clamp(1.65rem,3.3vw,3.5rem)] font-bold leading-none text-white">Forgotten Composers</h1>
<p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="text-[clamp(1rem,1.8vw,1.9rem)] leading-none text-[#e5c16b]">Orchestral Music 1850–1950</p>
</div>
<div className="absolute right-3 top-3 sm:right-6 sm:top-4 text-right font-serif text-[#e5c16b]" style={{textShadow:'0 1px 4px #000'}}><p className="text-xs sm:text-base font-bold tracking-widest uppercase">Queen’s Hall</p><p className="mt-1 text-[8px] sm:text-xs tracking-wide text-stone-100">Langham Place, London · 1893–1941</p></div>

<nav aria-label="Information" className="absolute inset-x-0 bottom-[4%] flex justify-center gap-3 z-10">{(['Welcome','Contact'] as const).map(label=><button key={label} type="button" onClick={()=>label==='Welcome'?setWelcome(true):setContact(true)} className="w-28 min-h-8 px-2 py-1 rounded border border-stone-300 bg-white shadow-md font-serif text-sm font-bold tracking-wider uppercase text-stone-700 hover:text-amber-800 cursor-pointer">{label}</button>)}</nav><nav aria-label="Regional guides" className="absolute inset-x-0 bottom-[12%] z-10 py-4">
  <div className="mx-auto flex max-w-4xl flex-col gap-4 sm:gap-5">
  {[['germany','france','belgium','russia'],['austria','great-britain','usa']].map((row,rowIndex)=><ul key={rowIndex} className="flex justify-center gap-3 px-3 sm:gap-6">
    {row.map(id => DEFAULT_ENTRIES.find(entry=>entry.id===id)!).map(entry => {
      const content = <>
        <img
          src={import.meta.env.BASE_URL + 'cloth-flags/' + entry.id + '.webp'}
          alt=""
          width="150"
          height="100"
          className="block aspect-[3/2] w-full object-contain drop-shadow-md"
        />
        <span className="mt-2 block text-center font-serif text-xs leading-tight font-normal text-[#e5c16b] [text-shadow:0_1px_4px_#000] sm:text-lg">
          {entry.country}
        </span>
      </>;
      const style = 'flex w-full flex-col items-center transition-transform';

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
<WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/><ContactModal isOpen={contact} onClose={()=>setContact(false)}/></div>;}
