(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches,touch=matchMedia("(hover:none)").matches,clamp=function(v,a,b){return Math.min(b,Math.max(a,v))};
$("#yr").textContent=new Date().getFullYear();
/* fade-in */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"50px"});
$$(".fi").forEach(function(el){var d=el.dataset;if(d.d)el.style.setProperty("--d",d.d+"s");if(d.x)el.style.setProperty("--x",d.x+"px");if(d.y!==undefined)el.style.setProperty("--y",d.y+"px");io.observe(el)});
/* marquee tiles */
var r1=["Python","WebGL","MySQL","Tkinter","Full stack","Drawing","Painting","Open Hearts"],r2=["Lilies","Code Kootu","Creative code","Leadership","Head Girl","Class rep","Digital Edge 101"],cs=["rgba(142,203,245,.45)","rgba(120,150,255,.4)","rgba(110,220,230,.38)","rgba(190,170,255,.35)"];
function fill(id,list){var row=$(id),h="";for(var k=0;k<3;k++)list.forEach(function(t,i){h+='<div class="tile" style="--c:'+cs[i%4]+';--p:'+(10+i*13%80)+'%"><b>'+t+'</b></div>'});row.innerHTML=h;return row}
var R1=fill("#r1",r1),R2=fill("#r2",r2),mq=$("#mq");
/* char reveal */
var rev=$("#rev"),chars=[];(function(){var t=rev.textContent;rev.textContent="";t.split(" ").forEach(function(w,wi){var s=document.createElement("span");s.className="w";w.split("").forEach(function(c){var x=document.createElement("span");x.textContent=c;x.style.opacity=reduce?1:.2;s.appendChild(x);chars.push(x)});rev.appendChild(s);if(wi<t.split(" ").length-1)rev.appendChild(document.createTextNode(" "))})})();
/* cards */
var cws=$$(".cw"),n=cws.length;cws.forEach(function(c,i){$(".card",c).style.setProperty("--o",i*28+"px")});
/* nav highlight */
var links=$$(".nav a[href^='#']"),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
["about","services","projects","contact"].forEach(function(id){so.observe($("#"+id))});
/* scroll loop */
var tick=false,vh=innerHeight;
function mod(a,b){return((a%b)+b)%b}
function frame(){tick=false;if(reduce)return;vh=innerHeight;
 var off=(scrollY-(mq.getBoundingClientRect().top+scrollY)+vh)*.3-200,w1=R1.scrollWidth/3,w2=R2.scrollWidth/3;
 R1.style.transform="translate3d("+(mod(off,w1)-w1)+"px,0,0)";R2.style.transform="translate3d("+(-mod(off,w2))+"px,0,0)";
 var rc=rev.getBoundingClientRect(),p=clamp((vh*.8-rc.top)/(vh*.6+rc.height),0,1),N=chars.length;
 for(var i=0;i<N;i++)chars[i].style.opacity=(.2+.8*clamp(p*N-i,0,1)).toFixed(2);
 cws.forEach(function(c,i){var r=c.getBoundingClientRect(),q=clamp(-r.top/r.height,0,1),t=1-(n-1-i)*.03;$(".card",c).style.transform="scale("+(1-(1-t)*q).toFixed(4)+")"})}
function req(){if(!tick){tick=true;requestAnimationFrame(frame)}}
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);frame();
/* pointer effects (desktop only) */
if(!touch&&!reduce){
 document.addEventListener("pointermove",function(e){var g=e.target.closest&&e.target.closest(".glass");if(g){var r=g.getBoundingClientRect();g.style.setProperty("--mx",e.clientX-r.left+"px");g.style.setProperty("--my",e.clientY-r.top+"px")}});
 var m=$("#mag"),pad=150,st=3;addEventListener("mousemove",function(e){var r=m.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,inside=Math.abs(dx)<r.width/2+pad&&Math.abs(dy)<r.height/2+pad;
  m.style.transition=inside?"transform .3s ease-out":"transform .6s ease-in-out";m.style.transform=inside?"translate3d("+dx/st+"px,"+dy/st+"px,0)":"translate3d(0,0,0)"})}
})();
const themeToggle = document.getElementById("themeToggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;

  themeToggle.textContent =
    theme === "dark" ? "☀️" : "🌙";

  themeToggle.setAttribute(
    "aria-label",
    theme === "dark"
      ? "Switch to light mode"
      : "Switch to dark mode"
  );

  localStorage.setItem("portfolio-theme", theme);
}

const savedTheme = localStorage.getItem("portfolio-theme");
setTheme(savedTheme || "dark");

themeToggle.addEventListener("click", () => {
  const currentTheme =
    document.documentElement.dataset.theme;

  setTheme(currentTheme === "dark" ? "light" : "dark");
});
