const app=document.getElementById('app');
const KEY='gifted-practice-v1';
let S={seen:{},stats:{},miss:[],mocks:[],mock:null};
try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
S.miss=S.miss.filter(g=>g[0]!='a'); // old word questions no longer exist
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let run=null,timer=null,asked=0;

function el(tag,cls,...kids){const e=document.createElement(tag);if(cls)e.className=cls;e.append(...kids.filter(k=>k!=null));return e}
function btn(text,fn,cls){const b=el('button',cls,text);b.onclick=fn;return b}
function show(...n){app.replaceChildren(...n.filter(Boolean));scrollTo(0,0)}

const NAMES=['circle','square','triangle','diamond'],DIRS=['up','right','down','left'];
const poly=(n,r=10)=>Array.from({length:n},(_,i)=>{const a=2*Math.PI*i/n-Math.PI/2;return`${(12+r*Math.cos(a)).toFixed(1)},${(12+r*Math.sin(a)).toFixed(1)}`}).join(' ');
const SHAPES=['<circle cx="12" cy="12" r="9"/>','<rect x="4" y="4" width="16" height="16"/>','<path d="M12 3 22 20H2Z"/>','<path d="M12 2 21 12 12 22 3 12Z"/>'];
function svg(x,size){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('width',size);s.setAttribute('height',size);s.setAttribute('role','img');
 let d,fill=x.f===0?'none':'currentColor',label,op=1;
 if(x.d!==undefined){label='arrow '+DIRS[x.d];fill='currentColor';d=`<path transform="rotate(${x.d*90} 12 12)" d="M12 2 22 12h-6v10H8V12H2Z"/>`}
 else if(x.p!==undefined){label=['white','black','grey'][x.f]+' shape with '+x.p+' sides';d=`<polygon points="${poly(x.p)}"/>`;if(x.f==2)op=.4}
 else{label=(x.f?'black ':'white ')+NAMES[x.s];d=SHAPES[x.s];
  if(x.dot!==undefined){label+=', dot '+DIRS[x.dot];const[cx,cy]=[[12,2.5],[21.5,12],[12,21.5],[2.5,12]][x.dot];
   d=`<g transform="translate(5.4 5.4) scale(.55)">${d}</g>`;s.innerHTML=`<g fill="${fill}" stroke="currentColor" stroke-width="2.2">${d}</g><circle cx="${cx}" cy="${cy}" r="2.4" fill="currentColor"/>`;s.setAttribute('aria-label',label);return s}}
 s.setAttribute('aria-label',label);s.innerHTML=`<g fill="${fill}" fill-opacity="${op}" stroke="currentColor" stroke-width="2.2">${d}</g>`;return s}
// checkered squares keep their own colours so they look the same in dark mode
function squares(rows,size,hole){const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),w=rows[0].length,h=rows.length;s.setAttribute('viewBox',`-.05 -.05 ${w+.1} ${h+.1}`);s.setAttribute('width',w*size);s.setAttribute('height',h*size);s.setAttribute('role','img');
 s.setAttribute('aria-label','squares, rows '+rows.map(r=>[...r].join('')).join(' / ')+' (0 white, 1 black, 2 grey)');
 s.innerHTML=rows.map((r,y)=>[...r].map((v,x)=>hole&&x>=hole.x&&x<hole.x+hole.w&&y>=hole.y&&y<hole.y+hole.h?'':`<rect x="${x}" y="${y}" width="1" height="1" fill="${['#fff','#1f2733','#a3abb8'][v]}" stroke="#6b7385" stroke-width=".05"/>`).join('')).join('');
 if(hole)s.innerHTML+=`<rect x="${hole.x}" y="${hole.y}" width="${hole.w}" height="${hole.h}" fill="none" stroke="currentColor" stroke-width=".12" stroke-dasharray=".25 .2"/>`;return s}
