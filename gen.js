const R=n=>Math.floor(Math.random()*n), I=(a,b)=>a+R(b-a+1), P=a=>a[R(a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function mc(q,ans,wrong){const seen=new Set([JSON.stringify(ans)]),w=[];
  for(const x of wrong){const k=JSON.stringify(x);if(!seen.has(k)){seen.add(k);w.push(x)}if(w.length==3)break}
  const o=shuffle([ans,...w]);return{...q,o,a:o.indexOf(ans)}}
function nums(q,ans,extra,unit=''){const w=shuffle(extra.filter(v=>v>0&&Number.isInteger(v)));
  for(const d of shuffle([1,-1,2,-2,3,-3,4,5,10]))if(ans+d>0)w.push(ans+d);
  return mc(q,ans+unit,w.map(v=>v+unit))}

const PBANK=PAIRS.split('\n').map(l=>l.split('|')), SBANK=SENTENCES.split('\n').map(l=>l.split('|'));
const pair=p=>p.replace(':',' : ');
const analogy=i=>{const[a,b,right,w1,w2,w3,why]=PBANK[i];return mc({k:'verbal',g:'p'+i,t:`Which pair goes together in the same way as  ${a} : ${b} ?`,why,hint:`Make a sentence with “${a}” and “${b}”. Try the same sentence on each pair. The order matters.`},pair(right),[w1,w2,w3].map(pair))};
const sentence=i=>{const[s,d,w1,w2,w3,why]=SBANK[i];return mc({k:'sentence',g:'s'+i,t:s.replace(/_/g,'_____'),why,hint:'Find the clue word (because, but, so, although…). Then try each option in the whole sentence.'},d,[w1,w2,w3])};

const H='Write down what you know, then work one step at a time.';
const M={
 boxes(){const b=I(3,8),e=I(7,15),r=I(2,5)*b-I(0,b-1),left=b*e-r;return nums({t:`${b} boxes hold the same number of crayons. After ${r} crayons are removed, ${left} remain. How many were in each box at first?`,why:`${left} + ${r} = ${b*e}, and ${b*e} ÷ ${b} = ${e}.`},e,[Math.floor(left/b),e+2])},
 legs(){const g=I(3,9),c=I(3,9),n=g+c,l=4*g+2*c;return nums({t:`A farm has ${n} animals, all goats and chickens. Together they have ${l} legs. How many goats are there?`,why:`If all were chickens there would be ${2*n} legs. The ${l-2*n} extra legs make ${g} goats.`},g,[c,l-2*n,g+1])},
 price(){const p=I(3,9),k=I(2,3),b=I(2,3),n=I(2,4),t=(b*k+n)*p;return nums({t:`A book costs ${k} times as much as a pen. ${b} books and ${n} pens cost ${t} shekels. What does one book cost?`,why:`A book is ${k} pens, so this is ${b*k+n} pens. A pen costs ${p} and a book ${k*p}.`},k*p,[p,k*p+p,Math.round(t/(b+n))],' shekels')},
 share(){const x=I(3,12),n=6*x;return nums({t:`Dana has ${n} cards. She gives half to Eli, then one third of what is left to Gal. How many does Dana keep?`,why:`Half leaves ${3*x}. One third of that is ${x}, so ${2*x} remain.`},2*x,[x,3*x,4*x])},
 perim(){const l=I(9,18),w=I(3,8);return nums({t:`A rectangle is ${l} m long and its perimeter is ${2*(l+w)} m. How wide is it?`,why:`Half the perimeter is ${l+w}. ${l+w} − ${l} = ${w}.`},w,[2*w,l+w,2*(l+w)-l],' m')},
 give(){const m=I(3,12);return nums({t:`Ziv has 3 times as many beads as Maya. Ziv gives Maya ${m} beads and then they have the same number. How many did Ziv have at first?`,why:`Giving ${m} closes a gap of ${2*m}. The gap is 2 times Maya's beads, so Maya had ${m} and Ziv ${3*m}.`},3*m,[2*m,4*m,m])},
 bus(){const[a,b,l]=P([[6,8,24],[10,15,30],[12,18,36],[8,12,24],[9,12,36],[15,20,60],[6,10,30]]),f=m=>m<60?`8:${String(m).padStart(2,'0')}`:`${8+Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;return mc({t:`Two buses leave at 8:00. One returns every ${a} minutes and the other every ${b} minutes. When will they next return together?`,why:`${l} is the first number that both ${a} and ${b} divide into.`},f(l),[f(a+b),f(2*l),f(l+a),f(l-a),f(b)])},
 speed(){const s=P([10,12,15]),m=P([8,9,10,12]);return nums({t:`A train travels ${3*s} km in 30 minutes at a steady speed. How far does it go in ${m>=6?`1 hour and ${m*10-60} minutes`:`${m*10} minutes`}?`,why:`It goes ${s} km every 10 minutes, and there are ${m} lots of 10 minutes.`},s*m,[s*m-s,s*m+s,6*s],' km')},
 ages(){const s=I(4,10),d=I(2,6),y=I(2,5),t=2*s+d+2*y;return nums({t:`Ron is ${d} years older than his sister. In ${y} years their ages will add up to ${t}. How old is Ron now?`,why:`Today the ages add up to ${t} − ${2*y} = ${t-2*y}. Ron is (${t-2*y} + ${d}) ÷ 2 = ${s+d}.`},s+d,[s,s+d+y,(t+d)/2])},
 packs(){const b=I(6,9),n=I(12,19);return nums({t:`A shop sells ${b} packets of stickers. Each packet has ${n} stickers. How many stickers are there altogether?`,why:`${b} × ${n} = ${b*n}.`},b*n,[b*n-b,b*n+10,b*n-10])},
 shelves(){const s=I(4,9),n=I(12,19);return nums({t:`A library puts ${s*n} books on ${s} shelves, the same number on each. How many books are on each shelf?`,why:`${s*n} ÷ ${s} = ${n}.`},n,[n+2,n-1,n+3])},
 change(){const n=I(2,4),p=I(6,9),e=I(8,14),c=n*p+e,pay=c<50?50:100;return nums({t:`Noa buys ${n} notebooks for ${p} shekels each and a game for ${e} shekels. She pays ${pay} shekels. How much change does she get?`,why:`${n} × ${p} + ${e} = ${c}, and ${pay} − ${c} = ${pay-c}.`},pay-c,[pay-p-e,pay-n*p,c],' shekels')},
 rows(){const r=I(3,9),[d,name]=P([[2,'Half'],[3,'A third'],[4,'A quarter']]),size=P([3,4,6]),rest=r*size,away=rest/(d-1);if(!Number.isInteger(away))return M.rows();const all=rest+away;return nums({t:`There are ${all} children on a trip. ${name} of them take another bus. The others sit in rows of ${size}. How many rows do they fill?`,why:`${all} − ${away} = ${rest}, and ${rest} ÷ ${size} = ${r}.`},r,[all/size,away,r+d])},
 clock(){const h=I(8,10),m=P([20,25,35,40,45]),a=P([45,50,55]),b=P([10,15,20]),f=x=>`${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`,s=h*60+m,e=s+a+b;return mc({t:`A clock shows ${f(s)}. A lesson lasts ${a} minutes and then a break lasts ${b} minutes. When does the break end?`,why:`${a} + ${b} = ${a+b} minutes after ${f(s)} is ${f(e)}.`},f(e),[f(e-60),f(s+a),f(e+10),f(e-5),f(e+60)])},
 weigh(){const u=P([20,30,40,50]),k=I(2,4),apple=2*u,orange=3*u;return nums({t:`Two oranges weigh as much as three apples. ${2*k} oranges weigh ${2*k*orange} grams. How much does one apple weigh?`,why:`2 oranges weigh ${2*orange} g. That equals 3 apples, so one apple is ${apple} g.`},apple,[orange,2*orange,u],' g')},
 ratio(){const x=I(5,14);return nums({t:`Three friends have ${6*x} cards altogether. Gal has twice as many as Eli, and Tom has three times as many as Eli. How many cards does Tom have?`,why:`Eli is 1 part, Gal 2 and Tom 3: 6 parts. One part is ${x}, so Tom has ${3*x}.`},3*x,[x,2*x,4*x])},
 ribbon(){const p=I(6,15),c=P([6,9,12,15]),n=P([3,4]),left=p*n+c;return nums({t:`A ribbon is ${2*left} cm long. Half is cut off. Then ${c} cm more is cut off. The rest is cut into ${n} equal pieces. How long is each piece?`,why:`Half is ${left}. ${left} − ${c} = ${p*n}, and ${p*n} ÷ ${n} = ${p}.`},p,[Math.round(left/n),p+c,p+4],' cm')},
 marbles(){const x=I(3,10),n=8*x;return nums({t:`A bag has ${n} marbles. One quarter are red. Half of the rest are blue, and all the others are green. How many are green?`,why:`${2*x} are red, leaving ${6*x}. Half of those are green: ${3*x}.`},3*x,[2*x,4*x,6*x])}
};
const math=id=>({...M[id](),k:'math',g:'m:'+id,hint:H});

const seqQ=(arr,why,extra=[])=>{const ans=arr.pop();return nums({t:`${arr.join(', ')}, ?`,why},ans,extra)};
const RULES=[(a,b,k)=>a*(b+k),(a,b,k)=>k*(a+b),(a,b,k)=>a*b+k,(a,b,k)=>a*b-k,(a,b,k)=>a+b+k,(a,b,k)=>a*a-b*b+k,(a,b,k)=>(a-b)*(a-b)+k,(a,b,k)=>a*b+k*(a+b),(a,b,k)=>k*(a-b),(a,b,k)=>k*a+b,(a,b,k)=>a+k*b,(a,b,k)=>a/b+k];
const N={
 gaps(){let v=I(1,9),d=I(1,5),s=P([2,3]),a=[v];for(let i=0;i<5;i++){v+=d;d+=s;a.push(v)}return seqQ(a,`The gaps grow by ${s} each time.`,[v-s,v+s])},
 dbl(){let m=P([2,3]),c=P([-2,-1,1,2]),v=I(3,6),a=[v];for(let i=0;i<5;i++){v=v*m+c;a.push(v)}return seqQ(a,`Each number is the one before × ${m}, then ${c>0?'+ '+c:'− '+-c}.`,[v-c,a[4]*m])},
 halve(){const c=P([2,4,6]),z=I(3,9),y=2*z-c,x=2*y-c;return seqQ([2*x,x,x+c,y,y+c,z],`Take turns: ÷ 2, then + ${c}.`,[y+2*c,2*(y+c)])},
 two(){const a=I(2,6),b=I(20,40),s=I(2,4);return seqQ([a,b,a*2,b-s,a*4,b-2*s,a*8],`Two patterns take turns: one doubles, the other goes down by ${s}.`,[b-3*s,a*6])},
 fib(){const a=[I(1,4),I(2,6)];while(a.length<7)a.push(a.at(-1)+a.at(-2));return seqQ(a,'Each number is the sum of the two before it.')},
 tri(){const[p,k,r,ans]=ruled([0,1,2,5,6,11]);return nums({t:'Find the missing number.',tri:p,why:`With top numbers a and b, the bottom is ${says(r,k)}.`},ans,[p[2][0]*p[2][1],p[2][0]+p[2][1]])},
 table(){const[p,k,r,ans]=ruled([0,2,3,9]);return nums({t:'The same rule works in every row. Find the missing number.',rows:p,why:`In each row, with first numbers a and b, the last is ${says(r,k)}.`},ans,[p[2][0]*p[2][1],ans+p[2][0]])},
 cross(){for(;;){const r=R(3),p=[0,1,2].map(()=>{const t=I(7,12),b=I(2,t-2),l=I(2,5),q=I(3,8);return[t,q,b,l]}),f=CROSS[r];
   if(CROSS.some(g=>p.slice(0,2).every(x=>g(...x)===f(...x))&&g(...p[2])!==f(...p[2])))continue;
   const ans=f(...p[2]);return nums({t:'Find the number in the middle.',cross:p.map((x,i)=>[...x,i<2?f(...x):'?']),why:['Add all four outer numbers.','Add top, right and bottom, then take away left.','(top − bottom) × (right + left).'][r]},ans,[p[2].reduce((a,b)=>a+b,0),ans+2*p[2][3]])}},
 square(){const mul=R(2),p=shuffle([2,3,4,5,6,7,8,9]).slice(0,3).map(k=>{const a=I(3,6),b=a+I(2,8),n=mul?2+k%4:k;return mul?[a,b,a*n,b*n]:[a,b,a+n,b+n]});
   const last=p[2],ans=last[3];return nums({t:'Each group of four follows the same kind of rule. Find the missing number.',box:p.map((x,i)=>i<2?x:[...x.slice(0,3),'?']),why:mul?'In each group, both bottom numbers are the top numbers times the same number.':'In each group, the same number is added to both top numbers.'},ans,mul?[last[1]+last[2]-last[0],ans+last[1]]:[last[1]*2,ans+2])}
};
const CROSS=[(t,r,b,l)=>t+r+b+l,(t,r,b,l)=>t+r+b-l,(t,r,b,l)=>(t-b)*(r+l)];
const says=(r,k)=>({0:`a × (b + ${k})`,1:`${k} × (a + b)`,2:`a × b + ${k}`,3:`a × b − ${k}`,5:`a×a − b×b`,6:'(a − b) × (a − b)',9:`${k} × a + b`,11:k==0?'a ÷ b':`a ÷ b + ${k}`}[r]);
// three examples for one of the allowed rules; rejects puzzles where another simple rule fits both examples but answers differently
function ruled(allowed){for(;;){const r=P(allowed),k=r==2||r==3?I(1,5):r==0?I(1,3):r==1||r==9?I(2,4):r==11?I(0,2):0,f=RULES[r];
  const p=[0,1,2].map(()=>{const b=I(2,6);return r==11?[b*I(2,6),b]:[b+I(1,4),b]});if(new Set(p.map(String)).size<3)continue;
  const ans=f(...p[2],k);if(ans<1)continue;
  const clash=RULES.some(g=>{for(let j=-6;j<=8;j++)if(p.slice(0,2).every(x=>g(...x,j)===f(...x,k))&&g(...p[2],j)!==ans)return true;return false});
  if(!clash)return[p.map((x,i)=>[...x,i<2?f(...x,k):'?']),k,r,ans]}}
const number=id=>({...N[id](),k:'number',g:'n:'+id,hint:['tri','table','cross','square'].includes(id)?'Find a rule for the first example, then check that it also works for the second.':'Look at the gaps. If they are messy, check every second number, or multiplying.'});

// visual cells are lists of items: {d:arrow direction 0-3} or {s:shape,f:filled}
const Ar=d=>({d:((d%4)+4)%4}), Sh=(s,f)=>({s:((s%4)+4)%4,f:f?1:0});
const clone=c=>c.map(x=>({...x}));
function near(ans){const out=[];for(let t=0;t<60;t++){const c=clone(ans),x=P(c),m=R(4);
 if(x.p!==undefined){if(m<2)x.p=x.p+(x.p<8&&(m||x.p<4)?1:-1);else x.f=(x.f+m-1)%3}
 else if(x.dot!==undefined){if(m<2)x.dot=(x.dot+I(1,3))%4;else if(m==2)x.s=(x.s+I(1,3))%4;else x.f=1-x.f}
 else if(m==0&&c.length>1)c.reverse();else if(x.d!==undefined)x.d=(x.d+I(1,3))%4;else if(m==1)x.s=(x.s+I(1,3))%4;else x.f=1-x.f;out.push(c)}return out}
const vq=(q,ans)=>mc(q,ans,near(ans));
const V={
 seq(){const d=R(4),s=R(3),f=R(2),c=i=>[Ar(d+i),{s:(s+i)%3,f:(f+i)%2}];return vq({lay:'flow',cells:[0,1,2,3,4].map(c),why:'The arrow turns a quarter clockwise, three shapes repeat in order, and the shading takes turns.'},c(5))},
 swap(){const t=shuffle([0,1,2,3]),f=R(2),g=R(2),a=[Sh(t[0],f),Sh(t[1],1-f)],c=[Sh(t[2],g),Sh(t[3],1-g)],sw=x=>[{s:x[1].s,f:1-x[1].f},{s:x[0].s,f:1-x[0].f}];return vq({lay:2,cells:[a,sw(a),c],why:'The shapes swap places, and each one changes its shading.'},sw(c))},
 latin(){const t=shuffle([0,1,2,3]).slice(0,3),fl=shuffle([0,1,1]),c=(r,k)=>[Sh(t[(r+k)%3],fl[(r+k)%3])],cells=[0,1,2,3,4,5,6,7].map(i=>c(i/3|0,i%3));return vq({lay:3,cells,why:'Each row and each column has each of the three shapes once.'},c(2,2))},
 join(){const t=shuffle([0,1,2,3]),row=(a,b)=>[[Sh(a,0)],[Sh(b,1)],[Sh(a,0),Sh(b,1)]],cells=[...row(t[0],t[1]),...row(t[2],t[3]),...row(t[1],t[2])],ans=cells.pop();return vq({lay:3,cells,why:'The third box puts the first two boxes together, in order.'},ans)},
 turn(){const a=R(4),b=(a+P([1,3]))%4,c=(r,k)=>[Ar(a+r+k),Ar(b+r+k)],cells=[0,1,2,3,4].map(i=>c(i/3|0,i%3));return vq({lay:3,cells,why:'Both arrows turn a quarter clockwise at every step, across and down.'},c(1,2))},
 grow(){const d=R(4),s=R(4),f=R(2),c=i=>[Ar(d+i),...Array.from({length:i+1},(_,j)=>Sh(s,(f+j)%2))];return vq({lay:'flow',cells:[0,1,2].map(c),why:'The arrow turns clockwise and one more shape is added, with shading taking turns.'},c(3))},
 sides(){const f=R(3),c=i=>[{p:3+i,f:(f+i)%3}];return vq({lay:'flow',cells:[0,1,2,3].map(c),why:'Each shape has one more side, and the shading repeats: white, black, grey.'},c(4))},
 dot(){const d=R(4),s=R(4),f=R(2),c=i=>[{s:(s+i)%4,f:(f+i)%2,dot:(d+i)%4}];return vq({lay:'flow',cells:[0,1,2,3].map(c),why:'The dot moves a quarter turn clockwise, the shape changes in order and the shading takes turns.'},c(4))},
 dots(){const f=R(2),c=n=>Array.from({length:n},(_,i)=>Sh(0,(f+n-1-i)%2));return vq({lay:'flow',cells:[1,2,3].map(c),why:'A circle is added on the left each time, and the shading takes turns.'},c(4))},
 diag(){const s=R(4),f=R(2),c=i=>[Sh(s+i,f+i&1)];return vq({lay:3,cells:[0,1,2,3,4,5,6,7].map(i=>c((i/3|0)+i%3)),why:'Each row starts one step later in the same order of shapes, and the shading takes turns.'},c(4))},
 patch(){let tile;do tile=Array.from({length:9},()=>R(3));while(new Set(tile).size<3);
  const grid=Array.from({length:6},(_,y)=>Array.from({length:6},(_,x)=>tile[y%3*3+x%3])),[w,h]=P([[3,2],[2,3]]),x=R(7-w),y=R(7-h);
  const cut=Array.from({length:h},(_,j)=>grid[y+j].slice(x,x+w).join('')),ans=cut.join('/'),wrong=[];
  while(wrong.length<20){const c=cut.map(r=>r.split(''));for(let n=I(1,2);n>0;n--){const j=R(h),i=R(w);c[j][i]=(+c[j][i]+I(1,2))%3}wrong.push(c.map(r=>r.join('')).join('/'))}
  return mc({patch:{grid,x,y,w,h},t:'Which piece fills the gap?',why:'The pattern repeats every 3 squares, across and down. Find the same place somewhere else.'},ans,wrong)}
};
const visual=id=>({t:'Which one comes next?',hint:'Check one thing at a time: direction, shape, shading, position.',...V[id](),k:'visual',g:'v:'+id});

const TOPICS={verbal:['Verbal analogies',12],sentence:['Sentence completion',12],math:['Maths reasoning',18],number:['Numbers in figures',14],visual:['Visual reasoning',14]};
function remake(g){if(g[1]==':'){const[k,id]=g.split(':');return{m:math,n:number,v:visual}[k](id)}return(g[0]=='p'?analogy:sentence)(+g.slice(1))}
// n questions of one topic; bank questions seen least often come first
// test=true: sentences with two gaps only, as in the real sections
function make(kind,n,seen={},test=false){
 if(kind=='verbal'||kind=='sentence'){const p=kind=='verbal'?'p':'s',len=(p=='p'?PBANK:SBANK).length;
  const pool=[...Array(len).keys()].filter(i=>p=='p'||!test||SBANK[i][0].split('_').length>2);
  return shuffle(pool).sort((x,y)=>(seen[p+x]||0)-(seen[p+y]||0)).slice(0,n).map(i=>remake(p+i))}
 const cycle=(keys,m)=>{const ids=[];while(ids.length<m)ids.push(...shuffle(keys.slice()));return ids.slice(0,m)};
 // numbers: mostly figures, with a few number sequences
 if(kind=='number'){const figs=['tri','table','cross','square'],s=Math.round(n/5);
  return shuffle([...cycle(figs,n-s),...cycle(Object.keys(N).filter(k=>!figs.includes(k)),s)]).map(number)}
 const[fn,set]={math:[math,M],visual:[visual,V]}[kind];return cycle(Object.keys(set),n).map(fn)}
