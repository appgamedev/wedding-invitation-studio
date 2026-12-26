// The invitation itself. makeInvite() is self-contained: the studio previews with it,
// and app.js copies its source into every downloaded invitation.
function makeInvite(base='art/'){
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const range=n=>[...Array(n).keys()];

const L={
en:{defs:['Together with their families','We would love you to be with us as we begin our life together.'],name:'English',loc:'en-GB',and:'&',open:'Open the invitation',scratch:'Scratch to reveal the date',dear:'Dear',until:'Until we say I do',days:'days',hours:'hours',mins:'minutes',secs:'seconds',today:'Today is the day',plan:'The day',map:'Open map',cal:'Add to calendar',dress:'Dress code',gifts:'Gifts',giftBtn:'Open registry',photos:'Our moments',rsvp:'Will you join us?',by:'Please reply by',yname:'Your name',coming:'Attending',yes:'Joyfully accept',no:'Sadly decline',count:'Number of guests',meal:'Meal choice',song:'A song that gets you dancing',note:'Message or dietary needs',send:'Send reply',ready:'Your reply is ready. Tap below to send it.',via:'Send reply now',thanks:'Thank you. Your reply has been received.'},
es:{defs:['Junto a sus familias','Nos encantaría que nos acompañes al comenzar nuestra vida juntos.'],name:'Español',loc:'es',and:'y',open:'Abrir la invitación',scratch:'Rasca para descubrir la fecha',dear:'Para',until:'Falta muy poco',days:'días',hours:'horas',mins:'minutos',secs:'segundos',today:'Hoy es el día',plan:'El gran día',map:'Ver mapa',cal:'Añadir al calendario',dress:'Código de vestimenta',gifts:'Regalos',giftBtn:'Ver lista de regalos',photos:'Nuestros momentos',rsvp:'¿Nos acompañas?',by:'Confirma antes del',yname:'Tu nombre',coming:'Asistencia',yes:'Sí, allí estaré',no:'No podré asistir',count:'Número de personas',meal:'Menú',song:'Una canción para bailar',note:'Mensaje o alergias',send:'Enviar respuesta',ready:'Tu respuesta está lista. Toca abajo para enviarla.',via:'Enviar ahora',thanks:'Gracias. Hemos recibido tu respuesta.'},
fr:{defs:['Avec leurs familles','Nous serions heureux de vous avoir à nos côtés pour ce nouveau départ.'],name:'Français',loc:'fr',and:'et',open:"Ouvrir l’invitation",scratch:'Grattez pour découvrir la date',dear:'Pour',until:'Avant le grand jour',days:'jours',hours:'heures',mins:'minutes',secs:'secondes',today:"C’est aujourd’hui",plan:'Le grand jour',map:'Voir la carte',cal:'Ajouter au calendrier',dress:'Tenue',gifts:'Cadeaux',giftBtn:'Voir la liste',photos:'Nos moments',rsvp:'Serez-vous des nôtres ?',by:'Réponse avant le',yname:'Votre nom',coming:'Présence',yes:'Oui, avec joie',no:'Non, avec regret',count:'Nombre de personnes',meal:'Menu',song:'Une chanson pour danser',note:'Message ou allergies',send:'Envoyer la réponse',ready:'Votre réponse est prête. Touchez ci-dessous pour l’envoyer.',via:'Envoyer maintenant',thanks:'Merci. Votre réponse est bien arrivée.'},
pt:{defs:['Com as suas famílias','Será uma alegria ter você conosco no início da nossa vida juntos.'],name:'Português',loc:'pt',and:'e',open:'Abrir o convite',scratch:'Raspe para descobrir a data',dear:'Para',until:'Contagem regressiva',days:'dias',hours:'horas',mins:'minutos',secs:'segundos',today:'É hoje',plan:'O grande dia',map:'Ver mapa',cal:'Adicionar ao calendário',dress:'Traje',gifts:'Presentes',giftBtn:'Ver lista de presentes',photos:'Nossos momentos',rsvp:'Você vem?',by:'Responda até',yname:'Seu nome',coming:'Presença',yes:'Sim, com alegria',no:'Não poderei ir',count:'Número de pessoas',meal:'Menu',song:'Uma música para dançar',note:'Mensagem ou alergias',send:'Enviar resposta',ready:'Sua resposta está pronta. Toque abaixo para enviar.',via:'Enviar agora',thanks:'Obrigado. Recebemos sua resposta.'},
it:{defs:['Insieme alle loro famiglie','Saremo felici di avervi con noi all’inizio della nostra vita insieme.'],name:'Italiano',loc:'it',and:'e',open:"Apri l’invito",scratch:'Gratta per scoprire la data',dear:'Per',until:'Al grande giorno mancano',days:'giorni',hours:'ore',mins:'minuti',secs:'secondi',today:'È oggi',plan:'Il grande giorno',map:'Apri la mappa',cal:'Aggiungi al calendario',dress:'Abbigliamento',gifts:'Regali',giftBtn:'Vedi la lista',photos:'I nostri momenti',rsvp:'Sarai dei nostri?',by:'Rispondi entro il',yname:'Il tuo nome',coming:'Presenza',yes:'Sì, con gioia',no:'Purtroppo no',count:'Numero di persone',meal:'Menu',song:'Una canzone per ballare',note:'Messaggio o allergie',send:'Invia risposta',ready:'La tua risposta è pronta. Tocca qui sotto per inviarla.',via:'Invia ora',thanks:'Grazie. Abbiamo ricevuto la tua risposta.'},
am:{defs:['ከቤተሰቦቻቸው ጋር','አዲሱን ሕይወታችንን ስንጀምር ከእኛ ጋር እንድትሆኑ በደስታ እንጋብዛለን።'],name:'አማርኛ (Amharic)',loc:'am',and:'እና',open:'ግብዣውን ይክፈቱ',scratch:'ቀኑን ለማየት ይፋቁ',dear:'ለ',gap:'',until:'የቀረው ጊዜ',days:'ቀናት',hours:'ሰዓታት',mins:'ደቂቃዎች',secs:'ሰከንዶች',today:'ዛሬ ነው ቀኑ',plan:'የሠርጉ ቀን',map:'ካርታ ይክፈቱ',cal:'ወደ ቀን መቁጠሪያ ጨምር',dress:'አለባበስ',gifts:'ስጦታ',giftBtn:'የስጦታ ዝርዝር',photos:'ትዝታዎቻችን',rsvp:'ይገኛሉ?',by:'እባክዎ እስከዚህ ቀን ያሳውቁን፦',yname:'ስምዎ',coming:'መገኘት',yes:'በደስታ እገኛለሁ',no:'አዝናለሁ፣ አልችልም',count:'የእንግዶች ብዛት',meal:'የምግብ ምርጫ',song:'የሚወዱት ዘፈን',note:'መልእክት ወይም የምግብ ገደብ',send:'መልስ ይላኩ',ready:'መልስዎ ዝግጁ ነው። ለመላክ ከታች ይጫኑ።',via:'አሁን ይላኩ',thanks:'እናመሰግናለን። መልስዎ ደርሶናል።'},
ti:{defs:['ምስ ስድራቤቶም','ሓድሽ ሂወትና ክንጅምር ከለና ምሳና ክትህልዉ ብሓጎስ ንዕድም።'],name:'ትግርኛ (Tigrinya)',loc:'ti',and:'&',open:'ዕድመ ክፈቱ',scratch:'ዕለት ንምርኣይ ሕኸኹ',dear:'ን',gap:'',until:'ዝተረፈ ግዜ',days:'መዓልታት',hours:'ሰዓታት',mins:'ደቓይቕ',secs:'ሰከንድታት',today:'ሎሚ እዩ ዕለቱ',plan:'መዓልቲ መርዓ',map:'ካርታ ክፈቱ',cal:'ናብ ዓውደ ኣዋርሕ ወስኹ',dress:'ኣከዳድና',gifts:'ህያብ',giftBtn:'ዝርዝር ህያብ',photos:'ዝክርታትና',rsvp:'ክትርከቡ ዲኹም?',by:'በጃኹም ክሳብ እዚ ዕለት ሓብሩና፦',yname:'ስምኩም',coming:'ተሳትፎ',yes:'ብሓጎስ ክርከብ እየ',no:'ይቕሬታ፣ ኣይክእልን',count:'ብዝሒ ኣጋይሽ',meal:'ምርጫ ምግቢ',song:'እትፈትውዎ ደርፊ',note:'መልእኽቲ ወይ ናይ ምግቢ ገደብ',send:'መልሲ ስደዱ',ready:'መልስኹም ድሉው እዩ። ንምስዳድ ኣብ ታሕቲ ጠውቑ።',via:'ሕጂ ስደዱ',thanks:'የቐንየልና። መልስኹም በጺሑና።'}};

const leaf=(x,y,l,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0C${l*.3} ${-l*.34} ${l*.75} ${-l*.26} ${l} 0C${l*.75} ${l*.26} ${l*.3} ${l*.34} 0 0Z" fill="${c}"/><path d="M0 0L${l*.92} 0" stroke="#fff" stroke-opacity=".22"/></g>`;
const bloom=(x,y,r,a,b,c)=>`<g transform="translate(${x} ${y})">${range(8).map(i=>`<ellipse cx="0" cy="${-r*.58}" rx="${r*.36}" ry="${r*.5}" fill="${a}" transform="rotate(${i*45})"/>`).join('')}${range(6).map(i=>`<ellipse cx="0" cy="${-r*.34}" rx="${r*.26}" ry="${r*.34}" fill="${b}" transform="rotate(${i*60+20})"/>`).join('')}<circle r="${r*.2}" fill="${c}"/>${range(7).map(i=>`<circle cx="${r*.26}" r="${r*.035}" fill="${c}" transform="rotate(${i*51})"/>`).join('')}</g>`;
const art={
garden(){const g=['#2f6b4a','#4c8a5c','#7fae72','#235540'],r=rnd(77);
 const patch=(cx,cy,dir)=>range(24).map(i=>leaf(cx+(r()-.5)*330,cy+(r()-.5)*70*1,44+r()*52,dir+(r()-.5)*150,g[i%4])).join('');
 return `<rect width="400" height="800" fill="#17392b"/><circle cx="200" cy="400" r="260" fill="#1f4836"/>${patch(200,40,90)}${patch(200,765,-90)}`+
 [[58,66,58],[340,52,66],[196,26,50],[128,122,30],[282,128,26],[70,740,64],[330,752,60],[206,776,54],[138,690,28],[268,694,32]].map((f,i)=>bloom(...f,...[['#f3a6b5','#fbd3d6','#f6c453'],['#fff3ea','#f7d8cf','#e9a23b'],['#e0607e','#f59fae','#ffe08a']][i%3])).join('')},
night(){const r=rnd(12);return `<defs><linearGradient id="ns" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#06202f"/><stop offset=".55" stop-color="#17596a"/><stop offset="1" stop-color="#f4bd9d"/></linearGradient><linearGradient id="nw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9ad93"/><stop offset="1" stop-color="#123f4e"/></linearGradient></defs><rect width="400" height="690" fill="url(#ns)"/>`+
 range(95).map(()=>`<circle cx="${(r()*400).toFixed(1)}" cy="${(r()*r()*560).toFixed(1)}" r="${(.5+r()*1.5).toFixed(1)}" fill="#fff" opacity="${(.4+r()*.6).toFixed(2)}"/>`).join('')+
 `<circle cx="200" cy="128" r="92" fill="#fff" opacity=".06"/><circle cx="200" cy="128" r="64" fill="#fdf1dc"/><circle cx="222" cy="112" r="11" fill="#ecd9bd"/><circle cx="180" cy="146" r="16" fill="#ecd9bd"/><circle cx="196" cy="98" r="7" fill="#ecd9bd"/>
 <path d="M0 640C60 590 110 612 160 580S260 600 310 566 380 590 400 578V700H0Z" fill="#5d7f86"/><path d="M0 668C70 630 120 662 190 636S320 660 400 622V720H0Z" fill="#285b68"/><rect y="688" width="400" height="112" fill="url(#nw)"/>`+
 range(9).map(i=>`<rect x="${168-i*5}" y="${698+i*10}" width="${64+i*10}" height="2.5" rx="1" fill="#fdf1dc" opacity="${.8-i*.07}"/>`).join('')+
 `<path d="M0 800V704C22 712 30 736 58 742S110 776 128 800ZM400 800V694C372 704 362 736 338 746S288 774 272 800Z" fill="#0a2c39"/>`},
riviera(){const lemon=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-30 0C-26 -26 18 -28 28 -7Q36 -5 36 0Q36 5 28 7C18 28 -26 26 -30 0Z" fill="#f7c927"/><path d="M-30 0C-26 26 18 28 28 7Q36 5 36 0C22 14 -8 18 -30 0Z" fill="#e5a712"/><path d="M-18 -10C-8 -18 4 -18 12 -14" stroke="#fff0a8" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
 const tile=(x,y)=>`<g transform="translate(${x} ${y})"><rect width="80" height="80" fill="#fff"/><path d="M0 0H26A26 26 0 0 1 0 26ZM80 0V26A26 26 0 0 1 54 0ZM80 80H54A26 26 0 0 1 80 54ZM0 80V54A26 26 0 0 1 26 80Z" fill="#1c4fb5"/><path d="M40 8L49 31 72 40 49 49 40 72 31 49 8 40 31 31Z" fill="#5fa3e0"/><circle cx="40" cy="40" r="8" fill="#f7c927"/><rect width="80" height="80" fill="none" stroke="#1c4fb5"/></g>`;
 const r=rnd(5);return `<rect width="400" height="800" fill="#fffdf4"/><path d="M-10 30C90 70 160 34 240 62S360 40 420 74" stroke="#7a5a35" stroke-width="6" fill="none"/>`+
 range(34).map(i=>leaf(i*12.4-6,42+Math.sin(i*.7)*16,42+r()*34,(i%2?70:-60)+(r()-.5)*70,['#2f7a4d','#54a05f','#1f5f42'][i%3])).join('')+
 lemon(62,118,75)+lemon(142,92,110)+lemon(246,124,82)+lemon(334,108,100)+lemon(196,60,60)+
 range(10).map(i=>tile(i%5*80,640+(i/5|0)*80)).join('')+`<rect y="632" width="400" height="9" fill="#1c4fb5"/>`},
deco(){const fan=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-50 0A50 50 0 0 1 50 0Z" fill="#6a1730" stroke="#f2b8a8" stroke-width="1.6"/>${[38,26,14].map(q=>`<path d="M${-q} 0A${q} ${q} 0 0 1 ${q} 0" fill="none" stroke="#f2b8a8" stroke-width="1.2"/>`).join('')}${range(9).map(i=>`<path d="M0 0L${50*Math.cos(Math.PI*(i+1)/10)} ${-50*Math.sin(Math.PI*(i+1)/10)}" stroke="#f2b8a8" stroke-width=".9"/>`).join('')}</g>`;
 return `<rect width="400" height="800" fill="#4a0f22"/><g>${range(25).map(i=>`<path d="M200 0L${200+620*Math.cos(Math.PI*i/24)} ${620*Math.sin(Math.PI*i/24)}L${200+620*Math.cos(Math.PI*(i+.5)/24)} ${620*Math.sin(Math.PI*(i+.5)/24)}Z" fill="#6a1730" opacity=".55"/>`).join('')}</g><path d="M110 0A90 90 0 0 0 290 0Z" fill="#f2b8a8"/><path d="M130 0A70 70 0 0 0 270 0Z" fill="#c8405a"/><path d="M152 0A48 48 0 0 0 248 0Z" fill="#fbe3d8"/>`+
 [0,1,2].map(row=>range(6).map(i=>fan(i*100-(row%2?50:0),700+row*50,1)).join('')).join('')+`<path d="M18 120V630M26 120V630M382 120V630M374 120V630" stroke="#f2b8a8" stroke-width="1.4"/>`},
silk(){return `<defs><linearGradient id="sa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#ead3db"/><stop offset="1" stop-color="#c9a0af"/></linearGradient><linearGradient id="sb" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff7f8"/><stop offset="1" stop-color="#d6b0bd"/></linearGradient></defs><rect width="400" height="800" fill="#f8eef0"/>`+
 [['M0 0H400V60C320 150 230 70 150 150S40 190 0 250Z','sa'],['M0 0H330C270 90 190 40 120 110S30 130 0 180Z','sb'],['M0 0H230C180 60 120 30 70 70S20 80 0 112Z','sa'],['M400 800H0V750C90 650 170 740 250 650S360 620 400 550Z','sa'],['M400 800H80C130 710 210 760 280 690S370 670 400 620Z','sb'],['M400 800H190C230 740 280 770 330 730S380 720 400 690Z','sa']].map(p=>`<path d="${p[0]}" fill="url(#${p[1]})"/>`).join('')+
 `<path d="M400 62C320 152 230 72 150 152S40 192 0 252M0 748C90 648 170 738 250 648S360 618 400 548" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>`},
marigold(){const m=(x,y,r,c)=>`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${range(9).map(i=>`<circle cx="0" cy="${-r*.62}" r="${r*.4}" fill="${c[0]}" transform="rotate(${i*40})"/>`).join('')}<circle r="${r*.62}" fill="${c[1]}"/><circle r="${r*.28}" fill="${c[0]}"/></g>`;
 const C=[['#f08a12','#ffb32c'],['#ffc531','#ffe07a']];
 return `<rect width="400" height="800" fill="#8d0f4d"/>${range(60).map(i=>`<circle cx="${i%6*80+(i/6&1?40:0)}" cy="${(i/6|0)*84+20}" r="5" fill="#a92a66"/>`).join('')}<path d="M44 800V330C44 270 74 262 84 226C120 226 128 186 150 176C176 178 188 150 200 122C212 150 224 178 250 176C272 186 280 226 316 226C326 262 356 270 356 330V800Z" fill="#fff4dc" stroke="#ffb32c" stroke-width="7"/><path d="M60 800V334C60 284 86 276 96 242C128 240 138 200 156 192C180 192 192 172 200 154C208 172 220 192 244 192C262 200 272 240 304 242C314 276 340 284 340 334V800" fill="none" stroke="#c81e63" stroke-width="2"/>`+
 [[0,200],[200,400]].map(([a,b])=>range(13).map(i=>{const t=i/12;return m(a+(b-a)*t,14+Math.sin(Math.PI*t)*78,14,C[i%2])}).join('')).join('')+
 [14,200,386].map((x,k)=>range(k==1?4:15).map(i=>m(x,30+i*25,12,C[(i+k)%2])).join('')+leaf(x,30+(k==1?4:15)*25-6,34,90,'#3f8f4f')).join('')+
 [[92,770],[200,784],[308,770]].map(([x,y])=>`<path d="M${x-34} ${y}Q${x} ${y+34} ${x+34} ${y}Z" fill="#c0461f"/><path d="M${x-34} ${y}H${x+34}" stroke="#ffb32c" stroke-width="5"/><path d="M${x} ${y-38}C${x+15} ${y-16} ${x+9} ${y-3} ${x} ${y-3}S${x-15} ${y-16} ${x} ${y-38}Z" fill="#ffb32c"/><path d="M${x} ${y-22}C${x+7} ${y-11} ${x+4} ${y-4} ${x} ${y-4}S${x-7} ${y-11} ${x} ${y-22}Z" fill="#fff3c2"/>`).join('')}};

// Habesha designs use a picture in public/art, sized 1000 by 1950, and a woven tibeb border.
const D={
netela:{name:'Netela curtains',img:'netela.jpg',box:'62%',tib:['#a31f1a','#e0a526','#1f6b35'],disp:'Forum',wt:400,body:'Mulish',ink:'#fdf1da',bg:'#fdf7ea',ink2:'#3d0a18',accent:'#a31f1a',cover:'#33061a',env:'#fbf1dd'},
tibeb:{name:'Tibeb drape',img:'tibeb.jpg',tib:['#b3201c','#d9a02c','#0f6240'],disp:'Marcellus',wt:400,body:'Mulish',ink:'#fdf1da',bg:'#fdf7ea',ink2:'#2b1118',accent:'#0f6240',cover:'#2a1015',env:'#fbf1dd'},
gold:{name:'Golden kemis',img:'gold.jpg',box:'52%;padding:0 0 26%',tib:['#fffaf0','#b98a26','#d9b65c'],disp:'Cormorant Infant',nm:'Pinyon Script',wt:500,body:'Jost',ink:'#fbe9c4',bg:'#fffaf0',ink2:'#3a2810',accent:'#d2a441',cover:'#1f140a',env:'#fff6e4'},
garden:{name:'Evening garden',disp:'Cormorant Infant',wt:500,body:'Mulish',ink:'#fff6ec',bg:'#fdf6ef',ink2:'#1c3a2d',accent:'#c8476a',cover:'#21503c',env:'#f6dcd8'},
night:{name:'Moonlit bay',disp:'Bellefair',wt:400,body:'Mulish',ink:'#fffaf0',bg:'#0b2a3a',ink2:'#f7ece0',accent:'#f4bd9d',cover:'#06202f',env:'#1d6072'},
riviera:{name:'Lemon coast',disp:'Yeseva One',wt:400,body:'Karla',ink:'#1c4fb5',bg:'#ffffff',ink2:'#173a80',accent:'#1c4fb5',cover:'#f7c927',env:'#fffdf4'},
deco:{name:'Grand ballroom',disp:'Poiret One',wt:400,body:'Josefin Sans',ink:'#fbe3d8',bg:'#fbe9e1',ink2:'#4a0f22',accent:'#b32d49',cover:'#4a0f22',env:'#f2b8a8'},
silk:{name:'Silk ribbon',disp:'Italiana',wt:400,body:'Jost',ink:'#4a2434',bg:'#ffffff',ink2:'#4a2434',accent:'#8c4860',cover:'#e6cbd4',env:'#fffafa'},
marigold:{name:'Marigold arch',disp:'Rozha One',wt:400,body:'Mukta',ink:'#8d0f4d',bg:'#fff4dc',ink2:'#5e0833',accent:'#c81e63',cover:'#e8780c',env:'#fff0cf'}};
const fonts='https://fonts.googleapis.com/css2?family=Forum&family=Marcellus&family=Pinyon+Script&family=Noto+Serif+Ethiopic:wght@400;600&family=Noto+Sans+Ethiopic:wght@400;700&family=Cormorant+Infant:wght@500&family=Bellefair&family=Yeseva+One&family=Poiret+One&family=Italiana&family=Rozha+One&family=Mulish:wght@400;700&family=Karla:wght@400;700&family=Josefin+Sans:wght@400;700&family=Jost:wght@400;600&family=Mukta:wght@400;700&display=swap';

const hex=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:null;
const on=c=>{const n=parseInt(c.slice(1),16);return ((n>>16)*299+(n>>8&255)*587+(n&255)*114)/1000>150?'#241018':'#ffffff'};
const when=d=>{const a=/^(\d{4})-(\d\d)-(\d\d)$/.exec(d.date||'');if(!a)return null;const t=/^(\d\d):(\d\d)/.exec(d.time||'')||[0,12,0];return new Date(+a[1],a[2]-1,+a[3],+t[1],+t[2])};
const TM='መስከረም ጥቅምቲ ሕዳር ታሕሳስ ጥሪ ለካቲት መጋቢት ሚያዝያ ግንቦት ሰነ ሓምለ ነሓሰ ጳጉሜን'.split(' '),TD='ሰንበት ሰኑይ ሰሉስ ረቡዕ ሓሙስ ዓርቢ ቀዳም'.split(' ');
// Browsers have no Tigrinya dates, so they are written here.
const say=(x,d,o)=>x&&d.lang==='ti'?`${o.weekday?TD[x.getDay()]+'፣ ':''}${x.getDate()} ${TM[(x.getMonth()+4)%12]}${o.year?' '+x.getFullYear():''}`:x?new Intl.DateTimeFormat((L[d.lang]||L.en).loc,o).format(x):'';
const eth=d=>{const x=d.eth&&when(d);if(!x)return'';const l=d.lang==='am'?'am':'en',p=Object.fromEntries(new Intl.DateTimeFormat(l+'-u-ca-ethiopic-nu-latn',{day:'numeric',month:d.lang==='ti'?'numeric':'long',year:'numeric'}).formatToParts(x).map(q=>[q.type,q.value]));return d.lang==='ti'?`ብግእዝ፦ ${TM[p.month-1]} ${p.day}, ${p.year}`:`${p.month} ${p.day}, ${p.year} ${l==='am'?'ዓ.ም.':'E.C.'}`};
const tib=([a,b,c],v)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${v?28:56}' height='${v?56:28}'><g ${v?"transform='matrix(0 1 1 0 0 0)'":''}><rect width='56' height='28' fill='${a}'/><path d='M0 1.5H56M0 26.5H56' stroke='${b}' stroke-width='3'/><path d='M0 5H56M0 23H56' stroke='${c}' stroke-width='1.6'/><path d='M28 6.5L38 14 28 21.5 18 14ZM0 6.5L10 14 0 21.5ZM56 6.5V21.5L46 14Z' fill='${b}'/><path d='M28 10L33.5 14 28 18 22.5 14Z' fill='${c}'/><path d='M14 7V10M14 18V21M42 7V10M42 18V21M11 14H17M39 14H45' stroke='${b}' stroke-width='2.4'/></g></svg>`).replace(/'/g,'%27')}")`;
const link=u=>/^https:\/\/[^\s]+$/i.test(u||'')?u:null;
const vars=d=>{const t=D[d.design]||D.garden,a=hex(d.accent)||t.accent;return `${t.tib?`--tib:${tib(t.tib)};--tibv:${tib(t.tib,1)};`.replace(/"/g,"'"):''}${t.nm?`--nm:'${t.nm}','Noto Serif Ethiopic',cursive;`:''}--disp:'${t.disp}','Noto Serif Ethiopic',Georgia,serif;--wt:${t.wt};--body:'${t.body}','Noto Sans Ethiopic',system-ui,sans-serif;--ink:${t.ink};--bg:${t.bg};--ink2:${t.ink2};--ac:${a};--onac:${on(a)};--cover:${t.cover};--oncover:${on(t.cover)};--env:${t.env};--onenv:${on(t.env)}`};
const size=d=>(d.design!=='gold'?1:/[\u1200-\u13ff]/.test(d.p1+d.p2)?.86:1.3)*Math.min(17,92/Math.max(5,...[d.p1,d.p2].map(x=>[...(x||'')].reduce((a,c)=>a+(c>'\u1200'&&c<'\u1400'?1.7:1),0))));
const init=d=>esc((d.p1||'A').trim()[0]||'A')+esc((d.p2||'B').trim()[0]||'B');

