const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-C69q-uNk.js","./index-Bf2Ko_ww.js","./index-BSUeD4ZU.css","./view-D_bVQULY.js","./flashes-DYX9nwia.js","./vertices-C6--6X6v.js","./kits-D8xSgBLU.js","./shaders-Bs5lF4pA.js","./props-BmwboJCt.js","./forms-B0fQ0i4e.js","./wreck-RGduXRep.js","./shaders-plC9uTdF.js","./alien-Chd7n5Q7.js","./layers-5PFNMZDM.js","./blaze-Cc0amD1i.js","./folk-cl6hTjJQ.js","./stage-DIsXaJEb.js","./settle-nNz9P8NI.js","./figure-BGILRyHe.js","./presence-w18bhyFF.js","./pit-Dgcq10q0.js","./stage-C2i76JC7.js","./stage-C-MNWGUL.js","./shader-BnYVsuoi.js","./stage-BvoK5Zsa.js"])))=>i.map(i=>d[i]);
import{b8 as _s,aa as Gs,aP as Ma,ec as qa,ah as Po,Z as Sa,a5 as Bo,ed as J0,ee as Pe,ef as Me,eg as Xo,eh as Oo,ei as lt,ej as Go,ek as nt,A as se,el as Pa,em as Aa,en as C0,eo as Ca,ep as Q0,T as Uo,D as Lo,N as Z0,c9 as ea,eq as oa,er as Ta,es as Ea,et as La,eu as Va,ev as Oa,ew as Ua,ex as T0,bu as ye,bf as Ao,ey as _e,bh as Ra,ez as Na,eA as _a,eB as Ha,eC as Fa,eD as Ia,br as Ba,bt as Da,bG as E0,P as We,S as Hs,eE as Ga,eF as Wa,eG as L0,eH as Tt,eI as $a,J as Wo,af as Rt,bk as Nt,b as oo,aL as Fs,eJ as Xa,eK as ja,bj as ee,bl as uo,ag as Co,bm as Ya,aK as Ka,aZ as V0,eL as Ja,eM as Qa,eN as Za,eO as O0,eP as er,ak as or,al as tr,eQ as sr,eR as ar,eS as rr,eT as ir,eU as nr,eV as lr,eW as cr,eX as ur,eY as dr,eZ as fr,e_ as hr,e$ as pr,f0 as vr,I as mr,f1 as xr,e as gr,X as at,f2 as wr,f3 as yr,f4 as To,aw as br,f5 as kr,f6 as zr,f7 as Mr,f8 as ws,f9 as qr,aG as Sr}from"./index-Bf2Ko_ww.js";import{s as Pr,k as Ar,m as Cr,n as U0,p as Tr,q as Er,v as Lr,r as Vr,A as Or}from"./view-D_bVQULY.js";import{m as ft,M as R,c as He,a as dt,l as ct,q as ta,g as Ur,C as R0,e as Rr,y as Nr,h as _r,k as Hr,r as Fr,s as Do,n as Ir,z as Br,d as Dr,o as ys,p as Gr,f as Wr,A as $r,B as Xr,i as jr,u as Yr,D as Kr,E as Jr,F as Qr,w as bs,j as Zr,G as ei}from"./vertices-C6--6X6v.js";import{a as oi,f as ti}from"./flashes-DYX9nwia.js";import{c as si,v as ai,e as ri}from"./settle-nNz9P8NI.js";import{c as ii,b as ni,p as li,a as ci,s as Ce,l as No,e as sa,M as ut,g as Fo}from"./shaders-Bs5lF4pA.js";const ui=16.5,di=[-.36,-.62,.62],fi=1.8,hi=8,pi={cop:{far:[7.6,3,15],up:[.5,-.9,7]},brute:{far:[10.5,4.5,17],up:[.3,-1.4,8]}},vi=.3,N0=-.3,Et=.5,ks=3,_0=(e,o,r)=>[e[0]+Math.sin(o)*r,e[1],e[2]+Math.cos(o)*r],zs=([e,o,r],l)=>l<0?e+(e-o)*l:e+(r-e)*l;function $o(e,o){let r=[0,0,0],l=0;for(let z=0;z<6;z++){const a=Pr(o-z*.06);if(!(a!=null&&a[e]))continue;const{film:m,t:p}=e==="brute"&&a.foe?a.foe:{film:a.film,t:a.t};r=Gs(r,m.partAt(e,Ma.chest,p)),l++}return l?[r[0]/l,r[1]/l,r[2]/l]:void 0}function mi(e){const o=$o("cop",e),r=$o("brute",e);if(!o||!r)return N0;const l=r[0]-o[0],z=r[2]-o[2];if(Math.hypot(l,z)<.5)return N0;const m=Math.atan2(-z*Math.sign(l||1),Math.abs(l));return m*Math.min(1,(Math.PI/2-Math.abs(m))/vi)}const H0=new Map;function xi(e){let o=0,r=0;for(let l=Math.ceil((e-ks)/Et);l*Et<e+ks;l++){let z=H0.get(l);z===void 0&&H0.set(l,z=mi(l*Et));const a=1-((l*Et-e)/ks)**2;o+=z*a,r+=a}return o/r}const gi=4.4,F0=[.46,.9,1.4,1.9,2.4],wi=[-1.2,-.8,-.4,0,.4,.8,1.2],yi=(e,o)=>Math.max(...wi.map(r=>{const[l,,z]=e(o+r);return F0.filter(a=>Ar([l,z],o+r,a)).length/F0.length*(1-(r/1.25)**2)}));function bi(e,o,{round:r,up:l,near:z}){if(e==="street"){const u=$o("cop",o),k=$o("brute",o),n=u&&k?_s(u,k,.5):u??k??[1.2,1.9,-2],[v,,S]=_0([0,0,0],zs(di,r),ui),y=v-n[0],x=S-n[2],O=Math.hypot(y,x)||1,C=Math.max(1,hi/O);return{eye:[n[0]+y*C,fi+Math.max(0,l)*3.2,n[2]+x*C],rest:[n[0],n[1]-Math.min(0,l)*2,n[2]],fov:34-17*z}}const a=e==="first"?"cop":e==="second"?"brute":void 0,m=a&&$o(a,o);if(!m)return;const{far:p,up:t}=pi[a],f=u=>_0($o(a,u)??m,xi(u)+Math.PI*r,zs(p,-z)),[c,,i]=f(o),s=Math.max(.45,m[1]+zs(t,l));return{eye:[c,s+Math.max(0,gi-s)*yi(f,o),i],rest:m,fov:40}}const Ms=([e,o,r],l)=>l<0?e+(e-o)*l:e+(r-e)*l;function ki(e,o){let r=[0,0,0],l=0;for(let z=0;z<5;z++){const a=si(o-z*.09)[e];a&&(r=Gs(r,[a.x,(a.y??0)+1.25,a.z]),l++)}return l?[r[0]/l,r[1]/l,r[2]/l]:void 0}function zi(e,o,{round:r,up:l,near:z}){if(e==="street"){const f=qa(o),c=f?[Po.x,4.5,Po.z]:[Po.x,1.4,Po.z+2],i=Ms([-.42,-.72,.5],r),s=f?21:16;return{eye:[Math.sin(i)*s,1.8+Math.max(0,l)*5,Po.z+2+Math.cos(i)*s],rest:[c[0],c[1]-Math.min(0,l)*6,c[2]],fov:(f?46:38)-18*z}}const a=e==="first"?"salazar":e==="second"?"amos":void 0,m=a&&ki(a,o);if(!m)return;const p=Math.atan2(m[0]-Po.x,m[2]-Po.z)+.5+Math.PI*r,t=Ms([4.6,2.2,12],-z);return{eye:[m[0]+Math.sin(p)*t,Math.max(.4,m[1]+Ms([.55,-.8,6],l)),m[2]+Math.cos(p)*t],rest:Gs(m,[0,.25,0]),fov:44}}const Mi=[-9,17.5,32];function qi(e,o,r=!1){const l=ai(e),z=Sa((e-Bo.spine)/1.2),a=l.from??Mi,m=r?0:l.shake??0,p=i=>m*.32*Math.sin(e*(47+i*9)+i*2),t=[l.x+p(0),(l.y??2.5)+p(1),l.z+p(2)],f=[l.x+a[0],(l.y??2.5)+a[1],l.z+a[2]],c=2*Math.atan(l.wide/2/Math.hypot(...a))*180/Math.PI;return{eye:_s(o.eye,f,z),rest:_s(o.rest,t,z),fov:o.fov+(c-o.fov)*z,near:z,tilt:(l.tilt??0)*z}}const xo=5527647,Ws=1776674,Vo={x:24.5,y:10.3,z:19.5};function Si(e){const o=[],r=[],l=[],z=[],a=[],m=[],p=[],t=(s,u)=>s+(u-s)*e(),f=s=>s[Math.floor(e()*s.length)],c=ft();return{m:c,random:e,between:t,pick:f,forget:s=>{const u=[o,r,l,z,a,m,p],k=u.map(v=>v.length),n=c.mark();s(),c.back(n),u.forEach((v,S)=>{v.length=k[S]})},lights:o,vents:r,blocks:l,guests:z,lurkers:a,counters:m,hung:p}}const Ae={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function Pi(e){const o=ft(),r=[],l=([m,p,t],f,c,i,s,u,k=0)=>{const n=e[0]-m,v=e[2]-t,S=Math.hypot(n,v),y=n/S,x=v/S,O=Math.cos(i),C=Math.sin(i),A=[x,0,-y],N=[-y*C,O,-x*C],U=[y*O,C,x*O],T=(b,M)=>[0,1,2].map(d=>[m,p,t][d]+A[d]*(b-.5)*f+N[d]*M*c+U[d]*k);for(let b=0;b<s;b++)for(let M=0;M<s;M++){const d=b/s,w=(b+1)/s,q=M/s,P=(M+1)/s,_=K=>u[0]+(u[2]-u[0])*K,I=K=>u[1]+(u[3]-u[1])*K;o.quad(T(d,q),T(w,q),T(w,P),T(d,P),[_(d),I(q),_(w),I(P)])}},z=[0,0,1,1],a=(m,p,t,f,c,i,s,u)=>o.use({kind:Ae.beam,colour:s,seed:u}).turned([m,p,t],[[f,0],[(f+c)/2,i/2],[c,i]],28);a(38,.1,0,2.2,10,13,16730800,.11),o.use({kind:Ae.face,colour:16734900,seed:.11,sway:4}),l([39.5,4,2],25.5,22.6,.5,40,z);for(let m=0;m<4;m++)o.use({kind:Ae.word,colour:5955839,seed:.13,extra:m}),l([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],m*.22);r.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),a(-40,.1,0,1.6,6,9,4915160,.37),o.use({kind:Ae.hand,colour:8060902,seed:.37,sway:3.5}),l([-40,2.4,0],24,24,.42,32,z);for(let m=0;m<4;m++)o.use({kind:Ae.word,colour:16765024,seed:.41,extra:m}),l([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],m*.2);r.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),o.use({kind:Ae.chef,colour:16756832,seed:.29,sway:1.6}),l([Vo.x,Vo.y+2.6,Vo.z],9.4,10.4,.38,24,z),a(Vo.x,Vo.y+2.55,Vo.z,1.6,3.4,5,16752704,.29);{const{x:m,y:p,z:t}=J0,f=16730764;o.use({kind:Ae.beam,colour:f,seed:.52,extra:1}).turned([m,p+.7,t],[[1.5,0],[3,6],[4.6,12]],28),o.use({kind:Ae.dancer,colour:f,seed:.52}),l([m,p+2,t],11.45,14.5,.38,1,z),r.push({x:m,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:m,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let c=0;c<4;c++)o.use({kind:Ae.sky,colour:16770752,seed:c/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([m,p,t,f,c])=>{const i=[5810431,16730736,13623551,10119935][f];for(let s=0;s<5;s++)o.use({kind:Ae.word,colour:i,seed:c,extra:s}),l([m,p,t],4.2,12.1,.3,1,[f/4,1,(f+1)/4,800/1536],s*.24);r.push({x:m,z:t+2,r:12,colour:i,power:.6,seed:c})});for(const m of[0,.5]){const f=[];for(let i=0;i<=30;i++){const s=i/30,u=4.6-s*8.6,k=1.25*Math.sin(Math.PI*Math.min(1,s*.93+.055)**.62)**.85+.05,n=k*1.08,v=k*.82;f.push(Array.from({length:17},(S,y)=>{const x=y/16*Math.PI*2;return[u,Math.cos(x)*n,Math.sin(x)*v]}))}o.use({kind:Ae.koi,colour:16740400,seed:m});for(let i=0;i<30;i++)for(let s=0;s<16;s++)o.quad(f[i+1][s],f[i][s],f[i][s+1],f[i+1][s+1],[(i+1)/30,s/16,i/30,(s+1)/16]);o.use({kind:Ae.fin,colour:16751200,seed:m});const c=(i,s,u,k)=>{for(let n=0;n<6;n++){const v=(S,y,x)=>[S[0]+(y[0]-S[0])*x,S[1]+(y[1]-S[1])*x,S[2]+(y[2]-S[2])*x];o.quad(v(i,s,n/6),v(i,s,(n+1)/6),v(k,u,(n+1)/6),v(k,u,n/6),[0,n/6,1,(n+1)/6])}};c([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),c([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),c([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const i of[-1,1])c([2.4,-.35,i*.75],[1.4,-.4,i*.8],[-.4,-.7,i*3],[1.3,-.6,i*3.1])}r.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let m=0;m<18;m++)for(const p of[-1,1])o.use({kind:Ae.moth,colour:m%3?16765498:7012330,seed:m/18,extra:p}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return o.use({kind:Ae.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...o.build(),spills:r}}const Ro=12,Ai=18,ce={w:2304,h:2048,tall:768,wide:192,ticker:1920},Is=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],Bs=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function Ci({m:e,random:o,between:r,pick:l,lights:z,vents:a,hung:m}){function p(s,u,k,n,v,S=Math.floor(o()*Ro)){const y=n*.25,x=o(),O=Bs[S%12],C=S/Ro,A=[C,ce.tall/ce.h,C+1/Ro,0],N=3.1;v==="z"&&m.push({x:s,y:u,z:k,h:n,seed:x,which:S}),e.use({colour:Ws}).box([s,u,k],v==="z"?[y+.16,n+.16,.3]:[.3,n+.16,y+.16]),e.use({kind:R.sign,glow:N,seed:x}),v==="z"?e.quad([s-y/2,u-n/2,k+.17],[s+y/2,u-n/2,k+.17],[s+y/2,u+n/2,k+.17],[s-y/2,u+n/2,k+.17],A):e.quad([s-.17,u-n/2,k-y/2],[s-.17,u-n/2,k+y/2],[s-.17,u+n/2,k+y/2],[s-.17,u+n/2,k-y/2],A),z.push({x:v==="z"?s:s-2,z:v==="z"?k+2:k,r:n*1.05+1.5,colour:O,power:.36,high:!0,seed:x},{x:v==="z"?s:s-3,z:v==="z"?k+3:k,r:9,colour:O,power:.28*Math.max(.15,1-u/26),seed:x})}let t=[];const f=()=>{if(!t.length){t=Is.map((s,u)=>u);for(let s=t.length-1;s>0;s--){const u=Math.floor(o()*(s+1));[t[s],t[u]]=[t[u],t[s]]}}return t.pop()};function c(s,u,k){const n=f(),v=Is[n],S=o(),y=4.5,x=n>13,O=(b,M,d)=>u==="z"?[b,M,d]:[d,M,b];e.use({kind:R.shop,colour:v.light||3158840,seed:n+S*.98,glow:1,extra:y}).quad(s(0,0,.1),s(y,0,.1),s(y,3.45,.1),s(0,3.45,.1),[0,0,y,3.45]),e.use({colour:l([3813418,2830390,4861738,3095094]),seed:S}).box(s(-.12,1.9,.2),O(.26,3.8,.4)).box(s(y/2,3.52,.3),O(y+.2,.16,.6));const C=Math.floor(n/3),A=n%3/3,N=(ce.tall+C*ce.wide)/ce.h,U=.22;if(e.use({kind:R.sign,glow:x?.12:2.5,seed:x?.5:S}).quad(s(.05,3.62,.34),s(y-.05,3.62,.34),s(y-.05,4.75,.34-U),s(.05,4.75,.34-U),[A,N+ce.wide/ce.h,A+1/3,N]),v.power){const[b,,M]=s(y/2,0,1.7);z.push({x:b,z:M,r:6.2,colour:v.light,power:v.power,seed:x?.5:S})}const T=(b,M,d,w)=>{for(let q=0;q<=b;q++)e.use({kind:R.lamp,colour:M[q%M.length],glow:5,extra:5,seed:q/6%1}).box(s(y*q/b,d,w),[.15,.15,.15])};if(n===0){for(let w=0;w<5;w++)e.use({kind:R.cloth,colour:9382430,sway:1,seed:o()}).quad(s(.5+w*.72,2.3,.55),s(1.16+w*.72,2.3,.55),s(1.16+w*.72,3.3,.5),s(.5+w*.72,3.3,.5));const[b,M,d]=s(y-.5,5.2,.7);a.push({x:b,y:M,z:d,size:1.7,rise:9,warm:1,market:!1}),e.use({colour:xo}).box([b,4.4,d],[.4,1.9,.4])}else if(n===1)T(14,[16765503,16727406,3528447],3.5,.65),T(14,[16727406,3528447,16765503],4.85,.3);else if(n===2)for(let b=0;b<3;b++)e.use({colour:16759088,kind:R.lamp,glow:1.6}).turned(s(.5+b%2*.5+(b===2?-.25:0),b===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(n===3||n===4){const b=n===3?16722474:2817930,M=s(y-.4,5.9,1);for(const d of[[1.7,.55],[.55,1.7]])e.use({kind:R.lamp,colour:b,glow:3.4,extra:n===3?6:0,seed:S}).box(M,u==="z"?[d[0],d[1],.3]:[.3,d[1],d[0]]);z.push({x:M[0],z:M[2],r:4.5,colour:b,power:.5,seed:S})}else if(n===6)for(let b=0;b<11;b++){const M=.4+b%4*.9+r(-.1,.1),d=Math.floor(b/4)*.72,w=s(M+(d?.3:0),d+.36,1.1+r(-.1,.15));e.use({colour:l([3878696,5592666,2500395]),seed:o()}).box(w,[.8,.68,.7],k);const q=(P,_)=>s(M+(d?.3:0)+P,d+.36+_,1.62);e.use({kind:R.shop,colour:8038655,seed:16+o()*.98,glow:1,extra:.6}).quad(q(-.3,-.22),q(.3,-.22),q(.3,.24),q(-.3,.24),[0,0,.6,.46])}else if(n===7){const b=s(y/2,6.6,1.2),M=1.25;for(let d=0;d<26;d++){const w=d/26*Math.PI*2,q=16*Math.sin(w)**3/16,P=(13*Math.cos(w)-5*Math.cos(2*w)-2*Math.cos(3*w)-Math.cos(4*w))/16;e.use({kind:R.lamp,colour:16726662,glow:5.5,extra:5,seed:d/13%1}).box(u==="z"?[b[0]+q*M,b[1]+P*M,b[2]]:[b[0],b[1]+P*M,b[2]+q*M],[.2,.2,.2])}z.push({x:b[0],z:b[2],r:6,colour:16726662,power:.7,seed:S})}else if(n===8)for(let b=0;b<6;b++)e.use({colour:12109e3,seed:o()}).box(s(.6+b%3*.95,.22+Math.floor(b/3)*.4,1),O(.85,.38,.6),0).use({kind:R.goods,colour:9417924,seed:o()*.9,glow:.5}).box(s(.6+b%3*.95,.43+Math.floor(b/3)*.4,1),O(.7,.06,.46));else if(n===12){const b=s(.35,1.5,.65);e.use({kind:R.lamp,colour:16777215,glow:2,extra:7}).turned(b,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([b[0],b[1]+1.5,b[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(n===13)for(let b=0;b<3;b++)e.use({colour:4863268}).box(s(1+b*1.2,.5,1),O(1,1,.5)).use({kind:R.goods,colour:l([9058858,3824250,10127962]),seed:o()*.9,glow:.3}).box(s(1+b*1.2,1.03,1),O(.9,.1,.42))}function i(s,u,k,n){e.use({kind:R.poster,glow:1.9,seed:n,extra:1}).quad(s,u,[u[0],u[1]+k,u[2]],[s[0],s[1]+k,s[2]],[0,1,1,0]);const v=-(u[2]-s[2]),S=u[0]-s[0],y=Math.hypot(v,S)||1;e.use({colour:xo});for(let x=0;x<=4;x++){const O=x/4;e.wire([s[0]+(u[0]-s[0])*O,s[1]-.3,s[2]+(u[2]-s[2])*O],[s[0]+(u[0]-s[0])*O-S/y*0,s[1]-1.6,s[2]+(u[2]-s[2])*O],.07)}z.push({x:(s[0]+u[0])/2-v/y*-4,z:(s[2]+u[2])/2+S/y*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:p,shopFront:c,poster:i}}const Ti=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function Ei(e){const{m:o,random:r,between:l,pick:z,forget:a,lights:m,vents:p,blocks:t,guests:f}=e,{hanging:c,shopFront:i,poster:s}=Ci(e);function u(n,v,S,y,x,O){const C=v-n,A=y-S;o.use({kind:R.roof,colour:z([4934997,5722959,4147022,5917253]),seed:r()}).quad([n,x,y],[v,x,y],[v,x,S],[n,x,S],[0,0,C,A]),o.use({colour:6973290,seed:.3});for(const b of[S+.15,y-.15])o.box([(n+v)/2,x+.45,b],[C,.9,.3]);for(const b of[n+.15,v-.15])o.box([b,x+.45,(S+y)/2],[.3,.9,A-.6]);if(O)return;const N=n+C*l(.2,.8),U=S+2.6;o.use({colour:7828076,seed:.5}).box([N,x+1.4,U],[3.2,2.8,3.2]).use({colour:2830390}).box([N,x+1.1,U+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:R.lamp}).box([N,x+2.45,U+1.7],[.5,.16,.16]),m.push({x:N,z:U+2.6,r:3.6,colour:16761466,power:.5,high:!0});const T=Math.max(1,Math.floor(A/8));for(let b=0;b<T;b++){const M=S+A*(b+.62)/T,d=Math.floor(l(2,Math.min(7,C/2)));for(let w=0;w<d;w++){const q=n+1.6+w*1.75;if(q>v-1.4)break;o.use({colour:10132638,seed:r()}).box([q,x+.65,M],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:r()}).turned([q,x+1.21,M],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([n+C*.5,x+.22,M+1.1],[C*.8,.16,.16]).box([n+C*.5,x+.22,M+1.4],[C*.8,.1,.1])}if(r()<.55){const b=v-2.6,M=y-2.8;o.use({colour:10259316,seed:r()}).turned([b,x+1.5,M],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:xo});for(const[d,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([b+d*.85,x+.75,M+w*.85],[.12,1.5,.12])}if(r()<.6){const b=n+C*.3,M=S+A*.3,d=l(4,9);o.use({colour:xo}).wire([b,x,M],[b,x+d,M],.06),o.box([b,x+d/2,M],[.12,d,.12]).use({colour:16722464,kind:R.lamp,glow:5,seed:.77,extra:2}).box([b,x+d,M],[.28,.28,.28])}if(r()<.5){const b=S+A*.5,M=n+1.5,d=Math.min(v-1.5,M+7);o.use({colour:xo}).box([M,x+1.1,b],[.08,2.2,.08]).box([d,x+1.1,b],[.08,2.2,.08]).wire([M,x+2.1,b],[d,x+2.1,b],.025);for(let w=M+.5;w<d-.6;w+=.95)o.use({colour:z([14210248,9348792,12085852,13218410,5991306]),kind:R.cloth,sway:1,extra:3}).quad([w,x+1.05,b],[w+.7,x+1.05,b],[w+.7,x+2.1,b],[w,x+2.1,b]).quad([w+.7,x+1.05,b-.02],[w,x+1.05,b-.02],[w,x+2.1,b-.02],[w+.7,x+2.1,b-.02])}r()<.5&&p.push({x:n+C*.7,y:x+1.4,z:S+A*.4,size:1.6,rise:5,warm:.1,market:!1})}function k(n,v,S,y,x,O=Math.floor(r()*4),C=!0,A=0,N=!1){const U=r(),T=z(Ti);t.push({x0:n,x1:v,z0:S,z1:y,h:x});const b=(M,d)=>{const w=Math.hypot(d[0]-M[0],d[2]-M[2]);o.use({kind:R.facade,colour:T,seed:O+U*.98,glow:C?1:0,extra:w}).quad([M[0],0,M[2]],[d[0],0,d[2]],[d[0],x,d[2]],[M[0],x,M[2]],[0,0,w,x])};if(b([n+A,0,y],[v,0,y]),b([n,0,S],[n,0,y-A]),A&&b([n,0,y-A],[n+A,0,y]),b([v,0,y],[v,0,S]),b([v,0,S],[n,0,S]),A?o.use({kind:R.roof,colour:4934997,seed:.4}).quad([n+A,x,y],[v,x,y],[v,x,S],[n+A,x,S],[0,0,9,9]).quad([n,x,y-A],[n+A,x,y],[n+A,x,S],[n,x,S],[0,0,9,9]):u(n,v,S,y,x,N),O===0)for(let M=7.2;M<x-2;M+=3.2)for(const[d,w,q,P]of[[n+1,y,v-1,y],[n,S+1,n,y-1]]){const _=w===P,I=_?q-d:P-w,K=(d+q)/2,J=(w+P)/2;o.use({colour:T,seed:U}).box(_?[K,M-.1,J+.6]:[K-.6,M-.1,J],_?[I,.2,1.2]:[1.2,.2,I]),o.use({colour:9277588,seed:U}).box(_?[K,M+.5,J+1.17]:[K-1.17,M+.5,J],_?[I,1,.07]:[.07,1,I]);for(let j=1.5;j<I-1;j+=l(2.4,6)){const B=_?[d+j,M+.4,J+.7]:[K-.7,M+.4,w+j];r()<.5?o.use({colour:11053220}).box(B,[.8,.75,.8]):o.use({colour:z([13156528,9348792,12085852,5991306,13214282]),kind:R.cloth,sway:1,extra:3}).box([B[0],M+1.25,B[2]],_?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let M=4.4;M<x;M+=O===2?3.2:6.4)o.use({colour:T,seed:U}).box([(n+A+v)/2,M,y+.12],[v-n-A,.3,.3]).box([n-.12,M,(S+y-A)/2],[.3,.3,y-S-A]);if(C){if(x>14&&(y<0&&y>-30&&(c(n+A+1.3,l(9,x-7),y+1,l(6,9),"z"),v-n>12&&c(v-1.4,l(9,x-6),y+1,l(5,8),"z")),n>0))for(let M=S+2;M<y-A-1;M+=l(5,9))c(n-1.1,l(7.5,Math.min(x-5,22)),M,l(4,8),"x");if(y<0&&y>-30)for(let M=n+A+.2;M<v-4.4;M+=4.8)i((d,w,q)=>[M+d,w,y+q],"z",0);if(n>0&&n<20&&y>-30)for(let M=S+.3;M<y-A-4.4;M+=4.8)i((d,w,q)=>[n-q,w,M+d],"x",-Math.PI/2);if(x>12)for(let M=0;M<5;M++){const d=l(5.2,8.5),w=y+.22;o.use({colour:789777});let q=[n+A,d,w];for(let P=n+A+3;P<v;P+=3){const _=[P,d+l(-.35,.35),w];o.wire(q,_,.035),q=_}}o.use({colour:4014406,seed:U}).box([v-.5,x/2,y+.18],[.22,x,.22]).box([n-.18,x/2,y-A-.6],[.22,x,.22])}}k(Pe,34,-34,-Me,31,1,!0,8);{const v=[Pe-.3,8,-Me-8.1],S=[Pe+7.8,8,-Me+.4];s(v,S,5.1,0),s([v[0],8+6.4,v[2]],[S[0],8+6.4,S[2]],5.1,3),s([v[0],8+12.8,v[2]],[S[0],8+12.8,S[2]],5.1,5)}k(35,50,-33,-Me,22,0),k(51,66,-35,-Me,28,2),k(67,90,-34,-Me,19,3),k(Pe,33,-68,-48,26,3),k(34,56,-70,-48,38,1,!1),k(57,84,-70,-48,30,2,!1),k(Pe,36,-94,-69,40,2),k(37,66,-100,-72,48,1,!1),k(Pe,40,-150,-96,52,1,!1),a(()=>k(-32,-Pe,-33,-Me,24,3)),k(-47,-33,-33,-Me,32,0),k(-66,-48,-34,-Me,21,2),k(-34,-Pe,-66,-48,34,1),k(-60,-35,-68,-48,26,0,!1),k(-38,-Pe,-94,-68,30,3),k(-70,-39,-98,-70,44,2,!1),k(-44,-Pe,-150,-97,46,1,!1),k(-31,-Pe,Me,27,11,3,!1,0,!0),k(-46,-32,Me,29,14.5,0,!1),k(-32,-Pe,28,46,9,2,!1),k(-70,-47,Me,40,12,3,!1),k(Pe,32,Me,26,8.5,3,!0,0,!0),k(33,47,Me,28,13,0),k(48,70,Me,30,10,2),k(Pe,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const O of[-29.5,-18.5])for(const C of[19,26])o.use({colour:3812386}).box([O,11+1.6,C],[.14,3.2,.14]);for(let O=0;O<=4;O++){const C=19+7*O/4;for(let A=0;A<=12;A++){const N=A/12,U=.55*Math.sin(N*Math.PI);o.use({colour:16758629,glow:5,kind:R.lamp,seed:r(),sway:.4}).turned([-29.5+(-18.5- -29.5)*N,11+3.05-U,C],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:Ws}).wire([-29.5,11+3.2,C],[(-29.5+-18.5)/2,11+2.68,C],.015).wire([(-29.5+-18.5)/2,11+2.68,C],[-18.5,11+3.2,C],.015)}for(let O=0;O<6;O++){const C=-27.9+O%3*3.9,A=19+1.8+Math.floor(O/3)*3.4;o.use({colour:9067064}).turned([C,11+.8,A],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([C,11+.5,A],[.1,.7,.1]);for(const N of[-1,1])o.use({colour:3025452}).box([C+N*.85,11+.45,A],[.42,.5,.42]);for(const N of[-1,1])r()<.8&&f.push({x:C+N*.8,y:11+.2,z:A+l(-.3,.3),turn:N>0?Math.PI:0,seed:Math.floor(r()*900)});o.use({colour:16765066,glow:4,kind:R.lamp}).box([C,11+.95,A],[.1,.14,.1])}m.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function Li({m:e,random:o,between:r,pick:l,lights:z}){{for(const[t,f]of[[-130,-2.8],[-2.79,6.39],[6.4,16.19],[16.2,130]]){const c=(t+f)/2,i=f-t;e.use({colour:7171955,seed:.6}).box([c,10.4-.6,-41],[i,1.3,9]).use({colour:8619658}).box([c,10.4+.55,-41+4.4],[i,1,.22]).box([c,10.4+.55,-41-4.4],[i,1,.22]),e.use({colour:10264485,kind:R.gloss});for(const s of[-2.9,-1.5,1.5,2.9])e.box([c,10.4+.12,-41+s],[i,.12,.1])}for(let t=-96;t<=96;t+=16)e.use({colour:7171955,seed:.6}).box([t,4.57,-41],[1.7,9.14,2.4]),e.use({colour:xo}).box([t+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([t+8,10.4+5,-41],[.14,.14,8.6]);for(let t=-14;t<=14;t+=7)e.use({colour:16769712,glow:4,kind:R.lamp}).box([t,10.4-1.32,-41+3.6],[1.6,.1,.2]),z.push({x:t,z:-39,r:7,colour:16765338,power:.6})}const a=(m,p,t,f,c=!0)=>{const i=o();e.use({colour:3948614}).box([m,3.6,p],[.16,7.2,.16]).box([m+t*.9,7.15,p+f*.9],[Math.abs(t)*1.9+.1,.1,Math.abs(f)*1.9+.1]),e.use({colour:c?16767400:13624575,glow:6,kind:R.lamp,extra:8,seed:i}).box([m+t*1.6,7.05,p+f*1.6],[Math.abs(t)*.7+.28,.09,Math.abs(f)*.7+.28]),z.push({x:m+t*2,z:p+f*2,r:11,colour:c?16763276:11850495,power:.62,seed:i,pole:!0})};for(const m of[-84,-66,-50,-30,-18,18,30,42])for(const p of[-1,1])a(p*(Oo+.5),m,-p,0);for(const m of[-60,-44,-28,28,44,60])for(const p of[-1,1])a(m,p*(lt+.4),0,-p,!1);for(const[m,p]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const t=m*(Oo+.7),f=p*(lt+.7);e.use({colour:3159098}).box([t,3,f],[.18,6,.18]).box([t-m*1.8,5.9,f],[3.6,.12,.12]).box([t,5.4,f-p*1.2],[.12,.12,2.4]),e.use({colour:1316378}).box([t-m*3,5.9,f],[1.35,.46,.3]).box([t,5.4,f-p*2.1],[.3,.46,1.35]).box([t,2.9,f],[.4,.8,.4]),z.push({x:m*5.5,z:p*4.6,r:13,colour:16767144,power:.62});for(let c=0;c<3;c++)e.use({kind:R.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:10+c}).box([t-m*3+(c-1)*.42,6,f],[.34,.36,.36]),e.use({kind:R.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:13+c}).box([t,5.5,f-p*2.1+(c-1)*.42],[.36,.36,.34]);for(let c=0;c<2;c++)e.use({kind:R.lamp,colour:[2490288,16723748][c],glow:7,extra:16+c}).box([t,2.7+c*.36,f],[.44,.3,.44])}e.use({colour:789777});for(const m of[18,-18])for(let p=0;p<3;p++){let t=[m,8.4+p*.5,46];for(const f of[30,14,-14,-30]){const c=[m,8.4+p*.5,f],i=[m,7.8+p*.5,(t[2]+f)/2];e.wire(t,i,.03).wire(i,c,.03),t=c}}for(const m of[-90,-78,-60,-26,24,36])for(const p of[-1,1]){const t=p*(Oo+1.3),f=r(4.2,5.6);e.use({colour:3877922}).box([t,f*.35,m],[.24,f*.7,.24]).use({colour:2762274}).box([t,.06,m],[1.5,.1,1.5]);for(let c=0;c<9;c++){const i=c*2.4,s=r(.2,1.1),u=r(.75,1.25);e.use({kind:R.leaf,colour:l([5008188,6060606,4020794]),seed:o(),sway:.7}).turned([t+Math.cos(i)*s,f*.6+r(0,1.6),m+Math.sin(i)*s],[[.05,-u],[u*.8,-u*.55],[u,0],[u*.75,u*.55],[.03,u*.95]],7)}}}function Vi({m:e,random:o,between:r,pick:l,lights:z,vents:a,lurkers:m}){for(const[t,f,c]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let i=0;i<2;i++){const s=t+(c?0:i*1.15),u=f+(c?i*1.15:0);e.use({colour:i?13225684:11545130}).box([s,.95,u],[1.05,1.9,.8]).use({colour:i?12576511:16773336,glow:3,kind:R.goods,seed:40+i}).quad([s-.45,.7,u+.42],[s+.45,.7,u+.42],[s+.45,1.75,u+.42],[s-.45,1.75,u+.42],[0,0,2.4,1.6]),z.push({x:s,z:u+1.3,r:3.6,colour:14085375,power:.7})}for(let t=0;t<14;t++){const f=(t%2?1:-1)*(Oo+.9),c=t<7?-36+t*.75:20+t*.75;e.use({colour:l([10104880,3359311,11580600])}).box([f,.55,c],[1.5,.06,.06]).use({colour:1118742});for(const i of[-.55,.55])e.box([f+i,.33,c],[.62,.62,.05])}for(const[t,f]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])a.push({x:t,y:.1,z:f,size:2,rise:8,warm:0,market:!1});const p=(t,f)=>{for(let c=0;c<7;c++){const i=r(.28,.55);e.use({colour:l([1052948,1381916,1845794,2302762]),kind:c%3?R.gloss:R.plain,extra:24,seed:o()}).turned([t+r(-.9,.9),0,f+r(-.5,.5)],[[i*.8,0],[i,i*.4],[i*.8,i],[i*.2,i*1.3],[.08,i*1.6]],7)}for(let c=0;c<3;c++)e.use({colour:l([8018741,7033142]),extra:24,seed:o()}).box([t+r(-1.2,1.2),.2,f+r(-.7,.7)],[r(.5,.9),.4,r(.4,.7)],o()*3)};for(const[t,f]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])p(t,f);for(const[t,f]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){e.use({colour:4860956,extra:24,seed:.1}).turned([t,0,f],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),e.use({kind:R.lamp,colour:16742944,glow:9,extra:9,seed:o()}).turned([t,.8,f],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),z.push({x:t,z:f,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),a.push({x:t,y:1.6,z:f,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let c=0;c<4;c++){const i=c*1.7+o(),s=r(1,1.4);m.push({x:t+Math.cos(i)*s,y:0,z:f+Math.sin(i)*s,turn:Math.PI-i+Math.PI*2,seed:Math.floor(o()*900)})}}for(let t=0;t<26;t++){const f=t%2,c=f?r(19,68):r(-60,-19),i={x:c,y:0,z:-12.35,turn:-Math.PI/2+r(-.7,.7),seed:Math.floor(o()*900)};(c>0||c<Xo.x0-1)&&m.push(i)}for(const[t,f]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])a.push({x:t,y:.2,z:f,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:t,y:f,z:c}=Vo;for(const[i,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.use({colour:2829876}).box([t+i*2,f-.9,c+s*2],[.3,1.8,.3]).wire([t+i*2,f-1.8,c+s*2],[t-i*2,f,c+s*2],.05);e.use({colour:1921352,kind:R.gloss,extra:3}).turned([t,f,c],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([t,f+2,c],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),e.use({kind:R.ticker,colour:16753962,glow:5}).turned([t,f+.4,c],[[3.62,0],[3.62,1.6]],48),e.use({kind:R.lamp,colour:16760944,glow:3,extra:0}).turned([t,f+2.5,c],[[1.9,0],[1.9,.08],[1.6,.1]],30),z.push({x:t-3,z:c+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function Oi({m:e,random:o,between:r,pick:l,forget:z,lights:a,vents:m,counters:p}){function t(i,s,u,k,n){const v={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[k],S=Math.cos(v),y=Math.sin(v),x=(U,T,b)=>[i+U*S+b*y,T,s-U*y+b*S],O=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][n%7],C=u/2;e.use({colour:5914412,seed:.2}).box(x(0,.5,.55),[u*.94,1,.7],v).use({colour:3352095}).box(x(0,.9,-.95),[u*.94,1.8,.16],v);for(const U of[-C,C])for(const T of[-1,1])e.use({colour:2893346}).box(x(U*.97,1.3,T),[.09,2.6,.09],v);e.use({kind:R.goods,colour:l([14251819,13187374,14201404,9416255,14727562]),seed:n+o()*.9,glow:.7}).quad(x(-C*.92,1.03,.88),x(C*.92,1.03,.88),x(C*.92,1.03,.22),x(-C*.92,1.03,.22),[0,0,u,.66]),e.use({kind:R.cloth,colour:O,seed:o(),sway:.35,extra:1}).quad(x(-C*1.06,2.35,1.5),x(C*1.06,2.35,1.5),x(C*1.06,3.02,0),x(-C*1.06,3.02,0),[0,0,u,1]).quad(x(C*1.06,2.5,-1.25),x(-C*1.06,2.5,-1.25),x(-C*1.06,3.02,0),x(C*1.06,3.02,0),[0,0,u,1]),e.use({kind:R.cloth,colour:O,seed:o(),sway:1,extra:1}).quad(x(-C*1.06,1.98,1.52),x(C*1.06,1.98,1.52),x(C*1.06,2.36,1.5),x(-C*1.06,2.36,1.5),[0,0,u,.3]),e.use({colour:16764810,glow:6,kind:R.lamp,extra:3,seed:o()}).box(x(0,2.2,.75),[u*.7,.07,.09],v);for(const U of[-C,C])e.use({colour:n%3?16730662:16756816,glow:3.6,kind:R.lamp,extra:3,seed:o(),sway:1}).turned(x(U*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[A,,N]=x(0,0,1.3);if(a.push({x:A,z:N,r:5.2,colour:n%3?16751178:16757860,power:1.5,market:!0,seed:o()}),n%2===0){const[U,,T]=x(r(-C*.5,C*.5),0,.4);m.push({x:U,y:1.6,z:T,size:1.5,rise:8,warm:1,market:!0}),e.use({colour:16734748,glow:3.4,kind:R.lamp,extra:4,seed:o()}).box([U,1.06,T],[.7,.06,.4],v)}for(let U=0;U<3;U++)if(o()<.6){const T=x(-C*.7+U*C*.7,.24,1.75);e.use({colour:l([11549230,3108782,13676608])}).turned([T[0],0,T[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const U=x(C+.55,.3,-.5);e.use({colour:l([8018741,4156298])}).box(U,[.7,.6,.5],v+r(-.3,.3)).use({colour:l([13187374,9416255,14251819]),kind:R.goods,seed:o()}).box([U[0],.62,U[2]],[.58,.08,.4],v)}for(const U of[-.3,.3]){const[T,,b]=x(U*u,0,2.2);p.push([T,b,v+Math.PI/2+Math.PI])}}const f=i=>i();let c=0;for(let i=-20;i>-37;i-=5)i<-28&&t(15.2,i,3.9,"left",c),t(-15.2,i,3.9,"right",c++);for(let i=17;i<42;i+=5)c++,i%3===1&&t(13.6,i,3.9,"left",c),t(-15.2,i,3.9,"right",c++);for(let i=22;i<62;i+=5.2)c++,c%3===0&&t(i,-9.9,4.1,"near",c),t(i+1.4,11.6,4.1,"far",c++);for(let i=-22;i>-62;i-=5.2)c++,c%3===0&&(i>Xo.x0-2.5?z:f)(()=>t(i,-9.9,4.1,"near",c)),t(i-1,11.6,4.1,"far",c++);for(let i=-58;i<=58;i+=7.4)if(Math.abs(i)>17){e.use({colour:Ws});const s=+(i>Xo.x0&&i<Xo.x1);for(let u=s;u<8;u++){const k=S=>6.6-1.5*Math.sin(S*Math.PI),n=u/8,v=(u+1)/8;e.wire([i,k(n),-12.5+25*n],[i,k(v),-12.5+25*v],.02)}for(let u=1;u<12;u++){const k=u/12,n=-12.5+25*k;(u<=s?z:f)(()=>e.use({colour:(u+Math.round(i))%3?16732456:16759648,glow:3.4,kind:R.lamp,extra:3,seed:o(),sway:1}).turned([i,6-1.5*Math.sin(k*Math.PI),n],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}a.push({x:i,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:i,z:5,r:9,colour:16744512,power:.5,market:!0})}}const Ge={x:-47,z:-13,cell:3.2,ground:4.4,left:.32,wide:2.56,foot:.19,tall:2.18},qs=[[3,6],[2,7],[1,5],[2,8],[3,8]],Ui=[16726570,16761146,3858282,3837183,16734896];function Ri({m:e,lights:o}){const r=([f,c])=>({x:Ge.x+Ge.cell*f+Ge.left,y:Ge.ground+Ge.cell*c+Ge.foot});qs.forEach((f,c)=>{const{x:i,y:s}=r(f),u=Ge.z+.05,{wide:k,tall:n}=Ge;e.use({kind:R.home,seed:c,extra:k}).quad([i,s,u],[i+k,s,u],[i+k,s+n,u],[i,s+n,u],[0,0,k,n]),e.use({colour:3814188}).box([i+k/2,s-.06,u+.1],[k+.2,.1,.3])});const{x:l,y:z}=r(qs[3]),a=r(qs[4]).x+Ge.wide,m=z+Ge.tall+.12,p=Ge.z+.16,t=34;for(let f=0;f<=t;f++)e.use({kind:R.home,colour:Ui[f%5],glow:4,seed:6,extra:f/6%1}).box([l+(a-l)*f/t,m-.16*Math.abs(Math.sin(f/t*Math.PI*4)),p],[.11,.13,.11]);Ni(e),o.push({x:(Go.x0+Go.x1)/2,z:(Go.z0+Go.z1)/2,r:7,colour:15771903,power:.55,high:!0,garden:!0})}function Ni(e){const{x0:o,x1:r,z0:l,z1:z,roof:a,beds:m}=Go,p=a+1.7,t=a+2.7,f=(l+z)/2,c={kind:R.home,seed:5},i={colour:14212312},s=(u,k,n)=>e.use(c).quad(u,k,[k[0],n,k[2]],[u[0],n,u[2]]);s([o,a,z],[r,a,z],p),s([r,a,l],[o,a,l],p),s([o,a,l],[o,a,z],p),s([r,a,z],[r,a,l],p),e.quad([o,p,z],[r,p,z],[r,t,f],[o,t,f]).quad([r,p,l],[o,p,l],[o,t,f],[r,t,f]),e.quad([o,p,l],[o,p,z],[o,t,f],[o,t,f]).quad([r,p,z],[r,p,l],[r,t,f],[r,t,f]),e.use(i).box([(o+r)/2,t,f],[r-o+.2,.1,.12]);for(const u of[l,z])e.box([(o+r)/2,p,u],[r-o+.1,.09,.09]).box([(o+r)/2,a+.16,u],[r-o+.1,.32,.1]);for(let u=0;u<=5;u++){const k=o+(r-o)*u/5;for(const n of[l,z])e.box([k,a+.85,n],[.07,1.7,.07]).wire([k,p+.03,n],[k,t+.03,f],.035)}for(const u of[o,r])e.wire([u,a+.02,f],[u,t,f],.035);m.forEach(([u,k],n)=>{e.use({colour:7033142}).box([u,a+.28,k],[2.3,.56,1.2]).use({colour:2102799}).box([u,a+.55,k],[2.1,.06,1]);for(let v=0;v<8;v++)e.use({kind:R.leaf,colour:[6064702,8034888,4156998,9067114][(n+(v>>2))%4],seed:(n*8+v)*.083%1,sway:.15}).turned([u-.84+v%4*.56,a+.58,k+(v<4?-.24:.24)],[[.16,0],[.25,.16],[.17,.34+.07*(v*3%4)],[.02,.46+.07*(v*3%4)]],7)}),e.use({colour:3824250}).turned([o-.7,a,z-.5],[[.4,0],[.42,1],[.36,1]],12)}const _i=7628634,Io=9865329,Lt=9070132,I0=16760424,B0=16751164,Ss=16732030,D0=27;function Hi({m:e,lights:o,vents:r,blocks:l}){const{x0:z,x1:a,z0:m,z1:p,door:t}=Xo,f=8,c=p-5.5,i=(d=_i,w=.4)=>e.use({colour:d,seed:w}),s=(d,w,q=1.5,P=I0)=>e.use({kind:R.lamp,colour:P,glow:q}).box(d,w);l.push({x0:z,x1:a,z0:m,z1:c,h:14.5},{x0:z,x1:a,z0:c,z1:p,h:15.5},{x0:t-4.7,x1:t+4.7,z0:c,z1:p,h:18.5},{x0:z+2,x1:a-2,z0:m,z1:m+5,h:19.5});const u=(d,w,q,P,_,I,K=B0)=>{e.use({colour:1511951,seed:.1}).box([d,(w+q)/2,_],[P+.08,q-w,.1]);for(let J=w+I/2,j=0;J<q;J+=I,j++){const B=se(Math.round(d*100),j);e.use({kind:R.lamp,colour:K,glow:B<.14?.05:.22+.42*B*(1.25-.5*(J-w)/(q-w))}).box([d,J,_+.05],[P,I-.13,.06])}},k=[[f,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[d,w,q]of k){const P=5.5+q,_=p+q-P/2;i().box([t,w/2,_],[d*2,w,P]),i(Io,.7).box([t,w+.2,_+.1],[d*2+.5,.4,P+.3]).box([t,w-1,_+.08],[d*2+.16,.22,P+.1]),e.use({colour:4867648,kind:R.roof,seed:.3}).quad([t-d+.4,w+.42,p+q-.3],[t+d-.4,w+.42,p+q-.3],[t+d-.4,w+.42,c+.4],[t-d+.4,w+.42,c+.4],[0,0,d*2,5]),s([t,w+.06,p+q+.3],[d*2+.5,.09,.08])}for(const d of[-1,1]){for(let w=0;w<4;w++){const q=t+d*(4.95+w*1);i(Io,.6).box([q,10.6,p+.28],[.26,10.4,.56]).box([q,15.95,p+.28],[.34,.5,.66]),w!==3&&u(q+d*.5,7.2,14.4,.5,p+.03,1.2)}for(const w of[2.75,4.45])i(Io,.6).box([t+d*w,12.6,p+.75],[.3,13,.6]).box([t+d*w,19.3,p+.75],[.4,.6,.7]);u(t+d*3.6,7.4,16.8,.9,p+.48,1.34),o.push({x:t+d*6.2,z:p+1.6,r:7,colour:16754002,power:.8,high:!0}),e.use({colour:Lt,kind:R.gloss}).box([t+d*7.1,2,p+.1],[1.5,2.5,.2]),e.use({kind:R.lamp,colour:Ss,glow:.5}).box([t+d*7.1,2,p+.2],[1.2,2.2,.06])}for(let d=-2;d<=2;d++)u(t+d*.74,7.6,18.2-Math.abs(d)*1.1,.58,p+.93,.9+Math.abs(d)*.22,d?Math.abs(d)>1?12868138:B0:Ss),i(Io,.6).box([t+d*.74+.37,12.6-Math.abs(d)*.4,p+1],[.1,10.6,.2]);for(let d=-4;d<=4;d++){const w=d*.3,q=2.3-Math.abs(d)*.16,P=(_,I)=>[t+Math.sin(w)*_+Math.cos(w)*I,21.4+Math.cos(w)*_,p+.7];e.use({kind:R.lamp,colour:I0,glow:2.8}).quad(P(.5,-.07),P(.5,.07),P(q,.11),P(q,-.11)).quad(P(.5,.07),P(.5,-.07),P(q,-.11),P(q,.11))}o.push({x:t,z:p+2.4,r:8,colour:16747104,power:.6,high:!0});const n=6.4,v=p+3.2,S=4.2,y=5.7,x=d=>d/3,O=(ce.tall+5*ce.wide)/ce.h,C=ce.wide/ce.h;e.use({colour:3807774,seed:.2}).box([t,(S+y)/2,p+1.6],[n*2,y-S,3.2]).use({colour:Lt,kind:R.gloss}).box([t,y+.06,p+1.62],[n*2+.3,.14,3.4]).box([t,S-.04,p+1.62],[n*2+.3,.1,3.4]),e.use({kind:R.sign,glow:.8,seed:.5}).quad([t-5.9,S+.28,v+.03],[t+5.9,S+.28,v+.03],[t+5.9,y-.24,v+.03],[t-5.9,y-.24,v+.03],[x(2),O+C*.54,1,O+C*.06]);for(let d=0;d<=32;d++)for(const w of[S+.1,y-.06])e.use({kind:R.lamp,colour:16768922,glow:5,extra:5,seed:d/4%1}).box([t-n+d*n/16,w,v+.1],[.16,.16,.14]);for(const d of[-1,1])for(let w=0;w<8;w++)e.use({kind:R.lamp,colour:16768922,glow:5,extra:5,seed:w/4%1}).box([t+d*(n+.06),y-.06,v-w*.42],[.14,.16,.16]);e.use({kind:R.sign,glow:2.5,seed:.5}).quad([t-5.6,y+.25,v-.35],[t+5.6,y+.25,v-.35],[t+5.6,y+2.7,v-1.35],[t-5.6,y+2.7,v-1.35],[x(1),O+C,x(2),O]),e.use({colour:xo});for(const d of[-4.5,-1.5,1.5,4.5])e.wire([t+d,y+.1,v-1.7],[t+d,y+2.2,v-1.25],.05);for(let d=-3;d<=3;d++)e.use({kind:R.lamp,colour:16761468,glow:1.7}).box([t+d*1.5,1.5,p+.04],[1.24,2.9,.1]),e.use({colour:Lt,kind:R.gloss}).box([t+d*1.5+.75,1.6,p+.12],[.18,3.2,.24]);for(const d of[-1,1])e.use({colour:Io,seed:.5}).turned([t+d*5.6,0,v-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),o.push({x:t+d*3.4,z:v-.6,r:6.5,colour:16761468,power:1});o.push({x:t,z:-7.6,r:8,colour:16758904,power:.9}),e.use({colour:5376018,seed:.35}).box([t,.05,(p+nt.kerb)/2],[nt.half*2,.08,nt.kerb-p]).box([t-3.35,.045,nt.kerb-.7],[3.4,.08,1.4]);const A=d=>d.forEach(([w,q],P)=>{e.use({colour:14263361,kind:R.gloss,extra:D0}).turned([w,0,q],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const _=d[P+1];if(!_)return;const I=[(w+_[0])/2,.62,(q+_[1])/2];e.use({colour:11735594,extra:D0}).wire([w,.9,q],I,.035).wire(I,[_[0],.9,_[1]],.035)});A([[t+2,-12.3],[t+2,-10.8],[t+2,-9.3],[t+2,-7.6]]),A([[t-2,-12.3],[t-2,-10.8],[t-2,-9.1],[t-3.6,-9.1],[t-5.2,-9.1]]);const N=10,U=m+5,T=13.2,b=2.6,M=(d,w=0)=>{const q=(d/N-.5)*2;return[t+q*(f-.2),T+b*Math.cos(q*Math.PI/2)+w]};i(8746851).box([t,T/2,(U+c)/2],[f*2,T,c-U]);for(let d=0;d<N;d++){const[w,q]=M(d),[P,_]=M(d+1);e.use({colour:d%2?4157282:3629911,seed:.3+d*.05}).quad([w,q,c],[P,_,c],[P,_,U],[w,q,U]);for(let I=U+.2;I<c;I+=2.4){const[K,J]=M(d,.07),[j,B]=M(d+1,.07);e.use({colour:Lt,kind:R.gloss}).quad([K,J,I+.2],[j,B,I+.2],[j,B,I],[K,J,I])}}i(7300442).box([t,9.75,m+2.5],[f*2-4,19.5,5]).use({colour:4934997,kind:R.roof,seed:.6}).quad([t-5.8,19.53,m+4.8],[t+5.8,19.53,m+4.8],[t+5.8,19.53,m+.2],[t-5.8,19.53,m+.2],[0,0,12,5]),i(Io,.7).box([t,19.7,m+4.95],[f*2-3.8,.5,.3]);for(const d of[-3.6,0,3.6])e.use({colour:9211536,seed:.5}).box([t+d,20.1,m+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([t+d,20.66,m+2.4],[[.6,0],[.58,.03],[.01,.03]],12);r.push({x:t+3.6,y:20.8,z:m+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:d,y:w,z:q}=J0;e.use({colour:2303276,kind:R.gloss,extra:3}).turned([d,w-.9,q],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),e.use({kind:R.lamp,colour:Ss,glow:4}).turned([d,w-.34,q],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([d,w+.52,q],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const d of[-1,1])for(const w of[-14.6,-16.8])e.use({colour:xo}).turned([t+d*7,15.9,w],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function Fi(e){const o=Si(e);Ei(o),Li(o),Oi(o),Vi(o),Hi(o),Ri(o);const{m:r,lurkers:l,lights:z,vents:a,blocks:m,counters:p,guests:t,hung:f}=o;return{...r.build(),lurkers:l,lights:z,vents:a,blocks:m,counters:p,guests:t,hung:f}}const Ii=()=>ft().use({kind:R.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build(),Ps=14256668,Vt=9409948,Bi=855312,As=10122312,Cs={kind:R.lamp,colour:16751144,glow:9,extra:2},Ts={kind:R.lamp,colour:15922943,glow:7},Es={kind:R.gloss,colour:724500,extra:2},eo=e=>({kind:R.gloss,colour:e,extra:3}),Ls=(e,o,r,l,z)=>{for(const a of[-1,1])e.use({kind:R.lamp,colour:16773590,glow:9,extra:20}).box([r,l,a*z],[.1,.18,.32]).use({kind:R.lamp,colour:16718866,glow:5,extra:21}).box([o,l,a*z],[.1,.16,.3])},Ot=(e,o,r,l=.42)=>{e.use({colour:Bi});for(const z of o)for(const a of[-1,1])e.box([z,l,a*r],[l*1.8,l*1.9,.26])},G0=(e,o,r,l)=>{for(const z of[l*.55,l])for(const a of[-1,1])e.box([0,z,a*r/2],[o,.06,.06]).box([a*o/2,z,0],[.06,.06,r]);for(const z of[-1,1])for(const a of[-1,1])e.box([z*o/2,l/2,a*r/2],[.07,l,.07])},Di=(e,o,r,l)=>o.forEach(([z,a,m],p)=>e.use({kind:R.leaf,colour:l[p%l.length],seed:p*.137%1}).turned([z,a,m],[[.04,-r*.8],[r*.85,-r*.4],[r,0],[r*.7,r*.5],[.03,r*.8]],7)),Gi={lorry(e){e.use({colour:2369324}).box([-.2,.62,0],[6.4,.3,1.9]).use(eo(Ps)).box([2.5,1.35,0],[1.5,1.6,2.05]).box([-1.1,.98,0],[4.9,.42,2.05]),e.use(Es).box([2.62,1.62,0],[1.32,.62,2.09]).box([3.2,1.62,0],[.16,.66,1.8]).use({colour:15262418}).box([-1.1,.98,0],[4.94,.12,2.09]),e.use(eo(12155164)).box([.7,1.5,.62],[1.3,.62,.7]).box([.7,1.5,-.62],[1.3,.62,.7]).box([-2.9,1.42,0],[.9,.46,1.8]),e.use({colour:Vt}).turned([-.9,1.18,0],[[.55,0],[.55,.3],[.34,.42],[.34,.95],[.01,.97]],12),e.use(Cs).turned([2.3,2.16,0],[[.17,0],[.17,.22],[.01,.3]],8).box([-3.3,1.72,.8],[.16,.14,.2]).box([-3.3,1.72,-.8],[.16,.14,.2]),Ls(e,-3.42,3.28,.86,.74),Ot(e,[-2.1,2.2],.92)},boom(e){e.use(eo(Ps)).box([2.5,0,0],[5,.36,.32]).use({colour:1842722}).box([2.5,.19,0],[4.8,.03,.12]).use({colour:Vt}).box([.9,-.32,0],[1.7,.14,.14])},arm(e){e.use({colour:15262418}).box([2.5,0,0],[5,.24,.2]).use({colour:1842722}).box([4.9,0,0],[.22,.34,.34])},basket(e){e.use({colour:3948614}).box([0,.02,0],[1.3,.1,.95]).use(eo(Ps)),G0(e,1.3,.95,1.05);for(const o of[-1,1])e.box([0,.3,o*.47],[1.3,.5,.04]).box([o*.65,.3,0],[.04,.5,.95]);e.use(Ts).box([-.5,1.18,-.4],[.24,.16,.12])},cone(e){e.use({colour:1842722}).box([0,.03,0],[.44,.06,.44]).use({colour:16734740}).turned([0,.05,0],[[.17,0],[.12,.24]],9).turned([0,.43,0],[[.075,0],[.03,.3],[.01,.31]],9).use({colour:15330543}).turned([0,.29,0],[[.12,0],[.075,.14]],9)},sweeper(e){e.use(eo(13225158)).box([-.5,.98,0],[2,1.16,1.36]).use(eo(3112283)).box([-.5,.72,0],[2.04,.3,1.4]).box([.95,1,0],[1,.9,1.3]),e.use(Es).box([.98,1.62,0],[.96,.62,1.24]).use(eo(13225158)).box([.95,1.97,0],[1.04,.08,1.32]).use({colour:3356477}).box([1.5,.3,0],[.5,.16,1.5]),e.use(Cs).turned([.7,2.02,0],[[.15,0],[.15,.2],[.01,.28]],8),Ls(e,-1.52,1.48,.92,.48),Ot(e,[-1,.95],.62,.3)},brush(e){e.use({colour:2829876}).turned([0,.18,0],[[.16,0],[.16,.12],[.01,.14]],10).use({colour:12094010});for(let o=0;o<9;o++){const r=o/9*Math.PI*2;e.box([Math.cos(r)*.3,.1,-Math.sin(r)*.3],[.5,.12,.1],r)}},light(e){e.use({colour:2829876}).box([0,1,0],[.07,2,.07]);for(const o of[0,2.1,4.2])e.wire([0,.9,0],[Math.cos(o)*.6,0,Math.sin(o)*.6],.03);e.box([0,2.05,0],[.16,.4,.9]).use(Ts).box([.09,2.05,0],[.04,.32,.8])},cradle(e){e.use({colour:4869717}).box([0,.02,0],[6.4,.1,.8]).use({colour:12765132}),G0(e,6.4,.8,1.1),e.use(eo(3108782)).box([0,.3,.42],[6.4,.5,.04]).use({colour:2829876}).box([-3.05,.8,0],[.3,.6,.5]).box([3.05,.8,0],[.3,.6,.5]),e.use(Ts).box([-2.2,1.2,-.36],[.4,.14,.1]).box([2.2,1.2,-.36],[.4,.14,.1]).use({colour:14210248}).turned([.2,.08,.1],[[.13,0],[.16,.3]],8)},ropes(e){e.use({colour:10133672});for(const o of[-3.05,3.05])e.wire([o,0,0],[o,26,0],.025)},broom(e){e.use({colour:As}).wire([-.42,1.15,0],[.16,.1,0],.025).use({colour:11042876}).box([.2,.07,0],[.14,.14,.62])},leaves(e){e.use({colour:7031330,kind:R.leaf,seed:.3}).turned([0,0,0],[[.42,0],[.32,.1],[.02,.17]],9).use({colour:9071146,kind:R.leaf,seed:.7}).turned([.3,0,.2],[[.26,0],[.18,.08],[.02,.11]],7)},cart(e){e.use({colour:3112283}).box([0,.75,0],[1.1,.8,.8]).use({colour:1921344}).box([0,1.17,0],[1.2,.08,.9]).use({colour:Vt}).box([-.75,1,0],[.4,.05,.7]),Ot(e,[.2],.44,.24)},van(e){e.use(eo(14276300)).box([2,1.12,0],[1.3,1.3,1.9]).box([-.7,1.4,0],[4.1,1.9,1.96]).use({colour:2906696}).box([-.7,1.1,0],[4.12,.34,1.99]),e.use(Es).box([2.22,1.55,0],[.96,.5,1.94]).use({kind:R.lamp,colour:16767392,glow:1.6}).box([-2.76,1.4,0],[.04,1.6,1.7]).use({colour:As}).box([-2.79,.8,.3],[.03,.4,.9]),e.use(eo(14276300));for(const o of[-1,1])e.box([-3.15,1.4,o*1],[.8,1.8,.05]);Ls(e,-2.78,2.68,.72,.72),Ot(e,[-1.9,1.75],.9,.36)},crate(e){e.use({colour:As}).box([0,.17,0],[.62,.34,.42]).use({kind:R.leaf,colour:7313982,seed:.2}).turned([-.12,.3,0],[[.17,0],[.15,.1],[.02,.16]],7).use({kind:R.leaf,colour:11818284,seed:.6}).turned([.15,.3,.02],[[.15,0],[.13,.09],[.02,.14]],7)},bough(e){e.use({colour:3877922}).box([-1.5,.22,0],[2,.26,.26],.1).box([.1,.3,-.25],[1.6,.2,.2],.35).box([-.1,.34,.35],[1.5,.16,.16],-.5).use({colour:11898204}).box([-2.5,.22,.1],[.06,.24,.24],.1),Di(e,[[.5,.5,.5],[.9,.55,-.6],[1.5,.5,0],[.2,.45,-.9],[1.3,.45,.9],[2.1,.35,-.4],[-.3,.5,.8],[1.9,.3,.6]],.72,[5008188,6060606,4020794])},logs(e){e.use({colour:4864042});for(const[o,r,l]of[[0,.16,-.34],[.04,.16,0],[-.03,.16,.34],[.02,.45,-.17],[0,.45,.17]])e.box([o,r,l],[1.1,.28,.28]).use({colour:12622440}).box([o+.56,r,l],[.02,.24,.24]).box([o-.56,r,l],[.02,.24,.24]).use({colour:4864042});e.use({colour:11043408}).box([1.1,.015,.4],[.9,.03,.7],.4)},barrier(e){for(let o=0;o<6;o++)e.use({colour:o%2?15330543:12724766}).box([-1+o*.4,.85,0],[.4,.22,.05]);e.use({colour:Vt});for(const o of[-.95,.95])e.box([o,.45,0],[.05,.9,.05]).box([o,.03,0],[.08,.06,.6]);e.use(Cs).box([-.95,1.03,0],[.14,.16,.1])},glass(e){for(let o=0;o<16;o++){const r=o*2.4,l=.35*Math.sqrt(o);e.use({kind:R.gloss,colour:[12576511,16771488,14212578][o%3],extra:2}).box([Math.cos(r)*l,.02,Math.sin(r)*l],[.1+o%3*.05,.03,.08],r)}}};function Wi({h:e,seed:o,which:r}){const l=e*.25,z=ft(),a=r/Ro,m=[a,ce.tall/ce.h,a+1/Ro,0];return z.use({colour:1776674}).box([0,0,0],[l+.16,e+.16,.3]).use({kind:R.sign,glow:3.1,seed:o}),z.quad([-l/2,-e/2,.17],[l/2,-e/2,.17],[l/2,e/2,.17],[-l/2,e/2,.17],m).build()}const $i=()=>Object.entries(Gi).map(([e,o])=>{const r=ft();return o(r),[e,r.build()]}),Xi=16,ji=40,Yi=12,Ki=16,Ji={lorry:[3.6,1.3],sweeper:[1.8,.95],van:[3,1.3],cart:[.8,.7],bough:[2.2,1.2],logs:[.8,.8],cone:[.35,.35],barrier:[1.2,.4],light:[.5,.5],crate:[.4,.35]},we={x:12.4,z:-22.6,turn:2.5};function Qi({hung:e,mesh:o,shader:r,solid:l,low:z,high:a,lamp:m,range:p}){const t=e.filter(({x:A,y:N,seed:U})=>A>20&&A<46&&N<18&&U*7.31%1>.18&&U<.74),f=new Map($i().map(([A,N])=>{const U=He(Ki);return[A,{list:U,mesh:o(dt(N,U),r,l)}]})),c=He(1),i={list:c,mesh:o(dt(Wi(t[0]),c),r,l)},s=[...f.values(),i],u=[z,a].map(A=>Array.from({length:Yi},()=>m(A,16777215))),k=[];let n=[0,-1],v,S=!1;const y=new Map;function x(A,N,U,T){if(!N){y.delete(A);return}const b=y.get(A),M=U-N.t;return(b===void 0||T||Math.abs(M-b)>90)&&y.set(A,Math.round(M*100)/100),{...N,t:U-y.get(A)}}function O(A,{broken:N,crew:U,remains:T,since:b},{clock:M,still:d}){const w=t[0],q=U&&C0(U,M,w,d),P=(q==null?void 0:q.lift)??0,{list:_}=i,I=w.h*.25,K=!!U&&U.t>U.length*.52,J=N&&P<.3,j=q&&P>.98;if(q&&(A.workers.push(...q.work.workers),A.things.push(...q.work.things),A.lamps.push(...q.work.lamps),A.sparks.push(...q.work.sparks)),N&&!j&&!(q&&!q.here&&U.t>U.length/2)){v=[[w.x-I/2-.2,w.y-w.h/2-.2,w.z-.3],[w.x+I/2+.2,w.y+w.h/2+.2,w.z+.3]];const B=q==null?void 0:q.work.things.find(({name:ae})=>ae==="basket");if(J?_.add(w.x+.3,I/2+w.h*.1,-10.9,.16,0,1.36,0,0):B&&_.add(B.x-.9-I/2,Math.max(w.h/2+.3,B.y+w.h*.1),B.z-.2,0,0,0,0,0),n=[w.seed,J&&!d&&!U&&se(Math.floor(M*11),341)<.07?.3:.02],J&&(A.things.push({name:"glass",x:w.x+.4,y:0,z:-9.5,turn:1}),!d&&!U&&se(Math.floor(M/3),342)<.4)){const ae=se(Math.floor(M*15),343)*.8;A.sparks.push({x:w.x,y:w.y-w.h*.3,z:w.z+.3,power:ae}),A.lamps.push({x:w.x,z:w.z+3,r:8,colour:12113151,power:ae*.7,high:!0})}}else q&&N&&(n=[w.seed,q.level]);if((N&&J||q!=null&&q.here)&&k.push({x:w.x,z:-9.8,r:3.4}),N&&!K?A.things.push({name:"bough",x:we.x,y:0,z:we.z,turn:we.turn}):A.things.push({name:"logs",x:we.x+1.6,y:0,z:we.z-.4,turn:.5}),k.push({x:we.x,z:we.z,r:2.6}),U&&U.t>24&&U.length-U.t>20){const B=d?0:Math.sin(M*3.1)*.05;A.workers.push({x:we.x+(K?1.2:2.1),y:0,z:we.z+1.4+B,turn:K?.6:2.3,seed:841,gone:0,walking:!1,pose:1}),A.things.push({name:"light",x:we.x+2.4,y:0,z:we.z-2.4,turn:3.6}),A.lamps.push({x:we.x+.6,z:we.z-.4,r:7,colour:15266047,power:.6})}if((U||T||b>30)&&A.things.push({name:"barrier",x:we.x-.6,y:0,z:we.z+2.9,turn:.15}),U||T)for(const[B,ae]of[[-2.3,1.7],[2.9,1.9],[3.1,-1.7]])A.things.push({name:"cone",x:we.x+B,y:0,z:we.z+ae,turn:B})}function C(A,N,{x:U,z:T,r:b,colour:M,power:d},w){const q=u[A][N];q&&(q.visible=d>.01,q.position.set(U,T),q.width=q.height=b*2,q.tint=ct(M),q.alpha=Math.min(1,d*1.35/p*w))}return{solids:s.map(({mesh:A})=>A),taken:k,get mend(){return n},get hole(){return v},get onRails(){return S},draw(A,{walkers:N,patches:U,flashes:T}){const{clock:b,still:M,burn:d,dim:w,evening:q,dark:P,damage:_}=A,I=[],K=A.shift&&Object.fromEntries(["mender","sweeper","rail","cradle","broom","van"].flatMap(oe=>{const Z=x(oe,A.shift[oe],b,M);return Z?[[oe,Z]]:[]})),J=x("crew",_==null?void 0:_.crew,b,M),j=_&&{..._,crew:J};for(const{list:oe}of s)oe.clear();for(const oe of u)for(const Z of oe)Z.visible=!1;if(k.length=0,n=[0,-1],v=void 0,S=!1,K){I.push(...Pa(K,b,M)),S=!!K.rail;const oe=t[Aa(q,t.length)];if(P&&(n=[oe.seed,.02]),K.mender&&!(j!=null&&j.crew)){const Z=C0(K.mender,b,oe,M);I.push(Z.work),n=[oe.seed,Z.level],Z.here&&k.push({x:oe.x,z:-9.8,r:3.2})}}if(j){const oe=Ca();I.push(oe),O(oe,j,A)}let B=0;const ae=[0,0];for(const{workers:oe,things:Z,lamps:$e,sparks:Re}of I){for(const{x:E,y:H,z:G,turn:W,seed:ie,gone:be,walking:Te,pose:Fe}of oe)B++,N.add(E,G,W,Te?be*4.4:Math.PI,ie,Te?1.1:0,-10-.1*Fe,Math.round(H*10)*2+.98),H<.2&&U.add(E,0,G,0,.46,.5,.62,0);for(const E of Z)this.put(E,d,U);for(const E of $e){const H=E.high?1:0;C(H,ae[H]++,E,w)}for(const{x:E,y:H,z:G,power:W}of Re)T.add(E,H,G,W*.8,0,0,0,0)}for(const{list:oe,mesh:Z}of s)oe.send(Z);return B},put({name:A,x:N,y:U,z:T,turn:b,lean:M=0,out:d=0},w,q){const P=f.get(A);if(!P)throw new Error(`Nobody has a ${A}`);P.list.add(N,U,T,b,d,M,0,w);const _=U<.2&&Ji[A];_&&q.add(N,0,T,b,..._,.75,0)}}}function Zi(e){let o,r,l,z=-1,a=!1;const m=i=>(i.source.autoGenerateMipmaps=!0,i.source.style.mipmapFilter="linear",i.source.update(),i),p=document.createElement("canvas");p.width=480,p.height=608;const t=p.getContext("2d"),f=()=>{document.hidden&&(o==null||o.rest())};document.addEventListener("visibilitychange",f);const c=Lo(async()=>{const i=await Z0("projections/cirque-nocturne.webp");a||(l=m(i),r||e(l))},i=>console.warn("The trapeze is empty tonight",i));return{update(i,s){if(i&&!l&&c.want(),!i||!s){o==null||o.rest();return}o??(o=Q0(ea("projections/cirque-nocturne.mp4"))),document.hidden||o.run();const u=o.picture,k=u?Math.floor(u.currentTime*24):z;!u||k===z||(z=k,t.drawImage(u,0,0),!(!r&&!t.getImageData(180,200,120,120).data.some((n,v)=>v%4===0&&n>60))&&(r?r.source.update():e(r=m(Uo.from(p,!0)))))},rest(){o==null||o.rest()},dispose(){a=!0,document.removeEventListener("visibilitychange",f),o==null||o.dispose(),r==null||r.destroy(!0)}}}const Vs=oa.length+12;function e1(){let e,o=0;return{draw({clock:r,still:l,event:z,rain:a,burn:m,dt:p},{walkers:t,patches:f,cars:c,flashes:i,headlamps:s}){if(i.clear(),z===void 0?e=void 0:(e===void 0||l)&&(e=r-z),e===void 0||r-e>Ta)return o=0,{level:0,light:o,people:0};const u=r-e,k=(x,O)=>f.add(x,0,O,0,.46,.5,.62,0);let n=0,v=0,S=0;const y=l?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:Ea(r,e);for(const x of y){c.add(x.x,0,x.z,x.turn,7,x.brake,0,m),f.add(x.x,0,x.z,x.turn,3.6,1.3,.8,0),s(x.x,x.z,x.turn,6.6,x.brake);for(const O of La(x))n++,O.posing?S=1:S=Math.max(S,.5),t.add(O.x,O.z,O.turn,O.gone*4.4,O.seed,O.walking?.85:0,-O.wears,1.02),k(O.x,O.z)}return oa.forEach((x,O)=>{const C=Va(O,u);if(!C)return;const A=a>.15&&!x.camera&&se(x.seed,21)<.5,N=x.camera&&!C.walking;n++;const U=C.walking||l?0:.06*Math.sin(r*1.7+x.seed);t.add(C.x,C.z,C.turn+U,C.walking?C.gone*4.4:Math.PI,x.seed,C.walking?1.3:0,A?1:N?-5:0,.92+.16*se(x.seed,31)),k(C.x,C.z);const T=N&&!l?Oa(O,r,S):0;T>.01&&(i.add(C.x+.4*Math.cos(C.turn),1.72,C.z-.4*Math.sin(C.turn),T,0,0,0,0),v+=T)}),o+=(Math.min(1,v*.3)-o)*Math.min(1,p*9),{level:l?1:Ua(u),light:o,people:n}},rest(){e=void 0}}}const Os={x:Xo.door,z:nt.kerb-2.4,r:8},o1=16,t1=36,W0={icecream:5,police:4.6,bike:2.2,wagon:6},s1={robber:0,police:1,robot:2,scoop:3},$0=e=>1+Math.floor(se(e,3)*3);function a1({surfaces:e,mesh:o,solid:r,thin:l,scene:z,ground:a,round:m}){const p=e(ta),t=(T,b,M=p)=>{const d=He(b);return{list:d,mesh:o(dt(T,d),M,r)}},f=Ur(),c=R0.slice(0,4).map((T,b)=>t(f[b],[1,8,2,1][b])),i=t(Rr(),1),s=t(Nr(),1),u=t(_r(),1),k=t(Fr(),2,e(Hr)),n=[...c,i,s,u,k],v=(T,b,M)=>({list:T,mesh:o(Do(T),We.from({gl:{vertex:b,fragment:M},resources:{scene:z}}),l)}),S=v(He(260),ci,li),y=v(He(70),ni,ii),x=T=>{const b=new Hs(m);return b.anchor.set(.5),b.blendMode="add",b.tint=ct(T),b.visible=!1,a.addChild(b),b},O=Array.from({length:12},()=>[x(16718370),x(2775807)]),C=Array.from({length:24},()=>x(16777215)),A=[...O.flat(),...C],N=(T,b,M,d,w)=>{T&&(T.visible=w>.01,T.position.set(b,M),T.width=T.height=d,T.alpha=Math.min(1,w))},U=()=>{for(const T of A)T.visible=!1};return{solids:n.map(T=>T.mesh),air:[S.mesh,y.mesh],reflection:y.mesh,draw(T,b,M,{walkers:d,patches:w,headlamps:q},P=-1,_=!1){for(const{list:E}of[...n,S,y])E.clear();U();const I=()=>{for(const{list:E,mesh:H}of[...n,S,y])E.send(H)},K=T===void 0?Ga(P):T>_e.t?Math.min(1,(T-_e.t)/4):0;if(K>0)for(let E=0;E<14;E++){const H=(b*.19+E/14)%1;S.list.add(_e.x+(se(E,91)-.5)*3+H*2,.2+H*5,_e.z+(se(E,92)-.5)*3,.6+H*1.7,0,.17*K*Math.sin(Math.PI*H),E+99,0)}if(T===void 0)return I(),0;T0(T).forEach(({kind:E,x:H,z:G,turn:W,brake:ie,beacon:be,seed:Te},Fe)=>{c[R0.indexOf(E)].list.add(H,0,G,W,Te,ie,3,Math.max(.4,M)),w.add(H,0,G,W,W0[E]/2+.35,E==="bike"?.5:1.3,.8,0),q(H,G,W,W0[E],ie,.2);const to=.5+.5*Math.sin((b*1.5+Te*.37)*Math.PI*2),he=(be&&E!=="icecream"?.36:0)*(.25+.75*M),[go,Xe]=O[Fe]??[];if(N(go,H-1.5,G,21,he*(1-to)),N(Xe,H+1.5,G,21,he*to),T>ye.street+3&&T<ye.crash+2.5&&be&&ie>.5&&E!=="wagon")for(let wo=0;wo<5;wo++){const fo=(b*.9+wo*.2+Te*.13)%1;S.list.add(H-Math.cos(W)*(1.6+fo),.4+fo*1.5,G+Math.sin(W)*(1.6+fo),.5+1.7*fo,0,.26*(1-fo)*Math.min(1,ye.crash+2.5-T),Te+wo,0)}});const j=Ra(T);j&&i.list.add(j.x,j.y,j.z,j.turn,1,0,6,j.tip);const B=Na(T);B&&(s.list.add(B.x,B.y-.38,B.z,B.turn,1,0,7,B.size),N(C[22],B.x,B.z,5,.1),w.add(B.x,0,B.z,0,.6*B.size,.6*B.size,.6,0));const ae=Wa(T);ae&&(u.list.add(ae.x,ae.y,ae.z,ae.turn,2,0,3,1),N(C[23],ae.x,ae.z,26,.4*M));let oe=0;for(const{who:E,x:H,y:G,z:W,turn:ie,pose:be,step:Te,pace:Fe,size:to,seed:he}of _a(T)){const go=Math.round(G*10)*2+to;oe++,E==="robot"?k.list.add(H,W,ie,Te,he,Fe,-8-be*.1,go):d.add(H,W,ie,Te,he,Fe,E==="lady"?2:-(E==="police"?6:7)-be*.1,go),w.add(H,0,W,0,E==="robot"?1:.5,E==="robot"?1:.5,G>3?.2:.65,0)}let Z=0;for(const{head:E,tail:H,side:G,heavy:W}of Ha(T)){if(G==="scoop"){S.list.add(...E,.3,0,1,$0(E[2]-E[0]>0?1:2),1);continue}y.list.add(...E,W?.69:.34,...H,s1[G]+(W?4:0));const ie=Z<14?C[Z++]:void 0;ie&&(ie.tint=ct(E0[G]),N(ie,E[0],E[2],W?13:7,W?.6:.32))}Fa(L0,T).forEach(({at:E,side:H,age:G})=>{H==="scoop"&&S.list.add(E[0],Math.max(.12,E[1]-G*G*5),E[2],.3+.12*Math.min(1,G*5),0,Math.min(1,(Ia-G)/2),$0(E[0]*7),1)});for(const E of Ba(L0,T,_)){const H=Da[E.side];if(E.tail)y.list.add(...E.at,E.radius*1.4*Math.sqrt(E.power),...E.tail,H+8);else if(S.list.add(...E.at,E.radius,1,E.power,H,4),Z<22){const G=C[Z++];G.tint=ct(E0[E.side]),N(G,E.at[0],E.at[2],E.radius*9,E.power*.72)}}const $e=T-ye.crash;if(!_&&$e>=0&&$e<1.3){for(let E=0;E<18;E++){const H=(se(E,113)-.5)*2.1+Ao.turn,G=2+se(E,114)*6,W=ie=>[Ao.x-Math.cos(H)*ie*G,Math.max(.07,.2+ie*(2+se(E,115)*3)-4.9*ie*ie),Ao.z+Math.sin(H)*ie*G];y.list.add(...W($e),.09,...W(Math.max(0,$e-.07)),10)}S.list.add(Ao.x,.08,Ao.z,1.8+$e*5,0,.45*(1-$e/1.3),41,3)}const Re=T-_e.t;if(!_&&Re>=0&&Re<2.6)for(let E=0;E<22;E++){const H=E*2.4,G=Re/2.6,W=(1-Math.exp(-Re*3))*(1.5+se(E,116)*3);S.list.add(_e.x+Math.cos(H)*W,_e.y+Re*.8+se(E,117),_e.z+Math.sin(H)*W,.44+W*.45,0,(1-G)*.36,E+113,5)}if(Re>0&&T<ye.leaves+4)for(let E=0;E<44;E++){const H=se(E,51)*6.28,G=1.2+5.4*se(E,52),W=5+6*se(E,53),ie=(W+Math.sqrt(W*W+2*9.8*_e.y))/9.8,be=Math.min(Re,ie);S.list.add(_e.x+Math.cos(H)*G*be,Math.max(.1,_e.y+W*be-4.9*be*be),_e.z+Math.sin(H)*G*be,.15+.22*se(E,54)*(Re>ie?1.2:1),0,Math.min(1,(ye.leaves+4-T)/3),1,1)}return I(),oe},searched:T=>{const b=T0(T).find(({kind:M})=>M==="icecream");return b&&T<ye.over+8?{x:b.x+1.2*Math.sin(T*.7),z:b.z+1.2*Math.sin(T*.9+1)}:{x:Ao.x-3+2*Math.sin(T*.5),z:Ao.z+5}},rest:U}}const Eo=192,r1=15;function i1(){const e=document.createElement("canvas");e.width=Eo*2,e.height=Eo*2+167;const o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e.width,e.height);const r=Uo.from(e,!0);r.source.autoGenerateMipmaps=!0,r.source.style.mipmapFilter="linear";const l=Tt.map(()=>{}),z=Tt.map(()=>-1),a=Tt.map(()=>!1);let m=!1;const p=()=>{for(const f of l)f==null||f.rest()},t=()=>{document.hidden&&p()};return document.addEventListener("visibilitychange",t),{texture:r,ready:a,play(f){m=!0;let c=!1;Tt.forEach((i,s)=>{var S;if(!f.some(y=>y.clip===s&&y.level>0)){(S=l[s])==null||S.rest();return}const k=l[s]??(l[s]=Q0(ea("signs/"+i+".mp4")));document.hidden||k.run(),k.broken&&(a[s]=!1,z[s]=-1);const n=k.picture,v=n?Math.floor(n.currentTime*r1):-1;!n||v===z[s]||(z[s]=v,i==="cirque"?(o.save(),o.translate(0,Eo*2),$a(o,n,n.videoWidth,n.videoHeight,e.width,167),o.restore()):o.drawImage(n,s%2*Eo,Math.floor(s/2)*Eo,Eo,Eo),a[s]=c=!0)}),c&&r.source.update()},rest(){m&&(m=!1,p())},dispose(){document.removeEventListener("visibilitychange",t);for(const f of l)f==null||f.dispose();r.destroy(!0)}}}const n1=`${Ce}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,l1=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,c1=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,aa=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,u1=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${aa}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,d1=`#version 300 es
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
uniform float uDrained;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 tone(vec3 c) { c *= uFinish.w; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
vec3 at(vec2 p) { return tone(textureLod(uScene, vUV + p * uPixel, 0.).rgb); }
float luma(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
${aa}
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
  // An old film, in which only blood, fire and gold are left.
  if (uDrained > 0.) { float grey = luma(colour), warm = smoothstep(.10, .34, colour.r - max(colour.g * .82, colour.b)) * (1. - smoothstep(.0, .25, colour.b - colour.g)); vec3 old = vec3(1.02, .99, .93) * grey * mix(.55, 1.12, smoothstep(.05, .5, grey)); old += (hash(floor(gl_FragCoord.xy / 1.6) + floor(uTime * 24.) * vec2(17.3, 9.1)) - .5) * .05; colour = mix(colour, mix(old, colour, warm * .85), uDrained); }
  vec2 q = vUV - .5; colour *= 1. - uFinish.y * smoothstep(.16, .62, dot(q, q) * 1.5);
  colour += (hash(gl_FragCoord.xy + fract(uTime) * 311.) - .5) * max(uFinish.z * (1. - .6 * l), 1. / 255.);
  finalColor = vec4(clamp(colour, 0., 1.), 1.);
}`,f1=`${Ce}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,h1=`${Ce}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,p1=`${Ce}${No}${sa}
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
  float avenue = step(a.x, ${Oo}.), side = step(a.y, ${lt}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${Oo}. - a.x : ${lt}. - a.y) : min(a.x - ${Oo}., a.y - ${lt}.);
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
}`,v1=`${Ce}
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
}`,m1=`${Ce}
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
}`,x1=`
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
`,g1=`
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
`,X0=`${Ce}${No}${sa}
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
${g1}${x1}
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
    vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${ce.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${ce.h}.);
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
  // Nothing that is plugged in burns during a power cut, but fires do.
  if (vOwn.x == 0. && !(kind == 6. && extra > 8.5 && extra < 9.5)) glow *= uMains;
  colour += glow;
  // Signs, posters and tickers are always in focus.
  float lettered = kind == 4. || kind == 5. || kind == 12. || kind == 14. ? 1. : 0.;
  finalColor = vec4(min(throughAir(colour, p, gl_FragCoord.xy), vec3(24.)), max(lettered, crisp(p)));
}`,w1=`${Ce}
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
}`,y1=`${Ce}${No}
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
}`,b1=`${Ce}${No}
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
}`,k1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,z1=`${Ce}${No}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vUV;
out vec3 vTint;
void main() {
  float a = iPlace.w * 6.28, run = (uTime * .25 + uBlown * 1.6) * (.5 + iPlace.y); vec2 lane = iPlace.z < .5 ? vec2(1., 0.) : vec2(0., 1.);
  vec2 q = vec2(iPlace.x * 130. - 60., (hash(iPlace.y * 91.) < .5 ? -1. : 1.) * (7. + 4.5 * iPlace.w)); q.x = mod(q.x + run + 60., 130.) - 60.; q.y += .5 * sin(run * .9 + a);
  if (iPlace.z > .5) q = vec2(q.y * 1.35, q.x - 42.);
  float hop = max(0., sin(run * 1.3 + a * 3.)), size = .13 + .16 * iPlace.y; vec3 p = vec3(q.x, .04 + hop * hop * (.3 + .9 * uWind), q.y); size *= smoothstep(1.6, 3., distance(p, uEye)); // never right in front of a lens
  float spin = run * 2.1 + a, c = cos(spin), s = sin(spin), f = hop * sin(run * 5. + a); vec2 o = mat2(c, s, -s, c) * aPosition * size; p += vec3(o.x, o.y * f, o.y * (1. - .5 * abs(f)));
  vUV = aPosition; vTint = mix(vec3(.55, .52, .44), vec3(.30, .20, .10), step(.6, iPlace.w)) * (lowLight(p.xz, 0.) + uSkyColour + uSunColour * .5);
  gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,M1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,q1=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],S1=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],P1=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],Ue=(e,o=1)=>"rgb("+[16,8,0].map(r=>Math.min(255,Math.round((e>>r&255)*o))).join()+")",_t='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function A1(e,o,r,l,z){const a='"Times New Roman",Times,"Liberation Serif",serif',m=ce.wide,p=(t,f,c,i)=>{e.font=`700 ${c}px ${a}`,[...t].forEach((s,u)=>e.fillText(s,r+z/2+(u-(t.length-1)/2)*i/(t.length-1),l+f))};if(e.save(),e.beginPath(),e.rect(r,l,z,m),e.clip(),o){e.fillStyle="#000",e.fillRect(r,l,z,m),e.fillStyle="#ffe9cc",e.shadowColor="#ff5a28",e.shadowBlur=24;for(let t=0;t<2;t++)p("CIRQUE",38,58,290),p("NOCTURNE",126,112,650)}else{const t=e.createLinearGradient(0,l,0,l+m);t.addColorStop(0,"#e8cf9c"),t.addColorStop(.5,"#fff0cf"),t.addColorStop(1,"#dcbf88"),e.fillStyle=t,e.fillRect(r,l,z,m),e.fillStyle="#3a0d12",p("TONIGHT AT NINE",58,62,640),e.fillStyle="#a01226",e.font=`900 50px ${_t}`,e.fillText("今宵　夜のサーカス",r+z/2,l+138,z*.84)}e.restore()}function C1(){var f;const e=ce.w,o=ce.h,r=e/Ro,l=ce.tall,z=document.createElement("canvas");z.width=e,z.height=o;const a=z.getContext("2d");a.textAlign="center",a.textBaseline="middle",a.fillStyle="#08080c",a.fillRect(0,0,e,o);const m=(c,i,s=!1)=>{a.save(),a.lineJoin="round",a.shadowColor=Ue(c),a.shadowBlur=26,a.strokeStyle=a.fillStyle=Ue(c),a.lineWidth=7,i(),s&&a.fill(),a.stroke(),a.shadowBlur=0,a.strokeStyle="rgba(255,255,255,.72)",a.lineWidth=2,a.stroke(),a.restore()},p=(c,i,s,u,k,n)=>{a.save(),a.font=`900 ${u}px ${_t}`,a.fillStyle=k,n&&(a.shadowColor=n,a.shadowBlur=30,a.fillText(c,i,s)),a.fillText(c,i,s),a.restore()};for(let c=0;c<Ro;c++){const i=Bs[c%12],s=c*r,u=[...q1[c]],k=c%3===0,n=Math.min(l*.84/u.length,r*.98),v=Math.min(n*.9,r*.72),S=l/2-n*(u.length-1)/2;if(a.save(),a.beginPath(),a.rect(s,0,r,l),a.clip(),k){const y=a.createLinearGradient(0,0,0,l);y.addColorStop(0,Ue(i,.7)),y.addColorStop(.5,Ue(i,.8)),y.addColorStop(1,Ue(i,.55)),a.fillStyle=y,a.fillRect(s+8,8,r-16,l-16),a.strokeStyle="rgba(255,255,255,.8)",a.lineWidth=6,a.strokeRect(s+16,16,r-32,l-32)}else a.fillStyle=Ue(i,.07),a.fillRect(s,0,r,l),m(i,()=>{a.beginPath(),a.roundRect(s+16,16,r-32,l-32,26)}),c%3===2&&m(Bs[(c+5)%12],()=>{a.beginPath(),a.roundRect(s+30,30,r-60,l-60,18)});u.forEach((y,x)=>p(y,s+r/2,S+x*n+v*.04,v,k?"#fffaf0":Ue(i,1.35),k?void 0:Ue(i))),a.restore()}for(let c=0;c<Ai;c++){if(c>15){A1(a,c===16,c%3*e/3,l+Math.floor(c/3)*ce.wide,e/3);continue}const i=((f=Is[c])==null?void 0:f.light)||6974064,s=e/3,u=ce.wide,k=c%3*s,n=l+Math.floor(c/3)*u,v=P1[c],S=S1[c];a.save(),a.beginPath(),a.rect(k,n,s,u),a.clip();let y=Ue(i,1.35),x=Ue(i);if(v==="box"){const O=a.createLinearGradient(k,n,k+s,n);O.addColorStop(0,"#8d958a"),O.addColorStop(.5,"#aab0a2"),O.addColorStop(1,"#7d877a"),a.fillStyle=O,a.fillRect(k+5,n+5,s-10,u-10),a.fillStyle=Ue(i,.7),a.fillRect(k+5,n+u-40,s-10,26),y=["#7a1414","#0c6a3c","#123a7a"][c%3],x=void 0}else if(v==="paint"||v==="dead")a.fillStyle=v==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][c%3],a.fillRect(k+5,n+5,s-10,u-10),a.strokeStyle=v==="dead"?"#5a574f":"#b98a3a",a.lineWidth=6,a.strokeRect(k+16,n+16,s-32,u-32),y=v==="dead"?"#8a867a":"#ffd98a",x=void 0;else if(a.fillStyle=Ue(i,.06),a.fillRect(k,n,s,u),m(i,()=>{a.beginPath(),a.roundRect(k+18,n+18,s-36,u-36,v==="tube"?60:8)}),v==="bulbs")for(let O=0;O<34;O++){a.fillStyle=O%2?"#fff3b0":Ue(i,1.3);for(const C of[32,u-32])a.beginPath(),a.arc(k+34+O*(s-68)/33,n+C,6,0,7),a.fill()}a.save(),a.translate(k+s/2,n+u*(v==="box"?.44:.52)),a.scale(Math.min(1,s*.86/(S.length*u*.5)),1),p(S,0,0,u*.56,y,x),a.restore(),a.globalCompositeOperation="multiply";for(let O=0;O<(v==="dead"?26:9);O++){const C=(O*7919+c*104729)%1e3/1e3,A=(O*3571+c*7307)%1e3/1e3,N=a.createLinearGradient(0,n,0,n+u*(.3+A*.7));N.addColorStop(0,`rgba(70,45,30,${.35+.4*A})`),N.addColorStop(1,"rgba(120,90,70,0)"),a.fillStyle=N,a.fillRect(k+C*s,n,5+A*20,u)}a.restore()}a.save(),a.font=`900 84px ${_t}`,a.textAlign="left",a.fillStyle="#fff";{const c="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";a.translate(0,ce.ticker+50),a.scale(e/a.measureText(c).width,1),a.fillText(c,0,0)}a.restore();const t=Uo.from(z);return t.source.autoGenerateMipmaps=!0,t.source.style.mipmapFilter="linear",t.source.maxAnisotropy=8,t.source.update(),t}function T1(){const e=document.createElement("canvas");e.width=1024,e.height=1536;const o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";const r=(a,m,p,t,f,c=6,i=!1,s=_t)=>{o.save(),o.font=`${i?800:700} ${t}px ${s}`;const u=Math.min(1,f/o.measureText(a).width);o.translate(m,p),o.scale(u,1),o.shadowColor="#fff",o.shadowBlur=22,o.strokeStyle=o.fillStyle="rgba(255,255,255,.95)",o.lineWidth=c,i?o.fillText(a,0,0):(o.globalAlpha=.16,o.fillText(a,0,0),o.globalAlpha=1,o.strokeText(a,0,0)),o.restore()},l='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';r("I T O",512,118,200,880,9,!1,l),r("夜は、あなたのもの",512,250,62,900,2,!0),r("N A R U",512,418,190,900,9,!1,l),r("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((a,m)=>{const p=m*256+128,t=[...a],f=690/t.length;o.save(),o.shadowColor="#fff",o.shadowBlur=14,o.strokeStyle="rgba(255,255,255,.8)",o.lineWidth=4,o.strokeRect(p-104,816,208,704),o.lineWidth=1.5,o.strokeRect(p-92,828,184,680),o.restore(),t.forEach((c,i)=>r(c,p,824+f*(i+.5),Math.min(f*.92,158),170,5))});const z=Uo.from(e);return z.source.autoGenerateMipmaps=!0,z.source.style.mipmapFilter="linear",z.source.maxAnisotropy=8,z.source.update(),z}const Ds=512,E1=`${Ce}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,L1=`${Ce}${No}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,j0=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,V1=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,O1=`${Ce}${No}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${ut.size}. / ${Ds}.), middle = vec2(${ut.x}., ${ut.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function U1(e,o,r,l,z){const a=()=>Wo.create({width:16,height:16,scaleMode:"linear",format:z}),m=a(),p=a(),t=Wo.create({width:Ds,height:Ds,scaleMode:"nearest"}),f=new Rt({uPart:Nt()}),c=(n,v,S)=>{const y=new oo;return y.addChild(new Fs({geometry:o,shader:We.from({gl:{vertex:n,fragment:v},resources:S})})),y},i=c(E1,L1,r),s=c(j0,V1,{uReflect:l,part:f}),u=c(j0,O1,r);let k="";return{resources:{...r,uAir:m.source,uShade:t.source},wet:p.source,resize(n,v){m.resize(Math.round(n/8),Math.round(v/8)*4),p.resize(Math.round(n/4),Math.round(v/4)),f.uniforms.uPart.set([1/p.width,1/p.height])},hang(){e.render({container:i,target:m})},draw(){e.render({container:s,target:p})},sun(n){const v=Array.from(n).join();v!==k&&(k=v,r.scene.update(),e.render({container:u,target:t}))},refresh(){k=""},dispose(){for(const n of[i,s,u])n.destroy({children:!0});for(const n of[m,p,t])n.destroy(!0)}}}const rt=[-27,74,49],Y0=[1.5,0,-5],Us=41,Rs=420,K0=11,Ns=2600,Ut=64,it=66;function R1(e,o,r,l,z,a){const m=mr(27),p=Ir(Fi(m),rt),t=!!e.gl.getExtension("EXT_color_buffer_float"),f=Xa(m,Rs,p.counters),c=ja(m),i=C1(),s=Br();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();for(const{source:h}of[r])h.autoGenerateMipmaps=!0,h.style.mipmapFilter="linear",h.update();const u=h=>Wo.create({width:h,height:h,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),k={low:u(512),high:u(256),heights:u(512)},n=h=>{const L=new oo,X=new oo,F=h/ut.size;return X.scale.set(F),X.position.set(78*F,122*F),L.addChild(X),{outer:L,inner:X}},v=n(512),S=n(256),y=(h,L,X=16777215)=>{const F=new Hs(L);return F.anchor.set(.5),F.blendMode="add",F.tint=ct(X),h.addChild(F),F},x=p.lights.map(h=>{const L=y(h.high?S.inner:v.inner,s.round,h.colour);return L.position.set(h.x,h.z),L.width=L.height=h.r*2,{s:L,light:h}}),O=Pi(rt),C=O.spills.map(h=>{const L=y(h.high?S.inner:v.inner,s.round,h.colour);return L.position.set(h.x,h.z),L.width=L.height=h.r*2,{s:L,spill:h}}),A=y(v.inner,s.round,15134463),N=y(v.inner,s.round,14543103),U=[16718370,2775807].map(h=>y(v.inner,s.round,h));N.position.set(Os.x,Os.z),N.width=N.height=Os.r*2;const T=Array.from({length:Ut},()=>{const h=y(v.inner,s.beam,16773334);return h.anchor.set(0,.5),h}),b=Array.from({length:Ut},()=>y(v.inner,s.round,16719888)),M=Array.from({length:6},()=>[y(S.inner,s.round,16769716),y(v.inner,s.round,16769716)]),d=n(512);function w(){e.render({container:d.outer,target:k.heights,clearColor:[0,0,0,1]}),k.heights.source.updateMipmaps()}{const{inner:h}=d;for(const{x0:L,x1:X,z0:F,z1:ze,h:pe}of p.blocks){const te=new Hs(Uo.WHITE);te.position.set(L,F),te.width=X-L,te.height=ze-F;const ne=Math.round(pe/ut.tall*255);te.tint=ne<<16|ne<<8|ne,h.addChild(te)}w()}const q=new Rt({uCamera:Ya(),uEye:uo(rt),uFocus:ee(),uSun:uo(),uSunColour:uo(),uSkyColour:uo(),uHaze:Co(),uSignals:Co(),uSize:Nt(),uAhead:uo(),uTime:ee(),uNight:ee(1),uWet:ee(),uSnow:ee(),uRain:ee(),uWind:ee(),uBlown:ee(),uFlash:ee(),uOpen:ee(1),uNeon:ee(1),uMains:ee(1),uOffice:ee(),uHomes:ee(),uMirror:ee(1),uPuddles:ee(1),uFilms:ee(1),uFairy:ee(),uGrit:ee(.75),uHolo:ee(1),uNocturne:ee(1),uGala:ee(),uMend:Nt([0,-1]),uAtHome:Co(),uAtHome2:Co(),uSpotFrom:uo([0,30,0]),uSpotTo:uo(),uSpot:ee(),uFilm:uo(),uFilmClip:uo(),uHoles:ee(),uHole:{value:new Float32Array(96),type:"vec4<f32>",size:24}}),P=q.uniforms,_=Wo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),I=Wo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),K=new Ka({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),J=U1(e,K,{uLow:k.low.source,uHigh:k.high.source,uHeights:k.heights.source,scene:q},_.source,t?"rgba16float":"rgba8unorm"),j=J.resources,B=new V0({colorTextures:[_.source],depth:!0}),ae=new V0({colorTextures:[I.source],depth:!0}),oe=[],{solid:Z,flipped:$e,twoSided:Re,thin:E}=Dr(),H=(h,L,X)=>{const F=new Fs({geometry:h,shader:L,state:X});return F.boundsArea={x:0,y:0,width:1,height:1},oe.push(h,L),F},G=i1(),W=(h,L=X0,X={})=>We.from({gl:{vertex:h,fragment:L},resources:{...j,...X,uSigns:i.source,uPosters:o.source,uReel:G.texture.source}}),ie=W(ta),be=W(bs),Te=H(ys(p),be,Z);let Fe;const to=new Rt({uTorn:Co(),uSeam:Co()}),he=He(Rs+p.guests.length+p.lurkers.length+Vs+Ja.length+o1+Xi+2),go=H(dt(Gr(),he),W(Zr),Z),Xe=[...Wr(),$r(),Xr()].map(h=>{const L=He(Ut);return{list:L,mesh:H(dt(h,L),ie,Z)}}),wo=(h,L={})=>We.from({gl:{vertex:bs,fragment:h},resources:{...j,uReflect:_.source,uSmear:J.wet,...L}}),fo=wo(p1),$s=H(ys(Ii()),fo,Z),Ee=He(Rs+p.lurkers.length+Ut+Vs+t1+ji),Xs=H(Do(Ee),We.from({gl:{vertex:n1,fragment:l1},resources:{scene:q}}),E),Ht=He(p.vents.length*K0),Ft=H(Do(Ht),We.from({gl:{vertex:w1,fragment:y1},resources:j}),E);[...p.vents].sort((h,L)=>h.z-L.z).forEach((h,L)=>{for(let X=0;X<K0;X++)Ht.add(h.x,h.y,h.z,h.size,L*17+X*1.37,h.rise,h.warm,h.rough?2:+h.market)}),Ht.send(Ft);const It=He(Ns),ht=H(Do(It,!1),We.from({gl:{vertex:b1,fragment:k1},resources:j}),E);for(let h=0;h<Ns;h++)It.add(m(),m(),m(),h%5<2?0:1,0,0,0,0);It.send(ht);const Bt=He(90),pt=H(Do(Bt,!1),We.from({gl:{vertex:z1,fragment:M1},resources:j}),Re);for(let h=0;h<90;h++)Bt.add(m(),m(),m(),m(),0,0,0,0);Bt.send(pt);const vt=He(Vs),js=H(Do(vt,!1),We.from({gl:{vertex:f1,fragment:h1},resources:{scene:q}}),E),Ys=e1(),Ks=T1(),Dt=We.from({gl:{vertex:v1,fragment:m1},resources:{scene:q,uFaces:o.source,uHands:r.source,uChef:Uo.EMPTY.source,uWords:Ks.source,uDancer:Uo.EMPTY.source}}),Js=H(ys(O),Dt,E),mt=new oo;mt.addChild(Js);let yo=!1;const Qs=Lo(async()=>{const{source:h}=await Z0("projections/lucky-kumo.webp");yo||(h.autoGenerateMipmaps=!0,h.style.mipmapFilter="linear",h.update(),Dt.resources.uChef=h,a())},h=>console.warn("Lucky Kumo is away from his drum",h));Qs.want();let Zs=!1;const Gt=Zi(({source:h})=>{Dt.resources.uDancer=h,Zs=!0,a()}),bo=a1({surfaces:W,mesh:H,solid:Z,thin:E,scene:q,ground:v.inner,round:s.round});let de,so=!1;const ra=xr(),ia=Lo(async()=>{const{createStage:h}=await To(async()=>{const{createStage:L}=await import("./stage-C69q-uNk.js");return{createStage:L}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),import.meta.url);yo||(de=h({renderer:e,lit:{...j,scene:q},mirror:_.source,mesh:H,solid:Z,thin:E,ground:v.inner,round:s.round,changed:a}),Ye.push(...de.solids),Ie.addChild(...de.solids,...de.sheets),_o.addChild(...de.floor),ao.addChild(...de.air),a())},h=>console.warn("The heist could not be fetched",h));let ue,Wt;const na=Lo(async()=>{const[{createStand:h},{brokenRoad:L}]=await Promise.all([To(()=>import("./stage-DIsXaJEb.js"),__vite__mapDeps([16,4,1,2,17,11,7,5,6,3,12,13,14,15,9,10,8,18,19,20]),import.meta.url),To(()=>import("./pit-Dgcq10q0.js"),__vite__mapDeps([20,1,2,9,5,6,7,11,3,4,17]),import.meta.url)]);yo||(ue=h({renderer:e,lit:{...j,scene:q},mirror:_.source,mesh:H,solid:Z,thin:E,ground:v.inner,round:s.round,changed:a}),Wt=wo(L,{pit:ue.pit}),oe.push(Wt),Ye.push(...ue.solids),Ie.addChild(...ue.solids),_o.addChild(...ue.floor),ao.addChild(...ue.air),a())},h=>console.warn("The marines could not be fetched",h));let ve;const e0=new Set,$t=h=>h!=null&&h.solids.length?(e0.has(h)||(e0.add(h),Ye.push(...h.solids),Ie.addChild(...h.solids),ao.addChild(...h.air)),!0):!1,la=Lo(async()=>{const{createTrial:h}=await To(async()=>{const{createTrial:L}=await import("./stage-C2i76JC7.js");return{createTrial:L}},__vite__mapDeps([21,1,2,13,14,7,5,6,15,9,11,3,10,18,8,19]),import.meta.url);yo||(ve=h({lit:{...j,scene:q},mirror:_.source,mesh:H,solid:Z,thin:E,ground:v.inner,round:s.round,changed:a}),Ye.push(...ve.solids),Ie.addChild(...ve.solids),_o.addChild(...ve.floor),ao.addChild(...ve.air),a())},h=>console.warn("The Guest could not be fetched",h));let re;const o0=new Set,ca=()=>{if(!(re!=null&&re.ready))return!1;if(!o0.size){o0.add(re);const h=[...re.bones.solids,...re.guest.solids];Ye.push(...h),Ie.addChild(...h),ao.addChild(...re.bones.air,...re.guest.air)}return!0},ua=Lo(async()=>{const[{createRoof:h},{tornHouse:L}]=await Promise.all([To(()=>import("./stage-C-MNWGUL.js"),__vite__mapDeps([22,1,2,13,14,7,5,6,15,9,11,3,10,18,8,19,23]),import.meta.url),To(()=>import("./shader-BnYVsuoi.js"),__vite__mapDeps([23,11,1,2,7,5,6,3]),import.meta.url)]);yo||(Fe=W(bs,L(X0),{torn:to}),oe.push(Fe),re=h({lit:{...j,scene:q},mirror:_.source,mesh:H,solid:Z,thin:E,ground:v.inner,round:s.round,changed:a}),Ye.push(...re.solids),Ie.addChild(...re.solids),_o.addChild(...re.floor),ao.addChild(...re.air),a())},h=>console.warn("Nobody came to the roof",h));let je;const da=Lo(async()=>{const{createFight:h}=await To(async()=>{const{createFight:L}=await import("./stage-BvoK5Zsa.js");return{createFight:L}},__vite__mapDeps([24,1,2,11,7,5,6,3,18,8,9,10]),import.meta.url);yo||(je=h({lit:{...j,scene:q},mesh:H,changed:a,shoot:(L,X,F)=>Je(F??ae,L,F?[1,1,1]:[0,0,0],X)}))},h=>console.warn("The fight could not be fetched",h)),Ye=[Te,go,...Xe.map(h=>h.mesh),...bo.solids],Xt=new oo,Ie=new oo,fa=new oo;Ie.addChild(...Ye),Xt.addChild($s,pt,Xs);const _o=new oo,ao=new oo;ao.addChild(Ft,...bo.air,ht,js);const jt=new Rt({uPixel:Nt(),uFinish:Co([1,1,1,1]),uTime:ee(),uNight:ee(1),uRough:ee(),uDrained:ee()}),ko=Wo.create({width:16,height:16,scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),t0=(h,L={})=>{const X=new Fs({geometry:K,shader:We.from({gl:{vertex:c1,fragment:h},resources:{uScene:I.source,finish:jt,...L}})}),F=new oo;return F.addChild(X),{sheet:X,root:F}},Yt=t0(u1),Kt=t0(d1,{uSpread:ko.source}),ho=Qi({hung:p.hung,mesh:H,shader:W(ei),solid:Z,low:v.inner,high:S.inner,lamp:(h,L)=>y(h,s.round,L),range:Fo});Ye.push(...ho.solids),Ie.addChild(...ho.solids);const zo=[0,0,0,0,0,0],{guests:ha,lurkers:s0}=p;let $=0,Jt=0,a0=0,xt,Le=0,Qt=0,Mo=!1,r0=-100,i0=-1,n0=0,jo=!1;const Yo=[0,0,0],pa=Array.from({length:3},(h,L)=>({seed:L*53+5,y:21+L*4,x:[-3.5,3.5,-5,4.6][L],way:L%2?1:-1,pace:13+L*2.3}));let Ke,Ko,l0=!1;const c0=()=>l0?{avenue:0,side:0,walk:2,left:0}:U0(Ko)?{avenue:Ko<at.live+16?2:0,side:Ko>at.live+18&&Ko<at.live+30?2:0,walk:0,left:0}:Ke===void 0||Ke<it||!wr(Ke)&&Ke>ye.leaves?yr($):{avenue:Ke>it+19&&Ke<ye.halts+40?2:0,side:Ke<it+15?2:0,walk:0,left:0},Zt=(h,L,X)=>{$+=h;const F=c0();c.step(h,F,L),f.step(h,F,X)};for(const h of f.people)h.shown=se(h.seed,7)<.9;for(let h=0;h<530;h++)Zt(.1,.8,.9);function Je(h,L,X,F=!0){e.render({container:L,target:h,clear:F,clearColor:[...X,1]})}function u0(h,L,X,F,ze,{still:pe,wants:te,state:ne,vigil:Be},Ve){I.source.updateMipmaps();const ro=jt.uniforms,{width:io,height:es}=(Ve==null?void 0:Ve.target)??e;ro.uPixel.set([1/h,1/L]),ro.uFinish.set([ne.glowLevel*1.1,te("vignette")?.5:0,te("grain")?.03:0,X]),ro.uTime=pe?0:$%60,ro.uNight=ze,ro.uRough=F,ro.uDrained=Be===void 0||Ve?0:dr(Be),jt.update(),Yt.sheet.scale.set(ko.width,ko.height),e.render({container:Yt.root,target:ko}),Kt.sheet.scale.set(io,es),e.render({container:Kt.root,clear:!0,...Ve&&{target:Ve.target}})}function d0(h,L){const{width:X,height:F}=(h==null?void 0:h.target)??e,ze=L||h?1:F<1200?1.25:1,pe=Math.round(X*ze),te=Math.round(F*ze);return(I.width!==pe||I.height!==te)&&(ae.resize(pe,te,1),B.resize(Math.round(pe/2),Math.round(te/2),1),ko.resize(Math.round(pe/4),Math.round(te/4)),J.resize(pe,te)),{width:X,height:F,w:pe,h:te}}return{prepare({heist:h,stand:L,mended:X,wants:F,trial:ze,vigil:pe}){if(pe!==void 0){const{part:te,s:ne}=O0(pe);return re?re.want():ua.want(),te!=="roof"&&(je?je.want(te==="house"?ne:0):da.want()),te==="house"?!!(je!=null&&je.ready(ne)):ca()}return ze!==void 0&&(ve?ve.want():la.want(),!$t(ve==null?void 0:ve.guest))?!1:(L||X)&&(ue?L&&(ue.dress(),$t(ue.guest)):na.want(),L)?!!ue:h?(de?(Vr(),de.dress(F("skins"),F("sculpted"))):ia.want(),!!de):!0},draw(h,L){var q0,S0,P0,A0;const{t:X,still:F,hour:ze,day:pe,sunset:te,rain:ne,snow:Be,storm:Ve,sea:ro,mains:io,flash:es,wants:le,state:Qe,red:f0,pace:va,crowds:po}=h,qe=1-pe-te*.55,Jo=Za(ze),Oe=F||xt===void 0?0:Math.max(0,Math.min(.1,X-xt))*va*(((q0=h.director)==null?void 0:q0.pace)??1);xt=X,a0=0;const qo=h.vigil===void 0||L?void 0:O0(h.vigil);if((qo==null?void 0:qo.part)==="house"&&this.prepare(h)){const{width:g,height:V,w:D,h:Y}=d0(L,Qe.lowPower);$+=Oe,P.uNight=1,P.uSize.set([D,Y]),je.draw(qo.s,X,g/V),u0(D,Y,1.25,.35,.5,h),Mo=!0;return}const h0=po&&!h.heist?po.fans:0,os=(pr(ze)*(1-.22*ne-.3*Ve)*.85+.15+(ze>7&&ze<18?.4:0))*(1+.35*h0),p0=Math.min(1.2,Jo.traffic*Qe.trafficLevel*(1+((po==null?void 0:po.roads)??0))),ma=this.prepare(h),Ne=qo&&qo.part!=="house"&&ma?qo:void 0,me=de&&((S0=h.heist)==null?void 0:S0.t),v0=me!==void 0&&me<at.street-32,ts=me===void 0?0:Tr(me);Ko=me;const Q=ue&&h.stand&&br(h.stand.t),vo=$t(ve==null?void 0:ve.guest)?h.trial:void 0;so=Er(me)||kr(Q)||vo!==void 0||Ne!==void 0;const gt=vo!==void 0||Ne!==void 0||Q!==void 0&&Q>Bo.first+2&&Q<Bo.ends,ss=fr(ze)&&!gt,fe=h.chase,wt=so||U0(me)||hr(Q)||fe!==void 0&&fe>it&&fe<ye.leaves+7,m0=fe!==void 0&&wt&&Oe===0&&fe>it+20&&(Ke===void 0||fe-Ke>5);l0=zr(Q);const x0=Mr(Q)?4:Q!==void 0&&so?Q>Bo.first?3:1:so?me>at.massacre?3:1:vr(fe);Ke=fe;const as=ra(wt,so,Oe);c.close(wt,m0||!!as),f.alarm(x0);for(let g=as?as.short:m0?9:0;g>0;g-=.1)Zt(.1,p0,os);for(let g=Oe;g>0;g-=.034)Zt(Math.min(.034,g),p0,os);const yt=c0(),rs=le("unifiedWind")?er(X,Ve,ne,Be):.3+Ve*.7;Jt=Math.floor($/7200)>Math.floor(($-Oe)/7200)?0:Jt+rs*Oe;const is=fe===void 0||L?0:gr({t:fe-ye.street,length:ye.leaves+9-ye.street},9,7),g0=is*is*(3-2*is),bt={eye:rt,rest:Y0,fov:Us},{camera:kt="film",turn:zt}=h.director??{},w0=!L&&zt&&me!==void 0?bi(kt,me,zt):void 0,xa=me===void 0||L?void 0:w0?{...w0,near:1,tilt:0}:kt==="home"?{...bt,near:0,tilt:0}:Lr(Or,me,bt,F),y0=!L&&zt&&Q!==void 0?zi(kt,Q,zt):void 0,b0=vo===void 0?void 0:ve.guest.hips(or(vo),tr),xe=Ne?re.seen(Ne.s,Ne.part==="road"):b0?sr(vo,b0):Q===void 0||L?xa:y0?{...y0,near:1,tilt:0}:kt==="home"?{...bt,near:0,tilt:0}:qi(Q,bt,F),{width:ga,height:wa,w:ns,h:ls}=d0(L,Qe.lowPower),no=(L==null?void 0:L.eye)??(xe==null?void 0:xe.eye)??rt,Qo=(L==null?void 0:L.rest)??(xe==null?void 0:xe.rest)??Y0.map(g=>g*(1-g0));Qs.want(),P.uAhead.set(jr(P.uCamera,no,Qo,(L==null?void 0:L.fov)??(xe==null?void 0:xe.fov)??Us-11*g0,ga/wa,xe==null?void 0:xe.tilt)),P.uEye.set(no),P.uFocus=le("blur")&&!L?Math.hypot(no[0]-Qo[0],xe?no[1]-Qo[1]:no[1],no[2]-Qo[2]):0,P.uTime=$%7200,P.uNight=qe*(.15+.85*io),P.uWet=Math.max(le("puddles")?h.wet:h.wet*.5,ne*.8),P.uPuddles=+le("puddles"),P.uRain=ne,P.uSnow=Math.max(Be,h.regulars.lying),P.uWind=rs,P.uBlown=Jt,P.uFlash=Math.max(es,me===void 0||F?0:oi(me),Q===void 0||F?0:ti(Q))*+le("lightning"),P.uOpen=ss?1:0,P.uMains=Q===void 0?1:1-.995*ws(Q)+.5*qr(Q),P.uNeon=Qe.neonLevel*(.35+.65*Jo.neon)*1.15*(.03+.97*io),P.uOffice=Jo.office*.8*io,P.uHomes=Jo.homes*.72*io,P.uFilms=+(le("films")&&!F),P.uFairy=+h.festive;const Ze=P.uGrit=Qe.grit,Mt=h.ads&&le("holoAds")?Qe.neonLevel*(.22+.78*qe)*io:0;P.uHolo=Mt;const cs=+le("nocturne")*(1+.9*(1-qe))/(.22+.78*qe);Gt.update(Mt*cs>.01,!F&&!Qe.lowPower),P.uNocturne=Zs?cs:0,P.uSignals.set(xe&&xe.near>.5?[9,9,9,0]:[yt.avenue,yt.side,yt.walk,yt.left]);const qt=Math.max(ne*.85,Be*.7,Ve),k0=1-qt,us=(g,V,D)=>[0,1,2].map(Y=>g[Y]*(1-pe-te)+V[Y]*pe+D[Y]*te),St=us([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(g=>g*(1-.35*qt)*(1+.25*Be));P.uSkyColour.set(St),P.uSun.set(Yr(te>pe?[-.72,.34,.52]:[-.52,.78,.36])),P.uSunColour.set(us([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(g=>g*k0*k0));const ds=(g,V)=>{if(f0>0)for(let D=0;D<3;D++)g[D]=g[D]+(V[D]-g[D])*f0};ds(P.uSkyColour,[.15,.022,.026]),ds(P.uSunColour,[.95,.075,.045]);const ya=le("haze")?Qe.fogLevel:0;P.uHaze.set([...us([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((g,V)=>g*(1+.3*qt)+[.03,.034,.052][V]*ro*qe),(.0014-6e-4*pe+.0026*ne+.002*Ve+.0045*Be+8e-4*te)*ya+.024*ro]),ds(P.uHaze,[.085,.01,.012]);const fs=h.ads&&le("films")&&!F&&!Qe.lowPower&&io>.5,Zo=ar($).map(g=>({...g,level:fs?g.level:0}));fs?G.play(Zo):G.rest(),Zo.forEach((g,V)=>{const D=G.ready[g.clip]?g.level:0;Yo[V]=fs?Yo[V]+Math.max(-Oe/.9,Math.min(Oe/.9,D-Yo[V])):0}),P.uFilm.set(Yo),P.uFilmClip.set([Zo[0].clip,Zo[1].clip,Zo[2].clip]),n0=Yo.filter(g=>g>0).length;const{regulars:mo}=h;mo.homes.forEach((g,V)=>{zo[V]=Oe?zo[V]+(g-zo[V])*Math.min(1,Oe*5):g}),P.uAtHome.set(le("neighbours")?zo.slice(0,4):[-1,0,0,0]),P.uAtHome2.set([zo[4],zo[5],mo.canvas.subject,mo.canvas.done]),P.uNeon*=1-.58*ts;const ba=P.uNeon,Pt=(.12+.88*qe)*(.04+.96*io);for(const{s:g,light:V}of x){if(V.rough){g.alpha=Ze>.12?V.power/Fo*(1+.3*Math.sin($*11+V.x)+.2*Math.sin($*17.3+V.z))*(.3+.7*qe):0;continue}if(V.garden){g.alpha=V.power/Fo*zo[5]*Pt;continue}if(V.pole){const D=.3*Ze,Y=V.seed<D+.12*Ze;g.alpha=V.seed<D?0:Math.min(1,V.power*1.35/Fo*Pt)*(1-.22*Ze)*(1-.7*ts)*(Y?.4+.5*+(Math.sin($*29+V.seed*80)>-.2):1);continue}if(V.seed!==void 0&&!V.market&&V.seed*7.31%1<.17*Ze&&V.seed!==.5&&V.seed!==.3){g.alpha=0;continue}{const D=V.seed&&V.seed>.86&&!V.market?.75+.25*Math.sin($*23+V.seed*90):1;g.alpha=Math.min(1,V.power*1.35/Fo*Pt*D*(V.market?+ss*(.94+.06*Math.sin($*5+V.seed*60)):V.seed!==void 0?ba:1-.6*ts))}}for(const{s:g,spill:V}of C)g.alpha=Math.min(1,V.power/Fo*Mt*(V.theatre?cs:1)*(.92+.08*Math.sin($*7+V.seed*60))*(V.seed>.88?.3+.5*+(Math.sin($*3.1+V.seed*9)>.1):1));he.clear(),Ee.clear(),Xe.forEach(g=>g.list.clear());let At=0;const ka=le("traffic"),ke=Math.max(qe,.5*te,.45*qt)*1,hs=(g,V,D,Y,ge,De=1)=>{const Se=T[At],co=b[At];if(!Se||!co)return;At++;const xs=Math.cos(D),gs=-Math.sin(D);Se.visible=co.visible=ke>.02,Se.position.set(g+xs*Y/2,V+gs*Y/2),Se.rotation=Math.atan2(gs,xs),Se.width=17,Se.height=9.5,Se.alpha=.3*ke*De,co.position.set(g-xs*(Y/2+.7),V-gs*(Y/2+.7)),co.width=co.height=5,co.alpha=(.05+.26*ge)*ke*De};if(ka)for(const g of c.fleet){if(g.away>0)continue;const{x:V,z:D,turn:Y}=rr(g),ge=ir[g.kind],De=g.kind===0&&se(g.seed,9)<.42?1:g.kind===2?2:0;Xe[g.kind].list.add(V,0,D,Y,g.seed%997,g.brake,De,ke),Ee.add(V,0,D,Y,ge.long/2+.35,g.kind===3?.5:1.25,.8,0),hs(V,D,Y,ge.long,g.brake,g.kind===3?.6:1),Oe&&g.v>6&&Math.abs(D)<4&&$-r0>15&&(r0=$,l(Math.sign(V)||1))}if(le("cars")&&!wt)for(const g of pa){const V=((g.seed*37+$*g.pace)%330-90)*-g.way-60;Xe[4].list.add(g.x+Math.sin($*.3+g.seed)*.6,g.y+Math.sin($*.5+g.seed)*.5,V,g.way>0?Math.PI/2:-Math.PI/2,g.seed,.7,0,Math.max(.4,ke))}const Ct=Math.floor($/78),z0=$-Ct*78,ps=!so&&le("cars")&&Ze>.2&&(fe===void 0||fe<90)&&(F||z0<26),et=F?9:z0;if(U.forEach(g=>g.visible=ps),A.visible=ps&&ke>.1,P.uSpot=0,ps){const g=Ct%2?-1:1,V=g*(62-et*5.6),D=-4+3*Math.sin(et*.4),Y=25+Math.sin(et*.7),ge=D+11*Math.sin(et*.83),De=V-g*12+7*Math.sin(et*.57+1);Xe[4].list.add(D,Y,V,g>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,ke)),U.forEach((Se,co)=>{Se.position.set(D+(co?5:-5),V),Se.width=Se.height=26,Se.alpha=.28*ke*+(($*2.3+co*.5)%1>.5)}),A.position.set(ge,De),A.width=A.height=10,A.alpha=.62*ke,P.uSpotFrom.set([D,Y-.3,V]),P.uSpotTo.set([ge,.1,De]),P.uSpot=ke,Oe&&i0!==Ct&&(i0=Ct,z(g>0?1:-1))}if(fe!==void 0&&fe>ye.street&&fe<ye.leaves+6&&ke>.1){const{x:g,z:V}=bo.searched(fe),D=.13*ke*Math.min(1,fe-ye.street,ye.leaves+6-fe);A.visible=!0,A.position.set(g,V),A.width=A.height=14,A.alpha=D,P.uSpotFrom.set([-16,34,-20]),P.uSpotTo.set([g,.1,V]),P.uSpot=D}const lo=!so&&!v0&&fe===void 0?mo:void 0,Ho=le("trains")&&!(Q!==void 0&&Q>Bo.struck)&&!((P0=lo==null?void 0:lo.shift)!=null&&P0.rail)&&Jo.trains>.03?nr($):void 0;M.forEach(([g,V],D)=>{const Y=Ho?Ho.way*(Ho.along-D*18.2):999;if(g.visible=V.visible=Math.abs(Y)<110&&qe>.05,!Ho)return;const ge=Ho.way>0?-38.8:-43.2;Xe[5].list.add(Y,10.6,ge,Ho.way>0?0:Math.PI,D,0,5,ke),g.position.set(Y,ge+3),V.position.set(Y,ge+6),g.width=V.width=26,g.height=V.height=16,g.alpha=.16*qe,V.alpha=.06*qe}),P.uSunColour[0]>=.05&&J.sun(P.uSun),Le=0;for(const g of f.people){if(gt||!g.shown||se(g.seed,7)>os||(Le++,!Kr(P.uCamera,g.x,1,g.z,4)||(so&&!v0||Q!==void 0&&Q>=ri&&Q<Bo.ends)&&Math.abs(g.x)<17.5&&Math.abs(g.z)<13.5||Cr(me,g.x,g.z)))continue;const V=g.task==="watch"&&g.v<.3?x0:0,D=V===1&&me===void 0&&Math.hypot(g.x,g.z)<27,Y=V||g.task==="watch"?!1:ne>.15?se(g.seed,21)<.84:Be>.4?se(g.seed,21)<.3:!1,ge=.92+.17*se(g.seed,31),De=h0?Jr(po,se(g.seed,71),se(g.seed,73)):-1,Se=De>=0&&De===po.winner&&!Y&&!F&&!V&&g.v<.3&&Math.sin($*.45+g.seed)>1-po.joy;he.add(g.x,g.z,g.turn,g.phase,g.seed%997+(De+1)*Qr,g.v,Se||V===2&&se(g.seed,61)<.7?-9.4:D?-9.3:+Y,ge),Ee.add(g.x,0,g.z,g.turn,Y?.62:.46,Y?.62:.5,.62,0)}const ot=Ys.draw({clock:$,still:F,event:le("gala")?(A0=h.gala)==null?void 0:A0.t:void 0,rain:ne,burn:ke,dt:Oe},{walkers:he,patches:Ee,cars:Xe[6].list,flashes:vt,headlamps:hs});if(Le+=ot.people,P.uGala=ot.level,f.close(ot.level>0),N.alpha=.4*ot.light,Qt=ho.draw({clock:$,still:F,burn:ke,dim:Pt,evening:mo.evening,dark:mo.dark,shift:lo==null?void 0:lo.shift,damage:lo==null?void 0:lo.damage},{walkers:he,patches:Ee,flashes:vt}),Le+=Qt,vt.send(js),P.uMend.set(ho.mend),f.avoid(ho.taken),Le+=bo.draw(fe,$,ke,{walkers:he,patches:Ee,headlamps:hs},h.chaseAftermath,F),Le+=(de==null?void 0:de.draw(me,$,F,Ee,le("lightning"),le("skins"),le("sculpted")))??0,vo!==void 0&&ve.draw(vo,no,$,rs,Ee),Ne){if(re.draw(Ne.s,no,$,Ee,Ne.part==="road"),to.uniforms.uTorn.set(re.torn),to.uniforms.uSeam.set(re.seam),Ne.part==="roof")for(const g of re.freed(Ne.s))he.add(g.x,g.z,g.turn,g.step,g.seed,.75,0,1.72);to.update()}else re==null||re.show(!1);Te.shader=Ne&&Fe?Fe:be,Le+=(ue==null?void 0:ue.draw(Q,$,F,Ee,h.mended,{eye:no,rest:Qo,fov:(L==null?void 0:L.fov)??(xe==null?void 0:xe.fov)??Us},le("lightning")))??0,$s.shader=ue!=null&&ue.broken?Wt:fo;const tt=Q===void 0?de:ue;P.uHoles=(tt==null?void 0:tt.missing)??0,tt&&P.uHole.set(tt.holes),ho.hole&&!P.uHoles&&(P.uHoles=1,P.uHole.set([...ho.hole[0],0,...ho.hole[1],0]));for(let g=At;g<T.length;g++)T[g].visible=b[g].visible=!1;if(ss&&ne<.3)for(const{x:g,y:V,z:D,turn:Y,seed:ge}of ha)Le++,he.add(g,D,Y+.12*Math.sin($*.4+ge),Math.PI,ge,0,0,Math.floor(V)*20+1.4);if(ne<.3&&!gt)for(const{x:g,y:V,z:D,turn:Y,seed:ge}of lr($))Le++,he.add(g,D,Y,Math.PI,ge,0,0,V*20+.98);if(mo.watching){Le++;const[g,V]=cr;he.add(g,-12.4,-Math.PI/2+.2*Math.sin($*.19),Math.PI,377,0,0,V*20+.98)}const So=le("neighbours")?ur($,ze,mo.day,ne):void 0;So&&(Le++,he.add(So.x,So.z,So.turn,So.walking?So.gone*4.4:Math.PI,409,So.walking?.8:0,0,Go.roof*20+.98)),s0.forEach((g,V)=>{gt||(V+.5)/s0.length>Ze*.95||ne>.5&&V>24||(Le++,he.add(g.x,g.z,g.turn+.1*Math.sin($*.23+g.seed),Math.PI,g.seed,0,0,.98),Ee.add(g.x,0,g.z,0,.5,.5,.6,0))}),he.send(go),Ee.send(Xs),Xe.forEach(g=>g.list.send(g.mesh)),Ft.visible=le("steam");const M0=Math.max(ne,Be)*Math.min(1,Qe.fallLevel);ht.visible=M0>.03&&!F,ht.geometry.instanceCount=Math.max(1,Math.round(Ns*Math.min(1,M0*(Be>ne?1:.6+.4*Ve))));for(const[g,V]of[[v,k.low],[S,k.high]])e.render({container:g.outer,target:V,clearColor:[0,0,0,0]}),V.source.updateMipmaps();pt.visible=Ze>.1,pt.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*Ze))),Js.visible=!L&&!so&&(Mt>.01||ot.level>0);const{uHaze:vs}=P,st=[vs[0],vs[1],vs[2]],ms=le("reflections")||P.uWet>.05,za=jo&&!ms;if(ms){P.uMirror=-1,P.uSize.set([ns/2,ls/2]),q.update();for(const g of Ye)g.state=$e;Je(B,Ie,St),Je(B,mt,St,!1),bo.reflection.visible&&!F&&Je(B,bo.reflection,St,!1),_.source.updateMipmaps(),jo=!0}else jo&&(Je(B,fa,[0,0,0]),_.source.updateMipmaps(),jo=!1);(ms||za)&&J.draw(),P.uMirror=1,P.uSize.set([ns,ls]),q.update();for(const g of Ye)g.state=Z;J.hang(),de==null||de.shade(),Je(ae,Ie,st),Je(ae,Xt,st,!1),(me!==void 0||Q!==void 0||vo!==void 0||Ne)&&Je(ae,_o,st,!1),Je(ae,mt,st,!1),Je(ae,ao,st,!1),u0(ns,ls,1+.35*qe-.12*te+(Q===void 0?0:L?1.5*ws(Q):.55*ws(Q)+2.4*Sr(Q)),Math.min(1,Ze*(.35+.65*qe)),qe,h,L),Mo=!0},refresh(){w(),J.refresh()},rest(){if(G.rest(),Gt.rest(),Ys.rest(),bo.rest(),xt=void 0,Mo=!1,++a0===Qa){for(const h of[ae,B])h.resize(16,16,1);ko.resize(16,16),J.resize(64,64),jo=!0}},snapshot:()=>({market:Mo,marketPeople:Mo?Le:0,marketCrew:Mo?Qt:0,marketFilms:Mo?n0:0}),dispose(){yo=!0,de==null||de.dispose(),ue==null||ue.dispose(),ve==null||ve.dispose(),re==null||re.dispose(),je==null||je.dispose(),_o.destroy({children:!0}),G.dispose(),Gt.dispose(),mt.destroy({children:!0}),ao.destroy({children:!0}),Ks.destroy(!0),Ie.destroy({children:!0}),Xt.destroy({children:!0});for(const{root:h}of[Yt,Kt])h.destroy({children:!0});J.dispose(),v.outer.destroy({children:!0}),d.outer.destroy({children:!0}),S.outer.destroy({children:!0}),new Set(oe).forEach(h=>h.destroy()),B.destroy(),ae.destroy(),_.destroy(!0),I.destroy(!0),ko.destroy(!0),K.destroy(),Object.values(k).forEach(h=>h.destroy(!0)),i.destroy(!0),s.round.destroy(!0),s.beam.destroy(!0)}}}const D1=Object.freeze(Object.defineProperty({__proto__:null,createStreet:R1},Symbol.toStringTag,{value:"Module"}));export{p1 as g,D1 as s};
