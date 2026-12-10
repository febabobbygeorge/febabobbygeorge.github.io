(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,touch=matchMedia("(hover:none)").matches,clamp=function(v,a,b){return Math.min(b,Math.max(a,v))},root=document.documentElement;
$("#yr").textContent=new Date().getFullYear();
/* theme */
var tb=$("#theme"),tm=$("#tcm");
function apply(t){root.dataset.theme=t;var l=t==="light";tb.setAttribute("aria-label",l?"Switch to dark theme":"Switch to light theme");tm.content=l?"#f3f7fb":"#0d0e0f"}
apply(root.dataset.theme==="light"?"light":"dark");
tb.addEventListener("click",function(){var n=root.dataset.theme==="dark"?"light":"dark",r=tb.getBoundingClientRect();
 try{localStorage.setItem("feba-theme",n)}catch(e){}
 apply(n)});
/* button ripple */
document.addEventListener("pointerdown",function(e){var b=e.target.closest&&e.target.closest(".btn");if(!b||reduce)return;var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,x=document.createElement("span");x.className="rip";x.style.cssText="width:"+s+"px;height:"+s+"px;left:"+(e.clientX-r.left-s/2)+"px;top:"+(e.clientY-r.top-s/2)+"px";b.appendChild(x);setTimeout(function(){x.remove()},700)});
/* land animation on in-page jumps */
$$("a[href^='#']").forEach(function(a){a.addEventListener("click",function(){var t=$(a.getAttribute("href"));if(!t||t.id==="top")return;t.classList.remove("land");void t.offsetWidth;t.classList.add("land");setTimeout(function(){t.classList.remove("land")},1000)})});
/* hero words + fade-ins */
requestAnimationFrame(function(){setTimeout(function(){root.classList.add("go")},reduce?0:150)});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"50px"});
$$(".fi").forEach(function(el){var d=el.dataset;if(d.d)el.style.setProperty("--d",d.d+"s");if(d.x)el.style.setProperty("--x",d.x+"px");if(d.y!==undefined)el.style.setProperty("--y",d.y+"px");io.observe(el)});
/* marquee */
var r1=["Python","WebGL","MySQL","Tkinter","Full stack","Drawing","Painting","Open Hearts"],r2=["Lilies","Code Kootu","Creative code","Leadership","Head Girl","Class rep","Digital Edge 101"],cs=["rgba(142,203,245,.5)","rgba(120,150,255,.45)","rgba(110,220,230,.42)","rgba(190,170,255,.4)"];
function fill(id,l){var row=$(id),h="";for(var k=0;k<3;k++)l.forEach(function(t,i){h+='<div class="tile" style="--c:'+cs[i%4]+';--p:'+(10+i*13%80)+'%"><b>'+t+'</b></div>'});row.innerHTML=h;return row}
var R1=fill("#r1",r1),R2=fill("#r2",r2),mq=$("#mq");
/* char reveal */
var rev=$("#rev"),chars=[];(function(){var t=rev.textContent,ws=t.split(" ");rev.textContent="";ws.forEach(function(w,wi){var s=document.createElement("span");s.className="wd";w.split("").forEach(function(c){var x=document.createElement("span");x.textContent=c;x.style.opacity=reduce?1:.25;s.appendChild(x);chars.push(x)});rev.appendChild(s);if(wi<ws.length-1)rev.appendChild(document.createTextNode(" "))})})();
/* stacking cards */
var cws=$$(".cw"),n=cws.length;cws.forEach(function(c,i){$(".card",c).style.setProperty("--o",i*28+"px")});
/* dock highlight */
var links=$$(".dock a,.links a"),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
["about","services","projects","contact"].forEach(function(id){so.observe($("#"+id))});
/* scroll loop */
var tick=false;function mod(a,b){return((a%b)+b)%b}
function frame(){tick=false;if(reduce)return;var vh=innerHeight,off=(scrollY-(mq.getBoundingClientRect().top+scrollY)+vh)*.3-200,w1=R1.scrollWidth/3,w2=R2.scrollWidth/3;
 R1.style.transform="translate3d("+(mod(off,w1)-w1)+"px,0,0)";R2.style.transform="translate3d("+(-mod(off,w2))+"px,0,0)";
 var rc=rev.getBoundingClientRect(),p=clamp((vh*.8-rc.top)/(vh*.6+rc.height),0,1),N=chars.length;for(var i=0;i<N;i++)chars[i].style.opacity=(.25+.75*clamp(p*N-i,0,1)).toFixed(2);
 cws.forEach(function(c,i){var r=c.getBoundingClientRect(),q=clamp(-r.top/r.height,0,1),t=1-(n-1-i)*.03;$(".card",c).style.transform="scale("+(1-(1-t)*q).toFixed(4)+")"})}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);frame();
/* glass highlight follows the cursor (desktop) */
if(!touch&&!reduce)document.addEventListener("pointermove",function(e){var g=e.target.closest&&e.target.closest(".glass");if(g){var r=g.getBoundingClientRect();g.style.setProperty("--mx",e.clientX-r.left+"px");g.style.setProperty("--my",e.clientY-r.top+"px")}});
})();
