{
const I=makeInvite(),{esc}=I,$=s=>document.querySelector(s),app=$('#app');
const fl=document.createElement('link');fl.rel='stylesheet';fl.href=I.fonts;document.head.append(fl);
const HOST=window.STUDIO_HOST;
const uid=p=>p+[...crypto.getRandomValues(new Uint8Array(12))].map(b=>(b%36).toString(36)).join('');
const address=()=>I.link(cur.hostUrl)||(HOST&&db?location.origin+'/i/'+cur.id:'');
const SAMPLE={netela:['Hanna','Dawit'],tibeb:['Selam','Yonas'],gold:['Bethlehem','Abel'],garden:['Clara','Julian'],night:['Noor','Elias'],riviera:['Sofia','Marco'],deco:['Vivian','Theo'],silk:['Hana','Daniel'],marigold:['Priya','Arjun']};
const nextYear=new Date().getFullYear()+1;
const sample=k=>({design:k,opening:{night:'scratch',deco:'curtain',netela:'curtain',marigold:'curtain'}[k]||'envelope',accent:I.D[k].accent,lang:'en',p1:SAMPLE[k][0],p2:SAMPLE[k][1],heading:'Together with their families',date:nextYear+'-09-18',time:'16:00',place:'',message:'We would love you to be with us as we begin our life together.',eth:false,events:I.D[k].tib?[{title:'Church ceremony',time:'11:00',venue:'',address:''},{title:'Reception',time:'17:00',venue:'',address:''},{title:'Melse',time:'',venue:'',address:''}]:[{title:'Ceremony',time:'16:00',venue:'',address:''},{title:'Dinner and dancing',time:'18:30',venue:'',address:''}],dress:'',gifts:'',giftUrl:'',photos:[],rsvpBy:'',rsvpVia:'whatsapp',rsvpTo:'',meals:[],askSong:true,hostUrl:'',seats:8});

// ---- storage: one document per wedding, one per guest
let db,assets=null,downloads=null,list=[],cur=null,guests=[],tab='Design',filter='all',opened=false,offGuests=null,stopPrev=null,ready=false,msg='';
const pend=new Map(),busy=new Set();
const status=()=>{const e=$('#save');if(e)e.textContent=db===null?HOST?'Demo mode: changes are not saved':'Not saving: open this page signed in to Claude':pend.size||busy.size?'Saving…':msg||(cur?'Saved':'')};
async function flush(p){if(!db||busy.has(p)||!pend.has(p))return;const v=pend.get(p);pend.delete(p);busy.add(p);status();
 try{v===null?await db.doc(p).delete():await db.doc(p).set(v);msg=''}catch(e){msg='Could not save. Check your connection and edit again.'}busy.delete(p);status();flush(p)}
const timers={};
const put=(p,v,wait=0)=>{pend.set(p,v&&JSON.parse(JSON.stringify(v)));status();clearTimeout(timers[p]);timers[p]=setTimeout(()=>flush(p),wait)};
const save=()=>{put('weddings/'+cur.id,cur,600);const i=list.findIndex(x=>x.id===cur.id);i<0?list.push(cur):list[i]=cur};
const saveG=g=>{put(`weddings/${cur.id}/guests/${g.id}`,g);const i=guests.findIndex(x=>x.id===g.id);i<0?guests.push(g):guests[i]=g};
const src=p=>/^data:/.test(p)?p:'/_blob/'+p;

function shadow(el,html){const r=el.shadowRoot||el.attachShadow({mode:'open'});r.innerHTML=`<style>:host{display:block;height:100%}${I.css}</style>${html}`;return r}
const thumbs=()=>app.querySelectorAll('[data-th]').forEach(e=>shadow(e,I.thumb(e.dataset.w?list.find(w=>w.id===e.dataset.w):{...sample(e.dataset.th),...(cur?{p1:cur.p1,p2:cur.p2,date:cur.date,place:cur.place,heading:cur.heading,lang:cur.lang}:{})})));
const nice=w=>I.say(I.when(w),{lang:'en'},{day:'numeric',month:'long',year:'numeric'});
const gallery=on=>[['Habesha designs',1],['More designs',0]].map(([h,x])=>`<h3>${h}</h3><div class="gal">${Object.entries(I.D).filter(e=>!!e[1].tib==x).map(([k,t])=>`<button class="pick" data-a="${on?'design':'new'}" data-v="${k}" ${on?`aria-pressed="${cur.design===k}"`:''}><span class="th" data-th="${k}"></span>${t.name}</button>`).join('')}</div>`).join('');

function home(){
 const s=[...list].sort((a,b)=>(a.date||'').localeCompare(b.date||''));
 app.innerHTML=`<div class="band"><div class="in" style="padding-block:34px"><h1>Wedding invitation studio</h1><p id="save" style="margin-top:8px"></p></div></div>
 <div class="in" style="display:grid;gap:24px;padding-block:30px 60px">
 ${s.length?`<h2>Your clients</h2><div class="gal">${s.map(w=>`<button class="pick" data-a="edit" data-v="${esc(w.id)}"><span class="th" data-th="x" data-w="${esc(w.id)}"></span>${esc(w.p1)} & ${esc(w.p2)}<small>${esc(nice(w))}</small></button>`).join('')}</div>`:''}
 <div><h2>Start a new invitation</h2><p style="margin-top:8px">Choose a design. You can switch it later without losing any details. The names shown are samples.</p></div>${gallery(false)}</div>`;
 thumbs();status()}

const TABS=['Design','Details','Schedule','RSVP','Guests','Tables','Deliver'];
const F=(k,l,t='text',x='')=>`<label>${l}<input id="f-${k}" data-k="${k}" type="${t}" value="${esc(cur[k])}" ${x}></label>`;
const A=(k,l,r=3)=>`<label>${l}<textarea id="f-${k}" data-k="${k}" rows="${r}">${esc(cur[k])}</textarea></label>`;
const S=(k,l,o)=>`<label>${l}<select id="f-${k}" data-k="${k}">${o.map(([v,n])=>`<option value="${v}" ${cur[k]===v?'selected':''}>${n}</option>`).join('')}</select></label>`;
const panes={
Design:()=>`${gallery(true)}<div class="two">${S('opening','How it opens',[['envelope','Envelope with wax seal'],['curtain','Curtains part'],['scratch','Scratch to reveal date'],['none','No opening']])}${S('lang','Language of labels',Object.entries(I.L).map(([k,v])=>[k,v.name]))}</div>${F('accent','Accent color for seal, curtains and buttons','color')}`,
Details:()=>`<div class="two">${F('p1','First partner')}${F('p2','Second partner')}</div>${F('heading','Line above the names')}<div class="two">${F('date','Wedding date','date')}${F('time','Start time','time')}</div><label class="row" style="display:flex"><input id="f-eth" type="checkbox" data-c="eth" ${cur.eth?'checked':''}>Also show the Ethiopian calendar date</label>${F('place','City or venue on the cover')}${A('message','Welcome message',4)}${F('dress','Dress code')}${A('gifts','Note about gifts',2)}${F('giftUrl','Registry link','url','placeholder="https://"')}
 <h3>Photos</h3>${cur.photos.length?`<div class="ph">${cur.photos.map((p,i)=>`<div><img alt="Photo ${i+1}" src="${esc(src(p))}"><button data-a="unphoto" data-v="${i}" style="width:100%;margin-top:6px">Remove</button></div>`).join('')}</div>`:''}<label>Add photos (up to 6)<input id="photo" type="file" accept="image/*" multiple></label><p id="pmsg"></p>`,
Schedule:()=>`<datalist id="evs">${['Telosh','Church ceremony','Reception','Melse','Melsi','Coffee ceremony','Dinner and dancing'].map(x=>`<option value="${x}">`).join('')}</datalist>${cur.events.map((e,i)=>`<div class="item"><div class="two"><label>Event<input id="e${i}t" data-e="${i}" data-f="title" list="evs" value="${esc(e.title)}"></label><label>Time<input id="e${i}h" data-e="${i}" data-f="time" value="${esc(e.time)}"></label></div><label>Venue<input id="e${i}v" data-e="${i}" data-f="venue" value="${esc(e.venue)}"></label><label>Address<input id="e${i}a" data-e="${i}" data-f="address" value="${esc(e.address)}"></label><div class="row"><button data-a="up" data-v="${i}" ${i?'':'disabled'}>Move up</button><button data-a="unevent" data-v="${i}">Remove</button></div></div>`).join('')}<div><button class="go" data-a="event">Add event</button></div>`,
RSVP:()=>`<p class="note">${HOST&&db?'Replies from the live link appear in Guests by themselves. The contact below is a backup, and is used by the downloaded file.':'When a guest replies, their answer opens as a ready-written message to this contact. They tap send.'}</p><div class="two">${S('rsvpVia','Replies arrive by',[['whatsapp','WhatsApp'],['sms','Text message'],['email','Email']])}${F('rsvpTo',cur.rsvpVia==='email'?'Email address':'Phone with country code',cur.rsvpVia==='email'?'email':'tel')}</div>${F('rsvpBy','Reply by','date')}<label>Meal choices, one per line<small>Leave empty to skip this question.</small><textarea id="f-meals" data-meals rows="4">${esc(cur.meals.join('\n'))}</textarea></label><label class="row" style="display:flex"><input id="f-song" type="checkbox" data-c="askSong" ${cur.askSong?'checked':''}>Ask for a song request</label>`,
Guests(){const n=k=>guests.filter(g=>g.status===k),seats=n('yes').reduce((a,g)=>a+(+g.party||1),0),meals={};n('yes').forEach(g=>{if(g.meal)meals[g.meal]=(meals[g.meal]||0)+(+g.party||1)});
 const show=guests.filter(g=>filter==='all'||g.status===filter).sort((a,b)=>a.name.localeCompare(b.name));
 return `<div class="stats"><div><b>${guests.length}</b><span>Invited</span></div><div><b>${guests.length-n('wait').length}</b><span>Replied</span></div><div><b>${seats}</b><span>Seats</span></div><div><b>${n('no').length}</b><span>Declined</span></div></div>
 ${Object.keys(meals).length?`<p>Meals: ${Object.entries(meals).map(([m,c])=>`${esc(m)} ${c}`).join(', ')}</p>`:''}
 <div class="tabl"><div class="item"><label>Add guests, one name per line<textarea id="bulk" rows="4" placeholder="Name, phone (optional)"></textarea></label><div><button class="go" data-a="bulk">Add guests</button></div></div><div class="item"><label>Log a reply<textarea id="paste" rows="4" placeholder="Paste the RSVP message you received"></textarea></label><div class="row"><button class="go" data-a="paste">Log reply</button><span id="lmsg" role="status"></span></div></div></div>
 <div class="row"><label style="flex:1 1 180px">Show<select id="filter"><option value="all">Everyone</option>${[['wait','Waiting'],['yes','Attending'],['no','Declined']].map(([v,l])=>`<option value="${v}" ${filter===v?'selected':''}>${l}</option>`).join('')}</select></label>${downloads?'<button data-a="csv" style="align-self:end">Download list (CSV)</button>':''}</div>
 <div>${show.map(g=>`<div class="g"><div class="nm"><span>${esc(g.name)}${g.note?` <small style="font-weight:400">${esc(g.note)}</small>`:''}</span><button data-a="unguest" data-v="${esc(g.id)}">Remove</button></div>
 <label>Reply<select id="s${esc(g.id)}" data-g="${esc(g.id)}" data-f="status">${[['wait','Waiting'],['yes','Attending'],['no','Declined']].map(([v,l])=>`<option value="${v}" ${g.status===v?'selected':''}>${l}</option>`).join('')}</select></label>
 <label>Party size<input id="p${esc(g.id)}" type="number" min="1" max="12" data-g="${esc(g.id)}" data-f="party" value="${esc(g.party)}"></label>
 <label>Meal<input id="m${esc(g.id)}" data-g="${esc(g.id)}" data-f="meal" value="${esc(g.meal)}"></label>
 <button data-a="invite" data-v="${esc(g.id)}">Copy invite</button>${(g.phone||'').replace(/\D/g,'')&&address()?`<a class="b" target="_blank" rel="noopener" href="https://wa.me/${g.phone.replace(/\D/g,'')}?text=${encodeURIComponent(inviteText(g))}">WhatsApp</a>`:''}</div>`).join('')||`<p class="note">${guests.length?'No guests match this filter.':'No guests yet. Add names above to start tracking replies.'}</p>`}</div>`},
Tables(){const y=guests.filter(g=>g.status==='yes'),cap=+cur.seats||8,max=Math.max(0,...y.map(g=>+g.table||0));
 const mv=g=>`<label class="two" style="align-items:center"><span>${esc(g.name)} (${+g.party||1})</span><select id="t${esc(g.id)}" data-g="${esc(g.id)}" data-f="table"><option value="0">No table</option>${[...Array(max+1).keys()].map(i=>`<option value="${i+1}" ${+g.table===i+1?'selected':''}>Table ${i+1}</option>`).join('')}</select></label>`;
 const free=y.filter(g=>!+g.table);
 return y.length?`<div class="row"><label>Seats per table<input id="f-seats" data-k="seats" type="number" min="2" max="24" value="${esc(cap)}"></label><button class="go" data-a="seat" style="align-self:end">Seat everyone</button><button data-a="unseat" style="align-self:end">Clear tables</button></div>
 ${free.length?`<h3>Waiting for a table</h3><div class="tabl">${free.map(mv).join('')}</div>`:''}
 <div class="tabl">${[...Array(max).keys()].map(i=>{const at=y.filter(g=>+g.table===i+1),used=at.reduce((a,g)=>a+(+g.party||1),0),n=Math.max(cap,used);return `<div class="item"><svg viewBox="0 0 150 150" role="img" aria-label="Table ${i+1}, ${used} of ${cap} seats">${[...Array(n).keys()].map(s=>`<circle cx="${75+60*Math.sin(s/n*6.283)}" cy="${75-60*Math.cos(s/n*6.283)}" r="${n>14?7:10}" fill="${s<used?'var(--ac)':'none'}" stroke="var(--ac)" stroke-width="2"/>`).join('')}<circle cx="75" cy="75" r="43" fill="var(--band)"/><text x="75" y="84" text-anchor="middle" font-size="27" fill="var(--ink)" font-family="Young Serif,serif">${i+1}</text></svg><p style="text-align:center">${used} of ${cap} seats${used>cap?', over capacity':''}</p>${at.map(mv).join('')}</div>`}).join('')}</div>`:'<p class="note">Guests appear here once they are marked as attending in Guests.</p>'},
Deliver(){const miss=[[cur.date,'wedding date'],[cur.place,'city or venue'],[cur.events.some(e=>e.venue||e.address),'a venue in the schedule'],[I.sendUrl(cur,'x'),'RSVP contact']].filter(x=>!x[0]).map(x=>x[1]);
 return `${miss.length?`<p class="note"><b>Still missing:</b> ${miss.join(', ')}.</p>`:''}${HOST&&db?`<div class="item"><h3>Live link</h3><p style="overflow-wrap:anywhere">${esc(location.origin)}/i/${esc(cur.id)}</p><p>This invitation is online now, and edits show up right away. In Guests, copy a personal invite for each person so it greets them by name.</p><div class="row"><button class="go" data-a="copylink">Copy link</button><a class="b" target="_blank" rel="noopener" href="/i/${esc(cur.id)}">Open</a></div></div><h2>Or host it elsewhere</h2>`:''}<ol><li><h3>Download the invitation</h3><p>You get one web page file with the design, photos and RSVP inside.</p>${downloads?'<button class="go" data-a="export">Download invitation</button>':'<p class="note">Downloads are not available in this view. Open the page in Claude, signed in as its owner.</p>'}<p id="xmsg" role="status"></p></li>
 <li><h3>Put it online</h3><p>Upload the file to your website or any web host. Each client can have their own address.</p>${F('hostUrl','Web address of this invitation','url','placeholder="https://"')}</li>
 <li><h3>Send it</h3><p>In Guests, copy a personal invite for each person. The link greets them by name and fills in their reply.</p></li></ol>
 <div style="border-top:1px solid var(--line);padding-top:20px"><button data-a="delete">Delete this client</button></div>`}};

const inviteText=g=>{const t=I.L[cur.lang]||I.L.en;let u=address();if(u){const x=new URL(u);x.searchParams.set('to',g.name);if(HOST)x.searchParams.set('g',g.id);u=x.href}return `${t.dear}${t.gap??' '}${g.name},\n${cur.p1} ${t.and} ${cur.p2}, ${I.say(I.when(cur),cur,{day:'numeric',month:'long',year:'numeric'})}\n${t.open}: ${u}`};

function editor(){
 const split=TABS.indexOf(tab)<4;
 app.innerHTML=`<div class="band"><div class="in" style="padding-top:16px"><div class="row" style="justify-content:space-between"><button data-a="home">All clients</button><span id="save" role="status"></span></div><h1 id="ttl" style="margin:16px 0 14px;font-size:clamp(28px,5vw,40px)">${esc(cur.p1)} & ${esc(cur.p2)}</h1><div class="tabs" role="tablist">${TABS.map(t=>`<button role="tab" data-a="tab" data-v="${t}" aria-selected="${t===tab}">${t}</button>`).join('')}</div></div></div>
 <div class="in work ${split?'split':''}"><div class="pane" id="pane"></div>${split?`<aside class="phone" aria-label="Preview"><div class="scrn" id="prev"></div><div class="row"><button data-a="replay">Replay opening</button><button class="go shut" data-a="peek">Back to editing</button></div></aside><button class="go fab" data-a="peek">Preview</button>`:''}</div>`;
 pane();if(split)preview();const s=app.querySelector('[aria-selected=true]');s.parentNode.scrollLeft=s.offsetLeft-60;status()}
function pane(){const p=$('#pane');if(!p)return;p.innerHTML=panes[tab]();if(tab==='Design')thumbs()}
function preview(){const e=$('#prev');if(!e)return;const top=e.shadowRoot?.querySelector('.view')?.scrollTop||0;stopPrev?.();const r=shadow(e,I.html(cur,{opened,src}));stopPrev=I.wire(r,cur,{onopen:()=>opened=true});if(opened)r.querySelector('.view').scrollTop=top}
let pt;const soon=()=>{clearTimeout(pt);pt=setTimeout(preview,250)};

function go(id){location.hash=id||'';route()}
function route(){const id=location.hash.slice(1),w=list.find(x=>x.id===id);
 if(cur&&w&&cur.id===w.id)return;
 offGuests?.();offGuests=null;stopPrev?.();stopPrev=null;guests=[];
 if(!w){cur=null;home();return}
 cur=JSON.parse(JSON.stringify(w));opened=false;editor();watchGuests();scrollTo(0,0)}
function watchGuests(){if(!db||!cur||offGuests)return;const id=cur.id;
 offGuests=db.collection(`weddings/${id}/guests`).onSnapshot(s=>{if(!cur||cur.id!==id||pend.size||busy.size)return;guests=s.docs.map(x=>({...x.data()}));if(tab==='Guests'||tab==='Tables'){if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))pane()}},()=>{msg='Could not load guests';status()})}

