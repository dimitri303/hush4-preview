import{af as g,aw as p,P as d,ax as h,b as x,J as y,ay as b}from"./index-BXYS0NGd.js";import{p as w}from"./street-DIVu_dlI.js";import"./view-BzHwj8_W.js";import"./vertices-DPm8gAUr.js";import"./kits-D8xSgBLU.js";import"./shaders-Bs5lF4pA.js";import"./flashes-B6X015Dt.js";import"./settle-BxtOIlO4.js";const P=`#version 300 es
precision highp float;
in vec2 vUV;
out vec4 finalColor;
uniform sampler2D uLeaving;
uniform sampler2D uEntering;
uniform float uPass;
float hash(vec2 p) { return fract(sin(dot(p, vec2(87.1, 31.7))) * 43758.5453); }
void main() {
  float x = vUV.x + uPass, join = x - 1.;
  vec4 c = join < 0. ? texture(uLeaving, vec2(clamp(x, 0., 1.), vUV.y)) : texture(uEntering, vec2(clamp(join, 0., 1.), vUV.y));
  // A broad, softly defocused masonry jamb, with bevel and mortar. It is
  // opaque at the seam, including where the two versions of the Guest meet.
  float q = abs(join), edge = 1. - smoothstep(.070, .096, q);
  float reveal = smoothstep(0., .045, uPass) * smoothstep(0., .045, 1. - uPass);
  float bevel = .006 + .016 * smoothstep(.03, .082, q);
  float mortar = smoothstep(.06, .13, abs(fract(vUV.y * 5. + .24) - .5));
  float grain = hash(floor(vec2(join * 230., vUV.y * 150.)));
  vec3 stone = vec3(bevel * (.72 + .28 * mortar) * (.85 + .30 * grain));
  finalColor = mix(c, vec4(stone, 1.), edge * reveal);
}`;function k(m,l,f,v){const i=()=>{const e=y.create({width:16,height:16,scaleMode:"linear",format:v?"rgba16float":"rgba8unorm"});return{texture:e,target:new b({colorTextures:[e.source],depth:!0})}},t=i(),r=i(),o=new g({uPass:p()}),u=d.from({gl:{vertex:w,fragment:P},resources:{uLeaving:t.texture.source,uEntering:r.texture.source,clock:o}}),c=new h({geometry:l,shader:u}),a=new x;return a.addChild(c),{leaving:t.target,entering:r.target,fit(e,s){for(const n of[t,r])(n.texture.width!==e||n.texture.height!==s)&&n.target.resize(e,s,1);c.scale.set(e,s)},draw(e){o.uniforms.uPass=e,o.update(),m.render({container:a,target:f,clear:!0})},dispose(){a.destroy({children:!0}),u.destroy();for(const e of[t,r])e.target.destroy(),e.texture.destroy(!0)}}}export{k as createPassagePicture,P as threshold};