const cellEl=(c,size=26)=>{const n=c.length;return el('div','cell',...c.map(x=>svg(x,n>3?16:n>2?20:size)))};

function question(q){const box=el('div','q',el('p','',q.t));
 if(q.tri){box.append(el('div','tri',...q.tri.map(([a,b,c])=>{const w=el('div');w.innerHTML=`<svg viewBox="0 0 100 90" width="100" height="90" role="img" aria-label="${a} and ${b} give ${c}"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="22" cy="20" r="17"/><circle cx="78" cy="20" r="17"/><path d="M30 35 42 54M70 35 58 54"/><rect x="24" y="54" width="52" height="32" rx="8"/></g><g fill="currentColor" font-size="18" font-weight="700" text-anchor="middle"><text x="22" y="26">${a}</text><text x="78" y="26">${b}</text><text x="50" y="76">${c}</text></g></svg>`;return w})))}
 const num=v=>el('div','cell'+(v==='?'?' ask':''),String(v));
 const group=(cols,vals)=>{const g=el('div','fig',...vals.map(v=>v===null?el('div'):num(v)));g.style.gridTemplateColumns=`repeat(${cols},44px)`;return g};
 if(q.cross)box.append(el('div','figs',...q.cross.map(([t,r,b,l,c])=>group(3,[null,t,null,l,c,r,null,b,null]))));
 if(q.box)box.append(el('div','figs',...q.box.map(v=>group(2,v))));
 if(q.rows)box.append(el('div','figs',group(3,q.rows.flat())));
 if(q.patch)box.append(el('div','figs',squares(q.patch.grid,30,q.patch)));
 if(q.cells){const ask=el('div','cell ask','?'),all=[...q.cells.map(c=>cellEl(c)),ask];
  if(q.lay=='flow')box.append(el('div','flow',...all));else{const g=el('div','grid',...all);g.style.gridTemplateColumns=`repeat(${q.lay},minmax(0,104px))`;box.append(g)}}
 return box}
function options(q,state){const w=el('div','opts'+(q.patch||q.cells&&q.o[q.a].length<4?' vis':''),...q.o.map((o,i)=>{const b=btn('',()=>state.pick(i),state.cls(i));b.append(el('b','','ABCD'[i]));
  if(q.patch)b.append(squares(o.split('/'),22));else if(Array.isArray(o))b.append(...o.map(x=>svg(x,o.length>3?17:o.length>2?20:28)));else b.append(o);b.disabled=!!state.off?.(i);return b}));return w}

function home(){clearInterval(timer);run=null;
 const m=S.mock;
 show(el('div','hero',el('h1','',"Gifted practice"),el('p','mute','A little every day. Think first, then tap.')),
  el('h2','','Practise one topic'),
  ...Object.entries(TOPICS).map(([k,[name]])=>{const s=S.stats[k];return btn('',()=>practise(name,make(k,10,S.seen)),'topic').also(name,s?`${Math.round(100*s.ok/s.n)}%`:'10 questions')}),
  el('h2','','Test yourself'),
  btn(m?'Continue your mock test':'Start a mock test (50 questions, 70 min)',m?runMock:intro,'primary'),
  S.miss.length?btn(`Try my mistakes again (${S.miss.length})`,()=>practise('My mistakes',shuffle(S.miss.slice()).slice(0,10).map(remake))):null,
  btn('להורים: איך מתקדמים',parents,'plain'))}
HTMLButtonElement.prototype.also=function(a,b){this.append(el('span','',a),el('span','mute',b));return this};

function record(q,ok,sec){const s=S.stats[q.k]||={n:0,ok:0,sec:0};s.n++;s.ok+=ok?1:0;s.sec+=sec;
 if(!/:/.test(q.g))S.seen[q.g]=(S.seen[q.g]||0)+1;
 S.miss=S.miss.filter(g=>g!==q.g);if(!ok)S.miss.push(q.g)}

