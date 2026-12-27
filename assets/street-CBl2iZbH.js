const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./stage-BK2MV0ay.js","./index-CgHrMO5e.js","./index-DmXMYvNw.css","./blaze-C6OoFnj0.js","./view-CEXk6F6H.js","./lightning-fkf9H7eh.js","./vertices-DaEkvH0k.js","./wreck-CUQr0TL-.js"])))=>i.map(i=>d[i]);
import{bW as Hs,bX as me,bY as he,bZ as po,b_ as ao,b$ as Ao,c0 as To,h as Z,c1 as Gs,T as ro,o as Ft,bT as Os,c2 as Is,c3 as _s,c4 as sa,c5 as aa,c6 as ra,c7 as ia,c8 as na,c9 as la,ca as bs,a0 as ce,V as oo,cb as qe,B as ca,cc as ua,cd as da,ce as fa,cf as ha,cg as pa,Y as va,_ as ma,ah as ks,i as Se,S as Ht,ch as xa,ci as ga,cj as zs,ck as Yo,cl as wa,d as ho,U as Gt,H as Ot,b as Ee,a4 as It,cm as ya,cn as ba,F as Y,J as He,I as At,K as ka,aG as za,E as Ms,co as Ma,cp as qa,cq as Sa,cr as Pa,cs as Ca,ct as Ta,cu as Aa,cv as Ea,cw as Va,cx as Ua,cy as La,cz as Ra,c as Na,g as Fa,q as So,cA as Ha,cB as Ga,cC as Oa}from"./index-CgHrMO5e.js";import{p as Ia,q as qs,r as Ss,t as _a,v as Da,u as $a,A as Wa}from"./view-CEXk6F6H.js";import{a as Ba}from"./lightning-fkf9H7eh.js";import{A as Bt,M as R,w as Ds,g as ja,C as Ps,a as Ya,I as Ka,c as Ja,i as Qa,r as Xa,b as Ve,H as Xo,m as _t,d as fo,l as Za,q as e0,j as o0,k as t0,y as ge,E as io,J as $s,K as Eo,n as s0,N as a0,s as r0,o as Et,p as i0,v as n0,O as l0,P as c0,x as Cs,e as u0,u as d0,Q as Ko,R as f0,h as h0}from"./vertices-DaEkvH0k.js";const $e=5527647,jt=1776674,so={x:24.5,y:10.3,z:19.5};function p0(t){const s=[],b=[],P=[],E=[],c=[],m=[],h=(e,a)=>e+(a-e)*t(),o=e=>e[Math.floor(t()*e.length)],p=Bt();return{m:p,random:t,between:h,pick:o,forget:e=>{const a=[s,b,P,E,c,m],x=a.map(i=>i.length),v=p.mark();e(),p.back(v),a.forEach((i,u)=>{i.length=x[u]})},lights:s,vents:b,blocks:P,guests:E,lurkers:c,counters:m}}const xe={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9,dancer:10,sky:11};function v0(t){const s=Bt(),b=[],P=([m,h,o],p,r,e,a,x,v=0)=>{const i=t[0]-m,u=t[2]-o,g=Math.hypot(i,u),w=i/g,l=u/g,V=Math.cos(e),q=Math.sin(e),A=[l,0,-w],G=[-w*q,V,-l*q],N=[w*V,q,l*V],f=(M,z)=>[0,1,2].map(n=>[m,h,o][n]+A[n]*(M-.5)*p+G[n]*z*r+N[n]*v);for(let M=0;M<a;M++)for(let z=0;z<a;z++){const n=M/a,y=(M+1)/a,U=z/a,S=(z+1)/a,H=ee=>x[0]+(x[2]-x[0])*ee,D=ee=>x[1]+(x[3]-x[1])*ee;s.quad(f(n,U),f(y,U),f(y,S),f(n,S),[H(n),D(U),H(y),D(S)])}},E=[0,0,1,1],c=(m,h,o,p,r,e,a,x)=>s.use({kind:xe.beam,colour:a,seed:x}).turned([m,h,o],[[p,0],[(p+r)/2,e/2],[r,e]],28);c(38,.1,0,2.2,10,13,16730800,.11),s.use({kind:xe.face,colour:16734900,seed:.11,sway:4}),P([39.5,4,2],25.5,22.6,.5,40,E);for(let m=0;m<4;m++)s.use({kind:xe.word,colour:5955839,seed:.13,extra:m}),P([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],m*.22);b.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),c(-40,.1,0,1.6,6,9,4915160,.37),s.use({kind:xe.hand,colour:8060902,seed:.37,sway:3.5}),P([-40,2.4,0],24,24,.42,32,E);for(let m=0;m<4;m++)s.use({kind:xe.word,colour:16765024,seed:.41,extra:m}),P([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],m*.2);b.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),s.use({kind:xe.chef,colour:16756832,seed:.29,sway:1.6}),P([so.x,so.y+2.6,so.z],9.4,10.4,.38,24,E),c(so.x,so.y+2.55,so.z,1.6,3.4,5,16752704,.29);{const{x:m,y:h,z:o}=Hs,p=16730764;s.use({kind:xe.beam,colour:p,seed:.52,extra:1}).turned([m,h+.7,o],[[1.5,0],[3,6],[4.6,12]],28),s.use({kind:xe.dancer,colour:p,seed:.52}),P([m,h+2,o],11.45,14.5,.38,1,E),b.push({x:m,z:-6.5,r:17,colour:16723836,power:.8,seed:.52,theatre:!0},{x:m,z:-15,r:17,colour:16723836,power:.9,seed:.52,high:!0,theatre:!0});for(let r=0;r<4;r++)s.use({kind:xe.sky,colour:16770752,seed:r/4}).turned([0,0,0],[[1,0],[1,.5],[1,1]],20)}[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([m,h,o,p,r])=>{const e=[5810431,16730736,13623551,10119935][p];for(let a=0;a<5;a++)s.use({kind:xe.word,colour:e,seed:r,extra:a}),P([m,h,o],4.2,12.1,.3,1,[p/4,1,(p+1)/4,800/1536],a*.24);b.push({x:m,z:o+2,r:12,colour:e,power:.6,seed:r})});for(const m of[0,.5]){const p=[];for(let e=0;e<=30;e++){const a=e/30,x=4.6-a*8.6,v=1.25*Math.sin(Math.PI*Math.min(1,a*.93+.055)**.62)**.85+.05,i=v*1.08,u=v*.82;p.push(Array.from({length:17},(g,w)=>{const l=w/16*Math.PI*2;return[x,Math.cos(l)*i,Math.sin(l)*u]}))}s.use({kind:xe.koi,colour:16740400,seed:m});for(let e=0;e<30;e++)for(let a=0;a<16;a++)s.quad(p[e+1][a],p[e][a],p[e][a+1],p[e+1][a+1],[(e+1)/30,a/16,e/30,(a+1)/16]);s.use({kind:xe.fin,colour:16751200,seed:m});const r=(e,a,x,v)=>{for(let i=0;i<6;i++){const u=(g,w,l)=>[g[0]+(w[0]-g[0])*l,g[1]+(w[1]-g[1])*l,g[2]+(w[2]-g[2])*l];s.quad(u(e,a,i/6),u(e,a,(i+1)/6),u(v,x,(i+1)/6),u(v,x,i/6),[0,i/6,1,(i+1)/6])}};r([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),r([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),r([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const e of[-1,1])r([2.4,-.35,e*.75],[1.4,-.4,e*.8],[-.4,-.7,e*3],[1.3,-.6,e*3.1])}b.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let m=0;m<18;m++)for(const h of[-1,1])s.use({kind:xe.moth,colour:m%3?16765498:7012330,seed:m/18,extra:h}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return s.use({kind:xe.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...s.build(),spills:b}}const Vo=12,m0=18,se={w:2304,h:2048,tall:768,wide:192,ticker:1920},Dt=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],$t=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function x0({m:t,random:s,between:b,pick:P,lights:E,vents:c}){function m(e,a,x,v,i,u=Math.floor(s()*Vo)){const g=v*.25,w=s(),l=$t[u%12],V=u/Vo,q=[V,se.tall/se.h,V+1/Vo,0],A=3.1;t.use({colour:jt}).box([e,a,x],i==="z"?[g+.16,v+.16,.3]:[.3,v+.16,g+.16]),t.use({kind:R.sign,glow:A,seed:w}),i==="z"?t.quad([e-g/2,a-v/2,x+.17],[e+g/2,a-v/2,x+.17],[e+g/2,a+v/2,x+.17],[e-g/2,a+v/2,x+.17],q):t.quad([e-.17,a-v/2,x-g/2],[e-.17,a-v/2,x+g/2],[e-.17,a+v/2,x+g/2],[e-.17,a+v/2,x-g/2],q),E.push({x:i==="z"?e:e-2,z:i==="z"?x+2:x,r:v*1.05+1.5,colour:l,power:.36,high:!0,seed:w},{x:i==="z"?e:e-3,z:i==="z"?x+3:x,r:9,colour:l,power:.28*Math.max(.15,1-a/26),seed:w})}let h=[];const o=()=>{if(!h.length){h=Dt.map((e,a)=>a);for(let e=h.length-1;e>0;e--){const a=Math.floor(s()*(e+1));[h[e],h[a]]=[h[a],h[e]]}}return h.pop()};function p(e,a,x){const v=o(),i=Dt[v],u=s(),g=4.5,w=v>13,l=(f,M,z)=>a==="z"?[f,M,z]:[z,M,f];t.use({kind:R.shop,colour:i.light||3158840,seed:v+u*.98,glow:1,extra:g}).quad(e(0,0,.1),e(g,0,.1),e(g,3.45,.1),e(0,3.45,.1),[0,0,g,3.45]),t.use({colour:P([3813418,2830390,4861738,3095094]),seed:u}).box(e(-.12,1.9,.2),l(.26,3.8,.4)).box(e(g/2,3.52,.3),l(g+.2,.16,.6));const V=Math.floor(v/3),q=v%3/3,A=(se.tall+V*se.wide)/se.h,G=.22;if(t.use({kind:R.sign,glow:w?.12:2.5,seed:w?.5:u}).quad(e(.05,3.62,.34),e(g-.05,3.62,.34),e(g-.05,4.75,.34-G),e(.05,4.75,.34-G),[q,A+se.wide/se.h,q+1/3,A]),i.power){const[f,,M]=e(g/2,0,1.7);E.push({x:f,z:M,r:6.2,colour:i.light,power:i.power,seed:w?.5:u})}const N=(f,M,z,n)=>{for(let y=0;y<=f;y++)t.use({kind:R.lamp,colour:M[y%M.length],glow:5,extra:5,seed:y/6%1}).box(e(g*y/f,z,n),[.15,.15,.15])};if(v===0){for(let n=0;n<5;n++)t.use({kind:R.cloth,colour:9382430,sway:1,seed:s()}).quad(e(.5+n*.72,2.3,.55),e(1.16+n*.72,2.3,.55),e(1.16+n*.72,3.3,.5),e(.5+n*.72,3.3,.5));const[f,M,z]=e(g-.5,5.2,.7);c.push({x:f,y:M,z,size:1.7,rise:9,warm:1,market:!1}),t.use({colour:$e}).box([f,4.4,z],[.4,1.9,.4])}else if(v===1)N(14,[16765503,16727406,3528447],3.5,.65),N(14,[16727406,3528447,16765503],4.85,.3);else if(v===2)for(let f=0;f<3;f++)t.use({colour:16759088,kind:R.lamp,glow:1.6}).turned(e(.5+f%2*.5+(f===2?-.25:0),f===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(v===3||v===4){const f=v===3?16722474:2817930,M=e(g-.4,5.9,1);for(const z of[[1.7,.55],[.55,1.7]])t.use({kind:R.lamp,colour:f,glow:3.4,extra:v===3?6:0,seed:u}).box(M,a==="z"?[z[0],z[1],.3]:[.3,z[1],z[0]]);E.push({x:M[0],z:M[2],r:4.5,colour:f,power:.5,seed:u})}else if(v===6)for(let f=0;f<11;f++){const M=.4+f%4*.9+b(-.1,.1),z=Math.floor(f/4)*.72,n=e(M+(z?.3:0),z+.36,1.1+b(-.1,.15));t.use({colour:P([3878696,5592666,2500395]),seed:s()}).box(n,[.8,.68,.7],x);const y=(U,S)=>e(M+(z?.3:0)+U,z+.36+S,1.62);t.use({kind:R.shop,colour:8038655,seed:16+s()*.98,glow:1,extra:.6}).quad(y(-.3,-.22),y(.3,-.22),y(.3,.24),y(-.3,.24),[0,0,.6,.46])}else if(v===7){const f=e(g/2,6.6,1.2),M=1.25;for(let z=0;z<26;z++){const n=z/26*Math.PI*2,y=16*Math.sin(n)**3/16,U=(13*Math.cos(n)-5*Math.cos(2*n)-2*Math.cos(3*n)-Math.cos(4*n))/16;t.use({kind:R.lamp,colour:16726662,glow:5.5,extra:5,seed:z/13%1}).box(a==="z"?[f[0]+y*M,f[1]+U*M,f[2]]:[f[0],f[1]+U*M,f[2]+y*M],[.2,.2,.2])}E.push({x:f[0],z:f[2],r:6,colour:16726662,power:.7,seed:u})}else if(v===8)for(let f=0;f<6;f++)t.use({colour:12109e3,seed:s()}).box(e(.6+f%3*.95,.22+Math.floor(f/3)*.4,1),l(.85,.38,.6),0).use({kind:R.goods,colour:9417924,seed:s()*.9,glow:.5}).box(e(.6+f%3*.95,.43+Math.floor(f/3)*.4,1),l(.7,.06,.46));else if(v===12){const f=e(.35,1.5,.65);t.use({kind:R.lamp,colour:16777215,glow:2,extra:7}).turned(f,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([f[0],f[1]+1.5,f[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(v===13)for(let f=0;f<3;f++)t.use({colour:4863268}).box(e(1+f*1.2,.5,1),l(1,1,.5)).use({kind:R.goods,colour:P([9058858,3824250,10127962]),seed:s()*.9,glow:.3}).box(e(1+f*1.2,1.03,1),l(.9,.1,.42))}function r(e,a,x,v){t.use({kind:R.poster,glow:1.9,seed:v,extra:1}).quad(e,a,[a[0],a[1]+x,a[2]],[e[0],e[1]+x,e[2]],[0,1,1,0]);const i=-(a[2]-e[2]),u=a[0]-e[0],g=Math.hypot(i,u)||1;t.use({colour:$e});for(let w=0;w<=4;w++){const l=w/4;t.wire([e[0]+(a[0]-e[0])*l,e[1]-.3,e[2]+(a[2]-e[2])*l],[e[0]+(a[0]-e[0])*l-u/g*0,e[1]-1.6,e[2]+(a[2]-e[2])*l],.07)}E.push({x:(e[0]+a[0])/2-i/g*-4,z:(e[2]+a[2])/2+u/g*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:m,shopFront:p,poster:r}}const g0=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function w0(t){const{m:s,random:b,between:P,pick:E,forget:c,lights:m,vents:h,blocks:o,guests:p}=t,{hanging:r,shopFront:e,poster:a}=x0(t);function x(i,u,g,w,l,V){const q=u-i,A=w-g;s.use({kind:R.roof,colour:E([4934997,5722959,4147022,5917253]),seed:b()}).quad([i,l,w],[u,l,w],[u,l,g],[i,l,g],[0,0,q,A]),s.use({colour:6973290,seed:.3});for(const M of[g+.15,w-.15])s.box([(i+u)/2,l+.45,M],[q,.9,.3]);for(const M of[i+.15,u-.15])s.box([M,l+.45,(g+w)/2],[.3,.9,A-.6]);if(V)return;const G=i+q*P(.2,.8),N=g+2.6;s.use({colour:7828076,seed:.5}).box([G,l+1.4,N],[3.2,2.8,3.2]).use({colour:2830390}).box([G,l+1.1,N+1.62],[1,2.1,.06]),s.use({colour:16767392,glow:4,kind:R.lamp}).box([G,l+2.45,N+1.7],[.5,.16,.16]),m.push({x:G,z:N+2.6,r:3.6,colour:16761466,power:.5,high:!0});const f=Math.max(1,Math.floor(A/8));for(let M=0;M<f;M++){const z=g+A*(M+.62)/f,n=Math.floor(P(2,Math.min(7,q/2)));for(let y=0;y<n;y++){const U=i+1.6+y*1.75;if(U>u-1.4)break;s.use({colour:10132638,seed:b()}).box([U,l+.65,z],[1.35,1.1,1]),s.use({colour:1381914,extra:5,seed:b()}).turned([U,l+1.21,z],[[.44,0],[.42,.03],[.01,.03]],12)}s.use({colour:8093574}).box([i+q*.5,l+.22,z+1.1],[q*.8,.16,.16]).box([i+q*.5,l+.22,z+1.4],[q*.8,.1,.1])}if(b()<.55){const M=u-2.6,z=w-2.8;s.use({colour:10259316,seed:b()}).turned([M,l+1.5,z],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:$e});for(const[n,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.box([M+n*.85,l+.75,z+y*.85],[.12,1.5,.12])}if(b()<.6){const M=i+q*.3,z=g+A*.3,n=P(4,9);s.use({colour:$e}).wire([M,l,z],[M,l+n,z],.06),s.box([M,l+n/2,z],[.12,n,.12]).use({colour:16722464,kind:R.lamp,glow:5,seed:.77,extra:2}).box([M,l+n,z],[.28,.28,.28])}if(b()<.5){const M=g+A*.5,z=i+1.5,n=Math.min(u-1.5,z+7);s.use({colour:$e}).box([z,l+1.1,M],[.08,2.2,.08]).box([n,l+1.1,M],[.08,2.2,.08]).wire([z,l+2.1,M],[n,l+2.1,M],.025);for(let y=z+.5;y<n-.6;y+=.95)s.use({colour:E([14210248,9348792,12085852,13218410,5991306]),kind:R.cloth,sway:1,extra:3}).quad([y,l+1.05,M],[y+.7,l+1.05,M],[y+.7,l+2.1,M],[y,l+2.1,M]).quad([y+.7,l+1.05,M-.02],[y,l+1.05,M-.02],[y,l+2.1,M-.02],[y+.7,l+2.1,M-.02])}b()<.5&&h.push({x:i+q*.7,y:l+1.4,z:g+A*.4,size:1.6,rise:5,warm:.1,market:!1})}function v(i,u,g,w,l,V=Math.floor(b()*4),q=!0,A=0,G=!1){const N=b(),f=E(g0);o.push({x0:i,x1:u,z0:g,z1:w,h:l});const M=(z,n)=>{const y=Math.hypot(n[0]-z[0],n[2]-z[2]);s.use({kind:R.facade,colour:f,seed:V+N*.98,glow:q?1:0,extra:y}).quad([z[0],0,z[2]],[n[0],0,n[2]],[n[0],l,n[2]],[z[0],l,z[2]],[0,0,y,l])};if(M([i+A,0,w],[u,0,w]),M([i,0,g],[i,0,w-A]),A&&M([i,0,w-A],[i+A,0,w]),M([u,0,w],[u,0,g]),M([u,0,g],[i,0,g]),A?s.use({kind:R.roof,colour:4934997,seed:.4}).quad([i+A,l,w],[u,l,w],[u,l,g],[i+A,l,g],[0,0,9,9]).quad([i,l,w-A],[i+A,l,w],[i+A,l,g],[i,l,g],[0,0,9,9]):x(i,u,g,w,l,G),V===0)for(let z=7.2;z<l-2;z+=3.2)for(const[n,y,U,S]of[[i+1,w,u-1,w],[i,g+1,i,w-1]]){const H=y===S,D=H?U-n:S-y,ee=(n+U)/2,J=(y+S)/2;s.use({colour:f,seed:N}).box(H?[ee,z-.1,J+.6]:[ee-.6,z-.1,J],H?[D,.2,1.2]:[1.2,.2,D]),s.use({colour:9277588,seed:N}).box(H?[ee,z+.5,J+1.17]:[ee-1.17,z+.5,J],H?[D,1,.07]:[.07,1,D]);for(let Q=1.5;Q<D-1;Q+=P(2.4,6)){const W=H?[n+Q,z+.4,J+.7]:[ee-.7,z+.4,y+Q];b()<.5?s.use({colour:11053220}).box(W,[.8,.75,.8]):s.use({colour:E([13156528,9348792,12085852,5991306,13214282]),kind:R.cloth,sway:1,extra:3}).box([W[0],z+1.25,W[2]],H?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let z=4.4;z<l;z+=V===2?3.2:6.4)s.use({colour:f,seed:N}).box([(i+A+u)/2,z,w+.12],[u-i-A,.3,.3]).box([i-.12,z,(g+w-A)/2],[.3,.3,w-g-A]);if(q){if(l>14&&(w<0&&w>-30&&(r(i+A+1.3,P(9,l-7),w+1,P(6,9),"z"),u-i>12&&r(u-1.4,P(9,l-6),w+1,P(5,8),"z")),i>0))for(let z=g+2;z<w-A-1;z+=P(5,9))r(i-1.1,P(7.5,Math.min(l-5,22)),z,P(4,8),"x");if(w<0&&w>-30)for(let z=i+A+.2;z<u-4.4;z+=4.8)e((n,y,U)=>[z+n,y,w+U],"z",0);if(i>0&&i<20&&w>-30)for(let z=g+.3;z<w-A-4.4;z+=4.8)e((n,y,U)=>[i-U,y,z+n],"x",-Math.PI/2);if(l>12)for(let z=0;z<5;z++){const n=P(5.2,8.5),y=w+.22;s.use({colour:789777});let U=[i+A,n,y];for(let S=i+A+3;S<u;S+=3){const H=[S,n+P(-.35,.35),y];s.wire(U,H,.035),U=H}}s.use({colour:4014406,seed:N}).box([u-.5,l/2,w+.18],[.22,l,.22]).box([i-.18,l/2,w-A-.6],[.22,l,.22])}}v(me,34,-34,-he,31,1,!0,8);{const u=[me-.3,8,-he-8.1],g=[me+7.8,8,-he+.4];a(u,g,5.1,0),a([u[0],8+6.4,u[2]],[g[0],8+6.4,g[2]],5.1,3),a([u[0],8+12.8,u[2]],[g[0],8+12.8,g[2]],5.1,5)}v(35,50,-33,-he,22,0),v(51,66,-35,-he,28,2),v(67,90,-34,-he,19,3),v(me,33,-68,-48,26,3),v(34,56,-70,-48,38,1,!1),v(57,84,-70,-48,30,2,!1),v(me,36,-94,-69,40,2),v(37,66,-100,-72,48,1,!1),v(me,40,-150,-96,52,1,!1),c(()=>v(-32,-me,-33,-he,24,3)),v(-47,-33,-33,-he,32,0),v(-66,-48,-34,-he,21,2),v(-34,-me,-66,-48,34,1),v(-60,-35,-68,-48,26,0,!1),v(-38,-me,-94,-68,30,3),v(-70,-39,-98,-70,44,2,!1),v(-44,-me,-150,-97,46,1,!1),v(-31,-me,he,27,11,3,!1,0,!0),v(-46,-32,he,29,14.5,0,!1),v(-32,-me,28,46,9,2,!1),v(-70,-47,he,40,12,3,!1),v(me,32,he,26,8.5,3,!0,0,!0),v(33,47,he,28,13,0),v(48,70,he,30,10,2),v(me,38,27,46,12,2);{s.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const V of[-29.5,-18.5])for(const q of[19,26])s.use({colour:3812386}).box([V,11+1.6,q],[.14,3.2,.14]);for(let V=0;V<=4;V++){const q=19+7*V/4;for(let A=0;A<=12;A++){const G=A/12,N=.55*Math.sin(G*Math.PI);s.use({colour:16758629,glow:5,kind:R.lamp,seed:b(),sway:.4}).turned([-29.5+(-18.5- -29.5)*G,11+3.05-N,q],[[.02,0],[.1,.08],[.02,.17]],6)}s.use({colour:jt}).wire([-29.5,11+3.2,q],[(-29.5+-18.5)/2,11+2.68,q],.015).wire([(-29.5+-18.5)/2,11+2.68,q],[-18.5,11+3.2,q],.015)}for(let V=0;V<6;V++){const q=-27.9+V%3*3.9,A=19+1.8+Math.floor(V/3)*3.4;s.use({colour:9067064}).turned([q,11+.8,A],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([q,11+.5,A],[.1,.7,.1]);for(const G of[-1,1])s.use({colour:3025452}).box([q+G*.85,11+.45,A],[.42,.5,.42]);for(const G of[-1,1])b()<.8&&p.push({x:q+G*.8,y:11+.2,z:A+P(-.3,.3),turn:G>0?Math.PI:0,seed:Math.floor(b()*900)});s.use({colour:16765066,glow:4,kind:R.lamp}).box([q,11+.95,A],[.1,.14,.1])}m.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function y0({m:t,random:s,between:b,pick:P,lights:E}){{t.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),t.use({colour:10264485,kind:R.gloss});for(const o of[-2.9,-1.5,1.5,2.9])t.box([0,10.4+.12,-41+o],[260,.12,.1]);for(let o=-96;o<=96;o+=16)t.use({colour:7171955,seed:.6}).box([o,10.4/2-.5,-41],[1.7,10.4-1,2.4]),t.use({colour:$e}).box([o+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([o+8,10.4+5,-41],[.14,.14,8.6]);for(let o=-14;o<=14;o+=7)t.use({colour:16769712,glow:4,kind:R.lamp}).box([o,10.4-1.32,-41+3.6],[1.6,.1,.2]),E.push({x:o,z:-39,r:7,colour:16765338,power:.6})}const c=(m,h,o,p,r=!0)=>{const e=s();t.use({colour:3948614}).box([m,3.6,h],[.16,7.2,.16]).box([m+o*.9,7.15,h+p*.9],[Math.abs(o)*1.9+.1,.1,Math.abs(p)*1.9+.1]),t.use({colour:r?16767400:13624575,glow:6,kind:R.lamp,extra:8,seed:e}).box([m+o*1.6,7.05,h+p*1.6],[Math.abs(o)*.7+.28,.09,Math.abs(p)*.7+.28]),E.push({x:m+o*2,z:h+p*2,r:11,colour:r?16763276:11850495,power:.62,seed:e,pole:!0})};for(const m of[-84,-66,-50,-30,-18,18,30,42])for(const h of[-1,1])c(h*(ao+.5),m,-h,0);for(const m of[-60,-44,-28,28,44,60])for(const h of[-1,1])c(m,h*(Ao+.4),0,-h,!1);for(const[m,h]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const o=m*(ao+.7),p=h*(Ao+.7);t.use({colour:3159098}).box([o,3,p],[.18,6,.18]).box([o-m*1.8,5.9,p],[3.6,.12,.12]).box([o,5.4,p-h*1.2],[.12,.12,2.4]),t.use({colour:1316378}).box([o-m*3,5.9,p],[1.35,.46,.3]).box([o,5.4,p-h*2.1],[.3,.46,1.35]).box([o,2.9,p],[.4,.8,.4]),E.push({x:m*5.5,z:h*4.6,r:13,colour:16767144,power:.62});for(let r=0;r<3;r++)t.use({kind:R.lamp,colour:[2490288,16758058,16723748][r],glow:7,extra:10+r}).box([o-m*3+(r-1)*.42,6,p],[.34,.36,.36]),t.use({kind:R.lamp,colour:[2490288,16758058,16723748][r],glow:7,extra:13+r}).box([o,5.5,p-h*2.1+(r-1)*.42],[.36,.36,.34]);for(let r=0;r<2;r++)t.use({kind:R.lamp,colour:[2490288,16723748][r],glow:7,extra:16+r}).box([o,2.7+r*.36,p],[.44,.3,.44])}t.use({colour:789777});for(const m of[18,-18])for(let h=0;h<3;h++){let o=[m,8.4+h*.5,46];for(const p of[30,14,-14,-30]){const r=[m,8.4+h*.5,p],e=[m,7.8+h*.5,(o[2]+p)/2];t.wire(o,e,.03).wire(e,r,.03),o=r}}for(const m of[-90,-78,-60,-26,24,36])for(const h of[-1,1]){const o=h*(ao+1.3),p=b(4.2,5.6);t.use({colour:3877922}).box([o,p*.35,m],[.24,p*.7,.24]).use({colour:2762274}).box([o,.06,m],[1.5,.1,1.5]);for(let r=0;r<9;r++){const e=r*2.4,a=b(.2,1.1),x=b(.75,1.25);t.use({kind:R.leaf,colour:P([5008188,6060606,4020794]),seed:s(),sway:.7}).turned([o+Math.cos(e)*a,p*.6+b(0,1.6),m+Math.sin(e)*a],[[.05,-x],[x*.8,-x*.55],[x,0],[x*.75,x*.55],[.03,x*.95]],7)}}}function b0({m:t,random:s,between:b,pick:P,lights:E,vents:c,lurkers:m}){for(const[o,p,r]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let e=0;e<2;e++){const a=o+(r?0:e*1.15),x=p+(r?e*1.15:0);t.use({colour:e?13225684:11545130}).box([a,.95,x],[1.05,1.9,.8]).use({colour:e?12576511:16773336,glow:3,kind:R.goods,seed:40+e}).quad([a-.45,.7,x+.42],[a+.45,.7,x+.42],[a+.45,1.75,x+.42],[a-.45,1.75,x+.42],[0,0,2.4,1.6]),E.push({x:a,z:x+1.3,r:3.6,colour:14085375,power:.7})}for(let o=0;o<14;o++){const p=(o%2?1:-1)*(ao+.9),r=o<7?-36+o*.75:20+o*.75;t.use({colour:P([10104880,3359311,11580600])}).box([p,.55,r],[1.5,.06,.06]).use({colour:1118742});for(const e of[-.55,.55])t.box([p+e,.33,r],[.62,.62,.05])}for(const[o,p]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])c.push({x:o,y:.1,z:p,size:2,rise:8,warm:0,market:!1});const h=(o,p)=>{for(let r=0;r<7;r++){const e=b(.28,.55);t.use({colour:P([1052948,1381916,1845794,2302762]),kind:r%3?R.gloss:R.plain,extra:24,seed:s()}).turned([o+b(-.9,.9),0,p+b(-.5,.5)],[[e*.8,0],[e,e*.4],[e*.8,e],[e*.2,e*1.3],[.08,e*1.6]],7)}for(let r=0;r<3;r++)t.use({colour:P([8018741,7033142]),extra:24,seed:s()}).box([o+b(-1.2,1.2),.2,p+b(-.7,.7)],[b(.5,.9),.4,b(.4,.7)],s()*3)};for(const[o,p]of[[-35.8,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])h(o,p);for(const[o,p]of[[33.2,-10.4],[-37.4,-10.2],[13.2,28.6],[-13,35]]){t.use({colour:4860956,extra:24,seed:.1}).turned([o,0,p],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),t.use({kind:R.lamp,colour:16742944,glow:9,extra:9,seed:s()}).turned([o,.8,p],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),E.push({x:o,z:p,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),c.push({x:o,y:1.6,z:p,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let r=0;r<4;r++){const e=r*1.7+s(),a=b(1,1.4);m.push({x:o+Math.cos(e)*a,y:0,z:p+Math.sin(e)*a,turn:Math.PI-e+Math.PI*2,seed:Math.floor(s()*900)})}}for(let o=0;o<26;o++){const p=o%2,r=p?b(19,68):b(-60,-19),e={x:r,y:0,z:-12.35,turn:-Math.PI/2+b(-.7,.7),seed:Math.floor(s()*900)};(r>0||r<po.x0-1)&&m.push(e)}for(const[o,p]of[[-35.2,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])c.push({x:o,y:.2,z:p,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:o,y:p,z:r}=so;for(const[e,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.use({colour:2829876}).box([o+e*2,p-.9,r+a*2],[.3,1.8,.3]).wire([o+e*2,p-1.8,r+a*2],[o-e*2,p,r+a*2],.05);t.use({colour:1921352,kind:R.gloss,extra:3}).turned([o,p,r],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([o,p+2,r],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),t.use({kind:R.ticker,colour:16753962,glow:5}).turned([o,p+.4,r],[[3.62,0],[3.62,1.6]],48),t.use({kind:R.lamp,colour:16760944,glow:3,extra:0}).turned([o,p+2.5,r],[[1.9,0],[1.9,.08],[1.6,.1]],30),E.push({x:o-3,z:r+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function k0({m:t,random:s,between:b,pick:P,forget:E,lights:c,vents:m,counters:h}){function o(e,a,x,v,i){const u={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[v],g=Math.cos(u),w=Math.sin(u),l=(N,f,M)=>[e+N*g+M*w,f,a-N*w+M*g],V=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][i%7],q=x/2;t.use({colour:5914412,seed:.2}).box(l(0,.5,.55),[x*.94,1,.7],u).use({colour:3352095}).box(l(0,.9,-.95),[x*.94,1.8,.16],u);for(const N of[-q,q])for(const f of[-1,1])t.use({colour:2893346}).box(l(N*.97,1.3,f),[.09,2.6,.09],u);t.use({kind:R.goods,colour:P([14251819,13187374,14201404,9416255,14727562]),seed:i+s()*.9,glow:.7}).quad(l(-q*.92,1.03,.88),l(q*.92,1.03,.88),l(q*.92,1.03,.22),l(-q*.92,1.03,.22),[0,0,x,.66]),t.use({kind:R.cloth,colour:V,seed:s(),sway:.35,extra:1}).quad(l(-q*1.06,2.35,1.5),l(q*1.06,2.35,1.5),l(q*1.06,3.02,0),l(-q*1.06,3.02,0),[0,0,x,1]).quad(l(q*1.06,2.5,-1.25),l(-q*1.06,2.5,-1.25),l(-q*1.06,3.02,0),l(q*1.06,3.02,0),[0,0,x,1]),t.use({kind:R.cloth,colour:V,seed:s(),sway:1,extra:1}).quad(l(-q*1.06,1.98,1.52),l(q*1.06,1.98,1.52),l(q*1.06,2.36,1.5),l(-q*1.06,2.36,1.5),[0,0,x,.3]),t.use({colour:16764810,glow:6,kind:R.lamp,extra:3,seed:s()}).box(l(0,2.2,.75),[x*.7,.07,.09],u);for(const N of[-q,q])t.use({colour:i%3?16730662:16756816,glow:3.6,kind:R.lamp,extra:3,seed:s(),sway:1}).turned(l(N*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[A,,G]=l(0,0,1.3);if(c.push({x:A,z:G,r:5.2,colour:i%3?16751178:16757860,power:1.5,market:!0,seed:s()}),i%2===0){const[N,,f]=l(b(-q*.5,q*.5),0,.4);m.push({x:N,y:1.6,z:f,size:1.5,rise:8,warm:1,market:!0}),t.use({colour:16734748,glow:3.4,kind:R.lamp,extra:4,seed:s()}).box([N,1.06,f],[.7,.06,.4],u)}for(let N=0;N<3;N++)if(s()<.6){const f=l(-q*.7+N*q*.7,.24,1.75);t.use({colour:P([11549230,3108782,13676608])}).turned([f[0],0,f[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const N=l(q+.55,.3,-.5);t.use({colour:P([8018741,4156298])}).box(N,[.7,.6,.5],u+b(-.3,.3)).use({colour:P([13187374,9416255,14251819]),kind:R.goods,seed:s()}).box([N[0],.62,N[2]],[.58,.08,.4],u)}for(const N of[-.3,.3]){const[f,,M]=l(N*x,0,2.2);h.push([f,M,u+Math.PI/2+Math.PI])}}const p=e=>e();let r=0;for(let e=-20;e>-37;e-=5)e<-28&&o(15.2,e,3.9,"left",r),o(-15.2,e,3.9,"right",r++);for(let e=17;e<42;e+=5)r++,e%3===1&&o(13.6,e,3.9,"left",r),o(-15.2,e,3.9,"right",r++);for(let e=22;e<62;e+=5.2)r++,r%3===0&&o(e,-9.9,4.1,"near",r),o(e+1.4,11.6,4.1,"far",r++);for(let e=-22;e>-62;e-=5.2)r++,r%3===0&&(e>po.x0-2.5?E:p)(()=>o(e,-9.9,4.1,"near",r)),o(e-1,11.6,4.1,"far",r++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){t.use({colour:jt});const a=+(e>po.x0&&e<po.x1);for(let x=a;x<8;x++){const v=g=>6.6-1.5*Math.sin(g*Math.PI),i=x/8,u=(x+1)/8;t.wire([e,v(i),-12.5+25*i],[e,v(u),-12.5+25*u],.02)}for(let x=1;x<12;x++){const v=x/12,i=-12.5+25*v;(x<=a?E:p)(()=>t.use({colour:(x+Math.round(e))%3?16732456:16759648,glow:3.4,kind:R.lamp,extra:3,seed:s(),sway:1}).turned([e,6-1.5*Math.sin(v*Math.PI),i],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9))}c.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}}const z0=7628634,uo=9865329,Jo=9070132,Ts=16760424,As=16751164,Vt=16732030,Es=27;function M0({m:t,lights:s,vents:b,blocks:P}){const{x0:E,x1:c,z0:m,z1:h,door:o}=po,p=8,r=h-5.5,e=(n=z0,y=.4)=>t.use({colour:n,seed:y}),a=(n,y,U=1.5,S=Ts)=>t.use({kind:R.lamp,colour:S,glow:U}).box(n,y);P.push({x0:E,x1:c,z0:m,z1:r,h:14.5},{x0:E,x1:c,z0:r,z1:h,h:15.5},{x0:o-4.7,x1:o+4.7,z0:r,z1:h,h:18.5},{x0:E+2,x1:c-2,z0:m,z1:m+5,h:19.5});const x=(n,y,U,S,H,D,ee=As)=>{t.use({colour:1511951,seed:.1}).box([n,(y+U)/2,H],[S+.08,U-y,.1]);for(let J=y+D/2,Q=0;J<U;J+=D,Q++){const W=Z(Math.round(n*100),Q);t.use({kind:R.lamp,colour:ee,glow:W<.14?.05:.22+.42*W*(1.25-.5*(J-y)/(U-y))}).box([n,J,H+.05],[S,D-.13,.06])}},v=[[p,15.5,0],[4.7,18.5,.45],[2.5,21,.9]];for(const[n,y,U]of v){const S=5.5+U,H=h+U-S/2;e().box([o,y/2,H],[n*2,y,S]),e(uo,.7).box([o,y+.2,H+.1],[n*2+.5,.4,S+.3]).box([o,y-1,H+.08],[n*2+.16,.22,S+.1]),t.use({colour:4867648,kind:R.roof,seed:.3}).quad([o-n+.4,y+.42,h+U-.3],[o+n-.4,y+.42,h+U-.3],[o+n-.4,y+.42,r+.4],[o-n+.4,y+.42,r+.4],[0,0,n*2,5]),a([o,y+.06,h+U+.3],[n*2+.5,.09,.08])}for(const n of[-1,1]){for(let y=0;y<4;y++){const U=o+n*(4.95+y*1);e(uo,.6).box([U,10.6,h+.28],[.26,10.4,.56]).box([U,15.95,h+.28],[.34,.5,.66]),y!==3&&x(U+n*.5,7.2,14.4,.5,h+.03,1.2)}for(const y of[2.75,4.45])e(uo,.6).box([o+n*y,12.6,h+.75],[.3,13,.6]).box([o+n*y,19.3,h+.75],[.4,.6,.7]);x(o+n*3.6,7.4,16.8,.9,h+.48,1.34),s.push({x:o+n*6.2,z:h+1.6,r:7,colour:16754002,power:.8,high:!0}),t.use({colour:Jo,kind:R.gloss}).box([o+n*7.1,2,h+.1],[1.5,2.5,.2]),t.use({kind:R.lamp,colour:Vt,glow:.5}).box([o+n*7.1,2,h+.2],[1.2,2.2,.06])}for(let n=-2;n<=2;n++)x(o+n*.74,7.6,18.2-Math.abs(n)*1.1,.58,h+.93,.9+Math.abs(n)*.22,n?Math.abs(n)>1?12868138:As:Vt),e(uo,.6).box([o+n*.74+.37,12.6-Math.abs(n)*.4,h+1],[.1,10.6,.2]);for(let n=-4;n<=4;n++){const y=n*.3,U=2.3-Math.abs(n)*.16,S=(H,D)=>[o+Math.sin(y)*H+Math.cos(y)*D,21.4+Math.cos(y)*H,h+.7];t.use({kind:R.lamp,colour:Ts,glow:2.8}).quad(S(.5,-.07),S(.5,.07),S(U,.11),S(U,-.11)).quad(S(.5,.07),S(.5,-.07),S(U,-.11),S(U,.11))}s.push({x:o,z:h+2.4,r:8,colour:16747104,power:.6,high:!0});const i=6.4,u=h+3.2,g=4.2,w=5.7,l=n=>n/3,V=(se.tall+5*se.wide)/se.h,q=se.wide/se.h;t.use({colour:3807774,seed:.2}).box([o,(g+w)/2,h+1.6],[i*2,w-g,3.2]).use({colour:Jo,kind:R.gloss}).box([o,w+.06,h+1.62],[i*2+.3,.14,3.4]).box([o,g-.04,h+1.62],[i*2+.3,.1,3.4]),t.use({kind:R.sign,glow:.8,seed:.5}).quad([o-5.9,g+.28,u+.03],[o+5.9,g+.28,u+.03],[o+5.9,w-.24,u+.03],[o-5.9,w-.24,u+.03],[l(2),V+q*.54,1,V+q*.06]);for(let n=0;n<=32;n++)for(const y of[g+.1,w-.06])t.use({kind:R.lamp,colour:16768922,glow:5,extra:5,seed:n/4%1}).box([o-i+n*i/16,y,u+.1],[.16,.16,.14]);for(const n of[-1,1])for(let y=0;y<8;y++)t.use({kind:R.lamp,colour:16768922,glow:5,extra:5,seed:y/4%1}).box([o+n*(i+.06),w-.06,u-y*.42],[.14,.16,.16]);t.use({kind:R.sign,glow:2.5,seed:.5}).quad([o-5.6,w+.25,u-.35],[o+5.6,w+.25,u-.35],[o+5.6,w+2.7,u-1.35],[o-5.6,w+2.7,u-1.35],[l(1),V+q,l(2),V]),t.use({colour:$e});for(const n of[-4.5,-1.5,1.5,4.5])t.wire([o+n,w+.1,u-1.7],[o+n,w+2.2,u-1.25],.05);for(let n=-3;n<=3;n++)t.use({kind:R.lamp,colour:16761468,glow:1.7}).box([o+n*1.5,1.5,h+.04],[1.24,2.9,.1]),t.use({colour:Jo,kind:R.gloss}).box([o+n*1.5+.75,1.6,h+.12],[.18,3.2,.24]);for(const n of[-1,1])t.use({colour:uo,seed:.5}).turned([o+n*5.6,0,u-.5],[[.42,0],[.42,.3],[.3,.42],[.26,4],[.4,4.2]],14),s.push({x:o+n*3.4,z:u-.6,r:6.5,colour:16761468,power:1});s.push({x:o,z:-7.6,r:8,colour:16758904,power:.9}),t.use({colour:5376018,seed:.35}).box([o,.05,(h+To.kerb)/2],[To.half*2,.08,To.kerb-h]).box([o-3.35,.045,To.kerb-.7],[3.4,.08,1.4]);const A=n=>n.forEach(([y,U],S)=>{t.use({colour:14263361,kind:R.gloss,extra:Es}).turned([y,0,U],[[.17,0],[.15,.05],[.04,.07],[.04,.92],[.08,.96],[.01,1.04]],8);const H=n[S+1];if(!H)return;const D=[(y+H[0])/2,.62,(U+H[1])/2];t.use({colour:11735594,extra:Es}).wire([y,.9,U],D,.035).wire(D,[H[0],.9,H[1]],.035)});A([[o+2,-12.3],[o+2,-10.8],[o+2,-9.3],[o+2,-7.6]]),A([[o-2,-12.3],[o-2,-10.8],[o-2,-9.1],[o-3.6,-9.1],[o-5.2,-9.1]]);const G=10,N=m+5,f=13.2,M=2.6,z=(n,y=0)=>{const U=(n/G-.5)*2;return[o+U*(p-.2),f+M*Math.cos(U*Math.PI/2)+y]};e(8746851).box([o,f/2,(N+r)/2],[p*2,f,r-N]);for(let n=0;n<G;n++){const[y,U]=z(n),[S,H]=z(n+1);t.use({colour:n%2?4157282:3629911,seed:.3+n*.05}).quad([y,U,r],[S,H,r],[S,H,N],[y,U,N]);for(let D=N+.2;D<r;D+=2.4){const[ee,J]=z(n,.07),[Q,W]=z(n+1,.07);t.use({colour:Jo,kind:R.gloss}).quad([ee,J,D+.2],[Q,W,D+.2],[Q,W,D],[ee,J,D])}}e(7300442).box([o,9.75,m+2.5],[p*2-4,19.5,5]).use({colour:4934997,kind:R.roof,seed:.6}).quad([o-5.8,19.53,m+4.8],[o+5.8,19.53,m+4.8],[o+5.8,19.53,m+.2],[o-5.8,19.53,m+.2],[0,0,12,5]),e(uo,.7).box([o,19.7,m+4.95],[p*2-3.8,.5,.3]);for(const n of[-3.6,0,3.6])t.use({colour:9211536,seed:.5}).box([o+n,20.1,m+2.4],[1.7,1.1,1.7]).use({colour:1381914,extra:5,seed:.4}).turned([o+n,20.66,m+2.4],[[.6,0],[.58,.03],[.01,.03]],12);b.push({x:o+3.6,y:20.8,z:m+2.4,size:1.6,rise:5,warm:.1,market:!1});{const{x:n,y,z:U}=Hs;t.use({colour:2303276,kind:R.gloss,extra:3}).turned([n,y-.9,U],[[2.7,0],[2.7,.5],[2.3,.7],[2.3,1.3],[2,1.4],[.02,1.4]],36),t.use({kind:R.lamp,colour:Vt,glow:4}).turned([n,y-.34,U],[[2.74,0],[2.74,.1],[2.5,.14]],36).turned([n,y+.52,U],[[1.8,0],[1.8,.06],[1.4,.08]],30)}for(const n of[-1,1])for(const y of[-14.6,-16.8])t.use({colour:$e}).turned([o+n*7,15.9,y],[[.5,0],[.5,.5],[.42,.6],[.02,.6]],12)}function q0(t){const s=p0(t);w0(s),y0(s),k0(s),b0(s),M0(s);const{m:b,lurkers:P,lights:E,vents:c,blocks:m,counters:h,guests:o}=s;return{...b.build(),lurkers:P,lights:E,vents:c,blocks:m,counters:h,guests:o}}const S0=()=>Bt().use({kind:R.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build();function P0(t){let s,b,P,E=-1,c=!1;const m=e=>(e.source.autoGenerateMipmaps=!0,e.source.style.mipmapFilter="linear",e.source.update(),e),h=document.createElement("canvas");h.width=480,h.height=608;const o=h.getContext("2d"),p=()=>{document.hidden&&(s==null||s.rest())};document.addEventListener("visibilitychange",p);const r=Ft(async()=>{const e=await Os("projections/cirque-nocturne.webp");c||(P=m(e),b||t(P))},e=>console.warn("The trapeze is empty tonight",e));return{update(e,a){if(e&&!P&&r.want(),!e||!a){s==null||s.rest();return}s??(s=Gs(Is("projections/cirque-nocturne.mp4"))),document.hidden||s.run();const x=s.picture,v=x?Math.floor(x.currentTime*24):E;!x||v===E||(E=v,o.drawImage(x,0,0),!(!b&&!o.getImageData(180,200,120,120).data.some((i,u)=>u%4===0&&i>60))&&(b?b.source.update():t(b=m(ro.from(h,!0)))))},rest(){s==null||s.rest()},dispose(){c=!0,document.removeEventListener("visibilitychange",p),s==null||s.dispose(),b==null||b.destroy(!0)}}}const Ut=_s.length+12;function C0(){let t,s=0;return{draw({clock:b,still:P,event:E,rain:c,burn:m,dt:h},{walkers:o,patches:p,cars:r,flashes:e,headlamps:a}){if(e.clear(),E===void 0?t=void 0:(t===void 0||P)&&(t=b-E),t===void 0||b-t>sa)return s=0,{level:0,light:s,people:0};const x=b-t,v=(l,V)=>p.add(l,0,V,0,.46,.5,.62,0);let i=0,u=0,g=0;const w=P?[{x:-26.5,z:-5.9,turn:0,brake:1,since:9.5,seed:3}]:aa(b,t);for(const l of w){r.add(l.x,0,l.z,l.turn,7,l.brake,0,m),p.add(l.x,0,l.z,l.turn,3.6,1.3,.8,0),a(l.x,l.z,l.turn,6.6,l.brake);for(const V of ra(l))i++,V.posing?g=1:g=Math.max(g,.5),o.add(V.x,V.z,V.turn,V.gone*4.4,V.seed,V.walking?.85:0,-V.wears,1.02),v(V.x,V.z)}return _s.forEach((l,V)=>{const q=ia(V,x);if(!q)return;const A=c>.15&&!l.camera&&Z(l.seed,21)<.5,G=l.camera&&!q.walking;i++;const N=q.walking||P?0:.06*Math.sin(b*1.7+l.seed);o.add(q.x,q.z,q.turn+N,q.walking?q.gone*4.4:Math.PI,l.seed,q.walking?1.3:0,A?1:G?-5:0,.92+.16*Z(l.seed,31)),v(q.x,q.z);const f=G&&!P?na(V,b,g):0;f>.01&&(e.add(q.x+.4*Math.cos(q.turn),1.72,q.z-.4*Math.sin(q.turn),f,0,0,0,0),u+=f)}),s+=(Math.min(1,u*.3)-s)*Math.min(1,h*9),{level:P?1:la(x),light:s,people:i}},rest(){t=void 0}}}const Lt={x:po.door,z:To.kerb-2.4,r:8},T0=16,A0=36,Vs={icecream:5,police:4.6,bike:2.2,wagon:6},E0={robber:0,police:1,robot:2,scoop:3},Us=t=>1+Math.floor(Z(t,3)*3);function V0({surfaces:t,mesh:s,solid:b,thin:P,scene:E,ground:c,round:m}){const h=t(Ds),o=(f,M,z=h)=>{const n=Ve(M);return{list:n,mesh:s(_t(f,n),z,b)}},p=ja(),r=Ps.slice(0,4).map((f,M)=>o(p[M],[1,8,2,1][M])),e=o(Ya(),1),a=o(Ka(),1),x=o(Ja(),1),v=o(Xa(),2,t(Qa)),i=[...r,e,a,x,v],u=(f,M,z)=>({list:f,mesh:s(fo(f),Se.from({gl:{vertex:M,fragment:z},resources:{scene:E}}),P)}),g=u(Ve(260),t0,o0),w=u(Ve(70),e0,Za),l=f=>{const M=new Ht(m);return M.anchor.set(.5),M.blendMode="add",M.tint=Xo(f),M.visible=!1,c.addChild(M),M},V=Array.from({length:12},()=>[l(16718370),l(2775807)]),q=Array.from({length:24},()=>l(16777215)),A=[...V.flat(),...q],G=(f,M,z,n,y)=>{f&&(f.visible=y>.01,f.position.set(M,z),f.width=f.height=n,f.alpha=Math.min(1,y))},N=()=>{for(const f of A)f.visible=!1};return{solids:i.map(f=>f.mesh),air:[g.mesh,w.mesh],reflection:w.mesh,draw(f,M,z,{walkers:n,patches:y,headlamps:U},S=-1,H=!1){for(const{list:C}of[...i,g,w])C.clear();N();const D=()=>{for(const{list:C,mesh:F}of[...i,g,w])C.send(F)},ee=f===void 0?xa(S):f>qe.t?Math.min(1,(f-qe.t)/4):0;if(ee>0)for(let C=0;C<14;C++){const F=(M*.19+C/14)%1;g.list.add(qe.x+(Z(C,91)-.5)*3+F*2,.2+F*5,qe.z+(Z(C,92)-.5)*3,.6+F*1.7,0,.17*ee*Math.sin(Math.PI*F),C+99,0)}if(f===void 0)return D(),0;bs(f).forEach(({kind:C,x:F,z:_,turn:$,brake:oe,beacon:we,seed:ne},We)=>{r[Ps.indexOf(C)].list.add(F,0,_,$,ne,oe,3,Math.max(.4,z)),y.add(F,0,_,$,Vs[C]/2+.35,C==="bike"?.5:1.3,.8,0),U(F,_,$,Vs[C],oe,.2);const ye=.5+.5*Math.sin((M*1.5+ne*.37)*Math.PI*2),Be=(we&&C!=="icecream"?.36:0)*(.25+.75*z),[pe,Uo]=V[We]??[];if(G(pe,F-1.5,_,21,Be*(1-ye)),G(Uo,F+1.5,_,21,Be*ye),f>ce.street+3&&f<ce.crash+2.5&&we&&oe>.5&&C!=="wagon")for(let Oe=0;Oe<5;Oe++){const Ue=(M*.9+Oe*.2+ne*.13)%1;g.list.add(F-Math.cos($)*(1.6+Ue),.4+Ue*1.5,_+Math.sin($)*(1.6+Ue),.5+1.7*Ue,0,.26*(1-Ue)*Math.min(1,ce.crash+2.5-f),ne+Oe,0)}});const Q=ca(f);Q&&e.list.add(Q.x,Q.y,Q.z,Q.turn,1,0,6,Q.tip);const W=ua(f);W&&(a.list.add(W.x,W.y-.38,W.z,W.turn,1,0,7,W.size),G(q[22],W.x,W.z,5,.1),y.add(W.x,0,W.z,0,.6*W.size,.6*W.size,.6,0));const ue=ga(f);ue&&(x.list.add(ue.x,ue.y,ue.z,ue.turn,2,0,3,1),G(q[23],ue.x,ue.z,26,.4*z));let vo=0;for(const{who:C,x:F,y:_,z:$,turn:oe,pose:we,step:ne,pace:We,size:ye,seed:Be}of da(f)){const pe=Math.round(_*10)*2+ye;vo++,C==="robot"?v.list.add(F,$,oe,ne,Be,We,-8-we*.1,pe):n.add(F,$,oe,ne,Be,We,C==="lady"?2:-(C==="police"?6:7)-we*.1,pe),y.add(F,0,$,0,C==="robot"?1:.5,C==="robot"?1:.5,_>3?.2:.65,0)}let ze=0;for(const{head:C,tail:F,side:_,heavy:$}of fa(f)){if(_==="scoop"){g.list.add(...C,.3,0,1,Us(C[2]-C[0]>0?1:2),1);continue}w.list.add(...C,$?.69:.34,...F,E0[_]+($?4:0));const oe=ze<14?q[ze++]:void 0;oe&&(oe.tint=Xo(ks[_]),G(oe,C[0],C[2],$?13:7,$?.6:.32))}ha(zs,f).forEach(({at:C,side:F,age:_})=>{F==="scoop"&&g.list.add(C[0],Math.max(.12,C[1]-_*_*5),C[2],.3+.12*Math.min(1,_*5),0,Math.min(1,(pa-_)/2),Us(C[0]*7),1)});for(const C of va(zs,f,H)){const F=ma[C.side];if(C.tail)w.list.add(...C.at,C.radius*1.4*Math.sqrt(C.power),...C.tail,F+8);else if(g.list.add(...C.at,C.radius,1,C.power,F,4),ze<22){const _=q[ze++];_.tint=Xo(ks[C.side]),G(_,C.at[0],C.at[2],C.radius*9,C.power*.72)}}const Ge=f-ce.crash;if(!H&&Ge>=0&&Ge<1.3){for(let C=0;C<18;C++){const F=(Z(C,113)-.5)*2.1+oo.turn,_=2+Z(C,114)*6,$=oe=>[oo.x-Math.cos(F)*oe*_,Math.max(.07,.2+oe*(2+Z(C,115)*3)-4.9*oe*oe),oo.z+Math.sin(F)*oe*_];w.list.add(...$(Ge),.09,...$(Math.max(0,Ge-.07)),10)}g.list.add(oo.x,.08,oo.z,1.8+Ge*5,0,.45*(1-Ge/1.3),41,3)}const Pe=f-qe.t;if(!H&&Pe>=0&&Pe<2.6)for(let C=0;C<22;C++){const F=C*2.4,_=Pe/2.6,$=(1-Math.exp(-Pe*3))*(1.5+Z(C,116)*3);g.list.add(qe.x+Math.cos(F)*$,qe.y+Pe*.8+Z(C,117),qe.z+Math.sin(F)*$,.44+$*.45,0,(1-_)*.36,C+113,5)}if(Pe>0&&f<ce.leaves+4)for(let C=0;C<44;C++){const F=Z(C,51)*6.28,_=1.2+5.4*Z(C,52),$=5+6*Z(C,53),oe=($+Math.sqrt($*$+2*9.8*qe.y))/9.8,we=Math.min(Pe,oe);g.list.add(qe.x+Math.cos(F)*_*we,Math.max(.1,qe.y+$*we-4.9*we*we),qe.z+Math.sin(F)*_*we,.15+.22*Z(C,54)*(Pe>oe?1.2:1),0,Math.min(1,(ce.leaves+4-f)/3),1,1)}return D(),vo},searched:f=>{const M=bs(f).find(({kind:z})=>z==="icecream");return M&&f<ce.over+8?{x:M.x+1.2*Math.sin(f*.7),z:M.z+1.2*Math.sin(f*.9+1)}:{x:oo.x-3+2*Math.sin(f*.5),z:oo.z+5}},rest:N}}const to=192,U0=15;function L0(){const t=document.createElement("canvas");t.width=to*2,t.height=to*2+167;const s=t.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,t.width,t.height);const b=ro.from(t,!0);b.source.autoGenerateMipmaps=!0,b.source.style.mipmapFilter="linear";const P=Yo.map(()=>{}),E=Yo.map(()=>-1),c=Yo.map(()=>!1);let m=!1;const h=()=>{for(const p of P)p==null||p.rest()},o=()=>{document.hidden&&h()};return document.addEventListener("visibilitychange",o),{texture:b,ready:c,play(p){m=!0;let r=!1;Yo.forEach((e,a)=>{var g;if(!p.some(w=>w.clip===a&&w.level>0)){(g=P[a])==null||g.rest();return}const v=P[a]??(P[a]=Gs(Is("signs/"+e+".mp4")));document.hidden||v.run(),v.broken&&(c[a]=!1,E[a]=-1);const i=v.picture,u=i?Math.floor(i.currentTime*U0):-1;!i||u===E[a]||(E[a]=u,e==="cirque"?(s.save(),s.translate(0,to*2),wa(s,i,i.videoWidth,i.videoHeight,t.width,167),s.restore()):s.drawImage(i,a%2*to,Math.floor(a/2)*to,to,to),c[a]=r=!0)}),r&&b.source.update()},rest(){m&&(m=!1,h())},dispose(){document.removeEventListener("visibilitychange",o);for(const p of P)p==null||p.dispose();b.destroy(!0)}}}const R0=`${ge}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,N0=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,F0=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,Ws=`
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}`,H0=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
${Ws}
void main() { finalColor = vec4(wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16, 1.); }`,G0=`#version 300 es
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
${Ws}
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
}`,O0=`${ge}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vAt;
flat out float vPower;
void main() {
  vAt = aPosition; vPower = iPlace.w; vec4 at = uCamera * vec4(iPlace.xyz, 1.); at.y = -at.y;
  at.xy += aPosition * vec2(uSize.y / uSize.x, 1.) * 5.; gl_Position = at;
}`,I0=`${ge}
in vec2 vAt;
flat in float vPower;
out vec4 finalColor;
void main() {
  float r = length(vAt), out1 = max(0., 1. - r); vec2 a = abs(vAt);
  float star = exp(-a.y * 38.) * exp(-a.x * 5.) + exp(-a.x * 38.) * exp(-a.y * 5.);
  finalColor = vec4(vec3(.86, .93, 1.) * vPower * out1 * (exp(-r * r * 160.) * 14. + star * 1.6 + exp(-r * 7.) * .5), 0.);
}`,_0=`${ge}${io}${$s}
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
  float avenue = step(a.x, ${ao}.), side = step(a.y, ${Ao}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${ao}. - a.x : ${Ao}. - a.y) : min(a.x - ${ao}., a.y - ${Ao}.);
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
}`,D0=`${ge}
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
}`,$0=`${ge}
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
}`,W0=`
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
`,B0=`${ge}${io}${$s}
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
${W0}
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
}`,j0=`${ge}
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
}`,Y0=`${ge}${io}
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
}`,K0=`${ge}${io}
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
}`,J0=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,Q0=`${ge}${io}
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
}`,X0=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,Z0=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],er=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業"],or=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],ke=(t,s=1)=>"rgb("+[16,8,0].map(b=>Math.min(255,Math.round((t>>b&255)*s))).join()+")",Zo='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function tr(t,s,b,P,E){const c='"Times New Roman",Times,"Liberation Serif",serif',m=se.wide,h=(o,p,r,e)=>{t.font=`700 ${r}px ${c}`,[...o].forEach((a,x)=>t.fillText(a,b+E/2+(x-(o.length-1)/2)*e/(o.length-1),P+p))};if(t.save(),t.beginPath(),t.rect(b,P,E,m),t.clip(),s){t.fillStyle="#000",t.fillRect(b,P,E,m),t.fillStyle="#ffe9cc",t.shadowColor="#ff5a28",t.shadowBlur=24;for(let o=0;o<2;o++)h("CIRQUE",38,58,290),h("NOCTURNE",126,112,650)}else{const o=t.createLinearGradient(0,P,0,P+m);o.addColorStop(0,"#e8cf9c"),o.addColorStop(.5,"#fff0cf"),o.addColorStop(1,"#dcbf88"),t.fillStyle=o,t.fillRect(b,P,E,m),t.fillStyle="#3a0d12",h("TONIGHT AT NINE",58,62,640),t.fillStyle="#a01226",t.font=`900 50px ${Zo}`,t.fillText("今宵　夜のサーカス",b+E/2,P+138,E*.84)}t.restore()}function sr(){var p;const t=se.w,s=se.h,b=t/Vo,P=se.tall,E=document.createElement("canvas");E.width=t,E.height=s;const c=E.getContext("2d");c.textAlign="center",c.textBaseline="middle",c.fillStyle="#08080c",c.fillRect(0,0,t,s);const m=(r,e,a=!1)=>{c.save(),c.lineJoin="round",c.shadowColor=ke(r),c.shadowBlur=26,c.strokeStyle=c.fillStyle=ke(r),c.lineWidth=7,e(),a&&c.fill(),c.stroke(),c.shadowBlur=0,c.strokeStyle="rgba(255,255,255,.72)",c.lineWidth=2,c.stroke(),c.restore()},h=(r,e,a,x,v,i)=>{c.save(),c.font=`900 ${x}px ${Zo}`,c.fillStyle=v,i&&(c.shadowColor=i,c.shadowBlur=30,c.fillText(r,e,a)),c.fillText(r,e,a),c.restore()};for(let r=0;r<Vo;r++){const e=$t[r%12],a=r*b,x=[...Z0[r]],v=r%3===0,i=Math.min(P*.84/x.length,b*.98),u=Math.min(i*.9,b*.72),g=P/2-i*(x.length-1)/2;if(c.save(),c.beginPath(),c.rect(a,0,b,P),c.clip(),v){const w=c.createLinearGradient(0,0,0,P);w.addColorStop(0,ke(e,.7)),w.addColorStop(.5,ke(e,.8)),w.addColorStop(1,ke(e,.55)),c.fillStyle=w,c.fillRect(a+8,8,b-16,P-16),c.strokeStyle="rgba(255,255,255,.8)",c.lineWidth=6,c.strokeRect(a+16,16,b-32,P-32)}else c.fillStyle=ke(e,.07),c.fillRect(a,0,b,P),m(e,()=>{c.beginPath(),c.roundRect(a+16,16,b-32,P-32,26)}),r%3===2&&m($t[(r+5)%12],()=>{c.beginPath(),c.roundRect(a+30,30,b-60,P-60,18)});x.forEach((w,l)=>h(w,a+b/2,g+l*i+u*.04,u,v?"#fffaf0":ke(e,1.35),v?void 0:ke(e))),c.restore()}for(let r=0;r<m0;r++){if(r>15){tr(c,r===16,r%3*t/3,P+Math.floor(r/3)*se.wide,t/3);continue}const e=((p=Dt[r])==null?void 0:p.light)||6974064,a=t/3,x=se.wide,v=r%3*a,i=P+Math.floor(r/3)*x,u=or[r],g=er[r];c.save(),c.beginPath(),c.rect(v,i,a,x),c.clip();let w=ke(e,1.35),l=ke(e);if(u==="box"){const V=c.createLinearGradient(v,i,v+a,i);V.addColorStop(0,"#8d958a"),V.addColorStop(.5,"#aab0a2"),V.addColorStop(1,"#7d877a"),c.fillStyle=V,c.fillRect(v+5,i+5,a-10,x-10),c.fillStyle=ke(e,.7),c.fillRect(v+5,i+x-40,a-10,26),w=["#7a1414","#0c6a3c","#123a7a"][r%3],l=void 0}else if(u==="paint"||u==="dead")c.fillStyle=u==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][r%3],c.fillRect(v+5,i+5,a-10,x-10),c.strokeStyle=u==="dead"?"#5a574f":"#b98a3a",c.lineWidth=6,c.strokeRect(v+16,i+16,a-32,x-32),w=u==="dead"?"#8a867a":"#ffd98a",l=void 0;else if(c.fillStyle=ke(e,.06),c.fillRect(v,i,a,x),m(e,()=>{c.beginPath(),c.roundRect(v+18,i+18,a-36,x-36,u==="tube"?60:8)}),u==="bulbs")for(let V=0;V<34;V++){c.fillStyle=V%2?"#fff3b0":ke(e,1.3);for(const q of[32,x-32])c.beginPath(),c.arc(v+34+V*(a-68)/33,i+q,6,0,7),c.fill()}c.save(),c.translate(v+a/2,i+x*(u==="box"?.44:.52)),c.scale(Math.min(1,a*.86/(g.length*x*.5)),1),h(g,0,0,x*.56,w,l),c.restore(),c.globalCompositeOperation="multiply";for(let V=0;V<(u==="dead"?26:9);V++){const q=(V*7919+r*104729)%1e3/1e3,A=(V*3571+r*7307)%1e3/1e3,G=c.createLinearGradient(0,i,0,i+x*(.3+A*.7));G.addColorStop(0,`rgba(70,45,30,${.35+.4*A})`),G.addColorStop(1,"rgba(120,90,70,0)"),c.fillStyle=G,c.fillRect(v+q*a,i,5+A*20,x)}c.restore()}c.save(),c.font=`900 84px ${Zo}`,c.textAlign="left",c.fillStyle="#fff";{const r="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";c.translate(0,se.ticker+50),c.scale(t/c.measureText(r).width,1),c.fillText(r,0,0)}c.restore();const o=ro.from(E);return o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update(),o}function ar(){const t=document.createElement("canvas");t.width=1024,t.height=1536;const s=t.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.lineJoin="round";const b=(c,m,h,o,p,r=6,e=!1,a=Zo)=>{s.save(),s.font=`${e?800:700} ${o}px ${a}`;const x=Math.min(1,p/s.measureText(c).width);s.translate(m,h),s.scale(x,1),s.shadowColor="#fff",s.shadowBlur=22,s.strokeStyle=s.fillStyle="rgba(255,255,255,.95)",s.lineWidth=r,e?s.fillText(c,0,0):(s.globalAlpha=.16,s.fillText(c,0,0),s.globalAlpha=1,s.strokeText(c,0,0)),s.restore()},P='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';b("I T O",512,118,200,880,9,!1,P),b("夜は、あなたのもの",512,250,62,900,2,!0),b("N A R U",512,418,190,900,9,!1,P),b("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((c,m)=>{const h=m*256+128,o=[...c],p=690/o.length;s.save(),s.shadowColor="#fff",s.shadowBlur=14,s.strokeStyle="rgba(255,255,255,.8)",s.lineWidth=4,s.strokeRect(h-104,816,208,704),s.lineWidth=1.5,s.strokeRect(h-92,828,184,680),s.restore(),o.forEach((r,e)=>b(r,h,824+p*(e+.5),Math.min(p*.92,158),170,5))});const E=ro.from(t);return E.source.autoGenerateMipmaps=!0,E.source.style.mipmapFilter="linear",E.source.maxAnisotropy=8,E.source.update(),E}const Wt=512,rr=`${ge}
in vec2 aPosition;
out vec2 vUV;
flat out vec4 vAcross;
flat out vec4 vDown;
flat out vec4 vMiddle;
void main() {
  mat4 back = inverse(uCamera); vAcross = back[0]; vDown = -back[1]; vMiddle = back[2] + back[3];
  vUV = aPosition; gl_Position = vec4(aPosition * 2. - 1., 0., 1.);
}`,ir=`${ge}${io}
in vec2 vUV;
flat in vec4 vAcross;
flat in vec4 vDown;
flat in vec4 vMiddle;
out vec4 finalColor;
void main() {
  float part = floor(vUV.y * 4.); vec2 at = vec2(vUV.x, vUV.y * 4. - part) * 2. - 1.;
  vec4 far = vAcross * at.x + vDown * at.y + vMiddle; vec3 way = far.xyz / far.w - uEye;
  vec3 up = way / min(-.01, way.y); finalColor = vec4(glowAbove(uEye - up * uEye.y, up, int(part)) / AIR_RANGE, 1.);
}`,Ls=`#version 300 es
in vec2 aPosition;
void main() { gl_Position = vec4(aPosition * 2. - 1., 0., 1.); }`,nr=`#version 300 es
precision highp float;
uniform sampler2D uReflect;
uniform vec2 uPart;
out vec4 finalColor;
void main() {
  vec2 at = gl_FragCoord.xy * uPart; vec3 drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011), 2.2).rgb, vec3(6.)) * (4. - abs(k)); }
  finalColor = vec4(drawn / 16., 1.);
}`,lr=`${ge}${io}
out vec4 finalColor;
void main() {
  vec2 cell = vec2(${Eo.size}. / ${Wt}.), middle = vec2(${Eo.x}., ${Eo.z}.) + gl_FragCoord.xy * cell, edge = vec2(-1e3, 1e3);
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
}`;function cr(t,s,b,P,E){const c=()=>ho.create({width:16,height:16,scaleMode:"linear",format:E}),m=c(),h=c(),o=ho.create({width:Wt,height:Wt,scaleMode:"nearest"}),p=new Gt({uPart:Ot()}),r=(i,u,g)=>{const w=new Ee;return w.addChild(new It({geometry:s,shader:Se.from({gl:{vertex:i,fragment:u},resources:g})})),w},e=r(rr,ir,b),a=r(Ls,nr,{uReflect:P,part:p}),x=r(Ls,lr,b);let v="";return{resources:{...b,uAir:m.source,uShade:o.source},wet:h.source,resize(i,u){m.resize(Math.round(i/8),Math.round(u/8)*4),h.resize(Math.round(i/4),Math.round(u/4)),p.uniforms.uPart.set([1/h.width,1/h.height])},hang(){t.render({container:e,target:m})},draw(){t.render({container:a,target:h})},sun(i){const u=Array.from(i).join();u!==v&&(v=u,b.scene.update(),t.render({container:x,target:o}))},refresh(){v=""},dispose(){for(const i of[e,a,x])i.destroy({children:!0});for(const i of[m,h,o])i.destroy(!0)}}}const Po=[-27,74,49],Rs=[1.5,0,-5],Ns=41,Rt=420,Fs=11,Nt=2600,Qo=64,Co=66;function pr(t,s,b,P,E,c){const m=Na(27),h=s0(q0(m),Po),o=!!t.gl.getExtension("EXT_color_buffer_float"),p=ya(m,Rt,h.counters),r=ba(m),e=sr(),a=a0();s.source.autoGenerateMipmaps=!0,s.source.style.mipmapFilter="linear",s.source.maxAnisotropy=8,s.source.update();for(const{source:k}of[b])k.autoGenerateMipmaps=!0,k.style.mipmapFilter="linear",k.update();const x=k=>ho.create({width:k,height:k,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),v={low:x(512),high:x(256),heights:x(512)},i=k=>{const L=new Ee,K=new Ee,I=k/Eo.size;return K.scale.set(I),K.position.set(78*I,122*I),L.addChild(K),{outer:L,inner:K}},u=i(512),g=i(256),w=(k,L,K=16777215)=>{const I=new Ht(L);return I.anchor.set(.5),I.blendMode="add",I.tint=Xo(K),k.addChild(I),I},l=h.lights.map(k=>{const L=w(k.high?g.inner:u.inner,a.round,k.colour);return L.position.set(k.x,k.z),L.width=L.height=k.r*2,{s:L,light:k}}),V=v0(Po),q=V.spills.map(k=>{const L=w(k.high?g.inner:u.inner,a.round,k.colour);return L.position.set(k.x,k.z),L.width=L.height=k.r*2,{s:L,spill:k}}),A=w(u.inner,a.round,15134463),G=w(u.inner,a.round,14543103),N=[16718370,2775807].map(k=>w(u.inner,a.round,k));G.position.set(Lt.x,Lt.z),G.width=G.height=Lt.r*2;const f=Array.from({length:Qo},()=>{const k=w(u.inner,a.beam,16773334);return k.anchor.set(0,.5),k}),M=Array.from({length:Qo},()=>w(u.inner,a.round,16719888)),z=Array.from({length:6},()=>[w(g.inner,a.round,16769716),w(u.inner,a.round,16769716)]),n=i(512);function y(){t.render({container:n.outer,target:v.heights,clearColor:[0,0,0,1]}),v.heights.source.updateMipmaps()}{const{inner:k}=n;for(const{x0:L,x1:K,z0:I,z1:Qe,h:Xe}of h.blocks){const be=new Ht(ro.WHITE);be.position.set(L,I),be.width=K-L,be.height=Qe-I;const le=Math.round(Xe/Eo.tall*255);be.tint=le<<16|le<<8|le,k.addChild(be)}y()}const U=new Gt({uCamera:ka(),uEye:He(Po),uFocus:Y(),uSun:He(),uSunColour:He(),uSkyColour:He(),uHaze:At(),uSignals:At(),uSize:Ot(),uAhead:He(),uTime:Y(),uNight:Y(1),uWet:Y(),uSnow:Y(),uRain:Y(),uWind:Y(),uBlown:Y(),uFlash:Y(),uOpen:Y(1),uNeon:Y(1),uOffice:Y(),uHomes:Y(),uMirror:Y(1),uPuddles:Y(1),uFilms:Y(1),uFairy:Y(),uGrit:Y(.75),uHolo:Y(1),uNocturne:Y(1),uGala:Y(),uSpotFrom:He([0,30,0]),uSpotTo:He(),uSpot:Y(),uFilm:He(),uFilmClip:He(),uHoles:Y(),uHole:{value:new Float32Array(96),type:"vec4<f32>",size:24}}),S=U.uniforms,H=ho.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),D=ho.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),ee=new za({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),J=cr(t,ee,{uLow:v.low.source,uHigh:v.high.source,uHeights:v.heights.source,scene:U},H.source,o?"rgba16float":"rgba8unorm"),Q=J.resources,W=new Ms({colorTextures:[H.source],depth:!0}),ue=new Ms({colorTextures:[D.source],depth:!0}),vo=[],{solid:ze,flipped:Ge,twoSided:Pe,thin:C}=r0(),F=(k,L,K)=>{const I=new It({geometry:k,shader:L,state:K});return I.boundsArea={x:0,y:0,width:1,height:1},vo.push(k,L),I},_=L0(),$=k=>Se.from({gl:{vertex:k,fragment:B0},resources:{...Q,uSigns:e.source,uPosters:s.source,uReel:_.texture.source}}),oe=$(Ds),we=F(Et(h),$(Cs),ze),ne=Ve(Rt+h.guests.length+h.lurkers.length+Ut+Ma.length+T0),We=F(_t(i0(),ne),$(h0),ze),ye=[...n0(),l0(),c0()].map(k=>{const L=Ve(Qo);return{list:L,mesh:F(_t(k,L),oe,ze)}}),Be=F(Et(S0()),Se.from({gl:{vertex:Cs,fragment:_0},resources:{...Q,uReflect:H.source,uSmear:J.wet}}),ze),pe=Ve(Rt+h.lurkers.length+Qo+Ut+A0),Uo=F(fo(pe),Se.from({gl:{vertex:R0,fragment:N0},resources:{scene:U}}),C),Oe=Ve(h.vents.length*Fs),Ue=F(fo(Oe),Se.from({gl:{vertex:j0,fragment:Y0},resources:Q}),C);[...h.vents].sort((k,L)=>k.z-L.z).forEach((k,L)=>{for(let K=0;K<Fs;K++)Oe.add(k.x,k.y,k.z,k.size,L*17+K*1.37,k.rise,k.warm,k.rough?2:+k.market)}),Oe.send(Ue);const et=Ve(Nt),Lo=F(fo(et,!1),Se.from({gl:{vertex:K0,fragment:J0},resources:Q}),C);for(let k=0;k<Nt;k++)et.add(m(),m(),m(),k%5<2?0:1,0,0,0,0);et.send(Lo);const ot=Ve(90),Ro=F(fo(ot,!1),Se.from({gl:{vertex:Q0,fragment:X0},resources:Q}),Pe);for(let k=0;k<90;k++)ot.add(m(),m(),m(),m(),0,0,0,0);ot.send(Ro);const tt=Ve(Ut),Yt=F(fo(tt,!1),Se.from({gl:{vertex:O0,fragment:I0},resources:{scene:U}}),C),Kt=C0(),Jt=ar(),st=Se.from({gl:{vertex:D0,fragment:$0},resources:{scene:U,uFaces:s.source,uHands:b.source,uChef:ro.EMPTY.source,uWords:Jt.source,uDancer:ro.EMPTY.source}}),Qt=F(Et(V),st,C),No=new Ee;No.addChild(Qt);let at=!1;const Xt=Ft(async()=>{const{source:k}=await Os("projections/lucky-kumo.webp");at||(k.autoGenerateMipmaps=!0,k.style.mipmapFilter="linear",k.update(),st.resources.uChef=k,c())},k=>console.warn("Lucky Kumo is away from his drum",k));Xt.want();let Zt=!1;const rt=P0(({source:k})=>{st.resources.uDancer=k,Zt=!0,c()}),je=V0({surfaces:$,mesh:F,solid:ze,thin:C,scene:U,ground:u.inner,round:a.round});let X,Ye=!1;const Bs=Ft(async()=>{const{createStage:k}=await Oa(async()=>{const{createStage:L}=await import("./stage-BK2MV0ay.js");return{createStage:L}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url);at||(X=k({renderer:t,lit:{...Q,scene:U},mirror:H.source,mesh:F,solid:ze,thin:C,ground:u.inner,round:a.round,changed:c}),Fo.push(...X.solids),mo.addChild(...X.solids,...X.sheets),nt.addChild(...X.floor),Ho.addChild(...X.air),c())},k=>console.warn("The heist could not be fetched",k)),Fo=[we,We,...ye.map(k=>k.mesh),...je.solids],it=new Ee,mo=new Ee,js=new Ee;mo.addChild(...Fo),it.addChild(Be,Ro,Uo);const nt=new Ee,Ho=new Ee;Ho.addChild(Ue,...je.air,Lo,Yt);const lt=new Gt({uPixel:Ot(),uFinish:At([1,1,1,1]),uTime:Y(),uNight:Y(1),uRough:Y()}),Ke=ho.create({width:16,height:16,scaleMode:"linear",format:o?"rgba16float":"rgba8unorm"}),es=(k,L={})=>{const K=new It({geometry:ee,shader:Se.from({gl:{vertex:F0,fragment:k},resources:{uScene:D.source,finish:lt,...L}})}),I=new Ee;return I.addChild(K),{sheet:K,root:I}},ct=es(H0),ut=es(G0,{uSpread:Ke.source}),{guests:Ys,lurkers:os}=h;let j=0,dt=0,ts=0,Go,Le=0,xo=!1,ss=-100,as=-1,rs=0,go=!1;const wo=[0,0,0],Ks=Array.from({length:3},(k,L)=>({seed:L*53+5,y:21+L*4,x:[-3.5,3.5,-5,4.6][L],way:L%2?1:-1,pace:13+L*2.3}));let Ce,Je;const is=()=>Ss(Je)?{avenue:Je<So.live+16?2:0,side:Je>So.live+18&&Je<So.live+30?2:0,walk:0,left:0}:Ce===void 0||Ce<Co||!Ha(Ce)&&Ce>ce.leaves?Ga(j):{avenue:Ce>Co+19&&Ce<ce.halts+40?2:0,side:Ce<Co+15?2:0,walk:0,left:0},ft=(k,L,K)=>{j+=k;const I=is();r.step(k,I,L),p.step(k,I,K)};for(const k of p.people)k.shown=Z(k.seed,7)<.9;for(let k=0;k<530;k++)ft(.1,.8,.9);function Re(k,L,K,I=!0){t.render({container:L,target:k,clear:I,clearColor:[...K,1]})}return{prepare({heist:k,wants:L}){return k?(X?($a(),L("skins")&&X.dress()):Bs.want(),!!X):!0},draw(k,L){var ws,ys;const{t:K,still:I,hour:Qe,day:Xe,sunset:be,rain:le,snow:Ie,storm:no,sea:ns,mains:Ze,flash:Js,wants:te,state:Te,red:ls,pace:Qs}=k,ve=1-Xe-be*.55,yo=Sa(Qe),Ne=I||Go===void 0?0:Math.max(0,Math.min(.1,K-Go))*Qs;Go=K,ts=0;const ht=La(Qe)*(1-.22*le-.3*no)*.85+.15+(Qe>7&&Qe<18?.4:0),cs=Math.min(1.2,yo.traffic*Te.trafficLevel);this.prepare(k);const re=X&&((ws=k.heist)==null?void 0:ws.t),Xs=re!==void 0&&re<So.street-32,pt=qs(re)&&!Ye&&(Je===void 0||re-Je>3),vt=re===void 0?0:_a(re);Ye=qs(re),Je=re;const mt=Ua(Qe),ae=k.chase,xt=Ye||Ss(re)||ae!==void 0&&ae>Co&&ae<ce.leaves+7,us=ae!==void 0&&xt&&Ne===0&&ae>Co+20&&(Ce===void 0||ae-Ce>5),ds=Ye?re>So.massacre?3:1:Ra(ae);if(Ce=ae,r.close(xt,us||pt),p.alarm(ds),us||pt)for(let d=0;d<(pt?240:90);d++)ft(.1,cs,ht);for(let d=Ne;d>0;d-=.034)ft(Math.min(.034,d),cs,ht);const Oo=is(),fs=te("unifiedWind")?Pa(K,no,le,Ie):.3+no*.7;dt=Math.floor(j/7200)>Math.floor((j-Ne)/7200)?0:dt+fs*Ne;const gt=ae===void 0||L?0:Fa({t:ae-ce.street,length:ce.leaves+9-ce.street},9,7),hs=gt*gt*(3-2*gt),de=re===void 0||L?void 0:Da(Wa,re,{eye:Po,rest:Rs,fov:Ns},I),{width:wt,height:Io}=(L==null?void 0:L.target)??t,lo=(L==null?void 0:L.eye)??(de==null?void 0:de.eye)??Po,_o=(L==null?void 0:L.rest)??(de==null?void 0:de.rest)??Rs.map(d=>d*(1-hs)),ps=Te.lowPower||L?1:Io<1200?1.25:1,_e=Math.round(wt*ps),De=Math.round(Io*ps);(D.width!==_e||D.height!==De)&&(ue.resize(_e,De,1),W.resize(Math.round(_e/2),Math.round(De/2),1),Ke.resize(Math.round(_e/4),Math.round(De/4)),J.resize(_e,De)),Xt.want(),S.uAhead.set(u0(S.uCamera,lo,_o,(L==null?void 0:L.fov)??(de==null?void 0:de.fov)??Ns-11*hs,wt/Io,de==null?void 0:de.tilt)),S.uEye.set(lo),S.uFocus=te("blur")&&!L?Math.hypot(lo[0]-_o[0],de?lo[1]-_o[1]:lo[1],lo[2]-_o[2]):0,S.uTime=j%7200,S.uNight=ve*(.15+.85*Ze),S.uWet=Math.max(te("puddles")?k.wet:k.wet*.5,le*.8),S.uPuddles=+te("puddles"),S.uRain=le,S.uSnow=Ie,S.uWind=fs,S.uBlown=dt,S.uFlash=Math.max(Js,re===void 0||I?0:Ba(re))*+te("lightning"),S.uOpen=mt?1:0,S.uNeon=Te.neonLevel*(.35+.65*yo.neon)*1.15*(.03+.97*Ze),S.uOffice=yo.office*.8*Ze,S.uHomes=yo.homes*.72*Ze,S.uFilms=+(te("films")&&!I),S.uFairy=+k.festive;const Ae=S.uGrit=Te.grit,Do=k.ads&&te("holoAds")?Te.neonLevel*(.22+.78*ve)*Ze:0;S.uHolo=Do;const yt=+te("nocturne")*(1+.9*(1-ve))/(.22+.78*ve);rt.update(Do*yt>.01,!I&&!Te.lowPower),S.uNocturne=Zt?yt:0,S.uSignals.set(de&&de.near>.5?[9,9,9,0]:[Oo.avenue,Oo.side,Oo.walk,Oo.left]);const $o=Math.max(le*.85,Ie*.7,no),vs=1-$o,bt=(d,T,O)=>[0,1,2].map(B=>d[B]*(1-Xe-be)+T[B]*Xe+O[B]*be),Wo=bt([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(d=>d*(1-.35*$o)*(1+.25*Ie));S.uSkyColour.set(Wo),S.uSun.set(d0(be>Xe?[-.72,.34,.52]:[-.52,.78,.36])),S.uSunColour.set(bt([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(d=>d*vs*vs));const kt=(d,T)=>{if(ls>0)for(let O=0;O<3;O++)d[O]=d[O]+(T[O]-d[O])*ls};kt(S.uSkyColour,[.15,.022,.026]),kt(S.uSunColour,[.95,.075,.045]);const Zs=te("haze")?Te.fogLevel:0;S.uHaze.set([...bt([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((d,T)=>d*(1+.3*$o)+[.03,.034,.052][T]*ns*ve),(.0014-6e-4*Xe+.0026*le+.002*no+.0045*Ie+8e-4*be)*Zs+.024*ns]),kt(S.uHaze,[.085,.01,.012]);const zt=k.ads&&te("films")&&!I&&!Te.lowPower&&Ze>.5,bo=Ca(j).map(d=>({...d,level:zt?d.level:0}));zt?_.play(bo):_.rest(),bo.forEach((d,T)=>{const O=_.ready[d.clip]?d.level:0;wo[T]=zt?wo[T]+Math.max(-Ne/.9,Math.min(Ne/.9,O-wo[T])):0}),S.uFilm.set(wo),S.uFilmClip.set([bo[0].clip,bo[1].clip,bo[2].clip]),rs=wo.filter(d=>d>0).length,S.uNeon*=1-.58*vt;const ea=S.uNeon,ms=(.12+.88*ve)*(.04+.96*Ze);for(const{s:d,light:T}of l){if(T.rough){d.alpha=Ae>.12?T.power/Ko*(1+.3*Math.sin(j*11+T.x)+.2*Math.sin(j*17.3+T.z))*(.3+.7*ve):0;continue}if(T.pole){const O=.3*Ae,B=T.seed<O+.12*Ae;d.alpha=T.seed<O?0:Math.min(1,T.power*1.35/Ko*ms)*(1-.22*Ae)*(1-.7*vt)*(B?.4+.5*+(Math.sin(j*29+T.seed*80)>-.2):1);continue}if(T.seed!==void 0&&!T.market&&T.seed*7.31%1<.17*Ae&&T.seed!==.5&&T.seed!==.3){d.alpha=0;continue}{const O=T.seed&&T.seed>.86&&!T.market?.75+.25*Math.sin(j*23+T.seed*90):1;d.alpha=Math.min(1,T.power*1.35/Ko*ms*O*(T.market?+mt*(.94+.06*Math.sin(j*5+T.seed*60)):T.seed!==void 0?ea:1-.6*vt))}}for(const{s:d,spill:T}of q)d.alpha=Math.min(1,T.power/Ko*Do*(T.theatre?yt:1)*(.92+.08*Math.sin(j*7+T.seed*60))*(T.seed>.88?.3+.5*+(Math.sin(j*3.1+T.seed*9)>.1):1));ne.clear(),pe.clear(),ye.forEach(d=>d.list.clear());let Bo=0;const oa=te("traffic"),fe=Math.max(ve,.5*be,.45*$o)*1,Mt=(d,T,O,B,ie,eo=1)=>{const Me=f[Bo],Fe=M[Bo];if(!Me||!Fe)return;Bo++;const Ct=Math.cos(O),Tt=-Math.sin(O);Me.visible=Fe.visible=fe>.02,Me.position.set(d+Ct*B/2,T+Tt*B/2),Me.rotation=Math.atan2(Tt,Ct),Me.width=17,Me.height=9.5,Me.alpha=.3*fe*eo,Fe.position.set(d-Ct*(B/2+.7),T-Tt*(B/2+.7)),Fe.width=Fe.height=5,Fe.alpha=(.05+.26*ie)*fe*eo};if(oa)for(const d of r.fleet){if(d.away>0)continue;const{x:T,z:O,turn:B}=Ta(d),ie=Aa[d.kind],eo=d.kind===0&&Z(d.seed,9)<.42?1:d.kind===2?2:0;ye[d.kind].list.add(T,0,O,B,d.seed%997,d.brake,eo,fe),pe.add(T,0,O,B,ie.long/2+.35,d.kind===3?.5:1.25,.8,0),Mt(T,O,B,ie.long,d.brake,d.kind===3?.6:1),Ne&&d.v>6&&Math.abs(O)<4&&j-ss>15&&(ss=j,P(Math.sign(T)||1))}if(te("cars")&&!xt)for(const d of Ks){const T=((d.seed*37+j*d.pace)%330-90)*-d.way-60;ye[4].list.add(d.x+Math.sin(j*.3+d.seed)*.6,d.y+Math.sin(j*.5+d.seed)*.5,T,d.way>0?Math.PI/2:-Math.PI/2,d.seed,.7,0,Math.max(.4,fe))}const jo=Math.floor(j/78),xs=j-jo*78,qt=!Ye&&te("cars")&&Ae>.2&&(ae===void 0||ae<90)&&(I||xs<26),ko=I?9:xs;if(N.forEach(d=>d.visible=qt),A.visible=qt&&fe>.1,S.uSpot=0,qt){const d=jo%2?-1:1,T=d*(62-ko*5.6),O=-4+3*Math.sin(ko*.4),B=25+Math.sin(ko*.7),ie=O+11*Math.sin(ko*.83),eo=T-d*12+7*Math.sin(ko*.57+1);ye[4].list.add(O,B,T,d>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,fe)),N.forEach((Me,Fe)=>{Me.position.set(O+(Fe?5:-5),T),Me.width=Me.height=26,Me.alpha=.28*fe*+((j*2.3+Fe*.5)%1>.5)}),A.position.set(ie,eo),A.width=A.height=10,A.alpha=.62*fe,S.uSpotFrom.set([O,B-.3,T]),S.uSpotTo.set([ie,.1,eo]),S.uSpot=fe,Ne&&as!==jo&&(as=jo,E(d>0?1:-1))}if(ae!==void 0&&ae>ce.street&&ae<ce.leaves+6&&fe>.1){const{x:d,z:T}=je.searched(ae),O=.13*fe*Math.min(1,ae-ce.street,ce.leaves+6-ae);A.visible=!0,A.position.set(d,T),A.width=A.height=14,A.alpha=O,S.uSpotFrom.set([-16,34,-20]),S.uSpotTo.set([d,.1,T]),S.uSpot=O}const co=te("trains")&&yo.trains>.03?Ea(j):void 0;z.forEach(([d,T],O)=>{const B=co?co.way*(co.along-O*18.2):999;if(d.visible=T.visible=Math.abs(B)<110&&ve>.05,!co)return;const ie=co.way>0?-38.8:-43.2;ye[5].list.add(B,10.6,ie,co.way>0?0:Math.PI,O,0,5,fe),d.position.set(B,ie+3),T.position.set(B,ie+6),d.width=T.width=26,d.height=T.height=16,d.alpha=.16*ve,T.alpha=.06*ve}),S.uSunColour[0]>=.05&&J.sun(S.uSun),Le=0;for(const d of p.people){if(!d.shown||Z(d.seed,7)>ht||(Le++,!f0(S.uCamera,d.x,1,d.z,4)||Ye&&!Xs&&Math.abs(d.x)<17.5&&Math.abs(d.z)<13.5||Ia(re,d.x,d.z)))continue;const T=d.task==="watch"&&d.v<.3?ds:0,O=T===1&&re===void 0&&Math.hypot(d.x,d.z)<27,B=T||d.task==="watch"?!1:le>.15?Z(d.seed,21)<.84:Ie>.4?Z(d.seed,21)<.3:!1,ie=.92+.17*Z(d.seed,31);ne.add(d.x,d.z,d.turn,d.phase,d.seed%997,d.v,T===2&&Z(d.seed,61)<.7?-9.4:O?-9.3:+B,ie),pe.add(d.x,0,d.z,d.turn,B?.62:.46,B?.62:.5,.62,0)}const zo=Kt.draw({clock:j,still:I,event:te("gala")?(ys=k.gala)==null?void 0:ys.t:void 0,rain:le,burn:fe,dt:Ne},{walkers:ne,patches:pe,cars:ye[6].list,flashes:tt,headlamps:Mt});Le+=zo.people,S.uGala=zo.level,p.close(zo.level>0),G.alpha=.4*zo.light,tt.send(Yt),Le+=je.draw(ae,j,fe,{walkers:ne,patches:pe,headlamps:Mt},k.chaseAftermath,I),Le+=(X==null?void 0:X.draw(re,j,I,pe,te("lightning"),te("skins")))??0,S.uHoles=(X==null?void 0:X.missing)??0,X&&S.uHole.set(X.holes);for(let d=Bo;d<f.length;d++)f[d].visible=M[d].visible=!1;if(mt&&le<.3)for(const{x:d,y:T,z:O,turn:B,seed:ie}of Ys)Le++,ne.add(d,O,B+.12*Math.sin(j*.4+ie),Math.PI,ie,0,0,Math.floor(T)*20+1.4);if(le<.3)for(const{x:d,y:T,z:O,turn:B,seed:ie}of Va(j))Le++,ne.add(d,O,B,Math.PI,ie,0,0,T*20+.98);os.forEach((d,T)=>{(T+.5)/os.length>Ae*.95||le>.5&&T>24||(Le++,ne.add(d.x,d.z,d.turn+.1*Math.sin(j*.23+d.seed),Math.PI,d.seed,0,0,.98),pe.add(d.x,0,d.z,0,.5,.5,.6,0))}),ne.send(We),pe.send(Uo),ye.forEach(d=>d.list.send(d.mesh)),Ue.visible=te("steam");const gs=Math.max(le,Ie)*Math.min(1,Te.fallLevel);Lo.visible=gs>.03&&!I,Lo.geometry.instanceCount=Math.max(1,Math.round(Nt*Math.min(1,gs*(Ie>le?1:.6+.4*no))));for(const[d,T]of[[u,v.low],[g,v.high]])t.render({container:d.outer,target:T,clearColor:[0,0,0,0]}),T.source.updateMipmaps();Ro.visible=Ae>.1,Ro.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*Ae))),Qt.visible=!L&&!Ye&&(Do>.01||zo.level>0);const{uHaze:St}=S,Mo=[St[0],St[1],St[2]],Pt=te("reflections")||S.uWet>.05,ta=go&&!Pt;if(Pt){S.uMirror=-1,S.uSize.set([_e/2,De/2]),U.update();for(const d of Fo)d.state=Ge;Re(W,mo,Wo),Re(W,No,Wo,!1),je.reflection.visible&&!I&&Re(W,je.reflection,Wo,!1),H.source.updateMipmaps(),go=!0}else go&&(Re(W,js,[0,0,0]),H.source.updateMipmaps(),go=!1);(Pt||ta)&&J.draw(),S.uMirror=1,S.uSize.set([_e,De]),U.update();for(const d of Fo)d.state=ze;J.hang(),X==null||X.shade(),Re(ue,mo,Mo),Re(ue,it,Mo,!1),re!==void 0&&Re(ue,nt,Mo,!1),Re(ue,No,Mo,!1),Re(ue,Ho,Mo,!1),D.source.updateMipmaps();const qo=lt.uniforms;qo.uPixel.set([1/_e,1/De]),qo.uFinish.set([Te.glowLevel*1.1,te("vignette")?.5:0,te("grain")?.03:0,1+.35*ve-.12*be]),qo.uTime=I?0:j%60,qo.uNight=ve,qo.uRough=Math.min(1,Ae*(.35+.65*ve)),lt.update(),ct.sheet.scale.set(Ke.width,Ke.height),t.render({container:ct.root,target:Ke}),ut.sheet.scale.set(wt,Io),t.render({container:ut.root,clear:!0,...L&&{target:L.target}}),xo=!0},refresh(){y(),J.refresh()},rest(){if(_.rest(),rt.rest(),Kt.rest(),je.rest(),Go=void 0,xo=!1,++ts===qa){for(const k of[ue,W])k.resize(16,16,1);Ke.resize(16,16),J.resize(64,64),go=!0}},snapshot:()=>({market:xo,marketPeople:xo?Le:0,marketFilms:xo?rs:0}),dispose(){at=!0,X==null||X.dispose(),nt.destroy({children:!0}),_.dispose(),rt.dispose(),No.destroy({children:!0}),Ho.destroy({children:!0}),Jt.destroy(!0),mo.destroy({children:!0}),it.destroy({children:!0});for(const{root:k}of[ct,ut])k.destroy({children:!0});J.dispose(),u.outer.destroy({children:!0}),n.outer.destroy({children:!0}),g.outer.destroy({children:!0}),new Set(vo).forEach(k=>k.destroy()),W.destroy(),ue.destroy(),H.destroy(!0),D.destroy(!0),Ke.destroy(!0),ee.destroy(),Object.values(v).forEach(k=>k.destroy(!0)),e.destroy(!0),a.round.destroy(!0),a.beam.destroy(!0)}}}export{pr as createStreet};
