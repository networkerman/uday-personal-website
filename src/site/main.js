{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ico=(n,w=20)=>`<svg width="${w}" height="${w}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- the visitor, from this browser only ---------- */
const HOUR=new Date().getHours(),PART=HOUR<4||HOUR>=17?'evening':HOUR<12?'morning':'afternoon',DAY=new Date().toLocaleDateString('en-GB',{weekday:'long'});
let zone='';try{zone=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}
const PLACE=/Kolkata|Calcutta/.test(zone)?'India':/^(Etc|UTC|GMT)|^$/.test(zone)?'wherever you are':zone.split('/').pop().replace(/_/g,' ');
const SCREEN=innerWidth<700?'a phone':innerWidth<1100?'a small window':'a big screen';
const HELLO=`Good ${PART}, ${PLACE}. Want to see what I build?`,RAW='Good {{ time_of_day }}, {{ place }}. Want to see what I build?';

const STORIES=[
 {c:'#232323',t:'Five products that should have been one',
  call:'A failed message moves to the next channel by itself. The sender wanted it to arrive, not a problem to manage.',
  lead:'SMS, WhatsApp, RCS, voice and email often arrive as five products. When one of them fails, the message stops there. I lead product for the platform that makes them one.',
  parts:[['What shapes it',['One API for every channel','Automatic fallback, from WhatsApp to RCS to SMS','A drag-and-drop journey editor','One analytics view across campaigns, channels and journeys','Roles, approvals and an audit trail','Guided setup for every plugin']],
  ['How we work','I design screens as working prototypes, so engineers react to something that runs.'],
  ['My part','Product, from requirements and the delivery plan to design reviews and acceptance testing. An engineering team builds it, and designers own the design system.']],
  now:['Where it stands','In progress.']},
 {c:'#c01a21',t:'Journeys that wait for an answer',
  call:'When two versions of a journey run, people’s own choices decide which one gets the traffic. Nobody waits for a report.',
  lead:'A good journey listens before it speaks again. Waiting for a report isn’t listening, because the weaker version keeps going out until someone reads it.',
  parts:[['What I’ve built',['Journey automation across WhatsApp, Viber, RCS and Zalo','A path optimiser that sends people down the version that’s working','Automatic retries when a WhatsApp message fails','A drag-and-drop editor for OneXtel’s new platform, made as a working prototype']]],
  now:['The result','Journeys created by users went from 8,500 to 16,000.']},
 {c:'#0b5342',t:'A whole shop inside the conversation',
  call:'Checkout went inside the chat, not on the shop’s website. Every extra tap loses people.',
  lead:'People talked to the shop in a chat, then had to leave it to buy. That gap is where a sale goes missing.',
  parts:[['What we built',['One-tap checkout inside WhatsApp','Cart recovery that picks the channel and the time for each person','A shopping agent that asks back and remembers the answer','Recommendations inside WhatsApp and app push','A live catalogue, so nothing sold out gets promoted','Personalisation for visitors who haven’t said who they are','One editor for every kind of WhatsApp message']]],
  now:['What changed','The message used to point at the shop. Now it is the shop.']},
 {c:'#0b4257',t:'Messages a bank can stand behind',
  call:'The person who writes a campaign can’t be the one who sends it.',
  lead:'A bank’s message can be a password, a payment or a promise. So the controls matter as much as the send.',
  parts:[['What goes into it',['OTPs that switch channel when one stalls','Loan reminders that stop once they’re seen','A maker and a checker for every campaign','Roles that show people only what they need','Masked phone numbers','An audit trail with a name and a time on every change']],
  ['My part','I write the product for these controls and build them as working prototypes first.']],
  now:['Where it stands','Part of the platform that’s in progress.']},
 {c:'#0f55d6',t:'Nobody answers an unknown number',
  lead:'An unknown number gets ignored. A verified name and logo gets read. Brands wanted that, and we had no platform to offer it. So I built one.',
  parts:[['What I built, with AI coding agents',['A separate workspace for each customer, with four user roles','A campaign wizard and templates','An API with signed webhooks, plus reporting','Fallback to RCS, WhatsApp and SMS']],
  ['How I built it','The first version did one thing: send a message and track it. The rest was added on top. Agents wrote code under my direction. AI tools can also run the platform through its own connector.']],
  now:['The result','From first code to beta in about six weeks, with selected customers.']},
 {c:'#00594f',t:'Nobody wanted one more login',
  lead:'A marketing team has already picked its tool. The best thing we can do is show up inside it, so I build plugins.',
  parts:[['What makes it work',['Connectors for campaign tools, shops and CRMs','Delivery results that go back to the tool that sent the message','AI agents that help with code, error mapping and testing']],
  ['Beyond the code','A plugin touches many teams, so I set up a working group across product, QA, architecture, support, pre-sales and network. We meet every week.'],
  ['My part','I lead the library and build connectors hands-on. A partner team built many of the first ones.']],
  now:['The result','25+ channel integrations across platforms. About 75 customers use them, and they bring in about 15% of the company’s revenue.']},
 {c:'#6d2a86',t:'The dull work went to agents. The decisions didn’t.',
  call:'AI drafts the docs, and a person signs off every change. The name on them is still ours.',
  lead:'The fastest way to scale a product team is to remove the work nobody should be doing by hand. Keeping product docs up to date is that kind of work, but a wrong page still misleads a customer.',
  parts:[['What changed',['Product docs moved from PDF and Word files to a searchable site that AI assistants can read','AI drafts each docs change, and a person approves it','Product managers share one AI skill for writing user stories','Internal tools took over WhatsApp account reporting']],
  ['My part','I started it, built the first tools, and brought product, support, QA and design along.']],
  now:['Where it stands','The docs site is up, with its formal launch still ahead.']},
 {c:'#5136c9',t:'A first name was never the personal part',
  call:'The editor belongs to the content, not to the channel. Nobody should write the same thing four times.',
  lead:'Personal used to mean a first name in the greeting. I wanted the whole message to change with the person, the moment and the channel. That falls apart when every channel keeps its own copy.',
  parts:[['What I built',['Hyperpersonalised templates with Liquid tags and logic','Merchandising triggers for price drops, restocks and low stock','A unified content editor, now on its second version','Product recommendations inside the message']]],
  now:['Where you can see it','On this page. The message you followed is built the same way.']},
 {c:'#2e2e2e',t:'One button, learned once',
  lead:'When each screen draws its own button, people have to learn the product again on every page. So every screen in the new platform uses the same parts.',
  parts:[['My part','Designers own the design system. I design screens with it as prototypes that run, so engineers have something real to react to, and I join the design reviews.']],
  now:['Where it stands','In progress, along with the platform.']}];

const PATH=[['2026 to now','OneXtel','Director of Products, across channels and integrations.'],
 ['2021 to 2026','Netcore Cloud','Journey automation, then WhatsApp commerce, new channels and an AI chatbot platform. ₹2 CR ARR to ₹500 CR cumulative in five years.'],
 ['2021','Capgemini Invent','Consultant to BYJU’S on engagement and scale for digital learning.'],
 ['2019 to 2021','MBA, BITS Pilani','Marketing, with Data Analytics. Bronze Medal.'],
 ['2018 to 2019','Ola Electric','Product positioning and go-to-market, in its early days.'],
 ['2017 to 2018','Cisco','Network engineer for banks and financial firms.']];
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
const LAMP=`<svg viewBox="0 0 240 130" style="background:#ffc9b0" aria-hidden="true"><path fill="#ffc9b0" d="M0 0h240v130H0z"/><path fill="#fff1c9" d="m84 62-46 68h164l-46-68z"/><path fill="#0b5342" d="M96 20h48l22 44H74z"/><path fill="#07392d" d="M126 20h18l22 44h-28z"/><path fill="#17120f" d="M116 64h8v44h-8z"/><ellipse cx="120" cy="110" rx="30" ry="7" fill="#17120f"/></svg>`;
const lamp=(bg,glow,sh,dk)=>LAMP.replaceAll('#ffc9b0',bg).replace('#fff1c9',glow).replace('fill="#0b5342"',`fill="${sh}"`).replace('fill="#07392d"',`fill="${dk}"`);
$('#path').innerHTML=PATH.map(([y,n,d])=>`<li><time>${y}</time><div><b>${n}</b>${d}</div></li>`).join('');

/* ---------- scene 1: one phone, three ideas ---------- */
const box=$('#msg');let filling=false,sent=false;
box.value=HELLO;
const text=()=>filling?HELLO:box.value.replace(/\s+/g,' ').trim()||HELLO;
const spread=()=>$$('[data-msg]').forEach(n=>n.textContent=text());
const send=()=>{filling=false;if(!box.value.trim())box.value=HELLO;spread();if(home.length)place();sent=true;$('#mine0').classList.remove('wait')};
const TOP={hello:['U','Udayan','Director of Products'],personal:['1','One template','Three people'],trigger:['L','Lamp &amp; Co.','On Asha’s phone'],shapes:['1','One editor','Four channels']};
const WHO=[['Asha, saved a lamp','Hi Asha, the green lamp you saved is now ₹1,499.'],['Kabir, has a loan','Hi Kabir, your EMI of ₹4,200 is due on Friday.'],[`You, on ${SCREEN}`,`Hi there, thanks for spending a ${DAY} ${PART} here.`]];
$('#code').innerHTML=[['Hi <i>{{ first_name }}</i>,'],['<u>{% if saved_item %}</u>',0],['the <i>{{ item }}</i> you saved is now <i>{{ price }}</i>.',0],['<u>{% elsif loan %}</u>',1],['your EMI of <i>{{ amount }}</i> is due on <i>{{ due_day }}</i>.',1],['<u>{% else %}</u>',2],['thanks for spending a <i>{{ weekday }}</i> here.',2]].map(([h,b],i)=>`<div class="${i?'':'cut'}"${b==null?'':` data-b="${b}"`}>${h}</div>`).join('');
$('#three').innerHTML=WHO.map(([n,m],i)=>`<p class="b${i>1?' you':''}"><small>${n}</small>${m}</p>`).join('');
const lit=i=>$$('#code div').forEach(x=>x.classList.toggle('lit',x.dataset.b===String(i)));
$('#trg').innerHTML=`<div class="lamp hit" id="lamp">${LAMP}<div><b>Green reading lamp</b><s>₹1,999</s><strong>₹1,499</strong></div></div><p class="b" id="tmsg">Asha, the green lamp you saved is ₹500 less today.</p><div class="pay ok" id="pay"></div><div class="grow"></div><div class="row2"><b>Paper lamp</b><span>Back in stock, Dev knows</span></div><div class="row2"><b>Brass lamp</b><span>2 left, Meera knows</span></div>`;
const price=on=>{$('#lamp').classList.toggle('hit',on);$('#lamp s').textContent=on?'₹1,999':'';$('#lamp strong').textContent=on?'₹1,499':'₹1,999'};
const paid=on=>{$('#pay').classList.toggle('ok',on);$('#pay').innerHTML=on?ico('ok',18)+'Paid in the chat':'Pay ₹1,499'};
const SAY='Your green lamp is ₹500 less today.';
const CAL=`<svg viewBox="0 0 240 130" aria-hidden="true" style="background:#cfe3ff"><path fill="#fff" d="M78 26h84v84H78z"/><path fill="#0b3a5c" d="M78 26h84v22H78zM92 14h8v18h-8zM140 14h8v18h-8z"/><path fill="#ff5b1f" d="M126 66h22v22h-22z"/><path fill="#cfc6be" d="M92 58h22v5H92zM92 72h22v5H92zM92 86h22v5H92z"/></svg>`,EMI='Your EMI of ₹4,200 is due on Friday.';
function forms(bank){$('.once').innerHTML=`<small>You write</small>${bank?EMI:SAY}`;$('#forms').innerHTML=(bank?[['WhatsApp',`${CAL}${EMI}<br><em>Pay it here</em>`],['RCS',`${CAL}<b>Your bank</b><br>${EMI}`],['SMS',`MYBANK<br>${EMI} Reply PAID if it’s done.`],['Email',`${CAL}<b>Your EMI is due on Friday</b><br><em>See it</em>`]]:[['WhatsApp',`${LAMP}${SAY}<br><em>Buy it here</em>`],['RCS',`${lamp('#ff8a5c','#ffe1a8','#5136c9','#38229a')}<b>Lamp &amp; Co.</b><br>${SAY}`],['SMS',`LAMPCO<br>${SAY} Reply YES to keep it.`],['Email',`${lamp('#cfe3ff','#fff','#0b5342','#07392d')}<b>₹500 off the lamp you liked</b><br><em>See it</em>`]]).map(([n,h])=>`<div class="sh"><h3>${n}</h3>${h}</div>`).join('')}
forms(false);

/* ---------- scene 2: a journey you can take apart ---------- */
/* a block: name, colour, what it says, how many of 100 open it */
const KIND={wa:['WhatsApp','var(--wa)','',.62],rcs:['RCS','var(--rcs)','A card with a button',.5],sms:['SMS','var(--sms)','A short text',.46],mail:['Email','var(--mail)','The full details',.3],ask:['Opened it?','#ffe08a','Yes or no'],day:['Wait a day','#625a54','Some open it late']};
const JR={shop:{n:'Rescue a cart',s:'100 people left a cart',start:()=>({t:'ask',yes:null,no:null}),fix:['sms','no']},bank:{n:'EMI reminder',s:'100 people pay on Friday',start:()=>({t:'sms',next:null}),fix:['ask','next']}};
const DONE=()=>({t:'ask',yes:null,no:{t:'sms',next:null}});
let changed=false,waste=false,ind='shop',own=false,tree=null,nid=0,armed='',L2=null,bestRun=0;const kept2={};
const jv=$('#jv'),flowCv=$('#flow'),lab=$('#c1');
const tagN=n=>{if(n){n.id=++nid;n.t==='ask'?(tagN(n.yes),tagN(n.no)):tagN(n.next)}return n};
const kids=n=>n.t==='ask'?['yes','no']:['next'],each=(n,f)=>{if(!n)return;f(n);kids(n).forEach(k=>each(n[k],f))};
const find=id=>{let g;each(tree,n=>{if(n.id===id)g=n});return g};
const plant=next=>{tree={t:'wa',id:++nid,next:tagN(next)}};
for(const t of['sms','rcs','mail','ask','day']){const b=el('button','k'+(t==='ask'?' lightk':''));b.type='button';b.dataset.k=t;b.style.setProperty('--k',KIND[t][1]);b.setAttribute('aria-pressed','false');b.innerHTML=`<span class="fullk">${KIND[t][0]}</span><span class="shortk" aria-hidden="true">${{ask:'Opened?',day:'Wait'}[t]||KIND[t][0]}</span>`;$('#kit').append(b)}
/* where everything goes: sideways on a big screen, downwards on a phone */
function measure(){
  const m=root.classList.contains('m'),h=lab.offsetHeight||690,NW=m?112:152,NH=m?46:62,G=m?34:50,LF=m?110:132,EW=m?100:112,EH=36,ms=m?NH:NW,es=m?EH:EW,s=$('#s0');
  const cs=n=>!n?LF:n.t==='ask'?cs(n.yes)+14+cs(n.no):Math.max(m?NW:NH+18,cs(n.next)),nodes=[],ed=[];let deep=es;
  const put=(n,c,a)=>{nodes.push({n,c,a});kids(n).forEach(k=>{let x=c;if(n.t==='ask'){const p=cs(n.yes),q=cs(n.no),w=p+14+q;x=k==='yes'?c-w/2+p/2:c+w/2-q/2}
    const ch=n[k],a2=a+ms+G;ed.push({p:n.id,k,c:ch?ch.id:0,c1:c,a1:a+ms,c2:x,a2});deep=Math.max(deep,a2+(ch?ms:es));if(ch)put(ch,x,a2)})};
  const first=tree.next,W=cs(first);if(first)put(first,W/2,0);
  const pr=s.offsetLeft+s.offsetWidth,cy=s.offsetTop+s.offsetHeight/2,z=m?Math.min(1,(h-122-54)/deep,238/W):Math.min(1,(888-pr-G)/deep,(h-170)/W);
  const at=(c,a)=>m?[221+(c-W/2)*z,54+a*z]:[pr+G+a*z,cy+(c-W/2)*z],mk=(p,q,flat)=>{const k=flat?(q[0]-p[0])*.5:(q[1]-p[1])*.5;return flat?[p,[p[0]+k,p[1]],[q[0]-k,q[1]],q]:[p,[p[0],p[1]+k],[q[0],q[1]-k],q]};
  const E=ed.map(e=>({...e,b:mk(at(e.c1,e.a1),at(e.c2,e.a2),!m)}));
  const f=at(W/2,0),to=first?(m?[f[0]-NW*z/2,f[1]+NH*z/2]:f):(m?[f[0]-EW*z/2,f[1]+EH*z/2]:f);
  E.unshift({p:tree.id,k:'next',c:first?first.id:0,b:mk([pr,cy],to,true)});
  E.forEach(e=>{const q=e.b[3];e.s=e.c?bez(e.b,.52):e===E[0]&&m?[q[0]+EW*z/2,q[1]]:m?[q[0],q[1]+EH*z/2]:[q[0]+EW*z/2,q[1]]});
  L2={m,z,NW,NH,E,N:nodes.map(({n,c,a})=>{const p=at(c,a);return{n,x:m?p[0]-NW*z/2:p[0],y:m?p[1]:p[1]-NH*z/2}})}}
const bez=(b,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*b[0][i]+3*u*u*t*b[1][i]+3*u*t*t*b[2][i]+t*t*t*b[3][i])};
const drawn=new Map();
function drawTree(focus,keep){if(!keep||!flow.raf)flow.stop();measure();flow.map();const live=new Set;
  L2.N.forEach(({n,x,y})=>{live.add(n.id);let b=drawn.get(n.id);if(!b){b=el('div','nd');b.tabIndex=-1;b.style.setProperty('--k',KIND[n.t][1]);if(n.t==='ask')b.classList.add('lightk');b.innerHTML=`<b>${KIND[n.t][0]}</b><small>${KIND[n.t][2]}</small><button type="button" aria-label="Remove ${KIND[n.t][0]}">${ico('x',14)}</button>`;$('button',b).onclick=()=>{mine();drop(n.id)};$('#nodes').append(b);drawn.set(n.id,b)}
    b.style.width=L2.NW+'px';b.style.height=L2.NH+'px';b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${L2.z.toFixed(3)})`});
  drawn.forEach((b,id)=>{if(!live.has(id)){b.remove();drawn.delete(id)}});
  $('#wires').innerHTML=L2.E.map(({b})=>`<path d="M${b[0]} C${b[1]} ${b[2]} ${b[3]}" fill="none" stroke="#17120f" stroke-width="2.4"/>`).join('')+L2.E.filter(e=>e.k!=='next').map(e=>{const p=bez(e.b,.5),up=e.k==='yes';return`<text x="${p[0]+(L2.m?(up?-34:32):-26)}" y="${p[1]+(L2.m?4:up?-8:20)}">${up?'Yes':'No'}</text>`}).join('');
  $$('.sl').forEach(x=>x.remove());
  L2.E.forEach((e,i)=>{const s=el('button','sl'+(e.c?'':' end')+(!e.c&&e.k==='no'?' need':''));s.type='button';s.dataset.i=i;s.innerHTML=`<i>${e.c?'+':'Add here'}</i>`;s.style.transform=`translate(${e.s[0].toFixed(1)}px,${e.s[1].toFixed(1)}px) scale(${Math.max(.72,L2.z).toFixed(3)})`;
    s.setAttribute('aria-label',`Add ${e.k==='next'?'after '+KIND[find(e.p).t][0]:'where the answer is '+e.k}${L2.E.filter(x=>x.k===e.k).length>1?', spot '+(L2.E.slice(0,i+1).filter(x=>x.k===e.k).length):''}`);s.onclick=()=>{mine();if(armed)addBlock(armed,e.p,e.k);else jv.textContent='Pick a block first, then tap the spot where it goes.'};$('#nodes').append(s)});
  if(focus)drawn.get(focus)?.focus({preventScroll:true})}
