/* HIGHERGLYPH handoff · lets the orb landing pass the file you dropped to this page.
   Does nothing unless the page was opened with ?handoff (so the page works exactly as before). The file never leaves this browser. */
(function(){if(!/[?&]handoff\b/.test(location.search))return;
  const open=()=>new Promise((ok,no)=>{const r=indexedDB.open('higherglyph',1);r.onupgradeneeded=()=>r.result.createObjectStore('handoff');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  const take=async()=>{const db=await open();return new Promise(ok=>{const r=db.transaction('handoff','readonly').objectStore('handoff').get('file');r.onsuccess=()=>{const v=r.result;ok(v?new File([v.blob],v.name,{type:v.type}):null)};r.onerror=()=>ok(null)})};
  const give=f=>{const dt=new DataTransfer();dt.items.add(f);const inp=document.querySelector('input[type=file]');
    if(inp){try{inp.files=dt.files;inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));return 'input'}catch(e){}}
    const el=document.elementFromPoint(innerWidth/2,innerHeight/2)||document.body;for(const ty of ['dragenter','dragover','drop'])el.dispatchEvent(new DragEvent(ty,{bubbles:true,cancelable:true,dataTransfer:dt}));return 'drop'};
  const go=async()=>{try{const f=await take();if(!f)return;setTimeout(()=>{try{if(typeof enterDoor==='function')enterDoor(2)}catch(e){}window.HG_HANDOFF=give(f)+':'+f.name},900)}catch(e){console.warn('handoff',e)}};
  if(document.readyState==='complete')go();else addEventListener('load',go)})();

/* ◯ orb · a way back to the orb landing from every tool page */
(function(){if(window.HG_NO_ORB_CHIP)return;const me=document.currentScript,home=me?new URL('orb.html',me.src).href:'orb.html',lift=(me&&me.dataset.chipBottom)||'14';const add=()=>{if(document.getElementById('hgOrbChip'))return;const a=document.createElement('a');a.id='hgOrbChip';a.href=home;a.title='back to the orb';
a.innerHTML='<span style="display:inline-block;width:13px;height:13px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#bfe6ff,#2f86e8 60%,#1b4fb8);box-shadow:0 0 8px #4aa3ff99;margin-right:7px;vertical-align:-2px;position:relative"><b style="position:absolute;inset:0;color:#fff;font:700 11px/13px system-ui;text-align:center">+</b></span>orb';
a.style.cssText='position:fixed;left:14px;bottom:'+lift+'px;z-index:2147483000;padding:7px 13px 7px 9px;border-radius:999px;background:#fbf8f1ee;color:#3b3a52;font:600 12px/1 system-ui,sans-serif;letter-spacing:.06em;text-decoration:none;box-shadow:0 2px 10px #3b3a5222;border:1px solid #3b3a5215';
document.body.appendChild(a)};if(document.body)add();else addEventListener('DOMContentLoaded',add)})();
