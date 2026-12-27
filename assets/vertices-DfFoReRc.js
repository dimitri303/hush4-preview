import{T as ie,bZ as Q,bW as X,Q as ne,bX as ee}from"./index-D8P6FuLH.js";import{K as ce}from"./kits-CwLxYRrq.js";const O={x:-78,z:-122,size:176,tall:64},oe=5,I=`#version 300 es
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
/** The number of the sign that the night shift has come for, and how it burns. Below nothing, no sign. */
uniform vec2 uMend;
/** How brightly each of core/residents.ts is lit: television, painter, nurse and left, then right and glasshouse. Last, what is on the easel, and how much of it. */
uniform vec4 uAtHome;
uniform vec4 uAtHome2;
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
`,be=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${O.x}., ${O.z}.)) / ${O.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${oe}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${oe}.; }
float heightAt(vec2 p, float lod) { return textureLod(uHeights, onMap(p), lod).r * ${O.tall}.; }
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
    float s = float(i) * float(i) * .42; vec3 r = q + uSun * s; if (r.y > ${O.tall}.) break;
    clear = min(clear, clamp((r.y - heightAt(r.xz, 0.)) / (.18 + s * .05) + .5, 0., 1.));
  }
  return face * clear;
}
`,ge=`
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
`,W=18,ye=`${I}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
flat in vec4 vLook;
flat in vec4 vOwn;
uniform vec4 uLamp[${W}];
uniform vec4 uTone[${W}];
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
  for (int i = 0; i < ${W}; i++) {
    vec3 to = uLamp[i].xyz - p; float reach = uLamp[i].w; if (reach <= 0.) break;
    float d2 = dot(to, to); if (d2 >= reach * reach) continue; float fade = max(0., 1. - d2 / (reach * reach)); vec3 dir = to * inversesqrt(d2 + .01);
    vec3 c = uTone[i].rgb * fade * fade / (1. + d2 * uTone[i].a); light += c * (.25 + .75 * max(0., dot(n, dir))); shine += c * pow(max(0., dot(r, dir)), 24.);
  }
  vec3 colour = paint * light + (shine * .45 + uSkyColour * .35 * facing(max(0., dot(way, n)), 4.)) * polish + glow;
  float far = length(uEye - p); colour = mix(colour, uHaze.rgb, 1. - exp(-far * uHaze.a));
  finalColor = vec4(min(colour, vec3(20.)), 1.);
}`,ke=`${I}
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
}`,Pe=`#version 300 es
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
}`,ze=`${I}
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
}`,Me=`${I}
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
}`,He=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,qe=`#version 300 es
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
}`,m={plain:0,ground:1,facade:2,roof:3,sign:4,poster:5,lamp:6,cloth:7,leaf:8,goods:9,gloss:10,shop:11,ticker:12,home:14},te=e=>[16,8,0].map(o=>((e>>o&255)/255)**2.2);function P(){const e=[],o=[];let r={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0},[a,t,s]=te(r.colour);const c=(i,n,u,v)=>(e.push(i[0],i[1],i[2],n[0],n[1],n[2],u,v,a,t,s,r.glow,r.kind,r.seed,r.sway,r.extra),e.length/16-1),l={use(i){return r={colour:8947848,glow:0,kind:0,seed:0,sway:0,extra:0,...i},[a,t,s]=te(r.colour),l},quad(i,n,u,v,f=[0,0,1,1]){const h=[n[0]-i[0],n[1]-i[1],n[2]-i[2]],x=[v[0]-i[0],v[1]-i[1],v[2]-i[2]],d=[h[1]*x[2]-h[2]*x[1],h[2]*x[0]-h[0]*x[2],h[0]*x[1]-h[1]*x[0]],y=Math.hypot(d[0],d[1],d[2])||1,p=[d[0]/y,d[1]/y,d[2]/y],g=[c(i,p,f[0],f[1]),c(n,p,f[2],f[1]),c(u,p,f[2],f[3]),c(v,p,f[0],f[3])];return o.push(g[0],g[1],g[2],g[0],g[2],g[3]),l},box([i,n,u],[v,f,h],x=0){const d=Math.cos(x),y=Math.sin(x),p=(g,z,w)=>[i+g*v/2*d+w*h/2*y,n+z*f/2,u-g*v/2*y+w*h/2*d];return l.quad(p(-1,-1,1),p(1,-1,1),p(1,1,1),p(-1,1,1)).quad(p(1,-1,-1),p(-1,-1,-1),p(-1,1,-1),p(1,1,-1)),l.quad(p(1,-1,1),p(1,-1,-1),p(1,1,-1),p(1,1,1)).quad(p(-1,-1,-1),p(-1,-1,1),p(-1,1,1),p(-1,1,-1)),l.quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1))},turned([i,n,u],v,f=10,h=1){const x=e.length/16;return v.forEach(([d,y],p)=>{const[g,z]=v[Math.max(0,p-1)],[w,q]=v[Math.min(v.length-1,p+1)],k=Math.hypot(q-z,w-g)||1,C=(q-z)/k,$=(g-w)/k;for(let L=0;L<=f;L++){const V=L/f*Math.PI*2;if(c([i+Math.cos(V)*d,n+y,u+Math.sin(V)*d*h],[Math.cos(V)*C,$,Math.sin(V)*C],L/f,p/(v.length-1)),p&&L){const A=x+p*(f+1)+L;o.push(A-f-2,A-1,A,A-f-2,A,A-f-1)}}}),l},skin(i,n=()=>[1,0],u=!1){const v=e.length/16,f=i[0].length,h=f-1;return i.forEach((x,d)=>x.forEach((y,p)=>{const g=i[Math.max(0,d-1)][p],z=i[Math.min(i.length-1,d+1)][p],w=x[p||!u?Math.max(0,p-1):h-1],q=x[p<h||!u?Math.min(h,p+1):1],[k,C,$]=[z[0]-g[0],z[1]-g[1],z[2]-g[2]],[L,V,A]=[q[0]-w[0],q[1]-w[1],q[2]-w[2]],B=[C*A-$*V,$*L-k*A,k*V-C*L],G=Math.hypot(...B)||1;if(c(y,[B[0]/G,B[1]/G,B[2]/G],...n(d,p)),d&&p){const E=v+d*f+p;o.push(E-f-1,E-1,E,E-f-1,E,E-f)}})),l},wire(i,n,u=.05){l.quad([i[0],i[1]-u,i[2]],[n[0],n[1]-u,n[2]],[n[0],n[1]+u,n[2]],[i[0],i[1]+u,i[2]]);const v=n[0]-i[0],f=n[2]-i[2],h=Math.hypot(v,f)||1,x=-f/h*u,d=v/h*u;return l.quad([i[0]-x,i[1],i[2]-d],[n[0]-x,n[1],n[2]-d],[n[0]+x,n[1],n[2]+d],[i[0]+x,i[1],i[2]+d])},mark:()=>[e.length,o.length],back([i,n]){e.length=i,o.length=n},build:()=>({data:new Float32Array(e),indices:new Uint32Array(o)})};return l}function Ce(e,o){const{data:r,indices:a}=e,t=a.length/3,s=new Float32Array(t);for(let i=0;i<t;i++){const[n,u,v]=[0,1,2].map(f=>a[i*3+f]*16);s[i]=Math.hypot(...[0,1,2].map(f=>(r[n+f]+r[u+f]+r[v+f])/3-o[f]))}const c=Array.from(s.keys()).sort((i,n)=>s[i]-s[n]||i-n),l=new Uint32Array(a.length);return c.forEach((i,n)=>l.set(a.subarray(i*3,i*3+3),n*3)),{...e,indices:l}}const b=e=>({kind:m.gloss,colour:e,extra:3}),T={kind:m.gloss,colour:724500,extra:2},Y={colour:855312},H=(e,o)=>({kind:m.lamp,colour:e,glow:o,extra:18}),N=e=>({kind:m.lamp,colour:e?16718370:2775807,glow:15,extra:25,seed:e?0:.5}),U=1451599,S=14278114,le=9344931,D=1711396;function R(e,o,r,a=.34){for(const t of o)for(const s of[-1,1])e.use(Y).box([t,a,s*r],[a*1.8,a*1.9,.22]).use({colour:10133672}).box([t,a,s*(r+.1)],[a*.8,a*.8,.04])}function _(e,o,r,a,t){for(const s of[-1,1])e.use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([r,a,s*t],[.12,.18,.34]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([o,a+.06,s*t],[.1,.16,.36])}function J(e,o,r,a,t,s=.3){for(let c=0,l=o;l+s<=r;c++,l+=s)for(const i of[0,1])for(const n of[-1,1])e.use(b((c+i)%2?15122970:U)).box([l+s/2,a+i*s*.62,n*t],[s,s*.62,.03])}function M(e,o,r,a,t,s,c,l,i){const n=(u,v,f)=>[u,v,f];e.quad(n(o,a,s),n(r,a,s),n(r-i,t,c),n(o+l,t,c)).quad(n(r,a,-s),n(o,a,-s),n(o+l,t,-c),n(r-i,t,-c)),e.quad(n(r,a,s),n(r,a,-s),n(r-i,t,-c),n(r-i,t,c)).quad(n(o,a,-s),n(o,a,s),n(o+l,t,c),n(o+l,t,-c)),e.quad(n(o+l,t,c),n(r-i,t,c),n(r-i,t,-c),n(o+l,t,-c))}function ue(){const e=P();e.use(b(S)),M(e,-2.3,2.3,.28,.64,.88,.92,.02,.05),M(e,-2.28,2.24,.64,.92,.92,.8,.12,.34),e.use(T),M(e,-1.8,1.05,.92,1.4,.78,.6,.42,.72),e.use(b(U)),M(e,-1.34,.3,1.39,1.47,.62,.56,.05,.05),e.use(b(U)).box([1.55,.9,0],[1.1,.03,1.2]).box([2.36,.46,0],[.12,.34,1.5]),J(e,-1.9,1.7,.46,.92);for(const o of[-1,1])e.use(N(o>0)).box([-.45,1.58,o*.36],[.32,.2,.6]);return _(e,-2.3,2.3,.66,.62),R(e,[-1.4,1.42],.82),e.build()}function fe(){const e=P();return e.use(b(S)).box([.05,.72,0],[1.1,.34,.3]).box([.62,.95,0],[.3,.5,.5]).box([-.75,.85,0],[.5,.42,.62]).use(b(U)).box([0,.92,0],[.6,.1,.34]).use(T).box([.72,1.32,0],[.05,.34,.44]),e.use(Y).turned([.86,.02,0],[[.02,0],[.33,.1],[.35,.33],[.33,.56],[.02,.66]],10,.3).turned([-.8,.02,0],[[.02,0],[.33,.1],[.35,.33],[.33,.56],[.02,.66]],10,.34),e.use({colour:858168}).turned([-.15,.95,0],[[.2,0],[.24,.3],[.25,.52],[.07,.68]],9,1.2).box([.22,1.36,.28],[.6,.12,.12]).box([.22,1.36,-.28],[.6,.12,.12]).box([.12,.75,.26],[.5,.16,.16]).box([.12,.75,-.26],[.5,.16,.16]),e.use(b(S)).turned([-.1,1.6,0],[[.1,0],[.17,.1],[.15,.26],[.01,.33]],10).use(T).box([.06,1.74,0],[.06,.1,.22]),e.use(N(!1)).box([-1,1.32,.16],[.14,.16,.2]).use(N(!0)).box([-1,1.32,-.16],[.14,.16,.2]),e.use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([.84,1.02,0],[.1,.2,.26]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([-1.02,.8,0],[.06,.12,.3]),e.build()}function pe(){const e=P(),o=13480836,r=13653626,a=1.02;e.use(b(r)).box([0,.68,0],[5,.72,a*2]).use(b(o)),M(e,-2.5,1.5,1.04,2.5,a,.94,.06,.1),M(e,1.4,2.5,1.04,1.16,.98,.9,0,.1),e.use(T),M(e,1.42,2.42,1.12,2.06,.94,.82,0,.62),e.use(b(o)),M(e,.6,1.9,2.05,2.5,.93,.88,0,.2);for(const t of[-1,1]){e.use(H(16764806,1.3)).box([-.7,1.66,t*a],[1.9,.66,.03]);for(let s=0;s<8;s++)e.use(b(s%2?S:r)).box([-1.6+s*.26,2.1,t*(a+.16)],[.26,.07,.4]);e.use(b(S)).box([-.7,1.3,t*(a+.08)],[2.1,.06,.24]);for(let s=0;s<11;s++)e.use(H([16734826,16765514,5951743][s%3],2.6)).box([-2.3+s*.37,2.44,t*.97],[.1,.1,.08]);e.use(b(9062954)).box([-2.05,1.5,t*a],[.34,.5,.04]).use(b(10477752)).box([-2.05,1.86,t*a],[.42,.26,.05])}e.use(b(S)).box([-.7,2.54,0],[1.1,.1,1.1]),e.use(b(D)).box([-2.05,2.64,0],[.84,.35,.88]).box([-2.48,2.86,0],[.56,.55,.62]);for(let t=0;t<6;t++){const s=t*Math.PI/3,c=2.86+.195*Math.sin(s),l=.195*Math.cos(s);e.use(b(4673889)).box([-3,c,l],[1.06,.11,.11]).use(H(16717888,4)).box([-3.54,c,l],[.05,.09,.09])}return _(e,-2.52,2.52,.72,.7),R(e,[-1.6,1.62],.92,.36),e.build()}function Le(){const e=P();e.use({kind:m.gloss,colour:13208133,extra:3}).turned([0,0,0],[[.03,0],[.72,1.55],[.8,1.6],[.8,1.74],[.7,1.76]],14);for(let o=0;o<7;o++){const r=o/7*Math.PI*2,a=r+1.2;e.use({colour:9394728}).wire([Math.cos(r)*.1,.18,Math.sin(r)*.1],[Math.cos(a)*.72,1.52,Math.sin(a)*.72],.025).wire([Math.cos(a)*.1,.18,Math.sin(a)*.1],[Math.cos(r)*.72,1.52,Math.sin(r)*.72],.025)}return e.use({kind:m.gloss,colour:16037574,extra:3,glow:0}).turned([0,1.62,0],[[.7,0],[.86,.2],[.78,.52],[.5,.8]],14).use({kind:m.gloss,colour:16183004,extra:3}).turned([0,2.2,0],[[.5,0],[.66,.2],[.56,.5],[.24,.74],[.02,.9]],14),e.use({colour:4859412}).box([.34,2.95,.1],[.16,.95,.16]).use(H(14160938,.7)).turned([-.05,3.02,0],[[.02,0],[.16,.1],[.16,.22],[.02,.32]],10),e.build()}function ve(){const e=P();e.use(b(U)).box([0,.8,0],[6,.9,2.1]),M(e,-3,1.5,1.2,2.75,1.05,1,.04,.1),M(e,1.4,3,1.2,1.4,1.03,.96,0,.1),e.use(T),M(e,1.44,2.92,1.36,2.3,1,.88,0,.7),e.use(b(U)),M(e,.8,2.3,2.3,2.75,.98,.94,0,.2),J(e,-2.8,1.4,1.05,1.07,.42);for(const o of[-1,1])e.use(b(S)).box([-.8,1.9,o*1.05],[2.6,.2,.04]).use({colour:460811}).box([-.8,2.3,o*1.03],[1.9,.3,.05]),e.use(N(o>0)).box([1.3,2.88,o*.5],[.34,.22,.8]);return _(e,-3.02,3.02,.8,.78),R(e,[-1.9,1.95],.98,.4),e.build()}function he(){const e=P(),o={colour:723466};return e.use(o),M(e,-2.2,2.1,.18,.62,.86,.8,.1,.3),M(e,-1.5,.7,.62,1.05,.7,.46,.5,.5),e.use({colour:2364688}).box([1.4,.72,.1],[1,.05,1.3],.3).box([-1.7,.75,-.2],[.8,.05,1.2],-.4),e.use(H(16734740,1.6)).box([-.4,.66,0],[1.5,.1,1]).use(Y).box([-1.3,.2,.95],[.6,.24,.5],.5).box([1.5,.24,-.9],[.6,.5,.2],.3),e.build()}function Ae(){const e=P(),o=(s,c,l)=>[s,c,l];e.use(b(11680290)).box([4.4,1.35,0],[1.9,1.7,2.3]).use(T).box([5.36,1.75,0],[.04,.7,1.9]).use({colour:D}).box([-.6,.72,0],[9.6,.3,1.7]);const r=12,a=1.12,t=(s,c,l=a)=>o(c,2+Math.cos(s/r*Math.PI*2)*l,Math.sin(s/r*Math.PI*2)*l);for(let s=0;s<r;s++)e.use(b(s===2||s===9?15769632:13159634)).quad(t(s+1,-5.2),t(s+1,3.1),t(s,3.1),t(s,-5.2)),e.use(b(le)).quad(t(s,-5.2),t(s,-5.5,.5),t(s+1,-5.5,.5),t(s+1,-5.2)).quad(t(s+1,3.1),t(s+1,3.3,.5),t(s,3.3,.5),t(s,3.1));return _(e,-5.5,5.4,.8,.85),R(e,[-4.2,-3.1,2.6,4.5],1.02,.46),e.build()}function Se(){const e=P();e.use(b(U)),M(e,-4.2,3.4,0,1.6,1.5,1.25,.3,1.1),e.use(b(S)),M(e,-3.8,2.4,1.6,2,1.2,.8,.3,.6),e.use(T),M(e,2.2,4.3,.5,1.5,1.2,.9,0,1.2),J(e,-3.6,2,.5,1.5,.46);for(const o of[-3,2.4])for(const r of[-1,1])e.use({colour:D}).box([o,.9,r*1.9],[.4,.24,1]).turned([o,.5,r*3.1],[[1.2,0],[1.3,.3],[1.2,.7],[1.05,.7],[1.05,.1]],14).use(H(5818623,2.6)).turned([o,.46,r*3.1],[[.9,.02],[.05,0]],12);for(const o of[-1,1])e.use(N(o>0)).box([-1,2.1,o*.5],[.5,.22,.7]).use(H(15266559,8)).box([3.6,.1,o*.6],[.3,.14,.3]);return e.use(H(16747050,3)).box([-.4,-.04,0],[2.6,.05,1.7]),e.build()}function Te(){const e=P(),o=b(1120034),r=b(4740199),a={colour:D};for(const t of[-1,1]){const s=t<0?1:2,c=t<0?3:4,l=(i,n)=>({...i,sway:n});e.use(l(a,s)).box([0,.62,t*.17],[.13,.42,.13]).use(l(o,s)).box([.01,.3,t*.17],[.24,.36,.2]).use(l(r,s)).box([.13,.4,t*.17],[.04,.16,.16]).use(l(a,s)).box([.06,.06,t*.17],[.42,.12,.24]),e.use(l(r,c)).box([0,1.42,t*.42],[.48,.31,.32]).use(l(a,c)).box([0,1.18,t*.43],[.12,.3,.12]).use(l(o,c)).box([0,.92,t*.43],[.2,.32,.2]),t<0?e.use(l(a,c)).box([0,.7,t*.43],[.16,.14,.16]):e.use(l(a,c)).turned([0,.5,t*.43],[[.06,0],[.09,.02],[.09,.3],[.13,.34]],8).use(l(H(16761402,5),c)).turned([0,.6,t*.43],[[.1,0],[.1,.05]],8).box([0,.49,t*.43],[.08,.02,.08])}e.use(a).box([0,.84,0],[.22,.16,.36]).use(o).box([0,1.02,0],[.3,.22,.42]).use(r).box([0,1.32,0],[.46,.46,.69]).use(o).box([.22,1.36,0],[.03,.26,.4]).box([-.27,1.3,0],[.16,.4,.4]);for(let t=0;t<6;t++)e.use(b(t%2?15122970:S)).box([.16,1.12,-.18+t*.072],[.02,.07,.072]);e.use(H(5818623,4)).box([.245,1.4,.1],[.02,.1,.08]),e.use({...a,sway:6}).box([0,1.56,0],[.12,.1,.14]).use({...r,sway:6}).box([.02,1.7,0],[.28,.2,.32]).use({...T,sway:6}).box([.165,1.7,0],[.02,.12,.28]),e.use({...H(16715813,12),sway:6}).box([.183,1.7,0],[.024,.036,.3]),e.use({...o,sway:6}).box([.11,1.79,0],[.23,.056,.4]);for(const t of[-1,1])e.use(b(1844531)).box([-.13,1.52,t*.32],[.36,.24,.12]),e.use(H(14822179,3)).box([.242,1.32,t*.23],[.03,.032,.09]);return e.build()}function Ve(){const e=P(),o=14;e.use({kind:m.gloss,colour:12089876,extra:2,glow:0}).turned([0,0,0],[[.2,0],[.46,.1],[.52,.28],[.42,.5],[.2,.64],[.12,.7],[.2,.8]],o);for(let r=0;r<o;r++){const a=r/o*Math.PI*2;e.use(H(16757790,.3)).wire([Math.cos(a)*.47,.4,Math.sin(a)*.47],[Math.cos(a+.5)*.13,.7,Math.sin(a+.5)*.13],.022)}return e.build()}const Ue=()=>[pe(),ue(),fe(),ve(),he()],Ee=["icecream","police","bike","wagon","wreck"];function Oe(){const e=P();for(const o of[-1,1])e.use({sway:o<0?1:2,extra:2}).box([0,.42,o*.1],[.17,.84,.15]).use({sway:o<0?1:2,extra:4,colour:1381658}).box([.05,.05,o*.1],[.27,.1,.12]);e.use({extra:1}).turned([0,.76,0],[[.13,0],[.17,.1],[.17,.3],[.2,.52],[.16,.64],[.06,.7]],9,1.3);for(const o of[-1,1])e.use({sway:o<0?3:4,extra:1}).box([0,1.1,o*.27],[.11,.56,.1]);e.use({extra:3}).turned([.02,1.46,0],[[.04,0],[.1,.05],[.115,.14],[.1,.23],[.02,.28]],9),e.use({extra:5}).turned([-.015,1.55,0],[[.12,0],[.13,.08],[.1,.19],[.01,.23]],9),e.use({sway:6,extra:6}).box([-.02,.98,.34],[.3,.3,.1]),e.use({sway:5,extra:4,colour:2369066}).box([.12,1.7,0],[.02,.8,.02]),e.use({sway:7,extra:8,colour:1776930}).box([.03,.8,.27],[.07,.2,.06]).use({sway:7,extra:9,colour:1776930}).box([.02,.66,.27],[.05,.16,.05]),e.use({sway:8,extra:8,colour:791600}).turned([0,1.67,0],[[.13,0],[.17,.06],[.15,.1],[.01,.12]],9).box([.14,1.68,0],[.12,.02,.2]);for(let o=0;o<8;o++){const r=o/8*Math.PI*2,a=(o+1)/8*Math.PI*2,t=(s,c,l)=>[.12+Math.cos(s)*c,l,Math.sin(s)*c];e.use({sway:5,extra:7,seed:o%2?.3:0,kind:m.cloth}).quad(t(a,.62,1.88),t(r,.62,1.88),t(r,.36,2.08),t(a,.36,2.08)).quad(t(a,.36,2.08),t(r,.36,2.08),t(r,.01,2.16),t(a,.01,2.16))}return e.build()}function Ne(){const e={kind:m.gloss,extra:1},o={kind:m.gloss,colour:724500,extra:2},r={colour:855312},a=(u,v,f,h,x)=>{for(const d of[-1,1])u.use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([f,h,d*x],[.12,.17,.34]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([v,h+.08,d*x],[.1,.16,.36])},t=(u,v,f,h,x=.33)=>{u.use(r);for(const d of[v,f])for(const y of[-1,1])u.box([d,x,y*h],[x*1.8,x*1.9,.2])},s=P();{const u=s,v=(f,h,x,d,y,p,g,z)=>{const w=(q,k,C)=>[q,k,C];u.quad(w(f,x,y),w(h,x,y),w(h-z,d,p),w(f+g,d,p)).quad(w(h,x,-y),w(f,x,-y),w(f+g,d,-p),w(h-z,d,-p)),u.quad(w(h,x,y),w(h,x,-y),w(h-z,d,-p),w(h-z,d,p)).quad(w(f,x,-y),w(f,x,y),w(f+g,d,p),w(f+g,d,-p)),u.quad(w(f+g,d,p),w(h-z,d,p),w(h-z,d,-p),w(f+g,d,-p))};u.use(e),v(-2.22,2.22,.28,.62,.84,.88,.02,.04),v(-2.2,2.18,.62,.88,.88,.78,.16,.34),u.use(o),v(-1.75,1,.88,1.36,.76,.58,.42,.72),u.use(e),v(-1.3,.28,1.35,1.42,.6,.54,.05,.05),a(u,-2.2,2.2,.62,.62),t(u,-1.35,1.4,.8),u.use({kind:m.lamp,colour:16761962,glow:4,extra:22}).box([-.45,1.5,0],[.2,.17,.5])}const c=P();{const u=c;u.use(e).turned([.1,.22,0],[[.3,0],[1.9,.12],[2.3,.34],[1.7,.62],[.6,.74]],18,.43).box([-1.7,.62,0],[1.4,.22,1.7]).box([-2.2,.86,0],[.4,.06,1.9]),u.use(o).turned([.35,.72,0],[[1.15,0],[.95,.26],[.4,.4],[.01,.42]],16,.62);for(const v of[-1,1])u.use({kind:m.lamp,colour:5818623,glow:2.4}).box([-.2,.3,v*1],[1.7,.05,.06]).use({kind:m.lamp,colour:v>0?16718370:2775807,glow:14,extra:25,seed:v>0?0:.5}).box([.2,1.2,v*.4],[.34,.2,.66]);a(u,-2.4,2.25,.5,.5)}const l=P();{const u=l;u.use(e).box([0,.62,0],[4.8,.7,1.7]).box([-.55,1.45,0],[3.7,1.15,1.66]).use(o).box([1.62,1.28,0],[.8,.72,1.52]).box([-.6,1.55,0],[2.6,.5,1.7]).use({colour:12106429}).box([-.6,2.06,0],[3.2,.06,1.3]),a(u,-2.42,2.42,.68,.62),t(u,-1.55,1.6,.8)}const i=P();{const u=i;u.use(e).box([0,1.05,0],[10.4,1.4,2.4]).box([0,2.85,0],[10.3,.4,2.36]).use({colour:16770749,glow:1.5,kind:m.lamp,extra:23}).box([0,2.2,0],[10.2,.92,2.3]).use(o).box([5.09,2.2,0],[.16,.87,2.2]).use({colour:13159116}).box([-1.5,3.12,0],[2.6,.24,1.6]).box([2.4,3.1,0],[1.4,.18,1.3]).use({colour:16756804,glow:4,kind:m.lamp}).box([5.22,2.82,0],[.06,.28,1.7]),a(u,-5.22,5.24,.75,.9),t(u,-3.2,3.4,1.12,.46)}const n=P();return n.use(e).box([-.35,.62,0],[1,.3,.3]).box([.55,.7,0],[.18,.8,.34]).use(r).box([.72,.26,0],[.5,.5,.11]).box([-.66,.26,0],[.5,.5,.12]).use({extra:1,colour:2765120}).turned([-.2,.78,0],[[.17,0],[.2,.3],[.22,.5],[.06,.66]],8,1.2).use({kind:m.gloss,colour:14210252,extra:2}).turned([-.16,1.4,0],[[.1,0],[.16,.1],[.14,.24],[.01,.31]],9).use({colour:10107434}).box([-.82,1,0],[.44,.44,.44]).use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([.78,.95,0],[.1,.16,.2]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([-.92,.7,0],[.06,.12,.2]),[s.build(),l.build(),i.build(),n.build(),c.build()]}function Ie(){const e=P(),o={kind:m.gloss,colour:855571,extra:3},r={kind:m.gloss,colour:12172482,extra:3};e.use(o).box([0,.56,0],[6.6,.5,1.8]).box([0,.86,0],[6.4,.14,1.68]),e.use({kind:m.gloss,colour:724500,extra:2}).box([-.35,1.13,0],[4.3,.42,1.42]).use(o).box([-.4,1.37,0],[4.1,.08,1.36]);for(const a of[-1.5,-.3,.9])e.box([a,1.14,0],[.12,.44,1.46]);e.use(r).box([0,.6,0],[6.5,.05,1.84]).box([3.31,.55,0],[.05,.3,.8]);for(const a of[-1,1]){e.use({kind:m.lamp,colour:16773590,glow:9,extra:20}).box([3.3,.62,a*.66],[.12,.17,.34]).use({kind:m.lamp,colour:16718866,glow:5,extra:21}).box([-3.3,.68,a*.66],[.1,.16,.4]),e.use({colour:855312});for(const t of[-2.2,2.2])e.box([t,.33,a*.82],[.6,.62,.2])}return e.build()}function Fe(){const e=P();return e.use({kind:m.gloss,colour:11186872,extra:3}).box([0,.9,0],[17.6,1.2,2.8]).box([0,2.95,0],[17.4,.5,2.76]).use({colour:10104634,kind:m.gloss,extra:3}).box([0,1.42,0],[17.62,.2,2.84]),e.use({colour:16773330,glow:2.2,kind:m.lamp,extra:23}).box([0,2.1,0],[17.2,1.2,2.72]).use({colour:13225168}).box([-3,3.3,0],[4,.3,1.8]).box([4,3.3,0],[4,.3,1.8]),e.build()}const de=(e,o)=>[e[0]-o[0],e[1]-o[1],e[2]-o[2]],j=(e,o)=>[e[1]*o[2]-e[2]*o[1],e[2]*o[0]-e[0]*o[2],e[0]*o[1]-e[1]*o[0]],K=(e,o)=>e[0]*o[0]+e[1]*o[1]+e[2]*o[2],ae=e=>{const o=Math.hypot(...e);return[e[0]/o,e[1]/o,e[2]/o]};function $e(e,o,r,a,t,s=0){const c=ae(de(o,r)),l=ae(j([0,1,0],c)),i=j(c,l),n=Math.cos(s),u=Math.sin(s),v=l.map((k,C)=>k*n+i[C]*u),f=j(c,v),h=1/Math.tan(a*Math.PI/360),x=1,d=420,y=(d+x)/(x-d),p=2*d*x/(x-d),g=h/t,z=-K(v,o),w=-K(f,o),q=-K(c,o);for(let k=0;k<3;k++)e[k*4]=v[k]*g,e[k*4+1]=f[k]*h,e[k*4+2]=c[k]*y,e[k*4+3]=-c[k];return e[12]=z*g,e[13]=w*h,e[14]=q*y+p,e[15]=-q,[-c[0],-c[1],-c[2]]}function Be(e,o,r,a,t){const s=l=>e[l]*o+e[4+l]*r+e[8+l]*a+e[12+l],c=s(3)+t*2;return Math.abs(s(0))<c&&Math.abs(s(1))<c}const De=e=>[16,8,0].reduce((o,r)=>o|Math.round(((e>>r&255)/255)**2.2*255)<<r,0);function Re(){const e=(a,t,s)=>{const c=document.createElement("canvas");c.width=a,c.height=t;const l=c.getContext("2d"),i=l.createImageData(a,t);for(let n=0;n<t;n++)for(let u=0;u<a;u++){const v=(n*a+u)*4;i.data[v]=i.data[v+1]=i.data[v+2]=255,i.data[v+3]=Math.round(Math.max(0,Math.min(1,s((u+.5)/a,(n+.5)/t)))*255)}return l.putImageData(i,0,0),ie.from(c,!0)},o=e(128,128,(a,t)=>{const s=((a-.5)**2+(t-.5)**2)*4;return Math.max(0,1-s)**2/(1+5*s)}),r=e(128,64,(a,t)=>{const s=Math.abs(t-.5)*2,c=.16+.74*a;return Math.exp(-((s/c)**2)*2.6)*Math.min(1,a*14)*(1-a)**1.3*(1-s**6)});return{round:o,beam:r}}const Z=ee.VERTEX|ee.COPY_DST,re=({data:e})=>{const o=new X({data:e,usage:Z}),r=(a,t)=>({buffer:o,format:a,stride:64,offset:t*4});return{aPosition:r("float32x3",0),aNormal:r("float32x3",3),aUV:r("float32x2",6),aColour:r("float32x4",8),aLook:r("float32x4",12)}};function _e(e){const o=new Float32Array(e*4),r=new Float32Array(e*4),a=[o,r].map(s=>new X({data:s,usage:Z}));let t=0;return{place:o,habit:r,own:{iPlace:{buffer:a[0],format:"float32x4",stride:16,offset:0,instance:!0},iHabit:{buffer:a[1],format:"float32x4",stride:16,offset:0,instance:!0}},clear(){t=0},add(s,c,l,i,n,u,v,f){if(t>=e)return;const h=t++*4;o[h]=s,o[h+1]=c,o[h+2]=l,o[h+3]=i,r[h]=n,r[h+1]=u,r[h+2]=v,r[h+3]=f},send(s){if(s.visible=t>0,s.geometry.instanceCount=t,t)for(const c of a)c.update()},get used(){return t}}}const Ge=({data:e,indices:o},r)=>({data:e,indices:o.filter(a=>r(e[a*16+12],e[a*16+13],e[a*16+14]))}),We=e=>new Q({attributes:re(e),indexBuffer:e.indices}),je=(e,o)=>new Q({attributes:{...re(e),...o.own},indexBuffer:e.indices,instanceCount:1});function Ke(e,o=!0){const r={buffer:new X({data:new Float32Array([-1,-1,1,-1,1,1,-1,1]),usage:Z}),format:"float32x2",stride:8,offset:0},{iPlace:a}=e.own;return new Q({attributes:o?{aPosition:r,...e.own}:{aPosition:r,iPlace:a},indexBuffer:new Uint32Array([0,1,2,0,2,3]),instanceCount:1})}function Qe(){const e=o=>Object.assign(new ne,{depthTest:!0,depthMask:!0,culling:!0,blend:!1},o);return{solid:e({}),flipped:e({clockwiseFrontFace:!0}),twoSided:e({culling:!1}),thin:e({depthMask:!1,culling:!1,blend:!0,blendMode:"normal"})}}const Xe=({fans:e,clubs:o,share:r},a,t)=>a<e*.6?o[t<r?0:1]:-1,se=1e5,xe=ce.map(({shirt:e})=>`vec3(${[16,8,0].map(o=>((e>>o&255)/255)**2.2*.62).map(o=>o.toFixed(3)).join()})`),F=(e,o)=>`${I}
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
}`,Ye=F(`uniform float uHoles;
uniform vec4 uHole[24];`,`
  // Whatever has been broken or carried off: see gone in core/heist/set.ts.
  for (int i = 0; i < int(uHoles + .5); i++) if (all(greaterThan(p, uHole[i * 2].xyz)) && all(lessThan(p, uHole[i * 2 + 1].xyz))) p = vec3(0., -9., 0.);
  // Where nobody in particular lives, the ordinary windows show.
  if (aLook.x > 13.5 && uAtHome.x < -.5 && aLook.y != 5.) p = vec3(0., -9., 0.);
  float loose = aLook.z * uWind;
  p.xz += vec2(.9, .45) * loose * (.05 * sin(uTime * 2.1 + p.x * .7 + p.z * .9) + .03 * sin(uTime * 5.3 + p.x * 2.1 + p.y * 3.));
  p.y += loose * .02 * sin(uTime * 3.7 + p.x * 1.9);
  // The near signals and lamps are gone while there is a fight behind them.
  if (uSignals.x > 8. && abs(p.x) > 4.2 && abs(p.x) < 10.4 && p.z > 4.9 && p.z < 19. && p.y > .01 && aLook.x < 6.5) p = vec3(0., -9., 0.);
  // Rubbish piles up, and fires are lit, only as far as the street has been let go.
  if ((aLook.w > 23.5 && aLook.w < 24.5 && aLook.y > uGrit * 1.1) || (aLook.w > 26.5 && aLook.w < 27.5 && aLook.x != 2. && uGala < .02) || (aLook.x > 5.5 && aLook.x < 6.5 && aLook.w > 8.5 && aLook.w < 9.5 && uGrit < .12)) p = vec3(0., -9., 0.);`),Je=F(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, z, turn, step. iHabit: seed, pace, umbrella (2 is a red one), height (with twenty more for every metre off the ground).
  // Below nothing, the third says what they wear or hold: a gown (1, 3, 4), a dinner jacket (2), a camera (5), or a part in
  // the chase: police (6), robber (7), robot (8) or passer-by (9), or the bright coat and helmet of the night shift (10). Tenths of those say how they stand: see POSE in core/shots.ts.
  const vec3 SHIRTS[8] = vec3[8](${xe.join()});
  float part = aLook.z, role = aLook.w, club = floor(iHabit.x / ${se}.), seed = iHabit.x - club * ${se}., stride = min(1., iHabit.y / 1.3) * .62, wears = -iHabit.z, pose = 0.;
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
  if (aLook.z > 7.5 && (wears < 5.5 || wears > 6.5 && wears < 9.5)) p = vec3(0., 1., 0.);
  // Crouched behind something, or with nothing left in the battery.
  if (drama && pose > 2.5 && pose < 3.5) { p.y *= .62; p.x += .1 * p.y; }
  if (drama && pose > 5.5) p.x += .16 * max(0., p.y - .8) * max(0., p.y - .8);
  if (wears > 8.5 && wears < 9.5 && pose > 3.5 && pose < 4.5) p.y += .16 * abs(sin(uTime * 6. + seed));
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
  // On the night of a match: a coat, a hat or an umbrella in the colours of the club, and seldom all of them.
  if (club > .5) {
    vec3 shirt = SHIRTS[int(club) - 1];
    if (role < 1.5 && k < .72 || role > 4.5 && role < 5.5 && k > .5 || role > 6.5 && role < 7.5 && k < .6) { vColour.rgb = shirt; if (role > 6.5) vOwn.y = .22; }
  }
  vOwn.x = 1.; vLook.z = 0.; if (role < 6.5) vLook.w = 0.;
  if (wears > 5.5 && wears < 7.5) {
    // Dark blue with a pale collar, or stripes and a mask.
    if (role < 2.5) vColour.rgb = wears < 6.5 ? vec3(.012, .024, .085) : role < 1.5 ? vec3(.012) : vec3(.03, .03, .04);
    if (wears > 6.5 && role < 1.5) vLook.w = 6.;
    if (wears > 6.5 && role > 4.5 && role < 5.5) vColour.rgb = vec3(.01);
    if (role > 8.5) { vLook.x = 6.; vLook.w = 18.; vColour = wears < 6.5 ? vec4(.1, .7, 1., 5.) : vec4(1., .08, .22, 5.); if (pose > 5.5) vColour.a = .1; }
  }
  // Orange with bands that catch the light.
  if (wears > 9.5) { if (role < 1.5) { vColour.rgb = vec3(.95, .20, .02); vLook.w = 7.; } else if (role < 2.5) vColour.rgb = vec3(.03, .035, .05); else if (role > 7.5) { vColour.rgb = vec3(.92, .60, .03); vLook.x = 10.; } }`),Ze=F(`in vec4 iPlace;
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
  turnBy(p, iPlace.z); turnBy(n, iPlace.z); p.xz += iPlace.xy; p.y += raised; vOwn = vec4(2., 0., 3., 1.); vLook.z = 0.;`),eo=F(`in vec4 iPlace;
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
  vOwn = vec4(2., iHabit.yzw);`),oo=F(`in vec4 iPlace;
in vec4 iHabit;`,`
  // iPlace: x, y, z, turn. iHabit: how far it slides along itself, how far it is tipped up, nothing yet, and how brightly its lamps burn.
  float c = cos(iHabit.y), s = sin(iHabit.y); p.x += iHabit.x;
  p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c); n.xy = vec2(n.x * c - n.y * s, n.x * s + n.y * c);
  turnBy(p, iPlace.w); turnBy(n, iPlace.w); p += iPlace.xyz; vOwn = vec4(2., 0., 0., iHabit.w);`);export{P as A,I as B,Ee as C,F as D,be as E,te as F,Ge as G,De as H,Ve as I,ge as J,O as K,W as L,m as M,Re as N,Fe as O,Ie as P,oe as Q,Be as R,Xe as S,se as T,oo as U,Le as a,_e as b,Se as c,Ke as d,$e as e,ye as f,Ue as g,Je as h,Ze as i,Me as j,ze as k,Pe as l,je as m,Ce as n,We as o,Oe as p,ke as q,Te as r,Qe as s,Ae as t,ae as u,Ne as v,eo as w,Ye as x,qe as y,He as z};
