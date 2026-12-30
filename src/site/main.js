{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'), small=matchMedia('(max-width:860px)');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ico=(n,w,h,c='')=>`<svg class="${c}" width="${w}" height="${h}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const later=(f,ms)=>setTimeout(f,calm.matches?0:ms);

/* ---------- words ---------- */
const HOUR=new Date().getHours(),PART=HOUR<4||HOUR>=17?'evening':HOUR<12?'morning':'afternoon',DAY=new Date().toLocaleDateString('en-GB',{weekday:'long'});
let zone='';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}
const PLACE=/Kolkata|Calcutta/.test(zone)?'India':/^(Etc|UTC|GMT)|^$/.test(zone)?'wherever you are':zone.split('/').pop().replace(/_/g,' ');
const SCREEN=innerWidth<700?'a phone':innerWidth<1100?'a small window':'a big screen';
const HELLO=`Good ${PART}, ${PLACE}. Want to see what I build?`;
const STOPS=[['personal','Everyone’s own',0],['trigger','The trigger',0],['shapes','Every shape',0],['journey','A journey',1],['industry','Two industries',2],['platform','A platform',3],['plugins','Plugins',3],['truecaller','Truecaller',3],['teams','The team',4],['reply','My reply',5]],
 CHAP=['Message','Journey','Industry','Platform','Team','Reply'];
const STORIES=[
 {on:'One platform at OneXtel',c:'#232323',t:'One platform for every channel',s:'Journeys, analytics, approvals and every route in one place.',
  call:'A failed message moves to the next channel by itself. The sender wanted it to arrive, not a problem to manage.',
  lead:'SMS, WhatsApp, RCS, voice and email often arrive as five products. I lead product for the platform that makes them one.',
  parts:[['What shapes it',['One API for every channel','Automatic fallback, from WhatsApp to RCS to SMS','A drag-and-drop journey editor','One analytics view across campaigns, channels and journeys','Roles, approvals and an audit trail','Guided setup for every plugin']],
  ['How we work','I design screens as working prototypes, so engineers react to something that runs.'],
  ['My part','Product, from requirements and the delivery plan to design reviews and acceptance testing. An engineering team builds it, and designers own the design system.']],
  now:['Where it stands','In progress.']},
 {on:'Journeys',c:'#c01a21',t:'Journeys that wait for an answer',s:'Years of automation, and a new editor in the works.',
  call:'When two versions of a journey run, people’s own choices decide which one gets the traffic. Nobody waits for a report.',
  lead:'A good journey listens before it speaks again. Waiting for a report isn’t listening, because the weaker version keeps going out until someone reads it.',
  parts:[['What I’ve built',['Journey automation across WhatsApp, Viber, RCS and Zalo','A path optimiser that sends people down the version that’s working','Automatic retries when a WhatsApp message fails','A drag-and-drop editor for OneXtel’s new platform, made as a working prototype']]],
  now:['The result','Journeys created by users went from 8,500 to 16,000.']},
 {on:'E-commerce',c:'var(--green)',t:'A whole shop inside the conversation',s:'From an anonymous visit to a repeat order.',
  call:'Checkout went inside the chat, not on the shop’s website. Every extra tap loses people.',
  lead:'Every extra tap between a message and a purchase loses people. So we kept moving the shop closer to them.',
  parts:[['What we built',['One-tap checkout inside WhatsApp','Cart recovery that picks the channel and the time for each person','A shopping agent that asks back and remembers the answer','Recommendations inside WhatsApp and app push','A live catalogue, so nothing sold out gets promoted','Personalisation for visitors who haven’t said who they are','One editor for every kind of WhatsApp message']]],
  now:['What changed','The message used to point at the shop. Now it is the shop.']},
 {on:'Banking and financial services',c:'#0b4257',t:'Messages a bank can stand behind',s:'OTPs, loan reminders, approvals and audit trails.',
  call:'The person who writes a campaign can’t be the one who sends it.',
  lead:'A bank’s message can be a password, a payment or a promise. So the controls matter as much as the send.',
  parts:[['What goes into it',['OTPs that switch channel when one stalls','Loan reminders that stop once they’re seen','A maker and a checker for every campaign','Roles that show people only what they need','Masked phone numbers','An audit trail with a name and a time on every change']],
  ['My part','I write the product for these controls and build them as working prototypes first.']],
  now:['Where it stands','Part of the platform that’s in progress.']},
 {on:'Truecaller at OneXtel',c:'var(--blue)',t:'Nobody answers an unknown number',s:'First code to beta in about six weeks.',
  lead:'An unknown number gets ignored. A verified name and logo gets read. Brands wanted that, and we had no platform to offer it. So I built one.',
  parts:[['What I built, with AI coding agents',['A separate workspace for each customer, with four user roles','A campaign wizard and templates','An API with signed webhooks, plus reporting','Fallback to RCS, WhatsApp and SMS']],
  ['How AI fits','Agents wrote code under my direction. AI tools can also run the platform through its own connector.']],
  now:['The result','From first code to beta in about six weeks, with selected customers.']},
 {on:'Plugins at OneXtel',c:'#00594f',t:'Our channels, inside their tools',s:'WhatsApp, RCS and SMS where campaigns already live.',
  lead:'A marketing team has already picked its tool. The best thing we can do is show up inside it, so I build plugins.',
  parts:[['What makes it work',['Connectors for campaign tools, shops and CRMs','Delivery results that go back to the tool that sent the message','AI agents that help with code, error mapping and testing']],
  ['Beyond the code','I set up a working group across product, QA, architecture, support, pre-sales and network. We meet every week.'],
  ['My part','I lead the library and build connectors hands-on. A partner team built many of the first ones.']],
  now:['The result','25+ channel integrations across platforms. About 75 customers use them, and they bring in about 15% of the company’s revenue.']},
 {on:'AI across the teams',c:'#6d2a86',t:'AI in the daily work of every team',s:'Drafts by agents, decisions by people.',
  call:'AI drafts the docs, and a person signs off every change. The name on them is still ours.',
  lead:'The fastest way to scale a product team is to remove the work nobody should be doing by hand.',
  parts:[['What changed',['Product docs moved from PDF and Word files to a searchable site that AI assistants can read','AI drafts each docs change, and a person approves it','Product managers share one AI skill for writing user stories','Internal tools took over WhatsApp account reporting']],
  ['My part','I started it, built the first tools, and brought product, support, QA and design along.']],
  now:['Where it stands','The docs site is up, with its formal launch still ahead.']},
 {on:'Personalisation',c:'var(--violet)',t:'Messages that know who they’re for',s:'Liquid tags, merchandising triggers and one editor for every channel.',
  call:'The editor belongs to the content, not to the channel. Nobody should write the same thing four times.',
  lead:'Personal used to mean a first name in the greeting. I wanted the whole message to change with the person, the moment and the channel.',
  parts:[['What I built',['Hyperpersonalised templates with Liquid tags and logic','Merchandising triggers for price drops, restocks and low stock','A unified content editor, now on its second version','Product recommendations inside the message']]],
  now:['Where you can see it','On this page. The message you followed is built the same way.']}];
