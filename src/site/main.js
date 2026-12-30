{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)'), small=matchMedia('(max-width:860px)');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ico=(n,w,h,c='')=>`<svg class="${c}" width="${w}" height="${h}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const later=(f,ms)=>setTimeout(f,calm.matches?0:ms);

/* ---------- words ---------- */
const IDEAS=[
  ['Show me what you build.','You just walked through it. The first version is the fun part. The rest of my job is making sure it holds up for everyone who depends on it.'],
  ['How do you work with AI?','I take a requirement to a working product with AI coding agents, test it with real traffic, then hand it to teams with the controls an enterprise needs.'],
  ['Will it hold up at scale?','That’s the part I plan for. Roles, fallback, reporting, documentation and a named owner, before anyone has to ask.']];
const STOPS=[['whatsapp','WhatsApp'],['rcs','RCS'],['truecaller','Truecaller'],['plugins','Plugins'],['teams','Teams'],['reply','My reply']];
const STORIES=[
 {on:'WhatsApp',c:'var(--green)',t:'From sending messages to selling inside them',s:'Commerce, journeys and an early AI chatbot.',
  lead:'Every extra tap between a message and a purchase loses people. So we kept moving the shop into the chat.',
  parts:[['What we built',['One editor for every kind of WhatsApp message','Checkout in one tap, inside the chat','Reminders that bring people back to a full cart','A shopping agent that asks back and remembers the answer','Journeys across WhatsApp, RCS, Viber and Zalo']],],
  now:['What changed','The message used to point at the shop. Now it is the shop.']},
 {on:'One platform at OneXtel',c:'var(--berry)',t:'One platform for every channel',s:'WhatsApp, RCS, SMS, voice and email, with one way in.',
  lead:'SMS, WhatsApp, RCS, voice and email often arrive as five products. I lead product for the platform that makes them one.',
  parts:[['Decisions that shaped it',['One API for every channel','Automatic fallback, from WhatsApp to RCS to SMS','Shared admin and campaigns','Guided setup for every plugin']],
  ['How we work','We review screens as working prototypes, so engineers react to something that runs.'],
  ['My part','Product, from requirements and the delivery plan to design reviews and acceptance testing. An engineering team builds it, and designers own the design system.']],
  now:['Where it stands','In progress.']},
 {on:'Truecaller at OneXtel',c:'var(--blue)',t:'Nobody answers an unknown number',s:'First code to beta in about six weeks.',
  lead:'An unknown number gets ignored. A verified name and logo gets read. Brands wanted that, and we had no platform to offer it. So I built one.',
  parts:[['What I built, with AI coding agents',['A separate workspace for each customer, with four user roles','A campaign wizard and templates','An API with signed webhooks, plus reporting','Fallback to RCS, WhatsApp and SMS']],
  ['How AI fits','Agents wrote code under my direction. AI tools can also run the platform through its own connector.']],
  now:['The result','From first code to beta in about six weeks, with selected customers.']},
 {on:'Plugins at OneXtel',c:'var(--ink)',t:'Our channels, inside their tools',s:'WhatsApp, RCS and SMS where campaigns already live.',
  lead:'A marketing team has already picked its tool. The best thing we can do is show up inside it, so I build plugins.',
  parts:[['What makes it work',['Connectors for campaign tools, shops and CRMs','Delivery results that go back to the tool that sent the message','AI agents that help with code, error mapping and testing']],
  ['Beyond the code','I set up a working group across product, QA, architecture, support, pre-sales and network. We meet every week.'],
  ['My part','I lead the library and build connectors hands-on. A partner team built many of the first ones.']],
  now:['The result','25+ channel integrations across platforms. About 75 customers use them, and they bring in about 15% of the company’s revenue.']},
 {on:'AI across the teams',c:'var(--violet)',t:'AI in the daily work of every team',s:'Drafts by agents, decisions by people.',
  lead:'The fastest way to scale a product team is to remove the work nobody should be doing by hand.',
  parts:[['What changed',['Product docs moved from PDF and Word files to a searchable site that AI assistants can read','AI drafts each docs change, and a person approves it','Product managers share one AI skill for writing user stories','Internal tools took over WhatsApp account reporting']],
  ['My part','I started it, built the first tools, and brought product, support, QA and design along.']],
  now:['Where it stands','The docs site is up, with its formal launch still ahead.']}];
