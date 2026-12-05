import {useEffect,useRef,useState} from 'react';
import {LoaderCircle,Pause,Play} from 'lucide-react';

export function FeaturedAudio(){
 const audio=useRef<HTMLAudioElement>(null);
 const starting=useRef(false);
 const [playing,setPlaying]=useState(false),[loading,setLoading]=useState(false),[error,setError]=useState('');
 useEffect(()=>{if(!loading||playing)return;const timer=window.setTimeout(()=>{if(!starting.current)return;starting.current=false;audio.current?.pause();setLoading(false);setError('The recording is taking too long to load. Please try again.');},20000);return()=>window.clearTimeout(timer);},[loading,playing]);
 const toggle=()=>{const element=audio.current;if(!element||starting.current)return;if(!element.paused){element.pause();return;}setError('');starting.current=true;setLoading(true);if(element.error)element.load();element.play().catch(()=>{starting.current=false;setLoading(false);setPlaying(false);setError('Unable to start the recording. Please try again.');});};
 return <>
 <audio ref={audio} preload="auto" aria-label="William Henry Speer — Nocturne for strings" src="https://archive.org/download/william-henry-speer-nocturne/William%20Henry%20Speer%20Nocturne.mp3" onPlay={()=>setLoading(true)} onPlaying={()=>{starting.current=false;setPlaying(true);setLoading(false);}} onWaiting={()=>setLoading(true)} onPause={()=>{starting.current=false;setPlaying(false);setLoading(false);}} onEnded={()=>{starting.current=false;setPlaying(false);setLoading(false);}} onError={()=>{starting.current=false;setLoading(false);setPlaying(false);setError('Recording unavailable. Please try again.');}}/>
 <button type="button" className="featured-audio-play" aria-label={loading&&!playing?'Loading Nocturne for strings':playing?'Pause Nocturne for strings':'Play Nocturne for strings'} aria-busy={loading} title={loading?'Loading recording…':playing?'Pause':'Play'} onClick={toggle}>{loading?<LoaderCircle size={21} className="animate-spin" aria-hidden="true"/>:playing?<Pause size={21} fill="currentColor" aria-hidden="true"/>:<Play size={21} fill="currentColor" aria-hidden="true"/>}</button>
 {error&&<p role="alert" className="mt-2 text-sm text-[#e5c16b]">{error}</p>}
 </>;
}