const ORDER=[0,1,7,2,3,5,4,6];
const CALLS=[
 {q:'Two versions of a journey are running. Who picks the winner?',no:'A person, from next week’s report',yes:'The people taking them',st:1,why:'I built a path optimiser that moves people to the version that’s working, while it runs.',ab:1},
 {q:'The agent’s drafts keep getting better. Should it publish alone?',no:'Yes, it has earned it',yes:'No, a person signs off',st:6,why:'The agent does the writing. The name on the docs is still ours, so one of us reads it first.'}];
const PATH=[['2026 to now','OneXtel','Director of Products, across channels and integrations.'],
 ['2021 to 2026','Netcore Cloud','Journey automation, then WhatsApp commerce, new channels and an AI chatbot platform. ₹2 CR ARR to ₹500 CR cumulative in five years.'],
 ['2021','Capgemini Invent','Consultant to BYJU’S on engagement and scale for digital learning.'],
 ['2019 to 2021','MBA, BITS Pilani','Marketing, with Data Analytics. Bronze Medal.'],
 ['2018 to 2019','Ola Electric','Product positioning and go-to-market, in its early days.'],
 ['2017 to 2018','Cisco','Network engineer for banks and financial firms.']];

/* ---------- the message ---------- */
const box=$('#msg');let filling=false;
box.value=HELLO;try{const m=sessionStorage.getItem('mine');if(m)box.value=m}catch{}
$('#vals').innerHTML=[['time_of_day',PART],['place',PLACE],['screen',SCREEN]].map(([k,v])=>`<span><code>{{ ${k} }}</code> <b>${v}</b></span>`).join('');
/* show the tags first, then let them fill in */
if(box.value===HELLO&&!calm.matches){filling=true;box.value='Good {{ time_of_day }}, {{ place }}. Want to see what I build?';
  setTimeout(()=>{if(filling)box.value=`Good ${PART}, {{ place }}. Want to see what I build?`},1300);setTimeout(()=>{if(filling){filling=false;box.value=HELLO}},2000);
  box.onfocus=()=>{if(filling){filling=false;box.value=HELLO}}}
const text=()=>filling?HELLO:box.value.replace(/\s+/g,' ').trim()||HELLO;
const spread=()=>{const t=text();$$('[data-msg]').forEach(n=>n.textContent=t);
  try{t===HELLO?sessionStorage.removeItem('mine'):sessionStorage.setItem('mine',t)}catch{}};


/* ---------- your call ---------- */
$$('.call').forEach(c=>{const d=CALLS[c.dataset.call];
  c.innerHTML=`<h3>${d.q}</h3><ul class="two"><li class="no">${d.no}</li><li class="yes">${ico('ok',20,20)}${d.yes}</li></ul><div class="side"><p>${d.why}</p>${d.ab?'<div class="ab" id="ab"><div>Version A<span><i></i></span><b></b></div><div>Version B<span><i></i></span><b></b></div></div>':''}</div><button type="button" class="more" data-open="${d.st}">Open the full story ${ico('send',20,20)}</button>`});
const lean=a=>{const x=$$('#ab div');[a,100-a].forEach((v,i)=>{$('i',x[i]).style.width=v+'%';$('b',x[i]).textContent=v+'%'})};lean(18);

/* ---------- photo: one file fills every spot ---------- */
const PHOTO='url("/me.jpg")';
function face(){$$('[data-pic]').forEach(n=>{n.style.backgroundImage=PHOTO;n.textContent=''});const w=$('.who'),k=$('#truecaller').classList.contains('known');w.style.backgroundImage=k?PHOTO:'';if(k)w.textContent=''}

/* ---------- WhatsApp: a small shop ---------- */
const LAMP=`<svg viewBox="0 0 240 130" aria-hidden="true"><path fill="#ffc9b0" d="M0 0h240v130H0z"/><path fill="#fff1c9" d="m84 62-46 68h164l-46-68z"/><path fill="#0b5342" d="M96 20h48l22 44H74z"/><path fill="#07392d" d="M126 20h18l22 44h-28z"/><path fill="#17120f" d="M116 64h8v44h-8z"/><ellipse cx="120" cy="110" rx="30" ry="7" fill="#17120f"/></svg>`;

