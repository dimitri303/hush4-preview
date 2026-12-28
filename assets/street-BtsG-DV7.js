const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-CNTPhMWp.js","./index-f4bDsKoR.js","./index-6auu67dg.css","./blaze-BjfkEceq.js","./view-Cde9l7g0.js","./lightning-CH92SChq.js","./vertices-xYaxGZp3.js","./kits-D8xSgBLU.js","./wreck-JO3ifV26.js"])))=>i.map(i=>d[i]);
import{bD as B0,c5 as I0,c_ as b0,c$ as be,d0 as ge,d1 as Co,d2 as po,d3 as Wo,d4 as So,d5 as _o,A as J,d6 as G0,d7 as D0,d8 as Zs,d9 as _0,da as k0,T as vo,D as ds,N as z0,db as M0,dc as q0,dd as W0,de as $0,df as X0,dg as K0,dh as Y0,di as j0,dj as e0,at as he,a8 as uo,dk as Te,aa as J0,dl as Q0,dm as Z0,dn as ea,dp as oa,dq as ta,ap as sa,ar as aa,aK as o0,P as Ue,S as fs,dr as ra,ds as ia,dt as t0,du as ht,dv as na,J as Po,ad as hs,af as wt,b as Be,ax as ps,dw as la,dx as ca,ae as Z,ah as $e,ag as Bo,ai as ua,aP as da,ac as s0,dy as fa,dz as ha,dA as pa,dB as va,dC as ma,dD as xa,dE as ga,dF as wa,dG as ya,dH as ba,dI as ka,dJ as za,dK as Ma,I as qa,dL as Sa,e as Pa,Y as Io,dM as Aa,dN as Ca,dO as Ta,dP as La}from"./index-f4bDsKoR.js";import{s as Ea,d as Va,p as Ua,q as Oa,r as a0,t as Ra,u as Na,v as Ha,w as Fa,A as Ba}from"./view-Cde9l7g0.js";import{A as Yo,M as O,b as Le,m as Ko,H as $o,w as S0,g as Ia,C as r0,a as Ga,I as Da,c as _a,i as Wa,r as $a,d as qo,l as Xa,q as Ka,j as Ya,k as ja,B as ze,E as xo,J as P0,K as Xo,n as Ja,N as Qa,s as Za,o as jt,p as er,v as or,O as tr,P as sr,x as i0,e as ar,u as rr,Q as zo,R as ir,S as nr,T as lr,h as cr,U as ur}from"./vertices-xYaxGZp3.js";import{a as dr}from"./lightning-CH92SChq.js";import"./kits-D8xSgBLU.js";const fr=16.5,hr=[-.36,-.62,.62],pr=1.8,vr=8,mr={cop:{far:[7.6,3,15],up:[.5,-.9,7]},brute:{far:[10.5,4.5,17],up:[.3,-1.4,8]}},xr=.3,n0=-.3,pt=.5,Jt=3,l0=(e,o,i)=>[e[0]+Math.sin(o)*i,e[1],e[2]+Math.cos(o)*i],Qt=([e,o,i],d)=>d<0?e+(e-o)*d:e+(i-e)*d;function Ao(e,o){let i=[0,0,0],d=0;for(let z=0;z<6;z++){const r=Ea(o-z*.06);if(!(r!=null&&r[e]))continue;const{film:x,t:v}=e==="brute"&&r.foe?r.foe:{film:r.film,t:r.t};i=I0(i,x.partAt(e,Va.chest,v)),d++}return d?[i[0]/d,i[1]/d,i[2]/d]:void 0}function gr(e){const o=Ao("cop",e),i=Ao("brute",e);if(!o||!i)return n0;const d=i[0]-o[0],z=i[2]-o[2];if(Math.hypot(d,z)<.5)return n0;const x=Math.atan2(-z*Math.sign(d||1),Math.abs(d));return x*Math.min(1,(Math.PI/2-Math.abs(x))/xr)}const c0=new Map;function wr(e){let o=0,i=0;for(let d=Math.ceil((e-Jt)/pt);d*pt<e+Jt;d++){let z=c0.get(d);z===void 0&&c0.set(d,z=gr(d*pt));const r=1-((d*pt-e)/Jt)**2;o+=z*r,i+=r}return o/i}const yr=4.4,u0=[.46,.9,1.4,1.9,2.4],br=[-1.2,-.8,-.4,0,.4,.8,1.2],kr=(e,o)=>Math.max(...br.map(i=>{const[d,,z]=e(o+i);return u0.filter(r=>Ua([d,z],o+i,r)).length/u0.length*(1-(i/1.25)**2)}));function zr(e,o,{round:i,up:d,near:z}){if(e==="street"){const c=Ao("cop",o),b=Ao("brute",o),a=c&&b?B0(c,b,.5):c??b??[1.2,1.9,-2],[h,,q]=l0([0,0,0],Qt(hr,i),fr),w=h-a[0],p=q-a[2],V=Math.hypot(w,p)||1,C=Math.max(1,vr/V);return{eye:[a[0]+w*C,pr+Math.max(0,d)*3.2,a[2]+p*C],rest:[a[0],a[1]-Math.min(0,d)*2,a[2]],fov:34-17*z}}const r=e==="first"?"cop":e==="second"?"brute":void 0,x=r&&Ao(r,o);if(!x)return;const{far:v,up:t}=mr[r],f=c=>l0(Ao(r,c)??x,wr(c)+Math.PI*i,Qt(v,-z)),[l,,n]=f(o),s=Math.max(.45,x[1]+Qt(t,d));return{eye:[l,s+Math.max(0,yr-s)*kr(f,o),n],rest:x,fov:40}}const to=5527647,gs=1776674,ho={x:24.5,y:10.3,z:19.5};function Mr(e){const o=[],i=[],d=[],z=[],r=[],x=[],v=[],t=(s,c)=>s+(c-s)*e(),f=s=>s[Math.floor(e()*s.length)],l=Yo();return{m:l,random:e,between:t,pick:f,forget:s=>{const c=[o,i,d,z,r,x,v],b=c.map(h=>h.length),a=l.mark();s(),l.back(a),c.forEach((h,q)=>{h.length=b[q]})},lights:o,vents:i,blocks:d,guests:z,lurkers:r,counters:x,hung:v}}const ke={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function qr(e){const o=Yo(),i=[],d=([x,v,t],f,l,n,s,c,b=0)=>{const a=e[0]-x,h=e[2]-t,q=Math.hypot(a,h),w=a/q,p=h/q,V=Math.cos(n),C=Math.sin(n),S=[p,0,-w],R=[-w*C,V,-p*C],U=[w*V,C,p*V],T=(y,k)=>[0,1,2].map(u=>[x,v,t][u]+S[u]*(y-.5)*f+R[u]*k*l+U[u]*b);for(let y=0;y<s;y++)for(let k=0;k<s;k++){const u=y/s,m=(y+1)/s,P=k/s,A=(k+1)/s,H=K=>c[0]+(c[2]-c[0])*K,B=K=>c[1]+(c[3]-c[1])*K;o.quad(T(u,P),T(m,P),T(m,A),T(u,A),[H(u),B(P),H(m),B(A)])}},z=[0,0,1,1],r=(x,v,t,f,l,n,s,c)=>o.use({kind:ke.beam,colour:s,seed:c}).turned([x,v,t],[[f,0],[(f+l)/2,n/2],[l,n]],28);r(38,.1,0,2.2,10,13,16730800,.11),o.use({kind:ke.face,colour:16734900,seed:.11,sway:4}),d([39.5,4,2],25.5,22.6,.5,40,z);for(let x=0;x<4;x++)o.use({kind:ke.word,colour:5955839,seed:.13,extra:x}),d([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],x*.22);i.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),r(-40,.1,0,1.6,6,9,4915160,.37),o.use({kind:ke.hand,colour:8060902,seed:.37,sway:3.5}),d([-40,2.4,0],24,24,.42,32,z);for(let x=0;x<4;x++)o.use({kind:ke.word,colour:16765024,seed:.41,extra:x}),d([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],x*.2);i.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),o.use({kind:ke.chef,colour:16756832,seed:.29,sway:1.6}),d([ho.x,ho.y+2.6,ho.z],9.4,10.4,.38,24,z),r(ho.x,ho.y+2.55,ho.z,1.6,3.4,5,16752704,.29);{const{x,y:v,z:t}=b0,f=16730764;o.use({kind:ke.beam,colour:f,seed:.52,extra:1}).turned([x,v+.7,t],[[1.5,0],[3,6],[4.6,12]],28),o.use({kind:ke.dancer,colour:f,seed:.52}),d([x,v+2,t],11.45,14.5,.38,1,z),i.push({x,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let l=0;l<4;l++)o.use({kind:ke.sky,colour:16770752,seed:l/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([x,v,t,f,l])=>{const n=[5810431,16730736,13623551,10119935][f];for(let s=0;s<5;s++)o.use({kind:ke.word,colour:n,seed:l,extra:s}),d([x,v,t],4.2,12.1,.3,1,[f/4,1,(f+1)/4,800/1536],s*.24);i.push({x,z:t+2,r:12,colour:n,power:.6,seed:l})});for(const x of[0,.5]){const f=[];for(let n=0;n<=30;n++){const s=n/30,c=4.6-s*8.6,b=1.25*Math.sin(Math.PI*Math.min(1,s*.93+.055)**.62)**.85+.05,a=b*1.08,h=b*.82;f.push(Array.from({length:17},(q,w)=>{const p=w/16*Math.PI*2;return[c,Math.cos(p)*a,Math.sin(p)*h]}))}o.use({kind:ke.koi,colour:16740400,seed:x});for(let n=0;n<30;n++)for(let s=0;s<16;s++)o.quad(f[n+1][s],f[n][s],f[n][s+1],f[n+1][s+1],[(n+1)/30,s/16,n/30,(s+1)/16]);o.use({kind:ke.fin,colour:16751200,seed:x});const l=(n,s,c,b)=>{for(let a=0;a<6;a++){const h=(q,w,p)=>[q[0]+(w[0]-q[0])*p,q[1]+(w[1]-q[1])*p,q[2]+(w[2]-q[2])*p];o.quad(h(n,s,a/6),h(n,s,(a+1)/6),h(b,c,(a+1)/6),h(b,c,a/6),[0,a/6,1,(a+1)/6])}};l([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),l([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),l([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const n of[-1,1])l([2.4,-.35,n*.75],[1.4,-.4,n*.8],[-.4,-.7,n*3],[1.3,-.6,n*3.1])}i.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let x=0;x<18;x++)for(const v of[-1,1])o.use({kind:ke.moth,colour:x%3?16765498:7012330,seed:x/18,extra:v}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return o.use({kind:ke.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...o.build(),spills:i}}const mo=12,Sr=18,ne={w:2304,h:2048,tall:768,wide:192,ticker:1920},vs=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],ms=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function Pr({m:e,random:o,between:i,pick:d,lights:z,vents:r,hung:x}){function v(s,c,b,a,h,q=Math.floor(o()*mo)){const w=a*.25,p=o(),V=ms[q%12],C=q/mo,S=[C,ne.tall/ne.h,C+1/mo,0],R=3.1;h==="z"&&x.push({x:s,y:c,z:b,h:a,seed:p,which:q}),e.use({colour:gs}).box([s,c,b],h==="z"?[w+.16,a+.16,.3]:[.3,a+.16,w+.16]),e.use({kind:O.sign,glow:R,seed:p}),h==="z"?e.quad([s-w/2,c-a/2,b+.17],[s+w/2,c-a/2,b+.17],[s+w/2,c+a/2,b+.17],[s-w/2,c+a/2,b+.17],S):e.quad([s-.17,c-a/2,b-w/2],[s-.17,c-a/2,b+w/2],[s-.17,c+a/2,b+w/2],[s-.17,c+a/2,b-w/2],S),z.push({x:h==="z"?s:s-2,z:h==="z"?b+2:b,r:a*1.05+1.5,colour:V,power:.36,high:!0,seed:p},{x:h==="z"?s:s-3,z:h==="z"?b+3:b,r:9,colour:V,power:.28*Math.max(.15,1-c/26),seed:p})}let t=[];const f=()=>{if(!t.length){t=vs.map((s,c)=>c);for(let s=t.length-1;s>0;s--){const c=Math.floor(o()*(s+1));[t[s],t[c]]=[t[c],t[s]]}}return t.pop()};function l(s,c,b){const a=f(),h=vs[a],q=o(),w=4.5,p=a>13,V=(y,k,u)=>c==="z"?[y,k,u]:[u,k,y];e.use({kind:O.shop,colour:h.light||3158840,seed:a+q*.98,glow:1,extra:w}).quad(s(0,0,.1),s(w,0,.1),s(w,3.45,.1),s(0,3.45,.1),[0,0,w,3.45]),e.use({colour:d([3813418,2830390,4861738,3095094]),seed:q}).box(s(-.12,1.9,.2),V(.26,3.8,.4)).box(s(w/2,3.52,.3),V(w+.2,.16,.6));const C=Math.floor(a/3),S=a%3/3,R=(ne.tall+C*ne.wide)/ne.h,U=.22;if(e.use({kind:O.sign,glow:p?.12:2.5,seed:p?.5:q}).quad(s(.05,3.62,.34),s(w-.05,3.62,.34),s(w-.05,4.75,.34-U),s(.05,4.75,.34-U),[S,R+ne.wide/ne.h,S+1/3,R]),h.power){const[y,,k]=s(w/2,0,1.7);z.push({x:y,z:k,r:6.2,colour:h.light,power:h.power,seed:p?.5:q})}const T=(y,k,u,m)=>{for(let P=0;P<=y;P++)e.use({kind:O.lamp,colour:k[P%k.length],glow:5,extra:5,seed:P/6%1}).box(s(w*P/y,u,m),[.15,.15,.15])};if(a===0){for(let m=0;m<5;m++)e.use({kind:O.cloth,colour:9382430,sway:1,seed:o()}).quad(s(.5+m*.72,2.3,.55),s(1.16+m*.72,2.3,.55),s(1.16+m*.72,3.3,.5),s(.5+m*.72,3.3,.5));const[y,k,u]=s(w-.5,5.2,.7);r.push({x:y,y:k,z:u,size:1.7,rise:9,warm:1,market:!1}),e.use({colour:to}).box([y,4.4,u],[.4,1.9,.4])}else if(a===1)T(14,[16765503,16727406,3528447],3.5,.65),T(14,[16727406,3528447,16765503],4.85,.3);else if(a===2)for(let y=0;y<3;y++)e.use({colour:16759088,kind:O.lamp,glow:1.6}).turned(s(.5+y%2*.5+(y===2?-.25:0),y===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(a===3||a===4){const y=a===3?16722474:2817930,k=s(w-.4,5.9,1);for(const u of[[1.7,.55],[.55,1.7]])e.use({kind:O.lamp,colour:y,glow:3.4,extra:a===3?6:0,seed:q}).box(k,c==="z"?[u[0],u[1],.3]:[.3,u[1],u[0]]);z.push({x:k[0],z:k[2],r:4.5,colour:y,power:.5,seed:q})}else if(a===6)for(let y=0;y<11;y++){const k=.4+y%4*.9+i(-.1,.1),u=Math.floor(y/4)*.72,m=s(k+(u?.3:0),u+.36,1.1+i(-.1,.15));e.use({colour:d([3878696,5592666,2500395]),seed:o()}).box(m,[.8,.68,.7],b);const P=(A,H)=>s(k+(u?.3:0)+A,u+.36+H,1.62);e.use({kind:O.shop,colour:8038655,seed:16+o()*.98,glow:1,extra:.6}).quad(P(-.3,-.22),P(.3,-.22),P(.3,.24),P(-.3,.24),[0,0,.6,.46])}else if(a===7){const y=s(w/2,6.6,1.2),k=1.25;for(let u=0;u<26;u++){const m=u/26*Math.PI*2,P=16*Math.sin(m)**3/16,A=(13*Math.cos(m)-5*Math.cos(2*m)-2*Math.cos(3*m)-Math.cos(4*m))/16;e.use({kind:O.lamp,colour:16726662,glow:5.5,extra:5,seed:u/13%1}).box(c==="z"?[y[0]+P*k,y[1]+A*k,y[2]]:[y[0],y[1]+A*k,y[2]+P*k],[.2,.2,.2])}z.push({x:y[0],z:y[2],r:6,colour:16726662,power:.7,seed:q})}else if(a===8)for(let y=0;y<6;y++)e.use({colour:12109e3,seed:o()}).box(s(.6+y%3*.95,.22+Math.floor(y/3)*.4,1),V(.85,.38,.6),0).use({kind:O.goods,colour:9417924,seed:o()*.9,glow:.5}).box(s(.6+y%3*.95,.43+Math.floor(y/3)*.4,1),V(.7,.06,.46));else if(a===12){const y=s(.35,1.5,.65);e.use({kind:O.lamp,colour:16777215,glow:2,extra:7}).turned(y,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([y[0],y[1]+1.5,y[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(a===13)for(let y=0;y<3;y++)e.use({colour:4863268}).box(s(1+y*1.2,.5,1),V(1,1,.5)).use({kind:O.goods,colour:d([9058858,3824250,10127962]),seed:o()*.9,glow:.3}).box(s(1+y*1.2,1.03,1),V(.9,.1,.42))}function n(s,c,b,a){e.use({kind:O.poster,glow:1.9,seed:a,extra:1}).quad(s,c,[c[0],c[1]+b,c[2]],[s[0],s[1]+b,s[2]],[0,1,1,0]);const h=-(c[2]-s[2]),q=c[0]-s[0],w=Math.hypot(h,q)||1;e.use({colour:to});for(let p=0;p<=4;p++){const V=p/4;e.wire([s[0]+(c[0]-s[0])*V,s[1]-.3,s[2]+(c[2]-s[2])*V],[s[0]+(c[0]-s[0])*V-q/w*0,s[1]-1.6,s[2]+(c[2]-s[2])*V],.07)}z.push({x:(s[0]+c[0])/2-h/w*-4,z:(s[2]+c[2])/2+q/w*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:v,shopFront:l,poster:n}}const Ar=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function Cr(e){const{m:o,random:i,between:d,pick:z,forget:r,lights:x,vents:v,blocks:t,guests:f}=e,{hanging:l,shopFront:n,poster:s}=Pr(e);function c(a,h,q,w,p,V){const C=h-a,S=w-q;o.use({kind:O.roof,colour:z([4934997,5722959,4147022,5917253]),seed:i()}).quad([a,p,w],[h,p,w],[h,p,q],[a,p,q],[0,0,C,S]),o.use({colour:6973290,seed:.3});for(const y of[q+.15,w-.15])o.box([(a+h)/2,p+.45,y],[C,.9,.3]);for(const y of[a+.15,h-.15])o.box([y,p+.45,(q+w)/2],[.3,.9,S-.6]);if(V)return;const R=a+C*d(.2,.8),U=q+2.6;o.use({colour:7828076,seed:.5}).box([R,p+1.4,U],[3.2,2.8,3.2]).use({colour:2830390}).box([R,p+1.1,U+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:O.lamp}).box([R,p+2.45,U+1.7],[.5,.16,.16]),x.push({x:R,z:U+2.6,r:3.6,colour:16761466,power:.5,high:!0});const T=Math.max(1,Math.floor(S/8));for(let y=0;y<T;y++){const k=q+S*(y+.62)/T,u=Math.floor(d(2,Math.min(7,C/2)));for(let m=0;m<u;m++){const P=a+1.6+m*1.75;if(P>h-1.4)break;o.use({colour:10132638,seed:i()}).box([P,p+.65,k],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:i()}).turned([P,p+1.21,k],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([a+C*.5,p+.22,k+1.1],[C*.8,.16,.16]).box([a+C*.5,p+.22,k+1.4],[C*.8,.1,.1])}if(i()<.55){const y=h-2.6,k=w-2.8;o.use({colour:10259316,seed:i()}).turned([y,p+1.5,k],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:to});for(const[u,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([y+u*.85,p+.75,k+m*.85],[.12,1.5,.12])}if(i()<.6){const y=a+C*.3,k=q+S*.3,u=d(4,9);o.use({colour:to}).wire([y,p,k],[y,p+u,k],.06),o.box([y,p+u/2,k],[.12,u,.12]).use({colour:16722464,kind:O.lamp,glow:5,seed:.77,extra:2}).box([y,p+u,k],[.28,.28,.28])}if(i()<.5){const y=q+S*.5,k=a+1.5,u=Math.min(h-1.5,k+7);o.use({colour:to}).box([k,p+1.1,y],[.08,2.2,.08]).box([u,p+1.1,y],[.08,2.2,.08]).wire([k,p+2.1,y],[u,p+2.1,y],.025);for(let m=k+.5;m<u-.6;m+=.95)o.use({colour:z([14210248,9348792,12085852,13218410,5991306]),kind:O.cloth,sway:1,extra:3}).quad([m,p+1.05,y],[m+.7,p+1.05,y],[m+.7,p+2.1,y],[m,p+2.1,y]).quad([m+.7,p+1.05,y-.02],[m,p+1.05,y-.02],[m,p+2.1,y-.02],[m+.7,p+2.1,y-.02])}i()<.5&&v.push({x:a+C*.7,y:p+1.4,z:q+S*.4,size:1.6,rise:5,warm:.1,market:!1})}function b(a,h,q,w,p,V=Math.floor(i()*4),C=!0,S=0,R=!1){const U=i(),T=z(Ar);t.push({x0:a,x1:h,z0:q,z1:w,h:p});const y=(k,u)=>{const m=Math.hypot(u[0]-k[0],u[2]-k[2]);o.use({kind:O.facade,colour:T,seed:V+U*.98,glow:C?1:0,extra:m}).quad([k[0],0,k[2]],[u[0],0,u[2]],[u[0],p,u[2]],[k[0],p,k[2]],[0,0,m,p])};if(y([a+S,0,w],[h,0,w]),y([a,0,q],[a,0,w-S]),S&&y([a,0,w-S],[a+S,0,w]),y([h,0,w],[h,0,q]),y([h,0,q],[a,0,q]),S?o.use({kind:O.roof,colour:4934997,seed:.4}).quad([a+S,p,w],[h,p,w],[h,p,q],[a+S,p,q],[0,0,9,9]).quad([a,p,w-S],[a+S,p,w],[a+S,p,q],[a,p,q],[0,0,9,9]):c(a,h,q,w,p,R),V===0)for(let k=7.2;k<p-2;k+=3.2)for(const[u,m,P,A]of[[a+1,w,h-1,w],[a,q+1,a,w-1]]){const H=m===A,B=H?P-u:A-m,K=(u+P)/2,Y=(m+A)/2;o.use({colour:T,seed:U}).box(H?[K,k-.1,Y+.6]:[K-.6,k-.1,Y],H?[B,.2,1.2]:[1.2,.2,B]),o.use({colour:9277588,seed:U}).box(H?[K,k+.5,Y+1.17]:[K-1.17,k+.5,Y],H?[B,1,.07]:[.07,1,B]);for(let X=1.5;X<B-1;X+=d(2.4,6)){const I=H?[u+X,k+.4,Y+.7]:[K-.7,k+.4,m+X];i()<.5?o.use({colour:11053220}).box(I,[.8,.75,.8]):o.use({colour:z([13156528,9348792,12085852,5991306,13214282]),kind:O.cloth,sway:1,extra:3}).box([I[0],k+1.25,I[2]],H?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let k=4.4;k<p;k+=V===2?3.2:6.4)o.use({colour:T,seed:U}).box([(a+S+h)/2,k,w+.12],[h-a-S,.3,.3]).box([a-.12,k,(q+w-S)/2],[.3,.3,w-q-S]);if(C){if(p>14&&(w<0&&w>-30&&(l(a+S+1.3,d(9,p-7),w+1,d(6,9),"z"),h-a>12&&l(h-1.4,d(9,p-6),w+1,d(5,8),"z")),a>0))for(let k=q+2;k<w-S-1;k+=d(5,9))l(a-1.1,d(7.5,Math.min(p-5,22)),k,d(4,8),"x");if(w<0&&w>-30)for(let k=a+S+.2;k<h-4.4;k+=4.8)n((u,m,P)=>[k+u,m,w+P],"z",0);if(a>0&&a<20&&w>-30)for(let k=q+.3;k<w-S-4.4;k+=4.8)n((u,m,P)=>[a-P,m,k+u],"x",-Math.PI/2);if(p>12)for(let k=0;k<5;k++){const u=d(5.2,8.5),m=w+.22;o.use({colour:789777});let P=[a+S,u,m];for(let A=a+S+3;A<h;A+=3){const H=[A,u+d(-.35,.35),m];o.wire(P,H,.035),P=H}}o.use({colour:4014406,seed:U}).box([h-.5,p/2,w+.18],[.22,p,.22]).box([a-.18,p/2,w-S-.6],[.22,p,.22])}}b(be,34,-34,-ge,31,1,!0,8);{const h=[be-.3,8,-ge-8.1],q=[be+7.8,8,-ge+.4];s(h,q,5.1,0),s([h[0],8+6.4,h[2]],[q[0],8+6.4,q[2]],5.1,3),s([h[0],8+12.8,h[2]],[q[0],8+12.8,q[2]],5.1,5)}b(35,50,-33,-ge,22,0),b(51,66,-35,-ge,28,2),b(67,90,-34,-ge,19,3),b(be,33,-68,-48,26,3),b(34,56,-70,-48,38,1,!1),b(57,84,-70,-48,30,2,!1),b(be,36,-94,-69,40,2),b(37,66,-100,-72,48,1,!1),b(be,40,-150,-96,52,1,!1),r(()=>b(-32,-be,-33,-ge,24,3)),b(-47,-33,-33,-ge,32,0),b(-66,-48,-34,-ge,21,2),b(-34,-be,-66,-48,34,1),b(-60,-35,-68,-48,26,0,!1),b(-38,-be,-94,-68,30,3),b(-70,-39,-98,-70,44,2,!1),b(-44,-be,-150,-97,46,1,!1),b(-31,-be,ge,27,11,3,!1,0,!0),b(-46,-32,ge,29,14.5,0,!1),b(-32,-be,28,46,9,2,!1),b(-70,-47,ge,40,12,3,!1),b(be,32,ge,26,8.5,3,!0,0,!0),b(33,47,ge,28,13,0),b(48,70,ge,30,10,2),b(be,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const V of[-29.5,-18.5])for(const C of[19,26])o.use({colour:3812386}).box([V,11+1.6,C],[.14,3.2,.14]);for(let V=0;V<=4;V++){const C=19+7*V/4;for(let S=0;S<=12;S++){const R=S/12,U=.55*Math.sin(R*Math.PI);o.use({colour:16758629,glow:5,kind:O.lamp,seed:i(),sway:.4}).turned([-29.5+(-18.5- -29.5)*R,11+3.05-U,C],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:gs}).wire([-29.5,11+3.2,C],[(-29.5+-18.5)/2,11+2.68,C],.015).wire([(-29.5+-18.5)/2,11+2.68,C],[-18.5,11+3.2,C],.015)}for(let V=0;V<6;V++){const C=-27.9+V%3*3.9,S=19+1.8+Math.floor(V/3)*3.4;o.use({colour:9067064}).turned([C,11+.8,S],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([C,11+.5,S],[.1,.7,.1]);for(const R of[-1,1])o.use({colour:3025452}).box([C+R*.85,11+.45,S],[.42,.5,.42]);for(const R of[-1,1])i()<.8&&f.push({x:C+R*.8,y:11+.2,z:S+d(-.3,.3),turn:R>0?Math.PI:0,seed:Math.floor(i()*900)});o.use({colour:16765066,glow:4,kind:O.lamp}).box([C,11+.95,S],[.1,.14,.1])}x.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function Tr({m:e,random:o,between:i,pick:d,lights:z}){{e.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),e.use({colour:10264485,kind:O.gloss});for(const t of[-2.9,-1.5,1.5,2.9])e.box([0,10.4+.12,-41+t],[260,.12,.1]);for(let t=-96;t<=96;t+=16)e.use({colour:7171955,seed:.6}).box([t,10.4/2-.5,-41],[1.7,10.4-1,2.4]),e.use({colour:to}).box([t+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([t+8,10.4+5,-41],[.14,.14,8.6]);for(let t=-14;t<=14;t+=7)e.use({colour:16769712,glow:4,kind:O.lamp}).box([t,10.4-1.32,-41+3.6],[1.6,.1,.2]),z.push({x:t,z:-39,r:7,colour:16765338,power:.6})}const r=(x,v,t,f,l=!0)=>{const n=o();e.use({colour:3948614}).box([x,3.6,v],[.16,7.2,.16]).box([x+t*.9,7.15,v+f*.9],[Math.abs(t)*1.9+.1,.1,Math.abs(f)*1.9+.1]),e.use({colour:l?16767400:13624575,glow:6,kind:O.lamp,extra:8,seed:n}).box([x+t*1.6,7.05,v+f*1.6],[Math.abs(t)*.7+.28,.09,Math.abs(f)*.7+.28]),z.push({x:x+t*2,z:v+f*2,r:11,colour:l?16763276:11850495,power:.62,seed:n,pole:!0})};for(const x of[-84,-66,-50,-30,-18,18,30,42])for(const v of[-1,1])r(v*(po+.5),x,-v,0);for(const x of[-60,-44,-28,28,44,60])for(const v of[-1,1])r(x,v*(Wo+.4),0,-v,!1);for(const[x,v]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const t=x*(po+.7),f=v*(Wo+.7);e.use({colour:3159098}).box([t,3,f],[.18,6,.18]).box([t-x*1.8,5.9,f],[3.6,.12,.12]).box([t,5.4,f-v*1.2],[.12,.12,2.4]),e.use({colour:1316378}).box([t-x*3,5.9,f],[1.35,.46,.3]).box([t,5.4,f-v*2.1],[.3,.46,1.35]).box([t,2.9,f],[.4,.8,.4]),z.push({x:x*5.5,z:v*4.6,r:13,colour:16767144,power:.62});for(let l=0;l<3;l++)e.use({kind:O.lamp,colour:[2490288,16758058,16723748][l],glow:7,extra:10+l}).box([t-x*3+(l-1)*.42,6,f],[.34,.36,.36]),e.use({kind:O.lamp,colour:[2490288,16758058,16723748][l],glow:7,extra:13+l}).box([t,5.5,f-v*2.1+(l-1)*.42],[.36,.36,.34]);for(let l=0;l<2;l++)e.use({kind:O.lamp,colour:[2490288,16723748][l],glow:7,extra:16+l}).box([t,2.7+l*.36,f],[.44,.3,.44])}e.use({colour:789777});for(const x of[18,-18])for(let v=0;v<3;v++){let t=[x,8.4+v*.5,46];for(const f of[30,14,-14,-30]){const l=[x,8.4+v*.5,f],n=[x,7.8+v*.5,(t[2]+f)/2];e.wire(t,n,.03).wire(n,l,.03),t=l}}for(const x of[-90,-78,-60,-26,24,36])for(const v of[-1,1]){const t=v*(po+1.3),f=i(4.2,5.6);e.use({colour:3877922}).box([t,f*.35,x],[.24,f*.7,.24]).use({colour:2762274}).box([t,.06,x],[1.5,.1,1.5]);for(let l=0;l<9;l++){const n=l*2.4,s=i(.2,1.1),c=i(.75,1.25);e.use({kind:O.leaf,colour:d([5008188,6060606,4020794]),seed:o(),sway:.7}).turned([t+Math.cos(n)*s,f*.6+i(0,1.6),x+Math.sin(n)*s],[[.05,-c],[c*.8,-c*.55],[c,0],[c*.75,c*.55],[.03,c*.95]],7)}}}function Lr({m:e,random:o,between:i,pick:d,lights:z,vents:r,lurkers:x}){for(const[t,f,l]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let n=0;n<2;n++){const s=t+(l?0:n*1.15),c=f+(l?n*1.15:0);e.use({colour:n?13225684:11545130}).box([s,.95,c],[1.05,1.9,.8]).use({colour:n?12576511:16773336,glow:3,kind:O.goods,seed:40+n}).quad([s-.45,.7,c+.42],[s+.45,.7,c+.42],[s+.45,1.75,c+.42],[s-.45,1.75,c+.42],[0,0,2.4,1.6]),z.push({x:s,z:c+1.3,r:3.6,colour:14085375,power:.7})}for(let t=0;t<14;t++){const f=(t%2?1:-1)*(po+.9),l=t<7?-36+t*.75:20+t*.75;e.use({colour:d([10104880,3359311,11580600])}).box([f,.55,l],[1.5,.06,.06]).use({colour:1118742});for(const n of[-.55,.55])e.box([f+n,.33,l],[.62,.62,.05])}for(const[t,f]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])r.push({x:t,y:.1,z:f,size:2,rise:8,warm:0,market:!1});const v=(t,f)=>{for(let l=0;l<7;l++){const n=i(.28,.55);e.use({colour:d([1052948,1381916,1845794,2302762]),kind:l%3?O.gloss:O.plain,extra:24,seed:o()}).turned([t+i(-.9,.9),0,f+i(-.5,.5)],[[n*.8,0],[n,n*.4],[n*.8,n],[n*.2,n*1.3],[.08,n*1.6]],7)}for(let l=0;l<3;l++)e.use({colour:d([8018741,7033142]),extra:24,seed:o()}).box([t+i(-1.2,1.2),.2,f+i(-.7,.7)],[i(.5,.9),.4,i(.4,.7)],o()*3)};for(const[t,f]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])v(t,f);for(const[t,f]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){e.use({colour:4860956,extra:24,seed:.1}).turned([t,0,f],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),e.use({kind:O.lamp,colour:16742944,glow:9,extra:9,seed:o()}).turned([t,.8,f],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),z.push({x:t,z:f,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),r.push({x:t,y:1.6,z:f,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let l=0;l<4;l++){const n=l*1.7+o(),s=i(1,1.4);x.push({x:t+Math.cos(n)*s,y:0,z:f+Math.sin(n)*s,turn:Math.PI-n+Math.PI*2,seed:Math.floor(o()*900)})}}for(let t=0;t<26;t++){const f=t%2,l=f?i(19,68):i(-60,-19),n={x:l,y:0,z:-12.35,turn:-Math.PI/2+i(-.7,.7),seed:Math.floor(o()*900)};(l>0||l<Co.x0-1)&&x.push(n)}for(const[t,f]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])r.push({x:t,y:.2,z:f,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:t,y:f,z:l}=ho;for(const[n,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.use({colour:2829876}).box([t+n*2,f-.9,l+s*2],[.3,1.8,.3]).wire([t+n*2,f-1.8,l+s*2],[t-n*2,f,l+s*2],.05);e.use({colour:1921352,kind:O.gloss,extra:3}).turned([t,f,l],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([t,f+2,l],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),e.use({kind:O.ticker,colour:16753962,glow:5}).turned([t,f+.4,l],[[3.62,0],[3.62,1.6]],48),e.use({kind:O.lamp,colour:16760944,glow:3,extra:0}).turned([t,f+2.5,l],[[1.9,0],[1.9,.08],[1.6,.1]],30),z.push({x:t-3,z:l+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function Er({m:e,random:o,between:i,pick:d,forget:z,lights:r,vents:x,counters:v}){function t(n,s,c,b,a){const h={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[b],q=Math.cos(h),w=Math.sin(h),p=(U,T,y)=>[n+U*q+y*w,T,s-U*w+y*q],V=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][a%7],C=c/2;e.use({colour:5914412,seed:.2}).box(p(0,.5,.55),[c*.94,1,.7],h).use({colour:3352095}).box(p(0,.9,-.95),[c*.94,1.8,.16],h);for(const U of[-C,C])for(const T of[-1,1])e.use({colour:2893346}).box(p(U*.97,1.3,T),[.09,2.6,.09],h);e.use({kind:O.goods,colour:d([14251819,13187374,14201404,9416255,14727562]),seed:a+o()*.9,glow:.7}).quad(p(-C*.92,1.03,.88),p(C*.92,1.03,.88),p(C*.92,1.03,.22),p(-C*.92,1.03,.22),[0,0,c,.66]),e.use({kind:O.cloth,colour:V,seed:o(),sway:.35,extra:1}).quad(p(-C*1.06,2.35,1.5),p(C*1.06,2.35,1.5),p(C*1.06,3.02,0),p(-C*1.06,3.02,0),[0,0,c,1]).quad(p(C*1.06,2.5,-1.25),p(-C*1.06,2.5,-1.25),p(-C*1.06,3.02,0),p(C*1.06,3.02,0),[0,0,c,1]),e.use({kind:O.cloth,colour:V,seed:o(),sway:1,extra:1}).quad(p(-C*1.06,1.98,1.52),p(C*1.06,1.98,1.52),p(C*1.06,2.36,1.5),p(-C*1.06,2.36,1.5),[0,0,c,.3]),e.use({colour:16764810,glow:6,kind:O.lamp,extra:3,seed:o()}).box(p(0,2.2,.75),[c*.7,.07,.09],h);for(const U of[-C,C])e.use({colour:a%3?16730662:16756816,glow:3.6,kind:O.lamp,extra:3,seed:o(),sway:1}).turned(p(U*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[S,,R]=p(0,0,1.3);if(r.push({x:S,z:R,r:5.2,colour:a%3?16751178:16757860,power:1.5,market:!0,seed:o()}),a%2===0){const[U,,T]=p(i(-C*.5,C*.5),0,.4);x.push({x:U,y:1.6,z:T,size:1.5,rise:8,warm:1,market:!0}),e.use({colour:16734748,glow:3.4,kind:O.lamp,extra:4,seed:o()}).box([U,1.06,T],[.7,.06,.4],h)}for(let U=0;U<3;U++)if(o()<.6){const T=p(-C*.7+U*C*.7,.24,1.75);e.use({colour:d([11549230,3108782,13676608])}).turned([T[0],0,T[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const U=p(C+.55,.3,-.5);e.use({colour:d([8018741,4156298])}).box(U,[.7,.6,.5],h+i(-.3,.3)).use({colour:d([13187374,9416255,14251819]),kind:O.goods,seed:o()}).box([U[0],.62,U[2]],[.58,.08,.4],h)}for(const U of[-.3,.3]){const[T,,y]=p(U*c,0,2.2);v.push([T,y,h+Math.PI/2+Math.PI])}}const f=n=>n();let l=0;for(let n=-20;n>-37;n-=5)n<-28&&t(15.2,n,3.9,"left",l),t(-15.2,n,3.9,"right",l++);for(let n=17;n<42;n+=5)l++,n%3===1&&t(13.6,n,3.9,"left",l),t(-15.2,n,3.9,"right",l++);for(let n=22;n<62;n+=5.2)l++,l%3===0&&t(n,-9.9,4.1,"near",l),t(n+1.4,11.6,4.1,"far",l++);for(let n=-22;n>-62;n-=5.2)l++,l%3===0&&(n>Co.x0-2.5?z:f)(()=>t(n,-9.9,4.1,"near",l)),t(n-1,11.6,4.1,"far",l++);for(let n=-58;n<=58;n+=7.4)if(Math.abs(n)>17){e.use({colour:gs});const s=+(n>Co.x0&&n<Co.x1);for(let c=s;c<8;c++){const b=q=>6.6-1.5*Math.sin(q*Math.PI),a=c/8,h=(c+1)/8;e.wire([n,b(a),-12.5+25*a],[n,b(h),-12.5+25*h],.02)}for(let c=1;c<12;c++){const b=c/12,a=-12.5+25*b;(c<=s?z:f)(()=>e.use({colour:(c+Math.round(n))%3?16732456:16759648,glow:3.4,kind:O.lamp,extra:3,seed:o(),sway:1}).turned([n,6-1.5*Math.sin(b*Math.PI),a],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}r.push({x:n,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:n,z:5,r:9,colour:16744512,power:.5,market:!0})}}const Ve={x:-47,z:-13,cell:3.2,ground:4.4,left:.32,wide:2.56,foot:.19,tall:2.18},Zt=[[3,6],[2,7],[1,5],[2,8],[3,8]],Vr=[16726570,16761146,3858282,3837183,16734896];function Ur({m:e,lights:o}){const i=([f,l])=>({x:Ve.x+Ve.cell*f+Ve.left,y:Ve.ground+Ve.cell*l+Ve.foot});Zt.forEach((f,l)=>{const{x:n,y:s}=i(f),c=Ve.z+.05,{wide:b,tall:a}=Ve;e.use({kind:O.home,seed:l,extra:b}).quad([n,s,c],[n+b,s,c],[n+b,s+a,c],[n,s+a,c],[0,0,b,a]),e.use({colour:3814188}).box([n+b/2,s-.06,c+.1],[b+.2,.1,.3])});const{x:d,y:z}=i(Zt[3]),r=i(Zt[4]).x+Ve.wide,x=z+Ve.tall+.12,v=Ve.z+.16,t=34;for(let f=0;f<=t;f++)e.use({kind:O.home,colour:Vr[f%5],glow:4,seed:6,extra:f/6%1}).box([d+(r-d)*f/t,x-.16*Math.abs(Math.sin(f/t*Math.PI*4)),v],[.11,.13,.11]);Or(e),o.push({x:(So.x0+So.x1)/2,z:(So.z0+So.z1)/2,r:7,colour:15771903,power:.55,high:!0,garden:!0})}function Or(e){const{x0:o,x1:i,z0:d,z1:z,roof:r,beds:x}=So,v=r+1.7,t=r+2.7,f=(d+z)/2,l={kind:O.home,seed:5},n={colour:14212312},s=(c,b,a)=>e.use(l).quad(c,b,[b[0],a,b[2]],[c[0],a,c[2]]);s([o,r,z],[i,r,z],v),s([i,r,d],[o,r,d],v),s([o,r,d],[o,r,z],v),s([i,r,z],[i,r,d],v),e.quad([o,v,z],[i,v,z],[i,t,f],[o,t,f]).quad([i,v,d],[o,v,d],[o,t,f],[i,t,f]),e.quad([o,v,d],[o,v,z],[o,t,f],[o,t,f]).quad([i,v,z],[i,v,d],[i,t,f],[i,t,f]),e.use(n).box([(o+i)/2,t,f],[i-o+.2,.1,.12]);for(const c of[d,z])e.box([(o+i)/2,v,c],[i-o+.1,.09,.09]).box([(o+i)/2,r+.16,c],[i-o+.1,.32,.1]);for(let c=0;c<=5;c++){const b=o+(i-o)*c/5;for(const a of[d,z])e.box([b,r+.85,a],[.07,1.7,.07]).wire([b,v+.03,a],[b,t+.03,f],.035)}for(const c of[o,i])e.wire([c,r+.02,f],[c,t,f],.035);x.forEach(([c,b],a)=>{e.use({colour:7033142}).box([c,r+.28,b],[2.3,.56,1.2]).use({colour:2102799}).box([c,r+.55,b],[2.1,.06,1]);for(let h=0;h<8;h++)e.use({kind:O.leaf,colour:[6064702,8034888,4156998,9067114][(a+(h>>2))%4],seed:(a*8+h)*.083%1,sway:.15}).turned([c-.84+h%4*.56,r+.58,b+(h<4?-.24:.24)],[[.16,0],[.25,.16],[.17,.34+.07*(h*3%4)],[.02,.46+.07*(h*3%4)]],7)}),e.use({colour:3824250}).turned([o-.7,r,z-.5],[[.4,0],[.42,1],[.36,1]],12)}const Rr=7628634,Mo=9865329,vt=9070132,d0=16760424,f0=16751164,es=16732030,h0=27;function Nr({m:e,lights:o,vents:i,blocks:d}){const{x0:z,x1:r,z0:x,z1:v,door:t}=Co,f=8,l=v-5.5,n=(u=Rr,m=.4)=>e.use({colour:u,seed:m}),s=(u,m,P=1.5,A=d0)=>e.use({kind:O.lamp,colour:A,glow:P}).box(u,m);d.push({x0:z,x1:r,z0:x,z1:l,h:14.5},{x0:z,x1:r,z0:l,z1:v,h:15.5},{x0:t-4.7,x1:t+4.7,z0:l,z1:v,h:18.5},{x0:z+2,x1:r-2,z0:x,z1:x+5,h:19.5});const c=(u,m,P,A,H,B,K=f0)=>{e.use({colour:1511951,seed:.1}).box([u,(m+P)/2,H],[A+.08,P-m,.1]);for(let Y=m+B/2,X=0;Y<P;Y+=B,X++){const I=J(Math.round(u*100),X);e.use({kind:O.lamp,colour:K,glow:I<.14?.05:.22+.42*I*(1.25-.5*(Y-m)/(P-m))}).box([u,Y,H+.05],[A,B-.13,.06])}},b=[[f,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[u,m,P]of b){const A=5.5+P,H=v+P-A/2;n().box([t,m/2,H],[u*2,m,A]),n(Mo,.7).box([t,m+.2,H+.1],[u*2+.5,.4,A+.3]).box([t,m-1,H+.08],[u*2+.16,.22,A+.1]),e.use({colour:4867648,kind:O.roof,seed:.3}).quad([t-u+.4,m+.42,v+P-.3],[t+u-.4,m+.42,v+P-.3],[t+u-.4,m+.42,l+.4],[t-u+.4,m+.42,l+.4],[0,0,u*2,5]),s([t,m+.06,v+P+.3],[u*2+.5,.09,.08])}for(const u of[-1,1]){for(let m=0;m<4;m++){const P=t+u*(4.95+m*1);n(Mo,.6).box([P,10.6,v+.28],[.26,10.4,.56]).box([P,15.95,v+.28],[.34,.5,.66]),m!==3&&c(P+u*.5,7.2,14.4,.5,v+.03,1.2)}for(const m of[2.75,4.45])n(Mo,.6).box([t+u*m,12.6,v+.75],[.3,13,.6]).box([t+u*m,19.3,v+.75],[.4,.6,.7]);c(t+u*3.6,7.4,16.8,.9,v+.48,1.34),o.push({x:t+u*6.2,z:v+1.6,r:7,colour:16754002,power:.8,high:!0}),e.use({colour:vt,kind:O.gloss}).box([t+u*7.1,2,v+.1],[1.5,2.5,.2]),e.use({kind:O.lamp,colour:es,glow:.5}).box([t+u*7.1,2,v+.2],[1.2,2.2,.06])}for(let u=-2;u<=2;u++)c(t+u*.74,7.6,18.2-Math.abs(u)*1.1,.58,v+.93,.9+Math.abs(u)*.22,u?Math.abs(u)>1?12868138:f0:es),n(Mo,.6).box([t+u*.74+.37,12.6-Math.abs(u)*.4,v+1],[.1,10.6,.2]);for(let u=-4;u<=4;u++){const m=u*.3,P=2.3-Math.abs(u)*.16,A=(H,B)=>[t+Math.sin(m)*H+Math.cos(m)*B,21.4+Math.cos(m)*H,v+.7];e.use({kind:O.lamp,colour:d0,glow:2.8}).quad(A(.5,-.07),A(.5,.07),A(P,.11),A(P,-.11)).quad(A(.5,.07),A(.5,-.07),A(P,-.11),A(P,.11))}o.push({x:t,z:v+2.4,r:8,colour:16747104,power:.6,high:!0});const a=6.4,h=v+3.2,q=4.2,w=5.7,p=u=>u/3,V=(ne.tall+5*ne.wide)/ne.h,C=ne.wide/ne.h;e.use({colour:3807774,seed:.2}).box([t,(q+w)/2,v+1.6],[a*2,w-q,3.2]).use({colour:vt,kind:O.gloss}).box([t,w+.06,v+1.62],[a*2+.3,.14,3.4]).box([t,q-.04,v+1.62],[a*2+.3,.1,3.4]),e.use({kind:O.sign,glow:.8,seed:.5}).quad([t-5.9,q+.28,h+.03],[t+5.9,q+.28,h+.03],[t+5.9,w-.24,h+.03],[t-5.9,w-.24,h+.03],[p(2),V+C*.54,1,V+C*.06]);for(let u=0;u<=32;u++)for(const m of[q+.1,w-.06])e.use({kind:O.lamp,colour:16768922,glow:5,extra:5,seed:u/4%1}).box([t-a+u*a/16,m,h+.1],[.16,.16,.14]);for(const u of[-1,1])for(let m=0;m<8;m++)e.use({kind:O.lamp,colour:16768922,glow:5,extra:5,seed:m/4%1}).box([t+u*(a+.06),w-.06,h-m*.42],[.14,.16,.16]);e.use({kind:O.sign,glow:2.5,seed:.5}).quad([t-5.6,w+.25,h-.35],[t+5.6,w+.25,h-.35],[t+5.6,w+2.7,h-1.35],[t-5.6,w+2.7,h-1.35],[p(1),V+C,p(2),V]),e.use({colour:to});for(const u of[-4.5,-1.5,1.5,4.5])e.wire([t+u,w+.1,h-1.7],[t+u,w+2.2,h-1.25],.05);for(let u=-3;u<=3;u++)e.use({kind:O.lamp,colour:16761468,glow:1.7}).box([t+u*1.5,1.5,v+.04],[1.24,2.9,.1]),e.use({colour:vt,kind:O.gloss}).box([t+u*1.5+.75,1.6,v+.12],[.18,3.2,.24]);for(const u of[-1,1])e.use({colour:Mo,seed:.5}).turned([t+u*5.6,0,h-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),o.push({x:t+u*3.4,z:h-.6,r:6.5,colour:16761468,power:1});o.push({x:t,z:-7.6,r:8,colour:16758904,power:.9}),e.use({colour:5376018,seed:.35}).box([t,.05,(v+_o.kerb)/2],[_o.half*2,.08,_o.kerb-v]).box([t-3.35,.045,_o.kerb-.7],[3.4,.08,1.4]);const S=u=>u.forEach(([m,P],A)=>{e.use({colour:14263361,kind:O.gloss,extra:h0}).turned([m,0,P],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const H=u[A+1];if(!H)return;const B=[(m+H[0])/2,.62,(P+H[1])/2];e.use({colour:11735594,extra:h0}).wire([m,.9,P],B,.035).wire(B,[H[0],.9,H[1]],.035)});S([[t+2,-12.3],[t+2,-10.8],[t+2,-9.3],[t+2,-7.6]]),S([[t-2,-12.3],[t-2,-10.8],[t-2,-9.1],[t-3.6,-9.1],[t-5.2,-9.1]]);const R=10,U=x+5,T=13.2,y=2.6,k=(u,m=0)=>{const P=(u/R-.5)*2;return[t+P*(f-.2),T+y*Math.cos(P*Math.PI/2)+m]};n(8746851).box([t,T/2,(U+l)/2],[f*2,T,l-U]);for(let u=0;u<R;u++){const[m,P]=k(u),[A,H]=k(u+1);e.use({colour:u%2?4157282:3629911,seed:.3+u*.05}).quad([m,P,l],[A,H,l],[A,H,U],[m,P,U]);for(let B=U+.2;B<l;B+=2.4){const[K,Y]=k(u,.07),[X,I]=k(u+1,.07);e.use({colour:vt,kind:O.gloss}).quad([K,Y,B+.2],[X,I,B+.2],[X,I,B],[K,Y,B])}}n(7300442).box([t,9.75,x+2.5],[f*2-4,19.5,5]).use({colour:4934997,kind:O.roof,seed:.6}).quad([t-5.8,19.53,x+4.8],[t+5.8,19.53,x+4.8],[t+5.8,19.53,x+.2],[t-5.8,19.53,x+.2],[0,0,12,5]),n(Mo,.7).box([t,19.7,x+4.95],[f*2-3.8,.5,.3]);for(const u of[-3.6,0,3.6])e.use({colour:9211536,seed:.5}).box([t+u,20.1,x+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([t+u,20.66,x+2.4],[[.6,0],[.58,.03],[.01,.03]],12);i.push({x:t+3.6,y:20.8,z:x+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:u,y:m,z:P}=b0;e.use({colour:2303276,kind:O.gloss,extra:3}).turned([u,m-.9,P],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),e.use({kind:O.lamp,colour:es,glow:4}).turned([u,m-.34,P],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([u,m+.52,P],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const u of[-1,1])for(const m of[-14.6,-16.8])e.use({colour:to}).turned([t+u*7,15.9,m],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function Hr(e){const o=Mr(e);Cr(o),Tr(o),Er(o),Lr(o),Nr(o),Ur(o);const{m:i,lurkers:d,lights:z,vents:r,blocks:x,counters:v,guests:t,hung:f}=o;return{...i.build(),lurkers:d,lights:z,vents:r,blocks:x,counters:v,guests:t,hung:f}}const Fr=()=>Yo().use({kind:O.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build(),os=14256668,mt=9409948,Br=855312,ts=10122312,ss={kind:O.lamp,colour:16751144,glow:9,extra:2},as={kind:O.lamp,colour:15922943,glow:7},rs={kind:O.gloss,colour:724500,extra:2},Fe=e=>({kind:O.gloss,colour:e,extra:3}),is=(e,o,i,d,z)=>{for(const r of[-1,1])e.use({kind:O.lamp,colour:16773590,glow:9,extra:20}).box([i,d,r*z],[.1,.18,.32]).use({kind:O.lamp,colour:16718866,glow:5,extra:21}).box([o,d,r*z],[.1,.16,.3])},xt=(e,o,i,d=.42)=>{e.use({colour:Br});for(const z of o)for(const r of[-1,1])e.box([z,d,r*i],[d*1.8,d*1.9,.26])},p0=(e,o,i,d)=>{for(const z of[d*.55,d])for(const r of[-1,1])e.box([0,z,r*i/2],[o,.06,.06]).box([r*o/2,z,0],[.06,.06,i]);for(const z of[-1,1])for(const r of[-1,1])e.box([z*o/2,d/2,r*i/2],[.07,d,.07])},Ir=(e,o,i,d)=>o.forEach(([z,r,x],v)=>e.use({kind:O.leaf,colour:d[v%d.length],seed:v*.137%1}).turned([z,r,x],[[.04,-i*.8],[i*.85,-i*.4],[i,0],[i*.7,i*.5],[.03,i*.8]],7)),Gr={lorry(e){e.use({colour:2369324}).box([-.2,.62,0],[6.4,.3,1.9]).use(Fe(os)).box([2.5,1.35,0],[1.5,1.6,2.05]).box([-1.1,.98,0],[4.9,.42,2.05]),e.use(rs).box([2.62,1.62,0],[1.32,.62,2.09]).box([3.2,1.62,0],[.16,.66,1.8]).use({colour:15262418}).box([-1.1,.98,0],[4.94,.12,2.09]),e.use(Fe(12155164)).box([.7,1.5,.62],[1.3,.62,.7]).box([.7,1.5,-.62],[1.3,.62,.7]).box([-2.9,1.42,0],[.9,.46,1.8]),e.use({colour:mt}).turned([-.9,1.18,0],[[.55,0],[.55,.3],[.34,.42],[.34,.95],[.01,.97]],12),e.use(ss).turned([2.3,2.16,0],[[.17,0],[.17,.22],[.01,.3]],8).box([-3.3,1.72,.8],[.16,.14,.2]).box([-3.3,1.72,-.8],[.16,.14,.2]),is(e,-3.42,3.28,.86,.74),xt(e,[-2.1,2.2],.92)},boom(e){e.use(Fe(os)).box([2.5,0,0],[5,.36,.32]).use({colour:1842722}).box([2.5,.19,0],[4.8,.03,.12]).use({colour:mt}).box([.9,-.32,0],[1.7,.14,.14])},arm(e){e.use({colour:15262418}).box([2.5,0,0],[5,.24,.2]).use({colour:1842722}).box([4.9,0,0],[.22,.34,.34])},basket(e){e.use({colour:3948614}).box([0,.02,0],[1.3,.1,.95]).use(Fe(os)),p0(e,1.3,.95,1.05);for(const o of[-1,1])e.box([0,.3,o*.47],[1.3,.5,.04]).box([o*.65,.3,0],[.04,.5,.95]);e.use(as).box([-.5,1.18,-.4],[.24,.16,.12])},cone(e){e.use({colour:1842722}).box([0,.03,0],[.44,.06,.44]).use({colour:16734740}).turned([0,.05,0],[[.17,0],[.12,.24]],9).turned([0,.43,0],[[.075,0],[.03,.3],[.01,.31]],9).use({colour:15330543}).turned([0,.29,0],[[.12,0],[.075,.14]],9)},sweeper(e){e.use(Fe(13225158)).box([-.5,.98,0],[2,1.16,1.36]).use(Fe(3112283)).box([-.5,.72,0],[2.04,.3,1.4]).box([.95,1,0],[1,.9,1.3]),e.use(rs).box([.98,1.62,0],[.96,.62,1.24]).use(Fe(13225158)).box([.95,1.97,0],[1.04,.08,1.32]).use({colour:3356477}).box([1.5,.3,0],[.5,.16,1.5]),e.use(ss).turned([.7,2.02,0],[[.15,0],[.15,.2],[.01,.28]],8),is(e,-1.52,1.48,.92,.48),xt(e,[-1,.95],.62,.3)},brush(e){e.use({colour:2829876}).turned([0,.18,0],[[.16,0],[.16,.12],[.01,.14]],10).use({colour:12094010});for(let o=0;o<9;o++){const i=o/9*Math.PI*2;e.box([Math.cos(i)*.3,.1,-Math.sin(i)*.3],[.5,.12,.1],i)}},light(e){e.use({colour:2829876}).box([0,1,0],[.07,2,.07]);for(const o of[0,2.1,4.2])e.wire([0,.9,0],[Math.cos(o)*.6,0,Math.sin(o)*.6],.03);e.box([0,2.05,0],[.16,.4,.9]).use(as).box([.09,2.05,0],[.04,.32,.8])},cradle(e){e.use({colour:4869717}).box([0,.02,0],[6.4,.1,.8]).use({colour:12765132}),p0(e,6.4,.8,1.1),e.use(Fe(3108782)).box([0,.3,.42],[6.4,.5,.04]).use({colour:2829876}).box([-3.05,.8,0],[.3,.6,.5]).box([3.05,.8,0],[.3,.6,.5]),e.use(as).box([-2.2,1.2,-.36],[.4,.14,.1]).box([2.2,1.2,-.36],[.4,.14,.1]).use({colour:14210248}).turned([.2,.08,.1],[[.13,0],[.16,.3]],8)},ropes(e){e.use({colour:10133672});for(const o of[-3.05,3.05])e.wire([o,0,0],[o,26,0],.025)},broom(e){e.use({colour:ts}).wire([-.42,1.15,0],[.16,.1,0],.025).use({colour:11042876}).box([.2,.07,0],[.14,.14,.62])},leaves(e){e.use({colour:7031330,kind:O.leaf,seed:.3}).turned([0,0,0],[[.42,0],[.32,.1],[.02,.17]],9).use({colour:9071146,kind:O.leaf,seed:.7}).turned([.3,0,.2],[[.26,0],[.18,.08],[.02,.11]],7)},cart(e){e.use({colour:3112283}).box([0,.75,0],[1.1,.8,.8]).use({colour:1921344}).box([0,1.17,0],[1.2,.08,.9]).use({colour:mt}).box([-.75,1,0],[.4,.05,.7]),xt(e,[.2],.44,.24)},van(e){e.use(Fe(14276300)).box([2,1.12,0],[1.3,1.3,1.9]).box([-.7,1.4,0],[4.1,1.9,1.96]).use({colour:2906696}).box([-.7,1.1,0],[4.12,.34,1.99]),e.use(rs).box([2.22,1.55,0],[.96,.5,1.94]).use({kind:O.lamp,colour:16767392,glow:1.6}).box([-2.76,1.4,0],[.04,1.6,1.7]).use({colour:ts}).box([-2.79,.8,.3],[.03,.4,.9]),e.use(Fe(14276300));for(const o of[-1,1])e.box([-3.15,1.4,o*1],[.8,1.8,.05]);is(e,-2.78,2.68,.72,.72),xt(e,[-1.9,1.75],.9,.36)},crate(e){e.use({colour:ts}).box([0,.17,0],[.62,.34,.42]).use({kind:O.leaf,colour:7313982,seed:.2}).turned([-.12,.3,0],[[.17,0],[.15,.1],[.02,.16]],7).use({kind:O.leaf,colour:11818284,seed:.6}).turned([.15,.3,.02],[[.15,0],[.13,.09],[.02,.14]],7)},bough(e){e.use({colour:3877922}).box([-1.5,.22,0],[2,.26,.26],.1).box([.1,.3,-.25],[1.6,.2,.2],.35).box([-.1,.34,.35],[1.5,.16,.16],-.5).use({colour:11898204}).box([-2.5,.22,.1],[.06,.24,.24],.1),Ir(e,[[.5,.5,.5],[.9,.55,-.6],[1.5,.5,0],[.2,.45,-.9],[1.3,.45,.9],[2.1,.35,-.4],[-.3,.5,.8],[1.9,.3,.6]],.72,[5008188,6060606,4020794])},logs(e){e.use({colour:4864042});for(const[o,i,d]of[[0,.16,-.34],[.04,.16,0],[-.03,.16,.34],[.02,.45,-.17],[0,.45,.17]])e.box([o,i,d],[1.1,.28,.28]).use({colour:12622440}).box([o+.56,i,d],[.02,.24,.24]).box([o-.56,i,d],[.02,.24,.24]).use({colour:4864042});e.use({colour:11043408}).box([1.1,.015,.4],[.9,.03,.7],.4)},barrier(e){for(let o=0;o<6;o++)e.use({colour:o%2?15330543:12724766}).box([-1+o*.4,.85,0],[.4,.22,.05]);e.use({colour:mt});for(const o of[-.95,.95])e.box([o,.45,0],[.05,.9,.05]).box([o,.03,0],[.08,.06,.6]);e.use(ss).box([-.95,1.03,0],[.14,.16,.1])},glass(e){for(let o=0;o<16;o++){const i=o*2.4,d=.35*Math.sqrt(o);e.use({kind:O.gloss,colour:[12576511,16771488,14212578][o%3],extra:2}).box([Math.cos(i)*d,.02,Math.sin(i)*d],[.1+o%3*.05,.03,.08],i)}}};function Dr({h:e,seed:o,which:i}){const d=e*.25,z=Yo(),r=i/mo,x=[r,ne.tall/ne.h,r+1/mo,0];return z.use({colour:1776674}).box([0,0,0],[d+.16,e+.16,.3]).use({kind:O.sign,glow:3.1,seed:o}),z.quad([-d/2,-e/2,.17],[d/2,-e/2,.17],[d/2,e/2,.17],[-d/2,e/2,.17],x).build()}const _r=()=>Object.entries(Gr).map(([e,o])=>{const i=Yo();return o(i),[e,i.build()]}),Wr=16,$r=40,Xr=12,Kr=16,Yr={lorry:[3.6,1.3],sweeper:[1.8,.95],van:[3,1.3],cart:[.8,.7],bough:[2.2,1.2],logs:[.8,.8],cone:[.35,.35],barrier:[1.2,.4],light:[.5,.5],crate:[.4,.35]},fe={x:12.4,z:-22.6,turn:2.5};function jr({hung:e,mesh:o,shader:i,solid:d,low:z,high:r,lamp:x,range:v}){const t=e.filter(({x:S,y:R,seed:U})=>S>20&&S<46&&R<18&&U*7.31%1>.18&&U<.74),f=new Map(_r().map(([S,R])=>{const U=Le(Kr);return[S,{list:U,mesh:o(Ko(R,U),i,d)}]})),l=Le(1),n={list:l,mesh:o(Ko(Dr(t[0]),l),i,d)},s=[...f.values(),n],c=[z,r].map(S=>Array.from({length:Xr},()=>x(S,16777215))),b=[];let a=[0,-1],h,q=!1;const w=new Map;function p(S,R,U,T){if(!R){w.delete(S);return}const y=w.get(S),k=U-R.t;return(y===void 0||T||Math.abs(k-y)>90)&&w.set(S,Math.round(k*100)/100),{...R,t:U-w.get(S)}}function V(S,{broken:R,crew:U,remains:T,since:y},{clock:k,still:u}){const m=t[0],P=U&&Zs(U,k,m,u),A=(P==null?void 0:P.lift)??0,{list:H}=n,B=m.h*.25,K=!!U&&U.t>U.length*.52,Y=R&&A<.3,X=P&&A>.98;if(P&&(S.workers.push(...P.work.workers),S.things.push(...P.work.things),S.lamps.push(...P.work.lamps),S.sparks.push(...P.work.sparks)),R&&!X&&!(P&&!P.here&&U.t>U.length/2)){h=[[m.x-B/2-.2,m.y-m.h/2-.2,m.z-.3],[m.x+B/2+.2,m.y+m.h/2+.2,m.z+.3]];const I=P==null?void 0:P.work.things.find(({name:ee})=>ee==="basket");if(Y?H.add(m.x+.3,B/2+m.h*.1,-10.9,.16,0,1.36,0,0):I&&H.add(I.x-.9-B/2,Math.max(m.h/2+.3,I.y+m.h*.1),I.z-.2,0,0,0,0,0),a=[m.seed,Y&&!u&&!U&&J(Math.floor(k*11),341)<.07?.3:.02],Y&&(S.things.push({name:"glass",x:m.x+.4,y:0,z:-9.5,turn:1}),!u&&!U&&J(Math.floor(k/3),342)<.4)){const ee=J(Math.floor(k*15),343)*.8;S.sparks.push({x:m.x,y:m.y-m.h*.3,z:m.z+.3,power:ee}),S.lamps.push({x:m.x,z:m.z+3,r:8,colour:12113151,power:ee*.7,high:!0})}}else P&&R&&(a=[m.seed,P.level]);if((R&&Y||P!=null&&P.here)&&b.push({x:m.x,z:-9.8,r:3.4}),R&&!K?S.things.push({name:"bough",x:fe.x,y:0,z:fe.z,turn:fe.turn}):S.things.push({name:"logs",x:fe.x+1.6,y:0,z:fe.z-.4,turn:.5}),b.push({x:fe.x,z:fe.z,r:2.6}),U&&U.t>24&&U.length-U.t>20){const I=u?0:Math.sin(k*3.1)*.05;S.workers.push({x:fe.x+(K?1.2:2.1),y:0,z:fe.z+1.4+I,turn:K?.6:2.3,seed:841,gone:0,walking:!1,pose:1}),S.things.push({name:"light",x:fe.x+2.4,y:0,z:fe.z-2.4,turn:3.6}),S.lamps.push({x:fe.x+.6,z:fe.z-.4,r:7,colour:15266047,power:.6})}if((U||T||y>30)&&S.things.push({name:"barrier",x:fe.x-.6,y:0,z:fe.z+2.9,turn:.15}),U||T)for(const[I,ee]of[[-2.3,1.7],[2.9,1.9],[3.1,-1.7]])S.things.push({name:"cone",x:fe.x+I,y:0,z:fe.z+ee,turn:I})}function C(S,R,{x:U,z:T,r:y,colour:k,power:u},m){const P=c[S][R];P&&(P.visible=u>.01,P.position.set(U,T),P.width=P.height=y*2,P.tint=$o(k),P.alpha=Math.min(1,u*1.35/v*m))}return{solids:s.map(({mesh:S})=>S),taken:b,get mend(){return a},get hole(){return h},get onRails(){return q},draw(S,{walkers:R,patches:U,flashes:T}){const{clock:y,still:k,burn:u,dim:m,evening:P,dark:A,damage:H}=S,B=[],K=S.shift&&Object.fromEntries(["mender","sweeper","rail","cradle","broom","van"].flatMap(oe=>{const Q=p(oe,S.shift[oe],y,k);return Q?[[oe,Q]]:[]})),Y=p("crew",H==null?void 0:H.crew,y,k),X=H&&{...H,crew:Y};for(const{list:oe}of s)oe.clear();for(const oe of c)for(const Q of oe)Q.visible=!1;if(b.length=0,a=[0,-1],h=void 0,q=!1,K){B.push(...G0(K,y,k)),q=!!K.rail;const oe=t[D0(P,t.length)];if(A&&(a=[oe.seed,.02]),K.mender&&!(X!=null&&X.crew)){const Q=Zs(K.mender,y,oe,k);B.push(Q.work),a=[oe.seed,Q.level],Q.here&&b.push({x:oe.x,z:-9.8,r:3.2})}}if(X){const oe=_0();B.push(oe),V(oe,X,S)}let I=0;const ee=[0,0];for(const{workers:oe,things:Q,lamps:Oe,sparks:Pe}of B){for(const{x:L,y:F,z:G,turn:W,seed:ae,gone:ve,walking:re,pose:Ie}of oe)I++,R.add(L,G,W,re?ve*4.4:Math.PI,ae,re?1.1:0,-10-.1*Ie,Math.round(F*10)*2+.98),F<.2&&U.add(L,0,G,0,.46,.5,.62,0);for(const L of Q)this.put(L,u,U);for(const L of Oe){const F=L.high?1:0;C(F,ee[F]++,L,m)}for(const{x:L,y:F,z:G,power:W}of Pe)T.add(L,F,G,W*.8,0,0,0,0)}for(const{list:oe,mesh:Q}of s)oe.send(Q);return I},put({name:S,x:R,y:U,z:T,turn:y,lean:k=0,out:u=0},m,P){const A=f.get(S);if(!A)throw new Error(`Nobody has a ${S}`);A.list.add(R,U,T,y,u,k,0,m);const H=U<.2&&Yr[S];H&&P.add(R,0,T,y,...H,.75,0)}}}function Jr(e){let o,i,d,z=-1,r=!1;const x=n=>(n.source.autoGenerateMipmaps=!0,n.source.style.mipmapFilter="linear",n.source.update(),n),v=document.createElement("canvas");v.width=480,v.height=608;const t=v.getContext("2d"),f=()=>{document.hidden&&(o==null||o.rest())};document.addEventListener("visibilitychange",f);const l=ds(async()=>{const n=await z0("projections/cirque-nocturne.webp");r||(d=x(n),i||e(d))},n=>console.warn("The trapeze is empty tonight",n));return{update(n,s){if(n&&!d&&l.want(),!n||!s){o==null||o.rest();return}o??(o=k0(M0("projections/cirque-nocturne.mp4"))),document.hidden||o.run();const c=o.picture,b=c?Math.floor(c.currentTime*24):z;!c||b===z||(z=b,t.drawImage(c,0,0),!(!i&&!t.getImageData(180,200,120,120).data.some((a,h)=>h%4===0&&a>60))&&(i?i.source.update():e(i=x(vo.from(v,!0)))))},rest(){o==null||o.rest()},dispose(){r=!0,document.removeEventListener("visibilitychange",f),o==null||o.dispose(),i==null||i.destroy(!0)}}}const ns=q0.length+12;function Qr(){let e,o=0;return{draw({clock:i,still:d,event:z,rain:r,burn:x,dt:v},{walkers:t,patches:f,cars:l,flashes:n,headlamps:s}){if(n.clear(),z===void 0?e=void 0:(e===void 0||d)&&(e=i-z),e===void 0||i-e>W0)return o=0,{level:0,light:o,people:0};const c=i-e,b=(p,V)=>f.add(p,0,V,0,.46,.5,.62,0);let a=0,h=0,q=0;const w=d?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:$0(i,e);for(const p of w){l.add(p.x,0,p.z,p.turn,7,p.brake,0,x),f.add(p.x,0,p.z,p.turn,3.6,1.3,.8,0),s(p.x,p.z,p.turn,6.6,p.brake);for(const V of X0(p))a++,V.posing?q=1:q=Math.max(q,.5),t.add(V.x,V.z,V.turn,V.gone*4.4,V.seed,V.walking?.85:0,-V.wears,1.02),b(V.x,V.z)}return q0.forEach((p,V)=>{const C=K0(V,c);if(!C)return;const S=r>.15&&!p.camera&&J(p.seed,21)<.5,R=p.camera&&!C.walking;a++;const U=C.walking||d?0:.06*Math.sin(i*1.7+p.seed);t.add(C.x,C.z,C.turn+U,C.walking?C.gone*4.4:Math.PI,p.seed,C.walking?1.3:0,S?1:R?-5:0,.92+.16*J(p.seed,31)),b(C.x,C.z);const T=R&&!d?Y0(V,i,q):0;T>.01&&(n.add(C.x+.4*Math.cos(C.turn),1.72,C.z-.4*Math.sin(C.turn),T,0,0,0,0),h+=T)}),o+=(Math.min(1,h*.3)-o)*Math.min(1,v*9),{level:d?1:j0(c),light:o,people:a}},rest(){e=void 0}}}const ls={x:Co.door,z:_o.kerb-2.4,r:8},Zr=16,e1=36,v0={icecream:5,police:4.6,bike:2.2,wagon:6},o1={robber:0,police:1,robot:2,scoop:3},m0=e=>1+Math.floor(J(e,3)*3);function t1({surfaces:e,mesh:o,solid:i,thin:d,scene:z,ground:r,round:x}){const v=e(S0),t=(T,y,k=v)=>{const u=Le(y);return{list:u,mesh:o(Ko(T,u),k,i)}},f=Ia(),l=r0.slice(0,4).map((T,y)=>t(f[y],[1,8,2,1][y])),n=t(Ga(),1),s=t(Da(),1),c=t(_a(),1),b=t($a(),2,e(Wa)),a=[...l,n,s,c,b],h=(T,y,k)=>({list:T,mesh:o(qo(T),Ue.from({gl:{vertex:y,fragment:k},resources:{scene:z}}),d)}),q=h(Le(260),ja,Ya),w=h(Le(70),Ka,Xa),p=T=>{const y=new fs(x);return y.anchor.set(.5),y.blendMode="add",y.tint=$o(T),y.visible=!1,r.addChild(y),y},V=Array.from({length:12},()=>[p(16718370),p(2775807)]),C=Array.from({length:24},()=>p(16777215)),S=[...V.flat(),...C],R=(T,y,k,u,m)=>{T&&(T.visible=m>.01,T.position.set(y,k),T.width=T.height=u,T.alpha=Math.min(1,m))},U=()=>{for(const T of S)T.visible=!1};return{solids:a.map(T=>T.mesh),air:[q.mesh,w.mesh],reflection:w.mesh,draw(T,y,k,{walkers:u,patches:m,headlamps:P},A=-1,H=!1){for(const{list:L}of[...a,q,w])L.clear();U();const B=()=>{for(const{list:L,mesh:F}of[...a,q,w])L.send(F)},K=T===void 0?ra(A):T>Te.t?Math.min(1,(T-Te.t)/4):0;if(K>0)for(let L=0;L<14;L++){const F=(y*.19+L/14)%1;q.list.add(Te.x+(J(L,91)-.5)*3+F*2,.2+F*5,Te.z+(J(L,92)-.5)*3,.6+F*1.7,0,.17*K*Math.sin(Math.PI*F),L+99,0)}if(T===void 0)return B(),0;e0(T).forEach(({kind:L,x:F,z:G,turn:W,brake:ae,beacon:ve,seed:re},Ie)=>{l[r0.indexOf(L)].list.add(F,0,G,W,re,ae,3,Math.max(.4,k)),m.add(F,0,G,W,v0[L]/2+.35,L==="bike"?.5:1.3,.8,0),P(F,G,W,v0[L],ae,.2);const Me=.5+.5*Math.sin((y*1.5+re*.37)*Math.PI*2),so=(ve&&L!=="icecream"?.36:0)*(.25+.75*k),[me,jo]=V[Ie]??[];if(R(me,F-1.5,G,21,so*(1-Me)),R(jo,F+1.5,G,21,so*Me),T>he.street+3&&T<he.crash+2.5&&ve&&ae>.5&&L!=="wagon")for(let Xe=0;Xe<5;Xe++){const Ge=(y*.9+Xe*.2+re*.13)%1;q.list.add(F-Math.cos(W)*(1.6+Ge),.4+Ge*1.5,G+Math.sin(W)*(1.6+Ge),.5+1.7*Ge,0,.26*(1-Ge)*Math.min(1,he.crash+2.5-T),re+Xe,0)}});const X=J0(T);X&&n.list.add(X.x,X.y,X.z,X.turn,1,0,6,X.tip);const I=Q0(T);I&&(s.list.add(I.x,I.y-.38,I.z,I.turn,1,0,7,I.size),R(C[22],I.x,I.z,5,.1),m.add(I.x,0,I.z,0,.6*I.size,.6*I.size,.6,0));const ee=ia(T);ee&&(c.list.add(ee.x,ee.y,ee.z,ee.turn,2,0,3,1),R(C[23],ee.x,ee.z,26,.4*k));let oe=0;for(const{who:L,x:F,y:G,z:W,turn:ae,pose:ve,step:re,pace:Ie,size:Me,seed:so}of Z0(T)){const me=Math.round(G*10)*2+Me;oe++,L==="robot"?b.list.add(F,W,ae,re,so,Ie,-8-ve*.1,me):u.add(F,W,ae,re,so,Ie,L==="lady"?2:-(L==="police"?6:7)-ve*.1,me),m.add(F,0,W,0,L==="robot"?1:.5,L==="robot"?1:.5,G>3?.2:.65,0)}let Q=0;for(const{head:L,tail:F,side:G,heavy:W}of ea(T)){if(G==="scoop"){q.list.add(...L,.3,0,1,m0(L[2]-L[0]>0?1:2),1);continue}w.list.add(...L,W?.69:.34,...F,o1[G]+(W?4:0));const ae=Q<14?C[Q++]:void 0;ae&&(ae.tint=$o(o0[G]),R(ae,L[0],L[2],W?13:7,W?.6:.32))}oa(t0,T).forEach(({at:L,side:F,age:G})=>{F==="scoop"&&q.list.add(L[0],Math.max(.12,L[1]-G*G*5),L[2],.3+.12*Math.min(1,G*5),0,Math.min(1,(ta-G)/2),m0(L[0]*7),1)});for(const L of sa(t0,T,H)){const F=aa[L.side];if(L.tail)w.list.add(...L.at,L.radius*1.4*Math.sqrt(L.power),...L.tail,F+8);else if(q.list.add(...L.at,L.radius,1,L.power,F,4),Q<22){const G=C[Q++];G.tint=$o(o0[L.side]),R(G,L.at[0],L.at[2],L.radius*9,L.power*.72)}}const Oe=T-he.crash;if(!H&&Oe>=0&&Oe<1.3){for(let L=0;L<18;L++){const F=(J(L,113)-.5)*2.1+uo.turn,G=2+J(L,114)*6,W=ae=>[uo.x-Math.cos(F)*ae*G,Math.max(.07,.2+ae*(2+J(L,115)*3)-4.9*ae*ae),uo.z+Math.sin(F)*ae*G];w.list.add(...W(Oe),.09,...W(Math.max(0,Oe-.07)),10)}q.list.add(uo.x,.08,uo.z,1.8+Oe*5,0,.45*(1-Oe/1.3),41,3)}const Pe=T-Te.t;if(!H&&Pe>=0&&Pe<2.6)for(let L=0;L<22;L++){const F=L*2.4,G=Pe/2.6,W=(1-Math.exp(-Pe*3))*(1.5+J(L,116)*3);q.list.add(Te.x+Math.cos(F)*W,Te.y+Pe*.8+J(L,117),Te.z+Math.sin(F)*W,.44+W*.45,0,(1-G)*.36,L+113,5)}if(Pe>0&&T<he.leaves+4)for(let L=0;L<44;L++){const F=J(L,51)*6.28,G=1.2+5.4*J(L,52),W=5+6*J(L,53),ae=(W+Math.sqrt(W*W+2*9.8*Te.y))/9.8,ve=Math.min(Pe,ae);q.list.add(Te.x+Math.cos(F)*G*ve,Math.max(.1,Te.y+W*ve-4.9*ve*ve),Te.z+Math.sin(F)*G*ve,.15+.22*J(L,54)*(Pe>ae?1.2:1),0,Math.min(1,(he.leaves+4-T)/3),1,1)}return B(),oe},searched:T=>{const y=e0(T).find(({kind:k})=>k==="icecream");return y&&T<he.over+8?{x:y.x+1.2*Math.sin(T*.7),z:y.z+1.2*Math.sin(T*.9+1)}:{x:uo.x-3+2*Math.sin(T*.5),z:uo.z+5}},rest:U}}const fo=192,s1=15;function a1(){const e=document.createElement("canvas");e.width=fo*2,e.height=fo*2+167;const o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e.width,e.height);const i=vo.from(e,!0);i.source.autoGenerateMipmaps=!0,i.source.style.mipmapFilter="linear";const d=ht.map(()=>{}),z=ht.map(()=>-1),r=ht.map(()=>!1);let x=!1;const v=()=>{for(const f of d)f==null||f.rest()},t=()=>{document.hidden&&v()};return document.addEventListener("visibilitychange",t),{texture:i,ready:r,play(f){x=!0;let l=!1;ht.forEach((n,s)=>{var q;if(!f.some(w=>w.clip===s&&w.level>0)){(q=d[s])==null||q.rest();return}const b=d[s]??(d[s]=k0(M0("signs/"+n+".mp4")));document.hidden||b.run(),b.broken&&(r[s]=!1,z[s]=-1);const a=b.picture,h=a?Math.floor(a.currentTime*s1):-1;!a||h===z[s]||(z[s]=h,n==="cirque"?(o.save(),o.translate(0,fo*2),na(o,a,a.videoWidth,a.videoHeight,e.width,167),o.restore()):o.drawImage(a,s%2*fo,Math.floor(s/2)*fo,fo,fo),r[s]=l=!0)}),l&&i.source.update()},rest(){x&&(x=!1,v())},dispose(){document.removeEventListener("visibilitychange",t);for(const f of d)f==null||f.dispose();i.destroy(!0)}}}const r1=`${ze}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,i1=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,n1=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,A0=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,l1=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${A0}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,c1=`#version 300 es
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
${A0}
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
}`,u1=`${ze}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,d1=`${ze}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,f1=`${ze}${xo}${P0}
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
  float avenue = step(a.x, ${po}.), side = step(a.y, ${Wo}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${po}. - a.x : ${Wo}. - a.y) : min(a.x - ${po}., a.y - ${Wo}.);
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
}`,h1=`${ze}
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
}`,p1=`${ze}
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
}`,v1=`
/** How far along a line a box begins, or nothing much. "n" becomes the side it is seen from. */
float solid(vec3 o, vec3 d, vec3 low, vec3 top, inout vec3 n) {
  vec3 inv = 1. / d, a = (low - o) * inv, b = (top - o) * inv, near = min(a, b), last = max(a, b);
  float from = max(near.x, max(near.y, near.z)), to = min(last.x, min(last.y, last.z));
  if (from > to || from < 0.) return 1e3;
  n = -sign(d) * step(near.yzx, near) * step(near.zxy, near); return from;
}
float ball(vec3 o, vec3 d, vec3 c, float r) { vec3 q = o - c; float b = dot(q, d), h = b * b - dot(q, q) + r * r; return h < 0. ? 1e3 : -b - sqrt(h); }
/** What the painter is working on. They take one after the other. */
vec3 subject(vec2 u, float which) {
  float n = mod(which, 5.), f = noise(u * vec2(9., 14.) + which); vec3 c;
  if (n < .5) { c = mix(vec3(.95, .42, .14), vec3(.20, .20, .45), smoothstep(.35, 1., u.y)); c = mix(c, vec3(.10, .24, .36) + .22 * step(.72, f), step(u.y, .34)); c = mix(c, vec3(1., .85, .45), smoothstep(.13, .10, length((u - vec2(.62, .42)) * vec2(1.3, 1.)))); }
  else if (n < 1.5) { c = vec3(.07, .09, .20); float h = .25 + .5 * hash(floor(u.x * 7.) + which); c = mix(c, vec3(.13, .10, .16) + vec3(.9, .55, .2) * step(.72, hash(floor(u * vec2(21., 16.)))), step(u.y, h)); }
  else if (n < 2.5) { c = mix(vec3(.62, .70, .66), vec3(.82, .76, .58), u.y); c = mix(c, vec3(.76, .13, .12), step(.6, noise(u * 6. + 3.)) * step(.42, u.y)); c = mix(c, vec3(.16, .34, .30), step(abs(u.x - .5), .14) * step(u.y, .42)); }
  // Our own window, seen from over there: a warm lamp in a dark wall.
  else if (n < 3.5) { c = vec3(.05, .05, .09) + .03 * f; vec2 q = abs(u - vec2(.5, .52)) - vec2(.27, .20); c = mix(c, vec3(.95, .50, .20) * (1. - 1.1 * length(u - vec2(.40, .5))), step(max(q.x, q.y), 0.)); }
  else { c = mix(vec3(.75, .80, .82), vec3(.35, .50, .66), u.y); c = mix(c, vec3(.88), step(u.y, .30 + .45 * (1. - abs(u.x * 2.2 - 1.)))); c = mix(c, vec3(.16, .28, .22), step(u.y, .24 + .08 * f)); }
  return c * (.8 + .4 * f);
}
/** One room. "lit" is its lamp, and "o" and "d" are the line of sight in it. */
vec3 household(int who, vec3 o, vec3 d, vec2 size, float lit) {
  const float DEEP = 3.4; vec3 low = vec3(-.25, -.19, 0.), top = vec3(size.x + .25, 2.6, DEEP), far = max((low - o) / d, (top - o) / d); float t = min(far.x, min(far.y, far.z)), hit;
  vec3 q = o + d * t, n = t == far.x ? vec3(-sign(d.x), 0., 0.) : t == far.y ? vec3(0., -sign(d.y), 0.) : vec3(0., 0., -1.), m = n, own = vec3(0.);
  vec3 floorTone = vec3(.34, .20, .11) * (.88 + .12 * step(.12, fract(q.x * 5.3)) + .08 * hash(floor(q.x * 5.3))), wall = who == 1 ? vec3(.72, .70, .64) : who == 2 ? vec3(.55, .68, .66) : who == 4 ? vec3(.38, .46, .42) : vec3(.60, .47, .36);
  vec3 c = n.y > .5 ? floorTone : wall; float slow = uTime * .35;
  vec3 lamp = vec3(1.5, .95, .48), from = vec3(.35, 1.5, 2.3); float room = .16;
  #define BOX(A, B, C) { hit = solid(o, d, A, B, m); if (hit < t) { t = hit; n = m; q = o + d * t; c = C; } }
  #define BALL(P, R, C) { hit = ball(o, d, P, R); if (hit < t && hit > 0.) { t = hit; q = o + d * t; n = normalize(q - (P)); c = C; } }
  if (who == 0) {
    // Asleep on the sofa more often than not. The set is the only light.
    float cut = floor(uTime / 2.7), show = .55 + .45 * hash(cut); show *= .82 + .18 * noise(vec2(uTime * 9., 3.));
    lamp = mix(vec3(.30, .52, 1.25), vec3(.95, .80, .72), hash(cut + 9.) * .7) * show * 1.5; from = vec3(1.45, .75, 1.75); room = .05;
    if (n.y > .5) c = mix(c, vec3(.46, .13, .10) * (.7 + .5 * step(.5, fract(q.z * 4.))), step(abs(q.x - 1.4), .95) * step(abs(q.z - 1.35), .5));
    BOX(vec3(.35, -.19, .28), vec3(2.25, .52, .5), vec3(.42, .24, .13)) BOX(vec3(.35, -.19, .5), vec3(2.25, .22, 1.05), vec3(.48, .28, .15))
    BOX(vec3(.2, -.19, .28), vec3(.38, .42, 1.1), vec3(.40, .22, .12)) BOX(vec3(2.22, -.19, .28), vec3(2.4, .42, 1.1), vec3(.40, .22, .12))
    float nod = .05 * smoothstep(-.2, .6, sin(uTime * .21)); BALL(vec3(1.05, .50, .72), .27, vec3(.16, .20, .30)) BALL(vec3(1.05 + nod, .84 - nod, .70), .135, vec3(.12, .08, .06)) BOX(vec3(.95, .20, .8), vec3(1.2, .30, 1.3), vec3(.10, .12, .18))
    BOX(vec3(.95, -.19, 1.85), vec3(1.95, .18, 2.3), vec3(.24, .14, .08)) BOX(vec3(1.08, .18, 1.9), vec3(1.82, .74, 2.25), vec3(.05))
    if (abs(q.z - 1.9) < .01 && n.z < -.5 && abs(q.x - 1.45) < .31 && abs(q.y - .46) < .23) own = lamp * (.6 + .9 * noise(q.xy * 7. + cut * 3.));
  } else if (who == 1) {
    lamp = vec3(1.7, 1.22, .74); from = vec3(.7, 1.9, .9); room = .30;
    if (n.y > .5) c = mix(vec3(.50, .47, .42), vec3(.2, .3, .5) + .5 * hash(floor(q.xz * 7.)), step(.86, noise(q.xz * 9.)));
    // Finished ones, along the wall.
    if (n.z < -.5 && q.y < 1.) { float k = floor(q.x / .75); vec2 u = vec2(fract(q.x / .75), q.y / .8); if (abs(u.x - .5) < .4 && u.y > 0. && u.y < .95) c = subject(u, uAtHome2.z - 1. - k); }
    BOX(vec3(1.28, -.19, 1.32), vec3(1.34, 1.35, 1.38), vec3(.42, .27, .14)) BOX(vec3(2.06, -.19, 1.32), vec3(2.12, 1.35, 1.38), vec3(.42, .27, .14)) BOX(vec3(1.12, .28, 1.22), vec3(2.28, 1.16, 1.29), vec3(.74, .71, .64))
    if (abs(q.z - 1.22) < .01 && n.z < -.5) { vec2 u = (q.xy - vec2(1.12, .28)) / vec2(1.16, .88); float laid = uAtHome2.w * 1.15 - noise(u * 5. + uAtHome2.z) * .35 - (1. - u.y) * .25; vec3 sketch = mix(vec3(.76, .73, .66), vec3(.32, .28, .26), smoothstep(.06, .03, abs(noise(u * 4. + uAtHome2.z * 3.) - .5))); c = mix(sketch, subject(u, uAtHome2.z), smoothstep(0., .12, laid)); }
    float lean = .07 * sin(slow) + .03 * sin(uTime * 1.9) * step(.2, sin(uTime * .3));
    BOX(vec3(.42, -.19, .72), vec3(.74, .22, 1.02), vec3(.30, .20, .12)) BALL(vec3(.60 + lean * .5, .52, .88), .25, vec3(.62, .60, .55)) BALL(vec3(.66 + lean, .92, .90), .135, vec3(.30, .16, .08)) BOX(vec3(.7 + lean, .56, .92), vec3(1.10 + lean, .64, 1.0), vec3(.58, .54, .48))
    BOX(vec3(2.2, -.19, .4), vec3(2.62, .42, .85), vec3(.36, .25, .16)) BALL(vec3(2.36, .46, .6), .09, vec3(.8, .2, .1)) BALL(vec3(2.52, .45, .7), .07, vec3(.1, .3, .8))
  } else if (who == 2) {
    // A strip light over the sink, and somebody getting ready for a shift.
    lamp = vec3(.92, 1.22, 1.20) * .8; from = vec3(1.3, 2.1, 1.6); room = .26; if (n.y > .5) c = mix(vec3(.62, .66, .62), vec3(.20, .28, .28), mod(floor(q.x * 2.4) + floor(q.z * 2.4), 2.));
    BOX(vec3(-.25, -.19, 1.9), vec3(2.8, .72, 2.5), vec3(.70, .72, .66)) BOX(vec3(1.7, .72, 2.0), vec3(2.2, .98, 2.4), vec3(.72, .16, .12)) BOX(vec3(.2, -.19, .55), vec3(1.1, .50, 1.15), vec3(.66, .58, .44)) BALL(vec3(.5, .54, .8), .06, vec3(.9)) BALL(vec3(.82, .53, .95), .08, vec3(.8, .5, .1))
    float x = 1.72 + .45 * smoothstep(-.5, .5, sin(slow * .8)), sway = .02 * sin(uTime * 2.);
    BOX(vec3(x - .15, -.19, 1.3), vec3(x + .15, .62, 1.55), vec3(.55, .72, .78)) BALL(vec3(x, .78, 1.42), .23, vec3(.60, .78, .84)) BALL(vec3(x + sway, 1.17, 1.42), .13, vec3(.07, .05, .05))
  } else {
    // Two flats with one season between them: a tree each, in the corner nearest to the other.
    bool right = who == 4; vec3 tree = vec3(right ? .35 : size.x - .35, -.19, 1.25); lamp = right ? vec3(1.2, 1.02, .70) : vec3(1.55, .88, .40); from = vec3(right ? 1.9 : .5, 1.4, 1.9); room = .18;
    if (n.y > .5) c = mix(c, right ? vec3(.16, .26, .30) : vec3(.52, .30, .12), step(length((q.xz - vec2(1.3, 1.3)) * vec2(1., 1.3)), .8));
    if (right) { BOX(vec3(1.35, -.19, .5), vec3(2.1, .24, 1.2), vec3(.12, .26, .28)) BOX(vec3(2.0, -.19, .5), vec3(2.18, .66, 1.2), vec3(.12, .24, .26)) BALL(vec3(1.72, .48, .85), .25, vec3(.50, .12, .10)) BALL(vec3(1.70, .88, .86), .13, vec3(.45, .42, .40)) BOX(vec3(1.2, .42, .7), vec3(1.45, .44, 1.), vec3(.85, .82, .74)) }
    else { BOX(vec3(.6, -.19, 1.0), vec3(1.5, .46, 1.5), vec3(.46, .27, .14)) BALL(vec3(.95, .52, 1.2), .09, vec3(.85, .80, .70)) BALL(vec3(.55, .42, .75), .25, vec3(.14, .30, .20)) BALL(vec3(.57, .82, .77), .13, vec3(.55, .48, .38)) BALL(vec3(1.52, .42, 1.55), .25, vec3(.40, .34, .52)) BALL(vec3(1.50, .82, 1.53), .13, vec3(.10, .06, .05)) }
    BALL(vec3(from.x, from.y - .25, from.z), .17, vec3(.9, .7, .4)) if (length(q - from + vec3(0., .25, 0.)) < .18) own = lamp * 1.2;
    if (uFairy > .5) for (int k = 0; k < 3; k++) {
      float r = .46 - .13 * float(k); vec3 at = tree + vec3(0., .45 + .38 * float(k), 0.); hit = ball(o, d, at, r); if (hit > t || hit < 0.) continue;
      t = hit; q = o + d * t; n = normalize(q - at); c = vec3(.04, .16, .07); vec2 u = vec2(atan(n.z, n.x) * 2.6, n.y * 4.5), g = floor(u); float which = hash(g + float(k) * 5.);
      own = (which < .3 ? vec3(1., .16, .08) : which < .6 ? vec3(1., .72, .22) : which < .8 ? vec3(.2, .5, 1.) : vec3(.2, 1., .4)) * 2.6 * smoothstep(.34, .12, length(fract(u) - .5)) * (.65 + .35 * sin(uTime * 1.1 + which * 40.));
    }
  }
  #undef BOX
  #undef BALL
  // Darker where the floor meets things, and towards the corners.
  float shade = mix(.55, 1., smoothstep(0., .5, min(min(q.x - low.x, top.x - q.x), top.z - q.z))) * mix(.75, 1., smoothstep(-.19, .15, q.y) + step(.5, n.y));
  vec3 to = from - q; float away = dot(to, to), faces = max(0., dot(n, to) / sqrt(max(away, .01)));
  return (c * lamp * (room + (.25 + .75 * faces) * 1.05 / (1. + away * 1.5)) * shade + own) * lit * .72;
}
/** Rows of green under lamps that are not for people. "p" is where the glass is met, and "look" goes on from there. */
vec3 glasshouse(vec3 p, vec3 look, float lit) {
  float t = (12.75 - p.y) / min(look.y, -.05); vec2 q = (p + look * max(0., t)).xz; float row = abs(fract((q.y - 34.6) / 1.2) - .5) * 2.;
  float leaf = noise(q * 7.) * .6 + noise(q * 17.) * .4, bed = smoothstep(.86, .74, row); vec3 c = mix(vec3(.05, .035, .04), mix(vec3(.05, .20, .07), vec3(.34, .60, .18), leaf * leaf) * (.25 + leaf), bed);
  c = mix(c, vec3(.85, .16, .10), step(.80, noise(q * 11. + 5.)) * bed); float strip = smoothstep(.05, .02, abs(fract((q.y + (13.9 - 12.75) * look.z / look.y - 34.6) / 1.2) - .5));
  return (c * vec3(1.25, .95, 1.35) + vec3(1.35, .75, 1.6) * strip) * lit;
}
`,m1=`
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
`,x1=`${ze}${xo}${P0}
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
${m1}${v1}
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
  } else if (kind == 14.) {
    int who = int(seed + .5); float edge = facing(max(0., dot(way, n)), 3.); vec2 across = p.xz + n.xz * 9.;
    vec3 seen = (uSkyColour * (.35 + .5 * edge) + highLight(across, 3.) * .24 * (.35 + edge)); bare = 0.;
    if (who == 6) { glow = paint * vColour.a * uFairy * uNight * max(uAtHome.w, uAtHome2.x) * (.45 + .55 * smoothstep(-.3, .3, sin(uTime * 1.6 + extra * 40.))); paint *= .3; bare = 1.; }
    else if (who == 5) { glow = mix(glasshouse(p, -way, uAtHome2.y * mix(.4, 1., uNight)), seen, .12 + .5 * edge) + uSunColour * .05; paint = vec3(.10, .15, .12); bare = .6; polish = .6;
      // Bars between the panes.
      float bars = step(abs(fract((p.x - 26.) / 1.1 + .5) - .5), .035); glow *= (1. - .85 * bars) * (.7 + .5 * hash(floor((p.x - 26.) / 1.1) + floor(p.y * 2.))); }
    else {
      vec3 look = vec3(-way.x, -way.y, max(.05, dot(way, n))); vec2 size = vec2(extra, 2.18), e = min(vUV, size - vUV);
      float lamp = who == 4 ? uAtHome2.x : uAtHome[who], frame = max(step(min(e.x, e.y), .06), step(abs(vUV.x - size.x * .5), .03));
      glow = household(who, vec3(vUV, 0.), look + vec3(1e-4), size, lamp * mix(.4, 1.15, uNight)) + seen * .8; glow *= 1. - frame; bare = frame; paint = vec3(.16, .13, .11);
    }
  } else if (kind == 12.) {
    vec2 cells = vec2(vUV.x * 250., (1. - vUV.y) * 15.), c = floor(cells), q = fract(cells) - .5;
    vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${ne.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${ne.h}.);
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
    // One of them is being mended, or is waiting for it.
    if (uMend.y >= 0. && abs(seed - uMend.x) < .0004) beat = uMend.y;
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
    if (extra == 6.) paint = mix(paint, vec3(.62, .60, .55), step(.5, fract(p.y * 6.5)));
    if (extra == 7.) paint = mix(paint, vec3(.80, .84, .74), step(.30, vUV.y) * step(vUV.y, .42) + step(.62, vUV.y) * step(vUV.y, .72)); }

  float lay = smoothstep(.45, .85, n.y);
  if (uSnow > 0. && vOwn.x != 1. && kind != 6. && kind != 4. && kind != 5.) {
    float s = lay * smoothstep(.15, .55, uSnow + .35 * grime - .15) * (vOwn.x == 2. ? .55 : 1.); if (kind == 9.) s = 0.;
    paint = mix(paint, vec3(.42, .46, .53), s); polish *= 1. - s; through *= 1. - s;
  }
  if (kind != 11. && kind != 12. && kind != 14. && vOwn.x == 0.) paint = mix(paint, paint * vec3(.62, .54, .42), uGrit * smoothstep(.35, .8, grime) * .8);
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
  float lettered = kind == 4. || kind == 5. || kind == 12. || kind == 14. ? 1. : 0.;
  finalColor = vec4(min(throughAir(colour, p, gl_FragCoord.xy), vec3(24.)), max(lettered, crisp(p)));
}`,g1=`${ze}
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
}`,w1=`${ze}${xo}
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
}`,y1=`${ze}${xo}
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
}`,b1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,k1=`${ze}${xo}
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
}`,z1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,M1=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],q1=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],S1=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],Se=(e,o=1)=>"rgb("+[16,8,0].map(i=>Math.min(255,Math.round((e>>i&255)*o))).join()+")",yt='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function P1(e,o,i,d,z){const r='"Times New Roman",Times,"Liberation Serif",serif',x=ne.wide,v=(t,f,l,n)=>{e.font=`700 ${l}px ${r}`,[...t].forEach((s,c)=>e.fillText(s,i+z/2+(c-(t.length-1)/2)*n/(t.length-1),d+f))};if(e.save(),e.beginPath(),e.rect(i,d,z,x),e.clip(),o){e.fillStyle="#000",e.fillRect(i,d,z,x),e.fillStyle="#ffe9cc",e.shadowColor="#ff5a28",e.shadowBlur=24;for(let t=0;t<2;t++)v("CIRQUE",38,58,290),v("NOCTURNE",126,112,650)}else{const t=e.createLinearGradient(0,d,0,d+x);t.addColorStop(0,"#e8cf9c"),t.addColorStop(.5,"#fff0cf"),t.addColorStop(1,"#dcbf88"),e.fillStyle=t,e.fillRect(i,d,z,x),e.fillStyle="#3a0d12",v("TONIGHT AT NINE",58,62,640),e.fillStyle="#a01226",e.font=`900 50px ${yt}`,e.fillText("今宵　夜のサーカス",i+z/2,d+138,z*.84)}e.restore()}function A1(){var f;const e=ne.w,o=ne.h,i=e/mo,d=ne.tall,z=document.createElement("canvas");z.width=e,z.height=o;const r=z.getContext("2d");r.textAlign="center",r.textBaseline="middle",r.fillStyle="#08080c",r.fillRect(0,0,e,o);const x=(l,n,s=!1)=>{r.save(),r.lineJoin="round",r.shadowColor=Se(l),r.shadowBlur=26,r.strokeStyle=r.fillStyle=Se(l),r.lineWidth=7,n(),s&&r.fill(),r.stroke(),r.shadowBlur=0,r.strokeStyle="rgba(255,255,255,.72)",r.lineWidth=2,r.stroke(),r.restore()},v=(l,n,s,c,b,a)=>{r.save(),r.font=`900 ${c}px ${yt}`,r.fillStyle=b,a&&(r.shadowColor=a,r.shadowBlur=30,r.fillText(l,n,s)),r.fillText(l,n,s),r.restore()};for(let l=0;l<mo;l++){const n=ms[l%12],s=l*i,c=[...M1[l]],b=l%3===0,a=Math.min(d*.84/c.length,i*.98),h=Math.min(a*.9,i*.72),q=d/2-a*(c.length-1)/2;if(r.save(),r.beginPath(),r.rect(s,0,i,d),r.clip(),b){const w=r.createLinearGradient(0,0,0,d);w.addColorStop(0,Se(n,.7)),w.addColorStop(.5,Se(n,.8)),w.addColorStop(1,Se(n,.55)),r.fillStyle=w,r.fillRect(s+8,8,i-16,d-16),r.strokeStyle="rgba(255,255,255,.8)",r.lineWidth=6,r.strokeRect(s+16,16,i-32,d-32)}else r.fillStyle=Se(n,.07),r.fillRect(s,0,i,d),x(n,()=>{r.beginPath(),r.roundRect(s+16,16,i-32,d-32,26)}),l%3===2&&x(ms[(l+5)%12],()=>{r.beginPath(),r.roundRect(s+30,30,i-60,d-60,18)});c.forEach((w,p)=>v(w,s+i/2,q+p*a+h*.04,h,b?"#fffaf0":Se(n,1.35),b?void 0:Se(n))),r.restore()}for(let l=0;l<Sr;l++){if(l>15){P1(r,l===16,l%3*e/3,d+Math.floor(l/3)*ne.wide,e/3);continue}const n=((f=vs[l])==null?void 0:f.light)||6974064,s=e/3,c=ne.wide,b=l%3*s,a=d+Math.floor(l/3)*c,h=S1[l],q=q1[l];r.save(),r.beginPath(),r.rect(b,a,s,c),r.clip();let w=Se(n,1.35),p=Se(n);if(h==="box"){const V=r.createLinearGradient(b,a,b+s,a);V.addColorStop(0,"#8d958a"),V.addColorStop(.5,"#aab0a2"),V.addColorStop(1,"#7d877a"),r.fillStyle=V,r.fillRect(b+5,a+5,s-10,c-10),r.fillStyle=Se(n,.7),r.fillRect(b+5,a+c-40,s-10,26),w=["#7a1414","#0c6a3c","#123a7a"][l%3],p=void 0}else if(h==="paint"||h==="dead")r.fillStyle=h==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][l%3],r.fillRect(b+5,a+5,s-10,c-10),r.strokeStyle=h==="dead"?"#5a574f":"#b98a3a",r.lineWidth=6,r.strokeRect(b+16,a+16,s-32,c-32),w=h==="dead"?"#8a867a":"#ffd98a",p=void 0;else if(r.fillStyle=Se(n,.06),r.fillRect(b,a,s,c),x(n,()=>{r.beginPath(),r.roundRect(b+18,a+18,s-36,c-36,h==="tube"?60:8)}),h==="bulbs")for(let V=0;V<34;V++){r.fillStyle=V%2?"#fff3b0":Se(n,1.3);for(const C of[32,c-32])r.beginPath(),r.arc(b+34+V*(s-68)/33,a+C,6,0,7),r.fill()}r.save(),r.translate(b+s/2,a+c*(h==="box"?.44:.52)),r.scale(Math.min(1,s*.86/(q.length*c*.5)),1),v(q,0,0,c*.56,w,p),r.restore(),r.globalCompositeOperation="multiply";for(let V=0;V<(h==="dead"?26:9);V++){const C=(V*7919+l*104729)%1e3/1e3,S=(V*3571+l*7307)%1e3/1e3,R=r.createLinearGradient(0,a,0,a+c*(.3+S*.7));R.addColorStop(0,`rgba(70,45,30,${.35+.4*S})`),R.addColorStop(1,"rgba(120,90,70,0)"),r.fillStyle=R,r.fillRect(b+C*s,a,5+S*20,c)}r.restore()}r.save(),r.font=`900 84px ${yt}`,r.textAlign="left",r.fillStyle="#fff";{const l="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";r.translate(0,ne.ticker+50),r.scale(e/r.measureText(l).width,1),r.fillText(l,0,0)}r.restore();const t=vo.from(z);return t.source.autoGenerateMipmaps=!0,t.source.style.mipmapFilter="linear",t.source.maxAnisotropy=8,t.source.update(),t}function C1(){const e=document.createElement("canvas");e.width=1024,e.height=1536;const o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";const i=(r,x,v,t,f,l=6,n=!1,s=yt)=>{o.save(),o.font=`${n?800:700} ${t}px ${s}`;const c=Math.min(1,f/o.measureText(r).width);o.translate(x,v),o.scale(c,1),o.shadowColor="#fff",o.shadowBlur=22,o.strokeStyle=o.fillStyle="rgba(255,255,255,.95)",o.lineWidth=l,n?o.fillText(r,0,0):(o.globalAlpha=.16,o.fillText(r,0,0),o.globalAlpha=1,o.strokeText(r,0,0)),o.restore()},d='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';i("I T O",512,118,200,880,9,!1,d),i("夜は、あなたのもの",512,250,62,900,2,!0),i("N A R U",512,418,190,900,9,!1,d),i("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((r,x)=>{const v=x*256+128,t=[...r],f=690/t.length;o.save(),o.shadowColor="#fff",o.shadowBlur=14,o.strokeStyle="rgba(255,255,255,.8)",o.lineWidth=4,o.strokeRect(v-104,816,208,704),o.lineWidth=1.5,o.strokeRect(v-92,828,184,680),o.restore(),t.forEach((l,n)=>i(l,v,824+f*(n+.5),Math.min(f*.92,158),170,5))});const z=vo.from(e);return z.source.autoGenerateMipmaps=!0,z.source.style.mipmapFilter="linear",z.source.maxAnisotropy=8,z.source.update(),z}const xs=512,T1=`${ze}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,L1=`${ze}${xo}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,x0=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,E1=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,V1=`${ze}${xo}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${Xo.size}. / ${xs}.), middle = vec2(${Xo.x}., ${Xo.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function U1(e,o,i,d,z){const r=()=>Po.create({width:16,height:16,scaleMode:"linear",format:z}),x=r(),v=r(),t=Po.create({width:xs,height:xs,scaleMode:"nearest"}),f=new hs({uPart:wt()}),l=(a,h,q)=>{const w=new Be;return w.addChild(new ps({geometry:o,shader:Ue.from({gl:{vertex:a,fragment:h},resources:q})})),w},n=l(T1,L1,i),s=l(x0,E1,{uReflect:d,part:f}),c=l(x0,V1,i);let b="";return{resources:{...i,uAir:x.source,uShade:t.source},wet:v.source,resize(a,h){x.resize(Math.round(a/8),Math.round(h/8)*4),v.resize(Math.round(a/4),Math.round(h/4)),f.uniforms.uPart.set([1/v.width,1/v.height])},hang(){e.render({container:n,target:x})},draw(){e.render({container:s,target:v})},sun(a){const h=Array.from(a).join();h!==b&&(b=h,i.scene.update(),e.render({container:c,target:t}))},refresh(){b=""},dispose(){for(const a of[n,s,c])a.destroy({children:!0});for(const a of[x,v,t])a.destroy(!0)}}}const Go=[-27,74,49],g0=[1.5,0,-5],w0=41,cs=420,y0=11,us=2600,gt=64,Do=66;function B1(e,o,i,d,z,r){const x=qa(27),v=Ja(Hr(x),Go),t=!!e.gl.getExtension("EXT_color_buffer_float"),f=la(x,cs,v.counters),l=ca(x),n=A1(),s=Qa();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();for(const{source:M}of[i])M.autoGenerateMipmaps=!0,M.style.mipmapFilter="linear",M.update();const c=M=>Po.create({width:M,height:M,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),b={low:c(512),high:c(256),heights:c(512)},a=M=>{const N=new Be,te=new Be,D=M/Xo.size;return te.scale.set(D),te.position.set(78*D,122*D),N.addChild(te),{outer:N,inner:te}},h=a(512),q=a(256),w=(M,N,te=16777215)=>{const D=new fs(N);return D.anchor.set(.5),D.blendMode="add",D.tint=$o(te),M.addChild(D),D},p=v.lights.map(M=>{const N=w(M.high?q.inner:h.inner,s.round,M.colour);return N.position.set(M.x,M.z),N.width=N.height=M.r*2,{s:N,light:M}}),V=qr(Go),C=V.spills.map(M=>{const N=w(M.high?q.inner:h.inner,s.round,M.colour);return N.position.set(M.x,M.z),N.width=N.height=M.r*2,{s:N,spill:M}}),S=w(h.inner,s.round,15134463),R=w(h.inner,s.round,14543103),U=[16718370,2775807].map(M=>w(h.inner,s.round,M));R.position.set(ls.x,ls.z),R.width=R.height=ls.r*2;const T=Array.from({length:gt},()=>{const M=w(h.inner,s.beam,16773334);return M.anchor.set(0,.5),M}),y=Array.from({length:gt},()=>w(h.inner,s.round,16719888)),k=Array.from({length:6},()=>[w(q.inner,s.round,16769716),w(h.inner,s.round,16769716)]),u=a(512);function m(){e.render({container:u.outer,target:b.heights,clearColor:[0,0,0,1]}),b.heights.source.updateMipmaps()}{const{inner:M}=u;for(const{x0:N,x1:te,z0:D,z1:je,h:no}of v.blocks){const qe=new fs(vo.WHITE);qe.position.set(N,D),qe.width=te-N,qe.height=je-D;const ce=Math.round(no/Xo.tall*255);qe.tint=ce<<16|ce<<8|ce,M.addChild(qe)}m()}const P=new hs({uCamera:ua(),uEye:$e(Go),uFocus:Z(),uSun:$e(),uSunColour:$e(),uSkyColour:$e(),uHaze:Bo(),uSignals:Bo(),uSize:wt(),uAhead:$e(),uTime:Z(),uNight:Z(1),uWet:Z(),uSnow:Z(),uRain:Z(),uWind:Z(),uBlown:Z(),uFlash:Z(),uOpen:Z(1),uNeon:Z(1),uOffice:Z(),uHomes:Z(),uMirror:Z(1),uPuddles:Z(1),uFilms:Z(1),uFairy:Z(),uGrit:Z(.75),uHolo:Z(1),uNocturne:Z(1),uGala:Z(),uMend:wt([0,-1]),uAtHome:Bo(),uAtHome2:Bo(),uSpotFrom:$e([0,30,0]),uSpotTo:$e(),uSpot:Z(),uFilm:$e(),uFilmClip:$e(),uHoles:Z(),uHole:{value:new Float32Array(96),type:"vec4<f32>",size:24}}),A=P.uniforms,H=Po.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),B=Po.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),K=new da({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),Y=U1(e,K,{uLow:b.low.source,uHigh:b.high.source,uHeights:b.heights.source,scene:P},H.source,t?"rgba16float":"rgba8unorm"),X=Y.resources,I=new s0({colorTextures:[H.source],depth:!0}),ee=new s0({colorTextures:[B.source],depth:!0}),oe=[],{solid:Q,flipped:Oe,twoSided:Pe,thin:L}=Za(),F=(M,N,te)=>{const D=new ps({geometry:M,shader:N,state:te});return D.boundsArea={x:0,y:0,width:1,height:1},oe.push(M,N),D},G=a1(),W=M=>Ue.from({gl:{vertex:M,fragment:x1},resources:{...X,uSigns:n.source,uPosters:o.source,uReel:G.texture.source}}),ae=W(S0),ve=F(jt(v),W(i0),Q),re=Le(cs+v.guests.length+v.lurkers.length+ns+fa.length+Zr+Wr+2),Ie=F(Ko(er(),re),W(cr),Q),Me=[...or(),tr(),sr()].map(M=>{const N=Le(gt);return{list:N,mesh:F(Ko(M,N),ae,Q)}}),so=F(jt(Fr()),Ue.from({gl:{vertex:i0,fragment:f1},resources:{...X,uReflect:H.source,uSmear:Y.wet}}),Q),me=Le(cs+v.lurkers.length+gt+ns+e1+$r),jo=F(qo(me),Ue.from({gl:{vertex:r1,fragment:i1},resources:{scene:P}}),L),Xe=Le(v.vents.length*y0),Ge=F(qo(Xe),Ue.from({gl:{vertex:g1,fragment:w1},resources:X}),L);[...v.vents].sort((M,N)=>M.z-N.z).forEach((M,N)=>{for(let te=0;te<y0;te++)Xe.add(M.x,M.y,M.z,M.size,N*17+te*1.37,M.rise,M.warm,M.rough?2:+M.market)}),Xe.send(Ge);const bt=Le(us),Jo=F(qo(bt,!1),Ue.from({gl:{vertex:y1,fragment:b1},resources:X}),L);for(let M=0;M<us;M++)bt.add(x(),x(),x(),M%5<2?0:1,0,0,0,0);bt.send(Jo);const kt=Le(90),Qo=F(qo(kt,!1),Ue.from({gl:{vertex:k1,fragment:z1},resources:X}),Pe);for(let M=0;M<90;M++)kt.add(x(),x(),x(),x(),0,0,0,0);kt.send(Qo);const Zo=Le(ns),ws=F(qo(Zo,!1),Ue.from({gl:{vertex:u1,fragment:d1},resources:{scene:P}}),L),ys=Qr(),bs=C1(),zt=Ue.from({gl:{vertex:h1,fragment:p1},resources:{scene:P,uFaces:o.source,uHands:i.source,uChef:vo.EMPTY.source,uWords:bs.source,uDancer:vo.EMPTY.source}}),ks=F(jt(V),zt,L),et=new Be;et.addChild(ks);let Mt=!1;const zs=ds(async()=>{const{source:M}=await z0("projections/lucky-kumo.webp");Mt||(M.autoGenerateMipmaps=!0,M.style.mipmapFilter="linear",M.update(),zt.resources.uChef=M,r())},M=>console.warn("Lucky Kumo is away from his drum",M));zs.want();let Ms=!1;const qt=Jr(({source:M})=>{zt.resources.uDancer=M,Ms=!0,r()}),ao=t1({surfaces:W,mesh:F,solid:Q,thin:L,scene:P,ground:h.inner,round:s.round});let se,Ke=!1;const C0=Sa(),T0=ds(async()=>{const{createStage:M}=await Ta(async()=>{const{createStage:N}=await import("./stage-CNTPhMWp.js");return{createStage:N}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url);Mt||(se=M({renderer:e,lit:{...X,scene:P},mirror:H.source,mesh:F,solid:Q,thin:L,ground:h.inner,round:s.round,changed:r}),To.push(...se.solids),go.addChild(...se.solids,...se.sheets),Pt.addChild(...se.floor),ot.addChild(...se.air),r())},M=>console.warn("The heist could not be fetched",M)),To=[ve,Ie,...Me.map(M=>M.mesh),...ao.solids],St=new Be,go=new Be,L0=new Be;go.addChild(...To),St.addChild(so,Qo,jo);const Pt=new Be,ot=new Be;ot.addChild(Ge,...ao.air,Jo,ws);const At=new hs({uPixel:wt(),uFinish:Bo([1,1,1,1]),uTime:Z(),uNight:Z(1),uRough:Z()}),ro=Po.create({width:16,height:16,scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),qs=(M,N={})=>{const te=new ps({geometry:K,shader:Ue.from({gl:{vertex:n1,fragment:M},resources:{uScene:B.source,finish:At,...N}})}),D=new Be;return D.addChild(te),{sheet:te,root:D}},Ct=qs(l1),Tt=qs(c1,{uSpread:ro.source}),Ye=jr({hung:v.hung,mesh:F,shader:W(ur),solid:Q,low:h.inner,high:q.inner,lamp:(M,N)=>w(M,s.round,N),range:zo});To.push(...Ye.solids),go.addChild(...Ye.solids);const io=[0,0,0,0,0,0],{guests:E0,lurkers:Ss}=v;let $=0,Lt=0,Ps=0,tt,Ae=0,Et=0,wo=!1,As=-100,Cs=-1,Ts=0,Lo=!1;const Eo=[0,0,0],V0=Array.from({length:3},(M,N)=>({seed:N*53+5,y:21+N*4,x:[-3.5,3.5,-5,4.6][N],way:N%2?1:-1,pace:13+N*2.3}));let Re,Vo;const Ls=()=>a0(Vo)?{avenue:Vo<Io.live+16?2:0,side:Vo>Io.live+18&&Vo<Io.live+30?2:0,walk:0,left:0}:Re===void 0||Re<Do||!Aa(Re)&&Re>he.leaves?Ca($):{avenue:Re>Do+19&&Re<he.halts+40?2:0,side:Re<Do+15?2:0,walk:0,left:0},Vt=(M,N,te)=>{$+=M;const D=Ls();l.step(M,D,N),f.step(M,D,te)};for(const M of f.people)M.shown=J(M.seed,7)<.9;for(let M=0;M<530;M++)Vt(.1,.8,.9);function De(M,N,te,D=!0){e.render({container:N,target:M,clear:D,clearColor:[...te,1]})}return{prepare({heist:M,wants:N}){return M?(se?(Fa(),N("skins")&&se.dress()):T0.want(),!!se):!0},draw(M,N){var Ys,js,Js,Qs;const{t:te,still:D,hour:je,day:no,sunset:qe,rain:ce,snow:Je,storm:yo,sea:Es,mains:lo,flash:U0,wants:ie,state:Ne,red:Vs,pace:O0,crowds:Qe}=M,we=1-no-qe*.55,Uo=pa(je),Ce=D||tt===void 0?0:Math.max(0,Math.min(.1,te-tt))*O0*(((Ys=M.director)==null?void 0:Ys.pace)??1);tt=te,Ps=0;const Us=Qe&&!M.heist?Qe.fans:0,Ut=(za(je)*(1-.22*ce-.3*yo)*.85+.15+(je>7&&je<18?.4:0))*(1+.35*Us),Os=Math.min(1.2,Uo.traffic*Ne.trafficLevel*(1+((Qe==null?void 0:Qe.roads)??0)));this.prepare(M);const ue=se&&((js=M.heist)==null?void 0:js.t),Rs=ue!==void 0&&ue<Io.street-32,Ot=ue===void 0?0:Ra(ue);Ke=Na(ue),Vo=ue;const Rt=ka(je),le=M.chase,st=Ke||a0(ue)||le!==void 0&&le>Do&&le<he.leaves+7,Ns=le!==void 0&&st&&Ce===0&&le>Do+20&&(Re===void 0||le-Re>5),Hs=Ke?ue>Io.massacre?3:1:Ma(le);Re=le;const Nt=C0(st,Ke,Ce);l.close(st,Ns||!!Nt),f.alarm(Hs);for(let g=Nt?Nt.short:Ns?9:0;g>0;g-=.1)Vt(.1,Os,Ut);for(let g=Ce;g>0;g-=.034)Vt(Math.min(.034,g),Os,Ut);const at=Ls(),Fs=ie("unifiedWind")?va(te,yo,ce,Je):.3+yo*.7;Lt=Math.floor($/7200)>Math.floor(($-Ce)/7200)?0:Lt+Fs*Ce;const Ht=le===void 0||N?0:Pa({t:le-he.street,length:he.leaves+9-he.street},9,7),Bs=Ht*Ht*(3-2*Ht),Is={eye:Go,rest:g0,fov:w0},{camera:Gs="film",turn:Ds}=M.director??{},_s=!N&&Ds&&ue!==void 0?zr(Gs,ue,Ds):void 0,xe=ue===void 0||N?void 0:_s?{..._s,near:1,tilt:0}:Gs==="home"?{...Is,near:0,tilt:0}:Ha(Ba,ue,Is,D),{width:Ft,height:rt}=(N==null?void 0:N.target)??e,bo=(N==null?void 0:N.eye)??(xe==null?void 0:xe.eye)??Go,it=(N==null?void 0:N.rest)??(xe==null?void 0:xe.rest)??g0.map(g=>g*(1-Bs)),Ws=Ne.lowPower||N?1:rt<1200?1.25:1,Ze=Math.round(Ft*Ws),eo=Math.round(rt*Ws);(B.width!==Ze||B.height!==eo)&&(ee.resize(Ze,eo,1),I.resize(Math.round(Ze/2),Math.round(eo/2),1),ro.resize(Math.round(Ze/4),Math.round(eo/4)),Y.resize(Ze,eo)),zs.want(),A.uAhead.set(ar(A.uCamera,bo,it,(N==null?void 0:N.fov)??(xe==null?void 0:xe.fov)??w0-11*Bs,Ft/rt,xe==null?void 0:xe.tilt)),A.uEye.set(bo),A.uFocus=ie("blur")&&!N?Math.hypot(bo[0]-it[0],xe?bo[1]-it[1]:bo[1],bo[2]-it[2]):0,A.uTime=$%7200,A.uNight=we*(.15+.85*lo),A.uWet=Math.max(ie("puddles")?M.wet:M.wet*.5,ce*.8),A.uPuddles=+ie("puddles"),A.uRain=ce,A.uSnow=Math.max(Je,M.regulars.lying),A.uWind=Fs,A.uBlown=Lt,A.uFlash=Math.max(U0,ue===void 0||D?0:dr(ue))*+ie("lightning"),A.uOpen=Rt?1:0,A.uNeon=Ne.neonLevel*(.35+.65*Uo.neon)*1.15*(.03+.97*lo),A.uOffice=Uo.office*.8*lo,A.uHomes=Uo.homes*.72*lo,A.uFilms=+(ie("films")&&!D),A.uFairy=+M.festive;const He=A.uGrit=Ne.grit,nt=M.ads&&ie("holoAds")?Ne.neonLevel*(.22+.78*we)*lo:0;A.uHolo=nt;const Bt=+ie("nocturne")*(1+.9*(1-we))/(.22+.78*we);qt.update(nt*Bt>.01,!D&&!Ne.lowPower),A.uNocturne=Ms?Bt:0,A.uSignals.set(xe&&xe.near>.5?[9,9,9,0]:[at.avenue,at.side,at.walk,at.left]);const lt=Math.max(ce*.85,Je*.7,yo),$s=1-lt,It=(g,E,_)=>[0,1,2].map(j=>g[j]*(1-no-qe)+E[j]*no+_[j]*qe),ct=It([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(g=>g*(1-.35*lt)*(1+.25*Je));A.uSkyColour.set(ct),A.uSun.set(rr(qe>no?[-.72,.34,.52]:[-.52,.78,.36])),A.uSunColour.set(It([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(g=>g*$s*$s));const Gt=(g,E)=>{if(Vs>0)for(let _=0;_<3;_++)g[_]=g[_]+(E[_]-g[_])*Vs};Gt(A.uSkyColour,[.15,.022,.026]),Gt(A.uSunColour,[.95,.075,.045]);const R0=ie("haze")?Ne.fogLevel:0;A.uHaze.set([...It([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((g,E)=>g*(1+.3*lt)+[.03,.034,.052][E]*Es*we),(.0014-6e-4*no+.0026*ce+.002*yo+.0045*Je+8e-4*qe)*R0+.024*Es]),Gt(A.uHaze,[.085,.01,.012]);const Dt=M.ads&&ie("films")&&!D&&!Ne.lowPower&&lo>.5,Oo=ma($).map(g=>({...g,level:Dt?g.level:0}));Dt?G.play(Oo):G.rest(),Oo.forEach((g,E)=>{const _=G.ready[g.clip]?g.level:0;Eo[E]=Dt?Eo[E]+Math.max(-Ce/.9,Math.min(Ce/.9,_-Eo[E])):0}),A.uFilm.set(Eo),A.uFilmClip.set([Oo[0].clip,Oo[1].clip,Oo[2].clip]),Ts=Eo.filter(g=>g>0).length;const{regulars:oo}=M;oo.homes.forEach((g,E)=>{io[E]=Ce?io[E]+(g-io[E])*Math.min(1,Ce*5):g}),A.uAtHome.set(ie("neighbours")?io.slice(0,4):[-1,0,0,0]),A.uAtHome2.set([io[4],io[5],oo.canvas.subject,oo.canvas.done]),A.uNeon*=1-.58*Ot;const N0=A.uNeon,ut=(.12+.88*we)*(.04+.96*lo);for(const{s:g,light:E}of p){if(E.rough){g.alpha=He>.12?E.power/zo*(1+.3*Math.sin($*11+E.x)+.2*Math.sin($*17.3+E.z))*(.3+.7*we):0;continue}if(E.garden){g.alpha=E.power/zo*io[5]*ut;continue}if(E.pole){const _=.3*He,j=E.seed<_+.12*He;g.alpha=E.seed<_?0:Math.min(1,E.power*1.35/zo*ut)*(1-.22*He)*(1-.7*Ot)*(j?.4+.5*+(Math.sin($*29+E.seed*80)>-.2):1);continue}if(E.seed!==void 0&&!E.market&&E.seed*7.31%1<.17*He&&E.seed!==.5&&E.seed!==.3){g.alpha=0;continue}{const _=E.seed&&E.seed>.86&&!E.market?.75+.25*Math.sin($*23+E.seed*90):1;g.alpha=Math.min(1,E.power*1.35/zo*ut*_*(E.market?+Rt*(.94+.06*Math.sin($*5+E.seed*60)):E.seed!==void 0?N0:1-.6*Ot))}}for(const{s:g,spill:E}of C)g.alpha=Math.min(1,E.power/zo*nt*(E.theatre?Bt:1)*(.92+.08*Math.sin($*7+E.seed*60))*(E.seed>.88?.3+.5*+(Math.sin($*3.1+E.seed*9)>.1):1));re.clear(),me.clear(),Me.forEach(g=>g.list.clear());let dt=0;const H0=ie("traffic"),pe=Math.max(we,.5*qe,.45*lt)*1,_t=(g,E,_,j,de,Ee=1)=>{const ye=T[dt],We=y[dt];if(!ye||!We)return;dt++;const Kt=Math.cos(_),Yt=-Math.sin(_);ye.visible=We.visible=pe>.02,ye.position.set(g+Kt*j/2,E+Yt*j/2),ye.rotation=Math.atan2(Yt,Kt),ye.width=17,ye.height=9.5,ye.alpha=.3*pe*Ee,We.position.set(g-Kt*(j/2+.7),E-Yt*(j/2+.7)),We.width=We.height=5,We.alpha=(.05+.26*de)*pe*Ee};if(H0)for(const g of l.fleet){if(g.away>0)continue;const{x:E,z:_,turn:j}=xa(g),de=ga[g.kind],Ee=g.kind===0&&J(g.seed,9)<.42?1:g.kind===2?2:0;Me[g.kind].list.add(E,0,_,j,g.seed%997,g.brake,Ee,pe),me.add(E,0,_,j,de.long/2+.35,g.kind===3?.5:1.25,.8,0),_t(E,_,j,de.long,g.brake,g.kind===3?.6:1),Ce&&g.v>6&&Math.abs(_)<4&&$-As>15&&(As=$,d(Math.sign(E)||1))}if(ie("cars")&&!st)for(const g of V0){const E=((g.seed*37+$*g.pace)%330-90)*-g.way-60;Me[4].list.add(g.x+Math.sin($*.3+g.seed)*.6,g.y+Math.sin($*.5+g.seed)*.5,E,g.way>0?Math.PI/2:-Math.PI/2,g.seed,.7,0,Math.max(.4,pe))}const ft=Math.floor($/78),Xs=$-ft*78,Wt=!Ke&&ie("cars")&&He>.2&&(le===void 0||le<90)&&(D||Xs<26),Ro=D?9:Xs;if(U.forEach(g=>g.visible=Wt),S.visible=Wt&&pe>.1,A.uSpot=0,Wt){const g=ft%2?-1:1,E=g*(62-Ro*5.6),_=-4+3*Math.sin(Ro*.4),j=25+Math.sin(Ro*.7),de=_+11*Math.sin(Ro*.83),Ee=E-g*12+7*Math.sin(Ro*.57+1);Me[4].list.add(_,j,E,g>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,pe)),U.forEach((ye,We)=>{ye.position.set(_+(We?5:-5),E),ye.width=ye.height=26,ye.alpha=.28*pe*+(($*2.3+We*.5)%1>.5)}),S.position.set(de,Ee),S.width=S.height=10,S.alpha=.62*pe,A.uSpotFrom.set([_,j-.3,E]),A.uSpotTo.set([de,.1,Ee]),A.uSpot=pe,Ce&&Cs!==ft&&(Cs=ft,z(g>0?1:-1))}if(le!==void 0&&le>he.street&&le<he.leaves+6&&pe>.1){const{x:g,z:E}=ao.searched(le),_=.13*pe*Math.min(1,le-he.street,he.leaves+6-le);S.visible=!0,S.position.set(g,E),S.width=S.height=14,S.alpha=_,A.uSpotFrom.set([-16,34,-20]),A.uSpotTo.set([g,.1,E]),A.uSpot=_}const _e=!Ke&&!Rs&&le===void 0?oo:void 0,ko=ie("trains")&&!((Js=_e==null?void 0:_e.shift)!=null&&Js.rail)&&Uo.trains>.03?wa($):void 0;k.forEach(([g,E],_)=>{const j=ko?ko.way*(ko.along-_*18.2):999;if(g.visible=E.visible=Math.abs(j)<110&&we>.05,!ko)return;const de=ko.way>0?-38.8:-43.2;Me[5].list.add(j,10.6,de,ko.way>0?0:Math.PI,_,0,5,pe),g.position.set(j,de+3),E.position.set(j,de+6),g.width=E.width=26,g.height=E.height=16,g.alpha=.16*we,E.alpha=.06*we}),A.uSunColour[0]>=.05&&Y.sun(A.uSun),Ae=0;for(const g of f.people){if(!g.shown||J(g.seed,7)>Ut||(Ae++,!ir(A.uCamera,g.x,1,g.z,4)||Ke&&!Rs&&Math.abs(g.x)<17.5&&Math.abs(g.z)<13.5||Oa(ue,g.x,g.z)))continue;const E=g.task==="watch"&&g.v<.3?Hs:0,_=E===1&&ue===void 0&&Math.hypot(g.x,g.z)<27,j=E||g.task==="watch"?!1:ce>.15?J(g.seed,21)<.84:Je>.4?J(g.seed,21)<.3:!1,de=.92+.17*J(g.seed,31),Ee=Us?nr(Qe,J(g.seed,71),J(g.seed,73)):-1,ye=Ee>=0&&Ee===Qe.winner&&!j&&!D&&!E&&g.v<.3&&Math.sin($*.45+g.seed)>1-Qe.joy;re.add(g.x,g.z,g.turn,g.phase,g.seed%997+(Ee+1)*lr,g.v,ye||E===2&&J(g.seed,61)<.7?-9.4:_?-9.3:+j,de),me.add(g.x,0,g.z,g.turn,j?.62:.46,j?.62:.5,.62,0)}const No=ys.draw({clock:$,still:D,event:ie("gala")?(Qs=M.gala)==null?void 0:Qs.t:void 0,rain:ce,burn:pe,dt:Ce},{walkers:re,patches:me,cars:Me[6].list,flashes:Zo,headlamps:_t});Ae+=No.people,A.uGala=No.level,f.close(No.level>0),R.alpha=.4*No.light,Et=Ye.draw({clock:$,still:D,burn:pe,dim:ut,evening:oo.evening,dark:oo.dark,shift:_e==null?void 0:_e.shift,damage:_e==null?void 0:_e.damage},{walkers:re,patches:me,flashes:Zo}),Ae+=Et,Zo.send(ws),A.uMend.set(Ye.mend),f.avoid(Ye.taken),Ae+=ao.draw(le,$,pe,{walkers:re,patches:me,headlamps:_t},M.chaseAftermath,D),Ae+=(se==null?void 0:se.draw(ue,$,D,me,ie("lightning"),ie("skins")))??0,A.uHoles=(se==null?void 0:se.missing)??0,se&&A.uHole.set(se.holes),Ye.hole&&!A.uHoles&&(A.uHoles=1,A.uHole.set([...Ye.hole[0],0,...Ye.hole[1],0]));for(let g=dt;g<T.length;g++)T[g].visible=y[g].visible=!1;if(Rt&&ce<.3)for(const{x:g,y:E,z:_,turn:j,seed:de}of E0)Ae++,re.add(g,_,j+.12*Math.sin($*.4+de),Math.PI,de,0,0,Math.floor(E)*20+1.4);if(ce<.3)for(const{x:g,y:E,z:_,turn:j,seed:de}of ya($))Ae++,re.add(g,_,j,Math.PI,de,0,0,E*20+.98);if(oo.watching){Ae++;const[g,E]=La;re.add(g,-12.4,-Math.PI/2+.2*Math.sin($*.19),Math.PI,377,0,0,E*20+.98)}const co=ie("neighbours")?ba($,je,oo.day,ce):void 0;co&&(Ae++,re.add(co.x,co.z,co.turn,co.walking?co.gone*4.4:Math.PI,409,co.walking?.8:0,0,So.roof*20+.98)),Ss.forEach((g,E)=>{(E+.5)/Ss.length>He*.95||ce>.5&&E>24||(Ae++,re.add(g.x,g.z,g.turn+.1*Math.sin($*.23+g.seed),Math.PI,g.seed,0,0,.98),me.add(g.x,0,g.z,0,.5,.5,.6,0))}),re.send(Ie),me.send(jo),Me.forEach(g=>g.list.send(g.mesh)),Ge.visible=ie("steam");const Ks=Math.max(ce,Je)*Math.min(1,Ne.fallLevel);Jo.visible=Ks>.03&&!D,Jo.geometry.instanceCount=Math.max(1,Math.round(us*Math.min(1,Ks*(Je>ce?1:.6+.4*yo))));for(const[g,E]of[[h,b.low],[q,b.high]])e.render({container:g.outer,target:E,clearColor:[0,0,0,0]}),E.source.updateMipmaps();Qo.visible=He>.1,Qo.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*He))),ks.visible=!N&&!Ke&&(nt>.01||No.level>0);const{uHaze:$t}=A,Ho=[$t[0],$t[1],$t[2]],Xt=ie("reflections")||A.uWet>.05,F0=Lo&&!Xt;if(Xt){A.uMirror=-1,A.uSize.set([Ze/2,eo/2]),P.update();for(const g of To)g.state=Oe;De(I,go,ct),De(I,et,ct,!1),ao.reflection.visible&&!D&&De(I,ao.reflection,ct,!1),H.source.updateMipmaps(),Lo=!0}else Lo&&(De(I,L0,[0,0,0]),H.source.updateMipmaps(),Lo=!1);(Xt||F0)&&Y.draw(),A.uMirror=1,A.uSize.set([Ze,eo]),P.update();for(const g of To)g.state=Q;Y.hang(),se==null||se.shade(),De(ee,go,Ho),De(ee,St,Ho,!1),ue!==void 0&&De(ee,Pt,Ho,!1),De(ee,et,Ho,!1),De(ee,ot,Ho,!1),B.source.updateMipmaps();const Fo=At.uniforms;Fo.uPixel.set([1/Ze,1/eo]),Fo.uFinish.set([Ne.glowLevel*1.1,ie("vignette")?.5:0,ie("grain")?.03:0,1+.35*we-.12*qe]),Fo.uTime=D?0:$%60,Fo.uNight=we,Fo.uRough=Math.min(1,He*(.35+.65*we)),At.update(),Ct.sheet.scale.set(ro.width,ro.height),e.render({container:Ct.root,target:ro}),Tt.sheet.scale.set(Ft,rt),e.render({container:Tt.root,clear:!0,...N&&{target:N.target}}),wo=!0},refresh(){m(),Y.refresh()},rest(){if(G.rest(),qt.rest(),ys.rest(),ao.rest(),tt=void 0,wo=!1,++Ps===ha){for(const M of[ee,I])M.resize(16,16,1);ro.resize(16,16),Y.resize(64,64),Lo=!0}},snapshot:()=>({market:wo,marketPeople:wo?Ae:0,marketCrew:wo?Et:0,marketFilms:wo?Ts:0}),dispose(){Mt=!0,se==null||se.dispose(),Pt.destroy({children:!0}),G.dispose(),qt.dispose(),et.destroy({children:!0}),ot.destroy({children:!0}),bs.destroy(!0),go.destroy({children:!0}),St.destroy({children:!0});for(const{root:M}of[Ct,Tt])M.destroy({children:!0});Y.dispose(),h.outer.destroy({children:!0}),u.outer.destroy({children:!0}),q.outer.destroy({children:!0}),new Set(oe).forEach(M=>M.destroy()),I.destroy(),ee.destroy(),H.destroy(!0),B.destroy(!0),ro.destroy(!0),K.destroy(),Object.values(b).forEach(M=>M.destroy(!0)),n.destroy(!0),s.round.destroy(!0),s.beam.destroy(!0)}}}export{B1 as createStreet};