const arm=t=>{armed=armed===t?'':t;lab.classList.toggle('arm',!!armed);$$('.k').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===armed));if(armed)jv.textContent=`Now tap a plus to add “${KIND[armed][0]}”.`};
function addBlock(t,p,k,auto){if(armed)arm(armed);let n=0,asks=0;each(tree,x=>{n++;asks+=x.t==='ask'});
  if(n>=8){jv.textContent='That’s plenty for one customer. Take something out first.';return}
  if(t==='ask'&&asks>1){jv.textContent='Two checks are enough here. Try a channel next.';return}
  const up=find(p),x=t==='ask'?{t,yes:null,no:up[k]}:{t,next:up[k]};x.id=++nid;up[k]=x;score(null);drawTree(auto?0:x.id);if(auto)return;changed=true;kept2[ind]=tree;run()}
function drop(id){changed=true;each(tree,n=>kids(n).forEach(k=>{const c=n[k];if(c&&c.id===id)n[k]=c.t==='ask'?c.no||c.yes:c.next}));kept2[ind]=tree;score(null);drawTree();jv.textContent='Taken out. Run it and see what that does.';$('#run').focus({preventScroll:true})}
/* 100 people, the same 100 every time */
const PEOPLE=(()=>{let a=20261;const r=()=>{a=(a*16807)%2147483647;return a/2147483647};return Array.from({length:100},()=>({wa:r(),rcs:r(),sms:r(),mail:r(),day:r(),j:r()-.5}))})();
function walk(q){let n=tree,open=false,sent=0,extra=0;const legs=[];while(n){let k='next';if(KIND[n.t][3]){sent++;if(open)extra++;else if(q[n.t]<KIND[n.t][3])open=true}else if(n.t==='day'&&!open&&q.day<.22)open=true;else if(n.t==='ask')k=open?'yes':'no';legs.push({p:n.id,k,open,extra,sent});n=n[k]}return{open,sent,extra,legs}}
const total=()=>PEOPLE.map(walk).reduce((a,v)=>({open:a.open+v.open,sent:a.sent+v.sent,extra:a.extra+v.extra}),{open:0,sent:0,extra:0});
const score=v=>{$('#jr').textContent=v?v.open:0;$('#js').textContent=v?v.sent:0;$('#jx').textContent=v?v.extra:0;$('#jx').parentNode.classList.toggle('bad',!!v&&v.extra>0)};
function verdict(v){const lost=100-v.open;if(v.extra)return`${v.extra} went to people who’d already opened.`;if(v.open>=85)return`${v.open} of 100, and nobody was bothered twice.`;let a=false;each(tree,n=>{a=a||n.t==='ask'});return a?`${lost} people never saw it. Give “No” another way in.`:`${lost} people never saw it. Ask who opened, then try again.`}
const flow={raf:0,by:{},map(){this.by={};L2.E.forEach(e=>this.by[e.p+e.k]=e)},ctx(){const x=flowCv.getContext('2d');if(flowCv.width!==1800){flowCv.width=1800;flowCv.height=1380}x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,900,690);return x},
  stop(){cancelAnimationFrame(this.raf);this.raf=0;this.ctx()},
  go(then){this.stop();const R=PEOPLE.map(walk),LEG=520,REST=110,t0=performance.now(),end=Math.max(...R.map((v,i)=>i*15+v.legs.length*(LEG+REST)));this.map();
    const step=now=>{const t=now-t0,x=this.ctx();let o=0,m=0,w=0;
      for(let i=99;i>=0;i--){const v=R[i],q=t-i*15;if(q<0)continue;let l=Math.floor(q/(LEG+REST)),f=Math.min(1,(q%(LEG+REST))/LEG);const over=l>=v.legs.length;if(over){l=v.legs.length-1;f=1}
        const g=v.legs[l],e=this.by[g.p+g.k],p=bez(e.b,f<.5?2*f*f:1-((-2*f+2)**2)/2),j=PEOPLE[i].j,sp=over?(L2.m?80:62):18,al=over?((i*37)%17)*(L2.m?1.4:4.6):0,z=L2.z;
        const px=p[0]+(L2.m?j*sp:al)*z,py=p[1]+(L2.m?al:j*sp)*z;x.beginPath();x.arc(px,py,i?4.4:8.5,0,7);x.fillStyle=i?(g.extra?'#d3122f':g.open?'#1f9d57':'#8a827b'):'#ff5b1f';x.fill();if(!i){x.lineWidth=3;x.strokeStyle='#17120f';x.stroke()}
        o+=g.open;w+=g.extra;m+=g.sent}
      score({open:o,sent:m,extra:w});if(t<end)this.raf=requestAnimationFrame(step);else{this.raf=0;this.ctx();then()}};this.raf=requestAnimationFrame(step)}};
