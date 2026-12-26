const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./duel-CefVJIKr.js","./index-DruqJ69N.js","./index-CzQlrUsY.css","./blaze-Cz6UJ-xh.js","./shaders-DlGmqfht.js"])))=>i.map(i=>d[i]);
import{an as L,ao as fe,bn as ct,ad as nt,ar as ka,af as le,h as F,ag as tt,ap as Ma,aq as za,a9 as ut,a4 as _t,aa as Qt,al as qa,ac as Gs,bo as Sa,bp as oa,bq as be,br as xe,bs as ko,bt as po,bu as Ho,bv as Go,bw as ta,T as vo,o as Xt,bx as sa,by as aa,bz as ra,bA as Pa,bB as Ca,bC as Ta,bD as Aa,bE as Ea,bF as Va,bG as Hs,ax as he,at as co,bH as Te,av as Ua,bI as La,bJ as Na,bK as Ra,bL as Fa,bM as Ga,aM as Ha,aO as Oa,b0 as Os,i as Ve,S as Zt,bN as Ia,bO as _a,bP as Is,bQ as st,bR as Da,d as yo,aj as es,aF as os,b as Ge,aQ as ts,bS as $a,bT as Wa,aG as Be,as as X,ak as Dt,aH as Ba,aT as ja,aE as _s,bU as Ka,bV as Ya,bW as Ja,bX as Qa,bY as Xa,bZ as Za,b_ as e0,b$ as o0,c0 as t0,c1 as s0,c2 as a0,c3 as r0,c as i0,g as n0,c4 as l0,c5 as c0,c6 as u0}from"./index-DruqJ69N.js";import{m as ns,M as N,a as ia,g as d0,C as Ds,q as f0,G as h0,n as p0,B as v0,w as m0,c as He,i as lt,b as ss,h as bo,e as x0,d as g0,p as w0,f as b0,s as ke,l as mo,H as na,I as Oo,r as y0,J as k0,j as M0,o as $t,u as z0,k as q0,K as S0,N as P0,D as $s,x as C0,y as T0,O as at,P as A0,A as E0}from"./shaders-DlGmqfht.js";const Ue={blood:0,spatter:1,oil:2,crater:3},oe={rubble:0,plate:1,arm:2,leg:3,body:4,head:5,glass:6,wheel:7},ho=14,te=(s,a)=>F(s,a)*2-1;function la(s,a,h,x=.1){let[P,n,p]=s,[f,o,m]=a,r=h,e=0,t=9;for(let u=0;u<4;u++){const i=(o+Math.sqrt(o*o+2*ho*Math.max(0,n-x)))/ho,c=Math.min(r,i);if(P+=f*c,p+=m*c,n+=o*c-ho*c*c/2,e+=t*c,r-=c,r<=0)return[[P,Math.max(x,n),p],e];if(o=Math.abs(o-ho*i)*.32,f*=.5,m*=.5,n=x,t*=.45,o<.7)break}const v=.16*(1-Math.exp(-r*6));return[[P+f*v,x,p+m*v],e]}const ca=[],ls=[],ua=[];let Ws=!1,J=1;const je=(s,a,h,x,P,n={})=>ca.push({t:s,x:a,z:h,size:x,kind:P,turn:F(J,1)*6.28,long:1,seed:J++,spreads:1.2,...n}),Ze=(s,a,h,x,P=1,n=0)=>ls.push({t:s,from:a,v:h,size:P,kind:x,seed:J++,hot:n});function Ee(s,a,h,x,P,n,p=.6,f=.05,o=0){for(let m=0;m<x;m++){const r=J++,e=ut(Qt(ut(h),[te(r,2)*p,te(r,3)*p+.15,te(r,4)*p])),t=P*(.35+.75*F(r,5)),v=s+o*F(r,9),u=[e[0]*t,e[1]*t,e[2]*t];if(ua.push({t:v,from:a,v:u,seed:r,life:n==="spark"?.35+.5*F(r,6):3,thick:f*(.5+F(r,7)),kind:n}),n==="spark"||m%2)continue;const i=(u[1]+Math.sqrt(u[1]*u[1]+2*ho*Math.max(0,a[1])))/ho;je(v+i,a[0]+u[0]*i,a[2]+u[2]*i,(n==="oil"?.55:.62)*(.28+.5*F(r,8)),n==="oil"?Ue.oil:Ue.spatter,{turn:Math.atan2(-u[2],u[0]),long:1.2+Math.min(1.7,Math.hypot(u[0],u[2])*.13),spreads:.08})}}function cs(){if(Ws)return;Ws=!0,ct();const s=(t,v,u,i=26)=>Ee(t,v,u,i,13,"spark",.8,.035),a=(t,v,u,i,c)=>{for(let y=0;y<i;y++){const g=J,l=F(g,1)*6.28;Ze(t,[v+Math.cos(l)*.5,.15,u+Math.sin(l)*.5],[Math.cos(l)*c*(.3+F(g,2)),c*(.5+.7*F(g,3)),Math.sin(l)*c*(.3+F(g,4))],oe.rubble,.5+1.1*F(g,5)**2)}},h=fe("brute",le.head,L.chin,[.2,0,0]);s(L.chin,h,[.6,1,0],34),Ee(L.chin,h,[.5,1,.2],12,7,"oil",.5);for(let t=0;t<4;t++)Ze(L.chin,h,[3+te(J,1)*3,5+3*F(J,2),te(J,3)*4],oe.plate,.4);s(L.ribs,fe("cop",tt(le.hand,-1),L.ribs),[-.4,.5,.5]),s(L.caught,fe("cop",tt(le.hand,1),L.caught),[0,1,.3],16);for(let t=0;t<5;t++)s(4.1+t*.13,fe("cop",tt(le.hand,1),4.2),[te(t,5),1,te(t,6)],6);const x=fe("cop",le.chest,L.swat,[.3,.5,0]);s(L.swat,x,[-1,.5,.3],46);for(let t=0;t<5;t++)Ze(L.swat,x,[-6-5*F(J,1),3+4*F(J,2),te(J,3)*5],oe.plate,.35);const{x:P,z:n}=Ma;for(let t=0;t<46;t++){const v=J;Ze(L.car,[P+te(v,1)*1.4,1,n+te(v,2)*1.4],[-3+te(v,3)*7,2+7*F(v,4),2+te(v,5)*7],oe.glass,.5+F(v,6))}for(const t of[oe.wheel,oe.wheel,oe.plate,oe.plate,oe.plate,oe.plate,oe.plate])Ze(L.car,[P,.9,n],[-2+te(J,1)*7,5+5*F(J,2),1+te(J,3)*7],t,t===oe.wheel?1:.7+.6*F(J,4));s(L.car,[P,.8,n],[-.6,1,.4],60),za.forEach((t,v)=>{const u=L.car+.03+v*.035,i=ut(_t([t.x,0,t.z],[P+2.5,0,n-1.6])),c=[t.x,1.1,t.z];Ee(u,c,[i[0],.9,i[2]],90,11,"blood",.85,.04),Ee(u+.05,c,[i[0],1.6,i[2]],40,7,"blood",1.2,.055,.3);for(const[y,g]of[[oe.arm,1],[oe.arm,1],[oe.leg,1],[oe.leg,1],[oe.body,1],[oe.head,1]]){const l=J,A=[i[0]*(2.5+6*F(l,1))+te(l,2)*3,4+6*F(l,3),i[2]*(2.5+6*F(l,4))+te(l,5)*3];ls.push({t:u,from:[c[0],1+.5*F(l,6),c[2]],v:A,size:g,kind:y,seed:t.seed*100+l%100,hot:0});const[q]=la(c,A,4);je(u+1.1,q[0],q[2],.55+.6*F(l,7),Ue.blood,{spreads:3.5}),J++}je(u+.12,t.x+i[0]*.5,t.z+i[2]*.5,1.5+.5*F(v,8),Ue.blood,{spreads:2.6})});const p=fe("cop",tt(le.hand,-1),L.block,[.4,.2,0]);s(L.block,p,[.3,.8,.4],50);const f=fe("cop",le.hips,L.broken);je(L.block,f[0],f[2],1.7,Ue.crater,{spreads:.06}),a(L.block,f[0],f[2],14,5),je(L.broken,f[0],f[2],3,Ue.crater,{spreads:.06}),a(L.broken,f[0],f[2],30,7.5),s(L.broken,Qt(f,[.6,1,0]),[0,1,0],60);for(let t=0;t<9;t++)Ze(L.broken,Qt(f,[.5,1.2,0]),[te(J,1)*9,4+5*F(J,2),te(J,3)*9],oe.plate,.6+.7*F(J,4));const o=fe("brute",le.held,L.torn,[0,-.1,.4]),m=ut(_t(fe("cop",le.chest,L.torn),o));for(let t=0;t<4;t++)s(10.6+t*.15,o,[te(t,3),.6,1],10);s(L.torn,o,m,60),Ee(L.torn,o,[m[0],.5,m[2]],30,11,"oil",.5,.045),Ee(L.torn,o,[m[0],.7,m[2]],60,10,"blood",.5,.05);for(let t=0;t<22;t++){const v=L.torn+.18+t*.11,u=.55+.45*Math.sin(t*1.9),i=fe("brute",le.held,v,[0,-.1,.5]),c=_t(fe("brute",le.held,v,[0,.25,1.4]),i);Ee(v,i,c,11,4+5*u*(1-t/30),t%2?"oil":"blood",.28,.04,.1),t%3===0&&je(v+.5,i[0],i[2],.7+.5*F(t,4),t%2?Ue.oil:Ue.blood,{spreads:1.5})}for(let t=0;t<7;t++)Ze(L.torn,o,[m[0]*5+te(J,1)*3,4+4*F(J,2),m[2]*5+te(J,3)*3],oe.plate,.4,1);const r=fe("brute",le.head,L.club,[.3,.1,0]);s(L.club,r,[.9,.5,-.7],70),Ee(L.club,r,[.9,.45,-.7],40,13,"oil",.45,.04),Ee(L.club,r,[.9,.5,-.7],45,12,"blood",.5,.045);for(let t=0;t<9;t++)Ze(L.club,r,[5+6*F(J,1),3+5*F(J,2),-5+te(J,3)*4],oe.plate,.3+.4*F(J,4),+(t<3));const e=fe("brute",le.chest,L.floor+.13,[.4,1,0]);je(L.floor+.1,e[0],e[2],3.6,Ue.crater,{spreads:.06}),a(L.floor+.1,e[0],e[2],40,8),s(L.floor,e,[0,1,0],60),Ee(L.floor,e,[0,1,0],35,9,"oil",1.1,.045),Ee(L.floor,e,[0,1,0],30,9,"blood",1.1,.05),je(L.floor+.4,e[0]-.3,e[2],2.3,Ue.blood,{spreads:2.4});for(const{t,x:v,z:u,who:i,weight:c}of ct().stomps)i==="brute"&&c>1.5&&t>.2&&(je(t,v,u,.85,Ue.crater,{spreads:.05}),c>1.9&&a(t,v,u,4,3))}const Ur=s=>(cs(),ca.filter(a=>s>=a.t).map(a=>({...a,grown:a.spreads<.2?1:.35+.65*(1-Math.exp(-(s-a.t)*3/a.spreads))}))),Lr=s=>(cs(),ls.filter(a=>s>=a.t).map(a=>{const[h,x]=la(a.from,a.v,s-a.t,a.kind===oe.body?.17:a.kind===oe.wheel?.16:.07);return{...a,at:h,spin:x,heat:a.hot*Math.exp(-(s-a.t)*.5)}}));function Nr(s){cs();const a=[];for(const h of ua){const x=s-h.t;if(x<0||x>h.life)continue;const P=p=>[h.from[0]+h.v[0]*p,h.from[1]+h.v[1]*p-ho*p*p/2,h.from[2]+h.v[2]*p],n=P(x);n[1]<.03||a.push({head:n,tail:P(Math.max(0,x-(h.kind==="spark"?.05:.045))),thick:h.thick,kind:h.kind,power:h.kind==="spark"?1-x/h.life:1})}return a}function Rr(s){const a=[],h=(x,P,n,p)=>{if(s>=x&&s<x+2.4){const[f,,o]=fe(n,P,x+.1);a.push({x:f,z:o,age:s-x,size:p,seed:x})}};h(L.car,le.hips,"cop",2.2),h(L.block,le.hips,"cop",1.5),h(L.broken,le.hips,"cop",2.6),h(L.floor+.1,le.chest,"brute",3);for(const x of ct().stomps)s>=x.t&&s<x.t+1.1&&a.push({x:x.x,z:x.z,age:s-x.t,size:x.who==="brute"?.55*x.weight*.6:.28*x.weight,seed:x.t});return a}function V0(s){let a=0,h=0,x=[0,0,0];const P=[[L.chin,.35,"brute",2],[L.ribs,.2,"brute",1],[L.swat,.55,"cop",1],[L.car,.8,"cop",0],[L.block,.6,"cop",1],[L.broken,.9,"cop",1],[L.torn,.45,"brute",1],[L.club,.8,"brute",2],[L.floor+.1,1,"brute",1]];for(const[n,p,f,o]of P){const m=s-n;if(m<0||m>1.2)continue;a+=p*Math.exp(-m*5.5);const r=p*Math.exp(-m*16);r>h&&(h=r,x=fe(f,o,n))}for(const n of ct().stomps){const p=s-n.t;p>=0&&p<.5&&n.who==="brute"&&(a+=.05*n.weight*Math.exp(-p*9))}return{shake:Math.min(1,a),flash:Math.min(1,h),at:x}}const Fr=s=>.75*nt((s-L.car)/.3)+.25*ka((s-L.torn)*3),Wt=[[0,16],[1.3,14.5],[L.chin,10.5],[L.caught,9.4],[L.swat-.1,9],[L.car,14.5],[L.door,12],[L.block,10.4],[L.seized,9.6],[L.torn,10],[L.club,10.4],[L.floor,9.6],[15.6,9],[17.6,8.6]];function U0(s,a){const h=qa(s),x=Math.max(1,Wt.findIndex(([g])=>g>h)),[P,n]=Wt[x-1],[p,f]=Wt[x],o=n+(f-n)*nt((h-P)/(p-P));let m=0,r=0;for(let g=0;g<6;g++){const l=Math.max(0,h-g*.07),A=fe("cop",le.hips,l),q=fe("brute",le.hips,l);m+=(A[0]*.55+q[0]*.45)/6,r+=(A[2]*.55+q[2]*.45)/6}const{shake:e}=V0(h),t=g=>e*.32*Math.sin(s*(47+g*9)+g*2),v=[m+t(0),2.5+t(1),r+t(2)],u=[m-9,20,r+32],i=nt(s/1.1)*(1-nt((s-Sa+.9)/.9)),c=Math.hypot(9,18.5,32),y=2*Math.atan(o/2/c)*180/Math.PI;return{eye:Gs(a.eye,u,i),rest:Gs(a.rest,v,i),fov:a.fov+(y-a.fov)*i,near:i}}const eo=5527647,us=1776674,fo={x:24.5,y:10.3,z:19.5};function L0(s){const a=[],h=[],x=[],P=[],n=[],p=[],f=(e,t)=>e+(t-e)*s(),o=e=>e[Math.floor(s()*e.length)],m=ns();return{m,random:s,between:f,pick:o,forget:e=>{const t=[a,h,x,P,n,p],v=t.map(i=>i.length),u=m.mark();e(),m.back(u),t.forEach((i,c)=>{i.length=v[c]})},lights:a,vents:h,blocks:x,guests:P,lurkers:n,counters:p}}const ye={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function N0(s){const a=ns(),h=[],x=([p,f,o],m,r,e,t,v,u=0)=>{const i=s[0]-p,c=s[2]-o,y=Math.hypot(i,c),g=i/y,l=c/y,A=Math.cos(e),q=Math.sin(e),V=[l,0,-g],I=[-g*q,A,-l*q],G=[g*A,q,l*A],w=(S,z)=>[0,1,2].map(d=>[p,f,o][d]+V[d]*(S-.5)*m+I[d]*z*r+G[d]*u);for(let S=0;S<t;S++)for(let z=0;z<t;z++){const d=S/t,k=(S+1)/t,U=z/t,C=(z+1)/t,O=se=>v[0]+(v[2]-v[0])*se,W=se=>v[1]+(v[3]-v[1])*se;a.quad(w(d,U),w(k,U),w(k,C),w(d,C),[O(d),W(U),O(k),W(C)])}},P=[0,0,1,1],n=(p,f,o,m,r,e,t,v)=>a.use({kind:ye.beam,colour:t,seed:v}).turned([p,f,o],[[m,0],[(m+r)/2,e/2],[r,e]],28);n(38,.1,0,2.2,10,13,16730800,.11),a.use({kind:ye.face,colour:16734900,seed:.11,sway:4}),x([39.5,4,2],25.5,22.6,.5,40,P);for(let p=0;p<4;p++)a.use({kind:ye.word,colour:5955839,seed:.13,extra:p}),x([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],p*.22);h.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),n(-40,.1,0,1.6,6,9,4915160,.37),a.use({kind:ye.hand,colour:8060902,seed:.37,sway:3.5}),x([-40,2.4,0],24,24,.42,32,P);for(let p=0;p<4;p++)a.use({kind:ye.word,colour:16765024,seed:.41,extra:p}),x([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],p*.2);h.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),a.use({kind:ye.chef,colour:16756832,seed:.29,sway:1.6}),x([fo.x,fo.y+2.6,fo.z],9.4,10.4,.38,24,P),n(fo.x,fo.y+2.55,fo.z,1.6,3.4,5,16752704,.29);{const{x:p,y:f,z:o}=oa,m=16730764;a.use({kind:ye.beam,colour:m,seed:.52,extra:1}).turned([p,f+.7,o],[[1.5,0],[3,6],[4.6,12]],28),a.use({kind:ye.dancer,colour:m,seed:.52}),x([p,f+2,o],11.45,14.5,.38,1,P),h.push({x:p,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:p,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let r=0;r<4;r++)a.use({kind:ye.sky,colour:16770752,seed:r/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([p,f,o,m,r])=>{const e=[5810431,16730736,13623551,10119935][m];for(let t=0;t<5;t++)a.use({kind:ye.word,colour:e,seed:r,extra:t}),x([p,f,o],4.2,12.1,.3,1,[m/4,1,(m+1)/4,800/1536],t*.24);h.push({x:p,z:o+2,r:12,colour:e,power:.6,seed:r})});for(const p of[0,.5]){const m=[];for(let e=0;e<=30;e++){const t=e/30,v=4.6-t*8.6,u=1.25*Math.sin(Math.PI*Math.min(1,t*.93+.055)**.62)**.85+.05,i=u*1.08,c=u*.82;m.push(Array.from({length:17},(y,g)=>{const l=g/16*Math.PI*2;return[v,Math.cos(l)*i,Math.sin(l)*c]}))}a.use({kind:ye.koi,colour:16740400,seed:p});for(let e=0;e<30;e++)for(let t=0;t<16;t++)a.quad(m[e+1][t],m[e][t],m[e][t+1],m[e+1][t+1],[(e+1)/30,t/16,e/30,(t+1)/16]);a.use({kind:ye.fin,colour:16751200,seed:p});const r=(e,t,v,u)=>{for(let i=0;i<6;i++){const c=(y,g,l)=>[y[0]+(g[0]-y[0])*l,y[1]+(g[1]-y[1])*l,y[2]+(g[2]-y[2])*l];a.quad(c(e,t,i/6),c(e,t,(i+1)/6),c(u,v,(i+1)/6),c(u,v,i/6),[0,i/6,1,(i+1)/6])}};r([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),r([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),r([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const e of[-1,1])r([2.4,-.35,e*.75],[1.4,-.4,e*.8],[-.4,-.7,e*3],[1.3,-.6,e*3.1])}h.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let p=0;p<18;p++)for(const f of[-1,1])a.use({kind:ye.moth,colour:p%3?16765498:7012330,seed:p/18,extra:f}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return a.use({kind:ye.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...a.build(),spills:h}}const Io=12,R0=18,re={w:2304,h:2048,tall:768,wide:192,ticker:1920},as=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],rs=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function F0({m:s,random:a,between:h,pick:x,lights:P,vents:n}){function p(e,t,v,u,i,c=Math.floor(a()*Io)){const y=u*.25,g=a(),l=rs[c%12],A=c/Io,q=[A,re.tall/re.h,A+1/Io,0],V=3.1;s.use({colour:us}).box([e,t,v],i==="z"?[y+.16,u+.16,.3]:[.3,u+.16,y+.16]),s.use({kind:N.sign,glow:V,seed:g}),i==="z"?s.quad([e-y/2,t-u/2,v+.17],[e+y/2,t-u/2,v+.17],[e+y/2,t+u/2,v+.17],[e-y/2,t+u/2,v+.17],q):s.quad([e-.17,t-u/2,v-y/2],[e-.17,t-u/2,v+y/2],[e-.17,t+u/2,v+y/2],[e-.17,t+u/2,v-y/2],q),P.push({x:i==="z"?e:e-2,z:i==="z"?v+2:v,r:u*1.05+1.5,colour:l,power:.36,high:!0,seed:g},{x:i==="z"?e:e-3,z:i==="z"?v+3:v,r:9,colour:l,power:.28*Math.max(.15,1-t/26),seed:g})}let f=[];const o=()=>{if(!f.length){f=as.map((e,t)=>t);for(let e=f.length-1;e>0;e--){const t=Math.floor(a()*(e+1));[f[e],f[t]]=[f[t],f[e]]}}return f.pop()};function m(e,t,v){const u=o(),i=as[u],c=a(),y=4.5,g=u>13,l=(w,S,z)=>t==="z"?[w,S,z]:[z,S,w];s.use({kind:N.shop,colour:i.light||3158840,seed:u+c*.98,glow:1,extra:y}).quad(e(0,0,.1),e(y,0,.1),e(y,3.45,.1),e(0,3.45,.1),[0,0,y,3.45]),s.use({colour:x([3813418,2830390,4861738,3095094]),seed:c}).box(e(-.12,1.9,.2),l(.26,3.8,.4)).box(e(y/2,3.52,.3),l(y+.2,.16,.6));const A=Math.floor(u/3),q=u%3/3,V=(re.tall+A*re.wide)/re.h,I=.22;if(s.use({kind:N.sign,glow:g?.12:2.5,seed:g?.5:c}).quad(e(.05,3.62,.34),e(y-.05,3.62,.34),e(y-.05,4.75,.34-I),e(.05,4.75,.34-I),[q,V+re.wide/re.h,q+1/3,V]),i.power){const[w,,S]=e(y/2,0,1.7);P.push({x:w,z:S,r:6.2,colour:i.light,power:i.power,seed:g?.5:c})}const G=(w,S,z,d)=>{for(let k=0;k<=w;k++)s.use({kind:N.lamp,colour:S[k%S.length],glow:5,extra:5,seed:k/6%1}).box(e(y*k/w,z,d),[.15,.15,.15])};if(u===0){for(let d=0;d<5;d++)s.use({kind:N.cloth,colour:9382430,sway:1,seed:a()}).quad(e(.5+d*.72,2.3,.55),e(1.16+d*.72,2.3,.55),e(1.16+d*.72,3.3,.5),e(.5+d*.72,3.3,.5));const[w,S,z]=e(y-.5,5.2,.7);n.push({x:w,y:S,z,size:1.7,rise:9,warm:1,market:!1}),s.use({colour:eo}).box([w,4.4,z],[.4,1.9,.4])}else if(u===1)G(14,[16765503,16727406,3528447],3.5,.65),G(14,[16727406,3528447,16765503],4.85,.3);else if(u===2)for(let w=0;w<3;w++)s.use({colour:16759088,kind:N.lamp,glow:1.6}).turned(e(.5+w%2*.5+(w===2?-.25:0),w===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(u===3||u===4){const w=u===3?16722474:2817930,S=e(y-.4,5.9,1);for(const z of[[1.7,.55],[.55,1.7]])s.use({kind:N.lamp,colour:w,glow:3.4,extra:u===3?6:0,seed:c}).box(S,t==="z"?[z[0],z[1],.3]:[.3,z[1],z[0]]);P.push({x:S[0],z:S[2],r:4.5,colour:w,power:.5,seed:c})}else if(u===6)for(let w=0;w<11;w++){const S=.4+w%4*.9+h(-.1,.1),z=Math.floor(w/4)*.72,d=e(S+(z?.3:0),z+.36,1.1+h(-.1,.15));s.use({colour:x([3878696,5592666,2500395]),seed:a()}).box(d,[.8,.68,.7],v);const k=(U,C)=>e(S+(z?.3:0)+U,z+.36+C,1.62);s.use({kind:N.shop,colour:8038655,seed:16+a()*.98,glow:1,extra:.6}).quad(k(-.3,-.22),k(.3,-.22),k(.3,.24),k(-.3,.24),[0,0,.6,.46])}else if(u===7){const w=e(y/2,6.6,1.2),S=1.25;for(let z=0;z<26;z++){const d=z/26*Math.PI*2,k=16*Math.sin(d)**3/16,U=(13*Math.cos(d)-5*Math.cos(2*d)-2*Math.cos(3*d)-Math.cos(4*d))/16;s.use({kind:N.lamp,colour:16726662,glow:5.5,extra:5,seed:z/13%1}).box(t==="z"?[w[0]+k*S,w[1]+U*S,w[2]]:[w[0],w[1]+U*S,w[2]+k*S],[.2,.2,.2])}P.push({x:w[0],z:w[2],r:6,colour:16726662,power:.7,seed:c})}else if(u===8)for(let w=0;w<6;w++)s.use({colour:12109e3,seed:a()}).box(e(.6+w%3*.95,.22+Math.floor(w/3)*.4,1),l(.85,.38,.6),0).use({kind:N.goods,colour:9417924,seed:a()*.9,glow:.5}).box(e(.6+w%3*.95,.43+Math.floor(w/3)*.4,1),l(.7,.06,.46));else if(u===12){const w=e(.35,1.5,.65);s.use({kind:N.lamp,colour:16777215,glow:2,extra:7}).turned(w,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([w[0],w[1]+1.5,w[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(u===13)for(let w=0;w<3;w++)s.use({colour:4863268}).box(e(1+w*1.2,.5,1),l(1,1,.5)).use({kind:N.goods,colour:x([9058858,3824250,10127962]),seed:a()*.9,glow:.3}).box(e(1+w*1.2,1.03,1),l(.9,.1,.42))}function r(e,t,v,u){s.use({kind:N.poster,glow:1.9,seed:u,extra:1}).quad(e,t,[t[0],t[1]+v,t[2]],[e[0],e[1]+v,e[2]],[0,1,1,0]);const i=-(t[2]-e[2]),c=t[0]-e[0],y=Math.hypot(i,c)||1;s.use({colour:eo});for(let g=0;g<=4;g++){const l=g/4;s.wire([e[0]+(t[0]-e[0])*l,e[1]-.3,e[2]+(t[2]-e[2])*l],[e[0]+(t[0]-e[0])*l-c/y*0,e[1]-1.6,e[2]+(t[2]-e[2])*l],.07)}P.push({x:(e[0]+t[0])/2-i/y*-4,z:(e[2]+t[2])/2+c/y*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:p,shopFront:m,poster:r}}const G0=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function H0(s){const{m:a,random:h,between:x,pick:P,forget:n,lights:p,vents:f,blocks:o,guests:m}=s,{hanging:r,shopFront:e,poster:t}=F0(s);function v(i,c,y,g,l,A){const q=c-i,V=g-y;a.use({kind:N.roof,colour:P([4934997,5722959,4147022,5917253]),seed:h()}).quad([i,l,g],[c,l,g],[c,l,y],[i,l,y],[0,0,q,V]),a.use({colour:6973290,seed:.3});for(const S of[y+.15,g-.15])a.box([(i+c)/2,l+.45,S],[q,.9,.3]);for(const S of[i+.15,c-.15])a.box([S,l+.45,(y+g)/2],[.3,.9,V-.6]);if(A)return;const I=i+q*x(.2,.8),G=y+2.6;a.use({colour:7828076,seed:.5}).box([I,l+1.4,G],[3.2,2.8,3.2]).use({colour:2830390}).box([I,l+1.1,G+1.62],[1,2.1,.06]),a.use({colour:16767392,glow:4,kind:N.lamp}).box([I,l+2.45,G+1.7],[.5,.16,.16]),p.push({x:I,z:G+2.6,r:3.6,colour:16761466,power:.5,high:!0});const w=Math.max(1,Math.floor(V/8));for(let S=0;S<w;S++){const z=y+V*(S+.62)/w,d=Math.floor(x(2,Math.min(7,q/2)));for(let k=0;k<d;k++){const U=i+1.6+k*1.75;if(U>c-1.4)break;a.use({colour:10132638,seed:h()}).box([U,l+.65,z],[1.35,1.1,1]),a.use({colour:1381914,extra:5,seed:h()}).turned([U,l+1.21,z],[[.44,0],[.42,.03],[.01,.03]],12)}a.use({colour:8093574}).box([i+q*.5,l+.22,z+1.1],[q*.8,.16,.16]).box([i+q*.5,l+.22,z+1.4],[q*.8,.1,.1])}if(h()<.55){const S=c-2.6,z=g-2.8;a.use({colour:10259316,seed:h()}).turned([S,l+1.5,z],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:eo});for(const[d,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])a.box([S+d*.85,l+.75,z+k*.85],[.12,1.5,.12])}if(h()<.6){const S=i+q*.3,z=y+V*.3,d=x(4,9);a.use({colour:eo}).wire([S,l,z],[S,l+d,z],.06),a.box([S,l+d/2,z],[.12,d,.12]).use({colour:16722464,kind:N.lamp,glow:5,seed:.77,extra:2}).box([S,l+d,z],[.28,.28,.28])}if(h()<.5){const S=y+V*.5,z=i+1.5,d=Math.min(c-1.5,z+7);a.use({colour:eo}).box([z,l+1.1,S],[.08,2.2,.08]).box([d,l+1.1,S],[.08,2.2,.08]).wire([z,l+2.1,S],[d,l+2.1,S],.025);for(let k=z+.5;k<d-.6;k+=.95)a.use({colour:P([14210248,9348792,12085852,13218410,5991306]),kind:N.cloth,sway:1,extra:3}).quad([k,l+1.05,S],[k+.7,l+1.05,S],[k+.7,l+2.1,S],[k,l+2.1,S]).quad([k+.7,l+1.05,S-.02],[k,l+1.05,S-.02],[k,l+2.1,S-.02],[k+.7,l+2.1,S-.02])}h()<.5&&f.push({x:i+q*.7,y:l+1.4,z:y+V*.4,size:1.6,rise:5,warm:.1,market:!1})}function u(i,c,y,g,l,A=Math.floor(h()*4),q=!0,V=0,I=!1){const G=h(),w=P(G0);o.push({x0:i,x1:c,z0:y,z1:g,h:l});const S=(z,d)=>{const k=Math.hypot(d[0]-z[0],d[2]-z[2]);a.use({kind:N.facade,colour:w,seed:A+G*.98,glow:q?1:0,extra:k}).quad([z[0],0,z[2]],[d[0],0,d[2]],[d[0],l,d[2]],[z[0],l,z[2]],[0,0,k,l])};if(S([i+V,0,g],[c,0,g]),S([i,0,y],[i,0,g-V]),V&&S([i,0,g-V],[i+V,0,g]),S([c,0,g],[c,0,y]),S([c,0,y],[i,0,y]),V?a.use({kind:N.roof,colour:4934997,seed:.4}).quad([i+V,l,g],[c,l,g],[c,l,y],[i+V,l,y],[0,0,9,9]).quad([i,l,g-V],[i+V,l,g],[i+V,l,y],[i,l,y],[0,0,9,9]):v(i,c,y,g,l,I),A===0)for(let z=7.2;z<l-2;z+=3.2)for(const[d,k,U,C]of[[i+1,g,c-1,g],[i,y+1,i,g-1]]){const O=k===C,W=O?U-d:C-k,se=(d+U)/2,Z=(k+C)/2;a.use({colour:w,seed:G}).box(O?[se,z-.1,Z+.6]:[se-.6,z-.1,Z],O?[W,.2,1.2]:[1.2,.2,W]),a.use({colour:9277588,seed:G}).box(O?[se,z+.5,Z+1.17]:[se-1.17,z+.5,Z],O?[W,1,.07]:[.07,1,W]);for(let ee=1.5;ee<W-1;ee+=x(2.4,6)){const j=O?[d+ee,z+.4,Z+.7]:[se-.7,z+.4,k+ee];h()<.5?a.use({colour:11053220}).box(j,[.8,.75,.8]):a.use({colour:P([13156528,9348792,12085852,5991306,13214282]),kind:N.cloth,sway:1,extra:3}).box([j[0],z+1.25,j[2]],O?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let z=4.4;z<l;z+=A===2?3.2:6.4)a.use({colour:w,seed:G}).box([(i+V+c)/2,z,g+.12],[c-i-V,.3,.3]).box([i-.12,z,(y+g-V)/2],[.3,.3,g-y-V]);if(q){if(l>14&&(g<0&&g>-30&&(r(i+V+1.3,x(9,l-7),g+1,x(6,9),"z"),c-i>12&&r(c-1.4,x(9,l-6),g+1,x(5,8),"z")),i>0))for(let z=y+2;z<g-V-1;z+=x(5,9))r(i-1.1,x(7.5,Math.min(l-5,22)),z,x(4,8),"x");if(g<0&&g>-30)for(let z=i+V+.2;z<c-4.4;z+=4.8)e((d,k,U)=>[z+d,k,g+U],"z",0);if(i>0&&i<20&&g>-30)for(let z=y+.3;z<g-V-4.4;z+=4.8)e((d,k,U)=>[i-U,k,z+d],"x",-Math.PI/2);if(l>12)for(let z=0;z<5;z++){const d=x(5.2,8.5),k=g+.22;a.use({colour:789777});let U=[i+V,d,k];for(let C=i+V+3;C<c;C+=3){const O=[C,d+x(-.35,.35),k];a.wire(U,O,.035),U=O}}a.use({colour:4014406,seed:G}).box([c-.5,l/2,g+.18],[.22,l,.22]).box([i-.18,l/2,g-V-.6],[.22,l,.22])}}u(be,34,-34,-xe,31,1,!0,8);{const c=[be-.3,8,-xe-8.1],y=[be+7.8,8,-xe+.4];t(c,y,5.1,0),t([c[0],8+6.4,c[2]],[y[0],8+6.4,y[2]],5.1,3),t([c[0],8+12.8,c[2]],[y[0],8+12.8,y[2]],5.1,5)}u(35,50,-33,-xe,22,0),u(51,66,-35,-xe,28,2),u(67,90,-34,-xe,19,3),u(be,33,-68,-48,26,3),u(34,56,-70,-48,38,1,!1),u(57,84,-70,-48,30,2,!1),u(be,36,-94,-69,40,2),u(37,66,-100,-72,48,1,!1),u(be,40,-150,-96,52,1,!1),n(()=>u(-32,-be,-33,-xe,24,3)),u(-47,-33,-33,-xe,32,0),u(-66,-48,-34,-xe,21,2),u(-34,-be,-66,-48,34,1),u(-60,-35,-68,-48,26,0,!1),u(-38,-be,-94,-68,30,3),u(-70,-39,-98,-70,44,2,!1),u(-44,-be,-150,-97,46,1,!1),u(-31,-be,xe,27,11,3,!1,0,!0),u(-46,-32,xe,29,14.5,0,!1),u(-32,-be,28,46,9,2,!1),u(-70,-47,xe,40,12,3,!1),u(be,32,xe,26,8.5,3,!0,0,!0),u(33,47,xe,28,13,0),u(48,70,xe,30,10,2),u(be,38,27,46,12,2);{a.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const A of[-29.5,-18.5])for(const q of[19,26])a.use({colour:3812386}).box([A,11+1.6,q],[.14,3.2,.14]);for(let A=0;A<=4;A++){const q=19+7*A/4;for(let V=0;V<=12;V++){const I=V/12,G=.55*Math.sin(I*Math.PI);a.use({colour:16758629,glow:5,kind:N.lamp,seed:h(),sway:.4}).turned([-29.5+(-18.5- -29.5)*I,11+3.05-G,q],[[.02,0],[.1,.08],[.02,.17]],6)}a.use({colour:us}).wire([-29.5,11+3.2,q],[(-29.5+-18.5)/2,11+2.68,q],.015).wire([(-29.5+-18.5)/2,11+2.68,q],[-18.5,11+3.2,q],.015)}for(let A=0;A<6;A++){const q=-27.9+A%3*3.9,V=19+1.8+Math.floor(A/3)*3.4;a.use({colour:9067064}).turned([q,11+.8,V],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([q,11+.5,V],[.1,.7,.1]);for(const I of[-1,1])a.use({colour:3025452}).box([q+I*.85,11+.45,V],[.42,.5,.42]);for(const I of[-1,1])h()<.8&&m.push({x:q+I*.8,y:11+.2,z:V+x(-.3,.3),turn:I>0?Math.PI:0,seed:Math.floor(h()*900)});a.use({colour:16765066,glow:4,kind:N.lamp}).box([q,11+.95,V],[.1,.14,.1])}p.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function O0({m:s,random:a,between:h,pick:x,lights:P}){{s.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),s.use({colour:10264485,kind:N.gloss});for(const o of[-2.9,-1.5,1.5,2.9])s.box([0,10.4+.12,-41+o],[260,.12,.1]);for(let o=-96;o<=96;o+=16)s.use({colour:7171955,seed:.6}).box([o,10.4/2-.5,-41],[1.7,10.4-1,2.4]),s.use({colour:eo}).box([o+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([o+8,10.4+5,-41],[.14,.14,8.6]);for(let o=-14;o<=14;o+=7)s.use({colour:16769712,glow:4,kind:N.lamp}).box([o,10.4-1.32,-41+3.6],[1.6,.1,.2]),P.push({x:o,z:-39,r:7,colour:16765338,power:.6})}const n=(p,f,o,m,r=!0)=>{const e=a();s.use({colour:3948614}).box([p,3.6,f],[.16,7.2,.16]).box([p+o*.9,7.15,f+m*.9],[Math.abs(o)*1.9+.1,.1,Math.abs(m)*1.9+.1]),s.use({colour:r?16767400:13624575,glow:6,kind:N.lamp,extra:8,seed:e}).box([p+o*1.6,7.05,f+m*1.6],[Math.abs(o)*.7+.28,.09,Math.abs(m)*.7+.28]),P.push({x:p+o*2,z:f+m*2,r:11,colour:r?16763276:11850495,power:.62,seed:e,pole:!0})};for(const p of[-84,-66,-50,-30,-18,18,30,42])for(const f of[-1,1])n(f*(po+.5),p,-f,0);for(const p of[-60,-44,-28,28,44,60])for(const f of[-1,1])n(p,f*(Ho+.4),0,-f,!1);for(const[p,f]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const o=p*(po+.7),m=f*(Ho+.7);s.use({colour:3159098}).box([o,3,m],[.18,6,.18]).box([o-p*1.8,5.9,m],[3.6,.12,.12]).box([o,5.4,m-f*1.2],[.12,.12,2.4]),s.use({colour:1316378}).box([o-p*3,5.9,m],[1.35,.46,.3]).box([o,5.4,m-f*2.1],[.3,.46,1.35]).box([o,2.9,m],[.4,.8,.4]),P.push({x:p*5.5,z:f*4.6,r:13,colour:16767144,power:.62});for(let r=0;r<3;r++)s.use({kind:N.lamp,colour:[2490288,16758058,16723748][r],glow:7,extra:10+r}).box([o-p*3+(r-1)*.42,6,m],[.34,.36,.36]),s.use({kind:N.lamp,colour:[2490288,16758058,16723748][r],glow:7,extra:13+r}).box([o,5.5,m-f*2.1+(r-1)*.42],[.36,.36,.34]);for(let r=0;r<2;r++)s.use({kind:N.lamp,colour:[2490288,16723748][r],glow:7,extra:16+r}).box([o,2.7+r*.36,m],[.44,.3,.44])}s.use({colour:789777});for(const p of[18,-18])for(let f=0;f<3;f++){let o=[p,8.4+f*.5,46];for(const m of[30,14,-14,-30]){const r=[p,8.4+f*.5,m],e=[p,7.8+f*.5,(o[2]+m)/2];s.wire(o,e,.03).wire(e,r,.03),o=r}}for(const p of[-90,-78,-60,-26,24,36])for(const f of[-1,1]){const o=f*(po+1.3),m=h(4.2,5.6);s.use({colour:3877922}).box([o,m*.35,p],[.24,m*.7,.24]).use({colour:2762274}).box([o,.06,p],[1.5,.1,1.5]);for(let r=0;r<9;r++){const e=r*2.4,t=h(.2,1.1),v=h(.75,1.25);s.use({kind:N.leaf,colour:x([5008188,6060606,4020794]),seed:a(),sway:.7}).turned([o+Math.cos(e)*t,m*.6+h(0,1.6),p+Math.sin(e)*t],[[.05,-v],[v*.8,-v*.55],[v,0],[v*.75,v*.55],[.03,v*.95]],7)}}}function I0({m:s,random:a,between:h,pick:x,lights:P,vents:n,lurkers:p}){for(const[o,m,r]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let e=0;e<2;e++){const t=o+(r?0:e*1.15),v=m+(r?e*1.15:0);s.use({colour:e?13225684:11545130}).box([t,.95,v],[1.05,1.9,.8]).use({colour:e?12576511:16773336,glow:3,kind:N.goods,seed:40+e}).quad([t-.45,.7,v+.42],[t+.45,.7,v+.42],[t+.45,1.75,v+.42],[t-.45,1.75,v+.42],[0,0,2.4,1.6]),P.push({x:t,z:v+1.3,r:3.6,colour:14085375,power:.7})}for(let o=0;o<14;o++){const m=(o%2?1:-1)*(po+.9),r=o<7?-36+o*.75:20+o*.75;s.use({colour:x([10104880,3359311,11580600])}).box([m,.55,r],[1.5,.06,.06]).use({colour:1118742});for(const e of[-.55,.55])s.box([m+e,.33,r],[.62,.62,.05])}for(const[o,m]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])n.push({x:o,y:.1,z:m,size:2,rise:8,warm:0,market:!1});const f=(o,m)=>{for(let r=0;r<7;r++){const e=h(.28,.55);s.use({colour:x([1052948,1381916,1845794,2302762]),kind:r%3?N.gloss:N.plain,extra:24,seed:a()}).turned([o+h(-.9,.9),0,m+h(-.5,.5)],[[e*.8,0],[e,e*.4],[e*.8,e],[e*.2,e*1.3],[.08,e*1.6]],7)}for(let r=0;r<3;r++)s.use({colour:x([8018741,7033142]),extra:24,seed:a()}).box([o+h(-1.2,1.2),.2,m+h(-.7,.7)],[h(.5,.9),.4,h(.4,.7)],a()*3)};for(const[o,m]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])f(o,m);for(const[o,m]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){s.use({colour:4860956,extra:24,seed:.1}).turned([o,0,m],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),s.use({kind:N.lamp,colour:16742944,glow:9,extra:9,seed:a()}).turned([o,.8,m],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),P.push({x:o,z:m,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),n.push({x:o,y:1.6,z:m,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let r=0;r<4;r++){const e=r*1.7+a(),t=h(1,1.4);p.push({x:o+Math.cos(e)*t,y:0,z:m+Math.sin(e)*t,turn:Math.PI-e+Math.PI*2,seed:Math.floor(a()*900)})}}for(let o=0;o<26;o++){const m=o%2,r=m?h(19,68):h(-60,-19),e={x:r,y:0,z:-12.35,turn:-Math.PI/2+h(-.7,.7),seed:Math.floor(a()*900)};(r>0||r<ko.x0-1)&&p.push(e)}for(const[o,m]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])n.push({x:o,y:.2,z:m,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:o,y:m,z:r}=fo;for(const[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.use({colour:2829876}).box([o+e*2,m-.9,r+t*2],[.3,1.8,.3]).wire([o+e*2,m-1.8,r+t*2],[o-e*2,m,r+t*2],.05);s.use({colour:1921352,kind:N.gloss,extra:3}).turned([o,m,r],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([o,m+2,r],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),s.use({kind:N.ticker,colour:16753962,glow:5}).turned([o,m+.4,r],[[3.62,0],[3.62,1.6]],48),s.use({kind:N.lamp,colour:16760944,glow:3,extra:0}).turned([o,m+2.5,r],[[1.9,0],[1.9,.08],[1.6,.1]],30),P.push({x:o-3,z:r+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function _0({m:s,random:a,between:h,pick:x,forget:P,lights:n,vents:p,counters:f}){function o(e,t,v,u,i){const c={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[u],y=Math.cos(c),g=Math.sin(c),l=(G,w,S)=>[e+G*y+S*g,w,t-G*g+S*y],A=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][i%7],q=v/2;s.use({colour:5914412,seed:.2}).box(l(0,.5,.55),[v*.94,1,.7],c).use({colour:3352095}).box(l(0,.9,-.95),[v*.94,1.8,.16],c);for(const G of[-q,q])for(const w of[-1,1])s.use({colour:2893346}).box(l(G*.97,1.3,w),[.09,2.6,.09],c);s.use({kind:N.goods,colour:x([14251819,13187374,14201404,9416255,14727562]),seed:i+a()*.9,glow:.7}).quad(l(-q*.92,1.03,.88),l(q*.92,1.03,.88),l(q*.92,1.03,.22),l(-q*.92,1.03,.22),[0,0,v,.66]),s.use({kind:N.cloth,colour:A,seed:a(),sway:.35,extra:1}).quad(l(-q*1.06,2.35,1.5),l(q*1.06,2.35,1.5),l(q*1.06,3.02,0),l(-q*1.06,3.02,0),[0,0,v,1]).quad(l(q*1.06,2.5,-1.25),l(-q*1.06,2.5,-1.25),l(-q*1.06,3.02,0),l(q*1.06,3.02,0),[0,0,v,1]),s.use({kind:N.cloth,colour:A,seed:a(),sway:1,extra:1}).quad(l(-q*1.06,1.98,1.52),l(q*1.06,1.98,1.52),l(q*1.06,2.36,1.5),l(-q*1.06,2.36,1.5),[0,0,v,.3]),s.use({colour:16764810,glow:6,kind:N.lamp,extra:3,seed:a()}).box(l(0,2.2,.75),[v*.7,.07,.09],c);for(const G of[-q,q])s.use({colour:i%3?16730662:16756816,glow:3.6,kind:N.lamp,extra:3,seed:a(),sway:1}).turned(l(G*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[V,,I]=l(0,0,1.3);if(n.push({x:V,z:I,r:5.2,colour:i%3?16751178:16757860,power:1.5,market:!0,seed:a()}),i%2===0){const[G,,w]=l(h(-q*.5,q*.5),0,.4);p.push({x:G,y:1.6,z:w,size:1.5,rise:8,warm:1,market:!0}),s.use({colour:16734748,glow:3.4,kind:N.lamp,extra:4,seed:a()}).box([G,1.06,w],[.7,.06,.4],c)}for(let G=0;G<3;G++)if(a()<.6){const w=l(-q*.7+G*q*.7,.24,1.75);s.use({colour:x([11549230,3108782,13676608])}).turned([w[0],0,w[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const G=l(q+.55,.3,-.5);s.use({colour:x([8018741,4156298])}).box(G,[.7,.6,.5],c+h(-.3,.3)).use({colour:x([13187374,9416255,14251819]),kind:N.goods,seed:a()}).box([G[0],.62,G[2]],[.58,.08,.4],c)}for(const G of[-.3,.3]){const[w,,S]=l(G*v,0,2.2);f.push([w,S,c+Math.PI/2+Math.PI])}}const m=e=>e();let r=0;for(let e=-20;e>-37;e-=5)e<-28&&o(15.2,e,3.9,"left",r),o(-15.2,e,3.9,"right",r++);for(let e=17;e<42;e+=5)r++,e%3===1&&o(13.6,e,3.9,"left",r),o(-15.2,e,3.9,"right",r++);for(let e=22;e<62;e+=5.2)r++,r%3===0&&o(e,-9.9,4.1,"near",r),o(e+1.4,11.6,4.1,"far",r++);for(let e=-22;e>-62;e-=5.2)r++,r%3===0&&(e>ko.x0-2.5?P:m)(()=>o(e,-9.9,4.1,"near",r)),o(e-1,11.6,4.1,"far",r++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){s.use({colour:us});const t=+(e>ko.x0&&e<ko.x1);for(let v=t;v<8;v++){const u=y=>6.6-1.5*Math.sin(y*Math.PI),i=v/8,c=(v+1)/8;s.wire([e,u(i),-12.5+25*i],[e,u(c),-12.5+25*c],.02)}for(let v=1;v<12;v++){const u=v/12,i=-12.5+25*u;(v<=t?P:m)(()=>s.use({colour:(v+Math.round(e))%3?16732456:16759648,glow:3.4,kind:N.lamp,extra:3,seed:a(),sway:1}).turned([e,6-1.5*Math.sin(u*Math.PI),i],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}n.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}}const D0=7628634,wo=9865329,rt=9070132,Bs=16760424,js=16751164,Bt=16732030,Ks=27;function $0({m:s,lights:a,vents:h,blocks:x}){const{x0:P,x1:n,z0:p,z1:f,door:o}=ko,m=8,r=f-5.5,e=(d=D0,k=.4)=>s.use({colour:d,seed:k}),t=(d,k,U=1.5,C=Bs)=>s.use({kind:N.lamp,colour:C,glow:U}).box(d,k);x.push({x0:P,x1:n,z0:p,z1:r,h:14.5},{x0:P,x1:n,z0:r,z1:f,h:15.5},{x0:o-4.7,x1:o+4.7,z0:r,z1:f,h:18.5},{x0:P+2,x1:n-2,z0:p,z1:p+5,h:19.5});const v=(d,k,U,C,O,W,se=js)=>{s.use({colour:1511951,seed:.1}).box([d,(k+U)/2,O],[C+.08,U-k,.1]);for(let Z=k+W/2,ee=0;Z<U;Z+=W,ee++){const j=F(Math.round(d*100),ee);s.use({kind:N.lamp,colour:se,glow:j<.14?.05:.22+.42*j*(1.25-.5*(Z-k)/(U-k))}).box([d,Z,O+.05],[C,W-.13,.06])}},u=[[m,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[d,k,U]of u){const C=5.5+U,O=f+U-C/2;e().box([o,k/2,O],[d*2,k,C]),e(wo,.7).box([o,k+.2,O+.1],[d*2+.5,.4,C+.3]).box([o,k-1,O+.08],[d*2+.16,.22,C+.1]),s.use({colour:4867648,kind:N.roof,seed:.3}).quad([o-d+.4,k+.42,f+U-.3],[o+d-.4,k+.42,f+U-.3],[o+d-.4,k+.42,r+.4],[o-d+.4,k+.42,r+.4],[0,0,d*2,5]),t([o,k+.06,f+U+.3],[d*2+.5,.09,.08])}for(const d of[-1,1]){for(let k=0;k<4;k++){const U=o+d*(4.95+k*1);e(wo,.6).box([U,10.6,f+.28],[.26,10.4,.56]).box([U,15.95,f+.28],[.34,.5,.66]),k!==3&&v(U+d*.5,7.2,14.4,.5,f+.03,1.2)}for(const k of[2.75,4.45])e(wo,.6).box([o+d*k,12.6,f+.75],[.3,13,.6]).box([o+d*k,19.3,f+.75],[.4,.6,.7]);v(o+d*3.6,7.4,16.8,.9,f+.48,1.34),a.push({x:o+d*6.2,z:f+1.6,r:7,colour:16754002,power:.8,high:!0}),s.use({colour:rt,kind:N.gloss}).box([o+d*7.1,2,f+.1],[1.5,2.5,.2]),s.use({kind:N.lamp,colour:Bt,glow:.5}).box([o+d*7.1,2,f+.2],[1.2,2.2,.06])}for(let d=-2;d<=2;d++)v(o+d*.74,7.6,18.2-Math.abs(d)*1.1,.58,f+.93,.9+Math.abs(d)*.22,d?Math.abs(d)>1?12868138:js:Bt),e(wo,.6).box([o+d*.74+.37,12.6-Math.abs(d)*.4,f+1],[.1,10.6,.2]);for(let d=-4;d<=4;d++){const k=d*.3,U=2.3-Math.abs(d)*.16,C=(O,W)=>[o+Math.sin(k)*O+Math.cos(k)*W,21.4+Math.cos(k)*O,f+.7];s.use({kind:N.lamp,colour:Bs,glow:2.8}).quad(C(.5,-.07),C(.5,.07),C(U,.11),C(U,-.11)).quad(C(.5,.07),C(.5,-.07),C(U,-.11),C(U,.11))}a.push({x:o,z:f+2.4,r:8,colour:16747104,power:.6,high:!0});const i=6.4,c=f+3.2,y=4.2,g=5.7,l=d=>d/3,A=(re.tall+5*re.wide)/re.h,q=re.wide/re.h;s.use({colour:3807774,seed:.2}).box([o,(y+g)/2,f+1.6],[i*2,g-y,3.2]).use({colour:rt,kind:N.gloss}).box([o,g+.06,f+1.62],[i*2+.3,.14,3.4]).box([o,y-.04,f+1.62],[i*2+.3,.1,3.4]),s.use({kind:N.sign,glow:.8,seed:.5}).quad([o-5.9,y+.28,c+.03],[o+5.9,y+.28,c+.03],[o+5.9,g-.24,c+.03],[o-5.9,g-.24,c+.03],[l(2),A+q*.54,1,A+q*.06]);for(let d=0;d<=32;d++)for(const k of[y+.1,g-.06])s.use({kind:N.lamp,colour:16768922,glow:5,extra:5,seed:d/4%1}).box([o-i+d*i/16,k,c+.1],[.16,.16,.14]);for(const d of[-1,1])for(let k=0;k<8;k++)s.use({kind:N.lamp,colour:16768922,glow:5,extra:5,seed:k/4%1}).box([o+d*(i+.06),g-.06,c-k*.42],[.14,.16,.16]);s.use({kind:N.sign,glow:2.5,seed:.5}).quad([o-5.6,g+.25,c-.35],[o+5.6,g+.25,c-.35],[o+5.6,g+2.7,c-1.35],[o-5.6,g+2.7,c-1.35],[l(1),A+q,l(2),A]),s.use({colour:eo});for(const d of[-4.5,-1.5,1.5,4.5])s.wire([o+d,g+.1,c-1.7],[o+d,g+2.2,c-1.25],.05);for(let d=-3;d<=3;d++)s.use({kind:N.lamp,colour:16761468,glow:1.7}).box([o+d*1.5,1.5,f+.04],[1.24,2.9,.1]),s.use({colour:rt,kind:N.gloss}).box([o+d*1.5+.75,1.6,f+.12],[.18,3.2,.24]);for(const d of[-1,1])s.use({colour:wo,seed:.5}).turned([o+d*5.6,0,c-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),a.push({x:o+d*3.4,z:c-.6,r:6.5,colour:16761468,power:1});a.push({x:o,z:-7.6,r:8,colour:16758904,power:.9}),s.use({colour:5376018,seed:.35}).box([o,.05,(f+Go.kerb)/2],[Go.half*2,.08,Go.kerb-f]).box([o-3.35,.045,Go.kerb-.7],[3.4,.08,1.4]);const V=d=>d.forEach(([k,U],C)=>{s.use({colour:14263361,kind:N.gloss,extra:Ks}).turned([k,0,U],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const O=d[C+1];if(!O)return;const W=[(k+O[0])/2,.62,(U+O[1])/2];s.use({colour:11735594,extra:Ks}).wire([k,.9,U],W,.035).wire(W,[O[0],.9,O[1]],.035)});V([[o+2,-12.3],[o+2,-10.8],[o+2,-9.3],[o+2,-7.6]]),V([[o-2,-12.3],[o-2,-10.8],[o-2,-9.1],[o-3.6,-9.1],[o-5.2,-9.1]]);const I=10,G=p+5,w=13.2,S=2.6,z=(d,k=0)=>{const U=(d/I-.5)*2;return[o+U*(m-.2),w+S*Math.cos(U*Math.PI/2)+k]};e(8746851).box([o,w/2,(G+r)/2],[m*2,w,r-G]);for(let d=0;d<I;d++){const[k,U]=z(d),[C,O]=z(d+1);s.use({colour:d%2?4157282:3629911,seed:.3+d*.05}).quad([k,U,r],[C,O,r],[C,O,G],[k,U,G]);for(let W=G+.2;W<r;W+=2.4){const[se,Z]=z(d,.07),[ee,j]=z(d+1,.07);s.use({colour:rt,kind:N.gloss}).quad([se,Z,W+.2],[ee,j,W+.2],[ee,j,W],[se,Z,W])}}e(7300442).box([o,9.75,p+2.5],[m*2-4,19.5,5]).use({colour:4934997,kind:N.roof,seed:.6}).quad([o-5.8,19.53,p+4.8],[o+5.8,19.53,p+4.8],[o+5.8,19.53,p+.2],[o-5.8,19.53,p+.2],[0,0,12,5]),e(wo,.7).box([o,19.7,p+4.95],[m*2-3.8,.5,.3]);for(const d of[-3.6,0,3.6])s.use({colour:9211536,seed:.5}).box([o+d,20.1,p+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([o+d,20.66,p+2.4],[[.6,0],[.58,.03],[.01,.03]],12);h.push({x:o+3.6,y:20.8,z:p+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:d,y:k,z:U}=oa;s.use({colour:2303276,kind:N.gloss,extra:3}).turned([d,k-.9,U],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),s.use({kind:N.lamp,colour:Bt,glow:4}).turned([d,k-.34,U],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([d,k+.52,U],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const d of[-1,1])for(const k of[-14.6,-16.8])s.use({colour:eo}).turned([o+d*7,15.9,k],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function W0(s){const a=L0(s);H0(a),O0(a),_0(a),I0(a),$0(a);const{m:h,lurkers:x,lights:P,vents:n,blocks:p,counters:f,guests:o}=a;return{...h.build(),lurkers:x,lights:P,vents:n,blocks:p,counters:f,guests:o}}const B0=()=>ns().use({kind:N.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build();function j0(s){let a,h,x,P=-1,n=!1;const p=e=>(e.source.autoGenerateMipmaps=!0,e.source.style.mipmapFilter="linear",e.source.update(),e),f=document.createElement("canvas");f.width=480,f.height=608;const o=f.getContext("2d"),m=()=>{document.hidden&&(a==null||a.rest())};document.addEventListener("visibilitychange",m);const r=Xt(async()=>{const e=await sa("projections/cirque-nocturne.webp");n||(x=p(e),h||s(x))},e=>console.warn("The trapeze is empty tonight",e));return{update(e,t){if(e&&!x&&r.want(),!e||!t){a==null||a.rest();return}a??(a=ta(aa("projections/cirque-nocturne.mp4"))),document.hidden||a.run();const v=a.picture,u=v?Math.floor(v.currentTime*24):P;!v||u===P||(P=u,o.drawImage(v,0,0),!(!h&&!o.getImageData(180,200,120,120).data.some((i,c)=>c%4===0&&i>60))&&(h?h.source.update():s(h=p(vo.from(f,!0)))))},rest(){a==null||a.rest()},dispose(){n=!0,document.removeEventListener("visibilitychange",m),a==null||a.dispose(),h==null||h.destroy(!0)}}}const jt=ra.length+12;function K0(){let s,a=0;return{draw({clock:h,still:x,event:P,rain:n,burn:p,dt:f},{walkers:o,patches:m,cars:r,flashes:e,headlamps:t}){if(e.clear(),P===void 0?s=void 0:(s===void 0||x)&&(s=h-P),s===void 0||h-s>Pa)return a=0,{level:0,light:a,people:0};const v=h-s,u=(l,A)=>m.add(l,0,A,0,.46,.5,.62,0);let i=0,c=0,y=0;const g=x?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:Ca(h,s);for(const l of g){r.add(l.x,0,l.z,l.turn,7,l.brake,0,p),m.add(l.x,0,l.z,l.turn,3.6,1.3,.8,0),t(l.x,l.z,l.turn,6.6,l.brake);for(const A of Ta(l))i++,A.posing?y=1:y=Math.max(y,.5),o.add(A.x,A.z,A.turn,A.gone*4.4,A.seed,A.walking?.85:0,-A.wears,1.02),u(A.x,A.z)}return ra.forEach((l,A)=>{const q=Aa(A,v);if(!q)return;const V=n>.15&&!l.camera&&F(l.seed,21)<.5,I=l.camera&&!q.walking;i++;const G=q.walking||x?0:.06*Math.sin(h*1.7+l.seed);o.add(q.x,q.z,q.turn+G,q.walking?q.gone*4.4:Math.PI,l.seed,q.walking?1.3:0,V?1:I?-5:0,.92+.16*F(l.seed,31)),u(q.x,q.z);const w=I&&!x?Ea(A,h,y):0;w>.01&&(e.add(q.x+.4*Math.cos(q.turn),1.72,q.z-.4*Math.sin(q.turn),w,0,0,0,0),c+=w)}),a+=(Math.min(1,c*.3)-a)*Math.min(1,f*9),{level:x?1:Va(v),light:a,people:i}},rest(){s=void 0}}}const Kt={x:ko.door,z:Go.kerb-2.4,r:8},Y0=16,J0=36,Ys={icecream:5,police:4.6,bike:2.2,wagon:6},Q0={robber:0,police:1,robot:2,scoop:3},Js=s=>1+Math.floor(F(s,3)*3);function X0({surfaces:s,mesh:a,solid:h,thin:x,scene:P,ground:n,round:p}){const f=s(ia),o=(w,S,z=f)=>{const d=He(S);return{list:d,mesh:a(ss(w,d),z,h)}},m=d0(),r=Ds.slice(0,4).map((w,S)=>o(m[S],[1,8,2,1][S])),e=o(f0(),1),t=o(h0(),1),v=o(p0(),1),u=o(m0(),2,s(v0)),i=[...r,e,t,v,u],c=(w,S,z)=>({list:w,mesh:a(bo(w),Ve.from({gl:{vertex:S,fragment:z},resources:{scene:P}}),x)}),y=c(He(260),b0,w0),g=c(He(70),g0,x0),l=w=>{const S=new Zt(p);return S.anchor.set(.5),S.blendMode="add",S.tint=lt(w),S.visible=!1,n.addChild(S),S},A=Array.from({length:12},()=>[l(16718370),l(2775807)]),q=Array.from({length:24},()=>l(16777215)),V=[...A.flat(),...q],I=(w,S,z,d,k)=>{w&&(w.visible=k>.01,w.position.set(S,z),w.width=w.height=d,w.alpha=Math.min(1,k))},G=()=>{for(const w of V)w.visible=!1};return{solids:i.map(w=>w.mesh),air:[y.mesh,g.mesh],reflection:g.mesh,draw(w,S,z,{walkers:d,patches:k,headlamps:U},C=-1,O=!1){for(const{list:T}of[...i,y,g])T.clear();G();const W=()=>{for(const{list:T,mesh:H}of[...i,y,g])T.send(H)},se=w===void 0?Ia(C):w>Te.t?Math.min(1,(w-Te.t)/4):0;if(se>0)for(let T=0;T<14;T++){const H=(S*.19+T/14)%1;y.list.add(Te.x+(F(T,91)-.5)*3+H*2,.2+H*5,Te.z+(F(T,92)-.5)*3,.6+H*1.7,0,.17*se*Math.sin(Math.PI*H),T+99,0)}if(w===void 0)return W(),0;Hs(w).forEach(({kind:T,x:H,z:D,turn:B,brake:ae,beacon:Me,seed:ce},oo)=>{r[Ds.indexOf(T)].list.add(H,0,D,B,ce,ae,3,Math.max(.4,z)),k.add(H,0,D,B,Ys[T]/2+.35,T==="bike"?.5:1.3,.8,0),U(H,D,B,Ys[T],ae,.2);const ze=.5+.5*Math.sin((S*1.5+ce*.37)*Math.PI*2),to=(Me&&T!=="icecream"?.36:0)*(.25+.75*z),[ge,_o]=A[oo]??[];if(I(ge,H-1.5,D,21,to*(1-ze)),I(_o,H+1.5,D,21,to*ze),w>he.street+3&&w<he.crash+2.5&&Me&&ae>.5&&T!=="wagon")for(let Ye=0;Ye<5;Ye++){const Oe=(S*.9+Ye*.2+ce*.13)%1;y.list.add(H-Math.cos(B)*(1.6+Oe),.4+Oe*1.5,D+Math.sin(B)*(1.6+Oe),.5+1.7*Oe,0,.26*(1-Oe)*Math.min(1,he.crash+2.5-w),ce+Ye,0)}});const ee=Ua(w);ee&&e.list.add(ee.x,ee.y,ee.z,ee.turn,1,0,6,ee.tip);const j=La(w);j&&(t.list.add(j.x,j.y-.38,j.z,j.turn,1,0,7,j.size),I(q[22],j.x,j.z,5,.1),k.add(j.x,0,j.z,0,.6*j.size,.6*j.size,.6,0));const pe=_a(w);pe&&(v.list.add(pe.x,pe.y,pe.z,pe.turn,2,0,3,1),I(q[23],pe.x,pe.z,26,.4*z));let Mo=0;for(const{who:T,x:H,y:D,z:B,turn:ae,pose:Me,step:ce,pace:oo,size:ze,seed:to}of Na(w)){const ge=Math.round(D*10)*2+ze;Mo++,T==="robot"?u.list.add(H,B,ae,ce,to,oo,-8-Me*.1,ge):d.add(H,B,ae,ce,to,oo,T==="lady"?2:-(T==="police"?6:7)-Me*.1,ge),k.add(H,0,B,0,T==="robot"?1:.5,T==="robot"?1:.5,D>3?.2:.65,0)}let Pe=0;for(const{head:T,tail:H,side:D,heavy:B}of Ra(w)){if(D==="scoop"){y.list.add(...T,.3,0,1,Js(T[2]-T[0]>0?1:2),1);continue}g.list.add(...T,B?.69:.34,...H,Q0[D]+(B?4:0));const ae=Pe<14?q[Pe++]:void 0;ae&&(ae.tint=lt(Os[D]),I(ae,T[0],T[2],B?13:7,B?.6:.32))}Fa(Is,w).forEach(({at:T,side:H,age:D})=>{H==="scoop"&&y.list.add(T[0],Math.max(.12,T[1]-D*D*5),T[2],.3+.12*Math.min(1,D*5),0,Math.min(1,(Ga-D)/2),Js(T[0]*7),1)});for(const T of Ha(Is,w,O)){const H=Oa[T.side];if(T.tail)g.list.add(...T.at,T.radius*1.4*Math.sqrt(T.power),...T.tail,H+8);else if(y.list.add(...T.at,T.radius,1,T.power,H,4),Pe<22){const D=q[Pe++];D.tint=lt(Os[T.side]),I(D,T.at[0],T.at[2],T.radius*9,T.power*.72)}}const Ke=w-he.crash;if(!O&&Ke>=0&&Ke<1.3){for(let T=0;T<18;T++){const H=(F(T,113)-.5)*2.1+co.turn,D=2+F(T,114)*6,B=ae=>[co.x-Math.cos(H)*ae*D,Math.max(.07,.2+ae*(2+F(T,115)*3)-4.9*ae*ae),co.z+Math.sin(H)*ae*D];g.list.add(...B(Ke),.09,...B(Math.max(0,Ke-.07)),10)}y.list.add(co.x,.08,co.z,1.8+Ke*5,0,.45*(1-Ke/1.3),41,3)}const Le=w-Te.t;if(!O&&Le>=0&&Le<2.6)for(let T=0;T<22;T++){const H=T*2.4,D=Le/2.6,B=(1-Math.exp(-Le*3))*(1.5+F(T,116)*3);y.list.add(Te.x+Math.cos(H)*B,Te.y+Le*.8+F(T,117),Te.z+Math.sin(H)*B,.44+B*.45,0,(1-D)*.36,T+113,5)}if(Le>0&&w<he.leaves+4)for(let T=0;T<44;T++){const H=F(T,51)*6.28,D=1.2+5.4*F(T,52),B=5+6*F(T,53),ae=(B+Math.sqrt(B*B+2*9.8*Te.y))/9.8,Me=Math.min(Le,ae);y.list.add(Te.x+Math.cos(H)*D*Me,Math.max(.1,Te.y+B*Me-4.9*Me*Me),Te.z+Math.sin(H)*D*Me,.15+.22*F(T,54)*(Le>ae?1.2:1),0,Math.min(1,(he.leaves+4-w)/3),1,1)}return W(),Mo},searched:w=>{const S=Hs(w).find(({kind:z})=>z==="icecream");return S&&w<he.over+8?{x:S.x+1.2*Math.sin(w*.7),z:S.z+1.2*Math.sin(w*.9+1)}:{x:co.x-3+2*Math.sin(w*.5),z:co.z+5}},rest:G}}const uo=192,Z0=15;function er(){const s=document.createElement("canvas");s.width=uo*2,s.height=uo*2+167;const a=s.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,s.width,s.height);const h=vo.from(s,!0);h.source.autoGenerateMipmaps=!0,h.source.style.mipmapFilter="linear";const x=st.map(()=>{}),P=st.map(()=>-1),n=st.map(()=>!1);let p=!1;const f=()=>{for(const m of x)m==null||m.rest()},o=()=>{document.hidden&&f()};return document.addEventListener("visibilitychange",o),{texture:h,ready:n,play(m){p=!0;let r=!1;st.forEach((e,t)=>{var y;if(!m.some(g=>g.clip===t&&g.level>0)){(y=x[t])==null||y.rest();return}const u=x[t]??(x[t]=ta(aa("signs/"+e+".mp4")));document.hidden||u.run(),u.broken&&(n[t]=!1,P[t]=-1);const i=u.picture,c=i?Math.floor(i.currentTime*Z0):-1;!i||c===P[t]||(P[t]=c,e==="cirque"?(a.save(),a.translate(0,uo*2),Da(a,i,i.videoWidth,i.videoHeight,s.width,167),a.restore()):a.drawImage(i,t%2*uo,Math.floor(t/2)*uo,uo,uo),n[t]=r=!0)}),r&&h.source.update()},rest(){p&&(p=!1,f())},dispose(){document.removeEventListener("visibilitychange",o);for(const m of x)m==null||m.dispose();h.destroy(!0)}}}const or=`${ke}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,tr=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,sr=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,da=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,ar=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${da}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,rr=`#version 300 es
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
${da}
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
}`,ir=`${ke}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,nr=`${ke}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,lr=`${ke}${mo}${na}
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
  float avenue = step(a.x, ${po}.), side = step(a.y, ${Ho}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${po}. - a.x : ${Ho}. - a.y) : min(a.x - ${po}., a.y - ${Ho}.);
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
}`,cr=`${ke}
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
}`,ur=`${ke}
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
}`,dr=`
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
`,fr=`${ke}${mo}${na}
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
${dr}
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
    vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${re.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${re.h}.);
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
}`,hr=`${ke}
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
}`,pr=`${ke}${mo}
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
}`,vr=`${ke}${mo}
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
}`,mr=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,xr=`${ke}${mo}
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
}`,gr=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,wr=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],br=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],yr=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],Se=(s,a=1)=>"rgb("+[16,8,0].map(h=>Math.min(255,Math.round((s>>h&255)*a))).join()+")",dt='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function kr(s,a,h,x,P){const n='"Times New Roman",Times,"Liberation Serif",serif',p=re.wide,f=(o,m,r,e)=>{s.font=`700 ${r}px ${n}`,[...o].forEach((t,v)=>s.fillText(t,h+P/2+(v-(o.length-1)/2)*e/(o.length-1),x+m))};if(s.save(),s.beginPath(),s.rect(h,x,P,p),s.clip(),a){s.fillStyle="#000",s.fillRect(h,x,P,p),s.fillStyle="#ffe9cc",s.shadowColor="#ff5a28",s.shadowBlur=24;for(let o=0;o<2;o++)f("CIRQUE",38,58,290),f("NOCTURNE",126,112,650)}else{const o=s.createLinearGradient(0,x,0,x+p);o.addColorStop(0,"#e8cf9c"),o.addColorStop(.5,"#fff0cf"),o.addColorStop(1,"#dcbf88"),s.fillStyle=o,s.fillRect(h,x,P,p),s.fillStyle="#3a0d12",f("TONIGHT AT NINE",58,62,640),s.fillStyle="#a01226",s.font=`900 50px ${dt}`,s.fillText("今宵　夜のサーカス",h+P/2,x+138,P*.84)}s.restore()}function Mr(){var m;const s=re.w,a=re.h,h=s/Io,x=re.tall,P=document.createElement("canvas");P.width=s,P.height=a;const n=P.getContext("2d");n.textAlign="center",n.textBaseline="middle",n.fillStyle="#08080c",n.fillRect(0,0,s,a);const p=(r,e,t=!1)=>{n.save(),n.lineJoin="round",n.shadowColor=Se(r),n.shadowBlur=26,n.strokeStyle=n.fillStyle=Se(r),n.lineWidth=7,e(),t&&n.fill(),n.stroke(),n.shadowBlur=0,n.strokeStyle="rgba(255,255,255,.72)",n.lineWidth=2,n.stroke(),n.restore()},f=(r,e,t,v,u,i)=>{n.save(),n.font=`900 ${v}px ${dt}`,n.fillStyle=u,i&&(n.shadowColor=i,n.shadowBlur=30,n.fillText(r,e,t)),n.fillText(r,e,t),n.restore()};for(let r=0;r<Io;r++){const e=rs[r%12],t=r*h,v=[...wr[r]],u=r%3===0,i=Math.min(x*.84/v.length,h*.98),c=Math.min(i*.9,h*.72),y=x/2-i*(v.length-1)/2;if(n.save(),n.beginPath(),n.rect(t,0,h,x),n.clip(),u){const g=n.createLinearGradient(0,0,0,x);g.addColorStop(0,Se(e,.7)),g.addColorStop(.5,Se(e,.8)),g.addColorStop(1,Se(e,.55)),n.fillStyle=g,n.fillRect(t+8,8,h-16,x-16),n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=6,n.strokeRect(t+16,16,h-32,x-32)}else n.fillStyle=Se(e,.07),n.fillRect(t,0,h,x),p(e,()=>{n.beginPath(),n.roundRect(t+16,16,h-32,x-32,26)}),r%3===2&&p(rs[(r+5)%12],()=>{n.beginPath(),n.roundRect(t+30,30,h-60,x-60,18)});v.forEach((g,l)=>f(g,t+h/2,y+l*i+c*.04,c,u?"#fffaf0":Se(e,1.35),u?void 0:Se(e))),n.restore()}for(let r=0;r<R0;r++){if(r>15){kr(n,r===16,r%3*s/3,x+Math.floor(r/3)*re.wide,s/3);continue}const e=((m=as[r])==null?void 0:m.light)||6974064,t=s/3,v=re.wide,u=r%3*t,i=x+Math.floor(r/3)*v,c=yr[r],y=br[r];n.save(),n.beginPath(),n.rect(u,i,t,v),n.clip();let g=Se(e,1.35),l=Se(e);if(c==="box"){const A=n.createLinearGradient(u,i,u+t,i);A.addColorStop(0,"#8d958a"),A.addColorStop(.5,"#aab0a2"),A.addColorStop(1,"#7d877a"),n.fillStyle=A,n.fillRect(u+5,i+5,t-10,v-10),n.fillStyle=Se(e,.7),n.fillRect(u+5,i+v-40,t-10,26),g=["#7a1414","#0c6a3c","#123a7a"][r%3],l=void 0}else if(c==="paint"||c==="dead")n.fillStyle=c==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][r%3],n.fillRect(u+5,i+5,t-10,v-10),n.strokeStyle=c==="dead"?"#5a574f":"#b98a3a",n.lineWidth=6,n.strokeRect(u+16,i+16,t-32,v-32),g=c==="dead"?"#8a867a":"#ffd98a",l=void 0;else if(n.fillStyle=Se(e,.06),n.fillRect(u,i,t,v),p(e,()=>{n.beginPath(),n.roundRect(u+18,i+18,t-36,v-36,c==="tube"?60:8)}),c==="bulbs")for(let A=0;A<34;A++){n.fillStyle=A%2?"#fff3b0":Se(e,1.3);for(const q of[32,v-32])n.beginPath(),n.arc(u+34+A*(t-68)/33,i+q,6,0,7),n.fill()}n.save(),n.translate(u+t/2,i+v*(c==="box"?.44:.52)),n.scale(Math.min(1,t*.86/(y.length*v*.5)),1),f(y,0,0,v*.56,g,l),n.restore(),n.globalCompositeOperation="multiply";for(let A=0;A<(c==="dead"?26:9);A++){const q=(A*7919+r*104729)%1e3/1e3,V=(A*3571+r*7307)%1e3/1e3,I=n.createLinearGradient(0,i,0,i+v*(.3+V*.7));I.addColorStop(0,`rgba(70,45,30,${.35+.4*V})`),I.addColorStop(1,"rgba(120,90,70,0)"),n.fillStyle=I,n.fillRect(u+q*t,i,5+V*20,v)}n.restore()}n.save(),n.font=`900 84px ${dt}`,n.textAlign="left",n.fillStyle="#fff";{const r="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";n.translate(0,re.ticker+50),n.scale(s/n.measureText(r).width,1),n.fillText(r,0,0)}n.restore();const o=vo.from(P);return o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update(),o}function zr(){const s=document.createElement("canvas");s.width=1024,s.height=1536;const a=s.getContext("2d");a.textAlign="center",a.textBaseline="middle",a.lineJoin="round";const h=(n,p,f,o,m,r=6,e=!1,t=dt)=>{a.save(),a.font=`${e?800:700} ${o}px ${t}`;const v=Math.min(1,m/a.measureText(n).width);a.translate(p,f),a.scale(v,1),a.shadowColor="#fff",a.shadowBlur=22,a.strokeStyle=a.fillStyle="rgba(255,255,255,.95)",a.lineWidth=r,e?a.fillText(n,0,0):(a.globalAlpha=.16,a.fillText(n,0,0),a.globalAlpha=1,a.strokeText(n,0,0)),a.restore()},x='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';h("I T O",512,118,200,880,9,!1,x),h("夜は、あなたのもの",512,250,62,900,2,!0),h("N A R U",512,418,190,900,9,!1,x),h("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((n,p)=>{const f=p*256+128,o=[...n],m=690/o.length;a.save(),a.shadowColor="#fff",a.shadowBlur=14,a.strokeStyle="rgba(255,255,255,.8)",a.lineWidth=4,a.strokeRect(f-104,816,208,704),a.lineWidth=1.5,a.strokeRect(f-92,828,184,680),a.restore(),o.forEach((r,e)=>h(r,f,824+m*(e+.5),Math.min(m*.92,158),170,5))});const P=vo.from(s);return P.source.autoGenerateMipmaps=!0,P.source.style.mipmapFilter="linear",P.source.maxAnisotropy=8,P.source.update(),P}const is=512,qr=`${ke}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,Sr=`${ke}${mo}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,Qs=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,Pr=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,Cr=`${ke}${mo}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${Oo.size}. / ${is}.), middle = vec2(${Oo.x}., ${Oo.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function Tr(s,a,h,x,P){const n=()=>yo.create({width:16,height:16,scaleMode:"linear",format:P}),p=n(),f=n(),o=yo.create({width:is,height:is,scaleMode:"nearest"}),m=new es({uPart:os()}),r=(i,c,y)=>{const g=new Ge;return g.addChild(new ts({geometry:a,shader:Ve.from({gl:{vertex:i,fragment:c},resources:y})})),g},e=r(qr,Sr,h),t=r(Qs,Pr,{uReflect:x,part:m}),v=r(Qs,Cr,h);let u="";return{resources:{...h,uAir:p.source,uShade:o.source},wet:f.source,resize(i,c){p.resize(Math.round(i/8),Math.round(c/8)*4),f.resize(Math.round(i/4),Math.round(c/4)),m.uniforms.uPart.set([1/f.width,1/f.height])},hang(){s.render({container:e,target:p})},draw(){s.render({container:t,target:f})},sun(i){const c=Array.from(i).join();c!==u&&(u=c,h.scene.update(),s.render({container:v,target:o}))},refresh(){u=""},dispose(){for(const i of[e,t,v])i.destroy({children:!0});for(const i of[p,f,o])i.destroy(!0)}}}const Ro=[-27,74,49],Xs=[1.5,0,-5],Zs=41,Yt=420,ea=11,Jt=2600,it=64,Fo=66;function Ar(s,a,h,x,P,n){const p=i0(27),f=y0(W0(p),Ro),o=!!s.gl.getExtension("EXT_color_buffer_float"),m=$a(p,Yt,f.counters),r=Wa(p),e=Mr(),t=k0();a.source.autoGenerateMipmaps=!0,a.source.style.mipmapFilter="linear",a.source.maxAnisotropy=8,a.source.update();for(const{source:M}of[h])M.autoGenerateMipmaps=!0,M.style.mipmapFilter="linear",M.update();const v=M=>yo.create({width:M,height:M,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),u={low:v(512),high:v(256),heights:v(512)},i=M=>{const R=new Ge,Q=new Ge,$=M/Oo.size;return Q.scale.set($),Q.position.set(78*$,122*$),R.addChild(Q),{outer:R,inner:Q}},c=i(512),y=i(256),g=(M,R,Q=16777215)=>{const $=new Zt(R);return $.anchor.set(.5),$.blendMode="add",$.tint=lt(Q),M.addChild($),$},l=f.lights.map(M=>{const R=g(M.high?y.inner:c.inner,t.round,M.colour);return R.position.set(M.x,M.z),R.width=R.height=M.r*2,{s:R,light:M}}),A=N0(Ro),q=A.spills.map(M=>{const R=g(M.high?y.inner:c.inner,t.round,M.colour);return R.position.set(M.x,M.z),R.width=R.height=M.r*2,{s:R,spill:M}}),V=g(c.inner,t.round,15134463),I=g(c.inner,t.round,14543103),G=[16718370,2775807].map(M=>g(c.inner,t.round,M));I.position.set(Kt.x,Kt.z),I.width=I.height=Kt.r*2;const w=Array.from({length:it},()=>{const M=g(c.inner,t.beam,16773334);return M.anchor.set(0,.5),M}),S=Array.from({length:it},()=>g(c.inner,t.round,16719888)),z=Array.from({length:6},()=>[g(y.inner,t.round,16769716),g(c.inner,t.round,16769716)]),d=i(512);function k(){s.render({container:d.outer,target:u.heights,clearColor:[0,0,0,1]}),u.heights.source.updateMipmaps()}{const{inner:M}=d;for(const{x0:R,x1:Q,z0:$,z1:ro,h:io}of f.blocks){const qe=new Zt(vo.WHITE);qe.position.set(R,$),qe.width=Q-R,qe.height=ro-$;const de=Math.round(io/Oo.tall*255);qe.tint=de<<16|de<<8|de,M.addChild(qe)}k()}const U=new es({uCamera:Ba(),uEye:Be(Ro),uFocus:X(),uSun:Be(),uSunColour:Be(),uSkyColour:Be(),uHaze:Dt(),uSignals:Dt(),uSize:os(),uAhead:Be(),uTime:X(),uNight:X(1),uWet:X(),uSnow:X(),uRain:X(),uWind:X(),uBlown:X(),uFlash:X(),uOpen:X(1),uNeon:X(1),uOffice:X(),uHomes:X(),uMirror:X(1),uPuddles:X(1),uFilms:X(1),uFairy:X(),uGrit:X(.75),uHolo:X(1),uNocturne:X(1),uGala:X(),uSpotFrom:Be([0,30,0]),uSpotTo:Be(),uSpot:X(),uFilm:Be(),uFilmClip:Be()}),C=U.uniforms,O=yo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),W=yo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),se=new ja({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),Z=Tr(s,se,{uLow:u.low.source,uHigh:u.high.source,uHeights:u.heights.source,scene:U},O.source,o?"rgba16float":"rgba8unorm"),ee=Z.resources,j=new _s({colorTextures:[O.source],depth:!0}),pe=new _s({colorTextures:[W.source],depth:!0}),Mo=[],{solid:Pe,flipped:Ke,twoSided:Le,thin:T}=M0(),H=(M,R,Q)=>{const $=new ts({geometry:M,shader:R,state:Q});return $.boundsArea={x:0,y:0,width:1,height:1},Mo.push(M,R),$},D=er(),B=M=>Ve.from({gl:{vertex:M,fragment:fr},resources:{...ee,uSigns:e.source,uPosters:a.source,uReel:D.texture.source}}),ae=B(ia),Me=H($t(f),B($s),Pe),ce=He(Yt+f.guests.length+f.lurkers.length+jt+Ka.length+Y0),oo=H(ss(z0(),ce),B(E0),Pe),ze=[...q0(),S0(),P0()].map(M=>{const R=He(it);return{list:R,mesh:H(ss(M,R),ae,Pe)}}),to=H($t(B0()),Ve.from({gl:{vertex:$s,fragment:lr},resources:{...ee,uReflect:O.source,uSmear:Z.wet}}),Pe),ge=He(Yt+f.lurkers.length+it+jt+J0),_o=H(bo(ge),Ve.from({gl:{vertex:or,fragment:tr},resources:{scene:U}}),T),Ye=He(f.vents.length*ea),Oe=H(bo(Ye),Ve.from({gl:{vertex:hr,fragment:pr},resources:ee}),T);[...f.vents].sort((M,R)=>M.z-R.z).forEach((M,R)=>{for(let Q=0;Q<ea;Q++)Ye.add(M.x,M.y,M.z,M.size,R*17+Q*1.37,M.rise,M.warm,M.rough?2:+M.market)}),Ye.send(Oe);const ft=He(Jt),Do=H(bo(ft,!1),Ve.from({gl:{vertex:vr,fragment:mr},resources:ee}),T);for(let M=0;M<Jt;M++)ft.add(p(),p(),p(),M%5<2?0:1,0,0,0,0);ft.send(Do);const ht=He(90),$o=H(bo(ht,!1),Ve.from({gl:{vertex:xr,fragment:gr},resources:ee}),Le);for(let M=0;M<90;M++)ht.add(p(),p(),p(),p(),0,0,0,0);ht.send($o);const pt=He(jt),ds=H(bo(pt,!1),Ve.from({gl:{vertex:ir,fragment:nr},resources:{scene:U}}),T),fs=K0(),hs=zr(),vt=Ve.from({gl:{vertex:cr,fragment:ur},resources:{scene:U,uFaces:a.source,uHands:h.source,uChef:vo.EMPTY.source,uWords:hs.source,uDancer:vo.EMPTY.source}}),ps=H($t(A),vt,T),Wo=new Ge;Wo.addChild(ps);let mt=!1;const vs=Xt(async()=>{const{source:M}=await sa("projections/lucky-kumo.webp");mt||(M.autoGenerateMipmaps=!0,M.style.mipmapFilter="linear",M.update(),vt.resources.uChef=M,n())},M=>console.warn("Lucky Kumo is away from his drum",M));vs.want();let ms=!1;const xt=j0(({source:M})=>{vt.resources.uDancer=M,ms=!0,n()}),so=X0({surfaces:B,mesh:H,solid:Pe,thin:T,scene:U,ground:c.inner,round:t.round});let ve,Ae=!1;const fa=Xt(async()=>{const{createDuel:M}=await u0(async()=>{const{createDuel:R}=await import("./duel-CefVJIKr.js");return{createDuel:R}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);mt||(ve=M({renderer:s,lit:{...ee,scene:U},mirror:O.source,surfaces:B,mesh:H,solid:Pe,thin:T,ground:c.inner,round:t.round}),Bo.push(...ve.solids),zo.addChild(...ve.solids),wt.addChild(...ve.floor),jo.addChild(...ve.air),n())},M=>console.warn("The cyborgs could not be fetched",M)),Bo=[Me,oo,...ze.map(M=>M.mesh),...so.solids],gt=new Ge,zo=new Ge,ha=new Ge;zo.addChild(...Bo),gt.addChild(to,$o,_o);const wt=new Ge,jo=new Ge;jo.addChild(Oe,...so.air,Do,ds);const bt=new es({uPixel:os(),uFinish:Dt([1,1,1,1]),uTime:X(),uNight:X(1),uRough:X()}),ao=yo.create({width:16,height:16,scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),xs=(M,R={})=>{const Q=new ts({geometry:se,shader:Ve.from({gl:{vertex:sr,fragment:M},resources:{uScene:W.source,finish:bt,...R}})}),$=new Ge;return $.addChild(Q),{sheet:Q,root:$}},yt=xs(ar),kt=xs(rr,{uSpread:ao.source}),{guests:pa,lurkers:gs}=f;let Y=0,Mt=0,ws=0,Ko,Ie=0,qo=!1,bs=-100,ys=-1,ks=0,So=!1;const Po=[0,0,0],va=Array.from({length:3},(M,R)=>({seed:R*53+5,y:21+R*4,x:[-3.5,3.5,-5,4.6][R],way:R%2?1:-1,pace:13+R*2.3}));let Ne;const Ms=()=>Ne===void 0||Ne<Fo||!l0(Ne)&&Ne>he.leaves?c0(Y):{avenue:Ne>Fo+19&&Ne<he.halts+40?2:0,side:Ne<Fo+15?2:0,walk:0,left:0},zt=(M,R,Q)=>{Y+=M;const $=Ms();r.step(M,$,R),m.step(M,$,Q)};for(const M of m.people)M.shown=F(M.seed,7)<.9;for(let M=0;M<530;M++)zt(.1,.8,.9);function _e(M,R,Q,$=!0){s.render({container:R,target:M,clear:$,clearColor:[...Q,1]})}return{draw(M,R){var Rs,Fs;const{t:Q,still:$,hour:ro,day:io,sunset:qe,rain:de,snow:Je,storm:xo,sea:zs,mains:no,flash:ma,wants:ie,state:Re,red:qs,pace:xa}=M,we=1-io-qe*.55,Co=Ja(ro),De=$||Ko===void 0?0:Math.max(0,Math.min(.1,Q-Ko))*xa;Ko=Q,ws=0;const qt=a0(ro)*(1-.22*de-.3*xo)*.85+.15+(ro>7&&ro<18?.4:0),Ss=Math.min(1.2,Co.traffic*Re.trafficLevel);M.heist&&!ve&&(fa.want(),M.heist.t=0);const To=ve&&((Rs=M.heist)==null?void 0:Rs.t),St=To!==void 0&&!Ae;Ae=To!==void 0;const Pt=s0(ro),ne=M.chase,Ct=Ae||ne!==void 0&&ne>Fo&&ne<he.leaves+7,Ps=ne!==void 0&&Ct&&De===0&&ne>Fo+20&&(Ne===void 0||ne-Ne>5),Cs=Ae?1:r0(ne);if(Ne=ne,r.close(Ct,Ps||St),m.alarm(Cs),Ps||St)for(let b=0;b<(St?240:90);b++)zt(.1,Ss,qt);for(let b=De;b>0;b-=.034)zt(Math.min(.034,b),Ss,qt);const Yo=Ms(),Ts=ie("unifiedWind")?Qa(Q,xo,de,Je):.3+xo*.7;Mt=Math.floor(Y/7200)>Math.floor((Y-De)/7200)?0:Mt+Ts*De;const Tt=ne===void 0||R?0:n0({t:ne-he.street,length:he.leaves+9-he.street},9,7),As=Tt*Tt*(3-2*Tt),$e=To===void 0||R?void 0:U0(To,{eye:Ro,rest:Xs,fov:Zs}),{width:At,height:Jo}=(R==null?void 0:R.target)??s,Ao=(R==null?void 0:R.eye)??($e==null?void 0:$e.eye)??Ro,Et=(R==null?void 0:R.rest)??($e==null?void 0:$e.rest)??Xs.map(b=>b*(1-As)),Es=Re.lowPower||R?1:Jo<1200?1.25:1,Qe=Math.round(At*Es),Xe=Math.round(Jo*Es);(W.width!==Qe||W.height!==Xe)&&(pe.resize(Qe,Xe,1),j.resize(Math.round(Qe/2),Math.round(Xe/2),1),ao.resize(Math.round(Qe/4),Math.round(Xe/4)),Z.resize(Qe,Xe)),vs.want(),C.uAhead.set(C0(C.uCamera,Ao,Et,(R==null?void 0:R.fov)??($e==null?void 0:$e.fov)??Zs-11*As,At/Jo)),C.uEye.set(Ao),C.uFocus=ie("blur")&&!R?Math.hypot(Ao[0]-Et[0],Ao[1],Ao[2]-Et[2]):0,C.uTime=Y%7200,C.uNight=we*(.15+.85*no),C.uWet=Math.max(ie("puddles")?M.wet:M.wet*.5,de*.8),C.uPuddles=+ie("puddles"),C.uRain=de,C.uSnow=Je,C.uWind=Ts,C.uBlown=Mt,C.uFlash=ma*+ie("lightning"),C.uOpen=Pt?1:0,C.uNeon=Re.neonLevel*(.35+.65*Co.neon)*1.15*(.03+.97*no),C.uOffice=Co.office*.8*no,C.uHomes=Co.homes*.72*no,C.uFilms=+(ie("films")&&!$),C.uFairy=+M.festive;const Fe=C.uGrit=Re.grit,Qo=M.ads&&ie("holoAds")?Re.neonLevel*(.22+.78*we)*no:0;C.uHolo=Qo;const Vt=+ie("nocturne")*(1+.9*(1-we))/(.22+.78*we);xt.update(Qo*Vt>.01,!$&&!Re.lowPower),C.uNocturne=ms?Vt:0,C.uSignals.set(Ae?[9,9,9,0]:[Yo.avenue,Yo.side,Yo.walk,Yo.left]);const Xo=Math.max(de*.85,Je*.7,xo),Vs=1-Xo,Ut=(b,E,_)=>[0,1,2].map(K=>b[K]*(1-io-qe)+E[K]*io+_[K]*qe),Zo=Ut([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(b=>b*(1-.35*Xo)*(1+.25*Je));C.uSkyColour.set(Zo),C.uSun.set(T0(qe>io?[-.72,.34,.52]:[-.52,.78,.36])),C.uSunColour.set(Ut([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(b=>b*Vs*Vs));const Lt=(b,E)=>{if(qs>0)for(let _=0;_<3;_++)b[_]=b[_]+(E[_]-b[_])*qs};Lt(C.uSkyColour,[.15,.022,.026]),Lt(C.uSunColour,[.95,.075,.045]);const ga=ie("haze")?Re.fogLevel:0;C.uHaze.set([...Ut([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((b,E)=>b*(1+.3*Xo)+[.03,.034,.052][E]*zs*we),(.0014-6e-4*io+.0026*de+.002*xo+.0045*Je+8e-4*qe)*ga+.024*zs]),Lt(C.uHaze,[.085,.01,.012]);const Nt=M.ads&&ie("films")&&!$&&!Re.lowPower&&no>.5,Eo=Xa(Y).map(b=>({...b,level:Nt?b.level:0}));Nt?D.play(Eo):D.rest(),Eo.forEach((b,E)=>{const _=D.ready[b.clip]?b.level:0;Po[E]=Nt?Po[E]+Math.max(-De/.9,Math.min(De/.9,_-Po[E])):0}),C.uFilm.set(Po),C.uFilmClip.set([Eo[0].clip,Eo[1].clip,Eo[2].clip]),ks=Po.filter(b=>b>0).length,Ae&&(C.uNeon*=.42);const wa=C.uNeon,Us=(.12+.88*we)*(.04+.96*no);for(const{s:b,light:E}of l){if(E.rough){b.alpha=Fe>.12?E.power/at*(1+.3*Math.sin(Y*11+E.x)+.2*Math.sin(Y*17.3+E.z))*(.3+.7*we):0;continue}if(E.pole){const _=.3*Fe,K=E.seed<_+.12*Fe;b.alpha=E.seed<_?0:Math.min(1,E.power*1.35/at*Us)*(1-.22*Fe)*(Ae?.3:1)*(K?.4+.5*+(Math.sin(Y*29+E.seed*80)>-.2):1);continue}if(E.seed!==void 0&&!E.market&&E.seed*7.31%1<.17*Fe&&E.seed!==.5&&E.seed!==.3){b.alpha=0;continue}{const _=E.seed&&E.seed>.86&&!E.market?.75+.25*Math.sin(Y*23+E.seed*90):1;b.alpha=Math.min(1,E.power*1.35/at*Us*_*(E.market?+Pt*(.94+.06*Math.sin(Y*5+E.seed*60)):E.seed!==void 0?wa:Ae?.4:1))}}for(const{s:b,spill:E}of q)b.alpha=Math.min(1,E.power/at*Qo*(E.theatre?Vt:1)*(.92+.08*Math.sin(Y*7+E.seed*60))*(E.seed>.88?.3+.5*+(Math.sin(Y*3.1+E.seed*9)>.1):1));ce.clear(),ge.clear(),ze.forEach(b=>b.list.clear());let et=0;const ba=ie("traffic"),me=Math.max(we,.5*qe,.45*Xo)*1,Rt=(b,E,_,K,ue,lo=1)=>{const Ce=w[et],We=S[et];if(!Ce||!We)return;et++;const Ot=Math.cos(_),It=-Math.sin(_);Ce.visible=We.visible=me>.02,Ce.position.set(b+Ot*K/2,E+It*K/2),Ce.rotation=Math.atan2(It,Ot),Ce.width=17,Ce.height=9.5,Ce.alpha=.3*me*lo,We.position.set(b-Ot*(K/2+.7),E-It*(K/2+.7)),We.width=We.height=5,We.alpha=(.05+.26*ue)*me*lo};if(ba)for(const b of r.fleet){if(b.away>0)continue;const{x:E,z:_,turn:K}=Za(b),ue=e0[b.kind],lo=b.kind===0&&F(b.seed,9)<.42?1:b.kind===2?2:0;ze[b.kind].list.add(E,0,_,K,b.seed%997,b.brake,lo,me),ge.add(E,0,_,K,ue.long/2+.35,b.kind===3?.5:1.25,.8,0),Rt(E,_,K,ue.long,b.brake,b.kind===3?.6:1),De&&b.v>6&&Math.abs(_)<4&&Y-bs>15&&(bs=Y,x(Math.sign(E)||1))}if(ie("cars")&&!Ct)for(const b of va){const E=((b.seed*37+Y*b.pace)%330-90)*-b.way-60;ze[4].list.add(b.x+Math.sin(Y*.3+b.seed)*.6,b.y+Math.sin(Y*.5+b.seed)*.5,E,b.way>0?Math.PI/2:-Math.PI/2,b.seed,.7,0,Math.max(.4,me))}const ot=Math.floor(Y/78),Ls=Y-ot*78,Ft=ie("cars")&&Fe>.2&&(ne===void 0||ne<90)&&($||Ls<26),Vo=$?9:Ls;if(G.forEach(b=>b.visible=Ft),V.visible=Ft&&me>.1,C.uSpot=0,Ft){const b=ot%2?-1:1,E=b*(62-Vo*5.6),_=-4+3*Math.sin(Vo*.4),K=25+Math.sin(Vo*.7),ue=_+11*Math.sin(Vo*.83),lo=E-b*12+7*Math.sin(Vo*.57+1);ze[4].list.add(_,K,E,b>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,me)),G.forEach((Ce,We)=>{Ce.position.set(_+(We?5:-5),E),Ce.width=Ce.height=26,Ce.alpha=.28*me*+((Y*2.3+We*.5)%1>.5)}),V.position.set(ue,lo),V.width=V.height=10,V.alpha=.62*me,C.uSpotFrom.set([_,K-.3,E]),C.uSpotTo.set([ue,.1,lo]),C.uSpot=me,De&&ys!==ot&&(ys=ot,P(b>0?1:-1))}if(ne!==void 0&&ne>he.street&&ne<he.leaves+6&&me>.1){const{x:b,z:E}=so.searched(ne),_=.13*me*Math.min(1,ne-he.street,he.leaves+6-ne);V.visible=!0,V.position.set(b,E),V.width=V.height=14,V.alpha=_,C.uSpotFrom.set([-16,34,-20]),C.uSpotTo.set([b,.1,E]),C.uSpot=_}const go=ie("trains")&&Co.trains>.03?o0(Y):void 0;z.forEach(([b,E],_)=>{const K=go?go.way*(go.along-_*18.2):999;if(b.visible=E.visible=Math.abs(K)<110&&we>.05,!go)return;const ue=go.way>0?-38.8:-43.2;ze[5].list.add(K,10.6,ue,go.way>0?0:Math.PI,_,0,5,me),b.position.set(K,ue+3),E.position.set(K,ue+6),b.width=E.width=26,b.height=E.height=16,b.alpha=.16*we,E.alpha=.06*we}),C.uSunColour[0]>=.05&&Z.sun(C.uSun),Ie=0;for(const b of m.people){if(!b.shown||F(b.seed,7)>qt||(Ie++,!A0(C.uCamera,b.x,1,b.z,4)||Ae&&Math.abs(b.x)<15&&Math.abs(b.z)<12.5))continue;const E=b.task==="watch"&&b.v<.3?Cs:0,_=E===1&&Math.hypot(b.x,b.z)<27,K=E||b.task==="watch"?!1:de>.15?F(b.seed,21)<.84:Je>.4?F(b.seed,21)<.3:!1,ue=.92+.17*F(b.seed,31);ce.add(b.x,b.z,b.turn,b.phase,b.seed%997,b.v,E===2&&F(b.seed,61)<.7?-9.4:_?-9.3:+K,ue),ge.add(b.x,0,b.z,b.turn,K?.62:.46,K?.62:.5,.62,0)}const Uo=fs.draw({clock:Y,still:$,event:ie("gala")?(Fs=M.gala)==null?void 0:Fs.t:void 0,rain:de,burn:me,dt:De},{walkers:ce,patches:ge,cars:ze[6].list,flashes:pt,headlamps:Rt});Ie+=Uo.people,C.uGala=Uo.level,m.close(Uo.level>0),I.alpha=.4*Uo.light,pt.send(ds),Ie+=so.draw(ne,Y,me,{walkers:ce,patches:ge,headlamps:Rt},M.chaseAftermath,$),Ie+=(ve==null?void 0:ve.draw(To,Y,{walkers:ce,patches:ge}))??0;for(let b=et;b<w.length;b++)w[b].visible=S[b].visible=!1;if(Pt&&de<.3)for(const{x:b,y:E,z:_,turn:K,seed:ue}of pa)Ie++,ce.add(b,_,K+.12*Math.sin(Y*.4+ue),Math.PI,ue,0,0,Math.floor(E)*20+1.4);if(de<.3)for(const{x:b,y:E,z:_,turn:K,seed:ue}of t0(Y))Ie++,ce.add(b,_,K,Math.PI,ue,0,0,E*20+.98);gs.forEach((b,E)=>{(E+.5)/gs.length>Fe*.95||de>.5&&E>24||(Ie++,ce.add(b.x,b.z,b.turn+.1*Math.sin(Y*.23+b.seed),Math.PI,b.seed,0,0,.98),ge.add(b.x,0,b.z,0,.5,.5,.6,0))}),ce.send(oo),ge.send(_o),ze.forEach(b=>b.list.send(b.mesh)),Oe.visible=ie("steam");const Ns=Math.max(de,Je)*Math.min(1,Re.fallLevel);Do.visible=Ns>.03&&!$,Do.geometry.instanceCount=Math.max(1,Math.round(Jt*Math.min(1,Ns*(Je>de?1:.6+.4*xo))));for(const[b,E]of[[c,u.low],[y,u.high]])s.render({container:b.outer,target:E,clearColor:[0,0,0,0]}),E.source.updateMipmaps();$o.visible=Fe>.1,$o.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*Fe))),ps.visible=!R&&!Ae&&(Qo>.01||Uo.level>0);const{uHaze:Gt}=C,Lo=[Gt[0],Gt[1],Gt[2]],Ht=ie("reflections")||C.uWet>.05,ya=So&&!Ht;if(Ht){C.uMirror=-1,C.uSize.set([Qe/2,Xe/2]),U.update();for(const b of Bo)b.state=Ke;_e(j,zo,Zo),_e(j,Wo,Zo,!1),so.reflection.visible&&!$&&_e(j,so.reflection,Zo,!1),O.source.updateMipmaps(),So=!0}else So&&(_e(j,ha,[0,0,0]),O.source.updateMipmaps(),So=!1);(Ht||ya)&&Z.draw(),C.uMirror=1,C.uSize.set([Qe,Xe]),U.update();for(const b of Bo)b.state=Pe;Z.hang(),ve==null||ve.shade(),_e(pe,zo,Lo),_e(pe,gt,Lo,!1),Ae&&_e(pe,wt,Lo,!1),_e(pe,Wo,Lo,!1),_e(pe,jo,Lo,!1),W.source.updateMipmaps();const No=bt.uniforms;No.uPixel.set([1/Qe,1/Xe]),No.uFinish.set([Re.glowLevel*1.1,ie("vignette")?.5:0,ie("grain")?.03:0,1+.35*we-.12*qe]),No.uTime=$?0:Y%60,No.uNight=we,No.uRough=Math.min(1,Fe*(.35+.65*we)),bt.update(),yt.sheet.scale.set(ao.width,ao.height),s.render({container:yt.root,target:ao}),kt.sheet.scale.set(At,Jo),s.render({container:kt.root,clear:!0,...R&&{target:R.target}}),qo=!0},refresh(){k(),Z.refresh()},rest(){if(D.rest(),xt.rest(),fs.rest(),so.rest(),Ko=void 0,qo=!1,++ws===Ya){for(const M of[pe,j])M.resize(16,16,1);ao.resize(16,16),Z.resize(64,64),So=!0}},snapshot:()=>({market:qo,marketPeople:qo?Ie:0,marketFilms:qo?ks:0}),dispose(){mt=!0,ve==null||ve.dispose(),wt.destroy({children:!0}),D.dispose(),xt.dispose(),Wo.destroy({children:!0}),jo.destroy({children:!0}),hs.destroy(!0),zo.destroy({children:!0}),gt.destroy({children:!0});for(const{root:M}of[yt,kt])M.destroy({children:!0});Z.dispose(),c.outer.destroy({children:!0}),d.outer.destroy({children:!0}),y.outer.destroy({children:!0}),new Set(Mo).forEach(M=>M.destroy()),j.destroy(),pe.destroy(),O.destroy(!0),W.destroy(!0),ao.destroy(!0),se.destroy(),Object.values(u).forEach(M=>M.destroy(!0)),e.destroy(!0),t.round.destroy(!0),t.beam.destroy(!0)}}}const Gr=Object.freeze(Object.defineProperty({__proto__:null,createStreet:Ar},Symbol.toStringTag,{value:"Module"}));export{oe as B,Ue as S,Ur as a,Lr as b,Nr as c,Rr as d,Gr as e,Fr as g,V0 as s};
