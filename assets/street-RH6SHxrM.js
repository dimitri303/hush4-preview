const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-DysRCsey.js","./index-EzC0dx-H.js","./index-DRQP7yjf.css","./view-BLBd602u.js","./flashes-BUYiyGSQ.js","./vertices-eTNGGfKP.js","./kits-D8xSgBLU.js","./shaders-Bs5lF4pA.js","./props-Ch8XYxP5.js","./forms-BEcOCvUd.js","./wreck-CFPYXadm.js","./shaders-DeZ7xYim.js","./alien-H1DV0F3n.js","./layers-DgX3OPUa.js","./blaze-BzgQt2yy.js","./folk-xtWv_GRn.js","./stage-GdmKJcgN.js","./settle-DXpc-nky.js","./figure-Z04lDtXn.js","./presence-tlO5xTuH.js","./pit-BDpWj9RJ.js","./stage-CvvTcQE_.js","./stage-6UfJXRTu.js","./shader-DrI6nUeU.js","./copter-CCZcGq2c.js","./stage-CHp8tHem.js","./passage-Bu1YF43_.js"])))=>i.map(i=>d[i]);
import{bi as os,aa as ns,aR as Fa,eK as Da,ah as Lo,Z as Ba,a5 as Xo,eL as pa,eM as Ie,eN as Re,eO as Qo,eP as No,eQ as mt,bg as jt,eR as Yo,A as se,bh as Ga,bl as Oe,eS as vt,eT as Wa,eU as $a,eV as Ws,eW as Xa,eX as va,T as _o,D as Uo,N as ma,cw as xa,eY as ga,eZ as ja,e_ as Ya,e$ as Ka,f0 as Ja,f1 as Qa,f2 as Za,f3 as $s,bR as Te,bD as Vo,f4 as Xe,bF as er,f5 as or,f6 as tr,f7 as sr,f8 as ar,f9 as rr,bO as ir,bQ as nr,c1 as Xs,P as Qe,S as ts,fa as lr,fb as cr,fc as js,fd as It,fe as ur,J as Ko,af as $t,bH as Xt,b as no,ax as ss,ff as dr,fg as fr,aw as le,bI as xo,ag as ro,bJ as hr,aN as pr,ay as Ys,fh as vr,fi as mr,fj as xr,fk as Ks,fl as gr,ak as wr,al as br,fm as yr,fn as kr,fo as Mr,fp as zr,fq as qr,fr as Pr,fs as Sr,ft as Ar,fu as Tr,fv as Cr,fw as Er,fx as Lr,fy as Vr,fz as Or,bt as Js,bn as Ur,fA as Rr,fB as Nr,bu as _r,fC as Hr,fD as Ir,I as Fr,fE as Dr,e as Br,X as ut,fF as Gr,fG as Wr,fH as Mo,az as $r,fI as Xr,fJ as jr,fK as Yr,fL as V0,fM as Kr,aJ as Jr}from"./index-EzC0dx-H.js";import{s as Qr,k as Zr,m as ei,n as Qs,p as oi,q as ti,v as si,r as ai,A as ri}from"./view-BLBd602u.js";import{m as bt,M as V,c as je,a as wt,l as xt,q as wa,g as ii,C as Zs,e as ni,y as li,h as ci,k as ui,r as di,s as jo,n as fi,z as hi,d as pi,o as O0,p as vi,f as mi,A as xi,B as gi,i as wi,u as bi,D as yi,E as ki,F as Mi,w as U0,j as zi,G as qi}from"./vertices-eTNGGfKP.js";import{a as Pi,f as Si}from"./flashes-BUYiyGSQ.js";import{c as Ai,v as Ti,e as Ci}from"./settle-DXpc-nky.js";import{c as Ei,b as Li,p as Vi,a as Oi,s as De,l as Io,e as ba,M as gt,g as Wo}from"./shaders-Bs5lF4pA.js";const Ui=16.5,Ri=[-.36,-.62,.62],Ni=1.8,_i=8,Hi={cop:{far:[7.6,3,15],up:[.5,-.9,7]},brute:{far:[10.5,4.5,17],up:[.3,-1.4,8]}},Ii=.3,ea=-.3,Ft=.5,R0=3,oa=(e,o,l)=>[e[0]+Math.sin(o)*l,e[1],e[2]+Math.cos(o)*l],N0=([e,o,l],d)=>d<0?e+(e-o)*d:e+(l-e)*d;function Jo(e,o){let l=[0,0,0],d=0;for(let P=0;P<6;P++){const i=Qr(o-P*.06);if(!(i!=null&&i[e]))continue;const{film:p,t:r}=e==="brute"&&i.foe?i.foe:{film:i.film,t:i.t};l=ns(l,p.partAt(e,Fa.chest,r)),d++}return d?[l[0]/d,l[1]/d,l[2]/d]:void 0}function Fi(e){const o=Jo("cop",e),l=Jo("brute",e);if(!o||!l)return ea;const d=l[0]-o[0],P=l[2]-o[2];if(Math.hypot(d,P)<.5)return ea;const p=Math.atan2(-P*Math.sign(d||1),Math.abs(d));return p*Math.min(1,(Math.PI/2-Math.abs(p))/Ii)}const ta=new Map;function Di(e){let o=0,l=0;for(let d=Math.ceil((e-R0)/Ft);d*Ft<e+R0;d++){let P=ta.get(d);P===void 0&&ta.set(d,P=Fi(d*Ft));const i=1-((d*Ft-e)/R0)**2;o+=P*i,l+=i}return o/l}const Bi=4.4,sa=[.46,.9,1.4,1.9,2.4],Gi=[-1.2,-.8,-.4,0,.4,.8,1.2],Wi=(e,o)=>Math.max(...Gi.map(l=>{const[d,,P]=e(o+l);return sa.filter(i=>Zr([d,P],o+l,i)).length/sa.length*(1-(l/1.25)**2)}));function $i(e,o,{round:l,up:d,near:P}){if(e==="street"){const h=Jo("cop",o),m=Jo("brute",o),n=h&&m?os(h,m,.5):h??m??[1.2,1.9,-2],[b,,C]=oa([0,0,0],N0(Ri,l),Ui),z=b-n[0],S=C-n[2],T=Math.hypot(z,S)||1,R=Math.max(1,_i/T);return{eye:[n[0]+z*R,Ni+Math.max(0,d)*3.2,n[2]+S*R],rest:[n[0],n[1]-Math.min(0,d)*2,n[2]],fov:34-17*P}}const i=e==="first"?"cop":e==="second"?"brute":void 0,p=i&&Jo(i,o);if(!p)return;const{far:r,up:s}=Hi[i],y=h=>oa(Jo(i,h)??p,Di(h)+Math.PI*l,N0(r,-P)),[c,,f]=y(o),t=Math.max(.45,p[1]+N0(s,d));return{eye:[c,t+Math.max(0,Bi-t)*Wi(y,o),f],rest:p,fov:40}}const _0=([e,o,l],d)=>d<0?e+(e-o)*d:e+(l-e)*d;function Xi(e,o){let l=[0,0,0],d=0;for(let P=0;P<5;P++){const i=Ai(o-P*.09)[e];i&&(l=ns(l,[i.x,(i.y??0)+1.25,i.z]),d++)}return d?[l[0]/d,l[1]/d,l[2]/d]:void 0}function ji(e,o,{round:l,up:d,near:P}){if(e==="street"){const y=Da(o),c=y?[Lo.x,4.5,Lo.z]:[Lo.x,1.4,Lo.z+2],f=_0([-.42,-.72,.5],l),t=y?21:16;return{eye:[Math.sin(f)*t,1.8+Math.max(0,d)*5,Lo.z+2+Math.cos(f)*t],rest:[c[0],c[1]-Math.min(0,d)*6,c[2]],fov:(y?46:38)-18*P}}const i=e==="first"?"salazar":e==="second"?"amos":void 0,p=i&&Xi(i,o);if(!p)return;const r=Math.atan2(p[0]-Lo.x,p[2]-Lo.z)+.5+Math.PI*l,s=_0([4.6,2.2,12],-P);return{eye:[p[0]+Math.sin(r)*s,Math.max(.4,p[1]+_0([.55,-.8,6],d)),p[2]+Math.cos(r)*s],rest:ns(p,[0,.25,0]),fov:44}}const Yi=[-9,17.5,32];function Ki(e,o,l=!1){const d=Ti(e),P=Ba((e-Xo.spine)/1.2),i=d.from??Yi,p=l?0:d.shake??0,r=f=>p*.32*Math.sin(e*(47+f*9)+f*2),s=[d.x+r(0),(d.y??2.5)+r(1),d.z+r(2)],y=[d.x+i[0],(d.y??2.5)+i[1],d.z+i[2]],c=2*Math.atan(d.wide/2/Math.hypot(...i))*180/Math.PI;return{eye:os(o.eye,y,P),rest:os(o.rest,s,P),fov:o.fov+(c-o.fov)*P,near:P,tilt:(d.tilt??0)*P}}const zo=5527647,ls=1776674,Ro={x:24.5,y:10.3,z:19.5};function Ji(e){const o=[],l=[],d=[],P=[],i=[],p=[],r=[],s=(t,h)=>t+(h-t)*e(),y=t=>t[Math.floor(e()*t.length)],c=bt();return{m:c,random:e,between:s,pick:y,forget:t=>{const h=[o,l,d,P,i,p,r],m=h.map(b=>b.length),n=c.mark();t(),c.back(n),h.forEach((b,C)=>{b.length=m[C]})},lights:o,vents:l,blocks:d,guests:P,lurkers:i,counters:p,hung:r}}const Fe={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function Qi(e){const o=bt(),l=[],d=([p,r,s],y,c,f,t,h,m=0)=>{const n=e[0]-p,b=e[2]-s,C=Math.hypot(n,b),z=n/C,S=b/C,T=Math.cos(f),R=Math.sin(f),w=[S,0,-z],I=[-z*R,T,-S*R],H=[z*T,R,S*T],E=(M,A)=>[0,1,2].map(a=>[p,r,s][a]+w[a]*(M-.5)*y+I[a]*A*c+H[a]*m);for(let M=0;M<t;M++)for(let A=0;A<t;A++){const a=M/t,u=(M+1)/t,x=A/t,v=(A+1)/t,q=G=>h[0]+(h[2]-h[0])*G,N=G=>h[1]+(h[3]-h[1])*G;o.quad(E(a,x),E(u,x),E(u,v),E(a,v),[q(a),N(x),q(u),N(v)])}},P=[0,0,1,1],i=(p,r,s,y,c,f,t,h)=>o.use({kind:Fe.beam,colour:t,seed:h}).turned([p,r,s],[[y,0],[(y+c)/2,f/2],[c,f]],28);i(29.5,.1,0,1.5,6,8,16730800,.11),o.use({kind:Fe.face,colour:16734900,seed:.11,sway:2.4}),d([30.5,4,1.5],15,13.3,.5,40,P);for(let p=0;p<4;p++)o.use({kind:Fe.word,colour:5955839,seed:.13,extra:p}),d([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],p*.22);l.push({x:29,z:0,r:15,colour:16726696,power:1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:28,z:-6,r:13,colour:16726696,power:.55,seed:.11,high:!0}),i(-40,.1,0,1.6,6,9,4915160,.37),o.use({kind:Fe.hand,colour:8060902,seed:.37,sway:3.5}),d([-40,2.4,0],24,24,.42,32,P);for(let p=0;p<4;p++)o.use({kind:Fe.word,colour:16765024,seed:.41,extra:p}),d([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],p*.2);l.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),o.use({kind:Fe.chef,colour:16756832,seed:.29,sway:1.6}),d([Ro.x,Ro.y+2.6,Ro.z],9.4,10.4,.38,24,P),i(Ro.x,Ro.y+2.55,Ro.z,1.6,3.4,5,16752704,.29);{const{x:p,y:r,z:s}=pa,y=16730764;o.use({kind:Fe.beam,colour:y,seed:.52,extra:1}).turned([p,r+.7,s],[[1.5,0],[3,6],[4.6,12]],28),o.use({kind:Fe.dancer,colour:y,seed:.52}),d([p,r+2,s],11.45,14.5,.38,1,P),l.push({x:p,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:p,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let c=0;c<4;c++)o.use({kind:Fe.sky,colour:16770752,seed:c/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([p,r,s,y,c])=>{const f=[5810431,16730736,13623551,10119935][y];for(let t=0;t<5;t++)o.use({kind:Fe.word,colour:f,seed:c,extra:t}),d([p,r,s],4.2,12.1,.3,1,[y/4,1,(y+1)/4,800/1536],t*.24);l.push({x:p,z:s+2,r:12,colour:f,power:.6,seed:c})});for(const p of[0,.5]){const y=[];for(let f=0;f<=30;f++){const t=f/30,h=4.6-t*8.6,m=1.25*Math.sin(Math.PI*Math.min(1,t*.93+.055)**.62)**.85+.05,n=m*1.08,b=m*.82;y.push(Array.from({length:17},(C,z)=>{const S=z/16*Math.PI*2;return[h,Math.cos(S)*n,Math.sin(S)*b]}))}o.use({kind:Fe.koi,colour:16740400,seed:p});for(let f=0;f<30;f++)for(let t=0;t<16;t++)o.quad(y[f+1][t],y[f][t],y[f][t+1],y[f+1][t+1],[(f+1)/30,t/16,f/30,(t+1)/16]);o.use({kind:Fe.fin,colour:16751200,seed:p});const c=(f,t,h,m)=>{for(let n=0;n<6;n++){const b=(C,z,S)=>[C[0]+(z[0]-C[0])*S,C[1]+(z[1]-C[1])*S,C[2]+(z[2]-C[2])*S];o.quad(b(f,t,n/6),b(f,t,(n+1)/6),b(m,h,(n+1)/6),b(m,h,n/6),[0,n/6,1,(n+1)/6])}};c([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),c([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),c([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const f of[-1,1])c([2.4,-.35,f*.75],[1.4,-.4,f*.8],[-.4,-.7,f*3],[1.3,-.6,f*3.1])}l.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let p=0;p<18;p++)for(const r of[-1,1])o.use({kind:Fe.moth,colour:p%3?16765498:7012330,seed:p/18,extra:r}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return o.use({kind:Fe.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...o.build(),spills:l}}const Ho=12,Zi=18,ve={w:2304,h:2048,tall:768,wide:192,ticker:1920},as=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],rs=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function e1({m:e,random:o,between:l,pick:d,lights:P,vents:i,hung:p}){function r(t,h,m,n,b,C=Math.floor(o()*Ho)){const z=n*.25,S=o(),T=rs[C%12],R=C/Ho,w=[R,ve.tall/ve.h,R+1/Ho,0],I=3.1;b==="z"&&p.push({x:t,y:h,z:m,h:n,seed:S,which:C}),e.use({colour:ls}).box([t,h,m],b==="z"?[z+.16,n+.16,.3]:[.3,n+.16,z+.16]),e.use({kind:V.sign,glow:I,seed:S}),b==="z"?e.quad([t-z/2,h-n/2,m+.17],[t+z/2,h-n/2,m+.17],[t+z/2,h+n/2,m+.17],[t-z/2,h+n/2,m+.17],w):e.quad([t-.17,h-n/2,m-z/2],[t-.17,h-n/2,m+z/2],[t-.17,h+n/2,m+z/2],[t-.17,h+n/2,m-z/2],w),P.push({x:b==="z"?t:t-2,z:b==="z"?m+2:m,r:n*1.05+1.5,colour:T,power:.36,high:!0,seed:S},{x:b==="z"?t:t-3,z:b==="z"?m+3:m,r:9,colour:T,power:.28*Math.max(.15,1-h/26),seed:S})}let s=[];const y=()=>{if(!s.length){s=as.map((t,h)=>h);for(let t=s.length-1;t>0;t--){const h=Math.floor(o()*(t+1));[s[t],s[h]]=[s[h],s[t]]}}return s.pop()};function c(t,h,m){const n=y(),b=as[n],C=o(),z=4.5,S=n>13,T=(M,A,a)=>h==="z"?[M,A,a]:[a,A,M];e.use({kind:V.shop,colour:b.light||3158840,seed:n+C*.98,glow:1,extra:z}).quad(t(0,0,.1),t(z,0,.1),t(z,3.45,.1),t(0,3.45,.1),[0,0,z,3.45]),e.use({colour:d([3813418,2830390,4861738,3095094]),seed:C}).box(t(-.12,1.9,.2),T(.26,3.8,.4)).box(t(z/2,3.52,.3),T(z+.2,.16,.6));const R=Math.floor(n/3),w=n%3/3,I=(ve.tall+R*ve.wide)/ve.h,H=.22;if(e.use({kind:V.sign,glow:S?.12:2.5,seed:S?.5:C}).quad(t(.05,3.62,.34),t(z-.05,3.62,.34),t(z-.05,4.75,.34-H),t(.05,4.75,.34-H),[w,I+ve.wide/ve.h,w+1/3,I]),b.power){const[M,,A]=t(z/2,0,1.7);P.push({x:M,z:A,r:6.2,colour:b.light,power:b.power,seed:S?.5:C})}const E=(M,A,a,u)=>{for(let x=0;x<=M;x++)e.use({kind:V.lamp,colour:A[x%A.length],glow:5,extra:5,seed:x/6%1}).box(t(z*x/M,a,u),[.15,.15,.15])};if(n===0){for(let u=0;u<5;u++)e.use({kind:V.cloth,colour:9382430,sway:1,seed:o()}).quad(t(.5+u*.72,2.3,.55),t(1.16+u*.72,2.3,.55),t(1.16+u*.72,3.3,.5),t(.5+u*.72,3.3,.5));const[M,A,a]=t(z-.5,5.2,.7);i.push({x:M,y:A,z:a,size:1.7,rise:9,warm:1,market:!1}),e.use({colour:zo}).box([M,4.4,a],[.4,1.9,.4])}else if(n===1)E(14,[16765503,16727406,3528447],3.5,.65),E(14,[16727406,3528447,16765503],4.85,.3);else if(n===2)for(let M=0;M<3;M++)e.use({colour:16759088,kind:V.lamp,glow:1.6}).turned(t(.5+M%2*.5+(M===2?-.25:0),M===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(n===3||n===4){const M=n===3?16722474:2817930,A=t(z-.4,5.9,1);for(const a of[[1.7,.55],[.55,1.7]])e.use({kind:V.lamp,colour:M,glow:3.4,extra:n===3?6:0,seed:C}).box(A,h==="z"?[a[0],a[1],.3]:[.3,a[1],a[0]]);P.push({x:A[0],z:A[2],r:4.5,colour:M,power:.5,seed:C})}else if(n===6)for(let M=0;M<11;M++){const A=.4+M%4*.9+l(-.1,.1),a=Math.floor(M/4)*.72,u=t(A+(a?.3:0),a+.36,1.1+l(-.1,.15));e.use({colour:d([3878696,5592666,2500395]),seed:o()}).box(u,[.8,.68,.7],m);const x=(v,q)=>t(A+(a?.3:0)+v,a+.36+q,1.62);e.use({kind:V.shop,colour:8038655,seed:16+o()*.98,glow:1,extra:.6}).quad(x(-.3,-.22),x(.3,-.22),x(.3,.24),x(-.3,.24),[0,0,.6,.46])}else if(n===7){const M=t(z/2,6.6,1.2),A=1.25;for(let a=0;a<26;a++){const u=a/26*Math.PI*2,x=16*Math.sin(u)**3/16,v=(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))/16;e.use({kind:V.lamp,colour:16726662,glow:5.5,extra:5,seed:a/13%1}).box(h==="z"?[M[0]+x*A,M[1]+v*A,M[2]]:[M[0],M[1]+v*A,M[2]+x*A],[.2,.2,.2])}P.push({x:M[0],z:M[2],r:6,colour:16726662,power:.7,seed:C})}else if(n===8)for(let M=0;M<6;M++)e.use({colour:12109e3,seed:o()}).box(t(.6+M%3*.95,.22+Math.floor(M/3)*.4,1),T(.85,.38,.6),0).use({kind:V.goods,colour:9417924,seed:o()*.9,glow:.5}).box(t(.6+M%3*.95,.43+Math.floor(M/3)*.4,1),T(.7,.06,.46));else if(n===12){const M=t(.35,1.5,.65);e.use({kind:V.lamp,colour:16777215,glow:2,extra:7}).turned(M,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([M[0],M[1]+1.5,M[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(n===13)for(let M=0;M<3;M++)e.use({colour:4863268}).box(t(1+M*1.2,.5,1),T(1,1,.5)).use({kind:V.goods,colour:d([9058858,3824250,10127962]),seed:o()*.9,glow:.3}).box(t(1+M*1.2,1.03,1),T(.9,.1,.42))}function f(t,h,m,n){e.use({kind:V.poster,glow:1.9,seed:n,extra:1}).quad(t,h,[h[0],h[1]+m,h[2]],[t[0],t[1]+m,t[2]],[0,1,1,0]);const b=-(h[2]-t[2]),C=h[0]-t[0],z=Math.hypot(b,C)||1;e.use({colour:zo});for(let S=0;S<=4;S++){const T=S/4;e.wire([t[0]+(h[0]-t[0])*T,t[1]-.3,t[2]+(h[2]-t[2])*T],[t[0]+(h[0]-t[0])*T-C/z*0,t[1]-1.6,t[2]+(h[2]-t[2])*T],.07)}P.push({x:(t[0]+h[0])/2-b/z*-4,z:(t[2]+h[2])/2+C/z*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:r,shopFront:c,poster:f}}const o1=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function t1(e){const{m:o,random:l,between:d,pick:P,forget:i,lights:p,vents:r,blocks:s,guests:y}=e,{hanging:c,shopFront:f,poster:t}=e1(e);function h(n,b,C,z,S,T){const R=b-n,w=z-C;o.use({kind:V.roof,colour:P([4934997,5722959,4147022,5917253]),seed:l()}).quad([n,S,z],[b,S,z],[b,S,C],[n,S,C],[0,0,R,w]),o.use({colour:6973290,seed:.3});for(const M of[C+.15,z-.15])o.box([(n+b)/2,S+.45,M],[R,.9,.3]);for(const M of[n+.15,b-.15])o.box([M,S+.45,(C+z)/2],[.3,.9,w-.6]);if(T)return;const I=n+R*d(.2,.8),H=C+2.6;o.use({colour:7828076,seed:.5}).box([I,S+1.4,H],[3.2,2.8,3.2]).use({colour:2830390}).box([I,S+1.1,H+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:V.lamp}).box([I,S+2.45,H+1.7],[.5,.16,.16]),p.push({x:I,z:H+2.6,r:3.6,colour:16761466,power:.5,high:!0});const E=Math.max(1,Math.floor(w/8));for(let M=0;M<E;M++){const A=C+w*(M+.62)/E,a=Math.floor(d(2,Math.min(7,R/2)));for(let u=0;u<a;u++){const x=n+1.6+u*1.75;if(x>b-1.4)break;o.use({colour:10132638,seed:l()}).box([x,S+.65,A],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:l()}).turned([x,S+1.21,A],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([n+R*.5,S+.22,A+1.1],[R*.8,.16,.16]).box([n+R*.5,S+.22,A+1.4],[R*.8,.1,.1])}if(l()<.55){const M=b-2.6,A=z-2.8;o.use({colour:10259316,seed:l()}).turned([M,S+1.5,A],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:zo});for(const[a,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([M+a*.85,S+.75,A+u*.85],[.12,1.5,.12])}if(l()<.6){const M=n+R*.3,A=C+w*.3,a=d(4,9);o.use({colour:zo}).wire([M,S,A],[M,S+a,A],.06),o.box([M,S+a/2,A],[.12,a,.12]).use({colour:16722464,kind:V.lamp,glow:5,seed:.77,extra:2}).box([M,S+a,A],[.28,.28,.28])}if(l()<.5){const M=C+w*.5,A=n+1.5,a=Math.min(b-1.5,A+7);o.use({colour:zo}).box([A,S+1.1,M],[.08,2.2,.08]).box([a,S+1.1,M],[.08,2.2,.08]).wire([A,S+2.1,M],[a,S+2.1,M],.025);for(let u=A+.5;u<a-.6;u+=.95)o.use({colour:P([14210248,9348792,12085852,13218410,5991306]),kind:V.cloth,sway:1,extra:3}).quad([u,S+1.05,M],[u+.7,S+1.05,M],[u+.7,S+2.1,M],[u,S+2.1,M]).quad([u+.7,S+1.05,M-.02],[u,S+1.05,M-.02],[u,S+2.1,M-.02],[u+.7,S+2.1,M-.02])}l()<.5&&r.push({x:n+R*.7,y:S+1.4,z:C+w*.4,size:1.6,rise:5,warm:.1,market:!1})}function m(n,b,C,z,S,T=Math.floor(l()*4),R=!0,w=0,I=!1){const H=l(),E=P(o1);s.push({x0:n,x1:b,z0:C,z1:z,h:S});const M=(A,a)=>{const u=Math.hypot(a[0]-A[0],a[2]-A[2]);o.use({kind:V.facade,colour:E,seed:T+H*.98,glow:R?1:0,extra:u}).quad([A[0],0,A[2]],[a[0],0,a[2]],[a[0],S,a[2]],[A[0],S,A[2]],[0,0,u,S])};if(M([n+w,0,z],[b,0,z]),M([n,0,C],[n,0,z-w]),w&&M([n,0,z-w],[n+w,0,z]),M([b,0,z],[b,0,C]),M([b,0,C],[n,0,C]),w?o.use({kind:V.roof,colour:4934997,seed:.4}).quad([n+w,S,z],[b,S,z],[b,S,C],[n+w,S,C],[0,0,9,9]).quad([n,S,z-w],[n+w,S,z],[n+w,S,C],[n,S,C],[0,0,9,9]):h(n,b,C,z,S,I),T===0)for(let A=7.2;A<S-2;A+=3.2)for(const[a,u,x,v]of[[n+1,z,b-1,z],[n,C+1,n,z-1]]){const q=u===v,N=q?x-a:v-u,G=(a+x)/2,B=(u+v)/2;o.use({colour:E,seed:H}).box(q?[G,A-.1,B+.6]:[G-.6,A-.1,B],q?[N,.2,1.2]:[1.2,.2,N]),o.use({colour:9277588,seed:H}).box(q?[G,A+.5,B+1.17]:[G-1.17,A+.5,B],q?[N,1,.07]:[.07,1,N]);for(let F=1.5;F<N-1;F+=d(2.4,6)){const D=q?[a+F,A+.4,B+.7]:[G-.7,A+.4,u+F];l()<.5?o.use({colour:11053220}).box(D,[.8,.75,.8]):o.use({colour:P([13156528,9348792,12085852,5991306,13214282]),kind:V.cloth,sway:1,extra:3}).box([D[0],A+1.25,D[2]],q?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let A=4.4;A<S;A+=T===2?3.2:6.4)o.use({colour:E,seed:H}).box([(n+w+b)/2,A,z+.12],[b-n-w,.3,.3]).box([n-.12,A,(C+z-w)/2],[.3,.3,z-C-w]);if(R){if(S>14&&(z<0&&z>-30&&(c(n+w+1.3,d(9,S-7),z+1,d(6,9),"z"),b-n>12&&c(b-1.4,d(9,S-6),z+1,d(5,8),"z")),n>0))for(let A=C+2;A<z-w-1;A+=d(5,9))c(n-1.1,d(7.5,Math.min(S-5,22)),A,d(4,8),"x");if(z<0&&z>-30)for(let A=n+w+.2;A<b-4.4;A+=4.8)f((a,u,x)=>[A+a,u,z+x],"z",0);if(n>0&&n<20&&z>-30)for(let A=C+.3;A<z-w-4.4;A+=4.8)f((a,u,x)=>[n-x,u,A+a],"x",-Math.PI/2);if(S>12)for(let A=0;A<5;A++){const a=d(5.2,8.5),u=z+.22;o.use({colour:789777});let x=[n+w,a,u];for(let v=n+w+3;v<b;v+=3){const q=[v,a+d(-.35,.35),u];o.wire(x,q,.035),x=q}}o.use({colour:4014406,seed:H}).box([b-.5,S/2,z+.18],[.22,S,.22]).box([n-.18,S/2,z-w-.6],[.22,S,.22])}}m(Ie,34,-34,-Re,31,1,!0,8);{const b=[Ie-.3,8,-Re-8.1],C=[Ie+7.8,8,-Re+.4];t(b,C,5.1,0),t([b[0],8+6.4,b[2]],[C[0],8+6.4,C[2]],5.1,3),t([b[0],8+12.8,b[2]],[C[0],8+12.8,C[2]],5.1,5)}i(()=>{m(35,50,-33,-Re,22,0),m(51,66,-35,-Re,28,2)}),m(67,90,-34,-Re,19,3),m(Ie,33,-68,-48,26,3),m(34,56,-70,-48,38,1,!1),m(57,84,-70,-48,30,2,!1),m(Ie,36,-94,-69,40,2),m(37,66,-100,-72,48,1,!1),m(Ie,40,-150,-96,52,1,!1),i(()=>m(-32,-Ie,-33,-Re,24,3)),m(-47,-33,-33,-Re,32,0),m(-66,-48,-34,-Re,21,2),m(-34,-Ie,-66,-48,34,1),m(-60,-35,-68,-48,26,0,!1),m(-38,-Ie,-94,-68,30,3),m(-70,-39,-98,-70,44,2,!1),m(-44,-Ie,-150,-97,46,1,!1),m(-31,-Ie,Re,27,11,3,!1,0,!0),m(-46,-32,Re,29,14.5,0,!1),m(-32,-Ie,28,46,9,2,!1),m(-70,-47,Re,40,12,3,!1),m(Ie,32,Re,26,8.5,3,!0,0,!0),m(33,47,Re,28,13,0),m(48,70,Re,30,10,2),m(Ie,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const T of[-29.5,-18.5])for(const R of[19,26])o.use({colour:3812386}).box([T,11+1.6,R],[.14,3.2,.14]);for(let T=0;T<=4;T++){const R=19+7*T/4;for(let w=0;w<=12;w++){const I=w/12,H=.55*Math.sin(I*Math.PI);o.use({colour:16758629,glow:5,kind:V.lamp,seed:l(),sway:.4}).turned([-29.5+(-18.5- -29.5)*I,11+3.05-H,R],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:ls}).wire([-29.5,11+3.2,R],[(-29.5+-18.5)/2,11+2.68,R],.015).wire([(-29.5+-18.5)/2,11+2.68,R],[-18.5,11+3.2,R],.015)}for(let T=0;T<6;T++){const R=-27.9+T%3*3.9,w=19+1.8+Math.floor(T/3)*3.4;o.use({colour:9067064}).turned([R,11+.8,w],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([R,11+.5,w],[.1,.7,.1]);for(const I of[-1,1])o.use({colour:3025452}).box([R+I*.85,11+.45,w],[.42,.5,.42]);for(const I of[-1,1])l()<.8&&y.push({x:R+I*.8,y:11+.2,z:w+d(-.3,.3),turn:I>0?Math.PI:0,seed:Math.floor(l()*900)});o.use({colour:16765066,glow:4,kind:V.lamp}).box([R,11+.95,w],[.1,.14,.1])}p.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function s1({m:e,random:o,between:l,pick:d,lights:P}){{for(const[s,y]of[[-130,-2.8],[-2.79,6.39],[6.4,16.19],[16.2,130]]){const c=(s+y)/2,f=y-s;e.use({colour:7171955,seed:.6}).box([c,10.4-.6,-41],[f,1.3,9]).use({colour:8619658}).box([c,10.4+.55,-41+4.4],[f,1,.22]).box([c,10.4+.55,-41-4.4],[f,1,.22]),e.use({colour:10264485,kind:V.gloss});for(const t of[-2.9,-1.5,1.5,2.9])e.box([c,10.4+.12,-41+t],[f,.12,.1])}for(let s=-96;s<=96;s+=16)e.use({colour:7171955,seed:.6}).box([s,4.57,-41],[1.7,9.14,2.4]),e.use({colour:zo}).box([s+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([s+8,10.4+5,-41],[.14,.14,8.6]);for(let s=-14;s<=14;s+=7)e.use({colour:16769712,glow:4,kind:V.lamp}).box([s,10.4-1.32,-41+3.6],[1.6,.1,.2]),P.push({x:s,z:-39,r:7,colour:16765338,power:.6})}const i=(p,r,s,y,c=!0)=>{const f=o();e.use({colour:3948614}).box([p,3.6,r],[.16,7.2,.16]).box([p+s*.9,7.15,r+y*.9],[Math.abs(s)*1.9+.1,.1,Math.abs(y)*1.9+.1]),e.use({colour:c?16767400:13624575,glow:6,kind:V.lamp,extra:8,seed:f}).box([p+s*1.6,7.05,r+y*1.6],[Math.abs(s)*.7+.28,.09,Math.abs(y)*.7+.28]),P.push({x:p+s*2,z:r+y*2,r:11,colour:c?16763276:11850495,power:.62,seed:f,pole:!0})};for(const p of[-84,-66,-50,-30,-18,18,30,42])for(const r of[-1,1])i(r*(No+.5),p,-r,0);for(const p of[-60,-44,-28,28,44,60])for(const r of[-1,1])i(p,r*(mt+.4),0,-r,!1);for(const[p,r]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const s=p*(No+.7),y=r*(mt+.7);e.use({colour:3159098}).box([s,3,y],[.18,6,.18]).box([s-p*1.8,5.9,y],[3.6,.12,.12]).box([s,5.4,y-r*1.2],[.12,.12,2.4]),e.use({colour:1316378}).box([s-p*3,5.9,y],[1.35,.46,.3]).box([s,5.4,y-r*2.1],[.3,.46,1.35]).box([s,2.9,y],[.4,.8,.4]),P.push({x:p*5.5,z:r*4.6,r:13,colour:16767144,power:.62});for(let c=0;c<3;c++)e.use({kind:V.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:10+c}).box([s-p*3+(c-1)*.42,6,y],[.34,.36,.36]),e.use({kind:V.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:13+c}).box([s,5.5,y-r*2.1+(c-1)*.42],[.36,.36,.34]);for(let c=0;c<2;c++)e.use({kind:V.lamp,colour:[2490288,16723748][c],glow:7,extra:16+c}).box([s,2.7+c*.36,y],[.44,.3,.44])}e.use({colour:789777});for(const p of[18,-18])for(let r=0;r<3;r++){let s=[p,8.4+r*.5,46];for(const y of[30,14,-14,-30]){const c=[p,8.4+r*.5,y],f=[p,7.8+r*.5,(s[2]+y)/2];e.wire(s,f,.03).wire(f,c,.03),s=c}}for(const p of[-90,-78,-60,-26,24,36])for(const r of[-1,1]){const s=r*(No+1.3),y=l(4.2,5.6);e.use({colour:3877922}).box([s,y*.35,p],[.24,y*.7,.24]).use({colour:2762274}).box([s,.06,p],[1.5,.1,1.5]);for(let c=0;c<9;c++){const f=c*2.4,t=l(.2,1.1),h=l(.75,1.25);e.use({kind:V.leaf,colour:d([5008188,6060606,4020794]),seed:o(),sway:.7}).turned([s+Math.cos(f)*t,y*.6+l(0,1.6),p+Math.sin(f)*t],[[.05,-h],[h*.8,-h*.55],[h,0],[h*.75,h*.55],[.03,h*.95]],7)}}}function a1({m:e,random:o,between:l,pick:d,lights:P,vents:i,lurkers:p,forget:r}){const s=(c,f)=>f<0&&f>-14&&Math.abs(c-jt.mid)<jt.half+.6;for(const[c,f,t]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let h=0;h<2;h++){const m=c+(t?0:h*1.15),n=f+(t?h*1.15:0);e.use({colour:h?13225684:11545130}).box([m,.95,n],[1.05,1.9,.8]).use({colour:h?12576511:16773336,glow:3,kind:V.goods,seed:40+h}).quad([m-.45,.7,n+.42],[m+.45,.7,n+.42],[m+.45,1.75,n+.42],[m-.45,1.75,n+.42],[0,0,2.4,1.6]),P.push({x:m,z:n+1.3,r:3.6,colour:14085375,power:.7})}for(let c=0;c<14;c++){const f=(c%2?1:-1)*(No+.9),t=c<7?-36+c*.75:20+c*.75;e.use({colour:d([10104880,3359311,11580600])}).box([f,.55,t],[1.5,.06,.06]).use({colour:1118742});for(const h of[-.55,.55])e.box([f+h,.33,t],[.62,.62,.05])}for(const[c,f]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])i.push({x:c,y:.1,z:f,size:2,rise:8,warm:0,market:!1});const y=(c,f)=>{for(let t=0;t<7;t++){const h=l(.28,.55);e.use({colour:d([1052948,1381916,1845794,2302762]),kind:t%3?V.gloss:V.plain,extra:24,seed:o()}).turned([c+l(-.9,.9),0,f+l(-.5,.5)],[[h*.8,0],[h,h*.4],[h*.8,h],[h*.2,h*1.3],[.08,h*1.6]],7)}for(let t=0;t<3;t++)e.use({colour:d([8018741,7033142]),extra:24,seed:o()}).box([c+l(-1.2,1.2),.2,f+l(-.7,.7)],[l(.5,.9),.4,l(.4,.7)],o()*3)};for(const[c,f]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])(s(c,f)?r:t=>t())(()=>y(c,f));for(const[c,f]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){e.use({colour:4860956,extra:24,seed:.1}).turned([c,0,f],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),e.use({kind:V.lamp,colour:16742944,glow:9,extra:9,seed:o()}).turned([c,.8,f],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),P.push({x:c,z:f,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),i.push({x:c,y:1.6,z:f,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let t=0;t<4;t++){const h=t*1.7+o(),m=l(1,1.4);p.push({x:c+Math.cos(h)*m,y:0,z:f+Math.sin(h)*m,turn:Math.PI-h+Math.PI*2,seed:Math.floor(o()*900)})}}for(let c=0;c<26;c++){const f=c%2,t=f?l(19,68):l(-60,-19),h={x:t,y:0,z:-12.35,turn:-Math.PI/2+l(-.7,.7),seed:Math.floor(o()*900)};(t>0?!s(t,h.z):t<Qo.x0-1)&&p.push(h)}for(const[c,f]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])s(c,f)||i.push({x:c,y:.2,z:f,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:c,y:f,z:t}=Ro;for(const[h,m]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.use({colour:2829876}).box([c+h*2,f-.9,t+m*2],[.3,1.8,.3]).wire([c+h*2,f-1.8,t+m*2],[c-h*2,f,t+m*2],.05);e.use({colour:1921352,kind:V.gloss,extra:3}).turned([c,f,t],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([c,f+2,t],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),e.use({kind:V.ticker,colour:16753962,glow:5}).turned([c,f+.4,t],[[3.62,0],[3.62,1.6]],48),e.use({kind:V.lamp,colour:16760944,glow:3,extra:0}).turned([c,f+2.5,t],[[1.9,0],[1.9,.08],[1.6,.1]],30),P.push({x:c-3,z:t+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function r1({m:e,random:o,between:l,pick:d,forget:P,lights:i,vents:p,counters:r}){function s(t,h,m,n,b){const C={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[n],z=Math.cos(C),S=Math.sin(C),T=(E,M,A)=>[t+E*z+A*S,M,h-E*S+A*z],R=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][b%7],w=m/2;e.use({colour:5914412,seed:.2}).box(T(0,.5,.55),[m*.94,1,.7],C).use({colour:3352095}).box(T(0,.9,-.95),[m*.94,1.8,.16],C);for(const E of[-w,w])for(const M of[-1,1])e.use({colour:2893346}).box(T(E*.97,1.3,M),[.09,2.6,.09],C);e.use({kind:V.goods,colour:d([14251819,13187374,14201404,9416255,14727562]),seed:b+o()*.9,glow:.7}).quad(T(-w*.92,1.03,.88),T(w*.92,1.03,.88),T(w*.92,1.03,.22),T(-w*.92,1.03,.22),[0,0,m,.66]),e.use({kind:V.cloth,colour:R,seed:o(),sway:.35,extra:1}).quad(T(-w*1.06,2.35,1.5),T(w*1.06,2.35,1.5),T(w*1.06,3.02,0),T(-w*1.06,3.02,0),[0,0,m,1]).quad(T(w*1.06,2.5,-1.25),T(-w*1.06,2.5,-1.25),T(-w*1.06,3.02,0),T(w*1.06,3.02,0),[0,0,m,1]),e.use({kind:V.cloth,colour:R,seed:o(),sway:1,extra:1}).quad(T(-w*1.06,1.98,1.52),T(w*1.06,1.98,1.52),T(w*1.06,2.36,1.5),T(-w*1.06,2.36,1.5),[0,0,m,.3]),e.use({colour:16764810,glow:6,kind:V.lamp,extra:3,seed:o()}).box(T(0,2.2,.75),[m*.7,.07,.09],C);for(const E of[-w,w])e.use({colour:b%3?16730662:16756816,glow:3.6,kind:V.lamp,extra:3,seed:o(),sway:1}).turned(T(E*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[I,,H]=T(0,0,1.3);if(i.push({x:I,z:H,r:5.2,colour:b%3?16751178:16757860,power:1.5,market:!0,seed:o()}),b%2===0){const[E,,M]=T(l(-w*.5,w*.5),0,.4);p.push({x:E,y:1.6,z:M,size:1.5,rise:8,warm:1,market:!0}),e.use({colour:16734748,glow:3.4,kind:V.lamp,extra:4,seed:o()}).box([E,1.06,M],[.7,.06,.4],C)}for(let E=0;E<3;E++)if(o()<.6){const M=T(-w*.7+E*w*.7,.24,1.75);e.use({colour:d([11549230,3108782,13676608])}).turned([M[0],0,M[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const E=T(w+.55,.3,-.5);e.use({colour:d([8018741,4156298])}).box(E,[.7,.6,.5],C+l(-.3,.3)).use({colour:d([13187374,9416255,14251819]),kind:V.goods,seed:o()}).box([E[0],.62,E[2]],[.58,.08,.4],C)}for(const E of[-.3,.3]){const[M,,A]=T(E*m,0,2.2);r.push([M,A,C+Math.PI/2+Math.PI])}}const y=t=>Math.abs(t-jt.mid)<17,c=t=>t();let f=0;for(let t=-20;t>-37;t-=5)t<-28&&s(15.2,t,3.9,"left",f),s(-15.2,t,3.9,"right",f++);for(let t=17;t<42;t+=5)f++,t%3===1&&s(13.6,t,3.9,"left",f),s(-15.2,t,3.9,"right",f++);for(let t=22;t<62;t+=5.2)f++,f%3===0&&(y(t)?P:c)(()=>s(t,-9.9,4.1,"near",f)),s(t+1.4,11.6,4.1,"far",f++);for(let t=-22;t>-62;t-=5.2)f++,f%3===0&&(t>Qo.x0-2.5?P:c)(()=>s(t,-9.9,4.1,"near",f)),s(t-1,11.6,4.1,"far",f++);for(let t=-58;t<=58;t+=7.4)if(Math.abs(t)>17){e.use({colour:ls});const h=+(t>Qo.x0&&t<Qo.x1);for(let m=h;m<8;m++){const n=z=>6.6-1.5*Math.sin(z*Math.PI),b=m/8,C=(m+1)/8;e.wire([t,n(b),-12.5+25*b],[t,n(C),-12.5+25*C],.02)}for(let m=1;m<12;m++){const n=m/12,b=-12.5+25*n;(m<=h?P:c)(()=>e.use({colour:(m+Math.round(t))%3?16732456:16759648,glow:3.4,kind:V.lamp,extra:3,seed:o(),sway:1}).turned([t,6-1.5*Math.sin(n*Math.PI),b],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}i.push({x:t,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:t,z:5,r:9,colour:16744512,power:.5,market:!0})}}const Je={x:-47,z:-13,cell:3.2,ground:4.4,left:.32,wide:2.56,foot:.19,tall:2.18},H0=[[3,6],[2,7],[1,5],[2,8],[3,8]],i1=[16726570,16761146,3858282,3837183,16734896];function n1({m:e,lights:o}){const l=([y,c])=>({x:Je.x+Je.cell*y+Je.left,y:Je.ground+Je.cell*c+Je.foot});H0.forEach((y,c)=>{const{x:f,y:t}=l(y),h=Je.z+.05,{wide:m,tall:n}=Je;e.use({kind:V.home,seed:c,extra:m}).quad([f,t,h],[f+m,t,h],[f+m,t+n,h],[f,t+n,h],[0,0,m,n]),e.use({colour:3814188}).box([f+m/2,t-.06,h+.1],[m+.2,.1,.3])});const{x:d,y:P}=l(H0[3]),i=l(H0[4]).x+Je.wide,p=P+Je.tall+.12,r=Je.z+.16,s=34;for(let y=0;y<=s;y++)e.use({kind:V.home,colour:i1[y%5],glow:4,seed:6,extra:y/6%1}).box([d+(i-d)*y/s,p-.16*Math.abs(Math.sin(y/s*Math.PI*4)),r],[.11,.13,.11]);l1(e),o.push({x:(Yo.x0+Yo.x1)/2,z:(Yo.z0+Yo.z1)/2,r:7,colour:15771903,power:.55,high:!0,garden:!0})}function l1(e){const{x0:o,x1:l,z0:d,z1:P,roof:i,beds:p}=Yo,r=i+1.7,s=i+2.7,y=(d+P)/2,c={kind:V.home,seed:5},f={colour:14212312},t=(h,m,n)=>e.use(c).quad(h,m,[m[0],n,m[2]],[h[0],n,h[2]]);t([o,i,P],[l,i,P],r),t([l,i,d],[o,i,d],r),t([o,i,d],[o,i,P],r),t([l,i,P],[l,i,d],r),e.quad([o,r,P],[l,r,P],[l,s,y],[o,s,y]).quad([l,r,d],[o,r,d],[o,s,y],[l,s,y]),e.quad([o,r,d],[o,r,P],[o,s,y],[o,s,y]).quad([l,r,P],[l,r,d],[l,s,y],[l,s,y]),e.use(f).box([(o+l)/2,s,y],[l-o+.2,.1,.12]);for(const h of[d,P])e.box([(o+l)/2,r,h],[l-o+.1,.09,.09]).box([(o+l)/2,i+.16,h],[l-o+.1,.32,.1]);for(let h=0;h<=5;h++){const m=o+(l-o)*h/5;for(const n of[d,P])e.box([m,i+.85,n],[.07,1.7,.07]).wire([m,r+.03,n],[m,s+.03,y],.035)}for(const h of[o,l])e.wire([h,i+.02,y],[h,s,y],.035);p.forEach(([h,m],n)=>{e.use({colour:7033142}).box([h,i+.28,m],[2.3,.56,1.2]).use({colour:2102799}).box([h,i+.55,m],[2.1,.06,1]);for(let b=0;b<8;b++)e.use({kind:V.leaf,colour:[6064702,8034888,4156998,9067114][(n+(b>>2))%4],seed:(n*8+b)*.083%1,sway:.15}).turned([h-.84+b%4*.56,i+.58,m+(b<4?-.24:.24)],[[.16,0],[.25,.16],[.17,.34+.07*(b*3%4)],[.02,.46+.07*(b*3%4)]],7)}),e.use({colour:3824250}).turned([o-.7,i,P-.5],[[.4,0],[.42,1],[.36,1]],12)}const c1=1906453,u1=3881536,d1=2303790,dt=6033932,ft=7031330,I0=16718344,F0=16742944,f1=28,D0=29,h1=30;function p1({m:e,lights:o,vents:l,blocks:d}){const{x0:P,x1:i,z0:p,z1:r,mid:s,half:y,deck:c}=jt,f=s-y,t=s+y,h=(a=.4)=>e.use({colour:c1,seed:a}),m=(a=.5)=>e.use({colour:u1,seed:a}),n=(a,u,x=f1)=>e.use({kind:V.lamp,colour:a,glow:u,extra:x});d.push({x0:P,x1:f,z0:p,z1:r,h:8},{x0:f,x1:t,z0:p,z1:r,h:c},{x0:t,x1:i,z0:p,z1:r,h:8},{x0:s-6,x1:s+6,z0:p,z1:-24,h:25});const b=(a,u,x,v,q,N,G,B)=>{const X=[],$=u-a+G*2,W=v-x+G*2;for(let K=0;K<=7;K++){const L=K/7,_=L*B,j=q+N*L**1.9,Y=[],ae=(ce,Ze,We,lo)=>{for(let $e=0;$e<14;$e++){const Fo=$e/14,Ce=Math.abs(Fo*2-1),yt=.95*(1-L)**2*Ce**5;Y.push([ce+(We-ce)*Fo,j+yt,Ze+(lo-Ze)*Fo])}},ue=a-G+Math.min(_,$/2-.05),me=u+G-Math.min(_,$/2-.05),de=x-G+Math.min(_,W/2-.05),ye=v+G-Math.min(_,W/2-.05);ae(ue,ye,me,ye),ae(me,ye,me,de),ae(me,de,ue,de),ae(ue,de,ue,ye),Y.push(Y[0]),X.push(Y)}e.use({kind:V.gloss,colour:d1,seed:.3}).skin(X,void 0,!0);for(let K=0;K<4;K++){const L=Math.round((K%2?W:$)/.62);e.use({colour:2961978,seed:.6});for(let _=1;_<L;_++){const j=Y=>{const ae=X[Y],ue=K*14+_/L*14,me=Math.floor(ue),de=ae[me],ye=ae[me+1],ce=ue-me;return[de[0]+(ye[0]-de[0])*ce,de[1]+(ye[1]-de[1])*ce+.05,de[2]+(ye[2]-de[2])*ce]};for(let Y=0;Y<7;Y+=2)e.wire(j(Y),j(Math.min(7,Y+2)),.055)}}const ne=X[0];e.use({kind:V.gloss,colour:ft});for(let K=1;K<ne.length;K++)e.wire(ne[K-1],ne[K],.09);e.use({colour:1182988,seed:.2}).box([(a+u)/2,q-.12,(x+v)/2],[$-.5,.2,W-.5]),e.use({colour:dt,seed:.4});for(let K=a+.5;K<=u-.4;K+=1.02)e.box([K,q-.38,v+G*.4],[.3,.34,G*1.1])},C=(a,u,x,v,q)=>{const N=(B,F)=>{for(let D=0;D<48;D++){const X=D/48*Math.PI*2,$=(D+1)/48*Math.PI*2,W=(ne,K)=>[a+Math.cos(ne)*K,u+Math.sin(ne)*K,x];e.quad(W(X,B+F),W($,B+F),W($,B-F),W(X,B-F)).quad(W(X,B-F),W($,B-F),W($,B+F),W(X,B+F))}};N(v,q),N(v*.78,q*.6),N(v*.22,q*.8);const G=(B,F)=>[a+Math.sin(B/7*Math.PI*2)*F,u+Math.cos(B/7*Math.PI*2)*F];for(let B=0;B<7;B++){const[F,D]=G(B,v*.78),[X,$]=G(B+3,v*.78),W=Math.hypot(X-F,$-D),ne=-($-D)/W*q*.7,K=(X-F)/W*q*.7;e.quad([F-ne,D-K,x],[F+ne,D+K,x],[X+ne,$+K,x],[X-ne,$-K,x]).quad([F+ne,D+K,x],[F-ne,D-K,x],[X-ne,$-K,x],[X+ne,$+K,x])}},z=(a,u,x,v)=>{const q=v/4;m(.3).box([a,x-.1,u],[1.7*q,.5,1.7*q]),e.use({colour:5000020,seed:.7}).turned([a,x+.1,u],[[.72*q,0],[.66*q,.9*q],[.52*q,2*q],[.6*q,2.72*q],[.5*q,3.02*q],[.25*q,3.15*q]],14);const N=[];for(let G=0;G<=6;G++){const B=G/6,F=[];for(let D=0;D<=12;D++){const X=D/12*Math.PI*2,$=(.36*Math.sqrt(1-(B*.96)**2)+.02)*q;F.push([a+Math.cos(X)*$,x+(3+B*.98)*q,u+.26*q-B*.12*q+Math.sin(-X)*$*1.1])}N.push(F)}e.skin(N,void 0,!0),e.use({colour:328709}).box([a,x+3.34*q,u+.6*q],[.34*q,.5*q,.12*q]),e.use({colour:5921123,seed:.2}).box([a,x+2.16*q,u+.58*q],[.7*q,.26*q,.5*q]),n(F0,5,9).turned([a,x+2.3*q,u+.66*q],[[.09*q,0],[.12*q,.1*q],[.05*q,.28*q],[.005,.42*q]],7)},S=(a,u,x,v)=>{e.use({kind:V.gloss,colour:2827296}).turned([a,u,x],[[.34*v,0],[.1*v,.15*v],[.09*v,.9*v],[.5*v,1.15*v],[.58*v,1.45*v],[.42*v,1.42*v]],12),n(16726536,5,9).turned([a,u+1.36*v,x],[[.44*v,0],[.36*v,.12*v],[.01,.2*v]],9);for(let q=0;q<9;q++){const N=q*2.4,G=(q?.1+.2*se(q,a):0)*v,B=(.95-G*1.3+.35*se(q,x+3))*v,F=(.13+.05*se(q,5))*v,D=.16*(se(q,8)-.5),X=[];for(let $=0;$<=6;$++){const W=$/6,ne=F*Math.sin(Math.PI*(.22+.78*W)**.8)+.004,K=D*W+.05*v*Math.sin(W*5+q);X.push(Array.from({length:7},(L,_)=>{const j=_/6*Math.PI*2;return[a+Math.cos(N)*G*(1-.5*W)+K+Math.cos(j)*ne,u+1.4*v+B*W,x+Math.sin(N)*G*(1-.5*W)+Math.sin(j)*ne]}))}n(q%3?16738836:16754746,q%3?5:7,9).skin(X,void 0,!0)}l.push({x:a,y:u+2.4*v,z:x,size:1.1,rise:8,warm:1,market:!1})};h(.2).box([s,12,r-.15],[y*2,8,.3]),h(.25).box([f+.15,c/2,(p+r)/2],[.3,c,r-p]).box([t-.15,c/2,(p+r)/2],[.3,c,r-p]).box([s,c/2,p+.15],[y*2,c,.3]),e.use({kind:V.roof,colour:2894640,seed:.3}).quad([f,c,r],[t,c,r],[t,c,p],[f,c,p],[0,0,y*2,r-p]),m(.35).box([s,c+.45,r-.15],[y*2,.9,.3]).box([f+.15,c+.45,(p+r)/2],[.3,.9,r-p-.6]).box([t-.15,c+.45,(p+r)/2],[.3,.9,r-p-.6]);for(const a of[f+.25,s-7.2,s-4.3,s+4.3,s+7.2,t-.25])e.use({colour:985866,seed:.6}).box([a,12,r+.07],[.42,8,.16]);for(const a of[8.7,15.7])e.use({colour:dt,seed:.5}).box([s,a,r+.09],[y*2,.34,.2]);for(const a of[-1,1])for(const[u,x]of[[5.75,1.5],[8.8,1.9]]){e.use({kind:V.cloth,colour:6949896,seed:.3,extra:3}).quad([s+a*u-x/2,9.2,r+.2],[s+a*u+x/2,9.2,r+.2],[s+a*u+x/2,15.3,r+.2],[s+a*u-x/2,15.3,r+.2]),n(16726548,.9),C(s+a*u,13.1,r+.24,x*.36,.035),n(16726548,.5);for(let v=0;v<4;v++)e.box([s+a*u,11.6-v*.55,r+.22],[.1+.3*se(v,u),.07,.02]).box([s+a*u+.18*(v%2?1:-1),11.34-v*.55,r+.22],[.07,.3,.02])}{const{x:a,y:u,r:x}=Ga,v=[];for(let q=0;q<=40;q++){const N=q/40*Math.PI*2;v.push([a+Math.cos(N)*x,u+Math.sin(N)*x,r+.05])}n(I0,2.1);for(let q=0;q<40;q+=1)e.quad(v[q],v[q+1],[a,u,r+.05],[a,u,r+.05]);e.use({colour:657158}),C(a,u,r+.12,x*.93,.085),e.use({kind:V.gloss,colour:ft});for(let q=0;q<40;q++){const N=(G,B,F)=>[a+(G[0]-a)*B,u+(G[1]-u)*B,F];e.quad(N(v[q],1.1,r+.2),N(v[q+1],1.1,r+.2),N(v[q+1],.98,r+.2),N(v[q],.98,r+.2)).quad(N(v[q],.98,r+.2),N(v[q+1],.98,r+.2),N(v[q+1],1.1,r+.2),N(v[q],1.1,r+.2))}o.push({x:a,z:r+3.5,r:11,colour:I0,power:1.1,high:!0},{x:a,z:-8,r:9,colour:I0,power:.8})}const{low:T,high:R,z:w,steps:I,rise:H,run:E,foot:M}=Oe,A=4.1;m(.45).box([s-(A+y)/2,T/2,(r+w)/2+.2],[y-A,T,r-w+.4]).box([s+(A+y)/2,T/2,(r+w)/2+.2],[y-A,T,r-w+.4]);for(let a=0;a<I;a++)m(.3+.05*(a%3)).box([s,(a+1)*H/2,(M-a*E+w)/2],[A*2,(a+1)*H,M-a*E-w]);h(.15).box([s-(Oe.half+y)/2,(T+8)/2,w-.15],[y-Oe.half,8-T,.3]).box([s+(Oe.half+y)/2,(T+8)/2,w-.15],[y-Oe.half,8-T,.3]).box([s,(R+8)/2,w-.15],[Oe.half*2,8-R,.3]),e.use({colour:dt,seed:.5}).box([s,R+.2,w+.06],[Oe.half*2+.9,.42,.24]).box([s-Oe.half-.2,(T+R)/2,w+.06],[.42,R-T,.24]).box([s+Oe.half+.2,(T+R)/2,w+.06],[.42,R-T,.24]),e.use({kind:V.lamp,colour:16777215,glow:1,extra:h1}).quad([s-Oe.half,T,w-.3],[s+Oe.half,T,w-.3],[s+Oe.half,R,w-.3],[s-Oe.half,R,w-.3]);for(const a of[-1,1]){const u=s+a*Oe.half/2;e.use({colour:2757649,seed:.5,extra:D0}).box([u,(T+R)/2,w-.1],[Oe.half,R-T,.14]);for(let x=0;x<6;x++)e.use({kind:V.gloss,colour:ft,extra:D0}).box([u,T+.35+x*.94,w],[Oe.half-.2,.09,.06]);e.use({kind:V.gloss,colour:ft,extra:D0}).box([s+a*.22,4,w+.05],[.14,.9,.12])}for(const a of[-1,1]){for(const u of[4.75,7.6,y-.4])e.use({kind:V.gloss,colour:dt,seed:.4}).turned([s+a*u,T,r-.45],[[.46,0],[.46,.3],[.34,.4],[.32,6],[.46,6.2],[.46,6.5]],14);z(s+a*6.15,r-1.2,T+.2,3.9),S(s+a*4.75,0,r+1,1.05),o.push({x:s+a*4.6,z:r+1.6,r:6.5,colour:F0,power:1.5},{x:s+a*6,z:r+1,r:8,colour:16734752,power:.8,high:!0});for(let u=0;u<3;u++){const x=s+a*(3.2+u*2.4);e.use({colour:789777}).wire([x,7.6,r+.9],[x,6.9,r+.9],.02),n(16725008,2.6,23).turned([x,6.1,r+.9],[[.12,0],[.3,.12],[.34,.4],[.3,.68],[.12,.8]],10)}}h(.5).box([s,7.9,(r+w)/2],[y*2,.3,r-w]),b(f,t,r-1.2,r,8.05,.62,2.1,1.9);for(const[a,u]of[[P,f],[t,i]]){const x=(a+u)/2,v=u-a;m(.6).box([x,.8,(p+r)/2],[v,1.6,r-p]),h(.45).box([x,4,(p+r)/2],[v,5,r-p-.3]),e.use({colour:dt,seed:.4}).box([x,1.75,r],[v,.28,.3]).box([x,6.3,r],[v,.3,.3]),n(16726548,1.2);for(let q=0;q<20;q++){const N=G=>[x+Math.cos(G/20*Math.PI*2)*.85,4.1+Math.sin(G/20*Math.PI*2)*.85,r+.02];e.quad(N(q),N(q+1),[x,4.1,r+.02],[x,4.1,r+.02])}e.use({colour:657158}),C(x,4.1,r+.06,.8,.035),b(a+.2,u-.2,p+.5,r-.1,6.8,2.3,1.2,v/2+1.1)}h(.3).box([s,c+3.4,-28.2],[11,6.8,8]);for(let a=-3;a<=3;a++)n(16726548,.9).box([s+a*1.5,c+3.6,-24.18],[.34,3.4,.04]),e.use({colour:985866}).box([s+a*1.5+.75,c+3.4,-24.14],[.3,6.4,.16]);b(s-5.5,s+5.5,-32.2,-24.2,c+6.9,3.6,2.2,5.4),e.use({kind:V.gloss,colour:ft}).turned([s,c+10.2,-28.2],[[.5,0],[.2,.6],[.34,.9],[.12,1.4],[.24,1.7],[.02,4.4]],12);for(const a of[-1,1])S(s+a*7.9,c,-21.5,.95);for(const a of[-1,1])o.push({x:s+a*7.9,z:-20.8,r:6,colour:F0,power:.5,high:!0})}const v1=7628634,$o=9865329,Dt=9070132,aa=16760424,ra=16751164,B0=16732030,ia=27;function m1({m:e,lights:o,vents:l,blocks:d}){const{x0:P,x1:i,z0:p,z1:r,door:s}=Qo,y=8,c=r-5.5,f=(a=v1,u=.4)=>e.use({colour:a,seed:u}),t=(a,u,x=1.5,v=aa)=>e.use({kind:V.lamp,colour:v,glow:x}).box(a,u);d.push({x0:P,x1:i,z0:p,z1:c,h:14.5},{x0:P,x1:i,z0:c,z1:r,h:15.5},{x0:s-4.7,x1:s+4.7,z0:c,z1:r,h:18.5},{x0:P+2,x1:i-2,z0:p,z1:p+5,h:19.5});const h=(a,u,x,v,q,N,G=ra)=>{e.use({colour:1511951,seed:.1}).box([a,(u+x)/2,q],[v+.08,x-u,.1]);for(let B=u+N/2,F=0;B<x;B+=N,F++){const D=se(Math.round(a*100),F);e.use({kind:V.lamp,colour:G,glow:D<.14?.05:.22+.42*D*(1.25-.5*(B-u)/(x-u))}).box([a,B,q+.05],[v,N-.13,.06])}},m=[[y,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[a,u,x]of m){const v=5.5+x,q=r+x-v/2;f().box([s,u/2,q],[a*2,u,v]),f($o,.7).box([s,u+.2,q+.1],[a*2+.5,.4,v+.3]).box([s,u-1,q+.08],[a*2+.16,.22,v+.1]),e.use({colour:4867648,kind:V.roof,seed:.3}).quad([s-a+.4,u+.42,r+x-.3],[s+a-.4,u+.42,r+x-.3],[s+a-.4,u+.42,c+.4],[s-a+.4,u+.42,c+.4],[0,0,a*2,5]),t([s,u+.06,r+x+.3],[a*2+.5,.09,.08])}for(const a of[-1,1]){for(let u=0;u<4;u++){const x=s+a*(4.95+u*1);f($o,.6).box([x,10.6,r+.28],[.26,10.4,.56]).box([x,15.95,r+.28],[.34,.5,.66]),u!==3&&h(x+a*.5,7.2,14.4,.5,r+.03,1.2)}for(const u of[2.75,4.45])f($o,.6).box([s+a*u,12.6,r+.75],[.3,13,.6]).box([s+a*u,19.3,r+.75],[.4,.6,.7]);h(s+a*3.6,7.4,16.8,.9,r+.48,1.34),o.push({x:s+a*6.2,z:r+1.6,r:7,colour:16754002,power:.8,high:!0}),e.use({colour:Dt,kind:V.gloss}).box([s+a*7.1,2,r+.1],[1.5,2.5,.2]),e.use({kind:V.lamp,colour:B0,glow:.5}).box([s+a*7.1,2,r+.2],[1.2,2.2,.06])}for(let a=-2;a<=2;a++)h(s+a*.74,7.6,18.2-Math.abs(a)*1.1,.58,r+.93,.9+Math.abs(a)*.22,a?Math.abs(a)>1?12868138:ra:B0),f($o,.6).box([s+a*.74+.37,12.6-Math.abs(a)*.4,r+1],[.1,10.6,.2]);for(let a=-4;a<=4;a++){const u=a*.3,x=2.3-Math.abs(a)*.16,v=(q,N)=>[s+Math.sin(u)*q+Math.cos(u)*N,21.4+Math.cos(u)*q,r+.7];e.use({kind:V.lamp,colour:aa,glow:2.8}).quad(v(.5,-.07),v(.5,.07),v(x,.11),v(x,-.11)).quad(v(.5,.07),v(.5,-.07),v(x,-.11),v(x,.11))}o.push({x:s,z:r+2.4,r:8,colour:16747104,power:.6,high:!0});const n=6.4,b=r+3.2,C=4.2,z=5.7,S=a=>a/3,T=(ve.tall+5*ve.wide)/ve.h,R=ve.wide/ve.h;e.use({colour:3807774,seed:.2}).box([s,(C+z)/2,r+1.6],[n*2,z-C,3.2]).use({colour:Dt,kind:V.gloss}).box([s,z+.06,r+1.62],[n*2+.3,.14,3.4]).box([s,C-.04,r+1.62],[n*2+.3,.1,3.4]),e.use({kind:V.sign,glow:.8,seed:.5}).quad([s-5.9,C+.28,b+.03],[s+5.9,C+.28,b+.03],[s+5.9,z-.24,b+.03],[s-5.9,z-.24,b+.03],[S(2),T+R*.54,1,T+R*.06]);for(let a=0;a<=32;a++)for(const u of[C+.1,z-.06])e.use({kind:V.lamp,colour:16768922,glow:5,extra:5,seed:a/4%1}).box([s-n+a*n/16,u,b+.1],[.16,.16,.14]);for(const a of[-1,1])for(let u=0;u<8;u++)e.use({kind:V.lamp,colour:16768922,glow:5,extra:5,seed:u/4%1}).box([s+a*(n+.06),z-.06,b-u*.42],[.14,.16,.16]);e.use({kind:V.sign,glow:2.5,seed:.5}).quad([s-5.6,z+.25,b-.35],[s+5.6,z+.25,b-.35],[s+5.6,z+2.7,b-1.35],[s-5.6,z+2.7,b-1.35],[S(1),T+R,S(2),T]),e.use({colour:zo});for(const a of[-4.5,-1.5,1.5,4.5])e.wire([s+a,z+.1,b-1.7],[s+a,z+2.2,b-1.25],.05);for(let a=-3;a<=3;a++)e.use({kind:V.lamp,colour:16761468,glow:1.7}).box([s+a*1.5,1.5,r+.04],[1.24,2.9,.1]),e.use({colour:Dt,kind:V.gloss}).box([s+a*1.5+.75,1.6,r+.12],[.18,3.2,.24]);for(const a of[-1,1])e.use({colour:$o,seed:.5}).turned([s+a*5.6,0,b-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),o.push({x:s+a*3.4,z:b-.6,r:6.5,colour:16761468,power:1});o.push({x:s,z:-7.6,r:8,colour:16758904,power:.9}),e.use({colour:5376018,seed:.35}).box([s,.05,(r+vt.kerb)/2],[vt.half*2,.08,vt.kerb-r]).box([s-3.35,.045,vt.kerb-.7],[3.4,.08,1.4]);const w=a=>a.forEach(([u,x],v)=>{e.use({colour:14263361,kind:V.gloss,extra:ia}).turned([u,0,x],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const q=a[v+1];if(!q)return;const N=[(u+q[0])/2,.62,(x+q[1])/2];e.use({colour:11735594,extra:ia}).wire([u,.9,x],N,.035).wire(N,[q[0],.9,q[1]],.035)});w([[s+2,-12.3],[s+2,-10.8],[s+2,-9.3],[s+2,-7.6]]),w([[s-2,-12.3],[s-2,-10.8],[s-2,-9.1],[s-3.6,-9.1],[s-5.2,-9.1]]);const I=10,H=p+5,E=13.2,M=2.6,A=(a,u=0)=>{const x=(a/I-.5)*2;return[s+x*(y-.2),E+M*Math.cos(x*Math.PI/2)+u]};f(8746851).box([s,E/2,(H+c)/2],[y*2,E,c-H]);for(let a=0;a<I;a++){const[u,x]=A(a),[v,q]=A(a+1);e.use({colour:a%2?4157282:3629911,seed:.3+a*.05}).quad([u,x,c],[v,q,c],[v,q,H],[u,x,H]);for(let N=H+.2;N<c;N+=2.4){const[G,B]=A(a,.07),[F,D]=A(a+1,.07);e.use({colour:Dt,kind:V.gloss}).quad([G,B,N+.2],[F,D,N+.2],[F,D,N],[G,B,N])}}f(7300442).box([s,9.75,p+2.5],[y*2-4,19.5,5]).use({colour:4934997,kind:V.roof,seed:.6}).quad([s-5.8,19.53,p+4.8],[s+5.8,19.53,p+4.8],[s+5.8,19.53,p+.2],[s-5.8,19.53,p+.2],[0,0,12,5]),f($o,.7).box([s,19.7,p+4.95],[y*2-3.8,.5,.3]);for(const a of[-3.6,0,3.6])e.use({colour:9211536,seed:.5}).box([s+a,20.1,p+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([s+a,20.66,p+2.4],[[.6,0],[.58,.03],[.01,.03]],12);l.push({x:s+3.6,y:20.8,z:p+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:a,y:u,z:x}=pa;e.use({colour:2303276,kind:V.gloss,extra:3}).turned([a,u-.9,x],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),e.use({kind:V.lamp,colour:B0,glow:4}).turned([a,u-.34,x],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([a,u+.52,x],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const a of[-1,1])for(const u of[-14.6,-16.8])e.use({colour:zo}).turned([s+a*7,15.9,u],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function x1(e){const o=Ji(e);t1(o),s1(o),r1(o),a1(o),m1(o),p1(o),n1(o);const{m:l,lurkers:d,lights:P,vents:i,blocks:p,counters:r,guests:s,hung:y}=o;return{...l.build(),lurkers:d,lights:P,vents:i,blocks:p,counters:r,guests:s,hung:y}}const g1=()=>bt().use({kind:V.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build(),G0=14256668,Bt=9409948,w1=855312,W0=10122312,$0={kind:V.lamp,colour:16751144,glow:9,extra:2},X0={kind:V.lamp,colour:15922943,glow:7},j0={kind:V.gloss,colour:724500,extra:2},io=e=>({kind:V.gloss,colour:e,extra:3}),Y0=(e,o,l,d,P)=>{for(const i of[-1,1])e.use({kind:V.lamp,colour:16773590,glow:9,extra:20}).box([l,d,i*P],[.1,.18,.32]).use({kind:V.lamp,colour:16718866,glow:5,extra:21}).box([o,d,i*P],[.1,.16,.3])},Gt=(e,o,l,d=.42)=>{e.use({colour:w1});for(const P of o)for(const i of[-1,1])e.box([P,d,i*l],[d*1.8,d*1.9,.26])},na=(e,o,l,d)=>{for(const P of[d*.55,d])for(const i of[-1,1])e.box([0,P,i*l/2],[o,.06,.06]).box([i*o/2,P,0],[.06,.06,l]);for(const P of[-1,1])for(const i of[-1,1])e.box([P*o/2,d/2,i*l/2],[.07,d,.07])},b1=(e,o,l,d)=>o.forEach(([P,i,p],r)=>e.use({kind:V.leaf,colour:d[r%d.length],seed:r*.137%1}).turned([P,i,p],[[.04,-l*.8],[l*.85,-l*.4],[l,0],[l*.7,l*.5],[.03,l*.8]],7)),y1={lorry(e){e.use({colour:2369324}).box([-.2,.62,0],[6.4,.3,1.9]).use(io(G0)).box([2.5,1.35,0],[1.5,1.6,2.05]).box([-1.1,.98,0],[4.9,.42,2.05]),e.use(j0).box([2.62,1.62,0],[1.32,.62,2.09]).box([3.2,1.62,0],[.16,.66,1.8]).use({colour:15262418}).box([-1.1,.98,0],[4.94,.12,2.09]),e.use(io(12155164)).box([.7,1.5,.62],[1.3,.62,.7]).box([.7,1.5,-.62],[1.3,.62,.7]).box([-2.9,1.42,0],[.9,.46,1.8]),e.use({colour:Bt}).turned([-.9,1.18,0],[[.55,0],[.55,.3],[.34,.42],[.34,.95],[.01,.97]],12),e.use($0).turned([2.3,2.16,0],[[.17,0],[.17,.22],[.01,.3]],8).box([-3.3,1.72,.8],[.16,.14,.2]).box([-3.3,1.72,-.8],[.16,.14,.2]),Y0(e,-3.42,3.28,.86,.74),Gt(e,[-2.1,2.2],.92)},boom(e){e.use(io(G0)).box([2.5,0,0],[5,.36,.32]).use({colour:1842722}).box([2.5,.19,0],[4.8,.03,.12]).use({colour:Bt}).box([.9,-.32,0],[1.7,.14,.14])},arm(e){e.use({colour:15262418}).box([2.5,0,0],[5,.24,.2]).use({colour:1842722}).box([4.9,0,0],[.22,.34,.34])},basket(e){e.use({colour:3948614}).box([0,.02,0],[1.3,.1,.95]).use(io(G0)),na(e,1.3,.95,1.05);for(const o of[-1,1])e.box([0,.3,o*.47],[1.3,.5,.04]).box([o*.65,.3,0],[.04,.5,.95]);e.use(X0).box([-.5,1.18,-.4],[.24,.16,.12])},cone(e){e.use({colour:1842722}).box([0,.03,0],[.44,.06,.44]).use({colour:16734740}).turned([0,.05,0],[[.17,0],[.12,.24]],9).turned([0,.43,0],[[.075,0],[.03,.3],[.01,.31]],9).use({colour:15330543}).turned([0,.29,0],[[.12,0],[.075,.14]],9)},sweeper(e){e.use(io(13225158)).box([-.5,.98,0],[2,1.16,1.36]).use(io(3112283)).box([-.5,.72,0],[2.04,.3,1.4]).box([.95,1,0],[1,.9,1.3]),e.use(j0).box([.98,1.62,0],[.96,.62,1.24]).use(io(13225158)).box([.95,1.97,0],[1.04,.08,1.32]).use({colour:3356477}).box([1.5,.3,0],[.5,.16,1.5]),e.use($0).turned([.7,2.02,0],[[.15,0],[.15,.2],[.01,.28]],8),Y0(e,-1.52,1.48,.92,.48),Gt(e,[-1,.95],.62,.3)},brush(e){e.use({colour:2829876}).turned([0,.18,0],[[.16,0],[.16,.12],[.01,.14]],10).use({colour:12094010});for(let o=0;o<9;o++){const l=o/9*Math.PI*2;e.box([Math.cos(l)*.3,.1,-Math.sin(l)*.3],[.5,.12,.1],l)}},light(e){e.use({colour:2829876}).box([0,1,0],[.07,2,.07]);for(const o of[0,2.1,4.2])e.wire([0,.9,0],[Math.cos(o)*.6,0,Math.sin(o)*.6],.03);e.box([0,2.05,0],[.16,.4,.9]).use(X0).box([.09,2.05,0],[.04,.32,.8])},cradle(e){e.use({colour:4869717}).box([0,.02,0],[6.4,.1,.8]).use({colour:12765132}),na(e,6.4,.8,1.1),e.use(io(3108782)).box([0,.3,.42],[6.4,.5,.04]).use({colour:2829876}).box([-3.05,.8,0],[.3,.6,.5]).box([3.05,.8,0],[.3,.6,.5]),e.use(X0).box([-2.2,1.2,-.36],[.4,.14,.1]).box([2.2,1.2,-.36],[.4,.14,.1]).use({colour:14210248}).turned([.2,.08,.1],[[.13,0],[.16,.3]],8)},ropes(e){e.use({colour:10133672});for(const o of[-3.05,3.05])e.wire([o,0,0],[o,26,0],.025)},broom(e){e.use({colour:W0}).wire([-.42,1.15,0],[.16,.1,0],.025).use({colour:11042876}).box([.2,.07,0],[.14,.14,.62])},leaves(e){e.use({colour:7031330,kind:V.leaf,seed:.3}).turned([0,0,0],[[.42,0],[.32,.1],[.02,.17]],9).use({colour:9071146,kind:V.leaf,seed:.7}).turned([.3,0,.2],[[.26,0],[.18,.08],[.02,.11]],7)},cart(e){e.use({colour:3112283}).box([0,.75,0],[1.1,.8,.8]).use({colour:1921344}).box([0,1.17,0],[1.2,.08,.9]).use({colour:Bt}).box([-.75,1,0],[.4,.05,.7]),Gt(e,[.2],.44,.24)},van(e){e.use(io(14276300)).box([2,1.12,0],[1.3,1.3,1.9]).box([-.7,1.4,0],[4.1,1.9,1.96]).use({colour:2906696}).box([-.7,1.1,0],[4.12,.34,1.99]),e.use(j0).box([2.22,1.55,0],[.96,.5,1.94]).use({kind:V.lamp,colour:16767392,glow:1.6}).box([-2.76,1.4,0],[.04,1.6,1.7]).use({colour:W0}).box([-2.79,.8,.3],[.03,.4,.9]),e.use(io(14276300));for(const o of[-1,1])e.box([-3.15,1.4,o*1],[.8,1.8,.05]);Y0(e,-2.78,2.68,.72,.72),Gt(e,[-1.9,1.75],.9,.36)},crate(e){e.use({colour:W0}).box([0,.17,0],[.62,.34,.42]).use({kind:V.leaf,colour:7313982,seed:.2}).turned([-.12,.3,0],[[.17,0],[.15,.1],[.02,.16]],7).use({kind:V.leaf,colour:11818284,seed:.6}).turned([.15,.3,.02],[[.15,0],[.13,.09],[.02,.14]],7)},bough(e){e.use({colour:3877922}).box([-1.5,.22,0],[2,.26,.26],.1).box([.1,.3,-.25],[1.6,.2,.2],.35).box([-.1,.34,.35],[1.5,.16,.16],-.5).use({colour:11898204}).box([-2.5,.22,.1],[.06,.24,.24],.1),b1(e,[[.5,.5,.5],[.9,.55,-.6],[1.5,.5,0],[.2,.45,-.9],[1.3,.45,.9],[2.1,.35,-.4],[-.3,.5,.8],[1.9,.3,.6]],.72,[5008188,6060606,4020794])},logs(e){e.use({colour:4864042});for(const[o,l,d]of[[0,.16,-.34],[.04,.16,0],[-.03,.16,.34],[.02,.45,-.17],[0,.45,.17]])e.box([o,l,d],[1.1,.28,.28]).use({colour:12622440}).box([o+.56,l,d],[.02,.24,.24]).box([o-.56,l,d],[.02,.24,.24]).use({colour:4864042});e.use({colour:11043408}).box([1.1,.015,.4],[.9,.03,.7],.4)},barrier(e){for(let o=0;o<6;o++)e.use({colour:o%2?15330543:12724766}).box([-1+o*.4,.85,0],[.4,.22,.05]);e.use({colour:Bt});for(const o of[-.95,.95])e.box([o,.45,0],[.05,.9,.05]).box([o,.03,0],[.08,.06,.6]);e.use($0).box([-.95,1.03,0],[.14,.16,.1])},glass(e){for(let o=0;o<16;o++){const l=o*2.4,d=.35*Math.sqrt(o);e.use({kind:V.gloss,colour:[12576511,16771488,14212578][o%3],extra:2}).box([Math.cos(l)*d,.02,Math.sin(l)*d],[.1+o%3*.05,.03,.08],l)}}};function k1({h:e,seed:o,which:l}){const d=e*.25,P=bt(),i=l/Ho,p=[i,ve.tall/ve.h,i+1/Ho,0];return P.use({colour:1776674}).box([0,0,0],[d+.16,e+.16,.3]).use({kind:V.sign,glow:3.1,seed:o}),P.quad([-d/2,-e/2,.17],[d/2,-e/2,.17],[d/2,e/2,.17],[-d/2,e/2,.17],p).build()}const M1=()=>Object.entries(y1).map(([e,o])=>{const l=bt();return o(l),[e,l.build()]}),z1=16,q1=40,P1=12,S1=16,A1={lorry:[3.6,1.3],sweeper:[1.8,.95],van:[3,1.3],cart:[.8,.7],bough:[2.2,1.2],logs:[.8,.8],cone:[.35,.35],barrier:[1.2,.4],light:[.5,.5],crate:[.4,.35]},Ae={x:12.4,z:-22.6,turn:2.5};function T1({hung:e,mesh:o,shader:l,solid:d,low:P,high:i,lamp:p,range:r}){const s=e.filter(({x:w,y:I,seed:H})=>w>20&&w<46&&I<18&&H*7.31%1>.18&&H<.74),y=new Map(M1().map(([w,I])=>{const H=je(S1);return[w,{list:H,mesh:o(wt(I,H),l,d)}]})),c=je(1),f={list:c,mesh:o(wt(k1(s[0]),c),l,d)},t=[...y.values(),f],h=[P,i].map(w=>Array.from({length:P1},()=>p(w,16777215))),m=[];let n=[0,-1],b,C=!1;const z=new Map;function S(w,I,H,E){if(!I){z.delete(w);return}const M=z.get(w),A=H-I.t;return(M===void 0||E||Math.abs(A-M)>90)&&z.set(w,Math.round(A*100)/100),{...I,t:H-z.get(w)}}function T(w,{broken:I,crew:H,remains:E,since:M},{clock:A,still:a}){const u=s[0],x=H&&Ws(H,A,u,a),v=(x==null?void 0:x.lift)??0,{list:q}=f,N=u.h*.25,G=!!H&&H.t>H.length*.52,B=I&&v<.3,F=x&&v>.98;if(x&&(w.workers.push(...x.work.workers),w.things.push(...x.work.things),w.lamps.push(...x.work.lamps),w.sparks.push(...x.work.sparks)),I&&!F&&!(x&&!x.here&&H.t>H.length/2)){b=[[u.x-N/2-.2,u.y-u.h/2-.2,u.z-.3],[u.x+N/2+.2,u.y+u.h/2+.2,u.z+.3]];const D=x==null?void 0:x.work.things.find(({name:X})=>X==="basket");if(B?q.add(u.x+.3,N/2+u.h*.1,-10.9,.16,0,1.36,0,0):D&&q.add(D.x-.9-N/2,Math.max(u.h/2+.3,D.y+u.h*.1),D.z-.2,0,0,0,0,0),n=[u.seed,B&&!a&&!H&&se(Math.floor(A*11),341)<.07?.3:.02],B&&(w.things.push({name:"glass",x:u.x+.4,y:0,z:-9.5,turn:1}),!a&&!H&&se(Math.floor(A/3),342)<.4)){const X=se(Math.floor(A*15),343)*.8;w.sparks.push({x:u.x,y:u.y-u.h*.3,z:u.z+.3,power:X}),w.lamps.push({x:u.x,z:u.z+3,r:8,colour:12113151,power:X*.7,high:!0})}}else x&&I&&(n=[u.seed,x.level]);if((I&&B||x!=null&&x.here)&&m.push({x:u.x,z:-9.8,r:3.4}),I&&!G?w.things.push({name:"bough",x:Ae.x,y:0,z:Ae.z,turn:Ae.turn}):w.things.push({name:"logs",x:Ae.x+1.6,y:0,z:Ae.z-.4,turn:.5}),m.push({x:Ae.x,z:Ae.z,r:2.6}),H&&H.t>24&&H.length-H.t>20){const D=a?0:Math.sin(A*3.1)*.05;w.workers.push({x:Ae.x+(G?1.2:2.1),y:0,z:Ae.z+1.4+D,turn:G?.6:2.3,seed:841,gone:0,walking:!1,pose:1}),w.things.push({name:"light",x:Ae.x+2.4,y:0,z:Ae.z-2.4,turn:3.6}),w.lamps.push({x:Ae.x+.6,z:Ae.z-.4,r:7,colour:15266047,power:.6})}if((H||E||M>30)&&w.things.push({name:"barrier",x:Ae.x-.6,y:0,z:Ae.z+2.9,turn:.15}),H||E)for(const[D,X]of[[-2.3,1.7],[2.9,1.9],[3.1,-1.7]])w.things.push({name:"cone",x:Ae.x+D,y:0,z:Ae.z+X,turn:D})}function R(w,I,{x:H,z:E,r:M,colour:A,power:a},u){const x=h[w][I];x&&(x.visible=a>.01,x.position.set(H,E),x.width=x.height=M*2,x.tint=xt(A),x.alpha=Math.min(1,a*1.35/r*u))}return{solids:t.map(({mesh:w})=>w),taken:m,get mend(){return n},get hole(){return b},get onRails(){return C},draw(w,{walkers:I,patches:H,flashes:E}){const{clock:M,still:A,burn:a,dim:u,evening:x,dark:v,damage:q}=w,N=[],G=w.shift&&Object.fromEntries(["mender","sweeper","rail","cradle","broom","van"].flatMap($=>{const W=S($,w.shift[$],M,A);return W?[[$,W]]:[]})),B=S("crew",q==null?void 0:q.crew,M,A),F=q&&{...q,crew:B};for(const{list:$}of t)$.clear();for(const $ of h)for(const W of $)W.visible=!1;if(m.length=0,n=[0,-1],b=void 0,C=!1,G){N.push(...Wa(G,M,A)),C=!!G.rail;const $=s[$a(x,s.length)];if(v&&(n=[$.seed,.02]),G.mender&&!(F!=null&&F.crew)){const W=Ws(G.mender,M,$,A);N.push(W.work),n=[$.seed,W.level],W.here&&m.push({x:$.x,z:-9.8,r:3.2})}}if(F){const $=Xa();N.push($),T($,F,w)}let D=0;const X=[0,0];for(const{workers:$,things:W,lamps:ne,sparks:K}of N){for(const{x:L,y:_,z:j,turn:Y,seed:ae,gone:ue,walking:me,pose:de}of $)D++,I.add(L,j,Y,me?ue*4.4:Math.PI,ae,me?1.1:0,-10-.1*de,Math.round(_*10)*2+.98),_<.2&&H.add(L,0,j,0,.46,.5,.62,0);for(const L of W)this.put(L,a,H);for(const L of ne){const _=L.high?1:0;R(_,X[_]++,L,u)}for(const{x:L,y:_,z:j,power:Y}of K)E.add(L,_,j,Y*.8,0,0,0,0)}for(const{list:$,mesh:W}of t)$.send(W);return D},put({name:w,x:I,y:H,z:E,turn:M,lean:A=0,out:a=0},u,x){const v=y.get(w);if(!v)throw new Error(`Nobody has a ${w}`);v.list.add(I,H,E,M,a,A,0,u);const q=H<.2&&A1[w];q&&x.add(I,0,E,M,...q,.75,0)}}}function C1(e){let o,l,d,P=-1,i=!1;const p=f=>(f.source.autoGenerateMipmaps=!0,f.source.style.mipmapFilter="linear",f.source.update(),f),r=document.createElement("canvas");r.width=480,r.height=608;const s=r.getContext("2d"),y=()=>{document.hidden&&(o==null||o.rest())};document.addEventListener("visibilitychange",y);const c=Uo(async()=>{const f=await ma("projections/cirque-nocturne.webp");i||(d=p(f),l||e(d))},f=>console.warn("The trapeze is empty tonight",f));return{update(f,t){if(f&&!d&&c.want(),!f||!t){o==null||o.rest();return}o??(o=va(xa("projections/cirque-nocturne.mp4"))),document.hidden||o.run();const h=o.picture,m=h?Math.floor(h.currentTime*24):P;!h||m===P||(P=m,s.drawImage(h,0,0),!(!l&&!s.getImageData(180,200,120,120).data.some((n,b)=>b%4===0&&n>60))&&(l?l.source.update():e(l=p(_o.from(r,!0)))))},rest(){o==null||o.rest()},dispose(){i=!0,document.removeEventListener("visibilitychange",y),o==null||o.dispose(),l==null||l.destroy(!0)}}}const K0=ga.length+12;function E1(){let e,o=0;return{draw({clock:l,still:d,event:P,rain:i,burn:p,dt:r},{walkers:s,patches:y,cars:c,flashes:f,headlamps:t}){if(f.clear(),P===void 0?e=void 0:(e===void 0||d)&&(e=l-P),e===void 0||l-e>ja)return o=0,{level:0,light:o,people:0};const h=l-e,m=(S,T)=>y.add(S,0,T,0,.46,.5,.62,0);let n=0,b=0,C=0;const z=d?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:Ya(l,e);for(const S of z){c.add(S.x,0,S.z,S.turn,7,S.brake,0,p),y.add(S.x,0,S.z,S.turn,3.6,1.3,.8,0),t(S.x,S.z,S.turn,6.6,S.brake);for(const T of Ka(S))n++,T.posing?C=1:C=Math.max(C,.5),s.add(T.x,T.z,T.turn,T.gone*4.4,T.seed,T.walking?.85:0,-T.wears,1.02),m(T.x,T.z)}return ga.forEach((S,T)=>{const R=Ja(T,h);if(!R)return;const w=i>.15&&!S.camera&&se(S.seed,21)<.5,I=S.camera&&!R.walking;n++;const H=R.walking||d?0:.06*Math.sin(l*1.7+S.seed);s.add(R.x,R.z,R.turn+H,R.walking?R.gone*4.4:Math.PI,S.seed,R.walking?1.3:0,w?1:I?-5:0,.92+.16*se(S.seed,31)),m(R.x,R.z);const E=I&&!d?Qa(T,l,C):0;E>.01&&(f.add(R.x+.4*Math.cos(R.turn),1.72,R.z-.4*Math.sin(R.turn),E,0,0,0,0),b+=E)}),o+=(Math.min(1,b*.3)-o)*Math.min(1,r*9),{level:d?1:Za(h),light:o,people:n}},rest(){e=void 0}}}const J0={x:Qo.door,z:vt.kerb-2.4,r:8},L1=16,V1=36,la={icecream:5,police:4.6,bike:2.2,wagon:6},O1={robber:0,police:1,robot:2,scoop:3},ca=e=>1+Math.floor(se(e,3)*3);function U1({surfaces:e,mesh:o,solid:l,thin:d,scene:P,ground:i,round:p}){const r=e(wa),s=(E,M,A=r)=>{const a=je(M);return{list:a,mesh:o(wt(E,a),A,l)}},y=ii(),c=Zs.slice(0,4).map((E,M)=>s(y[M],[1,8,2,1][M])),f=s(ni(),1),t=s(li(),1),h=s(ci(),1),m=s(di(),2,e(ui)),n=[...c,f,t,h,m],b=(E,M,A)=>({list:E,mesh:o(jo(E),Qe.from({gl:{vertex:M,fragment:A},resources:{scene:P}}),d)}),C=b(je(260),Oi,Vi),z=b(je(70),Li,Ei),S=E=>{const M=new ts(p);return M.anchor.set(.5),M.blendMode="add",M.tint=xt(E),M.visible=!1,i.addChild(M),M},T=Array.from({length:12},()=>[S(16718370),S(2775807)]),R=Array.from({length:24},()=>S(16777215)),w=[...T.flat(),...R],I=(E,M,A,a,u)=>{E&&(E.visible=u>.01,E.position.set(M,A),E.width=E.height=a,E.alpha=Math.min(1,u))},H=()=>{for(const E of w)E.visible=!1};return{solids:n.map(E=>E.mesh),air:[C.mesh,z.mesh],reflection:z.mesh,draw(E,M,A,{walkers:a,patches:u,headlamps:x},v=-1,q=!1){for(const{list:L}of[...n,C,z])L.clear();H();const N=()=>{for(const{list:L,mesh:_}of[...n,C,z])L.send(_)},G=E===void 0?lr(v):E>Xe.t?Math.min(1,(E-Xe.t)/4):0;if(G>0)for(let L=0;L<14;L++){const _=(M*.19+L/14)%1;C.list.add(Xe.x+(se(L,91)-.5)*3+_*2,.2+_*5,Xe.z+(se(L,92)-.5)*3,.6+_*1.7,0,.17*G*Math.sin(Math.PI*_),L+99,0)}if(E===void 0)return N(),0;$s(E).forEach(({kind:L,x:_,z:j,turn:Y,brake:ae,beacon:ue,seed:me},de)=>{c[Zs.indexOf(L)].list.add(_,0,j,Y,me,ae,3,Math.max(.4,A)),u.add(_,0,j,Y,la[L]/2+.35,L==="bike"?.5:1.3,.8,0),x(_,j,Y,la[L],ae,.2);const ye=.5+.5*Math.sin((M*1.5+me*.37)*Math.PI*2),ce=(ue&&L!=="icecream"?.36:0)*(.25+.75*A),[Ze,We]=T[de]??[];if(I(Ze,_-1.5,j,21,ce*(1-ye)),I(We,_+1.5,j,21,ce*ye),E>Te.street+3&&E<Te.crash+2.5&&ue&&ae>.5&&L!=="wagon")for(let lo=0;lo<5;lo++){const $e=(M*.9+lo*.2+me*.13)%1;C.list.add(_-Math.cos(Y)*(1.6+$e),.4+$e*1.5,j+Math.sin(Y)*(1.6+$e),.5+1.7*$e,0,.26*(1-$e)*Math.min(1,Te.crash+2.5-E),me+lo,0)}});const F=er(E);F&&f.list.add(F.x,F.y,F.z,F.turn,1,0,6,F.tip);const D=or(E);D&&(t.list.add(D.x,D.y-.38,D.z,D.turn,1,0,7,D.size),I(R[22],D.x,D.z,5,.1),u.add(D.x,0,D.z,0,.6*D.size,.6*D.size,.6,0));const X=cr(E);X&&(h.list.add(X.x,X.y,X.z,X.turn,2,0,3,1),I(R[23],X.x,X.z,26,.4*A));let $=0;for(const{who:L,x:_,y:j,z:Y,turn:ae,pose:ue,step:me,pace:de,size:ye,seed:ce}of tr(E)){const Ze=Math.round(j*10)*2+ye;$++,L==="robot"?m.list.add(_,Y,ae,me,ce,de,-8-ue*.1,Ze):a.add(_,Y,ae,me,ce,de,L==="lady"?2:-(L==="police"?6:7)-ue*.1,Ze),u.add(_,0,Y,0,L==="robot"?1:.5,L==="robot"?1:.5,j>3?.2:.65,0)}let W=0;for(const{head:L,tail:_,side:j,heavy:Y}of sr(E)){if(j==="scoop"){C.list.add(...L,.3,0,1,ca(L[2]-L[0]>0?1:2),1);continue}z.list.add(...L,Y?.69:.34,..._,O1[j]+(Y?4:0));const ae=W<14?R[W++]:void 0;ae&&(ae.tint=xt(Xs[j]),I(ae,L[0],L[2],Y?13:7,Y?.6:.32))}ar(js,E).forEach(({at:L,side:_,age:j})=>{_==="scoop"&&C.list.add(L[0],Math.max(.12,L[1]-j*j*5),L[2],.3+.12*Math.min(1,j*5),0,Math.min(1,(rr-j)/2),ca(L[0]*7),1)});for(const L of ir(js,E,q)){const _=nr[L.side];if(L.tail)z.list.add(...L.at,L.radius*1.4*Math.sqrt(L.power),...L.tail,_+8);else if(C.list.add(...L.at,L.radius,1,L.power,_,4),W<22){const j=R[W++];j.tint=xt(Xs[L.side]),I(j,L.at[0],L.at[2],L.radius*9,L.power*.72)}}const ne=E-Te.crash;if(!q&&ne>=0&&ne<1.3){for(let L=0;L<18;L++){const _=(se(L,113)-.5)*2.1+Vo.turn,j=2+se(L,114)*6,Y=ae=>[Vo.x-Math.cos(_)*ae*j,Math.max(.07,.2+ae*(2+se(L,115)*3)-4.9*ae*ae),Vo.z+Math.sin(_)*ae*j];z.list.add(...Y(ne),.09,...Y(Math.max(0,ne-.07)),10)}C.list.add(Vo.x,.08,Vo.z,1.8+ne*5,0,.45*(1-ne/1.3),41,3)}const K=E-Xe.t;if(!q&&K>=0&&K<2.6)for(let L=0;L<22;L++){const _=L*2.4,j=K/2.6,Y=(1-Math.exp(-K*3))*(1.5+se(L,116)*3);C.list.add(Xe.x+Math.cos(_)*Y,Xe.y+K*.8+se(L,117),Xe.z+Math.sin(_)*Y,.44+Y*.45,0,(1-j)*.36,L+113,5)}if(K>0&&E<Te.leaves+4)for(let L=0;L<44;L++){const _=se(L,51)*6.28,j=1.2+5.4*se(L,52),Y=5+6*se(L,53),ae=(Y+Math.sqrt(Y*Y+2*9.8*Xe.y))/9.8,ue=Math.min(K,ae);C.list.add(Xe.x+Math.cos(_)*j*ue,Math.max(.1,Xe.y+Y*ue-4.9*ue*ue),Xe.z+Math.sin(_)*j*ue,.15+.22*se(L,54)*(K>ae?1.2:1),0,Math.min(1,(Te.leaves+4-E)/3),1,1)}return N(),$},searched:E=>{const M=$s(E).find(({kind:A})=>A==="icecream");return M&&E<Te.over+8?{x:M.x+1.2*Math.sin(E*.7),z:M.z+1.2*Math.sin(E*.9+1)}:{x:Vo.x-3+2*Math.sin(E*.5),z:Vo.z+5}},rest:H}}const Oo=192,R1=15;function N1(){const e=document.createElement("canvas");e.width=Oo*2,e.height=Oo*2+167;const o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e.width,e.height);const l=_o.from(e,!0);l.source.autoGenerateMipmaps=!0,l.source.style.mipmapFilter="linear";const d=It.map(()=>{}),P=It.map(()=>-1),i=It.map(()=>!1);let p=!1;const r=()=>{for(const y of d)y==null||y.rest()},s=()=>{document.hidden&&r()};return document.addEventListener("visibilitychange",s),{texture:l,ready:i,play(y){p=!0;let c=!1;It.forEach((f,t)=>{var C;if(!y.some(z=>z.clip===t&&z.level>0)){(C=d[t])==null||C.rest();return}const m=d[t]??(d[t]=va(xa("signs/"+f+".mp4")));document.hidden||m.run(),m.broken&&(i[t]=!1,P[t]=-1);const n=m.picture,b=n?Math.floor(n.currentTime*R1):-1;!n||b===P[t]||(P[t]=b,f==="cirque"?(o.save(),o.translate(0,Oo*2),ur(o,n,n.videoWidth,n.videoHeight,e.width,167),o.restore()):o.drawImage(n,t%2*Oo,Math.floor(t/2)*Oo,Oo,Oo),i[t]=c=!0)}),c&&l.source.update()},rest(){p&&(p=!1,r())},dispose(){document.removeEventListener("visibilitychange",s);for(const y of d)y==null||y.dispose();l.destroy(!0)}}}const _1=`${De}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,H1=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,I1=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,ya=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,F1=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${ya}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,D1=`#version 300 es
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
uniform float uThreshold;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 tone(vec3 c) { c *= uFinish.w; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
vec3 at(vec2 p) { return tone(textureLod(uScene, vUV + p * uPixel, 0.).rgb); }
float luma(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
${ya}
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
  if (uDrained > 0.) {
    // True neutral monochrome for ordinary light. Only strongly saturated
    // warm emission and red accents retain their colour, not amber windows.
    float grey = luma(colour), red = smoothstep(.19, .38, colour.r - colour.g) * smoothstep(.12, .32, colour.r - colour.b);
    float gold = smoothstep(.25, .45, colour.r - colour.b) * smoothstep(.12, .34, colour.g - colour.b) * smoothstep(.65, .93, colour.r);
    // And the fire of the High Priest, inside the house, where no neon sign can be mistaken for it.
    float green = smoothstep(.10, .30, colour.g - max(colour.r, colour.b)) * step(.999, uDrained);
    float keep = max(max(red, gold), green);
    vec3 old = vec3(grey * mix(.72, 1.08, smoothstep(.05, .60, grey)));
    old += (hash(floor(gl_FragCoord.xy / 1.6) + floor(uTime * 24.) * vec2(17.3, 9.1)) - .5) * .035;
    colour = mix(colour, mix(old, colour, keep), uDrained);
  }
  vec2 q = vUV - .5; colour *= 1. - uFinish.y * smoothstep(.16, .62, dot(q, q) * 1.5);
  colour += (hash(gl_FragCoord.xy + fract(uTime) * 311.) - .5) * max(uFinish.z * (1. - .6 * l), 1. / 255.);
  // Outside the back door and at the roof access, the camera travels behind
  // a much nearer wall. The location change is entirely concealed by it.
  if (uThreshold >= 0.) {
    float centre = 2.15 - 3.3 * uThreshold, distance = abs(vUV.x - centre);
    float cover = 1. - smoothstep(.61, .70, distance);
    float stone = .024 + .027 * smoothstep(.3, .63, distance);
    stone *= .82 + .18 * hash(floor(vec2((vUV.x - centre) * 170., vUV.y * 120.)));
    colour = mix(colour, vec3(stone), cover);
  }
  finalColor = vec4(clamp(colour, 0., 1.), 1.);
}`,B1=`${De}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,G1=`${De}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,W1=`${De}${Io}${ba}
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
  float avenue = step(a.x, ${No}.), side = step(a.y, ${mt}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${No}. - a.x : ${mt}. - a.y) : min(a.x - ${No}., a.y - ${mt}.);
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
}`,$1=`${De}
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
}`,X1=`${De}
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
}`,j1=`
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
`,Y1=`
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
`,ua=`${De}${Io}${ba}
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
${Y1}${j1}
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
    vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${ve.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${ve.h}.);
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
    else if (extra > 27.5 && extra < 28.5) on = (.45 + .55 * uNight) * (.72 + .28 * sin(uTime * .55) + .10 * noise(vec2(uTime * 3., p.x)));
    else if (extra > 29.5) { on = .9; c = vec3(1., .96, .88) * (.35 + .9 * noise(vec2(p.x * 1.3, p.y * .8 - uTime * .4))); }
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
}`,K1=`${De}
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
}`,J1=`${De}${Io}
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
}`,Q1=`${De}${Io}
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
}`,Z1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,en=`${De}${Io}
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
}`,on=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,tn=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],sn=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],an=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],Ge=(e,o=1)=>"rgb("+[16,8,0].map(l=>Math.min(255,Math.round((e>>l&255)*o))).join()+")",Yt='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function rn(e,o,l,d,P){const i='"Times New Roman",Times,"Liberation Serif",serif',p=ve.wide,r=(s,y,c,f)=>{e.font=`700 ${c}px ${i}`,[...s].forEach((t,h)=>e.fillText(t,l+P/2+(h-(s.length-1)/2)*f/(s.length-1),d+y))};if(e.save(),e.beginPath(),e.rect(l,d,P,p),e.clip(),o){e.fillStyle="#000",e.fillRect(l,d,P,p),e.fillStyle="#ffe9cc",e.shadowColor="#ff5a28",e.shadowBlur=24;for(let s=0;s<2;s++)r("CIRQUE",38,58,290),r("NOCTURNE",126,112,650)}else{const s=e.createLinearGradient(0,d,0,d+p);s.addColorStop(0,"#e8cf9c"),s.addColorStop(.5,"#fff0cf"),s.addColorStop(1,"#dcbf88"),e.fillStyle=s,e.fillRect(l,d,P,p),e.fillStyle="#3a0d12",r("TONIGHT AT NINE",58,62,640),e.fillStyle="#a01226",e.font=`900 50px ${Yt}`,e.fillText("今宵　夜のサーカス",l+P/2,d+138,P*.84)}e.restore()}function nn(){var y;const e=ve.w,o=ve.h,l=e/Ho,d=ve.tall,P=document.createElement("canvas");P.width=e,P.height=o;const i=P.getContext("2d");i.textAlign="center",i.textBaseline="middle",i.fillStyle="#08080c",i.fillRect(0,0,e,o);const p=(c,f,t=!1)=>{i.save(),i.lineJoin="round",i.shadowColor=Ge(c),i.shadowBlur=26,i.strokeStyle=i.fillStyle=Ge(c),i.lineWidth=7,f(),t&&i.fill(),i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(255,255,255,.72)",i.lineWidth=2,i.stroke(),i.restore()},r=(c,f,t,h,m,n)=>{i.save(),i.font=`900 ${h}px ${Yt}`,i.fillStyle=m,n&&(i.shadowColor=n,i.shadowBlur=30,i.fillText(c,f,t)),i.fillText(c,f,t),i.restore()};for(let c=0;c<Ho;c++){const f=rs[c%12],t=c*l,h=[...tn[c]],m=c%3===0,n=Math.min(d*.84/h.length,l*.98),b=Math.min(n*.9,l*.72),C=d/2-n*(h.length-1)/2;if(i.save(),i.beginPath(),i.rect(t,0,l,d),i.clip(),m){const z=i.createLinearGradient(0,0,0,d);z.addColorStop(0,Ge(f,.7)),z.addColorStop(.5,Ge(f,.8)),z.addColorStop(1,Ge(f,.55)),i.fillStyle=z,i.fillRect(t+8,8,l-16,d-16),i.strokeStyle="rgba(255,255,255,.8)",i.lineWidth=6,i.strokeRect(t+16,16,l-32,d-32)}else i.fillStyle=Ge(f,.07),i.fillRect(t,0,l,d),p(f,()=>{i.beginPath(),i.roundRect(t+16,16,l-32,d-32,26)}),c%3===2&&p(rs[(c+5)%12],()=>{i.beginPath(),i.roundRect(t+30,30,l-60,d-60,18)});h.forEach((z,S)=>r(z,t+l/2,C+S*n+b*.04,b,m?"#fffaf0":Ge(f,1.35),m?void 0:Ge(f))),i.restore()}for(let c=0;c<Zi;c++){if(c>15){rn(i,c===16,c%3*e/3,d+Math.floor(c/3)*ve.wide,e/3);continue}const f=((y=as[c])==null?void 0:y.light)||6974064,t=e/3,h=ve.wide,m=c%3*t,n=d+Math.floor(c/3)*h,b=an[c],C=sn[c];i.save(),i.beginPath(),i.rect(m,n,t,h),i.clip();let z=Ge(f,1.35),S=Ge(f);if(b==="box"){const T=i.createLinearGradient(m,n,m+t,n);T.addColorStop(0,"#8d958a"),T.addColorStop(.5,"#aab0a2"),T.addColorStop(1,"#7d877a"),i.fillStyle=T,i.fillRect(m+5,n+5,t-10,h-10),i.fillStyle=Ge(f,.7),i.fillRect(m+5,n+h-40,t-10,26),z=["#7a1414","#0c6a3c","#123a7a"][c%3],S=void 0}else if(b==="paint"||b==="dead")i.fillStyle=b==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][c%3],i.fillRect(m+5,n+5,t-10,h-10),i.strokeStyle=b==="dead"?"#5a574f":"#b98a3a",i.lineWidth=6,i.strokeRect(m+16,n+16,t-32,h-32),z=b==="dead"?"#8a867a":"#ffd98a",S=void 0;else if(i.fillStyle=Ge(f,.06),i.fillRect(m,n,t,h),p(f,()=>{i.beginPath(),i.roundRect(m+18,n+18,t-36,h-36,b==="tube"?60:8)}),b==="bulbs")for(let T=0;T<34;T++){i.fillStyle=T%2?"#fff3b0":Ge(f,1.3);for(const R of[32,h-32])i.beginPath(),i.arc(m+34+T*(t-68)/33,n+R,6,0,7),i.fill()}i.save(),i.translate(m+t/2,n+h*(b==="box"?.44:.52)),i.scale(Math.min(1,t*.86/(C.length*h*.5)),1),r(C,0,0,h*.56,z,S),i.restore(),i.globalCompositeOperation="multiply";for(let T=0;T<(b==="dead"?26:9);T++){const R=(T*7919+c*104729)%1e3/1e3,w=(T*3571+c*7307)%1e3/1e3,I=i.createLinearGradient(0,n,0,n+h*(.3+w*.7));I.addColorStop(0,`rgba(70,45,30,${.35+.4*w})`),I.addColorStop(1,"rgba(120,90,70,0)"),i.fillStyle=I,i.fillRect(m+R*t,n,5+w*20,h)}i.restore()}i.save(),i.font=`900 84px ${Yt}`,i.textAlign="left",i.fillStyle="#fff";{const c="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";i.translate(0,ve.ticker+50),i.scale(e/i.measureText(c).width,1),i.fillText(c,0,0)}i.restore();const s=_o.from(P);return s.source.autoGenerateMipmaps=!0,s.source.style.mipmapFilter="linear",s.source.maxAnisotropy=8,s.source.update(),s}function ln(){const e=document.createElement("canvas");e.width=1024,e.height=1536;const o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";const l=(i,p,r,s,y,c=6,f=!1,t=Yt)=>{o.save(),o.font=`${f?800:700} ${s}px ${t}`;const h=Math.min(1,y/o.measureText(i).width);o.translate(p,r),o.scale(h,1),o.shadowColor="#fff",o.shadowBlur=22,o.strokeStyle=o.fillStyle="rgba(255,255,255,.95)",o.lineWidth=c,f?o.fillText(i,0,0):(o.globalAlpha=.16,o.fillText(i,0,0),o.globalAlpha=1,o.strokeText(i,0,0)),o.restore()},d='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';l("I T O",512,118,200,880,9,!1,d),l("夜は、あなたのもの",512,250,62,900,2,!0),l("N A R U",512,418,190,900,9,!1,d),l("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((i,p)=>{const r=p*256+128,s=[...i],y=690/s.length;o.save(),o.shadowColor="#fff",o.shadowBlur=14,o.strokeStyle="rgba(255,255,255,.8)",o.lineWidth=4,o.strokeRect(r-104,816,208,704),o.lineWidth=1.5,o.strokeRect(r-92,828,184,680),o.restore(),s.forEach((c,f)=>l(c,r,824+y*(f+.5),Math.min(y*.92,158),170,5))});const P=_o.from(e);return P.source.autoGenerateMipmaps=!0,P.source.style.mipmapFilter="linear",P.source.maxAnisotropy=8,P.source.update(),P}const is=512,cn=`${De}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,un=`${De}${Io}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,da=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,dn=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,fn=`${De}${Io}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${gt.size}. / ${is}.), middle = vec2(${gt.x}., ${gt.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function hn(e,o,l,d,P){const i=()=>Ko.create({width:16,height:16,scaleMode:"linear",format:P}),p=i(),r=i(),s=Ko.create({width:is,height:is,scaleMode:"nearest"}),y=new $t({uPart:Xt()}),c=(n,b,C)=>{const z=new no;return z.addChild(new ss({geometry:o,shader:Qe.from({gl:{vertex:n,fragment:b},resources:C})})),z},f=c(cn,un,l),t=c(da,dn,{uReflect:d,part:y}),h=c(da,fn,l);let m="";return{resources:{...l,uAir:p.source,uShade:s.source},wet:r.source,resize(n,b){p.resize(Math.round(n/8),Math.round(b/8)*4),r.resize(Math.round(n/4),Math.round(b/4)),y.uniforms.uPart.set([1/r.width,1/r.height])},hang(){e.render({container:f,target:p})},draw(){e.render({container:t,target:r})},sun(n){const b=Array.from(n).join();b!==m&&(m=b,l.scene.update(),e.render({container:h,target:s}))},refresh(){m=""},dispose(){for(const n of[f,t,h])n.destroy({children:!0});for(const n of[p,r,s])n.destroy(!0)}}}const ht=[-27,74,49],fa=[1.5,0,-5],Q0=41,Z0=420,ha=11,es=2600,Wt=64,pt=66;function pn(e,o,l,d,P,i){const p=Fr(27),r=fi(x1(p),ht),s=!!e.gl.getExtension("EXT_color_buffer_float"),y=dr(p,Z0,r.counters),c=fr(p),f=nn(),t=hi();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();for(const{source:g}of[l])g.autoGenerateMipmaps=!0,g.style.mipmapFilter="linear",g.update();const h=g=>Ko.create({width:g,height:g,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),m={low:h(512),high:h(256),heights:h(512)},n=g=>{const U=new no,ee=new no,Z=g/gt.size;return ee.scale.set(Z),ee.position.set(78*Z,122*Z),U.addChild(ee),{outer:U,inner:ee}},b=n(512),C=n(256),z=(g,U,ee=16777215)=>{const Z=new ts(U);return Z.anchor.set(.5),Z.blendMode="add",Z.tint=xt(ee),g.addChild(Z),Z},S=r.lights.map(g=>{const U=z(g.high?C.inner:b.inner,t.round,g.colour);return U.position.set(g.x,g.z),U.width=U.height=g.r*2,{s:U,light:g}}),T=Qi(ht),R=T.spills.map(g=>{const U=z(g.high?C.inner:b.inner,t.round,g.colour);return U.position.set(g.x,g.z),U.width=U.height=g.r*2,{s:U,spill:g}}),w=z(b.inner,t.round,15134463),I=z(b.inner,t.round,14543103),H=[16718370,2775807].map(g=>z(b.inner,t.round,g));I.position.set(J0.x,J0.z),I.width=I.height=J0.r*2;const E=Array.from({length:Wt},()=>{const g=z(b.inner,t.beam,16773334);return g.anchor.set(0,.5),g}),M=Array.from({length:Wt},()=>z(b.inner,t.round,16719888)),A=Array.from({length:6},()=>[z(C.inner,t.round,16769716),z(b.inner,t.round,16769716)]),a=n(512);function u(){e.render({container:a.outer,target:m.heights,clearColor:[0,0,0,1]}),m.heights.source.updateMipmaps()}{const{inner:g}=a;for(const{x0:U,x1:ee,z0:Z,z1:re,h:xe}of r.blocks){const fe=new ts(_o.WHITE);fe.position.set(U,Z),fe.width=ee-U,fe.height=re-Z;const Se=Math.round(xe/gt.tall*255);fe.tint=Se<<16|Se<<8|Se,g.addChild(fe)}u()}const x=new $t({uCamera:hr(),uEye:xo(ht),uFocus:le(),uSun:xo(),uSunColour:xo(),uSkyColour:xo(),uHaze:ro(),uSignals:ro(),uSize:Xt(),uAhead:xo(),uTime:le(),uNight:le(1),uWet:le(),uSnow:le(),uRain:le(),uWind:le(),uBlown:le(),uFlash:le(),uOpen:le(1),uNeon:le(1),uMains:le(1),uOffice:le(),uHomes:le(),uMirror:le(1),uPuddles:le(1),uFilms:le(1),uFairy:le(),uGrit:le(.75),uHolo:le(1),uNocturne:le(1),uGala:le(),uMend:Xt([0,-1]),uAtHome:ro(),uAtHome2:ro(),uSpotFrom:xo([0,30,0]),uSpotTo:xo(),uSpot:le(),uFilm:xo(),uFilmClip:xo(),uHoles:le(),uHole:{value:new Float32Array(96),type:"vec4<f32>",size:24}}),v=x.uniforms,q=Ko.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),N=Ko.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),G=new pr({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),B=hn(e,G,{uLow:m.low.source,uHigh:m.high.source,uHeights:m.heights.source,scene:x},q.source,s?"rgba16float":"rgba8unorm"),F=B.resources,D=new Ys({colorTextures:[q.source],depth:!0}),X=new Ys({colorTextures:[N.source],depth:!0}),$=[],{solid:W,flipped:ne,twoSided:K,thin:L}=pi(),_=(g,U,ee)=>{const Z=new ss({geometry:g,shader:U,state:ee});return Z.boundsArea={x:0,y:0,width:1,height:1},$.push(g,U),Z},j=N1(),Y=(g,U=ua,ee={})=>Qe.from({gl:{vertex:g,fragment:U},resources:{...F,...ee,uSigns:f.source,uPosters:o.source,uReel:j.texture.source}}),ae=Y(wa),ue=Y(U0),me=_(O0(r),ue,W);let de;const ye=new $t({uTorn:ro(),uSeam:ro(),uVigil:ro(),uSpectre:ro(),uDoor:ro(),uPools:{value:new Float32Array(12),type:"vec4<f32>",size:3}}),ce=je(Z0+r.guests.length+r.lurkers.length+K0+vr.length+L1+z1+8),Ze=_(wt(vi(),ce),Y(zi),W),We=[...mi(),xi(),gi()].map(g=>{const U=je(Wt);return{list:U,mesh:_(wt(g,U),ae,W)}}),lo=(g,U={})=>Qe.from({gl:{vertex:U0,fragment:g},resources:{...F,uReflect:q.source,uSmear:B.wet,...U}}),$e=lo(W1),Fo=_(O0(g1()),$e,W),Ce=je(Z0+r.lurkers.length+Wt+K0+V1+q1),yt=_(jo(Ce),Qe.from({gl:{vertex:_1,fragment:H1},resources:{scene:x}}),L),Kt=je(r.vents.length*ha),Jt=_(jo(Kt),Qe.from({gl:{vertex:K1,fragment:J1},resources:F}),L);[...r.vents].sort((g,U)=>g.z-U.z).forEach((g,U)=>{for(let ee=0;ee<ha;ee++)Kt.add(g.x,g.y,g.z,g.size,U*17+ee*1.37,g.rise,g.warm,g.rough?2:+g.market)}),Kt.send(Jt);const Qt=je(es),kt=_(jo(Qt,!1),Qe.from({gl:{vertex:Q1,fragment:Z1},resources:F}),L);for(let g=0;g<es;g++)Qt.add(p(),p(),p(),g%5<2?0:1,0,0,0,0);Qt.send(kt);const Zt=je(90),Mt=_(jo(Zt,!1),Qe.from({gl:{vertex:en,fragment:on},resources:F}),K);for(let g=0;g<90;g++)Zt.add(p(),p(),p(),p(),0,0,0,0);Zt.send(Mt);const zt=je(K0),cs=_(jo(zt,!1),Qe.from({gl:{vertex:B1,fragment:G1},resources:{scene:x}}),L),us=E1(),ds=ln(),e0=Qe.from({gl:{vertex:$1,fragment:X1},resources:{scene:x,uFaces:o.source,uHands:l.source,uChef:_o.EMPTY.source,uWords:ds.source,uDancer:_o.EMPTY.source}}),fs=_(O0(T),e0,L),qt=new no;qt.addChild(fs);let qo=!1;const hs=Uo(async()=>{const{source:g}=await ma("projections/lucky-kumo.webp");qo||(g.autoGenerateMipmaps=!0,g.style.mipmapFilter="linear",g.update(),e0.resources.uChef=g,i())},g=>console.warn("Lucky Kumo is away from his drum",g));hs.want();let ps=!1;const o0=C1(({source:g})=>{e0.resources.uDancer=g,ps=!0,i()}),Po=U1({surfaces:Y,mesh:_,solid:W,thin:L,scene:x,ground:b.inner,round:t.round});let we,co=!1;const ka=Dr(),Ma=Uo(async()=>{const{createStage:g}=await Mo(async()=>{const{createStage:U}=await import("./stage-DysRCsey.js");return{createStage:U}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]),import.meta.url);qo||(we=g({renderer:e,lit:{...F,scene:x},mirror:q.source,mesh:_,solid:W,thin:L,ground:b.inner,round:t.round,changed:i}),eo.push(...we.solids),Ye.addChild(...we.solids,...we.sheets),Do.addChild(...we.floor),uo.addChild(...we.air),i())},g=>console.warn("The heist could not be fetched",g));let ge,t0;const za=Uo(async()=>{const[{createStand:g},{brokenRoad:U}]=await Promise.all([Mo(()=>import("./stage-GdmKJcgN.js"),__vite__mapDeps([16,4,1,2,17,11,7,5,6,3,12,13,14,15,9,10,8,18,19,20]),import.meta.url),Mo(()=>import("./pit-BDpWj9RJ.js"),__vite__mapDeps([20,1,2,9,5,6,7,11,3,4,17]),import.meta.url)]);qo||(ge=g({renderer:e,lit:{...F,scene:x},mirror:q.source,mesh:_,solid:W,thin:L,ground:b.inner,round:t.round,changed:i}),t0=lo(U,{pit:ge.pit}),$.push(t0),eo.push(...ge.solids),Ye.addChild(...ge.solids),Do.addChild(...ge.floor),uo.addChild(...ge.air),i())},g=>console.warn("The marines could not be fetched",g));let ke;const vs=new Set,s0=g=>g!=null&&g.solids.length?(vs.has(g)||(vs.add(g),eo.push(...g.solids),Ye.addChild(...g.solids),uo.addChild(...g.air)),!0):!1,qa=Uo(async()=>{const{createTrial:g}=await Mo(async()=>{const{createTrial:U}=await import("./stage-CvvTcQE_.js");return{createTrial:U}},__vite__mapDeps([21,1,2,13,14,7,5,6,15,9,11,3,10,18,8,19]),import.meta.url);qo||(ke=g({lit:{...F,scene:x},mirror:q.source,mesh:_,solid:W,thin:L,ground:b.inner,round:t.round,changed:i}),eo.push(...ke.solids),Ye.addChild(...ke.solids),Do.addChild(...ke.floor),uo.addChild(...ke.air),i())},g=>console.warn("The Guest could not be fetched",g));let te;const ms=new Set,a0=()=>{if(!(te!=null&&te.ready))return!1;if(!ms.size){ms.add(te);const g=[...te.bones.solids,...te.guest.solids];eo.push(...g),Ye.addChild(...g),uo.addChild(...te.bones.air,...te.guest.air)}return!0},xs=Uo(async()=>{const[{createRoof:g},{tornHouse:U}]=await Promise.all([Mo(()=>import("./stage-6UfJXRTu.js"),__vite__mapDeps([22,1,2,13,14,7,5,6,15,9,11,3,10,18,8,19,23,24]),import.meta.url),Mo(()=>import("./shader-DrI6nUeU.js"),__vite__mapDeps([23,11,1,2,7,5,6,3]),import.meta.url)]);qo||(de=Y(U0,U(ua),{torn:ye}),$.push(de),te=g({lit:{...F,scene:x},mirror:q.source,mesh:_,solid:W,thin:L,ground:b.inner,round:t.round,changed:i}),eo.push(...te.solids),Ye.addChild(...te.solids),Do.addChild(...te.floor),uo.addChild(...te.air),i())},g=>console.warn("Nobody came to the roof",g));let Ee;const Pa=Uo(async()=>{const[{createFight:g},{createPassagePicture:U}]=await Promise.all([Mo(()=>import("./stage-CHp8tHem.js"),__vite__mapDeps([25,1,2,18,5,6,7,8,9,10,3,11]),import.meta.url),Mo(()=>import("./passage-Bu1YF43_.js"),__vite__mapDeps([26,1,2,3,5,6,7,4,17]),import.meta.url)]);qo||(Ee=g({lit:{...F,scene:x},mesh:_,changed:i,shoot:(ee,Z,re,xe=!!re)=>to(re??X,ee,xe?[1,1,1]:[0,0,0],Z),passage:()=>U(e,G,X,s)}))},g=>console.warn("The fight could not be fetched",g)),eo=[me,Ze,...We.map(g=>g.mesh),...Po.solids],r0=new no,Ye=new no,Sa=new no;Ye.addChild(...eo),r0.addChild(Fo,Mt,yt);const Do=new no,uo=new no;uo.addChild(Jt,...Po.air,kt,cs);const i0=new $t({uPixel:Xt(),uFinish:ro([1,1,1,1]),uTime:le(),uNight:le(1),uRough:le(),uDrained:le(),uThreshold:le(-1)}),So=Ko.create({width:16,height:16,scaleMode:"linear",format:s?"rgba16float":"rgba8unorm"}),gs=(g,U={})=>{const ee=new ss({geometry:G,shader:Qe.from({gl:{vertex:I1,fragment:g},resources:{uScene:N.source,finish:i0,...U}})}),Z=new no;return Z.addChild(ee),{sheet:ee,root:Z}},n0=gs(F1),l0=gs(D1,{uSpread:So.source}),go=T1({hung:r.hung,mesh:_,shader:Y(qi),solid:W,low:b.inner,high:C.inner,lamp:(g,U)=>z(g,t.round,U),range:Wo});eo.push(...go.solids),Ye.addChild(...go.solids);const Ao=[0,0,0,0,0,0],{guests:Aa,lurkers:ws}=r;let Q=0,c0=0,bs=0,Pt,Be=0,u0=0,wo=!1,ys=-100,ks=-1,Ms=0,Zo=!1;const et=[0,0,0],Ta=Array.from({length:3},(g,U)=>({seed:U*53+5,y:21+U*4,x:[-3.5,3.5,-5,4.6][U],way:U%2?1:-1,pace:13+U*2.3}));let oo,ot,zs=!1,qs=!1;const Ps=()=>zs?{avenue:0,side:0,walk:2,left:0}:Qs(ot)?{avenue:ot<ut.live+16?2:0,side:ot>ut.live+18&&ot<ut.live+30?2:0,walk:0,left:0}:oo===void 0||oo<pt||!Gr(oo)&&oo>Te.leaves?Wr(Q):{avenue:oo>pt+19&&oo<Te.halts+40?2:0,side:oo<pt+15?2:0,walk:0,left:0},d0=(g,U,ee)=>{Q+=g;const Z=Ps();c.step(g,Z,U),y.step(g,Z,ee)};for(const g of y.people)g.shown=se(g.seed,7)<.9;for(let g=0;g<530;g++)d0(.1,.8,.9);function to(g,U,ee,Z=!0){e.render({container:U,target:g,clear:Z,clearColor:[...ee,1]})}function f0(g,U,ee,Z,re,{still:xe,wants:fe,state:Se,vigil:he},Le){N.source.updateMipmaps();const Ne=i0.uniforms,{width:St,height:fo}=(Le==null?void 0:Le.target)??e;Ne.uPixel.set([1/g,1/U]),Ne.uFinish.set([Se.glowLevel*1.1,fe("vignette")?.5:0,fe("grain")?.03:0,ee]),Ne.uTime=xe?0:(he??Q)%60,Ne.uNight=re,Ne.uRough=Z,Ne.uDrained=he===void 0||Le?0:Lr(he),Ne.uThreshold=he===void 0||Le?-1:Vr(he),i0.update(),n0.sheet.scale.set(So.width,So.height),e.render({container:n0.root,target:So}),l0.sheet.scale.set(St,fo),e.render({container:l0.root,clear:!0,...Le&&{target:Le.target}})}function Ss(g,U){const{width:ee,height:Z}=(g==null?void 0:g.target)??e,re=U||g?1:Z<1200?1.25:1,xe=Math.round(ee*re),fe=Math.round(Z*re);return(N.width!==xe||N.height!==fe)&&(X.resize(xe,fe,1),D.resize(Math.round(xe/2),Math.round(fe/2),1),So.resize(Math.round(xe/4),Math.round(fe/4)),B.resize(xe,fe)),{width:ee,height:Z,w:xe,h:fe}}return{prepare({heist:g,stand:U,mended:ee,wants:Z,trial:re,vigil:xe,vigilWatch:fe}){if(xe!==void 0){const{part:Se,s:he}=Ks(xe);return te?te.want():xs.want(),Se!=="roof"?Ee?Ee.want(Se==="house"?he:0):Pa.want():Ee==null||Ee.dispose(),Se==="house"?!!(Ee!=null&&Ee.ready(he)):a0()}return Ee==null||Ee.dispose(),fe!==void 0&&(te?te.want():xs.want(),a0()),re!==void 0&&(ke?ke.want():qa.want(),!s0(ke==null?void 0:ke.guest))?!1:(U||ee)&&(ge?U&&(ge.dress(),s0(ge.guest)):za.want(),U)?!!ge:g?(we?(ai(),we.dress(Z("skins"),Z("sculpted"))):Ma.want(),!!we):!0},draw(g,U,ee){var Fs,Ds,Bs,Gs;const{t:Z,still:re,hour:xe,day:fe,sunset:Se,rain:he,snow:Le,storm:Ne,sea:St,mains:fo,flash:Ca,wants:pe,state:so,red:As,pace:Ea,crowds:bo}=g,Ue=1-fe-Se*.55,tt=xr(xe),_e=re||Pt===void 0?0:Math.max(0,Math.min(.1,Z-Pt))*Ea*(((Fs=g.director)==null?void 0:Fs.pace)??1);Pt=Z,bs=0;const To=g.vigil===void 0||U?void 0:Ks(g.vigil);if((To==null?void 0:To.part)==="house"){if(!this.prepare(g)){wo&&f0(N.width,N.height,1.25,.35,.5,g);return}const{width:k,height:O,w:J,h:oe}=Ss(U,so.lowPower);Q+=_e,v.uNight=1,v.uSize.set([J,oe]),Ee.draw(To.s,g.vigil,k/O,J,oe),f0(J,oe,1.25,.35,.5,g),wo=!0;return}const Ts=bo&&!g.heist?bo.fans:0,h0=(Hr(xe)*(1-.22*he-.3*Ne)*.85+.15+(xe>7&&xe<18?.4:0))*(1+.35*Ts),Cs=Math.min(1.2,tt.traffic*so.trafficLevel*(1+((bo==null?void 0:bo.roads)??0))),La=this.prepare(g),Me=To&&La?To:void 0,At=!U&&!To&&g.vigilWatch!==void 0&&!!(te!=null&&te.ready)&&a0(),Co=(Me==null?void 0:Me.part)==="road"?Me.s:void 0,Bo=(Me==null?void 0:Me.part)==="roof"?Me.s:void 0,p0=Bo===void 0?0:_r(Bo),v0=Bo===void 0?0:Rr(Bo),yo=Bo!==void 0&&Bo<Js.from+Js.back||Co!==void 0&&Co>Ur.down,ze=we&&((Ds=g.heist)==null?void 0:Ds.t),Es=ze!==void 0&&ze<ut.street-32,m0=ze===void 0?0:oi(ze);ot=ze;const ie=ge&&g.stand&&$r(g.stand.t),ho=s0(ke==null?void 0:ke.guest)?g.trial:void 0;co=ti(ze)||Xr(ie)||ho!==void 0||yo;const Tt=ho!==void 0||yo||ie!==void 0&&ie>Xo.first+2&&ie<Xo.ends,x0=Or(xe)&&!Tt,be=g.chase,Ct=co||Qs(ze)||Nr(ie)||Co!==void 0||be!==void 0&&be>pt&&be<Te.leaves+7,Ls=be!==void 0&&Ct&&_e===0&&be>pt+20&&(oo===void 0||be-oo>5);zs=jr(ie);const Vs=yo?3:Yr(ie)?4:ie!==void 0&&co?ie>Xo.first?3:1:co?ze>ut.massacre?3:1:Ir(be);oo=be;const g0=ka(Ct,co,_e);c.close(Ct,Ls||!!g0||yo),y.alarm(Vs);const Va=qs&&!yo&&_e?14:0;qs=yo;for(let k=Va||(g0?g0.short:Ls?9:0);k>0;k-=.1)d0(.1,Cs,h0);for(let k=_e;k>0;k-=.034)d0(Math.min(.034,k),Cs,h0);const Et=Ps(),w0=pe("unifiedWind")?gr(Z,Ne,he,Le):.3+Ne*.7;c0=Math.floor(Q/7200)>Math.floor((Q-_e)/7200)?0:c0+w0*_e;const b0=be===void 0||U?0:Br({t:be-Te.street,length:Te.leaves+9-Te.street},9,7),Os=b0*b0*(3-2*b0),st={eye:ht,rest:fa,fov:Q0},{camera:Lt="film",turn:Vt}=g.director??{},Us=!U&&Vt&&ze!==void 0?$i(Lt,ze,Vt):void 0,Oa=ze===void 0||U?void 0:Us?{...Us,near:1,tilt:0}:Lt==="home"?{...st,near:0,tilt:0}:si(ri,ze,st,re),Rs=!U&&Vt&&ie!==void 0?ji(Lt,ie,Vt):void 0,Ns=ho===void 0?void 0:ke.guest.hips(wr(ho),br),qe=Me?te.seen(Me.s,Me.part==="road",st):Ns?yr(ho,Ns):ie===void 0||U?Oa:Rs?{...Rs,near:1,tilt:0}:Lt==="home"?{...st,near:0,tilt:0}:Ki(ie,st,re),{width:Ua,height:Ra,w:y0,h:k0}=Ss(U,so.lowPower),po=(U==null?void 0:U.eye)??(qe==null?void 0:qe.eye)??ht,at=(U==null?void 0:U.rest)??(qe==null?void 0:qe.rest)??fa.map(k=>k*(1-Os));hs.want(),v.uAhead.set(wi(v.uCamera,po,at,(U==null?void 0:U.fov)??(qe==null?void 0:qe.fov)??Q0-11*Os,Ua/Ra,qe==null?void 0:qe.tilt)),v.uEye.set(po),ee&&!U&&!g.director&&g.vigil===void 0&&ho===void 0&&kr(v.uCamera,ee),v.uFocus=pe("blur")&&!U?Math.hypot(po[0]-at[0],qe?po[1]-at[1]:po[1],po[2]-at[2]):0,v.uTime=Q%7200,v.uNight=Ue*(.15+.85*fo),v.uWet=Math.max(pe("puddles")?g.wet:g.wet*.5,he*.8),v.uPuddles=+pe("puddles"),v.uRain=he,v.uSnow=Math.max(Le,g.regulars.lying),v.uWind=w0,v.uBlown=c0,v.uFlash=Math.max(Ca,ze===void 0||re?0:Pi(ze),ie===void 0||re?0:Si(ie))*+pe("lightning"),v.uOpen=x0?1:0,v.uMains=ie===void 0?1:1-.995*V0(ie)+.5*Kr(ie),v.uNeon=so.neonLevel*(.35+.65*tt.neon)*1.15*(.03+.97*fo),v.uOffice=tt.office*.8*fo,v.uHomes=tt.homes*.72*fo,v.uFilms=+(pe("films")&&!re),v.uFairy=+g.festive;const ao=v.uGrit=so.grit,Ot=g.ads&&pe("holoAds")?so.neonLevel*(.22+.78*Ue)*fo*(yo?.12+.88*v0:1):0;v.uHolo=Ot;const M0=+pe("nocturne")*(1+.9*(1-Ue))/(.22+.78*Ue);o0.update(Ot*M0>.01,!re&&!so.lowPower),v.uNocturne=ps?M0:0,v.uSignals.set(qe&&qe.near>.5?[9,9,9,0]:[Et.avenue,Et.side,Et.walk,Et.left]);const Ut=Math.max(he*.85,Le*.7,Ne),_s=1-Ut,z0=(k,O,J)=>[0,1,2].map(oe=>k[oe]*(1-fe-Se)+O[oe]*fe+J[oe]*Se),Rt=z0([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(k=>k*(1-.35*Ut)*(1+.25*Le));v.uSkyColour.set(Rt),v.uSun.set(bi(Se>fe?[-.72,.34,.52]:[-.52,.78,.36])),v.uSunColour.set(z0([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(k=>k*_s*_s));const q0=(k,O)=>{if(As>0)for(let J=0;J<3;J++)k[J]=k[J]+(O[J]-k[J])*As};q0(v.uSkyColour,[.15,.022,.026]),q0(v.uSunColour,[.95,.075,.045]);const Na=pe("haze")?so.fogLevel:0;v.uHaze.set([...z0([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((k,O)=>k*(1+.3*Ut)+[.03,.034,.052][O]*St*Ue),(.0014-6e-4*fe+.0026*he+.002*Ne+.0045*Le+8e-4*Se)*Na+.024*St]),q0(v.uHaze,[.085,.01,.012]);const P0=g.ads&&pe("films")&&!re&&!so.lowPower&&fo>.5,rt=Mr(Q).map(k=>({...k,level:P0?k.level:0}));P0?j.play(rt):j.rest(),rt.forEach((k,O)=>{const J=j.ready[k.clip]?k.level:0;et[O]=P0?et[O]+Math.max(-_e/.9,Math.min(_e/.9,J-et[O])):0}),v.uFilm.set(et),v.uFilmClip.set([rt[0].clip,rt[1].clip,rt[2].clip]),Ms=et.filter(k=>k>0).length;const{regulars:ko}=g;ko.homes.forEach((k,O)=>{Ao[O]=_e?Ao[O]+(k-Ao[O])*Math.min(1,_e*5):k}),v.uAtHome.set(pe("neighbours")?Ao.slice(0,4):[-1,0,0,0]),v.uAtHome2.set([Ao[4],Ao[5],ko.canvas.subject,ko.canvas.done]),v.uNeon*=1-.58*m0;const _a=v.uNeon,Nt=(.12+.88*Ue)*(.04+.96*fo);for(const{s:k,light:O}of S){if(O.rough){k.alpha=ao>.12?O.power/Wo*(1+.3*Math.sin(Q*11+O.x)+.2*Math.sin(Q*17.3+O.z))*(.3+.7*Ue):0;continue}if(O.garden){k.alpha=O.power/Wo*Ao[5]*Nt;continue}if(O.pole){const J=.3*ao,oe=O.seed<J+.12*ao;k.alpha=O.seed<J?0:Math.min(1,O.power*1.35/Wo*Nt)*(1-.22*ao)*(1-.7*m0)*(oe?.4+.5*+(Math.sin(Q*29+O.seed*80)>-.2):1),Me&&O.x>20&&O.x<82&&Math.abs(O.z)<16&&(k.alpha*=1-.97*(Co===void 0?1:zr(Co,O.x))*(1-v0));continue}if(O.seed!==void 0&&!O.market&&O.seed*7.31%1<.17*ao&&O.seed!==.5&&O.seed!==.3){k.alpha=0;continue}{const J=O.seed&&O.seed>.86&&!O.market?.75+.25*Math.sin(Q*23+O.seed*90):1;k.alpha=Math.min(1,O.power*1.35/Wo*Nt*J*(O.market?+x0*(.94+.06*Math.sin(Q*5+O.seed*60)):O.seed!==void 0?_a:1-.6*m0))}}for(const{s:k,spill:O}of R)k.alpha=Math.min(1,O.power/Wo*Ot*(O.theatre?M0:1)*(.92+.08*Math.sin(Q*7+O.seed*60))*(O.seed>.88?.3+.5*+(Math.sin(Q*3.1+O.seed*9)>.1):1));ce.clear(),Ce.clear(),We.forEach(k=>k.list.clear());let _t=0;const Ha=pe("traffic"),Ve=Math.max(Ue,.5*Se,.45*Ut)*1,S0=(k,O,J,oe,Pe,Ke=1)=>{const He=E[_t],mo=M[_t];if(!He||!mo)return;_t++;const E0=Math.cos(J),L0=-Math.sin(J);He.visible=mo.visible=Ve>.02,He.position.set(k+E0*oe/2,O+L0*oe/2),He.rotation=Math.atan2(L0,E0),He.width=17,He.height=9.5,He.alpha=.3*Ve*Ke,mo.position.set(k-E0*(oe/2+.7),O-L0*(oe/2+.7)),mo.width=mo.height=5,mo.alpha=(.05+.26*Pe)*Ve*Ke};if(Ha)for(const k of c.fleet){if(k.away>0)continue;const{x:O,z:J,turn:oe}=qr(k),Pe=Pr[k.kind],Ke=k.kind===0&&se(k.seed,9)<.42?1:k.kind===2?2:0;We[k.kind].list.add(O,0,J,oe,k.seed%997,k.brake,Ke,Ve),Ce.add(O,0,J,oe,Pe.long/2+.35,k.kind===3?.5:1.25,.8,0),S0(O,J,oe,Pe.long,k.brake,k.kind===3?.6:1),_e&&k.v>6&&Math.abs(J)<4&&Q-ys>15&&(ys=Q,d(Math.sign(O)||1))}if(pe("cars")&&(!Ct||yo))for(const k of Ta){const O=((k.seed*37+Q*k.pace)%330-90)*-k.way-60;We[4].list.add(k.x+Math.sin(Q*.3+k.seed)*.6-12*p0,k.y+Math.sin(Q*.5+k.seed)*.5+8*p0,O,k.way>0?Math.PI/2:-Math.PI/2,k.seed,.7,0,Math.max(.4,Ve))}const Ht=Math.floor(Q/78),Hs=Q-Ht*78,A0=!co&&pe("cars")&&ao>.2&&(be===void 0||be<90)&&(re||Hs<26),it=re?9:Hs;if(H.forEach(k=>k.visible=A0),w.visible=A0&&Ve>.1,v.uSpot=0,A0){const k=Ht%2?-1:1,O=k*(62-it*5.6),J=-4+3*Math.sin(it*.4),oe=25+Math.sin(it*.7),Pe=J+11*Math.sin(it*.83),Ke=O-k*12+7*Math.sin(it*.57+1);We[4].list.add(J,oe,O,k>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,Ve)),H.forEach((He,mo)=>{He.position.set(J+(mo?5:-5),O),He.width=He.height=26,He.alpha=.28*Ve*+((Q*2.3+mo*.5)%1>.5)}),w.position.set(Pe,Ke),w.width=w.height=10,w.alpha=.62*Ve,v.uSpotFrom.set([J,oe-.3,O]),v.uSpotTo.set([Pe,.1,Ke]),v.uSpot=Ve,_e&&ks!==Ht&&(ks=Ht,P(k>0?1:-1))}if(be!==void 0&&be>Te.street&&be<Te.leaves+6&&Ve>.1){const{x:k,z:O}=Po.searched(be),J=.13*Ve*Math.min(1,be-Te.street,Te.leaves+6-be);w.visible=!0,w.position.set(k,O),w.width=w.height=14,w.alpha=J,v.uSpotFrom.set([-16,34,-20]),v.uSpotTo.set([k,.1,O]),v.uSpot=J}const vo=!co&&!Es&&be===void 0?ko:void 0,Go=pe("trains")&&!(ie!==void 0&&ie>Xo.struck)&&!((Bs=vo==null?void 0:vo.shift)!=null&&Bs.rail)&&tt.trains>.03?Sr(Q):void 0;A.forEach(([k,O],J)=>{const oe=Go?Go.way*(Go.along-J*18.2):999;if(k.visible=O.visible=Math.abs(oe)<110&&Ue>.05,!Go)return;const Pe=Go.way>0?-38.8:-43.2;We[5].list.add(oe,10.6,Pe,Go.way>0?0:Math.PI,J,0,5,Ve),k.position.set(oe,Pe+3),O.position.set(oe,Pe+6),k.width=O.width=26,k.height=O.height=16,k.alpha=.16*Ue,O.alpha=.06*Ue}),v.uSunColour[0]>=.05&&B.sun(v.uSun),Be=0;for(const k of y.people){if(Tt||!k.shown||se(k.seed,7)>h0||(Be++,!yi(v.uCamera,k.x,1,k.z,4)||(co&&!Es||ie!==void 0&&ie>=Ci&&ie<Xo.ends)&&Math.abs(k.x)<17.5&&Math.abs(k.z)<13.5||ei(ze,k.x,k.z)))continue;const O=k.task==="watch"&&k.v<.3?Vs:0,J=O===1&&ze===void 0&&Math.hypot(k.x,k.z)<27,oe=O||k.task==="watch"?!1:he>.15?se(k.seed,21)<.84:Le>.4?se(k.seed,21)<.3:!1,Pe=.92+.17*se(k.seed,31),Ke=Ts?ki(bo,se(k.seed,71),se(k.seed,73)):-1,He=Ke>=0&&Ke===bo.winner&&!oe&&!re&&!O&&k.v<.3&&Math.sin(Q*.45+k.seed)>1-bo.joy;ce.add(k.x,k.z,k.turn,k.phase,k.seed%997+(Ke+1)*Mi,k.v,He||O===2&&se(k.seed,61)<.7?-9.4:J?-9.3:+oe,Pe),Ce.add(k.x,0,k.z,k.turn,oe?.62:.46,oe?.62:.5,.62,0)}const nt=us.draw({clock:Q,still:re,event:pe("gala")?(Gs=g.gala)==null?void 0:Gs.t:void 0,rain:he,burn:Ve,dt:_e},{walkers:ce,patches:Ce,cars:We[6].list,flashes:zt,headlamps:S0});if(Be+=nt.people,v.uGala=nt.level,y.close(nt.level>0),I.alpha=.4*nt.light,u0=go.draw({clock:Q,still:re,burn:Ve,dim:Nt,evening:ko.evening,dark:ko.dark,shift:vo==null?void 0:vo.shift,damage:vo==null?void 0:vo.damage},{walkers:ce,patches:Ce,flashes:zt}),Be+=u0,zt.send(cs),v.uMend.set(go.mend),y.avoid(go.taken),Be+=Po.draw(be,Q,Ve,{walkers:ce,patches:Ce,headlamps:S0},g.chaseAftermath,re),Be+=(we==null?void 0:we.draw(ze,Q,re,Ce,pe("lightning"),pe("skins"),pe("sculpted")))??0,ho!==void 0&&ke.draw(ho,po,Q,w0,Ce),Me?(te.draw(Me.s,po,g.vigil,Ce,Me.part==="road"),ye.uniforms.uVigil.set([Co===void 0?200:Ar(Co),p0,v0,g.vigil])):At?(te.watch(Q,Ce,g.vigilWatch,Ue),ye.uniforms.uVigil.set([0,0,1,Q])):te==null||te.show(!1),Me||At){const k=ye.uniforms;k.uTorn.set(te.torn),k.uSeam.set(te.seam),k.uSpectre.set(te.shadow),k.uDoor.set(te.door),k.uPools.set(te.pools),ye.update()}me.shader=(Me||At)&&de?de:ue,Be+=(ge==null?void 0:ge.draw(ie,Q,re,Ce,g.mended,{eye:po,rest:at,fov:(U==null?void 0:U.fov)??(qe==null?void 0:qe.fov)??Q0},pe("lightning")))??0,Fo.shader=ge!=null&&ge.broken?t0:$e;const lt=ie===void 0?we:ge;v.uHoles=(lt==null?void 0:lt.missing)??0,lt&&v.uHole.set(lt.holes),go.hole&&!v.uHoles&&(v.uHoles=1,v.uHole.set([...go.hole[0],0,...go.hole[1],0]));for(let k=_t;k<E.length;k++)E[k].visible=M[k].visible=!1;if(x0&&he<.3)for(const{x:k,y:O,z:J,turn:oe,seed:Pe}of Aa)Be++,ce.add(k,J,oe+.12*Math.sin(Q*.4+Pe),Math.PI,Pe,0,0,Math.floor(O)*20+1.4);if(he<.3&&!Tt)for(const{x:k,y:O,z:J,turn:oe,seed:Pe}of Tr(Q))Be++,ce.add(k,J,oe,Math.PI,Pe,0,0,O*20+.98);if(ko.watching){Be++;const[k,O]=Cr;ce.add(k,-12.4,-Math.PI/2+.2*Math.sin(Q*.19),Math.PI,377,0,0,O*20+.98)}const Eo=pe("neighbours")?Er(Q,xe,ko.day,he):void 0;Eo&&(Be++,ce.add(Eo.x,Eo.z,Eo.turn,Eo.walking?Eo.gone*4.4:Math.PI,409,Eo.walking?.8:0,0,Yo.roof*20+.98)),ws.forEach((k,O)=>{Tt||(O+.5)/ws.length>ao*.95||he>.5&&O>24||(Be++,ce.add(k.x,k.z,k.turn+.1*Math.sin(Q*.23+k.seed),Math.PI,k.seed,0,0,.98),Ce.add(k.x,0,k.z,0,.5,.5,.6,0))}),ce.send(Ze),Ce.send(yt),We.forEach(k=>k.list.send(k.mesh)),Jt.visible=pe("steam");const Is=Math.max(he,Le)*Math.min(1,so.fallLevel);kt.visible=Is>.03&&!re,kt.geometry.instanceCount=Math.max(1,Math.round(es*Math.min(1,Is*(Le>he?1:.6+.4*Ne))));for(const[k,O]of[[b,m.low],[C,m.high]])e.render({container:k.outer,target:O,clearColor:[0,0,0,0]}),O.source.updateMipmaps();Mt.visible=ao>.1,Mt.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*ao))),fs.visible=!U&&!co&&(Ot>.01||nt.level>0);const{uHaze:T0}=v,ct=[T0[0],T0[1],T0[2]],C0=pe("reflections")||v.uWet>.05,Ia=Zo&&!C0;if(C0){v.uMirror=-1,v.uSize.set([y0/2,k0/2]),x.update();for(const k of eo)k.state=ne;to(D,Ye,Rt),to(D,qt,Rt,!1),Po.reflection.visible&&!re&&to(D,Po.reflection,Rt,!1),q.source.updateMipmaps(),Zo=!0}else Zo&&(to(D,Sa,[0,0,0]),q.source.updateMipmaps(),Zo=!1);(C0||Ia)&&B.draw(),v.uMirror=1,v.uSize.set([y0,k0]),x.update();for(const k of eo)k.state=W;B.hang(),we==null||we.shade(),to(X,Ye,ct),to(X,r0,ct,!1),(ze!==void 0||ie!==void 0||ho!==void 0||Me||At)&&to(X,Do,ct,!1),to(X,qt,ct,!1),to(X,uo,ct,!1),f0(y0,k0,1+.35*Ue-.12*Se+(ie===void 0?0:U?1.5*V0(ie):.55*V0(ie)+2.4*Jr(ie)),Math.min(1,ao*(.35+.65*Ue)),Ue,g,U),wo=!0},refresh(){u(),B.refresh()},rest(){if(j.rest(),o0.rest(),us.rest(),Po.rest(),Pt=void 0,wo=!1,++bs===mr){for(const g of[X,D])g.resize(16,16,1);So.resize(16,16),B.resize(64,64),Zo=!0}},snapshot:()=>({market:wo,marketPeople:wo?Be:0,marketCrew:wo?u0:0,marketFilms:wo?Ms:0}),dispose(){qo=!0,we==null||we.dispose(),ge==null||ge.dispose(),ke==null||ke.dispose(),te==null||te.dispose(),Ee==null||Ee.dispose(),Do.destroy({children:!0}),j.dispose(),o0.dispose(),qt.destroy({children:!0}),uo.destroy({children:!0}),ds.destroy(!0),Ye.destroy({children:!0}),r0.destroy({children:!0});for(const{root:g}of[n0,l0])g.destroy({children:!0});B.dispose(),b.outer.destroy({children:!0}),a.outer.destroy({children:!0}),C.outer.destroy({children:!0}),new Set($).forEach(g=>g.destroy()),D.destroy(),X.destroy(),q.destroy(!0),N.destroy(!0),So.destroy(!0),G.destroy(),Object.values(m).forEach(g=>g.destroy(!0)),f.destroy(!0),t.round.destroy(!0),t.beam.destroy(!0)}}}const yn=Object.freeze(Object.defineProperty({__proto__:null,createStreet:pn},Symbol.toStringTag,{value:"Module"}));export{W1 as g,I1 as p,yn as s};
