/* Win Bear site script: menu, scroll reveal, momentum scrolling, contact form.
   CONFIG: set FORM_ENDPOINT to your form service URL (for example a Formspree endpoint) so the contact form sends. */
const FORM_ENDPOINT="";
(function(){
const d=document,$=s=>d.querySelector(s);let LX=null;
function initLenis(){try{if(window.Lenis&&!matchMedia("(prefers-reduced-motion: reduce)").matches){LX=new Lenis({duration:1.15,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true});const raf=t=>{LX.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}}catch(e){LX=null}}
function top(){LX?LX.scrollTo(0,{immediate:true}):scrollTo({top:0,behavior:"instant"})}
function initForm(){const f=$("#fm");if(!f)return;f.onsubmit=async ev=>{ev.preventDefault();let ok=true;
f.querySelectorAll("[required]").forEach(x=>{const b=!x.value.trim()||(x.type=="email"&&!/^\S+@\S+\.\S+$/.test(x.value));x.classList.toggle("bad",b);if(b)ok=false});
$("#cse").style.display=$("#cs").checked?"none":"block";if(!$("#cs").checked)ok=false;if(!ok)return;if(f.website.value)return;const s=$("#st");
if(!FORM_ENDPOINT){s.innerHTML='<span class="note" style="display:block">This form is validated but not yet connected to a backend, so nothing was sent. Set FORM_ENDPOINT in main.js (see README).</span>';return}
try{const r=await fetch(FORM_ENDPOINT,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});if(!r.ok)throw 0;f.reset();s.innerHTML="<b>Thank you. Your enquiry has been submitted and our team will be in touch.</b>"}catch(e){s.textContent="Sorry, something went wrong. Please try again."}}}
function initReveal(){d.querySelectorAll(".g3").forEach(g=>[...g.children].forEach((c,k)=>c.style.transitionDelay=Math.min(k,4)*90+"ms"));
const rv=[...d.querySelectorAll(".rv")].filter(x=>!x.closest(".hero"));if(!("IntersectionObserver"in window)){rv.forEach(x=>x.classList.add("in"));return}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.top<0){const t=e.target;t.classList.add("in");io.unobserve(t);setTimeout(()=>{t.style.transitionDelay="";t.classList.add("done")},1400)}}),{rootMargin:"0px 0px -8% 0px"});
rv.forEach(x=>io.observe(x));setTimeout(()=>rv.forEach(x=>{if(!x.classList.contains("in")&&x.getBoundingClientRect().top<innerHeight){x.classList.add("in");io.unobserve(x)}}),2500)}
const VS="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FS="#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\nuniform vec2 uC;uniform float uR,uRot,uTilt;uniform sampler2D uT;void main(){vec2 q=(gl_FragCoord.xy-uC)/uR;float d=length(q);float g=exp(-(max(d,1.)-1.)*6.5)*.6;vec4 h=vec4(vec3(.1,.4,.95)*g,g*.85);if(d>=1.){gl_FragColor=h;return;}float z=sqrt(1.-d*d);vec3 n=vec3(q,z);float ct=cos(uTilt),st=sin(uTilt);vec3 m=vec3(n.x,n.y*ct+n.z*st,n.z*ct-n.y*st);float lon=atan(m.x,m.z)+uRot;float lat=asin(clamp(m.y,-1.,1.));vec2 uv=vec2(fract(lon/6.2831853+.5),clamp(.5+lat/3.14159265,.003,.997));vec3 t=texture2D(uT,uv).rgb;float lt=.6+.5*max(dot(n,normalize(vec3(-.45,.5,.75))),0.);float rim=pow(1.-z,2.6);vec3 col=t*lt*1.1+vec3(.08,.34,.85)*rim*.9;float e=clamp((1.-d)*uR,0.,1.);gl_FragColor=mix(h,vec4(col,1.),e);}";
/* Hero globe: drops in on load, then idles in a slow spin. Drag (mouse or touch) to rotate in place with inertia; idle spin pauses on grab and eases back in after 2.5 s.
   Trade-route arcs are drawn live on a 2D overlay using the same rotation maths as the shader, so they sit above the surface in 3D, taper, and fade at the horizon. */
