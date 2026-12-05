import {useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';

export function FeaturedAudio(){
 const audio=useRef<HTMLAudioElement>(null);
 const [playing,setPlaying]=useState(false),[loading,setLoading]=useState(false),[error,setError]=useState('');
 const toggle=()=>{const element=audio.current;if(!element)return;if(!element.paused){element.pause();return;}setError('');setLoading(true);if(element.error)element.load();element.play().catch(()=>{setLoading(false);setPlaying(false);setError('Unable to start the recording. Please try again.');});};
 return <>
 <audio ref={audio} preload="none" aria-label="William Henry Speer — Nocturne for strings" src="https://archive.org/download/william-henry-speer-nocturne/William%20Henry%20Speer%20Nocturne.mp3" onPlay={()=>setPlaying(true)} onPlaying={()=>setLoading(false)} onWaiting={()=>setLoading(true)} onPause={()=>{setPlaying(false);setLoading(false);}} onEnded={()=>{setPlaying(false);setLoading(false);}} onError={()=>{setLoading(false);setPlaying(false);setError('Recording unavailable. Please try again.');}}/>
 <button type="button" className="featured-audio-play" aria-label={playing?'Pause Nocturne for strings':'Play Nocturne for strings'} aria-busy={loading} onClick={toggle}>{playing?<Pause size={21} fill="currentColor" aria-hidden="true"/>:<Play size={21} fill="currentColor" aria-hidden="true"/>}</button>
 {error&&<p role="alert" className="mt-2 text-sm text-[#e5c16b]">{error}</p>}
 </>;
}
