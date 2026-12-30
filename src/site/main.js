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
 {on:'One platform at OneXtel',c:'#232323',t:'Five products that should have been one',s:'Journeys, analytics, approvals and every route in one place.',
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
 {on:'E-commerce',c:'#0b5342',t:'A whole shop inside the conversation',s:'From an anonymous visit to a repeat order.',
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
 {on:'Truecaller at OneXtel',c:'#0f55d6',t:'Nobody answers an unknown number',s:'First code to beta in about six weeks.',
  lead:'An unknown number gets ignored. A verified name and logo gets read. Brands wanted that, and we had no platform to offer it. So I built one.',
  parts:[['What I built, with AI coding agents',['A separate workspace for each customer, with four user roles','A campaign wizard and templates','An API with signed webhooks, plus reporting','Fallback to RCS, WhatsApp and SMS']],
  ['How AI fits','Agents wrote code under my direction. AI tools can also run the platform through its own connector.']],
  now:['The result','From first code to beta in about six weeks, with selected customers.']},
 {on:'Plugins at OneXtel',c:'#00594f',t:'Nobody wanted one more login',s:'WhatsApp, RCS and SMS where campaigns already live.',
  lead:'A marketing team has already picked its tool. The best thing we can do is show up inside it, so I build plugins.',
  parts:[['What makes it work',['Connectors for campaign tools, shops and CRMs','Delivery results that go back to the tool that sent the message','AI agents that help with code, error mapping and testing']],
  ['Beyond the code','I set up a working group across product, QA, architecture, support, pre-sales and network. We meet every week.'],
  ['My part','I lead the library and build connectors hands-on. A partner team built many of the first ones.']],
  now:['The result','25+ channel integrations across platforms. About 75 customers use them, and they bring in about 15% of the company’s revenue.']},
 {on:'AI across the teams',c:'#6d2a86',t:'The dull work went to agents. The decisions didn’t.',s:'Drafts by agents, decisions by people.',
  call:'AI drafts the docs, and a person signs off every change. The name on them is still ours.',
  lead:'The fastest way to scale a product team is to remove the work nobody should be doing by hand.',
  parts:[['What changed',['Product docs moved from PDF and Word files to a searchable site that AI assistants can read','AI drafts each docs change, and a person approves it','Product managers share one AI skill for writing user stories','Internal tools took over WhatsApp account reporting']],
  ['My part','I started it, built the first tools, and brought product, support, QA and design along.']],
  now:['Where it stands','The docs site is up, with its formal launch still ahead.']},
 {on:'Personalisation',c:'#5136c9',t:'A first name was never the personal part',s:'Liquid tags, merchandising triggers and one editor for every channel.',
  call:'The editor belongs to the content, not to the channel. Nobody should write the same thing four times.',
  lead:'Personal used to mean a first name in the greeting. I wanted the whole message to change with the person, the moment and the channel.',
  parts:[['What I built',['Hyperpersonalised templates with Liquid tags and logic','Merchandising triggers for price drops, restocks and low stock','A unified content editor, now on its second version','Product recommendations inside the message']]],
  now:['Where you can see it','On this page. The message you followed is built the same way.']},
 {on:'Design system',c:'#2e2e2e',t:'One button, learned once',s:'One set of parts for every screen.',
  lead:'When each screen draws its own button, people have to learn the product again on every page. So every screen in the new platform uses the same parts.',
  parts:[['My part','Designers own the design system. I design screens with it as working prototypes, and join the design reviews.']],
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
const LAMP=`<svg viewBox="0 0 240 130" aria-hidden="true"><path fill="#ffc9b0" d="M0 0h240v130H0z"/><path fill="#fff1c9" d="m84 62-46 68h164l-46-68z"/><path fill="#0b5342" d="M96 20h48l22 44H74z"/><path fill="#07392d" d="M126 20h18l22 44h-28z"/><path fill="#17120f" d="M116 64h8v44h-8z"/><ellipse cx="120" cy="110" rx="30" ry="7" fill="#17120f"/></svg>`;
const lamp=(bg,glow,sh,dk)=>LAMP.replace('#ffc9b0',bg).replace('#fff1c9',glow).replace('fill="#0b5342"',`fill="${sh}"`).replace('fill="#07392d"',`fill="${dk}"`);
$('#path').innerHTML=PATH.map(([y,n,d])=>`<li><time>${y}</time><div><b>${n}</b>${d}</div></li>`).join('');

/* ---------- scene 1: one phone, three ideas ---------- */
const box=$('#msg');let filling=false,sent=false;
box.value=HELLO;
const text=()=>filling?HELLO:box.value.replace(/\s+/g,' ').trim()||HELLO;
const spread=()=>$$('[data-msg]').forEach(n=>n.textContent=text());
const send=()=>{filling=false;if(!box.value.trim())box.value=HELLO;spread();sent=true;$('#mine0').classList.remove('wait')};
const TOP={hello:['U','Udayan','Director of Products'],personal:['1','One template','Three people'],trigger:['L','Lamp &amp; Co.','On Asha’s phone'],shapes:['1','One editor','Four channels']};
const WHO=[['Asha, saved a lamp','Hi Asha, the green lamp you saved is now ₹1,499.'],['Kabir, has a loan','Hi Kabir, your EMI of ₹4,200 is due on Friday.'],[`You, on ${SCREEN}`,`Hi there, thanks for spending a ${DAY} ${PART} here.`]];
$('#code').innerHTML=[['Hi <i>{{ first_name }}</i>,'],['<u>{% if saved_item %}</u>',0],['the <i>{{ item }}</i> you saved is now <i>{{ price }}</i>.',0],['<u>{% elsif loan %}</u>',1],['your EMI of <i>{{ amount }}</i> is due on <i>{{ due_day }}</i>.',1],['<u>{% else %}</u>',2],['thanks for spending a <i>{{ weekday }}</i> here.',2]].map(([h,b],i)=>`<div class="${i?'':'cut'}"${b==null?'':` data-b="${b}"`}>${h}</div>`).join('');
$('#three').innerHTML=WHO.map(([n,m],i)=>`<p class="b${i>1?' you':''}"><small>${n}</small>${m}</p>`).join('');
const lit=i=>$$('#code div').forEach(x=>x.classList.toggle('lit',x.dataset.b===String(i)));
$('#trg').innerHTML=`<div class="lamp hit" id="lamp">${LAMP}<div><b>Green reading lamp</b><s>₹1,999</s><strong>₹1,499</strong></div></div><p class="b" id="tmsg">Asha, the green lamp you saved is ₹500 less today.</p><div class="pay ok" id="pay"></div><div class="grow"></div><div class="row2"><b>Paper lamp</b><span>Back in stock, Dev knows</span></div><div class="row2"><b>Brass lamp</b><span>2 left, Meera knows</span></div>`;
const price=on=>{$('#lamp').classList.toggle('hit',on);$('#lamp s').textContent=on?'₹1,999':'';$('#lamp strong').textContent=on?'₹1,499':'₹1,999'};
const paid=on=>{$('#pay').classList.toggle('ok',on);$('#pay').innerHTML=on?ico('ok',18)+'Paid in the chat':'Pay ₹1,499'};
const SAY='Your green lamp is ₹500 less today.';
$('#forms').innerHTML=[['WhatsApp',`${LAMP}${SAY}<br><em>Buy it here</em>`],['RCS',`${lamp('#ff8a5c','#ffe1a8','#5136c9','#38229a')}<b>Lamp &amp; Co.</b><br>${SAY}`],['SMS',`LAMPCO<br>${SAY} Reply YES to keep it.`],['Email',`${lamp('#cfe3ff','#fff','#0b5342','#07392d')}<b>₹500 off the lamp you liked</b><br><em>See it</em>`]].map(([n,h])=>`<div class="sh"><h3>${n}</h3>${h}</div>`).join('');

/* ---------- scene 2: one journey ---------- */
const KIND={sms:['SMS','var(--sms)'],rcs:['RCS','var(--rcs)'],mail:['Email','var(--mail)'],wait:['Wait a day','#625a54']};
const JR={shop:{n:'Rescue a cart',s:'left a cart',base:61,sms:24,rcs:17,mail:9,wait:0},bank:{n:'EMI reminder',s:'pay on Friday',base:54,sms:37,rcs:15,mail:19,wait:2}};
let ind='shop',own=false,gapK='sms';
const gap=$('#gap'),jr=$('#jr'),jv=$('#jv');
for(const k in KIND){const b=el('button','k',KIND[k][0]);b.type='button';b.dataset.k=k;b.style.setProperty('--k',KIND[k][1]);$('#kit').append(b)}
$('#kit').insertAdjacentHTML('beforeend','<button type="button" id="again1">Start over</button>');
function setGap(k){gapK=k;gap.className='n'+(k?' full':'');gap.style.setProperty('--k',k?KIND[k][1]:'');gap.innerHTML=k?`${KIND[k][0]}<small>only if it’s still unread</small>`:'A gap<small>nobody follows up</small>';
  $$('.k').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))}
const verdict=()=>{const j=JR[ind],t=j.base+(gapK?j[gapK]:0);return!gapK?`${100-t} people never saw it. That’s the gap.`:gapK==='wait'?`A day later, ${100-t} people still haven’t seen it.`:gapK==='sms'?`${t} of 100 reached, and nobody got it twice.`:`${t} of 100. Better, but SMS reaches more of them.`};
const flow={cv:$('#flow'),P:null,mode:'',t0:0,
  mid(e,h){const r=n=>n.offsetLeft+n.offsetWidth*h[0],c=n=>n.offsetTop+n.offsetHeight*h[1];return[r(e),c(e)]},
  lay(){const m=root.classList.contains('m'),q=(s,h)=>this.mid($(s),h),n0=m?q('#n0',[.5,1]):q('#n0',[1,.5]),s=m?q('#s0',[.5,0]):q('#s0',[0,.5]),so=q('#s0',[1,.5]),a=q('#n2',[0,.5]),up=q('#n2',[.7,0]),dn=q('#n2',[.7,1]),d=m?q('#n3',[.5,1]):q('#n3',[0,.6]),g=q('#gap',[0,.5]),go=q('#gap',m?[.8,0]:[.7,0]),d2=m?q('#n3',[.8,1]):q('#n3',[.4,1]);
    if(m)so[1]=a[1];this.P=[[n0,s],[so,a],[up,d],[dn,g],[go,d2]].map(([p,r],i)=>{const v=i===0?m:i===4||(i===2&&m),h=(r[0]-p[0])*.5,w=(r[1]-p[1])*.5;return i===3||(i===2&&!m)?[p,[p[0],r[1]],[p[0]+(r[0]-p[0])*.3,r[1]],r]:v?[p,[p[0],p[1]+w],[r[0],r[1]-w],r]:[p,[p[0]+h,p[1]],[r[0]-h,r[1]],r]});
    $('#wires').innerHTML=this.P.map((b,i)=>`<path d="M${b[0]} C${b[1]} ${b[2]} ${b[3]}" fill="none" stroke="${i>2?'#b9aea5':'#17120f'}" stroke-width="2.5"${i>2?' stroke-dasharray="3 7" stroke-linecap="round"':''}/>`).join('');
    const k=2;this.cv.width=900*k;this.cv.height=690*k;this.k=k;this.draw(performance.now())},
  at(i,t){const[a,b,c,d]=this.P[i],u=1-t;return[0,1].map(z=>u*u*u*a[z]+3*u*u*t*b[z]+3*u*t*t*c[z]+t*t*t*d[z])},
  run(mode){this.mode=mode;this.t0=performance.now();if(!this.on){this.on=true;const go=n=>{if(!this.on)return;if(this.draw(n))requestAnimationFrame(go);else this.on=false};requestAnimationFrame(go)}},
  stop(){this.on=false;this.mode='';this.draw(performance.now())},
  /* dots: each one is a person */
  draw(now){const x=this.cv.getContext('2d'),j=JR[ind],T=now-this.t0,miss=100-j.base,add=gapK?j[gapK]:0;let got=0,moving=false;
    x.setTransform(this.k,0,0,this.k,0,0);x.clearRect(0,0,900,690);
    const dot=(p,c)=>{x.fillStyle=c;x.beginPath();x.arc(p[0],p[1],4.6,0,7);x.fill()},g=this.P[3][3],pile=n=>[g[0]-16-(n%5)*10.5,g[1]-22+Math.floor(n/5)*10.5-(miss>45?16:0)];
    for(let i=0;i<100;i++){const ok=(i*37)%100<j.base,n=ok?0:[...Array(i).keys()].filter(z=>(z*37)%100>=j.base).length;
      if(this.mode==='all'){let t=T-i*20;if(t<0){moving=true;continue}
        if(t<520){dot(this.at(0,t/520),'#17120f');moving=true}else if((t-=520)<420){dot(this.at(1,t/420),'#17120f');moving=true}
        else if((t-=420)<620){dot(this.at(ok?2:3,t/620),ok?'#1f9d57':'#c8102e');moving=true}else if(ok)got++;else dot(pile(n),'#c8102e')}
      else if(ok)got++;
      else if(this.mode==='gap'){const t=T-n*34;if(n>=add)dot(pile(n),'#b9aea5');else if(t<0){dot(pile(n),'#c8102e');moving=true}else if(t<760){dot(this.at(4,t/760),'#1f9d57');moving=true}else got++}
      else if(n<add)got++;else dot(pile(n),gapK?'#b9aea5':'#c8102e')}
    jr.textContent=got;return moving}};
const journeyWords=()=>{const j=JR[ind];$('#jn').textContent=j.n;$('#n0s').textContent=j.s};
function fill(k){setGap(k);if(calm.matches){flow.stop()}else flow.run('gap');jv.textContent=verdict()}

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
  play(){if(this.go||calm.matches)return;this.go=true;let t=performance.now();const f=n=>{if(!this.go||!this.cv.isConnected)return;this.draw(Math.min(.05,(n-t)/1000));t=n;requestAnimationFrame(f)};requestAnimationFrame(f)}
  stop(){this.go=false;this.draw()}}
