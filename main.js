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
function initPage(){initForm();initReveal()}
const mb=$("#mb"),nv=$("#nv");if(mb&&nv)mb.onclick=()=>{const o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.setAttribute("aria-label",o?"Close menu":"Open menu")};
window.WB={initPage,top};
d.addEventListener("DOMContentLoaded",initPage);
addEventListener("load",()=>{const sc=d.createElement("script");sc.src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js";sc.async=true;sc.onload=initLenis;d.head.appendChild(sc)});
})();