function practise(title,qs){run={title,qs,i:0,score:0};next()}
function next(){if(run.i>=run.qs.length){save();return show(el('h1','',`${run.score} of ${run.qs.length} on the first try`),el('p','',run.score==run.qs.length?'Perfect round. Brilliant thinking!':run.score>=run.qs.length*.7?'Great work. Your mistakes are saved so you can try them again.':'Good effort. Every mistake you fix makes you stronger.'),btn('Back to the start',home,'primary'))}
 run.tried=[];run.done=false;run.t0=Date.now();draw()}
function draw(){const q=run.qs[run.i],solved=run.tried.includes(q.a),bar=el('div','bar',el('i'));bar.firstChild.style.width=100*run.i/run.qs.length+'%';
 const pick=i=>{if(run.done)return;if(!run.tried.length){const ok=i==q.a;record(q,ok,Math.min(300,(Date.now()-run.t0)/1000));if(ok)run.score++;save()}
  run.tried.push(i);run.done=i==q.a||run.tried.length>1;draw()};
 const y=scrollY;
 show(el('div','row',btn('‹ Home',home,'plain'),el('span','mute',`${run.title} · ${run.i+1}/${run.qs.length}`)),bar,question(q),
  options(q,{pick,off:i=>run.done||run.tried.includes(i),cls:i=>run.done&&i==q.a?'right':run.tried.includes(i)?'wrong':''}),
  run.done?el('div','note',el('b','',solved?'Correct! ':`The answer is ${'ABCD'[q.a]}. `),q.why):run.tried.length?el('div','note',el('b','','Not yet. Try once more. '),q.hint):null,
  run.done?btn(run.i+1<run.qs.length?'Next question':'See my score',()=>{run.i++;next()},'primary'):null);
 if(run.tried.length)scrollTo(0,y+(run.done?200:80))}

function intro(){show(btn('‹ Home',home,'plain'),el('h1','','Mock test'),el('p','','Five parts with 10 questions each. Every part has its own timer. When the time ends, the next part starts.'),
 ...Object.values(TOPICS).map(([n,m])=>el('div','row',el('span','',n),el('span','mute',m+' minutes'))),el('p','mute','Have paper and a pencil ready. Answers are shown at the end.'),
 btn('Start part 1',()=>{S.mock={s:0,i:0,end:0,parts:Object.keys(TOPICS).map(k=>make(k,10,S.seen,true)),ans:[[],[],[],[],[]],sec:[]};startPart()},'primary'))}
function startPart(){const m=S.mock;m.i=0;m.end=Date.now()+Object.values(TOPICS)[m.s][1]*60000;save();runMock()}
function finishPart(){const m=S.mock,[,min]=Object.values(TOPICS)[m.s];clearInterval(timer);m.sec[m.s]=Math.min(min*60,min*60-(m.end-Date.now())/1000);m.s++;m.end=0;save();m.s<5?pause():results()}
function pause(){const m=S.mock;show(el('h1','',`Part ${m.s} finished`),el('p','',`Next: ${Object.values(TOPICS)[m.s][0]}. Take a breath and start when you are ready.`),btn(`Start part ${m.s+1}`,startPart,'primary'),btn('‹ Home',home,'plain'))}
function runMock(){clearInterval(timer);const m=S.mock;if(m.s>4)return results();if(!m.end)return m.s?pause():startPart();
 if(Date.now()>=m.end)return finishPart();
 const[name]=Object.values(TOPICS)[m.s],qs=m.parts[m.s],q=qs[m.i],ans=m.ans[m.s],clock=el('span','time');
 const tick=()=>{const left=Math.max(0,Math.ceil((m.end-Date.now())/1000));clock.textContent=`${left/60|0}:${String(left%60).padStart(2,'0')}`;if(!left)finishPart()};
 const go=i=>{m.i=i;save();runMock()};let sure=false;
 const fin=btn('Finish this part',()=>{const blank=10-ans.filter(x=>x!=null).length;if(blank&&!sure){sure=true;fin.textContent=`${blank} not answered. Tap again to finish.`}else finishPart()},m.i==9?'primary':'plain');
 const y=scrollY,same=asked===`${m.s}.${m.i}`;asked=`${m.s}.${m.i}`;
 show(el('div','row',btn('‹ Home',home,'plain'),el('span','mute',`Part ${m.s+1}/5 · ${name}`),clock),
  el('div','dots',...qs.map((_,i)=>btn(String(i+1),()=>go(i),(ans[i]!=null?'done ':'')+(i==m.i?'sel':'')))),
  question(q),options(q,{pick:i=>{ans[m.i]=i;go(m.i)},cls:i=>ans[m.i]===i?'sel':''}),
  m.i<9?btn('Next',()=>go(m.i+1),'primary'):null,fin);
 if(same)scrollTo(0,y);tick();timer=setInterval(tick,500)}
