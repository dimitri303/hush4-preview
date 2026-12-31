const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-BOI6kZru.js","./index-BoPSZYCK.js","./index-BSUeD4ZU.css","./view-BKVEUIqh.js","./flashes-CcWnB4ol.js","./vertices-W470_P71.js","./kits-D8xSgBLU.js","./shaders-Bs5lF4pA.js","./props-DP3x4Kut.js","./forms-DtOGu45e.js","./wreck-B7ZSuGsW.js","./shaders-DSuF1Idu.js","./alien-M_kfsPm4.js","./layers-gdMROxYF.js","./blaze-DyyjQsua.js","./folk-BcwgKutV.js","./stage-MKOQ2bHY.js","./settle-BGVUflut.js","./figure-CEla1wRb.js","./presence-BNGyf9mD.js","./pit-sTcJWsei.js","./stage-Clp30wY0.js","./stage-gEJUBiuV.js","./shader-C_C0QVLh.js","./stage-ANIrwHTH.js"])))=>i.map(i=>d[i]);
import{aa as o0,aP as Ra,aU as mt,en as Na,ah as Eo,Z as Ys,a5 as Xo,eo as Fa,ep as da,eq as Oe,er as Te,es as Qo,et as Fo,eu as ht,ev as Yo,ew as ft,A as se,ex as Ha,ey as _a,ez as D0,eA as Ba,eB as fa,T as Ho,D as Ro,N as ha,cg as pa,eC as va,eD as Ia,eE as Da,eF as Ga,eG as Wa,eH as $a,eI as Xa,eJ as G0,bB as be,bm as Oo,eK as Be,bo as Ka,eL as Ya,eM as ja,eN as Ja,eO as Qa,eP as Za,by as er,bA as or,bN as W0,P as Xe,S as js,eQ as tr,eR as sr,eS as $0,eT as Nt,eU as ar,J as jo,af as Gt,br as Wt,b as to,aL as Js,eV as rr,eW as ir,bq as oe,bs as fo,ag as ho,bt as nr,aK as lr,b6 as X0,eX as cr,eY as ur,eZ as dr,e_ as K0,e$ as fr,ak as hr,al as pr,f0 as vr,f1 as mr,f2 as xr,f3 as Y0,f4 as gr,f5 as wr,f6 as yr,aR as br,f7 as kr,f8 as zr,f9 as Mr,fa as Sr,aS as qr,fb as Pr,fc as Ar,fd as Tr,aT as Cr,fe as Lr,ff as Er,I as Or,fg as Ur,e as Vr,X as ut,fh as Rr,fi as Nr,fj as Uo,aw as Fr,fk as Hr,fl as _r,fm as Br,fn as Cs,fo as Ir,aG as Dr}from"./index-BoPSZYCK.js";import{s as Gr,k as Wr,m as $r,n as j0,p as Xr,q as Kr,v as Yr,r as jr,A as Jr}from"./view-BKVEUIqh.js";import{m as gt,M as R,c as Ie,a as xt,l as pt,q as ma,g as Qr,C as J0,e as Zr,y as ei,h as oi,k as ti,r as si,s as Ko,n as ai,z as ri,d as ii,o as Ls,p as ni,f as li,A as ci,B as ui,i as di,u as fi,D as hi,E as pi,F as vi,w as Es,j as mi,G as xi}from"./vertices-W470_P71.js";import{a as gi,f as wi}from"./flashes-CcWnB4ol.js";import{c as yi,v as bi,e as ki}from"./settle-BGVUflut.js";import{c as zi,b as Mi,p as Si,a as qi,s as Ve,l as Bo,e as xa,M as vt,g as Go}from"./shaders-Bs5lF4pA.js";const Pi=16.5,Ai=[-.36,-.62,.62],Ti=1.8,Ci=8,Li={cop:{far:[7.6,3,15],up:[.5,-.9,7]},brute:{far:[10.5,4.5,17],up:[.3,-1.4,8]}},Ei=.3,Q0=-.3,Ft=.5,Os=3,Z0=(e,o,r)=>[e[0]+Math.sin(o)*r,e[1],e[2]+Math.cos(o)*r],Us=([e,o,r],n)=>n<0?e+(e-o)*n:e+(r-e)*n;function Jo(e,o){let r=[0,0,0],n=0;for(let w=0;w<6;w++){const a=Gr(o-w*.06);if(!(a!=null&&a[e]))continue;const{film:f,t:c}=e==="brute"&&a.foe?a.foe:{film:a.film,t:a.t};r=o0(r,f.partAt(e,Ra.chest,c)),n++}return n?[r[0]/n,r[1]/n,r[2]/n]:void 0}function Oi(e){const o=Jo("cop",e),r=Jo("brute",e);if(!o||!r)return Q0;const n=r[0]-o[0],w=r[2]-o[2];if(Math.hypot(n,w)<.5)return Q0;const f=Math.atan2(-w*Math.sign(n||1),Math.abs(n));return f*Math.min(1,(Math.PI/2-Math.abs(f))/Ei)}const ea=new Map;function Ui(e){let o=0,r=0;for(let n=Math.ceil((e-Os)/Ft);n*Ft<e+Os;n++){let w=ea.get(n);w===void 0&&ea.set(n,w=Oi(n*Ft));const a=1-((n*Ft-e)/Os)**2;o+=w*a,r+=a}return o/r}const Vi=4.4,oa=[.46,.9,1.4,1.9,2.4],Ri=[-1.2,-.8,-.4,0,.4,.8,1.2],Ni=(e,o)=>Math.max(...Ri.map(r=>{const[n,,w]=e(o+r);return oa.filter(a=>Wr([n,w],o+r,a)).length/oa.length*(1-(r/1.25)**2)}));function Fi(e,o,{round:r,up:n,near:w}){if(e==="street"){const d=Jo("cop",o),k=Jo("brute",o),l=d&&k?mt(d,k,.5):d??k??[1.2,1.9,-2],[g,,M]=Z0([0,0,0],Us(Ai,r),Pi),y=g-l[0],m=M-l[2],U=Math.hypot(y,m)||1,T=Math.max(1,Ci/U);return{eye:[l[0]+y*T,Ti+Math.max(0,n)*3.2,l[2]+m*T],rest:[l[0],l[1]-Math.min(0,n)*2,l[2]],fov:34-17*w}}const a=e==="first"?"cop":e==="second"?"brute":void 0,f=a&&Jo(a,o);if(!f)return;const{far:c,up:t}=Li[a],p=d=>Z0(Jo(a,d)??f,Ui(d)+Math.PI*r,Us(c,-w)),[u,,i]=p(o),s=Math.max(.45,f[1]+Us(t,n));return{eye:[u,s+Math.max(0,Vi-s)*Ni(p,o),i],rest:f,fov:40}}const Vs=([e,o,r],n)=>n<0?e+(e-o)*n:e+(r-e)*n;function Hi(e,o){let r=[0,0,0],n=0;for(let w=0;w<5;w++){const a=yi(o-w*.09)[e];a&&(r=o0(r,[a.x,(a.y??0)+1.25,a.z]),n++)}return n?[r[0]/n,r[1]/n,r[2]/n]:void 0}function _i(e,o,{round:r,up:n,near:w}){if(e==="street"){const p=Na(o),u=p?[Eo.x,4.5,Eo.z]:[Eo.x,1.4,Eo.z+2],i=Vs([-.42,-.72,.5],r),s=p?21:16;return{eye:[Math.sin(i)*s,1.8+Math.max(0,n)*5,Eo.z+2+Math.cos(i)*s],rest:[u[0],u[1]-Math.min(0,n)*6,u[2]],fov:(p?46:38)-18*w}}const a=e==="first"?"salazar":e==="second"?"amos":void 0,f=a&&Hi(a,o);if(!f)return;const c=Math.atan2(f[0]-Eo.x,f[2]-Eo.z)+.5+Math.PI*r,t=Vs([4.6,2.2,12],-w);return{eye:[f[0]+Math.sin(c)*t,Math.max(.4,f[1]+Vs([.55,-.8,6],n)),f[2]+Math.cos(c)*t],rest:o0(f,[0,.25,0]),fov:44}}const Bi=[-9,17.5,32];function Ii(e,o,r=!1){const n=bi(e),w=Ys((e-Xo.spine)/1.2),a=n.from??Bi,f=r?0:n.shake??0,c=i=>f*.32*Math.sin(e*(47+i*9)+i*2),t=[n.x+c(0),(n.y??2.5)+c(1),n.z+c(2)],p=[n.x+a[0],(n.y??2.5)+a[1],n.z+a[2]],u=2*Math.atan(n.wide/2/Math.hypot(...a))*180/Math.PI;return{eye:mt(o.eye,p,w),rest:mt(o.rest,t,w),fov:o.fov+(u-o.fov)*w,near:w,tilt:(n.tilt??0)*w}}const so={x:44,y:22.9,z:-13,turn:0},Di=e=>[[e.SLAM,e.SLAM+.02,.2],...[e.LAND,e.F2,e.F3,e.F4].map(o=>[o-.005,o+.015,.16]),[e.ELBOW+.22,e.SNOUT-.35,.62],[e.STAB-.14,e.STAB+.02,.5],[e.STAB+.02,e.STAB+.05,.14],[e.BURST,e.BURST+.5,.55]];function ln(e){const o=[[0,.3]];let r=0,n=.3;const w=(a,f)=>{a<=n||(r+=(a-n)/f,n=a,o.push([r,n]))};for(const[a,f,c]of Di(e.marks))w(a,1),w(f,c);return w(e.marks.OVER-.05,1),o}function cn(e,o){const r=e.findIndex(([c])=>c>o);if(r<1)return r?e.at(-1)[1]:e[0][1];const[n,w]=e[r-1],[a,f]=e[r];return w+(f-w)*(o-n)/(a-n)}function un({marks:e},o,r,n){const w=(M,y=0,m=0)=>[r[0]+M,r[1]+y,r[2]+m],a=(M,y=0,m=0)=>[n[0]+M,n[1]+y,n[2]+m],f=(M,y,m,U)=>mt(M,y,Ys((o-m)/(U-m))),c=(M,y,m,U=0)=>({eye:M,aim:y,wide:m,tilt:U}),t=[{from:0,see:()=>c(f([-1,-6.5,17],[-1.6,-5.8,14],.3,1.6),f([-5.6,-2.4,0],[-4.4,-.4,0],.5,1.6),13)},{from:1.62,see:()=>c([7.2,2.3,9.5],[.4,.9,.4],10.5)},{from:2.42,see:()=>c([1.2,-.4,11],w(-1.3,-.3),8.6)},{from:e.LAND-.16,see:()=>c([1.7,2.7,11],w(-.55,.15),7.4)},{from:e.F2+.3,see:()=>c([5.5,-.6,11],w(-.7,.1),7.6)},{from:e.F3-.32,see:()=>c([-.8,2.9,10],w(-.6,.1),7)},{from:e.F4+.34,see:()=>c([1.8,.1,13],f([-3.6,-.4,0],[-2,.5,0],6.4,7),11.5)},{from:e.ROAR+.02,see:()=>c(f([10.4,2.7,3.9],[9.6,2.5,3.6],7,7.9),[.6,.9,.5],7.4)},{from:e.DASH-.28,see:()=>c([r[0]*.7+.6,3,11.5],w(-.7,0),7.6)},{from:e.ELBOW-.12,see:()=>c(f([.5,2.6,15],[2.4,1.6,14],9.2,10.6),f([-3.6,1.8,1],[-1.6,1.2,1.2],9.2,10.2),10.5)},{from:e.SNOUT-.1,see:()=>c([1.8,3.6,8],w(-.4,-.2),5.2)},{from:e.BROW+.45,see:()=>c([-1.6,1.6,14],mt(a(1.2,.9),[-5,2,1],.4),9.2)},{from:e.SWIPE1+.42,see:()=>c([-9.2,4.6,9.5],w(.5,-.3),6.4)},{from:e.UP-.22,see:()=>c(f([-2.4,.4,9],[-3,.6,8],13.1,13.9),w(.1,.25),4.2)},{from:e.STAB+.3,see:()=>c([-1,2,12],a(1,.7),8.6)},{from:e.STAB+1,see:()=>c(f([-.8,3.4,7],[-1.4,3.2,6],14.9,15.7),a(1.3,.5),4.6)},{from:e.BURST-.06,see:()=>c([-.5,-1.4,17],[-4,1.5,0],13)},{from:e.DOWN-.1,see:()=>c(f([2.4,.9,8.5],[1.6,1,7.4],17,19.4),f([-1.7,.75,0],[-1.8,1,0],17,19.4),4.8)},{from:e.WALK+.9,see:()=>c(f([-3.2,-1.7,13],[-4.2,-1.6,11.5],e.WALK+.9,e.TOUCH),[-5,-.45,0],10.4)},{from:e.TOUCH+.1,see:()=>c([-8.9,.9,5.8],w(.1,0,.1),3.9)},{from:e.SPLIT-.7,see:()=>c([-3.9,-2.4,11],w(.2,-.62),8.2)},{from:e.AGAIN-.5,see:()=>c([-8.2,.75,3.6],w(-.2,.35),2.6)},{from:e.RISE+.1,see:()=>c([-3.4,.3,10],w(-.2,-.3),6.6)},{from:e.SIT+.5,see:()=>c(f([-6.5,.1,5.6],[-6.3,.2,4.9],e.SIT+.5,e.OUT),w(0,.28),3)},{from:e.OUT,see:()=>c(f([-3.5,-14.5,19],[-2.5,-15.8,18],e.OUT,e.OUT+2.5),[4,-21.2,3],17)},{from:e.OUT+2.5,see:()=>c(f([-8,2,24],[-26,22,52],e.OUT+2.5,e.OVER),[-5.2,-1,0],14+16*Ys((o-e.OUT-2.5)/2.5))},{from:e.COMES,see:()=>c([r[0]+2.3,-22.45,r[2]+2],[r[0]-2.1,r[1]+2.4,r[2]-1.5],9.4)},{from:e.COMES+2.7,see:()=>c([12.4,-22.2,r[2]+2.6],w(0,-.02),4.4)}],{x:p,y:u=1,z:i,wide:s,from:d=[0,3,9],tilt:k=0}=Fa(t,o);let l=0;for(const[M,y]of[[.55,1.2],[e.SLAM,1.4],[e.LAND,.6],[e.F2,.5],[e.SLAM2,1.2],[e.F3,.5],[e.F4,.7],[e.ROAR,.5],[e.GRAB,.9],[e.SWIPE1,.5],[e.SWIPE2,.5],[e.STAB,1.6],[e.BURST,1.3]])o>M&&o<M+.8&&(l+=y*Math.exp(-(o-M)*7));const g=M=>.01*s*l*Math.sin(o*(61+M*13)+M);return{eye:[so.x+p+d[0],so.y+u+d[1],so.z+i+d[2]],rest:[so.x+p+g(0),so.y+u+g(1),so.z+i],fov:2*Math.atan(s/2/Math.hypot(...d)*9/16)*180/Math.PI,near:1,tilt:k}}const bo=5527647,t0=1776674,No={x:24.5,y:10.3,z:19.5};function Gi(e){const o=[],r=[],n=[],w=[],a=[],f=[],c=[],t=(s,d)=>s+(d-s)*e(),p=s=>s[Math.floor(e()*s.length)],u=gt();return{m:u,random:e,between:t,pick:p,forget:s=>{const d=[o,r,n,w,a,f,c],k=d.map(g=>g.length),l=u.mark();s(),u.back(l),d.forEach((g,M)=>{g.length=k[M]})},lights:o,vents:r,blocks:n,guests:w,lurkers:a,counters:f,hung:c}}const Ue={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function Wi(e){const o=gt(),r=[],n=([f,c,t],p,u,i,s,d,k=0)=>{const l=e[0]-f,g=e[2]-t,M=Math.hypot(l,g),y=l/M,m=g/M,U=Math.cos(i),T=Math.sin(i),A=[m,0,-y],N=[-y*T,U,-m*T],V=[y*U,T,m*U],C=(z,S)=>[0,1,2].map(h=>[f,c,t][h]+A[h]*(z-.5)*p+N[h]*S*u+V[h]*k);for(let z=0;z<s;z++)for(let S=0;S<s;S++){const h=z/s,b=(z+1)/s,q=S/s,P=(S+1)/s,F=J=>d[0]+(d[2]-d[0])*J,I=J=>d[1]+(d[3]-d[1])*J;o.quad(C(h,q),C(b,q),C(b,P),C(h,P),[F(h),I(q),F(b),I(P)])}},w=[0,0,1,1],a=(f,c,t,p,u,i,s,d)=>o.use({kind:Ue.beam,colour:s,seed:d}).turned([f,c,t],[[p,0],[(p+u)/2,i/2],[u,i]],28);a(38,.1,0,2.2,10,13,16730800,.11),o.use({kind:Ue.face,colour:16734900,seed:.11,sway:4}),n([39.5,4,2],25.5,22.6,.5,40,w);for(let f=0;f<4;f++)o.use({kind:Ue.word,colour:5955839,seed:.13,extra:f}),n([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],f*.22);r.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),a(-40,.1,0,1.6,6,9,4915160,.37),o.use({kind:Ue.hand,colour:8060902,seed:.37,sway:3.5}),n([-40,2.4,0],24,24,.42,32,w);for(let f=0;f<4;f++)o.use({kind:Ue.word,colour:16765024,seed:.41,extra:f}),n([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],f*.2);r.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),o.use({kind:Ue.chef,colour:16756832,seed:.29,sway:1.6}),n([No.x,No.y+2.6,No.z],9.4,10.4,.38,24,w),a(No.x,No.y+2.55,No.z,1.6,3.4,5,16752704,.29);{const{x:f,y:c,z:t}=da,p=16730764;o.use({kind:Ue.beam,colour:p,seed:.52,extra:1}).turned([f,c+.7,t],[[1.5,0],[3,6],[4.6,12]],28),o.use({kind:Ue.dancer,colour:p,seed:.52}),n([f,c+2,t],11.45,14.5,.38,1,w),r.push({x:f,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:f,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let u=0;u<4;u++)o.use({kind:Ue.sky,colour:16770752,seed:u/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([f,c,t,p,u])=>{const i=[5810431,16730736,13623551,10119935][p];for(let s=0;s<5;s++)o.use({kind:Ue.word,colour:i,seed:u,extra:s}),n([f,c,t],4.2,12.1,.3,1,[p/4,1,(p+1)/4,800/1536],s*.24);r.push({x:f,z:t+2,r:12,colour:i,power:.6,seed:u})});for(const f of[0,.5]){const p=[];for(let i=0;i<=30;i++){const s=i/30,d=4.6-s*8.6,k=1.25*Math.sin(Math.PI*Math.min(1,s*.93+.055)**.62)**.85+.05,l=k*1.08,g=k*.82;p.push(Array.from({length:17},(M,y)=>{const m=y/16*Math.PI*2;return[d,Math.cos(m)*l,Math.sin(m)*g]}))}o.use({kind:Ue.koi,colour:16740400,seed:f});for(let i=0;i<30;i++)for(let s=0;s<16;s++)o.quad(p[i+1][s],p[i][s],p[i][s+1],p[i+1][s+1],[(i+1)/30,s/16,i/30,(s+1)/16]);o.use({kind:Ue.fin,colour:16751200,seed:f});const u=(i,s,d,k)=>{for(let l=0;l<6;l++){const g=(M,y,m)=>[M[0]+(y[0]-M[0])*m,M[1]+(y[1]-M[1])*m,M[2]+(y[2]-M[2])*m];o.quad(g(i,s,l/6),g(i,s,(l+1)/6),g(k,d,(l+1)/6),g(k,d,l/6),[0,l/6,1,(l+1)/6])}};u([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),u([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),u([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const i of[-1,1])u([2.4,-.35,i*.75],[1.4,-.4,i*.8],[-.4,-.7,i*3],[1.3,-.6,i*3.1])}r.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let f=0;f<18;f++)for(const c of[-1,1])o.use({kind:Ue.moth,colour:f%3?16765498:7012330,seed:f/18,extra:c}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return o.use({kind:Ue.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...o.build(),spills:r}}const _o=12,$i=18,ce={w:2304,h:2048,tall:768,wide:192,ticker:1920},Qs=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],Zs=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function Xi({m:e,random:o,between:r,pick:n,lights:w,vents:a,hung:f}){function c(s,d,k,l,g,M=Math.floor(o()*_o)){const y=l*.25,m=o(),U=Zs[M%12],T=M/_o,A=[T,ce.tall/ce.h,T+1/_o,0],N=3.1;g==="z"&&f.push({x:s,y:d,z:k,h:l,seed:m,which:M}),e.use({colour:t0}).box([s,d,k],g==="z"?[y+.16,l+.16,.3]:[.3,l+.16,y+.16]),e.use({kind:R.sign,glow:N,seed:m}),g==="z"?e.quad([s-y/2,d-l/2,k+.17],[s+y/2,d-l/2,k+.17],[s+y/2,d+l/2,k+.17],[s-y/2,d+l/2,k+.17],A):e.quad([s-.17,d-l/2,k-y/2],[s-.17,d-l/2,k+y/2],[s-.17,d+l/2,k+y/2],[s-.17,d+l/2,k-y/2],A),w.push({x:g==="z"?s:s-2,z:g==="z"?k+2:k,r:l*1.05+1.5,colour:U,power:.36,high:!0,seed:m},{x:g==="z"?s:s-3,z:g==="z"?k+3:k,r:9,colour:U,power:.28*Math.max(.15,1-d/26),seed:m})}let t=[];const p=()=>{if(!t.length){t=Qs.map((s,d)=>d);for(let s=t.length-1;s>0;s--){const d=Math.floor(o()*(s+1));[t[s],t[d]]=[t[d],t[s]]}}return t.pop()};function u(s,d,k){const l=p(),g=Qs[l],M=o(),y=4.5,m=l>13,U=(z,S,h)=>d==="z"?[z,S,h]:[h,S,z];e.use({kind:R.shop,colour:g.light||3158840,seed:l+M*.98,glow:1,extra:y}).quad(s(0,0,.1),s(y,0,.1),s(y,3.45,.1),s(0,3.45,.1),[0,0,y,3.45]),e.use({colour:n([3813418,2830390,4861738,3095094]),seed:M}).box(s(-.12,1.9,.2),U(.26,3.8,.4)).box(s(y/2,3.52,.3),U(y+.2,.16,.6));const T=Math.floor(l/3),A=l%3/3,N=(ce.tall+T*ce.wide)/ce.h,V=.22;if(e.use({kind:R.sign,glow:m?.12:2.5,seed:m?.5:M}).quad(s(.05,3.62,.34),s(y-.05,3.62,.34),s(y-.05,4.75,.34-V),s(.05,4.75,.34-V),[A,N+ce.wide/ce.h,A+1/3,N]),g.power){const[z,,S]=s(y/2,0,1.7);w.push({x:z,z:S,r:6.2,colour:g.light,power:g.power,seed:m?.5:M})}const C=(z,S,h,b)=>{for(let q=0;q<=z;q++)e.use({kind:R.lamp,colour:S[q%S.length],glow:5,extra:5,seed:q/6%1}).box(s(y*q/z,h,b),[.15,.15,.15])};if(l===0){for(let b=0;b<5;b++)e.use({kind:R.cloth,colour:9382430,sway:1,seed:o()}).quad(s(.5+b*.72,2.3,.55),s(1.16+b*.72,2.3,.55),s(1.16+b*.72,3.3,.5),s(.5+b*.72,3.3,.5));const[z,S,h]=s(y-.5,5.2,.7);a.push({x:z,y:S,z:h,size:1.7,rise:9,warm:1,market:!1}),e.use({colour:bo}).box([z,4.4,h],[.4,1.9,.4])}else if(l===1)C(14,[16765503,16727406,3528447],3.5,.65),C(14,[16727406,3528447,16765503],4.85,.3);else if(l===2)for(let z=0;z<3;z++)e.use({colour:16759088,kind:R.lamp,glow:1.6}).turned(s(.5+z%2*.5+(z===2?-.25:0),z===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(l===3||l===4){const z=l===3?16722474:2817930,S=s(y-.4,5.9,1);for(const h of[[1.7,.55],[.55,1.7]])e.use({kind:R.lamp,colour:z,glow:3.4,extra:l===3?6:0,seed:M}).box(S,d==="z"?[h[0],h[1],.3]:[.3,h[1],h[0]]);w.push({x:S[0],z:S[2],r:4.5,colour:z,power:.5,seed:M})}else if(l===6)for(let z=0;z<11;z++){const S=.4+z%4*.9+r(-.1,.1),h=Math.floor(z/4)*.72,b=s(S+(h?.3:0),h+.36,1.1+r(-.1,.15));e.use({colour:n([3878696,5592666,2500395]),seed:o()}).box(b,[.8,.68,.7],k);const q=(P,F)=>s(S+(h?.3:0)+P,h+.36+F,1.62);e.use({kind:R.shop,colour:8038655,seed:16+o()*.98,glow:1,extra:.6}).quad(q(-.3,-.22),q(.3,-.22),q(.3,.24),q(-.3,.24),[0,0,.6,.46])}else if(l===7){const z=s(y/2,6.6,1.2),S=1.25;for(let h=0;h<26;h++){const b=h/26*Math.PI*2,q=16*Math.sin(b)**3/16,P=(13*Math.cos(b)-5*Math.cos(2*b)-2*Math.cos(3*b)-Math.cos(4*b))/16;e.use({kind:R.lamp,colour:16726662,glow:5.5,extra:5,seed:h/13%1}).box(d==="z"?[z[0]+q*S,z[1]+P*S,z[2]]:[z[0],z[1]+P*S,z[2]+q*S],[.2,.2,.2])}w.push({x:z[0],z:z[2],r:6,colour:16726662,power:.7,seed:M})}else if(l===8)for(let z=0;z<6;z++)e.use({colour:12109e3,seed:o()}).box(s(.6+z%3*.95,.22+Math.floor(z/3)*.4,1),U(.85,.38,.6),0).use({kind:R.goods,colour:9417924,seed:o()*.9,glow:.5}).box(s(.6+z%3*.95,.43+Math.floor(z/3)*.4,1),U(.7,.06,.46));else if(l===12){const z=s(.35,1.5,.65);e.use({kind:R.lamp,colour:16777215,glow:2,extra:7}).turned(z,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([z[0],z[1]+1.5,z[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(l===13)for(let z=0;z<3;z++)e.use({colour:4863268}).box(s(1+z*1.2,.5,1),U(1,1,.5)).use({kind:R.goods,colour:n([9058858,3824250,10127962]),seed:o()*.9,glow:.3}).box(s(1+z*1.2,1.03,1),U(.9,.1,.42))}function i(s,d,k,l){e.use({kind:R.poster,glow:1.9,seed:l,extra:1}).quad(s,d,[d[0],d[1]+k,d[2]],[s[0],s[1]+k,s[2]],[0,1,1,0]);const g=-(d[2]-s[2]),M=d[0]-s[0],y=Math.hypot(g,M)||1;e.use({colour:bo});for(let m=0;m<=4;m++){const U=m/4;e.wire([s[0]+(d[0]-s[0])*U,s[1]-.3,s[2]+(d[2]-s[2])*U],[s[0]+(d[0]-s[0])*U-M/y*0,s[1]-1.6,s[2]+(d[2]-s[2])*U],.07)}w.push({x:(s[0]+d[0])/2-g/y*-4,z:(s[2]+d[2])/2+M/y*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:c,shopFront:u,poster:i}}const Ki=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function Yi(e){const{m:o,random:r,between:n,pick:w,forget:a,lights:f,vents:c,blocks:t,guests:p}=e,{hanging:u,shopFront:i,poster:s}=Xi(e);function d(l,g,M,y,m,U){const T=g-l,A=y-M;o.use({kind:R.roof,colour:w([4934997,5722959,4147022,5917253]),seed:r()}).quad([l,m,y],[g,m,y],[g,m,M],[l,m,M],[0,0,T,A]),o.use({colour:6973290,seed:.3});for(const z of[M+.15,y-.15])o.box([(l+g)/2,m+.45,z],[T,.9,.3]);for(const z of[l+.15,g-.15])o.box([z,m+.45,(M+y)/2],[.3,.9,A-.6]);if(U)return;const N=l+T*n(.2,.8),V=M+2.6;o.use({colour:7828076,seed:.5}).box([N,m+1.4,V],[3.2,2.8,3.2]).use({colour:2830390}).box([N,m+1.1,V+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:R.lamp}).box([N,m+2.45,V+1.7],[.5,.16,.16]),f.push({x:N,z:V+2.6,r:3.6,colour:16761466,power:.5,high:!0});const C=Math.max(1,Math.floor(A/8));for(let z=0;z<C;z++){const S=M+A*(z+.62)/C,h=Math.floor(n(2,Math.min(7,T/2)));for(let b=0;b<h;b++){const q=l+1.6+b*1.75;if(q>g-1.4)break;o.use({colour:10132638,seed:r()}).box([q,m+.65,S],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:r()}).turned([q,m+1.21,S],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([l+T*.5,m+.22,S+1.1],[T*.8,.16,.16]).box([l+T*.5,m+.22,S+1.4],[T*.8,.1,.1])}if(r()<.55){const z=g-2.6,S=y-2.8;o.use({colour:10259316,seed:r()}).turned([z,m+1.5,S],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:bo});for(const[h,b]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([z+h*.85,m+.75,S+b*.85],[.12,1.5,.12])}if(r()<.6){const z=l+T*.3,S=M+A*.3,h=n(4,9);o.use({colour:bo}).wire([z,m,S],[z,m+h,S],.06),o.box([z,m+h/2,S],[.12,h,.12]).use({colour:16722464,kind:R.lamp,glow:5,seed:.77,extra:2}).box([z,m+h,S],[.28,.28,.28])}if(r()<.5){const z=M+A*.5,S=l+1.5,h=Math.min(g-1.5,S+7);o.use({colour:bo}).box([S,m+1.1,z],[.08,2.2,.08]).box([h,m+1.1,z],[.08,2.2,.08]).wire([S,m+2.1,z],[h,m+2.1,z],.025);for(let b=S+.5;b<h-.6;b+=.95)o.use({colour:w([14210248,9348792,12085852,13218410,5991306]),kind:R.cloth,sway:1,extra:3}).quad([b,m+1.05,z],[b+.7,m+1.05,z],[b+.7,m+2.1,z],[b,m+2.1,z]).quad([b+.7,m+1.05,z-.02],[b,m+1.05,z-.02],[b,m+2.1,z-.02],[b+.7,m+2.1,z-.02])}r()<.5&&c.push({x:l+T*.7,y:m+1.4,z:M+A*.4,size:1.6,rise:5,warm:.1,market:!1})}function k(l,g,M,y,m,U=Math.floor(r()*4),T=!0,A=0,N=!1){const V=r(),C=w(Ki);t.push({x0:l,x1:g,z0:M,z1:y,h:m});const z=(S,h)=>{const b=Math.hypot(h[0]-S[0],h[2]-S[2]);o.use({kind:R.facade,colour:C,seed:U+V*.98,glow:T?1:0,extra:b}).quad([S[0],0,S[2]],[h[0],0,h[2]],[h[0],m,h[2]],[S[0],m,S[2]],[0,0,b,m])};if(z([l+A,0,y],[g,0,y]),z([l,0,M],[l,0,y-A]),A&&z([l,0,y-A],[l+A,0,y]),z([g,0,y],[g,0,M]),z([g,0,M],[l,0,M]),A?o.use({kind:R.roof,colour:4934997,seed:.4}).quad([l+A,m,y],[g,m,y],[g,m,M],[l+A,m,M],[0,0,9,9]).quad([l,m,y-A],[l+A,m,y],[l+A,m,M],[l,m,M],[0,0,9,9]):d(l,g,M,y,m,N),U===0)for(let S=7.2;S<m-2;S+=3.2)for(const[h,b,q,P]of[[l+1,y,g-1,y],[l,M+1,l,y-1]]){const F=b===P,I=F?q-h:P-b,J=(h+q)/2,Q=(b+P)/2;o.use({colour:C,seed:V}).box(F?[J,S-.1,Q+.6]:[J-.6,S-.1,Q],F?[I,.2,1.2]:[1.2,.2,I]),o.use({colour:9277588,seed:V}).box(F?[J,S+.5,Q+1.17]:[J-1.17,S+.5,Q],F?[I,1,.07]:[.07,1,I]);for(let K=1.5;K<I-1;K+=n(2.4,6)){const D=F?[h+K,S+.4,Q+.7]:[J-.7,S+.4,b+K];r()<.5?o.use({colour:11053220}).box(D,[.8,.75,.8]):o.use({colour:w([13156528,9348792,12085852,5991306,13214282]),kind:R.cloth,sway:1,extra:3}).box([D[0],S+1.25,D[2]],F?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let S=4.4;S<m;S+=U===2?3.2:6.4)o.use({colour:C,seed:V}).box([(l+A+g)/2,S,y+.12],[g-l-A,.3,.3]).box([l-.12,S,(M+y-A)/2],[.3,.3,y-M-A]);if(T){if(m>14&&(y<0&&y>-30&&(u(l+A+1.3,n(9,m-7),y+1,n(6,9),"z"),g-l>12&&u(g-1.4,n(9,m-6),y+1,n(5,8),"z")),l>0))for(let S=M+2;S<y-A-1;S+=n(5,9))u(l-1.1,n(7.5,Math.min(m-5,22)),S,n(4,8),"x");if(y<0&&y>-30)for(let S=l+A+.2;S<g-4.4;S+=4.8)i((h,b,q)=>[S+h,b,y+q],"z",0);if(l>0&&l<20&&y>-30)for(let S=M+.3;S<y-A-4.4;S+=4.8)i((h,b,q)=>[l-q,b,S+h],"x",-Math.PI/2);if(m>12)for(let S=0;S<5;S++){const h=n(5.2,8.5),b=y+.22;o.use({colour:789777});let q=[l+A,h,b];for(let P=l+A+3;P<g;P+=3){const F=[P,h+n(-.35,.35),b];o.wire(q,F,.035),q=F}}o.use({colour:4014406,seed:V}).box([g-.5,m/2,y+.18],[.22,m,.22]).box([l-.18,m/2,y-A-.6],[.22,m,.22])}}k(Oe,34,-34,-Te,31,1,!0,8);{const g=[Oe-.3,8,-Te-8.1],M=[Oe+7.8,8,-Te+.4];s(g,M,5.1,0),s([g[0],8+6.4,g[2]],[M[0],8+6.4,M[2]],5.1,3),s([g[0],8+12.8,g[2]],[M[0],8+12.8,M[2]],5.1,5)}k(35,50,-33,-Te,22,0),k(51,66,-35,-Te,28,2),k(67,90,-34,-Te,19,3),k(Oe,33,-68,-48,26,3),k(34,56,-70,-48,38,1,!1),k(57,84,-70,-48,30,2,!1),k(Oe,36,-94,-69,40,2),k(37,66,-100,-72,48,1,!1),k(Oe,40,-150,-96,52,1,!1),a(()=>k(-32,-Oe,-33,-Te,24,3)),k(-47,-33,-33,-Te,32,0),k(-66,-48,-34,-Te,21,2),k(-34,-Oe,-66,-48,34,1),k(-60,-35,-68,-48,26,0,!1),k(-38,-Oe,-94,-68,30,3),k(-70,-39,-98,-70,44,2,!1),k(-44,-Oe,-150,-97,46,1,!1),k(-31,-Oe,Te,27,11,3,!1,0,!0),k(-46,-32,Te,29,14.5,0,!1),k(-32,-Oe,28,46,9,2,!1),k(-70,-47,Te,40,12,3,!1),k(Oe,32,Te,26,8.5,3,!0,0,!0),k(33,47,Te,28,13,0),k(48,70,Te,30,10,2),k(Oe,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const U of[-29.5,-18.5])for(const T of[19,26])o.use({colour:3812386}).box([U,11+1.6,T],[.14,3.2,.14]);for(let U=0;U<=4;U++){const T=19+7*U/4;for(let A=0;A<=12;A++){const N=A/12,V=.55*Math.sin(N*Math.PI);o.use({colour:16758629,glow:5,kind:R.lamp,seed:r(),sway:.4}).turned([-29.5+(-18.5- -29.5)*N,11+3.05-V,T],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:t0}).wire([-29.5,11+3.2,T],[(-29.5+-18.5)/2,11+2.68,T],.015).wire([(-29.5+-18.5)/2,11+2.68,T],[-18.5,11+3.2,T],.015)}for(let U=0;U<6;U++){const T=-27.9+U%3*3.9,A=19+1.8+Math.floor(U/3)*3.4;o.use({colour:9067064}).turned([T,11+.8,A],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([T,11+.5,A],[.1,.7,.1]);for(const N of[-1,1])o.use({colour:3025452}).box([T+N*.85,11+.45,A],[.42,.5,.42]);for(const N of[-1,1])r()<.8&&p.push({x:T+N*.8,y:11+.2,z:A+n(-.3,.3),turn:N>0?Math.PI:0,seed:Math.floor(r()*900)});o.use({colour:16765066,glow:4,kind:R.lamp}).box([T,11+.95,A],[.1,.14,.1])}f.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function ji({m:e,random:o,between:r,pick:n,lights:w}){{for(const[t,p]of[[-130,-2.8],[-2.79,6.39],[6.4,16.19],[16.2,130]]){const u=(t+p)/2,i=p-t;e.use({colour:7171955,seed:.6}).box([u,10.4-.6,-41],[i,1.3,9]).use({colour:8619658}).box([u,10.4+.55,-41+4.4],[i,1,.22]).box([u,10.4+.55,-41-4.4],[i,1,.22]),e.use({colour:10264485,kind:R.gloss});for(const s of[-2.9,-1.5,1.5,2.9])e.box([u,10.4+.12,-41+s],[i,.12,.1])}for(let t=-96;t<=96;t+=16)e.use({colour:7171955,seed:.6}).box([t,4.57,-41],[1.7,9.14,2.4]),e.use({colour:bo}).box([t+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([t+8,10.4+5,-41],[.14,.14,8.6]);for(let t=-14;t<=14;t+=7)e.use({colour:16769712,glow:4,kind:R.lamp}).box([t,10.4-1.32,-41+3.6],[1.6,.1,.2]),w.push({x:t,z:-39,r:7,colour:16765338,power:.6})}const a=(f,c,t,p,u=!0)=>{const i=o();e.use({colour:3948614}).box([f,3.6,c],[.16,7.2,.16]).box([f+t*.9,7.15,c+p*.9],[Math.abs(t)*1.9+.1,.1,Math.abs(p)*1.9+.1]),e.use({colour:u?16767400:13624575,glow:6,kind:R.lamp,extra:8,seed:i}).box([f+t*1.6,7.05,c+p*1.6],[Math.abs(t)*.7+.28,.09,Math.abs(p)*.7+.28]),w.push({x:f+t*2,z:c+p*2,r:11,colour:u?16763276:11850495,power:.62,seed:i,pole:!0})};for(const f of[-84,-66,-50,-30,-18,18,30,42])for(const c of[-1,1])a(c*(Fo+.5),f,-c,0);for(const f of[-60,-44,-28,28,44,60])for(const c of[-1,1])a(f,c*(ht+.4),0,-c,!1);for(const[f,c]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const t=f*(Fo+.7),p=c*(ht+.7);e.use({colour:3159098}).box([t,3,p],[.18,6,.18]).box([t-f*1.8,5.9,p],[3.6,.12,.12]).box([t,5.4,p-c*1.2],[.12,.12,2.4]),e.use({colour:1316378}).box([t-f*3,5.9,p],[1.35,.46,.3]).box([t,5.4,p-c*2.1],[.3,.46,1.35]).box([t,2.9,p],[.4,.8,.4]),w.push({x:f*5.5,z:c*4.6,r:13,colour:16767144,power:.62});for(let u=0;u<3;u++)e.use({kind:R.lamp,colour:[2490288,16758058,16723748][u],glow:7,extra:10+u}).box([t-f*3+(u-1)*.42,6,p],[.34,.36,.36]),e.use({kind:R.lamp,colour:[2490288,16758058,16723748][u],glow:7,extra:13+u}).box([t,5.5,p-c*2.1+(u-1)*.42],[.36,.36,.34]);for(let u=0;u<2;u++)e.use({kind:R.lamp,colour:[2490288,16723748][u],glow:7,extra:16+u}).box([t,2.7+u*.36,p],[.44,.3,.44])}e.use({colour:789777});for(const f of[18,-18])for(let c=0;c<3;c++){let t=[f,8.4+c*.5,46];for(const p of[30,14,-14,-30]){const u=[f,8.4+c*.5,p],i=[f,7.8+c*.5,(t[2]+p)/2];e.wire(t,i,.03).wire(i,u,.03),t=u}}for(const f of[-90,-78,-60,-26,24,36])for(const c of[-1,1]){const t=c*(Fo+1.3),p=r(4.2,5.6);e.use({colour:3877922}).box([t,p*.35,f],[.24,p*.7,.24]).use({colour:2762274}).box([t,.06,f],[1.5,.1,1.5]);for(let u=0;u<9;u++){const i=u*2.4,s=r(.2,1.1),d=r(.75,1.25);e.use({kind:R.leaf,colour:n([5008188,6060606,4020794]),seed:o(),sway:.7}).turned([t+Math.cos(i)*s,p*.6+r(0,1.6),f+Math.sin(i)*s],[[.05,-d],[d*.8,-d*.55],[d,0],[d*.75,d*.55],[.03,d*.95]],7)}}}function Ji({m:e,random:o,between:r,pick:n,lights:w,vents:a,lurkers:f}){for(const[t,p,u]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let i=0;i<2;i++){const s=t+(u?0:i*1.15),d=p+(u?i*1.15:0);e.use({colour:i?13225684:11545130}).box([s,.95,d],[1.05,1.9,.8]).use({colour:i?12576511:16773336,glow:3,kind:R.goods,seed:40+i}).quad([s-.45,.7,d+.42],[s+.45,.7,d+.42],[s+.45,1.75,d+.42],[s-.45,1.75,d+.42],[0,0,2.4,1.6]),w.push({x:s,z:d+1.3,r:3.6,colour:14085375,power:.7})}for(let t=0;t<14;t++){const p=(t%2?1:-1)*(Fo+.9),u=t<7?-36+t*.75:20+t*.75;e.use({colour:n([10104880,3359311,11580600])}).box([p,.55,u],[1.5,.06,.06]).use({colour:1118742});for(const i of[-.55,.55])e.box([p+i,.33,u],[.62,.62,.05])}for(const[t,p]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])a.push({x:t,y:.1,z:p,size:2,rise:8,warm:0,market:!1});const c=(t,p)=>{for(let u=0;u<7;u++){const i=r(.28,.55);e.use({colour:n([1052948,1381916,1845794,2302762]),kind:u%3?R.gloss:R.plain,extra:24,seed:o()}).turned([t+r(-.9,.9),0,p+r(-.5,.5)],[[i*.8,0],[i,i*.4],[i*.8,i],[i*.2,i*1.3],[.08,i*1.6]],7)}for(let u=0;u<3;u++)e.use({colour:n([8018741,7033142]),extra:24,seed:o()}).box([t+r(-1.2,1.2),.2,p+r(-.7,.7)],[r(.5,.9),.4,r(.4,.7)],o()*3)};for(const[t,p]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])c(t,p);for(const[t,p]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){e.use({colour:4860956,extra:24,seed:.1}).turned([t,0,p],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),e.use({kind:R.lamp,colour:16742944,glow:9,extra:9,seed:o()}).turned([t,.8,p],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),w.push({x:t,z:p,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),a.push({x:t,y:1.6,z:p,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let u=0;u<4;u++){const i=u*1.7+o(),s=r(1,1.4);f.push({x:t+Math.cos(i)*s,y:0,z:p+Math.sin(i)*s,turn:Math.PI-i+Math.PI*2,seed:Math.floor(o()*900)})}}for(let t=0;t<26;t++){const p=t%2,u=p?r(19,68):r(-60,-19),i={x:u,y:0,z:-12.35,turn:-Math.PI/2+r(-.7,.7),seed:Math.floor(o()*900)};(u>0||u<Qo.x0-1)&&f.push(i)}for(const[t,p]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])a.push({x:t,y:.2,z:p,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:t,y:p,z:u}=No;for(const[i,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.use({colour:2829876}).box([t+i*2,p-.9,u+s*2],[.3,1.8,.3]).wire([t+i*2,p-1.8,u+s*2],[t-i*2,p,u+s*2],.05);e.use({colour:1921352,kind:R.gloss,extra:3}).turned([t,p,u],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([t,p+2,u],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),e.use({kind:R.ticker,colour:16753962,glow:5}).turned([t,p+.4,u],[[3.62,0],[3.62,1.6]],48),e.use({kind:R.lamp,colour:16760944,glow:3,extra:0}).turned([t,p+2.5,u],[[1.9,0],[1.9,.08],[1.6,.1]],30),w.push({x:t-3,z:u+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function Qi({m:e,random:o,between:r,pick:n,forget:w,lights:a,vents:f,counters:c}){function t(i,s,d,k,l){const g={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[k],M=Math.cos(g),y=Math.sin(g),m=(V,C,z)=>[i+V*M+z*y,C,s-V*y+z*M],U=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][l%7],T=d/2;e.use({colour:5914412,seed:.2}).box(m(0,.5,.55),[d*.94,1,.7],g).use({colour:3352095}).box(m(0,.9,-.95),[d*.94,1.8,.16],g);for(const V of[-T,T])for(const C of[-1,1])e.use({colour:2893346}).box(m(V*.97,1.3,C),[.09,2.6,.09],g);e.use({kind:R.goods,colour:n([14251819,13187374,14201404,9416255,14727562]),seed:l+o()*.9,glow:.7}).quad(m(-T*.92,1.03,.88),m(T*.92,1.03,.88),m(T*.92,1.03,.22),m(-T*.92,1.03,.22),[0,0,d,.66]),e.use({kind:R.cloth,colour:U,seed:o(),sway:.35,extra:1}).quad(m(-T*1.06,2.35,1.5),m(T*1.06,2.35,1.5),m(T*1.06,3.02,0),m(-T*1.06,3.02,0),[0,0,d,1]).quad(m(T*1.06,2.5,-1.25),m(-T*1.06,2.5,-1.25),m(-T*1.06,3.02,0),m(T*1.06,3.02,0),[0,0,d,1]),e.use({kind:R.cloth,colour:U,seed:o(),sway:1,extra:1}).quad(m(-T*1.06,1.98,1.52),m(T*1.06,1.98,1.52),m(T*1.06,2.36,1.5),m(-T*1.06,2.36,1.5),[0,0,d,.3]),e.use({colour:16764810,glow:6,kind:R.lamp,extra:3,seed:o()}).box(m(0,2.2,.75),[d*.7,.07,.09],g);for(const V of[-T,T])e.use({colour:l%3?16730662:16756816,glow:3.6,kind:R.lamp,extra:3,seed:o(),sway:1}).turned(m(V*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[A,,N]=m(0,0,1.3);if(a.push({x:A,z:N,r:5.2,colour:l%3?16751178:16757860,power:1.5,market:!0,seed:o()}),l%2===0){const[V,,C]=m(r(-T*.5,T*.5),0,.4);f.push({x:V,y:1.6,z:C,size:1.5,rise:8,warm:1,market:!0}),e.use({colour:16734748,glow:3.4,kind:R.lamp,extra:4,seed:o()}).box([V,1.06,C],[.7,.06,.4],g)}for(let V=0;V<3;V++)if(o()<.6){const C=m(-T*.7+V*T*.7,.24,1.75);e.use({colour:n([11549230,3108782,13676608])}).turned([C[0],0,C[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const V=m(T+.55,.3,-.5);e.use({colour:n([8018741,4156298])}).box(V,[.7,.6,.5],g+r(-.3,.3)).use({colour:n([13187374,9416255,14251819]),kind:R.goods,seed:o()}).box([V[0],.62,V[2]],[.58,.08,.4],g)}for(const V of[-.3,.3]){const[C,,z]=m(V*d,0,2.2);c.push([C,z,g+Math.PI/2+Math.PI])}}const p=i=>i();let u=0;for(let i=-20;i>-37;i-=5)i<-28&&t(15.2,i,3.9,"left",u),t(-15.2,i,3.9,"right",u++);for(let i=17;i<42;i+=5)u++,i%3===1&&t(13.6,i,3.9,"left",u),t(-15.2,i,3.9,"right",u++);for(let i=22;i<62;i+=5.2)u++,u%3===0&&t(i,-9.9,4.1,"near",u),t(i+1.4,11.6,4.1,"far",u++);for(let i=-22;i>-62;i-=5.2)u++,u%3===0&&(i>Qo.x0-2.5?w:p)(()=>t(i,-9.9,4.1,"near",u)),t(i-1,11.6,4.1,"far",u++);for(let i=-58;i<=58;i+=7.4)if(Math.abs(i)>17){e.use({colour:t0});const s=+(i>Qo.x0&&i<Qo.x1);for(let d=s;d<8;d++){const k=M=>6.6-1.5*Math.sin(M*Math.PI),l=d/8,g=(d+1)/8;e.wire([i,k(l),-12.5+25*l],[i,k(g),-12.5+25*g],.02)}for(let d=1;d<12;d++){const k=d/12,l=-12.5+25*k;(d<=s?w:p)(()=>e.use({colour:(d+Math.round(i))%3?16732456:16759648,glow:3.4,kind:R.lamp,extra:3,seed:o(),sway:1}).turned([i,6-1.5*Math.sin(k*Math.PI),l],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}a.push({x:i,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:i,z:5,r:9,colour:16744512,power:.5,market:!0})}}const $e={x:-47,z:-13,cell:3.2,ground:4.4,left:.32,wide:2.56,foot:.19,tall:2.18},Rs=[[3,6],[2,7],[1,5],[2,8],[3,8]],Zi=[16726570,16761146,3858282,3837183,16734896];function e1({m:e,lights:o}){const r=([p,u])=>({x:$e.x+$e.cell*p+$e.left,y:$e.ground+$e.cell*u+$e.foot});Rs.forEach((p,u)=>{const{x:i,y:s}=r(p),d=$e.z+.05,{wide:k,tall:l}=$e;e.use({kind:R.home,seed:u,extra:k}).quad([i,s,d],[i+k,s,d],[i+k,s+l,d],[i,s+l,d],[0,0,k,l]),e.use({colour:3814188}).box([i+k/2,s-.06,d+.1],[k+.2,.1,.3])});const{x:n,y:w}=r(Rs[3]),a=r(Rs[4]).x+$e.wide,f=w+$e.tall+.12,c=$e.z+.16,t=34;for(let p=0;p<=t;p++)e.use({kind:R.home,colour:Zi[p%5],glow:4,seed:6,extra:p/6%1}).box([n+(a-n)*p/t,f-.16*Math.abs(Math.sin(p/t*Math.PI*4)),c],[.11,.13,.11]);o1(e),o.push({x:(Yo.x0+Yo.x1)/2,z:(Yo.z0+Yo.z1)/2,r:7,colour:15771903,power:.55,high:!0,garden:!0})}function o1(e){const{x0:o,x1:r,z0:n,z1:w,roof:a,beds:f}=Yo,c=a+1.7,t=a+2.7,p=(n+w)/2,u={kind:R.home,seed:5},i={colour:14212312},s=(d,k,l)=>e.use(u).quad(d,k,[k[0],l,k[2]],[d[0],l,d[2]]);s([o,a,w],[r,a,w],c),s([r,a,n],[o,a,n],c),s([o,a,n],[o,a,w],c),s([r,a,w],[r,a,n],c),e.quad([o,c,w],[r,c,w],[r,t,p],[o,t,p]).quad([r,c,n],[o,c,n],[o,t,p],[r,t,p]),e.quad([o,c,n],[o,c,w],[o,t,p],[o,t,p]).quad([r,c,w],[r,c,n],[r,t,p],[r,t,p]),e.use(i).box([(o+r)/2,t,p],[r-o+.2,.1,.12]);for(const d of[n,w])e.box([(o+r)/2,c,d],[r-o+.1,.09,.09]).box([(o+r)/2,a+.16,d],[r-o+.1,.32,.1]);for(let d=0;d<=5;d++){const k=o+(r-o)*d/5;for(const l of[n,w])e.box([k,a+.85,l],[.07,1.7,.07]).wire([k,c+.03,l],[k,t+.03,p],.035)}for(const d of[o,r])e.wire([d,a+.02,p],[d,t,p],.035);f.forEach(([d,k],l)=>{e.use({colour:7033142}).box([d,a+.28,k],[2.3,.56,1.2]).use({colour:2102799}).box([d,a+.55,k],[2.1,.06,1]);for(let g=0;g<8;g++)e.use({kind:R.leaf,colour:[6064702,8034888,4156998,9067114][(l+(g>>2))%4],seed:(l*8+g)*.083%1,sway:.15}).turned([d-.84+g%4*.56,a+.58,k+(g<4?-.24:.24)],[[.16,0],[.25,.16],[.17,.34+.07*(g*3%4)],[.02,.46+.07*(g*3%4)]],7)}),e.use({colour:3824250}).turned([o-.7,a,w-.5],[[.4,0],[.42,1],[.36,1]],12)}const t1=7628634,Wo=9865329,Ht=9070132,ta=16760424,sa=16751164,Ns=16732030,aa=27;function s1({m:e,lights:o,vents:r,blocks:n}){const{x0:w,x1:a,z0:f,z1:c,door:t}=Qo,p=8,u=c-5.5,i=(h=t1,b=.4)=>e.use({colour:h,seed:b}),s=(h,b,q=1.5,P=ta)=>e.use({kind:R.lamp,colour:P,glow:q}).box(h,b);n.push({x0:w,x1:a,z0:f,z1:u,h:14.5},{x0:w,x1:a,z0:u,z1:c,h:15.5},{x0:t-4.7,x1:t+4.7,z0:u,z1:c,h:18.5},{x0:w+2,x1:a-2,z0:f,z1:f+5,h:19.5});const d=(h,b,q,P,F,I,J=sa)=>{e.use({colour:1511951,seed:.1}).box([h,(b+q)/2,F],[P+.08,q-b,.1]);for(let Q=b+I/2,K=0;Q<q;Q+=I,K++){const D=se(Math.round(h*100),K);e.use({kind:R.lamp,colour:J,glow:D<.14?.05:.22+.42*D*(1.25-.5*(Q-b)/(q-b))}).box([h,Q,F+.05],[P,I-.13,.06])}},k=[[p,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[h,b,q]of k){const P=5.5+q,F=c+q-P/2;i().box([t,b/2,F],[h*2,b,P]),i(Wo,.7).box([t,b+.2,F+.1],[h*2+.5,.4,P+.3]).box([t,b-1,F+.08],[h*2+.16,.22,P+.1]),e.use({colour:4867648,kind:R.roof,seed:.3}).quad([t-h+.4,b+.42,c+q-.3],[t+h-.4,b+.42,c+q-.3],[t+h-.4,b+.42,u+.4],[t-h+.4,b+.42,u+.4],[0,0,h*2,5]),s([t,b+.06,c+q+.3],[h*2+.5,.09,.08])}for(const h of[-1,1]){for(let b=0;b<4;b++){const q=t+h*(4.95+b*1);i(Wo,.6).box([q,10.6,c+.28],[.26,10.4,.56]).box([q,15.95,c+.28],[.34,.5,.66]),b!==3&&d(q+h*.5,7.2,14.4,.5,c+.03,1.2)}for(const b of[2.75,4.45])i(Wo,.6).box([t+h*b,12.6,c+.75],[.3,13,.6]).box([t+h*b,19.3,c+.75],[.4,.6,.7]);d(t+h*3.6,7.4,16.8,.9,c+.48,1.34),o.push({x:t+h*6.2,z:c+1.6,r:7,colour:16754002,power:.8,high:!0}),e.use({colour:Ht,kind:R.gloss}).box([t+h*7.1,2,c+.1],[1.5,2.5,.2]),e.use({kind:R.lamp,colour:Ns,glow:.5}).box([t+h*7.1,2,c+.2],[1.2,2.2,.06])}for(let h=-2;h<=2;h++)d(t+h*.74,7.6,18.2-Math.abs(h)*1.1,.58,c+.93,.9+Math.abs(h)*.22,h?Math.abs(h)>1?12868138:sa:Ns),i(Wo,.6).box([t+h*.74+.37,12.6-Math.abs(h)*.4,c+1],[.1,10.6,.2]);for(let h=-4;h<=4;h++){const b=h*.3,q=2.3-Math.abs(h)*.16,P=(F,I)=>[t+Math.sin(b)*F+Math.cos(b)*I,21.4+Math.cos(b)*F,c+.7];e.use({kind:R.lamp,colour:ta,glow:2.8}).quad(P(.5,-.07),P(.5,.07),P(q,.11),P(q,-.11)).quad(P(.5,.07),P(.5,-.07),P(q,-.11),P(q,.11))}o.push({x:t,z:c+2.4,r:8,colour:16747104,power:.6,high:!0});const l=6.4,g=c+3.2,M=4.2,y=5.7,m=h=>h/3,U=(ce.tall+5*ce.wide)/ce.h,T=ce.wide/ce.h;e.use({colour:3807774,seed:.2}).box([t,(M+y)/2,c+1.6],[l*2,y-M,3.2]).use({colour:Ht,kind:R.gloss}).box([t,y+.06,c+1.62],[l*2+.3,.14,3.4]).box([t,M-.04,c+1.62],[l*2+.3,.1,3.4]),e.use({kind:R.sign,glow:.8,seed:.5}).quad([t-5.9,M+.28,g+.03],[t+5.9,M+.28,g+.03],[t+5.9,y-.24,g+.03],[t-5.9,y-.24,g+.03],[m(2),U+T*.54,1,U+T*.06]);for(let h=0;h<=32;h++)for(const b of[M+.1,y-.06])e.use({kind:R.lamp,colour:16768922,glow:5,extra:5,seed:h/4%1}).box([t-l+h*l/16,b,g+.1],[.16,.16,.14]);for(const h of[-1,1])for(let b=0;b<8;b++)e.use({kind:R.lamp,colour:16768922,glow:5,extra:5,seed:b/4%1}).box([t+h*(l+.06),y-.06,g-b*.42],[.14,.16,.16]);e.use({kind:R.sign,glow:2.5,seed:.5}).quad([t-5.6,y+.25,g-.35],[t+5.6,y+.25,g-.35],[t+5.6,y+2.7,g-1.35],[t-5.6,y+2.7,g-1.35],[m(1),U+T,m(2),U]),e.use({colour:bo});for(const h of[-4.5,-1.5,1.5,4.5])e.wire([t+h,y+.1,g-1.7],[t+h,y+2.2,g-1.25],.05);for(let h=-3;h<=3;h++)e.use({kind:R.lamp,colour:16761468,glow:1.7}).box([t+h*1.5,1.5,c+.04],[1.24,2.9,.1]),e.use({colour:Ht,kind:R.gloss}).box([t+h*1.5+.75,1.6,c+.12],[.18,3.2,.24]);for(const h of[-1,1])e.use({colour:Wo,seed:.5}).turned([t+h*5.6,0,g-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),o.push({x:t+h*3.4,z:g-.6,r:6.5,colour:16761468,power:1});o.push({x:t,z:-7.6,r:8,colour:16758904,power:.9}),e.use({colour:5376018,seed:.35}).box([t,.05,(c+ft.kerb)/2],[ft.half*2,.08,ft.kerb-c]).box([t-3.35,.045,ft.kerb-.7],[3.4,.08,1.4]);const A=h=>h.forEach(([b,q],P)=>{e.use({colour:14263361,kind:R.gloss,extra:aa}).turned([b,0,q],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const F=h[P+1];if(!F)return;const I=[(b+F[0])/2,.62,(q+F[1])/2];e.use({colour:11735594,extra:aa}).wire([b,.9,q],I,.035).wire(I,[F[0],.9,F[1]],.035)});A([[t+2,-12.3],[t+2,-10.8],[t+2,-9.3],[t+2,-7.6]]),A([[t-2,-12.3],[t-2,-10.8],[t-2,-9.1],[t-3.6,-9.1],[t-5.2,-9.1]]);const N=10,V=f+5,C=13.2,z=2.6,S=(h,b=0)=>{const q=(h/N-.5)*2;return[t+q*(p-.2),C+z*Math.cos(q*Math.PI/2)+b]};i(8746851).box([t,C/2,(V+u)/2],[p*2,C,u-V]);for(let h=0;h<N;h++){const[b,q]=S(h),[P,F]=S(h+1);e.use({colour:h%2?4157282:3629911,seed:.3+h*.05}).quad([b,q,u],[P,F,u],[P,F,V],[b,q,V]);for(let I=V+.2;I<u;I+=2.4){const[J,Q]=S(h,.07),[K,D]=S(h+1,.07);e.use({colour:Ht,kind:R.gloss}).quad([J,Q,I+.2],[K,D,I+.2],[K,D,I],[J,Q,I])}}i(7300442).box([t,9.75,f+2.5],[p*2-4,19.5,5]).use({colour:4934997,kind:R.roof,seed:.6}).quad([t-5.8,19.53,f+4.8],[t+5.8,19.53,f+4.8],[t+5.8,19.53,f+.2],[t-5.8,19.53,f+.2],[0,0,12,5]),i(Wo,.7).box([t,19.7,f+4.95],[p*2-3.8,.5,.3]);for(const h of[-3.6,0,3.6])e.use({colour:9211536,seed:.5}).box([t+h,20.1,f+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([t+h,20.66,f+2.4],[[.6,0],[.58,.03],[.01,.03]],12);r.push({x:t+3.6,y:20.8,z:f+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:h,y:b,z:q}=da;e.use({colour:2303276,kind:R.gloss,extra:3}).turned([h,b-.9,q],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),e.use({kind:R.lamp,colour:Ns,glow:4}).turned([h,b-.34,q],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([h,b+.52,q],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const h of[-1,1])for(const b of[-14.6,-16.8])e.use({colour:bo}).turned([t+h*7,15.9,b],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function a1(e){const o=Gi(e);Yi(o),ji(o),Qi(o),Ji(o),s1(o),e1(o);const{m:r,lurkers:n,lights:w,vents:a,blocks:f,counters:c,guests:t,hung:p}=o;return{...r.build(),lurkers:n,lights:w,vents:a,blocks:f,counters:c,guests:t,hung:p}}const r1=()=>gt().use({kind:R.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build(),Fs=14256668,_t=9409948,i1=855312,Hs=10122312,_s={kind:R.lamp,colour:16751144,glow:9,extra:2},Bs={kind:R.lamp,colour:15922943,glow:7},Is={kind:R.gloss,colour:724500,extra:2},oo=e=>({kind:R.gloss,colour:e,extra:3}),Ds=(e,o,r,n,w)=>{for(const a of[-1,1])e.use({kind:R.lamp,colour:16773590,glow:9,extra:20}).box([r,n,a*w],[.1,.18,.32]).use({kind:R.lamp,colour:16718866,glow:5,extra:21}).box([o,n,a*w],[.1,.16,.3])},Bt=(e,o,r,n=.42)=>{e.use({colour:i1});for(const w of o)for(const a of[-1,1])e.box([w,n,a*r],[n*1.8,n*1.9,.26])},ra=(e,o,r,n)=>{for(const w of[n*.55,n])for(const a of[-1,1])e.box([0,w,a*r/2],[o,.06,.06]).box([a*o/2,w,0],[.06,.06,r]);for(const w of[-1,1])for(const a of[-1,1])e.box([w*o/2,n/2,a*r/2],[.07,n,.07])},n1=(e,o,r,n)=>o.forEach(([w,a,f],c)=>e.use({kind:R.leaf,colour:n[c%n.length],seed:c*.137%1}).turned([w,a,f],[[.04,-r*.8],[r*.85,-r*.4],[r,0],[r*.7,r*.5],[.03,r*.8]],7)),l1={lorry(e){e.use({colour:2369324}).box([-.2,.62,0],[6.4,.3,1.9]).use(oo(Fs)).box([2.5,1.35,0],[1.5,1.6,2.05]).box([-1.1,.98,0],[4.9,.42,2.05]),e.use(Is).box([2.62,1.62,0],[1.32,.62,2.09]).box([3.2,1.62,0],[.16,.66,1.8]).use({colour:15262418}).box([-1.1,.98,0],[4.94,.12,2.09]),e.use(oo(12155164)).box([.7,1.5,.62],[1.3,.62,.7]).box([.7,1.5,-.62],[1.3,.62,.7]).box([-2.9,1.42,0],[.9,.46,1.8]),e.use({colour:_t}).turned([-.9,1.18,0],[[.55,0],[.55,.3],[.34,.42],[.34,.95],[.01,.97]],12),e.use(_s).turned([2.3,2.16,0],[[.17,0],[.17,.22],[.01,.3]],8).box([-3.3,1.72,.8],[.16,.14,.2]).box([-3.3,1.72,-.8],[.16,.14,.2]),Ds(e,-3.42,3.28,.86,.74),Bt(e,[-2.1,2.2],.92)},boom(e){e.use(oo(Fs)).box([2.5,0,0],[5,.36,.32]).use({colour:1842722}).box([2.5,.19,0],[4.8,.03,.12]).use({colour:_t}).box([.9,-.32,0],[1.7,.14,.14])},arm(e){e.use({colour:15262418}).box([2.5,0,0],[5,.24,.2]).use({colour:1842722}).box([4.9,0,0],[.22,.34,.34])},basket(e){e.use({colour:3948614}).box([0,.02,0],[1.3,.1,.95]).use(oo(Fs)),ra(e,1.3,.95,1.05);for(const o of[-1,1])e.box([0,.3,o*.47],[1.3,.5,.04]).box([o*.65,.3,0],[.04,.5,.95]);e.use(Bs).box([-.5,1.18,-.4],[.24,.16,.12])},cone(e){e.use({colour:1842722}).box([0,.03,0],[.44,.06,.44]).use({colour:16734740}).turned([0,.05,0],[[.17,0],[.12,.24]],9).turned([0,.43,0],[[.075,0],[.03,.3],[.01,.31]],9).use({colour:15330543}).turned([0,.29,0],[[.12,0],[.075,.14]],9)},sweeper(e){e.use(oo(13225158)).box([-.5,.98,0],[2,1.16,1.36]).use(oo(3112283)).box([-.5,.72,0],[2.04,.3,1.4]).box([.95,1,0],[1,.9,1.3]),e.use(Is).box([.98,1.62,0],[.96,.62,1.24]).use(oo(13225158)).box([.95,1.97,0],[1.04,.08,1.32]).use({colour:3356477}).box([1.5,.3,0],[.5,.16,1.5]),e.use(_s).turned([.7,2.02,0],[[.15,0],[.15,.2],[.01,.28]],8),Ds(e,-1.52,1.48,.92,.48),Bt(e,[-1,.95],.62,.3)},brush(e){e.use({colour:2829876}).turned([0,.18,0],[[.16,0],[.16,.12],[.01,.14]],10).use({colour:12094010});for(let o=0;o<9;o++){const r=o/9*Math.PI*2;e.box([Math.cos(r)*.3,.1,-Math.sin(r)*.3],[.5,.12,.1],r)}},light(e){e.use({colour:2829876}).box([0,1,0],[.07,2,.07]);for(const o of[0,2.1,4.2])e.wire([0,.9,0],[Math.cos(o)*.6,0,Math.sin(o)*.6],.03);e.box([0,2.05,0],[.16,.4,.9]).use(Bs).box([.09,2.05,0],[.04,.32,.8])},cradle(e){e.use({colour:4869717}).box([0,.02,0],[6.4,.1,.8]).use({colour:12765132}),ra(e,6.4,.8,1.1),e.use(oo(3108782)).box([0,.3,.42],[6.4,.5,.04]).use({colour:2829876}).box([-3.05,.8,0],[.3,.6,.5]).box([3.05,.8,0],[.3,.6,.5]),e.use(Bs).box([-2.2,1.2,-.36],[.4,.14,.1]).box([2.2,1.2,-.36],[.4,.14,.1]).use({colour:14210248}).turned([.2,.08,.1],[[.13,0],[.16,.3]],8)},ropes(e){e.use({colour:10133672});for(const o of[-3.05,3.05])e.wire([o,0,0],[o,26,0],.025)},broom(e){e.use({colour:Hs}).wire([-.42,1.15,0],[.16,.1,0],.025).use({colour:11042876}).box([.2,.07,0],[.14,.14,.62])},leaves(e){e.use({colour:7031330,kind:R.leaf,seed:.3}).turned([0,0,0],[[.42,0],[.32,.1],[.02,.17]],9).use({colour:9071146,kind:R.leaf,seed:.7}).turned([.3,0,.2],[[.26,0],[.18,.08],[.02,.11]],7)},cart(e){e.use({colour:3112283}).box([0,.75,0],[1.1,.8,.8]).use({colour:1921344}).box([0,1.17,0],[1.2,.08,.9]).use({colour:_t}).box([-.75,1,0],[.4,.05,.7]),Bt(e,[.2],.44,.24)},van(e){e.use(oo(14276300)).box([2,1.12,0],[1.3,1.3,1.9]).box([-.7,1.4,0],[4.1,1.9,1.96]).use({colour:2906696}).box([-.7,1.1,0],[4.12,.34,1.99]),e.use(Is).box([2.22,1.55,0],[.96,.5,1.94]).use({kind:R.lamp,colour:16767392,glow:1.6}).box([-2.76,1.4,0],[.04,1.6,1.7]).use({colour:Hs}).box([-2.79,.8,.3],[.03,.4,.9]),e.use(oo(14276300));for(const o of[-1,1])e.box([-3.15,1.4,o*1],[.8,1.8,.05]);Ds(e,-2.78,2.68,.72,.72),Bt(e,[-1.9,1.75],.9,.36)},crate(e){e.use({colour:Hs}).box([0,.17,0],[.62,.34,.42]).use({kind:R.leaf,colour:7313982,seed:.2}).turned([-.12,.3,0],[[.17,0],[.15,.1],[.02,.16]],7).use({kind:R.leaf,colour:11818284,seed:.6}).turned([.15,.3,.02],[[.15,0],[.13,.09],[.02,.14]],7)},bough(e){e.use({colour:3877922}).box([-1.5,.22,0],[2,.26,.26],.1).box([.1,.3,-.25],[1.6,.2,.2],.35).box([-.1,.34,.35],[1.5,.16,.16],-.5).use({colour:11898204}).box([-2.5,.22,.1],[.06,.24,.24],.1),n1(e,[[.5,.5,.5],[.9,.55,-.6],[1.5,.5,0],[.2,.45,-.9],[1.3,.45,.9],[2.1,.35,-.4],[-.3,.5,.8],[1.9,.3,.6]],.72,[5008188,6060606,4020794])},logs(e){e.use({colour:4864042});for(const[o,r,n]of[[0,.16,-.34],[.04,.16,0],[-.03,.16,.34],[.02,.45,-.17],[0,.45,.17]])e.box([o,r,n],[1.1,.28,.28]).use({colour:12622440}).box([o+.56,r,n],[.02,.24,.24]).box([o-.56,r,n],[.02,.24,.24]).use({colour:4864042});e.use({colour:11043408}).box([1.1,.015,.4],[.9,.03,.7],.4)},barrier(e){for(let o=0;o<6;o++)e.use({colour:o%2?15330543:12724766}).box([-1+o*.4,.85,0],[.4,.22,.05]);e.use({colour:_t});for(const o of[-.95,.95])e.box([o,.45,0],[.05,.9,.05]).box([o,.03,0],[.08,.06,.6]);e.use(_s).box([-.95,1.03,0],[.14,.16,.1])},glass(e){for(let o=0;o<16;o++){const r=o*2.4,n=.35*Math.sqrt(o);e.use({kind:R.gloss,colour:[12576511,16771488,14212578][o%3],extra:2}).box([Math.cos(r)*n,.02,Math.sin(r)*n],[.1+o%3*.05,.03,.08],r)}}};function c1({h:e,seed:o,which:r}){const n=e*.25,w=gt(),a=r/_o,f=[a,ce.tall/ce.h,a+1/_o,0];return w.use({colour:1776674}).box([0,0,0],[n+.16,e+.16,.3]).use({kind:R.sign,glow:3.1,seed:o}),w.quad([-n/2,-e/2,.17],[n/2,-e/2,.17],[n/2,e/2,.17],[-n/2,e/2,.17],f).build()}const u1=()=>Object.entries(l1).map(([e,o])=>{const r=gt();return o(r),[e,r.build()]}),d1=16,f1=40,h1=12,p1=16,v1={lorry:[3.6,1.3],sweeper:[1.8,.95],van:[3,1.3],cart:[.8,.7],bough:[2.2,1.2],logs:[.8,.8],cone:[.35,.35],barrier:[1.2,.4],light:[.5,.5],crate:[.4,.35]},ye={x:12.4,z:-22.6,turn:2.5};function m1({hung:e,mesh:o,shader:r,solid:n,low:w,high:a,lamp:f,range:c}){const t=e.filter(({x:A,y:N,seed:V})=>A>20&&A<46&&N<18&&V*7.31%1>.18&&V<.74),p=new Map(u1().map(([A,N])=>{const V=Ie(p1);return[A,{list:V,mesh:o(xt(N,V),r,n)}]})),u=Ie(1),i={list:u,mesh:o(xt(c1(t[0]),u),r,n)},s=[...p.values(),i],d=[w,a].map(A=>Array.from({length:h1},()=>f(A,16777215))),k=[];let l=[0,-1],g,M=!1;const y=new Map;function m(A,N,V,C){if(!N){y.delete(A);return}const z=y.get(A),S=V-N.t;return(z===void 0||C||Math.abs(S-z)>90)&&y.set(A,Math.round(S*100)/100),{...N,t:V-y.get(A)}}function U(A,{broken:N,crew:V,remains:C,since:z},{clock:S,still:h}){const b=t[0],q=V&&D0(V,S,b,h),P=(q==null?void 0:q.lift)??0,{list:F}=i,I=b.h*.25,J=!!V&&V.t>V.length*.52,Q=N&&P<.3,K=q&&P>.98;if(q&&(A.workers.push(...q.work.workers),A.things.push(...q.work.things),A.lamps.push(...q.work.lamps),A.sparks.push(...q.work.sparks)),N&&!K&&!(q&&!q.here&&V.t>V.length/2)){g=[[b.x-I/2-.2,b.y-b.h/2-.2,b.z-.3],[b.x+I/2+.2,b.y+b.h/2+.2,b.z+.3]];const D=q==null?void 0:q.work.things.find(({name:ae})=>ae==="basket");if(Q?F.add(b.x+.3,I/2+b.h*.1,-10.9,.16,0,1.36,0,0):D&&F.add(D.x-.9-I/2,Math.max(b.h/2+.3,D.y+b.h*.1),D.z-.2,0,0,0,0,0),l=[b.seed,Q&&!h&&!V&&se(Math.floor(S*11),341)<.07?.3:.02],Q&&(A.things.push({name:"glass",x:b.x+.4,y:0,z:-9.5,turn:1}),!h&&!V&&se(Math.floor(S/3),342)<.4)){const ae=se(Math.floor(S*15),343)*.8;A.sparks.push({x:b.x,y:b.y-b.h*.3,z:b.z+.3,power:ae}),A.lamps.push({x:b.x,z:b.z+3,r:8,colour:12113151,power:ae*.7,high:!0})}}else q&&N&&(l=[b.seed,q.level]);if((N&&Q||q!=null&&q.here)&&k.push({x:b.x,z:-9.8,r:3.4}),N&&!J?A.things.push({name:"bough",x:ye.x,y:0,z:ye.z,turn:ye.turn}):A.things.push({name:"logs",x:ye.x+1.6,y:0,z:ye.z-.4,turn:.5}),k.push({x:ye.x,z:ye.z,r:2.6}),V&&V.t>24&&V.length-V.t>20){const D=h?0:Math.sin(S*3.1)*.05;A.workers.push({x:ye.x+(J?1.2:2.1),y:0,z:ye.z+1.4+D,turn:J?.6:2.3,seed:841,gone:0,walking:!1,pose:1}),A.things.push({name:"light",x:ye.x+2.4,y:0,z:ye.z-2.4,turn:3.6}),A.lamps.push({x:ye.x+.6,z:ye.z-.4,r:7,colour:15266047,power:.6})}if((V||C||z>30)&&A.things.push({name:"barrier",x:ye.x-.6,y:0,z:ye.z+2.9,turn:.15}),V||C)for(const[D,ae]of[[-2.3,1.7],[2.9,1.9],[3.1,-1.7]])A.things.push({name:"cone",x:ye.x+D,y:0,z:ye.z+ae,turn:D})}function T(A,N,{x:V,z:C,r:z,colour:S,power:h},b){const q=d[A][N];q&&(q.visible=h>.01,q.position.set(V,C),q.width=q.height=z*2,q.tint=pt(S),q.alpha=Math.min(1,h*1.35/c*b))}return{solids:s.map(({mesh:A})=>A),taken:k,get mend(){return l},get hole(){return g},get onRails(){return M},draw(A,{walkers:N,patches:V,flashes:C}){const{clock:z,still:S,burn:h,dim:b,evening:q,dark:P,damage:F}=A,I=[],J=A.shift&&Object.fromEntries(["mender","sweeper","rail","cradle","broom","van"].flatMap(te=>{const ee=m(te,A.shift[te],z,S);return ee?[[te,ee]]:[]})),Q=m("crew",F==null?void 0:F.crew,z,S),K=F&&{...F,crew:Q};for(const{list:te}of s)te.clear();for(const te of d)for(const ee of te)ee.visible=!1;if(k.length=0,l=[0,-1],g=void 0,M=!1,J){I.push(...Ha(J,z,S)),M=!!J.rail;const te=t[_a(q,t.length)];if(P&&(l=[te.seed,.02]),J.mender&&!(K!=null&&K.crew)){const ee=D0(J.mender,z,te,S);I.push(ee.work),l=[te.seed,ee.level],ee.here&&k.push({x:te.x,z:-9.8,r:3.2})}}if(K){const te=Ba();I.push(te),U(te,K,A)}let D=0;const ae=[0,0];for(const{workers:te,things:ee,lamps:Ke,sparks:_e}of I){for(const{x:E,y:H,z:G,turn:$,seed:ne,gone:ke,walking:Re,pose:De}of te)D++,N.add(E,G,$,Re?ke*4.4:Math.PI,ne,Re?1.1:0,-10-.1*De,Math.round(H*10)*2+.98),H<.2&&V.add(E,0,G,0,.46,.5,.62,0);for(const E of ee)this.put(E,h,V);for(const E of Ke){const H=E.high?1:0;T(H,ae[H]++,E,b)}for(const{x:E,y:H,z:G,power:$}of _e)C.add(E,H,G,$*.8,0,0,0,0)}for(const{list:te,mesh:ee}of s)te.send(ee);return D},put({name:A,x:N,y:V,z:C,turn:z,lean:S=0,out:h=0},b,q){const P=p.get(A);if(!P)throw new Error(`Nobody has a ${A}`);P.list.add(N,V,C,z,h,S,0,b);const F=V<.2&&v1[A];F&&q.add(N,0,C,z,...F,.75,0)}}}function x1(e){let o,r,n,w=-1,a=!1;const f=i=>(i.source.autoGenerateMipmaps=!0,i.source.style.mipmapFilter="linear",i.source.update(),i),c=document.createElement("canvas");c.width=480,c.height=608;const t=c.getContext("2d"),p=()=>{document.hidden&&(o==null||o.rest())};document.addEventListener("visibilitychange",p);const u=Ro(async()=>{const i=await ha("projections/cirque-nocturne.webp");a||(n=f(i),r||e(n))},i=>console.warn("The trapeze is empty tonight",i));return{update(i,s){if(i&&!n&&u.want(),!i||!s){o==null||o.rest();return}o??(o=fa(pa("projections/cirque-nocturne.mp4"))),document.hidden||o.run();const d=o.picture,k=d?Math.floor(d.currentTime*24):w;!d||k===w||(w=k,t.drawImage(d,0,0),!(!r&&!t.getImageData(180,200,120,120).data.some((l,g)=>g%4===0&&l>60))&&(r?r.source.update():e(r=f(Ho.from(c,!0)))))},rest(){o==null||o.rest()},dispose(){a=!0,document.removeEventListener("visibilitychange",p),o==null||o.dispose(),r==null||r.destroy(!0)}}}const Gs=va.length+12;function g1(){let e,o=0;return{draw({clock:r,still:n,event:w,rain:a,burn:f,dt:c},{walkers:t,patches:p,cars:u,flashes:i,headlamps:s}){if(i.clear(),w===void 0?e=void 0:(e===void 0||n)&&(e=r-w),e===void 0||r-e>Ia)return o=0,{level:0,light:o,people:0};const d=r-e,k=(m,U)=>p.add(m,0,U,0,.46,.5,.62,0);let l=0,g=0,M=0;const y=n?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:Da(r,e);for(const m of y){u.add(m.x,0,m.z,m.turn,7,m.brake,0,f),p.add(m.x,0,m.z,m.turn,3.6,1.3,.8,0),s(m.x,m.z,m.turn,6.6,m.brake);for(const U of Ga(m))l++,U.posing?M=1:M=Math.max(M,.5),t.add(U.x,U.z,U.turn,U.gone*4.4,U.seed,U.walking?.85:0,-U.wears,1.02),k(U.x,U.z)}return va.forEach((m,U)=>{const T=Wa(U,d);if(!T)return;const A=a>.15&&!m.camera&&se(m.seed,21)<.5,N=m.camera&&!T.walking;l++;const V=T.walking||n?0:.06*Math.sin(r*1.7+m.seed);t.add(T.x,T.z,T.turn+V,T.walking?T.gone*4.4:Math.PI,m.seed,T.walking?1.3:0,A?1:N?-5:0,.92+.16*se(m.seed,31)),k(T.x,T.z);const C=N&&!n?$a(U,r,M):0;C>.01&&(i.add(T.x+.4*Math.cos(T.turn),1.72,T.z-.4*Math.sin(T.turn),C,0,0,0,0),g+=C)}),o+=(Math.min(1,g*.3)-o)*Math.min(1,c*9),{level:n?1:Xa(d),light:o,people:l}},rest(){e=void 0}}}const Ws={x:Qo.door,z:ft.kerb-2.4,r:8},w1=16,y1=36,ia={icecream:5,police:4.6,bike:2.2,wagon:6},b1={robber:0,police:1,robot:2,scoop:3},na=e=>1+Math.floor(se(e,3)*3);function k1({surfaces:e,mesh:o,solid:r,thin:n,scene:w,ground:a,round:f}){const c=e(ma),t=(C,z,S=c)=>{const h=Ie(z);return{list:h,mesh:o(xt(C,h),S,r)}},p=Qr(),u=J0.slice(0,4).map((C,z)=>t(p[z],[1,8,2,1][z])),i=t(Zr(),1),s=t(ei(),1),d=t(oi(),1),k=t(si(),2,e(ti)),l=[...u,i,s,d,k],g=(C,z,S)=>({list:C,mesh:o(Ko(C),Xe.from({gl:{vertex:z,fragment:S},resources:{scene:w}}),n)}),M=g(Ie(260),qi,Si),y=g(Ie(70),Mi,zi),m=C=>{const z=new js(f);return z.anchor.set(.5),z.blendMode="add",z.tint=pt(C),z.visible=!1,a.addChild(z),z},U=Array.from({length:12},()=>[m(16718370),m(2775807)]),T=Array.from({length:24},()=>m(16777215)),A=[...U.flat(),...T],N=(C,z,S,h,b)=>{C&&(C.visible=b>.01,C.position.set(z,S),C.width=C.height=h,C.alpha=Math.min(1,b))},V=()=>{for(const C of A)C.visible=!1};return{solids:l.map(C=>C.mesh),air:[M.mesh,y.mesh],reflection:y.mesh,draw(C,z,S,{walkers:h,patches:b,headlamps:q},P=-1,F=!1){for(const{list:E}of[...l,M,y])E.clear();V();const I=()=>{for(const{list:E,mesh:H}of[...l,M,y])E.send(H)},J=C===void 0?tr(P):C>Be.t?Math.min(1,(C-Be.t)/4):0;if(J>0)for(let E=0;E<14;E++){const H=(z*.19+E/14)%1;M.list.add(Be.x+(se(E,91)-.5)*3+H*2,.2+H*5,Be.z+(se(E,92)-.5)*3,.6+H*1.7,0,.17*J*Math.sin(Math.PI*H),E+99,0)}if(C===void 0)return I(),0;G0(C).forEach(({kind:E,x:H,z:G,turn:$,brake:ne,beacon:ke,seed:Re},De)=>{u[J0.indexOf(E)].list.add(H,0,G,$,Re,ne,3,Math.max(.4,S)),b.add(H,0,G,$,ia[E]/2+.35,E==="bike"?.5:1.3,.8,0),q(H,G,$,ia[E],ne,.2);const Ge=.5+.5*Math.sin((z*1.5+Re*.37)*Math.PI*2),de=(ke&&E!=="icecream"?.36:0)*(.25+.75*S),[ko,Ye]=U[De]??[];if(N(ko,H-1.5,G,21,de*(1-Ge)),N(Ye,H+1.5,G,21,de*Ge),C>be.street+3&&C<be.crash+2.5&&ke&&ne>.5&&E!=="wagon")for(let zo=0;zo<5;zo++){const po=(z*.9+zo*.2+Re*.13)%1;M.list.add(H-Math.cos($)*(1.6+po),.4+po*1.5,G+Math.sin($)*(1.6+po),.5+1.7*po,0,.26*(1-po)*Math.min(1,be.crash+2.5-C),Re+zo,0)}});const K=Ka(C);K&&i.list.add(K.x,K.y,K.z,K.turn,1,0,6,K.tip);const D=Ya(C);D&&(s.list.add(D.x,D.y-.38,D.z,D.turn,1,0,7,D.size),N(T[22],D.x,D.z,5,.1),b.add(D.x,0,D.z,0,.6*D.size,.6*D.size,.6,0));const ae=sr(C);ae&&(d.list.add(ae.x,ae.y,ae.z,ae.turn,2,0,3,1),N(T[23],ae.x,ae.z,26,.4*S));let te=0;for(const{who:E,x:H,y:G,z:$,turn:ne,pose:ke,step:Re,pace:De,size:Ge,seed:de}of ja(C)){const ko=Math.round(G*10)*2+Ge;te++,E==="robot"?k.list.add(H,$,ne,Re,de,De,-8-ke*.1,ko):h.add(H,$,ne,Re,de,De,E==="lady"?2:-(E==="police"?6:7)-ke*.1,ko),b.add(H,0,$,0,E==="robot"?1:.5,E==="robot"?1:.5,G>3?.2:.65,0)}let ee=0;for(const{head:E,tail:H,side:G,heavy:$}of Ja(C)){if(G==="scoop"){M.list.add(...E,.3,0,1,na(E[2]-E[0]>0?1:2),1);continue}y.list.add(...E,$?.69:.34,...H,b1[G]+($?4:0));const ne=ee<14?T[ee++]:void 0;ne&&(ne.tint=pt(W0[G]),N(ne,E[0],E[2],$?13:7,$?.6:.32))}Qa($0,C).forEach(({at:E,side:H,age:G})=>{H==="scoop"&&M.list.add(E[0],Math.max(.12,E[1]-G*G*5),E[2],.3+.12*Math.min(1,G*5),0,Math.min(1,(Za-G)/2),na(E[0]*7),1)});for(const E of er($0,C,F)){const H=or[E.side];if(E.tail)y.list.add(...E.at,E.radius*1.4*Math.sqrt(E.power),...E.tail,H+8);else if(M.list.add(...E.at,E.radius,1,E.power,H,4),ee<22){const G=T[ee++];G.tint=pt(W0[E.side]),N(G,E.at[0],E.at[2],E.radius*9,E.power*.72)}}const Ke=C-be.crash;if(!F&&Ke>=0&&Ke<1.3){for(let E=0;E<18;E++){const H=(se(E,113)-.5)*2.1+Oo.turn,G=2+se(E,114)*6,$=ne=>[Oo.x-Math.cos(H)*ne*G,Math.max(.07,.2+ne*(2+se(E,115)*3)-4.9*ne*ne),Oo.z+Math.sin(H)*ne*G];y.list.add(...$(Ke),.09,...$(Math.max(0,Ke-.07)),10)}M.list.add(Oo.x,.08,Oo.z,1.8+Ke*5,0,.45*(1-Ke/1.3),41,3)}const _e=C-Be.t;if(!F&&_e>=0&&_e<2.6)for(let E=0;E<22;E++){const H=E*2.4,G=_e/2.6,$=(1-Math.exp(-_e*3))*(1.5+se(E,116)*3);M.list.add(Be.x+Math.cos(H)*$,Be.y+_e*.8+se(E,117),Be.z+Math.sin(H)*$,.44+$*.45,0,(1-G)*.36,E+113,5)}if(_e>0&&C<be.leaves+4)for(let E=0;E<44;E++){const H=se(E,51)*6.28,G=1.2+5.4*se(E,52),$=5+6*se(E,53),ne=($+Math.sqrt($*$+2*9.8*Be.y))/9.8,ke=Math.min(_e,ne);M.list.add(Be.x+Math.cos(H)*G*ke,Math.max(.1,Be.y+$*ke-4.9*ke*ke),Be.z+Math.sin(H)*G*ke,.15+.22*se(E,54)*(_e>ne?1.2:1),0,Math.min(1,(be.leaves+4-C)/3),1,1)}return I(),te},searched:C=>{const z=G0(C).find(({kind:S})=>S==="icecream");return z&&C<be.over+8?{x:z.x+1.2*Math.sin(C*.7),z:z.z+1.2*Math.sin(C*.9+1)}:{x:Oo.x-3+2*Math.sin(C*.5),z:Oo.z+5}},rest:V}}const Vo=192,z1=15;function M1(){const e=document.createElement("canvas");e.width=Vo*2,e.height=Vo*2+167;const o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e.width,e.height);const r=Ho.from(e,!0);r.source.autoGenerateMipmaps=!0,r.source.style.mipmapFilter="linear";const n=Nt.map(()=>{}),w=Nt.map(()=>-1),a=Nt.map(()=>!1);let f=!1;const c=()=>{for(const p of n)p==null||p.rest()},t=()=>{document.hidden&&c()};return document.addEventListener("visibilitychange",t),{texture:r,ready:a,play(p){f=!0;let u=!1;Nt.forEach((i,s)=>{var M;if(!p.some(y=>y.clip===s&&y.level>0)){(M=n[s])==null||M.rest();return}const k=n[s]??(n[s]=fa(pa("signs/"+i+".mp4")));document.hidden||k.run(),k.broken&&(a[s]=!1,w[s]=-1);const l=k.picture,g=l?Math.floor(l.currentTime*z1):-1;!l||g===w[s]||(w[s]=g,i==="cirque"?(o.save(),o.translate(0,Vo*2),ar(o,l,l.videoWidth,l.videoHeight,e.width,167),o.restore()):o.drawImage(l,s%2*Vo,Math.floor(s/2)*Vo,Vo,Vo),a[s]=u=!0)}),u&&r.source.update()},rest(){f&&(f=!1,c())},dispose(){document.removeEventListener("visibilitychange",t);for(const p of n)p==null||p.dispose();r.destroy(!0)}}}const S1=`${Ve}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,q1=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,P1=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,ga=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,A1=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${ga}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,T1=`#version 300 es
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
${ga}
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
}`,C1=`${Ve}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,L1=`${Ve}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,E1=`${Ve}${Bo}${xa}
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
  float avenue = step(a.x, ${Fo}.), side = step(a.y, ${ht}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${Fo}. - a.x : ${ht}. - a.y) : min(a.x - ${Fo}., a.y - ${ht}.);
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
}`,O1=`${Ve}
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
}`,U1=`${Ve}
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
}`,V1=`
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
`,R1=`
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
`,la=`${Ve}${Bo}${xa}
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
${R1}${V1}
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
}`,N1=`${Ve}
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
}`,F1=`${Ve}${Bo}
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
}`,H1=`${Ve}${Bo}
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
}`,_1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,B1=`${Ve}${Bo}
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
}`,I1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,D1=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],G1=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],W1=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],He=(e,o=1)=>"rgb("+[16,8,0].map(r=>Math.min(255,Math.round((e>>r&255)*o))).join()+")",$t='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function $1(e,o,r,n,w){const a='"Times New Roman",Times,"Liberation Serif",serif',f=ce.wide,c=(t,p,u,i)=>{e.font=`700 ${u}px ${a}`,[...t].forEach((s,d)=>e.fillText(s,r+w/2+(d-(t.length-1)/2)*i/(t.length-1),n+p))};if(e.save(),e.beginPath(),e.rect(r,n,w,f),e.clip(),o){e.fillStyle="#000",e.fillRect(r,n,w,f),e.fillStyle="#ffe9cc",e.shadowColor="#ff5a28",e.shadowBlur=24;for(let t=0;t<2;t++)c("CIRQUE",38,58,290),c("NOCTURNE",126,112,650)}else{const t=e.createLinearGradient(0,n,0,n+f);t.addColorStop(0,"#e8cf9c"),t.addColorStop(.5,"#fff0cf"),t.addColorStop(1,"#dcbf88"),e.fillStyle=t,e.fillRect(r,n,w,f),e.fillStyle="#3a0d12",c("TONIGHT AT NINE",58,62,640),e.fillStyle="#a01226",e.font=`900 50px ${$t}`,e.fillText("今宵　夜のサーカス",r+w/2,n+138,w*.84)}e.restore()}function X1(){var p;const e=ce.w,o=ce.h,r=e/_o,n=ce.tall,w=document.createElement("canvas");w.width=e,w.height=o;const a=w.getContext("2d");a.textAlign="center",a.textBaseline="middle",a.fillStyle="#08080c",a.fillRect(0,0,e,o);const f=(u,i,s=!1)=>{a.save(),a.lineJoin="round",a.shadowColor=He(u),a.shadowBlur=26,a.strokeStyle=a.fillStyle=He(u),a.lineWidth=7,i(),s&&a.fill(),a.stroke(),a.shadowBlur=0,a.strokeStyle="rgba(255,255,255,.72)",a.lineWidth=2,a.stroke(),a.restore()},c=(u,i,s,d,k,l)=>{a.save(),a.font=`900 ${d}px ${$t}`,a.fillStyle=k,l&&(a.shadowColor=l,a.shadowBlur=30,a.fillText(u,i,s)),a.fillText(u,i,s),a.restore()};for(let u=0;u<_o;u++){const i=Zs[u%12],s=u*r,d=[...D1[u]],k=u%3===0,l=Math.min(n*.84/d.length,r*.98),g=Math.min(l*.9,r*.72),M=n/2-l*(d.length-1)/2;if(a.save(),a.beginPath(),a.rect(s,0,r,n),a.clip(),k){const y=a.createLinearGradient(0,0,0,n);y.addColorStop(0,He(i,.7)),y.addColorStop(.5,He(i,.8)),y.addColorStop(1,He(i,.55)),a.fillStyle=y,a.fillRect(s+8,8,r-16,n-16),a.strokeStyle="rgba(255,255,255,.8)",a.lineWidth=6,a.strokeRect(s+16,16,r-32,n-32)}else a.fillStyle=He(i,.07),a.fillRect(s,0,r,n),f(i,()=>{a.beginPath(),a.roundRect(s+16,16,r-32,n-32,26)}),u%3===2&&f(Zs[(u+5)%12],()=>{a.beginPath(),a.roundRect(s+30,30,r-60,n-60,18)});d.forEach((y,m)=>c(y,s+r/2,M+m*l+g*.04,g,k?"#fffaf0":He(i,1.35),k?void 0:He(i))),a.restore()}for(let u=0;u<$i;u++){if(u>15){$1(a,u===16,u%3*e/3,n+Math.floor(u/3)*ce.wide,e/3);continue}const i=((p=Qs[u])==null?void 0:p.light)||6974064,s=e/3,d=ce.wide,k=u%3*s,l=n+Math.floor(u/3)*d,g=W1[u],M=G1[u];a.save(),a.beginPath(),a.rect(k,l,s,d),a.clip();let y=He(i,1.35),m=He(i);if(g==="box"){const U=a.createLinearGradient(k,l,k+s,l);U.addColorStop(0,"#8d958a"),U.addColorStop(.5,"#aab0a2"),U.addColorStop(1,"#7d877a"),a.fillStyle=U,a.fillRect(k+5,l+5,s-10,d-10),a.fillStyle=He(i,.7),a.fillRect(k+5,l+d-40,s-10,26),y=["#7a1414","#0c6a3c","#123a7a"][u%3],m=void 0}else if(g==="paint"||g==="dead")a.fillStyle=g==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][u%3],a.fillRect(k+5,l+5,s-10,d-10),a.strokeStyle=g==="dead"?"#5a574f":"#b98a3a",a.lineWidth=6,a.strokeRect(k+16,l+16,s-32,d-32),y=g==="dead"?"#8a867a":"#ffd98a",m=void 0;else if(a.fillStyle=He(i,.06),a.fillRect(k,l,s,d),f(i,()=>{a.beginPath(),a.roundRect(k+18,l+18,s-36,d-36,g==="tube"?60:8)}),g==="bulbs")for(let U=0;U<34;U++){a.fillStyle=U%2?"#fff3b0":He(i,1.3);for(const T of[32,d-32])a.beginPath(),a.arc(k+34+U*(s-68)/33,l+T,6,0,7),a.fill()}a.save(),a.translate(k+s/2,l+d*(g==="box"?.44:.52)),a.scale(Math.min(1,s*.86/(M.length*d*.5)),1),c(M,0,0,d*.56,y,m),a.restore(),a.globalCompositeOperation="multiply";for(let U=0;U<(g==="dead"?26:9);U++){const T=(U*7919+u*104729)%1e3/1e3,A=(U*3571+u*7307)%1e3/1e3,N=a.createLinearGradient(0,l,0,l+d*(.3+A*.7));N.addColorStop(0,`rgba(70,45,30,${.35+.4*A})`),N.addColorStop(1,"rgba(120,90,70,0)"),a.fillStyle=N,a.fillRect(k+T*s,l,5+A*20,d)}a.restore()}a.save(),a.font=`900 84px ${$t}`,a.textAlign="left",a.fillStyle="#fff";{const u="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";a.translate(0,ce.ticker+50),a.scale(e/a.measureText(u).width,1),a.fillText(u,0,0)}a.restore();const t=Ho.from(w);return t.source.autoGenerateMipmaps=!0,t.source.style.mipmapFilter="linear",t.source.maxAnisotropy=8,t.source.update(),t}function K1(){const e=document.createElement("canvas");e.width=1024,e.height=1536;const o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";const r=(a,f,c,t,p,u=6,i=!1,s=$t)=>{o.save(),o.font=`${i?800:700} ${t}px ${s}`;const d=Math.min(1,p/o.measureText(a).width);o.translate(f,c),o.scale(d,1),o.shadowColor="#fff",o.shadowBlur=22,o.strokeStyle=o.fillStyle="rgba(255,255,255,.95)",o.lineWidth=u,i?o.fillText(a,0,0):(o.globalAlpha=.16,o.fillText(a,0,0),o.globalAlpha=1,o.strokeText(a,0,0)),o.restore()},n='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';r("I T O",512,118,200,880,9,!1,n),r("夜は、あなたのもの",512,250,62,900,2,!0),r("N A R U",512,418,190,900,9,!1,n),r("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((a,f)=>{const c=f*256+128,t=[...a],p=690/t.length;o.save(),o.shadowColor="#fff",o.shadowBlur=14,o.strokeStyle="rgba(255,255,255,.8)",o.lineWidth=4,o.strokeRect(c-104,816,208,704),o.lineWidth=1.5,o.strokeRect(c-92,828,184,680),o.restore(),t.forEach((u,i)=>r(u,c,824+p*(i+.5),Math.min(p*.92,158),170,5))});const w=Ho.from(e);return w.source.autoGenerateMipmaps=!0,w.source.style.mipmapFilter="linear",w.source.maxAnisotropy=8,w.source.update(),w}const e0=512,Y1=`${Ve}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,j1=`${Ve}${Bo}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,ca=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,J1=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,Q1=`${Ve}${Bo}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${vt.size}. / ${e0}.), middle = vec2(${vt.x}., ${vt.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function Z1(e,o,r,n,w){const a=()=>jo.create({width:16,height:16,scaleMode:"linear",format:w}),f=a(),c=a(),t=jo.create({width:e0,height:e0,scaleMode:"nearest"}),p=new Gt({uPart:Wt()}),u=(l,g,M)=>{const y=new to;return y.addChild(new Js({geometry:o,shader:Xe.from({gl:{vertex:l,fragment:g},resources:M})})),y},i=u(Y1,j1,r),s=u(ca,J1,{uReflect:n,part:p}),d=u(ca,Q1,r);let k="";return{resources:{...r,uAir:f.source,uShade:t.source},wet:c.source,resize(l,g){f.resize(Math.round(l/8),Math.round(g/8)*4),c.resize(Math.round(l/4),Math.round(g/4)),p.uniforms.uPart.set([1/c.width,1/c.height])},hang(){e.render({container:i,target:f})},draw(){e.render({container:s,target:c})},sun(l){const g=Array.from(l).join();g!==k&&(k=g,r.scene.update(),e.render({container:d,target:t}))},refresh(){k=""},dispose(){for(const l of[i,s,d])l.destroy({children:!0});for(const l of[f,c,t])l.destroy(!0)}}}const $o=[-27,74,49],$s=[1.5,0,-5],It=41,Xs=420,ua=11,Ks=2600,Dt=64,dt=66;function en(e,o,r,n,w,a){const f=Or(27),c=ai(a1(f),$o),t=!!e.gl.getExtension("EXT_color_buffer_float"),p=rr(f,Xs,c.counters),u=ir(f),i=X1(),s=ri();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();for(const{source:v}of[r])v.autoGenerateMipmaps=!0,v.style.mipmapFilter="linear",v.update();const d=v=>jo.create({width:v,height:v,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),k={low:d(512),high:d(256),heights:d(512)},l=v=>{const O=new to,Y=new to,_=v/vt.size;return Y.scale.set(_),Y.position.set(78*_,122*_),O.addChild(Y),{outer:O,inner:Y}},g=l(512),M=l(256),y=(v,O,Y=16777215)=>{const _=new js(O);return _.anchor.set(.5),_.blendMode="add",_.tint=pt(Y),v.addChild(_),_},m=c.lights.map(v=>{const O=y(v.high?M.inner:g.inner,s.round,v.colour);return O.position.set(v.x,v.z),O.width=O.height=v.r*2,{s:O,light:v}}),U=Wi($o),T=U.spills.map(v=>{const O=y(v.high?M.inner:g.inner,s.round,v.colour);return O.position.set(v.x,v.z),O.width=O.height=v.r*2,{s:O,spill:v}}),A=y(g.inner,s.round,15134463),N=y(g.inner,s.round,14543103),V=[16718370,2775807].map(v=>y(g.inner,s.round,v));N.position.set(Ws.x,Ws.z),N.width=N.height=Ws.r*2;const C=Array.from({length:Dt},()=>{const v=y(g.inner,s.beam,16773334);return v.anchor.set(0,.5),v}),z=Array.from({length:Dt},()=>y(g.inner,s.round,16719888)),S=Array.from({length:6},()=>[y(M.inner,s.round,16769716),y(g.inner,s.round,16769716)]),h=l(512);function b(){e.render({container:h.outer,target:k.heights,clearColor:[0,0,0,1]}),k.heights.source.updateMipmaps()}{const{inner:v}=h;for(const{x0:O,x1:Y,z0:_,z1:Ae,h:ve}of c.blocks){const re=new js(Ho.WHITE);re.position.set(O,_),re.width=Y-O,re.height=Ae-_;const ie=Math.round(ve/vt.tall*255);re.tint=ie<<16|ie<<8|ie,v.addChild(re)}b()}const q=new Gt({uCamera:nr(),uEye:fo($o),uFocus:oe(),uSun:fo(),uSunColour:fo(),uSkyColour:fo(),uHaze:ho(),uSignals:ho(),uSize:Wt(),uAhead:fo(),uTime:oe(),uNight:oe(1),uWet:oe(),uSnow:oe(),uRain:oe(),uWind:oe(),uBlown:oe(),uFlash:oe(),uOpen:oe(1),uNeon:oe(1),uMains:oe(1),uOffice:oe(),uHomes:oe(),uMirror:oe(1),uPuddles:oe(1),uFilms:oe(1),uFairy:oe(),uGrit:oe(.75),uHolo:oe(1),uNocturne:oe(1),uGala:oe(),uMend:Wt([0,-1]),uAtHome:ho(),uAtHome2:ho(),uSpotFrom:fo([0,30,0]),uSpotTo:fo(),uSpot:oe(),uFilm:fo(),uFilmClip:fo(),uHoles:oe(),uHole:{value:new Float32Array(96),type:"vec4<f32>",size:24}}),P=q.uniforms,F=jo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),I=jo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),J=new lr({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),Q=Z1(e,J,{uLow:k.low.source,uHigh:k.high.source,uHeights:k.heights.source,scene:q},F.source,t?"rgba16float":"rgba8unorm"),K=Q.resources,D=new X0({colorTextures:[F.source],depth:!0}),ae=new X0({colorTextures:[I.source],depth:!0}),te=[],{solid:ee,flipped:Ke,twoSided:_e,thin:E}=ii(),H=(v,O,Y)=>{const _=new Js({geometry:v,shader:O,state:Y});return _.boundsArea={x:0,y:0,width:1,height:1},te.push(v,O),_},G=M1(),$=(v,O=la,Y={})=>Xe.from({gl:{vertex:v,fragment:O},resources:{...K,...Y,uSigns:i.source,uPosters:o.source,uReel:G.texture.source}}),ne=$(ma),ke=$(Es),Re=H(Ls(c),ke,ee);let De;const Ge=new Gt({uTorn:ho(),uSeam:ho(),uVigil:ho(),uSpectre:ho()}),de=Ie(Xs+c.guests.length+c.lurkers.length+Gs+cr.length+w1+d1+8),ko=H(xt(ni(),de),$(mi),ee),Ye=[...li(),ci(),ui()].map(v=>{const O=Ie(Dt);return{list:O,mesh:H(xt(v,O),ne,ee)}}),zo=(v,O={})=>Xe.from({gl:{vertex:Es,fragment:v},resources:{...K,uReflect:F.source,uSmear:Q.wet,...O}}),po=zo(E1),s0=H(Ls(r1()),po,ee),qe=Ie(Xs+c.lurkers.length+Dt+Gs+y1+f1),a0=H(Ko(qe),Xe.from({gl:{vertex:S1,fragment:q1},resources:{scene:q}}),E),Xt=Ie(c.vents.length*ua),Kt=H(Ko(Xt),Xe.from({gl:{vertex:N1,fragment:F1},resources:K}),E);[...c.vents].sort((v,O)=>v.z-O.z).forEach((v,O)=>{for(let Y=0;Y<ua;Y++)Xt.add(v.x,v.y,v.z,v.size,O*17+Y*1.37,v.rise,v.warm,v.rough?2:+v.market)}),Xt.send(Kt);const Yt=Ie(Ks),wt=H(Ko(Yt,!1),Xe.from({gl:{vertex:H1,fragment:_1},resources:K}),E);for(let v=0;v<Ks;v++)Yt.add(f(),f(),f(),v%5<2?0:1,0,0,0,0);Yt.send(wt);const jt=Ie(90),yt=H(Ko(jt,!1),Xe.from({gl:{vertex:B1,fragment:I1},resources:K}),_e);for(let v=0;v<90;v++)jt.add(f(),f(),f(),f(),0,0,0,0);jt.send(yt);const bt=Ie(Gs),r0=H(Ko(bt,!1),Xe.from({gl:{vertex:C1,fragment:L1},resources:{scene:q}}),E),i0=g1(),n0=K1(),Jt=Xe.from({gl:{vertex:O1,fragment:U1},resources:{scene:q,uFaces:o.source,uHands:r.source,uChef:Ho.EMPTY.source,uWords:n0.source,uDancer:Ho.EMPTY.source}}),l0=H(Ls(U),Jt,E),kt=new to;kt.addChild(l0);let Mo=!1;const c0=Ro(async()=>{const{source:v}=await ha("projections/lucky-kumo.webp");Mo||(v.autoGenerateMipmaps=!0,v.style.mipmapFilter="linear",v.update(),Jt.resources.uChef=v,a())},v=>console.warn("Lucky Kumo is away from his drum",v));c0.want();let u0=!1;const Qt=x1(({source:v})=>{Jt.resources.uDancer=v,u0=!0,a()}),So=k1({surfaces:$,mesh:H,solid:ee,thin:E,scene:q,ground:g.inner,round:s.round});let fe,ao=!1;const wa=Ur(),ya=Ro(async()=>{const{createStage:v}=await Uo(async()=>{const{createStage:O}=await import("./stage-BOI6kZru.js");return{createStage:O}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),import.meta.url);Mo||(fe=v({renderer:e,lit:{...K,scene:q},mirror:F.source,mesh:H,solid:ee,thin:E,ground:g.inner,round:s.round,changed:a}),je.push(...fe.solids),We.addChild(...fe.solids,...fe.sheets),Io.addChild(...fe.floor),ro.addChild(...fe.air),a())},v=>console.warn("The heist could not be fetched",v));let ue,Zt;const ba=Ro(async()=>{const[{createStand:v},{brokenRoad:O}]=await Promise.all([Uo(()=>import("./stage-MKOQ2bHY.js"),__vite__mapDeps([16,4,1,2,17,11,7,5,6,3,12,13,14,15,9,10,8,18,19,20]),import.meta.url),Uo(()=>import("./pit-sTcJWsei.js"),__vite__mapDeps([20,1,2,9,5,6,7,11,3,4,17]),import.meta.url)]);Mo||(ue=v({renderer:e,lit:{...K,scene:q},mirror:F.source,mesh:H,solid:ee,thin:E,ground:g.inner,round:s.round,changed:a}),Zt=zo(O,{pit:ue.pit}),te.push(Zt),je.push(...ue.solids),We.addChild(...ue.solids),Io.addChild(...ue.floor),ro.addChild(...ue.air),a())},v=>console.warn("The marines could not be fetched",v));let xe;const d0=new Set,es=v=>v!=null&&v.solids.length?(d0.has(v)||(d0.add(v),je.push(...v.solids),We.addChild(...v.solids),ro.addChild(...v.air)),!0):!1,ka=Ro(async()=>{const{createTrial:v}=await Uo(async()=>{const{createTrial:O}=await import("./stage-Clp30wY0.js");return{createTrial:O}},__vite__mapDeps([21,1,2,13,14,7,5,6,15,9,11,3,10,18,8,19]),import.meta.url);Mo||(xe=v({lit:{...K,scene:q},mirror:F.source,mesh:H,solid:ee,thin:E,ground:g.inner,round:s.round,changed:a}),je.push(...xe.solids),We.addChild(...xe.solids),Io.addChild(...xe.floor),ro.addChild(...xe.air),a())},v=>console.warn("The Guest could not be fetched",v));let j;const f0=new Set,os=()=>{if(!(j!=null&&j.ready))return!1;if(!f0.size){f0.add(j);const v=[...j.bones.solids,...j.guest.solids];je.push(...v),We.addChild(...v),ro.addChild(...j.bones.air,...j.guest.air)}return!0},h0=Ro(async()=>{const[{createRoof:v},{tornHouse:O}]=await Promise.all([Uo(()=>import("./stage-gEJUBiuV.js"),__vite__mapDeps([22,1,2,13,14,7,5,6,15,9,11,3,10,18,8,19,23,4,17]),import.meta.url),Uo(()=>import("./shader-C_C0QVLh.js"),__vite__mapDeps([23,11,1,2,7,5,6,3]),import.meta.url)]);Mo||(De=$(Es,O(la),{torn:Ge}),te.push(De),j=v({lit:{...K,scene:q},mirror:F.source,mesh:H,solid:ee,thin:E,ground:g.inner,round:s.round,changed:a}),je.push(...j.solids),We.addChild(...j.solids),Io.addChild(...j.floor),ro.addChild(...j.air),a())},v=>console.warn("Nobody came to the roof",v));let ze;const za=Ro(async()=>{const{createFight:v}=await Uo(async()=>{const{createFight:O}=await import("./stage-ANIrwHTH.js");return{createFight:O}},__vite__mapDeps([24,1,2,11,7,5,6,3,18,8,9,10]),import.meta.url);Mo||(ze=v({lit:{...K,scene:q},mesh:H,changed:a,shoot:(O,Y,_)=>Qe(_??ae,O,_?[1,1,1]:[0,0,0],Y)}))},v=>console.warn("The fight could not be fetched",v)),je=[Re,ko,...Ye.map(v=>v.mesh),...So.solids],ts=new to,We=new to,Ma=new to;We.addChild(...je),ts.addChild(s0,yt,a0);const Io=new to,ro=new to;ro.addChild(Kt,...So.air,wt,r0);const ss=new Gt({uPixel:Wt(),uFinish:ho([1,1,1,1]),uTime:oe(),uNight:oe(1),uRough:oe(),uDrained:oe()}),qo=jo.create({width:16,height:16,scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),p0=(v,O={})=>{const Y=new Js({geometry:J,shader:Xe.from({gl:{vertex:P1,fragment:v},resources:{uScene:I.source,finish:ss,...O}})}),_=new to;return _.addChild(Y),{sheet:Y,root:_}},as=p0(A1),rs=p0(T1,{uSpread:qo.source}),vo=m1({hung:c.hung,mesh:H,shader:$(xi),solid:ee,low:g.inner,high:M.inner,lamp:(v,O)=>y(v,s.round,O),range:Go});je.push(...vo.solids),We.addChild(...vo.solids);const Po=[0,0,0,0,0,0],{guests:Sa,lurkers:v0}=c;let X=0,is=0,m0=0,zt,Pe=0,ns=0,Ao=!1,x0=-100,g0=-1,w0=0,Zo=!1;const et=[0,0,0],qa=Array.from({length:3},(v,O)=>({seed:O*53+5,y:21+O*4,x:[-3.5,3.5,-5,4.6][O],way:O%2?1:-1,pace:13+O*2.3}));let Je,ot,y0=!1;const b0=()=>y0?{avenue:0,side:0,walk:2,left:0}:j0(ot)?{avenue:ot<ut.live+16?2:0,side:ot>ut.live+18&&ot<ut.live+30?2:0,walk:0,left:0}:Je===void 0||Je<dt||!Rr(Je)&&Je>be.leaves?Nr(X):{avenue:Je>dt+19&&Je<be.halts+40?2:0,side:Je<dt+15?2:0,walk:0,left:0},ls=(v,O,Y)=>{X+=v;const _=b0();u.step(v,_,O),p.step(v,_,Y)};for(const v of p.people)v.shown=se(v.seed,7)<.9;for(let v=0;v<530;v++)ls(.1,.8,.9);function Qe(v,O,Y,_=!0){e.render({container:O,target:v,clear:_,clearColor:[...Y,1]})}function k0(v,O,Y,_,Ae,{still:ve,wants:re,state:ie,vigil:Ce},Ne){I.source.updateMipmaps();const io=ss.uniforms,{width:no,height:cs}=(Ne==null?void 0:Ne.target)??e;io.uPixel.set([1/v,1/O]),io.uFinish.set([ie.glowLevel*1.1,re("vignette")?.5:0,re("grain")?.03:0,Y]),io.uTime=ve?0:X%60,io.uNight=Ae,io.uRough=_,io.uDrained=Ce===void 0||Ne?0:Sr(Ce),ss.update(),as.sheet.scale.set(qo.width,qo.height),e.render({container:as.root,target:qo}),rs.sheet.scale.set(no,cs),e.render({container:rs.root,clear:!0,...Ne&&{target:Ne.target}})}function z0(v,O){const{width:Y,height:_}=(v==null?void 0:v.target)??e,Ae=O||v?1:_<1200?1.25:1,ve=Math.round(Y*Ae),re=Math.round(_*Ae);return(I.width!==ve||I.height!==re)&&(ae.resize(ve,re,1),D.resize(Math.round(ve/2),Math.round(re/2),1),qo.resize(Math.round(ve/4),Math.round(re/4)),Q.resize(ve,re)),{width:Y,height:_,w:ve,h:re}}return{prepare({heist:v,stand:O,mended:Y,wants:_,trial:Ae,vigil:ve,vigilWatch:re}){if(ve!==void 0){const{part:ie,s:Ce}=K0(ve);return j?j.want():h0.want(),ie!=="roof"?ze?ze.want(ie==="house"?Ce:0):za.want():ze==null||ze.dispose(),ie==="house"?!!(ze!=null&&ze.ready(Ce)):os()}return ze==null||ze.dispose(),re&&(j?j.want():h0.want(),os()),Ae!==void 0&&(xe?xe.want():ka.want(),!es(xe==null?void 0:xe.guest))?!1:(O||Y)&&(ue?O&&(ue.dress(),es(ue.guest)):ba.want(),O)?!!ue:v?(fe?(jr(),fe.dress(_("skins"),_("sculpted"))):ya.want(),!!fe):!0},draw(v,O){var H0,_0,B0,I0;const{t:Y,still:_,hour:Ae,day:ve,sunset:re,rain:ie,snow:Ce,storm:Ne,sea:io,mains:no,flash:cs,wants:le,state:Ze,red:M0,pace:Pa,crowds:mo}=v,Le=1-ve-re*.55,tt=dr(Ae),Fe=_||zt===void 0?0:Math.max(0,Math.min(.1,Y-zt))*Pa*(((H0=v.director)==null?void 0:H0.pace)??1);zt=Y,m0=0;const xo=v.vigil===void 0||O?void 0:K0(v.vigil);if((xo==null?void 0:xo.part)==="house"&&this.prepare(v)){const{width:x,height:L,w:B,h:W}=z0(O,Ze.lowPower);X+=Fe,P.uNight=1,P.uSize.set([B,W]),ze.draw(xo.s,v.vigil,x/L),k0(B,W,1.25,.35,.5,v),Ao=!0;return}const S0=mo&&!v.heist?mo.fans:0,us=(Lr(Ae)*(1-.22*ie-.3*Ne)*.85+.15+(Ae>7&&Ae<18?.4:0))*(1+.35*S0),q0=Math.min(1.2,tt.traffic*Ze.trafficLevel*(1+((mo==null?void 0:mo.roads)??0))),Aa=this.prepare(v),me=xo&&xo.part!=="house"&&Aa?xo:void 0,P0=!O&&!xo&&v.vigilWatch&&!!(j!=null&&j.ready)&&os(),To=(me==null?void 0:me.part)==="road"?me.s:void 0,Co=(me==null?void 0:me.part)==="roof"?me.s:void 0,ds=Co===void 0?0:Cr(Co),fs=Co===void 0?0:Ar(Co),Mt=Co!==void 0&&fs<.92,ge=fe&&((_0=v.heist)==null?void 0:_0.t),A0=ge!==void 0&&ge<ut.street-32,hs=ge===void 0?0:Xr(ge);ot=ge;const Z=ue&&v.stand&&Fr(v.stand.t),go=es(xe==null?void 0:xe.guest)?v.trial:void 0;ao=Kr(ge)||Hr(Z)||go!==void 0||Mt;const St=go!==void 0||Mt||Z!==void 0&&Z>Xo.first+2&&Z<Xo.ends,ps=Pr(Ae)&&!St,he=v.chase,qt=ao||j0(ge)||Tr(Z)||he!==void 0&&he>dt&&he<be.leaves+7,T0=he!==void 0&&qt&&Fe===0&&he>dt+20&&(Je===void 0||he-Je>5);y0=_r(Z);const C0=Mt?3:To!==void 0&&To>3?1:Br(Z)?4:Z!==void 0&&ao?Z>Xo.first?3:1:ao?ge>ut.massacre?3:1:Er(he);Je=he;const vs=wa(qt,ao,Fe);u.close(qt,T0||!!vs),p.alarm(C0);for(let x=vs?vs.short:T0?9:0;x>0;x-=.1)ls(.1,q0,us);for(let x=Fe;x>0;x-=.034)ls(Math.min(.034,x),q0,us);const Pt=b0(),ms=le("unifiedWind")?fr(Y,Ne,ie,Ce):.3+Ne*.7;is=Math.floor(X/7200)>Math.floor((X-Fe)/7200)?0:is+ms*Fe;const xs=he===void 0||O?0:Vr({t:he-be.street,length:be.leaves+9-be.street},9,7),L0=xs*xs*(3-2*xs),At={eye:$o,rest:$s,fov:It},{camera:Tt="film",turn:Ct}=v.director??{},E0=!O&&Ct&&ge!==void 0?Fi(Tt,ge,Ct):void 0,Ta=ge===void 0||O?void 0:E0?{...E0,near:1,tilt:0}:Tt==="home"?{...At,near:0,tilt:0}:Yr(Jr,ge,At,_),O0=!O&&Ct&&Z!==void 0?_i(Tt,Z,Ct):void 0,U0=go===void 0?void 0:xe.guest.hips(hr(go),pr),wo=me?j.seen(me.s,me.part==="road"):U0?vr(go,U0):Z===void 0||O?Ta:O0?{...O0,near:1,tilt:0}:Tt==="home"?{...At,near:0,tilt:0}:Ii(Z,At,_),st=Co===void 0?0:qr(Co),V0=(x,L)=>[0,1,2].map(B=>x[B]+(L[B]-x[B])*st),we=wo&&st>0?{...wo,eye:V0(wo.eye,$o),rest:V0(wo.rest,$s),fov:wo.fov+(It-wo.fov)*st,near:1-st,tilt:(wo.tilt??0)*(1-st)}:wo,{width:Ca,height:La,w:gs,h:ws}=z0(O,Ze.lowPower),lo=(O==null?void 0:O.eye)??(we==null?void 0:we.eye)??$o,at=(O==null?void 0:O.rest)??(we==null?void 0:we.rest)??$s.map(x=>x*(1-L0));c0.want(),P.uAhead.set(di(P.uCamera,lo,at,(O==null?void 0:O.fov)??(we==null?void 0:we.fov)??It-11*L0,Ca/La,we==null?void 0:we.tilt)),P.uEye.set(lo),P.uFocus=le("blur")&&!O?Math.hypot(lo[0]-at[0],we?lo[1]-at[1]:lo[1],lo[2]-at[2]):0,P.uTime=X%7200,P.uNight=Le*(.15+.85*no),P.uWet=Math.max(le("puddles")?v.wet:v.wet*.5,ie*.8),P.uPuddles=+le("puddles"),P.uRain=ie,P.uSnow=Math.max(Ce,v.regulars.lying),P.uWind=ms,P.uBlown=is,P.uFlash=Math.max(cs,ge===void 0||_?0:gi(ge),Z===void 0||_?0:wi(Z))*+le("lightning"),P.uOpen=ps?1:0,P.uMains=Z===void 0?1:1-.995*Cs(Z)+.5*Ir(Z),P.uNeon=Ze.neonLevel*(.35+.65*tt.neon)*1.15*(.03+.97*no),P.uOffice=tt.office*.8*no,P.uHomes=tt.homes*.72*no,P.uFilms=+(le("films")&&!_),P.uFairy=+v.festive;const eo=P.uGrit=Ze.grit,Lt=v.ads&&le("holoAds")?Ze.neonLevel*(.22+.78*Le)*no:0;P.uHolo=Lt;const ys=+le("nocturne")*(1+.9*(1-Le))/(.22+.78*Le);Qt.update(Lt*ys>.01,!_&&!Ze.lowPower),P.uNocturne=u0?ys:0,P.uSignals.set(we&&we.near>.5?[9,9,9,0]:[Pt.avenue,Pt.side,Pt.walk,Pt.left]);const Et=Math.max(ie*.85,Ce*.7,Ne),R0=1-Et,bs=(x,L,B)=>[0,1,2].map(W=>x[W]*(1-ve-re)+L[W]*ve+B[W]*re),Ot=bs([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(x=>x*(1-.35*Et)*(1+.25*Ce));P.uSkyColour.set(Ot),P.uSun.set(fi(re>ve?[-.72,.34,.52]:[-.52,.78,.36])),P.uSunColour.set(bs([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(x=>x*R0*R0));const ks=(x,L)=>{if(M0>0)for(let B=0;B<3;B++)x[B]=x[B]+(L[B]-x[B])*M0};ks(P.uSkyColour,[.15,.022,.026]),ks(P.uSunColour,[.95,.075,.045]);const Ea=le("haze")?Ze.fogLevel:0;P.uHaze.set([...bs([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((x,L)=>x*(1+.3*Et)+[.03,.034,.052][L]*io*Le),(.0014-6e-4*ve+.0026*ie+.002*Ne+.0045*Ce+8e-4*re)*Ea+.024*io]),ks(P.uHaze,[.085,.01,.012]);const zs=v.ads&&le("films")&&!_&&!Ze.lowPower&&no>.5,rt=mr(X).map(x=>({...x,level:zs?x.level:0}));zs?G.play(rt):G.rest(),rt.forEach((x,L)=>{const B=G.ready[x.clip]?x.level:0;et[L]=zs?et[L]+Math.max(-Fe/.9,Math.min(Fe/.9,B-et[L])):0}),P.uFilm.set(et),P.uFilmClip.set([rt[0].clip,rt[1].clip,rt[2].clip]),w0=et.filter(x=>x>0).length;const{regulars:yo}=v;yo.homes.forEach((x,L)=>{Po[L]=Fe?Po[L]+(x-Po[L])*Math.min(1,Fe*5):x}),P.uAtHome.set(le("neighbours")?Po.slice(0,4):[-1,0,0,0]),P.uAtHome2.set([Po[4],Po[5],yo.canvas.subject,yo.canvas.done]),P.uNeon*=1-.58*hs;const Oa=P.uNeon,Ut=(.12+.88*Le)*(.04+.96*no);for(const{s:x,light:L}of m){if(L.rough){x.alpha=eo>.12?L.power/Go*(1+.3*Math.sin(X*11+L.x)+.2*Math.sin(X*17.3+L.z))*(.3+.7*Le):0;continue}if(L.garden){x.alpha=L.power/Go*Po[5]*Ut;continue}if(L.pole){const B=.3*eo,W=L.seed<B+.12*eo;x.alpha=L.seed<B?0:Math.min(1,L.power*1.35/Go*Ut)*(1-.22*eo)*(1-.7*hs)*(W?.4+.5*+(Math.sin(X*29+L.seed*80)>-.2):1),me&&Math.abs(L.x-so.x-10)<23&&(x.alpha*=1-.97*xr(To??Y0,L.z)*(1-fs));continue}if(L.seed!==void 0&&!L.market&&L.seed*7.31%1<.17*eo&&L.seed!==.5&&L.seed!==.3){x.alpha=0;continue}{const B=L.seed&&L.seed>.86&&!L.market?.75+.25*Math.sin(X*23+L.seed*90):1;x.alpha=Math.min(1,L.power*1.35/Go*Ut*B*(L.market?+ps*(.94+.06*Math.sin(X*5+L.seed*60)):L.seed!==void 0?Oa:1-.6*hs))}}for(const{s:x,spill:L}of T)x.alpha=Math.min(1,L.power/Go*Lt*(L.theatre?ys:1)*(.92+.08*Math.sin(X*7+L.seed*60))*(L.seed>.88?.3+.5*+(Math.sin(X*3.1+L.seed*9)>.1):1));de.clear(),qe.clear(),Ye.forEach(x=>x.list.clear());let Vt=0;const Ua=le("traffic"),Me=Math.max(Le,.5*re,.45*Et)*1,Ms=(x,L,B,W,pe,Ee=1)=>{const Se=C[Vt],uo=z[Vt];if(!Se||!uo)return;Vt++;const As=Math.cos(B),Ts=-Math.sin(B);Se.visible=uo.visible=Me>.02,Se.position.set(x+As*W/2,L+Ts*W/2),Se.rotation=Math.atan2(Ts,As),Se.width=17,Se.height=9.5,Se.alpha=.3*Me*Ee,uo.position.set(x-As*(W/2+.7),L-Ts*(W/2+.7)),uo.width=uo.height=5,uo.alpha=(.05+.26*pe)*Me*Ee};if(Ua)for(const x of u.fleet){if(x.away>0)continue;const{x:L,z:B,turn:W}=gr(x),pe=wr[x.kind],Ee=x.kind===0&&se(x.seed,9)<.42?1:x.kind===2?2:0;Ye[x.kind].list.add(L,0,B,W,x.seed%997,x.brake,Ee,Me),qe.add(L,0,B,W,pe.long/2+.35,x.kind===3?.5:1.25,.8,0),Ms(L,B,W,pe.long,x.brake,x.kind===3?.6:1),Fe&&x.v>6&&Math.abs(B)<4&&X-x0>15&&(x0=X,n(Math.sign(L)||1))}if(le("cars")&&(!qt||Mt))for(const x of qa){const L=((x.seed*37+X*x.pace)%330-90)*-x.way-60;Ye[4].list.add(x.x+Math.sin(X*.3+x.seed)*.6-12*ds,x.y+Math.sin(X*.5+x.seed)*.5+8*ds,L,x.way>0?Math.PI/2:-Math.PI/2,x.seed,.7,0,Math.max(.4,Me))}const Rt=Math.floor(X/78),N0=X-Rt*78,Ss=!ao&&le("cars")&&eo>.2&&(he===void 0||he<90)&&(_||N0<26),it=_?9:N0;if(V.forEach(x=>x.visible=Ss),A.visible=Ss&&Me>.1,P.uSpot=0,Ss){const x=Rt%2?-1:1,L=x*(62-it*5.6),B=-4+3*Math.sin(it*.4),W=25+Math.sin(it*.7),pe=B+11*Math.sin(it*.83),Ee=L-x*12+7*Math.sin(it*.57+1);Ye[4].list.add(B,W,L,x>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,Me)),V.forEach((Se,uo)=>{Se.position.set(B+(uo?5:-5),L),Se.width=Se.height=26,Se.alpha=.28*Me*+((X*2.3+uo*.5)%1>.5)}),A.position.set(pe,Ee),A.width=A.height=10,A.alpha=.62*Me,P.uSpotFrom.set([B,W-.3,L]),P.uSpotTo.set([pe,.1,Ee]),P.uSpot=Me,Fe&&g0!==Rt&&(g0=Rt,w(x>0?1:-1))}if(he!==void 0&&he>be.street&&he<be.leaves+6&&Me>.1){const{x,z:L}=So.searched(he),B=.13*Me*Math.min(1,he-be.street,be.leaves+6-he);A.visible=!0,A.position.set(x,L),A.width=A.height=14,A.alpha=B,P.uSpotFrom.set([-16,34,-20]),P.uSpotTo.set([x,.1,L]),P.uSpot=B}const co=!ao&&!A0&&he===void 0?yo:void 0,Do=le("trains")&&!(Z!==void 0&&Z>Xo.struck)&&!((B0=co==null?void 0:co.shift)!=null&&B0.rail)&&tt.trains>.03?yr(X):void 0;S.forEach(([x,L],B)=>{const W=Do?Do.way*(Do.along-B*18.2):999;if(x.visible=L.visible=Math.abs(W)<110&&Le>.05,!Do)return;const pe=Do.way>0?-38.8:-43.2;Ye[5].list.add(W,10.6,pe,Do.way>0?0:Math.PI,B,0,5,Me),x.position.set(W,pe+3),L.position.set(W,pe+6),x.width=L.width=26,x.height=L.height=16,x.alpha=.16*Le,L.alpha=.06*Le}),P.uSunColour[0]>=.05&&Q.sun(P.uSun),Pe=0;for(const x of p.people){if(St||!x.shown||se(x.seed,7)>us||(Pe++,!hi(P.uCamera,x.x,1,x.z,4)||(ao&&!A0||Z!==void 0&&Z>=ki&&Z<Xo.ends)&&Math.abs(x.x)<17.5&&Math.abs(x.z)<13.5||$r(ge,x.x,x.z)))continue;const L=x.task==="watch"&&x.v<.3?C0:0,B=L===1&&ge===void 0&&Math.hypot(x.x,x.z)<27,W=L||x.task==="watch"?!1:ie>.15?se(x.seed,21)<.84:Ce>.4?se(x.seed,21)<.3:!1,pe=.92+.17*se(x.seed,31),Ee=S0?pi(mo,se(x.seed,71),se(x.seed,73)):-1,Se=Ee>=0&&Ee===mo.winner&&!W&&!_&&!L&&x.v<.3&&Math.sin(X*.45+x.seed)>1-mo.joy;de.add(x.x,x.z,x.turn,x.phase,x.seed%997+(Ee+1)*vi,x.v,Se||L===2&&se(x.seed,61)<.7?-9.4:B?-9.3:+W,pe),qe.add(x.x,0,x.z,x.turn,W?.62:.46,W?.62:.5,.62,0)}if(To!==void 0){Pe++;const x=Math.max(0,To-4.7),L=Math.min(1,x*2),B=so.x+12.2+x*.66,W=so.z+8.3+x*1.08,pe=-1.24-1.29*br(To),Ee=Math.atan2(W-pe,so.x+10-B),Se=-Math.atan2(1.08,.66);de.add(B,W,Ee+(Se-Ee)*L,x*5,614,L*.85,0,1.72),qe.add(B,0,W,0,.46,.5,.55,0)}const nt=i0.draw({clock:X,still:_,event:le("gala")?(I0=v.gala)==null?void 0:I0.t:void 0,rain:ie,burn:Me,dt:Fe},{walkers:de,patches:qe,cars:Ye[6].list,flashes:bt,headlamps:Ms});if(Pe+=nt.people,P.uGala=nt.level,p.close(nt.level>0),N.alpha=.4*nt.light,ns=vo.draw({clock:X,still:_,burn:Me,dim:Ut,evening:yo.evening,dark:yo.dark,shift:co==null?void 0:co.shift,damage:co==null?void 0:co.damage},{walkers:de,patches:qe,flashes:bt}),Pe+=ns,bt.send(r0),P.uMend.set(vo.mend),p.avoid(vo.taken),Pe+=So.draw(he,X,Me,{walkers:de,patches:qe,headlamps:Ms},v.chaseAftermath,_),Pe+=(fe==null?void 0:fe.draw(ge,X,_,qe,le("lightning"),le("skins"),le("sculpted")))??0,go!==void 0&&xe.draw(go,lo,X,ms,qe),me){if(j.draw(me.s,lo,v.vigil,qe,me.part==="road"),Ge.uniforms.uTorn.set(j.torn),Ge.uniforms.uSeam.set(j.seam),Ge.uniforms.uVigil.set([To??Y0,ds,fs,v.vigil]),Ge.uniforms.uSpectre.set(j.shadow),me.part==="roof")for(const x of j.freed(me.s))Pe++,de.add(x.x,x.z,x.turn,x.step,x.seed,.75,0,1.72);Ge.update()}else P0?j.watch(X,qe):j==null||j.show(!1);Re.shader=me&&De?De:ke,Pe+=(ue==null?void 0:ue.draw(Z,X,_,qe,v.mended,{eye:lo,rest:at,fov:(O==null?void 0:O.fov)??(we==null?void 0:we.fov)??It},le("lightning")))??0,s0.shader=ue!=null&&ue.broken?Zt:po;const lt=Z===void 0?fe:ue;P.uHoles=(lt==null?void 0:lt.missing)??0,lt&&P.uHole.set(lt.holes),vo.hole&&!P.uHoles&&(P.uHoles=1,P.uHole.set([...vo.hole[0],0,...vo.hole[1],0]));for(let x=Vt;x<C.length;x++)C[x].visible=z[x].visible=!1;if(ps&&ie<.3)for(const{x,y:L,z:B,turn:W,seed:pe}of Sa)Pe++,de.add(x,B,W+.12*Math.sin(X*.4+pe),Math.PI,pe,0,0,Math.floor(L)*20+1.4);if(ie<.3&&!St)for(const{x,y:L,z:B,turn:W,seed:pe}of kr(X))Pe++,de.add(x,B,W,Math.PI,pe,0,0,L*20+.98);if(yo.watching){Pe++;const[x,L]=zr;de.add(x,-12.4,-Math.PI/2+.2*Math.sin(X*.19),Math.PI,377,0,0,L*20+.98)}const Lo=le("neighbours")?Mr(X,Ae,yo.day,ie):void 0;Lo&&(Pe++,de.add(Lo.x,Lo.z,Lo.turn,Lo.walking?Lo.gone*4.4:Math.PI,409,Lo.walking?.8:0,0,Yo.roof*20+.98)),v0.forEach((x,L)=>{St||(L+.5)/v0.length>eo*.95||ie>.5&&L>24||(Pe++,de.add(x.x,x.z,x.turn+.1*Math.sin(X*.23+x.seed),Math.PI,x.seed,0,0,.98),qe.add(x.x,0,x.z,0,.5,.5,.6,0))}),de.send(ko),qe.send(a0),Ye.forEach(x=>x.list.send(x.mesh)),Kt.visible=le("steam");const F0=Math.max(ie,Ce)*Math.min(1,Ze.fallLevel);wt.visible=F0>.03&&!_,wt.geometry.instanceCount=Math.max(1,Math.round(Ks*Math.min(1,F0*(Ce>ie?1:.6+.4*Ne))));for(const[x,L]of[[g,k.low],[M,k.high]])e.render({container:x.outer,target:L,clearColor:[0,0,0,0]}),L.source.updateMipmaps();yt.visible=eo>.1,yt.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*eo))),l0.visible=!O&&!ao&&(Lt>.01||nt.level>0);const{uHaze:qs}=P,ct=[qs[0],qs[1],qs[2]],Ps=le("reflections")||P.uWet>.05,Va=Zo&&!Ps;if(Ps){P.uMirror=-1,P.uSize.set([gs/2,ws/2]),q.update();for(const x of je)x.state=Ke;Qe(D,We,Ot),Qe(D,kt,Ot,!1),So.reflection.visible&&!_&&Qe(D,So.reflection,Ot,!1),F.source.updateMipmaps(),Zo=!0}else Zo&&(Qe(D,Ma,[0,0,0]),F.source.updateMipmaps(),Zo=!1);(Ps||Va)&&Q.draw(),P.uMirror=1,P.uSize.set([gs,ws]),q.update();for(const x of je)x.state=ee;Q.hang(),fe==null||fe.shade(),Qe(ae,We,ct),Qe(ae,ts,ct,!1),(ge!==void 0||Z!==void 0||go!==void 0||me||P0)&&Qe(ae,Io,ct,!1),Qe(ae,kt,ct,!1),Qe(ae,ro,ct,!1),k0(gs,ws,1+.35*Le-.12*re+(Z===void 0?0:O?1.5*Cs(Z):.55*Cs(Z)+2.4*Dr(Z)),Math.min(1,eo*(.35+.65*Le)),Le,v,O),Ao=!0},refresh(){b(),Q.refresh()},rest(){if(G.rest(),Qt.rest(),i0.rest(),So.rest(),zt=void 0,Ao=!1,++m0===ur){for(const v of[ae,D])v.resize(16,16,1);qo.resize(16,16),Q.resize(64,64),Zo=!0}},snapshot:()=>({market:Ao,marketPeople:Ao?Pe:0,marketCrew:Ao?ns:0,marketFilms:Ao?w0:0}),dispose(){Mo=!0,fe==null||fe.dispose(),ue==null||ue.dispose(),xe==null||xe.dispose(),j==null||j.dispose(),ze==null||ze.dispose(),Io.destroy({children:!0}),G.dispose(),Qt.dispose(),kt.destroy({children:!0}),ro.destroy({children:!0}),n0.destroy(!0),We.destroy({children:!0}),ts.destroy({children:!0});for(const{root:v}of[as,rs])v.destroy({children:!0});Q.dispose(),g.outer.destroy({children:!0}),h.outer.destroy({children:!0}),M.outer.destroy({children:!0}),new Set(te).forEach(v=>v.destroy()),D.destroy(),ae.destroy(),F.destroy(!0),I.destroy(!0),qo.destroy(!0),J.destroy(),Object.values(k).forEach(v=>v.destroy(!0)),i.destroy(!0),s.round.destroy(!0),s.beam.destroy(!0)}}}const dn=Object.freeze(Object.defineProperty({__proto__:null,createStreet:en},Symbol.toStringTag,{value:"Module"}));export{so as R,cn as a,un as b,E1 as g,ln as r,dn as s};