function run(auto){if(armed)arm(armed);const done=()=>{const v=total();score(v);jv.textContent=verdict(v);if(!auto){waste=v.extra>0;if(!waste)bestRun=Math.max(bestRun,v.open)}};if(calm.matches)return done();jv.textContent='A hundred people, on their way.';flow.go(done)}
const journeyWords=()=>{const j=JR[ind];$('#jn').textContent=j.n;$('#s0s').textContent=j.s};
const rest=()=>{journeyWords();if(kept2[ind])tree=kept2[ind];else plant(DONE());drawTree();const v=total();score(v);jv.textContent=verdict(v)};
const mine=()=>{hush('journey');$$('.ghost').forEach(x=>x.remove());lab.classList.remove('arm');mood.journey='done'};

/* ---------- scene 3: one business ---------- */
const BIZ={shop:{n:'Lamp & Co.',f:[['Sent',100,'12,400'],['Read',74,'9,180'],['Tapped',38,'4,710'],['Bought',27,'3,350']],h:[14,20,26,30,24,28,36,52,78,100,66,30],pk:9,
   say:['One journey among many, and the whole day on one screen.','Checkout is inside the chat, so most people who tap also buy.','They read at 5 PM, so that’s when the next one goes.','Five moments, and it feels like one conversation.'],
   d:[['9:05 AM','No name yet','Remembered before they sign up'],['1:20 PM','Asks for help','The agent asks back'],['1:34 PM','Leaves the cart','WhatsApp at 7, not email'],['7:02 PM','Pays in one tap','Without leaving the chat'],['Next week','Comes back','Nothing sold out is offered']]},
 bank:{n:'A small bank',f:[['Sent',100,'8,600'],['Delivered',98,'8,430'],['Seen',91,'7,830'],['Paid',83,'7,140']],h:[88,100,72,40,34,30,28,32,36,30,22,16],pk:1,
   say:['Same screen, same engine. The rules underneath are different.','Nine in ten see the reminder before the money is due.','Codes leave at any hour. Reminders wait for the morning.','Every step here has a name and a time on it.'],
   d:[['8:01 AM','Needs a code','WhatsApp is slow, SMS isn’t'],['9:00 AM','Has an EMI due','Stops once it’s seen'],['11:30 AM','Gets an offer','A second person approves it'],['3:15 PM','Calls support','Number and balance stay hidden'],['Audit day','Who sent it?','Names and times, on record']]}};
const TONE={shop:'#0b7a5a',bank:'#155f95'};
function board(zero){const b=BIZ[ind];$('#c2').style.setProperty('--tone',TONE[ind]);$('#biz').textContent=b.n;
  $('#fun').innerHTML=b.f.map(([n,v,t])=>`<div class="fr"><span>${n}</span><i style="--v:${zero?3:v}"></i><b>${t}</b></div>`).join('');
  $('#hrs').innerHTML=b.h.map((v,i)=>`<i style="--v:${zero?6:v}"${i===b.pk?' class="pk"':''}></i>`).join('');
  $('#day').innerHTML=b.d.map(([t,h,p])=>`<li><time>${t}</time><b>${h}</b>${p}</li>`).join('');spot(0)}
const grow=()=>{const b=BIZ[ind];$$('#fun i').forEach((x,i)=>x.style.setProperty('--v',b.f[i][1]));$$('#hrs i').forEach((x,i)=>x.style.setProperty('--v',b.h[i]))};
function spot(i){$('#c2').classList.toggle('spot',i>0);[1,2,3,4].forEach(n=>$('#p'+n).classList.toggle('hot',n===i+1));$('#say2').textContent=BIZ[ind].say[i]}
$$('.cov').forEach((c,i)=>{const on=()=>{hush('shop');hush('bank');spot(i+1)};c.onpointerenter=e=>{if(e.pointerType==='mouse')on()};c.onpointerleave=e=>{if(e.pointerType==='mouse')spot(0)};c.onfocus=()=>{if(c.matches(':focus-visible'))on()};c.onblur=()=>spot(0);c.onclick=()=>{hush('shop');hush('bank');spot($('#p'+(i+2)).classList.contains('hot')&&!matchMedia('(hover:hover)').matches?0:i+1)}});