const say=(log,node)=>{node.classList.add('new');log.append(node);log.scrollTop=log.scrollHeight;return node};
const mine=t=>{const m=el('p','m me');m.append(el('span','',t));m.insertAdjacentHTML('beforeend',ico('ticks',20,13,'tick'));return m};
const typing=(log,then,ms=900)=>{const d=say(log,el('div','m dots'));d.innerHTML='<i></i><i></i><i></i>';later(()=>{if(d.isConnected){d.remove();then()}},ms)};
const WAVES='<svg viewBox="0 0 290 86" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="240" cy="96" r="118" fill="#ff8a5c"/><circle cx="240" cy="96" r="82" fill="#861b53"/><circle cx="240" cy="96" r="44" fill="#fff"/></svg>';
/* ---------- Truecaller: who is it ---------- */
const nameBox=$('#name'),room=$('#truecaller');let touched=false;
function known(k){
  room.classList.toggle('known',k);
  $$('[data-known]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.known==='1')===k));
  $('.who').textContent=k?'U':'?';
  $('.note b').innerHTML=k?`Udayan ${ico('ok',18,18)}<small>Verified business</small>`:'+91 00000 00000<small>Not in your contacts</small>';
  $('.ask').textContent=k?'Now you would.':'Would you open this?';
  face();where();
}
$('.seg').onclick=e=>{const b=e.target.closest('button');if(b){known(b.dataset.known==='1')}};

/* ---------- one template, three people ---------- */
const WHO=[['Asha','saves lamps for later','Hi Asha, the green lamp you saved is now ₹1,499.'],['Kabir','has a loan with us','Hi Kabir, your EMI of ₹4,200 is due on Friday.'],['You',`on ${SCREEN}, this ${PART}`,`Hi there, thank you for spending a ${DAY} ${PART} here.`]];
const CODE=[['Hi <i>{{ first_name }}</i>,'],['<u>{% if saved_item %}</u>',0],['the <i>{{ item }}</i> you saved is now <i>{{ price }}</i>.',0],['<u>{% elsif loan %}</u>',1],['your EMI of <i>{{ amount }}</i> is due on <i>{{ due_day }}</i>.',1],['<u>{% else %}</u>',2],['thank you for spending a <i>{{ weekday }}</i> <i>{{ time_of_day }}</i> here.',2],['<u>{% endif %}</u>']];
$('#code').innerHTML=CODE.map(([h,b])=>`<div${b==null?'':` data-b="${b}"`}>${h}</div>`).join('');
$('#three').innerHTML=WHO.map(([n,w,m],i)=>`<div class="one${i>1?' you':''}"><b>${n[0]}</b><small>${n}, ${w}</small><p>${m}</p></div>`).join('');
const lit=i=>$$('#code div').forEach(x=>x.classList.toggle('lit',x.dataset.b===String(i)));lit(2);
/* ---------- the shelf ---------- */
const lamp=(bg,glow,sh,dk)=>LAMP.replace('#ffc9b0',bg).replace('#fff1c9',glow).replace('fill="#0b5342"',`fill="${sh}"`).replace('fill="#07392d"',`fill="${dk}"`);
const SHELF=[['Green reading lamp','₹1,999','₹1,499','Price dropped','Asha, the green lamp you saved is ₹500 less today.',lamp('#ffc9b0','#fff1c9','#0b5342','#07392d')],
 ['Paper lamp','Sold out','In stock','Back in stock','The paper lamp is back. You asked us to tell you, Dev.',lamp('#cfe3ff','#ffffff','#f7f3ea','#ddd3c1')],
 ['Brass desk lamp','12 left','2 left','Running low','Two brass lamps left, and one is in your cart.',lamp('#e7d6ff','#fff1c9','#c98a1b','#9b6509')]];
$('#shelf').innerHTML=SHELF.map(([n,a,b,e,m,art])=>`<div class="item">${art}<div class="tagline"><b>${n}</b><span class="flip2"><s>${a}</s><span class="hit">${b}</span></span></div><div class="ev"><b>${e}</b>${m}</div></div>`).join('');
/* ---------- every shape ---------- */
const SAY='Your green lamp is ₹500 less today.';
$('#forms').innerHTML=[['WhatsApp',`<div class="m card" style="width:100%">${LAMP}<div>${SAY}</div><span class="act" style="display:grid;place-items:center">Buy it here</span></div>`],
 ['RCS',`<div class="rich"><div class="art">${WAVES}</div><div class="from">Lamp &amp; Co. ${ico('ok',18,18)}</div><p>${SAY}</p><ul><li>Buy</li><li>Save</li></ul></div>`],
 ['SMS',`<div class="plainmsg"><small>LAMPCO</small><p>${SAY} Reply YES and we’ll hold it for you.</p></div>`],
 ['Email',`<div class="mail">${LAMP}<div><b>₹500 off the lamp you liked</b>${SAY}<br><span>See it</span></div></div>`]].map(([n,h],i)=>`<div class="form" style="--fx:${[150,50,-50,-150][i]}%"><h3>${n}</h3><div>${h}</div></div>`).join('');

/* ---------- journey editor ---------- */
const KIND={go:['Start','#f59e0b'],wa:['WhatsApp','#22a35a','A friendly nudge',.62],rcs:['RCS','#ff3535','A card with a button',.5],sms:['SMS','#6366f1','A short text',.46],mail:['Email','#0ea5e9','The full details',.3],ask:['Opened it?','#14a394','Yes one way, no the other'],day:['Wait a day','#8b95a1','Some open it late']};
const GOALS={cart:{go:'Left a full cart',tree:()=>({t:'wa',next:{t:'ask',yes:null,no:null}})},loan:{go:'EMI due in 3 days',tree:()=>({t:'wa',next:{t:'sms',next:null}})}};
const NW=176,NH=64,GAP=62,LEAF=124;
let goal='cart',tree,nid=0,armed='',shape=null;
const world=$('#world'),nodesBox=$('#nodes'),wires=$('#wires'),cv=$('#cv'),flow=$('#flow'),lab=$('.lab');
const tag=n=>{if(n){n.id=++nid;n.t==='ask'?(tag(n.yes),tag(n.no)):tag(n.next)}return n};
const kids=n=>n.t==='ask'?['yes','no']:['next'];
const each=(n,f)=>{if(!n)return;f(n);kids(n).forEach(k=>each(n[k],f))};
const count=()=>{let c=0;each(tree,()=>c++);return c};
const find=id=>{let g;each(tree,n=>{if(n.id===id)g=n});return g};
function setGoal(g){goal=g;tree={t:'go',id:++nid,next:tag(GOALS[g].tree())};$$('#goal button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===g));
  score(null);drawTree();$('#rSay').textContent=g==='cart'?'Press Run it and see who gets left behind.':'Everyone gets both messages here. Press Run it and see what that costs.'}
const span=n=>!n?LEAF:n.t==='ask'?span(n.yes)+18+span(n.no):Math.max(NW,span(n.next));
function layout(){
  const pos={},edges=[];let deep=0;
  const put=(n,cx,y)=>{pos[n.id]={x:cx,y};
    kids(n).forEach(k=>{let x=cx;if(n.t==='ask'){const a=span(n.yes),b=span(n.no),w=a+18+b;x=k==='yes'?cx-w/2+a/2:cx+w/2-b/2}
      const c=n[k],y2=y+NH+GAP;edges.push({p:n.id,k,c:c?c.id:0,x1:cx,y1:y+NH,x2:x,y2:c?y2:y2-20});deep=Math.max(deep,c?y2+NH:y2+22);if(c)put(c,x,y2)})};
  put(tree,span(tree)/2,0);
  return{pos,edges,w:Math.max(NW,span(tree)),h:deep};
}
const bez=(e,t)=>{const k=(e.y2-e.y1)*.5,u=1-t;return{x:u*u*u*e.x1+3*u*u*t*e.x1+3*u*t*t*e.x2+t*t*t*e.x2,y:u*u*u*e.y1+3*u*u*t*(e.y1+k)+3*u*t*t*(e.y2-k)+t*t*t*e.y2}};
const boxes=new Map();
function drawTree(focus){
  stopFlow();const L=layout(),W=cv.clientWidth||340,H=cv.clientHeight||440,z=Math.min(1,(W-20)/L.w,(H-28)/L.h),ox=(W-L.w*z)/2,oy=Math.max(14,(H-L.h*z)/2);
  shape={...L,z,ox,oy,W,H};world.style.transform=`translate(${ox}px,${oy}px) scale(${z})`;
  const alive=new Set;
  each(tree,n=>{alive.add(n.id);let b=boxes.get(n.id);const p=L.pos[n.id];
    if(!b){b=el('div','nd');b.style.setProperty('--k',KIND[n.t][1]);b.append(el('b','',KIND[n.t][0]),el('span','',n.t==='go'?GOALS[goal].go:KIND[n.t][2]));
      if(n.t!=='go'){const x=el('button');x.type='button';x.setAttribute('aria-label','Remove '+KIND[n.t][0]);x.innerHTML=ico('x',15,15);x.onclick=()=>drop(n.id);b.append(x)}
      b.tabIndex=-1;b.style.transform=`translate(${p.x-NW/2}px,${p.y-18}px)`;b.style.opacity=0;boxes.set(n.id,b);nodesBox.append(b);b.offsetWidth}
    b.style.opacity=1;b.style.transform=`translate(${p.x-NW/2}px,${p.y}px)`});
  boxes.forEach((b,id)=>{if(!alive.has(id)){b.remove();boxes.delete(id)}});
  wires.innerHTML=L.edges.map(e=>{const k=(e.y2-e.y1)*.5;return`<path d="M${e.x1} ${e.y1}C${e.x1} ${e.y1+k} ${e.x2} ${e.y2-k} ${e.x2} ${e.y2}"/>`}).join('')+L.edges.filter(e=>e.k!=='next').map(e=>{const m=bez(e,.3);return`<text x="${m.x+(e.k==='yes'?-20:20)}" y="${m.y+2}">${e.k==='yes'?'Yes':'No'}</text>`}).join('');
  $$('.slot',nodesBox).forEach(x=>x.remove());
  L.edges.forEach(e=>{const x=el('button','slot'+(e.c?'':' end')+(!e.c&&e.k==='no'?' need':'')),m=e.c?bez(e,.55):{x:e.x2,y:e.y2+18};x.type='button';
    x.style.transform=`translate(${m.x}px,${m.y}px)`;x.dataset.p=e.p;x.dataset.k=e.k;x.append(el('i','',e.c?'+':'Add here'));
    const from=KIND[find(e.p).t][0];x.setAttribute('aria-label',`Add ${e.k==='next'?'after '+from:'where the answer is '+e.k}`);
    x.onclick=()=>armed?place(armed,e.p,e.k):hint();nodesBox.append(x)});
  if(focus)boxes.get(focus)?.focus({preventScroll:true});
}
const hint=()=>{$('#rSay').textContent='Pick a block first, then tap the spot where it goes.'};
function arm(t){armed=armed===t?'':t;lab.classList.toggle('arm',!!armed);$$('.k').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===armed));if(armed)$('#rSay').textContent=`Now tap a plus to add ${KIND[armed][0]}.`}
function place(t,p,k){
  if(armed)arm(armed);
  if(count()>=8){$('#rSay').textContent='That’s plenty for one customer. Take something out first.';return}
  let asks=0;each(tree,n=>{if(n.t==='ask')asks++});
  if(t==='ask'&&asks>1){$('#rSay').textContent='Two checks are enough here. Try a channel next.';return}
  const up=find(p),old=up[k],n=t==='ask'?{t,yes:null,no:old}:{t,next:old};n.id=++nid;up[k]=n;score(null);drawTree(n.id);$('#rSay').textContent='Good. Now run it.';
}
function drop(id){each(tree,n=>kids(n).forEach(k=>{const c=n[k];if(c&&c.id===id)n[k]=c.t==='ask'?c.no||c.yes:c.next}));score(null);drawTree();$('#run').focus({preventScroll:true})}
/* 100 people, the same 100 every time */
const PEOPLE=(()=>{let a=20261;const rnd=()=>{a=(a*16807)%2147483647;return a/2147483647};return Array.from({length:100},()=>({wa:rnd(),rcs:rnd(),sms:rnd(),mail:rnd(),day:rnd(),j:rnd()-.5}))})();
function walk(q){let n=tree,open=false,sent=0,extra=0;const legs=[];
  while(n){let k='next';
    if(KIND[n.t][3]){sent++;if(open)extra++;else if(q[n.t]<KIND[n.t][3])open=true}
    else if(n.t==='day'&&sent&&!open&&q.day<.22)open=true;
    else if(n.t==='ask')k=open?'yes':'no';
    legs.push({p:n.id,k,open,extra});n=n[k]}
  return{open,sent,extra,legs}}