const sw=new Swarm($('#t2 canvas'));
const st2=t=>$('#st2').textContent=t;
const chip=i=>$$('#chips span').forEach((x,n)=>x.classList.toggle('lit',n===i));
const known=v=>{$('#who').classList.toggle('known',v);$('#who .face').textContent=v?'':'?';$('#who .face').toggleAttribute('data-pic',v);$('#who .face').style.backgroundImage=v?'url("/me.jpg")':'';$('#who b').textContent=v?'Udayan':'+91 ••••• ••214';$('#who small').textContent=v?'Verified name':'Unknown number'};
const stamp=v=>{$('#stamp').classList.toggle('ok',v);$('#stamp b').textContent=v?'Approved by a person':'Drafted by an agent'};
const parts=r=>$('#kit6').className='kit6 r'+r;

/* ---------- scene 5: the reply, written from this visit ---------- */
const born=Date.now(),stay={};let lastTick=born,turns=0,peak=0;
const NAMES={personal:'the Liquid tags',trigger:'the lamp',shapes:'the content editor',journey:'the journey',shop:'the shop',bank:'the bank',system:'the whole system'};
const HOOK={personal:'So you like a message that knows who it’s for. This is one of those.',trigger:'So you like a message with a good reason to exist.',shapes:'So you’ve probably rewritten the same thing four times, too.',journey:'So you think about the people who don’t answer. That’s where I’d start, too.',shop:'So you care about what happens after the tap.',bank:'So you know that trust is a feature, too.',system:'So you wonder what happens at a hundred thousand. So do I.'};
const fav=()=>Object.entries(stay).sort((a,b)=>b[1]-a[1])[0]||['',0];
const spent=()=>{const x=Math.round((Date.now()-born)/1000);return x<50?`${Math.max(5,Math.round(x/5)*5)} seconds`:x<90?'a minute':`${Math.round(x/60)} minutes`};
function reply(){const[f,ms]=fav(),slow=ms>5000;
  $('#say4').innerHTML='';[`Good ${PART}, ${PLACE}. You’ve been here ${spent()}${slow?`, and you stayed longest with ${NAMES[f]}.`:', and you move fast.'}`,slow?HOOK[f]:'So here’s the short version. I build the first one, then what it takes to scale it.','That’s hyperpersonalisation. I build it for a living. Shall we talk?'].forEach(t=>$('#say4').append(el('p','b',t)));
  $('#tags dl').innerHTML=[['place',PLACE],['time_here',spent()],['longest_stop',slow?NAMES[f]:'none yet'],['time_of_day',PART],['screen',SCREEN],['turned_back',turns===1?'once':turns?turns+' times':'never']].map(([k,v])=>`<div><dt>{{ ${k} }}</dt><dd>${v}</dd></div>`).join('')}