const css=`
.stage{position:relative;height:100%;overflow:hidden;background:var(--cover);font:16px/1.6 var(--body);color:var(--ink2)}
.stage *{box-sizing:border-box;min-width:0}
.view{height:100%;overflow-y:auto;overflow-x:hidden;container-type:size;overscroll-behavior:contain}
.sheet{max-width:520px;margin:auto;background:var(--bg);container-type:inline-size;overflow-wrap:break-word}
.hero{position:relative;height:100cqh;min-height:540px;overflow:hidden;display:grid;place-items:center;text-align:center;color:var(--ink)}

.tiny .hero{min-height:0}
.tiny .hero p{font-size:4.6cqw}

.hero>svg,.hero>img{position:absolute;inset:0;width:100%;height:100%}
.hero>img{object-fit:cover}
.tib{height:28px;background:var(--tib) center/56px 28px repeat-x}
.cot .half{background:var(--tibv) repeat-y,repeating-linear-gradient(90deg,#d9cdb9 0,#fbf5e9 16px,#fffdf8 27px,#efe5d3 40px,#d9cdb9 54px)}.cot .l{background-position:right top,0 0;box-shadow:5px 0 18px #0006}.cot .r{background-position:left top,0 0;box-shadow:-5px 0 18px #0006}.cot .pull{outline:2px solid var(--ac);outline-offset:-9px}
.hero>div{position:relative;width:72%;padding-top:4%}
.hero p{margin:0;font-size:max(13px,4.2cqw)}
.names{font:var(--wt) calc(var(--sz)*1cqw)/1.02 var(--nm,var(--disp));margin:.28em 0}
.names i{display:block;font-style:normal;font-size:.5em;line-height:1.35}
.sec{padding:52px 28px;text-align:center}
.sec h2{font:var(--wt) 38px/1.1 var(--disp);margin:0 0 18px}
.sec p{margin:0 auto 14px;max-width:38ch;white-space:pre-line}
.tint{background:color-mix(in srgb,var(--ac) 12%,var(--bg))}
.count{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.count b{display:block;font:var(--wt) clamp(30px,11cqw,52px)/1.1 var(--disp);font-variant-numeric:lining-nums tabular-nums}
.count span{font-size:13px}
.ev{padding:20px 0;border-top:1px solid color-mix(in srgb,var(--ink2) 25%,transparent)}
.ev b{display:block;font:var(--wt) 26px/1.2 var(--disp)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:8px 24px;border:0;border-radius:99px;background:var(--ac);color:var(--onac);font:700 16px/1.2 var(--body);text-decoration:none;cursor:pointer}
.lnk{display:inline-flex;align-items:center;min-height:44px;color:inherit;font-weight:700;text-underline-offset:4px}
.pics{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.pics img{width:100%;height:210px;object-fit:cover;display:block;border-radius:6px}
.pics img:first-child:nth-last-child(odd){grid-column:1/-1;height:320px}
form{display:grid;gap:16px;text-align:left;max-width:400px;margin:22px auto 0}
form label{display:grid;gap:6px;font-weight:700}
form input:not([type=radio]),form select,form textarea{width:100%;min-height:48px;padding:10px 12px;border:1px solid var(--ink2);border-radius:8px;background:var(--bg);color:var(--ink2);font:16px var(--body)}
fieldset{border:0;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}
fieldset label{display:flex;align-items:center;gap:8px;min-height:52px;padding:8px 12px;border:1px solid var(--ink2);border-radius:8px;line-height:1.2;cursor:pointer}
fieldset label:has(:checked){background:var(--ac);color:var(--onac);border-color:var(--ac)}
fieldset input{accent-color:var(--onac);flex:none}
.done{white-space:pre-line;text-align:left;border:1px solid;border-radius:8px;padding:14px;margin:16px 0}
.end{padding:56px 28px 72px;text-align:center;background:var(--ac);color:var(--onac)}
.end b{font:var(--wt) 40px/1.1 var(--disp)}
:focus-visible{outline:3px solid var(--ac);outline-offset:3px}
.cover{position:absolute;inset:0;z-index:5;display:grid;place-items:center;align-content:center;gap:34px;background:var(--cover);color:var(--oncover);text-align:center;transition:opacity .8s 1.5s,visibility 0s 2.3s;overflow:hidden;padding:20px}
.cover p{margin:0;font-size:18px}
.open .cover{opacity:0;visibility:hidden}
.env{position:relative;width:min(310px,84%);aspect-ratio:3/2;perspective:900px;background:color-mix(in srgb,var(--env) 82%,#000);border-radius:6px;box-shadow:0 18px 34px #0004}
.env .card{position:absolute;inset:10px 16px;background:#fffdf9;color:#33161f;display:grid;place-items:center;font:var(--wt) 25px/1.15 var(--disp);transition:transform .9s .6s;border-radius:3px}
.env .front{position:absolute;inset:0;width:100%;height:100%}
.env .flap{position:absolute;inset:0 0 auto;height:62%;background:color-mix(in srgb,var(--env) 94%,#000);clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .7s,z-index 0s .35s;z-index:3}
.seal{position:absolute;z-index:4;left:50%;top:60%;width:78px;height:78px;margin:-39px;border:0;border-radius:47% 53% 50% 50%/52% 48% 54% 46%;background:radial-gradient(circle at 35% 28%,color-mix(in srgb,var(--ac) 76%,#fff),var(--ac) 46%,color-mix(in srgb,var(--ac) 74%,#000));color:var(--onac);font:var(--wt) 27px/1 var(--disp);cursor:pointer;box-shadow:0 4px 9px #0005,inset 0 0 0 7px #ffffff1f;transition:opacity .3s,transform .3s}
.open .seal{opacity:0;transform:scale(1.3)}
.open .flap{transform:rotateX(180deg);z-index:-1}
.open .env .card{transform:translateY(-58%)}
.cur{background:none!important;transition:visibility 0s 2.3s}.open .cur{opacity:1}
.half{position:absolute;top:0;bottom:0;width:51%;background:repeating-linear-gradient(90deg,color-mix(in srgb,var(--ac) 66%,#000) 0,var(--ac) 22px,color-mix(in srgb,var(--ac) 84%,#fff) 34px,var(--ac) 46px,color-mix(in srgb,var(--ac) 66%,#000) 62px);transition:transform 1.9s cubic-bezier(.6,0,.2,1)}
.half.l{left:0}.half.r{right:0}
.open .half.l{transform:translateX(-101%)}.open .half.r{transform:translateX(101%)}
.pull{position:relative;border:0;border-radius:12px;padding:26px 30px;background:var(--env);color:var(--onenv);font:16px/1.4 var(--body);cursor:pointer;box-shadow:0 12px 26px #0005;transition:opacity .4s}
.pull b{display:block;font:var(--wt) 34px/1.1 var(--disp);margin-bottom:8px}
.open .pull{opacity:0}
.scr{position:relative;width:min(280px,80%);aspect-ratio:1;border-radius:50%;overflow:hidden;background:#fffdf9;color:#33161f;display:grid;place-items:center;font:var(--wt) 34px/1.15 var(--disp);padding:30px}
.scr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
@media(prefers-reduced-motion:reduce){.stage *{transition:none!important;animation:none!important}}
`;

