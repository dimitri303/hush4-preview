import{h as he,T as Mo,S as No,U as Ro,d as vo,n as Wo,j as po,o as ze,i as Me,b as Ce,M as Io,q as at,t as rt,w as it,B as mo,u as Pe,v as nt,x as lt,c as ct}from"./index-zfn5c-Ss.js";const ve=9,Te=7,X=17,J=13,_o={avenue:13.4,side:15.4},Ge=112,xo=66;function $o(a){const o=(a%xo+xo)%xo;return{avenue:o<22?2:o<25?1:0,side:o>=26&&o<40?2:o>=40&&o<43?1:0,walk:o>=45&&o<57?2:o>=57&&o<62?1:0,left:o>=45&&o<62?62-o:0}}const Ye=[{name:"car",long:4.5},{name:"van",long:5},{name:"bus",long:10.6},{name:"scooter",long:1.9}],je=[{avenue:!0,way:-1,across:-2.5},{avenue:!0,way:-1,across:-6.4},{avenue:!0,way:1,across:2.5},{avenue:!0,way:1,across:6.4},{avenue:!1,way:1,across:-3.3},{avenue:!1,way:-1,across:3.3}];function ut(a){const o=[],P=m=>{const r=a();return r<.56?0:r<.76?1:r<.84&&m?2:3};je.forEach((m,r)=>{const M=m.avenue?7:5;for(let b=0;b<M;b++)o.push({lane:r,kind:P(m.avenue),seed:Math.floor(a()*1e6),s:b*2*Ge/M+a()*8,v:8,brake:0,away:0})});const w=je.map((m,r)=>o.filter(M=>M.lane===r));return{fleet:o,step(m,r,M){w.forEach((b,C)=>{const{avenue:v}=je[C],s=v?r.avenue:r.side,d=Ge-(v?_o.avenue:_o.side);b.sort((c,u)=>u.s-c.s),b.forEach((c,u)=>{if(c.away>0){c.away-=m;const l=b.reduce((n,z)=>z!==c&&z.away<=0?Math.min(n,z.s-Ye[z.kind].long):n,1e9);c.away<=0&&(l<9?c.away=.6:(c.s=0,c.v=Math.min(8,l/3),c.kind=P(v),c.seed=Math.floor(a()*1e6)));return}const f=Ye[c.kind].long,k=(v?10.5:8)*(.85+.3*he(c.seed,4)),h=b.slice(0,u).reverse().find(l=>l.away<=0);let A=h?h.s-Ye[h.kind].long/2-c.s-f/2:1e3,E=h?c.v-h.v:0;const W=d-c.s-f/2;s<2&&W>-.5&&W<A&&c.v*c.v/2/5.5<W+1&&(A=Math.max(.05,W),E=c.v);const e=1.7+Math.max(0,c.v*1.1+c.v*E/5),t=2.4*(1-(c.v/k)**4-(e/Math.max(.1,A))**2),i=Math.max(-8,t);c.v=Math.max(0,c.v+i*m),c.s+=c.v*m,c.brake+=((i<-.7||c.v<.3?1:0)-c.brake)*Math.min(1,m*8),c.s>Ge*2&&(c.away=.5+a()*5/Math.max(.08,M))})})}}}function ft({lane:a,s:o}){const{avenue:P,way:w,across:m}=je[a],r=w*(o-Ge);return P?{x:m,z:r,turn:w>0?-Math.PI/2:Math.PI/2}:{x:r,z:m,turn:w>0?0:Math.PI}}const go=[[-1,1],[1,1],[1,-1],[-1,-1]];function ht(a,o,P){const w=(s,d)=>s+(d-s)*a(),m=s=>{const[d,c]=go[s];return[d*w(9.5,14.2),c*w(7.6,10.4)]},r=(s,d)=>{const[c,u]=go[s];return a()<.56?[c*w(9.7,13.6),u*(u>0?13+34*d:13+84*d)]:[c*(17+50*d),u*w(7.7,10)]},M=Array.from({length:o},(s,d)=>{const c=Math.floor(a()*4),[u,f]=r(c,a()),[k,h]=m(c);return{seed:d*7919+13,x:u,z:f,turn:0,v:0,phase:a()*6,pace:w(1.05,1.65),tx:k,tz:h,corner:c,task:"in",rest:0,shown:!0}}),b=new Map,C=(s,d)=>Math.floor(s+200)*1e3+Math.floor(d+200);function v(s,d,c){if(s.task==="in")a()<.3?(s.task="out",[s.tx,s.tz]=r(s.corner,1)):(s.task="wait",s.rest=a()*1.6);else if(s.task==="wait"){if(d.walk!==2||(s.rest-=.1)>0)return;s.corner=(s.corner+(a()<.42?2:a()<.5?1:3))%4,s.task="cross",[s.tx,s.tz]=m(s.corner)}else if(s.task==="cross"){const[u,f]=go[s.corner],k=P.filter(([h,A])=>h*u>0&&A*f>0);if(k.length&&a()<.36){const[h,A,E]=k[Math.floor(a()*k.length)];s.task="browse",s.rest=w(8,30),s.tx=h+w(-.8,.8)*Math.abs(Math.sin(E)),s.tz=A+w(-.8,.8)*Math.abs(Math.cos(E)),s.turn=E}else s.task="out",[s.tx,s.tz]=r(s.corner,1)}else s.task==="browse"?(s.task="in",[s.tx,s.tz]=m(s.corner)):(s.corner=Math.floor(a()*4),[s.x,s.z]=r(s.corner,1),[s.tx,s.tz]=m(s.corner),s.task="in",s.shown=a()<c)}return{people:M,step(s,d,c){b.clear();for(const u of M)if(u.shown){const f=C(u.x,u.z),k=b.get(f);k?k.push(u):b.set(f,[u])}for(const u of M){const f=u.tx-u.x,k=u.tz-u.z,h=Math.hypot(f,k);let A=0,E=0;if(h>.45){const n=u.pace*(u.task==="cross"?d.walk===2?1.12:1.9:1);A=f/h*n,E=k/h*n}else u.task==="browse"&&u.rest>0?u.rest-=s:v(u,d,c);if(u.shown)for(let n=-1;n<=1;n++)for(let z=-1;z<=1;z++)for(const q of b.get(C(u.x+n,u.z+z))??[]){const y=u.x-q.x,S=u.z-q.z,I=Math.hypot(y,S);if(q===u||I>.95||I<.001)continue;const L=(.95-I)*1.9/I;A+=y*L-S*L*.35,E+=S*L+y*L*.35}const W=Math.hypot(A,E),e=h>.45?1:.35,t=2.6,i=W>t?t/W:1;u.x+=A*i*e*s,u.z+=E*i*e*s,u.v+=((h>.45?Math.min(W,t):0)-u.v)*Math.min(1,s*6),u.phase+=u.v*s*4.4;const l=h>.45?Math.atan2(-E,A):(u.task==="browse",u.turn);u.turn+=Math.atan2(Math.sin(l-u.turn),Math.cos(l-u.turn))*Math.min(1,s*5)}}}}function dt(a){const P=Math.floor(a/47),w=(a-P*47)*17-140;return w>220?void 0:{way:P%2?-1:1,along:w}}const F={ground:1,facade:2,roof:3,sign:4,poster:5,lamp:6,cloth:7,leaf:8,goods:9,gloss:10},vt=a=>[16,8,0].map(o=>((a>>o&255)/255)**2.2);function ie(){const a=[],o=[];let P={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0};const w=(r,M,b,C)=>{const v=vt(P.colour);return a.push(...r,...M,b,C,...v,P.glow,P.kind,P.seed,P.sway,P.extra),a.length/16-1},m={use(r){return P={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0,...r},m},quad(r,M,b,C,v=[0,0,1,1]){const s=[M[0]-r[0],M[1]-r[1],M[2]-r[2]],d=[C[0]-r[0],C[1]-r[1],C[2]-r[2]],c=[s[1]*d[2]-s[2]*d[1],s[2]*d[0]-s[0]*d[2],s[0]*d[1]-s[1]*d[0]],u=Math.hypot(...c)||1,f=c.map(h=>h/u),k=[w(r,f,v[0],v[1]),w(M,f,v[2],v[1]),w(b,f,v[2],v[3]),w(C,f,v[0],v[3])];return o.push(k[0],k[1],k[2],k[0],k[2],k[3]),m},box([r,M,b],[C,v,s],d=0){const c=Math.cos(d),u=Math.sin(d),f=(k,h,A)=>[r+k*C/2*c+A*s/2*u,M+h*v/2,b-k*C/2*u+A*s/2*c];return m.quad(f(-1,-1,1),f(1,-1,1),f(1,1,1),f(-1,1,1)).quad(f(1,-1,-1),f(-1,-1,-1),f(-1,1,-1),f(1,1,-1)),m.quad(f(1,-1,1),f(1,-1,-1),f(1,1,-1),f(1,1,1)).quad(f(-1,-1,-1),f(-1,-1,1),f(-1,1,1),f(-1,1,-1)),m.quad(f(-1,1,1),f(1,1,1),f(1,1,-1),f(-1,1,-1))},turned([r,M,b],C,v=10,s=1){const d=a.length/16;return C.forEach(([c,u],f)=>{const[k,h]=C[Math.max(0,f-1)],[A,E]=C[Math.min(C.length-1,f+1)],W=Math.hypot(E-h,A-k)||1,e=(E-h)/W,t=(k-A)/W;for(let i=0;i<=v;i++){const l=i/v*Math.PI*2;if(w([r+Math.cos(l)*c,M+u,b+Math.sin(l)*c*s],[Math.cos(l)*e,t,Math.sin(l)*e],i/v,f/(C.length-1)),f&&i){const n=d+f*(v+1)+i;o.push(n-v-2,n-1,n,n-v-2,n,n-v-1)}}}),m},wire(r,M,b=.05){m.quad([r[0],r[1]-b,r[2]],[M[0],M[1]-b,M[2]],[M[0],M[1]+b,M[2]],[r[0],r[1]+b,r[2]]);const C=M[0]-r[0],v=M[2]-r[2],s=Math.hypot(C,v)||1,d=-v/s*b,c=C/s*b;return m.quad([r[0]-d,r[1],r[2]-c],[M[0]-d,M[1],M[2]-c],[M[0]+d,M[1],M[2]+c],[r[0]+d,r[1],r[2]+c])},build:()=>({data:new Float32Array(a),indices:new Uint32Array(o)})};return m}const Le=12,jo=12,Ae=[16727406,3528447,16757575,16734774,8257435,13069311,16771520,16732064,5213439,16765503,5963736,16740416];function pt(a){const o=ie(),P=[],w=[],m=[],r=[],M=[],b=(e,t)=>e+(t-e)*a(),C=e=>e[Math.floor(a()*e.length)],v=5527647,s=1776674,d=[7037532,8024168,5595243,9076080,5065298,7625296,6253158,8422026];function c(e,t,i,l,n,z=Math.floor(a()*Le)){const q=l*.25,y=a(),S=Ae[z%12],I=z/Le,L=[I,.5,I+1/Le,0],H=3.1;o.use({colour:s}).box([e,t,i],n==="z"?[q+.16,l+.16,.3]:[.3,l+.16,q+.16]),o.use({kind:F.sign,glow:H,seed:y}),n==="z"?o.quad([e-q/2,t-l/2,i+.17],[e+q/2,t-l/2,i+.17],[e+q/2,t+l/2,i+.17],[e-q/2,t+l/2,i+.17],L):o.quad([e-.17,t-l/2,i-q/2],[e-.17,t-l/2,i+q/2],[e-.17,t+l/2,i+q/2],[e-.17,t+l/2,i-q/2],L),P.push({x:n==="z"?e:e-2,z:n==="z"?i+2:i,r:l*1.05+1.5,colour:S,power:.36,high:!0,seed:y},{x:n==="z"?e:e-3,z:n==="z"?i+3:i,r:9,colour:S,power:.28*Math.max(.15,1-t/26),seed:y})}function u(e,t,i,l=Math.floor(a()*jo)){const n=a(),z=Math.floor(l/3),q=l%3/3,y=.5+z/8,S=Ae[(l*5+2)%12];o.use({kind:F.sign,glow:2.6,seed:n}).quad(e,t,[t[0],t[1]+i,t[2]],[e[0],e[1]+i,e[2]],[q,y+1/8,q+1/3,y]),P.push({x:(e[0]+t[0])/2+(e[2]===t[2]?0:-2),z:(e[2]+t[2])/2+(e[2]===t[2]?2:0),r:8,colour:S,power:.5,seed:n})}function f(e,t,i,l){o.use({kind:F.poster,glow:1.9,seed:l,extra:1}).quad(e,t,[t[0],t[1]+i,t[2]],[e[0],e[1]+i,e[2]],[0,1,1,0]);const n=-(t[2]-e[2]),z=t[0]-e[0],q=Math.hypot(n,z)||1;o.use({colour:v});for(let y=0;y<=4;y++){const S=y/4;o.wire([e[0]+(t[0]-e[0])*S,e[1]-.3,e[2]+(t[2]-e[2])*S],[e[0]+(t[0]-e[0])*S-z/q*0,e[1]-1.6,e[2]+(t[2]-e[2])*S],.07)}P.push({x:(e[0]+t[0])/2-n/q*-4,z:(e[2]+t[2])/2+z/q*4,r:20,colour:16763296,power:.5,high:!0,seed:0})}function k(e,t,i,l,n,z){const q=t-e,y=l-i;o.use({kind:F.roof,colour:C([4934997,5722959,4147022,5917253]),seed:a()}).quad([e,n,l],[t,n,l],[t,n,i],[e,n,i],[0,0,q,y]),o.use({colour:6973290,seed:.3});for(const H of[i+.15,l-.15])o.box([(e+t)/2,n+.45,H],[q,.9,.3]);for(const H of[e+.15,t-.15])o.box([H,n+.45,(i+l)/2],[.3,.9,y-.6]);if(z)return;const S=e+q*b(.2,.8),I=i+2.6;o.use({colour:7828076,seed:.5}).box([S,n+1.4,I],[3.2,2.8,3.2]).use({colour:2830390}).box([S,n+1.1,I+1.62],[1,2.1,.06]),o.use({colour:16767392,glow:4,kind:F.lamp}).box([S,n+2.45,I+1.7],[.5,.16,.16]),P.push({x:S,z:I+2.6,r:3.6,colour:16761466,power:.5,high:!0});const L=Math.max(1,Math.floor(y/8));for(let H=0;H<L;H++){const N=i+y*(H+.62)/L,g=Math.floor(b(2,Math.min(7,q/2)));for(let T=0;T<g;T++){const _=e+1.6+T*1.75;if(_>t-1.4)break;o.use({colour:10132638,seed:a()}).box([_,n+.65,N],[1.35,1.1,1]),o.use({colour:1381914,extra:5,seed:a()}).turned([_,n+1.21,N],[[.44,0],[.42,.03],[.01,.03]],12)}o.use({colour:8093574}).box([e+q*.5,n+.22,N+1.1],[q*.8,.16,.16]).box([e+q*.5,n+.22,N+1.4],[q*.8,.1,.1])}if(a()<.55){const H=t-2.6,N=l-2.8;o.use({colour:10259316,seed:a()}).turned([H,n+1.5,N],[[1.3,0],[1.34,1.2],[1.3,2.4],[.1,3]],14).use({colour:v});for(const[g,T]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.box([H+g*.85,n+.75,N+T*.85],[.12,1.5,.12])}if(a()<.6){const H=e+q*.3,N=i+y*.3,g=b(4,9);o.use({colour:v}).wire([H,n,N],[H,n+g,N],.06),o.box([H,n+g/2,N],[.12,g,.12]).use({colour:16722464,kind:F.lamp,glow:5,seed:.77,extra:2}).box([H,n+g,N],[.28,.28,.28])}if(a()<.5){const H=i+y*.5,N=e+1.5,g=Math.min(t-1.5,N+7);o.use({colour:v}).box([N,n+1.1,H],[.08,2.2,.08]).box([g,n+1.1,H],[.08,2.2,.08]).wire([N,n+2.1,H],[g,n+2.1,H],.025);for(let T=N+.5;T<g-.6;T+=.95)o.use({colour:C([14210248,9348792,12085852,13218410,5991306]),kind:F.cloth,sway:1,extra:3}).quad([T,n+1.05,H],[T+.7,n+1.05,H],[T+.7,n+2.1,H],[T,n+2.1,H]).quad([T+.7,n+1.05,H-.02],[T,n+1.05,H-.02],[T,n+2.1,H-.02],[T+.7,n+2.1,H-.02])}a()<.5&&w.push({x:e+q*.7,y:n+1.4,z:i+y*.4,size:1.6,rise:5,warm:.1,market:!1})}function h(e,t,i,l,n,z=Math.floor(a()*4),q=!0,y=0,S=!1){const I=a(),L=C(d);m.push({x0:e,x1:t,z0:i,z1:l,h:n});const H=(g,T)=>{const _=Math.hypot(T[0]-g[0],T[2]-g[2]);o.use({kind:F.facade,colour:L,seed:z+I*.98,glow:q?1:0,extra:_}).quad([g[0],0,g[2]],[T[0],0,T[2]],[T[0],n,T[2]],[g[0],n,g[2]],[0,0,_,n])};if(H([e+y,0,l],[t,0,l]),H([e,0,i],[e,0,l-y]),y&&H([e,0,l-y],[e+y,0,l]),H([t,0,l],[t,0,i]),H([t,0,i],[e,0,i]),y?o.use({kind:F.roof,colour:4934997,seed:.4}).quad([e+y,n,l],[t,n,l],[t,n,i],[e+y,n,i],[0,0,9,9]).quad([e,n,l-y],[e+y,n,l],[e+y,n,i],[e,n,i],[0,0,9,9]):k(e,t,i,l,n,S),z===0)for(let g=7.2;g<n-2;g+=3.2)for(const[T,_,re,me]of[[e+1,l,t-1,l],[e,i+1,e,l-1]]){const Z=_===me,ne=Z?re-T:me-_,oe=(T+re)/2,le=(_+me)/2;o.use({colour:L,seed:I}).box(Z?[oe,g-.1,le+.6]:[oe-.6,g-.1,le],Z?[ne,.2,1.2]:[1.2,.2,ne]),o.use({colour:9277588,seed:I}).box(Z?[oe,g+.5,le+1.17]:[oe-1.17,g+.5,le],Z?[ne,1,.07]:[.07,1,ne]);for(let xe=1.5;xe<ne-1;xe+=b(2.4,6)){const ce=Z?[T+xe,g+.4,le+.7]:[oe-.7,g+.4,_+xe];a()<.5?o.use({colour:11053220}).box(ce,[.8,.75,.8]):o.use({colour:C([13156528,9348792,12085852,5991306,13214282]),kind:F.cloth,sway:1,extra:3}).box([ce[0],g+1.25,ce[2]],Z?[1.3,1.2,.05]:[.05,1.2,1.3])}}else for(let g=4.4;g<n;g+=z===2?3.2:6.4)o.use({colour:L,seed:I}).box([(e+y+t)/2,g,l+.12],[t-e-y,.3,.3]).box([e-.12,g,(i+l-y)/2],[.3,.3,l-i-y]);if(!q)return;if(n>14&&(l<0&&l>-30&&(c(e+y+1.3,b(9,n-7),l+1,b(6,9),"z"),t-e>12&&c(t-1.4,b(9,n-6),l+1,b(5,8),"z")),e>0))for(let g=i+2;g<l-y-1;g+=b(5,9))c(e-1.1,b(7.5,Math.min(n-5,22)),g,b(4,8),"x");const N=(g,T,_)=>{for(let re=g+.6;re<T-3;re+=6)_(re,Math.min(T-.4,re+4.6))};l<0&&l>-30&&N(e+y,t,(g,T)=>u([g,4.1,l+.3],[T,4.1,l+.3],1.15)),e>0&&e<20&&N(i,l-y,(g,T)=>u([e-.3,4.1,g],[e-.3,4.1,T],1.15))}h(X,34,-34,-J,31,1,!0,8);{const t=[X-.3,8,-J-8.1],i=[X+7.8,8,-J+.4];f(t,i,5.1,0),f([t[0],8+6.4,t[2]],[i[0],8+6.4,i[2]],5.1,3),f([t[0],8+12.8,t[2]],[i[0],8+12.8,i[2]],5.1,5)}h(35,50,-33,-J,22,0),h(51,66,-35,-J,28,2),h(67,90,-34,-J,19,3),h(X,33,-68,-48,26,3),h(34,56,-70,-48,38,1,!1),h(57,84,-70,-48,30,2,!1),h(X,36,-94,-69,40,2),h(37,66,-100,-72,48,1,!1),h(X,40,-150,-96,52,1,!1),h(-32,-X,-33,-J,24,3),h(-47,-33,-33,-J,32,0),h(-66,-48,-34,-J,21,2),h(-34,-X,-66,-48,34,1),h(-60,-35,-68,-48,26,0,!1),h(-38,-X,-94,-68,30,3),h(-70,-39,-98,-70,44,2,!1),h(-44,-X,-150,-97,46,1,!1),h(-31,-X,J,27,11,3,!1,0,!0),h(-46,-32,J,29,14.5,0,!1),h(-32,-X,28,46,9,2,!1),h(-70,-47,J,40,12,3,!1),h(X,32,J,26,8.5,3),h(33,47,J,28,13,0),h(48,70,J,30,10,2),h(X,38,27,46,12,2);{o.use({colour:7031347,seed:.2}).box([(-29.5+-18.5)/2,11+.12,45/2],[-18.5- -29.5,.2,7]);for(const z of[-29.5,-18.5])for(const q of[19,26])o.use({colour:3812386}).box([z,11+1.6,q],[.14,3.2,.14]);for(let z=0;z<=4;z++){const q=19+7*z/4;for(let y=0;y<=12;y++){const S=y/12,I=.55*Math.sin(S*Math.PI);o.use({colour:16758629,glow:5,kind:F.lamp,seed:a(),sway:.4}).turned([-29.5+(-18.5- -29.5)*S,11+3.05-I,q],[[.02,0],[.1,.08],[.02,.17]],6)}o.use({colour:s}).wire([-29.5,11+3.2,q],[(-29.5+-18.5)/2,11+2.68,q],.015).wire([(-29.5+-18.5)/2,11+2.68,q],[-18.5,11+3.2,q],.015)}for(let z=0;z<6;z++){const q=-27.9+z%3*3.9,y=19+1.8+Math.floor(z/3)*3.4;o.use({colour:9067064}).turned([q,11+.8,y],[[.02,0],[.5,0],[.5,.06],[.01,.06]],10).box([q,11+.5,y],[.1,.7,.1]);for(const S of[-1,1])o.use({colour:3025452}).box([q+S*.85,11+.45,y],[.42,.5,.42]);for(const S of[-1,1])a()<.8&&r.push({x:q+S*.8,y:11+.2,z:y+b(-.3,.3),turn:S>0?Math.PI:0,seed:Math.floor(a()*900)});o.use({colour:16765066,glow:4,kind:F.lamp}).box([q,11+.95,y],[.1,.14,.1])}P.push({x:-24,z:22.5,r:8.5,colour:16754002,power:1.1,high:!0})}{o.use({colour:7171955,seed:.6}).box([0,10.4-.6,-41],[260,1.3,9]).use({colour:8619658}).box([0,10.4+.55,-41+4.4],[260,1,.22]).box([0,10.4+.55,-41-4.4],[260,1,.22]),o.use({colour:10264485,kind:F.gloss});for(const i of[-2.9,-1.5,1.5,2.9])o.box([0,10.4+.12,-41+i],[260,.12,.1]);for(let i=-96;i<=96;i+=16)o.use({colour:7171955,seed:.6}).box([i,10.4/2-.5,-41],[1.7,10.4-1,2.4]),o.use({colour:v}).box([i+8,10.4+2.8,-41-4.2],[.2,4.6,.2]).box([i+8,10.4+5,-41],[.14,.14,8.6]);for(let i=-14;i<=14;i+=7)o.use({colour:16769712,glow:4,kind:F.lamp}).box([i,10.4-1.32,-41+3.6],[1.6,.1,.2]),P.push({x:i,z:-39,r:7,colour:16765338,power:.6})}const A=(e,t,i,l,n=!0)=>{o.use({colour:3948614}).box([e,3.6,t],[.16,7.2,.16]).box([e+i*.9,7.15,t+l*.9],[Math.abs(i)*1.9+.1,.1,Math.abs(l)*1.9+.1]),o.use({colour:n?16767400:13624575,glow:6,kind:F.lamp}).box([e+i*1.6,7.05,t+l*1.6],[Math.abs(i)*.7+.28,.09,Math.abs(l)*.7+.28]),P.push({x:e+i*2,z:t+l*2,r:11,colour:n?16763276:11850495,power:.62})};for(const e of[-84,-66,-50,-30,-18,18,30,42])for(const t of[-1,1])A(t*(ve+.5),e,-t,0);for(const e of[-60,-44,-28,28,44,60])for(const t of[-1,1])A(e,t*(Te+.4),0,-t,!1);for(const[e,t]of[[-1,1],[1,1],[1,-1],[-1,-1]]){const i=e*(ve+.7),l=t*(Te+.7);o.use({colour:3159098}).box([i,3,l],[.18,6,.18]).box([i-e*1.8,5.9,l],[3.6,.12,.12]).box([i,5.4,l-t*1.2],[.12,.12,2.4]),o.use({colour:1316378}).box([i-e*3,5.9,l],[1.35,.46,.3]).box([i,5.4,l-t*2.1],[.3,.46,1.35]).box([i,2.9,l],[.4,.8,.4]),P.push({x:e*5.5,z:t*4.6,r:13,colour:16767144,power:.62});for(let n=0;n<3;n++)o.use({kind:F.lamp,colour:[2490288,16758058,16723748][n],glow:7,extra:10+n}).box([i-e*3+(n-1)*.42,6,l],[.34,.36,.36]),o.use({kind:F.lamp,colour:[2490288,16758058,16723748][n],glow:7,extra:13+n}).box([i,5.5,l-t*2.1+(n-1)*.42],[.36,.36,.34]);for(let n=0;n<2;n++)o.use({kind:F.lamp,colour:[2490288,16723748][n],glow:7,extra:16+n}).box([i,2.7+n*.36,l],[.44,.3,.44])}o.use({colour:789777});for(const e of[18,-18])for(let t=0;t<3;t++){let i=[e,8.4+t*.5,46];for(const l of[30,14,-14,-30]){const n=[e,8.4+t*.5,l],z=[e,7.8+t*.5,(i[2]+l)/2];o.wire(i,z,.03).wire(z,n,.03),i=n}}for(const e of[-90,-78,-60,-26,24,36])for(const t of[-1,1]){const i=t*(ve+1.3),l=b(4.2,5.6);o.use({colour:3877922}).box([i,l*.35,e],[.24,l*.7,.24]).use({colour:2762274}).box([i,.06,e],[1.5,.1,1.5]);for(let n=0;n<9;n++){const z=n*2.4,q=b(.2,1.1),y=b(.75,1.25);o.use({kind:F.leaf,colour:C([5008188,6060606,4020794]),seed:a(),sway:.7}).turned([i+Math.cos(z)*q,l*.6+b(0,1.6),e+Math.sin(z)*q],[[.05,-y],[y*.8,-y*.55],[y,0],[y*.75,y*.55],[.03,y*.95]],7)}}function E(e,t,i,l,n){const z={near:0,right:Math.PI/2,far:Math.PI,left:-Math.PI/2}[l],q=Math.cos(z),y=Math.sin(z),S=(g,T,_)=>[e+g*q+_*y,T,t-g*y+_*q],I=[10236712,11039788,2646122,9388632,3825476,11050118,3361135][n%7],L=i/2;o.use({colour:5914412,seed:.2}).box(S(0,.5,.55),[i*.94,1,.7],z).use({colour:3352095}).box(S(0,.9,-.95),[i*.94,1.8,.16],z);for(const g of[-L,L])for(const T of[-1,1])o.use({colour:2893346}).box(S(g*.97,1.3,T),[.09,2.6,.09],z);o.use({kind:F.goods,colour:C([14251819,13187374,14201404,9416255,14727562]),seed:n+a()*.9,glow:.7}).quad(S(-L*.92,1.03,.88),S(L*.92,1.03,.88),S(L*.92,1.03,.22),S(-L*.92,1.03,.22),[0,0,i,.66]),o.use({kind:F.cloth,colour:I,seed:a(),sway:.35,extra:1}).quad(S(-L*1.06,2.35,1.5),S(L*1.06,2.35,1.5),S(L*1.06,3.02,0),S(-L*1.06,3.02,0),[0,0,i,1]).quad(S(L*1.06,2.5,-1.25),S(-L*1.06,2.5,-1.25),S(-L*1.06,3.02,0),S(L*1.06,3.02,0),[0,0,i,1]),o.use({kind:F.cloth,colour:I,seed:a(),sway:1,extra:1}).quad(S(-L*1.06,1.98,1.52),S(L*1.06,1.98,1.52),S(L*1.06,2.36,1.5),S(-L*1.06,2.36,1.5),[0,0,i,.3]),o.use({colour:16764810,glow:6,kind:F.lamp,extra:3,seed:a()}).box(S(0,2.2,.75),[i*.7,.07,.09],z);for(const g of[-L,L])o.use({colour:n%3?16730662:16756816,glow:3.6,kind:F.lamp,extra:3,seed:a(),sway:1}).turned(S(g*1.02,1.5,1.62),[[.06,0],[.2,.1],[.25,.27],[.2,.44],[.06,.54]],9);const[H,,N]=S(0,0,1.3);if(P.push({x:H,z:N,r:5.2,colour:n%3?16751178:16757860,power:1.5,market:!0,seed:a()}),n%2===0){const[g,,T]=S(b(-L*.5,L*.5),0,.4);w.push({x:g,y:1.6,z:T,size:1.5,rise:8,warm:1,market:!0}),o.use({colour:16734748,glow:3.4,kind:F.lamp,extra:4,seed:a()}).box([g,1.06,T],[.7,.06,.4],z)}for(let g=0;g<3;g++)if(a()<.6){const T=S(-L*.7+g*L*.7,.24,1.75);o.use({colour:C([11549230,3108782,13676608])}).turned([T[0],0,T[2]],[[.2,0],[.17,.42],[.01,.44]],8)}{const g=S(L+.55,.3,-.5);o.use({colour:C([8018741,4156298])}).box(g,[.7,.6,.5],z+b(-.3,.3)).use({colour:C([13187374,9416255,14251819]),kind:F.goods,seed:a()}).box([g[0],.62,g[2]],[.58,.08,.4],z)}for(const g of[-.3,.3]){const[T,,_]=S(g*i,0,2.2);M.push([T,_,z+Math.PI/2+Math.PI])}}let W=0;for(let e=-20;e>-37;e-=5)E(15.2,e,3.9,"left",W++),E(-15.2,e,3.9,"right",W++);for(let e=17;e<42;e+=5)E(15.2,e,3.9,"left",W++),E(-15.2,e,3.9,"right",W++);for(let e=22;e<62;e+=5.2)E(e,-11.6,4.1,"near",W++),E(e+1.4,11.6,4.1,"far",W++);for(let e=-22;e>-62;e-=5.2)E(e,-11.6,4.1,"near",W++),E(e-1,11.6,4.1,"far",W++);for(let e=-58;e<=58;e+=7.4)if(Math.abs(e)>17){o.use({colour:s});for(let t=0;t<8;t++){const i=z=>6.6-1.5*Math.sin(z*Math.PI),l=t/8,n=(t+1)/8;o.wire([e,i(l),-12.5+25*l],[e,i(n),-12.5+25*n],.02)}for(let t=1;t<12;t++){const i=t/12,l=-12.5+25*i;o.use({colour:(t+Math.round(e))%3?16732456:16759648,glow:3.4,kind:F.lamp,extra:3,seed:a(),sway:1}).turned([e,6-1.5*Math.sin(i*Math.PI),l],[[.07,0],[.23,.12],[.28,.3],[.23,.48],[.07,.6]],9)}P.push({x:e,z:-5,r:9,colour:16740408,power:.5,market:!0},{x:e,z:5,r:9,colour:16744512,power:.5,market:!0})}for(const[e,t,i]of[[-16.4,-15,0],[16.5,15.4,1],[38,-12.7,0],[-40,-12.7,0]])for(let l=0;l<2;l++){const n=e+(i?0:l*1.15),z=t+(i?l*1.15:0);o.use({colour:l?13225684:11545130}).box([n,.95,z],[1.05,1.9,.8]).use({colour:l?12576511:16773336,glow:3,kind:F.goods,seed:40+l}).quad([n-.45,.7,z+.42],[n+.45,.7,z+.42],[n+.45,1.75,z+.42],[n-.45,1.75,z+.42],[0,0,2.4,1.6]),P.push({x:n,z:z+1.3,r:3.6,colour:14085375,power:.7})}for(let e=0;e<14;e++){const t=(e%2?1:-1)*(ve+.9),i=e<7?-36+e*.75:20+e*.75;o.use({colour:C([10104880,3359311,11580600])}).box([t,.55,i],[1.5,.06,.06]).use({colour:1118742});for(const l of[-.55,.55])o.box([t+l,.33,i],[.62,.62,.05])}for(const[e,t]of[[-4.2,-21],[5.4,25],[-22,2.2],[31,-2.6],[2.2,-58]])w.push({x:e,y:.1,z:t,size:2,rise:8,warm:0,market:!1});return{...o.build(),lights:P,vents:w,blocks:m,counters:M,guests:r}}const mt=()=>ie().use({kind:F.ground}).quad([-190,0,120],[190,0,120],[190,0,-230],[-190,0,-230]).build();function xt(){const a=ie();for(const o of[-1,1])a.use({sway:o<0?1:2,extra:2}).box([0,.42,o*.1],[.17,.84,.15]).use({sway:o<0?1:2,extra:4,colour:1381658}).box([.05,.05,o*.1],[.27,.1,.12]);a.use({extra:1}).turned([0,.76,0],[[.13,0],[.17,.1],[.17,.3],[.2,.52],[.16,.64],[.06,.7]],9,1.3);for(const o of[-1,1])a.use({sway:o<0?3:4,extra:1}).box([0,1.1,o*.27],[.11,.56,.1]);a.use({extra:3}).turned([.02,1.46,0],[[.04,0],[.1,.05],[.115,.14],[.1,.23],[.02,.28]],9),a.use({extra:5}).turned([-.015,1.55,0],[[.12,0],[.13,.08],[.1,.19],[.01,.23]],9),a.use({sway:6,extra:6}).box([-.02,.98,.34],[.3,.3,.1]),a.use({sway:5,extra:4,colour:2369066}).box([.12,1.7,0],[.02,.8,.02]);for(let o=0;o<8;o++){const P=o/8*Math.PI*2,w=(o+1)/8*Math.PI*2,m=(r,M,b)=>[.12+Math.cos(r)*M,b,Math.sin(r)*M];a.use({sway:5,extra:7,seed:o%2?.3:0,kind:F.cloth}).quad(m(w,.62,1.88),m(P,.62,1.88),m(P,.36,2.08),m(w,.36,2.08)).quad(m(w,.36,2.08),m(P,.36,2.08),m(P,.01,2.16),m(w,.01,2.16))}return a.build()}function gt(){const a={kind:F.gloss,extra:1},o={kind:F.gloss,colour:724500,extra:2},P={colour:855312},w=(s,d,c,u,f)=>{for(const k of[-1,1])s.use({kind:F.lamp,colour:16773590,glow:9,extra:20}).box([c,u,k*f],[.12,.17,.34]).use({kind:F.lamp,colour:16718866,glow:5,extra:21}).box([d,u+.08,k*f],[.1,.16,.36])},m=(s,d,c,u,f=.33)=>{s.use(P);for(const k of[d,c])for(const h of[-1,1])s.box([k,f,h*u],[f*1.8,f*1.9,.2])},r=ie();{const s=r,d=(c,u,f,k,h,A,E,W)=>{const e=(t,i,l)=>[t,i,l];s.quad(e(c,f,h),e(u,f,h),e(u-W,k,A),e(c+E,k,A)).quad(e(u,f,-h),e(c,f,-h),e(c+E,k,-A),e(u-W,k,-A)),s.quad(e(u,f,h),e(u,f,-h),e(u-W,k,-A),e(u-W,k,A)).quad(e(c,f,-h),e(c,f,h),e(c+E,k,A),e(c+E,k,-A)),s.quad(e(c+E,k,A),e(u-W,k,A),e(u-W,k,-A),e(c+E,k,-A))};s.use(a),d(-2.22,2.22,.28,.62,.84,.88,.02,.04),d(-2.2,2.18,.62,.88,.88,.78,.16,.34),s.use(o),d(-1.75,1,.88,1.36,.76,.58,.42,.72),s.use(a),d(-1.3,.28,1.35,1.42,.6,.54,.05,.05),w(s,-2.2,2.2,.62,.62),m(s,-1.35,1.4,.8),s.use({kind:F.lamp,colour:16761962,glow:4,extra:22}).box([-.45,1.5,0],[.2,.17,.5])}const M=ie();{const s=M;s.use(a).turned([.1,.22,0],[[.3,0],[1.9,.12],[2.3,.34],[1.7,.62],[.6,.74]],18,.43).box([-1.7,.62,0],[1.4,.22,1.7]).box([-2.2,.86,0],[.4,.06,1.9]),s.use(o).turned([.35,.72,0],[[1.15,0],[.95,.26],[.4,.4],[.01,.42]],16,.62);for(const d of[-1,1])s.use({kind:F.lamp,colour:5818623,glow:2.4}).box([-.2,.3,d*1],[1.7,.05,.06]);w(s,-2.4,2.25,.5,.5)}const b=ie();{const s=b;s.use(a).box([0,.62,0],[4.8,.7,1.7]).box([-.55,1.45,0],[3.7,1.15,1.66]).use(o).box([1.62,1.28,0],[.8,.72,1.52]).box([-.6,1.55,0],[2.6,.5,1.7]).use({colour:12106429}).box([-.6,2.06,0],[3.2,.06,1.3]),w(s,-2.42,2.42,.68,.62),m(s,-1.55,1.6,.8)}const C=ie();{const s=C;s.use(a).box([0,1.05,0],[10.4,1.4,2.4]).box([0,2.85,0],[10.3,.4,2.36]).use({colour:16770749,glow:1.5,kind:F.lamp,extra:23}).box([0,2.2,0],[10.2,.92,2.3]).use(o).box([5.12,2.05,0],[.16,1.2,2.2]).use({colour:13159116}).box([-1.5,3.12,0],[2.6,.24,1.6]).box([2.4,3.1,0],[1.4,.18,1.3]).use({colour:16756804,glow:4,kind:F.lamp}).box([5.22,2.82,0],[.06,.28,1.7]),w(s,-5.22,5.24,.75,.9),m(s,-3.2,3.4,1.12,.46)}const v=ie();return v.use(a).box([-.35,.62,0],[1,.3,.3]).box([.55,.7,0],[.18,.8,.34]).use(P).box([.72,.26,0],[.5,.5,.11]).box([-.66,.26,0],[.5,.5,.12]).use({extra:1,colour:2765120}).turned([-.2,.78,0],[[.17,0],[.2,.3],[.22,.5],[.06,.66]],8,1.2).use({kind:F.gloss,colour:14210252,extra:2}).turned([-.16,1.4,0],[[.1,0],[.16,.1],[.14,.24],[.01,.31]],9).use({colour:10107434}).box([-.82,1,0],[.44,.44,.44]).use({kind:F.lamp,colour:16773590,glow:9,extra:20}).box([.78,.95,0],[.1,.16,.2]).use({kind:F.lamp,colour:16718866,glow:5,extra:21}).box([-.92,.7,0],[.06,.12,.2]),[r.build(),b.build(),C.build(),v.build(),M.build()]}function wt(){const a=ie();return a.use({kind:F.gloss,colour:11186872,extra:3}).box([0,.9,0],[17.6,1.2,2.8]).box([0,2.95,0],[17.4,.5,2.76]).use({colour:10104634,kind:F.gloss,extra:3}).box([0,1.42,0],[17.62,.2,2.84]),a.use({colour:16773330,glow:2.2,kind:F.lamp,extra:23}).box([0,2.1,0],[17.2,1.2,2.72]).use({colour:13225168}).box([-3,3.3,0],[4,.3,1.8]).box([4,3.3,0],[4,.3,1.8]),a.build()}const de={x:-78,z:-122,size:176,tall:64},ko=5,pe=`#version 300 es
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
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y); }
`,Ke=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${de.x}., ${de.z}.)) / ${de.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${ko}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${ko}.; }
float heightAt(vec2 p, float lod) { return textureLod(uHeights, onMap(p), lod).r * ${de.tall}.; }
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
  for (int i = 1; i < 14; i++) { float s = float(i) * float(i) * .42; vec3 r = q + uSun * s; if (r.y > ${de.tall}.) break; clear = min(clear, clamp((r.y - heightAt(r.xz, 0.)) / (.18 + s * .05) + .5, 0., 1.)); }
  return face * clear;
}
`,Po=(a,o)=>`${pe}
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
}`,Do=Po("",`
  float loose = aLook.z * uWind;
  p.xz += vec2(.9, .45) * loose * (.05 * sin(uTime * 2.1 + p.x * .7 + p.z * .9) + .03 * sin(uTime * 5.3 + p.x * 2.1 + p.y * 3.));
  p.y += loose * .02 * sin(uTime * 3.7 + p.x * 1.9);`),yt=Po(`in vec4 iPlace;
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
  vOwn.x = 1.; vLook.z = 0.; if (role < 6.5) vLook.w = 0.;`),bt=Po(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, y, z, turn. iHabit: seed, brake, what it is, how brightly its lamps burn.
  turnBy(p, iPlace.w); turnBy(n, iPlace.w); p += iPlace.xyz;
  float h = hash(iHabit.x), what = iHabit.z;
  if (aLook.w > .5 && aLook.w < 1.5) vColour.rgb = what > .5 && what < 1.5 ? (h < .5 ? vec3(.62, .34, .02) : h < .75 ? vec3(.02, .13, .06) : vec3(.012, .013, .017)) : what > 1.5 && what < 2.5 ? (h < .5 ? vec3(.40, .04, .03) : vec3(.06, .16, .22))
    : h < .36 ? vec3(.62, .63, .64) : h < .56 ? vec3(.015, .016, .02) : h < .72 ? vec3(.24, .25, .27) : h < .82 ? vec3(.03, .06, .16) : h < .91 ? vec3(.30, .02, .02) : vec3(.16, .13, .09);
  if (aLook.w > 21.5 && aLook.w < 22.5 && what != 1.) p = iPlace.xyz;
  vOwn = vec4(2., iHabit.yzw);`),kt=`${pe}${Ke}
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
  } else if (kind == 3.) {
    // Felt and gravel, patched for years, holding the last of the rain.
    float grain = noise(p.xz * 9.) * .5 + noise(p.xz * 23.) * .5, patches = step(.62, noise(p.xz * .33 + seed * 9.)), seam = smoothstep(.05, .0, abs(fract(vUV.x / 2.4) - .5) * 2.4);
    paint *= (.55 + .5 * grain) * (1. - .28 * patches) * (1. - .3 * seam);
    paint *= 1. + 1.1 * uNight;
    float pool = smoothstep(.50, .60, noise(p.xz * .42 + seed * 31.) * .75 + .25 * noise(p.xz * 1.6)) * uWet; polish = pool; paint *= 1. - .4 * uWet;
  } else if (kind == 4.) {
    vec3 c = texture(uSigns, vUV).rgb; c *= c; float beat = 1.;
    if (seed > .86) beat = .55 + .45 * step(.12, fract(sin(floor(uTime * 9.) * 7.13 + seed * 91.) * 437.5)); else if (seed > .74) beat = .6 + .4 * smoothstep(-.2, .2, sin(uTime * 1.7 + seed * 40.));
    glow = c * vColour.a * uNeon * beat * mix(.42, 1., uNight); paint = c * .3 + .01;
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
    else if (extra > 9.5 && extra < 12.5) on = abs(uSignals.x - (12. - extra)) < .5 ? 1. : .015;
    else if (extra > 12.5 && extra < 15.5) on = abs(uSignals.y - (15. - extra)) < .5 ? 1. : .015;
    else if (extra > 15.5 && extra < 16.5) on = uSignals.z > 1.5 ? 1. : uSignals.z > .5 ? step(.5, fract(uTime * 1.6)) : .015;
    else if (extra > 16.5 && extra < 17.5) on = uSignals.z < .5 ? 1. : .015;
    else if (extra > 19.5 && extra < 20.5) on = vOwn.w;
    else if (extra > 20.5 && extra < 21.5) on = .22 * vOwn.w + 1.3 * vOwn.y;
    else if (extra > 22.5) { on = mix(.16, 1., uNight); c *= .7 + .5 * hash(floor(p.x * 1.1 + p.z * 1.3)); }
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
  if (kind != 2. && kind != 3.) { paint *= 1. - .3 * uWet * lay; }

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
}`,zt=`${pe}${Ke}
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
  float avenue = step(a.x, ${ve}.), side = step(a.y, ${Te}.), road = max(avenue, side), kerb = 0.;
  float grit = noise(q * 11.) * .5 + noise(q * 29.) * .5, broad = noise(q * .21), mid = noise(q * 1.1 + 40.);
  vec3 paint; float rough = 1., gutter = 0.;
  float edge = road > .5 ? (avenue * side > .5 ? 9. : avenue > .5 ? ${ve}. - a.x : ${Te}. - a.y) : min(a.x - ${ve}., a.y - ${Te}.);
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
  float hollow = noise(q * .34 + 3.) * .55 + noise(q * .95) * .3 + noise(q * 3.1) * .15 + gutter * .16 + (road > .5 ? 0. : -.05);
  float pool = smoothstep(.54 - .08 * uWet, .72 - .06 * uWet, hollow) * smoothstep(.12, .6, uWet) * uPuddles, film = uWet * mix(.55, .8, road);
  // Even on a dry night the road has been washed by a cleaner or a drink, and polished by tyres.
  float sheen = max(film, .16 * uNight);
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
  finalColor = vec4(min(throughAir(colour, p), vec3(24.)), 1.);
}`,Mt=`${pe}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
flat out float vDark;
void main() {
  vUV = aPosition; vDark = iHabit.z; vec2 q = aPosition * iHabit.xy; float c = cos(iPlace.w), s = sin(iPlace.w);
  gl_Position = uCamera * vec4(iPlace.x + q.x * c + q.y * s, iPlace.y + .025, iPlace.z + q.y * c - q.x * s, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00004 * gl_Position.w;
}`,Pt=`#version 300 es
precision highp float;
in vec2 vUV;
flat in float vDark;
out vec4 finalColor;
void main() { vec2 q = abs(vUV); float d = vDark > .7 ? length(max(vec2(0.), q - .45) / .55) : length(q); finalColor = vec4(0., 0., 0., vDark * (1. - smoothstep(.1, 1., d))); }`,qt=`${pe}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vUV;
out vec3 vPlace;
flat out vec4 vHabit;
void main() {
  // iPlace: x, y, z, size. iHabit: seed, how far it rises, warmth, only when the market is open.
  float seed = iHabit.x, life = 5. + 3. * hash(seed), age = fract(uTime / life + hash(seed + 3.)), size = iPlace.w * (.35 + 1.55 * age) * step(.5, max(uOpen, 1. - iHabit.w));
  float drift = age * age * (1.6 + 3.4 * uWind);
  vec3 p = iPlace.xyz + vec3(drift * .9 + .35 * sin(uTime * .7 + seed * 5.) * age, iHabit.y * (1. - pow(1. - age, 1.7)), drift * .45 + .35 * cos(uTime * .6 + seed * 3.) * age);
  float a = seed * 9. + age * (hash(seed + 8.) - .5) * 2.4, c = cos(a), s = sin(a); vec2 q = mat2(c, s, -s, c) * aPosition * size;
  vec3 back = normalize(uEye - p), side = normalize(cross(vec3(0., 1., 0.), back)), up = cross(back, side);
  p += side * q.x + up * q.y + back * .4; vPlace = p; vUV = aPosition; vHabit = vec4(seed, age, iHabit.z, 1.);
  gl_Position = uCamera * vec4(p, 1.); gl_Position.y = -gl_Position.y;
}`,St=`${pe}${Ke}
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
}`,Ct=`${pe}${Ke}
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
}`,Tt=`#version 300 es
precision highp float;
in vec2 vUV;
in vec4 vTint;
out vec4 finalColor;
void main() { float a = (1. - vUV.x * vUV.x) * (1. - vUV.y * vUV.y) * vTint.a; finalColor = vec4(vTint.rgb * a, a * .35); }`,Lt=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,At=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uScene;
uniform vec2 uPixel;
uniform vec4 uFinish;
uniform float uTime;
uniform float uNight;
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
  vec2 q = vUV - .5; colour *= 1. - uFinish.y * smoothstep(.16, .62, dot(q, q) * 1.5);
  colour += (hash(gl_FragCoord.xy + fract(uTime) * 311.) - .5) * uFinish.z * (1. - .6 * l);
  finalColor = vec4(clamp(colour, 0., 1.), 1.);
}`,Ht=["ラーメン","居酒屋","喫茶店","カラオケ","薬","夜市食堂","ホテル","焼鳥","本とレコード","銭湯","ゲーム","寿司"],Ft=["YORU","中華そば","SIDE B","純喫茶 27","RELAY","深夜食堂","KASANE","クリーニング","ITO","古本・音楽","EAST YARD","24H たばこ"],ee=(a,o=1)=>"rgb("+[16,8,0].map(P=>Math.min(255,Math.round((a>>P&255)*o))).join()+")",Ut='"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';function Et(){const P=2304/Le,w=1536/2,m=document.createElement("canvas");m.width=2304,m.height=1536;const r=m.getContext("2d");r.textAlign="center",r.textBaseline="middle",r.fillStyle="#08080c",r.fillRect(0,0,2304,1536);const M=(v,s,d=!1)=>{r.save(),r.lineJoin="round",r.shadowColor=ee(v),r.shadowBlur=26,r.strokeStyle=r.fillStyle=ee(v),r.lineWidth=7,s(),d&&r.fill(),r.stroke(),r.shadowBlur=0,r.strokeStyle="rgba(255,255,255,.72)",r.lineWidth=2,r.stroke(),r.restore()},b=(v,s,d,c,u,f)=>{r.save(),r.font=`900 ${c}px ${Ut}`,r.fillStyle=u,f&&(r.shadowColor=f,r.shadowBlur=30,r.fillText(v,s,d)),r.fillText(v,s,d),r.restore()};for(let v=0;v<Le;v++){const s=Ae[v%12],d=v*P,c=[...Ht[v]],u=v%3===0,f=Math.min(w*.84/c.length,P*.98),k=Math.min(f*.9,P*.72),h=w/2-f*(c.length-1)/2;if(r.save(),r.beginPath(),r.rect(d,0,P,w),r.clip(),u){const A=r.createLinearGradient(0,0,0,w);A.addColorStop(0,ee(s,.7)),A.addColorStop(.5,ee(s,.8)),A.addColorStop(1,ee(s,.55)),r.fillStyle=A,r.fillRect(d+8,8,P-16,w-16),r.strokeStyle="rgba(255,255,255,.8)",r.lineWidth=6,r.strokeRect(d+16,16,P-32,w-32)}else r.fillStyle=ee(s,.07),r.fillRect(d,0,P,w),M(s,()=>{r.beginPath(),r.roundRect(d+16,16,P-32,w-32,26)}),v%3===2&&M(Ae[(v+5)%12],()=>{r.beginPath(),r.roundRect(d+30,30,P-60,w-60,18)});c.forEach((A,E)=>b(A,d+P/2,h+E*f+k*.04,k,u?"#fffaf0":ee(s,1.35),u?void 0:ee(s))),r.restore()}for(let v=0;v<jo;v++){const s=Ae[(v*5+2)%12],d=2304/3,c=1536/8,u=v%3*d,f=w+Math.floor(v/3)*c,k=v%4;r.save(),r.beginPath(),r.rect(u,f,d,c),r.clip();const h=k===1;r.fillStyle=h?"#fff3dc":k===3?ee(s,.9):ee(s,.08),r.fillRect(u+4,f+4,d-8,c-8),(k===0||k===2)&&M(s,()=>{r.beginPath(),r.roundRect(u+18,f+18,d-36,c-36,20)}),h&&(r.fillStyle=ee(s,.85),r.fillRect(u+4,f+c-34,d-8,22),r.beginPath(),r.arc(u+84,f+c*.44,44,0,7),r.fill()),b(Ft[v],u+d/2+(h?40:0),f+c*(h?.45:.52),c*.54,h?"#3a1712":k===3?"#fffaf0":ee(s,1.4),h||k===3?void 0:ee(s)),r.restore()}const C=Mo.from(m);return C.source.autoGenerateMipmaps=!0,C.source.style.mipmapFilter="linear",C.source.maxAnisotropy=8,C.source.update(),C}const De=[-27,74,49],Bo=[1.5,0,-5],Vt=41,wo=420,Go=11,yo=2600,Be=64,Ot=(a,o)=>[a[0]-o[0],a[1]-o[1],a[2]-o[2]],Yo=(a,o)=>[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],bo=(a,o)=>a[0]*o[0]+a[1]*o[1]+a[2]*o[2],zo=a=>{const o=Math.hypot(...a);return[a[0]/o,a[1]/o,a[2]/o]};function Nt(a,o,P,w){const m=zo(Ot(o,P)),r=zo(Yo([0,1,0],m)),M=Yo(m,r),b=1/Math.tan(Vt*Math.PI/360),C=1,v=420,s=(v+C)/(C-v),d=2*v*C/(C-v),c=b/w,u=-bo(r,o),f=-bo(M,o),k=-bo(m,o);for(let h=0;h<3;h++)a[h*4]=r[h]*c,a[h*4+1]=M[h]*b,a[h*4+2]=m[h]*s,a[h*4+3]=-m[h];return a[12]=u*c,a[13]=f*b,a[14]=k*s+d,a[15]=-k,[-m[0],-m[1],-m[2]]}const Rt=a=>[16,8,0].reduce((o,P)=>o|Math.round(((a>>P&255)/255)**2.2*255)<<P,0);function Wt(){const a=(w,m,r)=>{const M=document.createElement("canvas");M.width=w,M.height=m;const b=M.getContext("2d"),C=b.createImageData(w,m);for(let v=0;v<m;v++)for(let s=0;s<w;s++){const d=(v*w+s)*4;C.data[d]=C.data[d+1]=C.data[d+2]=255,C.data[d+3]=Math.round(Math.max(0,Math.min(1,r((s+.5)/w,(v+.5)/m)))*255)}return b.putImageData(C,0,0),Mo.from(M,!0)},o=a(128,128,(w,m)=>{const r=((w-.5)**2+(m-.5)**2)*4;return Math.max(0,1-r)**2/(1+5*r)}),P=a(128,64,(w,m)=>{const r=Math.abs(m-.5)*2,M=.16+.74*w;return Math.exp(-((r/M)**2)*2.6)*Math.min(1,w*14)*(1-w)**1.3*(1-r**6)});return{round:o,beam:P}}function $t(a,o,P){const w=ct(27),m=pt(w),r=!!a.gl.getExtension("EXT_color_buffer_float"),M=ht(w,wo,m.counters),b=ut(w),C=Et(),v=Wt();o.source.autoGenerateMipmaps=!0,o.source.style.mipmapFilter="linear",o.source.maxAnisotropy=8,o.source.update();const s=x=>vo.create({width:x,height:x,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:r?"rgba16float":"rgba8unorm"}),d={low:s(512),high:s(256),heights:s(512)},c=x=>{const U=new Ce,V=new Ce,R=x/de.size;return V.scale.set(R),V.position.set(78*R,122*R),U.addChild(V),{outer:U,inner:V}},u=c(512),f=c(256),k=(x,U,V=16777215)=>{const R=new No(U);return R.anchor.set(.5),R.blendMode="add",R.tint=Rt(V),x.addChild(R),R},h=m.lights.map(x=>{const U=k(x.high?f.inner:u.inner,v.round,x.colour);return U.position.set(x.x,x.z),U.width=U.height=x.r*2,{s:U,light:x}}),A=Array.from({length:Be},()=>{const x=k(u.inner,v.beam,16773334);return x.anchor.set(0,.5),x}),E=Array.from({length:Be},()=>k(u.inner,v.round,16719888)),W=Array.from({length:6},()=>[k(f.inner,v.round,16769716),k(u.inner,v.round,16769716)]);{const{outer:x,inner:U}=c(512);for(const{x0:V,x1:R,z0:$,z1:G,h:Y}of m.blocks){const j=new No(Mo.WHITE);j.position.set(V,$),j.width=R-V,j.height=G-$;const te=Math.round(Y/de.tall*255);j.tint=te<<16|te<<8|te,U.addChild(j)}a.render({container:x,target:d.heights,clearColor:[0,0,0,1]}),d.heights.source.updateMipmaps(),x.destroy({children:!0})}const e=new Ro({uCamera:{value:new Float32Array(16),type:"mat4x4<f32>"},uEye:{value:new Float32Array(De),type:"vec3<f32>"},uSun:{value:new Float32Array(3),type:"vec3<f32>"},uSunColour:{value:new Float32Array(3),type:"vec3<f32>"},uSkyColour:{value:new Float32Array(3),type:"vec3<f32>"},uHaze:{value:new Float32Array(4),type:"vec4<f32>"},uSignals:{value:new Float32Array(4),type:"vec4<f32>"},uSize:{value:new Float32Array(2),type:"vec2<f32>"},uAhead:{value:new Float32Array(3),type:"vec3<f32>"},uTime:{value:0,type:"f32"},uNight:{value:1,type:"f32"},uWet:{value:0,type:"f32"},uSnow:{value:0,type:"f32"},uRain:{value:0,type:"f32"},uWind:{value:0,type:"f32"},uFlash:{value:0,type:"f32"},uOpen:{value:1,type:"f32"},uNeon:{value:1,type:"f32"},uOffice:{value:0,type:"f32"},uHomes:{value:0,type:"f32"},uMirror:{value:1,type:"f32"},uPuddles:{value:1,type:"f32"},uFilms:{value:1,type:"f32"},uFairy:{value:0,type:"f32"}}),t=e.uniforms,i={uLow:d.low.source,uHigh:d.high.source,uHeights:d.heights.source,scene:e},l=vo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:r?"rgba16float":"rgba8unorm"}),n=vo.create({width:16,height:16,autoGenerateMipmaps:!0,mipmapFilter:"linear",scaleMode:"linear",format:r?"rgba16float":"rgba8unorm"}),z=new Wo({colorTextures:[l.source],depth:!0}),q=new Wo({colorTextures:[n.source],depth:!0}),y=[],S=({data:x})=>{const U=new mo({data:x,usage:Pe.VERTEX|Pe.COPY_DST}),V=(R,$)=>({buffer:U,format:R,stride:64,offset:$*4});return{aPosition:V("float32x3",0),aNormal:V("float32x3",3),aUV:V("float32x2",6),aColour:V("float32x4",8),aLook:V("float32x4",12)}};function I(x){const U=new Float32Array(x*4),V=new Float32Array(x*4),R=[U,V].map(G=>new mo({data:G,usage:Pe.VERTEX|Pe.COPY_DST}));let $=0;return{place:U,habit:V,own:{iPlace:{buffer:R[0],format:"float32x4",stride:16,offset:0,instance:!0},iHabit:{buffer:R[1],format:"float32x4",stride:16,offset:0,instance:!0}},clear(){$=0},add(G,Y,j,te,ro,K,ue,ae){$>=x||(U.set([G,Y,j,te],$*4),V.set([ro,K,ue,ae],$*4),$++)},send(G){if(G.visible=$>0,G.geometry.instanceCount=$,$)for(const Y of R)Y.update()},get used(){return $}}}const L=new po;L.depthTest=!0,L.depthMask=!0,L.culling=!0,L.blend=!1;const H=new po;H.depthTest=!0,H.depthMask=!0,H.culling=!0,H.blend=!1,H.clockwiseFrontFace=!0;const N=new po;N.depthTest=!0,N.depthMask=!1,N.culling=!1,N.blend=!0,N.blendMode="normal";const g=(x,U,V)=>{const R=new Io({geometry:x,shader:U,state:V});return R.boundsArea={x:0,y:0,width:1,height:1},y.push(x,U),R},T=x=>Me.from({gl:{vertex:x,fragment:kt},resources:{...i,uSigns:C.source,uPosters:o.source}}),_=T(bt),re=g(new ze({attributes:S(m),indexBuffer:m.indices}),T(Do),L),me=(x,U,V)=>g(new ze({attributes:{...S(x),...U},indexBuffer:x.indices,instanceCount:1}),V,L),Z=I(wo+m.guests.length),ne=me(xt(),Z.own,T(yt)),oe=[...gt(),wt()].map(x=>{const U=I(Be);return{list:U,mesh:me(x,U.own,_)}}),le=mt(),xe=g(new ze({attributes:S(le),indexBuffer:le.indices}),Me.from({gl:{vertex:Do,fragment:zt},resources:{...i,uReflect:l.source}}),L),ce={data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),indices:new Uint32Array([0,1,2,0,2,3])},Je=()=>({buffer:new mo({data:ce.data,usage:Pe.VERTEX|Pe.COPY_DST}),format:"float32x2",stride:8,offset:0}),qe=I(wo+Be),qo=g(new ze({attributes:{aPosition:Je(),...qe.own},indexBuffer:ce.indices.slice(),instanceCount:1}),Me.from({gl:{vertex:Mt,fragment:Pt},resources:{scene:e}}),N),Qe=I(m.vents.length*Go),Xe=g(new ze({attributes:{aPosition:Je(),...Qe.own},indexBuffer:ce.indices.slice(),instanceCount:1}),Me.from({gl:{vertex:qt,fragment:St},resources:i}),N);[...m.vents].sort((x,U)=>x.z-U.z).forEach((x,U)=>{for(let V=0;V<Go;V++)Qe.add(x.x,x.y,x.z,x.size,U*17+V*1.37,x.rise,x.warm,+x.market)}),Qe.send(Xe);const Ze=I(yo),He=g(new ze({attributes:{aPosition:Je(),iPlace:Ze.own.iPlace},indexBuffer:ce.indices.slice(),instanceCount:1}),Me.from({gl:{vertex:Ct,fragment:Tt},resources:i}),N);for(let x=0;x<yo;x++)Ze.add(w(),w(),w(),x%5<2?0:1,0,0,0,0);Ze.send(He);const eo=[re,ne,...oe.map(x=>x.mesh)],oo=new Ce,Fe=new Ce;Fe.addChild(...eo),oo.addChild(xe,qo,Xe,He);const to=new Ro({uPixel:{value:new Float32Array(2),type:"vec2<f32>"},uFinish:{value:new Float32Array([1,1,1,1]),type:"vec4<f32>"},uTime:{value:0,type:"f32"},uNight:{value:1,type:"f32"}}),so=new Ce,So=new Io({geometry:new at({positions:new Float32Array([0,0,1,0,1,1,0,1]),uvs:new Float32Array([0,0,1,0,1,1,0,1]),indices:new Uint32Array([0,1,2,0,2,3])}),shader:Me.from({gl:{vertex:Lt,fragment:At},resources:{uScene:n.source,finish:to}})});so.addChild(So);const{guests:Ko}=m;let Q=0,Ue,Ee=0,Ve=!1,Co=-100;const Jo=Array.from({length:3},(x,U)=>({seed:U*53+5,y:21+U*4,x:[-3.5,3.5,-5,4.6][U],way:U%2?1:-1,pace:13+U*2.3})),To=(x,U,V)=>{Q+=x;const R=$o(Q);b.step(x,R,U),M.step(x,R,V)};for(const x of M.people)x.shown=he(x.seed,7)<.9;for(let x=0;x<530;x++)To(.1,.8,.9);function ao(x,U,V,R=!0){a.render({container:U,target:x,clear:R,clearColor:[...V,1]})}return{draw(x){const{t:U,still:V,hour:R,day:$,sunset:G,rain:Y,snow:j,storm:te,flash:ro,wants:K,state:ue}=x,ae=1-$-G*.55,Se=rt(R),Lo=V||Ue===void 0?0:Math.max(0,Math.min(.1,U-Ue));Ue=U;const Ao=lt(R)*(1-.22*Y-.3*te)*.85+.15+(R>7&&R<18?.4:0),Qo=Math.min(1.2,Se.traffic*ue.trafficLevel),io=nt(R);for(let p=Lo;p>0;p-=.034)To(Math.min(.034,p),Qo,Ao);const Oe=$o(Q),Xo=K("unifiedWind")?it(U,te,Y,j):.3+te*.7,{width:no,height:Ne}=a,Ho=ue.lowPower?1:Ne<1200?1.25:1,ge=Math.round(no*Ho),we=Math.round(Ne*Ho);(n.width!==ge||n.height!==we)&&(q.resize(ge,we,1),z.resize(Math.round(ge/2),Math.round(we/2),1));const[Re,lo]=x.way,Fo=[De[0]+Re*2.2,De[1]-lo*.8,De[2]+Re*.8];t.uAhead.set(Nt(t.uCamera,Fo,[Bo[0]+Re*13-lo*5,0,Bo[2]+Re*7+lo*11],no/Ne)),t.uEye.set(Fo),t.uTime=Q%7200,t.uNight=ae,t.uWet=Math.max(K("puddles")?x.wet:x.wet*.5,Y*.8),t.uPuddles=+K("puddles"),t.uRain=Y,t.uSnow=j,t.uWind=Xo,t.uFlash=ro*+K("lightning"),t.uOpen=io?1:0,t.uNeon=ue.neonLevel*(.35+.65*Se.neon)*1.15,t.uOffice=Se.office*.8,t.uHomes=Se.homes*.72,t.uFilms=+(K("films")&&!V),t.uFairy=+x.festive,t.uSignals.set([Oe.avenue,Oe.side,Oe.walk,Oe.left]);const We=Math.max(Y*.85,j*.7,te),Uo=1-We,co=(p,O,B)=>[0,1,2].map(D=>p[D]*(1-$-G)+O[D]*$+B[D]*G),Eo=co([.048,.062,.105],[.4,.5,.66],[.17,.17,.29]).map(p=>p*(1-.35*We)*(1+.25*j));t.uSkyColour.set(Eo),t.uSun.set(zo(G>$?[-.72,.34,.52]:[-.52,.78,.36])),t.uSunColour.set(co([.012,.016,.028],[3.3,2.95,2.4],[3.4,1.35,.46]).map(p=>p*Uo*Uo));const Zo=K("haze")?ue.fogLevel:0;t.uHaze.set([...co([.016,.019,.034],[.46,.54,.66],[.34,.2,.22]).map(p=>p*(1+.3*We)),(.0014-6e-4*$+.0026*Y+.002*te+.0045*j+8e-4*G)*Zo]);const et=t.uNeon,ot=.12+.88*ae;for(const{s:p,light:O}of h){const B=O.seed&&O.seed>.86&&!O.market?.75+.25*Math.sin(Q*23+O.seed*90):1;p.alpha=Math.min(1,O.power*1.35/ko*ot*B*(O.market?+io*(.94+.06*Math.sin(Q*5+O.seed*60)):O.seed!==void 0?et:1))}Z.clear(),qe.clear(),oe.forEach(p=>p.list.clear());let Ie=0;const tt=K("traffic"),ye=Math.max(ae,.5*G,.45*We)*1,st=(p,O,B,D,se,$e=1)=>{const fe=A[Ie],ke=E[Ie];if(!fe||!ke)return;Ie++;const fo=Math.cos(B),ho=-Math.sin(B);fe.visible=ke.visible=ye>.02,fe.position.set(p+fo*D/2,O+ho*D/2),fe.rotation=Math.atan2(ho,fo),fe.width=17,fe.height=9.5,fe.alpha=.3*ye*$e,ke.position.set(p-fo*(D/2+.7),O-ho*(D/2+.7)),ke.width=ke.height=5,ke.alpha=(.05+.26*se)*ye*$e};if(tt)for(const p of b.fleet){if(p.away>0)continue;const{x:O,z:B,turn:D}=ft(p),se=Ye[p.kind],$e=p.kind===0&&he(p.seed,9)<.42?1:p.kind===2?2:0;oe[p.kind].list.add(O,0,B,D,p.seed%997,p.brake,$e,ye),qe.add(O,0,B,D,se.long/2+.35,p.kind===3?.5:1.25,.8,0),st(O,B,D,se.long,p.brake,p.kind===3?.6:1),Lo&&p.v>6&&Math.abs(B)<4&&Q-Co>15&&(Co=Q,P(Math.sign(O)||1))}if(K("cars"))for(const p of Jo){const O=((p.seed*37+Q*p.pace)%330-90)*-p.way-60;oe[4].list.add(p.x+Math.sin(Q*.3+p.seed)*.6,p.y+Math.sin(Q*.5+p.seed)*.5,O,p.way>0?Math.PI/2:-Math.PI/2,p.seed,.7,0,Math.max(.4,ye))}const be=K("trains")&&Se.trains>.03?dt(Q):void 0;W.forEach(([p,O],B)=>{const D=be?be.way*(be.along-B*18.2):999;if(p.visible=O.visible=Math.abs(D)<110&&ae>.05,!be)return;const se=be.way>0?-38.8:-43.2;oe[5].list.add(D,10.6,se,be.way>0?0:Math.PI,B,0,5,ye),p.position.set(D,se+3),O.position.set(D,se+6),p.width=O.width=26,p.height=O.height=16,p.alpha=.16*ae,O.alpha=.06*ae});for(let p=Ie;p<A.length;p++)A[p].visible=E[p].visible=!1;Ee=0;for(const p of M.people){if(!p.shown||he(p.seed,7)>Ao)continue;Ee++;const O=Y>.15?he(p.seed,21)<.84:j>.4?he(p.seed,21)<.3:!1,B=.92+.17*he(p.seed,31);Z.add(p.x,p.z,p.turn,p.phase,p.seed%997,p.v,+O,B),qe.add(p.x,0,p.z,p.turn,O?.62:.46,O?.62:.5,.62,0)}if(io&&Y<.3)for(const{x:p,y:O,z:B,turn:D,seed:se}of Ko)Ee++,Z.add(p,B,D+.12*Math.sin(Q*.4+se),Math.PI,se,0,0,O*2+1);Z.send(ne),qe.send(qo),oe.forEach(p=>p.list.send(p.mesh)),Xe.visible=K("steam");const Vo=Math.max(Y,j)*Math.min(1,ue.fallLevel);He.visible=Vo>.03&&!V,He.geometry.instanceCount=Math.max(1,Math.round(yo*Math.min(1,Vo*(j>Y?1:.6+.4*te))));for(const[p,O]of[[u,d.low],[f,d.high]])a.render({container:p.outer,target:O,clearColor:[0,0,0,0]}),O.source.updateMipmaps();const{uHaze:uo}=t,Oo=[uo[0],uo[1],uo[2]];if(K("reflections")||t.uWet>.05){t.uMirror=-1,t.uSize.set([ge/2,we/2]),e.update();for(const p of eo)p.state=H;ao(z,Fe,Eo),l.source.updateMipmaps()}t.uMirror=1,t.uSize.set([ge,we]),e.update();for(const p of eo)p.state=L;ao(q,Fe,Oo),ao(q,oo,Oo,!1),n.source.updateMipmaps();const _e=to.uniforms;_e.uPixel.set([1/ge,1/we]),_e.uFinish.set([ue.glowLevel*1.1,K("vignette")?.5:0,K("grain")?.03:0,1+.35*ae-.12*G]),_e.uTime=V?0:Q%60,_e.uNight=ae,to.update(),So.scale.set(no,Ne),a.render({container:so,clear:!0}),Ve=!0},rest(){Ue=void 0,Ve=!1},snapshot:()=>({market:Ve,marketPeople:Ve?Ee:0}),dispose(){Fe.destroy({children:!0}),oo.destroy({children:!0}),so.destroy({children:!0}),u.outer.destroy({children:!0}),f.outer.destroy({children:!0}),new Set(y).forEach(x=>x.destroy()),z.destroy(),q.destroy(),l.destroy(!0),n.destroy(!0),Object.values(d).forEach(x=>x.destroy(!0)),C.destroy(!0),v.round.destroy(!0),v.beam.destroy(!0)}}}export{$t as createStreet};
