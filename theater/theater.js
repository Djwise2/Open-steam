'use strict';
const pref='stickylink.theater.volume.v1';
function parseVideo(value) {
  const url=new URL(value);
  if (!/^https?:$/.test(url.protocol)||url.username||url.password||url.port) throw Error();
  const host=url.hostname.replace(/^(www|m)\./,'');
  let id;
  if(host==='youtu.be') id=url.pathname.slice(1).replace(/\/$/,'');
  if(['youtube.com','music.youtube.com'].includes(host))
    id=url.pathname==='/watch'?url.searchParams.get('v'):url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)\/?$/)?.[1];
  if(host==='youtube-nocookie.com') id=url.pathname.match(/^\/embed\/([^/]+)\/?$/)?.[1];
  if(!/^[\w-]{11}$/.test(id||''))throw Error();
  const raw=url.searchParams.get('t')??url.searchParams.get('start')??new URLSearchParams(url.hash.slice(1)).get('t')??'';
  const m=/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(raw);
  const n=m?Number(m[1]||0)*3600+Number(m[2]||0)*60+Number(m[3]||0):0;
  return {id,start:n<=2147483647?n:0};
}
function init(){
  const el=s=>document.querySelector(s);
  const bar=el('#level'), input=el('#url'), status=el('#status'), error=el('#error');
  let player,ready=false,serial=0;
  try{
    const saved=localStorage.getItem(pref);
    if(saved && /^(100|[1-9]?\d)$/.test(saved))bar.value=saved;
  }catch{}
  function volume(save){
    el('output').textContent=bar.value+'%';
    if(save)try{localStorage.setItem(pref,bar.value)}catch{}
    if(ready)player.setVolume(Number(bar.value));
  }
  bar.oninput=()=>volume(true);
  el('#reset').onclick=()=>{bar.value='15';volume(true)};
  volume(false);
  let video;
  function load(){
    try{video=parseVideo(input.value)}catch{
      error.textContent='Enter a YouTube video link with a valid video ID.';return;
    }
    error.textContent='';
    const {id,start}=video;
    el('#direct').href='https://www.youtube.com/watch?v='+id+(start?'&t='+start:'');
    if(!window.YT?.Player)return;
    const current=++serial;
    ready=false;
    player?.destroy();
    const slot=document.createElement('div');
    el('#screen').replaceChildren(slot);
    status.textContent='Loading player…';
    player=new YT.Player(slot,{videoId:id,width:'100%',height:'100%',
      playerVars:{autoplay:0,controls:1,playsinline:1,start,origin:location.origin},
      events:{
        onReady:e=>{
          if(current!==serial)return;
          player=e.target;ready=true;volume(false);
          status.textContent='Ready · Play in the video above';
        },
        onError:e=>{
          if(current!==serial)return;
          ready=false;
          ++serial;
          const code=e?.data;
          const reason={
            2:'Invalid video ID.',
            100:'Video unavailable. Check the exact link or video privacy.',
            101:'The owner disabled embedding.',
            150:'The owner disabled embedding.',
            153:'YouTube could not identify the player site.'
          }[code] || 'Playback unavailable here.';
          status.textContent=reason+' Try YouTube.'+(code?' (Error '+code+')':'');
        }
      }});
    setTimeout(()=>{if(current===serial&&!ready)status.textContent='Player unavailable. Try YouTube.'},12000);
  }
  input.value=new URLSearchParams(location.search).get('url')||'https://youtu.be/dcrunjUQRG4';
  el('form').onsubmit=e=>{e.preventDefault();load()};
  load();
  window.onYouTubeIframeAPIReady=load;
  setTimeout(()=>{if(!serial)status.textContent='Player unavailable. Try YouTube.'},12000);
  const script=document.createElement('script');
  script.src='https://www.youtube.com/iframe_api';
  script.onerror=()=>{status.textContent='Player blocked. Try YouTube.'};
  document.head.append(script);
}
if(typeof module!=='undefined')module.exports={parseVideo};
else init();
