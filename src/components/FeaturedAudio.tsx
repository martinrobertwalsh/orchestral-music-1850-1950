import {proxyArchiveAudio} from '../utils/audioProxy';
import {useEffect,useRef,useState} from 'react';
import {Pause,Play} from 'lucide-react';

const MOVEMENT_START=738.4032708333333;
const MOVEMENT_END=1264.9534791666665;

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
  if(Number.isFinite(element.duration)&&(element.currentTime<MOVEMENT_START||element.currentTime>=MOVEMENT_END))element.currentTime=MOVEMENT_START;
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
 <audio ref={audio} preload="auto" aria-label="Ernst Pauer — Symphony No. 1: 2nd movement (Scherzo)" src={proxyArchiveAudio("https://archive.org/download/pauer-symphony-no-1/Pauer%20Symphony%20No%201.mp3#t=738.403271,1264.953479")} onLoadedMetadata={event=>{event.currentTarget.currentTime=MOVEMENT_START;}} onTimeUpdate={event=>{const element=event.currentTarget;if(element.paused)return;if(element.currentTime>=MOVEMENT_END){element.pause();element.currentTime=MOVEMENT_START;}else if(element.currentTime>MOVEMENT_END-8){element.volume=Math.max(0,(MOVEMENT_END-element.currentTime)/8);}}} onPlay={()=>setLoading(true)} onPlaying={()=>{starting.current=false;setPlaying(true);setLoading(false);}} onWaiting={()=>setLoading(true)} onPause={()=>{cancelFade();attempt.current++;starting.current=false;if(audio.current)audio.current.volume=1;setPlaying(false);setLoading(false);}} onEnded={()=>{cancelFade();starting.current=false;setPlaying(false);setLoading(false);}} onError={()=>{cancelFade();if(audio.current)audio.current.volume=1;starting.current=false;setLoading(false);setPlaying(false);setError('Recording unavailable. Please try again.');}}/>
 <button type="button" className="featured-audio-play" aria-label={loading&&!playing?'Loading Pauer second movement':playing?'Pause Pauer second movement':'Play Pauer second movement'} aria-busy={loading} title={loading?'Loading recording…':playing?'Pause':'Play'} onClick={toggle}>{playing?<Pause size={21} fill="currentColor" aria-hidden="true"/>:<Play size={21} fill="currentColor" aria-hidden="true"/>}</button>
 <span role={loading?"status":undefined} aria-hidden={!loading} className={"ml-2 text-sm text-[#e5c16b]"+(loading?" audio-loading-label":" invisible")}>Loading audio…</span>
 {error&&<p role="alert" className="mt-2 text-sm text-[#e5c16b]">{error}</p>}
 </>;
}
