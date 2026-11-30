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


function CountryFlag({country}:{country:string}) {
 const key=country.toLowerCase();
 let artwork;
 if(/britain|united kingdom|uk/.test(key)) artwork=<><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="white" strokeWidth="9"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4"/><path d="M30 0V40M0 20H60" stroke="white" strokeWidth="14"/><path d="M30 0V40M0 20H60" stroke="#C8102E" strokeWidth="8"/></>;
 else if(/german/.test(key)) artwork=<><path fill="#111" d="M0 0H60V14H0z"/><path fill="#D00" d="M0 13H60V27H0z"/><path fill="#FFCE00" d="M0 27H60V40H0z"/></>;
 else if(/austria/.test(key)) artwork=<><rect width="60" height="40" fill="#ED2939"/><path fill="white" d="M0 13H60V27H0z"/></>;
 else if(/france/.test(key)) artwork=<><rect width="60" height="40" fill="white"/><path fill="#002395" d="M0 0H20V40H0z"/><path fill="#ED2939" d="M40 0H60V40H40z"/></>;
 else if(/usa|united states|america/.test(key)) artwork=<><rect width="60" height="40" fill="white"/>{Array.from({length:7},(_,i)=><rect key={i} y={i*40/6.5} width="60" height={40/13} fill="#B22234"/>)}<rect width="25" height="22" fill="#3C3B6E"/>{Array.from({length:20},(_,i)=><circle key={i} cx={3+(i%5)*4.7} cy={3+Math.floor(i/5)*5.2} r="0.85" fill="white"/>)}</>;
 else return null;
 return <svg aria-hidden="true" viewBox="0 0 60 40" className="inline-block w-6 h-4 mr-3 align-middle shrink-0 overflow-hidden">{artwork}</svg>;
}


export default function App(){const [welcome,setWelcome]=useState(false);const [contact,setContact]=useState(false);return <div className="min-h-screen bg-[#FCFAF7] text-[#1C1917]">
<section className="relative w-full h-[clamp(12rem,23vw,25rem)] overflow-hidden" aria-label="Queen’s Hall">
<img src={import.meta.env.BASE_URL+'queens-hall.webp'} alt="Queen’s Hall, London" className="absolute inset-0 w-full h-full object-cover object-center"/>
<div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center font-serif bg-black/35 text-white px-4" style={{textShadow:'0 2px 6px rgba(0,0,0,.9)'}}>
<h1 className="text-[clamp(1.7rem,5vw,7rem)] font-bold leading-none">Forgotten Composers</h1>
<p className="text-[clamp(1rem,2.6vw,3.5rem)] italic leading-none">Orchestral Music 1850–1950</p>
</div></section><nav aria-label="Information" className="flex justify-center gap-3 py-3 border-y border-stone-300 bg-[#FAF8F5]">{(['Welcome','Contact'] as const).map(label=><button key={label} type="button" onClick={()=>label==='Welcome'?setWelcome(true):setContact(true)} className="w-28 min-h-8 px-2 py-1 rounded border border-stone-300 bg-white shadow-md font-serif text-sm font-bold tracking-wider uppercase text-stone-700 hover:text-amber-800 cursor-pointer">{label}</button>)}</nav>
<main className="mx-auto max-w-3xl px-6 py-10 sm:px-10 sm:py-14"><p className="pb-4 text-sm text-[#78716C]">Contents</p>
<nav aria-label="Regional guides"><ul className="divide-y divide-[#E5E0D8] border-b border-[#E5E0D8]">{DEFAULT_ENTRIES.map(entry=><li key={entry.id} className="py-5 sm:py-6">{entry.url?<a href={entry.url} className="block rounded font-serif text-2xl sm:text-[1.75rem] hover:text-[#1E3A5F] focus-visible:outline-2 focus-visible:outline-[#1E3A5F]"><CountryFlag country={entry.country}/>{entry.country}</a>:<span className="font-serif text-2xl sm:text-[1.75rem] text-[#78716C]"><CountryFlag country={entry.country}/>{entry.country}</span>}</li>)}</ul></nav></main><WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/><ContactModal isOpen={contact} onClose={()=>setContact(false)}/></div>;}