const total=()=>PEOPLE.map(walk).reduce((a,v)=>({open:a.open+v.open,sent:a.sent+v.sent,extra:a.extra+v.extra}),{open:0,sent:0,extra:0});
function score(v){$('#rOpen').textContent=v?v.open:'0';$('#rSent').textContent=v?v.sent:'0';$('#rExtra').textContent=v?v.extra:'0'}
function verdict(v){
  const lost=100-v.open;
  if(!v.sent)return'Nobody heard from you. Add a channel first.';
  if(v.extra)return`${v.extra} messages went to people who had already opened one. Add “Opened it?” between them.`;
  if(v.open>=85)return`${v.open} out of 100, and nobody was bothered twice. I’d ship that.`;
  let ask=false;each(tree,n=>{if(n.t==='ask')ask=true});
  return ask?`${lost} people never saw it. Give the “No” side another way to reach them.`:`${lost} people never saw it. Add “Opened it?”, then a second channel for the ones who didn’t.`;
}
let flowRaf=0;const stopFlow=()=>{cancelAnimationFrame(flowRaf);flowRaf=0;const c=flow.getContext?.('2d');c?.clearRect(0,0,flow.width,flow.height)};
function runIt(){
  if(armed)arm(armed);stopFlow();
  const res=PEOPLE.map(walk),sum=res.reduce((a,v)=>({open:a.open+v.open,sent:a.sent+v.sent,extra:a.extra+v.extra}),{open:0,sent:0,extra:0});
  const done=()=>{score(sum);$('#rSay').textContent=verdict(sum);if(!sum.extra)bestRun=Math.max(bestRun,sum.open)};
  const c=flow.getContext?.('2d');if(calm.matches||!c)return done();
  $('#rSay').textContent='On their way.';
  const S=shape,dpr=Math.min(2,devicePixelRatio||1),by={};S.edges.forEach(e=>by[e.p+e.k]=e);
  flow.width=S.W*dpr;flow.height=S.H*dpr;const LEG=560,REST=130,t0=performance.now(),endAt=Math.max(...res.map((v,i)=>i*16+v.legs.length*(LEG+REST)));
  const step=now=>{const t=now-t0;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,S.W,S.H);let o=0,m=0,x=0;
    for(let i=99;i>=0;i--){const v=res[i],q=t-i*16;if(q<0)continue;let l=Math.floor(q/(LEG+REST)),f=Math.min(1,(q%(LEG+REST))/LEG);
      const over=l>=v.legs.length;if(over){l=v.legs.length-1;f=1}
      const g=v.legs[l],e=by[g.p+g.k],pt=bez(e,f<.5?2*f*f:1-((-2*f+2)**2)/2),j=PEOPLE[i].j;
      const px=S.ox+(pt.x+j*(over?92:22))*S.z,py=S.oy+(pt.y+(over?20+((i*37)%17-8)*1.1:0))*S.z,r=i?4.2:8.5;
      c.beginPath();c.arc(px,py,r,0,7);c.fillStyle=i?(g.extra?'#ff3535':g.open?'#22a35a':'#7b8591'):'#ff5b1f';c.fill();if(!i){c.lineWidth=3;c.strokeStyle='#17120f';c.stroke()}
      if(g.open)o++;x+=g.extra;for(let w=0;w<=l;w++)if(KIND[find(v.legs[w].p)?.t]?.[3])m++}
    score({open:o,sent:m,extra:x});
    if(t<endAt)flowRaf=requestAnimationFrame(step);else done()};
  flowRaf=requestAnimationFrame(step);
}
$('#run').onclick=runIt;
$('#goal').onclick=e=>{const b=e.target.closest('button');if(b)setGoal(b.dataset.g)};
/* drag with mouse or finger, tap then tap, or keys */
['wa','rcs','sms','mail','ask','day'].forEach(t=>{const b=el('button','k');b.type='button';b.dataset.t=t;b.style.setProperty('--k',KIND[t][1]);b.setAttribute('aria-pressed','false');b.append(el('i'),el('span','',KIND[t][0]));$('#kit').append(b);
  let d=null,used=false;
  const near=(x,y)=>{let g=null,m=120;$$('.slot',nodesBox).forEach(o=>{const q=o.getBoundingClientRect(),h=Math.hypot(q.left+q.width/2-x,q.top+q.height/2-y);if(h<m){m=h;g=o}});return g};
  const clear=()=>{d?.g?.remove();$$('.slot.hot').forEach(o=>o.classList.remove('hot'));if(!armed)lab.classList.remove('arm');d=null};
  b.onpointerdown=e=>{if(e.button)return;d={x:e.clientX,y:e.clientY};b.setPointerCapture?.(e.pointerId)};
  b.onpointermove=e=>{if(!d)return;if(!d.g&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>7){d.g=el('div','gh');d.g.style.setProperty('--k',KIND[t][1]);d.g.append(el('i'),el('span','',KIND[t][0]));document.body.append(d.g);lab.classList.add('arm')}
    if(d.g){d.g.style.transform=`translate(${e.clientX-60}px,${e.clientY-34}px) rotate(-3deg)`;const n=near(e.clientX,e.clientY);if(n!==d.n){d.n?.classList.remove('hot');n?.classList.add('hot');d.n=n}}};
  b.onpointerup=e=>{if(!d)return;const{g,n}=d;clear();used=!!g;if(g&&n)place(t,+n.dataset.p,n.dataset.k)};
  b.onpointercancel=clear;
  b.onclick=()=>{if(used){used=false;return}arm(t)};
});