/* ---------- scene 4: the whole system ---------- */
class Swarm{constructor(cv){this.cv=cv;this.on=[1,1,1,1];this.d=[...Array(84)].map((_,i)=>({l:i%8<3?0:i%8<5?1:i%8<7?2:3,x:(i*.618)%1,y:null,s:.16+(i*7%10)*.012,o:(i*13%9)-4}))}
  static R=[['WhatsApp','#5fe39a'],['RCS','#ff9aa8'],['SMS','#b9b6ff'],['Email','#8bd8ff']];
  draw(dt=0){const c=this.cv,W=c.clientWidth||452,H=c.clientHeight||196,x=c.getContext('2d');if(c.width!==W*2||c.height!==H*2){c.width=W*2;c.height=H*2}x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,W,H);
    const h=H/4,L=W<240?12:96;x.font=`600 ${W<240?11:14}px Figtree,sans-serif`;
    Swarm.R.forEach(([n,k],i)=>{x.globalAlpha=this.on[i]?1:.45;x.fillStyle='#fff';if(W>240)x.fillText(this.on[i]?n:n+' off',16,h*(i+.5)+5);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(L,h*(i+.5)-1,W-L,2)});x.globalAlpha=1;
    this.d.forEach(p=>{let l=p.l;for(let n=0;n<4&&!this.on[l];n++)l=(l+1)%4;const y=h*(l+.5)+p.o*Math.min(1.6,h/30);p.y=p.y==null||!dt?y:p.y+(y-p.y)*Math.min(1,dt*7);p.x=(p.x+p.s*dt)%1;x.fillStyle=Swarm.R[l][1];x.beginPath();x.arc(L+p.x*(W-L),p.y,W<240?2.6:4,0,7);x.fill()})}
  play(){if(this.go||calm.matches)return;this.go=true;let t=performance.now();const f=n=>{if(!this.go||!this.cv.isConnected)return;this.draw(Math.max(0,Math.min(.05,(n-t)/1000)));t=n;requestAnimationFrame(f)};requestAnimationFrame(f)}
  stop(){this.go=false;this.draw()}}
const sw=new Swarm($('#t2 canvas'));
const st2=t=>$('#st2').textContent=t;
const chip=i=>$$('#chips span').forEach((x,n)=>x.classList.toggle('lit',n===i));
const known=v=>{$('#who').classList.toggle('known',v);$('#who .face').textContent=v?'':'?';$('#who .face').toggleAttribute('data-pic',v);$('#who .face').style.backgroundImage=v?'url("/me.jpg")':'';$('#who b').textContent=v?'Udayan':'+91 ••••• ••214';$('#who small').textContent=v?'Verified name':'Unknown number'};
const stamp=v=>{$('#stamp').classList.toggle('ok',v);$('#stamp b').textContent=v?'Approved by a person':'Drafted by an agent'};
const parts=r=>$('#kit6').className='kit6 r'+r;

/* ---------- scene 4, up close: a hundred thousand at once ---------- */
const ROADS=[['WhatsApp','#4fd98a',.44],['RCS','#ff8595',.24],['SMS','#a9a6ff',.22],['Email','#7dd0ff',.1]].map(([n,c,w])=>({n,c,w,on:true,got:0})),ALL=100000,sky=$('#sky');
let role='maker',phase='draft',bits=[],sentN=0,skyRaf=0,skyLast=0,mineIn=false,fell='WhatsApp';
$('#lan').innerHTML=ROADS.map((x,i)=>`<button type="button" role="switch" aria-checked="true" data-r="${i}" style="--k:${x.c}"><i></i>${x.n}</button>`).join('');
$('#mix').innerHTML=ROADS.map(x=>`<i style="background:${x.c}"></i>`).join('');
const num=n=>Math.round(n).toLocaleString('en-IN'),word=t=>{$('#word').textContent=t};
const nextRoad=i=>{for(let k=0;k<4;k++){const j=(i+k)%4;if(ROADS[j].on)return j}return-1},aRoad=()=>{let x=Math.random(),i=0;while(i<3&&x>ROADS[i].w){x-=ROADS[i].w;i++}return nextRoad(i)};
function meters(){$('#kS').textContent=num(sentN);$('#kD').textContent=num(sentN*.962);$('#kO').textContent=num(sentN*.614);const g=ROADS.reduce((a,x)=>a+x.got,0)||1;$$('#mix i').forEach((b,i)=>b.style.width=ROADS[i].got/g*100+'%')}
function roleUI(){$$('#role button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r===role));$('#go').textContent=phase==='run'?'Sending':phase==='done'?'Send again':role==='maker'?'Launch':'Approve and launch'}
const allSent=()=>{phase='done';bits=[];skyStill();sentN=ALL;meters();roleUI();word(`${num(ALL)} sent, and yours was one of them.${fell?` ${fell} was down for part of it.`:' Now try it with a route switched off.'}`)};
function launch(){phase='run';fell=ROADS.find(x=>!x.on)?.n||'';sentN=0;bits=[];mineIn=false;ROADS.forEach(x=>x.got=0);roleUI();word('Approved. Yours is the orange one.');if(calm.matches){ROADS.forEach((x,i)=>{const j=nextRoad(i);if(j>=0)ROADS[j].got+=x.w});return allSent()}skyLast=performance.now();if(!skyRaf)skyRaf=requestAnimationFrame(skyTick)}
function skyTick(now){skyRaf=0;const dt=Math.max(0,Math.min(50,now-skyLast));skyLast=now;const w=sky.clientWidth||600,h=sky.clientHeight||400,c=sky.getContext('2d');if(sky.width!==w*2||sky.height!==h*2){sky.width=w*2;sky.height=h*2}
  c.setTransform(2,0,0,2,0,0);c.fillStyle='rgba(21,19,31,.42)';c.fillRect(0,0,w,h);const x0=w<420?104:140,lane=i=>h*(i+.5)/4;
  if(phase==='run'){let n=Math.round(dt*.46*(w<420?.6:1));while(n-->0&&sentN<ALL){const i=aRoad();if(i<0)break;const me=!mineIn&&sentN>ALL*.12;if(me)mineIn=true;bits.push({x:x0,y:h/2,i,v:(.16+Math.random()*.16)*w/900*(me?.6:1),o:(Math.random()+Math.random()-1)*h/9,me});const st=ALL/(w<420?1500:2500);sentN=Math.min(ALL,sentN+st);ROADS[i].got+=st}meters()}
  bits=bits.filter(b=>b.x<w+20);
  for(const b of bits){if(!ROADS[b.i].on){const j=nextRoad(b.i);if(j>=0)b.i=j}b.x+=b.v*dt*2;b.y+=(lane(b.i)+(b.me?0:b.o)-b.y)*Math.min(1,dt*.006);if(b.me)continue;c.fillStyle=ROADS[b.i].c;c.fillRect(b.x,b.y,b.v*22+3,2.6)}
  const me=bits.find(b=>b.me);if(me){c.fillStyle='#ff5b1f';c.beginPath();c.arc(me.x,me.y,9,0,7);c.fill();c.lineWidth=3;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font='600 15px Figtree,sans-serif';c.fillText('Yours',me.x+15,me.y+5)}
  if(phase==='run'&&sentN>=ALL&&!bits.length)allSent();
  if(phase==='run'||bits.length)skyRaf=requestAnimationFrame(skyTick)}
/* the resting picture: every route busy, yours still in there */
const dice=n=>{const v=Math.sin(n*127.1+11.7)*43758.5453;return v-Math.floor(v)};
function skyStill(){const w=sky.clientWidth||600,h=sky.clientHeight||400,c=sky.getContext('2d');sky.width=w*2;sky.height=h*2;c.setTransform(2,0,0,2,0,0);const x0=w<420?104:140;ROADS.forEach((x,i)=>{c.fillStyle=x.c;for(let n=0;n<[34,84,74,32][i]*(w<420?.6:1.6);n++){const a=dice(n*3+i*997),b=dice(n*3+1+i*997),d=dice(n*3+2+i*997);c.globalAlpha=.55+.45*d;c.fillRect(x0+a*(w-x0),h*(i+.5)/4+(b+d-1)*h/9,6+d*12,2.6)}});c.globalAlpha=1;const mx=x0+(w-x0)*.6,my=h*1.5/4;c.fillStyle='#ff5b1f';c.beginPath();c.arc(mx,my,9,0,7);c.fill();c.lineWidth=3;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.font='600 15px Figtree,sans-serif';c.fillText('Yours',mx+15,my+5)}
const skyClear=()=>{cancelAnimationFrame(skyRaf);skyRaf=0;const c=sky.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,sky.width,sky.height)};
$('#role').onclick=e=>{const b=e.target.closest('button');if(!b||phase==='run')return;if(e.isTrusted)hush('launch');role=b.dataset.r;if(phase==='done')phase='draft';roleUI();word(role==='maker'?'You’re the maker. You wrote this campaign.':'You’re the checker now. Read it, then approve it.')};
$('#go').onclick=e=>{if(e.isTrusted)hush('launch');if(phase==='run')return;if(role==='maker'){phase='draft';word('Not by you. Whoever writes a campaign can’t approve it.');return}launch()};
$('#lan').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(e.isTrusted)hush('launch');const x=ROADS[b.dataset.r];x.on=!x.on;b.setAttribute('aria-checked',x.on);if(e.isTrusted&&phase==='run')tookOver=true;if(phase==='run'&&!x.on)fell=x.n;if(phase==='run')word(!ROADS.some(q=>q.on)?'Every route is off, so the rest wait in line. Switch one back on.':x.on?`${x.n} is back.`:`${x.n} is down. Everything on it just moved over.`);else word(x.on?`${x.n} is back on. Send again to use it.`:`${x.n} is off. Send again and see where its messages go.`)};
const routes=v=>{ROADS.forEach(x=>{x.on=v});$$('#lan button').forEach(b=>b.setAttribute('aria-checked',v))};

