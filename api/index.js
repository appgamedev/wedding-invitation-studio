const crypto=require('crypto');
const {Pool}=require('pg');
const {makeInvite}=require('../public/invite.js');
const I=makeInvite('/art/'),{esc}=I;
const PW=process.env.STUDIO_PASSWORD||'',URL_=process.env.DATABASE_URL||'';
const live=()=>URL_&&PW.length>=12;
let pool,setup;
const q=async(s,a)=>{pool??=new Pool({connectionString:URL_,max:3});
 setup??=pool.query(`create table if not exists docs(path text primary key,coll text not null,data jsonb not null,updated timestamptz default now());create index if not exists docs_coll on docs(coll);create table if not exists files(id text primary key,body bytea not null)`).catch(e=>{setup=null;throw e});
 await setup;return (await pool.query(s,a)).rows};
const same=(a,b)=>{const h=x=>crypto.createHash('sha256').update(String(x)).digest();return crypto.timingSafeEqual(h(a),h(b))};
const sign=e=>crypto.createHmac('sha256',PW).update('studio.'+e).digest('hex');
const authed=req=>{const m=/(?:^|;\s*)studio=(\d+)\.([0-9a-f]{64})/.exec(req.headers.cookie||'');return !!m&&+m[1]>Date.now()&&same(m[2],sign(m[1]))};
const ID='[a-z][a-z0-9]{8,40}',DOC=RegExp(`^weddings/${ID}(/guests/${ID})?$`),COLL=RegExp(`^weddings(/${ID}/guests)?$`);
const put=(p,v)=>q('insert into docs(path,coll,data) values($1,$2,$3) on conflict(path) do update set data=$3,updated=now()',[p,p.slice(0,p.lastIndexOf('/')),JSON.stringify(v)]);
const wedding=async id=>RegExp(`^${ID}$`).test(id||'')?(await q('select data from docs where path=$1',['weddings/'+id]))[0]?.data:null;
const txt=(x,n)=>String(x??'').replace(/\s+/g,' ').trim().slice(0,n);

async function rsvp(b){
 const w=await wedding(b.w),name=txt(b.n,80);if(!w||!name||!/^[yn]$/.test(b.a))return 400;
 const c=`weddings/${b.w}/guests`,all=(await q('select data from docs where coll=$1',[c])).map(r=>r.data);
 // A personal link updates its own guest. A name alone only fills in someone who has not replied yet.
 let g=all.find(x=>x.id===b.g)||all.find(x=>x.status==='wait'&&x.name.trim().toLowerCase()===name.toLowerCase());
 if(!g){if(all.length>=1500)return 429;g={id:'g'+crypto.randomBytes(8).toString('hex'),name,phone:'',table:0}}
 const yes=b.a==='y',song=txt(b.s,120);
 await put(`${c}/${g.id}`,{...g,status:yes?'yes':'no',party:yes?Math.min(12,Math.max(1,parseInt(b.c)||1)):1,meal:yes?txt(b.m,80):'',note:[song&&'Song: '+song,txt(b.t,500)].filter(Boolean).join('. '),table:yes?g.table:0});
 return 200}

function page(w,id){const d={...w};for(const k of ['hostUrl','seats','id'])delete d[k];d.photos=(d.photos||[]).filter(p=>/^[0-9a-f]{32}$/.test(p)).map(p=>'/_blob/'+p);
 const t=`${d.p1} ${(I.L[d.lang]||I.L.en).and} ${d.p2}`;
 return `<!DOCTYPE html><html lang="${esc(d.lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(t)}</title><meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(I.say(I.when(d),d,{day:'numeric',month:'long',year:'numeric'}))}"><link rel="stylesheet" href="${esc(I.fonts)}"><style>html,body{height:100%;margin:0}#i{height:100vh;height:100dvh}${I.css}</style></head><body><div id="i"></div><script src="/invite.js"></script><script>{const I=makeInvite('/art/'),d=${JSON.stringify(d).replace(/</g,'\\u003c')},el=document.getElementById('i'),q=new URLSearchParams(location.search);
el.innerHTML=I.html(d,{guest:(q.get('to')||'').slice(0,80)});
I.wire(el,d,{send:async f=>{const r=await fetch('/api?r=rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,w:${JSON.stringify(id)},g:q.get('g')})});if(!r.ok)throw Error(r.status)}})}</script></body></html>`}

module.exports=async(req,res)=>{
 const u=new URL(req.url,'http://x').searchParams,Q=k=>req.query?.[k]??u.get(k),r=Q('r'),m=req.method;
 const json=(s,b={})=>{res.statusCode=s;res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');res.end(JSON.stringify(b))};
 const html=(s,b)=>{res.statusCode=s;res.setHeader('Content-Type','text/html; charset=utf-8');res.setHeader('Cache-Control','no-store');res.setHeader('X-Robots-Tag','noindex');res.end(b)};
 try{
  if(!live())return r==='state'?json(200,{demo:true}):r==='page'?html(404,'Not found'):json(503,{error:'not set up'});
  const b=typeof req.body==='string'?JSON.parse(req.body||'{}'):req.body||{};
  if(r==='page'){const w=await wedding(Q('id'));return w?html(200,page(w,Q('id'))):html(404,'<!DOCTYPE html><title>Not found</title><p>This invitation could not be found.</p>')}
  if(r==='blob'){const f=/^[0-9a-f]{32}$/.test(Q('id')||'')&&(await q('select body from files where id=$1',[Q('id')]))[0];if(!f)return json(404);res.statusCode=200;res.setHeader('Content-Type','image/jpeg');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Cache-Control','public, max-age=86400');return res.end(f.body)}
  if(r==='rsvp'&&m==='POST')return json(await rsvp(b));
  if(r==='state')return json(200,{auth:authed(req)});
  if(r==='login'&&m==='POST'){if(!same(b.password||'',PW)){await new Promise(y=>setTimeout(y,900));return json(401)}
   const e=Date.now()+30*864e5;res.setHeader('Set-Cookie',`studio=${e}.${sign(e)}; Path=/; Max-Age=2592000; HttpOnly; Secure; SameSite=Strict`);return json(200)}
  if(!authed(req))return json(401);
  if(r==='list'&&COLL.test(Q('c')||''))return json(200,(await q('select data from docs where coll=$1 order by path',[Q('c')])).map(x=>x.data));
  if(r==='doc'&&DOC.test(Q('p')||'')){if(m==='PUT'){await put(Q('p'),b);return json(200)}if(m==='DELETE'){await q('delete from docs where path=$1 or coll=$2',[Q('p'),Q('p')+'/guests']);return json(200)}}
  if(r==='file'&&m==='POST'){const f=Buffer.from(String(b.b64||''),'base64');if(f[0]!==255||f[1]!==216||f.length>3e6)return json(400);const id=crypto.randomBytes(16).toString('hex');await q('insert into files values($1,$2)',[id,f]);return json(200,{id})}
  if(r==='file'&&m==='DELETE'){await q('delete from files where id=$1',[Q('id')]);return json(200,{deleted:true})}
  json(404)
 }catch(e){console.error(e.message);json(500)}};