const CALLS=[
 {q:'A customer wants the lamp. Where do they pay?',a:['On the shop’s website','Right here in the chat'],me:1,why:'We put checkout in the chat. Every extra tap between a message and a purchase loses people.',s:'Checkout went inside the chat, not on the shop’s website. Every extra tap loses people.'},
 {q:'WhatsApp fails at 9 PM. What happens next?',a:['Tell the sender and wait','Try the next channel by itself'],me:1,why:'It moves on by itself, from WhatsApp to RCS to SMS. The sender wanted the message to arrive, not a problem to manage.',s:'A failed message moves to the next channel by itself. The sender wanted it to arrive, not a problem to manage.'},
 null,
 null,
 {q:'The agent’s drafts keep getting better. Let it publish alone?',a:['Yes, it has earned it','No, a person signs off'],me:1,why:'The agent does the writing. The name on the docs is still ours, so one of us reads it first.',s:'AI drafts the docs, and a person signs off every change. The name on them is still ours.'}];
const FLIP=[0,1,0,1,0]; /* which option shows first, so my answer isn't always in the same place */
const PATH=[['2026 to now','OneXtel','Director of Products, across channels and integrations.'],
 ['2021 to 2026','Netcore Cloud','Journey automation, then WhatsApp commerce, new channels and an AI chatbot platform. ₹2 CR ARR to ₹500 CR cumulative in five years.'],
 ['2021','Capgemini Invent','Consultant to BYJU’S on engagement and scale for digital learning.'],
 ['2019 to 2021','MBA, BITS Pilani','Marketing, with Data Analytics. Bronze Medal.'],
 ['2018 to 2019','Ola Electric','Product positioning and go-to-market, in its early days.'],
 ['2017 to 2018','Cisco','Network engineer for banks and financial firms.']];

