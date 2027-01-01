import{l as c}from"./shaders-Fm9NbIdZ.js";import{s as o,l as v}from"./shaders-Bs5lF4pA.js";import{v as s}from"./vertices-BTW3F0CI.js";import"./index-tDr61lLc.js";import"./view-DTk-ubD5.js";import"./kits-D8xSgBLU.js";const t=`uniform vec4 uBeast;
uniform vec4 uRoof;`,n="float cloud(vec2 p) { return noise(p) * .5 + noise(p * 2.1 + 7.) * .27 + noise(p * 4.3 + 3.) * .15 + noise(p * 9.1) * .08; }",h=s(`in vec4 iPlace;
in vec4 iHabit;
out vec3 vLocal;
vec3 about(vec3 v) { return v + 2. * cross(iHabit.xyz, cross(iHabit.xyz, v) + iHabit.w * v); }`,"vLocal = p; vOwn = vec4(iPlace.xyz, iPlace.w); p = about(p * iPlace.w) + iPlace.xyz; n = about(n);"),g={vertex:h,fragment:`${o}${v}${c}
in vec3 vPlace;
in vec3 vNormal;
in vec3 vLocal;
in vec2 vUV;
flat in vec4 vLook;
flat in vec4 vOwn;
${t}
out vec4 finalColor;
${n}
float grain(vec3 q, vec3 n, float s) { vec3 w = n * n; return noise(q.yz * s) * w.x + noise(q.xz * s + 5.) * w.y + noise(q.xy * s + 9.) * w.z; }
/** Lines as fine as cracks, laid on from three sides. */
float cracks(vec3 q, float s) { return min(abs(noise(q.xy * s + 3.) - .5), min(abs(noise(q.yz * s + 11.) - .5), abs(noise(q.xz * s + 27.) - .5))); }
void main() {
  float kind = floor(vLook.x + .5), open = vUV.x, dying = uBeast.x, struck = uBeast.w; vec3 q = vLocal + vOwn.w * .37, l = vLocal, p = vPlace, n = normalize(vNormal), side = abs(n), way = normalize((uMirror < 0. ? vec3(uEye.x, -uEye.y, uEye.z) : uEye) - p), glow = vec3(0.);
  float broad = grain(q, side, 2.3), fine = grain(q, side, 17.), pores = grain(q, side, 61.), crack = cracks(q, 3.1), hair = cracks(q + 5., 9.);
  // It turns to ash from the skull outwards.
  float burnt = 0.; if (dying > 0.) { float left = 1.5 + cloud(q.xy * 2.4 + q.z * 1.7) * .9 + (kind == 1. ? 0. : .25) - dying * 1.55; if (left < .62) discard; burnt = smoothstep(.95, .62, left); }
  float deep = smoothstep(.75, .15, open);
  vec3 paint = mix(vec3(.13, .098, .062), vec3(.27, .225, .155), broad) * (.62 + .5 * fine) * mix(.55, 1., smoothstep(.0, .05, crack)) * mix(.8, 1., smoothstep(0., .03, hair)) * (1. - .35 * smoothstep(.55, .8, pores));
  // Black where the fire has been longest, and dark in every hollow.
  float char_ = smoothstep(.44, .72, broad * .75 + fine * .3 + deep * .35); paint = mix(paint, vec3(.018, .014, .012), char_ * .82); paint *= mix(1., .32, deep); if (kind == 3.) paint *= mix(vec3(1.), vec3(.10, .08, .07), smoothstep(.1, .7, l.y));
  float teeth = kind == 1. ? smoothstep(-.30, -.36, l.y) * smoothstep(1.1, 1.3, l.x) : kind == 2. ? smoothstep(-.26, -.20, l.y) * smoothstep(.6, .8, l.x) : 0.; paint = mix(paint, vec3(.42, .33, .19) * (.5 + .6 * smoothstep(.0, .22, abs(l.y + .32))), teeth);
  float bump = .0; vec3 r1 = cross(dFdy(p), n), r2 = cross(n, dFdx(p)); float det = dot(dFdx(p), r1), h = fine * .012 + pores * .004 - .012 * smoothstep(.05, .0, crack); vec3 lean = (r1 * dFdx(h) + r2 * dFdy(h)) * sign(det); n = normalize(abs(det) * n - lean * min(1., .02 / max(length(dFdx(p)), 1e-5)) + 1e-9);
  // The fire in it: it breathes, and shows through the cracks and out of the eyes.
  float breath = .72 + .28 * sin(uTime * 2.1 + q.y * 1.3), hot = uBeast.z * (.6 + .8 * noise(q.xy * 1.7 - uTime * .8)); glow += vec3(1., .20, .025) * hot * breath * (1.5 * smoothstep(.015, .0, crack) * smoothstep(.50, .68, noise(q.yz * .8 + 3.)) + .30 * deep * deep);
  if (kind == 1.) {
    vec3 e = vec3(l.x - 1.07, l.y - .27, abs(l.z) - .40); float eye = exp(-dot(e, e) * 22.), coal = exp(-dot(e + vec3(.02, 0., .10), e + vec3(.02, 0., .10)) * 190.); glow += vec3(1., .22, .03) * eye * 3. * uBeast.z + vec3(1., .62, .22) * coal * 15. * uBeast.z;
    float throat = exp(-dot(vec2(l.x - .9, l.y + .30), vec2(l.x - .9, l.y + .30)) * 5.) * smoothstep(.45, .2, abs(l.z)); glow += vec3(1., .30, .05) * throat * 2.4 * uBeast.z;
  }
  // Where the sword goes in, white gold runs out into everything it is made of.
  if (struck > 0.) { float far = kind == 1. ? length(l - vec3(.93, .82, 0.)) : 3. + .4 * length(l), front = struck * (kind == 1. ? 2.6 : 3.4), on = smoothstep(front, front - .7, far); glow += vec3(1., .66, .26) * on * (smoothstep(.055, .0, crack) * 9. + smoothstep(.02, .0, hair) * 4.) * (.7 + .3 * sin(uTime * 23. + far * 4.)) + vec3(1., .5, .12) * exp(-far * far * 9.) * 6. * exp(-struck * .8); }
  glow += vec3(1., .16, .015) * burnt * burnt * 9.; paint *= 1. - .9 * burnt;
  float towards = max(0., dot(way, n)), edge = facing(towards, 4.); vec3 fall, spec; lampsOn(p, n, way, 26., fall, spec); float sky = .42 + .58 * n.y, shut = mix(.28, 1., open);
  vec3 light = fall + gathered(p, n) * .8 + uSkyColour * (.6 + sky) + uSunColour * sunlight(p, n) + uFlash * vec3(1.5, 1.7, 2.2) * sky + vec3(.14, .17, .24) * uNight * (.6 + .4 * n.y);
  vec3 colour = paint * light * shut + spec * (.10 + .3 * edge) * shut + edge * vec3(.05, .085, .16) * uNight * (.3 + .7 * max(0., n.y * .5 + .5)) * open;
  // Inside the wall there is no street light, only the fire.
  float inside = smoothstep(uRoof.z + .1, uRoof.z - 1.6, p.z) * step(p.y, uRoof.y + .1); colour = mix(colour, paint * vec3(2.2, .42, .07) * (.4 + .6 * n.z), inside * .85);
  finalColor = vec4(min(mix(colour + glow, throughAir(colour + glow, p, gl_FragCoord.xy), smoothstep(5., 26., length(uEye - p))), vec3(24.)), 1.);
}`},r="float ragged(vec2 m, float size) { vec2 course = vec2(floor((m.x + .11 * mod(floor(m.y / .15), 2.)) / .34), floor(m.y / .15)); float a = atan(m.y, m.x); return size * (3.35 * (.80 + .28 * noise(vec2(a * 1.6 + 9., 2.)) + .16 * noise(vec2(a * 5. + 20., 7.))) + .42 * hash(course)) - length(m); }",f=`uniform vec4 uSeam;
uniform vec4 uVigil;
uniform vec4 uSpectre;
uniform vec4 uDoor;
uniform vec4 uPools[3];
/** How far it is to the nearest edge between two pieces. */
float shards(vec2 p) {
  vec2 i = floor(p), f = fract(p), near = vec2(0.), to = vec2(0.); float best = 9., edge = 9.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 g = vec2(x, y), o = g + vec2(hash(i + g), hash(i + g + 31.)) - f; float d = dot(o, o); if (d < best) { best = d; to = o; near = g; } }
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec2 g = near + vec2(x, y), o = g + vec2(hash(i + g), hash(i + g + 31.)) - f; if (dot(to - o, to - o) > 1e-5) edge = min(edge, dot(.5 * (to + o), normalize(o - to))); }
  return edge;
}
/** Where the hole was the wall is cracked. uSeam: how brightly that shows, how far the gold has run from his hand, how much of it has split again, and the clock. */
vec3 seams(vec2 m) {
  float inside = smoothstep(-.5, 1.1, ragged(m, 1.)); if (inside <= 0. || uSeam.x <= 0.) return vec3(0.);
  // It broke like a plate: straight lines that meet at corners, closer together towards the middle.
  float r = length(m); vec2 q = m * (.78 + .5 * exp(-r * r * .25)) + .16 * vec2(noise(m * 2.7), noise(m * 2.7 + 9.)); float line = min(shards(q), shards(q * 2.3 + 7.) * .5 + .010 + .05 * noise(m * 1.1 + 40.)), wide = .010 + .014 * noise(m * 5.), core = smoothstep(wide, wide * .3, line), halo = exp(-line * 34.);
  float run = length((m - vec2(.4, 3.3)) * vec2(1., .8)) + 1.1 * noise(m * 1.7 + 5.), gold = smoothstep(uSeam.y, uSeam.y - .35, run), front = exp(-pow((run - uSeam.y) * 3.5, 2.)) * step(.05, uSeam.y), split = smoothstep(.62, .50, noise(m * .7 + 31.) + .6 * (1. - uSeam.z)) * step(.01, uSeam.z);
  vec3 red = vec3(1., .10, .015) * (1.6 + 1.1 * noise(m * 3. + uSeam.w * 1.4)), shine = vec3(1., .56, .13) * (.9 + .35 * sin(uSeam.w * 2.3 + m.y * 4.)); vec3 c = mix(red, shine, gold * (1. - split)); c += red * split * 1.6; return (c * core * 2.4 + c * halo * .22 + vec3(1., .72, .32) * front * (core * 7. + halo * .8)) * inside * uSeam.x;
}`,w=e=>{const a="void main() {",i="on = lately(who, share);";if(!e.includes(a)||!e.includes(i))throw new Error("Nowhere to break the wall or wake its windows");const l=e.lastIndexOf("}");return`${e.slice(0,l)}  // The street lamps die behind him, one after another. uVigil.x is how far along the street it is dark.
  if (kind == 6. && extra > 7.5 && extra < 8.5 && vPlace.x > 20. && vPlace.x < 82. && abs(vPlace.z) < 16.) finalColor.rgb *= 1. - .97 * (1. - uVigil.z) * smoothstep(vPlace.x, vPlace.x + 2.5, uVigil.x);
  // Behind the doors there is only white light, and men in hoods who wait in it.
  if (kind == 6. && extra > 29.5 && extra < 30.5) {
    float mist = noise(vPlace.xy * vec2(1.1, .7) + vec2(0., -uVigil.w * .5)); vec3 c = vec3(1., .93, .84) * (.42 + .55 * mist + .6 * exp(-abs(vPlace.y - 2.4) * .8));
    for (int i = 0; i < 5; i++) { float f = float(i), x = vPlace.x - 51. - (f - 2.) * .78, y = vPlace.y - 1.6 + .12 * mod(f, 2.), tall = 1.0 + .07 * hash(vec2(f, 3.)); y /= tall; x -= .02 * sin(uVigil.w * .7 + f);
      float w = y < 1.28 ? mix(.37, .27, smoothstep(0., 1.1, y)) + .012 * sin(y * 9. + f * 2.) : y < 1.5 ? mix(.27, .135, smoothstep(1.26, 1.5, y)) : .155 * sqrt(max(0., 1. - pow(max(0., y - 1.58) / .30, 1.7))); c *= 1. - .992 * smoothstep(.025, -.015, abs(x + .03 * step(1.45, y) * (f - 2.) * .5) - w) * step(y, 1.88) * uDoor.y; }
    finalColor.rgb = c * uDoor.x * 1.5;
  }
  // Searchlights on the front of the house.
  if (kind != 6. && abs(vPlace.x - 51.) < 17. && vPlace.z > -26. && vPlace.z < -8.) for (int i = 0; i < 3; i++) { vec4 s = uPools[i]; float d = length(vPlace.xy - s.xy) / max(.1, s.z); finalColor.rgb += (finalColor.rgb * 1.5 + vec3(.030, .036, .044)) * s.w * smoothstep(1.05, .72, d) * max(0., vNormal.z); }
  // A soft, enlarged impression of the live skull against adjacent stone.
  // It is deliberately not a second shadow render or full-screen pass.
  if (uSpectre.w > .001 && (kind == 2. || kind == 0.) && abs(vPlace.x - uTorn.x) > 5. && abs(vPlace.x - uTorn.x) < 32. && vPlace.y > 5. && abs(vPlace.z - uTorn.z) < 30.) {
    vec2 q = vec2(vPlace.x - (uSpectre.x + 12.), vPlace.y - (uSpectre.y + 3.));
    float skull = length(q / vec2(6.2, 4.5));
    float jaw = length((q + vec2(1.5, 3.2)) / vec2(3.9, 2.1));
    float shade = 1. - smoothstep(.78, 1.18, min(skull, jaw));
    finalColor.rgb *= 1. - shade * .36 * uSpectre.w * bare;
  }
  if (abs(vPlace.z - uTorn.z) < .25 && abs(vPlace.x - uTorn.x) < 5. && vNormal.z > .5) finalColor.rgb += seams(vPlace.xy - uTorn.xy);
}`.replace(a,`uniform vec4 uTorn;
${r}
${f}
void main() {
  if (uTorn.w > 0. && abs(vPlace.z - uTorn.z) < 1.4 && abs(vPlace.x - uTorn.x) < 5. && ragged(vPlace.xy - uTorn.xy, uTorn.w) > 0.) discard;
  if (abs(vLook.w - 29.) < .5 && abs(vPlace.x - 51.) < uDoor.x * 2.1) discard;`).replace(i,`on = lately(who, share);
      // A few residential lights come on as their occupants notice the creature.
      if (!shop && home > .5 && uVigil.y > .001 && abs(p.x - uTorn.x) < 48. && abs(p.z - uTorn.z) < 38.) {
        float notice = smoothstep(.64, .86, hash(who * 73. + 8.));
        float wake = smoothstep(.12 + .45 * hash(who * 11.), .78, uVigil.y);
        on = max(on, notice * wake * exp(-length(p - uTorn.xyz) * .017));
      }`)},b={vertex:s(`in vec4 iPlace;
in vec4 iHabit;
${t}
out vec2 vAt;`,"vAt = p.xy; p = vec3(p.xy * 9., -5.) + iPlace.xyz + uRoof.xyz;"),fragment:`${o}
in vec2 vAt;
in vec3 vPlace;
${t}
out vec4 finalColor;
${n}
${r}
void main() {
  // Seen where the front of the wall was, so that it can have an edge of its own.
  vec3 way = normalize(vPlace - uEye), front = vPlace + way * ((uRoof.z - vPlace.z) / min(-.05, way.z)); vec3 c = vec3(0.); vec2 m = front.xy; float t = uRoof.w, left = ragged(m - uRoof.xy - vec2(-6., -3.3), uBeast.y); if (uMirror < 0. || left < 0. || front.y > uRoof.y) discard;
  // Behind it is somewhere else: a throat of smoke lit from the far end.
  for (int i = 0; i < 6; i++) { float d = .6 + float(i) * 1.5; vec2 q = m - uRoof.xy - vec2(-6., -3.3) + way.xy / max(.15, -way.z) * d; float w = atan(q.y, q.x), l = length(q), smoke = cloud(vec2(w * 2.2 + float(i) * 3. + t * .15, l * .9 - t * (.9 + .25 * float(i)))); float ring = smoothstep(.42, .75, smoke); c += mix(vec3(.9, .06, .010), vec3(1., .42, .09), ring * ring) * ring * exp(-d * .16) * (.10 + .55 * exp(-l * l * .10)); }
  // The thickness of the wall, glowing where it broke.
  float edge = smoothstep(.7, .0, left); c += vec3(1., .22, .03) * edge * edge * 1.4 * (.6 + .6 * noise(m * 3. + t)); c = mix(c, vec3(.10, .035, .02) * (.4 + noise(m * 9.)), smoothstep(.30, .24, left) * .8);
  finalColor = vec4(c * uBeast.z, 1.);
}`},z={vertex:`${o}
in vec2 aPosition;
in vec4 iPlace;
in vec4 iHabit;
${t}
out vec2 vAt;
flat out vec2 vAsh;
void main() {
  float age = uRoof.w - iPlace.w, own = iHabit.w, on = step(0., age), slow = 1. - exp(-age * 1.7); vec3 p = uRoof.xyz + iPlace.xyz + iHabit.xyz * slow * .8 + vec3(.5 * age + .35 * sin(age * 1.3 + own * 40.), -(.42 + .5 * own) * max(0., age - .5), .35 * age + .3 * sin(age * 1.7 + own * 23.));
  p.y *= uMirror; float turn = age * (1. + 3. * own) + own * 30., size = (.018 + .060 * own * own) * on; vec2 q = aPosition * vec2(1., .35 + .65 * abs(sin(turn * .7))); q = vec2(q.x * cos(turn) - q.y * sin(turn), q.x * sin(turn) + q.y * cos(turn));
  vec4 at = uCamera * vec4(p, 1.); vec2 tall = vec2(length(vec3(uCamera[0].x, uCamera[1].x, uCamera[2].x)), length(vec3(uCamera[0].y, uCamera[1].y, uCamera[2].y))); at.xy += q * size * tall; at.y = -at.y; gl_Position = at; vAt = aPosition; vAsh = vec2(age, own);
}`,fragment:`${o}
in vec2 vAt;
flat in vec2 vAsh;
out vec4 finalColor;
void main() {
  if (length(vAt) + .5 * noise(vAt * 2.5 + vAsh.y * 50.) > 1.15) discard; float hot = exp(-vAsh.x * (1.1 + 2.4 * vAsh.y)) * (.6 + .6 * noise(vAt * 3. + uTime * 3.)), solid = smoothstep(9., 6., vAsh.x) * .92;
  finalColor = vec4((vec3(.020, .018, .020) + uSkyColour * .12 + vec3(1., .24, .03) * hot * 5.) * solid, solid);
}`};export{z as ashShader,g as boneShader,b as holeShader,w as tornHouse};
