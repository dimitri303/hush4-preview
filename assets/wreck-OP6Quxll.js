import{bl as p,h as y0,a_ as L0,bm as M,bx as o0,by as t0,bz as n0,bA as h0,bB as C0,bC as P0,bD as A0,bE as i0,bF as R0,bG as q,b5 as m,b4 as J,bH as M0,bI as $0,bJ as H0}from"./index-B4jzH61z.js";import{M as R,B as D,E as X,D as s0,A as Y}from"./vertices-DdZXcAgr.js";import{C as f0,S as d0,B as c0,d as O0}from"./view-CRKulStP.js";const r0={hair:1,helmet:2,peak:4,beanie:8,hardHat:16,beard:32,moustache:64,glasses:128,longHair:256,belly:512,mask:1024,hood:2048,gloves:4096,pack:8192,brim:16384,goggles:32768,fringe:65536,waistcoat:131072,bun:262144,headphones:524288},l=r0,P=(e,o=0)=>({has:e,cloth:o}),F0={951:P(l.hardHat|l.moustache|l.belly|l.gloves,1),952:P(l.beanie|l.beard|l.gloves,0),953:P(l.peak|l.headphones|l.waistcoat,2),954:P(l.fringe|l.glasses|l.belly|l.waistcoat,3),961:P(l.fringe|l.glasses|l.beard,0),962:P(l.bun|l.goggles|l.gloves,1),963:P(l.hood|l.mask|l.goggles|l.gloves,2),911:P(l.helmet|l.moustache,0),912:P(l.peak|l.bun|l.gloves,2),913:P(l.hair,2),915:P(l.fringe|l.glasses|l.gloves,1),916:P(l.peak|l.beard|l.belly,1),917:P(l.longHair|l.glasses,2)},j=(e,o,n)=>{let i=y0(e,200+o);for(const[a,s]of n){if(i<a)return s;i-=a}return 0},B0={[p.civilian]:[[.34,l.hair],[.2,l.longHair],[.12,l.bun],[.1,l.beanie],[.08,l.peak],[.07,l.brim],[.09,l.fringe]],[p.officer]:[[.66,l.helmet],[.34,l.peak]],[p.cleaner]:[[.3,l.hardHat],[.25,l.beanie],[.2,l.peak],[.15,l.hair],[.1,l.fringe]],[p.scientist]:[[.4,l.hair],[.3,l.bun],[.3,l.hood]]};function E0({outfit:e=p.civilian,seed:o}){const n=F0[o];if(n&&e===(o>960?p.scientist:o>950?p.cleaner:p.officer))return n;const i=B0[e];if(!i)return P(0);const a=j(o,1,i),s=a&(l.longHair|l.bun);return P(a|(s?0:j(o,2,[[.18,l.beard],[.16,l.moustache]]))|j(o,3,[[.2,l.glasses]])|j(o,4,[[.2,l.belly]])|(e===p.civilian?j(o,5,[[.16,l.pack],[.05,l.headphones]]):e===p.cleaner?j(o,5,[[.5,l.waistcoat]])|l.gloves:0),Math.floor(y0(o,206)*4))}const T0={minigun:72,"look-away":72,megaphone:72,count:72,evening:6,"nobody-said":952,repairs:962,"evening-dear":77,manners:77};function U0({seed:e,holds:o},n){const i=L0(n);if(!i||T0[i.name]!==e)return 0;const a=n-i.at;return Math.min(1,a*8,(i.at+i.long-n)*8)*(o===M.megaphone?1:.8)*Math.min(1,Math.abs(Math.sin(a*11.3))*(.55+.45*Math.sin(a*4.1+e))+.12)}const x0=e=>({steel:(o,n=.5)=>({kind:R.gloss,colour:o,sway:e,extra:n}),cloth:o=>({kind:R.cloth,colour:o,sway:e,extra:.5}),black:{kind:R.plain,colour:1382171,sway:e,extra:.3},flesh:{kind:R.leaf,colour:8153690,sway:e},bone:{kind:R.leaf,colour:11904644,sway:e,extra:1},light:(o,n,i)=>({kind:R.lamp,colour:o,glow:n,sway:e,extra:i})}),Se={eye:1,core:2,hot:3,beacon:4,blue:5};function t(e,o,[n,i,a],{cut:s=.22,top:u=[1,1],shift:r=[0,0],tilt:x=[0,0,0]}={}){const k=h0(A0(x[1]),h0(C0(x[0]),P0(x[2]))),d=Math.min(n,a)*s,y=Math.min(i*.2,d*.7,.07),v=(g,b)=>{const H=-i/2+i*g,S=n/2*(1+(u[0]-1)*g)-b,L=a/2*(1+(u[1]-1)*g)-b,A=Math.min(d,S*.9,L*.9),z0=r[0]*g,m0=r[1]*g;return[[S,-L+A],[S,L-A],[S-A,L],[-S+A,L],[-S,L-A],[-S,-L+A],[-S+A,-L],[S-A,-L]].map(([q0,S0])=>i0(o,R0(k,[q0+z0,H,S0+m0])))},w=[v(0,y),v(y/i,0),v(1-y/i,0),v(1,y)];for(let g=0;g<3;g++)for(let b=0;b<8;b++){const H=(b+1)%8,S=w[g],L=w[g+1];e.quad(S[H],S[b],L[b],L[H])}const C=(g,b)=>{for(const[H,S,L,A]of[[0,1,2,7],[7,2,3,6],[6,3,4,5]])b?e.quad(g[A],g[L],g[S],g[H]):e.quad(g[H],g[S],g[L],g[A])};return C(w[3],!0),C(w[0],!1),e}function h(e,o,n,i,a=i,s=8){const u=n0(t0(n,o)),r=n0(o0(Math.abs(u[1])>.9?[1,0,0]:[0,1,0],u)),x=o0(u,r),k=(v,w)=>Array.from({length:s},(C,g)=>{const b=g/s*Math.PI*2;return i0(i0(v,r,Math.cos(b)*w),x,Math.sin(b)*w)}),d=k(o,i),y=k(n,a);for(let v=0;v<s;v++){const w=(v+1)%s;if(e.quad(d[v],d[w],y[w],y[v]),v%2===0){const C=(v+2)%s;e.quad(n,y[v],y[w],y[C]).quad(o,d[C],d[w],d[v])}}return e}function D0(e,o,n){for(let i=1;i<o.length;i++)h(e,o[i-1],o[i],n,n,6);return e}function j0({data:e,indices:o},n){const i=[],a=(u,r,x)=>{const k=[[u,r,x],[r,x,u],[x,u,r]].map(([y,v,w])=>({p:y,q:v,r:w,d:Math.hypot(y[0]-v[0],y[1]-v[1],y[2]-v[2])})).sort((y,v)=>v.d-y.d)[0];if(k.d<=n){i.push([...u],[...r],[...x]);return}const d=k.p.map((y,v)=>v<12?(y+k.q[v])/2:y);a(k.p,d,k.r),a(d,k.q,k.r)},s=u=>Array.from(e.subarray(o[u]*16,o[u]*16+16));for(let u=0;u<o.length;u+=3)a(s(u),s(u+1),s(u+2));return i}function N0(e,[o,n,i],a,s,u=1,r=.42){const x=d=>Math.abs((d%1+1)%1-.5)*2-.5,k=j0(e,r);for(const d of k){const[y,v,w]=d,C=Math.exp(-((y-o)**2+(w-i)**2)/s**2),g=Math.min(1,v*1.6)*(.35+.65*C),b=[x(y*.62+w*.45+u*.37),x(w*.7-y*.33+v*.5+u*.61),x(y*.95-w*.6+v*.4+u*.23)],H=Math.min(v*.84,C*a*Math.min(1,v/n)),S=1-C;d[0]=y+b[1]*.3*g-(y-o)*.07*S,d[1]=Math.max(.02,v-H+(b[0]*.4+b[2]*.2)*g+S*Math.abs(y-o)*.11),d[2]=w+b[2]*.26*g+C*(w-i)*.22;const L=1-.72*Math.min(1,C*(.8+b[2])+.25);for(const A of[8,9,10])d[A]=d[A]*L;d[12]===R.lamp&&(d[11]=0)}for(let d=0;d<k.length;d+=3){const[y,v,w]=k.slice(d,d+3),C=o0(t0(v,y),t0(w,y)),g=n0(Math.hypot(...C)<1e-7?[0,1,0]:C);for(let b=0;b<3;b++)k[d+b].splice(3,3,...g)}return{data:new Float32Array(k.flat()),indices:Uint32Array.from(k,(d,y)=>y)}}const c={fixed:0,coat:1,trousers:2,skin:3,hair:4,boots:5,raw:6,vest:7,light:8,mouth:9},_=20,G=40,{civilian:F,officer:W,cleaner:V,scientist:K}=p,k0=[W,V,K],N=[F,...k0],V0={hair:N,helmet:[W],peak:[F,W,V],beanie:[F,V],hardHat:[V],beard:N,moustache:N,glasses:N,longHair:[F,W],belly:N,mask:[K],hood:[K],gloves:k0,pack:[F],brim:[F],goggles:[K],fringe:N,waistcoat:[V],bun:[F,W,K],headphones:[F,V]},_0=Object.keys(r0),g0=e=>Math.round(Math.log2(r0[e])),I0=(e,o)=>V0[_0.find(n=>g0(n)===o-G-1)].includes(e);function W0(e,o){const n=q.head,{chest:i,hips:a}=q,s=(r,x,k=0,d=n)=>o(d,x,k,G+g0(r));s("hair",c.hair),e.turned([-.012,.09,0],[[.094,0],[.103,.05],[.09,.11],[.045,.148],[.004,.154]],12,.9),t(e,[-.06,.06,0],[.08,.13,.16],{cut:.4}),s("fringe",c.hair),t(e,[-.05,.085,0],[.1,.085,.182],{cut:.45,top:[.96,1]});for(const r of[-1,1])t(e,[.012,.1,r*.083],[.05,.05,.016],{cut:.3});s("longHair",c.hair),e.turned([-.014,.07,0],[[.1,0],[.108,.06],[.095,.125],[.05,.165],[.004,.172]],12,.92),t(e,[-.075,-.02,0],[.07,.26,.19],{cut:.4,top:[1.2,.9]});for(const r of[-1,1])t(e,[-.012,.02,r*.088],[.09,.2,.026],{cut:.4});s("bun",c.hair),e.turned([-.014,.08,0],[[.092,0],[.102,.055],[.09,.112],[.045,.15],[.004,.155]],12,.9),e.turned([-.118,.12,0],[[.012,-.045],[.045,-.02],[.05,.012],[.028,.042],[.004,.05]],9),s("helmet",c.fixed,989232),e.turned([-.006,.1,0],[[.112,0],[.12,.05],[.106,.115],[.055,.155],[.004,.162]],14,.92),t(e,[.1,.115,0],[.06,.018,.17],{cut:.4}),s("helmet",c.fixed,12106948),t(e,[-.004,.16,0],[.236,.016,.222],{cut:.45});const u=()=>{e.turned([-.012,.075,0],[[.092,0],[.098,.045],[.097,.07]],12,.9)};for(const r of["peak","beanie","hardHat","brim"])s(r,c.hair),u();s("peak",c.fixed,1318195),e.turned([-.006,.135,0],[[.104,0],[.106,.035],[.085,.075],[.02,.095],[.004,.096]],12,.94),t(e,[.128,.14,0],[.1,.012,.15],{cut:.45,tilt:[.12,0,0]}),s("beanie",c.vest),e.turned([-.008,.112,0],[[.106,0],[.111,.012],[.108,.045],[.098,.085],[.062,.128],[.02,.148],[.004,.15]],12,.93),s("hardHat",c.fixed,15328466),e.turned([-.004,.135,0],[[.14,0],[.142,.012],[.118,.02],[.11,.06],[.075,.1],[.02,.115],[.004,.116]],14,.95),t(e,[-.004,.235,0],[.2,.04,.035],{cut:.4,top:[.5,.9]}),t(e,[.135,.142,0],[.08,.014,.16],{cut:.45}),s("brim",c.fixed,2827552),e.turned([-.004,.145,0],[[.17,0],[.17,.01],[.108,.016],[.1,.07],[.088,.1],[.02,.092],[.004,.09]],14,.95),s("hood",c.coat),e.turned([-.024,-.01,0],[[.1,-.03],[.112,.03],[.124,.1],[.116,.17],[.075,.225],[.02,.245],[.004,.246]],12,.95),s("hood",c.skin),t(e,[.07,.085,0],[.075,.15,.13],{cut:.4,top:[.9,.92]}),s("hood",c.fixed,394501);for(const r of[-1,1])t(e,[.108,.125,r*.034],[.006,.014,.026],{cut:.3});s("headphones",c.fixed,11546660);for(const r of[-1,1])h(e,[-.004,.105,r*.085],[-.004,.105,r*.118],.04,.036,9);s("headphones",c.fixed,1447964),e.turned([-.004,.23,0],[[.02,-0],[.022,.012],[.004,.016]],8);for(const r of[-1,1])h(e,[-.004,.12,r*.108],[-.004,.24,r*.04],.012,.012,5);s("beard",c.hair),t(e,[.056,.022,0],[.088,.1,.124],{cut:.42,top:[1,1.12]}),t(e,[.1,.073,0],[.022,.018,.078],{cut:.3});for(const r of[-1,1])t(e,[.03,.08,r*.078],[.06,.1,.016],{cut:.3});s("moustache",c.hair),t(e,[.104,.074,0],[.026,.02,.088],{cut:.4});for(const r of[-1,1])t(e,[.1,.06,r*.042],[.02,.03,.016],{cut:.3});s("glasses",c.fixed,1381914);for(const r of[-1,1]){for(const x of[.106,.143])t(e,[.108,x,r*.036],[.008,.007,.056],{cut:.2});for(const x of[.01,.062])t(e,[.108,.1245,r*x],[.008,.034,.007],{cut:.2});h(e,[.106,.132,r*.064],[.01,.125,r*.09],.004,.004,4)}s("goggles",c.fixed,2306106),t(e,[.112,.127,0],[.036,.058,.142],{cut:.4}),s("goggles",c.fixed,9422040);for(const r of[-1,1])t(e,[.131,.127,r*.034],[.008,.038,.052],{cut:.4});s("goggles",c.fixed,1381914),e.turned([-.018,.113,0],[[.1255,0],[.1265,.026]],12,.95),s("mask",c.fixed,10273996),t(e,[.095,.05,0],[.06,.085,.11],{cut:.42,top:[.9,1.1]});for(const r of[-1,1])h(e,[.09,.07,r*.055],[0,.1,r*.1],.004,.004,4);s("belly",c.coat,0,i),t(e,[.055,.1,0],[.25,.27,.37],{cut:.42,top:[.82,.9]});for(const r of[q.handL,q.handR])s("gloves",c.fixed,3828358,r),e.turned([0,0,0],[[.034,-.03],[.036,.02],[.044,.07]],9),t(e,[.006,-.045,0],[.06,.085,.088],{cut:.35}),t(e,[.026,-.092,0],[.054,.06,.08],{cut:.35,tilt:[.5,0,0]});s("pack",c.vest,0,i),t(e,[-.18,.19,0],[.15,.36,.28],{cut:.35,top:[.8,.85]});for(const r of[-1,1])t(e,[.004,.24,r*.11],[.27,.32,.035],{cut:.3,top:[.86,.9]});s("waistcoat",c.fixed,12177950,i),t(e,[.004,.185,0],[.285,.39,.41],{cut:.34,top:[.9,.84]}),s("waistcoat",c.light,14673626,i),t(e,[.004,.12,0],[.294,.04,.418],{cut:.34});for(const r of[-1,1])t(e,[.004,.26,r*.1],[.282,.2,.034],{cut:.3,top:[.9,.9]});s("waistcoat",c.fixed,12177950,a),t(e,[0,.06,0],[.27,.12,.37],{cut:.34})}const v0=[p.captain,p.scientist,p.leader,p.lady],Z=[-1,1],a0=13214282,K0={[p.captain]:1318200,[p.scientist]:4153208,[p.leader]:5903382},G0=[[.128,.18,.12],[.138,.192,.03],[.15,.208,-.08],[.168,.226,-.22],[.186,.246,-.38]];function J0(e){const n=G0.map(([i,a,s],u)=>Array.from({length:27},(r,x)=>{const k=x/26*Math.PI*2,d=1+.012*u*Math.cos(k*7+.6);return[Math.cos(k)*i*d,s,Math.sin(k)*a*d]}));e.skin(n,void 0,!0),e.skin(n.map(i=>i.map(([a,s,u])=>[a*.95,s,u*.95])).reverse(),void 0,!0)}function Z0(e,o){const{chest:n,hips:i}=q;for(const a of v0)if(o(n,c.coat,0,a),e.turned([-.002,0,0],[[.134,-.05],[.129,.03],[.136,.12],[.146,.22],[.144,.3],[.13,.355],[.102,.398],[.056,.425]],20,1.46),o(i,c.coat,0,a),J0(e),o(i,c.fixed,a===p.captain?3811094:a===p.scientist?9080716:1183501,a),e.turned([0,.085,0],[[.128,0],[.139,.004],[.139,.044],[.128,.048]],20,1.4),a!==p.scientist&&(o(i,c.fixed,a0,a),t(e,[.139,.109,0],[.014,.05,.056],{cut:.3})),o(i,c.coat,0,a),t(e,[.163,-.145,.034],[.012,.4,.03],{tilt:[.118,0,0]}),a!==p.lady){o(n,c.fixed,12170408,a),t(e,[.128,.315,0],[.02,.15,.05],{top:[1,2],tilt:[-.2,0,0]}),o(n,c.fixed,K0[a],a),t(e,[.139,.3,0],[.014,.17,.034],{cut:.3,top:[1,.6],tilt:[-.18,0,0]}),o(n,c.coat,0,a);for(const s of Z)t(e,[.14,.285,s*.056],[.022,.2,.062],{cut:.3,top:[1,.8],tilt:[-.14,s*-.3,s*-.24]}),t(e,[.07,.398,s*.076],[.13,.032,.036],{cut:.4,tilt:[-.26,s*.5,s*-.3]});t(e,[-.055,.405,0],[.05,.05,.15],{cut:.4})}X0(e,o);for(const a of v0)for(const s of Z)Y0(e,o,a,s)}function X0(e,o){const n=p.captain;o(q.chest,c.fixed,a0,n);for(const i of Z)for(const a of[.02,.1,.18])h(e,[.126,a,i*.066],[.146+(a>.1?.004:0),a,i*.07],.013,.011,8);t(e,[.128,.262,-.125],[.016,.056,.046],{cut:.4,tilt:[-.1,.75,0]});for(const i of Z)o(q.chest,c.fixed,1054764,n),t(e,[0,.392,i*.15],[.066,.014,.11],{cut:.3,tilt:[0,0,i*-.36]}),o(q.chest,c.fixed,a0,n),t(e,[0,.4,i*.165],[.03,.012,.03],{cut:.4,tilt:[0,0,i*-.36]})}function Y0(e,o,n,i){const a=i>0?q.upperR:q.upperL,s=i>0?q.thighR:q.thighL;o(a,c.coat,0,n),e.turned([0,0,0],[[.05,-.292],[.057,-.24],[.063,-.12],[.068,-.03],[.066,.02],[.052,.055],[.024,.078],[.002,.081]],14),o(a+1,c.coat,0,n),e.turned([0,0,0],[[.044,-.222],[.05,-.214],[.05,-.165],[.046,-.158],[.052,-.06],[.055,0],[.046,.04],[.02,.055]],14),o(s,c.coat,0,n),e.turned([-.004,0,0],[[.098,-.36],[.099,-.28],[.094,-.12],[.075,.02]],14)}const Le={skirt:1,cape:2,body:3,sleeve:4,collar:5},Q0=`uniform highp sampler2D uCloth;
vec3 thread(int first, ivec2 size, int c, int r) { return texelFetch(uCloth, ivec2(first + clamp(c, 0, size.x - 1) * size.y + clamp(r, 0, size.y - 1), 0), 0).xyz; }
vec4 bent(float k) { return .5 * vec4(-k + 2. * k * k - k * k * k, 2. - 5. * k * k + 3. * k * k * k, k + 4. * k * k - 3. * k * k * k, k * k * k - k * k); }
vec4 slope(float k) { return .5 * vec4(-1. + 4. * k - 3. * k * k, -10. * k + 9. * k * k, 1. + 8. * k - 9. * k * k, 3. * k * k - 2. * k); }
/** A smooth sheet through the threads, and which way it faces. */
vec3 sheet(vec3 p, bool cape, out vec3 n) {
  ivec2 size = cape ? ivec2(${f0.wide}, ${f0.long}) : ivec2(${d0.wide}, ${d0.long}); int first = int(p.z + .5); vec2 low = min(floor(p.xy), vec2(size - 2)), k = p.xy - low; vec4 a = bent(k.x), b = bent(k.y), c = slope(k.x), d = slope(k.y); vec3 at = vec3(0.), across = vec3(0.), down = vec3(0.);
  for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) { vec3 q = thread(first, size, int(low.x) + i - 1, int(low.y) + j - 1); at += q * a[i] * b[j]; across += q * c[i] * b[j]; down += q * a[i] * d[j]; }
  n = cross(across, down); n /= max(length(n), 1e-5); return at;
}`,ee=`uniform float uWorn;
float hole(vec2 at, float size, float many, float id, float grows) { vec2 c = floor(at / size), f = at / size - c - .5; float h = hash(c + id * 13.1), when = h / many; if (when > uWorn) return 1.; vec2 off = (vec2(hash(c + 5.3), hash(c + 9.7)) - .5) * .45; return length((f - off) * vec2(1., .6 + .8 * hash(c + 2.2))) * size - size * (.07 + .26 * grows * smoothstep(0., .5, uWorn - when) * (.4 + h * 8. * (1. - h))) * (.75 + .6 * noise(at * 23. + id)); }
bool leather(vec2 at, float r, float e, float seam, float id, float panel, inout vec3 n, vec3 way, out vec3 paint, out float polish, out float burnt, out float sewn) {
  sewn = 0.;
  float gone = 1., free = panel < 2.5 ? 1. : 0.;
  // The hem: always a little frayed, and later in rags. Then holes, slashes, and seams that have come apart.
  if (free > .5) {
    float rags = noise(vec2(at.x * 5.3 + id * 7., at.y * .7)), threads = noise(vec2(at.x * 61., at.y * 5.)), away = .012 + .035 * rags + .02 * threads + smoothstep(.12, 1., uWorn) * ((panel < 1.5 ? .34 : .26) * rags * rags + .10 * hash(vec2(id, panel)) + .05 * threads);
    gone = min(gone, (1. - away - r) * 1.3); float open = smoothstep(seam, seam + .25, uWorn) * smoothstep(.3, .75, r); gone = min(gone, min(e, 1. - e) * .5 - open * (.05 * noise(vec2(at.y * 9., id)) + .03 * noise(vec2(at.y * 41., id))));
  }
  float shot = hole(at, .36, .34, id + panel * 3., .45), slash = hole(mat2(.8, .6, -.6, .8) * at * vec2(1., .26), .40, .42, id + panel * 5. + 2., 1.); gone = min(gone, min(shot, slash)); if (gone < 0.) return false;
  burnt = smoothstep(.045, .0, shot) * .8;
  float broad = noise(at * 2.3 + id * 5.) * .6 + noise(at * 5.9 + panel * 7.) * .4, crackle = abs(noise(at * 31. + id) - .5) * 2., fine = noise(at * 83.), crease = noise(vec2(at.x * 13. + noise(at * 3.) * 3., at.y * 3.1 + id));
  // Hide that was nearly black once: worn brown where it rubs, cracked like old paint, and grey with road.
  paint = mix(vec3(.022, .017, .014), vec3(.066, .044, .029), smoothstep(.34, .72, broad)); paint *= .72 + .5 * smoothstep(.0, .35, crackle) * fine + .3 * crease; float edge = smoothstep(.05, .0, min(gone, .06));
  paint = mix(paint, vec3(.15, .105, .066), edge * (.25 + .5 * fine) * (1. - burnt));
  float dust = smoothstep(.45, 1., r + .3 * (broad - .5)) * free * .55 + smoothstep(.25, .95, n.y) * .38 + .16 * smoothstep(.5, .8, noise(at * 1.3 + 17.)); paint = mix(paint, vec3(.135, .105, .074) * (.7 + .6 * fine), clamp(dust * (.25 + 1.1 * noise(at * 9. + 3.)), 0., .75));
  // Two rows of thick thread along the hem and the edges.
  if (free > .5) { float near = min(abs(r - .945) * 1.4, min(abs(e - .05), abs(e - .95)) * .8), dash = step(.35, fract((abs(r - .945) * 1.4 < min(abs(e - .05), abs(e - .95)) * .8 ? at.x : at.y) * 17.)); sewn = smoothstep(.007, .003, near) * dash * .7; paint = mix(paint, vec3(.25, .19, .12), sewn); }
  sewn *= 1. - burnt; paint = mix(paint, vec3(.004), burnt); polish = (.16 + .30 * smoothstep(.55, .3, broad)) * (1. - dust);
  vec3 across = normalize(cross(n, vec3(.01, 1., .02))); n = normalize(n + across * (crease - .5) * (.5 + .5 * r * free) + .28 * (crackle - .4) * vec3(fine - .5, .3 * (fine - .5), .5 - fine));
  // The lining, where it swings open.
  if (dot(n, way) < 0.) { n = -n; paint = mix(paint * .5, vec3(.040, .012, .010) * (.6 + .6 * fine), .7 * (1. - burnt)); polish *= .3; sewn *= .3; }
  return true;
}`,oe=`out vec3 vRest;
flat out vec3 vAcross;
flat out vec3 vUp;
flat out vec3 vOut;`,te=`vRest = n; { int j = b * 3; vAcross = vec3(uBone[j].x, uBone[j + 1].x, uBone[j + 2].x);
  vUp = vec3(uBone[j].y, uBone[j + 1].y, uBone[j + 2].y); vOut = vec3(uBone[j].z, uBone[j + 1].z, uBone[j + 2].z); }`,ne=`in vec3 vRest;
flat in vec3 vAcross;
flat in vec3 vUp;
flat in vec3 vOut;
uniform sampler2D uSkin;
uniform sampler2D uRelief;
uniform float uDressed;
/** One tile of a sheet, repeated. A tile has a sixteenth of itself round it, so that its neighbours stay out of the smaller sizes. */
vec3 tile(sampler2D sheet, float i, vec2 at, vec2 dx, vec2 dy) {
  float far = max(1., max(length(dx), length(dy)) * 36.); vec2 corner = vec2(mod(i, 4.), floor(i / 4. + .01)) * 1.125 + .0625;
  return textureGrad(sheet, (corner + fract(at)) / 4.5, dx / far / 4.5, dy / far / 4.5).rgb;
}
struct Skin { vec3 colour; vec3 n; float rough; };
struct Spot { vec3 at; vec3 dx; vec3 dy; vec3 n; };
/** Most points face one way enough to need one side only, and a side that would hardly show is not looked up at all. */
Skin laid(float i, Spot s, float size, float deep) {
  vec3 w = max(vec3(0.), pow(abs(s.n), vec3(5.)) - .02); w /= w.x + w.y + w.z; vec3 p = s.at * size, dx = s.dx * size, dy = s.dy * size, k = vec3(0.), n = vec3(0.), a; float rough = 0.;
  if (w.x > 0.) { a = tile(uRelief, i, p.zy, dx.zy, dy.zy); k += w.x * tile(uSkin, i, p.zy, dx.zy, dy.zy); n.zy += w.x * (a.rg * 2. - 1.) * vec2(1., -1.); rough += w.x * a.b; }
  if (w.y > 0.) { a = tile(uRelief, i, p.xz, dx.xz, dy.xz); k += w.y * tile(uSkin, i, p.xz, dx.xz, dy.xz); n.xz += w.y * (a.rg * 2. - 1.) * vec2(1., -1.); rough += w.y * a.b; }
  if (w.z > 0.) { a = tile(uRelief, i, p.xy, dx.xy, dy.xy); k += w.z * tile(uSkin, i, p.xy, dx.xy, dy.xy); n.xy += w.z * (a.rg * 2. - 1.) * vec2(1., -1.); rough += w.z * a.b; }
  return Skin(pow(k, vec3(2.2)), normalize(s.n + deep * n), rough);
}
/** The cop: his own colours, and what the metal has been through. He is better kept than the other one. */
void plated(float skin, Spot s, inout vec3 paint, inout vec3 n, out float polish) {
  int k = int(skin) - 15; vec3 mean = k == 0 ? vec3(.107, .122, .139) : k == 1 ? vec3(.517, .494, .470) : k == 2 ? vec3(.563, .526, .476) : vec3(.949, .743, .324);
  Skin metal = laid(skin - 6., s, k == 3 ? 3. : k == 2 ? 1.7 : 1.35, 2.2); float worst = noise(s.at.xy * 2.1 + s.at.z) * .6 + noise(s.at.yz * 7. + s.at.x) * .4;
  paint *= max(vec3(0.), mix(vec3(1.), metal.colour / mean, k == 0 ? 1.2 : k == 3 ? 1.7 : 1.1)) * (.45 + .6 * worst) * (k == 0 ? 1.05 : k == 2 ? .42 : .62);
  paint = mix(paint, vec3(.055, .036, .022), smoothstep(.62, .86, worst) * .55); n = metal.n;
  polish = mix(.8, .05, smoothstep(.12, .75, metal.rough)) * (1. - .7 * smoothstep(.6, .85, worst));
}
/** What the brute has pulled off the truck and closed round himself. */
void scrap(float skin, Spot s, float broad, out vec3 paint, inout vec3 n, out float polish) {
  int k = int(skin); Skin metal = laid(skin - 1., s, k == 5 ? .9 : k == 4 ? 2.1 : .62, 1.25); n = metal.n;
  paint = metal.colour * (k == 1 ? vec3(.17, .21, .25) : k == 2 ? vec3(.24) : k == 3 ? vec3(.40, .33, .30) : k == 4 ? vec3(.12, .10, .09) * (.5 + .9 * broad) : vec3(.42));
  polish = mix(1., .09, smoothstep(.15, .85, metal.rough)) * (k == 4 ? 1.3 : 1.);
}
/** Skin over muscle. held.x is how much light reaches it, and held.y how far the skin has gone. */
void fleshed(float skin, Spot s, vec3 q, vec2 held, float broad, float fine, out vec3 paint, inout vec3 n, out float polish) {
  float torn = smoothstep(.40, .60, held.y + (noise(q.zy * 9. + q.x * 5.) - .5) * .5 + (fine - .5) * .3), vein = smoothstep(.07, .0, abs(noise(q.zy * 5. + q.x * 3.) - .5));
  Skin hide = Skin(vec3(.02), s.n, .5), meat = hide; if (torn < 1.) hide = laid(5., s, 1.15, 1.5);
  vec3 pale = mix(vec3(.30, .235, .17), vec3(.17, .055, .055), smoothstep(.35, .72, broad * .6 + fine * .4) * .8);
  pale = mix(mix(pale, vec3(.10, .11, .05), smoothstep(.55, .8, noise(q.xy * 7. + 40.)) * .55), vec3(.05, .028, .06), vein * .65);
  pale *= mix(1., clamp(dot(hide.colour / vec3(.048, .019, .010), vec3(.33)), .2, 1.8), .55) * (.65 + .5 * fine);
  // The fibres run up and down their picture, so a muscle that lies on its side is stood up first.
  int way = int(skin) - 10; Spot up = s; if (way == 2) up = Spot(s.at.xzy, s.dx.xzy, s.dy.xzy, s.n.xzy); else if (way == 0) up = Spot(s.at.yxz, s.dx.yxz, s.dy.yxz, s.n.yxz);
  vec3 thin = vec3(1., .29, 1.); meat.n = up.n; if (torn > 0.) meat = laid(6., Spot(up.at * thin, up.dx * thin, up.dy * thin, up.n), .55, 2.2);
  float strand = noise(vec2(up.at.x * 27. + up.at.z * 27., up.at.y * 3.)) * .6 + noise(vec2(up.at.x * 71. - up.at.z * 71., up.at.y * 5.)) * .4;
  vec3 red = meat.colour * mix(.2, 1.35, smoothstep(.2, .85, strand)) * (.45 + .75 * broad); red = mix(red, vec3(.42, .30, .20) * (.4 + meat.rough), smoothstep(.80, .95, strand) * .6);
  vec3 lean = way == 2 ? meat.n.xzy : way == 0 ? meat.n.yxz : meat.n; float rim = smoothstep(.0, .5, torn) * smoothstep(1., .5, torn);
  paint = mix(mix(pale * .62, red * vec3(.40, .52, .52), torn), vec3(.05, .003, .005), rim * .75) * held.x * held.x; n = normalize(mix(hide.n, lean, torn));
  polish = mix(.16, .75 * (.35 + smoothstep(.3, .8, noise(q.xz * 40. + q.y * 6.))), torn) * mix(1.4, .3, torn > .5 ? meat.rough : hide.rough) * held.x;
}
/** Everything but cloth and lamps. \`paint\` comes in as the plain colour of the part, and \`n\` goes out as the way it now faces. */
void skinned(float skin, float own, vec3 q, vec3 dx, vec3 dy, vec2 held, float broad, float fine, inout vec3 paint, out vec3 n, out float polish) {
  Spot s = Spot(q + fract(own * vec3(911., 577., 313.)) * 5., dx, dy, normalize(vRest)); n = s.n;
  if (skin > 14.5) plated(skin, s, paint, n, polish); else if (skin < 9.5) scrap(skin, s, broad, paint, n, polish);
  else if (skin < 12.5) fleshed(skin, s, q, held, broad, fine, paint, n, polish);
  else if (skin < 13.5) {
    Skin bone = laid(7., s, 1.6, 1.4); n = bone.n; polish = .28;
    paint = mix(bone.colour * vec3(.40, .31, .19) * mix(.25, 1., smoothstep(.25, .6, fine)), vec3(.06, .012, .006), smoothstep(.55, .8, broad) * .7);
  } else { Skin rubber = laid(8., s, 1.5, 1.2); n = rubber.n; paint = rubber.colour * .5; polish = .3; }
  n = normalize(vAcross * n.x + vUp * n.y + vOut * n.z);
}
/** Real hide laid over the drawn coat: its cracks and rubbed places, its grain, and the shine that is left. The thread lies on top of it. */
void hidden(vec2 at, vec2 dx, vec2 dy, float part, float sewn, inout vec3 paint, inout vec3 n, inout float polish) {
  at = at * .7 + part * 3.7; vec3 hide = min(pow(tile(uSkin, 13., at, dx * .7, dy * .7), vec3(2.2)) / vec3(.123, .041, .021), vec3(2.6)), grain = tile(uRelief, 13., at, dx * .7, dy * .7);
  vec3 across = normalize(cross(n, vec3(.01, 1., .02))), down = cross(n, across); vec2 g = grain.rg * 2. - 1.; n = normalize(n + 1.5 * (across * g.x - down * g.y));
  paint *= mix(vec3(1.), hide * vec3(.98, 1., 1.02), .62) * .92;
  paint = mix(paint, vec3(.25, .19, .12), sewn); polish *= 1.5 * (1.35 - grain.b) * (1. - .4 * smoothstep(1.2, 3., dot(hide, vec3(.33))));
}`,e0=10,ie=`uniform vec4 uBone[${c0*3}];
uniform float uGore;
uniform float uWhole;
vec3 onBone(vec3 p, int b) { b *= 3; vec4 q = vec4(p, 1.); return vec3(dot(uBone[b], q), dot(uBone[b + 1], q), dot(uBone[b + 2], q)); }
uniform float uBuilt;
uniform vec3 uScrap;
/** While he is put together, every part comes flying from the wreckage in its own time: see scene/heist/build.ts. */
vec3 joined(vec3 p, int b, float when) {
  if (uBuilt > 1.5) return onBone(p, b); float k = clamp((uBuilt - when) / .14, 0., 1.); if (k <= 0.) return vec3(0., -9., 0.); float far = 1. - k * k * (3. - 2. * k), c = cos(far * 4.), s = sin(far * 4.); p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  return max(vec3(-99., .05, -99.), onBone(p, b) + far * (uScrap * (.35 + .9 * fract(when * 61.7)) + vec3(sin(when * 97.), .5 + .5 * sin(when * 41.), cos(when * 57.)) * vec3(4.5, 2.2, 4.5)) + vec3(0., 3. * far * k, 0.));
}`,Q=`uniform vec4 uLamp[${e0}];
uniform vec4 uTone[${e0}];
/** Light from the fires, the searchlight and the rest: what falls on a surface, and what shines back off it. */
void lampsOn(vec3 p, vec3 n, vec3 way, float sharp, out vec3 fall, out vec3 shine) {
  fall = shine = vec3(0.); vec3 r = reflect(-way, n);
  for (int i = 0; i < ${e0}; i++) {
    vec3 to = uLamp[i].xyz - p; float reach = uLamp[i].w, d2 = dot(to, to); if (reach <= 0. || d2 > reach * reach) continue;
    float fade = 1. - d2 / (reach * reach); vec3 dir = to * inversesqrt(d2 + .01), c = uTone[i].rgb * fade * fade / (1. + d2 * uTone[i].a);
    fall += c * (.06 + .94 * max(0., dot(n, dir) * .85 + .15)); shine += c * pow(max(0., dot(r, dir)), sharp);
  }
}`,w0=`${ie}
${Q0}
uniform float uWorn;
bool isCloth(vec4 look) { return uWorn >= 0. && look.x > 6.5 && look.x < 7.5; }
vec3 hung(vec3 p, vec4 look, float soft, inout vec3 n) {
  if (look.z > 19.5) return sheet(p, look.z > 20.5, n); int b = int(look.z + .5) * 3, c = int(look.y + .5); vec4 q = vec4(n, 0.); vec3 at = onBone(p, b / 3), first = vec3(dot(uBone[b], q), dot(uBone[b + 1], q), dot(uBone[b + 2], q)); n = first; if (soft <= 0.) return at;
  vec3 two = onBone(p + vec3(0., c == 0 ? .24 : .76, 0.), c); c *= 3; n = normalize(mix(first, vec3(dot(uBone[c], q), dot(uBone[c + 1], q), dot(uBone[c + 2], q)), soft)); return mix(at, two, soft);
}`,Ce=s0(`${w0}
out vec3 vLocal;
${oe}`,`
  if (isCloth(aLook)) { p = hung(p, aLook, aColour.a, n); vLocal = vec3(aUV, aLook.y); vOwn = vec4(2., 0., 0., 0.); } else {
  int b = int(aLook.z + .5); vLocal = p + float(b) * 3.7; vec4 q = vec4(n, 0.);
  ${te}
  // The last joint carries what is there only for a while: a door in his hand, or what is left at the shoulder.
  if (b == ${c0-1} && uWhole < .5) p = vec3(0., -9., 0.); else p = joined(p, b, aLook.y);
  n = vec3(dot(uBone[b * 3], q), dot(uBone[b * 3 + 1], q), dot(uBone[b * 3 + 2], q)); vOwn = vec4(2., 0., 0., 0.); }`),Pe=`${D}${X}${Q}${ee}
${ne}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
in vec3 vLocal;
flat in vec4 vLook;
flat in vec4 vOwn;
uniform float uGore;
uniform float uCore;
uniform float uEyes;
out vec4 finalColor;
void main() {
  float kind = floor(vLook.x + .5), wear = vLook.w; vec3 n = normalize(vNormal), p = vPlace, way = normalize(uEye - p), paint = vColour.rgb, glow = vec3(0.), q = vLocal;
  vec3 qx = dFdx(q), qy = dFdy(q); vec2 hx = dFdx(vUV), hy = dFdy(vUV);
  if (uMirror < 0.) way = normalize(vec3(uEye.x, -uEye.y, uEye.z) - p);
  float broad = noise(q.xy * 3.1 + q.z * 2.3), fine = noise(q.zy * 13. + q.x * 9.) * .6 + noise(q.xz * 29. + q.y * 17.) * .4, polish = .55;
  bool cloth = kind == 7. && uWorn >= 0.; float burnt = 0., sewn = 0., skin = floor(vColour.a + .5); bool dressed = uDressed > .5 && !cloth && kind != 6. && skin > .5;
  if (cloth) { if (!leather(vUV, vColour.r, vColour.g, vColour.b, vLook.y, wear, n, way, paint, polish, burnt, sewn)) discard; if (uDressed > .5) hidden(vUV, hx, hy, vLook.y, sewn, paint, n, polish); q = vec3(vUV * 1.4, vLook.y + wear * 3.); }
  else if (dressed) {
    skinned(skin, vLook.y, q, qx, qy, vUV, broad, fine, paint, n, polish); if (kind == 8. && wear < .5) glow = paint * vec3(.10, .012, .008);
  } else if (kind == 6.) {
    float on = wear < 1.5 ? uEyes : wear < 2.5 ? uCore * (.82 + .18 * noise(vec2(uTime * 9., q.y * 2.))) : wear < 3.5 ? .55 + .45 * noise(vec2(uTime * 6., q.x * 5.)) : wear < 4.5 ? step(.5, fract(uTime * 2.1)) : 1.;
    glow = paint * vColour.a * on; paint *= .3; polish = .1;
  } else if (kind == 10.) {
    // Paint that has been through it: scratched to bare metal, rusted where water sits, and dirty low down.
    float chipped = smoothstep(.70, .80, fine * .72 + broad * .3) * wear, streak = smoothstep(.55, .95, noise(vec2(q.x * 17. + q.z * 17., q.y * 1.2)) * .75 + fine * .3);
    paint = mix(paint * (.55 + .45 * broad), vec3(.26, .27, .28), chipped * .7); paint = mix(paint, vec3(.055, .030, .018) * (.6 + fine), streak * wear * .6 * (1. - chipped)); polish = mix(.7, .3, streak) + chipped * .3;
  } else if (kind == 8.) {
    // Flesh. vUV.x is how much light reaches it, and vUV.y how far the skin has gone. Bone, where wear is 1, only gets dirty.
    float torn = wear > .5 ? 0. : smoothstep(.42, .58, vUV.y + (noise(q.zy * 9. + q.x * 5.) - .5) * .55 + (fine - .5) * .3), strand = noise(vec2(q.x * 34. + q.z * 34., q.y * 5.)), vein = smoothstep(.06, .0, abs(noise(q.zy * 5. + q.x * 3.) - .5)) * (1. - torn);
    vec3 skin = mix(paint * vec3(.44, .46, .37), vec3(.085, .022, .030), smoothstep(.30, .72, broad * .6 + fine * .4) * .92); skin = mix(skin, vec3(.045, .050, .022), smoothstep(.55, .8, noise(q.xy * 7. + 40.)) * .6); skin = mix(skin, vec3(.022, .014, .035), vein * .6);
    vec3 meat = mix(vec3(.018, .0015, .002), vec3(.095, .007, .007), strand * (.4 + .6 * broad)); meat = mix(meat, vec3(.24, .15, .09), smoothstep(.80, .92, strand) * .45);
    vec3 old = mix(paint * .6, vec3(.07, .018, .008), smoothstep(.3, .75, fine * .5 + broad * .5) * .85);
    float rim = wear > .5 ? 0. : smoothstep(.0, .5, torn) * smoothstep(1., .5, torn); paint = wear > .5 ? old : mix(mix(skin, meat, torn), vec3(.05, .002, .004), rim * .8); float open = wear > .5 ? 1. : vUV.x; paint *= open * open; polish = (.10 + .42 * torn * (.4 + strand) + .1 * fine) * open;
    // It is wet, and light goes a little way in.
    glow = paint * vec3(.10, .012, .008) * (1. - .5 * torn);
  } else { paint *= .7 + .5 * fine; polish = .25; }
  // Not his own.
  float red = uGore * (cloth || dressed && skin > 14.5 ? smoothstep(.50, .74, noise(q.xy * 2.3 + q.z * 9. + 31.) * .55 + noise(q.xy * 15. + 5.) * .30 + noise(q.xy * 47.) * .15) : smoothstep(.60, .66, noise(q.xy * 6.3 + 31.) * .55 + noise(q.zy * 17.) * .45)) * step(.1, uGore); if (kind != 6.) { paint = mix(paint, cloth ? vec3(.046, .003, .003) : vec3(.10, .002, .003), red * .9); polish = mix(polish, cloth ? .5 : 1.1, red); }
  // Nothing here is smooth: hammered metal, wrinkled skin and wet muscle all break up the light.
  if (kind != 6. && !cloth && !dressed) { float deep = kind == 8. ? .42 : .15; n = normalize(n + deep * (vec3(noise(q.zy * 11. + q.x * 7.), noise(q.xz * 11. + q.y * 7. + 9.), noise(q.xy * 11. + q.z * 7. + 23.)) - .5)); }
  vec3 fall, shine; lampsOn(p, n, way, kind == 8. ? 60. : 26., fall, shine);
  float sky = .42 + .58 * n.y, low = mix(.62, 1., smoothstep(.0, 2.2, p.y));
  vec3 light = fall + gathered(p, n) * .75 + uSkyColour * (.55 + sky) + uSunColour * sunlight(p, n) + uFlash * vec3(1.5, 1.7, 2.2) * sky;
  // A little more light than the street has, or they are lost among the wreckage when seen from high up.
  light += vec3(.30, .33, .40) * uNight * (.6 + .4 * n.y);
  vec3 colour = paint * light * low + shine * polish * mix(vec3(1.), paint * 2.5, .35) * .85;
  vec3 r = reflect(-way, n); float edge = facing(max(0., dot(way, n)), 3.5);
  colour += (uSkyColour * .6 + highLight(p.xz + r.xz * 7., 2.4) * .34 + lowLight(p.xz + r.xz * 3., 2.) * .22) * polish * (dressed && skin > 14.5 ? .4 : 1.) * (kind == 8. ? .05 + .5 * edge : .10 + .75 * edge);
  // The searchlight behind them draws a cold line round them, so that they stand out from the wreckage.
  if (uMirror > 0.) colour += vec3(.40, .62, 1.) * facing(max(0., dot(way, n)), 3.4) * (.3 + .7 * max(0., n.y)) * .30 * uNight;
  finalColor = vec4(min(throughAir(colour + glow, p, gl_FragCoord.xy), vec3(24.)), 1.);
}`,Ae=`#version 300 es
precision highp float;
in vec3 aPosition;
in vec3 aNormal;
in vec4 aColour;
in vec4 aLook;
${w0}
uniform vec4 uField;
uniform vec3 uFrom;
void main() {
  int b = int(aLook.z + .5); vec3 n = aNormal, p = isCloth(aLook) ? hung(aPosition, aLook, aColour.a, n) : b == ${c0-1} && uWhole < .5 ? vec3(0., -1., 0.) : joined(aPosition, b, aLook.y); p.y = clamp(p.y, 0., uFrom.y * .8);
  vec2 on = uFrom.xz + (p.xz - uFrom.xz) * uFrom.y / (uFrom.y - p.y); gl_Position = vec4((on - uField.xy) / uField.z, 0., 1.);
}`,Re=`#version 300 es
precision highp float;
uniform vec3 uFrom;
uniform vec4 uField;
out vec4 finalColor;
void main() { finalColor = uField.w < .5 ? vec4(1., 0., 0., 1.) : vec4(0., 1., 0., 1.); }`,Me=`${D}
in vec2 aPosition;
uniform vec4 uField;
out vec2 vUV;
out vec3 vPlace;
void main() { vUV = aPosition * .5 + .5; vPlace = vec3(uField.x + aPosition.x * uField.z, .012, uField.y + aPosition.y * uField.z); gl_Position = uCamera * vec4(vPlace, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00005 * gl_Position.w; }`,$e=`#version 300 es
precision highp float;
in vec2 vUV;
in vec3 vPlace;
uniform sampler2D uMask;
uniform vec4 uField;
uniform vec4 uDark;
out vec4 finalColor;
void main() {
  vec2 m = textureLod(uMask, vUV, 1.).rg * .5 + textureLod(uMask, vUV, 2.6).rg * .5; vec2 d = abs(vUV - .5) * 2.; float edge = smoothstep(1., .8, max(d.x, d.y));
  finalColor = vec4(0., 0., 0., (1. - (1. - min(1., m.r) * uDark.x) * (1. - min(1., m.g) * uDark.y)) * edge);
}`,He=`${D}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
out vec2 vAt;
out vec3 vPlace;
flat out vec4 vStain;
flat out float vWashed;
flat out float vDry;
void main() {
  // iPlace: x, z, turn, size. iHabit: how drawn out, what it is with how dry it is as the fraction, seed with how much has been washed off as the fraction, how far it has spread.
  vec2 q = aPosition * iPlace.w * vec2(iHabit.x, 1.); float c = cos(iPlace.z), s = sin(iPlace.z);
  vPlace = vec3(iPlace.x + q.x * c + q.y * s, .02, iPlace.y + q.y * c - q.x * s); vAt = aPosition; vStain = iHabit; vStain.yz = floor(iHabit.yz); vWashed = fract(iHabit.z); vDry = fract(iHabit.y) / .9;
  gl_Position = uCamera * vec4(vPlace, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00008 * gl_Position.w;
}`,Oe=`${D}${X}${Q}
in vec2 vAt;
in vec3 vPlace;
flat in vec4 vStain;
flat in float vWashed;
flat in float vDry;
uniform sampler2D uReflect;
out vec4 finalColor;
void main() {
  float kind = vStain.y, seed = vStain.z, r = length(vAt), a = atan(vAt.y, vAt.x), grown = vStain.w; vec3 p = vPlace, way = normalize(uEye - p), n = vec3(0., 1., 0.), paint; float solid, wet = 1.;
  // The corners of its square are always empty.
  if (r > 1.) discard;
  if (kind > ${J.crater}. - .5 && kind < ${J.crater}. + .5) {
    // Cracks run out from a dent, and the edges of the slabs stand up a little.
    vec2 q = vAt * 3.2 + seed; float ring = noise(q * 1.3) * .5 + noise(q * 3.1) * .3, spoke = abs(fract(a * 1.75 + ring * 1.1 + seed) - .5), crack = smoothstep(.10 * (1. - r) + .012, .0, spoke * r) * smoothstep(1., .5, r + ring * .4);
    float slab = abs(fract(r * 2.6 + ring * 1.6) - .5), round1 = smoothstep(.09, .01, slab) * smoothstep(.95, .4, r), dent = smoothstep(.62, .1, r + ring * .35);
    solid = clamp(max(max(crack, round1 * .8), dent * .7), 0., 1.); paint = mix(vec3(.004), vec3(.045, .043, .042), dent * noise(vAt * 23. + seed)); wet = .12; n = normalize(vec3(vAt.x * dent * 1.4, 1., vAt.y * dent * 1.4));
    solid = max(solid, .5 * smoothstep(.2, .0, abs(slab - .16)) * smoothstep(.8, .3, r) * noise(q * 5.)); 
  } else {
    float lobes = noise(vec2(a * 1.3 + seed * 3., seed)) * .22 + noise(vAt * 2.4 + seed * 5.) * .34 + noise(vAt * 7. + seed) * .12, thin = kind > ${J.spatter}. - .5 && kind < ${J.spatter}. + .5 ? 1. : 0.;
    float body = grown * (.98 - lobes) - r; solid = smoothstep(.0, .035, body);
    // Small drops round the edge.
    vec2 c = floor(vAt * 7. + seed), f = fract(vAt * 7. + seed) - .5; float drop = smoothstep(.30 * hash(c + seed), .0, length(f - .4 * (vec2(hash(c), hash(c + 3.)) - .5))) * step(.62 - .3 * thin, hash(c + 9.)) * smoothstep(1., .55, r);
    solid = max(solid, drop); float rim = smoothstep(.16, .0, body) * solid; n = normalize(vec3(-vAt.x * rim * .5 + (noise(p.xz * 5.) - .5) * .08, 1., -vAt.y * rim * .5));
    paint = kind > 1.5 && kind < 2.5 ? vec3(.006, .007, .009) : mix(vec3(.046, .0005, .0009), vec3(.078, .0009, .0015), rim); solid *= .96;
    // Old blood is brown and dull, and the rain has thinned it.
    if (kind < 1.5 || kind > 3.5) paint = mix(paint, vec3(.014, .0022, .0018), vDry * .92); solid *= 1. - .38 * vDry * (.5 + noise(p.xz * 1.7)); wet *= 1. - .5 * vDry;
  }
  solid *= 1. - vWashed; if (solid < .01) discard;
  vec3 fall, shine; lampsOn(p, n, way, 90., fall, shine); vec3 light = fall + lowLight(p.xz, 0.) + highLight(p.xz, 4.) * .28 + uSkyColour + uSunColour * sunlight(p, n);
  vec2 at = gl_FragCoord.xy / uSize; vec3 seen = textureLod(uReflect, at + n.xz * .02, 1.).rgb; float edge = .10 + .8 * facing(max(0., dot(way, n)), 3.);
  vec3 colour = paint * light + (shine * .3 + seen * edge * mix(vec3(1.), paint * 8., .8)) * wet; colour = throughAir(colour, p, gl_FragCoord.xy); finalColor = vec4(colour * solid, solid);
}`,Fe=s0(`in vec4 iPlace;
in vec4 iHabit;
out vec3 vLocal;`,`
  // iPlace: where and how large. iHabit: what it is, how far it has turned, seed, and how hot it still is.
  float seed = iHabit.z; if (abs(aLook.z - iHabit.x) > .5) p = vec3(0., -9., 0.); else {
    vec3 axis = normalize(vec3(hash(seed + 1.) - .5, .35 * hash(seed + 2.), hash(seed + 3.) - .5) + 1e-3); float c = cos(iHabit.y), s = sin(iHabit.y), k = hash(seed + 5.) * 6.28;
    vLocal = p + seed; turnBy(p, k); turnBy(n, k); p = p * c + cross(axis, p) * s + axis * dot(axis, p) * (1. - c); n = n * c + cross(axis, n) * s + axis * dot(axis, n) * (1. - c); p = p * iPlace.w + iPlace.xyz; p.y = max(p.y, .015); }
  float who = floor(seed / 100.), h = hash(who); vec3 coat = h < .3 ? vec3(.03, .05, .11) : h < .55 ? vec3(.28, .20, .11) : h < .8 ? vec3(.34, .30, .24) : vec3(.05, .16, .13);
  if (aLook.w > 10.5 && aLook.w < 11.5) vColour.rgb = coat; if (iHabit.x < 1.5 && iHabit.x > .5) vColour.rgb = hash(seed) < .4 ? vec3(.012, .05, .26) : hash(seed) < .6 ? vec3(.5) : vec3(.10, .10, .11);
  vOwn = vec4(2., iHabit.w, iHabit.x, 0.);`),Be=`${D}${X}${Q}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
in vec3 vLocal;
flat in vec4 vLook;
flat in vec4 vOwn;
out vec4 finalColor;
void main() {
  vec3 p = vPlace, n = normalize(vNormal), way = normalize(uEye - p), paint = vColour.rgb, fall, shine; float extra = vLook.w, polish = .3, soaked = 0.;
  if (vOwn.z > ${m.arm}. - .5 && vOwn.z < ${m.head}. + .5) { soaked = extra > 11.5 ? 1. : smoothstep(.45, .6, noise(vLocal.xy * 6.) * .6 + noise(vLocal.zy * 15.) * .4); paint = mix(paint, vec3(.24, .004, .006), soaked); polish = soaked; }
  else if (vOwn.z > ${m.glass}. - .5 && vOwn.z < ${m.glass}. + .5) { polish = 2.; paint = vec3(.05, .08, .09); } else paint *= (vOwn.z < .5 ? .34 : .75) * (.6 + .7 * noise(vLocal.xz * 9. + vLocal.y * 5.));
  lampsOn(p, n, way, 30., fall, shine); vec3 light = fall + gathered(p, n) + uSkyColour * (.6 + .5 * n.y) + uSunColour * sunlight(p, n);
  finalColor = vec4(throughAir(paint * light + shine * polish + vec3(4., 1.1, .2) * vOwn.y, p, gl_FragCoord.xy), 1.);
}`,Ee=`${D}
in vec2 vAt;
flat in float vSide;
out vec4 finalColor;
void main() { float a = 1. - smoothstep(.55, 1., length(vAt)); vec3 c = vSide < .5 ? vec3(.20, .003, .005) : vec3(.012, .013, .016); vec3 lit = c * (.55 + uSkyColour * 3.) + vec3(.16) * smoothstep(.35, .0, length(vAt - vec2(.2, -.35))); finalColor = vec4(lit * a, a) * .95; }`,p0=150,Te=(e,o)=>o>G?I0(e,o):o<.5||o>_-.5||Math.abs(o-1-e)<.5;function Ue(){const e=Y(),o=(n,i,a=8421504,s=-1)=>e.use({kind:i===c.light?R.lamp:R.plain,glow:i===c.light?6:0,colour:a,sway:n,extra:i,seed:s+1});ae(e,o),se(e,o);for(const n of[-1,1])ce(e,o,n),re(e,o,n);return le(e,o),W0(e,o),Z0(e,o),e.build()}function ae(e,o){const{hips:n,chest:i}=q;o(n,c.trousers),t(e,[0,.02,0],[.2,.22,.3],{cut:.34,top:[.96,1.04]}),o(n,c.fixed,1183501),t(e,[0,.11,0],[.215,.045,.32],{cut:.34}),o(i,c.coat),t(e,[0,.1,0],[.21,.24,.32],{cut:.36,top:[1.08,1.16]}),t(e,[.005,.29,0],[.235,.2,.385],{cut:.36,top:[.72,.86],shift:[-.01,0]}),o(i,c.skin),h(e,[0,.36,0],[.012,.45,0],.055,.05,8),o(i,c.raw),h(e,[.01,.43,0],[.012,.458,0],.046,.036,8);for(const a of[-1,1])h(e,[0,.35,a*.16],[0,.345,a*.206],.05,.042,8);o(n,c.raw);for(const a of[-1,1])h(e,[0,-.03,a*.095],[0,-.1,a*.095],.07,.055,8);for(const a of[p.officer,p.gunman]){o(i,c.vest,0,a),t(e,[.002,.2,0],[.27,.34,.37],{cut:.3,top:[.86,.84]});for(const s of[-.1,0,.1])t(e,[.145,.09,s],[.05,.1,.08],{cut:.2});o(i,c.fixed,658189,a),t(e,[.13,.28,.11],[.045,.1,.05],{cut:.2}),t(e,[-.14,.22,0],[.03,.2,.26],{cut:.3})}o(i,c.fixed,13214282,p.officer),t(e,[.142,.3,-.1],[.02,.06,.05],{cut:.4}),o(i,c.fixed,12106948,p.officer),t(e,[-.158,.32,0],[.012,.05,.22]),o(i,c.coat,0,p.cleaner),t(e,[0,.19,0],[.26,.36,.385],{cut:.34,top:[.9,.86]}),o(i,c.light,15265984,p.cleaner);for(const a of[-.11,.11])t(e,[0,.2,a],[.268,.34,.035],{cut:.3,top:[.9,.9]})}function se(e,o){const n=q.head,{captain:i,gunman:a,leader:s,lady:u}=p;o(n,c.skin),e.turned([.012,0,0],[[.03,0],[.07,.015],[.086,.07],[.092,.13],[.08,.19],[.04,.222],[.004,.23]],12,.86),t(e,[.098,.1,0],[.035,.05,.03],{cut:.3,top:[.6,.7]}),t(e,[.07,.035,0],[.06,.05,.07],{cut:.4});for(const r of[-1,1])o(n,c.skin),t(e,[.005,.1,r*.082],[.04,.055,.02],{cut:.4}),o(n,c.fixed,394501),t(e,[.092,.125,r*.034],[.012,.014,.026],{cut:.3}),o(n,c.hair),t(e,[.093,.143,r*.034],[.012,.01,.034]);o(n,c.mouth,3806482),t(e,[.099,.055,0],[.008,.012,.045]),o(n,c.raw),h(e,[0,-.012,0],[.004,.012,0],.04,.044,8),o(n,c.hair,0,i),e.turned([-.012,.06,0],[[.092,0],[.1,.05],[.1,.1]],12,.9),o(n,c.fixed,1054764,i),e.turned([-.004,.15,0],[[.1,0],[.108,.02],[.136,.058],[.132,.078],[.07,.094],[.004,.096]],18,.95),t(e,[.115,.152,0],[.09,.012,.165],{cut:.45,tilt:[-.24,0,0]}),o(n,c.fixed,13214282,i),t(e,[.122,.18,0],[.012,.035,.04],{cut:.4}),o(n,c.hair,0,i),t(e,[.1,.073,0],[.022,.018,.07],{cut:.3}),o(n,c.fixed,723725,a),e.turned([.004,-.01,0],[[.05,-.03],[.084,.02],[.097,.07],[.095,.108]],12,.88),e.turned([.002,.13,0],[[.1,0],[.1,.04],[.07,.092],[.004,.108]],12,.88),o(n,c.hair,0,s),e.turned([-.02,.05,0],[[.08,0],[.092,.06],[.088,.1]],12,.9),t(e,[.085,.02,0],[.04,.06,.07],{cut:.4}),o(n,c.raw,0,s),t(e,[.094,.1,.05],[.01,.1,.012],{tilt:[0,0,.25]}),o(n,c.fixed,13157565,u),e.turned([-.014,.07,0],[[.1,0],[.112,.06],[.09,.13],[.03,.16]],12,.95),e.turned([-.085,.14,0],[[.02,-.03],[.05,0],[.045,.05],[.01,.07]],10),o(n,c.fixed,9249846,u),e.turned([-.004,.16,0],[[.14,0],[.13,.012],[.09,.03],[.07,.07],[.01,.078]],12,.95);for(const r of[-1,1])o(n,c.fixed,1381914,u),t(e,[.104,.124,r*.036],[.01,.036,.05],{cut:.4})}function ce(e,o,n){const i=n>0,a=i?q.upperR:q.upperL,s=a+1,u=a+2;o(a,c.coat),e.turned([0,0,0],[[.02,.055],[.062,.025],[.066,-.03],[.055,-.15],[.047,-.29]].reverse(),9),o(a,c.raw),h(e,[0,-.24,0],[0,-.297,0],.038,.034,7),o(s,c.coat),e.turned([0,0,0],[[.034,-.235],[.046,-.12],[.05,-.02],[.044,.03]],9),o(s,c.raw),h(e,[0,-.2,0],[0,-.262,0],.028,.024,7),o(u,c.skin),e.turned([0,0,0],[[.02,-.03],[.029,0],[.03,.05]],8),t(e,[.006,-.045,0],[.05,.075,.078],{cut:.35}),t(e,[.024,-.09,0],[.045,.05,.07],{cut:.35,tilt:[.5,0,0]}),t(e,[.034,-.035,n*-.036],[.05,.022,.024],{cut:.4});{const r=p.cleaner;o(a,c.coat,0,r),h(e,[0,.03,0],[0,-.27,0],.072,.056,8),o(s,c.coat,0,r),h(e,[0,.02,0],[0,-.215,0],.056,.046,8)}for(const r of[p.officer,p.gunman])o(s,c.fixed,789776,r),t(e,[-.03,-.01,0],[.05,.1,.085],{cut:.3}),o(u,c.fixed,789776,r),t(e,[.004,-.043,0],[.056,.07,.084],{cut:.35})}function re(e,o,n){const i=n>0?q.thighR:q.thighL,a=i+1,s=i+2;o(i,c.trousers),e.turned([0,0,0],[[.056,-.43],[.064,-.3],[.082,-.1],[.08,.02],[.05,.07]],9),o(i,c.raw),h(e,[0,-.36,0],[0,-.445,0],.046,.04,7),o(a,c.trousers),e.turned([-.004,0,0],[[.05,-.39],[.058,-.25],[.06,-.12],[.055,.02],[.03,.045]],9),o(a,c.raw),h(e,[0,-.34,0],[0,-.41,0],.036,.03,7),o(s,c.boots),t(e,[.045,-.035,0],[.25,.075,.092],{cut:.35,top:[.72,.84],shift:[-.03,0]}),t(e,[-.012,.03,0],[.1,.11,.092],{cut:.35});for(const u of[p.officer,p.gunman])o(a,c.fixed,789776,u),t(e,[.034,-.02,0],[.06,.13,.1],{cut:.35})}function le(e,o){const n=q.handR,i=(u,r,x=c.fixed)=>o(n,x,r,_+u-1);i(M.pistol,1447964),t(e,[.045,-.14,0],[.04,.2,.03],{cut:.2}),t(e,[0,-.075,0],[.11,.045,.028],{cut:.2}),i(M.rifle,1447964),t(e,[.05,-.22,0],[.075,.46,.05],{cut:.2}),h(e,[.06,-.42,0],[.06,-.72,0],.016,.014,6),t(e,[.045,.16,0],[.09,.26,.04],{cut:.2,top:[1.4,1]}),t(e,[-.035,-.2,0],[.14,.06,.032],{cut:.2,tilt:[.2,0,0]}),h(e,[.11,-.12,0],[.11,-.28,0],.02,.02,6),i(M.phone,723982),t(e,[.02,-.1,0],[.012,.15,.08],{cut:.1}),i(M.phone,12572927,c.light),t(e,[.011,-.1,0],[.006,.13,.068]);const a=u=>o(q.held,c.fixed,u,_+M.megaphone-1),s=(u,r,x,k)=>h(e,[u,.13-(u+.09)*.42,0],[r,.13-(r+.09)*.42,0],x,k,16);a(14210248),s(-.03,.06,.046,.046),s(.06,.15,.046,.064),s(.15,.21,.064,.088),s(.21,.235,.088,.104),a(10493984),s(.232,.25,.11,.11),a(789518),s(.2495,.252,.094,.094),a(2763824),s(-.075,-.03,.03,.046),s(-.09,-.075,.034,.034),t(e,[0,0,0],[.036,.16,.034],{cut:.3,tilt:[-.12,0,0]}),t(e,[.03,.04,0],[.02,.04,.014]),i(M.mop,10254922),h(e,[.03,.7,0],[.03,-.78,0],.014,.014,6),i(M.mop,12104356),t(e,[.03,-.84,0],[.2,.14,.28],{cut:.4,top:[.3,.3]}),i(M.case,1053206),t(e,[0,-.24,0],[.42,.28,.13],{cut:.2}),i(M.case,5068124),t(e,[0,-.24,0],[.43,.03,.135],{cut:.2}),i(M.case,10477823,c.light),t(e,[.1,-.18,.066],[.05,.02,.01]),i(M.bucket,12100124),e.turned([0,-.36,0],[[.1,0],[.13,.24],[.12,.24],[.1,.05]],12),i(M.bucket,5593180),h(e,[0,-.12,-.12],[0,-.05,0],.006,.006,5),h(e,[0,-.12,.12],[0,-.05,0],.006,.006,5)}const ue=s0(`in vec4 iPlace;
in vec4 iHabit;
uniform sampler2D uJoints;
out vec3 vLocal;
flat out float vRole;
flat out float vRed;`,`
  // iPlace: which row of joints, seed, outfit, what they hold. iHabit: how much blood is on them, and 2 more if anything is missing, what only some have, which cloth, and how far the mouth is open.
  float seed = iPlace.y, worn = iPlace.z, holds = iPlace.w, only = aLook.y, role = aLook.w; int b = int(aLook.z + .5) * 3, row = int(iPlace.x + .5);
  if (role > 5.5 && role < 6.5 && only < .5 && iHabit.x < 1.5) p = vec3(0., -9., 0.); else if (only > ${G}.5 ? mod(floor(iHabit.y / exp2(only - ${G+1}.) + .001), 2.) < .5 : only > .5 && only < ${_}. - .5 ? abs(only - 1. - worn) > .5 : only > ${_}. - .5 && abs(only - ${_}. - holds) > .5) p = vec3(0., -9., 0.); else {
    if (role > 8.5) p.y = .055 + (p.y - .055) * (1. + 2.6 * iHabit.w) - .012 * iHabit.w;
    vec4 u = texelFetch(uJoints, ivec2(b, row), 0), v = texelFetch(uJoints, ivec2(b + 1, row), 0), w = texelFetch(uJoints, ivec2(b + 2, row), 0), q = vec4(p, 1.);
    vLocal = p + float(b) * 1.7 + seed; p = dot(u.xyz, u.xyz) < 1e-4 ? vec3(0., -9., 0.) : vec3(dot(u, q), dot(v, q), dot(w, q)); q.w = 0.; q.xyz = n; n = normalize(vec3(dot(u, q), dot(v, q), dot(w, q)) + 1e-6);
  }
  float h = hash(seed), k = hash(seed + 7.7), l = hash(seed + 3.3);
  // The same coats as the crowd in shaders/vertices.ts, and as the pieces in shaders.ts.
  vec3 coat = h < .3 ? vec3(.03, .05, .11) : h < .55 ? vec3(.28, .20, .11) : h < .8 ? vec3(.34, .30, .24) : vec3(.05, .16, .13), trousers = k < .5 ? vec3(.02, .022, .03) : k < .8 ? vec3(.04, .055, .10) : vec3(.18, .15, .12);
  if (worn > .5 && worn < 2.5) { coat = vec3(.014, .026, .085); trousers = vec3(.012, .016, .035); } else if (worn > 2.5 && worn < 4.5) { coat = worn < 3.5 ? vec3(.035, .036, .032) : vec3(.05, .012, .012); trousers = vec3(.022, .022, .021); }
  else if (worn > 4.5 && worn < 5.5) trousers = vec3(.05, .055, .065); else if (worn > 5.5 && worn < 6.5) { coat = vec3(.68, .24, .022); trousers = vec3(.035, .05, .075); } else if (worn > 6.5) { coat = vec3(.14, .034, .065); trousers = vec3(.05, .035, .04); }
  if (worn > 1.5 && worn < 2.5) coat = vec3(.107, .072, .04); else if (worn > 3.5 && worn < 4.5) coat = vec3(.012, .010, .011); else if (worn > 4.5 && worn < 5.5) coat = vec3(.69, .72, .73);
  float cloth = iHabit.z; if (worn > .5 && worn < 1.5) coat = cloth < .5 ? coat : cloth < 1.5 ? vec3(.02, .021, .025) : cloth < 2.5 ? vec3(.17, .25, .37) : vec3(.026, .044, .09);
  else if (worn > 4.5 && worn < 5.5) coat = cloth < .5 ? coat : cloth < 1.5 ? vec3(.30, .47, .47) : cloth < 2.5 ? vec3(.74, .62, .20) : vec3(.50, .49, .43);
  else if (worn > 5.5 && worn < 6.5) coat = cloth < .5 ? coat : cloth < 1.5 ? vec3(.42, .52, .03) : cloth < 2.5 ? vec3(.03, .05, .12) : vec3(.10, .12, .09);
  if (role > .5 && role < 1.5) vColour.rgb = coat; else if (role > 1.5 && role < 2.5) vColour.rgb = trousers; else if (role > 2.5 && role < 3.5) vColour.rgb = mix(vec3(.55, .34, .24), vec3(.20, .11, .07), l * l);
  else if (role > 3.5 && role < 4.5) vColour.rgb = k < .48 ? vec3(.012, .010, .010) : k < .68 ? vec3(.045, .022, .011) : k < .80 ? vec3(.20, .075, .02) : k < .88 ? vec3(.36, .25, .10) : vec3(.42, .38, .32); else if (role > 4.5 && role < 5.5) vColour.rgb = vec3(.010, .009, .009);
  else if (role > 6.5 && role < 7.5) vColour.rgb = worn < .5 ? .5 * trousers.gbr + vec3(.03 * h, .02, .05 * l) : worn < 1.5 ? vec3(.012, .016, .034) : vec3(.045, .042, .030);
  vRole = role; vRed = mod(iHabit.x, 2.); vOwn = vec4(2., 0., 0., 0.); vLook.z = 0.;`),he=`${D}${X}${Q}
in vec3 vPlace;
in vec3 vNormal;
in vec4 vColour;
in vec3 vLocal;
flat in vec4 vLook;
flat in float vRole;
flat in float vRed;
out vec4 finalColor;
void main() {
  vec3 p = vPlace, n = normalize(vNormal), way = normalize(uEye - p), paint = vColour.rgb, fall, shine, q = vLocal; if (uMirror < 0.) way = normalize(vec3(uEye.x, -uEye.y, uEye.z) - p);
  if (vRole > 7.5 && vRole < 8.5) { finalColor = vec4(throughAir(paint * vColour.a, p, gl_FragCoord.xy), 1.); return; }
  float fine = noise(q.xy * 31. + q.z * 19.), folds = noise(q.xy * vec2(9., 15.) + q.z * 11.), polish = vRole > 4.5 && vRole < 5.5 ? .5 : vRole < .5 ? .28 : vRole > 2.5 && vRole < 3.5 ? .16 : .06;
  paint *= .72 + .3 * fine + .2 * folds; if (vRole < 2.5 || vRole > 6.5) n = normalize(n + .34 * vec3(folds - .5, noise(q.yz * 12.) - .5, noise(q.zx * 13.) - .5));
  float red = vRole > 5.5 && vRole < 6.5 ? 1. : vRed * smoothstep(.70 - .32 * vRed, .78 - .30 * vRed, noise(q.xy * 7. + 3.) * .6 + noise(q.zy * 19.) * .4); paint = mix(paint, vec3(.085, .0015, .002), red * .93); polish = mix(polish, .6, red);
  lampsOn(p, n, way, 26., fall, shine); float sky = .5 + .5 * n.y; vec3 light = fall + gathered(p, n) * .9 + uSkyColour * (.5 + sky) + uSunColour * sunlight(p, n) + uFlash * vec3(1.5, 1.7, 2.2) * sky;
  finalColor = vec4(min(throughAir(paint * light * mix(.6, 1., smoothstep(0., .8, p.y)) + shine * polish, p, gl_FragCoord.xy), vec3(24.)), 1.);
}`,De={vertex:ue,fragment:he},je=(e,o,n)=>{const{has:i,cloth:a}=E0(o);return[e,o.seed%997,o.outfit??0,o.holds??0,(o.blood??0)+(o.lost?2:0),i,a,U0(o,n)]};function Ne(){const e=H0*3,o=new Float32Array(e*4*p0),n=new M0({resource:o,width:e,height:p0,format:"rgba32float",scaleMode:"nearest",autoGenerateMipmaps:!1,alphaMode:"no-premultiply-alpha"});return{source:n,put:(i,a)=>$0(a,o,i*e*4),send:()=>n.update()}}const B=2368799,E=3420970,U=4341813,O=8223346,T=1052947,l0=11039770,u0=5977120,f=e=>({kind:R.gloss,colour:e,extra:3}),z=e=>({kind:R.plain,colour:e}),I=(e,o,n=18)=>({kind:R.lamp,colour:e,glow:o,extra:n}),$=[-1,1],b0=[2.72,-1.55,-3];function Ve({doors:e=!1,hatch:o=!1}={}){const n=Y();return fe(n),de(n),ve(n),pe(n,e),ye(n,o),xe(n,e),n.build()}function fe(e){e.use(z(T)),t(e,[-.2,.88,0],[7.6,.42,1.7],{cut:.1});for(const o of b0)for(const n of $){e.use(z(789518)),h(e,[o,.6,n*.86],[o,.6,n*1.32],.6,.57,14);for(let i=0;i<9;i++){const a=i/9*Math.PI*2;t(e,[o+Math.cos(a)*.59,.6+Math.sin(a)*.59,n*1.09],[.16,.06,.42],{tilt:[a+Math.PI/2,0,0]})}e.use(f(5526092)),h(e,[o,.6,n*1.3],[o,.6,n*1.36],.33,.27,10),e.use(f(u0)),h(e,[o,.6,n*1.35],[o,.6,n*1.5],.12,.03,6)}e.use(f(B));for(const o of $)t(e,[.55,.78,o*1.08],[2.5,.55,.3],{cut:.2}),e.use(z(2826262)),h(e,[-.35,.78,o*1.28],[1.45,.78,o*1.28],.2,.2,8),e.use(f(B))}function de(e){e.use(f(B)),t(e,[2.55,1.42,0],[2.6,.95,2.36],{cut:.16}),e.use(f(E)),t(e,[3.2,1.82,0],[1.3,.34,2.1],{cut:.2,top:[.8,.86],shift:[-.1,0],tilt:[-.12,0,0]}),t(e,[2,2.33,0],[1.75,1.1,2.3],{cut:.16,top:[.66,.84],shift:[-.2,0]}),e.use(f(U)),t(e,[2.72,2.4,0],[.1,.82,1.96],{cut:.3,top:[1,.88],tilt:[.36,0,0]}),e.use(z(328966)),t(e,[2.8,2.5,0],[.09,.17,1.72],{tilt:[.36,0,0]}),e.use(I(16734750,.9));for(const o of $)t(e,[2.83,2.48,o*.43],[.06,.05,.6],{tilt:[.36,0,0]});e.use(f(O));for(const o of[-.86,-.29,.29,.86])h(e,[3.02,2.02,o],[2.62,2.86,o*.9],.035,.03,6);for(const o of $)e.use(f(U)),t(e,[2.02,1.86,o*1.2],[1.02,1.42,.1],{cut:.2,top:[.84,1],shift:[-.1,0],tilt:[0,0,-o*.1]}),e.use(f(E)),t(e,[2.02,1.6,o*1.27],[.78,.62,.07],{cut:.3}),e.use(z(328966)),t(e,[1.98,2.26,o*1.225],[.5,.1,.06],{tilt:[0,0,-o*.1]}),e.use(f(O)),h(e,[1.66,1.98,o*1.3],[1.66,1.74,o*1.32],.025,.025,5),t(e,[2.02,.98,o*1.3],[.7,.06,.26]),e.use(f(E)),t(e,[2.72,1.32,o*1.2],[1.62,.1,.34],{cut:.3}),t(e,[3.5,1.08,o*1.2],[.1,.56,.34],{tilt:[.35,0,0]}),t(e,[1.96,1.1,o*1.2],[.1,.5,.34],{tilt:[-.4,0,0]}),e.use(z(T)),t(e,[3.78,1.5,o*.82],[.2,.32,.42],{cut:.3}),e.use(I(16769712,10,20)),t(e,[3.89,1.5,o*.82],[.04,.13,.3]),e.use(f(u0)),h(e,[1.02,1.9,o*1.16],[1.02,3.36,o*1.1],.1,.09,8),e.use(z(328966)),h(e,[1.02,3.34,o*1.1],[.9,3.56,o*1.1],.1,.11,8);e.use(z(T)),t(e,[2.1,2.98,0],[.16,.1,1.8]);for(const[o,n]of[-.66,-.22,.22,.66].entries())e.use(z(T)),h(e,[2.08,3.12,n],[2.24,3.12,n],.13,.15,8),e.use(o===2?z(657932):I(16773328,11,20)),h(e,[2.24,3.12,n],[2.26,3.12,n],.11,.11,8)}function ve(e){for(const o of $){const n=(i,a,s=0)=>[4-i*.42+s,a,o*i];e.use(f(B)),t(e,n(.66,.92,-.06),[.2,1.12,1.42],{cut:.2,tilt:[.16,o*.4,0]}),e.use(f(E)),t(e,n(.66,1.2,.02),[.12,.42,1.3],{cut:.3,tilt:[.16,o*.4,0]}),e.use(f(l0));for(const i of[.26,.7,1.14])t(e,n(i,.82,.05),[.1,.5,.19],{tilt:[.16,o*.4,.5*o]});e.use(f(O)),t(e,n(.66,.42,.02),[.16,.16,1.46],{cut:.2,tilt:[.1,o*.4,0]});for(const i of[.2,.52,.84,1.16])h(e,n(i,.46,0),n(i,.4,.3),.085,.012,6);e.use(z(T)),h(e,[2.9,.82,o*.62],[3.78,.82,o*.62],.1,.1,7),h(e,[2.9,1.2,o*.8],[3.8,1.12,o*.8],.07,.07,7)}e.use(f(O)),t(e,[4.02,.92,0],[.14,1.2,.16],{cut:.4})}function pe(e,o){const n=o?-2:-3.95,i=1.3-n;if(e.use(f(B)),t(e,[n+i/2,1.98,0],[i,1.76,2.2],{cut:.06,top:[1,.92]}),o){t(e,[-2.98,1.16,0],[2,.22,2.3]),t(e,[-2.98,2.92,0],[2,.16,2.1]);for(const a of $)t(e,[-2.98,2.02,a*1.06],[2,1.72,.1],{tilt:[0,0,-a*.05]}),e.use(z(3812380)),t(e,[-2.9,1.58,a*.84],[1.7,.1,.36]),e.use(f(B));e.use(I(16754002,3.2)),t(e,[-2.7,2.8,0],[.9,.05,.3]),e.use(I(16754002,.42)),t(e,[-2.03,2,0],[.05,.9,1.5])}for(const a of $){for(let s=0;s<4;s++){const u=.72-s*1.28;e.use(f(s%2?U:E)),t(e,[u,1.62+s%2*.05,a*(1.22+s%2*.035)],[1.34,.92,.11],{cut:.3,top:[.96,1],tilt:[.02*(s-1.5),0,-a*.05]}),e.use(f(O));for(const r of[-.5,.5])for(const x of[1.3,1.92])h(e,[u+r,x,a*1.27],[u+r,x,a*1.33],.04,.03,6)}for(let s=0;s<3;s++){const u=.48-s*1.62;e.use(f(s%2?E:U)),t(e,[u,2.5,a*1.13],[1.56,.8,.12],{cut:.3,tilt:[0,0,-a*.16]}),e.use(z(328966)),t(e,[u,2.56,a*1.19],[.62,.11,.08],{tilt:[0,0,-a*.16]}),e.use(f(O)),t(e,[u,2.68,a*1.17],[.76,.05,.14],{tilt:[0,0,-a*.16]})}e.use(f(E));for(const s of b0.slice(1))t(e,[s,.98,a*1.36],[1.28,.46,.07],{cut:.3,top:[.86,1],tilt:[0,0,a*.16]});e.use(f(B)),t(e,[-.55,1.04,a*1.3],[.62,.36,.1],{cut:.3}),e.use(f(l0)),t(e,[-3.84,1.62,a*1.31],[.16,.84,.05]),e.use(z(10196874));for(let s=0;s<7;s++)t(e,[.98-s*.085,1.78,a*1.315],[.02,.2,.015],{tilt:[s%5===4?.9:.06,0,-a*.05]});e.use(z(3420975)),D0(e,[[.7,1.2,a*1.34],[.2,.98,a*1.37],[-.35,1.2,a*1.34]],.03)}e.use(z(789518)),h(e,[-2.55,1.72,1.32],[-2.55,1.72,1.56],.42,.4,12),e.use(f(u0)),h(e,[-2.55,1.72,1.54],[-2.55,1.72,1.59],.2,.18,8)}function ye(e,o){e.use(f(E)),t(e,[.68,3,0],[1.2,.16,1.94],{cut:.16}),t(e,[-2.55,3,0],[2.7,.16,1.94],{cut:.1});for(const n of $)t(e,[-.6,3,n*.8],[1.4,.16,.34],{cut:.16});e.use(f(U));for(const n of $)t(e,[-.6,3.12,n*.56],[1.24,.16,.12],{cut:.2}),t(e,[-.6+n*.56,3.12,0],[.12,.16,1],{cut:.2});e.use(z(197380)),t(e,[-.6,2.95,0],[1.1,.06,1.1]);for(const n of $)e.use(f(U)),o?t(e,[-.6,3.44,n*.7],[1,.56,.08],{cut:.3,tilt:[0,0,n*.34]}):(t(e,[-.6,3.2,n*.26],[1.06,.08,.5],{cut:.16}),e.use(f(O)),h(e,[-.8,3.27,n*.3],[-.4,3.27,n*.3],.025,.025,5));e.use(z(T));for(const n of $){h(e,[-1.6,3.32,n*.9],[-3.8,3.32,n*.9],.03,.03,5);for(const i of[-1.6,-2.7,-3.8])h(e,[i,3.06,n*.92],[i,3.32,n*.9],.03,.03,5)}e.use(f(4860444)),t(e,[-3.4,3.3,-.45],[.3,.44,.5],{cut:.2}),t(e,[-3,3.3,-.45],[.3,.44,.5],{cut:.2}),e.use(z(3814950)),t(e,[-2.5,3.28,.3],[1.1,.38,.8],{cut:.1,tilt:[0,.12,0]}),e.use(z(T)),h(e,[-3.85,3.1,.6],[-3.95,4.5,.62],.018,.008,4)}function xe(e,o){for(const n of $){const i=o?1.9:0,a=Math.cos(i),s=Math.sin(i),u=(r,x,k=0)=>{const d=r-1.1;return[-4-d*-s-k*a,x,n*(1.1+d*a+k*s)]};e.use(f(U)),t(e,u(.55,2),[.12,1.62,1.06],{cut:.3,tilt:[0,n*i,0]}),e.use(f(O));for(const r of[1.55,2.12])t(e,u(.55,r,.08),[.07,.1,.98],{tilt:[0,n*i,0]});e.use(z(328966)),t(e,u(.55,2.46,.06),[.06,.1,.5],{tilt:[0,n*i,0]}),e.use(f(O)),h(e,[-4.02,1.3,n*1.12],[-4.02,2.8,n*1.12],.04,.04,6),e.use(I(16718866,5,21)),t(e,[-4.06,1,n*.98],[.06,.14,.3])}e.use(f(l0)),t(e,[-4.06,.74,0],[.14,.16,2.3],{cut:.3}),e.use(f(B)),t(e,[-4,1.04,0],[.12,.36,1.6])}const ke=2894370,ge=1320527,we=8751503,be=9724943;function _e(){const e=Y(),o=x0(0),n=i=>({...o.steel(i),extra:3});e.use(n(2369066)),t(e,[0,.75,0],[8.2,.4,2.3],{cut:.1}),e.use(n(ke)),t(e,[2.9,1.75,0],[2.3,1.9,2.7],{cut:.2,top:[.72,.86],shift:[-.2,0]});for(const i of[-1,1])t(e,[-1.5,1.7,i*1.75],[5.2,1.7,.14],{cut:.2,tilt:[0,0,i*.52]}),t(e,[-3.4+i*.3,2.4,i*.9],[1.5,1.1,.12],{cut:.3,tilt:[.7,i*.7,0]});t(e,[-4.3,1.1,.2],[.16,1.2,2.2],{cut:.2,tilt:[-.9,0,0]}),e.use(n(5913616)),t(e,[3.95,1.05,0],[.3,.5,2.6],{cut:.3}),e.use(n(1513498));for(let i=0;i<4;i++)t(e,[-3+i*1.1,1.2,(i%2-.5)*.9],[.8,.5,.7],{tilt:[i*.7,i,.4]});e.use({kind:R.plain,colour:855312});for(const i of[-3,-1.8,2.8])for(const a of[-1,1])h(e,[i,.55,a*.95],[i,.55,a*1.4],.55,.55,12);return N0(e.build(),[-1.5,2.2,0],.7,1.8,5)}function Ie(){const e=Y(),o=(a,s,u=0)=>e.use({kind:R.plain,colour:s,sway:a,extra:u}),n=10121045,i=7997962;o(m.rubble,5591887),t(e,[0,0,0],[.34,.22,.28],{cut:.34,top:[.6,.8],shift:[.05,.02]}),o(m.plate,7829367),t(e,[0,0,0],[.75,.05,.5],{cut:.3,top:[.9,.9]}),t(e,[.3,.1,.05],[.3,.05,.4],{cut:.3,tilt:[.7,.3,0]}),o(m.arm,n,11),h(e,[-.3,0,0],[.02,0,0],.075,.065,7),h(e,[.02,0,0],[.26,0,.1],.065,.05,7),o(m.arm,n,10),t(e,[.33,0,.13],[.13,.07,.1]),o(m.arm,i,12),h(e,[-.36,0,0],[-.29,0,0],.05,.077,7),o(m.leg,1843241),h(e,[-.42,0,0],[0,0,0],.1,.08,7),h(e,[0,0,0],[.36,0,.12],.08,.06,7),o(m.leg,1315863),t(e,[.41,.05,.14],[.12,.26,.12]),o(m.leg,i,12),h(e,[-.5,0,0],[-.41,0,0],.06,.102,7),o(m.body,n,11),t(e,[0,0,0],[.28,.58,.44],{cut:.3,top:[.95,1.1]}),o(m.body,i,12),t(e,[0,-.32,0],[.24,.1,.36],{cut:.35}),t(e,[0,.3,.02],[.16,.08,.3],{cut:.35});for(const a of[-1,0,1])h(e,[a*.05,-.34,a*.08],[a*.1,-.52,a*.14],.035,.02,5);return o(m.head,n,10).turned([0,-.12,0],[[.05,0],[.1,.05],[.115,.14],[.1,.22],[.02,.27]],9),o(m.head,1380364,10).turned([-.015,-.03,0],[[.12,0],[.13,.08],[.1,.17],[.01,.2]],9),o(m.head,i,12).turned([0,-.17,0],[[.02,0],[.07,.03],[.05,.08]],8),o(m.glass,10070698),t(e,[0,0,0],[.12,.015,.08],{cut:.3,top:[.6,.5]}),o(m.wheel,855312),h(e,[0,-.1,0],[0,.1,0],.33,.33,12),o(m.wheel,5001816),h(e,[0,-.11,0],[0,.11,0],.17,.17,8),e.build()}function We(e){const o=x0(O0.held);e.use(o.steel(ge,.8)),t(e,[.1,0,0],[.13,1.05,1.5],{cut:.3,top:[1,.9]}),e.use(o.steel(we,.7)),t(e,[.18,.06,0],[.03,.34,1.36],{cut:.1}),e.use(o.steel(be,.6)),t(e,[.2,-.2,0],[.02,.07,1.36],{cut:.1}),e.use(o.black);for(const n of[-.66,.66])h(e,[.08,.5,n],[.02,1,n*.8],.045,.04,6);h(e,[.02,1,-.53],[.02,1,.53],.04,.04,6)}export{Te as A,p0 as F,Se as L,Le as P,Ve as a,h as b,N0 as c,De as d,Ue as e,Ne as f,Ie as g,Ee as h,Fe as i,x0 as j,D0 as k,We as l,Q as m,e0 as n,Re as o,t as p,Ae as q,$e as r,He as s,_e as t,Me as u,Pe as v,je as w,Ce as x,Be as y,Oe as z};