/* ---------- scene 4, up close: the plugins, two rows going opposite ways ---------- */
const W3=['WhatsApp','RCS','SMS'],W2=['WhatsApp','SMS'];
const PLUG=[['CleverTap','clevertap','',W3],['MoEngage','moengage','',W3],['WebEngage','webengage','',W3],['Shopify','shopify','',W3],['Salesforce','salesforce','Sales and Service',W2],['Salesforce','salesforce','Marketing Cloud',W2],['Zoho CRM','zoho-crm','',['SMS'],'Zoho CRM'],['LeadSquared','leadsquared','',['WhatsApp']],['Fyno','','',W3]].map(([n,f,s,c,cap=''])=>({n,f,s,c,cap:s||cap,full:n+(s?' '+s:'')}));
const orList=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' or '+a[a.length-1],logo=p=>p.f?`<img src="/logos/${p.f}.png" alt="${p.n}" draggable="false">`:`<b class="nm">${p.n}</b>`;
const wall={el:$('#c6'),rows:[[0,3,2,5,7],[1,4,6,8]].map((ids,r)=>({r,box:$('#lg'+r),c:ids.map(i=>PLUG[i])})),t:0,raf:0,last:0,off:false,hover:false,lit:null,
  make(){this.rows.forEach(R=>{R.box.innerHTML=R.c.map((p,i)=>`<div class="lc"><div style="--d:${(i*2+R.r)*70}ms;--r:${(i%2?1:-1)*(5+i)}deg">${logo(p)}<small><i>${p.cap}</i><em>${p.c.join(', ')}</em></small></div></div>`).join('');R.k=[...R.box.children]});
    $('#lgl').innerHTML=PLUG.map(p=>`<li>${p.full}: ${p.c.join(', ')}</li>`).join('');this.set()},
  /* t counts crossings: every whole number, a card from the top row is in the middle, and every half, one from the bottom */
  set(){if(calm.matches)return;const m=root.classList.contains('m'),V=m?350:920,cw=m?136:212;let best=null;
    this.rows.forEach(R=>{const n=R.k.length,P=Math.max(cw+12,(V+cw+10)/n),T=P*n,dir=R.r?1:-1;R.k.forEach((k,i)=>{let x=((i+dir*(this.t+(R.r?.5:0)))*P+V/2-cw/2)%T;if(x<-cw-4)x+=T;if(x>T-cw-4)x-=T;k.style.transform=`translateX(${x.toFixed(1)}px)`;const d=Math.abs(x+cw/2-V/2)/P;if(d<=.25&&(!best||d<best.d))best={d,k,p:R.c[i],r:R.r}})});
    if(best&&best.k!==this.lit){this.lit?.classList.remove('lit');this.lit=best.k;best.k.classList.add('lit');$('#from').innerHTML=`Sent from <b>${best.p.full}</b>, on ${orList(best.p.c)}`;$('#stem').className=best.r?'dn':'up'}},
  run(on){if(on===!!this.on)return;this.on=on;if(on&&!calm.matches)this.kick()},
  kick(){if(this.raf||!this.on||this.off||this.hover)return;this.last=performance.now();const f=n=>{this.raf=0;if(!this.on||this.off||this.hover)return;this.t+=Math.max(0,Math.min(50,n-this.last))/4200;this.last=n;this.set();this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)},
  hold(v){this.off=v;const b=$('#lgp');b.textContent=v?'Play':'Pause';b.setAttribute('aria-label',v?'Play the moving logos':'Pause the moving logos');this.kick()}};
wall.make();
$('#lgp').onclick=e=>{e.stopPropagation();wall.hold(!wall.off)};
/* a mouse that moves over the logos holds them, a mouse that only rests there doesn't */
let rest6=0;const letgo=()=>{clearTimeout(rest6);wall.hover=false;wall.kick()};wall.el.onpointermove=e=>{if(e.pointerType!=='mouse'||!(e.movementX||e.movementY))return;wall.hover=true;clearTimeout(rest6);rest6=setTimeout(letgo,1800)};wall.el.onpointerleave=letgo;
$('#c6 .con').onclick=()=>{if(!matchMedia('(hover:hover)').matches)wall.hold(!wall.off)};


/* ---------- scene 5: the reply, written from this visit ---------- */
const born=Date.now(),stay={};let lastTick=born,turns=0,peak=0;
const NAMES={personal:'the Liquid tags',trigger:'the lamp',shapes:'the content editor',journey:'the journey',shop:'the shop',bank:'the bank',system:'the whole system',plugins:'the plugins',launch:'the big launch'};
const HOOK={personal:'So you like a message that knows who it’s for. This is one of those.',trigger:'So you like a message with a good reason to exist.',shapes:'So you’ve probably rewritten the same thing four times, too.',journey:'So you think about the people who don’t answer. That’s where I’d start, too.',shop:'So you care about what happens after the tap.',bank:'So you know that trust is a feature, too.',system:'So you like to see how the parts fit. That’s most of my job.',plugins:'So you don’t want one more login, either.',launch:'So you wonder what happens at a hundred thousand. So do I.'};
const fav=()=>Object.entries(stay).sort((a,b)=>b[1]-a[1])[0]||['',0];
const spent=()=>{const x=Math.round((Date.now()-born)/1000);return x<50?`${Math.max(5,Math.round(x/5)*5)} seconds`:x<90?'a minute':`${Math.round(x/60)} minutes`};
/* what they did counts for more than how long they stayed */
const did=()=>bestRun>86?`You rebuilt my journey and reached ${bestRun} of 100. Mine only got to 86, so I’m keeping yours.`:bestRun?`You changed my journey and reached ${bestRun} of 100${bestRun===86?', the same as mine.':'. Mine got to 86, so there’s one more block to find.'}`:changed&&waste?'You changed my journey, and some people heard from you twice. One more fix and it’s yours.':tookOver?'You switched routes off in the middle of a launch. I do that to my own work, too.':'';
let tookOver=false;
function lines(){const[f,ms]=fav(),slow=ms>5000,d=did();return[`Good ${PART}, ${PLACE}. You’ve been here ${spent()}${slow?`, and you stayed longest with ${NAMES[f]}.`:', and you move fast.'}`,d||(slow?HOOK[f]:'So here’s the short version. I build the first one, then what it takes to scale it.'),'That’s hyperpersonalisation. I build it for a living. Shall we talk?']}
function facts(){const[f,ms]=fav();$('#tags dl').innerHTML=[['place',PLACE],['time_here',spent()],['longest_stop',ms>5000?NAMES[f]:'none yet'],['your_journey',bestRun?bestRun+' of 100':changed?'changed by you':'left as it was'],['time_of_day',PART],['screen',SCREEN],['turned_back',turns===1?'once':turns?turns+' times':'never']].map(([k,v])=>`<div><dt>{{ ${k} }}</dt><dd>${v}</dd></div>`).join('')}
function reply(){$('#say4').innerHTML='';lines().forEach(t=>$('#say4').append(el('p','b',t)));facts()}
/* typed out one at a time, the way a person would */
function typeReply(){const box=$('#say4'),L=lines(),list=[];box.innerHTML='';facts();let at=300;L.forEach((t,n)=>{list.push([at,()=>{const d=el('div','b dots3');d.innerHTML='<i></i><i></i><i></i>';box.append(d)}]);at+=n?950:1150;list.push([at,()=>{$('.dots3',box)?.remove();const p=el('p','b wait',t);box.append(p);p.offsetWidth;p.classList.remove('wait')}]);at+=420});cue('reply',list)}

/* ---------- each demo plays once, then hands over. Its resting state is the finished one ---------- */
const beats={},cue=(id,list)=>{hush(id);beats[id]=list.map(([ms,f])=>setTimeout(f,ms))},hush=id=>{(beats[id]||[]).forEach(clearTimeout);beats[id]=[]};
const all=(s,c,v)=>$$(s).forEach(x=>x.classList.toggle(c,v)),one=(s,i)=>$$(s)[i].classList.remove('wait');
/* a hand that does what the visitor could do: pick up a block and put it where it's missing */
function carry(t,k,then){const a=$(`.k[data-k=${t}]`),e=L2.E.find(x=>x.k===k&&(k!=='no'||!x.c)&&(k!=='next'||x.c)),g=el('div','ghost'+(t==='ask'?' lightk':''),KIND[t][0]);if(!e)return then();g.style.setProperty('--k',KIND[t][1]);g.style.transform=`translate(${a.offsetLeft+$('#kit').offsetLeft}px,${a.offsetTop+$('#kit').offsetTop}px)`;lab.append(g);lab.classList.add('arm');g.offsetWidth;
  g.style.transition='transform 760ms cubic-bezier(.5,0,.2,1)';g.style.transform=`translate(${e.s[0]-50}px,${e.s[1]-24}px) rotate(-3deg)`;$(`.sl[data-i="${L2.E.indexOf(e)}"]`)?.classList.add('hot');
  beats.journey.push(setTimeout(()=>{g.remove();lab.classList.remove('arm');addBlock(t,e.p,e.k,true);then()},790))}
