import{h as Ce,T as Ge,S as bt,U as kt,d as Wo,n as zt,j as vo,o as ke,i as ze,b as Pe,A as Wt,q as _t,M as Mt,t as $t,u as Dt,w as Bt,B as _o,v as Ne,x as Yt,y as jt,c as Kt}from"./index-urnEJ24Y.js";const Ue=9,Qe=7,ne=17,ae=13,qt={avenue:13.4,side:15.4},wo=112,$o=66;function Pt(a){const o=(a%$o+$o)%$o;return{avenue:o<22?2:o<25?1:0,side:o>=26&&o<40?2:o>=40&&o<43?1:0,walk:o>=45&&o<57?2:o>=57&&o<62?1:0,left:o>=45&&o<62?62-o:0}}const go=[{name:"car",long:4.5},{name:"van",long:5},{name:"bus",long:10.6},{name:"scooter",long:1.9}],yo=[{avenue:!0,way:-1,across:-2.5},{avenue:!0,way:-1,across:-6.4},{avenue:!0,way:1,across:2.5},{avenue:!0,way:1,across:6.4},{avenue:!1,way:1,across:-3.3},{avenue:!1,way:-1,across:3.3}];function Jt(a){const o=[],k=M=>{const t=a();return t<.56?0:t<.76?1:t<.84&&M?2:3};yo.forEach((M,t)=>{const p=M.avenue?7:5;for(let v=0;v<p;v++)o.push({lane:t,kind:k(M.avenue),seed:Math.floor(a()*1e6),s:v*2*wo/p+a()*8,v:8,brake:0,away:0})});const z=yo.map((M,t)=>o.filter(p=>p.lane===t));return{fleet:o,step(M,t,p){z.forEach((v,q)=>{const{avenue:y}=yo[q],s=y?t.avenue:t.side,f=wo-(y?qt.avenue:qt.side);v.sort((i,u)=>u.s-i.s),v.forEach((i,u)=>{if(i.away>0){i.away-=M;const J=v.reduce((e,r)=>r!==i&&r.away<=0?Math.min(e,r.s-go[r.kind].long):e,1e9);i.away<=0&&(J<9?i.away=.6:(i.s=0,i.v=Math.min(8,J/3),i.kind=k(y),i.seed=Math.floor(a()*1e6)));return}const h=go[i.kind].long,g=(y?10.5:8)*(.85+.3*Ce(i.seed,4)),b=v.slice(0,u).reverse().find(J=>J.away<=0);let H=b?b.s-go[b.kind].long/2-i.s-h/2:1e3,P=b?i.v-b.v:0;const G=f-i.s-h/2;s<2&&G>-.5&&G<H&&i.v*i.v/2/5.5<G+1&&(H=Math.max(.05,G),P=i.v);const F=1.7+Math.max(0,i.v*1.1+i.v*P/5),_=2.4*(1-(i.v/g)**4-(F/Math.max(.1,H))**2),D=Math.max(-8,_);i.v=Math.max(0,i.v+D*M),i.s+=i.v*M,i.brake+=((D<-.7||i.v<.3?1:0)-i.brake)*Math.min(1,M*8),i.s>wo*2&&(i.away=.5+a()*5/Math.max(.08,p))})})}}}function Xt({lane:a,s:o}){const{avenue:k,way:z,across:M}=yo[a],t=z*(o-wo);return k?{x:M,z:t,turn:z>0?-Math.PI/2:Math.PI/2}:{x:t,z:M,turn:z>0?0:Math.PI}}const Do=[[-1,1],[1,1],[1,-1],[-1,-1]];function Qt(a,o,k){const z=(s,f)=>s+(f-s)*a(),M=s=>{const[f,i]=Do[s];return[f*z(9.5,14.2),i*z(7.6,10.4)]},t=(s,f)=>{const[i,u]=Do[s];return a()<.56?[i*z(9.7,13.6),u*(u>0?13+34*f:13+84*f)]:[i*(17+50*f),u*z(7.7,10)]},p=Array.from({length:o},(s,f)=>{const i=Math.floor(a()*4),[u,h]=t(i,a()),[g,b]=M(i);return{seed:f*7919+13,x:u,z:h,turn:0,v:0,phase:a()*6,pace:z(1.05,1.65),tx:g,tz:b,corner:i,task:"in",rest:0,shown:!0}}),v=new Map,q=(s,f)=>Math.floor(s+200)*1e3+Math.floor(f+200);function y(s,f,i){if(s.task==="in")a()<.3?(s.task="out",[s.tx,s.tz]=t(s.corner,1)):(s.task="wait",s.rest=a()*1.6);else if(s.task==="wait"){if(f.walk!==2||(s.rest-=.1)>0)return;s.corner=(s.corner+(a()<.42?2:a()<.5?1:3))%4,s.task="cross",[s.tx,s.tz]=M(s.corner)}else if(s.task==="cross"){const[u,h]=Do[s.corner],g=k.filter(([b,H])=>b*u>0&&H*h>0);if(g.length&&a()<.36){const[b,H,P]=g[Math.floor(a()*g.length)];s.task="browse",s.rest=z(8,30),s.tx=b+z(-.8,.8)*Math.abs(Math.sin(P)),s.tz=H+z(-.8,.8)*Math.abs(Math.cos(P)),s.turn=P}else s.task="out",[s.tx,s.tz]=t(s.corner,1)}else s.task==="browse"?(s.task="in",[s.tx,s.tz]=M(s.corner)):(s.corner=Math.floor(a()*4),[s.x,s.z]=t(s.corner,1),[s.tx,s.tz]=M(s.corner),s.task="in",s.shown=a()<i)}return{people:p,step(s,f,i){v.clear();for(const u of p)if(u.shown){const h=q(u.x,u.z),g=v.get(h);g?g.push(u):v.set(h,[u])}for(const u of p){const h=u.tx-u.x,g=u.tz-u.z,b=Math.hypot(h,g);let H=0,P=0;if(b>.45){const e=u.pace*(u.task==="cross"?f.walk===2?1.12:1.9:1);H=h/b*e,P=g/b*e}else u.task==="browse"&&u.rest>0?u.rest-=s:y(u,f,i);if(u.shown)for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++)for(const l of v.get(q(u.x+e,u.z+r))??[]){const n=u.x-l.x,c=u.z-l.z,S=Math.hypot(n,c);if(l===u||S>.95||S<.001)continue;const d=(.95-S)*1.9/S;H+=n*d-c*d*.35,P+=c*d+n*d*.35}const G=Math.hypot(H,P),F=b>.45?1:.35,_=2.6,D=G>_?_/G:1;u.x+=H*D*F*s,u.z+=P*D*F*s,u.v+=((b>.45?Math.min(G,_):0)-u.v)*Math.min(1,s*6),u.phase+=u.v*s*4.4;const J=b>.45?Math.atan2(-P,H):(u.task==="browse",u.turn);u.turn+=Math.atan2(Math.sin(J-u.turn),Math.cos(J-u.turn))*Math.min(1,s*5)}}}}function Zt(a){const k=Math.floor(a/47),z=(a-k*47)*17-140;return z>220?void 0:{way:k%2?-1:1,along:z}}const mo=["naru","sorai","cola","orbit"],es=[{every:47,from:9,lasts:16.4},{every:61,from:33,lasts:16.4},{every:53,from:47,lasts:16.4}],os=a=>es.map(({every:o,from:k,lasts:z},M)=>{const t=Math.floor((a-k)/o),p=a-k-t*o;return{clip:((t*3+M)%4+4)%4,level:p<z?Math.max(0,Math.min(1,p/.9,(z-p)/.9)):0}}),V={plain:0,ground:1,facade:2,roof:3,sign:4,poster:5,lamp:6,cloth:7,leaf:8,goods:9,gloss:10,shop:11,ticker:12},ts=a=>[16,8,0].map(o=>((a>>o&255)/255)**2.2);function xe(){const a=[],o=[];let k={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0};const z=(t,p,v,q)=>{const y=ts(k.colour);return a.push(...t,...p,v,q,...y,k.glow,k.kind,k.seed,k.sway,k.extra),a.length/16-1},M={use(t){return k={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0,...t},M},quad(t,p,v,q,y=[0,0,1,1]){const s=[p[0]-t[0],p[1]-t[1],p[2]-t[2]],f=[q[0]-t[0],q[1]-t[1],q[2]-t[2]],i=[s[1]*f[2]-s[2]*f[1],s[2]*f[0]-s[0]*f[2],s[0]*f[1]-s[1]*f[0]],u=Math.hypot(...i)||1,h=i.map(b=>b/u),g=[z(t,h,y[0],y[1]),z(p,h,y[2],y[1]),z(v,h,y[2],y[3]),z(q,h,y[0],y[3])];return o.push(g[0],g[1],g[2],g[0],g[2],g[3]),M},box([t,p,v],[q,y,s],f=0){const i=Math.cos(f),u=Math.sin(f),h=(g,b,H)=>[t+g*q/2*i+H*s/2*u,p+b*y/2,v-g*q/2*u+H*s/2*i];return M.quad(h(-1,-1,1),h(1,-1,1),h(1,1,1),h(-1,1,1)).quad(h(1,-1,-1),h(-1,-1,-1),h(-1,1,-1),h(1,1,-1)),M.quad(h(1,-1,1),h(1,-1,-1),h(1,1,-1),h(1,1,1)).quad(h(-1,-1,-1),h(-1,-1,1),h(-1,1,1),h(-1,1,-1)),M.quad(h(-1,1,1),h(1,1,1),h(1,1,-1),h(-1,1,-1))},turned([t,p,v],q,y=10,s=1){const f=a.length/16;return q.forEach(([i,u],h)=>{const[g,b]=q[Math.max(0,h-1)],[H,P]=q[Math.min(q.length-1,h+1)],G=Math.hypot(P-b,H-g)||1,F=(P-b)/G,_=(g-H)/G;for(let D=0;D<=y;D++){const J=D/y*Math.PI*2;if(z([t+Math.cos(J)*i,p+u,v+Math.sin(J)*i*s],[Math.cos(J)*F,_,Math.sin(J)*F],D/y,h/(q.length-1)),h&&D){const e=f+h*(y+1)+D;o.push(e-y-2,e-1,e,e-y-2,e,e-y-1)}}}),M},wire(t,p,v=.05){M.quad([t[0],t[1]-v,t[2]],[p[0],p[1]-v,p[2]],[p[0],p[1]+v,p[2]],[t[0],t[1]+v,t[2]]);const q=p[0]-t[0],y=p[2]-t[2],s=Math.hypot(q,y)||1,f=-y/s*v,i=q/s*v;return M.quad([t[0]-f,t[1],t[2]-i],[p[0]-f,p[1],p[2]-i],[p[0]+f,p[1],p[2]+i],[t[0]+f,t[1],t[2]+i])},build:()=>({data:new Float32Array(a),indices:new Uint32Array(o)})};return M}const Ze=12,ss=18,ce={w:2304,h:2048,tall:768,wide:192,ticker:1920},Ko=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],Jo=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function as(a){const o=xe(),k=[],z=[],M=[],t=[],p=[],v=(e,r)=>e+(r-e)*a(),q=e=>e[Math.floor(a()*e.length)],y=5527647,s=1776674,f=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function i(e,r,l,n,c,S=Math.floor(a()*Ze)){const d=n*.25,C=a(),L=Jo[S%12],B=S/Ze,O=[B,ce.tall/ce.h,B+1/Ze,0],N=3.1;o.use({colour:s}).box([e,r,l],c==="z"?[d+.16,n+.16,.3]:[.3,n+.16,d+.16]),o.use({kind:V.sign,glow:N,seed:C}),c==="z"?o.quad([e-d/2,r-n/2,l+.17],[e+d/2,r-n/2,l+.17],[e+d/2,r+n/2,l+.17],[e-d/2,r+n/2,l+.17],O):o.quad([e-.17,r-n/2,l-d/2],[e-.17,r-n/2,l+d/2],[e-.17,r+n/2,l+d/2],[e-.17,r+n/2,l-d/2],O),k.push({x:c==="z"?e:e-2,z:c==="z"?l+2:l,r:n*1.05+1.5,colour:L,power:.36,high:!0,seed:C},{x:c==="z"?e:e-3,z:c==="z"?l+3:l,r:9,colour:L,power:.28*Math.max(.15,1-r/26),seed:C})}let u=[];const h=()=>{if(!u.length){u=Ko.map((e,r)=>r);for(let e=u.length-1;e>0;e--){const r=Math.floor(a()*(e+1));[u[e],u[r]]=[u[r],u[e]]}}return u.pop()};function g(e,r,l){const n=h(),c=Ko[n],S=a(),d=4.5,C=n>13,L=(w,E,W)=>r==="z"?[w,E,W]:[W,E,w];o.use({kind:V.shop,colour:c.light||3158840,seed:n+S*.98,glow:1,extra:d}).quad(e(0,0,.1),e(d,0,.1),e(d,3.45,.1),e(0,3.45,.1),[0,0,d,3.45]),o.use({colour:q([3813418,2830390,4861738,3095094]),seed:S}).box(e(-.12,1.9,.2),L(.26,3.8,.4)).box(e(d/2,3.52,.3),L(d+.2,.16,.6));const B=Math.floor(n/3),O=n%3/3,N=(ce.tall+B*ce.wide)/ce.h,U=.22;if(o.use({kind:V.sign,glow:C?.12:2.5,seed:C?.5:S}).quad(e(.05,3.62,.34),e(d-.05,3.62,.34),e(d-.05,4.75,.34-U),e(.05,4.75,.34-U),[O,N+ce.wide/ce.h,O+1/3,N]),c.power){const[w,,E]=e(d/2,0,1.7);k.push({x:w,z:E,r:6.2,colour:c.light,power:c.power,seed:C?.5:S})}const A=(w,E,W,Y)=>{for(let j=0;j<=w;j++)o.use({kind:V.lamp,colour:E[j%E.length],glow:5,extra:5,seed:j/6%1}).box(e(d*j/w,W,Y),[.15,.15,.15])};if(n===0){for(let Y=0;Y<5;Y++)o.use({kind:V.cloth,colour:9382430,sway:1,seed:a()}).quad(e(.5+Y*.72,2.3,.55),e(1.16+Y*.72,2.3,.55),e(1.16+Y*.72,3.3,.5),e(.5+Y*.72,3.3,.5));const[w,E,W]=e(d-.5,5.2,.7);z.push({x:w,y:E,z:W,size:1.7,rise:9,warm:1,market:!1}),o.use({colour:y}).box([w,4.4,W],[.4,1.9,.4])}else if(n===1)A(14,[16765503,16727406,3528447],3.5,.65),A(14,[16727406,3528447,16765503],4.85,.3);else if(n===2)for(let w=0;w<3;w++)o.use({colour:16759088,kind:V.lamp,glow:1.6}).turned(e(.5+w%2*.5+(w===2?-.25:0),w===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(n===3||n===4){const w=n===3?16722474:2817930,E=e(d-.4,5.9,1);for(const W of[[1.7,.55],[.55,1.7]])o.use({kind:V.lamp,colour:w,glow:3.4,extra:n===3?6:0,seed:S}).box(E,r==="z"?[W[0],W[1],.3]:[.3,W[1],W[0]]);k.push({x:E[0],z:E[2],r:4.5,colour:w,power:.5,seed:S})}else if(n===6)for(let w=0;w<11;w++){const E=.4+w%4*.9+v(-.1,.1),W=Math.floor(w/4)*.72,Y=e(E+(W?.3:0),W+.36,1.1+v(-.1,.15));o.use({colour:q([3878696,5592666,2500395]),seed:a()}).box(Y,[.8,.68,.7],l);const j=(ee,ie)=>e(E+(W?.3:0)+ee,W+.36+ie,1.62);o.use({kind:V.shop,colour:8038655,seed:16+a()*.98,glow:1,extra:.6}).quad(j(-.3,-.22),j(.3,-.22),j(.3,.24),j(-.3,.24),[0,0,.6,.46])}else if(n===7){const w=e(d/2,6.6,1.2),E=1.25;for(let W=0;W<26;W++){const Y=W/26*Math.PI*2,j=16*Math.sin(Y)**3/16,ee=(13*Math.cos(Y)-5*Math.cos(2*Y)-2*Math.cos(3*Y)-Math.cos(4*Y))/16;o.use({kind:V.lamp,colour:16726662,glow:5.5,extra:5,seed:W/13%1}).box(r==="z"?[w[0]+j*E,w[1]+ee*E,w[2]]:[w[0],w[1]+ee*E,w[2]+j*E],[.2,.2,.2])}k.push({x:w[0],z:w[2],r:6,colour:16726662,power:.7,seed:S})}else if(n===8)for(let w=0;w<6;w++)o.use({colour:12109e3,seed:a()}).box(e(.6+w%3*.95,.22+Math.floor(w/3)*.4,1),L(.85,.38,.6),0).use({kind:V.goods,colour:9417924,seed:a()*.9,glow:.5}).box(e(.6+w%3*.95,.43+Math.floor(w/3)*.4,1),L(.7,.06,.46));else if(n===12){const w=e(.35,1.5,.65);o.use({kind:V.lamp,colour:16777215,glow:2,extra:7}).turned(w,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([w[0],w[1]+1.5,w[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(n===13)for(let w=0;w<3;w++)o.use({colour:4863268}).box(e(1+w*1.2,.5,1),L(1,1,.5)).use({kind:V.goods,colour:q([9058858,3824250,10127962]),seed:a()*.9,glow:.3}).box(e(1+w*1.2,1.03,1),L(.9,.1,.42))}function b(e,r,l,n){o.use({kind:V.poster,glow:1.9,seed:n,extra:1}).quad(e,r,[r[0],r[1]+l,r[2]],[e[0],e[1]+l,e[2]],[0,1,1,0]);const c=-(r[2]-e[2]),S=r[0]-e[0],d=Math.hypot(c,S)||1;o.use({colour:y});for(let C=0;C<=4;C++){const L=C/4;o.wire([e[0]+(r[0]-e[0])*L,e[1]-.3,e[2]+(r[2]-e[2])*L],[e[0]+(r[0]-e[0])*L-S/d*0,e[1]-1.6,e[2]+(r[2]-e[2])*L],.07)}k.push({x:(e[0]+r[0])/2-c/d*-4,z:(e[2]+r[2])/2+S/d*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}function H(e,r,l,n,c,S){const d=r-e,C=n-l;o.use({kind:V.roof,colour:q([4934997,5722959,4147022,5917253]),seed:a()}).quad([e,c,n],[r,c,n],[r,c,l],[e,c,l],[0,0,d,C]),o.use({colour:6973290,seed:.3});for(const N of[l+.15,n-.15])o.box([(e+r)/2,c+.45,N],[d,.9,.3]);for(const N of[e+.15,r-.15])o.box([N,c+.45,(l+n)/2],[.3,.9,C-.6]);if(S)return;const L=e+d*v(.2,.8),B=l+2.6;o.use({colour:7828076,seed:.5}).box([L,c+1.4,B],[3.2,2.8,3.2]).use({colour:2830390}).box([L,c+1.1,B+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:V.lamp}).box([L,c+2.45,B+1.7],[.5,.16,.16]),k.push({x:L,z:B+2.6,r:3.6,colour:16761466,power:.5,high:!0});const O=Math.max(1,Math.floor(C/8));for(let N=0;N<O;N++){const U=l+C*(N+.62)/O,A=Math.floor(v(2,Math.min(7,d/2)));for(let w=0;w<A;w++){const E=e+1.6+w*1.75;if(E>r-1.4)break;o.use({colour:10132638,seed:a()}).box([E,c+.65,U],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:a()}).turned([E,c+1.21,U],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([e+d*.5,c+.22,U+1.1],[d*.8,.16,.16]).box([e+d*.5,c+.22,U+1.4],[d*.8,.1,.1])}if(a()<.55){const N=r-2.6,U=n-2.8;o.use({colour:10259316,seed:a()}).turned([N,c+1.5,U],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:y});for(const[A,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([N+A*.85,c+.75,U+w*.85],[.12,1.5,.12])}if(a()<.6){const N=e+d*.3,U=l+C*.3,A=v(4,9);o.use({colour:y}).wire([N,c,U],[N,c+A,U],.06),o.box([N,c+A/2,U],[.12,A,.12]).use({colour:16722464,kind:V.lamp,glow:5,seed:.77,extra:2}).box([N,c+A,U],[.28,.28,.28])}if(a()<.5){const N=l+C*.5,U=e+1.5,A=Math.min(r-1.5,U+7);o.use({colour:y}).box([U,c+1.1,N],[.08,2.2,.08]).box([A,c+1.1,N],[.08,2.2,.08]).wire([U,c+2.1,N],[A,c+2.1,N],.025);for(let w=U+.5;w<A-.6;w+=.95)o.use({colour:q([14210248,9348792,12085852,13218410,5991306]),kind:V.cloth,sway:1,extra:3}).quad([w,c+1.05,N],[w+.7,c+1.05,N],[w+.7,c+2.1,N],[w,c+2.1,N]).quad([w+.7,c+1.05,N-.02],[w,c+1.05,N-.02],[w,c+2.1,N-.02],[w+.7,c+2.1,N-.02])}a()<.5&&z.push({x:e+d*.7,y:c+1.4,z:l+C*.4,size:1.6,rise:5,warm:.1,market:!1})}function P(e,r,l,n,c,S=Math.floor(a()*4),d=!0,C=0,L=!1){const B=a(),O=q(f);M.push({x0:e,x1:r,z0:l,z1:n,h:c});const N=(U,A)=>{const w=Math.hypot(A[0]-U[0],A[2]-U[2]);o.use({kind:V.facade,colour:O,seed:S+B*.98,glow:d?1:0,extra:w}).quad([U[0],0,U[2]],[A[0],0,A[2]],[A[0],c,A[2]],[U[0],c,U[2]],[0,0,w,c])};if(N([e+C,0,n],[r,0,n]),N([e,0,l],[e,0,n-C]),C&&N([e,0,n-C],[e+C,0,n]),N([r,0,n],[r,0,l]),N([r,0,l],[e,0,l]),C?o.use({kind:V.roof,colour:4934997,seed:.4}).quad([e+C,c,n],[r,c,n],[r,c,l],[e+C,c,l],[0,0,9,9]).quad([e,c,n-C],[e+C,c,n],[e+C,c,l],[e,c,l],[0,0,9,9]):H(e,r,l,n,c,L),S===0)for(let U=7.2;U<c-2;U+=3.2)for(const[A,w,E,W]of[[e+1,n,r-1,n],[e,l+1,e,n-1]]){const Y=w===W,j=Y?E-A:W-w,ee=(A+E)/2,ie=(w+W)/2;o.use({colour:O,seed:B}).box(Y?[ee,U-.1,ie+.6]:[ee-.6,U-.1,ie],Y?[j,.2,1.2]:[1.2,.2,j]),o.use({colour:9277588,seed:B}).box(Y?[ee,U+.5,ie+1.17]:[ee-1.17,U+.5,ie],Y?[j,1,.07]:[.07,1,j]);for(let ge=1.5;ge<j-1;ge+=v(2.4,6)){const Ie=Y?[A+ge,U+.4,ie+.7]:[ee-.7,U+.4,w+ge];a()<.5?o.use({colour:11053220}).box(Ie,[.8,.75,.8]):o.use({colour:q([13156528,9348792,12085852,5991306,13214282]),kind:V.cloth,sway:1,extra:3}).box([Ie[0],U+1.25,Ie[2]],Y?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let U=4.4;U<c;U+=S===2?3.2:6.4)o.use({colour:O,seed:B}).box([(e+C+r)/2,U,n+.12],[r-e-C,.3,.3]).box([e-.12,U,(l+n-C)/2],[.3,.3,n-l-C]);if(d){if(c>14&&(n<0&&n>-30&&(i(e+C+1.3,v(9,c-7),n+1,v(6,9),"z"),r-e>12&&i(r-1.4,v(9,c-6),n+1,v(5,8),"z")),e>0))for(let U=l+2;U<n-C-1;U+=v(5,9))i(e-1.1,v(7.5,Math.min(c-5,22)),U,v(4,8),"x");if(n<0&&n>-30)for(let U=e+C+.2;U<r-4.4;U+=4.8)g((A,w,E)=>[U+A,w,n+E],"z",0);if(e>0&&e<20&&n>-30)for(let U=l+.3;U<n-C-4.4;U+=4.8)g((A,w,E)=>[e-E,w,U+A],"x",-Math.PI/2);if(c>12)for(let U=0;U<5;U++){const A=v(5.2,8.5),w=n+.22;o.use({colour:789777});let E=[e+C,A,w];for(let W=e+C+3;W<r;W+=3){const Y=[W,A+v(-.35,.35),w];o.wire(E,Y,.035),E=Y}}o.use({colour:4014406,seed:B}).box([r-.5,c/2,n+.18],[.22,c,.22]).box([e-.18,c/2,n-C-.6],[.22,c,.22])}}P(ne,34,-34,-ae,31,1,!0,8);{const r=[ne-.3,8,-ae-8.1],l=[ne+7.8,8,-ae+.4];b(r,l,5.1,0),b([r[0],8+6.4,r[2]],[l[0],8+6.4,l[2]],5.1,3),b([r[0],8+12.8,r[2]],[l[0],8+12.8,l[2]],5.1,5)}P(35,50,-33,-ae,22,0),P(51,66,-35,-ae,28,2),P(67,90,-34,-ae,19,3),P(ne,33,-68,-48,26,3),P(34,56,-70,-48,38,1,!1),P(57,84,-70,-48,30,2,!1),P(ne,36,-94,-69,40,2),P(37,66,-100,-72,48,1,!1),P(ne,40,-150,-96,52,1,!1),P(-32,-ne,-33,-ae,24,3),P(-47,-33,-33,-ae,32,0),P(-66,-48,-34,-ae,21,2),P(-34,-ne,-66,-48,34,1),P(-60,-35,-68,-48,26,0,!1),P(-38,-ne,-94,-68,30,3),P(-70,-39,-98,-70,44,2,!1),P(-44,-ne,-150,-97,46,1,!1),P(-31,-ne,ae,27,11,3,!1,0,!0),P(-46,-32,ae,29,14.5,0,!1),P(-32,-ne,28,46,9,2,!1),P(-70,-47,ae,40,12,3,!1),P(ne,32,ae,26,8.5,3,!0,0,!0),P(33,47,ae,28,13,0),P(48,70,ae,30,10,2),P(ne,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const S of[-29.5,-18.5])for(const d of[19,26])o.use({colour:3812386}).box([S,11+1.6,d],[.14,3.2,.14]);for(let S=0;S<=4;S++){const d=19+7*S/4;for(let C=0;C<=12;C++){const L=C/12,B=.55*Math.sin(L*Math.PI);o.use({colour:16758629,glow:5,kind:V.lamp,seed:a(),sway:.4}).turned([-29.5+(-18.5- -29.5)*L,11+3.05-B,d],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:s}).wire([-29.5,11+3.2,d],[(-29.5+-18.5)/2,11+2.68,d],.015).wire([(-29.5+-18.5)/2,11+2.68,d],[-18.5,11+3.2,d],.015)}for(let S=0;S<6;S++){const d=-27.9+S%3*3.9,C=19+1.8+Math.floor(S/3)*3.4;o.use({colour:9067064}).turned([d,11+.8,C],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([d,11+.5,C],[.1,.7,.1]);for(const L of[-1,1])o.use({colour:3025452}).box([d+L*.85,11+.45,C],[.42,.5,.42]);for(const L of[-1,1])a()<.8&&t.push({x:d+L*.8,y:11+.2,z:C+v(-.3,.3),turn:L>0?Math.PI:0,seed:Math.floor(a()*900)});o.use({colour:16765066,glow:4,kind:V.lamp}).box([d,11+.95,C],[.1,.14,.1])}k.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}{o.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),o.use({colour:10264485,kind:V.gloss});for(const l of[-2.9,-1.5,1.5,2.9])o.box([0,10.4+.12,-41+l],[260,.12,.1]);for(let l=-96;l<=96;l+=16)o.use({colour:7171955,seed:.6}).box([l,10.4/2-.5,-41],[1.7,10.4-1,2.4]),o.use({colour:y}).box([l+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([l+8,10.4+5,-41],[.14,.14,8.6]);for(let l=-14;l<=14;l+=7)o.use({colour:16769712,glow:4,kind:V.lamp}).box([l,10.4-1.32,-41+3.6],[1.6,.1,.2]),k.push({x:l,z:-39,r:7,colour:16765338,power:.6})}const G=(e,r,l,n,c=!0)=>{const S=a();o.use({colour:3948614}).box([e,3.6,r],[.16,7.2,.16]).box([e+l*.9,7.15,r+n*.9],[Math.abs(l)*1.9+.1,.1,Math.abs(n)*1.9+.1]),o.use({colour:c?16767400:13624575,glow:6,kind:V.lamp,extra:8,seed:S}).box([e+l*1.6,7.05,r+n*1.6],[Math.abs(l)*.7+.28,.09,Math.abs(n)*.7+.28]),k.push({x:e+l*2,z:r+n*2,r:11,colour:c?16763276:11850495,power:.62,seed:S,pole:!0})};for(const e of[-84,-66,-50,-30,-18,18,30,42])for(const r of[-1,1])G(r*(Ue+.5),e,-r,0);for(const e of[-60,-44,-28,28,44,60])for(const r of[-1,1])G(e,r*(Qe+.4),0,-r,!1);for(const[e,r]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const l=e*(Ue+.7),n=r*(Qe+.7);o.use({colour:3159098}).box([l,3,n],[.18,6,.18]).box([l-e*1.8,5.9,n],[3.6,.12,.12]).box([l,5.4,n-r*1.2],[.12,.12,2.4]),o.use({colour:1316378}).box([l-e*3,5.9,n],[1.35,.46,.3]).box([l,5.4,n-r*2.1],[.3,.46,1.35]).box([l,2.9,n],[.4,.8,.4]),k.push({x:e*5.5,z:r*4.6,r:13,colour:16767144,power:.62});for(let c=0;c<3;c++)o.use({kind:V.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:10+c}).box([l-e*3+(c-1)*.42,6,n],[.34,.36,.36]),o.use({kind:V.lamp,colour:[2490288,16758058,16723748][c],glow:7,extra:13+c}).box([l,5.5,n-r*2.1+(c-1)*.42],[.36,.36,.34]);for(let c=0;c<2;c++)o.use({kind:V.lamp,colour:[2490288,16723748][c],glow:7,extra:16+c}).box([l,2.7+c*.36,n],[.44,.3,.44])}o.use({colour:789777});for(const e of[18,-18])for(let r=0;r<3;r++){let l=[e,8.4+r*.5,46];for(const n of[30,14,-14,-30]){const c=[e,8.4+r*.5,n],S=[e,7.8+r*.5,(l[2]+n)/2];o.wire(l,S,.03).wire(S,c,.03),l=c}}for(const e of[-90,-78,-60,-26,24,36])for(const r of[-1,1]){const l=r*(Ue+1.3),n=v(4.2,5.6);o.use({colour:3877922}).box([l,n*.35,e],[.24,n*.7,.24]).use({colour:2762274}).box([l,.06,e],[1.5,.1,1.5]);for(let c=0;c<9;c++){const S=c*2.4,d=v(.2,1.1),C=v(.75,1.25);o.use({kind:V.leaf,colour:q([5008188,6060606,4020794]),seed:a(),sway:.7}).turned([l+Math.cos(S)*d,n*.6+v(0,1.6),e+Math.sin(S)*d],[[.05,-C],[C*.8,-C*.55],[C,0],[C*.75,C*.55],[.03,C*.95]],7)}}function F(e,r,l,n,c){const S={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[n],d=Math.cos(S),C=Math.sin(S),L=(A,w,E)=>[e+A*d+E*C,w,r-A*C+E*d],B=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][c%7],O=l/2;o.use({colour:5914412,seed:.2}).box(L(0,.5,.55),[l*.94,1,.7],S).use({colour:3352095}).box(L(0,.9,-.95),[l*.94,1.8,.16],S);for(const A of[-O,O])for(const w of[-1,1])o.use({colour:2893346}).box(L(A*.97,1.3,w),[.09,2.6,.09],S);o.use({kind:V.goods,colour:q([14251819,13187374,14201404,9416255,14727562]),seed:c+a()*.9,glow:.7}).quad(L(-O*.92,1.03,.88),L(O*.92,1.03,.88),L(O*.92,1.03,.22),L(-O*.92,1.03,.22),[0,0,l,.66]),o.use({kind:V.cloth,colour:B,seed:a(),sway:.35,extra:1}).quad(L(-O*1.06,2.35,1.5),L(O*1.06,2.35,1.5),L(O*1.06,3.02,0),L(-O*1.06,3.02,0),[0,0,l,1]).quad(L(O*1.06,2.5,-1.25),L(-O*1.06,2.5,-1.25),L(-O*1.06,3.02,0),L(O*1.06,3.02,0),[0,0,l,1]),o.use({kind:V.cloth,colour:B,seed:a(),sway:1,extra:1}).quad(L(-O*1.06,1.98,1.52),L(O*1.06,1.98,1.52),L(O*1.06,2.36,1.5),L(-O*1.06,2.36,1.5),[0,0,l,.3]),o.use({colour:16764810,glow:6,kind:V.lamp,extra:3,seed:a()}).box(L(0,2.2,.75),[l*.7,.07,.09],S);for(const A of[-O,O])o.use({colour:c%3?16730662:16756816,glow:3.6,kind:V.lamp,extra:3,seed:a(),sway:1}).turned(L(A*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[N,,U]=L(0,0,1.3);if(k.push({x:N,z:U,r:5.2,colour:c%3?16751178:16757860,power:1.5,market:!0,seed:a()}),c%2===0){const[A,,w]=L(v(-O*.5,O*.5),0,.4);z.push({x:A,y:1.6,z:w,size:1.5,rise:8,warm:1,market:!0}),o.use({colour:16734748,glow:3.4,kind:V.lamp,extra:4,seed:a()}).box([A,1.06,w],[.7,.06,.4],S)}for(let A=0;A<3;A++)if(a()<.6){const w=L(-O*.7+A*O*.7,.24,1.75);o.use({colour:q([11549230,3108782,13676608])}).turned([w[0],0,w[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const A=L(O+.55,.3,-.5);o.use({colour:q([8018741,4156298])}).box(A,[.7,.6,.5],S+v(-.3,.3)).use({colour:q([13187374,9416255,14251819]),kind:V.goods,seed:a()}).box([A[0],.62,A[2]],[.58,.08,.4],S)}for(const A of[-.3,.3]){const[w,,E]=L(A*l,0,2.2);p.push([w,E,S+Math.PI/2+Math.PI])}}let _=0;for(let e=-20;e>-37;e-=5)e<-28&&F(15.2,e,3.9,"left",_),F(-15.2,e,3.9,"right",_++);for(let e=17;e<42;e+=5)_++,e%3===1&&F(13.6,e,3.9,"left",_),F(-15.2,e,3.9,"right",_++);for(let e=22;e<62;e+=5.2)_++,_%3===0&&F(e,-9.9,4.1,"near",_),F(e+1.4,11.6,4.1,"far",_++);for(let e=-22;e>-62;e-=5.2)_++,_%3===0&&F(e,-9.9,4.1,"near",_),F(e-1,11.6,4.1,"far",_++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){o.use({colour:s});for(let r=0;r<8;r++){const l=S=>6.6-1.5*Math.sin(S*Math.PI),n=r/8,c=(r+1)/8;o.wire([e,l(n),-12.5+25*n],[e,l(c),-12.5+25*c],.02)}for(let r=1;r<12;r++){const l=r/12,n=-12.5+25*l;o.use({colour:(r+Math.round(e))%3?16732456:16759648,glow:3.4,kind:V.lamp,extra:3,seed:a(),sway:1}).turned([e,6-1.5*Math.sin(l*Math.PI),n],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9)}k.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}for(const[e,r,l]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let n=0;n<2;n++){const c=e+(l?0:n*1.15),S=r+(l?n*1.15:0);o.use({colour:n?13225684:11545130}).box([c,.95,S],[1.05,1.9,.8]).use({colour:n?12576511:16773336,glow:3,kind:V.goods,seed:40+n}).quad([c-.45,.7,S+.42],[c+.45,.7,S+.42],[c+.45,1.75,S+.42],[c-.45,1.75,S+.42],[0,0,2.4,1.6]),k.push({x:c,z:S+1.3,r:3.6,colour:14085375,power:.7})}for(let e=0;e<14;e++){const r=(e%2?1:-1)*(Ue+.9),l=e<7?-36+e*.75:20+e*.75;o.use({colour:q([10104880,3359311,11580600])}).box([r,.55,l],[1.5,.06,.06]).use({colour:1118742});for(const n of[-.55,.55])o.box([r+n,.33,l],[.62,.62,.05])}for(const[e,r]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])z.push({x:e,y:.1,z:r,size:2,rise:8,warm:0,market:!1});const D=[],J=(e,r)=>{for(let l=0;l<7;l++){const n=v(.28,.55);o.use({colour:q([1052948,1381916,1845794,2302762]),kind:l%3?V.gloss:V.plain,extra:24,seed:a()}).turned([e+v(-.9,.9),0,r+v(-.5,.5)],[[n*.8,0],[n,n*.4],[n*.8,n],[n*.2,n*1.3],[.08,n*1.6]],7)}for(let l=0;l<3;l++)o.use({colour:q([8018741,7033142]),extra:24,seed:a()}).box([e+v(-1.2,1.2),.2,r+v(-.7,.7)],[v(.5,.9),.4,v(.4,.7)],a()*3)};for(const[e,r]of[[-31.6,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])J(e,r);for(const[e,r]of[[33.2,-10.4],[-32.6,-10.2],[13.2,28.6],[-13,35]]){o.use({colour:4860956,extra:24,seed:.1}).turned([e,0,r],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),o.use({kind:V.lamp,colour:16742944,glow:9,extra:9,seed:a()}).turned([e,.8,r],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),k.push({x:e,z:r,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),z.push({x:e,y:1.6,z:r,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let l=0;l<4;l++){const n=l*1.7+a(),c=v(1,1.4);D.push({x:e+Math.cos(n)*c,y:0,z:r+Math.sin(n)*c,turn:Math.PI-n+Math.PI*2,seed:Math.floor(a()*900)})}}for(let e=0;e<26;e++){const r=e%2,l=r?v(19,68):v(-60,-19);D.push({x:l,y:0,z:-12.35,turn:-Math.PI/2+v(-.7,.7),seed:Math.floor(a()*900)})}for(const[e,r]of[[-31.9,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])z.push({x:e,y:.2,z:r,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:e,y:r,z:l}=Te;for(const[n,c]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.use({colour:2829876}).box([e+n*2,r-.9,l+c*2],[.3,1.8,.3]).wire([e+n*2,r-1.8,l+c*2],[e-n*2,r,l+c*2],.05);o.use({colour:1921352,kind:V.gloss,extra:3}).turned([e,r,l],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([e,r+2,l],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),o.use({kind:V.ticker,colour:16753962,glow:5}).turned([e,r+.4,l],[[3.62,0],[3.62,1.6]],48),o.use({kind:V.lamp,colour:16760944,glow:3,extra:0}).turned([e,r+2.5,l],[[1.9,0],[1.9,.08],[1.6,.1]],30),k.push({x:e-3,z:l+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}return{...o.build(),lurkers:D,lights:k,vents:z,blocks:M,counters:p,guests:t}}const is=()=>xe().use({kind:V.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build(),Te={x:24.5,y:10.3,z:19.5},ve={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9};function rs(a){const o=xe(),k=[],z=([p,v,q],y,s,f,i,u,h=0)=>{const g=a[0]-p,b=a[2]-q,H=Math.hypot(g,b),P=g/H,G=b/H,F=Math.cos(f),_=Math.sin(f),D=[G,0,-P],J=[-P*_,F,-G*_],e=[P*F,_,G*F],r=(l,n)=>[0,1,2].map(c=>[p,v,q][c]+D[c]*(l-.5)*y+J[c]*n*s+e[c]*h);for(let l=0;l<i;l++)for(let n=0;n<i;n++){const c=l/i,S=(l+1)/i,d=n/i,C=(n+1)/i,L=O=>u[0]+(u[2]-u[0])*O,B=O=>u[1]+(u[3]-u[1])*O;o.quad(r(c,d),r(S,d),r(S,C),r(c,C),[L(c),B(d),L(S),B(C)])}},M=[0,0,1,1],t=(p,v,q,y,s,f,i,u)=>o.use({kind:ve.beam,colour:i,seed:u}).turned([p,v,q],[[y,0],[(y+s)/2,f/2],[s,f]],28);t(38,.1,0,2.2,10,13,16730800,.11),o.use({kind:ve.face,colour:16734900,seed:.11,sway:4}),z([39.5,4,2],25.5,22.6,.5,40,M);for(let p=0;p<4;p++)o.use({kind:ve.word,colour:5955839,seed:.13,extra:p}),z([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],p*.22);k.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),t(-40,.1,0,1.6,6,9,4915160,.37),o.use({kind:ve.hand,colour:8060902,seed:.37,sway:3.5}),z([-40,2.4,0],24,24,.42,32,M);for(let p=0;p<4;p++)o.use({kind:ve.word,colour:16765024,seed:.41,extra:p}),z([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],p*.2);k.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),o.use({kind:ve.chef,colour:16756832,seed:.29,sway:1.6}),z([Te.x,Te.y+2.6,Te.z],9.4,10.4,.38,24,M),t(Te.x,Te.y+2.55,Te.z,1.6,3.4,5,16752704,.29),[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([p,v,q,y,s])=>{const f=[5810431,16730736,13623551,10119935][y];for(let i=0;i<5;i++)o.use({kind:ve.word,colour:f,seed:s,extra:i}),z([p,v,q],4.2,12.1,.3,1,[y/4,1,(y+1)/4,800/1536],i*.24);k.push({x:p,z:q+2,r:12,colour:f,power:.6,seed:s})});for(const p of[0,.5]){const y=[];for(let f=0;f<=30;f++){const i=f/30,u=4.6-i*8.6,h=1.25*Math.sin(Math.PI*Math.min(1,i*.93+.055)**.62)**.85+.05,g=h*1.08,b=h*.82;y.push(Array.from({length:17},(H,P)=>{const G=P/16*Math.PI*2;return[u,Math.cos(G)*g,Math.sin(G)*b]}))}o.use({kind:ve.koi,colour:16740400,seed:p});for(let f=0;f<30;f++)for(let i=0;i<16;i++)o.quad(y[f+1][i],y[f][i],y[f][i+1],y[f+1][i+1],[(f+1)/30,i/16,f/30,(i+1)/16]);o.use({kind:ve.fin,colour:16751200,seed:p});const s=(f,i,u,h)=>{for(let g=0;g<6;g++){const b=(H,P,G)=>[H[0]+(P[0]-H[0])*G,H[1]+(P[1]-H[1])*G,H[2]+(P[2]-H[2])*G];o.quad(b(f,i,g/6),b(f,i,(g+1)/6),b(h,u,(g+1)/6),b(h,u,g/6),[0,g/6,1,(g+1)/6])}};s([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),s([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),s([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const f of[-1,1])s([2.4,-.35,f*.75],[1.4,-.4,f*.8],[-.4,-.7,f*3],[1.3,-.6,f*3.1])}k.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let p=0;p<18;p++)for(const v of[-1,1])o.use({kind:ve.moth,colour:p%3?16765498:7012330,seed:p/18,extra:v}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return o.use({kind:ve.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...o.build(),spills:k}}function ls(){const a=xe();for(const o of[-1,1])a.use({sway:o<0?1:2,extra:2}).box([0,.42,o*.1],[.17,.84,.15]).use({sway:o<0?1:2,extra:4,colour:1381658}).box([.05,.05,o*.1],[.27,.1,.12]);a.use({extra:1}).turned([0,.76,0],[[.13,0],[.17,.1],[.17,.3],[.2,.52],[.16,.64],[.06,.7]],9,1.3);for(const o of[-1,1])a.use({sway:o<0?3:4,extra:1}).box([0,1.1,o*.27],[.11,.56,.1]);a.use({extra:3}).turned([.02,1.46,0],[[.04,0],[.1,.05],[.115,.14],[.1,.23],[.02,.28]],9),a.use({extra:5}).turned([-.015,1.55,0],[[.12,0],[.13,.08],[.1,.19],[.01,.23]],9),a.use({sway:6,extra:6}).box([-.02,.98,.34],[.3,.3,.1]),a.use({sway:5,extra:4,colour:2369066}).box([.12,1.7,0],[.02,.8,.02]);for(let o=0;o<8;o++){const k=o/8*Math.PI*2,z=(o+1)/8*Math.PI*2,M=(t,p,v)=>[.12+Math.cos(t)*p,v,Math.sin(t)*p];a.use({sway:5,extra:7,seed:o%2?.3:0,kind:V.cloth}).quad(M(z,.62,1.88),M(k,.62,1.88),M(k,.36,2.08),M(z,.36,2.08)).quad(M(z,.36,2.08),M(k,.36,2.08),M(k,.01,2.16),M(z,.01,2.16))}return a.build()}function ns(){const a={kind:V.gloss,extra:1},o={kind:V.gloss,colour:724500,extra:2},k={colour:855312},z=(s,f,i,u,h)=>{for(const g of[-1,1])s.use({kind:V.lamp,colour:16773590,glow:9,extra:20}).box([i,u,g*h],[.12,.17,.34]).use({kind:V.lamp,colour:16718866,glow:5,extra:21}).box([f,u+.08,g*h],[.1,.16,.36])},M=(s,f,i,u,h=.33)=>{s.use(k);for(const g of[f,i])for(const b of[-1,1])s.box([g,h,b*u],[h*1.8,h*1.9,.2])},t=xe();{const s=t,f=(i,u,h,g,b,H,P,G)=>{const F=(_,D,J)=>[_,D,J];s.quad(F(i,h,b),F(u,h,b),F(u-G,g,H),F(i+P,g,H)).quad(F(u,h,-b),F(i,h,-b),F(i+P,g,-H),F(u-G,g,-H)),s.quad(F(u,h,b),F(u,h,-b),F(u-G,g,-H),F(u-G,g,H)).quad(F(i,h,-b),F(i,h,b),F(i+P,g,H),F(i+P,g,-H)),s.quad(F(i+P,g,H),F(u-G,g,H),F(u-G,g,-H),F(i+P,g,-H))};s.use(a),f(-2.22,2.22,.28,.62,.84,.88,.02,.04),f(-2.2,2.18,.62,.88,.88,.78,.16,.34),s.use(o),f(-1.75,1,.88,1.36,.76,.58,.42,.72),s.use(a),f(-1.3,.28,1.35,1.42,.6,.54,.05,.05),z(s,-2.2,2.2,.62,.62),M(s,-1.35,1.4,.8),s.use({kind:V.lamp,colour:16761962,glow:4,extra:22}).box([-.45,1.5,0],[.2,.17,.5])}const p=xe();{const s=p;s.use(a).turned([.1,.22,0],[[.3,0],[1.9,.12],[2.3,.34],[1.7,.62],[.6,.74]],18,.43).box([-1.7,.62,0],[1.4,.22,1.7]).box([-2.2,.86,0],[.4,.06,1.9]),s.use(o).turned([.35,.72,0],[[1.15,0],[.95,.26],[.4,.4],[.01,.42]],16,.62);for(const f of[-1,1])s.use({kind:V.lamp,colour:5818623,glow:2.4}).box([-.2,.3,f*1],[1.7,.05,.06]).use({kind:V.lamp,colour:f>0?16718370:2775807,glow:14,extra:25,seed:f>0?0:.5}).box([.2,1.2,f*.4],[.34,.2,.66]);z(s,-2.4,2.25,.5,.5)}const v=xe();{const s=v;s.use(a).box([0,.62,0],[4.8,.7,1.7]).box([-.55,1.45,0],[3.7,1.15,1.66]).use(o).box([1.62,1.28,0],[.8,.72,1.52]).box([-.6,1.55,0],[2.6,.5,1.7]).use({colour:12106429}).box([-.6,2.06,0],[3.2,.06,1.3]),z(s,-2.42,2.42,.68,.62),M(s,-1.55,1.6,.8)}const q=xe();{const s=q;s.use(a).box([0,1.05,0],[10.4,1.4,2.4]).box([0,2.85,0],[10.3,.4,2.36]).use({colour:16770749,glow:1.5,kind:V.lamp,extra:23}).box([0,2.2,0],[10.2,.92,2.3]).use(o).box([5.12,2.05,0],[.16,1.2,2.2]).use({colour:13159116}).box([-1.5,3.12,0],[2.6,.24,1.6]).box([2.4,3.1,0],[1.4,.18,1.3]).use({colour:16756804,glow:4,kind:V.lamp}).box([5.22,2.82,0],[.06,.28,1.7]),z(s,-5.22,5.24,.75,.9),M(s,-3.2,3.4,1.12,.46)}const y=xe();return y.use(a).box([-.35,.62,0],[1,.3,.3]).box([.55,.7,0],[.18,.8,.34]).use(k).box([.72,.26,0],[.5,.5,.11]).box([-.66,.26,0],[.5,.5,.12]).use({extra:1,colour:2765120}).turned([-.2,.78,0],[[.17,0],[.2,.3],[.22,.5],[.06,.66]],8,1.2).use({kind:V.gloss,colour:14210252,extra:2}).turned([-.16,1.4,0],[[.1,0],[.16,.1],[.14,.24],[.01,.31]],9).use({colour:10107434}).box([-.82,1,0],[.44,.44,.44]).use({kind:V.lamp,colour:16773590,glow:9,extra:20}).box([.78,.95,0],[.1,.16,.2]).use({kind:V.lamp,colour:16718866,glow:5,extra:21}).box([-.92,.7,0],[.06,.12,.2]),[t.build(),v.build(),q.build(),y.build(),p.build()]}function cs(){const a=xe();return a.use({kind:V.gloss,colour:11186872,extra:3}).box([0,.9,0],[17.6,1.2,2.8]).box([0,2.95,0],[17.4,.5,2.76]).use({colour:10104634,kind:V.gloss,extra:3}).box([0,1.42,0],[17.62,.2,2.84]),a.use({colour:16773330,glow:2.2,kind:V.lamp,extra:23}).box([0,2.1,0],[17.2,1.2,2.72]).use({colour:13225168}).box([-3,3.3,0],[4,.3,1.8]).box([4,3.3,0],[4,.3,1.8]),a.build()}const Le={x:-78,z:-122,size:176,tall:64},Oe=5,we=`#version 300 es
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
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
`,eo=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${Le.x}., ${Le.z}.)) / ${Le.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${Oe}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${Oe}.; }
float heightAt(vec2 p, float lod) { return textureLod(uHeights, onMap(p), lod).r * ${Le.tall}.; }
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
  for (int i = 0; i < 4; i++) { float y = 1.5 + float(i) * 4.5; if (y < p.y) continue; vec3 q = p + up * (y - p.y); glow += lowLight(q.xz, 3.4) * exp(-y / 6.) * .5 + highLight(q.xz, 3.) * .22 * smoothstep(2., 9., y); }
  colour += glow * (.028 + uHaze.a * 7.);
  float beyond = smoothstep(105., 210., far);
  return mix(mix(colour, uHaze.rgb + glow * .09, thick), uHaze.rgb, beyond * .8);
}
float sunlight(vec3 p, vec3 n) {
  float face = dot(n, uSun); if (face <= 0. || uSunColour.r < .05) return 0.;
  float clear = 1.; vec3 q = p + n * .35;
  for (int i = 1; i < 14; i++) { float s = float(i) * float(i) * .42; vec3 r = q + uSun * s; if (r.y > ${Le.tall}.) break; clear = min(clear, clamp((r.y - heightAt(r.xz, 0.)) / (.18 + s * .05) + .5, 0., 1.)); }
  return face * clear;
}
`,Ut=`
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
`,Zo=(a,o)=>`${we}
in vec3 aPosition;
in vec3 aNormal;
in vec2 aUV;
in vec4 aColour;
in vec4 aLook;
${a}
out vec3 vPlace;
out vec3 vNormal;
out vec2 vUV;
out vec4 vColour;
flat out vec4 vLook;
flat out vec4 vOwn;
void turnBy(inout vec3 p, float a) { float c = cos(a), s = sin(a); p.xz = vec2(p.x * c + p.z * s, p.z * c - p.x * s); }
void main() {
  vec3 p = aPosition, n = aNormal; vColour = aColour; vLook = aLook; vUV = aUV; vOwn = vec4(0.);
  ${o}
  vPlace = p; vNormal = n;
  p.y *= uMirror;
  gl_Position = uCamera * vec4(p, 1.);
  gl_Position.y = -gl_Position.y;
}`,St=Zo("",`
  float loose = aLook.z * uWind;
  p.xz += vec2(.9, .45) * loose * (.05 * sin(uTime * 2.1 + p.x * .7 + p.z * .9) + .03 * sin(uTime * 5.3 + p.x * 2.1 + p.y * 3.));
  p.y += loose * .02 * sin(uTime * 3.7 + p.x * 1.9);
  // Rubbish piles up, and fires are lit, only as far as the street has been let go.
  if ((aLook.w > 23.5 && aLook.w < 24.5 && aLook.y > uGrit * 1.1) || (aLook.x > 5.5 && aLook.x < 6.5 && aLook.w > 8.5 && aLook.w < 9.5 && uGrit < .12)) p = vec3(0., -9., 0.);`),us=Zo(`in vec4 iPlace;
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
  else if (role > 6.5) { float u = hash(seed + 5.); vColour.rgb = u < .40 ? vec3(.62, .68, .72) : u < .66 ? vec3(.02, .022, .03) : u < .76 ? vec3(.04, .07, .18) : u < .85 ? vec3(.50, .04, .04) : u < .93 ? vec3(.62, .42, .05) : vec3(.10, .34, .30); vOwn.y = u < .40 ? 1. : .22; }
  vOwn.x = 1.; vLook.z = 0.; if (role < 6.5) vLook.w = 0.;`),fs=Zo(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, y, z, turn. iHabit: seed, brake, what it is, how brightly its lamps burn.
  turnBy(p, iPlace.w); turnBy(n, iPlace.w); p += iPlace.xyz;
  float h = hash(iHabit.x), what = iHabit.z;
  if (aLook.w > .5 && aLook.w < 1.5) vColour.rgb = what > .5 && what < 1.5 ? (h < .5 ? vec3(.62, .34, .02) : h < .75 ? vec3(.02, .13, .06) : vec3(.012, .013, .017)) : what > 1.5 && what < 2.5 ? (h < .5 ? vec3(.40, .04, .03) : vec3(.06, .16, .22))
    : h < .36 ? vec3(.62, .63, .64) : h < .56 ? vec3(.015, .016, .02) : h < .72 ? vec3(.24, .25, .27) : h < .82 ? vec3(.03, .06, .16) : h < .91 ? vec3(.30, .02, .02) : vec3(.16, .13, .09);
  if (aLook.w > 21.5 && aLook.w < 22.5 && what != 1.) p = iPlace.xyz;
  if (aLook.w > 24.5 && what != 3.) p = iPlace.xyz;
  vOwn = vec4(2., iHabit.yzw);`),hs=`${we}${eo}${Ut}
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

/** Looks through a window into a small lit room behind it. */
vec3 inside(vec2 at, vec2 size, float deep, vec3 way, float seed, vec3 lamp) {
  vec3 p = vec3(at * size, 0.), inv = 1. / max(abs(way), vec3(1e-3)) * sign(way + 1e-6);
  float tx = way.x > 0. ? (size.x - p.x) * inv.x : -p.x * inv.x, ty = way.y > 0. ? (size.y - p.y) * inv.y : -p.y * inv.y, tz = deep * inv.z, t = min(tx, min(ty, tz));
  vec3 q = p + way * t, c;
  if (t == tz) { c = mix(vec3(.62, .54, .44), vec3(.50, .56, .60), hash(seed + 2.)); float shelf = step(q.y, size.y * (.3 + .4 * hash(floor(q.x * 1.3) + seed))); c *= mix(1., .35 + .3 * hash(floor(q.xy * vec2(3., 4.)) + seed), shelf); }
  else if (t == ty) c = way.y > 0. ? vec3(1.) : mix(vec3(.30, .20, .13), vec3(.26, .27, .28), hash(seed + 4.)) * (.75 + .25 * step(.5, fract(q.z * 1.7)));
  else c = vec3(.5, .46, .42);
  // Furniture: a low block somewhere on the floor.
  vec3 off = q - vec3(size.x * .5, size.y * .92, deep * .5);
  return c * lamp * (.34 + 1.5 / (1. + dot(off, off) * .42));
}

/** What is behind the glass of each kind of shop. 'f' is in metres from the bottom left. */
vec3 trade(float type, float own, vec2 f, vec2 size, vec3 inward, vec3 lamp, out float shut) {
  shut = 0.; float t = uTime; vec2 b = f + inward.xy / inward.z * 1.4, g = f / size; vec3 room = inside(vec2(g.x, g.y), size, 5., inward, own * 40., lamp * 1.25) ; float walls = step(0., b.x) * step(b.x, size.x) * step(0., b.y) * step(b.y, size.y);
  if (type == 0.) { float who = smoothstep(.34, .26, abs(fract(b.x / 1.05) - .5)) * step(b.y, 1.25 + .18 * hash(floor(b.x / 1.05))); return room * 1.5 * (1. - .8 * who * walls) + lamp * .25 * noise(b * 3. + t * .4); }
  if (type == 1. || type == 11.) { vec2 c = floor(b / vec2(.52, .86)), q = fract(b / vec2(.52, .86)) - .5; float beat = hash(c + floor(t * (2. + 3. * hash(c)))); vec3 m = .5 + .5 * cos(6.28 * (hash(c * 1.7 + 3.) + vec3(0., .33, .67)) + t * 1.3); float face = smoothstep(.46, .36, max(abs(q.x), abs(q.y) * .92)); float spin = smoothstep(.05, .0, abs(length(q * vec2(.52, .86)) - .15)); return room * .35 + face * walls * (m * (.5 + 1.5 * beat) + spin * vec3(1.6)) ; }
  if (type == 2.) { float shelf = step(.12, fract(b.y / .62)), item = hash(floor(vec2(b.x / .34, b.y / .62)) + own); vec3 c = room * .5 + shelf * walls * mix(vec3(.9, .62, .16), vec3(.4, .5, .5), step(.5, item)) * item * .9 * lamp; vec2 d = abs(fract(vec2(f.x + f.y, f.x - f.y) / .42) - .5); return c * (1. - .8 * smoothstep(.44, .48, max(d.x, d.y))); }
  if (type == 3.) { float bad = .55 + .45 * step(.25, noise(vec2(floor(t * 11.), own * 9.))); float pane = .5 + .5 * smoothstep(0., 1.6, abs(f.y - 1.7)), who = smoothstep(.5, .2, length((f - vec2(1.4 + .3 * sin(t * .3 + own * 9.), .9)) * vec2(1.3, .8))); vec3 c = vec3(.16, .62, .56) * (.75 + .3 * noise(f * 5.)) * bad * (1. - .7 * who); vec2 k = abs(f - vec2(3.4, 2.3)); float x = max(step(max(k.x * 3., k.y), .42), step(max(k.x, k.y * 3.), .42)); return mix(c, vec3(2.4, .18, .14), x) * (1. - .7 * step(.93, abs(g.x * 2. - 1.))); }
  if (type == 4.) { vec2 c = floor(b / vec2(.22, .34)); float s = step(.16, fract(b.y / .34)); return vec3(1.05, 1.2, 1.12) * (.65 + room * .3) * (1. - s * walls * .75) + s * walls * (.35 + .8 * vec3(hash(c), hash(c + 5.) * .9 + .1, hash(c + 9.))); }
  if (type == 5.) { float bar = sin(b.x * 5. - t * 1.7) * sin(b.x * 2.3 + t * .9); return room * .4 + walls * mix(vec3(1.5, .12, 1.1), vec3(.12, .5, 1.8), .5 + .5 * sin(b.x * 1.8 + t * .7)) * (.35 + .8 * smoothstep(-.1, .7, bar)) * (.5 + .5 * g.y); }
  if (type == 6. || type == 16.) { vec2 z = type == 16. ? size : vec2(.78, .66), h = type == 16. ? f : b, c = floor(h / z), q = fract(h / z) - .5; float id = hash(c + floor(own * 50.)), on = step(.3, id), screen = smoothstep(.44, .38, max(abs(q.x), abs(q.y))); float grain = hash(floor(h * 34.) + floor(t * 16.)), roll = smoothstep(.12, 0., abs(fract(q.y - t * .5 + id) - .5)); vec3 show = id > .72 ? .5 + .5 * cos(6.28 * (floor(q.x * 7. + 3.5) / 7. + vec3(0., .33, .67))) : vec3(.55, .72, 1.1) * (.35 + .9 * grain) + roll * .4; return (type == 16. ? vec3(.02) : room * .18) + screen * on * show * 1.15 * (type == 16. ? 1. : walls); }
  if (type == 7.) { vec2 q = (f - vec2(size.x * .5, 1.55)) / 1.15; q.y -= .25; float x = q.x * q.x + q.y * q.y - .42, heart = x * x * x - q.x * q.x * q.y * q.y * q.y; vec3 c = mix(vec3(.5, .02, .20), vec3(1.5, .22, .62), g.y) * (.7 + .3 * sin(t * .8 + g.x * 3.)); return c + vec3(1.9, .75, 1.2) * smoothstep(.02, .0, abs(heart)) ; }
  if (type == 8.) { vec2 q = b * vec2(.9, 1.1); float ripple = pow(1. - abs(noise(q * 3.2 + t * .35) - noise(q * 3.2 + 9. - t * .3)), 7.); vec3 c = vec3(.03, .30, .75) * (.65 + .5 * g.y) + vec3(.2, .7, 1.) * ripple * .5; for (int i = 0; i < 4; i++) { float o = float(i) + own * 9.; vec2 at = vec2(size.x * (.5 + .4 * sin(t * (.21 + .06 * o) + o * 2.)), .7 + .5 * float(i) + .1 * sin(t + o)); vec2 d = (b - at) * vec2(2.2, 5.5); c = mix(c, vec3(1.3, .42, .1), smoothstep(1., .6, length(d))); } return c * (1. - .75 * smoothstep(.46, .49, abs(fract(f.x / 1.5) - .5))); }
  if (type == 9.) { vec2 z = vec2(.86, 1.02), c = floor(b / z), q = (fract(b / z) - .5) * z; float r = length(q), a = atan(q.y, q.x) + t * (3. + 2. * hash(c)) * step(.35, hash(c + 2.)); vec3 m = vec3(.78, .84, .88) * (.8 + .2 * room); m = mix(m, vec3(.08, .10, .14) + .35 * step(.2, sin(a * 3.)) * vec3(hash(c), .4, hash(c + 4.)) , smoothstep(.32, .30, r)); m *= 1. - .5 * smoothstep(.03, .0, abs(r - .33)); return mix(room, m, walls * step(b.y, 2.05)); }
  if (type == 10.) { float s = abs(f.y - 1.7 - .45 * sin(f.x * 2.6) - .16 * sin(f.x * 6.1 + 1.)); return room * vec3(.75, .10, .07) + vec3(2.4, .22, .12) * smoothstep(.09, .03, s) * step(.5, f.x) * step(f.x, size.x - .5) + vec3(.3, .01, .01) * exp(-s * 2.5); }
  if (type == 12.) { float bulbs = smoothstep(.10, .05, length(vec2(fract(b.x / .4) - .5, (b.y - 2.35) / .4))); float mirror = step(.12, abs(fract(b.x / 1.5) - .5)) * step(1., b.y) * step(b.y, 2.1); return room * (.7 + .5 * mirror) + bulbs * walls * vec3(2., 1.6, 1.1); }
  if (type == 13.) { float h = hash(floor(b.x / .07) + floor(b.y / .4) * 31.), s = step(.1, fract(b.y / .4)) * step(fract(b.y / .4), .62 + .3 * h); return room * .3 + walls * s * lamp * (.12 + .55 * vec3(hash(h * 9.), hash(h * 5.) * .7, hash(h * 3.) * .5)); }
  shut = 1.;
  if (type == 14.) { float plank = floor(f.y / .42 + .3 * sin(f.x * .4 + floor(f.y / .42) * 2.)), gap = smoothstep(.0, .06, abs(fract(f.y / .42 + .3 * sin(f.x * .4 + plank * 2.)) - .5) * -1. + .5); vec3 c = vec3(.17, .115, .07) * (.6 + .7 * hash(plank + own * 9.)) * (.8 + .4 * noise(f * vec2(1.5, 24.))) * mix(.15, 1., gap); vec2 n = floor(f / vec2(.8, 1.1)); vec2 q = fract(f / vec2(.8, 1.1)); if (hash(n + own * 33.) > .55 && min(q.x, q.y) > .12) c = vec3(.38, .35, .28) * (.6 + .4 * hash(floor(f * vec2(9., 14.)))); return c; }
  return vec3(.17, .18, .19) * (.6 + .4 * smoothstep(.1, .5, abs(fract(f.y / .16) - .5)));
}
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
    float run = noise(vec2(at.x * 3.1, at.y * .16)) * .6 + noise(vec2(at.x * 9.3, at.y * .35)) * .4; paint *= mix(vec3(1.), vec3(.42, .36, .27), uGrit * smoothstep(.42, .75, run) * .85); paint *= 1. - uGrit * .42 * smoothstep(6., 0., at.y);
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
      float home = style < .5 || style > 2.5 ? 1. : 0., share = mix(uOffice * (.45 + .9 * row), uHomes, home), on = step(who, share); if (!shop && hash(cell * 3.1 + id) < .11 * uGrit) { on = 0.; glass *= .25; paint = vec3(.12, .085, .055) * (.7 + .5 * hash(floor(at.y * 3.))); }
      vec3 lamp = home > .5 ? mix(vec3(1.5, .82, .36), vec3(1.35, 1.12, .82), hash(who * 91.)) : mix(vec3(1.05, 1.18, 1.2), vec3(1.4, 1.12, .74), step(.72, hash(who * 57.)));
      float bright = .55 + .75 * hash(who * 13.), deep = 3.6;
      if (shop) { float shut = step(.86 - .5 * (1. - uOpen), who); on = 1. - shut; bright = 2.1; deep = 6.; lamp = who < .22 ? vec3(1.1, 1.3, 1.35) : who < .5 ? vec3(1.6, .86, .34) : who < .68 ? vec3(1.5, .55, .62) : vec3(1.5, 1.15, .7); if (shut > .5) { glass = 0.; paint = vec3(.20, .21, .23) * (.7 + .3 * step(.5, fract(at.y * 5.))); } }
      vec3 room = inside((f - hole.xy) / (hole.zw - hole.xy), size * (hole.zw - hole.xy), deep, inward, who * 50. + cell.x, lamp) * bright;
      if (shop) { // Things on shelves, and people looking at them.
        float goods = hash(floor(vec2(at.x + inward.x / inward.z * 2., at.y + inward.y / inward.z * 2.) * vec2(3.4, 2.4)) + id); room *= .6 + .8 * goods; room += lamp * .5 * vec3(hash(goods * 7.), hash(goods * 17.), hash(goods * 31.)) * goods; }
      else {
        float tv = home * step(hash(who * 31.), .13); room = mix(room, vec3(.25, .45, 1.) * (.5 + .5 * noise(vec2(uTime * 3.1 + who * 90., who * 7.))) * (.5 + room), tv);
        // Someone standing there, moving a little.
        float person = step(hash(who * 71.), .20) * step(.5, on), px = .3 + .4 * hash(who * 23.) + .06 * sin(uTime * .21 + who * 40.); vec2 b = (g - vec2(px, .0)) * vec2(size.x, size.y * .72);
        float body = max(smoothstep(.30, .24, abs(b.x)) * smoothstep(1.35, 1.25, b.y), smoothstep(.17, .13, length(b - vec2(0., 1.5)))); room *= 1. - .82 * body * person;
        // Curtains and blinds.
        float drop = hash(who * 47.), cloth = home > .5 ? step(abs(g.x - .5) * 2., 1.) * step(1. - drop * .62, abs(g.x - .5) * 2.) : step(1. - drop * drop * .9, g.y);
        vec3 veil = lamp * bright * (.24 + .10 * sin(g.x * (home > .5 ? 60. : 4.) + g.y * (home > .5 ? 0. : 80.))) * mix(vec3(1.), vec3(.9, .72, .5), hash(who * 5.)); room = mix(room, veil, cloth * .92);
      }
      // What the glass itself shows: the sky, and the lights across the road.
      float edge = pow(1. - max(0., dot(way, n)), 3.); vec2 across = p.xz + n.xz * 9.;
      vec3 seen = uSkyColour * (.35 + .5 * edge) + (highLight(across, 3.) * .30 + lowLight(across, 3.) * .20 * exp(-p.y / 14.)) * (.35 + edge);
      seen *= .8 + .4 * hash(cell + 9.);
      glow += glass * (room * on * mix(.34, 1., uNight) + seen); bare = 1. - glass; polish = .0;
    }
    if (uSnow > 0.) paint = mix(paint, vec3(.7, .76, .84), uSnow * .5 * smoothstep(.12, .0, f.y) * step(base, at.y));
  } else if (kind == 11.) {
    float type = floor(seed), own = fract(seed); vec3 along = normalize(cross(vec3(0., 1., 0.), n)), look = -way, inward = vec3(dot(look, along), look.y, max(.08, -dot(look, n))); float shut;
    vec3 seen = trade(type, own, vUV, vec2(extra, type == 16. ? .46 : 3.45), inward, mix(paint, vec3(1., .9, .8), .15), shut);
    if (shut > .5) { vec4 tag = graffiti(vUV, own); paint = mix(seen, tag.rgb, tag.a * smoothstep(.1, .8, uGrit)); }
    else { float dirt = noise(vUV * vec2(2., 1.3) + own * 9.) * .6 + noise(vUV * 7.) * .4; glow = seen * mix(.4, 1.15, uNight) * (1. - uGrit * .45 * smoothstep(.45, .8, dirt)); glow *= type == 16. ? 1. : smoothstep(0., .12, vUV.x) * smoothstep(0., .12, extra - vUV.x) * .8 + .2; bare = .1; paint = vec3(.05); }
  } else if (kind == 12.) {
    vec2 cells = vec2(vUV.x * 250., (1. - vUV.y) * 15.), c = floor(cells), q = fract(cells) - .5; vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${ce.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${ce.h}.);
    float on = smoothstep(.35, .6, textureLod(uSigns, at, 1.5).r), dot4 = mix(1.05, smoothstep(.5, .3, length(q)) * 1.7, smoothstep(.9, .3, fwidth(cells.x))); glow = paint * (on * vColour.a * .6 + .03) * dot4 * uNeon * mix(.6, 1., uNight) * (.9 + .1 * hash(c + floor(uTime * 12.))); paint = vec3(.01);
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
      if (level > 0. && abs(u.y - .5) < level * .5) { vec3 film = texture(uReel, (vec2(mod(clip, 2.), floor(clip / 2.)) + clamp(v, .01, .99)) / 2.).rgb; c = film * film * .95 + vec3(.9, 1., 1.2) * smoothstep(.02, .0, abs(abs(u.y - .5) - level * .5)) * step(level, .99); } }
    vec2 dots = fract(u * vec2(150., 66.)) - .5; float led = mix(1., smoothstep(.62, .25, length(dots)) * 1.35, smoothstep(.9, .3, fwidth(u.x) * 150.));
    c *= led * (1. + .10 * sin(u.y * 9. - uTime * 1.4)); glow = (c * 1.25 + .012) * vColour.a * uNeon * mix(.55, 1., uNight); glow += vec3(1.4, 1.2, 1.) * smoothstep(.02, 0., abs(u.x - k * 1.02)) * step(.001, k) * step(k, .999); paint = vec3(.02);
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
    vec3 food = mix(paint, vec3(hash(tray * 9.), hash(tray * 5.) * .7, hash(tray * 3.) * .3), .55); paint = food * (.45 + .8 * smoothstep(.5, .1, d)) * (.75 + .5 * hash(c + 8.)); glow = seed > 30. ? food * vColour.a * uNight : paint * vColour.a * uOpen; polish = .2;
  } else if (kind == 10.) polish = extra > 1.5 && extra < 2.5 ? 1. : .6;
  else if (kind == 0.) { paint *= .72 + .5 * grime; if (extra == 5.) { vec2 c = p.xz; float a = uTime * (5. + seed * 6.); paint *= .6 + .8 * step(.5, fract((vUV.x + a * .159) * 3.)); } }

  float lay = smoothstep(.45, .85, n.y);
  if (uSnow > 0. && vOwn.x != 1. && kind != 6. && kind != 4. && kind != 5.) { float s = lay * smoothstep(.15, .55, uSnow + .35 * grime - .15) * (vOwn.x == 2. ? .55 : 1.); if (kind == 9.) s = 0.; paint = mix(paint, vec3(.42, .46, .53), s); polish *= 1. - s; through *= 1. - s; }
  if (kind != 11. && kind != 12. && vOwn.x == 0.) paint = mix(paint, paint * vec3(.62, .54, .42), uGrit * smoothstep(.35, .8, grime) * .8);
  if (kind != 2. && kind != 3. && kind != 11.) { paint *= 1. - .3 * uWet * lay; }

  float close = 1. - .55 * clamp((heightAt(p.xz + n.xz * 3., 3.6) - p.y) / 15., 0., 1.);
  if (vOwn.x == 0. && kind != 2. && kind != 3.) close *= mix(.72, 1., smoothstep(0., .8, p.y));
  vec3 around = gathered(p, n), sky = uSkyColour * (.42 + .58 * n.y) * close, light = around + sky + uSunColour * sunlight(p, n);
  light += uFlash * vec3(1.5, 1.7, 2.2) * (.35 + .65 * max(0., n.y)) * close;
  if (through > 0.) light += (lowLight(p.xz, 1.) * exp(-max(0., p.y - 2.5) / 4.) * 1.0) * through;
  vec3 colour = paint * light * bare;
  if (polish > 0.) {
    vec3 r = reflect(-way, n); float edge = pow(1. - max(0., dot(way, n)), 4.), h = max(1., 9. - p.y);
    vec2 to = p.xz + r.xz / max(.35, abs(r.y)) * h * .7;
    vec3 seen = uSkyColour * (.7 + .5 * noise(to * .11)) + highLight(to, 2.2) * .5 + lowLight(p.xz + r.xz * 2.5, 1.6) * .35 * exp(-max(0., p.y) / 9.);
    seen += uSunColour * pow(max(0., dot(r, uSun)), 90.) * 5. + uFlash * 1.2;
    colour += seen * polish * (.10 + .6 * edge) ;
  }
  if (vOwn.x == 1. && uMirror > 0.) { // A rim from whatever is behind, so that people stand out from the road.
    colour += around * pow(1. - abs(dot(way, n)), 3.) * .16; }
  colour += glow;
  finalColor = vec4(min(throughAir(colour, p), vec3(24.)), 1.);
}`,ds=`${we}${eo}${Ut}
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
  float avenue = step(a.x, ${Ue}.), side = step(a.y, ${Qe}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${Ue}. - a.x : ${Qe}. - a.y) : min(a.x - ${Ue}., a.y - ${Qe}.);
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
      vec2 w = vec2(mod(a.x, 4.5) - 2.2, up - 20.); float arrow = max(band(w.y, -1., 2.2, s) * smoothstep(.09 + s, .09 - s, abs(w.x)), step(-2.2, w.y) * step(w.y, -.9) * smoothstep(s, -s, abs(w.x) - .42 * (w.y + 2.2) / 1.3)); mark = max(mark, arrow * mine);
    }
    if (side > .5 && along > 14.4) { mark = max(mark, band(a.y, .0, .08, s) * band(fract(q.x / 5.), .02, .5, s / 5.)); float mine = q.x < 0. ? step(q.y, -.1) : step(.1, q.y); mark = max(mark, mine * band(along, 14.6, 15., s) * step(a.y, 6.7)); mark = max(mark, band(a.y, 6.64, 6.76, s)); }
    if (avenue > .5) mark = max(mark, band(up, 7.5, 11.7, s) * band(fract(q.x / .98), .25, .75, s / .98) * step(a.x, 8.7));
    if (side > .5) mark = max(mark, band(along, 9.6, 13.8, s) * band(fract(q.y / .98), .25, .75, s / .98) * step(a.y, 6.7));
    if (avenue * side > .5) { // The two long diagonals.
      vec2 d1 = normalize(vec2(9., 7.)), d2 = normalize(vec2(9., -7.)); float c1 = abs(dot(q, vec2(-d1.y, d1.x))), c2 = abs(dot(q, vec2(-d2.y, d2.x)));
      float m1 = step(c1, 1.95) * band(fract(dot(q, d1) / .98), .25, .75, s / .98), m2 = step(c2, 1.95) * band(fract(dot(q, d2) / .98), .25, .75, s / .98); mark = max(mark, c1 < c2 ? m1 : m2); }
    float worn = smoothstep(.12, .5, grit * .6 + mid * .5); paint = mix(paint, vec3(.52, .53, .52), mark * worn * .88); paint = mix(paint, vec3(.55, .36, .07), yellow * worn * .85);
    // Manhole covers.
    vec2 cover = mod(q + vec2(3.2, 7.), vec2(12.8, 21.)) - vec2(6.4, 10.); float m = length(cover); paint = mix(paint, vec3(.035) * (.6 + .8 * step(.5, fract(cover.x * 5.)) * step(.5, fract(cover.y * 5.))), smoothstep(.42, .38, m));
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
  { vec2 c = floor(q * 1.15), f = fract(q * 1.15) - .5; float h = hash(c + 17.); vec2 o = f - .5 * (vec2(hash(c + 3.), hash(c + 5.)) - .5); float a = h * 40.; o = mat2(cos(a), sin(a), -sin(a), cos(a)) * o; float scrap = step(max(abs(o.x) * 1.5, abs(o.y)), .07 + .09 * hash(c + 9.)) * step(1. - (road > .5 ? .13 : .34) * uGrit * (.4 + 1.2 * smoothstep(.35, .7, noise(q * .16 + 4.))), h); paint = mix(paint, mix(vec3(.42, .40, .34), .5 * vec3(hash(c + 1.), hash(c + 2.) * .7, hash(c + 4.) * .6), step(.6, hash(c + 6.))), scrap * .85); }
  float hollow = noise(q * .34 + 3.) * .55 + noise(q * .95) * .3 + noise(q * 3.1) * .15 + gutter * .16 + (road > .5 ? 0. : -.05);
  float pool = smoothstep(.54 - .08 * uWet, .72 - .06 * uWet, hollow) * smoothstep(.12, .6, uWet) * uPuddles, film = uWet * mix(.55, .8, road);
  // Even on a dry night the road has been washed by a cleaner or a drink, and polished by tyres.
  float sheen = max(film, (.16 + .12 * uGrit) * uNight); sheen = mix(sheen, 1., oil * uGrit * .55);
  pool = max(pool, smoothstep(.62, .70, hollow) * uGrit * .8 * uPuddles);
  paint *= 1. - .48 * uWet;
  float snow = uSnow * smoothstep(.62, 1.05, uSnow * .8 + (road > .5 ? .5 + mid * .16 + grit * .12 : mid * .6 + broad * .5 + grit * .2) - (avenue * side > .5 ? .72 : road > .5 ? .74 - .42 * smoothstep(.95, 1.5, abs(abs((avenue > .5 ? (a.x < 4.5 ? a.x : a.x - 3.9) : a.y - .8) - 2.5) - .1)) : .30));
  paint = mix(paint, vec3(.38, .42, .48) * (.8 + .3 * grit), snow); pool *= 1. - snow; sheen *= 1. - snow;
  float close = (1. - .55 * clamp(heightAt(q, 3.4) / 18., 0., 1.)) * (1. - .45 * clamp(heightAt(q, 1.6) / 4., 0., 1.));
  vec3 n = vec3(0., 1., 0.), light = lowLight(q, 0.) + lowLight(q, 4.) * .3 + highLight(q, 4.) * .28 + uSkyColour * close + uSunColour * sunlight(p, n) + uFlash * vec3(1.5, 1.7, 2.2) * close;
  vec3 colour = paint * light;
  // The street upside down, sharp in the puddles and drawn out over the wet tarmac.
  vec2 at = gl_FragCoord.xy / uSize, push = uRain > .02 && uMirror > 0. ? rings(q) * smoothstep(.12, .02, fwidth(q.x)) : vec2(0.);
  vec2 wave = (vec2(noise(q * 2.3 + uTime * .5), noise(q * 2.3 + 50. - uTime * .4)) - .5) * .0011 * (1. + uWind) + push * .004, bumps = (vec2(hash(floor(q * 26.)), hash(floor(q * 26.) + 9.)) - .5) * .006;
  vec3 mirror = textureLod(uReflect, at + wave, .3).rgb, drawn = vec3(0.);
  for (int i = -3; i <= 3; i++) { float k = float(i); drawn += min(textureLod(uReflect, at + vec2(0., k * .011) + bumps, 2.2).rgb, vec3(6.)) * (4. - abs(k)); } drawn /= 16.;
  float edgeOn = pow(1. - way.y, 3.), shine = .13 + 1.1 * edgeOn;
  colour = mix(colour, colour * .45, pool) + mirror * pool * (shine * 2.3) + drawn * sheen * (1. - pool) * shine * (.75 + .5 * grit) * 2.7;
  // Petrol on water splits what it mirrors into colours.
  float thick = noise(q * 1.4 + 3.) * 2. + noise(q * 4.3 - uTime * .05); vec3 rainbow = .5 + .5 * cos(6.28 * (thick + vec3(0., .33, .67))); colour += rainbow * drawn * oil * uGrit * .32 * (1. - snow);
  finalColor = vec4(min(throughAir(colour, p), vec3(24.)), 1.);
}`,ps=`${we}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,vs=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,ms=`${we}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
out vec3 vPlace;
flat out vec4 vHabit;
void main() {
  // iPlace: x, y, z, size. iHabit: seed, how far it rises, warmth, only when the market is open.
  float seed = iHabit.x, life = 5. + 3. * hash(seed), age = fract(uTime / life + hash(seed + 3.)), size = iPlace.w * (.35 + 1.55 * age) * (iHabit.w > 1.5 ? step(.3, uGrit) * min(1.4, .6 + uGrit * .7) : step(.5, max(uOpen, 1. - iHabit.w)));
  float drift = age * age * (1.6 + 3.4 * uWind);
  vec3 p = iPlace.xyz + vec3(drift * .9 + .35 * sin(uTime * .7 + seed * 5.) * age, iHabit.y * (1. - pow(1. - age, 1.7)), drift * .45 + .35 * cos(uTime * .6 + seed * 3.) * age);
  float a = seed * 9. + age * (hash(seed + 8.) - .5) * 2.4, c = cos(a), s = sin(a); vec2 q = mat2(c, s, -s, c) * aPosition * size;
  vec3 back = normalize(uEye - p), side = normalize(cross(vec3(0., 1., 0.), back)), up = cross(back, side);
  p += side * q.x + up * q.y + back * .4; vPlace = p; vUV = aPosition; vHabit = vec4(seed, age, iHabit.z, 1.);
  gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,xs=`${we}${eo}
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
}`,ws=`${we}${eo}
in vec2 aPosition;
in vec4 iPlace;
uniform vec3 uAhead;
out vec2 vUV;
out vec4 vTint;
void main() {
  float snow = step(uRain, uSnow * .0 + 0.001), box = iPlace.w < .5 ? 26. : 64.; vec3 wind = vec3(.9, 0., .45) * uWind;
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
}`,gs=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = max(0., 1. - dot(vUV, vUV)) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,ys=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,bs=`#version 300 es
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
vec3 wide(float lod) { vec2 d = uPixel * exp2(lod) * .75; return (textureLod(uScene, vUV + d, lod).rgb + textureLod(uScene, vUV - d, lod).rgb + textureLod(uScene, vUV + vec2(d.x, -d.y), lod).rgb + textureLod(uScene, vUV + vec2(-d.x, d.y), lod).rgb) * .25; }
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
}`,ks=`${we}${eo}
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
}`,zs=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,Ms=`${we}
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
    vec2 q = clamp(aUV, .02, .98); float l = kind < 1.5 ? textureLod(uFaces, vec2(.5 + .5 * (.262 + .5 * q.x), (3. - q.y) / 3.), 4.).r : kind < 2.5 ? textureLod(uHands, vec2(q.x * .5, 1. - q.y * .5), 4.5).r : .5;
    float dome = sin(3.1416 * clamp(aUV.x, 0., 1.)) * sin(3.1416 * clamp(aUV.y * .8 + .1, 0., 1.)); p += n * aLook.z * (.55 * dome + .8 * l) ; p += vec3(0., .22, 0.) * sin(t * .7 + seed * 20.) * aUV.y; p.xz += n.zx * vec2(1., -1.) * .3 * sin(t * .43 + seed * 9.) * aUV.y * aUV.y;
    if (kind > 2.5) { float laugh = max(0., sin(t * .55)); p.y += laugh * .22 * abs(sin(t * 6.5)) * aUV.y; p.xz += n.zx * vec2(1., -1.) * .3 * sin(t * 1.1) * aUV.y; }
  } else if (kind < 4.5) p += vec3(0., .3 * sin(t * .5 + seed * 40.), 0.);
  else if (kind < 5.5 || kind > 8.5) {
    float back = 1. - (p.x + 7.4) / 12., wave = sin(p.x * .62 + t * 2.3 + seed * 6.28); p.z += wave * (.08 + 1.5 * back * back); n.x -= n.z * cos(p.x * .62 + t * 2.3 + seed * 6.28) * .62 * (.08 + 1.5 * back * back); if (kind > 8.5) p.y += .25 * sin(t * 2.9 + p.z * 1.7) * smoothstep(.0, 1., aUV.x);
    float a = -(t * .13 + seed * 6.2832), c = cos(a), s = sin(a), R = 15. + 2.5 * sin(t * .11 + seed * 9.); vec3 dir = vec3(s, 0., -c), out3 = vec3(c, 0., s), tip = normalize(vec3(dir.x, .12 * cos(t * .31 + seed * 5.), dir.z)), side = normalize(cross(tip, vec3(0., 1., 0.))), up = cross(side, tip); float roll = .32; vec3 s2 = side * cos(roll) + up * sin(roll), u2 = up * cos(roll) - side * sin(roll);
    vec3 centre = vec3(2., 17. + 2.2 * sin(t * .31 + seed * 5.), -1.) + out3 * R; p = centre + tip * p.x + u2 * p.y + s2 * p.z; n = normalize(tip * n.x + u2 * n.y + s2 * n.z);
  } else if (kind < 6.5) {
    // Butterflies climb away from the robot's finger and scatter over the street.
    float life = fract(t * .026 + seed), a = seed * 40. + t * (.35 + .3 * fract(seed * 7.)) , r = 1.5 + 24. * life * life; vec3 centre = vec3(-36. + r * cos(a) * 1.2 + life * 22., 19. + 6. * sin(life * 5. + seed * 9.) - 5. * life + .5 * sin(t * 3.1 + seed * 50.), 1. + r * sin(a) * .55); float heading = a + 1.7, flap = sin(t * 13. + seed * 60.) * .95 + .25, size = .7 * smoothstep(0., .08, life) * smoothstep(1., .85, life);
    vec3 f = vec3(cos(heading), 0., sin(heading)), s = vec3(-f.z, 0., f.x) * aLook.w; vec3 w = s * cos(flap) + vec3(0., 1., 0.) * sin(flap); p = centre + (w * aUV.x + f * (aUV.y - .5) * 1.25) * size; n = normalize(cross(f, w));
  } else if (kind > 7.5) { vec3 d = uSpotTo - uSpotFrom, side = normalize(cross(d, vec3(1., .2, 0.))), up = normalize(cross(side, d)); p = uSpotFrom + d * p.y + (side * p.x + up * p.z) * mix(.15, 3.4, p.y); if (uSpot < .01) p = vec3(0., -90., 0.); }
  vPlace = p; vNormal = n; vUV = aUV; vColour = aColour; vLook = aLook; p.y *= uMirror; gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,qs=`${we}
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
  float kind = floor(vLook.x + .5), seed = vLook.y, t = uTime, slice = vLook.w; vec2 u = vUV; vec3 tint = vColour.rgb, n = normalize(vNormal), way = normalize(uEye * vec3(1., uMirror, 1.) - vPlace), c = vec3(0.); float solid = 0.;
  // Old projectors slip now and then. The worn-out ones hardly stop.
  float worn = step(.88, seed), beat = floor(t * 9.), slip = step(mix(.978, .60 - .12 * uGrit, worn), hash(beat + seed * 77.)), row = floor(vPlace.y * 1.7 + beat * 3.);
  float push = slip * (hash(row + beat) - .5) * step(.45, hash(row * 1.7 + beat)); float power = (.90 + .10 * noise(vec2(t * 8., seed * 60.))) * (1. - slip * .3);
  if (worn > .5) power *= .25 + .9 * step(.32 + .12 * uGrit, noise(vec2(t * 1.3, seed * 31.))) * (.55 + .45 * step(.3, hash(beat * 1.3 + seed)));
  if (kind == 1.) {
    u.x += push * .10; float l = face(u, -.4), r = face(u + vec2(.006, 0.), -.3), b = face(u - vec2(.006, 0.), -.3), soft = face(u, 4.);
    // Pink skin, violet shade and a cold rim, from a black and white picture.
    float edge = clamp((l - soft) * 2.2, 0., 1.); l = clamp(l + (l - face(u, 2.6)) * 1.3, 0., 1.); vec3 body = mix(vec3(.16, .05, .80), vec3(1.25, .13, .50), smoothstep(.10, .55, l)); body = mix(body, vec3(1.35, .88, 1.05), smoothstep(.55, .95, l)); l *= l * 1.35 + .02;
    c = body * (l * .62 + .012) + vec3(.10, .62, 1.) * edge * edge * .55 + vec3(r - l, 0., b - l) * vec3(.4, 0., .5); float fade = smoothstep(0., .10, u.x) * smoothstep(1., .62, u.x) * smoothstep(0., .22, u.y) * smoothstep(1., .93, u.y); fade = max(fade, smoothstep(.0, .04, u.x) * smoothstep(.12, .3, l) * smoothstep(0., .1, u.y) * smoothstep(1., .95, u.y) * smoothstep(1., .9, u.x)); c += vec3(.030, .006, .085) + vec3(.05, .01, .12) * soft; c *= fade; solid = clamp(.62 + l * .9 + soft * .5, 0., .97) * fade;
  } else if (kind == 2.) {
    u.x += push * .08; vec2 q = clamp(u, .004, .996); vec3 a = texture(uHands, vec2(q.x * .5, 1. - q.y * .5), -.4).rgb; float r = texture(uHands, vec2(min(.996, q.x + .006) * .5, 1. - q.y * .5)).r; float key = smoothstep(.13, .34, a.r), wide = smoothstep(.10, .4, textureLod(uHands, vec2(q.x * .5, 1. - q.y * .5), 4.).r);
    float warm = clamp((a.r - a.b) * 2.4, 0., 1.), l = grey(a); vec3 metal = mix(vec3(.02, .30, .42), vec3(.55, 1.35, 1.30), smoothstep(.1, .75, l)); c = mix(metal * (.02 + l * l * .75), vec3(1.25, .66, .10) * (a.r * a.r * .9 + .03), warm) * key; c.r += (r - a.r) * .3 * key; c += vec3(.01, .10, .10) * wide * .5; float fade = smoothstep(0., .22, u.y + u.x * .12) * smoothstep(1., .97, u.y) * smoothstep(0., .1, u.x) * smoothstep(1., .96, u.x); c *= fade; solid = clamp(key * .86 + wide * .12, 0., .9) * fade;
  } else if (kind == 3.) {
    u.x += push * .06; vec4 a = texture(uChef, vec2(clamp(u.x, .002, .998), .995 - u.y * .735 - .26 * 1.), -.3); vec4 wide = textureLod(uChef, vec2(clamp(u.x, .002, .998), .995 - u.y * .735 - .26), 4.); float fade = smoothstep(0., .16, u.y); vec3 k = a.rgb; k *= k;
    c = (k * 1.05 + a.a * vec3(.05, .022, .005)) * vec3(1.15, 1., .85) + max(0., wide.a - a.a) * vec3(1.1, .5, .12) * .45; c *= fade; solid = a.a * .86 * fade;
  } else if (kind == 4.) {
    u.x += push * .05; float a = texture(uWords, u, -.3).a, halo = textureLod(uWords, u, 3.5).a; float deep = 1. - slice * .19; c = mix(tint, vec3(1.), .55 * a * step(slice, .5)) * (a * a * .95 * deep * deep + halo * .05) * mix(1., .62, step(.5, slice)); solid = a * .3 * deep;
    if (worn > .5) { float snow = hash(floor(vUV * vec2(70., 210.)) + beat); c += tint * snow * .5 * step(slice, .5) * step(.35, noise(vec2(vUV.y * 6. + t * 2., beat * .1))); }
  } else if (kind == 5.) {
    float facing = dot(n, way); if (facing < 0.) discard; float rim = pow(1. - facing, 2.2); vec2 s = vec2(vUV.x * 20., vUV.y * 14.); s.y += .5 * mod(floor(s.x), 2.); float scale = length(fract(s) - vec2(.35, .5)); float patch3 = smoothstep(.40, .46, noise(vRest.xz * .55 + seed * 30. + 3.) + .10 * vRest.y); 
    vec3 skin = mix(vec3(.75, .72, .85), seed < .25 ? vec3(1.5, .26, .05) : vec3(1.35, .78, .10), patch3 * step(.06, vUV.x)); c = skin * (.10 + .52 * facing * facing) * (.72 + .4 * smoothstep(.62, .35, scale)) + vec3(.25, .65, 1.2) * rim * .5; float eye = length(vec2(vRest.x - 3.7, vRest.y - .28)); c = mix(c, vec3(.0), smoothstep(.20, .14, eye)); c += vec3(1.6) * smoothstep(.07, .03, length(vec2(vRest.x - 3.75, vRest.y - .34))); solid = .86 + .1 * rim;
  } else if (kind == 9.) { float ray = .55 + .45 * sin(vUV.y * 60.), out2 = vUV.x; c = mix(seed < .25 ? vec3(1.4, .42, .16) : vec3(1.3, .85, .25), vec3(.4, .85, 1.5), out2) * ray * (1. - out2 * out2) * .6 + vec3(.3, .7, 1.2) * smoothstep(.82, .95, out2) * .2 * (1. - smoothstep(.96, 1., out2)); solid = .5 * (1. - out2);
  } else if (kind == 6.) {
    vec2 q = vUV - vec2(0., .5); float r = length(q), a = atan(q.y, q.x), top = .98 * pow(max(0., cos(1.75 * (a - .62))), .55), low = .68 * pow(max(0., cos(2.1 * (a + .82))), .6), far = max(top, low), shape = smoothstep(far, far - .05, r); if (shape < .02) discard;
    float rim = smoothstep(far - .22, far - .06, r), vein = smoothstep(.10, .0, abs(fract(a * 2.6) - .5)); c = (tint * mix(.9, .10, rim) * (1. - .55 * vein) + vec3(.12, .4, .5) * smoothstep(far - .07, far - .02, r) + vec3(1.) * smoothstep(.10, .02, q.x) * .3) * shape; solid = .5 * shape;
  } else if (kind == 7.) { float edge = abs(dot(n, normalize(vec3(way.x, 0., way.z) + 1e-4))); c = tint * pow(edge, 1.6) * pow(1. - vUV.y, 1.5) * smoothstep(0., .25, vUV.y) * (.20 + .08 * noise(vec2(vUV.x * 60., t * .7)) + .06 * noise(vPlace.xz * .7 + vec2(0., t))) ; }
  else { float edge = abs(dot(n, vec3(0., 0., 1.))); c = tint * (.055 + .03 * noise(vPlace.xz * .6 + t * .3)) * (1. - .55 * vUV.y) * uSpot; finalColor = vec4(c, 0.); return; }
  if (kind != 7.) {
    // Built up from fine horizontal lines, with a brighter one climbing through them.
    float lines = vPlace.y * 3.6 - t * .5, near = smoothstep(.75, .25, fwidth(lines)); float line = mix(1., .66 + .62 * smoothstep(.15, .5, abs(fract(lines) - .5)), near); float climb = fract(t * .085 + seed * 3.) * 40. - 4., band = exp(-pow((vPlace.y - climb) * 1.1, 2.));
    c *= line * (1. + band * .9) * (.93 + .14 * hash(floor(gl_FragCoord.xy * .5) + floor(t * 20.))); c += tint * slip * .10 * step(.6, hash(row)) * step(.02, solid);
  }
  float gain = uHolo * power; finalColor = vec4(c * gain, solid * min(1., gain) * .92);
}`,Se=192,Ps=12;function Ss(){const a=document.createElement("canvas");a.width=a.height=Se*2;const o=a.getContext("2d");o.fillStyle="#000",o.fillRect(0,0,Se*2,Se*2);const k=Ge.from(a,!0);k.source.autoGenerateMipmaps=!0,k.source.style.mipmapFilter="linear";const z=mo.map(()=>{}),M=mo.map(()=>-1),t=mo.map(()=>!1);let p=!1;const v=()=>{for(const y of z)y==null||y.pause()},q=()=>{document.hidden&&v()};return document.addEventListener("visibilitychange",q),{texture:k,ready:t,play(y){p=!0;let s=!1;mo.forEach((f,i)=>{const u=y.some(b=>b.clip===i&&b.level>0);let h=z[i];if(!u){h&&!h.paused&&h.pause();return}h||(h=z[i]=document.createElement("video"),h.muted=h.loop=h.playsInline=!0,h.preload="auto",h.src="./assets/signs/"+f+".mp4"),h.paused&&!document.hidden&&h.play().catch(()=>{});const g=Math.floor(h.currentTime*Ps);h.readyState<2||g===M[i]||(M[i]=g,o.drawImage(h,i%2*Se,Math.floor(i/2)*Se,Se,Se),t[i]=s=!0)}),s&&k.source.update()},rest(){p&&(p=!1,v())},dispose(){document.removeEventListener("visibilitychange",q);for(const y of z)y&&(y.pause(),y.removeAttribute("src"),y.load());k.destroy(!0)}}}const Cs=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],Ts=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業","",""],Ls=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],fe=(a,o=1)=>"rgb("+[16,8,0].map(k=>Math.min(255,Math.round((a>>k&255)*o))).join()+")",Xo='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function Us(){var y;const a=ce.w,o=ce.h,k=a/Ze,z=ce.tall,M=document.createElement("canvas");M.width=a,M.height=o;const t=M.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#08080c",t.fillRect(0,0,a,o);const p=(s,f,i=!1)=>{t.save(),t.lineJoin="round",t.shadowColor=fe(s),t.shadowBlur=26,t.strokeStyle=t.fillStyle=fe(s),t.lineWidth=7,f(),i&&t.fill(),t.stroke(),t.shadowBlur=0,t.strokeStyle="rgba(255,255,255,.72)",t.lineWidth=2,t.stroke(),t.restore()},v=(s,f,i,u,h,g)=>{t.save(),t.font=`900 ${u}px ${Xo}`,t.fillStyle=h,g&&(t.shadowColor=g,t.shadowBlur=30,t.fillText(s,f,i)),t.fillText(s,f,i),t.restore()};for(let s=0;s<Ze;s++){const f=Jo[s%12],i=s*k,u=[...Cs[s]],h=s%3===0,g=Math.min(z*.84/u.length,k*.98),b=Math.min(g*.9,k*.72),H=z/2-g*(u.length-1)/2;if(t.save(),t.beginPath(),t.rect(i,0,k,z),t.clip(),h){const P=t.createLinearGradient(0,0,0,z);P.addColorStop(0,fe(f,.7)),P.addColorStop(.5,fe(f,.8)),P.addColorStop(1,fe(f,.55)),t.fillStyle=P,t.fillRect(i+8,8,k-16,z-16),t.strokeStyle="rgba(255,255,255,.8)",t.lineWidth=6,t.strokeRect(i+16,16,k-32,z-32)}else t.fillStyle=fe(f,.07),t.fillRect(i,0,k,z),p(f,()=>{t.beginPath(),t.roundRect(i+16,16,k-32,z-32,26)}),s%3===2&&p(Jo[(s+5)%12],()=>{t.beginPath(),t.roundRect(i+30,30,k-60,z-60,18)});u.forEach((P,G)=>v(P,i+k/2,H+G*g+b*.04,b,h?"#fffaf0":fe(f,1.35),h?void 0:fe(f))),t.restore()}for(let s=0;s<ss;s++){const f=((y=Ko[s])==null?void 0:y.light)||6974064,i=a/3,u=ce.wide,h=s%3*i,g=z+Math.floor(s/3)*u,b=Ls[s],H=Ts[s];if(!H)continue;t.save(),t.beginPath(),t.rect(h,g,i,u),t.clip();let P=fe(f,1.35),G=fe(f);if(b==="box"){const F=t.createLinearGradient(h,g,h+i,g);F.addColorStop(0,"#8d958a"),F.addColorStop(.5,"#aab0a2"),F.addColorStop(1,"#7d877a"),t.fillStyle=F,t.fillRect(h+5,g+5,i-10,u-10),t.fillStyle=fe(f,.7),t.fillRect(h+5,g+u-40,i-10,26),P=["#7a1414","#0c6a3c","#123a7a"][s%3],G=void 0}else if(b==="paint"||b==="dead")t.fillStyle=b==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][s%3],t.fillRect(h+5,g+5,i-10,u-10),t.strokeStyle=b==="dead"?"#5a574f":"#b98a3a",t.lineWidth=6,t.strokeRect(h+16,g+16,i-32,u-32),P=b==="dead"?"#8a867a":"#ffd98a",G=void 0;else if(t.fillStyle=fe(f,.06),t.fillRect(h,g,i,u),p(f,()=>{t.beginPath(),t.roundRect(h+18,g+18,i-36,u-36,b==="tube"?60:8)}),b==="bulbs")for(let F=0;F<34;F++){t.fillStyle=F%2?"#fff3b0":fe(f,1.3);for(const _ of[32,u-32])t.beginPath(),t.arc(h+34+F*(i-68)/33,g+_,6,0,7),t.fill()}t.save(),t.translate(h+i/2,g+u*(b==="box"?.44:.52)),t.scale(Math.min(1,i*.86/(H.length*u*.5)),1),v(H,0,0,u*.56,P,G),t.restore(),t.globalCompositeOperation="multiply";for(let F=0;F<(b==="dead"?26:9);F++){const _=(F*7919+s*104729)%1e3/1e3,D=(F*3571+s*7307)%1e3/1e3,J=t.createLinearGradient(0,g,0,g+u*(.3+D*.7));J.addColorStop(0,`rgba(70,45,30,${.35+.4*D})`),J.addColorStop(1,"rgba(120,90,70,0)"),t.fillStyle=J,t.fillRect(h+_*i,g,5+D*20,u)}t.restore()}t.save(),t.font=`900 84px ${Xo}`,t.textAlign="left",t.fillStyle="#fff";{const s="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";t.translate(0,ce.ticker+50),t.scale(a/t.measureText(s).width,1),t.fillText(s,0,0)}t.restore();const q=Ge.from(M);return q.source.autoGenerateMipmaps=!0,q.source.style.mipmapFilter="linear",q.source.maxAnisotropy=8,q.source.update(),q}function Vs(){const a=document.createElement("canvas");a.width=1024,a.height=1536;const o=a.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";const k=(t,p,v,q,y,s=6,f=!1,i=Xo)=>{o.save(),o.font=`${f?800:700} ${q}px ${i}`;const u=Math.min(1,y/o.measureText(t).width);o.translate(p,v),o.scale(u,1),o.shadowColor="#fff",o.shadowBlur=22,o.strokeStyle=o.fillStyle="rgba(255,255,255,.95)",o.lineWidth=s,f?o.fillText(t,0,0):(o.globalAlpha=.16,o.fillText(t,0,0),o.globalAlpha=1,o.strokeText(t,0,0)),o.restore()},z='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';k("I T O",512,118,200,880,9,!1,z),k("夜は、あなたのもの",512,250,62,900,2,!0),k("N A R U",512,418,190,900,9,!1,z),k("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((t,p)=>{const v=p*256+128,q=[...t],y=690/q.length;o.save(),o.shadowColor="#fff",o.shadowBlur=14,o.strokeStyle="rgba(255,255,255,.8)",o.lineWidth=4,o.strokeRect(v-104,816,208,704),o.lineWidth=1.5,o.strokeRect(v-92,828,184,680),o.restore(),q.forEach((s,f)=>k(s,v,824+y*(f+.5),Math.min(y*.92,158),170,5))});const M=Ge.from(a);return M.source.autoGenerateMipmaps=!0,M.source.style.mipmapFilter="linear",M.source.maxAnisotropy=8,M.source.update(),M}const Xe=[-27,74,49],Ct=[1.5,0,-5],Fs=41,Bo=420,Tt=11,Yo=2600,xo=64,As=(a,o)=>[a[0]-o[0],a[1]-o[1],a[2]-o[2]],Lt=(a,o)=>[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],jo=(a,o)=>a[0]*o[0]+a[1]*o[1]+a[2]*o[2],Qo=a=>{const o=Math.hypot(...a);return[a[0]/o,a[1]/o,a[2]/o]};function Hs(a,o,k,z){const M=Qo(As(o,k)),t=Qo(Lt([0,1,0],M)),p=Lt(M,t),v=1/Math.tan(Fs*Math.PI/360),q=1,y=420,s=(y+q)/(q-y),f=2*y*q/(q-y),i=v/z,u=-jo(t,o),h=-jo(p,o),g=-jo(M,o);for(let b=0;b<3;b++)a[b*4]=t[b]*i,a[b*4+1]=p[b]*v,a[b*4+2]=M[b]*s,a[b*4+3]=-M[b];return a[12]=u*i,a[13]=h*v,a[14]=g*s+f,a[15]=-g,[-M[0],-M[1],-M[2]]}const Es=a=>[16,8,0].reduce((o,k)=>o|Math.round(((a>>k&255)/255)**2.2*255)<<k,0);function Rs(){const a=(z,M,t)=>{const p=document.createElement("canvas");p.width=z,p.height=M;const v=p.getContext("2d"),q=v.createImageData(z,M);for(let y=0;y<M;y++)for(let s=0;s<z;s++){const f=(y*z+s)*4;q.data[f]=q.data[f+1]=q.data[f+2]=255,q.data[f+3]=Math.round(Math.max(0,Math.min(1,t((s+.5)/z,(y+.5)/M)))*255)}return v.putImageData(q,0,0),Ge.from(p,!0)},o=a(128,128,(z,M)=>{const t=((z-.5)**2+(M-.5)**2)*4;return Math.max(0,1-t)**2/(1+5*t)}),k=a(128,64,(z,M)=>{const t=Math.abs(M-.5)*2,p=.16+.74*z;return Math.exp(-((t/p)**2)*2.6)*Math.min(1,z*14)*(1-z)**1.3*(1-t**6)});return{round:o,beam:k}}function Gs(a,o,k,z,M,t){const p=Kt(27),v=as(p),q=!!a.gl.getExtension("EXT_color_buffer_float"),y=Qt(p,Bo,v.counters),s=Jt(p),f=Us(),i=Rs();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();for(const{source:x}of[k])x.autoGenerateMipmaps=!0,x.style.mipmapFilter="linear",x.update();const u=x=>Wo.create({width:x,height:x,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:q?"rgba16float":"rgba8unorm"}),h={low:u(512),high:u(256),heights:u(512)},g=x=>{const R=new Pe,I=new Pe,$=x/Le.size;return I.scale.set($),I.position.set(78*$,122*$),R.addChild(I),{outer:R,inner:I}},b=g(512),H=g(256),P=(x,R,I=16777215)=>{const $=new bt(R);return $.anchor.set(.5),$.blendMode="add",$.tint=Es(I),x.addChild($),$},G=v.lights.map(x=>{const R=P(x.high?H.inner:b.inner,i.round,x.colour);return R.position.set(x.x,x.z),R.width=R.height=x.r*2,{s:R,light:x}}),F=rs(Xe),_=F.spills.map(x=>{const R=P(x.high?H.inner:b.inner,i.round,x.colour);return R.position.set(x.x,x.z),R.width=R.height=x.r*2,{s:R,spill:x}}),D=P(b.inner,i.round,15134463),J=[16718370,2775807].map(x=>P(b.inner,i.round,x)),e=Array.from({length:xo},()=>{const x=P(b.inner,i.beam,16773334);return x.anchor.set(0,.5),x}),r=Array.from({length:xo},()=>P(b.inner,i.round,16719888)),l=Array.from({length:6},()=>[P(H.inner,i.round,16769716),P(b.inner,i.round,16769716)]),n=g(512);function c(){a.render({container:n.outer,target:h.heights,clearColor:[0,0,0,1]}),h.heights.source.updateMipmaps()}{const{inner:x}=n;for(const{x0:R,x1:I,z0:$,z1:oe,h:se}of v.blocks){const Z=new bt(Ge.WHITE);Z.position.set(R,$),Z.width=I-R,Z.height=oe-$;const re=Math.round(se/Le.tall*255);Z.tint=re<<16|re<<8|re,x.addChild(Z)}c()}const S=new kt({uCamera:{value:new Float32Array(16),type:"mat4x4<f32>"},uEye:{value:new Float32Array(Xe),type:"vec3<f32>"},uSun:{value:new Float32Array(3),type:"vec3<f32>"},uSunColour:{value:new Float32Array(3),type:"vec3<f32>"},uSkyColour:{value:new Float32Array(3),type:"vec3<f32>"},uHaze:{value:new Float32Array(4),type:"vec4<f32>"},uSignals:{value:new Float32Array(4),type:"vec4<f32>"},uSize:{value:new Float32Array(2),type:"vec2<f32>"},uAhead:{value:new Float32Array(3),type:"vec3<f32>"},uTime:{value:0,type:"f32"},uNight:{value:1,type:"f32"},uWet:{value:0,type:"f32"},uSnow:{value:0,type:"f32"},uRain:{value:0,type:"f32"},uWind:{value:0,type:"f32"},uFlash:{value:0,type:"f32"},uOpen:{value:1,type:"f32"},uNeon:{value:1,type:"f32"},uOffice:{value:0,type:"f32"},uHomes:{value:0,type:"f32"},uMirror:{value:1,type:"f32"},uPuddles:{value:1,type:"f32"},uFilms:{value:1,type:"f32"},uFairy:{value:0,type:"f32"},uGrit:{value:.75,type:"f32"},uHolo:{value:1,type:"f32"},uSpotFrom:{value:new Float32Array([0,30,0]),type:"vec3<f32>"},uSpotTo:{value:new Float32Array(3),type:"vec3<f32>"},uSpot:{value:0,type:"f32"},uFilm:{value:new Float32Array(3),type:"vec3<f32>"},uFilmClip:{value:new Float32Array(3),type:"vec3<f32>"}}),d=S.uniforms,C={uLow:h.low.source,uHigh:h.high.source,uHeights:h.heights.source,scene:S},L=Wo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:q?"rgba16float":"rgba8unorm"}),B=Wo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:q?"rgba16float":"rgba8unorm"}),O=new zt({colorTextures:[L.source],depth:!0}),N=new zt({colorTextures:[B.source],depth:!0}),U=[],A=({data:x})=>{const R=new _o({data:x,usage:Ne.VERTEX|Ne.COPY_DST}),I=($,oe)=>({buffer:R,format:$,stride:64,offset:oe*4});return{aPosition:I("float32x3",0),aNormal:I("float32x3",3),aUV:I("float32x2",6),aColour:I("float32x4",8),aLook:I("float32x4",12)}};function w(x){const R=new Float32Array(x*4),I=new Float32Array(x*4),$=[R,I].map(se=>new _o({data:se,usage:Ne.VERTEX|Ne.COPY_DST}));let oe=0;return{place:R,habit:I,own:{iPlace:{buffer:$[0],format:"float32x4",stride:16,offset:0,instance:!0},iHabit:{buffer:$[1],format:"float32x4",stride:16,offset:0,instance:!0}},clear(){oe=0},add(se,Z,re,be,Lo,te,de,ue){oe>=x||(R.set([se,Z,re,be],oe*4),I.set([Lo,te,de,ue],oe*4),oe++)},send(se){if(se.visible=oe>0,se.geometry.instanceCount=oe,oe)for(const Z of $)Z.update()},get used(){return oe}}}const E=new vo;E.depthTest=!0,E.depthMask=!0,E.culling=!0,E.blend=!1;const W=new vo;W.depthTest=!0,W.depthMask=!0,W.culling=!0,W.blend=!1,W.clockwiseFrontFace=!0;const Y=()=>{const x=new vo;return x.depthTest=!0,x.depthMask=!0,x.culling=!1,x.blend=!1,x},j=new vo;j.depthTest=!0,j.depthMask=!1,j.culling=!1,j.blend=!0,j.blendMode="normal";const ee=(x,R,I)=>{const $=new Mt({geometry:x,shader:R,state:I});return $.boundsArea={x:0,y:0,width:1,height:1},U.push(x,R),$},ie=Ss(),ge=x=>ze.from({gl:{vertex:x,fragment:hs},resources:{...C,uSigns:f.source,uPosters:o.source,uReel:ie.texture.source}}),Ie=ge(fs),Vt=ee(new ke({attributes:A(v),indexBuffer:v.indices}),ge(St),E),et=(x,R,I)=>ee(new ke({attributes:{...A(x),...R},indexBuffer:x.indices,instanceCount:1}),I,E),Ve=w(Bo+v.guests.length+v.lurkers.length),ot=et(ls(),Ve.own,ge(us)),Me=[...ns(),cs()].map(x=>{const R=w(xo);return{list:R,mesh:et(x,R.own,Ie)}}),tt=is(),Ft=ee(new ke({attributes:A(tt),indexBuffer:tt.indices}),ze.from({gl:{vertex:St,fragment:ds},resources:{...C,uReflect:L.source}}),E),We={data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),indices:new Uint32Array([0,1,2,0,2,3])},oo=()=>({buffer:new _o({data:We.data,usage:Ne.VERTEX|Ne.COPY_DST}),format:"float32x2",stride:8,offset:0}),Fe=w(Bo+v.lurkers.length+xo),st=ee(new ke({attributes:{aPosition:oo(),...Fe.own},indexBuffer:We.indices.slice(),instanceCount:1}),ze.from({gl:{vertex:ps,fragment:vs},resources:{scene:S}}),j),bo=w(v.vents.length*Tt),ko=ee(new ke({attributes:{aPosition:oo(),...bo.own},indexBuffer:We.indices.slice(),instanceCount:1}),ze.from({gl:{vertex:ms,fragment:xs},resources:C}),j);[...v.vents].sort((x,R)=>x.z-R.z).forEach((x,R)=>{for(let I=0;I<Tt;I++)bo.add(x.x,x.y,x.z,x.size,R*17+I*1.37,x.rise,x.warm,x.rough?2:+x.market)}),bo.send(ko);const zo=w(Yo),to=ee(new ke({attributes:{aPosition:oo(),iPlace:zo.own.iPlace},indexBuffer:We.indices.slice(),instanceCount:1}),ze.from({gl:{vertex:ws,fragment:gs},resources:C}),j);for(let x=0;x<Yo;x++)zo.add(p(),p(),p(),x%5<2?0:1,0,0,0,0);zo.send(to);const Mo=w(90),so=ee(new ke({attributes:{aPosition:oo(),iPlace:Mo.own.iPlace},indexBuffer:We.indices.slice(),instanceCount:1}),ze.from({gl:{vertex:ks,fragment:zs},resources:C}),Y());for(let x=0;x<90;x++)Mo.add(p(),p(),p(),p(),0,0,0,0);Mo.send(so);const at=Vs(),it=ze.from({gl:{vertex:Ms,fragment:qs},resources:{scene:S,uFaces:o.source,uHands:k.source,uChef:Ge.EMPTY.source,uWords:at.source}}),rt=ee(new ke({attributes:A(F),indexBuffer:F.indices}),it,j),ao=new Pe;ao.addChild(rt);let lt=!1;Wt.load(_t("ads/lucky-kumo.webp")).then(({source:x})=>{lt||(x.autoGenerateMipmaps=!0,x.style.mipmapFilter="linear",x.update(),it.resources.uChef=x,t())}).catch(x=>console.warn("Lucky Kumo is away from his drum",x));const qo=[Vt,ot,...Me.map(x=>x.mesh)],Po=new Pe,io=new Pe;io.addChild(...qo),Po.addChild(Ft,so,st);const So=new Pe;So.addChild(ko,to);const Co=new kt({uPixel:{value:new Float32Array(2),type:"vec2<f32>"},uFinish:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uTime:{value:0,type:"f32"},uNight:{value:1,type:"f32"},uRough:{value:0,type:"f32"}}),To=new Pe,nt=new Mt({geometry:new $t({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),shader:ze.from({gl:{vertex:ys,fragment:bs},resources:{uScene:B.source,finish:Co}})});To.addChild(nt);const{guests:At,lurkers:ct}=v;let X=0,ro,_e=0,$e=!1,ut=-100,ft=-1,ht=0;const De=[0,0,0],Ht=Array.from({length:3},(x,R)=>({seed:R*53+5,y:21+R*4,x:[-3.5,3.5,-5,4.6][R],way:R%2?1:-1,pace:13+R*2.3})),dt=(x,R,I)=>{X+=x;const $=Pt(X);s.step(x,$,R),y.step(x,$,I)};for(const x of y.people)x.shown=Ce(x.seed,7)<.9;for(let x=0;x<530;x++)dt(.1,.8,.9);function Ae(x,R,I,$=!0){a.render({container:R,target:x,clear:$,clearColor:[...I,1]})}return{draw(x){const{t:R,still:I,hour:$,day:oe,sunset:se,rain:Z,snow:re,storm:be,flash:Lo,wants:te,state:de}=x,ue=1-oe-se*.55,Be=Dt($),Ye=I||ro===void 0?0:Math.max(0,Math.min(.1,R-ro));ro=R;const pt=jt($)*(1-.22*Z-.3*be)*.85+.15+($>7&&$<18?.4:0),Et=Math.min(1.2,Be.traffic*de.trafficLevel),Uo=Yt($);for(let m=Ye;m>0;m-=.034)dt(Math.min(.034,m),Et,pt);const lo=Pt(X),Rt=te("unifiedWind")?Bt(R,be,Z,re):.3+be*.7,{width:Vo,height:no}=a,vt=de.lowPower?1:no<1200?1.25:1,He=Math.round(Vo*vt),Ee=Math.round(no*vt);(B.width!==He||B.height!==Ee)&&(N.resize(He,Ee,1),O.resize(Math.round(He/2),Math.round(Ee/2),1));const[co,Fo]=x.way,mt=[Xe[0]+co*2.2,Xe[1]-Fo*.8,Xe[2]+co*.8];d.uAhead.set(Hs(d.uCamera,mt,[Ct[0]+co*13-Fo*5,0,Ct[2]+co*7+Fo*11],Vo/no)),d.uEye.set(mt),d.uTime=X%7200,d.uNight=ue,d.uWet=Math.max(te("puddles")?x.wet:x.wet*.5,Z*.8),d.uPuddles=+te("puddles"),d.uRain=Z,d.uSnow=re,d.uWind=Rt,d.uFlash=Lo*+te("lightning"),d.uOpen=Uo?1:0,d.uNeon=de.neonLevel*(.35+.65*Be.neon)*1.15,d.uOffice=Be.office*.8,d.uHomes=Be.homes*.72,d.uFilms=+(te("films")&&!I),d.uFairy=+x.festive;const me=d.uGrit=de.grit,Ao=x.ads&&te("holoAds")?de.neonLevel*(.22+.78*ue):0;d.uHolo=Ao,d.uSignals.set([lo.avenue,lo.side,lo.walk,lo.left]);const uo=Math.max(Z*.85,re*.7,be),xt=1-uo,Ho=(m,T,K)=>[0,1,2].map(Q=>m[Q]*(1-oe-se)+T[Q]*oe+K[Q]*se),Eo=Ho([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(m=>m*(1-.35*uo)*(1+.25*re));d.uSkyColour.set(Eo),d.uSun.set(Qo(se>oe?[-.72,.34,.52]:[-.52,.78,.36])),d.uSunColour.set(Ho([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(m=>m*xt*xt));const Nt=te("haze")?de.fogLevel:0;d.uHaze.set([...Ho([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map(m=>m*(1+.3*uo)),(.0014-6e-4*oe+.0026*Z+.002*be+.0045*re+8e-4*se)*Nt]);const Ro=x.ads&&te("films")&&!I&&!de.lowPower,je=os(X).map(m=>({...m,level:Ro?m.level:0}));Ro?ie.play(je):ie.rest(),je.forEach((m,T)=>{const K=ie.ready[m.clip]?m.level:0;De[T]=Ro?De[T]+Math.max(-Ye/.9,Math.min(Ye/.9,K-De[T])):0}),d.uFilm.set(De),d.uFilmClip.set([je[0].clip,je[1].clip,je[2].clip]),ht=De.filter(m=>m>0).length;const Ot=d.uNeon,wt=.12+.88*ue;for(const{s:m,light:T}of G){if(T.rough){m.alpha=me>.12?T.power/Oe*(1+.3*Math.sin(X*11+T.x)+.2*Math.sin(X*17.3+T.z))*(.3+.7*ue):0;continue}if(T.pole){const K=.3*me,Q=T.seed<K+.12*me;m.alpha=T.seed<K?0:Math.min(1,T.power*1.35/Oe*wt)*(1-.22*me)*(Q?.4+.5*+(Math.sin(X*29+T.seed*80)>-.2):1);continue}if(T.seed!==void 0&&!T.market&&T.seed*7.31%1<.17*me&&T.seed!==.5&&T.seed!==.3){m.alpha=0;continue}{const K=T.seed&&T.seed>.86&&!T.market?.75+.25*Math.sin(X*23+T.seed*90):1;m.alpha=Math.min(1,T.power*1.35/Oe*wt*K*(T.market?+Uo*(.94+.06*Math.sin(X*5+T.seed*60)):T.seed!==void 0?Ot:1))}}for(const{s:m,spill:T}of _)m.alpha=Math.min(1,T.power/Oe*Ao*(.92+.08*Math.sin(X*7+T.seed*60))*(T.seed>.88?.3+.5*+(Math.sin(X*3.1+T.seed*9)>.1):1));Ve.clear(),Fe.clear(),Me.forEach(m=>m.list.clear());let fo=0;const Gt=te("traffic"),pe=Math.max(ue,.5*se,.45*uo)*1,It=(m,T,K,Q,le,qe=1)=>{const he=e[fo],ye=r[fo];if(!he||!ye)return;fo++;const Go=Math.cos(K),Io=-Math.sin(K);he.visible=ye.visible=pe>.02,he.position.set(m+Go*Q/2,T+Io*Q/2),he.rotation=Math.atan2(Io,Go),he.width=17,he.height=9.5,he.alpha=.3*pe*qe,ye.position.set(m-Go*(Q/2+.7),T-Io*(Q/2+.7)),ye.width=ye.height=5,ye.alpha=(.05+.26*le)*pe*qe};if(Gt)for(const m of s.fleet){if(m.away>0)continue;const{x:T,z:K,turn:Q}=Xt(m),le=go[m.kind],qe=m.kind===0&&Ce(m.seed,9)<.42?1:m.kind===2?2:0;Me[m.kind].list.add(T,0,K,Q,m.seed%997,m.brake,qe,pe),Fe.add(T,0,K,Q,le.long/2+.35,m.kind===3?.5:1.25,.8,0),It(T,K,Q,le.long,m.brake,m.kind===3?.6:1),Ye&&m.v>6&&Math.abs(K)<4&&X-ut>15&&(ut=X,z(Math.sign(T)||1))}if(te("cars"))for(const m of Ht){const T=((m.seed*37+X*m.pace)%330-90)*-m.way-60;Me[4].list.add(m.x+Math.sin(X*.3+m.seed)*.6,m.y+Math.sin(X*.5+m.seed)*.5,T,m.way>0?Math.PI/2:-Math.PI/2,m.seed,.7,0,Math.max(.4,pe))}const ho=Math.floor(X/78),gt=X-ho*78,No=te("cars")&&me>.2&&(I||gt<26),Ke=I?9:gt;if(J.forEach(m=>m.visible=No),D.visible=No&&pe>.1,d.uSpot=0,No){const m=ho%2?-1:1,T=m*(62-Ke*5.6),K=-4+3*Math.sin(Ke*.4),Q=25+Math.sin(Ke*.7),le=K+11*Math.sin(Ke*.83),qe=T-m*12+7*Math.sin(Ke*.57+1);Me[4].list.add(K,Q,T,m>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,pe)),J.forEach((he,ye)=>{he.position.set(K+(ye?5:-5),T),he.width=he.height=26,he.alpha=.28*pe*+((X*2.3+ye*.5)%1>.5)}),D.position.set(le,qe),D.width=D.height=10,D.alpha=.62*pe,d.uSpotFrom.set([K,Q-.3,T]),d.uSpotTo.set([le,.1,qe]),d.uSpot=pe,Ye&&ft!==ho&&(ft=ho,M(m>0?1:-1))}const Re=te("trains")&&Be.trains>.03?Zt(X):void 0;l.forEach(([m,T],K)=>{const Q=Re?Re.way*(Re.along-K*18.2):999;if(m.visible=T.visible=Math.abs(Q)<110&&ue>.05,!Re)return;const le=Re.way>0?-38.8:-43.2;Me[5].list.add(Q,10.6,le,Re.way>0?0:Math.PI,K,0,5,pe),m.position.set(Q,le+3),T.position.set(Q,le+6),m.width=T.width=26,m.height=T.height=16,m.alpha=.16*ue,T.alpha=.06*ue});for(let m=fo;m<e.length;m++)e[m].visible=r[m].visible=!1;_e=0;for(const m of y.people){if(!m.shown||Ce(m.seed,7)>pt)continue;_e++;const T=Z>.15?Ce(m.seed,21)<.84:re>.4?Ce(m.seed,21)<.3:!1,K=.92+.17*Ce(m.seed,31);Ve.add(m.x,m.z,m.turn,m.phase,m.seed%997,m.v,+T,K),Fe.add(m.x,0,m.z,m.turn,T?.62:.46,T?.62:.5,.62,0)}if(Uo&&Z<.3)for(const{x:m,y:T,z:K,turn:Q,seed:le}of At)_e++,Ve.add(m,K,Q+.12*Math.sin(X*.4+le),Math.PI,le,0,0,T*2+1);ct.forEach((m,T)=>{(T+.5)/ct.length>me*.95||Z>.5&&T>24||(_e++,Ve.add(m.x,m.z,m.turn+.1*Math.sin(X*.23+m.seed),Math.PI,m.seed,0,0,.98),Fe.add(m.x,0,m.z,0,.5,.5,.6,0))}),Ve.send(ot),Fe.send(st),Me.forEach(m=>m.list.send(m.mesh)),ko.visible=te("steam");const yt=Math.max(Z,re)*Math.min(1,de.fallLevel);to.visible=yt>.03&&!I,to.geometry.instanceCount=Math.max(1,Math.round(Yo*Math.min(1,yt*(re>Z?1:.6+.4*be))));for(const[m,T]of[[b,h.low],[H,h.high]])a.render({container:m.outer,target:T,clearColor:[0,0,0,0]}),T.source.updateMipmaps();so.visible=me>.1,so.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*me))),rt.visible=Ao>.01;const{uHaze:Oo}=d,po=[Oo[0],Oo[1],Oo[2]];if(te("reflections")||d.uWet>.05){d.uMirror=-1,d.uSize.set([He/2,Ee/2]),S.update();for(const m of qo)m.state=W;Ae(O,io,Eo),Ae(O,ao,Eo,!1),L.source.updateMipmaps()}d.uMirror=1,d.uSize.set([He,Ee]),S.update();for(const m of qo)m.state=E;Ae(N,io,po),Ae(N,Po,po,!1),Ae(N,ao,po,!1),Ae(N,So,po,!1),B.source.updateMipmaps();const Je=Co.uniforms;Je.uPixel.set([1/He,1/Ee]),Je.uFinish.set([de.glowLevel*1.1,te("vignette")?.5:0,te("grain")?.03:0,1+.35*ue-.12*se]),Je.uTime=I?0:X%60,Je.uNight=ue,Je.uRough=Math.min(1,me*(.35+.65*ue)),Co.update(),nt.scale.set(Vo,no),a.render({container:To,clear:!0}),$e=!0},refresh:c,rest(){ie.rest(),ro=void 0,$e=!1},snapshot:()=>({market:$e,marketPeople:$e?_e:0,marketFilms:$e?ht:0}),dispose(){lt=!0,ie.dispose(),ao.destroy({children:!0}),So.destroy({children:!0}),at.destroy(!0),io.destroy({children:!0}),Po.destroy({children:!0}),To.destroy({children:!0}),b.outer.destroy({children:!0}),n.outer.destroy({children:!0}),H.outer.destroy({children:!0}),new Set(U).forEach(x=>x.destroy()),O.destroy(),N.destroy(),L.destroy(!0),B.destroy(!0),Object.values(h).forEach(x=>x.destroy(!0)),f.destroy(!0),i.round.destroy(!0),i.beam.destroy(!0)}}}export{Gs as createStreet};
