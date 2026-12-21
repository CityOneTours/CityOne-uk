(()=>{const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const h=$(".hdr");const sc=()=>h&&h.classList.toggle("solid",scrollY>40||!$(".hero2,.ph-hero"));sc();addEventListener("scroll",sc,{passive:true});
const mn=$(".mnav");$(".burger")?.addEventListener("click",()=>mn.classList.add("open"));$$(".mnav a,.mnav button").forEach(e=>e.addEventListener("click",()=>mn.classList.remove("open")));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});$$(".rv").forEach(e=>io.observe(e));
$$(".rail").forEach(r=>{let d=0,x=0,l=0;r.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")return;d=1;x=e.pageX;l=r.scrollLeft});addEventListener("pointerup",()=>d=0);r.addEventListener("pointermove",e=>{if(d)r.scrollLeft=l-(e.pageX-x)})});
const px=$$("[data-px]");if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&px.length)addEventListener("scroll",()=>px.forEach(e=>{const r=e.parentElement.getBoundingClientRect();e.style.transform=`translateY(${r.top*-.08}px) scale(1.12)`}),{passive:true});
// consent
const ck=$(".ck"),cs=()=>localStorage.getItem("c1-consent");
const load=()=>{if(cs()==="all"&&C1.analyticsId&&!window.__an){window.__an=1;/* load analytics here, only after consent */}};
if(ck){if(!cs())ck.classList.add("show");load();$$("[data-ck]",ck).forEach(b=>b.addEventListener("click",()=>{localStorage.setItem("c1-consent",b.dataset.ck);ck.classList.remove("show");load()}));$$("[data-ckopen]").forEach(b=>b.addEventListener("click",()=>ck.classList.add("show")))}
// enquiry modal
const m=$(".modal");const close=()=>m.classList.remove("open");
$$("[data-enquire]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();const f=$("form.enq",m);const v=b.dataset.enquire;if(v){f.package.value=v;const d=b.dataset.dest;if(d)f.destination.value=d}m.classList.add("open");f.fullname.focus()}));
m?.addEventListener("click",e=>{if(e.target===m||e.target.closest(".mx"))close()});addEventListener("keydown",e=>{if(e.key==="Escape")close()});
$$("form.enq").forEach(f=>f.addEventListener("submit",async e=>{e.preventDefault();const o=$(".msg",f);o.className="msg";let ok=true;
const chk=(n,t,fn)=>{const el=f[n],er=el.parentElement.querySelector(".err");const bad=!fn(el.value.trim());if(er)er.textContent=bad?t:"";if(bad)ok=false};
chk("fullname","Please enter your full name.",v=>v.length>1);chk("email","Please enter a valid email address.",v=>/^\S+@\S+\.\S+$/.test(v));chk("phone","Please enter a UK contact number.",v=>v.replace(/\D/g,"").length>=10);
const pe=f.privacy.parentElement.querySelector(".err");if(pe)pe.textContent=f.privacy.checked?"":"Please accept the privacy notice.";if(!f.privacy.checked)ok=false;
if(!ok){const bad=f.querySelector(".err:not(:empty)");if(bad)bad.closest("div").querySelector("input,select,textarea")?.focus();o.className="msg bad";o.textContent="Please check the highlighted fields and try again.";o.scrollIntoView({block:"nearest",behavior:"smooth"});return}if(f.website.value)return;
if(!C1.endpoint){o.className="msg bad";o.textContent="Sorry, online enquiries are not switched on yet. Please contact us by email or phone.";return}
const b=f.querySelector("button");b.disabled=true;o.className="msg";o.textContent="Sending your enquiry...";
try{const r=await fetch(C1.endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(f)))});const j=await r.json().catch(()=>({}));if(!r.ok||j.success===false)throw new Error(j.message||("HTTP "+r.status));f.reset();o.className="msg ok";o.textContent="Thank you. Your enquiry has been sent and we will be in touch. This is an enquiry, not a confirmed booking."}
catch(err){console.error("Enquiry failed:",err);o.className="msg bad";o.textContent="Sorry, we could not send your enquiry ("+err.message+"). Please try again or email info@cityonetours.co.uk."}
b.disabled=false;o.scrollIntoView({block:"nearest",behavior:"smooth"})}));
const sl=$$(".slide"),dt=$$(".dots button");if(sl.length){let i=0,t;const go=n=>{sl[i].classList.remove("on");dt[i]&&dt[i].classList.remove("on");i=(n+sl.length)%sl.length;sl[i].classList.add("on");dt[i]&&dt[i].classList.add("on")};const run=()=>{clearInterval(t);if(!matchMedia("(prefers-reduced-motion:reduce)").matches)t=setInterval(()=>go(i+1),6000)};dt.forEach((b,n)=>b.addEventListener("click",()=>{go(n);run()}));document.addEventListener("visibilitychange",()=>document.hidden?clearInterval(t):run());run()}
})();
