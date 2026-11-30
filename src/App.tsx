import {useState} from 'react';
import {WelcomeModal} from './components/WelcomeModal';
import {ContactModal} from './components/ContactModal';
import type {ContentsEntry} from './types';
const DEFAULT_ENTRIES: ContentsEntry[] = [
  { id: 'great-britain', country: 'Great Britain', url: 'https://martinrobertwalsh.github.io/british-composers-orchestral-music-1850-1950/' },
  { id: 'germany', country: 'Germany', url: 'https://martinrobertwalsh.github.io/german-orchestral-music-1850-1950/' },
  { id: 'austria', country: 'Austria', url: 'https://martinrobertwalsh.github.io/austrian-orchestral-music-1859-1950/' },
  { id: 'france', country: 'France', url: '' },
  { id: 'usa', country: 'USA', url: 'https://martinrobertwalsh.github.io/american-orchestral-music-1850-1950/' },
];


function CountryFlag({country,background=false}:{country:string;background?:boolean}) {
 const key=country.toLowerCase();
 let artwork;
 if(/britain|united kingdom|uk/.test(key)) artwork=<><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="white" strokeWidth="9"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4"/><path d="M30 0V40M0 20H60" stroke="white" strokeWidth="14"/><path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8"/></>;
 else if(/german/.test(key)) artwork=<><path fill="#111" d="M0 0H60V14H0z"/><path fill="#D00" d="M0 13H60V27H0z"/><path fill="#FFCE00" d="M0 27H60V40H0z"/></>;
 else if(/austria/.test(key)) artwork=<><rect width="60" height="40" fill="#ED2939"/><path fill="white" d="M0 13H60V27H0z"/></>;
 else if(/france/.test(key)) artwork=<><rect width="60" height="40" fill="white"/><path fill="#002395" d="M0 0H20V40H0z"/><path fill="#ED2939" d="M40 0H60V40H40z"/></>;
 else if(/usa|united states|america/.test(key)) artwork=<><rect width="60" height="40" fill="white"/>{Array.from({length:7},(_,i)=><rect key={i} y={i*40/6.5} width="60" height={40/13} fill="#B22234"/>)}<rect width="25" height="22" fill="#3C3B6E"/>{Array.from({length:20},(_,i)=><circle key={i} cx={3+(i%5)*4.7} cy={3+Math.floor(i/5)*5.2} r="0.85" fill="white"/>)}</>;
 else return null;
 const flagId='cloth-'+key.replace(/[^a-z]/g,'');
 const seed=key.split('').reduce((sum,c)=>sum+c.charCodeAt(0),0);
 return <svg aria-hidden="true" viewBox="-3 -3 66 46" preserveAspectRatio="none" className={background?"absolute inset-0 w-full h-full":"inline-block w-6 h-4 mr-3 align-middle shrink-0 overflow-hidden"}>
 <defs><filter id={flagId} x="-15%" y="-20%" width="130%" height="140%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".025 .065" numOctaves="1" seed={seed} result="wave"/><feDisplacementMap in="SourceGraphic" in2="wave" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter><linearGradient id={flagId+'-light'} x1="0" y1="0" x2="1" y2=".6"><stop offset="0" stopColor="#000" stopOpacity=".35"/><stop offset=".13" stopColor="#fff" stopOpacity=".38"/><stop offset=".25" stopColor="#000" stopOpacity=".48"/><stop offset=".34" stopColor="#fff" stopOpacity=".35"/><stop offset=".47" stopColor="#000" stopOpacity=".42"/><stop offset=".58" stopColor="#fff" stopOpacity=".38"/><stop offset=".72" stopColor="#000" stopOpacity=".45"/><stop offset=".85" stopColor="#fff" stopOpacity=".35"/><stop offset="1" stopColor="#000" stopOpacity=".3"/></linearGradient></defs>
 <g filter={'url(#'+flagId+')'}>{artwork}<rect width="60" height="40" fill={'url(#'+flagId+'-light)'}/></g></svg>;
}


export default function App(){const [welcome,setWelcome]=useState(false);const [contact,setContact]=useState(false);return <div className="min-h-screen bg-[#151310] text-[#1C1917]">
<section className="relative w-full min-h-[100svh] min-h-[max(100svh,36rem)] overflow-hidden" aria-label="Queen’s Hall">
<img src={import.meta.env.BASE_URL+'queens-hall-full.jpg'} alt="Queen’s Hall, London" className="absolute inset-0 w-full h-full object-cover object-center"/>
<div className="absolute inset-0 bg-black/15"/>
<div className="absolute inset-x-0 top-[20%] flex flex-col items-center gap-5 sm:gap-7 text-center font-serif px-4" style={{textShadow:'0 2px 6px rgba(0,0,0,.9)'}}>
<h1 className="text-[clamp(1.65rem,3.3vw,3.5rem)] font-bold leading-none text-white">Forgotten Composers</h1>
<p className="text-[clamp(1rem,1.8vw,1.9rem)] italic leading-none text-[#e5c16b]">Orchestral Music 1850–1950</p>
</div>
<div className="absolute right-3 top-3 sm:right-6 sm:top-4 text-right font-serif text-[#e5c16b]" style={{textShadow:'0 1px 4px #000'}}><p className="text-xs sm:text-base font-bold tracking-widest uppercase">Queen’s Hall</p><p className="mt-1 text-[8px] sm:text-xs tracking-wide text-stone-100">Langham Place, London · 1893–1941</p></div>

<nav aria-label="Information" className="absolute inset-x-0 bottom-[15%] flex justify-center gap-3 z-10">{(['Welcome','Contact'] as const).map(label=><button key={label} type="button" onClick={()=>label==='Welcome'?setWelcome(true):setContact(true)} className="w-28 min-h-8 px-2 py-1 rounded border border-stone-300 bg-white shadow-md font-serif text-sm font-bold tracking-wider uppercase text-stone-700 hover:text-amber-800 cursor-pointer">{label}</button>)}</nav><nav aria-label="Regional guides" className="absolute inset-x-0 bottom-[25%] z-10 py-4"><ul className="flex flex-nowrap justify-center gap-2 sm:gap-5 px-2">{DEFAULT_ENTRIES.map(entry=>{const content=<><span className="aged-flag relative block w-12 h-8 sm:w-20 sm:h-12 overflow-visible"><CountryFlag country={entry.country} background/></span><span className="mt-2 block font-serif text-[10px] sm:text-sm font-semibold text-black leading-tight text-center [text-shadow:0_0_4px_#fff,0_0_8px_#fff]">{entry.country}</span></>;const style="flex w-[3.5rem] sm:w-24 flex-col items-center transition-transform";return <li key={entry.id}>{entry.url?<button type="button" onClick={()=>window.location.assign(new URL(entry.url).pathname)} className={style+' cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-amber-300'}>{content}</button>:<div aria-disabled="true" className={style+' opacity-60'}>{content}</div>}</li>})}</ul></nav></section>
<WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/><ContactModal isOpen={contact} onClose={()=>setContact(false)}/></div>;}