/* ---------- two industries ---------- */
const DAYS={
 shop:[['9:05 AM','No name yet','<s>Visitor 0427<span>New</span></s><s class="no">Looked at<span>Lamps, 3 times</span></s>','The shop remembers what they liked before it knows who they are.'],
  ['1:20 PM','Asks for help','<u class="r">Something for a small desk?</u><u>How bright do you like it?</u>','A shopping agent that asks back, and keeps the answer in mind.'],
  ['1:34 PM','Leaves the cart','<s class="no">Email<span>Rarely opens</span></s><s class="yes">WhatsApp<span>7 PM</span></s><s class="no">SMS<span>Not today</span></s>','Recovery picks the channel and the hour for this one person.'],
  ['7:02 PM','Pays in one tap','<u>Your lamp is still here.</u><s class="yes">Pay ₹1,499<span>Paid</span></s>','Checkout happens inside the chat, in one tap.'],
  ['Next week','Comes back','<s>Matching shade<span>In stock</span></s><s class="no">Brass lamp<span>Sold out, hidden</span></s>','Suggestions come from a live catalogue, so nothing sold out is promised.']],
 bank:[['8:01 AM','Needs a code','<em>427 916</em><s class="no">WhatsApp<span>Slow</span></s><s class="yes">SMS<span>Sent in its place</span></s>','If one route stalls, the code leaves by the next.'],
  ['9:00 AM','Has an EMI due','<s>WhatsApp<span>Not seen</span></s><s class="yes">SMS<span>Seen</span></s><s class="no">RCS<span>Stopped</span></s>','The reminder climbs one step at a time, and stops once it’s seen.'],
  ['11:30 AM','Is about to get an offer','<s>Written by<span>Maker</span></s><s class="yes">Waiting for<span>Checker</span></s>','The person who writes it can’t be the person who sends it.'],
  ['3:15 PM','Calls support','<s>Phone<span>+91 ••••• ••214</span></s><s class="no">Balance<span>Hidden for this role</span></s>','Staff see what their role needs, and no more.'],
  ['Audit day','Someone asks who sent it','<s class="no">10:58<span>Edited by maker</span></s><s class="no">11:41<span>Approved by checker</span></s><s class="no">12:00<span>Sent</span></s>','Every change has a name and a time on it.']]};
for(const w of['shop','bank'])$('#d'+w).innerHTML=DAYS[w].map(([t,h,m,p])=>`<article class="mo"><time>${t}</time><div><h3>${h}</h3></div><div class="mini">${m}</div><p>${p}</p></article>`).join('');

/* ---------- platform: a hundred thousand ---------- */
const ROADS=[['WhatsApp','#2fbf6b',.44],['RCS','#ff5a5a',.24],['SMS','#8b8dff',.22],['Email','#38bdf8',.1]].map(([n,c,w])=>({n,c,w,on:true,got:0})),TOTAL=100000;
const swarm=$('#swarm');let role='maker',phase='draft',bits=[],sentN=0,swRaf=0,swLast=0,seenPlatform=false,mineIn=false;
$('#lan').innerHTML=ROADS.map((x,i)=>`<button type="button" role="switch" aria-checked="true" data-i="${i}" style="--k:${x.c}"><i></i>${x.n}</button>`).join('');
$('#mix').innerHTML=ROADS.map(x=>`<i style="--k:${x.c}"></i>`).join('');
const num=n=>Math.round(n).toLocaleString('en-IN'),word=t=>{$('#word').textContent=t};
const road=()=>{let x=Math.random(),i=0;while(i<3&&x>ROADS[i].w){x-=ROADS[i].w;i++}return next(i)};
const next=i=>{for(let k=0;k<4;k++){const j=(i+k)%4;if(ROADS[j].on)return j}return-1};
function meters(){$('#kSent').textContent=num(sentN);$('#kDel').textContent=num(sentN*.962);$('#kOpen').textContent=num(sentN*.614);
  const g=ROADS.reduce((a,x)=>a+x.got,0)||1;$$('#mix i').forEach((b,i)=>b.style.width=ROADS[i].got/g*100+'%')}
