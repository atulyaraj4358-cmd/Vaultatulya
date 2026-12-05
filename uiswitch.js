(()=>{
const KEY='vui',root=document.documentElement,B='html[data-ui=brutal] ';
const css=`
#uisw{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:45;width:96px;height:46px;padding:0;border:1px solid rgba(255,255,255,.4);border-radius:99px;background:rgba(255,255,255,.16);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);box-shadow:inset 0 1px 0 #fff6,0 10px 30px rgba(0,0,0,.35);cursor:pointer;display:flex;align-items:center;justify-content:space-around;font-size:1.25rem;box-sizing:border-box;transition:transform .3s cubic-bezier(.2,1.4,.3,1),box-shadow .2s}
#uisw:hover{transform:scale(1.06) rotate(-2deg)}#uisw:active{transform:scale(.9)}#uisw i{font-style:normal;position:relative;z-index:2;pointer-events:none}
#uisw .k{position:absolute;left:4px;top:4px;width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--c1),var(--c3));box-shadow:0 0 18px var(--c1);transition:transform .55s cubic-bezier(.2,1.5,.3,1),border-radius .35s,background .3s;z-index:1}
${B}#uisw{border:3px solid #111;border-radius:0;background:#fff;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:4px 4px 0 #111}
${B}#uisw:hover{transform:translate(-2px,-2px) rotate(-2deg);box-shadow:6px 6px 0 #111}${B}#uisw:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}
${B}#uisw .k{transform:translateX(46px);border-radius:0;background:#ff5ea8;border:3px solid #111;box-shadow:none;width:36px;height:34px;top:3px;left:2px}
#uiw{position:fixed;inset:0;z-index:99999;clip-path:circle(0 at var(--x) var(--y));animation:uiw .5s cubic-bezier(.7,0,.3,1) forwards;display:grid;place-items:center;font:900 clamp(3rem,18vw,9rem) system-ui,sans-serif;letter-spacing:-.05em;pointer-events:all}
#uiw.out{animation:uiwo .45s cubic-bezier(.7,0,.3,1) forwards}
@keyframes uiw{to{clip-path:circle(150% at var(--x) var(--y))}}@keyframes uiwo{from{clip-path:circle(150% at var(--x) var(--y))}to{clip-path:circle(0 at var(--x) var(--y))}}
${B}body{background:#fff6d6 radial-gradient(#1112 1.3px,transparent 1.3px) 0 0/22px 22px;color:#111;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
${B}.orb,${B}.grain,${B}.card::before,${B}.card::after,${B}.btn::after{display:none}
${B}.glass{background:#fff;backdrop-filter:none;-webkit-backdrop-filter:none;border:3px solid #111;border-radius:0;box-shadow:6px 6px 0 #111;color:#111}
${B}nav.glass{background:#ffd23d}${B}.badge.glass{background:#7dff9a;animation:none;font-weight:800}
${B}h1{color:#111;text-transform:uppercase;letter-spacing:-.03em;font-weight:900}${B}.grad{background:#ff5ea8;color:#111;-webkit-background-clip:border-box;background-clip:border-box;padding:0 8px;border:3px solid #111;animation:none}
${B}.btn{background:#ff5ea8;color:#111;border:3px solid #111;border-radius:0;box-shadow:4px 4px 0 #111;font-weight:800;text-transform:uppercase}${B}.btn:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}
${B}.tabs button{color:#111;font-weight:800}${B}.tabs .ind{background:#ffd23d;border:3px solid #111;border-radius:0;top:3px;bottom:3px}
${B}input,${B}textarea,${B}select{background:#fff;color:#111;border:3px solid #111;border-radius:0;font-weight:700}${B}input::placeholder,${B}textarea::placeholder{color:#555}${B}input:focus,${B}textarea:focus,${B}select:focus{box-shadow:4px 4px 0 #ff5ea8}
${B}.card p,${B}.meta{opacity:1}${B}.acts button{background:#fff;color:#111;border:2px solid #111;border-radius:0;font-weight:800}${B}.acts .dl{background:#3dff7a}
${B}.new{background:#ff5ea8;color:#111;border:2px solid #111;border-radius:0}${B}mark{background:#ffd23d;border-radius:0}
${B}.dots i{border:2px solid #111;box-shadow:none;border-radius:0}${B}.pill{background:#ff5ea8;color:#111;border-radius:0;border:2px solid #111}
${B}dialog::backdrop{background:rgba(0,0,0,.55);backdrop-filter:none}${B}.toast button{background:#ffd23d;color:#111;border:2px solid #111;border-radius:0}
${B}.tile em{color:#d6006b}${B}#gov{background:#fff6d6}${B}#gov .gh button{background:#fff;color:#111;border:2px solid #111;border-radius:0}${B}#gov canvas{background:#111;border:3px solid #111;border-radius:0}${B}#gov .go{backdrop-filter:none;border-radius:0}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
let ui=localStorage[KEY]==='brutal'?'brutal':'glass';root.dataset.ui=ui;
const b=document.createElement('button');b.id='uisw';b.type='button';b.setAttribute('role','switch');b.setAttribute('aria-label','Switch UI style: glass or brutalism');b.innerHTML='<span class="k"></span><i>🫧</i><i>🧱</i>';document.body.append(b);
const sync=()=>{b.setAttribute('aria-checked',ui==='brutal');b.title=ui==='brutal'?'Brutalism UI':'Glassmorphism UI'};sync();
b.onclick=()=>{const n=ui==='glass'?'brutal':'glass',apply=()=>{ui=n;root.dataset.ui=n;localStorage[KEY]=n;sync()};
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return apply();
 const r=b.getBoundingClientRect(),w=document.createElement('div');w.id='uiw';w.style.cssText='--x:'+(r.left+r.width/2)+'px;--y:'+(r.top+r.height/2)+'px;background:'+(n==='brutal'?'#ffd23d;color:#111':'#7c5cff;color:#fff');w.textContent=n==='brutal'?'BRUTAL 🧱':'GLASS 🫧';document.body.append(w);
 setTimeout(apply,280);setTimeout(()=>w.classList.add('out'),520);setTimeout(()=>w.remove(),1050)};
})();
