import{af as v,ag as u,ah as l,P as h,A as o,ai as d,aj as f}from"./index-tDr61lLc.js";import{p as m}from"./forms-BBT0aFSU.js";import{l as x}from"./shaders-Fm9NbIdZ.js";import{o as g,m as y,v as b}from"./vertices-BTW3F0CI.js";import{s as P,l as z}from"./shaders-Bs5lF4pA.js";import{g as k}from"./street-Dc76uACk.js";import"./view-DTk-ubD5.js";import"./kits-D8xSgBLU.js";import"./flashes-Cd12rlfR.js";import"./settle-BCy_oyTf.js";const c=`uniform vec4 uPit;
float ragged(float a) { return .22 * sin(a * 3. + 1.) + .16 * sin(a * 7. + 2.6) + .09 * sin(a * 13.) + .05 * sin(a * 29. + 4.); }
`,w=`if (uPit.z < 0.) {
      vec2 d = q - uPit.xy; float r = length(d) + uPit.z - ragged(atan(d.y, d.x)), fresh = smoothstep(.05, -.05, r);
      paint = mix(paint, vec3(.017, .018, .021) * (.55 + .9 * grit) * (.9 + .2 * smoothstep(.35, .5, abs(fract(d.x / 2.4) - .5))), fresh);
      paint = mix(paint, vec3(.006), smoothstep(.13 + s, .07, abs(r)));
      paint = mix(paint, vec3(.75, .20, .05), .8 * smoothstep(.05 + s, .02, abs(r - .45)) * step(.45, fract(atan(d.y, d.x) * 7.)) * step(.35, mid));
    }
    `,j=k.replace("// Manhole covers.",w).replace("void main() {",`${c}void main() {
  { vec2 d = vPlace.xz - uPit.xy; float r = length(d); if (uPit.z > .05 && r < uPit.z + ragged(atan(d.y, d.x)) * min(1., uPit.z * .5)) discard; }`);function L(){const i=y(),r=[];i.use({kind:0,extra:0});for(let e=0;e<=40;e++){const t=e/40;r.push(Array.from({length:65},(a,s)=>{const n=s%64/64*Math.PI*2;return[Math.cos(n),-70*(1-t)**3+.015,Math.sin(n)]}))}i.skin(r.map(e=>[...e].reverse()),()=>[0,1],!0);for(let e=0;e<46;e++){const t=e/46*Math.PI*2+o(e,1)*.1,a=.35+.75*o(e,2)**2;i.use({kind:1,seed:t,colour:e%5?3421498:9079430,extra:0}),m(i,[.1+.5*o(e,3),.03+a*.16,0],[a,.16,a*(.7+.5*o(e,4))],{cut:.3,tilt:[-.25-.55*o(e,5),(o(e,6)-.5)*1.6,(o(e,7)-.5)*.4]})}for(let e=0;e<26;e++){const t=o(e,11)*6.28,a=-.3-1.6*o(e,12),s=.4+.9*o(e,13);i.use({kind:2,seed:t,colour:e%3?4861212:5988710,extra:0});const n=e%3?.018:.09;for(let p=0;p<2;p++)m(i,[-s*(.25+p*.5),a-p*p*.12,0],[s*.55,n*2,n*2],{cut:.4,tilt:[.1+p*.5,0,0]})}return i.build()}const $=b(`${c}out vec3 vLocal;`,`
  vLocal = p; float a = aLook.x > .5 ? aLook.y : atan(p.z, p.x), r = max(.01, uPit.z + ragged(a) * min(1., uPit.z * .5)), c = cos(a), s = sin(a);
  if (uPit.z < .05 || aLook.x > .5 && uPit.z > ${f.toFixed(1)} - .5 && abs(a - ${d}) < .12) p = vec3(0., -30., 0.);
  else if (aLook.x > .5) { p *= min(1., uPit.z * .4); p = vec3(uPit.x + c * (r + p.x) - s * p.z, p.y, uPit.y + s * (r + p.x) + c * p.z); n = vec3(c * n.x - s * n.z, n.y, s * n.x + c * n.z); }
  else { float depth = -p.y, bulge = .16 * sin(a * 9. + depth * 1.3) * smoothstep(1.5, 4., depth) + .5 * smoothstep(3., 9., depth); r = (r + bulge) * smoothstep(69.5, 46., depth) - bulge; p = vec3(uPit.x + c * (r + bulge), p.y, uPit.y + s * (r + bulge)); }`),C=`${P}${z}${x}${c}
in vec3 vPlace;
in vec3 vNormal;
in vec4 vColour;
in vec3 vLocal;
flat in vec4 vLook;
out vec4 finalColor;
void main() {
  vec3 p = vPlace, n = normalize(vNormal), way = normalize(uEye - p), glow = vec3(0.), paint = vColour.rgb, fall, spec; float depth = -p.y, a = atan(p.z - uPit.y, p.x - uPit.x), shine = .2, fine = noise(vec2(a * 40., p.y * 9.)), broad = noise(vec2(a * 9., p.y * 1.7));
  if (vLook.x < .5) {
    // Road, rubble, brick, and from the old station down something that nobody built.
    float line = depth + .25 * (broad - .5); vec3 brick = mix(vec3(.17, .075, .045), vec3(.10, .095, .085), step(.86, max(fract(a * 12. + .5 * step(.5, fract(p.y * 2.))), fract(p.y * 4.)))), tiles = mix(vec3(.30, .33, .30), vec3(.05), step(.90, max(fract(a * 18.), fract(p.y * 5.))));
    float rib = sin(a * 9. + depth * 1.3 + 2. * broad), web = noise(vec2(a * 22. + depth, p.y * 2.2)); vec3 hive = mix(vec3(.012, .013, .017), vec3(.050, .046, .052), smoothstep(-.2, .9, rib) * web);
    paint = line < .28 ? vec3(.040, .041, .045) : line < .55 ? vec3(.13, .12, .11) * fine : line < 2.2 ? brick : line < 3.6 ? tiles : hive; paint = mix(paint, hive, smoothstep(.45, .7, noise(vec2(a * 6., p.y * .8 + 3.)) + .12 * (depth - 2.)) * step(.55, line)); paint *= .4 + .8 * fine; if (line > 3.) shine = .9;
    float below = smoothstep(2., 13., depth) * mix(1., .10 + .5 * smoothstep(.55, .9, sin(depth * .55 + 2. * broad)), smoothstep(13., 26., depth)); glow = mix(vec3(.02, .55, .47), vec3(.9, .97, 1.), smoothstep(1.6, 4., uPit.w)) * uPit.w * (below * below * 1.4 + .35 * smoothstep(.72, .9, noise(vec2(a * 14., p.y * 1.1 - uTime * .35))) * smoothstep(2., 5., depth)); paint *= mix(.8, .3, smoothstep(0., 3., depth));
  } else { paint *= .5 + .7 * fine; if (vLook.x > 1.5) shine = .5; }
  n = normalize(n + .35 * (vec3(noise(p.zy * 7.), noise(p.xz * 7. + 9.), noise(p.xy * 7. + 23.)) - .5)); lampsOn(p, n, way, 22., fall, spec); float open = exp(-max(0., depth) * .45);
  vec3 colour = paint * (fall + gathered(vec3(p.x, max(p.y, 0.), p.z), n) * open + uSkyColour * 1.2 * open + vec3(.10, .12, .16) * uNight * open) + spec * shine;
  finalColor = vec4(min(throughAir(colour + glow, vec3(p.x, max(p.y, 0.), p.z), gl_FragCoord.xy), vec3(24.)), 1.);
}`;function q({mesh:i,solid:r},e){const t=new v({uPit:u([l.x,l.z,0,1])}),a=i(g(L()),h.from({gl:{vertex:$,fragment:C},resources:{...e,pit:t}}),r);return{pit:t,mesh:a,open(s,n){a.visible=s>.05,t.uniforms.uPit[2]=s,t.uniforms.uPit[3]=n,t.update()}}}export{j as brokenRoad,q as createPit};