function roleUI(){$$('#role button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===role));$('#go').textContent=phase==='run'?'Sending':phase==='done'?'Send again':role==='maker'?'Launch':'Approve and launch'}
function launch(){phase='run';sentN=0;bits=[];mineIn=false;ROADS.forEach(x=>x.got=0);roleUI();word('Approved. Yours is the orange one, somewhere in there.');
  if(calm.matches||!swarm.getContext?.('2d')){ROADS.forEach((x,i)=>{const j=next(i);if(j>=0)ROADS[j].got+=x.w});sentN=TOTAL;return finish()}
  swLast=performance.now();if(!swRaf)swRaf=requestAnimationFrame(tick)}
function finish(){phase='done';meters();roleUI();word(`${num(TOTAL)} sent, and yours was one of them. The same switch that saved one message just saved all of these.`)}
function tick(now){swRaf=0;const dt=Math.min(50,now-swLast);swLast=now;const w=swarm.clientWidth,h=swarm.clientHeight,dpr=Math.min(2,devicePixelRatio||1);
  if(swarm.width!==Math.round(w*dpr)){swarm.width=w*dpr;swarm.height=h*dpr}
  const c=swarm.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='rgb(27 27 27/.42)';c.fillRect(0,0,w,h);
  const x0=w<520?126:158,lane=i=>h*(i+.5)/4;
  if(phase==='run'){let n=Math.round(dt*.42*(w<520?.6:1));while(n-->0&&sentN<TOTAL){const i=road();if(i<0)break;const me=!mineIn&&sentN>TOTAL*.12;if(me)mineIn=true;
      bits.push({x:x0,y:h/2,i,v:(.16+Math.random()*.16)*w/900*(me?.55:1),o:(Math.random()+Math.random()-1)*h/9,me});const step=TOTAL/(w<520?1500:2500);sentN=Math.min(TOTAL,sentN+step);ROADS[i].got+=step}
    meters()}
  bits=bits.filter(b=>b.x<w+20);
  for(const b of bits){if(!ROADS[b.i].on){const j=next(b.i);if(j>=0)b.i=j}
    b.x+=b.v*dt*2;b.y+=(lane(b.i)+(b.me?0:b.o)-b.y)*Math.min(1,dt*.006);if(b.me)continue;c.fillStyle=ROADS[b.i].c;c.fillRect(b.x,b.y,b.v*22+3,2.6)}
  const me=bits.find(b=>b.me);if(me){c.fillStyle='#ff5b1f';c.beginPath();c.arc(me.x,me.y,9,0,7);c.fill();c.lineWidth=3;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font='600 14px Montserrat,sans-serif';c.fillText('Yours',me.x+15,me.y+5)}
  if(phase==='run'&&sentN>=TOTAL&&!bits.length)finish();
  if(phase==='run'||bits.length)swRaf=requestAnimationFrame(tick)}
$('#role').onclick=e=>{const b=e.target.closest('button');if(!b||phase==='run')return;role=b.dataset.r;if(phase==='done')phase='draft';roleUI();word(role==='maker'?'You’re the maker. You wrote this campaign.':'You’re the checker now. Read it, then approve it.')};
$('#go').onclick=()=>{if(phase==='run')return;if(role==='maker'){word('Not by you. The person who writes a campaign can’t approve it. Switch to Checker.');return}launch()};
$('#lan').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=ROADS[b.dataset.i];x.on=!x.on;b.setAttribute('aria-checked',x.on);
  const any=ROADS.some(q=>q.on);if(phase==='run')word(!any?'Every route is off, so the rest wait in line. Switch one back on.':x.on?`${x.n} is back.`:`${x.n} is down. Everything on it just moved over.`)};

/* ---------- plugins ---------- */
const TOOLS=['CleverTap','MoEngage','WebEngage','Shopify','Zoho CRM'];let tool=0,pipeRun=0;const pipe=$('#pipe');
$('#tools').innerHTML=TOOLS.map((t,i)=>`<button type="button" data-i="${i}">${t}</button>`).join('');
function pick(i){tool=i;pipeRun++;pipe.className='pipe';$$('.node').forEach(n=>n.classList.remove('hit'));
  $$('#tools button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('#tool').textContent=TOOLS[i];$('#fire').textContent='Send from '+TOOLS[i];$('#fire').removeAttribute('aria-disabled');$('#rep').textContent='1 delivered, 1 read'}
$('#tools').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)};
$('#fire').onclick=()=>{
  if($('#fire').getAttribute('aria-disabled')==='true')return;
  const run=++pipeRun,n=$$('.node'),at=(ms,f)=>later(()=>run===pipeRun&&f(),ms),hit=i=>n.forEach((x,j)=>x.classList.toggle('hit',i===j));
  $('#fire').setAttribute('aria-disabled','true');$('#rep').textContent='Sending';pipe.className='pipe wait go1';
  at(620,()=>{hit(1)});at(1150,()=>{pipe.className='pipe wait go2'});at(1770,()=>{pipe.className='pipe';hit(2)});
  at(2350,()=>{pipe.className='pipe back'});at(2970,()=>{hit(0);$('#rep').textContent='1 delivered, 1 read'});
  at(3400,()=>{hit(-1);pipe.className='pipe';$('#fire').textContent='Send it again';$('#fire').removeAttribute('aria-disabled')});
};

/* ---------- teams ---------- */
const doc=$('#doc');
function review(s,focus){
  const mineNow=focus;
  doc.classList.toggle('live',s==='live');
  $('#by').textContent={ask:'Drafted by an AI agent, from the release note.',live:'Drafted by an agent, approved by a person.',back:'Back with the agent. Nothing goes out without a person.'}[s];
  const a=$('#acts');a.replaceChildren();
  const add=(t,c,to)=>{const b=el('button','btn '+c,t);b.type='button';b.onclick=()=>review(to,true);a.append(b)};
  if(s==='ask'){add('Approve','dark','live');add('Send it back','ghost','back')}else add('Review it again','ghost','ask');
  if(focus)a.firstChild.focus({preventScroll:true});
}

/* ---------- reply ---------- */
const end=$('#end');let replied='',replyRun=0;
let bestRun=0,replyAt=0;const stamp=()=>text();
/* ---------- what this visit says about the visitor ---------- */
const born=Date.now(),stay={};let lastTick=born,turns=0,peak=0;
const NAMES={personal:'the Liquid tags',trigger:'the shelf',shapes:'the content editor',journey:'the journey editor',industry:'the shop and the bank',platform:'the big launch',plugins:'the plugins',truecaller:'the caller’s name',teams:'the AI agent’s draft'};
const HOOK={personal:'So you like a message that knows who it’s for. This is one of those.',trigger:'So you like a message with a good reason to exist.',shapes:'So you’ve probably rewritten the same thing four times, too.',journey:'So you think about the people who don’t answer. That’s where I’d start, too.',industry:'So you know a shop and a bank can’t be treated the same way.',platform:'So you wonder what happens at a hundred thousand. So do I.',plugins:'So you’d rather not open one more tab.',truecaller:'So you like to know who’s writing before you open it.',teams:'So you care how a team works, as well as what it ships.'};
setInterval(()=>{const t=Date.now(),id=STOPS[now]?.[0];if(!document.hidden&&NAMES[id])stay[id]=(stay[id]||0)+Math.min(1500,t-lastTick);lastTick=t},500);
const fav=()=>Object.entries(stay).sort((a,b)=>b[1]-a[1])[0]||['',0];
const spent=()=>{const x=Math.round((Date.now()-born)/1000);return x<50?`${Math.max(5,Math.round(x/5)*5)} seconds`:x<90?'a minute':`${Math.round(x/60)} minutes`};
function about(){const[f,ms]=fav(),slow=ms>5000;
  return[`Good ${PART}, ${PLACE}. You’ve been here ${spent()}${slow?`, and you stayed longest with ${NAMES[f]}.`:', and you move fast.'}`,slow?HOOK[f]:'So here’s the short version. I build the first one, then what it takes to scale it.','That’s hyperpersonalisation. I build it for a living. Shall we talk?']}
function tags(){const[f,ms]=fav();$('#tags').innerHTML=[['time_of_day',PART],['place',PLACE],['screen',SCREEN],['time_here',spent()],['longest_stop',ms>5000?NAMES[f]:'none yet'],['turned_back',turns===1?'once':turns?turns+' times':'never']].map(([k,v])=>`<div><dt>{{ ${k} }}</dt><dd>${v}</dd></div>`).join('')}
function reply(play){
  const run=++replyRun,lines=about();end.replaceChildren();tags();replied=play?stamp():'';
  if(!play||calm.matches)return lines.forEach(t=>end.append(el('p','',t)));
  let i=0;const go=()=>{if(run!==replyRun||i>=lines.length)return;typing(end,()=>{if(run!==replyRun)return;say(end,el('p','',lines[i++]));later(go,350)},i?800:1000)};go();
}

function refresh(){spread();reply()}
box.oninput=refresh;
box.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#form').requestSubmit()}};

/* ---------- route ---------- */
const trip=$('#trip'),track=$('#track'),done=$('#done'),rider=$('#rider');
let ys=[],ls=[],len=0,raf=0,pos=null;
function build(){
  trip.classList.add('still');
  const o=trip.getBoundingClientRect(),R=e=>{const r=e.getBoundingClientRect();return{x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height}};
  const s=R($('#send')),x0=s.x+s.w/2,y0=s.y+s.h-10,sc=$$('.stop').map(e=>{const a=R($('[data-dock]',e)),cl=e.classList.contains('wide')&&$('.call',e),z=cl?R(cl):a;return[e,{x:a.x,w:a.w,y:a.y,h:a.h,end:z.y+z.h}]});
  let d=`M${x0} ${y0}`;
  if(small.matches){
    const last=sc[sc.length-1][1],lx=last.x+last.w*.8,rail=R($('.say')).x+7,h=R($('#start')),ny=h.y+h.h+36,k=(ny-y0)*.55,e=last.y-110,q=(last.y+40-e)*.5;
    d+=`C${x0} ${y0+k} ${rail} ${ny-k} ${rail} ${ny}L${rail} ${e}C${rail} ${e+q} ${lx} ${last.y+40-q} ${lx} ${last.y+40}`;
  }else{
    let x=x0,y=y0;
    sc.forEach(([e,r],i)=>{const nx=r.x+r.w*(e.dataset.port||.5),ny=r.y+30,k=(ny-y)*.55;
      d+=`C${x} ${y+k} ${nx} ${ny-k} ${nx} ${ny}`;x=nx;y=r.end-30;if(i<sc.length-1)d+=`L${x} ${y}`});
  }
  trip.classList.remove('still');
  track.setAttribute('d',d);done.setAttribute('d',d);
  len=done.getTotalLength();ys=[];ls=[];const n=600;
  for(let i=0;i<=n;i++){const l=len*i/n;ls.push(l);ys.push(done.getPointAtLength(l).y)}
  done.style.strokeDasharray=len;pos=null;ride();
}
function lenAt(y){let a=0,b=ys.length-1;if(y<=ys[0])return 0;if(y>=ys[b])return len;
  while(b-a>1){const m=a+b>>1;ys[m]<y?a=m:b=m}
  return ls[a]+(ls[b]-ls[a])*((y-ys[a])/((ys[b]-ys[a])||1))}
let sent=false;
function frame(){
  raf=0;if(!len)return;
  const y=innerHeight*.56-trip.getBoundingClientRect().top;let goal=(!sent&&scrollY<8)?0:lenAt(y);
  if(pos==null||calm.matches||Math.abs(goal-pos)>innerHeight*2.5)pos=goal;else pos+=(goal-pos)*.2;
  if(calm.matches)done.style.strokeDashoffset=0;
  else{done.style.strokeDashoffset=len-pos;
    const p=done.getPointAtLength(pos),q=done.getPointAtLength(Math.min(len,pos+6)),tilt=Math.max(-14,Math.min(14,(q.x-p.x)*2.4));
    rider.style.transform=`translate(${p.x}px,${p.y}px) rotate(${tilt}deg)`;
    rider.classList.toggle('on',pos>30&&pos<len-20)}
  if(Math.abs(goal-pos)>.5)ride();
}
function ride(){if(!raf)raf=requestAnimationFrame(frame)}

/* ---------- moving between stops ---------- */
let gliding=0;
const stopGlide=()=>{cancelAnimationFrame(gliding);gliding=0};
['wheel','touchstart','keydown','pointerdown'].forEach(n=>addEventListener(n,stopGlide,{passive:true}));
function glide(node,ms,then){
  stopGlide();const head=$('#head').offsetHeight,from=scrollY,to=Math.min(node.getBoundingClientRect().top+scrollY-(node.id==='start'?head:head-1),document.documentElement.scrollHeight-innerHeight);
  if(calm.matches){scrollTo(0,to);then?.();return}
  const t0=performance.now(),ease=t=>t<.5?4*t*t*t:1-((-2*t+2)**3)/2;
  const step=t=>{const k=Math.min(1,(t-t0)/ms);scrollTo(0,from+(to-from)*ease(k));if(k<1)gliding=requestAnimationFrame(step);else{gliding=0;then?.()}};
  gliding=requestAnimationFrame(step);
}
const live=t=>{$('#live').textContent=t};
$('#form').onsubmit=e=>{
  e.preventDefault();refresh();sent=true;box.blur();
  const s=$('#start');s.classList.add('gone');$('#send span').textContent='Sent';live('Sent. Your message is on its way.');
  later(()=>{s.classList.remove('gone')},700);
  later(()=>glide($('#personal'),1900,()=>$('#personal h2').focus({preventScroll:true})),320);
};
$('#again').onclick=()=>{sent=false;$('#send span').textContent='Send';const back=()=>{box.focus({preventScroll:true});box.select()};glide($('#start'),1500,back)};

/* ---------- tracker and header colour ---------- */
$('#dots').innerHTML=CHAP.map((n,i)=>`<li><button type="button" data-i="${STOPS.findIndex(s=>s[2]===i)}"><i></i>${n}</button></li>`).join('');
let now=-1;
function setStop(i){
  if(i===now)return;now=i;
  $('#bar').classList.toggle('show',i>=0&&i<STOPS.length);
  const at=STOPS[i]?.[2]??-1;$$('#dots li').forEach((l,j)=>{l.className=j<at?'past':j===at?'now':'';j===at?$('button',l).setAttribute('aria-current','step'):$('button',l).removeAttribute('aria-current')});
  if(i<0||i>=STOPS.length)return;
  const nx=STOPS[i+1];$('#next').textContent=nx?'Next: '+nx[1]:'How I work';
  if(i)live(i===STOPS.length-1?'Your message was delivered and read.':'Your message reached: '+STOPS[i][1]+'.');
}
$('#dots').onclick=e=>{const b=e.target.closest('button');if(b)glide($('#'+STOPS[b.dataset.i][0]),1100)};
$('#next').onclick=()=>{const nx=STOPS[now+1];glide(nx?$('#'+nx[0]):$('#how'),1400)};
const parts=$$('#start,.stop,#how,#about,#contact'),head=$('#head');
function where(){
  const line=innerHeight*.5;let cur=parts[0],top=parts[0];
  for(const p of parts){const t=p.getBoundingClientRect().top;if(t<=line)cur=p;if(t<=head.offsetHeight/2+1)top=p}
  head.style.setProperty('--hb',top.dataset.hb||getComputedStyle(top).getPropertyValue('--c'));
  head.style.setProperty('--ht',top.dataset.ht||'#fff');
  const i=STOPS.findIndex(s=>s[0]===cur.id);setStop(cur.id==='start'?-1:i<0?99:i);
}
addEventListener('scroll',()=>{ride();where();const y=scrollY;if(y>peak)peak=y;else if(peak-y>innerHeight*.6){turns++;peak=y}},{passive:true});

/* ---------- everything plays by itself, and is already finished if you hurry past ---------- */
const beats={},cue=(id,list)=>{beats[id]=list.map(([ms,f])=>setTimeout(f,ms))},hush=id=>{(beats[id]||[]).forEach(clearTimeout);beats[id]=[]};
const FIXED={cart:()=>({t:'wa',next:{t:'ask',yes:null,no:{t:'sms',next:null}}})};
function handOver(t,then){ /* a ghost hand carries a block to the empty branch */
  const from=$(`.k[data-t=${t}]`),to=$('.slot.need')||$('.slot.end');if(!from||!to)return then(to);
  const L=lab.getBoundingClientRect(),a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),g=el('div','gh in3');g.style.setProperty('--k',KIND[t][1]);g.append(el('i'),el('span','',KIND[t][0]));
  g.style.transform=`translate(${a.left-L.left}px,${a.top-L.top}px)`;lab.append(g);lab.classList.add('arm');g.offsetWidth;g.style.transform=`translate(${b.left-L.left-10}px,${b.top-L.top-4}px) rotate(-3deg)`;to.classList.add('hot');
  beats.journey.push(setTimeout(()=>{g.remove();lab.classList.remove('arm');then(to)},800))}
