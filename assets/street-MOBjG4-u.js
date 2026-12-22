import{h as Ce,T as Ye,S as dt,U as pt,d as Eo,n as vt,j as co,o as ze,i as Me,b as Se,A as At,q as Ft,M as mt,t as Ht,u as Et,w as Nt,B as No,v as Ne,x as Rt,y as Ot,c as Gt}from"./index-CfdiLXSC.js";const Ue=9,De=7,re=17,ae=13,xt={avenue:13.4,side:15.4},fo=112,Ro=66;function wt(i){const o=(i%Ro+Ro)%Ro;return{avenue:o<22?2:o<25?1:0,side:o>=26&&o<40?2:o>=40&&o<43?1:0,walk:o>=45&&o<57?2:o>=57&&o<62?1:0,left:o>=45&&o<62?62-o:0}}const ho=[{name:"car",long:4.5},{name:"van",long:5},{name:"bus",long:10.6},{name:"scooter",long:1.9}],po=[{avenue:!0,way:-1,across:-2.5},{avenue:!0,way:-1,across:-6.4},{avenue:!0,way:1,across:2.5},{avenue:!0,way:1,across:6.4},{avenue:!1,way:1,across:-3.3},{avenue:!1,way:-1,across:3.3}];function Wt(i){const o=[],z=y=>{const s=i();return s<.56?0:s<.76?1:s<.84&&y?2:3};po.forEach((y,s)=>{const v=y.avenue?7:5;for(let d=0;d<v;d++)o.push({lane:s,kind:z(y.avenue),seed:Math.floor(i()*1e6),s:d*2*fo/v+i()*8,v:8,brake:0,away:0})});const k=po.map((y,s)=>o.filter(v=>v.lane===s));return{fleet:o,step(y,s,v){k.forEach((d,M)=>{const{avenue:q}=po[M],a=q?s.avenue:s.side,f=fo-(q?xt.avenue:xt.side);d.sort((n,u)=>u.s-n.s),d.forEach((n,u)=>{if(n.away>0){n.away-=y;const K=d.reduce((e,r)=>r!==n&&r.away<=0?Math.min(e,r.s-ho[r.kind].long):e,1e9);n.away<=0&&(K<9?n.away=.6:(n.s=0,n.v=Math.min(8,K/3),n.kind=z(q),n.seed=Math.floor(i()*1e6)));return}const m=ho[n.kind].long,w=(q?10.5:8)*(.85+.3*Ce(n.seed,4)),g=d.slice(0,u).reverse().find(K=>K.away<=0);let H=g?g.s-ho[g.kind].long/2-n.s-m/2:1e3,b=g?n.v-g.v:0;const G=f-n.s-m/2;a<2&&G>-.5&&G<H&&n.v*n.v/2/5.5<G+1&&(H=Math.max(.05,G),b=n.v);const F=1.7+Math.max(0,n.v*1.1+n.v*b/5),$=2.4*(1-(n.v/w)**4-(F/Math.max(.1,H))**2),B=Math.max(-8,$);n.v=Math.max(0,n.v+B*y),n.s+=n.v*y,n.brake+=((B<-.7||n.v<.3?1:0)-n.brake)*Math.min(1,y*8),n.s>fo*2&&(n.away=.5+i()*5/Math.max(.08,v))})})}}}function It({lane:i,s:o}){const{avenue:z,way:k,across:y}=po[i],s=k*(o-fo);return z?{x:y,z:s,turn:k>0?-Math.PI/2:Math.PI/2}:{x:s,z:y,turn:k>0?0:Math.PI}}const Oo=[[-1,1],[1,1],[1,-1],[-1,-1]];function _t(i,o,z){const k=(a,f)=>a+(f-a)*i(),y=a=>{const[f,n]=Oo[a];return[f*k(9.5,14.2),n*k(7.6,10.4)]},s=(a,f)=>{const[n,u]=Oo[a];return i()<.56?[n*k(9.7,13.6),u*(u>0?13+34*f:13+84*f)]:[n*(17+50*f),u*k(7.7,10)]},v=Array.from({length:o},(a,f)=>{const n=Math.floor(i()*4),[u,m]=s(n,i()),[w,g]=y(n);return{seed:f*7919+13,x:u,z:m,turn:0,v:0,phase:i()*6,pace:k(1.05,1.65),tx:w,tz:g,corner:n,task:"in",rest:0,shown:!0}}),d=new Map,M=(a,f)=>Math.floor(a+200)*1e3+Math.floor(f+200);function q(a,f,n){if(a.task==="in")i()<.3?(a.task="out",[a.tx,a.tz]=s(a.corner,1)):(a.task="wait",a.rest=i()*1.6);else if(a.task==="wait"){if(f.walk!==2||(a.rest-=.1)>0)return;a.corner=(a.corner+(i()<.42?2:i()<.5?1:3))%4,a.task="cross",[a.tx,a.tz]=y(a.corner)}else if(a.task==="cross"){const[u,m]=Oo[a.corner],w=z.filter(([g,H])=>g*u>0&&H*m>0);if(w.length&&i()<.36){const[g,H,b]=w[Math.floor(i()*w.length)];a.task="browse",a.rest=k(8,30),a.tx=g+k(-.8,.8)*Math.abs(Math.sin(b)),a.tz=H+k(-.8,.8)*Math.abs(Math.cos(b)),a.turn=b}else a.task="out",[a.tx,a.tz]=s(a.corner,1)}else a.task==="browse"?(a.task="in",[a.tx,a.tz]=y(a.corner)):(a.corner=Math.floor(i()*4),[a.x,a.z]=s(a.corner,1),[a.tx,a.tz]=y(a.corner),a.task="in",a.shown=i()<n)}return{people:v,step(a,f,n){d.clear();for(const u of v)if(u.shown){const m=M(u.x,u.z),w=d.get(m);w?w.push(u):d.set(m,[u])}for(const u of v){const m=u.tx-u.x,w=u.tz-u.z,g=Math.hypot(m,w);let H=0,b=0;if(g>.45){const e=u.pace*(u.task==="cross"?f.walk===2?1.12:1.9:1);H=m/g*e,b=w/g*e}else u.task==="browse"&&u.rest>0?u.rest-=a:q(u,f,n);if(u.shown)for(let e=-1;e<=1;e++)for(let r=-1;r<=1;r++)for(const c of d.get(M(u.x+e,u.z+r))??[]){const l=u.x-c.x,t=u.z-c.z,S=Math.hypot(l,t);if(c===u||S>.95||S<.001)continue;const P=(.95-S)*1.9/S;H+=l*P-t*P*.35,b+=t*P+l*P*.35}const G=Math.hypot(H,b),F=g>.45?1:.35,$=2.6,B=G>$?$/G:1;u.x+=H*B*F*a,u.z+=b*B*F*a,u.v+=((g>.45?Math.min(G,$):0)-u.v)*Math.min(1,a*6),u.phase+=u.v*a*4.4;const K=g>.45?Math.atan2(-b,H):(u.task==="browse",u.turn);u.turn+=Math.atan2(Math.sin(K-u.turn),Math.cos(K-u.turn))*Math.min(1,a*5)}}}}function $t(i){const z=Math.floor(i/47),k=(i-z*47)*17-140;return k>220?void 0:{way:z%2?-1:1,along:k}}const A={plain:0,ground:1,facade:2,roof:3,sign:4,poster:5,lamp:6,cloth:7,leaf:8,goods:9,gloss:10,shop:11,ticker:12},Dt=i=>[16,8,0].map(o=>((i>>o&255)/255)**2.2);function we(){const i=[],o=[];let z={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0};const k=(s,v,d,M)=>{const q=Dt(z.colour);return i.push(...s,...v,d,M,...q,z.glow,z.kind,z.seed,z.sway,z.extra),i.length/16-1},y={use(s){return z={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0,...s},y},quad(s,v,d,M,q=[0,0,1,1]){const a=[v[0]-s[0],v[1]-s[1],v[2]-s[2]],f=[M[0]-s[0],M[1]-s[1],M[2]-s[2]],n=[a[1]*f[2]-a[2]*f[1],a[2]*f[0]-a[0]*f[2],a[0]*f[1]-a[1]*f[0]],u=Math.hypot(...n)||1,m=n.map(g=>g/u),w=[k(s,m,q[0],q[1]),k(v,m,q[2],q[1]),k(d,m,q[2],q[3]),k(M,m,q[0],q[3])];return o.push(w[0],w[1],w[2],w[0],w[2],w[3]),y},box([s,v,d],[M,q,a],f=0){const n=Math.cos(f),u=Math.sin(f),m=(w,g,H)=>[s+w*M/2*n+H*a/2*u,v+g*q/2,d-w*M/2*u+H*a/2*n];return y.quad(m(-1,-1,1),m(1,-1,1),m(1,1,1),m(-1,1,1)).quad(m(1,-1,-1),m(-1,-1,-1),m(-1,1,-1),m(1,1,-1)),y.quad(m(1,-1,1),m(1,-1,-1),m(1,1,-1),m(1,1,1)).quad(m(-1,-1,-1),m(-1,-1,1),m(-1,1,1),m(-1,1,-1)),y.quad(m(-1,1,1),m(1,1,1),m(1,1,-1),m(-1,1,-1))},turned([s,v,d],M,q=10,a=1){const f=i.length/16;return M.forEach(([n,u],m)=>{const[w,g]=M[Math.max(0,m-1)],[H,b]=M[Math.min(M.length-1,m+1)],G=Math.hypot(b-g,H-w)||1,F=(b-g)/G,$=(w-H)/G;for(let B=0;B<=q;B++){const K=B/q*Math.PI*2;if(k([s+Math.cos(K)*n,v+u,d+Math.sin(K)*n*a],[Math.cos(K)*F,$,Math.sin(K)*F],B/q,m/(M.length-1)),m&&B){const e=f+m*(q+1)+B;o.push(e-q-2,e-1,e,e-q-2,e,e-q-1)}}}),y},wire(s,v,d=.05){y.quad([s[0],s[1]-d,s[2]],[v[0],v[1]-d,v[2]],[v[0],v[1]+d,v[2]],[s[0],s[1]+d,s[2]]);const M=v[0]-s[0],q=v[2]-s[2],a=Math.hypot(M,q)||1,f=-q/a*d,n=M/a*d;return y.quad([s[0]-f,s[1],s[2]-n],[v[0]-f,v[1],v[2]-n],[v[0]+f,v[1],v[2]+n],[s[0]+f,s[1],s[2]+n])},build:()=>({data:new Float32Array(i),indices:new Uint32Array(o)})};return y}const Be=12,Bt=18,ne={w:2304,h:2048,tall:768,wide:192,ticker:1920},_o=[{name:"noodles",light:16751173,power:1.5},{name:"pachinko",light:16736968,power:1.7},{name:"pawnbroker",light:13152330,power:.7},{name:"clinic",light:5822664,power:.8},{name:"chemist",light:14090214,power:1.6},{name:"karaoke",light:12602111,power:1.4},{name:"television repairs",light:8038655,power:1.1},{name:"hotel",light:16730762,power:1.4},{name:"live fish",light:2792191,power:1.3},{name:"launderette",light:14478591,power:1.2},{name:"tattoos",light:16722466,power:.9},{name:"arcade",light:8018687,power:1.5},{name:"barber",light:16767152,power:1},{name:"lending library",light:14719568,power:.6},{name:"boarded up",light:0,power:0},{name:"shuttered",light:0,power:0}],$o=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function Yt(i){const o=we(),z=[],k=[],y=[],s=[],v=[],d=(e,r)=>e+(r-e)*i(),M=e=>e[Math.floor(i()*e.length)],q=5527647,a=1776674,f=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function n(e,r,c,l,t,S=Math.floor(i()*Be)){const P=l*.25,C=i(),L=$o[S%12],Y=S/Be,R=[Y,ne.tall/ne.h,Y+1/Be,0],N=3.1;o.use({colour:a}).box([e,r,c],t==="z"?[P+.16,l+.16,.3]:[.3,l+.16,P+.16]),o.use({kind:A.sign,glow:N,seed:C}),t==="z"?o.quad([e-P/2,r-l/2,c+.17],[e+P/2,r-l/2,c+.17],[e+P/2,r+l/2,c+.17],[e-P/2,r+l/2,c+.17],R):o.quad([e-.17,r-l/2,c-P/2],[e-.17,r-l/2,c+P/2],[e-.17,r+l/2,c+P/2],[e-.17,r+l/2,c-P/2],R),z.push({x:t==="z"?e:e-2,z:t==="z"?c+2:c,r:l*1.05+1.5,colour:L,power:.36,high:!0,seed:C},{x:t==="z"?e:e-3,z:t==="z"?c+3:c,r:9,colour:L,power:.28*Math.max(.15,1-r/26),seed:C})}let u=[];const m=()=>{if(!u.length){u=_o.map((e,r)=>r);for(let e=u.length-1;e>0;e--){const r=Math.floor(i()*(e+1));[u[e],u[r]]=[u[r],u[e]]}}return u.pop()};function w(e,r,c){const l=m(),t=_o[l],S=i(),P=4.5,C=l>13,L=(p,O,W)=>r==="z"?[p,O,W]:[W,O,p];o.use({kind:A.shop,colour:t.light||3158840,seed:l+S*.98,glow:1,extra:P}).quad(e(0,0,.1),e(P,0,.1),e(P,3.45,.1),e(0,3.45,.1),[0,0,P,3.45]),o.use({colour:M([3813418,2830390,4861738,3095094]),seed:S}).box(e(-.12,1.9,.2),L(.26,3.8,.4)).box(e(P/2,3.52,.3),L(P+.2,.16,.6));const Y=Math.floor(l/3),R=l%3/3,N=(ne.tall+Y*ne.wide)/ne.h,T=.22;if(o.use({kind:A.sign,glow:C?.12:2.5,seed:C?.5:S}).quad(e(.05,3.62,.34),e(P-.05,3.62,.34),e(P-.05,4.75,.34-T),e(.05,4.75,.34-T),[R,N+ne.wide/ne.h,R+1/3,N]),t.power){const[p,,O]=e(P/2,0,1.7);z.push({x:p,z:O,r:6.2,colour:t.light,power:t.power,seed:C?.5:S})}const U=(p,O,W,_)=>{for(let X=0;X<=p;X++)o.use({kind:A.lamp,colour:O[X%O.length],glow:5,extra:5,seed:X/6%1}).box(e(P*X/p,W,_),[.15,.15,.15])};if(l===0){for(let _=0;_<5;_++)o.use({kind:A.cloth,colour:9382430,sway:1,seed:i()}).quad(e(.5+_*.72,2.3,.55),e(1.16+_*.72,2.3,.55),e(1.16+_*.72,3.3,.5),e(.5+_*.72,3.3,.5));const[p,O,W]=e(P-.5,5.2,.7);k.push({x:p,y:O,z:W,size:1.7,rise:9,warm:1,market:!1}),o.use({colour:q}).box([p,4.4,W],[.4,1.9,.4])}else if(l===1)U(14,[16765503,16727406,3528447],3.5,.65),U(14,[16727406,3528447,16765503],4.85,.3);else if(l===2)for(let p=0;p<3;p++)o.use({colour:16759088,kind:A.lamp,glow:1.6}).turned(e(.5+p%2*.5+(p===2?-.25:0),p===2?2.35:2.8,1),[[.03,0],[.2,.1],[.24,.22],[.2,.36],[.03,.46]],9);else if(l===3||l===4){const p=l===3?16722474:2817930,O=e(P-.4,5.9,1);for(const W of[[1.7,.55],[.55,1.7]])o.use({kind:A.lamp,colour:p,glow:3.4,extra:l===3?6:0,seed:S}).box(O,r==="z"?[W[0],W[1],.3]:[.3,W[1],W[0]]);z.push({x:O[0],z:O[2],r:4.5,colour:p,power:.5,seed:S})}else if(l===6)for(let p=0;p<11;p++){const O=.4+p%4*.9+d(-.1,.1),W=Math.floor(p/4)*.72,_=e(O+(W?.3:0),W+.36,1.1+d(-.1,.15));o.use({colour:M([3878696,5592666,2500395]),seed:i()}).box(_,[.8,.68,.7],c);const X=(ue,ye)=>e(O+(W?.3:0)+ue,W+.36+ye,1.62);o.use({kind:A.shop,colour:8038655,seed:16+i()*.98,glow:1,extra:.6}).quad(X(-.3,-.22),X(.3,-.22),X(.3,.24),X(-.3,.24),[0,0,.6,.46])}else if(l===7){const p=e(P/2,6.6,1.2),O=1.25;for(let W=0;W<26;W++){const _=W/26*Math.PI*2,X=16*Math.sin(_)**3/16,ue=(13*Math.cos(_)-5*Math.cos(2*_)-2*Math.cos(3*_)-Math.cos(4*_))/16;o.use({kind:A.lamp,colour:16726662,glow:5.5,extra:5,seed:W/13%1}).box(r==="z"?[p[0]+X*O,p[1]+ue*O,p[2]]:[p[0],p[1]+ue*O,p[2]+X*O],[.2,.2,.2])}z.push({x:p[0],z:p[2],r:6,colour:16726662,power:.7,seed:S})}else if(l===8)for(let p=0;p<6;p++)o.use({colour:12109e3,seed:i()}).box(e(.6+p%3*.95,.22+Math.floor(p/3)*.4,1),L(.85,.38,.6),0).use({kind:A.goods,colour:9417924,seed:i()*.9,glow:.5}).box(e(.6+p%3*.95,.43+Math.floor(p/3)*.4,1),L(.7,.06,.46));else if(l===12){const p=e(.35,1.5,.65);o.use({kind:A.lamp,colour:16777215,glow:2,extra:7}).turned(p,[[.17,0],[.17,1.5]],10).use({colour:12106944}).turned([p[0],p[1]+1.5,p[2]],[[.22,0],[.2,.14],[.01,.24]],9)}else if(l===13)for(let p=0;p<3;p++)o.use({colour:4863268}).box(e(1+p*1.2,.5,1),L(1,1,.5)).use({kind:A.goods,colour:M([9058858,3824250,10127962]),seed:i()*.9,glow:.3}).box(e(1+p*1.2,1.03,1),L(.9,.1,.42))}function g(e,r,c,l){o.use({kind:A.poster,glow:1.9,seed:l,extra:1}).quad(e,r,[r[0],r[1]+c,r[2]],[e[0],e[1]+c,e[2]],[0,1,1,0]);const t=-(r[2]-e[2]),S=r[0]-e[0],P=Math.hypot(t,S)||1;o.use({colour:q});for(let C=0;C<=4;C++){const L=C/4;o.wire([e[0]+(r[0]-e[0])*L,e[1]-.3,e[2]+(r[2]-e[2])*L],[e[0]+(r[0]-e[0])*L-S/P*0,e[1]-1.6,e[2]+(r[2]-e[2])*L],.07)}z.push({x:(e[0]+r[0])/2-t/P*-4,z:(e[2]+r[2])/2+S/P*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}function H(e,r,c,l,t,S){const P=r-e,C=l-c;o.use({kind:A.roof,colour:M([4934997,5722959,4147022,5917253]),seed:i()}).quad([e,t,l],[r,t,l],[r,t,c],[e,t,c],[0,0,P,C]),o.use({colour:6973290,seed:.3});for(const N of[c+.15,l-.15])o.box([(e+r)/2,t+.45,N],[P,.9,.3]);for(const N of[e+.15,r-.15])o.box([N,t+.45,(c+l)/2],[.3,.9,C-.6]);if(S)return;const L=e+P*d(.2,.8),Y=c+2.6;o.use({colour:7828076,seed:.5}).box([L,t+1.4,Y],[3.2,2.8,3.2]).use({colour:2830390}).box([L,t+1.1,Y+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:A.lamp}).box([L,t+2.45,Y+1.7],[.5,.16,.16]),z.push({x:L,z:Y+2.6,r:3.6,colour:16761466,power:.5,high:!0});const R=Math.max(1,Math.floor(C/8));for(let N=0;N<R;N++){const T=c+C*(N+.62)/R,U=Math.floor(d(2,Math.min(7,P/2)));for(let p=0;p<U;p++){const O=e+1.6+p*1.75;if(O>r-1.4)break;o.use({colour:10132638,seed:i()}).box([O,t+.65,T],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:i()}).turned([O,t+1.21,T],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([e+P*.5,t+.22,T+1.1],[P*.8,.16,.16]).box([e+P*.5,t+.22,T+1.4],[P*.8,.1,.1])}if(i()<.55){const N=r-2.6,T=l-2.8;o.use({colour:10259316,seed:i()}).turned([N,t+1.5,T],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:q});for(const[U,p]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([N+U*.85,t+.75,T+p*.85],[.12,1.5,.12])}if(i()<.6){const N=e+P*.3,T=c+C*.3,U=d(4,9);o.use({colour:q}).wire([N,t,T],[N,t+U,T],.06),o.box([N,t+U/2,T],[.12,U,.12]).use({colour:16722464,kind:A.lamp,glow:5,seed:.77,extra:2}).box([N,t+U,T],[.28,.28,.28])}if(i()<.5){const N=c+C*.5,T=e+1.5,U=Math.min(r-1.5,T+7);o.use({colour:q}).box([T,t+1.1,N],[.08,2.2,.08]).box([U,t+1.1,N],[.08,2.2,.08]).wire([T,t+2.1,N],[U,t+2.1,N],.025);for(let p=T+.5;p<U-.6;p+=.95)o.use({colour:M([14210248,9348792,12085852,13218410,5991306]),kind:A.cloth,sway:1,extra:3}).quad([p,t+1.05,N],[p+.7,t+1.05,N],[p+.7,t+2.1,N],[p,t+2.1,N]).quad([p+.7,t+1.05,N-.02],[p,t+1.05,N-.02],[p,t+2.1,N-.02],[p+.7,t+2.1,N-.02])}i()<.5&&k.push({x:e+P*.7,y:t+1.4,z:c+C*.4,size:1.6,rise:5,warm:.1,market:!1})}function b(e,r,c,l,t,S=Math.floor(i()*4),P=!0,C=0,L=!1){const Y=i(),R=M(f);y.push({x0:e,x1:r,z0:c,z1:l,h:t});const N=(T,U)=>{const p=Math.hypot(U[0]-T[0],U[2]-T[2]);o.use({kind:A.facade,colour:R,seed:S+Y*.98,glow:P?1:0,extra:p}).quad([T[0],0,T[2]],[U[0],0,U[2]],[U[0],t,U[2]],[T[0],t,T[2]],[0,0,p,t])};if(N([e+C,0,l],[r,0,l]),N([e,0,c],[e,0,l-C]),C&&N([e,0,l-C],[e+C,0,l]),N([r,0,l],[r,0,c]),N([r,0,c],[e,0,c]),C?o.use({kind:A.roof,colour:4934997,seed:.4}).quad([e+C,t,l],[r,t,l],[r,t,c],[e+C,t,c],[0,0,9,9]).quad([e,t,l-C],[e+C,t,l],[e+C,t,c],[e,t,c],[0,0,9,9]):H(e,r,c,l,t,L),S===0)for(let T=7.2;T<t-2;T+=3.2)for(const[U,p,O,W]of[[e+1,l,r-1,l],[e,c+1,e,l-1]]){const _=p===W,X=_?O-U:W-p,ue=(U+O)/2,ye=(p+W)/2;o.use({colour:R,seed:Y}).box(_?[ue,T-.1,ye+.6]:[ue-.6,T-.1,ye],_?[X,.2,1.2]:[1.2,.2,X]),o.use({colour:9277588,seed:Y}).box(_?[ue,T+.5,ye+1.17]:[ue-1.17,T+.5,ye],_?[X,1,.07]:[.07,1,X]);for(let ke=1.5;ke<X-1;ke+=d(2.4,6)){const ve=_?[U+ke,T+.4,ye+.7]:[ue-.7,T+.4,p+ke];i()<.5?o.use({colour:11053220}).box(ve,[.8,.75,.8]):o.use({colour:M([13156528,9348792,12085852,5991306,13214282]),kind:A.cloth,sway:1,extra:3}).box([ve[0],T+1.25,ve[2]],_?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let T=4.4;T<t;T+=S===2?3.2:6.4)o.use({colour:R,seed:Y}).box([(e+C+r)/2,T,l+.12],[r-e-C,.3,.3]).box([e-.12,T,(c+l-C)/2],[.3,.3,l-c-C]);if(P){if(t>14&&(l<0&&l>-30&&(n(e+C+1.3,d(9,t-7),l+1,d(6,9),"z"),r-e>12&&n(r-1.4,d(9,t-6),l+1,d(5,8),"z")),e>0))for(let T=c+2;T<l-C-1;T+=d(5,9))n(e-1.1,d(7.5,Math.min(t-5,22)),T,d(4,8),"x");if(l<0&&l>-30)for(let T=e+C+.2;T<r-4.4;T+=4.8)w((U,p,O)=>[T+U,p,l+O],"z",0);if(e>0&&e<20&&l>-30)for(let T=c+.3;T<l-C-4.4;T+=4.8)w((U,p,O)=>[e-O,p,T+U],"x",-Math.PI/2);if(t>12)for(let T=0;T<5;T++){const U=d(5.2,8.5),p=l+.22;o.use({colour:789777});let O=[e+C,U,p];for(let W=e+C+3;W<r;W+=3){const _=[W,U+d(-.35,.35),p];o.wire(O,_,.035),O=_}}o.use({colour:4014406,seed:Y}).box([r-.5,t/2,l+.18],[.22,t,.22]).box([e-.18,t/2,l-C-.6],[.22,t,.22])}}b(re,34,-34,-ae,31,1,!0,8);{const r=[re-.3,8,-ae-8.1],c=[re+7.8,8,-ae+.4];g(r,c,5.1,0),g([r[0],8+6.4,r[2]],[c[0],8+6.4,c[2]],5.1,3),g([r[0],8+12.8,r[2]],[c[0],8+12.8,c[2]],5.1,5)}b(35,50,-33,-ae,22,0),b(51,66,-35,-ae,28,2),b(67,90,-34,-ae,19,3),b(re,33,-68,-48,26,3),b(34,56,-70,-48,38,1,!1),b(57,84,-70,-48,30,2,!1),b(re,36,-94,-69,40,2),b(37,66,-100,-72,48,1,!1),b(re,40,-150,-96,52,1,!1),b(-32,-re,-33,-ae,24,3),b(-47,-33,-33,-ae,32,0),b(-66,-48,-34,-ae,21,2),b(-34,-re,-66,-48,34,1),b(-60,-35,-68,-48,26,0,!1),b(-38,-re,-94,-68,30,3),b(-70,-39,-98,-70,44,2,!1),b(-44,-re,-150,-97,46,1,!1),b(-31,-re,ae,27,11,3,!1,0,!0),b(-46,-32,ae,29,14.5,0,!1),b(-32,-re,28,46,9,2,!1),b(-70,-47,ae,40,12,3,!1),b(re,32,ae,26,8.5,3,!0,0,!0),b(33,47,ae,28,13,0),b(48,70,ae,30,10,2),b(re,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const S of[-29.5,-18.5])for(const P of[19,26])o.use({colour:3812386}).box([S,11+1.6,P],[.14,3.2,.14]);for(let S=0;S<=4;S++){const P=19+7*S/4;for(let C=0;C<=12;C++){const L=C/12,Y=.55*Math.sin(L*Math.PI);o.use({colour:16758629,glow:5,kind:A.lamp,seed:i(),sway:.4}).turned([-29.5+(-18.5- -29.5)*L,11+3.05-Y,P],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:a}).wire([-29.5,11+3.2,P],[(-29.5+-18.5)/2,11+2.68,P],.015).wire([(-29.5+-18.5)/2,11+2.68,P],[-18.5,11+3.2,P],.015)}for(let S=0;S<6;S++){const P=-27.9+S%3*3.9,C=19+1.8+Math.floor(S/3)*3.4;o.use({colour:9067064}).turned([P,11+.8,C],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([P,11+.5,C],[.1,.7,.1]);for(const L of[-1,1])o.use({colour:3025452}).box([P+L*.85,11+.45,C],[.42,.5,.42]);for(const L of[-1,1])i()<.8&&s.push({x:P+L*.8,y:11+.2,z:C+d(-.3,.3),turn:L>0?Math.PI:0,seed:Math.floor(i()*900)});o.use({colour:16765066,glow:4,kind:A.lamp}).box([P,11+.95,C],[.1,.14,.1])}z.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}{o.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),o.use({colour:10264485,kind:A.gloss});for(const c of[-2.9,-1.5,1.5,2.9])o.box([0,10.4+.12,-41+c],[260,.12,.1]);for(let c=-96;c<=96;c+=16)o.use({colour:7171955,seed:.6}).box([c,10.4/2-.5,-41],[1.7,10.4-1,2.4]),o.use({colour:q}).box([c+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([c+8,10.4+5,-41],[.14,.14,8.6]);for(let c=-14;c<=14;c+=7)o.use({colour:16769712,glow:4,kind:A.lamp}).box([c,10.4-1.32,-41+3.6],[1.6,.1,.2]),z.push({x:c,z:-39,r:7,colour:16765338,power:.6})}const G=(e,r,c,l,t=!0)=>{const S=i();o.use({colour:3948614}).box([e,3.6,r],[.16,7.2,.16]).box([e+c*.9,7.15,r+l*.9],[Math.abs(c)*1.9+.1,.1,Math.abs(l)*1.9+.1]),o.use({colour:t?16767400:13624575,glow:6,kind:A.lamp,extra:8,seed:S}).box([e+c*1.6,7.05,r+l*1.6],[Math.abs(c)*.7+.28,.09,Math.abs(l)*.7+.28]),z.push({x:e+c*2,z:r+l*2,r:11,colour:t?16763276:11850495,power:.62,seed:S,pole:!0})};for(const e of[-84,-66,-50,-30,-18,18,30,42])for(const r of[-1,1])G(r*(Ue+.5),e,-r,0);for(const e of[-60,-44,-28,28,44,60])for(const r of[-1,1])G(e,r*(De+.4),0,-r,!1);for(const[e,r]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const c=e*(Ue+.7),l=r*(De+.7);o.use({colour:3159098}).box([c,3,l],[.18,6,.18]).box([c-e*1.8,5.9,l],[3.6,.12,.12]).box([c,5.4,l-r*1.2],[.12,.12,2.4]),o.use({colour:1316378}).box([c-e*3,5.9,l],[1.35,.46,.3]).box([c,5.4,l-r*2.1],[.3,.46,1.35]).box([c,2.9,l],[.4,.8,.4]),z.push({x:e*5.5,z:r*4.6,r:13,colour:16767144,power:.62});for(let t=0;t<3;t++)o.use({kind:A.lamp,colour:[2490288,16758058,16723748][t],glow:7,extra:10+t}).box([c-e*3+(t-1)*.42,6,l],[.34,.36,.36]),o.use({kind:A.lamp,colour:[2490288,16758058,16723748][t],glow:7,extra:13+t}).box([c,5.5,l-r*2.1+(t-1)*.42],[.36,.36,.34]);for(let t=0;t<2;t++)o.use({kind:A.lamp,colour:[2490288,16723748][t],glow:7,extra:16+t}).box([c,2.7+t*.36,l],[.44,.3,.44])}o.use({colour:789777});for(const e of[18,-18])for(let r=0;r<3;r++){let c=[e,8.4+r*.5,46];for(const l of[30,14,-14,-30]){const t=[e,8.4+r*.5,l],S=[e,7.8+r*.5,(c[2]+l)/2];o.wire(c,S,.03).wire(S,t,.03),c=t}}for(const e of[-90,-78,-60,-26,24,36])for(const r of[-1,1]){const c=r*(Ue+1.3),l=d(4.2,5.6);o.use({colour:3877922}).box([c,l*.35,e],[.24,l*.7,.24]).use({colour:2762274}).box([c,.06,e],[1.5,.1,1.5]);for(let t=0;t<9;t++){const S=t*2.4,P=d(.2,1.1),C=d(.75,1.25);o.use({kind:A.leaf,colour:M([5008188,6060606,4020794]),seed:i(),sway:.7}).turned([c+Math.cos(S)*P,l*.6+d(0,1.6),e+Math.sin(S)*P],[[.05,-C],[C*.8,-C*.55],[C,0],[C*.75,C*.55],[.03,C*.95]],7)}}function F(e,r,c,l,t){const S={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[l],P=Math.cos(S),C=Math.sin(S),L=(U,p,O)=>[e+U*P+O*C,p,r-U*C+O*P],Y=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][t%7],R=c/2;o.use({colour:5914412,seed:.2}).box(L(0,.5,.55),[c*.94,1,.7],S).use({colour:3352095}).box(L(0,.9,-.95),[c*.94,1.8,.16],S);for(const U of[-R,R])for(const p of[-1,1])o.use({colour:2893346}).box(L(U*.97,1.3,p),[.09,2.6,.09],S);o.use({kind:A.goods,colour:M([14251819,13187374,14201404,9416255,14727562]),seed:t+i()*.9,glow:.7}).quad(L(-R*.92,1.03,.88),L(R*.92,1.03,.88),L(R*.92,1.03,.22),L(-R*.92,1.03,.22),[0,0,c,.66]),o.use({kind:A.cloth,colour:Y,seed:i(),sway:.35,extra:1}).quad(L(-R*1.06,2.35,1.5),L(R*1.06,2.35,1.5),L(R*1.06,3.02,0),L(-R*1.06,3.02,0),[0,0,c,1]).quad(L(R*1.06,2.5,-1.25),L(-R*1.06,2.5,-1.25),L(-R*1.06,3.02,0),L(R*1.06,3.02,0),[0,0,c,1]),o.use({kind:A.cloth,colour:Y,seed:i(),sway:1,extra:1}).quad(L(-R*1.06,1.98,1.52),L(R*1.06,1.98,1.52),L(R*1.06,2.36,1.5),L(-R*1.06,2.36,1.5),[0,0,c,.3]),o.use({colour:16764810,glow:6,kind:A.lamp,extra:3,seed:i()}).box(L(0,2.2,.75),[c*.7,.07,.09],S);for(const U of[-R,R])o.use({colour:t%3?16730662:16756816,glow:3.6,kind:A.lamp,extra:3,seed:i(),sway:1}).turned(L(U*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[N,,T]=L(0,0,1.3);if(z.push({x:N,z:T,r:5.2,colour:t%3?16751178:16757860,power:1.5,market:!0,seed:i()}),t%2===0){const[U,,p]=L(d(-R*.5,R*.5),0,.4);k.push({x:U,y:1.6,z:p,size:1.5,rise:8,warm:1,market:!0}),o.use({colour:16734748,glow:3.4,kind:A.lamp,extra:4,seed:i()}).box([U,1.06,p],[.7,.06,.4],S)}for(let U=0;U<3;U++)if(i()<.6){const p=L(-R*.7+U*R*.7,.24,1.75);o.use({colour:M([11549230,3108782,13676608])}).turned([p[0],0,p[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const U=L(R+.55,.3,-.5);o.use({colour:M([8018741,4156298])}).box(U,[.7,.6,.5],S+d(-.3,.3)).use({colour:M([13187374,9416255,14251819]),kind:A.goods,seed:i()}).box([U[0],.62,U[2]],[.58,.08,.4],S)}for(const U of[-.3,.3]){const[p,,O]=L(U*c,0,2.2);v.push([p,O,S+Math.PI/2+Math.PI])}}let $=0;for(let e=-20;e>-37;e-=5)e<-28&&F(15.2,e,3.9,"left",$),F(-15.2,e,3.9,"right",$++);for(let e=17;e<42;e+=5)$++,e%3===1&&F(13.6,e,3.9,"left",$),F(-15.2,e,3.9,"right",$++);for(let e=22;e<62;e+=5.2)$++,$%3===0&&F(e,-9.9,4.1,"near",$),F(e+1.4,11.6,4.1,"far",$++);for(let e=-22;e>-62;e-=5.2)$++,$%3===0&&F(e,-9.9,4.1,"near",$),F(e-1,11.6,4.1,"far",$++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){o.use({colour:a});for(let r=0;r<8;r++){const c=S=>6.6-1.5*Math.sin(S*Math.PI),l=r/8,t=(r+1)/8;o.wire([e,c(l),-12.5+25*l],[e,c(t),-12.5+25*t],.02)}for(let r=1;r<12;r++){const c=r/12,l=-12.5+25*c;o.use({colour:(r+Math.round(e))%3?16732456:16759648,glow:3.4,kind:A.lamp,extra:3,seed:i(),sway:1}).turned([e,6-1.5*Math.sin(c*Math.PI),l],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9)}z.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}for(const[e,r,c]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let l=0;l<2;l++){const t=e+(c?0:l*1.15),S=r+(c?l*1.15:0);o.use({colour:l?13225684:11545130}).box([t,.95,S],[1.05,1.9,.8]).use({colour:l?12576511:16773336,glow:3,kind:A.goods,seed:40+l}).quad([t-.45,.7,S+.42],[t+.45,.7,S+.42],[t+.45,1.75,S+.42],[t-.45,1.75,S+.42],[0,0,2.4,1.6]),z.push({x:t,z:S+1.3,r:3.6,colour:14085375,power:.7})}for(let e=0;e<14;e++){const r=(e%2?1:-1)*(Ue+.9),c=e<7?-36+e*.75:20+e*.75;o.use({colour:M([10104880,3359311,11580600])}).box([r,.55,c],[1.5,.06,.06]).use({colour:1118742});for(const l of[-.55,.55])o.box([r+l,.33,c],[.62,.62,.05])}for(const[e,r]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])k.push({x:e,y:.1,z:r,size:2,rise:8,warm:0,market:!1});const B=[],K=(e,r)=>{for(let c=0;c<7;c++){const l=d(.28,.55);o.use({colour:M([1052948,1381916,1845794,2302762]),kind:c%3?A.gloss:A.plain,extra:24,seed:i()}).turned([e+d(-.9,.9),0,r+d(-.5,.5)],[[l*.8,0],[l,l*.4],[l*.8,l],[l*.2,l*1.3],[.08,l*1.6]],7)}for(let c=0;c<3;c++)o.use({colour:M([8018741,7033142]),extra:24,seed:i()}).box([e+d(-1.2,1.2),.2,r+d(-.7,.7)],[d(.5,.9),.4,d(.4,.7)],i()*3)};for(const[e,r]of[[-31.6,-11.8],[34.4,-11.9],[50.4,-11.9],[-47.6,-11.8],[15.9,-36],[-15.9,27.5],[15.8,26.6],[-15.8,-34],[66.4,-11.9],[32.4,11.8],[-31.6,11.8]])K(e,r);for(const[e,r]of[[33.2,-10.4],[-32.6,-10.2],[13.2,28.6],[-13,35]]){o.use({colour:4860956,extra:24,seed:.1}).turned([e,0,r],[[.36,0],[.36,.9],[.3,.9],[.02,.86]],12),o.use({kind:A.lamp,colour:16742944,glow:9,extra:9,seed:i()}).turned([e,.8,r],[[.26,0],[.3,.25],[.14,.6],[.01,.95]],8),z.push({x:e,z:r,r:6,colour:16742952,power:1.5,seed:.99,rough:!0}),k.push({x:e,y:1.6,z:r,size:1.3,rise:11,warm:1,market:!1,rough:!0});for(let c=0;c<4;c++){const l=c*1.7+i(),t=d(1,1.4);B.push({x:e+Math.cos(l)*t,y:0,z:r+Math.sin(l)*t,turn:Math.PI-l+Math.PI*2,seed:Math.floor(i()*900)})}}for(let e=0;e<26;e++){const r=e%2,c=r?d(19,68):d(-60,-19);B.push({x:c,y:0,z:-12.35,turn:-Math.PI/2+d(-.7,.7),seed:Math.floor(i()*900)})}for(const[e,r]of[[-31.9,-12.6],[34.5,-12.8],[50.5,-12.8],[-12,-52],[12.4,44],[-47.5,-12.6]])k.push({x:e,y:.2,z:r,size:2.4,rise:12,warm:0,market:!1,rough:!0});{const{x:e,y:r,z:c}=Te;for(const[l,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.use({colour:2829876}).box([e+l*2,r-.9,c+t*2],[.3,1.8,.3]).wire([e+l*2,r-1.8,c+t*2],[e-l*2,r,c+t*2],.05);o.use({colour:1921352,kind:A.gloss,extra:3}).turned([e,r,c],[[3.2,0],[3.75,.15],[3.75,.4]],40).turned([e,r+2,c],[[3.75,0],[3.75,.22],[3.1,.5],[2.2,.56],[.02,.56]],40),o.use({kind:A.ticker,colour:16753962,glow:5}).turned([e,r+.4,c],[[3.62,0],[3.62,1.6]],48),o.use({kind:A.lamp,colour:16760944,glow:3,extra:0}).turned([e,r+2.5,c],[[1.9,0],[1.9,.08],[1.6,.1]],30),z.push({x:e-3,z:c+2,r:13,colour:16751162,power:.9,high:!0,seed:.3})}return{...o.build(),lurkers:B,lights:z,vents:k,blocks:y,counters:v,guests:s}}const jt=()=>we().use({kind:A.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build(),Te={x:24.5,y:10.3,z:19.5},pe={face:1,hand:2,chef:3,word:4,koi:5,moth:6,beam:7,spot:8,fin:9};function Kt(i){const o=we(),z=[],k=([v,d,M],q,a,f,n,u,m=0)=>{const w=i[0]-v,g=i[2]-M,H=Math.hypot(w,g),b=w/H,G=g/H,F=Math.cos(f),$=Math.sin(f),B=[G,0,-b],K=[-b*$,F,-G*$],e=[b*F,$,G*F],r=(c,l)=>[0,1,2].map(t=>[v,d,M][t]+B[t]*(c-.5)*q+K[t]*l*a+e[t]*m);for(let c=0;c<n;c++)for(let l=0;l<n;l++){const t=c/n,S=(c+1)/n,P=l/n,C=(l+1)/n,L=R=>u[0]+(u[2]-u[0])*R,Y=R=>u[1]+(u[3]-u[1])*R;o.quad(r(t,P),r(S,P),r(S,C),r(t,C),[L(t),Y(P),L(S),Y(C)])}},y=[0,0,1,1],s=(v,d,M,q,a,f,n,u)=>o.use({kind:pe.beam,colour:n,seed:u}).turned([v,d,M],[[q,0],[(q+a)/2,f/2],[a,f]],28);s(38,.1,0,2.2,10,13,16730800,.11),o.use({kind:pe.face,colour:16734900,seed:.11,sway:4}),k([39.5,4,2],25.5,22.6,.5,40,y);for(let v=0;v<4;v++)o.use({kind:pe.word,colour:5955839,seed:.13,extra:v}),k([24.5,3.6,5.5],12,3.5,.5,1,[0,300/1536,1,0],v*.22);z.push({x:36,z:0,r:24,colour:16726696,power:1.1,seed:.11},{x:28,z:4,r:12,colour:3854591,power:.5,seed:.13},{x:38,z:-6,r:20,colour:16726696,power:.55,seed:.11,high:!0}),s(-40,.1,0,1.6,6,9,4915160,.37),o.use({kind:pe.hand,colour:8060902,seed:.37,sway:3.5}),k([-40,2.4,0],24,24,.42,32,y);for(let v=0;v<4;v++)o.use({kind:pe.word,colour:16765024,seed:.41,extra:v}),k([-29.5,2.4,4.5],11,3.2,.5,1,[0,600/1536,1,300/1536],v*.2);z.push({x:-39,z:0,r:21,colour:3866576,power:.95,seed:.37},{x:-38,z:-6,r:17,colour:3866576,power:.4,seed:.37,high:!0}),o.use({kind:pe.chef,colour:16756832,seed:.29,sway:1.6}),k([Te.x,Te.y+2.6,Te.z],9.4,10.4,.38,24,y),s(Te.x,Te.y+2.55,Te.z,1.6,3.4,5,16752704,.29),[[-12.6,10,-27,0,.52],[13.2,9,31,1,.56],[3,14,-64,2,.93],[66,7,5,3,.91]].forEach(([v,d,M,q,a])=>{const f=[5810431,16730736,13623551,10119935][q];for(let n=0;n<5;n++)o.use({kind:pe.word,colour:f,seed:a,extra:n}),k([v,d,M],4.2,12.1,.3,1,[q/4,1,(q+1)/4,800/1536],n*.24);z.push({x:v,z:M+2,r:12,colour:f,power:.6,seed:a})});for(const v of[0,.5]){const q=[];for(let f=0;f<=30;f++){const n=f/30,u=4.6-n*8.6,m=1.25*Math.sin(Math.PI*Math.min(1,n*.93+.055)**.62)**.85+.05,w=m*1.08,g=m*.82;q.push(Array.from({length:17},(H,b)=>{const G=b/16*Math.PI*2;return[u,Math.cos(G)*w,Math.sin(G)*g]}))}o.use({kind:pe.koi,colour:16740400,seed:v});for(let f=0;f<30;f++)for(let n=0;n<16;n++)o.quad(q[f+1][n],q[f][n],q[f][n+1],q[f+1][n+1],[(f+1)/30,n/16,f/30,(n+1)/16]);o.use({kind:pe.fin,colour:16751200,seed:v});const a=(f,n,u,m)=>{for(let w=0;w<6;w++){const g=(H,b,G)=>[H[0]+(b[0]-H[0])*G,H[1]+(b[1]-H[1])*G,H[2]+(b[2]-H[2])*G];o.quad(g(f,n,w/6),g(f,n,(w+1)/6),g(m,u,(w+1)/6),g(m,u,w/6),[0,w/6,1,(w+1)/6])}};a([-3.6,-.3,0],[-3.6,.3,0],[-7.4,2.3,.9],[-7,-1.9,-.9]),a([-3.6,.3,0],[-3.6,-.2,0],[-7.2,.2,-2],[-7,.6,2]),a([1.2,1.15,0],[-2,.8,0],[-3.2,2,0],[.2,2.5,0]);for(const f of[-1,1])a([2.4,-.35,f*.75],[1.4,-.4,f*.8],[-.4,-.7,f*3],[1.3,-.6,f*3.1])}z.push({x:0,z:0,r:20,colour:16747088,power:.5,seed:.2});for(let v=0;v<18;v++)for(const d of[-1,1])o.use({kind:pe.moth,colour:v%3?16765498:7012330,seed:v/18,extra:d}).quad([0,0,0],[1,0,0],[1,1,0],[0,1,0]);return o.use({kind:pe.spot,colour:14674687}).turned([0,0,0],[[1,0],[1,1]],24),{...o.build(),spills:z}}function Jt(){const i=we();for(const o of[-1,1])i.use({sway:o<0?1:2,extra:2}).box([0,.42,o*.1],[.17,.84,.15]).use({sway:o<0?1:2,extra:4,colour:1381658}).box([.05,.05,o*.1],[.27,.1,.12]);i.use({extra:1}).turned([0,.76,0],[[.13,0],[.17,.1],[.17,.3],[.2,.52],[.16,.64],[.06,.7]],9,1.3);for(const o of[-1,1])i.use({sway:o<0?3:4,extra:1}).box([0,1.1,o*.27],[.11,.56,.1]);i.use({extra:3}).turned([.02,1.46,0],[[.04,0],[.1,.05],[.115,.14],[.1,.23],[.02,.28]],9),i.use({extra:5}).turned([-.015,1.55,0],[[.12,0],[.13,.08],[.1,.19],[.01,.23]],9),i.use({sway:6,extra:6}).box([-.02,.98,.34],[.3,.3,.1]),i.use({sway:5,extra:4,colour:2369066}).box([.12,1.7,0],[.02,.8,.02]);for(let o=0;o<8;o++){const z=o/8*Math.PI*2,k=(o+1)/8*Math.PI*2,y=(s,v,d)=>[.12+Math.cos(s)*v,d,Math.sin(s)*v];i.use({sway:5,extra:7,seed:o%2?.3:0,kind:A.cloth}).quad(y(k,.62,1.88),y(z,.62,1.88),y(z,.36,2.08),y(k,.36,2.08)).quad(y(k,.36,2.08),y(z,.36,2.08),y(z,.01,2.16),y(k,.01,2.16))}return i.build()}function Xt(){const i={kind:A.gloss,extra:1},o={kind:A.gloss,colour:724500,extra:2},z={colour:855312},k=(a,f,n,u,m)=>{for(const w of[-1,1])a.use({kind:A.lamp,colour:16773590,glow:9,extra:20}).box([n,u,w*m],[.12,.17,.34]).use({kind:A.lamp,colour:16718866,glow:5,extra:21}).box([f,u+.08,w*m],[.1,.16,.36])},y=(a,f,n,u,m=.33)=>{a.use(z);for(const w of[f,n])for(const g of[-1,1])a.box([w,m,g*u],[m*1.8,m*1.9,.2])},s=we();{const a=s,f=(n,u,m,w,g,H,b,G)=>{const F=($,B,K)=>[$,B,K];a.quad(F(n,m,g),F(u,m,g),F(u-G,w,H),F(n+b,w,H)).quad(F(u,m,-g),F(n,m,-g),F(n+b,w,-H),F(u-G,w,-H)),a.quad(F(u,m,g),F(u,m,-g),F(u-G,w,-H),F(u-G,w,H)).quad(F(n,m,-g),F(n,m,g),F(n+b,w,H),F(n+b,w,-H)),a.quad(F(n+b,w,H),F(u-G,w,H),F(u-G,w,-H),F(n+b,w,-H))};a.use(i),f(-2.22,2.22,.28,.62,.84,.88,.02,.04),f(-2.2,2.18,.62,.88,.88,.78,.16,.34),a.use(o),f(-1.75,1,.88,1.36,.76,.58,.42,.72),a.use(i),f(-1.3,.28,1.35,1.42,.6,.54,.05,.05),k(a,-2.2,2.2,.62,.62),y(a,-1.35,1.4,.8),a.use({kind:A.lamp,colour:16761962,glow:4,extra:22}).box([-.45,1.5,0],[.2,.17,.5])}const v=we();{const a=v;a.use(i).turned([.1,.22,0],[[.3,0],[1.9,.12],[2.3,.34],[1.7,.62],[.6,.74]],18,.43).box([-1.7,.62,0],[1.4,.22,1.7]).box([-2.2,.86,0],[.4,.06,1.9]),a.use(o).turned([.35,.72,0],[[1.15,0],[.95,.26],[.4,.4],[.01,.42]],16,.62);for(const f of[-1,1])a.use({kind:A.lamp,colour:5818623,glow:2.4}).box([-.2,.3,f*1],[1.7,.05,.06]).use({kind:A.lamp,colour:f>0?16718370:2775807,glow:14,extra:25,seed:f>0?0:.5}).box([.2,1.2,f*.4],[.34,.2,.66]);k(a,-2.4,2.25,.5,.5)}const d=we();{const a=d;a.use(i).box([0,.62,0],[4.8,.7,1.7]).box([-.55,1.45,0],[3.7,1.15,1.66]).use(o).box([1.62,1.28,0],[.8,.72,1.52]).box([-.6,1.55,0],[2.6,.5,1.7]).use({colour:12106429}).box([-.6,2.06,0],[3.2,.06,1.3]),k(a,-2.42,2.42,.68,.62),y(a,-1.55,1.6,.8)}const M=we();{const a=M;a.use(i).box([0,1.05,0],[10.4,1.4,2.4]).box([0,2.85,0],[10.3,.4,2.36]).use({colour:16770749,glow:1.5,kind:A.lamp,extra:23}).box([0,2.2,0],[10.2,.92,2.3]).use(o).box([5.12,2.05,0],[.16,1.2,2.2]).use({colour:13159116}).box([-1.5,3.12,0],[2.6,.24,1.6]).box([2.4,3.1,0],[1.4,.18,1.3]).use({colour:16756804,glow:4,kind:A.lamp}).box([5.22,2.82,0],[.06,.28,1.7]),k(a,-5.22,5.24,.75,.9),y(a,-3.2,3.4,1.12,.46)}const q=we();return q.use(i).box([-.35,.62,0],[1,.3,.3]).box([.55,.7,0],[.18,.8,.34]).use(z).box([.72,.26,0],[.5,.5,.11]).box([-.66,.26,0],[.5,.5,.12]).use({extra:1,colour:2765120}).turned([-.2,.78,0],[[.17,0],[.2,.3],[.22,.5],[.06,.66]],8,1.2).use({kind:A.gloss,colour:14210252,extra:2}).turned([-.16,1.4,0],[[.1,0],[.16,.1],[.14,.24],[.01,.31]],9).use({colour:10107434}).box([-.82,1,0],[.44,.44,.44]).use({kind:A.lamp,colour:16773590,glow:9,extra:20}).box([.78,.95,0],[.1,.16,.2]).use({kind:A.lamp,colour:16718866,glow:5,extra:21}).box([-.92,.7,0],[.06,.12,.2]),[s.build(),d.build(),M.build(),q.build(),v.build()]}function Qt(){const i=we();return i.use({kind:A.gloss,colour:11186872,extra:3}).box([0,.9,0],[17.6,1.2,2.8]).box([0,2.95,0],[17.4,.5,2.76]).use({colour:10104634,kind:A.gloss,extra:3}).box([0,1.42,0],[17.62,.2,2.84]),i.use({colour:16773330,glow:2.2,kind:A.lamp,extra:23}).box([0,2.1,0],[17.2,1.2,2.72]).use({colour:13225168}).box([-3,3.3,0],[4,.3,1.8]).box([4,3.3,0],[4,.3,1.8]),i.build()}const Le={x:-78,z:-122,size:176,tall:64},Re=5,ge=`#version 300 es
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
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
`,je=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${Le.x}., ${Le.z}.)) / ${Le.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${Re}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${Re}.; }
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
`,zt=`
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
`,Yo=(i,o)=>`${ge}
in vec3 aPosition;
in vec3 aNormal;
in vec2 aUV;
in vec4 aColour;
in vec4 aLook;
${i}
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
}`,gt=Yo("",`
  float loose = aLook.z * uWind;
  p.xz += vec2(.9, .45) * loose * (.05 * sin(uTime * 2.1 + p.x * .7 + p.z * .9) + .03 * sin(uTime * 5.3 + p.x * 2.1 + p.y * 3.));
  p.y += loose * .02 * sin(uTime * 3.7 + p.x * 1.9);
  // Rubbish piles up, and fires are lit, only as far as the street has been let go.
  if ((aLook.w > 23.5 && aLook.w < 24.5 && aLook.y > uGrit * 1.1) || (aLook.x > 5.5 && aLook.x < 6.5 && aLook.w > 8.5 && aLook.w < 9.5 && uGrit < .12)) p = vec3(0., -9., 0.);`),Zt=Yo(`in vec4 iPlace;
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
  vOwn.x = 1.; vLook.z = 0.; if (role < 6.5) vLook.w = 0.;`),es=Yo(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, y, z, turn. iHabit: seed, brake, what it is, how brightly its lamps burn.
  turnBy(p, iPlace.w); turnBy(n, iPlace.w); p += iPlace.xyz;
  float h = hash(iHabit.x), what = iHabit.z;
  if (aLook.w > .5 && aLook.w < 1.5) vColour.rgb = what > .5 && what < 1.5 ? (h < .5 ? vec3(.62, .34, .02) : h < .75 ? vec3(.02, .13, .06) : vec3(.012, .013, .017)) : what > 1.5 && what < 2.5 ? (h < .5 ? vec3(.40, .04, .03) : vec3(.06, .16, .22))
    : h < .36 ? vec3(.62, .63, .64) : h < .56 ? vec3(.015, .016, .02) : h < .72 ? vec3(.24, .25, .27) : h < .82 ? vec3(.03, .06, .16) : h < .91 ? vec3(.30, .02, .02) : vec3(.16, .13, .09);
  if (aLook.w > 21.5 && aLook.w < 22.5 && what != 1.) p = iPlace.xyz;
  if (aLook.w > 24.5 && what != 3.) p = iPlace.xyz;
  vOwn = vec4(2., iHabit.yzw);`),os=`${ge}${je}${zt}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
flat in vec4 vLook;
flat in vec4 vOwn;
out vec4 finalColor;
uniform sampler2D uSigns;
uniform sampler2D uPosters;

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
    vec2 cells = vec2(vUV.x * 250., (1. - vUV.y) * 15.), c = floor(cells), q = fract(cells) - .5; vec2 at = vec2(fract(-(c.x + .5) / 250. * .85 + uTime * .035), (${ne.ticker}. + 4. + (c.y + .5) / 15. * 90.) / ${ne.h}.);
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
}`,ts=`${ge}${je}${zt}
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
  float avenue = step(a.x, ${Ue}.), side = step(a.y, ${De}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${Ue}. - a.x : ${De}. - a.y) : min(a.x - ${Ue}., a.y - ${De}.);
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
}`,ss=`${ge}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,as=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,is=`${ge}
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
}`,rs=`${ge}${je}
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
}`,ns=`${ge}${je}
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
}`,ls=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = (1. - vUV.x * vUV.x) * (1. - vUV.y * vUV.y) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,cs=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,us=`#version 300 es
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
}`,fs=`${ge}${je}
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
}`,hs=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vTint;
out vec4 finalColor;
void main() { finalColor = vec4(vTint, 1.); }`,ds=`${ge}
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
}`,ps=`${ge}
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
    u.x += push * .08; vec2 q = clamp(u, .004, .996); vec3 a = texture(uHands, vec2(q.x * .5, 1. - q.y * .5), -.4).rgb; float r = texture(uHands, vec2(min(.996, q.x + .006) * .5, 1. - q.y * .5)).r, key = smoothstep(.13, .34, a.r), wide = smoothstep(.10, .4, textureLod(uHands, vec2(q.x * .5, 1. - q.y * .5), 4.).r);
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
}`,vs=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],ms=["らーめん 鬼火","パチンコ 777","質屋 金龍","裏通り診療所","くすり 24H","カラオケ ECHO","電器修理 ラジオ","HOTEL 蜃気楼","活魚 青柳","コインランドリー","刺青 龍","GALAXY ゲーム","理容 バーバー","貸本 黒猫","テナント募集","本日休業","",""],xs=["paint","bulbs","paint","box","box","tube","paint","tube","box","box","tube","bulbs","paint","paint","dead","dead"],ce=(i,o=1)=>"rgb("+[16,8,0].map(z=>Math.min(255,Math.round((i>>z&255)*o))).join()+")",Do='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function ws(){var q;const i=ne.w,o=ne.h,z=i/Be,k=ne.tall,y=document.createElement("canvas");y.width=i,y.height=o;const s=y.getContext("2d");s.textAlign="center",s.textBaseline="middle",s.fillStyle="#08080c",s.fillRect(0,0,i,o);const v=(a,f,n=!1)=>{s.save(),s.lineJoin="round",s.shadowColor=ce(a),s.shadowBlur=26,s.strokeStyle=s.fillStyle=ce(a),s.lineWidth=7,f(),n&&s.fill(),s.stroke(),s.shadowBlur=0,s.strokeStyle="rgba(255,255,255,.72)",s.lineWidth=2,s.stroke(),s.restore()},d=(a,f,n,u,m,w)=>{s.save(),s.font=`900 ${u}px ${Do}`,s.fillStyle=m,w&&(s.shadowColor=w,s.shadowBlur=30,s.fillText(a,f,n)),s.fillText(a,f,n),s.restore()};for(let a=0;a<Be;a++){const f=$o[a%12],n=a*z,u=[...vs[a]],m=a%3===0,w=Math.min(k*.84/u.length,z*.98),g=Math.min(w*.9,z*.72),H=k/2-w*(u.length-1)/2;if(s.save(),s.beginPath(),s.rect(n,0,z,k),s.clip(),m){const b=s.createLinearGradient(0,0,0,k);b.addColorStop(0,ce(f,.7)),b.addColorStop(.5,ce(f,.8)),b.addColorStop(1,ce(f,.55)),s.fillStyle=b,s.fillRect(n+8,8,z-16,k-16),s.strokeStyle="rgba(255,255,255,.8)",s.lineWidth=6,s.strokeRect(n+16,16,z-32,k-32)}else s.fillStyle=ce(f,.07),s.fillRect(n,0,z,k),v(f,()=>{s.beginPath(),s.roundRect(n+16,16,z-32,k-32,26)}),a%3===2&&v($o[(a+5)%12],()=>{s.beginPath(),s.roundRect(n+30,30,z-60,k-60,18)});u.forEach((b,G)=>d(b,n+z/2,H+G*w+g*.04,g,m?"#fffaf0":ce(f,1.35),m?void 0:ce(f))),s.restore()}for(let a=0;a<Bt;a++){const f=((q=_o[a])==null?void 0:q.light)||6974064,n=i/3,u=ne.wide,m=a%3*n,w=k+Math.floor(a/3)*u,g=xs[a],H=ms[a];if(!H)continue;s.save(),s.beginPath(),s.rect(m,w,n,u),s.clip();let b=ce(f,1.35),G=ce(f);if(g==="box"){const F=s.createLinearGradient(m,w,m+n,w);F.addColorStop(0,"#8d958a"),F.addColorStop(.5,"#aab0a2"),F.addColorStop(1,"#7d877a"),s.fillStyle=F,s.fillRect(m+5,w+5,n-10,u-10),s.fillStyle=ce(f,.7),s.fillRect(m+5,w+u-40,n-10,26),b=["#7a1414","#0c6a3c","#123a7a"][a%3],G=void 0}else if(g==="paint"||g==="dead")s.fillStyle=g==="dead"?"#3c3b38":["#4a1710","#2c2415","#1c2c26"][a%3],s.fillRect(m+5,w+5,n-10,u-10),s.strokeStyle=g==="dead"?"#5a574f":"#b98a3a",s.lineWidth=6,s.strokeRect(m+16,w+16,n-32,u-32),b=g==="dead"?"#8a867a":"#ffd98a",G=void 0;else if(s.fillStyle=ce(f,.06),s.fillRect(m,w,n,u),v(f,()=>{s.beginPath(),s.roundRect(m+18,w+18,n-36,u-36,g==="tube"?60:8)}),g==="bulbs")for(let F=0;F<34;F++){s.fillStyle=F%2?"#fff3b0":ce(f,1.3);for(const $ of[32,u-32])s.beginPath(),s.arc(m+34+F*(n-68)/33,w+$,6,0,7),s.fill()}s.save(),s.translate(m+n/2,w+u*(g==="box"?.44:.52)),s.scale(Math.min(1,n*.86/(H.length*u*.5)),1),d(H,0,0,u*.56,b,G),s.restore(),s.globalCompositeOperation="multiply";for(let F=0;F<(g==="dead"?26:9);F++){const $=(F*7919+a*104729)%1e3/1e3,B=(F*3571+a*7307)%1e3/1e3,K=s.createLinearGradient(0,w,0,w+u*(.3+B*.7));K.addColorStop(0,`rgba(70,45,30,${.35+.4*B})`),K.addColorStop(1,"rgba(120,90,70,0)"),s.fillStyle=K,s.fillRect(m+$*n,w,5+B*20,u)}s.restore()}s.save(),s.font=`900 84px ${Do}`,s.textAlign="left",s.fillStyle="#fff";{const a="LUCKY KUMO ★ 夜鳴きそば ★ OPEN TILL DAWN ★ 雲の味 ★ ";s.translate(0,ne.ticker+50),s.scale(i/s.measureText(a).width,1),s.fillText(a,0,0)}s.restore();const M=Ye.from(y);return M.source.autoGenerateMipmaps=!0,M.source.style.mipmapFilter="linear",M.source.maxAnisotropy=8,M.source.update(),M}function gs(){const i=document.createElement("canvas");i.width=1024,i.height=1536;const o=i.getContext("2d");o.textAlign="center",o.textBaseline="middle",o.lineJoin="round";const z=(s,v,d,M,q,a=6,f=!1,n=Do)=>{o.save(),o.font=`${f?800:700} ${M}px ${n}`;const u=Math.min(1,q/o.measureText(s).width);o.translate(v,d),o.scale(u,1),o.shadowColor="#fff",o.shadowBlur=22,o.strokeStyle=o.fillStyle="rgba(255,255,255,.95)",o.lineWidth=a,f?o.fillText(s,0,0):(o.globalAlpha=.16,o.fillText(s,0,0),o.globalAlpha=1,o.strokeText(s,0,0)),o.restore()},k='"Futura","Avenir Next","Century Gothic","Helvetica Neue",Arial,sans-serif';z("I T O",512,118,200,880,9,!1,k),z("夜は、あなたのもの",512,250,62,900,2,!0),z("N A R U",512,418,190,900,9,!1,k),z("もう一度、触れて",512,550,62,860,2,!0),["眠らない街","極楽浄土","NO SIGNAL","永遠の若さ"].forEach((s,v)=>{const d=v*256+128,M=[...s],q=690/M.length;o.save(),o.shadowColor="#fff",o.shadowBlur=14,o.strokeStyle="rgba(255,255,255,.8)",o.lineWidth=4,o.strokeRect(d-104,816,208,704),o.lineWidth=1.5,o.strokeRect(d-92,828,184,680),o.restore(),M.forEach((a,f)=>z(a,d,824+q*(f+.5),Math.min(q*.92,158),170,5))});const y=Ye.from(i);return y.source.autoGenerateMipmaps=!0,y.source.style.mipmapFilter="linear",y.source.maxAnisotropy=8,y.source.update(),y}const $e=[-27,74,49],yt=[1.5,0,-5],ys=41,Go=420,bt=11,Wo=2600,uo=64,bs=(i,o)=>[i[0]-o[0],i[1]-o[1],i[2]-o[2]],kt=(i,o)=>[i[1]*o[2]-i[2]*o[1],i[2]*o[0]-i[0]*o[2],i[0]*o[1]-i[1]*o[0]],Io=(i,o)=>i[0]*o[0]+i[1]*o[1]+i[2]*o[2],Bo=i=>{const o=Math.hypot(...i);return[i[0]/o,i[1]/o,i[2]/o]};function ks(i,o,z,k){const y=Bo(bs(o,z)),s=Bo(kt([0,1,0],y)),v=kt(y,s),d=1/Math.tan(ys*Math.PI/360),M=1,q=420,a=(q+M)/(M-q),f=2*q*M/(M-q),n=d/k,u=-Io(s,o),m=-Io(v,o),w=-Io(y,o);for(let g=0;g<3;g++)i[g*4]=s[g]*n,i[g*4+1]=v[g]*d,i[g*4+2]=y[g]*a,i[g*4+3]=-y[g];return i[12]=u*n,i[13]=m*d,i[14]=w*a+f,i[15]=-w,[-y[0],-y[1],-y[2]]}const zs=i=>[16,8,0].reduce((o,z)=>o|Math.round(((i>>z&255)/255)**2.2*255)<<z,0);function Ms(){const i=(k,y,s)=>{const v=document.createElement("canvas");v.width=k,v.height=y;const d=v.getContext("2d"),M=d.createImageData(k,y);for(let q=0;q<y;q++)for(let a=0;a<k;a++){const f=(q*k+a)*4;M.data[f]=M.data[f+1]=M.data[f+2]=255,M.data[f+3]=Math.round(Math.max(0,Math.min(1,s((a+.5)/k,(q+.5)/y)))*255)}return d.putImageData(M,0,0),Ye.from(v,!0)},o=i(128,128,(k,y)=>{const s=((k-.5)**2+(y-.5)**2)*4;return Math.max(0,1-s)**2/(1+5*s)}),z=i(128,64,(k,y)=>{const s=Math.abs(y-.5)*2,v=.16+.74*k;return Math.exp(-((s/v)**2)*2.6)*Math.min(1,k*14)*(1-k)**1.3*(1-s**6)});return{round:o,beam:z}}function Ss(i,o,z,k,y,s){const v=Gt(27),d=Yt(v),M=!!i.gl.getExtension("EXT_color_buffer_float"),q=_t(v,Go,d.counters),a=Wt(v),f=ws(),n=Ms();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();for(const{source:h}of[z])h.autoGenerateMipmaps=!0,h.style.mipmapFilter="linear",h.update();const u=h=>Eo.create({width:h,height:h,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:M?"rgba16float":"rgba8unorm"}),m={low:u(512),high:u(256),heights:u(512)},w=h=>{const E=new Se,I=new Se,D=h/Le.size;return I.scale.set(D),I.position.set(78*D,122*D),E.addChild(I),{outer:E,inner:I}},g=w(512),H=w(256),b=(h,E,I=16777215)=>{const D=new dt(E);return D.anchor.set(.5),D.blendMode="add",D.tint=zs(I),h.addChild(D),D},G=d.lights.map(h=>{const E=b(h.high?H.inner:g.inner,n.round,h.colour);return E.position.set(h.x,h.z),E.width=E.height=h.r*2,{s:E,light:h}}),F=Kt($e),$=F.spills.map(h=>{const E=b(h.high?H.inner:g.inner,n.round,h.colour);return E.position.set(h.x,h.z),E.width=E.height=h.r*2,{s:E,spill:h}}),B=b(g.inner,n.round,15134463),K=[16718370,2775807].map(h=>b(g.inner,n.round,h)),e=Array.from({length:uo},()=>{const h=b(g.inner,n.beam,16773334);return h.anchor.set(0,.5),h}),r=Array.from({length:uo},()=>b(g.inner,n.round,16719888)),c=Array.from({length:6},()=>[b(H.inner,n.round,16769716),b(g.inner,n.round,16769716)]);{const{outer:h,inner:E}=w(512);for(const{x0:I,x1:D,z0:Z,z1:te,h:ee}of d.blocks){const se=new dt(Ye.WHITE);se.position.set(I,Z),se.width=D-I,se.height=te-Z;const fe=Math.round(ee/Le.tall*255);se.tint=fe<<16|fe<<8|fe,E.addChild(se)}i.render({container:h,target:m.heights,clearColor:[0,0,0,1]}),m.heights.source.updateMipmaps(),h.destroy({children:!0})}const l=new pt({uCamera:{value:new Float32Array(16),type:"mat4x4<f32>"},uEye:{value:new Float32Array($e),type:"vec3<f32>"},uSun:{value:new Float32Array(3),type:"vec3<f32>"},uSunColour:{value:new Float32Array(3),type:"vec3<f32>"},uSkyColour:{value:new Float32Array(3),type:"vec3<f32>"},uHaze:{value:new Float32Array(4),type:"vec4<f32>"},uSignals:{value:new Float32Array(4),type:"vec4<f32>"},uSize:{value:new Float32Array(2),type:"vec2<f32>"},uAhead:{value:new Float32Array(3),type:"vec3<f32>"},uTime:{value:0,type:"f32"},uNight:{value:1,type:"f32"},uWet:{value:0,type:"f32"},uSnow:{value:0,type:"f32"},uRain:{value:0,type:"f32"},uWind:{value:0,type:"f32"},uFlash:{value:0,type:"f32"},uOpen:{value:1,type:"f32"},uNeon:{value:1,type:"f32"},uOffice:{value:0,type:"f32"},uHomes:{value:0,type:"f32"},uMirror:{value:1,type:"f32"},uPuddles:{value:1,type:"f32"},uFilms:{value:1,type:"f32"},uFairy:{value:0,type:"f32"},uGrit:{value:.75,type:"f32"},uHolo:{value:1,type:"f32"},uSpotFrom:{value:new Float32Array([0,30,0]),type:"vec3<f32>"},uSpotTo:{value:new Float32Array(3),type:"vec3<f32>"},uSpot:{value:0,type:"f32"}}),t=l.uniforms,S={uLow:m.low.source,uHigh:m.high.source,uHeights:m.heights.source,scene:l},P=Eo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:M?"rgba16float":"rgba8unorm"}),C=Eo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:M?"rgba16float":"rgba8unorm"}),L=new vt({colorTextures:[P.source],depth:!0}),Y=new vt({colorTextures:[C.source],depth:!0}),R=[],N=({data:h})=>{const E=new No({data:h,usage:Ne.VERTEX|Ne.COPY_DST}),I=(D,Z)=>({buffer:E,format:D,stride:64,offset:Z*4});return{aPosition:I("float32x3",0),aNormal:I("float32x3",3),aUV:I("float32x2",6),aColour:I("float32x4",8),aLook:I("float32x4",12)}};function T(h){const E=new Float32Array(h*4),I=new Float32Array(h*4),D=[E,I].map(te=>new No({data:te,usage:Ne.VERTEX|Ne.COPY_DST}));let Z=0;return{place:E,habit:I,own:{iPlace:{buffer:D[0],format:"float32x4",stride:16,offset:0,instance:!0},iHabit:{buffer:D[1],format:"float32x4",stride:16,offset:0,instance:!0}},clear(){Z=0},add(te,ee,se,fe,Mo,oe,me,le){Z>=h||(E.set([te,ee,se,fe],Z*4),I.set([Mo,oe,me,le],Z*4),Z++)},send(te){if(te.visible=Z>0,te.geometry.instanceCount=Z,Z)for(const ee of D)ee.update()},get used(){return Z}}}const U=new co;U.depthTest=!0,U.depthMask=!0,U.culling=!0,U.blend=!1;const p=new co;p.depthTest=!0,p.depthMask=!0,p.culling=!0,p.blend=!1,p.clockwiseFrontFace=!0;const O=()=>{const h=new co;return h.depthTest=!0,h.depthMask=!0,h.culling=!1,h.blend=!1,h},W=new co;W.depthTest=!0,W.depthMask=!1,W.culling=!1,W.blend=!0,W.blendMode="normal";const _=(h,E,I)=>{const D=new mt({geometry:h,shader:E,state:I});return D.boundsArea={x:0,y:0,width:1,height:1},R.push(h,E),D},X=h=>Me.from({gl:{vertex:h,fragment:os},resources:{...S,uSigns:f.source,uPosters:o.source}}),ue=X(es),ye=_(new ze({attributes:N(d),indexBuffer:d.indices}),X(gt),U),ke=(h,E,I)=>_(new ze({attributes:{...N(h),...E},indexBuffer:h.indices,instanceCount:1}),I,U),ve=T(Go+d.guests.length+d.lurkers.length),jo=ke(Jt(),ve.own,X(Zt)),qe=[...Xt(),Qt()].map(h=>{const E=T(uo);return{list:E,mesh:ke(h,E.own,ue)}}),Ko=jt(),Mt=_(new ze({attributes:N(Ko),indexBuffer:Ko.indices}),Me.from({gl:{vertex:gt,fragment:ts},resources:{...S,uReflect:P.source}}),U),Oe={data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),indices:new Uint32Array([0,1,2,0,2,3])},Ke=()=>({buffer:new No({data:Oe.data,usage:Ne.VERTEX|Ne.COPY_DST}),format:"float32x2",stride:8,offset:0}),Ve=T(Go+d.lurkers.length+uo),Jo=_(new ze({attributes:{aPosition:Ke(),...Ve.own},indexBuffer:Oe.indices.slice(),instanceCount:1}),Me.from({gl:{vertex:ss,fragment:as},resources:{scene:l}}),W),vo=T(d.vents.length*bt),mo=_(new ze({attributes:{aPosition:Ke(),...vo.own},indexBuffer:Oe.indices.slice(),instanceCount:1}),Me.from({gl:{vertex:is,fragment:rs},resources:S}),W);[...d.vents].sort((h,E)=>h.z-E.z).forEach((h,E)=>{for(let I=0;I<bt;I++)vo.add(h.x,h.y,h.z,h.size,E*17+I*1.37,h.rise,h.warm,h.rough?2:+h.market)}),vo.send(mo);const xo=T(Wo),Je=_(new ze({attributes:{aPosition:Ke(),iPlace:xo.own.iPlace},indexBuffer:Oe.indices.slice(),instanceCount:1}),Me.from({gl:{vertex:ns,fragment:ls},resources:S}),W);for(let h=0;h<Wo;h++)xo.add(v(),v(),v(),h%5<2?0:1,0,0,0,0);xo.send(Je);const wo=T(90),Xe=_(new ze({attributes:{aPosition:Ke(),iPlace:wo.own.iPlace},indexBuffer:Oe.indices.slice(),instanceCount:1}),Me.from({gl:{vertex:fs,fragment:hs},resources:S}),O());for(let h=0;h<90;h++)wo.add(v(),v(),v(),v(),0,0,0,0);wo.send(Xe);const Xo=gs(),Qo=Me.from({gl:{vertex:ds,fragment:ps},resources:{scene:l,uFaces:o.source,uHands:z.source,uChef:Ye.EMPTY.source,uWords:Xo.source}}),Zo=_(new ze({attributes:N(F),indexBuffer:F.indices}),Qo,W),Qe=new Se;Qe.addChild(Zo);let et=!1;At.load(Ft("ads/lucky-kumo.webp")).then(({source:h})=>{et||(h.autoGenerateMipmaps=!0,h.style.mipmapFilter="linear",h.update(),Qo.resources.uChef=h,s())}).catch(h=>console.warn("Lucky Kumo is away from his drum",h));const go=[ye,jo,...qe.map(h=>h.mesh)],yo=new Se,Ze=new Se;Ze.addChild(...go),yo.addChild(Mt,Xe,Jo);const bo=new Se;bo.addChild(mo,Je);const ko=new pt({uPixel:{value:new Float32Array(2),type:"vec2<f32>"},uFinish:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uTime:{value:0,type:"f32"},uNight:{value:1,type:"f32"},uRough:{value:0,type:"f32"}}),zo=new Se,ot=new mt({geometry:new Ht({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),shader:Me.from({gl:{vertex:cs,fragment:us},resources:{uScene:C.source,finish:ko}})});zo.addChild(ot);const{guests:qt,lurkers:tt}=d;let Q=0,eo,Ge=0,oo=!1,st=-100,at=-1;const Pt=Array.from({length:3},(h,E)=>({seed:E*53+5,y:21+E*4,x:[-3.5,3.5,-5,4.6][E],way:E%2?1:-1,pace:13+E*2.3})),it=(h,E,I)=>{Q+=h;const D=wt(Q);a.step(h,D,E),q.step(h,D,I)};for(const h of q.people)h.shown=Ce(h.seed,7)<.9;for(let h=0;h<530;h++)it(.1,.8,.9);function Ae(h,E,I,D=!0){i.render({container:E,target:h,clear:D,clearColor:[...I,1]})}return{draw(h){const{t:E,still:I,hour:D,day:Z,sunset:te,rain:ee,snow:se,storm:fe,flash:Mo,wants:oe,state:me}=h,le=1-Z-te*.55,We=Et(D),qo=I||eo===void 0?0:Math.max(0,Math.min(.1,E-eo));eo=E;const rt=Ot(D)*(1-.22*ee-.3*fe)*.85+.15+(D>7&&D<18?.4:0),St=Math.min(1.2,We.traffic*me.trafficLevel),Po=Rt(D);for(let x=qo;x>0;x-=.034)it(Math.min(.034,x),St,rt);const to=wt(Q),Ct=oe("unifiedWind")?Nt(E,fe,ee,se):.3+fe*.7,{width:So,height:so}=i,nt=me.lowPower?1:so<1200?1.25:1,Fe=Math.round(So*nt),He=Math.round(so*nt);(C.width!==Fe||C.height!==He)&&(Y.resize(Fe,He,1),L.resize(Math.round(Fe/2),Math.round(He/2),1));const[ao,Co]=h.way,lt=[$e[0]+ao*2.2,$e[1]-Co*.8,$e[2]+ao*.8];t.uAhead.set(ks(t.uCamera,lt,[yt[0]+ao*13-Co*5,0,yt[2]+ao*7+Co*11],So/so)),t.uEye.set(lt),t.uTime=Q%7200,t.uNight=le,t.uWet=Math.max(oe("puddles")?h.wet:h.wet*.5,ee*.8),t.uPuddles=+oe("puddles"),t.uRain=ee,t.uSnow=se,t.uWind=Ct,t.uFlash=Mo*+oe("lightning"),t.uOpen=Po?1:0,t.uNeon=me.neonLevel*(.35+.65*We.neon)*1.15,t.uOffice=We.office*.8,t.uHomes=We.homes*.72,t.uFilms=+(oe("films")&&!I),t.uFairy=+h.festive;const xe=t.uGrit=me.grit,To=h.ads&&oe("holoAds")?me.neonLevel*(.22+.78*le):0;t.uHolo=To,t.uSignals.set([to.avenue,to.side,to.walk,to.left]);const io=Math.max(ee*.85,se*.7,fe),ct=1-io,Lo=(x,V,j)=>[0,1,2].map(J=>x[J]*(1-Z-te)+V[J]*Z+j[J]*te),Uo=Lo([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(x=>x*(1-.35*io)*(1+.25*se));t.uSkyColour.set(Uo),t.uSun.set(Bo(te>Z?[-.72,.34,.52]:[-.52,.78,.36])),t.uSunColour.set(Lo([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(x=>x*ct*ct));const Tt=oe("haze")?me.fogLevel:0;t.uHaze.set([...Lo([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map(x=>x*(1+.3*io)),(.0014-6e-4*Z+.0026*ee+.002*fe+.0045*se+8e-4*te)*Tt]);const Lt=t.uNeon,ut=.12+.88*le;for(const{s:x,light:V}of G){if(V.rough){x.alpha=xe>.12?V.power/Re*(1+.3*Math.sin(Q*11+V.x)+.2*Math.sin(Q*17.3+V.z))*(.3+.7*le):0;continue}if(V.pole){const j=.3*xe,J=V.seed<j+.12*xe;x.alpha=V.seed<j?0:Math.min(1,V.power*1.35/Re*ut)*(1-.22*xe)*(J?.4+.5*+(Math.sin(Q*29+V.seed*80)>-.2):1);continue}if(V.seed!==void 0&&!V.market&&V.seed*7.31%1<.17*xe&&V.seed!==.5&&V.seed!==.3){x.alpha=0;continue}{const j=V.seed&&V.seed>.86&&!V.market?.75+.25*Math.sin(Q*23+V.seed*90):1;x.alpha=Math.min(1,V.power*1.35/Re*ut*j*(V.market?+Po*(.94+.06*Math.sin(Q*5+V.seed*60)):V.seed!==void 0?Lt:1))}}for(const{s:x,spill:V}of $)x.alpha=Math.min(1,V.power/Re*To*(.92+.08*Math.sin(Q*7+V.seed*60))*(V.seed>.88?.3+.5*+(Math.sin(Q*3.1+V.seed*9)>.1):1));ve.clear(),Ve.clear(),qe.forEach(x=>x.list.clear());let ro=0;const Ut=oe("traffic"),de=Math.max(le,.5*te,.45*io)*1,Vt=(x,V,j,J,ie,Pe=1)=>{const he=e[ro],be=r[ro];if(!he||!be)return;ro++;const Fo=Math.cos(j),Ho=-Math.sin(j);he.visible=be.visible=de>.02,he.position.set(x+Fo*J/2,V+Ho*J/2),he.rotation=Math.atan2(Ho,Fo),he.width=17,he.height=9.5,he.alpha=.3*de*Pe,be.position.set(x-Fo*(J/2+.7),V-Ho*(J/2+.7)),be.width=be.height=5,be.alpha=(.05+.26*ie)*de*Pe};if(Ut)for(const x of a.fleet){if(x.away>0)continue;const{x:V,z:j,turn:J}=It(x),ie=ho[x.kind],Pe=x.kind===0&&Ce(x.seed,9)<.42?1:x.kind===2?2:0;qe[x.kind].list.add(V,0,j,J,x.seed%997,x.brake,Pe,de),Ve.add(V,0,j,J,ie.long/2+.35,x.kind===3?.5:1.25,.8,0),Vt(V,j,J,ie.long,x.brake,x.kind===3?.6:1),qo&&x.v>6&&Math.abs(j)<4&&Q-st>15&&(st=Q,k(Math.sign(V)||1))}if(oe("cars"))for(const x of Pt){const V=((x.seed*37+Q*x.pace)%330-90)*-x.way-60;qe[4].list.add(x.x+Math.sin(Q*.3+x.seed)*.6,x.y+Math.sin(Q*.5+x.seed)*.5,V,x.way>0?Math.PI/2:-Math.PI/2,x.seed,.7,0,Math.max(.4,de))}const no=Math.floor(Q/78),ft=Q-no*78,Vo=oe("cars")&&xe>.2&&(I||ft<26),Ie=I?9:ft;if(K.forEach(x=>x.visible=Vo),B.visible=Vo&&de>.1,t.uSpot=0,Vo){const x=no%2?-1:1,V=x*(62-Ie*5.6),j=-4+3*Math.sin(Ie*.4),J=25+Math.sin(Ie*.7),ie=j+11*Math.sin(Ie*.83),Pe=V-x*12+7*Math.sin(Ie*.57+1);qe[4].list.add(j,J,V,x>0?Math.PI/2:-Math.PI/2,3,0,3,Math.max(.4,de)),K.forEach((he,be)=>{he.position.set(j+(be?5:-5),V),he.width=he.height=26,he.alpha=.28*de*+((Q*2.3+be*.5)%1>.5)}),B.position.set(ie,Pe),B.width=B.height=10,B.alpha=.62*de,t.uSpotFrom.set([j,J-.3,V]),t.uSpotTo.set([ie,.1,Pe]),t.uSpot=de,qo&&at!==no&&(at=no,y(x>0?1:-1))}const Ee=oe("trains")&&We.trains>.03?$t(Q):void 0;c.forEach(([x,V],j)=>{const J=Ee?Ee.way*(Ee.along-j*18.2):999;if(x.visible=V.visible=Math.abs(J)<110&&le>.05,!Ee)return;const ie=Ee.way>0?-38.8:-43.2;qe[5].list.add(J,10.6,ie,Ee.way>0?0:Math.PI,j,0,5,de),x.position.set(J,ie+3),V.position.set(J,ie+6),x.width=V.width=26,x.height=V.height=16,x.alpha=.16*le,V.alpha=.06*le});for(let x=ro;x<e.length;x++)e[x].visible=r[x].visible=!1;Ge=0;for(const x of q.people){if(!x.shown||Ce(x.seed,7)>rt)continue;Ge++;const V=ee>.15?Ce(x.seed,21)<.84:se>.4?Ce(x.seed,21)<.3:!1,j=.92+.17*Ce(x.seed,31);ve.add(x.x,x.z,x.turn,x.phase,x.seed%997,x.v,+V,j),Ve.add(x.x,0,x.z,x.turn,V?.62:.46,V?.62:.5,.62,0)}if(Po&&ee<.3)for(const{x,y:V,z:j,turn:J,seed:ie}of qt)Ge++,ve.add(x,j,J+.12*Math.sin(Q*.4+ie),Math.PI,ie,0,0,V*2+1);tt.forEach((x,V)=>{(V+.5)/tt.length>xe*.95||ee>.5&&V>24||(Ge++,ve.add(x.x,x.z,x.turn+.1*Math.sin(Q*.23+x.seed),Math.PI,x.seed,0,0,.98),Ve.add(x.x,0,x.z,0,.5,.5,.6,0))}),ve.send(jo),Ve.send(Jo),qe.forEach(x=>x.list.send(x.mesh)),mo.visible=oe("steam");const ht=Math.max(ee,se)*Math.min(1,me.fallLevel);Je.visible=ht>.03&&!I,Je.geometry.instanceCount=Math.max(1,Math.round(Wo*Math.min(1,ht*(se>ee?1:.6+.4*fe))));for(const[x,V]of[[g,m.low],[H,m.high]])i.render({container:x.outer,target:V,clearColor:[0,0,0,0]}),V.source.updateMipmaps();const{uHaze:Ao}=t,lo=[Ao[0],Ao[1],Ao[2]];if(oe("reflections")||t.uWet>.05){t.uMirror=-1,t.uSize.set([Fe/2,He/2]),l.update(),Xe.visible=xe>.1,Xe.geometry.instanceCount=Math.max(1,Math.min(90,Math.round(66*xe))),Zo.visible=To>.01;for(const x of go)x.state=p;Ae(L,Ze,Uo),Ae(L,Qe,Uo,!1),P.source.updateMipmaps()}t.uMirror=1,t.uSize.set([Fe,He]),l.update();for(const x of go)x.state=U;Ae(Y,Ze,lo),Ae(Y,yo,lo,!1),Ae(Y,Qe,lo,!1),Ae(Y,bo,lo,!1),C.source.updateMipmaps();const _e=ko.uniforms;_e.uPixel.set([1/Fe,1/He]),_e.uFinish.set([me.glowLevel*1.1,oe("vignette")?.5:0,oe("grain")?.03:0,1+.35*le-.12*te]),_e.uTime=I?0:Q%60,_e.uNight=le,_e.uRough=Math.min(1,xe*(.35+.65*le)),ko.update(),ot.scale.set(So,so),i.render({container:zo,clear:!0}),oo=!0},rest(){eo=void 0,oo=!1},snapshot:()=>({market:oo,marketPeople:oo?Ge:0}),dispose(){et=!0,Qe.destroy({children:!0}),bo.destroy({children:!0}),Xo.destroy(!0),Ze.destroy({children:!0}),yo.destroy({children:!0}),zo.destroy({children:!0}),g.outer.destroy({children:!0}),H.outer.destroy({children:!0}),new Set(R).forEach(h=>h.destroy()),L.destroy(),Y.destroy(),P.destroy(!0),C.destroy(!0),Object.values(m).forEach(h=>h.destroy(!0)),f.destroy(!0),n.round.destroy(!0),n.beam.destroy(!0)}}}export{Ss as createStreet};
