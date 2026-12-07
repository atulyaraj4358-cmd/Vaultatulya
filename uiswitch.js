(()=>{
const root=document.documentElement,L=localStorage,B='html[data-ui=brutal] ',G='html[data-ui=glass] ',O='html[data-gfx=off]',LW='html[data-gfx=low] ';
const MODES=[['liquid','💧','LIQUID','#7c5cff;color:#fff'],['glass','🧊','GLASS','#22d3ee;color:#062'],['brutal','🧱','BRUTAL','#ffd23d;color:#111']],GFX=[['high','⚡','High'],['low','🔋','Low'],['off','🚫','Off']];
const css=`
#uisw{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:45;display:flex;padding:4px;box-sizing:border-box;border:1px solid rgba(255,255,255,.4);border-radius:99px;background:rgba(255,255,255,.16);backdrop-filter:blur(18px) saturate(180%);-webkit-backdrop-filter:blur(18px) saturate(180%);box-shadow:inset 0 1px 0 #fff6,0 10px 30px rgba(0,0,0,.35)}
#uisw button,#uigfx{font-size:1.2rem;cursor:pointer;border:0;background:none;color:inherit;transition:transform .3s cubic-bezier(.2,1.4,.3,1)}
#uisw button{width:44px;height:40px;position:relative;z-index:2;padding:0}#uisw button:active,#uigfx:active{transform:scale(.85)}
#uisw .k{position:absolute;left:4px;top:4px;width:44px;height:40px;border-radius:99px;background:linear-gradient(135deg,var(--c1),var(--c3));box-shadow:0 0 18px var(--c1);transform:translateX(calc(var(--i,0)*44px));transition:transform .55s cubic-bezier(.2,1.5,.3,1),border-radius .3s,background .3s;z-index:1}
#uigfx{position:fixed;left:166px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:45;width:48px;height:48px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.16);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 10px 30px rgba(0,0,0,.35)}
${B}#uisw,${B}#uigfx{border:3px solid #111;border-radius:0;background:#fff;backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:4px 4px 0 #111}${B}#uisw .k{border-radius:0;background:#ffd23d;border:3px solid #111;box-shadow:none;width:44px;height:34px;top:3px;left:3px;box-sizing:border-box}
#uiw{position:fixed;inset:0;z-index:99999;clip-path:circle(0 at var(--x) var(--y));animation:uiw .5s cubic-bezier(.7,0,.3,1) forwards;display:grid;place-items:center;font:900 clamp(3rem,18vw,9rem) system-ui,sans-serif;letter-spacing:-.05em}
#uiw.out{animation:uiwo .45s cubic-bezier(.7,0,.3,1) forwards}@keyframes uiw{to{clip-path:circle(150% at var(--x) var(--y))}}@keyframes uiwo{from{clip-path:circle(150% at var(--x) var(--y))}to{clip-path:circle(0 at var(--x) var(--y))}}
${LW}.grain{display:none}${LW}.orb{animation:none;filter:blur(50px)}${LW}.glass{backdrop-filter:blur(8px)}${LW}.card::before,${LW}.ic,${LW}.btn::after{animation:none}
${O} *,${O} *::before,${O} *::after{animation:none!important;transition:none!important}${O} .grain,${O} .orb,${O} .btn::after{display:none}${O} .card::before{display:none}${O}:not([data-ui=brutal]) .glass{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:rgba(32,28,70,.88)}
${G}.glass{background:rgba(255,255,255,.1);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.22);border-radius:16px;box-shadow:0 8px 32px rgba(0,0,0,.35)}
${G}.card::before,${G}.btn::after,${G}.grain{display:none}${G}.orb{opacity:.28}${G}.btn{border-radius:12px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35)}${G}.tabs .ind,${G}.acts button,${G} input,${G} textarea,${G} select{border-radius:12px}
${B}body{background:#fff6d6 radial-gradient(#1112 1.3px,transparent 1.3px) 0 0/22px 22px;color:#111;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
${B}.orb,${B}.grain,${B}.card::before,${B}.card::after,${B}.btn::after{display:none}
${B}.glass{background:#fff;backdrop-filter:none;-webkit-backdrop-filter:none;border:3px solid #111;border-radius:0;box-shadow:6px 6px 0 #111;color:#111}${B}nav.glass{background:#ffd23d}${B}.badge.glass{background:#7dff9a;animation:none;font-weight:800}
${B}h1{color:#111;text-transform:uppercase;letter-spacing:-.03em;font-weight:900}${B}.grad{background:#ff5ea8;color:#111;-webkit-background-clip:border-box;background-clip:border-box;padding:0 8px;border:3px solid #111;animation:none}
${B}.btn{background:#ff5ea8;color:#111;border:3px solid #111;border-radius:0;box-shadow:4px 4px 0 #111;font-weight:800;text-transform:uppercase}${B}.btn:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}
${B}.tabs button{color:#111;font-weight:800}${B}.tabs .ind{background:#ffd23d;border:3px solid #111;border-radius:0;top:3px;bottom:3px}
${B}input,${B}textarea,${B}select{background:#fff;color:#111;border:3px solid #111;border-radius:0;font-weight:700}${B}input::placeholder,${B}textarea::placeholder{color:#555}${B}input:focus,${B}textarea:focus,${B}select:focus{box-shadow:4px 4px 0 #ff5ea8}
${B}.card p,${B}.meta{opacity:1}${B}.acts button{background:#fff;color:#111;border:2px solid #111;border-radius:0;font-weight:800}${B}.acts .dl{background:#3dff7a}
${B}.new{background:#ff5ea8;color:#111;border:2px solid #111;border-radius:0}${B}mark{background:#ffd23d;border-radius:0}${B}.dots i{border:2px solid #111;box-shadow:none;border-radius:0}${B}.pill{background:#ff5ea8;color:#111;border-radius:0;border:2px solid #111}
${B}dialog::backdrop{background:rgba(0,0,0,.55);backdrop-filter:none}${B}.toast button{background:#ffd23d;color:#111;border:2px solid #111;border-radius:0}
${B}.tile em{color:#d6006b}${B}#gov{background:#fff6d6}${B}#gov .gh button{background:#fff;color:#111;border:2px solid #111;border-radius:0}${B}#gov canvas{background:#111;border:3px solid #111;border-radius:0}${B}#gov .go{backdrop-filter:none;border-radius:0}`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
let ui=['liquid','glass','brutal'].includes(L.vui2)?L.vui2:'liquid',gfx=['high','low','off'].includes(L.vgfx)?L.vgfx:'high';
root.dataset.ui=ui;root.dataset.gfx=gfx;
if(gfx==='off'){const i=document.getElementById('intro');if(i){i.remove();root.style.overflow=''}}
const sw=document.createElement('div');sw.id='uisw';sw.setAttribute('role','radiogroup');sw.setAttribute('aria-label','UI style');
sw.innerHTML='<span class="k"></span>'+MODES.map(m=>`<button type="button" role="radio" data-m="${m[0]}" title="${m[2]}" aria-label="${m[2]} UI">${m[1]}</button>`).join('');
const gb=document.createElement('button');gb.id='uigfx';gb.type='button';document.body.append(sw,gb);
const sync=()=>{sw.style.setProperty('--i',MODES.findIndex(m=>m[0]===ui));sw.querySelectorAll('button').forEach(b=>b.setAttribute('aria-checked',b.dataset.m===ui));const g=GFX.find(x=>x[0]===gfx);gb.textContent=g[1];gb.title='Graphics: '+g[2];gb.setAttribute('aria-label','Graphics quality: '+g[2])};sync();
function setUI(n,btn){if(n===ui)return;const m=MODES.find(x=>x[0]===n),apply=()=>{ui=n;root.dataset.ui=n;L.vui2=n;sync()};
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||gfx==='off')return apply();
 const r=btn.getBoundingClientRect(),w=document.createElement('div');w.id='uiw';w.style.cssText='--x:'+(r.left+r.width/2)+'px;--y:'+(r.top+r.height/2)+'px;background:'+m[3];w.textContent=m[2]+' '+m[1];document.body.append(w);
 setTimeout(apply,280);setTimeout(()=>w.classList.add('out'),520);setTimeout(()=>w.remove(),1050)}
sw.onclick=e=>{const b=e.target.closest('button');if(b)setUI(b.dataset.m,b)};
function setG(n,save=true){gfx=n;root.dataset.gfx=n;if(save)L.vgfx=n;sync();if(typeof toast==='function')toast('Graphics: '+GFX.find(x=>x[0]===n)[2],'info')}
gb.onclick=()=>setG(GFX[(GFX.findIndex(x=>x[0]===gfx)+1)%3][0]);
if(!L.vgfx){let n=0,t0=0;const f=t=>{if(document.hidden)return;if(!t0)t0=t;n++;if(t-t0<3500)requestAnimationFrame(f);else if(n/((t-t0)/1000)<32&&!L.vgfx)setG('low',false)};setTimeout(()=>requestAnimationFrame(f),7500)}
})();
