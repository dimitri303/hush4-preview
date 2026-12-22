import{h as be,T as Ee,af as Jo,$ as Qo,j as Qt,a0 as bt,S as kt,ag as zt,ah as he,ai as W,aj as Mt,ak as No,al as Xt,d as Oo,am as qt,i as de,b as pe,an as Zt,ao as es,ap as Pt,aq as os,ar as ts,as as ss,at as as,au as rs,c as is}from"./index-FLwM70ZA.js";const Me=9,je=7,J=17,K=13,St={avenue:13.4,side:15.4},ho=112,Go=66;function Ct(s){const t=(s%Go+Go)%Go;return{avenue:t<22?2:t<25?1:0,side:t>=26&&t<40?2:t>=40&&t<43?1:0,walk:t>=45&&t<57?2:t>=57&&t<62?1:0,left:t>=45&&t<62?62-t:0}}const po=[{name:"car",long:4.5},{name:"van",long:5},{name:"bus",long:10.6},{name:"scooter",long:1.9}],vo=[{avenue:!0,way:-1,across:-2.5},{avenue:!0,way:-1,across:-6.4},{avenue:!0,way:1,across:2.5},{avenue:!0,way:1,across:6.4},{avenue:!1,way:1,across:-3.3},{avenue:!1,way:-1,across:3.3}];function ns(s){const t=[],m=g=>{const i=s();return i<.56?0:i<.76?1:i<.84&&g?2:3};vo.forEach((g,i)=>{const f=g.avenue?7:5;for(let v=0;v<f;v++)t.push({lane:i,kind:m(g.avenue),seed:Math.floor(s()*1e6),s:v*2*ho/f+s()*8,v:8,brake:0,away:0})});const x=vo.map((g,i)=>t.filter(f=>f.lane===i));return{fleet:t,step(g,i,f){x.forEach((v,u)=>{const{avenue:l}=vo[u],o=l?i.avenue:i.side,e=ho-(l?St.avenue:St.side);v.sort((a,n)=>n.s-a.s),v.forEach((a,n)=>{if(a.away>0){a.away-=g;const V=v.reduce((A,y)=>y!==a&&y.away<=0?Math.min(A,y.s-po[y.kind].long):A,1e9);a.away<=0&&(V<9?a.away=.6:(a.s=0,a.v=Math.min(8,V/3),a.kind=m(l),a.seed=Math.floor(s()*1e6)));return}const r=po[a.kind].long,h=(l?10.5:8)*(.85+.3*be(a.seed,4)),d=v.slice(0,n).reverse().find(V=>V.away<=0);let c=d?d.s-po[d.kind].long/2-a.s-r/2:1e3,p=d?a.v-d.v:0;const b=e-a.s-r/2;o<2&&b>-.5&&b<c&&a.v*a.v/2/5.5<b+1&&(c=Math.max(.05,b),p=a.v);const M=1.7+Math.max(0,a.v*1.1+a.v*p/5),q=2.4*(1-(a.v/h)**4-(M/Math.max(.1,c))**2),C=Math.max(-8,q);a.v=Math.max(0,a.v+C*g),a.s+=a.v*g,a.brake+=((C<-.7||a.v<.3?1:0)-a.brake)*Math.min(1,g*8),a.s>ho*2&&(a.away=.5+s()*5/Math.max(.08,f))})})}}}function ls({lane:s,s:t}){const{avenue:m,way:x,across:g}=vo[s],i=x*(t-ho);return m?{x:g,z:i,turn:x>0?-Math.PI/2:Math.PI/2}:{x:i,z:g,turn:x>0?0:Math.PI}}const Io=[[-1,1],[1,1],[1,-1],[-1,-1]];function cs(s,t,m){const x=(o,e)=>o+(e-o)*s(),g=o=>{const[e,a]=Io[o];return[e*x(9.5,14.2),a*x(7.6,10.4)]},i=(o,e)=>{const[a,n]=Io[o];return s()<.56?[a*x(9.7,13.6),n*(n>0?13+34*e:13+84*e)]:[a*(17+50*e),n*x(7.7,10)]},f=Array.from({length:t},(o,e)=>{const a=Math.floor(s()*4),[n,r]=i(a,s()),[h,d]=g(a);return{seed:e*7919+13,x:n,z:r,turn:0,v:0,phase:s()*6,pace:x(1.05,1.65),tx:h,tz:d,corner:a,task:"in",rest:0,shown:!0}}),v=new Map,u=(o,e)=>Math.floor(o+200)*1e3+Math.floor(e+200);function l(o,e,a){if(o.task==="in")s()<.3?(o.task="out",[o.tx,o.tz]=i(o.corner,1)):(o.task="wait",o.rest=s()*1.6);else if(o.task==="wait"){if(e.walk!==2||(o.rest-=.1)>0)return;o.corner=(o.corner+(s()<.42?2:s()<.5?1:3))%4,o.task="cross",[o.tx,o.tz]=g(o.corner)}else if(o.task==="cross"){const[n,r]=Io[o.corner],h=m.filter(([d,c])=>d*n>0&&c*r>0);if(h.length&&s()<.36){const[d,c,p]=h[Math.floor(s()*h.length)];o.task="browse",o.rest=x(8,30),o.tx=d+x(-.8,.8)*Math.abs(Math.sin(p)),o.tz=c+x(-.8,.8)*Math.abs(Math.cos(p)),o.turn=p}else o.task="out",[o.tx,o.tz]=i(o.corner,1)}else o.task==="browse"?(o.task="in",[o.tx,o.tz]=g(o.corner)):(o.corner=Math.floor(s()*4),[o.x,o.z]=i(o.corner,1),[o.tx,o.tz]=g(o.corner),o.task="in",o.shown=s()<a)}return{people:f,step(o,e,a){v.clear();for(const n of f)if(n.shown){const r=u(n.x,n.z),h=v.get(r);h?h.push(n):v.set(r,[n])}for(const n of f){const r=n.tx-n.x,h=n.tz-n.z,d=Math.hypot(r,h);let c=0,p=0;if(d>.45){const A=n.pace*(n.task==="cross"?e.walk===2?1.12:1.9:1);c=r/d*A,p=h/d*A}else n.task==="browse"&&n.rest>0?n.rest-=o:l(n,e,a);if(n.shown)for(let A=-1;A<=1;A++)for(let y=-1;y<=1;y++)for(const z of v.get(u(n.x+A,n.z+y))??[]){const P=n.x-z.x,L=n.z-z.z,H=Math.hypot(P,L);if(z===n||H>.95||H<.001)continue;const U=(.95-H)*1.9/H;c+=P*U-L*U*.35,p+=L*U+P*U*.35}const b=Math.hypot(c,p),M=d>.45?1:.35,q=2.6,C=b>q?q/b:1;n.x+=c*C*M*o,n.z+=p*C*M*o,n.v+=((d>.45?Math.min(b,q):0)-n.v)*Math.min(1,o*6),n.phase+=n.v*o*4.4;const V=d>.45?Math.atan2(-p,c):n.turn;n.turn+=Math.atan2(Math.sin(V-n.turn),Math.cos(V-n.turn))*Math.min(1,o*5)}}}}function us(s){const m=Math.floor(s/47),x=(s-m*47)*17-140;return x>220?void 0:{way:m%2?-1:1,along:x}}const co=["naru","sorai","cola","orbit"],fs=[{every:47,from:9,lasts:16.4},{every:61,from:33,lasts:16.4},{every:53,from:47,lasts:16.4}],hs=s=>fs.map(({every:t,from:m,lasts:x},g)=>{const i=Math.floor((s-m)/t),f=s-m-i*t;return{clip:((i*3+g)%4+4)%4,level:f<x?Math.max(0,Math.min(1,f/.9,(x-f)/.9)):0}}),T={plain:0,ground:1,facade:2,roof:3,sign:4,poster:5,lamp:6,cloth:7,leaf:8,goods:9,gloss:10,shop:11,ticker:12},ds=s=>[16,8,0].map(t=>((s>>t&255)/255)**2.2);function ie(){const s=[],t=[];let m={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0};const x=(i,f,v,u)=>{const l=ds(m.colour);return s.push(...i,...f,v,u,...l,m.glow,m.kind,m.seed,m.sway,m.extra),s.length/16-1},g={use(i){return m={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0,...i},g},quad(i,f,v,u,l=[0,0,1,1]){const o=[f[0]-i[0],f[1]-i[1],f[2]-i[2]],e=[u[0]-i[0],u[1]-i[1],u[2]-i[2]],a=[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]],n=Math.hypot(...a)||1,r=a.map(d=>d/n),h=[x(i,r,l[0],l[1]),x(f,r,l[2],l[1]),x(v,r,l[2],l[3]),x(u,r,l[0],l[3])];return t.push(h[0],h[1],h[2],h[0],h[2],h[3]),g},box([i,f,v],[u,l,o],e=0){const a=Math.cos(e),n=Math.sin(e),r=(h,d,c)=>[i+h*u/2*a+c*o/2*n,f+d*l/2,v-h*u/2*n+c*o/2*a];return g.quad(r(-1,-1,1),r(1,-1,1),r(1,1,1),r(-1,1,1)).quad(r(1,-1,-1),r(-1,-1,-1),r(-1,1,-1),r(1,1,-1)),g.quad(r(1,-1,1),r(1,-1,-1),r(1,1,-1),r(1,1,1)).quad(r(-1,-1,-1),r(-1,-1,1),r(-1,1,1),r(-1,1,-1)),g.quad(r(-1,1,1),r(1,1,1),r(1,1,-1),r(-1,1,-1))},turned([i,f,v],u,l=10,o=1){const e=s.length/16;return u.forEach(([a,n],r)=>{const[h,d]=u[Math.max(0,r-1)],[c,p]=u[Math.min(u.length-1,r+1)],b=Math.hypot(p-d,c-h)||1,M=(p-d)/b,q=(h-c)/b;for(let C=0;C<=l;C++){const V=C/l*Math.PI*2;if(x([i+Math.cos(V)*a,f+n,v+Math.sin(V)*a*o],[Math.cos(V)*M,q,Math.sin(V)*M],C/l,r/(u.length-1)),r&&C){const A=e+r*(l+1)+C;t.push(A-l-2,A-1,A,A-l-2,A,A-l-1)}}}),g},wire(i,f,v=.05){g.quad([i[0],i[1]-v,i[2]],[f[0],f[1]-v,f[2]],[f[0],f[1]+v,f[2]],[i[0],i[1]+v,i[2]]);const u=f[0]-i[0],l=f[2]-i[2],o=Math.hypot(u,l)||1,e=-l/o*v,a=u/o*v;return g.quad([i[0]-e,i[1],i[2]-a],[f[0]-e,f[1],f[2]-a],[f[0]+e,f[1],f[2]+a],[i[0]+e,i[1],i[2]+a])},build:()=>({data:new Float32Array(s),indices:new Uint32Array(t)})};return g}const Ae=5527647,Xo=1776674,ke={x:24.5,y:10.3,z:19.5};function ps(s){const t=[],m=[],x=[],g=[],i=[],f=[],v=(l,o)=>l+(o-l)*s(),u=l=>l[Math.floor(s()*l.length)];return{m:ie(),random:s,between:v,pick:u,lights:t,vents:m,blocks:x,guests:g,lurkers:i,counters:f}}const ae={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9};function vs(s){const t=ie(),m=[],x=([f,v,u],l,o,e,a,n,r=0)=>{const h=s[0]-f,d=s[2]-u,c=Math.hypot(h,d),p=h/c,b=d/c,M=Math.cos(e),q=Math.sin(e),C=[b,0,-p],V=[-p*q,M,-b*q],A=[p*M,q,b*M],y=(z,P)=>[0,1,2].map(L=>[f,v,u][L]+C[L]*(z-.5)*l+V[L]*P*o+A[L]*r);for(let z=0;z<a;z++)for(let P=0;P<a;P++){const L=z/a,H=(z+1)/a,U=P/a,I=(P+1)/a,D=j=>n[0]+(n[2]-n[0])*j,B=j=>n[1]+(n[3]-n[1])*j;t.quad(y(L,U),y(H,U),y(H,I),y(L,I),[D(L),B(U),D(H),B(I)])}},g=[0,0,1,1],i=(f,v,u,l,o,e,a,n)=>t.use({kind:ae.beam,colour:a,seed:n}).turned([f,v,u],[[l,0],[(l+o)/2,e/2],[o,e]],28);i(38,.1,0,2.2,10,13,16730800,.11),t.use({kind:ae.face,colour:16734900,seed:.11,sway:4}),x([39.5,4,2],25.5,22.6,.5,40,g);for(let f=0;f<4;f++)t.use({kind:ae.word,colour:5955839,seed:.13,extra:f}),x([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],f*.22);m.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),i(-40,.1,0,1.6,6,9,4915160,.37),t.use({kind:ae.hand,colour:8060902,seed:.37,sway:3.5}),x([-40,2.4,0],24,24,.42,32,g);for(let f=0;f<4;f++)t.use({kind:ae.word,colour:16765024,seed:.41,extra:f}),x([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],f*.2);m.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),t.use({kind:ae.chef,colour:16756832,seed:.29,sway:1.6}),x([ke.x,ke.y+2.6,ke.z],9.4,10.4,.38,24,g),i(ke.x,ke.y+2.55,ke.z,1.6,3.4,5,16752704,.29),[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([f,v,u,l,o])=>{const e=[5810431,16730736,13623551,10119935][l];for(let a=0;a<5;a++)t.use({kind:ae.word,colour:e,seed:o,extra:a}),x([f,v,u],4.2,12.1,.3,1,[l/4,1,(l+1)/4,800/1536],a*.24);m.push({x:f,z:u+2,r:12,colour:e,power:.6,seed:o})});for(const f of[0,.5]){const l=[];for(let e=0;e<=30;e++){const a=e/30,n=4.6-a*8.6,r=1.25*Math.sin(Math.PI*Math.min(1,a*.93+.055)**.62)**.85+.05,h=r*1.08,d=r*.82;l.push(Array.from({length:17},(c,p)=>{const b=p/16*Math.PI*2;return[n,Math.cos(b)*h,Math.sin(b)*d]}))}t.use({kind:ae.koi,colour:16740400,seed:f});for(let e=0;e<30;e++)for(let a=0;a<16;a++)t.quad(l[e+1][a],l[e][a],l[e][a+1],l[e+1][a+1],[(e+1)/30,a/16,e/30,(a+1)/16]);t.use({kind:ae.fin,colour:16751200,seed:f});const o=(e,a,n,r)=>{for(let h=0;h<6;h++){const d=(c,p,b)=>[c[0]+(p[0]-c[0])*b,c[1]+(p[1]-c[1])*b,c[2]+(p[2]-c[2])*b];t.quad(d(e,a,h/6),d(e,a,(h+1)/6),d(r,n,(h+1)/6),d(r,n,h/6),[0,h/6,1,(h+1)/6])}};o([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),o([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),o([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const e of[-1,1])o([2.4,-.35,e*.75],[1.4,-.4,e*.8],[-.4,-.7,e*3],[1.3,-.6,e*3.1])}m.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let f=0;f<18;f++)for(const v of[-1,1])t.use({kind:ae.moth,colour:f%3?16765498:7012330,seed:f/18,extra:v}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return t.use({kind:ae.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...t.build(),spills:m}}const Ke=12,ms=18,Q={w:2304,h:2048,tall:768,wide:192,ticker:1920},Bo=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],jo=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function xs({m:s,random:t,between:m,pick:x,lights:g,vents:i}){function f(e,a,n,r,h,d=Math.floor(t()*Ke)){const c=r*.25,p=t(),b=jo[d%12],M=d/Ke,q=[M,Q.tall/Q.h,M+1/Ke,0],C=3.1;s.use({colour:Xo}).box([e,a,n],h==="z"?[c+.16,r+.16,.3]:[.3,r+.16,c+.16]),s.use({kind:T.sign,glow:C,seed:p}),h==="z"?s.quad([e-c/2,a-r/2,n+.17],[e+c/2,a-r/2,n+.17],[e+c/2,a+r/2,n+.17],[e-c/2,a+r/2,n+.17],q):s.quad([e-.17,a-r/2,n-c/2],[e-.17,a-r/2,n+c/2],[e-.17,a+r/2,n+c/2],[e-.17,a+r/2,n-c/2],q),g.push({x:h==="z"?e:e-2,z:h==="z"?n+2:n,r:r*1.05+1.5,colour:b,power:.36,high:!0,seed:p},{x:h==="z"?e:e-3,z:h==="z"?n+3:n,r:9,colour:b,power:.28*Math.max(.15,1-a/26),seed:p})}let v=[];const u=()=>{if(!v.length){v=Bo.map((e,a)=>a);for(let e=v.length-1;e>0;e--){const a=Math.floor(t()*(e+1));[v[e],v[a]]=[v[a],v[e]]}}return v.pop()};function l(e,a,n){const r=u(),h=Bo[r],d=t(),c=4.5,p=r>13,b=(y,z,P)=>a==="z"?[y,z,P]:[P,z,y];s.use({kind:T.shop,colour:h.light||3158840,seed:r+d*.98,glow:1,extra:c}).quad(e(0,0,.1),e(c,0,.1),e(c,3.45,.1),e(0,3.45,.1),[0,0,c,3.45]),s.use({colour:x([3813418,2830390,4861738,3095094]),seed:d}).box(e(-.12,1.9,.2),b(.26,3.8,.4)).box(e(c/2,3.52,.3),b(c+.2,.16,.6));const M=Math.floor(r/3),q=r%3/3,C=(Q.tall+M*Q.wide)/Q.h,V=.22;if(s.use({kind:T.sign,glow:p?.12:2.5,seed:p?.5:d}).quad(e(.05,3.62,.34),e(c-.05,3.62,.34),e(c-.05,4.75,.34-V),e(.05,4.75,.34-V),[q,C+Q.wide/Q.h,q+1/3,C]),h.power){const[y,,z]=e(c/2,0,1.7);g.push({x:y,z,r:6.2,colour:h.light,power:h.power,seed:p?.5:d})}const A=(y,z,P,L)=>{for(let H=0;H<=y;H++)s.use({kind:T.lamp,colour:z[H%z.length],glow:5,extra:5,seed:H/6%1}).box(e(c*H/y,P,L),[.15,.15,.15])};if(r===0){for(let L=0;L<5;L++)s.use({kind:T.cloth,colour:9382430,sway:1,seed:t()}).quad(e(.5+L*.72,2.3,.55),e(1.16+L*.72,2.3,.55),e(1.16+L*.72,3.3,.5),e(.5+L*.72,3.3,.5));const[y,z,P]=e(c-.5,5.2,.7);i.push({x:y,y:z,z:P,size:1.7,rise:9,warm:1,market:!1}),s.use({colour:Ae}).box([y,4.4,P],[.4,1.9,.4])}else if(r===1)A(14,[16765503,16727406,3528447],3.5,.65),A(14,[16727406,3528447,16765503],4.85,.3);else if(r===2)for(let y=0;y<3;y++)s.use({colour:16759088,kind:T.lamp,glow:1.6}).turned(e(.5+y%2*.5+(y===2?-.25:0),y===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(r===3||r===4){const y=r===3?16722474:2817930,z=e(c-.4,5.9,1);for(const P of[[1.7,.55],[.55,1.7]])s.use({kind:T.lamp,colour:y,glow:3.4,extra:r===3?6:0,seed:d}).box(z,a==="z"?[P[0],P[1],.3]:[.3,P[1],P[0]]);g.push({x:z[0],z:z[2],r:4.5,colour:y,power:.5,seed:d})}else if(r===6)for(let y=0;y<11;y++){const z=.4+y%4*.9+m(-.1,.1),P=Math.floor(y/4)*.72,L=e(z+(P?.3:0),P+.36,1.1+m(-.1,.15));s.use({colour:x([3878696,5592666,2500395]),seed:t()}).box(L,[.8,.68,.7],n);const H=(U,I)=>e(z+(P?.3:0)+U,P+.36+I,1.62);s.use({kind:T.shop,colour:8038655,seed:16+t()*.98,glow:1,extra:.6}).quad(H(-.3,-.22),H(.3,-.22),H(.3,.24),H(-.3,.24),[0,0,.6,.46])}else if(r===7){const y=e(c/2,6.6,1.2),z=1.25;for(let P=0;P<26;P++){const L=P/26*Math.PI*2,H=16*Math.sin(L)**3/16,U=(13*Math.cos(L)-5*Math.cos(2*L)-2*Math.cos(3*L)-Math.cos(4*L))/16;s.use({kind:T.lamp,colour:16726662,glow:5.5,extra:5,seed:P/13%1}).box(a==="z"?[y[0]+H*z,y[1]+U*z,y[2]]:[y[0],y[1]+U*z,y[2]+H*z],[.2,.2,.2])}g.push({x:y[0],z:y[2],r:6,colour:16726662,power:.7,seed:d})}else if(r===8)for(let y=0;y<6;y++)s.use({colour:12109e3,seed:t()}).box(e(.6+y%3*.95,.22+Math.floor(y/3)*.4,1),b(.85,.38,.6),0).use({kind:T.goods,colour:9417924,seed:t()*.9,glow:.5}).box(e(.6+y%3*.95,.43+Math.floor(y/3)*.4,1),b(.7,.06,.46));else if(r===12){const y=e(.35,1.5,.65);s.use({kind:T.lamp,colour:16777215,glow:2,extra:7}).turned(y,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([y[0],y[1]+1.5,y[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(r===13)for(let y=0;y<3;y++)s.use({colour:4863268}).box(e(1+y*1.2,.5,1),b(1,1,.5)).use({kind:T.goods,colour:x([9058858,3824250,10127962]),seed:t()*.9,glow:.3}).box(e(1+y*1.2,1.03,1),b(.9,.1,.42))}function o(e,a,n,r){s.use({kind:T.poster,glow:1.9,seed:r,extra:1}).quad(e,a,[a[0],a[1]+n,a[2]],[e[0],e[1]+n,e[2]],[0,1,1,0]);const h=-(a[2]-e[2]),d=a[0]-e[0],c=Math.hypot(h,d)||1;s.use({colour:Ae});for(let p=0;p<=4;p++){const b=p/4;s.wire([e[0]+(a[0]-e[0])*b,e[1]-.3,e[2]+(a[2]-e[2])*b],[e[0]+(a[0]-e[0])*b-d/c*0,e[1]-1.6,e[2]+(a[2]-e[2])*b],.07)}g.push({x:(e[0]+a[0])/2-h/c*-4,z:(e[2]+a[2])/2+d/c*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}return{hanging:f,shopFront:l,poster:o}}const gs=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function ws(s){const{m:t,random:m,between:x,pick:g,lights:i,vents:f,blocks:v,guests:u}=s,{hanging:l,shopFront:o,poster:e}=xs(s);function a(r,h,d,c,p,b){const M=h-r,q=c-d;t.use({kind:T.roof,colour:g([4934997,5722959,4147022,5917253]),seed:m()}).quad([r,p,c],[h,p,c],[h,p,d],[r,p,d],[0,0,M,q]),t.use({colour:6973290,seed:.3});for(const y of[d+.15,c-.15])t.box([(r+h)/2,p+.45,y],[M,.9,.3]);for(const y of[r+.15,h-.15])t.box([y,p+.45,(d+c)/2],[.3,.9,q-.6]);if(b)return;const C=r+M*x(.2,.8),V=d+2.6;t.use({colour:7828076,seed:.5}).box([C,p+1.4,V],[3.2,2.8,3.2]).use({colour:2830390}).box([C,p+1.1,V+1.62],[1,2.1,.06]),t.use({colour:16767392,glow:4,kind:T.lamp}).box([C,p+2.45,V+1.7],[.5,.16,.16]),i.push({x:C,z:V+2.6,r:3.6,colour:16761466,power:.5,high:!0});const A=Math.max(1,Math.floor(q/8));for(let y=0;y<A;y++){const z=d+q*(y+.62)/A,P=Math.floor(x(2,Math.min(7,M/2)));for(let L=0;L<P;L++){const H=r+1.6+L*1.75;if(H>h-1.4)break;t.use({colour:10132638,seed:m()}).box([H,p+.65,z],[1.35,1.1,1]),t.use({colour:1381914,extra:5,seed:m()}).turned([H,p+1.21,z],[[.44,0],[.42,.03],[.01,.03]],12)}t.use({colour:8093574}).box([r+M*.5,p+.22,z+1.1],[M*.8,.16,.16]).box([r+M*.5,p+.22,z+1.4],[M*.8,.1,.1])}if(m()<.55){const y=h-2.6,z=c-2.8;t.use({colour:10259316,seed:m()}).turned([y,p+1.5,z],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:Ae});for(const[P,L]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box([y+P*.85,p+.75,z+L*.85],[.12,1.5,.12])}if(m()<.6){const y=r+M*.3,z=d+q*.3,P=x(4,9);t.use({colour:Ae}).wire([y,p,z],[y,p+P,z],.06),t.box([y,p+P/2,z],[.12,P,.12]).use({colour:16722464,kind:T.lamp,glow:5,seed:.77,extra:2}).box([y,p+P,z],[.28,.28,.28])}if(m()<.5){const y=d+q*.5,z=r+1.5,P=Math.min(h-1.5,z+7);t.use({colour:Ae}).box([z,p+1.1,y],[.08,2.2,.08]).box([P,p+1.1,y],[.08,2.2,.08]).wire([z,p+2.1,y],[P,p+2.1,y],.025);for(let L=z+.5;L<P-.6;L+=.95)t.use({colour:g([14210248,9348792,12085852,13218410,5991306]),kind:T.cloth,sway:1,extra:3}).quad([L,p+1.05,y],[L+.7,p+1.05,y],[L+.7,p+2.1,y],[L,p+2.1,y]).quad([L+.7,p+1.05,y-.02],[L,p+1.05,y-.02],[L,p+2.1,y-.02],[L+.7,p+2.1,y-.02])}m()<.5&&f.push({x:r+M*.7,y:p+1.4,z:d+q*.4,size:1.6,rise:5,warm:.1,market:!1})}function n(r,h,d,c,p,b=Math.floor(m()*4),M=!0,q=0,C=!1){const V=m(),A=g(gs);v.push({x0:r,x1:h,z0:d,z1:c,h:p});const y=(z,P)=>{const L=Math.hypot(P[0]-z[0],P[2]-z[2]);t.use({kind:T.facade,colour:A,seed:b+V*.98,glow:M?1:0,extra:L}).quad([z[0],0,z[2]],[P[0],0,P[2]],[P[0],p,P[2]],[z[0],p,z[2]],[0,0,L,p])};if(y([r+q,0,c],[h,0,c]),y([r,0,d],[r,0,c-q]),q&&y([r,0,c-q],[r+q,0,c]),y([h,0,c],[h,0,d]),y([h,0,d],[r,0,d]),q?t.use({kind:T.roof,colour:4934997,seed:.4}).quad([r+q,p,c],[h,p,c],[h,p,d],[r+q,p,d],[0,0,9,9]).quad([r,p,c-q],[r+q,p,c],[r+q,p,d],[r,p,d],[0,0,9,9]):a(r,h,d,c,p,C),b===0)for(let z=7.2;z<p-2;z+=3.2)for(const[P,L,H,U]of[[r+1,c,h-1,c],[r,d+1,r,c-1]]){const I=L===U,D=I?H-P:U-L,B=(P+H)/2,j=(L+U)/2;t.use({colour:A,seed:V}).box(I?[B,z-.1,j+.6]:[B-.6,z-.1,j],I?[D,.2,1.2]:[1.2,.2,D]),t.use({colour:9277588,seed:V}).box(I?[B,z+.5,j+1.17]:[B-1.17,z+.5,j],I?[D,1,.07]:[.07,1,D]);for(let te=1.5;te<D-1;te+=x(2.4,6)){const qe=I?[P+te,z+.4,j+.7]:[B-.7,z+.4,L+te];m()<.5?t.use({colour:11053220}).box(qe,[.8,.75,.8]):t.use({colour:g([13156528,9348792,12085852,5991306,13214282]),kind:T.cloth,sway:1,extra:3}).box([qe[0],z+1.25,qe[2]],I?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let z=4.4;z<p;z+=b===2?3.2:6.4)t.use({colour:A,seed:V}).box([(r+q+h)/2,z,c+.12],[h-r-q,.3,.3]).box([r-.12,z,(d+c-q)/2],[.3,.3,c-d-q]);if(M){if(p>14&&(c<0&&c>-30&&(l(r+q+1.3,x(9,p-7),c+1,x(6,9),"z"),h-r>12&&l(h-1.4,x(9,p-6),c+1,x(5,8),"z")),r>0))for(let z=d+2;z<c-q-1;z+=x(5,9))l(r-1.1,x(7.5,Math.min(p-5,22)),z,x(4,8),"x");if(c<0&&c>-30)for(let z=r+q+.2;z<h-4.4;z+=4.8)o((P,L,H)=>[z+P,L,c+H],"z",0);if(r>0&&r<20&&c>-30)for(let z=d+.3;z<c-q-4.4;z+=4.8)o((P,L,H)=>[r-H,L,z+P],"x",-Math.PI/2);if(p>12)for(let z=0;z<5;z++){const P=x(5.2,8.5),L=c+.22;t.use({colour:789777});let H=[r+q,P,L];for(let U=r+q+3;U<h;U+=3){const I=[U,P+x(-.35,.35),L];t.wire(H,I,.035),H=I}}t.use({colour:4014406,seed:V}).box([h-.5,p/2,c+.18],[.22,p,.22]).box([r-.18,p/2,c-q-.6],[.22,p,.22])}}n(J,34,-34,-K,31,1,!0,8);{const h=[J-.3,8,-K-8.1],d=[J+7.8,8,-K+.4];e(h,d,5.1,0),e([h[0],8+6.4,h[2]],[d[0],8+6.4,d[2]],5.1,3),e([h[0],8+12.8,h[2]],[d[0],8+12.8,d[2]],5.1,5)}n(35,50,-33,-K,22,0),n(51,66,-35,-K,28,2),n(67,90,-34,-K,19,3),n(J,33,-68,-48,26,3),n(34,56,-70,-48,38,1,!1),n(57,84,-70,-48,30,2,!1),n(J,36,-94,-69,40,2),n(37,66,-100,-72,48,1,!1),n(J,40,-150,-96,52,1,!1),n(-32,-J,-33,-K,24,3),n(-47,-33,-33,-K,32,0),n(-66,-48,-34,-K,21,2),n(-34,-J,-66,-48,34,1),n(-60,-35,-68,-48,26,0,!1),n(-38,-J,-94,-68,30,3),n(-70,-39,-98,-70,44,2,!1),n(-44,-J,-150,-97,46,1,!1),n(-31,-J,K,27,11,3,!1,0,!0),n(-46,-32,K,29,14.5,0,!1),n(-32,-J,28,46,9,2,!1),n(-70,-47,K,40,12,3,!1),n(J,32,K,26,8.5,3,!0,0,!0),n(33,47,K,28,13,0),n(48,70,K,30,10,2),n(J,38,27,46,12,2);{t.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const b of[-29.5,-18.5])for(const M of[19,26])t.use({colour:3812386}).box([b,11+1.6,M],[.14,3.2,.14]);for(let b=0;b<=4;b++){const M=19+7*b/4;for(let q=0;q<=12;q++){const C=q/12,V=.55*Math.sin(C*Math.PI);t.use({colour:16758629,glow:5,kind:T.lamp,seed:m(),sway:.4}).turned([-29.5+(-18.5- -29.5)*C,11+3.05-V,M],[[.02,0],[.1,.08],[.02,.17]],6)}t.use({colour:Xo}).wire([-29.5,11+3.2,M],[(-29.5+-18.5)/2,11+2.68,M],.015).wire([(-29.5+-18.5)/2,11+2.68,M],[-18.5,11+3.2,M],.015)}for(let b=0;b<6;b++){const M=-27.9+b%3*3.9,q=19+1.8+Math.floor(b/3)*3.4;t.use({colour:9067064}).turned([M,11+.8,q],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([M,11+.5,q],[.1,.7,.1]);for(const C of[-1,1])t.use({colour:3025452}).box([M+C*.85,11+.45,q],[.42,.5,.42]);for(const C of[-1,1])m()<.8&&u.push({x:M+C*.8,y:11+.2,z:q+x(-.3,.3),turn:C>0?Math.PI:0,seed:Math.floor(m()*900)});t.use({colour:16765066,glow:4,kind:T.lamp}).box([M,11+.95,q],[.1,.14,.1])}i.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}}function ys({m:s,random:t,between:m,pick:x,lights:g}){{s.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),s.use({colour:10264485,kind:T.gloss});for(const u of[-2.9,-1.5,1.5,2.9])s.box([0,10.4+.12,-41+u],[260,.12,.1]);for(let u=-96;u<=96;u+=16)s.use({colour:7171955,seed:.6}).box([u,10.4/2-.5,-41],[1.7,10.4-1,2.4]),s.use({colour:Ae}).box([u+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([u+8,10.4+5,-41],[.14,.14,8.6]);for(let u=-14;u<=14;u+=7)s.use({colour:16769712,glow:4,kind:T.lamp}).box([u,10.4-1.32,-41+3.6],[1.6,.1,.2]),g.push({x:u,z:-39,r:7,colour:16765338,power:.6})}const i=(f,v,u,l,o=!0)=>{const e=t();s.use({colour:3948614}).box([f,3.6,v],[.16,7.2,.16]).box([f+u*.9,7.15,v+l*.9],[Math.abs(u)*1.9+.1,.1,Math.abs(l)*1.9+.1]),s.use({colour:o?16767400:13624575,glow:6,kind:T.lamp,extra:8,seed:e}).box([f+u*1.6,7.05,v+l*1.6],[Math.abs(u)*.7+.28,.09,Math.abs(l)*.7+.28]),g.push({x:f+u*2,z:v+l*2,r:11,colour:o?16763276:11850495,power:.62,seed:e,pole:!0})};for(const f of[-84,-66,-50,-30,-18,18,30,42])for(const v of[-1,1])i(v*(Me+.5),f,-v,0);for(const f of[-60,-44,-28,28,44,60])for(const v of[-1,1])i(f,v*(je+.4),0,-v,!1);for(const[f,v]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const u=f*(Me+.7),l=v*(je+.7);s.use({colour:3159098}).box([u,3,l],[.18,6,.18]).box([u-f*1.8,5.9,l],[3.6,.12,.12]).box([u,5.4,l-v*1.2],[.12,.12,2.4]),s.use({colour:1316378}).box([u-f*3,5.9,l],[1.35,.46,.3]).box([u,5.4,l-v*2.1],[.3,.46,1.35]).box([u,2.9,l],[.4,.8,.4]),g.push({x:f*5.5,z:v*4.6,r:13,colour:16767144,power:.62});for(let o=0;o<3;o++)s.use({kind:T.lamp,colour:[2490288,16758058,16723748][o],glow:7,extra:10+o}).box([u-f*3+(o-1)*.42,6,l],[.34,.36,.36]),s.use({kind:T.lamp,colour:[2490288,16758058,16723748][o],glow:7,extra:13+o}).box([u,5.5,l-v*2.1+(o-1)*.42],[.36,.36,.34]);for(let o=0;o<2;o++)s.use({kind:T.lamp,colour:[2490288,16723748][o],glow:7,extra:16+o}).box([u,2.7+o*.36,l],[.44,.3,.44])}s.use({colour:789777});for(const f of[18,-18])for(let v=0;v<3;v++){let u=[f,8.4+v*.5,46];for(const l of[30,14,-14,-30]){const o=[f,8.4+v*.5,l],e=[f,7.8+v*.5,(u[2]+l)/2];s.wire(u,e,.03).wire(e,o,.03),u=o}}for(const f of[-90,-78,-60,-26,24,36])for(const v of[-1,1]){const u=v*(Me+1.3),l=m(4.2,5.6);s.use({colour:3877922}).box([u,l*.35,f],[.24,l*.7,.24]).use({colour:2762274}).box([u,.06,f],[1.5,.1,1.5]);for(let o=0;o<9;o++){const e=o*2.4,a=m(.2,1.1),n=m(.75,1.25);s.use({kind:T.leaf,colour:x([5008188,6060606,4020794]),seed:t(),sway:.7}).turned([u+Math.cos(e)*a,l*.6+m(0,1.6),f+Math.sin(e)*a],[[.05,-n],[n*.8,-n*.55],[n,0],[n*.75,n*.55],[.03,n*.95]],7)}}}function bs({m:s,random:t,between:m,pick:x,lights:g,vents:i,lurkers:f}){for(const[u,l,o]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let e=0;e<2;e++){const a=u+(o?0:e*1.15),n=l+(o?e*1.15:0);s.use({colour:e?13225684:11545130}).box([a,.95,n],[1.05,1.9,.8]).use({colour:e?12576511:16773336,glow:3,kind:T.goods,seed:40+e}).quad([a-.45,.7,n+.42],[a+.45,.7,n+.42],[a+.45,1.75,n+.42],[a-.45,1.75,n+.42],[0,0,2.4,1.6]),g.push({x:a,z:n+1.3,r:3.6,colour:14085375,power:.7})}for(let u=0;u<14;u++){const l=(u%2?1:-1)*(Me+.9),o=u<7?-36+u*.75:20+u*.75;s.use({colour:x([10104880,3359311,11580600])}).box([l,.55,o],[1.5,.06,.06]).use({colour:1118742});for(const e of[-.55,.55])s.box([l+e,.33,o],[.62,.62,.05])}for(const[u,l]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])i.push({x:u,y:.1,z:l,size:2,rise:8,warm:0,market:!1});const v=(u,l)=>{for(let o=0;o<7;o++){const e=m(.28,.55);s.use({colour:x([1052948,1381916,1845794,2302762]),kind:o%3?T.gloss:T.plain,extra:24,seed:t()}).turned([u+m(-.9,.9),0,l+m(-.5,.5)],[[e*.8,0],[e,e*.4],[e*.8,e],[e*.2,e*1.3],[.08,e*1.6]],7)}for(let o=0;o<3;o++)s.use({colour:x([8018741,7033142]),extra:24,seed:t()}).box([u+m(-1.2,1.2),.2,l+m(-.7,.7)],[m(.5,.9),.4,m(.4,.7)],t()*3)};for(const[u,l]of[[-31.6,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])v(u,l);for(const[u,l]of[[33.2,-10.4],[-32.6,-10.2],[13.2,28.6],[-13,35]]){s.use({colour:4860956,extra:24,seed:.1}).turned([u,0,l],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),s.use({kind:T.lamp,colour:16742944,glow:9,extra:9,seed:t()}).turned([u,.8,l],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),g.push({x:u,z:l,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),i.push({x:u,y:1.6,z:l,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let o=0;o<4;o++){const e=o*1.7+t(),a=m(1,1.4);f.push({x:u+Math.cos(e)*a,y:0,z:l+Math.sin(e)*a,turn:Math.PI-e+Math.PI*2,seed:Math.floor(t()*900)})}}for(let u=0;u<26;u++){const l=u%2,o=l?m(19,68):m(-60,-19);f.push({x:o,y:0,z:-12.35,turn:-Math.PI/2+m(-.7,.7),seed:Math.floor(t()*900)})}for(const[u,l]of[[-31.9,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])i.push({x:u,y:.2,z:l,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:u,y:l,z:o}=ke;for(const[e,a]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.use({colour:2829876}).box([u+e*2,l-.9,o+a*2],[.3,1.8,.3]).wire([u+e*2,l-1.8,o+a*2],[u-e*2,l,o+a*2],.05);s.use({colour:1921352,kind:T.gloss,extra:3}).turned([u,l,o],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([u,l+2,o],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),s.use({kind:T.ticker,colour:16753962,glow:5}).turned([u,l+.4,o],[[3.62,0],[3.62,1.6]],48),s.use({kind:T.lamp,colour:16760944,glow:3,extra:0}).turned([u,l+2.5,o],[[1.9,0],[1.9,.08],[1.6,.1]],30),g.push({x:u-3,z:o+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}}function ks({m:s,random:t,between:m,pick:x,lights:g,vents:i,counters:f}){function v(l,o,e,a,n){const r={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[a],h=Math.cos(r),d=Math.sin(r),c=(C,V,A)=>[l+C*h+A*d,V,o-C*d+A*h],p=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][n%7],b=e/2;s.use({colour:5914412,seed:.2}).box(c(0,.5,.55),[e*.94,1,.7],r).use({colour:3352095}).box(c(0,.9,-.95),[e*.94,1.8,.16],r);for(const C of[-b,b])for(const V of[-1,1])s.use({colour:2893346}).box(c(C*.97,1.3,V),[.09,2.6,.09],r);s.use({kind:T.goods,colour:x([14251819,13187374,14201404,9416255,14727562]),seed:n+t()*.9,glow:.7}).quad(c(-b*.92,1.03,.88),c(b*.92,1.03,.88),c(b*.92,1.03,.22),c(-b*.92,1.03,.22),[0,0,e,.66]),s.use({kind:T.cloth,colour:p,seed:t(),sway:.35,extra:1}).quad(c(-b*1.06,2.35,1.5),c(b*1.06,2.35,1.5),c(b*1.06,3.02,0),c(-b*1.06,3.02,0),[0,0,e,1]).quad(c(b*1.06,2.5,-1.25),c(-b*1.06,2.5,-1.25),c(-b*1.06,3.02,0),c(b*1.06,3.02,0),[0,0,e,1]),s.use({kind:T.cloth,colour:p,seed:t(),sway:1,extra:1}).quad(c(-b*1.06,1.98,1.52),c(b*1.06,1.98,1.52),c(b*1.06,2.36,1.5),c(-b*1.06,2.36,1.5),[0,0,e,.3]),s.use({colour:16764810,glow:6,kind:T.lamp,extra:3,seed:t()}).box(c(0,2.2,.75),[e*.7,.07,.09],r);for(const C of[-b,b])s.use({colour:n%3?16730662:16756816,glow:3.6,kind:T.lamp,extra:3,seed:t(),sway:1}).turned(c(C*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[M,,q]=c(0,0,1.3);if(g.push({x:M,z:q,r:5.2,colour:n%3?16751178:16757860,power:1.5,market:!0,seed:t()}),n%2===0){const[C,,V]=c(m(-b*.5,b*.5),0,.4);i.push({x:C,y:1.6,z:V,size:1.5,rise:8,warm:1,market:!0}),s.use({colour:16734748,glow:3.4,kind:T.lamp,extra:4,seed:t()}).box([C,1.06,V],[.7,.06,.4],r)}for(let C=0;C<3;C++)if(t()<.6){const V=c(-b*.7+C*b*.7,.24,1.75);s.use({colour:x([11549230,3108782,13676608])}).turned([V[0],0,V[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const C=c(b+.55,.3,-.5);s.use({colour:x([8018741,4156298])}).box(C,[.7,.6,.5],r+m(-.3,.3)).use({colour:x([13187374,9416255,14251819]),kind:T.goods,seed:t()}).box([C[0],.62,C[2]],[.58,.08,.4],r)}for(const C of[-.3,.3]){const[V,,A]=c(C*e,0,2.2);f.push([V,A,r+Math.PI/2+Math.PI])}}let u=0;for(let l=-20;l>-37;l-=5)l<-28&&v(15.2,l,3.9,"left",u),v(-15.2,l,3.9,"right",u++);for(let l=17;l<42;l+=5)u++,l%3===1&&v(13.6,l,3.9,"left",u),v(-15.2,l,3.9,"right",u++);for(let l=22;l<62;l+=5.2)u++,u%3===0&&v(l,-9.9,4.1,"near",u),v(l+1.4,11.6,4.1,"far",u++);for(let l=-22;l>-62;l-=5.2)u++,u%3===0&&v(l,-9.9,4.1,"near",u),v(l-1,11.6,4.1,"far",u++);for(let l=-58;l<=58;l+=7.4)if(Math.abs(l)>17){s.use({colour:Xo});for(let o=0;o<8;o++){const e=r=>6.6-1.5*Math.sin(r*Math.PI),a=o/8,n=(o+1)/8;s.wire([l,e(a),-12.5+25*a],[l,e(n),-12.5+25*n],.02)}for(let o=1;o<12;o++){const e=o/12,a=-12.5+25*e;s.use({colour:(o+Math.round(l))%3?16732456:16759648,glow:3.4,kind:T.lamp,extra:3,seed:t(),sway:1}).turned([l,6-1.5*Math.sin(e*Math.PI),a],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9)}g.push({x:l,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:l,z:5,r:9,colour:16744512,power:.5,market:!0})}}function zs(s){const t=ps(s);ws(t),ys(t),ks(t),bs(t);const{m,lurkers:x,lights:g,vents:i,blocks:f,counters:v,guests:u}=t;return{...m.build(),lurkers:x,lights:g,vents:i,blocks:f,counters:v,guests:u}}const Ms=()=>ie().use({kind:T.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build();function qs(){const s=ie();for(const t of[-1,1])s.use({sway:t<0?1:2,extra:2}).box([0,.42,t*.1],[.17,.84,.15]).use({sway:t<0?1:2,extra:4,colour:1381658}).box([.05,.05,t*.1],[.27,.1,.12]);s.use({extra:1}).turned([0,.76,0],[[.13,0],[.17,.1],[.17,.3],[.2,.52],[.16,.64],[.06,.7]],9,1.3);for(const t of[-1,1])s.use({sway:t<0?3:4,extra:1}).box([0,1.1,t*.27],[.11,.56,.1]);s.use({extra:3}).turned([.02,1.46,0],[[.04,0],[.1,.05],[.115,.14],[.1,.23],[.02,.28]],9),s.use({extra:5}).turned([-.015,1.55,0],[[.12,0],[.13,.08],[.1,.19],[.01,.23]],9),s.use({sway:6,extra:6}).box([-.02,.98,.34],[.3,.3,.1]),s.use({sway:5,extra:4,colour:2369066}).box([.12,1.7,0],[.02,.8,.02]);for(let t=0;t<8;t++){const m=t/8*Math.PI*2,x=(t+1)/8*Math.PI*2,g=(i,f,v)=>[.12+Math.cos(i)*f,v,Math.sin(i)*f];s.use({sway:5,extra:7,seed:t%2?.3:0,kind:T.cloth}).quad(g(x,.62,1.88),g(m,.62,1.88),g(m,.36,2.08),g(x,.36,2.08)).quad(g(x,.36,2.08),g(m,.36,2.08),g(m,.01,2.16),g(x,.01,2.16))}return s.build()}function Ps(){const s={kind:T.gloss,extra:1},t={kind:T.gloss,colour:724500,extra:2},m={colour:855312},x=(o,e,a,n,r)=>{for(const h of[-1,1])o.use({kind:T.lamp,colour:16773590,glow:9,extra:20}).box([a,n,h*r],[.12,.17,.34]).use({kind:T.lamp,colour:16718866,glow:5,extra:21}).box([e,n+.08,h*r],[.1,.16,.36])},g=(o,e,a,n,r=.33)=>{o.use(m);for(const h of[e,a])for(const d of[-1,1])o.box([h,r,d*n],[r*1.8,r*1.9,.2])},i=ie();{const o=i,e=(a,n,r,h,d,c,p,b)=>{const M=(q,C,V)=>[q,C,V];o.quad(M(a,r,d),M(n,r,d),M(n-b,h,c),M(a+p,h,c)).quad(M(n,r,-d),M(a,r,-d),M(a+p,h,-c),M(n-b,h,-c)),o.quad(M(n,r,d),M(n,r,-d),M(n-b,h,-c),M(n-b,h,c)).quad(M(a,r,-d),M(a,r,d),M(a+p,h,c),M(a+p,h,-c)),o.quad(M(a+p,h,c),M(n-b,h,c),M(n-b,h,-c),M(a+p,h,-c))};o.use(s),e(-2.22,2.22,.28,.62,.84,.88,.02,.04),e(-2.2,2.18,.62,.88,.88,.78,.16,.34),o.use(t),e(-1.75,1,.88,1.36,.76,.58,.42,.72),o.use(s),e(-1.3,.28,1.35,1.42,.6,.54,.05,.05),x(o,-2.2,2.2,.62,.62),g(o,-1.35,1.4,.8),o.use({kind:T.lamp,colour:16761962,glow:4,extra:22}).box([-.45,1.5,0],[.2,.17,.5])}const f=ie();{const o=f;o.use(s).turned([.1,.22,0],[[.3,0],[1.9,.12],[2.3,.34],[1.7,.62],[.6,.74]],18,.43).box([-1.7,.62,0],[1.4,.22,1.7]).box([-2.2,.86,0],[.4,.06,1.9]),o.use(t).turned([.35,.72,0],[[1.15,0],[.95,.26],[.4,.4],[.01,.42]],16,.62);for(const e of[-1,1])o.use({kind:T.lamp,colour:5818623,glow:2.4}).box([-.2,.3,e*1],[1.7,.05,.06]).use({kind:T.lamp,colour:e>0?16718370:2775807,glow:14,extra:25,seed:e>0?0:.5}).box([.2,1.2,e*.4],[.34,.2,.66]);x(o,-2.4,2.25,.5,.5)}const v=ie();{const o=v;o.use(s).box([0,.62,0],[4.8,.7,1.7]).box([-.55,1.45,0],[3.7,1.15,1.66]).use(t).box([1.62,1.28,0],[.8,.72,1.52]).box([-.6,1.55,0],[2.6,.5,1.7]).use({colour:12106429}).box([-.6,2.06,0],[3.2,.06,1.3]),x(o,-2.42,2.42,.68,.62),g(o,-1.55,1.6,.8)}const u=ie();{const o=u;o.use(s).box([0,1.05,0],[10.4,1.4,2.4]).box([0,2.85,0],[10.3,.4,2.36]).use({colour:16770749,glow:1.5,kind:T.lamp,extra:23}).box([0,2.2,0],[10.2,.92,2.3]).use(t).box([5.12,2.05,0],[.16,1.2,2.2]).use({colour:13159116}).box([-1.5,3.12,0],[2.6,.24,1.6]).box([2.4,3.1,0],[1.4,.18,1.3]).use({colour:16756804,glow:4,kind:T.lamp}).box([5.22,2.82,0],[.06,.28,1.7]),x(o,-5.22,5.24,.75,.9),g(o,-3.2,3.4,1.12,.46)}const l=ie();return l.use(s).box([-.35,.62,0],[1,.3,.3]).box([.55,.7,0],[.18,.8,.34]).use(m).box([.72,.26,0],[.5,.5,.11]).box([-.66,.26,0],[.5,.5,.12]).use({extra:1,colour:2765120}).turned([-.2,.78,0],[[.17,0],[.2,.3],[.22,.5],[.06,.66]],8,1.2).use({kind:T.gloss,colour:14210252,extra:2}).turned([-.16,1.4,0],[[.1,0],[.16,.1],[.14,.24],[.01,.31]],9).use({colour:10107434}).box([-.82,1,0],[.44,.44,.44]).use({kind:T.lamp,colour:16773590,glow:9,extra:20}).box([.78,.95,0],[.1,.16,.2]).use({kind:T.lamp,colour:16718866,glow:5,extra:21}).box([-.92,.7,0],[.06,.12,.2]),[i.build(),v.build(),u.build(),l.build(),f.build()]}function Ss(){const s=ie();return s.use({kind:T.gloss,colour:11186872,extra:3}).box([0,.9,0],[17.6,1.2,2.8]).box([0,2.95,0],[17.4,.5,2.76]).use({colour:10104634,kind:T.gloss,extra:3}).box([0,1.42,0],[17.62,.2,2.84]),s.use({colour:16773330,glow:2.2,kind:T.lamp,extra:23}).box([0,2.1,0],[17.2,1.2,2.72]).use({colour:13225168}).box([-3,3.3,0],[4,.3,1.8]).box([4,3.3,0],[4,.3,1.8]),s.build()}const Cs=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],Lt=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],Wo=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Ko=s=>{const t=Math.hypot(...s);return[s[0]/t,s[1]/t,s[2]/t]};function Ls(s,t,m,x,g){const i=Ko(Cs(t,m)),f=Ko(Lt([0,1,0],i)),v=Lt(i,f),u=1/Math.tan(x*Math.PI/360),l=1,o=420,e=(o+l)/(l-o),a=2*o*l/(l-o),n=u/g,r=-Wo(f,t),h=-Wo(v,t),d=-Wo(i,t);for(let c=0;c<3;c++)s[c*4]=f[c]*n,s[c*4+1]=v[c]*u,s[c*4+2]=i[c]*e,s[c*4+3]=-i[c];return s[12]=r*n,s[13]=h*u,s[14]=d*e+a,s[15]=-d,[-i[0],-i[1],-i[2]]}const Ts=s=>[16,8,0].reduce((t,m)=>t|Math.round(((s>>m&255)/255)**2.2*255)<<m,0);function Us(){const s=(x,g,i)=>{const f=document.createElement("canvas");f.width=x,f.height=g;const v=f.getContext("2d"),u=v.createImageData(x,g);for(let l=0;l<g;l++)for(let o=0;o<x;o++){const e=(l*x+o)*4;u.data[e]=u.data[e+1]=u.data[e+2]=255,u.data[e+3]=Math.round(Math.max(0,Math.min(1,i((o+.5)/x,(l+.5)/g)))*255)}return v.putImageData(u,0,0),Ee.from(f,!0)},t=s(128,128,(x,g)=>{const i=((x-.5)**2+(g-.5)**2)*4;return Math.max(0,1-i)**2/(1+5*i)}),m=s(128,64,(x,g)=>{const i=Math.abs(g-.5)*2,f=.16+.74*x;return Math.exp(-((i/f)**2)*2.6)*Math.min(1,x*14)*(1-x)**1.3*(1-i**6)});return{round:t,beam:m}}const Zo=bt.VERTEX|bt.COPY_DST,Ft=({data:s})=>{const t=new Qo({data:s,usage:Zo}),m=(x,g)=>({buffer:t,format:x,stride:64,offset:g*4});return{aPosition:m("float32x3",0),aNormal:m("float32x3",3),aUV:m("float32x2",6),aColour:m("float32x4",8),aLook:m("float32x4",12)}};function He(s){const t=new Float32Array(s*4),m=new Float32Array(s*4),x=[t,m].map(i=>new Qo({data:i,usage:Zo}));let g=0;return{place:t,habit:m,own:{iPlace:{buffer:x[0],format:"float32x4",stride:16,offset:0,instance:!0},iHabit:{buffer:x[1],format:"float32x4",stride:16,offset:0,instance:!0}},clear(){g=0},add(i,f,v,u,l,o,e,a){g>=s||(t.set([i,f,v,u],g*4),m.set([l,o,e,a],g*4),g++)},send(i){if(i.visible=g>0,i.geometry.instanceCount=g,g)for(const f of x)f.update()},get used(){return g}}}const $o=s=>new Jo({attributes:Ft(s),indexBuffer:s.indices}),Tt=(s,t)=>new Jo({attributes:{...Ft(s),...t.own},indexBuffer:s.indices,instanceCount:1});function uo(s,t=!0){const m={buffer:new Qo({data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),usage:Zo}),format:"float32x2",stride:8,offset:0},{iPlace:x}=s.own;return new Jo({attributes:t?{aPosition:m,...s.own}:{aPosition:m,iPlace:x},indexBuffer:new Uint32Array([0,1,2,0,2,3]),instanceCount:1})}function Vs(){const s=t=>Object.assign(new Qt,{depthTest:!0,depthMask:!0,culling:!0,blend:!1},t);return{solid:s({}),flipped:s({clockwiseFrontFace:!0}),twoSided:s({culling:!1}),thin:s({depthMask:!1,culling:!1,blend:!0,blendMode:"normal"})}}const ye=192,Hs=12;function Fs(){const s=document.createElement("canvas");s.width=s.height=ye*2;const t=s.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,ye*2,ye*2);const m=Ee.from(s,!0);m.source.autoGenerateMipmaps=!0,m.source.style.mipmapFilter="linear";const x=co.map(()=>{}),g=co.map(()=>-1),i=co.map(()=>!1);let f=!1;const v=()=>{for(const l of x)l==null||l.pause()},u=()=>{document.hidden&&v()};return document.addEventListener("visibilitychange",u),{texture:m,ready:i,play(l){f=!0;let o=!1;co.forEach((e,a)=>{const n=l.some(d=>d.clip===a&&d.level>0);let r=x[a];if(!n){r&&!r.paused&&r.pause();return}r||(r=x[a]=document.createElement("video"),r.muted=r.loop=r.playsInline=!0,r.preload="auto",r.src="./assets/signs/"+e+".mp4"),r.paused&&!document.hidden&&r.play().catch(()=>{});const h=Math.floor(r.currentTime*Hs);r.readyState<2||h===g[a]||(g[a]=h,t.drawImage(r,a%2*ye,Math.floor(a/2)*ye,ye,ye),i[a]=o=!0)}),o&&m.source.update()},rest(){f&&(f=!1,v())},dispose(){document.removeEventListener("visibilitychange",u);for(const l of x)l&&(l.pause(),l.removeAttribute("src"),l.load());m.destroy(!0)}}}const ze={x:-78,z:-122,size:176,tall:64},Fe=5,ne=`#version 300 es
precision highp float;
uniform mat4 uCamera;
uniform vec3 uEye;
uniform vec3 uSun;
uniform vec3 uSunColour;
uniform vec3 uSkyColour;
uniform vec4 uHaze;
uniform vec4 uSignals;
uniform vec2 uSize;
uniform float uTime;
uniform float uNight;
uniform float uWet;
uniform float uSnow;
uniform float uRain;
uniform float uWind;
uniform float uFlash;
uniform float uOpen;
uniform float uNeon;
uniform float uOffice;
uniform float uHomes;
uniform float uMirror;
uniform float uPuddles;
uniform float uFilms;
uniform float uFairy;
uniform float uGrit;
uniform float uHolo;
uniform vec3 uSpotFrom;
uniform vec3 uSpotTo;
uniform float uSpot;
uniform vec3 uFilm;
uniform vec3 uFilmClip;
/** How far a surface is turned away. Rounding can take the answer just below nothing, and a power of a negative number is a hole in the picture. */
float facing(float towards, float power) { return pow(clamp(1. - towards, 0., 1.), power); }
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
`,Ye=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${ze.x}., ${ze.z}.)) / ${ze.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${Fe}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${Fe}.; }
float heightAt(vec2 p, float lod) { return textureLod(uHeights, onMap(p), lod).r * ${ze.tall}.; }
/** Light that has gathered at a point, from the lamps, signs, stalls and traffic around it. */
vec3 gathered(vec3 p, vec3 n) {
  float under = smoothstep(2.3, 3.2, p.y) * max(0., n.y);
  vec3 low = lowLight(p.xz + n.xz * 1.3, 0.) * exp(-max(0., p.y - 1.) / 4.6) * (1. - .8 * under);
  low += lowLight(p.xz + n.xz * 4., 4.) * exp(-p.y / 17.) * .42 * (1. - .5 * n.y);
  vec3 high = highLight(p.xz + n.xz * 1.6, 0.); high = mix(vec3(dot(high, vec3(.3, .55, .15))), high, .72) * smoothstep(3., 10., p.y) * smoothstep(36., 18., p.y);
  return low + high;
}
/** Haze close to the ground, glowing with whatever is lit inside it. */
vec3 throughAir(vec3 colour, vec3 p) {
  vec3 way = uEye - p; float far = length(way);
  float inside = clamp((34. - p.y) / max(1., way.y), 0., 1.) * far, thick = 1. - exp(-inside * uHaze.a);
  vec3 glow = vec3(0.), up = way / max(1., way.y);
  for (int i = 0; i < 4; i++) {
    float y = 1.5 + float(i) * 4.5; if (y < p.y) continue; vec3 q = p + up * (y - p.y);
    glow += lowLight(q.xz, 3.4) * exp(-y / 6.) * .5 + highLight(q.xz, 3.) * .22 * smoothstep(2., 9., y);
  }
  colour += glow * (.028 + uHaze.a * 7.);
  float beyond = smoothstep(105., 210., far);
  return mix(mix(colour, uHaze.rgb + glow * .09, thick), uHaze.rgb, beyond * .8);
}
float sunlight(vec3 p, vec3 n) {
  float face = dot(n, uSun); if (face <= 0. || uSunColour.r < .05) return 0.;
  float clear = 1.; vec3 q = p + n * .35;
  for (int i = 1; i < 14; i++) {
    float s = float(i) * float(i) * .42; vec3 r = q + uSun * s; if (r.y > ${ze.tall}.) break;
    clear = min(clear, clamp((r.y - heightAt(r.xz, 0.)) / (.18 + s * .05) + .5, 0., 1.));
  }
  return face * clear;
}
`,At=`
/** Tags and faded pictures, sprayed over each other for years. */
vec4 graffiti(vec2 p, float seed) {
  vec4 all = vec4(0.);
  for (int i = 0; i < 3; i++) {
    float o = float(i) + seed * 17.; vec2 q = p * (1.15 + .5 * float(i)) + o * 5.7; q += .35 * vec2(sin(q.y * 2.6 + o), cos(q.x * 2.2 + o));
    float n = noise(q * 1.5), blob = smoothstep(.52, .56, noise(p * .55 + o * 3.1)), line = smoothstep(.055, .03, abs(n - .5)), fill = smoothstep(.5, .53, n);
    vec3 c = .5 + .5 * cos(vec3(0., 2.1, 4.2) + o * 2.7); c *= c; all = mix(all, vec4(mix(c * .55, i == 1 ? vec3(.62) : vec3(.02), line), 1.), blob * max(fill * .85, line));
  }
  return all;
}
`,As=`${ne}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,Es=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,Rs=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,Ns=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
uniform vec4 uFinish;
uniform float uTime;
uniform float uNight;
uniform float uRough;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 tone(vec3 c) { c *= uFinish.w; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
vec3 at(vec2 p) { return tone(textureLod(uScene, vUV + p * uPixel, 0.).rgb); }
float luma(vec3 c) { return dot(c, vec3(.3, .59, .11)); }
vec3 wide(float lod) {
  vec2 d = uPixel * exp2(lod) * .75;
  return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25;
}
void main() {
  vec3 m = at(vec2(0.)), a = at(vec2(-1., -1.)), b = at(vec2(1., -1.)), c = at(vec2(-1., 1.)), d = at(vec2(1., 1.));
  float lm = luma(m), la = luma(a), lb = luma(b), lc = luma(c), ld = luma(d), low = min(lm, min(min(la, lb), min(lc, ld))), high = max(lm, max(max(la, lb), max(lc, ld)));
  vec2 way = vec2(-((la + lb) - (lc + ld)), (la + lc) - (lb + ld)); float k = 1. / (min(abs(way.x), abs(way.y)) + max((la + lb + lc + ld) * .03, .008)); way = clamp(way * k, -6., 6.);
  vec3 near = .5 * (at(way * -.1667) + at(way * .1667)), more = near * .5 + .25 * (at(way * -.5) + at(way * .5)); float lf = luma(more);
  vec3 colour = high - low < .04 ? m : lf < low || lf > high ? near : more;
  vec3 glow = wide(2.) * .16 + wide(3.) * .18 + wide(4.) * .20 + wide(5.) * .2 + wide(6.) * .16; glow = max(vec3(0.), glow - .06);
  glow *= uFinish.x; vec3 shine = 1. - exp(-glow * .62); colour = 1. - (1. - colour) * (1. - shine);
  // Night leans to blue in its shadows and to amber where it is lit, like the room above.
  float l = luma(colour); colour += mix(vec3(-.006, .000, .016), vec3(.012, .004, -.012), smoothstep(.05, .7, l)) * uNight; colour = mix(vec3(l), colour, 1.06);
  // Sodium and sickly green, in the lower half of the tones only: the neon above stays clean.
  colour = mix(colour, colour * vec3(1.05, .97, .74) + vec3(.004, .010, .0) , uRough * (1. - smoothstep(.25, .75, l)) * .8); colour = mix(colour, colour * colour * (3. - 2. * colour), uRough * .22);
  vec2 q = vUV - .5; colour *= 1. - uFinish.y * smoothstep(.16, .62, dot(q, q) * 1.5);
  colour += (hash(gl_FragCoord.xy + fract(uTime) * 311.) - .5) * uFinish.z * (1. - .6 * l);
  finalColor = vec4(clamp(colour, 0., 1.), 1.);
}`,Os=`${ne}${Ye}${At}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
flat in vec4 vLook;
flat in vec4 vOwn;
out vec4 finalColor;
uniform sampler2D uReflect;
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
  float avenue = step(a.x, ${Me}.), side = step(a.y, ${je}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${Me}. - a.x : ${je}. - a.y) : min(a.x - ${Me}., a.y - ${je}.);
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
  vec3 mirror = textureLod(uReflect, at + wave, .3).rgb, drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011) + bumps, 2.2).rgb, vec3(6.)) * (4. - abs(k)); } drawn /= 16.;
  float edgeOn = facing(way.y, 3.), shine = .13 + 1.1 * edgeOn;
  colour = mix(colour, colour * .45, pool) + mirror * pool * (shine * 2.3) + drawn * sheen * (1. - pool) * shine * (.75 + .5 * grit) * 2.7;
  // Petrol on water splits what it mirrors into colours.
  float thick = noise(q * 1.4 + 3.) * 2. + noise(q * 4.3 - uTime * .05); vec3 rainbow = .5 + .5 * cos(6.28 * (thick + vec3(0., .33, .67))); colour += rainbow * drawn * oil * uGrit * .32 * (1. - snow);
  finalColor = vec4(min(throughAir(colour, p), vec3(24.)), 1.);
}`,Gs=`${ne}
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
  if (kind < 3.5) { // Brighter parts stand forward, and the whole figure breathes.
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
}`,Is=`${ne}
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
    c = tint * pow(edge, 1.6) * facing(vUV.y, 1.5) * smoothstep(0., .25, vUV.y) * (.20 + .08 * noise(vec2(vUV.x * 60., t * .7)) + .06 * noise(vPlace.xz * .7 + vec2(0., t))) ;
  }
  else { float edge = abs(dot(n, vec3(0., 0., 1.))); c = tint * (.055 + .03 * noise(vPlace.xz * .6 + t * .3)) * (1. - .55 * vUV.y) * uSpot; finalColor = vec4(c, 0.); return; }
  if (kind != 7.) {
    // Built up from fine horizontal lines, with a brighter one climbing through them.
    float lines = vPlace.y * 3.6 - t * .5, near = smoothstep(.75, .25, fwidth(lines));
    float line = mix(1., .66 + .62 * smoothstep(.15, .5, abs(fract(lines) - .5)), near);
    float climb = fract(t * .085 + seed * 3.) * 40. - 4., above = (vPlace.y - climb) * 1.1, band = exp(-above * above);
    c *= line * (1. + band * .9) * (.93 + .14 * hash(floor(gl_FragCoord.xy * .5) + floor(t * 20.))); c += tint * slip * .10 * step(.6, hash(row)) * step(.02, solid);
  }
  float gain = uHolo * power; finalColor = vec4(c * gain, solid * min(1., gain) * .92);
}`,Ws=`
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
`,$s=`${ne}${Ye}${At}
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
${Ws}
void main() {
  float kind = floor(vLook.x + .5), seed = vLook.y, extra = vLook.w;
  vec3 n = normalize(vNormal), p = vPlace, way = normalize(uEye - vec3(p.x, p.y * 1., p.z));
  if (uMirror < 0.) { if (p.y < .02) discard; way = normalize(vec3(uEye.x, -uEye.y, uEye.z) - p); }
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
    if (at.y < 9.) { vec4 tag = graffiti(at * .8, hash(id)); paint = mix(paint, tag.rgb, tag.a * smoothstep(.2, 1.1, uGrit) * smoothstep(8., 5., at.y) * .7); }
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
      float home = style < .5 || style > 2.5 ? 1. : 0., share = mix(uOffice * (.45 + .9 * row), uHomes, home), on = step(who, share);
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
        // Someone standing there, moving a little.
        float person = step(hash(who * 71.), .20) * step(.5, on), px = .3 + .4 * hash(who * 23.) + .06 * sin(uTime * .21 + who * 40.); vec2 b = (g - vec2(px, .0)) * vec2(size.x, size.y * .72);
        float body = max(smoothstep(.30, .24, abs(b.x)) * smoothstep(1.35, 1.25, b.y), smoothstep(.17, .13, length(b - vec2(0., 1.5)))); room *= 1. - .82 * body * person;
        // Curtains and blinds.
        float drop = hash(who * 47.), cloth = home > .5 ? step(abs(g.x - .5) * 2., 1.) * step(1. - drop * .62, abs(g.x - .5) * 2.) : step(1. - drop * drop * .9, g.y);
        vec3 veil = lamp * bright * (.24 + .10 * sin(g.x * (home > .5 ? 60. : 4.) + g.y * (home > .5 ? 0. : 80.))) * mix(vec3(1.), vec3(.9, .72, .5), hash(who * 5.));
        room = mix(room, veil, cloth * .92);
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
    vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${Q.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${Q.h}.);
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
      int which = seed < 1. ? 0 : seed < 4. ? 1 : 2; float level = uFilm[which], clip = uFilmClip[which]; vec2 v = vec2(u.x, vec4(.36, .42, .37, .56)[int(clip)] + (u.y - .5) * .44);
      if (level > 0. && abs(u.y - .5) < level * .5) {
        vec3 film = texture(uReel, (vec2(mod(clip, 2.), floor(clip / 2.)) + clamp(v, .01, .99)) / 2.).rgb;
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
  else if (kind == 0.) { paint *= .72 + .5 * grime; if (extra == 5.) { vec2 c = p.xz; float a = uTime * (5. + seed * 6.); paint *= .6 + .8 * step(.5, fract((vUV.x + a * .159) * 3.)); } }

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
  finalColor = vec4(min(throughAir(colour, p), vec3(24.)), 1.);
}`,et=(s,t)=>`${ne}
in vec3 aPosition;
in vec3 aNormal;
in vec2 aUV;
in vec4 aColour;
in vec4 aLook;
${s}
out vec3 vPlace;
out vec3 vNormal;
out vec2 vUV;
out vec4 vColour;
flat out vec4 vLook;
flat out vec4 vOwn;
void turnBy(inout vec3 p, float a) { float c = cos(a), s = sin(a); p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s); }
void main() {
  vec3 p = aPosition, n = aNormal; vColour = aColour; vLook = aLook; vUV = aUV; vOwn = vec4(0.);
  ${t}
  vPlace = p; vNormal = n;
  p.y *= uMirror;
  gl_Position = uCamera * vec4(p, 1.);
  gl_Position.y = -gl_Position.y;
}`,Ut=et("",`
  float loose = aLook.z * uWind;
  p.xz += vec2(.9, .45) * loose * (.05 * sin(uTime * 2.1 + p.x * .7 + p.z * .9) + .03 * sin(uTime * 5.3 + p.x * 2.1 + p.y * 3.));
  p.y += loose * .02 * sin(uTime * 3.7 + p.x * 1.9);
  // Rubbish piles up, and fires are lit, only as far as the street has been let go.
  if ((aLook.w > 23.5 && aLook.w < 24.5 && aLook.y > uGrit * 1.1) || (aLook.x > 5.5 && aLook.x < 6.5 && aLook.w > 8.5 && aLook.w < 9.5 && uGrit < .12)) p = vec3(0., -9., 0.);`),_s=et(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, z, turn, step. iHabit: seed, pace, umbrella, height.
  float part = aLook.z, role = aLook.w, seed = iHabit.x, stride = min(1., iHabit.y / 1.3) * .62;
  if (part > .5 && part < 4.5) {
    float leg = step(part, 2.5), way = mod(part, 2.) < .5 ? 1. : -1., pivot = mix(1.38, .84, leg);
    float a = sin(iPlace.w) * way * stride * mix(-.8, 1., leg);
    if (leg < .5 && iHabit.z > .5 && part > 3.5) a = 1.1;
    vec2 q = vec2(p.x, p.y - pivot); float c = cos(a), s = sin(a); p.x = q.x * c - q.y * s; p.y = pivot + q.x * s + q.y * c;
  }
  if (part > 4.5 && part < 5.5) { p = iHabit.z > .5 ? p + vec3(.06, .03 * sin(iPlace.w * 2.), .12) : vec3(0., 1., 0.); }
  if (part > 5.5 && hash(seed + 3.1) > .42) p = vec3(0., 1., 0.);
  p.y += abs(cos(iPlace.w)) * .035 * stride;
  float raised = floor(iHabit.w * .5); p *= iHabit.w - raised * 2.; p.xz *= 1.12;
  turnBy(p, iPlace.z); turnBy(n, iPlace.z);
  p.xz += iPlace.xy; p.y += raised;
  float h = hash(seed), k = hash(seed + 7.7);
  vec3 coat = h < .34 ? vec3(.016, .017, .022) : h < .52 ? vec3(.03, .045, .085) : h < .64 ? vec3(.24, .17, .10) : h < .75 ? vec3(.46, .43, .38) : h < .83 ? vec3(.33, .035, .03) : h < .96 ? vec3(.10, .13, .07) : vec3(.42, .24, .04);
  vec3 skin = mix(vec3(.55, .34, .24), vec3(.20, .11, .07), k * k);
  if (role < 1.5) vColour.rgb = coat;
  else if (role < 2.5) vColour.rgb = k < .5 ? vec3(.02, .022, .03) : k < .8 ? vec3(.04, .055, .10) : vec3(.18, .15, .12);
  else if (role < 3.5) vColour.rgb = skin;
  else if (role > 4.5 && role < 5.5) vColour.rgb = k < .8 ? vec3(.012, .010, .010) : k < .92 ? vec3(.10, .05, .02) : vec3(.5, .46, .40);
  else if (role > 5.5 && role < 6.5) vColour.rgb = hash(seed + 1.) < .5 ? vec3(.5, .47, .42) : vec3(.12, .06, .03);
  else if (role > 6.5) {
    float u = hash(seed + 5.);
    vColour.rgb = u < .40 ? vec3(.62, .68, .72) : u < .66 ? vec3(.02, .022, .03) : u < .76 ? vec3(.04, .07, .18) : u < .85 ? vec3(.50, .04, .04) : u < .93 ? vec3(.62, .42, .05) : vec3(.10, .34, .30);
    vOwn.y = u < .40 ? 1. : .22;
  }
  vOwn.x = 1.; vLook.z = 0.; if (role < 6.5) vLook.w = 0.;`),Ds=et(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, y, z, turn. iHabit: seed, brake, what it is, how brightly its lamps burn.
  turnBy(p, iPlace.w); turnBy(n, iPlace.w); p += iPlace.xyz;
  float h = hash(iHabit.x), what = iHabit.z;
  if (aLook.w > .5 && aLook.w < 1.5) vColour.rgb = what > .5 && what < 1.5 ? (h < .5 ? vec3(.62, .34, .02) : h < .75 ? vec3(.02, .13, .06) : vec3(.012, .013, .017)) : what > 1.5 && what < 2.5 ? (h < .5 ? vec3(.40, .04, .03) : vec3(.06, .16, .22))
    : h < .36 ? vec3(.62, .63, .64) : h < .56 ? vec3(.015, .016, .02) : h < .72 ? vec3(.24, .25, .27) : h < .82 ? vec3(.03, .06, .16) : h < .91 ? vec3(.30, .02, .02) : vec3(.16, .13, .09);
  if (aLook.w > 21.5 && aLook.w < 22.5 && what != 1.) p = iPlace.xyz;
  if (aLook.w > 24.5 && what != 3.) p = iPlace.xyz;
  vOwn = vec4(2., iHabit.yzw);`),Bs=`${ne}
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
}`,js=`${ne}${Ye}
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
}`,Ks=`${ne}${Ye}
in vec2 aPosition;
in vec4 iPlace;
uniform vec3 uAhead;
out vec2 vUV;
out vec4 vTint;
void main() {
  float snow = step(uRain, .001), box = iPlace.w < .5 ? 26. : 64.; vec3 wind = vec3(.9, 0., .45) * uWind;
  vec3 fall = mix(vec3(wind.x * 3.6, -15. - 4. * iPlace.w, wind.z * 3.6), vec3(wind.x * 1.6, -1.5 - .8 * iPlace.x, wind.z * 1.6), snow);
  vec3 middle = uEye + uAhead * box * .52, p = iPlace.xyz * box + fall * uTime; p.xz += snow * vec2(sin(uTime * .9 + iPlace.x * 40.), cos(uTime * .7 + iPlace.z * 40.)) * .5;
  p = mod(p - middle + box * .5, box) - box * .5 + middle;
  vec3 back = normalize(uEye - p); float far = distance(uEye, p);
  vec3 side, up; float wide, tall;
  if (snow > .5) { side = normalize(cross(vec3(0., 1., 0.), back)); up = cross(back, side); wide = .02 + .026 * iPlace.y + far * .0006; tall = wide; }
  else { up = normalize(fall); side = normalize(cross(up, back)); wide = .0035 + far * .00042; tall = .30 + .16 * iPlace.y; }
  p += side * aPosition.x * wide + up * aPosition.y * tall; vUV = aPosition;
  vec3 light = uSkyColour * .9 + lowLight(p.xz, 2.) * exp(-max(0., p.y) / 13.) * .8 + highLight(p.xz, 2.) * .5 * exp(-max(0., p.y - 24.) / 16.) + uFlash * 2.;
  float near = smoothstep(1.2, 5., far); vTint = vec4(light * mix(1.3, 2.4, snow) + mix(.018, .04, snow), near * mix(.34, .85, snow));
  gl_Position = p.y < .1 ? vec4(2., 2., 2., 1.) : uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,Ys=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,Js=`${ne}${Ye}
in vec2 aPosition;
in vec4 iPlace;
out vec2 vUV;
out vec3 vTint;
void main() {
  float a = iPlace.w * 6.28, gust = .25 + uWind * 1.6, run = uTime * gust * (.5 + iPlace.y); vec2 lane = iPlace.z < .5 ? vec2(1., 0.) : vec2(0., 1.);
  vec2 q = vec2(iPlace.x * 130. - 60., (hash(iPlace.y * 91.) < .5 ? -1. : 1.) * (7. + 4.5 * iPlace.w)); q.x = mod(q.x + run + 60., 130.) - 60.; q.y += .5 * sin(run * .9 + a);
  if (iPlace.z > .5) q = vec2(q.y * 1.35, q.x - 42.);
  float hop = max(0., sin(run * 1.3 + a * 3.)), size = .13 + .16 * iPlace.y; vec3 p = vec3(q.x, .04 + hop * hop * (.3 + .9 * uWind), q.y);
  float spin = run * 2.1 + a, c = cos(spin), s = sin(spin), f = hop * sin(run * 5. + a); vec2 o = mat2(c, s, -s, c) * aPosition * size; p += vec3(o.x, o.y * f, o.y * (1. - .5 * abs(f)));
  vUV = aPosition; vTint = mix(vec3(.55, .52, .44), vec3(.30, .20, .10), step(.6, iPlace.w)) * (lowLight(p.xz, 0.) + uSkyColour + uSunColour * .5);
  gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,Qs=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,Xs=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],Zs=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業","",""],ea=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],X=(s,t=1)=>"rgb("+[16,8,0].map(m=>Math.min(255,Math.round((s>>m&255)*t))).join()+")",Yo='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function oa(){var l;const s=Q.w,t=Q.h,m=s/Ke,x=Q.tall,g=document.createElement("canvas");g.width=s,g.height=t;const i=g.getContext("2d");i.textAlign="center",i.textBaseline="middle",i.fillStyle="#08080c",i.fillRect(0,0,s,t);const f=(o,e,a=!1)=>{i.save(),i.lineJoin="round",i.shadowColor=X(o),i.shadowBlur=26,i.strokeStyle=i.fillStyle=X(o),i.lineWidth=7,e(),a&&i.fill(),i.stroke(),i.shadowBlur=0,i.strokeStyle="rgba(255,255,255,.72)",i.lineWidth=2,i.stroke(),i.restore()},v=(o,e,a,n,r,h)=>{i.save(),i.font=`900 ${n}px ${Yo}`,i.fillStyle=r,h&&(i.shadowColor=h,i.shadowBlur=30,i.fillText(o,e,a)),i.fillText(o,e,a),i.restore()};for(let o=0;o<Ke;o++){const e=jo[o%12],a=o*m,n=[...Xs[o]],r=o%3===0,h=Math.min(x*.84/n.length,m*.98),d=Math.min(h*.9,m*.72),c=x/2-h*(n.length-1)/2;if(i.save(),i.beginPath(),i.rect(a,0,m,x),i.clip(),r){const p=i.createLinearGradient(0,0,0,x);p.addColorStop(0,X(e,.7)),p.addColorStop(.5,X(e,.8)),p.addColorStop(1,X(e,.55)),i.fillStyle=p,i.fillRect(a+8,8,m-16,x-16),i.strokeStyle="rgba(255,255,255,.8)",i.lineWidth=6,i.strokeRect(a+16,16,m-32,x-32)}else i.fillStyle=X(e,.07),i.fillRect(a,0,m,x),f(e,()=>{i.beginPath(),i.roundRect(a+16,16,m-32,x-32,26)}),o%3===2&&f(jo[(o+5)%12],()=>{i.beginPath(),i.roundRect(a+30,30,m-60,x-60,18)});n.forEach((p,b)=>v(p,a+m/2,c+b*h+d*.04,d,r?"#fffaf0":X(e,1.35),r?void 0:X(e))),i.restore()}for(let o=0;o<ms;o++){const e=((l=Bo[o])==null?void 0:l.light)||6974064,a=s/3,n=Q.wide,r=o%3*a,h=x+Math.floor(o/3)*n,d=ea[o],c=Zs[o];if(!c)continue;i.save(),i.beginPath(),i.rect(r,h,a,n),i.clip();let p=X(e,1.35),b=X(e);if(d==="box"){const M=i.createLinearGradient(r,h,r+a,h);M.addColorStop(0,"#8d958a"),M.addColorStop(.5,"#aab0a2"),M.addColorStop(1,"#7d877a"),i.fillStyle=M,i.fillRect(r+5,h+5,a-10,n-10),i.fillStyle=X(e,.7),i.fillRect(r+5,h+n-40,a-10,26),p=["#7a1414","#0c6a3c","#123a7a"][o%3],b=void 0}else if(d==="paint"||d==="dead")i.fillStyle=d==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][o%3],i.fillRect(r+5,h+5,a-10,n-10),i.strokeStyle=d==="dead"?"#5a574f":"#b98a3a",i.lineWidth=6,i.strokeRect(r+16,h+16,a-32,n-32),p=d==="dead"?"#8a867a":"#ffd98a",b=void 0;else if(i.fillStyle=X(e,.06),i.fillRect(r,h,a,n),f(e,()=>{i.beginPath(),i.roundRect(r+18,h+18,a-36,n-36,d==="tube"?60:8)}),d==="bulbs")for(let M=0;M<34;M++){i.fillStyle=M%2?"#fff3b0":X(e,1.3);for(const q of[32,n-32])i.beginPath(),i.arc(r+34+M*(a-68)/33,h+q,6,0,7),i.fill()}i.save(),i.translate(r+a/2,h+n*(d==="box"?.44:.52)),i.scale(Math.min(1,a*.86/(c.length*n*.5)),1),v(c,0,0,n*.56,p,b),i.restore(),i.globalCompositeOperation="multiply";for(let M=0;M<(d==="dead"?26:9);M++){const q=(M*7919+o*104729)%1e3/1e3,C=(M*3571+o*7307)%1e3/1e3,V=i.createLinearGradient(0,h,0,h+n*(.3+C*.7));V.addColorStop(0,`rgba(70,45,30,${.35+.4*C})`),V.addColorStop(1,"rgba(120,90,70,0)"),i.fillStyle=V,i.fillRect(r+q*a,h,5+C*20,n)}i.restore()}i.save(),i.font=`900 84px ${Yo}`,i.textAlign="left",i.fillStyle="#fff";{const o="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";i.translate(0,Q.ticker+50),i.scale(s/i.measureText(o).width,1),i.fillText(o,0,0)}i.restore();const u=Ee.from(g);return u.source.autoGenerateMipmaps=!0,u.source.style.mipmapFilter="linear",u.source.maxAnisotropy=8,u.source.update(),u}function ta(){const s=document.createElement("canvas");s.width=1024,s.height=1536;const t=s.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.lineJoin="round";const m=(i,f,v,u,l,o=6,e=!1,a=Yo)=>{t.save(),t.font=`${e?800:700} ${u}px ${a}`;const n=Math.min(1,l/t.measureText(i).width);t.translate(f,v),t.scale(n,1),t.shadowColor="#fff",t.shadowBlur=22,t.strokeStyle=t.fillStyle="rgba(255,255,255,.95)",t.lineWidth=o,e?t.fillText(i,0,0):(t.globalAlpha=.16,t.fillText(i,0,0),t.globalAlpha=1,t.strokeText(i,0,0)),t.restore()},x='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';m("I T O",512,118,200,880,9,!1,x),m("夜は、あなたのもの",512,250,62,900,2,!0),m("N A R U",512,418,190,900,9,!1,x),m("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((i,f)=>{const v=f*256+128,u=[...i],l=690/u.length;t.save(),t.shadowColor="#fff",t.shadowBlur=14,t.strokeStyle="rgba(255,255,255,.8)",t.lineWidth=4,t.strokeRect(v-104,816,208,704),t.lineWidth=1.5,t.strokeRect(v-92,828,184,680),t.restore(),u.forEach((o,e)=>m(o,v,824+l*(e+.5),Math.min(l*.92,158),170,5))});const g=Ee.from(s);return g.source.autoGenerateMipmaps=!0,g.source.style.mipmapFilter="linear",g.source.maxAnisotropy=8,g.source.update(),g}const Be=[-27,74,49],Vt=[1.5,0,-5],sa=41,_o=420,Ht=11,Do=2600,fo=64;function ia(s,t,m,x,g,i){const f=is(27),v=zs(f),u=!!s.gl.getExtension("EXT_color_buffer_float"),l=cs(f,_o,v.counters),o=ns(f),e=oa(),a=Us();t.source.autoGenerateMipmaps=!0,t.source.style.mipmapFilter="linear",t.source.maxAnisotropy=8,t.source.update();for(const{source:k}of[m])k.autoGenerateMipmaps=!0,k.style.mipmapFilter="linear",k.update();const n=k=>Oo.create({width:k,height:k,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:u?"rgba16float":"rgba8unorm"}),r={low:n(512),high:n(256),heights:n(512)},h=k=>{const F=new pe,R=new pe,N=k/ze.size;return R.scale.set(N),R.position.set(78*N,122*N),F.addChild(R),{outer:F,inner:R}},d=h(512),c=h(256),p=(k,F,R=16777215)=>{const N=new kt(F);return N.anchor.set(.5),N.blendMode="add",N.tint=Ts(R),k.addChild(N),N},b=v.lights.map(k=>{const F=p(k.high?c.inner:d.inner,a.round,k.colour);return F.position.set(k.x,k.z),F.width=F.height=k.r*2,{s:F,light:k}}),M=vs(Be),q=M.spills.map(k=>{const F=p(k.high?c.inner:d.inner,a.round,k.colour);return F.position.set(k.x,k.z),F.width=F.height=k.r*2,{s:F,spill:k}}),C=p(d.inner,a.round,15134463),V=[16718370,2775807].map(k=>p(d.inner,a.round,k)),A=Array.from({length:fo},()=>{const k=p(d.inner,a.beam,16773334);return k.anchor.set(0,.5),k}),y=Array.from({length:fo},()=>p(d.inner,a.round,16719888)),z=Array.from({length:6},()=>[p(c.inner,a.round,16769716),p(d.inner,a.round,16769716)]),P=h(512);function L(){s.render({container:P.outer,target:r.heights,clearColor:[0,0,0,1]}),r.heights.source.updateMipmaps()}{const{inner:k}=P;for(const{x0:F,x1:R,z0:N,z1:xe,h:ce}of v.blocks){const $=new kt(Ee.WHITE);$.position.set(F,N),$.width=R-F,$.height=xe-N;const Z=Math.round(ce/ze.tall*255);$.tint=Z<<16|Z<<8|Z,k.addChild($)}L()}const H=new zt({uCamera:Xt(),uEye:he(Be),uSun:he(),uSunColour:he(),uSkyColour:he(),uHaze:No(),uSignals:No(),uSize:Mt(),uAhead:he(),uTime:W(),uNight:W(1),uWet:W(),uSnow:W(),uRain:W(),uWind:W(),uFlash:W(),uOpen:W(1),uNeon:W(1),uOffice:W(),uHomes:W(),uMirror:W(1),uPuddles:W(1),uFilms:W(1),uFairy:W(),uGrit:W(.75),uHolo:W(1),uSpotFrom:he([0,30,0]),uSpotTo:he(),uSpot:W(),uFilm:he(),uFilmClip:he()}),U=H.uniforms,I={uLow:r.low.source,uHigh:r.high.source,uHeights:r.heights.source,scene:H},D=Oo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:u?"rgba16float":"rgba8unorm"}),B=Oo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:u?"rgba16float":"rgba8unorm"}),j=new qt({colorTextures:[D.source],depth:!0}),te=new qt({colorTextures:[B.source],depth:!0}),qe=[],{solid:Re,flipped:Et,twoSided:Rt,thin:Je}=Vs(),le=(k,F,R)=>{const N=new Pt({geometry:k,shader:F,state:R});return N.boundsArea={x:0,y:0,width:1,height:1},qe.push(k,F),N},Pe=Fs(),mo=k=>de.from({gl:{vertex:k,fragment:$s},resources:{...I,uSigns:e.source,uPosters:t.source,uReel:Pe.texture.source}}),Nt=mo(Ds),Ot=le($o(v),mo(Ut),Re),Se=He(_o+v.guests.length+v.lurkers.length),ot=le(Tt(qs(),Se),mo(_s),Re),ve=[...Ps(),Ss()].map(k=>{const F=He(fo);return{list:F,mesh:le(Tt(k,F),Nt,Re)}}),Gt=le($o(Ms()),de.from({gl:{vertex:Ut,fragment:Os},resources:{...I,uReflect:D.source}}),Re),Ce=He(_o+v.lurkers.length+fo),tt=le(uo(Ce),de.from({gl:{vertex:As,fragment:Es},resources:{scene:H}}),Je),xo=He(v.vents.length*Ht),go=le(uo(xo),de.from({gl:{vertex:Bs,fragment:js},resources:I}),Je);[...v.vents].sort((k,F)=>k.z-F.z).forEach((k,F)=>{for(let R=0;R<Ht;R++)xo.add(k.x,k.y,k.z,k.size,F*17+R*1.37,k.rise,k.warm,k.rough?2:+k.market)}),xo.send(go);const wo=He(Do),Qe=le(uo(wo,!1),de.from({gl:{vertex:Ks,fragment:Ys},resources:I}),Je);for(let k=0;k<Do;k++)wo.add(f(),f(),f(),k%5<2?0:1,0,0,0,0);wo.send(Qe);const yo=He(90),Xe=le(uo(yo,!1),de.from({gl:{vertex:Js,fragment:Qs},resources:I}),Rt);for(let k=0;k<90;k++)yo.add(f(),f(),f(),f(),0,0,0,0);yo.send(Xe);const st=ta(),at=de.from({gl:{vertex:Gs,fragment:Is},resources:{scene:H,uFaces:t.source,uHands:m.source,uChef:Ee.EMPTY.source,uWords:st.source}}),rt=le($o(M),at,Je),Ze=new pe;Ze.addChild(rt);let it=!1;Zt.load(es("ads/lucky-kumo.webp")).then(({source:k})=>{it||(k.autoGenerateMipmaps=!0,k.style.mipmapFilter="linear",k.update(),at.resources.uChef=k,i())}).catch(k=>console.warn("Lucky Kumo is away from his drum",k));const bo=[Ot,ot,...ve.map(k=>k.mesh)],ko=new pe,eo=new pe,It=new pe;eo.addChild(...bo),ko.addChild(Gt,Xe,tt);const zo=new pe;zo.addChild(go,Qe);const Mo=new zt({uPixel:Mt(),uFinish:No([1,1,1,1]),uTime:W(),uNight:W(1),uRough:W()}),qo=new pe,nt=new Pt({geometry:new os({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),shader:de.from({gl:{vertex:Rs,fragment:Ns},resources:{uScene:B.source,finish:Mo}})});qo.addChild(nt);const{guests:Wt,lurkers:lt}=v;let O=0,oo,Ne=0,Oe=!1,ct=-100,ut=-1,ft=0,Po=!1;const Ge=[0,0,0],$t=Array.from({length:3},(k,F)=>({seed:F*53+5,y:21+F*4,x:[-3.5,3.5,-5,4.6][F],way:F%2?1:-1,pace:13+F*2.3})),ht=(k,F,R)=>{O+=k;const N=Ct(O);o.step(k,N,F),l.step(k,N,R)};for(const k of l.people)k.shown=be(k.seed,7)<.9;for(let k=0;k<530;k++)ht(.1,.8,.9);function me(k,F,R,N=!0){s.render({container:F,target:k,clear:N,clearColor:[...R,1]})}return{draw(k){const{t:F,still:R,hour:N,day:xe,sunset:ce,rain:$,snow:Z,storm:Le,sea:dt,mains:ge,flash:_t,wants:_,state:ue}=k,ee=1-xe-ce*.55,Ie=ts(N),We=R||oo===void 0?0:Math.max(0,Math.min(.1,F-oo));oo=F;const pt=rs(N)*(1-.22*$-.3*Le)*.85+.15+(N>7&&N<18?.4:0),Dt=Math.min(1.2,Ie.traffic*ue.trafficLevel),So=as(N);for(let w=We;w>0;w-=.034)ht(Math.min(.034,w),Dt,pt);const to=Ct(O),Bt=_("unifiedWind")?ss(F,Le,$,Z):.3+Le*.7,{width:Co,height:so}=s,vt=ue.lowPower?1:so<1200?1.25:1,Te=Math.round(Co*vt),Ue=Math.round(so*vt);(B.width!==Te||B.height!==Ue)&&(te.resize(Te,Ue,1),j.resize(Math.round(Te/2),Math.round(Ue/2),1));const[ao,Lo]=k.way,mt=[Be[0]+ao*2.2,Be[1]-Lo*.8,Be[2]+ao*.8];U.uAhead.set(Ls(U.uCamera,mt,[Vt[0]+ao*13-Lo*5,0,Vt[2]+ao*7+Lo*11],sa,Co/so)),U.uEye.set(mt),U.uTime=O%7200,U.uNight=ee*(.15+.85*ge),U.uWet=Math.max(_("puddles")?k.wet:k.wet*.5,$*.8),U.uPuddles=+_("puddles"),U.uRain=$,U.uSnow=Z,U.uWind=Bt,U.uFlash=_t*+_("lightning"),U.uOpen=So?1:0,U.uNeon=ue.neonLevel*(.35+.65*Ie.neon)*1.15*(.03+.97*ge),U.uOffice=Ie.office*.8*ge,U.uHomes=Ie.homes*.72*ge,U.uFilms=+(_("films")&&!R),U.uFairy=+k.festive;const re=U.uGrit=ue.grit,To=k.ads&&_("holoAds")?ue.neonLevel*(.22+.78*ee)*ge:0;U.uHolo=To,U.uSignals.set([to.avenue,to.side,to.walk,to.left]);const ro=Math.max($*.85,Z*.7,Le),xt=1-ro,Uo=(w,S,E)=>[0,1,2].map(G=>w[G]*(1-xe-ce)+S[G]*xe+E[G]*ce),Vo=Uo([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(w=>w*(1-.35*ro)*(1+.25*Z));U.uSkyColour.set(Vo),U.uSun.set(Ko(ce>xe?[-.72,.34,.52]:[-.52,.78,.36])),U.uSunColour.set(Uo([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(w=>w*xt*xt));const jt=_("haze")?ue.fogLevel:0;U.uHaze.set([...Uo([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map((w,S)=>w*(1+.3*ro)+[.03,.034,.052][S]*dt*ee),(.0014-6e-4*xe+.0026*$+.002*Le+.0045*Z+8e-4*ce)*jt+.024*dt]);const Ho=k.ads&&_("films")&&!R&&!ue.lowPower&&ge>.5,$e=hs(O).map(w=>({...w,level:Ho?w.level:0}));Ho?Pe.play($e):Pe.rest(),$e.forEach((w,S)=>{const E=Pe.ready[w.clip]?w.level:0;Ge[S]=Ho?Ge[S]+Math.max(-We/.9,Math.min(We/.9,E-Ge[S])):0}),U.uFilm.set(Ge),U.uFilmClip.set([$e[0].clip,$e[1].clip,$e[2].clip]),ft=Ge.filter(w=>w>0).length;const Kt=U.uNeon,gt=(.12+.88*ee)*(.04+.96*ge);for(const{s:w,light:S}of b){if(S.rough){w.alpha=re>.12?S.power/Fe*(1+.3*Math.sin(O*11+S.x)+.2*Math.sin(O*17.3+S.z))*(.3+.7*ee):0;continue}if(S.pole){const E=.3*re,G=S.seed<E+.12*re;w.alpha=S.seed<E?0:Math.min(1,S.power*1.35/Fe*gt)*(1-.22*re)*(G?.4+.5*+(Math.sin(O*29+S.seed*80)>-.2):1);continue}if(S.seed!==void 0&&!S.market&&S.seed*7.31%1<.17*re&&S.seed!==.5&&S.seed!==.3){w.alpha=0;continue}{const E=S.seed&&S.seed>.86&&!S.market?.75+.25*Math.sin(O*23+S.seed*90):1;w.alpha=Math.min(1,S.power*1.35/Fe*gt*E*(S.market?+So*(.94+.06*Math.sin(O*5+S.seed*60)):S.seed!==void 0?Kt:1))}}for(const{s:w,spill:S}of q)w.alpha=Math.min(1,S.power/Fe*To*(.92+.08*Math.sin(O*7+S.seed*60))*(S.seed>.88?.3+.5*+(Math.sin(O*3.1+S.seed*9)>.1):1));Se.clear(),Ce.clear(),ve.forEach(w=>w.list.clear());let io=0;const Yt=_("traffic"),se=Math.max(ee,.5*ce,.45*ro)*1,Jt=(w,S,E,G,Y,we=1)=>{const oe=A[io],fe=y[io];if(!oe||!fe)return;io++;const Eo=Math.cos(E),Ro=-Math.sin(E);oe.visible=fe.visible=se>.02,oe.position.set(w+Eo*G/2,S+Ro*G/2),oe.rotation=Math.atan2(Ro,Eo),oe.width=17,oe.height=9.5,oe.alpha=.3*se*we,fe.position.set(w-Eo*(G/2+.7),S-Ro*(G/2+.7)),fe.width=fe.height=5,fe.alpha=(.05+.26*Y)*se*we};if(Yt)for(const w of o.fleet){if(w.away>0)continue;const{x:S,z:E,turn:G}=ls(w),Y=po[w.kind],we=w.kind===0&&be(w.seed,9)<.42?1:w.kind===2?2:0;ve[w.kind].list.add(S,0,E,G,w.seed%997,w.brake,we,se),Ce.add(S,0,E,G,Y.long/2+.35,w.kind===3?.5:1.25,.8,0),Jt(S,E,G,Y.long,w.brake,w.kind===3?.6:1),We&&w.v>6&&Math.abs(E)<4&&O-ct>15&&(ct=O,x(Math.sign(S)||1))}if(_("cars"))for(const w of $t){const S=((w.seed*37+O*w.pace)%330-90)*-w.way-60;ve[4].list.add(w.x+Math.sin(O*.3+w.seed)*.6,w.y+Math.sin(O*.5+w.seed)*.5,S,w.way>0?Math.PI/2:-Math.PI/2,w.seed,.7,0,Math.max(.4,se))}const no=Math.floor(O/78),wt=O-no*78,Fo=_("cars")&&re>.2&&(R||wt<26),_e=R?9:wt;if(V.forEach(w=>w.visible=Fo),C.visible=Fo&&se>.1,U.uSpot=0,Fo){const w=no%2?-1:1,S=w*(62-_e*5.6),E=-4+3*Math.sin(_e*.4),G=25+Math.sin(_e*.7),Y=E+11*Math.sin(_e*.83),we=S-w*12+7*Math.sin(_e*.57+1);ve[4].list.add(E,G,S,w>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,se)),V.forEach((oe,fe)=>{oe.position.set(E+(fe?5:-5),S),oe.width=oe.height=26,oe.alpha=.28*se*+((O*2.3+fe*.5)%1>.5)}),C.position.set(Y,we),C.width=C.height=10,C.alpha=.62*se,U.uSpotFrom.set([E,G-.3,S]),U.uSpotTo.set([Y,.1,we]),U.uSpot=se,We&&ut!==no&&(ut=no,g(w>0?1:-1))}const Ve=_("trains")&&Ie.trains>.03?us(O):void 0;z.forEach(([w,S],E)=>{const G=Ve?Ve.way*(Ve.along-E*18.2):999;if(w.visible=S.visible=Math.abs(G)<110&&ee>.05,!Ve)return;const Y=Ve.way>0?-38.8:-43.2;ve[5].list.add(G,10.6,Y,Ve.way>0?0:Math.PI,E,0,5,se),w.position.set(G,Y+3),S.position.set(G,Y+6),w.width=S.width=26,w.height=S.height=16,w.alpha=.16*ee,S.alpha=.06*ee});for(let w=io;w<A.length;w++)A[w].visible=y[w].visible=!1;Ne=0;for(const w of l.people){if(!w.shown||be(w.seed,7)>pt)continue;Ne++;const S=$>.15?be(w.seed,21)<.84:Z>.4?be(w.seed,21)<.3:!1,E=.92+.17*be(w.seed,31);Se.add(w.x,w.z,w.turn,w.phase,w.seed%997,w.v,+S,E),Ce.add(w.x,0,w.z,w.turn,S?.62:.46,S?.62:.5,.62,0)}if(So&&$<.3)for(const{x:w,y:S,z:E,turn:G,seed:Y}of Wt)Ne++,Se.add(w,E,G+.12*Math.sin(O*.4+Y),Math.PI,Y,0,0,S*2+1);lt.forEach((w,S)=>{(S+.5)/lt.length>re*.95||$>.5&&S>24||(Ne++,Se.add(w.x,w.z,w.turn+.1*Math.sin(O*.23+w.seed),Math.PI,w.seed,0,0,.98),Ce.add(w.x,0,w.z,0,.5,.5,.6,0))}),Se.send(ot),Ce.send(tt),ve.forEach(w=>w.list.send(w.mesh)),go.visible=_("steam");const yt=Math.max($,Z)*Math.min(1,ue.fallLevel);Qe.visible=yt>.03&&!R,Qe.geometry.instanceCount=Math.max(1,Math.round(Do*Math.min(1,yt*(Z>$?1:.6+.4*Le))));for(const[w,S]of[[d,r.low],[c,r.high]])s.render({container:w.outer,target:S,clearColor:[0,0,0,0]}),S.source.updateMipmaps();Xe.visible=re>.1,Xe.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*re))),rt.visible=To>.01;const{uHaze:Ao}=U,lo=[Ao[0],Ao[1],Ao[2]];if(_("reflections")||U.uWet>.05){U.uMirror=-1,U.uSize.set([Te/2,Ue/2]),H.update();for(const w of bo)w.state=Et;me(j,eo,Vo),me(j,Ze,Vo,!1),D.source.updateMipmaps(),Po=!0}else Po&&(me(j,It,[0,0,0]),D.source.updateMipmaps(),Po=!1);U.uMirror=1,U.uSize.set([Te,Ue]),H.update();for(const w of bo)w.state=Re;me(te,eo,lo),me(te,ko,lo,!1),me(te,Ze,lo,!1),me(te,zo,lo,!1),B.source.updateMipmaps();const De=Mo.uniforms;De.uPixel.set([1/Te,1/Ue]),De.uFinish.set([ue.glowLevel*1.1,_("vignette")?.5:0,_("grain")?.03:0,1+.35*ee-.12*ce]),De.uTime=R?0:O%60,De.uNight=ee,De.uRough=Math.min(1,re*(.35+.65*ee)),Mo.update(),nt.scale.set(Co,so),s.render({container:qo,clear:!0}),Oe=!0},refresh:L,rest(){Pe.rest(),oo=void 0,Oe=!1},snapshot:()=>({market:Oe,marketPeople:Oe?Ne:0,marketFilms:Oe?ft:0}),dispose(){it=!0,Pe.dispose(),Ze.destroy({children:!0}),zo.destroy({children:!0}),st.destroy(!0),eo.destroy({children:!0}),ko.destroy({children:!0}),qo.destroy({children:!0}),d.outer.destroy({children:!0}),P.outer.destroy({children:!0}),c.outer.destroy({children:!0}),new Set(qe).forEach(k=>k.destroy()),j.destroy(),te.destroy(),D.destroy(!0),B.destroy(!0),Object.values(r).forEach(k=>k.destroy(!0)),e.destroy(!0),a.round.destroy(!0),a.beam.destroy(!0)}}}export{ia as createStreet};