const show=['personal','trigger','shapes'];
const PLAY={
 hello:{pre(){},play(){if(sent)return;filling=true;box.value=RAW;cue('hello',[[1500,()=>{if(filling)box.value=`Good ${PART}, {{ place }}. Want to see what I build?`}],[2200,()=>{if(filling){filling=false;box.value=HELLO}}]])},end(){if(filling){filling=false;box.value=HELLO}send()}},
 personal:{pre(){all('#three .b','wait',true);lit(-1)},play(){cue('personal',[0,1,2].map(i=>[200+i*1300,()=>{lit(i);one('#three .b',i)}]))},end(){all('#three .b','wait',false);lit(2)}},
 trigger:{pre(){price(false);paid(false);$('#tmsg').classList.add('wait');$('#pay').style.visibility='hidden';all('.row2','wait',true)},
  play(){cue('trigger',[[500,()=>price(true)],[1300,()=>{$('#tmsg').classList.remove('wait')}],[2100,()=>$('#pay').style.visibility=''],[3200,()=>paid(true)],[4000,()=>one('.row2',0)],[4600,()=>one('.row2',1)]])},
  end(){price(true);paid(true);$('#pay').style.visibility='';$('#tmsg').classList.remove('wait');all('.row2','wait',false)}},
 shapes:{pre(){all('.sh','wait',true)},play(){cue('shapes',[0,1,2,3].map(i=>[250+i*380,()=>one('.sh',i)]))},end(){all('.sh','wait',false)}},
 journey:{pre(){kept2[ind]=null;journeyWords();plant(JR[ind].start());score(null);drawTree();jv.textContent=ind==='shop'?'It asks who opened. Then what?':'Everyone gets both messages. Is that fine?'},
  play(){const[t,k]=JR[ind].fix;cue('journey',[[500,()=>run(true)],[ind==='shop'?4400:4300,()=>carry(t,k,()=>beats.journey.push(setTimeout(()=>run(true),450)))]])},
  end(){$$('.ghost').forEach(g=>g.remove());lab.classList.remove('arm');if(armed)arm(armed);rest()}},
 shop:{pre(){board(true)},play(){grow();cue('shop',[[1300,()=>spot(1)],[3700,()=>spot(2)],[6100,()=>spot(3)],[8500,()=>spot(0)]])},end(){board()}},
 bank:{pre(){board(true)},play(){grow();cue('bank',[[1300,()=>spot(1)],[3700,()=>spot(2)],[6100,()=>spot(3)],[8500,()=>spot(0)]])},end(){board()}},
 system:{pre(){sw.on=[1,1,1,1];sw.draw();st2('Written by one person.');known(false);stamp(false);parts(0);chip(-1)},
  play(){sw.play();cue('system',[[900,()=>st2('Approved by another. Sending.')],[1500,()=>chip(0)],[2100,()=>known(true)],[2700,()=>chip(1)],[3100,()=>stamp(true)],[3900,()=>{chip(2);parts(1)}],[5100,()=>chip(3)],[6300,()=>chip(4)],[7500,()=>chip(-1)],[14000,()=>sw.stop()]])},
  end(){sw.stop();st2(mood.launch?'WhatsApp went down. Nobody noticed.':'Approved by another. Sending.');known(true);stamp(true);parts(1);chip(-1)}},
 plugins:{pre(){wall.el.classList.add('high')},play(){cue('plugins',[[60,()=>wall.el.classList.remove('high')]])},end(){wall.el.classList.remove('high')}},
 launch:{pre(){skyClear();role='maker';phase='draft';bits=[];sentN=0;routes(true);ROADS.forEach(x=>x.got=0);meters();roleUI();word('One person wrote this campaign, and tries to launch it.')},
  play(){const lan=i=>$$('#lan button')[i];cue('launch',[[1500,()=>$('#go').click()],[3500,()=>$('[data-r=checker]').click()],[4700,()=>$('#go').click()],[6900,()=>lan(0).click()],[9600,()=>{if(!ROADS[0].on)lan(0).click()}]])},
  end(){cancelAnimationFrame(skyRaf);skyRaf=0;role='checker';routes(true);fell='WhatsApp';ROADS.forEach((x,i)=>x.got=[.21,.35,.31,.13][i]);allSent();sw.on=[0,1,1,1];sw.draw();st2('WhatsApp went down. Nobody noticed.')}},
 reply:{pre(){$('#say4').innerHTML='';facts()},play(){typeReply()},end(){reply()}}};
const mood={};

/* ---------- the camera ---------- */
const stage=$('#stage'),trip=$('#trip'),C=[0,1,2,3,4].map(i=>$('#c'+i)),SLOT=[null,...[0,1,2,3].map(i=>$('#s'+i))];
const DESK=[[320,600,600],[900,600,690],[900,600,690],[920,620,700],[760,590,650]],LOW=[388,404,424,430,396];
const B=[['hello',0,.4],['personal',0,.9],['trigger',0,1],['shapes',0,.9],['journey',1,1.4],['shop',2,1],['bank',2,1],['system',3,.8],['plugins',3,1.3],['launch',3,1.5],['reply',4,.5]].map(([id,lv,hold])=>({id,lv,hold}));
{let p=0;B.forEach((b,i)=>{b.a=p;b.z=p+=b.hold;if(B[i+1]&&B[i+1].lv!==b.lv)p+=1})}
const SCENE=['One message','One journey','One business','The whole system','The reply'],LINE=['It starts with one message','One journey, for the people who didn’t answer','One business, on one screen','The whole system. Director of Products, 2026 to now','The reply'];
const BG=['#ff5b1f','#b3161d','','#15131f','#ff5b1f'],BANK='#0b3a5c',SHOP='#0b5342';
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
const OVER={plugins:$('#c6'),launch:$('#c5')},over=(k,v)=>Object.values(OVER).forEach(o=>o.style.setProperty(k,v));
let home=[],link=[],H=1,now=-1,q=0,tint=0,tintTo=0,brief=false;
const shapes=()=>{const m=root.classList.contains('m');$$('.sh').forEach((x,i)=>{const pw=m?165:143;x.style.left=(i%2)*(pw)+'px';if(m){x.style.top=i>1?'50%':'0';x.style.height='calc(50% - 6px)'}else{x.style.top=i>1?'204px':'0';x.style.height=''}});};
function place(){
  /* three layouts: side by side on computers, words above the scene on phones held upright, and beside it in short windows */
  const vw=root.clientWidth||innerWidth,m=vw<861||innerHeight<560,s=m&&vw>=560&&innerHeight<vw;root.classList.toggle('m',m);root.classList.toggle('s',s);if(brief)return;
  const W=stage.clientWidth;H=stage.clientHeight;const tight=m&&!s&&H<660;root.classList.toggle('tight',tight);trip.style.height=(B[B.length-1].z+1)*H+'px';
  if(!m||s)$$('.words').forEach(e=>e.style.top='');
  const pad=m&&!s?20:Math.max(W*.045,20);let size=[];
  if(m){C.forEach((c,i)=>{let x0=0,top=8,aw=W-24,av=H-16;
      if(s){x0=pad+W*.4+16;aw=W-x0-14}
      else{const w=Math.max(...B.filter(b=>b.lv===i).map(b=>$(`[data-w=${b.id}]`).offsetHeight));top=10+w+(tight?8:12)+(i>0&&i<4?tight?50:58:0);av=H-top-(tight?42:62)}
      const f=Math.min(aw/350,1.3),h=clamp(av/f,LOW[i],i?540:470),k=Math.max(.1,Math.min(f,av/h));
      if(!s)B.filter(b=>b.lv===i).forEach(b=>{const e=$(`[data-w=${b.id}]`);e.style.top=10+Math.max(0,(top-10-(i>0&&i<4?tight?50:58:0)-12-e.offsetHeight)/2)+'px'});
      size.push([350,h]);home[i]={s:k,x:s?x0+(aw-350*k)/2:(W-350*k)/2,y:top+Math.max(0,(av-h*k)/2)};c.style.setProperty('--h',h+'px');if(i===3)over('--h',h+'px')})}
  else C.forEach((c,i)=>{const w=i?Math.min(W*.28,430):Math.min(W*.52,800),x0=pad+w+W*.035,aw=W-pad-x0,ah=H-16-72,[dw,lo,hi]=DESK[i],fit=Math.min(aw/dw,1.3),dh=clamp(ah/fit,lo,hi),k=Math.min(fit,ah/dh);
      size.push([dw,dh]);home[i]={s:k,x:x0+(aw-dw*k)/2,y:16+(ah-dh*k)/2};c.style.setProperty('--h',dh+'px');if(i===3)over('--h',dh+'px')});
  {const n=$('#mine4');C[4].style.setProperty('--mt',Math.max(m?66:84,n.offsetTop+n.offsetHeight+(m?8:12))+'px')}
  for(let i=1;i<5;i++){const s=SLOT[i],a=size[i-1],h=s.offsetWidth*a[1]/a[0];s.style.height=h+'px';C[i].style.setProperty('--sh',h+'px');if(i===3)over('--sh',h+'px')}
  for(let i=1;i<5;i++){let x=0,y=0,n=SLOT[i];const w=n.offsetWidth;while(n&&n!==C[i]){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;if(n){x+=n.clientLeft||0;y+=n.clientTop||0}}
    const A=home[i-1],Z=home[i],k=w*Z.s/(size[i-1][0]*A.s),ox=Z.x+x*Z.s-k*A.x,oy=Z.y+y*Z.s-k*A.y;link[i-1]={k,ox,oy}}
  shapes();
  if(tree)drawTree(0,true);sw.draw();wall.set();if(phase==='done')skyStill();frame()}
