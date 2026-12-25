import{T as te,Z as G,_ as R,j as ae,$ as Y}from"./index-DXJWJJMZ.js";const m={plain:0,ground:1,facade:2,roof:3,sign:4,poster:5,lamp:6,cloth:7,leaf:8,goods:9,gloss:10,shop:11,ticker:12},J=e=>[16,8,0].map(o=>((e>>o&255)/255)**2.2);function k(){const e=[],o=[];let r={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0},[s,t,a]=J(r.colour);const c=(n,i,l,v)=>(e.push(n[0],n[1],n[2],i[0],i[1],i[2],l,v,s,t,a,r.glow,r.kind,r.seed,r.sway,r.extra),e.length/16-1),u={use(n){return r={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0,...n},[s,t,a]=J(r.colour),u},quad(n,i,l,v,p=[0,0,1,1]){const d=[i[0]-n[0],i[1]-n[1],i[2]-n[2]],x=[v[0]-n[0],v[1]-n[1],v[2]-n[2]],h=[d[1]*x[2]-d[2]*x[1],d[2]*x[0]-d[0]*x[2],d[0]*x[1]-d[1]*x[0]],g=Math.hypot(h[0],h[1],h[2])||1,f=[h[0]/g,h[1]/g,h[2]/g],y=[c(n,f,p[0],p[1]),c(i,f,p[2],p[1]),c(l,f,p[2],p[3]),c(v,f,p[0],p[3])];return o.push(y[0],y[1],y[2],y[0],y[2],y[3]),u},box([n,i,l],[v,p,d],x=0){const h=Math.cos(x),g=Math.sin(x),f=(y,M,b)=>[n+y*v/2*h+b*d/2*g,i+M*p/2,l-y*v/2*g+b*d/2*h];return u.quad(f(-1,-1,1),f(1,-1,1),f(1,1,1),f(-1,1,1)).quad(f(1,-1,-1),f(-1,-1,-1),f(-1,1,-1),f(1,1,-1)),u.quad(f(1,-1,1),f(1,-1,-1),f(1,1,-1),f(1,1,1)).quad(f(-1,-1,-1),f(-1,-1,1),f(-1,1,1),f(-1,1,-1)),u.quad(f(-1,1,1),f(1,1,1),f(1,1,-1),f(-1,1,-1))},turned([n,i,l],v,p=10,d=1){const x=e.length/16;return v.forEach(([h,g],f)=>{const[y,M]=v[Math.max(0,f-1)],[b,U]=v[Math.min(v.length-1,f+1)],E=Math.hypot(U-M,b-y)||1,N=(U-M)/E,oe=(y-b)/E;for(let A=0;A<=p;A++){const O=A/p*Math.PI*2;if(c([n+Math.cos(O)*h,i+g,l+Math.sin(O)*h*d],[Math.cos(O)*N,oe,Math.sin(O)*N],A/p,f/(v.length-1)),f&&A){const H=x+f*(p+1)+A;o.push(H-p-2,H-1,H,H-p-2,H,H-p-1)}}}),u},wire(n,i,l=.05){u.quad([n[0],n[1]-l,n[2]],[i[0],i[1]-l,i[2]],[i[0],i[1]+l,i[2]],[n[0],n[1]+l,n[2]]);const v=i[0]-n[0],p=i[2]-n[2],d=Math.hypot(v,p)||1,x=-p/d*l,h=v/d*l;return u.quad([n[0]-x,n[1],n[2]-h],[i[0]-x,i[1],i[2]-h],[i[0]+x,i[1],i[2]+h],[n[0]+x,n[1],n[2]+h])},mark:()=>[e.length,o.length],back([n,i]){e.length=n,o.length=i},build:()=>({data:new Float32Array(e),indices:new Uint32Array(o)})};return u}function pe(e,o){const{data:r,indices:s}=e,t=s.length/3,a=new Float32Array(t);for(let n=0;n<t;n++){const[i,l,v]=[0,1,2].map(p=>s[n*3+p]*16);a[n]=Math.hypot(...[0,1,2].map(p=>(r[i+p]+r[l+p]+r[v+p])/3-o[p]))}const c=Array.from(a.keys()).sort((n,i)=>a[n]-a[i]||n-i),u=new Uint32Array(s.length);return c.forEach((n,i)=>u.set(s.subarray(n*3,n*3+3),i*3)),{...e,indices:u}}const w=e=>({kind:m.gloss,colour:e,extra:3}),C={kind:m.gloss,colour:724500,extra:2},W={colour:855312},z=(e,o)=>({kind:m.lamp,colour:e,glow:o,extra:18}),T=e=>({kind:m.lamp,colour:e?16718370:2775807,glow:15,extra:25,seed:e?0:.5}),L=1451599,q=14278114,se=9344931,F=1711396;function I(e,o,r,s=.34){for(const t of o)for(const a of[-1,1])e.use(W).box([t,s,a*r],[s*1.8,s*1.9,.22]).use({colour:10133672}).box([t,s,a*(r+.1)],[s*.8,s*.8,.04])}function $(e,o,r,s,t){for(const a of[-1,1])e.use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([r,s,a*t],[.12,.18,.34]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([o,s+.06,a*t],[.1,.16,.36])}function j(e,o,r,s,t,a=.3){for(let c=0,u=o;u+a<=r;c++,u+=a)for(const n of[0,1])for(const i of[-1,1])e.use(w((c+n)%2?15122970:L)).box([u+a/2,s+n*a*.62,i*t],[a,a*.62,.03])}function P(e,o,r,s,t,a,c,u,n){const i=(l,v,p)=>[l,v,p];e.quad(i(o,s,a),i(r,s,a),i(r-n,t,c),i(o+u,t,c)).quad(i(r,s,-a),i(o,s,-a),i(o+u,t,-c),i(r-n,t,-c)),e.quad(i(r,s,a),i(r,s,-a),i(r-n,t,-c),i(r-n,t,c)).quad(i(o,s,-a),i(o,s,a),i(o+u,t,c),i(o+u,t,-c)),e.quad(i(o+u,t,c),i(r-n,t,c),i(r-n,t,-c),i(o+u,t,-c))}function re(){const e=k();e.use(w(q)),P(e,-2.3,2.3,.28,.64,.88,.92,.02,.05),P(e,-2.28,2.24,.64,.92,.92,.8,.12,.34),e.use(C),P(e,-1.8,1.05,.92,1.4,.78,.6,.42,.72),e.use(w(L)),P(e,-1.34,.3,1.39,1.47,.62,.56,.05,.05),e.use(w(L)).box([1.55,.9,0],[1.1,.03,1.2]).box([2.36,.46,0],[.12,.34,1.5]),j(e,-1.9,1.7,.46,.92);for(const o of[-1,1])e.use(T(o>0)).box([-.45,1.58,o*.36],[.32,.2,.6]);return $(e,-2.3,2.3,.66,.62),I(e,[-1.4,1.42],.82),e.build()}function ie(){const e=k();return e.use(w(q)).box([.05,.72,0],[1.1,.34,.3]).box([.62,.95,0],[.3,.5,.5]).box([-.75,.85,0],[.5,.42,.62]).use(w(L)).box([0,.92,0],[.6,.1,.34]).use(C).box([.72,1.32,0],[.05,.34,.44]),e.use(W).turned([.86,.02,0],[[.02,0],[.33,.1],[.35,.33],[.33,.56],[.02,.66]],10,.3).turned([-.8,.02,0],[[.02,0],[.33,.1],[.35,.33],[.33,.56],[.02,.66]],10,.34),e.use({colour:858168}).turned([-.15,.95,0],[[.2,0],[.24,.3],[.25,.52],[.07,.68]],9,1.2).box([.22,1.36,.28],[.6,.12,.12]).box([.22,1.36,-.28],[.6,.12,.12]).box([.12,.75,.26],[.5,.16,.16]).box([.12,.75,-.26],[.5,.16,.16]),e.use(w(q)).turned([-.1,1.6,0],[[.1,0],[.17,.1],[.15,.26],[.01,.33]],10).use(C).box([.06,1.74,0],[.06,.1,.22]),e.use(T(!1)).box([-1,1.32,.16],[.14,.16,.2]).use(T(!0)).box([-1,1.32,-.16],[.14,.16,.2]),e.use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([.84,1.02,0],[.1,.2,.26]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([-1.02,.8,0],[.06,.12,.3]),e.build()}function ne(){const e=k(),o=13480836,r=13653626,s=1.02;e.use(w(r)).box([0,.68,0],[5,.72,s*2]).use(w(o)),P(e,-2.5,1.5,1.04,2.5,s,.94,.06,.1),P(e,1.4,2.5,1.04,1.16,.98,.9,0,.1),e.use(C),P(e,1.42,2.42,1.12,2.06,.94,.82,0,.62),e.use(w(o)),P(e,.6,1.9,2.05,2.5,.93,.88,0,.2);for(const t of[-1,1]){e.use(z(16764806,1.3)).box([-.7,1.66,t*s],[1.9,.66,.03]);for(let a=0;a<8;a++)e.use(w(a%2?q:r)).box([-1.6+a*.26,2.1,t*(s+.16)],[.26,.07,.4]);e.use(w(q)).box([-.7,1.3,t*(s+.08)],[2.1,.06,.24]);for(let a=0;a<11;a++)e.use(z([16734826,16765514,5951743][a%3],2.6)).box([-2.3+a*.37,2.44,t*.97],[.1,.1,.08]);e.use(w(9062954)).box([-2.05,1.5,t*s],[.34,.5,.04]).use(w(10477752)).box([-2.05,1.86,t*s],[.42,.26,.05])}e.use(w(q)).box([-.7,2.54,0],[1.1,.1,1.1]),e.use(w(F)).box([-2.05,2.64,0],[.84,.35,.88]).box([-2.48,2.86,0],[.56,.55,.62]);for(let t=0;t<6;t++){const a=t*Math.PI/3,c=2.86+.195*Math.sin(a),u=.195*Math.cos(a);e.use(w(4673889)).box([-3,c,u],[1.06,.11,.11]).use(z(16717888,4)).box([-3.54,c,u],[.05,.09,.09])}return $(e,-2.52,2.52,.72,.7),I(e,[-1.6,1.62],.92,.36),e.build()}function ve(){const e=k();e.use({kind:m.gloss,colour:13208133,extra:3}).turned([0,0,0],[[.03,0],[.72,1.55],[.8,1.6],[.8,1.74],[.7,1.76]],14);for(let o=0;o<7;o++){const r=o/7*Math.PI*2,s=r+1.2;e.use({colour:9394728}).wire([Math.cos(r)*.1,.18,Math.sin(r)*.1],[Math.cos(s)*.72,1.52,Math.sin(s)*.72],.025).wire([Math.cos(s)*.1,.18,Math.sin(s)*.1],[Math.cos(r)*.72,1.52,Math.sin(r)*.72],.025)}return e.use({kind:m.gloss,colour:16037574,extra:3,glow:0}).turned([0,1.62,0],[[.7,0],[.86,.2],[.78,.52],[.5,.8]],14).use({kind:m.gloss,colour:16183004,extra:3}).turned([0,2.2,0],[[.5,0],[.66,.2],[.56,.5],[.24,.74],[.02,.9]],14),e.use({colour:4859412}).box([.34,2.95,.1],[.16,.95,.16]).use(z(14160938,.7)).turned([-.05,3.02,0],[[.02,0],[.16,.1],[.16,.22],[.02,.32]],10),e.build()}function ce(){const e=k();e.use(w(L)).box([0,.8,0],[6,.9,2.1]),P(e,-3,1.5,1.2,2.75,1.05,1,.04,.1),P(e,1.4,3,1.2,1.4,1.03,.96,0,.1),e.use(C),P(e,1.44,2.92,1.36,2.3,1,.88,0,.7),e.use(w(L)),P(e,.8,2.3,2.3,2.75,.98,.94,0,.2),j(e,-2.8,1.4,1.05,1.07,.42);for(const o of[-1,1])e.use(w(q)).box([-.8,1.9,o*1.05],[2.6,.2,.04]).use({colour:460811}).box([-.8,2.3,o*1.03],[1.9,.3,.05]),e.use(T(o>0)).box([1.3,2.88,o*.5],[.34,.22,.8]);return $(e,-3.02,3.02,.8,.78),I(e,[-1.9,1.95],.98,.4),e.build()}function ue(){const e=k(),o={colour:723466};return e.use(o),P(e,-2.2,2.1,.18,.62,.86,.8,.1,.3),P(e,-1.5,.7,.62,1.05,.7,.46,.5,.5),e.use({colour:2364688}).box([1.4,.72,.1],[1,.05,1.3],.3).box([-1.7,.75,-.2],[.8,.05,1.2],-.4),e.use(z(16734740,1.6)).box([-.4,.66,0],[1.5,.1,1]).use(W).box([-1.3,.2,.95],[.6,.24,.5],.5).box([1.5,.24,-.9],[.6,.5,.2],.3),e.build()}function de(){const e=k(),o=(a,c,u)=>[a,c,u];e.use(w(11680290)).box([4.4,1.35,0],[1.9,1.7,2.3]).use(C).box([5.36,1.75,0],[.04,.7,1.9]).use({colour:F}).box([-.6,.72,0],[9.6,.3,1.7]);const r=12,s=1.12,t=(a,c,u=s)=>o(c,2+Math.cos(a/r*Math.PI*2)*u,Math.sin(a/r*Math.PI*2)*u);for(let a=0;a<r;a++)e.use(w(a===2||a===9?15769632:13159634)).quad(t(a+1,-5.2),t(a+1,3.1),t(a,3.1),t(a,-5.2)),e.use(w(se)).quad(t(a,-5.2),t(a,-5.5,.5),t(a+1,-5.5,.5),t(a+1,-5.2)).quad(t(a+1,3.1),t(a+1,3.3,.5),t(a,3.3,.5),t(a,3.1));return $(e,-5.5,5.4,.8,.85),I(e,[-4.2,-3.1,2.6,4.5],1.02,.46),e.build()}function he(){const e=k();e.use(w(L)),P(e,-4.2,3.4,0,1.6,1.5,1.25,.3,1.1),e.use(w(q)),P(e,-3.8,2.4,1.6,2,1.2,.8,.3,.6),e.use(C),P(e,2.2,4.3,.5,1.5,1.2,.9,0,1.2),j(e,-3.6,2,.5,1.5,.46);for(const o of[-3,2.4])for(const r of[-1,1])e.use({colour:F}).box([o,.9,r*1.9],[.4,.24,1]).turned([o,.5,r*3.1],[[1.2,0],[1.3,.3],[1.2,.7],[1.05,.7],[1.05,.1]],14).use(z(5818623,2.6)).turned([o,.46,r*3.1],[[.9,.02],[.05,0]],12);for(const o of[-1,1])e.use(T(o>0)).box([-1,2.1,o*.5],[.5,.22,.7]).use(z(15266559,8)).box([3.6,.1,o*.6],[.3,.14,.3]);return e.use(z(16747050,3)).box([-.4,-.04,0],[2.6,.05,1.7]),e.build()}function xe(){const e=k(),o=w(1120034),r=w(4740199),s={colour:F};for(const t of[-1,1]){const a=t<0?1:2,c=t<0?3:4,u=(n,i)=>({...n,sway:i});e.use(u(s,a)).box([0,.62,t*.17],[.13,.42,.13]).use(u(o,a)).box([.01,.3,t*.17],[.24,.36,.2]).use(u(r,a)).box([.13,.4,t*.17],[.04,.16,.16]).use(u(s,a)).box([.06,.06,t*.17],[.42,.12,.24]),e.use(u(r,c)).box([0,1.42,t*.42],[.48,.31,.32]).use(u(s,c)).box([0,1.18,t*.43],[.12,.3,.12]).use(u(o,c)).box([0,.92,t*.43],[.2,.32,.2]),t<0?e.use(u(s,c)).box([0,.7,t*.43],[.16,.14,.16]):e.use(u(s,c)).turned([0,.5,t*.43],[[.06,0],[.09,.02],[.09,.3],[.13,.34]],8).use(u(z(16761402,5),c)).turned([0,.6,t*.43],[[.1,0],[.1,.05]],8).box([0,.49,t*.43],[.08,.02,.08])}e.use(s).box([0,.84,0],[.22,.16,.36]).use(o).box([0,1.02,0],[.3,.22,.42]).use(r).box([0,1.32,0],[.46,.46,.69]).use(o).box([.22,1.36,0],[.03,.26,.4]).box([-.27,1.3,0],[.16,.4,.4]);for(let t=0;t<6;t++)e.use(w(t%2?15122970:q)).box([.16,1.12,-.18+t*.072],[.02,.07,.072]);e.use(z(5818623,4)).box([.245,1.4,.1],[.02,.1,.08]),e.use({...s,sway:6}).box([0,1.56,0],[.12,.1,.14]).use({...r,sway:6}).box([.02,1.7,0],[.28,.2,.32]).use({...C,sway:6}).box([.165,1.7,0],[.02,.12,.28]),e.use({...z(16715813,12),sway:6}).box([.183,1.7,0],[.024,.036,.3]),e.use({...o,sway:6}).box([.11,1.79,0],[.23,.056,.4]);for(const t of[-1,1])e.use(w(1844531)).box([-.13,1.52,t*.32],[.36,.24,.12]),e.use(z(14822179,3)).box([.242,1.32,t*.23],[.03,.032,.09]);return e.build()}function me(){const e=k(),o=14;e.use({kind:m.gloss,colour:12089876,extra:2,glow:0}).turned([0,0,0],[[.2,0],[.46,.1],[.52,.28],[.42,.5],[.2,.64],[.12,.7],[.2,.8]],o);for(let r=0;r<o;r++){const s=r/o*Math.PI*2;e.use(z(16757790,.3)).wire([Math.cos(s)*.47,.4,Math.sin(s)*.47],[Math.cos(s+.5)*.13,.7,Math.sin(s+.5)*.13],.022)}return e.build()}const we=()=>[ne(),re(),ie(),ce(),ue()],be=["icecream","police","bike","wagon","wreck"];function ge(){const e=k();for(const o of[-1,1])e.use({sway:o<0?1:2,extra:2}).box([0,.42,o*.1],[.17,.84,.15]).use({sway:o<0?1:2,extra:4,colour:1381658}).box([.05,.05,o*.1],[.27,.1,.12]);e.use({extra:1}).turned([0,.76,0],[[.13,0],[.17,.1],[.17,.3],[.2,.52],[.16,.64],[.06,.7]],9,1.3);for(const o of[-1,1])e.use({sway:o<0?3:4,extra:1}).box([0,1.1,o*.27],[.11,.56,.1]);e.use({extra:3}).turned([.02,1.46,0],[[.04,0],[.1,.05],[.115,.14],[.1,.23],[.02,.28]],9),e.use({extra:5}).turned([-.015,1.55,0],[[.12,0],[.13,.08],[.1,.19],[.01,.23]],9),e.use({sway:6,extra:6}).box([-.02,.98,.34],[.3,.3,.1]),e.use({sway:5,extra:4,colour:2369066}).box([.12,1.7,0],[.02,.8,.02]),e.use({sway:7,extra:8,colour:1776930}).box([.03,.8,.27],[.07,.2,.06]).use({sway:7,extra:9,colour:1776930}).box([.02,.66,.27],[.05,.16,.05]),e.use({sway:8,extra:8,colour:791600}).turned([0,1.67,0],[[.13,0],[.17,.06],[.15,.1],[.01,.12]],9).box([.14,1.68,0],[.12,.02,.2]);for(let o=0;o<8;o++){const r=o/8*Math.PI*2,s=(o+1)/8*Math.PI*2,t=(a,c,u)=>[.12+Math.cos(a)*c,u,Math.sin(a)*c];e.use({sway:5,extra:7,seed:o%2?.3:0,kind:m.cloth}).quad(t(s,.62,1.88),t(r,.62,1.88),t(r,.36,2.08),t(s,.36,2.08)).quad(t(s,.36,2.08),t(r,.36,2.08),t(r,.01,2.16),t(s,.01,2.16))}return e.build()}function ye(){const e={kind:m.gloss,extra:1},o={kind:m.gloss,colour:724500,extra:2},r={colour:855312},s=(l,v,p,d,x)=>{for(const h of[-1,1])l.use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([p,d,h*x],[.12,.17,.34]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([v,d+.08,h*x],[.1,.16,.36])},t=(l,v,p,d,x=.33)=>{l.use(r);for(const h of[v,p])for(const g of[-1,1])l.box([h,x,g*d],[x*1.8,x*1.9,.2])},a=k();{const l=a,v=(p,d,x,h,g,f,y,M)=>{const b=(U,E,N)=>[U,E,N];l.quad(b(p,x,g),b(d,x,g),b(d-M,h,f),b(p+y,h,f)).quad(b(d,x,-g),b(p,x,-g),b(p+y,h,-f),b(d-M,h,-f)),l.quad(b(d,x,g),b(d,x,-g),b(d-M,h,-f),b(d-M,h,f)).quad(b(p,x,-g),b(p,x,g),b(p+y,h,f),b(p+y,h,-f)),l.quad(b(p+y,h,f),b(d-M,h,f),b(d-M,h,-f),b(p+y,h,-f))};l.use(e),v(-2.22,2.22,.28,.62,.84,.88,.02,.04),v(-2.2,2.18,.62,.88,.88,.78,.16,.34),l.use(o),v(-1.75,1,.88,1.36,.76,.58,.42,.72),l.use(e),v(-1.3,.28,1.35,1.42,.6,.54,.05,.05),s(l,-2.2,2.2,.62,.62),t(l,-1.35,1.4,.8),l.use({kind:m.lamp,colour:16761962,glow:4,extra:22}).box([-.45,1.5,0],[.2,.17,.5])}const c=k();{const l=c;l.use(e).turned([.1,.22,0],[[.3,0],[1.9,.12],[2.3,.34],[1.7,.62],[.6,.74]],18,.43).box([-1.7,.62,0],[1.4,.22,1.7]).box([-2.2,.86,0],[.4,.06,1.9]),l.use(o).turned([.35,.72,0],[[1.15,0],[.95,.26],[.4,.4],[.01,.42]],16,.62);for(const v of[-1,1])l.use({kind:m.lamp,colour:5818623,glow:2.4}).box([-.2,.3,v*1],[1.7,.05,.06]).use({kind:m.lamp,colour:v>0?16718370:2775807,glow:14,extra:25,seed:v>0?0:.5}).box([.2,1.2,v*.4],[.34,.2,.66]);s(l,-2.4,2.25,.5,.5)}const u=k();{const l=u;l.use(e).box([0,.62,0],[4.8,.7,1.7]).box([-.55,1.45,0],[3.7,1.15,1.66]).use(o).box([1.62,1.28,0],[.8,.72,1.52]).box([-.6,1.55,0],[2.6,.5,1.7]).use({colour:12106429}).box([-.6,2.06,0],[3.2,.06,1.3]),s(l,-2.42,2.42,.68,.62),t(l,-1.55,1.6,.8)}const n=k();{const l=n;l.use(e).box([0,1.05,0],[10.4,1.4,2.4]).box([0,2.85,0],[10.3,.4,2.36]).use({colour:16770749,glow:1.5,kind:m.lamp,extra:23}).box([0,2.2,0],[10.2,.92,2.3]).use(o).box([5.12,2.05,0],[.16,1.2,2.2]).use({colour:13159116}).box([-1.5,3.12,0],[2.6,.24,1.6]).box([2.4,3.1,0],[1.4,.18,1.3]).use({colour:16756804,glow:4,kind:m.lamp}).box([5.22,2.82,0],[.06,.28,1.7]),s(l,-5.22,5.24,.75,.9),t(l,-3.2,3.4,1.12,.46)}const i=k();return i.use(e).box([-.35,.62,0],[1,.3,.3]).box([.55,.7,0],[.18,.8,.34]).use(r).box([.72,.26,0],[.5,.5,.11]).box([-.66,.26,0],[.5,.5,.12]).use({extra:1,colour:2765120}).turned([-.2,.78,0],[[.17,0],[.2,.3],[.22,.5],[.06,.66]],8,1.2).use({kind:m.gloss,colour:14210252,extra:2}).turned([-.16,1.4,0],[[.1,0],[.16,.1],[.14,.24],[.01,.31]],9).use({colour:10107434}).box([-.82,1,0],[.44,.44,.44]).use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([.78,.95,0],[.1,.16,.2]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([-.92,.7,0],[.06,.12,.2]),[a.build(),u.build(),n.build(),i.build(),c.build()]}function ke(){const e=k(),o={kind:m.gloss,colour:855571,extra:3},r={kind:m.gloss,colour:12172482,extra:3};e.use(o).box([0,.56,0],[6.6,.5,1.8]).box([0,.86,0],[6.4,.14,1.68]),e.use({kind:m.gloss,colour:724500,extra:2}).box([-.35,1.13,0],[4.3,.42,1.42]).use(o).box([-.4,1.37,0],[4.1,.08,1.36]);for(const s of[-1.5,-.3,.9])e.box([s,1.14,0],[.12,.44,1.46]);e.use(r).box([0,.6,0],[6.5,.05,1.84]).box([3.31,.55,0],[.05,.3,.8]);for(const s of[-1,1]){e.use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([3.3,.62,s*.66],[.12,.17,.34]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([-3.3,.68,s*.66],[.1,.16,.4]),e.use({colour:855312});for(const t of[-2.2,2.2])e.box([t,.33,s*.82],[.6,.62,.2])}return e.build()}function Pe(){const e=k();return e.use({kind:m.gloss,colour:11186872,extra:3}).box([0,.9,0],[17.6,1.2,2.8]).box([0,2.95,0],[17.4,.5,2.76]).use({colour:10104634,kind:m.gloss,extra:3}).box([0,1.42,0],[17.62,.2,2.84]),e.use({colour:16773330,glow:2.2,kind:m.lamp,extra:23}).box([0,2.1,0],[17.2,1.2,2.72]).use({colour:13225168}).box([-3,3.3,0],[4,.3,1.8]).box([4,3.3,0],[4,.3,1.8]),e.build()}const le=(e,o)=>[e[0]-o[0],e[1]-o[1],e[2]-o[2]],X=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],_=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],Z=e=>{const o=Math.hypot(...e);return[e[0]/o,e[1]/o,e[2]/o]};function ze(e,o,r,s,t){const a=Z(le(o,r)),c=Z(X([0,1,0],a)),u=X(a,c),n=1/Math.tan(s*Math.PI/360),i=1,l=420,v=(l+i)/(i-l),p=2*l*i/(i-l),d=n/t,x=-_(c,o),h=-_(u,o),g=-_(a,o);for(let f=0;f<3;f++)e[f*4]=c[f]*d,e[f*4+1]=u[f]*n,e[f*4+2]=a[f]*v,e[f*4+3]=-a[f];return e[12]=x*d,e[13]=h*n,e[14]=g*v+p,e[15]=-g,[-a[0],-a[1],-a[2]]}function Me(e,o,r,s,t){const a=u=>e[u]*o+e[4+u]*r+e[8+u]*s+e[12+u],c=a(3)+t*2;return Math.abs(a(0))<c&&Math.abs(a(1))<c}const qe=e=>[16,8,0].reduce((o,r)=>o|Math.round(((e>>r&255)/255)**2.2*255)<<r,0);function Ce(){const e=(s,t,a)=>{const c=document.createElement("canvas");c.width=s,c.height=t;const u=c.getContext("2d"),n=u.createImageData(s,t);for(let i=0;i<t;i++)for(let l=0;l<s;l++){const v=(i*s+l)*4;n.data[v]=n.data[v+1]=n.data[v+2]=255,n.data[v+3]=Math.round(Math.max(0,Math.min(1,a((l+.5)/s,(i+.5)/t)))*255)}return u.putImageData(n,0,0),te.from(c,!0)},o=e(128,128,(s,t)=>{const a=((s-.5)**2+(t-.5)**2)*4;return Math.max(0,1-a)**2/(1+5*a)}),r=e(128,64,(s,t)=>{const a=Math.abs(t-.5)*2,c=.16+.74*s;return Math.exp(-((a/c)**2)*2.6)*Math.min(1,s*14)*(1-s)**1.3*(1-a**6)});return{round:o,beam:r}}const K=Y.VERTEX|Y.COPY_DST,ee=({data:e})=>{const o=new R({data:e,usage:K}),r=(s,t)=>({buffer:o,format:s,stride:64,offset:t*4});return{aPosition:r("float32x3",0),aNormal:r("float32x3",3),aUV:r("float32x2",6),aColour:r("float32x4",8),aLook:r("float32x4",12)}};function Le(e){const o=new Float32Array(e*4),r=new Float32Array(e*4),s=[o,r].map(a=>new R({data:a,usage:K}));let t=0;return{place:o,habit:r,own:{iPlace:{buffer:s[0],format:"float32x4",stride:16,offset:0,instance:!0},iHabit:{buffer:s[1],format:"float32x4",stride:16,offset:0,instance:!0}},clear(){t=0},add(a,c,u,n,i,l,v,p){if(t>=e)return;const d=t++*4;o[d]=a,o[d+1]=c,o[d+2]=u,o[d+3]=n,r[d]=i,r[d+1]=l,r[d+2]=v,r[d+3]=p},send(a){if(a.visible=t>0,a.geometry.instanceCount=t,t)for(const c of s)c.update()},get used(){return t}}}const Ae=e=>new G({attributes:ee(e),indexBuffer:e.indices}),He=(e,o)=>new G({attributes:{...ee(e),...o.own},indexBuffer:e.indices,instanceCount:1});function Se(e,o=!0){const r={buffer:new R({data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),usage:K}),format:"float32x2",stride:8,offset:0},{iPlace:s}=e.own;return new G({attributes:o?{aPosition:r,...e.own}:{aPosition:r,iPlace:s},indexBuffer:new Uint32Array([0,1,2,0,2,3]),instanceCount:1})}function Te(){const e=o=>Object.assign(new ae,{depthTest:!0,depthMask:!0,culling:!0,blend:!1},o);return{solid:e({}),flipped:e({clockwiseFrontFace:!0}),twoSided:e({culling:!1}),thin:e({depthMask:!1,culling:!1,blend:!0,blendMode:"normal"})}}const S={x:-78,z:-122,size:176,tall:64},Q=5,V=`#version 300 es
precision highp float;
uniform mat4 uCamera;
uniform vec3 uEye;
uniform float uFocus;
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
/** How far the wind has carried things by now. The wind changes, so this cannot be worked out from the time. */
uniform float uBlown;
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
uniform float uNocturne;
uniform float uGala;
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
`,Ve=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${S.x}., ${S.z}.)) / ${S.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${Q}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${Q}.; }
float heightAt(vec2 p, float lod) { return textureLod(uHeights, onMap(p), lod).r * ${S.tall}.; }
/** Light that has gathered at a point, from the lamps, signs, stalls and traffic around it. */
vec3 gathered(vec3 p, vec3 n) {
  float under = smoothstep(2.3, 3.2, p.y) * max(0., n.y);
  vec3 low = lowLight(p.xz + n.xz * 1.3, 0.) * exp(-max(0., p.y - 1.) / 4.6) * (1. - .8 * under);
  low += lowLight(p.xz + n.xz * 4., 4.) * exp(-p.y / 17.) * .42 * (1. - .5 * n.y);
  vec3 high = highLight(p.xz + n.xz * 1.6, 0.); high = mix(vec3(dot(high, vec3(.3, .55, .15))), high, .72) * smoothstep(3., 10., p.y) * smoothstep(36., 18., p.y);
  return low + high;
}
const float SHADE_RANGE = 96., SHADE_LOW = 16.;
uniform sampler2D uAir;
const float AIR_RANGE = 8.;
/** The light that hangs over a point on the way to the eye, from one of its four layers upwards. */
vec3 glowAbove(vec3 p, vec3 up, int from) {
  vec3 glow = vec3(0.);
  for (int i = from; i < 4; i++) {
    float y = 1.5 + float(i) * 4.5; vec3 q = p + up * (y - p.y);
    glow += lowLight(q.xz, 3.4) * exp(-y / 6.) * .5 + highLight(q.xz, 3.) * .22 * smoothstep(2., 9., y);
  }
  return glow;
}
/** How sharp a place is, from 1 at the crossing down to a little soft on the nearest roofs and at the ends of the streets. */
float crisp(vec3 p) {
  if (uFocus <= 0. || uMirror < 0.) return 1.;
  float away = length(uEye - p) / uFocus;
  return 1. - max(smoothstep(.86, .56, away), smoothstep(1.2, 1.9, away));
}
/** Haze close to the ground, glowing with whatever is lit inside it. "at" is the place on the screen. */
vec3 throughAir(vec3 colour, vec3 p, vec2 at) {
  vec3 way = uEye - p; float far = length(way);
  float inside = clamp((34. - p.y) / max(1., way.y), 0., 1.) * far, thick = 1. - exp(-inside * uHaze.a);
  vec3 glow = vec3(0.); int from = int(max(0., ceil((p.y - 1.5) / 4.5)));
  // The reflection looks along other lines, so it adds up the layers itself.
  if (from < 4) {
    if (uMirror < 0.) glow = glowAbove(p, way / max(1., way.y), from);
    else {
      float tall = float(textureSize(uAir, 0).y) / 4., down = clamp(at.y / uSize.y * tall, .5, tall - .5) / tall;
      glow = textureLod(uAir, vec2(at.x / uSize.x, (down + float(from)) / 4.), 0.).rgb * AIR_RANGE;
    }
  }
  colour += glow * (.028 + uHaze.a * 7.);
  float beyond = smoothstep(105., 210., far);
  return mix(mix(colour, uHaze.rgb + glow * .09, thick), uHaze.rgb, beyond * .8);
}
uniform sampler2D uShade;
float sunlight(vec3 p, vec3 n) {
  float face = dot(n, uSun); if (face <= 0. || uSunColour.r < .05) return 0.;
  float clear = 1.; vec3 q = p + n * .35;
  // Most places are well inside the sun or the shade, and this map knows which. Only an edge has to be worked out.
  vec2 at = onMap(q.xz);
  if (at == clamp(at, 0., 1.)) {
    vec2 edge = textureLod(uShade, at, 0.).rg * SHADE_RANGE - SHADE_LOW;
    if (q.y >= edge.x) return face; if (q.y <= edge.y) return 0.;
  }
  for (int i = 1; i < 14 && clear > 0.; i++) {
    float s = float(i) * float(i) * .42; vec3 r = q + uSun * s; if (r.y > ${S.tall}.) break;
    clear = min(clear, clamp((r.y - heightAt(r.xz, 0.)) / (.18 + s * .05) + .5, 0., 1.));
  }
  return face * clear;
}
`,Ue=`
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
`,D=(e,o)=>`${V}
in vec3 aPosition;
in vec3 aNormal;
in vec2 aUV;
in vec4 aColour;
in vec4 aLook;
${e}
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
  // The reflection ends at the ground. Cutting it off there in the other shader would stop the graphics card skipping what is hidden.
  if (uMirror < 0.) p.y = max(p.y, .02);
  p.y *= uMirror;
  gl_Position = uCamera * vec4(p, 1.);
  gl_Position.y = -gl_Position.y;
}`,Ee=D("",`
  float loose = aLook.z * uWind;
  p.xz += vec2(.9, .45) * loose * (.05 * sin(uTime * 2.1 + p.x * .7 + p.z * .9) + .03 * sin(uTime * 5.3 + p.x * 2.1 + p.y * 3.));
  p.y += loose * .02 * sin(uTime * 3.7 + p.x * 1.9);
  // Rubbish piles up, and fires are lit, only as far as the street has been let go.
  if ((aLook.w > 23.5 && aLook.w < 24.5 && aLook.y > uGrit * 1.1) || (aLook.w > 26.5 && aLook.w < 27.5 && aLook.x != 2. && uGala < .02) || (aLook.x > 5.5 && aLook.x < 6.5 && aLook.w > 8.5 && aLook.w < 9.5 && uGrit < .12)) p = vec3(0., -9., 0.);`),Ne=D(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, z, turn, step. iHabit: seed, pace, umbrella (2 is a red one), height (with twenty more for every metre off the ground).
  // Below nothing, the third says what they wear or hold: a gown (1, 3, 4), a dinner jacket (2), a camera (5), or a part in
  // the chase: police (6), robber (7), robot (8) or passer-by (9). Tenths of those say how they stand: see POSE in core/shots.ts.
  float part = aLook.z, role = aLook.w, seed = iHabit.x, stride = min(1., iHabit.y / 1.3) * .62, wears = -iHabit.z, pose = 0.;
  if (wears > 5.5) { pose = floor(fract(wears) * 10. + .5); wears = floor(wears + .05); }
  bool drama = wears > 5.5;
  bool gown = wears > .5 && wears < 1.5 || wears > 2.5 && wears < 4.5;
  if (gown && part > .5 && part < 2.5) { float low = 1. - p.y / .84; stride = 0.; p.xz *= 1.25 + vec2(1.1, .9) * low; p.x -= .34 * low * low; }
  if (part > .5 && part < 4.5 || part > 6.5 && part < 7.5) {
    if (part > 6.5) part = 4.;
    float leg = step(part, 2.5), way = mod(part, 2.) < .5 ? 1. : -1., pivot = mix(1.38, .84, leg);
    float a = sin(iPlace.w) * way * stride * mix(-.8, 1., leg);
    if (leg < .5 && iHabit.z > .5 && part > 3.5) a = 1.1;
    if (leg < .5 && wears > 4.5 && wears < 5.5) a = 2.;
    if (leg < .5 && drama) a = pose > .5 && pose < 1.5 ? part > 3.5 ? 1.57 : 1.35 : pose > 1.5 && pose < 2.5 ? 2.9 : pose > 2.5 && pose < 3.5 ? .9
      : pose > 3.5 && pose < 4.5 ? 2.5 + .5 * sin(uTime * 9. + seed * 3. + part) : pose > 4.5 && pose < 5.5 ? -.7 : pose > 5.5 ? .25 + .12 * sin(uTime * 1.1 + seed) : a;
    vec2 q = vec2(p.x, p.y - pivot); float c = cos(a), s = sin(a); p.x = q.x * c - q.y * s; p.y = pivot + q.x * s + q.y * c;
  }
  if (part > 4.5 && part < 5.5) { p = iHabit.z > .5 ? p + vec3(.06, .03 * sin(iPlace.w * 2.), .12) : vec3(0., 1., 0.); }
  if (part > 5.5 && part < 6.5 && (hash(seed + 3.1) > .42 || wears > .5)) p = vec3(0., 1., 0.);
  if (aLook.z > 6.5 && aLook.z < 7.5 && (wears < 5.5 || wears > 7.5 || pose > 1.5 && pose < 5.5)) p = vec3(0., 1., 0.);
  if (aLook.z > 7.5 && (wears < 5.5 || wears > 6.5)) p = vec3(0., 1., 0.);
  // Crouched behind something, or with nothing left in the battery.
  if (drama && pose > 2.5 && pose < 3.5) { p.y *= .62; p.x += .1 * p.y; }
  if (drama && pose > 5.5) p.x += .16 * max(0., p.y - .8) * max(0., p.y - .8);
  if (wears > 8.5 && pose > 3.5 && pose < 4.5) p.y += .16 * abs(sin(uTime * 6. + seed));
  p.y += abs(cos(iPlace.w)) * .035 * stride;
  float raised = floor(iHabit.w * .5) * .1; p *= iHabit.w - raised * 20.; p.xz *= 1.12;
  turnBy(p, iPlace.z); turnBy(n, iPlace.z);
  p.xz += iPlace.xy; p.y += raised;
  float h = hash(seed), k = hash(seed + 7.7);
  vec3 coat = h < .34 ? vec3(.016, .017, .022) : h < .52 ? vec3(.03, .045, .085) : h < .64 ? vec3(.24, .17, .10) : h < .75 ? vec3(.46, .43, .38) : h < .83 ? vec3(.33, .035, .03) : h < .96 ? vec3(.10, .13, .07) : vec3(.42, .24, .04);
  vec3 skin = mix(vec3(.55, .34, .24), vec3(.20, .11, .07), k * k);
  if (wears > .5 && wears < 4.5 && role < 2.5) vColour.rgb = wears < 1.5 ? vec3(.03, .50, .30) : wears < 2.5 ? vec3(.012, .012, .016) : wears < 3.5 ? vec3(.95, .62, .16) : vec3(.72, .80, .95);
  else if (role < 1.5) vColour.rgb = coat;
  else if (role < 2.5) vColour.rgb = k < .5 ? vec3(.02, .022, .03) : k < .8 ? vec3(.04, .055, .10) : vec3(.18, .15, .12);
  else if (role < 3.5) vColour.rgb = skin;
  else if (role > 4.5 && role < 5.5) vColour.rgb = k < .8 ? vec3(.012, .010, .010) : k < .92 ? vec3(.10, .05, .02) : vec3(.5, .46, .40);
  else if (role > 5.5 && role < 6.5) vColour.rgb = hash(seed + 1.) < .5 ? vec3(.5, .47, .42) : vec3(.12, .06, .03);
  else if (role > 6.5 && role < 7.5) {
    float u = hash(seed + 5.);
    vColour.rgb = u < .40 ? vec3(.62, .68, .72) : u < .66 ? vec3(.02, .022, .03) : u < .76 ? vec3(.04, .07, .18) : u < .85 ? vec3(.50, .04, .04) : u < .93 ? vec3(.62, .42, .05) : vec3(.10, .34, .30);
    if (iHabit.z > 1.5) vColour.rgb = vec3(.60, .02, .03);
    vOwn.y = u < .40 ? 1. : .22;
  }
  vOwn.x = 1.; vLook.z = 0.; if (role < 6.5) vLook.w = 0.;
  if (wears > 5.5 && wears < 7.5) {
    // Dark blue with a pale collar, or stripes and a mask.
    if (role < 2.5) vColour.rgb = wears < 6.5 ? vec3(.012, .024, .085) : role < 1.5 ? vec3(.012) : vec3(.03, .03, .04);
    if (wears > 6.5 && role < 1.5) vLook.w = 6.;
    if (wears > 6.5 && role > 4.5 && role < 5.5) vColour.rgb = vec3(.01);
    if (role > 8.5) { vLook.x = 6.; vLook.w = 18.; vColour = wears < 6.5 ? vec4(.1, .7, 1., 5.) : vec4(1., .08, .22, 5.); if (pose > 5.5) vColour.a = .1; }
  }`),Oe=D(`in vec4 iPlace;
in vec4 iHabit;`,`
  float part = aLook.z, seed = iHabit.x, pose = floor(fract(-iHabit.z) * 10. + .5), stride = min(1., iHabit.y) * .5;
  if (part > .5 && part < 4.5) {
    float leg = step(part, 2.5), way = mod(part, 2.) < .5 ? 1. : -1., pivot = mix(1.42, .86, leg), a = sin(iPlace.w) * way * stride * mix(-.5, 1., leg);
    if (leg < .5) a = pose > .5 && pose < 1.5 ? part > 3.5 ? 1.57 : .5 : pose > 3.5 && pose < 4.5 ? part > 3.5 ? .1 : 2.55 : pose > 5.5 ? .12 : a;
    vec2 q = vec2(p.x, p.y - pivot), m = n.xy; float c = cos(a), s = sin(a); p.x = q.x * c - q.y * s; p.y = pivot + q.x * s + q.y * c; n.xy = vec2(m.x * c - m.y * s, m.x * s + m.y * c);
  }
  // A flat battery: the head drops and the eyes go out.
  if (pose > 5.5) { if (part > 5.5) { p.x += .1; p.y -= .1; } if (aLook.w > 17.5) vColour.a *= .06 + .3 * step(.93, fract(uTime * .7 + seed)); }
  p.y += abs(cos(iPlace.w)) * .03 * stride;
  float raised = floor(iHabit.w * .5) * .1; p *= iHabit.w - raised * 20.;
  turnBy(p, iPlace.z); turnBy(n, iPlace.z); p.xz += iPlace.xy; p.y += raised; vOwn = vec4(2., 0., 3., 1.); vLook.z = 0.;`),Fe=D(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, y, z, turn. iHabit: seed, brake, what it is, how brightly its lamps burn.
  float h = hash(iHabit.x), what = iHabit.z;
  // The giant cone (6) tips over by the last number, and the dumpling (7) is as large as it says.
  if (what > 5.5 && what < 6.5) { float c = cos(iHabit.w), s = sin(iHabit.w); p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c); n.xy = vec2(n.x * c - n.y * s, n.x * s + n.y * c); }
  if (what > 6.5) p *= iHabit.w;
  turnBy(p, iPlace.w); turnBy(n, iPlace.w); p += iPlace.xyz;
  if (aLook.w > .5 && aLook.w < 1.5) vColour.rgb = what > .5 && what < 1.5 ? (h < .5 ? vec3(.62, .34, .02) : h < .75 ? vec3(.02, .13, .06) : vec3(.012, .013, .017)) : what > 1.5 && what < 2.5 ? (h < .5 ? vec3(.40, .04, .03) : vec3(.06, .16, .22))
    : h < .36 ? vec3(.62, .63, .64) : h < .56 ? vec3(.015, .016, .02) : h < .72 ? vec3(.24, .25, .27) : h < .82 ? vec3(.03, .06, .16) : h < .91 ? vec3(.30, .02, .02) : vec3(.16, .13, .09);
  if (aLook.w > 21.5 && aLook.w < 22.5 && what != 1.) p = iPlace.xyz;
  if (aLook.w > 24.5 && what != 3.) p = iPlace.xyz;
  vOwn = vec4(2., iHabit.yzw);`),B=18,Ie=`${V}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
