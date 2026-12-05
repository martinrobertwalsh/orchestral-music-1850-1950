import {useEffect,useRef,useState} from 'react';
import {LoaderCircle,Pause,Play} from 'lucide-react';

export function FeaturedAudio(){
 const audio=useRef<HTMLAudioElement>(null);
 const starting=useRef(false);
 const fadeFrame=useRef(0),attempt=useRef(0);
 const [playing,setPlaying]=useState(false),[loading,setLoading]=useState(false),[error,setError]=useState('');
 const cancelFade=()=>cancelAnimationFrame(fadeFrame.current);
 useEffect(()=>{const element=audio.current;if(!element)return;const leaving=()=>{cancelFade();attempt.current++;};element.addEventListener('fc-featured-exit',leaving);return()=>{element.removeEventListener('fc-featured-exit',leaving);cancelFade();attempt.current++;};},[]);
 useEffect(()=>{if(!loading||playing)return;const timer=window.setTimeout(()=>{if(!starting.current)return;starting.current=false;audio.current?.pause();setLoading(false);setError('The recording is taking too long to load. Please try again.');},20000);return()=>window.clearTimeout(timer);},[loading,playing]);
 const toggle=()=>{
  const element=audio.current;if(!element||starting.current)return;
  if(!element.paused){element.pause();return;}
  cancelFade();const request=++attempt.current;setError('');starting.current=true;setLoading(true);
  if(element.error||element.networkState===HTMLMediaElement.NETWORK_EMPTY)element.load();
  element.muted=false;element.volume=0;
  // Keep play() directly inside the user gesture, including on a fresh page load.
  element.play().then(()=>{
   if(request!==attempt.current||element.paused)return;
   starting.current=false;setPlaying(true);setLoading(false);
   const began=performance.now();
   const fade=(now:number)=>{if(request!==attempt.current||element.paused)return;element.volume=Math.min(1,(now-began)/1000);if(element.volume<1)fadeFrame.current=requestAnimationFrame(fade);};
   fadeFrame.current=requestAnimationFrame(fade);
  }).catch(()=>{if(request!==attempt.current)return;cancelFade();element.volume=1;starting.current=false;setLoading(false);setPlaying(false);setError('Unable to start the recording. Please try again.');});
 };
 return <>
 <audio ref={audio} preload="auto" aria-label="William Henry Speer — Nocturne for strings" src="https://archive.org/download/william-henry-speer-nocturne/William%20Henry%20Speer%20Nocturne.mp3" onPlay={()=>setLoading(true)} onPlaying={()=>{starting.current=false;setPlaying(true);setLoading(false);}} onWaiting={()=>setLoading(true)} onPause={()=>{cancelFade();attempt.current++;starting.current=false;if(audio.current)audio.current.volume=1;setPlaying(false);setLoading(false);}} onEnded={()=>{cancelFade();starting.current=false;setPlaying(false);setLoading(false);}} onError={()=>{cancelFade();if(audio.current)audio.current.volume=1;starting.current=false;setLoading(false);setPlaying(false);setError('Recording unavailable. Please try again.');}}/>
 <button type="button" className="featured-audio-play" aria-label={loading&&!playing?'Loading Nocturne for strings':playing?'Pause Nocturne for strings':'Play Nocturne for strings'} aria-busy={loading} title={loading?'Loading recording…':playing?'Pause':'Play'} onClick={toggle}>{loading?<LoaderCircle size={21} className="animate-spin" aria-hidden="true"/>:playing?<Pause size={21} fill="currentColor" aria-hidden="true"/>:<Play size={21} fill="currentColor" aria-hidden="true"/>}</button>
 {error&&<p role="alert" className="mt-2 text-sm text-[#e5c16b]">{error}</p>}
 </>;
}
