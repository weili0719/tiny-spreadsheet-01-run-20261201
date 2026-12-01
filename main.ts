import{readFileSync as a,readdirSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,W,X,Y,Z,T,S]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const j=v=>v&&typeof v=='object'&&typeof v.e=='string';
const f=x=>isFinite(x)?x:T;
const NR=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/;
const tn=v=>{if(typeof v!='string')return typeof v=='number'?v:v==null?0:j(v)?v:+v;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):V;};
const tt=v=>typeof v=='string'?v:v==null?'':j(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const tb=v=>{if(typeof v!='string')return typeof v=='boolean'?v:j(v)?v:v==null?!1:!!v;return{TRUE:!0,FALSE:!1}[v.toUpperCase()]??V;};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const d0=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const ord=(a,b)=>{a??=d0(b);b??=d0(a);const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;return x==1?(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0:a<b?-1:a>b?1:0;};
const TR=/\d+\.?\d*|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?(?![\w.(])|\w[\w.]*|<>|<=|>=|[-+*/^&=<>%(),]/g;
const RF=/^\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?$/;
function parse(g,rs){const t=g.match(TR);let i=0;
const o=v=>t[i]==v;
const z=v=>{if(!o(v))throw 0;i++;};
const b=(n,p)=>()=>{let a=n();while(p.includes(t[i]))a=['B',t[i++],a,n()];return a;};
const q2=v=>[v.charCodeAt(0)-64,+v.slice(1)];
const p=()=>{const y=t[i++];if(y===undefined)throw 0;if(/^\d/.test(y))return+y;if(y[0]=='"')return y.slice(1,-1).replaceAll('""','"');
if(RF.test(y)){const s=y.replaceAll('$','').split(':');if(!s[1]){const a=q2(s[0]),n=['R',...a,...a];rs.push(n);return n;}const a=q2(s[0]),e=q2(s[1]),n=['G',Math.min(a[0],e[0]),Math.min(a[1],e[1]),Math.max(a[0],e[0]),Math.max(a[1],e[1])];rs.push(n);return n;}
if(y=='('){const e=c();z(')');return e;}
const W=y.toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(c());if(o(','))i++;else break;}z(')');return['F',W,a];}return{TRUE:!0,FALSE:!1}[W]??['N',W];};
const u=()=>{if(o('-')||o('+'))return['U',t[i++],u()];return p();};
const h=()=>{let a=u();for(;o('%');i++)a=['P',,a];return a;};
const c=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce((n,p)=>b(n,p),h);
const r=c();if(i<t.length)throw 0;return r;}
const K=s=>s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
for(const id of b(I)){
const txt=a(I+'/'+id+'/workbook.txt','utf8'),at={};
for(const line of txt.split('\n').filter(Boolean)){
const[ref,ct]=line.split('\t'),cell={ref,rs:[],c:ref.charCodeAt(0)-64,r:+ref.slice(1),f:ct[0]=='='};
if(cell.f)cell.ast=parse(ct.slice(1),cell.rs);else cell.val=K(ct);
at[cell.r*32+cell.c]=cell;}
const vs=Object.values(at),fs=vs.filter(x=>x.f);
for(const x of fs){const s=[];for(const n of x.rs)for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.push(g);x.dp=s;}
const C=new Set();
for(const x of fs){const s=[x],st=[...x.dp];while(st.length){const y=st.pop();if(y===x){C.add(x);break;}if(s.includes(y))continue;s.push(y);st.push(...y.dp);}}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.val;if(C.has(x))return S;return x.val??(x.val=e(x.ast)??0);};
const R=n=>typeof n[1]=='number'?n[0]=='G'?n:['G',...n.slice(1)]:null;
const G=n=>{const o=[];for(let r=n[2],c;r<=n[4];r++)for(c=n[1];c<=n[3];c++)o.push(cv(c,r));return o;};
const D=(v,l,t)=>{let z=-1,k=0;for(const x of l){if(x!=null&&!j(x)&&typeof x==typeof v){const o=ord(x,v);if(t==0){if(o==0)return k;}else if(t==1?o<=0:o>=0)z=k;else break;}k++;}return z;};
const H=v=>j(v)?v:Math.trunc(v);
const Q=x=>H(tn(e(x)));
const B=(x,l)=>{const t=tt(e(x[0]));if(j(t))return t;const n=Q(x[1]??1);if(j(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n);};
const P=(x,k)=>{let n=tn(e(x[0]));if(j(n))return n;n=H(n);if(n<61||n>2958465)return T;const g=new Date((n-25569)*864e5);return g['getUTC'+['FullYear','Month','Date'][k]]()+(k&1);};
const z=(x,g)=>{const o=[];for(const a of x){const q=R(a);if(q){for(const v of G(q)){if(j(v))return v;if(typeof v=='number')o.push(v);}}else{const v=tn(e(a));if(j(v))return v;o.push(v);}}return g(o);};
const E=(g,l,h)=>x=>x.length<l||x.length>h?V:g(x);
const A=k=>E(x=>P(x,k),1,1);
const U={
SUM:x=>z(x,v=>f(v.reduce((s,y)=>s+y,0))),
AVERAGE:x=>z(x,v=>v.length?f(v.reduce((s,y)=>s+y,0)/v.length):W),
MIN:x=>z(x,v=>v.length?Math.min(...v):0),
MAX:x=>z(x,v=>v.length?Math.max(...v):0),
COUNT:x=>{let n=0;for(const a of x){const q=R(a);if(q){for(const v of G(q))if(typeof v=='number')n++;continue;}const v=e(a);n+=v===+v||typeof v=='boolean'||typeof v=='string'&&NR.test(v)?1:0;}return n;},
IF:E(x=>{const c=tb(e(x[0]));if(j(c))return c;return c?e(x[1]):x.length==3?e(x[2]):false;},2,3),
VLOOKUP:E(x=>{const v=e(x[0]);if(j(v))return v;if(v==null)return Z;const q=R(x[1]);if(!q)return V;const c=Q(x[2]);if(j(c))return c;const p=x[3]===undefined||tb(e(x[3]));if(j(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return X;const k=D(v,G(['G',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return Z;return cv(q[1]+c-1,q[2]+k);},3,4),
INDEX:E(x=>{const q=R(x[0]);if(!q)return V;let r=Q(x[1]);if(j(r))return r;let c=x.length==3?Q(x[2]):1;if(j(c))return c;if(x.length<3&&q[2]==q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return X;return cv(q[1]+c-1,q[2]+r-1);},2,3),
MATCH:E(x=>{const v=e(x[0]);if(j(v))return v;if(v==null)return Z;const q=R(x[1]);if(!q)return V;let t=x.length==3?Q(x[2]):1;if(j(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return Z;const k=D(v,G(q),t);return k<0?Z:k+1;},2,3),
CONCAT:x=>{let s='';for(const a of x){const q=R(a);for(const v of q?G(q):[e(a)]){const t=tt(v);if(j(t))return t;s+=t;}}return s;},
LEFT:E(x=>B(x,1),1,2),
RIGHT:E(x=>B(x,0),1,2),
LEN:E(x=>{const t=tt(e(x[0]));return j(t)?t:t.length;},1,1),
DATE:E(x=>{const p=[];for(const a of x){const v=Q(a);if(j(v))return v;p.push(v);}const[y,m,d]=p;if(y<1900||y>9999)return T;const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465||s!=s?T:s;},3,3),
YEAR:A(0),
MONTH:A(1),
DAY:A(2),
};
const e=n=>{
if(!Array.isArray(n))return n;
switch(n[0]){
case 'R':return cv(n[1],n[2]);
case 'G':return V;
case 'N':return Y;
case 'U':{const v=e(n[2]),x=tn(v);return n[1]=='+'?v:j(x)?x:-x||0;}
case 'P':{const x=tn(e(n[2]));return j(x)?x:x/100;}
case 'F':{return(U[n[1]]||(()=>Y))(n[2]);}
case 'B':{
const op=n[1],a=e(n[2]),b=e(n[3]);
if(op=='&'){const s=tt(a),t=tt(b);return j(s)?s:j(t)?t:s+t;}
if('<>=<='.includes(op)){if(j(a))return a;if(j(b))return b;const o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=tn(a);if(j(x))return x;const y=tn(b);if(j(y))return y;
if(op!='^')return{'+':f(x+y),'-':f(x-y),'*':f(x*y),'/':y==0?W:f(x/y)}[op];
if(x==0)return y==0?T:y<0?W:0;
const p=Math.pow(x,y);
return p!=p?T:f(p);}
}};
d(O+'/'+id,{recursive:!0});
c(O+'/'+id+'/values.txt',vs.filter(x=>x.f).map(x=>{const v=cv(x.c,x.r);return x.ref+'\t'+(j(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?'"'+v+'"':v||0)+'\n';}).join(''));
}