/* ---------- the message ---------- */
const box=$('#msg');
try{const m=sessionStorage.getItem('msg');if(m)box.value=m}catch{}
const text=()=>box.value.replace(/\s+/g,' ').trim()||IDEAS[0][0];
const spread=()=>{const t=text();$$('[data-msg]').forEach(n=>n.textContent=t);
  $$('#ideas button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===t));
  try{sessionStorage.setItem('msg',t)}catch{}};
IDEAS.forEach(([t])=>{const b=el('button','',t);b.type='button';b.onclick=()=>{box.value=t;refresh()};$('#ideas').append(b)});

/* ---------- your call ---------- */
const picks={};
$$('.call').forEach(c=>{const k=+c.dataset.call,d=CALLS[k],order=FLIP[k]?[1,0]:[0,1];
  c.innerHTML=`<h3 id="q${k}">${d.q}</h3><div class="opts" role="group" aria-labelledby="q${k}">${order.map(i=>`<button type="button" aria-pressed="false" data-o="${i}">${d.a[i]}</button>`).join('')}</div><div class="ans" aria-live="polite">You decide first. Then I’ll tell you what I did.</div><button type="button" class="more" data-open="${k}">Open the full story ${ico('send',20,20)}</button>`;
  $('.opts',c).onclick=e=>{const b=e.target.closest('button');if(!b)return;const o=+b.dataset.o;picks[k]=o;
    $$('.opts button',c).forEach(x=>x.setAttribute('aria-pressed',x===b));
    const a=$('.ans',c);a.replaceChildren(el('b','new',o===d.me?'Same call.':'I went the other way.'),el('span','new',d.why));reply()}});
const tally=()=>{const k=Object.keys(picks),n=k.length,same=k.filter(i=>picks[i]===CALLS[i].me).length;
  if(!n)return'What are you building?';
  if(same===n)return n===1?'You made the same call I did. What would you build next?':`We made the same call ${n===2?'both times':`all ${n} times`}. We’d get along.`;
  if(!same)return n===1?'You’d have made a different call. I’d like to hear why.':`You’d have done it differently ${n===2?'both times':`all ${n} times`}. I’d like to hear why.`;
  return`We made the same call ${same} out of ${n} times. I’m curious about the ${n-same===1?'other one':'rest'}.`};

/* ---------- photo ---------- */
const photo='/me.jpg';
function face(){const bg=photo?`url("${photo}")`:'';
  $$('[data-pic]').forEach(n=>{n.style.backgroundImage=bg;[...n.childNodes].forEach(c=>{if(c.nodeType===3)c.textContent=photo?'':'U'})});
  const w=$('.who');w.style.backgroundImage=$('#truecaller').classList.contains('known')?bg:'';if($('#truecaller').classList.contains('known'))w.textContent=photo?'':'U'}


/* ---------- WhatsApp: a small shop ---------- */
const LAMP=`<svg viewBox="0 0 240 130" aria-hidden="true"><path fill="#ffc9b0" d="M0 0h240v130H0z"/><path fill="#fff1c9" d="m84 62-46 68h164l-46-68z"/><path fill="#0b5342" d="M96 20h48l22 44H74z"/><path fill="#07392d" d="M126 20h18l22 44h-28z"/><path fill="#17120f" d="M116 64h8v44h-8z"/><ellipse cx="120" cy="110" rx="30" ry="7" fill="#17120f"/></svg>`;
const shop=$('#shop');
const say=(log,node)=>{node.classList.add('new');log.append(node);log.scrollTop=log.scrollHeight;return node};
const mine=t=>{const m=el('p','m me');m.append(el('span','',t));m.insertAdjacentHTML('beforeend',ico('ticks',20,13,'tick'));return m};
const typing=(log,then,ms=900)=>{const d=say(log,el('div','m dots'));d.innerHTML='<i></i><i></i><i></i>';later(()=>{if(d.isConnected){d.remove();then()}},ms)};
const offer=(title,sub,act,art,go)=>{const c=el('div','m card');if(art)c.innerHTML=art;const d=el('div');d.append(el('b','',title),el('small','',sub));
  const b=el('button','act',act);b.type='button';b.onclick=()=>{b.disabled=true;go()};c.append(d,b);return c};
function openShop(){
  shop.replaceChildren(mine(text()),el('p','m','On it. While you’re here, this is still in your cart.'),
    offer('Green reading lamp','₹1,499','Buy it here',LAMP,()=>{say(shop,mine('Buy it here'));
      typing(shop,()=>say(shop,offer('Total ₹1,499','Delivery on Friday','Pay ₹1,499','',()=>{
        typing(shop,()=>{say(shop,el('p','m','Paid. Your lamp comes on Friday, and you never left this chat.'));
          const r=el('button','plain','Start again');r.type='button';r.onclick=()=>{openShop();shop.focus({preventScroll:true})};say(shop,r)})})))}));
  shop.scrollTop=0;
}

/* ---------- RCS: fallback ---------- */
const lanes=[['WhatsApp',false],['RCS',true],['SMS',true]];
$('#lanes').innerHTML=lanes.map(([n],i)=>`<div class="lane"><div><b>${n}</b><small></small></div><button type="button" class="sw" role="switch" aria-label="${n}" data-i="${i}"><i></i></button></div>`).join('');
const WAVES='<svg viewBox="0 0 290 86" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><circle cx="240" cy="96" r="118" fill="#ff8a5c"/><circle cx="240" cy="96" r="82" fill="#861b53"/><circle cx="240" cy="96" r="44" fill="#fff"/></svg>';
let laneRun=0;
function drawLanes(play){
  const run=++laneRun, win=lanes.findIndex(l=>l[1]), rows=$$('.lane');
  rows.forEach((r,i)=>{const on=lanes[i][1];$('.sw',r).setAttribute('aria-checked',on);r.classList.toggle('off',!on);r.classList.remove('win','try');
    $('small',r).textContent=on?'Ready':'Switched off'});
  const land=()=>{if(run!==laneRun)return;
    rows.forEach((r,i)=>{r.classList.remove('try');if(i===win){r.classList.add('win');$('small',r).textContent=win?'Took over and delivered your message':'Delivered your message'}
      else if(lanes[i][1])$('small',r).textContent='Standing by';else if(play&&!calm.matches)$('small',r).textContent='No answer, so it moved on'});
    const g=$('#got');g.replaceChildren();
    if(win===1){const c=el('div','rich new');c.innerHTML=`<div class="art">${WAVES}</div><div class="from">Udayan ${ico('ok',18,18)}<span class="sr">verified</span></div>`;
      c.append(el('p','',text()));c.insertAdjacentHTML('beforeend','<ul><li>See the work</li><li>Reply</li></ul>');g.append(c)}
    else{const c=el('div','plainmsg new'+(win===0?' wa':''));
      c.append(el('small','',win===0?'WhatsApp chat':win===2?'Text message from UDAYAN':'Not delivered'),el('p','',win<0?'Every channel is off, so the sender is told straight away. Switch one back on.':text()));g.append(c)}};
  if(!play||calm.matches)return land();
  const last=win<0?rows.length:win;
  for(let i=0;i<=last&&i<rows.length;i++)setTimeout(()=>{if(run!==laneRun)return;rows.forEach((r,j)=>r.classList.toggle('try',j===i));if(!lanes[i][1])$('small',rows[i]).textContent='Trying'},i*420);
  setTimeout(land,last*420+380);
}
$('#lanes').onclick=e=>{const b=e.target.closest('.sw');if(b){lanes[b.dataset.i][1]=!lanes[b.dataset.i][1];drawLanes(true)}};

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
$('.seg').onclick=e=>{const b=e.target.closest('button');if(b){touched=true;known(b.dataset.known==='1')}};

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
  doc.classList.toggle('live',s==='live');
  $('#by').textContent={ask:'Drafted by an AI agent, from the release note.',live:'Drafted by an agent, approved by you.',back:'Back with the agent. Nothing goes out without a person.'}[s];
  const a=$('#acts');a.replaceChildren();
  const add=(t,c,to)=>{const b=el('button','btn '+c,t);b.type='button';b.onclick=()=>review(to,true);a.append(b)};
  if(s==='ask'){add('Approve','dark','live');add('Send it back','ghost','back')}else add('Review it again','ghost','ask');
  if(focus)a.firstChild.focus({preventScroll:true});
}