flat in vec4 vLook;
flat in vec4 vOwn;
uniform vec4 uLamp[${B}];
uniform vec4 uTone[${B}];
out vec4 finalColor;
void main() {
  float kind = floor(vLook.x + .5), seed = vLook.y, extra = vLook.w; vec3 p = vPlace, n = normalize(vNormal), way = normalize(uEye - p), paint = vColour.rgb, glow = vec3(0.); float polish = 0.;
  if (kind == 1.) {
    // vUV is road units along, and metres across.
    float across = abs(vUV.y), grain = noise(p.xz * 3.1) * .5 + noise(p.xz * .37) * .5; paint = vec3(.052, .050, .056) * (.72 + .55 * grain);
    float soft = fwidth(vUV.y) + .02, dash = step(.5, fract(vUV.x / 12.));
    paint = mix(paint, vec3(.62, .58, .50), max(smoothstep(.07 + soft, .07, abs(across - 2.85)) * dash, smoothstep(.09 + soft, .09, abs(across - 5.45))) * .8);
    paint = mix(paint, vec3(.66, .46, .10), smoothstep(.1 + soft, .1, abs(across - .22)) * .8); polish = .25 + .75 * uWet;
  } else if (kind == 2.) {
    // A tower: vUV is in metres, and the seed says how it is lit.
    vec2 size = seed > .5 ? vec2(2.6, 3.3) : vec2(1.7, 3.3), cell = floor(vUV / size), f = fract(vUV / size); float who = hash(cell + floor(seed * 977.)), row = hash(vec2(cell.y, floor(seed * 577.)));
    float glass = step(.14, f.x) * step(f.x, .86) * step(.24, f.y) * step(f.y, .84), on = step(1. - (.10 + .34 * row * row) * mix(.4, 1., uNight), who);
    vec3 lamp = who > .97 ? vec3(.4, .8, 1.3) : mix(vec3(1.4, .8, .35), vec3(1.2, 1.15, 1.), hash(who * 91.));
    glow = glass * (lamp * on * (.35 + .9 * hash(who * 13.)) * .8 + uSkyColour * .3); paint *= 1. - .6 * glass;
  } else if (kind == 4.) {
    // The city far below: streets full of lamps between dark roofs.
    vec2 q = p.xz / 46., g = abs(fract(q + .12 * noise(q * .7)) - .5); float street = smoothstep(.455, .49, max(g.x, g.y)), dots = step(.72, noise(p.xz * .9)); paint = vec3(.020, .022, .030) * (.6 + .8 * hash(floor(q)));
    glow = vec3(1.2, .62, .22) * street * (.10 + .5 * dots) * uNight + vec3(.9, .8, .7) * step(.93, noise(p.xz * .43)) * .25 * uNight;
  } else if (kind == 6.) { float on = extra > 24.5 ? step(.5, fract(uTime * 2.3 + seed)) * step(.4, fract(uTime * 9.2)) : extra > 20.5 && extra < 21.5 ? .3 + 1.2 * vOwn.y : 1.; glow = paint * vColour.a * on * mix(.6, 1., uNight); paint *= .3; }
  else if (kind == 10.) polish = .5;
  else if (kind == 0. && extra == 6.) paint = mix(paint, vec3(.62, .60, .55), step(.5, fract(p.y * 6.5)));
  vec3 light = uSkyColour * (.55 + .45 * n.y) + uSunColour * max(0., dot(n, uSun)), shine = vec3(0.), r = reflect(-way, n);
  for (int i = 0; i < ${B}; i++) {
    vec3 to = uLamp[i].xyz - p; float reach = uLamp[i].w; if (reach <= 0.) break;
    float d2 = dot(to, to); if (d2 >= reach * reach) continue; float fade = max(0., 1. - d2 / (reach * reach)); vec3 dir = to * inversesqrt(d2 + .01);
    vec3 c = uTone[i].rgb * fade * fade / (1. + d2 * uTone[i].a); light += c * (.25 + .75 * max(0., dot(n, dir))); shine += c * pow(max(0., dot(r, dir)), 24.);
  }
  vec3 colour = paint * light + (shine * .45 + uSkyColour * .35 * facing(max(0., dot(way, n)), 4.)) * polish + glow;
  float far = length(uEye - p); colour = mix(colour, uHaze.rgb, 1. - exp(-far * uHaze.a));
  finalColor = vec4(min(colour, vec3(20.)), 1.);
}`,$e=`${V}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vAt;
flat out float vSide;
void main() {
  // iPlace: head and thickness. iHabit: tail and whose it is.
  vec3 head = iPlace.xyz, tail = iHabit.xyz; head.y *= uMirror; tail.y *= uMirror;
  vec3 way = head - tail; way /= max(.001, length(way));
  vec3 mid = mix(tail, head, aPosition.x * .5 + .5), side = normalize(cross(way, uEye - mid) + 1e-5);
  vec4 at = uCamera * vec4(mid + side * aPosition.y * iPlace.w + way * aPosition.x * iPlace.w, 1.);
  at.y = -at.y; gl_Position = at; vAt = aPosition; vSide = iHabit.w;
}`,De=`#version 300 es
precision highp float;
in vec2 vAt;
flat in float vSide;
out vec4 finalColor;
void main() {
  float kind = mod(vSide, 4.), heavy = step(3.5, vSide) * (1. - step(7.5, vSide));
  float trail = step(7.5, vSide), y = abs(vAt.y), x = vAt.x * .5 + .5;
  vec3 c = kind < .5 ? vec3(1., .045, .14) : kind < 1.5 ? vec3(.05, .49, 1.) : vec3(1., .42, .055);
  float ends = smoothstep(0., .18, x) * (1. - smoothstep(.94, 1., x));
  float taper = mix(.45, 1., x), width = y / taper;
  float corona = exp(-width * 4.5) * (1.5 + heavy * 2.);
  float core = exp(-width * width * 170.) * (3.8 + heavy * 2.8);
  float sheath = exp(-((width - .24) * (width - .24) * 64.)) * heavy * (.65 + .35 * sin(x * 28.));
  float tip = exp(-((x - .85) * (x - .85) * 169.) - width * width * 8.) * (1.5 + heavy * 2.);
  vec3 rgb = (c * (corona + sheath) + mix(c, vec3(1.), .83) * (core + tip)) * ends * taper * (1. - y*y);
  finalColor = vec4(rgb * mix(1., .65, trail), 0.);
}`,_e=`${V}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vAt;
flat out vec4 vPuff;
void main() {
  // iPlace: middle and radius. iHabit: heat, how solid, seed, and 1 cream, 2 spark, 3 dust ring, 4 energy flash, 5 cold vapour.
  vec3 p = iPlace.xyz; p.y *= uMirror;
  if (iHabit.w > 2.5 && iHabit.w < 3.5) {
    vec4 ground = uCamera * vec4(p + vec3(aPosition.x, 0., aPosition.y) * iPlace.w, 1.);
    ground.y = -ground.y; gl_Position = ground; vAt = aPosition; vPuff = iHabit; return;
  }
  vec4 at = uCamera * vec4(p, 1.); vec2 tall = vec2(length(vec3(uCamera[0].x, uCamera[1].x, uCamera[2].x)), length(vec3(uCamera[0].y, uCamera[1].y, uCamera[2].y)));
  at.xy += aPosition * iPlace.w * tall; at.y = -at.y; gl_Position = at; vAt = aPosition; vPuff = iHabit;
}`,Be=`${V}
in vec2 vAt;
flat in vec4 vPuff;
out vec4 finalColor;
void main() {
  float heat = vPuff.x, seed = vPuff.z, r = length(vAt), type = vPuff.w;
  if (r > 1.) discard;
  if (type > 4.5) {
    float cloud = (noise(vAt*3.+seed+uTime*.12)*.6+.4) * (1.-smoothstep(.28,1.,r))*vPuff.y;
    finalColor = vec4((vec3(.15,.23,.3)+uSkyColour*.6)*cloud,cloud); return;
  }
  if (type > 3.5) {
    vec3 c = seed < .5 ? vec3(1., .07, .19) : seed < 1.5 ? vec3(.06, .55, 1.) : vec3(1., .45, .05);
    float core = exp(-r*r*28.), glow = exp(-r*r*5.)*(1.-r*r);
    float rays = pow(max(0., cos(atan(vAt.y, vAt.x)*4.)), 16.) * exp(-r*3.);
    finalColor = vec4((mix(c,vec3(1.),.8)*core*5. + c*(glow*2. + rays*.65))*vPuff.y, 0.); return;
  }
  if (type > 2.5) {
    float ring = exp(-(r-.79)*(r-.79)*160.) * (1.-smoothstep(.91,1.,r));
    float dust = noise(vAt*10.+seed)*.65+.35;
    finalColor = vec4(vec3(.7,.43,.22)*ring*dust*vPuff.y*.72, ring*dust*vPuff.y*.2); return;
  }
  if (type > 1.5) { finalColor = vec4(mix(vec3(1., .45, .1), vec3(1., .9, .7), heat) * exp(-r * r * 7.) * (1. - r * r) * vPuff.y * 7. * step(r, 1.), 0.); return; }
  float lumps = noise(vAt * 2.1 + seed * 7.3 + uTime * .22) * .6 + noise(vAt * 4.7 + seed * 3.1 - uTime * .35) * .4, solid = smoothstep(1., .35, r + (lumps - .5) * .75) * vPuff.y;
  if (type > .5) { solid = smoothstep(1., .8, r) * vPuff.y; float lit = .55 + .45 * (vAt.y * .7 - vAt.x * .4); vec3 c = seed < 1.5 ? vec3(.93, .86, .74) : seed < 2.5 ? vec3(.90, .42, .52) : vec3(.42, .86, .66); finalColor = vec4(c * lit * (uSkyColour * 2. + .75) * solid, solid); return; }
  float hot = clamp(heat + (lumps - .5) * .88 - r * .24, 0., 1.);
  vec3 fire = mix(vec3(1.3, .16, .015), vec3(2.6, .95, .14), smoothstep(.2, .75, hot)); fire = mix(fire, vec3(6.2, 4.1, 2.0), smoothstep(.75, 1., hot));
  vec3 smoke = (vec3(.030, .027, .030) + uSkyColour * .22 + uSunColour * .06) * (.6 + .8 * lumps) + vec3(.16, .055, .015) * uNight * smoothstep(-.2, -1., vAt.y * -1.) * .4; float lit = smoothstep(.12, .42, hot);
  vec3 c = mix(smoke, fire, lit); c += vec3(1.3,.33,.06) * heat * smoothstep(.36,.72,lumps) * (1.-lit); finalColor = vec4(c * solid, solid * (1. - .75 * lit));
}`,Ge=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,Re=`#version 300 es
precision highp float;
in vec2 vUV;
uniform sampler2D uView;
uniform sampler2D uOver;
/** Whether there is a view, whether it is finished already, the time, and how much snow there is. */
uniform vec4 uAir;
out vec4 finalColor;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 tone(vec3 c) { c *= 1.25; c = c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14); return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }
void main() {
  vec2 q = vUV; q.x += (hash(vec2(floor(vUV.y * 90.), floor(uAir.z * 14.))) - .5) * .05 * uAir.w; vec3 c = vec3(0.);
  if (uAir.x > 0.) {
    if (uAir.y > .5) c = texture(uView, q).rgb;
    else { c = textureLod(uView, q, 0.).rgb + textureLod(uView, q, 2.).rgb * .14 + textureLod(uView, q, 3.5).rgb * .14 + textureLod(uView, q, 5.).rgb * .13; c = tone(c); }
    c = (c - .5) * 1.06 + .5; c += (hash(floor(vUV * 256.) + floor(uAir.z * 15.) * 7.1) - .5) * .05;
  }
  vec4 over = texture(uOver, vUV); c = c * (1. - over.a) + over.rgb;
  c = mix(c, vec3(hash(floor(vUV * vec2(64., 128.)) + floor(uAir.z * 24.) * 3.7)) * .7, uAir.w); c *= .94 + .06 * sin(vUV.y * 804.);
  vec2 d = abs(vUV - .5) - (.492 - .11); float edge = length(max(d, 0.)) - .11, a = smoothstep(.004, -.004, edge); finalColor = vec4(max(c, vec3(0.)) * a, a);
}`;export{Ge as A,me as B,be as C,qe as D,V as E,Ve as F,Ue as G,S as H,Ce as I,Pe as J,ke as K,B as L,m as M,Q as N,Me as O,ve as a,Le as b,he as c,He as d,Se as e,ze as f,we as g,Ie as h,Ne as i,Oe as j,Be as k,_e as l,k as m,pe as n,Ae as o,ge as p,De as q,xe as r,Te as s,de as t,Z as u,ye as v,$e as w,Fe as x,Ee as y,Re as z};
