/** Let the featured recording fade before following a country link. */
export function initFeaturedAudioFade(){
 let leaving=false;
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
  audio.dispatchEvent(new Event('fc-featured-exit'));
  const volume=audio.volume,started=performance.now();
  const fade=()=>{const progress=Math.min(1,(performance.now()-started)/1500);audio.volume=volume*(1-progress);if(progress<1){requestAnimationFrame(fade);}else{audio.pause();audio.volume=volume;leaving=false;location.assign(destination.href);}};
  requestAnimationFrame(fade);
 },true);
}
