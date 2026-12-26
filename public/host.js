// Gives app.js its storage, uploads and downloads when the studio runs on its own server.
if(!window.claude){
window.STUDIO_HOST=true;
const call=async(q,o={})=>{const r=await fetch('/api?'+new URLSearchParams(q),{headers:{'Content-Type':'application/json'},...o});if(r.status===401)location.reload();if(!r.ok)throw Error(r.status);return r.json()};
const login=()=>new Promise(done=>{const d=document.createElement('dialog');d.style.cssText='border:0;border-radius:14px;padding:26px;max-width:360px;width:90%;background:var(--bg);color:var(--ink)';
 d.innerHTML='<form style="display:grid;gap:16px"><h2>Open your studio</h2><label>Password<input id="pw" type="password" autocomplete="current-password" required></label><p id="perr" role="alert"></p><button class="go">Sign in</button></form>';
 d.addEventListener('cancel',e=>e.preventDefault());document.body.append(d);d.showModal();
 d.querySelector('form').onsubmit=async e=>{e.preventDefault();const r=await fetch('/api?r=login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:d.querySelector('#pw').value})}).catch(()=>null);if(r?.ok){d.remove();done()}else d.querySelector('#perr').textContent=r?.status===401?'That password is not right.':'Could not reach the studio. Try again.'}});
const subs=new Set();
const pull=async(s,force)=>{try{const list=await call({r:'list',c:s.c}),j=JSON.stringify(list);if(!subs.has(s)||(!force&&j===s.last))return;s.last=j;s.cb({docs:list.map(x=>({data:()=>x}))})}catch(e){if(!s.last)s.err?.(e)}};
let again;const refresh=()=>{clearTimeout(again);again=setTimeout(()=>subs.forEach(s=>pull(s,true)),400)};
setInterval(()=>{if(!document.hidden)subs.forEach(s=>pull(s))},20000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)subs.forEach(s=>pull(s))});
const DB={doc:p=>({set:async v=>{await call({r:'doc',p},{method:'PUT',body:JSON.stringify(v)});refresh()},delete:async()=>{await call({r:'doc',p},{method:'DELETE'});refresh()}}),
 collection:c=>({onSnapshot:(cb,err)=>{const s={c,cb,err};subs.add(s);pull(s);return()=>subs.delete(s)}})};
const b64=b=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result.split(',')[1]);r.onerror=n;r.readAsDataURL(b)});
const assets={upload:async b=>call({r:'file'},{method:'POST',body:JSON.stringify({b64:await b64(b)})}),delete:id=>call({r:'file',id},{method:'DELETE'})};
const downloads={save:async({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000)}};
const state=(async()=>{const s=await fetch('/api?r=state').then(r=>r.json()).catch(()=>({demo:true}));if(s.demo)return false;if(!s.auth)await login();return true})();
window.claude={use:async n=>n==='downloads'?downloads:(await state)?{db:DB,assets}[n]||null:null};
}
