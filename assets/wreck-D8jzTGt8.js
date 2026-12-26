import{ay as g,h as d0,au as L0,az as S,bp as e0,bq as o0,br as t0,bs as u0,bt as C0,bu as P0,bv as m0,bw as a0,bx as A0,by as $,am as q,al as J,bz as S0,bA as M0,bB as H0}from"./index-Cxu4Eca1.js";import{M,y as _,E as Z,z as n0,A as X}from"./vertices-CQYCcL_S.js";import{C as f0,S as h0,B as i0,d as $0}from"./view-COhzQYdH.js";const s0={hair:1,helmet:2,peak:4,beanie:8,hardHat:16,beard:32,moustache:64,glasses:128,longHair:256,belly:512,mask:1024,hood:2048,gloves:4096,pack:8192,brim:16384,goggles:32768,fringe:65536,waistcoat:131072,bun:262144,headphones:524288},l=s0,m=(e,o=0)=>({has:e,cloth:o}),F0={951:m(l.hardHat|l.moustache|l.belly|l.gloves,1),952:m(l.beanie|l.beard|l.gloves,0),953:m(l.peak|l.headphones|l.waistcoat,2),954:m(l.fringe|l.glasses|l.belly|l.waistcoat,3),961:m(l.fringe|l.glasses|l.beard,0),962:m(l.bun|l.goggles|l.gloves,1),963:m(l.hood|l.mask|l.goggles|l.gloves,2),911:m(l.helmet|l.moustache,0),912:m(l.peak|l.bun|l.gloves,2),913:m(l.hair,2),915:m(l.fringe|l.glasses|l.gloves,1),916:m(l.peak|l.beard|l.belly,1),917:m(l.longHair|l.glasses,2)},U=(e,o,a)=>{let n=d0(e,200+o);for(const[i,s]of a){if(n<i)return s;n-=i}return 0},O0={[g.civilian]:[[.34,l.hair],[.2,l.longHair],[.12,l.bun],[.1,l.beanie],[.08,l.peak],[.07,l.brim],[.09,l.fringe]],[g.officer]:[[.66,l.helmet],[.34,l.peak]],[g.cleaner]:[[.3,l.hardHat],[.25,l.beanie],[.2,l.peak],[.15,l.hair],[.1,l.fringe]],[g.scientist]:[[.4,l.hair],[.3,l.bun],[.3,l.hood]]};function R0({outfit:e=g.civilian,seed:o}){const a=F0[o];if(a&&e===(o>960?g.scientist:o>950?g.cleaner:g.officer))return a;const n=O0[e];if(!n)return m(0);const i=U(o,1,n),s=i&(l.longHair|l.bun);return m(i|(s?0:U(o,2,[[.18,l.beard],[.16,l.moustache]]))|U(o,3,[[.2,l.glasses]])|U(o,4,[[.2,l.belly]])|(e===g.civilian?U(o,5,[[.16,l.pack],[.05,l.headphones]]):e===g.cleaner?U(o,5,[[.5,l.waistcoat]])|l.gloves:0),Math.floor(d0(o,206)*4))}const B0={minigun:72,holy:72,"look-away":72,megaphone:72,count:72,evening:6,"nobody-said":952,repairs:962,"evening-dear":77,manners:77};function E0({seed:e,holds:o},a){const n=L0(a);if(!n||B0[n.name]!==e)return 0;const i=a-n.at;return Math.min(1,i*8,(n.at+n.long-a)*8)*(o===S.megaphone?1:.8)*Math.min(1,Math.abs(Math.sin(i*11.3))*(.55+.45*Math.sin(i*4.1+e))+.12)}const p0=e=>({steel:(o,a=.5)=>({kind:M.gloss,colour:o,sway:e,extra:a}),cloth:o=>({kind:M.cloth,colour:o,sway:e,extra:.5}),black:{kind:M.plain,colour:1382171,sway:e,extra:.3},flesh:{kind:M.leaf,colour:8153690,sway:e},bone:{kind:M.leaf,colour:11904644,sway:e,extra:1},light:(o,a,n)=>({kind:M.lamp,colour:o,glow:a,sway:e,extra:n})}),de={eye:1,core:2,hot:3,beacon:4,blue:5};function t(e,o,[a,n,i],{cut:s=.22,top:f=[1,1],shift:r=[0,0],tilt:y=[0,0,0]}={}){const k=u0(m0(y[1]),u0(C0(y[0]),P0(y[2]))),d=Math.min(a,i)*s,p=Math.min(n*.2,d*.7,.07),v=(w,x)=>{const F=-n/2+n*w,L=a/2*(1+(f[0]-1)*w)-x,C=i/2*(1+(f[1]-1)*w)-x,A=Math.min(d,L*.9,C*.9),b0=r[0]*w,x0=r[1]*w;return[[L,-C+A],[L,C-A],[L-A,C],[-L+A,C],[-L,C-A],[-L,-C+A],[-L+A,-C],[L-A,-C]].map(([z0,q0])=>a0(o,A0(k,[z0+b0,F,q0+x0])))},b=[v(0,p),v(p/n,0),v(1-p/n,0),v(1,p)];for(let w=0;w<3;w++)for(let x=0;x<8;x++){const F=(x+1)%8,L=b[w],C=b[w+1];e.quad(L[F],L[x],C[x],C[F])}const P=(w,x)=>{for(const[F,L,C,A]of[[0,1,2,7],[7,2,3,6],[6,3,4,5]])x?e.quad(w[A],w[C],w[L],w[F]):e.quad(w[F],w[L],w[C],w[A])};return P(b[3],!0),P(b[0],!1),e}function u(e,o,a,n,i=n,s=8){const f=t0(o0(a,o)),r=t0(e0(Math.abs(f[1])>.9?[1,0,0]:[0,1,0],f)),y=e0(f,r),k=(v,b)=>Array.from({length:s},(P,w)=>{const x=w/s*Math.PI*2;return a0(a0(v,r,Math.cos(x)*b),y,Math.sin(x)*b)}),d=k(o,n),p=k(a,i);for(let v=0;v<s;v++){const b=(v+1)%s;if(e.quad(d[v],d[b],p[b],p[v]),v%2===0){const P=(v+2)%s;e.quad(a,p[v],p[b],p[P]).quad(o,d[P],d[b],d[v])}}return e}function T0(e,o,a){for(let n=1;n<o.length;n++)u(e,o[n-1],o[n],a,a,6);return e}function N0({data:e,indices:o},a){const n=[],i=(f,r,y)=>{const k=[[f,r,y],[r,y,f],[y,f,r]].map(([p,v,b])=>({p,q:v,r:b,d:Math.hypot(p[0]-v[0],p[1]-v[1],p[2]-v[2])})).sort((p,v)=>v.d-p.d)[0];if(k.d<=a){n.push([...f],[...r],[...y]);return}const d=k.p.map((p,v)=>v<12?(p+k.q[v])/2:p);i(k.p,d,k.r),i(d,k.q,k.r)},s=f=>Array.from(e.subarray(o[f]*16,o[f]*16+16));for(let f=0;f<o.length;f+=3)i(s(f),s(f+1),s(f+2));return n}function _0(e,[o,a,n],i,s,f=1,r=.42){const y=d=>Math.abs((d%1+1)%1-.5)*2-.5,k=N0(e,r);for(const d of k){const[p,v,b]=d,P=Math.exp(-((p-o)**2+(b-n)**2)/s**2),w=Math.min(1,v*1.6)*(.35+.65*P),x=[y(p*.62+b*.45+f*.37),y(b*.7-p*.33+v*.5+f*.61),y(p*.95-b*.6+v*.4+f*.23)],F=Math.min(v*.84,P*i*Math.min(1,v/a)),L=1-P;d[0]=p+x[1]*.3*w-(p-o)*.07*L,d[1]=Math.max(.02,v-F+(x[0]*.4+x[2]*.2)*w+L*Math.abs(p-o)*.11),d[2]=b+x[2]*.26*w+P*(b-n)*.22;const C=1-.72*Math.min(1,P*(.8+x[2])+.25);for(const A of[8,9,10])d[A]=d[A]*C;d[12]===M.lamp&&(d[11]=0)}for(let d=0;d<k.length;d+=3){const[p,v,b]=k.slice(d,d+3),P=e0(o0(v,p),o0(b,p)),w=t0(Math.hypot(...P)<1e-7?[0,1,0]:P);for(let x=0;x<3;x++)k[d+x].splice(3,3,...w)}return{data:new Float32Array(k.flat()),indices:Uint32Array.from(k,(d,p)=>p)}}const c={fixed:0,coat:1,trousers:2,skin:3,hair:4,boots:5,raw:6,vest:7,light:8,mouth:9},K=20,G=40,{civilian:R,officer:j,cleaner:W,scientist:I}=g,g0=[j,W,I],V=[R,...g0],U0={hair:V,helmet:[j],peak:[R,j,W],beanie:[R,W],hardHat:[W],beard:V,moustache:V,glasses:V,longHair:[R,j],belly:V,mask:[I],hood:[I],gloves:g0,pack:[R],brim:[R],goggles:[I],fringe:V,waistcoat:[W],bun:[R,j,I],headphones:[R,W]},V0=Object.keys(s0),w0=e=>Math.round(Math.log2(s0[e])),W0=(e,o)=>U0[V0.find(a=>w0(a)===o-G-1)].includes(e);function D0(e,o){const a=$.head,{chest:n,hips:i}=$,s=(r,y,k=0,d=a)=>o(d,y,k,G+w0(r));s("hair",c.hair),e.turned([-.012,.09,0],[[.094,0],[.103,.05],[.09,.11],[.045,.148],[.004,.154]],12,.9),t(e,[-.06,.06,0],[.08,.13,.16],{cut:.4}),s("fringe",c.hair),t(e,[-.05,.085,0],[.1,.085,.182],{cut:.45,top:[.96,1]});for(const r of[-1,1])t(e,[.012,.1,r*.083],[.05,.05,.016],{cut:.3});s("longHair",c.hair),e.turned([-.014,.07,0],[[.1,0],[.108,.06],[.095,.125],[.05,.165],[.004,.172]],12,.92),t(e,[-.075,-.02,0],[.07,.26,.19],{cut:.4,top:[1.2,.9]});for(const r of[-1,1])t(e,[-.012,.02,r*.088],[.09,.2,.026],{cut:.4});s("bun",c.hair),e.turned([-.014,.08,0],[[.092,0],[.102,.055],[.09,.112],[.045,.15],[.004,.155]],12,.9),e.turned([-.118,.12,0],[[.012,-.045],[.045,-.02],[.05,.012],[.028,.042],[.004,.05]],9),s("helmet",c.fixed,989232),e.turned([-.006,.1,0],[[.112,0],[.12,.05],[.106,.115],[.055,.155],[.004,.162]],14,.92),t(e,[.1,.115,0],[.06,.018,.17],{cut:.4}),s("helmet",c.fixed,12106948),t(e,[-.004,.16,0],[.236,.016,.222],{cut:.45});const f=()=>{e.turned([-.012,.075,0],[[.092,0],[.098,.045],[.097,.07]],12,.9)};for(const r of["peak","beanie","hardHat","brim"])s(r,c.hair),f();s("peak",c.fixed,1318195),e.turned([-.006,.135,0],[[.104,0],[.106,.035],[.085,.075],[.02,.095],[.004,.096]],12,.94),t(e,[.128,.14,0],[.1,.012,.15],{cut:.45,tilt:[.12,0,0]}),s("beanie",c.vest),e.turned([-.008,.112,0],[[.106,0],[.111,.012],[.108,.045],[.098,.085],[.062,.128],[.02,.148],[.004,.15]],12,.93),s("hardHat",c.fixed,15328466),e.turned([-.004,.135,0],[[.14,0],[.142,.012],[.118,.02],[.11,.06],[.075,.1],[.02,.115],[.004,.116]],14,.95),t(e,[-.004,.235,0],[.2,.04,.035],{cut:.4,top:[.5,.9]}),t(e,[.135,.142,0],[.08,.014,.16],{cut:.45}),s("brim",c.fixed,2827552),e.turned([-.004,.145,0],[[.17,0],[.17,.01],[.108,.016],[.1,.07],[.088,.1],[.02,.092],[.004,.09]],14,.95),s("hood",c.coat),e.turned([-.024,-.01,0],[[.1,-.03],[.112,.03],[.124,.1],[.116,.17],[.075,.225],[.02,.245],[.004,.246]],12,.95),s("hood",c.skin),t(e,[.07,.085,0],[.075,.15,.13],{cut:.4,top:[.9,.92]}),s("hood",c.fixed,394501);for(const r of[-1,1])t(e,[.108,.125,r*.034],[.006,.014,.026],{cut:.3});s("headphones",c.fixed,11546660);for(const r of[-1,1])u(e,[-.004,.105,r*.085],[-.004,.105,r*.118],.04,.036,9);s("headphones",c.fixed,1447964),e.turned([-.004,.23,0],[[.02,-0],[.022,.012],[.004,.016]],8);for(const r of[-1,1])u(e,[-.004,.12,r*.108],[-.004,.24,r*.04],.012,.012,5);s("beard",c.hair),t(e,[.056,.022,0],[.088,.1,.124],{cut:.42,top:[1,1.12]}),t(e,[.1,.073,0],[.022,.018,.078],{cut:.3});for(const r of[-1,1])t(e,[.03,.08,r*.078],[.06,.1,.016],{cut:.3});s("moustache",c.hair),t(e,[.104,.074,0],[.026,.02,.088],{cut:.4});for(const r of[-1,1])t(e,[.1,.06,r*.042],[.02,.03,.016],{cut:.3});s("glasses",c.fixed,1381914);for(const r of[-1,1]){for(const y of[.106,.143])t(e,[.108,y,r*.036],[.008,.007,.056],{cut:.2});for(const y of[.01,.062])t(e,[.108,.1245,r*y],[.008,.034,.007],{cut:.2});u(e,[.106,.132,r*.064],[.01,.125,r*.09],.004,.004,4)}s("goggles",c.fixed,2306106),t(e,[.112,.127,0],[.036,.058,.142],{cut:.4}),s("goggles",c.fixed,9422040);for(const r of[-1,1])t(e,[.131,.127,r*.034],[.008,.038,.052],{cut:.4});s("goggles",c.fixed,1381914),e.turned([-.018,.113,0],[[.1255,0],[.1265,.026]],12,.95),s("mask",c.fixed,10273996),t(e,[.095,.05,0],[.06,.085,.11],{cut:.42,top:[.9,1.1]});for(const r of[-1,1])u(e,[.09,.07,r*.055],[0,.1,r*.1],.004,.004,4);s("belly",c.coat,0,n),t(e,[.055,.1,0],[.25,.27,.37],{cut:.42,top:[.82,.9]});for(const r of[$.handL,$.handR])s("gloves",c.fixed,3828358,r),e.turned([0,0,0],[[.034,-.03],[.036,.02],[.044,.07]],9),t(e,[.006,-.045,0],[.06,.085,.088],{cut:.35}),t(e,[.026,-.092,0],[.054,.06,.08],{cut:.35,tilt:[.5,0,0]});s("pack",c.vest,0,n),t(e,[-.18,.19,0],[.15,.36,.28],{cut:.35,top:[.8,.85]});for(const r of[-1,1])t(e,[.004,.24,r*.11],[.27,.32,.035],{cut:.3,top:[.86,.9]});s("waistcoat",c.fixed,12177950,n),t(e,[.004,.185,0],[.285,.39,.41],{cut:.34,top:[.9,.84]}),s("waistcoat",c.light,14673626,n),t(e,[.004,.12,0],[.294,.04,.418],{cut:.34});for(const r of[-1,1])t(e,[.004,.26,r*.1],[.282,.2,.034],{cut:.3,top:[.9,.9]});s("waistcoat",c.fixed,12177950,i),t(e,[0,.06,0],[.27,.12,.37],{cut:.34})}const pe={skirt:1,cape:2,body:3,sleeve:4,collar:5},j0=`uniform highp sampler2D uCloth;
vec3 thread(int first, ivec2 size, int c, int r) { return texelFetch(uCloth, ivec2(first + clamp(c, 0, size.x - 1) * size.y + clamp(r, 0, size.y - 1), 0), 0).xyz; }
vec4 bent(float k) { return .5 * vec4(-k + 2. * k * k - k * k * k, 2. - 5. * k * k + 3. * k * k * k, k + 4. * k * k - 3. * k * k * k, k * k * k - k * k); }
vec4 slope(float k) { return .5 * vec4(-1. + 4. * k - 3. * k * k, -10. * k + 9. * k * k, 1. + 8. * k - 9. * k * k, 3. * k * k - 2. * k); }
/** A smooth sheet through the threads, and which way it faces. */
vec3 sheet(vec3 p, bool cape, out vec3 n) {
  ivec2 size = cape ? ivec2(${f0.wide}, ${f0.long}) : ivec2(${h0.wide}, ${h0.long}); int first = int(p.z + .5); vec2 low = min(floor(p.xy), vec2(size - 2)), k = p.xy - low; vec4 a = bent(k.x), b = bent(k.y), c = slope(k.x), d = slope(k.y); vec3 at = vec3(0.), across = vec3(0.), down = vec3(0.);
  for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) { vec3 q = thread(first, size, int(low.x) + i - 1, int(low.y) + j - 1); at += q * a[i] * b[j]; across += q * c[i] * b[j]; down += q * a[i] * d[j]; }
  n = cross(across, down); n /= max(length(n), 1e-5); return at;
}`,I0=`uniform float uWorn;
float hole(vec2 at, float size, float many, float id, float grows) { vec2 c = floor(at / size), f = at / size - c - .5; float h = hash(c + id * 13.1), when = h / many; if (when > uWorn) return 1.; vec2 off = (vec2(hash(c + 5.3), hash(c + 9.7)) - .5) * .45; return length((f - off) * vec2(1., .6 + .8 * hash(c + 2.2))) * size - size * (.07 + .26 * grows * smoothstep(0., .5, uWorn - when) * (.4 + h * 8. * (1. - h))) * (.75 + .6 * noise(at * 23. + id)); }
bool leather(vec2 at, float r, float e, float seam, float id, float panel, inout vec3 n, vec3 way, out vec3 paint, out float polish, out float burnt) {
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
  if (free > .5) { float near = min(abs(r - .945) * 1.4, min(abs(e - .05), abs(e - .95)) * .8), dash = step(.35, fract((abs(r - .945) * 1.4 < min(abs(e - .05), abs(e - .95)) * .8 ? at.x : at.y) * 17.)); paint = mix(paint, vec3(.25, .19, .12), smoothstep(.007, .003, near) * dash * .7); }
  paint = mix(paint, vec3(.004), burnt); polish = (.16 + .30 * smoothstep(.55, .3, broad)) * (1. - dust);
  vec3 across = normalize(cross(n, vec3(.01, 1., .02))); n = normalize(n + across * (crease - .5) * (.5 + .5 * r * free) + .28 * (crackle - .4) * vec3(fine - .5, .3 * (fine - .5), .5 - fine));
  // The lining, where it swings open.
  if (dot(n, way) < 0.) { n = -n; paint = mix(paint * .5, vec3(.040, .012, .010) * (.6 + .6 * fine), .7 * (1. - burnt)); polish *= .3; }
  return true;
}`,Q=10,K0=`uniform vec4 uBone[${i0*3}];
uniform float uGore;
uniform float uWhole;
vec3 onBone(vec3 p, int b) { b *= 3; vec4 q = vec4(p, 1.); return vec3(dot(uBone[b], q), dot(uBone[b + 1], q), dot(uBone[b + 2], q)); }
uniform float uBuilt;
uniform vec3 uScrap;
/** While he is put together, every part comes flying from the wreckage in its own time: see scene/heist/build.ts. */
vec3 joined(vec3 p, int b, float when) {
  if (uBuilt > 1.5) return onBone(p, b); float k = clamp((uBuilt - when) / .14, 0., 1.); if (k <= 0.) return vec3(0., -9., 0.); float far = 1. - k * k * (3. - 2. * k), c = cos(far * 4.), s = sin(far * 4.); p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  return max(vec3(-99., .05, -99.), onBone(p, b) + far * (uScrap * (.35 + .9 * fract(when * 61.7)) + vec3(sin(when * 97.), .5 + .5 * sin(when * 41.), cos(when * 57.)) * vec3(4.5, 2.2, 4.5)) + vec3(0., 3. * far * k, 0.));
}`,Y=`uniform vec4 uLamp[${Q}];
uniform vec4 uTone[${Q}];
/** Light from the fires, the searchlight and the rest: what falls on a surface, and what shines back off it. */
void lampsOn(vec3 p, vec3 n, vec3 way, float sharp, out vec3 fall, out vec3 shine) {
  fall = shine = vec3(0.); vec3 r = reflect(-way, n);
  for (int i = 0; i < ${Q}; i++) {
    vec3 to = uLamp[i].xyz - p; float reach = uLamp[i].w, d2 = dot(to, to); if (reach <= 0. || d2 > reach * reach) continue;
    float fade = 1. - d2 / (reach * reach); vec3 dir = to * inversesqrt(d2 + .01), c = uTone[i].rgb * fade * fade / (1. + d2 * uTone[i].a);
    fall += c * (.06 + .94 * max(0., dot(n, dir) * .85 + .15)); shine += c * pow(max(0., dot(r, dir)), sharp);
  }
}`,y0=`${K0}
${j0}
uniform float uWorn;
bool isCloth(vec4 look) { return uWorn >= 0. && look.x > 6.5 && look.x < 7.5; }
vec3 hung(vec3 p, vec4 look, float soft, inout vec3 n) {
  if (look.z > 19.5) return sheet(p, look.z > 20.5, n); int b = int(look.z + .5) * 3, c = int(look.y + .5); vec4 q = vec4(n, 0.); vec3 at = onBone(p, b / 3), first = vec3(dot(uBone[b], q), dot(uBone[b + 1], q), dot(uBone[b + 2], q)); n = first; if (soft <= 0.) return at;
  vec3 two = onBone(p + vec3(0., c == 0 ? .24 : .76, 0.), c); c *= 3; n = normalize(mix(first, vec3(dot(uBone[c], q), dot(uBone[c + 1], q), dot(uBone[c + 2], q)), soft)); return mix(at, two, soft);
}`,ge=n0(`${y0}
out vec3 vLocal;`,`
  if (isCloth(aLook)) { p = hung(p, aLook, aColour.a, n); vLocal = vec3(aUV, aLook.y); vOwn = vec4(2., 0., 0., 0.); } else {
  int b = int(aLook.z + .5); vLocal = p + float(b) * 3.7; vec4 q = vec4(n, 0.);
  // The last joint carries what is there only for a while: a door in his hand, or what is left at the shoulder.
  if (b == ${i0-1} && uWhole < .5) p = vec3(0., -9., 0.); else p = joined(p, b, aLook.y);
  n = vec3(dot(uBone[b * 3], q), dot(uBone[b * 3 + 1], q), dot(uBone[b * 3 + 2], q)); vOwn = vec4(2., 0., 0., 0.); }`),we=`${_}${Z}${Y}${I0}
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
  if (uMirror < 0.) way = normalize(vec3(uEye.x, -uEye.y, uEye.z) - p);
  float broad = noise(q.xy * 3.1 + q.z * 2.3), fine = noise(q.zy * 13. + q.x * 9.) * .6 + noise(q.xz * 29. + q.y * 17.) * .4, polish = .55;
  bool cloth = kind == 7. && uWorn >= 0.; float burnt = 0.;
  if (cloth) { if (!leather(vUV, vColour.r, vColour.g, vColour.b, vLook.y, wear, n, way, paint, polish, burnt)) discard; q = vec3(vUV * 1.4, vLook.y + wear * 3.); }
  else if (kind == 6.) {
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
  float red = uGore * (cloth ? smoothstep(.50, .74, noise(q.xy * 2.3 + q.z * 9. + 31.) * .55 + noise(q.xy * 15. + 5.) * .30 + noise(q.xy * 47.) * .15) : smoothstep(.60, .66, noise(q.xy * 6.3 + 31.) * .55 + noise(q.zy * 17.) * .45)) * step(.1, uGore); if (kind != 6.) { paint = mix(paint, cloth ? vec3(.046, .003, .003) : vec3(.10, .002, .003), red * .9); polish = mix(polish, cloth ? .5 : 1.1, red); }
  // Nothing here is smooth: hammered metal, wrinkled skin and wet muscle all break up the light.
  if (kind != 6. && !cloth) { float deep = kind == 8. ? .42 : .15; n = normalize(n + deep * (vec3(noise(q.zy * 11. + q.x * 7.), noise(q.xz * 11. + q.y * 7. + 9.), noise(q.xy * 11. + q.z * 7. + 23.)) - .5)); }
  vec3 fall, shine; lampsOn(p, n, way, kind == 8. ? 60. : 26., fall, shine);
  float sky = .42 + .58 * n.y, low = mix(.62, 1., smoothstep(.0, 2.2, p.y));
  vec3 light = fall + gathered(p, n) * .75 + uSkyColour * (.55 + sky) + uSunColour * sunlight(p, n) + uFlash * vec3(1.5, 1.7, 2.2) * sky;
  // A little more light than the street has, or they are lost among the wreckage when seen from high up.
  light += vec3(.30, .33, .40) * uNight * (.6 + .4 * n.y);
  vec3 colour = paint * light * low + shine * polish * mix(vec3(1.), paint * 2.5, .35) * .85;
  vec3 r = reflect(-way, n); float edge = facing(max(0., dot(way, n)), 3.5);
  colour += (uSkyColour * .6 + highLight(p.xz + r.xz * 7., 2.4) * .34 + lowLight(p.xz + r.xz * 3., 2.) * .22) * polish * (kind == 8. ? .05 + .5 * edge : .10 + .75 * edge);
  // The searchlight behind them draws a cold line round them, so that they stand out from the wreckage.
  if (uMirror > 0.) colour += vec3(.40, .62, 1.) * facing(max(0., dot(way, n)), 3.4) * (.3 + .7 * max(0., n.y)) * .30 * uNight;
  finalColor = vec4(min(throughAir(colour + glow, p, gl_FragCoord.xy), vec3(24.)), 1.);
}`,ye=`#version 300 es
precision highp float;
in vec3 aPosition;
in vec3 aNormal;
in vec4 aColour;
in vec4 aLook;
${y0}
uniform vec4 uField;
uniform vec3 uFrom;
void main() {
  int b = int(aLook.z + .5); vec3 n = aNormal, p = isCloth(aLook) ? hung(aPosition, aLook, aColour.a, n) : b == ${i0-1} && uWhole < .5 ? vec3(0., -1., 0.) : joined(aPosition, b, aLook.y); p.y = clamp(p.y, 0., uFrom.y * .8);
  vec2 on = uFrom.xz + (p.xz - uFrom.xz) * uFrom.y / (uFrom.y - p.y); gl_Position = vec4((on - uField.xy) / uField.z, 0., 1.);
}`,ke=`#version 300 es
precision highp float;
uniform vec3 uFrom;
uniform vec4 uField;
out vec4 finalColor;
void main() { finalColor = uField.w < .5 ? vec4(1., 0., 0., 1.) : vec4(0., 1., 0., 1.); }`,be=`${_}
in vec2 aPosition;
uniform vec4 uField;
out vec2 vUV;
out vec3 vPlace;
void main() { vUV = aPosition * .5 + .5; vPlace = vec3(uField.x + aPosition.x * uField.z, .012, uField.y + aPosition.y * uField.z); gl_Position = uCamera * vec4(vPlace, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00005 * gl_Position.w; }`,xe=`#version 300 es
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
}`,ze=`${_}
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
}`,qe=`${_}${Z}${Y}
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
}`,Le=n0(`in vec4 iPlace;
in vec4 iHabit;
out vec3 vLocal;`,`
  // iPlace: where and how large. iHabit: what it is, how far it has turned, seed, and how hot it still is.
  float seed = iHabit.z; if (abs(aLook.z - iHabit.x) > .5) p = vec3(0., -9., 0.); else {
    vec3 axis = normalize(vec3(hash(seed + 1.) - .5, .35 * hash(seed + 2.), hash(seed + 3.) - .5) + 1e-3); float c = cos(iHabit.y), s = sin(iHabit.y), k = hash(seed + 5.) * 6.28;
    vLocal = p + seed; turnBy(p, k); turnBy(n, k); p = p * c + cross(axis, p) * s + axis * dot(axis, p) * (1. - c); n = n * c + cross(axis, n) * s + axis * dot(axis, n) * (1. - c); p = p * iPlace.w + iPlace.xyz; p.y = max(p.y, .015); }
  float who = floor(seed / 100.), h = hash(who); vec3 coat = h < .3 ? vec3(.03, .05, .11) : h < .55 ? vec3(.28, .20, .11) : h < .8 ? vec3(.34, .30, .24) : vec3(.05, .16, .13);
  if (aLook.w > 10.5 && aLook.w < 11.5) vColour.rgb = coat; if (iHabit.x < 1.5 && iHabit.x > .5) vColour.rgb = hash(seed) < .4 ? vec3(.012, .05, .26) : hash(seed) < .6 ? vec3(.5) : vec3(.10, .10, .11);
  vOwn = vec4(2., iHabit.w, iHabit.x, 0.);`),Ce=`${_}${Z}${Y}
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
  if (vOwn.z > ${q.arm}. - .5 && vOwn.z < ${q.head}. + .5) { soaked = extra > 11.5 ? 1. : smoothstep(.45, .6, noise(vLocal.xy * 6.) * .6 + noise(vLocal.zy * 15.) * .4); paint = mix(paint, vec3(.24, .004, .006), soaked); polish = soaked; }
  else if (vOwn.z > ${q.glass}. - .5 && vOwn.z < ${q.glass}. + .5) { polish = 2.; paint = vec3(.05, .08, .09); } else paint *= (vOwn.z < .5 ? .34 : .75) * (.6 + .7 * noise(vLocal.xz * 9. + vLocal.y * 5.));
  lampsOn(p, n, way, 30., fall, shine); vec3 light = fall + gathered(p, n) + uSkyColour * (.6 + .5 * n.y) + uSunColour * sunlight(p, n);
  finalColor = vec4(throughAir(paint * light + shine * polish + vec3(4., 1.1, .2) * vOwn.y, p, gl_FragCoord.xy), 1.);
}`,Pe=`${_}
in vec2 vAt;
flat in float vSide;
out vec4 finalColor;
void main() { float a = 1. - smoothstep(.55, 1., length(vAt)); vec3 c = vSide < .5 ? vec3(.20, .003, .005) : vec3(.012, .013, .016); vec3 lit = c * (.55 + uSkyColour * 3.) + vec3(.16) * smoothstep(.35, .0, length(vAt - vec2(.2, -.35))); finalColor = vec4(lit * a, a) * .95; }`,v0=150,me=(e,o)=>o>G?W0(e,o):o<.5||o>K-.5||Math.abs(o-1-e)<.5;function Ae(){const e=X(),o=(a,n,i=8421504,s=-1)=>e.use({kind:n===c.light?M.lamp:M.plain,glow:n===c.light?6:0,colour:i,sway:a,extra:n,seed:s+1});G0(e,o),J0(e,o);for(const a of[-1,1])Z0(e,o,a),X0(e,o,a);return Y0(e,o),D0(e,o),e.build()}const c0=[g.captain,g.scientist,g.leader,g.lady];function G0(e,o){const{hips:a,chest:n}=$;o(a,c.trousers),t(e,[0,.02,0],[.2,.22,.3],{cut:.34,top:[.96,1.04]}),o(a,c.fixed,1183501),t(e,[0,.11,0],[.215,.045,.32],{cut:.34}),o(n,c.coat),t(e,[0,.1,0],[.21,.24,.32],{cut:.36,top:[1.08,1.16]}),t(e,[.005,.29,0],[.235,.2,.385],{cut:.36,top:[.72,.86],shift:[-.01,0]}),o(n,c.skin),u(e,[0,.36,0],[.012,.45,0],.055,.05,8),o(n,c.raw),u(e,[.01,.43,0],[.012,.458,0],.046,.036,8);for(const i of[-1,1])u(e,[0,.35,i*.16],[0,.345,i*.206],.05,.042,8);o(a,c.raw);for(const i of[-1,1])u(e,[0,-.03,i*.095],[0,-.1,i*.095],.07,.055,8);for(const i of[g.officer,g.gunman]){o(n,c.vest,0,i),t(e,[.002,.2,0],[.27,.34,.37],{cut:.3,top:[.86,.84]});for(const s of[-.1,0,.1])t(e,[.145,.09,s],[.05,.1,.08],{cut:.2});o(n,c.fixed,658189,i),t(e,[.13,.28,.11],[.045,.1,.05],{cut:.2}),t(e,[-.14,.22,0],[.03,.2,.26],{cut:.3})}for(const i of[g.officer,g.captain])o(n,c.fixed,13214282,i),t(e,[i===g.officer?.142:.125,.3,-.1],[.02,.06,.05],{cut:.4});o(n,c.fixed,12106948,g.officer),t(e,[-.158,.32,0],[.012,.05,.22]);for(const i of c0)o(n,c.coat,0,i),t(e,[-.004,.19,0],[.25,.4,.4],{cut:.34,top:[.86,.86]}),o(a,c.coat,0,i),t(e,[-.012,0,0],[.27,.32,.39],{cut:.34,top:[.9,.96]}),t(e,[-.1,-.27,0],[.07,.36,.34],{cut:.3,top:[1,.96]}),i!==g.lady&&(o(n,c.fixed,i===g.scientist?4153208:12170408,i),t(e,[.128,.26,0],[.012,.2,.07],{tilt:[-.12,0,0]}));o(n,c.coat,0,g.cleaner),t(e,[0,.19,0],[.26,.36,.385],{cut:.34,top:[.9,.86]}),o(n,c.light,15265984,g.cleaner);for(const i of[-.11,.11])t(e,[0,.2,i],[.268,.34,.035],{cut:.3,top:[.9,.9]})}function J0(e,o){const a=$.head,{captain:n,gunman:i,leader:s,lady:f}=g;o(a,c.skin),e.turned([.012,0,0],[[.03,0],[.07,.015],[.086,.07],[.092,.13],[.08,.19],[.04,.222],[.004,.23]],12,.86),t(e,[.098,.1,0],[.035,.05,.03],{cut:.3,top:[.6,.7]}),t(e,[.07,.035,0],[.06,.05,.07],{cut:.4});for(const r of[-1,1])o(a,c.skin),t(e,[.005,.1,r*.082],[.04,.055,.02],{cut:.4}),o(a,c.fixed,394501),t(e,[.092,.125,r*.034],[.012,.014,.026],{cut:.3}),o(a,c.hair),t(e,[.093,.143,r*.034],[.012,.01,.034]);o(a,c.mouth,3806482),t(e,[.099,.055,0],[.008,.012,.045]),o(a,c.raw),u(e,[0,-.012,0],[.004,.012,0],.04,.044,8),o(a,c.hair,0,n),e.turned([-.012,.06,0],[[.092,0],[.1,.05],[.1,.1]],12,.9),o(a,c.fixed,1054764,n),e.turned([-.004,.15,0],[[.1,0],[.125,.03],[.12,.062],[.01,.075]],14,.95),t(e,[.115,.152,0],[.08,.014,.16],{cut:.45,tilt:[.2,0,0]}),o(a,c.fixed,13214282,n),t(e,[.122,.18,0],[.012,.035,.04],{cut:.4}),o(a,c.hair,0,n),t(e,[.1,.073,0],[.022,.018,.07],{cut:.3}),o(a,c.fixed,723725,i),e.turned([.004,-.01,0],[[.05,-.03],[.084,.02],[.097,.07],[.095,.108]],12,.88),e.turned([.002,.13,0],[[.1,0],[.1,.04],[.07,.092],[.004,.108]],12,.88),o(a,c.hair,0,s),e.turned([-.02,.05,0],[[.08,0],[.092,.06],[.088,.1]],12,.9),t(e,[.085,.02,0],[.04,.06,.07],{cut:.4}),o(a,c.raw,0,s),t(e,[.094,.1,.05],[.01,.1,.012],{tilt:[0,0,.25]}),o(a,c.fixed,13157565,f),e.turned([-.014,.07,0],[[.1,0],[.112,.06],[.09,.13],[.03,.16]],12,.95),e.turned([-.085,.14,0],[[.02,-.03],[.05,0],[.045,.05],[.01,.07]],10),o(a,c.fixed,9249846,f),e.turned([-.004,.16,0],[[.14,0],[.13,.012],[.09,.03],[.07,.07],[.01,.078]],12,.95);for(const r of[-1,1])o(a,c.fixed,1381914,f),t(e,[.104,.124,r*.036],[.01,.036,.05],{cut:.4})}function Z0(e,o,a){const n=a>0,i=n?$.upperR:$.upperL,s=i+1,f=i+2;o(i,c.coat),e.turned([0,0,0],[[.02,.055],[.062,.025],[.066,-.03],[.055,-.15],[.047,-.29]].reverse(),9),o(i,c.raw),u(e,[0,-.24,0],[0,-.297,0],.038,.034,7),o(s,c.coat),e.turned([0,0,0],[[.034,-.235],[.046,-.12],[.05,-.02],[.044,.03]],9),o(s,c.raw),u(e,[0,-.2,0],[0,-.262,0],.028,.024,7),o(f,c.skin),e.turned([0,0,0],[[.02,-.03],[.029,0],[.03,.05]],8),t(e,[.006,-.045,0],[.05,.075,.078],{cut:.35}),t(e,[.024,-.09,0],[.045,.05,.07],{cut:.35,tilt:[.5,0,0]}),t(e,[.034,-.035,a*-.036],[.05,.022,.024],{cut:.4});for(const r of[...c0,g.cleaner])o(i,c.coat,0,r),u(e,[0,.03,0],[0,-.27,0],.072,.056,8),o(s,c.coat,0,r),u(e,[0,.02,0],[0,-.215,0],.056,.046,8);for(const r of[g.officer,g.gunman])o(s,c.fixed,789776,r),t(e,[-.03,-.01,0],[.05,.1,.085],{cut:.3}),o(f,c.fixed,789776,r),t(e,[.004,-.043,0],[.056,.07,.084],{cut:.35})}function X0(e,o,a){const n=a>0?$.thighR:$.thighL,i=n+1,s=n+2;o(n,c.trousers),e.turned([0,0,0],[[.056,-.43],[.064,-.3],[.082,-.1],[.08,.02],[.05,.07]],9),o(n,c.raw),u(e,[0,-.36,0],[0,-.445,0],.046,.04,7);for(const f of c0)o(n,c.coat,0,f),t(e,[-.006,-.17,a*.014],[.2,.4,.2],{cut:.38,top:[.92,.92]});o(i,c.trousers),e.turned([-.004,0,0],[[.05,-.39],[.058,-.25],[.06,-.12],[.055,.02],[.03,.045]],9),o(i,c.raw),u(e,[0,-.34,0],[0,-.41,0],.036,.03,7),o(s,c.boots),t(e,[.045,-.035,0],[.25,.075,.092],{cut:.35,top:[.72,.84],shift:[-.03,0]}),t(e,[-.012,.03,0],[.1,.11,.092],{cut:.35});for(const f of[g.officer,g.gunman])o(i,c.fixed,789776,f),t(e,[.034,-.02,0],[.06,.13,.1],{cut:.35})}function Y0(e,o){const a=$.handR,n=(i,s,f=c.fixed)=>o(a,f,s,K+i-1);n(S.pistol,1447964),t(e,[.045,-.14,0],[.04,.2,.03],{cut:.2}),t(e,[0,-.075,0],[.11,.045,.028],{cut:.2}),n(S.rifle,1447964),t(e,[.05,-.22,0],[.075,.46,.05],{cut:.2}),u(e,[.06,-.42,0],[.06,-.72,0],.016,.014,6),t(e,[.045,.16,0],[.09,.26,.04],{cut:.2,top:[1.4,1]}),t(e,[-.035,-.2,0],[.14,.06,.032],{cut:.2,tilt:[.2,0,0]}),u(e,[.11,-.12,0],[.11,-.28,0],.02,.02,6),n(S.phone,723982),t(e,[.02,-.1,0],[.012,.15,.08],{cut:.1}),n(S.phone,12572927,c.light),t(e,[.011,-.1,0],[.006,.13,.068]),n(S.megaphone,14210248),e.turned([.05,-.08,0],[[.13,-.3],[.085,-.2],[.045,-.06],[.04,.1]],12),n(S.megaphone,10493984),e.turned([.05,-.08,0],[[.138,-.31],[.134,-.28]],12),n(S.mop,10254922),u(e,[.03,.7,0],[.03,-.78,0],.014,.014,6),n(S.mop,12104356),t(e,[.03,-.84,0],[.2,.14,.28],{cut:.4,top:[.3,.3]}),n(S.case,1053206),t(e,[0,-.24,0],[.42,.28,.13],{cut:.2}),n(S.case,5068124),t(e,[0,-.24,0],[.43,.03,.135],{cut:.2}),n(S.case,10477823,c.light),t(e,[.1,-.18,.066],[.05,.02,.01]),n(S.bucket,12100124),e.turned([0,-.36,0],[[.1,0],[.13,.24],[.12,.24],[.1,.05]],12),n(S.bucket,5593180),u(e,[0,-.12,-.12],[0,-.05,0],.006,.006,5),u(e,[0,-.12,.12],[0,-.05,0],.006,.006,5)}const Q0=n0(`in vec4 iPlace;
in vec4 iHabit;
uniform sampler2D uJoints;
out vec3 vLocal;
flat out float vRole;
flat out float vRed;`,`
  // iPlace: which row of joints, seed, outfit, what they hold. iHabit: how much blood is on them, what only some have, which cloth, and how far the mouth is open.
  float seed = iPlace.y, worn = iPlace.z, holds = iPlace.w, only = aLook.y, role = aLook.w; int b = int(aLook.z + .5) * 3, row = int(iPlace.x + .5);
  if (only > ${G}.5 ? mod(floor(iHabit.y / exp2(only - ${G+1}.) + .001), 2.) < .5 : only > .5 && only < ${K}. - .5 ? abs(only - 1. - worn) > .5 : only > ${K}. - .5 && abs(only - ${K}. - holds) > .5) p = vec3(0., -9., 0.); else {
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
  vRole = role; vRed = iHabit.x; vOwn = vec4(2., 0., 0., 0.); vLook.z = 0.;`),ee=`${_}${Z}${Y}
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
}`,Se={vertex:Q0,fragment:ee},Me=(e,o,a)=>{const{has:n,cloth:i}=R0(o);return[e,o.seed%997,o.outfit??0,o.holds??0,o.blood??0,n,i,E0(o,a)]};function He(){const e=H0*3,o=new Float32Array(e*4*v0),a=new S0({resource:o,width:e,height:v0,format:"rgba32float",scaleMode:"nearest",autoGenerateMipmaps:!1,alphaMode:"no-premultiply-alpha"});return{source:a,put:(n,i)=>M0(i,o,n*e*4),send:()=>a.update()}}const B=2368799,E=3420970,N=4341813,O=8223346,T=1052947,r0=11039770,l0=5977120,h=e=>({kind:M.gloss,colour:e,extra:3}),z=e=>({kind:M.plain,colour:e}),D=(e,o,a=18)=>({kind:M.lamp,colour:e,glow:o,extra:a}),H=[-1,1],k0=[2.72,-1.55,-3];function $e({doors:e=!1,hatch:o=!1}={}){const a=X();return oe(a),te(a),ae(a),ne(a,e),ie(a,o),se(a,e),a.build()}function oe(e){e.use(z(T)),t(e,[-.2,.88,0],[7.6,.42,1.7],{cut:.1});for(const o of k0)for(const a of H){e.use(z(789518)),u(e,[o,.6,a*.86],[o,.6,a*1.32],.6,.57,14);for(let n=0;n<9;n++){const i=n/9*Math.PI*2;t(e,[o+Math.cos(i)*.59,.6+Math.sin(i)*.59,a*1.09],[.16,.06,.42],{tilt:[i+Math.PI/2,0,0]})}e.use(h(5526092)),u(e,[o,.6,a*1.3],[o,.6,a*1.36],.33,.27,10),e.use(h(l0)),u(e,[o,.6,a*1.35],[o,.6,a*1.5],.12,.03,6)}e.use(h(B));for(const o of H)t(e,[.55,.78,o*1.08],[2.5,.55,.3],{cut:.2}),e.use(z(2826262)),u(e,[-.35,.78,o*1.28],[1.45,.78,o*1.28],.2,.2,8),e.use(h(B))}function te(e){e.use(h(B)),t(e,[2.55,1.42,0],[2.6,.95,2.36],{cut:.16}),e.use(h(E)),t(e,[3.2,1.82,0],[1.3,.34,2.1],{cut:.2,top:[.8,.86],shift:[-.1,0],tilt:[-.12,0,0]}),t(e,[2,2.33,0],[1.75,1.1,2.3],{cut:.16,top:[.66,.84],shift:[-.2,0]}),e.use(h(N)),t(e,[2.72,2.4,0],[.1,.82,1.96],{cut:.3,top:[1,.88],tilt:[.36,0,0]}),e.use(z(328966)),t(e,[2.8,2.5,0],[.09,.17,1.72],{tilt:[.36,0,0]}),e.use(D(16734750,.9));for(const o of H)t(e,[2.83,2.48,o*.43],[.06,.05,.6],{tilt:[.36,0,0]});e.use(h(O));for(const o of[-.86,-.29,.29,.86])u(e,[3.02,2.02,o],[2.62,2.86,o*.9],.035,.03,6);for(const o of H)e.use(h(N)),t(e,[2.02,1.86,o*1.2],[1.02,1.42,.1],{cut:.2,top:[.84,1],shift:[-.1,0],tilt:[0,0,-o*.1]}),e.use(h(E)),t(e,[2.02,1.6,o*1.27],[.78,.62,.07],{cut:.3}),e.use(z(328966)),t(e,[1.98,2.26,o*1.225],[.5,.1,.06],{tilt:[0,0,-o*.1]}),e.use(h(O)),u(e,[1.66,1.98,o*1.3],[1.66,1.74,o*1.32],.025,.025,5),t(e,[2.02,.98,o*1.3],[.7,.06,.26]),e.use(h(E)),t(e,[2.72,1.32,o*1.2],[1.62,.1,.34],{cut:.3}),t(e,[3.5,1.08,o*1.2],[.1,.56,.34],{tilt:[.35,0,0]}),t(e,[1.96,1.1,o*1.2],[.1,.5,.34],{tilt:[-.4,0,0]}),e.use(z(T)),t(e,[3.78,1.5,o*.82],[.2,.32,.42],{cut:.3}),e.use(D(16769712,10,20)),t(e,[3.89,1.5,o*.82],[.04,.13,.3]),e.use(h(l0)),u(e,[1.02,1.9,o*1.16],[1.02,3.36,o*1.1],.1,.09,8),e.use(z(328966)),u(e,[1.02,3.34,o*1.1],[.9,3.56,o*1.1],.1,.11,8);e.use(z(T)),t(e,[2.1,2.98,0],[.16,.1,1.8]);for(const[o,a]of[-.66,-.22,.22,.66].entries())e.use(z(T)),u(e,[2.08,3.12,a],[2.24,3.12,a],.13,.15,8),e.use(o===2?z(657932):D(16773328,11,20)),u(e,[2.24,3.12,a],[2.26,3.12,a],.11,.11,8)}function ae(e){for(const o of H){const a=(n,i,s=0)=>[4-n*.42+s,i,o*n];e.use(h(B)),t(e,a(.66,.92,-.06),[.2,1.12,1.42],{cut:.2,tilt:[.16,o*.4,0]}),e.use(h(E)),t(e,a(.66,1.2,.02),[.12,.42,1.3],{cut:.3,tilt:[.16,o*.4,0]}),e.use(h(r0));for(const n of[.26,.7,1.14])t(e,a(n,.82,.05),[.1,.5,.19],{tilt:[.16,o*.4,.5*o]});e.use(h(O)),t(e,a(.66,.42,.02),[.16,.16,1.46],{cut:.2,tilt:[.1,o*.4,0]});for(const n of[.2,.52,.84,1.16])u(e,a(n,.46,0),a(n,.4,.3),.085,.012,6);e.use(z(T)),u(e,[2.9,.82,o*.62],[3.78,.82,o*.62],.1,.1,7),u(e,[2.9,1.2,o*.8],[3.8,1.12,o*.8],.07,.07,7)}e.use(h(O)),t(e,[4.02,.92,0],[.14,1.2,.16],{cut:.4})}function ne(e,o){const a=o?-2:-3.95,n=1.3-a;if(e.use(h(B)),t(e,[a+n/2,1.98,0],[n,1.76,2.2],{cut:.06,top:[1,.92]}),o){t(e,[-2.98,1.16,0],[2,.22,2.3]),t(e,[-2.98,2.92,0],[2,.16,2.1]);for(const i of H)t(e,[-2.98,2.02,i*1.06],[2,1.72,.1],{tilt:[0,0,-i*.05]}),e.use(z(3812380)),t(e,[-2.9,1.58,i*.84],[1.7,.1,.36]),e.use(h(B));e.use(D(16754002,3.2)),t(e,[-2.7,2.8,0],[.9,.05,.3]),e.use(D(16754002,.42)),t(e,[-2.03,2,0],[.05,.9,1.5])}for(const i of H){for(let s=0;s<4;s++){const f=.72-s*1.28;e.use(h(s%2?N:E)),t(e,[f,1.62+s%2*.05,i*(1.22+s%2*.035)],[1.34,.92,.11],{cut:.3,top:[.96,1],tilt:[.02*(s-1.5),0,-i*.05]}),e.use(h(O));for(const r of[-.5,.5])for(const y of[1.3,1.92])u(e,[f+r,y,i*1.27],[f+r,y,i*1.33],.04,.03,6)}for(let s=0;s<3;s++){const f=.48-s*1.62;e.use(h(s%2?E:N)),t(e,[f,2.5,i*1.13],[1.56,.8,.12],{cut:.3,tilt:[0,0,-i*.16]}),e.use(z(328966)),t(e,[f,2.56,i*1.19],[.62,.11,.08],{tilt:[0,0,-i*.16]}),e.use(h(O)),t(e,[f,2.68,i*1.17],[.76,.05,.14],{tilt:[0,0,-i*.16]})}e.use(h(E));for(const s of k0.slice(1))t(e,[s,.98,i*1.36],[1.28,.46,.07],{cut:.3,top:[.86,1],tilt:[0,0,i*.16]});e.use(h(B)),t(e,[-.55,1.04,i*1.3],[.62,.36,.1],{cut:.3}),e.use(h(r0)),t(e,[-3.84,1.62,i*1.31],[.16,.84,.05]),e.use(z(10196874));for(let s=0;s<7;s++)t(e,[.98-s*.085,1.78,i*1.315],[.02,.2,.015],{tilt:[s%5===4?.9:.06,0,-i*.05]});e.use(z(3420975)),T0(e,[[.7,1.2,i*1.34],[.2,.98,i*1.37],[-.35,1.2,i*1.34]],.03)}e.use(z(789518)),u(e,[-2.55,1.72,1.32],[-2.55,1.72,1.56],.42,.4,12),e.use(h(l0)),u(e,[-2.55,1.72,1.54],[-2.55,1.72,1.59],.2,.18,8)}function ie(e,o){e.use(h(E)),t(e,[.68,3,0],[1.2,.16,1.94],{cut:.16}),t(e,[-2.55,3,0],[2.7,.16,1.94],{cut:.1});for(const a of H)t(e,[-.6,3,a*.8],[1.4,.16,.34],{cut:.16});e.use(h(N));for(const a of H)t(e,[-.6,3.12,a*.56],[1.24,.16,.12],{cut:.2}),t(e,[-.6+a*.56,3.12,0],[.12,.16,1],{cut:.2});e.use(z(197380)),t(e,[-.6,2.95,0],[1.1,.06,1.1]);for(const a of H)e.use(h(N)),o?t(e,[-.6,3.44,a*.7],[1,.56,.08],{cut:.3,tilt:[0,0,a*.34]}):(t(e,[-.6,3.2,a*.26],[1.06,.08,.5],{cut:.16}),e.use(h(O)),u(e,[-.8,3.27,a*.3],[-.4,3.27,a*.3],.025,.025,5));e.use(z(T));for(const a of H){u(e,[-1.6,3.32,a*.9],[-3.8,3.32,a*.9],.03,.03,5);for(const n of[-1.6,-2.7,-3.8])u(e,[n,3.06,a*.92],[n,3.32,a*.9],.03,.03,5)}e.use(h(4860444)),t(e,[-3.4,3.3,-.45],[.3,.44,.5],{cut:.2}),t(e,[-3,3.3,-.45],[.3,.44,.5],{cut:.2}),e.use(z(3814950)),t(e,[-2.5,3.28,.3],[1.1,.38,.8],{cut:.1,tilt:[0,.12,0]}),e.use(z(T)),u(e,[-3.85,3.1,.6],[-3.95,4.5,.62],.018,.008,4)}function se(e,o){for(const a of H){const n=o?1.9:0,i=Math.cos(n),s=Math.sin(n),f=(r,y,k=0)=>{const d=r-1.1;return[-4-d*-s-k*i,y,a*(1.1+d*i+k*s)]};e.use(h(N)),t(e,f(.55,2),[.12,1.62,1.06],{cut:.3,tilt:[0,a*n,0]}),e.use(h(O));for(const r of[1.55,2.12])t(e,f(.55,r,.08),[.07,.1,.98],{tilt:[0,a*n,0]});e.use(z(328966)),t(e,f(.55,2.46,.06),[.06,.1,.5],{tilt:[0,a*n,0]}),e.use(h(O)),u(e,[-4.02,1.3,a*1.12],[-4.02,2.8,a*1.12],.04,.04,6),e.use(D(16718866,5,21)),t(e,[-4.06,1,a*.98],[.06,.14,.3])}e.use(h(r0)),t(e,[-4.06,.74,0],[.14,.16,2.3],{cut:.3}),e.use(h(B)),t(e,[-4,1.04,0],[.12,.36,1.6])}const ce=2894370,re=1320527,le=8751503,ue=9724943;function Fe(){const e=X(),o=p0(0),a=n=>({...o.steel(n),extra:3});e.use(a(2369066)),t(e,[0,.75,0],[8.2,.4,2.3],{cut:.1}),e.use(a(ce)),t(e,[2.9,1.75,0],[2.3,1.9,2.7],{cut:.2,top:[.72,.86],shift:[-.2,0]});for(const n of[-1,1])t(e,[-1.5,1.7,n*1.75],[5.2,1.7,.14],{cut:.2,tilt:[0,0,n*.52]}),t(e,[-3.4+n*.3,2.4,n*.9],[1.5,1.1,.12],{cut:.3,tilt:[.7,n*.7,0]});t(e,[-4.3,1.1,.2],[.16,1.2,2.2],{cut:.2,tilt:[-.9,0,0]}),e.use(a(5913616)),t(e,[3.95,1.05,0],[.3,.5,2.6],{cut:.3}),e.use(a(1513498));for(let n=0;n<4;n++)t(e,[-3+n*1.1,1.2,(n%2-.5)*.9],[.8,.5,.7],{tilt:[n*.7,n,.4]});e.use({kind:M.plain,colour:855312});for(const n of[-3,-1.8,2.8])for(const i of[-1,1])u(e,[n,.55,i*.95],[n,.55,i*1.4],.55,.55,12);return _0(e.build(),[-1.5,2.2,0],.7,1.8,5)}function Oe(){const e=X(),o=(i,s,f=0)=>e.use({kind:M.plain,colour:s,sway:i,extra:f}),a=10121045,n=7997962;o(q.rubble,5591887),t(e,[0,0,0],[.34,.22,.28],{cut:.34,top:[.6,.8],shift:[.05,.02]}),o(q.plate,7829367),t(e,[0,0,0],[.75,.05,.5],{cut:.3,top:[.9,.9]}),t(e,[.3,.1,.05],[.3,.05,.4],{cut:.3,tilt:[.7,.3,0]}),o(q.arm,a,11),u(e,[-.3,0,0],[.02,0,0],.075,.065,7),u(e,[.02,0,0],[.26,0,.1],.065,.05,7),o(q.arm,a,10),t(e,[.33,0,.13],[.13,.07,.1]),o(q.arm,n,12),u(e,[-.36,0,0],[-.29,0,0],.05,.077,7),o(q.leg,1843241),u(e,[-.42,0,0],[0,0,0],.1,.08,7),u(e,[0,0,0],[.36,0,.12],.08,.06,7),o(q.leg,1315863),t(e,[.41,.05,.14],[.12,.26,.12]),o(q.leg,n,12),u(e,[-.5,0,0],[-.41,0,0],.06,.102,7),o(q.body,a,11),t(e,[0,0,0],[.28,.58,.44],{cut:.3,top:[.95,1.1]}),o(q.body,n,12),t(e,[0,-.32,0],[.24,.1,.36],{cut:.35}),t(e,[0,.3,.02],[.16,.08,.3],{cut:.35});for(const i of[-1,0,1])u(e,[i*.05,-.34,i*.08],[i*.1,-.52,i*.14],.035,.02,5);return o(q.head,a,10).turned([0,-.12,0],[[.05,0],[.1,.05],[.115,.14],[.1,.22],[.02,.27]],9),o(q.head,1380364,10).turned([-.015,-.03,0],[[.12,0],[.13,.08],[.1,.17],[.01,.2]],9),o(q.head,n,12).turned([0,-.17,0],[[.02,0],[.07,.03],[.05,.08]],8),o(q.glass,10070698),t(e,[0,0,0],[.12,.015,.08],{cut:.3,top:[.6,.5]}),o(q.wheel,855312),u(e,[0,-.1,0],[0,.1,0],.33,.33,12),o(q.wheel,5001816),u(e,[0,-.11,0],[0,.11,0],.17,.17,8),e.build()}function Re(e){const o=p0($0.held);e.use(o.steel(re,.8)),t(e,[.1,0,0],[.13,1.05,1.5],{cut:.3,top:[1,.9]}),e.use(o.steel(le,.7)),t(e,[.18,.06,0],[.03,.34,1.36],{cut:.1}),e.use(o.steel(ue,.6)),t(e,[.2,-.2,0],[.02,.07,1.36],{cut:.1}),e.use(o.black);for(const a of[-.66,.66])u(e,[.08,.5,a],[.02,1,a*.8],.045,.04,6);u(e,[.02,1,-.53],[.02,1,.53],.04,.04,6)}export{me as A,v0 as F,de as L,pe as P,$e as a,u as b,_0 as c,Se as d,Ae as e,He as f,Oe as g,Pe as h,Le as i,p0 as j,T0 as k,Re as l,Y as m,Q as n,ke as o,t as p,ye as q,xe as r,ze as s,Fe as t,be as u,we as v,Me as w,ge as x,Ce as y,qe as z};