const PLAY={
 personal:{pre(){$$('.one').forEach(x=>x.classList.add('pre'));lit(-1)},play(){cue('personal',[0,1,2].map(i=>[250+i*1500,()=>{lit(i);$$('.one')[i].classList.remove('pre')}]))},end(){$$('.one').forEach(x=>x.classList.remove('pre'));lit(2)}},
 trigger:{pre(){$$('.item').forEach((x,i)=>{x.classList.add('pre');$('.hit',x).textContent=SHELF[i][1];$('s',x).textContent=''})},one(i){const x=$$('.item')[i];x.classList.remove('pre');$('.hit',x).textContent=SHELF[i][2];$('s',x).textContent=SHELF[i][1]},play(){cue('trigger',[0,1,2].map(i=>[500+i*1100,()=>this.one(i)]))},end(){[0,1,2].forEach(i=>this.one(i))}},
 shapes:{pre(){$$('.form').forEach(x=>x.classList.add('pre'))},play(){cue('shapes',[0,1,2,3].map(i=>[250+i*420,()=>$$('.form')[i].classList.remove('pre')]))},end(){$$('.form').forEach(x=>x.classList.remove('pre'))}},
 journey:{pre(){setGoal('cart');lean(50)},
  play(){cue('journey',[[500,runIt],[5500,()=>handOver('sms',to=>{if(to)place('sms',+to.dataset.p,to.dataset.k)})],[6900,runIt],[2200,()=>lean(34)],[5200,()=>lean(24)],[8800,()=>lean(18)]])},
  end(){setGoal('cart');tree.next=tag(FIXED.cart());drawTree();const v=total();score(v);$('#rSay').textContent=verdict(v);bestRun=Math.max(bestRun,v.open);lean(18)}},
 industry:{pre(){$$('.mo').forEach(x=>x.classList.add('pre'))},play(){const a=$$('#dshop .mo'),b=$$('#dbank .mo');cue('industry',[0,1,2,3,4].flatMap(i=>[a[i],b[i]].map((x,k)=>[250+i*620+k*260,()=>{x.classList.remove('pre');x.classList.add('hop');setTimeout(()=>x.classList.remove('hop'),340)}])))},end(){$$('.mo').forEach(x=>x.classList.remove('pre','hop'))}},
 platform:{pre(){role='maker';phase='draft';bits=[];sentN=0;ROADS.forEach((x,i)=>{x.got=0;x.on=true;$$('#lan button')[i].setAttribute('aria-checked',true)});meters();roleUI();word('The maker wrote this campaign, and tries to launch it.')},
  play(){cue('platform',[[1300,()=>$('#go').click()],[3500,()=>$('[data-r=checker]').click()],[5000,()=>$('#go').click()],[7400,()=>$('#lan button').click()],[10200,()=>$('#lan button').getAttribute('aria-checked')==='false'&&$('#lan button').click()]])},
  end(){role='checker';bits=[];sentN=TOTAL;ROADS.forEach((x,i)=>{x.on=true;x.got=[.21,.35,.31,.13][i];$$('#lan button')[i].setAttribute('aria-checked',true)});finish()}},
 plugins:{pre(){pick(0)},play(){cue('plugins',[[500,()=>$('#fire').click()],[4600,()=>{pick(1);$('#fire').click()}],[8700,()=>{pick(3);$('#fire').click()}]])},end(){}},
 truecaller:{pre(){known(false)},play(){cue('truecaller',[[1900,()=>known(true)]])},end(){known(true)}},
 teams:{pre(){review('ask')},play(){cue('teams',[[2400,()=>review('live')]])},end(){review('live')}},
 reply:{pre(){},play(){reply(true)},end(){replyRun++;reply()}}};
