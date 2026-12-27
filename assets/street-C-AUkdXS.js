const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-BajU7A8p.js","./index-bGc1NbL1.js","./index-CcT4PZLD.css","./blaze-DeIeNwoa.js","./view-CzV5Ih8_.js","./lightning-DO3XPbEZ.js","./vertices-EhYT9JM2.js","./wreck-CsPcNUOP.js"])))=>i.map(i=>d[i]);
import{bq as ma,bT as xa,cN as Js,cO as me,cP as he,cQ as po,cR as so,cS as Ao,cT as Eo,i as Z,cU as Qs,h as ao,o as It,v as Xs,cV as Zs,cW as ea,cX as ga,cY as wa,cZ as ya,c_ as ba,c$ as ka,d0 as za,d1 as Es,ag as ce,X as eo,d2 as Se,Z as Ma,d3 as Sa,d4 as qa,d5 as Pa,d6 as Ca,d7 as Ta,ac as Ea,ae as Aa,ax as As,y as qe,S as _t,d8 as Va,d9 as Ua,da as Vs,db as Jo,dc as La,k as fo,a0 as Dt,a2 as $t,b as Ve,ak as Wt,dd as Ra,de as Na,a1 as Y,a4 as Oe,a3 as Vt,a5 as Fa,aC as Oa,$ as Us,df as Ha,dg as Ga,dh as Ia,di as _a,dj as Da,dk as $a,dl as Wa,dm as Ba,dn as ja,dp as Ya,dq as Ka,dr as Ja,j as Qa,ds as Xa,r as Za,E as Po,dt as e0,du as o0,dv as t0}from"./index-bGc1NbL1.js";import{s as s0,d as a0,p as r0,q as i0,r as Ls,t as n0,u as l0,v as c0,w as u0,A as d0}from"./view-CzV5Ih8_.js";import{a as f0}from"./lightning-DO3XPbEZ.js";import{A as Jt,M as R,w as oa,g as h0,C as Rs,a as p0,I as v0,c as m0,i as x0,r as g0,b as Ue,H as ot,m as Bt,d as uo,l as w0,q as y0,j as b0,k as k0,B as ge,E as ro,J as ta,K as Vo,n as z0,N as M0,s as S0,o as Ut,p as q0,v as P0,O as C0,P as T0,x as Ns,e as E0,u as A0,Q as Qo,R as V0,h as U0}from"./vertices-EhYT9JM2.js";const L0=16.5,R0=[-.36,-.62,.62],N0=1.8,F0=8,O0={cop:{far:[7.6,3,15],up:[.5,-.9,7]},brute:{far:[10.5,4.5,17],up:[.3,-1.4,8]}},H0=.3,Fs=-.3,Xo=.5,Lt=3,Os=(t,s,d)=>[t[0]+Math.sin(s)*d,t[1],t[2]+Math.cos(s)*d],Rt=([t,s,d],b)=>b<0?t+(t-s)*b:t+(d-t)*b;function ho(t,s){let d=[0,0,0],b=0;for(let C=0;C<6;C++){const n=s0(s-C*.06);if(!(n!=null&&n[t]))continue;const{film:f,t:p}=t==="brute"&&n.foe?n.foe:{film:n.film,t:n.t};d=xa(d,f.partAt(t,a0.chest,p)),b++}return b?[d[0]/b,d[1]/b,d[2]/b]:void 0}function G0(t){const s=ho("cop",t),d=ho("brute",t);if(!s||!d)return Fs;const b=d[0]-s[0],C=d[2]-s[2];if(Math.hypot(b,C)<.5)return Fs;const f=Math.atan2(-C*Math.sign(b||1),Math.abs(b));return f*Math.min(1,(Math.PI/2-Math.abs(f))/H0)}const Hs=new Map;function I0(t){let s=0,d=0;for(let b=Math.ceil((t-Lt)/Xo);b*Xo<t+Lt;b++){let C=Hs.get(b);C===void 0&&Hs.set(b,C=G0(b*Xo));const n=1-((b*Xo-t)/Lt)**2;s+=C*n,d+=n}return s/d}const _0=4.4,Gs=[.46,.9,1.4,1.9,2.4],D0=[-1.2,-.8,-.4,0,.4,.8,1.2],$0=(t,s)=>Math.max(...D0.map(d=>{const[b,,C]=t(s+d);return Gs.filter(n=>r0([b,C],s+d,n)).length/Gs.length*(1-(d/1.25)**2)}));function W0(t,s,{round:d,up:b,near:C}){if(t==="street"){const g=ho("cop",s),m=ho("brute",s),i=g&&m?ma(g,m,.5):g??m??[1.2,1.9,-2],[u,,w]=Os([0,0,0],Rt(R0,d),L0),y=u-i[0],l=w-i[2],A=Math.hypot(y,l)||1,S=Math.max(1,F0/A);return{eye:[i[0]+y*S,N0+Math.max(0,b)*3.2,i[2]+l*S],rest:[i[0],i[1]-Math.min(0,b)*2,i[2]],fov:34-17*C}}const n=t==="first"?"cop":t==="second"?"brute":void 0,f=n&&ho(n,s);if(!f)return;const{far:p,up:o}=O0[n],x=g=>Os(ho(n,g)??f,I0(g)+Math.PI*d,Rt(p,-C)),[r,,e]=x(s),a=Math.max(.45,f[1]+Rt(o,b));return{eye:[r,a+Math.max(0,_0-a)*$0(x,s),e],rest:f,fov:40}}const $e=5527647,Qt=1776674,to={x:24.5,y:10.3,z:19.5};function B0(t){const s=[],d=[],b=[],C=[],n=[],f=[],p=(e,a)=>e+(a-e)*t(),o=e=>e[Math.floor(t()*e.length)],x=Jt();return{m:x,random:t,between:p,pick:o,forget:e=>{const a=[s,d,b,C,n,f],g=a.map(i=>i.length),m=x.mark();e(),x.back(m),a.forEach((i,u)=>{i.length=g[u]})},lights:s,vents:d,blocks:b,guests:C,lurkers:n,counters:f}}const xe={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function j0(t){const s=Jt(),d=[],b=([f,p,o],x,r,e,a,g,m=0)=>{const i=t[0]-f,u=t[2]-o,w=Math.hypot(i,u),y=i/w,l=u/w,A=Math.cos(e),S=Math.sin(e),V=[l,0,-y],H=[-y*S,A,-l*S],N=[y*A,S,l*A],v=(q,M)=>[0,1,2].map(c=>[f,p,o][c]+V[c]*(q-.5)*x+H[c]*M*r+N[c]*m);for(let q=0;q<a;q++)for(let M=0;M<a;M++){const c=q/a,k=(q+1)/a,U=M/a,P=(M+1)/a,O=ee=>g[0]+(g[2]-g[0])*ee,D=ee=>g[1]+(g[3]-g[1])*ee;s.quad(v(c,U),v(k,U),v(k,P),v(c,P),[O(c),D(U),O(k),D(P)])}},C=[0,0,1,1],n=(f,p,o,x,r,e,a,g)=>s.use({kind:xe.beam,colour:a,seed:g}).turned([f,p,o],[[x,0],[(x+r)/2,e/2],[r,e]],28);n(38,.1,0,2.2,10,13,16730800,.11),s.use({kind:xe.face,colour:16734900,seed:.11,sway:4}),b([39.5,4,2],25.5,22.6,.5,40,C);for(let f=0;f<4;f++)s.use({kind:xe.word,colour:5955839,seed:.13,extra:f}),b([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],f*.22);d.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),n(-40,.1,0,1.6,6,9,4915160,.37),s.use({kind:xe.hand,colour:8060902,seed:.37,sway:3.5}),b([-40,2.4,0],24,24,.42,32,C);for(let f=0;f<4;f++)s.use({kind:xe.word,colour:16765024,seed:.41,extra:f}),b([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],f*.2);d.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),s.use({kind:xe.chef,colour:16756832,seed:.29,sway:1.6}),b([to.x,to.y+2.6,to.z],9.4,10.4,.38,24,C),n(to.x,to.y+2.55,to.z,1.6,3.4,5,16752704,.29);{const{x:f,y:p,z:o}=Js,x=16730764;s.use({kind:xe.beam,colour:x,seed:.52,extra:1}).turned([f,p+.7,o],[[1.5,0],[3,6],[4.6,12]],28),s.use({kind:xe.dancer,colour:x,seed:.52}),b([f,p+2,o],11.45,14.5,.38,1,C),d.push({x:f,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:f,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let r=0;r<4;r++)s.use({kind:xe.sky,colour:16770752,seed:r/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([f,p,o,x,r])=>{const e=[5810431,16730736,13623551,10119935][x];for(let a=0;a<5;a++)s.use({kind:xe.word,colour:e,seed:r,extra:a}),b([f,p,o],4.2,12.1,.3,1,[x/4,1,(x+1)/4,800/1536],a*.24);d.push({x:f,z:o+2,r:12,colour:e,power:.6,seed:r})});for(const f of[0,.5]){const x=[];for(let e=0;e<=30;e++){const a=e/30,g=4.6-a*8.6,m=1.25*Math.sin(Math.PI*Math.min(1,a*.93+.055)**.62)**.85+.05,i=m*1.08,u=m*.82;x.push(Array.from({length:17},(w,y)=>{const l=y/16*Math.PI*2;return[g,Math.cos(l)*i,Math.sin(l)*u]}))}s.use({kind:xe.koi,colour:16740400,seed:f});for(let e=0;e<30;e++)for(let a=0;a<16;a++)s.quad(x[e+1][a],x[e][a],x[e][a+1],x[e+1][a+1],[(e+1)/30,a/16,e/30,(a+1)/16]);s.use({kind:xe.fin,colour:16751200,seed:f});const r=(e,a,g,m)=>{for(let i=0;i<6;i++){const u=(w,y,l)=>[w[0]+(y[0]-w[0])*l,w[1]+(y[1]-w[1])*l,w[2]+(y[2]-w[2])*l];s.quad(u(e,a,i/6),u(e,a,(i+1)/6),u(m,g,(i+1)/6),u(m,g,i/6),[0,i/6,1,(i+1)/6])}};r([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),r([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),r([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const e of[-1,1])r([2.4,-.35,e*.75],[1.4,-.4,e*.8],[-.4,-.7,e*3],[1.3,-.6,e*3.1])}d.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let f=0;f<18;f++)for(const p of[-1,1])s.use({kind:xe.moth,colour:f%3?16765498:7012330,seed:f/18,extra:p}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return s.use({kind:xe.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...s.build(),spills:d}}const Uo=12,Y0=18,se={w:2304,h:2048,tall:768,wide:192,ticker:1920},jt=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],Yt=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function K0({m:t,random:s,between:d,pick:b,lights:C,vents:n}){function f(e,a,g,m,i,u=Math.floor(s()*Uo)){const w=m*.25,y=s(),l=Yt[u%12],A=u/Uo,S=[A,se.tall/se.h,A+1/Uo,0],V=3.1;t.use({colour:Qt}).box([e,a,g],i==="z"?[w+.16,m+.16,.3]:[.3,m+.16,w+.16]),t.use({kind:R.sign,glow:V,seed:y}),i==="z"?t.quad([e-w/2,a-m/2,g+.17],[e+w/2,a-m/2,g+.17],[e+w/2,a+m/2,g+.17],[e-w/2,a+m/2,g+.17],S):t.quad([e-.17,a-m/2,g-w/2],[e-.17,a-m/2,g+w/2],[e-.17,a+m/2,g+w/2],[e-.17,a+m/2,g-w/2],S),C.push({x:i==="z"?e:e-2,z:i==="z"?g+2:g,r:m*1.05+1.5,colour:l,power:.36,high:!0,seed:y},{x:i==="z"?e:e-3,z:i==="z"?g+3:g,r:9,colour:l,power:.28*Math.max(.15,1-a/26),seed:y})}let p=[];const o=()=>{if(!p.length){p=jt.map((e,a)=>a);for(let e=p.length-1;e>0;e--){const a=Math.floor(s()*(e+1));[p[e],p[a]]=[p[a],p[e]]}}return p.pop()};function x(e,a,g){const m=o(),i=jt[m],u=s(),w=4.5,y=m>13,l=(v,q,M)=>a==="z"?[v,q,M]:[M,q,v];t.use({kind:R.shop,colour:i.light||3158840,seed:m+u*.98,glow:1,extra:w}).quad(e(0,0,.1),e(w,0,.1),e(w,3.45,.1),e(0,3.45,.1),[0,0,w,3.45]),t.use({colour:b([3813418,2830390,4861738,3095094]),seed:u}).box(e(-.12,1.9,.2),l(.26,3.8,.4)).box(e(w/2,3.52,.3),l(w+.2,.16,.6));const A=Math.floor(m/3),S=m%3/3,V=(se.tall+A*se.wide)/se.h,H=.22;if(t.use({kind:R.sign,glow:y?.12:2.5,seed:y?.5:u}).quad(e(.05,3.62,.34),e(w-.05,3.62,.34),e(w-.05,4.75,.34-H),e(.05,4.75,.34-H),[S,V+se.wide/se.h,S+1/3,V]),i.power){const[v,,q]=e(w/2,0,1.7);C.push({x:v,z:q,r:6.2,colour:i.light,power:i.power,seed:y?.5:u})}const N=(v,q,M,c)=>{for(let k=0;k<=v;k++)t.use({kind:R.lamp,colour:q[k%q.length],glow:5,extra:5,seed:k/6%1}).box(e(w*k/v,M,c),[.15,.15,.15])};if(m===0){for(let c=0;c<5;c++)t.use({kind:R.cloth,colour:9382430,sway:1,seed:s()}).quad(e(.5+c*.72,2.3,.55),e(1.16+c*.72,2.3,.55),e(1.16+c*.72,3.3,.5),e(.5+c*.72,3.3,.5));const[v,q,M]=e(w-.5,5.2,.7);n.push({x:v,y:q,z:M,size:1.7,rise:9,warm:1,market:!1}),t.use({colour:$e}).box([v,4.4,M],[.4,1.9,.4])}else if(m===1)N(14,[16765503,16727406,3528447],3.5,.65),N(14,[16727406,3528447,16765503],4.85,.3);else if(m===2)for(let v=0;v<3;v++)t.use({colour:16759088,kind:R.lamp,glow:1.6}).turned(e(.5+v%2*.5+(v===2?-.25:0),v===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(m===3||m===4){const v=m===3?16722474:2817930,q=e(w-.4,5.9,1);for(const M of[[1.7,.55],[.55,1.7]])t.use({kind:R.lamp,colour:v,glow:3.4,extra:m===3?6:0,seed:u}).box(q,a==="z"?[M[0],M[1],.3]:[.3,M[1],M[0]]);C.push({x:q[0],z:q[2],r:4.5,colour:v,power:.5,seed:u})}else if(m===6)for(let v=0;v<11;v++){const q=.4+v%4*.9+d(-.1,.1),M=Math.floor(v/4)*.72,c=e(q+(M?.3:0),M+.36,1.1+d(-.1,.15));t.use({colour:b([3878696,5592666,2500395]),seed:s()}).box(c,[.8,.68,.7],g);const k=(U,P)=>e(q+(M?.3:0)+U,M+.36+P,1.62);t.use({kind:R.shop,colour:8038655,seed:16+s()*.98,glow:1,extra:.6}).quad(k(-.3,-.22),k(.3,-.22),k(.3,.24),k(-.3,.24),[0,0,.6,.46])}else if(m===7){const v=e(w/2,6.6,1.2),q=1.25;for(let M=0;M<26;M++){const c=M/26*Math.PI*2,k=16*Math.sin(c)**3/16,U=(13*Math.cos(c)-5*Math.cos(2*c)-2*Math.cos(3*c)-Math.cos(4*c))/16;t.use({kind:R.lamp,colour:16726662,glow:5.5,extra:5,seed:M/13%1}).box(a==="z"?[v[0]+k*q,v[1]+U*q,v[2]]:[v[0],v[1]+U*q,v[2]+k*q],[.2,.2,.2])}C.push({x:v[0],z:v[2],r:6,colour:16726662,power:.7,seed:u})}else if(m===8)for(let v=0;v<6;v++)t.use({colour:12109e3,seed:s()}).box(e(.6+v%3*.95,.22+Math.floor(v/3)*.4,1),l(.85,.38,.6),0).use({kind:R.goods,colour:9417924,seed:s()*.9,glow:.5}).box(e(.6+v%3*.95,.43+Math.floor(v/3)*.4,1),l(.7,.06,.46));else if(m===12){const v=e(.35,1.5,.65);t.use({kind:R.lamp,colour:16777215,glow:2,extra:7}).turned(v,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([v[0],v[1]+1.5,v[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(m===13)for(let v=0;v<3;v++)t.use({colour:4863268}).box(e(1+v*1.2,.5,1),l(1,1,.5)).use({kind:R.goods,colour:b([9058858,3824250,10127962]),seed:s()*.9,glow:.3}).box(e(1+v*1.2,1.03,1),l(.9,.1,.42))}function r(e,a,g,m){t.use({kind:R.poster,glow:1.9,seed:m,extra:1}).quad(e,a,[a[0],a[1]+g,a[2]],[e[0],e[1]+g,e[2]],[0,1,1,0]);const i=-(a[2]-e[2]),u=a[0]-e[0],w=Math.hypot(i,u)||1;t.use({colour:$e});for(let y=0;y<=4;y++){const l=y/4;t.wire([e[0]+(a[0]-e[0])*l,e[1]-.3,e[2]+(a[2]-e[2])*l],[e[0]+(a[0]-e[0])*l-u/w*0,e[1]-1.6,e[2]+(a[2]-e[2])*l],.07)}C.push({x:(e[0]+a[0])/2-i/w*-4,z:(e[2]+a[2])/2+u/w*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:f,shopFront:x,poster:r}}const J0=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function Q0(t){const{m:s,random:d,between:b,pick:C,forget:n,lights:f,vents:p,blocks:o,guests:x}=t,{hanging:r,shopFront:e,poster:a}=K0(t);function g(i,u,w,y,l,A){const S=u-i,V=y-w;s.use({kind:R.roof,colour:C([4934997,5722959,4147022,5917253]),seed:d()}).quad([i,l,y],[u,l,y],[u,l,w],[i,l,w],[0,0,S,V]),s.use({colour:6973290,seed:.3});for(const q of[w+.15,y-.15])s.box([(i+u)/2,l+.45,q],[S,.9,.3]);for(const q of[i+.15,u-.15])s.box([q,l+.45,(w+y)/2],[.3,.9,V-.6]);if(A)return;const H=i+S*b(.2,.8),N=w+2.6;s.use({colour:7828076,seed:.5}).box([H,l+1.4,N],[3.2,2.8,3.2]).use({colour:2830390}).box([H,l+1.1,N+1.62],[1,2.1,.06]),s.use({colour:16767392,glow:4,kind:R.lamp}).box([H,l+2.45,N+1.7],[.5,.16,.16]),f.push({x:H,z:N+2.6,r:3.6,colour:16761466,power:.5,high:!0});const v=Math.max(1,Math.floor(V/8));for(let q=0;q<v;q++){const M=w+V*(q+.62)/v,c=Math.floor(b(2,Math.min(7,S/2)));for(let k=0;k<c;k++){const U=i+1.6+k*1.75;if(U>u-1.4)break;s.use({colour:10132638,seed:d()}).box([U,l+.65,M],[1.35,1.1,1]),s.use({colour:1381914,extra:5,seed:d()}).turned([U,l+1.21,M],[[.44,0],[.42,.03],[.01,.03]],12)}s.use({colour:8093574}).box([i+S*.5,l+.22,M+1.1],[S*.8,.16,.16]).box([i+S*.5,l+.22,M+1.4],[S*.8,.1,.1])}if(d()<.55){const q=u-2.6,M=y-2.8;s.use({colour:10259316,seed:d()}).turned([q,l+1.5,M],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:$e});for(const[c,k]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.box([q+c*.85,l+.75,M+k*.85],[.12,1.5,.12])}if(d()<.6){const q=i+S*.3,M=w+V*.3,c=b(4,9);s.use({colour:$e}).wire([q,l,M],[q,l+c,M],.06),s.box([q,l+c/2,M],[.12,c,.12]).use({colour:16722464,kind:R.lamp,glow:5,seed:.77,extra:2}).box([q,l+c,M],[.28,.28,.28])}if(d()<.5){const q=w+V*.5,M=i+1.5,c=Math.min(u-1.5,M+7);s.use({colour:$e}).box([M,l+1.1,q],[.08,2.2,.08]).box([c,l+1.1,q],[.08,2.2,.08]).wire([M,l+2.1,q],[c,l+2.1,q],.025);for(let k=M+.5;k<c-.6;k+=.95)s.use({colour:C([14210248,9348792,12085852,13218410,5991306]),kind:R.cloth,sway:1,extra:3}).quad([k,l+1.05,q],[k+.7,l+1.05,q],[k+.7,l+2.1,q],[k,l+2.1,q]).quad([k+.7,l+1.05,q-.02],[k,l+1.05,q-.02],[k,l+2.1,q-.02],[k+.7,l+2.1,q-.02])}d()<.5&&p.push({x:i+S*.7,y:l+1.4,z:w+V*.4,size:1.6,rise:5,warm:.1,market:!1})}function m(i,u,w,y,l,A=Math.floor(d()*4),S=!0,V=0,H=!1){const N=d(),v=C(J0);o.push({x0:i,x1:u,z0:w,z1:y,h:l});const q=(M,c)=>{const k=Math.hypot(c[0]-M[0],c[2]-M[2]);s.use({kind:R.facade,colour:v,seed:A+N*.98,glow:S?1:0,extra:k}).quad([M[0],0,M[2]],[c[0],0,c[2]],[c[0],l,c[2]],[M[0],l,M[2]],[0,0,k,l])};if(q([i+V,0,y],[u,0,y]),q([i,0,w],[i,0,y-V]),V&&q([i,0,y-V],[i+V,0,y]),q([u,0,y],[u,0,w]),q([u,0,w],[i,0,w]),V?s.use({kind:R.roof,colour:4934997,seed:.4}).quad([i+V,l,y],[u,l,y],[u,l,w],[i+V,l,w],[0,0,9,9]).quad([i,l,y-V],[i+V,l,y],[i+V,l,w],[i,l,w],[0,0,9,9]):g(i,u,w,y,l,H),A===0)for(let M=7.2;M<l-2;M+=3.2)for(const[c,k,U,P]of[[i+1,y,u-1,y],[i,w+1,i,y-1]]){const O=k===P,D=O?U-c:P-k,ee=(c+U)/2,J=(k+P)/2;s.use({colour:v,seed:N}).box(O?[ee,M-.1,J+.6]:[ee-.6,M-.1,J],O?[D,.2,1.2]:[1.2,.2,D]),s.use({colour:9277588,seed:N}).box(O?[ee,M+.5,J+1.17]:[ee-1.17,M+.5,J],O?[D,1,.07]:[.07,1,D]);for(let Q=1.5;Q<D-1;Q+=b(2.4,6)){const W=O?[c+Q,M+.4,J+.7]:[ee-.7,M+.4,k+Q];d()<.5?s.use({colour:11053220}).box(W,[.8,.75,.8]):s.use({colour:C([13156528,9348792,12085852,5991306,13214282]),kind:R.cloth,sway:1,extra:3}).box([W[0],M+1.25,W[2]],O?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let M=4.4;M<l;M+=A===2?3.2:6.4)s.use({colour:v,seed:N}).box([(i+V+u)/2,M,y+.12],[u-i-V,.3,.3]).box([i-.12,M,(w+y-V)/2],[.3,.3,y-w-V]);if(S){if(l>14&&(y<0&&y>-30&&(r(i+V+1.3,b(9,l-7),y+1,b(6,9),"z"),u-i>12&&r(u-1.4,b(9,l-6),y+1,b(5,8),"z")),i>0))for(let M=w+2;M<y-V-1;M+=b(5,9))r(i-1.1,b(7.5,Math.min(l-5,22)),M,b(4,8),"x");if(y<0&&y>-30)for(let M=i+V+.2;M<u-4.4;M+=4.8)e((c,k,U)=>[M+c,k,y+U],"z",0);if(i>0&&i<20&&y>-30)for(let M=w+.3;M<y-V-4.4;M+=4.8)e((c,k,U)=>[i-U,k,M+c],"x",-Math.PI/2);if(l>12)for(let M=0;M<5;M++){const c=b(5.2,8.5),k=y+.22;s.use({colour:789777});let U=[i+V,c,k];for(let P=i+V+3;P<u;P+=3){const O=[P,c+b(-.35,.35),k];s.wire(U,O,.035),U=O}}s.use({colour:4014406,seed:N}).box([u-.5,l/2,y+.18],[.22,l,.22]).box([i-.18,l/2,y-V-.6],[.22,l,.22])}}m(me,34,-34,-he,31,1,!0,8);{const u=[me-.3,8,-he-8.1],w=[me+7.8,8,-he+.4];a(u,w,5.1,0),a([u[0],8+6.4,u[2]],[w[0],8+6.4,w[2]],5.1,3),a([u[0],8+12.8,u[2]],[w[0],8+12.8,w[2]],5.1,5)}m(35,50,-33,-he,22,0),m(51,66,-35,-he,28,2),m(67,90,-34,-he,19,3),m(me,33,-68,-48,26,3),m(34,56,-70,-48,38,1,!1),m(57,84,-70,-48,30,2,!1),m(me,36,-94,-69,40,2),m(37,66,-100,-72,48,1,!1),m(me,40,-150,-96,52,1,!1),n(()=>m(-32,-me,-33,-he,24,3)),m(-47,-33,-33,-he,32,0),m(-66,-48,-34,-he,21,2),m(-34,-me,-66,-48,34,1),m(-60,-35,-68,-48,26,0,!1),m(-38,-me,-94,-68,30,3),m(-70,-39,-98,-70,44,2,!1),m(-44,-me,-150,-97,46,1,!1),m(-31,-me,he,27,11,3,!1,0,!0),m(-46,-32,he,29,14.5,0,!1),m(-32,-me,28,46,9,2,!1),m(-70,-47,he,40,12,3,!1),m(me,32,he,26,8.5,3,!0,0,!0),m(33,47,he,28,13,0),m(48,70,he,30,10,2),m(me,38,27,46,12,2);{s.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const A of[-29.5,-18.5])for(const S of[19,26])s.use({colour:3812386}).box([A,11+1.6,S],[.14,3.2,.14]);for(let A=0;A<=4;A++){const S=19+7*A/4;for(let V=0;V<=12;V++){const H=V/12,N=.55*Math.sin(H*Math.PI);s.use({colour:16758629,glow:5,kind:R.lamp,seed:d(),sway:.4}).turned([-29.5+(-18.5- -29.5)*H,11+3.05-N,S],[[.02,0],[.1,.08],[.02,.17]],6)}s.use({colour:Qt}).wire([-29.5,11+3.2,S],[(-29.5+-18.5)/2,11+2.68,S],.015).wire([(-29.5+-18.5)/2,11+2.68,S],[-18.5,11+3.2,S],.015)}for(let A=0;A<6;A++){const S=-27.9+A%3*3.9,V=19+1.8+Math.floor(A/3)*3.4;s.use({colour:9067064}).turned([S,11+.8,V],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([S,11+.5,V],[.1,.7,.1]);for(const H of[-1,1])s.use({colour:3025452}).box([S+H*.85,11+.45,V],[.42,.5,.42]);for(const H of[-1,1])d()<.8&&x.push({x:S+H*.8,y:11+.2,z:V+b(-.3,.3),turn:H>0?Math.PI:0,seed:Math.floor(d()*900)});s.use({colour:16765066,glow:4,kind:R.lamp}).box([S,11+.95,V],[.1,.14,.1])}f.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function X0({m:t,random:s,between:d,pick:b,lights:C}){{t.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),t.use({colour:10264485,kind:R.gloss});for(const o of[-2.9,-1.5,1.5,2.9])t.box([0,10.4+.12,-41+o],[260,.12,.1]);for(let o=-96;o<=96;o+=16)t.use({colour:7171955,seed:.6}).box([o,10.4/2-.5,-41],[1.7,10.4-1,2.4]),t.use({colour:$e}).box([o+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([o+8,10.4+5,-41],[.14,.14,8.6]);for(let o=-14;o<=14;o+=7)t.use({colour:16769712,glow:4,kind:R.lamp}).box([o,10.4-1.32,-41+3.6],[1.6,.1,.2]),C.push({x:o,z:-39,r:7,colour:16765338,power:.6})}const n=(f,p,o,x,r=!0)=>{const e=s();t.use({colour:3948614}).box([f,3.6,p],[.16,7.2,.16]).box([f+o*.9,7.15,p+x*.9],[Math.abs(o)*1.9+.1,.1,Math.abs(x)*1.9+.1]),t.use({colour:r?16767400:13624575,glow:6,kind:R.lamp,extra:8,seed:e}).box([f+o*1.6,7.05,p+x*1.6],[Math.abs(o)*.7+.28,.09,Math.abs(x)*.7+.28]),C.push({x:f+o*2,z:p+x*2,r:11,colour:r?16763276:11850495,power:.62,seed:e,pole:!0})};for(const f of[-84,-66,-50,-30,-18,18,30,42])for(const p of[-1,1])n(p*(so+.5),f,-p,0);for(const f of[-60,-44,-28,28,44,60])for(const p of[-1,1])n(f,p*(Ao+.4),0,-p,!1);for(const[f,p]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const o=f*(so+.7),x=p*(Ao+.7);t.use({colour:3159098}).box([o,3,x],[.18,6,.18]).box([o-f*1.8,5.9,x],[3.6,.12,.12]).box([o,5.4,x-p*1.2],[.12,.12,2.4]),t.use({colour:1316378}).box([o-f*3,5.9,x],[1.35,.46,.3]).box([o,5.4,x-p*2.1],[.3,.46,1.35]).box([o,2.9,x],[.4,.8,.4]),C.push({x:f*5.5,z:p*4.6,r:13,colour:16767144,power:.62});for(let r=0;r<3;r++)t.use({kind:R.lamp,colour:[2490288,16758058,16723748][r],glow:7,extra:10+r}).box([o-f*3+(r-1)*.42,6,x],[.34,.36,.36]),t.use({kind:R.lamp,colour:[2490288,16758058,16723748][r],glow:7,extra:13+r}).box([o,5.5,x-p*2.1+(r-1)*.42],[.36,.36,.34]);for(let r=0;r<2;r++)t.use({kind:R.lamp,colour:[2490288,16723748][r],glow:7,extra:16+r}).box([o,2.7+r*.36,x],[.44,.3,.44])}t.use({colour:789777});for(const f of[18,-18])for(let p=0;p<3;p++){let o=[f,8.4+p*.5,46];for(const x of[30,14,-14,-30]){const r=[f,8.4+p*.5,x],e=[f,7.8+p*.5,(o[2]+x)/2];t.wire(o,e,.03).wire(e,r,.03),o=r}}for(const f of[-90,-78,-60,-26,24,36])for(const p of[-1,1]){const o=p*(so+1.3),x=d(4.2,5.6);t.use({colour:3877922}).box([o,x*.35,f],[.24,x*.7,.24]).use({colour:2762274}).box([o,.06,f],[1.5,.1,1.5]);for(let r=0;r<9;r++){const e=r*2.4,a=d(.2,1.1),g=d(.75,1.25);t.use({kind:R.leaf,colour:b([5008188,6060606,4020794]),seed:s(),sway:.7}).turned([o+Math.cos(e)*a,x*.6+d(0,1.6),f+Math.sin(e)*a],[[.05,-g],[g*.8,-g*.55],[g,0],[g*.75,g*.55],[.03,g*.95]],7)}}}function Z0({m:t,random:s,between:d,pick:b,lights:C,vents:n,lurkers:f}){for(const[o,x,r]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let e=0;e<2;e++){const a=o+(r?0:e*1.15),g=x+(r?e*1.15:0);t.use({colour:e?13225684:11545130}).box([a,.95,g],[1.05,1.9,.8]).use({colour:e?12576511:16773336,glow:3,kind:R.goods,seed:40+e}).quad([a-.45,.7,g+.42],[a+.45,.7,g+.42],[a+.45,1.75,g+.42],[a-.45,1.75,g+.42],[0,0,2.4,1.6]),C.push({x:a,z:g+1.3,r:3.6,colour:14085375,power:.7})}for(let o=0;o<14;o++){const x=(o%2?1:-1)*(so+.9),r=o<7?-36+o*.75:20+o*.75;t.use({colour:b([10104880,3359311,11580600])}).box([x,.55,r],[1.5,.06,.06]).use({colour:1118742});for(const e of[-.55,.55])t.box([x+e,.33,r],[.62,.62,.05])}for(const[o,x]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])n.push({x:o,y:.1,z:x,size:2,rise:8,warm:0,market:!1});const p=(o,x)=>{for(let r=0;r<7;r++){const e=d(.28,.55);t.use({colour:b([1052948,1381916,1845794,2302762]),kind:r%3?R.gloss:R.plain,extra:24,seed:s()}).turned([o+d(-.9,.9),0,x+d(-.5,.5)],[[e*.8,0],[e,e*.4],[e*.8,e],[e*.2,e*1.3],[.08,e*1.6]],7)}for(let r=0;r<3;r++)t.use({colour:b([8018741,7033142]),extra:24,seed:s()}).box([o+d(-1.2,1.2),.2,x+d(-.7,.7)],[d(.5,.9),.4,d(.4,.7)],s()*3)};for(const[o,x]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])p(o,x);for(const[o,x]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){t.use({colour:4860956,extra:24,seed:.1}).turned([o,0,x],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),t.use({kind:R.lamp,colour:16742944,glow:9,extra:9,seed:s()}).turned([o,.8,x],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),C.push({x:o,z:x,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),n.push({x:o,y:1.6,z:x,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let r=0;r<4;r++){const e=r*1.7+s(),a=d(1,1.4);f.push({x:o+Math.cos(e)*a,y:0,z:x+Math.sin(e)*a,turn:Math.PI-e+Math.PI*2,seed:Math.floor(s()*900)})}}for(let o=0;o<26;o++){const x=o%2,r=x?d(19,68):d(-60,-19),e={x:r,y:0,z:-12.35,turn:-Math.PI/2+d(-.7,.7),seed:Math.floor(s()*900)};(r>0||r<po.x0-1)&&f.push(e)}for(const[o,x]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])n.push({x:o,y:.2,z:x,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:o,y:x,z:r}=to;for(const[e,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.use({colour:2829876}).box([o+e*2,x-.9,r+a*2],[.3,1.8,.3]).wire([o+e*2,x-1.8,r+a*2],[o-e*2,x,r+a*2],.05);t.use({colour:1921352,kind:R.gloss,extra:3}).turned([o,x,r],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([o,x+2,r],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),t.use({kind:R.ticker,colour:16753962,glow:5}).turned([o,x+.4,r],[[3.62,0],[3.62,1.6]],48),t.use({kind:R.lamp,colour:16760944,glow:3,extra:0}).turned([o,x+2.5,r],[[1.9,0],[1.9,.08],[1.6,.1]],30),C.push({x:o-3,z:r+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function er({m:t,random:s,between:d,pick:b,forget:C,lights:n,vents:f,counters:p}){function o(e,a,g,m,i){const u={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[m],w=Math.cos(u),y=Math.sin(u),l=(N,v,q)=>[e+N*w+q*y,v,a-N*y+q*w],A=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][i%7],S=g/2;t.use({colour:5914412,seed:.2}).box(l(0,.5,.55),[g*.94,1,.7],u).use({colour:3352095}).box(l(0,.9,-.95),[g*.94,1.8,.16],u);for(const N of[-S,S])for(const v of[-1,1])t.use({colour:2893346}).box(l(N*.97,1.3,v),[.09,2.6,.09],u);t.use({kind:R.goods,colour:b([14251819,13187374,14201404,9416255,14727562]),seed:i+s()*.9,glow:.7}).quad(l(-S*.92,1.03,.88),l(S*.92,1.03,.88),l(S*.92,1.03,.22),l(-S*.92,1.03,.22),[0,0,g,.66]),t.use({kind:R.cloth,colour:A,seed:s(),sway:.35,extra:1}).quad(l(-S*1.06,2.35,1.5),l(S*1.06,2.35,1.5),l(S*1.06,3.02,0),l(-S*1.06,3.02,0),[0,0,g,1]).quad(l(S*1.06,2.5,-1.25),l(-S*1.06,2.5,-1.25),l(-S*1.06,3.02,0),l(S*1.06,3.02,0),[0,0,g,1]),t.use({kind:R.cloth,colour:A,seed:s(),sway:1,extra:1}).quad(l(-S*1.06,1.98,1.52),l(S*1.06,1.98,1.52),l(S*1.06,2.36,1.5),l(-S*1.06,2.36,1.5),[0,0,g,.3]),t.use({colour:16764810,glow:6,kind:R.lamp,extra:3,seed:s()}).box(l(0,2.2,.75),[g*.7,.07,.09],u);for(const N of[-S,S])t.use({colour:i%3?16730662:16756816,glow:3.6,kind:R.lamp,extra:3,seed:s(),sway:1}).turned(l(N*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[V,,H]=l(0,0,1.3);if(n.push({x:V,z:H,r:5.2,colour:i%3?16751178:16757860,power:1.5,market:!0,seed:s()}),i%2===0){const[N,,v]=l(d(-S*.5,S*.5),0,.4);f.push({x:N,y:1.6,z:v,size:1.5,rise:8,warm:1,market:!0}),t.use({colour:16734748,glow:3.4,kind:R.lamp,extra:4,seed:s()}).box([N,1.06,v],[.7,.06,.4],u)}for(let N=0;N<3;N++)if(s()<.6){const v=l(-S*.7+N*S*.7,.24,1.75);t.use({colour:b([11549230,3108782,13676608])}).turned([v[0],0,v[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const N=l(S+.55,.3,-.5);t.use({colour:b([8018741,4156298])}).box(N,[.7,.6,.5],u+d(-.3,.3)).use({colour:b([13187374,9416255,14251819]),kind:R.goods,seed:s()}).box([N[0],.62,N[2]],[.58,.08,.4],u)}for(const N of[-.3,.3]){const[v,,q]=l(N*g,0,2.2);p.push([v,q,u+Math.PI/2+Math.PI])}}const x=e=>e();let r=0;for(let e=-20;e>-37;e-=5)e<-28&&o(15.2,e,3.9,"left",r),o(-15.2,e,3.9,"right",r++);for(let e=17;e<42;e+=5)r++,e%3===1&&o(13.6,e,3.9,"left",r),o(-15.2,e,3.9,"right",r++);for(let e=22;e<62;e+=5.2)r++,r%3===0&&o(e,-9.9,4.1,"near",r),o(e+1.4,11.6,4.1,"far",r++);for(let e=-22;e>-62;e-=5.2)r++,r%3===0&&(e>po.x0-2.5?C:x)(()=>o(e,-9.9,4.1,"near",r)),o(e-1,11.6,4.1,"far",r++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){t.use({colour:Qt});const a=+(e>po.x0&&e<po.x1);for(let g=a;g<8;g++){const m=w=>6.6-1.5*Math.sin(w*Math.PI),i=g/8,u=(g+1)/8;t.wire([e,m(i),-12.5+25*i],[e,m(u),-12.5+25*u],.02)}for(let g=1;g<12;g++){const m=g/12,i=-12.5+25*m;(g<=a?C:x)(()=>t.use({colour:(g+Math.round(e))%3?16732456:16759648,glow:3.4,kind:R.lamp,extra:3,seed:s(),sway:1}).turned([e,6-1.5*Math.sin(m*Math.PI),i],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}n.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}}const or=7628634,co=9865329,Zo=9070132,Is=16760424,_s=16751164,Nt=16732030,Ds=27;function tr({m:t,lights:s,vents:d,blocks:b}){const{x0:C,x1:n,z0:f,z1:p,door:o}=po,x=8,r=p-5.5,e=(c=or,k=.4)=>t.use({colour:c,seed:k}),a=(c,k,U=1.5,P=Is)=>t.use({kind:R.lamp,colour:P,glow:U}).box(c,k);b.push({x0:C,x1:n,z0:f,z1:r,h:14.5},{x0:C,x1:n,z0:r,z1:p,h:15.5},{x0:o-4.7,x1:o+4.7,z0:r,z1:p,h:18.5},{x0:C+2,x1:n-2,z0:f,z1:f+5,h:19.5});const g=(c,k,U,P,O,D,ee=_s)=>{t.use({colour:1511951,seed:.1}).box([c,(k+U)/2,O],[P+.08,U-k,.1]);for(let J=k+D/2,Q=0;J<U;J+=D,Q++){const W=Z(Math.round(c*100),Q);t.use({kind:R.lamp,colour:ee,glow:W<.14?.05:.22+.42*W*(1.25-.5*(J-k)/(U-k))}).box([c,J,O+.05],[P,D-.13,.06])}},m=[[x,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[c,k,U]of m){const P=5.5+U,O=p+U-P/2;e().box([o,k/2,O],[c*2,k,P]),e(co,.7).box([o,k+.2,O+.1],[c*2+.5,.4,P+.3]).box([o,k-1,O+.08],[c*2+.16,.22,P+.1]),t.use({colour:4867648,kind:R.roof,seed:.3}).quad([o-c+.4,k+.42,p+U-.3],[o+c-.4,k+.42,p+U-.3],[o+c-.4,k+.42,r+.4],[o-c+.4,k+.42,r+.4],[0,0,c*2,5]),a([o,k+.06,p+U+.3],[c*2+.5,.09,.08])}for(const c of[-1,1]){for(let k=0;k<4;k++){const U=o+c*(4.95+k*1);e(co,.6).box([U,10.6,p+.28],[.26,10.4,.56]).box([U,15.95,p+.28],[.34,.5,.66]),k!==3&&g(U+c*.5,7.2,14.4,.5,p+.03,1.2)}for(const k of[2.75,4.45])e(co,.6).box([o+c*k,12.6,p+.75],[.3,13,.6]).box([o+c*k,19.3,p+.75],[.4,.6,.7]);g(o+c*3.6,7.4,16.8,.9,p+.48,1.34),s.push({x:o+c*6.2,z:p+1.6,r:7,colour:16754002,power:.8,high:!0}),t.use({colour:Zo,kind:R.gloss}).box([o+c*7.1,2,p+.1],[1.5,2.5,.2]),t.use({kind:R.lamp,colour:Nt,glow:.5}).box([o+c*7.1,2,p+.2],[1.2,2.2,.06])}for(let c=-2;c<=2;c++)g(o+c*.74,7.6,18.2-Math.abs(c)*1.1,.58,p+.93,.9+Math.abs(c)*.22,c?Math.abs(c)>1?12868138:_s:Nt),e(co,.6).box([o+c*.74+.37,12.6-Math.abs(c)*.4,p+1],[.1,10.6,.2]);for(let c=-4;c<=4;c++){const k=c*.3,U=2.3-Math.abs(c)*.16,P=(O,D)=>[o+Math.sin(k)*O+Math.cos(k)*D,21.4+Math.cos(k)*O,p+.7];t.use({kind:R.lamp,colour:Is,glow:2.8}).quad(P(.5,-.07),P(.5,.07),P(U,.11),P(U,-.11)).quad(P(.5,.07),P(.5,-.07),P(U,-.11),P(U,.11))}s.push({x:o,z:p+2.4,r:8,colour:16747104,power:.6,high:!0});const i=6.4,u=p+3.2,w=4.2,y=5.7,l=c=>c/3,A=(se.tall+5*se.wide)/se.h,S=se.wide/se.h;t.use({colour:3807774,seed:.2}).box([o,(w+y)/2,p+1.6],[i*2,y-w,3.2]).use({colour:Zo,kind:R.gloss}).box([o,y+.06,p+1.62],[i*2+.3,.14,3.4]).box([o,w-.04,p+1.62],[i*2+.3,.1,3.4]),t.use({kind:R.sign,glow:.8,seed:.5}).quad([o-5.9,w+.28,u+.03],[o+5.9,w+.28,u+.03],[o+5.9,y-.24,u+.03],[o-5.9,y-.24,u+.03],[l(2),A+S*.54,1,A+S*.06]);for(let c=0;c<=32;c++)for(const k of[w+.1,y-.06])t.use({kind:R.lamp,colour:16768922,glow:5,extra:5,seed:c/4%1}).box([o-i+c*i/16,k,u+.1],[.16,.16,.14]);for(const c of[-1,1])for(let k=0;k<8;k++)t.use({kind:R.lamp,colour:16768922,glow:5,extra:5,seed:k/4%1}).box([o+c*(i+.06),y-.06,u-k*.42],[.14,.16,.16]);t.use({kind:R.sign,glow:2.5,seed:.5}).quad([o-5.6,y+.25,u-.35],[o+5.6,y+.25,u-.35],[o+5.6,y+2.7,u-1.35],[o-5.6,y+2.7,u-1.35],[l(1),A+S,l(2),A]),t.use({colour:$e});for(const c of[-4.5,-1.5,1.5,4.5])t.wire([o+c,y+.1,u-1.7],[o+c,y+2.2,u-1.25],.05);for(let c=-3;c<=3;c++)t.use({kind:R.lamp,colour:16761468,glow:1.7}).box([o+c*1.5,1.5,p+.04],[1.24,2.9,.1]),t.use({colour:Zo,kind:R.gloss}).box([o+c*1.5+.75,1.6,p+.12],[.18,3.2,.24]);for(const c of[-1,1])t.use({colour:co,seed:.5}).turned([o+c*5.6,0,u-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),s.push({x:o+c*3.4,z:u-.6,r:6.5,colour:16761468,power:1});s.push({x:o,z:-7.6,r:8,colour:16758904,power:.9}),t.use({colour:5376018,seed:.35}).box([o,.05,(p+Eo.kerb)/2],[Eo.half*2,.08,Eo.kerb-p]).box([o-3.35,.045,Eo.kerb-.7],[3.4,.08,1.4]);const V=c=>c.forEach(([k,U],P)=>{t.use({colour:14263361,kind:R.gloss,extra:Ds}).turned([k,0,U],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const O=c[P+1];if(!O)return;const D=[(k+O[0])/2,.62,(U+O[1])/2];t.use({colour:11735594,extra:Ds}).wire([k,.9,U],D,.035).wire(D,[O[0],.9,O[1]],.035)});V([[o+2,-12.3],[o+2,-10.8],[o+2,-9.3],[o+2,-7.6]]),V([[o-2,-12.3],[o-2,-10.8],[o-2,-9.1],[o-3.6,-9.1],[o-5.2,-9.1]]);const H=10,N=f+5,v=13.2,q=2.6,M=(c,k=0)=>{const U=(c/H-.5)*2;return[o+U*(x-.2),v+q*Math.cos(U*Math.PI/2)+k]};e(8746851).box([o,v/2,(N+r)/2],[x*2,v,r-N]);for(let c=0;c<H;c++){const[k,U]=M(c),[P,O]=M(c+1);t.use({colour:c%2?4157282:3629911,seed:.3+c*.05}).quad([k,U,r],[P,O,r],[P,O,N],[k,U,N]);for(let D=N+.2;D<r;D+=2.4){const[ee,J]=M(c,.07),[Q,W]=M(c+1,.07);t.use({colour:Zo,kind:R.gloss}).quad([ee,J,D+.2],[Q,W,D+.2],[Q,W,D],[ee,J,D])}}e(7300442).box([o,9.75,f+2.5],[x*2-4,19.5,5]).use({colour:4934997,kind:R.roof,seed:.6}).quad([o-5.8,19.53,f+4.8],[o+5.8,19.53,f+4.8],[o+5.8,19.53,f+.2],[o-5.8,19.53,f+.2],[0,0,12,5]),e(co,.7).box([o,19.7,f+4.95],[x*2-3.8,.5,.3]);for(const c of[-3.6,0,3.6])t.use({colour:9211536,seed:.5}).box([o+c,20.1,f+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([o+c,20.66,f+2.4],[[.6,0],[.58,.03],[.01,.03]],12);d.push({x:o+3.6,y:20.8,z:f+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:c,y:k,z:U}=Js;t.use({colour:2303276,kind:R.gloss,extra:3}).turned([c,k-.9,U],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),t.use({kind:R.lamp,colour:Nt,glow:4}).turned([c,k-.34,U],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([c,k+.52,U],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const c of[-1,1])for(const k of[-14.6,-16.8])t.use({colour:$e}).turned([o+c*7,15.9,k],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function sr(t){const s=B0(t);Q0(s),X0(s),er(s),Z0(s),tr(s);const{m:d,lurkers:b,lights:C,vents:n,blocks:f,counters:p,guests:o}=s;return{...d.build(),lurkers:b,lights:C,vents:n,blocks:f,counters:p,guests:o}}const ar=()=>Jt().use({kind:R.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build();function rr(t){let s,d,b,C=-1,n=!1;const f=e=>(e.source.autoGenerateMipmaps=!0,e.source.style.mipmapFilter="linear",e.source.update(),e),p=document.createElement("canvas");p.width=480,p.height=608;const o=p.getContext("2d"),x=()=>{document.hidden&&(s==null||s.rest())};document.addEventListener("visibilitychange",x);const r=It(async()=>{const e=await Xs("projections/cirque-nocturne.webp");n||(b=f(e),d||t(b))},e=>console.warn("The trapeze is empty tonight",e));return{update(e,a){if(e&&!b&&r.want(),!e||!a){s==null||s.rest();return}s??(s=Qs(Zs("projections/cirque-nocturne.mp4"))),document.hidden||s.run();const g=s.picture,m=g?Math.floor(g.currentTime*24):C;!g||m===C||(C=m,o.drawImage(g,0,0),!(!d&&!o.getImageData(180,200,120,120).data.some((i,u)=>u%4===0&&i>60))&&(d?d.source.update():t(d=f(ao.from(p,!0)))))},rest(){s==null||s.rest()},dispose(){n=!0,document.removeEventListener("visibilitychange",x),s==null||s.dispose(),d==null||d.destroy(!0)}}}const Ft=ea.length+12;function ir(){let t,s=0;return{draw({clock:d,still:b,event:C,rain:n,burn:f,dt:p},{walkers:o,patches:x,cars:r,flashes:e,headlamps:a}){if(e.clear(),C===void 0?t=void 0:(t===void 0||b)&&(t=d-C),t===void 0||d-t>ga)return s=0,{level:0,light:s,people:0};const g=d-t,m=(l,A)=>x.add(l,0,A,0,.46,.5,.62,0);let i=0,u=0,w=0;const y=b?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:wa(d,t);for(const l of y){r.add(l.x,0,l.z,l.turn,7,l.brake,0,f),x.add(l.x,0,l.z,l.turn,3.6,1.3,.8,0),a(l.x,l.z,l.turn,6.6,l.brake);for(const A of ya(l))i++,A.posing?w=1:w=Math.max(w,.5),o.add(A.x,A.z,A.turn,A.gone*4.4,A.seed,A.walking?.85:0,-A.wears,1.02),m(A.x,A.z)}return ea.forEach((l,A)=>{const S=ba(A,g);if(!S)return;const V=n>.15&&!l.camera&&Z(l.seed,21)<.5,H=l.camera&&!S.walking;i++;const N=S.walking||b?0:.06*Math.sin(d*1.7+l.seed);o.add(S.x,S.z,S.turn+N,S.walking?S.gone*4.4:Math.PI,l.seed,S.walking?1.3:0,V?1:H?-5:0,.92+.16*Z(l.seed,31)),m(S.x,S.z);const v=H&&!b?ka(A,d,w):0;v>.01&&(e.add(S.x+.4*Math.cos(S.turn),1.72,S.z-.4*Math.sin(S.turn),v,0,0,0,0),u+=v)}),s+=(Math.min(1,u*.3)-s)*Math.min(1,p*9),{level:b?1:za(g),light:s,people:i}},rest(){t=void 0}}}const Ot={x:po.door,z:Eo.kerb-2.4,r:8},nr=16,lr=36,$s={icecream:5,police:4.6,bike:2.2,wagon:6},cr={robber:0,police:1,robot:2,scoop:3},Ws=t=>1+Math.floor(Z(t,3)*3);function ur({surfaces:t,mesh:s,solid:d,thin:b,scene:C,ground:n,round:f}){const p=t(oa),o=(v,q,M=p)=>{const c=Ue(q);return{list:c,mesh:s(Bt(v,c),M,d)}},x=h0(),r=Rs.slice(0,4).map((v,q)=>o(x[q],[1,8,2,1][q])),e=o(p0(),1),a=o(v0(),1),g=o(m0(),1),m=o(g0(),2,t(x0)),i=[...r,e,a,g,m],u=(v,q,M)=>({list:v,mesh:s(uo(v),qe.from({gl:{vertex:q,fragment:M},resources:{scene:C}}),b)}),w=u(Ue(260),k0,b0),y=u(Ue(70),y0,w0),l=v=>{const q=new _t(f);return q.anchor.set(.5),q.blendMode="add",q.tint=ot(v),q.visible=!1,n.addChild(q),q},A=Array.from({length:12},()=>[l(16718370),l(2775807)]),S=Array.from({length:24},()=>l(16777215)),V=[...A.flat(),...S],H=(v,q,M,c,k)=>{v&&(v.visible=k>.01,v.position.set(q,M),v.width=v.height=c,v.alpha=Math.min(1,k))},N=()=>{for(const v of V)v.visible=!1};return{solids:i.map(v=>v.mesh),air:[w.mesh,y.mesh],reflection:y.mesh,draw(v,q,M,{walkers:c,patches:k,headlamps:U},P=-1,O=!1){for(const{list:T}of[...i,w,y])T.clear();N();const D=()=>{for(const{list:T,mesh:F}of[...i,w,y])T.send(F)},ee=v===void 0?Va(P):v>Se.t?Math.min(1,(v-Se.t)/4):0;if(ee>0)for(let T=0;T<14;T++){const F=(q*.19+T/14)%1;w.list.add(Se.x+(Z(T,91)-.5)*3+F*2,.2+F*5,Se.z+(Z(T,92)-.5)*3,.6+F*1.7,0,.17*ee*Math.sin(Math.PI*F),T+99,0)}if(v===void 0)return D(),0;Es(v).forEach(({kind:T,x:F,z:_,turn:$,brake:oe,beacon:we,seed:ne},We)=>{r[Rs.indexOf(T)].list.add(F,0,_,$,ne,oe,3,Math.max(.4,M)),k.add(F,0,_,$,$s[T]/2+.35,T==="bike"?.5:1.3,.8,0),U(F,_,$,$s[T],oe,.2);const ye=.5+.5*Math.sin((q*1.5+ne*.37)*Math.PI*2),Be=(we&&T!=="icecream"?.36:0)*(.25+.75*M),[pe,Lo]=A[We]??[];if(H(pe,F-1.5,_,21,Be*(1-ye)),H(Lo,F+1.5,_,21,Be*ye),v>ce.street+3&&v<ce.crash+2.5&&we&&oe>.5&&T!=="wagon")for(let Ge=0;Ge<5;Ge++){const Le=(q*.9+Ge*.2+ne*.13)%1;w.list.add(F-Math.cos($)*(1.6+Le),.4+Le*1.5,_+Math.sin($)*(1.6+Le),.5+1.7*Le,0,.26*(1-Le)*Math.min(1,ce.crash+2.5-v),ne+Ge,0)}});const Q=Ma(v);Q&&e.list.add(Q.x,Q.y,Q.z,Q.turn,1,0,6,Q.tip);const W=Sa(v);W&&(a.list.add(W.x,W.y-.38,W.z,W.turn,1,0,7,W.size),H(S[22],W.x,W.z,5,.1),k.add(W.x,0,W.z,0,.6*W.size,.6*W.size,.6,0));const ue=Ua(v);ue&&(g.list.add(ue.x,ue.y,ue.z,ue.turn,2,0,3,1),H(S[23],ue.x,ue.z,26,.4*M));let vo=0;for(const{who:T,x:F,y:_,z:$,turn:oe,pose:we,step:ne,pace:We,size:ye,seed:Be}of qa(v)){const pe=Math.round(_*10)*2+ye;vo++,T==="robot"?m.list.add(F,$,oe,ne,Be,We,-8-we*.1,pe):c.add(F,$,oe,ne,Be,We,T==="lady"?2:-(T==="police"?6:7)-we*.1,pe),k.add(F,0,$,0,T==="robot"?1:.5,T==="robot"?1:.5,_>3?.2:.65,0)}let ze=0;for(const{head:T,tail:F,side:_,heavy:$}of Pa(v)){if(_==="scoop"){w.list.add(...T,.3,0,1,Ws(T[2]-T[0]>0?1:2),1);continue}y.list.add(...T,$?.69:.34,...F,cr[_]+($?4:0));const oe=ze<14?S[ze++]:void 0;oe&&(oe.tint=ot(As[_]),H(oe,T[0],T[2],$?13:7,$?.6:.32))}Ca(Vs,v).forEach(({at:T,side:F,age:_})=>{F==="scoop"&&w.list.add(T[0],Math.max(.12,T[1]-_*_*5),T[2],.3+.12*Math.min(1,_*5),0,Math.min(1,(Ta-_)/2),Ws(T[0]*7),1)});for(const T of Ea(Vs,v,O)){const F=Aa[T.side];if(T.tail)y.list.add(...T.at,T.radius*1.4*Math.sqrt(T.power),...T.tail,F+8);else if(w.list.add(...T.at,T.radius,1,T.power,F,4),ze<22){const _=S[ze++];_.tint=ot(As[T.side]),H(_,T.at[0],T.at[2],T.radius*9,T.power*.72)}}const He=v-ce.crash;if(!O&&He>=0&&He<1.3){for(let T=0;T<18;T++){const F=(Z(T,113)-.5)*2.1+eo.turn,_=2+Z(T,114)*6,$=oe=>[eo.x-Math.cos(F)*oe*_,Math.max(.07,.2+oe*(2+Z(T,115)*3)-4.9*oe*oe),eo.z+Math.sin(F)*oe*_];y.list.add(...$(He),.09,...$(Math.max(0,He-.07)),10)}w.list.add(eo.x,.08,eo.z,1.8+He*5,0,.45*(1-He/1.3),41,3)}const Pe=v-Se.t;if(!O&&Pe>=0&&Pe<2.6)for(let T=0;T<22;T++){const F=T*2.4,_=Pe/2.6,$=(1-Math.exp(-Pe*3))*(1.5+Z(T,116)*3);w.list.add(Se.x+Math.cos(F)*$,Se.y+Pe*.8+Z(T,117),Se.z+Math.sin(F)*$,.44+$*.45,0,(1-_)*.36,T+113,5)}if(Pe>0&&v<ce.leaves+4)for(let T=0;T<44;T++){const F=Z(T,51)*6.28,_=1.2+5.4*Z(T,52),$=5+6*Z(T,53),oe=($+Math.sqrt($*$+2*9.8*Se.y))/9.8,we=Math.min(Pe,oe);w.list.add(Se.x+Math.cos(F)*_*we,Math.max(.1,Se.y+$*we-4.9*we*we),Se.z+Math.sin(F)*_*we,.15+.22*Z(T,54)*(Pe>oe?1.2:1),0,Math.min(1,(ce.leaves+4-v)/3),1,1)}return D(),vo},searched:v=>{const q=Es(v).find(({kind:M})=>M==="icecream");return q&&v<ce.over+8?{x:q.x+1.2*Math.sin(v*.7),z:q.z+1.2*Math.sin(v*.9+1)}:{x:eo.x-3+2*Math.sin(v*.5),z:eo.z+5}},rest:N}}const oo=192,dr=15;function fr(){const t=document.createElement("canvas");t.width=oo*2,t.height=oo*2+167;const s=t.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,t.width,t.height);const d=ao.from(t,!0);d.source.autoGenerateMipmaps=!0,d.source.style.mipmapFilter="linear";const b=Jo.map(()=>{}),C=Jo.map(()=>-1),n=Jo.map(()=>!1);let f=!1;const p=()=>{for(const x of b)x==null||x.rest()},o=()=>{document.hidden&&p()};return document.addEventListener("visibilitychange",o),{texture:d,ready:n,play(x){f=!0;let r=!1;Jo.forEach((e,a)=>{var w;if(!x.some(y=>y.clip===a&&y.level>0)){(w=b[a])==null||w.rest();return}const m=b[a]??(b[a]=Qs(Zs("signs/"+e+".mp4")));document.hidden||m.run(),m.broken&&(n[a]=!1,C[a]=-1);const i=m.picture,u=i?Math.floor(i.currentTime*dr):-1;!i||u===C[a]||(C[a]=u,e==="cirque"?(s.save(),s.translate(0,oo*2),La(s,i,i.videoWidth,i.videoHeight,t.width,167),s.restore()):s.drawImage(i,a%2*oo,Math.floor(a/2)*oo,oo,oo),n[a]=r=!0)}),r&&d.source.update()},rest(){f&&(f=!1,p())},dispose(){document.removeEventListener("visibilitychange",o);for(const x of b)x==null||x.dispose();d.destroy(!0)}}}const hr=`${ge}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,pr=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,vr=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,sa=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,mr=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${sa}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,xr=`#version 300 es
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
${sa}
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
}`,gr=`${ge}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,wr=`${ge}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,yr=`${ge}${ro}${ta}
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
  float avenue = step(a.x, ${so}.), side = step(a.y, ${Ao}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${so}. - a.x : ${Ao}. - a.y) : min(a.x - ${so}., a.y - ${Ao}.);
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
}`,br=`${ge}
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
}`,kr=`${ge}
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
}`,zr=`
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
`,Mr=`${ge}${ro}${ta}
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
${zr}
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
    vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${se.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${se.h}.);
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
}`,Sr=`${ge}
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
}`,qr=`${ge}${ro}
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
}`,Pr=`${ge}${ro}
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
}`,Cr=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,Tr=`${ge}${ro}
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
}`,Er=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,Ar=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],Vr=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],Ur=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],ke=(t,s=1)=>"rgb("+[16,8,0].map(d=>Math.min(255,Math.round((t>>d&255)*s))).join()+")",tt='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function Lr(t,s,d,b,C){const n='"Times New Roman",Times,"Liberation Serif",serif',f=se.wide,p=(o,x,r,e)=>{t.font=`700 ${r}px ${n}`,[...o].forEach((a,g)=>t.fillText(a,d+C/2+(g-(o.length-1)/2)*e/(o.length-1),b+x))};if(t.save(),t.beginPath(),t.rect(d,b,C,f),t.clip(),s){t.fillStyle="#000",t.fillRect(d,b,C,f),t.fillStyle="#ffe9cc",t.shadowColor="#ff5a28",t.shadowBlur=24;for(let o=0;o<2;o++)p("CIRQUE",38,58,290),p("NOCTURNE",126,112,650)}else{const o=t.createLinearGradient(0,b,0,b+f);o.addColorStop(0,"#e8cf9c"),o.addColorStop(.5,"#fff0cf"),o.addColorStop(1,"#dcbf88"),t.fillStyle=o,t.fillRect(d,b,C,f),t.fillStyle="#3a0d12",p("TONIGHT AT NINE",58,62,640),t.fillStyle="#a01226",t.font=`900 50px ${tt}`,t.fillText("今宵　夜のサーカス",d+C/2,b+138,C*.84)}t.restore()}function Rr(){var x;const t=se.w,s=se.h,d=t/Uo,b=se.tall,C=document.createElement("canvas");C.width=t,C.height=s;const n=C.getContext("2d");n.textAlign="center",n.textBaseline="middle",n.fillStyle="#08080c",n.fillRect(0,0,t,s);const f=(r,e,a=!1)=>{n.save(),n.lineJoin="round",n.shadowColor=ke(r),n.shadowBlur=26,n.strokeStyle=n.fillStyle=ke(r),n.lineWidth=7,e(),a&&n.fill(),n.stroke(),n.shadowBlur=0,n.strokeStyle="rgba(255,255,255,.72)",n.lineWidth=2,n.stroke(),n.restore()},p=(r,e,a,g,m,i)=>{n.save(),n.font=`900 ${g}px ${tt}`,n.fillStyle=m,i&&(n.shadowColor=i,n.shadowBlur=30,n.fillText(r,e,a)),n.fillText(r,e,a),n.restore()};for(let r=0;r<Uo;r++){const e=Yt[r%12],a=r*d,g=[...Ar[r]],m=r%3===0,i=Math.min(b*.84/g.length,d*.98),u=Math.min(i*.9,d*.72),w=b/2-i*(g.length-1)/2;if(n.save(),n.beginPath(),n.rect(a,0,d,b),n.clip(),m){const y=n.createLinearGradient(0,0,0,b);y.addColorStop(0,ke(e,.7)),y.addColorStop(.5,ke(e,.8)),y.addColorStop(1,ke(e,.55)),n.fillStyle=y,n.fillRect(a+8,8,d-16,b-16),n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=6,n.strokeRect(a+16,16,d-32,b-32)}else n.fillStyle=ke(e,.07),n.fillRect(a,0,d,b),f(e,()=>{n.beginPath(),n.roundRect(a+16,16,d-32,b-32,26)}),r%3===2&&f(Yt[(r+5)%12],()=>{n.beginPath(),n.roundRect(a+30,30,d-60,b-60,18)});g.forEach((y,l)=>p(y,a+d/2,w+l*i+u*.04,u,m?"#fffaf0":ke(e,1.35),m?void 0:ke(e))),n.restore()}for(let r=0;r<Y0;r++){if(r>15){Lr(n,r===16,r%3*t/3,b+Math.floor(r/3)*se.wide,t/3);continue}const e=((x=jt[r])==null?void 0:x.light)||6974064,a=t/3,g=se.wide,m=r%3*a,i=b+Math.floor(r/3)*g,u=Ur[r],w=Vr[r];n.save(),n.beginPath(),n.rect(m,i,a,g),n.clip();let y=ke(e,1.35),l=ke(e);if(u==="box"){const A=n.createLinearGradient(m,i,m+a,i);A.addColorStop(0,"#8d958a"),A.addColorStop(.5,"#aab0a2"),A.addColorStop(1,"#7d877a"),n.fillStyle=A,n.fillRect(m+5,i+5,a-10,g-10),n.fillStyle=ke(e,.7),n.fillRect(m+5,i+g-40,a-10,26),y=["#7a1414","#0c6a3c","#123a7a"][r%3],l=void 0}else if(u==="paint"||u==="dead")n.fillStyle=u==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][r%3],n.fillRect(m+5,i+5,a-10,g-10),n.strokeStyle=u==="dead"?"#5a574f":"#b98a3a",n.lineWidth=6,n.strokeRect(m+16,i+16,a-32,g-32),y=u==="dead"?"#8a867a":"#ffd98a",l=void 0;else if(n.fillStyle=ke(e,.06),n.fillRect(m,i,a,g),f(e,()=>{n.beginPath(),n.roundRect(m+18,i+18,a-36,g-36,u==="tube"?60:8)}),u==="bulbs")for(let A=0;A<34;A++){n.fillStyle=A%2?"#fff3b0":ke(e,1.3);for(const S of[32,g-32])n.beginPath(),n.arc(m+34+A*(a-68)/33,i+S,6,0,7),n.fill()}n.save(),n.translate(m+a/2,i+g*(u==="box"?.44:.52)),n.scale(Math.min(1,a*.86/(w.length*g*.5)),1),p(w,0,0,g*.56,y,l),n.restore(),n.globalCompositeOperation="multiply";for(let A=0;A<(u==="dead"?26:9);A++){const S=(A*7919+r*104729)%1e3/1e3,V=(A*3571+r*7307)%1e3/1e3,H=n.createLinearGradient(0,i,0,i+g*(.3+V*.7));H.addColorStop(0,`rgba(70,45,30,${.35+.4*V})`),H.addColorStop(1,"rgba(120,90,70,0)"),n.fillStyle=H,n.fillRect(m+S*a,i,5+V*20,g)}n.restore()}n.save(),n.font=`900 84px ${tt}`,n.textAlign="left",n.fillStyle="#fff";{const r="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";n.translate(0,se.ticker+50),n.scale(t/n.measureText(r).width,1),n.fillText(r,0,0)}n.restore();const o=ao.from(C);return o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update(),o}function Nr(){const t=document.createElement("canvas");t.width=1024,t.height=1536;const s=t.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.lineJoin="round";const d=(n,f,p,o,x,r=6,e=!1,a=tt)=>{s.save(),s.font=`${e?800:700} ${o}px ${a}`;const g=Math.min(1,x/s.measureText(n).width);s.translate(f,p),s.scale(g,1),s.shadowColor="#fff",s.shadowBlur=22,s.strokeStyle=s.fillStyle="rgba(255,255,255,.95)",s.lineWidth=r,e?s.fillText(n,0,0):(s.globalAlpha=.16,s.fillText(n,0,0),s.globalAlpha=1,s.strokeText(n,0,0)),s.restore()},b='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';d("I T O",512,118,200,880,9,!1,b),d("夜は、あなたのもの",512,250,62,900,2,!0),d("N A R U",512,418,190,900,9,!1,b),d("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((n,f)=>{const p=f*256+128,o=[...n],x=690/o.length;s.save(),s.shadowColor="#fff",s.shadowBlur=14,s.strokeStyle="rgba(255,255,255,.8)",s.lineWidth=4,s.strokeRect(p-104,816,208,704),s.lineWidth=1.5,s.strokeRect(p-92,828,184,680),s.restore(),o.forEach((r,e)=>d(r,p,824+x*(e+.5),Math.min(x*.92,158),170,5))});const C=ao.from(t);return C.source.autoGenerateMipmaps=!0,C.source.style.mipmapFilter="linear",C.source.maxAnisotropy=8,C.source.update(),C}const Kt=512,Fr=`${ge}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,Or=`${ge}${ro}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,Bs=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,Hr=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,Gr=`${ge}${ro}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${Vo.size}. / ${Kt}.), middle = vec2(${Vo.x}., ${Vo.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function Ir(t,s,d,b,C){const n=()=>fo.create({width:16,height:16,scaleMode:"linear",format:C}),f=n(),p=n(),o=fo.create({width:Kt,height:Kt,scaleMode:"nearest"}),x=new Dt({uPart:$t()}),r=(i,u,w)=>{const y=new Ve;return y.addChild(new Wt({geometry:s,shader:qe.from({gl:{vertex:i,fragment:u},resources:w})})),y},e=r(Fr,Or,d),a=r(Bs,Hr,{uReflect:b,part:x}),g=r(Bs,Gr,d);let m="";return{resources:{...d,uAir:f.source,uShade:o.source},wet:p.source,resize(i,u){f.resize(Math.round(i/8),Math.round(u/8)*4),p.resize(Math.round(i/4),Math.round(u/4)),x.uniforms.uPart.set([1/p.width,1/p.height])},hang(){t.render({container:e,target:f})},draw(){t.render({container:a,target:p})},sun(i){const u=Array.from(i).join();u!==m&&(m=u,d.scene.update(),t.render({container:g,target:o}))},refresh(){m=""},dispose(){for(const i of[e,a,g])i.destroy({children:!0});for(const i of[f,p,o])i.destroy(!0)}}}const Co=[-27,74,49],js=[1.5,0,-5],Ys=41,Ht=420,Ks=11,Gt=2600,et=64,To=66;function Br(t,s,d,b,C,n){const f=Qa(27),p=z0(sr(f),Co),o=!!t.gl.getExtension("EXT_color_buffer_float"),x=Ra(f,Ht,p.counters),r=Na(f),e=Rr(),a=M0();s.source.autoGenerateMipmaps=!0,s.source.style.mipmapFilter="linear",s.source.maxAnisotropy=8,s.source.update();for(const{source:z}of[d])z.autoGenerateMipmaps=!0,z.style.mipmapFilter="linear",z.update();const g=z=>fo.create({width:z,height:z,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),m={low:g(512),high:g(256),heights:g(512)},i=z=>{const L=new Ve,K=new Ve,I=z/Vo.size;return K.scale.set(I),K.position.set(78*I,122*I),L.addChild(K),{outer:L,inner:K}},u=i(512),w=i(256),y=(z,L,K=16777215)=>{const I=new _t(L);return I.anchor.set(.5),I.blendMode="add",I.tint=ot(K),z.addChild(I),I},l=p.lights.map(z=>{const L=y(z.high?w.inner:u.inner,a.round,z.colour);return L.position.set(z.x,z.z),L.width=L.height=z.r*2,{s:L,light:z}}),A=j0(Co),S=A.spills.map(z=>{const L=y(z.high?w.inner:u.inner,a.round,z.colour);return L.position.set(z.x,z.z),L.width=L.height=z.r*2,{s:L,spill:z}}),V=y(u.inner,a.round,15134463),H=y(u.inner,a.round,14543103),N=[16718370,2775807].map(z=>y(u.inner,a.round,z));H.position.set(Ot.x,Ot.z),H.width=H.height=Ot.r*2;const v=Array.from({length:et},()=>{const z=y(u.inner,a.beam,16773334);return z.anchor.set(0,.5),z}),q=Array.from({length:et},()=>y(u.inner,a.round,16719888)),M=Array.from({length:6},()=>[y(w.inner,a.round,16769716),y(u.inner,a.round,16769716)]),c=i(512);function k(){t.render({container:c.outer,target:m.heights,clearColor:[0,0,0,1]}),m.heights.source.updateMipmaps()}{const{inner:z}=c;for(const{x0:L,x1:K,z0:I,z1:Je,h:Qe}of p.blocks){const be=new _t(ao.WHITE);be.position.set(L,I),be.width=K-L,be.height=Je-I;const le=Math.round(Qe/Vo.tall*255);be.tint=le<<16|le<<8|le,z.addChild(be)}k()}const U=new Dt({uCamera:Fa(),uEye:Oe(Co),uFocus:Y(),uSun:Oe(),uSunColour:Oe(),uSkyColour:Oe(),uHaze:Vt(),uSignals:Vt(),uSize:$t(),uAhead:Oe(),uTime:Y(),uNight:Y(1),uWet:Y(),uSnow:Y(),uRain:Y(),uWind:Y(),uBlown:Y(),uFlash:Y(),uOpen:Y(1),uNeon:Y(1),uOffice:Y(),uHomes:Y(),uMirror:Y(1),uPuddles:Y(1),uFilms:Y(1),uFairy:Y(),uGrit:Y(.75),uHolo:Y(1),uNocturne:Y(1),uGala:Y(),uSpotFrom:Oe([0,30,0]),uSpotTo:Oe(),uSpot:Y(),uFilm:Oe(),uFilmClip:Oe(),uHoles:Y(),uHole:{value:new Float32Array(96),type:"vec4<f32>",size:24}}),P=U.uniforms,O=fo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),D=fo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),ee=new Oa({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),J=Ir(t,ee,{uLow:m.low.source,uHigh:m.high.source,uHeights:m.heights.source,scene:U},O.source,o?"rgba16float":"rgba8unorm"),Q=J.resources,W=new Us({colorTextures:[O.source],depth:!0}),ue=new Us({colorTextures:[D.source],depth:!0}),vo=[],{solid:ze,flipped:He,twoSided:Pe,thin:T}=S0(),F=(z,L,K)=>{const I=new Wt({geometry:z,shader:L,state:K});return I.boundsArea={x:0,y:0,width:1,height:1},vo.push(z,L),I},_=fr(),$=z=>qe.from({gl:{vertex:z,fragment:Mr},resources:{...Q,uSigns:e.source,uPosters:s.source,uReel:_.texture.source}}),oe=$(oa),we=F(Ut(p),$(Ns),ze),ne=Ue(Ht+p.guests.length+p.lurkers.length+Ft+Ha.length+nr),We=F(Bt(q0(),ne),$(U0),ze),ye=[...P0(),C0(),T0()].map(z=>{const L=Ue(et);return{list:L,mesh:F(Bt(z,L),oe,ze)}}),Be=F(Ut(ar()),qe.from({gl:{vertex:Ns,fragment:yr},resources:{...Q,uReflect:O.source,uSmear:J.wet}}),ze),pe=Ue(Ht+p.lurkers.length+et+Ft+lr),Lo=F(uo(pe),qe.from({gl:{vertex:hr,fragment:pr},resources:{scene:U}}),T),Ge=Ue(p.vents.length*Ks),Le=F(uo(Ge),qe.from({gl:{vertex:Sr,fragment:qr},resources:Q}),T);[...p.vents].sort((z,L)=>z.z-L.z).forEach((z,L)=>{for(let K=0;K<Ks;K++)Ge.add(z.x,z.y,z.z,z.size,L*17+K*1.37,z.rise,z.warm,z.rough?2:+z.market)}),Ge.send(Le);const st=Ue(Gt),Ro=F(uo(st,!1),qe.from({gl:{vertex:Pr,fragment:Cr},resources:Q}),T);for(let z=0;z<Gt;z++)st.add(f(),f(),f(),z%5<2?0:1,0,0,0,0);st.send(Ro);const at=Ue(90),No=F(uo(at,!1),qe.from({gl:{vertex:Tr,fragment:Er},resources:Q}),Pe);for(let z=0;z<90;z++)at.add(f(),f(),f(),f(),0,0,0,0);at.send(No);const rt=Ue(Ft),Xt=F(uo(rt,!1),qe.from({gl:{vertex:gr,fragment:wr},resources:{scene:U}}),T),Zt=ir(),es=Nr(),it=qe.from({gl:{vertex:br,fragment:kr},resources:{scene:U,uFaces:s.source,uHands:d.source,uChef:ao.EMPTY.source,uWords:es.source,uDancer:ao.EMPTY.source}}),os=F(Ut(A),it,T),Fo=new Ve;Fo.addChild(os);let nt=!1;const ts=It(async()=>{const{source:z}=await Xs("projections/lucky-kumo.webp");nt||(z.autoGenerateMipmaps=!0,z.style.mipmapFilter="linear",z.update(),it.resources.uChef=z,n())},z=>console.warn("Lucky Kumo is away from his drum",z));ts.want();let ss=!1;const lt=rr(({source:z})=>{it.resources.uDancer=z,ss=!0,n()}),je=ur({surfaces:$,mesh:F,solid:ze,thin:T,scene:U,ground:u.inner,round:a.round});let X,Ye=!1;const aa=Xa(),ra=It(async()=>{const{createStage:z}=await t0(async()=>{const{createStage:L}=await import("./stage-BajU7A8p.js");return{createStage:L}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url);nt||(X=z({renderer:t,lit:{...Q,scene:U},mirror:O.source,mesh:F,solid:ze,thin:T,ground:u.inner,round:a.round,changed:n}),Oo.push(...X.solids),mo.addChild(...X.solids,...X.sheets),ut.addChild(...X.floor),Ho.addChild(...X.air),n())},z=>console.warn("The heist could not be fetched",z)),Oo=[we,We,...ye.map(z=>z.mesh),...je.solids],ct=new Ve,mo=new Ve,ia=new Ve;mo.addChild(...Oo),ct.addChild(Be,No,Lo);const ut=new Ve,Ho=new Ve;Ho.addChild(Le,...je.air,Ro,Xt);const dt=new Dt({uPixel:$t(),uFinish:Vt([1,1,1,1]),uTime:Y(),uNight:Y(1),uRough:Y()}),Ke=fo.create({width:16,height:16,scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),as=(z,L={})=>{const K=new Wt({geometry:ee,shader:qe.from({gl:{vertex:vr,fragment:z},resources:{uScene:D.source,finish:dt,...L}})}),I=new Ve;return I.addChild(K),{sheet:K,root:I}},ft=as(mr),ht=as(xr,{uSpread:Ke.source}),{guests:na,lurkers:rs}=p;let j=0,pt=0,is=0,Go,Re=0,xo=!1,ns=-100,ls=-1,cs=0,go=!1;const wo=[0,0,0],la=Array.from({length:3},(z,L)=>({seed:L*53+5,y:21+L*4,x:[-3.5,3.5,-5,4.6][L],way:L%2?1:-1,pace:13+L*2.3}));let Ce,yo;const us=()=>Ls(yo)?{avenue:yo<Po.live+16?2:0,side:yo>Po.live+18&&yo<Po.live+30?2:0,walk:0,left:0}:Ce===void 0||Ce<To||!e0(Ce)&&Ce>ce.leaves?o0(j):{avenue:Ce>To+19&&Ce<ce.halts+40?2:0,side:Ce<To+15?2:0,walk:0,left:0},vt=(z,L,K)=>{j+=z;const I=us();r.step(z,I,L),x.step(z,I,K)};for(const z of x.people)z.shown=Z(z.seed,7)<.9;for(let z=0;z<530;z++)vt(.1,.8,.9);function Ne(z,L,K,I=!0){t.render({container:L,target:z,clear:I,clearColor:[...K,1]})}return{prepare({heist:z,wants:L}){return z?(X?(u0(),L("skins")&&X.dress()):ra.want(),!!X):!0},draw(z,L){var Ps,Cs,Ts;const{t:K,still:I,hour:Je,day:Qe,sunset:be,rain:le,snow:Ie,storm:io,sea:ds,mains:Xe,flash:ca,wants:te,state:Te,red:fs,pace:ua}=z,ve=1-Qe-be*.55,bo=Ia(Je),Ee=I||Go===void 0?0:Math.max(0,Math.min(.1,K-Go))*ua*(((Ps=z.director)==null?void 0:Ps.pace)??1);Go=K,is=0;const mt=Ka(Je)*(1-.22*le-.3*io)*.85+.15+(Je>7&&Je<18?.4:0),hs=Math.min(1.2,bo.traffic*Te.trafficLevel);this.prepare(z);const re=X&&((Cs=z.heist)==null?void 0:Cs.t),da=re!==void 0&&re<Po.street-32,xt=re===void 0?0:n0(re);Ye=l0(re),yo=re;const gt=Ya(Je),ae=z.chase,Io=Ye||Ls(re)||ae!==void 0&&ae>To&&ae<ce.leaves+7,ps=ae!==void 0&&Io&&Ee===0&&ae>To+20&&(Ce===void 0||ae-Ce>5),vs=Ye?re>Po.massacre?3:1:Ja(ae);Ce=ae;const wt=aa(Io,Ye,Ee);r.close(Io,ps||!!wt),x.alarm(vs);for(let h=wt?wt.short:ps?9:0;h>0;h-=.1)vt(.1,hs,mt);for(let h=Ee;h>0;h-=.034)vt(Math.min(.034,h),hs,mt);const _o=us(),ms=te("unifiedWind")?_a(K,io,le,Ie):.3+io*.7;pt=Math.floor(j/7200)>Math.floor((j-Ee)/7200)?0:pt+ms*Ee;const yt=ae===void 0||L?0:Za({t:ae-ce.street,length:ce.leaves+9-ce.street},9,7),xs=yt*yt*(3-2*yt),gs={eye:Co,rest:js,fov:Ys},{camera:ws="film",turn:ys}=z.director??{},bs=!L&&ys&&re!==void 0?W0(ws,re,ys):void 0,de=re===void 0||L?void 0:bs?{...bs,near:1,tilt:0}:ws==="home"?{...gs,near:0,tilt:0}:c0(d0,re,gs,I),{width:bt,height:Do}=(L==null?void 0:L.target)??t,no=(L==null?void 0:L.eye)??(de==null?void 0:de.eye)??Co,$o=(L==null?void 0:L.rest)??(de==null?void 0:de.rest)??js.map(h=>h*(1-xs)),ks=Te.lowPower||L?1:Do<1200?1.25:1,_e=Math.round(bt*ks),De=Math.round(Do*ks);(D.width!==_e||D.height!==De)&&(ue.resize(_e,De,1),W.resize(Math.round(_e/2),Math.round(De/2),1),Ke.resize(Math.round(_e/4),Math.round(De/4)),J.resize(_e,De)),ts.want(),P.uAhead.set(E0(P.uCamera,no,$o,(L==null?void 0:L.fov)??(de==null?void 0:de.fov)??Ys-11*xs,bt/Do,de==null?void 0:de.tilt)),P.uEye.set(no),P.uFocus=te("blur")&&!L?Math.hypot(no[0]-$o[0],de?no[1]-$o[1]:no[1],no[2]-$o[2]):0,P.uTime=j%7200,P.uNight=ve*(.15+.85*Xe),P.uWet=Math.max(te("puddles")?z.wet:z.wet*.5,le*.8),P.uPuddles=+te("puddles"),P.uRain=le,P.uSnow=Ie,P.uWind=ms,P.uBlown=pt,P.uFlash=Math.max(ca,re===void 0||I?0:f0(re))*+te("lightning"),P.uOpen=gt?1:0,P.uNeon=Te.neonLevel*(.35+.65*bo.neon)*1.15*(.03+.97*Xe),P.uOffice=bo.office*.8*Xe,P.uHomes=bo.homes*.72*Xe,P.uFilms=+(te("films")&&!I),P.uFairy=+z.festive;const Ae=P.uGrit=Te.grit,Wo=z.ads&&te("holoAds")?Te.neonLevel*(.22+.78*ve)*Xe:0;P.uHolo=Wo;const kt=+te("nocturne")*(1+.9*(1-ve))/(.22+.78*ve);lt.update(Wo*kt>.01,!I&&!Te.lowPower),P.uNocturne=ss?kt:0,P.uSignals.set(de&&de.near>.5?[9,9,9,0]:[_o.avenue,_o.side,_o.walk,_o.left]);const Bo=Math.max(le*.85,Ie*.7,io),zs=1-Bo,zt=(h,E,G)=>[0,1,2].map(B=>h[B]*(1-Qe-be)+E[B]*Qe+G[B]*be),jo=zt([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(h=>h*(1-.35*Bo)*(1+.25*Ie));P.uSkyColour.set(jo),P.uSun.set(A0(be>Qe?[-.72,.34,.52]:[-.52,.78,.36])),P.uSunColour.set(zt([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(h=>h*zs*zs));const Mt=(h,E)=>{if(fs>0)for(let G=0;G<3;G++)h[G]=h[G]+(E[G]-h[G])*fs};Mt(P.uSkyColour,[.15,.022,.026]),Mt(P.uSunColour,[.95,.075,.045]);const fa=te("haze")?Te.fogLevel:0;P.uHaze.set([...zt([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((h,E)=>h*(1+.3*Bo)+[.03,.034,.052][E]*ds*ve),(.0014-6e-4*Qe+.0026*le+.002*io+.0045*Ie+8e-4*be)*fa+.024*ds]),Mt(P.uHaze,[.085,.01,.012]);const St=z.ads&&te("films")&&!I&&!Te.lowPower&&Xe>.5,ko=Da(j).map(h=>({...h,level:St?h.level:0}));St?_.play(ko):_.rest(),ko.forEach((h,E)=>{const G=_.ready[h.clip]?h.level:0;wo[E]=St?wo[E]+Math.max(-Ee/.9,Math.min(Ee/.9,G-wo[E])):0}),P.uFilm.set(wo),P.uFilmClip.set([ko[0].clip,ko[1].clip,ko[2].clip]),cs=wo.filter(h=>h>0).length,P.uNeon*=1-.58*xt;const ha=P.uNeon,Ms=(.12+.88*ve)*(.04+.96*Xe);for(const{s:h,light:E}of l){if(E.rough){h.alpha=Ae>.12?E.power/Qo*(1+.3*Math.sin(j*11+E.x)+.2*Math.sin(j*17.3+E.z))*(.3+.7*ve):0;continue}if(E.pole){const G=.3*Ae,B=E.seed<G+.12*Ae;h.alpha=E.seed<G?0:Math.min(1,E.power*1.35/Qo*Ms)*(1-.22*Ae)*(1-.7*xt)*(B?.4+.5*+(Math.sin(j*29+E.seed*80)>-.2):1);continue}if(E.seed!==void 0&&!E.market&&E.seed*7.31%1<.17*Ae&&E.seed!==.5&&E.seed!==.3){h.alpha=0;continue}{const G=E.seed&&E.seed>.86&&!E.market?.75+.25*Math.sin(j*23+E.seed*90):1;h.alpha=Math.min(1,E.power*1.35/Qo*Ms*G*(E.market?+gt*(.94+.06*Math.sin(j*5+E.seed*60)):E.seed!==void 0?ha:1-.6*xt))}}for(const{s:h,spill:E}of S)h.alpha=Math.min(1,E.power/Qo*Wo*(E.theatre?kt:1)*(.92+.08*Math.sin(j*7+E.seed*60))*(E.seed>.88?.3+.5*+(Math.sin(j*3.1+E.seed*9)>.1):1));ne.clear(),pe.clear(),ye.forEach(h=>h.list.clear());let Yo=0;const pa=te("traffic"),fe=Math.max(ve,.5*be,.45*Bo)*1,qt=(h,E,G,B,ie,Ze=1)=>{const Me=v[Yo],Fe=q[Yo];if(!Me||!Fe)return;Yo++;const Et=Math.cos(G),At=-Math.sin(G);Me.visible=Fe.visible=fe>.02,Me.position.set(h+Et*B/2,E+At*B/2),Me.rotation=Math.atan2(At,Et),Me.width=17,Me.height=9.5,Me.alpha=.3*fe*Ze,Fe.position.set(h-Et*(B/2+.7),E-At*(B/2+.7)),Fe.width=Fe.height=5,Fe.alpha=(.05+.26*ie)*fe*Ze};if(pa)for(const h of r.fleet){if(h.away>0)continue;const{x:E,z:G,turn:B}=$a(h),ie=Wa[h.kind],Ze=h.kind===0&&Z(h.seed,9)<.42?1:h.kind===2?2:0;ye[h.kind].list.add(E,0,G,B,h.seed%997,h.brake,Ze,fe),pe.add(E,0,G,B,ie.long/2+.35,h.kind===3?.5:1.25,.8,0),qt(E,G,B,ie.long,h.brake,h.kind===3?.6:1),Ee&&h.v>6&&Math.abs(G)<4&&j-ns>15&&(ns=j,b(Math.sign(E)||1))}if(te("cars")&&!Io)for(const h of la){const E=((h.seed*37+j*h.pace)%330-90)*-h.way-60;ye[4].list.add(h.x+Math.sin(j*.3+h.seed)*.6,h.y+Math.sin(j*.5+h.seed)*.5,E,h.way>0?Math.PI/2:-Math.PI/2,h.seed,.7,0,Math.max(.4,fe))}const Ko=Math.floor(j/78),Ss=j-Ko*78,Pt=!Ye&&te("cars")&&Ae>.2&&(ae===void 0||ae<90)&&(I||Ss<26),zo=I?9:Ss;if(N.forEach(h=>h.visible=Pt),V.visible=Pt&&fe>.1,P.uSpot=0,Pt){const h=Ko%2?-1:1,E=h*(62-zo*5.6),G=-4+3*Math.sin(zo*.4),B=25+Math.sin(zo*.7),ie=G+11*Math.sin(zo*.83),Ze=E-h*12+7*Math.sin(zo*.57+1);ye[4].list.add(G,B,E,h>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,fe)),N.forEach((Me,Fe)=>{Me.position.set(G+(Fe?5:-5),E),Me.width=Me.height=26,Me.alpha=.28*fe*+((j*2.3+Fe*.5)%1>.5)}),V.position.set(ie,Ze),V.width=V.height=10,V.alpha=.62*fe,P.uSpotFrom.set([G,B-.3,E]),P.uSpotTo.set([ie,.1,Ze]),P.uSpot=fe,Ee&&ls!==Ko&&(ls=Ko,C(h>0?1:-1))}if(ae!==void 0&&ae>ce.street&&ae<ce.leaves+6&&fe>.1){const{x:h,z:E}=je.searched(ae),G=.13*fe*Math.min(1,ae-ce.street,ce.leaves+6-ae);V.visible=!0,V.position.set(h,E),V.width=V.height=14,V.alpha=G,P.uSpotFrom.set([-16,34,-20]),P.uSpotTo.set([h,.1,E]),P.uSpot=G}const lo=te("trains")&&bo.trains>.03?Ba(j):void 0;M.forEach(([h,E],G)=>{const B=lo?lo.way*(lo.along-G*18.2):999;if(h.visible=E.visible=Math.abs(B)<110&&ve>.05,!lo)return;const ie=lo.way>0?-38.8:-43.2;ye[5].list.add(B,10.6,ie,lo.way>0?0:Math.PI,G,0,5,fe),h.position.set(B,ie+3),E.position.set(B,ie+6),h.width=E.width=26,h.height=E.height=16,h.alpha=.16*ve,E.alpha=.06*ve}),P.uSunColour[0]>=.05&&J.sun(P.uSun),Re=0;for(const h of x.people){if(!h.shown||Z(h.seed,7)>mt||(Re++,!V0(P.uCamera,h.x,1,h.z,4)||Ye&&!da&&Math.abs(h.x)<17.5&&Math.abs(h.z)<13.5||i0(re,h.x,h.z)))continue;const E=h.task==="watch"&&h.v<.3?vs:0,G=E===1&&re===void 0&&Math.hypot(h.x,h.z)<27,B=E||h.task==="watch"?!1:le>.15?Z(h.seed,21)<.84:Ie>.4?Z(h.seed,21)<.3:!1,ie=.92+.17*Z(h.seed,31);ne.add(h.x,h.z,h.turn,h.phase,h.seed%997,h.v,E===2&&Z(h.seed,61)<.7?-9.4:G?-9.3:+B,ie),pe.add(h.x,0,h.z,h.turn,B?.62:.46,B?.62:.5,.62,0)}const Mo=Zt.draw({clock:j,still:I,event:te("gala")?(Ts=z.gala)==null?void 0:Ts.t:void 0,rain:le,burn:fe,dt:Ee},{walkers:ne,patches:pe,cars:ye[6].list,flashes:rt,headlamps:qt});Re+=Mo.people,P.uGala=Mo.level,x.close(Mo.level>0),H.alpha=.4*Mo.light,rt.send(Xt),Re+=je.draw(ae,j,fe,{walkers:ne,patches:pe,headlamps:qt},z.chaseAftermath,I),Re+=(X==null?void 0:X.draw(re,j,I,pe,te("lightning"),te("skins")))??0,P.uHoles=(X==null?void 0:X.missing)??0,X&&P.uHole.set(X.holes);for(let h=Yo;h<v.length;h++)v[h].visible=q[h].visible=!1;if(gt&&le<.3)for(const{x:h,y:E,z:G,turn:B,seed:ie}of na)Re++,ne.add(h,G,B+.12*Math.sin(j*.4+ie),Math.PI,ie,0,0,Math.floor(E)*20+1.4);if(le<.3)for(const{x:h,y:E,z:G,turn:B,seed:ie}of ja(j))Re++,ne.add(h,G,B,Math.PI,ie,0,0,E*20+.98);rs.forEach((h,E)=>{(E+.5)/rs.length>Ae*.95||le>.5&&E>24||(Re++,ne.add(h.x,h.z,h.turn+.1*Math.sin(j*.23+h.seed),Math.PI,h.seed,0,0,.98),pe.add(h.x,0,h.z,0,.5,.5,.6,0))}),ne.send(We),pe.send(Lo),ye.forEach(h=>h.list.send(h.mesh)),Le.visible=te("steam");const qs=Math.max(le,Ie)*Math.min(1,Te.fallLevel);Ro.visible=qs>.03&&!I,Ro.geometry.instanceCount=Math.max(1,Math.round(Gt*Math.min(1,qs*(Ie>le?1:.6+.4*io))));for(const[h,E]of[[u,m.low],[w,m.high]])t.render({container:h.outer,target:E,clearColor:[0,0,0,0]}),E.source.updateMipmaps();No.visible=Ae>.1,No.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*Ae))),os.visible=!L&&!Ye&&(Wo>.01||Mo.level>0);const{uHaze:Ct}=P,So=[Ct[0],Ct[1],Ct[2]],Tt=te("reflections")||P.uWet>.05,va=go&&!Tt;if(Tt){P.uMirror=-1,P.uSize.set([_e/2,De/2]),U.update();for(const h of Oo)h.state=He;Ne(W,mo,jo),Ne(W,Fo,jo,!1),je.reflection.visible&&!I&&Ne(W,je.reflection,jo,!1),O.source.updateMipmaps(),go=!0}else go&&(Ne(W,ia,[0,0,0]),O.source.updateMipmaps(),go=!1);(Tt||va)&&J.draw(),P.uMirror=1,P.uSize.set([_e,De]),U.update();for(const h of Oo)h.state=ze;J.hang(),X==null||X.shade(),Ne(ue,mo,So),Ne(ue,ct,So,!1),re!==void 0&&Ne(ue,ut,So,!1),Ne(ue,Fo,So,!1),Ne(ue,Ho,So,!1),D.source.updateMipmaps();const qo=dt.uniforms;qo.uPixel.set([1/_e,1/De]),qo.uFinish.set([Te.glowLevel*1.1,te("vignette")?.5:0,te("grain")?.03:0,1+.35*ve-.12*be]),qo.uTime=I?0:j%60,qo.uNight=ve,qo.uRough=Math.min(1,Ae*(.35+.65*ve)),dt.update(),ft.sheet.scale.set(Ke.width,Ke.height),t.render({container:ft.root,target:Ke}),ht.sheet.scale.set(bt,Do),t.render({container:ht.root,clear:!0,...L&&{target:L.target}}),xo=!0},refresh(){k(),J.refresh()},rest(){if(_.rest(),lt.rest(),Zt.rest(),je.rest(),Go=void 0,xo=!1,++is===Ga){for(const z of[ue,W])z.resize(16,16,1);Ke.resize(16,16),J.resize(64,64),go=!0}},snapshot:()=>({market:xo,marketPeople:xo?Re:0,marketFilms:xo?cs:0}),dispose(){nt=!0,X==null||X.dispose(),ut.destroy({children:!0}),_.dispose(),lt.dispose(),Fo.destroy({children:!0}),Ho.destroy({children:!0}),es.destroy(!0),mo.destroy({children:!0}),ct.destroy({children:!0});for(const{root:z}of[ft,ht])z.destroy({children:!0});J.dispose(),u.outer.destroy({children:!0}),c.outer.destroy({children:!0}),w.outer.destroy({children:!0}),new Set(vo).forEach(z=>z.destroy()),W.destroy(),ue.destroy(),O.destroy(!0),D.destroy(!0),Ke.destroy(!0),ee.destroy(),Object.values(m).forEach(z=>z.destroy(!0)),e.destroy(!0),a.round.destroy(!0),a.beam.destroy(!0)}}}export{Br as createStreet};
