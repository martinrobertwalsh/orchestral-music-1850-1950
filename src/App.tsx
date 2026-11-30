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
 return <svg aria-hidden="true" viewBox="0 0 60 40" preserveAspectRatio={background?"xMidYMid slice":"xMidYMid meet"} className={background?"absolute inset-0 w-full h-full":"inline-block w-6 h-4 mr-3 align-middle shrink-0 overflow-hidden"}>{artwork}</svg>;
}


export default function App(){const [welcome,setWelcome]=useState(false);const [contact,setContact]=useState(false);return <div className="min-h-screen bg-[#FCFAF7] text-[#1C1917]">
<section className="relative w-full h-[clamp(12rem,23vw,25rem)] overflow-hidden" aria-label="Queen’s Hall">
<img src={import.meta.env.BASE_URL+'queens-hall.webp'} alt="Queen’s Hall, London" className="absolute inset-0 w-full h-full object-cover object-center"/>
<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center font-serif bg-black/35 text-white px-4" style={{textShadow:'0 2px 6px rgba(0,0,0,.9)'}}>
<h1 className="text-[clamp(1.7rem,5vw,7rem)] font-bold leading-none">Forgotten Composers</h1>
<p className="text-[clamp(1rem,2.6vw,3.5rem)] italic leading-none">Orchestral Music 1850–1950</p>
</div><div className="absolute right-3 top-3 sm:right-6 sm:top-4 text-right font-serif text-[#e5c16b]" style={{textShadow:'0 1px 4px #000'}}><p className="text-xs sm:text-base font-bold tracking-widest uppercase">Queen’s Hall</p><p className="mt-1 text-[8px] sm:text-xs tracking-wide text-stone-100">Langham Place, London · 1893–1941</p></div></section><div className="manuscript-paper"><nav aria-label="Information" className="flex justify-center gap-3 py-3 border-y border-stone-300 bg-[#FAF8F5]/40">{(['Welcome','Contact'] as const).map(label=><button key={label} type="button" onClick={()=>label==='Welcome'?setWelcome(true):setContact(true)} className="w-28 min-h-8 px-2 py-1 rounded border border-stone-300 bg-white shadow-md font-serif text-sm font-bold tracking-wider uppercase text-stone-700 hover:text-amber-800 cursor-pointer">{label}</button>)}</nav>
<main className="mx-auto max-w-3xl px-6 py-10 sm:px-10 sm:py-14"><p className="pb-4 text-sm text-[#78716C]">Contents</p>
<nav aria-label="Regional guides"><ul className="flex flex-nowrap justify-center gap-2 sm:gap-4 py-6">{DEFAULT_ENTRIES.map(entry=>{const content=<><CountryFlag country={entry.country} background/><span className="absolute inset-0 bg-black/25"/><span className="relative z-10 px-0.5 font-serif text-[10px] sm:text-sm font-bold text-black leading-tight text-center">{entry.country}</span></>;const style="relative isolate flex w-[3.5rem] h-12 sm:w-24 sm:h-16 items-center justify-center overflow-hidden rounded-lg border-2 border-stone-300 shadow-lg transition-transform";return <li key={entry.id}>{entry.url?<a href={entry.url} target="_self" onClick={event=>{event.preventDefault();window.location.assign(entry.url);}} className={style+' hover:scale-[1.02] hover:border-amber-900 focus-visible:outline-2 focus-visible:outline-amber-800'}>{content}</a>:<div aria-disabled="true" className={style+' opacity-60'}>{content}</div>}</li>})}</ul></nav></main></div><WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/><ContactModal isOpen={contact} onClose={()=>setContact(false)}/></div>;}