const heroSvg=d=>D[d.design]?.img?`<img alt="" src="${esc(d.artSrc||base+D[d.design].img)}">`:`<svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(art[d.design]||art.garden)()}</svg>`;
const hero=(d,guest)=>{const t=L[d.lang]||L.en;return `<header class="hero" style="--sz:${size(d)}">${heroSvg(d)}<div${D[d.design]?.box?` style="width:${D[d.design].box}"`:''}>${guest?`<p>${t.dear}${t.gap??' '}${esc(guest)}</p>`:''}<p>${esc(d.heading)}</p><h1 class="names">${esc(d.p1)}<i>${t.and}</i>${esc(d.p2)}</h1><p>${esc(say(when(d),d,{weekday:'long',day:'numeric',month:'long',year:'numeric'}))}</p>${d.eth?`<p>${esc(eth(d))}</p>`:''}<p>${esc(d.place)}</p></div></header>`};
const thumb=d=>`<div class="stage" style="${vars(d)}"><div class="view tiny" style="overflow:hidden"><div class="sheet">${hero(d).replace(/<(\/?)h1/g,'<$1div')}</div></div></div>`;

function html(d,o={}){
 const t=L[d.lang]||L.en,w=when(d),P=n=>String(n).padStart(2,'0');
 const names=`${esc(d.p1)} ${t.and} ${esc(d.p2)}`;
 const st=x=>`${x.getFullYear()}${P(x.getMonth()+1)}${P(x.getDate())}T${P(x.getHours())}${P(x.getMinutes())}00`;
 const first=(d.events||[])[0]||{};
 const cal=w&&'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(`${d.p1} ${t.and} ${d.p2}`)+'&dates='+st(w)+'/'+st(new Date(+w+6*36e5))+'&location='+encodeURIComponent([first.venue,first.address].filter(Boolean).join(', '));
 const dear=o.guest?`<p>${t.dear}${t.gap??' '}${esc(o.guest)}</p>`:'';
 const hab=(D[d.design]||{}).tib,band=hab?'<div class="tib"></div>':'';
 const cover={
  envelope:`<div class="cover">${dear}<div class="env"><div class="card">${names}</div><svg class="front" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L150 112L0 200Z" fill="var(--env)"/><path d="M300 0L150 112L300 200Z" fill="var(--env)"/><path d="M0 200L150 92L300 200Z" fill="var(--env)" stroke="#0002"/></svg><div class="flap"></div><button class="seal" data-open aria-label="${t.open}">${init(d)}</button></div><p>${t.open}</p></div>`,
  curtain:`<div class="cover cur${hab?' cot':''}"><div class="half l"></div><div class="half r"></div><button class="pull" data-open><b>${names}</b>${dear}${t.open}</button></div>`,
  scratch:`<div class="cover">${dear}<p>${t.scratch}</p><div class="scr"><span>${esc(say(w,d,{day:'numeric',month:'long',year:'numeric'}))}</span><canvas width="560" height="560"></canvas></div><button class="btn" data-open>${t.open}</button></div>`}[d.opening]||'';
 const sec=(h,b,c='')=>`<section class="sec ${c}"><h2>${h}</h2>${b}</section>`;
 const gift=link(d.giftUrl),pics=(d.photos||[]).map(p=>o.src?o.src(p):p);
 const meals=(d.meals||[]).filter(Boolean);
 return `<div class="stage${o.opened||!cover?' open':''}" style="${vars(d)}">${o.opened?'':cover}<div class="view" tabindex="-1"><main class="sheet">${hero(d,o.guest)}${band}
${d.message?`<section class="sec"><p style="font-size:19px">${esc(d.message)}</p></section>`:''}
${w?sec(t.until,`<div class="count" data-count>${['days','hours','mins','secs'].map(k=>`<div><b>0</b><span>${t[k]}</span></div>`).join('')}</div><p style="margin-top:18px"><a class="lnk" target="_blank" rel="noopener" href="${esc(cal)}">${t.cal}</a></p>`,'tint'):''}
${(d.events||[]).length?sec(t.plan,d.events.map(e=>`<div class="ev">${e.time?`<span>${esc(e.time)}</span>`:''}<b>${esc(e.title)}</b><div>${esc(e.venue)}</div><div>${esc(e.address)}</div>${e.address||e.venue?`<a class="lnk" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent([e.venue,e.address].filter(Boolean).join(', '))}">${t.map}</a>`:''}</div>`).join('')):''}
${pics.length?sec(t.photos,`<div class="pics">${pics.map(p=>`<img alt="" src="${esc(p)}">`).join('')}</div>`,'tint'):''}
${d.dress?sec(t.dress,`<p>${esc(d.dress)}</p>`):''}
${d.gifts||gift?sec(t.gifts,`<p>${esc(d.gifts)}</p>${gift?`<a class="btn" target="_blank" rel="noopener" href="${esc(gift)}">${t.giftBtn}</a>`:''}`,'tint'):''}
<section class="sec" data-rsvp><h2>${t.rsvp}</h2>${d.rsvpBy?`<p>${t.by} ${esc(say(when({date:d.rsvpBy}),d,{day:'numeric',month:'long'}))}</p>`:''}
<form><label>${t.yname}<input name="n" required autocomplete="name" value="${esc(o.guest)}"></label>
<fieldset aria-label="${t.coming}"><label><input type="radio" name="a" value="y" required>${t.yes}</label><label><input type="radio" name="a" value="n">${t.no}</label></fieldset>
<label>${t.count}<input name="c" type="number" min="1" max="12" value="1" inputmode="numeric"></label>
${meals.length?`<label>${t.meal}<select name="m">${meals.map(m=>`<option>${esc(m)}</option>`).join('')}</select></label>`:''}
${d.askSong?`<label>${t.song}<input name="s"></label>`:''}
<label>${t.note}<textarea name="t" rows="3"></textarea></label><button class="btn">${t.send}</button></form><div data-out aria-live="polite"></div></section>${band}
<footer class="end"><b>${names}</b></footer></main></div></div>`}