/* ---------- each demo plays once, then hands over. Its resting state is the finished one ---------- */
const beats={},cue=(id,list)=>{hush(id);beats[id]=list.map(([ms,f])=>setTimeout(f,ms))},hush=id=>{(beats[id]||[]).forEach(clearTimeout);beats[id]=[]};
const all=(s,c,v)=>$$(s).forEach(x=>x.classList.toggle(c,v)),one=(s,i)=>$$(s)[i].classList.remove('wait');
function carry(k){const lv=$('#c1'),a=$(`.k[data-k=${k}]`),g=el('div','ghost',KIND[k][0]),ax=a.offsetLeft+$('#kit').offsetLeft,ay=a.offsetTop+$('#kit').offsetTop;g.style.setProperty('--k',KIND[k][1]);g.style.transform=`translate(${ax}px,${ay}px)`;lv.append(g);
  const go=()=>{g.style.transition='transform 720ms cubic-bezier(.5,0,.2,1)';g.style.transform=`translate(${gap.offsetLeft+8}px,${gap.offsetTop+6}px) rotate(-3deg)`;gap.classList.add('over')};g.offsetWidth;go();
  beats.journey.push(setTimeout(()=>{g.remove();fill(k)},740))}
const show=['personal','trigger','shapes'];
const PLAY={
 hello:{pre(){},play(){if(sent)return;filling=true;box.value=RAW;cue('hello',[[1500,()=>{if(filling)box.value=`Good ${PART}, {{ place }}. Want to see what I build?`}],[2200,()=>{if(filling){filling=false;box.value=HELLO}}]])},end(){if(filling){filling=false;box.value=HELLO}send()}},
 personal:{pre(){all('#three .b','wait',true);lit(-1)},play(){cue('personal',[0,1,2].map(i=>[200+i*1300,()=>{lit(i);one('#three .b',i)}]))},end(){all('#three .b','wait',false);lit(2)}},
 trigger:{pre(){price(false);paid(false);$('#tmsg').classList.add('wait');$('#pay').style.visibility='hidden';all('.row2','wait',true)},
  play(){cue('trigger',[[500,()=>price(true)],[1300,()=>{$('#tmsg').classList.remove('wait')}],[2100,()=>$('#pay').style.visibility=''],[3200,()=>paid(true)],[4000,()=>one('.row2',0)],[4600,()=>one('.row2',1)]])},
  end(){price(true);paid(true);$('#pay').style.visibility='';$('#tmsg').classList.remove('wait');all('.row2','wait',false)}},
 shapes:{pre(){all('.sh','wait',true)},play(){cue('shapes',[0,1,2,3].map(i=>[250+i*380,()=>one('.sh',i)]))},end(){all('.sh','wait',false)}},
 journey:{pre(){setGap('');flow.mode='all';flow.t0=1e15;flow.draw(0);jv.textContent='A hundred people get the message.'},
  play(){cue('journey',[[250,()=>flow.run('all')],[4100,()=>{gap.classList.add('need');jv.textContent=verdict()}],[5600,()=>carry('sms')]])},
  end(){all('.ghost','x',true);$$('.ghost').forEach(g=>g.remove());setGap('sms');flow.stop();jv.textContent=verdict()}},
 shop:{pre(){board(true)},play(){grow();cue('shop',[[1300,()=>spot(1)],[3700,()=>spot(2)],[6100,()=>spot(3)],[8500,()=>spot(0)]])},end(){board()}},
 bank:{pre(){board(true)},play(){grow();cue('bank',[[1300,()=>spot(1)],[3700,()=>spot(2)],[6100,()=>spot(3)],[8500,()=>spot(0)]])},end(){board()}},
 system:{pre(){sw.on=[1,1,1,1];sw.draw();st2('Written by one person.');known(false);stamp(false);parts(0);chip(-1)},
  play(){sw.play();cue('system',[[900,()=>st2('Approved by another. Sending.')],[1500,()=>chip(0)],[2100,()=>known(true)],[2700,()=>chip(1)],[3100,()=>stamp(true)],[3900,()=>{chip(2);parts(1)}],[4300,()=>{sw.on[0]=0;st2('WhatsApp went down.')}],[5100,()=>chip(3)],[6100,()=>st2('Everyone moved over. You didn’t notice.')],[6300,()=>chip(4)],[7500,()=>chip(-1)],[14000,()=>sw.stop()]])},
  end(){sw.on=[0,1,1,1];sw.stop();st2('WhatsApp went down. Nobody noticed.');known(true);stamp(true);parts(1);chip(-1)}},
 reply:{pre(){reply();all('#say4 .b','wait',true)},play(){reply();all('#say4 .b','wait',true);cue('reply',[0,1,2].map(i=>[500+i*1300,()=>one('#say4 .b',i)]))},end(){all('#say4 .b','wait',false)}}};
