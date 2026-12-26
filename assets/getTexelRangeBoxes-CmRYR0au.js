import{aV as g,bl as h,bm as m,bn as I,bj as y,bk as p}from"./index-BNWd-TJa.js";import{u as x}from"./uniformParsers-Cv6n06r2.js";const b={name:"local-uniform-bit",vertex:{header:`

            struct LocalUniforms {
                uTransformMatrix:mat3x3<f32>,
                uColor:vec4<f32>,
                uRound:f32,
            }

            @group(1) @binding(0) var<uniform> localUniforms : LocalUniforms;
        `,main:`
            vColor *= localUniforms.uColor;
            modelMatrix *= localUniforms.uTransformMatrix;
        `,end:`
            if(localUniforms.uRound == 1)
            {
                vPosition = vec4(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
            }
        `}},T={...b,vertex:{...b.vertex,header:b.vertex.header.replace("group(1)","group(2)")}},O={name:"local-uniform-bit",vertex:{header:`

            uniform mat3 uTransformMatrix;
            uniform vec4 uColor;
            uniform float uRound;
        `,main:`
            vColor *= uColor;
            modelMatrix = uTransformMatrix;
        `,end:`
            if(uRound == 1.)
            {
                gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
            }
        `}},D={name:"texture-bit",vertex:{header:`

        struct TextureUniforms {
            uTextureMatrix:mat3x3<f32>,
        }

        @group(2) @binding(2) var<uniform> textureUniforms : TextureUniforms;
        `,main:`
            uv = (textureUniforms.uTextureMatrix * vec3(uv, 1.0)).xy;
        `},fragment:{header:`
            @group(2) @binding(0) var uTexture: texture_2d<f32>;
            @group(2) @binding(1) var uSampler: sampler;


        `,main:`
            outColor = textureSample(uTexture, uSampler, vUV);
        `}},E={name:"texture-bit",vertex:{header:`
            uniform mat3 uTextureMatrix;
        `,main:`
            uv = (uTextureMatrix * vec3(uv, 1.0)).xy;
        `},fragment:{header:`
        uniform sampler2D uTexture;


        `,main:`
            outColor = texture(uTexture, vUV);
        `}};function k(f,t){for(const e in f.attributes){const a=f.attributes[e],o=t[e];o?(a.format??(a.format=o.format),a.offset??(a.offset=o.offset),a.instance??(a.instance=o.instance)):a.format||g(`Attribute ${e} is not present in the shader, but is present in the geometry. Unable to infer attribute details.`)}U(f)}function U(f){const{buffers:t,attributes:e}=f,a={},o={};for(const i in t){const n=t[i];a[n.uid]=0,o[n.uid]=0}for(const i in e){const n=e[i];a[n.buffer.uid]+=h(n.format).stride}for(const i in e){const n=e[i];n.stride??(n.stride=a[n.buffer.uid]),n.start??(n.start=o[n.buffer.uid]),o[n.buffer.uid]+=h(n.format).stride}}const d=[];d[m.NONE]=void 0;d[m.DISABLED]={stencilWriteMask:0,stencilReadMask:0};d[m.RENDERING_MASK_ADD]={stencilFront:{compare:"equal",passOp:"increment-clamp"},stencilBack:{compare:"equal",passOp:"increment-clamp"}};d[m.RENDERING_MASK_REMOVE]={stencilFront:{compare:"equal",passOp:"decrement-clamp"},stencilBack:{compare:"equal",passOp:"decrement-clamp"}};d[m.MASK_ACTIVE]={stencilWriteMask:0,stencilFront:{compare:"equal",passOp:"keep"},stencilBack:{compare:"equal",passOp:"keep"}};d[m.INVERSE_MASK_ACTIVE]={stencilWriteMask:0,stencilFront:{compare:"not-equal",passOp:"keep"},stencilBack:{compare:"not-equal",passOp:"keep"}};class A{constructor(t){this._syncFunctionHash=Object.create(null),this._adaptor=t,this._systemCheck()}_systemCheck(){if(!I())throw new Error("Current environment does not allow unsafe-eval, please use pixi.js/unsafe-eval module to enable support.")}ensureUniformGroup(t){const e=this.getUniformGroupData(t);t.buffer||(t.buffer=new y({data:new Float32Array(e.layout.size/4),usage:p.UNIFORM|p.COPY_DST}))}getUniformGroupData(t){return this._syncFunctionHash[t._signature]||this._initUniformGroup(t)}_initUniformGroup(t){const e=t._signature;let a=this._syncFunctionHash[e];if(!a){const o=Object.keys(t.uniformStructures).map(r=>t.uniformStructures[r]),i=this._adaptor.createUboElements(o),n=this._generateUboSync(i.uboElements);a=this._syncFunctionHash[e]={layout:i,syncFunction:n}}return this._syncFunctionHash[e]}_generateUboSync(t){return this._adaptor.generateUboSync(t)}syncUniformGroup(t,e,a){const o=this.getUniformGroupData(t);t.buffer||(t.buffer=new y({data:new Float32Array(o.layout.size/4),usage:p.UNIFORM|p.COPY_DST}));let i=null;return e||(e=t.buffer.data,i=t.buffer.dataInt32),a||(a=0),o.syncFunction(t.uniforms,e,i,a),!0}updateUniformGroup(t){if(t.isStatic&&!t._dirtyId)return!1;t._dirtyId=0;const e=this.syncUniformGroup(t);return t.buffer.update(),e}destroy(){this._syncFunctionHash=null}}function C(f,t,e){const a=[`
        var v = null;
        var v2 = null;
        var t = 0;
        var index = 0;
        var name = null;
        var arrayOffset = null;
    `];let o=0;for(let n=0;n<f.length;n++){const r=f[n],v=r.data.name;let s=!1,u=0;for(let c=0;c<x.length;c++)if(x[c].test(r.data)){u=r.offset/4,a.push(`name = "${v}";`,`offset += ${u-o};`,x[c].ubo),s=!0;break}if(!s)if(r.data.size>1)u=r.offset/4,a.push(e(r,u-o));else{const c=t[r.data.type];u=r.offset/4,a.push(`
                    v = uv.${v};
                    offset += ${u-o};
                    ${c};
                `)}o=u}const i=a.join(`
`);return new Function("uv","data","dataInt32","offset",i)}function l(f,t){return`
        for (let i = 0; i < ${f*t}; i++) {
            data[offset + (((i / ${f})|0) * 4) + (i % ${f})] = v[i];
        }
    `}const S={f32:`
        data[offset] = v;`,i32:`
        dataInt32[offset] = v;`,u32:`
        dataInt32[offset] = v;`,"vec2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];`,"vec3<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];`,"vec4<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 3] = v[3];`,"vec2<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];`,"vec3<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];`,"vec4<i32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];
        dataInt32[offset + 3] = v[3];`,"vec2<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];`,"vec3<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];`,"vec4<u32>":`
        dataInt32[offset] = v[0];
        dataInt32[offset + 1] = v[1];
        dataInt32[offset + 2] = v[2];
        dataInt32[offset + 3] = v[3];`,"mat2x2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 4] = v[2];
        data[offset + 5] = v[3];`,"mat3x3<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];`,"mat4x4<f32>":`
        for (let i = 0; i < 16; i++) {
            data[offset + i] = v[i];
        }`,"mat3x2<f32>":l(3,2),"mat4x2<f32>":l(4,2),"mat2x3<f32>":l(2,3),"mat4x3<f32>":l(4,3),"mat2x4<f32>":l(2,4),"mat3x4<f32>":l(3,4)},R={...S,"mat2x2<f32>":`
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 3] = v[3];
    `};function B(f,t,e,a,o,i){const n=e*a;let r=Math.max(0,f),v=0;for(t=Math.min(t,n*o);r<t;){const s=i[v++],u=t-r;s.x=r%e,s.y=Math.floor(r/e)%a,s.z=Math.floor(r/n),s.width=e,s.height=1,s.depthOrArrayLayers=1,s.x>0||u<e?s.width=Math.min(e-s.x,u):s.y>0||u<n?s.height=Math.min(a-s.y,Math.floor(u/e)):(s.height=a,s.depthOrArrayLayers=Math.floor(u/n)),r+=s.width*s.height*s.depthOrArrayLayers}return v}export{d as G,A as U,b as a,S as b,C as c,O as d,k as e,E as f,B as g,T as l,D as t,R as u};