/* q is where the camera stands: 0 is one phone, 4 is the reply. Whole numbers are scenes, the rest is the pull-back */
function camera(){
  const n=Math.min(Math.floor(q),3),t0=q-n,t=t0*t0*(3-2*t0),M=[];
  const L=link[n],u=Math.pow(L.k,t-1),fx=L.ox/(1-L.k),fy=L.oy/(1-L.k);
  M[n+1]={s:u,x:fx*(1-u),y:fy*(1-u)};
  for(let i=n;i>=0;i--){const P=M[i+1],K=link[i];M[i]={s:P.s*K.k,x:P.x+P.s*K.ox,y:P.y+P.s*K.oy}}
  C.forEach((c,i)=>{const m=M[i],on=m&&(i<=n||t>.02)&&m.s*home[i].s>.012;c.classList.toggle('in',!!on);if(!on)return;
    c.style.transform=`translate(${(m.x+m.s*home[i].x).toFixed(2)}px,${(m.y+m.s*home[i].y).toFixed(2)}px) scale(${(m.s*home[i].s).toFixed(5)})`;c.style.opacity=i>n?clamp((t-.06)/.3,0,1).toFixed(3):1});
}
const tone=i=>i===2?mix(rgb(SHOP),rgb(BANK),tint):rgb(BG[i]);
let hue='';
function paint(){const n=Math.min(Math.floor(q),3),t=q-n,c=brief?rgb(BG[0]):mix(tone(n),tone(n+1),t),lv=Math.round(q),k='rgb('+c+')'+lv;if(k===hue)return;hue=k;root.style.setProperty('--bg','rgb('+c+')');root.style.setProperty('--fg',brief||lv===0||lv===4?'#17120f':'#fff')}
function frame(){
  if(brief||!home.length)return;
  seat=[(scrollY-trip.offsetTop)/H,scrollY-trip.offsetTop-trip.offsetHeight];
  const p=clamp((scrollY-trip.offsetTop)/H,0,B[B.length-1].z+.001);let i=B.findIndex(b=>p<b.z),t=0,to=-1;if(i<0)i=B.length-1;
  if(p<B[i].a){to=i;i--;t=clamp(p-B[i].z,0,1)}
  if(calm.matches&&to>=0){if(t>=.5)i=to;to=-1;t=0}
  q=B[i].lv+t;camera();paint();
  const at=to>=0?(t<.14?i:t>.86?to:-1):i,near=to>=0&&t>=.5?to:i;
  if(!calm.matches&&to>=0&&t>.02&&!mood[B[to].id]){PLAY[B[to].id].pre();mood[B[to].id]='pre'}
  if(at!==now)go(at);
  /* words never fade with the scroll: they are there, or they aren't */
  const wk=to>=0?(t<.22?i:t>.72?to:-1):i,key=wk<0?'':B[wk].lv===2?ind:B[wk].id;
  $$('.words').forEach(w=>w.classList.toggle('on',w.dataset.w===key));
  const s=B[near].id,scr=TOP[s]?s:'shapes';if(phone!==scr){phone=scr;$$('.scr').forEach(x=>x.classList.toggle('on',x.dataset.s===scr));[$('#f0').textContent,$('#b0').innerHTML,$('#b1').textContent]=TOP[scr];$('#f0').toggleAttribute('data-pic',scr==='hello');face()}
  const lv=Math.round(q),fl=q>=.85&&q<=3.15&&(q%1<.15||q%1>.85);$('#flip').classList.toggle('on',fl);
  if(fl){const h=home[lv],m=root.classList.contains('m');const sd=root.classList.contains('s');$('#flip').style.left=m&&!sd?h.x+'px':'var(--pad)';$('#flip').style.top=(sd?10:m?h.y-(root.classList.contains('tight')?48:56):Math.max(16,home[1].y))+'px'}
  const top=at>=0?OVER[B[at].id]:null,big=!!top;if(big)$('#flip').classList.remove('on');stage.classList.toggle('deep',big);Object.values(OVER).forEach(o=>{o.classList.toggle('open',o===top);o.inert=o!==top;o.style.transform=C[3].style.transform;o.classList.toggle('in',C[3].classList.contains('in'))});wall.run(top===OVER.plugins);
  C.forEach((c,n)=>{const live=at>=0&&B[at].lv===n&&!(n===3&&big);c.inert=!live;c.style.pointerEvents=live?'auto':'none'});
  if(near!==shown){shown=near;$('#line').textContent=LINE[B[near].lv];$$('#bar button').forEach((b,n)=>{b.toggleAttribute('aria-current',n===B[near].lv);if(n===B[near].lv)b.setAttribute('aria-current','step');b.classList.toggle('was',n<B[near].lv)})}
  const gone=scrollY>trip.offsetTop+trip.offsetHeight-H*.75;$('#bar').classList.toggle('off',gone);$('#line').style.opacity=gone?0:1}
let phone='',shown=-1,seat=[0,-1],was0='';
function refit(){const k=root.clientWidth+'x'+stage.clientHeight;if(k===was0)return;const[p,past]=seat,end=B[B.length-1].z;gliding++;place();was0=root.clientWidth+'x'+stage.clientHeight;if(brief)return;if(p>0){scrollTo(0,p<=end+.2?trip.offsetTop+p*H:trip.offsetTop+trip.offsetHeight+past);frame()}}
function leave(i){const id=B[i].id;hush(id);if(mood[id]!=='done'){PLAY[id].end();mood[id]='done'}}
function go(i){const was=now;now=i;
  if(was>=0)leave(was);if(i<0)return;const id=B[i].id;
  for(let k=0;k<i;k++)if(mood[B[k].id]!=='done')leave(k);
  if(id==='shop'||id==='bank'){if(!own)setInd(id);else if(mood[id]==='pre')board()}
  if(calm.matches){PLAY[id].end();if(id==='reply'){reply()}return}
  if(id==='reply'){PLAY.reply.play();mood.reply='play';return}
  if(mood[id]==='done')return;if(mood[id]!=='pre')PLAY[id].pre();
  if((id==='shop'||id==='bank')&&own&&id!==ind){board();mood[id]='done';return}
  mood[id]='play';PLAY[id].play()}

/* ---------- one Shop or Bank switch ---------- */
function setInd(w){if(ind===w)return;ind=w;$$('#flip button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i===w));forms(w==='bank');shapes();if(mood.journey)mine();rest();
  board();tintTo=w==='bank'?1:0;if(calm.matches){tint=tintTo;paint();return}
  const f=()=>{tint+=Math.sign(tintTo-tint)*.07;if(Math.abs(tintTo-tint)<.07)tint=tintTo;paint();if(tint!==tintTo)requestAnimationFrame(f)};requestAnimationFrame(f)}
$$('#flip button').forEach(b=>b.onclick=()=>{own=true;hush('shop');hush('bank');const was=ind;setInd(b.dataset.i);if(was!==ind&&now>=0&&B[now].id==='journey'&&!calm.matches&&!kept2[ind]){PLAY.journey.pre();mood.journey='play';PLAY.journey.play()}frame();$('#live').textContent=b.textContent+' shown.'});

/* ---------- blocks: drag them, tap then tap, or use the keys ---------- */
$$('.k').forEach(b=>{let from=null,g=null,hot=null,used=false;const t=b.dataset.k,pt=e=>{const r=lab.getBoundingClientRect(),s=home[1].s;return[(e.clientX-r.left)/s,(e.clientY-r.top)/s]};
  const clear=()=>{g?.remove();hot?.classList.remove('hot');lab.classList.remove('arm');from=g=hot=null};
  b.onpointerdown=e=>{if(e.button)return;from=[e.clientX,e.clientY];b.setPointerCapture?.(e.pointerId)};
  b.onpointermove=e=>{if(!from)return;if(!g){if(Math.hypot(e.clientX-from[0],e.clientY-from[1])<7)return;mine();if(armed)arm(armed);g=el('div','ghost'+(t==='ask'?' lightk':''),KIND[t][0]);g.style.setProperty('--k',KIND[t][1]);lab.append(g);lab.classList.add('arm')}
    const[x,y]=pt(e);g.style.transform=`translate(${x-50}px,${y-26}px) rotate(-3deg)`;let n=null,d=90;L2.E.forEach((q,i)=>{const h=Math.hypot(q.s[0]-x,q.s[1]-y);if(h<d){d=h;n=$(`.sl[data-i="${i}"]`)}});if(n!==hot){hot?.classList.remove('hot');n?.classList.add('hot');hot=n}};
  b.onpointerup=()=>{const q=g&&hot?L2.E[hot.dataset.i]:null;used=!!g;clear();if(q)addBlock(t,q.p,q.k)};
  b.onpointercancel=clear;
  b.onclick=()=>{if(used){used=false;return}mine();arm(t)}});
$('#run').onclick=()=>{mine();run()};
$('#again1').onclick=()=>{mine();if(calm.matches)return PLAY.journey.end();PLAY.journey.pre();mood.journey='play';PLAY.journey.play()};

/* demos that play by themselves stay quiet for screen readers until the visitor uses one */
stage.addEventListener('click',e=>{if(e.isTrusted)$$('[aria-live]',e.target.closest('.lvl')||undefined).forEach(n=>n.setAttribute('aria-live','polite'))},true);

/* ---------- moving around ---------- */
let gliding=0;
function glide(pos,then){const y0=scrollY,y1=trip.offsetTop+pos*H,d=Math.max(500,Math.min(2100,Math.abs(q-levelAt(pos))*700+300)),run=++gliding;if(calm.matches){scrollTo(0,y1);frame();then?.();return}
  const t0=performance.now(),f=n=>{if(run!==gliding)return;const t=clamp((n-t0)/d,0,1),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;scrollTo(0,y0+(y1-y0)*e);if(t<1)requestAnimationFrame(f);else then?.()};requestAnimationFrame(f)}
const levelAt=p=>(B.find(b=>p<=b.z)||B[B.length-1]).lv;
['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>gliding++,{passive:true}));
$('#bar ol').innerHTML=SCENE.map(s=>`<li><button type="button"><i></i>${s}</button></li>`).join('');
$$('#bar button').forEach((b,n)=>b.onclick=()=>{const x=B.find(z=>z.lv===n);glide(n?x.a+.12:0,()=>$('#live').textContent='Now at: '+SCENE[n]+'.')});
$('#onward').onclick=()=>{const b=B[now+1];if(!b){$('#about h2').focus();return}glide(b.a+Math.min(.12,b.hold/2),()=>$('.words.on h2')?.focus({preventScroll:true}))};
$('#form').onsubmit=e=>{e.preventDefault();hush('hello');send();$('#live').textContent='Sent.';const t=calm.matches?0:650;setTimeout(()=>glide(B[1].a+.1,()=>$('[data-w=personal] h2').focus({preventScroll:true})),t)};
box.onfocus=()=>{if(filling){filling=false;hush('hello');box.value=HELLO}};box.oninput=()=>{filling=false;spread()};
box.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#form').requestSubmit?.()}};
$('#again').onclick=()=>glide(0,()=>box.focus({preventScroll:true}));

/* ---------- one minute, or the full story ---------- */
$('#five').innerHTML=[['Messages that know who they’re for','Liquid tags, merchandising triggers and one editor for every channel.',7],['Journeys that wait for an answer','A path optimiser, automatic retries and a new drag-and-drop editor.',1],['A whole shop inside the conversation','Checkout in the chat, cart recovery and a live catalogue.',2],['Messages a bank can stand behind','Codes, reminders, approvals and audit trails.',3],['One platform for every channel','One API, one set of approvals, and a route that switches by itself.',0],['A verified name on every message','The Truecaller platform I built with AI coding agents, now in beta.',4],['Plugins for the tools teams already use','25+ channel integrations across platforms.',5],['AI in the daily work of every team','Agents draft. People decide.',6]].map(([b,s,i])=>`<li><button type="button" data-open="${i}"><b>${b}</b><span>${s}</span>${ico('send',26)}</button></li>`).join('');
let kept=0;
function mode(m){const was=brief;brief=m==='brief';if(brief===was)return;if(brief){kept=scrollY;if(now>=0)leave(now);now=-1}
  $('#brief').hidden=!brief;trip.hidden=brief;$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));$('#bar').classList.toggle('off',brief);
  $('#line').textContent=brief?'The short version':'';hue='';paint();shown=-1;if(brief){scrollTo(0,0);$('#brief h1').focus({preventScroll:true})}else{place();scrollTo(0,kept);frame()}}
