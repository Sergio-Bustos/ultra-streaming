(()=>{
const TEL="573136194040",IMG="resources/images/";
const $=(s,e)=>(e||document).querySelector(s),$$=(s,e)=>[...(e||document).querySelectorAll(s)];
const guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},lee=(k,d)=>{try{const a=localStorage.getItem(k);return a===null?d:a}catch(e){return d}};
const RED=matchMedia("(prefers-reduced-motion: reduce)").matches,FINO=matchMedia("(pointer: fine)").matches;
const cop=n=>"$"+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,".");
var CATS=[["todo","Todo"],["video","Video"],["musica","Música"],["deportes","Deportes"],["apps","Apps y productividad"],["juegos","Juegos"],["estudio","Estudio"],["ia","Inteligencia artificial"]];
var N3="Desde el plan de 3 meses se vincula a tu correo";
var P=[
["video","Netflix","1 mes",12000,"netflix.jpg"],["video","Prime Video","1 mes",10000,"primevideo.png"],
["video","Disney+ Premium","1 mes",12000,"disney.jpeg"],["video","Disney+ con ESPN","1 mes",15000,"disney.jpeg"],
["video","Paramount","1 mes",16000,"paramount.png"],["video","HBO Platino","1 mes",10000,"hbomax.jpeg"],
["video","IPTV","1 mes",10000,"iptv.jpeg"],["video","Jelly","1 mes",10000,"jelly.jpeg","#fff","contain"],
["video","Tele Latino","1 mes",10000,"telelatino.jpeg"],["video","Crunchyroll","1 mes",6500,"crunchyroll.png"],
["video","Crunchyroll","12 meses",54000,"crunchyroll.png"],["video","YouTube Premium","1 mes",14000,"youtube.png","#e62d2a","contain"],
["video","Flujo TV","30 días",15000,"flujotv.png"],["video","Flujo TV","3 meses",45000,"flujotv.png"],
["video","Flujo TV","6 meses",75000,"flujotv.png"],["video","Flujo TV","12 meses",150000,"flujotv.png"],
["video","Apple TV","Pantalla",12000,"appletv.png","#000","contain"],["video","Apple TV","Pantalla, 3 meses",20000,"appletv.png","#000","contain"],
["video","Plex","1 pantalla, 30 días",6500,"plex.jpeg"],["video","Plex","Completa, 30 días",11500,"plex.jpeg"],
["video","IPTV Smarters","1 pantalla, 30 días",10000,"iptv.jpeg"],["video","IPTV Smarters","1 pantalla, 3 meses",20000,"iptv.jpeg"],
["video","IPTV Smarters","Completa",35000,"iptv.jpeg"],["musica","Spotify Premium","1 mes",14000,"spotify.png"],
["musica","Spotify Premium","2 meses",22000,"spotify.png"],["musica","Spotify Premium","3 meses",28000,"spotify.png",0,0,N3],
["musica","Spotify Premium","6 meses",40000,"spotify.png",0,0,N3],["musica","Spotify Premium","12 meses",60000,"spotify.png",0,0,N3],
["deportes","Win Sports+","Online, 30 días",19000,"winsport.png"],["apps","CapCut","1 mes",20000,"capcut.png","#fff","contain"],
["apps","CapCut","6 meses",65000,"capcut.png","#fff","contain"],["apps","Canva","30 días",10000,"canva.jpeg"],
["apps","Canva","90 días",14000,"canva.jpeg"],["apps","Office","1 año",45000,"office.png","#fff","contain"],
["juegos","Xbox Game Pass Ultimate","1 mes",60000,"xboxgamepass.jpeg"],["juegos","Xbox Game Pass Premium","1 mes",45000,"xboxgamepass.jpeg"],
["estudio","Duolingo Pro","30 días",9000,"duolingopro.png"],["ia","ChatGPT","30 días",17000,"chatgpt.png","#fff","contain"]
].map((a,i)=>({id:"p"+i,c:a[0],n:a[1],pl:a[2],p:a[3],img:a[4],bg:a[5],fit:a[6],nota:a[7]}));
const byId={};P.forEach(p=>byId[p.id]=p);
const nombreDe=p=>p.n+" ("+p.pl+")";
const busca=(n,pl)=>P.find(p=>p.n===n&&(!pl||p.pl===pl));
const meses=p=>/año/.test(p.pl)?12:/90 días/.test(p.pl)?3:+(p.pl.match(/(\d+) mes/)||[0,1])[1];
const base=p=>P.find(q=>q.n===p.n&&(q.pl==="1 mes"||q.pl==="30 días"||q.pl==="Pantalla"||q.pl==="1 pantalla, 30 días"));
const ahorro=p=>{const b=base(p),m=meses(p);return b&&m>1?b.p*m-p.p:0};
const COLOR={"Netflix":"#e50914","Prime Video":"#1fa8ff","Disney+ Premium":"#19d3e0","Disney+ con ESPN":"#19d3e0","Paramount":"#2b7cff","HBO Platino":"#a06bff","IPTV":"#6a5cff","IPTV Smarters":"#6a5cff","Jelly":"#c9c9ff","Tele Latino":"#ff4d5e","Crunchyroll":"#ff7a1a","YouTube Premium":"#ff3b3b","Flujo TV":"#ff5a1f","Apple TV":"#d8d8e8","Plex":"#ffb819","Spotify Premium":"#1ed760","Win Sports+":"#ff6a1f","CapCut":"#e9e9ff","Canva":"#00c8d4","Office":"#ff5a2a","Xbox Game Pass Ultimate":"#3ddc54","Xbox Game Pass Premium":"#3ddc54","Duolingo Pro":"#ffc800","ChatGPT":"#3fe0b0"};
const logo=(p,cls="logo")=>`<span class="${cls}" style="--lbg:${p.bg||"#000"};--fit:${p.fit||"cover"}"><img src="${IMG+p.img}" alt="" loading="lazy" draggable="false"></span>`;
let ped={};
try{ped=JSON.parse(lee("us-pedido","{}"))||{};Object.keys(ped).forEach(k=>{if(!byId[k]||!(ped[k]>0))delete ped[k]})}catch(e){ped={}}
const total=()=>Object.keys(ped).reduce((t,k)=>t+byId[k].p*ped[k],0);
const unidades=()=>Object.values(ped).reduce((a,b)=>a+b,0);
let SON=lee("us-son","1")!=="0",AC=null;const BUF={},PEND=[];
const CRUDO={};["click","whoosh"].forEach(n=>{CRUDO[n]=fetch("resources/sounds/"+n+".wav").then(r=>r.arrayBuffer());CRUDO[n].catch(()=>{})});
function audio(){if(AC)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C();["click","whoosh"].forEach(n=>CRUDO[n].then(b=>AC.decodeAudioData(b)).then(b=>{BUF[n]=b;for(let i=PEND.length-1;i>=0;i--)if(PEND[i][0]===n){const v=PEND[i][1];PEND.splice(i,1);suena(n,v)}}).catch(()=>{for(let i=PEND.length-1;i>=0;i--)if(PEND[i][0]===n)PEND.splice(i,1)}))}
function suena(n="click",v=1){if(!SON)return;audio();if(!AC)return;AC.resume();if(!BUF[n]){if(PEND.length<8)PEND.push([n,v]);return}const s=AC.createBufferSource(),g=AC.createGain();s.buffer=BUF[n];g.gain.value=v;s.connect(g);g.connect(AC.destination);s.start()}
addEventListener("pointerdown",audio,{once:true});
document.addEventListener("click",e=>{if(e.target.closest("a,button"))suena()},true);
let tAv;
function aviso(t){const e=$("#aviso");e.textContent=t;e.classList.add("ve");clearTimeout(tAv);tAv=setTimeout(()=>e.classList.remove("ve"),2200)}
const fc=$("#fiesta"),fx=fc.getContext("2d");let chispas=[],andando=false;
function confeti(x,y,n=34){if(RED)return;const d=Math.min(devicePixelRatio||1,2);fc.width=innerWidth*d;fc.height=innerHeight*d;fx.setTransform(d,0,0,d,0,0);for(let i=0;i<n;i++){const a=Math.random()*6.283,v=3+Math.random()*7;chispas.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,r:Math.random()*6,s:4+Math.random()*6,c:["#ff2e97","#8b5cff","#22e4ff","#c6ff3d","#fff"][i%5],t:1})}if(!andando){andando=true;requestAnimationFrame(pasoConfeti)}}
function pasoConfeti(){fx.clearRect(0,0,innerWidth,innerHeight);chispas=chispas.filter(c=>c.t>0);chispas.forEach(c=>{c.vy+=.28;c.vx*=.98;c.x+=c.vx;c.y+=c.vy;c.r+=.2;c.t-=.018;fx.save();fx.globalAlpha=Math.max(0,c.t);fx.translate(c.x,c.y);fx.rotate(c.r);fx.fillStyle=c.c;fx.fillRect(-c.s/2,-c.s/4,c.s,c.s/2);fx.restore()});if(chispas.length)requestAnimationFrame(pasoConfeti);else andando=false}
function vuela(p,desde){const meta=$("#bolsa").getBoundingClientRect(),r=desde.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;confeti(x,y);if(RED||!document.body.animate)return;const v=document.createElement("div");v.className="vuelo";v.innerHTML=logo(p);document.body.appendChild(v);const dx=meta.left+meta.width/2-x,dy=meta.top+meta.height/2-y;v.style.left=x-35+"px";v.style.top=y-35+"px";v.animate([{transform:"translate(0,0) scale(1) rotateY(0)"},{transform:`translate(${dx*.4}px,${dy*.5-120}px) scale(1.2) rotateY(360deg)`,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.2) rotateY(720deg)`,opacity:.3}],{duration:800,easing:"cubic-bezier(.45,0,.3,1)"}).onfinish=()=>{v.remove();const b=$("#bolsa");b.classList.remove("salta");void b.offsetWidth;b.classList.add("salta")}}
function mensaje(){const ks=Object.keys(ped),l=[ks.length?"Hola, Ultra Streaming. Quiero este pedido:":"Hola, Ultra Streaming. Quiero hacer un pedido."];ks.forEach(k=>{const p=byId[k];l.push("• "+ped[k]+" × "+nombreDe(p)+" — "+cop(p.p*ped[k]))});if(ks.length)l.push("Total: "+cop(total()));const nom=$("#ped-nombre").value.trim();if(nom)l.push("Mi nombre: "+nom);return l.join("\n")}
let mostrado=0;
function cuentaHasta(el,a,b){if(RED){el.textContent=cop(b);return}const t0=performance.now();cancelAnimationFrame(el._r);const f=t=>{const k=Math.min(1,(t-t0)/600);el.textContent=cop(Math.round(a+(b-a)*(1-Math.pow(1-k,3))));if(k<1)el._r=requestAnimationFrame(f)};el._r=requestAnimationFrame(f)}
function pinta(){guarda("us-pedido",JSON.stringify(ped));const n=unidades(),t=total();$("#bolsa-n").textContent=$("#flota-n").textContent=n;$("#bolsa").classList.toggle("lleno",n>0);$("#flota").classList.toggle("oculto",!n);cuentaHasta($("#flota-t"),mostrado,t);mostrado=t;$$("[data-add]").forEach(b=>{const ids=b.dataset.add.split(","),on=ids.every(i=>ped[i]);b.setAttribute("aria-pressed",on);$(".lbl",b).textContent=on?"Agregado":b.dataset.txt;$("use",b).setAttribute("href",on?"#i-ok":"#i-mas")});$("#burbuja").textContent=mensaje();$("#ped-suma").textContent=cop(t);$("#ped-enviar").href="https://wa.me/"+TEL+"?text="+encodeURIComponent(mensaje())}
function alterna(btn){const ids=btn.dataset.add.split(","),on=ids.every(i=>ped[i]);if(on){ids.forEach(i=>delete ped[i]);suena("click");aviso("Quitado de tu pedido")}else{ids.forEach(i=>ped[i]=ped[i]||1);suena("whoosh",.6);vuela(byId[ids[0]],btn);aviso(ids.length>1?"Combo agregado a tu pedido":nombreDe(byId[ids[0]])+" agregado")}try{navigator.vibrate&&navigator.vibrate(14)}catch(e){}pinta()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)alterna(b)});
const boton=(ids,txt="Agregar")=>`<button class="add" type="button" data-add="${ids}" data-txt="${txt}" aria-pressed="false"><svg aria-hidden="true"><use href="#i-mas"/></svg><span class="lbl">${txt}</span></button>`;
const vistos=new Set();
const tops=P.filter(p=>ahorro(p)>0).sort((a,b)=>ahorro(b)-ahorro(a)).filter(p=>!vistos.has(p.n)&&vistos.add(p.n)).slice(0,4);
$("#lista-ofertas").innerHTML=tops.map((p,i)=>{const b=base(p),antes=b.p*meses(p);return`<article class="oferta tilt rev" style="--c:${COLOR[p.n]};--d:${i*90}ms"><div class="caja"><span class="sello">-${Math.round(ahorro(p)/antes*100)}%</span>${logo(p)}<h3>${p.n}</h3><p class="gris">${p.pl}</p><p class="precio"><s>${cop(antes)}</s><strong>${cop(p.p)}</strong></p><p class="ahorras">Ahorras <b data-cuenta="${ahorro(p)}">${cop(ahorro(p))}</b></p>${p.nota?`<p class="nota">${p.nota}</p>`:""}${boton(p.id,"Lo quiero")}</div></article>`}).join("");
const COMBOS=[["Noche de pelis","Series y estrenos para el sofá",[["Netflix"],["Disney+ Premium"],["HBO Platino"]]],["Modo otaku","Anime y tu música de fondo",[["Crunchyroll","1 mes"],["Spotify Premium","1 mes"]]],["Creador","Para editar, diseñar y escribir",[["CapCut","1 mes"],["Canva","30 días"],["ChatGPT"]]]];
$("#lista-combos").innerHTML=COMBOS.map((c,i)=>{const ps=c[2].map(x=>busca(x[0],x[1]));return`<article class="combo rev" style="--d:${i*110}ms"><div class="abanico">${ps.map((p,j)=>logo(p,"logo k"+j+(ps.length===2?" par":""))).join("")}</div><h3>${c[0]}</h3><p class="gris">${c[1]}</p><p class="incluye">${ps.map(p=>p.n).join(" + ")}</p><p class="precio"><strong>${cop(ps.reduce((t,p)=>t+p.p,0))}</strong><small>1 mes</small></p>${boton(ps.map(p=>p.id).join(","),"Agregar combo")}</article>`}).join("");
const grupos=[];P.forEach(p=>{let g=grupos.find(x=>x[0].n===p.n);g?g.push(p):grupos.push([p])});
const corto=pl=>pl.replace("1 pantalla, ","1 pant. · ").replace("Completa, ","Completa · ").replace("Pantalla, ","");
$("#grid").innerHTML=grupos.map((g,i)=>`<article class="carta tilt rev" data-i="${i}" data-c="${g[0].c}" data-t="${g[0].n.toLowerCase()}" style="--c:${COLOR[g[0].n]};--d:${(i%4)*70}ms"><div class="caja">${logo(g[0])}<h3>${g[0].n}</h3>${g.length>1?`<div class="planes" role="group" aria-label="Duración">${g.map((p,j)=>`<button type="button" data-plan="${p.id}" aria-pressed="${!j}">${corto(p.pl)}</button>`).join("")}</div>`:`<p class="gris">${g[0].pl}</p>`}<p class="precio"><strong></strong><small>COP</small></p><p class="ahorras"></p><p class="nota"></p>${boton(g[0].id)}</div></article>`).join("");
function ponPlan(carta,p){$(".precio strong",carta).textContent=cop(p.p);const a=ahorro(p);$(".ahorras",carta).textContent=a>0?"Ahorras "+cop(a):"";$(".nota",carta).textContent=p.nota||"";$("[data-add]",carta).dataset.add=p.id;$$("[data-plan]",carta).forEach(b=>b.setAttribute("aria-pressed",b.dataset.plan===p.id))}
$$(".carta").forEach((c,i)=>ponPlan(c,grupos[i][0]));
$("#grid").addEventListener("click",e=>{const b=e.target.closest("[data-plan]");if(!b)return;const c=b.closest(".carta");ponPlan(c,byId[b.dataset.plan]);const s=$(".precio strong",c);s.classList.remove("pop");void s.offsetWidth;s.classList.add("pop");pinta()});
let cat="todo",q="";
const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function filtra(){let n=0;$$(".carta").forEach(c=>{const ok=(cat==="todo"||c.dataset.c===cat)&&norm(c.dataset.t).includes(q);c.hidden=!ok;if(ok){n++;c.classList.add("vis")}});$("#vacio").hidden=n>0;$$("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===cat))}
$("#filtros").innerHTML=CATS.map(c=>`<button type="button" data-f="${c[0]}" aria-pressed="${c[0]==="todo"}">${c[1]}</button>`).join("");
$("#filtros").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(b){cat=b.dataset.f;filtra()}});
$("#q").addEventListener("input",e=>{q=norm(e.target.value.trim());filtra()});
const marcas=grupos.map(g=>g[0]);[["#cinta1",marcas.slice(0,12)],["#cinta2",marcas.slice(12)]].forEach(([s,l])=>{const h=l.map(p=>`<span>${logo(p)}${p.n}</span>`).join("");$(s).innerHTML=h+h});
const estrellas=["Netflix","Spotify Premium","Disney+ Premium","Crunchyroll","Prime Video","HBO Platino","Xbox Game Pass Ultimate","Canva","Paramount","ChatGPT"].map(n=>busca(n));
const anillo=$("#anillo");anillo.innerHTML=estrellas.map((p,i)=>`<button class="ficha" type="button" data-plataforma="${p.n}" aria-label="Ver planes de ${p.n}" style="--i:${i}">${logo(p)}${logo(p,"logo dorso")}</button>`).join("");
let ang=0,vel=.18,arr=null,visto=true,incl=0,inclM=0,movio=false,inicioY=0;const escena=$("#escena");
escena.addEventListener("pointerdown",e=>{arr=e.clientX;inicioY=e.clientY;movio=false;(e.target.closest(".ficha")||escena).setPointerCapture(e.pointerId)});
escena.addEventListener("pointermove",e=>{inclM=(e.clientY/innerHeight-.5)*-10;if(arr===null)return;const d=e.clientX-arr;arr=e.clientX;if(Math.abs(d)>5||Math.abs(e.clientY-inicioY)>5)movio=true;ang+=d*.4;vel=d*.4});
["pointerup","pointercancel"].forEach(t=>escena.addEventListener(t,()=>arr=null));
escena.addEventListener("click",e=>{const b=e.target.closest(".ficha");if(!b)return;if(movio&&e.detail!==0){e.preventDefault();movio=false;return}movio=false;const plataforma=b.dataset.plataforma,filtro=/xbox/i.test(plataforma)?"Xbox":/disney/i.test(plataforma)?"Disney+":plataforma;cat="todo";q=norm(filtro);$("#q").value=filtro;filtra();$("#catalogo").scrollIntoView({behavior:RED?"auto":"smooth",block:"start"})});
new IntersectionObserver(e=>visto=e[0].isIntersecting).observe(escena);
(function gira(){if(visto){if(arr===null){ang+=vel;vel+=((RED?0:.18)-vel)*.04}incl+=(inclM-incl)*.06;anillo.style.transform=`rotateX(${-9+incl}deg) rotateY(${ang}deg)`}requestAnimationFrame(gira)})();
const pal=["ver","escuchar","jugar","crear"];let ip=0;if(!RED)setInterval(()=>{const r=$("#rota");r.className="sale";setTimeout(()=>{r.textContent=pal[ip=(ip+1)%pal.length];r.className="entra"},320)},2400);
if(FINO&&!RED){$$(".tilt").forEach(t=>{const c=$(".caja",t);t.addEventListener("pointermove",e=>{const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`rotateY(${(x-.5)*16}deg) rotateX(${(.5-y)*14}deg) translateZ(14px)`;c.style.setProperty("--x",x*100+"%");c.style.setProperty("--y",y*100+"%")});t.addEventListener("pointerleave",()=>c.style.transform="")});$$(".iman").forEach(b=>{b.addEventListener("pointermove",e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.3}px`});b.addEventListener("pointerleave",()=>b.style.translate="")})}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;x.target.classList.add("vis");io.unobserve(x.target);$$("[data-cuenta]",x.target).forEach(el=>cuentaHasta(el,0,+el.dataset.cuenta))}),{threshold:.08});$$(".rev").forEach(e=>io.observe(e));
let tk=false;function scroll(){tk=false;const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;$("#prog").style.transform=`scaleX(${y/Math.max(1,max)})`;let a="";["ofertas","combos","catalogo","como-pedir"].forEach(i=>{if($("#"+i).getBoundingClientRect().top<innerHeight*.4)a="#"+i});$$("#nav a").forEach(l=>l.classList.toggle("act",l.getAttribute("href")===a))}addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(scroll)}},{passive:true});scroll();
function lista(){const ks=Object.keys(ped);$("#ped-vacia").hidden=ks.length>0;$("#ped-total").hidden=!ks.length;$("#ped-lista").innerHTML=ks.map(k=>{const p=byId[k];return`<li data-k="${k}">${logo(p)}<div><b>${p.n}</b><small>${p.pl}</small><button type="button" data-a="x">Quitar</button></div><div class="cant"><button type="button" data-a="-" aria-label="Menos">−</button><output>${ped[k]}</output><button type="button" data-a="+" aria-label="Más">+</button></div></li>`}).join("")}
let foco=null;const abre=()=>{foco=document.activeElement;lista();pinta();$("#velo").hidden=false;document.body.style.overflow="hidden";$("#cerrar").focus()};const cierra=()=>{$("#velo").hidden=true;document.body.style.overflow="";foco&&foco.focus&&foco.focus({preventScroll:true})};$("#bolsa").onclick=$("#flota").onclick=abre;$("#cerrar").onclick=cierra;$("#velo").addEventListener("click",e=>{if(e.target.id==="velo")cierra()});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#velo").hidden)cierra()});$("#ped-lista").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const k=b.closest("li").dataset.k,a=b.dataset.a;if(a==="x")delete ped[k];else ped[k]=Math.max(1,Math.min(20,ped[k]+(a==="+"?1:-1)));lista();pinta()});$("#ped-nombre").addEventListener("input",pinta);
$("#son").setAttribute("aria-pressed",SON);$("#son").onclick=()=>{SON=!SON;$("#son").setAttribute("aria-pressed",SON);guarda("us-son",SON?"1":"0")};
$("#comp").onclick=()=>{const u=location.href;navigator.clipboard?navigator.clipboard.writeText(u).then(()=>aviso("Enlace copiado"),()=>aviso(u)):aviso(u)};
const intro=$("#intro");intro.addEventListener("transitionend",e=>{if(e.target===intro&&e.propertyName==="transform")intro.remove()});$("#entrar").addEventListener("click",()=>{suena("whoosh",.8);document.body.classList.add("listo")});
$("#anio").textContent=new Date().getFullYear();pinta();
})();