function reply(d,f){const t=L[d.lang]||L.en,one=x=>String(x||'').replace(/\s+/g,' ').trim()||'-',y=f.a==='y';
 return [`RSVP · ${d.p1} ${t.and} ${d.p2}`,`${t.yname}: ${one(f.n)}`,`${t.coming}: ${y?t.yes+' ✓':t.no+' ✗'}`,`${t.count}: ${y?one(f.c||1):0}`,`${t.meal}: ${y?one(f.m):'-'}`,`${t.song}: ${one(f.s)}`,`${t.note}: ${one(f.t)}`].join('\n')}
function sendUrl(d,text){const m=encodeURIComponent(text),n=(d.rsvpTo||'').replace(/\D/g,'');
 if(d.rsvpVia==='email')return /\S+@\S+/.test(d.rsvpTo||'')?`mailto:${encodeURIComponent(d.rsvpTo.trim()).replace('%40','@')}?subject=RSVP&body=${m}`:null;
 if(!n)return null;return d.rsvpVia==='sms'?`sms:+${n}?&body=${m}`:`https://wa.me/${n}?text=${m}`}

function wire(root,d,o={}){
 const $=s=>root.querySelector(s),t=L[d.lang]||L.en,stage=$('.stage'),view=$('.view'),cover=$('.cover');let timer;
 const open=()=>{if(stage.classList.contains('open'))return;stage.classList.add('open');view.inert=false;view.focus({preventScroll:true});o.onopen&&o.onopen()};
 if(cover){view.inert=true;$('[data-open]').addEventListener('click',open);cover.querySelector('.env')?.addEventListener('click',open)}
 const cv=$('.scr canvas');
 if(cv){const x=cv.getContext('2d'),ac=getComputedStyle(stage).getPropertyValue('--ac').trim();x.fillStyle=ac;x.fillRect(0,0,560,560);const r=rnd(9);for(let i=0;i<260;i++){x.fillStyle=`rgba(255,255,255,${r()*.45})`;x.beginPath();x.arc(r()*560,r()*560,1+r()*4,0,7);x.fill()}
  x.globalCompositeOperation='destination-out';x.lineWidth=84;x.lineCap='round';let p=null;
  const at=e=>{const b=cv.getBoundingClientRect();return [(e.clientX-b.left)*560/b.width,(e.clientY-b.top)*560/b.height]};
  cv.addEventListener('pointerdown',e=>{p=at(e);cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!p)return;const q=at(e);x.beginPath();x.moveTo(...p);x.lineTo(...q);x.stroke();p=q});
  const up=()=>{if(!p)return;p=null;const a=x.getImageData(0,0,560,560).data;let c=0;for(let i=3;i<a.length;i+=1600)if(!a[i])c++;if(c/(a.length/1600)>.42){cv.style.opacity=0;setTimeout(open,900)}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}
 const w=when(d),box=$('[data-count]');
 if(box&&w){const n=[...box.querySelectorAll('b')],tick=()=>{let s=Math.max(0,Math.floor((w-Date.now())/1e3));if(!s){box.innerHTML=`<p style="grid-column:1/-1">${t.today}</p>`;clearInterval(timer);return}[s/86400,s/3600%24,s/60%60,s%60].forEach((v,i)=>n[i].textContent=Math.floor(v))};timer=setInterval(tick,1e3);tick()}
 const form=$('form'),out=$('[data-out]');
 form.addEventListener('submit',async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(form));
  if(o.send){const b=form.querySelector('.btn');b.disabled=true;try{await o.send(f);out.innerHTML=`<div class="done">${t.thanks}</div>`;b.disabled=false;return}catch{b.disabled=false}}
  const text=reply(d,f),u=sendUrl(d,text);
  out.innerHTML=`<p style="margin-top:20px">${t.ready}</p><div class="done">${esc(text)}</div>${u?`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${t.via}</a>`:`<p>${esc(d.rsvpTo||'')}</p>`}`;
  out.scrollIntoView({block:'nearest',behavior:'smooth'})});
 return ()=>clearInterval(timer)}
return {L,D,css,fonts,html,thumb,wire,reply,sendUrl,when,say,link,esc}
}
if(typeof module!=='undefined')module.exports={makeInvite};
