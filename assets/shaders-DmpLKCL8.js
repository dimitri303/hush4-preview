import{aP as j,aQ as _,aR as R,aS as N,aT as S,aU as C,aV as L,aW as $,aX as E,aY as A,aZ as q,a_ as b}from"./index-h3DAHpUH.js";import{M as g,v as V}from"./vertices-DJAhgEC3.js";import{s as z,l as B}from"./shaders-vZYPB5fd.js";import{C as M,S as U}from"./view-eF71IfqM.js";const se=r=>({steel:(n,d=.5)=>({kind:g.gloss,colour:n,sway:r,extra:d}),cloth:n=>({kind:g.cloth,colour:n,sway:r,extra:.5}),black:{kind:g.plain,colour:1382171,sway:r,extra:.3},flesh:{kind:g.leaf,colour:8153690,sway:r},bone:{kind:g.leaf,colour:11904644,sway:r,extra:1},light:(n,d,c)=>({kind:g.lamp,colour:n,glow:d,sway:r,extra:c})}),le={eye:1,core:2,hot:3,beacon:4,blue:5};function re(r,n,[d,c,k],{cut:y=.22,top:i=[1,1],shift:x=[0,0],tilt:p=[0,0,0]}={}){const v=j(N(p[1]),j(_(p[0]),R(p[2]))),t=Math.min(d,k)*y,o=Math.min(c*.2,t*.7,.07),e=(a,l)=>{const w=-c/2+c*a,h=d/2*(1+(i[0]-1)*a)-l,f=k/2*(1+(i[1]-1)*a)-l,m=Math.min(t,h*.9,f*.9),H=x[0]*a,T=x[1]*a;return[[h,-f+m],[h,f-m],[h-m,f],[-h+m,f],[-h,f-m],[-h,-f+m],[-h+m,-f],[h-m,-f]].map(([D,W])=>$(n,E(v,[D+H,w,W+T])))},s=[e(0,o),e(o/c,0),e(1-o/c,0),e(1,o)];for(let a=0;a<3;a++)for(let l=0;l<8;l++){const w=(l+1)%8,h=s[a],f=s[a+1];r.quad(h[w],h[l],f[l],f[w])}const u=(a,l)=>{for(const[w,h,f,m]of[[0,1,2,7],[7,2,3,6],[6,3,4,5]])l?r.quad(a[m],a[f],a[h],a[w]):r.quad(a[w],a[h],a[f],a[m])};return u(s[3],!0),u(s[0],!1),r}function G(r,n,d,c,k=c,y=8){const i=S(C(d,n)),x=S(L(Math.abs(i[1])>.9?[1,0,0]:[0,1,0],i)),p=L(i,x),v=(e,s)=>Array.from({length:y},(u,a)=>{const l=a/y*Math.PI*2;return $($(e,x,Math.cos(l)*s),p,Math.sin(l)*s)}),t=v(n,c),o=v(d,k);for(let e=0;e<y;e++){const s=(e+1)%y;if(r.quad(t[e],t[s],o[s],o[e]),e%2===0){const u=(e+2)%y;r.quad(d,o[e],o[s],o[u]).quad(n,t[u],t[s],t[e])}}return r}function ce(r,n,d){for(let c=1;c<n.length;c++)G(r,n[c-1],n[c],d,d,6);return r}function I({data:r,indices:n},d){const c=[],k=(i,x,p)=>{const v=[[i,x,p],[x,p,i],[p,i,x]].map(([o,e,s])=>({p:o,q:e,r:s,d:Math.hypot(o[0]-e[0],o[1]-e[1],o[2]-e[2])})).sort((o,e)=>e.d-o.d)[0];if(v.d<=d){c.push([...i],[...x],[...p]);return}const t=v.p.map((o,e)=>e<12?(o+v.q[e])/2:o);k(v.p,t,v.r),k(t,v.q,v.r)},y=i=>Array.from(r.subarray(n[i]*16,n[i]*16+16));for(let i=0;i<n.length;i+=3)k(y(i),y(i+1),y(i+2));return c}function ve(r,[n,d,c],k,y,i=1,x=.42){const p=t=>Math.abs((t%1+1)%1-.5)*2-.5,v=I(r,x);for(const t of v){const[o,e,s]=t,u=Math.exp(-((o-n)**2+(s-c)**2)/y**2),a=Math.min(1,e*1.6)*(.35+.65*u),l=[p(o*.62+s*.45+i*.37),p(s*.7-o*.33+e*.5+i*.61),p(o*.95-s*.6+e*.4+i*.23)],w=Math.min(e*.84,u*k*Math.min(1,e/d)),h=1-u;t[0]=o+l[1]*.3*a-(o-n)*.07*h,t[1]=Math.max(.02,e-w+(l[0]*.4+l[2]*.2)*a+h*Math.abs(o-n)*.11),t[2]=s+l[2]*.26*a+u*(s-c)*.22;const f=1-.72*Math.min(1,u*(.8+l[2])+.25);for(const m of[8,9,10])t[m]=t[m]*f;t[12]===g.lamp&&(t[11]=0)}for(let t=0;t<v.length;t+=3){const[o,e,s]=v.slice(t,t+3),u=L(C(e,o),C(s,o)),a=S(Math.hypot(...u)<1e-7?[0,1,0]:u);for(let l=0;l<3;l++)v[t+l].splice(3,3,...a)}return{data:new Float32Array(v.flat()),indices:Uint32Array.from(v,(t,o)=>o)}}const he={skirt:1,cape:2,body:3,sleeve:4,collar:5},K=`uniform highp sampler2D uCloth;
vec3 thread(int first, ivec2 size, int c, int r) { return texelFetch(uCloth, ivec2(first + clamp(c, 0, size.x - 1) * size.y + clamp(r, 0, size.y - 1), 0), 0).xyz; }
vec4 bent(float k) { return .5 * vec4(-k + 2. * k * k - k * k * k, 2. - 5. * k * k + 3. * k * k * k, k + 4. * k * k - 3. * k * k * k, k * k * k - k * k); }
vec4 slope(float k) { return .5 * vec4(-1. + 4. * k - 3. * k * k, -10. * k + 9. * k * k, 1. + 8. * k - 9. * k * k, 3. * k * k - 2. * k); }
/** A smooth sheet through the threads, and which way it faces. */
vec3 sheet(vec3 p, bool cape, out vec3 n) {
  ivec2 size = cape ? ivec2(${M.wide}, ${M.long}) : ivec2(${U.wide}, ${U.long}); int first = int(p.z + .5); vec2 low = min(floor(p.xy), vec2(size - 2)), k = p.xy - low; vec4 a = bent(k.x), b = bent(k.y), c = slope(k.x), d = slope(k.y); vec3 at = vec3(0.), across = vec3(0.), down = vec3(0.);
  for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) { vec3 q = thread(first, size, int(low.x) + i - 1, int(low.y) + j - 1); at += q * a[i] * b[j]; across += q * c[i] * b[j]; down += q * a[i] * d[j]; }
  n = cross(across, down); n /= max(length(n), 1e-5); return at;
}`,Q=`uniform float uWorn;
float hole(vec2 at, float size, float many, float id, float grows) { vec2 c = floor(at / size), f = at / size - c - .5; float h = hash(c + id * 13.1), when = h / many; if (when > uWorn) return 1.; vec2 off = (vec2(hash(c + 5.3), hash(c + 9.7)) - .5) * .45; return length((f - off) * vec2(1., .6 + .8 * hash(c + 2.2))) * size - size * (.07 + .26 * grows * smoothstep(0., .5, uWorn - when) * (.4 + h * 8. * (1. - h))) * (.75 + .6 * noise(at * 23. + id)); }
/** How far it is to where the cloth has gone, and there below nought. burnt: how black the edge of a bullet hole is. */
float left(vec2 at, float r, float e, float seam, float id, float panel, out float burnt) {
  float gone = 1., free = panel < 2.5 ? 1. : 0.;
  // The hem: always a little frayed, and later in rags. Then holes, slashes, and seams that have come apart.
  if (free > .5) {
    float rags = noise(vec2(at.x * 5.3 + id * 7., at.y * .7)), threads = noise(vec2(at.x * 61., at.y * 5.)), away = .012 + .035 * rags + .02 * threads + smoothstep(.12, 1., uWorn) * ((panel < 1.5 ? .34 : .26) * rags * rags + .10 * hash(vec2(id, panel)) + .05 * threads);
    gone = min(gone, (1. - away - r) * 1.3); float open = smoothstep(seam, seam + .25, uWorn) * smoothstep(.3, .75, r); gone = min(gone, min(e, 1. - e) * .5 - open * (.05 * noise(vec2(at.y * 9., id)) + .03 * noise(vec2(at.y * 41., id))));
  }
  float shot = hole(at, .36, .34, id + panel * 3., .45), slash = hole(mat2(.8, .6, -.6, .8) * at * vec2(1., .26), .40, .42, id + panel * 5. + 2., 1.); gone = min(gone, min(shot, slash));
  burnt = smoothstep(.045, .0, shot) * .8; return gone;
}`,X=`${Q}
bool leather(vec2 at, float r, float e, float seam, float id, float panel, inout vec3 n, vec3 way, out vec3 paint, out float polish, out float burnt, out float sewn) {
  sewn = 0.; float free = panel < 2.5 ? 1. : 0., gone = left(at, r, e, seam, id, panel, burnt); if (gone < 0.) return false;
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
}`,Y=`out vec3 vRest;
flat out vec3 vAcross;
flat out vec3 vUp;
flat out vec3 vOut;`,Z=`vRest = n; { int j = b * 3; vAcross = vec3(uBone[j].x, uBone[j + 1].x, uBone[j + 2].x);
  vUp = vec3(uBone[j].y, uBone[j + 1].y, uBone[j + 2].y); vOut = vec3(uBone[j].z, uBone[j + 1].z, uBone[j + 2].z); }`,J=`uniform sampler2D uSkin;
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
}`,ee=`in vec3 vRest;
flat in vec3 vAcross;
flat in vec3 vUp;
flat in vec3 vOut;
${J}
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
}`,P=10,oe=`uniform vec4 uBone[${A*3}];
uniform float uGore;
uniform float uWhole;
vec3 onBone(vec3 p, int b) { b *= 3; vec4 q = vec4(p, 1.); return vec3(dot(uBone[b], q), dot(uBone[b + 1], q), dot(uBone[b + 2], q)); }
uniform float uBuilt;
uniform vec3 uScrap;
/** While he is put together, every part comes flying from the wreckage in its own time: see scene/heist/build.ts. */
vec3 joined(vec3 p, int b, float when) {
  if (uBuilt > 1.5) return onBone(p, b); float k = clamp((uBuilt - when) / .14, 0., 1.); if (k <= 0.) return vec3(0., -9., 0.); float far = 1. - k * k * (3. - 2. * k), c = cos(far * 4.), s = sin(far * 4.); p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c);
  return max(vec3(-99., .05, -99.), onBone(p, b) + far * (uScrap * (.35 + .9 * fract(when * 61.7)) + vec3(sin(when * 97.), .5 + .5 * sin(when * 41.), cos(when * 57.)) * vec3(4.5, 2.2, 4.5)) + vec3(0., 3. * far * k, 0.));
}`,F=`uniform vec4 uLamp[${P}];
uniform vec4 uTone[${P}];
/** Light from the fires, the searchlight and the rest: what falls on a surface, and what shines back off it. */
void lampsOn(vec3 p, vec3 n, vec3 way, float sharp, out vec3 fall, out vec3 shine) {
  fall = shine = vec3(0.); vec3 r = reflect(-way, n);
  for (int i = 0; i < ${P}; i++) {
    vec3 to = uLamp[i].xyz - p; float reach = uLamp[i].w, d2 = dot(to, to); if (reach <= 0. || d2 > reach * reach) continue;
    float fade = 1. - d2 / (reach * reach); vec3 dir = to * inversesqrt(d2 + .01), c = uTone[i].rgb * fade * fade / (1. + d2 * uTone[i].a);
    fall += c * (.06 + .94 * max(0., dot(n, dir) * .85 + .15)); shine += c * pow(max(0., dot(r, dir)), sharp);
  }
}`,O=`${oe}
${K}
uniform float uWorn;
bool isCloth(vec4 look) { return uWorn >= 0. && look.x > 6.5 && look.x < 7.5; }
vec3 hung(vec3 p, vec4 look, float soft, inout vec3 n) {
  if (look.z > 19.5) return sheet(p, look.z > 20.5, n); int b = int(look.z + .5) * 3, c = int(look.y + .5); vec4 q = vec4(n, 0.); vec3 at = onBone(p, b / 3), first = vec3(dot(uBone[b], q), dot(uBone[b + 1], q), dot(uBone[b + 2], q)); n = first; if (soft <= 0.) return at;
  vec3 two = onBone(p + vec3(0., c == 0 ? .24 : .76, 0.), c); c *= 3; n = normalize(mix(first, vec3(dot(uBone[c], q), dot(uBone[c + 1], q), dot(uBone[c + 2], q)), soft)); return mix(at, two, soft);
}`,de=V(`${O}
out vec3 vLocal;
${Y}`,`
  if (isCloth(aLook)) { p = hung(p, aLook, aColour.a, n); vLocal = vec3(aUV, aLook.y); vOwn = vec4(2., 0., 0., 0.); } else {
  int b = int(aLook.z + .5); vLocal = p + float(b) * 3.7; vec4 q = vec4(n, 0.);
  ${Z}
  // The last joint carries what is there only for a while: a door in his hand, or what is left at the shoulder.
  if (b == ${A-1} && uWhole < .5) p = vec3(0., -9., 0.); else p = joined(p, b, aLook.y);
  n = vec3(dot(uBone[b * 3], q), dot(uBone[b * 3 + 1], q), dot(uBone[b * 3 + 2], q)); vOwn = vec4(2., 0., 0., 0.); }`),fe=`${z}${B}${F}${X}
${ee}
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
}`,ue=`#version 300 es
precision highp float;
in vec3 aPosition;
in vec3 aNormal;
in vec4 aColour;
in vec4 aLook;
${O}
uniform vec4 uField;
uniform vec3 uFrom;
void main() {
  int b = int(aLook.z + .5); vec3 n = aNormal, p = isCloth(aLook) ? hung(aPosition, aLook, aColour.a, n) : b == ${A-1} && uWhole < .5 ? vec3(0., -1., 0.) : joined(aPosition, b, aLook.y); p.y = clamp(p.y, 0., uFrom.y * .8);
  vec2 on = uFrom.xz + (p.xz - uFrom.xz) * uFrom.y / (uFrom.y - p.y); gl_Position = vec4((on - uField.xy) / uField.z, 0., 1.);
}`,pe=`#version 300 es
precision highp float;
uniform vec3 uFrom;
uniform vec4 uField;
out vec4 finalColor;
void main() { finalColor = uField.w < .5 ? vec4(1., 0., 0., 1.) : vec4(0., 1., 0., 1.); }`,me=`${z}
in vec2 aPosition;
uniform vec4 uField;
out vec2 vUV;
out vec3 vPlace;
void main() { vUV = aPosition * .5 + .5; vPlace = vec3(uField.x + aPosition.x * uField.z, .012, uField.y + aPosition.y * uField.z); gl_Position = uCamera * vec4(vPlace, 1.); gl_Position.y = -gl_Position.y; gl_Position.z -= .00005 * gl_Position.w; }`,ye=`#version 300 es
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
}`,xe=`${z}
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
}`,ke=`${z}${B}${F}
in vec2 vAt;
in vec3 vPlace;
flat in vec4 vStain;
flat in float vWashed;
flat in float vDry;
uniform sampler2D uReflect;
out vec4 finalColor;
void main() {
  float kind = vStain.y, seed = vStain.z, r = length(vAt), a = atan(vAt.y, vAt.x), grown = vStain.w; vec3 p = vPlace, way = normalize(uEye - p), n = vec3(0., 1., 0.), paint, glow = vec3(0.); float solid, wet = 1.;
  // The corners of its square are always empty.
  if (r > 1.) discard;
  if (kind > ${b.crater}. - .5 && kind < ${b.crater}. + .5) {
    // Cracks run out from a dent, and the edges of the slabs stand up a little.
    vec2 q = vAt * 3.2 + seed; float ring = noise(q * 1.3) * .5 + noise(q * 3.1) * .3, spoke = abs(fract(a * 1.75 + ring * 1.1 + seed) - .5), crack = smoothstep(.10 * (1. - r) + .012, .0, spoke * r) * smoothstep(1., .5, r + ring * .4);
    float slab = abs(fract(r * 2.6 + ring * 1.6) - .5), round1 = smoothstep(.09, .01, slab) * smoothstep(.95, .4, r), dent = smoothstep(.62, .1, r + ring * .35);
    solid = clamp(max(max(crack, round1 * .8), dent * .7), 0., 1.); paint = mix(vec3(.004), vec3(.045, .043, .042), dent * noise(vAt * 23. + seed)); wet = .12; n = normalize(vec3(vAt.x * dent * 1.4, 1., vAt.y * dent * 1.4));
    solid = max(solid, .5 * smoothstep(.2, .0, abs(slab - .16)) * smoothstep(.8, .3, r) * noise(q * 5.)); 
  } else {
    float lobes = noise(vec2(a * 1.3 + seed * 3., seed)) * .22 + noise(vAt * 2.4 + seed * 5.) * .34 + noise(vAt * 7. + seed) * .12, thin = kind > ${b.spatter}. - .5 && kind < ${b.spatter}. + .5 || kind > ${b.teal}. + .5 ? 1. : 0.;
    float body = grown * (.98 - lobes) - r; solid = smoothstep(.0, .035, body);
    // Small drops round the edge.
    vec2 c = floor(vAt * 7. + seed), f = fract(vAt * 7. + seed) - .5; float drop = smoothstep(.30 * hash(c + seed), .0, length(f - .4 * (vec2(hash(c), hash(c + 3.)) - .5))) * step(.62 - .3 * thin, hash(c + 9.)) * smoothstep(1., .55, r);
    solid = max(solid, drop); float rim = smoothstep(.16, .0, body) * solid; n = normalize(vec3(-vAt.x * rim * .5 + (noise(p.xz * 5.) - .5) * .08, 1., -vAt.y * rim * .5));
    paint = kind > 1.5 && kind < 2.5 ? vec3(.006, .007, .009) : mix(vec3(.046, .0005, .0009), vec3(.078, .0009, .0015), rim); solid *= .96;
    // Old blood is brown and dull, and the rain has thinned it.
    if (kind > ${b.teal}. - .5) { paint = mix(vec3(.004, .05, .045), vec3(.004, .008, .009), vDry); glow = mix(vec3(.02, .62, .52), vec3(.05, 1., .82), rim) * exp(-vDry * 7.) * (.10 + .34 * smoothstep(.35, .75, noise(vAt * 5. + seed))); }
    else if (kind < 1.5 || kind > 3.5) paint = mix(paint, vec3(.014, .0022, .0018), vDry * .92); solid *= 1. - .38 * vDry * (.5 + noise(p.xz * 1.7)); wet *= 1. - .5 * vDry;
  }
  solid *= 1. - vWashed; if (solid < .01) discard;
  vec3 fall, shine; lampsOn(p, n, way, 90., fall, shine); vec3 light = fall + lowLight(p.xz, 0.) + highLight(p.xz, 4.) * .28 + uSkyColour + uSunColour * sunlight(p, n);
  vec2 at = gl_FragCoord.xy / uSize; vec3 seen = textureLod(uReflect, at + n.xz * .02, 1.).rgb; float edge = .10 + .8 * facing(max(0., dot(way, n)), 3.);
  vec3 colour = paint * light + (shine * .3 + seen * edge * mix(vec3(1.), paint * 8., .8)) * wet + glow; colour = throughAir(colour, p, gl_FragCoord.xy); finalColor = vec4(colour * solid, solid);
}`,we=V(`in vec4 iPlace;
in vec4 iHabit;
out vec3 vLocal;`,`
  // iPlace: where and how large. iHabit: what it is, how far it has turned, seed, and how hot it still is.
  float seed = iHabit.z; if (abs(aLook.z - iHabit.x) > .5) p = vec3(0., -9., 0.); else {
    vec3 axis = normalize(vec3(hash(seed + 1.) - .5, .35 * hash(seed + 2.), hash(seed + 3.) - .5) + 1e-3); float c = cos(iHabit.y), s = sin(iHabit.y), k = hash(seed + 5.) * 6.28;
    vLocal = p + seed; turnBy(p, k); turnBy(n, k); p = p * c + cross(axis, p) * s + axis * dot(axis, p) * (1. - c); n = n * c + cross(axis, n) * s + axis * dot(axis, n) * (1. - c); p = p * iPlace.w + iPlace.xyz; p.y = max(p.y, .015); }
  float who = floor(seed / 100.), h = hash(who); vec3 coat = h < .3 ? vec3(.03, .05, .11) : h < .55 ? vec3(.28, .20, .11) : h < .8 ? vec3(.34, .30, .24) : vec3(.05, .16, .13);
  if (aLook.w > 10.5 && aLook.w < 11.5) vColour.rgb = coat; if (iHabit.x < 1.5 && iHabit.x > .5) vColour.rgb = hash(seed) < .4 ? vec3(.012, .05, .26) : hash(seed) < .6 ? vec3(.5) : vec3(.10, .10, .11);
  vOwn = vec4(2., iHabit.w, iHabit.x, 0.);`),ge=`${z}${B}${F}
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
}`,be=`${z}
in vec2 vAt;
flat in float vSide;
out vec4 finalColor;
void main() { float a = 1. - smoothstep(.55, 1., length(vAt)); vec3 c = vSide < .5 ? vec3(.20, .003, .005) : vec3(.012, .013, .016); vec3 lit = c * (.55 + uSkyColour * 3.) + vec3(.16) * smoothstep(.35, .0, length(vAt - vec2(.2, -.35))); if (vSide > 1.5) lit = mix(vec3(.01, .16, .14), vec3(.04, 1.15, .95), smoothstep(.15, .85, length(vAt))) * (.6 + uSkyColour) + vec3(.7) * smoothstep(.30, .0, length(vAt - vec2(.35, -.30))); finalColor = vec4(lit * a, a) * .95; }`;export{le as L,he as P,ve as a,G as b,ce as c,be as d,we as e,se as f,Q as g,pe as h,ue as i,ye as j,me as k,F as l,fe as m,de as n,P as o,re as p,ke as q,ge as r,xe as s,J as t,O as w};