const HUB={n:"Sri Lanka",lon:80.7,lat:7.8};
const ROUTES=[{n:"Rotterdam",lon:4.48,lat:51.92},{n:"Dubai",lon:55.27,lat:25.2},{n:"Mombasa",lon:39.66,lat:-4.05},{n:"Durban",lon:31.03,lat:-29.86},{n:"Singapore",lon:103.82,lat:1.29},{n:"Shanghai",lon:121.47,lat:31.23},{n:"Sydney",lon:151.2,lat:-33.87},{n:"New York",lon:-74.0,lat:40.71},{n:"Los Angeles",lon:-118.24,lat:34.05},{n:"Sao Paulo",lon:-46.63,lat:-23.55}];
const RAD=Math.PI/180,GOLD="243,208,120",GOLD2="212,175,55";
function ll(lon,lat){const a=lon*RAD,b=lat*RAD,c=Math.cos(b);return[c*Math.sin(a),Math.sin(b),c*Math.cos(a)]}
/* Each route leaves from just outside Sri Lanka's coast in the direction of its destination (so lines fan out instead of piling into one flare), rises above the surface and bends gently sideways. */
function buildArcs(){const h=ll(HUB.lon,HUB.lat);return ROUTES.map((r,k)=>{const p=ll(r.lon,r.lat);let d0=h[0]*p[0]+h[1]*p[1]+h[2]*p[2];d0=Math.max(-1,Math.min(1,d0));const W=Math.acos(d0),sW=Math.sin(W),e=2.3*RAD;
const A0=Math.sin(W-e)/sW,B0=Math.sin(e)/sW;let o=[A0*h[0]+B0*p[0],A0*h[1]+B0*p[1],A0*h[2]+B0*p[2]];const ol=Math.hypot(o[0],o[1],o[2]);o=[o[0]/ol,o[1]/ol,o[2]/ol];
let dt=o[0]*p[0]+o[1]*p[1]+o[2]*p[2];dt=Math.max(-1,Math.min(1,dt));const w=Math.acos(dt),sw=Math.sin(w),N=96,hm=.022+.075*(w/Math.PI),bend=.1*w;
let cx=o[1]*p[2]-o[2]*p[1],cy=o[2]*p[0]-o[0]*p[2],cz=o[0]*p[1]-o[1]*p[0];const cl=Math.hypot(cx,cy,cz)||1;cx/=cl;cy/=cl;cz/=cl;const pts=[];
for(let i=0;i<=N;i++){const t=i/N,A=Math.sin((1-t)*w)/sw,B=Math.sin(t*w)/sw,sn=Math.sin(Math.PI*t);let x=A*o[0]+B*p[0]+cx*bend*sn,y=A*o[1]+B*p[1]+cy*bend*sn,z=A*o[2]+B*p[2]+cz*bend*sn;const m=Math.hypot(x,y,z),rr=1+hm*sn;pts.push([x/m*rr,y/m*rr,z/m*rr,t])}
return{pts,end:p,ph:(k*.37)%1}})}
const ARCS=buildArcs(),HUBV=ll(HUB.lon,HUB.lat);
const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
function initGlobe(){const hero=d.querySelector(".hero.hm");if(!hero)return null;
if(matchMedia("(prefers-reduced-motion: reduce)").matches){hero.classList.add("static");return null}
const cv=d.createElement("canvas");cv.className="globe";cv.setAttribute("aria-hidden","true");hero.insertBefore(cv,hero.firstChild);
const ov=d.createElement("canvas");ov.className="globe globe-ov";ov.setAttribute("aria-hidden","true");hero.insertBefore(ov,cv.nextSibling);
const dg=d.createElement("div");dg.className="globe-drag";dg.setAttribute("aria-hidden","true");hero.appendChild(dg);
const g2=ov.getContext("2d");
const gl=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false});
if(!gl){hero.classList.add("static");cv.remove();ov.remove();dg.remove();return null}
let raf=0,io=null,stopped=false,live=false,run=true,t0=0,last=0,dpr=1,CW=0,CH=0,R=0,cx=0,cy=0;
let lop=1,mob=false,ss=0,Rr=0,yv=1.41,yaw=1.41,tilt=.14,vy=0,vt=0,drag=false,lx=0,ly=0,lt=0,idleAt=0,idleK=1,dropDone=false;
const TMIN=-.45,TMAX=.72;
const tm=setTimeout(()=>hero.classList.add("static"),4500);
function cleanup(){stopped=true;clearTimeout(tm);cancelAnimationFrame(raf);io&&io.disconnect();removeEventListener("resize",size);cv.remove();ov.remove();dg.remove()}
function fail(){cleanup();hero.classList.add("static")}
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){fail();return null}
gl.useProgram(pr);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const ap=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(ap);gl.vertexAttribPointer(ap,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),uC=U("uC"),uR=U("uR"),uRot=U("uRot"),uTilt=U("uTilt");
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
function size(){dpr=Math.min(devicePixelRatio||1,1.5);CW=cv.clientWidth;CH=cv.clientHeight;for(const c of[cv,ov]){c.width=Math.round(CW*dpr);c.height=Math.round(CH*dpr)}gl.viewport(0,0,cv.width,cv.height);
if(CW>900){R=Math.min(.42*CH,.31*CW);cx=.74*CW;cy=.52*CH}else{R=Math.min(.47*CW,270);cx=.5*CW;cy=CH-R*.9}mob=CW<=900;Rr=R
dg.style.cssText=(mob?"display:none;":"")+"left:"+(cx-R)+"px;top:"+(cy-R)+"px;width:"+2*R+"px;height:"+2*R+"px"}
const SPEED=Math.PI*2/70,DROP=2600;
/* world (unit-sphere, radius-scaled) -> screen, matching the shader: lon = atan(m.x,m.z)+uRot, m = tilt about x of n */
function proj(v,ct,st){const lonr=Math.atan2(v[0],v[2])-yv,rr=Math.hypot(v[0],v[1],v[2]),lat=Math.asin(Math.max(-1,Math.min(1,v[1]/rr)));
const c=Math.cos(lat),mx=c*Math.sin(lonr),my=Math.sin(lat),mz=c*Math.cos(lonr);
const ny=my*ct-mz*st,nz=my*st+mz*ct;return[mx*rr,ny*rr,nz*rr,nz]}
function draw(y,fade,now){g2.setTransform(dpr,0,0,dpr,0,0);g2.clearRect(0,0,CW,CH);if(fade<=0)return;
const ct=Math.cos(tilt),st=Math.sin(tilt),K=Math.max(.75,Rr/360);g2.lineCap="butt";
g2.globalCompositeOperation="lighter";
for(const A of ARCS){let prev=null;for(let i=0;i<A.pts.length;i++){const q=proj(A.pts[i],ct,st),x=cx+q[0]*Rr,yy=y-q[1]*Rr,uz=q[3]/Math.hypot(q[0],q[1],q[2]);
const rho=Math.hypot(q[0],q[1]),al=(q[2]<0&&rho<1)?0:sm(-.2,.32,uz)*(1-sm(1.04,1.2,rho));
if(prev&&al>0&&prev.al>0){const t=A.pts[i][3],a=Math.min(al,prev.al)*fade*sm(0,.26,t),w=(1.0-.6*t)*K,mid=.5+.5*Math.sin(Math.PI*Math.min(1,t*1.15));
g2.strokeStyle="rgba("+GOLD2+","+(.11*a)+")";g2.lineWidth=w*3.4;g2.beginPath();g2.moveTo(prev.x,prev.y);g2.lineTo(x,yy);g2.stroke();
g2.strokeStyle="rgba("+GOLD+","+(1*a*mid)+")";g2.lineWidth=w;g2.beginPath();g2.moveTo(prev.x,prev.y);g2.lineTo(x,yy);g2.stroke()}
prev={x,y:yy,al}}}
const pulse=.5+.5*Math.sin(now/620);
function node(v){const q=proj(v,ct,st),al=sm(.02,.3,q[3])*fade;if(al<=0)return;const x=cx+q[0]*Rr,yy=y-q[1]*Rr,r=1.9*K,rg=r*4.2;
const gr=g2.createRadialGradient(x,yy,0,x,yy,rg);gr.addColorStop(0,"rgba("+GOLD+","+.7*al+")");gr.addColorStop(.4,"rgba("+GOLD2+","+.2*al+")");gr.addColorStop(1,"rgba("+GOLD2+",0)");g2.fillStyle=gr;g2.beginPath();g2.arc(x,yy,rg,0,6.2832);g2.fill();
g2.fillStyle="rgba(255,244,214,"+.95*al+")";g2.beginPath();g2.arc(x,yy,r*.62,0,6.2832);g2.fill()}
for(const A of ARCS){const u=((now/13000)+A.ph)%1,tp=.5-.5*Math.cos(u*6.2832),i=Math.round(tp*(A.pts.length-1)),q=proj(A.pts[i],ct,st),rho=Math.hypot(q[0],q[1]),uz=q[3]/Math.hypot(q[0],q[1],q[2]);
const al=((q[2]<0&&rho<1)?0:sm(-.2,.32,uz)*(1-sm(1.04,1.2,rho)))*fade*sm(.015,.09,tp)*(1-sm(.91,.985,tp));if(al<=0)continue;const x=cx+q[0]*Rr,yy=y-q[1]*Rr,rg=5.5*K,gr=g2.createRadialGradient(x,yy,0,x,yy,rg);gr.addColorStop(0,"rgba("+GOLD+","+.75*al+")");gr.addColorStop(1,"rgba("+GOLD+",0)");g2.fillStyle=gr;g2.beginPath();g2.arc(x,yy,rg,0,6.2832);g2.fill()}
for(const A of ARCS)node(A.end);
/* Sri Lanka: soft halo and a slow breathing ring, no bright core, so the island stays visible */
{const q=proj(HUBV,ct,st),al=sm(.02,.3,q[3])*fade;if(al>0){const x=cx+q[0]*Rr,yy=y-q[1]*Rr,rg=Rr*.1,gr=g2.createRadialGradient(x,yy,0,x,yy,rg);gr.addColorStop(0,"rgba("+GOLD2+","+.16*al+")");gr.addColorStop(.6,"rgba("+GOLD2+","+.07*al+")");gr.addColorStop(1,"rgba("+GOLD2+",0)");g2.fillStyle=gr;g2.beginPath();g2.arc(x,yy,rg,0,6.2832);g2.fill();
}}
g2.globalCompositeOperation="source-over";}
function frame(now){if(!run||stopped)return;raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;
const p=Math.min(1,(now-t0)/DROP),e=1-Math.pow(1-p,4);let y,sc=1;
if(mob){y=cy+R*1.5*(1-e);sc=.86+.14*e}else y=-R*1.2+(cy+R*1.2)*e;dropDone=p>=1;
let sg=0;if(mob){const tp=-hero.getBoundingClientRect().top,s=Math.max(0,Math.min(1,tp/(CH*.85)));ss+=(s-ss)*Math.min(1,dt*7);sg=ss}else ss=0;
if(!drag){const idle=now>=idleAt;idleK+=((idle?1:0)-idleK)*Math.min(1,dt*(idle?1.2:8));
yaw+=vy*dt;tilt+=vt*dt;const k=Math.exp(-dt*3.2);vy*=k;vt*=k;if(Math.abs(vy)<1e-4)vy=0;if(Math.abs(vt)<1e-4)vt=0;
yaw-=SPEED*dt*idleK;
if(tilt<TMIN){tilt=TMIN;vt=0}else if(tilt>TMAX){tilt=TMAX;vt=0}
if(idle&&!vt&&!mob)tilt+=(.14-tilt)*Math.min(1,dt*.35)}
/* scroll: the globe turns and glides upward faster than the page */
yv=yaw-sg*1.7;const yy=y-sg*R*.9;Rr=R*sc*(1+.06*sg);
gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(uC,cx*dpr,(CH-yy)*dpr);gl.uniform1f(uR,Rr*dpr);gl.uniform1f(uRot,yv);gl.uniform1f(uTilt,tilt);gl.drawArrays(gl.TRIANGLES,0,3);
draw(yy,sm(.5,1,p),now);
if(mob){const op=Math.round((1-.42*sg)*100)/100;if(op!==lop){lop=op;cv.style.opacity=ov.style.opacity=op}}else if(lop!==1){lop=1;cv.style.opacity=ov.style.opacity=""}}
/* drag */
dg.addEventListener("pointerdown",ev=>{if(!dropDone||(ev.pointerType==="mouse"&&ev.button!==0))return;drag=true;vy=vt=0;lx=ev.clientX;ly=ev.clientY;lt=performance.now();dg.classList.add("grab");try{dg.setPointerCapture(ev.pointerId)}catch(e){}});
dg.addEventListener("pointermove",ev=>{if(!drag)return;const n=performance.now(),dtt=Math.max(.008,(n-lt)/1000),dx=ev.clientX-lx,dy=ev.clientY-ly;lx=ev.clientX;ly=ev.clientY;lt=n;
const k=1/(R*.95);yaw-=dx*k;tilt=Math.max(TMIN,Math.min(TMAX,tilt+dy*k));
vy+=((-dx*k/dtt)-vy)*.4;vt+=((dy*k/dtt)-vt)*.4;idleAt=n+1e9});
function end(ev){if(!drag)return;drag=false;dg.classList.remove("grab");idleAt=performance.now()+2500;const cap=6;vy=Math.max(-cap,Math.min(cap,vy));vt=Math.max(-cap,Math.min(cap,vt));try{dg.releasePointerCapture(ev.pointerId)}catch(e){}}
dg.addEventListener("pointerup",end);dg.addEventListener("pointercancel",end);dg.addEventListener("lostpointercapture",end);
const tex=gl.createTexture();
function upload(im){try{gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return true}catch(e){return false}}
function img(src,ok,bad){const i=new Image();i.onload=()=>ok(i);i.onerror=bad;i.src=src}
function go(){if(stopped)return;live=true;clearTimeout(tm);hero.classList.remove("static");size();t0=last=performance.now();cv.classList.add("on");ov.classList.add("on");raf=requestAnimationFrame(frame)}
function viaScript(){if(stopped)return;const s=d.createElement("script");s.src="earth-map-data.js";s.onload=()=>img(window.EARTH_MAP,i=>upload(i)?go():fail(),fail);s.onerror=fail;d.head.appendChild(s)}
img("images/earth-map.webp",i=>{if(stopped)return;upload(i)?go():viaScript()},viaScript);
addEventListener("resize",size);let ro=null;if(window.ResizeObserver){let lw=0,lh=0;ro=new ResizeObserver(()=>{if(stopped)return;const w=cv.clientWidth,h=cv.clientHeight;if(w!==lw||h!==lh){lw=w;lh=h;size()}});ro.observe(hero)}
io=new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!run){run=true;last=performance.now();if(live)raf=requestAnimationFrame(frame)}else if(!v){run=false;cancelAnimationFrame(raf)}});io.observe(hero);
return cleanup}
/* Custom date picker for the expected delivery date */
function initDate(){const box=d.getElementById("dp");if(!box||box.dataset.ready)return;box.dataset.ready="1";
const inp=$("#dt"),iso=box.querySelector('[name="date_iso"]'),btn=box.querySelector(".dp-btn"),pop=$("#dp-pop");
const MN=["January","February","March","April","May","June","July","August","September","October","November","December"],DN=["Mo","Tu","We","Th","Fr","Sa","Su"],WD=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const today=new Date();today.setHours(0,0,0,0);let sel=null,view=new Date(today.getFullYear(),today.getMonth(),1),foc=new Date(today),open=false;
const key=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0"),fmt=x=>x.getDate()+" "+MN[x.getMonth()].slice(0,3)+" "+x.getFullYear();
const same=(a,b)=>a&&b&&key(a)===key(b);
function render(focusNow){const y=view.getFullYear(),m=view.getMonth(),off=(new Date(y,m,1).getDay()+6)%7,n=new Date(y,m+1,0).getDate();
let h='<div class="dp-h"><button type="button" class="dp-nav" data-n="-1" aria-label="Previous month"'+(y===today.getFullYear()&&m===today.getMonth()?" disabled":"")+'>&lsaquo;</button><div class="dp-t" aria-live="polite">'+MN[m]+" "+y+'</div><button type="button" class="dp-nav" data-n="1" aria-label="Next month">&rsaquo;</button></div><div class="dp-w" aria-hidden="true">'+DN.map(x=>"<span>"+x+"</span>").join("")+'</div><div class="dp-g" role="group" aria-label="'+MN[m]+" "+y+'">';
for(let i=0;i<off;i++)h+="<span></span>";
for(let i=1;i<=n;i++){const x=new Date(y,m,i),past=x<today;h+='<button type="button" class="dp-d'+(same(x,today)?" today":"")+'" data-d="'+key(x)+'" tabindex="'+(same(x,foc)?0:-1)+'" aria-label="'+WD[x.getDay()]+", "+fmt(x)+'" aria-pressed="'+(same(x,sel)?"true":"false")+'"'+(past?" disabled":"")+">"+i+"</button>"}
h+='</div><div class="dp-f"><button type="button" data-a="today">Today</button><button type="button" data-a="clear">Clear</button></div>';pop.innerHTML=h;
if(focusNow){const b=pop.querySelector('.dp-d[tabindex="0"]')||pop.querySelector(".dp-d:not(:disabled)");b&&b.focus()}}
function show(){if(open)return;open=true;pop.hidden=false;inp.setAttribute("aria-expanded","true");foc=sel?new Date(sel):new Date(today);view=new Date(foc.getFullYear(),foc.getMonth(),1);render(true)}
function hide(back){if(!open)return;open=false;pop.hidden=true;inp.setAttribute("aria-expanded","false");if(back)inp.focus()}
function pick(x){sel=x;inp.value=fmt(x);iso.value=key(x);hide(true)}
function move(days){const x=new Date(foc);x.setDate(x.getDate()+days);if(x<today)return;foc=x;view=new Date(x.getFullYear(),x.getMonth(),1);render(true)}
btn.onclick=()=>open?hide(true):show();inp.onclick=()=>open?hide(false):show();
inp.onkeydown=e=>{if(["Enter"," ","ArrowDown"].includes(e.key)){e.preventDefault();show()}else if(e.key==="Escape")hide(false);else if(e.key==="Backspace"||e.key==="Delete"){sel=null;inp.value="";iso.value=""}};
pop.onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.d){const p=b.dataset.d.split("-");pick(new Date(+p[0],+p[1]-1,+p[2]))}
else if(b.dataset.n){view=new Date(view.getFullYear(),view.getMonth()+ +b.dataset.n,1);foc=new Date(view);if(foc<today)foc=new Date(today);render(false);const nb=pop.querySelector('.dp-d[tabindex="0"]');(pop.querySelector('[data-n="'+b.dataset.n+'"]:not(:disabled)')||btn).focus()}
else if(b.dataset.a==="today")pick(new Date(today));else if(b.dataset.a==="clear"){sel=null;inp.value="";iso.value="";hide(true)}};
pop.onkeydown=e=>{const k=e.key;if(k==="Escape"){e.preventDefault();hide(true);return}if(!e.target.classList.contains("dp-d"))return;
const mv={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[k];if(mv){e.preventDefault();move(mv)}
else if(k==="PageUp"||k==="PageDown"){e.preventDefault();const x=new Date(foc);x.setMonth(x.getMonth()+(k==="PageUp"?-1:1));if(x<today)return;foc=x;view=new Date(x.getFullYear(),x.getMonth(),1);render(true)}
else if(k==="Home"||k==="End"){e.preventDefault();move(k==="Home"?-((foc.getDay()+6)%7):6-((foc.getDay()+6)%7))}};
box.addEventListener("focusout",()=>setTimeout(()=>{if(open&&!box.contains(d.activeElement))hide(false)},0));
d.addEventListener("click",e=>{if(open&&!box.contains(e.target))hide(false)})}
let stopGlobe=null;
function initPage(){initForm();initReveal();initDate();if(stopGlobe){stopGlobe();stopGlobe=null}stopGlobe=initGlobe()}
const mb=$("#mb"),nv=$("#nv");
if(mb&&nv){const bk=d.createElement("div");bk.className="nv-bk";d.body.appendChild(bk);
const set=o=>{nv.classList.toggle("open",o);bk.classList.toggle("on",o);mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu")};
mb.onclick=()=>set(!nv.classList.contains("open"));bk.onclick=()=>set(false);nv.addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
d.addEventListener("keydown",e=>{if(e.key==="Escape"&&nv.classList.contains("open")){set(false);mb.focus()}});addEventListener("resize",()=>{if(innerWidth>820)set(false)})}
window.WB={initPage,top};
d.addEventListener("DOMContentLoaded",initPage);
addEventListener("load",()=>{const sc=d.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js";sc.async=true;sc.onload=initLenis;d.head.appendChild(sc)});
})();