const toData=b=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result);r.onerror=n;r.readAsDataURL(b)});
async function shrink(f){const b=await createImageBitmap(f),k=Math.min(1,1400/Math.max(b.width,b.height)),c=document.createElement('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);return new Promise(y=>c.toBlob(y,'image/jpeg',.84))}
async function build(w){const d=JSON.parse(JSON.stringify(w));d.photos=await Promise.all(d.photos.map(async p=>{if(/^data:/.test(p))return p;const r=await fetch(src(p));if(!r.ok)throw Error('photo');return toData(await r.blob())}));
 const pic=I.D[d.design]?.img;if(pic){const r=await fetch('art/'+pic);if(!r.ok)throw Error('photo');d.artSrc=await toData(await r.blob())}
 for(const k of ['hostUrl','seats','id'])delete d[k];
 const t=`${d.p1} ${(I.L[d.lang]||I.L.en).and} ${d.p2}`,E='</'+'script>';
 return `<!DOCTYPE html><html lang="${esc(d.lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t)}</title><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(I.say(I.when(d),d,{day:'numeric',month:'long',year:'numeric'}))}"><link rel="stylesheet" href="${esc(I.fonts)}"><style>html,body{height:100%;margin:0}#i{height:100vh;height:100dvh}${I.css}</style></head><body><div id="i"></div><script>${makeInvite.toString()}
const I=makeInvite(),d=${JSON.stringify(d).replace(/</g,'\\u003c')},el=document.getElementById('i'),guest=(new URLSearchParams(location.search).get('to')||'').slice(0,80);
el.innerHTML=I.html(d,{guest});I.wire(el,d);${E}</body></html>`}
window.__build=build;

function logReply(text){const out=[];for(const b of text.split(/RSVP · /).slice(1)){const v=b.split(/\r?\n/).slice(1,7).map(l=>l.slice(l.indexOf(':')+1).trim());if(!v[0]||!/[✓✗]/.test(v[1]||''))continue;
  const c=x=>x&&x!=='-'?x:'',g={...(guests.find(x=>x.name.trim().toLowerCase()===v[0].toLowerCase())||{id:uid('g'),name:v[0],phone:'',table:0})};
  g.status=v[1].includes('✓')?'yes':'no';g.party=Math.max(1,parseInt(v[2])||1);g.meal=c(v[3]);g.note=[c(v[4])&&'Song: '+c(v[4]),c(v[5])].filter(Boolean).join('. ');if(g.status==='no')g.table=0;saveG(g);out.push(g.name)}return out}
window.__log=logReply;

const act={
 home:()=>go(''),edit:v=>go(v),
 new(v){const w={...sample(v),id:uid('w')};list.push(w);put('weddings/'+w.id,w);tab='Details';go(w.id)},
 tab(v){tab=v;editor()},
 design(v){if(cur.accent===I.D[cur.design].accent)cur.accent=I.D[v].accent;cur.design=v;save();pane();preview()},
 replay(){opened=false;preview()},
 peek(){$('.phone').classList.toggle('show')},
 async copylink(v,b){try{await navigator.clipboard.writeText(location.origin+'/i/'+cur.id);b.textContent='Copied'}catch{b.textContent='Copy was blocked'}},
 event(){cur.events.push({title:'',time:'',venue:'',address:''});save();pane();soon()},
 unevent(v){cur.events.splice(v,1);save();pane();soon()},
 up(v){cur.events.splice(v-1,0,cur.events.splice(v,1)[0]);save();pane();soon()},
 unphoto(v){const [p]=cur.photos.splice(v,1);save();pane();soon();if(assets&&!/^data:/.test(p))assets.delete(p).catch(()=>{})},
 bulk(){const l=$('#bulk').value.split('\n').map(x=>x.trim()).filter(Boolean);l.forEach(x=>{const [n,...p]=x.split(',');if(n.trim())saveG({id:uid('g'),name:n.trim(),phone:p.join(',').trim(),status:'wait',party:1,meal:'',note:'',table:0})});pane()},
 paste(){const n=logReply($('#paste').value);if(n.length)pane();$('#lmsg').textContent=n.length?'Logged '+n.join(', '):'That does not look like an RSVP message. Paste the whole message.'},
 unguest(v,b){if(!sure(b))return;guests=guests.filter(g=>g.id!==v);put(`weddings/${cur.id}/guests/${v}`,null);pane()},
 async invite(v,b){if(!address()){b.textContent='Add web address in Deliver';return}try{await navigator.clipboard.writeText(inviteText(guests.find(g=>g.id===v)));b.textContent='Copied'}catch{b.textContent='Copy was blocked'}},
 seat(){const cap=+cur.seats||8,t=[];guests.filter(g=>g.status==='yes').sort((a,b)=>b.party-a.party).forEach(g=>{const n=+g.party||1;let i=t.findIndex(u=>u+n<=cap);if(i<0)i=t.push(0)-1;t[i]+=n;saveG({...g,table:i+1})});pane()},
 unseat(){guests.filter(g=>+g.table).forEach(g=>saveG({...g,table:0}));pane()},
 async csv(){const q=x=>{x=String(x??'');if(/^[=+\-@]/.test(x)&&!/^\+[\d ()-]+$/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'};
  const t=[['Name','Phone','Reply','Party size','Meal','Note','Table'],...guests.map(g=>[g.name,g.phone,{wait:'Waiting',yes:'Attending',no:'Declined'}[g.status],g.party,g.meal,g.note,+g.table||''])].map(r=>r.map(q).join(',')).join('\r\n');
  try{await downloads.save({filename:'guest-list.csv',data:new Blob(['\ufeff'+t],{type:'text/csv'})})}catch{}},
 async export(v,b){const m=$('#xmsg');b.disabled=true;m.textContent='Preparing…';try{const h=await build(cur);await downloads.save({filename:(`${cur.p1}-${cur.p2}`.normalize('NFD').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'').toLowerCase()||'invitation')+'.html',data:new Blob([h],{type:'text/html'})});m.textContent='Downloaded.'}catch(e){m.textContent=e.message==='photo'?'A photo could not be loaded. Remove it and add it again.':'The download did not go through. Please try again.'}b.disabled=false},
 delete(v,b){if(!sure(b))return;const id=cur.id;guests.forEach(g=>put(`weddings/${id}/guests/${g.id}`,null));cur.photos.forEach(p=>assets&&!/^data:/.test(p)&&assets.delete(p).catch(()=>{}));clearTimeout(timers['weddings/'+id]);put('weddings/'+id,null);list=list.filter(w=>w.id!==id);go('')}};
function sure(b){if(b.dataset.sure)return true;b.dataset.sure=1;const t=b.textContent;b.textContent='Tap again to '+t.toLowerCase();setTimeout(()=>{delete b.dataset.sure;b.textContent=t},4000);return false}

app.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act[b.dataset.a](b.dataset.v,b)});
app.addEventListener('input',e=>{const x=e.target,s=x.dataset;if(!cur)return;
 if(s.k){if(s.k==='lang')for(const [k,i] of [['heading',0],['message',1]])if(Object.values(I.L).some(l=>l.defs[i]===cur[k]))cur[k]=I.L[x.value].defs[i];cur[s.k]=x.value;if(s.k==='p1'||s.k==='p2')$('#ttl').textContent=`${cur.p1} & ${cur.p2}`}
 else if(s.e)cur.events[s.e][s.f]=x.value;else if('meals' in s)cur.meals=x.value.split('\n').map(v=>v.trim()).filter(Boolean);else if(s.c)cur[s.c]=x.checked;else return;
 save();soon()});
app.addEventListener('change',async e=>{const x=e.target,s=x.dataset;
 if(s.g){const g={...guests.find(q=>q.id===s.g)};g[s.f]=s.f==='party'?Math.max(1,+x.value||1):s.f==='table'?+x.value:x.value;if(g.status!=='yes')g.table=0;saveG(g);if(s.f!=='meal')pane()}
 else if(x.id==='filter'){filter=x.value;pane()}
 else if(s.k==='rsvpVia'||s.k==='seats')pane();
 else if(x.id==='photo'){const m=$('#pmsg'),w=cur;m.textContent='Adding photos…';let bad=0;
  for(const f of [...x.files].slice(0,6-w.photos.length))try{const b=await shrink(f);w.photos.push(assets?(await assets.upload(b)).id:await toData(b))}catch{bad++}
  if(cur===w){if(assets)save();pane();soon();if(bad)$('#pmsg').textContent='Some photos could not be added. Use JPEG or PNG.';else if(!assets)$('#pmsg').textContent='Photos stay only until you close this page, because saving is unavailable.'}}});
addEventListener('hashchange',()=>ready&&route());

const start=async s=>{if(s?.tab)tab=s.tab;ready=true;home();
 if(!window.claude?.use){db=null;status();return}
 claude.use('assets').then(a=>assets=a,()=>{});claude.use('downloads').then(d=>{downloads=d;if(cur&&!$('#pane').contains(document.activeElement)&&(tab==='Deliver'||tab==='Guests'))pane()},()=>{});
 msg='Opening your clients…';status();
 db=await claude.use('db').catch(()=>null);if(!db){db=null;status();return}
 [...pend.keys()].forEach(flush);watchGuests();
 db.collection('weddings').onSnapshot(q=>{msg='';const got=q.docs.map(x=>({...x.data()})),mine=list.filter(w=>pend.has('weddings/'+w.id)||busy.has('weddings/'+w.id)||(cur&&cur.id===w.id));
  list=[...got.filter(w=>!mine.some(m=>m.id===w.id)&&pend.get('weddings/'+w.id)!==null),...mine];cur?status():route()},()=>{msg='Could not load your clients. Reload to try again.';status()})};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({tab}));hot?.ready?hot.ready(start):start();
}
