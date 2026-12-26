var it=Object.defineProperty;var ut=(e,t,r)=>t in e?it(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var h=(e,t,r)=>ut(e,typeof t!="symbol"?t+"":t,r);import{ba as O,c_ as ct,c$ as Be,by as R,bs as Y,d0 as lt,d1 as dt,d2 as je,d3 as ft,d4 as pt,d5 as ze,d6 as Ne,cT as We,d7 as ht,d8 as mt,d9 as gt,da as Pe,db as He,dc as _e,dd as bt,cD as ue,de as vt,df as Me,dg as ce,dh as Te,di as yt,cV as xt,dj as St,dk as _t,dl as wt,dm as qe,dn as Bt,dp as Dt,dq as te,dr as Ye,ds as Ke,dt as Ct,du as It,dv as Gt,dw as Pt,dx as Mt,dy as Tt,dz as $t,dA as Je,dB as Rt,dC as Ot,dD as $e,dE as Lt,dF as Et,dG as Vt,dH as At,dI as kt,dJ as Ft,dK as re,dL as Ut,dM as jt,dN as zt,aY as le,dO as Nt,T as Re,dP as Wt,dQ as Xe,dR as Ht,dS as qt,dT as Yt,dU as Kt,dV as Jt,dW as de,dX as Oe,i as Z,dY as Le,dZ as Xt,d_ as Zt,d$ as Ee,e0 as Qt,e1 as er,e2 as tr,e3 as rr,e4 as sr,e5 as ar,e6 as nr,e7 as or,e8 as ir,e9 as ur,ea as cr,eb as lr,ec as dr,ed as fr,ee as pr,ef as hr,eg as mr,eh as gr,ei as br,ej as vr,ek as yr,el as xr,em as Sr,en as _r,eo as wr,ep as Br,eq as Dr,er as Cr,es as Ir,et as Gr,aH as Ze,eu as Pr,ev as Mr,j as Tr,ew as $r,ex as Rr,ey as Or,b1 as Lr,ez as Er,bv as Vr,eA as Ar}from"./index-B4jqKYJN.js";function kr(e,t,r){O(`[collectAttributes] Attribute "${e}" redefined with different format: "${r}" → "${t}". Keeping original.`)}function Fr(e){const t=Object.create(null);for(const r of e)if(r.attributes)for(const[s,a]of Object.entries(r.attributes))s in t?t[s]!==a&&kr(s,a,t[s]):t[s]=a;return t}var Ur=class extends ct{constructor(t="DrawCalls",r=128){super(r);h(this,"drawCallsBuffer");this.drawCallsBuffer=new Be({data:this.drawCalls,usage:R.INDIRECT|R.STORAGE|R.COPY_DST|R.COPY_SRC,label:t,shrinkToFit:!1})}ensureCapacity(t){const r=this.drawCalls,s=super.ensureCapacity(t);return s!==r&&(this.drawCallsBuffer.data=s),s}upload(t){this.drawCallsBuffer.update(t*5*4)}copyCommandsFrom(t,r){this.ensureCapacity(r).set(t.drawCalls.subarray(0,r*5)),this.upload(r)}unload(){var t;(t=this.drawCallsBuffer)==null||t.unload()}destroy(){this.drawCallsBuffer&&(this.drawCallsBuffer.destroy(),this.drawCallsBuffer=null,super.destroy())}};const Qe=`
struct DrawArgs {
  indexCount: u32,
  instanceCount: atomic<u32>,
  firstIndex: u32,
  baseVertex: u32,
  firstInstance: u32,
};
`,jr=`
${Qe}
@group(0) @binding(0) var<storage, read_write> drawCalls: array<DrawArgs>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let k = gid.x;
  if (k >= arrayLength(&drawCalls)) { return; }
  atomicStore(&drawCalls[k].instanceCount, 0u);
}
`,zr=`
${Qe}
struct Frustum { planes: array<vec4<f32>, 6> };

@group(0) @binding(0) var<storage, read>       srcInstances: array<u32>;
@group(0) @binding(1) var<storage, read_write> dstInstances: array<u32>;
@group(0) @binding(2) var<storage, read_write> drawCalls:    array<DrawArgs>;
@group(0) @binding(3) var<storage, read>       store:        array<u32>;
@group(0) @binding(4) var<storage, read>       geomBounds:   array<vec4<f32>>;
@group(0) @binding(5) var<uniform>             frustum:      Frustum;

const STRIDE: u32 = 24u;
const GEOM_LANE: u32 = 18u;
const VIS_LANE: u32 = 19u;
const NO_BOUNDS: u32 = 0xffffffffu;

fn loadMatrix(base: u32) -> mat4x4<f32> {
  return mat4x4<f32>(
    bitcast<f32>(store[base + 0u]),  bitcast<f32>(store[base + 1u]),  bitcast<f32>(store[base + 2u]),  bitcast<f32>(store[base + 3u]),
    bitcast<f32>(store[base + 4u]),  bitcast<f32>(store[base + 5u]),  bitcast<f32>(store[base + 6u]),  bitcast<f32>(store[base + 7u]),
    bitcast<f32>(store[base + 8u]),  bitcast<f32>(store[base + 9u]),  bitcast<f32>(store[base + 10u]), bitcast<f32>(store[base + 11u]),
    bitcast<f32>(store[base + 12u]), bitcast<f32>(store[base + 13u]), bitcast<f32>(store[base + 14u]), bitcast<f32>(store[base + 15u]),
  );
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  let instanceCount = arrayLength(&srcInstances);
  if (i >= instanceCount) { return; }

  let id = srcInstances[i];
  if (store[id * STRIDE + VIS_LANE] == 0u) { return; }

  var lo = 0u;
  var hi = arrayLength(&drawCalls) - 1u;
  while (lo < hi) {
    let mid = (lo + hi + 1u) >> 1u;
    if (drawCalls[mid].firstInstance <= i) { lo = mid; } else { hi = mid - 1u; }
  }

  let boundsSlot = store[id * STRIDE + GEOM_LANE];
  if (boundsSlot != NO_BOUNDS) {
    let sphere = geomBounds[boundsSlot * 2u];
    if (sphere.w >= 0.0) {
      let local = loadMatrix(id * STRIDE);
      let center = local * vec4<f32>(sphere.xyz, 1.0);
      let sx = dot(local[0].xyz, local[0].xyz);
      let sy = dot(local[1].xyz, local[1].xyz);
      let sz = dot(local[2].xyz, local[2].xyz);
      let radius = sphere.w * sqrt(max(sx, max(sy, sz)));
      for (var p = 0u; p < 6u; p = p + 1u) {
        let plane = frustum.planes[p];
        if (dot(plane.xyz, center.xyz) + plane.w < -radius) { return; }
      }
    }
  }

  let slot = atomicAdd(&drawCalls[lo].instanceCount, 1u);
  dstInstances[drawCalls[lo].firstInstance + slot] = id;
}
`;var be,Nr=(be=class{constructor(e){h(this,"_renderer");h(this,"_zeroPipeline",null);h(this,"_compactPipeline",null);h(this,"_zeroBinds",new WeakMap);h(this,"_compactBinds",new WeakMap);h(this,"_jobs",[]);h(this,"_jobCount",0);h(this,"_destroyed",!1);this._renderer=e}contextChange(){this._zeroPipeline=null,this._compactPipeline=null,this._zeroBinds=new WeakMap,this._compactBinds=new WeakMap}renderStart(){this._jobCount=0}dispatch(e,t,r,s,a,i,u,o){if(u===0||o===0)return;let n=this._jobs[this._jobCount];if(!n){const l=new Float32Array(24);n=this._jobs[this._jobCount]={drawCalls:null,src:null,dst:null,store:null,bounds:null,params:new Be({data:l,usage:R.UNIFORM|R.COPY_DST,label:"mesh3d_cull_frustum",shrinkToFit:!1}),paramsF32:l,commandCount:0,instanceCount:0}}n.drawCalls=e,n.src=t,n.dst=r,n.store=s,n.bounds=a,n.paramsF32.set(i),n.params.update(),n.commandCount=u,n.instanceCount=o,this._jobCount++}renderEnd(){const e=this._jobCount;if(this._jobCount=0,e===0)return;const t=this._renderer.gpu.device,r=this._renderer.buffer,s=this._zeroPipeline||this._buildPipeline(t,jr,"_zeroPipeline"),a=this._compactPipeline||this._buildPipeline(t,zr,"_compactPipeline"),i=t.createCommandEncoder(),u=this._jobs,o=i.beginComputePass();o.setPipeline(s);for(let l=0;l<e;l++){const c=u[l],d=r.getGPUBuffer(c.drawCalls);o.setBindGroup(0,this._zeroBindGroup(t,s,d,c.commandCount)),o.dispatchWorkgroups(Math.ceil(c.commandCount/64))}o.end();const n=i.beginComputePass();n.setPipeline(a);for(let l=0;l<e;l++){const c=u[l];n.setBindGroup(0,this._compactBindGroup(t,a,c,r)),n.dispatchWorkgroups(Math.ceil(c.instanceCount/64))}n.end(),t.queue.submit([i.finish()]);for(let l=0;l<e;l++)u[l].drawCalls=null,u[l].src=null,u[l].dst=null,u[l].store=null,u[l].bounds=null}_zeroBindGroup(e,t,r,s){const a=this._zeroBinds.get(r);if(a&&a.commandCount===s)return a.bindGroup;const i=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:r,offset:0,size:s*20}}]});return this._zeroBinds.set(r,{bindGroup:i,commandCount:s}),i}_compactBindGroup(e,t,r,s){const a=s.getGPUBuffer(r.src),i=s.getGPUBuffer(r.dst),u=s.getGPUBuffer(r.drawCalls),o=s.getGPUBuffer(r.store),n=s.getGPUBuffer(r.bounds),l=s.getGPUBuffer(r.params),c=this._compactBinds.get(u);if(c&&c.src===a&&c.dst===i&&c.drawCalls===u&&c.store===o&&c.bounds===n&&c.params===l&&c.commandCount===r.commandCount&&c.instanceCount===r.instanceCount)return c.bindGroup;const d=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:a,offset:0,size:r.instanceCount*4}},{binding:1,resource:{buffer:i,offset:0,size:r.instanceCount*4}},{binding:2,resource:{buffer:u,offset:0,size:r.commandCount*20}},{binding:3,resource:{buffer:o}},{binding:4,resource:{buffer:n}},{binding:5,resource:{buffer:l}}]});return this._compactBinds.set(u,{bindGroup:d,src:a,dst:i,drawCalls:u,store:o,bounds:n,params:l,commandCount:r.commandCount,instanceCount:r.instanceCount}),d}_buildPipeline(e,t,r){const s=e.createShaderModule({code:t}),a=e.createComputePipeline({layout:"auto",compute:{module:s,entryPoint:"main"}});return this[r]=a,a}destroy(){var e;if(!this._destroyed){this._destroyed=!0;for(const t of this._jobs)(e=t.params)==null||e.destroy();this._jobs=null,this._zeroPipeline=null,this._compactPipeline=null,this._zeroBinds=new WeakMap,this._compactBinds=new WeakMap,this._jobCount=0}}},h(be,"extension",{type:[Y.WebGPUSystem],name:"compute3d"}),be);const W=new lt({buffer:new Be({data:new Int32Array(1),usage:R.STORAGE|R.COPY_DST|R.COPY_SRC,label:"EmptyBufferResource",shrinkToFit:!1})});function Wr(e,t){if(e.type==="mat2x2<f32>")return`mat2x2<f32>(bitcast<vec2<f32>>(${t}.xy), bitcast<vec2<f32>>(${t}.zw))`;const r=`${t}${e.swizzle}`;return e.scalar==="u32"?r:`bitcast<${e.type}>(${r})`}function et(e){const t=[];t.push(`fn ${e.name}(index: u32) -> ${e.struct} {`),t.push(`  let base = ${e.base};`),t.push(`  var m: ${e.struct};`);for(const[r,s]of dt(e.fields,e.read)){t.push(`  let t${r} = ${e.load(`base + ${r}`)};`);for(const a of s)t.push(`  m.${a.name} = ${Wr(a,`t${r}`)};`)}return t.push("  return m;"),t.push("}"),t.join(`
`)}function Hr(e){const{layout:t,loaded:r,varyings:s}=e,a={},i=["let instance = getInstance(inst.id);"],u=["var instance: Instance;"];for(const o of s){const n=t.struct[o],l=pt(o),c=n==="vec4<u32>"?`instance.${o}`:`bitcast<vec4<u32>>(instance.${o})`,d=n==="vec4<u32>"?`input.${l}`:`bitcast<${n}>(input.${l})`;a[l]="vec4<u32>",i.push(`output.${l} = ${c};`),u.push(`instance.${o} = ${d};`)}return{name:`instanceAccess:${t.key}`,interStage:a,bindings:{pipe:{uInstanceStorage:{type:"storage<vec4<u32>>",visibility:"vertex"}}},gpu:{vertex:{header:et({name:"getInstance",struct:"Instance",fields:t.struct,read:r,base:`index * ${t.stride/4}u`,load:o=>`uInstanceStorage[${o}]`}),storeAccess:i.join(`
  `)},fragment:s.length?{storeAccess:u.join(`
  `)}:void 0}}}const qr={collectData(e){if(!je(e.bits))return;const t=ft(e.bits,"gpu",e.inputs.instanceLayout,e.template);e.bits=[...e.bits,Hr(t)]}},De={name:"meshPipeVertex",gpu:{vertex:{fetch:`let inst = uRenderableInstanceStorage[instanceIndex];
  let renderable = uRenderableStorage[inst.id];
  vMaterialIndex = renderable.materialIndex;
  modelMatrix = uRenderableStorage[0].transform * renderable.transform;`}}};function tt(e){const t=e?8:4;return{name:e?"morphTargetNormal":"morphTarget",requires:[De],structs:{GeometryData:ze},bindings:{pipe:{uMorphStorage:"storage<f32>",uGeometryStorage:"storage<GeometryData>"}},gpu:{vertex:{deform:`
        if (renderable.morphWeightIndex != 0u) {
          let geometryData = uGeometryStorage[renderable.geometryDataIndex];
          let vidLocal = vertexIndex - geometryData.baseVertex;
          let morphDeltaBase = geometryData.morphDeltaBase + vidLocal * geometryData.morphTargetCount * ${t}u;
          var morphedPosition = position.xyz;${e?`
          var morphedNormal = normal;`:""}
          for (var morphIndex = 0u; morphIndex < geometryData.morphTargetCount; morphIndex = morphIndex + 1u) {
            let weight = uMorphStorage[renderable.morphWeightIndex + morphIndex];
            if (weight != 0.0) {
              let deltaOffset = morphDeltaBase + morphIndex * ${t}u;
              morphedPosition += vec3<f32>(
                uMorphStorage[deltaOffset],
                uMorphStorage[deltaOffset + 1u],
                uMorphStorage[deltaOffset + 2u],
              ) * weight;${e?`
              morphedNormal += vec3<f32>(
                uMorphStorage[deltaOffset + 4u],
                uMorphStorage[deltaOffset + 5u],
                uMorphStorage[deltaOffset + 6u],
              ) * weight;`:""}
            }
          }
          position = vec4<f32>(morphedPosition, position.w);${e?`
          normal = normalize(morphedNormal);`:""}
        }
      `}}}}const Yr=tt(!1),Kr=tt(!0),Jr={name:"skinning",requires:[De],attributes:{aJoints:"uint8x4",aWeights:"float32x4"},structs:{BoneMatrix:Ne},bindings:{pipe:{uBonePitStorage:"storage<BoneMatrix>"}},gpu:{vertex:{header:`
        fn getBoneRows(idx: u32, bonePitIndex: u32) -> mat3x4<f32> {
            return uBonePitStorage[(bonePitIndex) + idx].rows;
        }
      `,deform:`
        var skinRows =
            getBoneRows(input.aJoints.x, renderable.bonePitIndex) * input.aWeights.x +
            getBoneRows(input.aJoints.y, renderable.bonePitIndex) * input.aWeights.y +
            getBoneRows(input.aJoints.z, renderable.bonePitIndex) * input.aWeights.z +
            getBoneRows(input.aJoints.w, renderable.bonePitIndex) * input.aWeights.w;

        position = vec4<f32>(dot(skinRows[0], position), dot(skinRows[1], position), dot(skinRows[2], position), position.w);
        normal = vec3<f32>(dot(skinRows[0].xyz, normal), dot(skinRows[1].xyz, normal), dot(skinRows[2].xyz, normal));
        tangent = vec3<f32>(dot(skinRows[0].xyz, tangent), dot(skinRows[1].xyz, tangent), dot(skinRows[2].xyz, tangent));
      `}}},q=[],Xr={name:"meshPipe",structs:{Renderable:mt,RenderableInstance:ht,BoneMatrix:Ne,GeometryData:ze},bindings:{pipe:{uRenderableStorage:{type:"storage<Renderable>",visibility:"vertex"},uRenderableInstanceStorage:{type:"storage<RenderableInstance>",visibility:"vertex"},uBonePitStorage:{type:"storage<BoneMatrix>",visibility:"vertex"},uMorphStorage:{type:"storage<f32>",visibility:"vertex"},uGeometryStorage:{type:"storage<GeometryData>",visibility:"vertex"}}}};function rt(e){const t=e.geometry;return q.length=0,q.push(Xr,De,gt(t.attributes.aPosition.format)),e._morph&&q.push(t.hasMorphNormals?Kr:Yr),e.skeleton&&q.push(Jr),q}const st=[qr];function Zr(e){return new We({uRenderableStorage:W,uRenderableInstanceStorage:W,uBonePitStorage:e.bonePit.bufferResource,uMorphStorage:W,uGeometryStorage:W,uInstanceStorage:W})}const Ve={atlas:null,indexCount:void 0,firstIndex:void 0,baseVertex:void 0};var Qr=class{constructor(e){h(this,"_materialSystem");this._materialSystem=e}build(e){var M,w;const{renderables:t,globalBindGroup:r,commandList:s,drawData:a,passBit:i,batch:u,view3d:o}=e,n=t.count;if(n===0)return;s.clear();const l=t.indices,c=t.items;let d=c[l[0]],f=d._passCache[i],m=d.geometry._geometryAtlasAllocation||Ve,p=f.batchKey,v=m.atlas?m.atlas.geometry:d.geometry,y=f.shader,B=Pe(p,f.state),P=f.topology,b=d.material,g=f.bindsMaterial,C=0,x=0,S=0,D=b,I=!1;g&&s.captureMaterialTextures(b);for(let _=1;_<n;_++){d=c[l[_]],f=d._passCache[i];const T=f.batchKey,G=d.material,k=T!==p;if(!k&&(!g||G===b))continue;const H=!k&&b._textureSetId===G._textureSetId;if(H){if(I){b=G;continue}if(s.count-S+2>16){s.count=S,C=x,I=!0;const F=c[l[x]];y=(w=F._passCache[i]).mergedShader??(w.mergedShader=this._materialSystem.compilePassShader(F.material,o.passByBit[i],o,rt(F),{inputs:He(F),form:"merged",bind:!1,plugins:st,instanceLayout:(M=u.instanceStoreBuffer)==null?void 0:M.layout}).shader),b=G;continue}}const $=s.next();$.geometry=v,$.shader=y,$.globalBindGroup=r,$.batchBindGroup=g?I?D._getMergedBindGroup():b._getBindGroup():void 0,$.state=B,$.topology=P,$.batchKey=p,$.textureSetId=g?D._textureSetId:0,$.merged=g&&I,s.captureGeometry(v);const L=(s.count-1)*5,E=a.ensureCapacity(s.count);E[L]=m.indexCount??(v.indexCount||v.indexBuffer.data.length),E[L+1]=_-C,E[L+2]=m.firstIndex||0,E[L+3]=m.baseVertex||0,E[L+4]=C,C=_;const ae=G!==b;b=G,H||(k&&(m=d.geometry._geometryAtlasAllocation||Ve,p=T,v=m.atlas?m.atlas.geometry:d.geometry,B=Pe(T,f.state),P=f.topology,g=f.bindsMaterial),y=f.shader,x=_,S=s.count,D=G,I=!1),g&&(ae||k)&&(H?s.refreshMaterialBindings(G):s.captureMaterialTextures(G))}{const _=s.next();_.geometry=v,_.shader=y,_.globalBindGroup=r,_.batchBindGroup=g?I?D._getMergedBindGroup():b._getBindGroup():void 0,_.state=B,_.topology=P,_.batchKey=p,_.textureSetId=g?D._textureSetId:0,_.merged=g&&I,s.captureGeometry(v);const T=(s.count-1)*5,G=a.ensureCapacity(s.count);G[T]=m.indexCount??(v.indexCount||v.indexBuffer.data.length),G[T+1]=n-C,G[T+2]=m.firstIndex||0,G[T+3]=m.baseVertex||0,G[T+4]=C}s.endBuild()}};const at=new Float32Array(24),ta=4e3;function es(e,t,r,s,a){if(a.lastVisibilityDirtyId!==r._visibilityDirtyId){if(a.lastVisibilityDirtyId=r._visibilityDirtyId,a.direct||t.view.count<4e3){we(t,r,null,a);return}e.dispatch(a.indirectDrawData.drawCallsBuffer,t.gpuData.instanceBuffer.buffer,a.survivors.buffer,r.storeBuffer.buffer,s,at,t.commandList.count,t.view.count)}}function we(e,t,r,s){const a=e.gpuData.instanceBuffer.data,i=s.survivors,u=s.indirectDrawData,o=i.data,n=u.drawCalls,l=e.commandList.count,c=e.view.count,d=t.storeBuffer.visible;r!==null&&t._ensureSpheres();const f=t.storeBuffer.boundingSpheres,m=r!==null,p=m?_e(r,t.storeBuffer.data):at,v=p[0],y=p[1],B=p[2],P=p[3],b=p[4],g=p[5],C=p[6],x=p[7],S=p[8],D=p[9],I=p[10],M=p[11],w=p[12],_=p[13],T=p[14],G=p[15],k=p[16],H=p[17],$=p[18],L=p[19],E=p[20],ae=p[21],F=p[22],nt=p[23];let Ce=!1;for(let V=0;V<l;V++){const ne=n[V*5+4],ot=V+1<l?n[(V+1)*5+4]:c;let Ie=ne;for(let oe=ne;oe<ot;oe++){const ie=a[oe];if(d[ie]!==0){if(m){const K=ie*4,A=f[K+3];if(A>=0){const U=f[K],j=f[K+1],z=f[K+2];if(v*U+y*j+B*z+P<-A||b*U+g*j+C*z+x<-A||S*U+D*j+I*z+M<-A||w*U+_*j+T*z+G<-A||k*U+H*j+$*z+L<-A||E*U+ae*j+F*z+nt<-A)continue}}o[Ie++]=ie}}const Ge=Ie-ne;n[V*5+1]!==Ge&&(n[V*5+1]=Ge,Ce=!0)}Ce&&s.countsDirtyId++,i.upload(c),s.direct||u.upload(l)}var ts=class{constructor(){h(this,"survivors",new bt("survivors"));h(this,"indirectDrawData",new Ur("survivorDrawCalls"));h(this,"bundle",null);h(this,"direct",!1);h(this,"countsDirtyId",0);h(this,"lastBundleCountsDirtyId",-1);h(this,"lastCommandListDirtyId",-1);h(this,"lastRangesDirtyId",-1);h(this,"lastBundleDirtyId",-1);h(this,"lastCameraBindGroup",null);h(this,"lastVisibilityDirtyId",-1)}sync(e,t){this.direct!==t&&(this.direct=t,this.bundle=null,this.lastVisibilityDirtyId=-1);const r=e.commandList.dirtyId,s=e.rangesDirtyId;if(this.lastCommandListDirtyId===r&&this.lastRangesDirtyId===s)return!1;const a=this.lastCommandListDirtyId===r,i=this.indirectDrawData.drawCalls,u=this.survivors.data;return this.indirectDrawData.copyCommandsFrom(e.drawData,e.commandList.count),this.survivors.ensureSize(e.view.count),(!a||this.direct||i!==this.indirectDrawData.drawCalls||u!==this.survivors.data)&&(this.bundle=null),this.lastCommandListDirtyId=r,this.lastRangesDirtyId=s,this.lastVisibilityDirtyId=-1,!0}isBundleStale(e,t){return this.lastBundleDirtyId!==e.gpuData.bundleDirtyId||this.lastCameraBindGroup!==t||this.direct&&this.lastBundleCountsDirtyId!==this.countsDirtyId}claimBundleRecorded(e,t){this.lastBundleDirtyId=e.gpuData.bundleDirtyId,this.lastCameraBindGroup=t,this.lastBundleCountsDirtyId=this.countsDirtyId}unload(){this.bundle=null,this.lastCommandListDirtyId=-1,this.lastRangesDirtyId=-1,this.lastBundleDirtyId=-1,this.lastCameraBindGroup=null,this.lastBundleCountsDirtyId=-1,this.lastVisibilityDirtyId=-1,this.survivors.unload(),this.indirectDrawData.unload()}reset(){this.unload()}destroy(){this.bundle=null,this.survivors.destroy(),this.indirectDrawData.destroy()}},Ae=class{constructor(){h(this,"_byBatch",Object.create(null))}ensure(e){var t,r;return(t=this._byBatch)[r=e.uid]??(t[r]=ue.get(ts))}get(e){return this._byBatch[e.uid]}removeDetached(e){for(const t in this._byBatch){const r=+t;let s=!1;for(let a=0;a<e.length;a++)if(e[a].uid===r){s=!0;break}s||(ue.return(this._byBatch[r]),delete this._byBatch[r])}}release(){for(const e in this._byBatch)ue.return(this._byBatch[e]),delete this._byBatch[e]}};const rs=new vt({});var ss=class{constructor(e,t){h(this,"bindGroup");h(this,"_meshPipe");h(this,"_view3d");h(this,"_renderer");h(this,"_indirectFirstInstance");h(this,"_lastAtlasBufferVersion",-1);h(this,"_lastMorphStoreBufferVersion",-1);h(this,"_lastGeometryStoreBufferVersion",-1);h(this,"_lastBatchesDirtyId",-1);h(this,"_culls",Object.create(null));this._meshPipe=e,this._view3d=e.view3d,this._renderer=t,this._indirectFirstInstance=t.gpu.device.features.has("indirect-first-instance"),this.bindGroup=Zr(e)}computeBatchKey(e,t){const r=e._passCache[t];return this._renderer.pipeline.getPipelineKey(e.geometry,r.shader.gpuProgram,r.state,r.topology,r.shader._overrides??rs)}compilePassShader(e,t,r){var s;return this._renderer.material3d.compilePassShader(e.material,r,this._view3d,rt(e),{inputs:He(e),bind:!1,plugins:st,instanceLayout:(s=t.instanceStoreBuffer)==null?void 0:s.layout})}update(){const{atlasPool:e,geometryDataStoreBuffer:t,morphStoreBuffer:r}=this._renderer.mesh3d;t.update(),e.update(),(this._lastAtlasBufferVersion!==e.bufferVersion||this._lastMorphStoreBufferVersion!==r.bufferVersion||this._lastGeometryStoreBufferVersion!==t.bufferVersion)&&(this._lastAtlasBufferVersion=e.bufferVersion,this._lastMorphStoreBufferVersion=r.bufferVersion,this._lastGeometryStoreBufferVersion=t.bufferVersion,this._meshPipe.invalidateDrawCaches());const s=this.bindGroup;s.setResource(this._meshPipe.bonePit.bufferResource,"uBonePitStorage"),s.setResource(r.bufferResource,"uMorphStorage"),s.setResource(t.bufferResource,"uGeometryStorage");const a=this._meshPipe.batchesDirtyId;if(this._lastBatchesDirtyId!==a){this._lastBatchesDirtyId=a;const i=this._meshPipe.batches,u=this._culls;for(const o in u)u[o].removeDetached(i)}}cullResultFor(e,t){var r;return(r=this._culls[e])==null?void 0:r.get(t)}releasePass(e){var t;(t=this._culls[e])==null||t.release(),delete this._culls[e]}prepare(e,t){var c,d;if(!e.cacheable)return;const r=this._view3d,s=this._renderer,a=this._renderer.mesh3d.batcher,i=e.passBit,u=(c=this._culls)[d=e.passUid]??(c[d]=new Ae),o=Me(e.mode===ce.DEPTH?"shadow":"shaded"),n=this._renderer.mesh3d.geometryDataStoreBuffer.buffer,l=e.cullFrustum.planesData;for(const f of this._meshPipe.batches){if(!f.renderData._worldVisible)continue;const m=f.drawLists[i];if(!m)continue;const p=m.view;if(p.count===0)continue;if(m.nextBuild(r._updateTick)){const b=m.gpuData;b.instanceBuffer.populateIds(p),a.build({renderables:p,globalBindGroup:t.globalBindGroup,commandList:m.commandList,drawData:m.drawData,passBit:i,batch:f,view3d:r}),b.instanceBuffer.upload(p.count)}m.claimDrawBuilt();const v=p.count<=o;this._checkIndirect(v);const y=u.ensure(f);y.sync(m,v);const B=Te(f,!v);if(B==="off"){es(s.compute3d,m,f,n,y);continue}if(B==="cpu"){we(m,f,l,y);continue}const P=_e(l,f.storeBuffer.data);s.compute3d.dispatch(y.indirectDrawData.drawCallsBuffer,m.gpuData.instanceBuffer.buffer,y.survivors.buffer,f.storeBuffer.buffer,n,P,m.commandList.count,p.count)}}draw(e,t){var B,P;const r=this._view3d,s=this._renderer,a=s.encoder,i=this._renderer.mesh3d.batcher,u=s.gc.now,{passBit:o,cameraData:n,cacheable:l}=e,c=(B=this._culls)[P=e.passUid]??(B[P]=new Ae),d=e.sort==="distance",f=e.cullFrustum.planesData,m=this._renderer.mesh3d.geometryDataStoreBuffer.buffer,p=Me(e.mode===ce.DEPTH?"shadow":"shaded"),v=this.bindGroup;let y=0;for(const b of this._meshPipe.batches){if(!b.renderData._worldVisible)continue;const g=b.drawLists[o];if(!g)continue;const C=g.view;if(C.count===0){if(g.claimDrawEmpty(),l){const S=c.get(b);S&&(S.bundle=null,S.claimBundleRecorded(g,n.bindGroup))}continue}const x=c.ensure(b);if(l){const S=x.bundle;(!S||x.isBundleStale(g,n.bindGroup)||!a.isBundleValid(S))&&(fe(v,b,x),a.beginBundle(e.mode===ce.DEPTH?`shadow cascade batch ${b.uid}`:`view3d pass ${o} batch ${b.uid}`),x.direct?g.commandList.replayDirect(a,x.indirectDrawData,n,v):g.commandList.replay(a,s.buffer,x.indirectDrawData,n,v,0,g.commandList.bodyCount),x.bundle=a.endBundle(),x.claimBundleRecorded(g,n.bindGroup))}else{let S=!0;d?(yt(C,b.storeBuffer.data,n.position),S=g.isDrawStale()||g.isOrderStale()):g.nextBuild(r._updateTick,!0);const D=g.gpuData;S&&(D.instanceBuffer.populateIds(C),i.build({renderables:C,globalBindGroup:t.globalBindGroup,commandList:g.commandList,drawData:g.drawData,passBit:o,batch:b,view3d:r}),D.instanceBuffer.upload(C.count));const I=C.count<=p;this._checkIndirect(I),x.sync(g,I),fe(v,b,x);const M=Te(b,!d&&!I);if(M==="gpu"){const w=_e(f,b.storeBuffer.data);s.compute3d.dispatch(x.indirectDrawData.drawCallsBuffer,D.instanceBuffer.buffer,x.survivors.buffer,b.storeBuffer.buffer,m,w,g.commandList.count,g.view.count)}else we(g,b,M==="cpu"?f:null,x)}if(g.claimDrawBuilt(),l){const S=g.commandList;S.touch(u),Q[y++]=x.bundle,!x.direct&&S.count>S.bodyCount&&(fe(v,b,x),S.replay(a,s.buffer,x.indirectDrawData,n,v,S.bodyCount))}else x.direct?g.commandList.replayDirect(a,x.indirectDrawData,n,v):g.commandList.replay(a,s.buffer,x.indirectDrawData,n,v)}y>0&&(a.executeBundle(Q),Q.length=0)}destroy(){this.bindGroup.destroy();for(const e in this._culls)this._culls[e].release();this._culls=null}_checkIndirect(e){if(!(e||this._indirectFirstInstance))throw new Error("@pixi/3d draws meshes with the WebGPU 'indirect-first-instance' feature, which this device doesn't have.")}};function fe(e,t,r){var s;e.setResource(t.storeBuffer.bufferResource,"uRenderableStorage"),e.setResource(r.survivors.bufferResource,"uRenderableInstanceStorage"),e.setResource(((s=t.instanceStoreBuffer)==null?void 0:s.bufferResource)??W,"uInstanceStorage")}const Q=[];xt.register({clear:()=>{Q.length=0}});var ve,as=(ve=class{constructor(e){h(this,"_morphStoreBuffer",null);h(this,"_geometryDataStoreBuffer",null);h(this,"_atlasPool",null);h(this,"_batcher",null);h(this,"_renderer");this._renderer=e}createMeshAdaptor(e){return new ss(e,this._renderer)}get morphStoreBuffer(){return this._morphStoreBuffer??(this._morphStoreBuffer=new St)}get geometryDataStoreBuffer(){return this._geometryDataStoreBuffer??(this._geometryDataStoreBuffer=new _t)}get atlasPool(){return this._atlasPool??(this._atlasPool=wt.from({rebaseIndices:!1}))}get batcher(){return this._batcher??(this._batcher=new Qr(this._renderer.material3d))}destroy(){var e,t;(e=this._morphStoreBuffer)==null||e.destroy(),this._morphStoreBuffer=null,(t=this._geometryDataStoreBuffer)==null||t.destroy(),this._geometryDataStoreBuffer=null,this._atlasPool=null,this._batcher=null}},h(ve,"extension",{type:[Y.WebGPUSystem],name:"mesh3d"}),ve);const ns=`
  var<private> pos: array<vec2<f32>, 3> = array<vec2<f32>, 3>(
    vec2<f32>(-1.0, -1.0), vec2<f32>(-1.0, 3.0), vec2<f32>(3.0, -1.0));

  struct VertexOutput {
    @builtin(position) position: vec4<f32>,
    @location(0) texCoord: vec2<f32>,
  };

  @vertex
  fn vertexMain(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
    var output: VertexOutput;
    output.texCoord = pos[vertexIndex] * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);
    output.position = vec4<f32>(pos[vertexIndex], 0.0, 1.0);
    return output;
  }

  @group(0) @binding(0) var imgSampler: sampler;
  @group(0) @binding(1) var img: texture_2d<f32>;

  @fragment
  fn fragmentMain(@location(0) texCoord: vec2<f32>) -> @location(0) vec4<f32> {
    return textureSample(img, imgSampler, texCoord);
  }
`;var ye,os=(ye=class{constructor(e){h(this,"_renderer");h(this,"_shaderModule",null);h(this,"_sampler",null);h(this,"_pipelines",Object.create(null));h(this,"_cache",Object.create(null));this._renderer=e}contextChange(){this.destroy()}generate(e){if(e.mipLevelCount<=1)return;const t=this._renderer.gpu.device,r=this._renderer.encoder.commandEncoder,s=this._pipeline(t,e.format),{bindGroups:a,dstViews:i}=this._cache[e.uid]||this._buildCacheEntry(e);for(let u=0;u<i.length;u++){const o=r.beginRenderPass({colorAttachments:[{view:i[u],loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});o.setPipeline(s),o.setBindGroup(0,a[u]),o.draw(3),o.end()}}_buildCacheEntry(e){const t=this._renderer.gpu.device,r=this._pipeline(t,e.format),s=this._renderer.texture.getGpuSource(e),a=[],i=[],u=r.getBindGroupLayout(0);for(let n=1;n<e.mipLevelCount;n++)i.push(s.createView({baseMipLevel:n,mipLevelCount:1,dimension:"2d"})),a.push(t.createBindGroup({layout:u,entries:[{binding:0,resource:this._sampler},{binding:1,resource:s.createView({baseMipLevel:n-1,mipLevelCount:1,dimension:"2d"})}]}));const o={bindGroups:a,dstViews:i};return this._cache[e.uid]=o,o}_pipeline(e,t){const r=this._pipelines[t];if(r)return r;this._shaderModule||(this._shaderModule=e.createShaderModule({code:ns})),this._sampler||(this._sampler=e.createSampler({minFilter:"linear"}));const s=e.createRenderPipeline({layout:"auto",vertex:{module:this._shaderModule,entryPoint:"vertexMain"},fragment:{module:this._shaderModule,entryPoint:"fragmentMain",targets:[{format:t}]}});return this._pipelines[t]=s,s}destroy(){this._shaderModule=null,this._sampler=null,this._pipelines=Object.create(null),this._cache=Object.create(null)}},h(ye,"extension",{type:[Y.WebGPUSystem],name:"mipChain3d"}),ye);function ee(e){return Number.isInteger(e)?`${e}.0`:`${e}`}function is(e){const t=e.some(([s,a])=>s!==0||a!==0),r=[];return t&&r.push("      let texel = 1.0 / sp.z;"),e.forEach(([s,a],i)=>{const u=s===0&&a===0?"uv":`uv + vec2<f32>(${ee(s)}, ${ee(a)}) * texel`;r.push(`      ${i===0?"var s = ":"s += "}textureSampleCompareLevel(uShadowMap, uShadowSampler, ${u}, idx, d);`)}),r.push(e.length===1?"      return s;":`      return s / ${ee(e.length)};`),r.join(`
`)}function us(e){return e===0?"      return shadow;":`      if (cascadeIndex == last) {
        return shadow;
      }

      let hot = vec3<f32>(f32(cascadeIndex == 0), f32(cascadeIndex == 1), f32(cascadeIndex == 2));
      let splitFar = dot(splits, hot);
      let splitNear = dot(splits, vec3<f32>(hot.y, hot.z, 0.0));

      let band = max((splitFar - splitNear) * ${ee(e)}, 1e-4);
      let blend = saturate((viewDepth - splitFar + band) / band);

      if (blend <= 0.0) {
        return shadow;
      }

      let next = sampleShadowAtIndex(baseIndex + cascadeIndex + 1, worldPos, normal, NdotL);

      return mix(shadow, next, blend);`}function pe(e){return{name:`shadow:${e}`,bindings:{global:{uShadowMap:"texture_depth_2d_array",uShadowSampler:"sampler_comparison",uShadowData:`array<vec4<f32>, ${qe*6}>`}},gpu:{header:`
    fn sampleShadowAtIndex(
      idx: i32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32,
    ) -> f32 {
      let slot = idx * 6;
      let lightSpaceMatrix = mat4x4<f32>(
        global.uShadowData[slot],
        global.uShadowData[slot + 1],
        global.uShadowData[slot + 2],
        global.uShadowData[slot + 3],
      );
      let sp = global.uShadowData[slot + 4];

      let biasedPos = worldPos + normal * (sp.y * (1.0 - NdotL));
      let lsp = lightSpaceMatrix * vec4<f32>(biasedPos, 1.0);
      let proj = lsp.xyz / lsp.w;

      let uv = proj.xy * vec2<f32>(0.5, -0.5) + vec2<f32>(0.5);

      if (any(uv < vec2<f32>(0.0)) || any(uv > vec2<f32>(1.0)) || proj.z < 0.0 || proj.z > 1.0) {
        return 1.0;
      }

      let d = proj.z - sp.x / lsp.w;

${is(Bt[e])}
    }

    fn calculateShadow(
      shadowDataIndex: f32,
      cascadeCount: f32,
      worldPos: vec3<f32>,
      normal: vec3<f32>,
      NdotL: f32
    ) -> f32 {
      let baseIndex = i32(shadowDataIndex);

      if (baseIndex == -1) {
        return 1.0;
      }

      let last = i32(cascadeCount) - 1;

      if (last < 1) {
        return sampleShadowAtIndex(baseIndex, worldPos, normal, NdotL);
      }

      let viewDepth = -(camera.uViewMatrix * vec4<f32>(worldPos, 1.0)).z;
      let splits = global.uShadowData[baseIndex * 6 + 5].xyz;

      let crossed = step(splits, vec3<f32>(viewDepth));
      let cascadeIndex = i32(min(dot(crossed, vec3<f32>(1.0)), f32(last)));

      let shadow = sampleShadowAtIndex(baseIndex + cascadeIndex, worldPos, normal, NdotL);

${us(Dt[e])}
    }
  `}}}const cs={hard:pe("hard"),pcf:pe("pcf"),"pcf-high":pe("pcf-high")},ls={float32:"f32",float32x2:"vec2<f32>",float32x3:"vec3<f32>",float32x4:"vec4<f32>",sint32:"i32",sint32x2:"vec2<i32>",sint32x3:"vec3<i32>",sint32x4:"vec4<i32>",uint32:"u32",uint32x2:"vec2<u32>",uint32x3:"vec3<u32>",uint32x4:"vec4<u32>",float16x2:"vec2<f32>",float16x4:"vec4<f32>",unorm8x2:"vec2<f32>",unorm8x4:"vec4<f32>",snorm8x2:"vec2<f32>",snorm8x4:"vec4<f32>",uint8x2:"vec2<u32>",uint8x4:"vec4<u32>",sint8x2:"vec2<i32>",sint8x4:"vec4<i32>",unorm16x2:"vec2<f32>",unorm16x4:"vec4<f32>",snorm16x2:"vec2<f32>",snorm16x4:"vec4<f32>",uint16x2:"vec2<u32>",uint16x4:"vec4<u32>",sint16x2:"vec2<i32>",sint16x4:"vec4<i32>"};function ds(e){const t=ls[e];return t||(O(`[compileAttributesWgsl] Unknown vertex format: "${e}"`),"vec4<f32>")}function fs(e){const t=Object.keys(e);if(t.length===0)return"";const r=[];r.push("struct VertexInput {");let s=0;for(const a of t){const i=ds(e[a]);r.push(`  @location(${s++}) ${a}: ${i},`)}return r.push("}"),r.join(`
`)}const ps={collectData(e){e.data.attributes=Fr(e.bits)},injectCode(e){const t=fs(e.data.attributes);return{header:t,vertexAttributesParam:t&&"input: VertexInput,"}}};function hs(e){return{groupIndex:e,bindingIndex:0,resources:Object.create(null),storages:Object.create(null),uniformBuffers:Object.create(null),uniformGroups:Object.create(null)}}function he(e,t,r){O(`[collectBindings] Binding "${e}" redefined with different type: "${r}" → "${t}". Keeping original.`)}function ms(e,t,r){O(`[collectBindings] Bit "${e}" binding "${t}" has invalid storage type: "${r}". Expected format: storage<StructName>`)}function gs(e,t,r){O(`[collectBindings] Bit "${e}" binding "${t}" has invalid uniform buffer type: "${r}". Expected format: uniform<StructName>`)}function bs(e,t){const r=Object.create(null);Ye(t).forEach(({name:a},i)=>{r[a]=hs(i)});const s=Object.create(null);for(const a of e)if(a.structs)for(const[i,u]of Object.entries(a.structs))i in s||(s[i]=u);for(const a of e)if(a.bindings)for(const[i,u]of Object.entries(a.bindings)){if(!u)continue;const o=i in r;for(const{name:n,spec:l,uniformGroup:c}of Ke(u,i)){const d=Ct(l);if(It.has(d)){if(o){const f=r[i].resources;n in f?f[n]!==d&&he(n,d,f[n]):f[n]=d}}else if(Gt(d)){if(o){const f=Pt(d);if(!f){ms(a.name,n,d);continue}const m=r[i].storages;n in m||(m[n]=f)}}else if(Mt(d)){if(o){const f=Tt(d);if(!f){gs(a.name,n,d);continue}const m=r[i].uniformBuffers;n in m?m[n]!==f&&he(n,f,m[n]):(m[n]=f,s[f]??(s[f]={}))}}else{const f=o?c:i,m=te(f);m in s||(s[m]={});const p=s[m];p[n]&&p[n]!==d?he(n,d,p[n]):p[n]=d,o&&(r[i].uniformGroups[f]=!0)}}}return{structs:s,bindGroups:r}}function vs(e){const{bindGroups:t}=e,r=Object.create(null);for(const s in t){const a=t[s],i=[];let u=a.bindingIndex;a.uniformGroups[s]&&i.push({name:s,binding:u++,kind:"uniform",type:te(s)});for(const o in a.resources)i.push({name:o,binding:u++,kind:"resource",type:a.resources[o]});for(const o in a.storages)i.push({name:o,binding:u++,kind:"storage",type:a.storages[o]});for(const o in a.uniformBuffers)i.push({name:o,binding:u++,kind:"uniform",type:a.uniformBuffers[o]});for(const o in a.uniformGroups)o!==s&&i.push({name:o,binding:u++,kind:"uniform",type:te(o)});r[s]={groupIndex:a.groupIndex,entries:i}}return r}function ys(e){const{structs:t,bindGroups:r}=e;for(const i in r){const{uniformBuffers:u}=r[i];for(const o in u){const n=u[o];if(Object.keys(t[n]??{}).length===0)throw new Error(`[emitBindingsWgsl] Binding "${o}" is "uniform<${n}>", but no bit declares fields for a "${n}" struct.`)}}const s=[];for(const i in t){const u=t[i];s.push(`struct ${i} {`);for(const[o,n]of Object.entries(u))s.push(`  ${o}: ${n},`);s.push("}")}const a=vs(e);for(const i in a){const{groupIndex:u,entries:o}=a[i];for(const n of o){const l=`@group(${u}) @binding(${n.binding})`;n.kind==="uniform"?s.push(`${l} var<uniform> ${n.name}: ${n.type};`):n.kind==="resource"?s.push(`${l} var ${n.name}: ${n.type};`):s.push(`${l} var<storage, read> ${n.name}: array<${n.type}>;`)}}return s.join(`
`)}const xs={collectData(e){e.data.bindings=bs(e.bits,e.template),e.data.structs=e.data.bindings.structs},injectCode(e){return{header:ys(e.data.bindings)}}},Ss="{{fragmentWriteOutputs}}";function _s(e,t){const r=["struct Outputs {"];for(const s in e)r.push(`  ${s}: ${e[s]},`);r.push("}","","struct FragmentOutput {");for(let s=0;s<t.length;s++)e[t[s]]&&r.push(`  @location(${s}) ${t[s]}: ${e[t[s]]},`);return r.push("}"),r.join(`
`)}const ws={collectData(e){e.templateString.includes(Ss)&&(e.data.outputs=$t(e.bits))},injectCode(e){const t=e.data.outputs;if(!t)return{};const r=e.outputLocations;return{header:_s(t,r),fragmentDeclareOutputs:"var outputs: Outputs;",fragmentWriteOutputs:`return FragmentOutput(${r.filter(s=>t[s]).map(s=>`outputs.${s}`).join(", ")});`}}};function Bs(e){return e.charAt(0).toUpperCase()+e.slice(1)}function se(e,t){return`${e}${Bs(t)}`}function Ds(e){const t=Je(e);for(const r of t)if(!(r==="header"||r==="textureGetters"||r.startsWith("vertex")||r.startsWith("fragment"))){const s=se("vertex",r),a=se("fragment",r);O(`[compileShader] Template slot {{${r}}} is not prefixed with "vertex" or "fragment". Did you mean {{${s}}} or {{${a}}}?`)}}const Cs={collectData(e){Ds(e.templateString),e.data.headers=e.bits.map(t=>{var r;return(r=t.gpu)==null?void 0:r.header}).filter(t=>!!(t!=null&&t.trim()))},injectCode(e){return{header:e.data.headers.join(`

`)}}},Is=new Set(["position","frontFacing","sampleIndex","sampleMask"]);function ke(e){return e==="i32"||e==="u32"||e.includes("<i32>")||e.includes("<u32>")}function Gs(e,t,r){O(`[compileInterStageWgsl] Inter-stage variable "${e}" redefined with different type: "${r}" → "${t}". Keeping original.`)}function Ps(e){const t=Object.create(null);for(const r of e)if(r.interStage)for(const[s,a]of Object.entries(r.interStage))Is.has(s)||(s in t?t[s]!==a&&Gs(s,a,t[s]):t[s]=a);return t}function Ms(e){const t=[],r=Object.keys(e);t.push("struct VertexOutput {"),t.push("  @builtin(position) position: vec4<f32>,");let s=0;for(const a of r){const i=e[a],u=ke(i)?" @interpolate(flat)":"";t.push(`  @location(${s++})${u} ${a}: ${i},`)}t.push("}"),t.push(""),t.push("struct FragmentInput {"),t.push("  @builtin(position) position: vec4<f32>,"),t.push("  @builtin(front_facing) frontFacing: bool,"),s=0;for(const a of r){const i=e[a],u=ke(i)?" @interpolate(flat)":"";t.push(`  @location(${s++})${u} ${a}: ${i},`)}return t.push("}"),t.join(`
`)}const Ts={collectData(e){e.data.interStage=Ps(e.bits)},injectCode(e){return{header:Ms(e.data.interStage)}}},$s={collectData(e){e.data.overrides=Ot(e.bits)},injectCode(e){return{header:Rt(e.data.overrides)}}},Rs=/\{\{(.*?)\}\}/g;function Os(e){const t=new Set;for(const r of e)if(r)for(const s of r.matchAll(Rs))t.add(s[1]);return t}function Ls(e,t){const r=Je(e),s=Os(Object.values(t));for(const[a,i]of Object.entries(t))i&&/\S/.test(i)&&!r.has(a)&&!s.has(a)&&O(`[compileShader] Generated code for slot {{${a}}} but template doesn't have it. Slot names are prefixed with stage: vertex.input → {{vertexInput}}, fragment.end → {{fragmentEnd}}.`)}const Es={collectData(e){e.data.vertexSlots=$e(e.bits,"gpu","vertex"),e.data.fragmentSlots=$e(e.bits,"gpu","fragment")},injectCode(e){const t={};for(const[s,a]of Object.entries(e.data.vertexSlots))t[se("vertex",s)]=a.join(`
`);for(const[s,a]of Object.entries(e.data.fragmentSlots))t[se("fragment",s)]=a.join(`
`);Ls(e.templateString,t);const r=t.fragmentFetch;return t.fragmentInputParam=r?"stageInput: FragmentInput":"input: FragmentInput",r&&(t.fragmentFetch=`var input = stageInput;
${r}`),t}};function Vs(e,t){var i;const r=At(e),s=kt(r),a=Object.create(null);for(const u of t)if(u.bindings){for(const[o,n]of Object.entries(u.bindings))if(n)for(const{name:l,spec:c}of Ke(n,o))l in a||(a[l]=Ft(c))}for(const u of r.groups){const o=a[u.name];if(!o||o==="both")continue;const n=(i=s[u.group])==null?void 0:i.find(l=>l.binding===u.binding);n&&(n.visibility=o==="vertex"?re.VERTEX:re.FRAGMENT)}return s}const As=`diagnostic(off, derivative_uniformity);
`;function me(e){const{bits:t,template:r,extraPlugins:s=[],inputs:a={},outputLocations:i=Lt}=e,u=[$s,xs,ps,Ts,ws,Cs,Es],o=[...s,...u],n={bits:Et(t),template:r,templateString:r.gpu,data:{},inputs:a,outputLocations:i},l=`${As}${Vt(n,o)}`;return{vertex:{source:l,entryPoint:"mainVertex"},fragment:{source:l,entryPoint:"mainFragment"},structs:n.data.structs||{},gpuLayout:Vs(l,n.bits),bits:n.bits}}function ks(e){return et({name:"getMaterial",struct:"Material",fields:e,base:"i32(index)",load:t=>`textureLoad(uMaterialStorage, ${Ut(t)}, 0)`})}const Fs={injectCode(e){var s;const t=(s=e.data.structs)==null?void 0:s.Material;if(!t)return{};const r="var material = getMaterial(vMaterialIndex);";return{textureGetters:ks(t),vertexStoreAccess:r,fragmentStoreAccess:r}}},J={name:"global",structs:{Light:jt},bindings:{global:{uGlobalLightParams:"vec4<f32>",uTime:"f32",uFogColor:"vec3<f32>",uDisplayExposure:"f32",uFogParams:"vec3<f32>",uExposure:"f32",uHemisphereSky:"vec3<f32>",uHemisphereGround:"vec3<f32>",uHemisphereUp:"vec3<f32>",uLightData:"array<vec4<f32>, 128>",uShadowData:`array<vec4<f32>, ${qe*6}>`,uSampler:"sampler",uEnvironmentTexture:"texture_cube<f32>",uBrdfLutTexture:"texture_2d<f32>",uBrdfLutSampler:"sampler",uShadowMap:"texture_depth_2d_array",uShadowSampler:"sampler_comparison",uOpaqueDepthTexture:"texture_depth_2d",uOpaqueColorTexture:"texture_2d<f32>",uMaterialStorage:"texture_2d<u32>"}},gpu:{header:`
const LIGHT_DIRECTIONAL: f32 = 0.0;
const LIGHT_POINT: f32 = 1.0;
const LIGHT_SPOT: f32 = 2.0;
`}};function ge(e,t){let r=e._gpuData[t.uid];if(!r){const s=zt(e._lightDataList.data,e._shadowDataList.data);t.ubo.ensureUniformGroup(s),s.buffer.autoGarbageCollect=!1;const a=new le;a.addressMode="repeat";const i=new le;i.compare="less";const u=new le;u.addressMode="clamp-to-edge";const o=new We({global:s,uSampler:a,uEnvironmentTexture:Ht.source,uBrdfLutTexture:Re.EMPTY.source,uBrdfLutSampler:u,uShadowMap:Xe.source,uShadowSampler:i,uOpaqueDepthTexture:Wt,uOpaqueColorTexture:Re.EMPTY.source,uMaterialStorage:Nt.source});r=new qt(s,o,{opaqueColor:{group:o,slot:"uOpaqueColorTexture"},opaqueDepth:{group:o,slot:"uOpaqueDepthTexture"},shadowMap:{group:o,slot:"uShadowMap"}}),e._gpuData[t.uid]=r}return r}function Us(e,t,r){const s=`uMaterialTexture${t}, uMaterialSampler${t}`,[a,i]=r?[", layer: i32",", layer"]:["",""];return[`fn ${e}Direct(uv: vec2<f32>${a}) -> vec4<f32> {`,`  return textureSampleGrad(${s}, uv${i}, vec2<f32>(0.0), vec2<f32>(0.0));`,"}",`fn ${e}Grad(uv: vec2<f32>${a}, ddx: vec2<f32>, ddy: vec2<f32>) -> vec4<f32> {`,`  return textureSampleGrad(${s}, uv${i}, ddx, ddy);`,"}",`fn ${e}(uv: vec2<f32>${a}) -> vec4<f32> {`,`  return textureSample(${s}, uv${i});`,"}"]}function Fe(e){return{collectData(t){t.bits.some(r=>r.name.startsWith("materialBindings:"))||t.bits.unshift(Kt(t.bits,e))},injectCode(t){const r=Yt(t.bits),s=t.inputs.textureUvSets,a=new Set(t.bits.flatMap(o=>Object.keys(o.interStage??{}))),i=[],u=[];for(let o=0;o<r.length;o++){const{name:n,type:l}=r[o];i.push(...Us(`sample${te(n)}`,o,l==="texture_2d_array<f32>"));const c=(s==null?void 0:s[o])===1?"vUV1":"vUV";a.has(c)&&u.push(`let ${n}UV = input.${c};`)}return{textureGetters:i.join(`
`),fragmentMaterial:u.join(`
  `)}}}}const js=new yr({}),zs={direct:[Ee,Fe("direct")],merged:[Ee,Fs,Fe("merged")]},Ns=`


{{header}}
{{textureGetters}}
{{vertexHeader}}

@vertex
fn mainVertex(
  {{vertexAttributesParam}}
  @builtin(instance_index) instanceIndex: u32,
  @builtin(vertex_index) vertexIndex: u32
) -> VertexOutput {
  var output: VertexOutput;

  var vMaterialIndex: u32 = 0u;
  var position = vec4<f32>(0.0, 0.0, 0.0, 1.0);
  var normal = vec3<f32>(0.0, 0.0, 1.0);
  var tangent = vec3<f32>(0.0);
  var uv = vec2<f32>(0.0);
  var modelMatrix = mat4x4<f32>(
    vec4<f32>(1.0, 0.0, 0.0, 0.0),
    vec4<f32>(0.0, 1.0, 0.0, 0.0),
    vec4<f32>(0.0, 0.0, 1.0, 0.0),
    vec4<f32>(0.0, 0.0, 0.0, 1.0)
  );

  {{vertexFetch}}

  {{vertexInput}}

  {{vertexStoreAccess}}

  {{vertexDeform}}

  {{vertexBeforeTransform}}

  var worldPosition = modelMatrix * position;
  let modelMatrix3 = mat3x3<f32>(modelMatrix[0].xyz, modelMatrix[1].xyz, modelMatrix[2].xyz);
  let normalScale = 1.0 / vec3<f32>(
    dot(modelMatrix3[0], modelMatrix3[0]),
    dot(modelMatrix3[1], modelMatrix3[1]),
    dot(modelMatrix3[2], modelMatrix3[2])
  );
  var worldNormal = modelMatrix3 * (normal * normalScale);
  var clipPosition = camera.uViewProjectionMatrix * worldPosition;

  {{vertexAfterTransform}}

  {{vertexEnd}}

  output.position = clipPosition;
  output.vPosition = worldPosition.xyz;
  output.vNormal = worldNormal;
  output.vUV = uv;
  output.vMaterialIndex = vMaterialIndex;

  return output;
}

@fragment
fn mainFragment({{fragmentInputParam}}) -> FragmentOutput {
  {{fragmentFetch}}
  {{fragmentDeclareOutputs}}
  var normal = normalize(input.vNormal);
  var albedo: vec3<f32> = vec3<f32>(1.0);
  var finalColor: vec3<f32>;
  var alpha: f32 = 1.0;

  let vMaterialIndex = input.vMaterialIndex;
  {{fragmentStoreAccess}}

  {{fragmentMaterial}}

  finalColor = albedo;

  {{fragmentLighting}}

  finalColor *= inputExposure(global.uExposure, global.uDisplayExposure);

  {{fragmentEnd}}

  outputs.color = vec4<f32>(finalColor * alpha, alpha);

  {{fragmentWriteOutputs}}
}
`,Ws={name:"layout",outputs:{color:"vec4<f32>"},interStage:{vNormal:"vec3<f32>",vUV:"vec2<f32>",vPosition:"vec3<f32>",vMaterialIndex:"u32"}},Hs={bindGroups:[{name:"global",ubo:!0},"camera","pipe","batch"],gpu:Ns},qs=[[re.VERTEX,"vertex"],[re.FRAGMENT,"fragment"]];function Ys(e,t,r,s,a){const{maxSamplersPerShaderStage:i,maxSampledTexturesPerShaderStage:u,maxStorageBuffersPerShaderStage:o}=r;for(const[n,l]of qs){let c=0,d=0,f=0,m=0,p=0;for(let D=0;D<e.length;D++){const I=e[D];if(I)for(const M of I)M.visibility&n&&(M.texture&&(c++,D===t&&f++),M.sampler&&(d++,D===t&&m++),M.buffer&&M.buffer.type!=="uniform"&&p++)}if(p>o)throw new Error(`[MaterialSystemGpu] ${s.constructor.name}'s shader binds ${p} storage buffers in the ${l} stage, but this device allows ${o} (maxStorageBuffersPerShaderStage). Remove a storage binding from its bits, or tag one that a single stage reads with that stage's \`visibility\`.`);const v=d>i;if(!v&&c<=u)continue;const y=`${d} samplers`,B=`${i} (maxSamplersPerShaderStage)`,P=`${c} sampled textures`,b=`${u} (maxSampledTexturesPerShaderStage)`,[g,C,x]=v?[y,B,`Sampled textures: ${c} of ${b}`]:[P,b,`Samplers: ${d} of ${B}`],S=_r(a);throw new Error(`[MaterialSystemGpu] ${s.constructor.name}'s shader binds ${g} in the ${l} stage, but this device allows ${C}. ${x}. The engine's globals take ${d-m} samplers and ${c-f} sampled textures, and the material's ${S.length} texture slots take ${m} samplers and ${f} sampled textures: ${S.join(", ")}. Turn off a feature group or remove a texture slot.`)}}var xe,Ks=(xe=class{constructor(e){h(this,"_destroyed",!1);h(this,"_renderer");h(this,"_shaderCache",new Map);h(this,"_materialStoreBuffer",null);this._renderer=e}get materialStoreBuffer(){return this._materialStoreBuffer??(this._materialStoreBuffer=new Jt({alignment:this._renderer.limits.minUniformBufferOffsetAlignment,rendererType:this._renderer.type}))}compileViewShader(e,t){const r=me({bits:[J,de,...e],template:t});return Oe(r.bits,t),Z.from({gpu:r})}compilePassShader(e,t,r,s,a={}){const{inputs:i,form:u="direct",bind:o=!0,plugins:n,instanceLayout:l}=a,c=this._buildPassDescriptor(e,t,r,i);if(n||(Le(s),Le(c.bitsGpu)),o){const f=this.materialStoreBuffer;f.register(e),f.update()}const d=this.compileShader(s,c,e,n,l,u);return o&&d.bindsMaterial&&(d.shader.groups[3]=u==="merged"?e._getMergedBindGroup():e._getBindGroup()),d}bindMaterial(e,t){e.groups[3]&&(t._refreshTextureBindings(),e.groups[3]=t._getBindGroup())}compileIsolatedShader(e,t,r){return Z.from({gpu:me({bits:e,template:t}),groups:r})}compileShader(e,t,r,s=[],a,i="direct"){var v;const u=[...e];let o="";for(let y=0;y<e.length;y++)Xt(e[y]),o+=`${e[y].name}|`;(t.includeGlobal??!0)&&(u.push(J),o+=`${J.name}|`),(t.includeCamera??!0)&&(u.push(de),o+=`${de.name}|`);const n=t.bitsGpu,l=r._materialLayoutBit,c=Zt(n),d=c>=0;let f=!1;for(let y=0;y<n.length;y++)y===c&&u.push(l),u.push(n[y]),f||(f=((v=n[y].interStage)==null?void 0:v.vUV1)!==void 0);o+=t.keyGpu,a&&je(u)&&(o+=`|inst:${a.key}`);const m=d&&f?r._textureUvSets:void 0;m&&(o+=`|uvSets:${m.join("")}`),d&&(o+=`|${l.name}|${i}`);let p=this._shaderCache.get(o);if(!p){const y=me({bits:u,template:t.template,extraPlugins:[...d?zs[i]:[],...s],inputs:{instanceLayout:a,textureUvSets:m},outputLocations:t.outputLocations});if(Oe(y.bits,t.template),Ys(y.gpuLayout,Ye(t.template).findIndex(B=>B.name==="batch"),this._renderer.gpu.device.limits,r,y.bits),d){const B=Qt(y.bits);er(B,r),tr(B,r)}p={shader:Z.from({gpu:{...y,name:o},overrides:t.overrides}),bindsMaterial:d},this._shaderCache.set(o,p)}return p}_buildPassDescriptor(e,t,r,s){var D,I,M;const a=((D=e._passes[t.bit])==null?void 0:D.shaderDescriptor)||((I=t.descriptor)==null?void 0:I.shaderDescriptor);if(a!=null&&a.template)return a;if(a&&!t.level)throw new Error(`[MaterialSystemGpu] The '${t.name}' pass draws ${e.constructor.name} with a shader that has no template. Give the pass a \`level\`, such as 'shape', to draw it with the material's own bits, or give the shader a template of its own.`);const i=e.fog?r._fogBit:null,u=r._toneMappingBit,o=!!(s!=null&&s.color)&&e.vertexColors,n=rr(e,u,!!i||o),l=e.getPrimaryDescriptor(r),c=[J,Ws,n],d=c.length;s!=null&&s.normal&&c.push(Sr);const f=e._textureUvSets;s!=null&&s.uv&&c.push(sr(s.uv)),s!=null&&s.uv1&&f.includes(1)&&c.push(ar(s.uv1)),e.doubleSided&&c.push(nr),e.flatShading&&c.push(or);const m=e.textures.normal,p=!!(s!=null&&s.tangent),v=!!(s!=null&&s.uv)||!!(s!=null&&s.uv1)&&f[e._slotByName.normal]===1;m&&m!==ir&&v&&c.push(p?ur:cr),o&&c.push(lr);const y=e.lit;s!=null&&s.billboardBit&&c.push(s.billboardBit);const B=s==null?void 0:s.shapeBits;if(B)for(let w=0;w<B.length;w++)c.push(B[w]);for(let w=0;w<l.bitsGpu.length;w++){const _=l.bitsGpu[w];c.push(p?dr(_):_)}e.alphaMode==="opaque"&&c.push(fr),i&&c.push(i),n!==pr&&u&&c.push(e._skipsToneCurve?hr:u),y&&c.push((s==null?void 0:s.receiveShadow)!==!1&&r._hasShadows?cs[r.shadowFilter]:mr,gr(u!==null));const P=t.level,b=P!==void 0&&P!=="color",g=b?void 0:l.template,C=br(c,t,!!g),x=l.overrides;if(b){let w=d;for(let _=d;_<c.length;_++)vr(c[_],P)&&(c[w++]=c[_]);c.length=w}if(a)for(let w=0;w<a.bitsGpu.length;w++)c.push(a.bitsGpu[w]);const S=(M=e._passes[t.bit])==null?void 0:M.extraBits;if(S)for(let w=0;w<S.length;w++)c.push(S[w]);return js.update({bitsGpu:c,template:g??Hs,overrides:{...b&&x?xr(x,c):x,...a==null?void 0:a.overrides},outputLocations:C,includeGlobal:!1})}destroy(){var e;if(!this._destroyed){this._destroyed=!0;for(const{shader:t}of this._shaderCache.values())t.destroy();this._shaderCache=null,(e=this._materialStoreBuffer)==null||e.destroy(),this._materialStoreBuffer=null}}},h(xe,"extension",{type:[Y.WebGPUSystem],name:"material3d"}),xe),Js=class extends wr{constructor(t){const r=Br();r.depthTest=!0,r.depthMask=!0,r.culling=!0,r.clockwiseFrontFace=!1,r.blend=!1;super({renderer:t.renderer,name:"shadow",description:"Renders shadow-casting scene geometry into each light shadow map.",bit:Cr.SHADOW,shadowMapHandle:t.shadowMapHandle,level:"cutout",descriptor:{state:r,shaderDescriptor:{bitsGpu:[Dr]}}});h(this,"_applyZRangeFix",!0)}prepare(t){this._bindShadowSource(t.view3d,this.renderTarget.depthStencilTexture),super.prepare(t)}render(t){const{view3d:r,lights:s}=t,a=this.pipe.renderer,i=a.pipeline,u=r._pipesByMode[this._drawOptions.mode],o=this._drawOptions,{group:n,slot:l}=this._shadowMapBinding,c=n.layout[l];n.setResourceUnwatched(Xe.source,c),i.setColorMask(0);for(const d of s){if(!Ir(d))continue;const f=Gr(d);for(let m=0;m<f;m++){const p=this._cascadeSlot(d,m);if(p.needsRender){a.renderTarget.bind({target:this.renderTarget,clear:!0,layer:d._shadowDataIndex+m}),a.ubo.updateUniformGroup(p.cameraData.uniformGroup),p.cameraData.uniformGroup.buffer.autoGarbageCollect=!1,o.passUid=p.uid,o.cameraData=p.cameraData,o.cullFrustum=p.cameraData.frustum;for(let v=0;v<u.length;v++)u[v].draw(o,t)}}this._completeShadowUpdate(d)}i.setColorMask(15),n.setResourceUnwatched(this.renderTarget.depthStencilTexture,c),t.activeTarget=null}};const Xs=13421772,Ue=new Lr,X=new Ze,N={x:0,y:0};var Se,Zs=(Se=class{constructor(e){h(this,"renderer");h(this,"_viewport",new Ze);h(this,"_managedViews");h(this,"_destroyed",!1);h(this,"_colorOutputDraw",null);h(this,"_depthClearShader",null);h(this,"_depthClearState",null);this.renderer=e,this._managedViews=new Pr(e)}createShadowPass(e){return new Js({renderer:this.renderer,shadowMapHandle:e.shadowMapHandle})}setViewport(e){this.renderer.encoder.setViewport(e)}clearDepth(e){this._depthClearShader||this._buildDepthClear();const{encoder:t,pipeline:r}=this.renderer;r.setColorMask(0),t.draw({geometry:Mr(),shader:this._depthClearShader,state:this._depthClearState}),r.setColorMask(15)}_buildDepthClear(){const e=new Tr;e.depthTest=!1,e.depthMask=!0,e.culling=!1,e.blend=!1,this._depthClearState=e,this._depthClearShader=Z.from({gpu:{vertex:{entryPoint:"mainVertex",source:`
            struct VertexOutput { @builtin(position) position: vec4<f32> };

            @vertex
            fn mainVertex(@location(0) aPosition: vec2<f32>) -> VertexOutput {
              var output: VertexOutput;
              output.position = vec4<f32>(aPosition, 1.0, 1.0);
              return output;
            }
          `},fragment:{entryPoint:"mainFragment",source:`
            @fragment
            fn mainFragment() -> @location(0) vec4<f32> {
              return vec4<f32>(0.0, 0.0, 0.0, 1.0);
            }
          `}}})}copyColor(e,t,r){const{target:s,viewport:a}=e;if(!s.colorTexture)return;this.renderer.renderTarget.finishRenderPass();const i=t.frame,u=t.source.resolution;N.x=Math.round(i.x*u),N.y=Math.round(i.y*u),this.renderer.renderTarget.copyToTexture(s,t,X.copyFrom(a),X,N),r.activeTarget=null}outputColor(e,t,r,s){e.target.colorTexture&&(this.renderer.renderTarget.finishRenderPass(),(this._colorOutputDraw??(this._colorOutputDraw=new $r(this.renderer))).draw(this,e,t,s),r.activeTarget=null)}generateMips(e,t){const r=t.view3d._graph.getTexture(e,t).source;this.renderer.renderTarget.finishRenderPass(),t.activeTarget=null,this.renderer.mipChain3d.generate(r)}resolveColor(){}copyDepth(e,t,r){const{target:s,viewport:a}=e;s.depthStencilTexture&&(this.renderer.renderTarget.finishRenderPass(),N.x=0,N.y=0,this.renderer.renderTarget.copyDepthTexture(s,t,X.copyFrom(a),X,N),r.activeTarget=null)}validateRenderable(){return!1}addRenderable(e,t){this.renderer.renderPipes.batch.break(t),t.add(e)}updateRenderable(){}execute(e){var n,l;if(!e.isRenderable)return;const t=ge(e,this.renderer),r=this.renderer.renderTarget.renderTarget;e._ensureInitialized(this.renderer,t,r.colorTexture.source.resolution),this._managedViews.track(e);const s=e.environment;s&&t.globalBindGroup.setResource(this.renderer.environment3d.getBrdfLut().source,"uBrdfLutTexture");const a=this.renderer.environment3d.getPrefilteredEnvironment(s);t.globalBindGroup.getResource("uEnvironmentTexture")!==a&&(t.globalBindGroup.setResource(a,"uEnvironmentTexture"),e._invalidateBundleCaches());const i={view3d:e,lights:e.lights,defaultTarget:r,defaultFrontFaceInverted:!1,activeTarget:null,needsDepthClear:!0,viewport:this._viewport,activeViewport:this._viewport,globalBindGroup:t.globalBindGroup,renderer:this.renderer};if(!Rr(e,i))return;const u=e._pipes;for(let c=0;c<u.length;c++)(l=(n=u[c]).update)==null||l.call(n,i);const o=this.renderer.material3d._materialStoreBuffer;o&&(o.update(),t.lastMaterialStoreBufferVersion!==o.bufferVersion&&(t.lastMaterialStoreBufferVersion=o.bufferVersion,e._invalidateDrawCaches()),t.globalBindGroup.setResource(o.texture.source,"uMaterialStorage")),this.prepareView(i),e._graph.run(i)}destroy(){var e,t;this._destroyed||(this._destroyed=!0,this._managedViews.destroy(),(e=this._colorOutputDraw)==null||e.destroy(),this._colorOutputDraw=null,(t=this._depthClearShader)==null||t.destroy(),this._depthClearShader=null,this._depthClearState=null)}prepareView(e){const{view3d:t,lights:r}=e;Or(t,r,ge(t,this.renderer)),this._updateGlobalUniforms(t)}_updateGlobalUniforms(e){const{fog:t}=e,r=ge(e,this.renderer).globalUniformGroup,s=r.uniforms;if(s.uTime=performance.now()/1e3,s.uExposure=e.exposure,s.uDisplayExposure=Math.pow(e.exposure,1/2.2),t){Ue.setValue(t.color??Xs),Er(s.uFogColor,0,Ue,e.exposure);const a=s.uFogParams;a[0]=t.near||0,a[1]=t.far||99999999,a[2]=t.density||0}r.update(),this.renderer.ubo.updateUniformGroup(r)}},h(Se,"extension",{type:[Y.WebGPUPipes],name:"view3d"}),Se);Vr.add(Nr,Ar,as,os,Ks,Zs);export{Nr as ComputeSystemGpu,ts as CullResult,Ae as CullResults,W as EMPTY_BUFFER_RESOURCE,ta as GPU_VISIBILITY_MIN,Ks as MaterialSystemGpu,Qr as Mesh3DBatcherGpu,ss as MeshAdaptorGpu,as as MeshSystemGpu,os as MipChainSystemGpu,Js as ShadowRenderPassGpu,Zs as View3DPipeGpu,vs as buildWgslBindingMap,bs as collectBindings,me as compileWgslSource,Zr as createMeshPipeBindGroupGpu,Fe as createTexturesPluginGpu,ys as emitBindingsWgsl,et as generateWgslStructAccessor,ge as getGlobalGpuData,J as globalBitGpu,qr as instanceAccessPlugin,Fs as materialTextureAccessPlugin,st as meshPipePluginsGpu,De as meshPipeVertexBitGpu,rt as meshShaderBitsGpu,Yr as morphTargetBitGpu,Kr as morphTargetNormalBitGpu,se as prefixSlotName,we as produceCpuCompaction,es as produceVisibilityCompaction,cs as shadowBitsGpu,Jr as skinningBitGpu,ps as wgslAttributesPlugin,xs as wgslBindingsPlugin,ws as wgslFragmentOutputsPlugin,Cs as wgslHeadersPlugin,Ts as wgslInterStagePlugin,$s as wgslOverridesPlugin,Es as wgslStageSlotsPlugin};
