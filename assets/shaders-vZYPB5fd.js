const e={x:-78,z:-122,size:176,tall:64},i=5,o=`#version 300 es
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
uniform float uMains;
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
`,a=`
uniform sampler2D uLow;
uniform sampler2D uHigh;
uniform sampler2D uHeights;
vec2 onMap(vec2 p) { return (p - vec2(${e.x}., ${e.z}.)) / ${e.size}.; }
vec3 lowLight(vec2 p, float lod) { return textureLod(uLow, onMap(p), lod).rgb * ${i}.; }
vec3 highLight(vec2 p, float lod) { return textureLod(uHigh, onMap(p), lod).rgb * ${i}.; }
float heightAt(vec2 p, float lod) { return textureLod(uHeights, onMap(p), lod).r * ${e.tall}.; }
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
    float s = float(i) * float(i) * .42; vec3 r = q + uSun * s; if (r.y > ${e.tall}.) break;
    clear = min(clear, clamp((r.y - heightAt(r.xz, 0.)) / (.18 + s * .05) + .5, 0., 1.));
  }
  return face * clear;
}
`,r=`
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
`,t=18,n=`${o}
in vec3 vPlace;
in vec3 vNormal;
in vec2 vUV;
in vec4 vColour;
flat in vec4 vLook;
flat in vec4 vOwn;
uniform vec4 uLamp[${t}];
uniform vec4 uTone[${t}];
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
  for (int i = 0; i < ${t}; i++) {
    vec3 to = uLamp[i].xyz - p; float reach = uLamp[i].w; if (reach <= 0.) break;
    float d2 = dot(to, to); if (d2 >= reach * reach) continue; float fade = max(0., 1. - d2 / (reach * reach)); vec3 dir = to * inversesqrt(d2 + .01);
    vec3 c = uTone[i].rgb * fade * fade / (1. + d2 * uTone[i].a); light += c * (.25 + .75 * max(0., dot(n, dir))); shine += c * pow(max(0., dot(r, dir)), 24.);
  }
  vec3 colour = paint * light + (shine * .45 + uSkyColour * .35 * facing(max(0., dot(way, n)), 4.)) * polish + glow;
  float far = length(uEye - p); colour = mix(colour, uHaze.rgb, 1. - exp(-far * uHaze.a));
  finalColor = vec4(min(colour, vec3(20.)), 1.);
}`,s=`${o}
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
}`,l=`#version 300 es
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
}`,c=`${o}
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
}`,f=`${o}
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
}`,u=`#version 300 es
in vec2 aPosition;
in vec2 aUV;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform mat3 uTransformMatrix;
void main() { gl_Position = vec4((uProjectionMatrix * uWorldTransformMatrix * uTransformMatrix * vec3(aPosition, 1.)).xy, 0., 1.); vUV = aUV; }`,v=`#version 300 es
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
}`;export{t as L,e as M,u as a,c as b,l as c,s as d,r as e,n as f,i as g,a as l,v as n,f as p,o as s};