const mood={};

/* ---------- the camera ---------- */
const stage=$('#stage'),trip=$('#trip'),C=[0,1,2,3,4].map(i=>$('#c'+i)),SLOT=[null,...[0,1,2,3].map(i=>$('#s'+i))];
const DESK=[[320,600,600],[900,600,690],[900,600,690],[920,620,700],[760,590,650]],LOW=[352,404,424,430,396];
const B=[['hello',0,.4],['personal',0,.9],['trigger',0,1],['shapes',0,.9],['journey',1,1.4],['shop',2,1],['bank',2,1],['system',3,1.4],['reply',4,.5]].map(([id,lv,hold])=>({id,lv,hold}));
{let p=0;B.forEach((b,i)=>{b.a=p;b.z=p+=b.hold;if(B[i+1]&&B[i+1].lv!==b.lv)p+=1})}
const SCENE=['One message','One journey','One business','The whole system','The reply'],LINE=['It starts with one message','One journey, for the people who didn’t answer','One business, on one screen','The whole system. Director of Products, 2026 to now','The reply'];
const BG=['#ff5b1f','#b3161d','','#15131f','#ff5b1f'],BANK='#0b3a5c',SHOP='#0b5342';
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
let home=[],link=[],H=1,now=-1,q=0,tint=0,tintTo=0,brief=false;
function place(){
  const vw=root.clientWidth||innerWidth,m=vw<861;root.classList.toggle('m',m);if(brief)return;
  const W=stage.clientWidth;H=stage.clientHeight;trip.style.height=(B[B.length-1].z+1)*H+'px';
  const pad=m?20:Math.max(W*.045,20);let size=[];
  if(m){C.forEach((c,i)=>{const w=Math.max(...B.filter(b=>b.lv===i).map(b=>$(`[data-w=${b.id}]`).offsetHeight)),top=10+w+12,sw=i>0&&i<4?58:0,av=H-top-sw-62,f=Math.min((W-24)/350,1.3),h=clamp(av/f,LOW[i],i?540:470),k=Math.min(f,av/h);
      size.push([350,h]);home[i]={s:k,x:(W-350*k)/2,y:top+sw+Math.max(0,(av-h*k)/2)};c.style.setProperty('--h',h+'px')})}
  else C.forEach((c,i)=>{const w=i?Math.min(W*.28,430):Math.min(W*.52,800),x0=pad+w+W*.035,aw=W-pad-x0,ah=H-16-72,[dw,lo,hi]=DESK[i],fit=Math.min(aw/dw,1.3),dh=clamp(ah/fit,lo,hi),k=Math.min(fit,ah/dh);
      size.push([dw,dh]);home[i]={s:k,x:x0+(aw-dw*k)/2,y:16+(ah-dh*k)/2};c.style.setProperty('--h',dh+'px');if(i===1)c.style.setProperty('--dy',(dh-690)*.46+'px')});
  for(let i=1;i<5;i++){const s=SLOT[i],a=size[i-1],h=s.offsetWidth*a[1]/a[0];s.style.height=h+'px';C[i].style.setProperty('--sh',h+'px')}
  for(let i=1;i<5;i++){let x=0,y=0,n=SLOT[i];const w=n.offsetWidth;while(n&&n!==C[i]){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent;if(n){x+=n.clientLeft||0;y+=n.clientTop||0}}
    const A=home[i-1],Z=home[i],k=w*Z.s/(size[i-1][0]*A.s),ox=Z.x+x*Z.s-k*A.x,oy=Z.y+y*Z.s-k*A.y;link[i-1]={k,ox,oy}}
  $$('.sh').forEach((x,i)=>{const pw=m?165:145;x.style.left=(i%2)*(pw)+'px';if(m){x.style.top=i>1?'50%':'0';x.style.height='calc(50% - 6px)'}else{x.style.top=i>1?'204px':'0';x.style.height=''}});
  flow.lay();sw.draw();frame()}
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
  if(fl){const h=home[lv],m=root.classList.contains('m');$('#flip').style.left=m?h.x+'px':'var(--pad)';$('#flip').style.top=(m?h.y-56:Math.max(16,home[1].y))+'px'}
  C.forEach((c,n)=>{const live=at>=0&&B[at].lv===n;c.inert=!live;c.style.pointerEvents=live?'auto':'none'});
  if(near!==shown){shown=near;$('#line').textContent=LINE[B[near].lv];$$('#bar button').forEach((b,n)=>{b.toggleAttribute('aria-current',n===B[near].lv);if(n===B[near].lv)b.setAttribute('aria-current','step');b.classList.toggle('was',n<B[near].lv)})}
  $('#bar').classList.toggle('off',scrollY>trip.offsetTop+trip.offsetHeight-H*.75)}
