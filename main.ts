import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const X=c=>({e:c}),E=v=>v?.e;
const[eV,eD,eR,eN,eA,eU,eC]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(X);
const F=x=>x-x?eU:x;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const E0=-2209161600000;
const cv=s=>s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
let NL=[];
function P(s){const t=[];let m,i=0;T.lastIndex=0;NL=[];while(T.lastIndex<s.length&&(m=T.exec(s)))t.push(m);const o=v=>t[i]?.[5]===v;const b=(n,a)=>()=>{let x=n();while(t[i]&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x};const p=()=>{const u=t[i++];if(u[1])return['l',+u[1]];if(u[2])return['l',u[2].slice(1,-1).replaceAll('""','"')];if(u[3]){const w=u[3].replaceAll('$','').split(':'),a=w[0].charCodeAt(0)-64,r=+w[0].slice(1),c=w[1]?w[1].charCodeAt(0)-64:a,d=w[1]?+w[1].slice(1):r,q=[a<c?a:c,r<d?r:d,a<c?c:a,r<d?d:r];NL.push(q);return w[1]?['g',...q]:['r',a,r]}if(u[4]){const w=u[4].toUpperCase();if(!o('('))return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['w',w];const g=[];for(i++;!o(')');o(',')&&i++)g.push(d());i++;return['f',w,g]}const e=d();return i++,e};const u=()=>o('-')||o('+')?['u',t[i++][5],u()]:p();const c=()=>{let a=u();for(;o('%');i++)a=['p',a];return a};const d=b(b(b(b(b(c,'^'),'*/'),'+-'),'&'),'<>=<=');return d()}
function S(x){const A={},Y=[];for(const l of x.split('\n')){if(!l)continue;const s=l.split('\t'),f=s[1],c=s[0].charCodeAt(0)-64,r=+s[0].slice(1),m=f[0]==='=',v=A[r*32+c]={c,r,m,a:m?P(f.slice(1)):0,n:NL,v:m?undefined:cv(f),k:s[0]};if(m)Y.push(v)}
for(const v of Y){const o=new Set();for(const q of v.n)for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const y=A[r*32+c];if(y&&y.m)o.add(y)}v.o=[...o]}
for(const v of Y){const s=[...v.o],w=new Set();while(s.length){const y=s.pop();if(y===v){v.z=1;break}if(!w.has(y)){w.add(y);s.push(...y.o)}}}
const gt=(c,r)=>{const v=A[r*32+c];return!v?null:!v.m?v.v:v.z?eC:v.v??(v.v=ev(v.a)??0)};
const tn=v=>E(v)?v:v===null?0:typeof v!='string'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:eV)(N.exec(v));
const tt=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const tb=v=>typeof v=='boolean'?v:E(v)?v:v===null?!1:typeof v=='number'?!!v:(u=>u==='TRUE'?!0:u==='FALSE'?!1:eV)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=z=>typeof z=='number'?0:typeof z=='string'?'':!1;
const ord=(a,b)=>{a=a===null?df(b):a;b=b===null?df(a):b;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const cs=a=>{const q=rc(a);if(!q)return null;const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
const ns=as=>{const o=[];for(const a of as){const vs=cs(a);if(vs){for(const v of vs){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{const v=tn(ev(a));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1,k=-1;for(const x of l){k++;if(x===null||v===null||E(x)||E(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const na=(a,l,h)=>a.length>=l&&a.length<=h,gv=x=>{const v=tn(ev(x));return E(v)?v:Math.trunc(v)};
const vl=(a,l,h)=>{if(!na(a,l,h))return eV;const v=ev(a[0]);if(E(v)||v===null)return E(v)?v:eA;const q=rc(a[1]);if(!q)return eV;return[q,v]};
const ag=(a,f)=>{const x=ns(a);return E(x)?x:f(x)};
const FT={
SUM:a=>ag(a,x=>F(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):eD),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const vs=cs(x);if(vs){for(const v of vs)if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!E(tn(v))))n++}}return n},
IF:a=>{if(!na(a,2,3))return eV;const c=tb(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1},
VLOOKUP:a=>{const r=vl(a,3,4);if(E(r))return r;const q=r[0],v=r[1],c=gv(a[2]);if(E(c))return c;const p=a.length===4?tb(ev(a[3])):!0;if(E(p))return p;if(c<1)return eV;if(c>q[3]-q[1]+1)return eR;const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?eA:gt(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!na(a,2,3))return eV;const q=rc(a[0]);if(!q)return eV;let r=gv(a[1]);if(E(r))return r;let c=1;if(a.length===3){c=gv(a[2]);if(E(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return eV;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return eR;return gt(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const r=vl(a,2,3);if(E(r))return r;const q=r[0],v=r[1];let t=1;if(a.length===3){t=gv(a[2]);if(E(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return eA;const k=lk(v,cs(a[1]),t);return k<0?eA:k+1},
CONCAT:a=>{let s='';for(const x of a){for(const v of cs(x)||[ev(x)]){const t=tt(v);if(E(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{if(!na(a,1,1))return eV;const t=tt(ev(a[0]));return E(t)?t:t.length},
DATE:a=>{if(!na(a,3,3))return eV;const p=a.map(gv),e=p.find(E);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return eU;const t=y*12+m-1,yy=t/12|0,q=new Date(0);q.setUTCFullYear(yy,t-yy*12,1);const s=(q.getTime()-E0)/864e5+d-1;return Number.isFinite(s)&&s>=61&&s<=2958465?s:eU},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function sd(a,l){if(!na(a,1,2))return eV;const t=tt(ev(a[0]));if(E(t))return t;const n=a.length===2?gv(a[1]):1;if(E(n))return n;if(n<0)return eV;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(!na(a,1,1))return eV;let n=tn(ev(a[0]));if(E(n))return n;n=n|0;if(n<61||n>2958465)return eU;const d=new Date(E0+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function ev(n){switch(n[0]){case'l':return n[1];case'r':return gt(n[1],n[2]);case'g':return eV;case'w':return eN;case'u':return((x)=>E(x)?x:x?-x:0)(tn(ev(n[2])));case'p':return((x)=>E(x)?x:x/100)(tn(ev(n[1])));case'f':{const f=FT[n[1]];return f?f(n[2]):eN}case'b':return bn(n[1],ev(n[2]),ev(n[3]))}}
function bn(op,a,b){if(op[1]||'=<>'.includes(op)){if(E(a))return a;if(E(b))return b;const o=ord(a,b);return[o==0,o!=0,o<0,o>0,o<=0,o>=0][['=','<>','<','>','<=','>='].indexOf(op)]}if(op==='&'){const s=tt(a);if(E(s))return s;const t=tt(b);return E(t)?t:s+t}const x=tn(a);if(E(x))return x;const y=tn(b);if(E(y))return y;if(op==='/')return y?F(x/y):eD;if(op==='^'){if(!x&&!y)return eU;if(!x&&y<0)return eD;const p=x**y;return p!=p?eU:F(p)}return F(op==='+'?x+y:op==='-'?x-y:x*y)}
const fm=v=>E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return Y.map(v=>v.k+'\t'+fm(gt(v.c,v.r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:!0});fs.writeFileSync(O+'/'+id+'/values.txt',S(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