const mood={};
const seen=new IntersectionObserver(es=>es.forEach(x=>{
  const id=x.target.closest('.stop').id,p=PLAY[id];if(!p||calm.matches)return;const m=mood[id],q=x.intersectionRatio;
  if(!x.isIntersecting){if(m==='play'){hush(id);p.end()}else if(m==='pre')p.end();if(m&&m!=='mine')mood[id]=m==='pre'?'':'done';return}
  if(!m){p.pre();mood[id]='pre'}
  if(q>=.3&&mood[id]==='pre'){mood[id]='play';p.play()}
}),{threshold:[0,.3]});
$$('.scene').forEach(s=>{seen.observe(s);
  /* touch it and it's yours */
  s.addEventListener('pointerdown',e=>{const id=s.closest('.stop').id;if(mood[id]==='play'&&e.isTrusted){hush(id);mood[id]='mine'}},true)});

/* ---------- story and quick read ---------- */
const dlg=$('#dlg');
const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const topBar=(on,t,c,ct)=>`<div class="top" style="--c:${c};--ct:${ct}"><div><span>${on}</span><button type="button" class="x" data-close aria-label="Close">${ico('x',24,24)}</button></div><h2 id="dt" tabindex="-1">${t}</h2></div>`;
function open(k){
  if(k==='quick')dlg.innerHTML=topBar('The one-minute version','Udayan Das Chowdhury','var(--orange)','var(--ink)')+
    `<div class="in2"><p class="lead">Director of Products at OneXtel. AI-native product leader for enterprise messaging: WhatsApp, RCS, SMS, voice, email and the integrations around them.</p>
    <div><h3>The work</h3><ul class="brief">${ORDER.map(i=>[STORIES[i],i]).map(([s,i])=>`<li><button type="button" data-open="${i}"><b>${s.t}</b><span>${s.s}</span>${ico('send',22,22)}</button></li>`).join('')}</ul></div>
    <div><h3>The path</h3>${li(PATH.map(p=>`<b>${p[1]}</b>, ${p[0]}`))}</div>
    <div><a class="btn dark" href="https://www.linkedin.com/in/udayan-pm" target="_blank" rel="noopener">Message me on LinkedIn</a></div></div>`;
  else{const s=STORIES[k],at=ORDER.indexOf(+k),nk=ORDER[at+1],n=STORIES[nk];dlg.innerHTML=topBar(s.on,s.t,s.c,'#fff')+
    `<div class="in2"><p class="lead">${s.lead}</p>${s.call?`<div class="where"><h3>The call I made</h3><p>${s.call}</p></div>`:''}${s.parts.map(([h,b])=>`<div><h3>${h}</h3>${Array.isArray(b)?li(b):`<p>${b}</p>`}</div>`).join('')}
    <div class="where"><h3>${s.now[0]}</h3><p>${s.now[1]}</p></div>
    <div class="out" style="margin:0"><button type="button" class="btn dark" data-close>Back to the message</button>${n?`<button type="button" class="btn" style="--b:var(--soft)" data-open="${nk}">Next story</button>`:''}</div></div>`}
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#dt').focus({preventScroll:true});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)open(b.dataset.open);
  else if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
$('#path').innerHTML=PATH.map(([w,n,t])=>`<li><span>${w}</span><div><b>${n}</b><p>${t}</p></div></li>`).join('');

/* ---------- go ---------- */
now=-1;known(true);PLAY.journey.end();PLAY.platform.end();pick(0);review('live');refresh();where();build();
const grow=new ResizeObserver(()=>build());grow.observe(trip);
let cvw=0;const fit=new ResizeObserver(()=>{if(cv.clientWidth!==cvw){cvw=cv.clientWidth;drawTree()}});fit.observe(cv);
document.fonts?.ready.then(build);
}