let phone='',shown=-1;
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
function setInd(w){if(ind===w)return;ind=w;$$('#flip button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i===w));journeyWords();
  if(mood.journey==='done'||mood.journey==='play'){hush('journey');$$('.ghost').forEach(g=>g.remove());mood.journey='done';if(!gapK)setGap('sms');flow.stop();jv.textContent=verdict()}
  board();tintTo=w==='bank'?1:0;if(calm.matches){tint=tintTo;paint();return}
  const f=()=>{tint+=Math.sign(tintTo-tint)*.07;if(Math.abs(tintTo-tint)<.07)tint=tintTo;paint();if(tint!==tintTo)requestAnimationFrame(f)};requestAnimationFrame(f)}
$$('#flip button').forEach(b=>b.onclick=()=>{own=true;hush('shop');hush('bank');const was=ind;setInd(b.dataset.i);if(was!==ind&&now>=0&&B[now].id==='journey'&&!calm.matches){setGap(gapK||'sms');flow.run('gap')}frame();$('#live').textContent=b.textContent+' shown.'});

/* ---------- blocks: drag, tap or keyboard ---------- */
$$('.k').forEach(b=>{let from=null,g=null;
  const mine=()=>{hush('journey');$$('.ghost').forEach(x=>x.remove());mood.journey='done'};
  const pt=e=>{const r=$('#c1').getBoundingClientRect(),s=home[1].s;return[(e.clientX-r.left)/s,(e.clientY-r.top)/s]};
  const over=e=>{const[x,y]=pt(e);return x>gap.offsetLeft-30&&x<gap.offsetLeft+gap.offsetWidth+30&&y>gap.offsetTop-30&&y<gap.offsetTop+gap.offsetHeight+30};
  b.onpointerdown=e=>{from=[e.clientX,e.clientY];b.setPointerCapture?.(e.pointerId)};
  b.onpointermove=e=>{if(!from)return;if(!g){if(Math.hypot(e.clientX-from[0],e.clientY-from[1])<7)return;mine();g=el('div','ghost',b.textContent);g.style.setProperty('--k',KIND[b.dataset.k][1]);$('#c1').append(g)}
    const[x,y]=pt(e);g.style.transform=`translate(${x-46}px,${y-24}px) rotate(-3deg)`;gap.classList.toggle('over',over(e))};
  b.onpointerup=e=>{if(g){g.remove();gap.classList.remove('over');if(over(e))fill(b.dataset.k);b.dataset.drag=1;setTimeout(()=>delete b.dataset.drag,0)}from=g=null};
  b.onpointercancel=()=>{g?.remove();from=g=null;gap.classList.remove('over')};
  b.onclick=()=>{if(b.dataset.drag)return;mine();fill(b.dataset.k)}});
gap.onclick=()=>{hush('journey');mood.journey='done';setGap('');flow.stop();gap.classList.add('need');jv.textContent=verdict()};
$('#again1').onclick=()=>{hush('journey');if(calm.matches)return PLAY.journey.end();PLAY.journey.pre();mood.journey='play';PLAY.journey.play()};

/* ---------- moving around ---------- */
let gliding=0;
function glide(pos,then){const y0=scrollY,y1=trip.offsetTop+pos*H,d=Math.max(500,Math.min(2100,Math.abs(q-levelAt(pos))*700+300)),run=++gliding;if(calm.matches){scrollTo(0,y1);frame();then?.();return}
  const t0=performance.now(),f=n=>{if(run!==gliding)return;const t=clamp((n-t0)/d,0,1),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;scrollTo(0,y0+(y1-y0)*e);if(t<1)requestAnimationFrame(f);else then?.()};requestAnimationFrame(f)}
const levelAt=p=>(B.find(b=>p<=b.z)||B[8]).lv;
['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,()=>gliding++,{passive:true}));
$('#bar ol').innerHTML=SCENE.map(s=>`<li><button type="button"><i></i>${s}</button></li>`).join('');
$$('#bar button').forEach((b,n)=>b.onclick=()=>{const x=B.find(z=>z.lv===n);glide(n?x.a+.12:0,()=>$('#live').textContent='Now at: '+SCENE[n]+'.')});
$('#form').onsubmit=e=>{e.preventDefault();hush('hello');send();$('#live').textContent='Sent.';const t=calm.matches?0:650;setTimeout(()=>glide(B[1].a+.1,()=>$('[data-w=personal] h2').focus({preventScroll:true})),t)};
box.onfocus=()=>{if(filling){filling=false;hush('hello');box.value=HELLO}};box.oninput=()=>{filling=false;spread()};
box.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#form').requestSubmit?.()}};
$('#again').onclick=()=>glide(0,()=>box.focus({preventScroll:true}));

/* ---------- one minute, or the full story ---------- */
$('#five').innerHTML=[['Messages that know who they’re for','Liquid tags, merchandising triggers and one editor for every channel.',7],['Journeys that wait for an answer','A path optimiser, automatic retries and a new drag-and-drop editor.',1],['A whole shop inside the conversation','Checkout in the chat, cart recovery and a live catalogue.',2],['Messages a bank can stand behind','Codes, reminders, approvals and audit trails.',3],['One platform for every channel','25+ channel integrations across platforms sit around it.',0],['AI in the daily work of every team','Agents draft. People decide.',6]].map(([b,s,i])=>`<li><button type="button" data-open="${i}"><b>${b}</b><span>${s}</span>${ico('send',26)}</button></li>`).join('');
let kept=0;
function mode(m){const was=brief;brief=m==='brief';if(brief===was)return;if(brief){kept=scrollY;if(now>=0)leave(now);now=-1}
  $('#brief').hidden=!brief;trip.hidden=brief;$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===m));$('#bar').classList.toggle('off',brief);
  $('#line').textContent=brief?'The short version':'';hue='';paint();shown=-1;if(brief){scrollTo(0,0);$('#brief h2').focus({preventScroll:true})}else{place();scrollTo(0,kept);frame()}}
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
 ()=>`<div class="demo"><div class="ab"><div>Version A<span><i style="width:50%"></i></span><b>50%</b></div><div>Version B<span><i style="width:50%"></i></span><b>50%</b></div></div><p>Two versions start level. People’s choices move everyone to the one that works.</p></div>`,
 ()=>`<div class="demo">${DAYS.shop.map(mo).join('')}</div>`,()=>`<div class="demo">${DAYS.bank.map(mo).join('')}</div>`,
 ()=>ba('<b>+91 ••••• ••214</b>Unknown number<br>Your order is out for delivery.','<b>Lamp &amp; Co.</b>Verified business<br>Your order is out for delivery.'),
 ()=>`<div class="demo"><div class="sw4">${['CleverTap','MoEngage','WebEngage','Shopify','Zoho CRM'].map((n,i)=>`<button type="button" aria-pressed="${!i}">${n}</button>`).join('')}</div><div class="flow3"><div><b data-tool>CleverTap</b>The campaign starts here</div><div><b>The plugin</b>Matches the fields and picks the channel</div><div><b>Their phone</b>The result goes back to <span data-tool>CleverTap</span></div></div></div>`,
 ()=>`<div class="demo"><div class="flow3"><div><b>Sending your first message</b>Search this page, or ask your AI assistant. It reads the same docs you do.</div></div><div class="sw4"><button type="button" class="ap" aria-pressed="false">Approve it</button></div><p aria-live="polite" data-ap>Drafted by an agent, from the release note. It waits for you.</p></div>`,
 ()=>ba('<b>Hi Asha!</b>Big sale today. Up to 50% off everything.','<b>Hi Asha, it dropped.</b>The green lamp you saved is ₹1,499, down from ₹1,999.'),
 ()=>`<div class="demo"><div class="kit6 r1" style="position:static"><span class="q3">Campaign name</span><span class="q1">Launch</span><span class="q2">Preview</span></div><div class="sw4"><button type="button" aria-pressed="false" data-rad="0">Square</button><button type="button" aria-pressed="true" data-rad="1">Rounded</button></div><p>Change the rule once, and every part follows.</p></div>`];
