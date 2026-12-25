import{aZ as zs,a_ as fe,a$ as le,b0 as co,b1 as eo,b2 as bo,b3 as yo,h as Z,b4 as Ms,T as oo,o as qs,b5 as Ss,b6 as Ps,b7 as Cs,b8 as _s,b9 as Ds,ba as $s,bb as Ws,bc as Bs,bd as js,be as cs,ar as ie,bf as Je,bg as ye,bh as Ks,bi as Ys,bj as Js,bk as Qs,bl as Xs,bm as Zs,ak as ea,am as oa,aC as us,i as be,S as St,bn as ta,bo as sa,bp as ds,bq as Fo,br as aa,d as lo,aa as Pt,ac as Ct,b as Le,ao as Tt,bs as ra,bt as ia,ae as Ue,ab as Q,ad as gt,af as na,as as la,a9 as fs,bu as ca,bv as ua,bw as da,bx as fa,by as ha,bz as pa,bA as va,bB as ma,bC as hs,bD as xa,bE as ga,bF as wa,c as ya,g as ba,bG as ka,bH as za}from"./index-B0-wsN4r.js";import{m as Lt,M as N,x as Ts,g as Ma,C as ps,a as qa,B as Sa,c as Pa,j as Ca,r as Ta,b as Ce,D as Io,d as At,e as no,q as Aa,w as Ea,k as Va,l as Ua,E as pe,F as to,G as As,H as ko,n as La,I as Na,s as Ra,o as wt,p as Fa,v as Ga,J as Ha,K as Oa,y as vs,f as Ia,u as _a,N as Go,O as Da,i as $a}from"./shaders-D7J_x9cB.js";const Oe=5527647,Nt=1776674,Ze={x:24.5,y:10.3,z:19.5};function Wa(t){const s=[],y=[],P=[],V=[],c=[],v=[],f=(e,r)=>e+(r-e)*t(),o=e=>e[Math.floor(t()*e.length)],h=Lt();return{m:h,random:t,between:f,pick:o,forget:e=>{const r=[s,y,P,V,c,v],m=r.map(i=>i.length),p=h.mark();e(),h.back(p),r.forEach((i,u)=>{i.length=m[u]})},lights:s,vents:y,blocks:P,guests:V,lurkers:c,counters:v}}const he={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function Ba(t){const s=Lt(),y=[],P=([v,f,o],h,a,e,r,m,p=0)=>{const i=t[0]-v,u=t[2]-o,x=Math.hypot(i,u),g=i/x,l=u/x,U=Math.cos(e),M=Math.sin(e),T=[l,0,-g],I=[-g*M,U,-l*M],q=[g*U,M,l*U],w=(C,z)=>[0,1,2].map(n=>[v,f,o][n]+T[n]*(C-.5)*h+I[n]*z*a+q[n]*p);for(let C=0;C<r;C++)for(let z=0;z<r;z++){const n=C/r,b=(C+1)/r,L=z/r,S=(z+1)/r,F=oe=>m[0]+(m[2]-m[0])*oe,D=oe=>m[1]+(m[3]-m[1])*oe;s.quad(w(n,L),w(b,L),w(b,S),w(n,S),[F(n),D(L),F(b),D(S)])}},V=[0,0,1,1],c=(v,f,o,h,a,e,r,m)=>s.use({kind:he.beam,colour:r,seed:m}).turned([v,f,o],[[h,0],[(h+a)/2,e/2],[a,e]],28);c(38,.1,0,2.2,10,13,16730800,.11),s.use({kind:he.face,colour:16734900,seed:.11,sway:4}),P([39.5,4,2],25.5,22.6,.5,40,V);for(let v=0;v<4;v++)s.use({kind:he.word,colour:5955839,seed:.13,extra:v}),P([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],v*.22);y.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),c(-40,.1,0,1.6,6,9,4915160,.37),s.use({kind:he.hand,colour:8060902,seed:.37,sway:3.5}),P([-40,2.4,0],24,24,.42,32,V);for(let v=0;v<4;v++)s.use({kind:he.word,colour:16765024,seed:.41,extra:v}),P([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],v*.2);y.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),s.use({kind:he.chef,colour:16756832,seed:.29,sway:1.6}),P([Ze.x,Ze.y+2.6,Ze.z],9.4,10.4,.38,24,V),c(Ze.x,Ze.y+2.55,Ze.z,1.6,3.4,5,16752704,.29);{const{x:v,y:f,z:o}=zs,h=16730764;s.use({kind:he.beam,colour:h,seed:.52,extra:1}).turned([v,f+.7,o],[[1.5,0],[3,6],[4.6,12]],28),s.use({kind:he.dancer,colour:h,seed:.52}),P([v,f+2,o],11.45,14.5,.38,1,V),y.push({x:v,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:v,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let a=0;a<4;a++)s.use({kind:he.sky,colour:16770752,seed:a/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([v,f,o,h,a])=>{const e=[5810431,16730736,13623551,10119935][h];for(let r=0;r<5;r++)s.use({kind:he.word,colour:e,seed:a,extra:r}),P([v,f,o],4.2,12.1,.3,1,[h/4,1,(h+1)/4,800/1536],r*.24);y.push({x:v,z:o+2,r:12,colour:e,power:.6,seed:a})});for(const v of[0,.5]){const h=[];for(let e=0;e<=30;e++){const r=e/30,m=4.6-r*8.6,p=1.25*Math.sin(Math.PI*Math.min(1,r*.93+.055)**.62)**.85+.05,i=p*1.08,u=p*.82;h.push(Array.from({length:17},(x,g)=>{const l=g/16*Math.PI*2;return[m,Math.cos(l)*i,Math.sin(l)*u]}))}s.use({kind:he.koi,colour:16740400,seed:v});for(let e=0;e<30;e++)for(let r=0;r<16;r++)s.quad(h[e+1][r],h[e][r],h[e][r+1],h[e+1][r+1],[(e+1)/30,r/16,e/30,(r+1)/16]);s.use({kind:he.fin,colour:16751200,seed:v});const a=(e,r,m,p)=>{for(let i=0;i<6;i++){const u=(x,g,l)=>[x[0]+(g[0]-x[0])*l,x[1]+(g[1]-x[1])*l,x[2]+(g[2]-x[2])*l];s.quad(u(e,r,i/6),u(e,r,(i+1)/6),u(p,m,(i+1)/6),u(p,m,i/6),[0,i/6,1,(i+1)/6])}};a([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),a([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),a([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const e of[-1,1])a([2.4,-.35,e*.75],[1.4,-.4,e*.8],[-.4,-.7,e*3],[1.3,-.6,e*3.1])}y.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let v=0;v<18;v++)for(const f of[-1,1])s.use({kind:he.moth,colour:v%3?16765498:7012330,seed:v/18,extra:f}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return s.use({kind:he.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...s.build(),spills:y}}const zo=12,ja=18,ee={w:2304,h:2048,tall:768,wide:192,ticker:1920},Et=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],Vt=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function Ka({m:t,random:s,between:y,pick:P,lights:V,vents:c}){function v(e,r,m,p,i,u=Math.floor(s()*zo)){const x=p*.25,g=s(),l=Vt[u%12],U=u/zo,M=[U,ee.tall/ee.h,U+1/zo,0],T=3.1;t.use({colour:Nt}).box([e,r,m],i==="z"?[x+.16,p+.16,.3]:[.3,p+.16,x+.16]),t.use({kind:N.sign,glow:T,seed:g}),i==="z"?t.quad([e-x/2,r-p/2,m+.17],[e+x/2,r-p/2,m+.17],[e+x/2,r+p/2,m+.17],[e-x/2,r+p/2,m+.17],M):t.quad([e-.17,r-p/2,m-x/2],[e-.17,r-p/2,m+x/2],[e-.17,r+p/2,m+x/2],[e-.17,r+p/2,m-x/2],M),V.push({x:i==="z"?e:e-2,z:i==="z"?m+2:m,r:p*1.05+1.5,colour:l,power:.36,high:!0,seed:g},{x:i==="z"?e:e-3,z:i==="z"?m+3:m,r:9,colour:l,power:.28*Math.max(.15,1-r/26),seed:g})}let f=[];const o=()=>{if(!f.length){f=Et.map((e,r)=>r);for(let e=f.length-1;e>0;e--){const r=Math.floor(s()*(e+1));[f[e],f[r]]=[f[r],f[e]]}}return f.pop()};function h(e,r,m){const p=o(),i=Et[p],u=s(),x=4.5,g=p>13,l=(w,C,z)=>r==="z"?[w,C,z]:[z,C,w];t.use({kind:N.shop,colour:i.light||3158840,seed:p+u*.98,glow:1,extra:x}).quad(e(0,0,.1),e(x,0,.1),e(x,3.45,.1),e(0,3.45,.1),[0,0,x,3.45]),t.use({colour:P([3813418,2830390,4861738,3095094]),seed:u}).box(e(-.12,1.9,.2),l(.26,3.8,.4)).box(e(x/2,3.52,.3),l(x+.2,.16,.6));const U=Math.floor(p/3),M=p%3/3,T=(ee.tall+U*ee.wide)/ee.h,I=.22;if(t.use({kind:N.sign,glow:g?.12:2.5,seed:g?.5:u}).quad(e(.05,3.62,.34),e(x-.05,3.62,.34),e(x-.05,4.75,.34-I),e(.05,4.75,.34-I),[M,T+ee.wide/ee.h,M+1/3,T]),i.power){const[w,,C]=e(x/2,0,1.7);V.push({x:w,z:C,r:6.2,colour:i.light,power:i.power,seed:g?.5:u})}const q=(w,C,z,n)=>{for(let b=0;b<=w;b++)t.use({kind:N.lamp,colour:C[b%C.length],glow:5,extra:5,seed:b/6%1}).box(e(x*b/w,z,n),[.15,.15,.15])};if(p===0){for(let n=0;n<5;n++)t.use({kind:N.cloth,colour:9382430,sway:1,seed:s()}).quad(e(.5+n*.72,2.3,.55),e(1.16+n*.72,2.3,.55),e(1.16+n*.72,3.3,.5),e(.5+n*.72,3.3,.5));const[w,C,z]=e(x-.5,5.2,.7);c.push({x:w,y:C,z,size:1.7,rise:9,warm:1,market:!1}),t.use({colour:Oe}).box([w,4.4,z],[.4,1.9,.4])}else if(p===1)q(14,[16765503,16727406,3528447],3.5,.65),q(14,[16727406,3528447,16765503],4.85,.3);else if(p===2)for(let w=0;w<3;w++)t.use({colour:16759088,kind:N.lamp,glow:1.6}).turned(e(.5+w%2*.5+(w===2?-.25:0),w===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(p===3||p===4){const w=p===3?16722474:2817930,C=e(x-.4,5.9,1);for(const z of[[1.7,.55],[.55,1.7]])t.use({kind:N.lamp,colour:w,glow:3.4,extra:p===3?6:0,seed:u}).box(C,r==="z"?[z[0],z[1],.3]:[.3,z[1],z[0]]);V.push({x:C[0],z:C[2],r:4.5,colour:w,power:.5,seed:u})}else if(p===6)for(let w=0;w<11;w++){const C=.4+w%4*.9+y(-.1,.1),z=Math.floor(w/4)*.72,n=e(C+(z?.3:0),z+.36,1.1+y(-.1,.15));t.use({colour:P([3878696,5592666,2500395]),seed:s()}).box(n,[.8,.68,.7],m);const b=(L,S)=>e(C+(z?.3:0)+L,z+.36+S,1.62);t.use({kind:N.shop,colour:8038655,seed:16+s()*.98,glow:1,extra:.6}).quad(b(-.3,-.22),b(.3,-.22),b(.3,.24),b(-.3,.24),[0,0,.6,.46])}else if(p===7){const w=e(x/2,6.6,1.2),C=1.25;for(let z=0;z<26;z++){const n=z/26*Math.PI*2,b=16*Math.sin(n)**3/16,L=(13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n))/16;t.use({kind:N.lamp,colour:16726662,glow:5.5,extra:5,seed:z/13%1}).box(r==="z"?[w[0]+b*C,w[1]+L*C,w[2]]:[w[0],w[1]+L*C,w[2]+b*C],[.2,.2,.2])}V.push({x:w[0],z:w[2],r:6,colour:16726662,power:.7,seed:u})}else if(p===8)for(let w=0;w<6;w++)t.use({colour:12109e3,seed:s()}).box(e(.6+w%3*.95,.22+Math.floor(w/3)*.4,1),l(.85,.38,.6),0).use({kind:N.goods,colour:9417924,seed:s()*.9,glow:.5}).box(e(.6+w%3*.95,.43+Math.floor(w/3)*.4,1),l(.7,.06,.46));else if(p===12){const w=e(.35,1.5,.65);t.use({kind:N.lamp,colour:16777215,glow:2,extra:7}).turned(w,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([w[0],w[1]+1.5,w[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(p===13)for(let w=0;w<3;w++)t.use({colour:4863268}).box(e(1+w*1.2,.5,1),l(1,1,.5)).use({kind:N.goods,colour:P([9058858,3824250,10127962]),seed:s()*.9,glow:.3}).box(e(1+w*1.2,1.03,1),l(.9,.1,.42))}function a(e,r,m,p){t.use({kind:N.poster,glow:1.9,seed:p,extra:1}).quad(e,r,[r[0],r[1]+m,r[2]],[e[0],e[1]+m,e[2]],[0,1,1,0]);const i=-(r[2]-e[2]),u=r[0]-e[0],x=Math.hypot(i,u)||1;t.use({colour:Oe});for(let g=0;g<=4;g++){const l=g/4;t.wire([e[0]+(r[0]-e[0])*l,e[1]-.3,e[2]+(r[2]-e[2])*l],[e[0]+(r[0]-e[0])*l-u/x*0,e[1]-1.6,e[2]+(r[2]-e[2])*l],.07)}V.push({x:(e[0]+r[0])/2-i/x*-4,z:(e[2]+r[2])/2+u/x*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:v,shopFront:h,poster:a}}const Ya=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function Ja(t){const{m:s,random:y,between:P,pick:V,forget:c,lights:v,vents:f,blocks:o,guests:h}=t,{hanging:a,shopFront:e,poster:r}=Ka(t);function m(i,u,x,g,l,U){const M=u-i,T=g-x;s.use({kind:N.roof,colour:V([4934997,5722959,4147022,5917253]),seed:y()}).quad([i,l,g],[u,l,g],[u,l,x],[i,l,x],[0,0,M,T]),s.use({colour:6973290,seed:.3});for(const C of[x+.15,g-.15])s.box([(i+u)/2,l+.45,C],[M,.9,.3]);for(const C of[i+.15,u-.15])s.box([C,l+.45,(x+g)/2],[.3,.9,T-.6]);if(U)return;const I=i+M*P(.2,.8),q=x+2.6;s.use({colour:7828076,seed:.5}).box([I,l+1.4,q],[3.2,2.8,3.2]).use({colour:2830390}).box([I,l+1.1,q+1.62],[1,2.1,.06]),s.use({colour:16767392,glow:4,kind:N.lamp}).box([I,l+2.45,q+1.7],[.5,.16,.16]),v.push({x:I,z:q+2.6,r:3.6,colour:16761466,power:.5,high:!0});const w=Math.max(1,Math.floor(T/8));for(let C=0;C<w;C++){const z=x+T*(C+.62)/w,n=Math.floor(P(2,Math.min(7,M/2)));for(let b=0;b<n;b++){const L=i+1.6+b*1.75;if(L>u-1.4)break;s.use({colour:10132638,seed:y()}).box([L,l+.65,z],[1.35,1.1,1]),s.use({colour:1381914,extra:5,seed:y()}).turned([L,l+1.21,z],[[.44,0],[.42,.03],[.01,.03]],12)}s.use({colour:8093574}).box([i+M*.5,l+.22,z+1.1],[M*.8,.16,.16]).box([i+M*.5,l+.22,z+1.4],[M*.8,.1,.1])}if(y()<.55){const C=u-2.6,z=g-2.8;s.use({colour:10259316,seed:y()}).turned([C,l+1.5,z],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:Oe});for(const[n,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.box([C+n*.85,l+.75,z+b*.85],[.12,1.5,.12])}if(y()<.6){const C=i+M*.3,z=x+T*.3,n=P(4,9);s.use({colour:Oe}).wire([C,l,z],[C,l+n,z],.06),s.box([C,l+n/2,z],[.12,n,.12]).use({colour:16722464,kind:N.lamp,glow:5,seed:.77,extra:2}).box([C,l+n,z],[.28,.28,.28])}if(y()<.5){const C=x+T*.5,z=i+1.5,n=Math.min(u-1.5,z+7);s.use({colour:Oe}).box([z,l+1.1,C],[.08,2.2,.08]).box([n,l+1.1,C],[.08,2.2,.08]).wire([z,l+2.1,C],[n,l+2.1,C],.025);for(let b=z+.5;b<n-.6;b+=.95)s.use({colour:V([14210248,9348792,12085852,13218410,5991306]),kind:N.cloth,sway:1,extra:3}).quad([b,l+1.05,C],[b+.7,l+1.05,C],[b+.7,l+2.1,C],[b,l+2.1,C]).quad([b+.7,l+1.05,C-.02],[b,l+1.05,C-.02],[b,l+2.1,C-.02],[b+.7,l+2.1,C-.02])}y()<.5&&f.push({x:i+M*.7,y:l+1.4,z:x+T*.4,size:1.6,rise:5,warm:.1,market:!1})}function p(i,u,x,g,l,U=Math.floor(y()*4),M=!0,T=0,I=!1){const q=y(),w=V(Ya);o.push({x0:i,x1:u,z0:x,z1:g,h:l});const C=(z,n)=>{const b=Math.hypot(n[0]-z[0],n[2]-z[2]);s.use({kind:N.facade,colour:w,seed:U+q*.98,glow:M?1:0,extra:b}).quad([z[0],0,z[2]],[n[0],0,n[2]],[n[0],l,n[2]],[z[0],l,z[2]],[0,0,b,l])};if(C([i+T,0,g],[u,0,g]),C([i,0,x],[i,0,g-T]),T&&C([i,0,g-T],[i+T,0,g]),C([u,0,g],[u,0,x]),C([u,0,x],[i,0,x]),T?s.use({kind:N.roof,colour:4934997,seed:.4}).quad([i+T,l,g],[u,l,g],[u,l,x],[i+T,l,x],[0,0,9,9]).quad([i,l,g-T],[i+T,l,g],[i+T,l,x],[i,l,x],[0,0,9,9]):m(i,u,x,g,l,I),U===0)for(let z=7.2;z<l-2;z+=3.2)for(const[n,b,L,S]of[[i+1,g,u-1,g],[i,x+1,i,g-1]]){const F=b===S,D=F?L-n:S-b,oe=(n+L)/2,W=(b+S)/2;s.use({colour:w,seed:q}).box(F?[oe,z-.1,W+.6]:[oe-.6,z-.1,W],F?[D,.2,1.2]:[1.2,.2,D]),s.use({colour:9277588,seed:q}).box(F?[oe,z+.5,W+1.17]:[oe-1.17,z+.5,W],F?[D,1,.07]:[.07,1,D]);for(let j=1.5;j<D-1;j+=P(2.4,6)){const Y=F?[n+j,z+.4,W+.7]:[oe-.7,z+.4,b+j];y()<.5?s.use({colour:11053220}).box(Y,[.8,.75,.8]):s.use({colour:V([13156528,9348792,12085852,5991306,13214282]),kind:N.cloth,sway:1,extra:3}).box([Y[0],z+1.25,Y[2]],F?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let z=4.4;z<l;z+=U===2?3.2:6.4)s.use({colour:w,seed:q}).box([(i+T+u)/2,z,g+.12],[u-i-T,.3,.3]).box([i-.12,z,(x+g-T)/2],[.3,.3,g-x-T]);if(M){if(l>14&&(g<0&&g>-30&&(a(i+T+1.3,P(9,l-7),g+1,P(6,9),"z"),u-i>12&&a(u-1.4,P(9,l-6),g+1,P(5,8),"z")),i>0))for(let z=x+2;z<g-T-1;z+=P(5,9))a(i-1.1,P(7.5,Math.min(l-5,22)),z,P(4,8),"x");if(g<0&&g>-30)for(let z=i+T+.2;z<u-4.4;z+=4.8)e((n,b,L)=>[z+n,b,g+L],"z",0);if(i>0&&i<20&&g>-30)for(let z=x+.3;z<g-T-4.4;z+=4.8)e((n,b,L)=>[i-L,b,z+n],"x",-Math.PI/2);if(l>12)for(let z=0;z<5;z++){const n=P(5.2,8.5),b=g+.22;s.use({colour:789777});let L=[i+T,n,b];for(let S=i+T+3;S<u;S+=3){const F=[S,n+P(-.35,.35),b];s.wire(L,F,.035),L=F}}s.use({colour:4014406,seed:q}).box([u-.5,l/2,g+.18],[.22,l,.22]).box([i-.18,l/2,g-T-.6],[.22,l,.22])}}p(fe,34,-34,-le,31,1,!0,8);{const u=[fe-.3,8,-le-8.1],x=[fe+7.8,8,-le+.4];r(u,x,5.1,0),r([u[0],8+6.4,u[2]],[x[0],8+6.4,x[2]],5.1,3),r([u[0],8+12.8,u[2]],[x[0],8+12.8,x[2]],5.1,5)}p(35,50,-33,-le,22,0),p(51,66,-35,-le,28,2),p(67,90,-34,-le,19,3),p(fe,33,-68,-48,26,3),p(34,56,-70,-48,38,1,!1),p(57,84,-70,-48,30,2,!1),p(fe,36,-94,-69,40,2),p(37,66,-100,-72,48,1,!1),p(fe,40,-150,-96,52,1,!1),c(()=>p(-32,-fe,-33,-le,24,3)),p(-47,-33,-33,-le,32,0),p(-66,-48,-34,-le,21,2),p(-34,-fe,-66,-48,34,1),p(-60,-35,-68,-48,26,0,!1),p(-38,-fe,-94,-68,30,3),p(-70,-39,-98,-70,44,2,!1),p(-44,-fe,-150,-97,46,1,!1),p(-31,-fe,le,27,11,3,!1,0,!0),p(-46,-32,le,29,14.5,0,!1),p(-32,-fe,28,46,9,2,!1),p(-70,-47,le,40,12,3,!1),p(fe,32,le,26,8.5,3,!0,0,!0),p(33,47,le,28,13,0),p(48,70,le,30,10,2),p(fe,38,27,46,12,2);{s.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const U of[-29.5,-18.5])for(const M of[19,26])s.use({colour:3812386}).box([U,11+1.6,M],[.14,3.2,.14]);for(let U=0;U<=4;U++){const M=19+7*U/4;for(let T=0;T<=12;T++){const I=T/12,q=.55*Math.sin(I*Math.PI);s.use({colour:16758629,glow:5,kind:N.lamp,seed:y(),sway:.4}).turned([-29.5+(-18.5- -29.5)*I,11+3.05-q,M],[[.02,0],[.1,.08],[.02,.17]],6)}s.use({colour:Nt}).wire([-29.5,11+3.2,M],[(-29.5+-18.5)/2,11+2.68,M],.015).wire([(-29.5+-18.5)/2,11+2.68,M],[-18.5,11+3.2,M],.015)}for(let U=0;U<6;U++){const M=-27.9+U%3*3.9,T=19+1.8+Math.floor(U/3)*3.4;s.use({colour:9067064}).turned([M,11+.8,T],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([M,11+.5,T],[.1,.7,.1]);for(const I of[-1,1])s.use({colour:3025452}).box([M+I*.85,11+.45,T],[.42,.5,.42]);for(const I of[-1,1])y()<.8&&h.push({x:M+I*.8,y:11+.2,z:T+P(-.3,.3),turn:I>0?Math.PI:0,seed:Math.floor(y()*900)});s.use({colour:16765066,glow:4,kind:N.lamp}).box([M,11+.95,T],[.1,.14,.1])}v.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function Qa({m:t,random:s,between:y,pick:P,lights:V}){{t.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),t.use({colour:10264485,kind:N.gloss});for(const o of[-2.9,-1.5,1.5,2.9])t.box([0,10.4+.12,-41+o],[260,.12,.1]);for(let o=-96;o<=96;o+=16)t.use({colour:7171955,seed:.6}).box([o,10.4/2-.5,-41],[1.7,10.4-1,2.4]),t.use({colour:Oe}).box([o+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([o+8,10.4+5,-41],[.14,.14,8.6]);for(let o=-14;o<=14;o+=7)t.use({colour:16769712,glow:4,kind:N.lamp}).box([o,10.4-1.32,-41+3.6],[1.6,.1,.2]),V.push({x:o,z:-39,r:7,colour:16765338,power:.6})}const c=(v,f,o,h,a=!0)=>{const e=s();t.use({colour:3948614}).box([v,3.6,f],[.16,7.2,.16]).box([v+o*.9,7.15,f+h*.9],[Math.abs(o)*1.9+.1,.1,Math.abs(h)*1.9+.1]),t.use({colour:a?16767400:13624575,glow:6,kind:N.lamp,extra:8,seed:e}).box([v+o*1.6,7.05,f+h*1.6],[Math.abs(o)*.7+.28,.09,Math.abs(h)*.7+.28]),V.push({x:v+o*2,z:f+h*2,r:11,colour:a?16763276:11850495,power:.62,seed:e,pole:!0})};for(const v of[-84,-66,-50,-30,-18,18,30,42])for(const f of[-1,1])c(f*(eo+.5),v,-f,0);for(const v of[-60,-44,-28,28,44,60])for(const f of[-1,1])c(v,f*(bo+.4),0,-f,!1);for(const[v,f]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const o=v*(eo+.7),h=f*(bo+.7);t.use({colour:3159098}).box([o,3,h],[.18,6,.18]).box([o-v*1.8,5.9,h],[3.6,.12,.12]).box([o,5.4,h-f*1.2],[.12,.12,2.4]),t.use({colour:1316378}).box([o-v*3,5.9,h],[1.35,.46,.3]).box([o,5.4,h-f*2.1],[.3,.46,1.35]).box([o,2.9,h],[.4,.8,.4]),V.push({x:v*5.5,z:f*4.6,r:13,colour:16767144,power:.62});for(let a=0;a<3;a++)t.use({kind:N.lamp,colour:[2490288,16758058,16723748][a],glow:7,extra:10+a}).box([o-v*3+(a-1)*.42,6,h],[.34,.36,.36]),t.use({kind:N.lamp,colour:[2490288,16758058,16723748][a],glow:7,extra:13+a}).box([o,5.5,h-f*2.1+(a-1)*.42],[.36,.36,.34]);for(let a=0;a<2;a++)t.use({kind:N.lamp,colour:[2490288,16723748][a],glow:7,extra:16+a}).box([o,2.7+a*.36,h],[.44,.3,.44])}t.use({colour:789777});for(const v of[18,-18])for(let f=0;f<3;f++){let o=[v,8.4+f*.5,46];for(const h of[30,14,-14,-30]){const a=[v,8.4+f*.5,h],e=[v,7.8+f*.5,(o[2]+h)/2];t.wire(o,e,.03).wire(e,a,.03),o=a}}for(const v of[-90,-78,-60,-26,24,36])for(const f of[-1,1]){const o=f*(eo+1.3),h=y(4.2,5.6);t.use({colour:3877922}).box([o,h*.35,v],[.24,h*.7,.24]).use({colour:2762274}).box([o,.06,v],[1.5,.1,1.5]);for(let a=0;a<9;a++){const e=a*2.4,r=y(.2,1.1),m=y(.75,1.25);t.use({kind:N.leaf,colour:P([5008188,6060606,4020794]),seed:s(),sway:.7}).turned([o+Math.cos(e)*r,h*.6+y(0,1.6),v+Math.sin(e)*r],[[.05,-m],[m*.8,-m*.55],[m,0],[m*.75,m*.55],[.03,m*.95]],7)}}}function Xa({m:t,random:s,between:y,pick:P,lights:V,vents:c,lurkers:v}){for(const[o,h,a]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let e=0;e<2;e++){const r=o+(a?0:e*1.15),m=h+(a?e*1.15:0);t.use({colour:e?13225684:11545130}).box([r,.95,m],[1.05,1.9,.8]).use({colour:e?12576511:16773336,glow:3,kind:N.goods,seed:40+e}).quad([r-.45,.7,m+.42],[r+.45,.7,m+.42],[r+.45,1.75,m+.42],[r-.45,1.75,m+.42],[0,0,2.4,1.6]),V.push({x:r,z:m+1.3,r:3.6,colour:14085375,power:.7})}for(let o=0;o<14;o++){const h=(o%2?1:-1)*(eo+.9),a=o<7?-36+o*.75:20+o*.75;t.use({colour:P([10104880,3359311,11580600])}).box([h,.55,a],[1.5,.06,.06]).use({colour:1118742});for(const e of[-.55,.55])t.box([h+e,.33,a],[.62,.62,.05])}for(const[o,h]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])c.push({x:o,y:.1,z:h,size:2,rise:8,warm:0,market:!1});const f=(o,h)=>{for(let a=0;a<7;a++){const e=y(.28,.55);t.use({colour:P([1052948,1381916,1845794,2302762]),kind:a%3?N.gloss:N.plain,extra:24,seed:s()}).turned([o+y(-.9,.9),0,h+y(-.5,.5)],[[e*.8,0],[e,e*.4],[e*.8,e],[e*.2,e*1.3],[.08,e*1.6]],7)}for(let a=0;a<3;a++)t.use({colour:P([8018741,7033142]),extra:24,seed:s()}).box([o+y(-1.2,1.2),.2,h+y(-.7,.7)],[y(.5,.9),.4,y(.4,.7)],s()*3)};for(const[o,h]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])f(o,h);for(const[o,h]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){t.use({colour:4860956,extra:24,seed:.1}).turned([o,0,h],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),t.use({kind:N.lamp,colour:16742944,glow:9,extra:9,seed:s()}).turned([o,.8,h],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),V.push({x:o,z:h,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),c.push({x:o,y:1.6,z:h,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let a=0;a<4;a++){const e=a*1.7+s(),r=y(1,1.4);v.push({x:o+Math.cos(e)*r,y:0,z:h+Math.sin(e)*r,turn:Math.PI-e+Math.PI*2,seed:Math.floor(s()*900)})}}for(let o=0;o<26;o++){const h=o%2,a=h?y(19,68):y(-60,-19),e={x:a,y:0,z:-12.35,turn:-Math.PI/2+y(-.7,.7),seed:Math.floor(s()*900)};(a>0||a<co.x0-1)&&v.push(e)}for(const[o,h]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])c.push({x:o,y:.2,z:h,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:o,y:h,z:a}=Ze;for(const[e,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.use({colour:2829876}).box([o+e*2,h-.9,a+r*2],[.3,1.8,.3]).wire([o+e*2,h-1.8,a+r*2],[o-e*2,h,a+r*2],.05);t.use({colour:1921352,kind:N.gloss,extra:3}).turned([o,h,a],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([o,h+2,a],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),t.use({kind:N.ticker,colour:16753962,glow:5}).turned([o,h+.4,a],[[3.62,0],[3.62,1.6]],48),t.use({kind:N.lamp,colour:16760944,glow:3,extra:0}).turned([o,h+2.5,a],[[1.9,0],[1.9,.08],[1.6,.1]],30),V.push({x:o-3,z:a+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function Za({m:t,random:s,between:y,pick:P,forget:V,lights:c,vents:v,counters:f}){function o(e,r,m,p,i){const u={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[p],x=Math.cos(u),g=Math.sin(u),l=(q,w,C)=>[e+q*x+C*g,w,r-q*g+C*x],U=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][i%7],M=m/2;t.use({colour:5914412,seed:.2}).box(l(0,.5,.55),[m*.94,1,.7],u).use({colour:3352095}).box(l(0,.9,-.95),[m*.94,1.8,.16],u);for(const q of[-M,M])for(const w of[-1,1])t.use({colour:2893346}).box(l(q*.97,1.3,w),[.09,2.6,.09],u);t.use({kind:N.goods,colour:P([14251819,13187374,14201404,9416255,14727562]),seed:i+s()*.9,glow:.7}).quad(l(-M*.92,1.03,.88),l(M*.92,1.03,.88),l(M*.92,1.03,.22),l(-M*.92,1.03,.22),[0,0,m,.66]),t.use({kind:N.cloth,colour:U,seed:s(),sway:.35,extra:1}).quad(l(-M*1.06,2.35,1.5),l(M*1.06,2.35,1.5),l(M*1.06,3.02,0),l(-M*1.06,3.02,0),[0,0,m,1]).quad(l(M*1.06,2.5,-1.25),l(-M*1.06,2.5,-1.25),l(-M*1.06,3.02,0),l(M*1.06,3.02,0),[0,0,m,1]),t.use({kind:N.cloth,colour:U,seed:s(),sway:1,extra:1}).quad(l(-M*1.06,1.98,1.52),l(M*1.06,1.98,1.52),l(M*1.06,2.36,1.5),l(-M*1.06,2.36,1.5),[0,0,m,.3]),t.use({colour:16764810,glow:6,kind:N.lamp,extra:3,seed:s()}).box(l(0,2.2,.75),[m*.7,.07,.09],u);for(const q of[-M,M])t.use({colour:i%3?16730662:16756816,glow:3.6,kind:N.lamp,extra:3,seed:s(),sway:1}).turned(l(q*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[T,,I]=l(0,0,1.3);if(c.push({x:T,z:I,r:5.2,colour:i%3?16751178:16757860,power:1.5,market:!0,seed:s()}),i%2===0){const[q,,w]=l(y(-M*.5,M*.5),0,.4);v.push({x:q,y:1.6,z:w,size:1.5,rise:8,warm:1,market:!0}),t.use({colour:16734748,glow:3.4,kind:N.lamp,extra:4,seed:s()}).box([q,1.06,w],[.7,.06,.4],u)}for(let q=0;q<3;q++)if(s()<.6){const w=l(-M*.7+q*M*.7,.24,1.75);t.use({colour:P([11549230,3108782,13676608])}).turned([w[0],0,w[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const q=l(M+.55,.3,-.5);t.use({colour:P([8018741,4156298])}).box(q,[.7,.6,.5],u+y(-.3,.3)).use({colour:P([13187374,9416255,14251819]),kind:N.goods,seed:s()}).box([q[0],.62,q[2]],[.58,.08,.4],u)}for(const q of[-.3,.3]){const[w,,C]=l(q*m,0,2.2);f.push([w,C,u+Math.PI/2+Math.PI])}}const h=e=>e();let a=0;for(let e=-20;e>-37;e-=5)e<-28&&o(15.2,e,3.9,"left",a),o(-15.2,e,3.9,"right",a++);for(let e=17;e<42;e+=5)a++,e%3===1&&o(13.6,e,3.9,"left",a),o(-15.2,e,3.9,"right",a++);for(let e=22;e<62;e+=5.2)a++,a%3===0&&o(e,-9.9,4.1,"near",a),o(e+1.4,11.6,4.1,"far",a++);for(let e=-22;e>-62;e-=5.2)a++,a%3===0&&(e>co.x0-2.5?V:h)(()=>o(e,-9.9,4.1,"near",a)),o(e-1,11.6,4.1,"far",a++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){t.use({colour:Nt});const r=+(e>co.x0&&e<co.x1);for(let m=r;m<8;m++){const p=x=>6.6-1.5*Math.sin(x*Math.PI),i=m/8,u=(m+1)/8;t.wire([e,p(i),-12.5+25*i],[e,p(u),-12.5+25*u],.02)}for(let m=1;m<12;m++){const p=m/12,i=-12.5+25*p;(m<=r?V:h)(()=>t.use({colour:(m+Math.round(e))%3?16732456:16759648,glow:3.4,kind:N.lamp,extra:3,seed:s(),sway:1}).turned([e,6-1.5*Math.sin(p*Math.PI),i],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}c.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}}const e0=7628634,io=9865329,Ho=9070132,ms=16760424,xs=16751164,yt=16732030,gs=27;function o0({m:t,lights:s,vents:y,blocks:P}){const{x0:V,x1:c,z0:v,z1:f,door:o}=co,h=8,a=f-5.5,e=(n=e0,b=.4)=>t.use({colour:n,seed:b}),r=(n,b,L=1.5,S=ms)=>t.use({kind:N.lamp,colour:S,glow:L}).box(n,b);P.push({x0:V,x1:c,z0:v,z1:a,h:14.5},{x0:V,x1:c,z0:a,z1:f,h:15.5},{x0:o-4.7,x1:o+4.7,z0:a,z1:f,h:18.5},{x0:V+2,x1:c-2,z0:v,z1:v+5,h:19.5});const m=(n,b,L,S,F,D,oe=xs)=>{t.use({colour:1511951,seed:.1}).box([n,(b+L)/2,F],[S+.08,L-b,.1]);for(let W=b+D/2,j=0;W<L;W+=D,j++){const Y=Z(Math.round(n*100),j);t.use({kind:N.lamp,colour:oe,glow:Y<.14?.05:.22+.42*Y*(1.25-.5*(W-b)/(L-b))}).box([n,W,F+.05],[S,D-.13,.06])}},p=[[h,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[n,b,L]of p){const S=5.5+L,F=f+L-S/2;e().box([o,b/2,F],[n*2,b,S]),e(io,.7).box([o,b+.2,F+.1],[n*2+.5,.4,S+.3]).box([o,b-1,F+.08],[n*2+.16,.22,S+.1]),t.use({colour:4867648,kind:N.roof,seed:.3}).quad([o-n+.4,b+.42,f+L-.3],[o+n-.4,b+.42,f+L-.3],[o+n-.4,b+.42,a+.4],[o-n+.4,b+.42,a+.4],[0,0,n*2,5]),r([o,b+.06,f+L+.3],[n*2+.5,.09,.08])}for(const n of[-1,1]){for(let b=0;b<4;b++){const L=o+n*(4.95+b*1);e(io,.6).box([L,10.6,f+.28],[.26,10.4,.56]).box([L,15.95,f+.28],[.34,.5,.66]),b!==3&&m(L+n*.5,7.2,14.4,.5,f+.03,1.2)}for(const b of[2.75,4.45])e(io,.6).box([o+n*b,12.6,f+.75],[.3,13,.6]).box([o+n*b,19.3,f+.75],[.4,.6,.7]);m(o+n*3.6,7.4,16.8,.9,f+.48,1.34),s.push({x:o+n*6.2,z:f+1.6,r:7,colour:16754002,power:.8,high:!0}),t.use({colour:Ho,kind:N.gloss}).box([o+n*7.1,2,f+.1],[1.5,2.5,.2]),t.use({kind:N.lamp,colour:yt,glow:.5}).box([o+n*7.1,2,f+.2],[1.2,2.2,.06])}for(let n=-2;n<=2;n++)m(o+n*.74,7.6,18.2-Math.abs(n)*1.1,.58,f+.93,.9+Math.abs(n)*.22,n?Math.abs(n)>1?12868138:xs:yt),e(io,.6).box([o+n*.74+.37,12.6-Math.abs(n)*.4,f+1],[.1,10.6,.2]);for(let n=-4;n<=4;n++){const b=n*.3,L=2.3-Math.abs(n)*.16,S=(F,D)=>[o+Math.sin(b)*F+Math.cos(b)*D,21.4+Math.cos(b)*F,f+.7];t.use({kind:N.lamp,colour:ms,glow:2.8}).quad(S(.5,-.07),S(.5,.07),S(L,.11),S(L,-.11)).quad(S(.5,.07),S(.5,-.07),S(L,-.11),S(L,.11))}s.push({x:o,z:f+2.4,r:8,colour:16747104,power:.6,high:!0});const i=6.4,u=f+3.2,x=4.2,g=5.7,l=n=>n/3,U=(ee.tall+5*ee.wide)/ee.h,M=ee.wide/ee.h;t.use({colour:3807774,seed:.2}).box([o,(x+g)/2,f+1.6],[i*2,g-x,3.2]).use({colour:Ho,kind:N.gloss}).box([o,g+.06,f+1.62],[i*2+.3,.14,3.4]).box([o,x-.04,f+1.62],[i*2+.3,.1,3.4]),t.use({kind:N.sign,glow:.8,seed:.5}).quad([o-5.9,x+.28,u+.03],[o+5.9,x+.28,u+.03],[o+5.9,g-.24,u+.03],[o-5.9,g-.24,u+.03],[l(2),U+M*.54,1,U+M*.06]);for(let n=0;n<=32;n++)for(const b of[x+.1,g-.06])t.use({kind:N.lamp,colour:16768922,glow:5,extra:5,seed:n/4%1}).box([o-i+n*i/16,b,u+.1],[.16,.16,.14]);for(const n of[-1,1])for(let b=0;b<8;b++)t.use({kind:N.lamp,colour:16768922,glow:5,extra:5,seed:b/4%1}).box([o+n*(i+.06),g-.06,u-b*.42],[.14,.16,.16]);t.use({kind:N.sign,glow:2.5,seed:.5}).quad([o-5.6,g+.25,u-.35],[o+5.6,g+.25,u-.35],[o+5.6,g+2.7,u-1.35],[o-5.6,g+2.7,u-1.35],[l(1),U+M,l(2),U]),t.use({colour:Oe});for(const n of[-4.5,-1.5,1.5,4.5])t.wire([o+n,g+.1,u-1.7],[o+n,g+2.2,u-1.25],.05);for(let n=-3;n<=3;n++)t.use({kind:N.lamp,colour:16761468,glow:1.7}).box([o+n*1.5,1.5,f+.04],[1.24,2.9,.1]),t.use({colour:Ho,kind:N.gloss}).box([o+n*1.5+.75,1.6,f+.12],[.18,3.2,.24]);for(const n of[-1,1])t.use({colour:io,seed:.5}).turned([o+n*5.6,0,u-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),s.push({x:o+n*3.4,z:u-.6,r:6.5,colour:16761468,power:1});s.push({x:o,z:-7.6,r:8,colour:16758904,power:.9}),t.use({colour:5376018,seed:.35}).box([o,.05,(f+yo.kerb)/2],[yo.half*2,.08,yo.kerb-f]).box([o-3.35,.045,yo.kerb-.7],[3.4,.08,1.4]);const T=n=>n.forEach(([b,L],S)=>{t.use({colour:14263361,kind:N.gloss,extra:gs}).turned([b,0,L],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const F=n[S+1];if(!F)return;const D=[(b+F[0])/2,.62,(L+F[1])/2];t.use({colour:11735594,extra:gs}).wire([b,.9,L],D,.035).wire(D,[F[0],.9,F[1]],.035)});T([[o+2,-12.3],[o+2,-10.8],[o+2,-9.3],[o+2,-7.6]]),T([[o-2,-12.3],[o-2,-10.8],[o-2,-9.1],[o-3.6,-9.1],[o-5.2,-9.1]]);const I=10,q=v+5,w=13.2,C=2.6,z=(n,b=0)=>{const L=(n/I-.5)*2;return[o+L*(h-.2),w+C*Math.cos(L*Math.PI/2)+b]};e(8746851).box([o,w/2,(q+a)/2],[h*2,w,a-q]);for(let n=0;n<I;n++){const[b,L]=z(n),[S,F]=z(n+1);t.use({colour:n%2?4157282:3629911,seed:.3+n*.05}).quad([b,L,a],[S,F,a],[S,F,q],[b,L,q]);for(let D=q+.2;D<a;D+=2.4){const[oe,W]=z(n,.07),[j,Y]=z(n+1,.07);t.use({colour:Ho,kind:N.gloss}).quad([oe,W,D+.2],[j,Y,D+.2],[j,Y,D],[oe,W,D])}}e(7300442).box([o,9.75,v+2.5],[h*2-4,19.5,5]).use({colour:4934997,kind:N.roof,seed:.6}).quad([o-5.8,19.53,v+4.8],[o+5.8,19.53,v+4.8],[o+5.8,19.53,v+.2],[o-5.8,19.53,v+.2],[0,0,12,5]),e(io,.7).box([o,19.7,v+4.95],[h*2-3.8,.5,.3]);for(const n of[-3.6,0,3.6])t.use({colour:9211536,seed:.5}).box([o+n,20.1,v+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([o+n,20.66,v+2.4],[[.6,0],[.58,.03],[.01,.03]],12);y.push({x:o+3.6,y:20.8,z:v+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:n,y:b,z:L}=zs;t.use({colour:2303276,kind:N.gloss,extra:3}).turned([n,b-.9,L],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),t.use({kind:N.lamp,colour:yt,glow:4}).turned([n,b-.34,L],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([n,b+.52,L],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const n of[-1,1])for(const b of[-14.6,-16.8])t.use({colour:Oe}).turned([o+n*7,15.9,b],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function t0(t){const s=Wa(t);Ja(s),Qa(s),Za(s),Xa(s),o0(s);const{m:y,lurkers:P,lights:V,vents:c,blocks:v,counters:f,guests:o}=s;return{...y.build(),lurkers:P,lights:V,vents:c,blocks:v,counters:f,guests:o}}const s0=()=>Lt().use({kind:N.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build();function a0(t){let s,y,P,V=-1,c=!1;const v=e=>(e.source.autoGenerateMipmaps=!0,e.source.style.mipmapFilter="linear",e.source.update(),e),f=document.createElement("canvas");f.width=480,f.height=608;const o=f.getContext("2d"),h=()=>{document.hidden&&(s==null||s.rest())};document.addEventListener("visibilitychange",h);const a=qs(async()=>{const e=await Ss("projections/cirque-nocturne.webp");c||(P=v(e),y||t(P))},e=>console.warn("The trapeze is empty tonight",e));return{update(e,r){if(e&&!P&&a.want(),!e||!r){s==null||s.rest();return}s??(s=Ms(Ps("projections/cirque-nocturne.mp4"))),document.hidden||s.run();const m=s.picture,p=m?Math.floor(m.currentTime*24):V;!m||p===V||(V=p,o.drawImage(m,0,0),!(!y&&!o.getImageData(180,200,120,120).data.some((i,u)=>u%4===0&&i>60))&&(y?y.source.update():t(y=v(oo.from(f,!0)))))},rest(){s==null||s.rest()},dispose(){c=!0,document.removeEventListener("visibilitychange",h),s==null||s.dispose(),y==null||y.destroy(!0)}}}const bt=Cs.length+12;function r0(){let t,s=0;return{draw({clock:y,still:P,event:V,rain:c,burn:v,dt:f},{walkers:o,patches:h,cars:a,flashes:e,headlamps:r}){if(e.clear(),V===void 0?t=void 0:(t===void 0||P)&&(t=y-V),t===void 0||y-t>_s)return s=0,{level:0,light:s,people:0};const m=y-t,p=(l,U)=>h.add(l,0,U,0,.46,.5,.62,0);let i=0,u=0,x=0;const g=P?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:Ds(y,t);for(const l of g){a.add(l.x,0,l.z,l.turn,7,l.brake,0,v),h.add(l.x,0,l.z,l.turn,3.6,1.3,.8,0),r(l.x,l.z,l.turn,6.6,l.brake);for(const U of $s(l))i++,U.posing?x=1:x=Math.max(x,.5),o.add(U.x,U.z,U.turn,U.gone*4.4,U.seed,U.walking?.85:0,-U.wears,1.02),p(U.x,U.z)}return Cs.forEach((l,U)=>{const M=Ws(U,m);if(!M)return;const T=c>.15&&!l.camera&&Z(l.seed,21)<.5,I=l.camera&&!M.walking;i++;const q=M.walking||P?0:.06*Math.sin(y*1.7+l.seed);o.add(M.x,M.z,M.turn+q,M.walking?M.gone*4.4:Math.PI,l.seed,M.walking?1.3:0,T?1:I?-5:0,.92+.16*Z(l.seed,31)),p(M.x,M.z);const w=I&&!P?Bs(U,y,x):0;w>.01&&(e.add(M.x+.4*Math.cos(M.turn),1.72,M.z-.4*Math.sin(M.turn),w,0,0,0,0),u+=w)}),s+=(Math.min(1,u*.3)-s)*Math.min(1,f*9),{level:P?1:js(m),light:s,people:i}},rest(){t=void 0}}}const kt={x:co.door,z:yo.kerb-2.4,r:8},i0=16,n0=36,ws={icecream:5,police:4.6,bike:2.2,wagon:6},l0={robber:0,police:1,robot:2,scoop:3},ys=t=>1+Math.floor(Z(t,3)*3);function c0({surfaces:t,mesh:s,solid:y,thin:P,scene:V,ground:c,round:v}){const f=t(Ts),o=(q,w,C=f)=>{const z=Ce(w);return{list:z,mesh:s(At(q,z),C,y)}},h=Ma(),a=ps.slice(0,4).map((q,w)=>o(h[w],[1,8,2,1][w])),e=o(qa(),1),r=o(Sa(),1),m=o(Pa(),1),p=o(Ta(),2,t(Ca)),i=[...a,e,r,m,p],u=(q,w,C)=>({list:q,mesh:s(no(q),be.from({gl:{vertex:w,fragment:C},resources:{scene:V}}),P)}),x=u(Ce(260),Ua,Va),g=u(Ce(70),Ea,Aa),l=q=>{const w=new St(v);return w.anchor.set(.5),w.blendMode="add",w.tint=Io(q),w.visible=!1,c.addChild(w),w},U=Array.from({length:12},()=>[l(16718370),l(2775807)]),M=Array.from({length:24},()=>l(16777215)),T=(q,w,C,z,n)=>{q&&(q.visible=n>.01,q.position.set(w,C),q.width=q.height=z,q.alpha=Math.min(1,n))},I=()=>{for(const q of[...U.flat(),...M])q.visible=!1};return{solids:i.map(q=>q.mesh),air:[x.mesh,g.mesh],reflection:g.mesh,draw(q,w,C,{walkers:z,patches:n,headlamps:b},L=-1,S=!1){for(const{list:E}of[...i,x,g])E.clear();I();const F=()=>{for(const{list:E,mesh:H}of[...i,x,g])E.send(H)},D=q===void 0?ta(L):q>ye.t?Math.min(1,(q-ye.t)/4):0;if(D>0)for(let E=0;E<14;E++){const H=(w*.19+E/14)%1;x.list.add(ye.x+(Z(E,91)-.5)*3+H*2,.2+H*5,ye.z+(Z(E,92)-.5)*3,.6+H*1.7,0,.17*D*Math.sin(Math.PI*H),E+99,0)}if(q===void 0)return F(),0;cs(q).forEach(({kind:E,x:H,z:G,turn:$,brake:X,beacon:me,seed:Te},ce)=>{a[ps.indexOf(E)].list.add(H,0,G,$,Te,X,3,Math.max(.4,C)),n.add(H,0,G,$,ws[E]/2+.35,E==="bike"?.5:1.3,.8,0),b(H,G,$,ws[E],X,.2);const _e=.5+.5*Math.sin((w*1.5+Te*.37)*Math.PI*2),ue=(me&&E!=="icecream"?.36:0)*(.25+.75*C),[so,Me]=U[ce]??[];if(T(so,H-1.5,G,21,ue*(1-_e)),T(Me,H+1.5,G,21,ue*_e),q>ie.street+3&&q<ie.crash+2.5&&me&&X>.5&&E!=="wagon")for(let De=0;De<5;De++){const Ae=(w*.9+De*.2+Te*.13)%1;x.list.add(H-Math.cos($)*(1.6+Ae),.4+Ae*1.5,G+Math.sin($)*(1.6+Ae),.5+1.7*Ae,0,.26*(1-Ae)*Math.min(1,ie.crash+2.5-q),Te+De,0)}});const W=Ks(q);W&&e.list.add(W.x,W.y,W.z,W.turn,1,0,6,W.tip);const j=Ys(q);j&&(r.list.add(j.x,j.y-.38,j.z,j.turn,1,0,7,j.size),T(M[22],j.x,j.z,5,.1),n.add(j.x,0,j.z,0,.6*j.size,.6*j.size,.6,0));const Y=sa(q);Y&&(m.list.add(Y.x,Y.y,Y.z,Y.turn,2,0,3,1),T(M[23],Y.x,Y.z,26,.4*C));let ke=0;for(const{who:E,x:H,y:G,z:$,turn:X,pose:me,step:Te,pace:ce,size:_e,seed:ue}of Js(q)){const so=Math.round(G*10)*2+_e;ke++,E==="robot"?p.list.add(H,$,X,Te,ue,ce,-8-me*.1,so):z.add(H,$,X,Te,ue,ce,E==="lady"?2:-(E==="police"?6:7)-me*.1,so),n.add(H,0,$,0,E==="robot"?1:.5,E==="robot"?1:.5,G>3?.2:.65,0)}let Ie=0;for(const{head:E,tail:H,side:G,heavy:$}of Qs(q)){if(G==="scoop"){x.list.add(...E,.3,0,1,ys(E[2]-E[0]>0?1:2),1);continue}g.list.add(...E,$?.69:.34,...H,l0[G]+($?4:0));const X=Ie<14?M[Ie++]:void 0;X&&(X.tint=Io(us[G]),T(X,E[0],E[2],$?13:7,$?.6:.32))}Xs(ds,q).forEach(({at:E,side:H,age:G})=>{H==="scoop"&&x.list.add(E[0],Math.max(.12,E[1]-G*G*5),E[2],.3+.12*Math.min(1,G*5),0,Math.min(1,(Zs-G)/2),ys(E[0]*7),1)});for(const E of ea(ds,q,S)){const H=oa[E.side];if(E.tail)g.list.add(...E.at,E.radius*1.4*Math.sqrt(E.power),...E.tail,H+8);else if(x.list.add(...E.at,E.radius,1,E.power,H,4),Ie<22){const G=M[Ie++];G.tint=Io(us[E.side]),T(G,E.at[0],E.at[2],E.radius*9,E.power*.72)}}const ve=q-ie.crash;if(!S&&ve>=0&&ve<1.3){for(let E=0;E<18;E++){const H=(Z(E,113)-.5)*2.1+Je.turn,G=2+Z(E,114)*6,$=X=>[Je.x-Math.cos(H)*X*G,Math.max(.07,.2+X*(2+Z(E,115)*3)-4.9*X*X),Je.z+Math.sin(H)*X*G];g.list.add(...$(ve),.09,...$(Math.max(0,ve-.07)),10)}x.list.add(Je.x,.08,Je.z,1.8+ve*5,0,.45*(1-ve/1.3),41,3)}const ze=q-ye.t;if(!S&&ze>=0&&ze<2.6)for(let E=0;E<22;E++){const H=E*2.4,G=ze/2.6,$=(1-Math.exp(-ze*3))*(1.5+Z(E,116)*3);x.list.add(ye.x+Math.cos(H)*$,ye.y+ze*.8+Z(E,117),ye.z+Math.sin(H)*$,.44+$*.45,0,(1-G)*.36,E+113,5)}if(ze>0&&q<ie.leaves+4)for(let E=0;E<44;E++){const H=Z(E,51)*6.28,G=1.2+5.4*Z(E,52),$=5+6*Z(E,53),X=($+Math.sqrt($*$+2*9.8*ye.y))/9.8,me=Math.min(ze,X);x.list.add(ye.x+Math.cos(H)*G*me,Math.max(.1,ye.y+$*me-4.9*me*me),ye.z+Math.sin(H)*G*me,.15+.22*Z(E,54)*(ze>X?1.2:1),0,Math.min(1,(ie.leaves+4-q)/3),1,1)}return F(),ke},searched:q=>{const w=cs(q).find(({kind:C})=>C==="icecream");return w&&q<ie.over+8?{x:w.x+1.2*Math.sin(q*.7),z:w.z+1.2*Math.sin(q*.9+1)}:{x:Je.x-3+2*Math.sin(q*.5),z:Je.z+5}},rest:I}}const Qe=192,u0=15;function d0(){const t=document.createElement("canvas");t.width=Qe*2,t.height=Qe*2+167;const s=t.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,t.width,t.height);const y=oo.from(t,!0);y.source.autoGenerateMipmaps=!0,y.source.style.mipmapFilter="linear";const P=Fo.map(()=>{}),V=Fo.map(()=>-1),c=Fo.map(()=>!1);let v=!1;const f=()=>{for(const h of P)h==null||h.rest()},o=()=>{document.hidden&&f()};return document.addEventListener("visibilitychange",o),{texture:y,ready:c,play(h){v=!0;let a=!1;Fo.forEach((e,r)=>{var x;if(!h.some(g=>g.clip===r&&g.level>0)){(x=P[r])==null||x.rest();return}const p=P[r]??(P[r]=Ms(Ps("signs/"+e+".mp4")));document.hidden||p.run(),p.broken&&(c[r]=!1,V[r]=-1);const i=p.picture,u=i?Math.floor(i.currentTime*u0):-1;!i||u===V[r]||(V[r]=u,e==="cirque"?(s.save(),s.translate(0,Qe*2),aa(s,i,i.videoWidth,i.videoHeight,t.width,167),s.restore()):s.drawImage(i,r%2*Qe,Math.floor(r/2)*Qe,Qe,Qe),c[r]=a=!0)}),a&&y.source.update()},rest(){v&&(v=!1,f())},dispose(){document.removeEventListener("visibilitychange",o);for(const h of P)h==null||h.dispose();y.destroy(!0)}}}const f0=`${pe}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,h0=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,p0=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,Es=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,v0=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${Es}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,m0=`#version 300 es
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
${Es}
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
}`,x0=`${pe}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,g0=`${pe}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,w0=`${pe}${to}${As}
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
  float avenue = step(a.x, ${eo}.), side = step(a.y, ${bo}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${eo}. - a.x : ${bo}. - a.y) : min(a.x - ${eo}., a.y - ${bo}.);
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
}`,y0=`${pe}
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
}`,b0=`${pe}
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
}`,k0=`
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
`,z0=`${pe}${to}${As}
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
${k0}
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
    vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${ee.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${ee.h}.);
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
  else if (kind == 0.) { paint *= .72 + .5 * grime; if (extra == 5.) { vec2 c = p.xz; float a = uTime * (5. + seed * 6.); paint *= .6 + .8 * step(.5, fract((vUV.x + a * .159) * 3.)); }
    if (extra == 6.) paint = mix(paint, vec3(.62, .60, .55), step(.5, fract(p.y * 6.5))); }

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
}`,M0=`${pe}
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
}`,q0=`${pe}${to}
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
}`,S0=`${pe}${to}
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
}`,P0=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,C0=`${pe}${to}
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
}`,T0=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,A0=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],E0=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],V0=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],ge=(t,s=1)=>"rgb("+[16,8,0].map(y=>Math.min(255,Math.round((t>>y&255)*s))).join()+")",_o='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function U0(t,s,y,P,V){const c='"Times New Roman",Times,"Liberation Serif",serif',v=ee.wide,f=(o,h,a,e)=>{t.font=`700 ${a}px ${c}`,[...o].forEach((r,m)=>t.fillText(r,y+V/2+(m-(o.length-1)/2)*e/(o.length-1),P+h))};if(t.save(),t.beginPath(),t.rect(y,P,V,v),t.clip(),s){t.fillStyle="#000",t.fillRect(y,P,V,v),t.fillStyle="#ffe9cc",t.shadowColor="#ff5a28",t.shadowBlur=24;for(let o=0;o<2;o++)f("CIRQUE",38,58,290),f("NOCTURNE",126,112,650)}else{const o=t.createLinearGradient(0,P,0,P+v);o.addColorStop(0,"#e8cf9c"),o.addColorStop(.5,"#fff0cf"),o.addColorStop(1,"#dcbf88"),t.fillStyle=o,t.fillRect(y,P,V,v),t.fillStyle="#3a0d12",f("TONIGHT AT NINE",58,62,640),t.fillStyle="#a01226",t.font=`900 50px ${_o}`,t.fillText("今宵　夜のサーカス",y+V/2,P+138,V*.84)}t.restore()}function L0(){var h;const t=ee.w,s=ee.h,y=t/zo,P=ee.tall,V=document.createElement("canvas");V.width=t,V.height=s;const c=V.getContext("2d");c.textAlign="center",c.textBaseline="middle",c.fillStyle="#08080c",c.fillRect(0,0,t,s);const v=(a,e,r=!1)=>{c.save(),c.lineJoin="round",c.shadowColor=ge(a),c.shadowBlur=26,c.strokeStyle=c.fillStyle=ge(a),c.lineWidth=7,e(),r&&c.fill(),c.stroke(),c.shadowBlur=0,c.strokeStyle="rgba(255,255,255,.72)",c.lineWidth=2,c.stroke(),c.restore()},f=(a,e,r,m,p,i)=>{c.save(),c.font=`900 ${m}px ${_o}`,c.fillStyle=p,i&&(c.shadowColor=i,c.shadowBlur=30,c.fillText(a,e,r)),c.fillText(a,e,r),c.restore()};for(let a=0;a<zo;a++){const e=Vt[a%12],r=a*y,m=[...A0[a]],p=a%3===0,i=Math.min(P*.84/m.length,y*.98),u=Math.min(i*.9,y*.72),x=P/2-i*(m.length-1)/2;if(c.save(),c.beginPath(),c.rect(r,0,y,P),c.clip(),p){const g=c.createLinearGradient(0,0,0,P);g.addColorStop(0,ge(e,.7)),g.addColorStop(.5,ge(e,.8)),g.addColorStop(1,ge(e,.55)),c.fillStyle=g,c.fillRect(r+8,8,y-16,P-16),c.strokeStyle="rgba(255,255,255,.8)",c.lineWidth=6,c.strokeRect(r+16,16,y-32,P-32)}else c.fillStyle=ge(e,.07),c.fillRect(r,0,y,P),v(e,()=>{c.beginPath(),c.roundRect(r+16,16,y-32,P-32,26)}),a%3===2&&v(Vt[(a+5)%12],()=>{c.beginPath(),c.roundRect(r+30,30,y-60,P-60,18)});m.forEach((g,l)=>f(g,r+y/2,x+l*i+u*.04,u,p?"#fffaf0":ge(e,1.35),p?void 0:ge(e))),c.restore()}for(let a=0;a<ja;a++){if(a>15){U0(c,a===16,a%3*t/3,P+Math.floor(a/3)*ee.wide,t/3);continue}const e=((h=Et[a])==null?void 0:h.light)||6974064,r=t/3,m=ee.wide,p=a%3*r,i=P+Math.floor(a/3)*m,u=V0[a],x=E0[a];c.save(),c.beginPath(),c.rect(p,i,r,m),c.clip();let g=ge(e,1.35),l=ge(e);if(u==="box"){const U=c.createLinearGradient(p,i,p+r,i);U.addColorStop(0,"#8d958a"),U.addColorStop(.5,"#aab0a2"),U.addColorStop(1,"#7d877a"),c.fillStyle=U,c.fillRect(p+5,i+5,r-10,m-10),c.fillStyle=ge(e,.7),c.fillRect(p+5,i+m-40,r-10,26),g=["#7a1414","#0c6a3c","#123a7a"][a%3],l=void 0}else if(u==="paint"||u==="dead")c.fillStyle=u==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][a%3],c.fillRect(p+5,i+5,r-10,m-10),c.strokeStyle=u==="dead"?"#5a574f":"#b98a3a",c.lineWidth=6,c.strokeRect(p+16,i+16,r-32,m-32),g=u==="dead"?"#8a867a":"#ffd98a",l=void 0;else if(c.fillStyle=ge(e,.06),c.fillRect(p,i,r,m),v(e,()=>{c.beginPath(),c.roundRect(p+18,i+18,r-36,m-36,u==="tube"?60:8)}),u==="bulbs")for(let U=0;U<34;U++){c.fillStyle=U%2?"#fff3b0":ge(e,1.3);for(const M of[32,m-32])c.beginPath(),c.arc(p+34+U*(r-68)/33,i+M,6,0,7),c.fill()}c.save(),c.translate(p+r/2,i+m*(u==="box"?.44:.52)),c.scale(Math.min(1,r*.86/(x.length*m*.5)),1),f(x,0,0,m*.56,g,l),c.restore(),c.globalCompositeOperation="multiply";for(let U=0;U<(u==="dead"?26:9);U++){const M=(U*7919+a*104729)%1e3/1e3,T=(U*3571+a*7307)%1e3/1e3,I=c.createLinearGradient(0,i,0,i+m*(.3+T*.7));I.addColorStop(0,`rgba(70,45,30,${.35+.4*T})`),I.addColorStop(1,"rgba(120,90,70,0)"),c.fillStyle=I,c.fillRect(p+M*r,i,5+T*20,m)}c.restore()}c.save(),c.font=`900 84px ${_o}`,c.textAlign="left",c.fillStyle="#fff";{const a="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";c.translate(0,ee.ticker+50),c.scale(t/c.measureText(a).width,1),c.fillText(a,0,0)}c.restore();const o=oo.from(V);return o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update(),o}function N0(){const t=document.createElement("canvas");t.width=1024,t.height=1536;const s=t.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.lineJoin="round";const y=(c,v,f,o,h,a=6,e=!1,r=_o)=>{s.save(),s.font=`${e?800:700} ${o}px ${r}`;const m=Math.min(1,h/s.measureText(c).width);s.translate(v,f),s.scale(m,1),s.shadowColor="#fff",s.shadowBlur=22,s.strokeStyle=s.fillStyle="rgba(255,255,255,.95)",s.lineWidth=a,e?s.fillText(c,0,0):(s.globalAlpha=.16,s.fillText(c,0,0),s.globalAlpha=1,s.strokeText(c,0,0)),s.restore()},P='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';y("I T O",512,118,200,880,9,!1,P),y("夜は、あなたのもの",512,250,62,900,2,!0),y("N A R U",512,418,190,900,9,!1,P),y("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((c,v)=>{const f=v*256+128,o=[...c],h=690/o.length;s.save(),s.shadowColor="#fff",s.shadowBlur=14,s.strokeStyle="rgba(255,255,255,.8)",s.lineWidth=4,s.strokeRect(f-104,816,208,704),s.lineWidth=1.5,s.strokeRect(f-92,828,184,680),s.restore(),o.forEach((a,e)=>y(a,f,824+h*(e+.5),Math.min(h*.92,158),170,5))});const V=oo.from(t);return V.source.autoGenerateMipmaps=!0,V.source.style.mipmapFilter="linear",V.source.maxAnisotropy=8,V.source.update(),V}const Ut=512,R0=`${pe}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,F0=`${pe}${to}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,bs=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,G0=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,H0=`${pe}${to}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${ko.size}. / ${Ut}.), middle = vec2(${ko.x}., ${ko.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function O0(t,s,y,P,V){const c=()=>lo.create({width:16,height:16,scaleMode:"linear",format:V}),v=c(),f=c(),o=lo.create({width:Ut,height:Ut,scaleMode:"nearest"}),h=new Pt({uPart:Ct()}),a=(i,u,x)=>{const g=new Le;return g.addChild(new Tt({geometry:s,shader:be.from({gl:{vertex:i,fragment:u},resources:x})})),g},e=a(R0,F0,y),r=a(bs,G0,{uReflect:P,part:h}),m=a(bs,H0,y);let p="";return{resources:{...y,uAir:v.source,uShade:o.source},wet:f.source,resize(i,u){v.resize(Math.round(i/8),Math.round(u/8)*4),f.resize(Math.round(i/4),Math.round(u/4)),h.uniforms.uPart.set([1/f.width,1/f.height])},hang(){t.render({container:e,target:v})},draw(){t.render({container:r,target:f})},sun(i){const u=Array.from(i).join();u!==p&&(p=u,y.scene.update(),t.render({container:m,target:o}))},refresh(){p=""},dispose(){for(const i of[e,r,m])i.destroy({children:!0});for(const i of[v,f,o])i.destroy(!0)}}}const Xe=[-27,74,49],zt=[1.5,0,-5],I0=41,Mt=420,ks=11,qt=2600,Oo=64,wo=66;function $0(t,s,y,P,V,c){const v=ya(27),f=La(t0(v),Xe),o=!!t.gl.getExtension("EXT_color_buffer_float"),h=ra(v,Mt,f.counters),a=ia(v),e=L0(),r=Na();s.source.autoGenerateMipmaps=!0,s.source.style.mipmapFilter="linear",s.source.maxAnisotropy=8,s.source.update();for(const{source:k}of[y])k.autoGenerateMipmaps=!0,k.style.mipmapFilter="linear",k.update();const m=k=>lo.create({width:k,height:k,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),p={low:m(512),high:m(256),heights:m(512)},i=k=>{const R=new Le,J=new Le,_=k/ko.size;return J.scale.set(_),J.position.set(78*_,122*_),R.addChild(J),{outer:R,inner:J}},u=i(512),x=i(256),g=(k,R,J=16777215)=>{const _=new St(R);return _.anchor.set(.5),_.blendMode="add",_.tint=Io(J),k.addChild(_),_},l=f.lights.map(k=>{const R=g(k.high?x.inner:u.inner,r.round,k.colour);return R.position.set(k.x,k.z),R.width=R.height=k.r*2,{s:R,light:k}}),U=Ba(Xe),M=U.spills.map(k=>{const R=g(k.high?x.inner:u.inner,r.round,k.colour);return R.position.set(k.x,k.z),R.width=R.height=k.r*2,{s:R,spill:k}}),T=g(u.inner,r.round,15134463),I=g(u.inner,r.round,14543103),q=[16718370,2775807].map(k=>g(u.inner,r.round,k));I.position.set(kt.x,kt.z),I.width=I.height=kt.r*2;const w=Array.from({length:Oo},()=>{const k=g(u.inner,r.beam,16773334);return k.anchor.set(0,.5),k}),C=Array.from({length:Oo},()=>g(u.inner,r.round,16719888)),z=Array.from({length:6},()=>[g(x.inner,r.round,16769716),g(u.inner,r.round,16769716)]),n=i(512);function b(){t.render({container:n.outer,target:p.heights,clearColor:[0,0,0,1]}),p.heights.source.updateMipmaps()}{const{inner:k}=n;for(const{x0:R,x1:J,z0:_,z1:Be,h:je}of f.blocks){const xe=new St(oo.WHITE);xe.position.set(R,_),xe.width=J-R,xe.height=Be-_;const re=Math.round(je/ko.tall*255);xe.tint=re<<16|re<<8|re,k.addChild(xe)}b()}const L=new Pt({uCamera:na(),uEye:Ue(Xe),uFocus:Q(),uSun:Ue(),uSunColour:Ue(),uSkyColour:Ue(),uHaze:gt(),uSignals:gt(),uSize:Ct(),uAhead:Ue(),uTime:Q(),uNight:Q(1),uWet:Q(),uSnow:Q(),uRain:Q(),uWind:Q(),uBlown:Q(),uFlash:Q(),uOpen:Q(1),uNeon:Q(1),uOffice:Q(),uHomes:Q(),uMirror:Q(1),uPuddles:Q(1),uFilms:Q(1),uFairy:Q(),uGrit:Q(.75),uHolo:Q(1),uNocturne:Q(1),uGala:Q(),uSpotFrom:Ue([0,30,0]),uSpotTo:Ue(),uSpot:Q(),uFilm:Ue(),uFilmClip:Ue()}),S=L.uniforms,F=lo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),D=lo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),oe=new la({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),W=O0(t,oe,{uLow:p.low.source,uHigh:p.high.source,uHeights:p.heights.source,scene:L},F.source,o?"rgba16float":"rgba8unorm"),j=W.resources,Y=new fs({colorTextures:[F.source],depth:!0}),ke=new fs({colorTextures:[D.source],depth:!0}),Ie=[],{solid:ve,flipped:ze,twoSided:E,thin:H}=Ra(),G=(k,R,J)=>{const _=new Tt({geometry:k,shader:R,state:J});return _.boundsArea={x:0,y:0,width:1,height:1},Ie.push(k,R),_},$=d0(),X=k=>be.from({gl:{vertex:k,fragment:z0},resources:{...j,uSigns:e.source,uPosters:s.source,uReel:$.texture.source}}),me=X(Ts),Te=G(wt(f),X(vs),ve),ce=Ce(Mt+f.guests.length+f.lurkers.length+bt+ca.length+i0),_e=G(At(Fa(),ce),X($a),ve),ue=[...Ga(),Ha(),Oa()].map(k=>{const R=Ce(Oo);return{list:R,mesh:G(At(k,R),me,ve)}}),so=G(wt(s0()),be.from({gl:{vertex:vs,fragment:w0},resources:{...j,uReflect:F.source,uSmear:W.wet}}),ve),Me=Ce(Mt+f.lurkers.length+Oo+bt+n0),De=G(no(Me),be.from({gl:{vertex:f0,fragment:h0},resources:{scene:L}}),H),Ae=Ce(f.vents.length*ks),Do=G(no(Ae),be.from({gl:{vertex:M0,fragment:q0},resources:j}),H);[...f.vents].sort((k,R)=>k.z-R.z).forEach((k,R)=>{for(let J=0;J<ks;J++)Ae.add(k.x,k.y,k.z,k.size,R*17+J*1.37,k.rise,k.warm,k.rough?2:+k.market)}),Ae.send(Do);const $o=Ce(qt),Mo=G(no($o,!1),be.from({gl:{vertex:S0,fragment:P0},resources:j}),H);for(let k=0;k<qt;k++)$o.add(v(),v(),v(),k%5<2?0:1,0,0,0,0);$o.send(Mo);const Wo=Ce(90),qo=G(no(Wo,!1),be.from({gl:{vertex:C0,fragment:T0},resources:j}),E);for(let k=0;k<90;k++)Wo.add(v(),v(),v(),v(),0,0,0,0);Wo.send(qo);const Bo=Ce(bt),Rt=G(no(Bo,!1),be.from({gl:{vertex:x0,fragment:g0},resources:{scene:L}}),H),Ft=r0(),Gt=N0(),jo=be.from({gl:{vertex:y0,fragment:b0},resources:{scene:L,uFaces:s.source,uHands:y.source,uChef:oo.EMPTY.source,uWords:Gt.source,uDancer:oo.EMPTY.source}}),Ht=G(wt(U),jo,H),So=new Le;So.addChild(Ht);let Ot=!1;const It=qs(async()=>{const{source:k}=await Ss("projections/lucky-kumo.webp");Ot||(k.autoGenerateMipmaps=!0,k.style.mipmapFilter="linear",k.update(),jo.resources.uChef=k,c())},k=>console.warn("Lucky Kumo is away from his drum",k));It.want();let _t=!1;const Ko=a0(({source:k})=>{jo.resources.uDancer=k,_t=!0,c()}),$e=c0({surfaces:X,mesh:G,solid:ve,thin:H,scene:L,ground:u.inner,round:r.round}),Yo=[Te,_e,...ue.map(k=>k.mesh),...$e.solids],Jo=new Le,Po=new Le,Vs=new Le;Po.addChild(...Yo),Jo.addChild(so,qo,De);const Qo=new Le;Qo.addChild(Do,...$e.air,Mo,Rt);const Xo=new Pt({uPixel:Ct(),uFinish:gt([1,1,1,1]),uTime:Q(),uNight:Q(1),uRough:Q()}),We=lo.create({width:16,height:16,scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),Dt=(k,R={})=>{const J=new Tt({geometry:oe,shader:be.from({gl:{vertex:p0,fragment:k},resources:{uScene:D.source,finish:Xo,...R}})}),_=new Le;return _.addChild(J),{sheet:J,root:_}},Zo=Dt(v0),et=Dt(m0,{uSpread:We.source}),{guests:Us,lurkers:$t}=f;let K=0,ot=0,Wt=0,Co,Ne=0,uo=!1,Bt=-100,jt=-1,Kt=0,fo=!1;const ho=[0,0,0],Ls=Array.from({length:3},(k,R)=>({seed:R*53+5,y:21+R*4,x:[-3.5,3.5,-5,4.6][R],way:R%2?1:-1,pace:13+R*2.3}));let qe;const Yt=()=>qe===void 0||qe<wo||!ka(qe)&&qe>ie.leaves?za(K):{avenue:qe>wo+19&&qe<ie.halts+40?2:0,side:qe<wo+15?2:0,walk:0,left:0},tt=(k,R,J)=>{K+=k;const _=Yt();a.step(k,_,R),h.step(k,_,J)};for(const k of h.people)k.shown=Z(k.seed,7)<.9;for(let k=0;k<530;k++)tt(.1,.8,.9);function Re(k,R,J,_=!0){t.render({container:R,target:k,clear:_,clearColor:[...J,1]})}return{draw(k,R){var ls;const{t:J,still:_,hour:Be,day:je,sunset:xe,rain:re,snow:Fe,storm:ao,sea:Jt,mains:Ke,flash:Ns,wants:te,state:Se,red:Qt,pace:Rs}=k,de=1-je-xe*.55,po=da(Be),Ee=_||Co===void 0?0:Math.max(0,Math.min(.1,J-Co))*Rs;Co=J,Wt=0;const st=wa(Be)*(1-.22*re-.3*ao)*.85+.15+(Be>7&&Be<18?.4:0),Xt=Math.min(1.2,po.traffic*Se.trafficLevel),at=ga(Be),se=k.chase,rt=se!==void 0&&se>wo&&se<ie.leaves+7,Zt=rt&&Ee===0&&se>wo+20&&(qe===void 0||se-qe>5);if(qe=se,a.close(rt,Zt),h.alarm(hs(se)),Zt)for(let d=0;d<90;d++)tt(.1,Xt,st);for(let d=Ee;d>0;d-=.034)tt(Math.min(.034,d),Xt,st);const To=Yt(),es=te("unifiedWind")?fa(J,ao,re,Fe):.3+ao*.7;ot=Math.floor(K/7200)>Math.floor((K-Ee)/7200)?0:ot+es*Ee;const it=se===void 0||R?0:ba({t:se-ie.street,length:ie.leaves+9-ie.street},9,7),os=it*it*(3-2*it),{width:nt,height:Ao}=(R==null?void 0:R.target)??t,ts=(R==null?void 0:R.eye)??Xe,Fs=(R==null?void 0:R.rest)??zt.map(d=>d*(1-os)),ss=Se.lowPower?1:Ao<1200?1.25:1,Ge=Math.round(nt*ss),He=Math.round(Ao*ss);(D.width!==Ge||D.height!==He)&&(ke.resize(Ge,He,1),Y.resize(Math.round(Ge/2),Math.round(He/2),1),We.resize(Math.round(Ge/4),Math.round(He/4)),W.resize(Ge,He)),It.want(),S.uAhead.set(Ia(S.uCamera,ts,Fs,(R==null?void 0:R.fov)??I0-11*os,nt/Ao)),S.uEye.set(ts),S.uFocus=te("blur")&&!R?Math.hypot(Xe[0]-zt[0],Xe[1],Xe[2]-zt[2]):0,S.uTime=K%7200,S.uNight=de*(.15+.85*Ke),S.uWet=Math.max(te("puddles")?k.wet:k.wet*.5,re*.8),S.uPuddles=+te("puddles"),S.uRain=re,S.uSnow=Fe,S.uWind=es,S.uBlown=ot,S.uFlash=Ns*+te("lightning"),S.uOpen=at?1:0,S.uNeon=Se.neonLevel*(.35+.65*po.neon)*1.15*(.03+.97*Ke),S.uOffice=po.office*.8*Ke,S.uHomes=po.homes*.72*Ke,S.uFilms=+(te("films")&&!_),S.uFairy=+k.festive;const Pe=S.uGrit=Se.grit,Eo=k.ads&&te("holoAds")?Se.neonLevel*(.22+.78*de)*Ke:0;S.uHolo=Eo;const lt=+te("nocturne")*(1+.9*(1-de))/(.22+.78*de);Ko.update(Eo*lt>.01,!_&&!Se.lowPower),S.uNocturne=_t?lt:0,S.uSignals.set([To.avenue,To.side,To.walk,To.left]);const Vo=Math.max(re*.85,Fe*.7,ao),as=1-Vo,ct=(d,A,O)=>[0,1,2].map(B=>d[B]*(1-je-xe)+A[B]*je+O[B]*xe),Uo=ct([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(d=>d*(1-.35*Vo)*(1+.25*Fe));S.uSkyColour.set(Uo),S.uSun.set(_a(xe>je?[-.72,.34,.52]:[-.52,.78,.36])),S.uSunColour.set(ct([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(d=>d*as*as));const ut=(d,A)=>{if(Qt>0)for(let O=0;O<3;O++)d[O]=d[O]+(A[O]-d[O])*Qt};ut(S.uSkyColour,[.15,.022,.026]),ut(S.uSunColour,[.95,.075,.045]);const Gs=te("haze")?Se.fogLevel:0;S.uHaze.set([...ct([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((d,A)=>d*(1+.3*Vo)+[.03,.034,.052][A]*Jt*de),(.0014-6e-4*je+.0026*re+.002*ao+.0045*Fe+8e-4*xe)*Gs+.024*Jt]),ut(S.uHaze,[.085,.01,.012]);const dt=k.ads&&te("films")&&!_&&!Se.lowPower&&Ke>.5,vo=ha(K).map(d=>({...d,level:dt?d.level:0}));dt?$.play(vo):$.rest(),vo.forEach((d,A)=>{const O=$.ready[d.clip]?d.level:0;ho[A]=dt?ho[A]+Math.max(-Ee/.9,Math.min(Ee/.9,O-ho[A])):0}),S.uFilm.set(ho),S.uFilmClip.set([vo[0].clip,vo[1].clip,vo[2].clip]),Kt=ho.filter(d=>d>0).length;const Hs=S.uNeon,rs=(.12+.88*de)*(.04+.96*Ke);for(const{s:d,light:A}of l){if(A.rough){d.alpha=Pe>.12?A.power/Go*(1+.3*Math.sin(K*11+A.x)+.2*Math.sin(K*17.3+A.z))*(.3+.7*de):0;continue}if(A.pole){const O=.3*Pe,B=A.seed<O+.12*Pe;d.alpha=A.seed<O?0:Math.min(1,A.power*1.35/Go*rs)*(1-.22*Pe)*(B?.4+.5*+(Math.sin(K*29+A.seed*80)>-.2):1);continue}if(A.seed!==void 0&&!A.market&&A.seed*7.31%1<.17*Pe&&A.seed!==.5&&A.seed!==.3){d.alpha=0;continue}{const O=A.seed&&A.seed>.86&&!A.market?.75+.25*Math.sin(K*23+A.seed*90):1;d.alpha=Math.min(1,A.power*1.35/Go*rs*O*(A.market?+at*(.94+.06*Math.sin(K*5+A.seed*60)):A.seed!==void 0?Hs:1))}}for(const{s:d,spill:A}of M)d.alpha=Math.min(1,A.power/Go*Eo*(A.theatre?lt:1)*(.92+.08*Math.sin(K*7+A.seed*60))*(A.seed>.88?.3+.5*+(Math.sin(K*3.1+A.seed*9)>.1):1));ce.clear(),Me.clear(),ue.forEach(d=>d.list.clear());let Lo=0;const Os=te("traffic"),ne=Math.max(de,.5*xe,.45*Vo)*1,ft=(d,A,O,B,ae,Ye=1)=>{const we=w[Lo],Ve=C[Lo];if(!we||!Ve)return;Lo++;const mt=Math.cos(O),xt=-Math.sin(O);we.visible=Ve.visible=ne>.02,we.position.set(d+mt*B/2,A+xt*B/2),we.rotation=Math.atan2(xt,mt),we.width=17,we.height=9.5,we.alpha=.3*ne*Ye,Ve.position.set(d-mt*(B/2+.7),A-xt*(B/2+.7)),Ve.width=Ve.height=5,Ve.alpha=(.05+.26*ae)*ne*Ye};if(Os)for(const d of a.fleet){if(d.away>0)continue;const{x:A,z:O,turn:B}=pa(d),ae=va[d.kind],Ye=d.kind===0&&Z(d.seed,9)<.42?1:d.kind===2?2:0;ue[d.kind].list.add(A,0,O,B,d.seed%997,d.brake,Ye,ne),Me.add(A,0,O,B,ae.long/2+.35,d.kind===3?.5:1.25,.8,0),ft(A,O,B,ae.long,d.brake,d.kind===3?.6:1),Ee&&d.v>6&&Math.abs(O)<4&&K-Bt>15&&(Bt=K,P(Math.sign(A)||1))}if(te("cars")&&!rt)for(const d of Ls){const A=((d.seed*37+K*d.pace)%330-90)*-d.way-60;ue[4].list.add(d.x+Math.sin(K*.3+d.seed)*.6,d.y+Math.sin(K*.5+d.seed)*.5,A,d.way>0?Math.PI/2:-Math.PI/2,d.seed,.7,0,Math.max(.4,ne))}const No=Math.floor(K/78),is=K-No*78,ht=te("cars")&&Pe>.2&&(se===void 0||se<90)&&(_||is<26),mo=_?9:is;if(q.forEach(d=>d.visible=ht),T.visible=ht&&ne>.1,S.uSpot=0,ht){const d=No%2?-1:1,A=d*(62-mo*5.6),O=-4+3*Math.sin(mo*.4),B=25+Math.sin(mo*.7),ae=O+11*Math.sin(mo*.83),Ye=A-d*12+7*Math.sin(mo*.57+1);ue[4].list.add(O,B,A,d>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,ne)),q.forEach((we,Ve)=>{we.position.set(O+(Ve?5:-5),A),we.width=we.height=26,we.alpha=.28*ne*+((K*2.3+Ve*.5)%1>.5)}),T.position.set(ae,Ye),T.width=T.height=10,T.alpha=.62*ne,S.uSpotFrom.set([O,B-.3,A]),S.uSpotTo.set([ae,.1,Ye]),S.uSpot=ne,Ee&&jt!==No&&(jt=No,V(d>0?1:-1))}if(se!==void 0&&se>ie.street&&se<ie.leaves+6&&ne>.1){const{x:d,z:A}=$e.searched(se),O=.13*ne*Math.min(1,se-ie.street,ie.leaves+6-se);T.visible=!0,T.position.set(d,A),T.width=T.height=14,T.alpha=O,S.uSpotFrom.set([-16,34,-20]),S.uSpotTo.set([d,.1,A]),S.uSpot=O}const ro=te("trains")&&po.trains>.03?ma(K):void 0;z.forEach(([d,A],O)=>{const B=ro?ro.way*(ro.along-O*18.2):999;if(d.visible=A.visible=Math.abs(B)<110&&de>.05,!ro)return;const ae=ro.way>0?-38.8:-43.2;ue[5].list.add(B,10.6,ae,ro.way>0?0:Math.PI,O,0,5,ne),d.position.set(B,ae+3),A.position.set(B,ae+6),d.width=A.width=26,d.height=A.height=16,d.alpha=.16*de,A.alpha=.06*de}),S.uSunColour[0]>=.05&&W.sun(S.uSun),Ne=0;for(const d of h.people){if(!d.shown||Z(d.seed,7)>st||(Ne++,!Da(S.uCamera,d.x,1,d.z,4)))continue;const A=d.task==="watch"&&d.v<.3?hs(se):0,O=A===1&&Math.hypot(d.x,d.z)<27,B=A||d.task==="watch"?!1:re>.15?Z(d.seed,21)<.84:Fe>.4?Z(d.seed,21)<.3:!1,ae=.92+.17*Z(d.seed,31);ce.add(d.x,d.z,d.turn,d.phase,d.seed%997,d.v,A===2&&Z(d.seed,61)<.7?-9.4:O?-9.3:+B,ae),Me.add(d.x,0,d.z,d.turn,B?.62:.46,B?.62:.5,.62,0)}const xo=Ft.draw({clock:K,still:_,event:te("gala")?(ls=k.gala)==null?void 0:ls.t:void 0,rain:re,burn:ne,dt:Ee},{walkers:ce,patches:Me,cars:ue[6].list,flashes:Bo,headlamps:ft});Ne+=xo.people,S.uGala=xo.level,h.close(xo.level>0),I.alpha=.4*xo.light,Bo.send(Rt),Ne+=$e.draw(se,K,ne,{walkers:ce,patches:Me,headlamps:ft},k.chaseAftermath,_);for(let d=Lo;d<w.length;d++)w[d].visible=C[d].visible=!1;if(at&&re<.3)for(const{x:d,y:A,z:O,turn:B,seed:ae}of Us)Ne++,ce.add(d,O,B+.12*Math.sin(K*.4+ae),Math.PI,ae,0,0,Math.floor(A)*20+1.4);if(re<.3)for(const{x:d,y:A,z:O,turn:B,seed:ae}of xa(K))Ne++,ce.add(d,O,B,Math.PI,ae,0,0,A*20+.98);$t.forEach((d,A)=>{(A+.5)/$t.length>Pe*.95||re>.5&&A>24||(Ne++,ce.add(d.x,d.z,d.turn+.1*Math.sin(K*.23+d.seed),Math.PI,d.seed,0,0,.98),Me.add(d.x,0,d.z,0,.5,.5,.6,0))}),ce.send(_e),Me.send(De),ue.forEach(d=>d.list.send(d.mesh)),Do.visible=te("steam");const ns=Math.max(re,Fe)*Math.min(1,Se.fallLevel);Mo.visible=ns>.03&&!_,Mo.geometry.instanceCount=Math.max(1,Math.round(qt*Math.min(1,ns*(Fe>re?1:.6+.4*ao))));for(const[d,A]of[[u,p.low],[x,p.high]])t.render({container:d.outer,target:A,clearColor:[0,0,0,0]}),A.source.updateMipmaps();qo.visible=Pe>.1,qo.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*Pe))),Ht.visible=!R&&(Eo>.01||xo.level>0);const{uHaze:pt}=S,Ro=[pt[0],pt[1],pt[2]],vt=te("reflections")||S.uWet>.05,Is=fo&&!vt;if(vt){S.uMirror=-1,S.uSize.set([Ge/2,He/2]),L.update();for(const d of Yo)d.state=ze;Re(Y,Po,Uo),Re(Y,So,Uo,!1),$e.reflection.visible&&!_&&Re(Y,$e.reflection,Uo,!1),F.source.updateMipmaps(),fo=!0}else fo&&(Re(Y,Vs,[0,0,0]),F.source.updateMipmaps(),fo=!1);(vt||Is)&&W.draw(),S.uMirror=1,S.uSize.set([Ge,He]),L.update();for(const d of Yo)d.state=ve;W.hang(),Re(ke,Po,Ro),Re(ke,Jo,Ro,!1),Re(ke,So,Ro,!1),Re(ke,Qo,Ro,!1),D.source.updateMipmaps();const go=Xo.uniforms;go.uPixel.set([1/Ge,1/He]),go.uFinish.set([Se.glowLevel*1.1,te("vignette")?.5:0,te("grain")?.03:0,1+.35*de-.12*xe]),go.uTime=_?0:K%60,go.uNight=de,go.uRough=Math.min(1,Pe*(.35+.65*de)),Xo.update(),Zo.sheet.scale.set(We.width,We.height),t.render({container:Zo.root,target:We}),et.sheet.scale.set(nt,Ao),t.render({container:et.root,clear:!0,...R&&{target:R.target}}),uo=!0},refresh(){b(),W.refresh()},rest(){if($.rest(),Ko.rest(),Ft.rest(),$e.rest(),Co=void 0,uo=!1,++Wt===ua){for(const k of[ke,Y])k.resize(16,16,1);We.resize(16,16),W.resize(64,64),fo=!0}},snapshot:()=>({market:uo,marketPeople:uo?Ne:0,marketFilms:uo?Kt:0}),dispose(){Ot=!0,$.dispose(),Ko.dispose(),So.destroy({children:!0}),Qo.destroy({children:!0}),Gt.destroy(!0),Po.destroy({children:!0}),Jo.destroy({children:!0});for(const{root:k}of[Zo,et])k.destroy({children:!0});W.dispose(),u.outer.destroy({children:!0}),n.outer.destroy({children:!0}),x.outer.destroy({children:!0}),new Set(Ie).forEach(k=>k.destroy()),Y.destroy(),ke.destroy(),F.destroy(!0),D.destroy(!0),We.destroy(!0),oe.destroy(),Object.values(p).forEach(k=>k.destroy(!0)),e.destroy(!0),r.round.destroy(!0),r.beam.destroy(!0)}}}export{$0 as createStreet};
