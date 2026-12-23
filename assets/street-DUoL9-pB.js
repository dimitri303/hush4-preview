import{af as Yt,ag as ee,ah as X,ai as Ie,aj as Ve,ak as eo,al as Ze,h as me,am as vs,T as ye,an as Jt,ao as Qt,ap as at,$ as rt,j as ms,a0 as Et,aq as Xt,ar as xs,as as gs,at as ws,au as ys,av as bs,aw as ks,ax as xo,ay as zs,az as Ms,S as Ht,aA as Ft,aB as pe,aC as D,aD as Nt,aE as Bo,aF as qs,d as jo,aG as Rt,i as ve,b as we,aH as Gt,aI as Ps,aJ as Ss,aK as Cs,aL as Ls,aM as Ts,aN as Us,aO as Vs,aP as As,aQ as Es,aR as Ot,aS as Hs,aT as Fs,c as Ns}from"./index-Dnnn7dkQ.js";const C={plain:0,ground:1,facade:2,roof:3,sign:4,poster:5,lamp:6,cloth:7,leaf:8,goods:9,gloss:10,shop:11,ticker:12},Rs=o=>[16,8,0].map(t=>((o>>t&255)/255)**2.2);function le(){const o=[],t=[];let v={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0};const g=(r,l,h,s)=>{const u=Rs(v.colour);return o.push(...r,...l,h,s,...u,v.glow,v.kind,v.seed,v.sway,v.extra),o.length/16-1},y={use(r){return v={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0,...r},y},quad(r,l,h,s,u=[0,0,1,1]){const a=[l[0]-r[0],l[1]-r[1],l[2]-r[2]],e=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],i=[a[1]*e[2]-a[2]*e[1],a[2]*e[0]-a[0]*e[2],a[0]*e[1]-a[1]*e[0]],d=Math.hypot(...i)||1,n=i.map(m=>m/d),c=[g(r,n,u[0],u[1]),g(l,n,u[2],u[1]),g(h,n,u[2],u[3]),g(s,n,u[0],u[3])];return t.push(c[0],c[1],c[2],c[0],c[2],c[3]),y},box([r,l,h],[s,u,a],e=0){const i=Math.cos(e),d=Math.sin(e),n=(c,m,x)=>[r+c*s/2*i+x*a/2*d,l+m*u/2,h-c*s/2*d+x*a/2*i];return y.quad(n(-1,-1,1),n(1,-1,1),n(1,1,1),n(-1,1,1)).quad(n(1,-1,-1),n(-1,-1,-1),n(-1,1,-1),n(1,1,-1)),y.quad(n(1,-1,1),n(1,-1,-1),n(1,1,-1),n(1,1,1)).quad(n(-1,-1,-1),n(-1,-1,1),n(-1,1,1),n(-1,1,-1)),y.quad(n(-1,1,1),n(1,1,1),n(1,1,-1),n(-1,1,-1))},turned([r,l,h],s,u=10,a=1){const e=o.length/16;return s.forEach(([i,d],n)=>{const[c,m]=s[Math.max(0,n-1)],[x,w]=s[Math.min(s.length-1,n+1)],f=Math.hypot(w-m,x-c)||1,q=(w-m)/f,z=(c-x)/f;for(let T=0;T<=u;T++){const H=T/u*Math.PI*2;if(g([r+Math.cos(H)*i,l+d,h+Math.sin(H)*i*a],[Math.cos(H)*q,z,Math.sin(H)*q],T/u,n/(s.length-1)),n&&T){const E=e+n*(u+1)+T;t.push(E-u-2,E-1,E,E-u-2,E,E-u-1)}}}),y},wire(r,l,h=.05){y.quad([r[0],r[1]-h,r[2]],[l[0],l[1]-h,l[2]],[l[0],l[1]+h,l[2]],[r[0],r[1]+h,r[2]]);const s=l[0]-r[0],u=l[2]-r[2],a=Math.hypot(s,u)||1,e=-u/a*h,i=s/a*h;return y.quad([r[0]-e,r[1],r[2]-i],[l[0]-e,l[1],l[2]-i],[l[0]+e,l[1],l[2]+i],[r[0]+e,r[1],r[2]+i])},mark:()=>[o.length,t.length],back([r,l]){o.length=r,t.length=l},build:()=>({data:new Float32Array(o),indices:new Uint32Array(t)})};return y}const be=5527647,it=1776674,Te={x:24.5,y:10.3,z:19.5};function Gs(o){const t=[],v=[],g=[],y=[],r=[],l=[],h=(e,i)=>e+(i-e)*o(),s=e=>e[Math.floor(o()*e.length)],u=le();return{m:u,random:o,between:h,pick:s,forget:e=>{const i=[t,v,g,y,r,l],d=i.map(c=>c.length),n=u.mark();e(),u.back(n),i.forEach((c,m)=>{c.length=d[m]})},lights:t,vents:v,blocks:g,guests:y,lurkers:r,counters:l}}const oe={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function Os(o){const t=le(),v=[],g=([l,h,s],u,a,e,i,d,n=0)=>{const c=o[0]-l,m=o[2]-s,x=Math.hypot(c,m),w=c/x,f=m/x,q=Math.cos(e),z=Math.sin(e),T=[f,0,-w],H=[-w*z,q,-f*z],E=[w*q,z,f*q],S=(U,P)=>[0,1,2].map(p=>[l,h,s][p]+T[p]*(U-.5)*u+H[p]*P*a+E[p]*n);for(let U=0;U<i;U++)for(let P=0;P<i;P++){const p=U/i,k=(U+1)/i,A=P/i,L=(P+1)/i,N=_=>d[0]+(d[2]-d[0])*_,R=_=>d[1]+(d[3]-d[1])*_;t.quad(S(p,A),S(k,A),S(k,L),S(p,L),[N(p),R(A),N(k),R(L)])}},y=[0,0,1,1],r=(l,h,s,u,a,e,i,d)=>t.use({kind:oe.beam,colour:i,seed:d}).turned([l,h,s],[[u,0],[(u+a)/2,e/2],[a,e]],28);r(38,.1,0,2.2,10,13,16730800,.11),t.use({kind:oe.face,colour:16734900,seed:.11,sway:4}),g([39.5,4,2],25.5,22.6,.5,40,y);for(let l=0;l<4;l++)t.use({kind:oe.word,colour:5955839,seed:.13,extra:l}),g([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],l*.22);v.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),r(-40,.1,0,1.6,6,9,4915160,.37),t.use({kind:oe.hand,colour:8060902,seed:.37,sway:3.5}),g([-40,2.4,0],24,24,.42,32,y);for(let l=0;l<4;l++)t.use({kind:oe.word,colour:16765024,seed:.41,extra:l}),g([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],l*.2);v.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),t.use({kind:oe.chef,colour:16756832,seed:.29,sway:1.6}),g([Te.x,Te.y+2.6,Te.z],9.4,10.4,.38,24,y),r(Te.x,Te.y+2.55,Te.z,1.6,3.4,5,16752704,.29);{const{x:l,y:h,z:s}=Yt,u=16730764;t.use({kind:oe.beam,colour:u,seed:.52,extra:1}).turned([l,h+.7,s],[[1.5,0],[3,6],[4.6,12]],28),t.use({kind:oe.dancer,colour:u,seed:.52}),g([l,h+2,s],11.45,14.5,.38,1,y),v.push({x:l,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:l,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let a=0;a<4;a++)t.use({kind:oe.sky,colour:16770752,seed:a/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([l,h,s,u,a])=>{const e=[5810431,16730736,13623551,10119935][u];for(let i=0;i<5;i++)t.use({kind:oe.word,colour:e,seed:a,extra:i}),g([l,h,s],4.2,12.1,.3,1,[u/4,1,(u+1)/4,800/1536],i*.24);v.push({x:l,z:s+2,r:12,colour:e,power:.6,seed:a})});for(const l of[0,.5]){const u=[];for(let e=0;e<=30;e++){const i=e/30,d=4.6-i*8.6,n=1.25*Math.sin(Math.PI*Math.min(1,i*.93+.055)**.62)**.85+.05,c=n*1.08,m=n*.82;u.push(Array.from({length:17},(x,w)=>{const f=w/16*Math.PI*2;return[d,Math.cos(f)*c,Math.sin(f)*m]}))}t.use({kind:oe.koi,colour:16740400,seed:l});for(let e=0;e<30;e++)for(let i=0;i<16;i++)t.quad(u[e+1][i],u[e][i],u[e][i+1],u[e+1][i+1],[(e+1)/30,i/16,e/30,(i+1)/16]);t.use({kind:oe.fin,colour:16751200,seed:l});const a=(e,i,d,n)=>{for(let c=0;c<6;c++){const m=(x,w,f)=>[x[0]+(w[0]-x[0])*f,x[1]+(w[1]-x[1])*f,x[2]+(w[2]-x[2])*f];t.quad(m(e,i,c/6),m(e,i,(c+1)/6),m(n,d,(c+1)/6),m(n,d,c/6),[0,c/6,1,(c+1)/6])}};a([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),a([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),a([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const e of[-1,1])a([2.4,-.35,e*.75],[1.4,-.4,e*.8],[-.4,-.7,e*3],[1.3,-.6,e*3.1])}v.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let l=0;l<18;l++)for(const h of[-1,1])t.use({kind:oe.moth,colour:l%3?16765498:7012330,seed:l/18,extra:h}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return t.use({kind:oe.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...t.build(),spills:v}}const oo=12,Is=18,B={w:2304,h:2048,tall:768,wide:192,ticker:1920},ot=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],tt=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function $s({m:o,random:t,between:v,pick:g,lights:y,vents:r}){function l(e,i,d,n,c,m=Math.floor(t()*oo)){const x=n*.25,w=t(),f=tt[m%12],q=m/oo,z=[q,B.tall/B.h,q+1/oo,0],T=3.1;o.use({colour:it}).box([e,i,d],c==="z"?[x+.16,n+.16,.3]:[.3,n+.16,x+.16]),o.use({kind:C.sign,glow:T,seed:w}),c==="z"?o.quad([e-x/2,i-n/2,d+.17],[e+x/2,i-n/2,d+.17],[e+x/2,i+n/2,d+.17],[e-x/2,i+n/2,d+.17],z):o.quad([e-.17,i-n/2,d-x/2],[e-.17,i-n/2,d+x/2],[e-.17,i+n/2,d+x/2],[e-.17,i+n/2,d-x/2],z),y.push({x:c==="z"?e:e-2,z:c==="z"?d+2:d,r:n*1.05+1.5,colour:f,power:.36,high:!0,seed:w},{x:c==="z"?e:e-3,z:c==="z"?d+3:d,r:9,colour:f,power:.28*Math.max(.15,1-i/26),seed:w})}let h=[];const s=()=>{if(!h.length){h=ot.map((e,i)=>i);for(let e=h.length-1;e>0;e--){const i=Math.floor(t()*(e+1));[h[e],h[i]]=[h[i],h[e]]}}return h.pop()};function u(e,i,d){const n=s(),c=ot[n],m=t(),x=4.5,w=n>13,f=(S,U,P)=>i==="z"?[S,U,P]:[P,U,S];o.use({kind:C.shop,colour:c.light||3158840,seed:n+m*.98,glow:1,extra:x}).quad(e(0,0,.1),e(x,0,.1),e(x,3.45,.1),e(0,3.45,.1),[0,0,x,3.45]),o.use({colour:g([3813418,2830390,4861738,3095094]),seed:m}).box(e(-.12,1.9,.2),f(.26,3.8,.4)).box(e(x/2,3.52,.3),f(x+.2,.16,.6));const q=Math.floor(n/3),z=n%3/3,T=(B.tall+q*B.wide)/B.h,H=.22;if(o.use({kind:C.sign,glow:w?.12:2.5,seed:w?.5:m}).quad(e(.05,3.62,.34),e(x-.05,3.62,.34),e(x-.05,4.75,.34-H),e(.05,4.75,.34-H),[z,T+B.wide/B.h,z+1/3,T]),c.power){const[S,,U]=e(x/2,0,1.7);y.push({x:S,z:U,r:6.2,colour:c.light,power:c.power,seed:w?.5:m})}const E=(S,U,P,p)=>{for(let k=0;k<=S;k++)o.use({kind:C.lamp,colour:U[k%U.length],glow:5,extra:5,seed:k/6%1}).box(e(x*k/S,P,p),[.15,.15,.15])};if(n===0){for(let p=0;p<5;p++)o.use({kind:C.cloth,colour:9382430,sway:1,seed:t()}).quad(e(.5+p*.72,2.3,.55),e(1.16+p*.72,2.3,.55),e(1.16+p*.72,3.3,.5),e(.5+p*.72,3.3,.5));const[S,U,P]=e(x-.5,5.2,.7);r.push({x:S,y:U,z:P,size:1.7,rise:9,warm:1,market:!1}),o.use({colour:be}).box([S,4.4,P],[.4,1.9,.4])}else if(n===1)E(14,[16765503,16727406,3528447],3.5,.65),E(14,[16727406,3528447,16765503],4.85,.3);else if(n===2)for(let S=0;S<3;S++)o.use({colour:16759088,kind:C.lamp,glow:1.6}).turned(e(.5+S%2*.5+(S===2?-.25:0),S===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(n===3||n===4){const S=n===3?16722474:2817930,U=e(x-.4,5.9,1);for(const P of[[1.7,.55],[.55,1.7]])o.use({kind:C.lamp,colour:S,glow:3.4,extra:n===3?6:0,seed:m}).box(U,i==="z"?[P[0],P[1],.3]:[.3,P[1],P[0]]);y.push({x:U[0],z:U[2],r:4.5,colour:S,power:.5,seed:m})}else if(n===6)for(let S=0;S<11;S++){const U=.4+S%4*.9+v(-.1,.1),P=Math.floor(S/4)*.72,p=e(U+(P?.3:0),P+.36,1.1+v(-.1,.15));o.use({colour:g([3878696,5592666,2500395]),seed:t()}).box(p,[.8,.68,.7],d);const k=(A,L)=>e(U+(P?.3:0)+A,P+.36+L,1.62);o.use({kind:C.shop,colour:8038655,seed:16+t()*.98,glow:1,extra:.6}).quad(k(-.3,-.22),k(.3,-.22),k(.3,.24),k(-.3,.24),[0,0,.6,.46])}else if(n===7){const S=e(x/2,6.6,1.2),U=1.25;for(let P=0;P<26;P++){const p=P/26*Math.PI*2,k=16*Math.sin(p)**3/16,A=(13*Math.cos(p)-5*Math.cos(2*p)-2*Math.cos(3*p)-Math.cos(4*p))/16;o.use({kind:C.lamp,colour:16726662,glow:5.5,extra:5,seed:P/13%1}).box(i==="z"?[S[0]+k*U,S[1]+A*U,S[2]]:[S[0],S[1]+A*U,S[2]+k*U],[.2,.2,.2])}y.push({x:S[0],z:S[2],r:6,colour:16726662,power:.7,seed:m})}else if(n===8)for(let S=0;S<6;S++)o.use({colour:12109e3,seed:t()}).box(e(.6+S%3*.95,.22+Math.floor(S/3)*.4,1),f(.85,.38,.6),0).use({kind:C.goods,colour:9417924,seed:t()*.9,glow:.5}).box(e(.6+S%3*.95,.43+Math.floor(S/3)*.4,1),f(.7,.06,.46));else if(n===12){const S=e(.35,1.5,.65);o.use({kind:C.lamp,colour:16777215,glow:2,extra:7}).turned(S,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([S[0],S[1]+1.5,S[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(n===13)for(let S=0;S<3;S++)o.use({colour:4863268}).box(e(1+S*1.2,.5,1),f(1,1,.5)).use({kind:C.goods,colour:g([9058858,3824250,10127962]),seed:t()*.9,glow:.3}).box(e(1+S*1.2,1.03,1),f(.9,.1,.42))}function a(e,i,d,n){o.use({kind:C.poster,glow:1.9,seed:n,extra:1}).quad(e,i,[i[0],i[1]+d,i[2]],[e[0],e[1]+d,e[2]],[0,1,1,0]);const c=-(i[2]-e[2]),m=i[0]-e[0],x=Math.hypot(c,m)||1;o.use({colour:be});for(let w=0;w<=4;w++){const f=w/4;o.wire([e[0]+(i[0]-e[0])*f,e[1]-.3,e[2]+(i[2]-e[2])*f],[e[0]+(i[0]-e[0])*f-m/x*0,e[1]-1.6,e[2]+(i[2]-e[2])*f],.07)}y.push({x:(e[0]+i[0])/2-c/x*-4,z:(e[2]+i[2])/2+m/x*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:l,shopFront:u,poster:a}}const Ws=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function Ds(o){const{m:t,random:v,between:g,pick:y,forget:r,lights:l,vents:h,blocks:s,guests:u}=o,{hanging:a,shopFront:e,poster:i}=$s(o);function d(c,m,x,w,f,q){const z=m-c,T=w-x;t.use({kind:C.roof,colour:y([4934997,5722959,4147022,5917253]),seed:v()}).quad([c,f,w],[m,f,w],[m,f,x],[c,f,x],[0,0,z,T]),t.use({colour:6973290,seed:.3});for(const U of[x+.15,w-.15])t.box([(c+m)/2,f+.45,U],[z,.9,.3]);for(const U of[c+.15,m-.15])t.box([U,f+.45,(x+w)/2],[.3,.9,T-.6]);if(q)return;const H=c+z*g(.2,.8),E=x+2.6;t.use({colour:7828076,seed:.5}).box([H,f+1.4,E],[3.2,2.8,3.2]).use({colour:2830390}).box([H,f+1.1,E+1.62],[1,2.1,.06]),t.use({colour:16767392,glow:4,kind:C.lamp}).box([H,f+2.45,E+1.7],[.5,.16,.16]),l.push({x:H,z:E+2.6,r:3.6,colour:16761466,power:.5,high:!0});const S=Math.max(1,Math.floor(T/8));for(let U=0;U<S;U++){const P=x+T*(U+.62)/S,p=Math.floor(g(2,Math.min(7,z/2)));for(let k=0;k<p;k++){const A=c+1.6+k*1.75;if(A>m-1.4)break;t.use({colour:10132638,seed:v()}).box([A,f+.65,P],[1.35,1.1,1]),t.use({colour:1381914,extra:5,seed:v()}).turned([A,f+1.21,P],[[.44,0],[.42,.03],[.01,.03]],12)}t.use({colour:8093574}).box([c+z*.5,f+.22,P+1.1],[z*.8,.16,.16]).box([c+z*.5,f+.22,P+1.4],[z*.8,.1,.1])}if(v()<.55){const U=m-2.6,P=w-2.8;t.use({colour:10259316,seed:v()}).turned([U,f+1.5,P],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:be});for(const[p,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box([U+p*.85,f+.75,P+k*.85],[.12,1.5,.12])}if(v()<.6){const U=c+z*.3,P=x+T*.3,p=g(4,9);t.use({colour:be}).wire([U,f,P],[U,f+p,P],.06),t.box([U,f+p/2,P],[.12,p,.12]).use({colour:16722464,kind:C.lamp,glow:5,seed:.77,extra:2}).box([U,f+p,P],[.28,.28,.28])}if(v()<.5){const U=x+T*.5,P=c+1.5,p=Math.min(m-1.5,P+7);t.use({colour:be}).box([P,f+1.1,U],[.08,2.2,.08]).box([p,f+1.1,U],[.08,2.2,.08]).wire([P,f+2.1,U],[p,f+2.1,U],.025);for(let k=P+.5;k<p-.6;k+=.95)t.use({colour:y([14210248,9348792,12085852,13218410,5991306]),kind:C.cloth,sway:1,extra:3}).quad([k,f+1.05,U],[k+.7,f+1.05,U],[k+.7,f+2.1,U],[k,f+2.1,U]).quad([k+.7,f+1.05,U-.02],[k,f+1.05,U-.02],[k,f+2.1,U-.02],[k+.7,f+2.1,U-.02])}v()<.5&&h.push({x:c+z*.7,y:f+1.4,z:x+T*.4,size:1.6,rise:5,warm:.1,market:!1})}function n(c,m,x,w,f,q=Math.floor(v()*4),z=!0,T=0,H=!1){const E=v(),S=y(Ws);s.push({x0:c,x1:m,z0:x,z1:w,h:f});const U=(P,p)=>{const k=Math.hypot(p[0]-P[0],p[2]-P[2]);t.use({kind:C.facade,colour:S,seed:q+E*.98,glow:z?1:0,extra:k}).quad([P[0],0,P[2]],[p[0],0,p[2]],[p[0],f,p[2]],[P[0],f,P[2]],[0,0,k,f])};if(U([c+T,0,w],[m,0,w]),U([c,0,x],[c,0,w-T]),T&&U([c,0,w-T],[c+T,0,w]),U([m,0,w],[m,0,x]),U([m,0,x],[c,0,x]),T?t.use({kind:C.roof,colour:4934997,seed:.4}).quad([c+T,f,w],[m,f,w],[m,f,x],[c+T,f,x],[0,0,9,9]).quad([c,f,w-T],[c+T,f,w],[c+T,f,x],[c,f,x],[0,0,9,9]):d(c,m,x,w,f,H),q===0)for(let P=7.2;P<f-2;P+=3.2)for(const[p,k,A,L]of[[c+1,w,m-1,w],[c,x+1,c,w-1]]){const N=k===L,R=N?A-p:L-k,_=(p+A)/2,j=(k+L)/2;t.use({colour:S,seed:E}).box(N?[_,P-.1,j+.6]:[_-.6,P-.1,j],N?[R,.2,1.2]:[1.2,.2,R]),t.use({colour:9277588,seed:E}).box(N?[_,P+.5,j+1.17]:[_-1.17,P+.5,j],N?[R,1,.07]:[.07,1,R]);for(let J=1.5;J<R-1;J+=g(2.4,6)){const se=N?[p+J,P+.4,j+.7]:[_-.7,P+.4,k+J];v()<.5?t.use({colour:11053220}).box(se,[.8,.75,.8]):t.use({colour:y([13156528,9348792,12085852,5991306,13214282]),kind:C.cloth,sway:1,extra:3}).box([se[0],P+1.25,se[2]],N?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let P=4.4;P<f;P+=q===2?3.2:6.4)t.use({colour:S,seed:E}).box([(c+T+m)/2,P,w+.12],[m-c-T,.3,.3]).box([c-.12,P,(x+w-T)/2],[.3,.3,w-x-T]);if(z){if(f>14&&(w<0&&w>-30&&(a(c+T+1.3,g(9,f-7),w+1,g(6,9),"z"),m-c>12&&a(m-1.4,g(9,f-6),w+1,g(5,8),"z")),c>0))for(let P=x+2;P<w-T-1;P+=g(5,9))a(c-1.1,g(7.5,Math.min(f-5,22)),P,g(4,8),"x");if(w<0&&w>-30)for(let P=c+T+.2;P<m-4.4;P+=4.8)e((p,k,A)=>[P+p,k,w+A],"z",0);if(c>0&&c<20&&w>-30)for(let P=x+.3;P<w-T-4.4;P+=4.8)e((p,k,A)=>[c-A,k,P+p],"x",-Math.PI/2);if(f>12)for(let P=0;P<5;P++){const p=g(5.2,8.5),k=w+.22;t.use({colour:789777});let A=[c+T,p,k];for(let L=c+T+3;L<m;L+=3){const N=[L,p+g(-.35,.35),k];t.wire(A,N,.035),A=N}}t.use({colour:4014406,seed:E}).box([m-.5,f/2,w+.18],[.22,f,.22]).box([c-.18,f/2,w-T-.6],[.22,f,.22])}}n(ee,34,-34,-X,31,1,!0,8);{const m=[ee-.3,8,-X-8.1],x=[ee+7.8,8,-X+.4];i(m,x,5.1,0),i([m[0],8+6.4,m[2]],[x[0],8+6.4,x[2]],5.1,3),i([m[0],8+12.8,m[2]],[x[0],8+12.8,x[2]],5.1,5)}n(35,50,-33,-X,22,0),n(51,66,-35,-X,28,2),n(67,90,-34,-X,19,3),n(ee,33,-68,-48,26,3),n(34,56,-70,-48,38,1,!1),n(57,84,-70,-48,30,2,!1),n(ee,36,-94,-69,40,2),n(37,66,-100,-72,48,1,!1),n(ee,40,-150,-96,52,1,!1),r(()=>n(-32,-ee,-33,-X,24,3)),n(-47,-33,-33,-X,32,0),n(-66,-48,-34,-X,21,2),n(-34,-ee,-66,-48,34,1),n(-60,-35,-68,-48,26,0,!1),n(-38,-ee,-94,-68,30,3),n(-70,-39,-98,-70,44,2,!1),n(-44,-ee,-150,-97,46,1,!1),n(-31,-ee,X,27,11,3,!1,0,!0),n(-46,-32,X,29,14.5,0,!1),n(-32,-ee,28,46,9,2,!1),n(-70,-47,X,40,12,3,!1),n(ee,32,X,26,8.5,3,!0,0,!0),n(33,47,X,28,13,0),n(48,70,X,30,10,2),n(ee,38,27,46,12,2);{t.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const q of[-29.5,-18.5])for(const z of[19,26])t.use({colour:3812386}).box([q,11+1.6,z],[.14,3.2,.14]);for(let q=0;q<=4;q++){const z=19+7*q/4;for(let T=0;T<=12;T++){const H=T/12,E=.55*Math.sin(H*Math.PI);t.use({colour:16758629,glow:5,kind:C.lamp,seed:v(),sway:.4}).turned([-29.5+(-18.5- -29.5)*H,11+3.05-E,z],[[.02,0],[.1,.08],[.02,.17]],6)}t.use({colour:it}).wire([-29.5,11+3.2,z],[(-29.5+-18.5)/2,11+2.68,z],.015).wire([(-29.5+-18.5)/2,11+2.68,z],[-18.5,11+3.2,z],.015)}for(let q=0;q<6;q++){const z=-27.9+q%3*3.9,T=19+1.8+Math.floor(q/3)*3.4;t.use({colour:9067064}).turned([z,11+.8,T],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([z,11+.5,T],[.1,.7,.1]);for(const H of[-1,1])t.use({colour:3025452}).box([z+H*.85,11+.45,T],[.42,.5,.42]);for(const H of[-1,1])v()<.8&&u.push({x:z+H*.8,y:11+.2,z:T+g(-.3,.3),turn:H>0?Math.PI:0,seed:Math.floor(v()*900)});t.use({colour:16765066,glow:4,kind:C.lamp}).box([z,11+.95,T],[.1,.14,.1])}l.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function _s({m:o,random:t,between:v,pick:g,lights:y}){{o.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),o.use({colour:10264485,kind:C.gloss});for(const s of[-2.9,-1.5,1.5,2.9])o.box([0,10.4+.12,-41+s],[260,.12,.1]);for(let s=-96;s<=96;s+=16)o.use({colour:7171955,seed:.6}).box([s,10.4/2-.5,-41],[1.7,10.4-1,2.4]),o.use({colour:be}).box([s+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([s+8,10.4+5,-41],[.14,.14,8.6]);for(let s=-14;s<=14;s+=7)o.use({colour:16769712,glow:4,kind:C.lamp}).box([s,10.4-1.32,-41+3.6],[1.6,.1,.2]),y.push({x:s,z:-39,r:7,colour:16765338,power:.6})}const r=(l,h,s,u,a=!0)=>{const e=t();o.use({colour:3948614}).box([l,3.6,h],[.16,7.2,.16]).box([l+s*.9,7.15,h+u*.9],[Math.abs(s)*1.9+.1,.1,Math.abs(u)*1.9+.1]),o.use({colour:a?16767400:13624575,glow:6,kind:C.lamp,extra:8,seed:e}).box([l+s*1.6,7.05,h+u*1.6],[Math.abs(s)*.7+.28,.09,Math.abs(u)*.7+.28]),y.push({x:l+s*2,z:h+u*2,r:11,colour:a?16763276:11850495,power:.62,seed:e,pole:!0})};for(const l of[-84,-66,-50,-30,-18,18,30,42])for(const h of[-1,1])r(h*(Ve+.5),l,-h,0);for(const l of[-60,-44,-28,28,44,60])for(const h of[-1,1])r(l,h*(eo+.4),0,-h,!1);for(const[l,h]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const s=l*(Ve+.7),u=h*(eo+.7);o.use({colour:3159098}).box([s,3,u],[.18,6,.18]).box([s-l*1.8,5.9,u],[3.6,.12,.12]).box([s,5.4,u-h*1.2],[.12,.12,2.4]),o.use({colour:1316378}).box([s-l*3,5.9,u],[1.35,.46,.3]).box([s,5.4,u-h*2.1],[.3,.46,1.35]).box([s,2.9,u],[.4,.8,.4]),y.push({x:l*5.5,z:h*4.6,r:13,colour:16767144,power:.62});for(let a=0;a<3;a++)o.use({kind:C.lamp,colour:[2490288,16758058,16723748][a],glow:7,extra:10+a}).box([s-l*3+(a-1)*.42,6,u],[.34,.36,.36]),o.use({kind:C.lamp,colour:[2490288,16758058,16723748][a],glow:7,extra:13+a}).box([s,5.5,u-h*2.1+(a-1)*.42],[.36,.36,.34]);for(let a=0;a<2;a++)o.use({kind:C.lamp,colour:[2490288,16723748][a],glow:7,extra:16+a}).box([s,2.7+a*.36,u],[.44,.3,.44])}o.use({colour:789777});for(const l of[18,-18])for(let h=0;h<3;h++){let s=[l,8.4+h*.5,46];for(const u of[30,14,-14,-30]){const a=[l,8.4+h*.5,u],e=[l,7.8+h*.5,(s[2]+u)/2];o.wire(s,e,.03).wire(e,a,.03),s=a}}for(const l of[-90,-78,-60,-26,24,36])for(const h of[-1,1]){const s=h*(Ve+1.3),u=v(4.2,5.6);o.use({colour:3877922}).box([s,u*.35,l],[.24,u*.7,.24]).use({colour:2762274}).box([s,.06,l],[1.5,.1,1.5]);for(let a=0;a<9;a++){const e=a*2.4,i=v(.2,1.1),d=v(.75,1.25);o.use({kind:C.leaf,colour:g([5008188,6060606,4020794]),seed:t(),sway:.7}).turned([s+Math.cos(e)*i,u*.6+v(0,1.6),l+Math.sin(e)*i],[[.05,-d],[d*.8,-d*.55],[d,0],[d*.75,d*.55],[.03,d*.95]],7)}}}function Bs({m:o,random:t,between:v,pick:g,lights:y,vents:r,lurkers:l}){for(const[s,u,a]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let e=0;e<2;e++){const i=s+(a?0:e*1.15),d=u+(a?e*1.15:0);o.use({colour:e?13225684:11545130}).box([i,.95,d],[1.05,1.9,.8]).use({colour:e?12576511:16773336,glow:3,kind:C.goods,seed:40+e}).quad([i-.45,.7,d+.42],[i+.45,.7,d+.42],[i+.45,1.75,d+.42],[i-.45,1.75,d+.42],[0,0,2.4,1.6]),y.push({x:i,z:d+1.3,r:3.6,colour:14085375,power:.7})}for(let s=0;s<14;s++){const u=(s%2?1:-1)*(Ve+.9),a=s<7?-36+s*.75:20+s*.75;o.use({colour:g([10104880,3359311,11580600])}).box([u,.55,a],[1.5,.06,.06]).use({colour:1118742});for(const e of[-.55,.55])o.box([u+e,.33,a],[.62,.62,.05])}for(const[s,u]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])r.push({x:s,y:.1,z:u,size:2,rise:8,warm:0,market:!1});const h=(s,u)=>{for(let a=0;a<7;a++){const e=v(.28,.55);o.use({colour:g([1052948,1381916,1845794,2302762]),kind:a%3?C.gloss:C.plain,extra:24,seed:t()}).turned([s+v(-.9,.9),0,u+v(-.5,.5)],[[e*.8,0],[e,e*.4],[e*.8,e],[e*.2,e*1.3],[.08,e*1.6]],7)}for(let a=0;a<3;a++)o.use({colour:g([8018741,7033142]),extra:24,seed:t()}).box([s+v(-1.2,1.2),.2,u+v(-.7,.7)],[v(.5,.9),.4,v(.4,.7)],t()*3)};for(const[s,u]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])h(s,u);for(const[s,u]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){o.use({colour:4860956,extra:24,seed:.1}).turned([s,0,u],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),o.use({kind:C.lamp,colour:16742944,glow:9,extra:9,seed:t()}).turned([s,.8,u],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),y.push({x:s,z:u,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),r.push({x:s,y:1.6,z:u,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let a=0;a<4;a++){const e=a*1.7+t(),i=v(1,1.4);l.push({x:s+Math.cos(e)*i,y:0,z:u+Math.sin(e)*i,turn:Math.PI-e+Math.PI*2,seed:Math.floor(t()*900)})}}for(let s=0;s<26;s++){const u=s%2,a=u?v(19,68):v(-60,-19),e={x:a,y:0,z:-12.35,turn:-Math.PI/2+v(-.7,.7),seed:Math.floor(t()*900)};(a>0||a<Ie.x0-1)&&l.push(e)}for(const[s,u]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])r.push({x:s,y:.2,z:u,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:s,y:u,z:a}=Te;for(const[e,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.use({colour:2829876}).box([s+e*2,u-.9,a+i*2],[.3,1.8,.3]).wire([s+e*2,u-1.8,a+i*2],[s-e*2,u,a+i*2],.05);o.use({colour:1921352,kind:C.gloss,extra:3}).turned([s,u,a],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([s,u+2,a],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),o.use({kind:C.ticker,colour:16753962,glow:5}).turned([s,u+.4,a],[[3.62,0],[3.62,1.6]],48),o.use({kind:C.lamp,colour:16760944,glow:3,extra:0}).turned([s,u+2.5,a],[[1.9,0],[1.9,.08],[1.6,.1]],30),y.push({x:s-3,z:a+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function js({m:o,random:t,between:v,pick:g,forget:y,lights:r,vents:l,counters:h}){function s(e,i,d,n,c){const m={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[n],x=Math.cos(m),w=Math.sin(m),f=(E,S,U)=>[e+E*x+U*w,S,i-E*w+U*x],q=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][c%7],z=d/2;o.use({colour:5914412,seed:.2}).box(f(0,.5,.55),[d*.94,1,.7],m).use({colour:3352095}).box(f(0,.9,-.95),[d*.94,1.8,.16],m);for(const E of[-z,z])for(const S of[-1,1])o.use({colour:2893346}).box(f(E*.97,1.3,S),[.09,2.6,.09],m);o.use({kind:C.goods,colour:g([14251819,13187374,14201404,9416255,14727562]),seed:c+t()*.9,glow:.7}).quad(f(-z*.92,1.03,.88),f(z*.92,1.03,.88),f(z*.92,1.03,.22),f(-z*.92,1.03,.22),[0,0,d,.66]),o.use({kind:C.cloth,colour:q,seed:t(),sway:.35,extra:1}).quad(f(-z*1.06,2.35,1.5),f(z*1.06,2.35,1.5),f(z*1.06,3.02,0),f(-z*1.06,3.02,0),[0,0,d,1]).quad(f(z*1.06,2.5,-1.25),f(-z*1.06,2.5,-1.25),f(-z*1.06,3.02,0),f(z*1.06,3.02,0),[0,0,d,1]),o.use({kind:C.cloth,colour:q,seed:t(),sway:1,extra:1}).quad(f(-z*1.06,1.98,1.52),f(z*1.06,1.98,1.52),f(z*1.06,2.36,1.5),f(-z*1.06,2.36,1.5),[0,0,d,.3]),o.use({colour:16764810,glow:6,kind:C.lamp,extra:3,seed:t()}).box(f(0,2.2,.75),[d*.7,.07,.09],m);for(const E of[-z,z])o.use({colour:c%3?16730662:16756816,glow:3.6,kind:C.lamp,extra:3,seed:t(),sway:1}).turned(f(E*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[T,,H]=f(0,0,1.3);if(r.push({x:T,z:H,r:5.2,colour:c%3?16751178:16757860,power:1.5,market:!0,seed:t()}),c%2===0){const[E,,S]=f(v(-z*.5,z*.5),0,.4);l.push({x:E,y:1.6,z:S,size:1.5,rise:8,warm:1,market:!0}),o.use({colour:16734748,glow:3.4,kind:C.lamp,extra:4,seed:t()}).box([E,1.06,S],[.7,.06,.4],m)}for(let E=0;E<3;E++)if(t()<.6){const S=f(-z*.7+E*z*.7,.24,1.75);o.use({colour:g([11549230,3108782,13676608])}).turned([S[0],0,S[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const E=f(z+.55,.3,-.5);o.use({colour:g([8018741,4156298])}).box(E,[.7,.6,.5],m+v(-.3,.3)).use({colour:g([13187374,9416255,14251819]),kind:C.goods,seed:t()}).box([E[0],.62,E[2]],[.58,.08,.4],m)}for(const E of[-.3,.3]){const[S,,U]=f(E*d,0,2.2);h.push([S,U,m+Math.PI/2+Math.PI])}}const u=e=>e();let a=0;for(let e=-20;e>-37;e-=5)e<-28&&s(15.2,e,3.9,"left",a),s(-15.2,e,3.9,"right",a++);for(let e=17;e<42;e+=5)a++,e%3===1&&s(13.6,e,3.9,"left",a),s(-15.2,e,3.9,"right",a++);for(let e=22;e<62;e+=5.2)a++,a%3===0&&s(e,-9.9,4.1,"near",a),s(e+1.4,11.6,4.1,"far",a++);for(let e=-22;e>-62;e-=5.2)a++,a%3===0&&(e>Ie.x0-2.5?y:u)(()=>s(e,-9.9,4.1,"near",a)),s(e-1,11.6,4.1,"far",a++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){o.use({colour:it});const i=+(e>Ie.x0&&e<Ie.x1);for(let d=i;d<8;d++){const n=x=>6.6-1.5*Math.sin(x*Math.PI),c=d/8,m=(d+1)/8;o.wire([e,n(c),-12.5+25*c],[e,n(m),-12.5+25*m],.02)}for(let d=1;d<12;d++){const n=d/12,c=-12.5+25*n;(d<=i?y:u)(()=>o.use({colour:(d+Math.round(e))%3?16732456:16759648,glow:3.4,kind:C.lamp,extra:3,seed:t(),sway:1}).turned([e,6-1.5*Math.sin(n*Math.PI),c],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}r.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}}const Ks=7628634,Ge=9865329,go=9070132,It=16760424,$t=16751164,Ko=16732030,Wt=27;function Ys({m:o,lights:t,vents:v,blocks:g}){const{x0:y,x1:r,z0:l,z1:h,door:s}=Ie,u=8,a=h-5.5,e=(p=Ks,k=.4)=>o.use({colour:p,seed:k}),i=(p,k,A=1.5,L=It)=>o.use({kind:C.lamp,colour:L,glow:A}).box(p,k);g.push({x0:y,x1:r,z0:l,z1:a,h:14.5},{x0:y,x1:r,z0:a,z1:h,h:15.5},{x0:s-4.7,x1:s+4.7,z0:a,z1:h,h:18.5},{x0:y+2,x1:r-2,z0:l,z1:l+5,h:19.5});const d=(p,k,A,L,N,R,_=$t)=>{o.use({colour:1511951,seed:.1}).box([p,(k+A)/2,N],[L+.08,A-k,.1]);for(let j=k+R/2,J=0;j<A;j+=R,J++){const se=me(Math.round(p*100),J);o.use({kind:C.lamp,colour:_,glow:se<.14?.05:.22+.42*se*(1.25-.5*(j-k)/(A-k))}).box([p,j,N+.05],[L,R-.13,.06])}},n=[[u,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[p,k,A]of n){const L=5.5+A,N=h+A-L/2;e().box([s,k/2,N],[p*2,k,L]),e(Ge,.7).box([s,k+.2,N+.1],[p*2+.5,.4,L+.3]).box([s,k-1,N+.08],[p*2+.16,.22,L+.1]),o.use({colour:4867648,kind:C.roof,seed:.3}).quad([s-p+.4,k+.42,h+A-.3],[s+p-.4,k+.42,h+A-.3],[s+p-.4,k+.42,a+.4],[s-p+.4,k+.42,a+.4],[0,0,p*2,5]),i([s,k+.06,h+A+.3],[p*2+.5,.09,.08])}for(const p of[-1,1]){for(let k=0;k<4;k++){const A=s+p*(4.95+k*1);e(Ge,.6).box([A,10.6,h+.28],[.26,10.4,.56]).box([A,15.95,h+.28],[.34,.5,.66]),k!==3&&d(A+p*.5,7.2,14.4,.5,h+.03,1.2)}for(const k of[2.75,4.45])e(Ge,.6).box([s+p*k,12.6,h+.75],[.3,13,.6]).box([s+p*k,19.3,h+.75],[.4,.6,.7]);d(s+p*3.6,7.4,16.8,.9,h+.48,1.34),t.push({x:s+p*6.2,z:h+1.6,r:7,colour:16754002,power:.8,high:!0}),o.use({colour:go,kind:C.gloss}).box([s+p*7.1,2,h+.1],[1.5,2.5,.2]),o.use({kind:C.lamp,colour:Ko,glow:.5}).box([s+p*7.1,2,h+.2],[1.2,2.2,.06])}for(let p=-2;p<=2;p++)d(s+p*.74,7.6,18.2-Math.abs(p)*1.1,.58,h+.93,.9+Math.abs(p)*.22,p?Math.abs(p)>1?12868138:$t:Ko),e(Ge,.6).box([s+p*.74+.37,12.6-Math.abs(p)*.4,h+1],[.1,10.6,.2]);for(let p=-4;p<=4;p++){const k=p*.3,A=2.3-Math.abs(p)*.16,L=(N,R)=>[s+Math.sin(k)*N+Math.cos(k)*R,21.4+Math.cos(k)*N,h+.7];o.use({kind:C.lamp,colour:It,glow:2.8}).quad(L(.5,-.07),L(.5,.07),L(A,.11),L(A,-.11)).quad(L(.5,.07),L(.5,-.07),L(A,-.11),L(A,.11))}t.push({x:s,z:h+2.4,r:8,colour:16747104,power:.6,high:!0});const c=6.4,m=h+3.2,x=4.2,w=5.7,f=p=>p/3,q=(B.tall+5*B.wide)/B.h,z=B.wide/B.h;o.use({colour:3807774,seed:.2}).box([s,(x+w)/2,h+1.6],[c*2,w-x,3.2]).use({colour:go,kind:C.gloss}).box([s,w+.06,h+1.62],[c*2+.3,.14,3.4]).box([s,x-.04,h+1.62],[c*2+.3,.1,3.4]),o.use({kind:C.sign,glow:.8,seed:.5}).quad([s-5.9,x+.28,m+.03],[s+5.9,x+.28,m+.03],[s+5.9,w-.24,m+.03],[s-5.9,w-.24,m+.03],[f(2),q+z*.54,1,q+z*.06]);for(let p=0;p<=32;p++)for(const k of[x+.1,w-.06])o.use({kind:C.lamp,colour:16768922,glow:5,extra:5,seed:p/4%1}).box([s-c+p*c/16,k,m+.1],[.16,.16,.14]);for(const p of[-1,1])for(let k=0;k<8;k++)o.use({kind:C.lamp,colour:16768922,glow:5,extra:5,seed:k/4%1}).box([s+p*(c+.06),w-.06,m-k*.42],[.14,.16,.16]);o.use({kind:C.sign,glow:2.5,seed:.5}).quad([s-5.6,w+.25,m-.35],[s+5.6,w+.25,m-.35],[s+5.6,w+2.7,m-1.35],[s-5.6,w+2.7,m-1.35],[f(1),q+z,f(2),q]),o.use({colour:be});for(const p of[-4.5,-1.5,1.5,4.5])o.wire([s+p,w+.1,m-1.7],[s+p,w+2.2,m-1.25],.05);for(let p=-3;p<=3;p++)o.use({kind:C.lamp,colour:16761468,glow:1.7}).box([s+p*1.5,1.5,h+.04],[1.24,2.9,.1]),o.use({colour:go,kind:C.gloss}).box([s+p*1.5+.75,1.6,h+.12],[.18,3.2,.24]);for(const p of[-1,1])o.use({colour:Ge,seed:.5}).turned([s+p*5.6,0,m-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),t.push({x:s+p*3.4,z:m-.6,r:6.5,colour:16761468,power:1});t.push({x:s,z:-7.6,r:8,colour:16758904,power:.9}),o.use({colour:5376018,seed:.35}).box([s,.05,(h+Ze.kerb)/2],[Ze.half*2,.08,Ze.kerb-h]).box([s-3.35,.045,Ze.kerb-.7],[3.4,.08,1.4]);const T=p=>p.forEach(([k,A],L)=>{o.use({colour:14263361,kind:C.gloss,extra:Wt}).turned([k,0,A],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const N=p[L+1];if(!N)return;const R=[(k+N[0])/2,.62,(A+N[1])/2];o.use({colour:11735594,extra:Wt}).wire([k,.9,A],R,.035).wire(R,[N[0],.9,N[1]],.035)});T([[s+2,-12.3],[s+2,-10.8],[s+2,-9.3],[s+2,-7.6]]),T([[s-2,-12.3],[s-2,-10.8],[s-2,-9.1],[s-3.6,-9.1],[s-5.2,-9.1]]);const H=10,E=l+5,S=13.2,U=2.6,P=(p,k=0)=>{const A=(p/H-.5)*2;return[s+A*(u-.2),S+U*Math.cos(A*Math.PI/2)+k]};e(8746851).box([s,S/2,(E+a)/2],[u*2,S,a-E]);for(let p=0;p<H;p++){const[k,A]=P(p),[L,N]=P(p+1);o.use({colour:p%2?4157282:3629911,seed:.3+p*.05}).quad([k,A,a],[L,N,a],[L,N,E],[k,A,E]);for(let R=E+.2;R<a;R+=2.4){const[_,j]=P(p,.07),[J,se]=P(p+1,.07);o.use({colour:go,kind:C.gloss}).quad([_,j,R+.2],[J,se,R+.2],[J,se,R],[_,j,R])}}e(7300442).box([s,9.75,l+2.5],[u*2-4,19.5,5]).use({colour:4934997,kind:C.roof,seed:.6}).quad([s-5.8,19.53,l+4.8],[s+5.8,19.53,l+4.8],[s+5.8,19.53,l+.2],[s-5.8,19.53,l+.2],[0,0,12,5]),e(Ge,.7).box([s,19.7,l+4.95],[u*2-3.8,.5,.3]);for(const p of[-3.6,0,3.6])o.use({colour:9211536,seed:.5}).box([s+p,20.1,l+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([s+p,20.66,l+2.4],[[.6,0],[.58,.03],[.01,.03]],12);v.push({x:s+3.6,y:20.8,z:l+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:p,y:k,z:A}=Yt;o.use({colour:2303276,kind:C.gloss,extra:3}).turned([p,k-.9,A],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),o.use({kind:C.lamp,colour:Ko,glow:4}).turned([p,k-.34,A],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([p,k+.52,A],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const p of[-1,1])for(const k of[-14.6,-16.8])o.use({colour:be}).turned([s+p*7,15.9,k],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function Js(o){const t=Gs(o);Ds(t),_s(t),js(t),Bs(t),Ys(t);const{m:v,lurkers:g,lights:y,vents:r,blocks:l,counters:h,guests:s}=t;return{...v.build(),lurkers:g,lights:y,vents:r,blocks:l,counters:h,guests:s}}const Qs=()=>le().use({kind:C.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build();function Xs(o){let t,v,g,y=-1,r=!1;const l=e=>(e.source.autoGenerateMipmaps=!0,e.source.style.mipmapFilter="linear",e.source.update(),e),h=document.createElement("canvas");h.width=480,h.height=608;const s=h.getContext("2d"),u=()=>{document.hidden&&(t==null||t.pause())};document.addEventListener("visibilitychange",u);const a=Jt(async()=>{const e=await Qt("projections/cirque-nocturne.webp");r||(g=l(e),v||o(g))},e=>console.warn("The trapeze is empty tonight",e));return{update(e,i){if(e&&!g&&a.want(),!e||!i){t==null||t.pause();return}t||(t=document.createElement("video"),t.muted=t.loop=t.playsInline=!0,t.preload="auto",t.src=vs("projections/cirque-nocturne.mp4")),t.paused&&!document.hidden&&t.play().catch(()=>{});const d=Math.floor(t.currentTime*24);t.readyState<2||d===y||(y=d,s.drawImage(t,0,0),!(!v&&!s.getImageData(180,200,120,120).data.some((n,c)=>c%4===0&&n>60))&&(v?v.source.update():o(v=l(ye.from(h,!0)))))},rest(){t==null||t.pause()},dispose(){r=!0,document.removeEventListener("visibilitychange",u),t&&(t.pause(),t.removeAttribute("src"),t.load()),v==null||v.destroy(!0)}}}function Zs(){const o=le();for(const t of[-1,1])o.use({sway:t<0?1:2,extra:2}).box([0,.42,t*.1],[.17,.84,.15]).use({sway:t<0?1:2,extra:4,colour:1381658}).box([.05,.05,t*.1],[.27,.1,.12]);o.use({extra:1}).turned([0,.76,0],[[.13,0],[.17,.1],[.17,.3],[.2,.52],[.16,.64],[.06,.7]],9,1.3);for(const t of[-1,1])o.use({sway:t<0?3:4,extra:1}).box([0,1.1,t*.27],[.11,.56,.1]);o.use({extra:3}).turned([.02,1.46,0],[[.04,0],[.1,.05],[.115,.14],[.1,.23],[.02,.28]],9),o.use({extra:5}).turned([-.015,1.55,0],[[.12,0],[.13,.08],[.1,.19],[.01,.23]],9),o.use({sway:6,extra:6}).box([-.02,.98,.34],[.3,.3,.1]),o.use({sway:5,extra:4,colour:2369066}).box([.12,1.7,0],[.02,.8,.02]);for(let t=0;t<8;t++){const v=t/8*Math.PI*2,g=(t+1)/8*Math.PI*2,y=(r,l,h)=>[.12+Math.cos(r)*l,h,Math.sin(r)*l];o.use({sway:5,extra:7,seed:t%2?.3:0,kind:C.cloth}).quad(y(g,.62,1.88),y(v,.62,1.88),y(v,.36,2.08),y(g,.36,2.08)).quad(y(g,.36,2.08),y(v,.36,2.08),y(v,.01,2.16),y(g,.01,2.16))}return o.build()}function ea(){const o={kind:C.gloss,extra:1},t={kind:C.gloss,colour:724500,extra:2},v={colour:855312},g=(a,e,i,d,n)=>{for(const c of[-1,1])a.use({kind:C.lamp,colour:16773590,glow:9,extra:20}).box([i,d,c*n],[.12,.17,.34]).use({kind:C.lamp,colour:16718866,glow:5,extra:21}).box([e,d+.08,c*n],[.1,.16,.36])},y=(a,e,i,d,n=.33)=>{a.use(v);for(const c of[e,i])for(const m of[-1,1])a.box([c,n,m*d],[n*1.8,n*1.9,.2])},r=le();{const a=r,e=(i,d,n,c,m,x,w,f)=>{const q=(z,T,H)=>[z,T,H];a.quad(q(i,n,m),q(d,n,m),q(d-f,c,x),q(i+w,c,x)).quad(q(d,n,-m),q(i,n,-m),q(i+w,c,-x),q(d-f,c,-x)),a.quad(q(d,n,m),q(d,n,-m),q(d-f,c,-x),q(d-f,c,x)).quad(q(i,n,-m),q(i,n,m),q(i+w,c,x),q(i+w,c,-x)),a.quad(q(i+w,c,x),q(d-f,c,x),q(d-f,c,-x),q(i+w,c,-x))};a.use(o),e(-2.22,2.22,.28,.62,.84,.88,.02,.04),e(-2.2,2.18,.62,.88,.88,.78,.16,.34),a.use(t),e(-1.75,1,.88,1.36,.76,.58,.42,.72),a.use(o),e(-1.3,.28,1.35,1.42,.6,.54,.05,.05),g(a,-2.2,2.2,.62,.62),y(a,-1.35,1.4,.8),a.use({kind:C.lamp,colour:16761962,glow:4,extra:22}).box([-.45,1.5,0],[.2,.17,.5])}const l=le();{const a=l;a.use(o).turned([.1,.22,0],[[.3,0],[1.9,.12],[2.3,.34],[1.7,.62],[.6,.74]],18,.43).box([-1.7,.62,0],[1.4,.22,1.7]).box([-2.2,.86,0],[.4,.06,1.9]),a.use(t).turned([.35,.72,0],[[1.15,0],[.95,.26],[.4,.4],[.01,.42]],16,.62);for(const e of[-1,1])a.use({kind:C.lamp,colour:5818623,glow:2.4}).box([-.2,.3,e*1],[1.7,.05,.06]).use({kind:C.lamp,colour:e>0?16718370:2775807,glow:14,extra:25,seed:e>0?0:.5}).box([.2,1.2,e*.4],[.34,.2,.66]);g(a,-2.4,2.25,.5,.5)}const h=le();{const a=h;a.use(o).box([0,.62,0],[4.8,.7,1.7]).box([-.55,1.45,0],[3.7,1.15,1.66]).use(t).box([1.62,1.28,0],[.8,.72,1.52]).box([-.6,1.55,0],[2.6,.5,1.7]).use({colour:12106429}).box([-.6,2.06,0],[3.2,.06,1.3]),g(a,-2.42,2.42,.68,.62),y(a,-1.55,1.6,.8)}const s=le();{const a=s;a.use(o).box([0,1.05,0],[10.4,1.4,2.4]).box([0,2.85,0],[10.3,.4,2.36]).use({colour:16770749,glow:1.5,kind:C.lamp,extra:23}).box([0,2.2,0],[10.2,.92,2.3]).use(t).box([5.12,2.05,0],[.16,1.2,2.2]).use({colour:13159116}).box([-1.5,3.12,0],[2.6,.24,1.6]).box([2.4,3.1,0],[1.4,.18,1.3]).use({colour:16756804,glow:4,kind:C.lamp}).box([5.22,2.82,0],[.06,.28,1.7]),g(a,-5.22,5.24,.75,.9),y(a,-3.2,3.4,1.12,.46)}const u=le();return u.use(o).box([-.35,.62,0],[1,.3,.3]).box([.55,.7,0],[.18,.8,.34]).use(v).box([.72,.26,0],[.5,.5,.11]).box([-.66,.26,0],[.5,.5,.12]).use({extra:1,colour:2765120}).turned([-.2,.78,0],[[.17,0],[.2,.3],[.22,.5],[.06,.66]],8,1.2).use({kind:C.gloss,colour:14210252,extra:2}).turned([-.16,1.4,0],[[.1,0],[.16,.1],[.14,.24],[.01,.31]],9).use({colour:10107434}).box([-.82,1,0],[.44,.44,.44]).use({kind:C.lamp,colour:16773590,glow:9,extra:20}).box([.78,.95,0],[.1,.16,.2]).use({kind:C.lamp,colour:16718866,glow:5,extra:21}).box([-.92,.7,0],[.06,.12,.2]),[r.build(),h.build(),s.build(),u.build(),l.build()]}function oa(){const o=le(),t={kind:C.gloss,colour:855571,extra:3},v={kind:C.gloss,colour:12172482,extra:3};o.use(t).box([0,.56,0],[6.6,.5,1.8]).box([0,.86,0],[6.4,.14,1.68]),o.use({kind:C.gloss,colour:724500,extra:2}).box([-.35,1.13,0],[4.3,.42,1.42]).use(t).box([-.4,1.37,0],[4.1,.08,1.36]);for(const g of[-1.5,-.3,.9])o.box([g,1.14,0],[.12,.44,1.46]);o.use(v).box([0,.6,0],[6.5,.05,1.84]).box([3.31,.55,0],[.05,.3,.8]);for(const g of[-1,1]){o.use({kind:C.lamp,colour:16773590,glow:9,extra:20}).box([3.3,.62,g*.66],[.12,.17,.34]).use({kind:C.lamp,colour:16718866,glow:5,extra:21}).box([-3.3,.68,g*.66],[.1,.16,.4]),o.use({colour:855312});for(const y of[-2.2,2.2])o.box([y,.33,g*.82],[.6,.62,.2])}return o.build()}function ta(){const o=le();return o.use({kind:C.gloss,colour:11186872,extra:3}).box([0,.9,0],[17.6,1.2,2.8]).box([0,2.95,0],[17.4,.5,2.76]).use({colour:10104634,kind:C.gloss,extra:3}).box([0,1.42,0],[17.62,.2,2.84]),o.use({colour:16773330,glow:2.2,kind:C.lamp,extra:23}).box([0,2.1,0],[17.2,1.2,2.72]).use({colour:13225168}).box([-3,3.3,0],[4,.3,1.8]).box([4,3.3,0],[4,.3,1.8]),o.build()}const sa=(o,t)=>[o[0]-t[0],o[1]-t[1],o[2]-t[2]],Dt=(o,t)=>[o[1]*t[2]-o[2]*t[1],o[2]*t[0]-o[0]*t[2],o[0]*t[1]-o[1]*t[0]],Yo=(o,t)=>o[0]*t[0]+o[1]*t[1]+o[2]*t[2],st=o=>{const t=Math.hypot(...o);return[o[0]/t,o[1]/t,o[2]/t]};function aa(o,t,v,g,y){const r=st(sa(t,v)),l=st(Dt([0,1,0],r)),h=Dt(r,l),s=1/Math.tan(g*Math.PI/360),u=1,a=420,e=(a+u)/(u-a),i=2*a*u/(u-a),d=s/y,n=-Yo(l,t),c=-Yo(h,t),m=-Yo(r,t);for(let x=0;x<3;x++)o[x*4]=l[x]*d,o[x*4+1]=h[x]*s,o[x*4+2]=r[x]*e,o[x*4+3]=-r[x];return o[12]=n*d,o[13]=c*s,o[14]=m*e+i,o[15]=-m,[-r[0],-r[1],-r[2]]}const ra=o=>[16,8,0].reduce((t,v)=>t|Math.round(((o>>v&255)/255)**2.2*255)<<v,0);function ia(){const o=(g,y,r)=>{const l=document.createElement("canvas");l.width=g,l.height=y;const h=l.getContext("2d"),s=h.createImageData(g,y);for(let u=0;u<y;u++)for(let a=0;a<g;a++){const e=(u*g+a)*4;s.data[e]=s.data[e+1]=s.data[e+2]=255,s.data[e+3]=Math.round(Math.max(0,Math.min(1,r((a+.5)/g,(u+.5)/y)))*255)}return h.putImageData(s,0,0),ye.from(l,!0)},t=o(128,128,(g,y)=>{const r=((g-.5)**2+(y-.5)**2)*4;return Math.max(0,1-r)**2/(1+5*r)}),v=o(128,64,(g,y)=>{const r=Math.abs(y-.5)*2,l=.16+.74*g;return Math.exp(-((r/l)**2)*2.6)*Math.min(1,g*14)*(1-g)**1.3*(1-r**6)});return{round:t,beam:v}}const nt=Et.VERTEX|Et.COPY_DST,Zt=({data:o})=>{const t=new rt({data:o,usage:nt}),v=(g,y)=>({buffer:t,format:g,stride:64,offset:y*4});return{aPosition:v("float32x3",0),aNormal:v("float32x3",3),aUV:v("float32x2",6),aColour:v("float32x4",8),aLook:v("float32x4",12)}};function Ce(o){const t=new Float32Array(o*4),v=new Float32Array(o*4),g=[t,v].map(r=>new rt({data:r,usage:nt}));let y=0;return{place:t,habit:v,own:{iPlace:{buffer:g[0],format:"float32x4",stride:16,offset:0,instance:!0},iHabit:{buffer:g[1],format:"float32x4",stride:16,offset:0,instance:!0}},clear(){y=0},add(r,l,h,s,u,a,e,i){if(y>=o)return;const d=y++*4;t[d]=r,t[d+1]=l,t[d+2]=h,t[d+3]=s,v[d]=u,v[d+1]=a,v[d+2]=e,v[d+3]=i},send(r){if(r.visible=y>0,r.geometry.instanceCount=y,y)for(const l of g)l.update()},get used(){return y}}}const Jo=o=>new at({attributes:Zt(o),indexBuffer:o.indices}),_t=(o,t)=>new at({attributes:{...Zt(o),...t.own},indexBuffer:o.indices,instanceCount:1});function Qe(o,t=!0){const v={buffer:new rt({data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),usage:nt}),format:"float32x2",stride:8,offset:0},{iPlace:g}=o.own;return new at({attributes:t?{aPosition:v,...o.own}:{aPosition:v,iPlace:g},indexBuffer:new Uint32Array([0,1,2,0,2,3]),instanceCount:1})}function na(){const o=t=>Object.assign(new ms,{depthTest:!0,depthMask:!0,culling:!0,blend:!1},t);return{solid:o({}),flipped:o({clockwiseFrontFace:!0}),twoSided:o({culling:!1}),thin:o({depthMask:!1,culling:!1,blend:!0,blendMode:"normal"})}}const Qo=Xt.length+12;function la(){let o,t=0;return{draw({clock:v,still:g,event:y,rain:r,burn:l,dt:h},{walkers:s,patches:u,cars:a,flashes:e,headlamps:i}){if(e.clear(),y===void 0?o=void 0:(o===void 0||g)&&(o=v-y),o===void 0||v-o>xs)return t=0,{level:0,light:t,people:0};const d=v-o,n=(f,q)=>u.add(f,0,q,0,.46,.5,.62,0);let c=0,m=0,x=0;const w=g?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:gs(v,o);for(const f of w){a.add(f.x,0,f.z,f.turn,7,f.brake,0,l),u.add(f.x,0,f.z,f.turn,3.6,1.3,.8,0),i(f.x,f.z,f.turn,6.6,f.brake);for(const q of ws(f))c++,q.posing?x=1:x=Math.max(x,.5),s.add(q.x,q.z,q.turn,q.gone*4.4,q.seed,q.walking?.85:0,-q.wears,1.02),n(q.x,q.z)}return Xt.forEach((f,q)=>{const z=ys(q,d);if(!z)return;const T=r>.15&&!f.camera&&me(f.seed,21)<.5,H=f.camera&&!z.walking;c++;const E=z.walking||g?0:.06*Math.sin(v*1.7+f.seed);s.add(z.x,z.z,z.turn+E,z.walking?z.gone*4.4:Math.PI,f.seed,z.walking?1.3:0,T?1:H?-5:0,.92+.16*me(f.seed,31)),n(z.x,z.z);const S=H&&!g?bs(q,v,x):0;S>.01&&(e.add(z.x+.4*Math.cos(z.turn),1.72,z.z-.4*Math.sin(z.turn),S,0,0,0,0),m+=S)}),t+=(Math.min(1,m*.3)-t)*Math.min(1,h*9),{level:g?1:ks(d),light:t,people:c}},rest(){o=void 0}}}const Xo={x:Ie.door,z:Ze.kerb-2.4,r:8},Le=192,ca=12;function ua(){const o=document.createElement("canvas");o.width=o.height=Le*2;const t=o.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,Le*2,Le*2);const v=ye.from(o,!0);v.source.autoGenerateMipmaps=!0,v.source.style.mipmapFilter="linear";const g=xo.map(()=>{}),y=xo.map(()=>-1),r=xo.map(()=>!1);let l=!1;const h=()=>{for(const u of g)u==null||u.pause()},s=()=>{document.hidden&&h()};return document.addEventListener("visibilitychange",s),{texture:v,ready:r,play(u){l=!0;let a=!1;xo.forEach((e,i)=>{const d=u.some(m=>m.clip===i&&m.level>0);let n=g[i];if(!d){n&&!n.paused&&n.pause();return}n||(n=g[i]=document.createElement("video"),n.muted=n.loop=n.playsInline=!0,n.preload="auto",n.src="./assets/signs/"+e+".mp4"),n.paused&&!document.hidden&&n.play().catch(()=>{});const c=Math.floor(n.currentTime*ca);n.readyState<2||c===y[i]||(y[i]=c,t.drawImage(n,i%2*Le,Math.floor(i/2)*Le,Le,Le),r[i]=a=!0)}),a&&v.source.update()},rest(){l&&(l=!1,h())},dispose(){document.removeEventListener("visibilitychange",s);for(const u of g)u&&(u.pause(),u.removeAttribute("src"),u.load());v.destroy(!0)}}}const Ue={x:-78,z:-122,size:176,tall:64},Oe=5,ne=`#version 300 es
precision highp float;
uniform mat4 uCamera;
uniform vec3 uEye;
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
`,to=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${Ue.x}., ${Ue.z}.)) / ${Ue.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${Oe}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${Oe}.; }
float heightAt(vec2 p, float lod) { return textureLod(uHeights, onMap(p), lod).r * ${Ue.tall}.; }
/** Light that has gathered at a point, from the lamps, signs, stalls and traffic around it. */
vec3 gathered(vec3 p, vec3 n) {
  float under = smoothstep(2.3, 3.2, p.y) * max(0., n.y);
  vec3 low = lowLight(p.xz + n.xz * 1.3, 0.) * exp(-max(0., p.y - 1.) / 4.6) * (1. - .8 * under);
  low += lowLight(p.xz + n.xz * 4., 4.) * exp(-p.y / 17.) * .42 * (1. - .5 * n.y);
  vec3 high = highLight(p.xz + n.xz * 1.6, 0.); high = mix(vec3(dot(high, vec3(.3, .55, .15))), high, .72) * smoothstep(3., 10., p.y) * smoothstep(36., 18., p.y);
  return low + high;
}
/** Haze close to the ground, glowing with whatever is lit inside it. */
vec3 throughAir(vec3 colour, vec3 p) {
  vec3 way = uEye - p; float far = length(way);
  float inside = clamp((34. - p.y) / max(1., way.y), 0., 1.) * far, thick = 1. - exp(-inside * uHaze.a);
  vec3 glow = vec3(0.), up = way / max(1., way.y);
  for (int i = 0; i < 4; i++) {
    float y = 1.5 + float(i) * 4.5; if (y < p.y) continue; vec3 q = p + up * (y - p.y);
    glow += lowLight(q.xz, 3.4) * exp(-y / 6.) * .5 + highLight(q.xz, 3.) * .22 * smoothstep(2., 9., y);
  }
  colour += glow * (.028 + uHaze.a * 7.);
  float beyond = smoothstep(105., 210., far);
  return mix(mix(colour, uHaze.rgb + glow * .09, thick), uHaze.rgb, beyond * .8);
}
float sunlight(vec3 p, vec3 n) {
  float face = dot(n, uSun); if (face <= 0. || uSunColour.r < .05) return 0.;
  float clear = 1.; vec3 q = p + n * .35;
  for (int i = 1; i < 14; i++) {
    float s = float(i) * float(i) * .42; vec3 r = q + uSun * s; if (r.y > ${Ue.tall}.) break;
    clear = min(clear, clamp((r.y - heightAt(r.xz, 0.)) / (.18 + s * .05) + .5, 0., 1.));
  }
  return face * clear;
}
`,es=`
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
`,fa=`${ne}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,da=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,ha=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,pa=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
uniform vec4 uFinish;
uniform float uTime;
uniform float uNight;
uniform float uRough;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 tone(vec3 c) { c *= uFinish.w; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
vec3 at(vec2 p) { return tone(textureLod(uScene, vUV + p * uPixel, 0.).rgb); }
float luma(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}
void main() {
  vec3 m = at(vec2(0.)), a = at(vec2(-1., -1.)), b = at(vec2(1., -1.)), c = at(vec2(-1., 1.)), d = at(vec2(1., 1.));
  float lm = luma(m), la = luma(a), lb = luma(b), lc = luma(c), ld = luma(d), low = min(lm, min(min(la, lb), min(lc, ld))), high = max(lm, max(max(la, lb), max(lc, ld)));
  vec2 way = vec2(-((la + lb) - (lc + ld)), (la + lc) - (lb + ld)); float k = 1. / (min(abs(way.x), abs(way.y)) + max((la + lb + lc + ld) * .03, .008)); way = clamp(way * k, -6., 6.);
  vec3 near = .5 * (at(way * -.1667) + at(way * .1667)), more = near * .5 + .25 * (at(way * -.5) + at(way * .5)); float lf = luma(more);
  vec3 colour = high - low < .04 ? m : lf < low || lf > high ? near : more;
  vec3 glow = wide(2.) * .16 + wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16; glow = max(vec3(0.), glow - .06);
  glow *= uFinish.x; vec3 shine = 1. - exp(-glow * .62); colour = 1. - (1. - colour) * (1. - shine);
  // Night leans to blue in its shadows and to amber where it is lit, like the room above.
  float l = luma(colour); colour += mix(vec3(-.006, .000, .016), vec3(.012, .004, -.012), smoothstep(.05, .7, l)) * uNight; colour = mix(vec3(l), colour, 1.06);
  // Sodium and sickly green, in the lower half of the tones only: the neon above stays clean.
  colour = mix(colour, colour * vec3(1.05, .97, .74) + vec3(.004, .010, .0) , uRough * (1. - smoothstep(.25, .75, l)) * .8); colour = mix(colour, colour * colour * (3. - 2. * colour), uRough * .22);
  vec2 q = vUV - .5; colour *= 1. - uFinish.y * smoothstep(.16, .62, dot(q, q) * 1.5);
  colour += (hash(gl_FragCoord.xy + fract(uTime) * 311.) - .5) * uFinish.z * (1. - .6 * l);
  finalColor = vec4(clamp(colour, 0., 1.), 1.);
}`,va=`${ne}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,ma=`${ne}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,xa=`${ne}${to}${es}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
flat in vec4 vLook;
flat in vec4 vOwn;
out vec4 finalColor;
uniform sampler2D uReflect;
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
  float avenue = step(a.x, ${Ve}.), side = step(a.y, ${eo}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${Ve}. - a.x : ${eo}. - a.y) : min(a.x - ${Ve}., a.y - ${eo}.);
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
  vec3 mirror = textureLod(uReflect, at + wave, .3).rgb, drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011) + bumps, 2.2).rgb, vec3(6.)) * (4. - abs(k)); } drawn /= 16.;
  float edgeOn = facing(way.y, 3.), shine = .13 + 1.1 * edgeOn;
  colour = mix(colour, colour * .45, pool) + mirror * pool * (shine * 2.3) + drawn * sheen * (1. - pool) * shine * (.75 + .5 * grit) * 2.7;
  // Petrol on water splits what it mirrors into colours.
  float thick = noise(q * 1.4 + 3.) * 2. + noise(q * 4.3 - uTime * .05); vec3 rainbow = .5 + .5 * cos(6.28 * (thick + vec3(0., .33, .67))); colour += rainbow * drawn * oil * uGrit * .32 * (1. - snow);
  finalColor = vec4(min(throughAir(colour, p), vec3(24.)), 1.);
}`,ga=`${ne}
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
}`,wa=`${ne}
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
}`,ya=`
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
`,ba=`${ne}${to}${es}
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
${ya}
/** Whether a room is lit. A few people come home or go to bed while you watch, and their lamp takes a moment to change. */
float lately(float who, float share) {
  float at = uTime / (150. + 160. * hash(who * 83.)) + who * 9., n = floor(at), change = .75;
  float before = step(change, hash(who * 61. + n - 1.)) * .5, after = step(change, hash(who * 61. + n)) * .5;
  return mix(step(fract(who + before), share), step(fract(who + after), share), smoothstep(0., .004, fract(at)));
}
void main() {
  float kind = floor(vLook.x + .5), seed = vLook.y, extra = vLook.w;
  vec3 n = normalize(vNormal), p = vPlace, way = normalize(uEye - vec3(p.x, p.y * 1., p.z));
  if (uMirror < 0.) { if (p.y < .02) discard; way = normalize(vec3(uEye.x, -uEye.y, uEye.z) - p); }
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
    if (at.y < 9.) { vec4 tag = graffiti(at * .8, hash(id)); paint = mix(paint, tag.rgb, tag.a * smoothstep(.2, 1.1, uGrit) * smoothstep(8., 5., at.y) * .7); }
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
      int which = seed < 1. ? 0 : seed < 4. ? 1 : 2; float level = uFilm[which], clip = uFilmClip[which]; vec2 v = vec2(u.x, vec4(.36, .42, .37, .56)[int(clip)] + (u.y - .5) * .44);
      if (level > 0. && abs(u.y - .5) < level * .5) {
        vec3 film = texture(uReel, (vec2(mod(clip, 2.), floor(clip / 2.)) + clamp(v, .01, .99)) / 2.).rgb;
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
  finalColor = vec4(min(throughAir(colour, p), vec3(24.)), 1.);
}`,lt=(o,t)=>`${ne}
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
  p.y *= uMirror;
  gl_Position = uCamera * vec4(p, 1.);
  gl_Position.y = -gl_Position.y;
}`,Bt=lt("",`
  float loose = aLook.z * uWind;
  p.xz += vec2(.9, .45) * loose * (.05 * sin(uTime * 2.1 + p.x * .7 + p.z * .9) + .03 * sin(uTime * 5.3 + p.x * 2.1 + p.y * 3.));
  p.y += loose * .02 * sin(uTime * 3.7 + p.x * 1.9);
  // Rubbish piles up, and fires are lit, only as far as the street has been let go.
  if ((aLook.w > 23.5 && aLook.w < 24.5 && aLook.y > uGrit * 1.1) || (aLook.w > 26.5 && aLook.w < 27.5 && aLook.x != 2. && uGala < .02) || (aLook.x > 5.5 && aLook.x < 6.5 && aLook.w > 8.5 && aLook.w < 9.5 && uGrit < .12)) p = vec3(0., -9., 0.);`),ka=lt(`in vec4 iPlace;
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
  vOwn.x = 1.; vLook.z = 0.; if (role < 6.5) vLook.w = 0.;`),za=lt(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, y, z, turn. iHabit: seed, brake, what it is, how brightly its lamps burn.
  turnBy(p, iPlace.w); turnBy(n, iPlace.w); p += iPlace.xyz;
  float h = hash(iHabit.x), what = iHabit.z;
  if (aLook.w > .5 && aLook.w < 1.5) vColour.rgb = what > .5 && what < 1.5 ? (h < .5 ? vec3(.62, .34, .02) : h < .75 ? vec3(.02, .13, .06) : vec3(.012, .013, .017)) : what > 1.5 && what < 2.5 ? (h < .5 ? vec3(.40, .04, .03) : vec3(.06, .16, .22))
    : h < .36 ? vec3(.62, .63, .64) : h < .56 ? vec3(.015, .016, .02) : h < .72 ? vec3(.24, .25, .27) : h < .82 ? vec3(.03, .06, .16) : h < .91 ? vec3(.30, .02, .02) : vec3(.16, .13, .09);
  if (aLook.w > 21.5 && aLook.w < 22.5 && what != 1.) p = iPlace.xyz;
  if (aLook.w > 24.5 && what != 3.) p = iPlace.xyz;
  vOwn = vec4(2., iHabit.yzw);`),Ma=`${ne}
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
}`,qa=`${ne}${to}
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
}`,Pa=`${ne}${to}
in vec2 aPosition;
in vec4 iPlace;
uniform vec3 uAhead;
out vec2 vUV;
out vec4 vTint;
void main() {
  float snow = step(uRain, .001), box = iPlace.w < .5 ? 26. : 64.; vec3 wind = vec3(.9, 0., .45) * uWind;
  vec3 fall = mix(vec3(wind.x * 3.6, -15. - 4. * iPlace.w, wind.z * 3.6), vec3(wind.x * 1.6, -1.5 - .8 * iPlace.x, wind.z * 1.6), snow);
  vec3 middle = uEye + uAhead * box * .52, p = iPlace.xyz * box + fall * uTime; p.xz += snow * vec2(sin(uTime * .9 + iPlace.x * 40.), cos(uTime * .7 + iPlace.z * 40.)) * .5;
  p = mod(p - middle + box * .5, box) - box * .5 + middle;
  vec3 back = normalize(uEye - p); float far = distance(uEye, p);
  vec3 side, up; float wide, tall;
  if (snow > .5) { side = normalize(cross(vec3(0., 1., 0.), back)); up = cross(back, side); wide = .02 + .026 * iPlace.y + far * .0006; tall = wide; }
  else { up = normalize(fall); side = normalize(cross(up, back)); wide = .0035 + far * .00042; tall = .30 + .16 * iPlace.y; }
  p += side * aPosition.x * wide + up * aPosition.y * tall; vUV = aPosition;
  vec3 light = uSkyColour * .9 + lowLight(p.xz, 2.) * exp(-max(0., p.y) / 13.) * .8 + highLight(p.xz, 2.) * .5 * exp(-max(0., p.y - 24.) / 16.) + uFlash * 2.;
  float near = smoothstep(1.2, 5., far); vTint = vec4(light * mix(1.3, 2.4, snow) + mix(.018, .04, snow), near * mix(.34, .85, snow));
  gl_Position = p.y < .1 ? vec4(2., 2., 2., 1.) : uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,Sa=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,Ca=`${ne}${to}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vUV;
out vec3 vTint;
void main() {
  float a = iPlace.w * 6.28, gust = .25 + uWind * 1.6, run = uTime * gust * (.5 + iPlace.y); vec2 lane = iPlace.z < .5 ? vec2(1., 0.) : vec2(0., 1.);
  vec2 q = vec2(iPlace.x * 130. - 60., (hash(iPlace.y * 91.) < .5 ? -1. : 1.) * (7. + 4.5 * iPlace.w)); q.x = mod(q.x + run + 60., 130.) - 60.; q.y += .5 * sin(run * .9 + a);
  if (iPlace.z > .5) q = vec2(q.y * 1.35, q.x - 42.);
  float hop = max(0., sin(run * 1.3 + a * 3.)), size = .13 + .16 * iPlace.y; vec3 p = vec3(q.x, .04 + hop * hop * (.3 + .9 * uWind), q.y);
  float spin = run * 2.1 + a, c = cos(spin), s = sin(spin), f = hop * sin(run * 5. + a); vec2 o = mat2(c, s, -s, c) * aPosition * size; p += vec3(o.x, o.y * f, o.y * (1. - .5 * abs(f)));
  vUV = aPosition; vTint = mix(vec3(.55, .52, .44), vec3(.30, .20, .10), step(.6, iPlace.w)) * (lowLight(p.xz, 0.) + uSkyColour + uSunColour * .5);
  gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,La=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,Ta=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],Ua=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],Va=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],te=(o,t=1)=>"rgb("+[16,8,0].map(v=>Math.min(255,Math.round((o>>v&255)*t))).join()+")",yo='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function Aa(o,t,v,g,y){const r='"Times New Roman",Times,"Liberation Serif",serif',l=B.wide,h=(s,u,a,e)=>{o.font=`700 ${a}px ${r}`,[...s].forEach((i,d)=>o.fillText(i,v+y/2+(d-(s.length-1)/2)*e/(s.length-1),g+u))};if(o.save(),o.beginPath(),o.rect(v,g,y,l),o.clip(),t){o.fillStyle="#000",o.fillRect(v,g,y,l),o.fillStyle="#ffe9cc",o.shadowColor="#ff5a28",o.shadowBlur=24;for(let s=0;s<2;s++)h("CIRQUE",38,58,290),h("NOCTURNE",126,112,650)}else{const s=o.createLinearGradient(0,g,0,g+l);s.addColorStop(0,"#e8cf9c"),s.addColorStop(.5,"#fff0cf"),s.addColorStop(1,"#dcbf88"),o.fillStyle=s,o.fillRect(v,g,y,l),o.fillStyle="#3a0d12",h("TONIGHT AT NINE",58,62,640),o.fillStyle="#a01226",o.font=`900 50px ${yo}`,o.fillText("今宵　夜のサーカス",v+y/2,g+138,y*.84)}o.restore()}function Ea(){var u;const o=B.w,t=B.h,v=o/oo,g=B.tall,y=document.createElement("canvas");y.width=o,y.height=t;const r=y.getContext("2d");r.textAlign="center",r.textBaseline="middle",r.fillStyle="#08080c",r.fillRect(0,0,o,t);const l=(a,e,i=!1)=>{r.save(),r.lineJoin="round",r.shadowColor=te(a),r.shadowBlur=26,r.strokeStyle=r.fillStyle=te(a),r.lineWidth=7,e(),i&&r.fill(),r.stroke(),r.shadowBlur=0,r.strokeStyle="rgba(255,255,255,.72)",r.lineWidth=2,r.stroke(),r.restore()},h=(a,e,i,d,n,c)=>{r.save(),r.font=`900 ${d}px ${yo}`,r.fillStyle=n,c&&(r.shadowColor=c,r.shadowBlur=30,r.fillText(a,e,i)),r.fillText(a,e,i),r.restore()};for(let a=0;a<oo;a++){const e=tt[a%12],i=a*v,d=[...Ta[a]],n=a%3===0,c=Math.min(g*.84/d.length,v*.98),m=Math.min(c*.9,v*.72),x=g/2-c*(d.length-1)/2;if(r.save(),r.beginPath(),r.rect(i,0,v,g),r.clip(),n){const w=r.createLinearGradient(0,0,0,g);w.addColorStop(0,te(e,.7)),w.addColorStop(.5,te(e,.8)),w.addColorStop(1,te(e,.55)),r.fillStyle=w,r.fillRect(i+8,8,v-16,g-16),r.strokeStyle="rgba(255,255,255,.8)",r.lineWidth=6,r.strokeRect(i+16,16,v-32,g-32)}else r.fillStyle=te(e,.07),r.fillRect(i,0,v,g),l(e,()=>{r.beginPath(),r.roundRect(i+16,16,v-32,g-32,26)}),a%3===2&&l(tt[(a+5)%12],()=>{r.beginPath(),r.roundRect(i+30,30,v-60,g-60,18)});d.forEach((w,f)=>h(w,i+v/2,x+f*c+m*.04,m,n?"#fffaf0":te(e,1.35),n?void 0:te(e))),r.restore()}for(let a=0;a<Is;a++){if(a>15){Aa(r,a===16,a%3*o/3,g+Math.floor(a/3)*B.wide,o/3);continue}const e=((u=ot[a])==null?void 0:u.light)||6974064,i=o/3,d=B.wide,n=a%3*i,c=g+Math.floor(a/3)*d,m=Va[a],x=Ua[a];r.save(),r.beginPath(),r.rect(n,c,i,d),r.clip();let w=te(e,1.35),f=te(e);if(m==="box"){const q=r.createLinearGradient(n,c,n+i,c);q.addColorStop(0,"#8d958a"),q.addColorStop(.5,"#aab0a2"),q.addColorStop(1,"#7d877a"),r.fillStyle=q,r.fillRect(n+5,c+5,i-10,d-10),r.fillStyle=te(e,.7),r.fillRect(n+5,c+d-40,i-10,26),w=["#7a1414","#0c6a3c","#123a7a"][a%3],f=void 0}else if(m==="paint"||m==="dead")r.fillStyle=m==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][a%3],r.fillRect(n+5,c+5,i-10,d-10),r.strokeStyle=m==="dead"?"#5a574f":"#b98a3a",r.lineWidth=6,r.strokeRect(n+16,c+16,i-32,d-32),w=m==="dead"?"#8a867a":"#ffd98a",f=void 0;else if(r.fillStyle=te(e,.06),r.fillRect(n,c,i,d),l(e,()=>{r.beginPath(),r.roundRect(n+18,c+18,i-36,d-36,m==="tube"?60:8)}),m==="bulbs")for(let q=0;q<34;q++){r.fillStyle=q%2?"#fff3b0":te(e,1.3);for(const z of[32,d-32])r.beginPath(),r.arc(n+34+q*(i-68)/33,c+z,6,0,7),r.fill()}r.save(),r.translate(n+i/2,c+d*(m==="box"?.44:.52)),r.scale(Math.min(1,i*.86/(x.length*d*.5)),1),h(x,0,0,d*.56,w,f),r.restore(),r.globalCompositeOperation="multiply";for(let q=0;q<(m==="dead"?26:9);q++){const z=(q*7919+a*104729)%1e3/1e3,T=(q*3571+a*7307)%1e3/1e3,H=r.createLinearGradient(0,c,0,c+d*(.3+T*.7));H.addColorStop(0,`rgba(70,45,30,${.35+.4*T})`),H.addColorStop(1,"rgba(120,90,70,0)"),r.fillStyle=H,r.fillRect(n+z*i,c,5+T*20,d)}r.restore()}r.save(),r.font=`900 84px ${yo}`,r.textAlign="left",r.fillStyle="#fff";{const a="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";r.translate(0,B.ticker+50),r.scale(o/r.measureText(a).width,1),r.fillText(a,0,0)}r.restore();const s=ye.from(y);return s.source.autoGenerateMipmaps=!0,s.source.style.mipmapFilter="linear",s.source.maxAnisotropy=8,s.source.update(),s}function Ha(){const o=document.createElement("canvas");o.width=1024,o.height=1536;const t=o.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";const v=(r,l,h,s,u,a=6,e=!1,i=yo)=>{t.save(),t.font=`${e?800:700} ${s}px ${i}`;const d=Math.min(1,u/t.measureText(r).width);t.translate(l,h),t.scale(d,1),t.shadowColor="#fff",t.shadowBlur=22,t.strokeStyle=t.fillStyle="rgba(255,255,255,.95)",t.lineWidth=a,e?t.fillText(r,0,0):(t.globalAlpha=.16,t.fillText(r,0,0),t.globalAlpha=1,t.strokeText(r,0,0)),t.restore()},g='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';v("I T O",512,118,200,880,9,!1,g),v("夜は、あなたのもの",512,250,62,900,2,!0),v("N A R U",512,418,190,900,9,!1,g),v("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((r,l)=>{const h=l*256+128,s=[...r],u=690/s.length;t.save(),t.shadowColor="#fff",t.shadowBlur=14,t.strokeStyle="rgba(255,255,255,.8)",t.lineWidth=4,t.strokeRect(h-104,816,208,704),t.lineWidth=1.5,t.strokeRect(h-92,828,184,680),t.restore(),s.forEach((a,e)=>v(a,h,824+u*(e+.5),Math.min(u*.92,158),170,5))});const y=ye.from(o);return y.source.autoGenerateMipmaps=!0,y.source.style.mipmapFilter="linear",y.source.maxAnisotropy=8,y.source.update(),y}const Xe=[-27,74,49],jt=[1.5,0,-5],Fa=41,Zo=420,Kt=11,et=2600,wo=64;function Ga(o,t,v,g,y,r){const l=Ns(27),h=Js(l),s=!!o.gl.getExtension("EXT_color_buffer_float"),u=zs(l,Zo,h.counters),a=Ms(l),e=Ea(),i=ia();t.source.autoGenerateMipmaps=!0,t.source.style.mipmapFilter="linear",t.source.maxAnisotropy=8,t.source.update();for(const{source:M}of[v])M.autoGenerateMipmaps=!0,M.style.mipmapFilter="linear",M.update();const d=M=>jo.create({width:M,height:M,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),n={low:d(512),high:d(256),heights:d(512)},c=M=>{const F=new we,O=new we,$=M/Ue.size;return O.scale.set($),O.position.set(78*$,122*$),F.addChild(O),{outer:F,inner:O}},m=c(512),x=c(256),w=(M,F,O=16777215)=>{const $=new Ht(F);return $.anchor.set(.5),$.blendMode="add",$.tint=ra(O),M.addChild($),$},f=h.lights.map(M=>{const F=w(M.high?x.inner:m.inner,i.round,M.colour);return F.position.set(M.x,M.z),F.width=F.height=M.r*2,{s:F,light:M}}),q=Os(Xe),z=q.spills.map(M=>{const F=w(M.high?x.inner:m.inner,i.round,M.colour);return F.position.set(M.x,M.z),F.width=F.height=M.r*2,{s:F,spill:M}}),T=w(m.inner,i.round,15134463),H=w(m.inner,i.round,14543103),E=[16718370,2775807].map(M=>w(m.inner,i.round,M));H.position.set(Xo.x,Xo.z),H.width=H.height=Xo.r*2;const S=Array.from({length:wo},()=>{const M=w(m.inner,i.beam,16773334);return M.anchor.set(0,.5),M}),U=Array.from({length:wo},()=>w(m.inner,i.round,16719888)),P=Array.from({length:6},()=>[w(x.inner,i.round,16769716),w(m.inner,i.round,16769716)]),p=c(512);function k(){o.render({container:p.outer,target:n.heights,clearColor:[0,0,0,1]}),n.heights.source.updateMipmaps()}{const{inner:M}=p;for(const{x0:F,x1:O,z0:$,z1:qe,h:de}of h.blocks){const K=new Ht(ye.WHITE);K.position.set(F,$),K.width=O-F,K.height=qe-$;const ae=Math.round(de/Ue.tall*255);K.tint=ae<<16|ae<<8|ae,M.addChild(K)}k()}const A=new Ft({uCamera:qs(),uEye:pe(Xe),uSun:pe(),uSunColour:pe(),uSkyColour:pe(),uHaze:Bo(),uSignals:Bo(),uSize:Nt(),uAhead:pe(),uTime:D(),uNight:D(1),uWet:D(),uSnow:D(),uRain:D(),uWind:D(),uFlash:D(),uOpen:D(1),uNeon:D(1),uOffice:D(),uHomes:D(),uMirror:D(1),uPuddles:D(1),uFilms:D(1),uFairy:D(),uGrit:D(.75),uHolo:D(1),uNocturne:D(1),uGala:D(),uSpotFrom:pe([0,30,0]),uSpotTo:pe(),uSpot:D(),uFilm:pe(),uFilmClip:pe()}),L=A.uniforms,N={uLow:n.low.source,uHigh:n.high.source,uHeights:n.heights.source,scene:A},R=jo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),_=jo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),j=new Rt({colorTextures:[R.source],depth:!0}),J=new Rt({colorTextures:[_.source],depth:!0}),se=[],{solid:$e,flipped:os,twoSided:ts,thin:We}=na(),ce=(M,F,O)=>{const $=new Gt({geometry:M,shader:F,state:O});return $.boundsArea={x:0,y:0,width:1,height:1},se.push(M,F),$},Ae=ua(),bo=M=>ve.from({gl:{vertex:M,fragment:ba},resources:{...N,uSigns:e.source,uPosters:t.source,uReel:Ae.texture.source}}),ss=bo(za),as=ce(Jo(h),bo(Bt),$e),xe=Ce(Zo+h.guests.length+h.lurkers.length+Qo+Fs.length),ct=ce(_t(Zs(),xe),bo(ka),$e),ge=[...ea(),ta(),oa()].map(M=>{const F=Ce(wo);return{list:F,mesh:ce(_t(M,F),ss,$e)}}),rs=ce(Jo(Qs()),ve.from({gl:{vertex:Bt,fragment:xa},resources:{...N,uReflect:R.source}}),$e),ke=Ce(Zo+h.lurkers.length+wo+Qo),ut=ce(Qe(ke),ve.from({gl:{vertex:fa,fragment:da},resources:{scene:A}}),We),ko=Ce(h.vents.length*Kt),zo=ce(Qe(ko),ve.from({gl:{vertex:Ma,fragment:qa},resources:N}),We);[...h.vents].sort((M,F)=>M.z-F.z).forEach((M,F)=>{for(let O=0;O<Kt;O++)ko.add(M.x,M.y,M.z,M.size,F*17+O*1.37,M.rise,M.warm,M.rough?2:+M.market)}),ko.send(zo);const Mo=Ce(et),so=ce(Qe(Mo,!1),ve.from({gl:{vertex:Pa,fragment:Sa},resources:N}),We);for(let M=0;M<et;M++)Mo.add(l(),l(),l(),M%5<2?0:1,0,0,0,0);Mo.send(so);const qo=Ce(90),ao=ce(Qe(qo,!1),ve.from({gl:{vertex:Ca,fragment:La},resources:N}),ts);for(let M=0;M<90;M++)qo.add(l(),l(),l(),l(),0,0,0,0);qo.send(ao);const Po=Ce(Qo),ft=ce(Qe(Po,!1),ve.from({gl:{vertex:va,fragment:ma},resources:{scene:A}}),We),dt=la(),ht=Ha(),So=ve.from({gl:{vertex:ga,fragment:wa},resources:{scene:A,uFaces:t.source,uHands:v.source,uChef:ye.EMPTY.source,uWords:ht.source,uDancer:ye.EMPTY.source}}),pt=ce(Jo(q),So,We),ro=new we;ro.addChild(pt);let vt=!1;const mt=Jt(async()=>{const{source:M}=await Qt("projections/lucky-kumo.webp");vt||(M.autoGenerateMipmaps=!0,M.style.mipmapFilter="linear",M.update(),So.resources.uChef=M,r())},M=>console.warn("Lucky Kumo is away from his drum",M));mt.want();let xt=!1;const Co=Xs(({source:M})=>{So.resources.uDancer=M,xt=!0,r()}),Lo=[as,ct,...ge.map(M=>M.mesh)],To=new we,io=new we,is=new we;io.addChild(...Lo),To.addChild(rs,ao,ut);const Uo=new we;Uo.addChild(zo,so,ft);const Vo=new Ft({uPixel:Nt(),uFinish:Bo([1,1,1,1]),uTime:D(),uNight:D(1),uRough:D()}),Ao=new we,gt=new Gt({geometry:new Ps({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),shader:ve.from({gl:{vertex:ha,fragment:pa},resources:{uScene:_.source,finish:Vo}})});Ao.addChild(gt);const{guests:ns,lurkers:wt}=h;let I=0,no,ze=0,De=!1,yt=-100,bt=-1,kt=0,Eo=!1;const _e=[0,0,0],ls=Array.from({length:3},(M,F)=>({seed:F*53+5,y:21+F*4,x:[-3.5,3.5,-5,4.6][F],way:F%2?1:-1,pace:13+F*2.3})),zt=(M,F,O)=>{I+=M;const $=Ot(I);a.step(M,$,F),u.step(M,$,O)};for(const M of u.people)M.shown=me(M.seed,7)<.9;for(let M=0;M<530;M++)zt(.1,.8,.9);function Me(M,F,O,$=!0){o.render({container:F,target:M,clear:$,clearColor:[...O,1]})}return{draw(M){var At;const{t:F,still:O,hour:$,day:qe,sunset:de,rain:K,snow:ae,storm:Ee,sea:Mt,mains:Pe,flash:cs,wants:Y,state:ue}=M,Z=1-qe-de*.55,Be=Ss($),He=O||no===void 0?0:Math.max(0,Math.min(.1,F-no));no=F;const qt=Hs($)*(1-.22*K-.3*Ee)*.85+.15+($>7&&$<18?.4:0),us=Math.min(1.2,Be.traffic*ue.trafficLevel),Ho=Es($);for(let b=He;b>0;b-=.034)zt(Math.min(.034,b),us,qt);const lo=Ot(I),fs=Y("unifiedWind")?Cs(F,Ee,K,ae):.3+Ee*.7,{width:Fo,height:co}=o,Pt=ue.lowPower?1:co<1200?1.25:1,Fe=Math.round(Fo*Pt),Ne=Math.round(co*Pt);(_.width!==Fe||_.height!==Ne)&&(J.resize(Fe,Ne,1),j.resize(Math.round(Fe/2),Math.round(Ne/2),1)),mt.want();const[uo,No]=M.way,St=[Xe[0]+uo*2.2,Xe[1]-No*.8,Xe[2]+uo*.8];L.uAhead.set(aa(L.uCamera,St,[jt[0]+uo*13-No*5,0,jt[2]+uo*7+No*11],Fa,Fo/co)),L.uEye.set(St),L.uTime=I%7200,L.uNight=Z*(.15+.85*Pe),L.uWet=Math.max(Y("puddles")?M.wet:M.wet*.5,K*.8),L.uPuddles=+Y("puddles"),L.uRain=K,L.uSnow=ae,L.uWind=fs,L.uFlash=cs*+Y("lightning"),L.uOpen=Ho?1:0,L.uNeon=ue.neonLevel*(.35+.65*Be.neon)*1.15*(.03+.97*Pe),L.uOffice=Be.office*.8*Pe,L.uHomes=Be.homes*.72*Pe,L.uFilms=+(Y("films")&&!O),L.uFairy=+M.festive;const fe=L.uGrit=ue.grit,fo=M.ads&&Y("holoAds")?ue.neonLevel*(.22+.78*Z)*Pe:0;L.uHolo=fo;const Ro=+Y("nocturne")*(1+.9*(1-Z))/(.22+.78*Z);Co.update(fo*Ro>.01,!O&&!ue.lowPower),L.uNocturne=xt?Ro:0,L.uSignals.set([lo.avenue,lo.side,lo.walk,lo.left]);const ho=Math.max(K*.85,ae*.7,Ee),Ct=1-ho,Go=(b,V,G)=>[0,1,2].map(W=>b[W]*(1-qe-de)+V[W]*qe+G[W]*de),Oo=Go([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(b=>b*(1-.35*ho)*(1+.25*ae));L.uSkyColour.set(Oo),L.uSun.set(st(de>qe?[-.72,.34,.52]:[-.52,.78,.36])),L.uSunColour.set(Go([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(b=>b*Ct*Ct));const ds=Y("haze")?ue.fogLevel:0;L.uHaze.set([...Go([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((b,V)=>b*(1+.3*ho)+[.03,.034,.052][V]*Mt*Z),(.0014-6e-4*qe+.0026*K+.002*Ee+.0045*ae+8e-4*de)*ds+.024*Mt]);const Io=M.ads&&Y("films")&&!O&&!ue.lowPower&&Pe>.5,je=Ls(I).map(b=>({...b,level:Io?b.level:0}));Io?Ae.play(je):Ae.rest(),je.forEach((b,V)=>{const G=Ae.ready[b.clip]?b.level:0;_e[V]=Io?_e[V]+Math.max(-He/.9,Math.min(He/.9,G-_e[V])):0}),L.uFilm.set(_e),L.uFilmClip.set([je[0].clip,je[1].clip,je[2].clip]),kt=_e.filter(b=>b>0).length;const hs=L.uNeon,Lt=(.12+.88*Z)*(.04+.96*Pe);for(const{s:b,light:V}of f){if(V.rough){b.alpha=fe>.12?V.power/Oe*(1+.3*Math.sin(I*11+V.x)+.2*Math.sin(I*17.3+V.z))*(.3+.7*Z):0;continue}if(V.pole){const G=.3*fe,W=V.seed<G+.12*fe;b.alpha=V.seed<G?0:Math.min(1,V.power*1.35/Oe*Lt)*(1-.22*fe)*(W?.4+.5*+(Math.sin(I*29+V.seed*80)>-.2):1);continue}if(V.seed!==void 0&&!V.market&&V.seed*7.31%1<.17*fe&&V.seed!==.5&&V.seed!==.3){b.alpha=0;continue}{const G=V.seed&&V.seed>.86&&!V.market?.75+.25*Math.sin(I*23+V.seed*90):1;b.alpha=Math.min(1,V.power*1.35/Oe*Lt*G*(V.market?+Ho*(.94+.06*Math.sin(I*5+V.seed*60)):V.seed!==void 0?hs:1))}}for(const{s:b,spill:V}of z)b.alpha=Math.min(1,V.power/Oe*fo*(V.theatre?Ro:1)*(.92+.08*Math.sin(I*7+V.seed*60))*(V.seed>.88?.3+.5*+(Math.sin(I*3.1+V.seed*9)>.1):1));xe.clear(),ke.clear(),ge.forEach(b=>b.list.clear());let po=0;const ps=Y("traffic"),re=Math.max(Z,.5*de,.45*ho)*1,Tt=(b,V,G,W,Q,Se=1)=>{const ie=S[po],he=U[po];if(!ie||!he)return;po++;const Do=Math.cos(G),_o=-Math.sin(G);ie.visible=he.visible=re>.02,ie.position.set(b+Do*W/2,V+_o*W/2),ie.rotation=Math.atan2(_o,Do),ie.width=17,ie.height=9.5,ie.alpha=.3*re*Se,he.position.set(b-Do*(W/2+.7),V-_o*(W/2+.7)),he.width=he.height=5,he.alpha=(.05+.26*Q)*re*Se};if(ps)for(const b of a.fleet){if(b.away>0)continue;const{x:V,z:G,turn:W}=Ts(b),Q=Us[b.kind],Se=b.kind===0&&me(b.seed,9)<.42?1:b.kind===2?2:0;ge[b.kind].list.add(V,0,G,W,b.seed%997,b.brake,Se,re),ke.add(V,0,G,W,Q.long/2+.35,b.kind===3?.5:1.25,.8,0),Tt(V,G,W,Q.long,b.brake,b.kind===3?.6:1),He&&b.v>6&&Math.abs(G)<4&&I-yt>15&&(yt=I,g(Math.sign(V)||1))}if(Y("cars"))for(const b of ls){const V=((b.seed*37+I*b.pace)%330-90)*-b.way-60;ge[4].list.add(b.x+Math.sin(I*.3+b.seed)*.6,b.y+Math.sin(I*.5+b.seed)*.5,V,b.way>0?Math.PI/2:-Math.PI/2,b.seed,.7,0,Math.max(.4,re))}const vo=Math.floor(I/78),Ut=I-vo*78,$o=Y("cars")&&fe>.2&&(O||Ut<26),Ke=O?9:Ut;if(E.forEach(b=>b.visible=$o),T.visible=$o&&re>.1,L.uSpot=0,$o){const b=vo%2?-1:1,V=b*(62-Ke*5.6),G=-4+3*Math.sin(Ke*.4),W=25+Math.sin(Ke*.7),Q=G+11*Math.sin(Ke*.83),Se=V-b*12+7*Math.sin(Ke*.57+1);ge[4].list.add(G,W,V,b>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,re)),E.forEach((ie,he)=>{ie.position.set(G+(he?5:-5),V),ie.width=ie.height=26,ie.alpha=.28*re*+((I*2.3+he*.5)%1>.5)}),T.position.set(Q,Se),T.width=T.height=10,T.alpha=.62*re,L.uSpotFrom.set([G,W-.3,V]),L.uSpotTo.set([Q,.1,Se]),L.uSpot=re,He&&bt!==vo&&(bt=vo,y(b>0?1:-1))}const Re=Y("trains")&&Be.trains>.03?Vs(I):void 0;P.forEach(([b,V],G)=>{const W=Re?Re.way*(Re.along-G*18.2):999;if(b.visible=V.visible=Math.abs(W)<110&&Z>.05,!Re)return;const Q=Re.way>0?-38.8:-43.2;ge[5].list.add(W,10.6,Q,Re.way>0?0:Math.PI,G,0,5,re),b.position.set(W,Q+3),V.position.set(W,Q+6),b.width=V.width=26,b.height=V.height=16,b.alpha=.16*Z,V.alpha=.06*Z}),ze=0;for(const b of u.people){if(!b.shown||me(b.seed,7)>qt)continue;ze++;const V=K>.15?me(b.seed,21)<.84:ae>.4?me(b.seed,21)<.3:!1,G=.92+.17*me(b.seed,31);xe.add(b.x,b.z,b.turn,b.phase,b.seed%997,b.v,+V,G),ke.add(b.x,0,b.z,b.turn,V?.62:.46,V?.62:.5,.62,0)}const Ye=dt.draw({clock:I,still:O,event:Y("gala")?(At=M.gala)==null?void 0:At.t:void 0,rain:K,burn:re,dt:He},{walkers:xe,patches:ke,cars:ge[6].list,flashes:Po,headlamps:Tt});ze+=Ye.people,L.uGala=Ye.level,u.close(Ye.level>0),H.alpha=.4*Ye.light,Po.send(ft);for(let b=po;b<S.length;b++)S[b].visible=U[b].visible=!1;if(Ho&&K<.3)for(const{x:b,y:V,z:G,turn:W,seed:Q}of ns)ze++,xe.add(b,G,W+.12*Math.sin(I*.4+Q),Math.PI,Q,0,0,Math.floor(V)*20+1.4);if(K<.3)for(const{x:b,y:V,z:G,turn:W,seed:Q}of As(I))ze++,xe.add(b,G,W,Math.PI,Q,0,0,V*20+.98);wt.forEach((b,V)=>{(V+.5)/wt.length>fe*.95||K>.5&&V>24||(ze++,xe.add(b.x,b.z,b.turn+.1*Math.sin(I*.23+b.seed),Math.PI,b.seed,0,0,.98),ke.add(b.x,0,b.z,0,.5,.5,.6,0))}),xe.send(ct),ke.send(ut),ge.forEach(b=>b.list.send(b.mesh)),zo.visible=Y("steam");const Vt=Math.max(K,ae)*Math.min(1,ue.fallLevel);so.visible=Vt>.03&&!O,so.geometry.instanceCount=Math.max(1,Math.round(et*Math.min(1,Vt*(ae>K?1:.6+.4*Ee))));for(const[b,V]of[[m,n.low],[x,n.high]])o.render({container:b.outer,target:V,clearColor:[0,0,0,0]}),V.source.updateMipmaps();ao.visible=fe>.1,ao.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*fe))),pt.visible=fo>.01||Ye.level>0;const{uHaze:Wo}=L,mo=[Wo[0],Wo[1],Wo[2]];if(Y("reflections")||L.uWet>.05){L.uMirror=-1,L.uSize.set([Fe/2,Ne/2]),A.update();for(const b of Lo)b.state=os;Me(j,io,Oo),Me(j,ro,Oo,!1),R.source.updateMipmaps(),Eo=!0}else Eo&&(Me(j,is,[0,0,0]),R.source.updateMipmaps(),Eo=!1);L.uMirror=1,L.uSize.set([Fe,Ne]),A.update();for(const b of Lo)b.state=$e;Me(J,io,mo),Me(J,To,mo,!1),Me(J,ro,mo,!1),Me(J,Uo,mo,!1),_.source.updateMipmaps();const Je=Vo.uniforms;Je.uPixel.set([1/Fe,1/Ne]),Je.uFinish.set([ue.glowLevel*1.1,Y("vignette")?.5:0,Y("grain")?.03:0,1+.35*Z-.12*de]),Je.uTime=O?0:I%60,Je.uNight=Z,Je.uRough=Math.min(1,fe*(.35+.65*Z)),Vo.update(),gt.scale.set(Fo,co),o.render({container:Ao,clear:!0}),De=!0},refresh:k,rest(){Ae.rest(),Co.rest(),dt.rest(),no=void 0,De=!1},snapshot:()=>({market:De,marketPeople:De?ze:0,marketFilms:De?kt:0}),dispose(){vt=!0,Ae.dispose(),Co.dispose(),ro.destroy({children:!0}),Uo.destroy({children:!0}),ht.destroy(!0),io.destroy({children:!0}),To.destroy({children:!0}),Ao.destroy({children:!0}),m.outer.destroy({children:!0}),p.outer.destroy({children:!0}),x.outer.destroy({children:!0}),new Set(se).forEach(M=>M.destroy()),j.destroy(),J.destroy(),R.destroy(!0),_.destroy(!0),Object.values(n).forEach(M=>M.destroy(!0)),e.destroy(!0),i.round.destroy(!0),i.beam.destroy(!0)}}}export{Ga as createStreet};
