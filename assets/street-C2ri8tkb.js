const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-DTd_RlgX.js","./index-CKkWtacD.js","./index-BSUeD4ZU.css","./view-CdSypNeK.js","./shots-BMV5s52q.js","./lightning-CkI4PL0U.js","./vertices-B_sIA-D2.js","./kits-D8xSgBLU.js","./shaders-vZYPB5fd.js","./props-BzkdwC8G.js","./blaze-CrQnsCNl.js","./wreck-zNQdN8Qg.js","./shaders-DOMHr_OA.js","./stage-ChtIOm9b.js","./cams-CGDGZyKa.js","./pit-BLjVY4JX.js"])))=>i.map(i=>d[i]);
import{as as As,au as Os,dO as aa,a8 as vo,_ as ra,af as Co,eA as N0,eB as ze,eC as ye,eD as Uo,eE as wo,eF as Qo,eG as Lo,eH as Jo,A as oe,eI as ia,eJ as na,eK as m0,eL as la,eM as H0,T as yo,D as Tt,N as F0,eN as _0,eO as I0,eP as ca,eQ as ua,eR as fa,eS as da,eT as ha,eU as pa,eV as x0,bd as me,a_ as mo,eW as Ee,b0 as va,eX as ma,eY as xa,eZ as ga,e_ as wa,e$ as ya,ba,bc as ka,bp as g0,P as Re,S as Cs,f0 as za,f1 as Ma,f2 as w0,f3 as Mt,f4 as qa,J as Eo,a6 as Ts,b3 as Lt,b as Be,aq as Ls,f5 as Sa,f6 as Pa,b2 as ee,b4 as Ye,a7 as Xo,b5 as Aa,ap as Ca,aM as y0,f7 as Ta,f8 as La,f9 as Ea,fa as Va,fb as Ua,fc as Oa,fd as Ra,fe as Na,ff as Ha,fg as Fa,fh as _a,fi as Ia,fj as Ba,fk as Ga,I as Da,fl as Wa,e as $a,Y as Yo,fm as Xa,fn as Ya,fo as cs,ab as ja,fp as Ka,fq as Ja,fr as Qa,fs as us,ft as Za,fu as er,ak as or}from"./index-CKkWtacD.js";import{s as tr,k as sr,m as ar,n as b0,p as rr,q as ir,v as nr,r as lr,A as cr}from"./view-CdSypNeK.js";import{m as tt,M as O,a as Ve,b as ot,x as Zo,k as B0,g as ur,C as k0,c as fr,y as dr,e as hr,j as pr,r as vr,f as To,n as mr,z as xr,s as gr,o as fs,p as wr,d as yr,A as br,B as kr,h as zr,u as Mr,D as qr,E as Sr,F as Pr,l as z0,i as Ar,G as Cr}from"./vertices-B_sIA-D2.js";import{a as Tr}from"./lightning-CkI4PL0U.js";import{a as Lr}from"./shots-BMV5s52q.js";import{p as Er,v as Vr,e as Ur}from"./cams-CGDGZyKa.js";import{c as Or,d as Rr,p as Nr,b as Hr,s as qe,l as ko,e as G0,M as et,g as Po}from"./shaders-vZYPB5fd.js";const Fr=16.5,_r=[-.36,-.62,.62],Ir=1.8,Br=8,Gr={cop:{far:[7.6,3,15],up:[.5,-.9,7]},brute:{far:[10.5,4.5,17],up:[.3,-1.4,8]}},Dr=.3,M0=-.3,qt=.5,ds=3,q0=(e,o,r)=>[e[0]+Math.sin(o)*r,e[1],e[2]+Math.cos(o)*r],hs=([e,o,r],l)=>l<0?e+(e-o)*l:e+(r-e)*l;function Vo(e,o){let r=[0,0,0],l=0;for(let k=0;k<6;k++){const a=tr(o-k*.06);if(!(a!=null&&a[e]))continue;const{film:p,t:h}=e==="brute"&&a.foe?a.foe:{film:a.film,t:a.t};r=Os(r,p.partAt(e,Lr.chest,h)),l++}return l?[r[0]/l,r[1]/l,r[2]/l]:void 0}function Wr(e){const o=Vo("cop",e),r=Vo("brute",e);if(!o||!r)return M0;const l=r[0]-o[0],k=r[2]-o[2];if(Math.hypot(l,k)<.5)return M0;const p=Math.atan2(-k*Math.sign(l||1),Math.abs(l));return p*Math.min(1,(Math.PI/2-Math.abs(p))/Dr)}const S0=new Map;function $r(e){let o=0,r=0;for(let l=Math.ceil((e-ds)/qt);l*qt<e+ds;l++){let k=S0.get(l);k===void 0&&S0.set(l,k=Wr(l*qt));const a=1-((l*qt-e)/ds)**2;o+=k*a,r+=a}return o/r}const Xr=4.4,P0=[.46,.9,1.4,1.9,2.4],Yr=[-1.2,-.8,-.4,0,.4,.8,1.2],jr=(e,o)=>Math.max(...Yr.map(r=>{const[l,,k]=e(o+r);return P0.filter(a=>sr([l,k],o+r,a)).length/P0.length*(1-(r/1.25)**2)}));function Kr(e,o,{round:r,up:l,near:k}){if(e==="street"){const u=Vo("cop",o),b=Vo("brute",o),n=u&&b?As(u,b,.5):u??b??[1.2,1.9,-2],[v,,q]=q0([0,0,0],hs(_r,r),Fr),w=v-n[0],m=q-n[2],V=Math.hypot(w,m)||1,C=Math.max(1,Br/V);return{eye:[n[0]+w*C,Ir+Math.max(0,l)*3.2,n[2]+m*C],rest:[n[0],n[1]-Math.min(0,l)*2,n[2]],fov:34-17*k}}const a=e==="first"?"cop":e==="second"?"brute":void 0,p=a&&Vo(a,o);if(!p)return;const{far:h,up:t}=Gr[a],d=u=>q0(Vo(a,u)??p,$r(u)+Math.PI*r,hs(h,-k)),[c,,i]=d(o),s=Math.max(.45,p[1]+hs(t,l));return{eye:[c,s+Math.max(0,Xr-s)*jr(d,o),i],rest:p,fov:40}}const ps=([e,o,r],l)=>l<0?e+(e-o)*l:e+(r-e)*l;function Jr(e,o){let r=[0,0,0],l=0;for(let k=0;k<5;k++){const a=Er(o-k*.09).find(p=>p.name===e);a&&(r=Os(r,[a.x,(a.y??0)+1.25,a.z]),l++)}return l?[r[0]/l,r[1]/l,r[2]/l]:void 0}function Qr(e,o,{round:r,up:l,near:k}){if(e==="street"){const d=aa(o),c=d?[vo.x,4.5,vo.z]:[vo.x,1.4,vo.z+2],i=ps([-.42,-.72,.5],r),s=d?21:16;return{eye:[Math.sin(i)*s,1.8+Math.max(0,l)*5,vo.z+2+Math.cos(i)*s],rest:[c[0],c[1]-Math.min(0,l)*6,c[2]],fov:(d?46:38)-18*k}}const a=e==="first"?"salazar":e==="second"?"amos":void 0,p=a&&Jr(a,o);if(!p)return;const h=Math.atan2(p[0]-vo.x,p[2]-vo.z)+.5+Math.PI*r,t=ps([4.6,2.2,12],-k);return{eye:[p[0]+Math.sin(h)*t,Math.max(.4,p[1]+ps([.55,-.8,6],l)),p[2]+Math.cos(h)*t],rest:Os(p,[0,.25,0]),fov:44}}const Zr=[-9,17.5,32];function ei(e,o,r=!1){const l=Vr(e),k=ra((e-Co.spine)/1.2),a=l.from??Zr,p=r?0:l.shake??0,h=i=>p*.32*Math.sin(e*(47+i*9)+i*2),t=[l.x+h(0),(l.y??2.5)+h(1),l.z+h(2)],d=[l.x+a[0],(l.y??2.5)+a[1],l.z+a[2]],c=2*Math.atan(l.wide/2/Math.hypot(...a))*180/Math.PI;return{eye:As(o.eye,d,k),rest:As(o.rest,t,k),fov:o.fov+(c-o.fov)*k,near:k,tilt:(l.tilt??0)*k}}const ao=5527647,Rs=1776674,go={x:24.5,y:10.3,z:19.5};function oi(e){const o=[],r=[],l=[],k=[],a=[],p=[],h=[],t=(s,u)=>s+(u-s)*e(),d=s=>s[Math.floor(e()*s.length)],c=tt();return{m:c,random:e,between:t,pick:d,forget:s=>{const u=[o,r,l,k,a,p,h],b=u.map(v=>v.length),n=c.mark();s(),c.back(n),u.forEach((v,q)=>{v.length=b[q]})},lights:o,vents:r,blocks:l,guests:k,lurkers:a,counters:p,hung:h}}const Me={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function ti(e){const o=tt(),r=[],l=([p,h,t],d,c,i,s,u,b=0)=>{const n=e[0]-p,v=e[2]-t,q=Math.hypot(n,v),w=n/q,m=v/q,V=Math.cos(i),C=Math.sin(i),S=[m,0,-w],N=[-w*C,V,-m*C],U=[w*V,C,m*V],T=(y,M)=>[0,1,2].map(f=>[p,h,t][f]+S[f]*(y-.5)*d+N[f]*M*c+U[f]*b);for(let y=0;y<s;y++)for(let M=0;M<s;M++){const f=y/s,x=(y+1)/s,P=M/s,A=(M+1)/s,H=Y=>u[0]+(u[2]-u[0])*Y,_=Y=>u[1]+(u[3]-u[1])*Y;o.quad(T(f,P),T(x,P),T(x,A),T(f,A),[H(f),_(P),H(x),_(A)])}},k=[0,0,1,1],a=(p,h,t,d,c,i,s,u)=>o.use({kind:Me.beam,colour:s,seed:u}).turned([p,h,t],[[d,0],[(d+c)/2,i/2],[c,i]],28);a(38,.1,0,2.2,10,13,16730800,.11),o.use({kind:Me.face,colour:16734900,seed:.11,sway:4}),l([39.5,4,2],25.5,22.6,.5,40,k);for(let p=0;p<4;p++)o.use({kind:Me.word,colour:5955839,seed:.13,extra:p}),l([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],p*.22);r.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),a(-40,.1,0,1.6,6,9,4915160,.37),o.use({kind:Me.hand,colour:8060902,seed:.37,sway:3.5}),l([-40,2.4,0],24,24,.42,32,k);for(let p=0;p<4;p++)o.use({kind:Me.word,colour:16765024,seed:.41,extra:p}),l([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],p*.2);r.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),o.use({kind:Me.chef,colour:16756832,seed:.29,sway:1.6}),l([go.x,go.y+2.6,go.z],9.4,10.4,.38,24,k),a(go.x,go.y+2.55,go.z,1.6,3.4,5,16752704,.29);{const{x:p,y:h,z:t}=N0,d=16730764;o.use({kind:Me.beam,colour:d,seed:.52,extra:1}).turned([p,h+.7,t],[[1.5,0],[3,6],[4.6,12]],28),o.use({kind:Me.dancer,colour:d,seed:.52}),l([p,h+2,t],11.45,14.5,.38,1,k),r.push({x:p,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:p,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let c=0;c<4;c++)o.use({kind:Me.sky,colour:16770752,seed:c/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([p,h,t,d,c])=>{const i=[5810431,16730736,13623551,10119935][d];for(let s=0;s<5;s++)o.use({kind:Me.word,colour:i,seed:c,extra:s}),l([p,h,t],4.2,12.1,.3,1,[d/4,1,(d+1)/4,800/1536],s*.24);r.push({x:p,z:t+2,r:12,colour:i,power:.6,seed:c})});for(const p of[0,.5]){const d=[];for(let i=0;i<=30;i++){const s=i/30,u=4.6-s*8.6,b=1.25*Math.sin(Math.PI*Math.min(1,s*.93+.055)**.62)**.85+.05,n=b*1.08,v=b*.82;d.push(Array.from({length:17},(q,w)=>{const m=w/16*Math.PI*2;return[u,Math.cos(m)*n,Math.sin(m)*v]}))}o.use({kind:Me.koi,colour:16740400,seed:p});for(let i=0;i<30;i++)for(let s=0;s<16;s++)o.quad(d[i+1][s],d[i][s],d[i][s+1],d[i+1][s+1],[(i+1)/30,s/16,i/30,(s+1)/16]);o.use({kind:Me.fin,colour:16751200,seed:p});const c=(i,s,u,b)=>{for(let n=0;n<6;n++){const v=(q,w,m)=>[q[0]+(w[0]-q[0])*m,q[1]+(w[1]-q[1])*m,q[2]+(w[2]-q[2])*m];o.quad(v(i,s,n/6),v(i,s,(n+1)/6),v(b,u,(n+1)/6),v(b,u,n/6),[0,n/6,1,(n+1)/6])}};c([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),c([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),c([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const i of[-1,1])c([2.4,-.35,i*.75],[1.4,-.4,i*.8],[-.4,-.7,i*3],[1.3,-.6,i*3.1])}r.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let p=0;p<18;p++)for(const h of[-1,1])o.use({kind:Me.moth,colour:p%3?16765498:7012330,seed:p/18,extra:h}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return o.use({kind:Me.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...o.build(),spills:r}}const bo=12,si=18,ne={w:2304,h:2048,tall:768,wide:192,ticker:1920},Es=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],Vs=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function ai({m:e,random:o,between:r,pick:l,lights:k,vents:a,hung:p}){function h(s,u,b,n,v,q=Math.floor(o()*bo)){const w=n*.25,m=o(),V=Vs[q%12],C=q/bo,S=[C,ne.tall/ne.h,C+1/bo,0],N=3.1;v==="z"&&p.push({x:s,y:u,z:b,h:n,seed:m,which:q}),e.use({colour:Rs}).box([s,u,b],v==="z"?[w+.16,n+.16,.3]:[.3,n+.16,w+.16]),e.use({kind:O.sign,glow:N,seed:m}),v==="z"?e.quad([s-w/2,u-n/2,b+.17],[s+w/2,u-n/2,b+.17],[s+w/2,u+n/2,b+.17],[s-w/2,u+n/2,b+.17],S):e.quad([s-.17,u-n/2,b-w/2],[s-.17,u-n/2,b+w/2],[s-.17,u+n/2,b+w/2],[s-.17,u+n/2,b-w/2],S),k.push({x:v==="z"?s:s-2,z:v==="z"?b+2:b,r:n*1.05+1.5,colour:V,power:.36,high:!0,seed:m},{x:v==="z"?s:s-3,z:v==="z"?b+3:b,r:9,colour:V,power:.28*Math.max(.15,1-u/26),seed:m})}let t=[];const d=()=>{if(!t.length){t=Es.map((s,u)=>u);for(let s=t.length-1;s>0;s--){const u=Math.floor(o()*(s+1));[t[s],t[u]]=[t[u],t[s]]}}return t.pop()};function c(s,u,b){const n=d(),v=Es[n],q=o(),w=4.5,m=n>13,V=(y,M,f)=>u==="z"?[y,M,f]:[f,M,y];e.use({kind:O.shop,colour:v.light||3158840,seed:n+q*.98,glow:1,extra:w}).quad(s(0,0,.1),s(w,0,.1),s(w,3.45,.1),s(0,3.45,.1),[0,0,w,3.45]),e.use({colour:l([3813418,2830390,4861738,3095094]),seed:q}).box(s(-.12,1.9,.2),V(.26,3.8,.4)).box(s(w/2,3.52,.3),V(w+.2,.16,.6));const C=Math.floor(n/3),S=n%3/3,N=(ne.tall+C*ne.wide)/ne.h,U=.22;if(e.use({kind:O.sign,glow:m?.12:2.5,seed:m?.5:q}).quad(s(.05,3.62,.34),s(w-.05,3.62,.34),s(w-.05,4.75,.34-U),s(.05,4.75,.34-U),[S,N+ne.wide/ne.h,S+1/3,N]),v.power){const[y,,M]=s(w/2,0,1.7);k.push({x:y,z:M,r:6.2,colour:v.light,power:v.power,seed:m?.5:q})}const T=(y,M,f,x)=>{for(let P=0;P<=y;P++)e.use({kind:O.lamp,colour:M[P%M.length],glow:5,extra:5,seed:P/6%1}).box(s(w*P/y,f,x),[.15,.15,.15])};if(n===0){for(let x=0;x<5;x++)e.use({kind:O.cloth,colour:9382430,sway:1,seed:o()}).quad(s(.5+x*.72,2.3,.55),s(1.16+x*.72,2.3,.55),s(1.16+x*.72,3.3,.5),s(.5+x*.72,3.3,.5));const[y,M,f]=s(w-.5,5.2,.7);a.push({x:y,y:M,z:f,size:1.7,rise:9,warm:1,market:!1}),e.use({colour:ao}).box([y,4.4,f],[.4,1.9,.4])}else if(n===1)T(14,[16765503,16727406,3528447],3.5,.65),T(14,[16727406,3528447,16765503],4.85,.3);else if(n===2)for(let y=0;y<3;y++)e.use({colour:16759088,kind:O.lamp,glow:1.6}).turned(s(.5+y%2*.5+(y===2?-.25:0),y===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(n===3||n===4){const y=n===3?16722474:2817930,M=s(w-.4,5.9,1);for(const f of[[1.7,.55],[.55,1.7]])e.use({kind:O.lamp,colour:y,glow:3.4,extra:n===3?6:0,seed:q}).box(M,u==="z"?[f[0],f[1],.3]:[.3,f[1],f[0]]);k.push({x:M[0],z:M[2],r:4.5,colour:y,power:.5,seed:q})}else if(n===6)for(let y=0;y<11;y++){const M=.4+y%4*.9+r(-.1,.1),f=Math.floor(y/4)*.72,x=s(M+(f?.3:0),f+.36,1.1+r(-.1,.15));e.use({colour:l([3878696,5592666,2500395]),seed:o()}).box(x,[.8,.68,.7],b);const P=(A,H)=>s(M+(f?.3:0)+A,f+.36+H,1.62);e.use({kind:O.shop,colour:8038655,seed:16+o()*.98,glow:1,extra:.6}).quad(P(-.3,-.22),P(.3,-.22),P(.3,.24),P(-.3,.24),[0,0,.6,.46])}else if(n===7){const y=s(w/2,6.6,1.2),M=1.25;for(let f=0;f<26;f++){const x=f/26*Math.PI*2,P=16*Math.sin(x)**3/16,A=(13*Math.cos(x)-5*Math.cos(2*x)-2*Math.cos(3*x)-Math.cos(4*x))/16;e.use({kind:O.lamp,colour:16726662,glow:5.5,extra:5,seed:f/13%1}).box(u==="z"?[y[0]+P*M,y[1]+A*M,y[2]]:[y[0],y[1]+A*M,y[2]+P*M],[.2,.2,.2])}k.push({x:y[0],z:y[2],r:6,colour:16726662,power:.7,seed:q})}else if(n===8)for(let y=0;y<6;y++)e.use({colour:12109e3,seed:o()}).box(s(.6+y%3*.95,.22+Math.floor(y/3)*.4,1),V(.85,.38,.6),0).use({kind:O.goods,colour:9417924,seed:o()*.9,glow:.5}).box(s(.6+y%3*.95,.43+Math.floor(y/3)*.4,1),V(.7,.06,.46));else if(n===12){const y=s(.35,1.5,.65);e.use({kind:O.lamp,colour:16777215,glow:2,extra:7}).turned(y,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([y[0],y[1]+1.5,y[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(n===13)for(let y=0;y<3;y++)e.use({colour:4863268}).box(s(1+y*1.2,.5,1),V(1,1,.5)).use({kind:O.goods,colour:l([9058858,3824250,10127962]),seed:o()*.9,glow:.3}).box(s(1+y*1.2,1.03,1),V(.9,.1,.42))}function i(s,u,b,n){e.use({kind:O.poster,glow:1.9,seed:n,extra:1}).quad(s,u,[u[0],u[1]+b,u[2]],[s[0],s[1]+b,s[2]],[0,1,1,0]);const v=-(u[2]-s[2]),q=u[0]-s[0],w=Math.hypot(v,q)||1;e.use({colour:ao});for(let m=0;m<=4;m++){const V=m/4;e.wire([s[0]+(u[0]-s[0])*V,s[1]-.3,s[2]+(u[2]-s[2])*V],[s[0]+(u[0]-s[0])*V-q/w*0,s[1]-1.6,s[2]+(u[2]-s[2])*V],.07)}k.push({x:(s[0]+u[0])/2-v/w*-4,z:(s[2]+u[2])/2+q/w*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:h,shopFront:c,poster:i}}const ri=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function ii(e){const{m:o,random:r,between:l,pick:k,forget:a,lights:p,vents:h,blocks:t,guests:d}=e,{hanging:c,shopFront:i,poster:s}=ai(e);function u(n,v,q,w,m,V){const C=v-n,S=w-q;o.use({kind:O.roof,colour:k([4934997,5722959,4147022,5917253]),seed:r()}).quad([n,m,w],[v,m,w],[v,m,q],[n,m,q],[0,0,C,S]),o.use({colour:6973290,seed:.3});for(const y of[q+.15,w-.15])o.box([(n+v)/2,m+.45,y],[C,.9,.3]);for(const y of[n+.15,v-.15])o.box([y,m+.45,(q+w)/2],[.3,.9,S-.6]);if(V)return;const N=n+C*l(.2,.8),U=q+2.6;o.use({colour:7828076,seed:.5}).box([N,m+1.4,U],[3.2,2.8,3.2]).use({colour:2830390}).box([N,m+1.1,U+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:O.lamp}).box([N,m+2.45,U+1.7],[.5,.16,.16]),p.push({x:N,z:U+2.6,r:3.6,colour:16761466,power:.5,high:!0});const T=Math.max(1,Math.floor(S/8));for(let y=0;y<T;y++){const M=q+S*(y+.62)/T,f=Math.floor(l(2,Math.min(7,C/2)));for(let x=0;x<f;x++){const P=n+1.6+x*1.75;if(P>v-1.4)break;o.use({colour:10132638,seed:r()}).box([P,m+.65,M],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:r()}).turned([P,m+1.21,M],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([n+C*.5,m+.22,M+1.1],[C*.8,.16,.16]).box([n+C*.5,m+.22,M+1.4],[C*.8,.1,.1])}if(r()<.55){const y=v-2.6,M=w-2.8;o.use({colour:10259316,seed:r()}).turned([y,m+1.5,M],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:ao});for(const[f,x]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([y+f*.85,m+.75,M+x*.85],[.12,1.5,.12])}if(r()<.6){const y=n+C*.3,M=q+S*.3,f=l(4,9);o.use({colour:ao}).wire([y,m,M],[y,m+f,M],.06),o.box([y,m+f/2,M],[.12,f,.12]).use({colour:16722464,kind:O.lamp,glow:5,seed:.77,extra:2}).box([y,m+f,M],[.28,.28,.28])}if(r()<.5){const y=q+S*.5,M=n+1.5,f=Math.min(v-1.5,M+7);o.use({colour:ao}).box([M,m+1.1,y],[.08,2.2,.08]).box([f,m+1.1,y],[.08,2.2,.08]).wire([M,m+2.1,y],[f,m+2.1,y],.025);for(let x=M+.5;x<f-.6;x+=.95)o.use({colour:k([14210248,9348792,12085852,13218410,5991306]),kind:O.cloth,sway:1,extra:3}).quad([x,m+1.05,y],[x+.7,m+1.05,y],[x+.7,m+2.1,y],[x,m+2.1,y]).quad([x+.7,m+1.05,y-.02],[x,m+1.05,y-.02],[x,m+2.1,y-.02],[x+.7,m+2.1,y-.02])}r()<.5&&h.push({x:n+C*.7,y:m+1.4,z:q+S*.4,size:1.6,rise:5,warm:.1,market:!1})}function b(n,v,q,w,m,V=Math.floor(r()*4),C=!0,S=0,N=!1){const U=r(),T=k(ri);t.push({x0:n,x1:v,z0:q,z1:w,h:m});const y=(M,f)=>{const x=Math.hypot(f[0]-M[0],f[2]-M[2]);o.use({kind:O.facade,colour:T,seed:V+U*.98,glow:C?1:0,extra:x}).quad([M[0],0,M[2]],[f[0],0,f[2]],[f[0],m,f[2]],[M[0],m,M[2]],[0,0,x,m])};if(y([n+S,0,w],[v,0,w]),y([n,0,q],[n,0,w-S]),S&&y([n,0,w-S],[n+S,0,w]),y([v,0,w],[v,0,q]),y([v,0,q],[n,0,q]),S?o.use({kind:O.roof,colour:4934997,seed:.4}).quad([n+S,m,w],[v,m,w],[v,m,q],[n+S,m,q],[0,0,9,9]).quad([n,m,w-S],[n+S,m,w],[n+S,m,q],[n,m,q],[0,0,9,9]):u(n,v,q,w,m,N),V===0)for(let M=7.2;M<m-2;M+=3.2)for(const[f,x,P,A]of[[n+1,w,v-1,w],[n,q+1,n,w-1]]){const H=x===A,_=H?P-f:A-x,Y=(f+P)/2,j=(x+A)/2;o.use({colour:T,seed:U}).box(H?[Y,M-.1,j+.6]:[Y-.6,M-.1,j],H?[_,.2,1.2]:[1.2,.2,_]),o.use({colour:9277588,seed:U}).box(H?[Y,M+.5,j+1.17]:[Y-1.17,M+.5,j],H?[_,1,.07]:[.07,1,_]);for(let X=1.5;X<_-1;X+=l(2.4,6)){const B=H?[f+X,M+.4,j+.7]:[Y-.7,M+.4,x+X];r()<.5?o.use({colour:11053220}).box(B,[.8,.75,.8]):o.use({colour:k([13156528,9348792,12085852,5991306,13214282]),kind:O.cloth,sway:1,extra:3}).box([B[0],M+1.25,B[2]],H?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let M=4.4;M<m;M+=V===2?3.2:6.4)o.use({colour:T,seed:U}).box([(n+S+v)/2,M,w+.12],[v-n-S,.3,.3]).box([n-.12,M,(q+w-S)/2],[.3,.3,w-q-S]);if(C){if(m>14&&(w<0&&w>-30&&(c(n+S+1.3,l(9,m-7),w+1,l(6,9),"z"),v-n>12&&c(v-1.4,l(9,m-6),w+1,l(5,8),"z")),n>0))for(let M=q+2;M<w-S-1;M+=l(5,9))c(n-1.1,l(7.5,Math.min(m-5,22)),M,l(4,8),"x");if(w<0&&w>-30)for(let M=n+S+.2;M<v-4.4;M+=4.8)i((f,x,P)=>[M+f,x,w+P],"z",0);if(n>0&&n<20&&w>-30)for(let M=q+.3;M<w-S-4.4;M+=4.8)i((f,x,P)=>[n-P,x,M+f],"x",-Math.PI/2);if(m>12)for(let M=0;M<5;M++){const f=l(5.2,8.5),x=w+.22;o.use({colour:789777});let P=[n+S,f,x];for(let A=n+S+3;A<v;A+=3){const H=[A,f+l(-.35,.35),x];o.wire(P,H,.035),P=H}}o.use({colour:4014406,seed:U}).box([v-.5,m/2,w+.18],[.22,m,.22]).box([n-.18,m/2,w-S-.6],[.22,m,.22])}}b(ze,34,-34,-ye,31,1,!0,8);{const v=[ze-.3,8,-ye-8.1],q=[ze+7.8,8,-ye+.4];s(v,q,5.1,0),s([v[0],8+6.4,v[2]],[q[0],8+6.4,q[2]],5.1,3),s([v[0],8+12.8,v[2]],[q[0],8+12.8,q[2]],5.1,5)}b(35,50,-33,-ye,22,0),b(51,66,-35,-ye,28,2),b(67,90,-34,-ye,19,3),b(ze,33,-68,-48,26,3),b(34,56,-70,-48,38,1,!1),b(57,84,-70,-48,30,2,!1),b(ze,36,-94,-69,40,2),b(37,66,-100,-72,48,1,!1),b(ze,40,-150,-96,52,1,!1),a(()=>b(-32,-ze,-33,-ye,24,3)),b(-47,-33,-33,-ye,32,0),b(-66,-48,-34,-ye,21,2),b(-34,-ze,-66,-48,34,1),b(-60,-35,-68,-48,26,0,!1),b(-38,-ze,-94,-68,30,3),b(-70,-39,-98,-70,44,2,!1),b(-44,-ze,-150,-97,46,1,!1),b(-31,-ze,ye,27,11,3,!1,0,!0),b(-46,-32,ye,29,14.5,0,!1),b(-32,-ze,28,46,9,2,!1),b(-70,-47,ye,40,12,3,!1),b(ze,32,ye,26,8.5,3,!0,0,!0),b(33,47,ye,28,13,0),b(48,70,ye,30,10,2),b(ze,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const V of[-29.5,-18.5])for(const C of[19,26])o.use({colour:3812386}).box([V,11+1.6,C],[.14,3.2,.14]);for(let V=0;V<=4;V++){const C=19+7*V/4;for(let S=0;S<=12;S++){const N=S/12,U=.55*Math.sin(N*Math.PI);o.use({colour:16758629,glow:5,kind:O.lamp,seed:r(),sway:.4}).turned([-29.5+(-18.5- -29.5)*N,11+3.05-U,C],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:Rs}).wire([-29.5,11+3.2,C],[(-29.5+-18.5)/2,11+2.68,C],.015).wire([(-29.5+-18.5)/2,11+2.68,C],[-18.5,11+3.2,C],.015)}for(let V=0;V<6;V++){const C=-27.9+V%3*3.9,S=19+1.8+Math.floor(V/3)*3.4;o.use({colour:9067064}).turned([C,11+.8,S],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([C,11+.5,S],[.1,.7,.1]);for(const N of[-1,1])o.use({colour:3025452}).box([C+N*.85,11+.45,S],[.42,.5,.42]);for(const N of[-1,1])r()<.8&&d.push({x:C+N*.8,y:11+.2,z:S+l(-.3,.3),turn:N>0?Math.PI:0,seed:Math.floor(r()*900)});o.use({colour:16765066,glow:4,kind:O.lamp}).box([C,11+.95,S],[.1,.14,.1])}p.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function ni({m:e,random:o,between:r,pick:l,lights:k}){{for(const[t,d]of[[-130,-2.8],[-2.79,6.39],[6.4,16.19],[16.2,130]]){const c=(t+d)/2,i=d-t;e.use({colour:7171955,seed:.6}).box([c,10.4-.6,-41],[i,1.3,9]).use({colour:8619658}).box([c,10.4+.55,-41+4.4],[i,1,.22]).box([c,10.4+.55,-41-4.4],[i,1,.22]),e.use({colour:10264485,kind:O.gloss});for(const s of[-2.9,-1.5,1.5,2.9])e.box([c,10.4+.12,-41+s],[i,.12,.1])}for(let t=-96;t<=96;t+=16)e.use({colour:7171955,seed:.6}).box([t,4.57,-41],[1.7,9.14,2.4]),e.use({colour:ao}).box([t+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([t+8,10.4+5,-41],[.14,.14,8.6]);for(let t=-14;t<=14;t+=7)e.use({colour:16769712,glow:4,kind:O.lamp}).box([t,10.4-1.32,-41+3.6],[1.6,.1,.2]),k.push({x:t,z:-39,r:7,colour:16765338,power:.6})}const a=(p,h,t,d,c=!0)=>{const i=o();e.use({colour:3948614}).box([p,3.6,h],[.16,7.2,.16]).box([p+t*.9,7.15,h+d*.9],[Math.abs(t)*1.9+.1,.1,Math.abs(d)*1.9+.1]),e.use({colour:c?16767400:13624575,glow:6,kind:O.lamp,extra:8,seed:i}).box([p+t*1.6,7.05,h+d*1.6],[Math.abs(t)*.7+.28,.09,Math.abs(d)*.7+.28]),k.push({x:p+t*2,z:h+d*2,r:11,colour:c?16763276:11850495,power:.62,seed:i,pole:!0})};for(const p of[-84,-66,-50,-30,-18,18,30,42])for(const h of[-1,1])a(h*(wo+.5),p,-h,0);for(const p of[-60,-44,-28,28,44,60])for(const h of[-1,1])a(p,h*(Qo+.4),0,-h,!1);for(const[p,h]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const t=p*(wo+.7),d=h*(Qo+.7);e.use({colour:3159098}).box([t,3,d],[.18,6,.18]).box([t-p*1.8,5.9,d],[3.6,.12,.12]).box([t,5.4,d-h*1.2],[.12,.12,2.4]),e.use({colour:1316378}).box([t-p*3,5.9,d],[1.35,.46,.3]).box([t,5.4,d-h*2.1],[.3,.46,1.35]).box([t,2.9,d],[.4,.8,.4]),k.push({x:p*5.5,z:h*4.6,r:13,colour:16767144,power:.62});for(let c=0;c<3;c++)e.use({kind:O.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:10+c}).box([t-p*3+(c-1)*.42,6,d],[.34,.36,.36]),e.use({kind:O.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:13+c}).box([t,5.5,d-h*2.1+(c-1)*.42],[.36,.36,.34]);for(let c=0;c<2;c++)e.use({kind:O.lamp,colour:[2490288,16723748][c],glow:7,extra:16+c}).box([t,2.7+c*.36,d],[.44,.3,.44])}e.use({colour:789777});for(const p of[18,-18])for(let h=0;h<3;h++){let t=[p,8.4+h*.5,46];for(const d of[30,14,-14,-30]){const c=[p,8.4+h*.5,d],i=[p,7.8+h*.5,(t[2]+d)/2];e.wire(t,i,.03).wire(i,c,.03),t=c}}for(const p of[-90,-78,-60,-26,24,36])for(const h of[-1,1]){const t=h*(wo+1.3),d=r(4.2,5.6);e.use({colour:3877922}).box([t,d*.35,p],[.24,d*.7,.24]).use({colour:2762274}).box([t,.06,p],[1.5,.1,1.5]);for(let c=0;c<9;c++){const i=c*2.4,s=r(.2,1.1),u=r(.75,1.25);e.use({kind:O.leaf,colour:l([5008188,6060606,4020794]),seed:o(),sway:.7}).turned([t+Math.cos(i)*s,d*.6+r(0,1.6),p+Math.sin(i)*s],[[.05,-u],[u*.8,-u*.55],[u,0],[u*.75,u*.55],[.03,u*.95]],7)}}}function li({m:e,random:o,between:r,pick:l,lights:k,vents:a,lurkers:p}){for(const[t,d,c]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let i=0;i<2;i++){const s=t+(c?0:i*1.15),u=d+(c?i*1.15:0);e.use({colour:i?13225684:11545130}).box([s,.95,u],[1.05,1.9,.8]).use({colour:i?12576511:16773336,glow:3,kind:O.goods,seed:40+i}).quad([s-.45,.7,u+.42],[s+.45,.7,u+.42],[s+.45,1.75,u+.42],[s-.45,1.75,u+.42],[0,0,2.4,1.6]),k.push({x:s,z:u+1.3,r:3.6,colour:14085375,power:.7})}for(let t=0;t<14;t++){const d=(t%2?1:-1)*(wo+.9),c=t<7?-36+t*.75:20+t*.75;e.use({colour:l([10104880,3359311,11580600])}).box([d,.55,c],[1.5,.06,.06]).use({colour:1118742});for(const i of[-.55,.55])e.box([d+i,.33,c],[.62,.62,.05])}for(const[t,d]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])a.push({x:t,y:.1,z:d,size:2,rise:8,warm:0,market:!1});const h=(t,d)=>{for(let c=0;c<7;c++){const i=r(.28,.55);e.use({colour:l([1052948,1381916,1845794,2302762]),kind:c%3?O.gloss:O.plain,extra:24,seed:o()}).turned([t+r(-.9,.9),0,d+r(-.5,.5)],[[i*.8,0],[i,i*.4],[i*.8,i],[i*.2,i*1.3],[.08,i*1.6]],7)}for(let c=0;c<3;c++)e.use({colour:l([8018741,7033142]),extra:24,seed:o()}).box([t+r(-1.2,1.2),.2,d+r(-.7,.7)],[r(.5,.9),.4,r(.4,.7)],o()*3)};for(const[t,d]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])h(t,d);for(const[t,d]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){e.use({colour:4860956,extra:24,seed:.1}).turned([t,0,d],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),e.use({kind:O.lamp,colour:16742944,glow:9,extra:9,seed:o()}).turned([t,.8,d],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),k.push({x:t,z:d,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),a.push({x:t,y:1.6,z:d,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let c=0;c<4;c++){const i=c*1.7+o(),s=r(1,1.4);p.push({x:t+Math.cos(i)*s,y:0,z:d+Math.sin(i)*s,turn:Math.PI-i+Math.PI*2,seed:Math.floor(o()*900)})}}for(let t=0;t<26;t++){const d=t%2,c=d?r(19,68):r(-60,-19),i={x:c,y:0,z:-12.35,turn:-Math.PI/2+r(-.7,.7),seed:Math.floor(o()*900)};(c>0||c<Uo.x0-1)&&p.push(i)}for(const[t,d]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])a.push({x:t,y:.2,z:d,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:t,y:d,z:c}=go;for(const[i,s]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.use({colour:2829876}).box([t+i*2,d-.9,c+s*2],[.3,1.8,.3]).wire([t+i*2,d-1.8,c+s*2],[t-i*2,d,c+s*2],.05);e.use({colour:1921352,kind:O.gloss,extra:3}).turned([t,d,c],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([t,d+2,c],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),e.use({kind:O.ticker,colour:16753962,glow:5}).turned([t,d+.4,c],[[3.62,0],[3.62,1.6]],48),e.use({kind:O.lamp,colour:16760944,glow:3,extra:0}).turned([t,d+2.5,c],[[1.9,0],[1.9,.08],[1.6,.1]],30),k.push({x:t-3,z:c+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function ci({m:e,random:o,between:r,pick:l,forget:k,lights:a,vents:p,counters:h}){function t(i,s,u,b,n){const v={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[b],q=Math.cos(v),w=Math.sin(v),m=(U,T,y)=>[i+U*q+y*w,T,s-U*w+y*q],V=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][n%7],C=u/2;e.use({colour:5914412,seed:.2}).box(m(0,.5,.55),[u*.94,1,.7],v).use({colour:3352095}).box(m(0,.9,-.95),[u*.94,1.8,.16],v);for(const U of[-C,C])for(const T of[-1,1])e.use({colour:2893346}).box(m(U*.97,1.3,T),[.09,2.6,.09],v);e.use({kind:O.goods,colour:l([14251819,13187374,14201404,9416255,14727562]),seed:n+o()*.9,glow:.7}).quad(m(-C*.92,1.03,.88),m(C*.92,1.03,.88),m(C*.92,1.03,.22),m(-C*.92,1.03,.22),[0,0,u,.66]),e.use({kind:O.cloth,colour:V,seed:o(),sway:.35,extra:1}).quad(m(-C*1.06,2.35,1.5),m(C*1.06,2.35,1.5),m(C*1.06,3.02,0),m(-C*1.06,3.02,0),[0,0,u,1]).quad(m(C*1.06,2.5,-1.25),m(-C*1.06,2.5,-1.25),m(-C*1.06,3.02,0),m(C*1.06,3.02,0),[0,0,u,1]),e.use({kind:O.cloth,colour:V,seed:o(),sway:1,extra:1}).quad(m(-C*1.06,1.98,1.52),m(C*1.06,1.98,1.52),m(C*1.06,2.36,1.5),m(-C*1.06,2.36,1.5),[0,0,u,.3]),e.use({colour:16764810,glow:6,kind:O.lamp,extra:3,seed:o()}).box(m(0,2.2,.75),[u*.7,.07,.09],v);for(const U of[-C,C])e.use({colour:n%3?16730662:16756816,glow:3.6,kind:O.lamp,extra:3,seed:o(),sway:1}).turned(m(U*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[S,,N]=m(0,0,1.3);if(a.push({x:S,z:N,r:5.2,colour:n%3?16751178:16757860,power:1.5,market:!0,seed:o()}),n%2===0){const[U,,T]=m(r(-C*.5,C*.5),0,.4);p.push({x:U,y:1.6,z:T,size:1.5,rise:8,warm:1,market:!0}),e.use({colour:16734748,glow:3.4,kind:O.lamp,extra:4,seed:o()}).box([U,1.06,T],[.7,.06,.4],v)}for(let U=0;U<3;U++)if(o()<.6){const T=m(-C*.7+U*C*.7,.24,1.75);e.use({colour:l([11549230,3108782,13676608])}).turned([T[0],0,T[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const U=m(C+.55,.3,-.5);e.use({colour:l([8018741,4156298])}).box(U,[.7,.6,.5],v+r(-.3,.3)).use({colour:l([13187374,9416255,14251819]),kind:O.goods,seed:o()}).box([U[0],.62,U[2]],[.58,.08,.4],v)}for(const U of[-.3,.3]){const[T,,y]=m(U*u,0,2.2);h.push([T,y,v+Math.PI/2+Math.PI])}}const d=i=>i();let c=0;for(let i=-20;i>-37;i-=5)i<-28&&t(15.2,i,3.9,"left",c),t(-15.2,i,3.9,"right",c++);for(let i=17;i<42;i+=5)c++,i%3===1&&t(13.6,i,3.9,"left",c),t(-15.2,i,3.9,"right",c++);for(let i=22;i<62;i+=5.2)c++,c%3===0&&t(i,-9.9,4.1,"near",c),t(i+1.4,11.6,4.1,"far",c++);for(let i=-22;i>-62;i-=5.2)c++,c%3===0&&(i>Uo.x0-2.5?k:d)(()=>t(i,-9.9,4.1,"near",c)),t(i-1,11.6,4.1,"far",c++);for(let i=-58;i<=58;i+=7.4)if(Math.abs(i)>17){e.use({colour:Rs});const s=+(i>Uo.x0&&i<Uo.x1);for(let u=s;u<8;u++){const b=q=>6.6-1.5*Math.sin(q*Math.PI),n=u/8,v=(u+1)/8;e.wire([i,b(n),-12.5+25*n],[i,b(v),-12.5+25*v],.02)}for(let u=1;u<12;u++){const b=u/12,n=-12.5+25*b;(u<=s?k:d)(()=>e.use({colour:(u+Math.round(i))%3?16732456:16759648,glow:3.4,kind:O.lamp,extra:3,seed:o(),sway:1}).turned([i,6-1.5*Math.sin(b*Math.PI),n],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}a.push({x:i,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:i,z:5,r:9,colour:16744512,power:.5,market:!0})}}const Oe={x:-47,z:-13,cell:3.2,ground:4.4,left:.32,wide:2.56,foot:.19,tall:2.18},vs=[[3,6],[2,7],[1,5],[2,8],[3,8]],ui=[16726570,16761146,3858282,3837183,16734896];function fi({m:e,lights:o}){const r=([d,c])=>({x:Oe.x+Oe.cell*d+Oe.left,y:Oe.ground+Oe.cell*c+Oe.foot});vs.forEach((d,c)=>{const{x:i,y:s}=r(d),u=Oe.z+.05,{wide:b,tall:n}=Oe;e.use({kind:O.home,seed:c,extra:b}).quad([i,s,u],[i+b,s,u],[i+b,s+n,u],[i,s+n,u],[0,0,b,n]),e.use({colour:3814188}).box([i+b/2,s-.06,u+.1],[b+.2,.1,.3])});const{x:l,y:k}=r(vs[3]),a=r(vs[4]).x+Oe.wide,p=k+Oe.tall+.12,h=Oe.z+.16,t=34;for(let d=0;d<=t;d++)e.use({kind:O.home,colour:ui[d%5],glow:4,seed:6,extra:d/6%1}).box([l+(a-l)*d/t,p-.16*Math.abs(Math.sin(d/t*Math.PI*4)),h],[.11,.13,.11]);di(e),o.push({x:(Lo.x0+Lo.x1)/2,z:(Lo.z0+Lo.z1)/2,r:7,colour:15771903,power:.55,high:!0,garden:!0})}function di(e){const{x0:o,x1:r,z0:l,z1:k,roof:a,beds:p}=Lo,h=a+1.7,t=a+2.7,d=(l+k)/2,c={kind:O.home,seed:5},i={colour:14212312},s=(u,b,n)=>e.use(c).quad(u,b,[b[0],n,b[2]],[u[0],n,u[2]]);s([o,a,k],[r,a,k],h),s([r,a,l],[o,a,l],h),s([o,a,l],[o,a,k],h),s([r,a,k],[r,a,l],h),e.quad([o,h,k],[r,h,k],[r,t,d],[o,t,d]).quad([r,h,l],[o,h,l],[o,t,d],[r,t,d]),e.quad([o,h,l],[o,h,k],[o,t,d],[o,t,d]).quad([r,h,k],[r,h,l],[r,t,d],[r,t,d]),e.use(i).box([(o+r)/2,t,d],[r-o+.2,.1,.12]);for(const u of[l,k])e.box([(o+r)/2,h,u],[r-o+.1,.09,.09]).box([(o+r)/2,a+.16,u],[r-o+.1,.32,.1]);for(let u=0;u<=5;u++){const b=o+(r-o)*u/5;for(const n of[l,k])e.box([b,a+.85,n],[.07,1.7,.07]).wire([b,h+.03,n],[b,t+.03,d],.035)}for(const u of[o,r])e.wire([u,a+.02,d],[u,t,d],.035);p.forEach(([u,b],n)=>{e.use({colour:7033142}).box([u,a+.28,b],[2.3,.56,1.2]).use({colour:2102799}).box([u,a+.55,b],[2.1,.06,1]);for(let v=0;v<8;v++)e.use({kind:O.leaf,colour:[6064702,8034888,4156998,9067114][(n+(v>>2))%4],seed:(n*8+v)*.083%1,sway:.15}).turned([u-.84+v%4*.56,a+.58,b+(v<4?-.24:.24)],[[.16,0],[.25,.16],[.17,.34+.07*(v*3%4)],[.02,.46+.07*(v*3%4)]],7)}),e.use({colour:3824250}).turned([o-.7,a,k-.5],[[.4,0],[.42,1],[.36,1]],12)}const hi=7628634,Ao=9865329,St=9070132,A0=16760424,C0=16751164,ms=16732030,T0=27;function pi({m:e,lights:o,vents:r,blocks:l}){const{x0:k,x1:a,z0:p,z1:h,door:t}=Uo,d=8,c=h-5.5,i=(f=hi,x=.4)=>e.use({colour:f,seed:x}),s=(f,x,P=1.5,A=A0)=>e.use({kind:O.lamp,colour:A,glow:P}).box(f,x);l.push({x0:k,x1:a,z0:p,z1:c,h:14.5},{x0:k,x1:a,z0:c,z1:h,h:15.5},{x0:t-4.7,x1:t+4.7,z0:c,z1:h,h:18.5},{x0:k+2,x1:a-2,z0:p,z1:p+5,h:19.5});const u=(f,x,P,A,H,_,Y=C0)=>{e.use({colour:1511951,seed:.1}).box([f,(x+P)/2,H],[A+.08,P-x,.1]);for(let j=x+_/2,X=0;j<P;j+=_,X++){const B=oe(Math.round(f*100),X);e.use({kind:O.lamp,colour:Y,glow:B<.14?.05:.22+.42*B*(1.25-.5*(j-x)/(P-x))}).box([f,j,H+.05],[A,_-.13,.06])}},b=[[d,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[f,x,P]of b){const A=5.5+P,H=h+P-A/2;i().box([t,x/2,H],[f*2,x,A]),i(Ao,.7).box([t,x+.2,H+.1],[f*2+.5,.4,A+.3]).box([t,x-1,H+.08],[f*2+.16,.22,A+.1]),e.use({colour:4867648,kind:O.roof,seed:.3}).quad([t-f+.4,x+.42,h+P-.3],[t+f-.4,x+.42,h+P-.3],[t+f-.4,x+.42,c+.4],[t-f+.4,x+.42,c+.4],[0,0,f*2,5]),s([t,x+.06,h+P+.3],[f*2+.5,.09,.08])}for(const f of[-1,1]){for(let x=0;x<4;x++){const P=t+f*(4.95+x*1);i(Ao,.6).box([P,10.6,h+.28],[.26,10.4,.56]).box([P,15.95,h+.28],[.34,.5,.66]),x!==3&&u(P+f*.5,7.2,14.4,.5,h+.03,1.2)}for(const x of[2.75,4.45])i(Ao,.6).box([t+f*x,12.6,h+.75],[.3,13,.6]).box([t+f*x,19.3,h+.75],[.4,.6,.7]);u(t+f*3.6,7.4,16.8,.9,h+.48,1.34),o.push({x:t+f*6.2,z:h+1.6,r:7,colour:16754002,power:.8,high:!0}),e.use({colour:St,kind:O.gloss}).box([t+f*7.1,2,h+.1],[1.5,2.5,.2]),e.use({kind:O.lamp,colour:ms,glow:.5}).box([t+f*7.1,2,h+.2],[1.2,2.2,.06])}for(let f=-2;f<=2;f++)u(t+f*.74,7.6,18.2-Math.abs(f)*1.1,.58,h+.93,.9+Math.abs(f)*.22,f?Math.abs(f)>1?12868138:C0:ms),i(Ao,.6).box([t+f*.74+.37,12.6-Math.abs(f)*.4,h+1],[.1,10.6,.2]);for(let f=-4;f<=4;f++){const x=f*.3,P=2.3-Math.abs(f)*.16,A=(H,_)=>[t+Math.sin(x)*H+Math.cos(x)*_,21.4+Math.cos(x)*H,h+.7];e.use({kind:O.lamp,colour:A0,glow:2.8}).quad(A(.5,-.07),A(.5,.07),A(P,.11),A(P,-.11)).quad(A(.5,.07),A(.5,-.07),A(P,-.11),A(P,.11))}o.push({x:t,z:h+2.4,r:8,colour:16747104,power:.6,high:!0});const n=6.4,v=h+3.2,q=4.2,w=5.7,m=f=>f/3,V=(ne.tall+5*ne.wide)/ne.h,C=ne.wide/ne.h;e.use({colour:3807774,seed:.2}).box([t,(q+w)/2,h+1.6],[n*2,w-q,3.2]).use({colour:St,kind:O.gloss}).box([t,w+.06,h+1.62],[n*2+.3,.14,3.4]).box([t,q-.04,h+1.62],[n*2+.3,.1,3.4]),e.use({kind:O.sign,glow:.8,seed:.5}).quad([t-5.9,q+.28,v+.03],[t+5.9,q+.28,v+.03],[t+5.9,w-.24,v+.03],[t-5.9,w-.24,v+.03],[m(2),V+C*.54,1,V+C*.06]);for(let f=0;f<=32;f++)for(const x of[q+.1,w-.06])e.use({kind:O.lamp,colour:16768922,glow:5,extra:5,seed:f/4%1}).box([t-n+f*n/16,x,v+.1],[.16,.16,.14]);for(const f of[-1,1])for(let x=0;x<8;x++)e.use({kind:O.lamp,colour:16768922,glow:5,extra:5,seed:x/4%1}).box([t+f*(n+.06),w-.06,v-x*.42],[.14,.16,.16]);e.use({kind:O.sign,glow:2.5,seed:.5}).quad([t-5.6,w+.25,v-.35],[t+5.6,w+.25,v-.35],[t+5.6,w+2.7,v-1.35],[t-5.6,w+2.7,v-1.35],[m(1),V+C,m(2),V]),e.use({colour:ao});for(const f of[-4.5,-1.5,1.5,4.5])e.wire([t+f,w+.1,v-1.7],[t+f,w+2.2,v-1.25],.05);for(let f=-3;f<=3;f++)e.use({kind:O.lamp,colour:16761468,glow:1.7}).box([t+f*1.5,1.5,h+.04],[1.24,2.9,.1]),e.use({colour:St,kind:O.gloss}).box([t+f*1.5+.75,1.6,h+.12],[.18,3.2,.24]);for(const f of[-1,1])e.use({colour:Ao,seed:.5}).turned([t+f*5.6,0,v-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),o.push({x:t+f*3.4,z:v-.6,r:6.5,colour:16761468,power:1});o.push({x:t,z:-7.6,r:8,colour:16758904,power:.9}),e.use({colour:5376018,seed:.35}).box([t,.05,(h+Jo.kerb)/2],[Jo.half*2,.08,Jo.kerb-h]).box([t-3.35,.045,Jo.kerb-.7],[3.4,.08,1.4]);const S=f=>f.forEach(([x,P],A)=>{e.use({colour:14263361,kind:O.gloss,extra:T0}).turned([x,0,P],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const H=f[A+1];if(!H)return;const _=[(x+H[0])/2,.62,(P+H[1])/2];e.use({colour:11735594,extra:T0}).wire([x,.9,P],_,.035).wire(_,[H[0],.9,H[1]],.035)});S([[t+2,-12.3],[t+2,-10.8],[t+2,-9.3],[t+2,-7.6]]),S([[t-2,-12.3],[t-2,-10.8],[t-2,-9.1],[t-3.6,-9.1],[t-5.2,-9.1]]);const N=10,U=p+5,T=13.2,y=2.6,M=(f,x=0)=>{const P=(f/N-.5)*2;return[t+P*(d-.2),T+y*Math.cos(P*Math.PI/2)+x]};i(8746851).box([t,T/2,(U+c)/2],[d*2,T,c-U]);for(let f=0;f<N;f++){const[x,P]=M(f),[A,H]=M(f+1);e.use({colour:f%2?4157282:3629911,seed:.3+f*.05}).quad([x,P,c],[A,H,c],[A,H,U],[x,P,U]);for(let _=U+.2;_<c;_+=2.4){const[Y,j]=M(f,.07),[X,B]=M(f+1,.07);e.use({colour:St,kind:O.gloss}).quad([Y,j,_+.2],[X,B,_+.2],[X,B,_],[Y,j,_])}}i(7300442).box([t,9.75,p+2.5],[d*2-4,19.5,5]).use({colour:4934997,kind:O.roof,seed:.6}).quad([t-5.8,19.53,p+4.8],[t+5.8,19.53,p+4.8],[t+5.8,19.53,p+.2],[t-5.8,19.53,p+.2],[0,0,12,5]),i(Ao,.7).box([t,19.7,p+4.95],[d*2-3.8,.5,.3]);for(const f of[-3.6,0,3.6])e.use({colour:9211536,seed:.5}).box([t+f,20.1,p+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([t+f,20.66,p+2.4],[[.6,0],[.58,.03],[.01,.03]],12);r.push({x:t+3.6,y:20.8,z:p+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:f,y:x,z:P}=N0;e.use({colour:2303276,kind:O.gloss,extra:3}).turned([f,x-.9,P],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),e.use({kind:O.lamp,colour:ms,glow:4}).turned([f,x-.34,P],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([f,x+.52,P],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const f of[-1,1])for(const x of[-14.6,-16.8])e.use({colour:ao}).turned([t+f*7,15.9,x],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function vi(e){const o=oi(e);ii(o),ni(o),ci(o),li(o),pi(o),fi(o);const{m:r,lurkers:l,lights:k,vents:a,blocks:p,counters:h,guests:t,hung:d}=o;return{...r.build(),lurkers:l,lights:k,vents:a,blocks:p,counters:h,guests:t,hung:d}}const mi=()=>tt().use({kind:O.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build(),xs=14256668,Pt=9409948,xi=855312,gs=10122312,ws={kind:O.lamp,colour:16751144,glow:9,extra:2},ys={kind:O.lamp,colour:15922943,glow:7},bs={kind:O.gloss,colour:724500,extra:2},Ie=e=>({kind:O.gloss,colour:e,extra:3}),ks=(e,o,r,l,k)=>{for(const a of[-1,1])e.use({kind:O.lamp,colour:16773590,glow:9,extra:20}).box([r,l,a*k],[.1,.18,.32]).use({kind:O.lamp,colour:16718866,glow:5,extra:21}).box([o,l,a*k],[.1,.16,.3])},At=(e,o,r,l=.42)=>{e.use({colour:xi});for(const k of o)for(const a of[-1,1])e.box([k,l,a*r],[l*1.8,l*1.9,.26])},L0=(e,o,r,l)=>{for(const k of[l*.55,l])for(const a of[-1,1])e.box([0,k,a*r/2],[o,.06,.06]).box([a*o/2,k,0],[.06,.06,r]);for(const k of[-1,1])for(const a of[-1,1])e.box([k*o/2,l/2,a*r/2],[.07,l,.07])},gi=(e,o,r,l)=>o.forEach(([k,a,p],h)=>e.use({kind:O.leaf,colour:l[h%l.length],seed:h*.137%1}).turned([k,a,p],[[.04,-r*.8],[r*.85,-r*.4],[r,0],[r*.7,r*.5],[.03,r*.8]],7)),wi={lorry(e){e.use({colour:2369324}).box([-.2,.62,0],[6.4,.3,1.9]).use(Ie(xs)).box([2.5,1.35,0],[1.5,1.6,2.05]).box([-1.1,.98,0],[4.9,.42,2.05]),e.use(bs).box([2.62,1.62,0],[1.32,.62,2.09]).box([3.2,1.62,0],[.16,.66,1.8]).use({colour:15262418}).box([-1.1,.98,0],[4.94,.12,2.09]),e.use(Ie(12155164)).box([.7,1.5,.62],[1.3,.62,.7]).box([.7,1.5,-.62],[1.3,.62,.7]).box([-2.9,1.42,0],[.9,.46,1.8]),e.use({colour:Pt}).turned([-.9,1.18,0],[[.55,0],[.55,.3],[.34,.42],[.34,.95],[.01,.97]],12),e.use(ws).turned([2.3,2.16,0],[[.17,0],[.17,.22],[.01,.3]],8).box([-3.3,1.72,.8],[.16,.14,.2]).box([-3.3,1.72,-.8],[.16,.14,.2]),ks(e,-3.42,3.28,.86,.74),At(e,[-2.1,2.2],.92)},boom(e){e.use(Ie(xs)).box([2.5,0,0],[5,.36,.32]).use({colour:1842722}).box([2.5,.19,0],[4.8,.03,.12]).use({colour:Pt}).box([.9,-.32,0],[1.7,.14,.14])},arm(e){e.use({colour:15262418}).box([2.5,0,0],[5,.24,.2]).use({colour:1842722}).box([4.9,0,0],[.22,.34,.34])},basket(e){e.use({colour:3948614}).box([0,.02,0],[1.3,.1,.95]).use(Ie(xs)),L0(e,1.3,.95,1.05);for(const o of[-1,1])e.box([0,.3,o*.47],[1.3,.5,.04]).box([o*.65,.3,0],[.04,.5,.95]);e.use(ys).box([-.5,1.18,-.4],[.24,.16,.12])},cone(e){e.use({colour:1842722}).box([0,.03,0],[.44,.06,.44]).use({colour:16734740}).turned([0,.05,0],[[.17,0],[.12,.24]],9).turned([0,.43,0],[[.075,0],[.03,.3],[.01,.31]],9).use({colour:15330543}).turned([0,.29,0],[[.12,0],[.075,.14]],9)},sweeper(e){e.use(Ie(13225158)).box([-.5,.98,0],[2,1.16,1.36]).use(Ie(3112283)).box([-.5,.72,0],[2.04,.3,1.4]).box([.95,1,0],[1,.9,1.3]),e.use(bs).box([.98,1.62,0],[.96,.62,1.24]).use(Ie(13225158)).box([.95,1.97,0],[1.04,.08,1.32]).use({colour:3356477}).box([1.5,.3,0],[.5,.16,1.5]),e.use(ws).turned([.7,2.02,0],[[.15,0],[.15,.2],[.01,.28]],8),ks(e,-1.52,1.48,.92,.48),At(e,[-1,.95],.62,.3)},brush(e){e.use({colour:2829876}).turned([0,.18,0],[[.16,0],[.16,.12],[.01,.14]],10).use({colour:12094010});for(let o=0;o<9;o++){const r=o/9*Math.PI*2;e.box([Math.cos(r)*.3,.1,-Math.sin(r)*.3],[.5,.12,.1],r)}},light(e){e.use({colour:2829876}).box([0,1,0],[.07,2,.07]);for(const o of[0,2.1,4.2])e.wire([0,.9,0],[Math.cos(o)*.6,0,Math.sin(o)*.6],.03);e.box([0,2.05,0],[.16,.4,.9]).use(ys).box([.09,2.05,0],[.04,.32,.8])},cradle(e){e.use({colour:4869717}).box([0,.02,0],[6.4,.1,.8]).use({colour:12765132}),L0(e,6.4,.8,1.1),e.use(Ie(3108782)).box([0,.3,.42],[6.4,.5,.04]).use({colour:2829876}).box([-3.05,.8,0],[.3,.6,.5]).box([3.05,.8,0],[.3,.6,.5]),e.use(ys).box([-2.2,1.2,-.36],[.4,.14,.1]).box([2.2,1.2,-.36],[.4,.14,.1]).use({colour:14210248}).turned([.2,.08,.1],[[.13,0],[.16,.3]],8)},ropes(e){e.use({colour:10133672});for(const o of[-3.05,3.05])e.wire([o,0,0],[o,26,0],.025)},broom(e){e.use({colour:gs}).wire([-.42,1.15,0],[.16,.1,0],.025).use({colour:11042876}).box([.2,.07,0],[.14,.14,.62])},leaves(e){e.use({colour:7031330,kind:O.leaf,seed:.3}).turned([0,0,0],[[.42,0],[.32,.1],[.02,.17]],9).use({colour:9071146,kind:O.leaf,seed:.7}).turned([.3,0,.2],[[.26,0],[.18,.08],[.02,.11]],7)},cart(e){e.use({colour:3112283}).box([0,.75,0],[1.1,.8,.8]).use({colour:1921344}).box([0,1.17,0],[1.2,.08,.9]).use({colour:Pt}).box([-.75,1,0],[.4,.05,.7]),At(e,[.2],.44,.24)},van(e){e.use(Ie(14276300)).box([2,1.12,0],[1.3,1.3,1.9]).box([-.7,1.4,0],[4.1,1.9,1.96]).use({colour:2906696}).box([-.7,1.1,0],[4.12,.34,1.99]),e.use(bs).box([2.22,1.55,0],[.96,.5,1.94]).use({kind:O.lamp,colour:16767392,glow:1.6}).box([-2.76,1.4,0],[.04,1.6,1.7]).use({colour:gs}).box([-2.79,.8,.3],[.03,.4,.9]),e.use(Ie(14276300));for(const o of[-1,1])e.box([-3.15,1.4,o*1],[.8,1.8,.05]);ks(e,-2.78,2.68,.72,.72),At(e,[-1.9,1.75],.9,.36)},crate(e){e.use({colour:gs}).box([0,.17,0],[.62,.34,.42]).use({kind:O.leaf,colour:7313982,seed:.2}).turned([-.12,.3,0],[[.17,0],[.15,.1],[.02,.16]],7).use({kind:O.leaf,colour:11818284,seed:.6}).turned([.15,.3,.02],[[.15,0],[.13,.09],[.02,.14]],7)},bough(e){e.use({colour:3877922}).box([-1.5,.22,0],[2,.26,.26],.1).box([.1,.3,-.25],[1.6,.2,.2],.35).box([-.1,.34,.35],[1.5,.16,.16],-.5).use({colour:11898204}).box([-2.5,.22,.1],[.06,.24,.24],.1),gi(e,[[.5,.5,.5],[.9,.55,-.6],[1.5,.5,0],[.2,.45,-.9],[1.3,.45,.9],[2.1,.35,-.4],[-.3,.5,.8],[1.9,.3,.6]],.72,[5008188,6060606,4020794])},logs(e){e.use({colour:4864042});for(const[o,r,l]of[[0,.16,-.34],[.04,.16,0],[-.03,.16,.34],[.02,.45,-.17],[0,.45,.17]])e.box([o,r,l],[1.1,.28,.28]).use({colour:12622440}).box([o+.56,r,l],[.02,.24,.24]).box([o-.56,r,l],[.02,.24,.24]).use({colour:4864042});e.use({colour:11043408}).box([1.1,.015,.4],[.9,.03,.7],.4)},barrier(e){for(let o=0;o<6;o++)e.use({colour:o%2?15330543:12724766}).box([-1+o*.4,.85,0],[.4,.22,.05]);e.use({colour:Pt});for(const o of[-.95,.95])e.box([o,.45,0],[.05,.9,.05]).box([o,.03,0],[.08,.06,.6]);e.use(ws).box([-.95,1.03,0],[.14,.16,.1])},glass(e){for(let o=0;o<16;o++){const r=o*2.4,l=.35*Math.sqrt(o);e.use({kind:O.gloss,colour:[12576511,16771488,14212578][o%3],extra:2}).box([Math.cos(r)*l,.02,Math.sin(r)*l],[.1+o%3*.05,.03,.08],r)}}};function yi({h:e,seed:o,which:r}){const l=e*.25,k=tt(),a=r/bo,p=[a,ne.tall/ne.h,a+1/bo,0];return k.use({colour:1776674}).box([0,0,0],[l+.16,e+.16,.3]).use({kind:O.sign,glow:3.1,seed:o}),k.quad([-l/2,-e/2,.17],[l/2,-e/2,.17],[l/2,e/2,.17],[-l/2,e/2,.17],p).build()}const bi=()=>Object.entries(wi).map(([e,o])=>{const r=tt();return o(r),[e,r.build()]}),ki=16,zi=40,Mi=12,qi=16,Si={lorry:[3.6,1.3],sweeper:[1.8,.95],van:[3,1.3],cart:[.8,.7],bough:[2.2,1.2],logs:[.8,.8],cone:[.35,.35],barrier:[1.2,.4],light:[.5,.5],crate:[.4,.35]},ve={x:12.4,z:-22.6,turn:2.5};function Pi({hung:e,mesh:o,shader:r,solid:l,low:k,high:a,lamp:p,range:h}){const t=e.filter(({x:S,y:N,seed:U})=>S>20&&S<46&&N<18&&U*7.31%1>.18&&U<.74),d=new Map(bi().map(([S,N])=>{const U=Ve(qi);return[S,{list:U,mesh:o(ot(N,U),r,l)}]})),c=Ve(1),i={list:c,mesh:o(ot(yi(t[0]),c),r,l)},s=[...d.values(),i],u=[k,a].map(S=>Array.from({length:Mi},()=>p(S,16777215))),b=[];let n=[0,-1],v,q=!1;const w=new Map;function m(S,N,U,T){if(!N){w.delete(S);return}const y=w.get(S),M=U-N.t;return(y===void 0||T||Math.abs(M-y)>90)&&w.set(S,Math.round(M*100)/100),{...N,t:U-w.get(S)}}function V(S,{broken:N,crew:U,remains:T,since:y},{clock:M,still:f}){const x=t[0],P=U&&m0(U,M,x,f),A=(P==null?void 0:P.lift)??0,{list:H}=i,_=x.h*.25,Y=!!U&&U.t>U.length*.52,j=N&&A<.3,X=P&&A>.98;if(P&&(S.workers.push(...P.work.workers),S.things.push(...P.work.things),S.lamps.push(...P.work.lamps),S.sparks.push(...P.work.sparks)),N&&!X&&!(P&&!P.here&&U.t>U.length/2)){v=[[x.x-_/2-.2,x.y-x.h/2-.2,x.z-.3],[x.x+_/2+.2,x.y+x.h/2+.2,x.z+.3]];const B=P==null?void 0:P.work.things.find(({name:se})=>se==="basket");if(j?H.add(x.x+.3,_/2+x.h*.1,-10.9,.16,0,1.36,0,0):B&&H.add(B.x-.9-_/2,Math.max(x.h/2+.3,B.y+x.h*.1),B.z-.2,0,0,0,0,0),n=[x.seed,j&&!f&&!U&&oe(Math.floor(M*11),341)<.07?.3:.02],j&&(S.things.push({name:"glass",x:x.x+.4,y:0,z:-9.5,turn:1}),!f&&!U&&oe(Math.floor(M/3),342)<.4)){const se=oe(Math.floor(M*15),343)*.8;S.sparks.push({x:x.x,y:x.y-x.h*.3,z:x.z+.3,power:se}),S.lamps.push({x:x.x,z:x.z+3,r:8,colour:12113151,power:se*.7,high:!0})}}else P&&N&&(n=[x.seed,P.level]);if((N&&j||P!=null&&P.here)&&b.push({x:x.x,z:-9.8,r:3.4}),N&&!Y?S.things.push({name:"bough",x:ve.x,y:0,z:ve.z,turn:ve.turn}):S.things.push({name:"logs",x:ve.x+1.6,y:0,z:ve.z-.4,turn:.5}),b.push({x:ve.x,z:ve.z,r:2.6}),U&&U.t>24&&U.length-U.t>20){const B=f?0:Math.sin(M*3.1)*.05;S.workers.push({x:ve.x+(Y?1.2:2.1),y:0,z:ve.z+1.4+B,turn:Y?.6:2.3,seed:841,gone:0,walking:!1,pose:1}),S.things.push({name:"light",x:ve.x+2.4,y:0,z:ve.z-2.4,turn:3.6}),S.lamps.push({x:ve.x+.6,z:ve.z-.4,r:7,colour:15266047,power:.6})}if((U||T||y>30)&&S.things.push({name:"barrier",x:ve.x-.6,y:0,z:ve.z+2.9,turn:.15}),U||T)for(const[B,se]of[[-2.3,1.7],[2.9,1.9],[3.1,-1.7]])S.things.push({name:"cone",x:ve.x+B,y:0,z:ve.z+se,turn:B})}function C(S,N,{x:U,z:T,r:y,colour:M,power:f},x){const P=u[S][N];P&&(P.visible=f>.01,P.position.set(U,T),P.width=P.height=y*2,P.tint=Zo(M),P.alpha=Math.min(1,f*1.35/h*x))}return{solids:s.map(({mesh:S})=>S),taken:b,get mend(){return n},get hole(){return v},get onRails(){return q},draw(S,{walkers:N,patches:U,flashes:T}){const{clock:y,still:M,burn:f,dim:x,evening:P,dark:A,damage:H}=S,_=[],Y=S.shift&&Object.fromEntries(["mender","sweeper","rail","cradle","broom","van"].flatMap(te=>{const Q=m(te,S.shift[te],y,M);return Q?[[te,Q]]:[]})),j=m("crew",H==null?void 0:H.crew,y,M),X=H&&{...H,crew:j};for(const{list:te}of s)te.clear();for(const te of u)for(const Q of te)Q.visible=!1;if(b.length=0,n=[0,-1],v=void 0,q=!1,Y){_.push(...ia(Y,y,M)),q=!!Y.rail;const te=t[na(P,t.length)];if(A&&(n=[te.seed,.02]),Y.mender&&!(X!=null&&X.crew)){const Q=m0(Y.mender,y,te,M);_.push(Q.work),n=[te.seed,Q.level],Q.here&&b.push({x:te.x,z:-9.8,r:3.2})}}if(X){const te=la();_.push(te),V(te,X,S)}let B=0;const se=[0,0];for(const{workers:te,things:Q,lamps:Ne,sparks:Te}of _){for(const{x:L,y:F,z:G,turn:W,seed:ae,gone:we,walking:re,pose:Ge}of te)B++,N.add(L,G,W,re?we*4.4:Math.PI,ae,re?1.1:0,-10-.1*Ge,Math.round(F*10)*2+.98),F<.2&&U.add(L,0,G,0,.46,.5,.62,0);for(const L of Q)this.put(L,f,U);for(const L of Ne){const F=L.high?1:0;C(F,se[F]++,L,x)}for(const{x:L,y:F,z:G,power:W}of Te)T.add(L,F,G,W*.8,0,0,0,0)}for(const{list:te,mesh:Q}of s)te.send(Q);return B},put({name:S,x:N,y:U,z:T,turn:y,lean:M=0,out:f=0},x,P){const A=d.get(S);if(!A)throw new Error(`Nobody has a ${S}`);A.list.add(N,U,T,y,f,M,0,x);const H=U<.2&&Si[S];H&&P.add(N,0,T,y,...H,.75,0)}}}function Ai(e){let o,r,l,k=-1,a=!1;const p=i=>(i.source.autoGenerateMipmaps=!0,i.source.style.mipmapFilter="linear",i.source.update(),i),h=document.createElement("canvas");h.width=480,h.height=608;const t=h.getContext("2d"),d=()=>{document.hidden&&(o==null||o.rest())};document.addEventListener("visibilitychange",d);const c=Tt(async()=>{const i=await F0("projections/cirque-nocturne.webp");a||(l=p(i),r||e(l))},i=>console.warn("The trapeze is empty tonight",i));return{update(i,s){if(i&&!l&&c.want(),!i||!s){o==null||o.rest();return}o??(o=H0(_0("projections/cirque-nocturne.mp4"))),document.hidden||o.run();const u=o.picture,b=u?Math.floor(u.currentTime*24):k;!u||b===k||(k=b,t.drawImage(u,0,0),!(!r&&!t.getImageData(180,200,120,120).data.some((n,v)=>v%4===0&&n>60))&&(r?r.source.update():e(r=p(yo.from(h,!0)))))},rest(){o==null||o.rest()},dispose(){a=!0,document.removeEventListener("visibilitychange",d),o==null||o.dispose(),r==null||r.destroy(!0)}}}const zs=I0.length+12;function Ci(){let e,o=0;return{draw({clock:r,still:l,event:k,rain:a,burn:p,dt:h},{walkers:t,patches:d,cars:c,flashes:i,headlamps:s}){if(i.clear(),k===void 0?e=void 0:(e===void 0||l)&&(e=r-k),e===void 0||r-e>ca)return o=0,{level:0,light:o,people:0};const u=r-e,b=(m,V)=>d.add(m,0,V,0,.46,.5,.62,0);let n=0,v=0,q=0;const w=l?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:ua(r,e);for(const m of w){c.add(m.x,0,m.z,m.turn,7,m.brake,0,p),d.add(m.x,0,m.z,m.turn,3.6,1.3,.8,0),s(m.x,m.z,m.turn,6.6,m.brake);for(const V of fa(m))n++,V.posing?q=1:q=Math.max(q,.5),t.add(V.x,V.z,V.turn,V.gone*4.4,V.seed,V.walking?.85:0,-V.wears,1.02),b(V.x,V.z)}return I0.forEach((m,V)=>{const C=da(V,u);if(!C)return;const S=a>.15&&!m.camera&&oe(m.seed,21)<.5,N=m.camera&&!C.walking;n++;const U=C.walking||l?0:.06*Math.sin(r*1.7+m.seed);t.add(C.x,C.z,C.turn+U,C.walking?C.gone*4.4:Math.PI,m.seed,C.walking?1.3:0,S?1:N?-5:0,.92+.16*oe(m.seed,31)),b(C.x,C.z);const T=N&&!l?ha(V,r,q):0;T>.01&&(i.add(C.x+.4*Math.cos(C.turn),1.72,C.z-.4*Math.sin(C.turn),T,0,0,0,0),v+=T)}),o+=(Math.min(1,v*.3)-o)*Math.min(1,h*9),{level:l?1:pa(u),light:o,people:n}},rest(){e=void 0}}}const Ms={x:Uo.door,z:Jo.kerb-2.4,r:8},Ti=16,Li=36,E0={icecream:5,police:4.6,bike:2.2,wagon:6},Ei={robber:0,police:1,robot:2,scoop:3},V0=e=>1+Math.floor(oe(e,3)*3);function Vi({surfaces:e,mesh:o,solid:r,thin:l,scene:k,ground:a,round:p}){const h=e(B0),t=(T,y,M=h)=>{const f=Ve(y);return{list:f,mesh:o(ot(T,f),M,r)}},d=ur(),c=k0.slice(0,4).map((T,y)=>t(d[y],[1,8,2,1][y])),i=t(fr(),1),s=t(dr(),1),u=t(hr(),1),b=t(vr(),2,e(pr)),n=[...c,i,s,u,b],v=(T,y,M)=>({list:T,mesh:o(To(T),Re.from({gl:{vertex:y,fragment:M},resources:{scene:k}}),l)}),q=v(Ve(260),Hr,Nr),w=v(Ve(70),Rr,Or),m=T=>{const y=new Cs(p);return y.anchor.set(.5),y.blendMode="add",y.tint=Zo(T),y.visible=!1,a.addChild(y),y},V=Array.from({length:12},()=>[m(16718370),m(2775807)]),C=Array.from({length:24},()=>m(16777215)),S=[...V.flat(),...C],N=(T,y,M,f,x)=>{T&&(T.visible=x>.01,T.position.set(y,M),T.width=T.height=f,T.alpha=Math.min(1,x))},U=()=>{for(const T of S)T.visible=!1};return{solids:n.map(T=>T.mesh),air:[q.mesh,w.mesh],reflection:w.mesh,draw(T,y,M,{walkers:f,patches:x,headlamps:P},A=-1,H=!1){for(const{list:L}of[...n,q,w])L.clear();U();const _=()=>{for(const{list:L,mesh:F}of[...n,q,w])L.send(F)},Y=T===void 0?za(A):T>Ee.t?Math.min(1,(T-Ee.t)/4):0;if(Y>0)for(let L=0;L<14;L++){const F=(y*.19+L/14)%1;q.list.add(Ee.x+(oe(L,91)-.5)*3+F*2,.2+F*5,Ee.z+(oe(L,92)-.5)*3,.6+F*1.7,0,.17*Y*Math.sin(Math.PI*F),L+99,0)}if(T===void 0)return _(),0;x0(T).forEach(({kind:L,x:F,z:G,turn:W,brake:ae,beacon:we,seed:re},Ge)=>{c[k0.indexOf(L)].list.add(F,0,G,W,re,ae,3,Math.max(.4,M)),x.add(F,0,G,W,E0[L]/2+.35,L==="bike"?.5:1.3,.8,0),P(F,G,W,E0[L],ae,.2);const Se=.5+.5*Math.sin((y*1.5+re*.37)*Math.PI*2),je=(we&&L!=="icecream"?.36:0)*(.25+.75*M),[ro,st]=V[Ge]??[];if(N(ro,F-1.5,G,21,je*(1-Se)),N(st,F+1.5,G,21,je*Se),T>me.street+3&&T<me.crash+2.5&&we&&ae>.5&&L!=="wagon")for(let xe=0;xe<5;xe++){const Ke=(y*.9+xe*.2+re*.13)%1;q.list.add(F-Math.cos(W)*(1.6+Ke),.4+Ke*1.5,G+Math.sin(W)*(1.6+Ke),.5+1.7*Ke,0,.26*(1-Ke)*Math.min(1,me.crash+2.5-T),re+xe,0)}});const X=va(T);X&&i.list.add(X.x,X.y,X.z,X.turn,1,0,6,X.tip);const B=ma(T);B&&(s.list.add(B.x,B.y-.38,B.z,B.turn,1,0,7,B.size),N(C[22],B.x,B.z,5,.1),x.add(B.x,0,B.z,0,.6*B.size,.6*B.size,.6,0));const se=Ma(T);se&&(u.list.add(se.x,se.y,se.z,se.turn,2,0,3,1),N(C[23],se.x,se.z,26,.4*M));let te=0;for(const{who:L,x:F,y:G,z:W,turn:ae,pose:we,step:re,pace:Ge,size:Se,seed:je}of xa(T)){const ro=Math.round(G*10)*2+Se;te++,L==="robot"?b.list.add(F,W,ae,re,je,Ge,-8-we*.1,ro):f.add(F,W,ae,re,je,Ge,L==="lady"?2:-(L==="police"?6:7)-we*.1,ro),x.add(F,0,W,0,L==="robot"?1:.5,L==="robot"?1:.5,G>3?.2:.65,0)}let Q=0;for(const{head:L,tail:F,side:G,heavy:W}of ga(T)){if(G==="scoop"){q.list.add(...L,.3,0,1,V0(L[2]-L[0]>0?1:2),1);continue}w.list.add(...L,W?.69:.34,...F,Ei[G]+(W?4:0));const ae=Q<14?C[Q++]:void 0;ae&&(ae.tint=Zo(g0[G]),N(ae,L[0],L[2],W?13:7,W?.6:.32))}wa(w0,T).forEach(({at:L,side:F,age:G})=>{F==="scoop"&&q.list.add(L[0],Math.max(.12,L[1]-G*G*5),L[2],.3+.12*Math.min(1,G*5),0,Math.min(1,(ya-G)/2),V0(L[0]*7),1)});for(const L of ba(w0,T,H)){const F=ka[L.side];if(L.tail)w.list.add(...L.at,L.radius*1.4*Math.sqrt(L.power),...L.tail,F+8);else if(q.list.add(...L.at,L.radius,1,L.power,F,4),Q<22){const G=C[Q++];G.tint=Zo(g0[L.side]),N(G,L.at[0],L.at[2],L.radius*9,L.power*.72)}}const Ne=T-me.crash;if(!H&&Ne>=0&&Ne<1.3){for(let L=0;L<18;L++){const F=(oe(L,113)-.5)*2.1+mo.turn,G=2+oe(L,114)*6,W=ae=>[mo.x-Math.cos(F)*ae*G,Math.max(.07,.2+ae*(2+oe(L,115)*3)-4.9*ae*ae),mo.z+Math.sin(F)*ae*G];w.list.add(...W(Ne),.09,...W(Math.max(0,Ne-.07)),10)}q.list.add(mo.x,.08,mo.z,1.8+Ne*5,0,.45*(1-Ne/1.3),41,3)}const Te=T-Ee.t;if(!H&&Te>=0&&Te<2.6)for(let L=0;L<22;L++){const F=L*2.4,G=Te/2.6,W=(1-Math.exp(-Te*3))*(1.5+oe(L,116)*3);q.list.add(Ee.x+Math.cos(F)*W,Ee.y+Te*.8+oe(L,117),Ee.z+Math.sin(F)*W,.44+W*.45,0,(1-G)*.36,L+113,5)}if(Te>0&&T<me.leaves+4)for(let L=0;L<44;L++){const F=oe(L,51)*6.28,G=1.2+5.4*oe(L,52),W=5+6*oe(L,53),ae=(W+Math.sqrt(W*W+2*9.8*Ee.y))/9.8,we=Math.min(Te,ae);q.list.add(Ee.x+Math.cos(F)*G*we,Math.max(.1,Ee.y+W*we-4.9*we*we),Ee.z+Math.sin(F)*G*we,.15+.22*oe(L,54)*(Te>ae?1.2:1),0,Math.min(1,(me.leaves+4-T)/3),1,1)}return _(),te},searched:T=>{const y=x0(T).find(({kind:M})=>M==="icecream");return y&&T<me.over+8?{x:y.x+1.2*Math.sin(T*.7),z:y.z+1.2*Math.sin(T*.9+1)}:{x:mo.x-3+2*Math.sin(T*.5),z:mo.z+5}},rest:U}}const xo=192,Ui=15;function Oi(){const e=document.createElement("canvas");e.width=xo*2,e.height=xo*2+167;const o=e.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,e.width,e.height);const r=yo.from(e,!0);r.source.autoGenerateMipmaps=!0,r.source.style.mipmapFilter="linear";const l=Mt.map(()=>{}),k=Mt.map(()=>-1),a=Mt.map(()=>!1);let p=!1;const h=()=>{for(const d of l)d==null||d.rest()},t=()=>{document.hidden&&h()};return document.addEventListener("visibilitychange",t),{texture:r,ready:a,play(d){p=!0;let c=!1;Mt.forEach((i,s)=>{var q;if(!d.some(w=>w.clip===s&&w.level>0)){(q=l[s])==null||q.rest();return}const b=l[s]??(l[s]=H0(_0("signs/"+i+".mp4")));document.hidden||b.run(),b.broken&&(a[s]=!1,k[s]=-1);const n=b.picture,v=n?Math.floor(n.currentTime*Ui):-1;!n||v===k[s]||(k[s]=v,i==="cirque"?(o.save(),o.translate(0,xo*2),qa(o,n,n.videoWidth,n.videoHeight,e.width,167),o.restore()):o.drawImage(n,s%2*xo,Math.floor(s/2)*xo,xo,xo),a[s]=c=!0)}),c&&r.source.update()},rest(){p&&(p=!1,h())},dispose(){document.removeEventListener("visibilitychange",t);for(const d of l)d==null||d.dispose();r.destroy(!0)}}}const Ri=`${qe}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,Ni=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,Hi=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,D0=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,Fi=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${D0}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,_i=`#version 300 es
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
${D0}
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
}`,Ii=`${qe}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,Bi=`${qe}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,Gi=`${qe}${ko}${G0}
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
  float avenue = step(a.x, ${wo}.), side = step(a.y, ${Qo}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${wo}. - a.x : ${Qo}. - a.y) : min(a.x - ${wo}., a.y - ${Qo}.);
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
}`,Di=`${qe}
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
}`,Wi=`${qe}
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
}`,$i=`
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
`,Xi=`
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
`,Yi=`${qe}${ko}${G0}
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
${Xi}${$i}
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
}`,ji=`${qe}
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
}`,Ki=`${qe}${ko}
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
}`,Ji=`${qe}${ko}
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
}`,Qi=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,Zi=`${qe}${ko}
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
}`,e1=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,o1=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],t1=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],s1=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],Ce=(e,o=1)=>"rgb("+[16,8,0].map(r=>Math.min(255,Math.round((e>>r&255)*o))).join()+")",Et='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function a1(e,o,r,l,k){const a='"Times New Roman",Times,"Liberation Serif",serif',p=ne.wide,h=(t,d,c,i)=>{e.font=`700 ${c}px ${a}`,[...t].forEach((s,u)=>e.fillText(s,r+k/2+(u-(t.length-1)/2)*i/(t.length-1),l+d))};if(e.save(),e.beginPath(),e.rect(r,l,k,p),e.clip(),o){e.fillStyle="#000",e.fillRect(r,l,k,p),e.fillStyle="#ffe9cc",e.shadowColor="#ff5a28",e.shadowBlur=24;for(let t=0;t<2;t++)h("CIRQUE",38,58,290),h("NOCTURNE",126,112,650)}else{const t=e.createLinearGradient(0,l,0,l+p);t.addColorStop(0,"#e8cf9c"),t.addColorStop(.5,"#fff0cf"),t.addColorStop(1,"#dcbf88"),e.fillStyle=t,e.fillRect(r,l,k,p),e.fillStyle="#3a0d12",h("TONIGHT AT NINE",58,62,640),e.fillStyle="#a01226",e.font=`900 50px ${Et}`,e.fillText("今宵　夜のサーカス",r+k/2,l+138,k*.84)}e.restore()}function r1(){var d;const e=ne.w,o=ne.h,r=e/bo,l=ne.tall,k=document.createElement("canvas");k.width=e,k.height=o;const a=k.getContext("2d");a.textAlign="center",a.textBaseline="middle",a.fillStyle="#08080c",a.fillRect(0,0,e,o);const p=(c,i,s=!1)=>{a.save(),a.lineJoin="round",a.shadowColor=Ce(c),a.shadowBlur=26,a.strokeStyle=a.fillStyle=Ce(c),a.lineWidth=7,i(),s&&a.fill(),a.stroke(),a.shadowBlur=0,a.strokeStyle="rgba(255,255,255,.72)",a.lineWidth=2,a.stroke(),a.restore()},h=(c,i,s,u,b,n)=>{a.save(),a.font=`900 ${u}px ${Et}`,a.fillStyle=b,n&&(a.shadowColor=n,a.shadowBlur=30,a.fillText(c,i,s)),a.fillText(c,i,s),a.restore()};for(let c=0;c<bo;c++){const i=Vs[c%12],s=c*r,u=[...o1[c]],b=c%3===0,n=Math.min(l*.84/u.length,r*.98),v=Math.min(n*.9,r*.72),q=l/2-n*(u.length-1)/2;if(a.save(),a.beginPath(),a.rect(s,0,r,l),a.clip(),b){const w=a.createLinearGradient(0,0,0,l);w.addColorStop(0,Ce(i,.7)),w.addColorStop(.5,Ce(i,.8)),w.addColorStop(1,Ce(i,.55)),a.fillStyle=w,a.fillRect(s+8,8,r-16,l-16),a.strokeStyle="rgba(255,255,255,.8)",a.lineWidth=6,a.strokeRect(s+16,16,r-32,l-32)}else a.fillStyle=Ce(i,.07),a.fillRect(s,0,r,l),p(i,()=>{a.beginPath(),a.roundRect(s+16,16,r-32,l-32,26)}),c%3===2&&p(Vs[(c+5)%12],()=>{a.beginPath(),a.roundRect(s+30,30,r-60,l-60,18)});u.forEach((w,m)=>h(w,s+r/2,q+m*n+v*.04,v,b?"#fffaf0":Ce(i,1.35),b?void 0:Ce(i))),a.restore()}for(let c=0;c<si;c++){if(c>15){a1(a,c===16,c%3*e/3,l+Math.floor(c/3)*ne.wide,e/3);continue}const i=((d=Es[c])==null?void 0:d.light)||6974064,s=e/3,u=ne.wide,b=c%3*s,n=l+Math.floor(c/3)*u,v=s1[c],q=t1[c];a.save(),a.beginPath(),a.rect(b,n,s,u),a.clip();let w=Ce(i,1.35),m=Ce(i);if(v==="box"){const V=a.createLinearGradient(b,n,b+s,n);V.addColorStop(0,"#8d958a"),V.addColorStop(.5,"#aab0a2"),V.addColorStop(1,"#7d877a"),a.fillStyle=V,a.fillRect(b+5,n+5,s-10,u-10),a.fillStyle=Ce(i,.7),a.fillRect(b+5,n+u-40,s-10,26),w=["#7a1414","#0c6a3c","#123a7a"][c%3],m=void 0}else if(v==="paint"||v==="dead")a.fillStyle=v==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][c%3],a.fillRect(b+5,n+5,s-10,u-10),a.strokeStyle=v==="dead"?"#5a574f":"#b98a3a",a.lineWidth=6,a.strokeRect(b+16,n+16,s-32,u-32),w=v==="dead"?"#8a867a":"#ffd98a",m=void 0;else if(a.fillStyle=Ce(i,.06),a.fillRect(b,n,s,u),p(i,()=>{a.beginPath(),a.roundRect(b+18,n+18,s-36,u-36,v==="tube"?60:8)}),v==="bulbs")for(let V=0;V<34;V++){a.fillStyle=V%2?"#fff3b0":Ce(i,1.3);for(const C of[32,u-32])a.beginPath(),a.arc(b+34+V*(s-68)/33,n+C,6,0,7),a.fill()}a.save(),a.translate(b+s/2,n+u*(v==="box"?.44:.52)),a.scale(Math.min(1,s*.86/(q.length*u*.5)),1),h(q,0,0,u*.56,w,m),a.restore(),a.globalCompositeOperation="multiply";for(let V=0;V<(v==="dead"?26:9);V++){const C=(V*7919+c*104729)%1e3/1e3,S=(V*3571+c*7307)%1e3/1e3,N=a.createLinearGradient(0,n,0,n+u*(.3+S*.7));N.addColorStop(0,`rgba(70,45,30,${.35+.4*S})`),N.addColorStop(1,"rgba(120,90,70,0)"),a.fillStyle=N,a.fillRect(b+C*s,n,5+S*20,u)}a.restore()}a.save(),a.font=`900 84px ${Et}`,a.textAlign="left",a.fillStyle="#fff";{const c="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";a.translate(0,ne.ticker+50),a.scale(e/a.measureText(c).width,1),a.fillText(c,0,0)}a.restore();const t=yo.from(k);return t.source.autoGenerateMipmaps=!0,t.source.style.mipmapFilter="linear",t.source.maxAnisotropy=8,t.source.update(),t}function i1(){const e=document.createElement("canvas");e.width=1024,e.height=1536;const o=e.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";const r=(a,p,h,t,d,c=6,i=!1,s=Et)=>{o.save(),o.font=`${i?800:700} ${t}px ${s}`;const u=Math.min(1,d/o.measureText(a).width);o.translate(p,h),o.scale(u,1),o.shadowColor="#fff",o.shadowBlur=22,o.strokeStyle=o.fillStyle="rgba(255,255,255,.95)",o.lineWidth=c,i?o.fillText(a,0,0):(o.globalAlpha=.16,o.fillText(a,0,0),o.globalAlpha=1,o.strokeText(a,0,0)),o.restore()},l='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';r("I T O",512,118,200,880,9,!1,l),r("夜は、あなたのもの",512,250,62,900,2,!0),r("N A R U",512,418,190,900,9,!1,l),r("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((a,p)=>{const h=p*256+128,t=[...a],d=690/t.length;o.save(),o.shadowColor="#fff",o.shadowBlur=14,o.strokeStyle="rgba(255,255,255,.8)",o.lineWidth=4,o.strokeRect(h-104,816,208,704),o.lineWidth=1.5,o.strokeRect(h-92,828,184,680),o.restore(),t.forEach((c,i)=>r(c,h,824+d*(i+.5),Math.min(d*.92,158),170,5))});const k=yo.from(e);return k.source.autoGenerateMipmaps=!0,k.source.style.mipmapFilter="linear",k.source.maxAnisotropy=8,k.source.update(),k}const Us=512,n1=`${qe}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,l1=`${qe}${ko}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,U0=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,c1=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,u1=`${qe}${ko}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${et.size}. / ${Us}.), middle = vec2(${et.x}., ${et.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function f1(e,o,r,l,k){const a=()=>Eo.create({width:16,height:16,scaleMode:"linear",format:k}),p=a(),h=a(),t=Eo.create({width:Us,height:Us,scaleMode:"nearest"}),d=new Ts({uPart:Lt()}),c=(n,v,q)=>{const w=new Be;return w.addChild(new Ls({geometry:o,shader:Re.from({gl:{vertex:n,fragment:v},resources:q})})),w},i=c(n1,l1,r),s=c(U0,c1,{uReflect:l,part:d}),u=c(U0,u1,r);let b="";return{resources:{...r,uAir:p.source,uShade:t.source},wet:h.source,resize(n,v){p.resize(Math.round(n/8),Math.round(v/8)*4),h.resize(Math.round(n/4),Math.round(v/4)),d.uniforms.uPart.set([1/h.width,1/h.height])},hang(){e.render({container:i,target:p})},draw(){e.render({container:s,target:h})},sun(n){const v=Array.from(n).join();v!==b&&(b=v,r.scene.update(),e.render({container:u,target:t}))},refresh(){b=""},dispose(){for(const n of[i,s,u])n.destroy({children:!0});for(const n of[p,h,t])n.destroy(!0)}}}const jo=[-27,74,49],O0=[1.5,0,-5],qs=41,Ss=420,R0=11,Ps=2600,Ct=64,Ko=66;function d1(e,o,r,l,k,a){const p=Da(27),h=mr(vi(p),jo),t=!!e.gl.getExtension("EXT_color_buffer_float"),d=Sa(p,Ss,h.counters),c=Pa(p),i=r1(),s=xr();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();for(const{source:z}of[r])z.autoGenerateMipmaps=!0,z.style.mipmapFilter="linear",z.update();const u=z=>Eo.create({width:z,height:z,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),b={low:u(512),high:u(256),heights:u(512)},n=z=>{const R=new Be,Z=new Be,I=z/et.size;return Z.scale.set(I),Z.position.set(78*I,122*I),R.addChild(Z),{outer:R,inner:Z}},v=n(512),q=n(256),w=(z,R,Z=16777215)=>{const I=new Cs(R);return I.anchor.set(.5),I.blendMode="add",I.tint=Zo(Z),z.addChild(I),I},m=h.lights.map(z=>{const R=w(z.high?q.inner:v.inner,s.round,z.colour);return R.position.set(z.x,z.z),R.width=R.height=z.r*2,{s:R,light:z}}),V=ti(jo),C=V.spills.map(z=>{const R=w(z.high?q.inner:v.inner,s.round,z.colour);return R.position.set(z.x,z.z),R.width=R.height=z.r*2,{s:R,spill:z}}),S=w(v.inner,s.round,15134463),N=w(v.inner,s.round,14543103),U=[16718370,2775807].map(z=>w(v.inner,s.round,z));N.position.set(Ms.x,Ms.z),N.width=N.height=Ms.r*2;const T=Array.from({length:Ct},()=>{const z=w(v.inner,s.beam,16773334);return z.anchor.set(0,.5),z}),y=Array.from({length:Ct},()=>w(v.inner,s.round,16719888)),M=Array.from({length:6},()=>[w(q.inner,s.round,16769716),w(v.inner,s.round,16769716)]),f=n(512);function x(){e.render({container:f.outer,target:b.heights,clearColor:[0,0,0,1]}),b.heights.source.updateMipmaps()}{const{inner:z}=f;for(const{x0:R,x1:Z,z0:I,z1:Qe,h:uo}of h.blocks){const Ae=new Cs(yo.WHITE);Ae.position.set(R,I),Ae.width=Z-R,Ae.height=Qe-I;const fe=Math.round(uo/et.tall*255);Ae.tint=fe<<16|fe<<8|fe,z.addChild(Ae)}x()}const P=new Ts({uCamera:Aa(),uEye:Ye(jo),uFocus:ee(),uSun:Ye(),uSunColour:Ye(),uSkyColour:Ye(),uHaze:Xo(),uSignals:Xo(),uSize:Lt(),uAhead:Ye(),uTime:ee(),uNight:ee(1),uWet:ee(),uSnow:ee(),uRain:ee(),uWind:ee(),uBlown:ee(),uFlash:ee(),uOpen:ee(1),uNeon:ee(1),uMains:ee(1),uOffice:ee(),uHomes:ee(),uMirror:ee(1),uPuddles:ee(1),uFilms:ee(1),uFairy:ee(),uGrit:ee(.75),uHolo:ee(1),uNocturne:ee(1),uGala:ee(),uMend:Lt([0,-1]),uAtHome:Xo(),uAtHome2:Xo(),uSpotFrom:Ye([0,30,0]),uSpotTo:Ye(),uSpot:ee(),uFilm:Ye(),uFilmClip:Ye(),uHoles:ee(),uHole:{value:new Float32Array(96),type:"vec4<f32>",size:24}}),A=P.uniforms,H=Eo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),_=Eo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),Y=new Ca({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),j=f1(e,Y,{uLow:b.low.source,uHigh:b.high.source,uHeights:b.heights.source,scene:P},H.source,t?"rgba16float":"rgba8unorm"),X=j.resources,B=new y0({colorTextures:[H.source],depth:!0}),se=new y0({colorTextures:[_.source],depth:!0}),te=[],{solid:Q,flipped:Ne,twoSided:Te,thin:L}=gr(),F=(z,R,Z)=>{const I=new Ls({geometry:z,shader:R,state:Z});return I.boundsArea={x:0,y:0,width:1,height:1},te.push(z,R),I},G=Oi(),W=z=>Re.from({gl:{vertex:z,fragment:Yi},resources:{...X,uSigns:i.source,uPosters:o.source,uReel:G.texture.source}}),ae=W(B0),we=F(fs(h),W(z0),Q),re=Ve(Ss+h.guests.length+h.lurkers.length+zs+Ta.length+Ti+ki+2),Ge=F(ot(wr(),re),W(Ar),Q),Se=[...yr(),br(),kr()].map(z=>{const R=Ve(Ct);return{list:R,mesh:F(ot(z,R),ae,Q)}}),je=(z,R={})=>Re.from({gl:{vertex:z0,fragment:z},resources:{...X,uReflect:H.source,uSmear:j.wet,...R}}),ro=je(Gi),st=F(fs(mi()),ro,Q),xe=Ve(Ss+h.lurkers.length+Ct+zs+Li+zi),Ke=F(To(xe),Re.from({gl:{vertex:Ri,fragment:Ni},resources:{scene:P}}),L),Vt=Ve(h.vents.length*R0),Ut=F(To(Vt),Re.from({gl:{vertex:ji,fragment:Ki},resources:X}),L);[...h.vents].sort((z,R)=>z.z-R.z).forEach((z,R)=>{for(let Z=0;Z<R0;Z++)Vt.add(z.x,z.y,z.z,z.size,R*17+Z*1.37,z.rise,z.warm,z.rough?2:+z.market)}),Vt.send(Ut);const Ot=Ve(Ps),at=F(To(Ot,!1),Re.from({gl:{vertex:Ji,fragment:Qi},resources:X}),L);for(let z=0;z<Ps;z++)Ot.add(p(),p(),p(),z%5<2?0:1,0,0,0,0);Ot.send(at);const Rt=Ve(90),rt=F(To(Rt,!1),Re.from({gl:{vertex:Zi,fragment:e1},resources:X}),Te);for(let z=0;z<90;z++)Rt.add(p(),p(),p(),p(),0,0,0,0);Rt.send(rt);const it=Ve(zs),Ns=F(To(it,!1),Re.from({gl:{vertex:Ii,fragment:Bi},resources:{scene:P}}),L),Hs=Ci(),Fs=i1(),Nt=Re.from({gl:{vertex:Di,fragment:Wi},resources:{scene:P,uFaces:o.source,uHands:r.source,uChef:yo.EMPTY.source,uWords:Fs.source,uDancer:yo.EMPTY.source}}),_s=F(fs(V),Nt,L),nt=new Be;nt.addChild(_s);let lt=!1;const Is=Tt(async()=>{const{source:z}=await F0("projections/lucky-kumo.webp");lt||(z.autoGenerateMipmaps=!0,z.style.mipmapFilter="linear",z.update(),Nt.resources.uChef=z,a())},z=>console.warn("Lucky Kumo is away from his drum",z));Is.want();let Bs=!1;const Ht=Ai(({source:z})=>{Nt.resources.uDancer=z,Bs=!0,a()}),io=Vi({surfaces:W,mesh:F,solid:Q,thin:L,scene:P,ground:v.inner,round:s.round});let le,De=!1;const W0=Wa(),$0=Tt(async()=>{const{createStage:z}=await cs(async()=>{const{createStage:R}=await import("./stage-DTd_RlgX.js");return{createStage:R}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]),import.meta.url);lt||(le=z({renderer:e,lit:{...X,scene:P},mirror:H.source,mesh:F,solid:Q,thin:L,ground:v.inner,round:s.round,changed:a}),zo.push(...le.solids),no.addChild(...le.solids,...le.sheets),ct.addChild(...le.floor),Oo.addChild(...le.air),a())},z=>console.warn("The heist could not be fetched",z));let ce,Ft;const X0=Tt(async()=>{const[{createStand:z},{brokenRoad:R}]=await Promise.all([cs(()=>import("./stage-ChtIOm9b.js"),__vite__mapDeps([13,1,2,14,4,12,6,7,8,3,9,10,11,15,5]),import.meta.url),cs(()=>import("./pit-BLjVY4JX.js"),__vite__mapDeps([15,1,2,12,6,7,8,4,3,5,14]),import.meta.url)]);lt||(ce=z({renderer:e,lit:{...X,scene:P},mirror:H.source,mesh:F,solid:Q,thin:L,ground:v.inner,round:s.round,changed:a}),Ft=je(R,{pit:ce.pit}),te.push(Ft),zo.push(...ce.solids),no.addChild(...ce.solids),ct.addChild(...ce.floor),Oo.addChild(...ce.air),a())},z=>console.warn("The marines could not be fetched",z)),zo=[we,Ge,...Se.map(z=>z.mesh),...io.solids],_t=new Be,no=new Be,Y0=new Be;no.addChild(...zo),_t.addChild(st,rt,Ke);const ct=new Be,Oo=new Be;Oo.addChild(Ut,...io.air,at,Ns);const It=new Ts({uPixel:Lt(),uFinish:Xo([1,1,1,1]),uTime:ee(),uNight:ee(1),uRough:ee()}),lo=Eo.create({width:16,height:16,scaleMode:"linear",format:t?"rgba16float":"rgba8unorm"}),Gs=(z,R={})=>{const Z=new Ls({geometry:Y,shader:Re.from({gl:{vertex:Hi,fragment:z},resources:{uScene:_.source,finish:It,...R}})}),I=new Be;return I.addChild(Z),{sheet:Z,root:I}},Bt=Gs(Fi),Gt=Gs(_i,{uSpread:lo.source}),Je=Pi({hung:h.hung,mesh:F,shader:W(Cr),solid:Q,low:v.inner,high:q.inner,lamp:(z,R)=>w(z,s.round,R),range:Po});zo.push(...Je.solids),no.addChild(...Je.solids);const co=[0,0,0,0,0,0],{guests:j0,lurkers:Ds}=h;let $=0,Dt=0,Ws=0,ut,Pe=0,Wt=0,Mo=!1,$s=-100,Xs=-1,Ys=0,Ro=!1;const No=[0,0,0],K0=Array.from({length:3},(z,R)=>({seed:R*53+5,y:21+R*4,x:[-3.5,3.5,-5,4.6][R],way:R%2?1:-1,pace:13+R*2.3}));let He,Ho,js=!1;const Ks=()=>js?{avenue:0,side:0,walk:2,left:0}:b0(Ho)?{avenue:Ho<Yo.live+16?2:0,side:Ho>Yo.live+18&&Ho<Yo.live+30?2:0,walk:0,left:0}:He===void 0||He<Ko||!Xa(He)&&He>me.leaves?Ya($):{avenue:He>Ko+19&&He<me.halts+40?2:0,side:He<Ko+15?2:0,walk:0,left:0},$t=(z,R,Z)=>{$+=z;const I=Ks();c.step(z,I,R),d.step(z,I,Z)};for(const z of d.people)z.shown=oe(z.seed,7)<.9;for(let z=0;z<530;z++)$t(.1,.8,.9);function We(z,R,Z,I=!0){e.render({container:R,target:z,clear:I,clearColor:[...Z,1]})}return{prepare({heist:z,stand:R,mended:Z,wants:I}){return(R||Z)&&(ce?R&&ce.dress():X0.want(),R)?!!ce:z?(le?(lr(),I("skins")&&le.dress()):$0.want(),!!le):!0},draw(z,R){var d0,h0,p0,v0;const{t:Z,still:I,hour:Qe,day:uo,sunset:Ae,rain:fe,snow:Ze,storm:qo,sea:Js,mains:fo,flash:J0,wants:ie,state:Fe,red:Qs,pace:Q0,crowds:eo}=z,be=1-uo-Ae*.55,Fo=Ea(Qe),Le=I||ut===void 0?0:Math.max(0,Math.min(.1,Z-ut))*Q0*(((d0=z.director)==null?void 0:d0.pace)??1);ut=Z,Ws=0;const Zs=eo&&!z.heist?eo.fans:0,Xt=(Ba(Qe)*(1-.22*fe-.3*qo)*.85+.15+(Qe>7&&Qe<18?.4:0))*(1+.35*Zs),e0=Math.min(1.2,Fo.traffic*Fe.trafficLevel*(1+((eo==null?void 0:eo.roads)??0)));this.prepare(z);const de=le&&((h0=z.heist)==null?void 0:h0.t),o0=de!==void 0&&de<Yo.street-32,Yt=de===void 0?0:rr(de);Ho=de;const J=ce&&z.stand&&ja(z.stand.t);De=ir(de)||Ka(J);const ft=J!==void 0&&J>Co.first+2&&J<Co.ends,jt=_a(Qe)&&!ft,ue=z.chase,dt=De||b0(de)||Ia(J)||ue!==void 0&&ue>Ko&&ue<me.leaves+7,t0=ue!==void 0&&dt&&Le===0&&ue>Ko+20&&(He===void 0||ue-He>5);js=Ja(J);const s0=Qa(J)?4:J!==void 0&&De?J>Co.first?3:1:De?de>Yo.massacre?3:1:Ga(ue);He=ue;const Kt=W0(dt,De,Le);c.close(dt,t0||!!Kt),d.alarm(s0);for(let g=Kt?Kt.short:t0?9:0;g>0;g-=.1)$t(.1,e0,Xt);for(let g=Le;g>0;g-=.034)$t(Math.min(.034,g),e0,Xt);const ht=Ks(),a0=ie("unifiedWind")?Va(Z,qo,fe,Ze):.3+qo*.7;Dt=Math.floor($/7200)>Math.floor(($-Le)/7200)?0:Dt+a0*Le;const Jt=ue===void 0||R?0:$a({t:ue-me.street,length:me.leaves+9-me.street},9,7),r0=Jt*Jt*(3-2*Jt),pt={eye:jo,rest:O0,fov:qs},{camera:vt="film",turn:mt}=z.director??{},i0=!R&&mt&&de!==void 0?Kr(vt,de,mt):void 0,Z0=de===void 0||R?void 0:i0?{...i0,near:1,tilt:0}:vt==="home"?{...pt,near:0,tilt:0}:nr(cr,de,pt,I),n0=!R&&mt&&J!==void 0?Qr(vt,J,mt):void 0,he=J===void 0||R?Z0:n0?{...n0,near:1,tilt:0}:vt==="home"?{...pt,near:0,tilt:0}:ei(J,pt,I),{width:Qt,height:xt}=(R==null?void 0:R.target)??e,ho=(R==null?void 0:R.eye)??(he==null?void 0:he.eye)??jo,_o=(R==null?void 0:R.rest)??(he==null?void 0:he.rest)??O0.map(g=>g*(1-r0)),l0=Fe.lowPower||R?1:xt<1200?1.25:1,oo=Math.round(Qt*l0),to=Math.round(xt*l0);(_.width!==oo||_.height!==to)&&(se.resize(oo,to,1),B.resize(Math.round(oo/2),Math.round(to/2),1),lo.resize(Math.round(oo/4),Math.round(to/4)),j.resize(oo,to)),Is.want(),A.uAhead.set(zr(A.uCamera,ho,_o,(R==null?void 0:R.fov)??(he==null?void 0:he.fov)??qs-11*r0,Qt/xt,he==null?void 0:he.tilt)),A.uEye.set(ho),A.uFocus=ie("blur")&&!R?Math.hypot(ho[0]-_o[0],he?ho[1]-_o[1]:ho[1],ho[2]-_o[2]):0,A.uTime=$%7200,A.uNight=be*(.15+.85*fo),A.uWet=Math.max(ie("puddles")?z.wet:z.wet*.5,fe*.8),A.uPuddles=+ie("puddles"),A.uRain=fe,A.uSnow=Math.max(Ze,z.regulars.lying),A.uWind=a0,A.uBlown=Dt,A.uFlash=Math.max(J0,de===void 0||I?0:Tr(de))*+ie("lightning"),A.uOpen=jt?1:0,A.uMains=J===void 0?1:1-.995*us(J)+.5*Za(J),A.uNeon=Fe.neonLevel*(.35+.65*Fo.neon)*1.15*(.03+.97*fo),A.uOffice=Fo.office*.8*fo,A.uHomes=Fo.homes*.72*fo,A.uFilms=+(ie("films")&&!I),A.uFairy=+z.festive;const _e=A.uGrit=Fe.grit,gt=z.ads&&ie("holoAds")?Fe.neonLevel*(.22+.78*be)*fo:0;A.uHolo=gt;const Zt=+ie("nocturne")*(1+.9*(1-be))/(.22+.78*be);Ht.update(gt*Zt>.01,!I&&!Fe.lowPower),A.uNocturne=Bs?Zt:0,A.uSignals.set(he&&he.near>.5?[9,9,9,0]:[ht.avenue,ht.side,ht.walk,ht.left]);const wt=Math.max(fe*.85,Ze*.7,qo),c0=1-wt,es=(g,E,D)=>[0,1,2].map(K=>g[K]*(1-uo-Ae)+E[K]*uo+D[K]*Ae),yt=es([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(g=>g*(1-.35*wt)*(1+.25*Ze));A.uSkyColour.set(yt),A.uSun.set(Mr(Ae>uo?[-.72,.34,.52]:[-.52,.78,.36])),A.uSunColour.set(es([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(g=>g*c0*c0));const os=(g,E)=>{if(Qs>0)for(let D=0;D<3;D++)g[D]=g[D]+(E[D]-g[D])*Qs};os(A.uSkyColour,[.15,.022,.026]),os(A.uSunColour,[.95,.075,.045]);const ea=ie("haze")?Fe.fogLevel:0;A.uHaze.set([...es([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((g,E)=>g*(1+.3*wt)+[.03,.034,.052][E]*Js*be),(.0014-6e-4*uo+.0026*fe+.002*qo+.0045*Ze+8e-4*Ae)*ea+.024*Js]),os(A.uHaze,[.085,.01,.012]);const ts=z.ads&&ie("films")&&!I&&!Fe.lowPower&&fo>.5,Io=Ua($).map(g=>({...g,level:ts?g.level:0}));ts?G.play(Io):G.rest(),Io.forEach((g,E)=>{const D=G.ready[g.clip]?g.level:0;No[E]=ts?No[E]+Math.max(-Le/.9,Math.min(Le/.9,D-No[E])):0}),A.uFilm.set(No),A.uFilmClip.set([Io[0].clip,Io[1].clip,Io[2].clip]),Ys=No.filter(g=>g>0).length;const{regulars:so}=z;so.homes.forEach((g,E)=>{co[E]=Le?co[E]+(g-co[E])*Math.min(1,Le*5):g}),A.uAtHome.set(ie("neighbours")?co.slice(0,4):[-1,0,0,0]),A.uAtHome2.set([co[4],co[5],so.canvas.subject,so.canvas.done]),A.uNeon*=1-.58*Yt;const oa=A.uNeon,bt=(.12+.88*be)*(.04+.96*fo);for(const{s:g,light:E}of m){if(E.rough){g.alpha=_e>.12?E.power/Po*(1+.3*Math.sin($*11+E.x)+.2*Math.sin($*17.3+E.z))*(.3+.7*be):0;continue}if(E.garden){g.alpha=E.power/Po*co[5]*bt;continue}if(E.pole){const D=.3*_e,K=E.seed<D+.12*_e;g.alpha=E.seed<D?0:Math.min(1,E.power*1.35/Po*bt)*(1-.22*_e)*(1-.7*Yt)*(K?.4+.5*+(Math.sin($*29+E.seed*80)>-.2):1);continue}if(E.seed!==void 0&&!E.market&&E.seed*7.31%1<.17*_e&&E.seed!==.5&&E.seed!==.3){g.alpha=0;continue}{const D=E.seed&&E.seed>.86&&!E.market?.75+.25*Math.sin($*23+E.seed*90):1;g.alpha=Math.min(1,E.power*1.35/Po*bt*D*(E.market?+jt*(.94+.06*Math.sin($*5+E.seed*60)):E.seed!==void 0?oa:1-.6*Yt))}}for(const{s:g,spill:E}of C)g.alpha=Math.min(1,E.power/Po*gt*(E.theatre?Zt:1)*(.92+.08*Math.sin($*7+E.seed*60))*(E.seed>.88?.3+.5*+(Math.sin($*3.1+E.seed*9)>.1):1));re.clear(),xe.clear(),Se.forEach(g=>g.list.clear());let kt=0;const ta=ie("traffic"),ge=Math.max(be,.5*Ae,.45*wt)*1,ss=(g,E,D,K,pe,Ue=1)=>{const ke=T[kt],Xe=y[kt];if(!ke||!Xe)return;kt++;const ns=Math.cos(D),ls=-Math.sin(D);ke.visible=Xe.visible=ge>.02,ke.position.set(g+ns*K/2,E+ls*K/2),ke.rotation=Math.atan2(ls,ns),ke.width=17,ke.height=9.5,ke.alpha=.3*ge*Ue,Xe.position.set(g-ns*(K/2+.7),E-ls*(K/2+.7)),Xe.width=Xe.height=5,Xe.alpha=(.05+.26*pe)*ge*Ue};if(ta)for(const g of c.fleet){if(g.away>0)continue;const{x:E,z:D,turn:K}=Oa(g),pe=Ra[g.kind],Ue=g.kind===0&&oe(g.seed,9)<.42?1:g.kind===2?2:0;Se[g.kind].list.add(E,0,D,K,g.seed%997,g.brake,Ue,ge),xe.add(E,0,D,K,pe.long/2+.35,g.kind===3?.5:1.25,.8,0),ss(E,D,K,pe.long,g.brake,g.kind===3?.6:1),Le&&g.v>6&&Math.abs(D)<4&&$-$s>15&&($s=$,l(Math.sign(E)||1))}if(ie("cars")&&!dt)for(const g of K0){const E=((g.seed*37+$*g.pace)%330-90)*-g.way-60;Se[4].list.add(g.x+Math.sin($*.3+g.seed)*.6,g.y+Math.sin($*.5+g.seed)*.5,E,g.way>0?Math.PI/2:-Math.PI/2,g.seed,.7,0,Math.max(.4,ge))}const zt=Math.floor($/78),u0=$-zt*78,as=!De&&ie("cars")&&_e>.2&&(ue===void 0||ue<90)&&(I||u0<26),Bo=I?9:u0;if(U.forEach(g=>g.visible=as),S.visible=as&&ge>.1,A.uSpot=0,as){const g=zt%2?-1:1,E=g*(62-Bo*5.6),D=-4+3*Math.sin(Bo*.4),K=25+Math.sin(Bo*.7),pe=D+11*Math.sin(Bo*.83),Ue=E-g*12+7*Math.sin(Bo*.57+1);Se[4].list.add(D,K,E,g>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,ge)),U.forEach((ke,Xe)=>{ke.position.set(D+(Xe?5:-5),E),ke.width=ke.height=26,ke.alpha=.28*ge*+(($*2.3+Xe*.5)%1>.5)}),S.position.set(pe,Ue),S.width=S.height=10,S.alpha=.62*ge,A.uSpotFrom.set([D,K-.3,E]),A.uSpotTo.set([pe,.1,Ue]),A.uSpot=ge,Le&&Xs!==zt&&(Xs=zt,k(g>0?1:-1))}if(ue!==void 0&&ue>me.street&&ue<me.leaves+6&&ge>.1){const{x:g,z:E}=io.searched(ue),D=.13*ge*Math.min(1,ue-me.street,me.leaves+6-ue);S.visible=!0,S.position.set(g,E),S.width=S.height=14,S.alpha=D,A.uSpotFrom.set([-16,34,-20]),A.uSpotTo.set([g,.1,E]),A.uSpot=D}const $e=!De&&!o0&&ue===void 0?so:void 0,So=ie("trains")&&!(J!==void 0&&J>Co.struck)&&!((p0=$e==null?void 0:$e.shift)!=null&&p0.rail)&&Fo.trains>.03?Na($):void 0;M.forEach(([g,E],D)=>{const K=So?So.way*(So.along-D*18.2):999;if(g.visible=E.visible=Math.abs(K)<110&&be>.05,!So)return;const pe=So.way>0?-38.8:-43.2;Se[5].list.add(K,10.6,pe,So.way>0?0:Math.PI,D,0,5,ge),g.position.set(K,pe+3),E.position.set(K,pe+6),g.width=E.width=26,g.height=E.height=16,g.alpha=.16*be,E.alpha=.06*be}),A.uSunColour[0]>=.05&&j.sun(A.uSun),Pe=0;for(const g of d.people){if(ft||!g.shown||oe(g.seed,7)>Xt||(Pe++,!qr(A.uCamera,g.x,1,g.z,4)||(De&&!o0||J!==void 0&&J>=Ur&&J<Co.ends)&&Math.abs(g.x)<17.5&&Math.abs(g.z)<13.5||ar(de,g.x,g.z)))continue;const E=g.task==="watch"&&g.v<.3?s0:0,D=E===1&&de===void 0&&Math.hypot(g.x,g.z)<27,K=E||g.task==="watch"?!1:fe>.15?oe(g.seed,21)<.84:Ze>.4?oe(g.seed,21)<.3:!1,pe=.92+.17*oe(g.seed,31),Ue=Zs?Sr(eo,oe(g.seed,71),oe(g.seed,73)):-1,ke=Ue>=0&&Ue===eo.winner&&!K&&!I&&!E&&g.v<.3&&Math.sin($*.45+g.seed)>1-eo.joy;re.add(g.x,g.z,g.turn,g.phase,g.seed%997+(Ue+1)*Pr,g.v,ke||E===2&&oe(g.seed,61)<.7?-9.4:D?-9.3:+K,pe),xe.add(g.x,0,g.z,g.turn,K?.62:.46,K?.62:.5,.62,0)}const Go=Hs.draw({clock:$,still:I,event:ie("gala")?(v0=z.gala)==null?void 0:v0.t:void 0,rain:fe,burn:ge,dt:Le},{walkers:re,patches:xe,cars:Se[6].list,flashes:it,headlamps:ss});Pe+=Go.people,A.uGala=Go.level,d.close(Go.level>0),N.alpha=.4*Go.light,Wt=Je.draw({clock:$,still:I,burn:ge,dim:bt,evening:so.evening,dark:so.dark,shift:$e==null?void 0:$e.shift,damage:$e==null?void 0:$e.damage},{walkers:re,patches:xe,flashes:it}),Pe+=Wt,it.send(Ns),A.uMend.set(Je.mend),d.avoid(Je.taken),Pe+=io.draw(ue,$,ge,{walkers:re,patches:xe,headlamps:ss},z.chaseAftermath,I),Pe+=(le==null?void 0:le.draw(de,$,I,xe,ie("lightning"),ie("skins")))??0,Pe+=(ce==null?void 0:ce.draw(J,$,I,xe,z.mended,{eye:ho,rest:_o,fov:(he==null?void 0:he.fov)??qs}))??0,st.shader=ce!=null&&ce.broken?Ft:ro;const Do=J===void 0?le:ce;A.uHoles=(Do==null?void 0:Do.missing)??0,Do&&A.uHole.set(Do.holes),Je.hole&&!A.uHoles&&(A.uHoles=1,A.uHole.set([...Je.hole[0],0,...Je.hole[1],0]));for(let g=kt;g<T.length;g++)T[g].visible=y[g].visible=!1;if(jt&&fe<.3)for(const{x:g,y:E,z:D,turn:K,seed:pe}of j0)Pe++,re.add(g,D,K+.12*Math.sin($*.4+pe),Math.PI,pe,0,0,Math.floor(E)*20+1.4);if(fe<.3&&!ft)for(const{x:g,y:E,z:D,turn:K,seed:pe}of Ha($))Pe++,re.add(g,D,K,Math.PI,pe,0,0,E*20+.98);if(so.watching){Pe++;const[g,E]=er;re.add(g,-12.4,-Math.PI/2+.2*Math.sin($*.19),Math.PI,377,0,0,E*20+.98)}const po=ie("neighbours")?Fa($,Qe,so.day,fe):void 0;po&&(Pe++,re.add(po.x,po.z,po.turn,po.walking?po.gone*4.4:Math.PI,409,po.walking?.8:0,0,Lo.roof*20+.98)),Ds.forEach((g,E)=>{ft||(E+.5)/Ds.length>_e*.95||fe>.5&&E>24||(Pe++,re.add(g.x,g.z,g.turn+.1*Math.sin($*.23+g.seed),Math.PI,g.seed,0,0,.98),xe.add(g.x,0,g.z,0,.5,.5,.6,0))}),re.send(Ge),xe.send(Ke),Se.forEach(g=>g.list.send(g.mesh)),Ut.visible=ie("steam");const f0=Math.max(fe,Ze)*Math.min(1,Fe.fallLevel);at.visible=f0>.03&&!I,at.geometry.instanceCount=Math.max(1,Math.round(Ps*Math.min(1,f0*(Ze>fe?1:.6+.4*qo))));for(const[g,E]of[[v,b.low],[q,b.high]])e.render({container:g.outer,target:E,clearColor:[0,0,0,0]}),E.source.updateMipmaps();rt.visible=_e>.1,rt.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*_e))),_s.visible=!R&&!De&&(gt>.01||Go.level>0);const{uHaze:rs}=A,Wo=[rs[0],rs[1],rs[2]],is=ie("reflections")||A.uWet>.05,sa=Ro&&!is;if(is){A.uMirror=-1,A.uSize.set([oo/2,to/2]),P.update();for(const g of zo)g.state=Ne;We(B,no,yt),We(B,nt,yt,!1),io.reflection.visible&&!I&&We(B,io.reflection,yt,!1),H.source.updateMipmaps(),Ro=!0}else Ro&&(We(B,Y0,[0,0,0]),H.source.updateMipmaps(),Ro=!1);(is||sa)&&j.draw(),A.uMirror=1,A.uSize.set([oo,to]),P.update();for(const g of zo)g.state=Q;j.hang(),le==null||le.shade(),We(se,no,Wo),We(se,_t,Wo,!1),(de!==void 0||J!==void 0)&&We(se,ct,Wo,!1),We(se,nt,Wo,!1),We(se,Oo,Wo,!1),_.source.updateMipmaps();const $o=It.uniforms;$o.uPixel.set([1/oo,1/to]),$o.uFinish.set([Fe.glowLevel*1.1,ie("vignette")?.5:0,ie("grain")?.03:0,1+.35*be-.12*Ae+(J===void 0?0:R?1.5*us(J):.55*us(J)+2.4*or(J))]),$o.uTime=I?0:$%60,$o.uNight=be,$o.uRough=Math.min(1,_e*(.35+.65*be)),It.update(),Bt.sheet.scale.set(lo.width,lo.height),e.render({container:Bt.root,target:lo}),Gt.sheet.scale.set(Qt,xt),e.render({container:Gt.root,clear:!0,...R&&{target:R.target}}),Mo=!0},refresh(){x(),j.refresh()},rest(){if(G.rest(),Ht.rest(),Hs.rest(),io.rest(),ut=void 0,Mo=!1,++Ws===La){for(const z of[se,B])z.resize(16,16,1);lo.resize(16,16),j.resize(64,64),Ro=!0}},snapshot:()=>({market:Mo,marketPeople:Mo?Pe:0,marketCrew:Mo?Wt:0,marketFilms:Mo?Ys:0}),dispose(){lt=!0,le==null||le.dispose(),ce==null||ce.dispose(),ct.destroy({children:!0}),G.dispose(),Ht.dispose(),nt.destroy({children:!0}),Oo.destroy({children:!0}),Fs.destroy(!0),no.destroy({children:!0}),_t.destroy({children:!0});for(const{root:z}of[Bt,Gt])z.destroy({children:!0});j.dispose(),v.outer.destroy({children:!0}),f.outer.destroy({children:!0}),q.outer.destroy({children:!0}),new Set(te).forEach(z=>z.destroy()),B.destroy(),se.destroy(),H.destroy(!0),_.destroy(!0),lo.destroy(!0),Y.destroy(),Object.values(b).forEach(z=>z.destroy(!0)),i.destroy(!0),s.round.destroy(!0),s.beam.destroy(!0)}}}const y1=Object.freeze(Object.defineProperty({__proto__:null,createStreet:d1},Symbol.toStringTag,{value:"Module"}));export{Gi as g,y1 as s};
