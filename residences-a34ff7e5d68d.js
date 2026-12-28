(()=>{var Fm=Object.defineProperty;var Nt=(n,e)=>()=>(n&&(e=n(n=0)),e);var zm=(n,e)=>{for(var t in e)Fm(n,t,{get:e[t],enumerable:!0})};function Cs(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Bt[255&n]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[255&e]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[63&t|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[255&i]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.min(t,n))}function x0(n,e){return(n%e+e)%e}function hc(n,e,t){return(1-t)*n+t*e}function Zs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ei(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}function Kp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _0(){let n=ua("canvas");return n.style.display="block",n}function ra(n){n in Fd||(Fd[n]=!0,console.warn(n))}function An(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function gs(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}function dc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?wh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function fc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){yr.fromArray(n,s);let o=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),l=e.dot(yr),c=t.dot(yr),h=i.dot(yr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}function P0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Mo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,go),n.getVertexPosition(l,vo),n.getVertexPosition(c,xo);let h=(function(d,u,p,f,x,m,v,g){let _;if(_=u.side===1?f.intersectTriangle(v,m,x,!0,g):f.intersectTriangle(x,m,v,u.side===0,g),_===null)return null;yo.copy(g),yo.applyMatrix4(d.matrixWorld);let y=p.ray.origin.distanceTo(yo);return y<p.near||y>p.far?null:{distance:y,point:yo.clone(),object:d}})(n,e,t,i,go,vo,xo,ep);if(h){let d=new O;Yn.getBarycoord(ep,go,vo,xo,d),r&&(h.uv=Yn.getInterpolatedAttribute(r,o,l,c,d,new de)),s&&(h.uv1=Yn.getInterpolatedAttribute(s,o,l,c,d,new de)),a&&(h.normal=Yn.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};Yn.getNormal(go,vo,xo,u.normal),h.face=u,h.barycoord=d}return h}function ws(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=ws(n[t]);for(let r in i)e[r]=i[r]}return e}function Qp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}function ef(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function N0(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}function F0(n,e,t,i,r,s,a){let o=new Oe(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function x(m,v){m.getRGB(wo,Qp(n)),i.buffers.color.setClear(wo.r,wo.g,wo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,x(o,h)},render:function(m){let v=!1,g=f(m);g===null?x(o,h):g&&g.isColor&&(x(g,1),v=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,v){let g=f(v);g&&(g.isCubeTexture||g.mapping===ul)?(c===void 0&&(c=new ut(new Ct(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:ws(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),wr.copy(v.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(wr)),c.material.toneMapped=Ye.getTransfer(g.colorSpace)!==Je,d===g&&u===g.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ut(new fa(2,2),new Si({name:"BackgroundMaterial",uniforms:ws(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(g.colorSpace)!==Je,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function z0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function c(v){let g=[],_=[],y=[];for(let A=0;A<t;A++)g[A]=0,_[A]=0,y[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:_,attributeDivisors:y,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let g=0,_=v.length;g<_;g++)v[g]=0}function d(v){u(v,0)}function u(v,g){let _=s.newAttributes,y=s.enabledAttributes,A=s.attributeDivisors;_[v]=1,y[v]===0&&(n.enableVertexAttribArray(v),y[v]=1),A[v]!==g&&(n.vertexAttribDivisor(v,g),A[v]=g)}function p(){let v=s.newAttributes,g=s.enabledAttributes;for(let _=0,y=g.length;_<y;_++)g[_]!==v[_]&&(n.disableVertexAttribArray(_),g[_]=0)}function f(v,g,_,y,A,T,L){L===!0?n.vertexAttribIPointer(v,g,_,A,T):n.vertexAttribPointer(v,g,_,y,A,T)}function x(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,g,_,y,A){let T=!1,L=(function(N,E,b){let U=b.wireframe===!0,I=i[N.id];I===void 0&&(I={},i[N.id]=I);let G=I[E.id];G===void 0&&(G={},I[E.id]=G);let k=G[U];return k===void 0&&(k=c(n.createVertexArray()),G[U]=k),k})(y,_,g);s!==L&&(s=L,o(s.object)),T=(function(N,E,b,U){let I=s.attributes,G=E.attributes,k=0,W=b.getAttributes();for(let Y in W)if(W[Y].location>=0){let Q=I[Y],ie=G[Y];if(ie===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor)),Q===void 0||Q.attribute!==ie||ie&&Q.data!==ie.data)return!0;k++}return s.attributesNum!==k||s.index!==U})(v,y,_,A),T&&(function(N,E,b,U){let I={},G=E.attributes,k=0,W=b.getAttributes();for(let Y in W)if(W[Y].location>=0){let Q=G[Y];Q===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));let ie={};ie.attribute=Q,Q&&Q.data&&(ie.data=Q.data),I[Y]=ie,k++}s.attributes=I,s.attributesNum=k,s.index=U})(v,y,_,A),A!==null&&e.update(A,n.ELEMENT_ARRAY_BUFFER),(T||a)&&(a=!1,(function(N,E,b,U){h();let I=U.attributes,G=b.getAttributes(),k=E.defaultAttributeValues;for(let W in G){let Y=G[W];if(Y.location>=0){let Q=I[W];if(Q===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let ie=Q.normalized,le=Q.itemSize,V=e.get(Q);if(V===void 0)continue;let j=V.buffer,K=V.type,re=V.bytesPerElement,ae=K===n.INT||K===n.UNSIGNED_INT||Q.gpuType===yu;if(Q.isInterleavedBufferAttribute){let he=Q.data,P=he.stride,C=Q.offset;if(he.isInstancedInterleavedBuffer){for(let z=0;z<Y.locationSize;z++)u(Y.location+z,he.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let z=0;z<Y.locationSize;z++)d(Y.location+z);n.bindBuffer(n.ARRAY_BUFFER,j);for(let z=0;z<Y.locationSize;z++)f(Y.location+z,le/Y.locationSize,K,ie,P*re,(C+le/Y.locationSize*z)*re,ae)}else{if(Q.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)u(Y.location+he,Q.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let he=0;he<Y.locationSize;he++)d(Y.location+he);n.bindBuffer(n.ARRAY_BUFFER,j);for(let he=0;he<Y.locationSize;he++)f(Y.location+he,le/Y.locationSize,K,ie,le*re,le/Y.locationSize*he*re,ae)}}else if(k!==void 0){let ie=k[W];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(Y.location,ie);break;case 3:n.vertexAttrib3fv(Y.location,ie);break;case 4:n.vertexAttrib4fv(Y.location,ie);break;default:n.vertexAttrib1fv(Y.location,ie)}}}}p()})(v,g,_,y),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:x,resetDefaultState:m,dispose:function(){x();for(let v in i){let g=i[v];for(let _ in g){let y=g[_];for(let A in y)l(y[A].object),delete y[A];delete g[_]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let g=i[v.id];for(let _ in g){let y=g[_];for(let A in y)l(y[A].object),delete y[A];delete g[_]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let g in i){let _=i[g];if(_[v.id]===void 0)continue;let y=_[v.id];for(let A in y)l(y[A].object),delete y[A];delete _[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function k0(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,i,1)}}}function B0(n,e,t,i){let r;function s(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===cn||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===ba&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==Kn&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==ln&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function H0(n){let e=this,t=null,i=0,r=!1,s=!1,a=new En,o=new ze,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,x=null;if(f!==0){if(x=l.value,p!==!0||x===null){let m=u+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let g=0,_=u;g!==f;++g,_+=4)a.copy(h[g]).applyMatrix4(v,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,x=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,g=4*v,_=m.clippingState||null;l.value=_,_=c(p,d,g,u);for(let y=0;y!==g;++y)_[y]=t[y];m.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function V0(n){let e=new WeakMap;function t(r,s){return s===jc?r.mapping=xs:s===Xc&&(r.mapping=_s),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===jc||s===Xc){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Ah(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function ap(n,e,t){let i=new Cn(n,e,t);return i.texture.mapping=ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function So(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function op(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function lp(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Au(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function G0(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===jc||s===Xc,o=s===xs||s===_s;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new qo(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new qo(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function W0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ra("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function j0(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let x=h.array;u=h.version;for(let m=0,v=x.length;m<v;m+=3){let g=x[m+0],_=x[m+1],y=x[m+2];c.push(g,_,_,y,y,g)}}else{if(d===void 0)return;{let x=d.array;u=d.version;for(let m=0,v=x.length/3-1;m<v;m+=3){let g=m+0,_=m+1,y=m+2;c.push(g,_,_,y,y,g)}}}let p=new(Kp(c)?jo:Wo)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function X0(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function q0(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Y0(n,e,t){let i=new WeakMap,r=new at;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let N=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],g=0;u===!0&&(g=1),p===!0&&(g=2),f===!0&&(g=3);let _=a.attributes.position.count*g,y=1;_>e.maxTextureSize&&(y=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*y*4*h),T=new Go(A,_,y,h);T.type=ln,T.needsUpdate=!0;let L=4*g;for(let E=0;E<h;E++){let b=x[E],U=m[E],I=v[E],G=_*y*4*E;for(let k=0;k<b.count;k++){let W=k*L;u===!0&&(r.fromBufferAttribute(b,k),A[G+W+0]=r.x,A[G+W+1]=r.y,A[G+W+2]=r.z,A[G+W+3]=0),p===!0&&(r.fromBufferAttribute(U,k),A[G+W+4]=r.x,A[G+W+5]=r.y,A[G+W+6]=r.z,A[G+W+7]=0),f===!0&&(r.fromBufferAttribute(I,k),A[G+W+8]=r.x,A[G+W+9]=r.y,A[G+W+10]=r.z,A[G+W+11]=I.itemSize===4?r.w:1)}}d={count:h,texture:T,size:new de(_,y)},i.set(a,d),a.addEventListener("dispose",N)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function Z0(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}function Rs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=hp[r];if(s===void 0&&(s=new Float32Array(r),hp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pl(n,e){let t=up[e];t===void 0&&(t=new Int32Array(e),up[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function J0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2fv(this.addr,e),wt(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;n.uniform3fv(this.addr,e),wt(t,e)}}function Q0(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4fv(this.addr,e),wt(t,e)}}function e1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,i))return;fp.set(i),n.uniformMatrix2fv(this.addr,!1,fp),wt(t,i)}}function t1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,i))return;pp.set(i),n.uniformMatrix3fv(this.addr,!1,pp),wt(t,i)}}function i1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(bt(t,i))return;dp.set(i),n.uniformMatrix4fv(this.addr,!1,dp),wt(t,i)}}function n1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function r1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2iv(this.addr,e),wt(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3iv(this.addr,e),wt(t,e)}}function a1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4iv(this.addr,e),wt(t,e)}}function o1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function l1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;n.uniform2uiv(this.addr,e),wt(t,e)}}function c1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;n.uniform3uiv(this.addr,e),wt(t,e)}}function h1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;n.uniform4uiv(this.addr,e),wt(t,e)}}function u1(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(cp.compareFunction=515,s=cp):s=tf,t.setTexture2D(e||s,r)}function d1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rf,r)}function p1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||sf,r)}function f1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||nf,r)}function m1(n,e){n.uniform1fv(this.addr,e)}function g1(n,e){let t=Rs(e,this.size,2);n.uniform2fv(this.addr,t)}function v1(n,e){let t=Rs(e,this.size,3);n.uniform3fv(this.addr,t)}function x1(n,e){let t=Rs(e,this.size,4);n.uniform4fv(this.addr,t)}function _1(n,e){let t=Rs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y1(n,e){let t=Rs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function M1(n,e){let t=Rs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b1(n,e){n.uniform1iv(this.addr,e)}function w1(n,e){n.uniform2iv(this.addr,e)}function S1(n,e){n.uniform3iv(this.addr,e)}function T1(n,e){n.uniform4iv(this.addr,e)}function E1(n,e){n.uniform1uiv(this.addr,e)}function A1(n,e){n.uniform2uiv(this.addr,e)}function C1(n,e){n.uniform3uiv(this.addr,e)}function R1(n,e){n.uniform4uiv(this.addr,e)}function P1(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||tf,s[a])}function L1(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||rf,s[a])}function I1(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||sf,s[a])}function D1(n,e,t){let i=this.cache,r=e.length,s=pl(t,r);bt(i,s)||(n.uniform1iv(this.addr,s),wt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||nf,s[a])}function mp(n,e){n.seq.push(e),n.map[e.id]=e}function U1(n,e,t){let i=n.name,r=i.length;for(Oc.lastIndex=0;;){let s=Oc.exec(i),a=Oc.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){mp(t,c===void 0?new Ch(o,n,e):new Rh(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Ph(o),mp(t,h)),t=h}}}function gp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function xp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function O1(n,e){let t=(function(i){Ye._getMatrix(vp,Ye.workingColorSpace,i);let r=`mat3( ${vp.elements.map((s=>s.toFixed(4)))} )`;switch(Ye.getTransfer(i)){case dl:return[r,"LinearTransferOETF"];case Je:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F1(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function z1(){return Ye.getLuminanceCoefficients(To),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${To.x.toFixed(4)}, ${To.y.toFixed(4)}, ${To.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ta(n){return n!==""}function _p(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Lh(n){return n.replace(k1,H1)}function H1(n,e){let t=He[e];if(t===void 0){let i=B1.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Lh(t)}function Mp(n){return n.replace(V1,G1)}function G1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bp(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function W1(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(U){let I="SHADOWMAP_TYPE_BASIC";return U.shadowMapType===1?I="SHADOWMAP_TYPE_PCF":U.shadowMapType===2?I="SHADOWMAP_TYPE_PCF_SOFT":U.shadowMapType===3&&(I="SHADOWMAP_TYPE_VSM"),I})(t),c=(function(U){let I="ENVMAP_TYPE_CUBE";if(U.envMap)switch(U.envMapMode){case xs:case _s:I="ENVMAP_TYPE_CUBE";break;case ul:I="ENVMAP_TYPE_CUBE_UV"}return I})(t),h=(function(U){let I="ENVMAP_MODE_REFLECTION";return U.envMap&&U.envMapMode===_s&&(I="ENVMAP_MODE_REFRACTION"),I})(t),d=(function(U){let I="ENVMAP_BLENDING_NONE";if(U.envMap)switch(U.combine){case 0:I="ENVMAP_BLENDING_MULTIPLY";break;case 1:I="ENVMAP_BLENDING_MIX";break;case 2:I="ENVMAP_BLENDING_ADD"}return I})(t),u=(function(U){let I=U.envMapCubeUVHeight;if(I===null)return null;let G=Math.log2(I)-2,k=1/I;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:k,maxMip:G}})(t),p=(function(U){return[U.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",U.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)})(t),f=(function(U){let I=[];for(let G in U){let k=U[G];k!==!1&&I.push("#define "+G+" "+k)}return I.join(`
`)})(s),x=r.createProgram(),m,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ta).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ta).join(`
`),v.length>0&&(v+=`
`)):(m=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),v=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?He.tonemapping_pars_fragment:"",t.toneMapping!==0?F1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,O1("linearToOutputTexel",t.outputColorSpace),z1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),a=Lh(a),a=_p(a,t),a=yp(a,t),o=Lh(o),o=_p(o,t),o=yp(o,t),a=Mp(a),o=Mp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=g+m+a,y=g+v+o,A=gp(r,r.VERTEX_SHADER,_),T=gp(r,r.FRAGMENT_SHADER,y);function L(U){if(n.debug.checkShaderErrors){let I=r.getProgramInfoLog(x).trim(),G=r.getShaderInfoLog(A).trim(),k=r.getShaderInfoLog(T).trim(),W=!0,Y=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,A,T);else{let Q=xp(r,A,"vertex"),ie=xp(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+I+`
`+Q+`
`+ie)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):G!==""&&k!==""||(Y=!1);Y&&(U.diagnostics={runnable:W,programLog:I,vertexShader:{log:G,prefix:m},fragmentShader:{log:k,prefix:v}})}r.deleteShader(A),r.deleteShader(T),N=new vs(r,x),E=(function(I,G){let k={},W=I.getProgramParameter(G,I.ACTIVE_ATTRIBUTES);for(let Y=0;Y<W;Y++){let Q=I.getActiveAttrib(G,Y),ie=Q.name,le=1;Q.type===I.FLOAT_MAT2&&(le=2),Q.type===I.FLOAT_MAT3&&(le=3),Q.type===I.FLOAT_MAT4&&(le=4),k[ie]={type:Q.type,location:I.getAttribLocation(G,ie),locationSize:le}}return k})(r,x)}let N,E;r.attachShader(x,A),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x),this.getUniforms=function(){return N===void 0&&L(this),N},this.getAttributes=function(){return E===void 0&&L(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,37297)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=T,this}function X1(n,e,t,i,r,s,a){let o=new da,l=new Ih,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,g,_,y){let A=_.fog,T=y.geometry,L=m.isMeshStandardMaterial?_.environment:null,N=(m.isMeshStandardMaterial?t:e).get(m.envMap||L),E=N&&N.mapping===ul?N.image.height:null,b=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let U=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,I=U!==void 0?U.length:0,G,k,W,Y,Q=0;if(T.morphAttributes.position!==void 0&&(Q=1),T.morphAttributes.normal!==void 0&&(Q=2),T.morphAttributes.color!==void 0&&(Q=3),b){let Wt=an[b];G=Wt.vertexShader,k=Wt.fragmentShader}else G=m.vertexShader,k=m.fragmentShader,l.update(m),W=l.getVertexShaderID(m),Y=l.getFragmentShaderID(m);let ie=n.getRenderTarget(),le=n.state.buffers.depth.getReversed(),V=y.isInstancedMesh===!0,j=y.isBatchedMesh===!0,K=!!m.map,re=!!m.matcap,ae=!!N,he=!!m.aoMap,P=!!m.lightMap,C=!!m.bumpMap,z=!!m.normalMap,F=!!m.displacementMap,M=!!m.emissiveMap,S=!!m.metalnessMap,w=!!m.roughnessMap,R=m.anisotropy>0,B=m.clearcoat>0,X=m.dispersion>0,H=m.iridescence>0,Z=m.sheen>0,te=m.transmission>0,$=R&&!!m.anisotropyMap,se=B&&!!m.clearcoatMap,ue=B&&!!m.clearcoatNormalMap,ve=B&&!!m.clearcoatRoughnessMap,ye=H&&!!m.iridescenceMap,ce=H&&!!m.iridescenceThicknessMap,ge=Z&&!!m.sheenColorMap,me=Z&&!!m.sheenRoughnessMap,Ee=!!m.specularMap,Ce=!!m.specularColorMap,Ie=!!m.specularIntensityMap,xe=te&&!!m.transmissionMap,Ne=te&&!!m.thicknessMap,Xe=!!m.gradientMap,Ft=!!m.alphaMap,zt=m.alphaTest>0,mt=!!m.alphaHash,kt=!!m.extensions,$t=0;m.toneMapped&&(ie!==null&&ie.isXRRenderTarget!==!0||($t=n.toneMapping));let q={shaderID:b,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:k,defines:m.defines,customVertexShaderID:W,customFragmentShaderID:Y,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:j,batchingColor:j&&y._colorsTexture!==null,instancing:V,instancingColor:V&&y.instanceColor!==null,instancingMorph:V&&y.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:As,alphaToCoverage:!!m.alphaToCoverage,map:K,matcap:re,envMap:ae,envMapMode:ae&&N.mapping,envMapCubeUVHeight:E,aoMap:he,lightMap:P,bumpMap:C,normalMap:z,displacementMap:u&&F,emissiveMap:M,normalMapObjectSpace:z&&m.normalMapType===1,normalMapTangentSpace:z&&m.normalMapType===0,metalnessMap:S,roughnessMap:w,anisotropy:R,anisotropyMap:$,clearcoat:B,clearcoatMap:se,clearcoatNormalMap:ue,clearcoatRoughnessMap:ve,dispersion:X,iridescence:H,iridescenceMap:ye,iridescenceThicknessMap:ce,sheen:Z,sheenColorMap:ge,sheenRoughnessMap:me,specularMap:Ee,specularColorMap:Ce,specularIntensityMap:Ie,transmission:te,transmissionMap:xe,thicknessMap:Ne,gradientMap:Xe,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ft,alphaTest:zt,alphaHash:mt,combine:m.combine,mapUv:K&&x(m.map.channel),aoMapUv:he&&x(m.aoMap.channel),lightMapUv:P&&x(m.lightMap.channel),bumpMapUv:C&&x(m.bumpMap.channel),normalMapUv:z&&x(m.normalMap.channel),displacementMapUv:F&&x(m.displacementMap.channel),emissiveMapUv:M&&x(m.emissiveMap.channel),metalnessMapUv:S&&x(m.metalnessMap.channel),roughnessMapUv:w&&x(m.roughnessMap.channel),anisotropyMapUv:$&&x(m.anisotropyMap.channel),clearcoatMapUv:se&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:me&&x(m.sheenRoughnessMap.channel),specularMapUv:Ee&&x(m.specularMap.channel),specularColorMapUv:Ce&&x(m.specularColorMap.channel),specularIntensityMapUv:Ie&&x(m.specularIntensityMap.channel),transmissionMapUv:xe&&x(m.transmissionMap.channel),thicknessMapUv:Ne&&x(m.thicknessMap.channel),alphaMapUv:Ft&&x(m.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(z||R),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!T.attributes.uv&&(K||Ft),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:le,skinning:y.isSkinnedMesh===!0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:Q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:$t,decodeVideoTexture:K&&m.map.isVideoTexture===!0&&Ye.getTransfer(m.map.colorSpace)===Je,decodeVideoTextureEmissive:M&&m.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(m.emissiveMap.colorSpace)===Je,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:kt&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&m.extensions.multiDraw===!0||j)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)v.push(g),v.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,_){g.push(_.precision),g.push(_.outputColorSpace),g.push(_.envMapMode),g.push(_.envMapCubeUVHeight),g.push(_.mapUv),g.push(_.alphaMapUv),g.push(_.lightMapUv),g.push(_.aoMapUv),g.push(_.bumpMapUv),g.push(_.normalMapUv),g.push(_.displacementMapUv),g.push(_.emissiveMapUv),g.push(_.metalnessMapUv),g.push(_.roughnessMapUv),g.push(_.anisotropyMapUv),g.push(_.clearcoatMapUv),g.push(_.clearcoatNormalMapUv),g.push(_.clearcoatRoughnessMapUv),g.push(_.iridescenceMapUv),g.push(_.iridescenceThicknessMapUv),g.push(_.sheenColorMapUv),g.push(_.sheenRoughnessMapUv),g.push(_.specularMapUv),g.push(_.specularColorMapUv),g.push(_.specularIntensityMapUv),g.push(_.transmissionMapUv),g.push(_.thicknessMapUv),g.push(_.combine),g.push(_.fogExp2),g.push(_.sizeAttenuation),g.push(_.morphTargetsCount),g.push(_.morphAttributeCount),g.push(_.numDirLights),g.push(_.numPointLights),g.push(_.numSpotLights),g.push(_.numSpotLightMaps),g.push(_.numHemiLights),g.push(_.numRectAreaLights),g.push(_.numDirLightShadows),g.push(_.numPointLightShadows),g.push(_.numSpotLightShadows),g.push(_.numSpotLightShadowsWithMaps),g.push(_.numLightProbes),g.push(_.shadowMapType),g.push(_.toneMapping),g.push(_.numClippingPlanes),g.push(_.numClipIntersection),g.push(_.depthPacking)})(v,m),(function(g,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),g.push(o.mask)})(v,m),v.push(n.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],g;if(v){let _=an[v];g=I0.clone(_.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,v){let g;for(let _=0,y=h.length;_<y;_++){let A=h[_];if(A.cacheKey===v){g=A,++g.usedTimes;break}}return g===void 0&&(g=new W1(n,v,m,s),h.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function q1(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Y1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Sp(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,d){let u=n[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},n[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Y1),i.length>1&&i.sort(o||wp),r.length>1&&r.sort(o||wp)}}}function Z1(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Sp,n.set(e,[r])):t>=i.length?(r=new Sp,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function J1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Oe};break;case"SpotLight":t={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O}}return n[e.id]=t,t}}}function $1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Q1(n){let e=new J1,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new O);let r=new O,s=new Te,a=new Te;return{setup:function(o){let l=0,c=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,u=0,p=0,f=0,x=0,m=0,v=0,g=0,_=0,y=0,A=0;o.sort($1);for(let L=0,N=o.length;L<N;L++){let E=o[L],b=E.color,U=E.intensity,I=E.distance,G=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)l+=b.r*U,c+=b.g*U,h+=b.b*U;else if(E.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(E.sh.coefficients[k],U);A++}else if(E.isDirectionalLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,Y=t.get(E);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.directionalShadow[d]=Y,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=E.shadow.matrix,m++}i.directional[d]=k,d++}else if(E.isSpotLight){let k=e.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(b).multiplyScalar(U),k.distance=I,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,i.spot[p]=k;let W=E.shadow;if(E.map&&(i.spotLightMap[_]=E.map,_++,W.updateMatrices(E),E.castShadow&&y++),i.spotLightMatrix[p]=W.matrix,E.castShadow){let Y=t.get(E);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=G,g++}p++}else if(E.isRectAreaLight){let k=e.get(E);k.color.copy(b).multiplyScalar(U),k.halfWidth.set(.5*E.width,0,0),k.halfHeight.set(0,.5*E.height,0),i.rectArea[f]=k,f++}else if(E.isPointLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let W=E.shadow,Y=t.get(E);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,i.pointShadow[u]=Y,i.pointShadowMap[u]=G,i.pointShadowMatrix[u]=E.shadow.matrix,v++}i.point[u]=k,u++}else if(E.isHemisphereLight){let k=e.get(E);k.skyColor.copy(E.color).multiplyScalar(U),k.groundColor.copy(E.groundColor).multiplyScalar(U),i.hemi[x]=k,x++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let T=i.hash;T.directionalLength===d&&T.pointLength===u&&T.spotLength===p&&T.rectAreaLength===f&&T.hemiLength===x&&T.numDirectionalShadows===m&&T.numPointShadows===v&&T.numSpotShadows===g&&T.numSpotMaps===_&&T.numLightProbes===A||(i.directional.length=d,i.spot.length=p,i.rectArea.length=f,i.point.length=u,i.hemi.length=x,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=g+_-y,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=A,T.directionalLength=d,T.pointLength=u,T.spotLength=p,T.rectAreaLength=f,T.hemiLength=x,T.numDirectionalShadows=m,T.numPointShadows=v,T.numSpotShadows=g,T.numSpotMaps=_,T.numLightProbes=A,i.version=K1++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let x=0,m=o.length;x<m;x++){let v=o[x];if(v.isDirectionalLight){let g=i.directional[c];g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(f),c++}else if(v.isSpotLight){let g=i.spot[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let g=i.rectArea[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),g.halfWidth.set(.5*v.width,0,0),g.halfHeight.set(0,.5*v.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let g=i.point[h];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let g=i.hemi[p];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(f),p++}}},state:i}}function Tp(n){let e=new Q1(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function eg(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new Tp(n),e.set(t,[s])):i>=r.length?(s=new Tp(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function tg(n,e,t){let i=new Ss,r=new de,s=new de,a=new at,o=new Uh({depthPacking:3201}),l=new Nh,c={},h=t.maxTextureSize,d={[_u]:1,[km]:0,[Ji]:2},u=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new $e;f.setAttribute("position",new hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ut(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function g(T,L){let N=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cn(r.x,r.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(L,null,N,u,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(L,null,N,p,x,null)}function _(T,L,N,E){let b=null,U=N.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)b=U;else if(b=N.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let I=b.uuid,G=L.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let W=k[G];W===void 0&&(W=b.clone(),k[G]=W,L.addEventListener("dispose",A)),b=W}return b.visible=L.visible,b.wireframe=L.wireframe,b.side=E===3?L.shadowSide!==null?L.shadowSide:L.side:L.shadowSide!==null?L.shadowSide:d[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0&&(n.properties.get(b).light=N),b}function y(T,L,N,E,b){if(T.visible===!1)return;if(T.layers.test(L.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===3)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld);let I=e.update(T),G=T.material;if(Array.isArray(G)){let k=I.groups;for(let W=0,Y=k.length;W<Y;W++){let Q=k[W],ie=G[Q.materialIndex];if(ie&&ie.visible){let le=_(T,ie,E,b);T.onBeforeShadow(n,T,L,N,I,le,Q),n.renderBufferDirect(N,null,I,le,T,Q),T.onAfterShadow(n,T,L,N,I,le,Q)}}}else if(G.visible){let k=_(T,G,E,b);T.onBeforeShadow(n,T,L,N,I,k,null),n.renderBufferDirect(N,null,I,k,T,null),T.onAfterShadow(n,T,L,N,I,k,null)}}let U=T.children;for(let I=0,G=U.length;I<G;I++)y(U[I],L,N,E,b)}function A(T){T.target.removeEventListener("dispose",A);for(let L in c){let N=c[L],E=T.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}this.render=function(T,L,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let E=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),I=n.state;I.setBlending(0),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let G=v!==3&&this.type===3,k=v===3&&this.type!==3;for(let W=0,Y=T.length;W<Y;W++){let Q=T[W],ie=Q.shadow;if(ie===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;r.copy(ie.mapSize);let le=ie.getFrameExtents();if(r.multiply(le),s.copy(ie.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/le.x),r.x=s.x*le.x,ie.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/le.y),r.y=s.y*le.y,ie.mapSize.y=s.y)),ie.map===null||G===!0||k===!0){let j=this.type!==3?{minFilter:ji,magFilter:ji}:{};ie.map!==null&&ie.map.dispose(),ie.map=new Cn(r.x,r.y,j),ie.map.texture.name=Q.name+".shadowMap",ie.camera.updateProjectionMatrix()}n.setRenderTarget(ie.map),n.clear();let V=ie.getViewportCount();for(let j=0;j<V;j++){let K=ie.getViewport(j);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),I.viewport(a),ie.updateMatrices(Q,j),i=ie.getFrustum(),y(L,N,ie.camera,Q,this.type)}ie.isPointLightShadow!==!0&&this.type===3&&g(ie,N),ie.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(E,b,U)}}function ng(n,e){let t=new function(){let w=!1,R=new at,B=null,X=new at(0,0,0,0);return{setMask:function(H){B===H||w||(n.colorMask(H,H,H,H),B=H)},setLocked:function(H){w=H},setClear:function(H,Z,te,$,se){se===!0&&(H*=$,Z*=$,te*=$),R.set(H,Z,te,$),X.equals(R)===!1&&(n.clearColor(H,Z,te,$),X.copy(R))},reset:function(){w=!1,B=null,X.set(-1,0,0,0)}}},i=new function(){let w=!1,R=!1,B=null,X=null,H=null;return{setReversed:function(Z){if(R!==Z){let te=e.get("EXT_clip_control");R?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);let $=H;H=null,this.setClear($)}R=Z},getReversed:function(){return R},setTest:function(Z){Z?ae(n.DEPTH_TEST):he(n.DEPTH_TEST)},setMask:function(Z){B===Z||w||(n.depthMask(Z),B=Z)},setFunc:function(Z){if(R&&(Z=ig[Z]),X!==Z){switch(Z){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}X=Z}},setLocked:function(Z){w=Z},setClear:function(Z){H!==Z&&(R&&(Z=1-Z),n.clearDepth(Z),H=Z)},reset:function(){w=!1,B=null,X=null,H=null,R=!1}}},r=new function(){let w=!1,R=null,B=null,X=null,H=null,Z=null,te=null,$=null,se=null;return{setTest:function(ue){w||(ue?ae(n.STENCIL_TEST):he(n.STENCIL_TEST))},setMask:function(ue){R===ue||w||(n.stencilMask(ue),R=ue)},setFunc:function(ue,ve,ye){B===ue&&X===ve&&H===ye||(n.stencilFunc(ue,ve,ye),B=ue,X=ve,H=ye)},setOp:function(ue,ve,ye){Z===ue&&te===ve&&$===ye||(n.stencilOp(ue,ve,ye),Z=ue,te=ve,$=ye)},setLocked:function(ue){w=ue},setClear:function(ue){se!==ue&&(n.clearStencil(ue),se=ue)},reset:function(){w=!1,R=null,B=null,X=null,H=null,Z=null,te=null,$=null,se=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,x=null,m=null,v=null,g=null,_=null,y=new Oe(0,0,0),A=0,T=!1,L=null,N=null,E=null,b=null,U=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,k=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=k>=1):W.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=k>=2);let Y=null,Q={},ie=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),V=new at().fromArray(ie),j=new at().fromArray(le);function K(w,R,B,X){let H=new Uint8Array(4),Z=n.createTexture();n.bindTexture(w,Z),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<B;te++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(R,0,n.RGBA,1,1,X,0,n.RGBA,n.UNSIGNED_BYTE,H):n.texImage2D(R+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,H);return Z}let re={};function ae(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function he(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}re[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),ae(n.DEPTH_TEST),i.setFunc(3),F(!1),M(1),ae(n.CULL_FACE),z(0);let P={[Er]:n.FUNC_ADD,[Bm]:n.FUNC_SUBTRACT,[Hm]:n.FUNC_REVERSE_SUBTRACT};P[103]=n.MIN,P[104]=n.MAX;let C={[Vm]:n.ZERO,[Gm]:n.ONE,[Wm]:n.SRC_COLOR,[Gc]:n.SRC_ALPHA,[Jm]:n.SRC_ALPHA_SATURATE,[Ym]:n.DST_COLOR,[Xm]:n.DST_ALPHA,[jm]:n.ONE_MINUS_SRC_COLOR,[Wc]:n.ONE_MINUS_SRC_ALPHA,[Zm]:n.ONE_MINUS_DST_COLOR,[qm]:n.ONE_MINUS_DST_ALPHA,[Km]:n.CONSTANT_COLOR,[$m]:n.ONE_MINUS_CONSTANT_COLOR,[Qm]:n.CONSTANT_ALPHA,[e0]:n.ONE_MINUS_CONSTANT_ALPHA};function z(w,R,B,X,H,Z,te,$,se,ue){if(w!==0){if(u===!1&&(ae(n.BLEND),u=!0),w===5)H=H||R,Z=Z||B,te=te||X,R===f&&H===v||(n.blendEquationSeparate(P[R],P[H]),f=R,v=H),B===x&&X===m&&Z===g&&te===_||(n.blendFuncSeparate(C[B],C[X],C[Z],C[te]),x=B,m=X,g=Z,_=te),$.equals(y)!==!1&&se===A||(n.blendColor($.r,$.g,$.b,se),y.copy($),A=se),p=w,T=!1;else if(w!==p||ue!==T){if(f===Er&&v===Er||(n.blendEquation(n.FUNC_ADD),f=Er,v=Er),ue)switch(w){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}x=null,m=null,g=null,_=null,y.set(0,0,0),A=0,p=w,T=ue}}else u===!0&&(he(n.BLEND),u=!1)}function F(w){L!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),L=w)}function M(w){w!==0?(ae(n.CULL_FACE),w!==N&&(w===1?n.cullFace(n.BACK):w===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):he(n.CULL_FACE),N=w}function S(w,R,B){w?(ae(n.POLYGON_OFFSET_FILL),b===R&&U===B||(n.polygonOffset(R,B),b=R,U=B)):he(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:ae,disable:he,bindFramebuffer:function(w,R){return l[w]!==R&&(n.bindFramebuffer(w,R),l[w]=R,w===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=R),w===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(w,R){let B=h,X=!1;if(w){B=c.get(R),B===void 0&&(B=[],c.set(R,B));let H=w.textures;if(B.length!==H.length||B[0]!==n.COLOR_ATTACHMENT0){for(let Z=0,te=H.length;Z<te;Z++)B[Z]=n.COLOR_ATTACHMENT0+Z;B.length=H.length,X=!0}}else B[0]!==n.BACK&&(B[0]=n.BACK,X=!0);X&&n.drawBuffers(B)},useProgram:function(w){return d!==w&&(n.useProgram(w),d=w,!0)},setBlending:z,setMaterial:function(w,R){w.side===2?he(n.CULL_FACE):ae(n.CULL_FACE);let B=w.side===1;R&&(B=!B),F(B),w.blending===1&&w.transparent===!1?z(0):z(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let X=w.stencilWrite;r.setTest(X),X&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),S(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):he(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:M,setLineWidth:function(w){w!==E&&(G&&n.lineWidth(w),E=w)},setPolygonOffset:S,setScissorTest:function(w){w?ae(n.SCISSOR_TEST):he(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+I-1),Y!==w&&(n.activeTexture(w),Y=w)},bindTexture:function(w,R,B){B===void 0&&(B=Y===null?n.TEXTURE0+I-1:Y);let X=Q[B];X===void 0&&(X={type:void 0,texture:void 0},Q[B]=X),X.type===w&&X.texture===R||(Y!==B&&(n.activeTexture(B),Y=B),n.bindTexture(w,R||re[w]),X.type=w,X.texture=R)},unbindTexture:function(){let w=Q[Y];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,R){let B=a.get(R);B===void 0&&(B=new WeakMap,a.set(R,B));let X=B.get(w);X===void 0&&(X=n.getUniformBlockIndex(R,w.name),B.set(w,X))},uniformBlockBinding:function(w,R){let B=a.get(R).get(w);s.get(R)!==B&&(n.uniformBlockBinding(R,B,w.__bindingPointIndex),s.set(R,B))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){V.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),V.copy(w))},viewport:function(w){j.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),j.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},Y=null,Q={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,x=null,m=null,v=null,g=null,_=null,y=new Oe(0,0,0),A=0,T=!1,L=null,N=null,E=null,b=null,U=null,V.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Ep(n,e,t,i){let r=(function(s){switch(s){case Kn:case Vp:return{byteLength:1,components:1};case ca:case Gp:case ba:return{byteLength:2,components:1};case Mu:case bu:return{byteLength:2,components:4};case Rr:case yu:case ln:return{byteLength:4,components:1};case Wp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case jp:case qp:return n*e;case Yp:return n*e*2;case wu:case Su:return n*e/r.components*r.byteLength;case Zp:case Tu:return n*e*2/r.components*r.byteLength;case Xp:return n*e*3/r.components*r.byteLength;case cn:case Eu:return n*e*4/r.components*r.byteLength;case Uo:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:case $c:return Math.max(n,16)*Math.max(e,8)/4;case Zc:case Kc:return Math.max(n,8)*Math.max(e,8)/2;case Qc:case eh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case th:case ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case rh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case lh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ch:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case zo:case gh:case vh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jp:case xh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _h:case yh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rg(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,C){return p?new OffscreenCanvas(P,C):ua("canvas")}function x(P,C,z){let F=1,M=he(P);if((M.width>z||M.height>z)&&(F=z/Math.max(M.width,M.height)),F<1){if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let S=Math.floor(F*M.width),w=Math.floor(F*M.height);d===void 0&&(d=f(S,w));let R=C?f(S,w):d;return R.width=S,R.height=w,R.getContext("2d").drawImage(P,0,0,S,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+S+"x"+w+")."),R}return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),P}return P}function m(P){return P.generateMipmaps}function v(P){n.generateMipmap(P)}function g(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,C,z,F,M=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let S=C;if(C===n.RED&&(z===n.FLOAT&&(S=n.R32F),z===n.HALF_FLOAT&&(S=n.R16F),z===n.UNSIGNED_BYTE&&(S=n.R8)),C===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(S=n.R8UI),z===n.UNSIGNED_SHORT&&(S=n.R16UI),z===n.UNSIGNED_INT&&(S=n.R32UI),z===n.BYTE&&(S=n.R8I),z===n.SHORT&&(S=n.R16I),z===n.INT&&(S=n.R32I)),C===n.RG&&(z===n.FLOAT&&(S=n.RG32F),z===n.HALF_FLOAT&&(S=n.RG16F),z===n.UNSIGNED_BYTE&&(S=n.RG8)),C===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(S=n.RG8UI),z===n.UNSIGNED_SHORT&&(S=n.RG16UI),z===n.UNSIGNED_INT&&(S=n.RG32UI),z===n.BYTE&&(S=n.RG8I),z===n.SHORT&&(S=n.RG16I),z===n.INT&&(S=n.RG32I)),C===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(S=n.RGB8UI),z===n.UNSIGNED_SHORT&&(S=n.RGB16UI),z===n.UNSIGNED_INT&&(S=n.RGB32UI),z===n.BYTE&&(S=n.RGB8I),z===n.SHORT&&(S=n.RGB16I),z===n.INT&&(S=n.RGB32I)),C===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(S=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(S=n.RGBA16UI),z===n.UNSIGNED_INT&&(S=n.RGBA32UI),z===n.BYTE&&(S=n.RGBA8I),z===n.SHORT&&(S=n.RGBA16I),z===n.INT&&(S=n.RGBA32I)),C===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(S=n.RGB9_E5),C===n.RGBA){let w=M?dl:Ye.getTransfer(F);z===n.FLOAT&&(S=n.RGBA32F),z===n.HALF_FLOAT&&(S=n.RGBA16F),z===n.UNSIGNED_BYTE&&(S=w===Je?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(S=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(S=n.RGB5_A1)}return S!==n.R16F&&S!==n.R32F&&S!==n.RG16F&&S!==n.RG32F&&S!==n.RGBA16F&&S!==n.RGBA32F||e.get("EXT_color_buffer_float"),S}function y(P,C){let z;return P?C===null||C===Rr||C===ys?z=n.DEPTH24_STENCIL8:C===ln?z=n.DEPTH32F_STENCIL8:C===ca&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Rr||C===ys?z=n.DEPTH_COMPONENT24:C===ln?z=n.DEPTH_COMPONENT32F:C===ca&&(z=n.DEPTH_COMPONENT16),z}function A(P,C){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==ji&&P.minFilter!==Yt?Math.log2(Math.max(C.width,C.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?C.mipmaps.length:1}function T(P){let C=P.target;C.removeEventListener("dispose",T),(function(z){let F=i.get(z);if(F.__webglInit===void 0)return;let M=z.source,S=u.get(M);if(S){let w=S[F.__cacheKey];w.usedTimes--,w.usedTimes===0&&N(z),Object.keys(S).length===0&&u.delete(M)}i.remove(z)})(C),C.isVideoTexture&&h.delete(C)}function L(P){let C=P.target;C.removeEventListener("dispose",L),(function(z){let F=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let S=0;S<6;S++){if(Array.isArray(F.__webglFramebuffer[S]))for(let w=0;w<F.__webglFramebuffer[S].length;w++)n.deleteFramebuffer(F.__webglFramebuffer[S][w]);else n.deleteFramebuffer(F.__webglFramebuffer[S]);F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer[S])}else{if(Array.isArray(F.__webglFramebuffer))for(let S=0;S<F.__webglFramebuffer.length;S++)n.deleteFramebuffer(F.__webglFramebuffer[S]);else n.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&n.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let S=0;S<F.__webglColorRenderbuffer.length;S++)F.__webglColorRenderbuffer[S]&&n.deleteRenderbuffer(F.__webglColorRenderbuffer[S]);F.__webglDepthRenderbuffer&&n.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let M=z.textures;for(let S=0,w=M.length;S<w;S++){let R=i.get(M[S]);R.__webglTexture&&(n.deleteTexture(R.__webglTexture),a.memory.textures--),i.remove(M[S])}i.remove(z)})(C)}function N(P){let C=i.get(P);n.deleteTexture(C.__webglTexture);let z=P.source;delete u.get(z)[C.__cacheKey],a.memory.textures--}let E=0;function b(P,C){let z=i.get(P);if(P.isVideoTexture&&(function(F){let M=a.render.frame;h.get(F)!==M&&(h.set(F,M),F.update())})(P),P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){let F=P.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void Y(z,P,C);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+C)}let U={[qc]:n.REPEAT,[la]:n.CLAMP_TO_EDGE,[Yc]:n.MIRRORED_REPEAT},I={[ji]:n.NEAREST,[c0]:n.NEAREST_MIPMAP_NEAREST,[ro]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[lc]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},G={[h0]:n.NEVER,[v0]:n.ALWAYS,[u0]:n.LESS,[p0]:n.LEQUAL,[d0]:n.EQUAL,[g0]:n.GEQUAL,[f0]:n.GREATER,[m0]:n.NOTEQUAL};function k(P,C){if(C.type!==ln||e.has("OES_texture_float_linear")!==!1||C.magFilter!==Yt&&C.magFilter!==lc&&C.magFilter!==ro&&C.magFilter!==wi&&C.minFilter!==Yt&&C.minFilter!==lc&&C.minFilter!==ro&&C.minFilter!==wi||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,U[C.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,U[C.wrapT]),P!==n.TEXTURE_3D&&P!==n.TEXTURE_2D_ARRAY||n.texParameteri(P,n.TEXTURE_WRAP_R,U[C.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,I[C.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,I[C.minFilter]),C.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,G[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===ji||C.minFilter!==ro&&C.minFilter!==wi||C.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function W(P,C){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,C.addEventListener("dispose",T));let F=C.source,M=u.get(F);M===void 0&&(M={},u.set(F,M));let S=(function(w){let R=[];return R.push(w.wrapS),R.push(w.wrapT),R.push(w.wrapR||0),R.push(w.magFilter),R.push(w.minFilter),R.push(w.anisotropy),R.push(w.internalFormat),R.push(w.format),R.push(w.type),R.push(w.generateMipmaps),R.push(w.premultiplyAlpha),R.push(w.flipY),R.push(w.unpackAlignment),R.push(w.colorSpace),R.join()})(C);if(S!==P.__cacheKey){M[S]===void 0&&(M[S]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),M[S].usedTimes++;let w=M[P.__cacheKey];w!==void 0&&(M[P.__cacheKey].usedTimes--,w.usedTimes===0&&N(C)),P.__cacheKey=S,P.__webglTexture=M[S].texture}return z}function Y(P,C,z){let F=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(F=n.TEXTURE_3D);let M=W(P,C),S=C.source;t.bindTexture(F,P.__webglTexture,n.TEXTURE0+z);let w=i.get(S);if(S.version!==w.__version||M===!0){t.activeTexture(n.TEXTURE0+z);let R=Ye.getPrimaries(Ye.workingColorSpace),B=C.colorSpace===on?null:Ye.getPrimaries(C.colorSpace),X=C.colorSpace===on||R===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let H=x(C.image,!1,r.maxTextureSize);H=ae(C,H);let Z=s.convert(C.format,C.colorSpace),te=s.convert(C.type),$,se=_(C.internalFormat,Z,te,C.colorSpace,C.isVideoTexture);k(F,C);let ue=C.mipmaps,ve=C.isVideoTexture!==!0,ye=w.__version===void 0||M===!0,ce=S.dataReady,ge=A(C,H);if(C.isDepthTexture)se=y(C.format===Ms,C.type),ye&&(ve?t.texStorage2D(n.TEXTURE_2D,1,se,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,se,H.width,H.height,0,Z,te,null));else if(C.isDataTexture)if(ue.length>0){ve&&ye&&t.texStorage2D(n.TEXTURE_2D,ge,se,ue[0].width,ue[0].height);for(let me=0,Ee=ue.length;me<Ee;me++)$=ue[me],ve?ce&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,$.width,$.height,Z,te,$.data):t.texImage2D(n.TEXTURE_2D,me,se,$.width,$.height,0,Z,te,$.data);C.generateMipmaps=!1}else ve?(ye&&t.texStorage2D(n.TEXTURE_2D,ge,se,H.width,H.height),ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,H.width,H.height,Z,te,H.data)):t.texImage2D(n.TEXTURE_2D,0,se,H.width,H.height,0,Z,te,H.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ve&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,se,ue[0].width,ue[0].height,H.depth);for(let me=0,Ee=ue.length;me<Ee;me++)if($=ue[me],C.format!==cn)if(Z!==null)if(ve){if(ce)if(C.layerUpdates.size>0){let Ce=Ep($.width,$.height,C.format,C.type);for(let Ie of C.layerUpdates){let xe=$.data.subarray(Ie*Ce/$.data.BYTES_PER_ELEMENT,(Ie+1)*Ce/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ie,$.width,$.height,1,Z,xe)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,$.width,$.height,H.depth,Z,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,se,$.width,$.height,H.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,$.width,$.height,H.depth,Z,te,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,se,$.width,$.height,H.depth,0,Z,te,$.data)}else{ve&&ye&&t.texStorage2D(n.TEXTURE_2D,ge,se,ue[0].width,ue[0].height);for(let me=0,Ee=ue.length;me<Ee;me++)$=ue[me],C.format!==cn?Z!==null?ve?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,$.width,$.height,Z,$.data):t.compressedTexImage2D(n.TEXTURE_2D,me,se,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?ce&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,$.width,$.height,Z,te,$.data):t.texImage2D(n.TEXTURE_2D,me,se,$.width,$.height,0,Z,te,$.data)}else if(C.isDataArrayTexture)if(ve){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,se,H.width,H.height,H.depth),ce)if(C.layerUpdates.size>0){let me=Ep(H.width,H.height,C.format,C.type);for(let Ee of C.layerUpdates){let Ce=H.data.subarray(Ee*me/H.data.BYTES_PER_ELEMENT,(Ee+1)*me/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,H.width,H.height,1,Z,te,Ce)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,Z,te,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,H.width,H.height,H.depth,0,Z,te,H.data);else if(C.isData3DTexture)ve?(ye&&t.texStorage3D(n.TEXTURE_3D,ge,se,H.width,H.height,H.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,Z,te,H.data)):t.texImage3D(n.TEXTURE_3D,0,se,H.width,H.height,H.depth,0,Z,te,H.data);else if(C.isFramebufferTexture){if(ye)if(ve)t.texStorage2D(n.TEXTURE_2D,ge,se,H.width,H.height);else{let me=H.width,Ee=H.height;for(let Ce=0;Ce<ge;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,se,me,Ee,0,Z,te,null),me>>=1,Ee>>=1}}else if(ue.length>0){if(ve&&ye){let me=he(ue[0]);t.texStorage2D(n.TEXTURE_2D,ge,se,me.width,me.height)}for(let me=0,Ee=ue.length;me<Ee;me++)$=ue[me],ve?ce&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Z,te,$):t.texImage2D(n.TEXTURE_2D,me,se,Z,te,$);C.generateMipmaps=!1}else if(ve){if(ye){let me=he(H);t.texStorage2D(n.TEXTURE_2D,ge,se,me.width,me.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Z,te,H)}else t.texImage2D(n.TEXTURE_2D,0,se,Z,te,H);m(C)&&v(F),w.__version=S.version,C.onUpdate&&C.onUpdate(C)}P.__version=C.version}function Q(P,C,z,F,M,S){let w=s.convert(z.format,z.colorSpace),R=s.convert(z.type),B=_(z.internalFormat,w,R,z.colorSpace),X=i.get(C),H=i.get(z);if(H.__renderTarget=C,!X.__hasExternalTextures){let Z=Math.max(1,C.width>>S),te=Math.max(1,C.height>>S);M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?t.texImage3D(M,S,B,Z,te,C.depth,0,w,R,null):t.texImage2D(M,S,B,Z,te,0,w,R,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),re(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,M,H.__webglTexture,0,K(C)):(M===n.TEXTURE_2D||M>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,M,H.__webglTexture,S),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(P,C,z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),C.depthBuffer){let F=C.depthTexture,M=F&&F.isDepthTexture?F.type:null,S=y(C.stencilBuffer,M),w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=K(C);re(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,R,S,C.width,C.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,R,S,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,S,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,P)}else{let F=C.textures;for(let M=0;M<F.length;M++){let S=F[M],w=s.convert(S.format,S.colorSpace),R=s.convert(S.type),B=_(S.internalFormat,w,R,S.colorSpace),X=K(C);z&&re(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,B,C.width,C.height):re(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,B,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,B,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(P){let C=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==P.depthTexture){let F=P.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),F){let M=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,F.removeEventListener("dispose",M)};F.addEventListener("dispose",M),C.__depthDisposeCallback=M}C.__boundDepthTexture=F}if(P.depthTexture&&!C.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");(function(F,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!M.depthTexture||!M.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let S=i.get(M.depthTexture);S.__renderTarget=M,S.__webglTexture&&M.depthTexture.image.width===M.width&&M.depthTexture.image.height===M.height||(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),b(M.depthTexture,0);let w=S.__webglTexture,R=K(M);if(M.depthTexture.format===ha)re(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(M.depthTexture.format!==Ms)throw new Error("Unknown depthTexture format");re(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(C.__webglFramebuffer,P)}else if(z){C.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[F]),C.__webglDepthbuffer[F]===void 0)C.__webglDepthbuffer[F]=n.createRenderbuffer(),ie(C.__webglDepthbuffer[F],P,!1);else{let M=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=C.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,S),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,S)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ie(C.__webglDepthbuffer,P,!1);else{let F=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,M=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,M),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,M)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let V=[],j=[];function K(P){return Math.min(r.maxSamples,P.samples)}function re(P){let C=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ae(P,C){let z=P.colorSpace,F=P.format,M=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==As&&z!==on&&(Ye.getTransfer(z)===Je?F===cn&&M===Kn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),C}function he(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=function(){let P=E;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),E+=1,P},this.resetTextureUnits=function(){E=0},this.setTexture2D=b,this.setTexture2DArray=function(P,C){let z=i.get(P);P.version>0&&z.__version!==P.version?Y(z,P,C):t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+C)},this.setTexture3D=function(P,C){let z=i.get(P);P.version>0&&z.__version!==P.version?Y(z,P,C):t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+C)},this.setTextureCube=function(P,C){let z=i.get(P);P.version>0&&z.__version!==P.version?(function(F,M,S){if(M.image.length!==6)return;let w=W(F,M),R=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+S);let B=i.get(R);if(R.version!==B.__version||w===!0){t.activeTexture(n.TEXTURE0+S);let X=Ye.getPrimaries(Ye.workingColorSpace),H=M.colorSpace===on?null:Ye.getPrimaries(M.colorSpace),Z=M.colorSpace===on||X===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let te=M.isCompressedTexture||M.image[0].isCompressedTexture,$=M.image[0]&&M.image[0].isDataTexture,se=[];for(let xe=0;xe<6;xe++)se[xe]=te||$?$?M.image[xe].image:M.image[xe]:x(M.image[xe],!0,r.maxCubemapSize),se[xe]=ae(M,se[xe]);let ue=se[0],ve=s.convert(M.format,M.colorSpace),ye=s.convert(M.type),ce=_(M.internalFormat,ve,ye,M.colorSpace),ge=M.isVideoTexture!==!0,me=B.__version===void 0||w===!0,Ee=R.dataReady,Ce,Ie=A(M,ue);if(k(n.TEXTURE_CUBE_MAP,M),te){ge&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ce,ue.width,ue.height);for(let xe=0;xe<6;xe++){Ce=se[xe].mipmaps;for(let Ne=0;Ne<Ce.length;Ne++){let Xe=Ce[Ne];M.format!==cn?ve!==null?ge?Ee&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,0,0,Xe.width,Xe.height,ve,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,ce,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,0,0,Xe.width,Xe.height,ve,ye,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne,ce,Xe.width,Xe.height,0,ve,ye,Xe.data)}}}else{if(Ce=M.mipmaps,ge&&me){Ce.length>0&&Ie++;let xe=he(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ce,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if($){ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,se[xe].width,se[xe].height,ve,ye,se[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,se[xe].width,se[xe].height,0,ve,ye,se[xe].data);for(let Ne=0;Ne<Ce.length;Ne++){let Xe=Ce[Ne].image[xe].image;ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,0,0,Xe.width,Xe.height,ve,ye,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,ce,Xe.width,Xe.height,0,ve,ye,Xe.data)}}else{ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ve,ye,se[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ce,ve,ye,se[xe]);for(let Ne=0;Ne<Ce.length;Ne++){let Xe=Ce[Ne];ge?Ee&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,0,0,ve,ye,Xe.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ne+1,ce,ve,ye,Xe.image[xe])}}}m(M)&&v(n.TEXTURE_CUBE_MAP),B.__version=R.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version})(z,P,C):t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+C)},this.rebindTextures=function(P,C,z){let F=i.get(P);C!==void 0&&Q(F.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&le(P)},this.setupRenderTarget=function(P){let C=P.texture,z=i.get(P),F=i.get(C);P.addEventListener("dispose",L);let M=P.textures,S=P.isWebGLCubeRenderTarget===!0,w=M.length>1;if(w||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=C.version,a.memory.textures++),S){z.__webglFramebuffer=[];for(let R=0;R<6;R++)if(C.mipmaps&&C.mipmaps.length>0){z.__webglFramebuffer[R]=[];for(let B=0;B<C.mipmaps.length;B++)z.__webglFramebuffer[R][B]=n.createFramebuffer()}else z.__webglFramebuffer[R]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){z.__webglFramebuffer=[];for(let R=0;R<C.mipmaps.length;R++)z.__webglFramebuffer[R]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(w)for(let R=0,B=M.length;R<B;R++){let X=i.get(M[R]);X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&re(P)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let R=0;R<M.length;R++){let B=M[R];z.__webglColorRenderbuffer[R]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[R]);let X=s.convert(B.format,B.colorSpace),H=s.convert(B.type),Z=_(B.internalFormat,X,H,B.colorSpace,P.isXRRenderTarget===!0),te=K(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,Z,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+R,n.RENDERBUFFER,z.__webglColorRenderbuffer[R])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(S){t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),k(n.TEXTURE_CUBE_MAP,C);for(let R=0;R<6;R++)if(C.mipmaps&&C.mipmaps.length>0)for(let B=0;B<C.mipmaps.length;B++)Q(z.__webglFramebuffer[R][B],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+R,B);else Q(z.__webglFramebuffer[R],P,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);m(C)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let R=0,B=M.length;R<B;R++){let X=M[R],H=i.get(X);t.bindTexture(n.TEXTURE_2D,H.__webglTexture),k(n.TEXTURE_2D,X),Q(z.__webglFramebuffer,P,X,n.COLOR_ATTACHMENT0+R,n.TEXTURE_2D,0),m(X)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let R=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(R=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(R,F.__webglTexture),k(R,C),C.mipmaps&&C.mipmaps.length>0)for(let B=0;B<C.mipmaps.length;B++)Q(z.__webglFramebuffer[B],P,C,n.COLOR_ATTACHMENT0,R,B);else Q(z.__webglFramebuffer,P,C,n.COLOR_ATTACHMENT0,R,0);m(C)&&v(R),t.unbindTexture()}P.depthBuffer&&le(P)},this.updateRenderTargetMipmap=function(P){let C=P.textures;for(let z=0,F=C.length;z<F;z++){let M=C[z];if(m(M)){let S=g(P),w=i.get(M).__webglTexture;t.bindTexture(S,w),v(S),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(P){if(P.samples>0){if(re(P)===!1){let C=P.textures,z=P.width,F=P.height,M=n.COLOR_BUFFER_BIT,S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(P),R=C.length>1;if(R)for(let B=0;B<C.length;B++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let B=0;B<C.length;B++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(M|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(M|=n.STENCIL_BUFFER_BIT)),R){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[B]);let X=i.get(C[B]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,X,0)}n.blitFramebuffer(0,0,z,F,0,0,z,F,M,n.NEAREST),l===!0&&(V.length=0,j.length=0,V.push(n.COLOR_ATTACHMENT0+B),P.depthBuffer&&P.resolveDepthBuffer===!1&&(V.push(S),j.push(S),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,V))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),R)for(let B=0;B<C.length;B++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.RENDERBUFFER,w.__webglColorRenderbuffer[B]);let X=i.get(C[B]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+B,n.TEXTURE_2D,X,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let C=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=re}function sg(n,e){return{convert:function(t,i=""){let r,s=Ye.getTransfer(i);if(t===Kn)return n.UNSIGNED_BYTE;if(t===Mu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===bu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Wp)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Vp)return n.BYTE;if(t===Gp)return n.SHORT;if(t===ca)return n.UNSIGNED_SHORT;if(t===yu)return n.INT;if(t===Rr)return n.UNSIGNED_INT;if(t===ln)return n.FLOAT;if(t===ba)return n.HALF_FLOAT;if(t===jp)return n.ALPHA;if(t===Xp)return n.RGB;if(t===cn)return n.RGBA;if(t===qp)return n.LUMINANCE;if(t===Yp)return n.LUMINANCE_ALPHA;if(t===ha)return n.DEPTH_COMPONENT;if(t===Ms)return n.DEPTH_STENCIL;if(t===wu)return n.RED;if(t===Su)return n.RED_INTEGER;if(t===Zp)return n.RG;if(t===Tu)return n.RG_INTEGER;if(t===Eu)return n.RGBA_INTEGER;if(t===Uo||t===No||t===Oo||t===Fo)if(s===Je){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Zc||t===Jc||t===Kc||t===$c){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Jc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Qc||t===eh||t===th){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Qc||t===eh)return s===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===th)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===ih||t===nh||t===rh||t===sh||t===ah||t===oh||t===lh||t===ch||t===hh||t===uh||t===dh||t===ph||t===fh||t===mh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===ih)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===nh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===rh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===sh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ah)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===oh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===lh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ch)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===hh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===uh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===dh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ph)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===fh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===mh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===zo||t===gh||t===vh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===zo)return s===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Jp||t===xh||t===_h||t===yh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(t===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===_h)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ys?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}function lg(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Sr.copy(l),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),r.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(Sr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Qp(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function cg(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let x=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let v=f[m];if(typeof x=="number"||typeof x=="boolean"){if(v!==x)return f[m]=x,!0}else if(v.equals(x)===!1)return v.copy(x),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(m){let v=m.uniforms,g=0,_=16;for(let A=0,T=v.length;A<T;A++){let L=Array.isArray(v[A])?v[A]:[v[A]];for(let N=0,E=L.length;N<E;N++){let b=L[N],U=Array.isArray(b.value)?b.value:[b.value];for(let I=0,G=U.length;I<G;I++){let k=c(U[I]),W=g%_,Y=W%k.boundary,Q=W+Y;g+=Y,Q!==0&&_-Q<k.storage&&(g+=_-Q),b.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=g,g+=k.storage}}}let y=g%_;y>0&&(g+=_-y),m.__size=g,m.__cache={}})(d),p=(function(m){let v=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let g=n.createBuffer(),_=m.__size,y=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,_,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,g),g})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let x=e.render.frame;s[d.id]!==x&&((function(m){let v=r[m.id],g=m.uniforms,_=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let y=0,A=g.length;y<A;y++){let T=Array.isArray(g[y])?g[y]:[g[y]];for(let L=0,N=T.length;L<N;L++){let E=T[L];if(l(E,y,L,_)===!0){let b=E.__offset,U=Array.isArray(E.value)?E.value:[E.value],I=0;for(let G=0;G<U.length;G++){let k=U[G],W=c(k);typeof k=="number"||typeof k=="boolean"?(E.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,b+I,E.__data)):k.isMatrix3?(E.__data[0]=k.elements[0],E.__data[1]=k.elements[1],E.__data[2]=k.elements[2],E.__data[3]=0,E.__data[4]=k.elements[3],E.__data[5]=k.elements[4],E.__data[6]=k.elements[5],E.__data[7]=0,E.__data[8]=k.elements[6],E.__data[9]=k.elements[7],E.__data[10]=k.elements[8],E.__data[11]=0):(k.toArray(E.__data,I),I+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),s[d.id]=x)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);a=[],r={},s={}}}}function Cu(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}function Rp(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function aa(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function oa(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}function Pp(n,e,t,i,r){let s,a;if(r===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Lp(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Lp(s,n[s],n[s+1],a);return a&&fl(a,a.next)&&(_a(a),a=a.next),a}function Ur(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!fl(i,i.next)&&ot(i.prev,i,i.next)!==0)i=i.next;else{if(_a(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function va(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=Jh(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(x){let m,v,g,_,y,A,T,L,N=1;do{for(v=x,x=null,y=null,A=0;v;){for(A++,g=v,T=0,m=0;m<N&&(T++,g=g.nextZ,g);m++);for(L=N;T>0||L>0&&g;)T!==0&&(L===0||!g||v.z<=g.z)?(_=v,v=v.nextZ,T--):(_=g,g=g.nextZ,L--),y?y.nextZ=_:x=_,_.prevZ=y,y=_;v=g}y.nextZ=null,N*=2}while(A>1)})(f)})(n,i,r,s);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,s?pg(n,i,r,s):dg(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),_a(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?va(n=fg(Ur(n),e,t),e,t,i,r,s,2):a===2&&mg(n,e,t,i,r,s):va(Ur(n),e,t,i,r,s,1);break}}function dg(n){let e=n.prev,t=n,i=n.next;if(ot(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&ms(r,o,s,l,a,c,f.x,f.y)&&ot(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function pg(n,e,t,i){let r=n.prev,s=n,a=n.next;if(ot(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,v=Jh(p,f,e,t,i),g=Jh(x,m,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=v&&y&&y.z<=g;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&ms(o,h,l,d,c,u,_.x,_.y)&&ot(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&ms(o,h,l,d,c,u,y.x,y.y)&&ot(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=v;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&ms(o,h,l,d,c,u,_.x,_.y)&&ot(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=g;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&ms(o,h,l,d,c,u,y.x,y.y)&&ot(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function fg(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!fl(r,s)&&af(r,i,i.next,s)&&xa(r,s)&&xa(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),_a(i),_a(i.next),i=n=s),i=i.next}while(i!==n);return Ur(i)}function mg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&yg(a,o)){let l=of(a,o);return a=Ur(a,a.next),l=Ur(l,l.next),va(a,e,t,i,r,s,0),void va(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function gg(n,e){return n.x-e.x}function vg(n,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,f,x=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&ms(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),xa(o,r)&&(f<x||f===x&&(o.x>a.x||o.x===a.x&&xg(a,o)))&&(a=o,x=f)),o=o.next;while(o!==d);return a})(n,e);if(!t)return e;let i=of(t,n);return Ur(i,i.next),Ur(t,t.next)}function xg(n,e){return ot(n.prev,n,e.prev)<0&&ot(e.next,n,n.next)<0}function Jh(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function _g(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ms(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function yg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&af(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(xa(n,e)&&xa(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(ot(n.prev,n,e.prev)||ot(n,e.prev,e))||fl(n,e)&&ot(n.prev,n,n.next)>0&&ot(e.prev,e,e.next)>0)}function ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function fl(n,e){return n.x===e.x&&n.y===e.y}function af(n,e,t,i){let r=Io(ot(n,e,t)),s=Io(ot(n,e,i)),a=Io(ot(t,i,n)),o=Io(ot(t,i,e));return r!==s&&a!==o||!(r!==0||!Lo(n,t,e))||!(s!==0||!Lo(n,i,e))||!(a!==0||!Lo(t,n,i))||!(o!==0||!Lo(t,e,i))}function Lo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Io(n){return n>0?1:n<0?-1:0}function xa(n,e){return ot(n.prev,n,n.next)<0?ot(n,e,n.next)>=0&&ot(n,n.prev,e)>=0:ot(n,e,n.prev)<0||ot(n,n.next,e)<0}function of(n,e){let t=new Kh(n.i,n.x,n.y),i=new Kh(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Lp(n,e,t,i){let r=new Kh(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function _a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kh(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ip(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Dp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Up(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}function Do(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kp(n,e){return n.distance-e.distance}function xu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)xu(s[a],e,t,!0)}}var Bp,_u,km,Ji,Er,Bm,Hm,Vm,Gm,Wm,jm,Gc,Wc,Xm,qm,Ym,Zm,Jm,Km,$m,Qm,e0,t0,i0,n0,r0,s0,a0,o0,l0,Hp,xs,_s,jc,Xc,ul,qc,la,Yc,ji,c0,ro,Yt,lc,wi,Kn,Vp,Gp,ca,yu,Rr,ln,ba,Mu,bu,ys,Wp,jp,Xp,cn,qp,Yp,ha,Ms,wu,Su,Zp,Tu,Eu,Uo,No,Oo,Fo,Zc,Jc,Kc,$c,Qc,eh,th,ih,nh,rh,sh,ah,oh,lh,ch,hh,uh,dh,ph,fh,mh,zo,gh,vh,Jp,xh,_h,yh,Bo,Mh,cc,Id,Dd,Ud,on,yt,As,dl,Je,ts,h0,u0,d0,p0,f0,m0,g0,v0,Nd,Od,bs,Ho,$n,Bt,ko,bh,de,ze,uc,Fd,Ye,zd,kd,Bd,Hd,Vd,is,wh,y0,Vo,M0,ti,at,Sh,Cn,Go,Th,hn,O,pc,Gd,ui,Mn,Vi,so,ns,rs,ss,Vn,Gn,_r,Js,ao,oo,yr,b0,Ks,mc,qi,bn,gc,lo,Wn,vc,co,xc,Pr,Te,as,Gi,w0,S0,jn,ho,li,Wd,jd,un,da,T0,Xd,os,wn,uo,$s,E0,A0,qd,Yd,Zd,Jd,C0,ls,_c,Mt,Wi,Sn,yc,Tn,cs,hs,Kd,Mc,bc,wc,Sc,Tc,Ec,Yn,$p,Xn,po,Oe,Ht,R0,Lr,Yi,_2,gt,fo,hi,Wo,jo,Ae,L0,bi,Cc,us,ci,Qs,At,$e,$d,Mr,mo,Qd,go,vo,xo,Rc,_o,ep,yo,ut,Ct,I0,Si,pa,qn,tp,ip,qt,ds,Eh,Xo,Ah,Pc,D0,U0,En,br,bo,Ss,fa,He,_e,an,wo,wr,O0,Qn,np,ea,Lc,rp,Ic,Dc,Uc,Nc,Tr,ps,sp,qo,Yo,tf,cp,nf,rf,sf,hp,up,dp,pp,fp,Ch,Rh,Ph,Oc,vs,N1,vp,To,k1,B1,V1,j1,Ih,Dh,K1,Uh,Nh,ig,Oh,Zn,ag,sa,Fh,zh,Sr,og,Zo,Jo,y2,M2,b2,w2,S2,T2,E2,A2,C2,R2,P2,L2,I2,D2,U2,N2,O2,F2,z2,k2,B2,H2,V2,G2,Ir,W2,j2,Ko,fs,Ap,Eo,Cp,hg,ia,na,Ts,kh,X2,q2,Y2,Z2,J2,K2,$2,Q2,ex,tx,ix,nx,rx,sx,ax,ox,lx,cx,hx,ux,dx,px,fx,Ti,ma,Bh,Ao,Fc,zc,kc,Hh,$o,Vh,Qo,Gh,el,tl,il,nl,Wh,ga,rl,jh,Xh,St,qh,Dr,Yh,Co,Ro,Bc,Po,Zh,sl,ug,Jn,$h,Mg,Nr,Qh,eu,tu,Zi,iu,nu,ru,su,au,mx,er,Es,ou,lu,cu,Xi,Ar,hu,uu,du,al,Cr,pu,Np,fu,wg,ya,mu,ol,ll,cl,Hc,Op,Fp,gu,gx,vx,xx,vu,Ma,_x,yx,Mx,bx,wx,Sx,Tx,Ex,Ax,Cx,Rx,Ru,Sg,Vc,Tg,Eg,Ag,st,Px,zp,hl,Lx,Ix,Dx,Ux,Nx,Ox,Fx,zx,kx,Bx,Hx,Vx,Gx,Wx,jx,Xx,qx,Ki=Nt(()=>{Bp=2,_u=0,km=1,Ji=2,Er=100,Bm=101,Hm=102,Vm=200,Gm=201,Wm=202,jm=203,Gc=204,Wc=205,Xm=206,qm=207,Ym=208,Zm=209,Jm=210,Km=211,$m=212,Qm=213,e0=214,t0=0,i0=1,n0=2,r0=3,s0=4,a0=5,o0=6,l0=7,Hp=300,xs=301,_s=302,jc=303,Xc=304,ul=306,qc=1e3,la=1001,Yc=1002,ji=1003,c0=1004,ro=1005,Yt=1006,lc=1007,wi=1008,Kn=1009,Vp=1010,Gp=1011,ca=1012,yu=1013,Rr=1014,ln=1015,ba=1016,Mu=1017,bu=1018,ys=1020,Wp=35902,jp=1021,Xp=1022,cn=1023,qp=1024,Yp=1025,ha=1026,Ms=1027,wu=1028,Su=1029,Zp=1030,Tu=1031,Eu=1033,Uo=33776,No=33777,Oo=33778,Fo=33779,Zc=35840,Jc=35841,Kc=35842,$c=35843,Qc=36196,eh=37492,th=37496,ih=37808,nh=37809,rh=37810,sh=37811,ah=37812,oh=37813,lh=37814,ch=37815,hh=37816,uh=37817,dh=37818,ph=37819,fh=37820,mh=37821,zo=36492,gh=36494,vh=36495,Jp=36283,xh=36284,_h=36285,yh=36286,Bo=2300,Mh=2301,cc=2302,Id=2400,Dd=2401,Ud=2402,on="",yt="srgb",As="srgb-linear",dl="linear",Je="srgb",ts=7680,h0=512,u0=513,d0=514,p0=515,f0=516,m0=517,g0=518,v0=519,Nd=35044,Od="300 es",bs=2e3,Ho=2001,$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ko=Math.PI/180,bh=180/Math.PI;de=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],x=r[0],m=r[3],v=r[6],g=r[1],_=r[4],y=r[7],A=r[2],T=r[5],L=r[8];return s[0]=a*x+o*g+l*A,s[3]=a*m+o*_+l*T,s[6]=a*v+o*y+l*L,s[1]=c*x+h*g+d*A,s[4]=c*m+h*_+d*T,s[7]=c*v+h*y+d*L,s[2]=u*x+p*g+f*A,s[5]=u*m+p*_+f*T,s[8]=u*v+p*y+f*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+i*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=d*x,e[1]=(r*c-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(uc.makeScale(e,t)),this}rotate(e){return this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new ze;Fd={};Ye={enabled:!0,workingColorSpace:As,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Je&&(n.r=An(n.r),n.g=An(n.g),n.b=An(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Je&&(n.r=gs(n.r),n.g=gs(n.g),n.b=gs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===on?dl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};zd=[.64,.33,.3,.6,.15,.06],kd=[.2126,.7152,.0722],Bd=[.3127,.329],Hd=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vd=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[As]:{primaries:zd,whitePoint:Bd,transfer:dl,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:kd,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:zd,whitePoint:Bd,transfer:Je,toXYZ:Hd,fromXYZ:Vd,luminanceCoefficients:kd,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}});wh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=ua("canvas")),is.width=e.width,is.height=e.height;let i=is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*An(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*An(t[i]/255)):t[i]=An(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},y0=0,Vo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(dc(r[a].image)):s.push(dc(r[a]))}else s=dc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};M0=0,ti=class n extends $n{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Cs(),this.name="",this.source=new Vo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qc:e.x=e.x-Math.floor(e.x);break;case la:e.x=e.x<0?0:1;break;case Yc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case qc:e.y=e.y-Math.floor(e.y);break;case la:e.y=e.y<0?0:1;break;case Yc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null,ti.DEFAULT_MAPPING=Hp,ti.DEFAULT_ANISOTROPY=1;at=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],x=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,y=(p+1)/2,A=(v+1)/2,T=(h+u)/4,L=(d+x)/4,N=(f+m)/4;return _>y&&_>A?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=T/i,s=L/i):y>A?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=N/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=L/s,r=N/s),this.set(i,r,s,t),this}let g=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(d-x)/g,this.z=(u-h)/g,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sh=class extends $n{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new ti(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Vo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Sh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Go=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ji,this.minFilter=ji,this.wrapR=la,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Th=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ji,this.minFilter=ji,this.wrapR=la,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],f=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=x);if(d!==x||l!==u||c!==p||h!==f){let m=1-o,v=l*u+c*p+h*f+d*x,g=v>=0?1:-1,_=1-v*v;if(_>Number.EPSILON){let A=Math.sqrt(_),T=Math.atan2(A,v*g);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}let y=o*g;if(l=l*m+u*y,c=c*m+p*y,h=h*m+f*y,d=d*m+x*y,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pc.copy(this).projectOnVector(e),this.sub(pc)}reflect(e){return this.sub(pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pc=new O,Gd=new hn,ui=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vi):Vi.fromBufferAttribute(s,a),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),so.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),so.copy(i.boundingBox)),so.applyMatrix4(e.matrixWorld),this.union(so)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Js),ao.subVectors(this.max,Js),ns.subVectors(e.a,Js),rs.subVectors(e.b,Js),ss.subVectors(e.c,Js),Vn.subVectors(rs,ns),Gn.subVectors(ss,rs),_r.subVectors(ns,ss);let t=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-_r.z,_r.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,_r.z,0,-_r.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-_r.y,_r.x,0];return!!fc(t,ns,rs,ss,ao)&&(t=[1,0,0,0,1,0,0,0,1],!!fc(t,ns,rs,ss,ao)&&(oo.crossVectors(Vn,Gn),t=[oo.x,oo.y,oo.z],fc(t,ns,rs,ss,ao)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Vi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Mn=[new O,new O,new O,new O,new O,new O,new O,new O],Vi=new O,so=new ui,ns=new O,rs=new O,ss=new O,Vn=new O,Gn=new O,_r=new O,Js=new O,ao=new O,oo=new O,yr=new O;b0=new ui,Ks=new O,mc=new O,qi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):b0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(Ks,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(mc)),this.expandByPoint(Ks.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},bn=new O,gc=new O,lo=new O,Wn=new O,vc=new O,co=new O,xc=new O,Pr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){gc.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(gc);let s=.5*e.distanceTo(t),a=-this.direction.dot(lo),o=Wn.dot(this.direction),l=-Wn.dot(lo),c=Wn.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(gc).addScaledVector(lo,u),p}intersectSphere(e,t){bn.subVectors(e.center,this.origin);let i=bn.dot(this.direction),r=bn.dot(bn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,i,r,s){vc.subVectors(t,e),co.subVectors(i,e),xc.crossVectors(vc,co);let a,o=this.direction.dot(xc);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Wn.subVectors(this.origin,e);let l=a*this.direction.dot(co.crossVectors(Wn,co));if(l<0)return null;let c=a*this.direction.dot(vc.cross(Wn));if(c<0||l+c>o)return null;let h=-a*Wn.dot(xc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class n{constructor(e,t,i,r,s,a,o,l,c,h,d,u,p,f,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,x,m)}set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,x,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=x,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/as.setFromMatrixColumn(e,0).length(),s=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,x=c*d;t[0]=u+x*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,x=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(w0,e,S0)}lookAt(e,t,i){let r=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),jn.crossVectors(i,li),jn.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),jn.crossVectors(i,li)),jn.normalize(),ho.crossVectors(li,jn),r[0]=jn.x,r[4]=ho.x,r[8]=li.x,r[1]=jn.y,r[5]=ho.y,r[9]=li.y,r[2]=jn.z,r[6]=ho.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],x=i[6],m=i[10],v=i[14],g=i[3],_=i[7],y=i[11],A=i[15],T=r[0],L=r[4],N=r[8],E=r[12],b=r[1],U=r[5],I=r[9],G=r[13],k=r[2],W=r[6],Y=r[10],Q=r[14],ie=r[3],le=r[7],V=r[11],j=r[15];return s[0]=a*T+o*b+l*k+c*ie,s[4]=a*L+o*U+l*W+c*le,s[8]=a*N+o*I+l*Y+c*V,s[12]=a*E+o*G+l*Q+c*j,s[1]=h*T+d*b+u*k+p*ie,s[5]=h*L+d*U+u*W+p*le,s[9]=h*N+d*I+u*Y+p*V,s[13]=h*E+d*G+u*Q+p*j,s[2]=f*T+x*b+m*k+v*ie,s[6]=f*L+x*U+m*W+v*le,s[10]=f*N+x*I+m*Y+v*V,s[14]=f*E+x*G+m*Q+v*j,s[3]=g*T+_*b+y*k+A*ie,s[7]=g*L+_*U+y*W+A*le,s[11]=g*N+_*I+y*Y+A*V,s[15]=g*E+_*G+y*Q+A*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-r*c*d-s*o*u+i*c*u+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*d+t*o*u+r*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],x=e[13],m=e[14],v=e[15],g=d*m*c-x*u*c+x*l*p-o*m*p-d*l*v+o*u*v,_=f*u*c-h*m*c-f*l*p+a*m*p+h*l*v-a*u*v,y=h*x*c-f*d*c+f*o*p-a*x*p-h*o*v+a*d*v,A=f*d*l-h*x*l-f*o*u+a*x*u+h*o*m-a*d*m,T=t*g+i*_+r*y+s*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/T;return e[0]=g*L,e[1]=(x*u*s-d*m*s-x*r*p+i*m*p+d*r*v-i*u*v)*L,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*v+i*l*v)*L,e[3]=(d*l*s-o*u*s-d*r*c+i*u*c+o*r*p-i*l*p)*L,e[4]=_*L,e[5]=(h*m*s-f*u*s+f*r*p-t*m*p-h*r*v+t*u*v)*L,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*v-t*l*v)*L,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*p+t*l*p)*L,e[8]=y*L,e[9]=(f*d*s-h*x*s-f*i*p+t*x*p+h*i*v-t*d*v)*L,e[10]=(a*x*s-f*o*s+f*i*c-t*x*c-a*i*v+t*o*v)*L,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*L,e[12]=A*L,e[13]=(h*x*r-f*d*r+f*i*u-t*x*u-h*i*m+t*d*m)*L,e[14]=(f*o*r-a*x*r-f*i*l+t*x*l+a*i*m-t*o*m)*L,e[15]=(a*d*r-h*o*r+h*i*l-t*d*l-a*i*u+t*o*u)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,x=a*h,m=a*d,v=o*d,g=l*c,_=l*h,y=l*d,A=i.x,T=i.y,L=i.z;return r[0]=(1-(x+v))*A,r[1]=(p+y)*A,r[2]=(f-_)*A,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(u+v))*T,r[6]=(m+g)*T,r[7]=0,r[8]=(f+_)*L,r[9]=(m-g)*L,r[10]=(1-(u+x))*L,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=as.set(r[0],r[1],r[2]).length(),a=as.set(r[4],r[5],r[6]).length(),o=as.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gi.copy(this);let l=1/s,c=1/a,h=1/o;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=c,Gi.elements[5]*=c,Gi.elements[6]*=c,Gi.elements[8]*=h,Gi.elements[9]*=h,Gi.elements[10]*=h,t.setFromRotationMatrix(Gi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),p,f;if(o===bs)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==Ho)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),d=1/(a-s),u=(t+e)*c,p=(i+r)*h,f,x;if(o===bs)f=(a+s)*d,x=-2*d;else{if(o!==Ho)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,x=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},as=new O,Gi=new Te,w0=new O(0,0,0),S0=new O(1,1,1),jn=new O,ho=new O,li=new O,Wd=new Te,jd=new hn,un=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jd.setFromEuler(this),this.setFromQuaternion(jd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";da=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},T0=0,Xd=new O,os=new hn,wn=new Te,uo=new O,$s=new O,E0=new O,A0=new hn,qd=new O(1,0,0),Yd=new O(0,1,0),Zd=new O(0,0,1),Jd={type:"added"},C0={type:"removed"},ls={type:"childadded",child:null},_c={type:"childremoved",child:null},Mt=class n extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new un,i=new hn,r=new O(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Te},normalMatrix:{value:new ze}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(qd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return Xd.copy(e).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uo.copy(e):uo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt($s,uo,this.up):wn.lookAt(uo,$s,this.up),this.quaternion.setFromRotationMatrix(wn),r&&(wn.extractRotation(r.matrixWorld),os.setFromRotationMatrix(wn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(C0),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,E0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,A0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Mt.DEFAULT_UP=new O(0,1,0),Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Wi=new O,Sn=new O,yc=new O,Tn=new O,cs=new O,hs=new O,Kd=new O,Mc=new O,bc=new O,wc=new O,Sc=new at,Tc=new at,Ec=new at,Yn=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Wi.subVectors(e,t),r.cross(Wi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Wi.subVectors(r,t),Sn.subVectors(i,t),yc.subVectors(e,t);let a=Wi.dot(Wi),o=Wi.dot(Sn),l=Wi.dot(yc),c=Sn.dot(Sn),h=Sn.dot(yc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Tn)!==null&&Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Tn.x),l.addScaledVector(a,Tn.y),l.addScaledVector(o,Tn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Sc.setScalar(0),Tc.setScalar(0),Ec.setScalar(0),Sc.fromBufferAttribute(e,t),Tc.fromBufferAttribute(e,i),Ec.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sc,s.x),a.addScaledVector(Tc,s.y),a.addScaledVector(Ec,s.z),a}static isFrontFacing(e,t,i,r){return Wi.subVectors(i,t),Sn.subVectors(e,t),Wi.cross(Sn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),.5*Wi.cross(Sn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;cs.subVectors(r,i),hs.subVectors(s,i),Mc.subVectors(e,i);let l=cs.dot(Mc),c=hs.dot(Mc);if(l<=0&&c<=0)return t.copy(i);bc.subVectors(e,r);let h=cs.dot(bc),d=hs.dot(bc);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(cs,a);wc.subVectors(e,s);let p=cs.dot(wc),f=hs.dot(wc);if(f>=0&&p<=f)return t.copy(s);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(hs,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return Kd.subVectors(s,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(Kd,o);let v=1/(m+x+u);return a=x*v,o=u*v,t.copy(i).addScaledVector(cs,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},po={h:0,s:0,l:0};Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=x0(e,1),t=Ot(t,0,1),i=Ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ac(a,s,e+1/3),this.g=Ac(a,s,e),this.b=Ac(a,s,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=yt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let i=$p[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Ye.fromWorkingColorSpace(Ht.copy(this),e),65536*Math.round(Ot(255*Ht.r,0,255))+256*Math.round(Ot(255*Ht.g,0,255))+Math.round(Ot(255*Ht.b,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Ht.copy(this),t);let i=Ht.r,r=Ht.g,s=Ht.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=yt){Ye.fromWorkingColorSpace(Ht.copy(this),e);let t=Ht.r,i=Ht.g,r=Ht.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(po);let i=hc(Xn.h,po.h,t),r=hc(Xn.s,po.s,t),s=hc(Xn.l,po.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Oe;Oe.NAMES=$p;R0=0,Lr=class extends $n{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=Cs(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Wc,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Gc&&(i.blendSrc=this.blendSrc),this.blendDst!==Wc&&(i.blendDst=this.blendDst),this.blendEquation!==Er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yi=class extends Lr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_2=P0();gt=new O,fo=new de,hi=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nd,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ei(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zs(t,this.array)),t}setX(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zs(t,this.array)),t}setY(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zs(t,this.array)),t}setW(e,t){return this.normalized&&(t=ei(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),i=ei(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),i=ei(i,this.array),r=ei(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ei(t,this.array),i=ei(i,this.array),r=ei(r,this.array),s=ei(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nd&&(e.usage=this.usage),e}},Wo=class extends hi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},jo=class extends hi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ae=class extends hi{constructor(e,t,i){super(new Float32Array(e),t,i)}},L0=0,bi=new Te,Cc=new Mt,us=new O,ci=new ui,Qs=new ui,At=new O,$e=class n extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?jo:Wo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return Cc.lookAt(e),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ci.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new O,1/0);if(e){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(ci.min,Qs.min),ci.expandByPoint(At),At.addVectors(ci.max,Qs.max),ci.expandByPoint(At)):(ci.expandByPoint(Qs.min),ci.expandByPoint(Qs.max))}ci.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)At.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),At.add(us)),r=Math.max(r,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hi(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let N=0;N<i.count;N++)o[N]=new O,l[N]=new O;let c=new O,h=new O,d=new O,u=new de,p=new de,f=new de,x=new O,m=new O;function v(N,E,b){c.fromBufferAttribute(i,N),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,b),u.fromBufferAttribute(s,N),p.fromBufferAttribute(s,E),f.fromBufferAttribute(s,b),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let U=1/(p.x*f.y-f.x*p.y);isFinite(U)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(U),o[N].add(x),o[E].add(x),o[b].add(x),l[N].add(m),l[E].add(m),l[b].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let N=0,E=g.length;N<E;++N){let b=g[N],U=b.start;for(let I=U,G=U+b.count;I<G;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new O,y=new O,A=new O,T=new O;function L(N){A.fromBufferAttribute(r,N),T.copy(A);let E=o[N];_.copy(E),_.sub(A.multiplyScalar(A.dot(E))).normalize(),y.crossVectors(T,E);let b=y.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,b)}for(let N=0,E=g.length;N<E;++N){let b=g[N],U=b.start;for(let I=U,G=U+b.count;I<G;I+=3)L(e.getX(I+0)),L(e.getX(I+1)),L(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hi(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new hi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$d=new Te,Mr=new Pr,mo=new qi,Qd=new O,go=new O,vo=new O,xo=new O,Rc=new O,_o=new O,ep=new O,yo=new O,ut=class extends Mt{constructor(e=new $e,t=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){_o.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Rc.fromBufferAttribute(d,e),a?_o.addScaledVector(Rc,h):_o.addScaledVector(Rc.sub(t),h))}t.add(_o)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(s),Mr.copy(e.ray).recast(e.near),mo.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(mo,Qd)===null||Mr.origin.distanceToSquared(Qd)>(e.far-e.near)**2))return;$d.copy(s).invert(),Mr.copy(e.ray).applyMatrix4($d),i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Mr)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],v=a[m.materialIndex];for(let g=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));g<_;g+=3)r=Mo(this,v,e,i,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);f<x;f+=3)r=Mo(this,a,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],v=a[m.materialIndex];for(let g=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));g<_;g+=3)r=Mo(this,v,e,i,c,h,d,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);f<x;f+=3)r=Mo(this,a,e,i,c,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};Ct=class n extends $e{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(x,m,v,g,_,y,A,T,L,N,E){let b=y/L,U=A/N,I=y/2,G=A/2,k=T/2,W=L+1,Y=N+1,Q=0,ie=0,le=new O;for(let V=0;V<Y;V++){let j=V*U-G;for(let K=0;K<W;K++){let re=K*b-I;le[x]=re*g,le[m]=j*_,le[v]=k,c.push(le.x,le.y,le.z),le[x]=0,le[m]=0,le[v]=T>0?1:-1,h.push(le.x,le.y,le.z),d.push(K/L),d.push(1-V/N),Q+=1}}for(let V=0;V<N;V++)for(let j=0;j<L;j++){let K=u+j+W*V,re=u+j+W*(V+1),ae=u+(j+1)+W*(V+1),he=u+(j+1)+W*V;l.push(K,re,he),l.push(re,ae,he),ie+=6}o.addGroup(p,ie,E),p+=ie,u+=Q}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ae(c,3)),this.setAttribute("normal",new Ae(h,3)),this.setAttribute("uv",new Ae(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};I0={clone:ws,merge:Xt},Si=class extends Lr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},pa=class extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=bs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=new O,tp=new de,ip=new de,qt=class extends pa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*bh*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ko*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*bh*Math.atan(Math.tan(.5*ko*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,tp,ip),t.subVectors(ip,tp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ko*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,Eh=class extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(ds,1,e,t);r.layers=this.layers,this.add(r);let s=new qt(ds,1,e,t);s.layers=this.layers,this.add(s);let a=new qt(ds,1,e,t);a.layers=this.layers,this.add(a);let o=new qt(ds,1,e,t);o.layers=this.layers,this.add(o);let l=new qt(ds,1,e,t);l.layers=this.layers,this.add(l);let c=new qt(ds,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===bs)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ho)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Xo=class extends ti{constructor(e,t,i,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:xs,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ah=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Xo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ct(5,5,5),s=new Si({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new ut(r,s),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=Yt),new Eh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Pc=new O,D0=new O,U0=new ze,En=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Pc.subVectors(i,t).cross(D0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||U0.getNormalMatrix(e),r=this.coplanarPoint(Pc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new qi,bo=new O,Ss=class{constructor(e=new En,t=new En,i=new En,r=new En,s=new En,a=new En){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],p=r[8],f=r[9],x=r[10],m=r[11],v=r[12],g=r[13],_=r[14],y=r[15];if(i[0].setComponents(l-s,u-c,m-p,y-v).normalize(),i[1].setComponents(l+s,u+c,m+p,y+v).normalize(),i[2].setComponents(l+a,u+h,m+f,y+g).normalize(),i[3].setComponents(l-a,u-h,m-f,y-g).normalize(),i[4].setComponents(l-o,u-d,m-x,y-_).normalize(),t===bs)i[5].setComponents(l+o,u+d,m+x,y+_).normalize();else{if(t!==Ho)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,x,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){return br.center.set(0,0,0),br.radius=.7071067811865476,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(bo.x=r.normal.x>0?e.max.x:e.min.x,bo.y=r.normal.y>0?e.max.y:e.min.y,bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};fa=class n extends $e{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],x=[],m=[];for(let v=0;v<h;v++){let g=v*u-a;for(let _=0;_<c;_++){let y=_*d-s;f.push(y,-g,0),x.push(0,0,1),m.push(_/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let g=0;g<o;g++){let _=g+c*v,y=g+c*(v+1),A=g+1+c*(v+1),T=g+1+c*v;p.push(_,y,T),p.push(y,A,T)}this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},He={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},_e={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},an={basic:{uniforms:Xt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Xt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Oe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Xt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Xt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Xt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Oe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Xt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Xt([_e.points,_e.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Xt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Xt([_e.common,_e.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Xt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Xt([_e.sprite,_e.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Xt([_e.common,_e.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Xt([_e.lights,_e.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};an.physical={uniforms:Xt([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};wo={r:0,b:0,g:0},wr=new un,O0=new Te;Qn=class extends pa{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=[.125,.215,.35,.446,.526,.582],ea=20,Lc=new Qn,rp=new Oe,Ic=null,Dc=0,Uc=0,Nc=!1,Tr=(1+Math.sqrt(5))/2,ps=1/Tr,sp=[new O(-Tr,ps,0),new O(Tr,ps,0),new O(-ps,0,Tr),new O(ps,0,Tr),new O(0,Tr,-ps),new O(0,Tr,ps),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ic=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Dc,Uc),this._renderer.xr.enabled=Nc,e.scissorTest=!1,So(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:ba,format:cn,colorSpace:As,depthBuffer:!1},r=ap(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ap(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+np.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=np[u-a+4-1]:u===0&&(f=0),c.push(f);let x=1/(p-2),m=-x,v=1+x,g=[m,m,v,m,v,v,m,m,v,v,m,v],_=6,y=6,A=3,T=2,L=1,N=new Float32Array(A*y*_),E=new Float32Array(T*y*_),b=new Float32Array(L*y*_);for(let I=0;I<_;I++){let G=I%3*2/3-1,k=I>2?0:-1,W=[G,k,0,G+2/3,k,0,G+2/3,k+1,0,G,k,0,G+2/3,k+1,0,G,k+1,0];N.set(W,A*y*I),E.set(g,T*y*I);let Y=[I,I,I,I,I,I];b.set(Y,L*y*I)}let U=new $e;U.setAttribute("position",new hi(N,A)),U.setAttribute("uv",new hi(E,T)),U.setAttribute("faceIndex",new hi(b,L)),o.push(U),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ea),h=new O(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:ea,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new ut(this._lodPlanes[0],e);this._renderer.compile(t,Lc)}_sceneToCubeUV(e,t,i,r){let s=new qt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(rp),l.toneMapping=0,l.autoClear=!1;let d=new Yi({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new ut(new Ct,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(rp),p=!0);for(let x=0;x<6;x++){let m=x%3;m===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):m===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let v=this._cubeSize;So(r,m*v,x>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===xs||e.mapping===_s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ut(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;So(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Lc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=sp[(r-s-1)%sp.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ut(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,x=isFinite(s)?1+Math.floor(3*f):ea;x>ea&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let m=[],v=0;for(let y=0;y<ea;++y){let A=y/f,T=Math.exp(-A*A/2);m.push(T),y===0?v+=T:y<x&&(v+=2*T)}for(let y=0;y<m.length;y++)m[y]=m[y]/v;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-i;let _=this._sizeLods[r];So(t,3*_*(r>g-4?r-g+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Lc)}};Yo=class extends ti{constructor(e,t,i,r,s,a,o,l,c,h=1026){if(h!==ha&&h!==Ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ha&&(i=Rr),i===void 0&&h===Ms&&(i=ys),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ji,this.minFilter=l!==void 0?l:ji,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tf=new ti,cp=new Yo(1,1),nf=new Go,rf=new Th,sf=new Xo,hp=[],up=[],dp=new Float32Array(16),pp=new Float32Array(9),fp=new Float32Array(4);Ch=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return J0;case 35664:return K0;case 35665:return $0;case 35666:return Q0;case 35674:return e1;case 35675:return t1;case 35676:return i1;case 5124:case 35670:return n1;case 35667:case 35671:return r1;case 35668:case 35672:return s1;case 35669:case 35673:return a1;case 5125:return o1;case 36294:return l1;case 36295:return c1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return f1}})(t.type)}},Rh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return m1;case 35664:return g1;case 35665:return v1;case 35666:return x1;case 35674:return _1;case 35675:return y1;case 35676:return M1;case 5124:case 35670:return b1;case 35667:case 35671:return w1;case 35668:case 35672:return S1;case 35669:case 35673:return T1;case 5125:return E1;case 36294:return A1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return D1}})(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;vs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);U1(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};N1=0,vp=new ze;To=new O;k1=/^[ \t]*#include +<([\w\d./]+)>/gm;B1=new Map;V1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;j1=0,Ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dh(e),t.set(e,i)),i}},Dh=class{constructor(e){this.id=j1++,this.code=e,this.usedTimes=0}};K1=0;Uh=class extends Lr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nh=class extends Lr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ig={[t0]:1,[n0]:6,[s0]:7,[r0]:5,[i0]:0,[o0]:2,[l0]:4,[a0]:3};Oh=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zn=class extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ag={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),v=this._getHandJoint(c,x);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ag)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new ti;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Si({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new fa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zh=class extends $n{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,x=new Fh,m=t.getContextAttributes(),v=null,g=null,_=[],y=[],A=new de,T=null,L=new qt;L.viewport=new at;let N=new qt;N.viewport=new at;let E=[L,N],b=new Oh,U=null,I=null;function G(j){let K=y.indexOf(j.inputSource);if(K===-1)return;let re=_[K];re!==void 0&&(re.update(j.inputSource,j.frame,c||a),re.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",W);for(let j=0;j<_.length;j++){let K=y[j];K!==null&&(y[j]=null,_[j].disconnect(K))}U=null,I=null,x.reset(),e.setRenderTarget(v),p=null,u=null,d=null,r=null,g=null,V.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}function W(j){for(let K=0;K<j.removed.length;K++){let re=j.removed[K],ae=y.indexOf(re);ae>=0&&(y[ae]=null,_[ae].disconnect(re))}for(let K=0;K<j.added.length;K++){let re=j.added[K],ae=y.indexOf(re);if(ae===-1){for(let P=0;P<_.length;P++){if(P>=y.length){y.push(re),ae=P;break}if(y[P]===null){y[P]=re,ae=P;break}}if(ae===-1)break}let he=_[ae];he&&he.connect(re)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let K=_[j];return K===void 0&&(K=new sa,_[j]=K),K.getTargetRaySpace()},this.getControllerGrip=function(j){let K=_[j];return K===void 0&&(K=new sa,_[j]=K),K.getGripSpace()},this.getHand=function(j){let K=_[j];return K===void 0&&(K=new sa,_[j]=K),K.getHandSpace()},this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",k),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),r.renderState.layers===void 0){let K={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Cn(p.framebufferWidth,p.framebufferHeight,{format:cn,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let K=null,re=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=m.stencil?Ms:ha,re=m.stencil?ys:Rr);let he={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(he),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new Cn(u.textureWidth,u.textureHeight,{format:cn,type:Kn,depthTexture:new Yo(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),V.setContext(r),V.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let Y=new O,Q=new O;function ie(j,K){K===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(K.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let K=j.near,re=j.far;x.texture!==null&&(x.depthNear>0&&(K=x.depthNear),x.depthFar>0&&(re=x.depthFar)),b.near=N.near=L.near=K,b.far=N.far=L.far=re,U===b.near&&I===b.far||(r.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,I=b.far),L.layers.mask=2|j.layers.mask,N.layers.mask=4|j.layers.mask,b.layers.mask=L.layers.mask|N.layers.mask;let ae=j.parent,he=b.cameras;ie(b,ae);for(let P=0;P<he.length;P++)ie(he[P],ae);he.length===2?(function(P,C,z){Y.setFromMatrixPosition(C.matrixWorld),Q.setFromMatrixPosition(z.matrixWorld);let F=Y.distanceTo(Q),M=C.projectionMatrix.elements,S=z.projectionMatrix.elements,w=M[14]/(M[10]-1),R=M[14]/(M[10]+1),B=(M[9]+1)/M[5],X=(M[9]-1)/M[5],H=(M[8]-1)/M[0],Z=(S[8]+1)/S[0],te=w*H,$=w*Z,se=F/(-H+Z),ue=se*-H;if(C.matrixWorld.decompose(P.position,P.quaternion,P.scale),P.translateX(ue),P.translateZ(se),P.matrixWorld.compose(P.position,P.quaternion,P.scale),P.matrixWorldInverse.copy(P.matrixWorld).invert(),M[10]===-1)P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let ve=w+se,ye=R+se,ce=te-ue,ge=$+(F-ue),me=B*R/ye*ve,Ee=X*R/ye*ve;P.projectionMatrix.makePerspective(ce,ge,me,Ee,ve,ye),P.projectionMatrixInverse.copy(P.projectionMatrix).invert()}})(b,L,N):b.projectionMatrix.copy(L.projectionMatrix),(function(P,C,z){z===null?P.matrix.copy(C.matrixWorld):(P.matrix.copy(z.matrixWorld),P.matrix.invert(),P.matrix.multiply(C.matrixWorld)),P.matrix.decompose(P.position,P.quaternion,P.scale),P.updateMatrixWorld(!0),P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),P.isPerspectiveCamera&&(P.fov=2*bh*Math.atan(1/P.projectionMatrix.elements[5]),P.zoom=1)})(j,b,ae)},this.getCamera=function(){return b},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let le=null,V=new ef;V.setAnimationLoop((function(j,K){if(h=K.getViewerPose(c||a),f=K,h!==null){let re=h.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let ae=!1;re.length!==b.cameras.length&&(b.cameras.length=0,ae=!0);for(let P=0;P<re.length;P++){let C=re[P],z=null;if(p!==null)z=p.getViewport(C);else{let M=d.getViewSubImage(u,C);z=M.viewport,P===0&&(e.setRenderTargetTextures(g,M.colorTexture,u.ignoreDepthValues?void 0:M.depthStencilTexture),e.setRenderTarget(g))}let F=E[P];F===void 0&&(F=new qt,F.layers.enable(P),F.viewport=new at,E[P]=F),F.matrix.fromArray(C.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(C.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(z.x,z.y,z.width,z.height),P===0&&(b.matrix.copy(F.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ae===!0&&b.cameras.push(F)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")){let P=d.getDepthInformation(re[0]);P&&P.isValid&&P.texture&&x.init(e,P,r.renderState)}}for(let re=0;re<_.length;re++){let ae=y[re],he=_[re];ae!==null&&he!==void 0&&he.update(ae,K,c||a)}le&&le(j,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),f=null})),this.setAnimationLoop=function(j){le=j},this.dispose=function(){}}},Sr=new un,og=new Te;Zo=class{constructor(e={}){let{canvas:t=_0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,v=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yt,this.toneMapping=0,this.toneMappingExposure=1;let y=this,A=!1,T=0,L=0,N=null,E=-1,b=null,U=new at,I=new at,G=null,k=new Oe(0),W=0,Y=t.width,Q=t.height,ie=1,le=null,V=null,j=new at(0,0,Y,Q),K=new at(0,0,Y,Q),re=!1,ae=new Ss,he=!1,P=!1,C=new Te,z=new Te,F=new O,M=new at,S={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function R(){return N===null?ie:1}let B,X,H,Z,te,$,se,ue,ve,ye,ce,ge,me,Ee,Ce,Ie,xe,Ne,Xe,Ft,zt,mt,kt,$t,q=i;function Wt(D,J){return t.getContext(D,J)}try{let D={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Qr,!1),t.addEventListener("webglcontextrestored",Ui,!1),t.addEventListener("webglcontextcreationerror",Ni,!1),q===null){let J="webgl2";if(q=Wt(J,D),q===null)throw Wt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}function yi(){B=new W0(q),B.init(),mt=new sg(q,B),X=new B0(q,B,e,mt),H=new ng(q,B),X.reverseDepthBuffer&&u&&H.buffers.depth.setReversed(!0),Z=new q0(q),te=new q1,$=new rg(q,B,H,te,X,mt,Z),se=new V0(y),ue=new G0(y),ve=new N0(q),kt=new z0(q,ve),ye=new j0(q,ve,Z,kt),ce=new Z0(q,ye,ve,Z),Xe=new Y0(q,X,$),Ie=new H0(te),ge=new X1(y,se,ue,B,X,kt,Ie),me=new lg(y,te),Ee=new Z1,Ce=new eg(B),Ne=new F0(y,se,ue,H,ce,p,l),xe=new tg(y,ce,X),$t=new cg(q,Z,X,H),Ft=new k0(q,B,Z),zt=new X0(q,B,Z),Z.programs=ge.programs,y.capabilities=X,y.extensions=B,y.properties=te,y.renderLists=Ee,y.shadowMap=xe,y.state=H,y.info=Z}yi();let nt=new zh(y,q);function Qr(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ui(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=Z.autoReset,J=xe.enabled,ne=xe.autoUpdate,oe=xe.needsUpdate,ee=xe.type;yi(),Z.autoReset=D,xe.enabled=J,xe.autoUpdate=ne,xe.needsUpdate=oe,xe.type=ee}function Ni(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Qt(D){let J=D.target;J.removeEventListener("dispose",Qt),(function(ne){(function(oe){let ee=te.get(oe).programs;ee!==void 0&&(ee.forEach((function(fe){ge.releaseProgram(fe)})),oe.isShaderMaterial&&ge.releaseShaderCache(oe))})(ne),te.remove(ne)})(J)}function Oi(D,J,ne){D.transparent===!0&&D.side===2&&D.forceSinglePass===!1?(D.side=1,D.needsUpdate=!0,no(D,J,ne),D.side=0,D.needsUpdate=!0,no(D,J,ne),D.side=2):no(D,J,ne)}this.xr=nt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let D=B.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=B.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(D){D!==void 0&&(ie=D,this.setSize(Y,Q,!1))},this.getSize=function(D){return D.set(Y,Q)},this.setSize=function(D,J,ne=!0){nt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(Y=D,Q=J,t.width=Math.floor(D*ie),t.height=Math.floor(J*ie),ne===!0&&(t.style.width=D+"px",t.style.height=J+"px"),this.setViewport(0,0,D,J))},this.getDrawingBufferSize=function(D){return D.set(Y*ie,Q*ie).floor()},this.setDrawingBufferSize=function(D,J,ne){Y=D,Q=J,ie=ne,t.width=Math.floor(D*ne),t.height=Math.floor(J*ne),this.setViewport(0,0,D,J)},this.getCurrentViewport=function(D){return D.copy(U)},this.getViewport=function(D){return D.copy(j)},this.setViewport=function(D,J,ne,oe){D.isVector4?j.set(D.x,D.y,D.z,D.w):j.set(D,J,ne,oe),H.viewport(U.copy(j).multiplyScalar(ie).round())},this.getScissor=function(D){return D.copy(K)},this.setScissor=function(D,J,ne,oe){D.isVector4?K.set(D.x,D.y,D.z,D.w):K.set(D,J,ne,oe),H.scissor(I.copy(K).multiplyScalar(ie).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(D){H.setScissorTest(re=D)},this.setOpaqueSort=function(D){le=D},this.setTransparentSort=function(D){V=D},this.getClearColor=function(D){return D.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(D=!0,J=!0,ne=!0){let oe=0;if(D){let ee=!1;if(N!==null){let fe=N.texture.format;ee=fe===Eu||fe===Tu||fe===Su}if(ee){let fe=N.texture.type,Me=fe===Kn||fe===Rr||fe===ca||fe===ys||fe===Mu||fe===bu,Se=Ne.getClearColor(),Le=Ne.getClearAlpha(),ke=Se.r,Be=Se.g,De=Se.b;Me?(f[0]=ke,f[1]=Be,f[2]=De,f[3]=Le,q.clearBufferuiv(q.COLOR,0,f)):(x[0]=ke,x[1]=Be,x[2]=De,x[3]=Le,q.clearBufferiv(q.COLOR,0,x))}else oe|=q.COLOR_BUFFER_BIT}J&&(oe|=q.DEPTH_BUFFER_BIT),ne&&(oe|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Qr,!1),t.removeEventListener("webglcontextrestored",Ui,!1),t.removeEventListener("webglcontextcreationerror",Ni,!1),Ee.dispose(),Ce.dispose(),te.dispose(),se.dispose(),ue.dispose(),ce.dispose(),kt.dispose(),$t.dispose(),ge.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",eo),nt.removeEventListener("sessionend",to),zi.stop()},this.renderBufferDirect=function(D,J,ne,oe,ee,fe){J===null&&(J=S);let Me=ee.isMesh&&ee.matrixWorld.determinant()<0,Se=(function(qe,jt,Ut,Ve,Fe){jt.isScene!==!0&&(jt=S),$.resetTextureUnits();let ki=jt.fog,ic=Ve.isMeshStandardMaterial?jt.environment:null,qs=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:As,es=(Ve.isMeshStandardMaterial?ue:se).get(Ve.envMap||ic),nc=Ve.vertexColors===!0&&!!Ut.attributes.color&&Ut.attributes.color.itemSize===4,rc=!!Ut.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),sc=!!Ut.morphAttributes.position,Bn=!!Ut.morphAttributes.normal,Um=!!Ut.morphAttributes.color,Cd=0;Ve.toneMapped&&(N!==null&&N.isXRRenderTarget!==!0||(Cd=y.toneMapping));let Rd=Ut.morphAttributes.position||Ut.morphAttributes.normal||Ut.morphAttributes.color,Nm=Rd!==void 0?Rd.length:0,je=te.get(Ve),Om=v.state.lights;if(he===!0&&(P===!0||qe!==b)){let Mi=qe===b&&Ve.id===E;Ie.setState(Ve,qe,Mi)}let Bi=!1;Ve.version===je.__version?je.needsLights&&je.lightsStateVersion!==Om.state.version||je.outputColorSpace!==qs||Fe.isBatchedMesh&&je.batching===!1?Bi=!0:Fe.isBatchedMesh||je.batching!==!0?Fe.isBatchedMesh&&je.batchingColor===!0&&Fe.colorTexture===null||Fe.isBatchedMesh&&je.batchingColor===!1&&Fe.colorTexture!==null||Fe.isInstancedMesh&&je.instancing===!1?Bi=!0:Fe.isInstancedMesh||je.instancing!==!0?Fe.isSkinnedMesh&&je.skinning===!1?Bi=!0:Fe.isSkinnedMesh||je.skinning!==!0?Fe.isInstancedMesh&&je.instancingColor===!0&&Fe.instanceColor===null||Fe.isInstancedMesh&&je.instancingColor===!1&&Fe.instanceColor!==null||Fe.isInstancedMesh&&je.instancingMorph===!0&&Fe.morphTexture===null||Fe.isInstancedMesh&&je.instancingMorph===!1&&Fe.morphTexture!==null||je.envMap!==es||Ve.fog===!0&&je.fog!==ki?Bi=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===Ie.numPlanes&&je.numIntersection===Ie.numIntersection?(je.vertexAlphas!==nc||je.vertexTangents!==rc||je.morphTargets!==sc||je.morphNormals!==Bn||je.morphColors!==Um||je.toneMapping!==Cd||je.morphTargetsCount!==Nm)&&(Bi=!0):Bi=!0:Bi=!0:Bi=!0:Bi=!0:(Bi=!0,je.__version=Ve.version);let vr=je.currentProgram;Bi===!0&&(vr=no(Ve,jt,Fe));let Pd=!1,Ys=!1,ac=!1,ft=vr.getUniforms(),Hn=je.uniforms;if(H.useProgram(vr.program)&&(Pd=!0,Ys=!0,ac=!0),Ve.id!==E&&(E=Ve.id,Ys=!0),Pd||b!==qe){H.buffers.depth.getReversed()?(C.copy(qe.projectionMatrix),(function(xr){let rt=xr.elements;rt[2]=.5*rt[2]+.5*rt[3],rt[6]=.5*rt[6]+.5*rt[7],rt[10]=.5*rt[10]+.5*rt[11],rt[14]=.5*rt[14]+.5*rt[15]})(C),(function(xr){let rt=xr.elements;rt[11]===-1?(rt[10]=-rt[10]-1,rt[14]=-rt[14]):(rt[10]=-rt[10],rt[14]=1-rt[14])})(C),ft.setValue(q,"projectionMatrix",C)):ft.setValue(q,"projectionMatrix",qe.projectionMatrix),ft.setValue(q,"viewMatrix",qe.matrixWorldInverse);let Mi=ft.map.cameraPosition;Mi!==void 0&&Mi.setValue(q,F.setFromMatrixPosition(qe.matrixWorld)),X.logarithmicDepthBuffer&&ft.setValue(q,"logDepthBufFC",2/(Math.log(qe.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&ft.setValue(q,"isOrthographic",qe.isOrthographicCamera===!0),b!==qe&&(b=qe,Ys=!0,ac=!0)}if(Fe.isSkinnedMesh){ft.setOptional(q,Fe,"bindMatrix"),ft.setOptional(q,Fe,"bindMatrixInverse");let Mi=Fe.skeleton;Mi&&(Mi.boneTexture===null&&Mi.computeBoneTexture(),ft.setValue(q,"boneTexture",Mi.boneTexture,$))}Fe.isBatchedMesh&&(ft.setOptional(q,Fe,"batchingTexture"),ft.setValue(q,"batchingTexture",Fe._matricesTexture,$),ft.setOptional(q,Fe,"batchingIdTexture"),ft.setValue(q,"batchingIdTexture",Fe._indirectTexture,$),ft.setOptional(q,Fe,"batchingColorTexture"),Fe._colorsTexture!==null&&ft.setValue(q,"batchingColorTexture",Fe._colorsTexture,$));let oc=Ut.morphAttributes;oc.position===void 0&&oc.normal===void 0&&oc.color===void 0||Xe.update(Fe,Ut,vr),(Ys||je.receiveShadow!==Fe.receiveShadow)&&(je.receiveShadow=Fe.receiveShadow,ft.setValue(q,"receiveShadow",Fe.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(Hn.envMap.value=es,Hn.flipEnvMap.value=es.isCubeTexture&&es.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&jt.environment!==null&&(Hn.envMapIntensity.value=jt.environmentIntensity),Ys&&(ft.setValue(q,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&(Hi=ac,(sn=Hn).ambientLightColor.needsUpdate=Hi,sn.lightProbe.needsUpdate=Hi,sn.directionalLights.needsUpdate=Hi,sn.directionalLightShadows.needsUpdate=Hi,sn.pointLights.needsUpdate=Hi,sn.pointLightShadows.needsUpdate=Hi,sn.spotLights.needsUpdate=Hi,sn.spotLightShadows.needsUpdate=Hi,sn.rectAreaLights.needsUpdate=Hi,sn.hemisphereLights.needsUpdate=Hi),ki&&Ve.fog===!0&&me.refreshFogUniforms(Hn,ki),me.refreshMaterialUniforms(Hn,Ve,ie,Q,v.state.transmissionRenderTarget[qe.id]),vs.upload(q,Ed(je),Hn,$));var sn,Hi;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(vs.upload(q,Ed(je),Hn,$),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&ft.setValue(q,"center",Fe.center),ft.setValue(q,"modelViewMatrix",Fe.modelViewMatrix),ft.setValue(q,"normalMatrix",Fe.normalMatrix),ft.setValue(q,"modelMatrix",Fe.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let Mi=Ve.uniformsGroups;for(let xr=0,rt=Mi.length;xr<rt;xr++){let Ld=Mi[xr];$t.update(Ld,vr),$t.bind(Ld,vr)}}return vr})(D,J,ne,oe,ee);H.setMaterial(oe,Me);let Le=ne.index,ke=1;if(oe.wireframe===!0){if(Le=ye.getWireframeAttribute(ne),Le===void 0)return;ke=2}let Be=ne.drawRange,De=ne.attributes.position,Ge=Be.start*ke,ht=(Be.start+Be.count)*ke;fe!==null&&(Ge=Math.max(Ge,fe.start*ke),ht=Math.min(ht,(fe.start+fe.count)*ke)),Le!==null?(Ge=Math.max(Ge,0),ht=Math.min(ht,Le.count)):De!=null&&(Ge=Math.max(Ge,0),ht=Math.min(ht,De.count));let et=ht-Ge;if(et<0||et===1/0)return;let _t;kt.setup(ee,oe,Se,ne,Le);let tt=Ft;if(Le!==null&&(_t=ve.get(Le),tt=zt,tt.setIndex(_t)),ee.isMesh)oe.wireframe===!0?(H.setLineWidth(oe.wireframeLinewidth*R()),tt.setMode(q.LINES)):tt.setMode(q.TRIANGLES);else if(ee.isLine){let qe=oe.linewidth;qe===void 0&&(qe=1),H.setLineWidth(qe*R()),ee.isLineSegments?tt.setMode(q.LINES):ee.isLineLoop?tt.setMode(q.LINE_LOOP):tt.setMode(q.LINE_STRIP)}else ee.isPoints?tt.setMode(q.POINTS):ee.isSprite&&tt.setMode(q.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)tt.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(B.get("WEBGL_multi_draw"))tt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let qe=ee._multiDrawStarts,jt=ee._multiDrawCounts,Ut=ee._multiDrawCount,Ve=Le?ve.get(Le).bytesPerElement:1,Fe=te.get(oe).currentProgram.getUniforms();for(let ki=0;ki<Ut;ki++)Fe.setValue(q,"_gl_DrawID",ki),tt.render(qe[ki]/Ve,jt[ki])}else if(ee.isInstancedMesh)tt.renderInstances(Ge,et,ee.count);else if(ne.isInstancedBufferGeometry){let qe=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,jt=Math.min(ne.instanceCount,qe);tt.renderInstances(Ge,et,jt)}else tt.render(Ge,et)},this.compile=function(D,J,ne=null){ne===null&&(ne=D),v=Ce.get(ne),v.init(J),_.push(v),ne.traverseVisible((function(ee){ee.isLight&&ee.layers.test(J.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))})),D!==ne&&D.traverseVisible((function(ee){ee.isLight&&ee.layers.test(J.layers)&&(v.pushLight(ee),ee.castShadow&&v.pushShadow(ee))})),v.setupLights();let oe=new Set;return D.traverse((function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let fe=ee.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let Se=fe[Me];Oi(Se,ne,ee),oe.add(Se)}else Oi(fe,ne,ee),oe.add(fe)})),_.pop(),v=null,oe},this.compileAsync=function(D,J,ne=null){let oe=this.compile(D,J,ne);return new Promise((ee=>{function fe(){oe.forEach((function(Me){te.get(Me).currentProgram.isReady()&&oe.delete(Me)})),oe.size!==0?setTimeout(fe,10):ee(D)}B.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)}))};let Fi=null;function eo(){zi.stop()}function to(){zi.start()}let zi=new ef;function tc(D,J,ne,oe){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)ne=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)v.pushLight(D),D.castShadow&&v.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ae.intersectsSprite(D)){oe&&M.setFromMatrixPosition(D.matrixWorld).applyMatrix4(z);let fe=ce.update(D),Me=D.material;Me.visible&&m.push(D,fe,Me,ne,M.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ae.intersectsObject(D))){let fe=ce.update(D),Me=D.material;if(oe&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),M.copy(D.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),M.copy(fe.boundingSphere.center)),M.applyMatrix4(D.matrixWorld).applyMatrix4(z)),Array.isArray(Me)){let Se=fe.groups;for(let Le=0,ke=Se.length;Le<ke;Le++){let Be=Se[Le],De=Me[Be.materialIndex];De&&De.visible&&m.push(D,fe,De,ne,M.z,Be)}}else Me.visible&&m.push(D,fe,Me,ne,M.z,null)}}let ee=D.children;for(let fe=0,Me=ee.length;fe<Me;fe++)tc(ee[fe],J,ne,oe)}function wd(D,J,ne,oe){let ee=D.opaque,fe=D.transmissive,Me=D.transparent;v.setupLightsView(ne),he===!0&&Ie.setGlobalState(y.clippingPlanes,ne),oe&&H.viewport(U.copy(oe)),ee.length>0&&io(ee,J,ne),fe.length>0&&io(fe,J,ne),Me.length>0&&io(Me,J,ne),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Sd(D,J,ne,oe){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[oe.id]===void 0&&(v.state.transmissionRenderTarget[oe.id]=new Cn(1,1,{generateMipmaps:!0,type:B.has("EXT_color_buffer_half_float")||B.has("EXT_color_buffer_float")?ba:Kn,minFilter:wi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let ee=v.state.transmissionRenderTarget[oe.id],fe=oe.viewport||U;ee.setSize(fe.z,fe.w);let Me=y.getRenderTarget();y.setRenderTarget(ee),y.getClearColor(k),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),w&&Ne.render(ne);let Se=y.toneMapping;y.toneMapping=0;let Le=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),v.setupLightsView(oe),he===!0&&Ie.setGlobalState(y.clippingPlanes,oe),io(D,ne,oe),$.updateMultisampleRenderTarget(ee),$.updateRenderTargetMipmap(ee),B.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Be=0,De=J.length;Be<De;Be++){let Ge=J[Be],ht=Ge.object,et=Ge.geometry,_t=Ge.material,tt=Ge.group;if(_t.side===2&&ht.layers.test(oe.layers)){let qe=_t.side;_t.side=1,_t.needsUpdate=!0,Td(ht,ne,oe,et,_t,tt),_t.side=qe,_t.needsUpdate=!0,ke=!0}}ke===!0&&($.updateMultisampleRenderTarget(ee),$.updateRenderTargetMipmap(ee))}y.setRenderTarget(Me),y.setClearColor(k,W),Le!==void 0&&(oe.viewport=Le),y.toneMapping=Se}function io(D,J,ne){let oe=J.isScene===!0?J.overrideMaterial:null;for(let ee=0,fe=D.length;ee<fe;ee++){let Me=D[ee],Se=Me.object,Le=Me.geometry,ke=oe===null?Me.material:oe,Be=Me.group;Se.layers.test(ne.layers)&&Td(Se,J,ne,Le,ke,Be)}}function Td(D,J,ne,oe,ee,fe){D.onBeforeRender(y,J,ne,oe,ee,fe),D.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ee.onBeforeRender(y,J,ne,oe,D,fe),ee.transparent===!0&&ee.side===2&&ee.forceSinglePass===!1?(ee.side=1,ee.needsUpdate=!0,y.renderBufferDirect(ne,J,oe,ee,D,fe),ee.side=0,ee.needsUpdate=!0,y.renderBufferDirect(ne,J,oe,ee,D,fe),ee.side=2):y.renderBufferDirect(ne,J,oe,ee,D,fe),D.onAfterRender(y,J,ne,oe,ee,fe)}function no(D,J,ne){J.isScene!==!0&&(J=S);let oe=te.get(D),ee=v.state.lights,fe=v.state.shadowsArray,Me=ee.state.version,Se=ge.getParameters(D,ee.state,fe,J,ne),Le=ge.getProgramCacheKey(Se),ke=oe.programs;oe.environment=D.isMeshStandardMaterial?J.environment:null,oe.fog=J.fog,oe.envMap=(D.isMeshStandardMaterial?ue:se).get(D.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,ke===void 0&&(D.addEventListener("dispose",Qt),ke=new Map,oe.programs=ke);let Be=ke.get(Le);if(Be!==void 0){if(oe.currentProgram===Be&&oe.lightsStateVersion===Me)return Ad(D,Se),Be}else Se.uniforms=ge.getUniforms(D),D.onBeforeCompile(Se,y),Be=ge.acquireProgram(Se,Le),ke.set(Le,Be),oe.uniforms=Se.uniforms;let De=oe.uniforms;return(D.isShaderMaterial||D.isRawShaderMaterial)&&D.clipping!==!0||(De.clippingPlanes=Ie.uniform),Ad(D,Se),oe.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(D),oe.lightsStateVersion=Me,oe.needsLights&&(De.ambientLightColor.value=ee.state.ambient,De.lightProbe.value=ee.state.probe,De.directionalLights.value=ee.state.directional,De.directionalLightShadows.value=ee.state.directionalShadow,De.spotLights.value=ee.state.spot,De.spotLightShadows.value=ee.state.spotShadow,De.rectAreaLights.value=ee.state.rectArea,De.ltc_1.value=ee.state.rectAreaLTC1,De.ltc_2.value=ee.state.rectAreaLTC2,De.pointLights.value=ee.state.point,De.pointLightShadows.value=ee.state.pointShadow,De.hemisphereLights.value=ee.state.hemi,De.directionalShadowMap.value=ee.state.directionalShadowMap,De.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,De.spotShadowMap.value=ee.state.spotShadowMap,De.spotLightMatrix.value=ee.state.spotLightMatrix,De.spotLightMap.value=ee.state.spotLightMap,De.pointShadowMap.value=ee.state.pointShadowMap,De.pointShadowMatrix.value=ee.state.pointShadowMatrix),oe.currentProgram=Be,oe.uniformsList=null,Be}function Ed(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=vs.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Ad(D,J){let ne=te.get(D);ne.outputColorSpace=J.outputColorSpace,ne.batching=J.batching,ne.batchingColor=J.batchingColor,ne.instancing=J.instancing,ne.instancingColor=J.instancingColor,ne.instancingMorph=J.instancingMorph,ne.skinning=J.skinning,ne.morphTargets=J.morphTargets,ne.morphNormals=J.morphNormals,ne.morphColors=J.morphColors,ne.morphTargetsCount=J.morphTargetsCount,ne.numClippingPlanes=J.numClippingPlanes,ne.numIntersection=J.numClipIntersection,ne.vertexAlphas=J.vertexAlphas,ne.vertexTangents=J.vertexTangents,ne.toneMapping=J.toneMapping}zi.setAnimationLoop((function(D){Fi&&Fi(D)})),typeof self!="undefined"&&zi.setContext(self),this.setAnimationLoop=function(D){Fi=D,nt.setAnimationLoop(D),D===null?zi.stop():zi.start()},nt.addEventListener("sessionstart",eo),nt.addEventListener("sessionend",to),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(J),J=nt.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,J,N),v=Ce.get(D,_.length),v.init(J),_.push(v),z.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),ae.setFromProjectionMatrix(z),P=this.localClippingEnabled,he=Ie.init(this.clippingPlanes,P),m=Ee.get(D,g.length),m.init(),g.push(m),nt.enabled===!0&&nt.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&tc(fe,J,-1/0,y.sortObjects)}tc(D,J,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(le,V),w=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,w&&Ne.addToRenderList(m,D),this.info.render.frame++,he===!0&&Ie.beginShadows();let ne=v.state.shadowsArray;xe.render(ne,D,J),he===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,ee=m.transmissive;if(v.setupLights(),J.isArrayCamera){let fe=J.cameras;if(ee.length>0)for(let Me=0,Se=fe.length;Me<Se;Me++)Sd(oe,ee,D,fe[Me]);w&&Ne.render(D);for(let Me=0,Se=fe.length;Me<Se;Me++){let Le=fe[Me];wd(m,D,Le,Le.viewport)}}else ee.length>0&&Sd(oe,ee,D,J),w&&Ne.render(D),wd(m,D,J);N!==null&&($.updateMultisampleRenderTarget(N),$.updateRenderTargetMipmap(N)),D.isScene===!0&&D.onAfterRender(y,D,J),kt.resetDefaultState(),E=-1,b=null,_.pop(),_.length>0?(v=_[_.length-1],he===!0&&Ie.setGlobalState(y.clippingPlanes,v.state.camera)):v=null,g.pop(),m=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(D,J,ne){te.get(D.texture).__webglTexture=J,te.get(D.depthTexture).__webglTexture=ne;let oe=te.get(D);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=ne===void 0,oe.__autoAllocateDepthBuffer||B.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,J){let ne=te.get(D);ne.__webglFramebuffer=J,ne.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,ne=0){N=D,T=J,L=ne;let oe=!0,ee=null,fe=!1,Me=!1;if(D){let Se=te.get(D);if(Se.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(q.FRAMEBUFFER,null),oe=!1;else if(Se.__webglFramebuffer===void 0)$.setupRenderTarget(D);else if(Se.__hasExternalTextures)$.rebindTextures(D,te.get(D.texture).__webglTexture,te.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Be=D.depthTexture;if(Se.__boundDepthTexture!==Be){if(Be!==null&&te.has(Be)&&(D.width!==Be.image.width||D.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(D)}}let Le=D.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Me=!0);let ke=te.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(ee=Array.isArray(ke[J])?ke[J][ne]:ke[J],fe=!0):ee=D.samples>0&&$.useMultisampledRTT(D)===!1?te.get(D).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[ne]:ke,U.copy(D.viewport),I.copy(D.scissor),G=D.scissorTest}else U.copy(j).multiplyScalar(ie).floor(),I.copy(K).multiplyScalar(ie).floor(),G=re;if(H.bindFramebuffer(q.FRAMEBUFFER,ee)&&oe&&H.drawBuffers(D,ee),H.viewport(U),H.scissor(I),H.setScissorTest(G),fe){let Se=te.get(D.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+J,Se.__webglTexture,ne)}else if(Me){let Se=te.get(D.texture),Le=J||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Se.__webglTexture,ne||0,Le)}E=-1},this.readRenderTargetPixels=function(D,J,ne,oe,ee,fe,Me){if(!D||!D.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Me!==void 0&&(Se=Se[Me]),Se){H.bindFramebuffer(q.FRAMEBUFFER,Se);try{let Le=D.texture,ke=Le.format,Be=Le.type;if(!X.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");J>=0&&J<=D.width-oe&&ne>=0&&ne<=D.height-ee&&q.readPixels(J,ne,oe,ee,mt.convert(ke),mt.convert(Be),fe)}finally{let Le=N!==null?te.get(N).__webglFramebuffer:null;H.bindFramebuffer(q.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(D,J,ne,oe,ee,fe,Me){if(!D||!D.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Me!==void 0&&(Se=Se[Me]),Se){let Le=D.texture,ke=Le.format,Be=Le.type;if(!X.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!X.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=D.width-oe&&ne>=0&&ne<=D.height-ee){H.bindFramebuffer(q.FRAMEBUFFER,Se);let De=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,De),q.bufferData(q.PIXEL_PACK_BUFFER,fe.byteLength,q.STREAM_READ),q.readPixels(J,ne,oe,ee,mt.convert(ke),mt.convert(Be),0);let Ge=N!==null?te.get(N).__webglFramebuffer:null;H.bindFramebuffer(q.FRAMEBUFFER,Ge);let ht=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await(function(et,_t,tt){return new Promise((function(qe,jt){setTimeout((function Ut(){switch(et.clientWaitSync(_t,et.SYNC_FLUSH_COMMANDS_BIT,0)){case et.WAIT_FAILED:jt();break;case et.TIMEOUT_EXPIRED:setTimeout(Ut,tt);break;default:qe()}}),tt)}))})(q,ht,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,De),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,fe),q.deleteBuffer(De),q.deleteSync(ht),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,J=null,ne=0){D.isTexture!==!0&&(ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,D=arguments[1]);let oe=Math.pow(2,-ne),ee=Math.floor(D.image.width*oe),fe=Math.floor(D.image.height*oe),Me=J!==null?J.x:0,Se=J!==null?J.y:0;$.setTexture2D(D,0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,Me,Se,ee,fe),H.unbindTexture()},this.copyTextureToTexture=function(D,J,ne=null,oe=null,ee=0){let fe,Me,Se,Le,ke,Be,De,Ge,ht;D.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,D=arguments[1],J=arguments[2],ee=arguments[3]||0,ne=null);let et=D.isCompressedTexture?D.mipmaps[ee]:D.image;ne!==null?(fe=ne.max.x-ne.min.x,Me=ne.max.y-ne.min.y,Se=ne.isBox3?ne.max.z-ne.min.z:1,Le=ne.min.x,ke=ne.min.y,Be=ne.isBox3?ne.min.z:0):(fe=et.width,Me=et.height,Se=et.depth||1,Le=0,ke=0,Be=0),oe!==null?(De=oe.x,Ge=oe.y,ht=oe.z):(De=0,Ge=0,ht=0);let _t=mt.convert(J.format),tt=mt.convert(J.type),qe;J.isData3DTexture?($.setTexture3D(J,0),qe=q.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?($.setTexture2DArray(J,0),qe=q.TEXTURE_2D_ARRAY):($.setTexture2D(J,0),qe=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,J.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,J.unpackAlignment);let jt=q.getParameter(q.UNPACK_ROW_LENGTH),Ut=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ve=q.getParameter(q.UNPACK_SKIP_PIXELS),Fe=q.getParameter(q.UNPACK_SKIP_ROWS),ki=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,et.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,et.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Le),q.pixelStorei(q.UNPACK_SKIP_ROWS,ke),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Be);let ic=D.isDataArrayTexture||D.isData3DTexture,qs=J.isDataArrayTexture||J.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let es=te.get(D),nc=te.get(J),rc=te.get(es.__renderTarget),sc=te.get(nc.__renderTarget);H.bindFramebuffer(q.READ_FRAMEBUFFER,rc.__webglFramebuffer),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,sc.__webglFramebuffer);for(let Bn=0;Bn<Se;Bn++)ic&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(D).__webglTexture,ee,Be+Bn),D.isDepthTexture?(qs&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,te.get(J).__webglTexture,ee,ht+Bn),q.blitFramebuffer(Le,ke,fe,Me,De,Ge,fe,Me,q.DEPTH_BUFFER_BIT,q.NEAREST)):qs?q.copyTexSubImage3D(qe,ee,De,Ge,ht+Bn,Le,ke,fe,Me):q.copyTexSubImage2D(qe,ee,De,Ge,ht+Bn,Le,ke,fe,Me);H.bindFramebuffer(q.READ_FRAMEBUFFER,null),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else qs?D.isDataTexture||D.isData3DTexture?q.texSubImage3D(qe,ee,De,Ge,ht,fe,Me,Se,_t,tt,et.data):J.isCompressedArrayTexture?q.compressedTexSubImage3D(qe,ee,De,Ge,ht,fe,Me,Se,_t,et.data):q.texSubImage3D(qe,ee,De,Ge,ht,fe,Me,Se,_t,tt,et):D.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ee,De,Ge,fe,Me,_t,tt,et.data):D.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ee,De,Ge,et.width,et.height,_t,et.data):q.texSubImage2D(q.TEXTURE_2D,ee,De,Ge,fe,Me,_t,tt,et);q.pixelStorei(q.UNPACK_ROW_LENGTH,jt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ut),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ve),q.pixelStorei(q.UNPACK_SKIP_ROWS,Fe),q.pixelStorei(q.UNPACK_SKIP_IMAGES,ki),ee===0&&J.generateMipmaps&&q.generateMipmap(qe),H.unbindTexture()},this.copyTextureToTexture3D=function(D,J,ne=null,oe=null,ee=0){return D.isTexture!==!0&&(ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ne=arguments[0]||null,oe=arguments[1]||null,D=arguments[2],J=arguments[3],ee=arguments[4]||0),ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,J,ne,oe,ee)},this.initRenderTarget=function(D){te.get(D).__webglFramebuffer===void 0&&$.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?$.setTextureCube(D,0):D.isData3DTexture?$.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?$.setTexture2DArray(D,0):$.setTexture2D(D,0),H.unbindTexture()},this.resetState=function(){T=0,L=0,N=null,H.reset(),kt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}},Jo=class extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},y2=new O,M2=new O,b2=new O,w2=new O,S2=new de,T2=new de,E2=new Te,A2=new O,C2=new O,R2=new O,P2=new de,L2=new de,I2=new de,D2=new O,U2=new O,N2=new O,O2=new at,F2=new at,z2=new O,k2=new Te,B2=new O,H2=new qi,V2=new Te,G2=new Pr,Ir=class extends ti{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},W2=new Te,j2=new Te,Ko=class extends hi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fs=new Te,Ap=new Te,Eo=[],Cp=new ui,hg=new Te,ia=new ut,na=new qi,Ts=class extends ut{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ko(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,hg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fs),Cp.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fs),na.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ia.geometry=this.geometry,ia.material=this.material,ia.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(i),e.ray.intersectsSphere(na)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,fs),Ap.multiplyMatrices(i,fs),ia.matrixWorld=Ap,ia.raycast(e,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=s,l.object=this,t.push(l)}Eo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ko(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ir(new Float32Array(r*this.count),r,this.count,wu,ln));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},kh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},X2=new Te,q2=new Oe(1,1,1),Y2=new Ss,Z2=new ui,J2=new qi,K2=new O,$2=new O,Q2=new O,ex=new kh,tx=new ut,ix=new O,nx=new O,rx=new Te,sx=new Pr,ax=new qi,ox=new O,lx=new O,cx=new O,hx=new O,ux=new Te,dx=new Pr,px=new qi,fx=new O,Ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new de:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new O,r=[],s=[],a=[],o=new O,l=new Te;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new O)}s[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ot(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ot(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ma=class extends Ti{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new de){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bh=class extends ma{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ao=new O,Fc=new Cu,zc=new Cu,kc=new Cu,Hh=class extends Ti{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ao.subVectors(r[0],r[1]).add(r[0]),o=Ao);let d=r[c%s],u=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ao.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),Fc.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,x,m),zc.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,x,m),kc.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,x,m)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),zc.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),kc.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(Fc.calc(h),zc.calc(h),kc.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};$o=class extends Ti{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(oa(e,r.x,s.x,a.x,o.x),oa(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vh=class extends Ti{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(oa(e,r.x,s.x,a.x,o.x),oa(e,r.y,s.y,a.y,o.y),oa(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qo=class extends Ti{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gh=class extends Ti{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Ti{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(aa(e,r.x,s.x,a.x),aa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Ti{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(aa(e,r.x,s.x,a.x),aa(e,r.y,s.y,a.y),aa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(Rp(o,l.x,c.x,h.x,d.x),Rp(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new de().fromArray(r))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Bh,CatmullRomCurve3:Hh,CubicBezierCurve:$o,CubicBezierCurve3:Vh,EllipseCurve:ma,LineCurve:Qo,LineCurve3:Gh,QuadraticBezierCurve:el,QuadraticBezierCurve3:tl,SplineCurve:il}),Wh=class extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new nl[r.type]().fromJSON(r))}return this}},ga=class extends Wh{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Qo(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new el(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new $o(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new il(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new ma(e,t,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},rl=class n extends $e{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ot(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new O,u=new de,p=new O,f=new O,x=new O,m=0,v=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,p.x=1*v,p.y=-m,p.z=0*v,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let g=0;g<=t;g++){let _=i+g*h*r,y=Math.sin(_),A=Math.cos(_);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*y,d.y=e[T].y,d.z=e[T].x*A,a.push(d.x,d.y,d.z),u.x=g/t,u.y=T/(e.length-1),o.push(u.x,u.y);let L=l[3*T+0]*y,N=l[3*T+1],E=l[3*T+0]*A;c.push(L,N,E)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){let y=_+g*e.length,A=y,T=y+e.length,L=y+e.length+1,N=y+1;s.push(A,T,N),s.push(L,N,T)}this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("uv",new Ae(o,2)),this.setAttribute("normal",new Ae(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},jh=class n extends rl{constructor(e=1,t=1,i=4,r=8){let s=new ga;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Xh=class n extends $e{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new O,h=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ae(a,3)),this.setAttribute("normal",new Ae(o,3)),this.setAttribute("uv",new Ae(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},St=class n extends $e{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,x=[],m=i/2,v=0;function g(_){let y=f,A=new de,T=new O,L=0,N=_===!0?e:t,E=_===!0?1:-1;for(let U=1;U<=r;U++)d.push(0,m*E,0),u.push(0,E,0),p.push(.5,.5),f++;let b=f;for(let U=0;U<=r;U++){let I=U/r*l+o,G=Math.cos(I),k=Math.sin(I);T.x=N*k,T.y=m*E,T.z=N*G,d.push(T.x,T.y,T.z),u.push(0,E,0),A.x=.5*G+.5,A.y=.5*k*E+.5,p.push(A.x,A.y),f++}for(let U=0;U<r;U++){let I=y+U,G=b+U;_===!0?h.push(G,G+1,I):h.push(G+1,G,I),L+=3}c.addGroup(v,L,_===!0?1:2),v+=L}(function(){let _=new O,y=new O,A=0,T=(t-e)/i;for(let L=0;L<=s;L++){let N=[],E=L/s,b=E*(t-e)+e;for(let U=0;U<=r;U++){let I=U/r,G=I*l+o,k=Math.sin(G),W=Math.cos(G);y.x=b*k,y.y=-E*i+m,y.z=b*W,d.push(y.x,y.y,y.z),_.set(k,T,W).normalize(),u.push(_.x,_.y,_.z),p.push(I,1-E),N.push(f++)}x.push(N)}for(let L=0;L<r;L++)for(let N=0;N<s;N++){let E=x[N][L],b=x[N+1][L],U=x[N+1][L+1],I=x[N][L+1];(e>0||N!==0)&&(h.push(E,b,I),A+=3),(t>0||N!==s-1)&&(h.push(b,U,I),A+=3)}c.addGroup(v,A,0),v+=A})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qh=class n extends St{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Dr=class n extends $e{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(u,p,f,x){let m=x+1,v=[];for(let g=0;g<=m;g++){v[g]=[];let _=u.clone().lerp(f,g/m),y=p.clone().lerp(f,g/m),A=m-g;for(let T=0;T<=A;T++)v[g][T]=T===0&&g===m?_:_.clone().lerp(y,T/A)}for(let g=0;g<m;g++)for(let _=0;_<2*(m-g)-1;_++){let y=Math.floor(_/2);_%2==0?(l(v[g][y+1]),l(v[g+1][y]),l(v[g][y])):(l(v[g][y+1]),l(v[g+1][y+1]),l(v[g+1][y]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,x){x<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=x/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new O,f=new O,x=new O;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],x),o(p,f,x,u)})(r),(function(u){let p=new O;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let u=new O;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let x=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(x,1-m)}var p;(function(){let f=new O,x=new O,m=new O,v=new O,g=new de,_=new de,y=new de;for(let A=0,T=0;A<s.length;A+=9,T+=6){f.set(s[A+0],s[A+1],s[A+2]),x.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),g.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),y.set(a[T+4],a[T+5]),v.copy(f).add(x).add(m).divideScalar(3);let L=d(v);h(g,T+0,f,L),h(_,T+2,x,L),h(y,T+4,m,L)}})(),(function(){for(let f=0;f<a.length;f+=6){let x=a[f+0],m=a[f+2],v=a[f+4],g=Math.max(x,m,v),_=Math.min(x,m,v);g>.9&&_<.1&&(x<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ae(s,3)),this.setAttribute("normal",new Ae(s.slice(),3)),this.setAttribute("uv",new Ae(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Yh=class n extends Dr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Co=new O,Ro=new O,Bc=new O,Po=new Yn,Zh=class extends $e{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(ko*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:x,b:m,c:v}=Po;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Po.getNormal(Bc),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let _=(g+1)%3,y=d[g],A=d[_],T=Po[h[g]],L=Po[h[_]],N=`${y}_${A}`,E=`${A}_${y}`;E in u&&u[E]?(Bc.dot(u[E].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(L.x,L.y,L.z)),u[E]=null):N in u||(u[N]={index0:c[g],index1:c[_],normal:Bc.clone()})}}for(let f in u)if(u[f]){let{index0:x,index1:m}=u[f];Co.fromBufferAttribute(o,x),Ro.fromBufferAttribute(o,m),p.push(Co.x,Co.y,Co.z),p.push(Ro.x,Ro.y,Ro.z)}this.setAttribute("position",new Ae(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},sl=class extends ga{constructor(e){super(e),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ga().fromJSON(r))}return this}},ug=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Pp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(f,x,m,v){let g=[],_,y,A,T,L;for(_=0,y=x.length;_<y;_++)A=x[_]*v,T=_<y-1?x[_+1]*v:f.length,L=Pp(f,A,T,v,!1),L===L.next&&(L.steiner=!0),g.push(_g(L));for(g.sort(gg),_=0;_<g.length;_++)m=vg(g[_],m);return m})(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<r;f+=t)d=n[f],u=n[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return va(s,a,t,o,l,p,0),a};Jn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Ip(e),Dp(i,e);let a=e.length;t.forEach(Ip);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Dp(i,t[l]);let o=ug(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};$h=class n extends $e{constructor(e=new sl([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Mg,_,y,A,T,L,N=!1;v&&(_=v.getSpacedPoints(h),N=!0,u=!1,y=v.computeFrenetFrames(h,!1),A=new O,T=new O,L=new O),u||(m=0,p=0,f=0,x=0);let E=o.extractPoints(c),b=E.shape,U=E.holes;if(!Jn.isClockWise(b)){b=b.reverse();for(let F=0,M=U.length;F<M;F++){let S=U[F];Jn.isClockWise(S)&&(U[F]=S.reverse())}}let I=Jn.triangulateShape(b,U),G=b;for(let F=0,M=U.length;F<M;F++){let S=U[F];b=b.concat(S)}function k(F,M,S){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(M,S)}let W=b.length,Y=I.length;function Q(F,M,S){let w,R,B,X=F.x-M.x,H=F.y-M.y,Z=S.x-F.x,te=S.y-F.y,$=X*X+H*H,se=X*te-H*Z;if(Math.abs(se)>Number.EPSILON){let ue=Math.sqrt($),ve=Math.sqrt(Z*Z+te*te),ye=M.x-H/ue,ce=M.y+X/ue,ge=((S.x-te/ve-ye)*te-(S.y+Z/ve-ce)*Z)/(X*te-H*Z);w=ye+X*ge-F.x,R=ce+H*ge-F.y;let me=w*w+R*R;if(me<=2)return new de(w,R);B=Math.sqrt(me/2)}else{let ue=!1;X>Number.EPSILON?Z>Number.EPSILON&&(ue=!0):X<-Number.EPSILON?Z<-Number.EPSILON&&(ue=!0):Math.sign(H)===Math.sign(te)&&(ue=!0),ue?(w=-H,R=X,B=Math.sqrt($)):(w=X,R=H,B=Math.sqrt($/2))}return new de(w/B,R/B)}let ie=[];for(let F=0,M=G.length,S=M-1,w=F+1;F<M;F++,S++,w++)S===M&&(S=0),w===M&&(w=0),ie[F]=Q(G[F],G[S],G[w]);let le=[],V,j=ie.concat();for(let F=0,M=U.length;F<M;F++){let S=U[F];V=[];for(let w=0,R=S.length,B=R-1,X=w+1;w<R;w++,B++,X++)B===R&&(B=0),X===R&&(X=0),V[w]=Q(S[w],S[B],S[X]);le.push(V),j=j.concat(V)}for(let F=0;F<m;F++){let M=F/m,S=p*Math.cos(M*Math.PI/2),w=f*Math.sin(M*Math.PI/2)+x;for(let R=0,B=G.length;R<B;R++){let X=k(G[R],ie[R],w);ae(X.x,X.y,-S)}for(let R=0,B=U.length;R<B;R++){let X=U[R];V=le[R];for(let H=0,Z=X.length;H<Z;H++){let te=k(X[H],V[H],w);ae(te.x,te.y,-S)}}}let K=f+x;for(let F=0;F<W;F++){let M=u?k(b[F],j[F],K):b[F];N?(T.copy(y.normals[0]).multiplyScalar(M.x),A.copy(y.binormals[0]).multiplyScalar(M.y),L.copy(_[0]).add(T).add(A),ae(L.x,L.y,L.z)):ae(M.x,M.y,0)}for(let F=1;F<=h;F++)for(let M=0;M<W;M++){let S=u?k(b[M],j[M],K):b[M];N?(T.copy(y.normals[F]).multiplyScalar(S.x),A.copy(y.binormals[F]).multiplyScalar(S.y),L.copy(_[F]).add(T).add(A),ae(L.x,L.y,L.z)):ae(S.x,S.y,d/h*F)}for(let F=m-1;F>=0;F--){let M=F/m,S=p*Math.cos(M*Math.PI/2),w=f*Math.sin(M*Math.PI/2)+x;for(let R=0,B=G.length;R<B;R++){let X=k(G[R],ie[R],w);ae(X.x,X.y,d+S)}for(let R=0,B=U.length;R<B;R++){let X=U[R];V=le[R];for(let H=0,Z=X.length;H<Z;H++){let te=k(X[H],V[H],w);N?ae(te.x,te.y+_[h-1].y,_[h-1].x+S):ae(te.x,te.y,d+S)}}}function re(F,M){let S=F.length;for(;--S>=0;){let w=S,R=S-1;R<0&&(R=F.length-1);for(let B=0,X=h+2*m;B<X;B++){let H=W*B,Z=W*(B+1);P(M+w+H,M+R+H,M+R+Z,M+w+Z)}}}function ae(F,M,S){l.push(F),l.push(M),l.push(S)}function he(F,M,S){C(F),C(M),C(S);let w=r.length/3,R=g.generateTopUV(i,r,w-3,w-2,w-1);z(R[0]),z(R[1]),z(R[2])}function P(F,M,S,w){C(F),C(M),C(w),C(M),C(S),C(w);let R=r.length/3,B=g.generateSideWallUV(i,r,R-6,R-3,R-2,R-1);z(B[0]),z(B[1]),z(B[3]),z(B[1]),z(B[2]),z(B[3])}function C(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function z(F){s.push(F.x),s.push(F.y)}(function(){let F=r.length/3;if(u){let M=0,S=W*M;for(let w=0;w<Y;w++){let R=I[w];he(R[2]+S,R[1]+S,R[0]+S)}M=h+2*m,S=W*M;for(let w=0;w<Y;w++){let R=I[w];he(R[0]+S,R[1]+S,R[2]+S)}}else{for(let M=0;M<Y;M++){let S=I[M];he(S[2],S[1],S[0])}for(let M=0;M<Y;M++){let S=I[M];he(S[0]+W*h,S[1]+W*h,S[2]+W*h)}}i.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,M=0;re(G,M),M+=G.length;for(let S=0,w=U.length;S<w;S++){let R=U[S];re(R,M),M+=R.length}i.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Ae(r,3)),this.setAttribute("uv",new Ae(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new nl[r.type]().fromJSON(r)),new n(i,e.options)}},Mg={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new de(s,a),new de(o,l),new de(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],x=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new de(a,1-l),new de(c,1-d),new de(u,1-f),new de(x,1-v)]:[new de(o,1-l),new de(h,1-d),new de(p,1-f),new de(m,1-v)]}},Nr=class n extends Dr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Qh=class n extends Dr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},eu=class n extends $e{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new O,f=new de;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let v=s+m/i*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let x=0;x<r;x++){let m=x*(i+1);for(let v=0;v<i;v++){let g=v+m,_=g,y=g+i+1,A=g+i+2,T=g+1;o.push(_,y,T),o.push(y,A,T)}}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},tu=class n extends $e{constructor(e=new sl([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;Jn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let g=f[m];Jn.isClockWise(g)===!0&&(f[m]=g.reverse())}let x=Jn.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let g=f[m];p=p.concat(g)}for(let m=0,v=p.length;m<v;m++){let g=p[m];r.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let m=0,v=x.length;m<v;m++){let g=x[m],_=g[0]+d,y=g[1]+d,A=g[2]+d;i.push(_,y,A),l+=3}}this.setIndex(i),this.setAttribute("position",new Ae(r,3)),this.setAttribute("normal",new Ae(s,3)),this.setAttribute("uv",new Ae(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},Zi=class n extends $e{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,p=[],f=[],x=[],m=[];for(let v=0;v<=i;v++){let g=[],_=v/i,y=0;v===0&&a===0?y=.5/t:v===i&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let T=A/t;d.x=-e*Math.cos(r+T*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(r+T*s)*Math.sin(a+_*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(T+y,1-_),g.push(c++)}h.push(g)}for(let v=0;v<i;v++)for(let g=0;g<t;g++){let _=h[v][g+1],y=h[v][g],A=h[v+1][g],T=h[v+1][g+1];(v!==0||a>0)&&p.push(_,y,T),(v!==i-1||l<Math.PI)&&p.push(y,A,T)}this.setIndex(p),this.setAttribute("position",new Ae(f,3)),this.setAttribute("normal",new Ae(x,3)),this.setAttribute("uv",new Ae(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},iu=class n extends Dr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nu=class n extends $e{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new O,d=new O,u=new O;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let x=f/r*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let x=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,v=(r+1)*(p-1)+f,g=(r+1)*p+f;a.push(x,m,g),a.push(m,v,g)}this.setIndex(a),this.setAttribute("position",new Ae(o,3)),this.setAttribute("normal",new Ae(l,3)),this.setAttribute("uv",new Ae(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},ru=class n extends $e{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=new O,u=new O,p=new O,f=new O,x=new O,m=new O,v=new O;for(let _=0;_<=i;++_){let y=_/i*s*Math.PI*2;g(y,s,a,e,p),g(y+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),x.crossVectors(m,v),v.crossVectors(x,m),x.normalize(),v.normalize();for(let A=0;A<=r;++A){let T=A/r*Math.PI*2,L=-t*Math.cos(T),N=t*Math.sin(T);d.x=p.x+(L*v.x+N*x.x),d.y=p.y+(L*v.y+N*x.y),d.z=p.z+(L*v.z+N*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(_/i),h.push(A/r)}}for(let _=1;_<=i;_++)for(let y=1;y<=r;y++){let A=(r+1)*(_-1)+(y-1),T=(r+1)*_+(y-1),L=(r+1)*_+y,N=(r+1)*(_-1)+y;o.push(A,T,N),o.push(T,L,N)}function g(_,y,A,T,L){let N=Math.cos(_),E=Math.sin(_),b=A/y*_,U=Math.cos(b);L.x=T*(2+U)*.5*N,L.y=T*(2+U)*E*.5,L.z=T*Math.sin(b)*.5}this.setIndex(o),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(c,3)),this.setAttribute("uv",new Ae(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},su=class n extends $e{constructor(e=new tl(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new de,h=new O,d=[],u=[],p=[],f=[];function x(m){h=e.getPointAt(m/t,h);let v=a.normals[m],g=a.binormals[m];for(let _=0;_<=r;_++){let y=_/r*Math.PI*2,A=Math.sin(y),T=-Math.cos(y);l.x=T*v.x+A*g.x,l.y=T*v.y+A*g.y,l.z=T*v.z+A*g.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)x(m);x(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let g=(r+1)*(m-1)+(v-1),_=(r+1)*m+(v-1),y=(r+1)*m+v,A=(r+1)*(m-1)+v;f.push(g,_,A),f.push(_,y,A)}})()})(),this.setIndex(f),this.setAttribute("position",new Ae(d,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new nl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},au=class extends $e{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new O,s=new O;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let x=0;x<3;x++){let m=o.getX(p+x),v=o.getX(p+(x+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),Up(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Up(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ae(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};mx=Object.freeze({__proto__:null,BoxGeometry:Ct,CapsuleGeometry:jh,CircleGeometry:Xh,ConeGeometry:qh,CylinderGeometry:St,DodecahedronGeometry:Yh,EdgesGeometry:Zh,ExtrudeGeometry:$h,IcosahedronGeometry:Nr,LatheGeometry:rl,OctahedronGeometry:Qh,PlaneGeometry:fa,PolyhedronGeometry:Dr,RingGeometry:eu,ShapeGeometry:tu,SphereGeometry:Zi,TetrahedronGeometry:iu,TorusGeometry:nu,TorusKnotGeometry:ru,TubeGeometry:su,WireframeGeometry:au}),er=class extends Lr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};Es=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ou=class extends Es{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dd:s=e,o=2*t-i;break;case Ud:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dd:a=e,l=2*i-t;break;case Ud:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),x=f*f,m=x*f,v=-u*m+2*u*x-u*f,g=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*f+1,_=(-1-p)*m+(1.5+p)*x+.5*f,y=p*m-p*x;for(let A=0;A!==o;++A)s[A]=v*a[h+A]+g*a[c+A]+_*a[l+A]+y*a[d+A];return s}},lu=class extends Es{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},cu=class extends Es{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ou(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bo:t=this.InterpolantFactoryMethodDiscrete;break;case Mh:t=this.InterpolantFactoryMethodLinear;break;case cc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return Mh;case this.InterpolantFactoryMethodSmooth:return cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&bg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Xi.prototype.TimeBufferType=Float32Array,Xi.prototype.ValueBufferType=Float32Array,Xi.prototype.DefaultInterpolation=Mh;Ar=class extends Xi{constructor(e,t,i){super(e,t,i)}};Ar.prototype.ValueTypeName="bool",Ar.prototype.ValueBufferType=Array,Ar.prototype.DefaultInterpolation=Bo,Ar.prototype.InterpolantFactoryMethodLinear=void 0,Ar.prototype.InterpolantFactoryMethodSmooth=void 0;hu=class extends Xi{};hu.prototype.ValueTypeName="color";uu=class extends Xi{};uu.prototype.ValueTypeName="number";du=class extends Es{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(s,0,a,c-o,a,c,l);return s}},al=class extends Xi{InterpolantFactoryMethodLinear(e){return new du(this.times,this.values,this.getValueSize(),e)}};al.prototype.ValueTypeName="quaternion",al.prototype.InterpolantFactoryMethodSmooth=void 0;Cr=class extends Xi{constructor(e,t,i){super(e,t,i)}};Cr.prototype.ValueTypeName="string",Cr.prototype.ValueBufferType=Array,Cr.prototype.DefaultInterpolation=Bo,Cr.prototype.InterpolantFactoryMethodLinear=void 0,Cr.prototype.InterpolantFactoryMethodSmooth=void 0;pu=class extends Xi{};pu.prototype.ValueTypeName="vector";Np={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},fu=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},wg=new fu,ya=class{constructor(e){this.manager=e!==void 0?e:wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ya.DEFAULT_MATERIAL_NAME="__DEFAULT";mu=class extends ya{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Np.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=ua("img");function l(){h(),Np.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},ol=class extends ya{constructor(e){super(e)}load(e,t,i,r){let s=new ti,a=new mu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,r),s}},ll=class extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},cl=class extends ll{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hc=new Te,Op=new O,Fp=new O,gu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),Fp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fp),t.updateMatrixWorld(),Hc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gx=new Te,vx=new O,xx=new O,vu=class extends gu{constructor(){super(new Qn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new vu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_x=new Te,yx=new Te,Mx=new Te,bx=new O,wx=new hn,Sx=new O,Tx=new O,Ex=new O,Ax=new hn,Cx=new O,Rx=new O,Ru="\\[\\]\\.:\\/",Sg=new RegExp("["+Ru+"]","g"),Vc="[^"+Ru+"]",Tg="[^"+Ru.replace("\\.","")+"]",Eg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Vc)+/(WCOD+)?/.source.replace("WCOD",Tg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc)+"$"),Ag=["material","materials","bones","map"],st=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ag.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=class{constructor(n,e,t){let i=t||st.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray],st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Px=new Float32Array(1),zp=new Te,hl=class{constructor(e,t,i=0,r=1/0){this.ray=new Pr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new da,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zp),this}intersectObject(e,t=!0,i=[]){return xu(e,this,i,t),i.sort(kp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)xu(e[r],this,i,t);return i.sort(kp),i}};Lx=new de,Ix=new O,Dx=new O,Ux=new O,Nx=new O,Ox=new Te,Fx=new Te,zx=new O,kx=new Oe,Bx=new Oe,Hx=new O,Vx=new O,Gx=new O,Wx=new O,jx=new pa,Xx=new ui,qx=new O;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function Ei(n,e,t,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;wa.copy(e),wa[i]=0,wa.normalize();let c=.5*a/(a+o),h=1-wa.angleTo(n)/l;return Math.sign(wa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var wa,tr,Pu=Nt(()=>{Ki();wa=new O;tr=class extends Ct{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new O,l=new O,c=new O(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,f=new O,x=.5/r;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:f.set(1,0,0),u[v+0]=Ei(f,l,"z","y",s,i),u[v+1]=1-Ei(f,l,"y","z",s,t);break;case 1:f.set(-1,0,0),u[v+0]=1-Ei(f,l,"z","y",s,i),u[v+1]=1-Ei(f,l,"y","z",s,t);break;case 2:f.set(0,1,0),u[v+0]=1-Ei(f,l,"x","z",s,e),u[v+1]=Ei(f,l,"z","x",s,i);break;case 3:f.set(0,-1,0),u[v+0]=1-Ei(f,l,"x","z",s,e),u[v+1]=1-Ei(f,l,"z","x",s,i);break;case 4:f.set(0,0,1),u[v+0]=1-Ei(f,l,"x","y",s,e),u[v+1]=1-Ei(f,l,"y","x",s,t);break;case 5:f.set(0,0,-1),u[v+0]=Ei(f,l,"x","y",s,e),u[v+1]=1-Ei(f,l,"y","x",s,t);break}}}});function Jt(n,e,t,i,r){let[s,a,o]=e,l=t[0]-s,c=t[1]-a,h=t[2]-o;n.put(Cg,s+l/2,a+c/2,o+h/2,i,gl(l,c,h),i,r,Math.atan2(l,h),Math.atan2(gl(l,h),c))}function ml(n,e,t,i,r,s,a=.08,o=1,l=0){let c=Math.ceil(42*o);for(let h=0;h<c;h++){let d=l+2*Pn*o*(h+.5)/c;n.block(e+r*dn(d),t,i+r*ii(d),a,.024,2*Pn*r*o/c+.012,s,-d)}}function vl(n,e,t){let i=e+.39,r=["#5f935e","#bc714e","#4e92a1"][t-1];n.block(0,e+.075,0,24.34,.32,18.34,"#382f26"),n.block(0,e+.274,0,24.15,.15,18.15,"#beb5a4"),n.block(0,i-.027,0,23.64,.054,17.64,t===3?"#3b727b":"#516365"),n.block(0,i+.016,0,21.95,.03,14.4,r);let s=t===3?9:10.1,a=t===3?4.5:6.48,o=(l,c,h,d,u=Zt)=>n.block(l,i+.067,c,h,.019,d,u);if(t===1)for(let l=-5;l<=5;l+=2)n.block(l*2,i+.04,0,1.97,.012,14.38,"#699f60");t===3&&n.block(0,i+.04,0,18,.024,9,"#d58f6b"),o(0,0,.088,a*2);for(let l of[-1,1]){if(o(0,l*a,2*s,.092),o(l*s,0,.092,2*a),t===1){n.block(l*(s-1.6),i+.052,0,.15,.025,.15,Zt),o(l*(s-2),0,.085,6.6);for(let c of[-1,1])o(l*(s-1),c*3.3,2,.085),n.cylinder(l*s,i+1.04,c*1.65,.105,2,Zt),Jt(n,[l*s,i+2,c*1.65],[l*(s+.97),i+.1,c*1.65],.055,Sa);n.block(l*s,i+2.03,0,.1,.11,3.37,Zt);for(let c=0;c<=12;c++)Jt(n,[l*s,i+2,1.65-.275*c],[l*(s+.97),i+.1,1.65-.275*c],.022,Zt);for(let c=1;c<=7;c++)n.block(l*(s+.97*c/7),i+2-1.9*c/7,0,.023,.023,3.33,Zt)}else if(t===2){n.block(l*7.9,i+.04,0,4.32,.014,4.26,"#43626c");for(let c of[-2.15,2.15])o(l*7.87,c,4.42,.09);o(5.68*l,0,.092,4.4),ml(n,5.68*l,i+.068,0,1.36,Zt),ml(n,10.06*l,i+.068,0,5.73,Zt,.09,.5,l===1?Pn/2:-Pn/2),n.block(l*10.75,i+1.75,0,.23,3.5,.26,Rt),n.block(l*10.11,i+3.45,0,1.49,.18,.18,Rt),n.block(l*9.39,i+3.5,0,.09,1.12,1.98,Zt);for(let c of[-1,1])n.block(l*9.335,i+3.4,.33*c,.05,.54,.046,Ps),n.block(l*9.335,i+3.4+.25*c,0,.05,.045,.67,Ps);ml(n,9.02*l,i+3.08,0,.29,"#e25320",.053);for(let c=0;c<9;c++){let h=c*.698;Jt(n,[l*9.02+.27*dn(h),i+3.08,.27*ii(h)],[l*9.02+.175*dn(h+.31),i+2.66,.175*ii(h+.31)],.019,Zt)}}else o(l*3,0,.078,9),n.cylinder(0,i+1.37,l*5.22,.13,2.74,Rt),n.cylinder(0,i+.65,l*5.22,.23,1.3,Ps);for(let c=-4;c<=4;c++){let h=c%4===0;n.cylinder(c*2.9,i+(h?2.12:1.55),8.56*l,.073,h?4.24:3.1,Rt),h&&(n.block(c*2.9,i+4.25,8.56*l,.83,.4,.14,Rt,0,l*.3),n.glow(c*2.9,i+4.22,8.45*l,.72,.28,.036,"#ffe9ae",0,l*.3))}for(let c=0;c<12;c++){let h=c===11?.063:.014;n.block(0,i+.12+c*.269,8.56*l,23.23,h,h,Rt),n.block(l*11.6,i+.12+c*.269,0,h,h,17.18,Rt)}for(let c=-13;c<=13;c++)n.block(l*11.61,i+1.56,c*.63,.018,3.05,.018,Rt);for(let c=-18;c<=18;c++)n.block(c*.64,i+1.56,l*8.56,.017,3.05,.017,Rt);for(let c=-2;c<=2;c++)n.cylinder(l*11.6,i+1.55,c*2.85,.073,3.1,Rt);n.block(l*6.2,i+.53,-7.77,3.47,.12,.56,"#b67c44");for(let c of[-1.34,1.34])n.block(l*6.2+c,i+.25,-7.77,.16,.51,.48,Rt)}if(t===3){for(let l=0;l<=7;l++)n.block(0,i+1.44+l*.145,0,.026,l===7?.083:.022,10.36,l===7?Zt:Rt);for(let l=-31;l<=31;l++)n.block(0,i+1.95,l*.16,.018,1,.018,Rt)}else ml(n,0,i+.069,0,t===1?2.15:1.66,Zt);n.put(Rg,2.8,i+.23,1.63,.32,.32,.32,[Zt,"#ff7b32",Pg][t-1]),n.block(0,i+.04,-7.84,2.28,.074,1.13,Rt),n.block(0,i+.091,-7.84,2.18,.043,1.04,"#8e928b")}function lf(n){let e="#c18d59",t="#895436",i="#e8ca85",r="#167fca",s="#429358",a="#f18131",o="#f8c335",l=(c,h,d,u)=>Jt(n,c,h,d,u);n.cylinder(25.4,.145,19.1,21,.19,"#cfb27f",12.15),n.cylinder(29.72,.252,19.1,11.12,.025,"#ac7655",10.7);for(let c=0;c<10;c++)for(let h=0;h<8;h++)(c-4.5)**2/23+(h-3.5)**2/16>=1||n.block(29.7+c-4.5,.272,19.3+h-3.5,.97,.04,.97,(c+h)%2?"#46796c":"#a85846");for(let c=0;c<62;c++){let h=2*Pn*c/62;ii(h)>.5&&Math.abs(dn(h))<.32||Math.abs(ii(h))<.17||n.block(25.4+10.31*dn(h),.5,19+6*ii(h),.48,.93,.1,t,-h-Pn/2)}for(let[c,h,d,u]of[[18.55,18.5,1.56,1.74],[23.25,17.6,1.81,2.21]]){n.cylinder(c,u,h,d*2,.24,t),n.cylinder(c,u+.13,h,d*1.98,.034,e);for(let p=0;p<32;p++){let f=p*Pn/16,x=c+dn(f)*d,m=h+ii(f)*d;p%4===2&&n.cylinder(x,u*.5,m,.16,u,t),!(Math.abs(ii(f))<.39||ii(f)>.62&&Math.abs(dn(f))<.46)&&n.block(x,u+1.25,m,.157,2.4+.32*ii(f*2),.107,p%2?e:t,-f)}for(let p of[-1,1])l([c+p*.55,u+.14,h+d-.2],[c+p*.55,.39,h+d+2.56],.145,Sa),l([c+p*.55,.39,h+d+2.56],[c+p*.55,.39,h+d+3.07],.145,Sa);n.block(c,u/2+.198,h+d+1.19,1.075,.121,gl(u-.25,2.77),Sa,0,Math.atan2(u-.25,2.77)),n.block(c,.32,h+d+2.83,1.05,.12,.58,Sa)}for(let c=0;c<22;c++){let h=18.55+c*.22,d=1.84+c*.021,u=18.45-c*.04;n.block(h,d,u,.22,.115,1.49,e,.17);for(let p of[-1,1])n.block(h,d+.51,u+p*.719,.112,1.13,.098,t)}for(let c=0;c<9;c++)n.block(21,.33+c*.173,21.33-c*.32,1.27,.14,.369,t);for(let[c,h,d,u,p]of[[0,27.23,18.7,1.5,r],[1,30.77,18.8,2.07,Ps],[2,33.28,17.86,1.61,s]]){for(let f of[-1,1])for(let x of[-1,1])n.cylinder(h+f*.88,(u+2.22)/2,d+x*.87,.118,u+2.19,"#382d27"),n.globe(h+f*.88,u+2.2,d+x*.87,.204,.189,.204,p);n.block(h,u,d,1.84,.17,1.84,Rt),n.soft(h,u+2.16,d,2.27,.32,2.24,p),n.globe(h,u+2.48,d,1.34,.85,1.47,p),n.globe(h,u+2.76,d+.58,.85,.85,.81,p),n.globe(h,u+2.7,d+.99,.615,.34,.34,c===1?a:o);for(let f of[-1,1])n.globe(h+.218*f,u+2.93,d+.889,.187,.219,.124,Zt),n.globe(h+.218*f,u+2.93,d+.962,.075,.089,.056,Rt),n.soft(h+f*.86,u+.583,d,.104,1,1.22,c===0?o:a);if(!c)for(let f=-4;f<=4;f++){let x=f*.26;n.globe(h+.91*ii(x),u+2.68+.98*dn(x),d-.5,.49,.82,.22,r),n.globe(h+.91*ii(x),u+2.74+.98*dn(x),d-.39,.12,.165,.045,"#1958a7")}if(c===2){for(let f=0;f<=6;f++)n.block(h,.32+f*.206,d+2.63-.26*f,1.3,.14,.32,f%2?Ps:o);continue}for(let f=0;f<18;f++){let x=f/18,m=x+1/18,v=A=>u+.07-(u-.24)*A*A*(3-2*A),g=d+.86+3.61*x,_=d+.86+3.61*m,y=c?a:o;n.block(h,(v(x)+v(m))/2,(g+_)/2,.96,.092,gl(.2,v(m)-v(x))+.028,y,0,Math.atan2(v(x)-v(m),.2));for(let A of[-1,1])l([h+A*.49,v(x)+.072,g],[h+A*.49,v(m)+.072,_],.173,y)}}for(let c=0;c<=9;c++){let h=c/9;for(let d=0;d<12;d++){let u=p=>[28.11+1.78*h,2.12+.582*h+.635*dn(p*Pn/6),18.73+.636*ii(p*Pn/6)];l(u(d),u(d+1),.041,i),c===0&&l(u(d),[u(d)[0]+1.78,u(d)[1]+.58,u(d)[2]],.036,Zt)}}n.block(32.08,1.885,18.46,1.41,.148,1.21,s,.31);for(let c=0;c<5;c++){let h=26+c*.7,d=23.18+.28*ii(c*1.3);n.cylinder(h,.367,d,.14,.534,Rt),n.cylinder(h,.625,d,.51,.114,[s,o,Ps,r,a][c])}for(let c of[19,30,34]){n.block(c,.545,13.43,2.75,.15,.52,e);for(let h of[-1,1])n.block(c+h,.34,13.43,.14,.42,.55,Rt)}}var Cg,Rg,Zt,Rt,Pg,Sa,Ps,ii,dn,Pn,gl,Ta,Ls=Nt(()=>{Ki();Cg=new St(.5,.5,1,10),Rg=new Nr(.5,1),Zt="#fbfaf1",Rt="#30393b",Pg="#ecb028",Sa="#cad4d2",Ps="#dd452f",{sin:ii,cos:dn,PI:Pn,hypot:gl}=Math;Ta=[["\u041C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0438 \u0438\u0433\u0440\u0430 \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u043E\u043C\u0430\u043D\u0434\u0430\u0445. \u041D\u0430 \u043F\u043E\u043B\u0435 \u0441 \u043F\u043E\u043B\u043E\u0441\u0430\u0442\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0434\u0432\u043E\u0435 \u0432\u043E\u0440\u043E\u0442 \u0441 \u0441\u0435\u0442\u043A\u0430\u043C\u0438.","\u0418\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0442\u0440\u0430\u0432\u0430","20,2 \xD7 13 \u043C"],["\u0411\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B","\u0414\u0432\u0430 \u0449\u0438\u0442\u0430 \u0441 \u043A\u043E\u043B\u044C\u0446\u0430\u043C\u0438, \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0430 \u0448\u0442\u0440\u0430\u0444\u043D\u043E\u0439 \u0437\u043E\u043D\u044B \u0438 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0440\u0443\u0433. \u041C\u043E\u0436\u043D\u043E \u0438\u0433\u0440\u0430\u0442\u044C \u043D\u0430 \u043E\u0434\u043D\u043E \u043A\u043E\u043B\u044C\u0446\u043E \u0438\u043B\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0434\u0432\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u044B.","\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u043E\u043B\u0438\u043C\u0435\u0440","20,2 \xD7 13 \u043C"],["\u0412\u043E\u043B\u0435\u0439\u0431\u043E\u043B","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 \u0441 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u044B\u043C\u0438 \u0431\u043E\u043A\u043E\u0432\u044B\u043C\u0438 \u043B\u0438\u043D\u0438\u044F\u043C\u0438, \u0441\u0435\u0442\u043A\u043E\u0439 \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0437\u043E\u043D\u043E\u0439 \u043F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443. \u0412\u0434\u043E\u043B\u044C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0441\u0442\u043E\u044F\u0442 \u0441\u043A\u0430\u043C\u044C\u0438.","\u0423\u043F\u0440\u0443\u0433\u043E\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435","18 \xD7 9 \u043C"]]});function Ea(n,e,t){return"#"+[1,3,5].map(i=>Math.round(parseInt(n.slice(i,i+2),16)*(1-t)+parseInt(e.slice(i,i+2),16)*t).toString(16).padStart(2,"0")).join("")}function _l(n=1){let e=Math.floor((n-1)/4),t=(e+n-1)%4,i=(e*11+t*8)%42,r=Math.floor(i/6),s=i%6,a=xl[t],[o,l,c,h,d]=Lg[s],u=(t+e)%4;return{...a,index:t,trim:r,tone:s,textile:o,accent:l,deep:d,art:u,lamp:Ig[r],rug:Ea(h,a.seating,.14),sofa:Ea(c,a.seating,r%2?.24:.5),plaster:Ea(a.wall,l,[.08,.16,.25,.32,.04,.2,.12][r]),door:Ea("#ffffff",l,[0,.08,.19,.04,.29,.12,.23][r]),wallPanel:Ea(a.wall,d,[.05,.34,.5,.02,.22,.46,.68][r])}}function cf(n){let e=n.materials;return[[e[1],"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0438 \u0441\u043F\u0430\u043B\u044C\u043D\u044F","\u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0441 \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C. \u0421\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0438\u043D\u0442\u0443\u0441 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0446\u0432\u0435\u0442 \u0441\u0442\u0435\u043D\u044B.",1],[e[0],"\u0414\u0432\u0435\u0440\u0438 \u0438 \u043F\u0430\u043D\u0435\u043B\u0438","\u041F\u0430\u043D\u0435\u043B\u0438 \u0441 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u043C \u0434\u0440\u0435\u0432\u0435\u0441\u0438\u043D\u044B. \u041C\u0435\u0436\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u044B\u0435 \u0434\u0432\u0435\u0440\u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0432 \u043E\u0434\u043D\u043E\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438 \u0441\u043E \u0441\u0442\u0435\u043D\u043E\u0439.",0],[e[2],"\u0412\u0430\u043D\u043D\u0430\u044F \u0438 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430","\u041A\u0440\u0443\u043F\u043D\u043E\u0444\u043E\u0440\u043C\u0430\u0442\u043D\u044B\u0439 \u043A\u0435\u0440\u0430\u043C\u043E\u0433\u0440\u0430\u043D\u0438\u0442 \u043F\u043E\u0434 \u043A\u0430\u043C\u0435\u043D\u044C. \u0412 \u0432\u0430\u043D\u043D\u043E\u0439 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u043E\u043B, \u0434\u0443\u0448\u0435\u0432\u0430\u044F \u0437\u043E\u043D\u0430 \u0438 \u0437\u0435\u0440\u043A\u0430\u043B\u043E \u0441 \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u043E\u0439.",2],[e[3],"\u0424\u0430\u0440\u0442\u0443\u043A \u0438 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u043E\u0441\u0442\u0440\u043E\u0432","\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u043C \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0430\u043C\u043D\u044F. \u0421\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0430 \u0438 \u0444\u0430\u0440\u0442\u0443\u043A \u0432\u0445\u043E\u0434\u044F\u0442 \u0432 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u043A\u0443\u0445\u043D\u0438.",3]]}var xl,Lg,Ig,yl=Nt(()=>{xl=[{name:"\u042F\u043D\u0442\u0430\u0440\u044C",map:"material",wood:"#724534",wall:"#f2e9da",metal:"#d19b54",light:"#ffdea4",seating:"#f4e0bf",mood:"\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u043F\u0435\u0441\u043E\u0447\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0438 \u0442\u0451\u043F\u043B\u0430\u044F \u043B\u0430\u0442\u0443\u043D\u044C. \u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u043F\u043E\u0434\u0447\u0451\u0440\u043A\u0438\u0432\u0430\u0435\u0442 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u0442\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D\u0430.",materials:["\u0428\u043F\u043E\u043D \u043E\u0440\u0435\u0445\u0430","\u0414\u0443\u0431, \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0430\u044F \u0451\u043B\u043E\u0447\u043A\u0430","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0442\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D","\u041C\u0440\u0430\u043C\u043E\u0440 \u0441 \u0437\u043E\u043B\u043E\u0442\u044B\u043C\u0438 \u0436\u0438\u043B\u0430\u043C\u0438"]},{name:"\u0421\u0435\u0432\u0435\u0440",map:"bianco",wood:"#d0bfa5",wall:"#f4f4f0",metal:"#999fa2",light:"#fff8eb",seating:"#dae4e5",mood:"\u041F\u043E\u0447\u0442\u0438 \u0431\u0435\u043B\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u043E\u0442\u0440\u0430\u0436\u0430\u044E\u0442 \u0434\u043D\u0435\u0432\u043D\u043E\u0439 \u0441\u0432\u0435\u0442. \u042F\u0441\u0435\u043D\u044C \u0441 \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u0432\u043E\u043B\u043E\u043A\u043D\u0430\u043C\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0434\u0443\u0431 \u0441\u043E\u0447\u0435\u0442\u0430\u044E\u0442\u0441\u044F \u0441 \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C.",materials:["\u0412\u044B\u0431\u0435\u043B\u0435\u043D\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","\u041F\u0430\u043B\u0443\u0431\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0438\u0437 \u0434\u0443\u0431\u0430","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044F\u043A","\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u0440\u0430\u0440\u0441\u043A\u0438\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"]},{name:"\u0413\u0440\u0430\u0444\u0438\u0442",map:"nero",wood:"#493328",wall:"#aea7a1",metal:"#9a7850",light:"#ffdc9c",seating:"#af967e",mood:"\u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 \u0447\u0435\u0440\u0435\u0434\u0443\u044E\u0442\u0441\u044F \u0441 \u0441\u0435\u0440\u044B\u043C \u043A\u0430\u043C\u043D\u0435\u043C. \u041A\u043E\u043D\u0442\u0443\u0440\u043D\u0430\u044F \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u043E\u0442\u0434\u0435\u043B\u044F\u0435\u0442 \u043C\u0435\u0431\u0435\u043B\u044C \u043E\u0442 \u0441\u0442\u0435\u043D, \u0430 \u043D\u0430 \u043A\u0443\u0445\u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u044F\u0435\u0442\u0441\u044F \u0431\u0435\u043B\u044B\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u043D\u0430 \u0447\u0451\u0440\u043D\u043E\u0439 \u0441\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0435.",materials:["\u041C\u043E\u0440\u0451\u043D\u044B\u0439 \u0434\u0443\u0431","\u041E\u0440\u0435\u0445, \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0430\u044F \u0451\u043B\u043E\u0447\u043A\u0430","\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u0431\u0435\u0442\u043E\u043D","\u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440 \u041C\u0430\u0440\u043A\u0438\u043D\u0430"]},{name:"\u0420\u043E\u0449\u0430",map:"verde",wood:"#b48a52",wall:"#dedfcd",metal:"#b99560",light:"#fff1d2",seating:"#dee1bd",mood:"\u0414\u0443\u0431 \u043C\u0435\u0434\u043E\u0432\u043E\u0433\u043E \u043E\u0442\u0442\u0435\u043D\u043A\u0430 \u0438 \u0441\u0442\u0435\u043D\u044B \u0441 \u043E\u043B\u0438\u0432\u043A\u043E\u0432\u044B\u043C \u043F\u043E\u0434\u0442\u043E\u043D\u043E\u043C \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u044E\u0442 \u043F\u0430\u043B\u0438\u0442\u0440\u0443 \u0441\u0430\u0434\u0430. \u041D\u0430 \u0442\u0435\u0440\u0440\u0430\u0446\u0446\u043E \u0432 \u0432\u0430\u043D\u043D\u043E\u0439 \u0432\u0438\u0434\u043D\u044B \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0437\u0435\u043B\u0451\u043D\u044B\u0435 \u0432\u043A\u0440\u0430\u043F\u043B\u0435\u043D\u0438\u044F.",materials:["\u0428\u043F\u043E\u043D \u0437\u043E\u043B\u043E\u0442\u0438\u0441\u0442\u043E\u0433\u043E \u0434\u0443\u0431\u0430","\u041F\u0430\u0440\u043A\u0435\u0442 \xAB\u0412\u0435\u0440\u0441\u0430\u043B\u044C\xBB","\u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0442\u0435\u0440\u0440\u0430\u0446\u0446\u043E","\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"]}],Lg=[["\u043B\u0451\u043D","#b39b82","#f3eee1","#ded4c2","#846c53"],["\u0448\u0430\u043B\u0444\u0435\u0439","#647b62","#b5c2a8","#d6d3bf","#455744"],["\u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430","#bd6845","#e7c4a9","#c5a48a","#863a2b"],["\u0438\u043D\u0434\u0438\u0433\u043E","#415675","#9eafbf","#bdbfbe","#33445a"],["\u0432\u0438\u043D\u043D\u044B\u0439","#853e4c","#d6b3a5","#c1a594","#672834"],["\u0441\u043B\u0430\u043D\u0435\u0446","#50555a","#888787","#b0a698","#3a3936"]],Ig=["\u041A\u0440\u0443\u0433","\u041E\u0432\u0430\u043B","\u0414\u0443\u0433\u0430","\u041A\u043E\u043D\u0442\u0443\u0440","\u041A\u0430\u0441\u043A\u0430\u0434","\u0412\u043E\u043B\u043D\u0430","\u041E\u0440\u0431\u0438\u0442\u0430"]});function Dg(n,e,t,i){return n+" "+(n%100>=11&&n%100<=14?i:n%10===1?e:n%10>1&&n%10<5?t:i)}var vt,ir,Ln,pn,Ml,Is,hf,Aa=Nt(()=>{yl();vt=[{n:1,levels:12,x:-32,z:0,mark:[400,371],poly:"270,210 284,207 284,201 345,201 345,194 410,194 410,188 448,188 497,205 497,216 548,235 548,573 470,591 270,591"},{n:2,levels:16,x:0,z:-2,mark:[859,303],poly:"701,110 705,97 720,92 748,92 748,85 824,85 824,79 892,79 899,85 980,85 994,95 1033,142 1033,574 990,591 702,591"},{n:3,levels:14,x:32,z:0,mark:[1290,345],poly:"1159,216 1190,177 1210,170 1210,164 1289,164 1295,159 1330,159 1330,165 1404,165 1412,177 1412,590 1195,590 1159,572"}],ir=[{rooms:2,area:72.4,name:"\u0414\u0432\u0443\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u0440\u0435\u043A\u0443",w:10.4,d:7.8,x:-6.8,z:5.1,sx:1,sz:1},{rooms:3,area:94.8,name:"\u0422\u0440\u0451\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u0440\u0435\u043A\u0443",w:13.6,d:7.8,x:5.2,z:5.1,sx:-1,sz:1},{rooms:2,area:64.2,name:"\u0414\u0432\u0443\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u043F\u0430\u0440\u043A",w:10.4,d:7.8,x:6.8,z:-5.1,sx:-1,sz:-1},{rooms:1,area:45.6,name:"\u041E\u0434\u043D\u043E\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u043F\u0430\u0440\u043A",w:7.8,d:7.8,x:-8.1,z:-5.1,sx:1,sz:-1}],Ln=[];for(let n of vt)for(let e=1;e<=n.levels;e++)for(let t=0;t<4;t++){let i=ir[t],r=Ln.length+1;Ln.push({...i,i:t,b:n.n,f:e,num:r,design:_l(r),areaText:i.area.toFixed(1).replace(".",",")+" \u043C\xB2",label:i.rooms+"-\u043A\u043E\u043C\u043D."})}pn=(n,e,t)=>Ln.find(i=>i.b===n&&i.f===e&&i.i===t);Ml=n=>Dg(n,"\u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430","\u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","\u043A\u0432\u0430\u0440\u0442\u0438\u0440"),Is=[{title:"\u0414\u0432\u043E\u0440 \u0438 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438",short:"\u0414\u0432\u043E\u0440",icon:"Trees",subtitle:"\u0421\u0430\u0434 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D",text:"\u0412 \u0446\u0435\u043D\u0442\u0440\u0435 \u0441\u0430\u0434\u0430 \u0434\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B. \u0412 \u043E\u0434\u043D\u043E\u0439 \u2014 \u0446\u0432\u0435\u0442\u043D\u044B\u0435 \u0431\u0430\u0448\u043D\u0438, \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0438 \u0433\u043E\u0440\u043A\u0438, \u0432\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u2014 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0438\u043B\u044B \u0438 \u0441\u043F\u0443\u0441\u043A\u0438 \u0438\u0437 \u043C\u0435\u0442\u0430\u043B\u043B\u0430. \u041A \u043D\u0438\u043C \u0432\u0435\u0434\u0451\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u043E\u0442 \u043B\u043E\u0431\u0431\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u044F \u0441 \u043F\u0440\u043E\u0435\u0437\u0434\u043E\u043C.",action:"\u041A \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u043C \u0432 3D"},{title:"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433",short:"\u041F\u0430\u0440\u043A\u0438\u043D\u0433",icon:"CircleParking",subtitle:"360 \u043C\u0435\u0441\u0442 \u043D\u0430 \u0442\u0440\u0451\u0445 \u0443\u0440\u043E\u0432\u043D\u044F\u0445",text:"\u0412\u044A\u0435\u0437\u0434 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D \u0441\u0431\u043E\u043A\u0443 \u043E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430. \u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E 120 \u043C\u0435\u0441\u0442. \u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0438\u0437 \u0442\u0440\u0451\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432 \u0441\u0432\u043E\u0439 \u043B\u0438\u0444\u0442\u043E\u0432\u043E\u0439 \u0445\u043E\u043B\u043B, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0434\u043E\u043C\u043E\u0439 \u0447\u0435\u0440\u0435\u0437 \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434.",action:"\u0421\u0445\u0435\u043C\u0430 \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430 \u0432 3D"},{title:"\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",short:"\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",icon:"Waves",subtitle:"\u0423 \u0441\u0430\u043C\u043E\u0439 \u0432\u043E\u0434\u044B",text:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u0432\u0441\u0435\u0439 \u043B\u0438\u043D\u0438\u0438 \u0434\u043E\u043C\u043E\u0432. \u041D\u0430 \u043F\u0443\u0442\u0438 \u043E\u0442 \u0441\u0430\u0434\u0430 \u043A \u0440\u0435\u043A\u0435 \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430 \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0441 \u0432\u0438\u0434\u043E\u043C \u043D\u0430 \u0437\u0430\u043A\u0430\u0442.",action:"\u041A \u0440\u0435\u043A\u0435 \u0432 3D"},{title:"\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043E\u043A\u043D\u0430",short:"\u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B",icon:"Sun",subtitle:"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",text:"\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430\u0445 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439 \u043E\u043A\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u043D\u0430 \u0440\u0435\u043A\u0443. \u0421 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0434\u043E\u043C\u0430 \u0432\u0438\u0434\u0435\u043D \u043F\u0430\u0440\u043A. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435, \u043A\u0430\u043A \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0433\u043B\u044F\u0434\u0435\u0442\u044C \u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0432 \u0432\u0435\u0447\u0435\u0440\u043D\u0435\u043C \u0441\u0432\u0435\u0442\u0435.",action:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443"}],hf=[[3,"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0438\u043B\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0438","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u0430, \u043A\u0430\u043C\u043D\u044F \u0438 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044F."],[0,"\u0414\u0432\u043E\u0440 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D","\u0414\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0438 \u0442\u0438\u0445\u0438\u0439 \u0441\u0430\u0434 \u0443 \u0432\u043E\u0434\u044B."],[1,"360 \u043C\u0430\u0448\u0438\u043D\u043E-\u043C\u0435\u0441\u0442","\u0422\u0440\u0438 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u044F \u0441 \u043B\u0438\u0444\u0442\u0430\u043C\u0438 \u0432 \u043A\u0430\u0436\u0434\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441."]]});function Re(n,e=0,t=0,i=0){let r=new Zn;return r.position.set(e,t,i),n.add(r),r}function lt(n,e,t,i,r,s,a,o,l,c,h,d=!1){if(!e)return;let[u,p,f,x]=t,m=[],v=[],g=[];for(let T=0;T<c;T++)for(let L=0;L<l;L++){let N=m.length/3;for(let[E,b]of[[0,0],[1,0],[1,1],[0,1]])m.push(a*((E+L)/l-.5),o*(.5-(b+T)/c),0),v.push(u+f*(L%2?1-E:E),1-p-x*(T%2?1-b:b));for(let E of[0,2,1,0,3,2])g.push(E+N)}let _=new $e;_.setAttribute("position",new Ae(m,3)),_.setAttribute("uv",new Ae(v,2)),_.setIndex(g),_.computeVertexNormals();let y=new Yi({map:e,color:h,side:Ji}),A=new ut(_,y);A.position.set(i,r,s),d||(A.rotation.x=-Math.PI*.5),A.userData.local=!0,n.add(A)}function Bg(){if(fn)return fn;let n=384,e=new Uint8Array(n*n*4),t=311,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new Float32Array(n*n);for(let s of[3,6,12,24,48,96]){let a=Float32Array.from({length:s*s},()=>i()-.5);for(let o=0;o<n*n;o++){let l=o%n*s/n,c=Math.floor(o/n)*s/n,h=Math.floor(l),d=Math.floor(c)*s,u=(h+1)%s,p=(d+s)%(s*s),f=l-h,x=c-Math.floor(c);r[o]+=((a[h+d]*(1-f)+a[u+d]*f)*(1-x)+(a[h+p]*(1-f)+a[u+p]*f)*x)*16}}for(let s=0;s<n*n;s++){let a=s*4,o=r[s]+(i()-.5)*37;e[a]=109+o*1.07,e[a+1]=119+o,e[a+2]=58+o*.76,e[a+3]=255}return fn=new Ir(e,n,n),fn.flipY=!0,fn.colorSpace=yt,fn.magFilter=Yt,fn.minFilter=wi,fn.generateMipmaps=!0,fn.needsUpdate=!0,fn}function df(n,e,t,i,r=1){n.cylinder(e,t+.22*r,i,.44*r,.44*r,"#b49575"),n.cylinder(e,t+.45*r,i,.39*r,.02,"#5b402c");for(let s=0;s<8;s++){let a=s*2.39;n.put(bl,e+.2*r*Math.cos(a),t+(.7+s*.07)*r,i+.2*r*Math.sin(a),.28*r,.7*r,.4*r,In(["#536740","#4d6636","#89955f","#496345"]),a,.34,a*.07)}}function Vg(n,e,t=!0,i){nr=e.i+213;let r=e.w,s=e.d,a=e.rooms===3?2:1,o=e.rooms===1?3.25:3.75,l=a*o,c=Re(n,-r/2,0,-s/2),h=new ct(c),{plaster:d,wood:u,sofa:p,accent:f}=e.design,x="#8b7662",m="#363331";function v(b,U,I,G,k,W,Y){h.block(b+G/2,U+k/2,I+W/2,G,k,W,Y)}function g(b,U,I,G,k=t?1.62:1.04){v(b,0,U,I,k,G,d),v(b,k,U,I,.035,G,"#fff7e7")}v(-.04,-.34,-.04,r+.08,.28,s+.08,x),v(0,-.08,0,r,.08,s,"#9b7955");for(let b=0;b<(t?36:20);b++){let U=s/(t?36:20),I=t?4:1,G=0;for(let k=0;k<I;k++){let W=k===I-1?r-G:r/I*(.7+di()*.45);v(G,0,b*U,W-.009,.025,U-.008,In(Hg)),G+=W}}let _=2.63;lt(c,i,mf,r/2,.029,s/2,r,s,Math.round(r/3),3,"#ecdfcb"),lt(c,i,Ds,_/2,.047,1.27,_,2.54,1,1,"#e1dddb");for(let b=0;b<4;b++)for(let U=0;U<4;U++)v(b*_/4,.027,U*.635,_/4-.01,.018,.625,(b+U)%3?"#aeaca2":"#bcb9ac");let y=r-3.68;g(-.08,-.08,y+.08,.19),g(y+1,-.08,r-y-.9,.19),v(y,.032,0,1,.015,.1,u),g(-.08,0,.17,s),g(r-.09,0,.17,s);for(let b=0;b<a;b++)g(b*o,2.52,o-.91,.14);g(_,0,.14,.56),g(_,1.52,.14,1.08),g(0,s-.07,r,.15,.28);for(let b=0;b<=Math.floor(r/1.45);b++)v(b*r/Math.floor(r/1.45)-.035,.25,s-.045,.07,.45,.08,m);v(0,.68,s-.045,r,.055,.08,m);for(let b=0;b<a;b++){let U=b*o,I=U+o/2-.16;g(U+o-.075,3.8,.15,s-3.8),a>1&&g(U+o-.075,2.52,.15,1.37),b===1&&v(U+.1,.036,2.64,o-1.32,.9,.42,u);let G=o>3.5?1.88:1.62;v(I-1.29,.033,3.7,2.65,.018,3.22,b===0?"#eadfc7":"#beb9a8"),h.soft(I,.57,3.05,G+.22,1.1,.22,"#946d50"),h.soft(I,.34,4.24,G,.59,2.32,p),h.soft(I,.6,4.65,G+.04,.21,1.55,b===0?e.design.rug:e.design.deep),h.soft(I,.709,5.04,G+.06,.07,.53,b===0?e.design.accent:e.design.wallPanel);for(let k of[-1,1]){let W=I+k*(G/2+.24);h.soft(I+k*.43,.7,3.56,.74,.21,.46,"#fff8e9",k*.06),h.block(W,.3,3.45,.42,.55,.44,u),h.cylinder(W,.69,3.46,.06,.24,"#ad883a"),h.cylinder(W,.85,3.46,.27,.25,p)}v(U+.22,.04,7.17,1.3,.68,.38,u),df(h,U+o-.62,.02,6.97,.78)}if(v(.16,.05,.22,.93,.1,1.18,"#e7e4dc"),v(1.05,.08,.2,.04,.94,1.2,"#90a4a4"),h.cylinder(.43,1.11,.65,.25,.07,m),v(.15,.16,1.74,1.18,.5,.56,u),h.soft(.69,.7,2.02,.91,.15,.46,"#fefefa"),h.soft(.69,.78,2.02,.64,.035,.28,"#b6b9b6"),h.soft(2.07,.27,.56,.47,.44,.74,"#fbfaf8"),h.cylinder(2.07,.497,.6,.28,.025,"#a8a59a",.42),y>3.4){let b=y-3.03;for(let U=0;U<3;U++)v(2.86+U*b/3,.03,.13,b/3-.016,1.13,.53,U===0?u:"#936b50");v(2.98,.034,1.12,Math.max(y-3.2,.7),.015,.82,"#e6d7bd")}v(r-2.58,.04,.14,2.44,.8,.68,u),v(r-2.59,.84,.13,2.46,.07,.7,"#ede3ce");for(let b=0;b<4;b++)v(r-2.54+b*.6,.08,.82,.57,.72,.035,"#a37856");v(r-1.04,.91,.24,.68,.02,.44,m);for(let b=0;b<2;b++)h.cylinder(r-.87+b*.31,.93,.46,.2,.016,"#787369");v(r-2.27,.92,.3,.67,.025,.4,"#938879"),v(r-.83,0,.87,.7,1.35,.86,"#72503c");let A=l+(r-l)*.42,T=2.56;for(let b of[-1,1])for(let U of[-1,1]){let I=A+.43*U,G=T+b*.73;h.cylinder(I,.34,G,.44,.5,f),h.soft(I,.56,G+b*.18,.43,.58,.11,"#aa8766")}h.cylinder(A,.39,T,.38,.77,u),h.cylinder(A,.81,T,1.79,.11,"#916648",1.06),h.cylinder(A,.98,T,.21,.24,p),h.globe(A,1.14,T,.35,.37,.31,"#798452");let L=l+.86,N=5.86;v(l+.44,.03,4.43,r-l-1.44,.027,2.83,e.design.rug),h.soft(L,.29,N,1.12,.47,2.76,p),h.soft(L+.37,.27,N+.92,1.75,.42,.9,p),h.soft(L-.45,.55,N,.32,.72,2.64,"#dfcdb6");for(let b=0;b<3;b++)h.soft(L+.04,.52,N+.9*(b-1),.83,.21,.89,p),h.soft(L-.24,.77,N+.83*(b-1),.32,.47,.64,b===1?f:p,.03,0,.18);let E=L+1.4;return h.cylinder(E,.25,N-.15,1,.38,"#b39c7c"),h.cylinder(E,.46,N-.15,1.08,.08,"#f2e6d1"),h.cylinder(E+.19,.57,N,.25,.17,"#896849"),v(r-.61,.06,N-1.3,.46,.36,2.52,u),v(r-.34,.44,N-.85,.08,.88,1.63,"#302f2b"),df(h,r-.66,.03,s-.58,1.03),r>9&&(h.soft(r-1.67,.33,s-1.17,.92,.52,.9,"#b68b65",-.53),h.soft(r-1.45,.59,s-.88,.92,.69,.32,"#967054",.63),h.cylinder(r-1.22,.47,4.09,.53,.78,u),h.cylinder(r-1.22,1.04,4.09,.42,.26,p)),h.build(),c}function gf(n,e,t,i,r){let s=new ct(n);s.block(0,-.55,0,24.36,.51,18.3,"#4a433a"),s.block(0,-.19,0,24,.34,2.4,"#b1aa9b"),lt(n,i,Ds,0,-.01,0,24,2.4,8,1,"#cecbba"),s.block(-1.3,-.17,-5.1,5.8,.32,7.8,"#968c7e");for(let a of[-3.35,.72])s.block(a,.44,-5.17,.17,1,7.8,"#f1e4cd");for(let a=0;a<12;a++)s.block(-2.39,.045*a,-8.56+a*.46,1.52,.08+a*.086,.45,"#d7cbb8");for(let a of[-3.7,-6.8])s.block(-.49,.62,a,1.82,1.3,2.44,"#423f38"),s.block(-.49,1.3,a,1.55,.09,2.1,"#786f65"),s.block(-.49,.61,a+1.23,1.3,1.22,.06,"#d6b682");return s.build(),ir.map((a,o)=>{let l=Re(n,a.x,0,a.z);l.scale.set(a.sx,1,a.sz);let c=pn(e,t,o);return Vg(l,c,!1,r(c.design.map)),l})}function Dn(n,e,t,i,r,s,a,o,l=0,c=0,h=1,d=1){let u=[],p=[],f=[],x=Math.round(o/Ze),m=Math.round(a/3),v=t===1?.5:0;for(let T=0;T<x;T++)for(let L=0;L<m;L++){let N=u.length/3,E=(L+Math.round(c*8)+Math.floor(di()*4))%4;for(let[b,U]of[[0,0],[1,0],[1,1],[0,1]])u.push((L+b)*a/m-a/2,o/2-(T+U)*Ze,0),p.push((E+.009+b*.982)*.25,1-v-(T%2+.012+U*.976)*.25);for(let b of[0,2,1,0,3,2])f.push(N+b)}let g=new $e;g.setAttribute("position",new Ae(u,3)),g.setAttribute("uv",new Ae(p,2)),g.setIndex(f),g.computeVertexNormals();let _=new Oe(d*.94,d*.985,d*1.04),y=new Yi({map:e,color:_,side:Ji}),A=new ut(g,y);return A.position.set(i,r,s),A.rotation.y=l,A.castShadow=!0,A.userData.local=!0,n.add(A),A}function Gg(n,e,t){vl(n,e,t)}function Ra(n,e,t,i){let r=e.levels*Ze,s=new ct(n),a=e.n===1?"#774834":"#2e2927",o=e.n===1?8:16,l=[];for(let c of[-1,1]){let h=Re(n,c*6,r/2,9.045),d=Dn(h,t,e.n,0,0,0,12,r,0,c===1?.5:0,c===1?1:.5,1.13),u=new ct(h);for(let p=0;p<=o/2;p++)u.block(-6+p*(24/o),0,.05,.106,r,.14,a);for(let p=0;p<e.levels;p++)u.block(0,-r/2+p*Ze,.06,12,.14,.12,a);u.build(),l.push(h),Dn(n,t,e.n,c*12.01,r/2,0,18,r,c*Math.PI/2,0,.75,c===1?.61:.91);for(let p=0;p<=12;p++)s.block(c*12.07,r/2,p*1.5-9,.15,r,.13,a);for(let p=0;p<e.levels;p++)s.block(c*12.07,p*Ze,0,.15,.13,18,a);s.block(c*12,r/2,-9,.19,r,.19,a)}Dn(n,t,e.n,0,r/2,-9,24,r,Math.PI,0,1,.65);for(let c=0;c<=o;c++)s.block(-12+c*24/o,r/2,-9.06,.105,r,.13,a);return i||s.block(0,r/2,0,23.94,r,17.94,"#42362e"),Gg(s,r,e.n),s.build(),l}function vf(n,e,t,i){nr=e;let r=vt[e-1],s=r.levels*Ze,a=Ra(n,r,t,!0),o=new ct(n);o.block(0,-.55,0,25.8,1,19.5,"#625244"),o.block(0,-.16,0,25.98,.24,19.68,"#b49573"),o.block(0,s/2,1.24,23.95,s,.22,"#ac8c68"),o.build();let l=[];for(let c=0;c<r.levels;c++){let h=Re(n,0,c*Ze,0),d=new ct(h);l.push(h);let u=["#ae896a","#c3ab8a","#bd9971","#ba9e84","#ac8160","#967861"],p=In(["#b29270","#997656","#ccab85"]),f=In(["#755038","#603f2a","#664b35","#815637"]),x=[0,1].map(g=>pn(e,c+1,g).design),m=Ze;d.block(0,.068,0,24,.14,18.18,p),lt(h,i,mf,0,.146,5.95,23.9,6.1,7,2,"#d7c6bc"),lt(h,i,Ds,0,1.6,3.14,23.85,2.91,7,1,c%2?"#cfc0b6":"#bba79b",!0),d.block(0,.105,9.12,24.25,.25,.18,"#392c25"),d.block(0,.178,9.24,24.08,.054,.06,"#cdad80");for(let g of[-11.93,-8.32,-1.58,4.52,8.21,11.93])d.block(g,m*.5,5.1,.145,m,7.88,"#e1c4a0"),d.block(g,m*.5,9.08,.125,m,.1,"#946d50");[[-10.15,3.45],[-4.92,6.51],[1.45,5.93],[6.36,3.45],[10.11,3.54]].forEach(([g,_],y)=>{let A=y===0||y>2,{accent:T,sofa:L,wood:N}=x[y>1?1:0];d.block(g,1.69,3.06,_,3.1,.14,In(u)),d.block(g,3.04,6.11,_,.2,5.9,"#a8896d"),d.glow(g,2.92,4.2,_-.22,.055,.05,"#ffdfaa"),d.block(g-.42,1.82,3.18,1.58,1.24,.09,N),d.block(g-.42,1.82,3.25,1.39,1.1,.07,T),d.block(g+.21,1.63,3.3,.27,.68,.05,"#d7ad72"),A?(d.block(g,.55,6.19,2.13,.77,2.77,L),d.block(g,.96,6.83,2.16,.12,1.38,T),d.block(g,.99,5.3,1.72,.2,.6,"#efe0c8"),d.block(g-1.32,.42,5.05,.48,.54,.51,N),d.glow(g-1.32,1.18,5.05,.36,.46,.36,"#ffdf9a"),d.block(g+1.31,1.58,4.18,.53,2.91,1.86,N)):(d.block(g-1.19,.67,6.8,3.2,.83,1.32,L),d.block(g-1.19,.98,6.31,3.22,.84,.38,L),d.block(g-2.24,1.24,6.69,.58,.52,.33,T,.07),d.block(g-.34,1.21,6.68,.54,.58,.39,"#b38858",-.08),d.block(g-1,.43,8.04,1.8,.54,.59,N),d.block(g+1.82,.6,5.3,1.72,.94,.87,"#a0784e"),d.block(g+1.82,1.08,5.3,1.85,.13,.98,"#dec9ab"),d.block(g+1.8,2.69,5.21,.06,.6,.05,"#5d482b"),d.glow(g+1.8,2.3,5.21,.73,.28,.66,"#ffe0a6"),d.cylinder(g+2.18,.43,7.96,.6,.61,p),d.put(bl,g+2.18,1.23,7.93,.89,1.56,.86,"#667748"))}),d.build()}return{levels:l,wings:a,h:s}}function pf(n,e,t,i=1,r=0){n.cylinder(e,r+1.43*i,t,.21*i,2.86*i,"#594432");for(let s=0;s<6;s++){let a=s*2.39,o=(s===5?.1:.72)*i;n.put(bl,e+Math.cos(a)*o,r+(3.4+di()*.65+(s===5?.84:0))*i,t+Math.sin(a)*o,2.44*i,2.87*i,2.42*i,In(["#516940","#687a40","#485836","#778647","#425534"]),a,.3)}}function ff(n){lf(n)}function xf(n,e,t,i){n.soft(e,.67,t,1.88,.84,4.35,i),n.soft(e,1.14,t-.19,1.66,.84,2.65,"#30434c"),n.soft(e,1.56,t-.19,1.59,.13,2.4,i);for(let r of[-1,1]){n.block(e+r*.835,1.24,t-.09,.06,.62,.13,i),n.glow(e+.61*r,.79,t+2.18,.49,.18,.04,"#fff3cf"),n.glow(e+.6*r,.82,t-2.18,.53,.18,.04,"#ea7447");for(let s of[-1,1])n.put(Iu,e+.91*r,.37,t+s*1.39,.69,.19,.69,"#292725",0,0,Math.PI/2),n.put(Iu,e+1.02*r,.37,t+s*1.39,.4,.04,.4,"#a8a499",0,0,Math.PI/2)}}function Wg(n,e,t){nr=10+t;let i=new ct(n),r=110,s=["#bc8d54","#799989","#8399b3"],a="#e2d9be",o="#383434";i.block(0,-.55,0,r,1.08,44,"#4c443c"),lt(n,e,Ds,0,.005,0,r,44,9,4,"#817c75");for(let l of[-1,1]){i.block(0,.27,l*21.82,r,.63,.36,o),i.block(0,.59,l*21.82,r,.047,.39,s[t-1]),i.block(l*54.84,.27,0,.34,.63,44,o);for(let c=-51;c<=51;c+=3)i.block(c,.039,l*8.92,1.36,.018,.12,a);for(let c=-54;c<=54;c+=36)for(let h=0;h<6;h++)i.block(c/54*51.9,.027,l*(1.6+h*3),.12,.015,1.6,a)}for(let[l,c]of Us.entries()){let h=s[l];for(let d of[-17,-1,15])i.block(c,.039,d,30,.05,.22,o);for(let d of[-9,9])for(let u of[-1,1]){let p=c+u*7;i.block(p,.046,d+1.6,2.4,.02,.15,a);for(let f of[-1,1])i.block(p+.74,.048,d+1.6+f*.28,.98,.02,.14,a,f*.62)}for(let d=0;d<4;d++){let u=d<2?-1:1,p=u*(d===0||d===3?14.85:3.24),f=d===0||d===3?u:-u;for(let x=0;x<=10;x++){let m=c-15+x*3;if(i.block(m,.031,p,.1,.043,5.6,a),x%5===0&&(i.block(m,1.56,p+f*1.68,.46,3.12,.57,o),i.block(m,1.74,p+f*1.68,.48,1.31,.59,h),i.glow(m,3,p+f*1.68,.49,.089,.6,"#ffeac9")),x===10)continue;let v=m+1.5;x===0&&(i.block(v,.042,p,2.8,.032,5.51,"#598875"),i.block(v,1.02,p+f*2.56,.54,2.05,.28,o),i.glow(v,1.59,p+f*2.56,.55,.42,.29,"#9bffdf")),i.block(v,.11,p+f*2.19,1.75,.16,.17,o),!(di()<.43)&&(i.block(v,.068,p,2.2,.018,4.59,"#3f3933"),xf(i,v,p,In(["#f0e2d5","#dce0db","#424f59","#c1a68d","#574946","#273947","#713929","#464442"])))}}i.block(c,1.83,-19.86,14,3.65,4.13,h),i.block(c,3.71,-19.86,14.4,.16,4.4,o);for(let d of[c-2,c+2])i.block(d,1.35,-17.735,2,2.73,.19,"#574d40"),i.block(d,1.35,-17.63,.036,2.73,.04,"#d7c4a4"),i.glow(d,2.91,-17.59,2.09,.12,.08,"#ffe0ab");i.block(c,.085,-17.53,30,.09,.43,h),i.block(c,.08,17.74,30,.09,.36,h)}i.build()}function Pa(n,e,t,i,r,s=1,a=null){if(nr=6,t===1){Wg(n,i,s);return}let o=new ct(n);o.block(0,-1.48,4.2,108,2.9,58,"#766650"),o.block(0,-.064,4.2,108,.14,58,"#7e8d55"),o.block(0,-.42,39,108,.45,12,"#426d73"),lt(n,e,[.35,.86,.625,.135],0,-.167,39,108,11.98,2,1,"#e4faff"),lt(n,Bg(),[.003,.003,.994,.994],0,.015,18.9,106,14.4,14,2,"#ffffff"),lt(n,i,Ds,0,.134,29.3,108,6.74,16,1,"#eee8df"),lt(n,i,Ds,0,.178,11.31,100,2.54,32,1,"#f1e2d2"),lt(n,e,[.453,.645,.099,.042],0,2.062,10.132,92,4.055,7,1,"#c6c3c4",!0),lt(n,i,kg,0,4.32,10.372,93.8,.56,12,1,"#f6eadc",!0);for(let l=0;l<163;l++)o.block((di()-.5)*106,-.18,33.5+di()*11,di()*1.97+.16,.035,.047,In(["#729293","#9ba89a","#719194","#40656d"]));o.block(0,.06,29.3,108,.13,6.8,"#d4c8ae"),o.block(0,-.54,32.85,108,1.45,.42,"#977c59"),o.block(0,2.04,-2.84,93,4.17,25.93,"#526364");for(let l=-46;l<=46;l+=2)o.block(l,2.18,10.17,l%6===0?.37:.11,4.31,.24,l%6===0?"#d6b98c":"#3b3936"),di()>.36&&o.glow(l+1,3.45,10.16,1.75,.12,.09,"#f9d99d");o.block(0,4.32,-2.86,93.8,.58,26.42,"#b69d79"),o.block(0,.08,11.31,100,.18,2.56,"#dac7a9");for(let l of[-36,-9,5,39])o.block(l,.08,19.12,2.8,.11,14.4,"#ccb997");for(let l of[16.4,23.1])for(let c=-46;c<14;c+=6)Math.abs(c+36)<2||Math.abs(c+9)<2||Math.abs(c-5)<2||pf(o,c,l,.88+di()*.39);for(let l=-49;l<52;l+=4)pf(o,l,-19-di()*3,1+di()*.56),o.cylinder(l,.77,31.76,.12,1.35,"#433c32"),o.glow(l,1.46,31.76,.27,.25,.27,"#ffeac2"),l%3===0&&(o.block(l,.43,26.83,3,.56,.58,"#996643"),o.block(l,.86,26.54,3,.55,.13,"#7a5135"));for(let l=0;l<35;l++){let c=Math.PI*di();o.put(bl,26+Math.cos(c)*10,.44,18.5-Math.sin(c)*4.7,1.44,1.15,1.6,In(["#536746","#667535","#697b49"]))}if(a){let l=a.builder(n);ff(l),l.build()}else ff(o);for(let l of[43.4,51.4])o.block(l,1.48,17,.4,3.12,11,"#aa8d6a");o.block(47.4,3.04,15.08,8.4,.55,7.3,"#ba9b79"),o.block(47.4,.03,23.7,8,.13,10.53,"#64615a"),o.block(47.4,1.47,13,7.6,2.94,.18,"#312a25"),o.glow(47.4,2.56,15,7.61,.12,.24,"#fee1a0"),xf(o,47.26,22.26,"#404a51"),o.build();for(let l of vt)Ra(Re(n,l.x,4.61,l.z),l,r,!1)}function Lu(n,e,t,i){let r="#d79a45",s="#575452";for(let a of[-.77,.77])for(let o of[-.77,.77])n.block(e+a,i/2,t+o,.22,i,.22,r);for(let a=1;a<i-1;a+=2){n.block(e,a,t,1.75,.2,1.75,r);for(let o of[-1,1])n.block(e,a+1,t+o*.77,.15,2.54,.15,r,0,0,a%4===1?.64:-.64)}n.block(e,i+.5,t,4,1.7,3.3,r),n.block(e-1.4,i+.69,t+1.43,1.4,1.31,1.1,"#3f4d57"),n.block(e-10,i+1.9,t,40,.28,1.4,r),n.block(e-10,i+3.1,t,40,.21,.23,r);for(let a=0;a<32;a++)n.block(e-29.45+a*1.24,i+2.49,t,.14,1.75,.14,r,0,0,a%2?.8:-.8);n.block(e+7,i+1.1,t,3.4,2.6,2.19,s),n.block(e-16,i-5.67,t,.09,15,.09,s),n.block(e-16,i-13.35,t,.51,.63,.64,r)}function _f(n,e,t,i,r,s){if(nr=307,e===5)return Pa(n,t,-1,i,r),[];let a=u=>s?s.builder(u):new ct(u),o=a(n),l=[],c="#b6aea2",h=s?[7,"#b7ad9f"]:"#b7ad9f",d=s?[7,"#886345"]:"#886345";if(s){for(let u of[-25,29])lt(n,s.atlas,[.016,.516,.465,.464],0,.018,u,114,7,13,1,"#eedfc4");e===0&&lt(n,s.atlas,[.016,.516,.465,.464],0,-9.984,2,101.95,46.94,15,7,"#e1caac"),lt(n,t,[.27,.863,.586,.119],0,-.249,36,114,7,2,1,"#ecffff")}o.block(0,-10.65,2,114,1.3,61,d);for(let u of[-1,1]){o.block(0,-5,2+u*27,114,10,7,d),o.block(u*54,-5,2,6,10,47,d);for(let p=-50;p<=50;p+=2)o.block(p,-5,2+u*23.4,.37,10,.31,"#695441");for(let p=-55;p<=55;p+=5)o.block(p,.67,2+u*29,.12,1.32,.14,"#5b5f63");o.block(0,.77,2+u*29,111,.73,.11,"#627377");for(let p=0;p<4;p++)o.block(u*51,-8+p*2,2,.48,.25,47,c)}o.block(0,-.6,36,114,.67,7,"#506c72");for(let u=0;u<10;u++){o.block(-45+u*8,.14,-24,5.3,.28,2.1,"#857d73");for(let p=0;p<5;p++)o.block(-45+u*8,.49,-24.95+p*.42,4.4,.48,.39,c)}if(e===0){for(let u=-48;u<=48;u+=8)for(let p=-18;p<=22;p+=8)o.cylinder(u,-9.6,p,1.2,1,c);if(s)for(let u of[-38,-7,26])s.park(n,u,.014,27.52)}else if(e===1){o.block(0,-9.7,2,101,.63,46,c);for(let u=0;u<3;u++){let p=Re(n,0,-9.3+u*3.1,0),f=a(p);for(let x=-48;x<=48;x+=8)for(let m=-18;m<=22;m+=8)f.block(x,1.47,m,.62,3,.62,c);f.block(0,2.94,1,101,.34,u===2?26:42,h),f.build(),l.push(p)}Lu(o,53,6,21)}else{o.block(0,-5,2,102,10,47,"#84796a"),o.block(0,.15,-2.8,94,.31,26.4,h);for(let u=-45;u<=45;u+=5)for(let p of[-15,-4,9.5])o.block(u,2.21,p,.64,4.42,.65,c);o.block(0,4.37,-2.86,93.8,.48,26.42,h),e>=3&&o.block(0,2.23,-2.86,91.7,4.2,25.9,"#455360");for(let u of vt)if(e===4){let p=Re(n,u.x,4.61,u.z);Ra(p,u,r,!1),l.push(p)}else{let p=e===2?[7,12,5][u.n-1]:u.levels;for(let f=0;f<p;f++){let x=Re(n,u.x,4.61+f*Ze,u.z),m=a(x);m.block(0,1.6,-2,6.5,3.21,6.3,"#9a9080");for(let g=-11;g<=11;g+=5.5)for(let _ of[-8,0,8])m.block(g,1.59,_,.55,3.21,.56,c);m.block(0,3.12,0,24,.29,18,h),(f===p-1||f%3===0)&&m.block(0,2.95,9.1,24,.39,.11,"#d4a675"),m.build(),l.push(x)}if(e===3){let f=(p-[2,4,6][u.n-1])*Ze;Dn(n,r,u.n,u.x,4.61+f/2,u.z+9.05,24,f);for(let x of[-1,1])Dn(n,r,u.n,u.x+x*12.01,4.61+f/2,u.z,18,f,x*Math.PI/2,0,1,.75)}}if(e<4)Lu(o,15,-9,e===2?49:61),Lu(o,-17,13,e===2?39:51);else{for(let u=-45;u<=45;u+=3)o.block(u,2.13,10.26,.31,4.26,.34,c),o.glow(u+1.34,3.52,10.25,2.31,.14,.12,"#ffdea4");o.block(0,.035,17.64,94,.08,10.8,"#aa9f90")}}return o.build(),l}var uf,Ug,Iu,r_,bl,Ng,Og,Fg,Ca,zg,Ze,nr,di,In,mf,Ds,kg,fn,ct,Hg,Us,Ns=Nt(()=>{Ls();Ki();Pu();Aa();uf=new Ct,Ug=new tr(1,1,1,1,.14),Iu=new St(.5,.5,1,20),r_=new St(.06,.5,1,10),bl=new Nr(.5,0),Ng=new Zi(.5,9,6),Og=new er({roughness:.72,metalness:.035}),Fg=new Yi,Ca=new Mt,zg=new Oe,Ze=3.25,nr=21,di=()=>(nr=Math.imul(nr,1664525)+1013904223>>>0,nr/4294967296),In=n=>n[Math.floor(di()*n.length)];mf=[.507,.007,.486,.486],Ds=[.007,.507,.486,.486],kg=[.007,.007,.486,.486];ct=class{constructor(e){this.parent=e,this.data=new Map}put(e,t,i,r,s,a,o,l,c=0,h=0,d=0){this.data.has(e)||this.data.set(e,[]);let u=this.data.get(e);Ca.position.set(t,i,r),Ca.rotation.set(h,c,d,"YXZ"),Ca.scale.set(s,a,o),Ca.updateMatrix(),u.push([Ca.matrix.clone(),zg.set(l).clone()])}block(...e){this.put(uf,...e)}soft(...e){this.put(Ug,...e)}cylinder(e,t,i,r,s,a,o=r){this.put(Iu,e,t,i,r,s,o,a)}globe(e,t,i,r,s,a,o,l=0){this.put(Ng,e,t,i,r,s,a,o,l)}glow(...e){this.put("glow",...e)}build(){for(let[e,t]of this.data){let i=e==="glow",r=new Ts(i?uf:e,i?Fg:Og,t.length);t.forEach(([s,a],o)=>{r.setMatrixAt(o,s),r.setColorAt(o,a)}),r.castShadow=!i,r.receiveShadow=!i,this.parent.add(r)}return this.data.clear(),this.parent}};Hg=["#c49b74","#cfa87f","#d8b288","#d0a276","#c59b72","#d2a882","#c8a07b"];Us=[-36,0,36]});function Os(n,e){return Uu.has(n)||Uu.set(n,e()),Uu.get(n)}function Kg(n,e){if(e<0)return n;Nu.has(n)||Nu.set(n,new Map);let t=Nu.get(n);if(!t.has(e)){let i=n.clone(),r=i.attributes.uv;for(let s=0;s<r.count;s++)r.setXY(s,(e%3+.025+Math.min(1,Math.max(0,r.getX(s)))*.95)/3,(2-Math.floor(e/3)+.025+Math.min(1,Math.max(0,r.getY(s)))*.95)/3);i.userData.craft=e,t.set(e,i)}return t.get(e)}function $g(n,e){var s;Ou.has(n)||Ou.set(n,{});let t=Ou.get(n);if(t[e])return t[e];let i=(s=[.99,.88,.38,.93,.42,.55,.95,.98,.78][e])!=null?s:.69,r=new er({roughness:i,metalness:e===2||e===5?.26:.018,side:_u});return e>=0&&(r.map=n,r.bumpMap=n,r.bumpScale=[.0015,6e-4,1e-4,.0014,5e-4,5e-4,.004,.003,.001][e]),e===-2&&(r.roughness=.15,r.metalness=.26),r.userData.finish=e,t[e]=r,r}function Qg(n,e){if(rr.set(n),e>=0){let t=Jg[e];rr.r=Du(1.63,rr.r/t.r),rr.g=Du(1.63,rr.g/t.g),rr.b=Du(1.63,rr.b/t.b)}return rr.clone()}function Bu(n,e,t=0,i=32){return Os(n,()=>{let r=[],s=[],a=[],o=e.length-1;for(let h=0;h<=o;h++){let[d,u,p,f=0,x=0]=e[h],m=h/o;for(let v=0;v<=i;v++){let g=v/i*qg,_=1+t*(.32*pi(g*6+m*5)+.37*pi(g*3+m*4)+.48*Ia(g*4-m*17)+.54*pi(g*2+m*28));if(r.push(f+u*pi(g)*_,d+t*.014*pi(g*3+m*8),x+p*Ia(g)*_),s.push(v/i,m),v<i&&h<o){let y=h*(i+1)+v;a.push(y,y+1,y+i+1,y+i+1,y+1,y+i+2)}}}let l=new $e;l.setAttribute("position",new Ae(r,3)),l.setAttribute("uv",new Ae(s,2)),l.setIndex(a),l.computeVertexNormals();let c=l.attributes.normal;for(let h=0;h<=o;h++){let d=h*(i+1),u=new Ai().fromBufferAttribute(c,d).add(new Ai().fromBufferAttribute(c,d+i)).normalize();c.setXYZ(d,u.x,u.y,u.z),c.setXYZ(d+i,u.x,u.y,u.z)}return l})}function mn(n,e,t,i,r,s,a=0,o=0){n.put(Tl,a,e,o,t*2,r,i*2,s)}function wl(n,e,t){n.position.copy(e),Fu.subVectors(t,e),n.scale.y=Fu.length(),n.quaternion.setFromUnitVectors(iv,Fu.normalize())}function Sl(n,e,t){let i=t==="upper",r=t==="leg",s=r?1.38:i?1.13:1,a=new it(n,e),l=Bu(t,[[-.055,.006],[-.021,.052],[.01,.067],[.084,.07],[.235,.066],[.31,.062],[.39,.068],[.449,.061],[.49,.065],[.57,.062],[.612,.056],[.644,.064],[.68,.058],[.785,.059],[.81,.053],[.89,.054],[.951,.055],[1,.048],[1.028,.002]].map(([c,h])=>[c,h*s,h*s*.94,0,.005*pi(ku*c)]),.078,24);if(a.put(l,0,0,0,1,1,1,[0,r?"#263247":"#34465b"]),t==="lower"){mn(a,.86,.059,.059,.135,Or),mn(a,.916,.0595,.06,.021,"#a16e3e"),mn(a,.968,.053,.055,.067,sr),mn(a,.29,.071,.071,.122,Un);for(let c of[-1,1])mn(a,.29+.075*c,.0708,.0708,.021,zu)}return r&&(mn(a,.829,.077,.077,.095,Un),mn(a,.935,.077,.077,.097,sr)),a.build(),n}function nv(n,e,t){let i=Re(n),r=new it(i,e),s=[3,"#e1bc83"],a=[3,"#674d39"];r.soft(t*.016,.013,-.009,.077,.102,.127,s,0,.16,t*-.14),r.soft(t*.026,.062,-.031,.066,.059,.095,a,0,.33),r.soft(t*.029,.065,-.028,.064,.055,.09,s,0,.33);for(let o=0;o<4;o++){let l=.044-o*.021,c=.047-(o-1)**2*.003,h=.0245-o*.001,d=.045-(o-1)**2*.004;r.ell(.013*t,l,c,.058,h*1.17,.063,s,-t*.54),r.ell(-t*.013,l-.003,c+.027,.063,h,.031,s,-t*.29,0,-t*.06),r.ell(-t*d,l-.006,c+.035,.043,h*.98,.026,a,-t*.06),r.ell(-t*(d-.003),l-.003,c+.039,.037,h*.85,.023,s,-t*.06);for(let u=-1;u<2;u++)r.ell(-t*(.011+u*.003),l-.003,c+.042,.0011,h*.48,.0011,"#926639",0,0,t*.21)}r.ell(-t*.032,.063,-.008,.124,.044,.054,s,-t*.3,0,.01),r.ell(-t*.078,.06,-.002,.049,.036,.048,a),r.ell(-t*.076,.064,-.002,.05,.035,.048,s);for(let o=0;o<12;o++)r.block(t*.053,.052-.006*o,.005,.002,.003,.002,"#f5d8a4");return r.build(),i}function rv(n,e){let t=new it(n,e),i="#bf805c",r="#56382b",s="#27272b",a=[4,"#ffb929"];t.ell(0,.134,-.008,.227,.28,.238,i),t.ell(0,.143,-.06,.232,.256,.17,r),t.ell(0,.111,.043,.202,.225,.172,i),t.ell(0,.057,.073,.177,.142,.144,r),t.ell(0,.104,.124,.043,.064,.061,i),t.ell(0,.057,.145,.05,.01,.004,"#2b1d1b");for(let l of[-1,1])t.ell(l*.105,.116,.008,.043,.064,.044,i),t.soft(l*.049,.15,.111,.098,.061,.04,s,l*.33),t.soft(l*.05,.15,.118,.089,.051,.041,[-2,"#374555"],l*.33),t.ell(l*.047,.161,.14,.069,.004,.003,"#b1bdbc",l*.34),t.soft(l*.104,.147,.053,.017,.024,.1,s,l*-.09),t.ell(l*.093,.079,.053,.021,.081,.047,r),t.ell(l*.087,.197,-.037,.09,.133,.179,sr);t.soft(0,.15,.135,.026,.015,.013,s);let o=Bu("helmet",[[.191,.139,.151],[.207,.15,.16],[.232,.149,.154],[.28,.14,.148],[.317,.123,.127],[.345,.09,.098],[.366,.05,.046],[.372,.001,.001]],0,44);t.put(o,0,0,-.013,1,1,1,a),t.put(Tl,0,.197,.025,.325,.013,.396,a,0,-.055),t.put(Tl,0,.19,.025,.321,.006,.387,[4,"#b37515"],0,-.055),t.ell(0,.302,-.01,.062,.157,.29,a);for(let l of[-1,1]){t.ell(l*.064,.299,-.01,.024,.126,.25,a),t.soft(l*.145,.232,.006,.015,.037,.084,[4,"#cf841b"]);for(let c=0;c<4;c++)t.block(l*.146,.247,.037-.017*c,.004,.011,.008,Mf,0,0,.33*l)}t.soft(0,.252,.14,.067,.041,.004,"#f7efe0",0,-.15);for(let l=-1;l<=1;l++)t.block(.012*l,.252,.144,.007,l===0?.025:.017,.0018,Or,0,-.15);t.build()}function sv(n,e,t){let i=[3,"#81502e"];n.soft(e,.057,t,.161,.103,.288,i),n.soft(e,.126,t-.046,.152,.151,.173,i),n.soft(e,.067,t+.095,.158,.085,.107,sr),n.soft(e,.031,t,.172,.051,.3,sr);for(let r=0;r<9;r++)n.soft(e,.009,t-.13+r*.032,.167,.017,.019,"#302922");for(let r=0;r<4;r++){let s=.131+.012*r,a=t+.059-r*.012;for(let o of[-1,1])Jt(n,[e+o*.042,s,a],[e-o*.042,s+.012,a-.012],.006,"#d7a866")}}function av(n,e){let t=new it(n,e),i=[7,"#b2aca1"],r=Os("curb",()=>new tr(.834,.187,.351,1,.006));t.put(r,0,.094,.075,1,1,1,i),t.block(0,.015,.075,.842,.03,.36,[7,"#736c62"]),t.soft(0,.192,.075,.416,.025,.17,[7,"#aaa59a"]);for(let s=0;s<54;s++){let a=.008+.006*Ia(43*s);t.ell(pi(s*77)*.199,.197,.154+.006*pi(s*35),.021,a,.013,i)}t.block(0,.102,.252,.318,.098,.005,sr),t.block(0,.102,.256,.309,.09,.006,"#967044"),t.block(0,.102,.26,.304,.085,.002,[5,"#433732"]);for(let s of[-1,1])for(let a of[-1,1])t.ell(.14*s,.102+.032*a,.263,.007,.007,.004,"#bc9965");for(let s=-1;s<=1;s++)t.block(s*.023,.102,.264,.014,s===0?.057:.039,.005,"#e9c58f"),t.block(s*.023-.006,.102,.267,.002,s===0?.057:.039,.001,"#fff3cd");t.build()}function ov(n,e){let t=new it(n,e),i=[6,"#bb5a37"],r=Os("ceramic",()=>{let s=new tr(.296,.093,.149,2,.0038),a=s.attributes.position;for(let o=0;o<a.count;o++){let l=a.getX(o),c=a.getY(o),h=a.getZ(o);a.setY(o,c+57e-5*pi(l*152+h*131)),a.setX(o,l+53e-5*Ia(h*264+c*42))}return s});t.put(r,0,0,0,1,1,1,i);for(let s=0;s<6;s++)for(let a of[-1,1]){let o=-.111+s*.0444,l=.031*a;t.cylinder(o,.047,l,.034,.0014,[6,"#743520"]),t.cylinder(o,.0478,l,.0306,7e-4,"#331a10"),t.cylinder(o,.0482,l+.002,.027,4e-4,"#211315",.025)}for(let s=0;s<65;s++)t.ell(.136*pi(s*45.67),.038*Ia(s*27.42),.0745,5e-4+.0018*Math.abs(pi(s*384)),94e-5,6e-4,s%2?"#81301b":"#df8658");t.build()}function bf(n,e,t){let i=new it(n,e);for(let h of[-1,1]){let d=new Ai(.117*h,.458,-.56),u=h===1?new Ai(.225,.105,-.335):new Ai(-.312,.404,-.259),p=h===1?new Ai(.218,.125,-.762):new Ai(-.345,.13,-.313);wl(Sl(Re(n),e,"leg"),d,u),wl(Sl(Re(n),e,"leg"),u,p),i.ell(...u,.216,.213,.211,Or),i.soft(u.x,u.y-.01,u.z+.067,.177,.156,.085,sr);for(let f=-1;f<=1;f++)i.soft(u.x,u.y-.012+.03*f,u.z+.11,.124,.012,.005,Mf);sv(i,p.x,p.z+(h===1?-.056:.078))}i.ell(0,.46,-.57,.43,.251,.298,Or),i.build();let r=Re(n,0,.46,-.58),s=new it(r,e),a=Bu("waistcoat",[[0,.165,.135],[.055,.214,.153],[.09,.204,.155],[.112,.214,.171],[.145,.219,.164],[.2,.212,.165],[.234,.218,.153],[.326,.238,.163],[.383,.231,.148],[.428,.238,.143],[.476,.216,.13],[.504,.163,.107],[.524,.083,.086],[.531,.05,.04]],.032);s.put(a,0,0,0,1,1,1,[1,"#eb5b20"]),mn(s,.045,.222,.166,.057,sr),s.soft(0,.045,.172,.082,.043,.015,Un);for(let h of[.135,.223]){mn(s,h,.231,.175,.038,Un);for(let d of[-1,1])mn(s,h+d*.022,.231,.175,.006,zu)}s.cylinder(0,.524,0,.141,.129,"#ab6850"),s.ell(0,.498,.007,.26,.115,.209,Or),s.soft(0,.333,.167,.017,.425,.012,Or,0,-.109),s.soft(0,.333,.175,.006,.421,.006,Un,0,-.109);for(let h of[-1,1]){s.ell(.219*h,.432,.014,.155,.171,.189,Or),s.soft(.127*h,.348,.142,.057,.289,.019,Un,.34*h,-.133),s.soft(.131*h,.467,.091,.057,.14,.022,Un,.34*h,-.864),s.soft(.122*h,.509,.005,.059,.013,.115,Un);for(let d of[-1,1])s.soft((.127+.026*d)*h,.348,.152,.006,.286,.008,zu,.34*h,-.133);s.soft(.134*h,.35,-.121,.056,.29,.03,Un,-.34*h,.11),s.soft(.17*h,.06,.095,.113,.155,.069,[3,"#6a4530"],h*.31),s.ell(.173*h,.086,.129,.019,.019,.011,Yg)}s.build();let o=Re(r,0,.547,.03);rv(o,e);let l=Re(n);ov(l,e),av(n,e);let c=[-1,1].map(h=>({s:h,hand:nv(n,e,h),upper:Sl(Re(n),e,"upper"),forearm:Sl(Re(n),e,"lower"),shoulder:new Ai,elbow:new Ai,wrist:new Ai}));return h=>{let d=t(h,.43,3.53),u=t(h,3.68,5.08);r.rotation.x=.355+.455*d-.6*u,o.rotation.x=.205+.035*pi(h*1.77)-.18*u,l.position.set(.03*(1-d),.251+.308*(1-d),.077-.065*(1-d)),l.rotation.y=-.088*(1-d);for(let{hand:p,s:f,upper:x,forearm:m,shoulder:v,elbow:g,wrist:_}of c){p.position.copy(l.position),p.position.x+=f*(.165+u*.146),p.position.z+=.012*f*(1-d)-u*.282,p.position.y+=u*.195+.03*pi(u*ku),p.rotation.y=-f*.18*u,v.set(.22*f,.45,.01).applyQuaternion(r.quaternion).add(r.position),_.copy(p.position),_.y+=.047,_.z-=.046,_.x+=.028*f;let y=.5*v.distanceTo(_),A=Xg(jg(.004,.316*.316-y*y));g.copy(v).lerp(_,.5),g.x+=f*A*.71,g.z-=A*.61,g.y-=A*.32,wl(x,v,g),wl(m,g,_)}}}var ku,pi,Ia,Du,jg,Xg,qg,Ai,Uu,Nu,Ou,La,rr,Mf,sr,Or,Yg,zu,Un,Zg,Jg,ev,Tl,yf,tv,it,Fu,iv,El=Nt(()=>{Ki();Pu();Ns();Ls();({PI:ku,sin:pi,cos:Ia,min:Du,max:jg,sqrt:Xg}=Math),qg=2*ku,Ai=O,Uu=new Map,Nu=new WeakMap,Ou=new WeakMap,La=new Mt,rr=new Oe,Mf="#48484a",sr="#282b2c",Or="#25354a",Yg="#df9526",zu="#ffe167",Un="#c5cbbe",Zg=new Map([["#c18d59",8],["#895436",8],["#e8ca85",8],["#ac7655",7],["#cfb27f",7],["#a85846",7],["#46796c",7],["#cad4d2",2],["#d79a45",4],["#695441",8],["#84796a",7],["#9a9080",7],["#aa9f90",7],["#857d73",7],["#25354a",0],["#315473",0],["#293346",0],["#eb5b20",1],["#ed6223",1],["#c5cbbe",2],["#b2c1c5",2],["#d3a762",3],["#ffbb28",4],["#e49d22",4],["#df9526",4],["#d99628",4],["#48484a",5],["#282b2c",5],["#34404a",5],["#212733",5],["#b8844d",8],["#b9b4a9",7],["#b6aea2",7],["#9b938a",7],["#c7c3bb",7],["#a8a195",7],["#c7c7ba",7],["#a37f5d",7],["#b68e64",7],["#896248",7],["#785944",8],["#774834",6],["#ab532f",6],["#bd6139",6],["#ae4528",6]]),Jg=["#293852","#ee6226","#bac2c3","#c79d63","#f9b72a","#424449","#c3613a","#bcb7af","#b98455"].map(n=>new Oe(n));ev=Os("orb",()=>new Zi(.5,24,16)),Tl=Os("cyl",()=>new St(.5,.5,1,32)),yf=new Ct,tv=Os("rounded",()=>new tr(1,1,1,2,.19)),it=class extends ct{constructor(e,t){super(e),this.map=t}put(e,t,i,r,s,a,o,l,c=0,h=0,d=0){var m;let u=Array.isArray(l)?l[0]:(m=Zg.get(l))!=null?m:-1,p=Array.isArray(l)?l[1]:l,f=Kg(e,u);this.data.has(f)||this.data.set(f,new Map);let x=this.data.get(f);x.has(u)||x.set(u,[]),La.position.set(t,i,r),La.scale.set(s,a,o),La.rotation.set(h,c,d,"YXZ"),La.updateMatrix(),x.get(u).push([La.matrix.clone(),Qg(p,u)])}block(...e){this.put(yf,...e)}glow(...e){this.put(yf,...e)}soft(...e){this.put(tv,...e)}ell(...e){this.put(ev,...e)}cylinder(e,t,i,r,s,a,o=r){this.put(Tl,e,t,i,r,s,o,a)}build(){for(let[e,t]of this.data)for(let[i,r]of t){let s=new Ts(e,$g(this.map,i),r.length);r.forEach(([a,o],l)=>{s.setMatrixAt(l,a),s.setColorAt(l,o)}),s.castShadow=s.receiveShadow=!0,s.userData.detail=!0,this.parent.add(s)}return this.data.clear(),this.parent}};Fu=new Ai,iv=new Ai(0,1,0)});function fi(n,e,t,i,r,s,a){n.put(Tf,e,t,i,r,s,r,a,0,ar/2)}function dv(n,e=1.1){for(let t of[-1,1])for(let i of[-2.25,.78,2.14])fi(n,i,.62,t*e,1.22,.47,Fs),fi(n,i,.62,t*(e+.244),.74,.044,dt),fi(n,i,.62,t*(e+.28),.49,.044,Hu)}function pv(n){n.soft(-2.28,1.96,0,2.04,2.32,2.47,mi),n.soft(-2.32,2.44,0,2.06,1.02,2.51,Sf),n.block(-2.23,3.068,0,2.16,.19,2.58,mi),n.block(-3.31,1.44,0,.11,.44,1.61,dt);for(let e of[-1,1])n.block(-3.37,1.16,.9*e,.112,.21,.45,"#ffdf97"),n.block(-2.68,2.43,e*1.26,.092,.99,.096,mi),n.block(-1.51,2.43,e*1.26,.19,1.06,.105,mi),n.soft(-3.04,2.35,e*1.49,.26,.56,.14,Fs);n.block(.16,.88,0,6.34,.45,1.89,dt),dv(n)}function Vu(n,e,t){let i=Re(n),r=new it(i,t);pv(r);let s=Re(i,e?.85:3.34,e?2.36:1.28,0),a=new it(s,t);if(e){s.rotation.z=.24;for(let o=0;o<12;o++){let l=-1.98+o*.36,c=2.46-Math.max(0,l-.2)*.85-Math.max(0,-l-1)*.84;a.put(Tf,l,0,0,c,.375,c,o%6>2?Al:mi,0,0,ar/2)}a.block(.02,1.186,0,2.34,.087,.134,fv),r.block(1.13,1.27,0,3.72,.27,1.76,Al),r.block(2.93,2.29,0,.24,2.32,1.84,Hu),r.block(3.47,1.72,0,2.2,.19,.57,Hu,0,0,-.55)}else{a.block(-2.18,.06,0,4.52,.23,2.54,$i);for(let o of[-1,1]){a.block(-2.18,.83,o*1.23,4.6,1.43,.165,$i);for(let l=0;l<6;l++)a.block(-.4-l*.736,.81,o*1.33,.16,1.41,.108,Pt,0,0,-.23)}a.block(-4.42,1.03,0,.2,1.87,2.62,Pt),a.block(-.031,.8,0,.22,1.59,2.45,$i);for(let o=0;o<4;o++)a.globe(-3.5+o,1.37,0,1.79,1.01,2.21,"#8b6541")}return a.build(),r.build(),{root:i,update(o){e?s.rotation.x=o*3.1:s.rotation.z=0}}}function Cl(n,e,t,i,r,s){let a=Re(n,e,t,i),o=new it(a,r);a.rotation.y=s,a.name="Excavator \xB7 transport lock";let l=[5,"#27282a"],c=[5,"#565654"],h=[2,"#ced4d8"],d=[4,"#e89613"],u=[-2,"#344e61"],p="#fff5cb";for(let b of[-1,1]){let U=function(I,G,k){o.block(I,G,b*.926,.181,.077,.746,c,0,0,k),o.block(I-.038*or(k),G+.038*Da(k),b*.926,.045,.02,.738,dt,0,0,k)};o.soft(0,.543,b*.926,3.98,.83,.563,l);for(let I=-3;I<=3;I++){let G=I*.616,k=.51;fi(o,G,k,b*.926,I%3?.62:.87,.617,Fs),fi(o,G,k,b*1.253,I%3?.53:.77,.049,c),fi(o,G,k,b*1.283,I%3?.413:.582,.026,l),fi(o,G,k,b*1.301,.21,.048,c),fi(o,G,k,b*1.337,.105,.038,h);for(let W=0;W<6;W++)fi(o,G+.156*or(W*ar/3),k+.156*Da(W*ar/3),b*1.321,.037,.057,h)}for(let I=0;I<20;I++)U(-1.81+I*.19,1.008,0),U(-1.81+I*.19,.053,ar);for(let I of[-1,1])for(let G=0;G<8;G++){let k=-I*ar*(G+.5)/8;U(I*1.9-.478*or(k),.53+.478*Da(k),k)}}o.block(0,.723,0,2.4,.42,1.79,dt);for(let b=0;b<4;b++)o.cylinder(0,.95+b*.074,0,2.14-.02*(b%2),.069,b%2?c:l);o.build();let f=Re(a,0,1.126,0),x=new it(f,r);x.soft(-.341,.224,0,4.307,.477,2.616,dt),x.soft(-.341,.342,0,4.293,.209,2.622,d),x.soft(-1.255,.855,0,2.483,.999,2.559,Pt),x.soft(-1.27,1.368,-.03,2.1,.145,2.255,$i),x.soft(-1.371,.962,1.292,1.823,.702,.037,d),x.soft(-1.52,1,1.321,1.216,.49,.032,dt);for(let b=0;b<12;b++)x.block(-2.024+b*.093,1,1.341,.052,.429,.016,c,0,0,.15);x.soft(-.37,.918,1.305,.31,.437,.048,Pt),x.block(-.23,.92,1.336,.04,.16,.022,Fs),x.soft(-1.73,.456,1.334,1.36,.213,.038,l);for(let b=0;b<8;b++)x.block(-2.282+.155*b,.456,1.356,.075,.181,.009,Pt,0,0,-.55);x.cylinder(-1.34,1.716,-.61,.14,.739,dt),x.cylinder(-1.34,1.582,-.61,.203,.419,c),x.cylinder(-1.34,2.086,-.61,.174,.064,Fs),x.soft(.906,.791,.739,1.91,.854,1.18,Pt),x.soft(.793,1.68,.707,1.766,2.132,1.182,dt),x.block(.739,1.778,1.306,1.503,1.636,.03,u),x.block(1.687,1.855,.695,.032,1.581,1.072,u);for(let b=0;b<5;b++)x.block(.74,2.433-b*.234,1.326,1.487,.231,.009,[-2,["#7b9dad","#698999","#577989","#415f74","#34485c"][b]]);x.block(.698,1.311,1.336,1.506,.061,.041,dt);for(let b of[-.045,.384,1.028,1.51])x.block(b,1.732,1.342,.057,1.8,.062,dt);x.soft(.831,2.787,.721,1.982,.145,1.308,Pt),x.soft(.831,2.854,.721,1.7,.085,1.134,dt),x.soft(1.783,2.77,.714,.147,.147,.91,dt);for(let b=0;b<8;b++)x.block(1.861,2.77,.328+.112*b,.024,.094,.076,mi);x.cylinder(.333,2.949,.712,.191,.107,dt),x.cylinder(.333,3.048,.712,.144,.139,"#f76818"),x.block(.34,1.62,1.394,.048,.215,.059,mi);for(let b=0;b<3;b++)x.block(1.25+b*.06,.865,1.336,.037,.16,.025,dt,0,0,-.3);for(let b=0;b<3;b++)x.block(.712,.052+b*.185,1.407,.841,.048,.261,c);for(let b of[-1,1]){let I=.694+.451*b;Jt(x,[I,.081,1.414],[I,.847,1.414],.046,p),Jt(x,[I,.847,1.414],[I,1.062,1.329],.046,p)}for(let b of[-2.129,-1.03,-.386])Jt(x,[b,1.383,.85],[b,1.849,.85],.042,dt);x.block(-1.262,1.847,.85,1.791,.043,.043,dt),x.build();let m=Re(f,0,0,-.432),v=new it(m,r),g=[.84,.696],_=[2.92,3.417],y=[5.167,4.432],A=[5.832,1.593];function T(b,U,I,G,k,W=0){let Y=U[0]-b[0],Q=U[1]-b[1];v.block((b[0]+U[0])/2,(b[1]+U[1])/2,W,lv(Y,Q),I,G,k,0,0,wf(Q,Y))}function L([b,U],I){fi(v,b,U,0,I,.649,$i),fi(v,b,U,0,I*.709,.695,c),fi(v,b,U,0,I*.382,.722,h)}function N(b,U,I){let G=[b[0]+(U[0]-b[0])*.65,b[1]+(U[1]-b[1])*.65];Jt(v,[...b,I],[...G,I],.204,dt),Jt(v,[...G,I],[...U,I],.112,h);for(let k of[b,U])fi(v,...k,I,.25,.251,c)}T(g,_,.597,.579,Pt),T(_,y,.496,.565,Pt),T([5.008,5.044],A,.399,.52,$i);for(let b of[-1,1]){let U=.31*b;T([1.54,1.56],[2.774,3.151],.094,.027,d,U),T([3.133,3.495],[4.687,4.199],.196,.021,l,U);for(let I=0;I<3;I++)T([3.24+I*.14,3.484+I*.067],[3.282+I*.14,3.631+I*.067],.051,.028,mi,U*1.09);N([1.766,.561],[2.911,3.051],b*.459),N([2.31,3.13],[5.043,4.979],b*.162),N([5.469,4.334],[6.061,2.138],b*.233),T([6.061,2.138],[6.219,1.384],.118,.077,c,b*.314),T([6.061,2.138],[5.608,2.385],.119,.081,Pt,b*.314)}for(let b of[g,_,y,A,[5.043,4.979],[6.061,2.138]])L(b,b===_?.587:.46);let E=[[5.84,1.708],[6.288,1.354],[6.191,.685],[5.782,.424],[4.83,.428]];for(let b=1;b<E.length;b++)T(E[b-1],E[b],.158,1.394,c);for(let b of[-1,1])for(let U=0;U<7;U++)T([5.186+U*.088,.48],[5.946+U*.041,1.52-U*.061],.129,.098,l,.674*b);for(let b=-2;b<=2;b++)T([5.008,.439],[4.583,.444],.097,.142,h,.287*b);return v.build(),{root:a,update(b){f.rotation.y=-.064}}}function Gu(n,e,t,i,r){let s=Re(n,e,0,t),a=new ct(s),o=Re(s,0,i,0),l=new ct(o);a.block(0,.45,0,4.8,.9,4.8,"#928674");for(let f of[-1,1])for(let x of[-1,1])a.block(f*.92,i/2,.92*x,.19,i,.19,Pt);for(let f=0;f<i-1;f+=2.6)for(let x of[-1,1]){a.block(0,f,x*.91,1.95,.175,.18,$i),a.block(x*.91,f,0,.18,.175,1.95,$i);let m=Math.round(f/2.6)%2?1:-1;a.block(0,f+1.3,x*.92,.122,3.2,.125,Pt,0,0,.62*m),a.block(x*.92,f+1.3,0,.125,3.2,.122,Pt,.5*ar,0,.62*m)}a.build(),l.cylinder(0,.1,0,3,.6,dt),l.block(0,1.4,0,3.8,2.44,3.23,$i),l.block(-1.93,1.42,1.44,1.97,2.19,1.9,Sf),l.block(-1.93,2.46,1.44,2.1,.195,2,mi),l.block(-11.56,2.76,0,45,.28,1.46,Pt),l.block(-11.56,4.37,0,45,.23,.32,Pt);for(let f=0;f<32;f++)l.block(-33.4+1.408*f,3.58,0,.17,2.19,.175,Pt,0,0,f%2?.737:-.737);for(let f of[-1,1]){Jt(l,[f*1.2,3.81,0],[0,9.3,0],.31,$i);for(let x of[-31,-17,9])Jt(l,[0,9.2,0],[x,4.08,.54*f],.078,dt)}for(let f=0;f<4;f++)l.block(9.71-f*.89,1.87,0,.812,2.49,2.26,"#787372");l.glow(0,9.44,0,.447,.53,.447,"#f04425"),l.build();let c=Re(o,-13,2.7,0),h=Re(c),d=Re(c),u=new ct(d),p=new ct(h);for(let f of[-1,1])p.block(.32*f,-.5,0,.064,1,.074,dt);p.build(),u.block(0,0,0,1.12,1,.76,Al);for(let f of[-1,1])for(let x of[-1,1])Jt(u,[0,-.3,0],[f*3,-3,x*1.33],.09,dt);return u.block(0,-3.18,0,6.4,.51,2.97,"#c7c3bb"),u.build(),f=>{s.visible=f>10.9&&f<34.55;let x=We(f,10.9,16)*(1-We(f,32.2,34.55));s.scale.y=.001+.999*x,o.rotation.y=(r<0?ar:0)+or(f*.415+r)*.71,c.position.x=-13-8*or(f*.71+r);let m=Math.max(2.4,Math.min((i-6)*(1-.833*We(f,16,27))*(.67+.27*or(f*1.04+r)),i-4-55*We(f,15.98,25.6)));h.scale.y=m,d.position.y=-m}}function Ef(n,e,t,i,r){let s=Re(n,e,0,t),a=new it(s,r);a.soft(0,1.21,0,.54,.73,.331,i%3?Al:$i),a.block(0,1.22,0,.558,.083,.349,mi),a.globe(0,1.7,0,.391,.431,.378,"#be815f"),a.cylinder(0,1.91,.042,.493,.144,i%2?Pt:mi),a.globe(0,1.98,0,.402,.262,.438,i%2?Pt:mi),a.build();let o=[-1,1].map(l=>{let c=Re(s,l*.154,.92,0),h=Re(s,l*.318,1.46,0),d=new ct(c),u=new ct(h);return d.soft(0,-.441,0,.213,.893,.221,hv),d.soft(0,-.841,.065,.238,.186,.343,Fs),d.build(),u.soft(0,-.298,0,.16,.635,.174,cv),u.globe(0,-.646,0,.185,.16,.192,mi),u.build(),{leg:c,arm:h,s:l}});return l=>{let c=l*.56+i;s.position.x=e+or(c)*1.47,s.position.z=t,s.rotation.y=wf(Da(c),.21);for(let h of o)h.leg.rotation.x=or(5.47*l+i)*.51*h.s*Da(c),h.arm.rotation.x=-h.leg.rotation.x-.25}}var or,Da,ar,wf,lv,dt,Fs,Hu,Sf,$i,Pt,mi,Al,cv,hv,Tf,uv,We,fv,Wu=Nt(()=>{El();Ki();Ns();Ls();({sin:or,cos:Da,PI:ar,atan2:wf,hypot:lv}=Math),dt="#34404a",Fs="#212733",Hu="#b2c1c5",Sf="#355d76",$i="#e49d22",Pt="#ffbb28",mi="#fff3d9",Al="#eb5b20",cv="#315473",hv="#25384b",Tf=new St(.5,.5,1,16),uv=n=>Math.min(1,Math.max(0,n)),We=(n,e,t)=>{let i=uv((n-e)/(t-e));return i*i*(3-2*i)};fv="#485058"});function Pf(n,e,t,i,r,s){let a=Re(n,-11,.026,21),o=Re(n),l=Re(o),c=Re(o),h=bf(a,s,We),d=new it(a,s),u=Re(a),p=[.014,.511,.465,.472];lt(u,e,p,0,-.003,2.52,13,9.8,5,4,"#efdcbe");let f=[[0,.235,.164,.174],[.174,.164,.134,.076],[.25,.134,.101,.082],[.332,.101,.077,.064],[.396,.077,.058,.052]].map(([V,j,K,re])=>[new St(K*.5,j*.5,re,30),V+.052+re/2]);for(let V=0;V<3;V++){let j=-1.24-V*.39,K=-.43-V*.35;d.soft(j,.023,K,.296,.054,.296,[5,"#292929"],V*.14),f.forEach(([re,ae],he)=>d.put(re,j,ae,K,1,1,1,he%2?"#fff5e0":"#e04e14")),d.cylinder(j,.501,K,.053,.005,"#613c29")}for(let V of[-1,1])d.block(.802,.037,V*.13-.86,.09,.076,1.08,[8,"#ae8050"],.32),d.block(.777,.101,V*.13-.89,.099,.063,.87,[8,"#d7ab72"],.32);let x=Re(a,.712,.012,-.066),m=new it(x,s);x.rotation.y=-.51,m.soft(0,.026,0,.512,.053,.061,[4,"#e1aa31"]),m.block(0,.026,.031,.474,.026,.002,"#92712c");for(let V of[-1,1])m.soft(.253*V,.026,0,.028,.058,.064,"#222831"),m.block(0,.027+V*.022,.031,.492,.003,.004,"#e6cf91"),m.soft(.168*V,.026,.032,.029,.029,.002,"#35352f"),m.soft(.168*V,.026,.034,.01,.021,.002,"#cedc76");m.soft(0,.026,.031,.074,.039,.006,"#282829"),m.soft(0,.026,.035,.057,.016,.005,"#d2da72"),m.ell(0,.027,.039,.013,.008,.003,"#fffed9"),m.build(),d.soft(-.671,.018,-.179,.053,.039,.331,[8,"#a86836"],.26),d.soft(-.64,.028,-.02,.224,.061,.059,[5,"#646260"],.26);for(let V=0;V<68;V++){let j=1.75*Af(V*323),K=.53*mv(V*63)+.095,re=.006+.009*(1+Af(V*475));Math.abs(j)<.41&&K<.269||d.ell(j,.001,K,re,re*.49,re*.78,V%3?"#a48c6f":"#806749")}d.build();let v=[];for(let V of[-1,1])for(let j=0;j<5;j++){let K=Re(a),re=new it(K,s);j||re.block(V*1.231,.099,.075,1.628,.209,.266,[7,"#ad9e8d"]),re.block(V*1.092,.247+j*.1,.078,2.184,.114,.139,[7,"#c9b9a2"]),j>0&&V===1&&j%2===0&&re.block(0,.251+j*.1,.078,.297,.093,.149,"#ae4528");for(let ae=0;ae<7;ae++)re.block(V*(.308+ae*.308-j%2*.154),.251+j*.1,.078,.297,.093,.149,ae%3===0?"#ab532f":"#bd6139");re.build(),v.push({obj:K,row:j})}let g=new it(l,s);g.block(0,-10.51,3,111,1.06,56,"#896248");for(let V of[-1,1]){g.block(V*51.41,-5,-1,8.14,10,38,"#a37f5d"),g.block(0,-5,23.5*V+2.01,111,10,10,"#b68e64"),lt(l,e,p,0,.005,V*23.5+2,111,10,10,1,"#e3ceaf");for(let j=-54;j<=54;j+=6)g.block(j,.51,2+V*28.31,.16,1.02,.16,"#4e5558"),g.block(j+2.87,.66,2+V*28.31,5.91,.73,.11,"#385164");for(let j=-47;j<48;j+=2)g.block(j,-5,V*18.52+2,.28,10,.23,"#785944")}g.block(0,-.5,36,111,.58,11,"#3f7277"),lt(l,t,[.27,.863,.586,.119],0,-.174,36,111,11,2,1,"#f1ffff");for(let V=0;V<5;V++){let j=-42+14*V;g.block(j,.41,-24.36,5.3,.81,2.1,"#a8a195");for(let K=0;K<3;K++)g.block(j,1.03,-24.98+.57*K,5.26,.39,.45,"#c7c7ba");for(let K=0;K<3;K++)g.block(j,1.48,-24.98+.57*K,5.26,.39,.45,"#c7c7ba")}for(let V=-1;V<=1;V++){let j=33*V;for(let K=-2;K<=2;K++){let re=j+K*2.7;g.block(re,.129,-17.97,2.53,.207,1.83,[8,"#835937"]);for(let ae=0;ae<4;ae++)g.block(re,.367+.33*ae,-17.97,2.5,.319,1.81,[7,"#988e7e"]);for(let ae of[-1,1])g.block(re+.76*ae,.802,-17.97,.077,1.52,1.86,"#605145")}for(let K of[-26,30.18]){let re=K===-26?-1:1;for(let ae=-4;ae<=4;ae++){g.block(j+ae*3,.701,K,2.961,1.311,.066,ae%2?"#3f504e":"#334544"),g.block(j+ae*3,.98,K+.034*re,2.96,.048,.041,"#d6a461");for(let he=-1;he<=1;he++)g.block(j+ae*3+he*.184,.672,K+.056*re,.115,he===0?.58:.426,.049,"#e1c79f")}}}for(let V of[-35,-24,-14,9,23,29,39]){g.block(V,.583,19.373,1.932,1.164,.42,"#e1d7c7");for(let j=-2;j<=2;j++)g.block(V+.33*j,.543,19.591,.168,1.03,.024,"#bd551d",0,0,-.328)}for(let V=0;V<9;V++){let j=-45+V*11;g.cylinder(j,3,-23,.093,6,"#35424a"),g.block(j,6,-23,1.751,.66,.242,"#364145"),g.block(j,6,-22.86,1.63,.559,.024,"#fff2cb")}g.build();let _=new it(c,s);_.block(0,-5.27,2,94.82,10.43,37.22,"#895737"),lt(c,e,p,0,-.046,2,94.9,37.16,9,4,"#ecd6bc");for(let V=-43;V<=43;V+=5)for(let j=-13;j<=14;j+=6)_.cylinder(V,.012,j,1.08,.14,[7,"#c7c0b9"]),_.cylinder(V,.1,j,.46,.08,"#856955");_.build();let y=Re(o),A=[[-9.21,21.05,0],[22,-21.5,Math.PI],[-27,-21.6,0],[38.5,-21.06,Math.PI]],T=A.map(([V,j,K])=>Cl(y,V,.03,j,s,K)),L=Vu(y,!1,s),N=Vu(y,!0,s),E=Re(y),b=Array.from({length:10},(V,j)=>Ef(E,[-43,-38,-31,-24,-17,5.1,11,18,24,32][j],22.714+j%3*.131,j,s)),U=[Gu(o,15,-9,65,1),Gu(o,-16,11,61,-1)],I=[],G=[],k=[];function W(V,j,K,re,ae,he,P,C,z,F){let M=Re(V,j,K,re),S=new it(M,s),w="#b9b4a9",R=F?12:4;for(let B=0;B<=R;B++)for(let X of[-1,0,1]){let H=(B/R-.5)*(ae-1.42);S.block(H,P*.5,(he/2-.69)*X,F?.77:.51,P,.61,"#b6aea2")}if(S.block(0,P-.15,0,ae,.3,he,w),S.block(0,P/2,-1.47,F?8:5.7,P,5.3,"#9b938a"),!F){S.block(0,P-.26,he*.5,.996*ae,.24,.14,"#dc9e52");for(let B of[-1,1]){S.block(0,P-.07,B*(he*.5+.016),ae,.12,.19,"#ded6c9"),S.block(B*(ae/2-.078),P-.069,0,.182,.13,he,"#e8e1d3"),S.block(0,P-.44,he*.5-.41,ae,.29,.41,"#8e8170"),S.block(B*7.61,P*.5,0,.235,P,9.47,[7,"#999186"]);for(let X=-2;X<=2;X++)S.block(X*5.84,P*.5,B*6.267,.22,P,.21,[7,"#918d88"])}}S.build(),I.push({g:M,when:C,last:z})}let Y=Re(n);for(let V=0;V<3;V++)W(Y,0,-9.6+V*3.2,0,94.12,35,3.2,12.41+V*1.14,13.63+V*1.14,!0);W(Y,0,0,-2.85,93.65,26.2,4.61,15.85,17.63,!0);for(let V of vt){let j=Re(Y,V.x,4.61,V.z);for(let ae=0;ae<V.levels;ae++){let he=17.36+ae*.49+.45*Math.abs(2-V.n);W(j,0,ae*Ze,0,24,18,Ze,he,he+.91,!1);let P=Re(j,0,(ae+.5)*Ze,0);Dn(P,r,V.n,0,0,9.06,24,Ze);for(let F of[-1,1])Dn(P,r,V.n,12.06*F,0,0,18,Ze,F*Cf/2,0,1,F===1?.69:1.04);Dn(P,r,V.n,0,0,-9.06,24,Ze,Cf,0,1,.62);let C=new ct(P),z=V.n===1?"#704539":"#262932";for(let F of[-1,1]){for(let M=-8;M<=8;M++)C.block(M*1.5,0,F*9.144,M%2?.095:.174,Ze,.245,z);for(let M=-5;M<=5;M++)C.block(12.13*F,0,M*1.5,.257,Ze,M%2?.094:.155,z);C.block(0,-1.47,F*9.086,24,.24,.161,z),C.block(F*12.086,-1.47,0,.163,.24,18,z)}C.build(),G.push({shell:P,when:25.89+ae*.366+(V.n-1)*.201})}let K=Re(j,0,V.levels*Ze,0),re=new ct(K);vl(re,0,V.n),re.build(),k.push(K)}let Q=Re(n);Pa(Q,t,-1,i,r);let ie=Q.children.slice(-3),le=Q.children.slice(0,-3);return(V,j)=>{var ue,ve,ye;let K=j<.94,re=We(V,4.38,8.64),ae=We(V,7.23,12.42),he=We(V,9.01,12.39),P=We(V,15,27),C=We(V,29,34),z=We(V,34.4,36.73);if(a.visible=V<6.56,a.visible){h(V);for(let{obj:ce,row:ge}of v){let me=We(V,4.44+ge*.23,5.48+ge*.29);ce.visible=me>.002,ce.scale.x=Fr(.001,me),ce.scale.y=Fr(.001,me)}}if(o.visible=V>=6.56&&V<36.74,o.visible){l.visible=V>=6.56,c.position.y=-9.76*he,c.visible=V<16.2;for(let ce=0;ce<T.length;ce++){let ge=T[ce],me=We(V,10.48+ce*.13,15.3+ce*.23);ge.root.visible=me<1,ge.root.position.x=A[ce][0]+(ce===0||ce===2?-56:49)*me,ge.update(V)}L.root.position.set(Qi(36,-57,We(V,4.9,17.32)),.025,25.39),L.update(V),N.root.position.set(Qi(57,-52,We(V,10.64,23.27)),.025,28.27),N.update(V),L.root.visible=V<17.3,N.root.visible=V>10.9&&V<23.2,E.visible=V>6.36,b.forEach((ce,ge)=>ce(V+ge)),U.forEach(ce=>ce(V))}if(Y.visible=V>12.41&&V<34.56,Y.visible){for(let{g:ce,when:ge,last:me}of I)ce.visible=V>=ge,ce.scale.y=Fr(1e-4,We(V,ge,me));for(let{shell:ce,when:ge}of G)ce.visible=V>=ge,ce.scale.y=Fr(.001,We(V,ge,ge+.54)),ce.position.y=((ve=(ue=ce.userData).rest)!=null?ve:ue.rest=ce.position.y)-Ze/2*(1-ce.scale.y);for(let ce=0;ce<3;ce++){let ge=We(V,32.13+ce*.44,33.42+ce*.44);k[ce].visible=ge>0,k[ce].scale.y=Fr(.001,ge)}}if(Q.visible=V>=34.56,Q.visible){ie.forEach(ce=>ce.visible=!0);for(let ce of le)ce.visible=!0,ce.position.y=(ye=ce.userData.baseY)!=null?ye:ce.position.y,ce.userData.baseY=ce.position.y,ce.position.y-=8*(1-z),ce.scale.y=.25+.75*z;l.visible=V<36.4}let F=We(V,.26,3.49)*(1-We(V,4.05,5.52)),M=.68-.42*We(V,0,5.5)+.28*re-.68*We(V,9,20)+.59*We(V,19,32.6)-.28*We(V,34,40),S=.16+.18*F+.178*re+.31*ae-.427*We(V,13.8,20.7)+.27*We(V,24,32.5)+.16*We(V,32,34.3)-.293*We(V,34.9,40);if(V<6.56){let ce=We(V,4.3,6.56),ge=Fr(1.71-.99*F+1.35*ce,(1.31-.6*F+1.04*ce)/j);return{tx:-11,ty:.714-.413*F-.052*ce,tz:21.07-.131*(1-F),px:K?.51:.605,py:K?.44:.476,span:ge,pitch:.16+.163*F+.13*ce,yaw:.485-.3*We(V,0,4.7)+.13*ce}}let w=We(V,6.56,9.25),R=We(V,8.94,12.48),B=We(V,12,17)*(1-We(V,20,27)),X=Fr(gv(Qi(Rf(9.54+2.56*w),Rf(80),R))+P*33-19*C+6*z+34*B,Qi(12,131,R)/j),H=Qi(K?.5:.583,.5+Math.min(.109,Math.max(0,j-1.1)*.178),R),Z=Qi(K?.392:.454,K?.392:.435,R),te=Qi(-7.21,0,R),$=Qi(3.21,.42,R)+23.17*P+8*C-10*z+27*B+4.4*We(V,20,26)*(1-We(V,31,34)),se=Qi(21.3,1.29,R)+4*z;return{tx:te,ty:$,tz:se,px:H,py:Z,span:X,pitch:Qi(.124+.197*w,S,R),yaw:Qi(-.345+.693*w,M,R)}}}var Af,mv,Cf,Fr,__,gv,Rf,Qi,zs,lr,ju=Nt(()=>{Ki();El();Ns();Aa();Wu();Ls();({sin:Af,cos:mv,PI:Cf,max:Fr,min:__,exp:gv,log:Rf}=Math),Qi=(n,e,t)=>n+(e-n)*t,zs=40,lr=[[0,"\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u0438\u0440\u043F\u0438\u0447","\u0417\u0430\u043A\u043B\u0430\u0434\u043A\u0430","\u0418\u0441\u0442\u043E\u0440\u0438\u044F Riva Park \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443 \u0440\u0435\u043A\u0438."],[6.8,"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430","\u041D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0443 \u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430."],[12.4,"\u0424\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435","\u041F\u043E\u0434 \u0437\u0435\u043C\u043B\u0451\u0439 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0442\u0440\u0438 \u0443\u0440\u043E\u0432\u043D\u044F \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430."],[17.6,"\u041A\u0430\u0440\u043A\u0430\u0441","\u041A\u0430\u0440\u043A\u0430\u0441","\u041D\u0430 \u043E\u0431\u0449\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 12, 16 \u0438 14 \u044D\u0442\u0430\u0436\u0435\u0439."],[26,"\u0424\u0430\u0441\u0430\u0434\u044B","\u0424\u0430\u0441\u0430\u0434\u044B","\u0422\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430, \u0442\u0451\u043C\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B \u0438 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0435 \u0441\u0442\u0435\u043A\u043B\u043E."],[32.6,"\u0421\u043F\u043E\u0440\u0442 \u0438 \u0441\u0430\u0434","\u0411\u043B\u0430\u0433\u043E\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","\u0422\u0440\u0438 \u043A\u0440\u044B\u0448\u0438 \u0434\u043B\u044F \u0441\u043F\u043E\u0440\u0442\u0430 \u0438 \u0434\u0432\u0435 \u0434\u0435\u0442\u0441\u043A\u0438\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438."],[37.4,"Riva Park","\u041A\u0432\u0430\u0440\u0442\u0430\u043B","\u0422\u0440\u0438 \u0434\u043E\u043C\u0430, 168 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0438 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u0434\u044B."]]});function Yu(n){var T;if(n.renderer.isWebGLRenderer||typeof document.createElement!="function")return;let e=document.createElement("video");if(!((T=e.canPlayType)!=null&&T.call(e,'video/mp4; codecs="avc1.4D4028"')))return;let t=n.el.clientWidth<n.el.clientHeight,i=t?"tall":"land";e.className="siteMovie "+i,e.muted=!0,e.defaultMuted=!0,e.playsInline=!0,e.preload="auto",e.disablePictureInPicture=!0,e.setAttribute("muted",""),e.setAttribute("playsinline",""),e.setAttribute("aria-label","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park \u0432 3D");let r="riva-"+i+".mp4",s=!0,a,o=n.time,l,c,h=!1,d=!1,u,p=()=>{clearTimeout(a),a=setTimeout(g,4800)},f=()=>{if(!(!s||h)){if(d&&!e.seeking){if(Math.abs(e.currentTime-o)>.32)return l?g():y();d=!1}d||(clearTimeout(a),clearTimeout(u),n.renderer.domElement.hidden=!0,e.hidden=!1,n.draw())}},x=()=>{if(!s||n.paused||document.hidden||h)return;let L=e.play();L==null||L.catch(N=>{s&&N.name!=="AbortError"&&g()})};function m(){document.hidden?(clearTimeout(a),e.pause()):n.paused||(e.readyState<2&&p(),x())}document.addEventListener("visibilitychange",m);function v(){document.removeEventListener("visibilitychange",m),s=!1,clearTimeout(a),clearTimeout(u),c==null||c.abort(),e.onended=e.onerror=e.onloadedmetadata=e.onloadeddata=e.onwaiting=e.onplaying=e.onseeked=null,e.pause(),e.removeAttribute("src"),e.load(),e.remove(),l&&URL.revokeObjectURL(l),n.renderer.domElement.hidden=!1}function g(){s&&(v(),n.clip=null,n.reference=0,n.draw())}function _(){!s||!d||!n.layout||(n.layout(1),n.renderer.render(n.world,n.camera,!1),e.hidden=!0,n.renderer.domElement.hidden=!1)}async function y(){if(!(h||!s)){h=d=!0,e.pause(),p(),clearTimeout(u),u=setTimeout(_,160);try{c=new AbortController;let L=await fetch(r,{signal:c.signal,cache:"force-cache"});if(!L.ok)throw Error("Film unavailable");let N=await L.blob();if(!s)return;l=URL.createObjectURL(N.slice(0,N.size,"video/mp4")),e.src=l,e.load()}catch{g()}}}function A(L,N){if(o=L,n.events.frame(L),N&&e.pause(),h){clearTimeout(u),u=setTimeout(_,100);return}if(e.readyState>0&&Math.abs(e.currentTime-L)>.045){d=!0;let E=e.seekable;if(!l&&E&&(!E.length||L>E.end(E.length-1)+.01)||(e.currentTime=L,!l&&!e.seeking&&Math.abs(e.currentTime-L)>.32))return y();p()}N||x(),e.readyState<2&&p()}return e.onloadedmetadata=()=>{h&&!l||(h=!1,d=!1,A(o,n.paused))},e.onplaying=f,e.onwaiting=()=>{document.hidden||p()},e.onseeked=f,e.onloadeddata=f,e.onerror=g,e.onended=()=>{s&&!n.paused&&n.events.finish()},e.poster="mason-"+i+".webp",e.src=r,n.renderer.domElement.hidden=!0,n.el.append(e),document.hidden||(p(),x()),{destroy:v,seek:A,portrait:t,frame(){s&&(!h&&!d&&!e.seeking&&e.readyState>=2&&(n.time=e.currentTime,n.events.frame(n.time)),!n.paused&&!e.ended&&n.draw())}}}var Uf=Nt(()=>{});function Bf(n,e){var c;let t=n.attributes.position.array,i=(c=n.index)==null?void 0:c.array,r=Qe,s=0,a=Qe,o=0;for(let h=0,d=0;h<t.length;h+=3,d++){let u=t[h],p=t[h+1],f=t[h+2],x=cr[d]=(e[0]*u+e[4]*p+e[8]*f+e[12]+1)*Qe*.5,m=hr[d]=(e[1]*u+e[5]*p+e[9]*f+e[13]+1)*Qe*.5;Rl[d]=e[2]*u+e[6]*p+e[10]*f+e[14],r=Hs(r,x),s=ur(s,x),a=Hs(a,m),o=ur(o,m)}if(r>=Qe||s<0||a>=Qe||o<0||o-a<.4||s-r<.4)return;let l=i?i.length:t.length/3;for(let h=0;h<l;h+=3){let d=i?i[h]:h,u=i?i[h+1]:h+1,p=i?i[h+2]:h+2,f=cr[d],x=hr[d],m=cr[u]-f,v=hr[u]-x,g=cr[p]-f,_=hr[p]-x,y=m*_-v*g;if(y<.06)continue;let A=ur(0,kf(Hs(f,cr[u],cr[p]))),T=Hs(Qe-1,zf(ur(f,cr[u],cr[p]))),L=ur(0,kf(Hs(x,hr[u],hr[p]))),N=Hs(Qe-1,zf(ur(x,hr[u],hr[p]))),E=_/y,b=-v/y,U=Rl[d],I=Rl[u]-U,G=Rl[p]-U;for(let k=L;k<=N;k++){let W=((A-f)*_-(k-x)*g)/y,Y=((k-x)*m-(A-f)*v)/y;for(let Q=k*Qe+A,ie=k*Qe+T;Q<=ie;Q++,W+=E,Y+=b)if(W>=0&&Y>=0&&W+Y<=1){let le=U+W*I+Y*G;le<dr[Q]&&(dr[Q]=le)}}}}function wv(n,e,t){let{tx:i,ty:r,tz:s}=e.userData.look;Ci.left=Ci.bottom=-t,Ci.right=Ci.top=t,Ci.near=.01,Ci.far=4*t,Ci.position.set(i+1.31*t,r+1.26*t,s+.57*t),Ci.lookAt(i,r,s),Ci.updateProjectionMatrix(),Ci.updateMatrixWorld(!0),Pl.multiplyMatrices(Ci.projectionMatrix,Ci.matrixWorldInverse),dr.fill(1/0),n.traverseVisible(a=>{if(!a.isMesh||!a.castShadow||a.material.transparent)return;let o=a.geometry;if(a.isInstancedMesh)for(let l=0;l<a.count;l++){a.getMatrixAt(l,Of),Ff.multiplyMatrices(a.matrixWorld,Of);let c=Nf.multiplyMatrices(Pl,Ff).elements,h=o;if(o.attributes.position.count>90){let d=(Bs(c[0])+Bs(c[4])+Bs(c[8])+Bs(c[1])+Bs(c[5])+Bs(c[9]))*Qe;if(d<1)continue;d<35&&o.type==="RoundedBoxGeometry"?h=Mv:d<40&&o.type==="CylinderGeometry"&&(h=bv)}Bf(h,c)}else Bf(o,Nf.multiplyMatrices(Pl,a.matrixWorld).elements)})}function Hf(n,e,t,i){let{w:r,h:s,pixels:a,depth:o}=t,{focus:l,look:c}=e.userData;if(!c)return;let h=t.moving?640:1100;Qe!==h&&(Qe=h,dr=new Float32Array(Qe*Qe));let d=l===1?ur(1.25,c.span*.74):l===2?ur(12,c.span*1.14):86;wv(n,e,d);let u=_v.multiplyMatrices(Pl,yv.copy(i).invert()).elements,p=2/r,f=2/s,x=u[0]*p*Qe*.5,m=u[1]*p*Qe*.5,v=u[2]*p,g=u[8]*Qe*.5,_=u[9]*Qe*.5,y=u[10],A=2.18/Qe,T=449.95*s/c.span,L=l===1?3:2,N=L*r;for(let E=0,b=0;E<s;E++){let U=1-E*f,I=(1-u[0]+u[4]*U+u[12])*Qe*.5,G=(1-u[1]+u[5]*U+u[13])*Qe*.5,k=-u[2]+u[6]*U+u[14]-A;for(let W=0;W<r;W++,b++,I+=x,G+=m,k+=v){let Y=a[b];if(!Y)continue;let Q=o[b],ie=I+Q*g,le=G+Q*_,V=k+Q*y,j=0;if(ie>0&&ie<Qe-1&&le>0&&le<Qe-1){let C=ie|0,z=le|0,F=C+Qe*z,M=ie-C,S=le-z;j=((dr[F]<V?1-M:0)+(dr[F+1]<V?M:0))*(1-S)+((dr[F+Qe]<V?1-M:0)+(dr[F+Qe+1]<V?M:0))*S}let K=0;if(W>=L&&W<r-L&&E>=L&&E<s-L){let C=(Q-o[b-L])*T,z=(Q-o[b+L])*T,F=(Q-o[b-N])*T,M=(Q-o[b+N])*T;C>2&&C<45&&C+z>2&&(K+=.057),z>2&&z<45&&z+C>2&&(K+=.057),M>2&&M<45&&M+F>2&&(K+=.057),F>2&&F<45&&F+M>2&&(K+=.057)}let re=1-K,ae=(Y&255)*(re*.998-j*.378),he=(Y>>8&255)*(re*.98-j*.324),P=(Y>>16&255)*(re*.957-j*.266);a[b]=4278190080|ae+1|he+2<<8|P+6<<16}}}var Pl,_v,yv,Nf,Of,Ff,Ci,cr,hr,Rl,Bs,Hs,ur,zf,kf,Mv,bv,dr,Qe,Vf=Nt(()=>{Ki();Pl=new Te,_v=new Te,yv=new Te,Nf=new Te,Of=new Te,Ff=new Te,Ci=new Qn,cr=new Float32Array(2200),hr=new Float32Array(2200),Rl=new Float32Array(2200),{abs:Bs,min:Hs,max:ur,floor:zf,ceil:kf}=Math,Mv=new Ct,bv=new St(.5,.5,1,7),Qe=0});function Yf(n,e){if(!n||e<=0||n.w<8||n.h<8)return n;if(!n.low){let t=n.w>>1,i=n.h>>1,r=new Uint32Array(t*i),s=n.p;for(let a=0;a<i;a++)for(let o=0;o<t;o++){let l=2*(o+a*n.w);r[a*t+o]=Fl(Fl(s[l],s[l+1]),Fl(s[l+n.w],s[l+n.w+1]))}n.low={w:t,h:i,p:r}}return Yf(n.low,e-1)}function kr(n){let e=n==null?void 0:n.image;if(!e||!e.width||!e.height)return;if(Ll.has(e))return Ll.get(e);if(n.isDataTexture){let a={w:e.width,h:e.height,p:new Uint32Array(e.data.buffer)};return Ll.set(e,a),a}let t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,s={w:t.width,h:t.height,p:new Uint32Array(r.buffer)};return Ll.set(e,s),s}function Cv(n,e){let t=(.045-n[2])/(e[2]-n[2]);return n.map((i,r)=>i+(e[r]-i)*t)}function Rv(n,e,t){let i=e|0,r=t|0,s=e-i,a=t-r,o=i+r*n.w,l=n.p[o],c=n.p[o+1],h=n.p[o+n.w],d=n.p[o+n.w+1],u=(l&255)+((c&255)-(l&255))*s,p=(h&255)+((d&255)-(h&255))*s;return u+(p-u)*a}function $u(n,e,t){return(n&16711935)*(256-t)+(e&16711935)*t>>>8&16711935|(n&65280)*(256-t)+(e&65280)*t>>>8&65280}function Qu(n,e,t){let i=e|0,r=t|0,s=(e-i)*256|0,a=(t-r)*256|0,o=i+r*n.w,l=$u(n.p[o],n.p[o+1],s),c=$u(n.p[o+n.w],n.p[o+n.w+1],s);return $u(l,c,a)}function Pv(n,e,t){let{w:i,h:r,pixels:s,depth:a}=t,o=e.isOrthographicCamera,l=n.material.uniforms,c=kr(l.lightMapRiva.value),h=kr(l.finishMap.value),d=kr(l.fabricMap.value),u=kr(l.artMap.value),p=kr(l.landscapeMap.value),f=n.geometry.attributes,x=f.position.array,m=f.uv.array,v=f.atlas.array,g=f.kind.array,_=f.tint.array,y=qf.multiplyMatrices(e.matrixWorldInverse,n.matrixWorld).elements,A=e.projectionMatrix.elements[0]*i/2,T=e.projectionMatrix.elements[5]*r/2,L=(1+e.projectionMatrix.elements[12])*i*.5,N=(1-e.projectionMatrix.elements[13])*r*.5,E=e.matrixWorld.elements,b=Array.from({length:4},()=>new Float64Array(7)),U=-L/A,I=(i-L)/A,G=-(r-N)/T,k=N/T;for(let W=0;W<x.length/3;W+=4){let Y=b,Q=0,ie=15;for(let z=W;z<W+4;z++){let F=x[z*3],M=x[z*3+1],S=x[z*3+2],w=y[0]*F+y[4]*M+y[8]*S+y[12],R=y[1]*F+y[5]*M+y[9]*S+y[13],B=-(y[2]*F+y[6]*M+y[10]*S+y[14]);B>.045&&Q++;let X=o?1:B;ie&=(w<U*X?1:0)|(w>I*X?2:0)|(R<G*X?4:0)|(R>k*X?8:0);let H=Y[z-W];H[0]=w,H[1]=R,H[2]=B,H[3]=m[2*z],H[4]=m[2*z+1],H[5]=v[2*z],H[6]=v[2*z+1]}if(!Q||ie)continue;if(Q<4){let z=[];for(let F=0;F<4;F++){let M=Y[F],S=Y[(F+1)%4];M[2]>.045&&z.push(M),M[2]>.045!=S[2]>.045&&z.push(Cv(M,S))}Y=z}for(let z of Y){let F=o?1:1/z[2];z[0]=L+z[0]*A*F,z[1]=N-z[1]*T*F,z[2]=o?z[2]:-F,z[3]*=F,z[4]*=F,z[5]*=F,z[6]*=F}let le=g[W],V=le>=14?le-14:le>=10?le-10:le-1,j=V%2,K=V>>1,re=le>=10&&le<14,ae=le>=14?u:re?d:h,he=_[W*3],P=_[W*3+1],C=_[W*3+2];for(let z=2;z<Y.length;z++){let F=Y[0],M=Y[z-1],S=Y[z],w=F[0],R=F[1],B=M[0]-w,X=M[1]-R,H=S[0]-w,Z=S[1]-R,te=B*Z-H*X;if(Math.abs(te)<.01)continue;let $=Math.max(0,Math.ceil(Math.min(w,M[0],S[0]))),se=Math.min(i-1,Math.floor(Math.max(w,M[0],S[0]))),ue=Math.max(0,Math.ceil(Math.min(R,M[1],S[1]))),ve=Math.min(r-1,Math.floor(Math.max(R,M[1],S[1])));if($>se||ue>ve)continue;let ye=Z/te,ce=-X/te;for(let ge=ue;ge<=ve;ge++){let me=(($-w)*Z-(ge-R)*H)/te,Ee=((ge-R)*B-($-w)*X)/te;for(let Ce=$,Ie=ge*i+$;Ce<=se;Ce++,me+=ye,Ee+=ce,Ie++){let xe=1-me-Ee;if(me<-1e-5||Ee<-1e-5||xe<-1e-5)continue;let Ne=xe*F[2]+me*M[2]+Ee*S[2];if(Ne>=a[Ie])continue;if(a[Ie]=Ne,le===6){if(!p){s[Ie]=4293581510;continue}let Ui=(Ce-L)/A,Ni=(N-ge)/T,Qt=E[0]*Ui+E[4]*Ni-E[8],Oi=E[1]*Ui+E[5]*Ni-E[9],Fi=E[2]*Ui+E[6]*Ni-E[10],eo=Math.max(.007,Math.min(.993,.5-Math.atan2(Qt,Math.max(Fi,1e-4))*.302+l.offsetRiva.value)),to=Math.max(.007,Math.min(.993,l.horizon.value-Math.atan2(Oi,Math.sqrt(Qt*Qt+Fi*Fi))*.617)),zi=Qu(p,p.w*eo-.5,p.h*(to+l.park.value)*.5-.5);s[Ie]=Br((zi&255)*.91+22,(zi>>8&255)*.91+22,(zi>>16&255)*.91+20);continue}if(le===5){s[Ie]=Br(he*255,P*255,C*255);continue}let Xe=o?1:-1/Ne,Ft=.9,zt=.84,mt=.78;if(c){let Ui=(xe*F[5]+me*M[5]+Ee*S[5])*Xe*c.w-.5,Ni=(xe*F[6]+me*M[6]+Ee*S[6])*Xe*c.h-.5,Qt=c.p[Math.round(Ni)*c.w+Math.round(Ui)],Oi=Rv(c,Ui,Ni);Ft=Oi/128,zt=Math.max(0,Oi+(Qt>>8&255)-(Qt&255))/128,mt=Math.max(0,Oi+(Qt>>16&255)-(Qt&255))/128}let kt=255,$t=255,q=255;if((le>=1&&le<=4||le>=10)&&ae){let Ui=(xe*F[3]+me*M[3]+Ee*S[3])*Xe,Ni=(xe*F[4]+me*M[4]+Ee*S[4])*Xe,Qt=(j+.009+.982*(1-Math.abs(Ui%2-1)))*.5,Oi=(K+.009+.982*(1-Math.abs(Ni%2-1)))*.5,Fi=t.moving?ae.p[Math.floor(Oi*ae.h)*ae.w+Math.floor(Qt*ae.w)]:Qu(ae,ae.w*Qt-.5,ae.h*Oi-.5);kt=Fi&255,$t=Fi>>8&255,q=Fi>>16&255,re&&(kt*=1.11,$t*=1.14,q*=1.2)}let Wt=kt*he*Ft,yi=$t*P*zt,nt=q*C*mt;Wt>223&&(Wt=223+(Wt-223)/(1+(Wt-223)*.026)),yi>223&&(yi=223+(yi-223)/(1+(yi-223)*.026)),nt>223&&(nt=223+(nt-223)/(1+(nt-223)*.026));let Qr=le===7?(Ce*331^ge*77)%12-5:0;s[Ie]=Br(Math.max(0,Wt+Qr),Math.max(0,yi+Qr),Math.max(0,nt+Qr))}}}}}var Ll,Sv,Tv,Ev,Gf,Zu,qf,Wf,Ju,Fa,Av,zr,Il,Dl,Ul,Nl,Ol,jf,Xf,Ku,Br,Fl,zl,Zf=Nt(()=>{Vf();Ki();Ll=new WeakMap,Sv=new Ct,Tv=new St(.5,.5,1,10),Ev=new Zi(.5,9,6),Gf=new Te,Zu=new Te,qf=new Te,Wf=new Te,Ju=new ze,Fa=new Oe,Av=new O(-.69,1.35,.82).normalize(),zr=new O,Il=new Float32Array(2200),Dl=new Float32Array(2200),Ul=new Float32Array(2200),Nl=new Float32Array(2200),Ol=new Float32Array(2200),jf=new O(1.31,1.26,.57).normalize(),Xf=new O,Ku=new O;Br=(n,e,t)=>4278190080|Math.min(255,n)|Math.min(255,e)<<8|Math.min(255,t)<<16,Fl=(n,e)=>4278190080|(n&16711422)+(e&16711422)>>1,zl=class{constructor(e){this.domElement=e,this.ctx=e.getContext("2d"),this.ratio=1}setPixelRatio(e){this.ratio=e}setSize(e,t){this.width=e,this.height=t,this.domElement.style.width=e+"px",this.domElement.style.height=t+"px"}render(e,t,i=!1){this.moving=i,this.movie=!!t.userData.movie||!i&&!!t.userData.detailed,this.movie&&(Ku.setFromMatrixColumn(t.matrixWorld,2),Xf.copy(Ku).add(jf).normalize());let r=this.movie?i?1410:2020:t.isPerspectiveCamera?i?550:1536:i?800:1720,s=Math.min(this.ratio,r/Math.max(this.width,this.height)),a=Math.round(this.width*s),o=Math.round(this.height*s);(a!==this.w||o!==this.h)&&(this.domElement.width=this.w=a,this.domElement.height=this.h=o,this.im=this.ctx.createImageData(a,o),this.pixels=new Uint32Array(this.im.data.buffer),this.depth=new Float32Array(a*o)),this.pixels.fill(0),this.depth.fill(1/0),Zu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),e.updateMatrixWorld(!0);let l;e.traverseVisible(c=>{if(c.isMesh){if(c.userData.inside){Pv(c,t,this);return}if(c.userData.panorama){this.panorama(kr(c.material.map),t);return}if(c.material.transparent){l=c;return}if(c.isInstancedMesh){let h=c.geometry;!c.userData.detail&&h.type==="CylinderGeometry"&&(h=Tv),!c.userData.detail&&h.type==="SphereGeometry"&&(h=Ev),!c.userData.detail&&(h.type==="RoundedBoxGeometry"||h.attributes.position.count>200)&&(h=Sv);for(let d=0;d<c.count;d++)c.getMatrixAt(d,Gf),c.getColorAt(d,Fa),Wf.multiplyMatrices(c.matrixWorld,Gf),this.mesh(h,Wf,Fa,c.material)}else this.mesh(c.geometry,c.matrixWorld,c.material.color,c.material)}}),l&&this.mesh(l.geometry,l.matrixWorld,l.material.color,l.material),this.movie&&Hf(e,t,this,Zu),this.ctx.putImageData(this.im,0,0)}mesh(e,t,i,r){var I,G;let s=e.attributes.position.array,a=e.attributes.normal.array,o=(I=e.index)==null?void 0:I.array,l=this.w,c=this.h,h=this.pixels,d=this.depth,u=qf.multiplyMatrices(Zu,t).elements,p=r.transparent,f=kr(r.map),x=(G=e.attributes.uv)==null?void 0:G.array;Ju.getNormalMatrix(t);let m=255*Ye.fromWorkingColorSpace(Fa.copy(i),yt).r,v=255*Fa.g,g=255*Fa.b,_=this.movie&&!r.transparent,y=r.userData.finish,A=_&&!r.isMeshBasicMaterial,T=y===4||y===2||y===5||y===-2,L=l,N=0,E=c,b=0;for(let k=0,W=0;k<s.length;k+=3,W++){let Y=s[k],Q=s[k+1],ie=s[k+2],le=(u[0]*Y+u[4]*Q+u[8]*ie+u[12]+1)*l*.5,V=(1-u[1]*Y-u[5]*Q-u[9]*ie-u[13])*c*.5;if(Il[W]=le,Dl[W]=V,Ul[W]=u[2]*Y+u[6]*Q+u[10]*ie+u[14],A){zr.fromArray(a,k).applyNormalMatrix(Ju);let j=Math.max(0,zr.dot(jf)),K=Math.max(0,zr.dot(Xf)),re=1-Math.max(0,zr.dot(Ku));Nl[W]=.616+.19*zr.y+.463*j+.066*re*re;let ae=K*K,he=ae*ae,P=he*he;Ol[W]=T?P*P*P*68+re*re*16:P*8}le<L&&(L=le),le>N&&(N=le),V<E&&(E=V),V>b&&(b=V)}if(L>=l||N<0||E>=c||b<0)return;let U=o?o.length:s.length/3;for(let k=0;k<U;k+=3){let W=o?o[k]:k,Y=o?o[k+1]:k+1,Q=o?o[k+2]:k+2,ie=Il[W],le=Dl[W],V=Il[Y],j=Dl[Y],K=Il[Q],re=Dl[Q],ae=V-ie,he=j-le,P=K-ie,C=re-le,z=ae*C-he*P;if(Math.abs(z)<.017||_&&z>0&&r.side!==Ji)continue;let F=Math.max(0,Math.ceil(Math.min(ie,V,K))),M=Math.min(l-1,Math.floor(Math.max(ie,V,K))),S=Math.max(0,Math.ceil(Math.min(le,j,re))),w=Math.min(c-1,Math.floor(Math.max(le,j,re))),R=r.isMeshBasicMaterial?1:.69+.36*Math.max(0,zr.fromArray(a,W*3).applyNormalMatrix(Ju).dot(Av))+.085*zr.y,B=Br(R*m,R*v,R*g*.97),X=f;if(f&&_){let Ee=x[Y*2]-x[W*2],Ce=x[Y*2+1]-x[W*2+1],Ie=x[Q*2]-x[W*2],xe=x[Q*2+1]-x[W*2+1],Ne=Math.abs((Ee*xe-Ce*Ie)/z)*f.w*f.h;Ne>2.7&&(X=Yf(f,Math.min(6,Math.round(.5*Math.log2(Ne)))))}let H=A?Nl[W]:1,Z=Nl[Y]-H,te=Nl[Q]-H,$=Ol[W],se=Ol[Y]-$,ue=Ol[Q]-$,ve=C/z,ye=-he/z,ce=Ul[W],ge=Ul[Y]-ce,me=Ul[Q]-ce;for(let Ee=S;Ee<=w;Ee++){let Ce=((F-ie)*C-(Ee-le)*P)/z,Ie=((Ee-le)*ae-(F-ie)*he)/z,xe=Ee*l+F;for(let Ne=F;Ne<=M;Ne++,Ce+=ve,Ie+=ye,xe++){if(Ce<-1e-5||Ie<-1e-5||Ce+Ie>1.00001)continue;let Xe=ce+Ce*ge+Ie*me;if(!(Xe>=d[xe])){if(_){let Ft=A?H+Z*Ce+te*Ie:1,zt=A?$+se*Ce+ue*Ie:0;if(X){let mt=(x[W*2]*(1-Ce-Ie)+x[Y*2]*Ce+x[Q*2]*Ie)*X.w,kt=(1-x[W*2+1]*(1-Ce-Ie)-x[Y*2+1]*Ce-x[Q*2+1]*Ie)*X.h,$t=Math.min(X.w-2,Math.max(0,mt)),q=Math.min(X.h-2,Math.max(0,kt)),Wt=this.moving&&X!==f?X.p[(q|0)*X.w+($t|0)]:Qu(X,$t,q),yi=Ft/255;h[xe]=Br((Wt&255)*m*yi+zt,(Wt>>8&255)*v*yi+zt,(Wt>>16&255)*g*yi+zt)}else h[xe]=Br(Ft*m+zt,Ft*v+zt,Ft*g+zt)}else if(f){let Ft=(x[W*2]*(1-Ce-Ie)+x[Y*2]*Ce+x[Q*2]*Ie)*f.w,zt=(1-x[W*2+1]*(1-Ce-Ie)-x[Y*2+1]*Ce-x[Q*2+1]*Ie)*f.h,mt=f.p[Math.min(f.h-1,Math.max(0,Math.floor(zt)))*f.w+Math.min(f.w-1,Math.max(0,Math.floor(Ft)))];h[xe]=Br((mt&255)*m/255,(mt>>8&255)*v/255,(mt>>16&255)*g/255)}else if(p)if(z<0)h[xe]=Fl(B,h[xe]);else continue;else h[xe]=B;d[xe]=Xe}}}}}panorama(e,t){if(!e)return;let i=this.pixels,r=this.w,s=this.h,a=2*Math.tan(t.fov*Math.PI/360)/s,o=t.matrixWorld.elements;for(let l=0;l<s;l++){let c=(s/2-l)*a,h=o[4]*c-o[8]-r/2*a*o[0],d=o[5]*c-o[9]-r/2*a*o[1],u=o[6]*c-o[10]-r/2*a*o[2];for(let p=0,f=l*r;p<r;p++,f++,h+=o[0]*a,d+=o[1]*a,u+=o[2]*a){let x=Math.floor((.5+Math.atan2(h,-u)/(2*Math.PI))*e.w)%e.w,m=Math.min(e.h-1,Math.floor((.5-Math.atan2(d,Math.sqrt(h*h+u*u))/Math.PI)*e.h));i[f]=e.p[m*e.w+x]}}}}});function Iv(n){let e=39;for(;;e-=2){let t=0,i=0,r=0;for(let a of n){let o=l=>Math.max(1,Math.ceil(l*e*a.res-1e-5));a.w=o(Math.max(kl(a.p[0],a.p[1]),kl(a.p[3],a.p[2]))),a.h=o(Math.max(kl(a.p[0],a.p[3]),kl(a.p[1],a.p[2])))}let s=n.slice().sort((a,o)=>o.h-a.h||o.w-a.w);for(let a of s)t+a.w+2>1536&&(i+=r,t=r=0),a.x=t+1,a.y=i+1,t+=a.w+2,r=Math.max(r,a.h+2);if(i+r<=1536)break}}function Jf(n){let e=[],t=[],i=[],r=[],s=n.w,a=n.d,o=n.rooms===1?3.25:3.75,l=n.rooms===3?2:1,c=o*l,h=(c+s)/2,d=s-c,u="#eeeae2",p="#ede5d3",f="#292523",x="walnut",m="stone",v="#bf9354",g="#1e1c1b",_="#fffcf6",y="marble",A="glow",T={walnut:[1,"#eeeae8"],oak:[2,"#e4dace"],stone:[3,"#f1ece6"],marble:[4,"#fffdf9"],glow:[5,"#fff0c1"],light:[5,"#fff9e6"],rug:[7,"#c7b499"],linen:[7,p],taupe:[7,"#a58468"],metal:[8,v],mirror:[9,"#929894"]},L="hall";function N(M,S,w=1){let[R,B]=T[S]||[0,S],X=parseInt(B.slice(1),16);e.push({p:M,kind:R,mat:S,zone:L,color:[X>>16,X>>8&255,X&255],res:R===5?0:w})}function E(M,S,w,R,B,X,H,Z=1,te=0){let $=(se,ue,ve)=>[M+R*se*.5*Ri(te)+X*ve*.5*Tt(te),S+B*ue*.5,w+X*ve*.5*Ri(te)-R*se*.5*Tt(te)];for(let se of[-1,1])N([$(-se,-1,se),$(se,-1,se),$(se,1,se),$(-se,1,se)],H,Z),N([$(se,-1,se),$(se,-1,-se),$(se,1,-se),$(se,1,se)],H,Z),N([$(-1,se,se),$(1,se,se),$(1,se,-se),$(-1,se,-se)],H,Z)}function b(M,S,w,R){r.push([M-w*.5,S-R*.5,M+w*.5,S+R*.5])}function U(M,S,w,R,B,X,H,Z=1){E(M,S,w,R,B,X,H,Z),S+B*.5>.19&&S-B*.5<1.73&&b(M,w,R,X)}function I(M,S,w,R,B=.2){i.push([M,S,w,R,B])}function G(M,S,w,R,B=18,X=1,H=0,Z=.4){let te=se=>Math.sign(se)*Math.abs(se)**X,$=(se,ue)=>{let[ve,ye,ce=ye,ge=0]=se,me=Hr*2*ue/B,Ee=ye*te(Ri(me)),Ce=ce*te(Tt(me))+ge;return[M+Ee*Ri(H)+Ce*Tt(H),ve,S+Ce*Ri(H)-Ee*Tt(H)]};for(let se=0;se<B;se++)for(let ue=1;ue<w.length;ue++){let ve=w[ue-1],ye=w[ue];N([$(ve,se+1),$(ve,se),$(ye,se),$(ye,se+1)],R,Z)}}function k(M,S,w,R,B,X,H=18,Z=.35){G(M,w,[[S-B/2,0],[S-B/2,R],[S+B/2,R],[S+B/2,0]],X,H,1,0,Z)}function W(M,S,w,R,B,X,H,Z=.08,te=0,$=0){let se=R/2,ue=X/2,ve=S-B/2,ye=S+B/2;Z=Math.min(Z,ue*.75,se*.75,B*.44);let ce=[[ve,0,0,-$]];for(let ge=0;ge<4;ge++){let me=ge*Hr/6;ce.push([ve+Z*(1-Ri(me)),se-Z+Z*Tt(me),ue-Z+Z*Tt(me),-$])}for(let ge=3;ge>=0;ge--){let me=ge*Hr/6;ce.push([ye-Z*(1-Ri(me)),se-Z+Z*Tt(me),ue-Z+Z*Tt(me),$])}ce.push([ye+.008,0,0,$]),G(M,w,ce,H,24,.46,te,.47)}function Y(M,S,w,R,B){G(M,w,[[S,.1*R],[S+.11*R,.14*R],[S+.23*R,.112*R],[S+.32*R,.05*R],[S+.37*R,.05*R],[S+.37*R,.035*R],[S+.33*R,.035*R]],B)}function Q(M,S,w,R=0){G(M,S,[[R,.17*w],[R+.44*w,.245*w],[R+.47*w,.223*w],[R+.445*w,.19*w],[R+.445*w,0]],m,22);for(let B=0;B<22;B++){let X=B*2.39996,H=(.17+.28*Math.abs(Tt(B*5.2)))*w,Z=(.79+.86*(B/22))*w,te=.1+.19*(B%3)/2,$=(ue,ve=0,ye=0)=>{let ce=H*(ue*1.14-.09+.055*Tt(ue*3.4)),ge=.047*w*Tt(X*6+ue*3)*ue;return[M+ce*Ri(X)+Tt(X)*(ve+ge),R+.448*w+(1-(1-ue)**1.37)*(Z-.448*w)-w*te*ue**6+ye,S+ce*Tt(X)-Ri(X)*(ve+ge)]},se=["#5f7834","#869048","#57713b","#657f47"][B%4];N([$(0,-.004),$(0,.004),$(.55,.006),$(.55,-.006)],"#5c6e2d",.13);for(let ue of[-1,1]){let ve=ye=>{let ce=.42+.58*ye/7,ge=Math.sin(ye*Hr/7);return[$(ce,0,.022*w*ge),$(ce,ue*w*ge**.77*(.041+.01*(B%3)),.008*Tt(B+ce*4)*ge*w)]};for(let ye=0;ye<7;ye++){let[ce,ge]=ve(ye),[me,Ee]=ve(ye+1);N([ce,ge,Ee,me],ue===1?se:"#537034",.22)}}}}let ie=(M,S,w,R,B,X,H=-.095)=>t.push({name:M,icon:S,x:w,z:R,yaw:Math.atan2(B-w,R-X),pitch:H}),le=d<5;ie("\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","Sofa",h-(le?.32:.59),3.07,h+.08,6.45,-.17),ie("\u041A\u0443\u0445\u043D\u044F","CookingPot",s-1.6,3.8,s-1.62,.33,-.148);for(let M=0;M<l;M++)ie(M?"\u0414\u0435\u0442\u0441\u043A\u0430\u044F":"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",M?"House":"BedDouble",M*o+o-.76,6.74,M*o+o*.44,3.2,-.12);ie("\u0412\u0430\u043D\u043D\u0430\u044F","Bath",2.3,1.08,.2,1.4,-.075),ie("\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F","DoorOpen",s-3.18,1.06,2.4,1.55,-.06);let V=3.2;N([[0,0,a],[s,0,a],[s,0,0],[0,0,0]],"oak",1.45),N([[0,V,0],[s,V,0],[s,V,a],[0,V,a]],"#fffdfa"),N([[0,0,0],[s,0,0],[s,V,0],[0,V,0]],u),N([[0,0,a],[0,0,0],[0,V,0],[0,V,a]],u),N([[s,0,0],[s,0,a],[s,V,a],[s,V,0]],u);let j=s-3.19;E(j,1.38,.021,1.14,2.76,.04,f),E(j,1.36,.052,1.1,2.72,.026,x),E(j+.41,1.05,.1,.045,.58,.07,"metal",.26);for(let[M,S]of[[2.74,j-.66],[j+.66,s]])if(S-M>.54&&M<j){let w=S-M,R=Math.ceil(w/.62);U((M+S)/2,1.53,.331,w,3.06,.62,f,.24);for(let B=0;B<R;B++){let X=M+(B+.5)*w/R;E(X,1.54,.663,w/R-.01,3.03,.04,B%4===0?"mirror":x,.75),E(X+.15,1.27,.7,.014,1.22,.045,"metal",.25)}E((M+S)/2,3.07,.59,w,.012,.045,A),I((M+S)/2,3.08,.74,.3,.5)}for(let M of[-1,1]){let S=M>0?s-.022:.022;E(S,.056,a/2,.044,.112,a,u,.6),E(S,.13,a/2,.026,.012,a,f,.21)}E(s*.5,.11,a-.045,s,.22,.11,g),E(s*.5,3.09,a-.051,s,.23,.15,g);let K=[0,...Array.from({length:l},(M,S)=>(S+1)*o),s];for(let M=1;M<K.length;M++){let S=K[M-1],w=K[M],R=w-S,B=Math.max(2,Math.round(R/1.53));for(let X=0;X<=B;X++){let H=S+X*R/B;E(H,1.6,a-.052,.075,3.2,.149,g,.52),E(H,1.6,a-.131,.051,3.2,.018,"#524233",.39)}E(S+R/2,.027,a-.27,R,.054,.21,"#5d4e44",.4);for(let X=0;X<R*16;X++)E(S+.02+X*.062,.059,a-.27,.02,.02,.179,"#9b8c7c",.06);E(S+R/2,3.105,a-.23,R,.19,.46,u),E(S+R/2,3.005,a-.39,R,.008,.03,A);for(let X of[-1,1]){let H=X<0?S+.08:w-.08;for(let Z=0;Z<27;Z++){let te=($,se)=>[H-X*$*.023*(1+.085*(1-se/3)),se,a-.27+.109*Tt($*.87)];N([te(Z,.023),te(Z+1,.023),te(Z+1,3.032),te(Z,3.032)],"linen",.55)}}}L="kitchen";let re=s-1.42;U(re,.46,.39,2.8,.9,.76,x);for(let M=0;M<5;M++)for(let S=0;S<2;S++)E(s-2.53+M*.56,.27+S*.404,.79,.55,.39,.043,x,.71);E(re,.94,.421,2.83,.1,.84,y),E(re,1.46,.092,2.84,.96,.16,y);for(let M=0;M<5;M++)E(s-2.53+M*.56,2.51,.272,.551,1.38,.5,x);E(re,1.821,.435,2.71,.016,.045,A);for(let M of[-.89,0,.89])I(re+M,1.73,.42,.29,.26);E(re-.62,.998,.449,.66,.014,.457,f),E(re+.51,.998,.449,.77,.013,.44,g);for(let M of[-1,1])for(let S of[-1,1])k(re+.51+M*.18,1.008,.449+S*.096,.083,.01,"#565552",14),k(re+.51+M*.18,1.015,.449+S*.096,.076,.01,g,14);k(re-.66,1.17,.23,.016,.38,"metal"),E(re-.66,1.35,.344,.032,.036,.26,"metal"),k(re-.66,1.316,.46,.016,.085,"metal"),U(s-.387,1.585,1.45,.76,3.17,1.34,f,.4);for(let M=0;M<2;M++){let S=1.115+M*.666;E(s-.79,1.6,S,.055,3.085,.652,x),M===1&&(E(s-.822,1.183,S,.031,.66,.6,g,.4),E(s-.84,1.145,S,.032,.452,.49,"#3b3b38",.39),E(s-.89,1.39,S,.073,.028,.54,"metal",.31))}let ae=s-(le?1.38:1.75),he=le?1.51:2.08;U(ae,.49,2.38,he-.19,.94,.76,x);for(let M=-1;M<=1;M+=2)E(ae+M*(he-.105)/2,.51,2.38,.102,1,.97,y);E(ae,1.024,2.38,he,.1,.985,y,1.08);for(let M of[-1,1]){let S=ae+M*he*.264;k(S,2.73,2.38,.008,.956,g,8),G(S,2.38,[[2.1,.171],[2.12,.177],[2.24,.099],[2.26,.04],[2.29,.032]],"metal",22),k(S,2.1,2.38,.166,.012,"light"),I(S,2.04,2.38,.29,.25)}Y(ae+.37,1.076,2.41,.84,"#84634d"),k(ae-.18,1.095,2.46,.182,.04,x),L="bath";let P=2.63;U(P,1.6,.256,.139,3.2,.51,m),U(P,1.6,2.068,.139,3.2,1.041,m),E(P,2.98,1.025,.139,.44,1.055,m),E(1.29,.021,1.27,2.57,.042,2.53,m);for(let M=0;M<3;M++)E(.014,1.6,.43+M*.844,.028,3.2,.839,m),E(.43+M*.844,1.6,.018,.839,3.2,.036,m);E(1.29,1.6,2.484,2.57,3.2,.032,y),U(.61,.65,2.14,1.09,.49,.59,x),E(.61,.92,2.14,1.14,.095,.64,y),W(.61,1.015,2.12,.77,.135,.411,_,.055),E(.61,1.09,2.123,.526,.005,.264,"#d4cfc5"),k(.61,1.116,2.38,.014,.31,"metal"),E(.61,1.264,2.3,.034,.035,.18,"metal"),E(.61,1.994,2.436,1.04,1.44,.044,A),E(.61,1.994,2.401,.981,1.38,.029,"mirror"),I(.64,2.23,2.24,.95,.5),U(.6,.089,.72,1.14,.111,1.306,y),E(.5,1.454,.073,.027,2.27,.066,"metal"),E(.5,2.58,.35,.035,.04,.68,"metal"),k(.5,2.549,.67,.242,.043,"metal",26),E(.51,1.08,.177,.34,.049,.097,"metal");for(let M of[.058,1.36])E(1.181,1.4,M,.026,2.74,.026,"metal");E(1.181,2.76,.71,.026,.026,1.35,"metal"),E(1.181,.16,.71,.026,.026,1.35,"metal"),U(1.9,.27,.39,.44,.47,.51,_),W(1.9,.49,.524,.489,.108,.697,_,.052),E(1.9,1.07,.053,.29,.16,.03,"metal"),I(1.16,2.93,1.25,2.12,.48),L="bed";for(let M=0;M<l;M++){let S=M*o,w=S+o*.44,R=2.59,B=M?"#b7b7a5":"taupe";U(S+(o-1.05)/2,1.6,R,o-1.05,3.2,.158,u),U(S+o,1.6,5.195,.145,3.2,5.22,u),E(S+o-.536,2.964,R,1.072,.472,.158,u),E(S+o-.533,2.72,R,.913,.05,.226,x);for(let H of[o-1.05,o-.098])E(S+H,1.359,R,.055,2.721,.219,x);for(let H=0;H<4;H++)E(S+.333+H*(o-1.04)/4,1.586,R+.11,(o-1.04)/4-.01,3.172,.081,x);E(w,1.111,2.842,2.16,1.65,.18,B);for(let H=0;H<5;H++)E(w-.933+H*.469,3.081,2.948,.464,.16,.159,u);E(w,3.004,2.982,2.368,.026,.022,A),E(w,.013,4.813,2.7,.026,3.64,"rug",1.13);let X=M?1.44:1.834;b(w,4.11,X,2.37),W(w,.249,4.11,X,.42,2.305,"taupe",.13),W(w,.535,4.096,X,.246,2.232,"linen",.12),W(w,.611,4.48,X+.13,.275,1.68,"linen",.135),W(w,.737,4.89,X+.14,.077,.59,B,.03);for(let H of[-1,1]){W(w+H*.43,.757,3.335,.78,.28,.54,"linen",.13,H*.08),W(w+H*.32,.824,3.62,.54,.371,.181,B,.08,H*.13,.09);let Z=w+H*(X/2+.299);k(Z,.318,3.18,.221,.564,x,21),k(Z,.61,3.18,.242,.03,m,21),k(Z,2.255,3.173,.009,1.993,f,7),k(Z,1.229,3.173,.104,.176,"metal"),k(Z,1.113,3.173,.091,.092,"light"),I(Z,1.045,3.17,.32,.128),I(Z,2.88,3.067,.36,.33)}U(S+.34,1.6,5.76,.53,3.2,2.42,x,.62);for(let H=0;H<4;H++)E(S+.631,1.6,4.859+H*.601,.034,3.15,.59,H===2?"mirror":x),E(S+.668,1.36,5.07+H*.601,.033,1.24,.022,"metal");Q(S+.894,7.199,.825),I(S+o*.56,2.9,5.095,1.56,.86)}L="lounge";let C=5.56;for(let M=0;M<15;M++){let S=3.151+M*.063;E(c+.134,1.585,S,.107,3.17,.048,x,.37)}E(c+.118,1.57,5.548,.085,3.11,2.961,m),E(c+.206,2.826,5.48,.06,.025,2.7,"metal"),E(c+.224,2.806,5.48,.05,.013,2.63,A);for(let M of[4.67,5.46,6.26])I(c+.361,2.694,M,.26,.226);E(h,.014,C+.01,d-1.625,.028,3.27,"rug",1.24);let z=c+.946;b(z,C,1.157,2.67),W(z,.249,C,1.126,.396,2.736,"linen",.127),W(z-.476,.56,C,.318,.751,2.807,"linen",.145);for(let M=0;M<3;M++)W(z+.079,.436,C+(M-1)*.86,.94,.265,.846,"linen",.117);for(let M of[-1,1])W(z,.5,C+M*1.334,1.162,.597,.219,"linen",.092),W(z-.17,.78,C+M*.898,.527,.555,.244,M>0?"taupe":"#a0927d",.114,Hr/2+M*.235,.063);let F=h+.079;b(F,C,1.18,1.153),L="table",G(F,C,[[.035,.407],[.063,.437],[.289,.37],[.329,.584],[.441,.603],[.469,.561],[.469,0]],m,34,1,0,.79),L="lounge",E(F+.176,.497,C+.096,.284,.053,.394,x,.49,-.164),E(F+.176,.542,C+.096,.252,.038,.34,"#f0e2d0",.49,.082),Y(F-.187,.467,C-.174,.91,f),k(F-.108,.525,C+.263,.078,.115,v);for(let M=0;M<6;M++)E(s-.139,1.59,3.356+M*.657,.226,3.18,.649,x);E(s-.293,1.575,5.37,.093,3.13,2.611,y,1.35),E(s-.384,1.572,5.41,.097,1.042,1.855,g),E(s-.437,1.572,5.41,.015,.985,1.79,"#282727"),U(s-.461,.406,5.394,.46,.34,3.353,x),E(s-.461,.596,5.394,.533,.065,3.386,m);for(let M=0;M<6;M++)E(s-.71,.404,4.008+M*.555,.04,.332,.548,x,.45);E(s-.558,.231,5.394,.041,.018,3.32,A);for(let M=0;M<5;M++){let S=.61+.503*M;E(s-.428,S,3.711,.358,.051,.618,x),E(s-.516,S-.033,3.71,.036,.02,.56,A),I(s-.54,S-.109,3.71,.072,.11),M%2===1&&Y(s-.449,S+.026,3.72,.89,m)}for(let M of[4.26,5.41,6.48])I(s-.694,.184,M,.127,.35),I(s-.69,2.932,M,.53,.42);Q(s-.936,6.995,1.27),b(s-.934,6.99,.613,.613),L="lamp";for(let M=0;M<3;M++){let S=Hr*.667*M;k(h+.447*Ri(S),2.856,C+.447*Tt(S),.006,.723,f,7)}for(let M=0;M<51;M++){let S=2*Hr*M/51,w=.701;E(h+w*Tt(S),2.495,C+w*Ri(S),.091,.056,.031,"metal",0,S),E(h+w*Tt(S),2.466,C+w*Ri(S),.089,.015,.029,"light",0,S)}L="ceiling",I(h,2.37,C,1.29,.68);for(let M=0;M<2;M++){let S=M?s-.85:c+.957;E(S,3.187,4.572,.048,.025,4.824,f,.35);for(let w=0;w<5;w++){let R=2.812+w*.969;k(S,3.138,R,.043,.089,g,8,.09),k(S,3.092,R,.034,.012,"light",8)}}for(let M=3.33;M<=s-3.107;M+=1.55)k(M,3.181,1.41,.079,.034,f,12),k(M,3.152,1.41,.06,.023,"light",12),I(M,2.945,1.41,.97,.35);return I(re,2.937,1.236,1.261,.52),I(h,2.936,3.509,.86,.75),Iv(e),{faces:e,lights:i,blocks:r,stops:t,W:s,D:a,X:c,B:o,count:l}}var Hr,Ri,Tt,Lv,kl,Kf=Nt(()=>{Hr=Math.PI,Ri=Math.cos,Tt=Math.sin,Lv=(n,e)=>n.map((t,i)=>t-e[i]),kl=(n,e)=>Math.hypot(...Lv(n,e))});function Dv(n){return ed.has(n.w)||ed.set(n.w,Jf(n)),ed.get(n.w)}function Fv(n,e){let[t,i,r]=n.p[0],s=n.zone==="lounge",a=n.zone==="bed";return n.zone==="bath"&&n.mat==="stone"&&n.p.every(o=>o[2]<.05)&&e.trim%2?[4,ni(e.door)]:n.zone==="bath"&&n.mat==="walnut"?[13,ni(e.accent)]:n.zone==="kitchen"&&n.mat==="#84634d"?[13,ni(e.deep)]:n.zone==="lounge"&&n.mat==="#292523"?[13,ni(e.deep)]:n.mat==="linen"?[s?10:11,ni(s?e.sofa:a?"#fffaf6":e.tintCurtain)]:n.mat==="taupe"||n.mat==="#b7b7a5"||n.mat==="#a0927d"?[11,ni(n.mat==="taupe"?e.accent:e.deep)]:n.mat==="rug"?[12,ni(e.rug)]:n.mat==="#eeeae2"?[13,ni(e.plaster)]:n.mat==="walnut"?n.zone==="kitchen"&&e.trim%3===2&&i>1.55?[13,ni(e.wallPanel)]:(a&&r<2.77||s&&r<4.2)&&e.trim%3===1?[13,ni(e.wallPanel)]:[1,ni(e.door)]:n.mat==="metal"||n.mat==="#bf9354"?[8,ni(e.metal)]:n.kind===5?[5,ni(e.light)]:n.mat==="stone"&&n.zone==="table"&&e.trim%2?[4,n.color]:n.mat==="stone"&&s&&i>1.2&&e.trim===2?[4,n.color]:[n.kind,n.color]}function zv(n,e,t){let{X:i,W:r,B:s,count:a}=n;function o(c,h,d,u,p,f,x){if(!c)return;let m=Math.abs(c.p[0][0]-c.p[1][0])<.001?2:0;function v(g,_,y,A,T){let L=h-g*.5,N=d-_*.5,E=[0,1,2,3].map(I=>m?[i+y,N+Hl[I]*_,L+Bl[I]*g]:[L+Bl[I]*g,N+Hl[I]*_,y]),b=(I,G,k,W,Y)=>G+.5+(I-k)*(W-1)/Y,U=E.map(I=>[b(I[m],c.x,c.p[0][m],c.w,c.p[1][m]-c.p[0][m]),b(I[1],c.y,c.p[0][1],c.h,c.p[3][1]-c.p[0][1])]);t.push({kind:A,color:ni(T),p:E,atlas:U,decor:!0})}v(u+.07,p+.07,x,0,"#342b24"),v(u+.048,p+.048,x+.005,8,e.metal),v(u,p,x+.012,14+f,"#ffffff")}let l=n.faces.find(c=>c.zone==="lounge"&&c.mat==="stone"&&c.p.every(h=>Math.abs(h[0]-i-.1605)<.001)&&c.h>5);o(l,5.55,1.9,1.37,1.37,e.art,.174);for(let c=0;c<a;c++){let h=n.faces.find(d=>d.zone==="bed"&&d.mat==="#eeeae2"&&d.p.every(u=>Math.abs(u[2]-2.669)<.001)&&d.w>10&&d.p[0][0]>=c*s-.01&&d.p[0][0]<c*s+.01);o(h,c*s+s*.44,2.405,.78,.78,(e.art+1+c)%4,2.806)}}function kv(n,e,t){var x;let i=[],r=[],s=[],a=[],o=[],l=[],c=[],h=new O,d=new O,u=new O,p=n.faces.slice();e||zv(n,t,p),e||p.push({p:[[-.2,-.4,8.06],[n.W+.2,-.4,8.06],[n.W+.2,3.8,8.06],[-.2,3.8,8.06]],x:1,y:1,w:1,h:1,kind:6,color:[255,255,255]});for(let m of p){let v=m.p;if(e&&Math.min(...v.map(N=>N[1]))>1.72)continue;d.fromArray(v[2]).sub(u.fromArray(v[0])).cross(h.fromArray(v[3]).sub(u.fromArray(v[1]))).normalize();let g=Math.abs(d.y)>.68,_=Math.abs(d.x)>.68,y=i.length/3,[A,T]=Fv(m,t),L=(n.W+n.X)/2;for(let N=0;N<4;N++){let[E,b,U]=v[N];if(m.zone==="lamp"){let Q=E-L,ie=U-5.56,le=t.trim,V=Math.atan2(Q,ie),j=le===3?1/Math.pow(Math.pow(Math.cos(V),8)+Math.pow(Math.sin(V),8),.125):1;E=L+Q*j*[1,1.42,.82,1,.95,1.23,.85][le],U=5.56+ie*j*[1,.68,1.26,.94,.95,.94,1.11][le],b+=Math.min(1,(3.22-b)/.66)*[0,0,.24*Q,0,.15*Math.sin(3*V),.175*Math.sin(2*V),.31*ie][le]}if(m.zone==="table"){let Q=E-L-.079,ie=U-5.56,le=t.trim%3,V=le===2?Math.hypot(Q,ie)/Math.max(1e-4,Math.pow(Q**6+ie**6,1/6)):1;E=L+.079+Q*(le===1?.83:1)*V,U=5.56+ie*(le===1?1.18:1)*V}i.push(E,e?Math.min(1.72,b):b,U),l.push(d.x,d.y,d.z);let I=_?U:E,G=g?U:3.2-b,k=[1,1.62,2.65,2.25,2.1,1,1,1,1,1,.43,.32,.82,1.15][A]||1,W=A===1?3.2:k;m.decor?r.push(Bl[N],1-Hl[N]):A===2&&t.trim%2?r.push(G/k,I/W):r.push(I/k+t.phase,G/W);let Y=((x=m.atlas)==null?void 0:x[N])||[m.x+.5+Bl[N]*(m.w-1),m.y+.5+Hl[N]*(m.h-1)];s.push(Y[0]/1536,Y[1]/1536),a.push(A),o.push(...T.map(Q=>Q/255))}for(let N of Ov)c.push(y+N)}let f=new $e;for(let[m,v,g]of[["position",i,3],["normal",l,3],["uv",r,2],["atlas",s,2],["tint",o,3],["kind",a,1]])f.setAttribute(m,new Ae(v,g));return f.setIndex(c),f}function em(n,e,t,i=!1){let r={...e.design||_l(e.num),phase:(e.num||1)*.317%1};r.tintCurtain=r.trim%2?"#e4d7c5":"#fffefa";let s=Dv(e),a={finishMap:t(r.map),fabricMap:t("cloth"),artMap:t("artworks"),landscapeMap:t("outlook"),lightMapRiva:t("light"+(e.i===2?0:e.i))},o={};for(let[_,y]of Object.entries(a))y.colorSpace=on,y.generateMipmaps=_!=="lightMapRiva",y.minFilter=y.generateMipmaps?wi:Yt,y.anisotropy=y.generateMipmaps?4:1,o[_]={value:y};let l={hasFabric:"fabricMap",hasArt:"artMap",hasLandscape:"landscapeMap",hasSurface:"finishMap",hasLight:"lightMapRiva"};for(let _ in l)o[_]={value:0};o.park={value:e.i>=2?1:0},o.horizon={value:.519+(e.f-7)*.01},o.offsetRiva={value:(e.i<2?.132:.061)+(e.b-2)*.034};let c=new Si({uniforms:o,side:Ji,vertexShader:Uv,fragmentShader:Nv}),h=new ut(kv(s,i,r),c);h.userData.local=!0,h.userData.inside=!0,h.onBeforeRender=()=>{var _;for(let y in l)o[y].value=(_=a[l[y]].image)!=null&&_.width?1:0},i&&h.position.set(-e.w*.5,0,-e.d*.5),n.add(h);let d=(s.X+s.W)/2,u=(s.W-s.X)/6.65,[p,f]=[[-1.42,-.8],[.98,-.21],[-.7,.73],[.7,-.91]][r.index],x=d+p*u,m=3.14+.04*(r.trim%3),v=Math.atan2((f-p)*u+(r.tone-2.5)*.11,m-5.94),g=s.stops.slice();return g[0]={...g[0],x,z:m,yaw:v,pitch:-.132},e.rooms===3&&(g[3]={...g[3],x:s.B+1.1,yaw:.22,pitch:-.18}),{...s,stops:g}}function Vs(n,e,t,i=.168){return e>i&&t>i&&e<n.W-i&&t<n.D-i-.12&&!n.blocks.some(([r,s,a,o])=>e>r-i&&e<a+i&&t>s-i&&t<o+i)}function td(n,e,t){let i=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)*28);for(let r=1;r<=i;r++)if(!Vs(n,Qf(e.x,t.x,r/i),Qf(e.z,t.z,r/i)))return!1;return!0}function tm(n,e,t){if(td(n,e,t))return[t];let i=9,r=Math.ceil(n.W*i),s=Math.ceil(n.D*i),a=new Int32Array(r*s);a.fill(-1);let o=Math.round(e.z*i)*r+Math.round(e.x*i);a[o]=o;let l=[o],c=h=>({x:h%r/i,z:Math.floor(h/r)/i});for(let h=0;h<l.length;h++){let d=l[h],u=c(d);if(Math.hypot(u.x-t.x,u.z-t.z)<.18&&td(n,u,t)){let p=[t],f=d;for(;f!==o;)p.push(c(f)),f=a[f];let x=e,m=[];for(;p.length;){let v=p.findIndex(g=>td(n,x,g));if(v<0)return[];x=p[v],m.push(x),p.length=v}return m}for(let p of[1,-1,r,-r]){let f=d+p;if(a[f]!==-1)continue;let x=c(f);Vs(n,x.x,x.z,.175)&&(a[f]=d,l.push(f))}}return[]}var ed,Uv,Nv,Ov,Bl,Hl,ni,Qf,im=Nt(()=>{Ki();Kf();yl();ed=new Map;Uv=`
  attribute vec2 atlas;
  attribute vec3 tint;
  attribute float kind;
  varying vec2 uvSurface;
  varying vec2 uvLight;
  varying vec3 base;
  varying float type;
  varying vec3 location;
  varying vec3 normalV;
  void main(){
    uvSurface=uv;uvLight=atlas;base=tint;type=kind;location=position;normalV=normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Nv=`
  varying vec2 uvSurface;
  varying vec2 uvLight;
  varying vec3 base;
  varying float type;
  varying vec3 location;
  varying vec3 normalV;
  uniform sampler2D finishMap;
  uniform sampler2D fabricMap;
  uniform sampler2D artMap;
  uniform float hasFabric;
  uniform float hasArt;
  uniform sampler2D lightMapRiva;
  uniform sampler2D landscapeMap;
  uniform float horizon;
  uniform float park;
  uniform float offsetRiva;
  uniform float hasLight;
  uniform float hasSurface;
  uniform float hasLandscape;
  float noise(vec2 p){
    vec3 a=fract(vec3(p.xyx)*.1031);
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  vec3 outside(vec3 ray){
    vec2 st=vec2(0.5-atan(ray.x,max(.0001,ray.z))*.302+offsetRiva,horizon-atan(ray.y,length(ray.xz))*.617);
    st=clamp(st,vec2(.007),vec2(.993));
    vec3 c=vec3(.76,.815,.87);
    if(hasLandscape>.5)c=texture2D(landscapeMap,vec2(st.x,1.-.5*(st.y+park))).rgb;
    return mix(c,vec3(1.,.985,.924),.085);
  }
  void main(){
    vec3 dir=normalize(location-cameraPosition);
    if(type>5.5 && type<6.5){gl_FragColor=vec4(outside(dir),1.);return;}
    vec3 detail=base;
    vec2 tile=uvSurface;
    if(type>.5&&type<4.5){
      float i=floor(type+.5)-1.;
      vec2 cell=vec2(mod(i,2.),floor(i/2.));
      vec2 coord=cell+.009+.982*(1.-abs(mod(tile,2.)-1.));
      if(hasSurface>.5)detail*=texture2D(finishMap,vec2(coord.x*.5,1.-coord.y*.5)).rgb;
      else detail*=i<.5?vec3(.45,.31,.23):i<1.5?vec3(.8,.68,.52):vec3(.94,.88,.79);
    }
    if(type>9.5){
      bool art=type>13.5;
      float i=floor(type+.5)-(art?14.:10.);
      vec2 cell=vec2(mod(i,2.),floor(i/2.));
      vec2 coord=cell+.012+.976*(1.-abs(mod(tile,2.)-1.));
      vec2 st=vec2(coord.x*.5,1.-coord.y*.5);
      if(art && hasArt>.5)detail*=texture2D(artMap,st).rgb;
      if(!art && hasFabric>.5)detail*=min(vec3(1.16),texture2D(fabricMap,st).rgb*vec3(1.11,1.14,1.20));
    }
    vec3 light=vec3(.885,.84,.795);
    if(hasLight>.5)light=texture2D(lightMapRiva,vec2(uvLight.x,1.-uvLight.y)).rgb*1.9921875;
    float grain=noise(gl_FragCoord.xy)-.5;
    vec3 c=detail*light;
    float incidence=abs(dot(dir,normalV));
    if(type>4.5&&type<5.5)c=base;
    if(type>7.5&&type<8.5)c+=vec3(.4,.36,.25)*(pow(1.-incidence,2.)+.5*pow(abs(dot(normalV,normalize(vec3(.4,.67,.53)-dir))),9.));
    if(type>8.5 && type<9.5){
      vec3 r=reflect(dir,normalV);
      c=mix(c,outside(r),.17+.24*abs(r.y));c*=.81;
    }
    if(type>1.5&&type<4.5){
      vec3 r=reflect(dir,normalV);
      c+=vec3(.87,.75,.63)*max(r.z,0.)*pow(1.-incidence,2.)*.26;
    }
    if(type>9.5 && type<12.5)c+=vec3(.060,.052,.04)*pow(1.-incidence,2.);
    if(type>.5 && type<4.5){
      float slope=dot(dFdx(detail)+dFdy(detail),vec3(.30,.5,.2));
      c+=clamp(slope,-.1,.1)*.19;
    }
    float amount=type>9.5&&type<13.5?.021:.008;
    c+=grain*amount;
    vec3 tail=max(c-.875,0.);
    c=min(c,vec3(.875))+tail/(1.+tail*6.6);
    gl_FragColor=vec4(c,1.);
  }`,Ov=[0,1,2,0,2,3],Bl=[0,1,1,0],Hl=[0,0,1,1],ni=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));Qf=(n,e,t)=>n+(e-n)*t});var om={};zm(om,{Stage:()=>sd});function rd(n,e,t=!1){var s;let i=t?"linear-"+n:n;if(nd.has(i)){let a=nd.get(i);return(s=a.image)!=null&&s.complete||a.userData.listeners.push(e),a}let r=new ol().load("./"+n+".webp",a=>{for(let o of a.userData.listeners)o();a.userData.listeners.length=0});return r.colorSpace=t?on:yt,r.anisotropy=t?1:8,r.userData.listeners=[e],nd.set(i,r),r}function sm(n){n.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.userData.disposeTexture&&e.material.map.dispose(),e.userData.local&&(e.geometry.dispose(),e.material.dispose())}),n.removeFromParent()}function am(n,e){n.traverse(t=>{var s;if(!t.userData.local||!((s=t.material)!=null&&s.map)||t.castShadow||!t.material.isMeshBasicMaterial)return;let i=t.material;if(t.rotation.x>-.1||t.position.y<-.12&&i.map!==e)return;let r=new er({map:i.map,color:i.color,roughness:.96,side:Ji});i.map===e&&(r.bumpMap=e,r.bumpScale=.003),t.material=r,t.receiveShadow=!0,i.dispose()})}function Bv(n,e,t){if(e===1){lt(n,t,[.516,.514,.473,.468],0,.437,0,21.94,14.38,1,1,"#abb8aa");return}let i=512,r=new Uint8Array(i*i*4),s=e+12;for(let l=0;l<i*i;l++){s=Math.imul(s,1664525)+1013904223>>>0;let c=242+(s>>>28)-(l%128===0?8:0);for(let h=0;h<3;h++)r[l*4+h]=Math.min(255,c);r[l*4+3]=255}let a=new Ir(r,i,i);a.colorSpace=yt,a.generateMipmaps=!0,a.minFilter=wi,a.magFilter=Yt,a.needsUpdate=!0;let o=(l,c,h,d,u)=>{lt(n,a,[0,0,1,1],l,c,0,h,d,2,2,u),n.children.at(-1).userData.disposeTexture=!0};if(e===2){o(0,.422,21.94,14.38,"#ca704b");for(let l of[-1,1])o(7.9*l,.441,4.32,4.26,"#43626c")}else o(0,.424,21.94,14.38,"#5699a7"),o(0,.444,18,9,"#eb976b")}var gn,ri,za,H_,nm,id,en,Vr,rm,Vl,nd,sd,lm=Nt(()=>{El();Wu();Uf();ju();Ns();Ki();Aa();Ns();Zf();im();gn=(n,e,t)=>Math.max(e,Math.min(t,n)),ri=(n,e,t)=>n+(e-n)*t,za=O,H_=new Te,nm=new za,id=new za,en=(n,e,t)=>gn((n-e)/(t-e),0,1),Vr=n=>n*n*(3-2*n),rm=n=>1-(1-n)**3,Vl=new de,nd=new Map;sd=class{constructor(e,t){this.el=e,this.events=t;let i=document.createElement("canvas");i.ariaLabel="\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0441\u043E \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.",i.tabIndex=0;try{let s=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)throw Error();let a=new Zo({canvas:i,context:s,alpha:!0,antialias:!0});a.shadowMap.enabled=!0,a.shadowMap.type=Bp,this.renderer=a}catch{this.renderer=new zl(document.createElement("canvas"))}let r=this.renderer.domElement;r.tabIndex=0,r.setAttribute("aria-label",i.ariaLabel),this.el.replaceChildren(r),this.world=new Jo,this.ortho=new Qn(-1,1,1,-1,.1,900),this.eye=new qt(73,1,.05,1100),this.key=new Ma("#fff0d6",2.24),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.normalBias=.018,this.key.shadow.bias=-15e-5,this.key.shadow.radius=3,this.fill=new Ma("#ffe3bc",.85),this.fill.position.set(1,.5,-1),this.hemi=new cl("#fffdf3","#ecc4a9",1.68),this.world.add(this.hemi,this.key,this.key.target,this.fill),this.ray=new hl,this.pointers=new Map,this.keys=new Set,this.path=[],this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.tick=this.tick.bind(this),this.bind()}hide(){var e;(e=this.clip)==null||e.destroy(),this.clip=null,this.el.classList.remove("preparingFilm"),this.film=null,this.time=0,this.paused=!1,this.waitImages=null,this.shown=!1,this.pointers.clear(),this.drag=null,this.stopWalk(),this.flat=null,this.lastFrame=0,this.el.classList.remove("dragging"),cancelAnimationFrame(this.raf),this.raf=0,this.el.style.opacity="",this.root&&(sm(this.root),this.root=null)}show(e){var N,E;let t=this.mode,i=null;if(this.shown&&!this.reduced&&t==="tower"&&e.view==="floor"&&this.model){let b=e.f-1,U=this.model.levels.filter((I,G)=>G!==b);for(let I of U)I.removeFromParent(),I.userData.dy=I.position.y-b*Ze;i={rows:U,pitch:this.pitch,yaw:this.yaw,y:this.model.h*.5-b*Ze,span:this.ortho.top-this.ortho.bottom}}this.hide(),this.shown=!0,this.opts=e,this.slice=i;let{view:r,b:s,place:a,f:o,home:l,anchor:c,play:h,room:d,phase:u,deck:p,zone:f}=e,m=t===r&&(r==="build"||r==="estate"&&a===1&&this.lastPlace===1)?[this.aimYaw,this.aimPitch,this.mag]:null;this.lastPlace=a,this.closed=!1,this.cover=0,this.pieces=[],this.mode=r,this.select=0,this.hits=[],this.items=[],this.anchor=c,this.root=Re(this.world),this.model=null,this.duration=0,this.camera=this.ortho,this.ortho.userData.movie=r==="film";let v=()=>this.draw();this.el.style.cursor="grab",this.renderer.domElement.setAttribute("aria-label","\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.");let g=b=>rd(b,v),_=r==="build"||r==="estate"&&a===0?{atlas:g("siteatlas"),builder:b=>new it(b,g("workshop")),park:(b,U,I,G)=>Cl(b,U,I,G,g("workshop"),0)}:null,y=["estate","build","film"].includes(r)?g("riva"):null,A=["estate","tower","build","sports","film"].includes(r)?g("windows"):null,T=["estate","tower","floor","build","film"].includes(r)?g("material"):null;if(this.eye.near=.045,this.renderer.shadowMap&&(this.renderer.shadowMap.enabled=!0),r==="film"){let b=g("siteatlas"),U=g("workshop"),I=[b,U];this.waitImages=this.renderer.isWebGLRenderer?I:null,this.loadedBy=performance.now()+3500;let G;this.film=(k,W)=>(G||(G=Pf(this.root,b,y,T,A,U),this.renderer.isWebGLRenderer&&am(this.root,b)),G(k,W)),this.light(88,0,15,0),this.key.intensity=2.81,this.hemi.intensity=1.58,this.hemi.color.set(14477823),this.hemi.groundColor.set(13015925),this.fill.intensity=.59,this.time=e.time||0,this.paused=!1,this.reference=0,this.maxTime=zs,this.quality=1,this.smoothing=0,this.refresh=17,this.changed=0,this.el.style.cursor="auto",this.renderer.domElement.setAttribute("aria-label","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park \u0432 3D"),this.clip=Yu(this),this.waitImages&&this.el.classList.add("preparingFilm")}else if(r==="sports"){let b=Re(this.root,0,-Ze*2,0);Ra(b,{levels:2,n:e.court},A,!1),Bv(this.root,e.court,g("siteatlas")),this.light(22,0,0,0),this.duration=760}else if(r==="build")this.pieces=_f(this.root,u,y,T,A,_),this.light(88,0,13,1),this.duration=1050;else if(r==="estate"){if(Pa(this.root,y,a,T,A,p,_),a===1&&(this.aimX=this.shift=Us[f-1]||0,this.nearZone=this.targetZone=f?1:0,Us.forEach((b,U)=>this.hit(U+1,b,1,0,31,3,44))),a===-1){for(let b of vt)this.hit(b.n,b.x,4.6+b.levels*Ze*.5,b.z,24,b.levels*Ze,18);this.hit(4,26,2,20,19,5,11),this.hit(5,47,1.7,17,8,3.8,11)}this.light(70,0,14,2),this.duration=820}else if(r==="tower"){this.model=vf(this.root,s,A,T);let b=this.model.h;for(let U=0;U<this.model.levels.length;U++)this.hit(U+1,0,(U+.5)*Ze,0,24,Ze,18.3);this.light(36,0,b/2,0),h&&(this.duration=3400)}else if(r==="floor"){if(i)for(let b of i.rows)this.root.add(b);this.items=gf(this.root,s,o,T,g),ir.forEach((b,U)=>this.hit(U+1,b.x,.59,b.z,b.w,1.64,b.d)),this.light(19,0,0,0),this.duration=i?1120:520}else if(r==="home"||r==="walk"){let b=r==="walk";this.flat=em(this.root,l,U=>rd(U,v,!0),!b),this.stop=b?d:0,b&&(this.camera=this.eye,(E=(N=this.events).rooms)==null||E.call(N,this.flat.stops)),this.duration=b?380:720}else if(r==="tour"){this.camera=this.eye;let b=rd(d?"bed":"living",v),U=new Zi(500,64,40);U.scale(-1,1,1),U.rotateY(-Math.PI/2);let I=new ut(U,new Yi({map:b}));I.userData.local=!0,I.userData.panorama=!0,this.root.add(I),this.duration=520}this.ortho.userData.detailed=["sports","build"].includes(r)||r==="estate"&&a!==1,this.ortho.userData.detailed&&this.renderer.isWebGLRenderer&&am(this.root,_==null?void 0:_.atlas),this.root.traverse(b=>{b.isMesh&&(b.frustumCulled=!1)});let L=new ut(new Ct(1,1,1),new Yi({color:"#ffd798",transparent:!0,opacity:.43,depthWrite:!1,side:Ji}));L.userData.local=!0,L.visible=!1,L.renderOrder=10,this.root.add(L),this.hilite=L,this.started=performance.now(),this.reset(!1),m&&(this.yaw=this.aimYaw=m[0],this.pitch=this.aimPitch=m[1],this.mag=this.aimZoom=m[2],r==="estate"&&(this.duration=340)),this.resize(),this.reduced&&(this.duration=0)}hit(e,t,i,r,s,a,o){let l=new za(t,i,r),c=new za(s,a,o);this.hits.push({n:e,center:l,size:c,box:new ui().setFromCenterAndSize(l,c)})}light(e,t,i,r){this.hemi.color.set(16776691),this.hemi.groundColor.set(15516841),this.fill.intensity=.85,this.key.target.position.set(t,i,r),this.key.position.set(t-e*.69,i+e*1.35,r+e*.82);let s=this.key.shadow.camera;Object.assign(s,{left:-e,right:e,top:e,bottom:-e,near:.1,far:e*4}),s.updateProjectionMatrix(),this.key.shadow.normalBias=e*.0016,this.key.shadow.needsUpdate=!0,this.hemi.intensity=this.mode==="tower"?2.05:1.75,this.key.intensity=this.mode==="tower"?1.91:2.05}resize(){if(!this.shown)return;this.w=this.el.clientWidth||innerWidth,this.h=this.el.clientHeight||innerHeight,this.clip&&this.clip.portrait!==this.w<this.h&&(this.clip.destroy(),this.clip=Yu(this),this.clip&&this.clip.seek(this.time,this.paused)),this.aspect=this.w/this.h,this.mobile=this.w<=760&&!(this.aspect>1&&this.h<=540);let e=Math.min(window.devicePixelRatio||1,2,2170/Math.max(this.w,this.h));this.baseRatio=e,this.renderer.setPixelRatio(this.baseRatio),this.renderer.setSize(this.w,this.h),this.draw()}reset(e=!0){if(!this.shown)return;if(this.mode==="walk")return this.goRoom(this.stop,e);let t={film:[0,0],sports:[.34,.83],build:[.36,.51],estate:[[.32,.37],[-.35,.49],[.14,1.02],[-.57,.32]][this.opts.place+1],tower:[this.closed?.71:.38,.145],floor:[.12,1.125],home:[-.42,.999],tour:[-.18,-.07]}[this.mode];this.aimYaw=t[0],this.aimPitch=t[1],this.aimZoom=1,!e||this.reduced?(this.yaw=this.aimYaw,this.pitch=this.aimPitch,this.mag=1):this.yaw=this.aimYaw+Math.atan2(Math.sin(this.yaw-this.aimYaw),Math.cos(this.yaw-this.aimYaw)),this.draw()}zoom(e){let t=this.mode==="tour"?2.1:this.mode==="estate"?3.1:2.5;this.aimZoom=gn(this.aimZoom*1.21**e,.65,t),this.draw()}rotate(e,t){if(this.mode==="film")return;let[i,r]={sports:[.19,1.56],tower:[-.13,.59],floor:[.46,1.56],home:[.32,1.56],estate:[.09,1.47],build:[.14,1.5],tour:[-1.22,1.22],walk:[-1.34,1.28]}[this.mode];this.aimYaw+=e,this.aimPitch=gn(this.aimPitch+t,i,r),this.draw()}garageZone(e){this.aimX=Us[e-1]||0,this.targetZone=e?1:0,this.aimZoom=1,this.highlight(0),this.draw()}facade(e){this.closed=e,this.aimYaw=e?.71:.38,this.aimPitch=.145,this.aimZoom=1,this.duration=0,this.draw()}finishOpening(){this.mode!=="tower"||!this.shown||(this.duration=0,this.draw())}filmTime(e,t=!1){var i;this.film&&(this.time=gn(e,0,this.maxTime-.015),this.paused=t,this.reference=0,(i=this.clip)==null||i.seek(this.time,t),this.draw())}stopWalk(){this.keys.clear(),this.path=[]}goRoom(e,t=!0){var r,s,a;if(this.mode!=="walk"||!((r=this.flat)!=null&&r.stops[e]))return;let i=this.flat.stops[e];this.stopWalk(),this.stop=e,this.pos={x:i.x,z:i.z},this.yaw=this.aimYaw=i.yaw,this.pitch=this.aimPitch=i.pitch,this.mag=this.aimZoom=1,t&&!this.reduced&&(this.started=performance.now(),this.duration=220),(a=(s=this.events).room)==null||a.call(s,e),this.draw()}tapToWalk(e,t){Vl.set(e/this.w*2-1,-(t/this.h)*2+1),this.ray.setFromCamera(Vl,this.eye);let i=this.ray.intersectObject(this.root.children[0],!1)[0];if(!i||i.point.y>.32)return;let r={x:i.point.x,z:i.point.z};Vs(this.flat,r.x,r.z)&&(this.path=tm(this.flat,this.pos,r),this.reduced&&this.path.length&&(this.pos=r,this.path=[],this.trackRoom()),this.draw())}trackRoom(){var l,c;let{stops:e,B:t,X:i,W:r}=this.flat,{x:s,z:a}=this.pos,o=a>2.6&&s<i?2+Math.floor(s/t):s<2.66?e.length-2:a<2.6&&s<r-2.59?e.length-1:a<3.12?1:0;o!==this.stop&&(this.stop=o,(c=(l=this.events).room)==null||c.call(l,o))}walkKey(e,t){return!this.shown||this.mode!=="walk"||!["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown"].includes(e)?!1:(t?(this.keys.add(e),this.path=[],this.draw()):this.keys.delete(e),!0)}step(e){let t=r=>Number(this.keys.has(r)),i=this.pos;if(this.keys.size){let r=t("KeyW")+t("ArrowUp")-t("KeyS")-t("ArrowDown"),s=t("KeyD")-t("KeyA"),a=e*1.95/Math.max(1,Math.hypot(r,s)),o=(Math.sin(this.yaw)*r+Math.cos(this.yaw)*s)*a,l=(-Math.cos(this.yaw)*r+Math.sin(this.yaw)*s)*a,c=Math.max(1,Math.ceil(a/.05));for(let h=0;h<c;h++)Vs(this.flat,i.x+o/c,i.z)&&(i.x+=o/c),Vs(this.flat,i.x,i.z+l/c)&&(i.z+=l/c)}else if(this.path.length){let r=this.path[0],s=r.x-i.x,a=r.z-i.z,o=Math.hypot(s,a),l=e*2.7;o<=l?(i.x=r.x,i.z=r.z,this.path.shift()):(i.x+=s*l/o,i.z+=a*l/o)}else return!1;return this.trackRoom(),!!(this.path.length||this.keys.size)}draw(){this.shown&&!this.raf&&(this.raf=requestAnimationFrame(this.tick))}tick(e){var a;if(this.raf=0,!this.shown)return;if(this.mode==="film"){if(this.clip){this.clip.frame();return}if(this.waitImages){if(e<this.loadedBy&&this.waitImages.some(o=>{var l;return!((l=o.image)!=null&&l.width)})){this.draw();return}this.waitImages=null}if(!this.paused){if(this.reference){let o=e-this.reference;this.time+=Math.max(0,o)/1e3,this.renderer.isWebGLRenderer&&o<80&&o>1&&(this.smoothing=this.smoothing*.92+o*.08,o>6.5&&(this.refresh=Math.min(o,this.refresh)),this.smoothing>Math.max(10.3,1.24*this.refresh)&&this.quality>.86&&e-this.changed>950&&(this.quality-=.065,this.renderer.setPixelRatio(this.baseRatio*this.quality),this.changed=e))}this.reference=e}if(this.time>=this.maxTime){this.events.finish();return}this.layout(1),this.renderer.render(this.world,this.camera,!this.paused),(a=this.el)==null||a.classList.remove("preparingFilm"),this.events.frame(this.time),this.paused||this.draw();return}let t=this.duration?gn((e-this.started)/this.duration,0,1):1,i=t<1,r=gn((e-this.lastFrame)*.001,.005,.075);this.lastFrame=e,this.mode==="walk"&&this.step(r)&&(i=!0);for(let[o,l]of[["yaw","aimYaw"],["pitch","aimPitch"],["mag","aimZoom"]]){let c=this[l]-this[o];this.reduced||Math.abs(c)<8e-4?this[o]=this[l]:(this[o]+=c*(1-Math.pow(this.drag?.54:.77,r*60)),i=!0)}let s=(o,l)=>{let c=l-this[o];this.reduced||Math.abs(c)<.002?this[o]=l:(this[o]+=c*(1-Math.pow(.865,r*60)),i=!0)};this.mode==="estate"&&this.opts.place===1&&(s("shift",this.aimX),s("nearZone",this.targetZone)),this.mode==="tower"&&s("cover",this.closed?1:0),this.layout(t),this.renderer.render(this.world,this.camera,i),i&&this.draw()}layout(e){let{b:t,place:i,home:r}=this.opts,s=this.aspect,a=this.mobile,o=s<1,l=rm(e),c=this.pitch,h=this.yaw,d,u=.5,p=.5,f=new za,x=1,m=this.camera;if(this.mode==="walk"){let{x:v,z:g}=this.pos;m.aspect=this.aspect,m.fov=gn((o?83:67)/this.mag,32,99),m.updateProjectionMatrix(),m.position.set(v,1.48,g),m.lookAt(v+Math.sin(h)*Math.cos(c),1.48+Math.sin(c),g-Math.cos(h)*Math.cos(c)),m.updateMatrixWorld(!0),this.el.style.opacity=String(.4+.6*l);return}if(this.mode==="tour"){m.aspect=this.aspect,m.fov=gn((o?85:71)/this.mag,33,106),m.updateProjectionMatrix(),m.position.set(0,0,0),h+=.18*(l-1),m.lookAt(Math.sin(h)*Math.cos(c),Math.sin(c),-Math.cos(h)*Math.cos(c)),m.updateMatrixWorld(),this.el.style.opacity=String(l);return}if(this.mode==="film"){let v=this.film(this.time,s);({yaw:h,pitch:c,span:d,px:u,py:p}=v),f.set(v.tx,v.ty,v.tz);let g=m.userData.focus=this.time<6.56?1:this.time<10.9?2:3;m.userData.look=v;let _=g===1?Math.max(1.25,d*.74):g===2?Math.max(12,d*1.14):86,y=this.key.shadow.camera;this.key.target.position.copy(f),this.key.position.set(_*1.31,_*1.26,_*.57).add(f),Object.assign(y,{left:-_,right:_,top:_,bottom:-_,near:.01,far:_*4}),y.updateProjectionMatrix(),this.key.shadow.normalBias=_*.0012,this.key.shadow.bias=-15e-5,this.key.shadow.needsUpdate=!0}else if(this.mode==="sports")f.y=-.95,p=a?.397:.448,d=Math.max(a?37:30,34/s)+(1-l)*6,x=l,h+=(l-1)*.41;else if(this.mode==="tower"){let{levels:v,wings:g,h:_}=this.model;f.y=_/2,u=a?.5:.49,p=a?.397:.499,d=Math.max((_+5)/(a?.507:.727),(a?33/.9:32/.51)/s);let y=Vr(en(e,0,.39)),A=Vr(en(e,.52,1)),T=Vr(en(e,.56,.98))*(1-this.cover);this.anchor&&e<1&&(u=ri(this.anchor[0],u,y),p=ri(this.anchor[1],p,y),d=ri(_/this.anchor[2],d,y),x=Vr(en(e,0,.23)));let L=y*(1-A);d*=1-L*(a?.21:.255)-this.cover*.045,h=ri(.055,h,y)+L*.389,c=ri(.012,c,y)+L*.063,u-=a?0:L*.043;for(let N=0;N<2;N++){let E=N?1:-1,b=g[N];b.visible=T<.998,b.position.x=E*(6+T*12.7),b.position.z=9.05+Math.sin(T*Math.PI)*4-T*9,b.rotation.y=E*T*Math.PI*.56,b.scale.x=1-Vr(en(T,.68,1))*.994}}else if(this.mode==="build"){let g=this.opts.phase<2;f.set(0,g?0:20,6),u=a?.5:.626,p=a?.359:.473,d=Math.max((g?76:102)/(a?.58:.84),(a?149:226)/s);let _=this.pieces.length;this.pieces.forEach((y,A)=>{let T=en(e,.57*A/_,.43+.57*A/_);y.scale.y=.002+.998*rm(T),y.visible=T>0}),x=en(e,0,.24)}else if(this.mode==="estate")d=Math.max(97,130/s),p=a?.44:.495,f.set(0,21,6),i===0&&(f.set(25.5,2.08,19.5),d=Math.max(17,27/s),p=.43),i===1&&(f.set(this.shift,1.1,0),p=a?.401:.45,u=.5,d=ri(Math.max(85,139/s),Math.max(65,49/s),this.nearZone),a&&(d=Math.max(d,83)),c=Math.max(.09,c-this.nearZone*.235)),i===2&&(f.set(0,6.6,30),d=Math.max(29,48/s)),e<1&&(d*=1+(1-l)*.16,h-=(1-l)*.27,x=l);else if(this.mode==="floor"){f.y=.22,u=a?.5:.512,p=a?.464:.48;let v=Math.abs(Math.cos(h)),g=Math.abs(Math.sin(h));if(d=Math.max((24*v+18*g+1)/(a?.92:.65)/s,((18*v+24*g)*Math.sin(c)+3)/(a?.47:.68)),this.slice){let _=this.slice,y=Vr(en(e,.08,1)),A=75*Vr(en(e,.01,.77));for(let T of _.rows){let L=T.userData.dy;T.position.y=L+Math.sign(L)*A}if(e>.7){for(let T of _.rows)sm(T);_.rows.length=0}f.y=ri(_.y,f.y,y),c=ri(_.pitch,c,y),h=ri(_.yaw,h,y),u=ri(a?.5:.49,u,y),p=ri(a?.397:.499,p,y),d=ri(_.span,d,y)}else c=ri(.9,c,l),h+=.18*(1-l),d*=1+(1-l)*.08,x=en(e,0,.25)}else{let v=Math.abs(Math.cos(h)),g=Math.abs(Math.sin(h));f.y=.59,u=a?.5:.568,p=a?.419:.464,d=Math.max((r.w*v+r.d*g+.3)/(a?.93:.643)/s,((r.d*v+r.w*g)*Math.sin(c)+2.4)/(a?.455:.691)),c=ri(1.38,c,l),h+=.31*(1-l),d*=1+(1-l)*.25,x=en(e,0,.23)}if(this.el.style.opacity=String(x),this.mode!=="film"&&(d/=this.mag),m.userData.detailed&&(m.userData.look={tx:f.x,ty:f.y,tz:f.z,span:d},m.userData.focus=this.mode==="sports"||this.mode==="estate"&&i>=0?2:3),m.position.set(Math.sin(h)*Math.cos(c),Math.sin(c),Math.cos(h)*Math.cos(c)).multiplyScalar(260).add(f),m.lookAt(f),Object.assign(m,{left:-d*s*u,right:d*s*(1-u),top:d*p,bottom:-d*(1-p)}),m.updateProjectionMatrix(),m.updateMatrixWorld(!0),this.mode!=="film"){if(this.root.updateMatrixWorld(!0),this.mode==="estate"&&i===1&&this.nearZone<.03&&Us.forEach((v,g)=>this.pin(g+1,v,3.8,-13)),this.mode==="estate"&&i===-1)for(let v of vt)this.pin(v.n,v.x,5+v.levels*Ze*.69,v.z+1);this.mode==="floor"&&ir.forEach((v,g)=>this.pin(g+1,v.x,.72,v.z))}}pin(e,t,i,r){id.set(t,i,r).project(this.camera),this.events.pinPosition(e,(id.x+1)*this.w*.5,(1-id.y)*this.h*.5)}pick(e,t){if(!this.hits.length||!this.shown)return 0;Vl.set(e/this.w*2-1,-(t/this.h)*2+1),this.ray.setFromCamera(Vl,this.camera);let i=1/0,r=0;for(let s of this.hits)if(this.ray.ray.intersectBox(s.box,nm)){let a=nm.distanceToSquared(this.ray.ray.origin);a<i&&(i=a,r=s.n)}return r}highlight(e){if(!this.shown||e===this.select)return;this.select=e;let t=this.hits.find(i=>i.n===e);this.hilite.visible=!!t,t&&(this.hilite.position.copy(t.center),this.hilite.scale.copy(t.size).addScalar(this.mode==="tower"?.16:.26),this.hilite.material.opacity=this.mode==="tower"?.5:.235),this.draw()}bind(){let e=this.el,t=()=>{let[s,a]=[...this.pointers.values()];return Math.hypot(s[0]-a[0],s[1]-a[1])},i=()=>{this.highlight(0),this.events.hover(0),e.style.cursor="grab"};e.addEventListener("pointerdown",s=>{!this.shown||this.mode==="film"||s.button!==0||(e.setPointerCapture(s.pointerId),this.pointers.set(s.pointerId,[s.clientX,s.clientY]),this.pointers.size===1?this.drag={x:s.clientX,y:s.clientY,moved:!1}:(this.drag.moved=!0,this.drag.span=t(),this.drag.mag=this.mag),e.classList.add("dragging"))}),e.addEventListener("pointermove",s=>{if(!this.shown)return;let a=s.clientX,o=s.clientY;if(!this.pointers.has(s.pointerId)){if(s.pointerType==="touch")return;let d=this.pick(a,o);this.highlight(d),this.events.hover(d,a,o),e.style.cursor=d?"pointer":"grab";return}this.pointers.set(s.pointerId,[a,o]);let l=this.drag;if(this.pointers.size>=2){this.aimZoom=gn(l.mag*t()/l.span,.7,2.4),this.draw();return}if(!l||l.span)return;let c=a-l.x,h=o-l.y;if(Math.abs(c)+Math.abs(h)>4||l.moved){l.moved||i(),l.moved=!0,e.style.cursor="grabbing",l.x=a,l.y=o;let d=(this.mode==="tour"||this.mode==="walk"?2.12/this.mag:4.7)/Math.max(500,Math.min(this.w,this.h));this.rotate(-c*d,h*d*.72)}});let r=s=>{if(this.pointers.delete(s.pointerId),!this.drag||this.pointers.size)return;let a=this.drag.moved;if(this.drag=null,e.classList.remove("dragging"),i(),a||s.type!=="pointerup")return;if(this.mode==="walk")return this.tapToWalk(s.clientX,s.clientY);let o=this.pick(s.clientX,s.clientY);if(o){if(this.mode==="estate"&&this.opts.place===1)return this.events.click("zone:"+o);this.mode==="estate"&&this.events.click(o<4?"tower:"+o:"place:"+(o-4)),this.mode==="tower"?this.events.click("floor:"+o):this.mode==="floor"&&this.events.click("home:"+pn(this.opts.b,this.opts.f,o-1).num)}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",()=>{this.drag||i()}),e.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(gn(-s.deltaY*.008,-1.3,1.3))},{passive:!1})}}});var cm,hm,um,dm=Nt(()=>{cm=`#version 300 es
precision highp float;
out vec2 vUv;
void main(){
  vUv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(2.*vUv-1.,0.,1.);
}`,hm=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform float uTime;
uniform vec2 uDrift;
// #pragma glslify: cnoise3 = require(glsl-noise/classic/3d) 

// noise source from https://github.com/hughsk/glsl-noise/blob/master/periodic/3d.glsl

vec3 mod289(vec3 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x)
{
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x)
{
  return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

vec3 fade(vec3 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}

float cnoise(vec3 P)
{
  vec3 Pi0 = floor(P); // Integer part for indexing
  vec3 Pi1 = Pi0 + vec3(1.0); // Integer part + 1
  Pi0 = mod289(Pi0);
  Pi1 = mod289(Pi1);
  vec3 Pf0 = fract(P); // Fractional part for interpolation
  vec3 Pf1 = Pf0 - vec3(1.0); // Fractional part - 1.0
  vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
  vec4 iy = vec4(Pi0.yy, Pi1.yy);
  vec4 iz0 = Pi0.zzzz;
  vec4 iz1 = Pi1.zzzz;

  vec4 ixy = permute(permute(ix) + iy);
  vec4 ixy0 = permute(ixy + iz0);
  vec4 ixy1 = permute(ixy + iz1);

  vec4 gx0 = ixy0 * (1.0 / 7.0);
  vec4 gy0 = fract(floor(gx0) * (1.0 / 7.0)) - 0.5;
  gx0 = fract(gx0);
  vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
  vec4 sz0 = step(gz0, vec4(0.0));
  gx0 -= sz0 * (step(0.0, gx0) - 0.5);
  gy0 -= sz0 * (step(0.0, gy0) - 0.5);

  vec4 gx1 = ixy1 * (1.0 / 7.0);
  vec4 gy1 = fract(floor(gx1) * (1.0 / 7.0)) - 0.5;
  gx1 = fract(gx1);
  vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
  vec4 sz1 = step(gz1, vec4(0.0));
  gx1 -= sz1 * (step(0.0, gx1) - 0.5);
  gy1 -= sz1 * (step(0.0, gy1) - 0.5);

  vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
  vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
  vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
  vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
  vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
  vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
  vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
  vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

  vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
  g000 *= norm0.x;
  g010 *= norm0.y;
  g100 *= norm0.z;
  g110 *= norm0.w;
  vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
  g001 *= norm1.x;
  g011 *= norm1.y;
  g101 *= norm1.z;
  g111 *= norm1.w;

  float n000 = dot(g000, Pf0);
  float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
  float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
  float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
  float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
  float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
  float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
  float n111 = dot(g111, Pf1);

  vec3 fade_xyz = fade(Pf0);
  vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
  vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
  float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
  return 2.2 * n_xyz;
}


// ShaderGradient defaults/plane, projected into a small orthographic texture.
// Folded champagne, graphite and smoky bronze bands follow the light.
void main(){
  vec2 p=vUv-.5;
  float t=uTime*.061;
  vec3 position=vec3(6.*p.x+1.4*p.y,3.8*p.y,0.);
  vec3 noisePos=.43*position*1.14+vec3(uDrift*.24,0.);
  float distortion=.75*cnoise(noisePos+t);
  vec3 vPos=position+vec3(0.,0.,distortion*1.34);
  vec3 color1=vec3(.098,.135,.152), color2=vec3(.273,.179,.137),color3=vec3(.886,.704,.476);
  float curve=p.y+.58*p.x+.47*vPos.z+.10*sin(p.x*6.+t*2.);
  float ridge=exp(-abs(curve)*6.);
  float wave=smoothstep(-.54,.59,vPos.z+.27*p.y);
  vPos.z=.085+.33*wave+.285*ridge;
  vec3 col=mix(mix(color1,color2,smoothstep(-3.,3.,vPos.x)),color3,vPos.z);
  col+=vec3(.132,.12,.099)*exp(-abs(curve+.098)*27.);
  col*=1.-.39*smoothstep(.22,.80,length(p));
  fragColor=vec4(col,1.);
}`,um=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;


// Riva Park: a distance field for the three towers replaces the uploaded logo.
// The narrow gaps between the facets stay transparent at all pixel densities.
float tower(vec2 p,float x,float h){
  p.x-=x;
  float slope=p.y-h+.48*p.x;
  float wall=min(min(p.x,13.-p.x),min(46.-p.y,slope));
  float reveal=max(abs(p.x-5.)-.8,4.-slope);
  return min(wall,reveal);
}
float contour(vec2 q){
  vec2 p=q*vec2(52.,50.);
  float d=max(tower(p,2.,18.),max(tower(p,19.5,9.),tower(p,37.,20.)));
  return clamp(1.-smoothstep(-.4,.42,d)*(.44+.56*smoothstep(0.,3.2,d)),0.,1.);
}
uniform float u_time;
uniform float u_ratio;
uniform float u_img_ratio;
uniform float u_patternScale;
uniform float u_refraction;
uniform float u_edge;
uniform float u_patternBlur;
uniform float u_liquid;


#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846


vec3 mod289(vec3 x) { return x - floor(x * (1. / 289.)) * 289.; }
vec2 mod289(vec2 x) { return x - floor(x * (1. / 289.)) * 289.; }
vec3 permute(vec3 x) { return mod289(((x*34.)+1.)*x); }
float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1., 0.) : vec2(0., 1.);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0., i1.y, 1.)) + i.x + vec3(0., i1.x, 1.));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.);
    m = m*m;
    m = m*m;
    vec3 x = 2. * fract(p * C.www) - 1.;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130. * dot(m, g);
}

vec2 get_img_uv() {
    vec2 img_uv = vUv;
    img_uv -= .5;
    if (u_ratio > u_img_ratio) {
        img_uv.x = img_uv.x * u_ratio / u_img_ratio;
    } else {
        img_uv.y = img_uv.y * u_img_ratio / u_ratio;
    }
    float scale_factor = 1.;
    img_uv *= scale_factor;
    img_uv += .5;

    img_uv.y = 1. - img_uv.y;

    return img_uv;
}
vec2 rotate(vec2 uv, float th) {
    return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
float get_color_channel(float c1, float c2, float stripe_p, vec3 w, float extra_blur, float b) {
    float ch = c2;
    float border = 0.;
    float blur = u_patternBlur + extra_blur;

    ch = mix(ch, c1, smoothstep(.0, blur, stripe_p));

    border = w[0];
    ch = mix(ch, c2, smoothstep(border - blur, border + blur, stripe_p));

    b = smoothstep(.2, .8, b);
    border = w[0] + .4 * (1. - b) * w[1];
    ch = mix(ch, c1, smoothstep(border - blur, border + blur, stripe_p));

    border = w[0] + .5 * (1. - b) * w[1];
    ch = mix(ch, c2, smoothstep(border - blur, border + blur, stripe_p));

    border = w[0] + w[1];
    ch = mix(ch, c1, smoothstep(border - blur, border + blur, stripe_p));

    float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
    float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
    ch = mix(ch, gradient, smoothstep(border - blur, border + blur, stripe_p));

    return ch;
}

float get_img_frame_alpha(vec2 uv, float img_frame_width) {
    float img_frame_alpha = smoothstep(0., img_frame_width, uv.x) * smoothstep(1., 1. - img_frame_width, uv.x);
    img_frame_alpha *= smoothstep(0., img_frame_width, uv.y) * smoothstep(1., 1. - img_frame_width, uv.y);
    return img_frame_alpha;
}

void main() {
    vec2 uv = vUv;
    uv.y = 1. - uv.y;
    uv.x *= u_ratio;

    float diagonal = uv.x - uv.y;

    float t = .001 * u_time;

    vec2 img_uv = get_img_uv();
    vec4 img = vec4(contour(img_uv));

    vec3 color = vec3(0.);
    float opacity = 1.;

    vec3 color1 = vec3(1.,.992,.934);
    vec3 color2 = vec3(.62,.385,.17);

    float edge = img.r;


    vec2 grad_uv = uv;
    grad_uv -= .5;

    float dist = length(grad_uv + vec2(0., .2 * diagonal));

    grad_uv = rotate(grad_uv, (.25 - .2 * diagonal) * PI);

    float bulge = pow(1.8 * dist, 1.2);
    bulge = 1. - bulge;
    bulge *= pow(uv.y, .3);


    float cycle_width = u_patternScale;
    float thin_strip_1_ratio = .12 / cycle_width * (1. - .4 * bulge);
    float thin_strip_2_ratio = .07 / cycle_width * (1. + .4 * bulge);
    float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

    float thin_strip_1_width = cycle_width * thin_strip_1_ratio;
    float thin_strip_2_width = cycle_width * thin_strip_2_ratio;

    opacity = 1. - smoothstep(.9 - .5 * u_edge, 1. - .5 * u_edge, edge);
    opacity *= get_img_frame_alpha(img_uv, 0.01);


    float noise = snoise(uv - t);

    edge += (1. - edge) * u_liquid * noise;

    float refr = 0.;
    refr += (1. - bulge);
    refr = clamp(refr, 0., 1.);

    float dir = grad_uv.x;


    dir += diagonal;

    dir -= 2. * noise * diagonal * (smoothstep(0., 1., edge) * smoothstep(1., 0., edge));

    bulge *= clamp(pow(uv.y, .1), .3, 1.);
    dir *= (.1 + (1.1 - edge) * bulge);

    dir *= smoothstep(1., .7, edge);

    dir += .18 * (smoothstep(.1, .2, uv.y) * smoothstep(.4, .2, uv.y));
    dir += .03 * (smoothstep(.1, .2, 1. - uv.y) * smoothstep(.4, .2, 1. - uv.y));

    dir *= (.5 + .5 * pow(uv.y, 2.));

    dir *= cycle_width;

    dir -= t;

    float refr_r = refr;
    refr_r += .03 * bulge * noise;
    float refr_b = 1.3 * refr;

    refr_r += 5. * (smoothstep(-.1, .2, uv.y) * smoothstep(.5, .1, uv.y)) * (smoothstep(.4, .6, bulge) * smoothstep(1., .4, bulge));
    refr_r -= diagonal;

    refr_b += (smoothstep(0., .4, uv.y) * smoothstep(.8, .1, uv.y)) * (smoothstep(.4, .6, bulge) * smoothstep(.8, .4, bulge));
    refr_b -= .2 * edge;

    refr_r *= u_refraction;
    refr_b *= u_refraction;

    vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
    w[1] -= .02 * smoothstep(.0, 1., edge + bulge);
    float stripe_r = mod(dir + refr_r, 1.);
    float r = get_color_channel(color1.r, color2.r, stripe_r, w, 0.02 + .03 * u_refraction * bulge, bulge);
    float stripe_g = mod(dir, 1.);
    float g = get_color_channel(color1.g, color2.g, stripe_g, w, 0.01 / (1. - diagonal), bulge);
    float stripe_b = mod(dir - refr_b, 1.);
    float b = get_color_channel(color1.b, color2.b, stripe_b, w, .01, bulge);

    color = vec3(r, g, b);

    color = mix(color, vec3(1.,.851,.574), .22); color *= opacity;

    fragColor = vec4(color, opacity);
}`});var jv={};function Vv(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return;let s=r.createImageData(n,e),a=s.data,o=n/2-t,l=e/2-t;for(let c=0,h=0;c<e;c++)for(let d=0;d<n;d++,h+=4){let u=d+.5-n/2,p=c+.5-e/2,f=Math.abs(u)-o,x=Math.abs(p)-l,m=Math.max(0,f),v=Math.max(0,x),g=Math.hypot(m,v),_=Math.max(0,t-g-Math.min(0,Math.max(f,x)));g||(m=+(f>=x),v=1-m),m*=Math.sign(u)/(g||1),v*=Math.sign(p)/(g||1);let y=Math.exp(-_*.176),A=Math.exp(-_*.83),T=Math.exp(-Math.max(n/2-Math.abs(u),e/2-Math.abs(p))*.25),L=8.75*y+4.4*A+3*T,N=Math.sin(25*_/Math.min(n,e))*A*1.25;a[h]=127.5-8*(m*L-v*N),a[h+1]=127.5-8*(v*L+m*N),a[h+2]=128,a[h+3]=255}return r.putImageData(s,0,0),i.toDataURL()}function Gv(){if(!window.ResizeObserver||!window.SVGFEImageElement)return;let n="http://www.w3.org/2000/svg";function e(d,u,p){let f=document.createElementNS(n,d);for(let[x,m]of Object.entries(u))f.setAttribute(x,m);return p.append(f),f}let t=e("svg",{width:0,height:0,"aria-hidden":!0,style:"position:absolute;pointer-events:none"},document.body),i=e("defs",{},t),r=0,s=new Map,a=new Set;function o(d){let u=d.offsetWidth,p=d.offsetHeight;if(!u||!p||u*p>155e3)return;let f=Math.min(u/2,p/2,parseFloat(getComputedStyle(d).borderTopLeftRadius)||22),x=[u,p,f].join("-");if(!s.has(x)){let v=Vv(u,p,f);if(!v)return;let g="riva-lens-"+r++,_=e("filter",{id:g,x:"0%",y:"0%",width:"100%",height:"100%","color-interpolation-filters":"sRGB"},i);e("feImage",{href:v,x:"0%",y:"0%",width:"100%",height:"100%",preserveAspectRatio:"none",result:"normals"},_),e("feDisplacementMap",{in:"SourceGraphic",in2:"normals",scale:"32",xChannelSelector:"R",yChannelSelector:"G"},_),s.set(x,_)}let m='url("#'+s.get(x).id+'")';d.style.setProperty("--lens",m),d.dataset.optic=x}let l=new ResizeObserver(d=>{for(let{target:u}of d)u.isConnected&&o(u);if(s.size>28){let u=new Set([...a].map(p=>p.dataset.optic));for(let[p,f]of s)u.has(p)||(f.remove(),s.delete(p))}}),c=()=>{for(let d of a)d.isConnected||(l.unobserve(d),a.delete(d));Nn.querySelectorAll(Hv).forEach(d=>{a.has(d)||(a.add(d),l.observe(d))})};c();let h=new MutationObserver(c);for(let d of["screen","bottom","tools","points"])h.observe(ka(d),{childList:!0,subtree:!0})}function ad(){if(!Nn.classList.contains("filmed")){Nn.classList.add("filmed");for(let[n,e,t]of[["metal","alloy",80],["gradient","silk",230]]){let i=ka(e),r=i.getContext("2d");if(!r)continue;let s=new Image;s.onload=()=>{var h;let a=s.naturalWidth/10,o=s.naturalHeight/6,l=0,c=()=>{if(clearTimeout(l),document.hidden||e==="silk"&&["walk","tour"].includes(Nn.dataset.view))return;let d=vn.matches?0:Math.floor(performance.now()/t)%118,u=d<60?d:118-d;r.clearRect(0,0,i.width,i.height),r.drawImage(s,u%10*a,Math.floor(u/10)*o,a,o,0,0,i.width,i.height),i.classList.add("ready"),vn.matches||(l=setTimeout(c,t))};document.addEventListener("visibilitychange",c),(h=vn.addEventListener)==null||h.call(vn,"change",c),new MutationObserver(c).observe(Nn,{attributes:!0,attributeFilter:["data-view"]}),c()},s.src="./"+n+"-frames.webp"}}}function Wv(){var E;let n=document.createElement("canvas");n.width=448,n.height=272;let e=n.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return ad();let t=ka("silk"),i=ka("alloy"),r=t.getContext("2d"),s=i.getContext("2d");if(!r||!s)return;function a(b,U){let I=e.createShader(b);if(e.shaderSource(I,U),e.compileShader(I),!e.getShaderParameter(I,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(I));return I}let o=a(e.VERTEX_SHADER,cm);function l(b,U){let I=a(e.FRAGMENT_SHADER,b),G=e.createProgram();if(e.attachShader(G,o),e.attachShader(G,I),e.linkProgram(G),!e.getProgramParameter(G,e.LINK_STATUS))throw Error(e.getProgramInfoLog(G));e.deleteShader(I),e.useProgram(G);for(let[k,W]of Object.entries(U))e.uniform1f(e.getUniformLocation(G,k),W);return G}let c=l(um,{u_ratio:1.04,u_img_ratio:1.04,u_patternScale:2.55,u_refraction:.021,u_edge:.09,u_patternBlur:.045,u_liquid:.22}),h=l(hm,{});e.deleteShader(o);let d=e.getUniformLocation(c,"u_time"),u=e.getUniformLocation(h,"uDrift"),p=e.getUniformLocation(h,"uTime"),f=0,x=0,m=0,v=0,g=0,_=0,y=0,A=0;function T(b){let{width:U,height:I}=b.canvas;e.viewport(0,0,U,I),e.drawArrays(e.TRIANGLES,0,3),b.clearRect(0,0,U,I),b.drawImage(n,0,n.height-I,U,I,0,0,U,I)}function L(b){if(document.hidden||e.isContextLost())return;vn.matches||(g+=Math.min(.11,(b-_)/1e3),m+=(f-m)*.092,v+=(x-v)*.092),_=b;let U=Nn.dataset.view,I=U==="tour"||U==="walk";I||(e.useProgram(h),e.uniform1f(p,g+6),e.uniform2f(u,m,v),T(r)),e.useProgram(c),e.uniform1f(d,600+g*206+m*115),T(s),Nn.classList.add("polished"),!vn.matches&&U!=="film"&&(A=setTimeout(()=>{y=requestAnimationFrame(L)},I||ka("panel").open?98:43))}function N(){clearTimeout(A),cancelAnimationFrame(y),document.hidden||(y=requestAnimationFrame(L))}window.addEventListener("pointermove",b=>{f=b.clientX/innerWidth-.5,x=b.clientY/innerHeight-.5},{passive:!0}),document.addEventListener("visibilitychange",N),(E=vn.addEventListener)==null||E.call(vn,"change",N),n.addEventListener("webglcontextlost",()=>{Nn.classList.remove("polished"),ad()}),new MutationObserver(N).observe(Nn,{attributes:!0,attributeFilter:["data-view"]}),N()}var Nn,vn,Hv,ka,pm=Nt(()=>{dm();Nn=document.querySelector("#app"),vn=matchMedia("(prefers-reduced-motion: reduce)"),Hv=".glass,.dock,.pin,.choose,.benefit,.level",ka=n=>document.getElementById(n);try{Gv()}catch{}try{Wv()}catch{ad()}});ju();Ls();var vv=["\u0412\u0441\u0435","\u041E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435","\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435","\u041C\u0430\u0433\u0430\u0437\u0438\u043D\u044B","\u041F\u0443\u043D\u043A\u0442\u044B \u0432\u044B\u0434\u0430\u0447\u0438","\u041E\u0442\u0434\u044B\u0445"],Lf=["","#426b5f","#9a5247","#8e5f2e","#5c558a","#53663a"],Oa=[[1,"\u0428\u043A\u043E\u043B\u0430 \u0443 \u043F\u0430\u0440\u043A\u0430",7,23,22,"\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0435 \u0438 \u0441\u0442\u0430\u0440\u0448\u0438\u0435 \u043A\u043B\u0430\u0441\u0441\u044B, \u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0437\u0430\u043B \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430. \u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043F\u0443\u0442\u044C \u0438\u0434\u0451\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u043A\u0432\u0435\u0440."],[1,"\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0448\u043A\u043E\u043B\u0430",11,47,10,"\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0448\u043A\u043E\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043E\u0442 \u0441\u0442\u0430\u0434\u0438\u043E\u043D\u0430. \u0412\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0438 \u043A\u043B\u0430\u0441\u0441\u044B \u0434\u043B\u044F \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u043F\u043E\u0441\u043B\u0435 \u0443\u0440\u043E\u043A\u043E\u0432."],[1,"\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434 \u0443 \u0441\u043A\u0432\u0435\u0440\u0430",4,31,53,"\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0438 \u043A\u0440\u044B\u0442\u044B\u0435 \u0432\u0435\u0440\u0430\u043D\u0434\u044B \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0432\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440. \u041F\u043E\u0434\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u043E\u0439 \u0430\u043B\u043B\u0435\u0438."],[1,"\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434 \u0443 \u0440\u0435\u043A\u0438",6,83,60,"\u042F\u0441\u0435\u043B\u044C\u043D\u044B\u0435 \u0438 \u0434\u043E\u0448\u043A\u043E\u043B\u044C\u043D\u044B\u0435 \u0433\u0440\u0443\u043F\u043F\u044B. \u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u0440\u043E\u043C\u0435\u043D\u0430\u0434\u0430, \u0440\u044F\u0434\u043E\u043C \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u043A\u043E\u043B\u044F\u0441\u043E\u043A."],[2,"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u0430\u044F \u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430",15,90,12,"\u0412 \u043C\u0435\u0434\u0438\u0446\u0438\u043D\u0441\u043A\u043E\u043C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0441\u0442\u0430\u0446\u0438\u043E\u043D\u0430\u0440 \u0438 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441. \u041F\u043E\u0434\u044A\u0435\u0437\u0434 \u0434\u043B\u044F \u043C\u0430\u0448\u0438\u043D \u0432\u044B\u043D\u0435\u0441\u0435\u043D \u043D\u0430 \u0432\u043D\u0435\u0448\u043D\u044E\u044E \u0443\u043B\u0438\u0446\u0443."],[2,"\u0420\u043E\u0434\u0434\u043E\u043C",13,73,18,"\u0423 \u0440\u043E\u0434\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u043E\u043C\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u044A\u0435\u0437\u0434 \u0441 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u0412 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u043C \u043A\u0440\u044B\u043B\u0435 \u0440\u0430\u0441\u043F\u043E\u043B\u0430\u0433\u0430\u0435\u0442\u0441\u044F \u0436\u0435\u043D\u0441\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0443\u043B\u044C\u0442\u0430\u0446\u0438\u044F."],[2,"\u0421\u0435\u043C\u0435\u0439\u043D\u0430\u044F \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u043D\u0438\u043A\u0430",8,69,41,"\u0412\u0437\u0440\u043E\u0441\u043B\u043E\u0435 \u0438 \u0434\u0435\u0442\u0441\u043A\u043E\u0435 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u044F \u0441 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0432\u0445\u043E\u0434\u0430\u043C\u0438, \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u044B \u043F\u0435\u0434\u0438\u0430\u0442\u0440\u0430 \u0438 \u0432\u0440\u0430\u0447\u0430 \u043E\u0431\u0449\u0435\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438."],[2,"\u0410\u043F\u0442\u0435\u043A\u0430",3,62,59,"\u0423\u0433\u043B\u043E\u0432\u043E\u0435 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438, \u0440\u044F\u0434\u043E\u043C \u0441 \u0432\u044B\u0445\u043E\u0434\u043E\u043C \u0438\u0437 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430."],[3,"\u0421\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442",5,46,42,"\u041C\u0430\u0433\u0430\u0437\u0438\u043D \u0434\u043B\u044F \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u043E\u043A\u0443\u043F\u043E\u043A \u0441 \u043E\u0442\u0434\u0435\u043B\u0430\u043C\u0438 \u0441\u0432\u0435\u0436\u0438\u0445 \u043E\u0432\u043E\u0449\u0435\u0439, \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u0431\u043B\u044E\u0434 \u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432 \u0434\u043B\u044F \u0434\u043E\u043C\u0430. \u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430."],[3,"\u041F\u0435\u043A\u0430\u0440\u043D\u044F \u0438 \u043A\u043E\u0444\u0435",2,36,73,"\u041A\u043E\u0444\u0435\u0439\u043D\u044F \u0441 \u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0439 \u0432\u044B\u043F\u0435\u0447\u043A\u043E\u0439 \u0438 \u043B\u0435\u0442\u043D\u0438\u043C\u0438 \u0441\u0442\u043E\u043B\u0438\u043A\u0430\u043C\u0438 \u043D\u0430 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439 \u0443 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0434\u043E\u043C\u0430."],[3,"\u0424\u0435\u0440\u043C\u0435\u0440\u0441\u043A\u0430\u044F \u043B\u0430\u0432\u043A\u0430",9,9,47,"\u0421\u0435\u0437\u043E\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u044B, \u043E\u0432\u043E\u0449\u0438 \u0438 \u043C\u043E\u043B\u043E\u0447\u043D\u044B\u0435 \u0442\u043E\u0432\u0430\u0440\u044B \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u043C \u0440\u044F\u0434\u0443 \u043D\u0430\u043F\u0440\u043E\u0442\u0438\u0432 \u043F\u0430\u0440\u043A\u0430."],[4,"Wildberries",4,20,63,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0441 \u043F\u0440\u0438\u043C\u0435\u0440\u043E\u0447\u043D\u044B\u043C\u0438. \u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043E\u043D \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432 \u0437\u0430\u043F\u0430\u0434\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430, \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u043E\u0440\u043E\u0436\u043A\u043E\u0439 \u043E\u0442 \u0441\u0430\u0434\u0430."],[4,"Ozon",3,50,59,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0443 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0430\u043B\u043B\u0435\u0438. \u0412\u0445\u043E\u0434 \u0441 \u0443\u043B\u0438\u0446\u044B, \u0431\u0435\u0437 \u043F\u0440\u043E\u0445\u043E\u0434\u0430 \u0447\u0435\u0440\u0435\u0437 \u0436\u0438\u043B\u043E\u0435 \u043B\u043E\u0431\u0431\u0438."],[4,"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0430\u0440\u043A\u0435\u0442",6,85,38,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0438 \u043F\u043E\u0441\u0442\u0430\u043C\u0430\u0442 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0432\u0445\u043E\u0434\u0430 \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E. \u0423\u0434\u043E\u0431\u043D\u043E \u0437\u0430\u0439\u0442\u0438 \u043F\u043E \u043F\u0443\u0442\u0438 \u043A \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439."],[5,"\u041F\u0430\u0440\u043A \u0438 \u0432\u0435\u043B\u043E\u0434\u043E\u0440\u043E\u0436\u043A\u0430",6,13,31,"\u0412\u0434\u043E\u043B\u044C \u0440\u043E\u0449\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430. \u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u043F\u0435\u0442\u043B\u044F \u0432\u0435\u0434\u0451\u0442 \u043A \u0434\u0435\u0442\u0441\u043A\u0438\u043C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u043C."],[5,"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0446\u0435\u043D\u0442\u0440",9,57,25,"\u0411\u0430\u0441\u0441\u0435\u0439\u043D, \u0441\u0442\u0443\u0434\u0438\u044F \u0434\u043B\u044F \u0433\u0440\u0443\u043F\u043F\u043E\u0432\u044B\u0445 \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u0438 \u0437\u0430\u043B \u0441 \u0442\u0440\u0435\u043D\u0430\u0436\u0451\u0440\u0430\u043C\u0438. \u041E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u0432 \u0441\u0430\u043C\u043E\u043C \u0416\u041A \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0440\u0438 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u043A\u0440\u044B\u0448\u0438."],[5,"\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",2,71,77,"\u041F\u0440\u043E\u043C\u0435\u043D\u0430\u0434 \u0441 \u0432\u0438\u0434\u043E\u043C \u043D\u0430 \u0440\u0435\u043A\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u0442\u0440\u0451\u0445 \u0434\u043E\u043C\u043E\u0432. \u0423 \u0432\u043E\u0434\u044B \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u044B \u0441\u043A\u0430\u043C\u044C\u0438 \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430."]],Ua=0,Na=0;function xv(){let n=Array.from({length:92},(t,i)=>{let r=i<42?11+i*37%140:21+i*101%555,s=i<42?32+i*89%110:i<69?319+Math.sin(i*5)*9:122+i%4*2;return'<circle cx="'+r+'" cy="'+s+'" r="'+(3+i%6)+'" fill="'+["#879f7f","#77936c","#a1b095"][i%3]+'"/>'}).join("");return'<div class="schemeMap"><svg viewBox="0 0 600 400" aria-hidden="true"><rect width="600" height="400" fill="#e7e5d9"/><path fill="#c6d3b6" d="M0 0H157V147H0zM0 264h600v136H0zM167 203h278v73H167z"/>'+Array.from({length:24},(t,i)=>{let r=12+i%8*76,s=19+Math.floor(i/8)*99;return r<160&&s<120||s>210&&r>160&&r<440?"":'<path d="M'+r+" "+s+"h57v58h-14V"+(s+18)+'h-43z" stroke="#cbc8b9" stroke-width="2" fill="#dad6c8"/>'}).join("")+'<path d="M-5 98H152Q170 98 170 113T194 133H600M-1 196H601M487 -9V291M284 0V195M162 0V325M386 0V188Q386 201 398 204L443 224V323M79 152V300M0 300H600" fill="none" stroke="#fffdf7" stroke-width="12"/><path d="M0 148C93 125 86 43 139 0M0 32L137 147L158 185M0 246H596M223 190V315M352 190V315" stroke="#fffdf9" stroke-width="4" fill="none"/><path d="M0 357C210 330 346 382 600 320V400H0" fill="#8bb4bb" stroke="#fffcf0" stroke-width="7"/><path d="M0 376C210 349 346 404 600 339" fill="none" stroke="#d4e8e4" stroke-width="1.6"/>'+n+'<g fill="#9c6842" stroke="#fff" stroke-width="2"><rect x="248" y="258" width="31" height="21" rx="3"/><rect x="284" y="251" width="31" height="26" rx="3"/><rect x="320" y="258" width="31" height="21" rx="3"/></g><rect x="240" y="281" width="120" height="30" fill="#283f38" rx="15"/><text x="300" y="302" font-family="Georgia,serif" font-size="18" letter-spacing="2" text-anchor="middle" fill="#fff">RIVA PARK</text></svg>'+Oa.map(([t,i,r,s,a],o)=>'<button class="mapPoint" data-act="amenity:'+o+'" style="left:'+s+"%;top:"+a+"%;--pin:"+Lf[t]+'" aria-label="'+i+'" title="'+i+'">'+(o+1)+"</button>").join("")+"</div>"}function If(){return Ua=0,Na=0,'<p class="fiction">\u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u043E\u0433\u043E \u0440\u0430\u0439\u043E\u043D\u0430. \u041E\u0431\u044A\u0435\u043A\u0442\u044B \u0438 \u0432\u0440\u0435\u043C\u044F \u043F\u0435\u0448\u043A\u043E\u043C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p><div class="areaTabs">'+vv.map((n,e)=>'<button data-act="area:'+e+'">'+n+"</button>").join("")+'</div><div class="neighbourhood"><div class="mapbox">'+xv()+'<section id="location" aria-live="polite"></section></div><div class="amenities">'+Oa.map(([n,e,t],i)=>'<button data-act="amenity:'+i+'" style="--pin:'+Lf[n]+'"><b>'+(i+1)+"</b><span>"+e+"</span><small>"+t+" \u043C\u0438\u043D</small></button>").join("")+"</div></div>"}function Xu(n,e=0){n==="area"?(Na=e,Ua=e?Oa.findIndex(([d])=>d===e):0):n==="amenity"&&(Ua=e);let t=document.querySelector("#modal");t.querySelectorAll(".areaTabs button").forEach((d,u)=>d.setAttribute("aria-pressed",Na===u)),t.querySelectorAll('[data-act^="amenity:"]').forEach(d=>{let u=+d.dataset.act.split(":")[1];d.hidden=Na!==0&&Oa[u][0]!==Na,d.setAttribute("aria-pressed",u===Ua)});let[i,r,s,a,o,l]=Oa[Ua];t.querySelector("#location").innerHTML="<div><b>"+r+"</b><span>"+s+" \u043C\u0438\u043D \u043F\u0435\u0448\u043A\u043E\u043C</span></div><p>"+l+"</p>";let c=t.querySelector(".amenities"),h=c.querySelector("[aria-pressed=true]");c.scrollHeight>c.clientHeight&&(n==="area"?c.scrollTop=0:(h.offsetTop<c.scrollTop||h.offsetTop+h.offsetHeight>c.scrollTop+c.clientHeight)&&(c.scrollTop=h.offsetTop))}yl();var ks=[{name:"\u041A\u043E\u0442\u043B\u043E\u0432\u0430\u043D",title:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430",text:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435 \u0440\u0430\u0437\u043C\u0435\u0447\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u0442\u0440\u0451\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432 \u0438 \u0443\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u0441\u0442\u0435\u043D\u043A\u0438 \u043A\u043E\u0442\u043B\u043E\u0432\u0430\u043D\u0430. \u041F\u043E\u0434 \u043E\u0431\u0449\u0438\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435\u043C \u0434\u043E\u043C\u043E\u0432 \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u0441\u0432\u0430\u0439\u043D\u043E\u0435 \u043F\u043E\u043B\u0435.",detail:"\u0423 \u0440\u0435\u043A\u0438 \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0432\u0430\u0436\u043D\u043E \u0437\u0430\u0449\u0438\u0442\u0438\u0442\u044C \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u043E\u0442 \u0432\u043E\u0434\u044B. \u0412 \u043F\u0440\u043E\u0435\u043A\u0442\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0434\u0440\u0435\u043D\u0430\u0436 \u0438 \u0433\u0438\u0434\u0440\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F \u043F\u043E \u043A\u043E\u043D\u0442\u0443\u0440\u0443 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F."},{name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435",title:"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0435 \u0443\u0440\u043E\u0432\u043D\u0438",text:"\u041D\u0430 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u043D\u043E\u0439 \u043F\u043B\u0438\u0442\u0435 \u0432\u044B\u0440\u0430\u0441\u0442\u0430\u044E\u0442 \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0438 \u0442\u0440\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430. \u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0430\u0436\u0434\u044B\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u043C \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043F\u0440\u043E\u0451\u043C\u044B \u0434\u043B\u044F \u043B\u0438\u0444\u0442\u043E\u0432\u044B\u0445 \u0448\u0430\u0445\u0442.",detail:"\u0412 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0437\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u044B 360 \u043C\u0430\u0448\u0438\u043D\u043E-\u043C\u0435\u0441\u0442, \u0434\u0432\u0430 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u0437\u0434\u0430 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u0438 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u044A\u0435\u0437\u0434 \u0443 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430."},{name:"\u041A\u0430\u0440\u043A\u0430\u0441",title:"\u041C\u043E\u043D\u043E\u043B\u0438\u0442\u043D\u044B\u0439 \u043A\u0430\u0440\u043A\u0430\u0441",text:"\u042D\u0442\u0430\u0436 \u0437\u0430 \u044D\u0442\u0430\u0436\u043E\u043C \u0441\u0442\u0440\u043E\u044F\u0442 \u0441\u0442\u0435\u043D\u044B \u043B\u0435\u0441\u0442\u043D\u0438\u0447\u043D\u044B\u0445 \u043A\u043B\u0435\u0442\u043E\u043A, \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F. \u0423 \u0434\u043E\u043C\u043E\u0432 \u0440\u0430\u0437\u043D\u044B\u0435 \u0432\u044B\u0441\u043E\u0442\u044B \u2014 12, 16 \u0438 14 \u0436\u0438\u043B\u044B\u0445 \u044D\u0442\u0430\u0436\u0435\u0439.",detail:"\u0414\u043E\u043C\u0430 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u043E\u0431\u0449\u0435\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435. \u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043A\u0430\u0440\u043A\u0430\u0441\u0430 \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0433\u0440\u0443\u043F\u043F\u044B \u0438 \u0433\u043E\u0441\u0442\u0438\u043D\u044B\u0435 \u0434\u043B\u044F \u0436\u0438\u0442\u0435\u043B\u0435\u0439."},{name:"\u0424\u0430\u0441\u0430\u0434\u044B",title:"\u041A\u0438\u0440\u043F\u0438\u0447 \u0438 \u0441\u0442\u0435\u043A\u043B\u043E",text:"\u041D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u0435 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u043D\u0430 \u0434\u0432\u0443\u0445 \u0434\u0440\u0443\u0433\u0438\u0445 \u2014 \u0442\u0451\u043C\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438. \u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043E\u043A\u043D\u0430 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0441\u043D\u0438\u0437\u0443 \u0432\u0432\u0435\u0440\u0445.",detail:"\u041A\u043E\u0433\u0434\u0430 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0437\u0430\u043A\u0440\u044B\u0442, \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0441\u0442\u044B\u043A\u0438, \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u044F\u0442 \u043A \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u043C \u0440\u0430\u0431\u043E\u0442\u0430\u043C."},{name:"\u041E\u0442\u0434\u0435\u043B\u043A\u0430",title:"\u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B \u0434\u043E\u043C\u043E\u0432",text:"\u041F\u043E\u0441\u043B\u0435 \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0438 \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u0439 \u0432 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430\u0445 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u043F\u0430\u0440\u043A\u0435\u0442, \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u044B\u0432\u0430\u044E\u0442 \u0432\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u0438. \u0412 \u043B\u043E\u0431\u0431\u0438 \u043F\u043E\u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u0441\u0442\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430 \u0438 \u043B\u0430\u0443\u043D\u0436.",detail:"\u0414\u043B\u044F 168 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u044B \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438. \u041F\u0430\u043B\u0438\u0442\u0440\u044B, \u0441\u0432\u0435\u0442 \u0438 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0432 \u0442\u0440\u0451\u0445\u043C\u0435\u0440\u043D\u044B\u0445 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430\u0445."},{name:"\u0414\u0432\u043E\u0440",title:"\u0421\u0430\u0434 \u0438 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",text:"\u041F\u0435\u0440\u0435\u0434 \u0434\u043E\u043C\u0430\u043C\u0438 \u0432\u044B\u0441\u0430\u0436\u0438\u0432\u0430\u044E\u0442 \u0434\u0435\u0440\u0435\u0432\u044C\u044F, \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0438 \u0432\u0435\u0434\u0443\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0438 \u043A \u0432\u043E\u0434\u0435. \u041D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0441\u0435\u0442\u043A\u0438, \u0441\u0432\u0435\u0442 \u0438 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F \u0434\u043B\u044F \u043C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B\u0430, \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B\u0430 \u0438 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B\u0430.",detail:"\u0424\u0438\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043B\u0438\u0444\u0442\u044B, \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435, \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u0434\u043E\u043C\u0430. \u0417\u0430\u0442\u0435\u043C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043C\u043E\u0433\u0443\u0442 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0431\u0443\u0434\u0443\u0449\u0438\u043C \u0436\u0438\u0442\u0435\u043B\u044F\u043C."}],Df=[["\u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u0434\u0435\u0442\u044C\u043C\u0438","\u041C\u0435\u0436\u0434\u0443 \u0431\u0430\u0448\u043D\u044F\u043C\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043C\u043E\u0441\u0442. \u0414\u0435\u0442\u0438 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0441\u0442\u0443\u043F\u0435\u043D\u044F\u043C, \u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u043D\u0430\u0441\u0442\u0438\u043B \u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0434\u043D\u0443 \u0438\u0437 \u0433\u043E\u0440\u043E\u043A. \u0420\u044F\u0434\u043E\u043C \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u0435\u0439.","\u041E\u0442\u0434\u044B\u0445 \u0432 \u0442\u0435\u043D\u0438","\u041A\u0440\u043E\u043D\u044B \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u043E\u0442\u0434\u0435\u043B\u044F\u044E\u0442 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u043E\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0437\u043E\u043D\u044B. \u0414\u043E\u0440\u043E\u0436\u043A\u0438 \u0432\u0435\u0434\u0443\u0442 \u043A \u043B\u043E\u0431\u0431\u0438 \u0438 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u043E\u0439 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439."],["\u041C\u0435\u0441\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0438\u0444\u0442\u043E\u043C","\u0417\u043E\u043D\u0430 A \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0435\u0440\u0432\u043E\u043C\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0443, B \u2014 \u043A\u043E \u0432\u0442\u043E\u0440\u043E\u043C\u0443, C \u2014 \u043A \u0442\u0440\u0435\u0442\u044C\u0435\u043C\u0443. \u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u0434\u0432\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u044B\u043C\u0438 \u043F\u0440\u043E\u0435\u0437\u0434\u0430\u043C\u0438.","\u0417\u0430\u0440\u044F\u0434\u043A\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F","\u041F\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043C\u0435\u0441\u0442\u0430 \u0432 \u043A\u0430\u0436\u0434\u043E\u0439 \u0437\u043E\u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u044B \u0437\u0435\u043B\u0451\u043D\u044B\u043C. \u042D\u0442\u043E \u043C\u0435\u0441\u0442\u0430 \u0441 \u0437\u0430\u0440\u044F\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u043C\u0438 \u2014 \u0432\u0441\u0435\u0433\u043E 36 \u0438\u0437 360. \u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0430."],["\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u0443 \u0432\u043E\u0434\u044B","\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u0438\u0434\u0451\u0442 \u0432\u0434\u043E\u043B\u044C \u0441\u0430\u0434\u0430, \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0438 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043A \u0442\u0438\u0445\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0431\u0435\u0440\u0435\u0433\u0430 \u0443 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0434\u043E\u043C\u0430.","\u0412\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","\u041D\u0435\u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0444\u043E\u043D\u0430\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u044E\u0442 \u043A\u0440\u0430\u0439 \u043F\u0440\u043E\u043C\u0435\u043D\u0430\u0434\u0430. \u0421\u043A\u0430\u043C\u044C\u0438 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u044B \u043A \u0440\u0435\u043A\u0435, \u0430 \u0434\u0432\u043E\u0440 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0437\u0430 \u043F\u043E\u043B\u043E\u0441\u043E\u0439 \u0437\u0435\u043B\u0435\u043D\u0438."],["\u0427\u0435\u0442\u044B\u0440\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u044F\u0441\u0435\u043D\u044C, \u0442\u0451\u043F\u043B\u044B\u0439 \u043E\u0440\u0435\u0445, \u043C\u043E\u0440\u0451\u043D\u044B\u0439 \u0434\u0443\u0431 \u0438\u043B\u0438 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440. \u0424\u0438\u043B\u044C\u0442\u0440 \xAB\u041E\u0442\u0434\u0435\u043B\u043A\u0430\xBB \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 \u043F\u043E\u043C\u043E\u0436\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0432 \u043D\u0443\u0436\u043D\u043E\u0439 \u043F\u0430\u043B\u0438\u0442\u0440\u0435.","\u0427\u0442\u043E \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0442\u0434\u0435\u043B\u043A\u0443","\u0412 \u0431\u0430\u0437\u043E\u0432\u043E\u043C \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u0434\u0432\u0435\u0440\u0438, \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u041C\u0435\u0431\u0435\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0443\u044E \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0443."]];var qu={Box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',Scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',Heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',Plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',Minus:'<path d="M5 12h14"/>',X:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',Maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',Minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',RotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',ChevronLeft:'<path d="m15 18-6-6 6-6"/>',ChevronRight:'<path d="m9 18 6-6-6-6"/>',ChevronDown:'<path d="m6 9 6 6 6-6"/>',ChevronUp:'<path d="m18 15-6-6-6 6"/>',Building2:'<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',Building:'<path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect x="4" y="2" width="16" height="20" rx="2"/>',Eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',Mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',MousePointer2:'<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',Trees:'<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',CircleParking:'<circle cx="12" cy="12" r="10"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',Waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',LayoutGrid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',Check:'<path d="M20 6 9 17l-5-5"/>',CheckCircle2:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',Move3d:'<path d="M5 3v16h16"/><path d="m5 19 6-6"/><path d="m2 6 3-3 3 3"/><path d="m18 16 3 3-3 3"/>',Move:'<path d="M12 2v20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="M2 12h20"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',Expand:'<path d="m15 15 6 6"/><path d="m15 9 6-6"/><path d="M21 16v5h-5"/><path d="M21 8V3h-5"/><path d="M3 16v5h5"/><path d="m3 21 6-6"/><path d="M3 8V3h5"/><path d="M9 9 3 3"/>',Sofa:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M4 18v2"/><path d="M20 18v2"/><path d="M12 4v9"/>',Layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',Layers3:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',Maximize2:'<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',Warehouse:'<path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/><path d="M6 13h12"/><path d="M6 17h12"/>',PanelsTopLeft:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',Play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',Pause:'<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',MapPin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',Menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',ArrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',CircleHelp:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',Circle:'<circle cx="12" cy="12" r="10"/>',Gauge:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',Bookmark:'<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>',Square:'<rect width="18" height="18" x="3" y="3" rx="2"/>',Split:'<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',DoorOpen:'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',BedDouble:'<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',Bath:'<path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',CookingPot:'<path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="m4 8 16-4"/><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>',LandPlot:'<path d="m12 8 6-3-6-3v10"/><path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"/><path d="m6.49 12.85 11.02 6.3"/><path d="M17.51 12.85 6.5 19.15"/>',Ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',SlidersHorizontal:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',ScanLine:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',House:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',Sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',View:'<path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"/><path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"/><circle cx="12" cy="12" r="1"/><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"/>',Image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',Compass:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',Car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',Hand:'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',MoveHorizontal:'<path d="m18 8 4 4-4 4"/><path d="M2 12h20"/><path d="m6 8-4 4 4 4"/>',Rotate3d:'<path d="M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"/><path d="m15.194 13.707 3.814 1.86-1.86 3.814"/><path d="M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"/>',GalleryHorizontalEnd:'<path d="M2 7v10"/><path d="M6 5v14"/><rect width="12" height="18" x="10" y="3" rx="2"/>',Armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',ListFilter:'<path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>',SquareDashedMousePointer:'<path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"/><path d="M5 3a2 2 0 0 0-2 2"/><path d="M19 3a2 2 0 0 1 2 2"/><path d="M5 21a2 2 0 0 1-2-2"/><path d="M9 3h1"/><path d="M9 21h2"/><path d="M14 3h1"/><path d="M3 9v1"/><path d="M21 9v2"/><path d="M3 14v1"/>',PanelTop:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>'};Object.assign(qu,{ArrowUpRight:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',Footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>',PanelsTopLeft:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',Info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',ConciergeBell:'<path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"/><path d="M20 16a8 8 0 1 0-16 0"/><path d="M12 4v4"/><path d="M10 4h4"/>',ArrowUpDown:'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',Paintbrush:'<path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/>',LampDesk:'<path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"/><path d="m14.207 4.793-3.414 3.414"/><path d="M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"/>',Vault:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/><path d="m7.9 7.9 2.7 2.7"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/><path d="m13.4 10.6 2.7-2.7"/><circle cx="7.5" cy="16.5" r=".5" fill="currentColor"/><path d="m7.9 16.1 2.7-2.7"/><circle cx="16.5" cy="16.5" r=".5" fill="currentColor"/><path d="m13.4 13.4 2.7 2.7"/><circle cx="12" cy="12" r="2"/>',KeyRound:'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',ShieldCheck:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',Sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',SwatchBook:'<path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"/><path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"/><path d="M 7 17h.01"/><path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"/>',PanelTopOpen:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="m15 14-3 3-3-3"/>',DoorClosed:'<path d="M10 12h.01"/><path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/>',ArrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',PanelLeftOpen:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',Aperture:'<circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/>',Elevator:'<rect width="13" height="19" x="2" y="3" rx="1.5"/><path d="M8.5 3V22M18 9l2-3 2 3M18 15l2 3 2-3"/>'});Aa();var Pe=n=>document.querySelector(n),Ws=n=>[...document.querySelectorAll(n)],tn=Pe("#app"),Vt=Pe("#screen"),Kr=Pe("#points"),gd=Pe("#tools"),_i=Pe("#bottom"),pr=Pe("#landscape"),Gl=Pe("#frame"),fm=Pe("#faces"),Xv=Pe("#world"),gi=Pe("#modal"),ai=Pe("#panel"),xn=Pe("#tip"),we=n=>'<svg class="i" aria-hidden="true" viewBox="0 0 24 24">'+qu[n]+"</svg>",be=(n,e,t="",i="")=>'<button type="button" class="'+t+'" data-act="'+n+'" '+(i?'aria-label="'+i+'" title="'+i+'"':"")+">"+e+"</button>",oi=(n,e,t,i="")=>be(n,we(e),"circle glass "+i,t),Gt=(n,e,t)=>Math.max(e,Math.min(n,t)),gr=matchMedia("(prefers-reduced-motion: reduce)").matches,Wa=1672,ja=941,Va=1,Pi=0,Xr=0,nn=!1,Gr=!1,Ue="overview",Dt=2,Lt=8,pt=pn(2,8,0),pe,od,Et=-1,Wr=0,fr=!1,ql=0,Xa=2,Fn=new Set,qa=0,mm=0,$r=!1,mr="",vi={b:0,rooms:0,f:0,finish:0};try{Fn=new Set(JSON.parse(localStorage.getItem("riva-stars-v1")||"[]").filter(n=>Ln[n-1]))}catch{}var Ja=()=>{Pe("#favnum").hidden=Fn.size===0,Pe("#favnum").textContent=Fn.size,Ws('[data-act^="fav:"]').forEach(n=>{let e=Fn.has(+n.dataset.act.split(":")[1]);n.classList.toggle("saved",e),n.setAttribute("aria-pressed",e),n.title=e?"\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E":"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",n.ariaLabel=n.title,n.querySelector("span")&&(n.querySelector("span").textContent=e?"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C":"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435")})};function qv(n){Fn.has(n)?Fn.delete(n):Fn.add(n);try{localStorage.setItem("riva-stars-v1",JSON.stringify([...Fn]))}catch{}Ja(),mr==="favs"&&bd()}function Kl(n){Pe("#live").textContent=n}document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=we(n.dataset.icon));Ja();var vd=(n,e="")=>'<div class="pic pic'+n+" "+e+'" role="img" aria-label="'+Is[n].title+'"></div>',Ii=n=>'<div class="eyebrow">'+n+"</div>",kn=n=>be("back",we("ChevronLeft")+n,"glass back"),Xs=(n,e="Mouse")=>'<div class="hint">'+we(e)+n+"</div>",Ka=n=>'<nav class="dock" aria-label="\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430">'+n.map(([e,t,i,r])=>be(e,we(t)+"<span>"+i+"</span>",r?"active":"")).join("")+"</nav>",xd=()=>Ka([["lobby","DoorOpen","\u041B\u043E\u0431\u0431\u0438",Ue==="lobby"],["overview","Building2","\u041A\u043E\u0440\u043F\u0443\u0441\u0430",Ue==="overview"],["estate","Box","3D-\u0432\u0438\u0434",Ue==="estate"&&Et<0],["place:0","Trees","\u0414\u0432\u043E\u0440",Et===0&&Ue==="estate"],["place:1","CircleParking","\u041F\u0430\u0440\u043A\u0438\u043D\u0433",Et===1&&Ue==="estate"]]),rn=(n=!0,e=!0)=>{gd.innerHTML=(n?'<div class="tool-stack">'+oi("zoom:1","Plus","\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C")+oi("zoom:-1","Minus","\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C")+(e?oi("reset","RotateCcw","\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441","reset"):"")+"</div>":"")+oi("fullscreen",document.fullscreenElement?"Minimize":"Maximize",document.fullscreenElement?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D","fullscreen")},It=1,xi=[Wa/2,ja/2],Kt=1,Ba=0,Ha=0,zn=0,si=!1,Gs=Wa,qr=ja,Yr=vt,Yv=[{n:1,levels:12,mark:[169,755],poly:"47,975 47,585 69,570 227,557 293,593 293,975"},{n:2,levels:16,mark:[452,683],poly:"298,973 298,469 318,456 546,444 594,456 618,513 618,973"},{n:3,levels:14,mark:[738,738],poly:"620,974 620,581 650,543 828,531 866,543 866,974"}];function vm(){si=innerWidth<innerHeight,Gs=si?898:Wa,qr=si?1752:ja,Yr=si?Yv:vt,Gl.classList.toggle("tall",si),Gl.style.width=Gs+"px",Gl.style.height=qr+"px",fm.setAttribute("viewBox","0 0 "+Gs+" "+qr),fm.innerHTML=Yr.map(n=>'<polygon data-tower="'+n.n+'" points="'+n.poly+'"/>').join("")+(si?'<path data-place="0" fill="transparent" style="cursor:pointer" d="M629 1025h136v100H629z"/><path data-place="1" fill="transparent" style="cursor:pointer" d="M794 1022h104v111H794z"/>':'<path data-place="0" fill="transparent" style="cursor:pointer" d="M1190 650h205v90h-205z"/><path data-place="1" fill="transparent" style="cursor:pointer" d="M1460 645h118v85h-118z"/>')}function _d(){return Math.max(innerWidth/Gs,innerHeight/qr)}function Ya(){let n=innerWidth,e=innerHeight;Kt=_d()*It,Ba=Gt(n/2-xi[0]*Kt,n-Gs*Kt,0),Ha=Gt(e/2-xi[1]*Kt,e-qr*Kt,0),xi=[(n/2-Ba)/Kt,(e/2-Ha)/Kt],Gl.style.transform="translate3d("+Ba+"px,"+Ha+"px,0) scale("+Kt+")";for(let r of Yr)xm(r.n,r.mark[0]*Kt+Ba,r.mark[1]*Kt+Ha);let t=Pe('[data-act="zoom:-1"]'),i=Pe('[data-act="reset"]');t&&(t.disabled=It<=1.001),i&&(i.hidden=It<1.005),Pe('[data-act="zoom:1"]')&&(Pe('[data-act="zoom:1"]').disabled=It>=2.999)}function xm(n,e,t){let i=Pe("#mark"+n);if(!i)return;i.style.left=e+"px",i.style.top=t+"px";let r=si&&Ue==="overview"?18:42;i.hidden=e<r||e>innerWidth-r||t<75||t>innerHeight-65,!i.hidden&&Ue==="overview"&&si&&(i.style.left=Gt(e,50,innerWidth-50)+"px")}function $l(n,e,t,i=420){cancelAnimationFrame(zn);let[r,s]=xi,a=It,o=performance.now();function l(c){let h=gr||i===0?1:1-Math.pow(1-Gt((c-o)/i,0,1),3);It=a+(n-a)*h,xi=[r+(e-r)*h,s+(t-s)*h],Ya(),h<1&&(zn=requestAnimationFrame(l))}zn=requestAnimationFrame(l)}function $a(n=!1){let e=Gs/2,t=qr/2-(qr-innerHeight/_d())*(si?.13:.31);if(n)return $l(1,e,t);It=1,xi=[e,t],Ya()}function _m(n){let e=Yr.reduce((i,r)=>Math.abs(r.mark[0]-xi[0])<Math.abs(i.mark[0]-xi[0])?r:i,Yr[0]),t=Yr[(e.n-1+n+3)%3];$l(Math.max(It,si?1.85:1.55),...t.mark,640)}function Qa(n){mm=n||0,Ws("#faces polygon, #points .pin").forEach(e=>e.classList.toggle("over",Number(e.dataset.tower)===mm))}function ym(){Kr.innerHTML=vt.map(n=>'<div class="pin-wrap" id="mark'+n.n+'"><button class="pin" data-act="tower:'+n.n+'" data-tower="'+n.n+'" aria-label="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0440\u043F\u0443\u0441 '+n.n+'">\u041A\u043E\u0440\u043F\u0443\u0441 '+n.n+"<i>"+we("Plus")+"</i></button></div>").join("")}var _n=new Map,Ke=null,Mm=()=>{let[n,e]=[..._n.values()];return Math.hypot(n[0]-e[0],n[1]-e[1])};pr.addEventListener("pointerdown",n=>{n.button===0&&(cancelAnimationFrame(zn),pr.setPointerCapture(n.pointerId),_n.set(n.pointerId,[n.clientX,n.clientY]),_n.size===1?Ke={x:n.clientX,y:n.clientY,c:xi.slice(),z:It,t:+n.target.dataset.tower,p:n.target.dataset.place,moved:!1}:_n.size===2&&(Ke.start=Mm(),Ke.z=It,Ke.moved=!0))});pr.addEventListener("pointermove",n=>{if(!_n.has(n.pointerId))return;if(_n.set(n.pointerId,[n.clientX,n.clientY]),_n.size>1){It=Gt(Ke.z*Mm()/Ke.start,1,3),Ya();return}if(Ke.start)return;let e=n.clientX-Ke.x,t=n.clientY-Ke.y;if(Ke.orbit||It===1&&innerWidth/innerHeight>1.1&&Math.abs(e)>28){Ke.orbit?(pe==null?void 0:pe.mode)==="estate"&&pe.rotate((Ke.prevX-n.clientX)*.006,(n.clientY-Ke.prevY)*.003):(Ke.orbit=!0,Ke.moved=!0,yd()),Ke.prevX=n.clientX,Ke.prevY=n.clientY;return}Math.abs(e)+Math.abs(t)>5&&(Ke.moved=!0),Ke.moved&&(Qa(0),pr.classList.add("dragging"),xi=[Ke.c[0]-e/Kt,Ke.c[1]-t/Kt],Ya())});function bm(n){_n.delete(n.pointerId),!(!Ke||_n.size)&&(pr.classList.remove("dragging"),!Ke.moved&&n.type==="pointerup"?Ke.t?On("tower:"+Ke.t):Ke.p!==void 0&&On("place:"+Ke.p):It===1&&innerWidth/innerHeight<.95&&$a(!0),Ke=null)}pr.addEventListener("pointerup",bm);pr.addEventListener("pointercancel",bm);pr.addEventListener("wheel",n=>{n.preventDefault();let e=Gt(It*Math.exp(-n.deltaY*.0015),1,3),t=(1/It-1/e)/_d();$l(e,xi[0]+(n.clientX-innerWidth/2)*t,xi[1]+(n.clientY-innerHeight/2)*t,110)},{passive:!1});function Di(n,e){clearTimeout(qa),cancelAnimationFrame(zn),$r=!1,tn.classList.remove("opening","focusmode","garage","firstLook","approach"),nn=!1,Gr=!1,Ue=n,tn.dataset.view=Ue,Vt.setAttribute("aria-label",e),xn.hidden=!0,Kr.className="",Vt.innerHTML=Kr.innerHTML=_i.innerHTML="",gd.innerHTML="",ai.open&&ai.close(),mr="",Kl(e)}var Za=Pe("#hall"),js=Pe("#entrance"),Wl=[[.321,.563],[.612,.486],[.828,.551]],Ql=.577,Yl=null;function ec(){let n=innerWidth,e=innerHeight,t=Math.max(n/Wa,e/ja),i=Wa*t,r=ja*t,s=Gt(n/2-Ql*i,n-i,0),a=(e-r)*.5;js.style.cssText="width:"+i+"px;height:"+r+"px;left:"+s+"px;top:"+a+"px",Za.classList.toggle("draggable",i-n>45);for(let o=0;o<3;o++){let[l,c]=Wl[o],h=Pe("#spot"+o);if(!h)continue;let d=s+i*l,u=a+r*c,p=o===1?101:n>850?90:27;h.style.left=Gt(d,p,n-p)+"px",h.style.top=u+"px",h.hidden=d<p-75||d>n-p+75}}function ld(n){let e=(innerWidth/2-parseFloat(js.style.left))/parseFloat(js.style.width),t=Wl.reduce((a,[o],l)=>Math.abs(o-e)<Math.abs(Wl[a][0]-e)?l:a,0),i=Wl[(t+n+3)%3][0],r=performance.now();cancelAnimationFrame(zn);let s=a=>{let o=gr?1:1-(1-Gt((a-r)/510,0,1))**3;Ql=e+(i-e)*o,ec(),o<1&&(zn=requestAnimationFrame(s))};zn=requestAnimationFrame(s)}Za.addEventListener("pointerdown",n=>{if(n.button!==0)return;let e=parseFloat(js.style.width);cancelAnimationFrame(zn),Za.setPointerCapture(n.pointerId),Yl={x:n.clientX,center:(innerWidth/2-parseFloat(js.style.left))/e,w:e}});Za.addEventListener("pointermove",n=>{if(!Yl)return;let{w:e,x:t,center:i}=Yl;Ql=Gt(i+(t-n.clientX)/e,innerWidth/2/e,1-innerWidth/2/e),ec()});Za.addEventListener("lostpointercapture",()=>Yl=null);function Zv(){Di("lobby","\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438 Riva Park"),pe==null||pe.hide(),Et=-1,fr=!1,Ql=.577,Vt.innerHTML='<div class="intro arrival">'+Ii("\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0438 \u0443 \u0432\u043E\u0434\u044B")+"<h1>\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438</h1>"+be("about","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435"+we("ArrowUpRight"),"aboutlink")+'</div><div class="hall-swipe">'+oi("look:-1","ChevronLeft","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u0441\u043B\u0435\u0432\u0430")+oi("look:1","ChevronRight","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u0441\u043F\u0440\u0430\u0432\u0430")+"</div>",Kr.innerHTML=[["lounge","\u041B\u0430\u0443\u043D\u0436"],["lift","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436"],["service","\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 24/7"]].map(([n,e],t)=>'<div class="spot" id="spot'+t+'" style="--i:'+t+'">'+be(n,t===1?we("Elevator")+e+"<i>"+we("ArrowRight")+"</i>":"<i>"+we("Plus")+"</i><span>"+e+"</span>","glass detailspot "+(t===1?"lift":"miniSpot"),e)+"</div>").join(""),_i.innerHTML=xd(),rn(!1),ec()}var jr=-1,cd=-1,hd,xt,jl=-1,ud=n=>"00:"+String(Math.floor(n)).padStart(2,"0");function wm(){Di("film","\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430 \u0434\u043E Riva Park"),Et=-1,jr=-1,hd=null,cd=jl=-1,Vt.innerHTML='<section class="filmcopy"><div class="eyebrow" id="chapterCount"></div><h1 id="chapterTitle"></h1><p id="chapterText"></p></section>',_i.innerHTML='<nav class="cinema interactive" aria-label="\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park"><div class="timeline">'+oi("pauseFilm","Pause","\u041F\u0430\u0443\u0437\u0430")+'<time id="elapsed">00:00</time><input type="range" aria-label="\u0412\u0440\u0435\u043C\u044F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438 \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0430\u0445" id="scrub" min="0" max="'+zs+'" step=".01" value="0"><time>'+ud(zs)+'</time></div><div class="jump">'+lr.map((t,i)=>be("jump:"+i,"<i></i><span>"+t[2]+"</span>","",t[1]+", "+ud(t[0]))).join("")+"</div></nav>",xt={slider:Pe("#scrub"),title:Pe("#chapterTitle"),count:Pe("#chapterCount"),text:Pe("#chapterText"),pause:Pe(".timeline button"),buttons:Ws(".jump button"),time:Pe("#elapsed"),back:Pe("#horizon"),copy:Pe(".filmcopy")};let n;xt.slider.addEventListener("pointerdown",()=>{pe!=null&&pe.film&&(n=pe.paused,pe.filmTime(pe.time,!0))});function e(){pe!=null&&pe.film&&n!==void 0&&(pe.filmTime(+xt.slider.value,n),n=void 0)}xt.slider.addEventListener("pointerup",e),xt.slider.addEventListener("pointercancel",e),xt.slider.addEventListener("lostpointercapture",e),xt.slider.oninput=()=>{pe!=null&&pe.film&&pe.filmTime(+xt.slider.value,pe.paused)},Sm(0),yn().catch(t=>{console.warn("3D",t),Ue==="film"&&Zr()})}function Sm(n){var r,s;if(Ue!=="film")return;let e=0;for(;e<lr.length-1&&n>=lr[e+1][0];)e++;if(e!==jr){jr=e;let a=lr[e];xt.title.textContent=a[1],xt.count.textContent="\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E   /   0"+(e+1)+" \u0438\u0437 0"+lr.length,xt.text.textContent=a[3],xt.buttons.forEach((o,l)=>{o.setAttribute("aria-current",l===jr?"step":"false"),o.classList.toggle("seen",l<jr)}),gr||(s=(r=xt.copy).animate)==null||s.call(r,[{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:540,easing:"ease-out"})}Math.floor(n)!==cd&&(cd=Math.floor(n),xt.time.textContent=ud(n));let t=!!(pe!=null&&pe.paused);hd!==t&&(hd=t,xt.pause.innerHTML=we(t?"Play":"Pause"),xt.pause.title=xt.pause.ariaLabel=t?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430");let i=Gt((11.3-n)/2.25,0,1);i!==jl&&(jl=i,xt.back.style.setProperty("--dawn",jl)),xt.slider.value=n,xt.slider.style.setProperty("--done",(n/zs*100).toFixed(2)+"%")}function Jv(n){let[e,t,i,r]=Ta[n-1];Di("sports",e+" \u043D\u0430 \u043A\u0440\u044B\u0448\u0435 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n),Et=-1,Vt.innerHTML=kn("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<section class="intro compact roofTitle">'+Ii("\u041A\u0440\u044B\u0448\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n)+"<h2>"+e+"</h2><p>"+r+" \xB7 "+i+"</p>"+be("roofInfo:"+n,we("Info")+"\u041E \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435","glass pill")+"</section>",_i.innerHTML=Ka(Ta.map(([s],a)=>["sports:"+(a+1),"Circle",s,a+1===n])),rn(),yn({court:n})}function Kv(n){let[e,t,i,r]=Ta[n-1];return Li("\u041A\u0440\u044B\u0448\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n,e)+"<h3>"+i+" \xB7 "+r+"</h3><p>"+t+'</p><h3 class="spaced">\u041D\u0430\u0434 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u043E\u043C</h3><p class="description">\u041F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0435 \u0441\u0435\u0442\u043A\u0438. \u041F\u043E \u0443\u0433\u043B\u0430\u043C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0438, \u043F\u043E \u043A\u0440\u0430\u044F\u043C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u044B \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0443 \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435.</p><div class="architecture">'+Ta.map(([s],a)=>be("sports:"+(a+1),"\u041A\u043E\u0440\u043F\u0443\u0441 "+(a+1)+"<span>"+s+"</span>"+we(a===n-1?"Eye":"ArrowUpRight"))).join("")+"</div>"+be("tower:"+n,we("Building2")+"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436 \u0432 \u043A\u043E\u0440\u043F\u0443\u0441\u0435 "+n,"solid dark callout")+'<p class="note">\u041A\u043E\u043D\u0446\u0435\u043F\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0437\u043E\u043D \u0443\u0441\u043B\u043E\u0432\u043D\u044B.</p>'}function Zr(n=!1){Di("overview","\u041E\u0431\u0437\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430"),pe==null||pe.hide(),Et=-1,fr=!1,vm(),ym(),rn(),n&&tn.classList.add("firstLook"),Vt.innerHTML='<div class="intro">'+Ii("\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0438 \u0443 \u0432\u043E\u0434\u044B")+"<h1>Riva Park</h1>"+Xs("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u0440\u043F\u0443\u0441 \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430")+'</div><div class="swipe">'+oi("move:-1","ChevronLeft","\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441")+oi("move:1","ChevronRight","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441")+"</div>",Vt.innerHTML+=be("film",we("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","glass pill replayFilm"),_i.innerHTML=xd(),$a(),Qa(0)}function $v(){return od||(od=Promise.resolve().then(()=>(lm(),om)).then(({Stage:n})=>pe=new n(Xv,{click:On,pinPosition:xm,hover:a2,rooms:i2,room:n2,frame:Sm,finish:()=>Zr()}))),od}var gm=0;async function yn(n={}){let e=Ue,t=++gm;pe||await $v(),!(e!==Ue||t!==gm)&&(Ue==="tower"&&!$r&&(n.play=!1),pe.show({view:Ue,b:Dt,f:Lt,home:pt,place:Et,room:Wr,...n}),Ue==="tower"&&Gr&&pe.facade(!0))}function yd(n=-1){if(n===1)return Tm(1,0);Di("estate","\u041C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430"),Et=n,fr=!0,Et<0&&ym(),Vt.innerHTML=(Et>=0?kn("\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B"):"")+'<div class="intro compact">'+Ii(Et<0?"3D-\u043C\u043E\u0434\u0435\u043B\u044C":"Riva Park")+"<h2>"+(Et<0?"\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B":Is[Et].title)+"</h2>"+Xs("\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C","Rotate3d")+"</div>",Vt.innerHTML+=be("sports:1",we("ArrowUpRight")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","glass pill roofLink"),_i.innerHTML=xd(),rn(),yn()}var Xl=["A","B","C"];function Tm(n,e){Di("estate","\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433, \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+n),Et=1,Va=n,Pi=e,fr=!0,tn.classList.add("garage"),rn(),Vt.innerHTML=kn("\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B")+'<div class="deckSelector glass interactive" aria-label="\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430">'+[1,2,3].map(t=>be("deck:"+t,"\u2212"+t,Va===t?"current":"","\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+t)).join("")+'</div><div class="intro compact"><div id="deckTitle"></div><button class="pill glass parkingInfo" data-act="place:1">'+we("Info")+"\u041E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0435</button></div>",Em(),yn({deck:Va,zone:Pi})}function Em(){let n=(Va-1)*120+Math.max(0,Pi-1)*40+1;Pe("#deckTitle").innerHTML=Ii("\u041F\u0430\u0440\u043A\u0438\u043D\u0433 \xB7 \u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+Va)+"<h2>"+(Pi?"\u0417\u043E\u043D\u0430 "+Xl[Pi-1]+" \xB7 \u041A\u043E\u0440\u043F\u0443\u0441 "+Pi:"360 \u043C\u0435\u0441\u0442")+"</h2><p>"+(Pi?"\u041C\u0435\u0441\u0442\u0430 "+n+"\u2013"+(n+39)+" \xB7 4 \u0441 \u0437\u0430\u0440\u044F\u0434\u043A\u043E\u0439":"120 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 \xB7 12 \u0441 \u0437\u0430\u0440\u044F\u0434\u043A\u043E\u0439")+"</p>",Kr.innerHTML=Pi?"":Xl.map((e,t)=>'<div class="pin-wrap garagePin" id="mark'+(t+1)+'">'+be("zone:"+(t+1),e,"glass circle","\u0417\u043E\u043D\u0430 "+e+", \u043A\u043E\u0440\u043F\u0443\u0441 "+(t+1))+"</div>").join(""),_i.innerHTML=Ka([["zone:0","LayoutGrid","\u0412\u0441\u0435 \u0437\u043E\u043D\u044B",!Pi],...Xl.map((e,t)=>["zone:"+(t+1),"Car","\u0417\u043E\u043D\u0430 "+e,Pi===t+1])])}function Qv(n){Pi=n,Em(),pe==null||pe.garageZone(n),Kl(Pe("#deckTitle").textContent)}function Am(n,e=!1){Xr=n,Et=-1;let t=ks[n];Di("build","\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430. "+t.title),nn=e&&n<ks.length-1,Vt.innerHTML=kn("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<div class="intro compact buildingStory">'+Ii("\u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \xB7 \u042D\u0442\u0430\u043F "+(n+1)+" \u0438\u0437 6")+"<h2>"+t.title+"</h2><p>"+t.text+'</p><div class="row">'+be("report",we("Info")+"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435","glass pill")+(Xr===5?be("estate","\u041A\u0432\u0430\u0440\u0442\u0430\u043B \u0432 3D","solid"):be("playBuild",we(nn?"Pause":"Play")+(nn?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437"),"glass pill auto"))+"</div></div>",_i.innerHTML='<nav class="stages interactive" aria-label="\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430">'+ks.map((i,r)=>be("build:"+r,"<i></i>"+i.name,r===n?"current":r<n?"before":"")).join("")+"</nav>",rn(),yn({phase:Xr}),Cm()}function Cm(){clearTimeout(qa),nn&&(qa=setTimeout(()=>{Ue==="build"&&nn&&Am(Xr+1,!0)},6500))}function Rm(){nn=!nn,Pe(".auto").innerHTML=we(nn?"Pause":"Play")+(nn?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437"),Cm()}function e2(){let n=ks[Xr];return Li("\u042D\u0442\u0430\u043F "+(Xr+1)+" \u0438\u0437 6",n.title)+"<p>"+n.text+'</p><p class="description">'+n.detail+'</p><h3 class="spaced">\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</h3><div class="architecture">'+ks.map((e,t)=>be("build:"+t,we(t===Xr?"Eye":"Layers")+e.title)).join("")+'</div><p class="note">\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0430\u0431\u043E\u0442 \u0432 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 Riva Park. \u0421\u0440\u043E\u043A\u0438 \u0438 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u044C \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043E\u0442\u0440\u0430\u0436\u0430\u0435\u0442.</p>'}function t2(){return'<div class="benefits">'+hf.map(([n,e,t],i)=>'<div class="benefit" style="--i:'+i+'">'+vd(n)+"<div><h3>"+e+"</h3><p>"+t+"</p></div></div>").join("")+be("skip","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436","solid")+"</div>"}var Jr=()=>vt[Dt-1].levels;function dd(n,e=!0){Ue==="overview"&&(fr=!1),Ue==="estate"&&(fr=!0);let t=Ue==="overview",i=Yr[n-1],r=t?[(Ba+Kt*i.mark[0])/innerWidth,(Ha+Kt*(si?i.mark[1]:591-i.levels*15.3))/innerHeight,i.levels*(si?33:31)*Kt/innerHeight]:null;Dt=n,Lt=Gt(Lt,1,Jr()),Di("tower","\u041A\u043E\u0440\u043F\u0443\u0441 "+Dt),$r=e,rn(!1),t&&e&&tn.classList.add("approach"),Vt.innerHTML=kn("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<div class="intro compact">'+Ii("Riva Park")+"<h2>\u041A\u043E\u0440\u043F\u0443\u0441 "+Dt+"</h2><p>"+Jr()+" \u044D\u0442\u0430\u0436\u0435\u0439 \xB7 "+Ml(Jr()*4)+'</p><div class="row">'+be("facade",we("Building2")+"<span>\u0424\u0430\u0441\u0430\u0434</span>","glass pill facade","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0444\u0430\u0441\u0430\u0434")+be("replay",we("Play")+"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","glass pill replay","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E")+'</div></div><div id="floorBox"></div>',e?(tn.classList.add("opening"),Pe("#floorBox").innerHTML=t2(),qa=setTimeout(()=>{Ue==="tower"&&$r&&Zl()},gr?5300:7200)):Zl(),yn({play:e,anchor:r})}function Zl(){clearTimeout(qa),$r=!1,tn.classList.remove("opening"),pe==null||pe.finishOpening();let n=Pe("#floorBox");n&&(n.innerHTML='<div class="levels"><h3>\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u0442\u0430\u0436</h3><div class="floorlist interactive">'+Array.from({length:Jr()},(e,t)=>Jr()-t).map(e=>be("floor:"+e,e,"level","\u042D\u0442\u0430\u0436 "+e)).join("")+"</div></div>",_i.innerHTML=Xs("\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u044D\u0442\u0430\u0436 \u0434\u043E\u043C\u0430","MousePointer2"),Kl("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u0442\u0430\u0436 \u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u043B\u0438 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435"))}function pd(n){let e=Ue==="tower"&&!gr;Lt=Gt(n,1,Jr()),Di("floor","\u041A\u043E\u0440\u043F\u0443\u0441 "+Dt+", \u044D\u0442\u0430\u0436 "+Lt),rn(),Kr.classList.toggle("separating",e),Vt.innerHTML=kn("\u041A \u043A\u043E\u0440\u043F\u0443\u0441\u0443")+'<div class="intro compact">'+Ii("\u041A\u043E\u0440\u043F\u0443\u0441 "+Dt)+'<div class="row"><h2>\u042D\u0442\u0430\u0436 '+Lt+'</h2><div class="row step">'+oi("floor:"+(Lt-1),"ChevronDown","\u042D\u0442\u0430\u0436 \u043D\u0438\u0436\u0435","prev")+oi("floor:"+(Lt+1),"ChevronUp","\u042D\u0442\u0430\u0436 \u0432\u044B\u0448\u0435","next")+"</div></div><p>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0439\u0442\u0438</p></div>",Pe(".prev").disabled=Lt===1,Pe(".next").disabled=Lt===Jr(),Kr.innerHTML=ir.map((t,i)=>{let r=pn(Dt,Lt,i);return'<div class="pin-wrap flatmark" id="mark'+(i+1)+'">'+be("home:"+r.num,"<strong>"+r.areaText+"</strong><span>\u2116 "+r.num+" \xB7 "+r.label+'</span><span class="finishLabel">'+r.design.name+"</span>","flatpin glass")+"</div>"}).join(""),_i.innerHTML=Xs("\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u043B\u0430\u043D","Rotate3d"),yn()}function i2(n){_i.innerHTML=Ka(n.map(({name:e,icon:t},i)=>["room:"+i,t,e,ql===i]))}function n2(n){var r;ql=n;let e=Ws('#bottom [data-act^="room:"]');e.forEach((s,a)=>{s.classList.toggle("active",a===n),s.setAttribute("aria-pressed",String(a===n))});let t=e[n];if(!t)return;Kl(t.textContent);let i=t.parentNode;i.scrollWidth>i.clientWidth&&((r=i.scrollTo)==null||r.call(i,{left:t.offsetLeft-(i.clientWidth-t.clientWidth)/2,behavior:gr?"instant":"smooth"}))}function Ga(n,e=!1){pt=Ln[n-1],Dt=pt.b,Lt=pt.f,e||(ql=0),Wr=ql,Di("walk","\u0412\u043D\u0443\u0442\u0440\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u2116 "+n),rn(),Vt.innerHTML=kn("\u041A \u044D\u0442\u0430\u0436\u0443")+'<div class="intro compact residence">'+Ii("\u041A\u043E\u0440\u043F\u0443\u0441 "+Dt+" \xB7 \u042D\u0442\u0430\u0436 "+Lt)+"<h2>\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n+"</h2><p>"+pt.name+" \xB7 "+pt.areaText+" \xB7 \xAB"+pt.design.name+'\xBB</p><div class="row">'+be("finish",we("SwatchBook")+"\u041E\u0442\u0434\u0435\u043B\u043A\u0430","glass pill")+be("plan",we("LandPlot")+"\u041F\u043B\u0430\u043D","glass pill")+oi("fav:"+n,"Heart","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","star")+'</div></div><div class="walkguide glass">'+we("Footprints")+"<span>\u0422\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430 \xB7 \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043F\u043E\u043B, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0439\u0442\u0438</span></div>",gd.insertAdjacentHTML("beforeend",oi("help","CircleHelp","\u041A\u0430\u043A \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","walkhelp")),Ja(),yn()}function r2(){let{num:n}=pt;Di("home","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n),rn(),Vt.innerHTML=kn("\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="intro compact apartment">'+Ii("\u041A\u043E\u0440\u043F\u0443\u0441 "+Dt+" \xB7 \u042D\u0442\u0430\u0436 "+Lt)+"<h2>\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n+"</h2><p>"+pt.name+" \xB7 "+pt.areaText+"</p><p>\u0412\u0438\u0434 "+pt.view.toLowerCase()+'</p><div class="row">'+be("inside",we("Footprints")+"\u0412\u043E\u0439\u0442\u0438 \u0432 3D","solid")+oi("fav:"+n,"Heart","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","star")+"</div></div>",_i.innerHTML=Xs("\u0412\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C","Rotate3d"),Ja(),yn()}var fd=!1,Pm="";function s2(n){Ue!=="tour"&&(fd=mr==="styles",Pm=Ue),Wr=n,Di("tour","\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430, "+(Wr===0?"\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F":"\u0441\u043F\u0430\u043B\u044C\u043D\u044F")),rn(),Vt.innerHTML=kn(fd?"\u041A \u043E\u0442\u0434\u0435\u043B\u043A\u0435":"\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="intro compact">'+Ii("\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \xB7 360\xB0")+"<h2>"+(Wr===0?"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F":"\u0421\u043F\u0430\u043B\u044C\u043D\u044F")+"</h2>"+Xs("\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","MoveHorizontal")+"</div>",_i.innerHTML=Ka([["tour:0","Sofa","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F",Wr===0],["tour:1","BedDouble","\u0421\u043F\u0430\u043B\u044C\u043D\u044F",Wr===1]]),yn()}function a2(n,e,t){xn.hidden=!0,Ue==="estate"&&Et!==1&&Qa(n),Ue==="estate"&&Et===1&&n&&e&&(xn.innerHTML="\u0417\u043E\u043D\u0430 "+Xl[n-1]+" \xB7 \u041A\u043E\u0440\u043F\u0443\u0441 "+n,xn.hidden=!1,xn.style.left=Gt(e,93,innerWidth-93)+"px",xn.style.top=Math.max(t,70)+"px"),Ue==="floor"&&Ws(".flatpin").forEach((i,r)=>i.classList.toggle("over",r+1===n)),Ue==="tower"&&!$r&&(Ws(".level").forEach(i=>i.classList.toggle("over",i.dataset.act==="floor:"+n)),n&&e&&(xn.innerHTML=n+" \u044D\u0442\u0430\u0436 \xB7 4 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",xn.hidden=!1,xn.style.left=Gt(e,85,innerWidth-85)+"px",xn.style.top=Math.max(t,70)+"px"))}function Lm(){if(ai.open)return Md();Ue==="tour"&&fd?(Pm==="walk"?Ga(pt.num,!0):Zr(),md("styles")):Ue==="tour"||Ue==="home"?Ga(pt.num,!0):Ue==="walk"?pd(Lt):Ue==="floor"?dd(Dt,!1):Ue==="tower"&&fr||Ue==="estate"&&Et>=0?yd():(Ue==="tower"||Ue!=="overview")&&Zr()}async function o2(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(tn.requestFullscreen)await tn.requestFullscreen();else throw new Error}catch{tn.classList.toggle("focusmode"),Pe(".fullscreen").innerHTML=we(tn.classList.contains("focusmode")?"Minimize":"Maximize")}}function On(n){let[e,t]=n.split(":"),i=+t;switch(e){case"film":return wm();case"jump":pe!=null&&pe.film&&pe.filmTime(lr[i][0],pe.paused);return;case"pauseFilm":pe!=null&&pe.film&&pe.filmTime(pe.time,!pe.paused);return;case"sports":return Jv(i);case"area":case"amenity":return Xu(e,i);case"lobby":return Zv();case"look":return ld(i);case"switch":return Xa=i,Im();case"visit":return Dt=Xa,fr=!1,pd(i);case"overview":return Zr();case"build":return Am(Number.isFinite(i)?i:0);case"playBuild":return Rm();case"deck":return Tm(i,Pi);case"zone":return Qv(i);case"facade":{$r&&Zl(),Gr=!Gr,pe==null||pe.facade(Gr);let r=Pe(".facade"),s=Gr?"\u0420\u0430\u0437\u0440\u0435\u0437":"\u0424\u0430\u0441\u0430\u0434";r.innerHTML=we(Gr?"Split":"Building2")+"<span>"+s+"</span>",r.title=r.ariaLabel="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C "+s.toLowerCase();return}case"compare":return Ga(pn(Dt,Lt,(pt.i+1)%4).num);case"collection":return md("catalog"),Jl("finish",i+1);case"estate":return yd(Number.isFinite(i)?i:-1);case"tower":return dd(i);case"floor":return pd(i);case"home":return Ga(i);case"plan":return r2();case"room":return pe==null?void 0:pe.goRoom(i);case"inside":return Ga(pt.num,!0);case"tour":return s2(i);case"skip":return Zl();case"replay":return dd(Dt,!0);case"move":return _m(i);case"fullscreen":return o2();case"reset":return Ue==="overview"?$a(!0):pe==null?void 0:pe.reset();case"zoom":return Ue==="overview"?$l(Gt(It+i*.4,1,3),...xi):pe==null?void 0:pe.zoom(i);case"back":return Lm();case"fav":return qv(i);case"close":return Md();case"filter":return Jl(t,Number(n.split(":")[2]));default:return md(e,i)}}document.addEventListener("fullscreenchange",()=>{Pe(".fullscreen")&&(Pe(".fullscreen").innerHTML=we(document.fullscreenElement?"Minimize":"Maximize"))});document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");e&&!e.disabled&&On(e.dataset.act)});document.addEventListener("pointerover",n=>{if(n.pointerType==="touch"||ai.open)return;let e=n.target.closest("[data-tower]");e&&!_n.size&&Qa(+e.dataset.tower);let t=n.target.closest(".level,.flatpin");if(t&&pe){let i=+t.dataset.act.split(":")[1];pe.highlight(Ue==="tower"?i:Ln[i-1].i+1)}});document.addEventListener("pointerout",n=>{n.target.closest("[data-tower]")&&Qa(0),n.target.closest(".level,.flatpin")&&(pe==null||pe.highlight(0))});document.addEventListener("keydown",n=>{if(!ai.open){if(n.key==="Escape"){Ue==="overview"&&It>1?$a(!0):Lm();return}if(Ue==="film"){if(n.target.matches("input,button")||n.ctrlKey||n.altKey||n.metaKey)return;n.code==="Space"&&(n.preventDefault(),On("pauseFilm")),n.key==="ArrowRight"&&On("jump:"+Math.min(jr+1,lr.length-1)),n.key==="ArrowLeft"&&On("jump:"+Math.max(0,jr-1));return}if(Ue==="walk"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&(pe!=null&&pe.walkKey(n.code,!0))){n.preventDefault();return}if(Ue==="lobby"){n.key==="ArrowRight"&&ld(1),n.key==="ArrowLeft"&&ld(-1);return}if((n.key==="+"||n.key==="=")&&On("zoom:1"),n.key==="-"&&On("zoom:-1"),n.key.startsWith("Arrow")){let e={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[n.key];if(!e)return;Ue==="overview"&&e[0]?_m(e[0]):pe==null||pe.rotate(e[0]*.15,e[1]*.08)}}});document.addEventListener("keyup",n=>pe==null?void 0:pe.walkKey(n.code,!1));window.addEventListener("blur",()=>pe==null?void 0:pe.stopWalk());document.addEventListener("visibilitychange",()=>{document.hidden&&(pe==null||pe.stopWalk()),pe!=null&&pe.film&&(pe.reference=0)});window.addEventListener("resize",()=>{if(Ue==="overview"){let n=si;vm(),It===1||si!==n?$a():Ya()}else Ue==="lobby"?ec():pe==null||pe.resize()});gr||location.hash==="#overview"?Zr():wm();function Md(){ai.open&&ai.close(),mr=""}ai.addEventListener("cancel",()=>mr="");ai.addEventListener("click",n=>{n.target===ai&&Md()});function Li(n,e,t=!1){return'<div class="panel-top">'+(t?be("menu",we("ChevronLeft")+"\u041C\u0435\u043D\u044E","menureturn"):Ii(n))+be("close",we("X"),"circle close","\u0417\u0430\u043A\u0440\u044B\u0442\u044C")+'</div><h2 id="modal-heading">'+e+"</h2>"}function l2(){let n=[["about","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435","Info"],["film","\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","Play"],["district","\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430","MapPin"],["sports:1","\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","Circle"],["estate:0","\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438","Trees"],["build","\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430","Layers3"],["styles","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","SwatchBook"],["lobby","\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438","DoorOpen"],["overview","\u041A\u043E\u0440\u043F\u0443\u0441\u0430","Building2"],["estate","3D-\u043C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430","Box"],["lift","\u0412\u044B\u0431\u043E\u0440 \u044D\u0442\u0430\u0436\u0430","Elevator"],["catalog","\u0412\u044B\u0431\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","LayoutGrid"],["favs","\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","Heart"]];return Li("Riva Park","\u041C\u0435\u043D\u044E")+'<nav class="sections">'+n.map(([e,t,i])=>be(e,we(i)+t,"menulink")).join("")+'</nav><div class="subheading">\u0422\u0435\u0440\u0440\u0438\u0442\u043E\u0440\u0438\u044F \u0438 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B</div><div class="places">'+Is.map((e,t)=>be("place:"+t,vd(t)+"<span>"+e.short+"</span>","feature")).join("")+"</div>"}var c2='<div class="metrics"><div><b>3</b>\u043A\u043E\u0440\u043F\u0443\u0441\u0430</div><div><b>168</b>\u043A\u0432\u0430\u0440\u0442\u0438\u0440</div><div><b>3,2 <small>\u043C</small></b>\u043F\u043E\u0442\u043E\u043B\u043A\u0438</div></div>';function h2(){return Li("Riva Park","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435",!0)+'<img class="aboutpic" src="'+Pe("#panorama").src+'" alt="\u0412\u0438\u0434 \u043D\u0430 Riva Park \u0441 \u0432\u043E\u0434\u044B">'+c2+'<p>\u0422\u0440\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u043E\u044F\u0442 \u0432\u0434\u043E\u043B\u044C \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439. \u0418\u0437 \u043E\u043A\u043E\u043D \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u043D\u0430 \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u0432\u0438\u0434\u043D\u0430 \u0440\u0435\u043A\u0430, \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u2014 \u043A\u0440\u043E\u043D\u044B \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u0438 \u043F\u0430\u0440\u043A. \u0412 \u043A\u0430\u0436\u0434\u043E\u043C \u0434\u043E\u043C\u0435 \u043F\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043D\u0430 \u044D\u0442\u0430\u0436\u0435.</p><div class="architecture">'+vt.map(n=>be("tower:"+n.n,"<b>\u041A\u043E\u0440\u043F\u0443\u0441 "+n.n+"</b><span>"+n.levels+" \u044D\u0442\u0430\u0436\u0435\u0439 \xB7 "+Ml(n.levels*4)+"</span>"+we("ArrowUpRight"))).join("")+'</div><h3>\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430</h3><p class="description">\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u0430\u043D \u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u043E\u0432\u044B\u043C \u043A\u0438\u0440\u043F\u0438\u0447\u043E\u043C. \u041D\u0430 \u0444\u0430\u0441\u0430\u0434\u0430\u0445 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0438 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0434\u043E\u043C\u043E\u0432 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438 \u0442\u0451\u043C\u043D\u043E\u0433\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0430 \u043E\u0431\u0440\u0430\u043C\u043B\u044F\u044E\u0442 \u0441\u0442\u0435\u043A\u043B\u043E. \u0412\u0441\u0435 \u0442\u0440\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u043E\u044F\u0442 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0441 \u0432\u0445\u043E\u0434\u0430\u043C\u0438 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0430\u0434\u0430.</p>'+be("build",we("Layers")+"\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430","solid border callout")+be("film",we("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","solid border callout")+'<h3 class="spaced">\u0427\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u043E\u043C\u043E\u043C</h3><p class="description">\u0412 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 \u0440\u0430\u0439\u043E\u043D\u0430 \u2014 \u0434\u0432\u0435 \u0448\u043A\u043E\u043B\u044B \u0438 \u0434\u0432\u0430 \u0434\u0435\u0442\u0441\u043A\u0438\u0445 \u0441\u0430\u0434\u0430. \u0412\u0434\u043E\u043B\u044C \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0441\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442, \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u043D\u0438\u043A\u0430 \u0438 \u0430\u043F\u0442\u0435\u043A\u0430. \u0414\u0430\u043B\u044C\u0448\u0435, \u0437\u0430 \u043F\u0430\u0440\u043A\u043E\u043C, \u2014 \u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430 \u0438 \u0440\u043E\u0434\u0434\u043E\u043C. \u041F\u0443\u043D\u043A\u0442\u044B \u0432\u044B\u0434\u0430\u0447\u0438 Wildberries, Ozon \u0438 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0430\u0440\u043A\u0435\u0442\u0430 \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u044B \u043C\u0435\u0436\u0434\u0443 \u0442\u0440\u0435\u043C\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u043C\u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430\u043C\u0438.</p>'+be("district",we("MapPin")+"\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u0440\u0430\u0439\u043E\u043D\u0430","solid border callout")+'<h3 class="spaced">\u0414\u0432\u043E\u0440 \u0438 \u043A\u0440\u044B\u0448\u0438</h3><p class="description">\u0414\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0432 \u0441\u0430\u0434\u0443 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0436\u043A\u043E\u0439. \u041D\u0430 \u043A\u0440\u044B\u0448\u0435 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C \u0432 \u043C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B, \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u2014 \u0432 \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B, \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u2014 \u0432 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B.</p>'+be("estate:0",we("Trees")+"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438","solid border callout")+be("sports:1",we("Circle")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","solid border callout")+'<h3 class="spaced">\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0441 \u043E\u0442\u0434\u0435\u043B\u043A\u043E\u0439</h3><p class="description">\u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u043E\u0442 45,6 \u0434\u043E 94,8 \u043C\xB2. \u0412 \u043A\u0443\u0445\u043D\u0435-\u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043E\u0441\u0442\u0440\u043E\u0432 \u0438 \u0437\u043E\u043D\u0443 \u043E\u0442\u0434\u044B\u0445\u0430, \u0430 \u0432 \u0442\u0440\u0451\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u043E\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0435 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0432\u0442\u043E\u0440\u0443\u044E \u0441\u043F\u0430\u043B\u044C\u043D\u044E \u043F\u043E\u0434 \u0434\u0435\u0442\u0441\u043A\u0443\u044E \u0438\u043B\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442.</p>'+be("styles",we("SwatchBook")+"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441\u0442\u0438\u043B\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout")+'<h3 class="spaced">\u041F\u0443\u0442\u044C \u0434\u043E\u043C\u043E\u0439</h3><p class="description">\u0421 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0432 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043B\u043E\u0431\u0431\u0438 \u0441 \u0437\u043E\u043D\u043E\u0439 \u0434\u043B\u044F \u0432\u0441\u0442\u0440\u0435\u0447. \u0418\u0437 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0433\u043E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430 \u043B\u0438\u0444\u0442 \u0438\u0434\u0451\u0442 \u043F\u0440\u044F\u043C\u043E \u043D\u0430 \u0436\u0438\u043B\u044B\u0435 \u044D\u0442\u0430\u0436\u0438. \u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0441 \u0434\u0435\u0442\u0441\u043A\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u043E\u0439 \u043D\u0435\u0442 \u0441\u043A\u0432\u043E\u0437\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043C\u0430\u0448\u0438\u043D.</p><h3 class="spaced">\u041F\u0430\u0440\u043A\u0438\u043D\u0433 \u043D\u0430 360 \u043C\u0435\u0441\u0442</h3><p class="description">\u041A \u043A\u0430\u0436\u0434\u043E\u043C\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0443 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u0435\u0442 \u0441\u0432\u043E\u044F \u0437\u043E\u043D\u0430 \u043D\u0430 \u0442\u0440\u0451\u0445 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u044F\u0445. \u0418\u0437 120 \u043C\u0435\u0441\u0442 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 12 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u044B \u0437\u0430\u0440\u044F\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u043C\u0438.</p>'+be("place:1",we("CircleParking")+"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430","solid border callout")+'<div class="linkrow">'+be("estate",we("Box")+"\u041C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430","solid dark")+be("catalog","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","solid border")+'</div><p class="note">Riva Park \u2014 \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442. \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0432\u0438\u0434\u044B \u0438\u0437 \u043E\u043A\u043E\u043D, \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0438 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p>'}function Im(){let n=vt[Xa-1];Pe("#liftOptions").innerHTML='<div class="switches">'+vt.map(e=>be("switch:"+e.n,"\u041A\u043E\u0440\u043F\u0443\u0441 "+e.n,e.n===Xa?"current":"")).join("")+'</div><div class="liftmeta"><b>'+n.levels+' \u044D\u0442\u0430\u0436\u0435\u0439</b><span>\u041F\u043E 4 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043D\u0430 \u044D\u0442\u0430\u0436\u0435</span></div><div class="buttonsLift">'+Array.from({length:n.levels},(e,t)=>t+1).map(e=>be("visit:"+e,e,"","\u042D\u0442\u0430\u0436 "+e+", \u043A\u043E\u0440\u043F\u0443\u0441 "+n.n)).join("")+'</div><p class="description">\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u044D\u0442\u0430\u0436, \u0437\u0430\u0442\u0435\u043C \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0435\u0451 \u0438\u0437\u043D\u0443\u0442\u0440\u0438.</p>'+be("tower:"+n.n,we("Box")+"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u043E\u0440\u043F\u0443\u0441 \u0432 3D","solid dark callout")+'<div class="architecture">'+be("place:1",we("CircleParking")+"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433<span>\u22121, \u22122, \u22123</span>"+we("ChevronRight"))+"</div>"}function u2(n){let e=n==="service";return Li("\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438",e?"\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 24/7":"\u041B\u0430\u0443\u043D\u0436 \u0443 \u043E\u043A\u043D\u0430")+'<div class="detailphoto '+n+'"><img src="'+js.src+'" alt="'+(e?"\u0421\u0442\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430":"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0432 \u043B\u043E\u0431\u0431\u0438")+'"></div>'+(e?'<h3>\u0421\u0442\u043E\u0439\u043A\u0430 \u0443 \u0432\u0445\u043E\u0434\u0430</h3><p class="description">\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442 \u0433\u043E\u0441\u0442\u0435\u0439, \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u0442\u0430\u043A\u0441\u0438 \u0438 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0443. \u0425\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043E \u0437\u0430 \u0441\u0442\u043E\u0439\u043A\u043E\u0439, \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0438\u0444\u0442\u0430\u043C\u0438.</p><h3 class="spaced">\u0414\u043E\u0441\u0442\u0443\u043F \u0432 \u0434\u043E\u043C</h3><p class="description">\u0416\u0438\u0442\u0435\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u044C \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u043C \u043A\u043B\u044E\u0447\u043E\u043C. \u0414\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0443 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430.</p>':'<h3>\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0434\u043B\u044F \u0436\u0438\u0442\u0435\u043B\u0435\u0439</h3><p class="description">\u041C\u044F\u0433\u043A\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430 \u0443 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u0443\u044E \u0430\u043B\u043B\u0435\u044E. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u0442\u044C \u0433\u043E\u0441\u0442\u0435\u0439 \u0438\u043B\u0438 \u0434\u043E\u0436\u0434\u0430\u0442\u044C\u0441\u044F \u043C\u0430\u0448\u0438\u043D\u044B. \u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0440\u0435\u0441\u043B\u0430\u043C\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0434\u043B\u044F \u0437\u0430\u0440\u044F\u0434\u043A\u0438.</p><h3 class="spaced">\u041A\u0430\u043C\u0435\u043D\u044C \u0438 \u0434\u0435\u0440\u0435\u0432\u043E</h3><p class="description">\u0422\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D \u043D\u0430 \u0441\u0442\u0435\u043D\u0430\u0445 \u0441\u043E\u0447\u0435\u0442\u0430\u0435\u0442\u0441\u044F \u0441 \u043E\u0440\u0435\u0445\u043E\u0432\u044B\u043C\u0438 \u043F\u0430\u043D\u0435\u043B\u044F\u043C\u0438. \u0414\u043D\u0451\u043C \u0441\u0432\u0435\u0442 \u043F\u043E\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u043E\u043A\u043D\u0430 \u043F\u043E \u0432\u0441\u0435\u0439 \u0432\u044B\u0441\u043E\u0442\u0435 \u043B\u043E\u0431\u0431\u0438, \u0430 \u0432\u0435\u0447\u0435\u0440\u043E\u043C \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u0430\u044F \u0438\u043D\u0441\u0442\u0430\u043B\u043B\u044F\u0446\u0438\u044F \u0438\u0437 \u0441\u0442\u0435\u043A\u043B\u0430.</p>')+'<div class="linkrow">'+be("lift",we("Elevator")+"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436","solid dark")+be(e?"lounge":"service",e?"\u041B\u0430\u0443\u043D\u0436":"\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436","solid border")+"</div>"}function d2(){return Li("Riva Park","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",!0)+"<p>\u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B.</p>"+xl.map((n,e)=>'<div class="collection"><h3>'+n.name+"</h3>"+p2(n)+"<p>"+n.mood+"</p>"+be("collection:"+e,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \xB7 "+n.name,"solid border")+"</div>").join("")+be("tour:0",we("View")+"\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \u0432 360\xB0","solid dark callout")+'<p class="note">\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u0430 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 \u043E\u0434\u0438\u043D \u043F\u0440\u0438\u043C\u0435\u0440 \u043C\u0435\u0431\u043B\u0438\u0440\u043E\u0432\u043A\u0438. \u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.</p>'}function p2(n){return'<div class="samples '+n.map+'">'+n.materials.map((e,t)=>'<div><i class="swatch texture'+t+'"></i>'+e+"</div>").join("")+"</div>"}function f2(){let n=pt.design,e=[[34.2,18.5,0,6.1,13.6],[37.6,18.4,16.9,6.4,15.5],[30.4,16.8,0,5.6,11.4],[20.1,12.9,0,4.6,8]][pt.i],t=["\u041A\u0443\u0445\u043D\u044F-\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0414\u0435\u0442\u0441\u043A\u0430\u044F","\u0412\u0430\u043D\u043D\u0430\u044F","\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F \u0438 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435"];return Li("\u041A\u043E\u0440\u043F\u0443\u0441 "+Dt+" \xB7 \u042D\u0442\u0430\u0436 "+Lt,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+pt.num)+'<div class="summaryFlat"><strong>'+pt.name+" \xB7 "+pt.areaText+"</strong><span>\u041F\u043E\u0442\u043E\u043B\u043A\u0438 3,2 \u043C \xB7 \u0412\u0438\u0434 "+pt.view.toLowerCase()+"</span></div><h3>\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \xAB"+n.name+'\xBB</h3><p class="description">'+n.mood+'</p><p class="scheme"><i style="background:'+n.accent+'"></i>\u0422\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u2014 '+n.textile+" \xB7 \u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \xAB"+n.lamp+"\xBB</p>"+be("compare",we("DoorOpen")+"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+pn(Dt,Lt,(pt.i+1)%4).num,"solid border")+'<h3 class="spaced">\u041E\u0442\u0434\u0435\u043B\u043A\u0430 \u043E\u0442 \u0437\u0430\u0441\u0442\u0440\u043E\u0439\u0449\u0438\u043A\u0430</h3><p class="description">\u0412 \u0447\u0438\u0441\u0442\u043E\u0432\u0443\u044E \u043E\u0442\u0434\u0435\u043B\u043A\u0443 \u0432\u0445\u043E\u0434\u044F\u0442 \u043E\u043A\u0440\u0430\u0441\u043A\u0430 \u0441\u0442\u0435\u043D, \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u0434\u0432\u0435\u0440\u0438, \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442, \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0438 \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0431\u0440\u0430\u0437\u0435\u0446, \u0447\u0442\u043E\u0431\u044B \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438.</p><div class="finishes '+n.map+'">'+cf(n).map(([i,r,s,a])=>'<details><summary><i class="swatch texture'+a+'"></i><span>'+i+"<small>"+r+"</small></span>"+we("ChevronDown")+"</summary><p>"+s+"</p></details>").join("")+'</div><p>\u041A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u0433\u0430\u0440\u043D\u0438\u0442\u0443\u0440 \u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043A\u0430\u043A \u043E\u043F\u0446\u0438\u044F. \u041C\u0435\u0431\u0435\u043B\u044C, \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440 \u0432 3D \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u043E\u0431\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.</p><h3 class="spaced">\u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0439</h3><dl class="areas">'+e.map((i,r)=>i?"<div><dt>"+t[r]+"</dt><dd>"+i.toFixed(1).replace(".",",")+" \u043C\xB2</dd></div>":"").join("")+'</dl><div class="linkrow">'+be("plan",we("LandPlot")+"\u041F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430","solid dark")+be("close","\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","solid border")+"</div>"+be("styles",we("SwatchBook")+"\u0412\u0441\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout")+'<p class="note">\u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F Riva Park. \u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435, \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u0438 \u0432\u0438\u0434\u044B \u0438\u0437 \u043E\u043A\u043E\u043D \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p>'}function m2(){return Li("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u0432 3D","\u041A\u0430\u043A \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="instructions">'+[["Hand","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."],["Footprints","\u041F\u0440\u043E\u0439\u0442\u0438","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u043D\u0430 \u043F\u043E\u043B\u0443. \u041D\u0430 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 W, A, S, D \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438."],["DoorOpen","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043D\u0438\u0437\u0443 \u044D\u043A\u0440\u0430\u043D\u0430. \u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u043B\u0435\u043D\u0442\u0443 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443."],["Scan","\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438","\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043E\u043B\u0451\u0441\u0438\u043A\u043E \u043C\u044B\u0448\u0438, \u0436\u0435\u0441\u0442 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0438 \xAB+\xBB \u0438 \xAB\u2212\xBB. \u041A\u0440\u0443\u0433\u043E\u0432\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0435\u0440\u043D\u0451\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u043A\u043E\u043C\u043D\u0430\u0442\u044B."]].map(([n,e,t])=>"<div>"+we(n)+"<div><h3>"+e+"</h3><p>"+t+"</p></div></div>").join("")+"</div>"+be("close","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","solid dark callout")}function g2(n){let e=Is[n],[t,i,r,s]=Df[n];return Li("Riva Park",e.title,!0)+vd(n,"large")+'<div class="row pagers">'+Is.map((a,o)=>be("place:"+o,we(a.icon),o===n?"current":"",a.title)).join("")+"</div><h3>"+e.subtitle+'</h3><p class="description">'+e.text+"</p>"+be(n===3?"catalog":"estate:"+n,we(n===3?"LayoutGrid":"Box")+e.action,"solid dark callout")+'<h3 class="spaced">'+t+'</h3><p class="description">'+i+'</p><h3 class="spaced">'+r+'</h3><p class="description">'+s+"</p>"+(n===0?be("sports:1",we("Circle")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","solid border callout")+be("district",we("MapPin")+"\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430","solid border callout"):"")+(n===1?'<p class="note">\u0421\u0445\u0435\u043C\u0430 \u0438 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043C\u0435\u0441\u0442 \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u044B \u0434\u043B\u044F \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438.</p>':"")+(n===3?be("styles",we("SwatchBook")+"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout"):"")}function md(n,e){["district","roofInfo","styles","report","menu","place","favs","about","catalog","lounge","service","lift","finish","help"].includes(n)&&(Ue==="build"&&nn&&Rm(),pe==null||pe.stopWalk(),mr=n,ai.dataset.type=n,n==="styles"&&(gi.innerHTML=d2()),n==="report"&&(gi.innerHTML=e2()+be("film",we("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","solid border callout")),n==="district"&&(gi.innerHTML=Li("Riva Park","\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",!0)+If(),Xu("area",0)),n==="roofInfo"&&(gi.innerHTML=Kv(e)),n==="menu"&&(gi.innerHTML=l2()),n==="about"&&(gi.innerHTML=h2()),n==="place"&&(gi.innerHTML=g2(e)),(n==="lounge"||n==="service")&&(gi.innerHTML=u2(n)),n==="finish"&&(gi.innerHTML=f2()),n==="help"&&(gi.innerHTML=m2()),n==="lift"&&(Xa=Dt,gi.innerHTML=Li("\u041B\u0438\u0444\u0442\u043E\u0432\u043E\u0439 \u0445\u043E\u043B\u043B","\u0412\u044B\u0431\u043E\u0440 \u044D\u0442\u0430\u0436\u0430")+'<div id="liftOptions"></div>',Im()),(n==="catalog"||n==="favs")&&(n==="catalog"&&(vi={b:0,rooms:0,f:0,finish:0}),gi.innerHTML=Li("Riva Park",n==="favs"?"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435":"\u0412\u044B\u0431\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B")+(n==="catalog"?'<div id="filters"></div>':'<p class="favdesc">\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B</p>')+'<div id="results"></div>',n==="catalog"&&Dm(),bd()),ai.open||ai.showModal(),gi.scrollTop=0,ai.scrollTop=0,Pe(".close").focus({preventScroll:!0}))}function Jl(n,e){vi[n]=e,n==="b"&&e>0&&vi.f>vt[e-1].levels&&(vi.f=0),Dm(),bd()}function Dm(){let n=(t,i,r)=>'<div class="selection"><label>'+i+'</label><div class="chips">'+[r,1,2,3].map((s,a)=>be("filter:"+t+":"+a,s,vi[t]===a?"current":"")).join("")+"</div></div>",e=vi.b?vt[vi.b-1].levels:16;Pe("#filters").innerHTML=n("b","\u041A\u043E\u0440\u043F\u0443\u0441","\u0412\u0441\u0435")+n("rooms","\u041A\u043E\u043C\u043D\u0430\u0442","\u0412\u0441\u0435")+'<div class="selection"><label for="selectFloor">\u042D\u0442\u0430\u0436</label><div class="select"><select id="selectFloor"><option value="0">\u041B\u044E\u0431\u043E\u0439</option>'+Array.from({length:e},(t,i)=>'<option value="'+(i+1)+'" '+(vi.f===i+1?"selected":"")+">"+(i+1)+"</option>").join("")+"</select>"+we("ChevronDown")+"</div></div>",Pe("#filters").insertAdjacentHTML("beforeend",'<div class="selection"><label for="selectFinish">\u041E\u0442\u0434\u0435\u043B\u043A\u0430</label><div class="select"><select id="selectFinish"><option value="0">\u041B\u044E\u0431\u0430\u044F</option>'+xl.map((t,i)=>'<option value="'+(i+1)+'" '+(vi.finish===i+1?"selected":"")+">"+t.name+"</option>").join("")+"</select>"+we("ChevronDown")+"</div></div>"),Pe("#selectFinish").onchange=t=>Jl("finish",Number(t.target.value)),Pe("#selectFloor").onchange=t=>Jl("f",Number(t.target.value))}function v2(n){let e=n.w*6,t=46.8,i=n.rooms===1?19.5:22.5,r=n.rooms===3?45:i;return'<svg viewBox="-2 -2 '+(e+4)+" "+(t+4)+'" class="mini" aria-hidden="true"><rect width="'+e+'" height="'+t+'" fill="#eee7da" stroke="currentColor" stroke-width="1.8"/><path d="M0 15.6H'+(i-4)+" M16 0V6M16 10V15.6 M"+i+" 16V46.8 "+(n.rooms===3?"M22 15.6H41 M45 16V46.8":"")+'" fill="none" stroke="currentColor" stroke-width="1.3"/><g fill="#c6b294"><path d="M4 20h11v14H4z M'+(r+3)+" 25h5v15h-5z M"+(e-15)+' 2h13v4h-13z"/><circle cx="'+(e-12)+'" cy="12" r="4"/>'+(n.rooms===3?'<rect x="26" y="20" width="12" height="14"/>':"")+'</g><path d="M2 46.8H'+(e-2)+'" stroke="#719096" stroke-width="1.4" stroke-dasharray="9 3"/></svg>'}function bd(){let n=mr==="favs"?[...Fn].map(e=>Ln[e-1]):Ln.filter(e=>Object.keys(vi).every(t=>!vi[t]||vi[t]===(t==="finish"?e.design.index+1:e[t])));Pe("#results").innerHTML='<div class="resultbar" aria-live="polite">'+Ml(n.length)+(mr==="catalog"&&Object.values(vi).some(Boolean)?be("catalog","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","clear"):"")+"</div>"+(n.length?n.map(e=>'<div class="result">'+be("home:"+e.num,v2(e)+'<span class="property"><b>'+e.label+" \xB7 "+e.areaText+"</b><span>\u041A\u043E\u0440\u043F\u0443\u0441 "+e.b+" \xB7 \u042D\u0442\u0430\u0436 "+e.f+" \xB7 \u2116 "+e.num+'</span><span class="sampleName"><i style="background:'+e.design.accent+'"></i>'+e.design.name+" \xB7 "+e.design.textile+"</span></span>","viewhome","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u2116 "+e.num+" \u0432 3D")+be("fav:"+e.num,we("Heart"),"circle star","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435")+"</div>").join(""):'<div class="empty">'+we("Heart")+"<h3>\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0430\u0448\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B</h3><p>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0435\u0440\u0434\u0446\u0435 \u0443 \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u0432\u0448\u0435\u0439\u0441\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0438.</p>"+be("catalog","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","solid dark")+"</div>"),Ja()}if(!gr&&matchMedia("(hover: hover)").matches){let n=null,e=0,t,i;document.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let s=r.target.closest(".glass,.dock,.pin,.choose,.level,.buttonsLift button,.switches button");n&&s!==n&&(n.style.removeProperty("--light-x"),n.style.removeProperty("--light-y")),n=s,s&&(t=r.clientX,i=r.clientY,e||(e=requestAnimationFrame(()=>{if(e=0,!n)return;let a=n.getBoundingClientRect();n.style.setProperty("--light-x",t-a.left+"px"),n.style.setProperty("--light-y",i-a.top+"px")})))},{passive:!0})}Promise.resolve().then(()=>(pm(),jv)).catch(()=>{});})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