function results(){const m=S.mock,parts=[];
 m.parts.forEach((qs,s)=>{let ok=0;qs.forEach((q,i)=>{const right=m.ans[s][i]===q.a;if(right)ok++;record(q,right,m.sec[s]/10)});parts.push(ok)});
 const total=parts.reduce((a,b)=>a+b,0);S.mocks.push({date:new Date().toISOString().slice(0,10),parts});S.mock=null;save();
 const wrong=m.parts.flatMap((qs,s)=>qs.map((q,i)=>({q,mine:m.ans[s][i]})).filter(x=>x.mine!==x.q.a));
 show(el('h1','',`You got ${total} of 50`),...Object.values(TOPICS).map(([n],s)=>el('div','row',el('span','',n),el('b','',parts[s]+'/10'))),
  wrong.length?el('h2','','Learn from these'):el('p','','A perfect test. Amazing!'),
  ...wrong.flatMap(({q,mine})=>[question(q),options(q,{pick(){},off:()=>true,cls:i=>i==q.a?'right':i===mine?'wrong':''}),el('div','note',q.why)]),
  btn('Back to the start',home,'primary'))}

const HE={verbal:'אנלוגיות מילוליות',sentence:'השלמת משפטים',math:'חשיבה מתמטית',number:'מספרים בצורות',visual:'חשיבה חזותית'};
function parents(){const rows=Object.entries(HE).map(([k,n])=>{const s=S.stats[k];return el('div','q',el('b','',n),el('span','mute',s?`${Math.round(100*s.ok/s.n)}% נכון בניסיון ראשון · ${s.n} שאלות · בממוצע ${Math.round(s.sec/s.n)} שניות לשאלה`:'עוד לא תורגל'))});
 const weak=Object.keys(HE).filter(k=>S.stats[k]?.n>=10).sort((a,b)=>S.stats[a].ok/S.stats[a].n-S.stats[b].ok/S.stats[b].n)[0];
 let sure=false;const reset=btn('מחיקת כל ההתקדמות',()=>{if(!sure){sure=true;reset.textContent='לחיצה נוספת תמחק הכול';return}S={seen:{},stats:{},miss:[],mocks:[],mock:null};save();parents()},'plain');
 const page=el('div','',btn('חזרה',home,'plain'),el('h1','','מסך הורים'),el('p','mute','הנתונים נשמרים רק בטלפון ובדפדפן הזה.'),weak?el('div','note',`כדאי להתמקד עכשיו ב${HE[weak]}.`):null,...rows,
  S.mocks.length?el('h2','','מבחני דמה'):null,...S.mocks.slice().reverse().map(x=>el('p','',`${x.date}: ${x.parts.reduce((a,b)=>a+b,0)} מתוך 50`)),reset);
 page.dir='rtl';page.lang='he';page.style.cssText='display:flex;flex-direction:column;gap:12px';show(page)}
home();
