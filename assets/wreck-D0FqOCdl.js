import{n as W,q as G,u as J,t as Y,v as r0,w as l0,y as u0,x as K,z as f0,B as z,A as V,D as v0,E as h0,F as d0,H as E,O as y,I as S}from"./index-BNWd-TJa.js";import{M as A,s as _,l as U,v as Z,m as I}from"./vertices-DPyibW-a.js";import{B as m,a as p0}from"./view--48mzx91.js";const o0=e=>({steel:(o,t=.5)=>({kind:A.gloss,colour:o,sway:e,extra:t}),cloth:o=>({kind:A.cloth,colour:o,sway:e,extra:.5}),black:{kind:A.plain,colour:1382171,sway:e,extra:.3},flesh:{kind:A.leaf,colour:8153690,sway:e},bone:{kind:A.leaf,colour:11904644,sway:e,extra:1},light:(o,t,n)=>({kind:A.lamp,colour:o,glow:t,sway:e,extra:n})}),D0={eye:1,core:2,hot:3,beacon:4,blue:5};function i(e,o,[t,n,a],{cut:s=.22,top:l=[1,1],shift:d=[0,0],tilt:x=[0,0,0]}={}){const w=Y(u0(x[1]),Y(r0(x[0]),l0(x[2]))),u=Math.min(t,a)*s,v=Math.min(n*.2,u*.7,.07),h=(p,k)=>{const M=-n/2+n*p,q=t/2*(1+(l[0]-1)*p)-k,L=a/2*(1+(l[1]-1)*p)-k,C=Math.min(u,q*.9,L*.9),n0=d[0]*p,a0=d[1]*p;return[[q,-L+C],[q,L-C],[q-C,L],[-q+C,L],[-q,L-C],[-q,-L+C],[-q+C,-L],[q-C,-L]].map(([s0,c0])=>K(o,f0(w,[s0+n0,M,c0+a0])))},g=[h(0,v),h(v/n,0),h(1-v/n,0),h(1,v)];for(let p=0;p<3;p++)for(let k=0;k<8;k++){const M=(k+1)%8,q=g[p],L=g[p+1];e.quad(q[M],q[k],L[k],L[M])}const P=(p,k)=>{for(const[M,q,L,C]of[[0,1,2,7],[7,2,3,6],[6,3,4,5]])k?e.quad(p[C],p[L],p[q],p[M]):e.quad(p[M],p[q],p[L],p[C])};return P(g[3],!0),P(g[0],!1),e}function r(e,o,t,n,a=n,s=8){const l=J(G(t,o)),d=J(W(Math.abs(l[1])>.9?[1,0,0]:[0,1,0],l)),x=W(l,d),w=(h,g)=>Array.from({length:s},(P,p)=>{const k=p/s*Math.PI*2;return K(K(h,d,Math.cos(k)*g),x,Math.sin(k)*g)}),u=w(o,n),v=w(t,a);for(let h=0;h<s;h++){const g=(h+1)%s;if(e.quad(u[h],u[g],v[g],v[h]),h%2===0){const P=(h+2)%s;e.quad(t,v[h],v[g],v[P]).quad(o,u[P],u[g],u[h])}}return e}function w0(e,o,t){for(let n=1;n<o.length;n++)r(e,o[n-1],o[n],t,t,6);return e}function y0({data:e,indices:o},t){const n=[],a=(l,d,x)=>{const w=[[l,d,x],[d,x,l],[x,l,d]].map(([v,h,g])=>({p:v,q:h,r:g,d:Math.hypot(v[0]-h[0],v[1]-h[1],v[2]-h[2])})).sort((v,h)=>h.d-v.d)[0];if(w.d<=t){n.push([...l],[...d],[...x]);return}const u=w.p.map((v,h)=>h<12?(v+w.q[h])/2:v);a(w.p,u,w.r),a(u,w.q,w.r)},s=l=>Array.from(e.subarray(o[l]*16,o[l]*16+16));for(let l=0;l<o.length;l+=3)a(s(l),s(l+1),s(l+2));return n}function x0(e,[o,t,n],a,s,l=1,d=.42){const x=u=>Math.abs((u%1+1)%1-.5)*2-.5,w=y0(e,d);for(const u of w){const[v,h,g]=u,P=Math.exp(-((v-o)**2+(g-n)**2)/s**2),p=Math.min(1,h*1.6)*(.35+.65*P),k=[x(v*.62+g*.45+l*.37),x(g*.7-v*.33+h*.5+l*.61),x(v*.95-g*.6+h*.4+l*.23)],M=Math.min(h*.84,P*a*Math.min(1,h/t)),q=1-P;u[0]=v+k[1]*.3*p-(v-o)*.07*q,u[1]=Math.max(.02,h-M+(k[0]*.4+k[2]*.2)*p+q*Math.abs(v-o)*.11),u[2]=g+k[2]*.26*p+P*(g-n)*.22;const L=1-.72*Math.min(1,P*(.8+k[2])+.25);for(const C of[8,9,10])u[C]=u[C]*L;u[12]===A.lamp&&(u[11]=0)}for(let u=0;u<w.length;u+=3){const[v,h,g]=w.slice(u,u+3),P=W(G(h,v),G(g,v)),p=J(Math.hypot(...P)<1e-7?[0,1,0]:P);for(let k=0;k<3;k++)w[u+k].splice(3,3,...p)}return{data:new Float32Array(w.flat()),indices:Uint32Array.from(w,(u,v)=>v)}}const j=10,t0=`uniform vec4 uBone[${m*3}];
uniform float uGore;
uniform float uWhole;
vec3 onBone(vec3 p, int b) { b *= 3; vec4 q = vec4(p, 1.); return vec3(dot(uBone[b], q), dot(uBone[b + 1], q), dot(uBone[b + 2], q)); }
uniform float uBuilt;
uniform vec3 uScrap;
/** While he is put together, every part comes flying from the wreckage in its own time: see scene/heist/build.ts. */
vec3 joined(vec3 p, int b, float when) {
  if (uBuilt > 1.5) return onBone(p, b); float k = clamp((uBuilt - when) / .14, 0., 1.); if (k <= 0.) return vec3(0., -9., 0.); float far = 1. - k * k * (3. - 2. * k), c = cos(far * 4.), s = sin(far * 4.); p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  return max(vec3(-99., .05, -99.), onBone(p, b) + far * (uScrap * (.35 + .9 * fract(when * 61.7)) + vec3(sin(when * 97.), .5 + .5 * sin(when * 41.), cos(when * 57.)) * vec3(4.5, 2.2, 4.5)) + vec3(0., 3. * far * k, 0.));
}`,N=`uniform vec4 uLamp[${j}];
uniform vec4 uTone[${j}];
/** Light from the fires, the searchlight and the rest: what falls on a surface, and what shines back off it. */
void lampsOn(vec3 p, vec3 n, vec3 way, float sharp, out vec3 fall, out vec3 shine) {
  fall = shine = vec3(0.); vec3 r = reflect(-way, n);
  for (int i = 0; i < ${j}; i++) {
    vec3 to = uLamp[i].xyz - p; float reach = uLamp[i].w, d2 = dot(to, to); if (reach <= 0. || d2 > reach * reach) continue;
    float fade = 1. - d2 / (reach * reach); vec3 dir = to * inversesqrt(d2 + .01), c = uTone[i].rgb * fade * fade / (1. + d2 * uTone[i].a);
    fall += c * (.06 + .94 * max(0., dot(n, dir) * .85 + .15)); shine += c * pow(max(0., dot(r, dir)), sharp);
  }
}`,V0=Z(`${t0}
out vec3 vLocal;`,`
  int b = int(aLook.z + .5); vLocal = p + float(b) * 3.7; vec4 q = vec4(n, 0.);
  // The last joint carries what is there only for a while: a door in his hand, or what is left at the shoulder.
  if (b == ${m-1} && uWhole < .5) p = vec3(0., -9., 0.); else p = joined(p, b, aLook.y);
  n = vec3(dot(uBone[b * 3], q), dot(uBone[b * 3 + 1], q), dot(uBone[b * 3 + 2], q)); vOwn = vec4(2., 0., 0., 0.);`),U0=`${_}${U}${N}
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
  if (kind == 6.) {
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
  float red = uGore * smoothstep(.60, .66, noise(q.xy * 6.3 + 31.) * .55 + noise(q.zy * 17.) * .45) * step(.1, uGore); if (kind != 6.) { paint = mix(paint, vec3(.10, .002, .003), red * .9); polish = mix(polish, 1.1, red); }
  // Nothing here is smooth: hammered metal, wrinkled skin and wet muscle all break up the light.
  if (kind != 6.) { float deep = kind == 8. ? .42 : .15; n = normalize(n + deep * (vec3(noise(q.zy * 11. + q.x * 7.), noise(q.xz * 11. + q.y * 7. + 9.), noise(q.xy * 11. + q.z * 7. + 23.)) - .5)); }
  vec3 fall, shine; lampsOn(p, n, way, kind == 8. ? 60. : 26., fall, shine);
  float sky = .42 + .58 * n.y, low = mix(.62, 1., smoothstep(.0, 2.2, p.y));
  vec3 light = fall + gathered(p, n) * .75 + uSkyColour * (.55 + sky) + uSunColour * sunlight(p, n) + uFlash * vec3(1.5, 1.7, 2.2) * sky;
  vec3 colour = paint * light * low + shine * polish * mix(vec3(1.), paint * 2.5, .35) * .85;
  vec3 r = reflect(-way, n); float edge = facing(max(0., dot(way, n)), 3.5);
  colour += (uSkyColour * .6 + highLight(p.xz + r.xz * 7., 2.4) * .34 + lowLight(p.xz + r.xz * 3., 2.) * .22) * polish * (kind == 8. ? .05 + .5 * edge : .10 + .75 * edge);
  finalColor = vec4(min(throughAir(colour + glow, p, gl_FragCoord.xy), vec3(24.)), 1.);
}`,I0=`#version 300 es
precision highp float;
in vec3 aPosition;
in vec4 aLook;
${t0}
uniform vec4 uField;
uniform vec3 uFrom;
void main() {
  int b = int(aLook.z + .5); vec3 p = b == ${m-1} && uWhole < .5 ? vec3(0., -1., 0.) : joined(aPosition, b, aLook.y); p.y = clamp(p.y, 0., uFrom.y * .8);
  vec2 on = uFrom.xz + (p.xz - uFrom.xz) * uFrom.y / (uFrom.y - p.y); gl_Position = vec4((on - uField.xy) / uField.z, 0., 1.);
}`,N0=`#version 300 es
precision highp float;
uniform vec3 uFrom;
uniform vec4 uField;
out vec4 finalColor;
void main() { finalColor = uField.w < .5 ? vec4(1., 0., 0., 1.) : vec4(0., 1., 0., 1.); }`,j0=`${_}
in vec2 aPosition;
uniform vec4 uField;
out vec2 vUV;
out vec3 vPlace;
void main() { vUV = aPosition * .5 + .5; vPlace = vec3(uField.x + aPosition.x * uField.z, .012, uField.y + aPosition.y * uField.z); gl_Position = uCamera * vec4(vPlace, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00005 * gl_Position.w; }`,W0=`#version 300 es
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
}`,G0=`${_}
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
}`,J0=`${_}${U}${N}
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
  if (kind > ${V.crater}. - .5 && kind < ${V.crater}. + .5) {
    // Cracks run out from a dent, and the edges of the slabs stand up a little.
    vec2 q = vAt * 3.2 + seed; float ring = noise(q * 1.3) * .5 + noise(q * 3.1) * .3, spoke = abs(fract(a * 1.75 + ring * 1.1 + seed) - .5), crack = smoothstep(.10 * (1. - r) + .012, .0, spoke * r) * smoothstep(1., .5, r + ring * .4);
    float slab = abs(fract(r * 2.6 + ring * 1.6) - .5), round1 = smoothstep(.09, .01, slab) * smoothstep(.95, .4, r), dent = smoothstep(.62, .1, r + ring * .35);
    solid = clamp(max(max(crack, round1 * .8), dent * .7), 0., 1.); paint = mix(vec3(.004), vec3(.045, .043, .042), dent * noise(vAt * 23. + seed)); wet = .12; n = normalize(vec3(vAt.x * dent * 1.4, 1., vAt.y * dent * 1.4));
    solid = max(solid, .5 * smoothstep(.2, .0, abs(slab - .16)) * smoothstep(.8, .3, r) * noise(q * 5.)); 
  } else {
    float lobes = noise(vec2(a * 1.3 + seed * 3., seed)) * .22 + noise(vAt * 2.4 + seed * 5.) * .34 + noise(vAt * 7. + seed) * .12, thin = kind > ${V.spatter}. - .5 && kind < ${V.spatter}. + .5 ? 1. : 0.;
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
}`,K0=Z(`in vec4 iPlace;
in vec4 iHabit;
out vec3 vLocal;`,`
  // iPlace: where and how large. iHabit: what it is, how far it has turned, seed, and how hot it still is.
  float seed = iHabit.z; if (abs(aLook.z - iHabit.x) > .5) p = vec3(0., -9., 0.); else {
    vec3 axis = normalize(vec3(hash(seed + 1.) - .5, .35 * hash(seed + 2.), hash(seed + 3.) - .5) + 1e-3); float c = cos(iHabit.y), s = sin(iHabit.y), k = hash(seed + 5.) * 6.28;
    vLocal = p + seed; turnBy(p, k); turnBy(n, k); p = p * c + cross(axis, p) * s + axis * dot(axis, p) * (1. - c); n = n * c + cross(axis, n) * s + axis * dot(axis, n) * (1. - c); p = p * iPlace.w + iPlace.xyz; p.y = max(p.y, .015); }
  float who = floor(seed / 100.), h = hash(who); vec3 coat = h < .3 ? vec3(.03, .05, .11) : h < .55 ? vec3(.28, .20, .11) : h < .8 ? vec3(.34, .30, .24) : vec3(.05, .16, .13);
  if (aLook.w > 10.5 && aLook.w < 11.5) vColour.rgb = coat; if (iHabit.x < 1.5 && iHabit.x > .5) vColour.rgb = hash(seed) < .4 ? vec3(.012, .05, .26) : hash(seed) < .6 ? vec3(.5) : vec3(.10, .10, .11);
  vOwn = vec4(2., iHabit.w, iHabit.x, 0.);`),Z0=`${_}${U}${N}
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
  if (vOwn.z > ${z.arm}. - .5 && vOwn.z < ${z.head}. + .5) { soaked = extra > 11.5 ? 1. : smoothstep(.45, .6, noise(vLocal.xy * 6.) * .6 + noise(vLocal.zy * 15.) * .4); paint = mix(paint, vec3(.24, .004, .006), soaked); polish = soaked; }
  else if (vOwn.z > ${z.glass}. - .5 && vOwn.z < ${z.glass}. + .5) { polish = 2.; paint = vec3(.05, .08, .09); } else paint *= (vOwn.z < .5 ? .34 : .75) * (.6 + .7 * noise(vLocal.xz * 9. + vLocal.y * 5.));
  lampsOn(p, n, way, 30., fall, shine); vec3 light = fall + gathered(p, n) + uSkyColour * (.6 + .5 * n.y) + uSunColour * sunlight(p, n);
  finalColor = vec4(throughAir(paint * light + shine * polish + vec3(4., 1.1, .2) * vOwn.y, p, gl_FragCoord.xy), 1.);
}`,m0=`${_}
in vec2 vAt;
flat in float vSide;
out vec4 finalColor;
void main() { float a = 1. - smoothstep(.55, 1., length(vAt)); vec3 c = vSide < .5 ? vec3(.20, .003, .005) : vec3(.012, .013, .016); vec3 lit = c * (.55 + uSkyColour * 3.) + vec3(.16) * smoothstep(.35, .0, length(vAt - vec2(.2, -.35))); finalColor = vec4(lit * a, a) * .95; }`,e0=150,c={fixed:0,coat:1,trousers:2,skin:3,hair:4,boots:5,raw:6,vest:7,light:8},D=20,X0=(e,o)=>o<.5||o>D-.5||Math.abs(o-1-e)<.5;function Q0(){const e=I(),o=(t,n,a=8421504,s=-1)=>e.use({kind:n===c.light?A.lamp:A.plain,glow:n===c.light?6:0,colour:a,sway:t,extra:n,seed:s+1});g0(e,o),k0(e,o);for(const t of[-1,1])b0(e,o,t),z0(e,o,t);return q0(e,o),e.build()}function g0(e,o){const{hips:t,chest:n}=E;o(t,c.trousers),i(e,[0,.02,0],[.2,.22,.3],{cut:.34,top:[.96,1.04]}),o(t,c.fixed,1183501),i(e,[0,.11,0],[.215,.045,.32],{cut:.34}),o(n,c.coat),i(e,[0,.1,0],[.21,.24,.32],{cut:.36,top:[1.08,1.16]}),i(e,[.005,.29,0],[.235,.2,.385],{cut:.36,top:[.72,.86],shift:[-.01,0]}),o(n,c.skin),r(e,[0,.36,0],[.012,.45,0],.055,.05,8),o(n,c.raw),r(e,[.01,.43,0],[.012,.458,0],.046,.036,8);for(const a of[-1,1])r(e,[0,.35,a*.16],[0,.345,a*.206],.05,.042,8);o(t,c.raw);for(const a of[-1,1])r(e,[0,-.03,a*.095],[0,-.1,a*.095],.07,.055,8);for(const a of[y.officer,y.gunman]){o(n,c.vest,0,a),i(e,[.002,.2,0],[.27,.34,.37],{cut:.3,top:[.86,.84]});for(const s of[-.1,0,.1])i(e,[.145,.09,s],[.05,.1,.08],{cut:.2});o(n,c.fixed,658189,a),i(e,[.13,.28,.11],[.045,.1,.05],{cut:.2}),i(e,[-.14,.22,0],[.03,.2,.26],{cut:.3})}for(const a of[y.officer,y.captain])o(n,c.fixed,13214282,a),i(e,[a===y.officer?.142:.125,.3,-.1],[.02,.06,.05],{cut:.4});o(n,c.fixed,12106948,y.officer),i(e,[-.158,.32,0],[.012,.05,.22]);for(const[a,s]of[[y.captain,6048824],[y.scientist,14212318],[y.leader,1907228],[y.lady,6960200]])o(n,c.fixed,s,a),i(e,[-.004,.19,0],[.25,.4,.4],{cut:.34,top:[.86,.86]}),o(t,c.fixed,s,a),i(e,[-.015,-.13,0],[.29,.44,.4],{cut:.34,top:[.86,.9]}),a!==y.lady&&(o(n,c.fixed,a===y.scientist?4153208:12170408,a),i(e,[.128,.26,0],[.012,.2,.07],{tilt:[-.12,0,0]}));o(n,c.fixed,14124586,y.cleaner),i(e,[0,.19,0],[.26,.36,.385],{cut:.34,top:[.9,.86]}),o(n,c.light,15265984,y.cleaner);for(const a of[-.11,.11])i(e,[0,.2,a],[.268,.34,.035],{cut:.3,top:[.9,.9]})}function k0(e,o){const t=E.head,{officer:n,captain:a,gunman:s,leader:l,scientist:d,cleaner:x,lady:w}=y;o(t,c.skin),e.turned([.012,0,0],[[.03,0],[.07,.015],[.086,.07],[.092,.13],[.08,.19],[.04,.222],[.004,.23]],12,.86),i(e,[.098,.1,0],[.035,.05,.03],{cut:.3,top:[.6,.7]}),i(e,[.07,.035,0],[.06,.05,.07],{cut:.4});for(const u of[-1,1])o(t,c.skin),i(e,[.005,.1,u*.082],[.04,.055,.02],{cut:.4}),o(t,c.fixed,394501),i(e,[.092,.125,u*.034],[.012,.014,.026],{cut:.3}),o(t,c.hair),i(e,[.093,.143,u*.034],[.012,.01,.034]);o(t,c.fixed,3806482),i(e,[.099,.055,0],[.008,.012,.045]),o(t,c.raw),r(e,[0,-.012,0],[.004,.012,0],.04,.044,8);for(const u of[y.civilian,d,x])o(t,c.hair,0,u),e.turned([-.012,.09,0],[[.094,0],[.103,.05],[.09,.11],[.045,.148],[.004,.154]],12,.9),i(e,[-.06,.06,0],[.08,.13,.16],{cut:.4});o(t,c.fixed,989232,n),e.turned([-.006,.1,0],[[.112,0],[.12,.05],[.106,.115],[.055,.155],[.004,.162]],14,.92),i(e,[.1,.115,0],[.06,.018,.17],{cut:.4}),o(t,c.fixed,12106948,n),i(e,[-.004,.16,0],[.236,.016,.222],{cut:.45}),o(t,c.hair,0,a),e.turned([-.012,.06,0],[[.092,0],[.1,.05],[.1,.1]],12,.9),o(t,c.fixed,1054764,a),e.turned([-.004,.15,0],[[.1,0],[.125,.03],[.12,.062],[.01,.075]],14,.95),i(e,[.115,.152,0],[.08,.014,.16],{cut:.45,tilt:[.2,0,0]}),o(t,c.fixed,13214282,a),i(e,[.122,.18,0],[.012,.035,.04],{cut:.4}),o(t,c.hair,0,a),i(e,[.1,.073,0],[.022,.018,.07],{cut:.3}),o(t,c.fixed,723725,s),e.turned([.004,-.01,0],[[.05,-.03],[.084,.02],[.097,.07],[.095,.108]],12,.88),e.turned([.002,.13,0],[[.1,0],[.1,.04],[.07,.092],[.004,.108]],12,.88),o(t,c.hair,0,l),e.turned([-.02,.05,0],[[.08,0],[.092,.06],[.088,.1]],12,.9),i(e,[.085,.02,0],[.04,.06,.07],{cut:.4}),o(t,c.raw,0,l),i(e,[.094,.1,.05],[.01,.1,.012],{tilt:[0,0,.25]}),o(t,c.fixed,13157565,w),e.turned([-.014,.07,0],[[.1,0],[.112,.06],[.09,.13],[.03,.16]],12,.95),e.turned([-.085,.14,0],[[.02,-.03],[.05,0],[.045,.05],[.01,.07]],10),o(t,c.fixed,9249846,w),e.turned([-.004,.16,0],[[.14,0],[.13,.012],[.09,.03],[.07,.07],[.01,.078]],12,.95);for(const u of[-1,1])for(const v of[d,w])o(t,c.fixed,1381914,v),i(e,[.104,.124,u*.036],[.01,.036,.05],{cut:.4})}function b0(e,o,t){const n=t>0,a=n?E.upperR:E.upperL,s=a+1,l=a+2;o(a,c.coat),e.turned([0,0,0],[[.02,.055],[.062,.025],[.066,-.03],[.055,-.15],[.047,-.29]].reverse(),9),o(a,c.raw),r(e,[0,-.24,0],[0,-.297,0],.038,.034,7),o(s,c.coat),e.turned([0,0,0],[[.034,-.235],[.046,-.12],[.05,-.02],[.044,.03]],9),o(s,c.raw),r(e,[0,-.2,0],[0,-.262,0],.028,.024,7),o(l,c.skin),e.turned([0,0,0],[[.02,-.03],[.029,0],[.03,.05]],8),i(e,[.006,-.045,0],[.05,.075,.078],{cut:.35}),i(e,[.024,-.09,0],[.045,.05,.07],{cut:.35,tilt:[.5,0,0]}),i(e,[.034,-.035,t*-.036],[.05,.022,.024],{cut:.4});for(const[d,x]of[[y.captain,6048824],[y.scientist,14212318],[y.leader,1907228],[y.lady,6960200],[y.cleaner,14124586]])o(a,c.fixed,x,d),r(e,[0,.03,0],[0,-.27,0],.072,.056,8),o(s,c.fixed,x,d),r(e,[0,.02,0],[0,-.215,0],.056,.046,8);for(const d of[y.officer,y.gunman])o(s,c.fixed,789776,d),i(e,[-.03,-.01,0],[.05,.1,.085],{cut:.3}),o(l,c.fixed,789776,d),i(e,[.004,-.043,0],[.056,.07,.084],{cut:.35})}function z0(e,o,t){const n=t>0?E.thighR:E.thighL,a=n+1,s=n+2;o(n,c.trousers),e.turned([0,0,0],[[.056,-.43],[.064,-.3],[.082,-.1],[.08,.02],[.05,.07]],9),o(n,c.raw),r(e,[0,-.36,0],[0,-.445,0],.046,.04,7),o(a,c.trousers),e.turned([-.004,0,0],[[.05,-.39],[.058,-.25],[.06,-.12],[.055,.02],[.03,.045]],9),o(a,c.raw),r(e,[0,-.34,0],[0,-.41,0],.036,.03,7),o(s,c.boots),i(e,[.045,-.035,0],[.25,.075,.092],{cut:.35,top:[.72,.84],shift:[-.03,0]}),i(e,[-.012,.03,0],[.1,.11,.092],{cut:.35});for(const l of[y.officer,y.gunman])o(a,c.fixed,789776,l),i(e,[.034,-.02,0],[.06,.13,.1],{cut:.35})}function q0(e,o){const t=E.handR,n=(a,s,l=c.fixed)=>o(t,l,s,D+a-1);n(S.pistol,1447964),i(e,[.045,-.14,0],[.04,.2,.03],{cut:.2}),i(e,[0,-.075,0],[.11,.045,.028],{cut:.2}),n(S.rifle,1447964),i(e,[.05,-.22,0],[.075,.46,.05],{cut:.2}),r(e,[.06,-.42,0],[.06,-.72,0],.016,.014,6),i(e,[.045,.16,0],[.09,.26,.04],{cut:.2,top:[1.4,1]}),i(e,[-.035,-.2,0],[.14,.06,.032],{cut:.2,tilt:[.2,0,0]}),r(e,[.11,-.12,0],[.11,-.28,0],.02,.02,6),n(S.phone,723982),i(e,[.02,-.1,0],[.012,.15,.08],{cut:.1}),n(S.phone,12572927,c.light),i(e,[.011,-.1,0],[.006,.13,.068]),n(S.megaphone,14210248),e.turned([.05,-.08,0],[[.13,-.3],[.085,-.2],[.045,-.06],[.04,.1]],12),n(S.megaphone,10493984),e.turned([.05,-.08,0],[[.138,-.31],[.134,-.28]],12),n(S.mop,10254922),r(e,[.03,.7,0],[.03,-.78,0],.014,.014,6),n(S.mop,12104356),i(e,[.03,-.84,0],[.2,.14,.28],{cut:.4,top:[.3,.3]}),n(S.case,1053206),i(e,[0,-.24,0],[.42,.28,.13],{cut:.2}),n(S.case,5068124),i(e,[0,-.24,0],[.43,.03,.135],{cut:.2}),n(S.case,10477823,c.light),i(e,[.1,-.18,.066],[.05,.02,.01]),n(S.bucket,12100124),e.turned([0,-.36,0],[[.1,0],[.13,.24],[.12,.24],[.1,.05]],12),n(S.bucket,5593180),r(e,[0,-.12,-.12],[0,-.05,0],.006,.006,5),r(e,[0,-.12,.12],[0,-.05,0],.006,.006,5)}const L0=Z(`in vec4 iPlace;
in vec4 iHabit;
uniform sampler2D uJoints;
out vec3 vLocal;
flat out float vRole;
flat out float vRed;`,`
  // iPlace: which row of joints, seed, outfit, what they hold. iHabit: how much blood is on them.
  float seed = iPlace.y, worn = iPlace.z, holds = iPlace.w, only = aLook.y, role = aLook.w; int b = int(aLook.z + .5) * 3, row = int(iPlace.x + .5);
  if (only > .5 && only < ${D}. - .5 ? abs(only - 1. - worn) > .5 : only > ${D}. - .5 && abs(only - ${D}. - holds) > .5) p = vec3(0., -9., 0.); else {
    vec4 u = texelFetch(uJoints, ivec2(b, row), 0), v = texelFetch(uJoints, ivec2(b + 1, row), 0), w = texelFetch(uJoints, ivec2(b + 2, row), 0), q = vec4(p, 1.);
    vLocal = p + float(b) * 1.7 + seed; p = dot(u.xyz, u.xyz) < 1e-4 ? vec3(0., -9., 0.) : vec3(dot(u, q), dot(v, q), dot(w, q)); q.w = 0.; q.xyz = n; n = normalize(vec3(dot(u, q), dot(v, q), dot(w, q)) + 1e-6);
  }
  float h = hash(seed), k = hash(seed + 7.7), l = hash(seed + 3.3);
  // The same coats as the crowd in shaders/vertices.ts, and as the pieces in shaders.ts.
  vec3 coat = h < .3 ? vec3(.03, .05, .11) : h < .55 ? vec3(.28, .20, .11) : h < .8 ? vec3(.34, .30, .24) : vec3(.05, .16, .13), trousers = k < .5 ? vec3(.02, .022, .03) : k < .8 ? vec3(.04, .055, .10) : vec3(.18, .15, .12);
  if (worn > .5 && worn < 2.5) { coat = vec3(.014, .026, .085); trousers = vec3(.012, .016, .035); } else if (worn > 2.5 && worn < 4.5) { coat = worn < 3.5 ? vec3(.035, .036, .032) : vec3(.05, .012, .012); trousers = vec3(.022, .022, .021); }
  else if (worn > 4.5 && worn < 5.5) trousers = vec3(.05, .055, .065); else if (worn > 5.5 && worn < 6.5) { coat = vec3(.68, .24, .022); trousers = vec3(.035, .05, .075); } else if (worn > 6.5) { coat = vec3(.14, .034, .065); trousers = vec3(.05, .035, .04); }
  if (worn > 1.5 && worn < 2.5) coat = vec3(.107, .072, .04); else if (worn > 3.5 && worn < 4.5) coat = vec3(.012, .010, .011); else if (worn > 4.5 && worn < 5.5) coat = vec3(.69, .72, .73);
  if (role > .5 && role < 1.5) vColour.rgb = coat; else if (role > 1.5 && role < 2.5) vColour.rgb = trousers; else if (role > 2.5 && role < 3.5) vColour.rgb = mix(vec3(.55, .34, .24), vec3(.20, .11, .07), l * l);
  else if (role > 3.5 && role < 4.5) vColour.rgb = k < .75 ? vec3(.012, .010, .010) : k < .9 ? vec3(.10, .05, .02) : vec3(.42, .38, .32); else if (role > 4.5 && role < 5.5) vColour.rgb = vec3(.010, .009, .009);
  else if (role > 6.5 && role < 7.5) vColour.rgb = worn < 1.5 ? vec3(.012, .016, .034) : vec3(.045, .042, .030);
  vRole = role; vRed = iHabit.x; vOwn = vec4(2., 0., 0., 0.); vLook.z = 0.;`),P0=`${_}${U}${N}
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
  if (vRole > 7.5) { finalColor = vec4(throughAir(paint * vColour.a, p, gl_FragCoord.xy), 1.); return; }
  float fine = noise(q.xy * 31. + q.z * 19.), folds = noise(q.xy * vec2(9., 15.) + q.z * 11.), polish = vRole > 4.5 && vRole < 5.5 ? .5 : vRole < .5 ? .28 : vRole > 2.5 && vRole < 3.5 ? .16 : .06;
  paint *= .72 + .3 * fine + .2 * folds; if (vRole < 2.5 || vRole > 6.5) n = normalize(n + .34 * vec3(folds - .5, noise(q.yz * 12.) - .5, noise(q.zx * 13.) - .5));
  float red = vRole > 5.5 && vRole < 6.5 ? 1. : vRed * smoothstep(.70 - .32 * vRed, .78 - .30 * vRed, noise(q.xy * 7. + 3.) * .6 + noise(q.zy * 19.) * .4); paint = mix(paint, vec3(.085, .0015, .002), red * .93); polish = mix(polish, .6, red);
  lampsOn(p, n, way, 26., fall, shine); float sky = .5 + .5 * n.y; vec3 light = fall + gathered(p, n) * .9 + uSkyColour * (.5 + sky) + uSunColour * sunlight(p, n) + uFlash * vec3(1.5, 1.7, 2.2) * sky;
  finalColor = vec4(min(throughAir(paint * light * mix(.6, 1., smoothstep(0., .8, p.y)) + shine * polish, p, gl_FragCoord.xy), vec3(24.)), 1.);
}`,Y0={vertex:L0,fragment:P0};function ee(){const e=d0*3,o=new Float32Array(e*4*e0),t=new v0({resource:o,width:e,height:e0,format:"rgba32float",scaleMode:"nearest",autoGenerateMipmaps:!1,alphaMode:"no-premultiply-alpha"});return{source:t,put:(n,a)=>h0(a,o,n*e*4),send:()=>t.update()}}const R=2368799,O=3420970,B=4341813,$=8223346,H=1052947,X=11039770,Q=5977120,f=e=>({kind:A.gloss,colour:e,extra:3}),b=e=>({kind:A.plain,colour:e}),T=(e,o,t=18)=>({kind:A.lamp,colour:e,glow:o,extra:t}),F=[-1,1],i0=[2.72,-1.55,-3];function oe({doors:e=!1,hatch:o=!1}={}){const t=I();return C0(t),A0(t),S0(t),F0(t,e),M0(t,o),$0(t,e),t.build()}function C0(e){e.use(b(H)),i(e,[-.2,.88,0],[7.6,.42,1.7],{cut:.1});for(const o of i0)for(const t of F){e.use(b(789518)),r(e,[o,.6,t*.86],[o,.6,t*1.32],.6,.57,14);for(let n=0;n<9;n++){const a=n/9*Math.PI*2;i(e,[o+Math.cos(a)*.59,.6+Math.sin(a)*.59,t*1.09],[.16,.06,.42],{tilt:[a+Math.PI/2,0,0]})}e.use(f(5526092)),r(e,[o,.6,t*1.3],[o,.6,t*1.36],.33,.27,10),e.use(f(Q)),r(e,[o,.6,t*1.35],[o,.6,t*1.5],.12,.03,6)}e.use(f(R));for(const o of F)i(e,[.55,.78,o*1.08],[2.5,.55,.3],{cut:.2}),e.use(b(2826262)),r(e,[-.35,.78,o*1.28],[1.45,.78,o*1.28],.2,.2,8),e.use(f(R))}function A0(e){e.use(f(R)),i(e,[2.55,1.42,0],[2.6,.95,2.36],{cut:.16}),e.use(f(O)),i(e,[3.2,1.82,0],[1.3,.34,2.1],{cut:.2,top:[.8,.86],shift:[-.1,0],tilt:[-.12,0,0]}),i(e,[2,2.33,0],[1.75,1.1,2.3],{cut:.16,top:[.66,.84],shift:[-.2,0]}),e.use(f(B)),i(e,[2.72,2.4,0],[.1,.82,1.96],{cut:.3,top:[1,.88],tilt:[.36,0,0]}),e.use(b(328966)),i(e,[2.8,2.5,0],[.09,.17,1.72],{tilt:[.36,0,0]}),e.use(T(16734750,.9));for(const o of F)i(e,[2.83,2.48,o*.43],[.06,.05,.6],{tilt:[.36,0,0]});e.use(f($));for(const o of[-.86,-.29,.29,.86])r(e,[3.02,2.02,o],[2.62,2.86,o*.9],.035,.03,6);for(const o of F)e.use(f(B)),i(e,[2.02,1.86,o*1.2],[1.02,1.42,.1],{cut:.2,top:[.84,1],shift:[-.1,0],tilt:[0,0,-o*.1]}),e.use(f(O)),i(e,[2.02,1.6,o*1.27],[.78,.62,.07],{cut:.3}),e.use(b(328966)),i(e,[1.98,2.26,o*1.225],[.5,.1,.06],{tilt:[0,0,-o*.1]}),e.use(f($)),r(e,[1.66,1.98,o*1.3],[1.66,1.74,o*1.32],.025,.025,5),i(e,[2.02,.98,o*1.3],[.7,.06,.26]),e.use(f(O)),i(e,[2.72,1.32,o*1.2],[1.62,.1,.34],{cut:.3}),i(e,[3.5,1.08,o*1.2],[.1,.56,.34],{tilt:[.35,0,0]}),i(e,[1.96,1.1,o*1.2],[.1,.5,.34],{tilt:[-.4,0,0]}),e.use(b(H)),i(e,[3.78,1.5,o*.82],[.2,.32,.42],{cut:.3}),e.use(T(16769712,10,20)),i(e,[3.89,1.5,o*.82],[.04,.13,.3]),e.use(f(Q)),r(e,[1.02,1.9,o*1.16],[1.02,3.36,o*1.1],.1,.09,8),e.use(b(328966)),r(e,[1.02,3.34,o*1.1],[.9,3.56,o*1.1],.1,.11,8);e.use(b(H)),i(e,[2.1,2.98,0],[.16,.1,1.8]);for(const[o,t]of[-.66,-.22,.22,.66].entries())e.use(b(H)),r(e,[2.08,3.12,t],[2.24,3.12,t],.13,.15,8),e.use(o===2?b(657932):T(16773328,11,20)),r(e,[2.24,3.12,t],[2.26,3.12,t],.11,.11,8)}function S0(e){for(const o of F){const t=(n,a,s=0)=>[4-n*.42+s,a,o*n];e.use(f(R)),i(e,t(.66,.92,-.06),[.2,1.12,1.42],{cut:.2,tilt:[.16,o*.4,0]}),e.use(f(O)),i(e,t(.66,1.2,.02),[.12,.42,1.3],{cut:.3,tilt:[.16,o*.4,0]}),e.use(f(X));for(const n of[.26,.7,1.14])i(e,t(n,.82,.05),[.1,.5,.19],{tilt:[.16,o*.4,.5*o]});e.use(f($)),i(e,t(.66,.42,.02),[.16,.16,1.46],{cut:.2,tilt:[.1,o*.4,0]});for(const n of[.2,.52,.84,1.16])r(e,t(n,.46,0),t(n,.4,.3),.085,.012,6);e.use(b(H)),r(e,[2.9,.82,o*.62],[3.78,.82,o*.62],.1,.1,7),r(e,[2.9,1.2,o*.8],[3.8,1.12,o*.8],.07,.07,7)}e.use(f($)),i(e,[4.02,.92,0],[.14,1.2,.16],{cut:.4})}function F0(e,o){const t=o?-2:-3.95,n=1.3-t;if(e.use(f(R)),i(e,[t+n/2,1.98,0],[n,1.76,2.2],{cut:.06,top:[1,.92]}),o){i(e,[-2.98,1.16,0],[2,.22,2.3]),i(e,[-2.98,2.92,0],[2,.16,2.1]);for(const a of F)i(e,[-2.98,2.02,a*1.06],[2,1.72,.1],{tilt:[0,0,-a*.05]}),e.use(b(3812380)),i(e,[-2.9,1.58,a*.84],[1.7,.1,.36]),e.use(f(R));e.use(T(16754002,3.2)),i(e,[-2.7,2.8,0],[.9,.05,.3]),e.use(T(16754002,.42)),i(e,[-2.03,2,0],[.05,.9,1.5])}for(const a of F){for(let s=0;s<4;s++){const l=.72-s*1.28;e.use(f(s%2?B:O)),i(e,[l,1.62+s%2*.05,a*(1.22+s%2*.035)],[1.34,.92,.11],{cut:.3,top:[.96,1],tilt:[.02*(s-1.5),0,-a*.05]}),e.use(f($));for(const d of[-.5,.5])for(const x of[1.3,1.92])r(e,[l+d,x,a*1.27],[l+d,x,a*1.33],.04,.03,6)}for(let s=0;s<3;s++){const l=.48-s*1.62;e.use(f(s%2?O:B)),i(e,[l,2.5,a*1.13],[1.56,.8,.12],{cut:.3,tilt:[0,0,-a*.16]}),e.use(b(328966)),i(e,[l,2.56,a*1.19],[.62,.11,.08],{tilt:[0,0,-a*.16]}),e.use(f($)),i(e,[l,2.68,a*1.17],[.76,.05,.14],{tilt:[0,0,-a*.16]})}e.use(f(O));for(const s of i0.slice(1))i(e,[s,.98,a*1.36],[1.28,.46,.07],{cut:.3,top:[.86,1],tilt:[0,0,a*.16]});e.use(f(R)),i(e,[-.55,1.04,a*1.3],[.62,.36,.1],{cut:.3}),e.use(f(X)),i(e,[-3.84,1.62,a*1.31],[.16,.84,.05]),e.use(b(10196874));for(let s=0;s<7;s++)i(e,[.98-s*.085,1.78,a*1.315],[.02,.2,.015],{tilt:[s%5===4?.9:.06,0,-a*.05]});e.use(b(3420975)),w0(e,[[.7,1.2,a*1.34],[.2,.98,a*1.37],[-.35,1.2,a*1.34]],.03)}e.use(b(789518)),r(e,[-2.55,1.72,1.32],[-2.55,1.72,1.56],.42,.4,12),e.use(f(Q)),r(e,[-2.55,1.72,1.54],[-2.55,1.72,1.59],.2,.18,8)}function M0(e,o){e.use(f(O)),i(e,[.68,3,0],[1.2,.16,1.94],{cut:.16}),i(e,[-2.55,3,0],[2.7,.16,1.94],{cut:.1});for(const t of F)i(e,[-.6,3,t*.8],[1.4,.16,.34],{cut:.16});e.use(f(B));for(const t of F)i(e,[-.6,3.12,t*.56],[1.24,.16,.12],{cut:.2}),i(e,[-.6+t*.56,3.12,0],[.12,.16,1],{cut:.2});e.use(b(197380)),i(e,[-.6,2.95,0],[1.1,.06,1.1]);for(const t of F)e.use(f(B)),o?i(e,[-.6,3.44,t*.7],[1,.56,.08],{cut:.3,tilt:[0,0,t*.34]}):(i(e,[-.6,3.2,t*.26],[1.06,.08,.5],{cut:.16}),e.use(f($)),r(e,[-.8,3.27,t*.3],[-.4,3.27,t*.3],.025,.025,5));e.use(b(H));for(const t of F){r(e,[-1.6,3.32,t*.9],[-3.8,3.32,t*.9],.03,.03,5);for(const n of[-1.6,-2.7,-3.8])r(e,[n,3.06,t*.92],[n,3.32,t*.9],.03,.03,5)}e.use(f(4860444)),i(e,[-3.4,3.3,-.45],[.3,.44,.5],{cut:.2}),i(e,[-3,3.3,-.45],[.3,.44,.5],{cut:.2}),e.use(b(3814950)),i(e,[-2.5,3.28,.3],[1.1,.38,.8],{cut:.1,tilt:[0,.12,0]}),e.use(b(H)),r(e,[-3.85,3.1,.6],[-3.95,4.5,.62],.018,.008,4)}function $0(e,o){for(const t of F){const n=o?1.9:0,a=Math.cos(n),s=Math.sin(n),l=(d,x,w=0)=>{const u=d-1.1;return[-4-u*-s-w*a,x,t*(1.1+u*a+w*s)]};e.use(f(B)),i(e,l(.55,2),[.12,1.62,1.06],{cut:.3,tilt:[0,t*n,0]}),e.use(f($));for(const d of[1.55,2.12])i(e,l(.55,d,.08),[.07,.1,.98],{tilt:[0,t*n,0]});e.use(b(328966)),i(e,l(.55,2.46,.06),[.06,.1,.5],{tilt:[0,t*n,0]}),e.use(f($)),r(e,[-4.02,1.3,t*1.12],[-4.02,2.8,t*1.12],.04,.04,6),e.use(T(16718866,5,21)),i(e,[-4.06,1,t*.98],[.06,.14,.3])}e.use(f(X)),i(e,[-4.06,.74,0],[.14,.16,2.3],{cut:.3}),e.use(f(R)),i(e,[-4,1.04,0],[.12,.36,1.6])}const R0=2894370,O0=1320527,H0=8751503,E0=9724943;function te(){const e=I(),o=o0(0),t=n=>({...o.steel(n),extra:3});e.use(t(2369066)),i(e,[0,.75,0],[8.2,.4,2.3],{cut:.1}),e.use(t(R0)),i(e,[2.9,1.75,0],[2.3,1.9,2.7],{cut:.2,top:[.72,.86],shift:[-.2,0]});for(const n of[-1,1])i(e,[-1.5,1.7,n*1.75],[5.2,1.7,.14],{cut:.2,tilt:[0,0,n*.52]}),i(e,[-3.4+n*.3,2.4,n*.9],[1.5,1.1,.12],{cut:.3,tilt:[.7,n*.7,0]});i(e,[-4.3,1.1,.2],[.16,1.2,2.2],{cut:.2,tilt:[-.9,0,0]}),e.use(t(5913616)),i(e,[3.95,1.05,0],[.3,.5,2.6],{cut:.3}),e.use(t(1513498));for(let n=0;n<4;n++)i(e,[-3+n*1.1,1.2,(n%2-.5)*.9],[.8,.5,.7],{tilt:[n*.7,n,.4]});e.use({kind:A.plain,colour:855312});for(const n of[-3,-1.8,2.8])for(const a of[-1,1])r(e,[n,.55,a*.95],[n,.55,a*1.4],.55,.55,12);return x0(e.build(),[-1.5,2.2,0],.7,1.8,5)}function ie(){const e=I(),o=(a,s,l=0)=>e.use({kind:A.plain,colour:s,sway:a,extra:l}),t=10121045,n=7997962;o(z.rubble,5591887),i(e,[0,0,0],[.34,.22,.28],{cut:.34,top:[.6,.8],shift:[.05,.02]}),o(z.plate,7829367),i(e,[0,0,0],[.75,.05,.5],{cut:.3,top:[.9,.9]}),i(e,[.3,.1,.05],[.3,.05,.4],{cut:.3,tilt:[.7,.3,0]}),o(z.arm,t,11),r(e,[-.3,0,0],[.02,0,0],.075,.065,7),r(e,[.02,0,0],[.26,0,.1],.065,.05,7),o(z.arm,t,10),i(e,[.33,0,.13],[.13,.07,.1]),o(z.arm,n,12),r(e,[-.36,0,0],[-.29,0,0],.05,.077,7),o(z.leg,1843241),r(e,[-.42,0,0],[0,0,0],.1,.08,7),r(e,[0,0,0],[.36,0,.12],.08,.06,7),o(z.leg,1315863),i(e,[.41,.05,.14],[.12,.26,.12]),o(z.leg,n,12),r(e,[-.5,0,0],[-.41,0,0],.06,.102,7),o(z.body,t,11),i(e,[0,0,0],[.28,.58,.44],{cut:.3,top:[.95,1.1]}),o(z.body,n,12),i(e,[0,-.32,0],[.24,.1,.36],{cut:.35}),i(e,[0,.3,.02],[.16,.08,.3],{cut:.35});for(const a of[-1,0,1])r(e,[a*.05,-.34,a*.08],[a*.1,-.52,a*.14],.035,.02,5);return o(z.head,t,10).turned([0,-.12,0],[[.05,0],[.1,.05],[.115,.14],[.1,.22],[.02,.27]],9),o(z.head,1380364,10).turned([-.015,-.03,0],[[.12,0],[.13,.08],[.1,.17],[.01,.2]],9),o(z.head,n,12).turned([0,-.17,0],[[.02,0],[.07,.03],[.05,.08]],8),o(z.glass,10070698),i(e,[0,0,0],[.12,.015,.08],{cut:.3,top:[.6,.5]}),o(z.wheel,855312),r(e,[0,-.1,0],[0,.1,0],.33,.33,12),o(z.wheel,5001816),r(e,[0,-.11,0],[0,.11,0],.17,.17,8),e.build()}function ne(e){const o=o0(p0.held);e.use(o.steel(O0,.8)),i(e,[.1,0,0],[.13,1.05,1.5],{cut:.3,top:[1,.9]}),e.use(o.steel(H0,.7)),i(e,[.18,.06,0],[.03,.34,1.36],{cut:.1}),e.use(o.steel(E0,.6)),i(e,[.2,-.2,0],[.02,.07,1.36],{cut:.1}),e.use(o.black);for(const t of[-.66,.66])r(e,[.08,.5,t],[.02,1,t*.8],.045,.04,6);r(e,[.02,1,-.53],[.02,1,.53],.04,.04,6)}export{e0 as F,D0 as L,oe as a,r as b,x0 as c,Y0 as d,Q0 as e,ee as f,ie as g,m0 as h,K0 as i,o0 as j,w0 as k,ne as l,N as m,j as n,N0 as o,i as p,I0 as q,W0 as r,G0 as s,te as t,j0 as u,U0 as v,V0 as w,Z0 as x,J0 as y,X0 as z};
