/** Let the featured recording fade before following a country link. */
export function initFeaturedAudioFade(){
 let leaving=false;
 let fadeInFrame=0,fadeInAudio:HTMLAudioElement|null=null,targetVolume=1,armed=false;
 const featured=(target:EventTarget|null):target is HTMLAudioElement=>target instanceof HTMLAudioElement&&target.matches('.index-featured-audio audio');
 document.addEventListener('play',event=>{
  if(!featured(event.target)||leaving)return;
  cancelAnimationFrame(fadeInFrame);
  fadeInAudio=event.target;targetVolume=fadeInAudio.volume;armed=true;
  fadeInAudio.volume=0;
 },true);
 document.addEventListener('playing',event=>{
  if(!featured(event.target)||event.target!==fadeInAudio||!armed||leaving)return;
  armed=false;const audio=event.target;let elapsed=0,last=performance.now();
  const fadeIn=(now:number)=>{
   if(leaving||audio.paused)return;
   if(audio.readyState>=3&&!audio.seeking)elapsed+=now-last;
   last=now;audio.volume=targetVolume*Math.min(1,elapsed/1000);
   if(elapsed<1000)fadeInFrame=requestAnimationFrame(fadeIn);
  };
  fadeInFrame=requestAnimationFrame(fadeIn);
 },true);
 document.addEventListener('pause',event=>{
  if(!featured(event.target)||event.target!==fadeInAudio)return;
  cancelAnimationFrame(fadeInFrame);armed=false;
  if(!leaving)event.target.volume=targetVolume;
 },true);
 document.addEventListener('click',event=>{
  if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const link=(event.target as Element)?.closest<HTMLAnchorElement>('a[href]');
  if(!link||link.target==='_blank'||link.hasAttribute('download'))return;
  const destination=new URL(link.href,location.href);
  if(!/^https?:$/.test(destination.protocol)||destination.href===location.href)return;
  const audio=document.querySelector<HTMLAudioElement>('.index-featured-audio audio');
  if(!audio||audio.paused||audio.muted)return;
  event.preventDefault();event.stopImmediatePropagation();
  if(leaving)return;leaving=true;
  cancelAnimationFrame(fadeInFrame);armed=false;
  const volume=audio.volume,started=performance.now();
  const fade=()=>{const progress=Math.min(1,(performance.now()-started)/1500);audio.volume=volume*(1-progress);if(progress<1){requestAnimationFrame(fade);}else{audio.pause();audio.volume=volume;leaving=false;location.assign(destination.href);}};
  requestAnimationFrame(fade);
 },true);
}
