const tracks = [
  {id:1,title:"Naa Driver Ninna Lover",artist:"Mr_Koram_Official",genre:"Kannada Folk",color:"#8e44ad",url:""},
  {id:2,title:"Nanu Obba Kannadiga",artist:"Mr_Koram_Official",genre:"Kannada Pride",color:"#b23a48",url:""},
  {id:3,title:"Pehli Nazar",artist:"Mr_Koram_Official",genre:"Romantic",color:"#236b75",url:""},
  {id:4,title:"Preethi Yaake Maadide",artist:"Mr_Koram_Official",genre:"Melody",color:"#b07836",url:""}
];
let selected = 0;
let liked = new Set();
const $ = (id) => document.getElementById(id);
const audio = $("audio");
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2600);}
function art(track,small=false){return `<div class="cover ${small?"small":""}" style="--cover:${track.color}"><span>♫</span></div>`;}
function trackMarkup(t){return `<article class="track" data-id="${t.id}">${art(t,true)}<div class="track-info"><b>${esc(t.title)}</b><small>${esc(t.artist)} · ${esc(t.genre)}</small></div><button class="track-play" data-play="${t.id}" aria-label="Play ${esc(t.title)}">▶</button></article>`;}
function renderTracks(list=tracks,target="trackList"){ $(target).innerHTML=list.length?list.map(trackMarkup).join(""):'<p class="muted empty">No matching songs found.</p>'; }
renderTracks();
function openTrack(id){selected=tracks.findIndex(t=>t.id===Number(id));if(selected<0)return;const t=tracks[selected];$("player").classList.remove("hidden");$("playerTitle").textContent=t.title;$("playerArtist").textContent=t.artist;$("playerArt").style.background=t.color;$("playerNote").textContent=t.url?"Ready to play.":"Demo catalogue only: add a licensed HTTPS audio URL in src.js to enable playback.";audio.pause();audio.src=t.url||"";$("playBtn").textContent="▶";if(t.url){audio.play().then(()=>$("playBtn").textContent="Ⅱ").catch(()=>toast("Tap play to start audio."));}else toast("Demo song selected. Audio URL not connected yet.");updateLike();}
function togglePlay(){if(!tracks[selected].url){toast("Add a licensed audio URL to enable playback.");return;}if(audio.paused)audio.play().then(()=>$("playBtn").textContent="Ⅱ");else{audio.pause();$("playBtn").textContent="▶";}}
function updateLike(){const id=tracks[selected]?.id;$("likeBtn").textContent=liked.has(id)?"♥":"♡";$("likeBtn").classList.toggle("liked",liked.has(id));}
document.addEventListener("click",e=>{const p=e.target.closest("[data-play]");if(p)openTrack(p.dataset.play);const nav=e.target.closest("[data-view]");if(nav)switchView(nav.dataset.view);const genre=e.target.closest("[data-genre]");if(genre){switchView("search");$("searchInput").value=genre.dataset.genre;search();}});
function switchView(view){["home","search","library","artist"].forEach(v=>{const el=$(v==="home"?"main":v+"View");if(el)el.classList.toggle("hidden",v!==view);});document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===view));}
function search(){const q=$("searchInput").value.toLowerCase().trim();renderTracks(tracks.filter(t=>`${t.title} ${t.artist} ${t.genre}`.toLowerCase().includes(q)),"searchResults");}
$("searchInput").addEventListener("input",search);
$("exploreBtn").onclick=()=>switchView("search");
$("artistBtn").onclick=()=>switchView("artist");
$("artistInfoBtn").onclick=()=>toast("Next: secure artist accounts, rights checks and private audio uploads.");
$("profileBtn").onclick=()=>toast("Account registration will be connected in the next stage.");
$("playBtn").onclick=togglePlay;
$("closePlayer").onclick=()=>$("player").classList.add("hidden");
$("likeBtn").onclick=()=>{const id=tracks[selected].id;liked.has(id)?liked.delete(id):liked.add(id);updateLike();toast(liked.has(id)?"Added to favourites":"Removed from favourites");};
$("prevBtn").onclick=()=>openTrack(tracks[(selected-1+tracks.length)%tracks.length].id);
$("nextBtn").onclick=()=>openTrack(tracks[(selected+1)%tracks.length].id);
function fmt(s){if(!Number.isFinite(s))return"0:00";return `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;}
audio.addEventListener("timeupdate",()=>{if(audio.duration){$("progress").value=audio.currentTime/audio.duration*100;$("currentTime").textContent=fmt(audio.currentTime);$("duration").textContent=fmt(audio.duration);}});
$("progress").addEventListener("input",()=>{if(audio.duration)audio.currentTime=Number($("progress").value)/100*audio.duration;});
audio.addEventListener("ended",()=>openTrack(tracks[(selected+1)%tracks.length].id));
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
