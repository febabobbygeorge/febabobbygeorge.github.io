/* Ribbon glow background: a WebGL2 shader field, ported to plain JS. Blue ribbons that swirl around the pointer and drift as you scroll. */
(function(){
var canvas=document.getElementById("bg"),root=document.documentElement,touch=matchMedia("(hover:none)").matches,reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
var gl=canvas&&canvas.getContext("webgl2",{antialias:false,alpha:false,depth:false,stencil:false});if(!gl){if(canvas)canvas.hidden=true;return;}
var LAYERS=touch?40:84,TWIST=1.25,DRAG=.18;
var VS="#version 300 es\nconst vec2 P[3]=vec2[3](vec2(-1.,-1.),vec2(3.,-1.),vec2(-1.,3.));void main(){gl_Position=vec4(P[gl_VertexID],0.,1.);}";
var FS="#version 300 es\nprecision highp float;uniform vec2 uRes;uniform float uTime,uSize,uAngle,uOn,uReach;uniform vec3 uC1,uC2;uniform vec2 uMouse,uVel;out vec4 o;\nconst float LAYERS="+LAYERS.toFixed(1)+",TWIST="+TWIST.toFixed(3)+",DRAG="+DRAG.toFixed(3)+",GAIN=.62,TILT=.6,ZOOM=1.05,THETA=2.13,SHEAR=.963,SHRINK=.953,OFFSET=.36,GLOW=.0021,SOFT=.0019,FALLOFF=.37,PHASE=12.,CYCLE=.16,HUE_TRAVEL=2.;const vec2 CENTRE=vec2(-.62,.24),WARP_FREQ=vec2(.42,2.4),WARP_AMP=vec2(.13,.027),ASPECT=vec2(2.1,.17);\nmat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}\nvoid main(){vec2 R=uRes;vec2 pos=(gl_FragCoord.xy-.5*R)/R.y;vec2 d=pos-uMouse;float w=uOn*exp(-dot(d,d)/(uReach*uReach));if(w>1e-4)pos=uMouse+rot(w*TWIST)*d*(1.-.3*min(w,1.))-uVel*min(w,1.)*DRAG;\npos=rot(uAngle)*pos/uSize;float t=uTime*.49+PHASE;float breath=(-sin(uTime*.735)+sin(uTime*.49+1.))*.25+.5;vec2 u=rot(TILT)*((pos-CENTRE)*(ZOOM-breath*.085));mat2 fold=mat2(cos(THETA),sin(THETA),-SHEAR,cos(THETA));vec3 col=vec3(0.);\nfor(float i=1.;i<=LAYERS;i+=1.){u.x-=sin(u.y*WARP_FREQ.x+t+i*.007)*WARP_AMP.x;u.y-=sin(u.x*WARP_FREQ.y-t+i*.02)*WARP_AMP.y;u=fold*u*SHRINK;vec2 q=(u-vec2(OFFSET+breath*.1,0.))*ASPECT;float g=GLOW/(dot(q,q)+SOFT)*(.25+breath*.4);float r=length(u);float k=sin(i*CYCLE+t*1.2+r*HUE_TRAVEL)*.5+.5;col+=g*mix(uC1,uC2,k)*(.62+.5*k)*exp2(-r*FALLOFF);}\nvec3 x=max(col*GAIN*"+(touch?"2.0":"1.0")+",0.);col=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);col=pow(clamp(col,0.,1.),vec3(.85,.92,.98));col*=1.-smoothstep(.5,1.6,length(pos))*.07;o=vec4(col,1.);}";
var FN="#version 300 es\nprecision highp float;uniform sampler2D uField;uniform vec2 uRes;uniform float uTime,uPaper;uniform vec3 uBg;out vec4 o;float ign(vec2 p,float f){p+=5.588238*mod(f,64.);return fract(52.9829189*fract(.06711056*p.x+.00583715*p.y));}\nvoid main(){vec2 f=gl_FragCoord.xy;vec3 L=max(texture(uField,f/uRes).rgb,0.);vec3 dark=uBg+L*(1.-uBg);float s=clamp(max(L.r,max(L.g,L.b)),0.,1.);vec3 paper=uBg*(1.-s)+L*.96;vec3 c=mix(dark,paper,uPaper);c+=(ign(f,floor(uTime*24.))-.5)/255.;o=vec4(clamp(c,0.,1.),1.);}";
function prog(fs){function sh(t,s){var h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);return gl.getShaderParameter(h,gl.COMPILE_STATUS)?h:null}var v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,fs);if(!v||!f)return null;var p=gl.createProgram();gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null}
var A=prog(FS),B=prog(FN);if(!A||!B)return;
function U(p,n){var o={};n.forEach(function(k){o[k]=gl.getUniformLocation(p,k)});return o}
var ua=U(A,["uRes","uTime","uC1","uC2","uSize","uAngle","uMouse","uOn","uReach","uVel"]),ub=U(B,["uField","uRes","uTime","uBg","uPaper"]);
gl.bindVertexArray(gl.createVertexArray());
var fbo=gl.createFramebuffer(),tex=null,tw=0,th=0,half=!!gl.getExtension("EXT_color_buffer_float");
function size(w,h){if(w===tw&&h===th&&tex)return;for(var a=0;a<2;a++){if(tex)gl.deleteTexture(tex);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(function(q){gl.texParameteri(gl.TEXTURE_2D,q[0],q[1])});gl.texImage2D(gl.TEXTURE_2D,0,half?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,half?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);var ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;gl.bindFramebuffer(gl.FRAMEBUFFER,null);if(ok||!half)break;half=false}tw=w;th=h}
/* themes: [background, colour1, colour2] */
var T={dark:{bg:[.051,.055,.059],c1:[.56,.8,.96],c2:[.2,.42,.92]},light:{bg:[.953,.969,.984],c1:[.5,.64,1],c2:[.36,.46,.95]}},cur=JSON.parse(JSON.stringify(T[root.dataset.theme==="light"?"light":"dark"]));
var P={x:0,y:0,inside:false};function rd(e){P.x=e.clientX;P.y=e.clientY;P.inside=true}
addEventListener("pointermove",rd,{passive:true});addEventListener("pointerdown",rd,{passive:true});
addEventListener("pointerup",function(e){if(e.pointerType!=="mouse")P.inside=false});addEventListener("pointercancel",function(){P.inside=false});document.addEventListener("pointerout",function(e){if(!e.relatedTarget)P.inside=false});
var mx=0,my=0,vx=0,vy=0,on=0,last=-1,clock=0,lastY=scrollY,lastDraw=0,run=true;
function cl(v,a,b){return v<a?a:v>b?b:v}
function draw(now){if(!run)return;requestAnimationFrame(draw);if(touch&&now-lastDraw<33)return;lastDraw=now;
 var dt=last<0?0:cl((now-last)/1000,0,.05);last=now;
 var dy=scrollY-lastY;lastY=scrollY;clock=(clock+(reduce?0:dt*1+Math.abs(dy)*.0035))%3600;
 var dpr=Math.min(devicePixelRatio||1,touch?1.25:2),cw=innerWidth,ch=innerHeight,bw=Math.round(cw*dpr),bh=Math.round(ch*dpr);
 if(canvas.width!==bw||canvas.height!==bh){canvas.width=bw;canvas.height=bh}
 size(Math.max(1,Math.round(bw/2)),Math.max(1,Math.round(bh/2)));
 var tgt=T[root.dataset.theme==="light"?"light":"dark"],k0=1-Math.exp(-dt*3);["bg","c1","c2"].forEach(function(n){for(var i=0;i<3;i++)cur[n][i]+=(tgt[n][i]-cur[n][i])*(k0||1)});
 var pr=P.inside?1:0;if(pr&&on<.02){mx=P.x;my=P.y}on+=(pr-on)*(1-Math.exp(-dt*5));var k=1-Math.exp(-dt*16),nx=mx+(P.x-mx)*k,ny=my+(P.y-my)*k;
 if(dt>0){var kv=1-Math.exp(-dt*8);vx+=((nx-mx)/dt-vx)*kv;vy+=((ny-my)/dt-vy)*kv}mx=nx;my=ny;var vl=Math.hypot(vx,vy)/ch,vc=vl>3?3/vl:1;
 var lum=.2126*cur.bg[0]+.7152*cur.bg[1]+.0722*cur.bg[2];
 gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,tw,th);gl.useProgram(A);gl.uniform2f(ua.uRes,tw,th);gl.uniform1f(ua.uTime,clock);gl.uniform3fv(ua.uC1,cur.c1);gl.uniform3fv(ua.uC2,cur.c2);gl.uniform1f(ua.uSize,1);
 gl.uniform1f(ua.uAngle,-Math.PI+scrollY*.00035);gl.uniform2f(ua.uMouse,(mx-cw/2)/ch,(ch/2-my)/ch);gl.uniform1f(ua.uOn,on);gl.uniform1f(ua.uReach,240/ch);gl.uniform2f(ua.uVel,vx/ch*vc,-vy/ch*vc);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,bw,bh);gl.useProgram(B);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(ub.uField,0);gl.uniform2f(ub.uRes,bw,bh);gl.uniform1f(ub.uTime,clock);gl.uniform3fv(ub.uBg,cur.bg);gl.uniform1f(ub.uPaper,cl((lum-.35)/.3,0,1));gl.drawArrays(gl.TRIANGLES,0,3);
 if(reduce)run=false}
function wake(){if(!run){run=true;last=-1;requestAnimationFrame(draw)}}
document.addEventListener("visibilitychange",function(){if(document.hidden)run=false;else wake()});
if(reduce){addEventListener("resize",wake);new MutationObserver(wake).observe(root,{attributes:true,attributeFilter:["data-theme"]});[0,200,600,1200].forEach(function(t){setTimeout(wake,t)})}
root.classList.add("gl");requestAnimationFrame(draw);
})();
