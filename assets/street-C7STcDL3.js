import{ag as as,ah as te,ai as Z,aj as Be,ak as Re,al as ro,am as ao,h as ge,an as Ps,T as qe,o as rs,ao as is,ap as ht,a0 as pt,j as Ss,a1 as Bt,aq as ns,ar as Cs,as as Ls,at as Ts,au as As,av as Us,aw as Vs,ax as yo,ay as Es,d as _e,az as it,aA as nt,b as xe,aB as lt,i as de,aC as Hs,aD as Fs,S as jt,aE as me,aF as _,aG as Qo,aH as Ns,aI as Rs,aJ as Kt,aK as Gs,aL as Os,aM as Is,aN as Ds,aO as $s,aP as _s,aQ as Ws,aR as Bs,aS as js,aT as Ks,aU as Yt,aV as Ys,c as Js}from"./index-C1zGZjjY.js";const L={plain:0,ground:1,facade:2,roof:3,sign:4,poster:5,lamp:6,cloth:7,leaf:8,goods:9,gloss:10,shop:11,ticker:12},Qs=o=>[16,8,0].map(t=>((o>>t&255)/255)**2.2);function le(){const o=[],t=[];let h={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0};const x=(r,c,f,s)=>{const u=Qs(h.colour);return o.push(...r,...c,f,s,...u,h.glow,h.kind,h.seed,h.sway,h.extra),o.length/16-1},w={use(r){return h={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0,...r},w},quad(r,c,f,s,u=[0,0,1,1]){const a=[c[0]-r[0],c[1]-r[1],c[2]-r[2]],e=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],i=[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],p=Math.hypot(...i)||1,n=i.map(v=>v/p),l=[x(r,n,u[0],u[1]),x(c,n,u[2],u[1]),x(f,n,u[2],u[3]),x(s,n,u[0],u[3])];return t.push(l[0],l[1],l[2],l[0],l[2],l[3]),w},box([r,c,f],[s,u,a],e=0){const i=Math.cos(e),p=Math.sin(e),n=(l,v,g)=>[r+l*s/2*i+g*a/2*p,c+v*u/2,f-l*s/2*p+g*a/2*i];return w.quad(n(-1,-1,1),n(1,-1,1),n(1,1,1),n(-1,1,1)).quad(n(1,-1,-1),n(-1,-1,-1),n(-1,1,-1),n(1,1,-1)),w.quad(n(1,-1,1),n(1,-1,-1),n(1,1,-1),n(1,1,1)).quad(n(-1,-1,-1),n(-1,-1,1),n(-1,1,1),n(-1,1,-1)),w.quad(n(-1,1,1),n(1,1,1),n(1,1,-1),n(-1,1,-1))},turned([r,c,f],s,u=10,a=1){const e=o.length/16;return s.forEach(([i,p],n)=>{const[l,v]=s[Math.max(0,n-1)],[g,b]=s[Math.min(s.length-1,n+1)],d=Math.hypot(b-v,g-l)||1,q=(b-v)/d,M=(l-g)/d;for(let T=0;T<=u;T++){const H=T/u*Math.PI*2;if(x([r+Math.cos(H)*i,c+p,f+Math.sin(H)*i*a],[Math.cos(H)*q,M,Math.sin(H)*q],T/u,n/(s.length-1)),n&&T){const E=e+n*(u+1)+T;t.push(E-u-2,E-1,E,E-u-2,E,E-u-1)}}}),w},wire(r,c,f=.05){w.quad([r[0],r[1]-f,r[2]],[c[0],c[1]-f,c[2]],[c[0],c[1]+f,c[2]],[r[0],r[1]+f,r[2]]);const s=c[0]-r[0],u=c[2]-r[2],a=Math.hypot(s,u)||1,e=-u/a*f,i=s/a*f;return w.quad([r[0]-e,r[1],r[2]-i],[c[0]-e,c[1],c[2]-i],[c[0]+e,c[1],c[2]+i],[r[0]+e,r[1],r[2]+i])},mark:()=>[o.length,t.length],back([r,c]){o.length=r,t.length=c},build:()=>({data:new Float32Array(o),indices:new Uint32Array(t)})};return w}function Xs(o,t){const{data:h,indices:x}=o,w=x.length/3,r=new Float32Array(w);for(let s=0;s<w;s++){const[u,a,e]=[0,1,2].map(i=>x[s*3+i]*16);r[s]=Math.hypot(...[0,1,2].map(i=>(h[u+i]+h[a+i]+h[e+i])/3-t[i]))}const c=Array.from(r.keys()).sort((s,u)=>r[s]-r[u]||s-u),f=new Uint32Array(x.length);return c.forEach((s,u)=>f.set(x.subarray(s*3,s*3+3),u*3)),{...o,indices:f}}const Pe=5527647,vt=1776674,Ne={x:24.5,y:10.3,z:19.5};function Zs(o){const t=[],h=[],x=[],w=[],r=[],c=[],f=(e,i)=>e+(i-e)*o(),s=e=>e[Math.floor(o()*e.length)],u=le();return{m:u,random:o,between:f,pick:s,forget:e=>{const i=[t,h,x,w,r,c],p=i.map(l=>l.length),n=u.mark();e(),u.back(n),i.forEach((l,v)=>{l.length=p[v]})},lights:t,vents:h,blocks:x,guests:w,lurkers:r,counters:c}}const se={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function ea(o){const t=le(),h=[],x=([c,f,s],u,a,e,i,p,n=0)=>{const l=o[0]-c,v=o[2]-s,g=Math.hypot(l,v),b=l/g,d=v/g,q=Math.cos(e),M=Math.sin(e),T=[d,0,-b],H=[-b*M,q,-d*M],E=[b*q,M,d*q],S=(A,P)=>[0,1,2].map(m=>[c,f,s][m]+T[m]*(A-.5)*u+H[m]*P*a+E[m]*n);for(let A=0;A<i;A++)for(let P=0;P<i;P++){const m=A/i,k=(A+1)/i,V=P/i,C=(P+1)/i,N=Y=>p[0]+(p[2]-p[0])*Y,G=Y=>p[1]+(p[3]-p[1])*Y;t.quad(S(m,V),S(k,V),S(k,C),S(m,C),[N(m),G(V),N(k),G(C)])}},w=[0,0,1,1],r=(c,f,s,u,a,e,i,p)=>t.use({kind:se.beam,colour:i,seed:p}).turned([c,f,s],[[u,0],[(u+a)/2,e/2],[a,e]],28);r(38,.1,0,2.2,10,13,16730800,.11),t.use({kind:se.face,colour:16734900,seed:.11,sway:4}),x([39.5,4,2],25.5,22.6,.5,40,w);for(let c=0;c<4;c++)t.use({kind:se.word,colour:5955839,seed:.13,extra:c}),x([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],c*.22);h.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),r(-40,.1,0,1.6,6,9,4915160,.37),t.use({kind:se.hand,colour:8060902,seed:.37,sway:3.5}),x([-40,2.4,0],24,24,.42,32,w);for(let c=0;c<4;c++)t.use({kind:se.word,colour:16765024,seed:.41,extra:c}),x([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],c*.2);h.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),t.use({kind:se.chef,colour:16756832,seed:.29,sway:1.6}),x([Ne.x,Ne.y+2.6,Ne.z],9.4,10.4,.38,24,w),r(Ne.x,Ne.y+2.55,Ne.z,1.6,3.4,5,16752704,.29);{const{x:c,y:f,z:s}=as,u=16730764;t.use({kind:se.beam,colour:u,seed:.52,extra:1}).turned([c,f+.7,s],[[1.5,0],[3,6],[4.6,12]],28),t.use({kind:se.dancer,colour:u,seed:.52}),x([c,f+2,s],11.45,14.5,.38,1,w),h.push({x:c,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:c,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let a=0;a<4;a++)t.use({kind:se.sky,colour:16770752,seed:a/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([c,f,s,u,a])=>{const e=[5810431,16730736,13623551,10119935][u];for(let i=0;i<5;i++)t.use({kind:se.word,colour:e,seed:a,extra:i}),x([c,f,s],4.2,12.1,.3,1,[u/4,1,(u+1)/4,800/1536],i*.24);h.push({x:c,z:s+2,r:12,colour:e,power:.6,seed:a})});for(const c of[0,.5]){const u=[];for(let e=0;e<=30;e++){const i=e/30,p=4.6-i*8.6,n=1.25*Math.sin(Math.PI*Math.min(1,i*.93+.055)**.62)**.85+.05,l=n*1.08,v=n*.82;u.push(Array.from({length:17},(g,b)=>{const d=b/16*Math.PI*2;return[p,Math.cos(d)*l,Math.sin(d)*v]}))}t.use({kind:se.koi,colour:16740400,seed:c});for(let e=0;e<30;e++)for(let i=0;i<16;i++)t.quad(u[e+1][i],u[e][i],u[e][i+1],u[e+1][i+1],[(e+1)/30,i/16,e/30,(i+1)/16]);t.use({kind:se.fin,colour:16751200,seed:c});const a=(e,i,p,n)=>{for(let l=0;l<6;l++){const v=(g,b,d)=>[g[0]+(b[0]-g[0])*d,g[1]+(b[1]-g[1])*d,g[2]+(b[2]-g[2])*d];t.quad(v(e,i,l/6),v(e,i,(l+1)/6),v(n,p,(l+1)/6),v(n,p,l/6),[0,l/6,1,(l+1)/6])}};a([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),a([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),a([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const e of[-1,1])a([2.4,-.35,e*.75],[1.4,-.4,e*.8],[-.4,-.7,e*3],[1.3,-.6,e*3.1])}h.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let c=0;c<18;c++)for(const f of[-1,1])t.use({kind:se.moth,colour:c%3?16765498:7012330,seed:c/18,extra:f}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return t.use({kind:se.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...t.build(),spills:h}}const io=12,oa=18,B={w:2304,h:2048,tall:768,wide:192,ticker:1920},ct=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],ut=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function ta({m:o,random:t,between:h,pick:x,lights:w,vents:r}){function c(e,i,p,n,l,v=Math.floor(t()*io)){const g=n*.25,b=t(),d=ut[v%12],q=v/io,M=[q,B.tall/B.h,q+1/io,0],T=3.1;o.use({colour:vt}).box([e,i,p],l==="z"?[g+.16,n+.16,.3]:[.3,n+.16,g+.16]),o.use({kind:L.sign,glow:T,seed:b}),l==="z"?o.quad([e-g/2,i-n/2,p+.17],[e+g/2,i-n/2,p+.17],[e+g/2,i+n/2,p+.17],[e-g/2,i+n/2,p+.17],M):o.quad([e-.17,i-n/2,p-g/2],[e-.17,i-n/2,p+g/2],[e-.17,i+n/2,p+g/2],[e-.17,i+n/2,p-g/2],M),w.push({x:l==="z"?e:e-2,z:l==="z"?p+2:p,r:n*1.05+1.5,colour:d,power:.36,high:!0,seed:b},{x:l==="z"?e:e-3,z:l==="z"?p+3:p,r:9,colour:d,power:.28*Math.max(.15,1-i/26),seed:b})}let f=[];const s=()=>{if(!f.length){f=ct.map((e,i)=>i);for(let e=f.length-1;e>0;e--){const i=Math.floor(t()*(e+1));[f[e],f[i]]=[f[i],f[e]]}}return f.pop()};function u(e,i,p){const n=s(),l=ct[n],v=t(),g=4.5,b=n>13,d=(S,A,P)=>i==="z"?[S,A,P]:[P,A,S];o.use({kind:L.shop,colour:l.light||3158840,seed:n+v*.98,glow:1,extra:g}).quad(e(0,0,.1),e(g,0,.1),e(g,3.45,.1),e(0,3.45,.1),[0,0,g,3.45]),o.use({colour:x([3813418,2830390,4861738,3095094]),seed:v}).box(e(-.12,1.9,.2),d(.26,3.8,.4)).box(e(g/2,3.52,.3),d(g+.2,.16,.6));const q=Math.floor(n/3),M=n%3/3,T=(B.tall+q*B.wide)/B.h,H=.22;if(o.use({kind:L.sign,glow:b?.12:2.5,seed:b?.5:v}).quad(e(.05,3.62,.34),e(g-.05,3.62,.34),e(g-.05,4.75,.34-H),e(.05,4.75,.34-H),[M,T+B.wide/B.h,M+1/3,T]),l.power){const[S,,A]=e(g/2,0,1.7);w.push({x:S,z:A,r:6.2,colour:l.light,power:l.power,seed:b?.5:v})}const E=(S,A,P,m)=>{for(let k=0;k<=S;k++)o.use({kind:L.lamp,colour:A[k%A.length],glow:5,extra:5,seed:k/6%1}).box(e(g*k/S,P,m),[.15,.15,.15])};if(n===0){for(let m=0;m<5;m++)o.use({kind:L.cloth,colour:9382430,sway:1,seed:t()}).quad(e(.5+m*.72,2.3,.55),e(1.16+m*.72,2.3,.55),e(1.16+m*.72,3.3,.5),e(.5+m*.72,3.3,.5));const[S,A,P]=e(g-.5,5.2,.7);r.push({x:S,y:A,z:P,size:1.7,rise:9,warm:1,market:!1}),o.use({colour:Pe}).box([S,4.4,P],[.4,1.9,.4])}else if(n===1)E(14,[16765503,16727406,3528447],3.5,.65),E(14,[16727406,3528447,16765503],4.85,.3);else if(n===2)for(let S=0;S<3;S++)o.use({colour:16759088,kind:L.lamp,glow:1.6}).turned(e(.5+S%2*.5+(S===2?-.25:0),S===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(n===3||n===4){const S=n===3?16722474:2817930,A=e(g-.4,5.9,1);for(const P of[[1.7,.55],[.55,1.7]])o.use({kind:L.lamp,colour:S,glow:3.4,extra:n===3?6:0,seed:v}).box(A,i==="z"?[P[0],P[1],.3]:[.3,P[1],P[0]]);w.push({x:A[0],z:A[2],r:4.5,colour:S,power:.5,seed:v})}else if(n===6)for(let S=0;S<11;S++){const A=.4+S%4*.9+h(-.1,.1),P=Math.floor(S/4)*.72,m=e(A+(P?.3:0),P+.36,1.1+h(-.1,.15));o.use({colour:x([3878696,5592666,2500395]),seed:t()}).box(m,[.8,.68,.7],p);const k=(V,C)=>e(A+(P?.3:0)+V,P+.36+C,1.62);o.use({kind:L.shop,colour:8038655,seed:16+t()*.98,glow:1,extra:.6}).quad(k(-.3,-.22),k(.3,-.22),k(.3,.24),k(-.3,.24),[0,0,.6,.46])}else if(n===7){const S=e(g/2,6.6,1.2),A=1.25;for(let P=0;P<26;P++){const m=P/26*Math.PI*2,k=16*Math.sin(m)**3/16,V=(13*Math.cos(m)-5*Math.cos(2*m)-2*Math.cos(3*m)-Math.cos(4*m))/16;o.use({kind:L.lamp,colour:16726662,glow:5.5,extra:5,seed:P/13%1}).box(i==="z"?[S[0]+k*A,S[1]+V*A,S[2]]:[S[0],S[1]+V*A,S[2]+k*A],[.2,.2,.2])}w.push({x:S[0],z:S[2],r:6,colour:16726662,power:.7,seed:v})}else if(n===8)for(let S=0;S<6;S++)o.use({colour:12109e3,seed:t()}).box(e(.6+S%3*.95,.22+Math.floor(S/3)*.4,1),d(.85,.38,.6),0).use({kind:L.goods,colour:9417924,seed:t()*.9,glow:.5}).box(e(.6+S%3*.95,.43+Math.floor(S/3)*.4,1),d(.7,.06,.46));else if(n===12){const S=e(.35,1.5,.65);o.use({kind:L.lamp,colour:16777215,glow:2,extra:7}).turned(S,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([S[0],S[1]+1.5,S[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(n===13)for(let S=0;S<3;S++)o.use({colour:4863268}).box(e(1+S*1.2,.5,1),d(1,1,.5)).use({kind:L.goods,colour:x([9058858,3824250,10127962]),seed:t()*.9,glow:.3}).box(e(1+S*1.2,1.03,1),d(.9,.1,.42))}function a(e,i,p,n){o.use({kind:L.poster,glow:1.9,seed:n,extra:1}).quad(e,i,[i[0],i[1]+p,i[2]],[e[0],e[1]+p,e[2]],[0,1,1,0]);const l=-(i[2]-e[2]),v=i[0]-e[0],g=Math.hypot(l,v)||1;o.use({colour:Pe});for(let b=0;b<=4;b++){const d=b/4;o.wire([e[0]+(i[0]-e[0])*d,e[1]-.3,e[2]+(i[2]-e[2])*d],[e[0]+(i[0]-e[0])*d-v/g*0,e[1]-1.6,e[2]+(i[2]-e[2])*d],.07)}w.push({x:(e[0]+i[0])/2-l/g*-4,z:(e[2]+i[2])/2+v/g*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:c,shopFront:u,poster:a}}const sa=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function aa(o){const{m:t,random:h,between:x,pick:w,forget:r,lights:c,vents:f,blocks:s,guests:u}=o,{hanging:a,shopFront:e,poster:i}=ta(o);function p(l,v,g,b,d,q){const M=v-l,T=b-g;t.use({kind:L.roof,colour:w([4934997,5722959,4147022,5917253]),seed:h()}).quad([l,d,b],[v,d,b],[v,d,g],[l,d,g],[0,0,M,T]),t.use({colour:6973290,seed:.3});for(const A of[g+.15,b-.15])t.box([(l+v)/2,d+.45,A],[M,.9,.3]);for(const A of[l+.15,v-.15])t.box([A,d+.45,(g+b)/2],[.3,.9,T-.6]);if(q)return;const H=l+M*x(.2,.8),E=g+2.6;t.use({colour:7828076,seed:.5}).box([H,d+1.4,E],[3.2,2.8,3.2]).use({colour:2830390}).box([H,d+1.1,E+1.62],[1,2.1,.06]),t.use({colour:16767392,glow:4,kind:L.lamp}).box([H,d+2.45,E+1.7],[.5,.16,.16]),c.push({x:H,z:E+2.6,r:3.6,colour:16761466,power:.5,high:!0});const S=Math.max(1,Math.floor(T/8));for(let A=0;A<S;A++){const P=g+T*(A+.62)/S,m=Math.floor(x(2,Math.min(7,M/2)));for(let k=0;k<m;k++){const V=l+1.6+k*1.75;if(V>v-1.4)break;t.use({colour:10132638,seed:h()}).box([V,d+.65,P],[1.35,1.1,1]),t.use({colour:1381914,extra:5,seed:h()}).turned([V,d+1.21,P],[[.44,0],[.42,.03],[.01,.03]],12)}t.use({colour:8093574}).box([l+M*.5,d+.22,P+1.1],[M*.8,.16,.16]).box([l+M*.5,d+.22,P+1.4],[M*.8,.1,.1])}if(h()<.55){const A=v-2.6,P=b-2.8;t.use({colour:10259316,seed:h()}).turned([A,d+1.5,P],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:Pe});for(const[m,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box([A+m*.85,d+.75,P+k*.85],[.12,1.5,.12])}if(h()<.6){const A=l+M*.3,P=g+T*.3,m=x(4,9);t.use({colour:Pe}).wire([A,d,P],[A,d+m,P],.06),t.box([A,d+m/2,P],[.12,m,.12]).use({colour:16722464,kind:L.lamp,glow:5,seed:.77,extra:2}).box([A,d+m,P],[.28,.28,.28])}if(h()<.5){const A=g+T*.5,P=l+1.5,m=Math.min(v-1.5,P+7);t.use({colour:Pe}).box([P,d+1.1,A],[.08,2.2,.08]).box([m,d+1.1,A],[.08,2.2,.08]).wire([P,d+2.1,A],[m,d+2.1,A],.025);for(let k=P+.5;k<m-.6;k+=.95)t.use({colour:w([14210248,9348792,12085852,13218410,5991306]),kind:L.cloth,sway:1,extra:3}).quad([k,d+1.05,A],[k+.7,d+1.05,A],[k+.7,d+2.1,A],[k,d+2.1,A]).quad([k+.7,d+1.05,A-.02],[k,d+1.05,A-.02],[k,d+2.1,A-.02],[k+.7,d+2.1,A-.02])}h()<.5&&f.push({x:l+M*.7,y:d+1.4,z:g+T*.4,size:1.6,rise:5,warm:.1,market:!1})}function n(l,v,g,b,d,q=Math.floor(h()*4),M=!0,T=0,H=!1){const E=h(),S=w(sa);s.push({x0:l,x1:v,z0:g,z1:b,h:d});const A=(P,m)=>{const k=Math.hypot(m[0]-P[0],m[2]-P[2]);t.use({kind:L.facade,colour:S,seed:q+E*.98,glow:M?1:0,extra:k}).quad([P[0],0,P[2]],[m[0],0,m[2]],[m[0],d,m[2]],[P[0],d,P[2]],[0,0,k,d])};if(A([l+T,0,b],[v,0,b]),A([l,0,g],[l,0,b-T]),T&&A([l,0,b-T],[l+T,0,b]),A([v,0,b],[v,0,g]),A([v,0,g],[l,0,g]),T?t.use({kind:L.roof,colour:4934997,seed:.4}).quad([l+T,d,b],[v,d,b],[v,d,g],[l+T,d,g],[0,0,9,9]).quad([l,d,b-T],[l+T,d,b],[l+T,d,g],[l,d,g],[0,0,9,9]):p(l,v,g,b,d,H),q===0)for(let P=7.2;P<d-2;P+=3.2)for(const[m,k,V,C]of[[l+1,b,v-1,b],[l,g+1,l,b-1]]){const N=k===C,G=N?V-m:C-k,Y=(m+V)/2,W=(k+C)/2;t.use({colour:S,seed:E}).box(N?[Y,P-.1,W+.6]:[Y-.6,P-.1,W],N?[G,.2,1.2]:[1.2,.2,G]),t.use({colour:9277588,seed:E}).box(N?[Y,P+.5,W+1.17]:[Y-1.17,P+.5,W],N?[G,1,.07]:[.07,1,G]);for(let J=1.5;J<G-1;J+=x(2.4,6)){const Q=N?[m+J,P+.4,W+.7]:[Y-.7,P+.4,k+J];h()<.5?t.use({colour:11053220}).box(Q,[.8,.75,.8]):t.use({colour:w([13156528,9348792,12085852,5991306,13214282]),kind:L.cloth,sway:1,extra:3}).box([Q[0],P+1.25,Q[2]],N?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let P=4.4;P<d;P+=q===2?3.2:6.4)t.use({colour:S,seed:E}).box([(l+T+v)/2,P,b+.12],[v-l-T,.3,.3]).box([l-.12,P,(g+b-T)/2],[.3,.3,b-g-T]);if(M){if(d>14&&(b<0&&b>-30&&(a(l+T+1.3,x(9,d-7),b+1,x(6,9),"z"),v-l>12&&a(v-1.4,x(9,d-6),b+1,x(5,8),"z")),l>0))for(let P=g+2;P<b-T-1;P+=x(5,9))a(l-1.1,x(7.5,Math.min(d-5,22)),P,x(4,8),"x");if(b<0&&b>-30)for(let P=l+T+.2;P<v-4.4;P+=4.8)e((m,k,V)=>[P+m,k,b+V],"z",0);if(l>0&&l<20&&b>-30)for(let P=g+.3;P<b-T-4.4;P+=4.8)e((m,k,V)=>[l-V,k,P+m],"x",-Math.PI/2);if(d>12)for(let P=0;P<5;P++){const m=x(5.2,8.5),k=b+.22;t.use({colour:789777});let V=[l+T,m,k];for(let C=l+T+3;C<v;C+=3){const N=[C,m+x(-.35,.35),k];t.wire(V,N,.035),V=N}}t.use({colour:4014406,seed:E}).box([v-.5,d/2,b+.18],[.22,d,.22]).box([l-.18,d/2,b-T-.6],[.22,d,.22])}}n(te,34,-34,-Z,31,1,!0,8);{const v=[te-.3,8,-Z-8.1],g=[te+7.8,8,-Z+.4];i(v,g,5.1,0),i([v[0],8+6.4,v[2]],[g[0],8+6.4,g[2]],5.1,3),i([v[0],8+12.8,v[2]],[g[0],8+12.8,g[2]],5.1,5)}n(35,50,-33,-Z,22,0),n(51,66,-35,-Z,28,2),n(67,90,-34,-Z,19,3),n(te,33,-68,-48,26,3),n(34,56,-70,-48,38,1,!1),n(57,84,-70,-48,30,2,!1),n(te,36,-94,-69,40,2),n(37,66,-100,-72,48,1,!1),n(te,40,-150,-96,52,1,!1),r(()=>n(-32,-te,-33,-Z,24,3)),n(-47,-33,-33,-Z,32,0),n(-66,-48,-34,-Z,21,2),n(-34,-te,-66,-48,34,1),n(-60,-35,-68,-48,26,0,!1),n(-38,-te,-94,-68,30,3),n(-70,-39,-98,-70,44,2,!1),n(-44,-te,-150,-97,46,1,!1),n(-31,-te,Z,27,11,3,!1,0,!0),n(-46,-32,Z,29,14.5,0,!1),n(-32,-te,28,46,9,2,!1),n(-70,-47,Z,40,12,3,!1),n(te,32,Z,26,8.5,3,!0,0,!0),n(33,47,Z,28,13,0),n(48,70,Z,30,10,2),n(te,38,27,46,12,2);{t.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const q of[-29.5,-18.5])for(const M of[19,26])t.use({colour:3812386}).box([q,11+1.6,M],[.14,3.2,.14]);for(let q=0;q<=4;q++){const M=19+7*q/4;for(let T=0;T<=12;T++){const H=T/12,E=.55*Math.sin(H*Math.PI);t.use({colour:16758629,glow:5,kind:L.lamp,seed:h(),sway:.4}).turned([-29.5+(-18.5- -29.5)*H,11+3.05-E,M],[[.02,0],[.1,.08],[.02,.17]],6)}t.use({colour:vt}).wire([-29.5,11+3.2,M],[(-29.5+-18.5)/2,11+2.68,M],.015).wire([(-29.5+-18.5)/2,11+2.68,M],[-18.5,11+3.2,M],.015)}for(let q=0;q<6;q++){const M=-27.9+q%3*3.9,T=19+1.8+Math.floor(q/3)*3.4;t.use({colour:9067064}).turned([M,11+.8,T],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([M,11+.5,T],[.1,.7,.1]);for(const H of[-1,1])t.use({colour:3025452}).box([M+H*.85,11+.45,T],[.42,.5,.42]);for(const H of[-1,1])h()<.8&&u.push({x:M+H*.8,y:11+.2,z:T+x(-.3,.3),turn:H>0?Math.PI:0,seed:Math.floor(h()*900)});t.use({colour:16765066,glow:4,kind:L.lamp}).box([M,11+.95,T],[.1,.14,.1])}c.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function ra({m:o,random:t,between:h,pick:x,lights:w}){{o.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),o.use({colour:10264485,kind:L.gloss});for(const s of[-2.9,-1.5,1.5,2.9])o.box([0,10.4+.12,-41+s],[260,.12,.1]);for(let s=-96;s<=96;s+=16)o.use({colour:7171955,seed:.6}).box([s,10.4/2-.5,-41],[1.7,10.4-1,2.4]),o.use({colour:Pe}).box([s+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([s+8,10.4+5,-41],[.14,.14,8.6]);for(let s=-14;s<=14;s+=7)o.use({colour:16769712,glow:4,kind:L.lamp}).box([s,10.4-1.32,-41+3.6],[1.6,.1,.2]),w.push({x:s,z:-39,r:7,colour:16765338,power:.6})}const r=(c,f,s,u,a=!0)=>{const e=t();o.use({colour:3948614}).box([c,3.6,f],[.16,7.2,.16]).box([c+s*.9,7.15,f+u*.9],[Math.abs(s)*1.9+.1,.1,Math.abs(u)*1.9+.1]),o.use({colour:a?16767400:13624575,glow:6,kind:L.lamp,extra:8,seed:e}).box([c+s*1.6,7.05,f+u*1.6],[Math.abs(s)*.7+.28,.09,Math.abs(u)*.7+.28]),w.push({x:c+s*2,z:f+u*2,r:11,colour:a?16763276:11850495,power:.62,seed:e,pole:!0})};for(const c of[-84,-66,-50,-30,-18,18,30,42])for(const f of[-1,1])r(f*(Re+.5),c,-f,0);for(const c of[-60,-44,-28,28,44,60])for(const f of[-1,1])r(c,f*(ro+.4),0,-f,!1);for(const[c,f]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const s=c*(Re+.7),u=f*(ro+.7);o.use({colour:3159098}).box([s,3,u],[.18,6,.18]).box([s-c*1.8,5.9,u],[3.6,.12,.12]).box([s,5.4,u-f*1.2],[.12,.12,2.4]),o.use({colour:1316378}).box([s-c*3,5.9,u],[1.35,.46,.3]).box([s,5.4,u-f*2.1],[.3,.46,1.35]).box([s,2.9,u],[.4,.8,.4]),w.push({x:c*5.5,z:f*4.6,r:13,colour:16767144,power:.62});for(let a=0;a<3;a++)o.use({kind:L.lamp,colour:[2490288,16758058,16723748][a],glow:7,extra:10+a}).box([s-c*3+(a-1)*.42,6,u],[.34,.36,.36]),o.use({kind:L.lamp,colour:[2490288,16758058,16723748][a],glow:7,extra:13+a}).box([s,5.5,u-f*2.1+(a-1)*.42],[.36,.36,.34]);for(let a=0;a<2;a++)o.use({kind:L.lamp,colour:[2490288,16723748][a],glow:7,extra:16+a}).box([s,2.7+a*.36,u],[.44,.3,.44])}o.use({colour:789777});for(const c of[18,-18])for(let f=0;f<3;f++){let s=[c,8.4+f*.5,46];for(const u of[30,14,-14,-30]){const a=[c,8.4+f*.5,u],e=[c,7.8+f*.5,(s[2]+u)/2];o.wire(s,e,.03).wire(e,a,.03),s=a}}for(const c of[-90,-78,-60,-26,24,36])for(const f of[-1,1]){const s=f*(Re+1.3),u=h(4.2,5.6);o.use({colour:3877922}).box([s,u*.35,c],[.24,u*.7,.24]).use({colour:2762274}).box([s,.06,c],[1.5,.1,1.5]);for(let a=0;a<9;a++){const e=a*2.4,i=h(.2,1.1),p=h(.75,1.25);o.use({kind:L.leaf,colour:x([5008188,6060606,4020794]),seed:t(),sway:.7}).turned([s+Math.cos(e)*i,u*.6+h(0,1.6),c+Math.sin(e)*i],[[.05,-p],[p*.8,-p*.55],[p,0],[p*.75,p*.55],[.03,p*.95]],7)}}}function ia({m:o,random:t,between:h,pick:x,lights:w,vents:r,lurkers:c}){for(const[s,u,a]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let e=0;e<2;e++){const i=s+(a?0:e*1.15),p=u+(a?e*1.15:0);o.use({colour:e?13225684:11545130}).box([i,.95,p],[1.05,1.9,.8]).use({colour:e?12576511:16773336,glow:3,kind:L.goods,seed:40+e}).quad([i-.45,.7,p+.42],[i+.45,.7,p+.42],[i+.45,1.75,p+.42],[i-.45,1.75,p+.42],[0,0,2.4,1.6]),w.push({x:i,z:p+1.3,r:3.6,colour:14085375,power:.7})}for(let s=0;s<14;s++){const u=(s%2?1:-1)*(Re+.9),a=s<7?-36+s*.75:20+s*.75;o.use({colour:x([10104880,3359311,11580600])}).box([u,.55,a],[1.5,.06,.06]).use({colour:1118742});for(const e of[-.55,.55])o.box([u+e,.33,a],[.62,.62,.05])}for(const[s,u]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])r.push({x:s,y:.1,z:u,size:2,rise:8,warm:0,market:!1});const f=(s,u)=>{for(let a=0;a<7;a++){const e=h(.28,.55);o.use({colour:x([1052948,1381916,1845794,2302762]),kind:a%3?L.gloss:L.plain,extra:24,seed:t()}).turned([s+h(-.9,.9),0,u+h(-.5,.5)],[[e*.8,0],[e,e*.4],[e*.8,e],[e*.2,e*1.3],[.08,e*1.6]],7)}for(let a=0;a<3;a++)o.use({colour:x([8018741,7033142]),extra:24,seed:t()}).box([s+h(-1.2,1.2),.2,u+h(-.7,.7)],[h(.5,.9),.4,h(.4,.7)],t()*3)};for(const[s,u]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])f(s,u);for(const[s,u]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){o.use({colour:4860956,extra:24,seed:.1}).turned([s,0,u],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),o.use({kind:L.lamp,colour:16742944,glow:9,extra:9,seed:t()}).turned([s,.8,u],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),w.push({x:s,z:u,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),r.push({x:s,y:1.6,z:u,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let a=0;a<4;a++){const e=a*1.7+t(),i=h(1,1.4);c.push({x:s+Math.cos(e)*i,y:0,z:u+Math.sin(e)*i,turn:Math.PI-e+Math.PI*2,seed:Math.floor(t()*900)})}}for(let s=0;s<26;s++){const u=s%2,a=u?h(19,68):h(-60,-19),e={x:a,y:0,z:-12.35,turn:-Math.PI/2+h(-.7,.7),seed:Math.floor(t()*900)};(a>0||a<Be.x0-1)&&c.push(e)}for(const[s,u]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])r.push({x:s,y:.2,z:u,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:s,y:u,z:a}=Ne;for(const[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.use({colour:2829876}).box([s+e*2,u-.9,a+i*2],[.3,1.8,.3]).wire([s+e*2,u-1.8,a+i*2],[s-e*2,u,a+i*2],.05);o.use({colour:1921352,kind:L.gloss,extra:3}).turned([s,u,a],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([s,u+2,a],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),o.use({kind:L.ticker,colour:16753962,glow:5}).turned([s,u+.4,a],[[3.62,0],[3.62,1.6]],48),o.use({kind:L.lamp,colour:16760944,glow:3,extra:0}).turned([s,u+2.5,a],[[1.9,0],[1.9,.08],[1.6,.1]],30),w.push({x:s-3,z:a+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function na({m:o,random:t,between:h,pick:x,forget:w,lights:r,vents:c,counters:f}){function s(e,i,p,n,l){const v={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[n],g=Math.cos(v),b=Math.sin(v),d=(E,S,A)=>[e+E*g+A*b,S,i-E*b+A*g],q=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][l%7],M=p/2;o.use({colour:5914412,seed:.2}).box(d(0,.5,.55),[p*.94,1,.7],v).use({colour:3352095}).box(d(0,.9,-.95),[p*.94,1.8,.16],v);for(const E of[-M,M])for(const S of[-1,1])o.use({colour:2893346}).box(d(E*.97,1.3,S),[.09,2.6,.09],v);o.use({kind:L.goods,colour:x([14251819,13187374,14201404,9416255,14727562]),seed:l+t()*.9,glow:.7}).quad(d(-M*.92,1.03,.88),d(M*.92,1.03,.88),d(M*.92,1.03,.22),d(-M*.92,1.03,.22),[0,0,p,.66]),o.use({kind:L.cloth,colour:q,seed:t(),sway:.35,extra:1}).quad(d(-M*1.06,2.35,1.5),d(M*1.06,2.35,1.5),d(M*1.06,3.02,0),d(-M*1.06,3.02,0),[0,0,p,1]).quad(d(M*1.06,2.5,-1.25),d(-M*1.06,2.5,-1.25),d(-M*1.06,3.02,0),d(M*1.06,3.02,0),[0,0,p,1]),o.use({kind:L.cloth,colour:q,seed:t(),sway:1,extra:1}).quad(d(-M*1.06,1.98,1.52),d(M*1.06,1.98,1.52),d(M*1.06,2.36,1.5),d(-M*1.06,2.36,1.5),[0,0,p,.3]),o.use({colour:16764810,glow:6,kind:L.lamp,extra:3,seed:t()}).box(d(0,2.2,.75),[p*.7,.07,.09],v);for(const E of[-M,M])o.use({colour:l%3?16730662:16756816,glow:3.6,kind:L.lamp,extra:3,seed:t(),sway:1}).turned(d(E*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[T,,H]=d(0,0,1.3);if(r.push({x:T,z:H,r:5.2,colour:l%3?16751178:16757860,power:1.5,market:!0,seed:t()}),l%2===0){const[E,,S]=d(h(-M*.5,M*.5),0,.4);c.push({x:E,y:1.6,z:S,size:1.5,rise:8,warm:1,market:!0}),o.use({colour:16734748,glow:3.4,kind:L.lamp,extra:4,seed:t()}).box([E,1.06,S],[.7,.06,.4],v)}for(let E=0;E<3;E++)if(t()<.6){const S=d(-M*.7+E*M*.7,.24,1.75);o.use({colour:x([11549230,3108782,13676608])}).turned([S[0],0,S[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const E=d(M+.55,.3,-.5);o.use({colour:x([8018741,4156298])}).box(E,[.7,.6,.5],v+h(-.3,.3)).use({colour:x([13187374,9416255,14251819]),kind:L.goods,seed:t()}).box([E[0],.62,E[2]],[.58,.08,.4],v)}for(const E of[-.3,.3]){const[S,,A]=d(E*p,0,2.2);f.push([S,A,v+Math.PI/2+Math.PI])}}const u=e=>e();let a=0;for(let e=-20;e>-37;e-=5)e<-28&&s(15.2,e,3.9,"left",a),s(-15.2,e,3.9,"right",a++);for(let e=17;e<42;e+=5)a++,e%3===1&&s(13.6,e,3.9,"left",a),s(-15.2,e,3.9,"right",a++);for(let e=22;e<62;e+=5.2)a++,a%3===0&&s(e,-9.9,4.1,"near",a),s(e+1.4,11.6,4.1,"far",a++);for(let e=-22;e>-62;e-=5.2)a++,a%3===0&&(e>Be.x0-2.5?w:u)(()=>s(e,-9.9,4.1,"near",a)),s(e-1,11.6,4.1,"far",a++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){o.use({colour:vt});const i=+(e>Be.x0&&e<Be.x1);for(let p=i;p<8;p++){const n=g=>6.6-1.5*Math.sin(g*Math.PI),l=p/8,v=(p+1)/8;o.wire([e,n(l),-12.5+25*l],[e,n(v),-12.5+25*v],.02)}for(let p=1;p<12;p++){const n=p/12,l=-12.5+25*n;(p<=i?w:u)(()=>o.use({colour:(p+Math.round(e))%3?16732456:16759648,glow:3.4,kind:L.lamp,extra:3,seed:t(),sway:1}).turned([e,6-1.5*Math.sin(n*Math.PI),l],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}r.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}}const la=7628634,$e=9865329,bo=9070132,Jt=16760424,Qt=16751164,Xo=16732030,Xt=27;function ca({m:o,lights:t,vents:h,blocks:x}){const{x0:w,x1:r,z0:c,z1:f,door:s}=Be,u=8,a=f-5.5,e=(m=la,k=.4)=>o.use({colour:m,seed:k}),i=(m,k,V=1.5,C=Jt)=>o.use({kind:L.lamp,colour:C,glow:V}).box(m,k);x.push({x0:w,x1:r,z0:c,z1:a,h:14.5},{x0:w,x1:r,z0:a,z1:f,h:15.5},{x0:s-4.7,x1:s+4.7,z0:a,z1:f,h:18.5},{x0:w+2,x1:r-2,z0:c,z1:c+5,h:19.5});const p=(m,k,V,C,N,G,Y=Qt)=>{o.use({colour:1511951,seed:.1}).box([m,(k+V)/2,N],[C+.08,V-k,.1]);for(let W=k+G/2,J=0;W<V;W+=G,J++){const Q=ge(Math.round(m*100),J);o.use({kind:L.lamp,colour:Y,glow:Q<.14?.05:.22+.42*Q*(1.25-.5*(W-k)/(V-k))}).box([m,W,N+.05],[C,G-.13,.06])}},n=[[u,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[m,k,V]of n){const C=5.5+V,N=f+V-C/2;e().box([s,k/2,N],[m*2,k,C]),e($e,.7).box([s,k+.2,N+.1],[m*2+.5,.4,C+.3]).box([s,k-1,N+.08],[m*2+.16,.22,C+.1]),o.use({colour:4867648,kind:L.roof,seed:.3}).quad([s-m+.4,k+.42,f+V-.3],[s+m-.4,k+.42,f+V-.3],[s+m-.4,k+.42,a+.4],[s-m+.4,k+.42,a+.4],[0,0,m*2,5]),i([s,k+.06,f+V+.3],[m*2+.5,.09,.08])}for(const m of[-1,1]){for(let k=0;k<4;k++){const V=s+m*(4.95+k*1);e($e,.6).box([V,10.6,f+.28],[.26,10.4,.56]).box([V,15.95,f+.28],[.34,.5,.66]),k!==3&&p(V+m*.5,7.2,14.4,.5,f+.03,1.2)}for(const k of[2.75,4.45])e($e,.6).box([s+m*k,12.6,f+.75],[.3,13,.6]).box([s+m*k,19.3,f+.75],[.4,.6,.7]);p(s+m*3.6,7.4,16.8,.9,f+.48,1.34),t.push({x:s+m*6.2,z:f+1.6,r:7,colour:16754002,power:.8,high:!0}),o.use({colour:bo,kind:L.gloss}).box([s+m*7.1,2,f+.1],[1.5,2.5,.2]),o.use({kind:L.lamp,colour:Xo,glow:.5}).box([s+m*7.1,2,f+.2],[1.2,2.2,.06])}for(let m=-2;m<=2;m++)p(s+m*.74,7.6,18.2-Math.abs(m)*1.1,.58,f+.93,.9+Math.abs(m)*.22,m?Math.abs(m)>1?12868138:Qt:Xo),e($e,.6).box([s+m*.74+.37,12.6-Math.abs(m)*.4,f+1],[.1,10.6,.2]);for(let m=-4;m<=4;m++){const k=m*.3,V=2.3-Math.abs(m)*.16,C=(N,G)=>[s+Math.sin(k)*N+Math.cos(k)*G,21.4+Math.cos(k)*N,f+.7];o.use({kind:L.lamp,colour:Jt,glow:2.8}).quad(C(.5,-.07),C(.5,.07),C(V,.11),C(V,-.11)).quad(C(.5,.07),C(.5,-.07),C(V,-.11),C(V,.11))}t.push({x:s,z:f+2.4,r:8,colour:16747104,power:.6,high:!0});const l=6.4,v=f+3.2,g=4.2,b=5.7,d=m=>m/3,q=(B.tall+5*B.wide)/B.h,M=B.wide/B.h;o.use({colour:3807774,seed:.2}).box([s,(g+b)/2,f+1.6],[l*2,b-g,3.2]).use({colour:bo,kind:L.gloss}).box([s,b+.06,f+1.62],[l*2+.3,.14,3.4]).box([s,g-.04,f+1.62],[l*2+.3,.1,3.4]),o.use({kind:L.sign,glow:.8,seed:.5}).quad([s-5.9,g+.28,v+.03],[s+5.9,g+.28,v+.03],[s+5.9,b-.24,v+.03],[s-5.9,b-.24,v+.03],[d(2),q+M*.54,1,q+M*.06]);for(let m=0;m<=32;m++)for(const k of[g+.1,b-.06])o.use({kind:L.lamp,colour:16768922,glow:5,extra:5,seed:m/4%1}).box([s-l+m*l/16,k,v+.1],[.16,.16,.14]);for(const m of[-1,1])for(let k=0;k<8;k++)o.use({kind:L.lamp,colour:16768922,glow:5,extra:5,seed:k/4%1}).box([s+m*(l+.06),b-.06,v-k*.42],[.14,.16,.16]);o.use({kind:L.sign,glow:2.5,seed:.5}).quad([s-5.6,b+.25,v-.35],[s+5.6,b+.25,v-.35],[s+5.6,b+2.7,v-1.35],[s-5.6,b+2.7,v-1.35],[d(1),q+M,d(2),q]),o.use({colour:Pe});for(const m of[-4.5,-1.5,1.5,4.5])o.wire([s+m,b+.1,v-1.7],[s+m,b+2.2,v-1.25],.05);for(let m=-3;m<=3;m++)o.use({kind:L.lamp,colour:16761468,glow:1.7}).box([s+m*1.5,1.5,f+.04],[1.24,2.9,.1]),o.use({colour:bo,kind:L.gloss}).box([s+m*1.5+.75,1.6,f+.12],[.18,3.2,.24]);for(const m of[-1,1])o.use({colour:$e,seed:.5}).turned([s+m*5.6,0,v-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),t.push({x:s+m*3.4,z:v-.6,r:6.5,colour:16761468,power:1});t.push({x:s,z:-7.6,r:8,colour:16758904,power:.9}),o.use({colour:5376018,seed:.35}).box([s,.05,(f+ao.kerb)/2],[ao.half*2,.08,ao.kerb-f]).box([s-3.35,.045,ao.kerb-.7],[3.4,.08,1.4]);const T=m=>m.forEach(([k,V],C)=>{o.use({colour:14263361,kind:L.gloss,extra:Xt}).turned([k,0,V],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const N=m[C+1];if(!N)return;const G=[(k+N[0])/2,.62,(V+N[1])/2];o.use({colour:11735594,extra:Xt}).wire([k,.9,V],G,.035).wire(G,[N[0],.9,N[1]],.035)});T([[s+2,-12.3],[s+2,-10.8],[s+2,-9.3],[s+2,-7.6]]),T([[s-2,-12.3],[s-2,-10.8],[s-2,-9.1],[s-3.6,-9.1],[s-5.2,-9.1]]);const H=10,E=c+5,S=13.2,A=2.6,P=(m,k=0)=>{const V=(m/H-.5)*2;return[s+V*(u-.2),S+A*Math.cos(V*Math.PI/2)+k]};e(8746851).box([s,S/2,(E+a)/2],[u*2,S,a-E]);for(let m=0;m<H;m++){const[k,V]=P(m),[C,N]=P(m+1);o.use({colour:m%2?4157282:3629911,seed:.3+m*.05}).quad([k,V,a],[C,N,a],[C,N,E],[k,V,E]);for(let G=E+.2;G<a;G+=2.4){const[Y,W]=P(m,.07),[J,Q]=P(m+1,.07);o.use({colour:bo,kind:L.gloss}).quad([Y,W,G+.2],[J,Q,G+.2],[J,Q,G],[Y,W,G])}}e(7300442).box([s,9.75,c+2.5],[u*2-4,19.5,5]).use({colour:4934997,kind:L.roof,seed:.6}).quad([s-5.8,19.53,c+4.8],[s+5.8,19.53,c+4.8],[s+5.8,19.53,c+.2],[s-5.8,19.53,c+.2],[0,0,12,5]),e($e,.7).box([s,19.7,c+4.95],[u*2-3.8,.5,.3]);for(const m of[-3.6,0,3.6])o.use({colour:9211536,seed:.5}).box([s+m,20.1,c+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([s+m,20.66,c+2.4],[[.6,0],[.58,.03],[.01,.03]],12);h.push({x:s+3.6,y:20.8,z:c+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:m,y:k,z:V}=as;o.use({colour:2303276,kind:L.gloss,extra:3}).turned([m,k-.9,V],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),o.use({kind:L.lamp,colour:Xo,glow:4}).turned([m,k-.34,V],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([m,k+.52,V],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const m of[-1,1])for(const k of[-14.6,-16.8])o.use({colour:Pe}).turned([s+m*7,15.9,k],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function ua(o){const t=Zs(o);aa(t),ra(t),na(t),ia(t),ca(t);const{m:h,lurkers:x,lights:w,vents:r,blocks:c,counters:f,guests:s}=t;return{...h.build(),lurkers:x,lights:w,vents:r,blocks:c,counters:f,guests:s}}const fa=()=>le().use({kind:L.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build();function da(o){let t,h,x,w=-1,r=!1;const c=e=>(e.source.autoGenerateMipmaps=!0,e.source.style.mipmapFilter="linear",e.source.update(),e),f=document.createElement("canvas");f.width=480,f.height=608;const s=f.getContext("2d"),u=()=>{document.hidden&&(t==null||t.pause())};document.addEventListener("visibilitychange",u);const a=rs(async()=>{const e=await is("projections/cirque-nocturne.webp");r||(x=c(e),h||o(x))},e=>console.warn("The trapeze is empty tonight",e));return{update(e,i){if(e&&!x&&a.want(),!e||!i){t==null||t.pause();return}t||(t=document.createElement("video"),t.muted=t.loop=t.playsInline=!0,t.preload="auto",t.src=Ps("projections/cirque-nocturne.mp4")),t.paused&&!document.hidden&&t.play().catch(()=>{});const p=Math.floor(t.currentTime*24);t.readyState<2||p===w||(w=p,s.drawImage(t,0,0),!(!h&&!s.getImageData(180,200,120,120).data.some((n,l)=>l%4===0&&n>60))&&(h?h.source.update():o(h=c(qe.from(f,!0)))))},rest(){t==null||t.pause()},dispose(){r=!0,document.removeEventListener("visibilitychange",u),t&&(t.pause(),t.removeAttribute("src"),t.load()),h==null||h.destroy(!0)}}}function ha(){const o=le();for(const t of[-1,1])o.use({sway:t<0?1:2,extra:2}).box([0,.42,t*.1],[.17,.84,.15]).use({sway:t<0?1:2,extra:4,colour:1381658}).box([.05,.05,t*.1],[.27,.1,.12]);o.use({extra:1}).turned([0,.76,0],[[.13,0],[.17,.1],[.17,.3],[.2,.52],[.16,.64],[.06,.7]],9,1.3);for(const t of[-1,1])o.use({sway:t<0?3:4,extra:1}).box([0,1.1,t*.27],[.11,.56,.1]);o.use({extra:3}).turned([.02,1.46,0],[[.04,0],[.1,.05],[.115,.14],[.1,.23],[.02,.28]],9),o.use({extra:5}).turned([-.015,1.55,0],[[.12,0],[.13,.08],[.1,.19],[.01,.23]],9),o.use({sway:6,extra:6}).box([-.02,.98,.34],[.3,.3,.1]),o.use({sway:5,extra:4,colour:2369066}).box([.12,1.7,0],[.02,.8,.02]);for(let t=0;t<8;t++){const h=t/8*Math.PI*2,x=(t+1)/8*Math.PI*2,w=(r,c,f)=>[.12+Math.cos(r)*c,f,Math.sin(r)*c];o.use({sway:5,extra:7,seed:t%2?.3:0,kind:L.cloth}).quad(w(x,.62,1.88),w(h,.62,1.88),w(h,.36,2.08),w(x,.36,2.08)).quad(w(x,.36,2.08),w(h,.36,2.08),w(h,.01,2.16),w(x,.01,2.16))}return o.build()}function pa(){const o={kind:L.gloss,extra:1},t={kind:L.gloss,colour:724500,extra:2},h={colour:855312},x=(a,e,i,p,n)=>{for(const l of[-1,1])a.use({kind:L.lamp,colour:16773590,glow:9,extra:20}).box([i,p,l*n],[.12,.17,.34]).use({kind:L.lamp,colour:16718866,glow:5,extra:21}).box([e,p+.08,l*n],[.1,.16,.36])},w=(a,e,i,p,n=.33)=>{a.use(h);for(const l of[e,i])for(const v of[-1,1])a.box([l,n,v*p],[n*1.8,n*1.9,.2])},r=le();{const a=r,e=(i,p,n,l,v,g,b,d)=>{const q=(M,T,H)=>[M,T,H];a.quad(q(i,n,v),q(p,n,v),q(p-d,l,g),q(i+b,l,g)).quad(q(p,n,-v),q(i,n,-v),q(i+b,l,-g),q(p-d,l,-g)),a.quad(q(p,n,v),q(p,n,-v),q(p-d,l,-g),q(p-d,l,g)).quad(q(i,n,-v),q(i,n,v),q(i+b,l,g),q(i+b,l,-g)),a.quad(q(i+b,l,g),q(p-d,l,g),q(p-d,l,-g),q(i+b,l,-g))};a.use(o),e(-2.22,2.22,.28,.62,.84,.88,.02,.04),e(-2.2,2.18,.62,.88,.88,.78,.16,.34),a.use(t),e(-1.75,1,.88,1.36,.76,.58,.42,.72),a.use(o),e(-1.3,.28,1.35,1.42,.6,.54,.05,.05),x(a,-2.2,2.2,.62,.62),w(a,-1.35,1.4,.8),a.use({kind:L.lamp,colour:16761962,glow:4,extra:22}).box([-.45,1.5,0],[.2,.17,.5])}const c=le();{const a=c;a.use(o).turned([.1,.22,0],[[.3,0],[1.9,.12],[2.3,.34],[1.7,.62],[.6,.74]],18,.43).box([-1.7,.62,0],[1.4,.22,1.7]).box([-2.2,.86,0],[.4,.06,1.9]),a.use(t).turned([.35,.72,0],[[1.15,0],[.95,.26],[.4,.4],[.01,.42]],16,.62);for(const e of[-1,1])a.use({kind:L.lamp,colour:5818623,glow:2.4}).box([-.2,.3,e*1],[1.7,.05,.06]).use({kind:L.lamp,colour:e>0?16718370:2775807,glow:14,extra:25,seed:e>0?0:.5}).box([.2,1.2,e*.4],[.34,.2,.66]);x(a,-2.4,2.25,.5,.5)}const f=le();{const a=f;a.use(o).box([0,.62,0],[4.8,.7,1.7]).box([-.55,1.45,0],[3.7,1.15,1.66]).use(t).box([1.62,1.28,0],[.8,.72,1.52]).box([-.6,1.55,0],[2.6,.5,1.7]).use({colour:12106429}).box([-.6,2.06,0],[3.2,.06,1.3]),x(a,-2.42,2.42,.68,.62),w(a,-1.55,1.6,.8)}const s=le();{const a=s;a.use(o).box([0,1.05,0],[10.4,1.4,2.4]).box([0,2.85,0],[10.3,.4,2.36]).use({colour:16770749,glow:1.5,kind:L.lamp,extra:23}).box([0,2.2,0],[10.2,.92,2.3]).use(t).box([5.12,2.05,0],[.16,1.2,2.2]).use({colour:13159116}).box([-1.5,3.12,0],[2.6,.24,1.6]).box([2.4,3.1,0],[1.4,.18,1.3]).use({colour:16756804,glow:4,kind:L.lamp}).box([5.22,2.82,0],[.06,.28,1.7]),x(a,-5.22,5.24,.75,.9),w(a,-3.2,3.4,1.12,.46)}const u=le();return u.use(o).box([-.35,.62,0],[1,.3,.3]).box([.55,.7,0],[.18,.8,.34]).use(h).box([.72,.26,0],[.5,.5,.11]).box([-.66,.26,0],[.5,.5,.12]).use({extra:1,colour:2765120}).turned([-.2,.78,0],[[.17,0],[.2,.3],[.22,.5],[.06,.66]],8,1.2).use({kind:L.gloss,colour:14210252,extra:2}).turned([-.16,1.4,0],[[.1,0],[.16,.1],[.14,.24],[.01,.31]],9).use({colour:10107434}).box([-.82,1,0],[.44,.44,.44]).use({kind:L.lamp,colour:16773590,glow:9,extra:20}).box([.78,.95,0],[.1,.16,.2]).use({kind:L.lamp,colour:16718866,glow:5,extra:21}).box([-.92,.7,0],[.06,.12,.2]),[r.build(),f.build(),s.build(),u.build(),c.build()]}function va(){const o=le(),t={kind:L.gloss,colour:855571,extra:3},h={kind:L.gloss,colour:12172482,extra:3};o.use(t).box([0,.56,0],[6.6,.5,1.8]).box([0,.86,0],[6.4,.14,1.68]),o.use({kind:L.gloss,colour:724500,extra:2}).box([-.35,1.13,0],[4.3,.42,1.42]).use(t).box([-.4,1.37,0],[4.1,.08,1.36]);for(const x of[-1.5,-.3,.9])o.box([x,1.14,0],[.12,.44,1.46]);o.use(h).box([0,.6,0],[6.5,.05,1.84]).box([3.31,.55,0],[.05,.3,.8]);for(const x of[-1,1]){o.use({kind:L.lamp,colour:16773590,glow:9,extra:20}).box([3.3,.62,x*.66],[.12,.17,.34]).use({kind:L.lamp,colour:16718866,glow:5,extra:21}).box([-3.3,.68,x*.66],[.1,.16,.4]),o.use({colour:855312});for(const w of[-2.2,2.2])o.box([w,.33,x*.82],[.6,.62,.2])}return o.build()}function ma(){const o=le();return o.use({kind:L.gloss,colour:11186872,extra:3}).box([0,.9,0],[17.6,1.2,2.8]).box([0,2.95,0],[17.4,.5,2.76]).use({colour:10104634,kind:L.gloss,extra:3}).box([0,1.42,0],[17.62,.2,2.84]),o.use({colour:16773330,glow:2.2,kind:L.lamp,extra:23}).box([0,2.1,0],[17.2,1.2,2.72]).use({colour:13225168}).box([-3,3.3,0],[4,.3,1.8]).box([4,3.3,0],[4,.3,1.8]),o.build()}const xa=(o,t)=>[o[0]-t[0],o[1]-t[1],o[2]-t[2]],Zt=(o,t)=>[o[1]*t[2]-o[2]*t[1],o[2]*t[0]-o[0]*t[2],o[0]*t[1]-o[1]*t[0]],Zo=(o,t)=>o[0]*t[0]+o[1]*t[1]+o[2]*t[2],ft=o=>{const t=Math.hypot(...o);return[o[0]/t,o[1]/t,o[2]/t]};function ga(o,t,h,x,w){const r=ft(xa(t,h)),c=ft(Zt([0,1,0],r)),f=Zt(r,c),s=1/Math.tan(x*Math.PI/360),u=1,a=420,e=(a+u)/(u-a),i=2*a*u/(u-a),p=s/w,n=-Zo(c,t),l=-Zo(f,t),v=-Zo(r,t);for(let g=0;g<3;g++)o[g*4]=c[g]*p,o[g*4+1]=f[g]*s,o[g*4+2]=r[g]*e,o[g*4+3]=-r[g];return o[12]=n*p,o[13]=l*s,o[14]=v*e+i,o[15]=-v,[-r[0],-r[1],-r[2]]}function wa(o,t,h,x,w){const r=f=>o[f]*t+o[4+f]*h+o[8+f]*x+o[12+f],c=r(3)+w*2;return Math.abs(r(0))<c&&Math.abs(r(1))<c}const ya=o=>[16,8,0].reduce((t,h)=>t|Math.round(((o>>h&255)/255)**2.2*255)<<h,0);function ba(){const o=(x,w,r)=>{const c=document.createElement("canvas");c.width=x,c.height=w;const f=c.getContext("2d"),s=f.createImageData(x,w);for(let u=0;u<w;u++)for(let a=0;a<x;a++){const e=(u*x+a)*4;s.data[e]=s.data[e+1]=s.data[e+2]=255,s.data[e+3]=Math.round(Math.max(0,Math.min(1,r((a+.5)/x,(u+.5)/w)))*255)}return f.putImageData(s,0,0),qe.from(c,!0)},t=o(128,128,(x,w)=>{const r=((x-.5)**2+(w-.5)**2)*4;return Math.max(0,1-r)**2/(1+5*r)}),h=o(128,64,(x,w)=>{const r=Math.abs(w-.5)*2,c=.16+.74*x;return Math.exp(-((r/c)**2)*2.6)*Math.min(1,x*14)*(1-x)**1.3*(1-r**6)});return{round:t,beam:h}}const mt=Bt.VERTEX|Bt.COPY_DST,ls=({data:o})=>{const t=new pt({data:o,usage:mt}),h=(x,w)=>({buffer:t,format:x,stride:64,offset:w*4});return{aPosition:h("float32x3",0),aNormal:h("float32x3",3),aUV:h("float32x2",6),aColour:h("float32x4",8),aLook:h("float32x4",12)}};function He(o){const t=new Float32Array(o*4),h=new Float32Array(o*4),x=[t,h].map(r=>new pt({data:r,usage:mt}));let w=0;return{place:t,habit:h,own:{iPlace:{buffer:x[0],format:"float32x4",stride:16,offset:0,instance:!0},iHabit:{buffer:x[1],format:"float32x4",stride:16,offset:0,instance:!0}},clear(){w=0},add(r,c,f,s,u,a,e,i){if(w>=o)return;const p=w++*4;t[p]=r,t[p+1]=c,t[p+2]=f,t[p+3]=s,h[p]=u,h[p+1]=a,h[p+2]=e,h[p+3]=i},send(r){if(r.visible=w>0,r.geometry.instanceCount=w,w)for(const c of x)c.update()},get used(){return w}}}const et=o=>new ht({attributes:ls(o),indexBuffer:o.indices}),es=(o,t)=>new ht({attributes:{...ls(o),...t.own},indexBuffer:o.indices,instanceCount:1});function so(o,t=!0){const h={buffer:new pt({data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),usage:mt}),format:"float32x2",stride:8,offset:0},{iPlace:x}=o.own;return new ht({attributes:t?{aPosition:h,...o.own}:{aPosition:h,iPlace:x},indexBuffer:new Uint32Array([0,1,2,0,2,3]),instanceCount:1})}function ka(){const o=t=>Object.assign(new Ss,{depthTest:!0,depthMask:!0,culling:!0,blend:!1},t);return{solid:o({}),flipped:o({clockwiseFrontFace:!0}),twoSided:o({culling:!1}),thin:o({depthMask:!1,culling:!1,blend:!0,blendMode:"normal"})}}const ot=ns.length+12;function za(){let o,t=0;return{draw({clock:h,still:x,event:w,rain:r,burn:c,dt:f},{walkers:s,patches:u,cars:a,flashes:e,headlamps:i}){if(e.clear(),w===void 0?o=void 0:(o===void 0||x)&&(o=h-w),o===void 0||h-o>Cs)return t=0,{level:0,light:t,people:0};const p=h-o,n=(d,q)=>u.add(d,0,q,0,.46,.5,.62,0);let l=0,v=0,g=0;const b=x?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:Ls(h,o);for(const d of b){a.add(d.x,0,d.z,d.turn,7,d.brake,0,c),u.add(d.x,0,d.z,d.turn,3.6,1.3,.8,0),i(d.x,d.z,d.turn,6.6,d.brake);for(const q of Ts(d))l++,q.posing?g=1:g=Math.max(g,.5),s.add(q.x,q.z,q.turn,q.gone*4.4,q.seed,q.walking?.85:0,-q.wears,1.02),n(q.x,q.z)}return ns.forEach((d,q)=>{const M=As(q,p);if(!M)return;const T=r>.15&&!d.camera&&ge(d.seed,21)<.5,H=d.camera&&!M.walking;l++;const E=M.walking||x?0:.06*Math.sin(h*1.7+d.seed);s.add(M.x,M.z,M.turn+E,M.walking?M.gone*4.4:Math.PI,d.seed,M.walking?1.3:0,T?1:H?-5:0,.92+.16*ge(d.seed,31)),n(M.x,M.z);const S=H&&!x?Us(q,h,g):0;S>.01&&(e.add(M.x+.4*Math.cos(M.turn),1.72,M.z-.4*Math.sin(M.turn),S,0,0,0,0),v+=S)}),t+=(Math.min(1,v*.3)-t)*Math.min(1,f*9),{level:x?1:Vs(p),light:t,people:l}},rest(){o=void 0}}}const tt={x:Be.door,z:ao.kerb-2.4,r:8},Fe=192,Ma=15;function qa(){const o=document.createElement("canvas");o.width=Fe*2,o.height=Fe*2+167;const t=o.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,o.width,o.height);const h=qe.from(o,!0);h.source.autoGenerateMipmaps=!0,h.source.style.mipmapFilter="linear";const x=yo.map(()=>{}),w=yo.map(()=>-1),r=yo.map(()=>!1);let c=!1;const f=()=>{for(const u of x)u==null||u.pause()},s=()=>{document.hidden&&f()};return document.addEventListener("visibilitychange",s),{texture:h,ready:r,play(u){c=!0;let a=!1;yo.forEach((e,i)=>{const p=u.some(v=>v.clip===i&&v.level>0);let n=x[i];if(!p){n&&!n.paused&&n.pause();return}n||(n=x[i]=document.createElement("video"),n.muted=n.loop=n.playsInline=!0,n.preload="auto",n.src="./assets/signs/"+e+".mp4"),n.paused&&!document.hidden&&n.play().catch(()=>{});const l=Math.floor(n.currentTime*Ma);n.readyState<2||l===w[i]||(w[i]=l,e==="cirque"?(t.save(),t.translate(0,Fe*2),Es(t,n,n.videoWidth,n.videoHeight,o.width,167),t.restore()):t.drawImage(n,i%2*Fe,Math.floor(i/2)*Fe,Fe,Fe),r[i]=a=!0)}),a&&h.source.update()},rest(){c&&(c=!1,f())},dispose(){document.removeEventListener("visibilitychange",s);for(const u of x)u&&(u.pause(),u.removeAttribute("src"),u.load());h.destroy(!0)}}}const he={x:-78,z:-122,size:176,tall:64},We=5,ee=`#version 300 es
precision highp float;
uniform mat4 uCamera;
uniform vec3 uEye;
uniform float uFocus;
uniform vec3 uSun;
uniform vec3 uSunColour;
uniform vec3 uSkyColour;
uniform vec4 uHaze;
uniform vec4 uSignals;
uniform vec2 uSize;
uniform float uTime;
uniform float uNight;
uniform float uWet;
uniform float uSnow;
uniform float uRain;
uniform float uWind;
/** How far the wind has carried things by now. The wind changes, so this cannot be worked out from the time. */
uniform float uBlown;
uniform float uFlash;
uniform float uOpen;
uniform float uNeon;
uniform float uOffice;
uniform float uHomes;
uniform float uMirror;
uniform float uPuddles;
uniform float uFilms;
uniform float uFairy;
uniform float uGrit;
uniform float uHolo;
uniform float uNocturne;
uniform float uGala;
uniform vec3 uSpotFrom;
uniform vec3 uSpotTo;
uniform float uSpot;
uniform vec3 uFilm;
uniform vec3 uFilmClip;
/** How far a surface is turned away. Rounding can take the answer just below nothing, and a power of a negative number is a hole in the picture. */
float facing(float towards, float power) { return pow(clamp(1. - towards, 0., 1.), power); }
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
`,Ge=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${he.x}., ${he.z}.)) / ${he.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${We}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${We}.; }
float heightAt(vec2 p, float lod) { return textureLod(uHeights, onMap(p), lod).r * ${he.tall}.; }
/** Light that has gathered at a point, from the lamps, signs, stalls and traffic around it. */
vec3 gathered(vec3 p, vec3 n) {
  float under = smoothstep(2.3, 3.2, p.y) * max(0., n.y);
  vec3 low = lowLight(p.xz + n.xz * 1.3, 0.) * exp(-max(0., p.y - 1.) / 4.6) * (1. - .8 * under);
  low += lowLight(p.xz + n.xz * 4., 4.) * exp(-p.y / 17.) * .42 * (1. - .5 * n.y);
  vec3 high = highLight(p.xz + n.xz * 1.6, 0.); high = mix(vec3(dot(high, vec3(.3, .55, .15))), high, .72) * smoothstep(3., 10., p.y) * smoothstep(36., 18., p.y);
  return low + high;
}
const float SHADE_RANGE = 96., SHADE_LOW = 16.;
uniform sampler2D uAir;
const float AIR_RANGE = 8.;
/** The light that hangs over a point on the way to the eye, from one of its four layers upwards. */
vec3 glowAbove(vec3 p, vec3 up, int from) {
  vec3 glow = vec3(0.);
  for (int i = from; i < 4; i++) {
    float y = 1.5 + float(i) * 4.5; vec3 q = p + up * (y - p.y);
    glow += lowLight(q.xz, 3.4) * exp(-y / 6.) * .5 + highLight(q.xz, 3.) * .22 * smoothstep(2., 9., y);
  }
  return glow;
}
/** How sharp a place is, from 1 at the crossing down to a little soft on the nearest roofs and at the ends of the streets. */
float crisp(vec3 p) {
  if (uFocus <= 0. || uMirror < 0.) return 1.;
  float away = length(uEye - p) / uFocus;
  return 1. - max(smoothstep(.86, .56, away), smoothstep(1.2, 1.9, away));
}
/** Haze close to the ground, glowing with whatever is lit inside it. "at" is the place on the screen. */
vec3 throughAir(vec3 colour, vec3 p, vec2 at) {
  vec3 way = uEye - p; float far = length(way);
  float inside = clamp((34. - p.y) / max(1., way.y), 0., 1.) * far, thick = 1. - exp(-inside * uHaze.a);
  vec3 glow = vec3(0.); int from = int(max(0., ceil((p.y - 1.5) / 4.5)));
  // The reflection looks along other lines, so it adds up the layers itself.
  if (from < 4) {
    if (uMirror < 0.) glow = glowAbove(p, way / max(1., way.y), from);
    else {
      float tall = float(textureSize(uAir, 0).y) / 4., down = clamp(at.y / uSize.y * tall, .5, tall - .5) / tall;
      glow = textureLod(uAir, vec2(at.x / uSize.x, (down + float(from)) / 4.), 0.).rgb * AIR_RANGE;
    }
  }
  colour += glow * (.028 + uHaze.a * 7.);
  float beyond = smoothstep(105., 210., far);
  return mix(mix(colour, uHaze.rgb + glow * .09, thick), uHaze.rgb, beyond * .8);
}
uniform sampler2D uShade;
float sunlight(vec3 p, vec3 n) {
  float face = dot(n, uSun); if (face <= 0. || uSunColour.r < .05) return 0.;
  float clear = 1.; vec3 q = p + n * .35;
  // Most places are well inside the sun or the shade, and this map knows which. Only an edge has to be worked out.
  vec2 at = onMap(q.xz);
  if (at == clamp(at, 0., 1.)) {
    vec2 edge = textureLod(uShade, at, 0.).rg * SHADE_RANGE - SHADE_LOW;
    if (q.y >= edge.x) return face; if (q.y <= edge.y) return 0.;
  }
  for (int i = 1; i < 14 && clear > 0.; i++) {
    float s = float(i) * float(i) * .42; vec3 r = q + uSun * s; if (r.y > ${he.tall}.) break;
    clear = min(clear, clamp((r.y - heightAt(r.xz, 0.)) / (.18 + s * .05) + .5, 0., 1.));
  }
  return face * clear;
}
`,cs=`
/** Tags and faded pictures, sprayed over each other for years. */
vec4 graffiti(vec2 p, float seed) {
  vec4 all = vec4(0.);
  for (int i = 0; i < 3; i++) {
    float o = float(i) + seed * 17.; vec2 q = p * (1.15 + .5 * float(i)) + o * 5.7; q += .35 * vec2(sin(q.y * 2.6 + o), cos(q.x * 2.2 + o));
    float n = noise(q * 1.5), blob = smoothstep(.52, .56, noise(p * .55 + o * 3.1)), line = smoothstep(.055, .03, abs(n - .5)), fill = smoothstep(.5, .53, n);
    vec3 c = .5 + .5 * cos(vec3(0., 2.1, 4.2) + o * 2.7); c *= c; all = mix(all, vec4(mix(c * .55, i == 1 ? vec3(.62) : vec3(.02), line), 1.), blob * max(fill * .85, line));
  }
  return all;
}
`,Pa=`${ee}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,Sa=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,Ca=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,us=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,La=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${us}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,Ta=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
uniform sampler2D uSpread;
uniform vec4 uFinish;
uniform float uTime;
uniform float uNight;
uniform float uRough;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 tone(vec3 c) { c *= uFinish.w; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
vec3 at(vec2 p) { return tone(textureLod(uScene, vUV + p * uPixel, 0.).rgb); }
float luma(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
${us}
void main() {
  vec3 m = at(vec2(0.)), a = at(vec2(-1., -1.)), b = at(vec2(1., -1.)), c = at(vec2(-1., 1.)), d = at(vec2(1., 1.));
  float lm = luma(m), la = luma(a), lb = luma(b), lc = luma(c), ld = luma(d), low = min(lm, min(min(la, lb), min(lc, ld))), high = max(lm, max(max(la, lb), max(lc, ld)));
  vec2 way = vec2(-((la + lb) - (lc + ld)), (la + lc) - (lb + ld)); float k = 1. / (min(abs(way.x), abs(way.y)) + max((la + lb + lc + ld) * .03, .008)); way = clamp(way * k, -6., 6.);
  vec3 colour = m;
  // The nearest roofs and the ends of the streets are a little out of focus. The picture's alpha says how sharp each place is.
  float loose = 1. - textureLod(uScene, vUV, 0.).a;
  // Only an edge needs smoothing.
  if (high - low >= .04) {
    vec3 near = .5 * (at(way * -.1667) + at(way * .1667)), more = near * .5 + .25 * (at(way * -.5) + at(way * .5)); float lf = luma(more);
    colour = lf < low || lf > high ? near : more;
  }
  if (loose > .01) colour = mix(colour, tone(wide(1.2)), loose);
  vec3 glow = wide(2.) * .16 + textureLod(uSpread, vUV, 0.).rgb; glow = max(vec3(0.), glow - .06);
  glow *= uFinish.x; vec3 shine = 1. - exp(-glow * .62); colour = 1. - (1. - colour) * (1. - shine);
  // Night leans to blue in its shadows and to amber where it is lit, like the room above.
  float l = luma(colour); colour += mix(vec3(-.006, .000, .016), vec3(.012, .004, -.012), smoothstep(.05, .7, l)) * uNight; colour = mix(vec3(l), colour, 1.06);
  // Sodium and sickly green, in the lower half of the tones only: the neon above stays clean.
  colour = mix(colour, colour * vec3(1.05, .97, .74) + vec3(.004, .010, .0) , uRough * (1. - smoothstep(.25, .75, l)) * .8); colour = mix(colour, colour * colour * (3. - 2. * colour), uRough * .22);
  vec2 q = vUV - .5; colour *= 1. - uFinish.y * smoothstep(.16, .62, dot(q, q) * 1.5);
  colour += (hash(gl_FragCoord.xy + fract(uTime) * 311.) - .5) * max(uFinish.z * (1. - .6 * l), 1. / 255.);
  finalColor = vec4(clamp(colour, 0., 1.), 1.);
}`,Aa=`${ee}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,Ua=`${ee}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,Va=`${ee}${Ge}${cs}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
flat in vec4 vLook;
flat in vec4 vOwn;
out vec4 finalColor;
uniform sampler2D uReflect;
uniform sampler2D uSmear;
float band(float v, float a, float b, float s) { return smoothstep(a - s, a + s, v) * smoothstep(b + s, b - s, v); }
vec2 rings(vec2 p) {
  vec2 push = vec2(0.);
  for (int i = 0; i < 3; i++) {
    float o = float(i); vec2 q = p * (1.3 + o * .5) + o * 7.3, c = floor(q); float beat = uTime * (1.1 + .3 * o) + hash(c + o) * 9., k = floor(beat), age = beat - k;
    if (hash(c + k * 1.7 + o * 3.) > uRain * .95) continue;
    vec2 d = fract(q) - .25 - .5 * vec2(hash(c + k), hash(c - k)); float r = length(d);
    push += d / max(.01, r) * sin((r - age * .5) * 46.) * smoothstep(.09, .0, abs(r - age * .5)) * (1. - age);
  }
  return push;
}
void main() {
  vec3 p = vPlace, way = normalize(uEye - p); vec2 q = p.xz, a = abs(q); float s = max(.02, fwidth(q.x) + fwidth(q.y)) * .6;
  float avenue = step(a.x, ${Re}.), side = step(a.y, ${ro}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${Re}. - a.x : ${ro}. - a.y) : min(a.x - ${Re}., a.y - ${ro}.);
  if (road > .5) {
    paint = vec3(.050, .051, .056) * (.7 + .6 * grit) * (.8 + .45 * broad);
    // Patches where the road has been dug up, and the darker tracks of tyres.
    vec2 pc = floor(q / vec2(3.1, 5.7)); paint *= hash(pc + 5.) > .84 ? .74 : 1.;
    float lane = avenue > .5 ? a.x : a.y; paint *= 1. - .2 * smoothstep(.5, .1, abs(abs(lane - (avenue > .5 ? (lane < 4.5 ? 2.5 : 6.4) : 3.3)) - .75));
    float crack = smoothstep(.035, .0, abs(noise(q * .8 + 90.) - .5)) * step(.55, broad); paint *= 1. - .35 * crack;
    float mark = 0., yellow = 0., up = a.y, along = a.x;
    if (avenue > .5 && up > 12.7) {
      yellow = band(a.x, .10, .24, s); mark = max(mark, band(a.x, 4.40, 4.54, s) * band(fract(q.y / 6.), .02, .52, s / 6.)); mark = max(mark, band(a.x, 8.62, 8.76, s));
      float mine = q.y > 0. ? step(q.x, -.1) : step(.1, q.x); mark = max(mark, mine * band(up, 12.75, 13.15, s) * step(a.x, 8.6));
      // An arrow in each lane before the lights.
      vec2 w = vec2(mod(a.x, 4.5) - 2.2, up - 20.);
      float arrow = max(
        band(w.y, -1., 2.2, s) * smoothstep(.09 + s, .09 - s, abs(w.x)),
        step(-2.2, w.y) * step(w.y, -.9) * smoothstep(s, -s, abs(w.x) - .42 * (w.y + 2.2) / 1.3)
      );
      mark = max(mark, arrow * mine);
    }
    if (side > .5 && along > 14.4) {
      mark = max(mark, band(a.y, .0, .08, s) * band(fract(q.x / 5.), .02, .5, s / 5.)); float mine = q.x < 0. ? step(q.y, -.1) : step(.1, q.y);
      mark = max(mark, mine * band(along, 14.6, 15., s) * step(a.y, 6.7)); mark = max(mark, band(a.y, 6.64, 6.76, s));
    }
    if (avenue > .5) mark = max(mark, band(up, 7.5, 11.7, s) * band(fract(q.x / .98), .25, .75, s / .98) * step(a.x, 8.7));
    if (side > .5) mark = max(mark, band(along, 9.6, 13.8, s) * band(fract(q.y / .98), .25, .75, s / .98) * step(a.y, 6.7));
    if (avenue * side > .5) { // The two long diagonals.
      vec2 d1 = normalize(vec2(9., 7.)), d2 = normalize(vec2(9., -7.)); float c1 = abs(dot(q, vec2(-d1.y, d1.x))), c2 = abs(dot(q, vec2(-d2.y, d2.x)));
      float m1 = step(c1, 1.95) * band(fract(dot(q, d1) / .98), .25, .75, s / .98), m2 = step(c2, 1.95) * band(fract(dot(q, d2) / .98), .25, .75, s / .98); mark = max(mark, c1 < c2 ? m1 : m2); }
    float worn = smoothstep(.12, .5, grit * .6 + mid * .5); paint = mix(paint, vec3(.52, .53, .52), mark * worn * .88); paint = mix(paint, vec3(.55, .36, .07), yellow * worn * .85);
    // Manhole covers.
    vec2 cover = mod(q + vec2(3.2, 7.), vec2(12.8, 21.)) - vec2(6.4, 10.); float m = length(cover);
    paint = mix(paint, vec3(.035) * (.6 + .8 * step(.5, fract(cover.x * 5.)) * step(.5, fract(cover.y * 5.))), smoothstep(.42, .38, m));
    gutter = smoothstep(1.4, .0, edge);
  } else {
    float ax = a.x < 17.5 ? 1. : 0.; vec2 t = q / vec2(.62, .62); vec2 c = floor(t), g = abs(fract(t) - .5); float joint = smoothstep(.5 - s * 1.2 - .03, .5, max(g.x, g.y)) * smoothstep(.5, .15, s);
    paint = mix(vec3(.17, .16, .155), vec3(.21, .185, .165), hash(floor(q / 3.7))) * (.72 + .36 * hash(c)) * (.8 + .35 * grit) * (.75 + .4 * broad) * (1. - .45 * joint);
    float strip = band(edge, .75, 1.1, s) * step(edge, 3.); paint = mix(paint, vec3(.46, .32, .05) * (.7 + .4 * step(.5, fract(q.x * 6.)) * step(.5, fract(q.y * 6.))), strip * .85);
    kerb = band(edge, -.1, .24, s); paint = mix(paint, vec3(.30, .30, .29) * (.7 + .4 * grit), kerb);
    // Gum, spills and oil round the stalls.
    paint *= 1. - .4 * smoothstep(.62, .75, noise(q * 2.7 + 11.));
  }
  // Stains, spilt oil, and scraps trodden flat.
  float oil = smoothstep(.60, .74, noise(q * .47 + 70.) * .7 + noise(q * 1.9 + 7.) * .3), stain = smoothstep(.45, .8, noise(q * .9 + 21.) * .6 + noise(q * 3.7) * .4);
  paint *= mix(vec3(1.), vec3(.50, .45, .36), uGrit * stain * (road > .5 ? .7 : 1.)); paint *= 1. - .6 * uGrit * oil;
  {
    vec2 c = floor(q * 1.15), f = fract(q * 1.15) - .5; float h = hash(c + 17.); vec2 o = f - .5 * (vec2(hash(c + 3.), hash(c + 5.)) - .5);
    float a = h * 40.; o = mat2(cos(a), sin(a), -sin(a), cos(a)) * o;
    float scrap = step(max(abs(o.x) * 1.5, abs(o.y)), .07 + .09 * hash(c + 9.)) * step(
      1. - (road > .5 ? .13 : .34) * uGrit * (.4 + 1.2 * smoothstep(.35, .7, noise(q * .16 + 4.))), h
    );
    paint = mix(paint, mix(vec3(.42, .40, .34), .5 * vec3(hash(c + 1.), hash(c + 2.) * .7, hash(c + 4.) * .6), step(.6, hash(c + 6.))), scrap * .85);
  }
  float hollow = noise(q * .34 + 3.) * .55 + noise(q * .95) * .3 + noise(q * 3.1) * .15 + gutter * .16 + (road > .5 ? 0. : -.05);
  float pool = smoothstep(.54 - .08 * uWet, .72 - .06 * uWet, hollow) * smoothstep(.12, .6, uWet) * uPuddles, film = uWet * mix(.55, .8, road);
  // Even on a dry night the road has been washed by a cleaner or a drink, and polished by tyres.
  float sheen = max(film, (.16 + .12 * uGrit) * uNight); sheen = mix(sheen, 1., oil * uGrit * .55);
  pool = max(pool, smoothstep(.62, .70, hollow) * uGrit * .8 * uPuddles);
  paint *= 1. - .48 * uWet;
  float snow = uSnow * smoothstep(
    .62, 1.05,
    uSnow * .8 + (road > .5 ? .5 + mid * .16 + grit * .12 : mid * .6 + broad * .5 + grit * .2) - (avenue * side > .5 ? .72 : road > .5 ? .74 - .42 * smoothstep(.95, 1.5, abs(abs((avenue > .5 ? (a.x < 4.5 ? a.x : a.x - 3.9) : a.y - .8) - 2.5) - .1)) : .30)
  );
  paint = mix(paint, vec3(.38, .42, .48) * (.8 + .3 * grit), snow); pool *= 1. - snow; sheen *= 1. - snow;
  float close = (1. - .55 * clamp(heightAt(q, 3.4) / 18., 0., 1.)) * (1. - .45 * clamp(heightAt(q, 1.6) / 4., 0., 1.));
  vec3 n = vec3(0., 1., 0.), light = lowLight(q, 0.) + lowLight(q, 4.) * .3 + highLight(q, 4.) * .28 + uSkyColour * close + uSunColour * sunlight(p, n) + uFlash * vec3(1.5, 1.7, 2.2) * close;
  vec3 colour = paint * light;
  // The street upside down, sharp in the puddles and drawn out over the wet tarmac.
  vec2 at = gl_FragCoord.xy / uSize, push = uRain > .02 && uMirror > 0. ? rings(q) * smoothstep(.12, .02, fwidth(q.x)) : vec2(0.);
  vec2 wave = (vec2(noise(q * 2.3 + uTime * .5), noise(q * 2.3 + 50. - uTime * .4)) - .5) * .0011 * (1. + uWind) + push * .004,
    bumps = (vec2(hash(floor(q * 26.)), hash(floor(q * 26.) + 9.)) - .5) * .006;
  vec3 mirror = pool > 0. ? textureLod(uReflect, at + wave, .3).rgb : vec3(0.), drawn = textureLod(uSmear, at + bumps, 0.).rgb;
  float edgeOn = facing(way.y, 3.), shine = .13 + 1.1 * edgeOn;
  colour = mix(colour, colour * .45, pool) + mirror * pool * (shine * 2.3) + drawn * sheen * (1. - pool) * shine * (.75 + .5 * grit) * 2.7;
  // Petrol on water splits what it mirrors into colours.
  if (oil > 0. && uGrit > 0.) {
    float thick = noise(q * 1.4 + 3.) * 2. + noise(q * 4.3 - uTime * .05); vec3 rainbow = .5 + .5 * cos(6.28 * (thick + vec3(0., .33, .67)));
    colour += rainbow * drawn * oil * uGrit * .32 * (1. - snow);
  }
  finalColor = vec4(min(throughAir(colour, p, gl_FragCoord.xy), vec3(24.)), crisp(p));
}`,Ea=`${ee}
in vec3 aPosition;
in vec3 aNormal;
in vec2 aUV;
in vec4 aColour;
in vec4 aLook;
uniform sampler2D uFaces;
uniform sampler2D uHands;
out vec3 vPlace;
out vec3 vNormal;
out vec3 vRest;
out vec2 vUV;
flat out vec4 vColour;
flat out vec4 vLook;
void main() {
  float kind = aLook.x, seed = aLook.y, t = uTime; vec3 p = aPosition, n = aNormal; vRest = p;
  if (kind > 10.5) { // Searchlights on the front corners of the theatre, each sweeping at its own pace.
    vec3 from = vec3(seed < .4 ? -32. : -18., 16.4, -14.6 - 2.2 * mod(seed * 4., 2.)), d = normalize(vec3((seed < .4 ? .2 : .1) + .26 * sin(t * .31 + seed * 23.), 1., -.32 + .3 * sin(t * .23 + seed * 31.)));
    vec3 side = normalize(cross(d, vec3(0., 0., 1.))), up = cross(side, d); n = side * p.x + up * p.z; p = from + d * p.y * 58. + n * mix(.4, 5., p.y);
  } else if (kind > 9.5) p.xz += n.zx * vec2(1., -1.) * .25 * sin(t * .6) * (1. - aUV.y);
  else if (kind < 3.5) { // Brighter parts stand forward, and the whole figure breathes.
    vec2 q = clamp(aUV, .02, .98);
    float l = kind < 1.5 ? textureLod(uFaces, vec2(.5 + .5 * (.262 + .5 * q.x), (3. - q.y) / 3.), 4.).r : kind < 2.5 ? textureLod(uHands, vec2(q.x * .5, 1. - q.y * .5), 4.5).r : .5;
    float dome = sin(3.1416 * clamp(aUV.x, 0., 1.)) * sin(3.1416 * clamp(aUV.y * .8 + .1, 0., 1.)); p += n * aLook.z * (.55 * dome + .8 * l) ;
    p += vec3(0., .22, 0.) * sin(t * .7 + seed * 20.) * aUV.y; p.xz += n.zx * vec2(1., -1.) * .3 * sin(t * .43 + seed * 9.) * aUV.y * aUV.y;
    if (kind > 2.5) { float laugh = max(0., sin(t * .55)); p.y += laugh * .22 * abs(sin(t * 6.5)) * aUV.y; p.xz += n.zx * vec2(1., -1.) * .3 * sin(t * 1.1) * aUV.y; }
  } else if (kind < 4.5) p += vec3(0., .3 * sin(t * .5 + seed * 40.), 0.);
  else if (kind < 5.5 || kind > 8.5) {
    float back = 1. - (p.x + 7.4) / 12., wave = sin(p.x * .62 + t * 2.3 + seed * 6.28); p.z += wave * (.08 + 1.5 * back * back);
    n.x -= n.z * cos(p.x * .62 + t * 2.3 + seed * 6.28) * .62 * (.08 + 1.5 * back * back);
    if (kind > 8.5) p.y += .25 * sin(t * 2.9 + p.z * 1.7) * smoothstep(.0, 1., aUV.x);
    float a = -(t * .13 + seed * 6.2832), c = cos(a), s = sin(a), R = 15. + 2.5 * sin(t * .11 + seed * 9.);
    vec3 dir = vec3(s, 0., -c), out3 = vec3(c, 0., s), tip = normalize(vec3(dir.x, .12 * cos(t * .31 + seed * 5.), dir.z)),
      side = normalize(cross(tip, vec3(0., 1., 0.))), up = cross(side, tip);
    float roll = .32; vec3 s2 = side * cos(roll) + up * sin(roll), u2 = up * cos(roll) - side * sin(roll);
    vec3 centre = vec3(2., 17. + 2.2 * sin(t * .31 + seed * 5.), -1.) + out3 * R; p = centre + tip * p.x + u2 * p.y + s2 * p.z; n = normalize(tip * n.x + u2 * n.y + s2 * n.z);
  } else if (kind < 6.5) {
    // Butterflies climb away from the robot's finger and scatter over the street.
    float life = fract(t * .026 + seed), a = seed * 40. + t * (.35 + .3 * fract(seed * 7.)) , r = 1.5 + 24. * life * life;
    vec3 centre = vec3(
      -36. + r * cos(a) * 1.2 + life * 22., 19. + 6. * sin(life * 5. + seed * 9.) - 5. * life + .5 * sin(t * 3.1 + seed * 50.), 1. + r * sin(a) * .55
    );
    float heading = a + 1.7, flap = sin(t * 13. + seed * 60.) * .95 + .25, size = .7 * smoothstep(0., .08, life) * smoothstep(1., .85, life);
    vec3 f = vec3(cos(heading), 0., sin(heading)), s = vec3(-f.z, 0., f.x) * aLook.w; vec3 w = s * cos(flap) + vec3(0., 1., 0.) * sin(flap);
    p = centre + (w * aUV.x + f * (aUV.y - .5) * 1.25) * size; n = normalize(cross(f, w));
  } else if (kind > 7.5) {
    vec3 d = uSpotTo - uSpotFrom, side = normalize(cross(d, vec3(1., .2, 0.))), up = normalize(cross(side, d));
    p = uSpotFrom + d * p.y + (side * p.x + up * p.z) * mix(.15, 3.4, p.y); if (uSpot < .01) p = vec3(0., -90., 0.);
  }
  vPlace = p; vNormal = n; vUV = aUV; vColour = aColour; vLook = aLook; p.y *= uMirror; gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,Ha=`${ee}
in vec3 vPlace;
in vec3 vNormal;
in vec3 vRest;
in vec2 vUV;
flat in vec4 vColour;
flat in vec4 vLook;
out vec4 finalColor;
uniform sampler2D uFaces;
uniform sampler2D uHands;
uniform sampler2D uChef;
uniform sampler2D uWords;
uniform sampler2D uDancer;
float grey(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
float face(vec2 q, float lod) { return grey(texture(uFaces, vec2(.5 + .5 * (.262 + .5 * clamp(q.x, .003, .996)), (3. - clamp(q.y, .01, .99)) / 3.), lod).rgb); }
void main() {
  if (uMirror < 0. && vPlace.y < .05) discard;
  float kind = floor(vLook.x + .5), seed = vLook.y, t = uTime, slice = vLook.w; vec2 u = vUV;
  vec3 tint = vColour.rgb, n = normalize(vNormal), way = normalize(uEye * vec3(1., uMirror, 1.) - vPlace), c = vec3(0.); float solid = 0.;
  // Old projectors slip now and then. The worn-out ones hardly stop.
  float worn = step(.88, seed), beat = floor(t * 9.), slip = step(mix(.978, .60 - .12 * uGrit, worn), hash(beat + seed * 77.)), row = floor(vPlace.y * 1.7 + beat * 3.);
  float push = slip * (hash(row + beat) - .5) * step(.45, hash(row * 1.7 + beat)); float power = (.90 + .10 * noise(vec2(t * 8., seed * 60.))) * (1. - slip * .3);
  if (worn > .5) power *= .25 + .9 * step(.32 + .12 * uGrit, noise(vec2(t * 1.3, seed * 31.))) * (.55 + .45 * step(.3, hash(beat * 1.3 + seed)));
  if (kind == 1.) {
    u.x += push * .10; float l = face(u, -.4), r = face(u + vec2(.006, 0.), -.3), b = face(u - vec2(.006, 0.), -.3), soft = face(u, 4.);
    // Pink skin, violet shade and a cold rim, from a black and white picture.
    float edge = clamp((l - soft) * 2.2, 0., 1.); l = clamp(l + (l - face(u, 2.6)) * 1.3, 0., 1.);
    vec3 body = mix(vec3(.16, .05, .80), vec3(1.25, .13, .50), smoothstep(.10, .55, l));
    body = mix(body, vec3(1.35, .88, 1.05), smoothstep(.55, .95, l)); l *= l * 1.35 + .02;
    c = body * (l * .62 + .012) + vec3(.10, .62, 1.) * edge * edge * .55 + vec3(r - l, 0., b - l) * vec3(.4, 0., .5);
    float fade = smoothstep(0., .10, u.x) * smoothstep(1., .62, u.x) * smoothstep(0., .22, u.y) * smoothstep(1., .93, u.y);
    fade = max(
      fade, smoothstep(.0, .04, u.x) * smoothstep(.12, .3, l) * smoothstep(0., .1, u.y) * smoothstep(1., .95, u.y) * smoothstep(1., .9, u.x)
    );
    c += vec3(.030, .006, .085) + vec3(.05, .01, .12) * soft; c *= fade; solid = clamp(.62 + l * .9 + soft * .5, 0., .97) * fade;
  } else if (kind == 2.) {
    u.x += push * .08; vec2 q = clamp(u, .004, .996); vec3 a = texture(uHands, vec2(q.x * .5, 1. - q.y * .5), -.4).rgb;
    float r = texture(uHands, vec2(min(.996, q.x + .006) * .5, 1. - q.y * .5)).r;
    float key = smoothstep(.13, .34, a.r), wide = smoothstep(.10, .4, textureLod(uHands, vec2(q.x * .5, 1. - q.y * .5), 4.).r);
    float warm = clamp((a.r - a.b) * 2.4, 0., 1.), l = grey(a); vec3 metal = mix(vec3(.02, .30, .42), vec3(.55, 1.35, 1.30), smoothstep(.1, .75, l));
    c = mix(metal * (.02 + l * l * .75), vec3(1.25, .66, .10) * (a.r * a.r * .9 + .03), warm) * key; c.r += (r - a.r) * .3 * key;
    c += vec3(.01, .10, .10) * wide * .5;
    float fade = smoothstep(0., .22, u.y + u.x * .12) * smoothstep(1., .97, u.y) * smoothstep(0., .1, u.x) * smoothstep(1., .96, u.x); c *= fade;
    solid = clamp(key * .86 + wide * .12, 0., .9) * fade;
  } else if (kind == 3.) {
    u.x += push * .06; vec4 a = texture(uChef, vec2(clamp(u.x, .002, .998), .995 - u.y * .735 - .26 * 1.), -.3);
    vec4 wide = textureLod(uChef, vec2(clamp(u.x, .002, .998), .995 - u.y * .735 - .26), 4.); float fade = smoothstep(0., .16, u.y); vec3 k = a.rgb;
    k *= k;
    c = (k * 1.05 + a.a * vec3(.05, .022, .005)) * vec3(1.15, 1., .85) + max(0., wide.a - a.a) * vec3(1.1, .5, .12) * .45; c *= fade; solid = a.a * .86 * fade;
  } else if (kind == 4.) {
    u.x += push * .05; float a = texture(uWords, u, -.3).a, halo = textureLod(uWords, u, 3.5).a; float deep = 1. - slice * .19;
    c = mix(tint, vec3(1.), .55 * a * step(slice, .5)) * (a * a * .95 * deep * deep + halo * .05) * mix(1., .62, step(.5, slice));
    solid = a * .3 * deep;
    if (worn > .5) { float snow = hash(floor(vUV * vec2(70., 210.)) + beat); c += tint * snow * .5 * step(slice, .5) * step(.35, noise(vec2(vUV.y * 6. + t * 2., beat * .1))); }
  } else if (kind == 5.) {
    float front = dot(n, way); if (front < 0.) discard; float rim = facing(front, 2.2); vec2 s = vec2(vUV.x * 20., vUV.y * 14.);
    s.y += .5 * mod(floor(s.x), 2.); float scale = length(fract(s) - vec2(.35, .5));
    float patch3 = smoothstep(.40, .46, noise(vRest.xz * .55 + seed * 30. + 3.) + .10 * vRest.y);
    vec3 skin = mix(vec3(.75, .72, .85), seed < .25 ? vec3(1.5, .26, .05) : vec3(1.35, .78, .10), patch3 * step(.06, vUV.x));
    c = skin * (.10 + .52 * front * front) * (.72 + .4 * smoothstep(.62, .35, scale)) + vec3(.25, .65, 1.2) * rim * .5;
    float eye = length(vec2(vRest.x - 3.7, vRest.y - .28)); c = mix(c, vec3(.0), smoothstep(.20, .14, eye));
    c += vec3(1.6) * smoothstep(.07, .03, length(vec2(vRest.x - 3.75, vRest.y - .34))); solid = .86 + .1 * rim;
  } else if (kind == 9.) { float ray = .55 + .45 * sin(vUV.y * 60.), out2 = vUV.x;
  c = mix(
    seed < .25 ? vec3(1.4, .42, .16) : vec3(1.3, .85, .25), vec3(.4, .85, 1.5), out2
  ) * ray * (1. - out2 * out2) * .6 + vec3(.3, .7, 1.2) * smoothstep(.82, .95, out2) * .2 * (1. - smoothstep(.96, 1., out2));
  solid = .5 * (1. - out2);
  } else if (kind == 6.) {
    vec2 q = vUV - vec2(0., .5);
    float r = length(q), a = atan(q.y, q.x), top = .98 * pow(max(0., cos(1.75 * (a - .62))), .55),
      low = .68 * pow(max(0., cos(2.1 * (a + .82))), .6), far = max(top, low), shape = smoothstep(far, far - .05, r);
    if (shape < .02) discard;
    float rim = smoothstep(far - .22, far - .06, r), vein = smoothstep(.10, .0, abs(fract(a * 2.6) - .5));
    c = (tint * mix(.9, .10, rim) * (1. - .55 * vein) + vec3(.12, .4, .5) * smoothstep(far - .07, far - .02, r) + vec3(1.) * smoothstep(.10, .02, q.x) * .3) * shape;
    solid = .5 * shape;
  } else if (kind == 7.) {
    float edge = abs(dot(n, normalize(vec3(way.x, 0., way.z) + 1e-4)));
    c = tint * pow(edge, 1.6) * facing(vUV.y, 1.5) * smoothstep(0., .25, vUV.y) * (.20 + .08 * noise(vec2(vUV.x * 60., t * .7)) + .06 * noise(vPlace.xz * .7 + vec2(0., t))) * mix(1., uNocturne, slice);
  }
  else if (kind == 10.) {
    // Filmed against black, so whatever is dark is thin air. The cloth of the dress is the darkest thing worth keeping.
    u.x += push * .07; vec2 q = vec2(clamp(u.x, .003, .997), 1. - clamp(u.y, .003, .997)); vec3 a = texture(uDancer, q, -.5).rgb;
    float split = texture(uDancer, q + vec2(.007, 0.)).r, wide = textureLod(uDancer, q, 4.5).r;
    float key = smoothstep(.10, .26, max(a.r, a.b * .8 - .02)); vec3 k = pow(a, vec3(1.7));
    c = k * vec3(1.35, 1.12, 1.4) * key + vec3(.05, .35, .5) * max(0., split - a.r) * .5 + tint * wide * wide * .5;
    float fade = smoothstep(0., .03, u.y) * smoothstep(1., .86, u.y) * smoothstep(0., .08, u.x) * smoothstep(1., .92, u.x);
    c *= fade * uNocturne; solid = key * mix(.94, .72, uNight) * fade * uNocturne;
  } else if (kind == 11.) {
    float edge = abs(dot(n, way)); c = tint * pow(edge, 3.5) * smoothstep(0., .015, vUV.y) * facing(vUV.y, 1.8) * (.15 + .05 * noise(vec2(vUV.y * 9. - t * .4, seed * 40.))) * uGala * uNight;
    finalColor = vec4(c, 0.); return;
  }
  else { float edge = abs(dot(n, vec3(0., 0., 1.))); c = tint * (.055 + .03 * noise(vPlace.xz * .6 + t * .3)) * (1. - .55 * vUV.y) * uSpot; finalColor = vec4(c, 0.); return; }
  if (kind != 7.) {
    // Built up from fine horizontal lines, with a brighter one climbing through them.
    float lines = vPlace.y * 3.6 - t * .5, near = smoothstep(.75, .25, fwidth(lines));
    float line = mix(1., .66 + .62 * smoothstep(.15, .5, abs(fract(lines) - .5)), near);
    float climb = fract(t * .085 + seed * 3.) * 40. - 4., above = (vPlace.y - climb) * 1.1, band = exp(-above * above);
    c *= line * (1. + band * .9) * (.93 + .14 * hash(floor(gl_FragCoord.xy * .5) + floor(t * 20.))); c += tint * slip * .10 * step(.6, hash(row)) * step(.02, solid);
  }
  float gain = uHolo * power; finalColor = vec4(c * gain, min(.95, solid * min(1., gain) * .92));
}`,Fa=`
/** Looks through a window into a small lit room behind it. */
vec3 inside(vec2 at, vec2 size, float deep, vec3 way, float seed, vec3 lamp) {
  vec3 p = vec3(at * size, 0.), inv = 1. / max(abs(way), vec3(1e-3)) * sign(way + 1e-6);
  float tx = way.x > 0. ? (size.x - p.x) * inv.x : -p.x * inv.x, ty = way.y > 0. ? (size.y - p.y) * inv.y : -p.y * inv.y, tz = deep * inv.z, t = min(tx, min(ty, tz));
  vec3 q = p + way * t, c;
  if (t == tz) {
    c = mix(vec3(.62, .54, .44), vec3(.50, .56, .60), hash(seed + 2.)); float shelf = step(q.y, size.y * (.3 + .4 * hash(floor(q.x * 1.3) + seed)));
    c *= mix(1., .35 + .3 * hash(floor(q.xy * vec2(3., 4.)) + seed), shelf);
  }
  else if (t == ty) c = way.y > 0. ? vec3(1.) : mix(vec3(.30, .20, .13), vec3(.26, .27, .28), hash(seed + 4.)) * (.75 + .25 * step(.5, fract(q.z * 1.7)));
  else c = vec3(.5, .46, .42);
  // Furniture: a low block somewhere on the floor.
  vec3 off = q - vec3(size.x * .5, size.y * .92, deep * .5);
  return c * lamp * (.34 + 1.5 / (1. + dot(off, off) * .42));
}

/** What is behind the glass of each kind of shop. 'f' is in metres from the bottom left. */
vec3 trade(float type, float own, vec2 f, vec2 size, vec3 inward, vec3 lamp, out float shut) {
  shut = 0.; float t = uTime; vec2 b = f + inward.xy / inward.z * 1.4, g = f / size;
  vec3 room = inside(vec2(g.x, g.y), size, 5., inward, own * 40., lamp * 1.25) ;
  float walls = step(0., b.x) * step(b.x, size.x) * step(0., b.y) * step(b.y, size.y);
  if (type == 0.) {
    float who = smoothstep(.34, .26, abs(fract(b.x / 1.05) - .5)) * step(b.y, 1.25 + .18 * hash(floor(b.x / 1.05)));
    return room * 1.5 * (1. - .8 * who * walls) + lamp * .25 * noise(b * 3. + t * .4);
  }
  if (type == 1. || type == 11.) {
    vec2 c = floor(b / vec2(.52, .86)), q = fract(b / vec2(.52, .86)) - .5; float beat = hash(c + floor(t * (2. + 3. * hash(c))));
    vec3 m = .5 + .5 * cos(6.28 * (hash(c * 1.7 + 3.) + vec3(0., .33, .67)) + t * 1.3);
    float face = smoothstep(.46, .36, max(abs(q.x), abs(q.y) * .92)); float spin = smoothstep(.05, .0, abs(length(q * vec2(.52, .86)) - .15));
    return room * .35 + face * walls * (m * (.5 + 1.5 * beat) + spin * vec3(1.6)) ;
  }
  if (type == 2.) {
    float shelf = step(.12, fract(b.y / .62)), item = hash(floor(vec2(b.x / .34, b.y / .62)) + own);
    vec3 c = room * .5 + shelf * walls * mix(vec3(.9, .62, .16), vec3(.4, .5, .5), step(.5, item)) * item * .9 * lamp;
    vec2 d = abs(fract(vec2(f.x + f.y, f.x - f.y) / .42) - .5); return c * (1. - .8 * smoothstep(.44, .48, max(d.x, d.y)));
  }
  if (type == 3.) {
    float bad = .55 + .45 * step(.25, noise(vec2(floor(t * 11.), own * 9.)));
    float pane = .5 + .5 * smoothstep(0., 1.6, abs(f.y - 1.7)),
      who = smoothstep(.5, .2, length((f - vec2(1.4 + .3 * sin(t * .3 + own * 9.), .9)) * vec2(1.3, .8)));
    vec3 c = vec3(.16, .62, .56) * (.75 + .3 * noise(f * 5.)) * bad * (1. - .7 * who); vec2 k = abs(f - vec2(3.4, 2.3));
    float x = max(step(max(k.x * 3., k.y), .42), step(max(k.x, k.y * 3.), .42));
    return mix(c, vec3(2.4, .18, .14), x) * (1. - .7 * step(.93, abs(g.x * 2. - 1.)));
  }
  if (type == 4.) {
    vec2 c = floor(b / vec2(.22, .34)); float s = step(.16, fract(b.y / .34));
    return vec3(1.05, 1.2, 1.12) * (.65 + room * .3) * (1. - s * walls * .75) + s * walls * (.35 + .8 * vec3(hash(c), hash(c + 5.) * .9 + .1, hash(c + 9.)));
  }
  if (type == 5.) {
    float bar = sin(b.x * 5. - t * 1.7) * sin(b.x * 2.3 + t * .9);
    return room * .4 + walls * mix(vec3(1.5, .12, 1.1), vec3(.12, .5, 1.8), .5 + .5 * sin(b.x * 1.8 + t * .7)) * (.35 + .8 * smoothstep(-.1, .7, bar)) * (.5 + .5 * g.y);
  }
  if (type == 6. || type == 16.) {
    vec2 z = type == 16. ? size : vec2(.78, .66), h = type == 16. ? f : b, c = floor(h / z), q = fract(h / z) - .5;
    float id = hash(c + floor(own * 50.)), on = step(.3, id), screen = smoothstep(.44, .38, max(abs(q.x), abs(q.y)));
    float grain = hash(floor(h * 34.) + floor(t * 16.)), roll = smoothstep(.12, 0., abs(fract(q.y - t * .5 + id) - .5));
    vec3 show = id > .72 ? .5 + .5 * cos(6.28 * (floor(q.x * 7. + 3.5) / 7. + vec3(0., .33, .67))) : vec3(.55, .72, 1.1) * (.35 + .9 * grain) + roll * .4;
    return (type == 16. ? vec3(.02) : room * .18) + screen * on * show * 1.15 * (type == 16. ? 1. : walls);
  }
  if (type == 7.) {
    vec2 q = (f - vec2(size.x * .5, 1.55)) / 1.15; q.y -= .25; float x = q.x * q.x + q.y * q.y - .42, heart = x * x * x - q.x * q.x * q.y * q.y * q.y;
    vec3 c = mix(vec3(.5, .02, .20), vec3(1.5, .22, .62), g.y) * (.7 + .3 * sin(t * .8 + g.x * 3.));
    return c + vec3(1.9, .75, 1.2) * smoothstep(.02, .0, abs(heart)) ;
  }
  if (type == 8.) {
    vec2 q = b * vec2(.9, 1.1); float ripple = pow(1. - abs(noise(q * 3.2 + t * .35) - noise(q * 3.2 + 9. - t * .3)), 7.);
    vec3 c = vec3(.03, .30, .75) * (.65 + .5 * g.y) + vec3(.2, .7, 1.) * ripple * .5;
    for (int i = 0; i < 4; i++) {
      float o = float(i) + own * 9.; vec2 at = vec2(size.x * (.5 + .4 * sin(t * (.21 + .06 * o) + o * 2.)), .7 + .5 * float(i) + .1 * sin(t + o));
      vec2 d = (b - at) * vec2(2.2, 5.5); c = mix(c, vec3(1.3, .42, .1), smoothstep(1., .6, length(d)));
    }
    return c * (1. - .75 * smoothstep(.46, .49, abs(fract(f.x / 1.5) - .5)));
  }
  if (type == 9.) {
    vec2 z = vec2(.86, 1.02), c = floor(b / z), q = (fract(b / z) - .5) * z;
    float r = length(q), a = atan(q.y, q.x) + t * (3. + 2. * hash(c)) * step(.35, hash(c + 2.)); vec3 m = vec3(.78, .84, .88) * (.8 + .2 * room);
    m = mix(m, vec3(.08, .10, .14) + .35 * step(.2, sin(a * 3.)) * vec3(hash(c), .4, hash(c + 4.)) , smoothstep(.32, .30, r));
    m *= 1. - .5 * smoothstep(.03, .0, abs(r - .33)); return mix(room, m, walls * step(b.y, 2.05));
  }
  if (type == 10.) {
    float s = abs(f.y - 1.7 - .45 * sin(f.x * 2.6) - .16 * sin(f.x * 6.1 + 1.));
    return room * vec3(.75, .10, .07) + vec3(2.4, .22, .12) * smoothstep(.09, .03, s) * step(.5, f.x) * step(f.x, size.x - .5) + vec3(.3, .01, .01) * exp(-s * 2.5);
  }
  if (type == 12.) {
    float bulbs = smoothstep(.10, .05, length(vec2(fract(b.x / .4) - .5, (b.y - 2.35) / .4)));
    float mirror = step(.12, abs(fract(b.x / 1.5) - .5)) * step(1., b.y) * step(b.y, 2.1);
    return room * (.7 + .5 * mirror) + bulbs * walls * vec3(2., 1.6, 1.1);
  }
  if (type == 13.) {
    float h = hash(floor(b.x / .07) + floor(b.y / .4) * 31.), s = step(.1, fract(b.y / .4)) * step(fract(b.y / .4), .62 + .3 * h);
    return room * .3 + walls * s * lamp * (.12 + .55 * vec3(hash(h * 9.), hash(h * 5.) * .7, hash(h * 3.) * .5));
  }
  shut = 1.;
  if (type == 14.) {
    float plank = floor(f.y / .42 + .3 * sin(f.x * .4 + floor(f.y / .42) * 2.)),
      gap = smoothstep(.0, .06, abs(fract(f.y / .42 + .3 * sin(f.x * .4 + plank * 2.)) - .5) * -1. + .5);
    vec3 c = vec3(.17, .115, .07) * (.6 + .7 * hash(plank + own * 9.)) * (.8 + .4 * noise(f * vec2(1.5, 24.))) * mix(.15, 1., gap);
    vec2 n = floor(f / vec2(.8, 1.1)); vec2 q = fract(f / vec2(.8, 1.1));
    if (hash(n + own * 33.) > .55 && min(q.x, q.y) > .12) c = vec3(.38, .35, .28) * (.6 + .4 * hash(floor(f * vec2(9., 14.)))); return c;
  }
  return vec3(.17, .18, .19) * (.6 + .4 * smoothstep(.1, .5, abs(fract(f.y / .16) - .5)));
}
`,Na=`${ee}${Ge}${cs}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
flat in vec4 vLook;
flat in vec4 vOwn;
out vec4 finalColor;
uniform sampler2D uSigns;
uniform sampler2D uPosters;
uniform sampler2D uReel;
${Fa}
/** Whether a room is lit. A few people come home or go to bed while you watch, and their lamp takes a moment to change. */
float lately(float who, float share) {
  float at = uTime / (150. + 160. * hash(who * 83.)) + who * 9., n = floor(at), change = .75;
  float before = step(change, hash(who * 61. + n - 1.)) * .5, after = step(change, hash(who * 61. + n)) * .5;
  return mix(step(fract(who + before), share), step(fract(who + after), share), smoothstep(0., .004, fract(at)));
}
void main() {
  float kind = floor(vLook.x + .5), seed = vLook.y, extra = vLook.w;
  vec3 n = normalize(vNormal), p = vPlace, way = normalize(uEye - vec3(p.x, p.y * 1., p.z));
  if (uMirror < 0.) { way = normalize(vec3(uEye.x, -uEye.y, uEye.z) - p); }
  vec3 paint = vColour.rgb, glow = vec3(0.); float polish = 0., bare = 1.;
  float grime = noise(p.xz * 1.7 + p.y * .9) * .5 + noise(p.xz * 6.1 + p.y * 4.3) * .5;
  float through = 0.;

  if (kind == 2.) {
    // A wall of windows. vUV is in metres.
    float style = floor(seed), id = floor(fract(seed) * 997.), wide = extra; vec2 at = vUV;
    vec3 along = normalize(cross(vec3(0., 1., 0.), n)); vec3 look = -way; vec3 inward = vec3(dot(look, along), look.y, max(.05, -dot(look, n)));
    // Years of rain running down from every ledge.
    float run = noise(vec2(at.x * 3.1, at.y * .16)) * .6 + noise(vec2(at.x * 9.3, at.y * .35)) * .4;
    paint *= mix(vec3(1.), vec3(.42, .36, .27), uGrit * smoothstep(.42, .75, run) * .85); paint *= 1. - uGrit * .42 * smoothstep(6., 0., at.y);
    if (at.y < 8. && uGrit > .2) { vec4 tag = graffiti(at * .8, hash(id)); paint = mix(paint, tag.rgb, tag.a * smoothstep(.2, 1.1, uGrit) * smoothstep(8., 5., at.y) * .7); }
    paint *= .72 + .4 * grime; paint *= 1. - .28 * noise(vec2(at.x * 2.3, at.y * .13)) * smoothstep(0., 8., at.y);
    vec2 size = style < .5 ? vec2(3.2, 3.2) : style < 1.5 ? vec2(2.4, 3.2) : style < 2.5 ? vec2(2.8, 3.2) : vec2(2.2, 3.2);
    vec4 hole = style < .5 ? vec4(.10, .06, .90, .74) : style < 1.5 ? vec4(.03, .10, .97, .95) : style < 2.5 ? vec4(.015, .30, .985, .84) : vec4(.20, .28, .80, .80);
    bool shop = vColour.a > .5 && at.y < 4.1;
    vec2 cell, f; float base = shop ? 0. : 4.4;
    if (shop) { size = vec2(4.8, 4.1); hole = vec4(.05, .03, .95, .78); }
    cell = floor(vec2(at.x, at.y - base) / size); f = fract(vec2(at.x, at.y - base) / size);
    if (at.y < base) { hole = vec4(2.); }
    float who = hash(cell + id * 1.37), row = hash(vec2(cell.y, id));
    vec2 soft = fwidth(at) / size + 1e-4;
    vec2 e = smoothstep(hole.xy - soft, hole.xy + soft, f) * smoothstep(hole.zw + soft, hole.zw - soft, f); float glass = e.x * e.y;
    if (cell.x * size.x + size.x > wide + .1) glass = 0.;
    // Bars across the glass.
    float bars = shop ? 3. : style < .5 ? 2. : style > 2.5 ? 2. : 1.; vec2 g = (f - hole.xy) / (hole.zw - hole.xy);
    if (bars > 1.) glass *= smoothstep(.02, .02 + soft.x * bars * 2., abs(fract(g.x * bars + .5) - .5) * 2. / 1.);
    if (glass > .001) {
      float home = style < .5 || style > 2.5 ? 1. : 0., share = mix(uOffice * (.45 + .9 * row), uHomes, home), on = lately(who, share);
      if (!shop && hash(cell * 3.1 + id) < .11 * uGrit) { on = 0.; glass *= .25; paint = vec3(.12, .085, .055) * (.7 + .5 * hash(floor(at.y * 3.))); }
      vec3 lamp = home > .5 ? mix(vec3(1.5, .82, .36), vec3(1.35, 1.12, .82), hash(who * 91.)) : mix(vec3(1.05, 1.18, 1.2), vec3(1.4, 1.12, .74), step(.72, hash(who * 57.)));
      float bright = .55 + .75 * hash(who * 13.), deep = 3.6;
      if (shop) {
        float shut = step(.86 - .5 * (1. - uOpen), who); on = 1. - shut; bright = 2.1; deep = 6.;
        lamp = who < .22 ? vec3(1.1, 1.3, 1.35) : who < .5 ? vec3(1.6, .86, .34) : who < .68 ? vec3(1.5, .55, .62) : vec3(1.5, 1.15, .7);
        if (shut > .5) { glass = 0.; paint = vec3(.20, .21, .23) * (.7 + .3 * step(.5, fract(at.y * 5.))); }
      }
      vec3 room = inside((f - hole.xy) / (hole.zw - hole.xy), size * (hole.zw - hole.xy), deep, inward, who * 50. + cell.x, lamp) * bright;
      if (shop) { // Things on shelves, and people looking at them.
        float goods = hash(floor(vec2(at.x + inward.x / inward.z * 2., at.y + inward.y / inward.z * 2.) * vec2(3.4, 2.4)) + id);
        room *= .6 + .8 * goods; room += lamp * .5 * vec3(hash(goods * 7.), hash(goods * 17.), hash(goods * 31.)) * goods; }
      else {
        float tv = home * step(hash(who * 31.), .13); room = mix(room, vec3(.25, .45, 1.) * (.5 + .5 * noise(vec2(uTime * 3.1 + who * 90., who * 7.))) * (.5 + room), tv);
        // Curtains and blinds.
        float drop = hash(who * 47.), cloth = home > .5 ? step(abs(g.x - .5) * 2., 1.) * step(1. - drop * .62, abs(g.x - .5) * 2.) : step(1. - drop * drop * .9, g.y);
        vec3 veil = lamp * bright * (.24 + .10 * sin(g.x * (home > .5 ? 60. : 4.) + g.y * (home > .5 ? 0. : 80.))) * mix(vec3(1.), vec3(.9, .72, .5), hash(who * 5.));
        // Now and then somebody crosses the room, and their shadow slides over the cloth: wide and soft, never an outline.
        float often = 26. + 50. * hash(who * 29.), step1 = fract(uTime / often + who * 7.) * often / 4.5, way1 = hash(who * 37.) < .5 ? step1 : 1. - step1;
        vec2 b = vec2(g.x - (way1 * 1.8 - .4), g.y) * size * vec2(1., .72); float tall = 1.35 + .1 * sin(uTime * 5.);
        float shade = exp(-b.x * b.x * 5.) * smoothstep(tall + .3, tall - .4, b.y) * step(step1, 1.) * step(hash(who * 71.), .4);
        room = mix(room, veil, cloth * .92) * (1. - .5 * shade);
      }
      // What the glass itself shows: the sky, and the lights across the road.
      float edge = facing(dot(way, n), 3.); vec2 across = p.xz + n.xz * 9.;
      vec3 seen = uSkyColour * (.35 + .5 * edge) + (highLight(across, 3.) * .30 + lowLight(across, 3.) * .20 * exp(-p.y / 14.)) * (.35 + edge);
      seen *= .8 + .4 * hash(cell + 9.);
      glow += glass * (room * on * mix(.34, 1., uNight) + seen); bare = 1. - glass; polish = .0;
    }
    if (uSnow > 0.) paint = mix(paint, vec3(.7, .76, .84), uSnow * .5 * smoothstep(.12, .0, f.y) * step(base, at.y));
  } else if (kind == 11.) {
    float type = floor(seed), own = fract(seed); vec3 along = normalize(cross(vec3(0., 1., 0.), n)), look = -way, inward = vec3(dot(look, along), look.y, max(.08, -dot(look, n))); float shut;
    vec3 seen = trade(type, own, vUV, vec2(extra, type == 16. ? .46 : 3.45), inward, mix(paint, vec3(1., .9, .8), .15), shut);
    if (shut > .5) { vec4 tag = graffiti(vUV, own); paint = mix(seen, tag.rgb, tag.a * smoothstep(.1, .8, uGrit)); }
    else {
      float dirt = noise(vUV * vec2(2., 1.3) + own * 9.) * .6 + noise(vUV * 7.) * .4;
      glow = seen * mix(.4, 1.15, uNight) * (1. - uGrit * .45 * smoothstep(.45, .8, dirt));
      glow *= type == 16. ? 1. : smoothstep(0., .12, vUV.x) * smoothstep(0., .12, extra - vUV.x) * .8 + .2; bare = .1; paint = vec3(.05);
    }
  } else if (kind == 12.) {
    vec2 cells = vec2(vUV.x * 250., (1. - vUV.y) * 15.), c = floor(cells), q = fract(cells) - .5;
    vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${B.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${B.h}.);
    float on = smoothstep(.35, .6, textureLod(uSigns, at, 1.5).r),
      dot4 = mix(1.05, smoothstep(.5, .3, length(q)) * 1.7, smoothstep(.9, .3, fwidth(cells.x)));
    glow = paint * (on * vColour.a * .6 + .03) * dot4 * uNeon * mix(.6, 1., uNight) * (.9 + .1 * hash(c + floor(uTime * 12.))); paint = vec3(.01);
  } else if (kind == 3.) {
    // Felt and gravel, patched for years, holding the last of the rain.
    float grain = noise(p.xz * 9.) * .5 + noise(p.xz * 23.) * .5, patches = step(.62, noise(p.xz * .33 + seed * 9.)), seam = smoothstep(.05, .0, abs(fract(vUV.x / 2.4) - .5) * 2.4);
    paint *= (.55 + .5 * grain) * (1. - .28 * patches) * (1. - .3 * seam);
    paint *= 1. + 1.1 * uNight;
    float pool = smoothstep(.50, .60, noise(p.xz * .42 + seed * 31.) * .75 + .25 * noise(p.xz * 1.6)) * uWet; polish = pool; paint *= 1. - .4 * uWet;
  } else if (kind == 4.) {
    vec3 c = texture(uSigns, vUV).rgb; c *= c; float beat = 1.;
    if (seed > .86) beat = .55 + .45 * step(.12, fract(sin(floor(uTime * 9.) * 7.13 + seed * 91.) * 437.5)); else if (seed > .74) beat = .6 + .4 * smoothstep(-.2, .2, sin(uTime * 1.7 + seed * 40.));
    // Some have died, and nobody has come to mend them.
    if (fract(seed * 7.31) < .17 * uGrit) beat = .035 + .5 * step(.985, hash(floor(uTime * 13.) + seed * 99.));
    glow = c * vColour.a * uNeon * beat * mix(.42, 1., uNight); paint = c * .3 + .01; glow *= 1. - .35 * uGrit * smoothstep(.4, .8, grime);
  } else if (kind == 5.) {
    // A wall of lamps that shows one campaign after another.
    float turn = uTime * uFilms / 14., slot = mod(seed + floor(turn), 6.), then = mod(slot + 1., 6.); vec2 u = vUV;
    float k = smoothstep(.93, 1., fract(turn)), wipe = step(u.x, k * 1.02); float s = mix(slot, then, wipe);
    vec2 zoom = (u - .5) * (.965 - .03 * sin(uTime * .19 + seed)) + .5; vec3 c = texture(uPosters, (vec2(mod(s, 2.), floor(s / 2.)) + clamp(zoom, .012, .988)) / vec2(2., 3.)).rgb; c *= c;
    { // A film takes over the whole screen for a while, drawn in from the middle.
      int which = seed < 1. ? 0 : seed < 4. ? 1 : 2; float level = uFilm[which], clip = uFilmClip[which]; 
      if (level > 0. && abs(u.y - .5) < level * .5) {
        vec2 reelUV;
        if (clip > 3.5) reelUV = vec2(u.x, (384. + 167. * clamp(u.y, .01, .99)) / 551.);
        else {
          vec2 v = vec2(u.x, vec4(.36, .42, .37, .56)[int(clip)] + (u.y - .5) * .44);
          reelUV = (vec2(mod(clip, 2.), floor(clip / 2.)) + clamp(v, .01, .99)) * vec2(.5, 192./551.);
        }
        vec3 film = texture(uReel, reelUV).rgb;
        c = film * film * .95 + vec3(.9, 1., 1.2) * smoothstep(.02, .0, abs(abs(u.y - .5) - level * .5)) * step(level, .99);
      } }
    vec2 dots = fract(u * vec2(150., 66.)) - .5; float led = mix(1., smoothstep(.62, .25, length(dots)) * 1.35, smoothstep(.9, .3, fwidth(u.x) * 150.));
    c *= led * (1. + .10 * sin(u.y * 9. - uTime * 1.4)); glow = (c * 1.25 + .012) * vColour.a * uNeon * mix(.55, 1., uNight);
    glow += vec3(1.4, 1.2, 1.) * smoothstep(.02, 0., abs(u.x - k * 1.02)) * step(.001, k) * step(k, .999); paint = vec3(.02);
  } else if (kind == 6.) {
    float on = uNight; vec3 c = paint;
    if (extra > 1.5 && extra < 2.5) on = smoothstep(.4, 1., sin(uTime * 2.2 + p.x)) + .1;
    else if (extra > 2.5 && extra < 3.5) on = uOpen * (.88 + .12 * noise(vec2(uTime * 2.4, seed * 90.))) * mix(.5, 1., uNight);
    else if (extra > 3.5 && extra < 4.5) on = uOpen * (.55 + .75 * noise(vec2(uTime * 6., seed * 70. + p.x * 3.)));
    else if (extra > 4.5 && extra < 5.5) on = mix(.5, 1., uNight) * (.25 + .9 * step(.5, fract(seed - uTime * 1.1)));
    else if (extra > 5.5 && extra < 6.5) on = .25 + .75 * step(.3, noise(vec2(uTime * 7., seed * 50.)));
    else if (extra > 6.5 && extra < 7.5) { float s = fract((vUV.x + vUV.y * 1.6 - uTime * .35)); c = s < .33 ? vec3(1.) : s < .66 ? vec3(1., .05, .06) : vec3(.05, .16, 1.); }
    else if (extra > 7.5 && extra < 8.5) { float dead = .3 * uGrit; on = uNight * (seed < dead ? .01 : seed < dead + .12 * uGrit ? .3 + .7 * step(.35, noise(vec2(uTime * 14., seed * 90.))) : 1.); }
    else if (extra > 8.5 && extra < 9.5) { on = .5 + .8 * noise(vec2(uTime * 7. + p.y * 4., seed * 40.)); c = mix(c, vec3(1., .75, .25), smoothstep(1.5, .9, p.y)); }
    else if (extra > 24.5) on = step(.5, fract(uTime * 2.3 + seed)) * step(.4, fract(uTime * 9.2));
    else if (extra > 9.5 && extra < 12.5) on = abs(uSignals.x - (12. - extra)) < .5 ? 1. : .015;
    else if (extra > 12.5 && extra < 15.5) on = abs(uSignals.y - (15. - extra)) < .5 ? 1. : .015;
    else if (extra > 15.5 && extra < 16.5) on = uSignals.z > 1.5 ? 1. : uSignals.z > .5 ? step(.5, fract(uTime * 1.6)) : .015;
    else if (extra > 16.5 && extra < 17.5) on = uSignals.z < .5 ? 1. : .015;
    else if (extra > 19.5 && extra < 20.5) on = vOwn.w;
    else if (extra > 20.5 && extra < 21.5) on = .22 * vOwn.w + 1.3 * vOwn.y;
    else if (extra > 22.5 && extra < 23.5) { on = mix(.16, 1., uNight); c *= .7 + .5 * hash(floor(p.x * 1.1 + p.z * 1.3)); }
    // A lantern is brightest at its middle and darker at its ribs.
    glow = c * vColour.a * on; if (extra == 3. && seed > 0.) glow *= .75 + .25 * sin(vUV.y * 34.);
    paint = c * (extra > 9.5 && extra < 18. ? .05 : .4);
  } else if (kind == 7.) {
    if (extra > .5 && extra < 1.5) { float s = step(.5, fract(vUV.x / 1.04)); paint = mix(paint, vec3(.50, .46, .38), s); through = .26; }
    else if (extra > 6.5) { through = vOwn.y; paint *= .8 + seed * .5; polish = .25; }
    else through = .2;
    paint *= .8 + .3 * grime;
  } else if (kind == 8.) {
    float leaf = noise(vUV * vec2(26., 17.) + seed * 40.); paint *= .35 + 1.1 * leaf; through = .5;
    vec2 g = vUV * vec2(9., 7.) + seed * 13.; float star = smoothstep(.2, .08, length(fract(g) - .3 - .4 * vec2(hash(floor(g)), hash(floor(g) + 4.)))) * step(.35, hash(floor(g) + 8.));
    glow = vec3(2.9, 1.85, .85) * star * uFairy * uNight * (.7 + .3 * sin(uTime * 1.3 + hash(floor(g)) * 40.));
  } else if (kind == 9.) {
    // Fruit, skewers, dumplings: small rounded things in trays.
    vec2 q = vUV * vec2(5.2, 5.2), c = floor(q), g = fract(q) - .5; float tray = hash(vec2(floor(vUV.x * 1.4), seed * 19.)), d = length(g + .16 * (vec2(hash(c), hash(c + 3.)) - .5));
    vec3 food = mix(paint, vec3(hash(tray * 9.), hash(tray * 5.) * .7, hash(tray * 3.) * .3), .55);
    paint = food * (.45 + .8 * smoothstep(.5, .1, d)) * (.75 + .5 * hash(c + 8.));
    glow = seed > 30. ? food * vColour.a * uNight : paint * vColour.a * uOpen; polish = .2;
  } else if (kind == 10.) polish = extra > 1.5 && extra < 2.5 ? 1. : .6;
  else if (kind == 0.) { paint *= .72 + .5 * grime; if (extra == 5.) { vec2 c = p.xz; float a = uTime * (5. + seed * 6.); paint *= .6 + .8 * step(.5, fract((vUV.x + a * .159) * 3.)); } }

  float lay = smoothstep(.45, .85, n.y);
  if (uSnow > 0. && vOwn.x != 1. && kind != 6. && kind != 4. && kind != 5.) {
    float s = lay * smoothstep(.15, .55, uSnow + .35 * grime - .15) * (vOwn.x == 2. ? .55 : 1.); if (kind == 9.) s = 0.;
    paint = mix(paint, vec3(.42, .46, .53), s); polish *= 1. - s; through *= 1. - s;
  }
  if (kind != 11. && kind != 12. && vOwn.x == 0.) paint = mix(paint, paint * vec3(.62, .54, .42), uGrit * smoothstep(.35, .8, grime) * .8);
  if (kind != 2. && kind != 3. && kind != 11.) { paint *= 1. - .3 * uWet * lay; }

  float close = 1. - .55 * clamp((heightAt(p.xz + n.xz * 3., 3.6) - p.y) / 15., 0., 1.);
  if (vOwn.x == 0. && kind != 2. && kind != 3.) close *= mix(.72, 1., smoothstep(0., .8, p.y));
  vec3 around = gathered(p, n), sky = uSkyColour * (.42 + .58 * n.y) * close, light = around + sky + uSunColour * sunlight(p, n);
  light += uFlash * vec3(1.5, 1.7, 2.2) * (.35 + .65 * max(0., n.y)) * close;
  if (through > 0.) light += (lowLight(p.xz, 1.) * exp(-max(0., p.y - 2.5) / 4.) * 1.0) * through;
  vec3 colour = paint * light * bare;
  if (polish > 0.) {
    vec3 r = reflect(-way, n); float edge = facing(dot(way, n), 4.), h = max(1., 9. - p.y);
    vec2 to = p.xz + r.xz / max(.35, abs(r.y)) * h * .7;
    vec3 seen = uSkyColour * (.7 + .5 * noise(to * .11)) + highLight(to, 2.2) * .5 + lowLight(p.xz + r.xz * 2.5, 1.6) * .35 * exp(-max(0., p.y) / 9.);
    seen += uSunColour * pow(max(0., dot(r, uSun)), 90.) * 5. + uFlash * 1.2;
    colour += seen * polish * (.10 + .6 * edge) ;
  }
  if (vOwn.x == 1. && uMirror > 0.) { // A rim from whatever is behind, so that people stand out from the road.
    colour += around * facing(abs(dot(way, n)), 3.) * .16; }
  colour += glow;
  // Signs, posters and tickers are always in focus.
  float lettered = kind == 4. || kind == 5. || kind == 12. ? 1. : 0.;
  finalColor = vec4(min(throughAir(colour, p, gl_FragCoord.xy), vec3(24.)), max(lettered, crisp(p)));
}`,xt=(o,t)=>`${ee}
in vec3 aPosition;
in vec3 aNormal;
in vec2 aUV;
in vec4 aColour;
in vec4 aLook;
${o}
out vec3 vPlace;
out vec3 vNormal;
out vec2 vUV;
out vec4 vColour;
flat out vec4 vLook;
flat out vec4 vOwn;
void turnBy(inout vec3 p, float a) { float c = cos(a), s = sin(a); p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s); }
void main() {
  vec3 p = aPosition, n = aNormal; vColour = aColour; vLook = aLook; vUV = aUV; vOwn = vec4(0.);
  ${t}
  vPlace = p; vNormal = n;
  // The reflection ends at the ground. Cutting it off there in the other shader would stop the graphics card skipping what is hidden.
  if (uMirror < 0.) p.y = max(p.y, .02);
  p.y *= uMirror;
  gl_Position = uCamera * vec4(p, 1.);
  gl_Position.y = -gl_Position.y;
}`,os=xt("",`
  float loose = aLook.z * uWind;
  p.xz += vec2(.9, .45) * loose * (.05 * sin(uTime * 2.1 + p.x * .7 + p.z * .9) + .03 * sin(uTime * 5.3 + p.x * 2.1 + p.y * 3.));
  p.y += loose * .02 * sin(uTime * 3.7 + p.x * 1.9);
  // Rubbish piles up, and fires are lit, only as far as the street has been let go.
  if ((aLook.w > 23.5 && aLook.w < 24.5 && aLook.y > uGrit * 1.1) || (aLook.w > 26.5 && aLook.w < 27.5 && aLook.x != 2. && uGala < .02) || (aLook.x > 5.5 && aLook.x < 6.5 && aLook.w > 8.5 && aLook.w < 9.5 && uGrit < .12)) p = vec3(0., -9., 0.);`),Ra=xt(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, z, turn, step. iHabit: seed, pace, umbrella, height (with twenty more for every metre off the ground).
  // Below nothing, the third says what they wear or hold: a gown (1, 3, 4), a dinner jacket (2) or a camera (5).
  float part = aLook.z, role = aLook.w, seed = iHabit.x, stride = min(1., iHabit.y / 1.3) * .62, wears = -iHabit.z;
  bool gown = wears > .5 && wears < 1.5 || wears > 2.5 && wears < 4.5;
  if (gown && part > .5 && part < 2.5) { float low = 1. - p.y / .84; stride = 0.; p.xz *= 1.25 + vec2(1.1, .9) * low; p.x -= .34 * low * low; }
  if (part > .5 && part < 4.5) {
    float leg = step(part, 2.5), way = mod(part, 2.) < .5 ? 1. : -1., pivot = mix(1.38, .84, leg);
    float a = sin(iPlace.w) * way * stride * mix(-.8, 1., leg);
    if (leg < .5 && iHabit.z > .5 && part > 3.5) a = 1.1;
    if (leg < .5 && wears > 4.5) a = 2.;
    vec2 q = vec2(p.x, p.y - pivot); float c = cos(a), s = sin(a); p.x = q.x * c - q.y * s; p.y = pivot + q.x * s + q.y * c;
  }
  if (part > 4.5 && part < 5.5) { p = iHabit.z > .5 ? p + vec3(.06, .03 * sin(iPlace.w * 2.), .12) : vec3(0., 1., 0.); }
  if (part > 5.5 && (hash(seed + 3.1) > .42 || wears > .5)) p = vec3(0., 1., 0.);
  p.y += abs(cos(iPlace.w)) * .035 * stride;
  float raised = floor(iHabit.w * .5) * .1; p *= iHabit.w - raised * 20.; p.xz *= 1.12;
  turnBy(p, iPlace.z); turnBy(n, iPlace.z);
  p.xz += iPlace.xy; p.y += raised;
  float h = hash(seed), k = hash(seed + 7.7);
  vec3 coat = h < .34 ? vec3(.016, .017, .022) : h < .52 ? vec3(.03, .045, .085) : h < .64 ? vec3(.24, .17, .10) : h < .75 ? vec3(.46, .43, .38) : h < .83 ? vec3(.33, .035, .03) : h < .96 ? vec3(.10, .13, .07) : vec3(.42, .24, .04);
  vec3 skin = mix(vec3(.55, .34, .24), vec3(.20, .11, .07), k * k);
  if (wears > .5 && wears < 4.5 && role < 2.5) vColour.rgb = wears < 1.5 ? vec3(.03, .50, .30) : wears < 2.5 ? vec3(.012, .012, .016) : wears < 3.5 ? vec3(.95, .62, .16) : vec3(.72, .80, .95);
  else if (role < 1.5) vColour.rgb = coat;
  else if (role < 2.5) vColour.rgb = k < .5 ? vec3(.02, .022, .03) : k < .8 ? vec3(.04, .055, .10) : vec3(.18, .15, .12);
  else if (role < 3.5) vColour.rgb = skin;
  else if (role > 4.5 && role < 5.5) vColour.rgb = k < .8 ? vec3(.012, .010, .010) : k < .92 ? vec3(.10, .05, .02) : vec3(.5, .46, .40);
  else if (role > 5.5 && role < 6.5) vColour.rgb = hash(seed + 1.) < .5 ? vec3(.5, .47, .42) : vec3(.12, .06, .03);
  else if (role > 6.5) {
    float u = hash(seed + 5.);
    vColour.rgb = u < .40 ? vec3(.62, .68, .72) : u < .66 ? vec3(.02, .022, .03) : u < .76 ? vec3(.04, .07, .18) : u < .85 ? vec3(.50, .04, .04) : u < .93 ? vec3(.62, .42, .05) : vec3(.10, .34, .30);
    vOwn.y = u < .40 ? 1. : .22;
  }
  vOwn.x = 1.; vLook.z = 0.; if (role < 6.5) vLook.w = 0.;`),Ga=xt(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, y, z, turn. iHabit: seed, brake, what it is, how brightly its lamps burn.
  turnBy(p, iPlace.w); turnBy(n, iPlace.w); p += iPlace.xyz;
  float h = hash(iHabit.x), what = iHabit.z;
  if (aLook.w > .5 && aLook.w < 1.5) vColour.rgb = what > .5 && what < 1.5 ? (h < .5 ? vec3(.62, .34, .02) : h < .75 ? vec3(.02, .13, .06) : vec3(.012, .013, .017)) : what > 1.5 && what < 2.5 ? (h < .5 ? vec3(.40, .04, .03) : vec3(.06, .16, .22))
    : h < .36 ? vec3(.62, .63, .64) : h < .56 ? vec3(.015, .016, .02) : h < .72 ? vec3(.24, .25, .27) : h < .82 ? vec3(.03, .06, .16) : h < .91 ? vec3(.30, .02, .02) : vec3(.16, .13, .09);
  if (aLook.w > 21.5 && aLook.w < 22.5 && what != 1.) p = iPlace.xyz;
  if (aLook.w > 24.5 && what != 3.) p = iPlace.xyz;
  vOwn = vec4(2., iHabit.yzw);`),Oa=`${ee}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
out vec3 vPlace;
flat out vec4 vHabit;
void main() {
  // iPlace: x, y, z, size. iHabit: seed, how far it rises, warmth, only when the market is open.
  float seed = iHabit.x, life = 5. + 3. * hash(seed), age = fract(uTime / life + hash(seed + 3.)),
    size = iPlace.w * (.35 + 1.55 * age) * (iHabit.w > 1.5 ? step(.3, uGrit) * min(1.4, .6 + uGrit * .7) : step(.5, max(uOpen, 1. - iHabit.w)));
  float drift = age * age * (1.6 + 3.4 * uWind);
  vec3 p = iPlace.xyz + vec3(drift * .9 + .35 * sin(uTime * .7 + seed * 5.) * age, iHabit.y * (1. - pow(1. - age, 1.7)), drift * .45 + .35 * cos(uTime * .6 + seed * 3.) * age);
  float a = seed * 9. + age * (hash(seed + 8.) - .5) * 2.4, c = cos(a), s = sin(a); vec2 q = mat2(c, s, -s, c) * aPosition * size;
  vec3 back = normalize(uEye - p), side = normalize(cross(vec3(0., 1., 0.), back)), up = cross(back, side);
  p += side * q.x + up * q.y + back * .4; vPlace = p; vUV = aPosition; vHabit = vec4(seed, age, iHabit.z, 1.);
  gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,Ia=`${ee}${Ge}
in vec2 vUV;
in vec3 vPlace;
flat in vec4 vHabit;
out vec4 finalColor;
void main() {
  float r = length(vUV); if (r > 1.) discard;
  vec2 q = vUV * 1.5 + vHabit.x * 13.; float t = uTime * .22, wisp = noise(q + vec2(t, -t)) * .55 + noise(q * 2.3 - t * 1.3) * .3 + noise(q * 5.1 + t) * .15;
  float body = smoothstep(1., .15, r + (wisp - .5) * .9) * smoothstep(.25, .75, wisp + .22), age = vHabit.y;
  float alpha = body * smoothstep(0., .10, age) * pow(1. - age, 1.3) * mix(.5, .8, vHabit.z) * (.35 + .65 * uNight);
  vec3 light = lowLight(vPlace.xz, 1.2) * exp(-max(0., vPlace.y - 1.) / 8.) * 1.25 + highLight(vPlace.xz, 2.) * .6 + uSkyColour * .8 + uSunColour * .5 + uFlash * 1.6;
  vec3 colour = mix(vec3(.62, .68, .74), vec3(.70, .66, .60), vHabit.z) * light;
  finalColor = vec4(colour * alpha, alpha);
}`,Da=`${ee}${Ge}
in vec2 aPosition;
in vec4 iPlace;
uniform vec3 uAhead;
out vec2 vUV;
out vec4 vTint;
void main() {
  // As rain turns to snow, one drop after another becomes a flake.
  float snow = step(uRain, .001 + uSnow * fract(iPlace.x * 61. + iPlace.z * 17.) * 2.), box = iPlace.w < .5 ? 26. : 64., push = mix(3.6, 1.6, snow);
  vec3 wind = vec3(.9, 0., .45) * push, fall = vec3(wind.x * uWind, mix(-15. - 4. * iPlace.w, -1.5 - .8 * iPlace.x, snow), wind.z * uWind);
  vec3 middle = uEye + uAhead * box * .52, p = iPlace.xyz * box + wind * uBlown; p.y += fall.y * uTime; p.xz += snow * vec2(sin(uTime * .9 + iPlace.x * 40.), cos(uTime * .7 + iPlace.z * 40.)) * .5;
  p = mod(p - middle + box * .5, box) - box * .5 + middle;
  vec3 back = normalize(uEye - p); float far = distance(uEye, p);
  vec3 side, up; float wide, tall;
  if (snow > .5) { side = normalize(cross(vec3(0., 1., 0.), back)); up = cross(back, side); wide = .02 + .026 * iPlace.y + far * .0006; tall = wide; }
  else { up = normalize(fall); side = normalize(cross(up, back)); wide = .0035 + far * .00042; tall = .30 + .16 * iPlace.y; }
  p += side * aPosition.x * wide + up * aPosition.y * tall; vUV = aPosition;
  vec3 light = uSkyColour * .9 + lowLight(p.xz, 2.) * exp(-max(0., p.y) / 13.) * .8 + highLight(p.xz, 2.) * .5 * exp(-max(0., p.y - 24.) / 16.) + uFlash * 2.;
  float near = smoothstep(1.2, 5., far); vTint = vec4(light * mix(1.3, 2.4, snow) + mix(.018, .04, snow), near * mix(.34, .85, snow));
  gl_Position = p.y < .1 ? vec4(2., 2., 2., 1.) : uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,$a=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,_a=`${ee}${Ge}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vUV;
out vec3 vTint;
void main() {
  float a = iPlace.w * 6.28, run = (uTime * .25 + uBlown * 1.6) * (.5 + iPlace.y); vec2 lane = iPlace.z < .5 ? vec2(1., 0.) : vec2(0., 1.);
  vec2 q = vec2(iPlace.x * 130. - 60., (hash(iPlace.y * 91.) < .5 ? -1. : 1.) * (7. + 4.5 * iPlace.w)); q.x = mod(q.x + run + 60., 130.) - 60.; q.y += .5 * sin(run * .9 + a);
  if (iPlace.z > .5) q = vec2(q.y * 1.35, q.x - 42.);
  float hop = max(0., sin(run * 1.3 + a * 3.)), size = .13 + .16 * iPlace.y; vec3 p = vec3(q.x, .04 + hop * hop * (.3 + .9 * uWind), q.y);
  float spin = run * 2.1 + a, c = cos(spin), s = sin(spin), f = hop * sin(run * 5. + a); vec2 o = mat2(c, s, -s, c) * aPosition * size; p += vec3(o.x, o.y * f, o.y * (1. - .5 * abs(f)));
  vUV = aPosition; vTint = mix(vec3(.55, .52, .44), vec3(.30, .20, .10), step(.6, iPlace.w)) * (lowLight(p.xz, 0.) + uSkyColour + uSunColour * .5);
  gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,Wa=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,Ba=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],ja=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],Ka=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],ae=(o,t=1)=>"rgb("+[16,8,0].map(h=>Math.min(255,Math.round((o>>h&255)*t))).join()+")",zo='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function Ya(o,t,h,x,w){const r='"Times New Roman",Times,"Liberation Serif",serif',c=B.wide,f=(s,u,a,e)=>{o.font=`700 ${a}px ${r}`,[...s].forEach((i,p)=>o.fillText(i,h+w/2+(p-(s.length-1)/2)*e/(s.length-1),x+u))};if(o.save(),o.beginPath(),o.rect(h,x,w,c),o.clip(),t){o.fillStyle="#000",o.fillRect(h,x,w,c),o.fillStyle="#ffe9cc",o.shadowColor="#ff5a28",o.shadowBlur=24;for(let s=0;s<2;s++)f("CIRQUE",38,58,290),f("NOCTURNE",126,112,650)}else{const s=o.createLinearGradient(0,x,0,x+c);s.addColorStop(0,"#e8cf9c"),s.addColorStop(.5,"#fff0cf"),s.addColorStop(1,"#dcbf88"),o.fillStyle=s,o.fillRect(h,x,w,c),o.fillStyle="#3a0d12",f("TONIGHT AT NINE",58,62,640),o.fillStyle="#a01226",o.font=`900 50px ${zo}`,o.fillText("今宵　夜のサーカス",h+w/2,x+138,w*.84)}o.restore()}function Ja(){var u;const o=B.w,t=B.h,h=o/io,x=B.tall,w=document.createElement("canvas");w.width=o,w.height=t;const r=w.getContext("2d");r.textAlign="center",r.textBaseline="middle",r.fillStyle="#08080c",r.fillRect(0,0,o,t);const c=(a,e,i=!1)=>{r.save(),r.lineJoin="round",r.shadowColor=ae(a),r.shadowBlur=26,r.strokeStyle=r.fillStyle=ae(a),r.lineWidth=7,e(),i&&r.fill(),r.stroke(),r.shadowBlur=0,r.strokeStyle="rgba(255,255,255,.72)",r.lineWidth=2,r.stroke(),r.restore()},f=(a,e,i,p,n,l)=>{r.save(),r.font=`900 ${p}px ${zo}`,r.fillStyle=n,l&&(r.shadowColor=l,r.shadowBlur=30,r.fillText(a,e,i)),r.fillText(a,e,i),r.restore()};for(let a=0;a<io;a++){const e=ut[a%12],i=a*h,p=[...Ba[a]],n=a%3===0,l=Math.min(x*.84/p.length,h*.98),v=Math.min(l*.9,h*.72),g=x/2-l*(p.length-1)/2;if(r.save(),r.beginPath(),r.rect(i,0,h,x),r.clip(),n){const b=r.createLinearGradient(0,0,0,x);b.addColorStop(0,ae(e,.7)),b.addColorStop(.5,ae(e,.8)),b.addColorStop(1,ae(e,.55)),r.fillStyle=b,r.fillRect(i+8,8,h-16,x-16),r.strokeStyle="rgba(255,255,255,.8)",r.lineWidth=6,r.strokeRect(i+16,16,h-32,x-32)}else r.fillStyle=ae(e,.07),r.fillRect(i,0,h,x),c(e,()=>{r.beginPath(),r.roundRect(i+16,16,h-32,x-32,26)}),a%3===2&&c(ut[(a+5)%12],()=>{r.beginPath(),r.roundRect(i+30,30,h-60,x-60,18)});p.forEach((b,d)=>f(b,i+h/2,g+d*l+v*.04,v,n?"#fffaf0":ae(e,1.35),n?void 0:ae(e))),r.restore()}for(let a=0;a<oa;a++){if(a>15){Ya(r,a===16,a%3*o/3,x+Math.floor(a/3)*B.wide,o/3);continue}const e=((u=ct[a])==null?void 0:u.light)||6974064,i=o/3,p=B.wide,n=a%3*i,l=x+Math.floor(a/3)*p,v=Ka[a],g=ja[a];r.save(),r.beginPath(),r.rect(n,l,i,p),r.clip();let b=ae(e,1.35),d=ae(e);if(v==="box"){const q=r.createLinearGradient(n,l,n+i,l);q.addColorStop(0,"#8d958a"),q.addColorStop(.5,"#aab0a2"),q.addColorStop(1,"#7d877a"),r.fillStyle=q,r.fillRect(n+5,l+5,i-10,p-10),r.fillStyle=ae(e,.7),r.fillRect(n+5,l+p-40,i-10,26),b=["#7a1414","#0c6a3c","#123a7a"][a%3],d=void 0}else if(v==="paint"||v==="dead")r.fillStyle=v==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][a%3],r.fillRect(n+5,l+5,i-10,p-10),r.strokeStyle=v==="dead"?"#5a574f":"#b98a3a",r.lineWidth=6,r.strokeRect(n+16,l+16,i-32,p-32),b=v==="dead"?"#8a867a":"#ffd98a",d=void 0;else if(r.fillStyle=ae(e,.06),r.fillRect(n,l,i,p),c(e,()=>{r.beginPath(),r.roundRect(n+18,l+18,i-36,p-36,v==="tube"?60:8)}),v==="bulbs")for(let q=0;q<34;q++){r.fillStyle=q%2?"#fff3b0":ae(e,1.3);for(const M of[32,p-32])r.beginPath(),r.arc(n+34+q*(i-68)/33,l+M,6,0,7),r.fill()}r.save(),r.translate(n+i/2,l+p*(v==="box"?.44:.52)),r.scale(Math.min(1,i*.86/(g.length*p*.5)),1),f(g,0,0,p*.56,b,d),r.restore(),r.globalCompositeOperation="multiply";for(let q=0;q<(v==="dead"?26:9);q++){const M=(q*7919+a*104729)%1e3/1e3,T=(q*3571+a*7307)%1e3/1e3,H=r.createLinearGradient(0,l,0,l+p*(.3+T*.7));H.addColorStop(0,`rgba(70,45,30,${.35+.4*T})`),H.addColorStop(1,"rgba(120,90,70,0)"),r.fillStyle=H,r.fillRect(n+M*i,l,5+T*20,p)}r.restore()}r.save(),r.font=`900 84px ${zo}`,r.textAlign="left",r.fillStyle="#fff";{const a="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";r.translate(0,B.ticker+50),r.scale(o/r.measureText(a).width,1),r.fillText(a,0,0)}r.restore();const s=qe.from(w);return s.source.autoGenerateMipmaps=!0,s.source.style.mipmapFilter="linear",s.source.maxAnisotropy=8,s.source.update(),s}function Qa(){const o=document.createElement("canvas");o.width=1024,o.height=1536;const t=o.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";const h=(r,c,f,s,u,a=6,e=!1,i=zo)=>{t.save(),t.font=`${e?800:700} ${s}px ${i}`;const p=Math.min(1,u/t.measureText(r).width);t.translate(c,f),t.scale(p,1),t.shadowColor="#fff",t.shadowBlur=22,t.strokeStyle=t.fillStyle="rgba(255,255,255,.95)",t.lineWidth=a,e?t.fillText(r,0,0):(t.globalAlpha=.16,t.fillText(r,0,0),t.globalAlpha=1,t.strokeText(r,0,0)),t.restore()},x='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';h("I T O",512,118,200,880,9,!1,x),h("夜は、あなたのもの",512,250,62,900,2,!0),h("N A R U",512,418,190,900,9,!1,x),h("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((r,c)=>{const f=c*256+128,s=[...r],u=690/s.length;t.save(),t.shadowColor="#fff",t.shadowBlur=14,t.strokeStyle="rgba(255,255,255,.8)",t.lineWidth=4,t.strokeRect(f-104,816,208,704),t.lineWidth=1.5,t.strokeRect(f-92,828,184,680),t.restore(),s.forEach((a,e)=>h(a,f,824+u*(e+.5),Math.min(u*.92,158),170,5))});const w=qe.from(o);return w.source.autoGenerateMipmaps=!0,w.source.style.mipmapFilter="linear",w.source.maxAnisotropy=8,w.source.update(),w}const dt=512,Xa=`${ee}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,Za=`${ee}${Ge}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,ts=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,e0=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,o0=`${ee}${Ge}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${he.size}. / ${dt}.), middle = vec2(${he.x}., ${he.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
  for (int x = -2; x <= 2; x++) for (int z = -2; z <= 2; z++) {
    vec2 here = vec2(-1e3);
    for (int i = 1; i < 14; i++) {
      float s = float(i) * float(i) * .42, soft = .09 + s * .025, top = heightAt(middle + vec2(x, z) * cell * .5 + uSun.xz * s, 0.) - uSun.y * s;
      here = max(here, top + vec2(soft, -soft));
    }
    edge = vec2(max(edge.x, here.x), min(edge.y, here.y));
  }
  // The map is coarse, so it is only trusted a little way from the edge.
  finalColor = vec4((edge + vec2(.5, -.5) + SHADE_LOW) / SHADE_RANGE, 0., 1.);
}`;function t0(o,t,h,x,w){const r=()=>_e.create({width:16,height:16,scaleMode:"linear",format:w}),c=r(),f=r(),s=_e.create({width:dt,height:dt,scaleMode:"nearest"}),u=new it({uPart:nt()}),a=(l,v,g)=>{const b=new xe;return b.addChild(new lt({geometry:t,shader:de.from({gl:{vertex:l,fragment:v},resources:g})})),b},e=a(Xa,Za,h),i=a(ts,e0,{uReflect:x,part:u}),p=a(ts,o0,h);let n="";return{resources:{...h,uAir:c.source,uShade:s.source},wet:f.source,resize(l,v){c.resize(Math.round(l/8),Math.round(v/8)*4),f.resize(Math.round(l/4),Math.round(v/4)),u.uniforms.uPart.set([1/f.width,1/f.height])},hang(){o.render({container:e,target:c})},draw(){o.render({container:i,target:f})},sun(l){const v=Array.from(l).join();v!==n&&(n=v,h.scene.update(),o.render({container:p,target:s}))},refresh(){n=""},dispose(){for(const l of[e,i,p])l.destroy({children:!0});for(const l of[c,f,s])l.destroy(!0)}}}const Me=[-27,74,49],st=[1.5,0,-5],s0=41,at=420,ss=11,rt=2600,ko=64;function r0(o,t,h,x,w,r){const c=Js(27),f=Xs(ua(c),Me),s=!!o.gl.getExtension("EXT_color_buffer_float"),u=Hs(c,at,f.counters),a=Fs(c),e=Ja(),i=ba();t.source.autoGenerateMipmaps=!0,t.source.style.mipmapFilter="linear",t.source.maxAnisotropy=8,t.source.update();for(const{source:z}of[h])z.autoGenerateMipmaps=!0,z.style.mipmapFilter="linear",z.update();const p=z=>_e.create({width:z,height:z,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),n={low:p(512),high:p(256),heights:p(512)},l=z=>{const F=new xe,O=new xe,I=z/he.size;return O.scale.set(I),O.position.set(78*I,122*I),F.addChild(O),{outer:F,inner:O}},v=l(512),g=l(256),b=(z,F,O=16777215)=>{const I=new jt(F);return I.anchor.set(.5),I.blendMode="add",I.tint=ya(O),z.addChild(I),I},d=f.lights.map(z=>{const F=b(z.high?g.inner:v.inner,i.round,z.colour);return F.position.set(z.x,z.z),F.width=F.height=z.r*2,{s:F,light:z}}),q=ea(Me),M=q.spills.map(z=>{const F=b(z.high?g.inner:v.inner,i.round,z.colour);return F.position.set(z.x,z.z),F.width=F.height=z.r*2,{s:F,spill:z}}),T=b(v.inner,i.round,15134463),H=b(v.inner,i.round,14543103),E=[16718370,2775807].map(z=>b(v.inner,i.round,z));H.position.set(tt.x,tt.z),H.width=H.height=tt.r*2;const S=Array.from({length:ko},()=>{const z=b(v.inner,i.beam,16773334);return z.anchor.set(0,.5),z}),A=Array.from({length:ko},()=>b(v.inner,i.round,16719888)),P=Array.from({length:6},()=>[b(g.inner,i.round,16769716),b(v.inner,i.round,16769716)]),m=l(512);function k(){o.render({container:m.outer,target:n.heights,clearColor:[0,0,0,1]}),n.heights.source.updateMipmaps()}{const{inner:z}=m;for(const{x0:F,x1:O,z0:I,z1:Ue,h:pe}of f.blocks){const j=new jt(qe.WHITE);j.position.set(F,I),j.width=O-F,j.height=Ue-I;const re=Math.round(pe/he.tall*255);j.tint=re<<16|re<<8|re,z.addChild(j)}k()}const V=new it({uCamera:Ns(),uEye:me(Me),uFocus:_(),uSun:me(),uSunColour:me(),uSkyColour:me(),uHaze:Qo(),uSignals:Qo(),uSize:nt(),uAhead:me(),uTime:_(),uNight:_(1),uWet:_(),uSnow:_(),uRain:_(),uWind:_(),uBlown:_(),uFlash:_(),uOpen:_(1),uNeon:_(1),uOffice:_(),uHomes:_(),uMirror:_(1),uPuddles:_(1),uFilms:_(1),uFairy:_(),uGrit:_(.75),uHolo:_(1),uNocturne:_(1),uGala:_(),uSpotFrom:me([0,30,0]),uSpotTo:me(),uSpot:_(),uFilm:me(),uFilmClip:me()}),C=V.uniforms,N=_e.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),G=_e.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),Y=new Rs({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),W=t0(o,Y,{uLow:n.low.source,uHigh:n.high.source,uHeights:n.heights.source,scene:V},N.source,s?"rgba16float":"rgba8unorm"),J=W.resources,Q=new Kt({colorTextures:[N.source],depth:!0}),Se=new Kt({colorTextures:[G.source],depth:!0}),gt=[],{solid:je,flipped:fs,twoSided:ds,thin:Ke}=ka(),ce=(z,F,O)=>{const I=new lt({geometry:z,shader:F,state:O});return I.boundsArea={x:0,y:0,width:1,height:1},gt.push(z,F),I},Oe=qa(),Mo=z=>de.from({gl:{vertex:z,fragment:Na},resources:{...J,uSigns:e.source,uPosters:t.source,uReel:Oe.texture.source}}),hs=Mo(Ga),ps=ce(et(f),Mo(os),je),we=He(at+f.guests.length+f.lurkers.length+ot+Gs.length),wt=ce(es(ha(),we),Mo(Ra),je),ye=[...pa(),ma(),va()].map(z=>{const F=He(ko);return{list:F,mesh:ce(es(z,F),hs,je)}}),vs=ce(et(fa()),de.from({gl:{vertex:os,fragment:Va},resources:{...J,uReflect:N.source,uSmear:W.wet}}),je),Ce=He(at+f.lurkers.length+ko+ot),yt=ce(so(Ce),de.from({gl:{vertex:Pa,fragment:Sa},resources:{scene:V}}),Ke),qo=He(f.vents.length*ss),Po=ce(so(qo),de.from({gl:{vertex:Oa,fragment:Ia},resources:J}),Ke);[...f.vents].sort((z,F)=>z.z-F.z).forEach((z,F)=>{for(let O=0;O<ss;O++)qo.add(z.x,z.y,z.z,z.size,F*17+O*1.37,z.rise,z.warm,z.rough?2:+z.market)}),qo.send(Po);const So=He(rt),no=ce(so(So,!1),de.from({gl:{vertex:Da,fragment:$a},resources:J}),Ke);for(let z=0;z<rt;z++)So.add(c(),c(),c(),z%5<2?0:1,0,0,0,0);So.send(no);const Co=He(90),lo=ce(so(Co,!1),de.from({gl:{vertex:_a,fragment:Wa},resources:J}),ds);for(let z=0;z<90;z++)Co.add(c(),c(),c(),c(),0,0,0,0);Co.send(lo);const Lo=He(ot),bt=ce(so(Lo,!1),de.from({gl:{vertex:Aa,fragment:Ua},resources:{scene:V}}),Ke),kt=za(),zt=Qa(),To=de.from({gl:{vertex:Ea,fragment:Ha},resources:{scene:V,uFaces:t.source,uHands:h.source,uChef:qe.EMPTY.source,uWords:zt.source,uDancer:qe.EMPTY.source}}),Mt=ce(et(q),To,Ke),co=new xe;co.addChild(Mt);let qt=!1;const Pt=rs(async()=>{const{source:z}=await is("projections/lucky-kumo.webp");qt||(z.autoGenerateMipmaps=!0,z.style.mipmapFilter="linear",z.update(),To.resources.uChef=z,r())},z=>console.warn("Lucky Kumo is away from his drum",z));Pt.want();let St=!1;const Ao=da(({source:z})=>{To.resources.uDancer=z,St=!0,r()}),Uo=[ps,wt,...ye.map(z=>z.mesh)],Vo=new xe,uo=new xe,ms=new xe;uo.addChild(...Uo),Vo.addChild(vs,lo,yt);const Eo=new xe;Eo.addChild(Po,no,bt);const Ho=new it({uPixel:nt(),uFinish:Qo([1,1,1,1]),uTime:_(),uNight:_(1),uRough:_()}),Le=_e.create({width:16,height:16,scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),Ct=(z,F={})=>{const O=new lt({geometry:Y,shader:de.from({gl:{vertex:Ca,fragment:z},resources:{uScene:G.source,finish:Ho,...F}})}),I=new xe;return I.addChild(O),{sheet:O,root:I}},Fo=Ct(La),No=Ct(Ta,{uSpread:Le.source}),{guests:xs,lurkers:Lt}=f;let D=0,Ro=0,Tt=0,fo,Te=0,Ye=!1,At=-100,Ut=-1,Vt=0,Je=!1;const Qe=[0,0,0],gs=Array.from({length:3},(z,F)=>({seed:F*53+5,y:21+F*4,x:[-3.5,3.5,-5,4.6][F],way:F%2?1:-1,pace:13+F*2.3})),Et=(z,F,O)=>{D+=z;const I=Yt(D);a.step(z,I,F),u.step(z,I,O)};for(const z of u.people)z.shown=ge(z.seed,7)<.9;for(let z=0;z<530;z++)Et(.1,.8,.9);function Ae(z,F,O,I=!0){o.render({container:F,target:z,clear:I,clearColor:[...O,1]})}return{draw(z){var Wt;const{t:F,still:O,hour:I,day:Ue,sunset:pe,rain:j,snow:re,storm:Ie,sea:Ht,mains:Ve,flash:ws,wants:K,state:ue,red:Ft,pace:ys}=z,oe=1-Ue-pe*.55,Xe=Is(I),be=O||fo===void 0?0:Math.max(0,Math.min(.1,F-fo))*ys;fo=F,Tt=0;const Nt=Ys(I)*(1-.22*j-.3*Ie)*.85+.15+(I>7&&I<18?.4:0),bs=Math.min(1.2,Xe.traffic*ue.trafficLevel),Go=Ks(I);for(let y=be;y>0;y-=.034)Et(Math.min(.034,y),bs,Nt);const ho=Yt(D),Rt=K("unifiedWind")?Ds(F,Ie,j,re):.3+Ie*.7;Ro=Math.floor(D/7200)>Math.floor((D-be)/7200)?0:Ro+Rt*be;const{width:Oo,height:po}=o,Gt=ue.lowPower?1:po<1200?1.25:1,ke=Math.round(Oo*Gt),ze=Math.round(po*Gt);(G.width!==ke||G.height!==ze)&&(Se.resize(ke,ze,1),Q.resize(Math.round(ke/2),Math.round(ze/2),1),Le.resize(Math.round(ke/4),Math.round(ze/4)),W.resize(ke,ze)),Pt.want(),C.uAhead.set(ga(C.uCamera,Me,st,s0,Oo/po)),C.uEye.set(Me),C.uFocus=K("blur")?Math.hypot(Me[0]-st[0],Me[1],Me[2]-st[2]):0,C.uTime=D%7200,C.uNight=oe*(.15+.85*Ve),C.uWet=Math.max(K("puddles")?z.wet:z.wet*.5,j*.8),C.uPuddles=+K("puddles"),C.uRain=j,C.uSnow=re,C.uWind=Rt,C.uBlown=Ro,C.uFlash=ws*+K("lightning"),C.uOpen=Go?1:0,C.uNeon=ue.neonLevel*(.35+.65*Xe.neon)*1.15*(.03+.97*Ve),C.uOffice=Xe.office*.8*Ve,C.uHomes=Xe.homes*.72*Ve,C.uFilms=+(K("films")&&!O),C.uFairy=+z.festive;const fe=C.uGrit=ue.grit,vo=z.ads&&K("holoAds")?ue.neonLevel*(.22+.78*oe)*Ve:0;C.uHolo=vo;const Io=+K("nocturne")*(1+.9*(1-oe))/(.22+.78*oe);Ao.update(vo*Io>.01,!O&&!ue.lowPower),C.uNocturne=St?Io:0,C.uSignals.set([ho.avenue,ho.side,ho.walk,ho.left]);const mo=Math.max(j*.85,re*.7,Ie),Ot=1-mo,Do=(y,U,R)=>[0,1,2].map($=>y[$]*(1-Ue-pe)+U[$]*Ue+R[$]*pe),$o=Do([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(y=>y*(1-.35*mo)*(1+.25*re));C.uSkyColour.set($o),C.uSun.set(ft(pe>Ue?[-.72,.34,.52]:[-.52,.78,.36])),C.uSunColour.set(Do([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(y=>y*Ot*Ot));const _o=(y,U)=>{if(Ft>0)for(let R=0;R<3;R++)y[R]=y[R]+(U[R]-y[R])*Ft};_o(C.uSkyColour,[.15,.022,.026]),_o(C.uSunColour,[.95,.075,.045]);const ks=K("haze")?ue.fogLevel:0;C.uHaze.set([...Do([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((y,U)=>y*(1+.3*mo)+[.03,.034,.052][U]*Ht*oe),(.0014-6e-4*Ue+.0026*j+.002*Ie+.0045*re+8e-4*pe)*ks+.024*Ht]),_o(C.uHaze,[.085,.01,.012]);const Wo=z.ads&&K("films")&&!O&&!ue.lowPower&&Ve>.5,Ze=$s(D).map(y=>({...y,level:Wo?y.level:0}));Wo?Oe.play(Ze):Oe.rest(),Ze.forEach((y,U)=>{const R=Oe.ready[y.clip]?y.level:0;Qe[U]=Wo?Qe[U]+Math.max(-be/.9,Math.min(be/.9,R-Qe[U])):0}),C.uFilm.set(Qe),C.uFilmClip.set([Ze[0].clip,Ze[1].clip,Ze[2].clip]),Vt=Qe.filter(y=>y>0).length;const zs=C.uNeon,It=(.12+.88*oe)*(.04+.96*Ve);for(const{s:y,light:U}of d){if(U.rough){y.alpha=fe>.12?U.power/We*(1+.3*Math.sin(D*11+U.x)+.2*Math.sin(D*17.3+U.z))*(.3+.7*oe):0;continue}if(U.pole){const R=.3*fe,$=U.seed<R+.12*fe;y.alpha=U.seed<R?0:Math.min(1,U.power*1.35/We*It)*(1-.22*fe)*($?.4+.5*+(Math.sin(D*29+U.seed*80)>-.2):1);continue}if(U.seed!==void 0&&!U.market&&U.seed*7.31%1<.17*fe&&U.seed!==.5&&U.seed!==.3){y.alpha=0;continue}{const R=U.seed&&U.seed>.86&&!U.market?.75+.25*Math.sin(D*23+U.seed*90):1;y.alpha=Math.min(1,U.power*1.35/We*It*R*(U.market?+Go*(.94+.06*Math.sin(D*5+U.seed*60)):U.seed!==void 0?zs:1))}}for(const{s:y,spill:U}of M)y.alpha=Math.min(1,U.power/We*vo*(U.theatre?Io:1)*(.92+.08*Math.sin(D*7+U.seed*60))*(U.seed>.88?.3+.5*+(Math.sin(D*3.1+U.seed*9)>.1):1));we.clear(),Ce.clear(),ye.forEach(y=>y.list.clear());let xo=0;const Ms=K("traffic"),ie=Math.max(oe,.5*pe,.45*mo)*1,Dt=(y,U,R,$,X,Ee=1)=>{const ne=S[xo],ve=A[xo];if(!ne||!ve)return;xo++;const Yo=Math.cos(R),Jo=-Math.sin(R);ne.visible=ve.visible=ie>.02,ne.position.set(y+Yo*$/2,U+Jo*$/2),ne.rotation=Math.atan2(Jo,Yo),ne.width=17,ne.height=9.5,ne.alpha=.3*ie*Ee,ve.position.set(y-Yo*($/2+.7),U-Jo*($/2+.7)),ve.width=ve.height=5,ve.alpha=(.05+.26*X)*ie*Ee};if(Ms)for(const y of a.fleet){if(y.away>0)continue;const{x:U,z:R,turn:$}=_s(y),X=Ws[y.kind],Ee=y.kind===0&&ge(y.seed,9)<.42?1:y.kind===2?2:0;ye[y.kind].list.add(U,0,R,$,y.seed%997,y.brake,Ee,ie),Ce.add(U,0,R,$,X.long/2+.35,y.kind===3?.5:1.25,.8,0),Dt(U,R,$,X.long,y.brake,y.kind===3?.6:1),be&&y.v>6&&Math.abs(R)<4&&D-At>15&&(At=D,x(Math.sign(U)||1))}if(K("cars"))for(const y of gs){const U=((y.seed*37+D*y.pace)%330-90)*-y.way-60;ye[4].list.add(y.x+Math.sin(D*.3+y.seed)*.6,y.y+Math.sin(D*.5+y.seed)*.5,U,y.way>0?Math.PI/2:-Math.PI/2,y.seed,.7,0,Math.max(.4,ie))}const go=Math.floor(D/78),$t=D-go*78,Bo=K("cars")&&fe>.2&&(O||$t<26),eo=O?9:$t;if(E.forEach(y=>y.visible=Bo),T.visible=Bo&&ie>.1,C.uSpot=0,Bo){const y=go%2?-1:1,U=y*(62-eo*5.6),R=-4+3*Math.sin(eo*.4),$=25+Math.sin(eo*.7),X=R+11*Math.sin(eo*.83),Ee=U-y*12+7*Math.sin(eo*.57+1);ye[4].list.add(R,$,U,y>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,ie)),E.forEach((ne,ve)=>{ne.position.set(R+(ve?5:-5),U),ne.width=ne.height=26,ne.alpha=.28*ie*+((D*2.3+ve*.5)%1>.5)}),T.position.set(X,Ee),T.width=T.height=10,T.alpha=.62*ie,C.uSpotFrom.set([R,$-.3,U]),C.uSpotTo.set([X,.1,Ee]),C.uSpot=ie,be&&Ut!==go&&(Ut=go,w(y>0?1:-1))}const De=K("trains")&&Xe.trains>.03?Bs(D):void 0;P.forEach(([y,U],R)=>{const $=De?De.way*(De.along-R*18.2):999;if(y.visible=U.visible=Math.abs($)<110&&oe>.05,!De)return;const X=De.way>0?-38.8:-43.2;ye[5].list.add($,10.6,X,De.way>0?0:Math.PI,R,0,5,ie),y.position.set($,X+3),U.position.set($,X+6),y.width=U.width=26,y.height=U.height=16,y.alpha=.16*oe,U.alpha=.06*oe}),C.uSunColour[0]>=.05&&W.sun(C.uSun),Te=0;for(const y of u.people){if(!y.shown||ge(y.seed,7)>Nt||(Te++,!wa(C.uCamera,y.x,1,y.z,4)))continue;const U=j>.15?ge(y.seed,21)<.84:re>.4?ge(y.seed,21)<.3:!1,R=.92+.17*ge(y.seed,31);we.add(y.x,y.z,y.turn,y.phase,y.seed%997,y.v,+U,R),Ce.add(y.x,0,y.z,y.turn,U?.62:.46,U?.62:.5,.62,0)}const oo=kt.draw({clock:D,still:O,event:K("gala")?(Wt=z.gala)==null?void 0:Wt.t:void 0,rain:j,burn:ie,dt:be},{walkers:we,patches:Ce,cars:ye[6].list,flashes:Lo,headlamps:Dt});Te+=oo.people,C.uGala=oo.level,u.close(oo.level>0),H.alpha=.4*oo.light,Lo.send(bt);for(let y=xo;y<S.length;y++)S[y].visible=A[y].visible=!1;if(Go&&j<.3)for(const{x:y,y:U,z:R,turn:$,seed:X}of xs)Te++,we.add(y,R,$+.12*Math.sin(D*.4+X),Math.PI,X,0,0,Math.floor(U)*20+1.4);if(j<.3)for(const{x:y,y:U,z:R,turn:$,seed:X}of js(D))Te++,we.add(y,R,$,Math.PI,X,0,0,U*20+.98);Lt.forEach((y,U)=>{(U+.5)/Lt.length>fe*.95||j>.5&&U>24||(Te++,we.add(y.x,y.z,y.turn+.1*Math.sin(D*.23+y.seed),Math.PI,y.seed,0,0,.98),Ce.add(y.x,0,y.z,0,.5,.5,.6,0))}),we.send(wt),Ce.send(yt),ye.forEach(y=>y.list.send(y.mesh)),Po.visible=K("steam");const _t=Math.max(j,re)*Math.min(1,ue.fallLevel);no.visible=_t>.03&&!O,no.geometry.instanceCount=Math.max(1,Math.round(rt*Math.min(1,_t*(re>j?1:.6+.4*Ie))));for(const[y,U]of[[v,n.low],[g,n.high]])o.render({container:y.outer,target:U,clearColor:[0,0,0,0]}),U.source.updateMipmaps();lo.visible=fe>.1,lo.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*fe))),Mt.visible=vo>.01||oo.level>0;const{uHaze:jo}=C,wo=[jo[0],jo[1],jo[2]],Ko=K("reflections")||C.uWet>.05,qs=Je&&!Ko;if(Ko){C.uMirror=-1,C.uSize.set([ke/2,ze/2]),V.update();for(const y of Uo)y.state=fs;Ae(Q,uo,$o),Ae(Q,co,$o,!1),N.source.updateMipmaps(),Je=!0}else Je&&(Ae(Q,ms,[0,0,0]),N.source.updateMipmaps(),Je=!1);(Ko||qs)&&W.draw(),C.uMirror=1,C.uSize.set([ke,ze]),V.update();for(const y of Uo)y.state=je;W.hang(),Ae(Se,uo,wo),Ae(Se,Vo,wo,!1),Ae(Se,co,wo,!1),Ae(Se,Eo,wo,!1),G.source.updateMipmaps();const to=Ho.uniforms;to.uPixel.set([1/ke,1/ze]),to.uFinish.set([ue.glowLevel*1.1,K("vignette")?.5:0,K("grain")?.03:0,1+.35*oe-.12*pe]),to.uTime=O?0:D%60,to.uNight=oe,to.uRough=Math.min(1,fe*(.35+.65*oe)),Ho.update(),Fo.sheet.scale.set(Le.width,Le.height),o.render({container:Fo.root,target:Le}),No.sheet.scale.set(Oo,po),o.render({container:No.root,clear:!0}),Ye=!0},refresh(){k(),W.refresh()},rest(){if(Oe.rest(),Ao.rest(),kt.rest(),fo=void 0,Ye=!1,++Tt===Os){for(const z of[Se,Q])z.resize(16,16,1);Le.resize(16,16),W.resize(64,64),Je=!0}},snapshot:()=>({market:Ye,marketPeople:Ye?Te:0,marketFilms:Ye?Vt:0}),dispose(){qt=!0,Oe.dispose(),Ao.dispose(),co.destroy({children:!0}),Eo.destroy({children:!0}),zt.destroy(!0),uo.destroy({children:!0}),Vo.destroy({children:!0});for(const{root:z}of[Fo,No])z.destroy({children:!0});W.dispose(),v.outer.destroy({children:!0}),m.outer.destroy({children:!0}),g.outer.destroy({children:!0}),new Set(gt).forEach(z=>z.destroy()),Q.destroy(),Se.destroy(),N.destroy(!0),G.destroy(!0),Le.destroy(!0),Y.destroy(),Object.values(n).forEach(z=>z.destroy(!0)),e.destroy(!0),i.round.destroy(!0),i.beam.destroy(!0)}}}export{r0 as createStreet};