const mo=([t,h,m,p])=>`<div class="mo"><time>${t}</time><div><b>${h}</b>${p}</div><div class="mini">${m}</div></div>`;
const ORDER=[7,1,2,3,0,5,4,6,8];let opener=null,sw2=null;
function open(k){const s=STORIES[k],n=ORDER[(ORDER.indexOf(k)+1)%ORDER.length];
  dlg.innerHTML=`<div class="sheet"><div class="facts" style="--c:${s.c}"><button type="button" class="x">${ico('x',22)}Back to the page</button><h2 id="dt" tabindex="-1">${s.t}</h2><p>${s.lead}</p>${s.call?`<div class="call"><b>The call I made</b>${s.call}</div>`:''}<div class="res"><b>${s.now[0]}</b>${s.now[1]}</div></div>
   <div class="shows">${DEMO[k]()}${s.parts.map(([h,x])=>`<div><h3>${h}</h3>${Array.isArray(x)?`<ul>${x.map(y=>`<li>${y}</li>`).join('')}</ul>`:`<p>${x}</p>`}</div>`).join('')}<button type="button" class="nx" data-open="${n}"><span><small>Next story</small>${STORIES[n].t}</span>${ico('send',24)}</button></div></div>`;
  $('.x',dlg).onclick=close;sw2?.stop();sw2=null;
  const r=$('input[type=range]',dlg);if(r)r.oninput=()=>$('.ba',dlg).style.setProperty('--x',r.value+'%');
  const cv=$('canvas',dlg);if(cv){sw2=new Swarm(cv);setTimeout(()=>{sw2?.draw();sw2?.play()},60);$$('[data-r]',dlg).forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-checked')==='true';if(v&&sw2.on.filter(Boolean).length<2)return;b.setAttribute('aria-checked',!v);sw2.on[b.dataset.r]=v?0:1;if(calm.matches)sw2.draw()})}
  if(k===1){const lean=a=>$$('.ab div',dlg).forEach((d,i)=>{const v=i?100-a:a;$('i',d).style.width=v+'%';$('b',d).textContent=v+'%'});calm.matches?lean(18):setTimeout(()=>lean(18),700)}
  if(k===5)$$('.sw4 button',dlg).forEach(b=>b.onclick=()=>{$$('.sw4 button',dlg).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-tool]',dlg).forEach(x=>x.textContent=b.textContent)});
  const ap=$('.ap',dlg);if(ap)ap.onclick=()=>{const v=ap.getAttribute('aria-pressed')!=='true';ap.setAttribute('aria-pressed',v);ap.textContent=v?'Take it back':'Approve it';$('[data-ap]',dlg).textContent=v?'Live. Drafted by an agent, approved by you.':'Drafted by an agent, from the release note. It waits for you.'};
  $$('[data-rad]',dlg).forEach(b=>b.onclick=()=>{$('.kit6',dlg).className='kit6 r'+b.dataset.rad;$$('[data-rad]',dlg).forEach(x=>x.setAttribute('aria-pressed',x===b))});
  if(!dlg.open)dlg.showModal();$('.sheet',dlg).scrollTop=0;$('#dt').focus({preventScroll:true})}
function close(){sw2?.stop();sw2=null;if(calm.matches)return dlg.close();dlg.classList.add('bye');setTimeout(()=>{dlg.classList.remove('bye');dlg.close()},165)}
dlg.oncancel=e=>{e.preventDefault();close()};dlg.onclick=e=>{if(e.target===dlg)close()};dlg.onclose=()=>opener?.focus({preventScroll:true});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-open]');if(!b)return;if(!dlg.open)opener=b;const k=b.dataset.open;open(k==='ind'?(ind==='bank'?3:2):+k)});

/* ---------- start ---------- */
setInterval(()=>{const t=Date.now(),id=now>=0?B[now].id:'';if(!document.hidden&&NAMES[id])stay[id]=(stay[id]||0)+Math.min(1500,t-lastTick);lastTick=t},500);
let due=0;addEventListener('scroll',()=>{const y=scrollY;if(y>peak)peak=y;else if(peak-y>innerHeight*.8){turns++;peak=y}if(!due){due=1;requestAnimationFrame(()=>{due=0;frame()})}},{passive:true});
spread();$('#mine0').classList.add('wait');journeyWords();setGap('sms');jv.textContent=verdict();board();price(true);paid(true);lit(2);known(true);stamp(true);st2('WhatsApp went down. Nobody noticed.');sw.on=[0,1,1,1];reply();face();
place();addEventListener('resize',place);document.fonts?.ready.then(place);calm.addEventListener?.('change',()=>frame());
}
