const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-DzJfXLML.js","./index-CaG0obsY.js","./index-BSUeD4ZU.css","./view-CnUaiy40.js","./flashes-Dk_D8ngU.js","./vertices-CxxRHtH1.js","./kits-D8xSgBLU.js","./shaders-vZYPB5fd.js","./props-ChWa4IAY.js","./blaze-poaRVIBV.js","./wreck-CAIWmLFh.js","./shaders-BDDyMG-1.js","./alien-Bg8-5Dix.js","./stage-BK4CGDQ4.js","./settle-CUHQxowE.js","./presence-BOka9z0-.js","./pit-B9YBRfOB.js","./stage-PjgnZEvn.js"])))=>i.map(i=>d[i]);
import{co as Es,aa as Fs,c8 as ua,dV as da,ah as wo,Z as fa,a5 as Eo,dW as B0,dX as Me,dY as be,dZ as No,d_ as zo,d$ as st,e0 as Uo,e1 as ot,A as oe,e2 as ha,e3 as pa,e4 as b0,e5 as va,e6 as G0,T as Mo,D as tt,N as D0,c1 as W0,e7 as $0,e8 as ma,e9 as xa,ea as ga,eb as wa,ec as ya,ed as ba,ee as k0,bl as ge,b6 as yo,ef as Ve,b8 as ka,eg as za,eh as Ma,ei as qa,ej as Sa,ek as Pa,bi as Aa,bk as Ca,bx as z0,P as Ne,S as Vs,el as Ta,em as La,en as M0,eo as Pt,ep as Ea,J as Oo,af as Us,bb as Ut,b as De,aD as Os,eq as Va,er as Ua,ba as ee,bc as Je,ag as Jo,bd as Oa,aC as Ra,aO as q0,es as Na,et as Ha,eu as Fa,ev as _a,ak as Ia,al as Ba,ew as Ga,ex as Da,ey as Wa,ez as $a,eA as Xa,eB as Ya,eC as ja,eD as Ka,eE as Ja,eF as Qa,eG as Za,eH as er,I as or,eI as tr,e as sr,X as Qo,eJ as ar,eK as rr,eL as At,ao as ir,eM as nr,eN as lr,eO as cr,eP as ps,eQ as ur,ay as dr}from"./index-CaG0obsY.js";import{s as fr,k as hr,m as pr,n as S0,p as vr,q as mr,v as xr,r as gr,A as wr}from"./view-CnUaiy40.js";import{m as nt,M as O,a as Ue,b as it,x as at,k as X0,g as yr,C as P0,c as br,y as kr,e as zr,j as Mr,r as qr,f as Vo,n as Sr,z as Pr,s as Ar,o as vs,p as Cr,d as Tr,A as Lr,B as Er,h as Vr,u as Ur,D as Or,E as Rr,F as Nr,l as A0,i as Hr,G as Fr}from"./vertices-CxxRHtH1.js";import{a as _r,f as Ir}from"./flashes-Dk_D8ngU.js";import{c as Br,v as Gr,e as Dr}from"./settle-CUHQxowE.js";import{c as Wr,d as $r,p as Xr,b as Yr,s as Se,l as So,e as Y0,M as rt,g as To}from"./shaders-vZYPB5fd.js";const jr=16.5,Kr=[-.36,-.62,.62],Jr=1.8,Qr=8,Zr={cop:{far:[7.6,3,15],up:[.5,-.9,7]},brute:{far:[10.5,4.5,17],up:[.3,-1.4,8]}},ei=.3,C0=-.3,Ct=.5,ms=3,T0=(e,o,r)=>[e[0]+Math.sin(o)*r,e[1],e[2]+Math.cos(o)*r],xs=([e,o,r],l)=>l<0?e+(e-o)*l:e+(r-e)*l;function Ro(e,o){let r=[0,0,0],l=0;for(let z=0;z<6;z++){const a=fr(o-z*.06);if(!(a!=null&&a[e]))continue;const{film:v,t:h}=e==="brute"&&a.foe?a.foe:{film:a.film,t:a.t};r=Fs(r,v.partAt(e,ua.chest,h)),l++}return l?[r[0]/l,r[1]/l,r[2]/l]:void 0}function oi(e){const o=Ro("cop",e),r=Ro("brute",e);if(!o||!r)return C0;const l=r[0]-o[0],z=r[2]-o[2];if(Math.hypot(l,z)<.5)return C0;const v=Math.atan2(-z*Math.sign(l||1),Math.abs(l));return v*Math.min(1,(Math.PI/2-Math.abs(v))/ei)}const L0=new Map;function ti(e){let o=0,r=0;for(let l=Math.ceil((e-ms)/Ct);l*Ct<e+ms;l++){let z=L0.get(l);z===void 0&&L0.set(l,z=oi(l*Ct));const a=1-((l*Ct-e)/ms)**2;o+=z*a,r+=a}return o/r}const si=4.4,E0=[.46,.9,1.4,1.9,2.4],ai=[-1.2,-.8,-.4,0,.4,.8,1.2],ri=(e,o)=>Math.max(...ai.map(r=>{const[l,,z]=e(o+r);return E0.filter(a=>hr([l,z],o+r,a)).length/E0.length*(1-(r/1.25)**2)}));function ii(e,o,{round:r,up:l,near:z}){if(e==="street"){const u=Ro("cop",o),b=Ro("brute",o),n=u&&b?Es(u,b,.5):u??b??[1.2,1.9,-2],[p,,q]=T0([0,0,0],xs(Kr,r),jr),w=p-n[0],m=q-n[2],V=Math.hypot(w,m)||1,C=Math.max(1,Qr/V);return{eye:[n[0]+w*C,Jr+Math.max(0,l)*3.2,n[2]+m*C],rest:[n[0],n[1]-Math.min(0,l)*2,n[2]],fov:34-17*z}}const a=e==="first"?"cop":e==="second"?"brute":void 0,v=a&&Ro(a,o);if(!v)return;const{far:h,up:t}=Zr[a],f=u=>T0(Ro(a,u)??v,ti(u)+Math.PI*r,xs(h,-z)),[c,,i]=f(o),s=Math.max(.45,v[1]+xs(t,l));return{eye:[c,s+Math.max(0,si-s)*ri(f,o),i],rest:v,fov:40}}const gs=([e,o,r],l)=>l<0?e+(e-o)*l:e+(r-e)*l;function ni(e,o){let r=[0,0,0],l=0;for(let z=0;z<5;z++){const a=Br(o-z*.09)[e];a&&(r=Fs(r,[a.x,(a.y??0)+1.25,a.z]),l++)}return l?[r[0]/l,r[1]/l,r[2]/l]:void 0}function li(e,o,{round:r,up:l,near:z}){if(e==="street"){const f=da(o),c=f?[wo.x,4.5,wo.z]:[wo.x,1.4,wo.z+2],i=gs([-.42,-.72,.5],r),s=f?21:16;return{eye:[Math.sin(i)*s,1.8+Math.max(0,l)*5,wo.z+2+Math.cos(i)*s],rest:[c[0],c[1]-Math.min(0,l)*6,c[2]],fov:(f?46:38)-18*z}}const a=e==="first"?"salazar":e==="second"?"amos":void 0,v=a&&ni(a,o);if(!v)return;const h=Math.atan2(v[0]-wo.x,v[2]-wo.z)+.5+Math.PI*r,t=gs([4.6,2.2,12],-z);return{eye:[v[0]+Math.sin(h)*t,Math.max(.4,v[1]+gs([.55,-.8,6],l)),v[2]+Math.cos(h)*t],rest:Fs(v,[0,.25,0]),fov:44}}const ci=[-9,17.5,32];function ui(e,o,r=!1){const l=Gr(e),z=fa((e-Eo.spine)/1.2),a=l.from??ci,v=r?0:l.shake??0,h=i=>v*.32*Math.sin(e*(47+i*9)+i*2),t=[l.x+h(0),(l.y??2.5)+h(1),l.z+h(2)],f=[l.x+a[0],(l.y??2.5)+a[1],l.z+a[2]],c=2*Math.atan(l.wide/2/Math.hypot(...a))*180/Math.PI;return{eye:Es(o.eye,f,z),rest:Es(o.rest,t,z),fov:o.fov+(c-o.fov)*z,near:z,tilt:(l.tilt??0)*z}}const co=5527647,_s=1776674,ko={x:24.5,y:10.3,z:19.5};function di(e){const o=[],r=[],l=[],z=[],a=[],v=[],h=[],t=(s,u)=>s+(u-s)*e(),f=s=>s[Math.floor(e()*s.length)],c=nt();return{m:c,random:e,between:t,pick:f,forget:s=>{const u=[o,r,l,z,a,v,h],b=u.map(p=>p.length),n=c.mark();s(),c.back(n),u.forEach((p,q)=>{p.length=b[q]})},lights:o,vents:r,blocks:l,guests:z,lurkers:a,counters:v,hung:h}}const qe={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function fi(e){const o=nt(),r=[],l=([v,h,t],f,c,i,s,u,b=0)=>{const n=e[0]-v,p=e[2]-t,q=Math.hypot(n,p),w=n/q,m=p/q,V=Math.cos(i),C=Math.sin(i),P=[m,0,-w],N=[-w*C,V,-m*C],U=[w*V,C,m*V],T=(y,M)=>[0,1,2].map(d=>[v,h,t][d]+P[d]*(y-.5)*f+N[d]*M*c+U[d]*b);for(let y=0;y<s;y++)for(let M=0;M<s;M++){const d=y/s,x=(y+1)/s,S=M/s,A=(M+1)/s,H=Y=>u[0]+(u[2]-u[0])*Y,I=Y=>u[1]+(u[3]-u[1])*Y;o.quad(T(d,S),T(x,S),T(x,A),T(d,A),[H(d),I(S),H(x),I(A)])}},z=[0,0,1,1],a=(v,h,t,f,c,i,s,u)=>o.use({kind:qe.beam,colour:s,seed:u}).turned([v,h,t],[[f,0],[(f+c)/2,i/2],[c,i]],28);a(38,.1,0,2.2,10,13,16730800,.11),o.use({kind:qe.face,colour:16734900,seed:.11,sway:4}),l([39.5,4,2],25.5,22.6,.5,40,z);for(let v=0;v<4;v++)o.use({kind:qe.word,colour:5955839,seed:.13,extra:v}),l([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],v*.22);r.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),a(-40,.1,0,1.6,6,9,4915160,.37),o.use({kind:qe.hand,colour:8060902,seed:.37,sway:3.5}),l([-40,2.4,0],24,24,.42,32,z);for(let v=0;v<4;v++)o.use({kind:qe.word,colour:16765024,seed:.41,extra:v}),l([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],v*.2);r.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),o.use({kind:qe.chef,colour:16756832,seed:.29,sway:1.6}),l([ko.x,ko.y+2.6,ko.z],9.4,10.4,.38,24,z),a(ko.x,ko.y+2.55,ko.z,1.6,3.4,5,16752704,.29);{const{x:v,y:h,z:t}=B0,f=16730764;o.use({kind:qe.beam,colour:f,seed:.52,extra:1}).turned([v,h+.7,t],[[1.5,0],[3,6],[4.6,12]],28),o.use({kind:qe.dancer,colour:f,seed:.52}),l([v,h+2,t],11.45,14.5,.38,1,z),r.push({x:v,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:v,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let c=0;c<4;c++)o.use({kind:qe.sky,colour:16770752,seed:c/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([v,h,t,f,c])=>{const i=[5810431,16730736,13623551,10119935][f];for(let s=0;s<5;s++)o.use({kind:qe.word,colour:i,seed:c,extra:s}),l([v,h,t],4.2,12.1,.3,1,[f/4,1,(f+1)/4,800/1536],s*.24);r.push({x:v,z:t+2,r:12,colour:i,power:.6,seed:c})});for(const v of[0,.5]){const f=[];for(let i=0;i<=30;i++){const s=i/30,u=4.6-s*8.6,b=1.25*Math.sin(Math.PI*Math.min(1,s*.93+.055)**.62)**.85+.05,n=b*1.08,p=b*.82;f.push(Array.from({length:17},(q,w)=>{const m=w/16*Math.PI*2;return[u,Math.cos(m)*n,Math.sin(m)*p]}))}o.use({kind:qe.koi,colour:16740400,seed:v});for(let i=0;i<30;i++)for(let s=0;s<16;s++)o.quad(f[i+1][s],f[i][s],f[i][s+1],f[i+1][s+1],[(i+1)/30,s/16,i/30,(s+1)/16]);o.use({kind:qe.fin,colour:16751200,seed:v});const c=(i,s,u,b)=>{for(let n=0;n<6;n++){const p=(q,w,m)=>[q[0]+(w[0]-q[0])*m,q[1]+(w[1]-q[1])*m,q[2]+(w[2]-q[2])*m];o.quad(p(i,s,n/6),p(i,s,(n+1)/6),p(b,u,(n+1)/6),p(b,u,n/6),[0,n/6,1,(n+1)/6])}};c([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),c([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),c([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const i of[-1,1])c([2.4,-.35,i*.75],[1.4,-.4,i*.8],[-.4,-.7,i*3],[1.3,-.6,i*3.1])}r.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let v=0;v<18;v++)for(const h of[-1,1])o.use({kind:qe.moth,colour:v%3?16765498:7012330,seed:v/18,extra:h}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return o.use({kind:qe.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...o.build(),spills:r}}const qo=12,hi=18,ne={w:2304,h:2048,tall:768,wide:192,ticker:1920},Rs=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],Ns=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function pi({m:e,random:o,between:r,pick:l,lights:z,vents:a,hung:v}){function h(s,u,b,n,p,q=Math.floor(o()*qo)){const w=n*.25,m=o(),V=Ns[q%12],C=q/qo,P=[C,ne.tall/ne.h,C+1/qo,0],N=3.1;p==="z"&&v.push({x:s,y:u,z:b,h:n,seed:m,which:q}),e.use({colour:_s}).box([s,u,b],p==="z"?[w+.16,n+.16,.3]:[.3,n+.16,w+.16]),e.use({kind:O.sign,glow:N,seed:m}),p==="z"?e.quad([s-w/2,u-n/2,b+.17],[s+w/2,u-n/2,b+.17],[s+w/2,u+n/2,b+.17],[s-w/2,u+n/2,b+.17],P):e.quad([s-.17,u-n/2,b-w/2],[s-.17,u-n/2,b+w/2],[s-.17,u+n/2,b+w/2],[s-.17,u+n/2,b-w/2],P),z.push({x:p==="z"?s:s-2,z:p==="z"?b+2:b,r:n*1.05+1.5,colour:V,power:.36,high:!0,seed:m},{x:p==="z"?s:s-3,z:p==="z"?b+3:b,r:9,colour:V,power:.28*Math.max(.15,1-u/26),seed:m})}let t=[];const f=()=>{if(!t.length){t=Rs.map((s,u)=>u);for(let s=t.length-1;s>0;s--){const u=Math.floor(o()*(s+1));[t[s],t[u]]=[t[u],t[s]]}}return t.pop()};function c(s,u,b){const n=f(),p=Rs[n],q=o(),w=4.5,m=n>13,V=(y,M,d)=>u==="z"?[y,M,d]:[d,M,y];e.use({kind:O.shop,colour:p.light||3158840,seed:n+q*.98,glow:1,extra:w}).quad(s(0,0,.1),s(w,0,.1),s(w,3.45,.1),s(0,3.45,.1),[0,0,w,3.45]),e.use({colour:l([3813418,2830390,4861738,3095094]),seed:q}).box(s(-.12,1.9,.2),V(.26,3.8,.4)).box(s(w/2,3.52,.3),V(w+.2,.16,.6));const C=Math.floor(n/3),P=n%3/3,N=(ne.tall+C*ne.wide)/ne.h,U=.22;if(e.use({kind:O.sign,glow:m?.12:2.5,seed:m?.5:q}).quad(s(.05,3.62,.34),s(w-.05,3.62,.34),s(w-.05,4.75,.34-U),s(.05,4.75,.34-U),[P,N+ne.wide/ne.h,P+1/3,N]),p.power){const[y,,M]=s(w/2,0,1.7);z.push({x:y,z:M,r:6.2,colour:p.light,power:p.power,seed:m?.5:q})}const T=(y,M,d,x)=>{for(let S=0;S<=y;S++)e.use({kind:O.lamp,colour:M[S%M.length],glow:5,extra:5,seed:S/6%1}).box(s(w*S/y,d,x),[.15,.15,.15])};if(n===0){for(let x=0;x<5;x++)e.use({kind:O.cloth,colour:9382430,sway:1,seed:o()}).quad(s(.5+x*.72,2.3,.55),s(1.16+x*.72,2.3,.55),s(1.16+x*.72,3.3,.5),s(.5+x*.72,3.3,.5));const[y,M,d]=s(w-.5,5.2,.7);a.push({x:y,y:M,z:d,size:1.7,rise:9,warm:1,market:!1}),e.use({colour:co}).box([y,4.4,d],[.4,1.9,.4])}else if(n===1)T(14,[16765503,16727406,3528447],3.5,.65),T(14,[16727406,3528447,16765503],4.85,.3);else if(n===2)for(let y=0;y<3;y++)e.use({colour:16759088,kind:O.lamp,glow:1.6}).turned(s(.5+y%2*.5+(y===2?-.25:0),y===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(n===3||n===4){const y=n===3?16722474:2817930,M=s(w-.4,5.9,1);for(const d of[[1.7,.55],[.55,1.7]])e.use({kind:O.lamp,colour:y,glow:3.4,extra:n===3?6:0,seed:q}).box(M,u==="z"?[d[0],d[1],.3]:[.3,d[1],d[0]]);z.push({x:M[0],z:M[2],r:4.5,colour:y,power:.5,seed:q})}else if(n===6)for(let y=0;y<11;y++){const M=.4+y%4*.9+r(-.1,.1),d=Math.floor(y/4)*.72,x=s(M+(d?.3:0),d+.36,1.1+r(-.1,.15));e.use({colour:l([3878696,5592666,2500395]),seed:o()}).box(x,[.8,.68,.7],b);const S=(A,H)=>s(M+(d?.3:0)+A,d+.36+H,1.62);e.use({kind:O.shop,colour:8038655,seed:16+o()*.98,glow:1,extra:.6}).quad(S(-.3,-.22),S(.3,-.22),S(.3,.24),S(-.3,.24),[0,0,.6,.46])}else if(n===7){const y=s(w/2,6.6,1.2),M=1.25;for(let d=0;d<26;d++){const x=d/26*Math.PI*2,S=16*Math.sin(x)**3/16,A=(13*Math.cos(x)-5*Math.cos(2*x)-2*Math.cos(3*x)-Math.cos(4*x))/16;e.use({kind:O.lamp,colour:16726662,glow:5.5,extra:5,seed:d/13%1}).box(u==="z"?[y[0]+S*M,y[1]+A*M,y[2]]:[y[0],y[1]+A*M,y[2]+S*M],[.2,.2,.2])}z.push({x:y[0],z:y[2],r:6,colour:16726662,power:.7,seed:q})}else if(n===8)for(let y=0;y<6;y++)e.use({colour:12109e3,seed:o()}).box(s(.6+y%3*.95,.22+Math.floor(y/3)*.4,1),V(.85,.38,.6),0).use({kind:O.goods,colour:9417924,seed:o()*.9,glow:.5}).box(s(.6+y%3*.95,.43+Math.floor(y/3)*.4,1),V(.7,.06,.46));else if(n===12){const y=s(.35,1.5,.65);e.use({kind:O.lamp,colour:16777215,glow:2,extra:7}).turned(y,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([y[0],y[1]+1.5,y[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(n===13)for(let y=0;y<3;y++)e.use({colour:4863268}).box(s(1+y*1.2,.5,1),V(1,1,.5)).use({kind:O.goods,colour:l([9058858,3824250,10127962]),seed:o()*.9,glow:.3}).box(s(1+y*1.2,1.03,1),V(.9,.1,.42))}function i(s,u,b,n){e.use({kind:O.poster,glow:1.9,seed:n,extra:1}).quad(s,u,[u[0],u[1]+b,u[2]],[s[0],s[1]+b,s[2]],[0,1,1,0]);const p=-(u[2]-s[2]),q=u[0]-s[0],w=Math.hypot(p,q)||1;e.use({colour:co});for(let m=0;m<=4;m++){const V=m/4;e.wire([s[0]+(u[0]-s[0])*V,s[1]-.3,s[2]+(u[2]-s[2])*V],[s[0]+(u[0]-s[0])*V-q/w*0,s[1]-1.6,s[2]+(u[2]-s[2])*V],.07)}z.push({x:(s[0]+u[0])/2-p/w*-4,z:(s[2]+u[2])/2+q/w*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:h,shopFront:c,poster:i}}const vi=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function mi(e){const{m:o,random:r,between:l,pick:z,forget:a,lights:v,vents:h,blocks:t,guests:f}=e,{hanging:c,shopFront:i,poster:s}=pi(e);function u(n,p,q,w,m,V){const C=p-n,P=w-q;o.use({kind:O.roof,colour:z([4934997,5722959,4147022,5917253]),seed:r()}).quad([n,m,w],[p,m,w],[p,m,q],[n,m,q],[0,0,C,P]),o.use({colour:6973290,seed:.3});for(const y of[q+.15,w-.15])o.box([(n+p)/2,m+.45,y],[C,.9,.3]);for(const y of[n+.15,p-.15])o.box([y,m+.45,(q+w)/2],[.3,.9,P-.6]);if(V)return;const N=n+C*l(.2,.8),U=q+2.6;o.use({colour:7828076,seed:.5}).box([N,m+1.4,U],[3.2,2.8,3.2]).use({colour:2830390}).box([N,m+1.1,U+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:O.lamp}).box([N,m+2.45,U+1.7],[.5,.16,.16]),v.push({x:N,z:U+2.6,r:3.6,colour:16761466,power:.5,high:!0});const T=Math.max(1,Math.floor(P/8));for(let y=0;y<T;y++){const M=q+P*(y+.62)/T,d=Math.floor(l(2,Math.min(7,C/2)));for(let x=0;x<d;x++){const S=n+1.6+x*1.75;if(S>p-1.4)break;o.use({colour:10132638,seed:r()}).box([S,m+.65,M],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:r()}).turned([S,m+1.21,M],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([n+C*.5,m+.22,M+1.1],[C*.8,.16,.16]).box([n+C*.5,m+.22,M+1.4],[C*.8,.1,.1])}if(r()<.55){const y=p-2.6,M=w-2.8;o.use({colour:10259316,seed:r()}).turned([y,m+1.5,M],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:co});for(const[d,x]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([y+d*.85,m+.75,M+x*.85],[.12,1.5,.12])}if(r()<.6){const y=n+C*.3,M=q+P*.3,d=l(4,9);o.use({colour:co}).wire([y,m,M],[y,m+d,M],.06),o.box([y,m+d/2,M],[.12,d,.12]).use({colour:16722464,kind:O.lamp,glow:5,seed:.77,extra:2}).box([y,m+d,M],[.28,.28,.28])}if(r()<.5){const y=q+P*.5,M=n+1.5,d=Math.min(p-1.5,M+7);o.use({colour:co}).box([M,m+1.1,y],[.08,2.2,.08]).box([d,m+1.1,y],[.08,2.2,.08]).wire([M,m+2.1,y],[d,m+2.1,y],.025);for(let x=M+.5;x<d-.6;x+=.95)o.use({colour:z([14210248,9348792,12085852,13218410,5991306]),kind:O.cloth,sway:1,extra:3}).quad([x,m+1.05,y],[x+.7,m+1.05,y],[x+.7,m+2.1,y],[x,m+2.1,y]).quad([x+.7,m+1.05,y-.02],[x,m+1.05,y-.02],[x,m+2.1,y-.02],[x+.7,m+2.1,y-.02])}r()<.5&&h.push({x:n+C*.7,y:m+1.4,z:q+P*.4,size:1.6,rise:5,warm:.1,market:!1})}function b(n,p,q,w,m,V=Math.floor(r()*4),C=!0,P=0,N=!1){const U=r(),T=z(vi);t.push({x0:n,x1:p,z0:q,z1:w,h:m});const y=(M,d)=>{const x=Math.hypot(d[0]-M[0],d[2]-M[2]);o.use({kind:O.facade,colour:T,seed:V+U*.98,glow:C?1:0,extra:x}).quad([M[0],0,M[2]],[d[0],0,d[2]],[d[0],m,d[2]],[M[0],m,M[2]],[0,0,x,m])};if(y([n+P,0,w],[p,0,w]),y([n,0,q],[n,0,w-P]),P&&y([n,0,w-P],[n+P,0,w]),y([p,0,w],[p,0,q]),y([p,0,q],[n,0,q]),P?o.use({kind:O.roof,colour:4934997,seed:.4}).quad([n+P,m,w],[p,m,w],[p,m,q],[n+P,m,q],[0,0,9,9]).quad([n,m,w-P],[n+P,m,w],[n+P,m,q],[n,m,q],[0,0,9,9]):u(n,p,q,w,m,N),V===0)for(let M=7.2;M<m-2;M+=3.2)for(const[d,x,S,A]of[[n+1,w,p-1,w],[n,q+1,n,w-1]]){const H=x===A,I=H?S-d:A-x,Y=(d+S)/2,j=(x+A)/2;o.use({colour:T,seed:U}).box(H?[Y,M-.1,j+.6]:[Y-.6,M-.1,j],H?[I,.2,1.2]:[1.2,.2,I]),o.use({colour:9277588,seed:U}).box(H?[Y,M+.5,j+1.17]:[Y-1.17,M+.5,j],H?[I,1,.07]:[.07,1,I]);for(let X=1.5;X<I-1;X+=l(2.4,6)){const B=H?[d+X,M+.4,j+.7]:[Y-.7,M+.4,x+X];r()<.5?o.use({colour:11053220}).box(B,[.8,.75,.8]):o.use({colour:z([13156528,9348792,12085852,5991306,13214282]),kind:O.cloth,sway:1,extra:3}).box([B[0],M+1.25,B[2]],H?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let M=4.4;M<m;M+=V===2?3.2:6.4)o.use({colour:T,seed:U}).box([(n+P+p)/2,M,w+.12],[p-n-P,.3,.3]).box([n-.12,M,(q+w-P)/2],[.3,.3,w-q-P]);if(C){if(m>14&&(w<0&&w>-30&&(c(n+P+1.3,l(9,m-7),w+1,l(6,9),"z"),p-n>12&&c(p-1.4,l(9,m-6),w+1,l(5,8),"z")),n>0))for(let M=q+2;M<w-P-1;M+=l(5,9))c(n-1.1,l(7.5,Math.min(m-5,22)),M,l(4,8),"x");if(w<0&&w>-30)for(let M=n+P+.2;M<p-4.4;M+=4.8)i((d,x,S)=>[M+d,x,w+S],"z",0);if(n>0&&n<20&&w>-30)for(let M=q+.3;M<w-P-4.4;M+=4.8)i((d,x,S)=>[n-S,x,M+d],"x",-Math.PI/2);if(m>12)for(let M=0;M<5;M++){const d=l(5.2,8.5),x=w+.22;o.use({colour:789777});let S=[n+P,d,x];for(let A=n+P+3;A<p;A+=3){const H=[A,d+l(-.35,.35),x];o.wire(S,H,.035),S=H}}o.use({colour:4014406,seed:U}).box([p-.5,m/2,w+.18],[.22,m,.22]).box([n-.18,m/2,w-P-.6],[.22,m,.22])}}b(Me,34,-34,-be,31,1,!0,8);{const p=[Me-.3,8,-be-8.1],q=[Me+7.8,8,-be+.4];s(p,q,5.1,0),s([p[0],8+6.4,p[2]],[q[0],8+6.4,q[2]],5.1,3),s([p[0],8+12.8,p[2]],[q[0],8+12.8,q[2]],5.1,5)}b(35,50,-33,-be,22,0),b(51,66,-35,-be,28,2),b(67,90,-34,-be,19,3),b(Me,33,-68,-48,26,3),b(34,56,-70,-48,38,1,!1),b(57,84,-70,-48,30,2,!1),b(Me,36,-94,-69,40,2),b(37,66,-100,-72,48,1,!1),b(Me,40,-150,-96,52,1,!1),a(()=>b(-32,-Me,-33,-be,24,3)),b(-47,-33,-33,-be,32,0),b(-66,-48,-34,-be,21,2),b(-34,-Me,-66,-48,34,1),b(-60,-35,-68,-48,26,0,!1),b(-38,-Me,-94,-68,30,3),b(-70,-39,-98,-70,44,2,!1),b(-44,-Me,-150,-97,46,1,!1),b(-31,-Me,be,27,11,3,!1,0,!0),b(-46,-32,be,29,14.5,0,!1),b(-32,-Me,28,46,9,2,!1),b(-70,-47,be,40,12,3,!1),b(Me,32,be,26,8.5,3,!0,0,!0),b(33,47,be,28,13,0),b(48,70,be,30,10,2),b(Me,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const V of[-29.5,-18.5])for(const C of[19,26])o.use({colour:3812386}).box([V,11+1.6,C],[.14,3.2,.14]);for(let V=0;V<=4;V++){const C=19+7*V/4;for(let P=0;P<=12;P++){const N=P/12,U=.55*Math.sin(N*Math.PI);o.use({colour:16758629,glow:5,kind:O.lamp,seed:r(),sway:.4}).turned([-29.5+(-18.5- -29.5)*N,11+3.05-U,C],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:_s}).wire([-29.5,11+3.2,C],[(-29.5+-18.5)/2,11+2.68,C],.015).wire([(-29.5+-18.5)/2,11+2.68,C],[-18.5,11+3.2,C],.015)}for(let V=0;V<6;V++){const C=-27.9+V%3*3.9,P=19+1.8+Math.floor(V/3)*3.4;o.use({colour:9067064}).turned([C,11+.8,P],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([C,11+.5,P],[.1,.7,.1]);for(const N of[-1,1])o.use({colour:3025452}).box([C+N*.85,11+.45,P],[.42,.5,.42]);for(const N of[-1,1])r()<.8&&f.push({x:C+N*.8,y:11+.2,z:P+l(-.3,.3),turn:N>0?Math.PI:0,seed:Math.floor(r()*900)});o.use({colour:16765066,glow:4,kind:O.lamp}).box([C,11+.95,P],[.1,.14,.1])}v.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function xi({m:e,random:o,between:r,pick:l,lights:z}){{for(const[t,f]of[[-130,-2.8],[-2.79,6.39],[6.4,16.19],[16.2,130]]){const c=(t+f)/2,i=f-t;e.use({colour:7171955,seed:.6}).box([c,10.4-.6,-41],[i,1.3,9]).use({colour:8619658}).box([c,10.4+.55,-41+4.4],[i,1,.22]).box([c,10.4+.55,-41-4.4],[i,1,.22]),e.use({colour:10264485,kind:O.gloss});for(const s of[-2.9,-1.5,1.5,2.9])e.box([c,10.4+.12,-41+s],[i,.12,.1])}for(let t=-96;t<=96;t+=16)e.use({colour:7171955,seed:.6}).box([t,4.57,-41],[1.7,9.14,2.4]),e.use({colour:co}).box([t+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([t+8,10.4+5,-41],[.14,.14,8.6]);for(let t=-14;t<=14;t+=7)e.use({colour:16769712,glow:4,kind:O.lamp}).box([t,10.4-1.32,-41+3.6],[1.6,.1,.2]),z.push({x:t,z:-39,r:7,colour:16765338,power:.6})}const a=(v,h,t,f,c=!0)=>{const i=o();e.use({colour:3948614}).box([v,3.6,h],[.16,7.2,.16]).box([v+t*.9,7.15,h+f*.9],[Math.abs(t)*1.9+.1,.1,Math.abs(f)*1.9+.1]),e.use({colour:c?16767400:13624575,glow:6,kind:O.lamp,extra:8,seed:i}).box([v+t*1.6,7.05,h+f*1.6],[Math.abs(t)*.7+.28,.09,Math.abs(f)*.7+.28]),z.push({x:v+t*2,z:h+f*2,r:11,colour:c?16763276:11850495,power:.62,seed:i,pole:!0})};for(const v of[-84,-66,-50,-30,-18,18,30,42])for(const h of[-1,1])a(h*(zo+.5),v,-h,0);for(const v of[-60,-44,-28,28,44,60])for(const h of[-1,1])a(v,h*(st+.4),0,-h,!1);for(const[v,h]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const t=v*(zo+.7),f=h*(st+.7);e.use({colour:3159098}).box([t,3,f],[.18,6,.18]).box([t-v*1.8,5.9,f],[3.6,.12,.12]).box([t,5.4,f-h*1.2],[.12,.12,2.4]),e.use({colour:1316378}).box([t-v*3,5.9,f],[1.35,.46,.3]).box([t,5.4,f-h*2.1],[.3,.46,1.35]).box([t,2.9,f],[.4,.8,.4]),z.push({x:v*5.5,z:h*4.6,r:13,colour:16767144,power:.62});for(let c=0;c<3;c++)e.use({kind:O.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:10+c}).box([t-v*3+(c-1)*.42,6,f],[.34,.36,.36]),e.use({kind:O.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:13+c}).box([t,5.5,f-h*2.1+(c-1)*.42],[.36,.36,.34]);for(let c=0;c<2;c++)e.use({kind:O.lamp,colour:[2490288,16723748][c],glow:7,extra:16+c}).box([t,2.7+c*.36,f],[.44,.3,.44])}e.use({colour:789777});for(const v of[18,-18])for(let h=0;h<3;h++){let t=[v,8.4+h*.5,46];for(const f of[30,14,-14,-30]){const c=[v,8.4+h*.5,f],i=[v,7.8+h*.5,(t[2]+f)/2];e.wire(t,i,.03).wire(i,c,.03),t=c}}for(const v of[-90,-78,-60,-26,24,36])for(const h of[-1,1]){const t=h*(zo+1.3),f=r(4.2,5.6);e.use({colour:3877922}).box([t,f*.35,v],[.24,f*.7,.24]).use({colour:2762274}).box([t,.06,v],[1.5,.1,1.5]);for(let c=0;c<9;c++){const i=c*2.4,s=r(.2,1.1),u=r(.75,1.25);e.use({kind:O.leaf,colour:l([5008188,6060606,4020794]),seed:o(),sway:.7}).turned([t+Math.cos(i)*s,f*.6+r(0,1.6),v+Math.sin(i)*s],[[.05,-u],[u*.8,-u*.55],[u,0],[u*.75,u*.55],[.03,u*.95]],7)}}}function gi({m:e,random:o,between:r,pick:l,lights:z,vents:a,lurkers:v}){for(const[t,f,c]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let i=0;i<2;i++){const s=t+(c?0:i*1.15),u=f+(c?i*1.15:0);e.use({colour:i?13225684:11545130}).box([s,.95,u],[1.05,1.9,.8]).use({colour:i?12576511:16773336,glow:3,kind:O.goods,seed:40+i}).quad([s-.45,.7,u+.42],[s+.45,.7,u+.42],[s+.45,1.75,u+.42],[s-.45,1.75,u+.42],[0,0,2.4,1.6]),z.push({x:s,z:u+1.3,r:3.6,colour:14085375,power:.7})}for(let t=0;t<14;t++){const f=(t%2?1:-1)*(zo+.9),c=t<7?-36+t*.75:20+t*.75;e.use({colour:l([10104880,3359311,11580600])}).box([f,.55,c],[1.5,.06,.06]).use({colour:1118742});for(const i of[-.55,.55])e.box([f+i,.33,c],[.62,.62,.05])}for(const[t,f]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])a.push({x:t,y:.1,z:f,size:2,rise:8,warm:0,market:!1});const h=(t,f)=>{for(let c=0;c<7;c++){const i=r(.28,.55);e.use({colour:l([1052948,1381916,1845794,2302762]),kind:c%3?O.gloss:O.plain,extra:24,seed:o()}).turned([t+r(-.9,.9),0,f+r(-.5,.5)],[[i*.8,0],[i,i*.4],[i*.8,i],[i*.2,i*1.3],[.08,i*1.6]],7)}for(let c=0;c<3;c++)e.use({colour:l([8018741,7033142]),extra:24,seed:o()}).box([t+r(-1.2,1.2),.2,f+r(-.7,.7)],[r(.5,.9),.4,r(.4,.7)],o()*3)};for(const[t,f]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])h(t,f);for(const[t,f]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){e.use({colour:4860956,extra:24,seed:.1}).turned([t,0,f],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),e.use({kind:O.lamp,colour:16742944,glow:9,extra:9,seed:o()}).turned([t,.8,f],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),z.push({x:t,z:f,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),a.push({x:t,y:1.6,z:f,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let c=0;c<4;c++){const i=c*1.7+o(),s=r(1,1.4);v.push({x:t+Math.cos(i)*s,y:0,z:f+Math.sin(i)*s,turn:Math.PI-i+Math.PI*2,seed:Math.floor(o()*900)})}}for(let t=0;t<26;t++){const f=t%2,c=f?r(19,68):r(-60,-19),i={x:c,y:0,z:-12.35,turn:-Math.PI/2+r(-.7,.7),seed:Math.floor(o()*900)};(c>0||c<No.x0-1)&&v.push(i)}for(const[t,f]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])a.push({x:t,y:.2,z:f,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:t,y:f,z:c}=ko;for(const[i,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.use({colour:2829876}).box([t+i*2,f-.9,c+s*2],[.3,1.8,.3]).wire([t+i*2,f-1.8,c+s*2],[t-i*2,f,c+s*2],.05);e.use({colour:1921352,kind:O.gloss,extra:3}).turned([t,f,c],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([t,f+2,c],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),e.use({kind:O.ticker,colour:16753962,glow:5}).turned([t,f+.4,c],[[3.62,0],[3.62,1.6]],48),e.use({kind:O.lamp,colour:16760944,glow:3,extra:0}).turned([t,f+2.5,c],[[1.9,0],[1.9,.08],[1.6,.1]],30),z.push({x:t-3,z:c+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function wi({m:e,random:o,between:r,pick:l,forget:z,lights:a,vents:v,counters:h}){function t(i,s,u,b,n){const p={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[b],q=Math.cos(p),w=Math.sin(p),m=(U,T,y)=>[i+U*q+y*w,T,s-U*w+y*q],V=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][n%7],C=u/2;e.use({colour:5914412,seed:.2}).box(m(0,.5,.55),[u*.94,1,.7],p).use({colour:3352095}).box(m(0,.9,-.95),[u*.94,1.8,.16],p);for(const U of[-C,C])for(const T of[-1,1])e.use({colour:2893346}).box(m(U*.97,1.3,T),[.09,2.6,.09],p);e.use({kind:O.goods,colour:l([14251819,13187374,14201404,9416255,14727562]),seed:n+o()*.9,glow:.7}).quad(m(-C*.92,1.03,.88),m(C*.92,1.03,.88),m(C*.92,1.03,.22),m(-C*.92,1.03,.22),[0,0,u,.66]),e.use({kind:O.cloth,colour:V,seed:o(),sway:.35,extra:1}).quad(m(-C*1.06,2.35,1.5),m(C*1.06,2.35,1.5),m(C*1.06,3.02,0),m(-C*1.06,3.02,0),[0,0,u,1]).quad(m(C*1.06,2.5,-1.25),m(-C*1.06,2.5,-1.25),m(-C*1.06,3.02,0),m(C*1.06,3.02,0),[0,0,u,1]),e.use({kind:O.cloth,colour:V,seed:o(),sway:1,extra:1}).quad(m(-C*1.06,1.98,1.52),m(C*1.06,1.98,1.52),m(C*1.06,2.36,1.5),m(-C*1.06,2.36,1.5),[0,0,u,.3]),e.use({colour:16764810,glow:6,kind:O.lamp,extra:3,seed:o()}).box(m(0,2.2,.75),[u*.7,.07,.09],p);for(const U of[-C,C])e.use({colour:n%3?16730662:16756816,glow:3.6,kind:O.lamp,extra:3,seed:o(),sway:1}).turned(m(U*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[P,,N]=m(0,0,1.3);if(a.push({x:P,z:N,r:5.2,colour:n%3?16751178:16757860,power:1.5,market:!0,seed:o()}),n%2===0){const[U,,T]=m(r(-C*.5,C*.5),0,.4);v.push({x:U,y:1.6,z:T,size:1.5,rise:8,warm:1,market:!0}),e.use({colour:16734748,glow:3.4,kind:O.lamp,extra:4,seed:o()}).box([U,1.06,T],[.7,.06,.4],p)}for(let U=0;U<3;U++)if(o()<.6){const T=m(-C*.7+U*C*.7,.24,1.75);e.use({colour:l([11549230,3108782,13676608])}).turned([T[0],0,T[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const U=m(C+.55,.3,-.5);e.use({colour:l([8018741,4156298])}).box(U,[.7,.6,.5],p+r(-.3,.3)).use({colour:l([13187374,9416255,14251819]),kind:O.goods,seed:o()}).box([U[0],.62,U[2]],[.58,.08,.4],p)}for(const U of[-.3,.3]){const[T,,y]=m(U*u,0,2.2);h.push([T,y,p+Math.PI/2+Math.PI])}}const f=i=>i();let c=0;for(let i=-20;i>-37;i-=5)i<-28&&t(15.2,i,3.9,"left",c),t(-15.2,i,3.9,"right",c++);for(let i=17;i<42;i+=5)c++,i%3===1&&t(13.6,i,3.9,"left",c),t(-15.2,i,3.9,"right",c++);for(let i=22;i<62;i+=5.2)c++,c%3===0&&t(i,-9.9,4.1,"near",c),t(i+1.4,11.6,4.1,"far",c++);for(let i=-22;i>-62;i-=5.2)c++,c%3===0&&(i>No.x0-2.5?z:f)(()=>t(i,-9.9,4.1,"near",c)),t(i-1,11.6,4.1,"far",c++);for(let i=-58;i<=58;i+=7.4)if(Math.abs(i)>17){e.use({colour:_s});const s=+(i>No.x0&&i<No.x1);for(let u=s;u<8;u++){const b=q=>6.6-1.5*Math.sin(q*Math.PI),n=u/8,p=(u+1)/8;e.wire([i,b(n),-12.5+25*n],[i,b(p),-12.5+25*p],.02)}for(let u=1;u<12;u++){const b=u/12,n=-12.5+25*b;(u<=s?z:f)(()=>e.use({colour:(u+Math.round(i))%3?16732456:16759648,glow:3.4,kind:O.lamp,extra:3,seed:o(),sway:1}).turned([i,6-1.5*Math.sin(b*Math.PI),n],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}a.push({x:i,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:i,z:5,r:9,colour:16744512,power:.5,market:!0})}}const Re={x:-47,z:-13,cell:3.2,ground:4.4,left:.32,wide:2.56,foot:.19,tall:2.18},ws=[[3,6],[2,7],[1,5],[2,8],[3,8]],yi=[16726570,16761146,3858282,3837183,16734896];function bi({m:e,lights:o}){const r=([f,c])=>({x:Re.x+Re.cell*f+Re.left,y:Re.ground+Re.cell*c+Re.foot});ws.forEach((f,c)=>{const{x:i,y:s}=r(f),u=Re.z+.05,{wide:b,tall:n}=Re;e.use({kind:O.home,seed:c,extra:b}).quad([i,s,u],[i+b,s,u],[i+b,s+n,u],[i,s+n,u],[0,0,b,n]),e.use({colour:3814188}).box([i+b/2,s-.06,u+.1],[b+.2,.1,.3])});const{x:l,y:z}=r(ws[3]),a=r(ws[4]).x+Re.wide,v=z+Re.tall+.12,h=Re.z+.16,t=34;for(let f=0;f<=t;f++)e.use({kind:O.home,colour:yi[f%5],glow:4,seed:6,extra:f/6%1}).box([l+(a-l)*f/t,v-.16*Math.abs(Math.sin(f/t*Math.PI*4)),h],[.11,.13,.11]);ki(e),o.push({x:(Uo.x0+Uo.x1)/2,z:(Uo.z0+Uo.z1)/2,r:7,colour:15771903,power:.55,high:!0,garden:!0})}function ki(e){const{x0:o,x1:r,z0:l,z1:z,roof:a,beds:v}=Uo,h=a+1.7,t=a+2.7,f=(l+z)/2,c={kind:O.home,seed:5},i={colour:14212312},s=(u,b,n)=>e.use(c).quad(u,b,[b[0],n,b[2]],[u[0],n,u[2]]);s([o,a,z],[r,a,z],h),s([r,a,l],[o,a,l],h),s([o,a,l],[o,a,z],h),s([r,a,z],[r,a,l],h),e.quad([o,h,z],[r,h,z],[r,t,f],[o,t,f]).quad([r,h,l],[o,h,l],[o,t,f],[r,t,f]),e.quad([o,h,l],[o,h,z],[o,t,f],[o,t,f]).quad([r,h,z],[r,h,l],[r,t,f],[r,t,f]),e.use(i).box([(o+r)/2,t,f],[r-o+.2,.1,.12]);for(const u of[l,z])e.box([(o+r)/2,h,u],[r-o+.1,.09,.09]).box([(o+r)/2,a+.16,u],[r-o+.1,.32,.1]);for(let u=0;u<=5;u++){const b=o+(r-o)*u/5;for(const n of[l,z])e.box([b,a+.85,n],[.07,1.7,.07]).wire([b,h+.03,n],[b,t+.03,f],.035)}for(const u of[o,r])e.wire([u,a+.02,f],[u,t,f],.035);v.forEach(([u,b],n)=>{e.use({colour:7033142}).box([u,a+.28,b],[2.3,.56,1.2]).use({colour:2102799}).box([u,a+.55,b],[2.1,.06,1]);for(let p=0;p<8;p++)e.use({kind:O.leaf,colour:[6064702,8034888,4156998,9067114][(n+(p>>2))%4],seed:(n*8+p)*.083%1,sway:.15}).turned([u-.84+p%4*.56,a+.58,b+(p<4?-.24:.24)],[[.16,0],[.25,.16],[.17,.34+.07*(p*3%4)],[.02,.46+.07*(p*3%4)]],7)}),e.use({colour:3824250}).turned([o-.7,a,z-.5],[[.4,0],[.42,1],[.36,1]],12)}const zi=7628634,Lo=9865329,Tt=9070132,V0=16760424,U0=16751164,ys=16732030,O0=27;function Mi({m:e,lights:o,vents:r,blocks:l}){const{x0:z,x1:a,z0:v,z1:h,door:t}=No,f=8,c=h-5.5,i=(d=zi,x=.4)=>e.use({colour:d,seed:x}),s=(d,x,S=1.5,A=V0)=>e.use({kind:O.lamp,colour:A,glow:S}).box(d,x);l.push({x0:z,x1:a,z0:v,z1:c,h:14.5},{x0:z,x1:a,z0:c,z1:h,h:15.5},{x0:t-4.7,x1:t+4.7,z0:c,z1:h,h:18.5},{x0:z+2,x1:a-2,z0:v,z1:v+5,h:19.5});const u=(d,x,S,A,H,I,Y=U0)=>{e.use({colour:1511951,seed:.1}).box([d,(x+S)/2,H],[A+.08,S-x,.1]);for(let j=x+I/2,X=0;j<S;j+=I,X++){const B=oe(Math.round(d*100),X);e.use({kind:O.lamp,colour:Y,glow:B<.14?.05:.22+.42*B*(1.25-.5*(j-x)/(S-x))}).box([d,j,H+.05],[A,I-.13,.06])}},b=[[f,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[d,x,S]of b){const A=5.5+S,H=h+S-A/2;i().box([t,x/2,H],[d*2,x,A]),i(Lo,.7).box([t,x+.2,H+.1],[d*2+.5,.4,A+.3]).box([t,x-1,H+.08],[d*2+.16,.22,A+.1]),e.use({colour:4867648,kind:O.roof,seed:.3}).quad([t-d+.4,x+.42,h+S-.3],[t+d-.4,x+.42,h+S-.3],[t+d-.4,x+.42,c+.4],[t-d+.4,x+.42,c+.4],[0,0,d*2,5]),s([t,x+.06,h+S+.3],[d*2+.5,.09,.08])}for(const d of[-1,1]){for(let x=0;x<4;x++){const S=t+d*(4.95+x*1);i(Lo,.6).box([S,10.6,h+.28],[.26,10.4,.56]).box([S,15.95,h+.28],[.34,.5,.66]),x!==3&&u(S+d*.5,7.2,14.4,.5,h+.03,1.2)}for(const x of[2.75,4.45])i(Lo,.6).box([t+d*x,12.6,h+.75],[.3,13,.6]).box([t+d*x,19.3,h+.75],[.4,.6,.7]);u(t+d*3.6,7.4,16.8,.9,h+.48,1.34),o.push({x:t+d*6.2,z:h+1.6,r:7,colour:16754002,power:.8,high:!0}),e.use({colour:Tt,kind:O.gloss}).box([t+d*7.1,2,h+.1],[1.5,2.5,.2]),e.use({kind:O.lamp,colour:ys,glow:.5}).box([t+d*7.1,2,h+.2],[1.2,2.2,.06])}for(let d=-2;d<=2;d++)u(t+d*.74,7.6,18.2-Math.abs(d)*1.1,.58,h+.93,.9+Math.abs(d)*.22,d?Math.abs(d)>1?12868138:U0:ys),i(Lo,.6).box([t+d*.74+.37,12.6-Math.abs(d)*.4,h+1],[.1,10.6,.2]);for(let d=-4;d<=4;d++){const x=d*.3,S=2.3-Math.abs(d)*.16,A=(H,I)=>[t+Math.sin(x)*H+Math.cos(x)*I,21.4+Math.cos(x)*H,h+.7];e.use({kind:O.lamp,colour:V0,glow:2.8}).quad(A(.5,-.07),A(.5,.07),A(S,.11),A(S,-.11)).quad(A(.5,.07),A(.5,-.07),A(S,-.11),A(S,.11))}o.push({x:t,z:h+2.4,r:8,colour:16747104,power:.6,high:!0});const n=6.4,p=h+3.2,q=4.2,w=5.7,m=d=>d/3,V=(ne.tall+5*ne.wide)/ne.h,C=ne.wide/ne.h;e.use({colour:3807774,seed:.2}).box([t,(q+w)/2,h+1.6],[n*2,w-q,3.2]).use({colour:Tt,kind:O.gloss}).box([t,w+.06,h+1.62],[n*2+.3,.14,3.4]).box([t,q-.04,h+1.62],[n*2+.3,.1,3.4]),e.use({kind:O.sign,glow:.8,seed:.5}).quad([t-5.9,q+.28,p+.03],[t+5.9,q+.28,p+.03],[t+5.9,w-.24,p+.03],[t-5.9,w-.24,p+.03],[m(2),V+C*.54,1,V+C*.06]);for(let d=0;d<=32;d++)for(const x of[q+.1,w-.06])e.use({kind:O.lamp,colour:16768922,glow:5,extra:5,seed:d/4%1}).box([t-n+d*n/16,x,p+.1],[.16,.16,.14]);for(const d of[-1,1])for(let x=0;x<8;x++)e.use({kind:O.lamp,colour:16768922,glow:5,extra:5,seed:x/4%1}).box([t+d*(n+.06),w-.06,p-x*.42],[.14,.16,.16]);e.use({kind:O.sign,glow:2.5,seed:.5}).quad([t-5.6,w+.25,p-.35],[t+5.6,w+.25,p-.35],[t+5.6,w+2.7,p-1.35],[t-5.6,w+2.7,p-1.35],[m(1),V+C,m(2),V]),e.use({colour:co});for(const d of[-4.5,-1.5,1.5,4.5])e.wire([t+d,w+.1,p-1.7],[t+d,w+2.2,p-1.25],.05);for(let d=-3;d<=3;d++)e.use({kind:O.lamp,colour:16761468,glow:1.7}).box([t+d*1.5,1.5,h+.04],[1.24,2.9,.1]),e.use({colour:Tt,kind:O.gloss}).box([t+d*1.5+.75,1.6,h+.12],[.18,3.2,.24]);for(const d of[-1,1])e.use({colour:Lo,seed:.5}).turned([t+d*5.6,0,p-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),o.push({x:t+d*3.4,z:p-.6,r:6.5,colour:16761468,power:1});o.push({x:t,z:-7.6,r:8,colour:16758904,power:.9}),e.use({colour:5376018,seed:.35}).box([t,.05,(h+ot.kerb)/2],[ot.half*2,.08,ot.kerb-h]).box([t-3.35,.045,ot.kerb-.7],[3.4,.08,1.4]);const P=d=>d.forEach(([x,S],A)=>{e.use({colour:14263361,kind:O.gloss,extra:O0}).turned([x,0,S],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const H=d[A+1];if(!H)return;const I=[(x+H[0])/2,.62,(S+H[1])/2];e.use({colour:11735594,extra:O0}).wire([x,.9,S],I,.035).wire(I,[H[0],.9,H[1]],.035)});P([[t+2,-12.3],[t+2,-10.8],[t+2,-9.3],[t+2,-7.6]]),P([[t-2,-12.3],[t-2,-10.8],[t-2,-9.1],[t-3.6,-9.1],[t-5.2,-9.1]]);const N=10,U=v+5,T=13.2,y=2.6,M=(d,x=0)=>{const S=(d/N-.5)*2;return[t+S*(f-.2),T+y*Math.cos(S*Math.PI/2)+x]};i(8746851).box([t,T/2,(U+c)/2],[f*2,T,c-U]);for(let d=0;d<N;d++){const[x,S]=M(d),[A,H]=M(d+1);e.use({colour:d%2?4157282:3629911,seed:.3+d*.05}).quad([x,S,c],[A,H,c],[A,H,U],[x,S,U]);for(let I=U+.2;I<c;I+=2.4){const[Y,j]=M(d,.07),[X,B]=M(d+1,.07);e.use({colour:Tt,kind:O.gloss}).quad([Y,j,I+.2],[X,B,I+.2],[X,B,I],[Y,j,I])}}i(7300442).box([t,9.75,v+2.5],[f*2-4,19.5,5]).use({colour:4934997,kind:O.roof,seed:.6}).quad([t-5.8,19.53,v+4.8],[t+5.8,19.53,v+4.8],[t+5.8,19.53,v+.2],[t-5.8,19.53,v+.2],[0,0,12,5]),i(Lo,.7).box([t,19.7,v+4.95],[f*2-3.8,.5,.3]);for(const d of[-3.6,0,3.6])e.use({colour:9211536,seed:.5}).box([t+d,20.1,v+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([t+d,20.66,v+2.4],[[.6,0],[.58,.03],[.01,.03]],12);r.push({x:t+3.6,y:20.8,z:v+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:d,y:x,z:S}=B0;e.use({colour:2303276,kind:O.gloss,extra:3}).turned([d,x-.9,S],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),e.use({kind:O.lamp,colour:ys,glow:4}).turned([d,x-.34,S],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([d,x+.52,S],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const d of[-1,1])for(const x of[-14.6,-16.8])e.use({colour:co}).turned([t+d*7,15.9,x],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function qi(e){const o=di(e);mi(o),xi(o),wi(o),gi(o),Mi(o),bi(o);const{m:r,lurkers:l,lights:z,vents:a,blocks:v,counters:h,guests:t,hung:f}=o;return{...r.build(),lurkers:l,lights:z,vents:a,blocks:v,counters:h,guests:t,hung:f}}const Si=()=>nt().use({kind:O.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build(),bs=14256668,Lt=9409948,Pi=855312,ks=10122312,zs={kind:O.lamp,colour:16751144,glow:9,extra:2},Ms={kind:O.lamp,colour:15922943,glow:7},qs={kind:O.gloss,colour:724500,extra:2},Ge=e=>({kind:O.gloss,colour:e,extra:3}),Ss=(e,o,r,l,z)=>{for(const a of[-1,1])e.use({kind:O.lamp,colour:16773590,glow:9,extra:20}).box([r,l,a*z],[.1,.18,.32]).use({kind:O.lamp,colour:16718866,glow:5,extra:21}).box([o,l,a*z],[.1,.16,.3])},Et=(e,o,r,l=.42)=>{e.use({colour:Pi});for(const z of o)for(const a of[-1,1])e.box([z,l,a*r],[l*1.8,l*1.9,.26])},R0=(e,o,r,l)=>{for(const z of[l*.55,l])for(const a of[-1,1])e.box([0,z,a*r/2],[o,.06,.06]).box([a*o/2,z,0],[.06,.06,r]);for(const z of[-1,1])for(const a of[-1,1])e.box([z*o/2,l/2,a*r/2],[.07,l,.07])},Ai=(e,o,r,l)=>o.forEach(([z,a,v],h)=>e.use({kind:O.leaf,colour:l[h%l.length],seed:h*.137%1}).turned([z,a,v],[[.04,-r*.8],[r*.85,-r*.4],[r,0],[r*.7,r*.5],[.03,r*.8]],7)),Ci={lorry(e){e.use({colour:2369324}).box([-.2,.62,0],[6.4,.3,1.9]).use(Ge(bs)).box([2.5,1.35,0],[1.5,1.6,2.05]).box([-1.1,.98,0],[4.9,.42,2.05]),e.use(qs).box([2.62,1.62,0],[1.32,.62,2.09]).box([3.2,1.62,0],[.16,.66,1.8]).use({colour:15262418}).box([-1.1,.98,0],[4.94,.12,2.09]),e.use(Ge(12155164)).box([.7,1.5,.62],[1.3,.62,.7]).box([.7,1.5,-.62],[1.3,.62,.7]).box([-2.9,1.42,0],[.9,.46,1.8]),e.use({colour:Lt}).turned([-.9,1.18,0],[[.55,0],[.55,.3],[.34,.42],[.34,.95],[.01,.97]],12),e.use(zs).turned([2.3,2.16,0],[[.17,0],[.17,.22],[.01,.3]],8).box([-3.3,1.72,.8],[.16,.14,.2]).box([-3.3,1.72,-.8],[.16,.14,.2]),Ss(e,-3.42,3.28,.86,.74),Et(e,[-2.1,2.2],.92)},boom(e){e.use(Ge(bs)).box([2.5,0,0],[5,.36,.32]).use({colour:1842722}).box([2.5,.19,0],[4.8,.03,.12]).use({colour:Lt}).box([.9,-.32,0],[1.7,.14,.14])},arm(e){e.use({colour:15262418}).box([2.5,0,0],[5,.24,.2]).use({colour:1842722}).box([4.9,0,0],[.22,.34,.34])},basket(e){e.use({colour:3948614}).box([0,.02,0],[1.3,.1,.95]).use(Ge(bs)),R0(e,1.3,.95,1.05);for(const o of[-1,1])e.box([0,.3,o*.47],[1.3,.5,.04]).box([o*.65,.3,0],[.04,.5,.95]);e.use(Ms).box([-.5,1.18,-.4],[.24,.16,.12])},cone(e){e.use({colour:1842722}).box([0,.03,0],[.44,.06,.44]).use({colour:16734740}).turned([0,.05,0],[[.17,0],[.12,.24]],9).turned([0,.43,0],[[.075,0],[.03,.3],[.01,.31]],9).use({colour:15330543}).turned([0,.29,0],[[.12,0],[.075,.14]],9)},sweeper(e){e.use(Ge(13225158)).box([-.5,.98,0],[2,1.16,1.36]).use(Ge(3112283)).box([-.5,.72,0],[2.04,.3,1.4]).box([.95,1,0],[1,.9,1.3]),e.use(qs).box([.98,1.62,0],[.96,.62,1.24]).use(Ge(13225158)).box([.95,1.97,0],[1.04,.08,1.32]).use({colour:3356477}).box([1.5,.3,0],[.5,.16,1.5]),e.use(zs).turned([.7,2.02,0],[[.15,0],[.15,.2],[.01,.28]],8),Ss(e,-1.52,1.48,.92,.48),Et(e,[-1,.95],.62,.3)},brush(e){e.use({colour:2829876}).turned([0,.18,0],[[.16,0],[.16,.12],[.01,.14]],10).use({colour:12094010});for(let o=0;o<9;o++){const r=o/9*Math.PI*2;e.box([Math.cos(r)*.3,.1,-Math.sin(r)*.3],[.5,.12,.1],r)}},light(e){e.use({colour:2829876}).box([0,1,0],[.07,2,.07]);for(const o of[0,2.1,4.2])e.wire([0,.9,0],[Math.cos(o)*.6,0,Math.sin(o)*.6],.03);e.box([0,2.05,0],[.16,.4,.9]).use(Ms).box([.09,2.05,0],[.04,.32,.8])},cradle(e){e.use({colour:4869717}).box([0,.02,0],[6.4,.1,.8]).use({colour:12765132}),R0(e,6.4,.8,1.1),e.use(Ge(3108782)).box([0,.3,.42],[6.4,.5,.04]).use({colour:2829876}).box([-3.05,.8,0],[.3,.6,.5]).box([3.05,.8,0],[.3,.6,.5]),e.use(Ms).box([-2.2,1.2,-.36],[.4,.14,.1]).box([2.2,1.2,-.36],[.4,.14,.1]).use({colour:14210248}).turned([.2,.08,.1],[[.13,0],[.16,.3]],8)},ropes(e){e.use({colour:10133672});for(const o of[-3.05,3.05])e.wire([o,0,0],[o,26,0],.025)},broom(e){e.use({colour:ks}).wire([-.42,1.15,0],[.16,.1,0],.025).use({colour:11042876}).box([.2,.07,0],[.14,.14,.62])},leaves(e){e.use({colour:7031330,kind:O.leaf,seed:.3}).turned([0,0,0],[[.42,0],[.32,.1],[.02,.17]],9).use({colour:9071146,kind:O.leaf,seed:.7}).turned([.3,0,.2],[[.26,0],[.18,.08],[.02,.11]],7)},cart(e){e.use({colour:3112283}).box([0,.75,0],[1.1,.8,.8]).use({colour:1921344}).box([0,1.17,0],[1.2,.08,.9]).use({colour:Lt}).box([-.75,1,0],[.4,.05,.7]),Et(e,[.2],.44,.24)},van(e){e.use(Ge(14276300)).box([2,1.12,0],[1.3,1.3,1.9]).box([-.7,1.4,0],[4.1,1.9,1.96]).use({colour:2906696}).box([-.7,1.1,0],[4.12,.34,1.99]),e.use(qs).box([2.22,1.55,0],[.96,.5,1.94]).use({kind:O.lamp,colour:16767392,glow:1.6}).box([-2.76,1.4,0],[.04,1.6,1.7]).use({colour:ks}).box([-2.79,.8,.3],[.03,.4,.9]),e.use(Ge(14276300));for(const o of[-1,1])e.box([-3.15,1.4,o*1],[.8,1.8,.05]);Ss(e,-2.78,2.68,.72,.72),Et(e,[-1.9,1.75],.9,.36)},crate(e){e.use({colour:ks}).box([0,.17,0],[.62,.34,.42]).use({kind:O.leaf,colour:7313982,seed:.2}).turned([-.12,.3,0],[[.17,0],[.15,.1],[.02,.16]],7).use({kind:O.leaf,colour:11818284,seed:.6}).turned([.15,.3,.02],[[.15,0],[.13,.09],[.02,.14]],7)},bough(e){e.use({colour:3877922}).box([-1.5,.22,0],[2,.26,.26],.1).box([.1,.3,-.25],[1.6,.2,.2],.35).box([-.1,.34,.35],[1.5,.16,.16],-.5).use({colour:11898204}).box([-2.5,.22,.1],[.06,.24,.24],.1),Ai(e,[[.5,.5,.5],[.9,.55,-.6],[1.5,.5,0],[.2,.45,-.9],[1.3,.45,.9],[2.1,.35,-.4],[-.3,.5,.8],[1.9,.3,.6]],.72,[5008188,6060606,4020794])},logs(e){e.use({colour:4864042});for(const[o,r,l]of[[0,.16,-.34],[.04,.16,0],[-.03,.16,.34],[.02,.45,-.17],[0,.45,.17]])e.box([o,r,l],[1.1,.28,.28]).use({colour:12622440}).box([o+.56,r,l],[.02,.24,.24]).box([o-.56,r,l],[.02,.24,.24]).use({colour:4864042});e.use({colour:11043408}).box([1.1,.015,.4],[.9,.03,.7],.4)},barrier(e){for(let o=0;o<6;o++)e.use({colour:o%2?15330543:12724766}).box([-1+o*.4,.85,0],[.4,.22,.05]);e.use({colour:Lt});for(const o of[-.95,.95])e.box([o,.45,0],[.05,.9,.05]).box([o,.03,0],[.08,.06,.6]);e.use(zs).box([-.95,1.03,0],[.14,.16,.1])},glass(e){for(let o=0;o<16;o++){const r=o*2.4,l=.35*Math.sqrt(o);e.use({kind:O.gloss,colour:[12576511,16771488,14212578][o%3],extra:2}).box([Math.cos(r)*l,.02,Math.sin(r)*l],[.1+o%3*.05,.03,.08],r)}}};function Ti({h:e,seed:o,which:r}){const l=e*.25,z=nt(),a=r/qo,v=[a,ne.tall/ne.h,a+1/qo,0];return z.use({colour:1776674}).box([0,0,0],[l+.16,e+.16,.3]).use({kind:O.sign,glow:3.1,seed:o}),z.quad([-l/2,-e/2,.17],[l/2,-e/2,.17],[l/2,e/2,.17],[-l/2,e/2,.17],v).build()}const Li=()=>Object.entries(Ci).map(([e,o])=>{const r=nt();return o(r),[e,r.build()]}),Ei=16,Vi=40,Ui=12,Oi=16,Ri={lorry:[3.6,1.3],sweeper:[1.8,.95],van:[3,1.3],cart:[.8,.7],bough:[2.2,1.2],logs:[.8,.8],cone:[.35,.35],barrier:[1.2,.4],light:[.5,.5],crate:[.4,.35]},xe={x:12.4,z:-22.6,turn:2.5};function Ni({hung:e,mesh:o,shader:r,solid:l,low:z,high:a,lamp:v,range:h}){const t=e.filter(({x:P,y:N,seed:U})=>P>20&&P<46&&N<18&&U*7.31%1>.18&&U<.74),f=new Map(Li().map(([P,N])=>{const U=Ue(Oi);return[P,{list:U,mesh:o(it(N,U),r,l)}]})),c=Ue(1),i={list:c,mesh:o(it(Ti(t[0]),c),r,l)},s=[...f.values(),i],u=[z,a].map(P=>Array.from({length:Ui},()=>v(P,16777215))),b=[];let n=[0,-1],p,q=!1;const w=new Map;function m(P,N,U,T){if(!N){w.delete(P);return}const y=w.get(P),M=U-N.t;return(y===void 0||T||Math.abs(M-y)>90)&&w.set(P,Math.round(M*100)/100),{...N,t:U-w.get(P)}}function V(P,{broken:N,crew:U,remains:T,since:y},{clock:M,still:d}){const x=t[0],S=U&&b0(U,M,x,d),A=(S==null?void 0:S.lift)??0,{list:H}=i,I=x.h*.25,Y=!!U&&U.t>U.length*.52,j=N&&A<.3,X=S&&A>.98;if(S&&(P.workers.push(...S.work.workers),P.things.push(...S.work.things),P.lamps.push(...S.work.lamps),P.sparks.push(...S.work.sparks)),N&&!X&&!(S&&!S.here&&U.t>U.length/2)){p=[[x.x-I/2-.2,x.y-x.h/2-.2,x.z-.3],[x.x+I/2+.2,x.y+x.h/2+.2,x.z+.3]];const B=S==null?void 0:S.work.things.find(({name:se})=>se==="basket");if(j?H.add(x.x+.3,I/2+x.h*.1,-10.9,.16,0,1.36,0,0):B&&H.add(B.x-.9-I/2,Math.max(x.h/2+.3,B.y+x.h*.1),B.z-.2,0,0,0,0,0),n=[x.seed,j&&!d&&!U&&oe(Math.floor(M*11),341)<.07?.3:.02],j&&(P.things.push({name:"glass",x:x.x+.4,y:0,z:-9.5,turn:1}),!d&&!U&&oe(Math.floor(M/3),342)<.4)){const se=oe(Math.floor(M*15),343)*.8;P.sparks.push({x:x.x,y:x.y-x.h*.3,z:x.z+.3,power:se}),P.lamps.push({x:x.x,z:x.z+3,r:8,colour:12113151,power:se*.7,high:!0})}}else S&&N&&(n=[x.seed,S.level]);if((N&&j||S!=null&&S.here)&&b.push({x:x.x,z:-9.8,r:3.4}),N&&!Y?P.things.push({name:"bough",x:xe.x,y:0,z:xe.z,turn:xe.turn}):P.things.push({name:"logs",x:xe.x+1.6,y:0,z:xe.z-.4,turn:.5}),b.push({x:xe.x,z:xe.z,r:2.6}),U&&U.t>24&&U.length-U.t>20){const B=d?0:Math.sin(M*3.1)*.05;P.workers.push({x:xe.x+(Y?1.2:2.1),y:0,z:xe.z+1.4+B,turn:Y?.6:2.3,seed:841,gone:0,walking:!1,pose:1}),P.things.push({name:"light",x:xe.x+2.4,y:0,z:xe.z-2.4,turn:3.6}),P.lamps.push({x:xe.x+.6,z:xe.z-.4,r:7,colour:15266047,power:.6})}if((U||T||y>30)&&P.things.push({name:"barrier",x:xe.x-.6,y:0,z:xe.z+2.9,turn:.15}),U||T)for(const[B,se]of[[-2.3,1.7],[2.9,1.9],[3.1,-1.7]])P.things.push({name:"cone",x:xe.x+B,y:0,z:xe.z+se,turn:B})}function C(P,N,{x:U,z:T,r:y,colour:M,power:d},x){const S=u[P][N];S&&(S.visible=d>.01,S.position.set(U,T),S.width=S.height=y*2,S.tint=at(M),S.alpha=Math.min(1,d*1.35/h*x))}return{solids:s.map(({mesh:P})=>P),taken:b,get mend(){return n},get hole(){return p},get onRails(){return q},draw(P,{walkers:N,patches:U,flashes:T}){const{clock:y,still:M,burn:d,dim:x,evening:S,dark:A,damage:H}=P,I=[],Y=P.shift&&Object.fromEntries(["mender","sweeper","rail","cradle","broom","van"].flatMap(te=>{const Q=m(te,P.shift[te],y,M);return Q?[[te,Q]]:[]})),j=m("crew",H==null?void 0:H.crew,y,M),X=H&&{...H,crew:j};for(const{list:te}of s)te.clear();for(const te of u)for(const Q of te)Q.visible=!1;if(b.length=0,n=[0,-1],p=void 0,q=!1,Y){I.push(...ha(Y,y,M)),q=!!Y.rail;const te=t[pa(S,t.length)];if(A&&(n=[te.seed,.02]),Y.mender&&!(X!=null&&X.crew)){const Q=b0(Y.mender,y,te,M);I.push(Q.work),n=[te.seed,Q.level],Q.here&&b.push({x:te.x,z:-9.8,r:3.2})}}if(X){const te=va();I.push(te),V(te,X,P)}let B=0;const se=[0,0];for(const{workers:te,things:Q,lamps:He,sparks:Le}of I){for(const{x:L,y:F,z:G,turn:W,seed:re,gone:ye,walking:ie,pose:We}of te)B++,N.add(L,G,W,ie?ye*4.4:Math.PI,re,ie?1.1:0,-10-.1*We,Math.round(F*10)*2+.98),F<.2&&U.add(L,0,G,0,.46,.5,.62,0);for(const L of Q)this.put(L,d,U);for(const L of He){const F=L.high?1:0;C(F,se[F]++,L,x)}for(const{x:L,y:F,z:G,power:W}of Le)T.add(L,F,G,W*.8,0,0,0,0)}for(const{list:te,mesh:Q}of s)te.send(Q);return B},put({name:P,x:N,y:U,z:T,turn:y,lean:M=0,out:d=0},x,S){const A=f.get(P);if(!A)throw new Error(`Nobody has a ${P}`);A.list.add(N,U,T,y,d,M,0,x);const H=U<.2&&Ri[P];H&&S.add(N,0,T,y,...H,.75,0)}}}function Hi(e){let o,r,l,z=-1,a=!1;const v=i=>(i.source.autoGenerateMipmaps=!0,i.source.style.mipmapFilter="linear",i.source.update(),i),h=document.createElement("canvas");h.width=480,h.height=608;const t=h.getContext("2d"),f=()=>{document.hidden&&(o==null||o.rest())};document.addEventListener("visibilitychange",f);const c=tt(async()=>{const i=await D0("projections/cirque-nocturne.webp");a||(l=v(i),r||e(l))},i=>console.warn("The trapeze is empty tonight",i));return{update(i,s){if(i&&!l&&c.want(),!i||!s){o==null||o.rest();return}o??(o=G0(W0("projections/cirque-nocturne.mp4"))),document.hidden||o.run();const u=o.picture,b=u?Math.floor(u.currentTime*24):z;!u||b===z||(z=b,t.drawImage(u,0,0),!(!r&&!t.getImageData(180,200,120,120).data.some((n,p)=>p%4===0&&n>60))&&(r?r.source.update():e(r=v(Mo.from(h,!0)))))},rest(){o==null||o.rest()},dispose(){a=!0,document.removeEventListener("visibilitychange",f),o==null||o.dispose(),r==null||r.destroy(!0)}}}const Ps=$0.length+12;function Fi(){let e,o=0;return{draw({clock:r,still:l,event:z,rain:a,burn:v,dt:h},{walkers:t,patches:f,cars:c,flashes:i,headlamps:s}){if(i.clear(),z===void 0?e=void 0:(e===void 0||l)&&(e=r-z),e===void 0||r-e>ma)return o=0,{level:0,light:o,people:0};const u=r-e,b=(m,V)=>f.add(m,0,V,0,.46,.5,.62,0);let n=0,p=0,q=0;const w=l?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:xa(r,e);for(const m of w){c.add(m.x,0,m.z,m.turn,7,m.brake,0,v),f.add(m.x,0,m.z,m.turn,3.6,1.3,.8,0),s(m.x,m.z,m.turn,6.6,m.brake);for(const V of ga(m))n++,V.posing?q=1:q=Math.max(q,.5),t.add(V.x,V.z,V.turn,V.gone*4.4,V.seed,V.walking?.85:0,-V.wears,1.02),b(V.x,V.z)}return $0.forEach((m,V)=>{const C=wa(V,u);if(!C)return;const P=a>.15&&!m.camera&&oe(m.seed,21)<.5,N=m.camera&&!C.walking;n++;const U=C.walking||l?0:.06*Math.sin(r*1.7+m.seed);t.add(C.x,C.z,C.turn+U,C.walking?C.gone*4.4:Math.PI,m.seed,C.walking?1.3:0,P?1:N?-5:0,.92+.16*oe(m.seed,31)),b(C.x,C.z);const T=N&&!l?ya(V,r,q):0;T>.01&&(i.add(C.x+.4*Math.cos(C.turn),1.72,C.z-.4*Math.sin(C.turn),T,0,0,0,0),p+=T)}),o+=(Math.min(1,p*.3)-o)*Math.min(1,h*9),{level:l?1:ba(u),light:o,people:n}},rest(){e=void 0}}}const As={x:No.door,z:ot.kerb-2.4,r:8},_i=16,Ii=36,N0={icecream:5,police:4.6,bike:2.2,wagon:6},Bi={robber:0,police:1,robot:2,scoop:3},H0=e=>1+Math.floor(oe(e,3)*3);function Gi({surfaces:e,mesh:o,solid:r,thin:l,scene:z,ground:a,round:v}){const h=e(X0),t=(T,y,M=h)=>{const d=Ue(y);return{list:d,mesh:o(it(T,d),M,r)}},f=yr(),c=P0.slice(0,4).map((T,y)=>t(f[y],[1,8,2,1][y])),i=t(br(),1),s=t(kr(),1),u=t(zr(),1),b=t(qr(),2,e(Mr)),n=[...c,i,s,u,b],p=(T,y,M)=>({list:T,mesh:o(Vo(T),Ne.from({gl:{vertex:y,fragment:M},resources:{scene:z}}),l)}),q=p(Ue(260),Yr,Xr),w=p(Ue(70),$r,Wr),m=T=>{const y=new Vs(v);return y.anchor.set(.5),y.blendMode="add",y.tint=at(T),y.visible=!1,a.addChild(y),y},V=Array.from({length:12},()=>[m(16718370),m(2775807)]),C=Array.from({length:24},()=>m(16777215)),P=[...V.flat(),...C],N=(T,y,M,d,x)=>{T&&(T.visible=x>.01,T.position.set(y,M),T.width=T.height=d,T.alpha=Math.min(1,x))},U=()=>{for(const T of P)T.visible=!1};return{solids:n.map(T=>T.mesh),air:[q.mesh,w.mesh],reflection:w.mesh,draw(T,y,M,{walkers:d,patches:x,headlamps:S},A=-1,H=!1){for(const{list:L}of[...n,q,w])L.clear();U();const I=()=>{for(const{list:L,mesh:F}of[...n,q,w])L.send(F)},Y=T===void 0?Ta(A):T>Ve.t?Math.min(1,(T-Ve.t)/4):0;if(Y>0)for(let L=0;L<14;L++){const F=(y*.19+L/14)%1;q.list.add(Ve.x+(oe(L,91)-.5)*3+F*2,.2+F*5,Ve.z+(oe(L,92)-.5)*3,.6+F*1.7,0,.17*Y*Math.sin(Math.PI*F),L+99,0)}if(T===void 0)return I(),0;k0(T).forEach(({kind:L,x:F,z:G,turn:W,brake:re,beacon:ye,seed:ie},We)=>{c[P0.indexOf(L)].list.add(F,0,G,W,ie,re,3,Math.max(.4,M)),x.add(F,0,G,W,N0[L]/2+.35,L==="bike"?.5:1.3,.8,0),S(F,G,W,N0[L],re,.2);const Pe=.5+.5*Math.sin((y*1.5+ie*.37)*Math.PI*2),Qe=(ye&&L!=="icecream"?.36:0)*(.25+.75*M),[uo,lt]=V[We]??[];if(N(uo,F-1.5,G,21,Qe*(1-Pe)),N(lt,F+1.5,G,21,Qe*Pe),T>ge.street+3&&T<ge.crash+2.5&&ye&&re>.5&&L!=="wagon")for(let me=0;me<5;me++){const Ze=(y*.9+me*.2+ie*.13)%1;q.list.add(F-Math.cos(W)*(1.6+Ze),.4+Ze*1.5,G+Math.sin(W)*(1.6+Ze),.5+1.7*Ze,0,.26*(1-Ze)*Math.min(1,ge.crash+2.5-T),ie+me,0)}});const X=ka(T);X&&i.list.add(X.x,X.y,X.z,X.turn,1,0,6,X.tip);const B=za(T);B&&(s.list.add(B.x,B.y-.38,B.z,B.turn,1,0,7,B.size),N(C[22],B.x,B.z,5,.1),x.add(B.x,0,B.z,0,.6*B.size,.6*B.size,.6,0));const se=La(T);se&&(u.list.add(se.x,se.y,se.z,se.turn,2,0,3,1),N(C[23],se.x,se.z,26,.4*M));let te=0;for(const{who:L,x:F,y:G,z:W,turn:re,pose:ye,step:ie,pace:We,size:Pe,seed:Qe}of Ma(T)){const uo=Math.round(G*10)*2+Pe;te++,L==="robot"?b.list.add(F,W,re,ie,Qe,We,-8-ye*.1,uo):d.add(F,W,re,ie,Qe,We,L==="lady"?2:-(L==="police"?6:7)-ye*.1,uo),x.add(F,0,W,0,L==="robot"?1:.5,L==="robot"?1:.5,G>3?.2:.65,0)}let Q=0;for(const{head:L,tail:F,side:G,heavy:W}of qa(T)){if(G==="scoop"){q.list.add(...L,.3,0,1,H0(L[2]-L[0]>0?1:2),1);continue}w.list.add(...L,W?.69:.34,...F,Bi[G]+(W?4:0));const re=Q<14?C[Q++]:void 0;re&&(re.tint=at(z0[G]),N(re,L[0],L[2],W?13:7,W?.6:.32))}Sa(M0,T).forEach(({at:L,side:F,age:G})=>{F==="scoop"&&q.list.add(L[0],Math.max(.12,L[1]-G*G*5),L[2],.3+.12*Math.min(1,G*5),0,Math.min(1,(Pa-G)/2),H0(L[0]*7),1)});for(const L of Aa(M0,T,H)){const F=Ca[L.side];if(L.tail)w.list.add(...L.at,L.radius*1.4*Math.sqrt(L.power),...L.tail,F+8);else if(q.list.add(...L.at,L.radius,1,L.power,F,4),Q<22){const G=C[Q++];G.tint=at(z0[L.side]),N(G,L.at[0],L.at[2],L.radius*9,L.power*.72)}}const He=T-ge.crash;if(!H&&He>=0&&He<1.3){for(let L=0;L<18;L++){const F=(oe(L,113)-.5)*2.1+yo.turn,G=2+oe(L,114)*6,W=re=>[yo.x-Math.cos(F)*re*G,Math.max(.07,.2+re*(2+oe(L,115)*3)-4.9*re*re),yo.z+Math.sin(F)*re*G];w.list.add(...W(He),.09,...W(Math.max(0,He-.07)),10)}q.list.add(yo.x,.08,yo.z,1.8+He*5,0,.45*(1-He/1.3),41,3)}const Le=T-Ve.t;if(!H&&Le>=0&&Le<2.6)for(let L=0;L<22;L++){const F=L*2.4,G=Le/2.6,W=(1-Math.exp(-Le*3))*(1.5+oe(L,116)*3);q.list.add(Ve.x+Math.cos(F)*W,Ve.y+Le*.8+oe(L,117),Ve.z+Math.sin(F)*W,.44+W*.45,0,(1-G)*.36,L+113,5)}if(Le>0&&T<ge.leaves+4)for(let L=0;L<44;L++){const F=oe(L,51)*6.28,G=1.2+5.4*oe(L,52),W=5+6*oe(L,53),re=(W+Math.sqrt(W*W+2*9.8*Ve.y))/9.8,ye=Math.min(Le,re);q.list.add(Ve.x+Math.cos(F)*G*ye,Math.max(.1,Ve.y+W*ye-4.9*ye*ye),Ve.z+Math.sin(F)*G*ye,.15+.22*oe(L,54)*(Le>re?1.2:1),0,Math.min(1,(ge.leaves+4-T)/3),1,1)}return I(),te},searched:T=>{const y=k0(T).find(({kind:M})=>M==="icecream");return y&&T<ge.over+8?{x:y.x+1.2*Math.sin(T*.7),z:y.z+1.2*Math.sin(T*.9+1)}:{x:yo.x-3+2*Math.sin(T*.5),z:yo.z+5}},rest:U}}const bo=192,Di=15;function Wi(){const e=document.createElement("canvas");e.width=bo*2,e.height=bo*2+167;const o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e.width,e.height);const r=Mo.from(e,!0);r.source.autoGenerateMipmaps=!0,r.source.style.mipmapFilter="linear";const l=Pt.map(()=>{}),z=Pt.map(()=>-1),a=Pt.map(()=>!1);let v=!1;const h=()=>{for(const f of l)f==null||f.rest()},t=()=>{document.hidden&&h()};return document.addEventListener("visibilitychange",t),{texture:r,ready:a,play(f){v=!0;let c=!1;Pt.forEach((i,s)=>{var q;if(!f.some(w=>w.clip===s&&w.level>0)){(q=l[s])==null||q.rest();return}const b=l[s]??(l[s]=G0(W0("signs/"+i+".mp4")));document.hidden||b.run(),b.broken&&(a[s]=!1,z[s]=-1);const n=b.picture,p=n?Math.floor(n.currentTime*Di):-1;!n||p===z[s]||(z[s]=p,i==="cirque"?(o.save(),o.translate(0,bo*2),Ea(o,n,n.videoWidth,n.videoHeight,e.width,167),o.restore()):o.drawImage(n,s%2*bo,Math.floor(s/2)*bo,bo,bo),a[s]=c=!0)}),c&&r.source.update()},rest(){v&&(v=!1,h())},dispose(){document.removeEventListener("visibilitychange",t);for(const f of l)f==null||f.dispose();r.destroy(!0)}}}const $i=`${Se}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,Xi=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,Yi=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,j0=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,ji=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${j0}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,Ki=`#version 300 es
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
${j0}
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
}`,Ji=`${Se}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,Qi=`${Se}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,Zi=`${Se}${So}${Y0}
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
  float avenue = step(a.x, ${zo}.), side = step(a.y, ${st}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${zo}. - a.x : ${st}. - a.y) : min(a.x - ${zo}., a.y - ${st}.);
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
}`,e1=`${Se}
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
}`,o1=`${Se}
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
}`,t1=`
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
`,s1=`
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
`,a1=`${Se}${So}${Y0}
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
${s1}${t1}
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
  // Nothing that is plugged in burns during a power cut, but fires do.
  if (vOwn.x == 0. && !(kind == 6. && extra > 8.5 && extra < 9.5)) glow *= uMains;
  colour += glow;
  // Signs, posters and tickers are always in focus.
  float lettered = kind == 4. || kind == 5. || kind == 12. || kind == 14. ? 1. : 0.;
  finalColor = vec4(min(throughAir(colour, p, gl_FragCoord.xy), vec3(24.)), max(lettered, crisp(p)));
}`,r1=`${Se}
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
}`,i1=`${Se}${So}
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
}`,n1=`${Se}${So}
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
}`,l1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,c1=`${Se}${So}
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
}`,u1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,d1=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],f1=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],h1=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],Te=(e,o=1)=>"rgb("+[16,8,0].map(r=>Math.min(255,Math.round((e>>r&255)*o))).join()+")",Ot='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function p1(e,o,r,l,z){const a='"Times New Roman",Times,"Liberation Serif",serif',v=ne.wide,h=(t,f,c,i)=>{e.font=`700 ${c}px ${a}`,[...t].forEach((s,u)=>e.fillText(s,r+z/2+(u-(t.length-1)/2)*i/(t.length-1),l+f))};if(e.save(),e.beginPath(),e.rect(r,l,z,v),e.clip(),o){e.fillStyle="#000",e.fillRect(r,l,z,v),e.fillStyle="#ffe9cc",e.shadowColor="#ff5a28",e.shadowBlur=24;for(let t=0;t<2;t++)h("CIRQUE",38,58,290),h("NOCTURNE",126,112,650)}else{const t=e.createLinearGradient(0,l,0,l+v);t.addColorStop(0,"#e8cf9c"),t.addColorStop(.5,"#fff0cf"),t.addColorStop(1,"#dcbf88"),e.fillStyle=t,e.fillRect(r,l,z,v),e.fillStyle="#3a0d12",h("TONIGHT AT NINE",58,62,640),e.fillStyle="#a01226",e.font=`900 50px ${Ot}`,e.fillText("今宵　夜のサーカス",r+z/2,l+138,z*.84)}e.restore()}function v1(){var f;const e=ne.w,o=ne.h,r=e/qo,l=ne.tall,z=document.createElement("canvas");z.width=e,z.height=o;const a=z.getContext("2d");a.textAlign="center",a.textBaseline="middle",a.fillStyle="#08080c",a.fillRect(0,0,e,o);const v=(c,i,s=!1)=>{a.save(),a.lineJoin="round",a.shadowColor=Te(c),a.shadowBlur=26,a.strokeStyle=a.fillStyle=Te(c),a.lineWidth=7,i(),s&&a.fill(),a.stroke(),a.shadowBlur=0,a.strokeStyle="rgba(255,255,255,.72)",a.lineWidth=2,a.stroke(),a.restore()},h=(c,i,s,u,b,n)=>{a.save(),a.font=`900 ${u}px ${Ot}`,a.fillStyle=b,n&&(a.shadowColor=n,a.shadowBlur=30,a.fillText(c,i,s)),a.fillText(c,i,s),a.restore()};for(let c=0;c<qo;c++){const i=Ns[c%12],s=c*r,u=[...d1[c]],b=c%3===0,n=Math.min(l*.84/u.length,r*.98),p=Math.min(n*.9,r*.72),q=l/2-n*(u.length-1)/2;if(a.save(),a.beginPath(),a.rect(s,0,r,l),a.clip(),b){const w=a.createLinearGradient(0,0,0,l);w.addColorStop(0,Te(i,.7)),w.addColorStop(.5,Te(i,.8)),w.addColorStop(1,Te(i,.55)),a.fillStyle=w,a.fillRect(s+8,8,r-16,l-16),a.strokeStyle="rgba(255,255,255,.8)",a.lineWidth=6,a.strokeRect(s+16,16,r-32,l-32)}else a.fillStyle=Te(i,.07),a.fillRect(s,0,r,l),v(i,()=>{a.beginPath(),a.roundRect(s+16,16,r-32,l-32,26)}),c%3===2&&v(Ns[(c+5)%12],()=>{a.beginPath(),a.roundRect(s+30,30,r-60,l-60,18)});u.forEach((w,m)=>h(w,s+r/2,q+m*n+p*.04,p,b?"#fffaf0":Te(i,1.35),b?void 0:Te(i))),a.restore()}for(let c=0;c<hi;c++){if(c>15){p1(a,c===16,c%3*e/3,l+Math.floor(c/3)*ne.wide,e/3);continue}const i=((f=Rs[c])==null?void 0:f.light)||6974064,s=e/3,u=ne.wide,b=c%3*s,n=l+Math.floor(c/3)*u,p=h1[c],q=f1[c];a.save(),a.beginPath(),a.rect(b,n,s,u),a.clip();let w=Te(i,1.35),m=Te(i);if(p==="box"){const V=a.createLinearGradient(b,n,b+s,n);V.addColorStop(0,"#8d958a"),V.addColorStop(.5,"#aab0a2"),V.addColorStop(1,"#7d877a"),a.fillStyle=V,a.fillRect(b+5,n+5,s-10,u-10),a.fillStyle=Te(i,.7),a.fillRect(b+5,n+u-40,s-10,26),w=["#7a1414","#0c6a3c","#123a7a"][c%3],m=void 0}else if(p==="paint"||p==="dead")a.fillStyle=p==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][c%3],a.fillRect(b+5,n+5,s-10,u-10),a.strokeStyle=p==="dead"?"#5a574f":"#b98a3a",a.lineWidth=6,a.strokeRect(b+16,n+16,s-32,u-32),w=p==="dead"?"#8a867a":"#ffd98a",m=void 0;else if(a.fillStyle=Te(i,.06),a.fillRect(b,n,s,u),v(i,()=>{a.beginPath(),a.roundRect(b+18,n+18,s-36,u-36,p==="tube"?60:8)}),p==="bulbs")for(let V=0;V<34;V++){a.fillStyle=V%2?"#fff3b0":Te(i,1.3);for(const C of[32,u-32])a.beginPath(),a.arc(b+34+V*(s-68)/33,n+C,6,0,7),a.fill()}a.save(),a.translate(b+s/2,n+u*(p==="box"?.44:.52)),a.scale(Math.min(1,s*.86/(q.length*u*.5)),1),h(q,0,0,u*.56,w,m),a.restore(),a.globalCompositeOperation="multiply";for(let V=0;V<(p==="dead"?26:9);V++){const C=(V*7919+c*104729)%1e3/1e3,P=(V*3571+c*7307)%1e3/1e3,N=a.createLinearGradient(0,n,0,n+u*(.3+P*.7));N.addColorStop(0,`rgba(70,45,30,${.35+.4*P})`),N.addColorStop(1,"rgba(120,90,70,0)"),a.fillStyle=N,a.fillRect(b+C*s,n,5+P*20,u)}a.restore()}a.save(),a.font=`900 84px ${Ot}`,a.textAlign="left",a.fillStyle="#fff";{const c="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";a.translate(0,ne.ticker+50),a.scale(e/a.measureText(c).width,1),a.fillText(c,0,0)}a.restore();const t=Mo.from(z);return t.source.autoGenerateMipmaps=!0,t.source.style.mipmapFilter="linear",t.source.maxAnisotropy=8,t.source.update(),t}function m1(){const e=document.createElement("canvas");e.width=1024,e.height=1536;const o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";const r=(a,v,h,t,f,c=6,i=!1,s=Ot)=>{o.save(),o.font=`${i?800:700} ${t}px ${s}`;const u=Math.min(1,f/o.measureText(a).width);o.translate(v,h),o.scale(u,1),o.shadowColor="#fff",o.shadowBlur=22,o.strokeStyle=o.fillStyle="rgba(255,255,255,.95)",o.lineWidth=c,i?o.fillText(a,0,0):(o.globalAlpha=.16,o.fillText(a,0,0),o.globalAlpha=1,o.strokeText(a,0,0)),o.restore()},l='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';r("I T O",512,118,200,880,9,!1,l),r("夜は、あなたのもの",512,250,62,900,2,!0),r("N A R U",512,418,190,900,9,!1,l),r("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((a,v)=>{const h=v*256+128,t=[...a],f=690/t.length;o.save(),o.shadowColor="#fff",o.shadowBlur=14,o.strokeStyle="rgba(255,255,255,.8)",o.lineWidth=4,o.strokeRect(h-104,816,208,704),o.lineWidth=1.5,o.strokeRect(h-92,828,184,680),o.restore(),t.forEach((c,i)=>r(c,h,824+f*(i+.5),Math.min(f*.92,158),170,5))});const z=Mo.from(e);return z.source.autoGenerateMipmaps=!0,z.source.style.mipmapFilter="linear",z.source.maxAnisotropy=8,z.source.update(),z}const Hs=512,x1=`${Se}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,g1=`${Se}${So}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,F0=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,w1=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,y1=`${Se}${So}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${rt.size}. / ${Hs}.), middle = vec2(${rt.x}., ${rt.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function b1(e,o,r,l,z){const a=()=>Oo.create({width:16,height:16,scaleMode:"linear",format:z}),v=a(),h=a(),t=Oo.create({width:Hs,height:Hs,scaleMode:"nearest"}),f=new Us({uPart:Ut()}),c=(n,p,q)=>{const w=new De;return w.addChild(new Os({geometry:o,shader:Ne.from({gl:{vertex:n,fragment:p},resources:q})})),w},i=c(x1,g1,r),s=c(F0,w1,{uReflect:l,part:f}),u=c(F0,y1,r);let b="";return{resources:{...r,uAir:v.source,uShade:t.source},wet:h.source,resize(n,p){v.resize(Math.round(n/8),Math.round(p/8)*4),h.resize(Math.round(n/4),Math.round(p/4)),f.uniforms.uPart.set([1/h.width,1/h.height])},hang(){e.render({container:i,target:v})},draw(){e.render({container:s,target:h})},sun(n){const p=Array.from(n).join();p!==b&&(b=p,r.scene.update(),e.render({container:u,target:t}))},refresh(){b=""},dispose(){for(const n of[i,s,u])n.destroy({children:!0});for(const n of[v,h,t])n.destroy(!0)}}}const Zo=[-27,74,49],_0=[1.5,0,-5],Cs=41,Ts=420,I0=11,Ls=2600,Vt=64,et=66;function k1(e,o,r,l,z,a){const v=or(27),h=Sr(qi(v),Zo),t=!!e.gl.getExtension("EXT_color_buffer_float"),f=Va(v,Ts,h.counters),c=Ua(v),i=v1(),s=Pr();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();for(const{source:k}of[r])k.autoGenerateMipmaps=!0,k.style.mipmapFilter="linear",k.update();const u=k=>Oo.create({width:k,height:k,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),b={low:u(512),high:u(256),heights:u(512)},n=k=>{const R=new De,Z=new De,_=k/rt.size;return Z.scale.set(_),Z.position.set(78*_,122*_),R.addChild(Z),{outer:R,inner:Z}},p=n(512),q=n(256),w=(k,R,Z=16777215)=>{const _=new Vs(R);return _.anchor.set(.5),_.blendMode="add",_.tint=at(Z),k.addChild(_),_},m=h.lights.map(k=>{const R=w(k.high?q.inner:p.inner,s.round,k.colour);return R.position.set(k.x,k.z),R.width=R.height=k.r*2,{s:R,light:k}}),V=fi(Zo),C=V.spills.map(k=>{const R=w(k.high?q.inner:p.inner,s.round,k.colour);return R.position.set(k.x,k.z),R.width=R.height=k.r*2,{s:R,spill:k}}),P=w(p.inner,s.round,15134463),N=w(p.inner,s.round,14543103),U=[16718370,2775807].map(k=>w(p.inner,s.round,k));N.position.set(As.x,As.z),N.width=N.height=As.r*2;const T=Array.from({length:Vt},()=>{const k=w(p.inner,s.beam,16773334);return k.anchor.set(0,.5),k}),y=Array.from({length:Vt},()=>w(p.inner,s.round,16719888)),M=Array.from({length:6},()=>[w(q.inner,s.round,16769716),w(p.inner,s.round,16769716)]),d=n(512);function x(){e.render({container:d.outer,target:b.heights,clearColor:[0,0,0,1]}),b.heights.source.updateMipmaps()}{const{inner:k}=d;for(const{x0:R,x1:Z,z0:_,z1:_e,h:mo}of h.blocks){const Ce=new Vs(Mo.WHITE);Ce.position.set(R,_),Ce.width=Z-R,Ce.height=_e-_;const fe=Math.round(mo/rt.tall*255);Ce.tint=fe<<16|fe<<8|fe,k.addChild(Ce)}x()}const S=new Us({uCamera:Oa(),uEye:Je(Zo),uFocus:ee(),uSun:Je(),uSunColour:Je(),uSkyColour:Je(),uHaze:Jo(),uSignals:Jo(),uSize:Ut(),uAhead:Je(),uTime:ee(),uNight:ee(1),uWet:ee(),uSnow:ee(),uRain:ee(),uWind:ee(),uBlown:ee(),uFlash:ee(),uOpen:ee(1),uNeon:ee(1),uMains:ee(1),uOffice:ee(),uHomes:ee(),uMirror:ee(1),uPuddles:ee(1),uFilms:ee(1),uFairy:ee(),uGrit:ee(.75),uHolo:ee(1),uNocturne:ee(1),uGala:ee(),uMend:Ut([0,-1]),uAtHome:Jo(),uAtHome2:Jo(),uSpotFrom:Je([0,30,0]),uSpotTo:Je(),uSpot:ee(),uFilm:Je(),uFilmClip:Je(),uHoles:ee(),uHole:{value:new Float32Array(96),type:"vec4<f32>",size:24}}),A=S.uniforms,H=Oo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),I=Oo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),Y=new Ra({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),j=b1(e,Y,{uLow:b.low.source,uHigh:b.high.source,uHeights:b.heights.source,scene:S},H.source,t?"rgba16float":"rgba8unorm"),X=j.resources,B=new q0({colorTextures:[H.source],depth:!0}),se=new q0({colorTextures:[I.source],depth:!0}),te=[],{solid:Q,flipped:He,twoSided:Le,thin:L}=Ar(),F=(k,R,Z)=>{const _=new Os({geometry:k,shader:R,state:Z});return _.boundsArea={x:0,y:0,width:1,height:1},te.push(k,R),_},G=Wi(),W=k=>Ne.from({gl:{vertex:k,fragment:a1},resources:{...X,uSigns:i.source,uPosters:o.source,uReel:G.texture.source}}),re=W(X0),ye=F(vs(h),W(A0),Q),ie=Ue(Ts+h.guests.length+h.lurkers.length+Ps+Na.length+_i+Ei+2),We=F(it(Cr(),ie),W(Hr),Q),Pe=[...Tr(),Lr(),Er()].map(k=>{const R=Ue(Vt);return{list:R,mesh:F(it(k,R),re,Q)}}),Qe=(k,R={})=>Ne.from({gl:{vertex:A0,fragment:k},resources:{...X,uReflect:H.source,uSmear:j.wet,...R}}),uo=Qe(Zi),lt=F(vs(Si()),uo,Q),me=Ue(Ts+h.lurkers.length+Vt+Ps+Ii+Vi),Ze=F(Vo(me),Ne.from({gl:{vertex:$i,fragment:Xi},resources:{scene:S}}),L),Rt=Ue(h.vents.length*I0),Nt=F(Vo(Rt),Ne.from({gl:{vertex:r1,fragment:i1},resources:X}),L);[...h.vents].sort((k,R)=>k.z-R.z).forEach((k,R)=>{for(let Z=0;Z<I0;Z++)Rt.add(k.x,k.y,k.z,k.size,R*17+Z*1.37,k.rise,k.warm,k.rough?2:+k.market)}),Rt.send(Nt);const Ht=Ue(Ls),ct=F(Vo(Ht,!1),Ne.from({gl:{vertex:n1,fragment:l1},resources:X}),L);for(let k=0;k<Ls;k++)Ht.add(v(),v(),v(),k%5<2?0:1,0,0,0,0);Ht.send(ct);const Ft=Ue(90),ut=F(Vo(Ft,!1),Ne.from({gl:{vertex:c1,fragment:u1},resources:X}),Le);for(let k=0;k<90;k++)Ft.add(v(),v(),v(),v(),0,0,0,0);Ft.send(ut);const dt=Ue(Ps),Is=F(Vo(dt,!1),Ne.from({gl:{vertex:Ji,fragment:Qi},resources:{scene:S}}),L),Bs=Fi(),Gs=m1(),_t=Ne.from({gl:{vertex:e1,fragment:o1},resources:{scene:S,uFaces:o.source,uHands:r.source,uChef:Mo.EMPTY.source,uWords:Gs.source,uDancer:Mo.EMPTY.source}}),Ds=F(vs(V),_t,L),ft=new De;ft.addChild(Ds);let Ho=!1;const Ws=tt(async()=>{const{source:k}=await D0("projections/lucky-kumo.webp");Ho||(k.autoGenerateMipmaps=!0,k.style.mipmapFilter="linear",k.update(),_t.resources.uChef=k,a())},k=>console.warn("Lucky Kumo is away from his drum",k));Ws.want();let $s=!1;const It=Hi(({source:k})=>{_t.resources.uDancer=k,$s=!0,a()}),fo=Gi({surfaces:W,mesh:F,solid:Q,thin:L,scene:S,ground:p.inner,round:s.round});let ce,$e=!1;const K0=tr(),J0=tt(async()=>{const{createStage:k}=await At(async()=>{const{createStage:R}=await import("./stage-DzJfXLML.js");return{createStage:R}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url);Ho||(ce=k({renderer:e,lit:{...X,scene:S},mirror:H.source,mesh:F,solid:Q,thin:L,ground:p.inner,round:s.round,changed:a}),eo.push(...ce.solids),Xe.addChild(...ce.solids,...ce.sheets),Fo.addChild(...ce.floor),ho.addChild(...ce.air),a())},k=>console.warn("The heist could not be fetched",k));let le,Bt;const Q0=tt(async()=>{const[{createStand:k},{brokenRoad:R}]=await Promise.all([At(()=>import("./stage-BK4CGDQ4.js"),__vite__mapDeps([13,4,1,2,14,11,5,6,7,3,12,8,9,10,15,16]),import.meta.url),At(()=>import("./pit-B9YBRfOB.js"),__vite__mapDeps([16,1,2,11,5,6,7,3,4,14]),import.meta.url)]);Ho||(le=k({renderer:e,lit:{...X,scene:S},mirror:H.source,mesh:F,solid:Q,thin:L,ground:p.inner,round:s.round,changed:a}),Bt=Qe(R,{pit:le.pit}),te.push(Bt),eo.push(...le.solids),Xe.addChild(...le.solids),Fo.addChild(...le.floor),ho.addChild(...le.air),a())},k=>console.warn("The marines could not be fetched",k));let de;const Xs=new Set,Gt=k=>k!=null&&k.solids.length?(Xs.has(k)||(Xs.add(k),eo.push(...k.solids),Xe.addChild(...k.solids),ho.addChild(...k.air)),!0):!1,Z0=tt(async()=>{const{createTrial:k}=await At(async()=>{const{createTrial:R}=await import("./stage-PjgnZEvn.js");return{createTrial:R}},__vite__mapDeps([17,1,2,8,9,7,5,6,10,11,3,15]),import.meta.url);Ho||(de=k({lit:{...X,scene:S},mirror:H.source,mesh:F,solid:Q,thin:L,ground:p.inner,round:s.round,changed:a}),eo.push(...de.solids),Xe.addChild(...de.solids),Fo.addChild(...de.floor),ho.addChild(...de.air),a())},k=>console.warn("The Guest could not be fetched",k)),eo=[ye,We,...Pe.map(k=>k.mesh),...fo.solids],Dt=new De,Xe=new De,ea=new De;Xe.addChild(...eo),Dt.addChild(lt,ut,Ze);const Fo=new De,ho=new De;ho.addChild(Nt,...fo.air,ct,Is);const Wt=new Us({uPixel:Ut(),uFinish:Jo([1,1,1,1]),uTime:ee(),uNight:ee(1),uRough:ee()}),po=Oo.create({width:16,height:16,scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),Ys=(k,R={})=>{const Z=new Os({geometry:Y,shader:Ne.from({gl:{vertex:Yi,fragment:k},resources:{uScene:I.source,finish:Wt,...R}})}),_=new De;return _.addChild(Z),{sheet:Z,root:_}},$t=Ys(ji),Xt=Ys(Ki,{uSpread:po.source}),oo=Ni({hung:h.hung,mesh:F,shader:W(Fr),solid:Q,low:p.inner,high:q.inner,lamp:(k,R)=>w(k,s.round,R),range:To});eo.push(...oo.solids),Xe.addChild(...oo.solids);const vo=[0,0,0,0,0,0],{guests:oa,lurkers:js}=h;let $=0,Yt=0,Ks=0,ht,Ae=0,jt=0,Po=!1,Js=-100,Qs=-1,Zs=0,_o=!1;const Io=[0,0,0],ta=Array.from({length:3},(k,R)=>({seed:R*53+5,y:21+R*4,x:[-3.5,3.5,-5,4.6][R],way:R%2?1:-1,pace:13+R*2.3}));let Fe,Bo,e0=!1;const o0=()=>e0?{avenue:0,side:0,walk:2,left:0}:S0(Bo)?{avenue:Bo<Qo.live+16?2:0,side:Bo>Qo.live+18&&Bo<Qo.live+30?2:0,walk:0,left:0}:Fe===void 0||Fe<et||!ar(Fe)&&Fe>ge.leaves?rr($):{avenue:Fe>et+19&&Fe<ge.halts+40?2:0,side:Fe<et+15?2:0,walk:0,left:0},Kt=(k,R,Z)=>{$+=k;const _=o0();c.step(k,_,R),f.step(k,_,Z)};for(const k of f.people)k.shown=oe(k.seed,7)<.9;for(let k=0;k<530;k++)Kt(.1,.8,.9);function Ye(k,R,Z,_=!0){e.render({container:R,target:k,clear:_,clearColor:[...Z,1]})}return{prepare({heist:k,stand:R,mended:Z,wants:_,trial:_e}){return _e!==void 0&&(de?de.want():Z0.want(),!Gt(de==null?void 0:de.guest))?!1:(R||Z)&&(le?R&&(le.dress(),Gt(le.guest)):Q0.want(),R)?!!le:k?(ce?(gr(),ce.dress(_("skins"),_("sculpted"))):J0.want(),!!ce):!0},draw(k,R){var x0,g0,w0,y0;const{t:Z,still:_,hour:_e,day:mo,sunset:Ce,rain:fe,snow:to,storm:Ao,sea:t0,mains:xo,flash:sa,wants:ae,state:Ie,red:s0,pace:aa,crowds:so}=k,ke=1-mo-Ce*.55,Go=Fa(_e),Ee=_||ht===void 0?0:Math.max(0,Math.min(.1,Z-ht))*aa*(((x0=k.director)==null?void 0:x0.pace)??1);ht=Z,Ks=0;const a0=so&&!k.heist?so.fans:0,Jt=(Za(_e)*(1-.22*fe-.3*Ao)*.85+.15+(_e>7&&_e<18?.4:0))*(1+.35*a0),r0=Math.min(1.2,Go.traffic*Ie.trafficLevel*(1+((so==null?void 0:so.roads)??0)));this.prepare(k);const he=ce&&((g0=k.heist)==null?void 0:g0.t),i0=he!==void 0&&he<Qo.street-32,Qt=he===void 0?0:vr(he);Bo=he;const J=le&&k.stand&&ir(k.stand.t),ao=Gt(de==null?void 0:de.guest)?k.trial:void 0;$e=mr(he)||nr(J)||ao!==void 0;const pt=ao!==void 0||J!==void 0&&J>Eo.first+2&&J<Eo.ends,Zt=Ja(_e)&&!pt,ue=k.chase,vt=$e||S0(he)||Qa(J)||ue!==void 0&&ue>et&&ue<ge.leaves+7,n0=ue!==void 0&&vt&&Ee===0&&ue>et+20&&(Fe===void 0||ue-Fe>5);e0=lr(J);const l0=cr(J)?4:J!==void 0&&$e?J>Eo.first?3:1:$e?he>Qo.massacre?3:1:er(ue);Fe=ue;const es=K0(vt,$e,Ee);c.close(vt,n0||!!es),f.alarm(l0);for(let g=es?es.short:n0?9:0;g>0;g-=.1)Kt(.1,r0,Jt);for(let g=Ee;g>0;g-=.034)Kt(Math.min(.034,g),r0,Jt);const mt=o0(),os=ae("unifiedWind")?_a(Z,Ao,fe,to):.3+Ao*.7;Yt=Math.floor($/7200)>Math.floor(($-Ee)/7200)?0:Yt+os*Ee;const ts=ue===void 0||R?0:sr({t:ue-ge.street,length:ge.leaves+9-ge.street},9,7),c0=ts*ts*(3-2*ts),xt={eye:Zo,rest:_0,fov:Cs},{camera:gt="film",turn:wt}=k.director??{},u0=!R&&wt&&he!==void 0?ii(gt,he,wt):void 0,ra=he===void 0||R?void 0:u0?{...u0,near:1,tilt:0}:gt==="home"?{...xt,near:0,tilt:0}:xr(wr,he,xt,_),d0=!R&&wt&&J!==void 0?li(gt,J,wt):void 0,f0=ao===void 0?void 0:de.guest.hips(Ia(ao),Ba),pe=f0?Ga(ao,f0):J===void 0||R?ra:d0?{...d0,near:1,tilt:0}:gt==="home"?{...xt,near:0,tilt:0}:ui(J,xt,_),{width:ss,height:yt}=(R==null?void 0:R.target)??e,ro=(R==null?void 0:R.eye)??(pe==null?void 0:pe.eye)??Zo,Do=(R==null?void 0:R.rest)??(pe==null?void 0:pe.rest)??_0.map(g=>g*(1-c0)),h0=Ie.lowPower||R?1:yt<1200?1.25:1,io=Math.round(ss*h0),no=Math.round(yt*h0);(I.width!==io||I.height!==no)&&(se.resize(io,no,1),B.resize(Math.round(io/2),Math.round(no/2),1),po.resize(Math.round(io/4),Math.round(no/4)),j.resize(io,no)),Ws.want(),A.uAhead.set(Vr(A.uCamera,ro,Do,(R==null?void 0:R.fov)??(pe==null?void 0:pe.fov)??Cs-11*c0,ss/yt,pe==null?void 0:pe.tilt)),A.uEye.set(ro),A.uFocus=ae("blur")&&!R?Math.hypot(ro[0]-Do[0],pe?ro[1]-Do[1]:ro[1],ro[2]-Do[2]):0,A.uTime=$%7200,A.uNight=ke*(.15+.85*xo),A.uWet=Math.max(ae("puddles")?k.wet:k.wet*.5,fe*.8),A.uPuddles=+ae("puddles"),A.uRain=fe,A.uSnow=Math.max(to,k.regulars.lying),A.uWind=os,A.uBlown=Yt,A.uFlash=Math.max(sa,he===void 0||_?0:_r(he),J===void 0||_?0:Ir(J))*+ae("lightning"),A.uOpen=Zt?1:0,A.uMains=J===void 0?1:1-.995*ps(J)+.5*ur(J),A.uNeon=Ie.neonLevel*(.35+.65*Go.neon)*1.15*(.03+.97*xo),A.uOffice=Go.office*.8*xo,A.uHomes=Go.homes*.72*xo,A.uFilms=+(ae("films")&&!_),A.uFairy=+k.festive;const Be=A.uGrit=Ie.grit,bt=k.ads&&ae("holoAds")?Ie.neonLevel*(.22+.78*ke)*xo:0;A.uHolo=bt;const as=+ae("nocturne")*(1+.9*(1-ke))/(.22+.78*ke);It.update(bt*as>.01,!_&&!Ie.lowPower),A.uNocturne=$s?as:0,A.uSignals.set(pe&&pe.near>.5?[9,9,9,0]:[mt.avenue,mt.side,mt.walk,mt.left]);const kt=Math.max(fe*.85,to*.7,Ao),p0=1-kt,rs=(g,E,D)=>[0,1,2].map(K=>g[K]*(1-mo-Ce)+E[K]*mo+D[K]*Ce),zt=rs([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(g=>g*(1-.35*kt)*(1+.25*to));A.uSkyColour.set(zt),A.uSun.set(Ur(Ce>mo?[-.72,.34,.52]:[-.52,.78,.36])),A.uSunColour.set(rs([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(g=>g*p0*p0));const is=(g,E)=>{if(s0>0)for(let D=0;D<3;D++)g[D]=g[D]+(E[D]-g[D])*s0};is(A.uSkyColour,[.15,.022,.026]),is(A.uSunColour,[.95,.075,.045]);const ia=ae("haze")?Ie.fogLevel:0;A.uHaze.set([...rs([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((g,E)=>g*(1+.3*kt)+[.03,.034,.052][E]*t0*ke),(.0014-6e-4*mo+.0026*fe+.002*Ao+.0045*to+8e-4*Ce)*ia+.024*t0]),is(A.uHaze,[.085,.01,.012]);const ns=k.ads&&ae("films")&&!_&&!Ie.lowPower&&xo>.5,Wo=Da($).map(g=>({...g,level:ns?g.level:0}));ns?G.play(Wo):G.rest(),Wo.forEach((g,E)=>{const D=G.ready[g.clip]?g.level:0;Io[E]=ns?Io[E]+Math.max(-Ee/.9,Math.min(Ee/.9,D-Io[E])):0}),A.uFilm.set(Io),A.uFilmClip.set([Wo[0].clip,Wo[1].clip,Wo[2].clip]),Zs=Io.filter(g=>g>0).length;const{regulars:lo}=k;lo.homes.forEach((g,E)=>{vo[E]=Ee?vo[E]+(g-vo[E])*Math.min(1,Ee*5):g}),A.uAtHome.set(ae("neighbours")?vo.slice(0,4):[-1,0,0,0]),A.uAtHome2.set([vo[4],vo[5],lo.canvas.subject,lo.canvas.done]),A.uNeon*=1-.58*Qt;const na=A.uNeon,Mt=(.12+.88*ke)*(.04+.96*xo);for(const{s:g,light:E}of m){if(E.rough){g.alpha=Be>.12?E.power/To*(1+.3*Math.sin($*11+E.x)+.2*Math.sin($*17.3+E.z))*(.3+.7*ke):0;continue}if(E.garden){g.alpha=E.power/To*vo[5]*Mt;continue}if(E.pole){const D=.3*Be,K=E.seed<D+.12*Be;g.alpha=E.seed<D?0:Math.min(1,E.power*1.35/To*Mt)*(1-.22*Be)*(1-.7*Qt)*(K?.4+.5*+(Math.sin($*29+E.seed*80)>-.2):1);continue}if(E.seed!==void 0&&!E.market&&E.seed*7.31%1<.17*Be&&E.seed!==.5&&E.seed!==.3){g.alpha=0;continue}{const D=E.seed&&E.seed>.86&&!E.market?.75+.25*Math.sin($*23+E.seed*90):1;g.alpha=Math.min(1,E.power*1.35/To*Mt*D*(E.market?+Zt*(.94+.06*Math.sin($*5+E.seed*60)):E.seed!==void 0?na:1-.6*Qt))}}for(const{s:g,spill:E}of C)g.alpha=Math.min(1,E.power/To*bt*(E.theatre?as:1)*(.92+.08*Math.sin($*7+E.seed*60))*(E.seed>.88?.3+.5*+(Math.sin($*3.1+E.seed*9)>.1):1));ie.clear(),me.clear(),Pe.forEach(g=>g.list.clear());let qt=0;const la=ae("traffic"),we=Math.max(ke,.5*Ce,.45*kt)*1,ls=(g,E,D,K,ve,Oe=1)=>{const ze=T[qt],Ke=y[qt];if(!ze||!Ke)return;qt++;const fs=Math.cos(D),hs=-Math.sin(D);ze.visible=Ke.visible=we>.02,ze.position.set(g+fs*K/2,E+hs*K/2),ze.rotation=Math.atan2(hs,fs),ze.width=17,ze.height=9.5,ze.alpha=.3*we*Oe,Ke.position.set(g-fs*(K/2+.7),E-hs*(K/2+.7)),Ke.width=Ke.height=5,Ke.alpha=(.05+.26*ve)*we*Oe};if(la)for(const g of c.fleet){if(g.away>0)continue;const{x:E,z:D,turn:K}=Wa(g),ve=$a[g.kind],Oe=g.kind===0&&oe(g.seed,9)<.42?1:g.kind===2?2:0;Pe[g.kind].list.add(E,0,D,K,g.seed%997,g.brake,Oe,we),me.add(E,0,D,K,ve.long/2+.35,g.kind===3?.5:1.25,.8,0),ls(E,D,K,ve.long,g.brake,g.kind===3?.6:1),Ee&&g.v>6&&Math.abs(D)<4&&$-Js>15&&(Js=$,l(Math.sign(E)||1))}if(ae("cars")&&!vt)for(const g of ta){const E=((g.seed*37+$*g.pace)%330-90)*-g.way-60;Pe[4].list.add(g.x+Math.sin($*.3+g.seed)*.6,g.y+Math.sin($*.5+g.seed)*.5,E,g.way>0?Math.PI/2:-Math.PI/2,g.seed,.7,0,Math.max(.4,we))}const St=Math.floor($/78),v0=$-St*78,cs=!$e&&ae("cars")&&Be>.2&&(ue===void 0||ue<90)&&(_||v0<26),$o=_?9:v0;if(U.forEach(g=>g.visible=cs),P.visible=cs&&we>.1,A.uSpot=0,cs){const g=St%2?-1:1,E=g*(62-$o*5.6),D=-4+3*Math.sin($o*.4),K=25+Math.sin($o*.7),ve=D+11*Math.sin($o*.83),Oe=E-g*12+7*Math.sin($o*.57+1);Pe[4].list.add(D,K,E,g>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,we)),U.forEach((ze,Ke)=>{ze.position.set(D+(Ke?5:-5),E),ze.width=ze.height=26,ze.alpha=.28*we*+(($*2.3+Ke*.5)%1>.5)}),P.position.set(ve,Oe),P.width=P.height=10,P.alpha=.62*we,A.uSpotFrom.set([D,K-.3,E]),A.uSpotTo.set([ve,.1,Oe]),A.uSpot=we,Ee&&Qs!==St&&(Qs=St,z(g>0?1:-1))}if(ue!==void 0&&ue>ge.street&&ue<ge.leaves+6&&we>.1){const{x:g,z:E}=fo.searched(ue),D=.13*we*Math.min(1,ue-ge.street,ge.leaves+6-ue);P.visible=!0,P.position.set(g,E),P.width=P.height=14,P.alpha=D,A.uSpotFrom.set([-16,34,-20]),A.uSpotTo.set([g,.1,E]),A.uSpot=D}const je=!$e&&!i0&&ue===void 0?lo:void 0,Co=ae("trains")&&!(J!==void 0&&J>Eo.struck)&&!((w0=je==null?void 0:je.shift)!=null&&w0.rail)&&Go.trains>.03?Xa($):void 0;M.forEach(([g,E],D)=>{const K=Co?Co.way*(Co.along-D*18.2):999;if(g.visible=E.visible=Math.abs(K)<110&&ke>.05,!Co)return;const ve=Co.way>0?-38.8:-43.2;Pe[5].list.add(K,10.6,ve,Co.way>0?0:Math.PI,D,0,5,we),g.position.set(K,ve+3),E.position.set(K,ve+6),g.width=E.width=26,g.height=E.height=16,g.alpha=.16*ke,E.alpha=.06*ke}),A.uSunColour[0]>=.05&&j.sun(A.uSun),Ae=0;for(const g of f.people){if(pt||!g.shown||oe(g.seed,7)>Jt||(Ae++,!Or(A.uCamera,g.x,1,g.z,4)||($e&&!i0||J!==void 0&&J>=Dr&&J<Eo.ends)&&Math.abs(g.x)<17.5&&Math.abs(g.z)<13.5||pr(he,g.x,g.z)))continue;const E=g.task==="watch"&&g.v<.3?l0:0,D=E===1&&he===void 0&&Math.hypot(g.x,g.z)<27,K=E||g.task==="watch"?!1:fe>.15?oe(g.seed,21)<.84:to>.4?oe(g.seed,21)<.3:!1,ve=.92+.17*oe(g.seed,31),Oe=a0?Rr(so,oe(g.seed,71),oe(g.seed,73)):-1,ze=Oe>=0&&Oe===so.winner&&!K&&!_&&!E&&g.v<.3&&Math.sin($*.45+g.seed)>1-so.joy;ie.add(g.x,g.z,g.turn,g.phase,g.seed%997+(Oe+1)*Nr,g.v,ze||E===2&&oe(g.seed,61)<.7?-9.4:D?-9.3:+K,ve),me.add(g.x,0,g.z,g.turn,K?.62:.46,K?.62:.5,.62,0)}const Xo=Bs.draw({clock:$,still:_,event:ae("gala")?(y0=k.gala)==null?void 0:y0.t:void 0,rain:fe,burn:we,dt:Ee},{walkers:ie,patches:me,cars:Pe[6].list,flashes:dt,headlamps:ls});Ae+=Xo.people,A.uGala=Xo.level,f.close(Xo.level>0),N.alpha=.4*Xo.light,jt=oo.draw({clock:$,still:_,burn:we,dim:Mt,evening:lo.evening,dark:lo.dark,shift:je==null?void 0:je.shift,damage:je==null?void 0:je.damage},{walkers:ie,patches:me,flashes:dt}),Ae+=jt,dt.send(Is),A.uMend.set(oo.mend),f.avoid(oo.taken),Ae+=fo.draw(ue,$,we,{walkers:ie,patches:me,headlamps:ls},k.chaseAftermath,_),Ae+=(ce==null?void 0:ce.draw(he,$,_,me,ae("lightning"),ae("skins"),ae("sculpted")))??0,ao!==void 0&&de.draw(ao,ro,$,os,me),Ae+=(le==null?void 0:le.draw(J,$,_,me,k.mended,{eye:ro,rest:Do,fov:(R==null?void 0:R.fov)??(pe==null?void 0:pe.fov)??Cs},ae("lightning")))??0,lt.shader=le!=null&&le.broken?Bt:uo;const Yo=J===void 0?ce:le;A.uHoles=(Yo==null?void 0:Yo.missing)??0,Yo&&A.uHole.set(Yo.holes),oo.hole&&!A.uHoles&&(A.uHoles=1,A.uHole.set([...oo.hole[0],0,...oo.hole[1],0]));for(let g=qt;g<T.length;g++)T[g].visible=y[g].visible=!1;if(Zt&&fe<.3)for(const{x:g,y:E,z:D,turn:K,seed:ve}of oa)Ae++,ie.add(g,D,K+.12*Math.sin($*.4+ve),Math.PI,ve,0,0,Math.floor(E)*20+1.4);if(fe<.3&&!pt)for(const{x:g,y:E,z:D,turn:K,seed:ve}of Ya($))Ae++,ie.add(g,D,K,Math.PI,ve,0,0,E*20+.98);if(lo.watching){Ae++;const[g,E]=ja;ie.add(g,-12.4,-Math.PI/2+.2*Math.sin($*.19),Math.PI,377,0,0,E*20+.98)}const go=ae("neighbours")?Ka($,_e,lo.day,fe):void 0;go&&(Ae++,ie.add(go.x,go.z,go.turn,go.walking?go.gone*4.4:Math.PI,409,go.walking?.8:0,0,Uo.roof*20+.98)),js.forEach((g,E)=>{pt||(E+.5)/js.length>Be*.95||fe>.5&&E>24||(Ae++,ie.add(g.x,g.z,g.turn+.1*Math.sin($*.23+g.seed),Math.PI,g.seed,0,0,.98),me.add(g.x,0,g.z,0,.5,.5,.6,0))}),ie.send(We),me.send(Ze),Pe.forEach(g=>g.list.send(g.mesh)),Nt.visible=ae("steam");const m0=Math.max(fe,to)*Math.min(1,Ie.fallLevel);ct.visible=m0>.03&&!_,ct.geometry.instanceCount=Math.max(1,Math.round(Ls*Math.min(1,m0*(to>fe?1:.6+.4*Ao))));for(const[g,E]of[[p,b.low],[q,b.high]])e.render({container:g.outer,target:E,clearColor:[0,0,0,0]}),E.source.updateMipmaps();ut.visible=Be>.1,ut.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*Be))),Ds.visible=!R&&!$e&&(bt>.01||Xo.level>0);const{uHaze:us}=A,jo=[us[0],us[1],us[2]],ds=ae("reflections")||A.uWet>.05,ca=_o&&!ds;if(ds){A.uMirror=-1,A.uSize.set([io/2,no/2]),S.update();for(const g of eo)g.state=He;Ye(B,Xe,zt),Ye(B,ft,zt,!1),fo.reflection.visible&&!_&&Ye(B,fo.reflection,zt,!1),H.source.updateMipmaps(),_o=!0}else _o&&(Ye(B,ea,[0,0,0]),H.source.updateMipmaps(),_o=!1);(ds||ca)&&j.draw(),A.uMirror=1,A.uSize.set([io,no]),S.update();for(const g of eo)g.state=Q;j.hang(),ce==null||ce.shade(),Ye(se,Xe,jo),Ye(se,Dt,jo,!1),(he!==void 0||J!==void 0||ao!==void 0)&&Ye(se,Fo,jo,!1),Ye(se,ft,jo,!1),Ye(se,ho,jo,!1),I.source.updateMipmaps();const Ko=Wt.uniforms;Ko.uPixel.set([1/io,1/no]),Ko.uFinish.set([Ie.glowLevel*1.1,ae("vignette")?.5:0,ae("grain")?.03:0,1+.35*ke-.12*Ce+(J===void 0?0:R?1.5*ps(J):.55*ps(J)+2.4*dr(J))]),Ko.uTime=_?0:$%60,Ko.uNight=ke,Ko.uRough=Math.min(1,Be*(.35+.65*ke)),Wt.update(),$t.sheet.scale.set(po.width,po.height),e.render({container:$t.root,target:po}),Xt.sheet.scale.set(ss,yt),e.render({container:Xt.root,clear:!0,...R&&{target:R.target}}),Po=!0},refresh(){x(),j.refresh()},rest(){if(G.rest(),It.rest(),Bs.rest(),fo.rest(),ht=void 0,Po=!1,++Ks===Ha){for(const k of[se,B])k.resize(16,16,1);po.resize(16,16),j.resize(64,64),_o=!0}},snapshot:()=>({market:Po,marketPeople:Po?Ae:0,marketCrew:Po?jt:0,marketFilms:Po?Zs:0}),dispose(){Ho=!0,ce==null||ce.dispose(),le==null||le.dispose(),de==null||de.dispose(),Fo.destroy({children:!0}),G.dispose(),It.dispose(),ft.destroy({children:!0}),ho.destroy({children:!0}),Gs.destroy(!0),Xe.destroy({children:!0}),Dt.destroy({children:!0});for(const{root:k}of[$t,Xt])k.destroy({children:!0});j.dispose(),p.outer.destroy({children:!0}),d.outer.destroy({children:!0}),q.outer.destroy({children:!0}),new Set(te).forEach(k=>k.destroy()),B.destroy(),se.destroy(),H.destroy(!0),I.destroy(!0),po.destroy(!0),Y.destroy(),Object.values(b).forEach(k=>k.destroy(!0)),i.destroy(!0),s.round.destroy(!0),s.beam.destroy(!0)}}}const C1=Object.freeze(Object.defineProperty({__proto__:null,createStreet:k1},Symbol.toStringTag,{value:"Module"}));export{Zi as g,C1 as s};