/* ---------- reply ---------- */
const end=$('#end');let replied='',replyRun=0;
const stamp=()=>text()+JSON.stringify(picks);
function reply(play){
  const run=++replyRun,known=IDEAS.find(i=>i[0]===text()),r=known?known[1]:'Thank you for this. It went through five places I’ve worked on to get here, and it deserves a proper answer.';
  end.replaceChildren();replied=play?stamp():'';
  if(!play||calm.matches)return end.append(el('p','',r),el('p','',tally()));
  typing(end,()=>{if(run!==replyRun)return;say(end,el('p','',r));later(()=>{if(run===replyRun)typing(end,()=>run===replyRun&&say(end,el('p','',tally())),900)},500)},1200);
}

function refresh(){spread();openShop();drawLanes();reply()}
box.oninput=refresh;
box.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('#form').requestSubmit()}};

/* ---------- route ---------- */
const trip=$('#trip'),track=$('#track'),done=$('#done'),rider=$('#rider');
let ys=[],ls=[],len=0,raf=0,pos=null;
function build(){
  const o=trip.getBoundingClientRect(),R=e=>{const r=e.getBoundingClientRect();return{x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height}};
  const s=R($('#send')),x0=s.x+s.w/2,y0=s.y+s.h-10,sc=$$('.stop').map(e=>{const a=R($('[data-dock]',e)),z=e.classList.contains('wide')?R($('.call,.openit',e)):a;return[e,{x:a.x,w:a.w,y:a.y,h:a.h,end:z.y+z.h}]});
  let d=`M${x0} ${y0}`;
  if(small.matches){
    const last=sc[sc.length-1][1],lx=last.x+last.w*.8,rail=R($('.say')).x+7,h=R($('#start')),ny=h.y+h.h+36,k=(ny-y0)*.55,e=last.y-110,q=(last.y+40-e)*.5;
    d+=`C${x0} ${y0+k} ${rail} ${ny-k} ${rail} ${ny}L${rail} ${e}C${rail} ${e+q} ${lx} ${last.y+40-q} ${lx} ${last.y+40}`;
  }else{
    let x=x0,y=y0;
    sc.forEach(([e,r],i)=>{const nx=r.x+r.w*(e.dataset.port||.5),ny=r.y+30,k=(ny-y)*.55;
      d+=`C${x} ${y+k} ${nx} ${ny-k} ${nx} ${ny}`;x=nx;y=r.end-30;if(i<sc.length-1)d+=`L${x} ${y}`});
  }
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
  const s=$('#start');s.classList.add('gone');$('#send span').textContent='Sent';live('Sent. Your message is on its way to WhatsApp.');
  later(()=>{s.classList.remove('gone')},700);
  later(()=>glide($('#whatsapp'),1900,()=>$('#whatsapp h2').focus({preventScroll:true})),320);
};
$('#again').onclick=()=>{sent=false;$('#send span').textContent='Send';const back=()=>{box.focus({preventScroll:true});box.select()};glide($('#start'),1500,back)};

