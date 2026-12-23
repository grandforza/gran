const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),GAME="https://strada-passo-sera.lexn8.chatgpt.site/";
document.documentElement.classList.add("js");
const menu=$("#menu"),nav=$("#nav"),setMenu=o=>{nav.classList.toggle("open",o);menu.setAttribute("aria-expanded",o)};
menu.onclick=()=>setMenu(!nav.classList.contains("open"));nav.onclick=()=>setMenu(false);
addEventListener("keydown",e=>e.key==="Escape"&&setMenu(false));
const cars=[["tunnel","Corsa 6S","Red coupé with tricolore stripe and gold wheels."],["bridge-falco","Falco R","Black V10 with an exposed engine and a tall rear wing."],["town-strale","Strale 82","Green classic with louvres and four round tail lamps."]];
$$("[data-car]").forEach(b=>b.onclick=()=>{const [img,name,text]=cars[b.dataset.car];$("#carImg").src=`images/${img}.webp`;$("#carImg").alt=name;$("#carText").textContent=text;$$("[data-car]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
const box=$("#box");let at=0;
const show=i=>{at=(i+GALLERY.length)%GALLERY.length;const im=box.querySelector("img");im.src=GALLERY[at].src;im.alt=GALLERY[at].title};
GALLERY.forEach((g,i)=>{const b=document.createElement("button"),im=new Image();im.loading="lazy";im.src=g.thumb||g.src;im.alt=g.title;b.append(im);b.onclick=()=>{show(i);box.showModal()};$("#grid").append(b)});
$$("[data-step]").forEach(b=>b.onclick=()=>show(at+ +b.dataset.step));$("[data-close]").onclick=()=>box.close();
box.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")show(at-1);if(e.key==="ArrowRight")show(at+1)});
// A cross-origin frame cannot be inspected, so never report the game as running.
const stage=$("#stage"),cover=$("#cover"),full=$("#full"),fail=$("#fail");let frame,timer;
function failed(){clearTimeout(timer);frame?.remove();frame=null;full.disabled=true;fail.hidden=true;cover.hidden=false;$("#load").textContent="Try again";$("#status").textContent="The game couldn’t be shown here. Please try again."}
$("#load").onclick=()=>{$("#status").textContent="Loading the route…";frame?.remove();frame=document.createElement("iframe");frame.title="Strada — Passo Sera game";frame.allow="fullscreen; autoplay; gamepad";frame.src=GAME;frame.onload=()=>{clearTimeout(timer);cover.hidden=true;full.disabled=!stage.requestFullscreen;frame.focus()};stage.append(frame);fail.hidden=false;clearTimeout(timer);timer=setTimeout(failed,20000)};
fail.onclick=failed;full.onclick=()=>stage.requestFullscreen().catch(()=>{});
const up=$("#up");addEventListener("scroll",()=>up.classList.toggle("on",scrollY>700),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")));$$(".wrap").forEach(s=>io.observe(s));
if(matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches){const c=$("#cursor");addEventListener("pointermove",e=>{c.style.opacity=e.target.closest("#stage,dialog")?0:1;c.style.translate=`${e.clientX}px ${e.clientY}px`;c.classList.toggle("big",!!e.target.closest("a,button"))})}
