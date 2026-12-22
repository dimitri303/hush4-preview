const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-CuxDwQ5v.js","./index-CxOw7-dQ.css","./init-LWCGkAmd.js"])))=>i.map(i=>d[i]);
var Sr=Object.defineProperty;var Dr=(s,t,e)=>t in s?Sr(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var l=(s,t,e)=>Dr(s,typeof t!="symbol"?t+"":t,e);import{aI as Ir,cB as be,cr as ki,cC as kr,cD as Mr,cE as Br,cF as Fr,a2 as vs,cG as Ar,cH as Rr,cI as Vr,cJ as Be,cK as Er,a3 as Rt,cL as Lr,O as fe,C as de,cM as De,cN as Vt,c9 as te,cO as Rs,cP as Et,cQ as Z,cR as Or,cS as Tt,cT as Nr,U as Vs,V as zr,X as ct,af as vt,cU as Mi,cV as yt,cW as Ht,cX as Se,cY as ys,cZ as Ur,c_ as Bi,c2 as Fi,B as lt,ch as qt,c$ as nt,d0 as bt,d1 as Hr,bS as qr,d2 as Gr,d3 as $r,a7 as Ai,d4 as Wr,d5 as me,d6 as jr,aD as Ri,d7 as Vi,d8 as Kr,d9 as Ei,cb as Yr,ah as wt,aE as Xr,T as ue,da as bs,aq as We,db as Zr,dc as Jr,y as Gt,ao as Yt,dd as Es,de as Qr,df as $t,dg as en,ct as tn,bx as Li,n as Oi,dh as dt,aB as Lt,bz as St,aj as Ni,b$ as sn,di as rn,dj as nn,a$ as gt,b5 as on,dk as Ls,cd as an,w as Os,dl as cn,dm as ln,Q as ws,dn as hn,dp as Ts,dq as un,dr as dn,ds as fn,dt as pn,du as Xt,dv as mn,_ as Wt}from"./index-CuxDwQ5v.js";import{a as gn,E as Zt}from"./EventSystem-qzff4orJ.js";import{u as Dt}from"./uniformParsers-Cv6n06r2.js";class zi extends Ir{constructor(t){super({...t,mipLevelCount:t.resource.length}),this.uploadMethodId="compressed"}}var _n=class{constructor(s){l(this,"label");l(this,"tracks");l(this,"duration",0);this.label=s.label,this.tracks=s.tracks||[],this.duration=s.duration??this._getDuration()}_getDuration(){let s=0;for(let t=0;t<this.tracks.length;t++){const e=this.tracks[t],i=e.times[e.times.length-1];i>s&&(s=i)}return s}};const Ns=4,xn=128,Ot=16,zs=1e-7,Us=1.0000000000000007,ft=new Uint32Array(1024),Jt=new Uint32Array(Ot),$=new Float64Array(96),Hs=new Float64Array(Ot);let ce=new Int32Array(64),pe=new Float64Array(64),qs=0;const Ce=new Float64Array(5),It=[],Qt=[];let Gs=0;function $s(){const s=new Int32Array(ce.length*2);s.set(ce),ce=s;const t=new Float64Array(pe.length*2);t.set(pe),pe=t}function es(s){return s=(s|s<<16)&50331903,s=(s|s<<8)&50393103,s=(s|s<<4)&51130563,(s|s<<2)&153391689}var vn=class{constructor(s,t){l(this,"triangle",-1);l(this,"u",0);l(this,"v",0);l(this,"_positions");l(this,"_indices");l(this,"_bounds");l(this,"_links");l(this,"_nodeCount",0);l(this,"_tris");this._positions=s,this._indices=t;const e=Math.floor(t?t.length/3:s.length/9),i=new Float32Array(e*6),r=new Float32Array(e*3);let n=1/0,o=1/0,a=1/0,c=-1/0,h=-1/0,u=-1/0;for(let v=0;v<e;v++){const b=(t?t[v*3]:v*3)*3,T=(t?t[v*3+1]:v*3+1)*3,y=(t?t[v*3+2]:v*3+2)*3;for(let w=0;w<3;w++){const S=Math.min(s[b+w],s[T+w],s[y+w]),P=Math.max(s[b+w],s[T+w],s[y+w]);i[v*6+w]=S,i[v*6+3+w]=P,r[v*3+w]=(S+P)*.5}n=Math.min(n,r[v*3]),o=Math.min(o,r[v*3+1]),a=Math.min(a,r[v*3+2]),c=Math.max(c,r[v*3]),h=Math.max(h,r[v*3+1]),u=Math.max(u,r[v*3+2])}const d=c>n?1023.99/(c-n):0,p=h>o?1023.99/(h-o):0,m=u>a?1023.99/(u-a):0;let _=new Uint32Array(e),f=new Uint32Array(e);for(let v=0;v<e;v++){const b=(r[v*3]-n)*d|0,T=(r[v*3+1]-o)*p|0,y=(r[v*3+2]-a)*m|0;_[v]=es(b)<<2|es(T)<<1|es(y),f[v]=v}let x=new Uint32Array(e),g=new Uint32Array(e);for(let v=0;v<30;v+=10){ft.fill(0);for(let T=0;T<e;T++)ft[_[T]>>>v&1023]++;let b=0;for(let T=0;T<1024;T++){const y=ft[T];ft[T]=b,b+=y}for(let T=0;T<e;T++){const y=ft[_[T]>>>v&1023]++;x[y]=_[T],g[y]=f[T]}[_,x]=[x,_],[f,g]=[g,f]}this._tris=f,this._bounds=new Float32Array(Math.max(1,Math.ceil(e/Ns)*2)*8),this._links=new Uint32Array(this._bounds.buffer),this._split(i,r,_,x,g),this._nodeCount*8<this._bounds.length&&(this._bounds=this._bounds.slice(0,this._nodeCount*8),this._links=new Uint32Array(this._bounds.buffer)),this._fitBounds(i)}update(){this._fitBounds(null)}raycast(s,t=1/0){return this._walkRay(s,t,null)}_raycastAll(s,t,e){this._walkRay(s,t,e)}_walkRay(s,t,e){if(this._tris.length===0)return e===null&&(this.triangle=-1),-1;const i=s.origin.x,r=s.origin.y,n=s.origin.z,o=s.direction.x,a=s.direction.y,c=s.direction.z,h=1/o,u=1/a,d=1/c,p=this._positions,m=this._indices,_=this._tris,f=this._bounds,x=this._links;let g=t,v=-1,b=0,T=0,y=0;for(ce[y]=0,pe[y++]=0;y>0;){const w=ce[--y];if(pe[y]>=g)continue;const S=x[w*8+6],P=x[w*8+7];if(P>0){for(let O=S;O<S+P;O++){const U=_[O]*3,z=(m?m[U]:U)*3,N=(m?m[U+1]:U+1)*3,W=(m?m[U+2]:U+2)*3,K=p[z],ie=p[z+1],le=p[z+2],he=p[N]-K,Y=p[N+1]-ie,J=p[N+2]-le,X=p[W]-K,E=p[W+1]-ie,j=p[W+2]-le,H=a*j-c*E,Q=c*X-o*j,ee=o*E-a*X,re=he*H+Y*Q+J*ee;if(re>-1e-7&&re<zs)continue;const q=1/re,G=i-K,se=r-ie,ne=n-le,ae=q*(G*H+se*Q+ne*ee);if(!(ae>=0&&ae<=1))continue;const ge=se*J-ne*Y,we=ne*he-G*J,Ae=G*Y-se*he,Ge=q*(o*ge+a*we+c*Ae);if(!(Ge>=0&&ae+Ge<=1))continue;const $e=q*(X*ge+E*we+j*Ae);if($e>=zs&&$e<g){if(e!==null){e.push($e,_[O],ae,Ge);continue}g=$e,v=O,b=ae,T=Ge}}continue}y+2>ce.length&&$s();let I=S*8,D=(f[I]-i)*h,k=(f[I+3]-i)*h,C=(f[I+1]-r)*u,M=(f[I+4]-r)*u,F=(f[I+2]-n)*d,B=(f[I+5]-n)*d,V=Math.max(Math.min(D,k),Math.min(C,M),Math.min(F,B),0),A=Math.min(Math.max(D,k),Math.max(C,M),Math.max(F,B));const R=A*Us>=V?V:A<V?1/0:0;I+=8,D=(f[I]-i)*h,k=(f[I+3]-i)*h,C=(f[I+1]-r)*u,M=(f[I+4]-r)*u,F=(f[I+2]-n)*d,B=(f[I+5]-n)*d,V=Math.max(Math.min(D,k),Math.min(C,M),Math.min(F,B),0),A=Math.min(Math.max(D,k),Math.max(C,M),Math.max(F,B));const L=A*Us>=V?V:A<V?1/0:0;R<=L?(L<g&&(ce[y]=S+1,pe[y++]=L),R<g&&(ce[y]=S,pe[y++]=R)):(R<g&&(ce[y]=S,pe[y++]=R),L<g&&(ce[y]=S+1,pe[y++]=L))}return e!==null?-1:v<0?(this.triangle=-1,-1):(this.triangle=_[v],this.u=b,this.v=T,g)}closestPointToPoint(s,t,e=1/0){const i=this._nearest(s,e,!1);return i<0?(this.triangle=-1,-1):(this.triangle=this._tris[qs],this.u=Ce[0],this.v=Ce[1],t.set(Ce[2],Ce[3],Ce[4]),Math.sqrt(i))}intersectsSphere(s){return this._nearest(s.center,s.radius,!0)>=0}_nearest(s,t,e){if(this._tris.length===0||t<0)return-1;const i=s.x,r=s.y,n=s.z,o=this._positions,a=this._indices,c=this._tris,h=this._bounds,u=this._links;let d=t*t,p=-1,m=0,_=0,f=0,x=0,g=0,v=0;for(ce[v]=0,pe[v++]=0;v>0;){const b=ce[--v];if(pe[v]>d)continue;const T=u[b*8+6],y=u[b*8+7];if(y>0){for(let C=T;C<T+y;C++){const M=c[C]*3,F=(a?a[M]:M)*3,B=(a?a[M+1]:M+1)*3,V=(a?a[M+2]:M+2)*3,A=o[F],R=o[F+1],L=o[F+2],O=o[B]-A,U=o[B+1]-R,z=o[B+2]-L,N=o[V]-A,W=o[V+1]-R,K=o[V+2]-L,ie=i-A,le=r-R,he=n-L,Y=O*ie+U*le+z*he,J=N*ie+W*le+K*he,X=Y-(O*O+U*U+z*z),E=J-(N*O+W*U+K*z),j=Y-(O*N+U*W+z*K),H=J-(N*N+W*W+K*K),Q=Y*E-X*J,ee=j*J-Y*H,re=X*H-j*E;let q=0,G=0;if(Y<=0&&J<=0)q=0;else if(X>=0&&E<=X)q=1;else if(Q<=0&&Y>=0&&X<=0&&Y>X)q=Y/(Y-X);else if(H>=0&&j<=H)G=1;else if(ee<=0&&J>=0&&H<=0)G=J/(J-H);else if(re<=0&&E-X>=0&&j-H>=0)G=(E-X)/(E-X+(j-H)),q=1-G;else{const we=1/(re+ee+Q);q=ee*we,G=Q*we}const se=A+O*q+N*G,ne=R+U*q+W*G,ae=L+z*q+K*G,ge=(i-se)*(i-se)+(r-ne)*(r-ne)+(n-ae)*(n-ae);if(ge<=d&&(d=ge,p=C,m=q,_=G,f=se,x=ne,g=ae,e)){v=0;break}}continue}v+2>ce.length&&$s();let w=T*8,S=Math.max(h[w]-i,0,i-h[w+3]),P=Math.max(h[w+1]-r,0,r-h[w+4]),I=Math.max(h[w+2]-n,0,n-h[w+5]);const D=S*S+P*P+I*I;w+=8,S=Math.max(h[w]-i,0,i-h[w+3]),P=Math.max(h[w+1]-r,0,r-h[w+4]),I=Math.max(h[w+2]-n,0,n-h[w+5]);const k=S*S+P*P+I*I;D<=k?(k>d||(ce[v]=T+1,pe[v++]=k),D>d||(ce[v]=T,pe[v++]=D)):(D>d||(ce[v]=T,pe[v++]=D),k>d||(ce[v]=T+1,pe[v++]=k))}return p<0?-1:(qs=p,Ce[0]=m,Ce[1]=_,Ce[2]=f,Ce[3]=x,Ce[4]=g,d)}traverse(s,t){if(this._tris.length===0)return!1;const e=Gs++;let i=It[e]??(It[e]=new Int32Array(64));const r=Qt[e]??(Qt[e]=new be),n=this._tris,o=this._bounds,a=this._links;try{let c=0;for(i[c++]=0;c>0;){const h=i[--c]*8;if(r.min.set(o[h],o[h+1],o[h+2]),r.max.set(o[h+3],o[h+4],o[h+5]),!s(r))continue;const u=a[h+6],d=a[h+7];if(d>0){for(let p=u;p<u+d;p++)if(t(n[p])===!0)return!0;continue}if(c+2>i.length){const p=new Int32Array(i.length*2);p.set(i),i=It[e]=p}i[c++]=u+1,i[c++]=u}return!1}finally{Gs--}}_split(s,t,e,i,r){const n=this._tris,o=new Uint8Array(n.length);let a=new Uint32Array(96),c=0;for(a[c++]=this._allocate(),a[c++]=0,a[c++]=n.length;c>0;){const h=a[--c],u=a[--c],d=a[--c],p=h-u;if(p<=Ns){this._links[d*8+6]=u,this._links[d*8+7]=p;continue}let m=-1;if(p>xn){let f=1/0,x=1/0,g=1/0,v=-1/0,b=-1/0,T=-1/0;for(let D=u;D<h;D++){const k=n[D]*3;f=Math.min(f,t[k]),x=Math.min(x,t[k+1]),g=Math.min(g,t[k+2]),v=Math.max(v,t[k]),b=Math.max(b,t[k+1]),T=Math.max(T,t[k+2])}const y=v-f,w=b-x,S=T-g,P=y>=w&&y>=S?0:w>=S?1:2,I=P===0?y:P===1?w:S;if(I>0&&I<1/0){const D=P===0?f:P===1?x:g,k=this._bin(s,t,o,u,h,P,D,I);let C=u,M=0;for(let F=u;F<h;F++){const B=n[F];o[B]<k?(e[C]=e[F],n[C++]=B):(i[M]=e[F],r[M++]=B)}e.set(i.subarray(0,M),C),n.set(r.subarray(0,M),C),m=C}}if(m<0){const f=e[u],x=e[h-1];if(f===x)m=u+h>>>1;else{const g=1<<31-Math.clz32(f^x);let v=u,b=h-1;for(;v<b;){const T=v+b>>>1;e[T]&g?b=T:v=T+1}m=v}}const _=this._allocate();if(this._allocate(),this._links[d*8+6]=_,this._links[d*8+7]=0,c+6>a.length){const f=new Uint32Array(a.length*2);f.set(a),a=f}a[c++]=_,a[c++]=u,a[c++]=m,a[c++]=_+1,a[c++]=m,a[c++]=h}}_bin(s,t,e,i,r,n,o,a){const c=this._tris,h=Ot*(1-1e-6)/a;Jt.fill(0);for(let T=0;T<Ot;T++)$.fill(1/0,T*6,T*6+3),$.fill(-1/0,T*6+3,T*6+6);for(let T=i;T<r;T++){const y=c[T],w=Math.min(15,Math.max(0,(t[y*3+n]-o)*h|0));e[y]=w,Jt[w]++;const S=y*6,P=w*6;$[P]=Math.min($[P],s[S]),$[P+1]=Math.min($[P+1],s[S+1]),$[P+2]=Math.min($[P+2],s[S+2]),$[P+3]=Math.max($[P+3],s[S+3]),$[P+4]=Math.max($[P+4],s[S+4]),$[P+5]=Math.max($[P+5],s[S+5])}let u=1/0,d=1/0,p=1/0,m=-1/0,_=-1/0,f=-1/0;for(let T=0;T<15;T++){const y=T*6;u=Math.min(u,$[y]),d=Math.min(d,$[y+1]),p=Math.min(p,$[y+2]),m=Math.max(m,$[y+3]),_=Math.max(_,$[y+4]),f=Math.max(f,$[y+5]),Hs[T]=u===1/0?0:(m-u)*(_-d)+(_-d)*(f-p)+(f-p)*(m-u)}const x=r-i;let g=1,v=1/0,b=0;u=d=p=1/0,m=_=f=-1/0;for(let T=15;T>0;T--){const y=T*6;if(b+=Jt[T],u=Math.min(u,$[y]),d=Math.min(d,$[y+1]),p=Math.min(p,$[y+2]),m=Math.max(m,$[y+3]),_=Math.max(_,$[y+4]),f=Math.max(f,$[y+5]),b===0||b===x)continue;const w=(m-u)*(_-d)+(_-d)*(f-p)+(f-p)*(m-u),S=Hs[T-1]*(x-b)+w*b;S<v&&(v=S,g=T)}return g}_fitBounds(s){if(this._tris.length===0)return;const t=this._positions,e=this._indices,i=this._tris,r=this._bounds,n=this._links;for(let o=this._nodeCount-1;o>=0;o--){let a=1/0,c=1/0,h=1/0,u=-1/0,d=-1/0,p=-1/0;const m=n[o*8+6],_=n[o*8+7];if(s&&_>0)for(let x=m;x<m+_;x++){const g=i[x]*6;a=Math.min(a,s[g]),c=Math.min(c,s[g+1]),h=Math.min(h,s[g+2]),u=Math.max(u,s[g+3]),d=Math.max(d,s[g+4]),p=Math.max(p,s[g+5])}else if(_>0)for(let x=m;x<m+_;x++){const g=i[x]*3,v=(e?e[g]:g)*3,b=(e?e[g+1]:g+1)*3,T=(e?e[g+2]:g+2)*3;a=Math.min(a,t[v],t[b],t[T]),c=Math.min(c,t[v+1],t[b+1],t[T+1]),h=Math.min(h,t[v+2],t[b+2],t[T+2]),u=Math.max(u,t[v],t[b],t[T]),d=Math.max(d,t[v+1],t[b+1],t[T+1]),p=Math.max(p,t[v+2],t[b+2],t[T+2])}else{const x=m*8,g=x+8;a=Math.min(r[x],r[g]),c=Math.min(r[x+1],r[g+1]),h=Math.min(r[x+2],r[g+2]),u=Math.max(r[x+3],r[g+3]),d=Math.max(r[x+4],r[g+4]),p=Math.max(r[x+5],r[g+5])}const f=o*8;r[f]=a,r[f+1]=c,r[f+2]=h,r[f+3]=u,r[f+4]=d,r[f+5]=p}}_allocate(){if((this._nodeCount+1)*8>this._bounds.length){const s=new Float32Array(this._bounds.length*2);s.set(this._bounds),this._bounds=s,this._links=new Uint32Array(s.buffer)}return this._nodeCount++}};const yn=Object.freeze([]);var ye,Fe=(ye=class extends ki{constructor(e){var _;e={...ye.defaultOptions,...e};const{positions:i,uvs:r,uvs1:n,normals:o,tangents:a,joints:c,weights:h,colors:u,colors1:d}=e,p=e.shrinkBuffersToFit;let m={};if(e.attributes)m=e.attributes;else if(e.interleave)m=Fr(e,p);else{const f=(x,g,v,b,T)=>{const y=Er(x,g,v,b,T);if(!y)return;const w=new vs({data:y.data,label:`attribute-mesh-${g.toLowerCase().substring(1)}`,shrinkToFit:p,usage:Rt.VERTEX|Rt.COPY_DST});m[g]={buffer:w,format:y.format,stride:y.size*y.data.BYTES_PER_ELEMENT,offset:0}};f(i,"aPosition",3),f(r,"aUV",2),f(n,"aUV1",2),f(o,"aNormal",3,"norm",e.quantizeNormals??!0),f(a,"aTangent",4,"norm",e.quantizeTangents??!0),f(c,"aJoints",4,"int"),f(h,"aWeights",4,"norm"),f(u,"aColor",4,"norm"),f(d,"aColor1",4,"norm")}super({attributes:m,indexBuffer:e.indices instanceof vs?e.indices:Ar(e.indices,m,p),indexCount:e.indexCount,topology:e.topology});l(this,"bounds3D");l(this,"boundsSphere");l(this,"_geometryAtlasAllocation",null);l(this,"_atlasVacated",!1);l(this,"users",new Set);l(this,"_meshUsers",new Br("_geometryMeshIndex"));l(this,"_geometryDataIndex",-1);l(this,"_captureTick",-1);l(this,"_geometryDataStore",null);l(this,"dynamic");l(this,"extraBits");l(this,"morphTargetCount",0);l(this,"_morphDeltaBase",-1);l(this,"_morphDeltaFloats",0);l(this,"_morphStore",null);l(this,"hasMorphNormals");l(this,"_morphBoundsExpansion",0);l(this,"_morphTargets",null);l(this,"_attributeKey",null);l(this,"_bvh",null);l(this,"_bvhStale",!1);l(this,"_destroyed",!1);if(this._morphTargets=e.morphTargets??null,this.morphTargetCount=((_=e.morphTargets)==null?void 0:_.length)??0,this.hasMorphNormals=this.morphTargetCount>0&&e.morphTargets.every(f=>!!f.normals),this.extraBits=e.extraBits??yn,this.dynamic=e.dynamic??!1,this.dynamic&&this.indexBuffer&&(this.indexBuffer.on("update",this.onBufferUpdate,this),this.indexBuffer.on("change",this.onBufferUpdate,this)),e.bounds3D)this.bounds3D=e.bounds3D;else if(i){const{data:f,format:x}=Rr(i);if(x&&!x.startsWith("float32"))throw new Error(`[Geometry3D] ${x} positions need bounds3D: only float positions are scanned for it.`);this.bounds3D=Vr(f)}else this.bounds3D=new be;this.boundsSphere=new Be().setFromBox(this.bounds3D)}static get EMPTY(){return ye._empty??(ye._empty=(()=>{const e=new ye({attributes:{}});return e.destroy=kr,e})())}get vertexCount(){return Mr(this.attributes)}get attributeKey(){if(this._attributeKey)return this._attributeKey;const e=this.attributes,i=Object.keys(e).sort();let r="";for(let n=0;n<i.length;n++){const o=i[n],a=e[o];a.instance||(r+=`${o}:${a.format}|`)}return this._attributeKey=r,r}get bvh(){var i,r;const e=this._bvh;return!e||e._positions!==((i=this.attributes.aPosition)==null?void 0:i.buffer.data)||e._indices!==(((r=this.indexBuffer)==null?void 0:r.data)??null)?this.buildBvh():(this._bvhStale&&(this._bvhStale=!1,e.update()),e)}buildBvh(){var i;const e=(i=this.attributes.aPosition)==null?void 0:i.buffer.data;return this._bvhStale=!1,this._bvh=this.topology==="triangle-list"&&e instanceof Float32Array?new vn(e,this.indexBuffer?this.indices:null):null,this._bvh}onBufferUpdate(e){var r;const i=this._bvh;i&&e&&(e===((r=this.attributes.aPosition)==null?void 0:r.buffer)||e===this.indexBuffer)&&(e.data===i._positions||e.data===i._indices?this._bvhStale=!0:this._bvh=null),super.onBufferUpdate()}destroy(e){var i,r,n;this._destroyed||((i=this._geometryAtlasAllocation)==null||i.atlas.remove(this),(r=this._geometryDataStore)==null||r.remove(this),this._geometryDataStore=null,(n=this._morphStore)==null||n.freeDeltas(this),super.unload(),this._bvh=null,this._meshUsers.clear(),this.users.clear(),this._destroyed=!0,super.destroy(e))}unload(){if(this._destroyed)return;const e=this._geometryAtlasAllocation;e==null||e.atlas.remove(this);const i=this.buffers;for(let n=0;n<i.length;n++)i[n].unload();if(super.unload(),this._bvhStale=!0,e===null&&!this.dynamic)return;const r=this._meshUsers.items;for(let n=0;n<r.length;n++)r[n]._markBatchDirty();for(const n of this.users)n.onGeometryChanged(this)}get positions(){return this.attributes.aPosition.buffer.data}set positions(e){this.attributes.aPosition.buffer.data=e}get uvs(){var e;return(e=this.attributes.aUV)==null?void 0:e.buffer.data}set uvs(e){this.attributes.aUV&&(this.attributes.aUV.buffer.data=e)}get normals(){var e;return(e=this.attributes.aNormal)==null?void 0:e.buffer.data}set normals(e){this.attributes.aNormal&&(this.attributes.aNormal.buffer.data=e)}get tangents(){var e;return(e=this.attributes.aTangent)==null?void 0:e.buffer.data}set tangents(e){this.attributes.aTangent&&(this.attributes.aTangent.buffer.data=e)}get indices(){return this.indexBuffer.data}set indices(e){var i;this.indexBuffer.data=e,((i=this._bvh)==null?void 0:i._indices)===e?this._bvhStale=!0:this._bvh=null}},l(ye,"defaultOptions",{topology:"triangle-list",shrinkBuffersToFit:!1,interleave:!1,quantizeNormals:!0,quantizeTangents:!0}),l(ye,"_empty",null),ye);function Ws(s){return s.geometry instanceof Fe}function Ui(s,t){return t===null?null:typeof t=="string"?t==="box"?Ws(s)?s.geometry.bounds3D:Lr(s,new be,!1):t==="geometry"?Ws(s)?s.geometry:(fe("hitVolume: 'geometry' requires a Mesh3D — plain Container3D has no geometry; ignoring hitVolume"),null):(fe(`hitVolume: unsupported string '${String(t)}'. Expected 'box' or 'geometry'; ignoring hitVolume`),null):t instanceof be?t:t instanceof Be?t.radius<0?(fe("hitVolume: Sphere has a negative radius (empty) — ignoring hitVolume. Did you omit the radius argument?"),null):t:t instanceof Fe||typeof t.raycast=="function"&&typeof t.boundingRadiusSq=="number"?t:(fe("hitVolume: expected Box, Sphere, Geometry3D, an IHitVolume3D, string shorthand, or null; ignoring hitVolume"),null)}var js=class{constructor(s){l(this,"weights");l(this,"_weightIndex",0);l(this,"_slot",-1);l(this,"_slotSize",0);l(this,"_store",null);this.weights=s}};const ts=new Be;var Ke,Nt=(Ke=class extends de{constructor(e={}){const{geometry:i=Fe.EMPTY,material:r=Vt.EMPTY,skeleton:n,castShadow:o,receiveShadow:a,billboardMode:c,renderOrder:h,weights:u,layers:d,hitVolume:p,width:m,height:_,depth:f,parent:x,...g}={...Ke.defaultOptions,...De(e)};super({label:"Mesh3D",renderPipeId:"mesh",...g});l(this,"_geometry");l(this,"_material");l(this,"_placeholderMask",0);l(this,"_billboardMode");l(this,"_worldBoundsSphere",null);l(this,"_worldBoundsCacheId",-1);l(this,"skeleton");l(this,"receiveShadow");l(this,"renderOrder",0);l(this,"layers",1);l(this,"_morph");l(this,"_enabledPassBits",0);l(this,"_disabledPassBits",0);l(this,"_passCache",Object.create(null));l(this,"_storeIndex",-1);l(this,"_lastBonePitIndex",-1);l(this,"_sortKey",0);l(this,"_batchDirty",!0);l(this,"_geometryMeshIndex",-1);l(this,"_materialMeshIndex",-1);l(this,"_lastRenderPass",0);l(this,"_lastDescriptorDirtyId",-1);l(this,"_lastWorldVisible",1);l(this,"_skinnedMeshIndex",-1);l(this,"_morphedMeshIndex",-1);l(this,"_allMeshIndex",-1);l(this,"_sceneBatch",null);l(this,"_updateQueue",null);l(this,"didRenderableUpdate",!1);l(this,"_storeDirty",!1);this._geometry=i,this._material=r,this._updatePlaceholderMask(),this.skeleton=n,o&&(this._enabledPassBits=te.SHADOW),this.receiveShadow=a,this._billboardMode=c,h!==void 0&&(this.renderOrder=h),d!==void 0&&(this.layers=d),i.morphTargetCount>0&&(this._morph=new js(u??new Float32Array(i.morphTargetCount))),p!==void 0&&(this.hitVolume=p),m!==void 0&&(this.width=m),_!==void 0&&(this.height=_),f!==void 0&&(this.depth=f),x==null||x.addChild(this)}get weights(){var e;return(e=this._morph)==null?void 0:e.weights}set weights(e){this._morph&&e&&(this._morph.weights=e)}get geometry(){return this._geometry}set geometry(e){var i;this._geometry!==e&&(this._geometryMeshIndex!==-1&&(this._geometry._meshUsers.remove(this),e._meshUsers.add(this)),this._geometry=e,this._markBatchDirty(),this._markStoreDirty(),this._worldBoundsCacheId=-1,this._updatePlaceholderMask(),e.morphTargetCount!==(((i=this._morph)==null?void 0:i.weights.length)??0)&&this._replaceMorph(),typeof this._hitVolumeInput=="string"&&(this._hitVolumeResolved=Ui(this,this._hitVolumeInput)))}_replaceMorph(){var o;const e=this._morph;(o=e==null?void 0:e._store)==null||o.freeSlot(e);const i=this._geometry.morphTargetCount,r=i>0?new js(new Float32Array(i)):void 0;if(this._morph=r,!this._sceneBatch)return;const n=this._view3d._meshPipe.morphedMeshes;e&&!r?n.remove(this):!e&&r&&n.add(this)}_getDefaultHitVolume(){return this._geometry.bounds3D}get material(){return this._material}set material(e){this._material!==e&&(this._materialMeshIndex!==-1&&(this._material._meshUsers.remove(this),e._meshUsers.add(this)),this._material=e,this._markBatchDirty(),this._storeIndex<0&&this._markStoreDirty(),this._lastDescriptorDirtyId=-1,this._updatePlaceholderMask())}_updatePlaceholderMask(){this._placeholderMask=this._geometry===Fe.EMPTY||this._material===Vt.EMPTY?0:-1}_queueMeshUpdate(){const e=this._updateQueue;this.didRenderableUpdate||!e||(this.didRenderableUpdate=!0,e.list[e.index++]=this)}_markBatchDirty(){this._batchDirty=!0,this._queueMeshUpdate()}_markStoreDirty(){this._storeDirty=!0,this._queueMeshUpdate()}get castShadow(){return(this._enabledPassBits&te.SHADOW)!==0}set castShadow(e){e?this._enablePassBit(te.SHADOW):this._disablePassBit(te.SHADOW)}enablePass(e){this._enablePassBit(Rs.getOrAllocate(e))}disablePass(e){const i=Rs.get(e);i!==void 0&&this._disablePassBit(i)}_enablePassBit(e){this._enabledPassBits&e||(this._enabledPassBits|=e,this._disabledPassBits&=~e,this._markBatchDirty())}_disablePassBit(e){this._disabledPassBits&e||(this._enabledPassBits&=~e,this._disabledPassBits|=e,this._queueMeshUpdate())}get billboardMode(){return this._billboardMode}set billboardMode(e){this._billboardMode!==e&&(this._billboardMode=e,this._markBatchDirty())}get renderPassMask(){const e=this._material._passBit,i=(this._enabledPassBits|e)&~this._disabledPassBits&this._placeholderMask;return e&(te.TRANSPARENT|te.TRANSMISSION)?i&-2:i}get boundingSphere(){const e=this._worldBoundsSphere||(this._worldBoundsSphere=new Be);if(this._worldBoundsCacheId!==this._worldTransformId){this._worldBoundsCacheId=this._worldTransformId;const i=this._geometry;i.dynamic?e.makeEmpty():this._morph&&i._morphBoundsExpansion>0?(ts.copyFrom(i.boundsSphere),ts.radius+=i._morphBoundsExpansion,ts.applyMatrix4(this.worldTransform,e)):i.boundsSphere.applyMatrix4(this.worldTransform,e)}return e}invalidate(){for(const e in this._passCache)this._passCache[e].markStale();this._markBatchDirty()}unload(){this.destroyed||(super.unload(),this._geometry.unload(),this._markBatchDirty(),this._markStoreDirty())}_storeWorldTransform(){const e=this._sceneBatch;if(!e)return;const i=this._storeIndex;if(i<0){this._markStoreDirty();return}const r=e.storeBuffer,n=this.worldTransform;if(r.writeWorldTransform(i,n.elements64),r.writesSpheres){const o=this._geometry;r.writeBoundingSphere(i,n.elements,0,o,this._morph?o._morphBoundsExpansion:0)}}_storeWorldVisible(){const e=this._sceneBatch;!e||this._worldVisible===this._lastWorldVisible||(this._lastWorldVisible=this._worldVisible,this._storeIndex<0?this._markStoreDirty():e.storeBuffer.writeVisibility(this._storeIndex,this._worldVisible),e._visibilityDirtyId++)}destroy(e){this.destroyed||(super.destroy(e),this._passCache=Object.create(null),this._storeIndex=-1,this._allMeshIndex=-1,this._geometry._meshUsers.remove(this),this._material._meshUsers.remove(this),this._skinnedMeshIndex=-1,this._morphedMeshIndex=-1,Et(e,"geometry")&&this._destroyGeometry(),Et(e,"material")&&this._material.destroy(e),this._geometry=null,this._material=null)}_destroyGeometry(){this._geometry.destroy(!0)}},l(Ke,"defaultOptions",{castShadow:!0,receiveShadow:!0,billboardMode:"none"}),Ke),Me,bn=(Me=class{constructor(t,e){l(this,"animation");l(this,"player");l(this,"time",0);l(this,"animationSpeed",1);l(this,"loop",!0);l(this,"weight",1);l(this,"onComplete",null);l(this,"onLoop",null);l(this,"_playing",!1);l(this,"_completed",!1);l(this,"_looped",!1);l(this,"_trackIndices");l(this,"_accumulators",[]);this.player=t,this.animation=e,this._trackIndices=new Int32Array(e.tracks.length);for(let i=0;i<e.tracks.length;i++)e.tracks[i].valueSize>Me._scratchBuffer.length&&(Me._scratchBuffer=new Float32Array(e.tracks[i].valueSize))}get playing(){return this._playing}play(){return this._playing||this.player.destroyed?this:(this._playing=!0,this.player._activate(this),this)}stop(){return this._playing?(this._playing=!1,this.player._deactivate(),this):this}gotoAndPlay(t){return this.time=t,this.play()}gotoAndStop(t){return this.player.destroyed?this:(this.stop(),this.time=t,this._applyPose(),this)}_update(t){if(!this._playing)return;const e=this.animation.duration;let i=this.time+t*this.animationSpeed;(i>=e||i<0)&&(this.loop?e>0?(i%=e,i<0&&(i+=e),this._looped=!0):i=0:(i=i<0?0:e,this._completed=!0,this.stop())),this.time=i;const r=this.weight;if(r===0)return;const n=Me._scratchBuffer,o=this.animation.tracks,a=this._accumulators,c=this._trackIndices;if(a.length!==0)for(let h=0;h<o.length;h++){const u=o[h],d=a[h];if(!d)continue;const p=c[h];if(!d.dirty)c[h]=u.evaluate(this.time,p,d.values),d.weight=r,d.dirty=!0;else{c[h]=u.evaluate(this.time,p,n);const m=d.weight+r;m>0&&u.blendInto(d.values,n,r/m),d.weight=m}}}_emitCallbacks(){var t,e;this._looped&&(this._looped=!1,(t=this.onLoop)==null||t.call(this)),this._completed&&(this._completed=!1,(e=this.onComplete)==null||e.call(this))}_applyPose(){this.player._bind(this);const t=this.animation.tracks,e=this._accumulators,i=this._trackIndices;for(let r=0;r<t.length;r++){const n=e[r];i[r]=t[r].evaluate(this.time,i[r],n.values),n.binding.apply(n.values)}}},l(Me,"_scratchBuffer",new Float32Array(4)),Me),He=class{},wn=class extends He{constructor(t){super();l(this,"_target");this._target=t}apply(t){const e=this._target,i=t.length;for(let r=0;r<i;r++)e[r]=t[r]}},Tn=class extends He{constructor(t,e){super();l(this,"_target");l(this,"_key");this._target=t,this._key=e}apply(t){this._target[this._key]=t[0]}},Cn=class extends He{constructor(t){super();l(this,"_target");this._target=t}apply(t){const e=t[0],i=t[1],r=t[2],n=t[3],o=e*e+i*i+r*r+n*n;if(o===0){this._target.set(0,0,0,1);return}const a=1/Math.sqrt(o);this._target.set(e*a,i*a,r*a,n*a)}},Pn=class extends He{constructor(t,e){super();l(this,"_skel");l(this,"_offset3");this._skel=t,this._offset3=e}apply(t){const e=this._offset3,i=this._skel.localPosition;i[e]=t[0],i[e+1]=t[1],i[e+2]=t[2],this._skel.dirty=!0}},Sn=class extends He{constructor(t,e){super();l(this,"_skel");l(this,"_offset4");this._skel=t,this._offset4=e}apply(t){const e=this._offset4,i=this._skel.localRotation,r=t[0],n=t[1],o=t[2],a=t[3],c=r*r+n*n+o*o+a*a,h=c>0?1/Math.sqrt(c):0;i[e]=r*h,i[e+1]=n*h,i[e+2]=o*h,i[e+3]=h===0?1:a*h,this._skel.dirty=!0}},Dn=class extends He{constructor(t,e){super();l(this,"_skel");l(this,"_offset3");this._skel=t,this._offset3=e}apply(t){const e=this._offset3,i=this._skel.localScale;i[e]=t[0],i[e+1]=t[1],i[e+2]=t[2],this._skel.dirty=!0}},In=class extends He{constructor(t){super();l(this,"_target");this._target=t}apply(t){this._target.set(t[0],t[1],t[2])}},Ks=class extends He{apply(){}};function kn(s){if(s.skeleton&&s.boneIndex!==void 0&&s.boneIndex!==-1){const r=s.boneIndex;switch(s.channel){case"position":return new Pn(s.skeleton,r*3);case"quaternion":return new Sn(s.skeleton,r*4);case"scale":return new Dn(s.skeleton,r*3)}}const t=s.target;if(!t)return new Ks;const e=s.channel,i=t[e];return i instanceof Z||i instanceof Or?new In(i):i instanceof Tt||i instanceof Nr?new Cn(i):typeof i=="number"?new Tn(t,e):Mn(i)?new wn(i):new Ks}function Mn(s){return Array.isArray(s)||s instanceof Float32Array||s instanceof Float64Array}var Bn=class{constructor(s,t){l(this,"binding");l(this,"values");l(this,"weight",0);l(this,"dirty",!1);this.binding=s,this.values=new Float32Array(t)}},Ye,Fn=(Ye=class{constructor(t){l(this,"target");l(this,"_states",[]);l(this,"_stateCache",new Map);l(this,"_animations",new Map);l(this,"_animationLabels",null);l(this,"_autoUpdate");l(this,"_isConnectedToTicker",!1);l(this,"_updating",!1);l(this,"_destroyed",!1);l(this,"_accumulators",{});l(this,"_accumulatorList",[]);l(this,"_nodeMap");l(this,"_onTick",t=>{this.update(t)});const{target:e,animations:i,nodeMap:r,autoUpdate:n,autoPlay:o}={...Ye.defaultOptions,...De(t)};this.target=e,this._nodeMap=r,this._autoUpdate=n,i&&this.addAnimations(i);const a=o===!0?this.animationLabels[0]:o;typeof a=="string"&&this.play(a)}get animationLabels(){return this._animationLabels??(this._animationLabels=Array.from(this._animations.keys()))}addAnimations(t){Array.isArray(t)?t.forEach(e=>this._animations.set(e.label,e)):Object.entries(t).forEach(([e,i])=>this._animations.set(e,i)),this._animationLabels=null}getAnimation(t){return this._animations.get(t)}play(t){return this.getState(t).play()}stop(){const t=this._states,e=this._updating;this._updating=!0;for(let i=0;i<t.length;i++)t[i].stop();this._updating=e,e||this._removeStopped()}get playing(){const t=this._states;for(let e=0;e<t.length;e++)if(t[e].playing)return!0;return!1}getState(t){if(typeof t=="string"){const i=this._animations.get(t);if(!i)throw new Error(`[AnimationPlayer] Animation "${t}" is not registered.`);t=i}let e=this._stateCache.get(t);return e||(e=new bn(this,t),this._stateCache.set(t,e)),e}get autoUpdate(){return this._autoUpdate}set autoUpdate(t){t!==this._autoUpdate&&(this._autoUpdate=t,this._autoUpdate?this.playing&&this._connectTicker():this._disconnectTicker())}_activate(t){this._destroyed||(this._states.indexOf(t)===-1&&this._states.push(t),this._bind(t),this._autoUpdate&&this._connectTicker())}_bind(t){if(t._accumulators.length>0)return;const e=t.animation.tracks;for(let i=0;i<e.length;i++)t._accumulators[i]=this._getAccumulator(e[i])}_deactivate(){this._updating||this._removeStopped()}update(t){const e=t?t.deltaMS/1e3:.016666666666666666,i=this._states,r=i.length;this._updating=!0;for(let a=0;a<r;a++)i[a]._update(e);const n=this._accumulatorList,o=n.length;for(let a=0;a<o;a++){const c=n[a];c.dirty&&(c.binding.apply(c.values),c.dirty=!1,c.weight=0)}for(let a=0;a<r;a++)if(i[a]._emitCallbacks(),this._destroyed)return;this._updating=!1,this._removeStopped()}get destroyed(){return this._destroyed}destroy(){this._destroyed||(this._destroyed=!0,this._updating=!1,this._disconnectTicker(),this.stop(),this._stateCache.forEach(t=>{t.onComplete=null,t.onLoop=null}),this._states.length=0,this._stateCache.clear(),this._animations.clear(),this._animationLabels=null,this._accumulators={},this._accumulatorList.length=0)}_removeStopped(){const t=this._states;let e=0;for(let i=0;i<t.length;i++)t[i].playing&&(t[e++]=t[i]);t.length=e,e===0&&this._disconnectTicker()}_connectTicker(){this._isConnectedToTicker||(Vs.shared.add(this._onTick,void 0,zr.HIGH),this._isConnectedToTicker=!0)}_disconnectTicker(){this._isConnectedToTicker&&(Vs.shared.remove(this._onTick),this._isConnectedToTicker=!1)}_getAccumulator(t){const e=t.label;if(this._accumulators[e])return this._accumulators[e];const i=e.split("."),r=i.pop(),n=i.join(".");let o,a,c=-1;if(this._nodeMap){const d=parseInt(n,10);if(!isNaN(d)){const p=this._nodeMap[d];p&&(p instanceof de?o=p:(a=p.skeleton,c=p.boneIndex))}}if(!o&&!a){const d=Hi(this.target,n);o=d==null?void 0:d.node,a=d==null?void 0:d.skeleton,c=(d==null?void 0:d.boneIndex)??-1}const h=kn({target:o,channel:r,skeleton:a,boneIndex:c}),u=new Bn(h,t.valueSize);return this._accumulators[e]=u,this._accumulatorList.push(u),u}},l(Ye,"defaultOptions",{autoUpdate:!0,autoPlay:!1}),Ye);function Hi(s,t){if(s.label===t)return{node:s};if(s instanceof Nt&&s.skeleton)try{return{skeleton:s.skeleton,boneIndex:s.skeleton.indexOf(t)}}catch{}for(const e of s.children){const i=Hi(e,t);if(i)return i}}function An(s,t,e){let i=0,r=e;for(;r-i>1;){const n=i+r>>1;s[n]<=t?i=n:r=n}return i}var Fs=class{constructor(s){l(this,"label");l(this,"times");l(this,"values");l(this,"interpolation");l(this,"valueSize",0);this.label=s.label,this.times=s.times instanceof Float32Array?s.times:new Float32Array(s.times),this.values=s.values instanceof Float32Array?s.values:new Float32Array(s.values),this.interpolation=s.interpolation||"LINEAR",this.valueSize=s.valueSize??1}blendInto(s,t,e){const i=this.valueSize;for(let r=0;r<i;r++)s[r]+=(t[r]-s[r])*e}evaluate(s,t,e){const i=this.times,r=this.values,n=i.length,o=this.valueSize;if(s<=i[0]){if(this.interpolation==="CUBICSPLINE"){const d=o;for(let p=0;p<o;p++)e[p]=r[d+p]}else for(let d=0;d<o;d++)e[d]=r[d];return 0}if(s>=i[n-1]){if(this.interpolation==="CUBICSPLINE"){const d=(n-1)*3*o+o;for(let p=0;p<o;p++)e[p]=r[d+p]}else{const d=(n-1)*o;for(let p=0;p<o;p++)e[p]=r[d+p]}return n-2}for(i[t]>s&&(t=An(i,s,t));t<n-1&&i[t+1]<=s;)t++;const a=t+1;if(this.interpolation==="STEP"){const d=t*o;for(let p=0;p<o;p++)e[p]=r[d+p];return t}const c=i[t],h=i[a]-c,u=(s-c)/h;return this.interpolate(t,a,u,h,e),t}interpolate(s,t,e,i,r){const n=this.values,o=this.valueSize;if(this.interpolation==="CUBICSPLINE"){const a=o*3,c=s*a,h=t*a,u=e*e,d=u*e,p=3*u-2*d,m=d-u,_=1-p,f=m-u+e;for(let x=0;x<o;x++){const g=n[c+o+x],v=n[c+o*2+x]*i,b=n[h+x]*i,T=n[h+o+x];r[x]=_*g+f*v+p*T+m*b}}else{const a=s*o,c=t*o;for(let h=0;h<o;h++){const u=n[a+h],d=n[c+h];r[h]=u+(d-u)*e}}}},Rn=class extends Fs{constructor(s){super({...s,valueSize:4})}blendInto(s,t,e){const i=s[0],r=s[1],n=s[2],o=s[3];let a=t[0],c=t[1],h=t[2],u=t[3];i*a+r*c+n*h+o*u<0&&(a=-a,c=-c,h=-h,u=-u),s[0]=i+(a-i)*e,s[1]=r+(c-r)*e,s[2]=n+(h-n)*e,s[3]=o+(u-o)*e}interpolate(s,t,e,i,r){if(this.interpolation==="CUBICSPLINE"){super.interpolate(s,t,e,i,r);const n=r[0],o=r[1],a=r[2],c=r[3],h=1/Math.sqrt(n*n+o*o+a*a+c*c);r[0]*=h,r[1]*=h,r[2]*=h,r[3]*=h}else Tt.slerpFlat(r,0,this.values,s*4,this.values,t*4,e)}},Cs=class extends Fs{constructor(s){super({...s,valueSize:3})}blendInto(s,t,e){s[0]+=(t[0]-s[0])*e,s[1]+=(t[1]-s[1])*e,s[2]+=(t[2]-s[2])*e}interpolate(s,t,e,i,r){if(this.interpolation==="CUBICSPLINE"){super.interpolate(s,t,e,i,r);return}const n=this.values,o=s*3,a=t*3,c=n[o],h=n[o+1],u=n[o+2];r[0]=c+(n[a]-c)*e,r[1]=h+(n[a+1]-h)*e,r[2]=u+(n[a+2]-u)*e}};const Ys=["right","left","top","bottom","front","back"],Vn={extension:{type:ct.LoadParser,name:"loadCubemap"},name:"loadCubemap",id:"cubemap",test(s){return Ht(s,".cubemap")},async load(s,t,e){const i=await(await vt.get().fetch(s)).json(),r=s.substring(0,s.lastIndexOf("/")+1),n=await Promise.all(Ys.map(async c=>{const h=r+i[c];return[c,await e.load({src:h,parser:"texture"})]})),o=Object.fromEntries(n),a=Mi.basename(s,".cubemap");return yt.from({faces:o,label:a})},async unload(s,t,e){const i=s.source.faces,r=Ys.map(n=>i[n]._sourceOrigin);s.destroy(!0),await e.unload(r)}},qi={POSITION:"positions",NORMAL:"normals",TEXCOORD_0:"uvs",TEXCOORD_1:"uvs1",JOINTS_0:"joints",WEIGHTS_0:"weights",TANGENT:"tangents",COLOR_0:"colors",COLOR_1:"colors1"};function Gi(s,t){if(t!==3)return s;const e=s.constructor,i=s.length/3,r=new e(i*4),n=s instanceof Float32Array?1:s instanceof Uint8Array?255:65535;for(let o=0;o<i;o++){const a=o*3,c=o*4;r[c]=s[a],r[c+1]=s[a+1],r[c+2]=s[a+2],r[c+3]=n}return r}const Xs={jsUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_wasm_wrapper.js",wasmUrl:"https://www.gstatic.com/draco/versioned/decoders/1.5.7/draco_decoder.wasm"},En="(function(){let e,t;async function n(e,t){let n=new URL(e,self.location.origin).href,r=new URL(t,self.location.origin).href;importScripts(n);let i=await fetch(r).then(e=>{if(!e.ok)throw Error(`Failed to fetch Draco WASM: ${e.status} ${e.statusText}`);return e.arrayBuffer()});return await self.DracoDecoderModule({wasmBinary:i})}let r={5120:{ctor:Int8Array,bytes:1,dtKey:`DT_INT8`},5121:{ctor:Uint8Array,bytes:1,dtKey:`DT_UINT8`},5122:{ctor:Int16Array,bytes:2,dtKey:`DT_INT16`},5123:{ctor:Uint16Array,bytes:2,dtKey:`DT_UINT16`},5125:{ctor:Uint32Array,bytes:4,dtKey:`DT_UINT32`},5126:{ctor:Float32Array,bytes:4,dtKey:`DT_FLOAT32`}};async function i(n,i){if(!e)throw Error(`Draco decoder not initialized`);let a=await e;t||=new a.Decoder;let o=t,s=new a.DecoderBuffer,c=new a.Mesh,l=0;try{s.Init(new Int8Array(n),n.byteLength);let e=o.DecodeBufferToMesh(s,c);if(!e.ok())throw Error(`Draco decode failed: ${e.error_msg()}`);let t=c.num_faces()*3,u=c.num_points(),d=u<=65535,f=d?2:4;l=a._malloc(t*f),d?o.GetTrianglesUInt16Array(c,t*2,l):o.GetTrianglesUInt32Array(c,t*4,l);let p=new(d?Uint16Array:Uint32Array)(a.HEAPU8.buffer,l,t).slice();a._free(l),l=0;let m={},h=[p.buffer],g=Object.keys(i);for(let e=0;e<g.length;e++){let t=g[e],{dracoId:n,componentType:s}=i[t],d=r[s];if(!d)throw Error(`Unsupported Draco componentType: ${s}`);let f=o.GetAttributeByUniqueId(c,n);if(!f)throw Error(`Draco attribute not found for uniqueId ${n}`);let p=u*f.num_components(),_=p*d.bytes;l=a._malloc(_),o.GetAttributeDataArrayForAllPoints(c,f,a[d.dtKey],_,l);let v=new d.ctor(a.HEAPU8.buffer,l,p).slice();a._free(l),l=0,m[t]=v,h.push(v.buffer)}return{indices:p,attributes:m,transferables:h}}finally{l&&a._free(l),a.destroy(c),a.destroy(s)}}self.onmessage=async function(t){let r=t.data;if(r.type===`init`)e=n(r.jsUrl,r.wasmUrl);else if(r.type===`decode`)try{let{indices:e,attributes:t,transferables:n}=await i(r.bufferViewBytes,r.attributeIds);self.postMessage({id:r.id,success:!0,indices:e,attributes:t},n)}catch(e){let t=e instanceof Error?e.message:String(e);self.postMessage({id:r.id,success:!1,error:t})}}})();";let Ln;function On(){return Ln??(Ln=URL.createObjectURL(new Blob([En],{type:"text/javascript;charset=utf-8"})))}let Te,Nn=0;const it={},Le={};function Zs(s){for(const t in Le)Le[t](new Error(`Draco worker: ${s}`)),delete it[t],delete Le[t];Te==null||Te.terminate(),Te=void 0}function zn(){return Te||(Te=new Worker(On()),Te.onmessage=s=>{var o,a;const{id:t,success:e,indices:i,attributes:r,error:n}=s.data;e&&i&&r?(o=it[t])==null||o.call(it,{indices:i,attributes:r}):(a=Le[t])==null||a.call(Le,new Error(n??"Draco decode failed")),delete it[t],delete Le[t]},Te.onerror=s=>Zs(s.message||"uncaught error"),Te.onmessageerror=()=>Zs("message deserialization failed"),Te.postMessage({type:"init",jsUrl:Xs.jsUrl,wasmUrl:Xs.wasmUrl})),Te}function Un(s,t){const e=zn(),i=Nn++;return new Promise((r,n)=>{it[i]=r,Le[i]=n,e.postMessage({type:"decode",id:i,bufferViewBytes:s,attributeIds:t},[s])})}async function Hn(s,t,e,i){const r=s.bufferViews[i.bufferView],n=t[r.buffer],o=r.byteOffset??0,a=n.slice(o,o+r.byteLength),c={},h=Object.keys(i.attributes);for(let p=0;p<h.length;p++){const m=h[p],_=e.attributes[m];if(_===void 0)continue;const f=s.accessors[_];c[m]={dracoId:i.attributes[m],componentType:f.componentType}}const u=await Un(a,c),d={indices:u.indices};for(let p=0;p<h.length;p++){const m=h[p];if(!u.attributes[m])continue;const _=qi[m];if(_){const f=u.attributes[m];d[_]=_==="colors"||_==="colors1"?Gi(f,s.accessors[e.attributes[m]].type==="VEC3"?3:4):f}else Se(`pixijs-3d-custom-attribute-${m}`,`[@pixi/3d] custom attribute ${m} skipped`)}return d}let ss;function qn(){return ss||(ss=(async()=>{const{MeshoptDecoder:s}=await ys(async()=>{const{MeshoptDecoder:e}=await import("./meshopt_decoder-Dz7S8YZg.js");return{MeshoptDecoder:e}},[],import.meta.url);await s.ready;const t=Math.max(1,Math.min((navigator.hardwareConcurrency??4)-1,4));return s.useWorkers(t),s})()),ss}async function Gn(s,t){const e=s.bufferViews;if(!e)return;const i=await qn();await Promise.all(e.map(async r=>{var u,d,p,m;const n=((u=r.extensions)==null?void 0:u.EXT_meshopt_compression)??((d=r.extensions)==null?void 0:d.KHR_meshopt_compression);if(!n)return;const o=t[n.buffer],a=new Uint8Array(o,n.byteOffset??0,n.byteLength),c=await i.decodeGltfBufferAsync(n.count,n.byteStride,a,n.mode,n.filter??"NONE"),h=t.length;t.push(c.buffer),r.buffer=h,r.byteOffset=0,r.byteLength=n.count*n.byteStride,(p=r.extensions)==null||delete p.EXT_meshopt_compression,(m=r.extensions)==null||delete m.KHR_meshopt_compression}))}async function $i(s,t){var n,o;if(!((n=s.extensionsUsed)!=null&&n.includes("EXT_meshopt_compression")||(o=s.extensionsUsed)!=null&&o.includes("KHR_meshopt_compression")))return;await Gn(s,t);const e=s.bufferViews;if(!e){t.length=0;return}const i=new Map,r=[];for(let a=0;a<e.length;a++){const c=e[a].buffer;i.has(c)||(i.set(c,r.length),r.push(t[c]))}for(let a=0;a<e.length;a++)e[a].buffer=i.get(e[a].buffer);t.length=0;for(let a=0;a<r.length;a++)t.push(r[a])}var Wi=class{constructor(s){l(this,"textures",[]);l(this,"materials",[]);l(this,"geometries",[]);l(this,"texture",{});l(this,"material",{});l(this,"geometry",{});l(this,"animations",{});l(this,"scene",{});l(this,"destroyed",!1);l(this,"_descriptor");l(this,"_imageUrls",[]);this._descriptor=s,s.scenes&&s.scenes.forEach(t=>{t.name&&(this.scene[t.name]=t)})}destroy(){if(!this.destroyed){this.destroyed=!0;for(const s of this.geometries)if(s)for(const t of s)t.destroy(!0);for(const s of this.materials)s==null||s.destroy();for(const s of this.textures)s&&!s.destroyed&&!Ur.has(s)&&s.destroy(!0);this.geometries=null,this.materials=null,this.textures=null,this._imageUrls=null,this.geometry=null,this.material=null,this.texture=null,this.animations=null,this.scene=null}}};const ji=5120,Ki=5121,Yi=5122,Xi=5123,Zi=5126,$n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},Wn={[Zi]:{raw:"float32",normalized:"float32"},[ji]:{raw:"sint8",normalized:"snorm8"},[Ki]:{raw:"uint8",normalized:"unorm8"},[Yi]:{raw:"sint16",normalized:"snorm16"},[Xi]:{raw:"uint16",normalized:"unorm16"}},Ji={[ji]:1/127,[Ki]:1/255,[Yi]:1/32767,[Xi]:1/65535};function jn(s){const t=$n[s.type];if(!t||t===1)throw new Error(`[accessorToVertexFormat] Unsupported accessor type: ${s.type}`);const e=Wn[s.componentType];if(!e)throw new Error(`[accessorToVertexFormat] Unsupported componentType: ${s.componentType}`);const i=s.componentType===Zi,r=t===3?i?"x3":"x4":`x${t}`;return`${s.normalized?e.normalized:e.raw}${r}`}const Ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Kn={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},Qi={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16};function ht(s,t,e,i=!1){const r=s.accessors[e];if(r.sparse)return Yn(s,t,e);const n=s.bufferViews[r.bufferView],o=t[n.buffer],a=r.componentType,c=Ps[a],h=Qi[r.type],u=(n.byteOffset??0)+(r.byteOffset??0),d=Kn[a],p=h*d,m=n.byteStride??p,_=r.count;if(m===p){const T=new c(o,u,_*h);return i?T.slice():T}const f=new c(o),x=u/d,g=m/d,v=new c(_*h);let b=0;for(let T=0;T<_;T++){const y=x+T*g;for(let w=0;w<h;w++)v[b++]=f[y+w]}return v}function Yn(s,t,e){const i=s.accessors[e],r=i.sparse,n=i.componentType,o=Ps[n],a=Qi[i.type],c=i.count*a,h=new o(c);if(i.bufferView!==void 0){const _=s.bufferViews[i.bufferView],f=(_.byteOffset??0)+(i.byteOffset??0);h.set(new o(t[_.buffer],f,c))}const u=s.bufferViews[r.indices.bufferView],d=new Ps[r.indices.componentType](t[u.buffer],(u.byteOffset??0)+(r.indices.byteOffset??0),r.count),p=s.bufferViews[r.values.bufferView],m=new o(t[p.buffer],(p.byteOffset??0)+(r.values.byteOffset??0),r.count*a);if(a===3)for(let _=0;_<r.count;_++){const f=d[_]*3,x=_*3;h[f]=m[x],h[f+1]=m[x+1],h[f+2]=m[x+2]}else for(let _=0;_<r.count;_++){const f=d[_]*a,x=_*a;for(let g=0;g<a;g++)h[f+g]=m[x+g]}return h}function Ss(s,t,e){const i=ht(s,t,e);if(i instanceof Float32Array)return i;const r=s.accessors[e],n=i,o=new Float32Array(n.length);if(r.normalized===!0){const a=Ji[r.componentType]??1;if(r.componentType===5120||r.componentType===5122)for(let c=0;c<n.length;c++){const h=n[c]*a;o[c]=h<-1?-1:h}else for(let c=0;c<n.length;c++)o[c]=n[c]*a}else o.set(n);return o}const Xn={translation:Cs,rotation:Rn,scale:Cs},Zn={translation:"position",rotation:"quaternion",scale:"scale",weights:"weights"};function Jn(s,t,e){s.animations&&s.animations.forEach((i,r)=>{const n=[];i.channels.forEach(a=>{const c=i.samplers[a.sampler],h=Qn(a.target,c,s,t);h&&n.push(h)});const o=i.name||`anim_${r}`;e.animations[o]=new _n({label:o,tracks:n})})}function Qn(s,t,e,i){const r=Ss(e,i,t.input),n=Ss(e,i,t.output),o=`${s.node.toString()}.${Zn[s.path]??s.path}`,a=t.interpolation??"LINEAR";if(s.path==="weights"){const c=r.length>0?n.length/r.length:1,h=a==="CUBICSPLINE"?c/3:c;return new Fs({label:o,times:r,values:n,interpolation:a,valueSize:h})}return new(Xn[s.path]??Cs)({label:o,times:r,values:n,interpolation:a})}function eo(s,t){if(!s.cameras){t.cameras=[];return}t.cameras=s.cameras.map(e=>{if(e.type==="perspective"){const r=e.perspective;return{fov:r.yfov*Bi,near:r.znear,far:r.zfar,mode:0}}const i=e.orthographic;return{orthographicSize:i.xmag,near:i.znear,far:i.zfar,mode:1}})}const ot={name:"uvTransform",bindings:{material:{uvOffset:"vec2<f32>",uvTransformRow0:"vec4<f32>"}},gpu:{vertex:{end:`
  let m = material.uvTransformRow0;
  uv = vec2<f32>(m.x * uv.x + m.y * uv.y,
                 m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}},gl:{vertex:{end:`
  vec4 m = material.uvTransformRow0;
  uv = vec2(m.x * uv.x + m.y * uv.y,
            m.z * uv.x + m.w * uv.y) + material.uvOffset;
`}}},ze={name:"baseColorTexture",textures:["baseColor"],requires:[ot],gpu:{fragment:{material:"let baseTex = sampleBaseColor(baseColorUV);"}},gl:{fragment:{material:"vec4 baseTex = sampleBaseColor(baseColorUV);"}}},Ue={name:"baseAlpha",bindings:{material:{baseColor:"vec4<f32>"}},requires:[ze],gpu:{fragment:{material:"alpha *= material.baseColor.a * baseTex.a;"}},gl:{fragment:{material:"alpha *= material.baseColor.a * baseTex.a;"}}},Ds={name:"alphaMask",level:"cutout",requires:[Ue],bindings:{material:{alphaCutoff:"f32"}},gpu:{fragment:{material:`
  if (alpha < material.alphaCutoff) {
    discard;
  }
  alpha = 1.0;
`}},gl:{fragment:{material:`
  if (alpha < material.alphaCutoff) discard;
  alpha = 1.0;
`}}},Js={name:"flatMaterial",requires:[ze,Ue],bindings:{material:{baseColor:"vec4<f32>",displayBaseColor:"vec4<f32>",alphaCutoff:"f32"}},gpu:{fragment:{material:`
  var baseColor = inputTint(material.baseColor, material.displayBaseColor);

  baseColor *= vec4<f32>(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
`}},gl:{fragment:{material:`
  vec4 baseColor = inputTint(material.baseColor, material.displayBaseColor);

  baseColor *= vec4(decodeColor(baseTex.rgb / max(baseTex.a, 0.001)), baseTex.a);

  albedo *= baseColor.rgb;
`}}};var to=class extends Vt{constructor(t={}){super(t);l(this,"colorSpace","display");l(this,"lit",!1);this._descriptor=new Fi({});const e=[ot,ze,Ue,Js,...this.extraBits];this._deriveLayoutFromBits(e,{baseColor:t.baseColorTexture,...t.textures})}getPrimaryDescriptor(t){if(!this._variantDirty)return this._descriptor;const e=[ot,ze,Ue,Js];for(let i=0;i<this.extraBits.length;i++)e.push(this.extraBits[i]);return this._alphaMode==="mask"&&e.push(Ds),this._descriptor.update({bitsGpu:e,bitsGl:e}),this._variantDirty=!1,this._descriptor}};const so={name:"emissive",textures:["emissive"],bindings:{material:{emissive:"vec3<f32>",emissiveStrength:"f32"}},gpu:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  let emissiveTex = sampleEmissive(emissiveUV).rgb;
  emissive *= pow(emissiveTex, vec3<f32>(2.2));
`}},gl:{fragment:{material:`
  emissive = material.emissive * material.emissiveStrength;
  vec3 emissiveTex = sampleEmissive(emissiveUV).rgb;
  emissive *= pow(emissiveTex, vec3(2.2));
`}}};function qe(s){const t=Object.entries(s),e=t.filter(([,r])=>r.kind==="colour");class i{constructor(n){l(this,"_material");l(this,"_bindings",t);l(this,"_data");l(this,"_colours",Object.create(null));l(this,"_tints",Object.create(null));this._material=n,this._data=n.data;for(const[o,a]of e){const c=this._data[a.field].subarray(0,3);this._colours[o]=c,this._tints[o]=lt.shared.setValue([nt(c[0]),nt(c[1]),nt(c[2])]).toNumber()}}}for(const[r,n]of t){let o;switch(n.kind){case"lane":{const{field:a,lane:c}=n;o={get(){return this._data[a][c]},set(h){const u=this._data[a];u[c]!==Math.fround(h)&&(u[c]=h,this._material.update())}};break}case"scalar":{const{field:a}=n;o={get(){return this._data[a]},set(c){this._data[a]=c}};break}case"colour":o={get(){return this._tints[r]},set(a){const c=lt.shared.setValue(a);this._tints[r]=c.toNumber(),qt(this._colours[r],0,c),this._material.update()}};break;case"texture":{const{slot:a}=n;o={get(){return this._material.textures[a]}},n.readonly||(o.set=function(c){this._material.textures[a]=c});break}}o.enumerable=!0,o.configurable=!1,Object.defineProperty(i.prototype,r,o)}return i}function Re(s){const{_material:t,_bindings:e}=s,i={};for(const[r,n]of e)i[r]=n.kind==="texture"?t._textureInput(n.slot):s[r];return i}const io=qe({color:{kind:"colour",field:"emissive"},strength:{kind:"scalar",field:"emissiveStrength"},texture:{kind:"texture",slot:"emissive"}}),Qs="normalize(select(-input.vNormal, input.vNormal, input.frontFacing))",ei="normalize(gl_FrontFacing ? vNormal : -vNormal)";function er(s){const t=s?`
  let ccTangentNormal = sampleClearcoatNormal(clearcoatNormalUV).rgb * 2.0 - 1.0;
  let ccScaledNormal = vec3<f32>(
    ccTangentNormal.xy * material.clearcoatParams.z,
    ccTangentNormal.z,
  );
  let ccTBN = calculateTBN(${Qs}, input.vPosition, clearcoatNormalUV);
  let ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  let ccNormal = ${Qs};
`,e=s?`
  vec3 ccTangentNormal = sampleClearcoatNormal(clearcoatNormalUV).rgb * 2.0 - 1.0;
  vec3 ccScaledNormal = vec3(ccTangentNormal.xy * material.clearcoatParams.z, ccTangentNormal.z);
  mat3 ccTBN = calculateTBN(${ei}, vPosition, clearcoatNormalUV);
  vec3 ccNormal = normalize(ccTBN * ccScaledNormal);
`:`
  vec3 ccNormal = ${ei};
`;return{name:s?"clearcoat:normalMap":"clearcoat",requires:s?[bt,Hr]:[bt],textures:s?["clearcoat","clearcoatRoughness","clearcoatNormal"]:["clearcoat","clearcoatRoughness"],bindings:{material:{clearcoatParams:"vec4<f32>"}},gpu:{header:`const CLEARCOAT_F0: f32 = 0.04;
`,fragment:{lobePreLighting:`
  let ccFactor = material.clearcoatParams.x * sampleClearcoat(clearcoatUV).r;
  let ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(clearcoatRoughnessUV).g;
  let ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  let ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${t}
  let ccA = ccRoughness * ccRoughness;
  let ccA2 = ccA * ccA;
  let ccA2InvPi = ccA2 * INV_PI;
  let ccOneMinusA = 1.0 - ccA;
  let ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  let ccVisV = ccNDotV * ccOneMinusA + ccA;

  var clearcoatLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let ccHalfVector = normalize(viewDir + lightDir);
      let ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        let ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        let ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        let ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        let ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        let ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        let ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        let ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  let ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  let ccR = reflect(-viewDir, ccNormal);
  let ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  let ccBrdf = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(ccNDotV, ccRoughnessIBL), 0.0).rg;
  let clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  let ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  let ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}},gl:{fragment:{header:`
#define CLEARCOAT_F0 0.04
`,lobePreLighting:`
  float ccFactor = material.clearcoatParams.x * sampleClearcoat(clearcoatUV).r;
  float ccRoughnessRaw = material.clearcoatParams.y * sampleClearcoatRoughness(clearcoatRoughnessUV).g;
  float ccRoughnessIBL = clamp(ccRoughnessRaw, 0.0, 1.0);
  float ccRoughness = min(max(ccRoughnessIBL, 0.04) + geometricRoughness, 1.0);
${e}
  float ccA = ccRoughness * ccRoughness;
  float ccA2 = ccA * ccA;
  float ccA2InvPi = ccA2 * INV_PI;
  float ccOneMinusA = 1.0 - ccA;
  float ccNDotV = max(dot(ccNormal, viewDir), 0.0);
  float ccVisV = ccNDotV * ccOneMinusA + ccA;

  vec3 clearcoatLight = vec3(0.0);
`,lobePerLight:`
    {
      vec3 ccHalfVector = normalize(viewDir + lightDir);
      float ccNDotL = max(dot(ccNormal, lightDir), 0.0);
      if (ccNDotL > 0.0) {
        float ccNDotH = max(dot(ccNormal, ccHalfVector), 0.0);
        float ccDDenom = (ccNDotH * ccNDotH * (ccA2 - 1.0) + 1.0);
        float ccD = ccA2InvPi / (ccDDenom * ccDDenom);
        float ccVis = 0.5 / (ccNDotL * ccVisV + ccNDotV * (ccNDotL * ccOneMinusA + ccA));
        float ccHDotV = max(dot(ccHalfVector, viewDir), 0.0);
        float ccFc5 = exp2((-5.55473 * ccHDotV - 6.98316) * ccHDotV);
        float ccF = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFc5;
        clearcoatLight += ccD * ccF * ccVis * light.color * attenuation * ccNDotL * shadow;
      }
    }
`,lobePostLighting:`
  float ccFcv5 = exp2((-5.55473 * ccNDotV - 6.98316) * ccNDotV);

  vec3 ccR = reflect(-viewDir, ccNormal);
  vec3 ccPrefiltered = sampleEnvironment(ccR, ccRoughnessIBL);
  vec2 ccBrdf = texture(uBrdfLutTexture, vec2(ccNDotV, ccRoughnessIBL)).rg;
  vec3 clearcoatIBL = ccPrefiltered * (CLEARCOAT_F0 * ccBrdf.x + ccBrdf.y);

  float ccFv = CLEARCOAT_F0 + (1.0 - CLEARCOAT_F0) * ccFcv5;
  float ccAttenuation = 1.0 - ccFactor * ccFv;
  finalColor = finalColor * ccAttenuation + (clearcoatLight + clearcoatIBL) * ccFactor;
`}}}}const ro=er(!1),no=er(!0),ti={name:"ibl",bindings:{global:{uBrdfLutTexture:"texture_2d<f32>"}},gpu:{fragment:{lighting:`
  {
    let NdotV_ibl = max(dot(normal, viewDir), 0.0);
    let R_ibl = reflect(-viewDir, specularNormal);

    let radiance = sampleEnvironment(R_ibl, roughness);
    let irradiance = sampleEnvironment(normal, 1.0);

    let f_ab = textureSampleLevel(uBrdfLutTexture, uBrdfLutSampler, vec2<f32>(NdotV_ibl, roughness), 0.0).rg;

    let Fr = max(vec3<f32>(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    let k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    let FssEss = k_S * f_ab.x + f90 * f_ab.y;

    let Ems = 1.0 - (f_ab.x + f_ab.y);
    let F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    let Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    let FmsEms = Fms * Ems;

    let k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}},gl:{fragment:{lighting:`
  {
    float NdotV_ibl = max(dot(normal, viewDir), 0.0);
    vec3 R_ibl = reflect(-viewDir, specularNormal);

    vec3 radiance = sampleEnvironment(R_ibl, roughness);
    vec3 irradiance = sampleEnvironment(normal, 1.0);

    vec2 f_ab = texture(uBrdfLutTexture, vec2(NdotV_ibl, roughness)).rg;

    vec3 Fr = max(vec3(f90 - f90 * roughness), fresnelF0) - fresnelF0;
    vec3 k_S = fresnelF0 + Fr * exp2((-5.55473 * NdotV_ibl - 6.98316) * NdotV_ibl);
    vec3 FssEss = k_S * f_ab.x + f90 * f_ab.y;

    float Ems = 1.0 - (f_ab.x + f_ab.y);
    vec3 F_avg = fresnelF0 + (f90 - fresnelF0) / 21.0;
    vec3 Fms = FssEss * F_avg / (1.0 - F_avg * Ems + 1e-5);
    vec3 FmsEms = Fms * Ems;

    vec3 k_D = albedo * (1.0 - FssEss - FmsEms) * (1.0 - metallic);

    ambient += FssEss * radiance + (FmsEms + k_D) * irradiance;
  }
`}}},oo={name:"iridescence",requires:[bt],textures:["iridescence"],bindings:{material:{transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",iridescenceThickness:"f32",iridescenceThicknessMinimum:"f32"}},gpu:{header:`
const XYZ_TO_REC709 = mat3x3<f32>(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252,
);

fn evalSensitivity(OPD: f32, shift: vec3<f32>) -> vec3<f32> {
  let phase = 2.0 * PI * OPD * 1e-9;
  let val = vec3<f32>(5.4856e-13, 4.4201e-13, 5.2481e-13);
  let pos = vec3<f32>(1.6810e+06, 1.7953e+06, 2.2084e+06);
  let vr  = vec3<f32>(4.3278e+09, 9.3046e+09, 6.6121e+09);
  var xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  let srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

fn IorToFresnel0(transmittedIor: f32, incidentIor: f32) -> f32 {
  let r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

fn IorToFresnel0v(transmittedIor: vec3<f32>, incidentIor: f32) -> vec3<f32> {
  let r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

fn Fresnel0ToIorV(f0: vec3<f32>) -> vec3<f32> {
  let sqrtF0 = sqrt(clamp(f0, vec3(0.0), vec3(0.9999)));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

fn F_Schlick_scalar(f0: f32, f90: f32, VdotH: f32) -> f32 {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

fn F_Schlick_v(f0: vec3<f32>, f90: f32, VdotH: f32) -> vec3<f32> {
  let fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

fn evalIridescence(outsideIor: f32, iridescenceIor: f32, cosTheta: f32,
                    thinFilmThickness: f32, baseF0: vec3<f32>) -> vec3<f32> {
  let iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  let sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                     * (1.0 - cosTheta * cosTheta);
  let cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3<f32>(1.0); }
  let cosTheta2 = sqrt(cosTheta2Sq);

  let R12 = IorToFresnel0(iridIor, outsideIor);
  let R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  let T121 = 1.0 - R12s;
  var phi12: f32 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  let phi21 = PI - phi12;

  let baseIor = Fresnel0ToIorV(baseF0);
  let R23 = IorToFresnel0v(baseIor, iridIor);
  let R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  var phi23 = vec3<f32>(0.0);
  if (baseIor.x < iridIor) { phi23.x = PI; }
  if (baseIor.y < iridIor) { phi23.y = PI; }
  if (baseIor.z < iridIor) { phi23.z = PI; }

  let OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  let phi = vec3<f32>(phi21) + phi23;

  let R123 = clamp(R12s * R23s, vec3(1e-5), vec3(0.9999));
  let r123 = sqrt(R123);
  let Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  var I = vec3<f32>(R12s) + Rs;

  var Cm = Rs - vec3<f32>(T121);
  for (var m: i32 = 1; m <= 2; m = m + 1) {
    Cm *= r123;
    let mf = f32(m);
    let Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I = I + Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    let iridTex = sampleIridescence(iridescenceUV);
    let iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    let iridescenceIor = material.attenuationColorIrid.w;
    let iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g,
    );
    let iridNdotV = max(dot(normal, viewDir), 0.001);
    let iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}},gl:{header:`
const mat3 XYZ_TO_REC709 = mat3(
   3.2404542, -0.9692660,  0.0556434,
  -1.5371385,  1.8760108, -0.2040259,
  -0.4985314,  0.0415560,  1.0572252
);

vec3 evalSensitivity(float OPD, vec3 shift) {
  float phase = 2.0 * PI * OPD * 1e-9;
  vec3 val = vec3(5.4856e-13, 4.4201e-13, 5.2481e-13);
  vec3 pos = vec3(1.6810e+06, 1.7953e+06, 2.2084e+06);
  vec3 vr  = vec3(4.3278e+09, 9.3046e+09, 6.6121e+09);
  vec3 xyz = val * sqrt(2.0 * PI * vr) * cos(pos * phase + shift) * exp(-vr * phase * phase);
  xyz.x += 9.7470e-14 * sqrt(2.0 * PI * 4.5282e+09) * cos(2.2399e+06 * phase + shift.x) * exp(-4.5282e+09 * phase * phase);
  xyz /= 1.0685e-7;
  vec3 srgb = XYZ_TO_REC709 * xyz;
  return srgb;
}

float IorToFresnel0(float transmittedIor, float incidentIor) {
  float r = (transmittedIor - incidentIor) / (transmittedIor + incidentIor);
  return r * r;
}

vec3 IorToFresnel0v(vec3 transmittedIor, float incidentIor) {
  vec3 r = (transmittedIor - vec3(incidentIor)) / (transmittedIor + vec3(incidentIor));
  return r * r;
}

vec3 Fresnel0ToIorV(vec3 f0) {
  vec3 sqrtF0 = sqrt(clamp(f0, 0.0, 0.9999));
  return (vec3(1.0) + sqrtF0) / (vec3(1.0) - sqrtF0);
}

float F_Schlick_scalar(float f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (f90 - f0) * fc5;
}

vec3 F_Schlick_v(vec3 f0, float f90, float VdotH) {
  float fc5 = exp2((-5.55473 * VdotH - 6.98316) * VdotH);
  return f0 + (vec3(f90) - f0) * fc5;
}

vec3 evalIridescence(float outsideIor, float iridescenceIor, float cosTheta,
                      float thinFilmThickness, vec3 baseF0) {
  float iridIor = mix(outsideIor, iridescenceIor, smoothstep(0.0, 0.03, thinFilmThickness));

  float sinTheta2Sq = (outsideIor * outsideIor) / (iridIor * iridIor)
                       * (1.0 - cosTheta * cosTheta);
  float cosTheta2Sq = 1.0 - sinTheta2Sq;
  if (cosTheta2Sq < 0.0) { return vec3(1.0); }
  float cosTheta2 = sqrt(cosTheta2Sq);

  float R12 = IorToFresnel0(iridIor, outsideIor);
  float R12s = F_Schlick_scalar(R12, 1.0, cosTheta);
  float T121 = 1.0 - R12s;
  float phi12 = 0.0;
  if (iridIor < outsideIor) { phi12 = PI; }
  float phi21 = PI - phi12;

  vec3 baseIor = Fresnel0ToIorV(baseF0);
  vec3 R23 = IorToFresnel0v(baseIor, iridIor);
  vec3 R23s = F_Schlick_v(R23, 1.0, cosTheta2);
  vec3 phi23 = vec3(0.0);
  if (baseIor.x < iridIor) phi23.x = PI;
  if (baseIor.y < iridIor) phi23.y = PI;
  if (baseIor.z < iridIor) phi23.z = PI;

  float OPD = 2.0 * iridIor * thinFilmThickness * cosTheta2;
  vec3 phi = vec3(phi21) + phi23;

  vec3 R123 = clamp(R12s * R23s, 1e-5, 0.9999);
  vec3 r123 = sqrt(R123);
  vec3 Rs = (T121 * T121 * R23s) / (vec3(1.0) - R123);

  vec3 I = vec3(R12s) + Rs;

  vec3 Cm = Rs - vec3(T121);
  for (int m = 1; m <= 2; m++) {
    Cm *= r123;
    float mf = float(m);
    vec3 Sm = 2.0 * evalSensitivity(mf * OPD, mf * phi);
    I += Cm * Sm;
  }

  return max(I, vec3(0.0));
}
`,fragment:{material:`
  {
    vec4 iridTex = sampleIridescence(iridescenceUV);
    float iridescenceFactor = material.transmissionVolume.w * iridTex.r;
    float iridescenceIor = material.attenuationColorIrid.w;
    float iridThickness = mix(
      material.iridescenceThicknessMinimum,
      material.iridescenceThickness,
      iridTex.g
    );

    float iridNdotV = max(dot(normal, viewDir), 0.001);
    vec3 iridF = evalIridescence(1.0, iridescenceIor, iridNdotV, iridThickness, fresnelF0);
    fresnelF0 = mix(fresnelF0, iridF, iridescenceFactor);
  }
`}}},ao={name:"lightMap",textures:["lightMap"],bindings:{material:{lightMapIntensity:"f32"}},gpu:{fragment:{lobePreLighting:`
  let lightMapTex = sampleLightMap(lightMapUV);
  ambient += lightMapTex.rgb / max(lightMapTex.a, 0.001) * material.lightMapIntensity * albedoOverPI * (1.0 - metallic);
`}},gl:{fragment:{lobePreLighting:`
  vec4 lightMapTex = sampleLightMap(lightMapUV);
  ambient += lightMapTex.rgb / max(lightMapTex.a, 0.001) * material.lightMapIntensity * albedoOverPI * (1.0 - metallic);
`}}},kt=`8, ${9/2}`,co=`
#ifndef PIXIJS_3D_GET_LIGHT_DEFINED
#define PIXIJS_3D_GET_LIGHT_DEFINED
Light getLight(int index) {
  int offset = index * 4;
  vec4 d0 = uLightData[offset + 0];
  vec4 d1 = uLightData[offset + 1];
  vec4 d2 = uLightData[offset + 2];
  vec4 d3 = uLightData[offset + 3];

  Light l;
  l.position = d0.xyz;
  l.type = d0.w;
  l.color = d1.xyz;
  l.rangeSq = d1.w;
  l.direction = d2.xyz;
  l.coneCos = d2.w;
  l.innerConeCos = d3.x;
  l.shadowDataIndex = d3.y;
  l.radiusPow4 = d3.w;
  return l;
}
#endif
`;function lo(s){var i,r,n,o,a,c;const t=`
{
${((i=s.preLighting)==null?void 0:i.gpu)??""}
{{fragmentLobePreLighting}}

  let lightClip = camera.uViewProjectionMatrix * vec4<f32>(input.vPosition, 1.0);
  let lightTile = clamp(
    vec2<i32>(lightClip.xy / lightClip.w * vec2<f32>(${kt}) + vec2<f32>(${kt})),
    vec2<i32>(0),
    vec2<i32>(15, 8)
  );
  let lightTileIndex = lightTile.y * 16 + lightTile.x;
  let lightDepthIndex = i32(clamp(
    dot(camera.uLightDepthPlane, vec4<f32>(input.vPosition, 1.0)), 0.0, 31.0
  ));
  var lightMask = u32(camera.uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    u32(camera.uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (var n: i32 = 0; n < 32; n++) {
    if (lightMask == 0u) { break; }
    let i = i32(firstTrailingBit(lightMask));
    lightMask &= lightMask - 1u;

    let lightOffset = i * 4;
    let light0 = global.uLightData[lightOffset];
    let light1 = global.uLightData[lightOffset + 1];
    let light2 = global.uLightData[lightOffset + 2];
    let light3 = global.uLightData[lightOffset + 3];
    let light = Light(light0.xyz, light0.w, light1.xyz, light1.w, light2.xyz, light2.w, light3.x, light3.y, light3.z, light3.w);

    var lightDir: vec3<f32>;
    var attenuation: f32 = 1.0;

    if (light.kind == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      let toLight = light.position - input.vPosition;
      let distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) { continue; }

        let distRatio = distanceSq / light.rangeSq;
        let windowFalloff = saturate(1.0 - distRatio * distRatio);
        attenuation = windowFalloff * windowFalloff * inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inverseSqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inverseSqrt(distanceSq);

      if (light.kind == LIGHT_SPOT) {
        let spotCos = dot(-lightDir, light.direction);
        let spotAtten = saturate((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6));
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) { continue; }

    let nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) { continue; }

    let shadow = calculateShadow(light.shadowDataIndex, light.cascadeCount, input.vPosition, normal, nDotL);

${s.perLight.gpu??""}
{{fragmentLobePerLight}}
  }

${((r=s.postLighting)==null?void 0:r.gpu)??""}
{{fragmentLobePostLighting}}
}
`,e=`
{
${((n=s.preLighting)==null?void 0:n.gl)??""}
{{lobePreLighting}}

  vec4 lightClip = uViewProjectionMatrix * vec4(vPosition, 1.0);
  ivec2 lightTile = clamp(
    ivec2(lightClip.xy / lightClip.w * vec2(${kt}) + vec2(${kt})),
    ivec2(0),
    ivec2(15, 8)
  );
  int lightTileIndex = lightTile.y * 16 + lightTile.x;
  int lightDepthIndex = int(clamp(
    dot(uLightDepthPlane, vec4(vPosition, 1.0)), 0.0, 31.0
  ));
  uint lightMask = uint(uLightTiles[lightTileIndex >> 2][lightTileIndex & 3]) &
    uint(uLightDepthMasks[lightDepthIndex >> 2][lightDepthIndex & 3]);

  for (int n = 0; n < 32; n++) {
    if (lightMask == 0u) break;
    uint lowestBit = lightMask & (0u - lightMask);
    int i = int(floatBitsToUint(float(lowestBit)) >> 23u) - 127;
    lightMask &= lightMask - 1u;

    Light light = getLight(i);

    vec3 lightDir;
    float attenuation = 1.0;

    if (light.type == LIGHT_DIRECTIONAL) {
      lightDir = -light.direction;
    } else {
      vec3 toLight = light.position - vPosition;
      float distanceSq = dot(toLight, toLight);

      if (light.rangeSq > 0.0) {
        if (distanceSq >= light.rangeSq) continue;

        float distRatio = distanceSq / light.rangeSq;
        float windowFalloff = clamp(1.0 - distRatio * distRatio, 0.0, 1.0);
        attenuation = windowFalloff * windowFalloff * inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      } else {
        attenuation = inversesqrt(distanceSq * distanceSq + light.radiusPow4);
      }

      lightDir = toLight * inversesqrt(distanceSq);

      if (light.type == LIGHT_SPOT) {
        float spotCos = dot(-lightDir, light.direction);
        float spotAtten = clamp((spotCos - light.coneCos) / max(light.innerConeCos - light.coneCos, 1e-6), 0.0, 1.0);
        attenuation *= spotAtten * spotAtten;
      }
    }

    if (attenuation <= 0.0) continue;

    float nDotL = max(dot(normal, lightDir), 0.0);
    if (nDotL <= 0.0) continue;

    float shadow = calculateShadow(light, vPosition, normal, nDotL);

${s.perLight.gl??""}
{{lobePerLight}}
  }

${((o=s.postLighting)==null?void 0:o.gl)??""}
{{lobePostLighting}}
}
`;return{name:s.name,requires:s.requires,structs:s.structs,bindings:s.bindings,textures:s.textures,gpu:{header:(a=s.header)==null?void 0:a.gpu,fragment:{lighting:t}},gl:{header:`${co}
${((c=s.header)==null?void 0:c.gl)??""}`,fragment:{lighting:e}}}}const si=lo({name:"pbrLighting",requires:[bt],preLighting:{gpu:`
  directLight = vec3<f32>(0.0);

  ambient += global.uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  let nDotV = max(dot(normal, viewDir), 0.0);
  let a = roughness * roughness;
  let a2 = a * a;
  let a2_inv_pi = a2 * INV_PI;
  let oneMinusA = 1.0 - a;
  let visV = nDotV * oneMinusA + a;
  let albedoOverPI = albedo * INV_PI;
`,gl:`
  directLight = vec3(0.0);

  ambient += uGlobalLightParams.xyz * albedo * (1.0 - metallic) * INV_PI;

  float nDotV = max(dot(normal, viewDir), 0.0);
  float a = roughness * roughness;
  float a2 = a * a;
  float a2_inv_pi = a2 * INV_PI;
  float oneMinusA = 1.0 - a;
  float visV = nDotV * oneMinusA + a;
  vec3 albedoOverPI = albedo * INV_PI;
`},perLight:{gpu:`
    let halfVector = normalize(viewDir + lightDir);
    let hDotV = max(dot(halfVector, viewDir), 0.0);

    let nDotH = max(dot(normal, halfVector), 0.0);
    let dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    let distribution = a2_inv_pi / (dDenom * dDenom);

    let vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    let fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    let fresnel = fresnelF0 + (vec3<f32>(f90) - fresnelF0) * fc5;

    let specular = distribution * fresnel * vis;
    let diffuseWeight = (vec3<f32>(1.0) - fresnel) * (1.0 - metallic);

    let radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`,gl:`
    vec3 halfVector = normalize(viewDir + lightDir);
    float hDotV = max(dot(halfVector, viewDir), 0.0);

    float nDotH = max(dot(normal, halfVector), 0.0);
    float dDenom = (nDotH * nDotH * (a2 - 1.0) + 1.0);
    float distribution = a2_inv_pi / (dDenom * dDenom);

    float vis = 0.5 / max(nDotL * visV + nDotV * (nDotL * oneMinusA + a), 1e-6);

    float fc5 = exp2((-5.55473 * hDotV - 6.98316) * hDotV);
    vec3 fresnel = fresnelF0 + (vec3(f90) - fresnelF0) * fc5;

    vec3 specular = distribution * fresnel * vis;
    vec3 diffuseWeight = (vec3(1.0) - fresnel) * (1.0 - metallic);

    vec3 radiance = light.color * attenuation;
    directLight += (diffuseWeight * albedoOverPI + specular) * radiance * nDotL * shadow;
`},postLighting:{gpu:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`,gl:`
  finalColor = (ambient * occlusion) + directLight + emissive;
`}}),is={name:"pbrMaterial",textures:["metallicRoughness","occlusion","normal"],requires:[ze,Ue],bindings:{material:{baseColor:"vec4<f32>",alphaCutoff:"f32",pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>",normalScale:"f32"}},gpu:{fragment:{material:`
  var viewDir: vec3<f32>;
  var metallic: f32 = 0.0;
  var roughness: f32 = 1.0;
  var fresnelF0: vec3<f32>;
  var f90: f32 = 1.0;
  var emissive: vec3<f32> = vec3<f32>(0.0);
  var occlusion: f32 = 1.0;
  var directLight: vec3<f32> = vec3<f32>(0.0);
  var ambient: vec3<f32> = vec3<f32>(0.0);

  var baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  let ior = material.pbrParams.w;
  let iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3<f32>(iorRatio * iorRatio);

  let baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseColor *= vec4<f32>(pow(baseTexLinear, vec3<f32>(2.2)), baseTex.a);

  let mrTex = sampleMetallicRoughness(metallicRoughnessUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(occlusionUV).r;

  let dNdx = abs(dpdx(normal));
  let dNdy = abs(dpdy(normal));
  let dN = max(dNdx, dNdy);
  let geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;

  viewDir = normalize(camera.uCameraPosition.xyz - input.vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  var specularNormal = normal;
`}},gl:{fragment:{material:`
  vec3 viewDir;
  float metallic = 0.0;
  float roughness = 1.0;
  vec3 fresnelF0;
  float f90 = 1.0;
  vec3 emissive = vec3(0.0);
  float occlusion = 1.0;
  vec3 directLight = vec3(0.0);
  vec3 ambient = vec3(0.0);

  vec4 baseColor = material.baseColor;
  metallic = material.pbrParams.x;
  roughness = material.pbrParams.y;
  occlusion = material.pbrParams.z;

  float ior = material.pbrParams.w;
  float iorRatio = (ior - 1.0) / (ior + 1.0);
  fresnelF0 = vec3(iorRatio * iorRatio);

  vec3 baseTexLinear = baseTex.rgb / max(baseTex.a, 0.001);
  baseColor *= vec4(pow(baseTexLinear, vec3(2.2)), baseTex.a);

  vec4 mrTex = sampleMetallicRoughness(metallicRoughnessUV);
  metallic *= mrTex.b;
  roughness *= mrTex.g;

  occlusion *= sampleOcclusion(occlusionUV).r;

  vec3 dNdx = abs(dFdx(normal));
  vec3 dNdy = abs(dFdy(normal));
  vec3 dN = max(dNdx, dNdy);
  float geometricRoughness = max(max(dN.x, dN.y), dN.z);
  roughness = clamp(max(roughness, 0.045) + geometricRoughness, 0.0, 1.0);

  albedo *= baseColor.rgb;

  viewDir = normalize(uCameraPosition.xyz - vPosition);
  fresnelF0 = mix(fresnelF0, albedo, metallic);

  vec3 specularNormal = normal;
`}}},ho={name:"sheen",requires:[bt],textures:["sheen"],bindings:{material:{sheenParams:"vec4<f32>"}},gpu:{header:`
fn charlieD(charlieScale: f32, invAlphaHalf: f32, NdotH: f32) -> f32 {
  let cos2h = NdotH * NdotH;
  let sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

fn ashikhminV(NdotL: f32, NdotV: f32) -> f32 {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

fn sheenE(NdotV: f32, sheenRoughness: f32) -> f32 {
  let r = sheenRoughness;
  let a = mix(21.5473, 25.3245, r);
  let b = mix(3.82987, 3.32435, r);
  let c = mix(0.19823, 0.16801, r);
  let d = mix(-1.97760, -1.27393, r);
  let e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,fragment:{lobePreLighting:`
  let sheenTex = sampleSheen(sheenUV);
  let sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  let sheenTexColor = pow(sheenTexStraight, vec3<f32>(2.2));
  let sheenColor = material.sheenParams.rgb * sheenTexColor;

  let sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  let sheenRoughness = max(sheenRoughnessIBL, 0.07);
  let sheenAlpha = sheenRoughness * sheenRoughness;
  let sheenInvAlpha = 1.0 / sheenAlpha;
  let sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  let sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  let sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  var sheenLight = vec3<f32>(0.0);
`,lobePerLight:`
    {
      let shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      let shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  let shR = reflect(-viewDir, normal);
  let shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  let shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  let sheenIBL = sheenColor * shPref * shE;
  let sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}},gl:{fragment:{header:`
float charlieD(float charlieScale, float invAlphaHalf, float NdotH) {
  float cos2h = NdotH * NdotH;
  float sin2h = max(1.0 - cos2h, 0.0078125);
  return charlieScale * pow(sin2h, invAlphaHalf);
}

float ashikhminV(float NdotL, float NdotV) {
  return 1.0 / (4.0 * (NdotL + NdotV - NdotL * NdotV) + 1e-5);
}

float sheenE(float NdotV, float sheenRoughness) {
  float r = sheenRoughness;
  float a = mix(21.5473, 25.3245, r);
  float b = mix(3.82987, 3.32435, r);
  float c = mix(0.19823, 0.16801, r);
  float d = mix(-1.97760, -1.27393, r);
  float e = mix(-4.32054, -4.85967, r);
  return a / (1.0 + b * pow(NdotV, c)) + d * NdotV + e;
}
`,lobePreLighting:`
  vec4 sheenTex = sampleSheen(sheenUV);
  vec3 sheenTexStraight = sheenTex.rgb / max(sheenTex.a, 0.001);
  vec3 sheenTexColor = pow(sheenTexStraight, vec3(2.2));
  vec3 sheenColor = material.sheenParams.rgb * sheenTexColor;

  float sheenRoughnessIBL = clamp(material.sheenParams.a * sheenTex.a, 0.0, 1.0);
  float sheenRoughness = max(sheenRoughnessIBL, 0.07);
  float sheenAlpha = sheenRoughness * sheenRoughness;
  float sheenInvAlpha = 1.0 / sheenAlpha;
  float sheenInvAlphaHalf = sheenInvAlpha * 0.5;
  float sheenCharlieScale = (2.0 + sheenInvAlpha) * INV_PI * 0.5;
  float sheenMax = max(sheenColor.r, max(sheenColor.g, sheenColor.b));

  vec3 sheenLight = vec3(0.0);
`,lobePerLight:`
    {
      float shD = charlieD(sheenCharlieScale, sheenInvAlphaHalf, nDotH);
      float shV = ashikhminV(nDotL, nDotV);
      sheenLight += sheenColor * shD * shV * nDotL * light.color * attenuation * shadow;
    }
`,lobePostLighting:`
  vec3 shR = reflect(-viewDir, normal);
  vec3 shPref = sampleEnvironment(shR, sheenRoughnessIBL);
  float shE = clamp(sheenE(nDotV, sheenRoughnessIBL), 0.0, 1.0);
  vec3 sheenIBL = sheenColor * shPref * shE;
  float sheenAlbedoScale = 1.0 - sheenMax * shE;
  finalColor = finalColor * sheenAlbedoScale + sheenLight + sheenIBL;
`}}},uo={name:"specular",textures:["specular"],bindings:{material:{specularParams:"vec4<f32>"}},gpu:{fragment:{material:`
  {
    let specTex = sampleSpecular(specularUV);
    let specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    let specTexColor = pow(specTexStraight, vec3<f32>(2.2));
    let specColor = material.specularParams.rgb * specTexColor;
    let specFactor = material.specularParams.w * specTex.a;

    let ior = material.pbrParams.w;
    let iorRatio = (ior - 1.0) / (ior + 1.0);
    let iorF0 = vec3<f32>(iorRatio * iorRatio);
    let dielectricF0 = min(iorF0 * specColor, vec3<f32>(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}},gl:{fragment:{material:`
  {
    vec4 specTex = sampleSpecular(specularUV);
    vec3 specTexStraight = specTex.rgb / max(specTex.a, 0.001);
    vec3 specTexColor = pow(specTexStraight, vec3(2.2));
    vec3 specColor = material.specularParams.rgb * specTexColor;
    float specFactor = material.specularParams.w * specTex.a;

    float ior = material.pbrParams.w;
    float iorRatio = (ior - 1.0) / (ior + 1.0);
    vec3 iorF0 = vec3(iorRatio * iorRatio);
    vec3 dielectricF0 = min(iorF0 * specColor, vec3(1.0)) * specFactor;

    fresnelF0 = mix(dielectricF0, albedo, metallic);
    f90 = mix(specFactor, 1.0, metallic);
  }
`}}},fo={name:"screenSpaceFuncs",gpu:{header:`
fn screenUVFromWorld(worldPos: vec3<f32>) -> vec2<f32> {
  let clip = camera.uViewProjectionMatrix * vec4<f32>(worldPos, 1.0);
  let ndc = clip.xy / clip.w;
  let uv = vec2<f32>(ndc.x * 0.5 + 0.5, 1.0 - (ndc.y * 0.5 + 0.5)) * camera.uViewportUVScale;
  return clamp(uv, vec2<f32>(0.0), camera.uViewportUVScale);
}

fn sampleScreenCopy(tex: texture_2d<f32>, samp: sampler, worldPos: vec3<f32>, lod: f32) -> vec4<f32> {
  let texDims = vec2<f32>(textureDimensions(tex));
  let inset = min(exp2(lod) * 0.5 / texDims, camera.uViewportUVScale * 0.5);
  let uv = clamp(screenUVFromWorld(worldPos), inset, camera.uViewportUVScale - inset);
  return textureSampleLevel(tex, samp, uv, lod);
}
`},gl:{header:`
vec2 screenUVFromWorld(vec3 worldPos) {
  vec4 clip = uViewProjectionMatrix * vec4(worldPos, 1.0);
  vec2 uv = (clip.xy / clip.w * 0.5 + 0.5) * uViewportUVScale;
  return clamp(uv, vec2(0.0), uViewportUVScale);
}

vec4 sampleScreenCopy(sampler2D tex, vec3 worldPos, float lod) {
  vec2 texDims = vec2(textureSize(tex, 0));
  vec2 inset = min(exp2(lod) * 0.5 / texDims, uViewportUVScale * 0.5);
  vec2 uv = clamp(screenUVFromWorld(worldPos), inset, uViewportUVScale - inset);
  return textureLod(tex, uv, lod);
}
`}},po={name:"transmission",requires:[fo],textures:["transmission","thickness"],interStage:{vModelScale:"vec3<f32>"},bindings:{material:{pbrParams:"vec4<f32>",transmissionVolume:"vec4<f32>",attenuationColorIrid:"vec4<f32>"}},gpu:{vertex:{end:`
  output.vModelScale = vec3<f32>(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    let transmissionFactor = material.transmissionVolume.x;
    let thicknessFactor = material.transmissionVolume.y;
    let ior = material.pbrParams.w;

    let txFactor = transmissionFactor * sampleTransmission(transmissionUV).r;
    let thickness = thicknessFactor * sampleThickness(thicknessUV).g;

    let colorTexDims = vec2<f32>(textureDimensions(uOpaqueColorTexture));

    let refractedDir = refract(-viewDir, normal, 1.0 / ior);
    let transmissionRay = normalize(refractedDir) * thickness * input.vModelScale;
    let exitPoint = input.vPosition + transmissionRay;

    let txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    let txLod = log2(colorTexDims.x) * txRoughness;

    var transmittedColor = sampleScreenCopy(uOpaqueColorTexture, uBrdfLutSampler, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    let attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      let attenuationColor = material.attenuationColorIrid.rgb;
      let attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    let txIorRatio = (ior - 1.0) / (ior + 1.0);
    let txF0 = txIorRatio * txIorRatio;
    let txNdotV = max(dot(normal, viewDir), 0.0);
    let txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    let txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    let effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}},gl:{vertex:{end:`
  vModelScale = vec3(
    length(modelMatrix[0].xyz),
    length(modelMatrix[1].xyz),
    length(modelMatrix[2].xyz)
  );
`},fragment:{material:`
  {
    float transmissionFactor = material.transmissionVolume.x;
    float thicknessFactor = material.transmissionVolume.y;
    float ior = material.pbrParams.w;

    float txFactor = transmissionFactor * sampleTransmission(transmissionUV).r;
    float thickness = thicknessFactor * sampleThickness(thicknessUV).g;

    vec2 colorTexDims = vec2(textureSize(uOpaqueColorTexture, 0));

    vec3 refractedDir = refract(-viewDir, normal, 1.0 / ior);
    vec3 transmissionRay = normalize(refractedDir) * thickness * vModelScale;
    vec3 exitPoint = vPosition + transmissionRay;

    float txRoughness = roughness * clamp(ior * 2.0 - 2.0, 0.0, 1.0);
    float txLod = log2(colorTexDims.x) * txRoughness;

    vec3 transmittedColor = sampleScreenCopy(uOpaqueColorTexture, exitPoint, txLod).rgb;

    transmittedColor = decodeToLinear(transmittedColor);

    float attenuationDistance = material.transmissionVolume.z;
    if (thickness > 0.0 && attenuationDistance < 1e9) {
      vec3 attenuationColor = material.attenuationColorIrid.rgb;
      vec3 attCoeff = -log(max(attenuationColor, vec3(1e-6))) / attenuationDistance;
      transmittedColor *= exp(-attCoeff * length(transmissionRay));
    }

    float txIorRatio = (ior - 1.0) / (ior + 1.0);
    float txF0 = txIorRatio * txIorRatio;
    float txNdotV = max(dot(normal, viewDir), 0.0);
    float txFc5 = exp2((-5.55473 * txNdotV - 6.98316) * txNdotV);
    float txF = f90 * (txF0 + (1.0 - txF0) * txFc5);
    float effectiveTx = txFactor * (1.0 - txF);

    emissive += transmittedColor * albedo * effectiveTx;
    albedo *= (1.0 - txFactor);
  }
`}}},mo=qe({factor:{kind:"lane",field:"specularParams",lane:3},color:{kind:"colour",field:"specularParams"},texture:{kind:"texture",slot:"specular"}}),go=qe({factor:{kind:"lane",field:"transmissionVolume",lane:3},ior:{kind:"lane",field:"attenuationColorIrid",lane:3},thicknessMinimum:{kind:"scalar",field:"iridescenceThicknessMinimum"},thicknessMaximum:{kind:"scalar",field:"iridescenceThickness"},texture:{kind:"texture",slot:"iridescence"}}),_o=qe({factor:{kind:"lane",field:"transmissionVolume",lane:0},thickness:{kind:"lane",field:"transmissionVolume",lane:1},attenuationDistance:{kind:"lane",field:"transmissionVolume",lane:2},attenuationColor:{kind:"colour",field:"attenuationColorIrid"},texture:{kind:"texture",slot:"transmission"},thicknessTexture:{kind:"texture",slot:"thickness"}}),xo=qe({factor:{kind:"lane",field:"clearcoatParams",lane:0},roughness:{kind:"lane",field:"clearcoatParams",lane:1},normalScale:{kind:"lane",field:"clearcoatParams",lane:2},texture:{kind:"texture",slot:"clearcoat"},roughnessTexture:{kind:"texture",slot:"clearcoatRoughness"},normalTexture:{kind:"texture",slot:"clearcoatNormal",readonly:!0}}),vo=qe({color:{kind:"colour",field:"sheenParams"},roughness:{kind:"lane",field:"sheenParams",lane:3},texture:{kind:"texture",slot:"sheen"}}),yo=qe({strength:{kind:"lane",field:"anisotropyParams",lane:0},rotation:{kind:"lane",field:"anisotropyParams",lane:1},texture:{kind:"texture",slot:"anisotropy",readonly:!0}}),bo=qe({intensity:{kind:"scalar",field:"lightMapIntensity"},texture:{kind:"texture",slot:"lightMap"}});var tr=class extends Vt{constructor(t={}){const{emissive:e,specular:i,iridescence:r,transmission:n,clearcoat:o,sheen:a,anisotropy:c,lightMap:h}=t;super({...t,alphaMode:t.alphaMode??"opaque",doubleSided:t.doubleSided??!1});l(this,"emissive");l(this,"specular");l(this,"iridescence");l(this,"transmission");l(this,"clearcoat");l(this,"sheen");l(this,"anisotropy");l(this,"lightMap");l(this,"_featureBits",[]);l(this,"_descriptorByEnvKey",Object.create(null));n&&(this._passBit=this._passBit&-55|te.TRANSMISSION);const u={baseColor:t.baseColorTexture,metallicRoughness:t.metallicRoughnessTexture,occlusion:t.occlusionTexture,normal:t.normalTexture??qr,...t.textures};e&&(u.emissive=e.texture,this._featureBits.push(so)),i&&(u.specular=i.colorTexture??i.texture,this._featureBits.push(uo)),r&&(u.iridescence=r.texture??r.thicknessTexture,this._featureBits.push(oo)),n&&(u.transmission=n.texture,u.thickness=n.thicknessTexture,this._featureBits.push(po)),o&&(u.clearcoat=o.texture,u.clearcoatRoughness=o.roughnessTexture,o.normalTexture?(u.clearcoatNormal=o.normalTexture,this._featureBits.push(no)):this._featureBits.push(ro)),a&&(u.sheen=a.texture??a.roughnessTexture,this._featureBits.push(ho)),c&&(c.texture?(u.anisotropy=c.texture,this._featureBits.push(Gr)):this._featureBits.push($r)),h&&(u.lightMap=h.texture,this._featureBits.push(ao)),this._deriveLayoutFromBits([ot,ze,Ue,is,...this._featureBits,...this.extraBits],u);const d=this.data;d.pbrParams[0]=t.metallic??0,d.pbrParams[1]=t.roughness??1,d.pbrParams[2]=t.occlusionStrength??1,d.pbrParams[3]=t.ior??1.5,d.normalScale=t.normalScale??1,d.transmissionVolume[2]=1e10;const p=d.attenuationColorIrid;if(qt(p,0,lt.shared.setValue(16777215)),p[3]=1.3,e){const m=this.emissive=new io(this);m.color=e.color??16777215,m.strength=e.strength??1}if(i){const m=this.specular=new mo(this);m.color=i.color??16777215,m.factor=i.factor??1}if(r){const m=this.iridescence=new go(this);m.factor=r.factor??1,m.ior=r.ior??1.3,m.thicknessMaximum=r.thicknessMaximum??400,m.thicknessMinimum=r.thicknessMinimum??0}if(n){const m=this.transmission=new _o(this);m.factor=n.factor??1,m.thickness=n.thickness??0,m.attenuationDistance=n.attenuationDistance??1e10,m.attenuationColor=n.attenuationColor??16777215}if(o){const m=this.clearcoat=new xo(this);m.factor=o.factor??1,m.roughness=o.roughness??0,m.normalScale=o.normalScale??1}if(a){const m=this.sheen=new vo(this);m.color=a.color??16777215,m.roughness=a.roughness??0}if(c){const m=this.anisotropy=new yo(this);m.strength=c.strength??1,m.rotation=c.rotation??0}if(h){const m=this.lightMap=new bo(this);m.intensity=h.intensity??1}}getPrimaryDescriptor(t){this._variantDirty&&(this._descriptorByEnvKey=Object.create(null),this._variantDirty=!1);const e=t._envBit,i=e.name;let r=this._descriptorByEnvKey[i];if(r)return r;const n=[ot,ze,Ue,is,e],o=[ot,ze,Ue,is,e];return t.environment!==null&&(n.push(ti),o.push(ti)),n.push(si),o.push(si),n.push(...this._featureBits),o.push(...this._featureBits),n.push(...this.extraBits),o.push(...this.extraBits),this._alphaMode==="mask"&&(n.push(Ds),o.push(Ds)),r=new Fi({}),r.update({bitsGpu:n,bitsGl:o}),this._descriptorByEnvKey[i]=r,r}_toOptions(){const{emissive:t,specular:e,iridescence:i,transmission:r,clearcoat:n,sheen:o,anisotropy:a,lightMap:c}=this;return{...super._toOptions(),metallic:this.metallic,roughness:this.roughness,occlusionStrength:this.occlusionStrength,ior:this.ior,normalScale:this.normalScale,normalTexture:this._textureInput("normal"),metallicRoughnessTexture:this._textureInput("metallicRoughness"),occlusionTexture:this._textureInput("occlusion"),emissive:t&&Re(t),specular:e&&Re(e),iridescence:i&&Re(i),transmission:r&&Re(r),clearcoat:n&&Re(n),sheen:o&&Re(o),anisotropy:a&&Re(a),lightMap:c&&Re(c)}}get metallic(){return this.data.pbrParams[0]}set metallic(t){this.data.pbrParams[0]!==Math.fround(t)&&(this.data.pbrParams[0]=t,this.update())}get roughness(){return this.data.pbrParams[1]}set roughness(t){this.data.pbrParams[1]!==Math.fround(t)&&(this.data.pbrParams[1]=t,this.update())}get occlusionStrength(){return this.data.pbrParams[2]}set occlusionStrength(t){this.data.pbrParams[2]!==Math.fround(t)&&(this.data.pbrParams[2]=t,this.update())}get ior(){return this.data.pbrParams[3]}set ior(t){this.data.pbrParams[3]!==Math.fround(t)&&(this.data.pbrParams[3]=t,this.update())}get normalScale(){return this.data.normalScale}set normalScale(t){this.data.normalScale=t}destroy(t){if(this.destroyed)return;super.destroy(t),this._descriptorByEnvKey=null,this._featureBits=null;const e=this;e.emissive=void 0,e.specular=void 0,e.iridescence=void 0,e.transmission=void 0,e.clearcoat=void 0,e.sheen=void 0,e.anisotropy=void 0,e.lightMap=void 0}};function wo(s){var r,n,o,a,c,h,u,d,p,m,_,f,x;const t=s.pbrMetallicRoughness,e=s.extensions,i=[t==null?void 0:t.baseColorTexture,t==null?void 0:t.metallicRoughnessTexture,s.normalTexture,s.occlusionTexture,s.emissiveTexture,(r=e==null?void 0:e.KHR_materials_transmission)==null?void 0:r.transmissionTexture,(n=e==null?void 0:e.KHR_materials_volume)==null?void 0:n.thicknessTexture,(o=e==null?void 0:e.KHR_materials_clearcoat)==null?void 0:o.clearcoatTexture,(a=e==null?void 0:e.KHR_materials_clearcoat)==null?void 0:a.clearcoatRoughnessTexture,(c=e==null?void 0:e.KHR_materials_clearcoat)==null?void 0:c.clearcoatNormalTexture,(h=e==null?void 0:e.KHR_materials_sheen)==null?void 0:h.sheenColorTexture,(u=e==null?void 0:e.KHR_materials_sheen)==null?void 0:u.sheenRoughnessTexture,(d=e==null?void 0:e.KHR_materials_specular)==null?void 0:d.specularTexture,(p=e==null?void 0:e.KHR_materials_specular)==null?void 0:p.specularColorTexture,(m=e==null?void 0:e.KHR_materials_iridescence)==null?void 0:m.iridescenceTexture,(_=e==null?void 0:e.KHR_materials_iridescence)==null?void 0:_.iridescenceThicknessTexture,(f=e==null?void 0:e.KHR_materials_anisotropy)==null?void 0:f.anisotropyTexture];for(const g of i){const v=(x=g==null?void 0:g.extensions)==null?void 0:x.KHR_texture_transform;if(v&&(g.texCoord??0)===0)return v}}function To(s,t,e){var o;const i=t.texCoord??0;i>1&&Se(`pixijs-3d-texcoord:${s}:${i}`,`[@pixi/3d] The ${s} texture on material "${e}" uses texCoord=${i}; materials sample UV sets 0 and 1 only, so it samples UV0 (may apply to other materials in this asset).`);const r=(o=t.extensions)==null?void 0:o.KHR_texture_transform;i===1&&(r!=null&&r.offset||r!=null&&r.rotation||r!=null&&r.scale)&&Se(`pixijs-3d-uv1-transform:${s}`,`[@pixi/3d] KHR_texture_transform on the ${s} texture (material "${e}") is ignored, as that texture samples UV1 and a material's uvTransform moves UV0 only. If gltfpack packed the file, pack the original again with -vtf, which keeps texture coordinates as floats.`);const n=r==null?void 0:r.texCoord;n!==void 0&&n!==i&&Se(`pixijs-3d-transform-texcoord:${s}:${n}`,`[@pixi/3d] KHR_texture_transform on the ${s} texture (material "${e}") overrides texCoord (binding=${i}, transform=${n}); per-binding texCoord overrides are not supported and the binding's texCoord will be used instead.`)}function rs(s,t,e,i){const r=(t==null?void 0:t.texCoord)??0,n=(e==null?void 0:e.texCoord)??0;!t||!e||r===n||Se(`pixijs-3d-packed-uv-set:${s}`,`[@pixi/3d] The two ${s} textures on material "${i}" sample different UV sets (texCoord ${r} and ${n}); they share one slot, so both sample texCoord ${r} (may apply to other materials in this asset).`)}function oe(s,t,e,i){To(e,t,i);const r=s.textures[t.index];return t.texCoord===1?{texture:r,uvSet:1}:r}function sr(s){const[t,e]=s.offset??[0,0],[i,r]=s.scale??[1,1],n=s.rotation??0,o=Math.cos(n),a=Math.sin(n);return new Ai(i*o,i*a,-r*a,r*o,t,e)}function ir(s){return s.alphaMode==="BLEND"?"blend":s.alphaMode==="MASK"?"mask":"opaque"}function je(s){return[nt(s[0]),nt(s[1]),nt(s[2])]}function Co(s,t){var n,o,a;const e={alphaMode:ir(s),alphaCutoff:s.alphaCutoff,doubleSided:s.doubleSided??!1,vertexColors:!0},i=s.pbrMetallicRoughness;(i==null?void 0:i.baseColorFactor)!==void 0&&(e.baseColor=je(i.baseColorFactor),e.alpha=i.baseColorFactor[3]),(i==null?void 0:i.baseColorTexture)!==void 0&&(e.baseColorTexture=oe(t,i.baseColorTexture,"baseColor",s.name??"<unnamed>"));const r=(o=(n=i==null?void 0:i.baseColorTexture)==null?void 0:n.extensions)==null?void 0:o.KHR_texture_transform;return r&&(((a=i==null?void 0:i.baseColorTexture)==null?void 0:a.texCoord)??0)===0&&(e.uvTransform=sr(r)),new to(e)}function Po(s,t){var p,m,_,f,x,g,v,b,T,y,w,S,P,I,D,k;const e=s.name??"<unnamed>",i={alphaMode:ir(s),alphaCutoff:s.alphaCutoff,doubleSided:s.doubleSided??!1,metallic:1,roughness:1,vertexColors:!0};if(s.normalTexture!==void 0&&(i.normalTexture=oe(t,s.normalTexture,"normal",e),s.normalTexture.scale!==void 0&&(i.normalScale=s.normalTexture.scale)),s.emissiveFactor||s.emissiveTexture){const C={color:je(s.emissiveFactor??[0,0,0]),strength:((m=(p=s.extensions)==null?void 0:p.KHR_materials_emissive_strength)==null?void 0:m.emissiveStrength)??1};s.emissiveTexture&&(C.texture=oe(t,s.emissiveTexture,"emissive",e)),i.emissive=C}if(s.occlusionTexture&&(i.occlusionTexture=oe(t,s.occlusionTexture,"occlusion",e),s.occlusionTexture.strength!==void 0&&(i.occlusionStrength=s.occlusionTexture.strength)),s.pbrMetallicRoughness){const C=s.pbrMetallicRoughness;C.baseColorFactor!==void 0&&(i.baseColor=je(C.baseColorFactor),i.alpha=C.baseColorFactor[3]),C.metallicFactor!==void 0&&(i.metallic=C.metallicFactor),C.roughnessFactor!==void 0&&(i.roughness=C.roughnessFactor),C.baseColorTexture!==void 0&&(i.baseColorTexture=oe(t,C.baseColorTexture,"baseColor",e)),C.metallicRoughnessTexture!==void 0&&(i.metallicRoughnessTexture=oe(t,C.metallicRoughnessTexture,"metallicRoughness",e))}const r=wo(s);r&&(i.uvTransform=sr(r));const n=(_=s.extensions)==null?void 0:_.KHR_materials_transmission;if(n){const C={factor:n.transmissionFactor??0};n.transmissionTexture&&(C.texture=oe(t,n.transmissionTexture,"transmission",e));const M=(f=s.extensions)==null?void 0:f.KHR_materials_volume;M&&(C.thickness=M.thicknessFactor??0,C.attenuationDistance=M.attenuationDistance??1/0,C.attenuationColor=je(M.attenuationColor??[1,1,1]),M.thicknessTexture&&(C.thicknessTexture=oe(t,M.thicknessTexture,"thickness",e))),i.transmission=C,((C.factor??0)>0||C.texture!==void 0)&&i.alphaMode!=="opaque"&&(fe(`[@pixi/3d] Material "${e}" combines KHR_materials_transmission with alphaMode="${s.alphaMode??"OPAQUE"}"; the glTF spec leaves this undefined. Coercing alphaMode to OPAQUE so the transmission pass handles transparency.`),i.alphaMode="opaque")}const o=(x=s.extensions)==null?void 0:x.KHR_materials_ior;o&&(i.ior=o.ior??1.5);const a=(g=s.extensions)==null?void 0:g.KHR_materials_iridescence;if(a){const C={factor:a.iridescenceFactor??0,ior:a.iridescenceIor??1.3,thicknessMinimum:a.iridescenceThicknessMinimum??100,thicknessMaximum:a.iridescenceThicknessMaximum??400},M=(v=a.iridescenceTexture)==null?void 0:v.index,F=(b=a.iridescenceThicknessTexture)==null?void 0:b.index;rs("iridescence",a.iridescenceTexture,a.iridescenceThicknessTexture,e),a.iridescenceTexture&&(C.texture=oe(t,a.iridescenceTexture,"iridescence",e)),a.iridescenceThicknessTexture&&(C.thicknessTexture=oe(t,a.iridescenceThicknessTexture,"iridescence",e)),i.iridescence=C,M!==void 0&&F!==void 0&&M!==F&&fe(`[@pixi/3d] KHR_materials_iridescence on material "${e}" references two different textures for iridescenceTexture (R=factor) and iridescenceThicknessTexture (G=thickness); PixiJS 3D packs both into one slot (R+G). The factor texture will be used and iridescence thickness will be sampled from its G channel. Repack into a single image with factor in R and thickness in G for the intended look.`)}const c=(T=s.extensions)==null?void 0:T.KHR_materials_clearcoat;if(c){const C={factor:c.clearcoatFactor??0,roughness:c.clearcoatRoughnessFactor??0};c.clearcoatTexture&&(C.texture=oe(t,c.clearcoatTexture,"clearcoat",e)),c.clearcoatRoughnessTexture&&(C.roughnessTexture=oe(t,c.clearcoatRoughnessTexture,"clearcoatRoughness",e)),c.clearcoatNormalTexture&&(C.normalTexture=oe(t,c.clearcoatNormalTexture,"clearcoatNormal",e),c.clearcoatNormalTexture.scale!==void 0&&(C.normalScale=c.clearcoatNormalTexture.scale)),i.clearcoat=C}const h=(y=s.extensions)==null?void 0:y.KHR_materials_sheen;if(h){const C={color:je(h.sheenColorFactor??[0,0,0]),roughness:h.sheenRoughnessFactor??0},M=(w=h.sheenColorTexture)==null?void 0:w.index,F=(S=h.sheenRoughnessTexture)==null?void 0:S.index;rs("sheen",h.sheenColorTexture,h.sheenRoughnessTexture,e),h.sheenColorTexture&&(C.texture=oe(t,h.sheenColorTexture,"sheen",e)),h.sheenRoughnessTexture&&(C.roughnessTexture=oe(t,h.sheenRoughnessTexture,"sheen",e)),i.sheen=C,M!==void 0&&F!==void 0&&M!==F&&fe(`[@pixi/3d] KHR_materials_sheen on material "${e}" references two different textures for sheenColor and sheenRoughness; PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and sheen roughness will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only roughness). Repack into a single RGBA image with roughness in alpha for the intended look.`)}const u=(P=s.extensions)==null?void 0:P.KHR_materials_specular;if(u){const C={factor:u.specularFactor??1,color:je(u.specularColorFactor??[1,1,1])},M=(I=u.specularColorTexture)==null?void 0:I.index,F=(D=u.specularTexture)==null?void 0:D.index;rs("specular",u.specularColorTexture,u.specularTexture,e),u.specularColorTexture&&(C.colorTexture=oe(t,u.specularColorTexture,"specular",e)),u.specularTexture&&(C.texture=oe(t,u.specularTexture,"specular",e)),i.specular=C,M!==void 0&&F!==void 0&&M!==F&&fe(`[@pixi/3d] KHR_materials_specular on material "${e}" references two different textures for specularColor (RGB) and specular (A); PixiJS 3D packs both into one slot (RGB+A). The colour texture will be used and specular factor will be sampled from its alpha channel (usually 1.0 on an sRGB colour texture, effectively giving factor-only strength). Repack into a single RGBA image with factor in alpha for the intended look.`)}const d=(k=s.extensions)==null?void 0:k.KHR_materials_anisotropy;if(d){const C={strength:d.anisotropyStrength??0,rotation:d.anisotropyRotation??0};d.anisotropyTexture&&(C.texture=oe(t,d.anisotropyTexture,"anisotropy",e)),i.anisotropy=C}return new tr(i)}function So(s,t){var e;return(e=s.extensions)!=null&&e.KHR_materials_unlit?Co(s,t):Po(s,t)}function Do(s,t){var i;const e=s.materials??[];e.forEach((r,n)=>{const o=So(r,t);o.label=r.name,t.materials[n]=o,r.name&&(t.material[r.name]=o)}),(i=s.meshes)!=null&&i.some(r=>r.primitives.some(n=>n.material===void 0))&&(t.materials[e.length]=new tr({metallic:1,roughness:1}))}const Io={directional:0,point:1,spot:2};function ko(s,t){var e,i;(i=(e=s.extensions)==null?void 0:e.KHR_lights_punctual)!=null&&i.lights&&(t.lights=s.extensions.KHR_lights_punctual.lights.map(r=>{var a,c;const n=((a=r.spot)==null?void 0:a.outerConeAngle)??Math.PI/4,o=((c=r.spot)==null?void 0:c.innerConeAngle)??0;return{name:r.name,color:je(r.color??[1,1,1]),intensity:r.intensity,type:Io[r.type],range:r.range??0,coneAngle:n*Bi,penumbra:n>0?Math.max(0,Math.min(1,1-o/n)):0}}))}const zt=5126,Mo={0:"point-list",1:"line-list",2:"line-strip",3:"line-strip",4:"triangle-list",5:"triangle-strip",6:"triangle-list"};async function Bo(s,t,e){var c,h;const i={},r=(c=e.extensions)==null?void 0:c.KHR_draco_mesh_compression;if(r)Object.assign(i,await Hn(s,t,e,r));else{if(e.indices!==void 0){const u=ht(s,t,e.indices);i.indices=u instanceof Uint8Array?new Uint16Array(u):u}for(const u in e.attributes){const d=qi[u];if(d){const p=e.attributes[u],m=ht(s,t,p),_=(h=s.accessors)==null?void 0:h[p];if((d==="colors"||d==="colors1")&&_){i[d]=Gi(m,_.type==="VEC3"?3:4);continue}i[d]=m}else Se(`pixijs-3d-custom-attribute-${u}`,`[@pixi/3d] custom attribute ${u} skipped`)}if(e.targets){const u=Fo(s,t,e.targets);u&&(i.morphTargets=u)}}const n=e.attributes.TEXCOORD_0;n!==void 0&&s.accessors&&(i.uvs=ns(i.uvs,s.accessors[n]));const o=e.attributes.TEXCOORD_1;o!==void 0&&s.accessors&&(i.uvs1=ns(i.uvs1,s.accessors[o]));const a=e.attributes.POSITION;if(a!==void 0&&s.accessors){const u=s.accessors[a];i.positions=ns(i.positions,u);const{min:d,max:p}=u;if(d&&p){const m=u.normalized?Ji[u.componentType]:1;i.bounds3D=new be(new Z(d[0]*m,d[1]*m,d[2]*m),new Z(p[0]*m,p[1]*m,p[2]*m))}else if(u.componentType!==zt)throw new Error(`[@pixi/3d] POSITION accessor ${a} stores integers but has no min and max, which glTF requires and the bounds come from.`)}return i.topology=Mo[e.mode??4],new Fe(i)}function ns(s,t){return t.componentType===zt||!ArrayBuffer.isView(s)?s:{buffer:new vs({data:t.type==="VEC3"?Wr(s):s,usage:Rt.VERTEX|Rt.COPY_DST}),format:jn(t)}}function Fo(s,t,e){var n,o;const i=[];let r=0;for(let a=0;a<e.length;a++){const c=e[a].POSITION;if(c===void 0){fe(`[@pixi/3d] morph target ${a} has no POSITION deltas; rendering base pose.`);return}const h=(n=s.accessors)==null?void 0:n[c];if(h&&h.componentType!==zt){fe(`[@pixi/3d] morph target ${a} uses non-float POSITION deltas, which are not supported; rendering base pose.`);return}const u={positions:ht(s,t,c,!0)},d=e[a].NORMAL;if(d!==void 0){const p=(o=s.accessors)==null?void 0:o[d];p&&p.componentType!==zt?fe(`[@pixi/3d] morph target ${a} has non-float NORMAL deltas; morphing positions only.`):(u.normals=ht(s,t,d,!0),r++)}i.push(u)}if(r>0&&r<i.length){fe("[@pixi/3d] morph targets mix NORMAL deltas; morphing positions only.");for(const a of i)a.normals=void 0}return i.length>0?i:void 0}async function Ao(s,t,e){s.meshes&&await Promise.all(s.meshes.map(async(i,r)=>{var a;const n=await Promise.all(i.primitives.map(c=>Bo(s,t,c))),o=((a=n[0])==null?void 0:a.morphTargetCount)??0;for(let c=1;c<n.length;c++)n[c].morphTargetCount!==o&&fe(`[@pixi/3d] mesh ${r} primitive ${c} has ${n[c].morphTargetCount} morph targets, expected ${o} (all primitives of a mesh must match).`);e.geometries[r]=n,i.name&&n.length>0&&(e.geometry[i.name]=n[0])}))}const Ro=new me,os=new Z,as=new Tt,cs=new Z;function Vo(s,t,e){s.nodes&&(e.nodes=s.nodes.map((i,r)=>{var a,c,h;const n=i.children??[],o={label:i.name||`node_${r}`,children:n};if(i.matrix&&i.matrix.length===16?(o.position=new Float32Array(3),o.rotation=new Float32Array(4),o.scale=new Float32Array(3),Lo(i.matrix,o.position,o.rotation,o.scale)):(i.translation&&(o.position=new Float32Array(i.translation)),i.scale&&(o.scale=new Float32Array(i.scale)),i.rotation&&(o.rotation=new Float32Array(i.rotation))),i.camera!==void 0&&(o.camera=i.camera),i.mesh!==void 0){o.geometry=i.mesh;const u=(a=s.meshes)==null?void 0:a[i.mesh];if(u){const d=((c=s.materials)==null?void 0:c.length)??0;o.materials=u.primitives.map(m=>m.material??d);const p=i.weights??u.weights;p&&(o.weights=p)}}if(i.extensions){i.extensions.KHR_lights_punctual&&(o.light=i.extensions.KHR_lights_punctual.light),((h=i.extensions.KHR_node_visibility)==null?void 0:h.visible)===!1&&(o.visible=!1);const u=i.extensions.EXT_mesh_gpu_instancing;u&&i.mesh!==void 0&&i.skin===void 0&&(o.instances=Eo(s,t,u.attributes))}return i.skin!==void 0&&(o.skin=i.skin),o}))}function Eo(s,t,{TRANSLATION:e,ROTATION:i,SCALE:r}){const n=e??i??r;if(n===void 0)return;const o=p=>p===void 0?void 0:Ss(s,t,p),a=o(e),c=o(i),h=o(r),{count:u}=s.accessors[n],d=new Float32Array(u*16);os.set(0),as.identity(),cs.set(1);for(let p=0;p<u;p++)a&&os.fromArray(a,p*3),c&&as.fromArray(c,p*4),h&&cs.fromArray(h,p*3),d.set(Ro.compose(os,as,cs).elements,p*16);return d}function Lo(s,t,e,i){const r=s;let n=Math.sqrt(r[0]*r[0]+r[1]*r[1]+r[2]*r[2]);const o=Math.sqrt(r[4]*r[4]+r[5]*r[5]+r[6]*r[6]),a=Math.sqrt(r[8]*r[8]+r[9]*r[9]+r[10]*r[10]);r[0]*(r[5]*r[10]-r[9]*r[6])-r[4]*(r[1]*r[10]-r[9]*r[2])+r[8]*(r[1]*r[6]-r[5]*r[2])<0&&(n=-n),t[0]=r[12],t[1]=r[13],t[2]=r[14];const c=1/n,h=1/o,u=1/a,d=r[0]*c,p=r[1]*c,m=r[2]*c,_=r[4]*h,f=r[5]*h,x=r[6]*h,g=r[8]*u,v=r[9]*u,b=r[10]*u,T=d+f+b;if(T>0){const y=.5/Math.sqrt(T+1);e[3]=.25/y,e[0]=(x-v)*y,e[1]=(g-m)*y,e[2]=(p-_)*y}else if(d>f&&d>b){const y=2*Math.sqrt(1+d-f-b);e[3]=(x-v)/y,e[0]=.25*y,e[1]=(_+p)/y,e[2]=(g+m)/y}else if(f>b){const y=2*Math.sqrt(1+f-d-b);e[3]=(g-m)/y,e[0]=(_+p)/y,e[1]=.25*y,e[2]=(v+x)/y}else{const y=2*Math.sqrt(1+b-d-f);e[3]=(p-_)/y,e[0]=(g+m)/y,e[1]=(v+x)/y,e[2]=.25*y}i[0]=n,i[1]=o,i[2]=a}function Oo(s,t){s.scenes&&(t.scenes=s.scenes.map(e=>({children:e.nodes,name:e.name})),s.scene!==void 0&&s.scene<t.scenes.length&&(t.defaultScene=s.scene))}const Ve=new me,No=new me,zo=new me,pt=new Z,mt=new Tt,ls=new Z,Uo=new Z(1,1,1),Ho=1e-6;function qo(s,t,e){if(!s.skins){e.skins=[];return}const i=$o(s.nodes),r=new Map,n=[],o=[],a=s.skins.map(u=>({skinRaw:u,parentNode:Wo(u.joints,i),nodes:[]})),c=u=>{if(u.nodes=Ko(u.skinRaw.joints,u.parentNode,i),!!e.nodes)for(const d of u.nodes){if(rr(s.nodes,d,r))continue;const p=e.nodes[d];p&&(p.isJoint=!0)}};a.forEach(c);let h=!0;for(;h;){h=!1;for(const u of a){const d=jo(u.parentNode,i,s.nodes,e.nodes);d!==u.parentNode&&(u.parentNode=d,c(u),h=!0)}}for(const{skinRaw:u,parentNode:d,nodes:p}of a){const m=ht(s,t,u.inverseBindMatrices),_=u.joints,f=new Map;p.forEach((w,S)=>f.set(w,S));const x=p.length,g=new Int16Array(x),v=new Int32Array(x);for(let w=0;w<x;w++){const S=p[w],P=i[S];v[w]=S;const I=f.get(P);g[w]=I!==void 0?I:-1}const b=new Int16Array(_.length);for(let w=0;w<_.length;w++)b[w]=f.get(_[w]);const T=p.map(w=>{var S,P;return((P=(S=s.nodes)==null?void 0:S[w])==null?void 0:P.name)||`node_${w}`}),y=n.findIndex(w=>ii(w.skeletonNodes,v)&&ii(w.inverseBindMatrices,m));if(y!==-1){o.push(y);continue}o.push(n.length),n.push({name:u.name,inverseBindMatrices:m,skeletonParent:g,skeletonNodes:v,skeletonJoints:b,skeletonLabels:T,parentNode:d,bindShapeMatrix:Go(_[0],d,i,e.nodes,m)})}if(e.skins=n,e.nodes)for(const u of e.nodes)u.skin!==void 0&&(u.skin=o[u.skin])}function Go(s,t,e,i,r){if(s===void 0||!i)return;Ve.identity();for(let c=s;c!==-1&&c!==t;c=e[c]){const h=i[c];h&&(h.position?pt.fromArray(h.position):pt.set(0,0,0),h.rotation?mt.fromArray(h.rotation):mt.set(0,0,0,1),Ve.premultiply(No.compose(pt,mt,h.scale?ls.fromArray(h.scale):Uo)))}Ve.multiply(zo.fromArray(r));const n=Ve.elements;let o=!0;for(let c=0;c<16&&o;c++)o=Math.abs(n[c]-(c%5===0?1:0))<Ho;if(o)return;const a=Ve.determinant();if(!(a===0||!Number.isFinite(a)))return Ve.decompose(pt,mt,ls),Ve.compose(pt,mt,ls),new Float32Array(Ve.elements)}function ii(s,t){if(s===t)return!0;if(s.length!==t.length)return!1;for(let e=0;e<s.length;e++)if(s[e]!==t[e])return!1;return!0}function $o(s){const t=new Int32Array((s==null?void 0:s.length)||0).fill(-1);return s==null||s.forEach((e,i)=>{var r;(r=e.children)==null||r.forEach(n=>{t[n]=i})}),t}function rr(s,t,e){const i=e.get(t);if(i!==void 0)return i;e.set(t,!1);const r=s==null?void 0:s[t];let n=(r==null?void 0:r.mesh)!==void 0;if(!n&&(r!=null&&r.children)){for(const o of r.children)if(rr(s,o,e)){n=!0;break}}return e.set(t,n),n}function Wo(s,t){const e=new Set(s);let i;for(const r of s){const n=t[r];if(e.has(n))continue;const o=[];for(let a=n;a!==-1;a=t[a])o.push(a);if(i=i?i.filter(a=>o.includes(a)):o,!i.length)return-1}return(i==null?void 0:i[0])??-1}function jo(s,t,e,i){var n;let r=s;for(let o=s;o!==-1;o=t[o]){const a=e==null?void 0:e[o];((a==null?void 0:a.mesh)!==void 0&&a.skin!==void 0||(n=i==null?void 0:i[o])!=null&&n.isJoint)&&(r=t[o])}return r}function Ko(s,t,e){const i=new Set;for(const o of s){let a=o;for(;a!==-1&&a!==t&&!i.has(a);)i.add(a),a=e[a]}const r=new Map,n=o=>{if(r.has(o))return r.get(o);let a=0,c=o;for(;c!==-1;)a++,c=e[c];return r.set(o,a),a};return Array.from(i).sort((o,a)=>n(o)-n(a))}const Yo={wrapS:10497,wrapT:10497,magFilter:9729,minFilter:9987};function Xo(s,t,e){s.textures&&s.textures.forEach((i,r)=>{var c;const n=t[i.source],o={...Yo,...(c=s.samplers)==null?void 0:c[i.sampler]},a=n.source.style;a.addressModeU=ri(o.wrapS),a.addressModeV=ri(o.wrapT),a.magFilter=Zo(o.magFilter),a.minFilter=Jo(o.minFilter),n.source.autoGenerateMipmaps=!(n.source instanceof zi)&&Qo(o.minFilter),e.textures[r]=n,i.name&&(e.texture[i.name]=n)})}function ri(s){switch(s){case 33071:return"clamp-to-edge";case 33648:return"mirror-repeat";case 10497:return"repeat";default:return"repeat"}}function Zo(s){return s===9728?"nearest":"linear"}function Jo(s){return s===9728||s===9984||s===9986?"nearest":"linear"}function Qo(s){return s!==9728&&s!==9729}async function nr(s,t=[],e=[]){const i={};Vo(s,t,i),Oo(s,i),ko(s,i),eo(s,i);const r=new Wi(i);return Jn(s,t,r),qo(s,t,i),Xo(s,e,r),await Ao(s,t,r),Do(s,r),r}const ea=1313821514,ta=5130562,sa=1179937895,ia=12;function ra(s){const t=new DataView(s),e=t.getUint32(0,!0),i=t.getUint32(4,!0),r=t.getUint32(8,!0);if(e!==sa)throw new Error(`Invalid GLB magic: ${e.toString(16)}`);if(i<2)throw new Error(`Unsupported GLB version: ${i}`);let n;const o=[];let a=ia;for(;a<r;){const c=t.getUint32(a,!0),h=t.getUint32(a+4,!0);if(a+=8,h===ea){const u=new TextDecoder().decode(new Uint8Array(s,a,c));n=JSON.parse(u)}else if(h===ta){const u=s.slice(a,a+c);o.push(u)}a+=c}if(!n)throw new Error("GLB file contains no JSON chunk");return{json:n,buffers:o}}let or;Ri.register({clear:()=>{or=void 0}});async function ar(s,t,e,i){const r=s.images??[],n=[],o=[],a=Array.from(await oa(s,i),async([h,u])=>{const d=r[h];if(d.uri){const p=d.uri.startsWith("data:")?d.uri:t+d.uri;n.push(p),o[h]=await i.load({src:p,parser:u})}else if(d.bufferView!==void 0){const p=await aa(d.bufferView,d.mimeType,s,await e);n.push(p);try{o[h]=await i.load({src:p,parser:u})}finally{URL.revokeObjectURL(p)}}}),c=(await Promise.allSettled([...a,e])).find(h=>h.status==="rejected");if(c)throw await i.unload(n),c.reason;return{textures:o,urls:n}}const na=[{name:"KHR_texture_basisu",parser:"ktx2"},{name:"EXT_texture_avif",parser:"texture"},{name:"EXT_texture_webp",parser:"texture"}];async function oa(s,t){const e=new Map,i=s.textures??[],r={KHR_texture_basisu:t.parsers.some(n=>n.id==="ktx2"),EXT_texture_avif:i.some(n=>{var o;return(o=n.extensions)==null?void 0:o.EXT_texture_avif})&&await(or??(or=jr.test())),EXT_texture_webp:!0};return i.forEach((n,o)=>{const a=n.extensions??{},c=na.find(({name:h})=>r[h]&&a[h]);if(c)n.source=a[c.name].source,e.set(n.source,c.parser);else if(n.source!==void 0)e.set(n.source,"texture");else throw a.KHR_texture_basisu?new Error(`[@pixi/3d] glTF texture ${o} has only a KHR_texture_basisu (KTX2) image, which needs pixi's KTX2 loader: import 'pixi.js/ktx2' before loading the model`):a.EXT_texture_avif?new Error(`[@pixi/3d] glTF texture ${o} has only an EXT_texture_avif image, and this browser can't decode AVIF`):new Error(`[@pixi/3d] glTF texture ${o} has no PNG, JPEG, WebP, AVIF or KTX2 image`)}),e}async function aa(s,t,e,i){const r=e.bufferViews[s],n=i[r.buffer],o=new Blob([new Uint8Array(n,r.byteOffset||0,r.byteLength)],{type:t||"image/png"});return URL.createObjectURL(o)}const ca={extension:{type:ct.LoadParser,name:"loadGlb"},name:"loadGlb",id:"glb",test(s){return Vi(s,"model/gltf-binary")||Ht(s,".glb")},async load(s,t,e){const i=await(await vt.get().fetch(s)).arrayBuffer(),r=s.substring(0,s.lastIndexOf("/")+1),{json:n,buffers:o}=ra(i);la(n.buffers??[],o),await $i(n,o);const a=await ar(n,r,o,e),c=await nr(n,o,a.textures);return c._imageUrls.push(...a.urls),c},async unload(s,t,e){for(const i of s.materials)i.destroy();await e.unload(s._imageUrls),s.destroy()}};function la(s,t){var e,i,r,n;for(let o=t.length;o<s.length;o++)((i=(e=s[o].extensions)==null?void 0:e.EXT_meshopt_compression)==null?void 0:i.fallback)===!0||((n=(r=s[o].extensions)==null?void 0:r.KHR_meshopt_compression)==null?void 0:n.fallback)===!0||fe(`[@pixi/3d] GLB buffer ${o} ("${s[o].uri??"no uri"}") lives outside the container; external GLB buffers are not loaded, so anything reading it will come back empty.`),t.push(new ArrayBuffer(0))}const ha={extension:{type:ct.LoadParser,name:"loadGltf"},name:"loadGltf",id:"gltf",test(s){return Vi(s,"model/gltf+json")||Ht(s,".gltf")},async load(s,t,e){const i=await(await vt.get().fetch(s)).json(),r=s.substring(0,s.lastIndexOf("/")+1),n=(i.buffers||[]).map(async h=>{var u,d,p,m;if(h.uri){const _=h.uri.startsWith("data:")?h.uri:r+h.uri;return await(await vt.get().fetch(_)).arrayBuffer()}if(((d=(u=h.extensions)==null?void 0:u.EXT_meshopt_compression)==null?void 0:d.fallback)===!0||((m=(p=h.extensions)==null?void 0:p.KHR_meshopt_compression)==null?void 0:m.fallback)===!0)return new ArrayBuffer(0);throw new Error("GLTF buffer has no URI")}),o=Promise.all(n).then(async h=>(await $i(i,h),h)),a=await ar(i,r,o,e),c=await nr(i,await o,a.textures);return c._imageUrls.push(...a.urls),c},async unload(s,t,e){for(const i of s.materials)i.destroy();await e.unload(s._imageUrls),s.destroy()}},cr=new Float32Array(1),ua=new Uint32Array(cr.buffer);function hs(s,t){if(!(s>0))return 0;cr[0]=Math.min(s,Kr);const e=ua[0],i=(e>>>23&255)-112;if(i<=0)return 0;const r=23-t;return(i<<t|e>>>r&(1<<t)-1)+(e>>>r-1&1)}function da(s,t,e,i){switch(s){case 0:i[0]=1,i[1]=-e,i[2]=-t;break;case 1:i[0]=-1,i[1]=-e,i[2]=t;break;case 2:i[0]=t,i[1]=1,i[2]=e;break;case 3:i[0]=t,i[1]=-1,i[2]=-e;break;case 4:i[0]=t,i[1]=-e,i[2]=1;break;default:i[0]=-t,i[1]=-e,i[2]=-1}}function fa(s,t){const e=t>>1;for(let i=0;i<e;i++)for(let r=0;r<e;r++){const n=(i*2*t+r*2)*3,o=n+t*3,a=(i*e+r)*3;for(let c=0;c<3;c++)s[a+c]=.25*(s[n+c]+s[n+3+c]+s[o+c]+s[o+3+c])}}function ni(s,t){const e=new Uint32Array(t);for(let i=0;i<t;i++)e[i]=(hs(s[i*3],6)|hs(s[i*3+1],6)<<11|hs(s[i*3+2],5)<<22)>>>0;return e}function pa(s,t,e){const{width:i,height:r,data:n}=s,o=new Float64Array(3),a=new Float32Array(t*t*3),c=[];for(let f=0;f<6;f++){for(let g=0;g<t;g++){const v=(g+.5)/t*2-1;for(let b=0;b<t;b++){const T=(b+.5)/t*2-1;da(f,T,v,o);const y=Math.sqrt(o[0]*o[0]+o[1]*o[1]+o[2]*o[2]),w=(Math.atan2(o[2],o[0])/(2*Math.PI)+.5)*i-.5,S=(.5-Math.asin(o[1]/y)/Math.PI)*r-.5,P=Math.floor(w),I=Math.max(0,Math.floor(S)),D=w-P,k=Math.min(1,Math.max(0,S-I)),C=(P%i+i)%i,M=(C+1)%i,F=Math.min(I,r-1)*i,B=Math.min(I+1,r-1)*i,V=(g*t+b)*3;for(let A=0;A<3;A++){const R=n[(F+C)*3+A]*(1-D)+n[(F+M)*3+A]*D,L=n[(B+C)*3+A]*(1-D)+n[(B+M)*3+A]*D;a[V+A]=R*(1-k)+L*k}}}const x=[ni(a,t*t)];for(let g=t;g>1;g>>=1)fa(a,g),x.push(ni(a,(g>>1)**2));c.push(new zi({resource:x,format:"rg11b10ufloat",width:t,height:t,label:e}))}const[h,u,d,p,m,_]=c;return yt.from({faces:{right:h,left:u,top:d,bottom:p,front:m,back:_},label:e,mipLevelCount:h.mipLevelCount})}const ma=new TextDecoder("latin1");function ga(s){const t=new Uint8Array(s);let e=0;const i=()=>{const d=e;for(;e<t.length&&t[e]!==10;)e++;const p=ma.decode(t.subarray(d,e));return e++,p};for(let d=i();d!=="";d=i())if(d.startsWith("FORMAT=")&&d!=="FORMAT=32-bit_rle_rgbe")throw new Error(`parseRadianceHdr: unsupported pixel format "${d.slice(7)}"; only 32-bit_rle_rgbe is read.`);const r=/^-Y (\d+) \+X (\d+)$/.exec(i().trim());if(!r)throw new Error('parseRadianceHdr: only the standard "-Y <height> +X <width>" orientation is read.');const n=Number(r[1]),o=Number(r[2]),a=new Float32Array(o*n*3),c=new Uint8Array(o*4),h=o>=8&&o<32768,u=new Float64Array(256);for(let d=1;d<256;d++)u[d]=2**(d-136);for(let d=0;d<n;d++){if(h&&t[e]===2&&t[e+1]===2&&(t[e+2]<<8|t[e+3])===o){e+=4;for(let m=0;m<4;m++){let _=0;for(;_<o;){if(e>=t.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");let f=t[e++];if(f>128){f-=128;const x=t[e++];for(let g=0;g<f;g++)c[_++*4+m]=x}else for(let x=0;x<f;x++)c[_++*4+m]=t[e++]}}}else{if(e+o*4>t.length)throw new Error("parseRadianceHdr: the file ends inside a scanline.");c.set(t.subarray(e,e+o*4)),e+=o*4}let p=d*o*3;for(let m=0;m<o;m++){const _=u[c[m*4+3]];a[p]=(c[m*4]+.5)*_,a[p+1]=(c[m*4+1]+.5)*_,a[p+2]=(c[m*4+2]+.5)*_,p+=3}}return{width:o,height:n,data:a}}function _a(s){return Math.min(512,Math.max(16,2**Math.floor(Math.log2(s/4))))}const xa={extension:{type:ct.LoadParser,name:"loadHdr"},name:"loadHdr",id:"hdr",test(s){return Ht(s,".hdr")},async load(s,t){var n;const e=await vt.get().fetch(s);if(!e.ok)throw new Error(`loadHdr: fetching ${s} failed with status ${e.status}.`);const i=ga(await e.arrayBuffer()),r=((n=t==null?void 0:t.data)==null?void 0:n.faceSize)??_a(i.width);return pa(i,r,Mi.basename(s,".hdr"))},unload(s){const t=Object.values(s.source.faces);s.destroy(!0);for(const e of t)e.destroy()}},oi=.01,ai=s=>s>0?s*s:0,ci=s=>{const t=s>oi?s:oi,e=t*t;return e*e},li=(s,t,e)=>{const i=-e[8],r=-e[9],n=-e[10],o=1/Math.sqrt(i*i+r*r+n*n);s[t+8]=i*o,s[t+9]=r*o,s[t+10]=n*o},va=(s,t,e)=>{const i=s.worldTransform.elements;if(t[e]=i[12],t[e+1]=i[13],t[e+2]=i[14],qt(t,e+4,s.color,s.intensity),s.type==="directional")t[e+3]=0,t[e+7]=0,li(t,e,i);else if(s.type==="point"){t[e+3]=1;const r=s;t[e+7]=ai(r.range),t[e+15]=ci(r.radius)}else if(s.type==="spot"){t[e+3]=2;const r=s;t[e+7]=ai(r.range),t[e+15]=ci(r.radius),li(t,e,i);const n=r.coneAngle*Ei;t[e+11]=Math.cos(n),t[e+12]=Math.cos(n*(1-r.penumbra))}t[e+13]=s._shadowDataIndex,t[e+14]=Yr(s)};var ya=class{constructor(){l(this,"data",new Float32Array(512));l(this,"_count",0)}get count(){return this._count}reset(){this._count=0}add(s){va(s,this.data,this._count*16),this._count++}};const hi={r8unorm:[1,1],r8uint:[1,1],r8sint:[1,1],rg8unorm:[2,1],rg8uint:[2,1],rg8sint:[2,1],rgba8unorm:[8,1],"rgba8unorm-srgb":[8,1],rgba8uint:[4,1],rgba8sint:[4,1],bgra8unorm:[8,1],"bgra8unorm-srgb":[8,1],r16uint:[2,2],r16sint:[2,2],r16float:[2,2],rg16uint:[4,2],rg16sint:[4,2],rg16float:[4,2],rgba16uint:[8,2],rgba16sint:[8,2],rgba16float:[8,2],r32uint:[4,4],r32sint:[4,4],r32float:[4,4],rg32uint:[8,4],rg32sint:[8,4],rg32float:[8,4],rgba32uint:[16,4],rgba32sint:[16,4],rgba32float:[16,4],rgb10a2unorm:[8,4],rg11b10ufloat:[8,4]};function ba(s,t,e){let i,r=1/0;if(e.type===wt.WEBGPU){const o=e.gpu.device.limits;i=o.maxColorAttachments,r=o.maxColorAttachmentBytesPerSample}else{const o=e.gl;i=Math.min(o.getParameter(o.MAX_DRAW_BUFFERS),o.getParameter(o.MAX_COLOR_ATTACHMENTS))}if(t.length>i)throw new Error(`RenderGraph: pass "${s}" attaches ${t.length} colour textures, over this GPU's limit of ${i}: ${t.map((o,a)=>o.label??`attachment ${a}`).join(", ")}. Each scene output adds one to the scene passes, so list fewer.`);let n=0;for(let o=0;o<t.length;o++){const a=hi[t[o].format];a&&(n=Math.ceil(n/a[1])*a[1]+a[0])}if(n>r){const o=t.map((a,c)=>{var d;const{label:h,format:u}=a;return`${h??`attachment ${c}`} (${u}, ${((d=hi[u])==null?void 0:d[0])??"?"} bytes)`});throw new Error(`RenderGraph: pass "${s}" needs ${n} bytes per pixel for its colour textures, over WebGPU's limit of ${r}: ${o.join(", ")}. Give scene outputs smaller formats or list fewer. rgba8unorm counts 8 bytes, the same as rgba16float; rg16float counts 4, rg8unorm 2 and r8unorm 1.`)}}var wa=class{constructor(s){l(this,"_graph");l(this,"_current",null);l(this,"_targetColor");l(this,"_targetDepth");this._graph=s}get targetColor(){return this._mustBeInSetup("targetColor"),this._targetColor}get targetDepth(){return this._mustBeInSetup("targetDepth"),this._targetDepth}get defaultColor(){return this._graph.defaultColor}get defaultDepth(){return this._graph.defaultDepth}getSceneOutput(s){return this._graph.getSceneOutput(s)}writeColor(s){return this._mustBeInSetup("writeColor").accesses.push({handle:s,mode:"write_attachment"}),s}writeDepth(s){return this._mustBeInSetup("writeDepth").accesses.push({handle:s,mode:"write_attachment"}),s}produce(s){return this._mustBeInSetup("produce").accesses.push({handle:s,mode:"produce"}),s}readDepthAttachment(s){return this._mustBeInSetup("readDepthAttachment").accesses.push({handle:s,mode:"read_attachment"}),s}get globalTextureBindings(){return this._graph.globalTextureBindings}sample(s,t){const e=this._mustBeInSetup("sample");if(t.styleSlot!==void 0&&s._kind==="depth")throw new Error("PassBuilder.sample: a depth handle binds as a depth view, which has no sampler to bind beside it");return e.accesses.push({handle:s,mode:"sample",binding:t}),s}read(s){return this._mustBeInSetup("read").accesses.push({handle:s,mode:"read"}),s}sideEffect(){this._mustBeInSetup("sideEffect").hasSideEffect=!0}createColor(s={}){return this._mustBeInSetup("createColor"),this._graph.createColor(s)}createDepth(s={}){return this._mustBeInSetup("createDepth"),this._graph.createDepth(s)}_beginPass(s,t){if(this._current=s,t!=null&&t.renderTexture){const e=this._graph._cameraTarget(t);this._targetColor=e.color,this._targetDepth=e.depth}else this._targetColor=this._graph.sceneColor,this._targetDepth=this._graph.sceneDepth}_endPass(){this._current=null}_mustBeInSetup(s){if(!this._current)throw new Error(`PassBuilder.${s}: called outside a pass.setup()`);return this._current}},Ta=class{constructor(){l(this,"_targets",Object.create(null));l(this,"_ownedKeys",new Set)}get(s){const t=this._renderTargetKey(s);return this._targets[t]||(this._targets[t]=this._createRenderTarget(s),this._ownedKeys.add(t)),this._targets[t]}addToCache(s,t){const e=this._renderTargetKey(s);this._targets[e]=t,this._ownedKeys.delete(e)}reset(){this._releaseOwned();for(const s in this._targets)delete this._targets[s]}destroy(){this.reset()}_releaseOwned(){for(const s of this._ownedKeys)this._targets[s].destroy();this._ownedKeys.clear()}_createRenderTarget(s){const t={colorAttachments:[]};if(s.colors)for(let e=0;e<s.colors.length;e++)t.colorAttachments[e]={texture:s.colors[e].texture,storeOp:"store"};if(t.colorAttachments.length===0&&!s.depth)throw new Error("RenderTargetCache: cannot build a render target with no color or depth attachment");return s.depth&&(t.depthStencilAttachment={texture:s.depth.texture,depthReadOnly:s.depthReadOnly}),new Xr(t)}_renderTargetKey(s){const t=[];if(s.colors)for(let e=0;e<s.colors.length;e++)t.push(s.colors[e].texture.uid);return s.depth&&t.push(`depth${s.depth.texture.uid}${s.depthReadOnly?"_ro":""}`),t.join("_")}};const Mt="depth24plus-stencil8",Ca=new Gt,Pa={target:null,flipY:!1,frame:null},us={},ds=[{texture:ue.EMPTY.source}],fs={texture:ue.EMPTY.source},Bt={target:null,viewport:new Gt,colorSource:null,depthSource:null};function ps(s,t,e){return e.x=Math.round(s.x*t),e.y=Math.round(s.y*t),e.width=Math.max(1,Math.round(s.width*t)),e.height=Math.max(1,Math.round(s.height*t)),e}var Sa=class{constructor(s){l(this,"_resources",[]);l(this,"_passes",[]);l(this,"_builder");l(this,"_renderTargetCache",new Ta);l(this,"_defaultCacheKey",{colors:[{texture:ue.EMPTY.source}],depth:{texture:ue.EMPTY.source}});l(this,"_defaultCacheKeyReadOnlyDepth",{colors:this._defaultCacheKey.colors,depth:this._defaultCacheKey.depth,depthReadOnly:!0});l(this,"_cameraTargets",new Map);l(this,"_sceneDrawTarget",null);l(this,"_camerasSeen",new Set);l(this,"_cameraTargetColors",new Set);l(this,"sceneColor");l(this,"sceneDepth");l(this,"sceneOutputs");l(this,"resolution",1);l(this,"_sceneOutputsByName",new Map);l(this,"_clearValueById",Object.create(null));l(this,"_sceneColorOptions");l(this,"defaultColor");l(this,"defaultDepth");l(this,"_lastColorUid",-1);l(this,"_lastDepthUid",-1);l(this,"_lastWidth",-1);l(this,"_lastHeight",-1);l(this,"_activePasses",[]);l(this,"_acquireAt",[]);l(this,"_releaseAt",[]);l(this,"_firstUseByResId",new Int32Array(0));l(this,"_lastUseByResId",new Int32Array(0));l(this,"_firstWriterByResId",new Int32Array(0));l(this,"_lastWriterByResId",new Int32Array(0));l(this,"_lastWrittenHandleByResId",[]);l(this,"_depthResolveByResId",[]);l(this,"_depthResolvedAtByResId",new Int32Array(0));l(this,"_resolveTick",0);l(this,"_limitsChecked",!1);l(this,"_resolveCandidates",[]);l(this,"_resolveStack",[]);l(this,"_savedBind");l(this,"_bindOptions",{target:null,clear:We.NONE,frame:void 0,flipY:!1});l(this,"_destroyed",!1);l(this,"globalTextureBindings");this.globalTextureBindings=s.globalTextureBindings,this.defaultColor=this.importColor(s.defaultColor),this.defaultDepth=this.importDepth(s.defaultDepth);const t=s.sceneColor;if(this.sceneColor=t?this.createColor(t):this.defaultColor,this.sceneDepth=s.sceneDepth?this.createDepth(s.sceneDepth):this.defaultDepth,this._sceneColorOptions=t??null,this.sceneOutputs=s.sceneOutputs??[],this.sceneOutputs.length>0){if(!t)throw new Error("RenderGraph: sceneOutputs need a sceneColor. The scene passes attach each output beside the scene colour, and the screen can't hold extra attachments, so give the graph a `sceneColor` and `sceneDepth`, as createDefaultGraph3D does whenever a pass requires an output.");for(const e of this.sceneOutputs){Zr(e);const i=this.createColor({width:t.width,height:t.height,antialias:t.antialias,format:e.format,scaleMode:e.format.includes("int")?"nearest":void 0,label:e.name});this._sceneOutputsByName.set(e.name,{output:e,color:i}),e.clearValue&&(this._clearValueById[i._id]=e.clearValue)}}this._builder=new wa(this)}get sceneIsLinear(){var t;const s=(t=this._sceneColorOptions)==null?void 0:t.format;return s!==void 0&&bs(s)}getSceneOutput(s){const t=this._sceneOutputsByName.get(s.name);if(!t)throw new Error(`RenderGraph.getSceneOutput: this graph doesn't attach '${s.name}'. List it in the pass's \`requiredOutputs\`, so the view attaches it. A custom graph builder forwards \`options.passes\` to createDefaultGraph3D, or gives the output to its RenderGraph's \`sceneOutputs\` option.`);return t.color}hasSceneOutput(s){const t=this._sceneOutputsByName.get(s.name);return t!==void 0&&Jr(t.output,s)}importColor(s){return this._importResource("color",s)}importDepth(s){return this._importResource("depth",s)}createColor(s={}){var e;const t=s.format??((e=this._sceneColorOptions)==null?void 0:e.format);return this._createTransient("color",this._describe("color",{...s,format:t}))}createDepth(s={}){return this._createTransient("depth",this._describe("depth",s))}_cameraTarget(s){if(!s.renderTexture)throw new Error("RenderGraph._cameraTarget: this camera has no renderTexture.");let t=this._cameraTargets.get(s);if(t)return t;const e={width:0,height:0,format:this._cameraTargetFormat(s),label:"cameraTarget"},i={width:0,height:0,format:Mt,label:"cameraTargetDepth"},r=n=>{const{frame:o,source:a}=s.renderTexture;return n.width=Math.max(1,Math.round(o.width*a.resolution)),n.height=Math.max(1,Math.round(o.height*a.resolution)),n};return t={color:this._createTransient("color",()=>(e.format=this._cameraTargetFormat(s),e.antialias=s.renderTexture.source.antialias,r(e))),depth:this._createTransient("depth",()=>(i.antialias=s.renderTexture.source.antialias,r(i))),texture:this._importResource("color",()=>s.renderTexture),draw:null},this._cameraTargetColors.add(t.color._id),this._cameraTargets.set(s,t),t}_cameraTargetFormat(s){return this.sceneIsLinear?this._sceneColorOptions.format:s.renderTexture.source.format}_drawTarget(s,t){const e=s!=null&&s.renderTexture?this._cameraTarget(s):null,i=this._resources[((e==null?void 0:e.color)??this.sceneColor)._id],r=this._resources[((e==null?void 0:e.depth)??this.sceneDepth)._id],n=this._liveSource(i,t),o=this._liveSource(r,t);let a=e?e.draw:this._sceneDrawTarget;if(a===null||a.colorSource!==n||a.depthSource!==o){n&&(ds[0].texture=n),o&&(fs.texture=o),us.colors=n?ds:void 0,us.depth=o?fs:void 0;const h=this._renderTargetCache.get(us);ds[0].texture=ue.EMPTY.source,fs.texture=ue.EMPTY.source,a===null?(a={target:h,viewport:new Gt,colorSource:n,depthSource:o},e?e.draw=a:this._sceneDrawTarget=a):(a.target=h,a.colorSource=n,a.depthSource=o)}const c=(i.kind==="transient"?i.texture:null)??(r.kind==="transient"?r.texture:null);return c?ps(c.frame,c.source.resolution,a.viewport):a.viewport.copyFrom(t.viewport),a}get passes(){const s=[];for(let t=0;t<this._passes.length;t++)s.push(this._passes[t].pass);return s}setViewportUvScale(s,t,e){const i=Yt.getOptimalSize(s,t);e.x=s/i.width,e.y=t/i.height}sceneViewport(s,t){const e=this._sceneColorOptions;return e?(t.x=0,t.y=0,this._contentSize(e,this.resolution,s,t)):t.copyFrom(s.viewport)}_contentSize(s,t,e,i){const r=e.defaultTarget.colorTexture.source.resolution,n=s.width??e.viewport.width/r,o=s.height??e.viewport.height/r;return i.width=Math.max(1,Math.round(n*t)),i.height=Math.max(1,Math.round(o*t)),i}_describe(s,t){const e=s==="depth",i=t.scaleMode??(e?"nearest":void 0),r=t.resolutionScale??1,n={width:0,height:0,format:Mt,autoGenerateMipmaps:t.autoGenerateMipmaps??!1,label:t.label??(e?"depthTransient":"colorTransient")};return i&&(n.scaleMode=i),t.antialias&&(n.antialias=!0),o=>{const a=typeof t.resolution=="number"?t.resolution:this.resolution;return this._contentSize(t,a*r,o,n),n.format=t.format??(e?Mt:o.defaultTarget.colorTexture.source.format??"bgra8unorm"),n}}addPass(s){const t={accesses:[],hasSideEffect:!1};this._passes.push({pass:s,record:t,dependsOn:[],isAnchored:!1,attachments:null,colorHandles:[],depthHandle:null,sampleAccesses:[],lastSampleSourceUids:[],cachedTarget:null,candidateTick:0,neededTick:0,copyCameras:[],finishedColors:[],depthResolves:[],resolvesColor:!1}),this._builder._beginPass(t,s.camera);try{s.setup(this._builder)}finally{this._builder._endPass()}return s}compile(){this._limitsChecked=!1;for(let i=0;i<this._passes.length;i++){const r=this._passes[i];r.dependsOn.length=0,r.isAnchored=r.record.hasSideEffect,r.attachments=null,r.colorHandles.length=0,r.depthHandle=null,r.sampleAccesses.length=0,r.lastSampleSourceUids.length=0,r.cachedTarget=null}const s=Object.create(null),t=Object.create(null);for(let i=0;i<this._passes.length;i++){const r=this._passes[i],n=r.record.accesses;let o=!1,a=!1;for(let h=0;h<n.length;h++){const u=n[h],d=u.handle._id;if(u.mode==="write_attachment"||u.mode==="produce"){const p=s[d]??(s[d]=[]),m=p[p.length-1];m&&m!==r&&!r.dependsOn.includes(m)&&r.dependsOn.push(m),p.push(r),(this._resources[d].kind==="imported"||this._cameraTargetColors.has(d))&&(r.isAnchored=!0)}else{for(let m=0;m<n.length;m++){const _=n[m];if(m!==h&&(_.mode==="write_attachment"||_.mode==="produce")&&_.handle._id===d)throw new Error(`RenderGraph.compile: pass "${r.pass.name}" both writes and reads (mode=${u.mode}) the same resource (id ${d}). A texture can only be one of (writable attachment) or (sampled / read-only) within a single pass.`)}const p=s[d];if(p)for(let m=0;m<p.length;m++){const _=p[m];_!==r&&!r.dependsOn.includes(_)&&r.dependsOn.push(_)}u.mode==="sample"&&(r.sampleAccesses.push(u),r.lastSampleSourceUids.push(-1),u.handle._kind==="depth"&&this._resources[d].kind==="transient"&&this._ensureDepthResolve(u.handle))}if(u.mode==="write_attachment")o=!0,u.handle._kind==="color"?r.colorHandles.push(u.handle):r.depthHandle=u.handle;else if(u.mode==="read_attachment")o=!0,r.depthHandle=u.handle,a=!0;else continue;this._resources[d].kind==="transient"&&(t[d]??(t[d]=r))}if(!o)continue;const c={};if(r.colorHandles.length>0){const h=[];for(let u=0;u<r.colorHandles.length;u++)h.push({texture:ue.EMPTY.source});c.colors=h}r.depthHandle!==null&&(c.depth={texture:ue.EMPTY.source},a&&(c.depthReadOnly=!0)),r.attachments=c}const e=this.globalTextureBindings.opaqueDepth.group;for(let i=0;i<this._passes.length;i++){const r=this._passes[i];for(let n=0;n<r.sampleAccesses.length;n++){const o=r.sampleAccesses[n],a=t[o.handle._id];if(o.binding.group===e&&a)throw new Error(`RenderGraph.compile: pass "${r.pass.name}" samples resource ${o.handle._id} through the view's global bind group, and pass "${a.pass.name}" attaches it. The global group stays bound while every pass draws, so a texture it holds cannot also be a render target. Sample it through a bind group the pass owns.`)}}}run(s){this.resolve(s),this.prepareCameras(s),this.execute(s)}resolve(s){var m,_;this._activePasses.length=0,this._limitsChecked||this._assertAttachmentLimits(s);const t=++this._resolveTick,e=this._resolveCandidates;e.length=0;for(let f=0;f<this._passes.length;f++){const x=this._passes[f];(((_=(m=x.pass).condition)==null?void 0:_.call(m,s))??!0)&&(x.candidateTick=t,e.push(x))}if(e.length===0)return;const i=this._resolveStack;i.length=0;for(let f=0;f<e.length;f++){const x=e[f];x.isAnchored&&(x.neededTick=t,i.push(x))}for(;i.length>0;){const f=i.pop().dependsOn;for(let x=0;x<f.length;x++){const g=f[x];g.candidateTick!==t||g.neededTick===t||(g.neededTick=t,i.push(g))}}for(let f=0;f<this._passes.length;f++){const x=this._passes[f];x.neededTick===t&&this._activePasses.push(x)}const r=this._activePasses.length;for(;this._acquireAt.length<r;)this._acquireAt.push([]),this._releaseAt.push([]);for(let f=0;f<r;f++)this._acquireAt[f].length=0,this._releaseAt[f].length=0,this._activePasses[f].copyCameras.length=0,this._activePasses[f].finishedColors.length=0,this._activePasses[f].depthResolves.length=0,this._activePasses[f].resolvesColor=!1;const n=this._resources.length;this._firstUseByResId.length<n&&(this._firstUseByResId=new Int32Array(n),this._lastUseByResId=new Int32Array(n),this._firstWriterByResId=new Int32Array(n),this._lastWriterByResId=new Int32Array(n),this._lastWrittenHandleByResId.length=n,this._depthResolvedAtByResId=new Int32Array(n));const o=this._firstUseByResId,a=this._lastUseByResId,c=this._firstWriterByResId,h=this._lastWriterByResId,u=this._lastWrittenHandleByResId,d=this._depthResolvedAtByResId;o.fill(-1,0,n),a.fill(-1,0,n),c.fill(-1,0,n),h.fill(-1,0,n),d.fill(-1,0,n);for(let f=0;f<r;f++){const x=this._activePasses[f].record.accesses;for(let g=0;g<x.length;g++){const v=x[g],b=v.handle._id,T=this._resources[b];if(T.kind==="transient"&&(o[b]===-1&&(o[b]=f),a[b]=f),v.mode==="write_attachment"||v.mode==="produce")c[b]===-1&&(c[b]=f),h[b]=f,T.type==="color"&&(u[b]=v.handle);else if(v.mode==="sample"&&v.handle._kind==="depth"&&T.kind==="transient"&&h[b]!==-1&&T.describe(s).antialias){const y=h[b],w=this._depthResolveByResId[b]._id;d[b]!==y&&(d[b]=y,this._activePasses[y].depthResolves.push(v.handle),o[w]===-1&&(o[w]=y)),a[w]=f}else v.mode==="sample"&&v.handle._kind==="color"&&T.kind==="transient"&&h[b]!==-1&&!this._activePasses[h[b]].resolvesColor&&T.describe(s).antialias&&(this._activePasses[h[b]].resolvesColor=!0)}}for(let f=0;f<n;f++){const x=o[f];x!==-1&&(this._acquireAt[x].push(f),this._releaseAt[a[f]].push(f));const g=h[f];g!==-1&&this._resources[f].type==="color"&&this._activePasses[g].finishedColors.push(u[f])}const p=this._camerasSeen;p.clear();for(let f=r-1;f>=0;f--){const x=this._activePasses[f],g=x.pass.camera;if(!(g!=null&&g.renderTexture)||p.has(g))continue;const v=this._cameraTarget(g);h[v.color._id]===f&&(p.add(g),x.copyCameras.push(g),x.finishedColors.push(v.texture))}}prepareCameras(s){Es(s.view3d.camera,s);for(let t=0;t<this._activePasses.length;t++){const e=this._activePasses[t].pass.camera;e&&(Qr(e,s),Es(e,s))}}execute(s){var h,u,d,p,m,_;this._maybeResetRenderTargetCache(s),this._prepareDefaultTarget(s);const t=s.renderer,e=t.renderPipes.view3d,i=this._savedBind=t.renderTarget.getBindState(this._savedBind),r=i.target,n=!!i.flipY,o=this._bindOptions,a=t.renderTarget.isFrontFaceInverted(s.defaultTarget,n),c=a!==(t.type===wt.WEBGL);s.defaultFrontFaceInverted=a;for(let f=0;f<this._activePasses.length;f++)(u=(h=this._activePasses[f].pass).prepare)==null||u.call(h,s);for(let f=0;f<this._activePasses.length;f++){const x=this._activePasses[f],{pass:g}=x,v=this._acquireAt[f];for(let B=0;B<v.length;B++){const V=this._resources[v[B]],A=V.describe(s),R=Yt.getOptimalTexture(A);A.label&&(R.source.label=A.label),V.texture=R}const{target:b,flipY:T,frame:y}=this._resolveTarget(x,f,s,c,n);if(b===s.defaultTarget)s.activeTarget!==b&&(o.target=r,o.clear=We.NONE,o.frame=$t(s.view3d.camera).frame,o.flipY=n,t.renderTarget.bind(o),s.activeTarget=b,s.activeViewport=s.viewport);else if(b!==null&&b!==s.activeTarget){const B=this._resolveClear(x,f);o.target=b,o.clear=B,o.frame=y??void 0,o.flipY=T,t.renderTarget.bind(o),(B&We.DEPTH)!==0&&x.depthHandle!==null&&x.depthHandle._id===this.sceneDepth._id&&(s.needsDepthClear=!1),s.activeTarget=b,y&&(s.activeViewport=ps(y,(((d=b.colorTexture)==null?void 0:d.source)??b.depthStencilTexture.source).resolution,Ca))}const w=x.sampleAccesses,S=x.lastSampleSourceUids;for(let B=0;B<w.length;B++){const V=w[B],A=V.binding;let R=V.handle;R._kind==="depth"&&this._depthResolvedAtByResId[R._id]!==-1&&(R=this._depthResolveByResId[R._id]);const L=this._bindResource(R,s);A.group.setResource(L,A.slot),A.styleSlot!==void 0&&A.group.setResource(L.style,A.styleSlot);const O=L,U=((p=O==null?void 0:O.source)==null?void 0:p.uid)??(O==null?void 0:O.uid)??-1;if(U!==S[B]&&(S[B]=U,t.type===wt.WEBGPU&&g.bit!==void 0)){const z=s.view3d._pipes;for(let N=0;N<z.length;N++)(_=(m=z[N]).invalidateBundleCaches)==null||_.call(m,g.bit)}}const P=b!==null&&g.camera&&g.camera!==s.view3d.camera?g.camera:null,I=P&&en(P,s,s.activeViewport,this.resolution);if(P===null)g.render(s);else if(I){const B=s.activeViewport;e.setViewport(I),s.activeViewport=I,g.render(s),s.activeViewport=B,e.setViewport(B)}const D=x.depthResolves;for(let B=0;B<D.length;B++)this._resolveDepth(x,D[B],b,e,s);let k=D.length>0;!k&&x.resolvesColor&&(e.resolveColor(),k=!0);const C=x.copyCameras;for(let B=0;B<C.length;B++){const V=C[B],A=V.renderTexture,R=this._drawTarget(V,s),L=A.source.format;this._cameraTargetFormat(V)===L?e.copyColor(R,A,s):(!k&&R.target.colorTexture.source.antialias&&(e.resolveColor(),k=!0),e.outputColor(R,A,s,bs(L)?null:s.view3d.toneMapping))}const M=x.finishedColors;for(let B=0;B<M.length;B++){const V=M[B],A=this.getTexture(V,s).source;!k&&A.antialias&&this._resources[V._id].kind==="transient"&&!this._cameraTargetColors.has(V._id)&&(e.resolveColor(),k=!0),A.autoGenerateMipmaps&&e.generateMips(V,s)}const F=this._releaseAt[f];for(let B=0;B<F.length;B++){const V=this._resources[F[B]];Yt.returnTexture(V.texture),V.texture=null}}t.renderTarget.bind(i),s.activeTarget=null,o.target=null,o.frame=void 0}unload(){var s,t;if(!this._destroyed)for(let e=0;e<this._passes.length;e++)(t=(s=this._passes[e].pass).unload)==null||t.call(s)}destroy(){var s,t;if(!this._destroyed){this._destroyed=!0,this._releaseTransients();for(let e=0;e<this._passes.length;e++)(t=(s=this._passes[e].pass).destroy)==null||t.call(s);this._renderTargetCache.destroy();for(let e=0;e<this._resources.length;e++){const i=this._resources[e];i.cachedTexture&&(i.cachedTexture.destroy(!1),i.cachedTexture=null),i.cachedDepthView&&(i.cachedDepthView.destroy(),i.cachedDepthView=null,i.cachedDepthViewSource=null)}this._resources=null,this._passes=null,this._activePasses=null,this._cameraTargets=null,this._cameraTargetColors=null,this._sceneDrawTarget=null}}_bindResource(s,t){var r;const e=this.getTexture(s,t).source;if(s._kind!=="depth")return e;const i=this._resources[s._id];return i.cachedDepthViewSource!==e&&((r=i.cachedDepthView)==null||r.destroy(),i.cachedDepthView=new tn(e,{aspect:"depth-only"}),i.cachedDepthViewSource=e),i.cachedDepthView}getTexture(s,t){var n;const e=this._resources[s._id];if(e.kind==="transient"){if(e.texture===null)throw new Error(`RenderGraph.getTexture: '${e.describe(t).label}' isn't alive here. A graph texture only exists inside the render of a pass that declared it, with b.read, b.sample or a write, so resolve it there and use it before render returns.`);return e.texture}const i=e.getter(t);if(i instanceof ue)return i;const r=i.source;return(!e.cachedTexture||e.cachedTexture.source!==r)&&((n=e.cachedTexture)==null||n.destroy(!1),e.cachedTexture=new ue({source:r})),e.cachedTexture}_assertAttachmentLimits(s){const t=s.renderer;for(let e=0;e<this._passes.length;e++){const i=this._passes[e];if(i.colorHandles.length<2)continue;const r=[];for(let n=0;n<i.colorHandles.length;n++){const o=this._resources[i.colorHandles[n]._id];r.push(o.kind==="transient"?o.describe(s):o.getter(s).source)}ba(i.pass.name,r,t)}this._limitsChecked=!0}_attachmentSource(s,t){if(s.kind==="imported")return s.getter(t).source;if(s.texture===null)throw new Error("RenderGraph._resolveTarget: a transient attachment has not been allocated");return s.texture.source}_liveSource(s,t){return s.kind==="transient"&&s.texture===null?null:this._attachmentSource(s,t)}_importResource(s,t){const e=this._resources.length;return this._resources.push({kind:"imported",type:s,getter:t,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:s,_id:e}}_ensureDepthResolve(s){const t=s._id;if(this._depthResolveByResId[t])return;const e=this._resources[t],i={width:0,height:0,format:Mt,scaleMode:"nearest"};this._depthResolveByResId[t]=this._createTransient("depth",r=>{const n=e.describe(r);return i.width=n.width,i.height=n.height,i.format=n.format,i.label??(i.label=`${n.label??"depthTransient"}Resolve`),i})}_resolveDepth(s,t,e,i,r){if(e===null||s.depthHandle===null||s.depthHandle._id!==t._id)throw new Error(`RenderGraph: pass "${s.pass.name}" is the last writer of a multisampled depth before a pass samples it, but doesn't attach it; a multisampled depth is resolved from the target that drew it.`);const{frame:n,source:o}=this.getTexture(t,r),a=this.getTexture(this._depthResolveByResId[t._id],r);Bt.target=e,ps(n,o.resolution,Bt.viewport),i.copyDepth(Bt,a,r),Bt.target=null}_createTransient(s,t){const e=this._resources.length;return this._resources.push({kind:"transient",type:s,describe:t,texture:null,cachedTexture:null,cachedDepthView:null,cachedDepthViewSource:null}),{_kind:s,_id:e}}_resolveTarget(s,t,e,i,r){const n=Pa,o=s.attachments;if(o===null)return n.target=null,n.flipY=r,n.frame=null,n;const a=s.colorHandles;let c=!1,h=null,u=r;if(o.colors)for(let d=0;d<a.length;d++){const p=a[d]._id,m=this._resources[p],_=this._attachmentSource(m,e);h===null&&m.kind==="transient"&&(h=m.texture.frame,u=this._cameraTargetColors.has(p)?r:i),o.colors[d].texture!==_&&(o.colors[d].texture=_,c=!0)}if(s.depthHandle!==null){const d=this._resources[s.depthHandle._id],p=this._attachmentSource(d,e);h===null&&d.kind==="transient"&&(h=d.texture.frame,u=i),o.depth.texture!==p&&(o.depth.texture=p,c=!0)}return n.flipY=u,(c||s.cachedTarget===null)&&(s.cachedTarget=this._renderTargetCache.get(o)),n.target=s.cachedTarget,o.colors&&n.target!==e.defaultTarget&&this._setColorAttachments(n.target,s,t),n.frame=h,n}_inputClamp(s,t,e){if(this._resources[s._id].kind!=="transient")throw new Error(`RenderGraph._inputClamp: resource ${s._id} is imported, not a transient`);const{frame:i,source:r}=this.getTexture(s,t),n=.5/r.pixelWidth,o=.5/r.pixelHeight;e[0]=n,e[1]=o,e[2]=i.width/r.pixelWidth-n,e[3]=i.height/r.pixelHeight-o}_invalidatePerPassTargets(){for(let s=0;s<this._passes.length;s++)this._passes[s].cachedTarget=null;for(const s of this._cameraTargets.values())s.draw=null;this._sceneDrawTarget=null}_prepareDefaultTarget(s){s.defaultTarget.ensureDepthStencilTexture();const t=s.defaultTarget.colorTexture.source,e=s.defaultTarget.depthStencilTexture.source,i=this._defaultCacheKey;i.colors[0].texture===t&&i.depth.texture===e||(i.colors[0].texture=t,i.depth.texture=e,this._renderTargetCache.addToCache(i,s.defaultTarget),this._renderTargetCache.addToCache(this._defaultCacheKeyReadOnlyDepth,s.defaultTarget))}_setColorAttachments(s,t,e){const i=s.colorAttachments,r=i.length>1;for(let n=0;n<i.length;n++){const o=i[n],a=t.colorHandles[n]._id,c=this._clearValueById[a];if(o.clearValue!==c&&(o.clearValue=c),r){const h=this._effectiveLoadOp(a,e);o.loadOp!==h&&(o.loadOp=h)}}}_resolveClear(s,t){const e=s.record.accesses;let i=!1,r=!1;for(let n=0;n<e.length;n++){const o=e[n];o.mode==="write_attachment"&&this._effectiveLoadOp(o.handle._id,t)==="clear"&&(o.handle._kind==="color"?i=!0:o.handle._kind==="depth"&&(r=!0))}return i&&r?We.ALL:i?We.COLOR:r?We.DEPTH:We.NONE}_effectiveLoadOp(s,t){return this._firstWriterByResId[s]!==t?"load":this._resources[s].kind==="transient"||s===this.defaultDepth._id?"clear":"load"}_maybeResetRenderTargetCache(s){var c;const t=s.defaultTarget.colorTexture.source,e=(c=s.defaultTarget.depthStencilTexture)==null?void 0:c.source,i=t.uid,r=e?e.uid:-1,n=this._lastColorUid!==-1&&i!==this._lastColorUid,o=this._lastDepthUid!==-1&&r!==this._lastDepthUid,a=this._lastWidth!==-1&&(t.pixelWidth!==this._lastWidth||t.pixelHeight!==this._lastHeight);(n||o||a)&&(this._renderTargetCache.reset(),this._invalidatePerPassTargets(),this._defaultCacheKey.colors[0].texture=ue.EMPTY.source,this._defaultCacheKey.depth.texture=ue.EMPTY.source),this._lastColorUid=i,this._lastDepthUid=r,this._lastWidth=t.pixelWidth,this._lastHeight=t.pixelHeight}_releaseTransients(){for(let s=0;s<this._passes.length;s++){const t=this._passes[s].sampleAccesses;for(let e=0;e<t.length;e++){const i=t[e];if(this._resources[i.handle._id].kind!=="transient")continue;const r=i.binding,n=i.handle._kind==="depth"?Li:ue.EMPTY.source;r.group.setResource(n,r.slot),r.styleSlot!==void 0&&r.group.setResource(ue.EMPTY.source.style,r.styleSlot)}}}};const Da={name:"background",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uCube:"texture_cube<f32>",uCubeSampler:"sampler"}}},ui={name:"backgroundGradient",attributes:{aPosition:"float32x3"},interStage:{vDir:"vec3<f32>"},bindings:{background:{uSkyColor:"vec3<f32>",uGroundColor:"vec3<f32>",uUp:"vec3<f32>"}}},lr=`#version 300 es

{{header}}

void main() {
  vDir = aPosition;

  mat4 view = uViewMatrix;
  view[3].xyz = vec3(0.0);

  vec4 clip = uProjectionMatrix * view * vec4(aPosition, 1.0);
  gl_Position = clip.xyww;
}
`,Ia={vertex:lr,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 sampleColor = texture(uCube, normalize(vDir));
  vec3 sampleLinear = decodeToLinear(sampleColor.rgb);
  vec3 finalColor = sampleLinear * uExposure;
  {{end}}
  fragColor = vec4(finalColor, sampleColor.a);
}
`},ka={vertex:lr,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  float t = dot(normalize(vDir), uUp) * 0.5 + 0.5;
  vec3 finalColor = mix(uGroundColor, uSkyColor, t) * uExposure;
  {{end}}
  fragColor = vec4(finalColor, 1.0);
}
`};function Ma(){const t=[],e=i=>{const r=[0,1,2,0,2,3];for(let n=0;n<r.length;n++){const o=i[r[n]];t.push(o[0],o[1],o[2])}};return e([[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]),e([[-1,-1,1],[-1,-1,-1],[-1,1,-1],[-1,1,1]]),e([[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]]),e([[-1,-1,1],[1,-1,1],[1,-1,-1],[-1,-1,-1]]),e([[-1,-1,1],[-1,1,1],[1,1,1],[1,-1,1]]),e([[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,-1]]),new ki({attributes:{aPosition:t}})}function Ba(){const s=new Oi;return s.depthTest=!1,s.depthMask=!1,s.culling=!1,s.blend=!1,s}const hr=`
@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;

  output.vDir = input.aPosition;

  var view = camera.uViewMatrix;
  view[3] = vec4<f32>(0.0, 0.0, 0.0, view[3].w);

  let clip = camera.uProjectionMatrix * view * vec4<f32>(input.aPosition, 1.0);
  output.position = vec4<f32>(clip.x, clip.y, clip.w, clip.w);

  return output;
}
`,Fa={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${hr}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let sample = textureSample(uCube, uCubeSampler, normalize(input.vDir));
  let sampleLinear = decodeToLinear(sample.rgb);
  var finalColor = sampleLinear * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, sample.a);
}
`,gl:Ia},Aa={bindGroups:[{name:"global",ubo:!0},"camera","background"],gpu:`
{{header}}
${hr}
@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let t = dot(normalize(input.vDir), background.uUp) * 0.5 + 0.5;
  var finalColor = mix(background.uGroundColor, background.uSkyColor, t) * global.uExposure;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, 1.0);
}
`,gl:ka};var Ra=class extends dt{constructor(t){super({renderer:t.renderer,name:"background",description:"Draws the View3D cubemap, hemisphere or colour background behind scene geometry.",bit:te.BACKGROUND,camera:t.camera,attachedOutputs:t.attachedOutputs});l(this,"_geometry");l(this,"_state");l(this,"_cubeBindGroup");l(this,"_skyColor",new Float32Array(3));l(this,"_groundColor",new Float32Array(3));l(this,"_up",new Float32Array(3));l(this,"_gradientUniforms");l(this,"_gradientBindGroup");l(this,"_shader",null);l(this,"_cachedToneBit",null);l(this,"_cachedBackgroundBit",null);l(this,"_cachedDecodeBit",null);l(this,"_destroyed",!1);this._geometry=Ma(),this._state=Ba(),this._cubeBindGroup=new Lt({uCube:St.source,uCubeSampler:St.source.style}),this._gradientUniforms=new Ni({uSkyColor:{value:this._skyColor,type:"vec3<f32>"},uGroundColor:{value:this._groundColor,type:"vec3<f32>"},uUp:{value:this._up,type:"vec3<f32>"}}),this._gradientBindGroup=new Lt({background:this._gradientUniforms})}setup(t){this._writeTarget(t)}condition(t){return t.view3d.background!==null}render(t){const{view3d:e}=t,i=e.background;if(i===null)return;let r,n,o,a=null;i instanceof yt?(r=Da,a=sn(!bs(i.source.format)),n=Fa,this._cubeBindGroup.setResource(i.source,"uCube"),this._cubeBindGroup.setResource(i.source.style,"uCubeSampler"),o=this._cubeBindGroup):(r=ui,n=Aa,typeof i=="number"?(qt(this._skyColor,0,lt.shared.setValue(i)),this._groundColor.set(this._skyColor),this._up.fill(0)):rn(i,this._skyColor,this._groundColor,this._up),o=this._gradientBindGroup);const c=e._toneMappingBit;if(this._shader&&(this._cachedToneBit!==c||this._cachedBackgroundBit!==r||this._cachedDecodeBit!==a)&&(this._shader.destroy(),this._shader=null),!this._shader){const h=[r];a&&h.push(a),c&&h.push(c),this._shader=this.pipe.renderer.material3d.compileViewShader(h,n),this._cachedToneBit=c,this._cachedBackgroundBit=r,this._cachedDecodeBit=a,r===ui&&(this._cubeBindGroup.setResource(St.source,"uCube"),this._cubeBindGroup.setResource(St.source.style,"uCubeSampler"))}this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=$t(this.camera??e.camera).bindGroup,this._shader.groups[2]=o,t.renderer.encoder.draw({geometry:this._geometry,shader:this._shader,state:this._state})}unload(){var t;(t=this._gradientUniforms.buffer)==null||t.unload()}destroy(){var t,e;this._destroyed||(this._destroyed=!0,(t=this._shader)==null||t.destroy(),this._shader=null,this._geometry.destroy(!0),this._cubeBindGroup.destroy(),this._gradientBindGroup.destroy(),(e=this._gradientUniforms.buffer)==null||e.destroy())}},jt=class extends dt{constructor(t){super(t);l(this,"uid",nn("passUid"));l(this,"_drawOptions");l(this,"_shadedPipes",null);const{sort:e,cache:i=e==="key"?"auto":"never"}=t;this._drawOptions={passBit:this.bit,mode:gt.SHADED,cameraData:null,cullFrustum:null,passUid:this.uid,sort:e,cacheable:i==="auto"},this._updatesViewKey=e==="key"}setup(t){this._writeTarget(t)}condition(t){const e=t.view3d._pipesByMode[gt.SHADED];for(let i=0;i<e.length;i++)if(e[i].hasDraws(this.bit))return!0;return!1}prepare(t){var r,n;const e=this._fillDrawOptions(t),i=this._shadedPipes??(this._shadedPipes=t.view3d._pipesByMode[gt.SHADED]);for(let o=0;o<i.length;o++)(n=(r=i[o]).prepare)==null||n.call(r,e,t)}render(t){const e=this._fillDrawOptions(t),i=t.view3d._pipesByMode[gt.SHADED];for(let r=0;r<i.length;r++)i[r].draw(e,t)}destroy(){var t;(t=this._shadedPipes)==null||t.forEach(e=>{var i;return(i=e.releasePass)==null?void 0:i.call(e,this.uid)}),this._shadedPipes=null}_fillDrawOptions(t){const e=this.camera??t.view3d.camera,i=this._drawOptions;return i.cameraData=$t(e),i.cullFrustum=e.cullFrustum,i}},Va=class extends jt{constructor(t){super({renderer:t.renderer,name:"blendedRefraction",description:"Draws distance-sorted refractive materials using opaque color and depth copies.",bit:te.BLENDED_REFRACTION,sort:"distance",camera:t.camera});l(this,"opaqueColorHandle");l(this,"opaqueDepthHandle");this.opaqueColorHandle=t.opaqueColorHandle,this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.writeColor(t.targetColor),t.readDepthAttachment(t.targetDepth),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor),t.sample(this.opaqueDepthHandle,t.globalTextureBindings.opaqueDepth)}},Ea=class extends dt{constructor(t){super({renderer:t.renderer,name:"copyDepth",description:"Copies opaque depth into a texture for later screen-space sampling.",bit:te.NONE,camera:t.camera});l(this,"opaqueDepthHandle");this.opaqueDepthHandle=t.opaqueDepthHandle}setup(t){t.read(t.targetDepth),t.produce(this.opaqueDepthHandle)}render(t){const e=t.view3d._graph;this.pipe.copyDepth(e._drawTarget(this.camera,t),e.getTexture(this.opaqueDepthHandle,t),t)}},La=class extends dt{constructor(t){super({renderer:t.renderer,name:"copyOpaque",description:"Copies opaque color for transmission and refraction passes to sample.",bit:te.NONE,camera:t.camera});l(this,"opaqueColorHandle");l(this,"_backBufferWarned",!1);this.opaqueColorHandle=t.opaqueColorHandle}setup(t){t.read(t.targetColor),t.produce(this.opaqueColorHandle)}render(t){if(!this.camera&&!this._backBufferWarned){this._backBufferWarned=!0;const i=this.pipe.renderer;i.type===wt.WEBGL&&!i.backBuffer.useBackBuffer&&Se(`pixijs-3d-copy-opaque-backbuffer-${i.uid}`,"[@pixi/3d] Glass is drawing with useBackBuffer off, so a View3D drawn straight to an opaque canvas refracts nothing. Pass useBackBuffer: true when you create the Application or renderer.")}const e=t.view3d._graph;this.pipe.copyColor(e._drawTarget(this.camera,t),e.getTexture(this.opaqueColorHandle,t),t)}},Oa=class extends dt{constructor(s){super({renderer:s.renderer,name:"depthClear",description:"Clears this View3D depth region before scene geometry renders.",bit:te.NONE,camera:s.camera,attachedOutputs:s.attachedOutputs})}setup(s){this._writeTarget(s)}render(s){if(!this.camera){if(!s.needsDepthClear)return;s.needsDepthClear=!1}this.pipe.clearDepth(s)}},Na=class extends jt{constructor(s){super({renderer:s.renderer,name:"opaque",description:"Draws opaque scene geometry into scene color and depth.",bit:te.OPAQUE,sort:"key",camera:s.camera,attachedOutputs:s.attachedOutputs})}},za=class extends jt{constructor(t){super({renderer:t.renderer,name:"transmission",description:"Draws transmissive materials using the opaque scene color behind them.",bit:te.TRANSMISSION,sort:"key",camera:t.camera,attachedOutputs:t.attachedOutputs});l(this,"opaqueColorHandle");this.opaqueColorHandle=t.opaqueColorHandle}setup(t){super.setup(t),t.sample(this.opaqueColorHandle,t.globalTextureBindings.opaqueColor)}},Ua=class extends jt{constructor(s){super({renderer:s.renderer,name:"transparent",description:"Draws distance-sorted transparent scene geometry after opaque and refractive content.",bit:te.TRANSPARENT,sort:"distance",camera:s.camera,attachedOutputs:s.attachedOutputs})}};const Ha={name:"envSourceCube",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let maxMip = f32(textureNumLevels(uEnvironmentTexture) - 1u);
  return textureSampleLevel(uEnvironmentTexture, uSampler, dir, roughness * maxMip).rgb;
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return textureLod(uEnvironmentTexture, dir, roughness * uEnvironmentMaxMipLevel).rgb;
}
`}},di={name:"envSourceDefault",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  return vec3<f32>(0.0);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  return vec3(0.0);
}
`}},qa={name:"envSourceHemisphere",gpu:{header:`
fn sampleEnvironment(dir: vec3<f32>, roughness: f32) -> vec3<f32> {
  let t = dot(dir, global.uHemisphereUp) * 0.5 + 0.5;
  return mix(global.uHemisphereGround, global.uHemisphereSky, t);
}
`},gl:{header:`
vec3 sampleEnvironment(vec3 dir, float roughness) {
  float t = dot(dir, uHemisphereUp) * 0.5 + 0.5;
  return mix(uHemisphereGround, uHemisphereSky, t);
}
`}},Ga={name:"exp2Fog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogD = global.uFogParams.z * input.vFogDepth;
  let fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogD = uFogParams.z * vFogDepth;
  float fogFactor = 1.0 - exp(-fogD * fogD);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},$a={name:"exponentialFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = 1.0 - exp(-global.uFogParams.z * input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = 1.0 - exp(-uFogParams.z * vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},Wa={name:"linearFog",interStage:{vFogDepth:"f32"},gpu:{vertex:{afterTransform:`
  output.vFogDepth = -(camera.uViewMatrix * worldPosition).z;
`},fragment:{end:`
  let fogFactor = smoothstep(global.uFogParams.x, global.uFogParams.y, input.vFogDepth);
  finalColor = mix(finalColor, global.uFogColor, fogFactor);
`}},gl:{vertex:{afterTransform:`
  vFogDepth = -(uViewMatrix * worldPosition).z;
`},fragment:{end:`
  float fogFactor = smoothstep(uFogParams.x, uFogParams.y, vFogDepth);
  finalColor = mix(finalColor, uFogColor, fogFactor);
`}}},fi=24;function ja(s,t,e){t.set(s.cameraData.viewProjection.elements,e),t[e+16]=s.bias,t[e+17]=s.normalBias,t[e+18]=s.mapSize,t[e+19]=s.cascadeCount;const i=s.splits;t[e+20]=(i==null?void 0:i[0])??1e30,t[e+21]=(i==null?void 0:i[1])??1e30,t[e+22]=(i==null?void 0:i[2])??1e30,t[e+23]=(i==null?void 0:i[3])??1e30}var Ka=class{constructor(){l(this,"data",new Float32Array(on*fi));l(this,"_count",0)}get count(){return this._count}reset(){this._count=0}add(s){ja(s,this.data,this._count*fi),this._count++}};const Ya=new Set(["r8unorm","rg8unorm","rgba8unorm","rgba8unorm-srgb","bgra8unorm","rgb10a2unorm","r16float","rg16float","rgba16float","rg11b10ufloat"]);function Xa(s,t){return t==="rgba8unorm"&&s.type===wt.WEBGL?!1:Ya.has(t)}var at=class ur{constructor(t,e){l(this,"origin");l(this,"direction");l(this,"type","ray");this.origin=t!==void 0?t:new Z,this.direction=e!==void 0?e:new Z(0,0,-1)}set(t,e){return this.origin.copyFrom(t),this.direction.copyFrom(e),this}copyFrom(t){return this.origin.copyFrom(t.origin),this.direction.copyFrom(t.direction),this}copyTo(t){return t.origin.copyFrom(this.origin),t.direction.copyFrom(this.direction),t}clone(){return new ur().copyFrom(this)}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}at(t,e){return e||(e=new Z),e.x=this.origin.x+this.direction.x*t,e.y=this.origin.y+this.direction.y*t,e.z=this.origin.z+this.direction.z*t,e}closestPointToPoint(t,e){e||(e=new Z);const i=t.x-this.origin.x,r=t.y-this.origin.y,n=t.z-this.origin.z,o=i*this.direction.x+r*this.direction.y+n*this.direction.z;return o<0?e.copyFrom(this.origin):e.copyFrom(this.origin).addScaledVector(this.direction,o)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=t.x-this.origin.x,i=t.y-this.origin.y,r=t.z-this.origin.z,n=e*this.direction.x+i*this.direction.y+r*this.direction.z;if(n<0)return this.origin.distanceToSquared(t);const o=this.origin.x+this.direction.x*n,a=this.origin.y+this.direction.y*n,c=this.origin.z+this.direction.z*n,h=o-t.x,u=a-t.y,d=c-t.z;return h*h+u*u+d*d}intersectSphere(t,e){const i=this.intersectSphereT(t);return i===-1?null:this.at(i,e)}intersectSphereT(t){if(t.radius<0)return-1;const e=t.center.x-this.origin.x,i=t.center.y-this.origin.y,r=t.center.z-this.origin.z,n=e*this.direction.x+i*this.direction.y+r*this.direction.z,o=e*e+i*i+r*r-n*n,a=t.radius*t.radius;if(o>a)return-1;const c=Math.sqrt(a-o),h=n-c,u=n+c;return u<0?-1:h<0?u:h}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}intersectPlane(t,e){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?(e||(e=new Z),e.copyFrom(this.origin)):null;const r=-t.distanceToPoint(this.origin)/i;return r<0?null:this.at(r,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0?!0:t.normal.dot(this.direction)*e<0}intersectBox(t,e){const i=this.intersectBoxT(t);return i===-1?null:this.at(i,e)}intersectsBox(t){return this.intersectBoxT(t)!==-1}applyMatrix4(t,e=this){return e!==this&&e.copyFrom(this),e.origin.applyAffineMatrix4(t),e.direction.transformDirection(t),e}intersectBoxT(t){const e=1/this.direction.x,i=1/this.direction.y,r=1/this.direction.z,n=this.origin;let o,a,c,h,u,d;return e>=0?(o=(t.min.x-n.x)*e,a=(t.max.x-n.x)*e):(o=(t.max.x-n.x)*e,a=(t.min.x-n.x)*e),i>=0?(c=(t.min.y-n.y)*i,h=(t.max.y-n.y)*i):(c=(t.max.y-n.y)*i,h=(t.min.y-n.y)*i),o>h||c>a||((c>o||Number.isNaN(o))&&(o=c),(h<a||Number.isNaN(a))&&(a=h),r>=0?(u=(t.min.z-n.z)*r,d=(t.max.z-n.z)*r):(u=(t.max.z-n.z)*r,d=(t.min.z-n.z)*r),o>d||u>a)||((u>o||Number.isNaN(o))&&(o=u),(d<a||Number.isNaN(a))&&(a=d),a<0)?-1:o>=0?o:a}toString(){return`[@pixi/3d/math:Ray origin=(${this.origin.x}, ${this.origin.y}, ${this.origin.z}) direction=(${this.direction.x}, ${this.direction.y}, ${this.direction.z})]`}},Kt=class dr{constructor(t=0,e=0){l(this,"x",0);l(this,"y",0);this.x=t,this.y=e}static get shared(){return ms.x=0,ms.y=0,ms}set(t=0,e=t){return this.x=t,this.y=e,this}copyFrom(t){return this.x=t.x,this.y=t.y,this}copyTo(t){return t.set(this.x,this.y),t}equals(t){return t.x===this.x&&t.y===this.y}clone(){return new dr(this.x,this.y)}toString(){return`[@pixi/3d/math:Vector2 x=${this.x} y=${this.y}]`}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}add(t,e=this){return e.x=this.x+t.x,e.y=this.y+t.y,e}subtract(t,e=this){return e.x=this.x-t.x,e.y=this.y-t.y,e}multiply(t,e=this){return e.x=this.x*t.x,e.y=this.y*t.y,e}multiplyScalar(t,e=this){return e.x=this.x*t,e.y=this.y*t,e}divide(t,e=this){return e.x=this.x/t.x,e.y=this.y/t.y,e}divideScalar(t,e=this){return this.multiplyScalar(1/t,e)}addScaledVector(t,e,i=this){return i.x=this.x+t.x*e,i.y=this.y+t.y*e,i}negate(t=this){return t.x=-this.x,t.y=-this.y,t}min(t,e=this){return e.x=Math.min(this.x,t.x),e.y=Math.min(this.y,t.y),e}max(t,e=this){return e.x=Math.max(this.x,t.x),e.y=Math.max(this.y,t.y),e}clamp(t,e,i=this){return i.x=Ls(this.x,t.x,e.x),i.y=Ls(this.y,t.y,e.y),i}normalize(t=this){const e=1/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return t.x=this.x*e,t.y=this.y*e,t}setLength(t,e=this){const i=t/(Math.sqrt(this.x*this.x+this.y*this.y)||1);return e.x=this.x*i,e.y=this.y*i,e}magnitude(){return Math.sqrt(this.x*this.x+this.y*this.y)}magnitudeSquared(){return this.x*this.x+this.y*this.y}distanceTo(t){const e=this.x-t.x,i=this.y-t.y;return Math.sqrt(e*e+i*i)}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}dot(t){return this.x*t.x+this.y*t.y}angle(){return Math.atan2(this.y,this.x)}cross(t){return this.x*t.y-this.y*t.x}applyMatrix3(t,e=this){const i=this.x,r=this.y,n=t.elements;return e.x=n[0]*i+n[3]*r+n[6],e.y=n[1]*i+n[4]*r+n[7],e}rotate(t,e=this){const i=Math.cos(t),r=Math.sin(t),n=this.x,o=this.y;return e.x=n*i-o*r,e.y=n*r+o*i,e}rotateAround(t,e,i=this){const r=Math.cos(e),n=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return i.x=o*r-a*n+t.x,i.y=o*n+a*r+t.y,i}};const ms=new Kt;function fr(){return{point:new Z,normal:new Z,uv:new Kt,distance:-1,triangleIndex:-1}}function xt(){return{target:null,node:null,point:new Z,localPoint:new Z,normal:new Z,uv:new Kt,distance:-1,triangleIndex:-1}}function Za(s,t){t.target=s.target,t.node=s.node,t.point.copyFrom(s.point),t.localPoint.copyFrom(s.localPoint),t.normal.copyFrom(s.normal),t.uv.copyFrom(s.uv),t.distance=s.distance,t.triangleIndex=s.triangleIndex}const Ja=64,pi=1e-7;function Is(s,t){return(!s.stride||s.stride===t)&&!s.offset}function Qa(s,t,e,i=1/0){return pr(s,t,i,null,e)}function ec(s,t,e,i){return e.count=0,pr(s,t,i,e,null),e.count}function tc(s,t,e,i,r){const n=e.data,o=n[i*4],a=n[i*4+1],c=n[i*4+2],h=n[i*4+3],u=t.attributes.aPosition.buffer.data,d=t.indexBuffer?t.indexBuffer.data:null,p=d?d[a*3]:a*3,m=d?d[a*3+1]:a*3+1,_=d?d[a*3+2]:a*3+2,f=u[p*3],x=u[p*3+1],g=u[p*3+2],v=u[m*3]-f,b=u[m*3+1]-x,T=u[m*3+2]-g,y=u[_*3]-f,w=u[_*3+1]-x,S=u[_*3+2]-g,P=b*S-T*w,I=T*y-v*S,D=v*w-b*y,k=Math.sqrt(P*P+I*I+D*D);k>0?r.normal.set(P/k,I/k,D/k):r.normal.set(0,0,0);const C=s.origin,M=s.direction;r.point.set(C.x+M.x*o,C.y+M.y*o,C.z+M.z*o),r.distance=o,r.triangleIndex=a;const F=t.attributes.aUV,B=F&&Is(F,8)?F.buffer.data:null;if(B instanceof Float32Array){const V=1-c-h;r.uv.x=B[p*2]*V+B[m*2]*c+B[_*2]*h,r.uv.y=B[p*2+1]*V+B[m*2+1]*c+B[_*2+1]*h}else r.uv.x=c,r.uv.y=h}function pr(s,t,e,i,r){if(t.topology!=="triangle-list")return-1;const n=t.bounds3D,o=s.intersectBoxT(n);if(o===-1||o>=e&&!n.containsPoint(s.origin))return-1;const a=t.attributes.aPosition;if(!a||!Is(a,12))return-1;const c=a.buffer.data;if(!(c instanceof Float32Array))return-1;const h=t.indexBuffer,u=h?h.data:null,d=t.dynamic&&t.indexCount>0?t.indexCount:1/0,p=Math.floor(u?Math.min(u.length,d)/3:c.length/9),m=s.origin.x,_=s.origin.y,f=s.origin.z,x=s.direction.x,g=s.direction.y,v=s.direction.z;let b=e,T=-1,y=0,w=0,S=0,P=0,I=0;const D=!t.dynamic&&p>=Ja?t.bvh:null;if(D){if(i!==null)return D._raycastAll(s,e,i),-1;b=D.raycast(s,e),T=D.triangle,y=D.u,w=D.v}else for(let R=0;R<p;R++){const L=u?u[R*3]:R*3,O=u?u[R*3+1]:R*3+1,U=u?u[R*3+2]:R*3+2,z=c[L*3],N=c[L*3+1],W=c[L*3+2],K=c[O*3],ie=c[O*3+1],le=c[O*3+2],he=c[U*3],Y=c[U*3+1],J=c[U*3+2],X=K-z,E=ie-N,j=le-W,H=he-z,Q=Y-N,ee=J-W,re=g*ee-v*Q,q=v*H-x*ee,G=x*Q-g*H,se=X*re+E*q+j*G;if(se>-1e-7&&se<pi)continue;const ne=1/se,ae=m-z,ge=_-N,we=f-W,Ae=ne*(ae*re+ge*q+we*G);if(!(Ae>=0&&Ae<=1))continue;const Ge=ge*j-we*E,$e=we*X-ae*j,As=ae*E-ge*X,Ct=ne*(x*Ge+g*$e+v*As);if(!(Ct>=0&&Ae+Ct<=1))continue;const Pt=ne*(H*Ge+Q*$e+ee*As);if(Pt>=pi&&Pt<b){if(i!==null){i.push(Pt,R,Ae,Ct);continue}b=Pt,T=R,y=Ae,w=Ct,S=E*ee-j*Q,P=j*H-X*ee,I=X*Q-E*H}}if(T<0)return-1;const k=r,C=u?u[T*3]:T*3,M=u?u[T*3+1]:T*3+1,F=u?u[T*3+2]:T*3+2;if(D){const R=c[C*3],L=c[C*3+1],O=c[C*3+2],U=c[M*3]-R,z=c[M*3+1]-L,N=c[M*3+2]-O,W=c[F*3]-R,K=c[F*3+1]-L,ie=c[F*3+2]-O;S=z*ie-N*K,P=N*W-U*ie,I=U*K-z*W}const B=Math.sqrt(S*S+P*P+I*I);B>0?k.normal.set(S/B,P/B,I/B):k.normal.set(0,0,0),k.point.set(m+x*b,_+g*b,f+v*b),k.distance=b,k.triangleIndex=T;const V=t.attributes.aUV,A=V&&Is(V,8)?V.buffer.data:null;if(A instanceof Float32Array){const R=1-y-w;k.uv.x=A[C*2]*R+A[M*2]*y+A[F*2]*w,k.uv.y=A[C*2+1]*R+A[M*2+1]*y+A[F*2+1]*w}else k.uv.x=y,k.uv.y=w;return b}function sc(s){const t=s instanceof Fe?s.bounds3D:s;if(t instanceof be){const{min:e,max:i}=t,r=Math.max(e.x*e.x,i.x*i.x),n=Math.max(e.y*e.y,i.y*i.y),o=Math.max(e.z*e.z,i.z*i.z);return r+n+o}if(t instanceof Be){const e=t.center,i=Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z)+Math.max(t.radius,0);return i*i}return t.boundingRadiusSq}function ic(s,t,e,i=1/0){if(t instanceof be){const r=s.intersectBoxT(t);return r===-1?-1:(s.at(r,e.point),e.distance=r,e.normal.set(0,0,0),e.uv.x=0,e.uv.y=0,e.triangleIndex=-1,r)}if(t instanceof Be){const r=s.intersectSphereT(t);return r===-1?-1:(s.at(r,e.point),e.distance=r,e.normal.set(0,0,0),e.uv.x=0,e.uv.y=0,e.triangleIndex=-1,r)}return t instanceof Fe?Qa(s,t,e,i):t.raycast(s,e)}const ve={};function Ee(s){const t=s;let e=t._pick3D;return e===void 0&&(e=t._pick3D={token:ve,hit:xt(),hasHit:!1,target:null,currentTarget:null},Object.defineProperties(t,mr)),e}const mr={hit3D:{configurable:!0,get(){const s=Ee(this);return s.token===this.nativeEvent&&s.hasHit?s.hit:null}},target3D:{configurable:!0,get(){const s=Ee(this);return s.token===this.nativeEvent?s.target:null}},currentTarget3D:{configurable:!0,get(){const s=Ee(this);return s.token===this.nativeEvent?s.currentTarget:null}}};Object.defineProperties(gn.prototype,mr);const gr=["pointerdown","pointerup","pointermove","pointerupoutside","pointerout","pointerover","pointertap","click","tap","rightclick","contextmenu","mousedown","mouseup","mousemove","mouseupoutside","rightdown","rightup","rightupoutside","touchstart","touchmove","touchend","touchendoutside"],rc=new Set(["pointerupoutside","mouseupoutside","rightupoutside","touchendoutside"]),mi=200,nc=6e4,_r=Object.create(null);for(const s of[...gr,"mouseover","mouseout","wheel"])s.endsWith("outside")||(_r[s]={onKey:"on"+s,captureKey:s+"capture"});function xe(s,t,e){const i=s,r=s._events[t];if(r)if("fn"in r)r.once&&i.removeListener(t,r.fn,void 0,!0),r.fn.call(r.context,e);else for(let n=0,o=r.length;n<o&&!e.propagationImmediatelyStopped;n++)r[n].once&&i.removeListener(t,r[n].fn,void 0,!0),r[n].fn.call(r[n].context,e)}let oc=0;const ac=1,gi=2,gs=3;function Ie(s,t){return s[t]}let ks=!1;Ri.register({clear:()=>{ks=!1}});function _s(s){if(s.length===0)return null;let t=s[0];for(let e=1;e<s.length&&s[e].parent===t;e++)t=s[e];return t}var cc=class{constructor(s){l(this,"_view");l(this,"_interactiveList",[]);l(this,"enableGlobalMoveEvents",!0);l(this,"_dynamicPickCount",0);l(this,"_clipVolumeCount",0);l(this,"_currentPick3D",null);l(this,"_hitAreaShape",null);l(this,"_hitAreaProxy",{contains:(s,t)=>{const e=this._hitAreaShape;return e!==null&&!e.contains(s,t)?(this._currentPick3D=null,!1):this._containsPoint(s,t)}});l(this,"_pointerRecords",new Map);l(this,"_recordPool",[]);l(this,"_pathPool",[]);l(this,"_clickHistories",new Map);l(this,"_clickHistoryPool",[]);l(this,"_movePickToken",ve);l(this,"_movePick3D",null);l(this,"_stoppedMouseOverToken",ve);l(this,"_stoppedMouseOutToken",ve);l(this,"_cursorFallback");l(this,"_lastHit",xt());l(this,"_raycastHit",xt());l(this,"_scratchWorldRay",new at);l(this,"_scratchGlobal",new Kt);l(this,"_scratchLocalRay",new at);l(this,"_scratchNormalMatrix",new me);l(this,"_scratchWorldPoint",new Z);l(this,"_scratchHit",fr());l(this,"_scratchClipRay",new at);l(this,"_scratchClipPoint",new Z);this._view=s,s.eventMode="static";for(const t of gr)s.on(t,e=>this._dispatch3DEvent(t,e));s.on("mouseover",t=>{t.nativeEvent===this._stoppedMouseOverToken&&this._stopViewPropagation(t)}),s.on("mouseout",t=>{t.nativeEvent===this._stoppedMouseOutToken&&this._stopViewPropagation(t)}),s.on("wheel",t=>this._forwardToPick(t,"wheel",this._currentPick3D)),s.on("globalpointermove",t=>this._dispatchGlobalMove(t))}destroy(){for(const[t,e]of this._pointerRecords)this._freePointerRecord(t,e);this._clickHistories=null,this._clickHistoryPool=null,this._recordPool=null,this._pathPool=null;const s=this._interactiveList;for(let t=0;t<s.length;t++)s[t]._pickIndex=-1;s.length=0,this._currentPick3D=null,this._hitAreaShape=null,this._movePick3D=null,this._movePickToken=ve,this._stoppedMouseOverToken=ve,this._stoppedMouseOutToken=ve,this._clipVolumeCount=0}get _cursor(){var s;return((s=this._currentPick3D)==null?void 0:s.cursor)??this._cursorFallback}set _cursor(s){this._cursorFallback=s}_containsPoint(s,t){if(!ks&&Zt.defaultEventMode!==void 0&&(ks=!0,Zt.defaultEventMode!=="passive"&&fe(`The renderer eventMode default ('${Zt.defaultEventMode}') applies only to 2D containers; 3D nodes default to 'passive'. Set eventMode per node or group.`)),!this._inViewRect(s,t))return this._currentPick3D=null,!1;const e=this._view;return e.worldTransform.apply(this._scratchGlobal.set(s,t),this._scratchGlobal),e.screenToRay(this._scratchGlobal,this._scratchWorldRay,!0),this._currentPick3D=this._pickWithWorldRay(this._scratchWorldRay,this._lastHit)?this._lastHit.target:null,!0}_inViewRect(s,t){const e=this._view,i=e.width,r=e.height,n=(s+e.anchor.x*i)/i,o=(t+e.anchor.y*r)/r;return n>=0&&n<=1&&o>=0&&o<=1}_raycast(s,t){const e=this._view,i=e.worldTransform.applyInverse(s,this._scratchGlobal);if(!this._inViewRect(i.x,i.y))return null;e.screenToRay(s,this._scratchWorldRay,!0);const r=t??this._raycastHit;return this._pickWithWorldRay(this._scratchWorldRay,r)?(t||(this._raycastHit=xt()),r):null}_addInteractive(s){s._pickIndex===-1&&(s._pickIndex=this._interactiveList.push(s)-1,s._eventMode==="dynamic"&&this._changeDynamicCount(1))}_removeInteractive(s,t=s._eventMode==="dynamic"){const e=s._pickIndex;if(e===-1)return;const i=this._interactiveList,r=i.pop();r!==s&&(i[e]=r,r._pickIndex=e),s._pickIndex=-1,this._clearPickState(s),t&&this._changeDynamicCount(-1)}_changeDynamicCount(s){this._dynamicPickCount+=s;const t=this._dynamicPickCount>0?"dynamic":"static",e=this._view.eventMode;(e==="static"||e==="dynamic")&&e!==t&&(this._view.eventMode=t)}_clearPickState(s){this._currentPick3D===s&&(this._currentPick3D=null),this._movePick3D===s&&(this._movePick3D=null)}_pickWithWorldRay(s,t){const e=this._interactiveList,i=s.origin.x,r=s.origin.y,n=s.origin.z,o=s.direction.x,a=s.direction.y,c=s.direction.z,h=this._clipVolumeCount>0?++oc:0;let u=1/0,d=null,p=null,m=!1;for(let _=0;_<e.length;_++){const f=e[_],x=f._hitVolumeResolved??f._getDefaultHitVolume();if(!x||f._worldVisible===0)continue;const g=f.worldTransform.elements,v=g[12]-i,b=g[13]-r,T=g[14]-n,y=Math.min(u,Math.max(v*o+b*a+T*c,0)),w=v-o*y,S=b-a*y,P=T-c*y;if(w*w+S*S+P*P>sc(x)*f._getWorldScaleSq()||h!==0&&!this._passesClipPrefilter(f,s,h))continue;const I=this._toLocalRay(s,f._getInverseWorldTransform());if(ic(this._scratchLocalRay,x,this._scratchHit,u*I)<0)continue;this._scratchHit.point.applyAffineMatrix4(f.worldTransform,this._scratchWorldPoint);const D=this._scratchWorldPoint.x-i,k=this._scratchWorldPoint.y-r,C=this._scratchWorldPoint.z-n,M=Math.sqrt(D*D+k*k+C*C);if(M>=u)continue;const F=this._resolvePickTarget(f,this._scratchWorldPoint);F&&(u=M,d=F,p=f,m=this._scratchHit.triangleIndex!==-1,t.point.copyFrom(this._scratchWorldPoint),t.localPoint.copyFrom(this._scratchHit.point),t.normal.copyFrom(this._scratchHit.normal),t.uv.copyFrom(this._scratchHit.uv),t.triangleIndex=this._scratchHit.triangleIndex)}return d?(m?(p._getInverseWorldTransform().transpose(this._scratchNormalMatrix),t.normal.transformDirection(this._scratchNormalMatrix)):t.normal.set(0,0,0),t.target=d,t.node=p,t.distance=u,!0):!1}_toLocalRay(s,t){const e=this._scratchLocalRay;s.origin.applyAffineMatrix4(t,e.origin);const i=s.direction,r=t.elements,n=r[0]*i.x+r[4]*i.y+r[8]*i.z,o=r[1]*i.x+r[5]*i.y+r[9]*i.z,a=r[2]*i.x+r[6]*i.y+r[10]*i.z,c=Math.sqrt(n*n+o*o+a*a)||1,h=1/c;return e.direction.x=n*h,e.direction.y=o*h,e.direction.z=a*h,c}_resolvePickTarget(s,t=null){const e=t!==null&&this._clipVolumeCount>0;let i=s.isInteractive()?s:null,r=s.parent;for(;r;){if(!r._interactiveChildren||r._eventMode==="none"||e&&r._hitVolumeInput!==null&&!this._clipContains(r,t))return null;i===null&&r.isInteractive()&&(i=r),r=r.parent}return i}_passesClipPrefilter(s,t,e){let i=s.parent;for(;i;){const r=i._hitVolumeInput!==null?i._hitVolumeResolved:null;if(r!==null){if(i._clipRayStamp!==e){i._clipRayStamp=e;const n=t.applyMatrix4(i._getInverseWorldTransform(),this._scratchClipRay);r instanceof be?i._clipRayHit=n.intersectBoxT(r)!==-1:r instanceof Be?i._clipRayHit=n.intersectSphereT(r)!==-1:r instanceof Fe?i._clipRayHit=n.intersectBoxT(r.bounds3D)!==-1:i._clipRayHit=!0}if(!i._clipRayHit)return!1}i=i.parent}return!0}_clipContains(s,t){const e=s._hitVolumeResolved;if(e===null)return!0;const i=t.applyAffineMatrix4(s._getInverseWorldTransform(),this._scratchClipPoint);return e instanceof be||e instanceof Be?e.containsPoint(i):e instanceof Fe?e.bounds3D.containsPoint(i):e.containsPoint===void 0||e.containsPoint(i)}_dispatch3DEvent(s,t){if((t.propagationStopped||t.propagationImmediatelyStopped)&&!rc.has(s)){this._stopViewPropagation(t);return}switch(s){case"pointerout":{const e=this._pointerRecords.get(t.pointerId);let i=!1;if(this._stoppedMouseOutToken=ve,e){e.lastEventTime=t.timeStamp;const r=e.overPath?_s(e.overPath):null;if(e.overPath&&(this._releasePath(e.overPath),e.overPath=null),this._writeFields(t,r,null),r){const n=t.pointerType==="mouse"||t.pointerType==="pen";i=this._emit3DChain(t,"pointerout",r),n&&this._emit3DChain(t,"mouseout",r)&&(this._stoppedMouseOutToken=t.nativeEvent),this._emitEnterLeaveWalk(t,r,null,!1,n)}e.heldPressCount===0&&this._freePointerRecord(t.pointerId,e)}else this._writeFields(t,null,null);this._currentPick3D=null,i&&this._stopViewPropagation(t);return}case"pointerover":{const e=this._currentPick3D;if(this._stoppedMouseOverToken=ve,!e){this._writeFields(t,null,null);return}const i=this._getPointerRecord(t.pointerId,t.timeStamp),r=t.pointerType==="mouse"||t.pointerType==="pen";this._writeFields(t,e,e);const n=this._emit3DChain(t,"pointerover",e);r&&this._emit3DChain(t,"mouseover",e)&&(this._stoppedMouseOverToken=t.nativeEvent),this._emitEnterLeaveWalk(t,e,null,!0,r),i.overPath&&this._releasePath(i.overPath),i.overPath=this._capturePath(e),n&&this._stopViewPropagation(t);return}case"pointerdown":{const e=this._currentPick3D,i=this._getPointerRecord(t.pointerId,t.timeStamp),r=t.button??0,n=i.pressPathByButton[r];n?this._releasePath(n):i.heldPressCount++,i.pressPathByButton[r]=e?this._capturePath(e):this._acquirePath(),i.clickToken=ve,this._forwardToPick(t,s,e);return}case"pointermove":{const e=this._currentPick3D;this._movePickToken=t.nativeEvent,this._movePick3D=e;let i=this._pointerRecords.get(t.pointerId);if(!i&&e&&(i=this._getPointerRecord(t.pointerId,t.timeStamp)),i){i.lastEventTime=t.timeStamp;const r=i.overPath?_s(i.overPath):null;if(r!==e){const n=t.pointerType==="mouse"||t.pointerType==="pen";r&&(this._writeFields(t,r,e),this._emit3DChain(t,"pointerout",r),n&&this._emit3DChain(t,"mouseout",r),this._isInChain(r,e)||this._emitEnterLeaveWalk(t,r,e,!1,n)),e&&(this._writeFields(t,e,e),this._emit3DChain(t,"pointerover",e),n&&this._emit3DChain(t,"mouseover",e),(!r||!this._isInChain(e,r))&&this._emitEnterLeaveWalk(t,e,r,!0,n)),i.overPath&&this._releasePath(i.overPath),i.overPath=e?this._capturePath(e):null}}this._forwardToPick(t,s,e);return}case"pointerup":{const e=this._currentPick3D,i=e?this._capturePath(e):null;let r=!1;this._writeFields(t,e,e),e&&(r=this._emit3DChain(t,s,e,i)),this._reconcileRelease(t,i,!0),i&&this._releasePath(i),r&&this._stopViewPropagation(t);return}case"pointerupoutside":this._writeFields(t,null,null),this._reconcileRelease(t,null,!1);return;case"mouseupoutside":case"rightupoutside":case"touchendoutside":return;case"click":case"rightclick":case"tap":case"pointertap":{const e=this._pointerRecords.get(t.pointerId);if(e&&e.clickToken===t.nativeEvent){const i=e.clickTarget3D;if(this._writeFields(t,i,this._currentPick3D),!i)return;const r=t.detail;t.detail=e.clickDetail;let n;try{n=this._emit3DChain(t,s,i)}finally{t.detail=r}n&&this._stopViewPropagation(t);return}this._forwardToPick(t,s,this._currentPick3D);return}case"mousedown":case"rightdown":case"touchstart":case"mousemove":case"touchmove":case"mouseup":case"rightup":case"touchend":this._forwardToPick(t,s,this._currentPick3D);return;case"contextmenu":this._forwardToPick(t,s,this._currentPick3D);return}}_forwardToPick(s,t,e){this._writeFields(s,e,e),e&&this._emit3DChain(s,t,e)&&this._stopViewPropagation(s)}_reconcileRelease(s,t,e){const i=this._pointerRecords.get(s.pointerId);i&&(i.lastEventTime=s.timeStamp);const r=s.button??0,n=i?i.pressPathByButton[r]:null;if(!i||!n)return;const o=_s(n);i.pressPathByButton[r]=null,i.heldPressCount--,this._releasePath(n);let a=o;o&&(t===null||!t.includes(o))&&(a=this._emitUpOutsideWalk(s,o,t)),e?(i.clickTarget3D=a,i.clickDetail=a?this._countClick(s.pointerId,r,a):0,i.clickToken=s.nativeEvent):i.heldPressCount===0&&this._freePointerRecord(s.pointerId,i)}_emitUpOutsideWalk(s,t,e){var v,b;const i=s.pointerType;let r=null,n="";i==="touch"?(r="touchendoutside",n="ontouchendoutside"):(i==="mouse"||i==="pen")&&(r=s.button===2?"rightupoutside":"mouseupoutside",n=s.button===2?"onrightupoutside":"onmouseupoutside");const o=Ee(s),a=s,c=a.type,h=s.target,u=s.currentTarget,d=o.target,p=o.currentTarget,m=s.path,_=s.eventPhase,f=s.propagationStopped,x=s.propagationImmediatelyStopped;s.propagationStopped=!1,s.propagationImmediatelyStopped=!1,s.eventPhase=gs,s.target=t,o.target=t;let g=t;try{for(;g&&(e===null||!e.includes(g));)g.isInteractive()&&(s.currentTarget=g,o.currentTarget=g,a.type="pointerupoutside",(v=Ie(g,"onpointerupoutside"))==null||v.call(g,s),xe(g,"pointerupoutside",s),r&&(a.type=r,(b=Ie(g,n))==null||b.call(g,s),xe(g,r,s))),g=g.parent}finally{a.type=c,s.target=h,s.currentTarget=u,o.target=d,o.currentTarget=p,s.path=m,s.eventPhase=_,s.propagationStopped=f,s.propagationImmediatelyStopped=x}return g}_isInChain(s,t){let e=t;for(;e;){if(e===s)return!0;e=e.parent}return!1}_countClick(s,t,e){const i=performance.now();let r=this._clickHistories.get(s);r||(this._sweepClickHistories(i),r=this._clickHistoryPool.pop()??{byButton:[],lastClickTime:0},this._clickHistories.set(s,r)),r.lastClickTime=i;let n=r.byButton[t];return n||(n=r.byButton[t]={clickCount:0,target:null,timeStamp:0}),n.target===e&&i-n.timeStamp<mi?n.clickCount++:n.clickCount=1,n.target=e,n.timeStamp=i,n.clickCount}_sweepClickHistories(s){for(const[t,e]of this._clickHistories)if(s-e.lastClickTime>=mi){const i=e.byButton;for(let r=0;r<i.length;r++){const n=i[r];n&&(n.clickCount=0,n.target=null,n.timeStamp=0)}this._clickHistoryPool.push(e),this._clickHistories.delete(t)}}_stopViewPropagation(s){s.propagationStopped=!0,s.propagationImmediatelyStopped=!0}_getPointerRecord(s,t){let e=this._pointerRecords.get(s);return e||(this._sweepStaleRecords(t),e=this._recordPool.pop()??{pressPathByButton:[],heldPressCount:0,overPath:null,lastEventTime:0,clickTarget3D:null,clickDetail:0,clickToken:ve},this._pointerRecords.set(s,e)),e.lastEventTime=t,e}_sweepStaleRecords(s){for(const[t,e]of this._pointerRecords)s-e.lastEventTime>=nc&&this._freePointerRecord(t,e)}_freePointerRecord(s,t){this._pointerRecords.delete(s);const e=t.pressPathByButton;for(let i=0;i<e.length;i++){const r=e[i];r&&(this._releasePath(r),e[i]=null)}t.heldPressCount=0,t.overPath&&(this._releasePath(t.overPath),t.overPath=null),t.clickTarget3D=null,t.clickDetail=0,t.clickToken=ve,this._recordPool.push(t)}_acquirePath(){return this._pathPool.pop()??[]}_releasePath(s){s.length=0,this._pathPool.push(s)}_capturePath(s){const t=this._acquirePath();let e=s;for(;e;)t.push(e),e=e.parent;return t.reverse(),t}_writeFields(s,t,e){const i=Ee(s);e!==null&&Za(this._lastHit,i.hit),i.hasHit=e!==null,i.target=t,i.token=s.nativeEvent}_emit3DChain(s,t,e,i){var b,T;const r=Ee(s),n=s,o=n.type,a=s.target,c=s.currentTarget,h=r.currentTarget,u=s.path,d=s.eventPhase,p=s.propagationStopped,m=s.propagationImmediatelyStopped;s.propagationStopped=!1,s.propagationImmediatelyStopped=!1,n.type=t,s.target=e;const{onKey:_,captureKey:f}=_r[t],x=i==null,g=i??this._capturePath(e);s.path=g;let v=!1;try{s.eventPhase=ac;for(let y=0,w=g.length-1;y<w;y++){const S=g[y];if(S.isInteractive()&&(s.currentTarget=S,r.currentTarget=S,xe(S,f,s),s.propagationStopped||s.propagationImmediatelyStopped)){v=!0;break}}if(!v&&e.isInteractive()&&(s.eventPhase=gi,s.currentTarget=e,r.currentTarget=e,(b=Ie(e,_))==null||b.call(e,s),xe(e,f,s),xe(e,t,s),(s.propagationStopped||s.propagationImmediatelyStopped)&&(v=!0)),!v){s.eventPhase=gs;for(let y=g.length-2;y>=0;y--){const w=g[y];if(w.isInteractive()&&(s.currentTarget=w,r.currentTarget=w,(T=Ie(w,_))==null||T.call(w,s),xe(w,t,s),s.propagationStopped||s.propagationImmediatelyStopped)){v=!0;break}}}}finally{x&&this._releasePath(g),n.type=o,s.target=a,s.currentTarget=c,r.currentTarget=h,s.path=u,s.eventPhase=d,s.propagationStopped=p,s.propagationImmediatelyStopped=m}return v}_emitEnterLeaveWalk(s,t,e,i,r){var S,P;const n=i?"pointerenter":"pointerleave",o=i?"pointerentercapture":"pointerleavecapture",a=i?"onpointerenter":"onpointerleave",c=i?"mouseenter":"mouseleave",h=i?"mouseentercapture":"mouseleavecapture",u=i?"onmouseenter":"onmouseleave",d=Ee(s),p=s,m=p.type,_=s.target,f=s.currentTarget,x=s.path,g=s.eventPhase,v=s.propagationStopped,b=s.propagationImmediatelyStopped,T=d.target,y=d.currentTarget;s.propagationStopped=!1,s.propagationImmediatelyStopped=!1,s.eventPhase=gi;let w=t;try{for(;w&&(i?w!==e:!this._isInChain(w,e));)w.isInteractive()&&(d.target=w,d.currentTarget=w,s.target=w,s.currentTarget=w,p.type=n,(S=Ie(w,a))==null||S.call(w,s),xe(w,o,s),xe(w,n,s),r&&(p.type=c,(P=Ie(w,u))==null||P.call(w,s),xe(w,h,s),xe(w,c,s))),w=w.parent}finally{d.target=T,d.currentTarget=y,p.type=m,s.target=_,s.currentTarget=f,s.path=x,s.eventPhase=g,s.propagationStopped=v,s.propagationImmediatelyStopped=b}}_dispatchGlobalMove(s){var _,f;if(!this.enableGlobalMoveEvents)return;const t=this._interactiveList;if(t.length===0)return;const e=this._movePickToken===s.nativeEvent?this._movePick3D:null;this._writeFields(s,e,e);const i=Ee(s),r=s.pointerType;let n=null,o="";r==="touch"?(n="globaltouchmove",o="onglobaltouchmove"):(r==="mouse"||r==="pen")&&(n="globalmousemove",o="onglobalmousemove");const a=s,c=a.type,h=s.currentTarget,u=i.currentTarget,d=s.eventPhase,p=s.propagationStopped,m=s.propagationImmediatelyStopped;s.propagationStopped=!1,s.propagationImmediatelyStopped=!1,s.eventPhase=gs;try{for(let x=0;x<t.length;x++){const g=t[x],v=g._events;v.globalpointermove===void 0&&!g.onglobalpointermove&&(n===null||v[n]===void 0&&!Ie(g,o))||g.isInteractive()&&g._worldVisible!==0&&this._resolvePickTarget(g)&&(s.currentTarget=g,i.currentTarget=g,a.type="globalpointermove",(_=Ie(g,"onglobalpointermove"))==null||_.call(g,s),xe(g,"globalpointermove",s),n&&(a.type=n,(f=Ie(g,o))==null||f.call(g,s),xe(g,n,s)))}}finally{a.type=c,s.currentTarget=h,i.currentTarget=u,s.eventPhase=d,s.propagationStopped=p,s.propagationImmediatelyStopped=m}}};function _t(s){let t=!1,e=s.parent;for(;e;){const i=e._eventMode;if(i==="none"||!e._interactiveChildren)return 0;(i==="static"||i==="dynamic")&&(t=!0),e=e.parent}return t?2:1}function Ms(s,t,e){const i=s.children;for(let r=0;r<i.length;r++){const n=i[r],o=n._eventMode;if(o==="none")continue;const a=o==="static"||o==="dynamic";(a||o==="auto"||e&&n._hasPickVolume())&&t._addInteractive(n),n._interactiveChildren&&Ms(n,t,e||a)}}function Bs(s,t){const e=s.children;for(let i=0;i<e.length;i++){const r=e[i];r._pickIndex!==-1&&t._removeInteractive(r),r._eventMode!=="none"&&r._interactiveChildren&&Bs(r,t)}}function xr(s,t){const e=s.children;for(let i=0;i<e.length;i++){const r=e[i],n=r._eventMode;n!=="none"&&(n==="static"||n==="dynamic"||(n!=="auto"&&r._hasPickVolume()&&t._addInteractive(r),r._interactiveChildren&&xr(r,t)))}}function vr(s,t){const e=s.children;for(let i=0;i<e.length;i++){const r=e[i],n=r._eventMode;n!=="none"&&(n==="static"||n==="dynamic"||(n!=="auto"&&r._pickIndex!==-1&&t._removeInteractive(r),r._interactiveChildren&&vr(r,t)))}}const lc={onclick:null,oncontextmenu:null,onmousedown:null,onmouseenter:null,onmouseleave:null,onmousemove:null,onglobalmousemove:null,onmouseout:null,onmouseover:null,onmouseup:null,onmouseupoutside:null,onpointercancel:null,onpointerdown:null,onpointerenter:null,onpointerleave:null,onpointermove:null,onglobalpointermove:null,onpointerout:null,onpointerover:null,onpointertap:null,onpointerup:null,onpointerupoutside:null,onrightclick:null,onrightdown:null,onrightup:null,onrightupoutside:null,ontap:null,ontouchcancel:null,ontouchend:null,ontouchendoutside:null,ontouchmove:null,onglobaltouchmove:null,ontouchstart:null,onwheel:null,_eventMode:void 0,get eventMode(){return this._eventMode??"passive"},set eventMode(s){const t=this._eventMode??"passive";if(this._eventMode=s,!this._view3d||s===t)return;const e=this._view3d.events,i=t==="dynamic";let r=-1,n=!1;s!=="none"&&(this._isPickCandidate()||this._hasPickVolume())&&(r=_t(this),r!==0&&(n=this._isPickCandidate()||r===2));const o=this._pickIndex!==-1;n!==o?n?e._addInteractive(this):e._removeInteractive(this,i):o&&i!==(s==="dynamic")&&e._changeDynamicCount(s==="dynamic"?1:-1);const a=t==="static"||t==="dynamic",c=s==="static"||s==="dynamic",h=t==="none"||!this._interactiveChildren,u=s==="none"||!this._interactiveChildren;a===c&&h===u||h&&u||this.children.length===0||(r===-1&&(r=_t(this)),r!==0&&(u?Bs(this,e):h?Ms(this,e,c||r===2):r!==2&&(c?xr(this,e):vr(this,e))))},get interactive(){return this.isInteractive()},set interactive(s){this.eventMode=s?"static":"passive"},isInteractive(){return this._eventMode==="static"||this._eventMode==="dynamic"},_isPickCandidate(){return this._eventMode==="static"||this._eventMode==="dynamic"||this._eventMode==="auto"},_pickIndex:-1,_hasPickVolume(){return this._hitVolumeInput!==null||this._getDefaultHitVolume()!==null},_interactiveChildren:!0,get interactiveChildren(){return this._interactiveChildren},set interactiveChildren(s){const t=this._interactiveChildren;if(this._interactiveChildren=s,!this._view3d||s===t||this.children.length===0||this._eventMode==="none")return;const e=_t(this);if(e===0)return;const i=this._view3d.events;s?Ms(this,i,this.isInteractive()||e===2):Bs(this,i)},cursor:null,_hitVolumeInput:null,_hitVolumeResolved:null,_clipRayStamp:0,_clipRayHit:!1,get hitVolume(){return this._hitVolumeInput},set hitVolume(s){const t=this._hitVolumeInput!==null;this._hitVolumeInput=s,this._hitVolumeResolved=Ui(this,s),this._view3d&&(t!==(s!==null)&&(this._view3d.events._clipVolumeCount+=s!==null?1:-1),!(this._eventMode!==void 0&&this._eventMode!=="passive")&&(this._hasPickVolume()&&_t(this)===2?this._view3d.events._addInteractive(this):this._view3d.events._removeInteractive(this)))},_getDefaultHitVolume(){return null},_invWorldTransform:null,_invWorldTransformId:-1,_worldScaleSq:0,_worldScaleSqId:-1,_getInverseWorldTransform(){return this._invWorldTransform===null&&(this._invWorldTransform=new me,this._invWorldTransformId=-1),this._invWorldTransformId!==this._worldTransformId&&(this._invWorldTransform.getInverse(this.worldTransform),this._invWorldTransformId=this._worldTransformId),this._invWorldTransform},_getWorldScaleSq(){return this._worldScaleSqId!==this._worldTransformId&&(this._worldScaleSq=this.worldTransform.getMaxSingularValueSq(),this._worldScaleSqId=this._worldTransformId),this._worldScaleSq}};var hc=class{constructor(){l(this,"count",0);l(this,"data",new Float64Array(64))}push(s,t,e,i){const r=this.count++*4;if(r+4>this.data.length){const n=new Float64Array(this.data.length*2);n.set(this.data),this.data=n}this.data[r]=s,this.data[r+1]=t,this.data[r+2]=e,this.data[r+3]=i}};const uc=-1,Ut=new at,rt=fr(),_i=new hc,dc=new me;function fc(s,t,e,i,r){const n=(i==null?void 0:i.layers)??uc,o=i==null?void 0:i.filter;let a=(i==null?void 0:i.maxDistance)??1/0;const c=t.origin.x,h=t.origin.y,u=t.origin.z,d=t.direction.x,p=t.direction.y,m=t.direction.z,_=s._meshPipe.meshes.items;let f=0;for(let x=0;x<_.length;x++){const g=_[x];if(g._worldVisible===0||(g.layers&n)===0||g.billboardMode!=="none")continue;const v=g.geometry,b=g.boundingSphere;if(b.radius>=0){const P=v.boundsSphere.radius*Math.sqrt(g._getWorldScaleSq()),I=b.center.x-c,D=b.center.y-h,k=b.center.z-u,C=I*d+D*p+k*m;if(C+P<0||C-P>=a||I*I+D*D+k*k-C*C>P*P)continue}const T=g.worldTransform.determinant();if(T===0||o!==void 0&&!o(g))continue;const y=pc(t,g._getInverseWorldTransform()),w=ec(Ut,v,_i,a*y);if(w===0)continue;const S=mc(g,T);for(let P=0;P<w;P++)tc(Ut,v,_i,P,rt),gc(e[f]??(e[f]=xt()),g,t,rt.distance/y,S),f++}return _c(e,f),f}function pc(s,t){s.origin.applyAffineMatrix4(t,Ut.origin);const e=s.direction,i=t.elements,r=i[0]*e.x+i[4]*e.y+i[8]*e.z,n=i[1]*e.x+i[5]*e.y+i[9]*e.z,o=i[2]*e.x+i[6]*e.y+i[10]*e.z,a=Math.sqrt(r*r+n*n+o*o)||1;return Ut.direction.set(r/a,n/a,o/a),a}function mc(s,t){const e=s._getInverseWorldTransform().transpose(dc);return t<0?e.multiplyScalar(-1):e}function gc(s,t,e,i,r){s.target=t,s.node=t,s.distance=i,e.at(i,s.point),s.localPoint.copyFrom(rt.point),rt.normal.transformDirection(r,s.normal),s.uv.copyFrom(rt.uv),s.triangleIndex=rt.triangleIndex}function _c(s,t){for(let e=1;e<t;e++){const i=s[e];let r=e-1;for(;r>=0&&s[r].distance>i.distance;)s[r+1]=s[r],r--;s[r+1]=i}}const xc={containsPoint(s){return this.events._containsPoint(s.x,s.y)},get cursor(){return this.events._cursor},set cursor(s){this.events._cursor=s},get hitArea(){return this.events._hitAreaShape!==null?this.events._hitAreaProxy:null},set hitArea(s){s!==this.events._hitAreaProxy&&(this.events._hitAreaShape=s??null)},raycast(s,t){return this.events._raycast(s,t)},raycastAll(s,t,e){return fc(this,s,t,e)}},vc={name:"effectFxh",attributes:{aPosition:"float32x2"},interStage:{vUv:"vec2<f32>"},bindings:{fxh:{uFxTexel:"vec4<f32>",uFxInputClamp:"vec4<f32>",uFxInput2Clamp:"vec4<f32>"}},gpu:{header:`
fn linearDepth(d: f32) -> f32 {
  return camera.uProjectionMatrix[3].z / (d + camera.uProjectionMatrix[2].z);
}
fn projectionScale() -> vec2<f32> {
  return vec2<f32>(camera.uProjectionMatrix[0].x, -camera.uProjectionMatrix[1].y);
}
fn projectionShift() -> vec2<f32> {
  let shift = camera.uProjectionMatrix[2].xy;
  return vec2<f32>(shift.x, -shift.y);
}
fn texel() -> vec2<f32> {
  return fxh.uFxTexel.xy;
}
fn viewTexel() -> vec2<f32> {
  return fxh.uFxTexel.xy * fxh.uFxTexel.w;
}
fn fxInputUv(uv: vec2<f32>, clampRect: vec4<f32>) -> vec2<f32> {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`},gl:{header:`
float linearDepth(float d) {
  return uProjectionMatrix[3].z / (d * 2.0 - 1.0 + uProjectionMatrix[2].z);
}
vec2 projectionScale() {
  return vec2(uProjectionMatrix[0].x, uProjectionMatrix[1].y);
}
vec2 projectionShift() {
  return uProjectionMatrix[2].xy;
}
vec2 texel() {
  return uFxTexel.xy;
}
vec2 viewTexel() {
  return uFxTexel.xy * uFxTexel.w;
}
vec2 fxInputUv(vec2 uv, vec4 clampRect) {
  return clamp(uv * (clampRect.xy + clampRect.zw), clampRect.xy, clampRect.zw);
}
`}},yc={name:"effectColorRead",bindings:{fx:{uTexture:"texture_2d<f32>",uTextureSampler:"sampler"}},gpu:{header:`
fn sampleColor(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), 0.0);
}
fn sampleColorLod(uv: vec2<f32>, lod: f32) -> vec4<f32> {
  return textureSampleLevel(uTexture, uTextureSampler, fxInputUv(uv, fxh.uFxInputClamp), lod);
}
fn inputTexel() -> vec2<f32> {
  return 1.0 / (vec2<f32>(textureDimensions(uTexture, 0)) * (fxh.uFxInputClamp.xy + fxh.uFxInputClamp.zw));
}
`},gl:{header:`
vec4 sampleColor(vec2 uv) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), 0.0);
}
vec4 sampleColorLod(vec2 uv, float lod) {
  return textureLod(uTexture, fxInputUv(uv, uFxInputClamp), lod);
}
vec2 inputTexel() {
  return 1.0 / (vec2(textureSize(uTexture, 0)) * (uFxInputClamp.xy + uFxInputClamp.zw));
}
`}},bc={name:"effectColor2Read",bindings:{fx:{uTexture2:"texture_2d<f32>",uTexture2Sampler:"sampler"}},gpu:{header:`
fn sampleColor2(uv: vec2<f32>) -> vec4<f32> {
  return textureSampleLevel(uTexture2, uTexture2Sampler, fxInputUv(uv, fxh.uFxInput2Clamp), 0.0);
}
`},gl:{header:`
vec4 sampleColor2(vec2 uv) {
  return textureLod(uTexture2, fxInputUv(uv, uFxInput2Clamp), 0.0);
}
`}},wc={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_depth_2d"}},gpu:{header:`
fn fxDepthContent() -> vec2<f32> {
  return round(camera.uViewportUVScale * vec2<f32>(textureDimensions(uFxDepthTexture, 0)));
}
fn depthTexel() -> vec2<f32> {
  return 1.0 / fxDepthContent();
}
fn sampleDepth(uv: vec2<f32>) -> f32 {
  let content = fxDepthContent();
  let coord = min(vec2<i32>(clamp(uv, vec2<f32>(0.0), vec2<f32>(1.0)) * content), vec2<i32>(content) - 1);
  return textureLoad(uFxDepthTexture, coord, 0);
}
fn viewPos(uv: vec2<f32>) -> vec3<f32> {
  let lz = linearDepth(sampleDepth(uv));
  let shifted = uv * 2.0 - 1.0 + projectionShift();
  return vec3<f32>(shifted * lz / projectionScale(), -lz);
}
`}},Tc={name:"effectDepthRead",bindings:{fx:{uFxDepthTexture:"texture_2d<f32>"}},gl:{header:`
vec2 fxDepthContent() {
  return round(uViewportUVScale * vec2(textureSize(uFxDepthTexture, 0)));
}
vec2 depthTexel() {
  return 1.0 / fxDepthContent();
}
float sampleDepth(vec2 uv) {
  vec2 content = fxDepthContent();
  ivec2 coord = min(ivec2(clamp(uv, 0.0, 1.0) * content), ivec2(content) - 1);
  return texelFetch(uFxDepthTexture, coord, 0).r;
}
vec3 viewPos(vec2 uv) {
  float lz = linearDepth(sampleDepth(uv));
  vec2 shifted = uv * 2.0 - 1.0 + projectionShift();
  return vec3(shifted * lz / projectionScale(), -lz);
}
`}},Cc={bindGroups:[{name:"global",ubo:!0},"camera","fx","fxh"],gpu:`
{{header}}

@vertex
fn mainVertex(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = vec4<f32>(input.aPosition, 0.0, 1.0);
  let uv = input.aPosition * 0.5 + 0.5;
  output.vUv = vec2<f32>(uv.x, mix(uv.y, 1.0 - uv.y, fxh.uFxTexel.z));
  return output;
}

@fragment
fn mainFragment(input: FragmentInput) -> @location(0) vec4<f32> {
  let fxColor = effect(input.vUv);
  var finalColor = fxColor.rgb;
  {{fragmentEnd}}
  return vec4<f32>(finalColor, fxColor.a);
}
`,gl:{vertex:`#version 300 es

{{header}}

void main() {
  vec2 uv = aPosition * 0.5 + 0.5;
  vUv = vec2(uv.x, mix(uv.y, 1.0 - uv.y, uFxTexel.z));
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,fragment:`#version 300 es

{{header}}

out vec4 fragColor;

void main() {
  vec4 fxColor = effect(vUv);
  vec3 finalColor = fxColor.rgb;
  {{end}}
  fragColor = vec4(finalColor, fxColor.a);
}
`}},Pc={gpu:"fn effect(uv: vec2<f32>) -> vec4<f32> { return sampleColor(uv); }",gl:"vec4 effect(vec2 uv) { return sampleColor(uv); }"},xi=new WeakMap;let Sc=0;function Dc(s,t){let e=xi.get(s);if(e)return e;const i=Object.create(null);if(t)for(const r in t.uniformStructures)i[r]=t.uniformStructures[r].type;return e={name:`effectFragment:${Sc++}`,bindings:{fx:i},gpu:{header:s.gpu},gl:{header:s.gl}},xi.set(s,e),e}function Ic(s,t){const e={};s!==null&&Object.keys(s.uniformStructures).length>0&&(e.fx=s),t.color&&(e.uTexture=ue.WHITE.source,e.uTextureSampler=new Os({scaleMode:"linear",addressMode:"clamp-to-edge"})),t.color2&&(e.uTexture2=ue.WHITE.source,e.uTexture2Sampler=new Os({scaleMode:"linear",addressMode:"clamp-to-edge"})),t.depth&&(e.uFxDepthTexture=Li);const i=new Lt(e);return{group:i,color:t.color?{group:i,slot:"uTexture"}:null,color2:t.color2?{group:i,slot:"uTexture2"}:null,depth:t.depth?{group:i,slot:"uFxDepthTexture"}:null}}const vi=[0,0,1,1];var yr=class extends dt{constructor(t){super({renderer:t.renderer,name:t.label??"fullscreen",bit:te.NONE});l(this,"_fragment");l(this,"_uniforms");l(this,"_reads");l(this,"_writes");l(this,"_extraBits");l(this,"_isWebGL");l(this,"_state");l(this,"_fxBindGroup");l(this,"_fxhBindGroup");l(this,"_fxhUniforms");l(this,"_colorBinding");l(this,"_color2Binding");l(this,"_depthBinding");l(this,"_shader",null);l(this,"_destroyed",!1);this._fragment=t.fragment,this._uniforms=t.uniforms??null,this._reads=t.reads??{},this._writes=t.writes,this._extraBits=t.extraBits??[],this._isWebGL="gl"in t.renderer;const e=new Oi;e.depthTest=!1,e.depthMask=!1,e.culling=!1,e.blend=this._writes===null||t.blendMode!==void 0,this._writes!==null&&t.blendMode&&(e.blendMode=t.blendMode),this._state=e;const i=Ic(this._uniforms,this._reads);this._fxBindGroup=i.group,this._colorBinding=i.color,this._color2Binding=i.color2,this._depthBinding=i.depth,this._fxhUniforms=new Ni({uFxTexel:{value:new Float32Array(4),type:"vec4<f32>"},uFxInputClamp:{value:new Float32Array(vi),type:"vec4<f32>"},uFxInput2Clamp:{value:new Float32Array(vi),type:"vec4<f32>"}}),this._fxhBindGroup=new Lt({fxh:this._fxhUniforms})}setup(t){this._reads.color&&t.sample(this._reads.color,this._colorBinding),this._reads.color2&&t.sample(this._reads.color2,this._color2Binding),this._reads.depth&&t.sample(this._reads.depth,this._depthBinding),this._writes?t.writeColor(this._writes):(t.writeColor(t.defaultColor),t.writeDepth(t.defaultDepth))}render(t){this._shader||this._compile(),this._updateHeaderUniforms(t),this._shader.groups[0]=t.globalBindGroup,this._shader.groups[1]=$t(t.view3d.camera).bindGroup,this._shader.groups[2]=this._fxBindGroup,this._shader.groups[3]=this._fxhBindGroup,t.renderer.encoder.draw({geometry:an(),shader:this._shader,state:this._state})}_updateHeaderUniforms(t){const e=this._fxhUniforms.uniforms.uFxTexel;e[0]=1/t.activeViewport.width,e[1]=1/t.activeViewport.height;const i=t.renderer.renderTarget.isFrontFaceInverted();e[2]=(this._isWebGL?0:1)^(i!==t.defaultFrontFaceInverted?1:0),e[3]=t.activeViewport.width/t.viewport.width;const r=t.view3d._graph;this._reads.color&&r._inputClamp(this._reads.color,t,this._fxhUniforms.uniforms.uFxInputClamp),this._reads.color2&&r._inputClamp(this._reads.color2,t,this._fxhUniforms.uniforms.uFxInput2Clamp),this._fxhUniforms.update()}_compile(){const t=[vc];this._reads.color&&t.push(yc),this._reads.color2&&t.push(bc),this._reads.depth&&t.push(this._isWebGL?Tc:wc),t.push(Dc(this._fragment,this._uniforms),...this._extraBits),this._shader=this.pipe.renderer.material3d.compileViewShader(t,Cc)}destroy(){var t;this._destroyed||(this._destroyed=!0,(t=this._shader)==null||t.destroy(),this._shader=null,this._fxBindGroup.destroy(),this._fxhBindGroup.destroy())}},kc=class extends yr{constructor(s){super({renderer:s.renderer,label:"output",fragment:Pc,reads:{color:s.source},writes:s.writes??null,extraBits:cn(s.toneMapping)})}},Mc=class{constructor(s={}){l(this,"enabled");l(this,"requiredOutputs");this.enabled=s.enabled??!0}destroy(){}};const yi=/\b(?:sampleDepth|viewPos|depthTexel)\s*\(/;var br=class extends Mc{constructor(t={}){super(t);l(this,"stage");l(this,"inputMips",!1);l(this,"fragment");l(this,"uniforms",null);this.stage=t.stage??"beforeToneMapping"}writeLane(t,e,i,r){t.uniforms[e][i]=r,t.update()}build(t,e){const i=this.fragment;if(!i)throw new Error(`${this.constructor.name}: provide a \`fragment\` or override \`build()\`.`);const r=yi.test(i.gpu)||yi.test(i.gl);t.addPass(new yr({renderer:e.renderer,label:this.constructor.name,fragment:i,uniforms:this.uniforms,reads:{color:e.input,depth:r?t.sceneDepth:void 0},writes:e.output}))}},_e,wr=(_e=class extends de{constructor(e={}){const{mode:i,fov:r,zoom:n,near:o,far:a,orthographicSize:c,clippingPlane:h,renderTexture:u,...d}={..._e.defaultOptions,...De(e)};super({label:"Camera3D",...d});l(this,"projection",new me);l(this,"view",new me);l(this,"viewProjection",new me);l(this,"frustum",new ln);l(this,"cullFrustum",this.frustum);l(this,"mode");l(this,"fov",0);l(this,"zoom",0);l(this,"near",0);l(this,"far",0);l(this,"orthographicSize",0);l(this,"clippingPlane");l(this,"renderTexture");l(this,"_cameraData",null);l(this,"viewport",new Gt(0,0,1,1));l(this,"viewOffset",new ws);l(this,"jitter",new ws);l(this,"_lookAtForwardIsPositiveZ",!1);this.mode=i,this.fov=r,this.zoom=n,this.near=o,this.far=a,this.orthographicSize=c,this.clippingPlane=h??null,this.renderTexture=u??null}usePerspective(e=_e.defaultOptions.fov,i=_e.defaultOptions.near,r=_e.defaultOptions.far){this.mode="perspective",this.fov=e,this.near=i,this.far=r}useOrthographic(e=_e.defaultOptions.orthographicSize,i=_e.defaultOptions.near,r=_e.defaultOptions.far){this.mode="orthographic",this.orthographicSize=e,this.near=i,this.far=r}resetHistory(){this._cameraData&&(this._cameraData._hasHistory=!1)}destroy(e){var i;this.destroyed||((i=this._cameraData)==null||i.destroy(),this._cameraData=null,super.destroy(e))}computeProjection(e,i){if(this.mode==="perspective")i.makePerspective(2*Math.atan(this._tanHalfFovY()),e,this.near,this.far);else{const r=this.orthographicSize/this.zoom;i.makeOrthographic(-r,r,r/e,-r/e,this.near,this.far)}return hn(i,this.viewOffset,2,-2),i}_tanHalfFovY(){return Math.tan(this.fov*Ei/2)/this.zoom}},l(_e,"defaultOptions",{mode:"perspective",fov:60,zoom:1,near:.1,far:1e3,orthographicSize:5,clippingPlane:null,renderTexture:null}),_e),ut=class extends de{constructor(t){const{color:e,intensity:i,castShadow:r,shadow:n,...o}=t;super(o);l(this,"intensity",0);l(this,"castShadow",!1);l(this,"shadow");l(this,"_lookAtForwardIsPositiveZ",!1);l(this,"_color");l(this,"_gpuShadowData",null);l(this,"_shadowDataIndex",-1);l(this,"_shadowRefreshRequested",!0);l(this,"_autoShadowBounds",null);l(this,"_autoShadowBoundsFrozen",!1);this._color=new lt(e),this.intensity=i??1,this.castShadow=r??!1,this.shadow={bounds:void 0,cascades:void 0,update:1,maxDistance:void 0,lambda:.5,bias:void 0,normalBias:void 0},n&&(n.bounds!==void 0&&(this.shadow.bounds=n.bounds),n.cascades!==void 0&&(this.shadow.cascades=n.cascades),n.update!==void 0&&(this.shadow.update=n.update),n.maxDistance!==void 0&&(this.shadow.maxDistance=n.maxDistance),n.lambda!==void 0&&(this.shadow.lambda=n.lambda),n.bias!==void 0&&(this.shadow.bias=n.bias),n.normalBias!==void 0&&(this.shadow.normalBias=n.normalBias))}get color(){return this._color}set color(t){this._color.setValue(t)}get canCastShadow(){return this.castShadow}refreshShadows(){this._shadowRefreshRequested=!0}fitShadowBounds(){this._autoShadowBoundsFrozen=!1,this._shadowRefreshRequested=!0}destroy(t){this.destroyed||(this._shadowDataIndex=-1,this._shadowRefreshRequested=!1,this._autoShadowBounds=null,this._autoShadowBoundsFrozen=!1,super.destroy(t))}},Xe,Xc=(Xe=class extends ut{constructor(e={}){super({label:"AmbientLight",...Xe.defaultOptions,...De(e)});l(this,"type","ambient")}get canCastShadow(){return!1}},l(Xe,"defaultOptions",{color:16777215,intensity:.5}),Xe),Ze,Tr=(Ze=class extends ut{constructor(e={}){super({label:"DirectionalLight",...Ze.defaultOptions,...De(e)});l(this,"type","directional")}},l(Ze,"defaultOptions",{color:16777215,intensity:1,castShadow:!1}),Ze),Je,Bc=(Je=class extends ut{constructor(e={}){const{range:i,radius:r,...n}={...Je.defaultOptions,...De(e)};super({label:"PointLight",...n});l(this,"type","point");l(this,"range",0);l(this,"radius",.1);this.range=i,this.radius=r,this.castShadow&&fe("PointLight does not cast shadows; `castShadow` has no effect.")}get canCastShadow(){return!1}},l(Je,"defaultOptions",{color:16777215,intensity:1,range:0,radius:.1}),Je),Qe,Fc=(Qe=class extends ut{constructor(e={}){const{range:i,radius:r,coneAngle:n,penumbra:o,...a}={...Qe.defaultOptions,...De(e)};super({label:"SpotLight",...a});l(this,"type","spot");l(this,"range",0);l(this,"radius",.1);l(this,"coneAngle",0);l(this,"penumbra",0);this.range=i,this.radius=r,this.coneAngle=n,this.penumbra=o}},l(Qe,"defaultOptions",{color:16777215,intensity:1,castShadow:!1,range:0,radius:.1,coneAngle:60,penumbra:0}),Qe);const xs=new me;let bi=0;var et,Ac=(et=class{constructor(t){l(this,"nodeCount",0);l(this,"jointCount",0);l(this,"parent");l(this,"joints");l(this,"inverseBindMatrices");l(this,"localPosition");l(this,"localRotation");l(this,"localScale");l(this,"worldMatrix");l(this,"dirty",!0);l(this,"_bonePitIndex",-1);l(this,"_bonePitTick",-1);l(this,"_worldId",++bi);l(this,"_destroyed",!1);l(this,"_labelToIndex");l(this,"_bindShapeInverse");l(this,"_nodeWorldMatrix");l(this,"_containerBones",[]);t={...et.defaultOptions,...De(t)};const{parent:e,joints:i,inverseBindMatrices:r,labels:n,bindShapeMatrix:o}=t;this.nodeCount=e.length,this.jointCount=i.length,this.parent=e,this.joints=i,this.inverseBindMatrices=r,this.localPosition=new Float32Array(this.nodeCount*3),this.localRotation=new Float32Array(this.nodeCount*4),this.localScale=new Float32Array(this.nodeCount*3),this._nodeWorldMatrix=new Float32Array(this.nodeCount*12),this.worldMatrix=new Float32Array(this.jointCount*12);for(let a=0;a<this.nodeCount;a++)this.localRotation[a*4+3]=1,this.localScale[a*3+0]=1,this.localScale[a*3+1]=1,this.localScale[a*3+2]=1;if(n){this._labelToIndex=Object.create(null);for(let a=0;a<n.length;a++)this._labelToIndex[n[a]]=a}if(o){xs.fromArray(o).getInverse(xs,!0);const a=xs.elements;this._bindShapeInverse=new Float32Array([a[0],a[1],a[2],a[4],a[5],a[6],a[8],a[9],a[10],a[12],a[13],a[14]])}}indexOf(t){const e=this._labelToIndex[t];if(e===void 0)throw new Error(`Unknown bone label: ${t}`);return e}setLocalTRS(t,e,i,r,n,o,a,c,h=1,u=1,d=1){const p=t*3;this.localPosition[p+0]=e,this.localPosition[p+1]=i,this.localPosition[p+2]=r;const m=t*4;this.localRotation[m+0]=n,this.localRotation[m+1]=o,this.localRotation[m+2]=a,this.localRotation[m+3]=c;const _=t*3;this.localScale[_+0]=h,this.localScale[_+1]=u,this.localScale[_+2]=d,this.dirty=!0}updateWorld(){if(this._containerBones.length!==0&&this._syncContainerBones(),!this.dirty)return;const t=this.nodeCount,e=this.parent,i=this.localPosition,r=this.localRotation,n=this.localScale,o=this._nodeWorldMatrix,a=this._bindShapeInverse;for(let p=0,m=0,_=0,f=0;p<t;p++,m+=3,_+=4,f+=12){const x=i[m],g=i[m+1],v=i[m+2],b=r[_],T=r[_+1],y=r[_+2],w=r[_+3],S=n[m],P=n[m+1],I=n[m+2],D=b+b,k=T+T,C=y+y,M=b*D,F=b*k,B=b*C,V=T*k,A=T*C,R=y*C,L=w*D,O=w*k,U=w*C,z=(1-(V+R))*S,N=(F+U)*S,W=(B-O)*S,K=(F-U)*P,ie=(1-(M+R))*P,le=(A+L)*P,he=(B+O)*I,Y=(A-L)*I,J=(1-(M+V))*I,X=e[p];if(X>=0){const E=X*12,j=o[E],H=o[E+1],Q=o[E+2],ee=o[E+3],re=o[E+4],q=o[E+5],G=o[E+6],se=o[E+7],ne=o[E+8],ae=o[E+9],ge=o[E+10],we=o[E+11];o[f]=j*z+ee*N+G*W,o[f+1]=H*z+re*N+se*W,o[f+2]=Q*z+q*N+ne*W,o[f+3]=j*K+ee*ie+G*le,o[f+4]=H*K+re*ie+se*le,o[f+5]=Q*K+q*ie+ne*le,o[f+6]=j*he+ee*Y+G*J,o[f+7]=H*he+re*Y+se*J,o[f+8]=Q*he+q*Y+ne*J,o[f+9]=j*x+ee*g+G*v+ae,o[f+10]=H*x+re*g+se*v+ge,o[f+11]=Q*x+q*g+ne*v+we}else if(a!==void 0){const E=a[0],j=a[1],H=a[2],Q=a[3],ee=a[4],re=a[5],q=a[6],G=a[7],se=a[8],ne=a[9],ae=a[10],ge=a[11];o[f]=E*z+Q*N+q*W,o[f+1]=j*z+ee*N+G*W,o[f+2]=H*z+re*N+se*W,o[f+3]=E*K+Q*ie+q*le,o[f+4]=j*K+ee*ie+G*le,o[f+5]=H*K+re*ie+se*le,o[f+6]=E*he+Q*Y+q*J,o[f+7]=j*he+ee*Y+G*J,o[f+8]=H*he+re*Y+se*J,o[f+9]=E*x+Q*g+q*v+ne,o[f+10]=j*x+ee*g+G*v+ae,o[f+11]=H*x+re*g+se*v+ge}else o[f]=z,o[f+1]=N,o[f+2]=W,o[f+3]=K,o[f+4]=ie,o[f+5]=le,o[f+6]=he,o[f+7]=Y,o[f+8]=J,o[f+9]=x,o[f+10]=g,o[f+11]=v}const c=this.jointCount,h=this.joints,u=this.worldMatrix,d=this.inverseBindMatrices;for(let p=0,m=0,_=0;p<c;p++,m+=12,_+=16){const f=h[p]*12,x=o[f],g=o[f+1],v=o[f+2],b=o[f+3],T=o[f+4],y=o[f+5],w=o[f+6],S=o[f+7],P=o[f+8],I=o[f+9],D=o[f+10],k=o[f+11],C=d[_],M=d[_+1],F=d[_+2],B=d[_+4],V=d[_+5],A=d[_+6],R=d[_+8],L=d[_+9],O=d[_+10],U=d[_+12],z=d[_+13],N=d[_+14];u[m]=x*C+b*M+w*F,u[m+1]=x*B+b*V+w*A,u[m+2]=x*R+b*L+w*O,u[m+3]=x*U+b*z+w*N+I,u[m+4]=g*C+T*M+S*F,u[m+5]=g*B+T*V+S*A,u[m+6]=g*R+T*L+S*O,u[m+7]=g*U+T*z+S*N+D,u[m+8]=v*C+y*M+P*F,u[m+9]=v*B+y*V+P*A,u[m+10]=v*R+y*L+P*O,u[m+11]=v*U+y*z+P*N+k}this._worldId=++bi,this.dirty=!1}bindContainerBone(t,e){this._containerBones.push({boneIndex:t,src:e})}_syncContainerBones(){const t=this._containerBones;for(let e=0;e<t.length;e++){const{boneIndex:i,src:r}=t[e];r._localTransformDirty&&(r.updateLocalTransform(),r._localTransformDirty=!1);const n=r.localTransform.elements,o=r.quaternion,a=r.scale,c=i*3,h=i*4,u=this.localPosition,d=this.localRotation,p=this.localScale;(u[c]!==n[12]||u[c+1]!==n[13]||u[c+2]!==n[14]||d[h]!==Math.fround(o.x)||d[h+1]!==Math.fround(o.y)||d[h+2]!==Math.fround(o.z)||d[h+3]!==Math.fround(o.w)||p[c]!==Math.fround(a.x)||p[c+1]!==Math.fround(a.y)||p[c+2]!==Math.fround(a.z))&&(u[c]=n[12],u[c+1]=n[13],u[c+2]=n[14],d[h]=o.x,d[h+1]=o.y,d[h+2]=o.z,d[h+3]=o.w,p[c]=a.x,p[c+1]=a.y,p[c+2]=a.z,this.dirty=!0)}}destroy(){this._destroyed||(this._destroyed=!0,this._containerBones.length=0,this._bonePitIndex=-1,this._bonePitTick=-1)}},l(et,"defaultOptions",{}),et);const Ft=new me,wi=new Z,Ti=new Tt,Ci=new Z,Rc=new be;function Cr(s,t){if(s instanceof Nt)t.add(s.material);else if(s instanceof Ts){const i=s.batch.items;for(let r=0;r<i.length;r++)i[r].material&&t.add(i[r].material)}const e=s.children;for(let i=0;i<e.length;i++){const r=e[i];r instanceof Pr||Cr(r,t)}}function Pi(s,t){const e=t?s._passBit|te.SHADOW:s._passBit;return s._passBit&(te.TRANSPARENT|te.TRANSMISSION)?e&-2:e}function Si(s,t){if(typeof t=="function"){const i=new Map;return s.map(r=>{let n=i.get(r);return n||i.set(r,n=t(r)),n})}if(Array.isArray(t))return s.map((i,r)=>t[r]??i);const e=t;return s.map(i=>i.label!==void 0&&e[i.label]||i)}var Oe,Pr=(Oe=class extends de{constructor(e){e instanceof Wi&&(e={source:e});const{source:i,scene:r,castShadow:n,receiveShadow:o,autoUpdate:a,autoPlay:c,hitVolume:h,width:u,height:d,depth:p,parent:m,materials:_,...f}={...Oe.defaultOptions,...De(e)};super({label:"Model3D",...f});l(this,"source");l(this,"player");l(this,"skeletons",[]);l(this,"cameras",[]);l(this,"_builtMeshes",[]);l(this,"_castShadow");l(this,"_materials");this.source=i,this._castShadow=n!==!1,_&&(this._materials=Si(i.materials,_));const x=i._descriptor,g=this.skeletons,v={nodeMap:{},detachedSkinnedNodes:new Map,receiveShadow:o},{nodeMap:b,detachedSkinnedNodes:T}=v;if(x.skins&&x.skins.forEach(y=>{var S;const w=new Ac({parent:y.skeletonParent,joints:y.skeletonJoints,inverseBindMatrices:y.inverseBindMatrices,labels:y.skeletonLabels,bindShapeMatrix:y.bindShapeMatrix});if(g.push(w),!!y.skeletonNodes)for(let P=0;P<y.skeletonNodes.length;P++){const I=y.skeletonNodes[P],D=(S=x.nodes)==null?void 0:S[I];if(D){const k=D.position,C=D.rotation,M=D.scale;w.setLocalTRS(P,(k==null?void 0:k[0])??0,(k==null?void 0:k[1])??0,(k==null?void 0:k[2])??0,(C==null?void 0:C[0])??0,(C==null?void 0:C[1])??0,(C==null?void 0:C[2])??0,(C==null?void 0:C[3])??1,(M==null?void 0:M[0])??1,(M==null?void 0:M[1])??1,(M==null?void 0:M[2])??1)}b[I]={skeleton:w,boneIndex:P}}}),x.scenes&&x.scenes.length>0){let y=x.scenes[x.defaultScene??0];r&&(y=i.scene[r]||y),y.children&&y.children.forEach(w=>{const S=this._createNode(w,v);S.length&&this.addChild(...S)})}else if(x.nodes&&x.nodes.length>0){const y=this._createNode(0,v);y.length&&this.addChild(...y)}for(const[y,w]of T){const S=b[w];(S instanceof de?S:this).addChild(b[y])}if(x.skins)for(let y=0;y<x.skins.length;y++){const w=g[y],S=x.skins[y].skeletonNodes;if(S)for(let P=0;P<S.length;P++){const I=S[P];if(T.has(I))continue;const D=b[I];D instanceof de&&w.bindContainerBone(P,D)}}Object.keys(i.animations).length&&(this.player=new Fn({target:this,animations:i.animations,nodeMap:b,autoUpdate:a,autoPlay:c})),h!==void 0&&(this.hitVolume=h),u!==void 0&&(this.width=u),d!==void 0&&(this.height=d),p!==void 0&&(this.depth=p),m==null||m.addChild(this)}_createMesh(e,i){var p;const r=this.source.geometries[e.geometry];if(!r)return new de;const n=e.materials||[],o=e.instances;if(o){const m=new de,_=o.length/16,f=new be,x=new Ts({size:_*r.length,boundsVolume:f,parent:m});return r.forEach((g,v)=>{const b=n[v],T=this.materials[b],y=Pi(T,this._castShadow),w=v*_;for(let S=0;S<_;S++){const P=w+S;Ft.fromArray(o,S*16),x.setGeometryAt(P,g),x.setMaterialAt(P,T),x.setMatrixAt(P,Ft),x.setPassesAt(P,y),x.items[P].receiveShadow=i.receiveShadow!==!1,f.union(g.bounds3D.applyMatrix4(Ft,Rc))}this._builtMeshes.push({mesh:x,index:b,first:w,count:_})}),m}const a=e.skin!==void 0?this.skeletons[e.skin]:void 0,c=((p=r[0])==null?void 0:p.morphTargetCount)??0;let h;c>0&&(h=new Float32Array(c),e.weights&&e.weights.length===c&&h.set(e.weights));const u=(m,_)=>{const f=n[_],x=new Nt({geometry:m,material:this.materials[f],skeleton:a,castShadow:this._castShadow,receiveShadow:i.receiveShadow,weights:h});return this._builtMeshes.push({mesh:x,index:f}),x};if(r.length===1)return u(r[0],0);const d=new de;return r.forEach((m,_)=>d.addChild(u(m,_))),h&&(d.weights=h),d}_createLight(e){var u;const i=(u=this.source._descriptor.lights)==null?void 0:u[e.light];if(!i)return new de;const{type:r,color:n,intensity:o,range:a,coneAngle:c,penumbra:h}=i;return r===0?new Tr({color:n,intensity:o}):r===1?new Bc({color:n,intensity:o,range:a}):r===2?new Fc({color:n,intensity:o,range:a,coneAngle:c,penumbra:h}):new de}_createCamera(e){var u;const i=(u=this.source._descriptor.cameras)==null?void 0:u[e.camera];if(!i)return new de;const{mode:r,fov:n,near:o,far:a,orthographicSize:c}=i,h=new wr({mode:r===1?"orthographic":"perspective",fov:n,near:o,far:a,orthographicSize:c});return this.cameras.push(h),h}_createNode(e,i){var u,d,p;const r=this.source._descriptor,n=(u=r.nodes)==null?void 0:u[e];if(!n)return[];const o=((d=n.children)==null?void 0:d.flatMap(m=>this._createNode(m,i)))??[];if(n.isJoint)return o;let a;n.geometry!==void 0?a=this._createMesh(n,i):n.light!==void 0?a=this._createLight(n):n.camera!==void 0?a=this._createCamera(n):a=new de;const c=n.skin!==void 0?(p=r.skins)==null?void 0:p[n.skin]:void 0,h=c!==void 0&&n.geometry!==void 0;return h?c.bindShapeMatrix&&(Ft.fromArray(c.bindShapeMatrix).decompose(wi,Ti,Ci),a.position.copyFrom(wi),a.quaternion.copyFrom(Ti),a.scale.copyFrom(Ci)):(n.position&&a.position.fromArray(n.position),n.scale&&a.scale.fromArray(n.scale),n.rotation&&a.quaternion.fromArray(n.rotation)),n.label&&(a.label=n.label),n.visible===!1&&(a.visible=!1),o.length&&a.addChild(...o),i.nodeMap[e]=a,h?(i.detachedSkinnedNodes.set(e,c.parentNode??-1),[]):[a]}_holds(e){let i=e.parent;for(;i&&i!==this;)i=i.parent;return i===this}get materials(){return this._materials??this.source.materials}set materials(e){this._materials=e&&Si(this.source.materials,e);const i=this.materials;for(const{mesh:r,index:n,first:o=0,count:a=0}of this._builtMeshes){if(!this._holds(r))continue;const c=i[n];if(r instanceof Nt){r.material=c;continue}const h=Pi(c,this._castShadow);for(let u=o;u<o+a;u++)r.setMaterialAt(u,c),r.setPassesAt(u,h)}}static from(e,i){return new Oe({...i,source:e})}unload(){super.unload();const e=new Set;Cr(this,e);for(const i of e)i.unload()}destroy(e){var i;if(!this.destroyed){(i=this.player)==null||i.destroy(),this.player=void 0;for(const r of this.skeletons)r.destroy();if(!Et(e,"children"))for(const{mesh:r}of this._builtMeshes)r instanceof Ts&&this._holds(r)&&r.destroy();this.skeletons=null,this.cameras=null,this._builtMeshes=null,this._materials=void 0,super.destroy(e)}}},l(Oe,"defaultOptions",{castShadow:!0,receiveShadow:!0,autoUpdate:!0,autoPlay:!1}),Oe);function Vc(s,t){var I;const e=((I=t.passes)==null?void 0:I.filter(D=>D.enabled))??[],i=e.filter(D=>D.stage==="beforeOpaque"),r=e.filter(D=>D.stage==="afterOpaque"),n=e.filter(D=>D.stage==="afterTransparent"),o=e.filter(D=>D.stage==="beforeToneMapping"),a=e.filter(D=>D.stage==="afterToneMapping");Ec(s,o,a);const c=o.length>0,h=t.toneMapping,u=c&&h!=="custom"?h:void 0,d=un(t.passes??[],t.sceneOutputs),p=o.length+a.length,m=(t.composite??!1)||p>0||d.length>0,_=u||m&&p===0?["outputPass"]:[],f=[...o,..._,...a],x=f[0],g=x instanceof br&&x.inputMips,v=s.view.antialias&&d.every(D=>Xa(s,D.format)),b=new Sa({globalTextureBindings:t.globalTextureBindings,defaultColor:D=>D.defaultTarget.colorTexture,defaultDepth:D=>D.defaultTarget.depthStencilTexture,sceneColor:m?{antialias:v,autoGenerateMipmaps:g,format:c?"rgba16float":void 0,label:"sceneColor"}:void 0,sceneDepth:m?{antialias:v,label:"sceneDepth"}:void 0,sceneOutputs:d}),T=b.createColor({autoGenerateMipmaps:!0,label:"opaqueColorCopy"}),y=b.createDepth({label:"opaqueDepthCopy"}),w={renderer:s,opaqueColor:T,opaqueDepth:y},S=Lc(b,s);for(const D of i)D.build(b,w);b.addPass(new Oa({renderer:s,attachedOutputs:d})),b.addPass(new Ra({renderer:s,attachedOutputs:d})),b.addPass(new Na({renderer:s,attachedOutputs:d}));for(const D of r)D.build(b,w);b.addPass(new Ea({renderer:s,opaqueDepthHandle:y})),b.addPass(new La({renderer:s,opaqueColorHandle:T})),b.addPass(new za({renderer:s,opaqueColorHandle:T,attachedOutputs:d})),b.addPass(new Va({renderer:s,opaqueColorHandle:T,opaqueDepthHandle:y})),b.addPass(new Ua({renderer:s,attachedOutputs:d}));for(const D of n)D.build(b,w);let P=b.sceneColor;for(let D=0;D<f.length;D++){const k=f[D],C=f[D+1],M=C===void 0?null:b.createColor({autoGenerateMipmaps:C!=="outputPass"&&C.inputMips,format:u&&D>=o.length?"rgba8unorm":void 0,label:"effectChain"});k==="outputPass"?b.addPass(new kc({renderer:s,source:P,toneMapping:u,writes:M})):k.build(b,{...w,input:P,output:M}),M&&(P=M)}return b.compile(),{graph:b,handles:{opaqueColor:T,opaqueDepth:y,shadowMap:S}}}function Ec(s,t,e){for(const i of[...t,...e])if(!(i instanceof br))throw new Error(`${i.constructor.name}: the '${i.stage}' stage is reserved for PostEffect subclasses (extend PostEffect, or use a scene stage).`);t.length>0&&dn(s,`View3D, for the float scene that ${t[0].constructor.name} reads`)}function Lc(s,t){let e;const i=s.importDepth(()=>e.renderTarget.depthStencilTexture);return e=t.renderPipes.view3d.createShadowPass({shadowMapHandle:i}),s.addPass(e),i}const Oc=new be,Nc=new Be;function Di(s,t,e){const{center:i,radius:r}=Nc.setFromBox(t.getLocalBounds(Oc)),n=r>0?r:1,o=s._tanHalfFovY(),a=Math.atan(o),c=Math.atan(o*e),h=n/Math.sin(Math.min(c,a));s.near=h/100,s.far=h*100,s.position.set(i.x,i.y,i.z+h)}const zc={linear:Wa,exponential:$a,exp2:Ga},Uc=-1,At=new WeakMap,Ii=new Ai,tt=new ws,st=new me,ke=new me,Pe=new Z,Hc=new at;var Ne,qc=(Ne=class extends fn{constructor(e={}){super({});l(this,"allowChildren",!1);l(this,"renderPipeId","view3d");l(this,"batched",!1);l(this,"root");l(this,"events");l(this,"_camera");l(this,"_anchor",new pn({_onUpdate:()=>this.onViewUpdate()}));l(this,"_width",0);l(this,"_height",0);l(this,"autoResize");l(this,"_frameOnResize",!1);l(this,"_userOnRender",null);l(this,"_onRender",e=>{var i;this.autoResize&&this._resize(e.screen.width,e.screen.height),(i=this._userOnRender)==null||i.call(this,e)});l(this,"lights",[]);l(this,"shadowQuality");l(this,"_shadowFilter","pcf");l(this,"exposure",1);l(this,"_background",null);l(this,"_toneMapping","none");l(this,"_toneMappingBit",Xt.none);l(this,"_fog",null);l(this,"_fogBit",null);l(this,"_environment",null);l(this,"_envBit",di);l(this,"_meshPipe",new mn(this));l(this,"_pipes",[this._meshPipe]);l(this,"_pipesByMode",{});l(this,"_pipeById",Object.create(null));l(this,"_pipesInitialized",!1);l(this,"passByBit",Object.create(null));l(this,"_graph");l(this,"_passesInitialized",!1);l(this,"_graphGlobalData",null);l(this,"_buildGraph");l(this,"_composite");l(this,"_compositeRequested",!1);l(this,"_passes",[]);l(this,"_pipePasses");l(this,"_graphPasses");l(this,"_passesEnabledKey",0);l(this,"_lightDataList",new ya);l(this,"_shadowDataList",new Ka);l(this,"_hasShadows",!1);l(this,"_childrenToUpdate",Object.create(null));l(this,"_updateTick",0);l(this,"resolution");const{root:i,camera:r,width:n,height:o,anchor:a,shadowQuality:c,shadowFilter:h,environment:u,background:d,toneMapping:p,exposure:m,fog:_,cull:f,composite:x,resolution:g,graph:v,passes:b,pipes:T,parent:y,autoResize:w,...S}={...Ne.defaultOptions,...De(e)};this.events=new cc(this),this.shadowQuality=c,this._shadowFilter=h,this.environment=u??null,this.background=d??null,this._toneMapping=p,this.exposure=m,this._composite=x??!1,this.resolution=g??"inherit",this._buildGraph=v,b&&(this._passes=b.slice()),T&&(this._pipes=[this._meshPipe,...T]);for(const P of Object.values(gt))this._pipesByMode[P]=this._pipes.filter(I=>I.modes&P);this._pipePasses=[...new Set(this._pipes.flatMap(P=>P.passes??[]))],this._graphPasses=[...this._pipePasses,...this._passes];for(let P=0;P<this._pipes.length;P++){const I=this._pipes[P];I.id!==void 0&&(this._pipeById[I.id]=I)}_&&(this.fog=_),this.anchor=a,this._width=n,this._height=o,this.autoResize=w,this.root=i??new de,this._attach(this.root),this._meshPipe.sceneBatch.cull=f??"gpu",this.camera=r??new wr,Object.assign(this,S),y==null||y.addChild(this)}get onRender(){return this._userOnRender}set onRender(e){this._userOnRender=e??null}static from(e,i={}){const{scene:r,castShadow:n,receiveShadow:o,autoUpdate:a,autoPlay:c,materials:h,light:u,...d}=i,p=new Pr({source:e,scene:r,castShadow:n,receiveShadow:o,autoUpdate:a,autoPlay:c,materials:h}),m=d.camera??p.cameras[0],_=new Ne({...d,root:p,camera:m});return m||(_.autoResize?_._frameOnResize=!0:Di(_.camera,p,_.width/_.height)),u!==!1&&!_.lights.length&&_.camera.addChild(new Tr),_}get camera(){return this._camera}set camera(e){if(this._camera!==e&&(this._camera=e,e._view3d!==this)){if(e.parent!==null)throw new Error("Camera3D is parented under a Container3D that isn't in this View3D's scene graph. Add the camera (or its ancestor) to view3d.root first.");this.root.addChild(e)}}get anchor(){return this._anchor}set anchor(e){typeof e=="number"?this._anchor.set(e):this._anchor.copyFrom(e)}get width(){return this._width}set width(e){this.setSize(e,this._height)}get height(){return this._height}set height(e){this.setSize(this._width,e)}setSize(e,i){this.autoResize=!1,typeof e=="object"&&(i=e.height??e.width,e=e.width),this._resize(e,i??e)}_resize(e,i){e===this._width&&i===this._height||(this._width=e,this._height=i,this.onViewUpdate(),this._frameOnResize&&(this._frameOnResize=!1,Di(this._camera,this.root,e/i)))}getSize(e){return e||(e={}),e.width=this._width,e.height=this._height,e}worldToScreen(e,i,r=!1){const n=this._camera;if(n.getGlobalTransform(ke,r),ke.getInverse(ke),Pe.copyFrom(e).applyAffineMatrix4(ke),n.mode==="perspective"&&Pe.z>=0)return null;const o=this._width,a=this._height,{x:c,y:h,width:u,height:d}=n.viewport,p=u*o,m=d*a;return!(p>0)||!(m>0)?(Se("View3D.worldToScreen:degenerate","View3D.worldToScreen: view size or camera viewport has zero area."),null):(n.computeProjection(p/m,st),Pe.applyMatrix4(st),tt.x=(c-this._anchor.x)*o+(Pe.x*.5+.5)*p,tt.y=(h-this._anchor.y)*a+(.5-Pe.y*.5)*m,this.getGlobalTransform(Ii,r).apply(tt,i))}screenToRay(e,i=new at,r=!1){const n=this._camera,o=this._width,a=this._height,{x:c,y:h,width:u,height:d}=n.viewport,p=u*o,m=d*a;if(!(p>0)||!(m>0))return Se("View3D.screenToRay:degenerate","View3D.screenToRay: view size or camera viewport has zero area."),i.origin.set(0),i.direction.set(0),i;this.getGlobalTransform(Ii,r).applyInverse(e,tt);const _=(tt.x-(c-this._anchor.x)*o)/p*2-1,f=1-(tt.y-(h-this._anchor.y)*a)/m*2;return n.computeProjection(p/m,st),st.getInverse(st),Pe.set(_,f,Uc).applyMatrix4(st),n.getGlobalTransform(ke,r),n.mode==="perspective"?(ke.extractPosition(i.origin),Pe.applyAffineMatrix4(ke),i.direction.copyFrom(Pe).subtract(i.origin).normalize()):(Pe.z=0,Pe.applyAffineMatrix4(ke,i.origin),i.direction.set(0,0,-1).transformDirection(ke)),i}screenToWorld(e,i,r,n=!1){const o=this.screenToRay(e,Hc,n);return typeof i=="number"?o.at(i,r):o.intersectPlane(i,r)}get toneMapping(){return this._toneMapping}set toneMapping(e){if(this._toneMapping!==e){if(this._toneMapping=e,this._passesInitialized&&this._graph.sceneIsLinear){this._teardownGraph();return}this._toneMappingBit=Xt[e],this._notifyShaderSettingsChanged()}}get cull(){return this._meshPipe.sceneBatch.cull}set cull(e){this._meshPipe.sceneBatch.cull=e}get shadowFilter(){return this._shadowFilter}set shadowFilter(e){this._shadowFilter!==e&&(this._shadowFilter=e,this._notifyShaderSettingsChanged())}get fog(){return this._fog}set fog(e){if(this._fog===e)return;this._fog=e;const i=e?zc[e.type??"linear"]:null;i!==this._fogBit&&(this._fogBit=i,this._notifyShaderSettingsChanged())}get passes(){return this._passes}set passes(e){this._passes=e?e.slice():[],this._graphPasses=[...this._pipePasses,...this._passes],this._passesInitialized&&this._teardownGraph()}_computePassesKey(){let e=0;for(let i=0;i<this._graphPasses.length;i++)this._graphPasses[i].enabled&&(e|=1<<(i&31));return e}_teardownGraph(){this._graph.unload();for(let e=0;e<this.lights.length;e++)this.lights[e].refreshShadows();this._graph.destroy(),this._passesInitialized=!1,this._graphGlobalData=null,this._notifyShaderSettingsChanged()}get environment(){return this._environment}set environment(e){if(this._environment===e)return;this._environment=e;const i=e===null?di:e instanceof yt?Ha:qa;i!==this._envBit&&(this._envBit=i,this._notifyShaderSettingsChanged())}get background(){return this._background}set background(e){this._background=e===null||e instanceof yt||typeof e=="object"&&"skyColor"in e?e:lt.shared.setValue(e).toNumber()}_syncShadowSampling(){if(this._hasShadows)return;const e=this.lights;let i=0;for(let r=0;r<e.length;r++){const n=e[r];if(!(!n._worldVisible||n.type==="ambient")){if(i>=32)return;if(i++,!!n.canCastShadow){this._hasShadows=!0,this._notifyShaderSettingsChanged();return}}}}_notifyShaderSettingsChanged(){var e,i;for(let r=0;r<this._pipes.length;r++)(i=(e=this._pipes[r]).onShaderSettingsChanged)==null||i.call(e)}_attachToPipe(e){var n;const i=e.renderPipeId;if(i===null)return;const r=this._pipeById[i];if(!r){Se(`View3D.renderPipeId:${i}`,`View3D: no pipe of this view has the id '${i}', so a node with that renderPipeId draws nothing.`);return}(n=r.attach)==null||n.call(r,e)}_detachFromPipe(e){var r,n;const i=e.renderPipeId;i!==null&&((n=(r=this._pipeById[i])==null?void 0:r.detach)==null||n.call(r,e))}updateBounds(){const e=this._bounds,i=this._width,r=this._height,{x:n,y:o}=this._anchor;e.minX=-n*i,e.maxX=e.minX+i,e.minY=-o*r,e.maxY=e.minY+r}_attach(e,i=_t(e)){e._updateTick=-1,e._view3d=this,e===this.root?e._relativeSceneDepth=0:e._relativeSceneDepth=e.parent._relativeSceneDepth+1,e.didChange=!0,this._onChildUpdate(e);const r=e._eventMode,n=r==="none"||!e._interactiveChildren||i===0?0:r==="static"||r==="dynamic"?2:i,o=e.children;for(let a=0;a<o.length;a++)this._attach(o[a],n);this._attachToPipe(e),e instanceof ut&&this.lights.push(e),i!==0&&(e._isPickCandidate()||i===2&&r!=="none"&&e._hasPickVolume())&&this.events._addInteractive(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount++}_detach(e){var r;const i=e.children;for(let n=0;n<i.length;n++)this._detach(i[n]);if(this._detachFromPipe(e),e instanceof ut){const n=this.lights.indexOf(e);n>-1&&this.lights.splice(n,1),(r=this.passByBit[te.SHADOW])==null||r.releaseShadow(e)}e._pickIndex!==-1?this.events._removeInteractive(e):this.events._clearPickState(e),e._hitVolumeInput!==null&&this.events._clipVolumeCount--,e._view3d=null}_onChildUpdate(e){let i=this._childrenToUpdate[e._relativeSceneDepth];i||(i=this._childrenToUpdate[e._relativeSceneDepth]={index:0,list:[]}),i.list[i.index++]=e}_invalidateDrawCaches(){var e,i;for(let r=0;r<this._pipes.length;r++)(i=(e=this._pipes[r]).invalidateDrawCaches)==null||i.call(e)}_invalidateBundleCaches(){var e,i;for(let r=0;r<this._pipes.length;r++)(i=(e=this._pipes[r]).invalidateBundleCaches)==null||i.call(e)}_releasePooledTextures(){this._passesInitialized&&(this._graph._releaseTransients(),this._invalidateBundleCaches())}addChild(...e){throw new Error("View3D.addChild() is not available. Use view.root.addChild() instead.")}removeChild(...e){throw new Error("View3D.removeChild() is not available. Use view.root.removeChild() instead.")}removeChildren(e,i){throw new Error("View3D.removeChildren() is not available. Use view.root.removeChildren() instead.")}removeChildAt(e){throw new Error("View3D.removeChildAt() is not available. Use view.root.removeChildAt() instead.")}getChildAt(e){throw new Error("View3D.getChildAt() is not available. Use view.root.getChildAt() instead.")}setChildIndex(e,i){throw new Error("View3D.setChildIndex() is not available. Use view.root.setChildIndex() instead.")}getChildIndex(e){throw new Error("View3D.getChildIndex() is not available. Use view.root.getChildIndex() instead.")}addChildAt(e,i){throw new Error("View3D.addChildAt() is not available. Use view.root.addChildAt() instead.")}swapChildren(e,i){throw new Error("View3D.swapChildren() is not available. Use view.root.swapChildren() instead.")}reparentChild(...e){throw new Error("View3D.reparentChild() is not available. Use view.root.reparentChild() instead.")}reparentChildAt(e,i){throw new Error("View3D.reparentChildAt() is not available. Use view.root.reparentChildAt() instead.")}_ensureInitialized(e,i,r){const n=this.resolution==="inherit"?r:this.resolution,o=this._composite||n!==r;if(this._passesInitialized){const a=this._graphPasses.length>0&&this._passesEnabledKey!==this._computePassesKey(),c=o!==this._compositeRequested&&!(o&&this._graph.sceneColor!==this._graph.defaultColor);(a||c)&&this._teardownGraph()}if(this._passesInitialized){if(this._graphGlobalData!==i)throw new Error("View3D: a view renders with one renderer; its render graph was built for another")}else{this._graphGlobalData=i;const a={composite:o,passes:this._graphPasses,toneMapping:this._toneMapping,globalTextureBindings:i.globalTextureBindings};this._graph=this._buildGraph?this._buildGraph(e,a):Vc(e,a).graph,this._graph.compile(),this._toneMappingBit=this._graph.sceneIsLinear?null:Xt[this._toneMapping],this._passesEnabledKey=this._computePassesKey(),this._compositeRequested=o;for(const c in this.passByBit)delete this.passByBit[c];for(const c of this._graph.passes){const h=c;if(h.bit===te.NONE)continue;const u=this.passByBit[h.bit];if(h.camera){if(u)continue}else if(u&&!u.camera)throw new Error(`Render pass "${h.name}" is used twice in this view; give the second one a camera.`);this.passByBit[h.bit]=h}for(const c of this._graph.passes){const h=c;if(!(h.bit===te.NONE||!h.descriptor)&&this.passByBit[h.bit]!==h)throw new Error(`Render pass "${h.name}" has a descriptor, but another pass owns that name. Put the descriptor there, or give this pass its own name.`)}this._passesInitialized=!0}if(!this._pipesInitialized){const a=this._pipes;for(let c=0;c<a.length;c++){const h=a[c];if(!h.init)continue;const u=At.get(h);if(u&&u!==this&&!u.destroyed)throw new Error("View3D: a pipe draws in one view, and another view already draws this one. Give each view its own pipe.");At.set(h,this),h.init(e,this)}this._pipesInitialized=!0}this._graph.resolution=this._graph.sceneColor===this._graph.defaultColor?r:n}unload(){var e,i;if(!this.destroyed){this._passesInitialized&&this._teardownGraph();for(let r=0;r<this._pipes.length;r++)(i=(e=this._pipes[r]).unload)==null||i.call(e);this._pipesInitialized=!1,super.unload()}}destroy(e){if(!this.destroyed){this.unload(),Et(e,"children")?this.root.destroy(e):(this.root._view3d===this&&this._detachFromPipe(this.root),this.root.removeChildren(0,this.root.children.length),this.root._view3d=null);for(let i=0;i<this._pipes.length;i++)At.get(this._pipes[i])===this&&At.delete(this._pipes[i]);this._childrenToUpdate=null,this.events.destroy(),this.passByBit=null,super.destroy(e),this._meshPipe.destroy(),this.lights=null}}},l(Ne,"defaultOptions",{width:256,height:256,anchor:0,shadowQuality:"medium",shadowFilter:"pcf",toneMapping:"none",exposure:1,autoResize:!1}),Ne);function Gc(){Dt.push({type:"mat4x4<f32>",test:s=>{var t;return((t=s.value.elements)==null?void 0:t.length)===16},uniform:`
        gl.uniformMatrix4fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        for(var i=0;i<16;i++)
        {
            data[offset + i] = v[i];
        }
    `}),Dt.push({type:"mat3x3<f32>",test:s=>{var t;return((t=s.value.elements)==null?void 0:t.length)===9},uniform:`
        gl.uniformMatrix3fv(ud[name].location, false, uv[name].elements);
        `,ubo:`
        var v = uv[name].elements;
        data[offset] = v[0];
        data[offset + 1] = v[1];
        data[offset + 2] = v[2];
        data[offset + 4] = v[3];
        data[offset + 5] = v[4];
        data[offset + 6] = v[5];
        data[offset + 8] = v[6];
        data[offset + 9] = v[7];
        data[offset + 10] = v[8];
    `}),Dt.push({type:"vec3<f32>",test:s=>s.type==="vec3<f32>"&&s.size===1&&s.value.x!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.x || cv[1] !== v.y || cv[2] !== v.z)
        {
            cv[0] = v.x;
            cv[1] = v.y;
            cv[2] = v.z;
            gl.uniform3f(ud[name].location, v.x, v.y, v.z);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.x;
        data[offset + 1] = v.y;
        data[offset + 2] = v.z;
    `}),Dt.push({type:"vec3<f32>",test:s=>s.type==="vec3<f32>"&&s.value.r!==void 0&&s.value.g!==void 0&&s.value.b!==void 0,uniform:`
        cv = ud[name].value;
        v = uv[name];

        if(cv[0] !== v.r || cv[1] !== v.g || cv[2] !== v.b)
        {
            cv[0] = v.r;
            cv[1] = v.g;
            cv[2] = v.b;
            gl.uniform3f(ud[name].location, v.r, v.g, v.b);
        }
        `,ubo:`
        v = uv[name];
        data[offset] = v.r;
        data[offset + 1] = v.g;
        data[offset + 2] = v.b;
    `})}Wt.add(ha,ca,Vn,xa);Wt.mixin(de,lc);Wt.mixin(qc,xc);const $c=[{extension:{type:ct.WebGLLoader,name:"pixijs-3d"},load:()=>ys(()=>import("./index-CuxDwQ5v.js").then(s=>s.dx),__vite__mapDeps([0,1]),import.meta.url)},{extension:{type:ct.WebGPULoader,name:"pixijs-3d"},load:()=>ys(()=>import("./init-LWCGkAmd.js"),__vite__mapDeps([2,0,1]),import.meta.url)}];Gc();Wt.add(...$c);export{Xc as A,Tr as D,to as F,Fe as G,tr as M,Bc as P,qc as V,Nt as a};