$$('#mode button').forEach(b=>b.onclick=()=>mode(b.dataset.m));

/* ---------- photo: one file fills every spot that speaks for Udayan ---------- */
const PHOTO='/me.jpg';
function face(){$$('.face').forEach(n=>{const on=n.hasAttribute('data-pic');n.style.backgroundImage=on?`url("${PHOTO}")`:'';if(on)n.textContent=''})}
/* the pudding plays once when it comes into view, and again on a press */
const pud=$('#pud');if(pud){const v=$('video',pud),go=()=>{v.currentTime=0;v.play()?.catch?.(()=>{})};pud.onclick=go;
  if(!calm.matches)new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){o.disconnect();go()}}),{threshold:.6}).observe(pud)}

/* ---------- stories slide over the page ---------- */
const dlg=$('#dlg');
const ba=(b,a)=>`<div class="demo"><div class="ba"><div class="bf">${b}</div><div class="af" aria-hidden="true">${a}</div></div><input type="range" min="0" max="100" value="50" aria-label="Move the line between before and after"><div class="cap"><span>Before</span><span>After</span></div></div>`;
const DEMO=[
 ()=>`<div class="demo"><canvas aria-hidden="true"></canvas><div class="sw4">${Swarm.R.map(([n],i)=>`<button type="button" role="switch" aria-checked="true" data-r="${i}" style="--k:${['#1f7d49','#b3233f','#4c47c4','#0a6a9d'][i]}">${n}</button>`).join('')}</div><p>Switch a route off. Its messages leave by the next one.</p></div>`,
 ()=>`<div class="demo"><div class="ab"><div>Version A<span><i style="width:50%"></i></span><b>50%</b></div><div>Version B<span><i style="width:50%"></i></span><b>50%</b></div></div><p>Two versions start level. People’s choices move most of them to the one that works.</p></div>`,
 ()=>`<div class="demo">${DAYS.shop.map(mo).join('')}</div>`,()=>`<div class="demo">${DAYS.bank.map(mo).join('')}</div>`,
 ()=>ba('<b>+91 ••••• ••214</b>Unknown number<br>Your order is out for delivery.','<b>Lamp &amp; Co.</b>Verified business<br>Your order is out for delivery.'),
 ()=>`<div class="demo"><div class="sw4">${PLUG.map((p,i)=>`<button type="button" class="lgb" aria-pressed="${!i}" aria-label="${p.full}">${logo(p)}${p.cap?`<small>${p.cap}</small>`:''}</button>`).join('')}</div><div class="flow3"><div><b data-tool>CleverTap</b>The campaign starts here</div><div><b>The plugin</b>Matches the fields and sends on <span data-ch>${orList(W3)}</span></div><div><b>Their phone</b>The result goes back to <span data-tool>CleverTap</span></div></div></div>`,
 ()=>`<div class="demo"><div class="flow3"><div><b>Sending your first message</b>Search this page, or ask your AI assistant. It reads the same docs you do.</div></div><div class="sw4"><button type="button" class="ap" aria-pressed="false">Approve it</button></div><p aria-live="polite" data-ap>Drafted by an agent, from the release note. It waits for you.</p></div>`,
 ()=>ba('<b>Hi Asha!</b>Big sale today. Up to 50% off everything.','<b>Hi Asha, it dropped.</b>The green lamp you saved is ₹1,499, down from ₹1,999.'),
 ()=>`<div class="demo"><div class="kit6 r1" style="position:static"><span class="q3">Campaign name</span><span class="q1">Launch</span><span class="q2">Preview</span></div><div class="sw4"><button type="button" aria-pressed="false" data-rad="0">Square</button><button type="button" aria-pressed="true" data-rad="1">Rounded</button></div><p>Change the rule once, and every part follows.</p></div>`];
const mo=([t,h,m,p])=>`<div class="mo"><time>${t}</time><div><b>${h}</b>${p}</div><div class="mini">${m}</div></div>`;
const ORDER=[7,1,2,3,0,5,4,6,8];let opener=null,sw2=null;
function open(k){const s=STORIES[k],n=ORDER[(ORDER.indexOf(k)+1)%ORDER.length];
  dlg.innerHTML=`<div class="sheet" style="--c:${s.c}"><div class="facts"><button type="button" class="x">${ico('x',22)}Back to the page</button><h2 id="dt" tabindex="-1">${s.t}</h2><p>${s.lead}</p>${s.call?`<div class="call"><b>The call I made</b>${s.call}</div>`:''}</div>
   <div class="shows">${DEMO[k]()}${s.parts.map(([h,x])=>`<div><h3>${h}</h3>${Array.isArray(x)?`<ul>${x.map(y=>`<li>${y}</li>`).join('')}</ul>`:`<p>${x}</p>`}</div>`).join('')}<div class="res"><b>${s.now[0]}</b>${s.now[1]}</div><button type="button" class="nx" data-open="${n}"><span><small>Next story</small>${STORIES[n].t}</span>${ico('send',24)}</button><button type="button" class="x2">Back to the page</button></div></div>`;
  $('.x',dlg).onclick=close;sw2?.stop();sw2=null;
  const r=$('input[type=range]',dlg);if(r)r.oninput=()=>$('.ba',dlg).style.setProperty('--x',r.value+'%');
  const cv=$('canvas',dlg);if(cv){sw2=new Swarm(cv);setTimeout(()=>{sw2?.draw();sw2?.play()},60);const mineS=sw2;setTimeout(()=>mineS.stop(),16000);$$('[data-r]',dlg).forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-checked')==='true';if(v&&sw2.on.filter(Boolean).length<2)return;b.setAttribute('aria-checked',!v);sw2.on[b.dataset.r]=v?0:1;if(calm.matches)return sw2.draw();const it=sw2;it.stop();it.play();setTimeout(()=>it.stop(),16000)})}
  if(k===1){const lean=a=>$$('.ab div',dlg).forEach((d,i)=>{const v=i?100-a:a;$('i',d).style.width=v+'%';$('b',d).textContent=v+'%'});calm.matches?lean(18):setTimeout(()=>lean(18),700)}
  if(k===5)$$('.sw4 button',dlg).forEach((b,i)=>b.onclick=()=>{$$('.sw4 button',dlg).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-tool]',dlg).forEach(x=>x.textContent=PLUG[i].full);$('[data-ch]',dlg).textContent=orList(PLUG[i].c)});
  const ap=$('.ap',dlg);if(ap)ap.onclick=()=>{const v=ap.getAttribute('aria-pressed')!=='true';ap.setAttribute('aria-pressed',v);ap.textContent=v?'Take it back':'Approve it';$('[data-ap]',dlg).textContent=v?'Live. Drafted by an agent, approved by you.':'Drafted by an agent, from the release note. It waits for you.'};
  $$('[data-rad]',dlg).forEach(b=>b.onclick=()=>{$('.kit6',dlg).className='kit6 r'+b.dataset.rad;$$('[data-rad]',dlg).forEach(x=>x.setAttribute('aria-pressed',x===b))});
  if(!dlg.open){dlg.showModal();try{history.pushState({panel:1},'')}catch{}}$('.sheet',dlg).scrollTop=0;$('#dt').focus({preventScroll:true})}
function close(back){if(back!==true&&history.state?.panel)try{history.back()}catch{}
  sw2?.stop();sw2=null;if(calm.matches)return dlg.close();dlg.classList.add('bye');setTimeout(()=>{dlg.classList.remove('bye');dlg.close()},165)}
addEventListener('popstate',()=>{if(!dlg.open&&history.state?.panel)try{history.replaceState(null,'')}catch{}
  if(dlg.open&&!dlg.classList.contains('bye'))close(true)});
dlg.oncancel=e=>{e.preventDefault();close()};dlg.onclick=e=>{if(e.target===dlg)close()};dlg.onclose=()=>opener?.focus({preventScroll:true});
document.addEventListener('click',e=>{if(e.target.closest?.('.x2'))return close();const b=e.target.closest?.('[data-open]');if(!b)return;if(!dlg.open)opener=b;const k=b.dataset.open;open(k==='ind'?(ind==='bank'?3:2):+k)});

/* ---------- start ---------- */
if(history.state?.panel)try{history.replaceState(null,'')}catch{}
/* an arrow never lands alone on a new line */
$$('.words .more').forEach(b=>{const t=b.firstChild,w=t.data.trimEnd().split(' '),s=el('span','',w.pop()+' ');s.style.whiteSpace='nowrap';t.data=w.join(' ')+' ';s.append($('svg',b));b.append(s)});
setInterval(()=>{const t=Date.now(),id=now>=0?B[now].id:'';if(!document.hidden&&NAMES[id])stay[id]=(stay[id]||0)+Math.min(1500,t-lastTick);lastTick=t},500);
let due=0,up=false,low=0;addEventListener('scroll',()=>{const y=scrollY,far=innerHeight*.8;if(!up){peak=Math.max(peak,y);if(peak-y>far){turns++;up=true;low=y}}else{low=Math.min(low,y);if(y-low>far){up=false;peak=y}}if(!due){due=1;requestAnimationFrame(()=>{due=0;frame()})}},{passive:true});
spread();$('#mine0').classList.add('wait');rest();board();price(true);paid(true);lit(2);known(true);stamp(true);PLAY.launch.end();reply();face();
place();was0=root.clientWidth+'x'+stage.clientHeight;addEventListener('resize',refit);document.fonts?.ready.then(place);calm.addEventListener?.('change',()=>frame());
}
