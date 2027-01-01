const R=n=>Math.floor(Math.random()*n), I=(a,b)=>a+R(b-a+1), P=a=>a[R(a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function mc(q,ans,wrong){const seen=new Set([JSON.stringify(ans)]),w=[];
  for(const x of wrong){const k=JSON.stringify(x);if(!seen.has(k)){seen.add(k);w.push(x)}if(w.length==3)break}
  const o=shuffle([ans,...w]);return{...q,o,a:o.indexOf(ans)}}
function nums(q,ans,extra,unit=''){const w=shuffle(extra.filter(v=>v>0&&Number.isInteger(v)));
  for(const d of shuffle([1,-1,2,-2,3,-3,4,5,10]))if(ans+d>0)w.push(ans+d);
  return mc(q,ans+unit,w.map(v=>v+unit))}

const ABANK=ANALOGIES.split('\n').map(l=>l.split('|')), SBANK=SENTENCES.split('\n').map(l=>l.split('|'));
const analogy=i=>{const[a,b,c,d,w1,w2,w3,why]=ABANK[i];return mc({k:'verbal',g:'a'+i,t:`${a} is to ${b} as ${c.toLowerCase()} is to …`,why,hint:`Make a sentence that connects “${a}” and “${b}”, then use it for “${c}”.`},d,[w1,w2,w3])};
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
 marbles(){const x=I(3,10),n=8*x;return nums({t:`A bag has ${n} marbles. One quarter are red. Half of the rest are blue, and all the others are green. How many are green?`,why:`${2*x} are red, leaving ${6*x}. Half of those are green: ${3*x}.`},3*x,[2*x,4*x,6*x])}
};
const math=id=>({...M[id](),k:'math',g:'m:'+id,hint:H});

const seqQ=(arr,why,extra=[])=>{const ans=arr.pop();return nums({t:`${arr.join(', ')}, ?`,why},ans,extra)};
const RULES=[(a,b,k)=>a*(b+k),(a,b,k)=>k*(a+b),(a,b,k)=>a*b+k,(a,b,k)=>a*b-k,(a,b,k)=>a+b+k,(a,b,k)=>a*a-b*b+k,(a,b,k)=>(a-b)*(a-b)+k,(a,b,k)=>a*b+k*(a+b),(a,b,k)=>k*(a-b),(a,b,k)=>k*a+b,(a,b,k)=>a+k*b];
const N={
 gaps(){let v=I(1,9),d=I(1,5),s=P([2,3]),a=[v];for(let i=0;i<5;i++){v+=d;d+=s;a.push(v)}return seqQ(a,`The gaps grow by ${s} each time.`,[v-s,v+s])},
 dbl(){let m=P([2,3]),c=P([-2,-1,1,2]),v=I(3,6),a=[v];for(let i=0;i<5;i++){v=v*m+c;a.push(v)}return seqQ(a,`Each number is the one before × ${m}, then ${c>0?'+ '+c:'− '+-c}.`,[v-c,a[4]*m])},
 halve(){const c=P([2,4,6]),z=I(3,9),y=2*z-c,x=2*y-c;return seqQ([2*x,x,x+c,y,y+c,z],`Take turns: ÷ 2, then + ${c}.`,[y+2*c,2*(y+c)])},
 two(){const a=I(2,6),b=I(20,40),s=I(2,4);return seqQ([a,b,a*2,b-s,a*4,b-2*s,a*8],`Two patterns take turns: one doubles, the other goes down by ${s}.`,[b-3*s,a*6])},
 fib(){const a=[I(1,4),I(2,6)];while(a.length<7)a.push(a.at(-1)+a.at(-2));return seqQ(a,'Each number is the sum of the two before it.')},
 tri(){for(;;){const r=R(7),k=r==2?I(1,5):r==0?I(1,3):r==1?I(2,4):r==5||r==6?0:1,f=RULES[r];
   const p=[0,1,2].map(()=>{const b=I(2,6);return[b+I(1,4),b]});if(new Set(p.map(String)).size<3)continue;
   const ans=f(...p[2],k);
   // reject puzzles where another simple rule fits both examples but gives a different answer
   const clash=RULES.some(g=>{for(let j=-6;j<=8;j++)if(p.slice(0,2).every(x=>g(...x,j)===f(...x,k))&&g(...p[2],j)!==ans)return true;return false});
   if(clash||ans<1)continue;
   const why=[`a × (b + ${k})`,`${k} × (a + b)`,`a × b + ${k}`,'','',`a×a − b×b`,`(a − b) × (a − b)`][r];
   return nums({t:'Find the missing number.',tri:p.map((x,i)=>[...x,i<2?f(...x,k):'?']),why:`With top numbers a and b, the bottom is ${why}.`},ans,[p[2][0]*p[2][1],p[2][0]+p[2][1]])}}
};
const number=id=>({...N[id](),k:'number',g:'n:'+id,hint:id=='tri'?'Try the same rule on both full examples: add, multiply, then add a bit more.':'Look at the gaps. If they are messy, check every second number, or multiplying.'});

// visual cells are lists of items: {d:arrow direction 0-3} or {s:shape,f:filled}
const Ar=d=>({d:((d%4)+4)%4}), Sh=(s,f)=>({s:((s%4)+4)%4,f:f?1:0});
const clone=c=>c.map(x=>({...x}));
function near(ans){const out=[];for(let t=0;t<60;t++){const c=clone(ans),x=P(c),m=R(4);
 if(m==0&&c.length>1)c.reverse();else if(x.d!==undefined)x.d=(x.d+I(1,3))%4;else if(m==1)x.s=(x.s+I(1,3))%4;else x.f=1-x.f;out.push(c)}return out}
const vq=(q,ans)=>mc(q,ans,near(ans));
const V={
 seq(){const d=R(4),s=R(3),f=R(2),c=i=>[Ar(d+i),{s:(s+i)%3,f:(f+i)%2}];return vq({lay:'flow',cells:[0,1,2,3,4].map(c),why:'The arrow turns a quarter clockwise, three shapes repeat in order, and the shading takes turns.'},c(5))},
 swap(){const t=shuffle([0,1,2,3]),f=R(2),g=R(2),a=[Sh(t[0],f),Sh(t[1],1-f)],c=[Sh(t[2],g),Sh(t[3],1-g)],sw=x=>[{s:x[1].s,f:1-x[1].f},{s:x[0].s,f:1-x[0].f}];return vq({lay:2,cells:[a,sw(a),c],why:'The shapes swap places, and each one changes its shading.'},sw(c))},
 latin(){const t=shuffle([0,1,2,3]).slice(0,3),fl=shuffle([0,1,1]),c=(r,k)=>[Sh(t[(r+k)%3],fl[(r+k)%3])],cells=[0,1,2,3,4,5,6,7].map(i=>c(i/3|0,i%3));return vq({lay:3,cells,why:'Each row and each column has each of the three shapes once.'},c(2,2))},
 join(){const t=shuffle([0,1,2,3]),row=(a,b)=>[[Sh(a,0)],[Sh(b,1)],[Sh(a,0),Sh(b,1)]],cells=[...row(t[0],t[1]),...row(t[2],t[3]),...row(t[1],t[2])],ans=cells.pop();return vq({lay:3,cells,why:'The third box puts the first two boxes together, in order.'},ans)},
 turn(){const a=R(4),b=(a+P([1,3]))%4,c=(r,k)=>[Ar(a+r+k),Ar(b+r+k)],cells=[0,1,2,3,4].map(i=>c(i/3|0,i%3));return vq({lay:3,cells,why:'Both arrows turn a quarter clockwise at every step, across and down.'},c(1,2))},
 grow(){const d=R(4),s=R(4),f=R(2),c=i=>[Ar(d+i),...Array.from({length:i+1},(_,j)=>Sh(s,(f+j)%2))];return vq({lay:'flow',cells:[0,1,2].map(c),why:'The arrow turns clockwise and one more shape is added, with shading taking turns.'},c(3))}
};
const visual=id=>({...V[id](),k:'visual',g:'v:'+id,t:'Which one comes next?',hint:'Check one thing at a time: direction, shape, shading, position.'});

const TOPICS={verbal:['Verbal analogies',12],sentence:['Sentence completion',12],math:['Maths reasoning',18],number:['Number patterns',14],visual:['Visual reasoning',14]};
function remake(g){if(g[1]==':'){const[k,id]=g.split(':');return{m:math,n:number,v:visual}[k](id)}return(g[0]=='a'?analogy:sentence)(+g.slice(1))}
// n questions of one topic; bank questions seen least often come first
function make(kind,n,seen={}){
 if(kind=='verbal'||kind=='sentence'){const p=kind=='verbal'?'a':'s',len=(p=='a'?ABANK:SBANK).length;
  return shuffle([...Array(len).keys()]).sort((x,y)=>(seen[p+x]||0)-(seen[p+y]||0)).slice(0,n).map(i=>remake(p+i))}
 const[fn,set]={math:[math,M],number:[number,N],visual:[visual,V]}[kind];let ids=[];
 while(ids.length<n)ids.push(...shuffle(Object.keys(set)));return ids.slice(0,n).map(fn)}