/* ---------- tracker and header colour ---------- */
$('#dots').innerHTML=STOPS.map(([id,n],i)=>`<li><button type="button" data-i="${i}" aria-label="Go to ${n}"><i></i></button></li>`).join('');
let now=-1;
function setStop(i){
  if(i===now)return;now=i;
  $('#bar').classList.toggle('show',i>=0&&i<STOPS.length);
  $$('#dots li').forEach((l,j)=>{l.className=j<i?'past':j===i?'now':'';j===i?$('button',l).setAttribute('aria-current','step'):$('button',l).removeAttribute('aria-current')});
  if(i<0||i>=STOPS.length)return;
  const nx=STOPS[i+1];$('#next').textContent=nx?'Next: '+nx[1]:'How I work';
  if(i)live(i===STOPS.length-1?'Your message was delivered and read.':'Your message reached '+STOPS[i][1]+'.');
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
addEventListener('scroll',()=>{ride();where()},{passive:true});

/* scenes wake up when they arrive */
const seen=new IntersectionObserver(es=>es.forEach(x=>{
  x.target.classList.toggle('in',x.isIntersecting);
  if(!x.isIntersecting)return;const id=x.target.closest('.stop').id;
  if(calm.matches)return;
  if(id==='rcs'&&!x.target.dataset.go){x.target.dataset.go=1;drawLanes(true)}
  if(id==='truecaller'&&!touched&&!x.target.dataset.go){x.target.dataset.go=1;setTimeout(()=>touched||known(true),1900)}
  if(id==='plugins'&&!x.target.dataset.go){x.target.dataset.go=1;setTimeout(()=>$('#fire').click(),500)}
  if(id==='reply'&&replied!==stamp())reply(true);
}),{threshold:.45});
$$('.scene').forEach(s=>seen.observe(s));

/* ---------- story and quick read ---------- */
const dlg=$('#dlg');
const li=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const topBar=(on,t,c,ct)=>`<div class="top" style="--c:${c};--ct:${ct}"><div><span>${on}</span><button type="button" class="x" data-close aria-label="Close">${ico('x',24,24)}</button></div><h2 id="dt" tabindex="-1">${t}</h2></div>`;
function open(k){
  if(k==='quick')dlg.innerHTML=topBar('The one-minute version','Udayan Das Chowdhury','var(--orange)','var(--ink)')+
    `<div class="in2"><p class="lead">Director of Products at OneXtel. AI-native product leader for enterprise messaging: WhatsApp, RCS, SMS, voice, email and the integrations around them.</p>
    <div><h3>The work</h3><ul class="brief">${STORIES.map((s,i)=>`<li><button type="button" data-open="${i}"><b>${s.t}</b><span>${s.s}</span>${ico('send',22,22)}</button></li>`).join('')}</ul></div>
    <div><h3>The path</h3>${li(PATH.map(p=>`<b>${p[1]}</b>, ${p[0]}`))}</div>
    <div><a class="btn dark" href="https://www.linkedin.com/in/udayan-pm" target="_blank" rel="noopener">Message me on LinkedIn</a></div></div>`;
  else{const s=STORIES[k],n=STORIES[+k+1];dlg.innerHTML=topBar(s.on,s.t,s.c,'#fff')+
    `<div class="in2"><p class="lead">${s.lead}</p>${CALLS[k]?`<div class="where"><h3>The call I made</h3><p>${CALLS[k].s}</p></div>`:''}${s.parts.map(([h,b])=>`<div><h3>${h}</h3>${Array.isArray(b)?li(b):`<p>${b}</p>`}</div>`).join('')}
    <div class="where"><h3>${s.now[0]}</h3><p>${s.now[1]}</p></div>
    <div class="out" style="margin:0"><button type="button" class="btn dark" data-close>Back to the message</button>${n?`<button type="button" class="btn" style="--b:var(--soft)" data-open="${+k+1}">Next story</button>`:''}</div></div>`}
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#dt').focus({preventScroll:true});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b)open(b.dataset.open);
  else if(e.target===dlg||e.target.closest('[data-close]'))dlg.close()});
$('#path').innerHTML=PATH.map(([w,n,t])=>`<li><span>${w}</span><div><b>${n}</b><p>${t}</p></div></li>`).join('');

/* ---------- go ---------- */
known(calm.matches);pick(0);review('ask');refresh();where();build();
const grow=new ResizeObserver(()=>build());grow.observe(trip);
document.fonts?.ready.then(build);
}
