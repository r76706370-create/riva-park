(()=>{var x0=Object.defineProperty;var Tt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var y0=(n,e)=>{for(var t in e)x0(n,t,{get:e[t],enumerable:!0})};function Gs(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Wt[255&n]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[255&e]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[63&t|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[255&i]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Ft(n,e,t){return Math.max(e,Math.min(t,n))}function Q0(n,e){return(n%e+e)%e}function Bc(n,e,t){return(1-t)*n+t*e}function pa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ri(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}function Af(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function e1(){let n=Ra("canvas");return n.style.display="block",n}function ba(n){n in dp||(dp[n]=!0,console.warn(n))}function Fn(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Rs(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}function Vc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Qh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Wc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Lr.fromArray(n,s);let o=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),h=i.dot(Lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function nh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}function u1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function jo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Bo),n.getVertexPosition(l,Ho),n.getVertexPosition(c,Vo);let h=(function(d,u,p,f,g,m,v,x){let y;if(y=u.side===1?f.intersectTriangle(v,m,g,!0,x):f.intersectTriangle(g,m,v,u.side===0,x),y===null)return null;Wo.copy(x),Wo.applyMatrix4(d.matrixWorld);let _=p.ray.origin.distanceTo(Wo);return _<p.near||_>p.far?null:{distance:_,point:Wo.clone(),object:d}})(n,e,t,i,Bo,Ho,Vo,Rp);if(h){let d=new z;or.getBarycoord(Rp,Bo,Ho,Vo,d),r&&(h.uv=or.getInterpolatedAttribute(r,o,l,c,d,new he)),s&&(h.uv1=or.getInterpolatedAttribute(s,o,l,c,d,new he)),a&&(h.normal=or.getInterpolatedAttribute(a,o,l,c,d,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};or.getNormal(Bo,Ho,Vo,u.normal),h.face=u,h.barycoord=d}return h}function Os(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Jt(n){let e={};for(let t=0;t<n.length;t++){let i=Os(n[t]);for(let r in i)e[r]=i[r]}return e}function Rf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}function Pf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function g1(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}function x1(n,e,t,i,r,s,a){let o=new Oe(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function g(m,v){m.getRGB(qo,Rf(n)),i.buffers.color.setClear(qo.r,qo.g,qo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,g(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,g(o,h)},render:function(m){let v=!1,x=f(m);x===null?g(o,h):x&&x.isColor&&(g(x,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,v){let x=f(v);x&&(x.isCubeTexture||x.mapping===Nl)?(c===void 0&&(c=new lt(new vt(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Os(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,_,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Ur.copy(v.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(Ur)),c.material.toneMapped=qe.getTransfer(x.colorSpace)!==Ke,d===x&&u===x.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=x,u=x.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new lt(new Ia(2,2),new Ii({name:"BackgroundMaterial",uniforms:Os(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=qe.getTransfer(x.colorSpace)!==Ke,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),d===x&&u===x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=x,u=x.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function y1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function c(v){let x=[],y=[],_=[];for(let A=0;A<t;A++)x[A]=0,y[A]=0,_[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let x=0,y=v.length;x<y;x++)v[x]=0}function d(v){u(v,0)}function u(v,x){let y=s.newAttributes,_=s.enabledAttributes,A=s.attributeDivisors;y[v]=1,_[v]===0&&(n.enableVertexAttribArray(v),_[v]=1),A[v]!==x&&(n.vertexAttribDivisor(v,x),A[v]=x)}function p(){let v=s.newAttributes,x=s.enabledAttributes;for(let y=0,_=x.length;y<_;y++)x[y]!==v[y]&&(n.disableVertexAttribArray(y),x[y]=0)}function f(v,x,y,_,A,C,R){R===!0?n.vertexAttribIPointer(v,x,y,A,C):n.vertexAttribPointer(v,x,y,_,A,C)}function g(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,x,y,_,A){let C=!1,R=(function(I,P,L){let T=L.wireframe===!0,O=i[I.id];O===void 0&&(O={},i[I.id]=O);let V=O[P.id];V===void 0&&(V={},O[P.id]=V);let H=V[T];return H===void 0&&(H=c(n.createVertexArray()),V[T]=H),H})(_,y,x);s!==R&&(s=R,o(s.object)),C=(function(I,P,L,T){let O=s.attributes,V=P.attributes,H=0,G=L.getAttributes();for(let X in G)if(G[X].location>=0){let $=O[X],K=V[X];if(K===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),$===void 0||$.attribute!==K||K&&$.data!==K.data)return!0;H++}return s.attributesNum!==H||s.index!==T})(v,_,y,A),C&&(function(I,P,L,T){let O={},V=P.attributes,H=0,G=L.getAttributes();for(let X in G)if(G[X].location>=0){let $=V[X];$===void 0&&(X==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),X==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let K={};K.attribute=$,$&&$.data&&(K.data=$.data),O[X]=K,H++}s.attributes=O,s.attributesNum=H,s.index=T})(v,_,y,A),A!==null&&e.update(A,n.ELEMENT_ARRAY_BUFFER),(C||a)&&(a=!1,(function(I,P,L,T){h();let O=T.attributes,V=L.getAttributes(),H=P.defaultAttributeValues;for(let G in V){let X=V[G];if(X.location>=0){let $=O[G];if($===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let K=$.normalized,ae=$.itemSize,ce=e.get($);if(ce===void 0)continue;let te=ce.buffer,ne=ce.type,le=ce.bytesPerElement,de=ne===n.INT||ne===n.UNSIGNED_INT||$.gpuType===qu;if($.isInterleavedBufferAttribute){let pe=$.data,b=pe.stride,S=$.offset;if(pe.isInstancedInterleavedBuffer){for(let U=0;U<X.locationSize;U++)u(X.location+U,pe.meshPerAttribute);I.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let U=0;U<X.locationSize;U++)d(X.location+U);n.bindBuffer(n.ARRAY_BUFFER,te);for(let U=0;U<X.locationSize;U++)f(X.location+U,ae/X.locationSize,ne,K,b*le,(S+ae/X.locationSize*U)*le,de)}else{if($.isInstancedBufferAttribute){for(let pe=0;pe<X.locationSize;pe++)u(X.location+pe,$.meshPerAttribute);I.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let pe=0;pe<X.locationSize;pe++)d(X.location+pe);n.bindBuffer(n.ARRAY_BUFFER,te);for(let pe=0;pe<X.locationSize;pe++)f(X.location+pe,ae/X.locationSize,ne,K,ae*le,ae/X.locationSize*pe*le,de)}}else if(H!==void 0){let K=H[G];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(X.location,K);break;case 3:n.vertexAttrib3fv(X.location,K);break;case 4:n.vertexAttrib4fv(X.location,K);break;default:n.vertexAttrib1fv(X.location,K)}}}}p()})(v,x,y,_),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))},reset:g,resetDefaultState:m,dispose:function(){g();for(let v in i){let x=i[v];for(let y in x){let _=x[y];for(let A in _)l(_[A].object),delete _[A];delete x[y]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let x=i[v.id];for(let y in x){let _=x[y];for(let A in _)l(_[A].object),delete _[A];delete x[y]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let x in i){let y=i[x];if(y[v.id]===void 0)continue;let _=y[v.id];for(let A in _)l(_[A].object),delete _[A];delete y[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function _1(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,i,1)}}}function M1(n,e,t,i){let r;function s(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===vn||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===Ha&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==hr&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==gn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function b1(n){let e=this,t=null,i=0,r=!1,s=!1,a=new kn,o=new Fe,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,g=null;if(f!==0){if(g=l.value,p!==!0||g===null){let m=u+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,y=u;x!==f;++x,y+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,x=4*v,y=m.clippingState||null;l.value=y,y=c(p,d,x,u);for(let _=0;_!==x;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function w1(n){let e=new WeakMap;function t(r,s){return s===Mh?r.mapping=Ls:s===bh&&(r.mapping=Is),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Mh||s===bh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new nu(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function Np(n,e,t){let i=new zn(n,e,t);return i.texture.mapping=Nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Op(){return new Ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ed(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function kp(){return new Ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ed(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ed(){return`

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
	`}function S1(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Mh||s===bh,o=s===Ls||s===Is;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new vl(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new vl(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function T1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ba("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function E1(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let g=h.array;u=h.version;for(let m=0,v=g.length;m<v;m+=3){let x=g[m+0],y=g[m+1],_=g[m+2];c.push(x,y,y,_,_,x)}}else{if(d===void 0)return;{let g=d.array;u=d.version;for(let m=0,v=g.length/3-1;m<v;m+=3){let x=m+0,y=m+1,_=m+2;c.push(x,y,y,_,_,x)}}}let p=new(Af(c)?ml:fl)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function A1(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function C1(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function R1(n,e,t){let i=new WeakMap,r=new ot;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let I=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;u===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let y=a.attributes.position.count*x,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*_*4*h),C=new pl(A,y,_,h);C.type=gn,C.needsUpdate=!0;let R=4*x;for(let P=0;P<h;P++){let L=g[P],T=m[P],O=v[P],V=y*_*4*P;for(let H=0;H<L.count;H++){let G=H*R;u===!0&&(r.fromBufferAttribute(L,H),A[V+G+0]=r.x,A[V+G+1]=r.y,A[V+G+2]=r.z,A[V+G+3]=0),p===!0&&(r.fromBufferAttribute(T,H),A[V+G+4]=r.x,A[V+G+5]=r.y,A[V+G+6]=r.z,A[V+G+7]=0),f===!0&&(r.fromBufferAttribute(O,H),A[V+G+8]=r.x,A[V+G+9]=r.y,A[V+G+10]=r.z,A[V+G+11]=O.itemSize===4?r.w:1)}}d={count:h,texture:C,size:new he(y,_)},i.set(a,d),a.addEventListener("dispose",I)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function P1(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}function Ws(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=zp[r];if(s===void 0&&(s=new Float32Array(r),zp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Ct(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Rt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kl(n,e){let t=Bp[e];t===void 0&&(t=new Int32Array(e),Bp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function L1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function I1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2fv(this.addr,e),Rt(t,e)}}function D1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;n.uniform3fv(this.addr,e),Rt(t,e)}}function U1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4fv(this.addr,e),Rt(t,e)}}function N1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Gp.set(i),n.uniformMatrix2fv(this.addr,!1,Gp),Rt(t,i)}}function O1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Vp.set(i),n.uniformMatrix3fv(this.addr,!1,Vp),Rt(t,i)}}function k1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ct(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,i))return;Hp.set(i),n.uniformMatrix4fv(this.addr,!1,Hp),Rt(t,i)}}function F1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function z1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2iv(this.addr,e),Rt(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3iv(this.addr,e),Rt(t,e)}}function H1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4iv(this.addr,e),Rt(t,e)}}function V1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function G1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;n.uniform2uiv(this.addr,e),Rt(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;n.uniform3uiv(this.addr,e),Rt(t,e)}}function j1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;n.uniform4uiv(this.addr,e),Rt(t,e)}}function X1(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Fp.compareFunction=515,s=Fp):s=Lf,t.setTexture2D(e||s,r)}function q1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Df,r)}function Y1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Uf,r)}function Z1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||If,r)}function J1(n,e){n.uniform1fv(this.addr,e)}function K1(n,e){let t=Ws(e,this.size,2);n.uniform2fv(this.addr,t)}function $1(n,e){let t=Ws(e,this.size,3);n.uniform3fv(this.addr,t)}function Q1(n,e){let t=Ws(e,this.size,4);n.uniform4fv(this.addr,t)}function eg(n,e){let t=Ws(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tg(n,e){let t=Ws(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ig(n,e){let t=Ws(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ng(n,e){n.uniform1iv(this.addr,e)}function rg(n,e){n.uniform2iv(this.addr,e)}function sg(n,e){n.uniform3iv(this.addr,e)}function ag(n,e){n.uniform4iv(this.addr,e)}function og(n,e){n.uniform1uiv(this.addr,e)}function lg(n,e){n.uniform2uiv(this.addr,e)}function cg(n,e){n.uniform3uiv(this.addr,e)}function hg(n,e){n.uniform4uiv(this.addr,e)}function ug(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);Ct(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Lf,s[a])}function dg(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);Ct(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Df,s[a])}function pg(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);Ct(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Uf,s[a])}function fg(n,e,t){let i=this.cache,r=e.length,s=kl(t,r);Ct(i,s)||(n.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||If,s[a])}function Wp(n,e){n.seq.push(e),n.map[e.id]=e}function mg(n,e,t){let i=n.name,r=i.length;for(dh.lastIndex=0;;){let s=dh.exec(i),a=dh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Wp(t,c===void 0?new ru(o,n,e):new su(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new au(o),Wp(t,h)),t=h}}}function jp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function qp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function vg(n,e){let t=(function(i){qe._getMatrix(Xp,qe.workingColorSpace,i);let r=`mat3( ${Xp.elements.map((s=>s.toFixed(4)))} )`;switch(qe.getTransfer(i)){case Ol:return[r,"LinearTransferOETF"];case Ke:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function xg(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function yg(){return qe.getLuminanceCoefficients(Zo),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Zo.x.toFixed(4)}, ${Zo.y.toFixed(4)}, ${Zo.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ya(n){return n!==""}function Yp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Zp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function ou(n){return n.replace(_g,bg)}function bg(n,e){let t=He[e];if(t===void 0){let i=Mg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return ou(t)}function Jp(n){return n.replace(wg,Sg)}function Sg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Tg(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(T){let O="SHADOWMAP_TYPE_BASIC";return T.shadowMapType===1?O="SHADOWMAP_TYPE_PCF":T.shadowMapType===2?O="SHADOWMAP_TYPE_PCF_SOFT":T.shadowMapType===3&&(O="SHADOWMAP_TYPE_VSM"),O})(t),c=(function(T){let O="ENVMAP_TYPE_CUBE";if(T.envMap)switch(T.envMapMode){case Ls:case Is:O="ENVMAP_TYPE_CUBE";break;case Nl:O="ENVMAP_TYPE_CUBE_UV"}return O})(t),h=(function(T){let O="ENVMAP_MODE_REFLECTION";return T.envMap&&T.envMapMode===Is&&(O="ENVMAP_MODE_REFRACTION"),O})(t),d=(function(T){let O="ENVMAP_BLENDING_NONE";if(T.envMap)switch(T.combine){case 0:O="ENVMAP_BLENDING_MULTIPLY";break;case 1:O="ENVMAP_BLENDING_MIX";break;case 2:O="ENVMAP_BLENDING_ADD"}return O})(t),u=(function(T){let O=T.envMapCubeUVHeight;if(O===null)return null;let V=Math.log2(O)-2,H=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:H,maxMip:V}})(t),p=(function(T){return[T.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",T.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)})(t),f=(function(T){let O=[];for(let V in T){let H=T[V];H!==!1&&O.push("#define "+V+" "+H)}return O.join(`
`)})(s),g=r.createProgram(),m,v,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ya).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ya).join(`
`),v.length>0&&(v+=`
`)):(m=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),v=[Kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?He.tonemapping_pars_fragment:"",t.toneMapping!==0?xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,vg("linearToOutputTexel",t.outputColorSpace),yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),a=ou(a),a=Yp(a,t),a=Zp(a,t),o=ou(o),o=Yp(o,t),o=Zp(o,t),a=Jp(a),o=Jp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===up?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=x+m+a,_=x+v+o,A=jp(r,r.VERTEX_SHADER,y),C=jp(r,r.FRAGMENT_SHADER,_);function R(T){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(g).trim(),V=r.getShaderInfoLog(A).trim(),H=r.getShaderInfoLog(C).trim(),G=!0,X=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,A,C);else{let $=qp(r,A,"vertex"),K=qp(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+O+`
`+$+`
`+K)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):V!==""&&H!==""||(X=!1);X&&(T.diagnostics={runnable:G,programLog:O,vertexShader:{log:V,prefix:m},fragmentShader:{log:H,prefix:v}})}r.deleteShader(A),r.deleteShader(C),I=new Ps(r,g),P=(function(O,V){let H={},G=O.getProgramParameter(V,O.ACTIVE_ATTRIBUTES);for(let X=0;X<G;X++){let $=O.getActiveAttrib(V,X),K=$.name,ae=1;$.type===O.FLOAT_MAT2&&(ae=2),$.type===O.FLOAT_MAT3&&(ae=3),$.type===O.FLOAT_MAT4&&(ae=4),H[K]={type:$.type,location:O.getAttribLocation(V,K),locationSize:ae}}return H})(r,g)}let I,P;r.attachShader(g,A),r.attachShader(g,C),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return I===void 0&&R(this),I},this.getAttributes=function(){return P===void 0&&R(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(g,37297)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=C,this}function Ag(n,e,t,i,r,s,a){let o=new Pa,l=new lu,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,x,y,_){let A=y.fog,C=_.geometry,R=m.isMeshStandardMaterial?y.environment:null,I=(m.isMeshStandardMaterial?t:e).get(m.envMap||R),P=I&&I.mapping===Nl?I.image.height:null,L=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let T=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,O=T!==void 0?T.length:0,V,H,G,X,$=0;if(C.morphAttributes.position!==void 0&&($=1),C.morphAttributes.normal!==void 0&&($=2),C.morphAttributes.color!==void 0&&($=3),L){let Yt=fn[L];V=Yt.vertexShader,H=Yt.fragmentShader}else V=m.vertexShader,H=m.fragmentShader,l.update(m),G=l.getVertexShaderID(m),X=l.getFragmentShaderID(m);let K=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),ce=_.isInstancedMesh===!0,te=_.isBatchedMesh===!0,ne=!!m.map,le=!!m.matcap,de=!!I,pe=!!m.aoMap,b=!!m.lightMap,S=!!m.bumpMap,U=!!m.normalMap,F=!!m.displacementMap,M=!!m.emissiveMap,E=!!m.metalnessMap,w=!!m.roughnessMap,D=m.anisotropy>0,N=m.clearcoat>0,W=m.dispersion>0,B=m.iridescence>0,j=m.sheen>0,Z=m.transmission>0,J=D&&!!m.anisotropyMap,ee=N&&!!m.clearcoatMap,re=N&&!!m.clearcoatNormalMap,fe=N&&!!m.clearcoatRoughnessMap,xe=B&&!!m.iridescenceMap,Se=B&&!!m.iridescenceThicknessMap,ye=j&&!!m.sheenColorMap,me=j&&!!m.sheenRoughnessMap,Ae=!!m.specularMap,Re=!!m.specularColorMap,Ie=!!m.specularIntensityMap,ge=Z&&!!m.transmissionMap,Ne=Z&&!!m.thicknessMap,je=!!m.gradientMap,Ht=!!m.alphaMap,Vt=m.alphaTest>0,_t=!!m.alphaHash,Gt=!!m.extensions,mi=0;m.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(mi=n.toneMapping));let q={shaderID:L,shaderType:m.type,shaderName:m.name,vertexShader:V,fragmentShader:H,defines:m.defines,customVertexShaderID:G,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:te,batchingColor:te&&_._colorsTexture!==null,instancing:ce,instancingColor:ce&&_.instanceColor!==null,instancingMorph:ce&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Vs,alphaToCoverage:!!m.alphaToCoverage,map:ne,matcap:le,envMap:de,envMapMode:de&&I.mapping,envMapCubeUVHeight:P,aoMap:pe,lightMap:b,bumpMap:S,normalMap:U,displacementMap:u&&F,emissiveMap:M,normalMapObjectSpace:U&&m.normalMapType===1,normalMapTangentSpace:U&&m.normalMapType===0,metalnessMap:E,roughnessMap:w,anisotropy:D,anisotropyMap:J,clearcoat:N,clearcoatMap:ee,clearcoatNormalMap:re,clearcoatRoughnessMap:fe,dispersion:W,iridescence:B,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:j,sheenColorMap:ye,sheenRoughnessMap:me,specularMap:Ae,specularColorMap:Re,specularIntensityMap:Ie,transmission:Z,transmissionMap:ge,thicknessMap:Ne,gradientMap:je,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:Ht,alphaTest:Vt,alphaHash:_t,combine:m.combine,mapUv:ne&&g(m.map.channel),aoMapUv:pe&&g(m.aoMap.channel),lightMapUv:b&&g(m.lightMap.channel),bumpMapUv:S&&g(m.bumpMap.channel),normalMapUv:U&&g(m.normalMap.channel),displacementMapUv:F&&g(m.displacementMap.channel),emissiveMapUv:M&&g(m.emissiveMap.channel),metalnessMapUv:E&&g(m.metalnessMap.channel),roughnessMapUv:w&&g(m.roughnessMap.channel),anisotropyMapUv:J&&g(m.anisotropyMap.channel),clearcoatMapUv:ee&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:re&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&g(m.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:me&&g(m.sheenRoughnessMap.channel),specularMapUv:Ae&&g(m.specularMap.channel),specularColorMapUv:Re&&g(m.specularColorMap.channel),specularIntensityMapUv:Ie&&g(m.specularIntensityMap.channel),transmissionMapUv:ge&&g(m.transmissionMap.channel),thicknessMapUv:Ne&&g(m.thicknessMap.channel),alphaMapUv:Ht&&g(m.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(U||D),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!C.attributes.uv&&(ne||Ht),fog:!!A,useFog:m.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ae,skinning:_.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:$,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:mi,decodeVideoTexture:ne&&m.map.isVideoTexture===!0&&qe.getTransfer(m.map.colorSpace)===Ke,decodeVideoTextureEmissive:M&&m.emissiveMap.isVideoTexture===!0&&qe.getTransfer(m.emissiveMap.colorSpace)===Ke,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Gt&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&m.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)v.push(x),v.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)})(v,m),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)})(v,m),v.push(n.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],x;if(v){let y=fn[v];x=p1.clone(y.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,v){let x;for(let y=0,_=h.length;y<_;y++){let A=h[y];if(A.cacheKey===v){x=A,++x.usedTimes;break}}return x===void 0&&(x=new Tg(n,v,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Cg(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function Rg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $p(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qp(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,d){let u=n[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},n[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Rg),i.length>1&&i.sort(o||$p),r.length>1&&r.sort(o||$p)}}}function Pg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Qp,n.set(e,[r])):t>=i.length?(r=new Qp,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Lg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Oe};break;case"SpotLight":t={position:new z,direction:new z,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new z,halfWidth:new z,halfHeight:new z}}return n[e.id]=t,t}}}function Dg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ug(n){let e=new Lg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new z);let r=new z,s=new Ee,a=new Ee;return{setup:function(o){let l=0,c=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,u=0,p=0,f=0,g=0,m=0,v=0,x=0,y=0,_=0,A=0;o.sort(Dg);for(let R=0,I=o.length;R<I;R++){let P=o[R],L=P.color,T=P.intensity,O=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=L.r*T,c+=L.g*T,h+=L.b*T;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],T);A++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,X=t.get(P);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=P.shadow.matrix,m++}i.directional[d]=H,d++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(L).multiplyScalar(T),H.distance=O,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[p]=H;let G=P.shadow;if(P.map&&(i.spotLightMap[y]=P.map,y++,G.updateMatrices(P),P.castShadow&&_++),i.spotLightMatrix[p]=G.matrix,P.castShadow){let X=t.get(P);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,i.spotShadow[p]=X,i.spotShadowMap[p]=V,x++}p++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(L).multiplyScalar(T),H.halfWidth.set(.5*P.width,0,0),H.halfHeight.set(0,.5*P.height,0),i.rectArea[f]=H,f++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let G=P.shadow,X=t.get(P);X.shadowIntensity=G.intensity,X.shadowBias=G.bias,X.shadowNormalBias=G.normalBias,X.shadowRadius=G.radius,X.shadowMapSize=G.mapSize,X.shadowCameraNear=G.camera.near,X.shadowCameraFar=G.camera.far,i.pointShadow[u]=X,i.pointShadowMap[u]=V,i.pointShadowMatrix[u]=P.shadow.matrix,v++}i.point[u]=H,u++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(T),H.groundColor.copy(P.groundColor).multiplyScalar(T),i.hemi[g]=H,g++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let C=i.hash;C.directionalLength===d&&C.pointLength===u&&C.spotLength===p&&C.rectAreaLength===f&&C.hemiLength===g&&C.numDirectionalShadows===m&&C.numPointShadows===v&&C.numSpotShadows===x&&C.numSpotMaps===y&&C.numLightProbes===A||(i.directional.length=d,i.spot.length=p,i.rectArea.length=f,i.point.length=u,i.hemi.length=g,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+y-_,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=A,C.directionalLength=d,C.pointLength=u,C.spotLength=p,C.rectAreaLength=f,C.hemiLength=g,C.numDirectionalShadows=m,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=y,C.numLightProbes=A,i.version=Ig++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let g=0,m=o.length;g<m;g++){let v=o[g];if(v.isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),c++}else if(v.isSpotLight){let x=i.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let x=i.rectArea[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*v.width,0,0),x.halfHeight.set(0,.5*v.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),p++}}},state:i}}function ef(n){let e=new Ug(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function Ng(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new ef(n),e.set(t,[s])):i>=r.length?(s=new ef(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function Og(n,e,t){let i=new ks,r=new he,s=new he,a=new ot,o=new hu({depthPacking:3201}),l=new uu,c={},h=t.maxTextureSize,d={[Xu]:1,[_0]:0,[ai]:2},u=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new et;f.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new lt(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function x(C,R){let I=e.update(g);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new zn(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,I,u,g,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,I,p,g,null)}function y(C,R,I,P){let L=null,T=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(T!==void 0)L=T;else if(L=I.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let O=L.uuid,V=R.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let G=H[V];G===void 0&&(G=L.clone(),H[V]=G,R.addEventListener("dispose",A)),L=G}return L.visible=R.visible,L.wireframe=R.wireframe,L.side=P===3?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:d[R.side],L.alphaMap=R.alphaMap,L.alphaTest=R.alphaTest,L.map=R.map,L.clipShadows=R.clipShadows,L.clippingPlanes=R.clippingPlanes,L.clipIntersection=R.clipIntersection,L.displacementMap=R.displacementMap,L.displacementScale=R.displacementScale,L.displacementBias=R.displacementBias,L.wireframeLinewidth=R.wireframeLinewidth,L.linewidth=R.linewidth,I.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(n.properties.get(L).light=I),L}function _(C,R,I,P,L){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&L===3)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);let O=e.update(C),V=C.material;if(Array.isArray(V)){let H=O.groups;for(let G=0,X=H.length;G<X;G++){let $=H[G],K=V[$.materialIndex];if(K&&K.visible){let ae=y(C,K,P,L);C.onBeforeShadow(n,C,R,I,O,ae,$),n.renderBufferDirect(I,null,O,ae,C,$),C.onAfterShadow(n,C,R,I,O,ae,$)}}}else if(V.visible){let H=y(C,V,P,L);C.onBeforeShadow(n,C,R,I,O,H,null),n.renderBufferDirect(I,null,O,H,C,null),C.onAfterShadow(n,C,R,I,O,H,null)}}let T=C.children;for(let O=0,V=T.length;O<V;O++)_(T[O],R,I,P,L)}function A(C){C.target.removeEventListener("dispose",A);for(let R in c){let I=c[R],P=C.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}this.render=function(C,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let P=n.getRenderTarget(),L=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),O=n.state;O.setBlending(0),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=v!==3&&this.type===3,H=v===3&&this.type!==3;for(let G=0,X=C.length;G<X;G++){let $=C[G],K=$.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let ae=K.getFrameExtents();if(r.multiply(ae),s.copy(K.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ae.x),r.x=s.x*ae.x,K.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ae.y),r.y=s.y*ae.y,K.mapSize.y=s.y)),K.map===null||V===!0||H===!0){let te=this.type!==3?{minFilter:rn,magFilter:rn}:{};K.map!==null&&K.map.dispose(),K.map=new zn(r.x,r.y,te),K.map.texture.name=$.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let ce=K.getViewportCount();for(let te=0;te<ce;te++){let ne=K.getViewport(te);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),O.viewport(a),K.updateMatrices($,te),i=K.getFrustum(),_(R,I,K.camera,$,this.type)}K.isPointLightShadow!==!0&&this.type===3&&x(K,I),K.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(P,L,T)}}function Fg(n,e){let t=new function(){let w=!1,D=new ot,N=null,W=new ot(0,0,0,0);return{setMask:function(B){N===B||w||(n.colorMask(B,B,B,B),N=B)},setLocked:function(B){w=B},setClear:function(B,j,Z,J,ee){ee===!0&&(B*=J,j*=J,Z*=J),D.set(B,j,Z,J),W.equals(D)===!1&&(n.clearColor(B,j,Z,J),W.copy(D))},reset:function(){w=!1,N=null,W.set(-1,0,0,0)}}},i=new function(){let w=!1,D=!1,N=null,W=null,B=null;return{setReversed:function(j){if(D!==j){let Z=e.get("EXT_clip_control");D?Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.ZERO_TO_ONE_EXT):Z.clipControlEXT(Z.LOWER_LEFT_EXT,Z.NEGATIVE_ONE_TO_ONE_EXT);let J=B;B=null,this.setClear(J)}D=j},getReversed:function(){return D},setTest:function(j){j?de(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(j){N===j||w||(n.depthMask(j),N=j)},setFunc:function(j){if(D&&(j=kg[j]),W!==j){switch(j){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}W=j}},setLocked:function(j){w=j},setClear:function(j){B!==j&&(D&&(j=1-j),n.clearDepth(j),B=j)},reset:function(){w=!1,N=null,W=null,B=null,D=!1}}},r=new function(){let w=!1,D=null,N=null,W=null,B=null,j=null,Z=null,J=null,ee=null;return{setTest:function(re){w||(re?de(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(re){D===re||w||(n.stencilMask(re),D=re)},setFunc:function(re,fe,xe){N===re&&W===fe&&B===xe||(n.stencilFunc(re,fe,xe),N=re,W=fe,B=xe)},setOp:function(re,fe,xe){j===re&&Z===fe&&J===xe||(n.stencilOp(re,fe,xe),j=re,Z=fe,J=xe)},setLocked:function(re){w=re},setClear:function(re){ee!==re&&(n.clearStencil(re),ee=re)},reset:function(){w=!1,D=null,N=null,W=null,B=null,j=null,Z=null,J=null,ee=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,x=null,y=null,_=new Oe(0,0,0),A=0,C=!1,R=null,I=null,P=null,L=null,T=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,H=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=H>=2);let X=null,$={},K=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),ce=new ot().fromArray(K),te=new ot().fromArray(ae);function ne(w,D,N,W){let B=new Uint8Array(4),j=n.createTexture();n.bindTexture(w,j),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Z=0;Z<N;Z++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(D,0,n.RGBA,1,1,W,0,n.RGBA,n.UNSIGNED_BYTE,B):n.texImage2D(D+Z,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,B);return j}let le={};function de(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function pe(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}le[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),de(n.DEPTH_TEST),i.setFunc(3),F(!1),M(1),de(n.CULL_FACE),U(0);let b={[kr]:n.FUNC_ADD,[M0]:n.FUNC_SUBTRACT,[b0]:n.FUNC_REVERSE_SUBTRACT};b[103]=n.MIN,b[104]=n.MAX;let S={[w0]:n.ZERO,[S0]:n.ONE,[T0]:n.SRC_COLOR,[yh]:n.SRC_ALPHA,[L0]:n.SRC_ALPHA_SATURATE,[R0]:n.DST_COLOR,[A0]:n.DST_ALPHA,[E0]:n.ONE_MINUS_SRC_COLOR,[_h]:n.ONE_MINUS_SRC_ALPHA,[P0]:n.ONE_MINUS_DST_COLOR,[C0]:n.ONE_MINUS_DST_ALPHA,[I0]:n.CONSTANT_COLOR,[D0]:n.ONE_MINUS_CONSTANT_COLOR,[U0]:n.CONSTANT_ALPHA,[N0]:n.ONE_MINUS_CONSTANT_ALPHA};function U(w,D,N,W,B,j,Z,J,ee,re){if(w!==0){if(u===!1&&(de(n.BLEND),u=!0),w===5)B=B||D,j=j||N,Z=Z||W,D===f&&B===v||(n.blendEquationSeparate(b[D],b[B]),f=D,v=B),N===g&&W===m&&j===x&&Z===y||(n.blendFuncSeparate(S[N],S[W],S[j],S[Z]),g=N,m=W,x=j,y=Z),J.equals(_)!==!1&&ee===A||(n.blendColor(J.r,J.g,J.b,ee),_.copy(J),A=ee),p=w,C=!1;else if(w!==p||re!==C){if(f===kr&&v===kr||(n.blendEquation(n.FUNC_ADD),f=kr,v=kr),re)switch(w){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}g=null,m=null,x=null,y=null,_.set(0,0,0),A=0,p=w,C=re}}else u===!0&&(pe(n.BLEND),u=!1)}function F(w){R!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),R=w)}function M(w){w!==0?(de(n.CULL_FACE),w!==I&&(w===1?n.cullFace(n.BACK):w===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),I=w}function E(w,D,N){w?(de(n.POLYGON_OFFSET_FILL),L===D&&T===N||(n.polygonOffset(D,N),L=D,T=N)):pe(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:de,disable:pe,bindFramebuffer:function(w,D){return l[w]!==D&&(n.bindFramebuffer(w,D),l[w]=D,w===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=D),w===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=D),!0)},drawBuffers:function(w,D){let N=h,W=!1;if(w){N=c.get(D),N===void 0&&(N=[],c.set(D,N));let B=w.textures;if(N.length!==B.length||N[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Z=B.length;j<Z;j++)N[j]=n.COLOR_ATTACHMENT0+j;N.length=B.length,W=!0}}else N[0]!==n.BACK&&(N[0]=n.BACK,W=!0);W&&n.drawBuffers(N)},useProgram:function(w){return d!==w&&(n.useProgram(w),d=w,!0)},setBlending:U,setMaterial:function(w,D){w.side===2?pe(n.CULL_FACE):de(n.CULL_FACE);let N=w.side===1;D&&(N=!N),F(N),w.blending===1&&w.transparent===!1?U(0):U(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let W=w.stencilWrite;r.setTest(W),W&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),E(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:M,setLineWidth:function(w){w!==P&&(V&&n.lineWidth(w),P=w)},setPolygonOffset:E,setScissorTest:function(w){w?de(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+O-1),X!==w&&(n.activeTexture(w),X=w)},bindTexture:function(w,D,N){N===void 0&&(N=X===null?n.TEXTURE0+O-1:X);let W=$[N];W===void 0&&(W={type:void 0,texture:void 0},$[N]=W),W.type===w&&W.texture===D||(X!==N&&(n.activeTexture(N),X=N),n.bindTexture(w,D||le[w]),W.type=w,W.texture=D)},unbindTexture:function(){let w=$[X];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,D){let N=a.get(D);N===void 0&&(N=new WeakMap,a.set(D,N));let W=N.get(w);W===void 0&&(W=n.getUniformBlockIndex(D,w.name),N.set(w,W))},uniformBlockBinding:function(w,D){let N=a.get(D).get(w);s.get(D)!==N&&(n.uniformBlockBinding(D,N,w.__bindingPointIndex),s.set(D,N))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){ce.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),ce.copy(w))},viewport:function(w){te.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),te.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},X=null,$={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,g=null,m=null,v=null,x=null,y=null,_=new Oe(0,0,0),A=0,C=!1,R=null,I=null,P=null,L=null,T=null,ce.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function tf(n,e,t,i){let r=(function(s){switch(s){case hr:case xf:return{byteLength:1,components:1};case Aa:case yf:case Ha:return{byteLength:2,components:1};case Yu:case Zu:return{byteLength:2,components:4};case Br:case qu:case gn:return{byteLength:4,components:1};case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case Mf:case wf:return n*e;case Sf:return n*e*2;case Ju:case Ku:return n*e/r.components*r.byteLength;case Tf:case $u:return n*e*2/r.components*r.byteLength;case bf:return n*e*3/r.components*r.byteLength;case vn:case Qu:return n*e*4/r.components*r.byteLength;case rl:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Ch:return Math.max(n,16)*Math.max(e,8)/4;case Th:case Ah:return Math.max(n,8)*Math.max(e,8)/2;case Rh:case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lh:case Ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ll:case Xh:case qh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ef:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zh:case Jh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zg(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,S){return p?new OffscreenCanvas(b,S):Ra("canvas")}function g(b,S,U){let F=1,M=pe(b);if((M.width>U||M.height>U)&&(F=U/Math.max(M.width,M.height)),F<1){if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap||typeof VideoFrame!="undefined"&&b instanceof VideoFrame){let E=Math.floor(F*M.width),w=Math.floor(F*M.height);d===void 0&&(d=f(E,w));let D=S?f(E,w):d;return D.width=E,D.height=w,D.getContext("2d").drawImage(b,0,0,E,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+E+"x"+w+")."),D}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),b}return b}function m(b){return b.generateMipmaps}function v(b){n.generateMipmap(b)}function x(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(b,S,U,F,M=!1){if(b!==null){if(n[b]!==void 0)return n[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let E=S;if(S===n.RED&&(U===n.FLOAT&&(E=n.R32F),U===n.HALF_FLOAT&&(E=n.R16F),U===n.UNSIGNED_BYTE&&(E=n.R8)),S===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(E=n.R8UI),U===n.UNSIGNED_SHORT&&(E=n.R16UI),U===n.UNSIGNED_INT&&(E=n.R32UI),U===n.BYTE&&(E=n.R8I),U===n.SHORT&&(E=n.R16I),U===n.INT&&(E=n.R32I)),S===n.RG&&(U===n.FLOAT&&(E=n.RG32F),U===n.HALF_FLOAT&&(E=n.RG16F),U===n.UNSIGNED_BYTE&&(E=n.RG8)),S===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(E=n.RG8UI),U===n.UNSIGNED_SHORT&&(E=n.RG16UI),U===n.UNSIGNED_INT&&(E=n.RG32UI),U===n.BYTE&&(E=n.RG8I),U===n.SHORT&&(E=n.RG16I),U===n.INT&&(E=n.RG32I)),S===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(E=n.RGB8UI),U===n.UNSIGNED_SHORT&&(E=n.RGB16UI),U===n.UNSIGNED_INT&&(E=n.RGB32UI),U===n.BYTE&&(E=n.RGB8I),U===n.SHORT&&(E=n.RGB16I),U===n.INT&&(E=n.RGB32I)),S===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(E=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(E=n.RGBA16UI),U===n.UNSIGNED_INT&&(E=n.RGBA32UI),U===n.BYTE&&(E=n.RGBA8I),U===n.SHORT&&(E=n.RGBA16I),U===n.INT&&(E=n.RGBA32I)),S===n.RGB&&U===n.UNSIGNED_INT_5_9_9_9_REV&&(E=n.RGB9_E5),S===n.RGBA){let w=M?Ol:qe.getTransfer(F);U===n.FLOAT&&(E=n.RGBA32F),U===n.HALF_FLOAT&&(E=n.RGBA16F),U===n.UNSIGNED_BYTE&&(E=w===Ke?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(E=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(E=n.RGB5_A1)}return E!==n.R16F&&E!==n.R32F&&E!==n.RG16F&&E!==n.RG32F&&E!==n.RGBA16F&&E!==n.RGBA32F||e.get("EXT_color_buffer_float"),E}function _(b,S){let U;return b?S===null||S===Br||S===Ds?U=n.DEPTH24_STENCIL8:S===gn?U=n.DEPTH32F_STENCIL8:S===Aa&&(U=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Br||S===Ds?U=n.DEPTH_COMPONENT24:S===gn?U=n.DEPTH_COMPONENT32F:S===Aa&&(U=n.DEPTH_COMPONENT16),U}function A(b,S){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==rn&&b.minFilter!==$t?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function C(b){let S=b.target;S.removeEventListener("dispose",C),(function(U){let F=i.get(U);if(F.__webglInit===void 0)return;let M=U.source,E=u.get(M);if(E){let w=E[F.__cacheKey];w.usedTimes--,w.usedTimes===0&&I(U),Object.keys(E).length===0&&u.delete(M)}i.remove(U)})(S),S.isVideoTexture&&h.delete(S)}function R(b){let S=b.target;S.removeEventListener("dispose",R),(function(U){let F=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let E=0;E<6;E++){if(Array.isArray(F.__webglFramebuffer[E]))for(let w=0;w<F.__webglFramebuffer[E].length;w++)n.deleteFramebuffer(F.__webglFramebuffer[E][w]);else n.deleteFramebuffer(F.__webglFramebuffer[E]);F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer[E])}else{if(Array.isArray(F.__webglFramebuffer))for(let E=0;E<F.__webglFramebuffer.length;E++)n.deleteFramebuffer(F.__webglFramebuffer[E]);else n.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&n.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let E=0;E<F.__webglColorRenderbuffer.length;E++)F.__webglColorRenderbuffer[E]&&n.deleteRenderbuffer(F.__webglColorRenderbuffer[E]);F.__webglDepthRenderbuffer&&n.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let M=U.textures;for(let E=0,w=M.length;E<w;E++){let D=i.get(M[E]);D.__webglTexture&&(n.deleteTexture(D.__webglTexture),a.memory.textures--),i.remove(M[E])}i.remove(U)})(S)}function I(b){let S=i.get(b);n.deleteTexture(S.__webglTexture);let U=b.source;delete u.get(U)[S.__cacheKey],a.memory.textures--}let P=0;function L(b,S){let U=i.get(b);if(b.isVideoTexture&&(function(F){let M=a.render.frame;h.get(F)!==M&&(h.set(F,M),F.update())})(b),b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){let F=b.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void X(U,b,S);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+S)}let T={[wh]:n.REPEAT,[Ea]:n.CLAMP_TO_EDGE,[Sh]:n.MIRRORED_REPEAT},O={[rn]:n.NEAREST,[W0]:n.NEAREST_MIPMAP_NEAREST,[Ro]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[Fc]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},V={[j0]:n.NEVER,[$0]:n.ALWAYS,[X0]:n.LESS,[Y0]:n.LEQUAL,[q0]:n.EQUAL,[K0]:n.GEQUAL,[Z0]:n.GREATER,[J0]:n.NOTEQUAL};function H(b,S){if(S.type!==gn||e.has("OES_texture_float_linear")!==!1||S.magFilter!==$t&&S.magFilter!==Fc&&S.magFilter!==Ro&&S.magFilter!==Li&&S.minFilter!==$t&&S.minFilter!==Fc&&S.minFilter!==Ro&&S.minFilter!==Li||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(b,n.TEXTURE_WRAP_S,T[S.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,T[S.wrapT]),b!==n.TEXTURE_3D&&b!==n.TEXTURE_2D_ARRAY||n.texParameteri(b,n.TEXTURE_WRAP_R,T[S.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,O[S.magFilter]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,O[S.minFilter]),S.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,V[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===rn||S.minFilter!==Ro&&S.minFilter!==Li||S.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function G(b,S){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",C));let F=S.source,M=u.get(F);M===void 0&&(M={},u.set(F,M));let E=(function(w){let D=[];return D.push(w.wrapS),D.push(w.wrapT),D.push(w.wrapR||0),D.push(w.magFilter),D.push(w.minFilter),D.push(w.anisotropy),D.push(w.internalFormat),D.push(w.format),D.push(w.type),D.push(w.generateMipmaps),D.push(w.premultiplyAlpha),D.push(w.flipY),D.push(w.unpackAlignment),D.push(w.colorSpace),D.join()})(S);if(E!==b.__cacheKey){M[E]===void 0&&(M[E]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),M[E].usedTimes++;let w=M[b.__cacheKey];w!==void 0&&(M[b.__cacheKey].usedTimes--,w.usedTimes===0&&I(S)),b.__cacheKey=E,b.__webglTexture=M[E].texture}return U}function X(b,S,U){let F=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(F=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(F=n.TEXTURE_3D);let M=G(b,S),E=S.source;t.bindTexture(F,b.__webglTexture,n.TEXTURE0+U);let w=i.get(E);if(E.version!==w.__version||M===!0){t.activeTexture(n.TEXTURE0+U);let D=qe.getPrimaries(qe.workingColorSpace),N=S.colorSpace===mn?null:qe.getPrimaries(S.colorSpace),W=S.colorSpace===mn||D===N?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W);let B=g(S.image,!1,r.maxTextureSize);B=de(S,B);let j=s.convert(S.format,S.colorSpace),Z=s.convert(S.type),J,ee=y(S.internalFormat,j,Z,S.colorSpace,S.isVideoTexture);H(F,S);let re=S.mipmaps,fe=S.isVideoTexture!==!0,xe=w.__version===void 0||M===!0,Se=E.dataReady,ye=A(S,B);if(S.isDepthTexture)ee=_(S.format===Us,S.type),xe&&(fe?t.texStorage2D(n.TEXTURE_2D,1,ee,B.width,B.height):t.texImage2D(n.TEXTURE_2D,0,ee,B.width,B.height,0,j,Z,null));else if(S.isDataTexture)if(re.length>0){fe&&xe&&t.texStorage2D(n.TEXTURE_2D,ye,ee,re[0].width,re[0].height);for(let me=0,Ae=re.length;me<Ae;me++)J=re[me],fe?Se&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,J.width,J.height,j,Z,J.data):t.texImage2D(n.TEXTURE_2D,me,ee,J.width,J.height,0,j,Z,J.data);S.generateMipmaps=!1}else fe?(xe&&t.texStorage2D(n.TEXTURE_2D,ye,ee,B.width,B.height),Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,B.width,B.height,j,Z,B.data)):t.texImage2D(n.TEXTURE_2D,0,ee,B.width,B.height,0,j,Z,B.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,ee,re[0].width,re[0].height,B.depth);for(let me=0,Ae=re.length;me<Ae;me++)if(J=re[me],S.format!==vn)if(j!==null)if(fe){if(Se)if(S.layerUpdates.size>0){let Re=tf(J.width,J.height,S.format,S.type);for(let Ie of S.layerUpdates){let ge=J.data.subarray(Ie*Re/J.data.BYTES_PER_ELEMENT,(Ie+1)*Re/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ie,J.width,J.height,1,j,ge)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,J.width,J.height,B.depth,j,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,ee,J.width,J.height,B.depth,0,J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,J.width,J.height,B.depth,j,Z,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,ee,J.width,J.height,B.depth,0,j,Z,J.data)}else{fe&&xe&&t.texStorage2D(n.TEXTURE_2D,ye,ee,re[0].width,re[0].height);for(let me=0,Ae=re.length;me<Ae;me++)J=re[me],S.format!==vn?j!==null?fe?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,J.width,J.height,j,J.data):t.compressedTexImage2D(n.TEXTURE_2D,me,ee,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Se&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,J.width,J.height,j,Z,J.data):t.texImage2D(n.TEXTURE_2D,me,ee,J.width,J.height,0,j,Z,J.data)}else if(S.isDataArrayTexture)if(fe){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ye,ee,B.width,B.height,B.depth),Se)if(S.layerUpdates.size>0){let me=tf(B.width,B.height,S.format,S.type);for(let Ae of S.layerUpdates){let Re=B.data.subarray(Ae*me/B.data.BYTES_PER_ELEMENT,(Ae+1)*me/B.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,B.width,B.height,1,j,Z,Re)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,B.width,B.height,B.depth,j,Z,B.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ee,B.width,B.height,B.depth,0,j,Z,B.data);else if(S.isData3DTexture)fe?(xe&&t.texStorage3D(n.TEXTURE_3D,ye,ee,B.width,B.height,B.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,B.width,B.height,B.depth,j,Z,B.data)):t.texImage3D(n.TEXTURE_3D,0,ee,B.width,B.height,B.depth,0,j,Z,B.data);else if(S.isFramebufferTexture){if(xe)if(fe)t.texStorage2D(n.TEXTURE_2D,ye,ee,B.width,B.height);else{let me=B.width,Ae=B.height;for(let Re=0;Re<ye;Re++)t.texImage2D(n.TEXTURE_2D,Re,ee,me,Ae,0,j,Z,null),me>>=1,Ae>>=1}}else if(re.length>0){if(fe&&xe){let me=pe(re[0]);t.texStorage2D(n.TEXTURE_2D,ye,ee,me.width,me.height)}for(let me=0,Ae=re.length;me<Ae;me++)J=re[me],fe?Se&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,j,Z,J):t.texImage2D(n.TEXTURE_2D,me,ee,j,Z,J);S.generateMipmaps=!1}else if(fe){if(xe){let me=pe(B);t.texStorage2D(n.TEXTURE_2D,ye,ee,me.width,me.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,j,Z,B)}else t.texImage2D(n.TEXTURE_2D,0,ee,j,Z,B);m(S)&&v(F),w.__version=E.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function $(b,S,U,F,M,E){let w=s.convert(U.format,U.colorSpace),D=s.convert(U.type),N=y(U.internalFormat,w,D,U.colorSpace),W=i.get(S),B=i.get(U);if(B.__renderTarget=S,!W.__hasExternalTextures){let j=Math.max(1,S.width>>E),Z=Math.max(1,S.height>>E);M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?t.texImage3D(M,E,N,j,Z,S.depth,0,w,D,null):t.texImage2D(M,E,N,j,Z,0,w,D,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),le(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,F,M,B.__webglTexture,0,ne(S)):(M===n.TEXTURE_2D||M>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,F,M,B.__webglTexture,E),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(b,S,U){if(n.bindRenderbuffer(n.RENDERBUFFER,b),S.depthBuffer){let F=S.depthTexture,M=F&&F.isDepthTexture?F.type:null,E=_(S.stencilBuffer,M),w=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,D=ne(S);le(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,D,E,S.width,S.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,D,E,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,E,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,b)}else{let F=S.textures;for(let M=0;M<F.length;M++){let E=F[M],w=s.convert(E.format,E.colorSpace),D=s.convert(E.type),N=y(E.internalFormat,w,D,E.colorSpace),W=ne(S);U&&le(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,W,N,S.width,S.height):le(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,W,N,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,N,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(b){let S=i.get(b),U=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){let F=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),F){let M=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,F.removeEventListener("dispose",M)};F.addEventListener("dispose",M),S.__depthDisposeCallback=M}S.__boundDepthTexture=F}if(b.depthTexture&&!S.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");(function(F,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!M.depthTexture||!M.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let E=i.get(M.depthTexture);E.__renderTarget=M,E.__webglTexture&&M.depthTexture.image.width===M.width&&M.depthTexture.image.height===M.height||(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),L(M.depthTexture,0);let w=E.__webglTexture,D=ne(M);if(M.depthTexture.format===Ca)le(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(M.depthTexture.format!==Us)throw new Error("Unknown depthTexture format");le(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,D):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(S.__webglFramebuffer,b)}else if(U){S.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[F]),S.__webglDepthbuffer[F]===void 0)S.__webglDepthbuffer[F]=n.createRenderbuffer(),K(S.__webglDepthbuffer[F],b,!1);else{let M=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,E=S.__webglDepthbuffer[F];n.bindRenderbuffer(n.RENDERBUFFER,E),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,E)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),K(S.__webglDepthbuffer,b,!1);else{let F=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,M=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,M),n.framebufferRenderbuffer(n.FRAMEBUFFER,F,n.RENDERBUFFER,M)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ce=[],te=[];function ne(b){return Math.min(r.maxSamples,b.samples)}function le(b){let S=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function de(b,S){let U=b.colorSpace,F=b.format,M=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Vs&&U!==mn&&(qe.getTransfer(U)===Ke?F===vn&&M===hr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),S}function pe(b){return typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame!="undefined"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=function(){let b=P;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),P+=1,b},this.resetTextureUnits=function(){P=0},this.setTexture2D=L,this.setTexture2DArray=function(b,S){let U=i.get(b);b.version>0&&U.__version!==b.version?X(U,b,S):t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+S)},this.setTexture3D=function(b,S){let U=i.get(b);b.version>0&&U.__version!==b.version?X(U,b,S):t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+S)},this.setTextureCube=function(b,S){let U=i.get(b);b.version>0&&U.__version!==b.version?(function(F,M,E){if(M.image.length!==6)return;let w=G(F,M),D=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+E);let N=i.get(D);if(D.version!==N.__version||w===!0){t.activeTexture(n.TEXTURE0+E);let W=qe.getPrimaries(qe.workingColorSpace),B=M.colorSpace===mn?null:qe.getPrimaries(M.colorSpace),j=M.colorSpace===mn||W===B?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Z=M.isCompressedTexture||M.image[0].isCompressedTexture,J=M.image[0]&&M.image[0].isDataTexture,ee=[];for(let ge=0;ge<6;ge++)ee[ge]=Z||J?J?M.image[ge].image:M.image[ge]:g(M.image[ge],!0,r.maxCubemapSize),ee[ge]=de(M,ee[ge]);let re=ee[0],fe=s.convert(M.format,M.colorSpace),xe=s.convert(M.type),Se=y(M.internalFormat,fe,xe,M.colorSpace),ye=M.isVideoTexture!==!0,me=N.__version===void 0||w===!0,Ae=D.dataReady,Re,Ie=A(M,re);if(H(n.TEXTURE_CUBE_MAP,M),Z){ye&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Se,re.width,re.height);for(let ge=0;ge<6;ge++){Re=ee[ge].mipmaps;for(let Ne=0;Ne<Re.length;Ne++){let je=Re[Ne];M.format!==vn?fe!==null?ye?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,je.width,je.height,fe,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,Se,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,0,0,je.width,je.height,fe,xe,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne,Se,je.width,je.height,0,fe,xe,je.data)}}}else{if(Re=M.mipmaps,ye&&me){Re.length>0&&Ie++;let ge=pe(ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Se,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(J){ye?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ee[ge].width,ee[ge].height,fe,xe,ee[ge].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Se,ee[ge].width,ee[ge].height,0,fe,xe,ee[ge].data);for(let Ne=0;Ne<Re.length;Ne++){let je=Re[Ne].image[ge].image;ye?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,je.width,je.height,fe,xe,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,Se,je.width,je.height,0,fe,xe,je.data)}}else{ye?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,fe,xe,ee[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Se,fe,xe,ee[ge]);for(let Ne=0;Ne<Re.length;Ne++){let je=Re[Ne];ye?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,0,0,fe,xe,je.image[ge]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ne+1,Se,fe,xe,je.image[ge])}}}m(M)&&v(n.TEXTURE_CUBE_MAP),N.__version=D.version,M.onUpdate&&M.onUpdate(M)}F.__version=M.version})(U,b,S):t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+S)},this.rebindTextures=function(b,S,U){let F=i.get(b);S!==void 0&&$(F.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&ae(b)},this.setupRenderTarget=function(b){let S=b.texture,U=i.get(b),F=i.get(S);b.addEventListener("dispose",R);let M=b.textures,E=b.isWebGLCubeRenderTarget===!0,w=M.length>1;if(w||(F.__webglTexture===void 0&&(F.__webglTexture=n.createTexture()),F.__version=S.version,a.memory.textures++),E){U.__webglFramebuffer=[];for(let D=0;D<6;D++)if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer[D]=[];for(let N=0;N<S.mipmaps.length;N++)U.__webglFramebuffer[D][N]=n.createFramebuffer()}else U.__webglFramebuffer[D]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer=[];for(let D=0;D<S.mipmaps.length;D++)U.__webglFramebuffer[D]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(w)for(let D=0,N=M.length;D<N;D++){let W=i.get(M[D]);W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&le(b)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let D=0;D<M.length;D++){let N=M[D];U.__webglColorRenderbuffer[D]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[D]);let W=s.convert(N.format,N.colorSpace),B=s.convert(N.type),j=y(N.internalFormat,W,B,N.colorSpace,b.isXRRenderTarget===!0),Z=ne(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,j,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+D,n.RENDERBUFFER,U.__webglColorRenderbuffer[D])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),K(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(E){t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture),H(n.TEXTURE_CUBE_MAP,S);for(let D=0;D<6;D++)if(S.mipmaps&&S.mipmaps.length>0)for(let N=0;N<S.mipmaps.length;N++)$(U.__webglFramebuffer[D][N],b,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,N);else $(U.__webglFramebuffer[D],b,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);m(S)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let D=0,N=M.length;D<N;D++){let W=M[D],B=i.get(W);t.bindTexture(n.TEXTURE_2D,B.__webglTexture),H(n.TEXTURE_2D,W),$(U.__webglFramebuffer,b,W,n.COLOR_ATTACHMENT0+D,n.TEXTURE_2D,0),m(W)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let D=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(D=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,F.__webglTexture),H(D,S),S.mipmaps&&S.mipmaps.length>0)for(let N=0;N<S.mipmaps.length;N++)$(U.__webglFramebuffer[N],b,S,n.COLOR_ATTACHMENT0,D,N);else $(U.__webglFramebuffer,b,S,n.COLOR_ATTACHMENT0,D,0);m(S)&&v(D),t.unbindTexture()}b.depthBuffer&&ae(b)},this.updateRenderTargetMipmap=function(b){let S=b.textures;for(let U=0,F=S.length;U<F;U++){let M=S[U];if(m(M)){let E=x(b),w=i.get(M).__webglTexture;t.bindTexture(E,w),v(E),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(b.samples>0){if(le(b)===!1){let S=b.textures,U=b.width,F=b.height,M=n.COLOR_BUFFER_BIT,E=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(b),D=S.length>1;if(D)for(let N=0;N<S.length;N++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let N=0;N<S.length;N++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(M|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(M|=n.STENCIL_BUFFER_BIT)),D){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[N]);let W=i.get(S[N]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,U,F,0,0,U,F,M,n.NEAREST),l===!0&&(ce.length=0,te.length=0,ce.push(n.COLOR_ATTACHMENT0+N),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ce.push(E),te.push(E),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),D)for(let N=0;N<S.length;N++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.RENDERBUFFER,w.__webglColorRenderbuffer[N]);let W=i.get(S[N]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+N,n.TEXTURE_2D,W,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let S=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=$,this.useMultisampledRTT=le}function Bg(n,e){return{convert:function(t,i=""){let r,s=qe.getTransfer(i);if(t===hr)return n.UNSIGNED_BYTE;if(t===Yu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===Zu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===_f)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===xf)return n.BYTE;if(t===yf)return n.SHORT;if(t===Aa)return n.UNSIGNED_SHORT;if(t===qu)return n.INT;if(t===Br)return n.UNSIGNED_INT;if(t===gn)return n.FLOAT;if(t===Ha)return n.HALF_FLOAT;if(t===Mf)return n.ALPHA;if(t===bf)return n.RGB;if(t===vn)return n.RGBA;if(t===wf)return n.LUMINANCE;if(t===Sf)return n.LUMINANCE_ALPHA;if(t===Ca)return n.DEPTH_COMPONENT;if(t===Us)return n.DEPTH_STENCIL;if(t===Ju)return n.RED;if(t===Ku)return n.RED_INTEGER;if(t===Tf)return n.RG;if(t===$u)return n.RG_INTEGER;if(t===Qu)return n.RGBA_INTEGER;if(t===rl||t===sl||t===al||t===ol)if(s===Ke){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===rl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===rl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===sl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===ol)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Th||t===Eh||t===Ah||t===Ch){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Rh||t===Ph||t===Lh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Rh||t===Ph)return s===Ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Lh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Ih||t===Dh||t===Uh||t===Nh||t===Oh||t===kh||t===Fh||t===zh||t===Bh||t===Hh||t===Vh||t===Gh||t===Wh||t===jh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Ih)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Dh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Uh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Nh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Oh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===kh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Fh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===zh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Bh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Hh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Vh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Gh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Wh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===jh)return s===Ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ll||t===Xh||t===qh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===ll)return s===Ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ef||t===Yh||t===Zh||t===Jh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Zh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Jh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ds?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}function Gg(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Nr.copy(l),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),r.envMapRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(Nr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Rf(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Wg(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let g=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let v=f[m];if(typeof g=="number"||typeof g=="boolean"){if(v!==g)return f[m]=g,!0}else if(v.equals(g)===!1)return v.copy(g),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(m){let v=m.uniforms,x=0,y=16;for(let A=0,C=v.length;A<C;A++){let R=Array.isArray(v[A])?v[A]:[v[A]];for(let I=0,P=R.length;I<P;I++){let L=R[I],T=Array.isArray(L.value)?L.value:[L.value];for(let O=0,V=T.length;O<V;O++){let H=c(T[O]),G=x%y,X=G%H.boundary,$=G+X;x+=X,$!==0&&y-$<H.storage&&(x+=y-$),L.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=H.storage}}}let _=x%y;_>0&&(x+=y-_),m.__size=x,m.__cache={}})(d),p=(function(m){let v=(function(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let x=n.createBuffer(),y=m.__size,_=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let g=e.render.frame;s[d.id]!==g&&((function(m){let v=r[m.id],x=m.uniforms,y=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,A=x.length;_<A;_++){let C=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,I=C.length;R<I;R++){let P=C[R];if(l(P,_,R,y)===!0){let L=P.__offset,T=Array.isArray(P.value)?P.value:[P.value],O=0;for(let V=0;V<T.length;V++){let H=T[V],G=c(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,L+O,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,O),O+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),s[d.id]=g)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);a=[],r={},s={}}}}function td(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}function sf(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function Sa(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function Ta(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}function af(n,e,t,i,r){let s,a;if(r===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=of(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=of(s,n[s],n[s+1],a);return a&&Fl(a,a.next)&&(Oa(a),a=a.next),a}function Xr(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Fl(i,i.next)&&ht(i.prev,i,i.next)!==0)i=i.next;else{if(Oa(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Ua(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=Tu(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(g){let m,v,x,y,_,A,C,R,I=1;do{for(v=g,g=null,_=null,A=0;v;){for(A++,x=v,C=0,m=0;m<I&&(C++,x=x.nextZ,x);m++);for(R=I;C>0||R>0&&x;)C!==0&&(R===0||!x||v.z<=x.z)?(y=v,v=v.nextZ,C--):(y=x,x=x.nextZ,R--),_?_.nextZ=y:g=y,y.prevZ=_,_=y;v=x}_.nextZ=null,I*=2}while(A>1)})(f)})(n,i,r,s);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,s?Yg(n,i,r,s):qg(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Oa(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?Ua(n=Zg(Xr(n),e,t),e,t,i,r,s,2):a===2&&Jg(n,e,t,i,r,s):Ua(Xr(n),e,t,i,r,s,1);break}}function qg(n){let e=n.prev,t=n,i=n.next;if(ht(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Cs(r,o,s,l,a,c,f.x,f.y)&&ht(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Yg(n,e,t,i){let r=n.prev,s=n,a=n.next;if(ht(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,g=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,v=Tu(p,f,e,t,i),x=Tu(g,m,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=v&&_&&_.z<=x;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Cs(o,h,l,d,c,u,y.x,y.y)&&ht(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Cs(o,h,l,d,c,u,_.x,_.y)&&ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=g&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Cs(o,h,l,d,c,u,y.x,y.y)&&ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Cs(o,h,l,d,c,u,_.x,_.y)&&ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Zg(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Fl(r,s)&&Nf(r,i,i.next,s)&&Na(r,s)&&Na(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Oa(i),Oa(i.next),i=n=s),i=i.next}while(i!==n);return Xr(i)}function Jg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tv(a,o)){let l=Of(a,o);return a=Xr(a,a.next),l=Xr(l,l.next),Ua(a,e,t,i,r,s,0),void Ua(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function Kg(n,e){return n.x-e.x}function $g(n,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,f,g=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&Cs(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Na(o,r)&&(f<g||f===g&&(o.x>a.x||o.x===a.x&&Qg(a,o)))&&(a=o,g=f)),o=o.next;while(o!==d);return a})(n,e);if(!t)return e;let i=Of(t,n);return Xr(i,i.next),Xr(t,t.next)}function Qg(n,e){return ht(n.prev,n,e.prev)<0&&ht(e.next,n,n.next)<0}function Tu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function ev(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cs(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function tv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Nf(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Na(n,e)&&Na(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(ht(n.prev,n,e.prev)||ht(n,e.prev,e))||Fl(n,e)&&ht(n.prev,n,n.next)>0&&ht(e.prev,e,e.next)>0)}function ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fl(n,e){return n.x===e.x&&n.y===e.y}function Nf(n,e,t,i){let r=il(ht(n,e,t)),s=il(ht(n,e,i)),a=il(ht(t,i,n)),o=il(ht(t,i,e));return r!==s&&a!==o||!(r!==0||!tl(n,t,e))||!(s!==0||!tl(n,i,e))||!(a!==0||!tl(t,n,i))||!(o!==0||!tl(t,e,i))}function tl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function il(n){return n>0?1:n<0?-1:0}function Na(n,e){return ht(n.prev,n,n.next)<0?ht(n,e,n.next)>=0&&ht(n,n.prev,e)>=0:ht(n,e,n.prev)<0||ht(n,n.next,e)<0}function Of(n,e){let t=new Eu(n.i,n.x,n.y),i=new Eu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function of(n,e,t,i){let r=new Eu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Oa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function lf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function hf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}function nl(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function nv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mf(n,e){return n.distance-e.distance}function ju(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)ju(s[a],e,t,!0)}}var gf,Xu,_0,ai,kr,M0,b0,w0,S0,T0,E0,yh,_h,A0,C0,R0,P0,L0,I0,D0,U0,N0,O0,k0,F0,z0,B0,H0,V0,G0,vf,Ls,Is,Mh,bh,Nl,wh,Ea,Sh,rn,W0,Ro,$t,Fc,Li,hr,xf,yf,Aa,qu,Br,gn,Ha,Yu,Zu,Ds,_f,Mf,bf,vn,wf,Sf,Ca,Us,Ju,Ku,Tf,$u,Qu,rl,sl,al,ol,Th,Eh,Ah,Ch,Rh,Ph,Lh,Ih,Dh,Uh,Nh,Oh,kh,Fh,zh,Bh,Hh,Vh,Gh,Wh,jh,ll,Xh,qh,Ef,Yh,Zh,Jh,hl,Kh,zc,op,lp,cp,mn,Et,Vs,Ol,Ke,fs,j0,X0,q0,Y0,Z0,J0,K0,$0,hp,up,Ns,ul,ur,Wt,cl,$h,he,Fe,Hc,dp,qe,pp,fp,mp,gp,vp,ms,Qh,t1,dl,i1,si,ot,eu,zn,pl,tu,xn,z,Gc,xp,yi,In,en,Po,gs,vs,xs,tr,ir,Pr,fa,Lo,Io,Lr,n1,ma,jc,an,Dn,Xc,Do,nr,qc,Uo,Yc,Hr,Ee,ys,tn,r1,s1,rr,No,gi,yp,_p,yn,Pa,a1,Mp,_s,Un,Oo,ga,o1,l1,bp,wp,Sp,Tp,c1,Ms,Zc,At,nn,Nn,Jc,On,bs,ws,Ep,Kc,$c,Qc,eh,th,ih,or,Cf,sr,ko,Oe,jt,h1,Vr,on,ux,Mt,Fo,xi,fl,ml,Ce,d1,Pi,rh,Ss,vi,va,It,et,Ap,Ir,zo,Cp,Bo,Ho,Vo,sh,Go,Rp,Wo,lt,vt,p1,Ii,La,ar,Pp,Lp,Kt,Ts,iu,gl,nu,ah,f1,m1,kn,Dr,Xo,ks,Ia,He,ve,fn,qo,Ur,v1,dr,Ip,xa,oh,Dp,lh,ch,hh,uh,Or,Es,Up,vl,xl,Lf,Fp,If,Df,Uf,zp,Bp,Hp,Vp,Gp,ru,su,au,dh,Ps,gg,Xp,Zo,_g,Mg,wg,Eg,lu,cu,Ig,hu,uu,kg,du,lr,Hg,wa,pu,fu,Nr,Vg,yl,_l,Ml,dx,px,fx,mx,gx,vx,xx,yx,_x,Mx,bx,wx,Sx,Tx,Ex,Ax,Cx,Rx,Px,Lx,Ix,Dx,Ux,Nx,Gr,Ox,kx,bl,As,nf,Jo,rf,jg,_a,Ma,Fs,mu,Fx,zx,Bx,Hx,Vx,Gx,Wx,jx,Xx,qx,Yx,Zx,Jx,Kx,$x,Qx,ey,ty,iy,ny,ry,sy,ay,Di,Da,gu,Ko,ph,fh,mh,zs,wl,vu,Sl,xu,Tl,El,Al,Cl,yu,Wr,Rl,_u,Mu,xt,bu,jr,wu,$o,Qo,gh,el,Su,Bs,Xg,cr,ka,iv,qr,Au,Cu,Ru,Qt,Pu,Lu,Iu,Fa,Du,oy,_n,Hs,Uu,Nu,Ou,sn,Fr,ku,Fu,zu,Pl,zr,Bu,uf,Hu,rv,za,Vu,Ll,Il,Dl,vh,df,pf,Gu,ly,cy,hy,Wu,Ba,uy,dy,py,fy,my,gy,vy,xy,yy,_y,My,id,sv,xh,av,ov,lv,at,by,ff,Ul,wy,Sy,Ty,Ey,Ay,Cy,Ry,Py,Ly,Iy,Dy,Uy,Ny,Oy,ky,Fy,zy,_i=Tt(()=>{gf=2,Xu=0,_0=1,ai=2,kr=100,M0=101,b0=102,w0=200,S0=201,T0=202,E0=203,yh=204,_h=205,A0=206,C0=207,R0=208,P0=209,L0=210,I0=211,D0=212,U0=213,N0=214,O0=0,k0=1,F0=2,z0=3,B0=4,H0=5,V0=6,G0=7,vf=300,Ls=301,Is=302,Mh=303,bh=304,Nl=306,wh=1e3,Ea=1001,Sh=1002,rn=1003,W0=1004,Ro=1005,$t=1006,Fc=1007,Li=1008,hr=1009,xf=1010,yf=1011,Aa=1012,qu=1013,Br=1014,gn=1015,Ha=1016,Yu=1017,Zu=1018,Ds=1020,_f=35902,Mf=1021,bf=1022,vn=1023,wf=1024,Sf=1025,Ca=1026,Us=1027,Ju=1028,Ku=1029,Tf=1030,$u=1031,Qu=1033,rl=33776,sl=33777,al=33778,ol=33779,Th=35840,Eh=35841,Ah=35842,Ch=35843,Rh=36196,Ph=37492,Lh=37496,Ih=37808,Dh=37809,Uh=37810,Nh=37811,Oh=37812,kh=37813,Fh=37814,zh=37815,Bh=37816,Hh=37817,Vh=37818,Gh=37819,Wh=37820,jh=37821,ll=36492,Xh=36494,qh=36495,Ef=36283,Yh=36284,Zh=36285,Jh=36286,hl=2300,Kh=2301,zc=2302,op=2400,lp=2401,cp=2402,mn="",Et="srgb",Vs="srgb-linear",Ol="linear",Ke="srgb",fs=7680,j0=512,X0=513,q0=514,Y0=515,Z0=516,J0=517,K0=518,$0=519,hp=35044,up="300 es",Ns=2e3,ul=2001,ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cl=Math.PI/180,$h=180/Math.PI;he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],g=r[0],m=r[3],v=r[6],x=r[1],y=r[4],_=r[7],A=r[2],C=r[5],R=r[8];return s[0]=a*g+o*x+l*A,s[3]=a*m+o*y+l*C,s[6]=a*v+o*_+l*R,s[1]=c*g+h*x+d*A,s[4]=c*m+h*y+d*C,s[7]=c*v+h*_+d*R,s[2]=u*g+p*x+f*A,s[5]=u*m+p*y+f*C,s[8]=u*v+p*_+f*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+i*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(r*c-h*i)*g,e[2]=(o*i-r*a)*g,e[3]=u*g,e[4]=(h*t-r*l)*g,e[5]=(r*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Hc.makeScale(e,t)),this}rotate(e){return this.premultiply(Hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hc=new Fe;dp={};qe={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Ke&&(n.r=Fn(n.r),n.g=Fn(n.g),n.b=Fn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ke&&(n.r=Rs(n.r),n.g=Rs(n.g),n.b=Rs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mn?Ol:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};pp=[.64,.33,.3,.6,.15,.06],fp=[.2126,.7152,.0722],mp=[.3127,.329],gp=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vp=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe.define({[Vs]:{primaries:pp,whitePoint:mp,transfer:Ol,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:fp,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:pp,whitePoint:mp,transfer:Ke,toXYZ:gp,fromXYZ:vp,luminanceCoefficients:fp,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}});Qh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ms===void 0&&(ms=Ra("canvas")),ms.width=e.width,ms.height=e.height;let i=ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Fn(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Fn(t[i]/255)):t[i]=Fn(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t1=0,dl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=Gs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Vc(r[a].image)):s.push(Vc(r[a]))}else s=Vc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};i1=0,si=class n extends ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Gs(),this.name="",this.source=new dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wh:e.x=e.x-Math.floor(e.x);break;case Ea:e.x=e.x<0?0:1;break;case Sh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case wh:e.y=e.y-Math.floor(e.y);break;case Ea:e.y=e.y<0?0:1;break;case Sh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null,si.DEFAULT_MAPPING=vf,si.DEFAULT_ANISOTROPY=1;ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],g=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,A=(v+1)/2,C=(h+u)/4,R=(d+g)/4,I=(f+m)/4;return y>_&&y>A?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=C/i,s=R/i):_>A?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=C/r,s=I/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=R/s,r=I/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(d-g)*(d-g)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(d-g)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},eu=class extends ur{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new si(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new dl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends eu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},pl=class extends si{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tu=class extends si{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],f=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=g);if(d!==g||l!==u||c!==p||h!==f){let m=1-o,v=l*u+c*p+h*f+d*g,x=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let A=Math.sqrt(y),C=Math.atan2(A,v*x);m=Math.sin(m*C)/A,o=Math.sin(o*C)/A}let _=o*x;if(l=l*m+u*_,c=c*m+p*_,h=h*m+f*_,d=d*m+g*_,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=A,c*=A,h*=A,d*=A}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new z,xp=new xn,yi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(en.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(en.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=en.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,en):en.fromBufferAttribute(s,a),en.applyMatrix4(e.matrixWorld),this.expandByPoint(en);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,en),en.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fa),Lo.subVectors(this.max,fa),gs.subVectors(e.a,fa),vs.subVectors(e.b,fa),xs.subVectors(e.c,fa),tr.subVectors(vs,gs),ir.subVectors(xs,vs),Pr.subVectors(gs,xs);let t=[0,-tr.z,tr.y,0,-ir.z,ir.y,0,-Pr.z,Pr.y,tr.z,0,-tr.x,ir.z,0,-ir.x,Pr.z,0,-Pr.x,-tr.y,tr.x,0,-ir.y,ir.x,0,-Pr.y,Pr.x,0];return!!Wc(t,gs,vs,xs,Lo)&&(t=[1,0,0,0,1,0,0,0,1],!!Wc(t,gs,vs,xs,Lo)&&(Io.crossVectors(tr,ir),t=[Io.x,Io.y,Io.z],Wc(t,gs,vs,xs,Lo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,en).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(en).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},In=[new z,new z,new z,new z,new z,new z,new z,new z],en=new z,Po=new yi,gs=new z,vs=new z,xs=new z,tr=new z,ir=new z,Pr=new z,fa=new z,Lo=new z,Io=new z,Lr=new z;n1=new yi,ma=new z,jc=new z,an=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):n1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ma.subVectors(e,this.center);let t=ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ma,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ma.copy(e.center).add(jc)),this.expandByPoint(ma.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new z,Xc=new z,Do=new z,nr=new z,qc=new z,Uo=new z,Yc=new z,Hr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Xc.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(Xc);let s=.5*e.distanceTo(t),a=-this.direction.dot(Do),o=nr.dot(this.direction),l=-nr.dot(Do),c=nr.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let g=1/h;d*=g,u*=g,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Xc).addScaledVector(Do,u),p}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);let i=Dn.dot(this.direction),r=Dn.dot(Dn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,i,r,s){qc.subVectors(t,e),Uo.subVectors(i,e),Yc.crossVectors(qc,Uo);let a,o=this.direction.dot(Yc);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}nr.subVectors(this.origin,e);let l=a*this.direction.dot(Uo.crossVectors(nr,Uo));if(l<0)return null;let c=a*this.direction.dot(qc.cross(nr));if(c<0||l+c>o)return null;let h=-a*nr.dot(Yc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class n{constructor(e,t,i,r,s,a,o,l,c,h,d,u,p,f,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,g,m)}set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-g*c,t[9]=-o*l,t[2]=g-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u+g*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=g+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,g=c*d;t[0]=u-g*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=g-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,g=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+g,t[1]=l*d,t[5]=g*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=g-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-g*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,g=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+g,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=g*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r1,e,s1)}lookAt(e,t,i){let r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),rr.crossVectors(i,gi),rr.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),rr.crossVectors(i,gi)),rr.normalize(),No.crossVectors(gi,rr),r[0]=rr.x,r[4]=No.x,r[8]=gi.x,r[1]=rr.y,r[5]=No.y,r[9]=gi.y,r[2]=rr.z,r[6]=No.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],g=i[6],m=i[10],v=i[14],x=i[3],y=i[7],_=i[11],A=i[15],C=r[0],R=r[4],I=r[8],P=r[12],L=r[1],T=r[5],O=r[9],V=r[13],H=r[2],G=r[6],X=r[10],$=r[14],K=r[3],ae=r[7],ce=r[11],te=r[15];return s[0]=a*C+o*L+l*H+c*K,s[4]=a*R+o*T+l*G+c*ae,s[8]=a*I+o*O+l*X+c*ce,s[12]=a*P+o*V+l*$+c*te,s[1]=h*C+d*L+u*H+p*K,s[5]=h*R+d*T+u*G+p*ae,s[9]=h*I+d*O+u*X+p*ce,s[13]=h*P+d*V+u*$+p*te,s[2]=f*C+g*L+m*H+v*K,s[6]=f*R+g*T+m*G+v*ae,s[10]=f*I+g*O+m*X+v*ce,s[14]=f*P+g*V+m*$+v*te,s[3]=x*C+y*L+_*H+A*K,s[7]=x*R+y*T+_*G+A*ae,s[11]=x*I+y*O+_*X+A*ce,s[15]=x*P+y*V+_*$+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-r*c*d-s*o*u+i*c*u+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*d+t*o*u+r*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],x=d*m*c-g*u*c+g*l*p-o*m*p-d*l*v+o*u*v,y=f*u*c-h*m*c-f*l*p+a*m*p+h*l*v-a*u*v,_=h*g*c-f*d*c+f*o*p-a*g*p-h*o*v+a*d*v,A=f*d*l-h*g*l-f*o*u+a*g*u+h*o*m-a*d*m,C=t*x+i*y+r*_+s*A;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=x*R,e[1]=(g*u*s-d*m*s-g*r*p+i*m*p+d*r*v-i*u*v)*R,e[2]=(o*m*s-g*l*s+g*r*c-i*m*c-o*r*v+i*l*v)*R,e[3]=(d*l*s-o*u*s-d*r*c+i*u*c+o*r*p-i*l*p)*R,e[4]=y*R,e[5]=(h*m*s-f*u*s+f*r*p-t*m*p-h*r*v+t*u*v)*R,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*v-t*l*v)*R,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*p+t*l*p)*R,e[8]=_*R,e[9]=(f*d*s-h*g*s-f*i*p+t*g*p+h*i*v-t*d*v)*R,e[10]=(a*g*s-f*o*s+f*i*c-t*g*c-a*i*v+t*o*v)*R,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*R,e[12]=A*R,e[13]=(h*g*r-f*d*r+f*i*u-t*g*u-h*i*m+t*d*m)*R,e[14]=(f*o*r-a*g*r-f*i*l+t*g*l+a*i*m-t*o*m)*R,e[15]=(a*d*r-h*o*r+h*i*l-t*d*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,g=a*h,m=a*d,v=o*d,x=l*c,y=l*h,_=l*d,A=i.x,C=i.y,R=i.z;return r[0]=(1-(g+v))*A,r[1]=(p+_)*A,r[2]=(f-y)*A,r[3]=0,r[4]=(p-_)*C,r[5]=(1-(u+v))*C,r[6]=(m+x)*C,r[7]=0,r[8]=(f+y)*R,r[9]=(m-x)*R,r[10]=(1-(u+g))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=ys.set(r[0],r[1],r[2]).length(),a=ys.set(r[4],r[5],r[6]).length(),o=ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],tn.copy(this);let l=1/s,c=1/a,h=1/o;return tn.elements[0]*=l,tn.elements[1]*=l,tn.elements[2]*=l,tn.elements[4]*=c,tn.elements[5]*=c,tn.elements[6]*=c,tn.elements[8]*=h,tn.elements[9]*=h,tn.elements[10]*=h,t.setFromRotationMatrix(tn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),p,f;if(o===Ns)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==ul)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),d=1/(a-s),u=(t+e)*c,p=(i+r)*h,f,g;if(o===Ns)f=(a+s)*d,g=-2*d;else{if(o!==ul)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,g=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ys=new z,tn=new Ee,r1=new z(0,0,0),s1=new z(1,1,1),rr=new z,No=new z,gi=new z,yp=new Ee,_p=new xn,yn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _p.setFromEuler(this),this.setFromQuaternion(_p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";Pa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},a1=0,Mp=new z,_s=new xn,Un=new Ee,Oo=new z,ga=new z,o1=new z,l1=new xn,bp=new z(1,0,0),wp=new z(0,1,0),Sp=new z(0,0,1),Tp={type:"added"},c1={type:"removed"},Ms={type:"childadded",child:null},Zc={type:"childremoved",child:null},At=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new yn,i=new xn,r=new z(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new Fe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,t){return _s.setFromAxisAngle(e,t),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(bp,e)}rotateY(e){return this.rotateOnAxis(wp,e)}rotateZ(e){return this.rotateOnAxis(Sp,e)}translateOnAxis(e,t){return Mp.copy(e).applyQuaternion(this.quaternion),this.position.add(Mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bp,e)}translateY(e){return this.translateOnAxis(wp,e)}translateZ(e){return this.translateOnAxis(Sp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oo.copy(e):Oo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(ga,Oo,this.up):Un.lookAt(Oo,ga,this.up),this.quaternion.setFromRotationMatrix(Un),r&&(Un.extractRotation(r.matrixWorld),_s.setFromRotationMatrix(Un),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tp),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c1),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tp),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,e,o1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ga,l1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};At.DEFAULT_UP=new z(0,1,0),At.DEFAULT_MATRIX_AUTO_UPDATE=!0,At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;nn=new z,Nn=new z,Jc=new z,On=new z,bs=new z,ws=new z,Ep=new z,Kc=new z,$c=new z,Qc=new z,eh=new ot,th=new ot,ih=new ot,or=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),nn.subVectors(e,t),r.cross(nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){nn.subVectors(r,t),Nn.subVectors(i,t),Jc.subVectors(e,t);let a=nn.dot(nn),o=nn.dot(Nn),l=nn.dot(Jc),c=Nn.dot(Nn),h=Nn.dot(Jc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,On)!==null&&On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return eh.setScalar(0),th.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(e,t),th.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(eh,s.x),a.addScaledVector(th,s.y),a.addScaledVector(ih,s.z),a}static isFrontFacing(e,t,i,r){return nn.subVectors(i,t),Nn.subVectors(e,t),nn.cross(Nn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),.5*nn.cross(Nn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;bs.subVectors(r,i),ws.subVectors(s,i),Kc.subVectors(e,i);let l=bs.dot(Kc),c=ws.dot(Kc);if(l<=0&&c<=0)return t.copy(i);$c.subVectors(e,r);let h=bs.dot($c),d=ws.dot($c);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(bs,a);Qc.subVectors(e,s);let p=bs.dot(Qc),f=ws.dot(Qc);if(f>=0&&p<=f)return t.copy(s);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(ws,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return Ep.subVectors(s,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(Ep,o);let v=1/(m+g+u);return a=g*v,o=u*v,t.copy(i).addScaledVector(bs,a).addScaledVector(ws,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},ko={h:0,s:0,l:0};Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=qe.workingColorSpace){if(e=Q0(e,1),t=Ft(t,0,1),i=Ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=nh(a,s,e+1/3),this.g=nh(a,s,e),this.b=nh(a,s,e-1/3)}return qe.toWorkingColorSpace(this,r),this}setStyle(e,t=Et){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let i=Cf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return qe.fromWorkingColorSpace(jt.copy(this),e),65536*Math.round(Ft(255*jt.r,0,255))+256*Math.round(Ft(255*jt.g,0,255))+Math.round(Ft(255*jt.b,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.fromWorkingColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,s=jt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Et){qe.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+t,sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(sr),e.getHSL(ko);let i=Bc(sr.h,ko.h,t),r=Bc(sr.s,ko.s,t),s=Bc(sr.l,ko.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Oe;Oe.NAMES=Cf;h1=0,Vr=class extends ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=Gs(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=_h,this.blendEquation=kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yh&&(i.blendSrc=this.blendSrc),this.blendDst!==_h&&(i.blendDst=this.blendDst),this.blendEquation!==kr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends Vr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ux=u1();Mt=new z,Fo=new he,xi=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hp,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ri(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pa(t,this.array)),t}setX(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pa(t,this.array)),t}setY(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pa(t,this.array)),t}setW(e,t){return this.normalized&&(t=ri(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array),r=ri(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ri(t,this.array),i=ri(i,this.array),r=ri(r,this.array),s=ri(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hp&&(e.usage=this.usage),e}},fl=class extends xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ml=class extends xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ce=class extends xi{constructor(e,t,i){super(new Float32Array(e),t,i)}},d1=0,Pi=new Ee,rh=new At,Ss=new z,vi=new yi,va=new yi,It=new z,et=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?ml:fl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,i){return Pi.makeTranslation(e,t,i),this.applyMatrix4(Pi),this}scale(e,t,i){return Pi.makeScale(e,t,i),this.applyMatrix4(Pi),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];vi.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new z,1/0);if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];va.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(vi.min,va.min),vi.expandByPoint(It),It.addVectors(vi.max,va.max),vi.expandByPoint(It)):(vi.expandByPoint(va.min),vi.expandByPoint(va.max))}vi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(It));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)It.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(e,c),It.add(Ss)),r=Math.max(r,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xi(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new z,l[I]=new z;let c=new z,h=new z,d=new z,u=new he,p=new he,f=new he,g=new z,m=new z;function v(I,P,L){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,L),u.fromBufferAttribute(s,I),p.fromBufferAttribute(s,P),f.fromBufferAttribute(s,L),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let T=1/(p.x*f.y-f.x*p.y);isFinite(T)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(T),o[I].add(g),o[P].add(g),o[L].add(g),l[I].add(m),l[P].add(m),l[L].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,P=x.length;I<P;++I){let L=x[I],T=L.start;for(let O=T,V=T+L.count;O<V;O+=3)v(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new z,_=new z,A=new z,C=new z;function R(I){A.fromBufferAttribute(r,I),C.copy(A);let P=o[I];y.copy(P),y.sub(A.multiplyScalar(A.dot(P))).normalize(),_.crossVectors(C,P);let L=_.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,L)}for(let I=0,P=x.length;I<P;++I){let L=x[I],T=L.start;for(let O=T,V=T+L.count;O<V;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xi(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new xi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ap=new Ee,Ir=new Hr,zo=new an,Cp=new z,Bo=new z,Ho=new z,Vo=new z,sh=new z,Go=new z,Rp=new z,Wo=new z,lt=class extends At{constructor(e=new et,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Go.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(sh.fromBufferAttribute(d,e),a?Go.addScaledVector(sh,h):Go.addScaledVector(sh.sub(t),h))}t.add(Go)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),zo.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(zo,Cp)===null||Ir.origin.distanceToSquared(Cp)>(e.far-e.near)**2))return;Ap.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Ap),i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Ir)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)r=jo(this,v,e,i,c,h,d,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);f<g;f+=3)r=jo(this,a,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,g=u.length;f<g;f++){let m=u[f],v=a[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)r=jo(this,v,e,i,c,h,d,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);f<g;f+=3)r=jo(this,a,e,i,c,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};vt=class n extends et{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(g,m,v,x,y,_,A,C,R,I,P){let L=_/R,T=A/I,O=_/2,V=A/2,H=C/2,G=R+1,X=I+1,$=0,K=0,ae=new z;for(let ce=0;ce<X;ce++){let te=ce*T-V;for(let ne=0;ne<G;ne++){let le=ne*L-O;ae[g]=le*x,ae[m]=te*y,ae[v]=H,c.push(ae.x,ae.y,ae.z),ae[g]=0,ae[m]=0,ae[v]=C>0?1:-1,h.push(ae.x,ae.y,ae.z),d.push(ne/R),d.push(1-ce/I),$+=1}}for(let ce=0;ce<I;ce++)for(let te=0;te<R;te++){let ne=u+te+G*ce,le=u+te+G*(ce+1),de=u+(te+1)+G*(ce+1),pe=u+(te+1)+G*ce;l.push(ne,le,pe),l.push(le,de,pe),K+=6}o.addGroup(p,K,P),p+=K,u+=$}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};p1={clone:Os,merge:Jt},Ii=class extends Vr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},La=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=Ns}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ar=new z,Pp=new he,Lp=new he,Kt=class extends La{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*$h*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*cl*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*$h*Math.atan(Math.tan(.5*cl*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,Pp,Lp),t.subVectors(Lp,Pp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*cl*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,iu=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Ts,1,e,t);r.layers=this.layers,this.add(r);let s=new Kt(Ts,1,e,t);s.layers=this.layers,this.add(s);let a=new Kt(Ts,1,e,t);a.layers=this.layers,this.add(a);let o=new Kt(Ts,1,e,t);o.layers=this.layers,this.add(o);let l=new Kt(Ts,1,e,t);l.layers=this.layers,this.add(l);let c=new Kt(Ts,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ns)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ul)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},gl=class extends si{constructor(e,t,i,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:Ls,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nu=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$t}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vt(5,5,5),s=new Ii({name:"CubemapFromEquirect",uniforms:Os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new lt(r,s),o=t.minFilter;return t.minFilter===Li&&(t.minFilter=$t),new iu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},ah=new z,f1=new z,m1=new Fe,kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ah.subVectors(i,t).cross(f1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ah),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||m1.getNormalMatrix(e),r=this.coplanarPoint(ah).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dr=new an,Xo=new z,ks=class{constructor(e=new kn,t=new kn,i=new kn,r=new kn,s=new kn,a=new kn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],p=r[8],f=r[9],g=r[10],m=r[11],v=r[12],x=r[13],y=r[14],_=r[15];if(i[0].setComponents(l-s,u-c,m-p,_-v).normalize(),i[1].setComponents(l+s,u+c,m+p,_+v).normalize(),i[2].setComponents(l+a,u+h,m+f,_+x).normalize(),i[3].setComponents(l-a,u-h,m-f,_-x).normalize(),i[4].setComponents(l-o,u-d,m-g,_-y).normalize(),t===Ns)i[5].setComponents(l+o,u+d,m+g,_+y).normalize();else{if(t!==ul)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,g,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){return Dr.center.set(0,0,0),Dr.radius=.7071067811865476,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Xo.x=r.normal.x>0?e.max.x:e.min.x,Xo.y=r.normal.y>0?e.max.y:e.min.y,Xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ia=class n extends et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let x=v*u-a;for(let y=0;y<c;y++){let _=y*d-s;f.push(_,-x,0),g.push(0,0,1),m.push(y/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let y=x+c*v,_=x+c*(v+1),A=x+1+c*(v+1),C=x+1+c*v;p.push(y,_,C),p.push(_,A,C)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},He={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},ve={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},fn={basic:{uniforms:Jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Jt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Jt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Oe(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Jt([ve.points,ve.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Jt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Jt([ve.common,ve.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Jt([ve.sprite,ve.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Jt([ve.common,ve.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Jt([ve.lights,ve.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};fn.physical={uniforms:Jt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};qo={r:0,b:0,g:0},Ur=new yn,v1=new Ee;dr=class extends La{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ip=[.125,.215,.35,.446,.526,.582],xa=20,oh=new dr,Dp=new Oe,lh=null,ch=0,hh=0,uh=!1,Or=(1+Math.sqrt(5))/2,Es=1/Or,Up=[new z(-Or,Es,0),new z(Or,Es,0),new z(-Es,0,Or),new z(Es,0,Or),new z(0,Or,-Es),new z(0,Or,Es),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],vl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,hh),this._renderer.xr.enabled=uh,e.scissorTest=!1,Yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ls||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),hh=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:Ha,format:vn,colorSpace:Vs,depthBuffer:!1},r=Np(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Np(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+Ip.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=Ip[u-a+4-1]:u===0&&(f=0),c.push(f);let g=1/(p-2),m=-g,v=1+g,x=[m,m,v,m,v,v,m,m,v,v,m,v],y=6,_=6,A=3,C=2,R=1,I=new Float32Array(A*_*y),P=new Float32Array(C*_*y),L=new Float32Array(R*_*y);for(let O=0;O<y;O++){let V=O%3*2/3-1,H=O>2?0:-1,G=[V,H,0,V+2/3,H,0,V+2/3,H+1,0,V,H,0,V+2/3,H+1,0,V,H+1,0];I.set(G,A*_*O),P.set(x,C*_*O);let X=[O,O,O,O,O,O];L.set(X,R*_*O)}let T=new et;T.setAttribute("position",new xi(I,A)),T.setAttribute("uv",new xi(P,C)),T.setAttribute("faceIndex",new xi(L,R)),o.push(T),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(xa),h=new z(0,1,0);return new Ii({name:"SphericalGaussianBlur",defines:{n:xa,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:ed(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,i,r){let s=new Kt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Dp),l.toneMapping=0,l.autoClear=!1;let d=new on({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new lt(new vt,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(Dp),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):m===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let v=this._cubeSize;Yo(r,m*v,g>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ls||e.mapping===Is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Op());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Yo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,oh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Up[(r-s-1)%Up.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new lt(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,g=isFinite(s)?1+Math.floor(3*f):xa;g>xa&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let m=[],v=0;for(let _=0;_<xa;++_){let A=_/f,C=Math.exp(-A*A/2);m.push(C),_===0?v+=C:_<g&&(v+=2*C)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-i;let y=this._sizeLods[r];Yo(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,oh)}};xl=class extends si{constructor(e,t,i,r,s,a,o,l,c,h=1026){if(h!==Ca&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ca&&(i=Br),i===void 0&&h===Us&&(i=Ds),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:rn,this.minFilter=l!==void 0?l:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Lf=new si,Fp=new xl(1,1),If=new pl,Df=new tu,Uf=new gl,zp=[],Bp=[],Hp=new Float32Array(16),Vp=new Float32Array(9),Gp=new Float32Array(4);ru=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return L1;case 35664:return I1;case 35665:return D1;case 35666:return U1;case 35674:return N1;case 35675:return O1;case 35676:return k1;case 5124:case 35670:return F1;case 35667:case 35671:return z1;case 35668:case 35672:return B1;case 35669:case 35673:return H1;case 5125:return V1;case 36294:return G1;case 36295:return W1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}})(t.type)}},su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return J1;case 35664:return K1;case 35665:return $1;case 35666:return Q1;case 35674:return eg;case 35675:return tg;case 35676:return ig;case 5124:case 35670:return ng;case 35667:case 35671:return rg;case 35668:case 35672:return sg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return fg}})(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},dh=/(\w+)(\])?(\[|\.)?/g;Ps=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);mg(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};gg=0,Xp=new Fe;Zo=new z;_g=/^[ \t]*#include +<([\w\d./]+)>/gm;Mg=new Map;wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Eg=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cu(e),t.set(e,i)),i}},cu=class{constructor(e){this.id=Eg++,this.code=e,this.usedTimes=0}};Ig=0;hu=class extends Vr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uu=class extends Vr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};kg={[O0]:1,[F0]:6,[B0]:7,[z0]:5,[k0]:0,[V0]:2,[G0]:4,[H0]:3};du=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},lr=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Hg={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),v=this._getHandJoint(c,g);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Hg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new si;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ii({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ia(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends ur{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,g=new pu,m=t.getContextAttributes(),v=null,x=null,y=[],_=[],A=new he,C=null,R=new Kt;R.viewport=new ot;let I=new Kt;I.viewport=new ot;let P=[R,I],L=new du,T=null,O=null;function V(te){let ne=_.indexOf(te.inputSource);if(ne===-1)return;let le=y[ne];le!==void 0&&(le.update(te.inputSource,te.frame,c||a),le.dispatchEvent({type:te.type,data:te.inputSource}))}function H(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",G);for(let te=0;te<y.length;te++){let ne=_[te];ne!==null&&(_[te]=null,y[te].disconnect(ne))}T=null,O=null,g.reset(),e.setRenderTarget(v),p=null,u=null,d=null,r=null,x=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}function G(te){for(let ne=0;ne<te.removed.length;ne++){let le=te.removed[ne],de=_.indexOf(le);de>=0&&(_[de]=null,y[de].disconnect(le))}for(let ne=0;ne<te.added.length;ne++){let le=te.added[ne],de=_.indexOf(le);if(de===-1){for(let b=0;b<y.length;b++){if(b>=_.length){_.push(le),de=b;break}if(_[b]===null){_[b]=le,de=b;break}}if(de===-1)break}let pe=y[de];pe&&pe.connect(le)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ne=y[te];return ne===void 0&&(ne=new wa,y[te]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(te){let ne=y[te];return ne===void 0&&(ne=new wa,y[te]=ne),ne.getGripSpace()},this.getHand=function(te){let ne=y[te];return ne===void 0&&(ne=new wa,y[te]=ne),ne.getHandSpace()},this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",H),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),r.renderState.layers===void 0){let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new zn(p.framebufferWidth,p.framebufferHeight,{format:vn,type:hr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,le=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?Us:Ca,le=m.stencil?Ds:Br);let pe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(pe),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new zn(u.textureWidth,u.textureHeight,{format:vn,type:hr,depthTexture:new xl(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};let X=new z,$=new z;function K(te,ne){ne===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ne.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let ne=te.near,le=te.far;g.texture!==null&&(g.depthNear>0&&(ne=g.depthNear),g.depthFar>0&&(le=g.depthFar)),L.near=I.near=R.near=ne,L.far=I.far=R.far=le,T===L.near&&O===L.far||(r.updateRenderState({depthNear:L.near,depthFar:L.far}),T=L.near,O=L.far),R.layers.mask=2|te.layers.mask,I.layers.mask=4|te.layers.mask,L.layers.mask=R.layers.mask|I.layers.mask;let de=te.parent,pe=L.cameras;K(L,de);for(let b=0;b<pe.length;b++)K(pe[b],de);pe.length===2?(function(b,S,U){X.setFromMatrixPosition(S.matrixWorld),$.setFromMatrixPosition(U.matrixWorld);let F=X.distanceTo($),M=S.projectionMatrix.elements,E=U.projectionMatrix.elements,w=M[14]/(M[10]-1),D=M[14]/(M[10]+1),N=(M[9]+1)/M[5],W=(M[9]-1)/M[5],B=(M[8]-1)/M[0],j=(E[8]+1)/E[0],Z=w*B,J=w*j,ee=F/(-B+j),re=ee*-B;if(S.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(re),b.translateZ(ee),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert(),M[10]===-1)b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse);else{let fe=w+ee,xe=D+ee,Se=Z-re,ye=J+(F-re),me=N*D/xe*fe,Ae=W*D/xe*fe;b.projectionMatrix.makePerspective(Se,ye,me,Ae,fe,xe),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()}})(L,R,I):L.projectionMatrix.copy(R.projectionMatrix),(function(b,S,U){U===null?b.matrix.copy(S.matrixWorld):(b.matrix.copy(U.matrixWorld),b.matrix.invert(),b.matrix.multiply(S.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(S.projectionMatrix),b.projectionMatrixInverse.copy(S.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*$h*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(te,L,de)},this.getCamera=function(){return L},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)};let ae=null,ce=new Pf;ce.setAnimationLoop((function(te,ne){if(h=ne.getViewerPose(c||a),f=ne,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let de=!1;le.length!==L.cameras.length&&(L.cameras.length=0,de=!0);for(let b=0;b<le.length;b++){let S=le[b],U=null;if(p!==null)U=p.getViewport(S);else{let M=d.getViewSubImage(u,S);U=M.viewport,b===0&&(e.setRenderTargetTextures(x,M.colorTexture,u.ignoreDepthValues?void 0:M.depthStencilTexture),e.setRenderTarget(x))}let F=P[b];F===void 0&&(F=new Kt,F.layers.enable(b),F.viewport=new ot,P[b]=F),F.matrix.fromArray(S.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(S.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(U.x,U.y,U.width,U.height),b===0&&(L.matrix.copy(F.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),de===!0&&L.cameras.push(F)}let pe=r.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let b=d.getDepthInformation(le[0]);b&&b.isValid&&b.texture&&g.init(e,b,r.renderState)}}for(let le=0;le<y.length;le++){let de=_[le],pe=y[le];de!==null&&pe!==void 0&&pe.update(de,ne,c||a)}ae&&ae(te,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),f=null})),this.setAnimationLoop=function(te){ae=te},this.dispose=function(){}}},Nr=new yn,Vg=new Ee;yl=class{constructor(e={}){let{canvas:t=e1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),g=new Int32Array(4),m=null,v=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=0,this.toneMappingExposure=1;let _=this,A=!1,C=0,R=0,I=null,P=-1,L=null,T=new ot,O=new ot,V=null,H=new Oe(0),G=0,X=t.width,$=t.height,K=1,ae=null,ce=null,te=new ot(0,0,X,$),ne=new ot(0,0,X,$),le=!1,de=new ks,pe=!1,b=!1,S=new Ee,U=new Ee,F=new z,M=new ot,E={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function D(){return I===null?K:1}let N,W,B,j,Z,J,ee,re,fe,xe,Se,ye,me,Ae,Re,Ie,ge,Ne,je,Ht,Vt,_t,Gt,mi,q=i;function Yt(k,Y){return t.getContext(k,Y)}try{let k={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ds,!1),t.addEventListener("webglcontextrestored",Xi,!1),t.addEventListener("webglcontextcreationerror",qi,!1),q===null){let Y="webgl2";if(q=Yt(Y,k),q===null)throw Yt(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}function Ci(){N=new T1(q),N.init(),_t=new Bg(q,N),W=new M1(q,N,e,_t),B=new Fg(q,N),W.reverseDepthBuffer&&u&&B.buffers.depth.setReversed(!0),j=new C1(q),Z=new Cg,J=new zg(q,N,B,Z,W,_t,j),ee=new w1(_),re=new S1(_),fe=new g1(q),Gt=new y1(q,fe),xe=new E1(q,fe,j,Gt),Se=new P1(q,xe,fe,j),je=new R1(q,W,J),Ie=new b1(Z),ye=new Ag(_,ee,re,N,W,Gt,Ie),me=new Gg(_,Z),Ae=new Pg,Re=new Ng(N),Ne=new x1(_,ee,re,B,Se,p,l),ge=new Og(_,Se,W),mi=new Wg(q,j,W,B),Ht=new _1(q,N,j),Vt=new A1(q,N,j),j.programs=ye.programs,_.capabilities=W,_.extensions=N,_.properties=Z,_.renderLists=Ae,_.shadowMap=ge,_.state=B,_.info=j}Ci();let rt=new fu(_,q);function ds(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Xi(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let k=j.autoReset,Y=ge.enabled,ie=ge.autoUpdate,oe=ge.needsUpdate,Q=ge.type;Ci(),j.autoReset=k,ge.enabled=Y,ge.autoUpdate=ie,ge.needsUpdate=oe,ge.type=Q}function qi(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function ni(k){let Y=k.target;Y.removeEventListener("dispose",ni),(function(ie){(function(oe){let Q=Z.get(oe).programs;Q!==void 0&&(Q.forEach((function(ue){ye.releaseProgram(ue)})),oe.isShaderMaterial&&ye.releaseShaderCache(oe))})(ie),Z.remove(ie)})(Y)}function Yi(k,Y,ie){k.transparent===!0&&k.side===2&&k.forceSinglePass===!1?(k.side=1,k.needsUpdate=!0,Co(k,Y,ie),k.side=0,k.needsUpdate=!0,Co(k,Y,ie),k.side=2):Co(k,Y,ie)}this.xr=rt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let k=N.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=N.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(k){k!==void 0&&(K=k,this.setSize(X,$,!1))},this.getSize=function(k){return k.set(X,$)},this.setSize=function(k,Y,ie=!0){rt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=k,$=Y,t.width=Math.floor(k*K),t.height=Math.floor(Y*K),ie===!0&&(t.style.width=k+"px",t.style.height=Y+"px"),this.setViewport(0,0,k,Y))},this.getDrawingBufferSize=function(k){return k.set(X*K,$*K).floor()},this.setDrawingBufferSize=function(k,Y,ie){X=k,$=Y,K=ie,t.width=Math.floor(k*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,k,Y)},this.getCurrentViewport=function(k){return k.copy(T)},this.getViewport=function(k){return k.copy(te)},this.setViewport=function(k,Y,ie,oe){k.isVector4?te.set(k.x,k.y,k.z,k.w):te.set(k,Y,ie,oe),B.viewport(T.copy(te).multiplyScalar(K).round())},this.getScissor=function(k){return k.copy(ne)},this.setScissor=function(k,Y,ie,oe){k.isVector4?ne.set(k.x,k.y,k.z,k.w):ne.set(k,Y,ie,oe),B.scissor(O.copy(ne).multiplyScalar(K).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(k){B.setScissorTest(le=k)},this.setOpaqueSort=function(k){ae=k},this.setTransparentSort=function(k){ce=k},this.getClearColor=function(k){return k.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(k=!0,Y=!0,ie=!0){let oe=0;if(k){let Q=!1;if(I!==null){let ue=I.texture.format;Q=ue===Qu||ue===$u||ue===Ku}if(Q){let ue=I.texture.type,be=ue===hr||ue===Br||ue===Aa||ue===Ds||ue===Yu||ue===Zu,Te=Ne.getClearColor(),Le=Ne.getClearAlpha(),ze=Te.r,Be=Te.g,De=Te.b;be?(f[0]=ze,f[1]=Be,f[2]=De,f[3]=Le,q.clearBufferuiv(q.COLOR,0,f)):(g[0]=ze,g[1]=Be,g[2]=De,g[3]=Le,q.clearBufferiv(q.COLOR,0,g))}else oe|=q.COLOR_BUFFER_BIT}Y&&(oe|=q.DEPTH_BUFFER_BIT),ie&&(oe|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ds,!1),t.removeEventListener("webglcontextrestored",Xi,!1),t.removeEventListener("webglcontextcreationerror",qi,!1),Ae.dispose(),Re.dispose(),Z.dispose(),ee.dispose(),re.dispose(),Se.dispose(),Gt.dispose(),mi.dispose(),ye.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",To),rt.removeEventListener("sessionend",Eo),Ji.stop()},this.renderBufferDirect=function(k,Y,ie,oe,Q,ue){Y===null&&(Y=E);let be=Q.isMesh&&Q.matrixWorld.determinant()<0,Te=(function(Xe,Zt,kt,Ve,ke){Zt.isScene!==!0&&(Zt=E),J.resetTextureUnits();let Ki=Zt.fog,Ic=Ve.isMeshStandardMaterial?Zt.environment:null,ua=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Vs,ps=(Ve.isMeshStandardMaterial?re:ee).get(Ve.envMap||Ic),Dc=Ve.vertexColors===!0&&!!kt.attributes.color&&kt.attributes.color.itemSize===4,Uc=!!kt.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),Nc=!!kt.morphAttributes.position,Qn=!!kt.morphAttributes.normal,m0=!!kt.morphAttributes.color,np=0;Ve.toneMapped&&(I!==null&&I.isXRRenderTarget!==!0||(np=_.toneMapping));let rp=kt.morphAttributes.position||kt.morphAttributes.normal||kt.morphAttributes.color,g0=rp!==void 0?rp.length:0,We=Z.get(Ve),v0=v.state.lights;if(pe===!0&&(b===!0||Xe!==L)){let Ri=Xe===L&&Ve.id===P;Ie.setState(Ve,Xe,Ri)}let $i=!1;Ve.version===We.__version?We.needsLights&&We.lightsStateVersion!==v0.state.version||We.outputColorSpace!==ua||ke.isBatchedMesh&&We.batching===!1?$i=!0:ke.isBatchedMesh||We.batching!==!0?ke.isBatchedMesh&&We.batchingColor===!0&&ke.colorTexture===null||ke.isBatchedMesh&&We.batchingColor===!1&&ke.colorTexture!==null||ke.isInstancedMesh&&We.instancing===!1?$i=!0:ke.isInstancedMesh||We.instancing!==!0?ke.isSkinnedMesh&&We.skinning===!1?$i=!0:ke.isSkinnedMesh||We.skinning!==!0?ke.isInstancedMesh&&We.instancingColor===!0&&ke.instanceColor===null||ke.isInstancedMesh&&We.instancingColor===!1&&ke.instanceColor!==null||ke.isInstancedMesh&&We.instancingMorph===!0&&ke.morphTexture===null||ke.isInstancedMesh&&We.instancingMorph===!1&&ke.morphTexture!==null||We.envMap!==ps||Ve.fog===!0&&We.fog!==Ki?$i=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===Ie.numPlanes&&We.numIntersection===Ie.numIntersection?(We.vertexAlphas!==Dc||We.vertexTangents!==Uc||We.morphTargets!==Nc||We.morphNormals!==Qn||We.morphColors!==m0||We.toneMapping!==np||We.morphTargetsCount!==g0)&&($i=!0):$i=!0:$i=!0:$i=!0:$i=!0:($i=!0,We.__version=Ve.version);let Cr=We.currentProgram;$i===!0&&(Cr=Co(Ve,Zt,ke));let sp=!1,da=!1,Oc=!1,gt=Cr.getUniforms(),er=We.uniforms;if(B.useProgram(Cr.program)&&(sp=!0,da=!0,Oc=!0),Ve.id!==P&&(P=Ve.id,da=!0),sp||L!==Xe){B.buffers.depth.getReversed()?(S.copy(Xe.projectionMatrix),(function(Rr){let st=Rr.elements;st[2]=.5*st[2]+.5*st[3],st[6]=.5*st[6]+.5*st[7],st[10]=.5*st[10]+.5*st[11],st[14]=.5*st[14]+.5*st[15]})(S),(function(Rr){let st=Rr.elements;st[11]===-1?(st[10]=-st[10]-1,st[14]=-st[14]):(st[10]=-st[10],st[14]=1-st[14])})(S),gt.setValue(q,"projectionMatrix",S)):gt.setValue(q,"projectionMatrix",Xe.projectionMatrix),gt.setValue(q,"viewMatrix",Xe.matrixWorldInverse);let Ri=gt.map.cameraPosition;Ri!==void 0&&Ri.setValue(q,F.setFromMatrixPosition(Xe.matrixWorld)),W.logarithmicDepthBuffer&&gt.setValue(q,"logDepthBufFC",2/(Math.log(Xe.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&gt.setValue(q,"isOrthographic",Xe.isOrthographicCamera===!0),L!==Xe&&(L=Xe,da=!0,Oc=!0)}if(ke.isSkinnedMesh){gt.setOptional(q,ke,"bindMatrix"),gt.setOptional(q,ke,"bindMatrixInverse");let Ri=ke.skeleton;Ri&&(Ri.boneTexture===null&&Ri.computeBoneTexture(),gt.setValue(q,"boneTexture",Ri.boneTexture,J))}ke.isBatchedMesh&&(gt.setOptional(q,ke,"batchingTexture"),gt.setValue(q,"batchingTexture",ke._matricesTexture,J),gt.setOptional(q,ke,"batchingIdTexture"),gt.setValue(q,"batchingIdTexture",ke._indirectTexture,J),gt.setOptional(q,ke,"batchingColorTexture"),ke._colorsTexture!==null&&gt.setValue(q,"batchingColorTexture",ke._colorsTexture,J));let kc=kt.morphAttributes;kc.position===void 0&&kc.normal===void 0&&kc.color===void 0||je.update(ke,kt,Cr),(da||We.receiveShadow!==ke.receiveShadow)&&(We.receiveShadow=ke.receiveShadow,gt.setValue(q,"receiveShadow",ke.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(er.envMap.value=ps,er.flipEnvMap.value=ps.isCubeTexture&&ps.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&Zt.environment!==null&&(er.envMapIntensity.value=Zt.environmentIntensity),da&&(gt.setValue(q,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&(Qi=Oc,(pn=er).ambientLightColor.needsUpdate=Qi,pn.lightProbe.needsUpdate=Qi,pn.directionalLights.needsUpdate=Qi,pn.directionalLightShadows.needsUpdate=Qi,pn.pointLights.needsUpdate=Qi,pn.pointLightShadows.needsUpdate=Qi,pn.spotLights.needsUpdate=Qi,pn.spotLightShadows.needsUpdate=Qi,pn.rectAreaLights.needsUpdate=Qi,pn.hemisphereLights.needsUpdate=Qi),Ki&&Ve.fog===!0&&me.refreshFogUniforms(er,Ki),me.refreshMaterialUniforms(er,Ve,K,$,v.state.transmissionRenderTarget[Xe.id]),Ps.upload(q,tp(We),er,J));var pn,Qi;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Ps.upload(q,tp(We),er,J),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&gt.setValue(q,"center",ke.center),gt.setValue(q,"modelViewMatrix",ke.modelViewMatrix),gt.setValue(q,"normalMatrix",ke.normalMatrix),gt.setValue(q,"modelMatrix",ke.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let Ri=Ve.uniformsGroups;for(let Rr=0,st=Ri.length;Rr<st;Rr++){let ap=Ri[Rr];mi.update(ap,Cr),mi.bind(ap,Cr)}}return Cr})(k,Y,ie,oe,Q);B.setMaterial(oe,be);let Le=ie.index,ze=1;if(oe.wireframe===!0){if(Le=xe.getWireframeAttribute(ie),Le===void 0)return;ze=2}let Be=ie.drawRange,De=ie.attributes.position,Ge=Be.start*ze,dt=(Be.start+Be.count)*ze;ue!==null&&(Ge=Math.max(Ge,ue.start*ze),dt=Math.min(dt,(ue.start+ue.count)*ze)),Le!==null?(Ge=Math.max(Ge,0),dt=Math.min(dt,Le.count)):De!=null&&(Ge=Math.max(Ge,0),dt=Math.min(dt,De.count));let it=dt-Ge;if(it<0||it===1/0)return;let St;Gt.setup(Q,oe,Te,ie,Le);let nt=Ht;if(Le!==null&&(St=fe.get(Le),nt=Vt,nt.setIndex(St)),Q.isMesh)oe.wireframe===!0?(B.setLineWidth(oe.wireframeLinewidth*D()),nt.setMode(q.LINES)):nt.setMode(q.TRIANGLES);else if(Q.isLine){let Xe=oe.linewidth;Xe===void 0&&(Xe=1),B.setLineWidth(Xe*D()),Q.isLineSegments?nt.setMode(q.LINES):Q.isLineLoop?nt.setMode(q.LINE_LOOP):nt.setMode(q.LINE_STRIP)}else Q.isPoints?nt.setMode(q.POINTS):Q.isSprite&&nt.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)nt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))nt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Xe=Q._multiDrawStarts,Zt=Q._multiDrawCounts,kt=Q._multiDrawCount,Ve=Le?fe.get(Le).bytesPerElement:1,ke=Z.get(oe).currentProgram.getUniforms();for(let Ki=0;Ki<kt;Ki++)ke.setValue(q,"_gl_DrawID",Ki),nt.render(Xe[Ki]/Ve,Zt[Ki])}else if(Q.isInstancedMesh)nt.renderInstances(Ge,it,Q.count);else if(ie.isInstancedBufferGeometry){let Xe=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Zt=Math.min(ie.instanceCount,Xe);nt.renderInstances(Ge,it,Zt)}else nt.render(Ge,it)},this.compile=function(k,Y,ie=null){ie===null&&(ie=k),v=Re.get(ie),v.init(Y),y.push(v),ie.traverseVisible((function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))})),k!==ie&&k.traverseVisible((function(Q){Q.isLight&&Q.layers.test(Y.layers)&&(v.pushLight(Q),Q.castShadow&&v.pushShadow(Q))})),v.setupLights();let oe=new Set;return k.traverse((function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ue=Q.material;if(ue)if(Array.isArray(ue))for(let be=0;be<ue.length;be++){let Te=ue[be];Yi(Te,ie,Q),oe.add(Te)}else Yi(ue,ie,Q),oe.add(ue)})),y.pop(),v=null,oe},this.compileAsync=function(k,Y,ie=null){let oe=this.compile(k,Y,ie);return new Promise((Q=>{function ue(){oe.forEach((function(be){Z.get(be).currentProgram.isReady()&&oe.delete(be)})),oe.size!==0?setTimeout(ue,10):Q(k)}N.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)}))};let Zi=null;function To(){Ji.stop()}function Eo(){Ji.start()}let Ji=new Pf;function Lc(k,Y,ie,oe){if(k.visible===!1)return;if(k.layers.test(Y.layers)){if(k.isGroup)ie=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(Y);else if(k.isLight)v.pushLight(k),k.castShadow&&v.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||de.intersectsSprite(k)){oe&&M.setFromMatrixPosition(k.matrixWorld).applyMatrix4(U);let ue=Se.update(k),be=k.material;be.visible&&m.push(k,ue,be,ie,M.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||de.intersectsObject(k))){let ue=Se.update(k),be=k.material;if(oe&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),M.copy(k.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),M.copy(ue.boundingSphere.center)),M.applyMatrix4(k.matrixWorld).applyMatrix4(U)),Array.isArray(be)){let Te=ue.groups;for(let Le=0,ze=Te.length;Le<ze;Le++){let Be=Te[Le],De=be[Be.materialIndex];De&&De.visible&&m.push(k,ue,De,ie,M.z,Be)}}else be.visible&&m.push(k,ue,be,ie,M.z,null)}}let Q=k.children;for(let ue=0,be=Q.length;ue<be;ue++)Lc(Q[ue],Y,ie,oe)}function $d(k,Y,ie,oe){let Q=k.opaque,ue=k.transmissive,be=k.transparent;v.setupLightsView(ie),pe===!0&&Ie.setGlobalState(_.clippingPlanes,ie),oe&&B.viewport(T.copy(oe)),Q.length>0&&Ao(Q,Y,ie),ue.length>0&&Ao(ue,Y,ie),be.length>0&&Ao(be,Y,ie),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Qd(k,Y,ie,oe){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[oe.id]===void 0&&(v.state.transmissionRenderTarget[oe.id]=new zn(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?Ha:hr,minFilter:Li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let Q=v.state.transmissionRenderTarget[oe.id],ue=oe.viewport||T;Q.setSize(ue.z,ue.w);let be=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(H),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),w&&Ne.render(ie);let Te=_.toneMapping;_.toneMapping=0;let Le=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),v.setupLightsView(oe),pe===!0&&Ie.setGlobalState(_.clippingPlanes,oe),Ao(k,ie,oe),J.updateMultisampleRenderTarget(Q),J.updateRenderTargetMipmap(Q),N.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Be=0,De=Y.length;Be<De;Be++){let Ge=Y[Be],dt=Ge.object,it=Ge.geometry,St=Ge.material,nt=Ge.group;if(St.side===2&&dt.layers.test(oe.layers)){let Xe=St.side;St.side=1,St.needsUpdate=!0,ep(dt,ie,oe,it,St,nt),St.side=Xe,St.needsUpdate=!0,ze=!0}}ze===!0&&(J.updateMultisampleRenderTarget(Q),J.updateRenderTargetMipmap(Q))}_.setRenderTarget(be),_.setClearColor(H,G),Le!==void 0&&(oe.viewport=Le),_.toneMapping=Te}function Ao(k,Y,ie){let oe=Y.isScene===!0?Y.overrideMaterial:null;for(let Q=0,ue=k.length;Q<ue;Q++){let be=k[Q],Te=be.object,Le=be.geometry,ze=oe===null?be.material:oe,Be=be.group;Te.layers.test(ie.layers)&&ep(Te,Y,ie,Le,ze,Be)}}function ep(k,Y,ie,oe,Q,ue){k.onBeforeRender(_,Y,ie,oe,Q,ue),k.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Q.onBeforeRender(_,Y,ie,oe,k,ue),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=1,Q.needsUpdate=!0,_.renderBufferDirect(ie,Y,oe,Q,k,ue),Q.side=0,Q.needsUpdate=!0,_.renderBufferDirect(ie,Y,oe,Q,k,ue),Q.side=2):_.renderBufferDirect(ie,Y,oe,Q,k,ue),k.onAfterRender(_,Y,ie,oe,Q,ue)}function Co(k,Y,ie){Y.isScene!==!0&&(Y=E);let oe=Z.get(k),Q=v.state.lights,ue=v.state.shadowsArray,be=Q.state.version,Te=ye.getParameters(k,Q.state,ue,Y,ie),Le=ye.getProgramCacheKey(Te),ze=oe.programs;oe.environment=k.isMeshStandardMaterial?Y.environment:null,oe.fog=Y.fog,oe.envMap=(k.isMeshStandardMaterial?re:ee).get(k.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&k.envMap===null?Y.environmentRotation:k.envMapRotation,ze===void 0&&(k.addEventListener("dispose",ni),ze=new Map,oe.programs=ze);let Be=ze.get(Le);if(Be!==void 0){if(oe.currentProgram===Be&&oe.lightsStateVersion===be)return ip(k,Te),Be}else Te.uniforms=ye.getUniforms(k),k.onBeforeCompile(Te,_),Be=ye.acquireProgram(Te,Le),ze.set(Le,Be),oe.uniforms=Te.uniforms;let De=oe.uniforms;return(k.isShaderMaterial||k.isRawShaderMaterial)&&k.clipping!==!0||(De.clippingPlanes=Ie.uniform),ip(k,Te),oe.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(k),oe.lightsStateVersion=be,oe.needsLights&&(De.ambientLightColor.value=Q.state.ambient,De.lightProbe.value=Q.state.probe,De.directionalLights.value=Q.state.directional,De.directionalLightShadows.value=Q.state.directionalShadow,De.spotLights.value=Q.state.spot,De.spotLightShadows.value=Q.state.spotShadow,De.rectAreaLights.value=Q.state.rectArea,De.ltc_1.value=Q.state.rectAreaLTC1,De.ltc_2.value=Q.state.rectAreaLTC2,De.pointLights.value=Q.state.point,De.pointLightShadows.value=Q.state.pointShadow,De.hemisphereLights.value=Q.state.hemi,De.directionalShadowMap.value=Q.state.directionalShadowMap,De.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,De.spotShadowMap.value=Q.state.spotShadowMap,De.spotLightMatrix.value=Q.state.spotLightMatrix,De.spotLightMap.value=Q.state.spotLightMap,De.pointShadowMap.value=Q.state.pointShadowMap,De.pointShadowMatrix.value=Q.state.pointShadowMatrix),oe.currentProgram=Be,oe.uniformsList=null,Be}function tp(k){if(k.uniformsList===null){let Y=k.currentProgram.getUniforms();k.uniformsList=Ps.seqWithValue(Y.seq,k.uniforms)}return k.uniformsList}function ip(k,Y){let ie=Z.get(k);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}Ji.setAnimationLoop((function(k){Zi&&Zi(k)})),typeof self!="undefined"&&Ji.setContext(self),this.setAnimationLoop=function(k){Zi=k,rt.setAnimationLoop(k),k===null?Ji.stop():Ji.start()},rt.addEventListener("sessionstart",To),rt.addEventListener("sessionend",Eo),this.render=function(k,Y){if(Y!==void 0&&Y.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(A===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(Y),Y=rt.getCamera()),k.isScene===!0&&k.onBeforeRender(_,k,Y,I),v=Re.get(k,y.length),v.init(Y),y.push(v),U.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),de.setFromProjectionMatrix(U),b=this.localClippingEnabled,pe=Ie.init(this.clippingPlanes,b),m=Ae.get(k,x.length),m.init(),x.push(m),rt.enabled===!0&&rt.isPresenting===!0){let ue=_.xr.getDepthSensingMesh();ue!==null&&Lc(ue,Y,-1/0,_.sortObjects)}Lc(k,Y,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ae,ce),w=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,w&&Ne.addToRenderList(m,k),this.info.render.frame++,pe===!0&&Ie.beginShadows();let ie=v.state.shadowsArray;ge.render(ie,k,Y),pe===!0&&Ie.endShadows(),this.info.autoReset===!0&&this.info.reset();let oe=m.opaque,Q=m.transmissive;if(v.setupLights(),Y.isArrayCamera){let ue=Y.cameras;if(Q.length>0)for(let be=0,Te=ue.length;be<Te;be++)Qd(oe,Q,k,ue[be]);w&&Ne.render(k);for(let be=0,Te=ue.length;be<Te;be++){let Le=ue[be];$d(m,k,Le,Le.viewport)}}else Q.length>0&&Qd(oe,Q,k,Y),w&&Ne.render(k),$d(m,k,Y);I!==null&&(J.updateMultisampleRenderTarget(I),J.updateRenderTargetMipmap(I)),k.isScene===!0&&k.onAfterRender(_,k,Y),Gt.resetDefaultState(),P=-1,L=null,y.pop(),y.length>0?(v=y[y.length-1],pe===!0&&Ie.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(k,Y,ie){Z.get(k.texture).__webglTexture=Y,Z.get(k.depthTexture).__webglTexture=ie;let oe=Z.get(k);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=ie===void 0,oe.__autoAllocateDepthBuffer||N.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,Y){let ie=Z.get(k);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(k,Y=0,ie=0){I=k,C=Y,R=ie;let oe=!0,Q=null,ue=!1,be=!1;if(k){let Te=Z.get(k);if(Te.__useDefaultFramebuffer!==void 0)B.bindFramebuffer(q.FRAMEBUFFER,null),oe=!1;else if(Te.__webglFramebuffer===void 0)J.setupRenderTarget(k);else if(Te.__hasExternalTextures)J.rebindTextures(k,Z.get(k.texture).__webglTexture,Z.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Be=k.depthTexture;if(Te.__boundDepthTexture!==Be){if(Be!==null&&Z.has(Be)&&(k.width!==Be.image.width||k.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(k)}}let Le=k.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(be=!0);let ze=Z.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Q=Array.isArray(ze[Y])?ze[Y][ie]:ze[Y],ue=!0):Q=k.samples>0&&J.useMultisampledRTT(k)===!1?Z.get(k).__webglMultisampledFramebuffer:Array.isArray(ze)?ze[ie]:ze,T.copy(k.viewport),O.copy(k.scissor),V=k.scissorTest}else T.copy(te).multiplyScalar(K).floor(),O.copy(ne).multiplyScalar(K).floor(),V=le;if(B.bindFramebuffer(q.FRAMEBUFFER,Q)&&oe&&B.drawBuffers(k,Q),B.viewport(T),B.scissor(O),B.setScissorTest(V),ue){let Te=Z.get(k.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Te.__webglTexture,ie)}else if(be){let Te=Z.get(k.texture),Le=Y||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Te.__webglTexture,ie||0,Le)}P=-1},this.readRenderTargetPixels=function(k,Y,ie,oe,Q,ue,be){if(!k||!k.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Z.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Te){B.bindFramebuffer(q.FRAMEBUFFER,Te);try{let Le=k.texture,ze=Le.format,Be=Le.type;if(!W.textureFormatReadable(ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=k.width-oe&&ie>=0&&ie<=k.height-Q&&q.readPixels(Y,ie,oe,Q,_t.convert(ze),_t.convert(Be),ue)}finally{let Le=I!==null?Z.get(I).__webglFramebuffer:null;B.bindFramebuffer(q.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(k,Y,ie,oe,Q,ue,be){if(!k||!k.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Z.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&be!==void 0&&(Te=Te[be]),Te){let Le=k.texture,ze=Le.format,Be=Le.type;if(!W.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=k.width-oe&&ie>=0&&ie<=k.height-Q){B.bindFramebuffer(q.FRAMEBUFFER,Te);let De=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,De),q.bufferData(q.PIXEL_PACK_BUFFER,ue.byteLength,q.STREAM_READ),q.readPixels(Y,ie,oe,Q,_t.convert(ze),_t.convert(Be),0);let Ge=I!==null?Z.get(I).__webglFramebuffer:null;B.bindFramebuffer(q.FRAMEBUFFER,Ge);let dt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await(function(it,St,nt){return new Promise((function(Xe,Zt){setTimeout((function kt(){switch(it.clientWaitSync(St,it.SYNC_FLUSH_COMMANDS_BIT,0)){case it.WAIT_FAILED:Zt();break;case it.TIMEOUT_EXPIRED:setTimeout(kt,nt);break;default:Xe()}}),nt)}))})(q,dt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,De),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ue),q.deleteBuffer(De),q.deleteSync(dt),ue}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,Y=null,ie=0){k.isTexture!==!0&&(ba("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,k=arguments[1]);let oe=Math.pow(2,-ie),Q=Math.floor(k.image.width*oe),ue=Math.floor(k.image.height*oe),be=Y!==null?Y.x:0,Te=Y!==null?Y.y:0;J.setTexture2D(k,0),q.copyTexSubImage2D(q.TEXTURE_2D,ie,0,0,be,Te,Q,ue),B.unbindTexture()},this.copyTextureToTexture=function(k,Y,ie=null,oe=null,Q=0){let ue,be,Te,Le,ze,Be,De,Ge,dt;k.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,k=arguments[1],Y=arguments[2],Q=arguments[3]||0,ie=null);let it=k.isCompressedTexture?k.mipmaps[Q]:k.image;ie!==null?(ue=ie.max.x-ie.min.x,be=ie.max.y-ie.min.y,Te=ie.isBox3?ie.max.z-ie.min.z:1,Le=ie.min.x,ze=ie.min.y,Be=ie.isBox3?ie.min.z:0):(ue=it.width,be=it.height,Te=it.depth||1,Le=0,ze=0,Be=0),oe!==null?(De=oe.x,Ge=oe.y,dt=oe.z):(De=0,Ge=0,dt=0);let St=_t.convert(Y.format),nt=_t.convert(Y.type),Xe;Y.isData3DTexture?(J.setTexture3D(Y,0),Xe=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(J.setTexture2DArray(Y,0),Xe=q.TEXTURE_2D_ARRAY):(J.setTexture2D(Y,0),Xe=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);let Zt=q.getParameter(q.UNPACK_ROW_LENGTH),kt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ve=q.getParameter(q.UNPACK_SKIP_PIXELS),ke=q.getParameter(q.UNPACK_SKIP_ROWS),Ki=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,it.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,it.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Le),q.pixelStorei(q.UNPACK_SKIP_ROWS,ze),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Be);let Ic=k.isDataArrayTexture||k.isData3DTexture,ua=Y.isDataArrayTexture||Y.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){let ps=Z.get(k),Dc=Z.get(Y),Uc=Z.get(ps.__renderTarget),Nc=Z.get(Dc.__renderTarget);B.bindFramebuffer(q.READ_FRAMEBUFFER,Uc.__webglFramebuffer),B.bindFramebuffer(q.DRAW_FRAMEBUFFER,Nc.__webglFramebuffer);for(let Qn=0;Qn<Te;Qn++)Ic&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Z.get(k).__webglTexture,Q,Be+Qn),k.isDepthTexture?(ua&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Z.get(Y).__webglTexture,Q,dt+Qn),q.blitFramebuffer(Le,ze,ue,be,De,Ge,ue,be,q.DEPTH_BUFFER_BIT,q.NEAREST)):ua?q.copyTexSubImage3D(Xe,Q,De,Ge,dt+Qn,Le,ze,ue,be):q.copyTexSubImage2D(Xe,Q,De,Ge,dt+Qn,Le,ze,ue,be);B.bindFramebuffer(q.READ_FRAMEBUFFER,null),B.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ua?k.isDataTexture||k.isData3DTexture?q.texSubImage3D(Xe,Q,De,Ge,dt,ue,be,Te,St,nt,it.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Xe,Q,De,Ge,dt,ue,be,Te,St,it.data):q.texSubImage3D(Xe,Q,De,Ge,dt,ue,be,Te,St,nt,it):k.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Q,De,Ge,ue,be,St,nt,it.data):k.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Q,De,Ge,it.width,it.height,St,it.data):q.texSubImage2D(q.TEXTURE_2D,Q,De,Ge,ue,be,St,nt,it);q.pixelStorei(q.UNPACK_ROW_LENGTH,Zt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,kt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ve),q.pixelStorei(q.UNPACK_SKIP_ROWS,ke),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ki),Q===0&&Y.generateMipmaps&&q.generateMipmap(Xe),B.unbindTexture()},this.copyTextureToTexture3D=function(k,Y,ie=null,oe=null,Q=0){return k.isTexture!==!0&&(ba("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,oe=arguments[1]||null,k=arguments[2],Y=arguments[3],Q=arguments[4]||0),ba('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,Y,ie,oe,Q)},this.initRenderTarget=function(k){Z.get(k).__webglFramebuffer===void 0&&J.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?J.setTextureCube(k,0):k.isData3DTexture?J.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?J.setTexture2DArray(k,0):J.setTexture2D(k,0),B.unbindTexture()},this.resetState=function(){C=0,R=0,I=null,B.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}},_l=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ml=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},dx=new z,px=new z,fx=new z,mx=new z,gx=new he,vx=new he,xx=new Ee,yx=new z,_x=new z,Mx=new z,bx=new he,wx=new he,Sx=new he,Tx=new z,Ex=new z,Ax=new z,Cx=new ot,Rx=new ot,Px=new z,Lx=new Ee,Ix=new z,Dx=new an,Ux=new Ee,Nx=new Hr,Gr=class extends si{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ox=new Ee,kx=new Ee,bl=class extends xi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},As=new Ee,nf=new Ee,Jo=[],rf=new yi,jg=new Ee,_a=new lt,Ma=new an,Fs=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bl(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,As),rf.copy(e.boundingBox).applyMatrix4(As),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,As),Ma.copy(e.boundingSphere).applyMatrix4(As),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,As),nf.multiplyMatrices(i,As),_a.matrixWorld=nf,_a.raycast(e,Jo);for(let a=0,o=Jo.length;a<o;a++){let l=Jo[a];l.instanceId=s,l.object=this,t.push(l)}Jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bl(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(r*this.count),r,this.count,Ju,gn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},mu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},Fx=new Ee,zx=new Oe(1,1,1),Bx=new ks,Hx=new yi,Vx=new an,Gx=new z,Wx=new z,jx=new z,Xx=new mu,qx=new lt,Yx=new z,Zx=new z,Jx=new Ee,Kx=new Hr,$x=new an,Qx=new z,ey=new z,ty=new z,iy=new z,ny=new Ee,ry=new Hr,sy=new an,ay=new z,Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new z,r=[],s=[],a=[],o=new z,l=new Ee;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ft(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ft(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Da=class extends Di{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gu=class extends Da{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ko=new z,ph=new td,fh=new td,mh=new td,zs=class extends Di{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ko.subVectors(r[0],r[1]).add(r[0]),o=Ko);let d=r[c%s],u=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ko.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ko),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);g<1e-4&&(g=1),f<1e-4&&(f=g),m<1e-4&&(m=g),ph.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,g,m),fh.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,g,m),mh.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,g,m)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),fh.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),mh.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(ph.calc(h),fh.calc(h),mh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};wl=class extends Di{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ta(e,r.x,s.x,a.x,o.x),Ta(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vu=class extends Di{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ta(e,r.x,s.x,a.x,o.x),Ta(e,r.y,s.y,a.y,o.y),Ta(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends Di{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xu=class extends Di{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends Di{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Sa(e,r.x,s.x,a.x),Sa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Di{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Sa(e,r.x,s.x,a.x),Sa(e,r.y,s.y,a.y),Sa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends Di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(sf(o,l.x,c.x,h.x,d.x),sf(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:zs,CubicBezierCurve:wl,CubicBezierCurve3:vu,EllipseCurve:Da,LineCurve:Sl,LineCurve3:xu,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:El,SplineCurve:Al}),yu=class extends Di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Cl[r.type]().fromJSON(r))}return this}},Wr=class extends yu{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Sl(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Tl(this.currentPoint.clone(),new he(e,t),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new wl(this.currentPoint.clone(),new he(e,t),new he(i,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Al(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new Da(e,t,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rl=class n extends et{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ft(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new z,u=new he,p=new z,f=new z,g=new z,m=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-m,p.z=0*v,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=t;x++){let y=i+x*h*r,_=Math.sin(y),A=Math.cos(y);for(let C=0;C<=e.length-1;C++){d.x=e[C].x*_,d.y=e[C].y,d.z=e[C].x*A,a.push(d.x,d.y,d.z),u.x=x/t,u.y=C/(e.length-1),o.push(u.x,u.y);let R=l[3*C+0]*_,I=l[3*C+1],P=l[3*C+0]*A;c.push(R,I,P)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,A=_,C=_+e.length,R=_+e.length+1,I=_+1;s.push(A,C,I),s.push(R,I,C)}this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},_u=class n extends Rl{constructor(e=1,t=1,i=4,r=8){let s=new Wr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Mu=class n extends et{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new z,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xt=class n extends et{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,g=[],m=i/2,v=0;function x(y){let _=f,A=new he,C=new z,R=0,I=y===!0?e:t,P=y===!0?1:-1;for(let T=1;T<=r;T++)d.push(0,m*P,0),u.push(0,P,0),p.push(.5,.5),f++;let L=f;for(let T=0;T<=r;T++){let O=T/r*l+o,V=Math.cos(O),H=Math.sin(O);C.x=I*H,C.y=m*P,C.z=I*V,d.push(C.x,C.y,C.z),u.push(0,P,0),A.x=.5*V+.5,A.y=.5*H*P+.5,p.push(A.x,A.y),f++}for(let T=0;T<r;T++){let O=_+T,V=L+T;y===!0?h.push(V,V+1,O):h.push(V+1,V,O),R+=3}c.addGroup(v,R,y===!0?1:2),v+=R}(function(){let y=new z,_=new z,A=0,C=(t-e)/i;for(let R=0;R<=s;R++){let I=[],P=R/s,L=P*(t-e)+e;for(let T=0;T<=r;T++){let O=T/r,V=O*l+o,H=Math.sin(V),G=Math.cos(V);_.x=L*H,_.y=-P*i+m,_.z=L*G,d.push(_.x,_.y,_.z),y.set(H,C,G).normalize(),u.push(y.x,y.y,y.z),p.push(O,1-P),I.push(f++)}g.push(I)}for(let R=0;R<r;R++)for(let I=0;I<s;I++){let P=g[I][R],L=g[I+1][R],T=g[I+1][R+1],O=g[I][R+1];(e>0||I!==0)&&(h.push(P,L,O),A+=3),(t>0||I!==s-1)&&(h.push(L,T,O),A+=3)}c.addGroup(v,A,0),v+=A})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bu=class n extends xt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class n extends et{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(u,p,f,g){let m=g+1,v=[];for(let x=0;x<=m;x++){v[x]=[];let y=u.clone().lerp(f,x/m),_=p.clone().lerp(f,x/m),A=m-x;for(let C=0;C<=A;C++)v[x][C]=C===0&&x===m?y:y.clone().lerp(_,C/A)}for(let x=0;x<m;x++)for(let y=0;y<2*(m-x)-1;y++){let _=Math.floor(y/2);y%2==0?(l(v[x][_+1]),l(v[x+1][_]),l(v[x][_])):(l(v[x][_+1]),l(v[x+1][_+1]),l(v[x+1][_]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,g){g<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=g/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new z,f=new z,g=new z;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],g),o(p,f,g,u)})(r),(function(u){let p=new z;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let u=new z;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let g=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-m)}var p;(function(){let f=new z,g=new z,m=new z,v=new z,x=new he,y=new he,_=new he;for(let A=0,C=0;A<s.length;A+=9,C+=6){f.set(s[A+0],s[A+1],s[A+2]),g.set(s[A+3],s[A+4],s[A+5]),m.set(s[A+6],s[A+7],s[A+8]),x.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),_.set(a[C+4],a[C+5]),v.copy(f).add(g).add(m).divideScalar(3);let R=d(v);h(x,C+0,f,R),h(y,C+2,g,R),h(_,C+4,m,R)}})(),(function(){for(let f=0;f<a.length;f+=6){let g=a[f+0],m=a[f+2],v=a[f+4],x=Math.max(g,m,v),y=Math.min(g,m,v);x>.9&&y<.1&&(g<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(s.slice(),3)),this.setAttribute("uv",new Ce(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},wu=class n extends jr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$o=new z,Qo=new z,gh=new z,el=new or,Su=class extends et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(cl*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:g,b:m,c:v}=el;if(g.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),el.getNormal(gh),d[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let x=0;x<3;x++){let y=(x+1)%3,_=d[x],A=d[y],C=el[h[x]],R=el[h[y]],I=`${_}_${A}`,P=`${A}_${_}`;P in u&&u[P]?(gh.dot(u[P].normal)<=s&&(p.push(C.x,C.y,C.z),p.push(R.x,R.y,R.z)),u[P]=null):I in u||(u[I]={index0:c[x],index1:c[y],normal:gh.clone()})}}for(let f in u)if(u[f]){let{index0:g,index1:m}=u[f];$o.fromBufferAttribute(o,g),Qo.fromBufferAttribute(o,m),p.push($o.x,$o.y,$o.z),p.push(Qo.x,Qo.y,Qo.z)}this.setAttribute("position",new Ce(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bs=class extends Wr{constructor(e){super(e),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Wr().fromJSON(r))}return this}},Xg=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=af(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(f,g,m,v){let x=[],y,_,A,C,R;for(y=0,_=g.length;y<_;y++)A=g[y]*v,C=y<_-1?g[y+1]*v:f.length,R=af(f,A,C,v,!1),R===R.next&&(R.steiner=!0),x.push(ev(R));for(x.sort(Kg),y=0;y<x.length;y++)m=$g(x[y],m);return m})(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<r;f+=t)d=n[f],u=n[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Ua(s,a,t,o,l,p,0),a};cr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];lf(e),cf(i,e);let a=e.length;t.forEach(lf);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,cf(i,t[l]);let o=Xg(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};ka=class n extends et{constructor(e=new Bs([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:iv,y,_,A,C,R,I=!1;v&&(y=v.getSpacedPoints(h),I=!0,u=!1,_=v.computeFrenetFrames(h,!1),A=new z,C=new z,R=new z),u||(m=0,p=0,f=0,g=0);let P=o.extractPoints(c),L=P.shape,T=P.holes;if(!cr.isClockWise(L)){L=L.reverse();for(let F=0,M=T.length;F<M;F++){let E=T[F];cr.isClockWise(E)&&(T[F]=E.reverse())}}let O=cr.triangulateShape(L,T),V=L;for(let F=0,M=T.length;F<M;F++){let E=T[F];L=L.concat(E)}function H(F,M,E){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(M,E)}let G=L.length,X=O.length;function $(F,M,E){let w,D,N,W=F.x-M.x,B=F.y-M.y,j=E.x-F.x,Z=E.y-F.y,J=W*W+B*B,ee=W*Z-B*j;if(Math.abs(ee)>Number.EPSILON){let re=Math.sqrt(J),fe=Math.sqrt(j*j+Z*Z),xe=M.x-B/re,Se=M.y+W/re,ye=((E.x-Z/fe-xe)*Z-(E.y+j/fe-Se)*j)/(W*Z-B*j);w=xe+W*ye-F.x,D=Se+B*ye-F.y;let me=w*w+D*D;if(me<=2)return new he(w,D);N=Math.sqrt(me/2)}else{let re=!1;W>Number.EPSILON?j>Number.EPSILON&&(re=!0):W<-Number.EPSILON?j<-Number.EPSILON&&(re=!0):Math.sign(B)===Math.sign(Z)&&(re=!0),re?(w=-B,D=W,N=Math.sqrt(J)):(w=W,D=B,N=Math.sqrt(J/2))}return new he(w/N,D/N)}let K=[];for(let F=0,M=V.length,E=M-1,w=F+1;F<M;F++,E++,w++)E===M&&(E=0),w===M&&(w=0),K[F]=$(V[F],V[E],V[w]);let ae=[],ce,te=K.concat();for(let F=0,M=T.length;F<M;F++){let E=T[F];ce=[];for(let w=0,D=E.length,N=D-1,W=w+1;w<D;w++,N++,W++)N===D&&(N=0),W===D&&(W=0),ce[w]=$(E[w],E[N],E[W]);ae.push(ce),te=te.concat(ce)}for(let F=0;F<m;F++){let M=F/m,E=p*Math.cos(M*Math.PI/2),w=f*Math.sin(M*Math.PI/2)+g;for(let D=0,N=V.length;D<N;D++){let W=H(V[D],K[D],w);de(W.x,W.y,-E)}for(let D=0,N=T.length;D<N;D++){let W=T[D];ce=ae[D];for(let B=0,j=W.length;B<j;B++){let Z=H(W[B],ce[B],w);de(Z.x,Z.y,-E)}}}let ne=f+g;for(let F=0;F<G;F++){let M=u?H(L[F],te[F],ne):L[F];I?(C.copy(_.normals[0]).multiplyScalar(M.x),A.copy(_.binormals[0]).multiplyScalar(M.y),R.copy(y[0]).add(C).add(A),de(R.x,R.y,R.z)):de(M.x,M.y,0)}for(let F=1;F<=h;F++)for(let M=0;M<G;M++){let E=u?H(L[M],te[M],ne):L[M];I?(C.copy(_.normals[F]).multiplyScalar(E.x),A.copy(_.binormals[F]).multiplyScalar(E.y),R.copy(y[F]).add(C).add(A),de(R.x,R.y,R.z)):de(E.x,E.y,d/h*F)}for(let F=m-1;F>=0;F--){let M=F/m,E=p*Math.cos(M*Math.PI/2),w=f*Math.sin(M*Math.PI/2)+g;for(let D=0,N=V.length;D<N;D++){let W=H(V[D],K[D],w);de(W.x,W.y,d+E)}for(let D=0,N=T.length;D<N;D++){let W=T[D];ce=ae[D];for(let B=0,j=W.length;B<j;B++){let Z=H(W[B],ce[B],w);I?de(Z.x,Z.y+y[h-1].y,y[h-1].x+E):de(Z.x,Z.y,d+E)}}}function le(F,M){let E=F.length;for(;--E>=0;){let w=E,D=E-1;D<0&&(D=F.length-1);for(let N=0,W=h+2*m;N<W;N++){let B=G*N,j=G*(N+1);b(M+w+B,M+D+B,M+D+j,M+w+j)}}}function de(F,M,E){l.push(F),l.push(M),l.push(E)}function pe(F,M,E){S(F),S(M),S(E);let w=r.length/3,D=x.generateTopUV(i,r,w-3,w-2,w-1);U(D[0]),U(D[1]),U(D[2])}function b(F,M,E,w){S(F),S(M),S(w),S(M),S(E),S(w);let D=r.length/3,N=x.generateSideWallUV(i,r,D-6,D-3,D-2,D-1);U(N[0]),U(N[1]),U(N[3]),U(N[1]),U(N[2]),U(N[3])}function S(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function U(F){s.push(F.x),s.push(F.y)}(function(){let F=r.length/3;if(u){let M=0,E=G*M;for(let w=0;w<X;w++){let D=O[w];pe(D[2]+E,D[1]+E,D[0]+E)}M=h+2*m,E=G*M;for(let w=0;w<X;w++){let D=O[w];pe(D[0]+E,D[1]+E,D[2]+E)}}else{for(let M=0;M<X;M++){let E=O[M];pe(E[2],E[1],E[0])}for(let M=0;M<X;M++){let E=O[M];pe(E[0]+G*h,E[1]+G*h,E[2]+G*h)}}i.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,M=0;le(V,M),M+=V.length;for(let E=0,w=T.length;E<w;E++){let D=T[E];le(D,M),M+=D.length}i.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Ce(r,3)),this.setAttribute("uv",new Ce(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Cl[r.type]().fromJSON(r)),new n(i,e.options)}},iv={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],g=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-d),new he(u,1-f),new he(g,1-v)]:[new he(o,1-l),new he(h,1-d),new he(p,1-f),new he(m,1-v)]}},qr=class n extends jr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Au=class n extends jr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Cu=class n extends et{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new z,f=new he;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){let v=s+m/i*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<r;g++){let m=g*(i+1);for(let v=0;v<i;v++){let x=v+m,y=x,_=x+i+1,A=x+i+2,C=x+1;o.push(y,_,C),o.push(_,A,C)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ru=class n extends et{constructor(e=new Bs([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;cr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let x=f[m];cr.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=cr.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let x=f[m];p=p.concat(x)}for(let m=0,v=p.length;m<v;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,v=g.length;m<v;m++){let x=g[m],y=x[0]+d,_=x[1]+d,A=x[2]+d;i.push(y,_,A),l+=3}}this.setIndex(i),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(s,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},Qt=class n extends et{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,u=new z,p=[],f=[],g=[],m=[];for(let v=0;v<=i;v++){let x=[],y=v/i,_=0;v===0&&a===0?_=.5/t:v===i&&l===Math.PI&&(_=-.5/t);for(let A=0;A<=t;A++){let C=A/t;d.x=-e*Math.cos(r+C*s)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(r+C*s)*Math.sin(a+y*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(C+_,1-y),x.push(c++)}h.push(x)}for(let v=0;v<i;v++)for(let x=0;x<t;x++){let y=h[v][x+1],_=h[v][x],A=h[v+1][x],C=h[v+1][x+1];(v!==0||a>0)&&p.push(y,_,C),(v!==i-1||l<Math.PI)&&p.push(_,A,C)}this.setIndex(p),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Pu=class n extends jr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Lu=class n extends et{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new z,d=new z,u=new z;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let g=f/r*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(g),d.y=(e+t*Math.cos(m))*Math.sin(g),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let g=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,v=(r+1)*(p-1)+f,x=(r+1)*p+f;a.push(g,m,x),a.push(m,v,x)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Iu=class n extends et{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=new z,u=new z,p=new z,f=new z,g=new z,m=new z,v=new z;for(let y=0;y<=i;++y){let _=y/i*s*Math.PI*2;x(_,s,a,e,p),x(_+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let A=0;A<=r;++A){let C=A/r*Math.PI*2,R=-t*Math.cos(C),I=t*Math.sin(C);d.x=p.x+(R*v.x+I*g.x),d.y=p.y+(R*v.y+I*g.y),d.z=p.z+(R*v.z+I*g.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(y/i),h.push(A/r)}}for(let y=1;y<=i;y++)for(let _=1;_<=r;_++){let A=(r+1)*(y-1)+(_-1),C=(r+1)*y+(_-1),R=(r+1)*y+_,I=(r+1)*(y-1)+_;o.push(A,C,I),o.push(C,R,I)}function x(y,_,A,C,R){let I=Math.cos(y),P=Math.sin(y),L=A/_*y,T=Math.cos(L);R.x=C*(2+T)*.5*I,R.y=C*(2+T)*P*.5,R.z=C*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Fa=class n extends et{constructor(e=new El(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new he,h=new z,d=[],u=[],p=[],f=[];function g(m){h=e.getPointAt(m/t,h);let v=a.normals[m],x=a.binormals[m];for(let y=0;y<=r;y++){let _=y/r*Math.PI*2,A=Math.sin(_),C=-Math.cos(_);l.x=C*v.x+A*x.x,l.y=C*v.y+A*x.y,l.z=C*v.z+A*x.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)g(m);g(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let x=(r+1)*(m-1)+(v-1),y=(r+1)*m+(v-1),_=(r+1)*m+v,A=(r+1)*(m-1)+v;f.push(x,y,A),f.push(y,_,A)}})()})(),this.setIndex(f),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Du=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new z,s=new z;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),hf(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),hf(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};oy=Object.freeze({__proto__:null,BoxGeometry:vt,CapsuleGeometry:_u,CircleGeometry:Mu,ConeGeometry:bu,CylinderGeometry:xt,DodecahedronGeometry:wu,EdgesGeometry:Su,ExtrudeGeometry:ka,IcosahedronGeometry:qr,LatheGeometry:Rl,OctahedronGeometry:Au,PlaneGeometry:Ia,PolyhedronGeometry:jr,RingGeometry:Cu,ShapeGeometry:Ru,SphereGeometry:Qt,TetrahedronGeometry:Pu,TorusGeometry:Lu,TorusKnotGeometry:Iu,TubeGeometry:Fa,WireframeGeometry:Du}),_n=class extends Vr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};Hs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uu=class extends Hs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:op,endingEnd:op}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lp:s=e,o=2*t-i;break;case cp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lp:a=e,l=2*i-t;break;case cp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),g=f*f,m=g*f,v=-u*m+2*u*g-u*f,x=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*f+1,y=(-1-p)*m+(1.5+p)*g+.5*f,_=p*m-p*g;for(let A=0;A!==o;++A)s[A]=v*a[h+A]+x*a[c+A]+y*a[l+A]+_*a[d+A];return s}},Nu=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Ou=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nl(t,this.TimeBufferType),this.values=nl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:nl(e.times,Array),values:nl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case hl:t=this.InterpolantFactoryMethodDiscrete;break;case Kh:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hl;case this.InterpolantFactoryMethodLinear:return Kh;case this.InterpolantFactoryMethodSmooth:return zc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&nv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};sn.prototype.TimeBufferType=Float32Array,sn.prototype.ValueBufferType=Float32Array,sn.prototype.DefaultInterpolation=Kh;Fr=class extends sn{constructor(e,t,i){super(e,t,i)}};Fr.prototype.ValueTypeName="bool",Fr.prototype.ValueBufferType=Array,Fr.prototype.DefaultInterpolation=hl,Fr.prototype.InterpolantFactoryMethodLinear=void 0,Fr.prototype.InterpolantFactoryMethodSmooth=void 0;ku=class extends sn{};ku.prototype.ValueTypeName="color";Fu=class extends sn{};Fu.prototype.ValueTypeName="number";zu=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Pl=class extends sn{InterpolantFactoryMethodLinear(e){return new zu(this.times,this.values,this.getValueSize(),e)}};Pl.prototype.ValueTypeName="quaternion",Pl.prototype.InterpolantFactoryMethodSmooth=void 0;zr=class extends sn{constructor(e,t,i){super(e,t,i)}};zr.prototype.ValueTypeName="string",zr.prototype.ValueBufferType=Array,zr.prototype.DefaultInterpolation=hl,zr.prototype.InterpolantFactoryMethodLinear=void 0,zr.prototype.InterpolantFactoryMethodSmooth=void 0;Bu=class extends sn{};Bu.prototype.ValueTypeName="vector";uf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Hu=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},rv=new Hu,za=class{constructor(e){this.manager=e!==void 0?e:rv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};za.DEFAULT_MATERIAL_NAME="__DEFAULT";Vu=class extends za{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=uf.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=Ra("img");function l(){h(),uf.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},Ll=class extends za{constructor(e){super(e)}load(e,t,i,r){let s=new si,a=new Vu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,r),s}},Il=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Dl=class extends Il{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},vh=new Ee,df=new z,pf=new z,Gu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;df.setFromMatrixPosition(e.matrixWorld),t.position.copy(df),pf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pf),t.updateMatrixWorld(),vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ly=new Ee,cy=new z,hy=new z,Wu=class extends Gu{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ba=class extends Il{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Wu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},uy=new Ee,dy=new Ee,py=new Ee,fy=new z,my=new xn,gy=new z,vy=new z,xy=new z,yy=new xn,_y=new z,My=new z,id="\\[\\]\\.:\\/",sv=new RegExp("["+id+"]","g"),xh="[^"+id+"]",av="[^"+id.replace("\\.","")+"]",ov=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",xh)+/(WCOD+)?/.source.replace("WCOD",av)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh)+"$"),lv=["material","materials","bones","map"],at=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sv,"")}static parseTrackName(e){let t=ov.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);lv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=class{constructor(n,e,t){let i=t||at.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray],at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];by=new Float32Array(1),ff=new Ee,Ul=class{constructor(e,t,i=0,r=1/0){this.ray=new Hr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ff.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ff),this}intersectObject(e,t=!0,i=[]){return ju(e,this,i,t),i.sort(mf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ju(e[r],this,i,t);return i.sort(mf),i}};wy=new he,Sy=new z,Ty=new z,Ey=new z,Ay=new z,Cy=new Ee,Ry=new Ee,Py=new z,Ly=new Oe,Iy=new Oe,Dy=new z,Uy=new z,Ny=new z,Oy=new z,ky=new La,Fy=new yi,zy=new z;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function yt(n,e,t,i,r){let[s,a,o]=e,l=t[0]-s,c=t[1]-a,h=t[2]-o;n.put(cv,s+l/2,a+c/2,o+h/2,i,Bl(l,c,h),i,r,Math.atan2(l,h),Math.atan2(Bl(l,h),c))}function zl(n,e,t,i,r,s,a=.08,o=1,l=0){let c=Math.ceil(42*o);for(let h=0;h<c;h++){let d=l+2*Bn*o*(h+.5)/c;n.block(e+r*Mn(d),t,i+r*oi(d),a,.024,2*Bn*r*o/c+.012,s,-d)}}function Hl(n,e,t){let i=e+.39,r=["#5f935e","#bc714e","#4e92a1"][t-1];n.block(0,e+.075,0,24.34,.32,18.34,"#382f26"),n.block(0,e+.274,0,24.15,.15,18.15,"#beb5a4"),n.block(0,i-.027,0,23.64,.054,17.64,t===3?"#3b727b":"#516365"),n.block(0,i+.016,0,21.95,.03,14.4,r);let s=t===3?9:10.1,a=t===3?4.5:6.48,o=(l,c,h,d,u=ei)=>n.block(l,i+.067,c,h,.019,d,u);if(t===1)for(let l=-5;l<=5;l+=2)n.block(l*2,i+.04,0,1.97,.012,14.38,"#699f60");t===3&&n.block(0,i+.04,0,18,.024,9,"#d58f6b"),o(0,0,.088,a*2);for(let l of[-1,1]){if(o(0,l*a,2*s,.092),o(l*s,0,.092,2*a),t===1){n.block(l*(s-1.6),i+.052,0,.15,.025,.15,ei),o(l*(s-2),0,.085,6.6);for(let c of[-1,1])o(l*(s-1),c*3.3,2,.085),n.cylinder(l*s,i+1.04,c*1.65,.105,2,ei),yt(n,[l*s,i+2,c*1.65],[l*(s+.97),i+.1,c*1.65],.055,Va);n.block(l*s,i+2.03,0,.1,.11,3.37,ei);for(let c=0;c<=12;c++)yt(n,[l*s,i+2,1.65-.275*c],[l*(s+.97),i+.1,1.65-.275*c],.022,ei);for(let c=1;c<=7;c++)n.block(l*(s+.97*c/7),i+2-1.9*c/7,0,.023,.023,3.33,ei)}else if(t===2){n.block(l*7.9,i+.04,0,4.32,.014,4.26,"#43626c");for(let c of[-2.15,2.15])o(l*7.87,c,4.42,.09);o(5.68*l,0,.092,4.4),zl(n,5.68*l,i+.068,0,1.36,ei),zl(n,10.06*l,i+.068,0,5.73,ei,.09,.5,l===1?Bn/2:-Bn/2),n.block(l*10.75,i+1.75,0,.23,3.5,.26,Dt),n.block(l*10.11,i+3.45,0,1.49,.18,.18,Dt),n.block(l*9.39,i+3.5,0,.09,1.12,1.98,ei);for(let c of[-1,1])n.block(l*9.335,i+3.4,.33*c,.05,.54,.046,js),n.block(l*9.335,i+3.4+.25*c,0,.05,.045,.67,js);zl(n,9.02*l,i+3.08,0,.29,"#e25320",.053);for(let c=0;c<9;c++){let h=c*.698;yt(n,[l*9.02+.27*Mn(h),i+3.08,.27*oi(h)],[l*9.02+.175*Mn(h+.31),i+2.66,.175*oi(h+.31)],.019,ei)}}else o(l*3,0,.078,9),n.cylinder(0,i+1.37,l*5.22,.13,2.74,Dt),n.cylinder(0,i+.65,l*5.22,.23,1.3,js);for(let c=-4;c<=4;c++){let h=c%4===0;n.cylinder(c*2.9,i+(h?2.12:1.55),8.56*l,.073,h?4.24:3.1,Dt),h&&(n.block(c*2.9,i+4.25,8.56*l,.83,.4,.14,Dt,0,l*.3),n.glow(c*2.9,i+4.22,8.45*l,.72,.28,.036,"#ffe9ae",0,l*.3))}for(let c=0;c<12;c++){let h=c===11?.063:.014;n.block(0,i+.12+c*.269,8.56*l,23.23,h,h,Dt),n.block(l*11.6,i+.12+c*.269,0,h,h,17.18,Dt)}for(let c=-13;c<=13;c++)n.block(l*11.61,i+1.56,c*.63,.018,3.05,.018,Dt);for(let c=-18;c<=18;c++)n.block(c*.64,i+1.56,l*8.56,.017,3.05,.017,Dt);for(let c=-2;c<=2;c++)n.cylinder(l*11.6,i+1.55,c*2.85,.073,3.1,Dt);n.block(l*6.2,i+.53,-7.77,3.47,.12,.56,"#b67c44");for(let c of[-1.34,1.34])n.block(l*6.2+c,i+.25,-7.77,.16,.51,.48,Dt)}if(t===3){for(let l=0;l<=7;l++)n.block(0,i+1.44+l*.145,0,.026,l===7?.083:.022,10.36,l===7?ei:Dt);for(let l=-31;l<=31;l++)n.block(0,i+1.95,l*.16,.018,1,.018,Dt)}else zl(n,0,i+.069,0,t===1?2.15:1.66,ei);n.put(hv,2.8,i+.23,1.63,.32,.32,.32,[ei,"#ff7b32",uv][t-1]),n.block(0,i+.04,-7.84,2.28,.074,1.13,Dt),n.block(0,i+.091,-7.84,2.18,.043,1.04,"#8e928b")}function kf(n){let e="#c18d59",t="#895436",i="#e8ca85",r="#167fca",s="#429358",a="#f18131",o="#f8c335",l=(c,h,d,u)=>yt(n,c,h,d,u);n.cylinder(25.4,.145,19.1,21,.19,"#cfb27f",12.15),n.cylinder(29.72,.252,19.1,11.12,.025,"#ac7655",10.7);for(let c=0;c<10;c++)for(let h=0;h<8;h++)(c-4.5)**2/23+(h-3.5)**2/16>=1||n.block(29.7+c-4.5,.272,19.3+h-3.5,.97,.04,.97,(c+h)%2?"#46796c":"#a85846");for(let c=0;c<62;c++){let h=2*Bn*c/62;oi(h)>.5&&Math.abs(Mn(h))<.32||Math.abs(oi(h))<.17||n.block(25.4+10.31*Mn(h),.5,19+6*oi(h),.48,.93,.1,t,-h-Bn/2)}for(let[c,h,d,u]of[[18.55,18.5,1.56,1.74],[23.25,17.6,1.81,2.21]]){n.cylinder(c,u,h,d*2,.24,t),n.cylinder(c,u+.13,h,d*1.98,.034,e);for(let p=0;p<32;p++){let f=p*Bn/16,g=c+Mn(f)*d,m=h+oi(f)*d;p%4===2&&n.cylinder(g,u*.5,m,.16,u,t),!(Math.abs(oi(f))<.39||oi(f)>.62&&Math.abs(Mn(f))<.46)&&n.block(g,u+1.25,m,.157,2.4+.32*oi(f*2),.107,p%2?e:t,-f)}for(let p of[-1,1])l([c+p*.55,u+.14,h+d-.2],[c+p*.55,.39,h+d+2.56],.145,Va),l([c+p*.55,.39,h+d+2.56],[c+p*.55,.39,h+d+3.07],.145,Va);n.block(c,u/2+.198,h+d+1.19,1.075,.121,Bl(u-.25,2.77),Va,0,Math.atan2(u-.25,2.77)),n.block(c,.32,h+d+2.83,1.05,.12,.58,Va)}for(let c=0;c<22;c++){let h=18.55+c*.22,d=1.84+c*.021,u=18.45-c*.04;n.block(h,d,u,.22,.115,1.49,e,.17);for(let p of[-1,1])n.block(h,d+.51,u+p*.719,.112,1.13,.098,t)}for(let c=0;c<9;c++)n.block(21,.33+c*.173,21.33-c*.32,1.27,.14,.369,t);for(let[c,h,d,u,p]of[[0,27.23,18.7,1.5,r],[1,30.77,18.8,2.07,js],[2,33.28,17.86,1.61,s]]){for(let f of[-1,1])for(let g of[-1,1])n.cylinder(h+f*.88,(u+2.22)/2,d+g*.87,.118,u+2.19,"#382d27"),n.globe(h+f*.88,u+2.2,d+g*.87,.204,.189,.204,p);n.block(h,u,d,1.84,.17,1.84,Dt),n.soft(h,u+2.16,d,2.27,.32,2.24,p),n.globe(h,u+2.48,d,1.34,.85,1.47,p),n.globe(h,u+2.76,d+.58,.85,.85,.81,p),n.globe(h,u+2.7,d+.99,.615,.34,.34,c===1?a:o);for(let f of[-1,1])n.globe(h+.218*f,u+2.93,d+.889,.187,.219,.124,ei),n.globe(h+.218*f,u+2.93,d+.962,.075,.089,.056,Dt),n.soft(h+f*.86,u+.583,d,.104,1,1.22,c===0?o:a);if(!c)for(let f=-4;f<=4;f++){let g=f*.26;n.globe(h+.91*oi(g),u+2.68+.98*Mn(g),d-.5,.49,.82,.22,r),n.globe(h+.91*oi(g),u+2.74+.98*Mn(g),d-.39,.12,.165,.045,"#1958a7")}if(c===2){for(let f=0;f<=6;f++)n.block(h,.32+f*.206,d+2.63-.26*f,1.3,.14,.32,f%2?js:o);continue}for(let f=0;f<18;f++){let g=f/18,m=g+1/18,v=A=>u+.07-(u-.24)*A*A*(3-2*A),x=d+.86+3.61*g,y=d+.86+3.61*m,_=c?a:o;n.block(h,(v(g)+v(m))/2,(x+y)/2,.96,.092,Bl(.2,v(m)-v(g))+.028,_,0,Math.atan2(v(g)-v(m),.2));for(let A of[-1,1])l([h+A*.49,v(g)+.072,x],[h+A*.49,v(m)+.072,y],.173,_)}}for(let c=0;c<=9;c++){let h=c/9;for(let d=0;d<12;d++){let u=p=>[28.11+1.78*h,2.12+.582*h+.635*Mn(p*Bn/6),18.73+.636*oi(p*Bn/6)];l(u(d),u(d+1),.041,i),c===0&&l(u(d),[u(d)[0]+1.78,u(d)[1]+.58,u(d)[2]],.036,ei)}}n.block(32.08,1.885,18.46,1.41,.148,1.21,s,.31);for(let c=0;c<5;c++){let h=26+c*.7,d=23.18+.28*oi(c*1.3);n.cylinder(h,.367,d,.14,.534,Dt),n.cylinder(h,.625,d,.51,.114,[s,o,js,r,a][c])}for(let c of[19,30,34]){n.block(c,.545,13.43,2.75,.15,.52,e);for(let h of[-1,1])n.block(c+h,.34,13.43,.14,.42,.55,Dt)}}var cv,hv,ei,Dt,uv,Va,js,oi,Mn,Bn,Bl,Ga,Yr=Tt(()=>{_i();cv=new xt(.5,.5,1,10),hv=new qr(.5,1),ei="#fbfaf1",Dt="#30393b",uv="#ecb028",Va="#cad4d2",js="#dd452f",{sin:oi,cos:Mn,PI:Bn,hypot:Bl}=Math;Ga=[["\u041C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0438 \u0438\u0433\u0440\u0430 \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u043E\u043C\u0430\u043D\u0434\u0430\u0445. \u041D\u0430 \u043F\u043E\u043B\u0435 \u0441 \u043F\u043E\u043B\u043E\u0441\u0430\u0442\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0434\u0432\u043E\u0435 \u0432\u043E\u0440\u043E\u0442 \u0441 \u0441\u0435\u0442\u043A\u0430\u043C\u0438.","\u0418\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0442\u0440\u0430\u0432\u0430","20,2 \xD7 13 \u043C"],["\u0411\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B","\u0414\u0432\u0430 \u0449\u0438\u0442\u0430 \u0441 \u043A\u043E\u043B\u044C\u0446\u0430\u043C\u0438, \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0430 \u0448\u0442\u0440\u0430\u0444\u043D\u043E\u0439 \u0437\u043E\u043D\u044B \u0438 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0440\u0443\u0433. \u041C\u043E\u0436\u043D\u043E \u0438\u0433\u0440\u0430\u0442\u044C \u043D\u0430 \u043E\u0434\u043D\u043E \u043A\u043E\u043B\u044C\u0446\u043E \u0438\u043B\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0434\u0432\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u044B.","\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u043E\u043B\u0438\u043C\u0435\u0440","20,2 \xD7 13 \u043C"],["\u0412\u043E\u043B\u0435\u0439\u0431\u043E\u043B","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 \u0441 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u044B\u043C\u0438 \u0431\u043E\u043A\u043E\u0432\u044B\u043C\u0438 \u043B\u0438\u043D\u0438\u044F\u043C\u0438, \u0441\u0435\u0442\u043A\u043E\u0439 \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0437\u043E\u043D\u043E\u0439 \u043F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443. \u0412\u0434\u043E\u043B\u044C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0441\u0442\u043E\u044F\u0442 \u0441\u043A\u0430\u043C\u044C\u0438.","\u0423\u043F\u0440\u0443\u0433\u043E\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435","18 \xD7 9 \u043C"]]});function Ui(n,e,t,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Wa.copy(e),Wa[i]=0,Wa.normalize();let c=.5*a/(a+o),h=1-Wa.angleTo(n)/l;return Math.sign(Wa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Wa,bn,Vl=Tt(()=>{_i();Wa=new z;bn=class extends vt{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new z,l=new z,c=new z(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,f=new z,g=.5/r;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:f.set(1,0,0),u[v+0]=Ui(f,l,"z","y",s,i),u[v+1]=1-Ui(f,l,"y","z",s,t);break;case 1:f.set(-1,0,0),u[v+0]=1-Ui(f,l,"z","y",s,i),u[v+1]=1-Ui(f,l,"y","z",s,t);break;case 2:f.set(0,1,0),u[v+0]=1-Ui(f,l,"x","z",s,e),u[v+1]=Ui(f,l,"z","x",s,i);break;case 3:f.set(0,-1,0),u[v+0]=1-Ui(f,l,"x","z",s,e),u[v+1]=1-Ui(f,l,"z","x",s,i);break;case 4:f.set(0,0,1),u[v+0]=1-Ui(f,l,"x","y",s,e),u[v+1]=1-Ui(f,l,"y","x",s,t);break;case 5:f.set(0,0,-1),u[v+0]=Ui(f,l,"x","y",s,e),u[v+1]=1-Ui(f,l,"y","x",s,t);break}}}});function ja(n,e,t){return"#"+[1,3,5].map(i=>Math.round(parseInt(n.slice(i,i+2),16)*(1-t)+parseInt(e.slice(i,i+2),16)*t).toString(16).padStart(2,"0")).join("")}function Wl(n=1){let e=Math.floor((n-1)/4),t=(e+n-1)%4,i=(e*11+t*8)%42,r=Math.floor(i/6),s=i%6,a=Gl[t],[o,l,c,h,d]=dv[s],u=(t+e)%4;return{...a,index:t,trim:r,tone:s,textile:o,accent:l,deep:d,art:u,lamp:pv[r],rug:ja(h,a.seating,.14),sofa:ja(c,a.seating,r%2?.24:.5),plaster:ja(a.wall,l,[.08,.16,.25,.32,.04,.2,.12][r]),door:ja("#ffffff",l,[0,.08,.19,.04,.29,.12,.23][r]),wallPanel:ja(a.wall,d,[.05,.34,.5,.02,.22,.46,.68][r])}}function Ff(n){let e=n.materials;return[[e[1],"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0438 \u0441\u043F\u0430\u043B\u044C\u043D\u044F","\u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0441 \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C. \u0421\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0438\u043D\u0442\u0443\u0441 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0446\u0432\u0435\u0442 \u0441\u0442\u0435\u043D\u044B.",1],[e[0],"\u0414\u0432\u0435\u0440\u0438 \u0438 \u043F\u0430\u043D\u0435\u043B\u0438","\u041F\u0430\u043D\u0435\u043B\u0438 \u0441 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u043C \u0434\u0440\u0435\u0432\u0435\u0441\u0438\u043D\u044B. \u041C\u0435\u0436\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u044B\u0435 \u0434\u0432\u0435\u0440\u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0432 \u043E\u0434\u043D\u043E\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438 \u0441\u043E \u0441\u0442\u0435\u043D\u043E\u0439.",0],[e[2],"\u0412\u0430\u043D\u043D\u0430\u044F \u0438 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430","\u041A\u0440\u0443\u043F\u043D\u043E\u0444\u043E\u0440\u043C\u0430\u0442\u043D\u044B\u0439 \u043A\u0435\u0440\u0430\u043C\u043E\u0433\u0440\u0430\u043D\u0438\u0442 \u043F\u043E\u0434 \u043A\u0430\u043C\u0435\u043D\u044C. \u0412 \u0432\u0430\u043D\u043D\u043E\u0439 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u043E\u043B, \u0434\u0443\u0448\u0435\u0432\u0430\u044F \u0437\u043E\u043D\u0430 \u0438 \u0437\u0435\u0440\u043A\u0430\u043B\u043E \u0441 \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u043E\u0439.",2],[e[3],"\u0424\u0430\u0440\u0442\u0443\u043A \u0438 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u043E\u0441\u0442\u0440\u043E\u0432","\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u043C \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0430\u043C\u043D\u044F. \u0421\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0430 \u0438 \u0444\u0430\u0440\u0442\u0443\u043A \u0432\u0445\u043E\u0434\u044F\u0442 \u0432 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u043A\u0443\u0445\u043D\u0438.",3]]}var Gl,dv,pv,jl=Tt(()=>{Gl=[{name:"\u042F\u043D\u0442\u0430\u0440\u044C",map:"material",wood:"#724534",wall:"#f2e9da",metal:"#d19b54",light:"#ffdea4",seating:"#f4e0bf",mood:"\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u043F\u0435\u0441\u043E\u0447\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0438 \u0442\u0451\u043F\u043B\u0430\u044F \u043B\u0430\u0442\u0443\u043D\u044C. \u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u043F\u043E\u0434\u0447\u0451\u0440\u043A\u0438\u0432\u0430\u0435\u0442 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u0442\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D\u0430.",materials:["\u0428\u043F\u043E\u043D \u043E\u0440\u0435\u0445\u0430","\u0414\u0443\u0431, \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0430\u044F \u0451\u043B\u043E\u0447\u043A\u0430","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0442\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D","\u041C\u0440\u0430\u043C\u043E\u0440 \u0441 \u0437\u043E\u043B\u043E\u0442\u044B\u043C\u0438 \u0436\u0438\u043B\u0430\u043C\u0438"]},{name:"\u0421\u0435\u0432\u0435\u0440",map:"bianco",wood:"#d0bfa5",wall:"#f4f4f0",metal:"#999fa2",light:"#fff8eb",seating:"#dae4e5",mood:"\u041F\u043E\u0447\u0442\u0438 \u0431\u0435\u043B\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u043E\u0442\u0440\u0430\u0436\u0430\u044E\u0442 \u0434\u043D\u0435\u0432\u043D\u043E\u0439 \u0441\u0432\u0435\u0442. \u042F\u0441\u0435\u043D\u044C \u0441 \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u0432\u043E\u043B\u043E\u043A\u043D\u0430\u043C\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0434\u0443\u0431 \u0441\u043E\u0447\u0435\u0442\u0430\u044E\u0442\u0441\u044F \u0441 \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C.",materials:["\u0412\u044B\u0431\u0435\u043B\u0435\u043D\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","\u041F\u0430\u043B\u0443\u0431\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0438\u0437 \u0434\u0443\u0431\u0430","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044F\u043A","\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u0440\u0430\u0440\u0441\u043A\u0438\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"]},{name:"\u0413\u0440\u0430\u0444\u0438\u0442",map:"nero",wood:"#493328",wall:"#aea7a1",metal:"#9a7850",light:"#ffdc9c",seating:"#af967e",mood:"\u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 \u0447\u0435\u0440\u0435\u0434\u0443\u044E\u0442\u0441\u044F \u0441 \u0441\u0435\u0440\u044B\u043C \u043A\u0430\u043C\u043D\u0435\u043C. \u041A\u043E\u043D\u0442\u0443\u0440\u043D\u0430\u044F \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u043E\u0442\u0434\u0435\u043B\u044F\u0435\u0442 \u043C\u0435\u0431\u0435\u043B\u044C \u043E\u0442 \u0441\u0442\u0435\u043D, \u0430 \u043D\u0430 \u043A\u0443\u0445\u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u044F\u0435\u0442\u0441\u044F \u0431\u0435\u043B\u044B\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u043D\u0430 \u0447\u0451\u0440\u043D\u043E\u0439 \u0441\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0435.",materials:["\u041C\u043E\u0440\u0451\u043D\u044B\u0439 \u0434\u0443\u0431","\u041E\u0440\u0435\u0445, \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0430\u044F \u0451\u043B\u043E\u0447\u043A\u0430","\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u0431\u0435\u0442\u043E\u043D","\u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440 \u041C\u0430\u0440\u043A\u0438\u043D\u0430"]},{name:"\u0420\u043E\u0449\u0430",map:"verde",wood:"#b48a52",wall:"#dedfcd",metal:"#b99560",light:"#fff1d2",seating:"#dee1bd",mood:"\u0414\u0443\u0431 \u043C\u0435\u0434\u043E\u0432\u043E\u0433\u043E \u043E\u0442\u0442\u0435\u043D\u043A\u0430 \u0438 \u0441\u0442\u0435\u043D\u044B \u0441 \u043E\u043B\u0438\u0432\u043A\u043E\u0432\u044B\u043C \u043F\u043E\u0434\u0442\u043E\u043D\u043E\u043C \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u044E\u0442 \u043F\u0430\u043B\u0438\u0442\u0440\u0443 \u0441\u0430\u0434\u0430. \u041D\u0430 \u0442\u0435\u0440\u0440\u0430\u0446\u0446\u043E \u0432 \u0432\u0430\u043D\u043D\u043E\u0439 \u0432\u0438\u0434\u043D\u044B \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0437\u0435\u043B\u0451\u043D\u044B\u0435 \u0432\u043A\u0440\u0430\u043F\u043B\u0435\u043D\u0438\u044F.",materials:["\u0428\u043F\u043E\u043D \u0437\u043E\u043B\u043E\u0442\u0438\u0441\u0442\u043E\u0433\u043E \u0434\u0443\u0431\u0430","\u041F\u0430\u0440\u043A\u0435\u0442 \xAB\u0412\u0435\u0440\u0441\u0430\u043B\u044C\xBB","\u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0442\u0435\u0440\u0440\u0430\u0446\u0446\u043E","\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"]}],dv=[["\u043B\u0451\u043D","#b39b82","#f3eee1","#ded4c2","#846c53"],["\u0448\u0430\u043B\u0444\u0435\u0439","#647b62","#b5c2a8","#d6d3bf","#455744"],["\u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430","#bd6845","#e7c4a9","#c5a48a","#863a2b"],["\u0438\u043D\u0434\u0438\u0433\u043E","#415675","#9eafbf","#bdbfbe","#33445a"],["\u0432\u0438\u043D\u043D\u044B\u0439","#853e4c","#d6b3a5","#c1a594","#672834"],["\u0441\u043B\u0430\u043D\u0435\u0446","#50555a","#888787","#b0a698","#3a3936"]],pv=["\u041A\u0440\u0443\u0433","\u041E\u0432\u0430\u043B","\u0414\u0443\u0433\u0430","\u041A\u043E\u043D\u0442\u0443\u0440","\u041A\u0430\u0441\u043A\u0430\u0434","\u0412\u043E\u043B\u043D\u0430","\u041E\u0440\u0431\u0438\u0442\u0430"]});function fv(n,e,t,i){return n+" "+(n%100>=11&&n%100<=14?i:n%10===1?e:n%10>1&&n%10<5?t:i)}var bt,pr,Hn,wn,Xl,Xs,zf,Xa=Tt(()=>{jl();bt=[{n:1,levels:12,x:-32,z:0,mark:[400,371],poly:"270,210 284,207 284,201 345,201 345,194 410,194 410,188 448,188 497,205 497,216 548,235 548,573 470,591 270,591"},{n:2,levels:16,x:0,z:-2,mark:[859,303],poly:"701,110 705,97 720,92 748,92 748,85 824,85 824,79 892,79 899,85 980,85 994,95 1033,142 1033,574 990,591 702,591"},{n:3,levels:14,x:32,z:0,mark:[1290,345],poly:"1159,216 1190,177 1210,170 1210,164 1289,164 1295,159 1330,159 1330,165 1404,165 1412,177 1412,590 1195,590 1159,572"}],pr=[{rooms:2,area:72.4,name:"\u0414\u0432\u0443\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",w:10.4,d:7.8,x:-6.8,z:5.1,sx:1,sz:1},{rooms:3,area:94.8,name:"\u0422\u0440\u0451\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",w:13.6,d:7.8,x:5.2,z:5.1,sx:-1,sz:1},{rooms:2,area:64.2,name:"\u0414\u0432\u0443\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u043F\u0430\u0440\u043A",w:10.4,d:7.8,x:6.8,z:-5.1,sx:-1,sz:-1},{rooms:1,area:45.6,name:"\u041E\u0434\u043D\u043E\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u043F\u0430\u0440\u043A",w:7.8,d:7.8,x:-8.1,z:-5.1,sx:1,sz:-1}],Hn=[];for(let n of bt)for(let e=1;e<=n.levels;e++)for(let t=0;t<4;t++){let i=pr[t],r=Hn.length+1;Hn.push({...i,i:t,b:n.n,f:e,num:r,design:Wl(r),areaText:i.area.toFixed(1).replace(".",",")+" \u043C\xB2",label:i.rooms+"-\u043A\u043E\u043C\u043D."})}wn=(n,e,t)=>Hn.find(i=>i.b===n&&i.f===e&&i.i===t);Xl=n=>fv(n,"\u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430","\u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","\u043A\u0432\u0430\u0440\u0442\u0438\u0440"),Xs=[{title:"\u0414\u0432\u043E\u0440 \u0438 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438",short:"\u0414\u0432\u043E\u0440",icon:"Trees",subtitle:"\u0421\u0430\u0434 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D",text:"\u0412 \u0446\u0435\u043D\u0442\u0440\u0435 \u0441\u0430\u0434\u0430 \u0434\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B. \u0412 \u043E\u0434\u043D\u043E\u0439 \u2014 \u0446\u0432\u0435\u0442\u043D\u044B\u0435 \u0431\u0430\u0448\u043D\u0438, \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0438 \u0433\u043E\u0440\u043A\u0438, \u0432\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u2014 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0438\u043B\u044B \u0438 \u0441\u043F\u0443\u0441\u043A\u0438 \u0438\u0437 \u043C\u0435\u0442\u0430\u043B\u043B\u0430. \u041A \u043D\u0438\u043C \u0432\u0435\u0434\u0451\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u043E\u0442 \u043B\u043E\u0431\u0431\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u044F \u0441 \u043F\u0440\u043E\u0435\u0437\u0434\u043E\u043C.",action:"\u041A \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u043C \u0432 3D"},{title:"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433",short:"\u041F\u0430\u0440\u043A\u0438\u043D\u0433",icon:"CircleParking",subtitle:"360 \u043C\u0435\u0441\u0442 \u043D\u0430 \u0442\u0440\u0451\u0445 \u0443\u0440\u043E\u0432\u043D\u044F\u0445",text:"\u0412\u044A\u0435\u0437\u0434 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D \u0441\u0431\u043E\u043A\u0443 \u043E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430. \u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E 120 \u043C\u0435\u0441\u0442. \u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0438\u0437 \u0442\u0440\u0451\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432 \u0441\u0432\u043E\u0439 \u043B\u0438\u0444\u0442\u043E\u0432\u043E\u0439 \u0445\u043E\u043B\u043B, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0434\u043E\u043C\u043E\u0439 \u0447\u0435\u0440\u0435\u0437 \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434.",action:"\u0421\u0445\u0435\u043C\u0430 \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430 \u0432 3D"},{title:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",short:"\u0411\u0443\u043B\u044C\u0432\u0430\u0440",icon:"Trees",subtitle:"\u0410\u043B\u043B\u0435\u044F \u0443 \u0434\u043E\u043C\u0430",text:"\u0414\u043E\u0440\u043E\u0436\u043A\u0430 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0442\u0440\u0438 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0438 \u043E\u0433\u0438\u0431\u0430\u0435\u0442 \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u0438. \u0414\u043B\u044F \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u043D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u0435 \u0432\u0434\u043E\u043B\u044C \u0430\u043B\u043B\u0435\u0438 \u043F\u0440\u043E\u043B\u043E\u0436\u0435\u043D\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430. \u041F\u043E\u0434 \u0434\u0435\u0440\u0435\u0432\u044C\u044F\u043C\u0438 \u0441\u0442\u043E\u044F\u0442 \u0441\u043A\u0430\u043C\u044C\u0438.",action:"\u041D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440 \u0432 3D"},{title:"\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043E\u043A\u043D\u0430",short:"\u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B",icon:"Sun",subtitle:"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",text:"\u0418\u0437 \u043E\u0434\u043D\u0438\u0445 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0432\u0438\u0434\u043D\u044B \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u0438 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430, \u0438\u0437 \u0434\u0440\u0443\u0433\u0438\u0445 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u0438\u0434 \u043D\u0430 \u043F\u0430\u0440\u043A. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435, \u043A\u0430\u043A \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0433\u043B\u044F\u0434\u0435\u0442\u044C \u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0432 \u0432\u0435\u0447\u0435\u0440\u043D\u0435\u043C \u0441\u0432\u0435\u0442\u0435.",action:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443"}],zf=[[3,"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0438\u043B\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0438","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u0430, \u043A\u0430\u043C\u043D\u044F \u0438 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044F."],[0,"\u0414\u0432\u043E\u0440 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D","\u0414\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0438 \u0442\u0438\u0445\u0438\u0439 \u0441\u0430\u0434 \u0432 \u0442\u0435\u043D\u0438 \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432."],[1,"360 \u043C\u0430\u0448\u0438\u043D\u043E-\u043C\u0435\u0441\u0442","\u0422\u0440\u0438 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u044F \u0441 \u043B\u0438\u0444\u0442\u0430\u043C\u0438 \u0432 \u043A\u0430\u0436\u0434\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441."]]});function we(n,e=0,t=0,i=0){let r=new lr;return r.position.set(e,t,i),n.add(r),r}function pt(n,e,t,i,r,s,a,o,l,c,h,d=!1){if(!e)return;let[u,p,f,g]=t,m=[],v=[],x=[];for(let C=0;C<c;C++)for(let R=0;R<l;R++){let I=m.length/3;for(let[P,L]of[[0,0],[1,0],[1,1],[0,1]])m.push(a*((P+R)/l-.5),o*(.5-(L+C)/c),0),v.push(u+f*(R%2?1-P:P),1-p-g*(C%2?1-L:L));for(let P of[0,2,1,0,3,2])x.push(P+I)}let y=new et;y.setAttribute("position",new Ce(m,3)),y.setAttribute("uv",new Ce(v,2)),y.setIndex(x),y.computeVertexNormals();let _=new on({map:e,color:h,side:ai}),A=new lt(y,_);A.position.set(i,r,s),d||(A.rotation.x=-Math.PI*.5),A.userData.local=!0,n.add(A)}function Mv(){if(Sn)return Sn;let n=384,e=new Uint8Array(n*n*4),t=311,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new Float32Array(n*n);for(let s of[3,6,12,24,48,96]){let a=Float32Array.from({length:s*s},()=>i()-.5);for(let o=0;o<n*n;o++){let l=o%n*s/n,c=Math.floor(o/n)*s/n,h=Math.floor(l),d=Math.floor(c)*s,u=(h+1)%s,p=(d+s)%(s*s),f=l-h,g=c-Math.floor(c);r[o]+=((a[h+d]*(1-f)+a[u+d]*f)*(1-g)+(a[h+p]*(1-f)+a[u+p]*f)*g)*16}}for(let s=0;s<n*n;s++){let a=s*4,o=r[s]+(i()-.5)*37;e[a]=109+o*1.07,e[a+1]=119+o,e[a+2]=58+o*.76,e[a+3]=255}return Sn=new Gr(e,n,n),Sn.flipY=!0,Sn.colorSpace=Et,Sn.magFilter=$t,Sn.minFilter=Li,Sn.generateMipmaps=!0,Sn.needsUpdate=!0,Sn}function Hf(n,e,t,i,r=1){n.cylinder(e,t+.22*r,i,.44*r,.44*r,"#b49575"),n.cylinder(e,t+.45*r,i,.39*r,.02,"#5b402c");for(let s=0;s<8;s++){let a=s*2.39;n.put(sd,e+.2*r*Math.cos(a),t+(.7+s*.07)*r,i+.2*r*Math.sin(a),.28*r,.7*r,.4*r,Zr(["#536740","#4d6636","#89955f","#496345"]),a,.34,a*.07)}}function wv(n,e,t=!0,i){fr=e.i+213;let r=e.w,s=e.d,a=e.rooms===3?2:1,o=e.rooms===1?3.25:3.75,l=a*o,c=we(n,-r/2,0,-s/2),h=new Je(c),{plaster:d,wood:u,sofa:p,accent:f}=e.design,g="#8b7662",m="#363331";function v(L,T,O,V,H,G,X){h.block(L+V/2,T+H/2,O+G/2,V,H,G,X)}function x(L,T,O,V,H=t?1.62:1.04){v(L,0,T,O,H,V,d),v(L,H,T,O,.035,V,"#fff7e7")}v(-.04,-.34,-.04,r+.08,.28,s+.08,g),v(0,-.08,0,r,.08,s,"#9b7955");for(let L=0;L<(t?36:20);L++){let T=s/(t?36:20),O=t?4:1,V=0;for(let H=0;H<O;H++){let G=H===O-1?r-V:r/O*(.7+Vn()*.45);v(V,0,L*T,G-.009,.025,T-.008,Zr(bv)),V+=G}}let y=2.63;pt(c,i,Wf,r/2,.029,s/2,r,s,Math.round(r/3),3,"#ecdfcb"),pt(c,i,qs,y/2,.047,1.27,y,2.54,1,1,"#e1dddb");for(let L=0;L<4;L++)for(let T=0;T<4;T++)v(L*y/4,.027,T*.635,y/4-.01,.018,.625,(L+T)%3?"#aeaca2":"#bcb9ac");let _=r-3.68;x(-.08,-.08,_+.08,.19),x(_+1,-.08,r-_-.9,.19),v(_,.032,0,1,.015,.1,u),x(-.08,0,.17,s),x(r-.09,0,.17,s);for(let L=0;L<a;L++)x(L*o,2.52,o-.91,.14);x(y,0,.14,.56),x(y,1.52,.14,1.08),x(0,s-.07,r,.15,.28);for(let L=0;L<=Math.floor(r/1.45);L++)v(L*r/Math.floor(r/1.45)-.035,.25,s-.045,.07,.45,.08,m);v(0,.68,s-.045,r,.055,.08,m);for(let L=0;L<a;L++){let T=L*o,O=T+o/2-.16;x(T+o-.075,3.8,.15,s-3.8),a>1&&x(T+o-.075,2.52,.15,1.37),L===1&&v(T+.1,.036,2.64,o-1.32,.9,.42,u);let V=o>3.5?1.88:1.62;v(O-1.29,.033,3.7,2.65,.018,3.22,L===0?"#eadfc7":"#beb9a8"),h.soft(O,.57,3.05,V+.22,1.1,.22,"#946d50"),h.soft(O,.34,4.24,V,.59,2.32,p),h.soft(O,.6,4.65,V+.04,.21,1.55,L===0?e.design.rug:e.design.deep),h.soft(O,.709,5.04,V+.06,.07,.53,L===0?e.design.accent:e.design.wallPanel);for(let H of[-1,1]){let G=O+H*(V/2+.24);h.soft(O+H*.43,.7,3.56,.74,.21,.46,"#fff8e9",H*.06),h.block(G,.3,3.45,.42,.55,.44,u),h.cylinder(G,.69,3.46,.06,.24,"#ad883a"),h.cylinder(G,.85,3.46,.27,.25,p)}v(T+.22,.04,7.17,1.3,.68,.38,u),Hf(h,T+o-.62,.02,6.97,.78)}if(v(.16,.05,.22,.93,.1,1.18,"#e7e4dc"),v(1.05,.08,.2,.04,.94,1.2,"#90a4a4"),h.cylinder(.43,1.11,.65,.25,.07,m),v(.15,.16,1.74,1.18,.5,.56,u),h.soft(.69,.7,2.02,.91,.15,.46,"#fefefa"),h.soft(.69,.78,2.02,.64,.035,.28,"#b6b9b6"),h.soft(2.07,.27,.56,.47,.44,.74,"#fbfaf8"),h.cylinder(2.07,.497,.6,.28,.025,"#a8a59a",.42),_>3.4){let L=_-3.03;for(let T=0;T<3;T++)v(2.86+T*L/3,.03,.13,L/3-.016,1.13,.53,T===0?u:"#936b50");v(2.98,.034,1.12,Math.max(_-3.2,.7),.015,.82,"#e6d7bd")}v(r-2.58,.04,.14,2.44,.8,.68,u),v(r-2.59,.84,.13,2.46,.07,.7,"#ede3ce");for(let L=0;L<4;L++)v(r-2.54+L*.6,.08,.82,.57,.72,.035,"#a37856");v(r-1.04,.91,.24,.68,.02,.44,m);for(let L=0;L<2;L++)h.cylinder(r-.87+L*.31,.93,.46,.2,.016,"#787369");v(r-2.27,.92,.3,.67,.025,.4,"#938879"),v(r-.83,0,.87,.7,1.35,.86,"#72503c");let A=l+(r-l)*.42,C=2.56;for(let L of[-1,1])for(let T of[-1,1]){let O=A+.43*T,V=C+L*.73;h.cylinder(O,.34,V,.44,.5,f),h.soft(O,.56,V+L*.18,.43,.58,.11,"#aa8766")}h.cylinder(A,.39,C,.38,.77,u),h.cylinder(A,.81,C,1.79,.11,"#916648",1.06),h.cylinder(A,.98,C,.21,.24,p),h.globe(A,1.14,C,.35,.37,.31,"#798452");let R=l+.86,I=5.86;v(l+.44,.03,4.43,r-l-1.44,.027,2.83,e.design.rug),h.soft(R,.29,I,1.12,.47,2.76,p),h.soft(R+.37,.27,I+.92,1.75,.42,.9,p),h.soft(R-.45,.55,I,.32,.72,2.64,"#dfcdb6");for(let L=0;L<3;L++)h.soft(R+.04,.52,I+.9*(L-1),.83,.21,.89,p),h.soft(R-.24,.77,I+.83*(L-1),.32,.47,.64,L===1?f:p,.03,0,.18);let P=R+1.4;return h.cylinder(P,.25,I-.15,1,.38,"#b39c7c"),h.cylinder(P,.46,I-.15,1.08,.08,"#f2e6d1"),h.cylinder(P+.19,.57,I,.25,.17,"#896849"),v(r-.61,.06,I-1.3,.46,.36,2.52,u),v(r-.34,.44,I-.85,.08,.88,1.63,"#302f2b"),Hf(h,r-.66,.03,s-.58,1.03),r>9&&(h.soft(r-1.67,.33,s-1.17,.92,.52,.9,"#b68b65",-.53),h.soft(r-1.45,.59,s-.88,.92,.69,.32,"#967054",.63),h.cylinder(r-1.22,.47,4.09,.53,.78,u),h.cylinder(r-1.22,1.04,4.09,.42,.26,p)),h.build(),c}function jf(n,e,t,i,r){let s=new Je(n);s.block(0,-.55,0,24.36,.51,18.3,"#4a433a"),s.block(0,-.19,0,24,.34,2.4,"#b1aa9b"),pt(n,i,qs,0,-.01,0,24,2.4,8,1,"#cecbba"),s.block(-1.3,-.17,-5.1,5.8,.32,7.8,"#968c7e");for(let a of[-3.35,.72])s.block(a,.44,-5.17,.17,1,7.8,"#f1e4cd");for(let a=0;a<12;a++)s.block(-2.39,.045*a,-8.56+a*.46,1.52,.08+a*.086,.45,"#d7cbb8");for(let a of[-3.7,-6.8])s.block(-.49,.62,a,1.82,1.3,2.44,"#423f38"),s.block(-.49,1.3,a,1.55,.09,2.1,"#786f65"),s.block(-.49,.61,a+1.23,1.3,1.22,.06,"#d6b682");return s.build(),pr.map((a,o)=>{let l=we(n,a.x,0,a.z);l.scale.set(a.sx,1,a.sz);let c=wn(e,t,o);return wv(l,c,!1,r(c.design.map)),l})}function Gn(n,e,t,i,r,s,a,o,l=0,c=0,h=1,d=1){let u=[],p=[],f=[],g=Math.round(o/Ze),m=Math.round(a/3),v=t===1?.5:0;for(let C=0;C<g;C++)for(let R=0;R<m;R++){let I=u.length/3,P=(R+Math.round(c*8)+Math.floor(Vn()*4))%4;for(let[L,T]of[[0,0],[1,0],[1,1],[0,1]])u.push((R+L)*a/m-a/2,o/2-(C+T)*Ze,0),p.push((P+.009+L*.982)*.25,1-v-(C%2+.012+T*.976)*.25);for(let L of[0,2,1,0,3,2])f.push(I+L)}let x=new et;x.setAttribute("position",new Ce(u,3)),x.setAttribute("uv",new Ce(p,2)),x.setIndex(f),x.computeVertexNormals();let y=new Oe(d*.94,d*.985,d*1.04),_=new on({map:e,color:y,side:ai}),A=new lt(x,_);return A.position.set(i,r,s),A.rotation.y=l,A.castShadow=!0,A.userData.local=!0,n.add(A),A}function Sv(n,e,t){Hl(n,e,t)}function Ya(n,e,t,i){let r=e.levels*Ze,s=new Je(n),a=e.n===1?"#9d4c30":"#254664",o=e.n===1?8:16,l=[];for(let c of[-1,1]){let h=we(n,c*6,r/2,9.045),d=Gn(h,t,e.n,0,0,0,12,r,0,c===1?.5:0,c===1?1:.5,1.13),u=new Je(h);for(let p=0;p<=o/2;p++)u.block(-6+p*(24/o),0,.05,.106,r,.14,a);for(let p=0;p<e.levels;p++)u.block(0,-r/2+p*Ze,.06,12,.14,.12,a);if(u.build(),l.push(h),Gn(n,t,e.n,c*12.01,r/2,0,18,r,c*Math.PI/2,0,.75,c===1?.82:.7),!i){let p=e.n===1?"#f8ac75":"#ffe5b6";s.block(c*11.88,r*.5,9.21,.38,r,.44,p);for(let f=0;f<=e.levels;f+=2){let g=f*Ze;s.block(0,g,c*9.169,24.51,.205,.425,p),s.block(c*12.117,g,0,.38,.204,18.42,p)}}for(let p=0;p<=12;p++)s.block(c*12.07,r/2,p*1.5-9,.15,r,.13,a);for(let p=0;p<e.levels;p++)s.block(c*12.07,p*Ze,0,.15,.13,18,a);s.block(c*12,r/2,-9,.19,r,.19,a)}Gn(n,t,e.n,0,r/2,-9,24,r,Math.PI,0,1,.65);for(let c=0;c<=o;c++)s.block(-12+c*24/o,r/2,-9.06,.105,r,.13,a);return i||s.block(0,r/2,0,23.94,r,17.94,"#42362e"),Sv(s,r,e.n),s.build(),l}function Xf(n,e,t,i){fr=e;let r=bt[e-1],s=r.levels*Ze,a=Ya(n,r,t,!0),o=new Je(n);o.block(0,-.55,0,25.8,1,19.5,"#625244"),o.block(0,-.16,0,25.98,.24,19.68,"#b49573"),o.block(0,s/2,1.24,23.95,s,.22,"#ac8c68"),o.build();let l=[];for(let c=0;c<r.levels;c++){let h=we(n,0,c*Ze,0),d=new Je(h);l.push(h);let u=["#ae896a","#c3ab8a","#bd9971","#ba9e84","#ac8160","#967861"],p=Zr(["#b29270","#997656","#ccab85"]),f=Zr(["#755038","#603f2a","#664b35","#815637"]),g=[0,1].map(x=>wn(e,c+1,x).design),m=Ze;d.block(0,.068,0,24,.14,18.18,p),pt(h,i,Wf,0,.146,5.95,23.9,6.1,7,2,"#d7c6bc"),pt(h,i,qs,0,1.6,3.14,23.85,2.91,7,1,c%2?"#cfc0b6":"#bba79b",!0),d.block(0,.105,9.12,24.25,.25,.18,"#392c25"),d.block(0,.178,9.24,24.08,.054,.06,"#cdad80");for(let x of[-11.93,-8.32,-1.58,4.52,8.21,11.93])d.block(x,m*.5,5.1,.145,m,7.88,"#e1c4a0"),d.block(x,m*.5,9.08,.125,m,.1,"#946d50");[[-10.15,3.45],[-4.92,6.51],[1.45,5.93],[6.36,3.45],[10.11,3.54]].forEach(([x,y],_)=>{let A=_===0||_>2,{accent:C,sofa:R,wood:I}=g[_>1?1:0];d.block(x,1.69,3.06,y,3.1,.14,Zr(u)),d.block(x,3.04,6.11,y,.2,5.9,"#a8896d"),d.glow(x,2.92,4.2,y-.22,.055,.05,"#ffdfaa"),d.block(x-.42,1.82,3.18,1.58,1.24,.09,I),d.block(x-.42,1.82,3.25,1.39,1.1,.07,C),d.block(x+.21,1.63,3.3,.27,.68,.05,"#d7ad72"),A?(d.block(x,.55,6.19,2.13,.77,2.77,R),d.block(x,.96,6.83,2.16,.12,1.38,C),d.block(x,.99,5.3,1.72,.2,.6,"#efe0c8"),d.block(x-1.32,.42,5.05,.48,.54,.51,I),d.glow(x-1.32,1.18,5.05,.36,.46,.36,"#ffdf9a"),d.block(x+1.31,1.58,4.18,.53,2.91,1.86,I)):(d.block(x-1.19,.67,6.8,3.2,.83,1.32,R),d.block(x-1.19,.98,6.31,3.22,.84,.38,R),d.block(x-2.24,1.24,6.69,.58,.52,.33,C,.07),d.block(x-.34,1.21,6.68,.54,.58,.39,"#b38858",-.08),d.block(x-1,.43,8.04,1.8,.54,.59,I),d.block(x+1.82,.6,5.3,1.72,.94,.87,"#a0784e"),d.block(x+1.82,1.08,5.3,1.85,.13,.98,"#dec9ab"),d.block(x+1.8,2.69,5.21,.06,.6,.05,"#5d482b"),d.glow(x+1.8,2.3,5.21,.73,.28,.66,"#ffe0a6"),d.cylinder(x+2.18,.43,7.96,.6,.61,p),d.put(sd,x+2.18,1.23,7.93,.89,1.56,.86,"#667748"))}),d.build()}return{levels:l,wings:a,h:s}}function Vf(n,e,t,i=1,r=0){Zs(n,e,t,i,r,Math.abs(Math.floor(e+t))%5)}function Gf(n){kf(n)}function qf(n,e,t,i){n.soft(e,.67,t,1.88,.84,4.35,i),n.soft(e,1.14,t-.19,1.66,.84,2.65,"#30434c"),n.soft(e,1.56,t-.19,1.59,.13,2.4,i);for(let r of[-1,1]){n.block(e+r*.835,1.24,t-.09,.06,.62,.13,i),n.glow(e+.61*r,.79,t+2.18,.49,.18,.04,"#fff3cf"),n.glow(e+.6*r,.82,t-2.18,.53,.18,.04,"#ea7447");for(let s of[-1,1])n.put(rd,e+.91*r,.37,t+s*1.39,.69,.19,.69,"#292725",0,0,Math.PI/2),n.put(rd,e+1.02*r,.37,t+s*1.39,.4,.04,.4,"#a8a499",0,0,Math.PI/2)}}function Tv(n,e,t){fr=10+t;let i=new Je(n),r=110,s=["#bc8d54","#799989","#8399b3"],a="#e2d9be",o="#383434";i.block(0,-.55,0,r,1.08,44,"#4c443c"),pt(n,e,qs,0,.005,0,r,44,9,4,"#817c75");for(let l of[-1,1]){i.block(0,.27,l*21.82,r,.63,.36,o),i.block(0,.59,l*21.82,r,.047,.39,s[t-1]),i.block(l*54.84,.27,0,.34,.63,44,o);for(let c=-51;c<=51;c+=3)i.block(c,.039,l*8.92,1.36,.018,.12,a);for(let c=-54;c<=54;c+=36)for(let h=0;h<6;h++)i.block(c/54*51.9,.027,l*(1.6+h*3),.12,.015,1.6,a)}for(let[l,c]of Ys.entries()){let h=s[l];for(let d of[-17,-1,15])i.block(c,.039,d,30,.05,.22,o);for(let d of[-9,9])for(let u of[-1,1]){let p=c+u*7;i.block(p,.046,d+1.6,2.4,.02,.15,a);for(let f of[-1,1])i.block(p+.74,.048,d+1.6+f*.28,.98,.02,.14,a,f*.62)}for(let d=0;d<4;d++){let u=d<2?-1:1,p=u*(d===0||d===3?14.85:3.24),f=d===0||d===3?u:-u;for(let g=0;g<=10;g++){let m=c-15+g*3;if(i.block(m,.031,p,.1,.043,5.6,a),g%5===0&&(i.block(m,1.56,p+f*1.68,.46,3.12,.57,o),i.block(m,1.74,p+f*1.68,.48,1.31,.59,h),i.glow(m,3,p+f*1.68,.49,.089,.6,"#ffeac9")),g===10)continue;let v=m+1.5;g===0&&(i.block(v,.042,p,2.8,.032,5.51,"#598875"),i.block(v,1.02,p+f*2.56,.54,2.05,.28,o),i.glow(v,1.59,p+f*2.56,.55,.42,.29,"#9bffdf")),i.block(v,.11,p+f*2.19,1.75,.16,.17,o),!(Vn()<.43)&&(i.block(v,.068,p,2.2,.018,4.59,"#3f3933"),qf(i,v,p,Zr(["#f0e2d5","#dce0db","#424f59","#c1a68d","#574946","#273947","#713929","#464442"])))}}i.block(c,1.83,-19.86,14,3.65,4.13,h),i.block(c,3.71,-19.86,14.4,.16,4.4,o);for(let d of[c-2,c+2])i.block(d,1.35,-17.735,2,2.73,.19,"#574d40"),i.block(d,1.35,-17.63,.036,2.73,.04,"#d7c4a4"),i.glow(d,2.91,-17.59,2.09,.12,.08,"#ffe0ab");i.block(c,.085,-17.53,30,.09,.43,h),i.block(c,.08,17.74,30,.09,.36,h)}i.build()}function Za(n,e,t,i,r,s=1,a=null){if(fr=6,t===1){Tv(n,i,s);return}let o=new Je(n);o.block(0,-1.48,4.2,108,2.9,58,"#766650"),o.block(0,-.064,4.2,108,.14,58,"#79b85b"),Ja(n),pt(n,Mv(),[.003,.003,.994,.994],0,.015,18.9,106,14.4,14,2,"#ffffff"),pt(n,i,qs,0,.134,29.3,108,6.74,16,1,"#eee8df"),pt(n,i,qs,0,.178,11.31,100,2.54,32,1,"#f1e2d2"),pt(n,e,[.453,.645,.099,.042],0,2.062,10.132,92,4.055,7,1,"#c6c3c4",!0),pt(n,i,_v,0,4.32,10.372,93.8,.56,12,1,"#f6eadc",!0),o.block(0,.06,29.3,108,.13,6.8,"#d4c8ae"),o.block(0,-.54,32.85,108,1.45,.42,"#977c59"),o.block(0,2.04,-2.84,93,4.17,25.93,"#526364");for(let l=-46;l<=46;l+=2)o.block(l,2.18,10.17,l%6===0?.37:.11,4.31,.24,l%6===0?"#d6b98c":"#3b3936"),Vn()>.36&&o.glow(l+1,3.45,10.16,1.75,.12,.09,"#f9d99d");o.block(0,4.32,-2.86,93.8,.58,26.42,"#b69d79"),o.block(0,.08,11.31,100,.18,2.56,"#dac7a9");for(let l of[-36,-9,5,39])o.block(l,.08,19.12,2.8,.11,14.4,"#ccb997");for(let l of[16.4,23.1])for(let c=-46;c<14;c+=6)Math.abs(c+36)<2||Math.abs(c+9)<2||Math.abs(c-5)<2||Vf(o,c,l,.88+Vn()*.39);for(let l=-49;l<52;l+=4)Vf(o,l,-19-Vn()*3,1+Vn()*.56),o.cylinder(l,.77,31.76,.12,1.35,"#433c32"),o.glow(l,1.46,31.76,.27,.25,.27,"#ffeac2"),l%3===0&&(o.block(l,.43,26.83,3,.56,.58,"#996643"),o.block(l,.86,26.54,3,.55,.13,"#7a5135"));for(let l=0;l<35;l++){let c=Math.PI*Vn();o.put(sd,26+Math.cos(c)*10,.44,18.5-Math.sin(c)*4.7,1.44,1.15,1.6,Zr(["#536746","#667535","#697b49"]))}if(a){let l=a.builder(n);Gf(l),l.build()}else Gf(o);for(let l of[43.4,51.4])o.block(l,1.48,17,.4,3.12,11,"#aa8d6a");o.block(47.4,3.04,15.08,8.4,.55,7.3,"#ba9b79"),o.block(47.4,.03,23.7,8,.13,10.53,"#64615a"),o.block(47.4,1.47,13,7.6,2.94,.18,"#312a25"),o.glow(47.4,2.56,15,7.61,.12,.24,"#fee1a0"),qf(o,47.26,22.26,"#404a51"),o.build();for(let l of bt)Ya(we(n,l.x,4.61,l.z),l,r,!1)}function nd(n,e,t,i){let r="#d79a45",s="#575452";for(let a of[-.77,.77])for(let o of[-.77,.77])n.block(e+a,i/2,t+o,.22,i,.22,r);for(let a=1;a<i-1;a+=2){n.block(e,a,t,1.75,.2,1.75,r);for(let o of[-1,1])n.block(e,a+1,t+o*.77,.15,2.54,.15,r,0,0,a%4===1?.64:-.64)}n.block(e,i+.5,t,4,1.7,3.3,r),n.block(e-1.4,i+.69,t+1.43,1.4,1.31,1.1,"#3f4d57"),n.block(e-10,i+1.9,t,40,.28,1.4,r),n.block(e-10,i+3.1,t,40,.21,.23,r);for(let a=0;a<32;a++)n.block(e-29.45+a*1.24,i+2.49,t,.14,1.75,.14,r,0,0,a%2?.8:-.8);n.block(e+7,i+1.1,t,3.4,2.6,2.19,s),n.block(e-16,i-5.67,t,.09,15,.09,s),n.block(e-16,i-13.35,t,.51,.63,.64,r)}function Yf(n,e,t,i,r,s){if(fr=307,e===5)return Za(n,t,-1,i,r),[];let a=u=>s?s.builder(u):new Je(u),o=a(n),l=[],c="#b6aea2",h=s?[7,"#b7ad9f"]:"#b7ad9f",d=s?[7,"#886345"]:"#886345";if(s){for(let u of[-25,29])pt(n,s.atlas,[.016,.516,.465,.464],0,.018,u,114,7,13,1,"#eedfc4");e===0&&pt(n,s.atlas,[.016,.516,.465,.464],0,-9.984,2,101.95,46.94,15,7,"#e1caac"),Ja(n,114,38.67,!0)}o.block(0,-10.65,2,114,1.3,61,d);for(let u of[-1,1]){o.block(0,-5,2+u*27,114,10,7,d),o.block(u*54,-5,2,6,10,47,d);for(let p=-50;p<=50;p+=2)o.block(p,-5,2+u*23.4,.37,10,.31,"#695441");for(let p=-55;p<=55;p+=5)o.block(p,.67,2+u*29,.12,1.32,.14,"#5b5f63");o.block(0,.77,2+u*29,111,.73,.11,"#627377");for(let p=0;p<4;p++)o.block(u*51,-8+p*2,2,.48,.25,47,c)}for(let u=0;u<10;u++){o.block(-45+u*8,.14,-24,5.3,.28,2.1,"#857d73");for(let p=0;p<5;p++)o.block(-45+u*8,.49,-24.95+p*.42,4.4,.48,.39,c)}if(e===0){for(let u=-48;u<=48;u+=8)for(let p=-18;p<=22;p+=8)o.cylinder(u,-9.6,p,1.2,1,c);if(s)for(let u of[-38,-7,26])s.park(n,u,.014,27.52)}else if(e===1){o.block(0,-9.7,2,101,.63,46,c);for(let u=0;u<3;u++){let p=we(n,0,-9.3+u*3.1,0),f=a(p);for(let g=-48;g<=48;g+=8)for(let m=-18;m<=22;m+=8)f.block(g,1.47,m,.62,3,.62,c);f.block(0,2.94,1,101,.34,u===2?26:42,h),f.build(),l.push(p)}nd(o,53,6,21)}else{o.block(0,-5,2,102,10,47,"#84796a"),o.block(0,.15,-2.8,94,.31,26.4,h);for(let u=-45;u<=45;u+=5)for(let p of[-15,-4,9.5])o.block(u,2.21,p,.64,4.42,.65,c);o.block(0,4.37,-2.86,93.8,.48,26.42,h),e>=3&&o.block(0,2.23,-2.86,91.7,4.2,25.9,"#455360");for(let u of bt)if(e===4){let p=we(n,u.x,4.61,u.z);Ya(p,u,r,!1),l.push(p)}else{let p=e===2?[7,12,5][u.n-1]:u.levels;for(let f=0;f<p;f++){let g=we(n,u.x,4.61+f*Ze,u.z),m=a(g);m.block(0,1.6,-2,6.5,3.21,6.3,"#9a9080");for(let x=-11;x<=11;x+=5.5)for(let y of[-8,0,8])m.block(x,1.59,y,.55,3.21,.56,c);m.block(0,3.12,0,24,.29,18,h),(f===p-1||f%3===0)&&m.block(0,2.95,9.1,24,.39,.11,"#d4a675"),m.build(),l.push(g)}if(e===3){let f=(p-[2,4,6][u.n-1])*Ze;Gn(n,r,u.n,u.x,4.61+f/2,u.z+9.05,24,f);for(let g of[-1,1])Gn(n,r,u.n,u.x+g*12.01,4.61+f/2,u.z,18,f,g*Math.PI/2,0,1,.75)}}if(e<4)nd(o,15,-9,e===2?49:61),nd(o,-17,13,e===2?39:51);else{for(let u=-45;u<=45;u+=3)o.block(u,2.13,10.26,.31,4.26,.34,c),o.glow(u+1.34,3.52,10.25,2.31,.14,.12,"#ffdea4");o.block(0,.035,17.64,94,.08,10.8,"#aa9f90")}}return o.build(),l}var Bf,mv,rd,Ky,sd,gv,vv,xv,qa,yv,Ze,fr,Vn,Zr,Wf,qs,_v,Sn,Je,bv,Ys,mr=Tt(()=>{ad();Yr();_i();Vl();Xa();Bf=new vt,mv=new bn(1,1,1,1,.14),rd=new xt(.5,.5,1,20),Ky=new xt(.06,.5,1,10),sd=new qr(.5,0),gv=new Qt(.5,9,6),vv=new _n({roughness:.72,metalness:.035}),xv=new on,qa=new At,yv=new Oe,Ze=3.25,fr=21,Vn=()=>(fr=Math.imul(fr,1664525)+1013904223>>>0,fr/4294967296),Zr=n=>n[Math.floor(Vn()*n.length)];Wf=[.507,.007,.486,.486],qs=[.007,.507,.486,.486],_v=[.007,.007,.486,.486];Je=class{constructor(e){this.parent=e,this.data=new Map}put(e,t,i,r,s,a,o,l,c=0,h=0,d=0){this.data.has(e)||this.data.set(e,[]);let u=this.data.get(e);qa.position.set(t,i,r),qa.rotation.set(h,c,d,"YXZ"),qa.scale.set(s,a,o),qa.updateMatrix(),u.push([qa.matrix.clone(),yv.set(l).clone()])}block(...e){this.put(Bf,...e)}soft(...e){this.put(mv,...e)}cylinder(e,t,i,r,s,a,o=r){this.put(rd,e,t,i,r,s,o,a)}globe(e,t,i,r,s,a,o,l=0){this.put(gv,e,t,i,r,s,a,o,l)}glow(...e){this.put("glow",...e)}build(){for(let[e,t]of this.data){let i=e==="glow",r=new Fs(i?Bf:e,i?xv:vv,t.length);t.forEach(([s,a],o)=>{r.setMatrixAt(o,s),r.setColorAt(o,a)}),r.castShadow=!i,r.receiveShadow=!i,this.parent.add(r)}return this.data.clear(),this.parent}};bv=["#c49b74","#cfa87f","#d8b288","#d0a276","#c59b72","#d2a882","#c8a07b"];Ys=[-36,0,36]});function li(n,e,t,i,r,s,a,o,l=Js,c=0){n.put(l,e,t,i,r,s,a,o,e+i,c)}function Zs(n,e,t,i=1,r=0,s=0){let a=e*3.3+t*13.8,o=Jf[s],l=(3.42+Ni(a)*.85)*i,c=Ni(a+1)>.75;n.put(Yl,e,r+l*.38,t,.35*i,l*.76,.35*i,"#83462f");for(let d=0;d<3;d++){let u=d*2.0944+a;yt(n,[e,r+l*.416,t],[e+.95*i*Wn(u),r+.86*l,t+.95*i*wt(u)],.14*i,"#845136")}let h=i*(c?.71:1.04);li(n,e,r+l,t,3.98*h,l*1.03,3.69*h,o[1],Ka,.13);for(let d=0;d<4;d++){let u=d*2.39+a,p=2.2+.65*Ni(a+d);li(n,e+1.23*h*wt(u),r+l*(.862+.058*d),t+1.15*h*Wn(u),p*h,p*i,p*h,o[wt(u)<-.24?0:d%3===0?2:1],Js,.18)}li(n,e+.31*h,r+l*1.29,t-.09*h,2.95*h,(c?4.7:2.81)*i,2.89*h,o[2],Ka,-.13),s!==5&&li(n,e+1.07*h,r+l*1.38,t+.03*h,1.58*h,1.59*i,1.48*h,o[3])}function Zf(n,e,t,i,r=1){let s=Jf[i%2],a=["#f98164","#fff9d6","#ffc438","#c67cd0","#ffcec1"];for(let o=0;o<4;o++){let l=e+r*(o-1.5)*.8,c=t+wt(11*o)*.22*r,h=(.68+.54*Ni(e+o))*r;li(n,l,h*.4,c,1.62*r,h,1.22*r,s[1+o%2]);for(let d=-1;d<2;d++)li(n,l+d*.24*r,h*(.78+Ni(c+o+d)*.15),c+.28*r,.28*r,.24*r,.28*r,a[i%5])}}function Kf(n,e,t,i){n.put(Yl,e,i*.49,t,.165,i,.165,"#384758"),n.cylinder(e,.26,t,.273,.52,"#304051"),n.cylinder(e,i-.16,t,.38,.16,"#304057"),n.glow(e,i+.1,t,.34,.404,.34,"#fff6b8"),n.cylinder(e,i+.36,t,.57,.12,"#34414a"),n.cylinder(e,i+.46,t,.18,.18,"#d59d57")}function Pv(n,e,t,i){let r=Wn(i),s=-wt(i),a=(o,l,c,h,d,u,p)=>n.block(e+r*o-s*c,l,t+s*o+r*c,h,d,u,p,i);for(let o=0;o<4;o++)a(0,.52,-.217+o*.149,2.67,.085,.134,"#d58c43");for(let o=0;o<3;o++)a(0,.764+o*.145,-.31,2.67,.121,.09,"#db9247");for(let o of[-1,1])a(.91*o,.26,0,.108,.54,.477,"#465368"),a(.91*o,.758,-.37,.092,.592,.073,"#465368")}function Ja(n,e=108,t=39,i=!1){let r=new Je(n);r.block(0,-.55,t,e,1,12.6,"#82c055"),r.block(0,-.028,t+2.35,e,.089,2.49,"#eb8961");for(let s of[-1,1])r.block(0,.03,t+2.35+1.18*s,e,.037,.09,"#ffe9b7");r.block(0,-.039,t-1.32,e,.16,3.74,"#f4d6a5");for(let s=-5;s<=5;s++){let a=s*9.64,o=(s+5)%4===0;r.block(a,.032,t+2.35,1.066,.04,.067,"#fff0cf"),r.block(a,.032,t-3.72,2.58,.085,2.16,"#96c65b"),(!i||s%3!==0)&&(Zs(r,a,t-4.732,.83+.17*wt(s*13),-.04,o?3:s%3?0:1),Zf(r,a+2.55,t-4.54,s+5,.897)),!i&&s%2===0&&Pv(r,a-2.56,t-3.51,0),s%2!==0&&Kf(r,a+3.32,t-.06,3.61),s%2===0&&Zf(r,a-3,t+4.78,s+7,.94);for(let l=0;l<3;l++)li(r,a+l*1.3,.28,t+4.84,1.88,.84,1.584,["#369458","#56ab52","#68ba57"][l])}r.build()}function Lv(n,e,t,i){let r=we(n,0,.01,t),s=new Je(r),a=["#ffc63d","#ec5941","#efeee3","#459bc1","#19ab9b","#ffc757"][e],o="#304258";r.rotation.y=i<0?ql:0,s.soft(0,.67,0,4.27,.91,1.91,a),s.soft(-.23,1.22,0,2.79,.877,1.73,o),s.soft(-.23,1.596,0,2.486,.205,1.78,a);for(let l of[-1,1]){for(let c of[-1.34,1.34])s.put(Yl,c,.449,l*.917,.86,.27,.86,"#263644",0,ql/2),s.put(Yl,c,.449,l*1.07,.433,.05,.433,"#dfddd4",0,ql/2);s.block(-.387,1.308,l*.872,.123,.601,.06,a),s.glow(2.139,.774,l*.512,.051,.23,.483,"#fff7dd")}return s.build(),l=>{r.position.x=i*((l*(6+e*.25)+e*42)%260-130)}}function Iv(n,e,t){let i=we(n);i.scale.setScalar(e);let r=new Je(i),s=new Qt(.5,7,9);for(let a=0;a<14;a++){let o=Rv*a/14;r.put(s,2.06*wt(o),.16,2.06*Wn(o),1.54,6.99,2.73,a%2?"#ff8b38":"#f06039",o,.228),a%2===0&&yt(r,[.65*wt(o),-3.26,.65*Wn(o)],[.38*wt(o),-4.758,.38*Wn(o)],.049,"#79564c")}return li(r,0,.13,0,5.92,6.98,5.92,"#ffb438",Ka),r.cylinder(0,-3.36,0,1.44,.51,"#f7963d"),r.soft(0,-4.961,0,1,.87,.94,"#9b5535"),r.block(0,-4.52,0,1.1,.132,1.026,"#502f38"),r.build(),a=>{i.position.set(-56+t+wt(a*.19)*4,34+e*5+wt(a*.61)*1.13,-38),i.rotation.z=wt(a*.87)*.052,i.rotation.y=a*.066}}function Dv(n,e){let t=we(n),i=[];for(let r of[-1,1]){let s=we(t),a=new Je(s);li(a,.53*r,.037,0,1.12,.179,.366,"#435069",Js),a.block(.911*r,.134,.03,.815,.117,.211,"#344459",r*.34,0,.277*r),a.build(),i.push(s)}return r=>{t.position.set((r-21.7)*6.52-9+e*3.21,43+wt(e*3)*1.9+Wn(r*.68+e*.105)*3,-13.7-Ev(e-2)*2.77);let s=.28+.38*wt(r*4.83+e*1.68);i[0].rotation.z=-s,i[1].rotation.z=s}}function $f(n){let e=we(n),t=new Je(e);for(let a of[-1,1])t.block(136*a,-.82,3,164,.984,61,"#64a964");t.block(0,-.82,-48.52,436,.984,42.38,"#6aad61"),t.block(0,-.82,508,2500,.984,950,"#6caa56"),t.block(0,-.266,32.25,436,.328,3.8,"#75ae59");for(let a=0;a<8;a++){let o=80+a*29;t.block(0,-.258,o,406,.331,27.28,["#73ac51","#629c5b","#578f4d","#4d8456"][a%4]);for(let l=-6;l<=6;l++){let c=a*6.8+l*12.98,h=l*23.17+7*wt(c),d=7.1+3.89*wt(c*1.3);li(t,h,-1.7,o+5.9*wt(c),34,d*1.8,29,["#5a9946","#50a25a","#3e925a","#529a4f"][(l+a+6)%4],Js),li(t,h+4,-.54,o+4,19,d*1.43,18,"#7db64d",Js),a<4&&li(t,h-4,-.47,o+10,12,d*1.24,21,"#2d7c58",Js)}}t.block(0,-.22,48.72,361,.29,7.379,"#777987"),t.block(0,-.19,53.79,361,.33,2.92,"#f8d7a4");for(let a=-26;a<=26;a++)t.block(a*5,-.043,48.73,2.46,.06,.122,"#fff0c4");for(let a of[-1,1]){t.block(0,-.086,48.72+a*3.493,360,.11,.138,"#ffecba"),t.block(a*60.96,-.131,-3.4,6.4,.285,96,"#dec692");for(let o=-2;o<=2;o++)t.block(a*61.1+o*.996,-.038,48.72,.553,.09,6.54,"#fff7e2");for(let o=-6;o<=4;o++)Zs(t,a*(67+Ni(o)*2),o*9,1.12+Ni(o+6)*.69,-.27,o%3?1:2)}for(let a=0;a<2;a++)for(let o=-20;o<=20;o++){let l=o*7.58+2*a,c=-51-a*9+4*wt(2.34*o),h=1.42+Ni(o*2.73+8*a)*.991;Zs(t,l,c,h,-.3,a?5:o%4?1:0)}for(let a=0;a<36;a++)Zs(t,(a-18)*7.54,59+Ni(a)*5,1.06+.746*Ni(a+66),-.29,a%4===0?2:a%5===1?3:0);for(let a=0;a<28;a++){let o=(a-14)*9;li(t,o,-.247,68+wt(a*11)*4,16+Ni(a)*11,2.95,15,"#61ad55",Ka),li(t,o,-.41,-35+Wn(a*11)*2,15+Ni(a)*7,3.27,12,"#65aa53",Ka),a%2===0&&Kf(t,o,54.1,4.55)}t.build();let i=Array.from({length:6},(a,o)=>Lv(e,o,o%2?47:50.5,o%2?1:-1)),r=Iv(e,1.21,-6),s=Array.from({length:5},(a,o)=>Dv(e,o));return a=>{if(e.visible=a>9.43,!e.visible)return;let o=Av(1,Cv(0,(a-9.73)/.89));e.position.y=-8*(1-o)**2,r(a);for(let l of i)l(a);for(let l of s)l(a)}}var wt,Wn,Ev,Av,Cv,ql,Rv,Ni,Ka,Js,Yl,Jf,ad=Tt(()=>{_i();mr();Yr();({sin:wt,cos:Wn,abs:Ev,min:Av,max:Cv,PI:ql}=Math),Rv=ql*2,Ni=n=>.5+.5*wt(n*13.7247+Wn(n*3.1)*12.6),Ka=new Qt(.5,11,8),Js=new Qt(.5,8,6),Yl=new xt(.31,.5,1,7),Jf=[["#21766a","#47a255","#9bc950","#b6dd60"],["#176971","#249873","#56be6e","#94da72"],["#799638","#b3bd3c","#e4c346","#ffe474"],["#9b4865","#dc6160","#ff946e","#ffb686"],["#267263","#5caa45","#97c649","#c1de5c"],["#295e67","#408761","#63ae5c","#add951"]]});function Nv(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],r=n[t+1],s=n[Qs(t-1,0)],a=n[ld(t+2,n.length-1)],o=r[0]-i[0],l=ta((e-i[0])/o);return i.map((c,h)=>{let d=(r[h]-s[h])*o/(r[0]-s[0]),u=(a[h]-i[h])*o/(a[0]-i[0]);return cd(c,r[h],l*l*(3-2*l))+l*(1-l)*((1-l)*d-l*u)})}function gr(n,e,t,i=0,r="#ffffff",s=.79,a=0){let o=new _n({color:r,map:t,roughness:s,side:ai});a&&(o.bumpMap=t,o.bumpScale=a),i===11&&(o.emissiveMap=t,o.emissive.setScalar(.34)),o.userData.finish=i;let l=new lt(e,o);return l.userData.local=!0,l.receiveShadow=l.castShadow=!0,n.add(l),l}function $s(n,e,t,i,...r){let s=[],a=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++){let[d,u,p,f,g]=i(h/e,c/t);if(s.push(d,u,p),a.push(f,1-g),h<e&&c<t){let m=c*(e+1)+h;o.push(m,m+1,m+e+1,m+1,m+e+2,m+e+1)}}let l=new et;return l.setAttribute("position",new Ce(s,3)),l.setAttribute("uv",new Ce(a,2)),l.setIndex(o),l.computeVertexNormals(),gr(n,l,...r)}function Kr(n,e,t,i,r,...s){let a,o;return $s(n,t,i,(l,c)=>{c!==a&&(a=c,o=Nv(e,cd(e[0][0],e[e.length-1][0],c)));let h=Ks*(l-.5);return r(h,...o,l,c)},...s)}function Kl(n,{skin:e,cloth:t},i=!0){let a=Kr(n,Ov,i?152:32,i?106:22,(h,d,u,p,f,g)=>{let m=-h,v=ct(m)*u,x=zt(m),y=v*396e-6,_=.021+(616-d)*391e-6,A=g+(x>=0?p-g:g-f)*x;if(x>0){let R=Jl(v),I=(P,L,T,O)=>Jr(-cn((R-P)/T)-cn((d-L)/O));A+=(.005*I(75,231,69,34)-.008*I(87,283,48,25)+.0025*I(91,287,32,14)+.0065*I(106,346,75,47)+.0128*I(0,320,31,86)+.0185*I(0,368,35,27)+.008*I(36,381,16,16)-.0047*I(24,393,13,7)+.003*I(16,445,36,19)+.0043*I(6,462,64,9)+.0048*I(13,485,53,12)-.0025*I(4,509,40,9)+.0023*I(13,560,60,31)-.0044*I(96,461,33,45))*ld(1,x*4)}let C=x<0?Math.sign(v)*u*(.97+.19*x):v;return[y,_,A,(321+C)/640,x<0?cd(d,54,-x)/640:d/640]},e,11,"#ffffff",.9);a.name="\u0421\u043A\u0443\u043B\u044B, \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0430, \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A";for(let h of[-1,1])$s(n,i?24:9,i?34:9,(d,u)=>{let p=ta(.008+u*.984),f=od(4*p*(1-p),.35),g=(d-.5)*f,m=218+42*g+(p-.5)*18,v=400-155*p,x=.002+.008*cn(g*2)+.005*zt(Ks*p)-.0045*ct(ea*d);return[h*m*402e-6,.021+(616-v)*391e-6,x,(320+h*m)/640,v/640]},e,11,"#f3d9cb");let o=we(n,0,.191,-.012);if(o.rotation.x=-.082,Kr(o,[[0,.108,.122],[.007,.11,.125],[.021,.106,.12],[.054,.097,.109],[.082,.079,.094],[.098,.058,.068],[.108,.027,.037],[.109,.002,.003]],i?112:40,i?29:10,(h,d,u,p,f,g)=>{let m=ct(h)*u,v=zt(h)*p,x=(.0045*Jr(-cn((Jl(m)-.042)/.006))+.005*Jr(-cn(m/.018)))*ta((d-.02)*32);return[m,d+x,v+.014,.548+.32*(m/.25+.5),.628+.22*(v/.28+.5)]},t,4,"#ffefcc",.34,25e-5),$s(o,i?96:32,12,(h,d)=>{let u=(h-.5)*Ks,p=zt(u),f=ct(u),g=1+(d-.52)*.25,m=od(Qs(0,p),3);return[f*(.113+.014*m)*g,.002-.005*m-m*(g-1)*.059+.003*ct(ea*d),.014+p*.126*g+m*(.023+.018*d),.58+.32*h,.62+.08*d]},t,4,"#ffe8b5",.34),$s(o,i?80:24,3,(h,d)=>{let u=(h-.5)*Ks,p=zt(u),f=ct(u),g=od(Qs(0,p),3);return[f*(.113+.014*g)*1.12,-.004+.006*d-.012*g,.014+p*.126*1.12+.041*g,.62+.15*h,.68+.039*d]},t,4,"#ffce87",.33),!i)return;for(let h of[-1,1])for(let d=0;d<5;d++){let u=gr(o,new bn(.004,.006,.009,1,.001),null,5,"#533e23");u.position.set(h*(.104-6e-4*d),.029,.025-d*.013),u.rotation.x=-.3}let c=gr(o,new bn(.044,.022,.003,2,.0014),null,2,"#443933");c.position.set(0,.026,.133),c.rotation.x=-.22;for(let h=-1;h<=1;h++){let d=gr(o,new vt(.004,h?.009:.015,.002),null,2,"#f7dfb3");d.position.set(h*.007,.026,.136),d.rotation.x=-.22}}function vr(n,e,t){return[(n%2+.012+.976*ta(e))/2,(Math.floor(n/2)+.012+.976*ta(t))/2]}function kv(n,e,t,i,r,s){let a=(.029*ct(5*n+s*13)+.022*zt(8*n-s*8)+.051*zt(4*n+s*31)+.03*ct(5*n+s*52))*ct(ea*s);return[t*(1+a)*ct(n),e,i*(1+a)*zt(n),...vr(1,r,1-s)]}function $l(n,{cloth:e,skin:t},i=!0){Kr(n,[[-.052,.133,.122],[0,.195,.16],[.056,.212,.154],[.099,.203,.153],[.15,.216,.146],[.23,.195,.135],[.31,.221,.143],[.407,.226,.145],[.445,.206,.131],[.478,.175,.114],[.499,.138,.093],[.51,.086,.084],[.52,.053,.041]],i?92:16,i?54:15,(s,a,o,l,c,h)=>{let d=ct(s),u=zt(s),p=o*d,f=.0035*ct(s*10+a*33)+.004*zt(s*7-a*18)+.009*zt(s*2.7+a*61)*ta(1-a*3),g=.0035*Jr(-cn(p/.007))+.0035*Jr(-cn((p-.094)/.057)-cn((a-.317)/.084)),m=u<0?.125+.07*d:.521+.47*d;return[(o+f)*d,a+.004*ct(s*6+a*23),u*(l+f+g),...vr(0,m,1-h)]},e,13,"#fffbed",.89,.0013),Kr(n,[[.465,.081,.099],[.52,.073,.078],[.579,.062,.067],[.626,.066,.072]],i?48:12,i?19:4,(s,a,o,l,c,h)=>[o*ct(s),a,.011+l*zt(s),.478+.152*ct(s),.121+.144*(1-h)],t,11,"#c49c87");for(let s of[-1,1])$s(n,i?28:10,i?12:4,(a,o)=>{let l=ea*a;return[s*(.096-.01*o)*ct(l),.487+.048*o+.014*a-.054*(1-a)**5,.013+.095*zt(l)+.002*o,...vr(1,a,o*.4)]},e,13,"#d4d8de")}function $a(n,{cloth:e},t){let i=we(n),r=t<0,s=t===1,a=r?1.36:s?1.08:.92;if(Kr(i,s?[[-.201,.008],[-.177,.039],[-.123,.059],[-.035,.073],[.079,.077],[.245,.071],[.36,.068],[.55,.064],[.64,.068],[.82,.061],[.908,.064],[.99,.052],[1.08,.044],[1.13,.002]]:[[-.118,.009],[-.066,.054],[.028,.074],[.23,.071],[.36,.068],[.55,.064],[.64,.068],[.82,.061],[.908,.064],[.99,.052],[1.08,.044],[1.13,.002]],36,38,(l,c,h,d,u)=>kv(l,c,a*h,a*h*.96,d,u),e,13,"#ffffff",.95,.0017),!s){let l=r?.86:.917;Kr(i,[[l-.09,.06],[l-.085,.064],[l+.03,.062],[l+.045,.051],[1.04,.05],[1.052,.041]],36,14,(c,h,d,u,p)=>[ct(c)*a*d,h,zt(c)*a*d,...vr(1,u,p*.28)],e,13,"#8a8180")}return i}function Qf(n,{cloth:e},t){let i="#ebd9c5",r="#694b3b";Kr(n,[[-.091,.018,.032,.037,.04],[-.061,.026,.046,.026,.028],[-.022,.028,.052,.017,.013],[.017,.026,.053,.015,.006],[.046,.023,.047,.012,.003],[.058,.01,.036,.009,.001]],40,26,(o,l,c,h,d,u,p,f)=>{let g=1+.026*ct(3*o+22*f)+.02*ct(6*o-13*f);return[t*(d+c*zt(o)*g),u+h*ct(o)*g,l,...vr(2,.23+.76*p,f*.9)]},e,12,i,.94,.0011);let a=[];for(let o=0;o<5;o++){let l=o===4,c=we(n),h=.035-.0225*o,d=.009*(o-1)**2/4,u=l?[[.013,.029,-.061],[.009,.052,-.038],[-.012,.063,-.021],[-.037,.063,-.007],[-.052,.062,.007],[-.065,.06,.018],[-.072,.061,.021]]:[[.018,h,.012],[.016,h,.045-d],[.006,h-.002,.065-d*.32],[-.008,h-.004,.078],[-.026,h-.005,.082],[-.042+d,h-.008,.084],[-.054+d,h-.008,.083]],p=u[0],f=new zs(u.map(_=>new Zl(t*(_[0]-p[0]),_[1]-p[1],_[2]-p[2]))),g=l?.0165:.01245-53e-5*o;c.position.set(t*p[0],p[1],p[2]);let m=new Zl(0,1,0),v=new Zl,x=new Zl,y=(_,A,C=0)=>{let R=f.getPoint(_),I=f.getTangent(_);x.crossVectors(I,m).normalize(),v.crossVectors(x,I).normalize();let P=1-.112*Jr(-cn((_-.58)*32))-.088*Jr(-cn((_-.77)*43)),L=g*(1.09-.2*_)*P*Uv(Qs(.001,1-cn(Qs(0,(_-.875)/.125))))+C;return R.addScaledVector(x,L*zt(A)*(1.08+ct(_*60)*.025)),R.addScaledVector(v,L*ct(A)),R};$s(c,20,36,(_,A)=>[...y(A,_*Ks),...vr(2,.09+_*.44+.059*o,.14+.61*A)],e,12,i,.91,74e-5);for(let _ of[1.32,-1.52]){let A=Array.from({length:24},(C,R)=>y(.2+.785*R/23,_,13e-5));gr(c,new Fa(new zs(A),23,47e-5,5),null,0,r)}a.push(c)}return o=>{for(let[l,c]of a.entries())c.rotation.y=t*(l===4?.26:.48+.048*l)*o,c.rotation.x=(l===4?-.24:.12)*o}}function ia(n,e,t,i,r,s,a,o,l,c="#ffffff",h=.0027){let d=new bn(s,a,o,2,h),u=d.attributes.uv;for(let f=0;f<u.count;f++){let[g,m]=vr(l,u.getX(f),1-u.getY(f));u.setXY(f,g,1-m)}let p=gr(n,d,e,14,c,.95,.0018);return p.position.set(t,i,r),p}function em(n,e){let a=new Bs;a.moveTo(-.146+.0036,-.072),a.lineTo(.146-.0036,-.072),a.quadraticCurveTo(.146,-.072,.146,-.072+.0036),a.lineTo(.146,.072-.0036),a.quadraticCurveTo(.146,.072,.146-.0036,.072),a.lineTo(-.146+.0036,.072),a.quadraticCurveTo(-.146,.072,-.146,.072-.0036),a.lineTo(-.146,-.072+.0036),a.quadraticCurveTo(-.146,-.072,-.146+.0036,-.072);for(let u=0;u<6;u++)for(let p of[-1,1]){let f=new Wr;f.absellipse(-.11+u*.044,p*.032,.014,.017,0,Ks,!0),a.holes.push(f)}let o=new ka(a,{depth:.0444*2,curveSegments:9,bevelSegments:2,bevelSize:.002,bevelThickness:.002,steps:1});o.translate(0,0,-.0444),o.rotateX(-ea/2);let{uv:l,position:c,normal:h}=o.attributes;for(let u=0;u<c.count;u++){let p=c.getX(u),f=c.getY(u),g=c.getZ(u),m=Jl(h.getX(u))>.8,v=Jl(h.getY(u))>.66,x=(m?g/(.072*2.08):p/(.146*2.08))+.5,y=v?.51+g*.5/(.072*1.04):.52-f/(.0444*2.15),_=vr(0,x,y);l.setXY(u,_[0],1-_[1]),c.setXYZ(u,p+44e-5*ct(g*186+f*135),f+42e-5*ct(133*p+g*28),g+36e-5*zt(f*286-p*131))}let d=gr(n,o,e,14,"#fff5ea",.99,.0038);d.name="\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u0438\u0440\u043F\u0438\u0447 \xB7 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F",gr(n,new vt(.278,.003,.138),null,0,"#2d1511").position.y=.008}var ct,zt,Jl,ld,Qs,Jr,Uv,od,ea,Ks,cn,cd,ta,Zl,Ov,Ql=Tt(()=>{_i();mr();Vl();({sin:ct,cos:zt,abs:Jl,min:ld,max:Qs,exp:Jr,sqrt:Uv,pow:od,PI:ea}=Math),Ks=2*ea,cn=n=>n*n,cd=(n,e,t)=>n+(e-n)*t,ta=(n,e=0,t=1)=>Qs(e,ld(t,n)),Zl=z;Ov=[[4,114,.064,-.074,-.005],[65,193,.084,-.103,-.012],[134,216,.093,-.101,-.008],[193,207,.094,-.104,-.002],[235,204,.094,-.105,0],[270,202,.091,-.106,0],[317,200,.092,-.102,.003],[352,195,.093,-.094,.005],[397,189,.093,-.082,.008],[447,181,.095,-.065,.01],[492,172,.094,-.047,.015],[530,153,.093,-.028,.026],[566,116,.095,.006,.036],[594,78,.095,.024,.048],[608,47,.09,.04,.055],[616,4,.075,.069,.072]]});function gd(n,e){return ud.has(n)||ud.set(n,e()),ud.get(n)}function Wv(n,e){if(e<0)return n;dd.has(n)||dd.set(n,new Map);let t=dd.get(n);if(!t.has(e)){let i=n.clone(),r=i.attributes.uv;for(let s=0;s<r.count;s++)r.setXY(s,(e%3+.025+Math.min(1,Math.max(0,r.getX(s)))*.95)/3,(2-Math.floor(e/3)+.025+Math.min(1,Math.max(0,r.getY(s)))*.95)/3);i.userData.craft=e,t.set(e,i)}return t.get(e)}function jv(n,e){var s;pd.has(n)||pd.set(n,{});let t=pd.get(n);if(t[e])return t[e];let i=(s=[.99,.88,.38,.93,.42,.55,.95,.98,.78][e])!=null?s:.69,r=new _n({roughness:i,metalness:e===2||e===5?.26:.018,side:Xu});return e>=0&&(r.map=n,r.bumpMap=n,r.bumpScale=[.0015,6e-4,1e-4,.0014,5e-4,5e-4,.004,.003,.001][e]),e===-2&&(r.roughness=.15,r.metalness=.26),r.userData.finish=e,t[e]=r,r}function Xv(n,e){if(xr.set(n),e>=0){let t=Gv[e];xr.r=hd(1.63,xr.r/t.r),xr.g=hd(1.63,xr.g/t.g),xr.b=hd(1.63,xr.b/t.b)}return xr.clone()}function ec(n,e,t){n.position.copy(e),fd.subVectors(t,e),n.scale.y=fd.length(),n.quaternion.setFromUnitVectors(Jv,fd.normalize())}function Kv(n,e,t){let i=[3,"#81502e"];n.soft(e,.057,t,.161,.103,.288,i),n.soft(e,.126,t-.046,.152,.151,.173,i),n.soft(e,.067,t+.095,.158,.085,.107,tc),n.soft(e,.031,t,.172,.051,.3,tc);for(let r=0;r<9;r++)n.soft(e,.009,t-.13+r*.032,.167,.017,.019,"#302922");for(let r=0;r<4;r++){let s=.131+.012*r,a=t+.059-r*.012;for(let o of[-1,1])yt(n,[e+o*.042,s,a],[e-o*.042,s+.012,a-.012],.006,"#d7a866")}}function $v(n,e,t){let i=new ft(n,e),r=[7,"#b2aca1"];ia(n,t,0,.094,.075,.834,.187,.351,1,"#e3dbcf",.005),i.block(0,.015,.075,.842,.03,.36,[7,"#736c62"]),ia(n,t,0,.192,.075,.416,.025,.17,1,"#e4d8c6",.01);for(let s=0;s<54;s++){let a=.008+.006*Fv(43*s);i.ell(Tn(s*77)*.199,.197,.154+.006*Tn(s*35),.021,a,.013,r)}i.block(0,.102,.252,.318,.098,.005,tc),i.block(0,.102,.256,.309,.09,.006,"#967044"),i.block(0,.102,.26,.304,.085,.002,[5,"#433732"]);for(let s of[-1,1])for(let a of[-1,1])i.ell(.14*s,.102+.032*a,.263,.007,.007,.004,"#bc9965");for(let s=-1;s<=1;s++)i.block(s*.023,.102,.264,.014,s===0?.057:.039,.005,"#e9c58f"),i.block(s*.023-.006,.102,.267,.002,s===0?.057:.039,.001,"#fff3cd");i.build()}function rm(n,e,t,i){let r=new ft(n,e);for(let h of[-1,1]){let d=new Oi(.117*h,.422,-.579),u=h===1?new Oi(.225,.105,-.335):new Oi(-.312,.404,-.259),p=h===1?new Oi(.218,.125,-.762):new Oi(-.345,.13,-.313);ec($a(n,i,-1),d,u),ec($a(n,i,-1),u,p),r.ell(...u,.216,.213,.211,im),r.soft(u.x,u.y-.01,u.z+.067,.177,.156,.085,tc);for(let f=-1;f<=1;f++)r.soft(u.x,u.y-.012+.03*f,u.z+.11,.124,.012,.005,tm);Kv(r,p.x,p.z+(h===1?-.056:.078))}r.ell(0,.424,-.584,.401,.207,.265,im),r.build();let s=we(n,0,.46,-.58);$l(s,i);let a=new ft(s,e);a.soft(0,.004,.161,.081,.038,.016,tm);for(let h of[-1,1])a.soft(.16*h,.067,.098,.105,.139,.065,[3,"#76513a"],h*.31),a.ell(.167*h,.089,.133,.018,.018,.012,Hv);a.build();let o=we(s,0,.513,.046);o.scale.setScalar(1.074),Kl(o,i);let l=we(n);em(l,i.rock),$v(n,e,i.rock);let c=[-1,1].map(h=>{let d=we(n);return{hand:d,s:h,bend:Qf(d,i,h),upper:$a(n,i,1),forearm:$a(n,i,0),shoulder:new Oi,elbow:new Oi,wrist:new Oi,axis:new Oi,out:new Oi}});return h=>{let d=t(h,.88,3.54),u=t(h,3.78,5.06),p=.005*Tn(2.4*h);s.rotation.x=.279+.542*d-.582*u+p,s.rotation.y=.016*Tn(h*1.52)-.021,o.rotation.order="YXZ",o.rotation.x=.185+.122*t(h,.09,1.53)+.344*d-.423*u+.009*Tn(2.46*h)-s.rotation.x,o.rotation.y=-.117+.103*t(h,0,1.91)+.124*u+.017*Tn(2.3*h),o.rotation.z=-.048*Tn(1.59*h+.21),l.position.set(.026*(1-d),.251+.328*(1-d)+.0023*(1-d)*Tn(2.57*h),.077-.166*(1-d)),l.rotation.y=-.07*(1-d),l.rotation.x=.054*(1-d);for(let{hand:f,s:g,upper:m,forearm:v,shoulder:x,elbow:y,wrist:_,axis:A,out:C,bend:R}of c){let I=t(h,3.74+.057*g,4.96+.082*g);f.position.set(g*(.154+I*.132+.031*Tn(md*I)),.182*I+.027*Tn(I*md),-.3*I*I),f.position.applyQuaternion(l.quaternion).add(l.position),f.rotation.set(l.rotation.x-.29*I,l.rotation.y-g*.361*I,-.128*g*I,"YXZ"),R(t(h,3.76+g*.049,4.34+g*.067)),x.set(.197*g,.418,-.003).applyQuaternion(s.quaternion).add(s.position),_.set(.031*g,.042,-.067).applyQuaternion(f.quaternion).add(f.position),A.subVectors(_,x);let P=A.length(),L=.313,T=.282;A.normalize();let O=(P*P+L*L-T*T)/(2*P);C.set(.367*g,-.89,-.97),C.addScaledVector(A,-A.dot(C)).normalize(),y.copy(x).addScaledVector(A,O).addScaledVector(C,Bv(zv(1e-4,L*L-O*O))),ec(m,x,y),ec(v,y,_)}}}var md,Tn,Fv,hd,zv,Bv,c_,Oi,ud,dd,pd,Qa,xr,tm,tc,im,Hv,Vv,Gv,qv,Yv,nm,Zv,ft,fd,Jv,ic=Tt(()=>{Ql();_i();Vl();mr();Yr();({PI:md,sin:Tn,cos:Fv,min:hd,max:zv,sqrt:Bv}=Math),c_=2*md,Oi=z,ud=new Map,dd=new WeakMap,pd=new WeakMap,Qa=new At,xr=new Oe,tm="#48484a",tc="#282b2c",im="#25354a",Hv="#df9526",Vv=new Map([["#c18d59",8],["#895436",8],["#e8ca85",8],["#ac7655",7],["#cfb27f",7],["#a85846",7],["#46796c",7],["#cad4d2",2],["#d79a45",4],["#695441",8],["#84796a",7],["#9a9080",7],["#aa9f90",7],["#857d73",7],["#25354a",0],["#315473",0],["#293346",0],["#eb5b20",1],["#ed6223",1],["#c5cbbe",2],["#b2c1c5",2],["#d3a762",3],["#ffbb28",4],["#e49d22",4],["#df9526",4],["#d99628",4],["#48484a",5],["#282b2c",5],["#34404a",5],["#212733",5],["#b8844d",8],["#b9b4a9",7],["#b6aea2",7],["#9b938a",7],["#c7c3bb",7],["#a8a195",7],["#c7c7ba",7],["#a37f5d",7],["#b68e64",7],["#896248",7],["#785944",8],["#774834",6],["#ab532f",6],["#bd6139",6],["#ae4528",6]]),Gv=["#293852","#ee6226","#bac2c3","#c79d63","#f9b72a","#424449","#c3613a","#bcb7af","#b98455"].map(n=>new Oe(n));qv=gd("orb",()=>new Qt(.5,24,16)),Yv=gd("cyl",()=>new xt(.5,.5,1,32)),nm=new vt,Zv=gd("rounded",()=>new bn(1,1,1,2,.19)),ft=class extends Je{constructor(e,t){super(e),this.map=t}put(e,t,i,r,s,a,o,l,c=0,h=0,d=0){var m;let u=Array.isArray(l)?l[0]:(m=Vv.get(l))!=null?m:-1,p=Array.isArray(l)?l[1]:l,f=Wv(e,u);this.data.has(f)||this.data.set(f,new Map);let g=this.data.get(f);g.has(u)||g.set(u,[]),Qa.position.set(t,i,r),Qa.scale.set(s,a,o),Qa.rotation.set(h,c,d,"YXZ"),Qa.updateMatrix(),g.get(u).push([Qa.matrix.clone(),Xv(p,u)])}block(...e){this.put(nm,...e)}glow(...e){this.put(nm,...e)}soft(...e){this.put(Zv,...e)}ell(...e){this.put(qv,...e)}cylinder(e,t,i,r,s,a,o=r){this.put(Yv,e,t,i,r,s,o,a)}build(){for(let[e,t]of this.data)for(let[i,r]of t){let s=new Fs(e,jv(this.map,i),r.length);r.forEach(([a,o],l)=>{s.setMatrixAt(l,a),s.setColorAt(l,o)}),s.castShadow=s.receiveShadow=!0,s.userData.detail=!0,this.parent.add(s)}return this.data.clear(),this.parent}},fd=new Oi,Jv=new Oi(0,1,0)});function Mi(n,e,t,i,r,s,a){n.put(yd,e,t,i,r,s,r,a,0,_r/2)}function i2(n,e=1.1){for(let t of[-1,1])for(let i of[-2.25,.78,2.14])Mi(n,i,.62,t*e,1.22,.47,$r),Mi(n,i,.62,t*(e+.244),.74,.044,ut),Mi(n,i,.62,t*(e+.28),.49,.044,vd)}function n2(n){n.soft(-2.28,1.96,0,2.04,2.32,2.47,jn),n.soft(-2.32,2.44,0,2.06,1.02,2.51,am),n.block(-2.23,3.068,0,2.16,.19,2.58,jn),n.block(-3.31,1.44,0,.11,.44,1.61,ut);for(let e of[-1,1])n.block(-3.37,1.16,.9*e,.112,.21,.45,"#ffdf97"),n.block(-2.68,2.43,e*1.26,.092,.99,.096,jn),n.block(-1.51,2.43,e*1.26,.19,1.06,.105,jn),n.soft(-3.04,2.35,e*1.49,.26,.56,.14,$r);n.block(.16,.88,0,6.34,.45,1.89,ut),i2(n)}function _d(n,e,t){let i=we(n),r=new ft(i,t);n2(r);let s=we(i,e?.85:3.34,e?2.36:1.28,0),a=new ft(s,t);if(e){s.rotation.z=.24;for(let o=0;o<12;o++){let l=-1.98+o*.36,c=2.46-Math.max(0,l-.2)*.85-Math.max(0,-l-1)*.84;a.put(yd,l,0,0,c,.375,c,o%6>2?xd:jn,0,0,_r/2)}a.block(.02,1.186,0,2.34,.087,.134,r2),r.block(1.13,1.27,0,3.72,.27,1.76,xd),r.block(2.93,2.29,0,.24,2.32,1.84,vd),r.block(3.47,1.72,0,2.2,.19,.57,vd,0,0,-.55)}else{a.block(-2.18,.06,0,4.52,.23,2.54,En);for(let o of[-1,1]){a.block(-2.18,.83,o*1.23,4.6,1.43,.165,En);for(let l=0;l<6;l++)a.block(-.4-l*.736,.81,o*1.33,.16,1.41,.108,Xt,0,0,-.23)}a.block(-4.42,1.03,0,.2,1.87,2.62,Xt),a.block(-.031,.8,0,.22,1.59,2.45,En);for(let o=0;o<4;o++)a.globe(-3.5+o,1.37,0,1.79,1.01,2.21,"#8b6541")}return a.build(),r.build(),{root:i,update(o){e?s.rotation.x=o*3.1:s.rotation.z=0}}}function nc(n,e,t,i,r,s,a){let o=we(n,e,t,i),l=new ft(o,r);o.rotation.y=s,o.name="Excavator \xB7 transport lock";let c=[5,"#27282a"],h=[5,"#565654"],d=[2,"#ced4d8"],u=[4,"#e89613"],p=[-2,"#344e61"],f="#fff5cb";for(let T of[-1,1]){let O=function(V,H,G){l.block(V,H,T*.926,.181,.077,.746,h,0,0,G),l.block(V-.038*ki(G),H+.038*yr(G),T*.926,.045,.02,.738,ut,0,0,G)};l.soft(0,.543,T*.926,3.98,.83,.563,c);for(let V=-3;V<=3;V++){let H=V*.616,G=.51;Mi(l,H,G,T*.926,V%3?.62:.87,.617,$r),Mi(l,H,G,T*1.253,V%3?.53:.77,.049,h),Mi(l,H,G,T*1.283,V%3?.413:.582,.026,c),Mi(l,H,G,T*1.301,.21,.048,h),Mi(l,H,G,T*1.337,.105,.038,d);for(let X=0;X<6;X++)Mi(l,H+.156*ki(X*_r/3),G+.156*yr(X*_r/3),T*1.321,.037,.057,d)}for(let V=0;V<20;V++)O(-1.81+V*.19,1.008,0),O(-1.81+V*.19,.053,_r);for(let V of[-1,1])for(let H=0;H<8;H++){let G=-V*_r*(H+.5)/8;O(V*1.9-.478*ki(G),.53+.478*yr(G),G)}}l.block(0,.723,0,2.4,.42,1.79,ut);for(let T=0;T<4;T++)l.cylinder(0,.95+T*.074,0,2.14-.02*(T%2),.069,T%2?h:c);l.build();let g=we(o,0,1.126,0),m=new ft(g,r);m.soft(-.341,.224,0,4.307,.477,2.616,ut),m.soft(-.341,.342,0,4.293,.209,2.622,u),m.soft(-1.255,.855,0,2.483,.999,2.559,Xt),m.soft(-1.27,1.368,-.03,2.1,.145,2.255,En),m.soft(-1.371,.962,1.292,1.823,.702,.037,u),m.soft(-1.52,1,1.321,1.216,.49,.032,ut);for(let T=0;T<12;T++)m.block(-2.024+T*.093,1,1.341,.052,.429,.016,h,0,0,.15);m.soft(-.37,.918,1.305,.31,.437,.048,Xt),m.block(-.23,.92,1.336,.04,.16,.022,$r),m.soft(-2.44,.72,0,.21,.72,2.33,u),m.soft(-2.493,.71,.005,.112,.274,2.33,c),m.block(-1.27,1.345,1.324,2.047,.062,.047,"#ffe25f");for(let T=0;T<3;T++)m.block(-.526+.081*T,1.015,1.361,.042,.298,.024,"#fffada",0,0,-.27),m.soft(-2.469,.789,1.189-T*.206,.129,.149,.12,T===0?"#ff5426":"#fff3c2");for(let T=-2;T<=2;T++)m.block(-1.417+T*.19,1.46,.06,.122,.055,.802,"#423633");m.block(-2.292,1.049,1.318,.116,.315,.066,"#ff5532"),m.soft(-1.263,.29,1.335,2.41,.138,.045,"#ffcb36"),m.soft(-1.73,.456,1.334,1.36,.213,.038,c);for(let T=0;T<8;T++)m.block(-2.282+.155*T,.456,1.356,.075,.181,.009,Xt,0,0,-.55);if(m.cylinder(-1.34,1.716,-.61,.14,.739,ut),m.cylinder(-1.34,1.582,-.61,.203,.419,h),m.cylinder(-1.34,2.086,-.61,.174,.064,$r),m.soft(.906,.791,.739,1.91,.854,1.18,Xt),m.soft(.793,1.68,.707,1.766,2.132,1.182,ut),m.block(.739,1.778,1.306,1.503,1.636,.03,p),m.block(1.687,1.855,.695,.032,1.581,1.072,p),a)pt(g,a,[.507,.506,.48,.48],.74,1.966,1.333,1.48,1.17,1,1,"#d2e6ee",!0);else for(let T=0;T<5;T++)m.block(.74,2.433-T*.234,1.326,1.487,.231,.009,[-2,["#7b9dad","#698999","#577989","#415f74","#34485c"][T]]);m.block(.698,1.311,1.336,1.506,.061,.041,ut);for(let T of[-.045,.384,1.028,1.51])m.block(T,1.732,1.342,.057,1.8,.062,ut);m.soft(.831,2.787,.721,1.982,.145,1.308,Xt),m.soft(.831,2.854,.721,1.7,.085,1.134,ut),m.soft(1.783,2.77,.714,.147,.147,.91,ut);for(let T=0;T<8;T++)m.block(1.861,2.77,.328+.112*T,.024,.094,.076,jn);m.block(.74,2.603,1.344,1.55,.059,.048,"#9ccfd5");for(let T of[-.012,1.478])m.soft(T,2.855,1.349,.22,.123,.082,"#fff6b8");for(let T=0;T<3;T++)m.block(.013+T*.097,2.414,1.345,.035,.272,.017,"#9fddea",0,0,-.48);yt(m,[.461,1.434,1.373],[1.157,2.251,1.373],.027,ut),yt(m,[.72,2.117,1.391],[1.371,2.327,1.391],.034,$r),m.cylinder(.333,2.949,.712,.191,.107,ut),m.cylinder(.333,3.048,.712,.144,.139,"#f76818"),m.block(.34,1.62,1.394,.048,.215,.059,jn);for(let T=0;T<3;T++)m.block(1.25+T*.06,.865,1.336,.037,.16,.025,ut,0,0,-.3);for(let T=0;T<3;T++)m.block(.712,.052+T*.185,1.407,.841,.048,.261,h);for(let T of[-1,1]){let V=.694+.451*T;yt(m,[V,.081,1.414],[V,.847,1.414],.046,f),yt(m,[V,.847,1.414],[V,1.062,1.329],.046,f)}for(let T of[-2.129,-1.03,-.386])yt(m,[T,1.383,.85],[T,1.849,.85],.042,ut);m.block(-1.262,1.847,.85,1.791,.043,.043,ut),m.build();let v=we(g,0,0,-.432),x=new ft(v,r),y=[.84,.696],_=[2.92,3.417],A=[5.167,4.432],C=[5.832,1.593];function R(T,O,V,H,G,X=0){let $=O[0]-T[0],K=O[1]-T[1];x.block((T[0]+O[0])/2,(T[1]+O[1])/2,X,Qv($,K),V,H,G,0,0,sm(K,$))}function I([T,O],V){Mi(x,T,O,0,V,.649,En),Mi(x,T,O,0,V*.709,.695,h),Mi(x,T,O,0,V*.382,.722,d)}function P(T,O,V){let H=[T[0]+(O[0]-T[0])*.65,T[1]+(O[1]-T[1])*.65];yt(x,[...T,V],[...H,V],.204,ut),yt(x,[...H,V],[...O,V],.112,d);for(let G of[T,O])Mi(x,...G,V,.25,.251,h)}R(y,_,.597,.579,Xt),R(_,A,.496,.565,Xt),R([5.008,5.044],C,.399,.52,En);for(let T of[-1,1]){let O=.31*T;R([1.54,1.56],[2.774,3.151],.094,.027,u,O),R([3.133,3.495],[4.687,4.199],.196,.021,c,O);for(let V=0;V<3;V++)R([3.24+V*.14,3.484+V*.067],[3.282+V*.14,3.631+V*.067],.051,.028,jn,O*1.09);P([1.766,.561],[2.911,3.051],T*.459),P([2.31,3.13],[5.043,4.979],T*.162),P([5.469,4.334],[6.061,2.138],T*.233),R([6.061,2.138],[6.219,1.384],.118,.077,h,T*.314),R([6.061,2.138],[5.608,2.385],.119,.081,Xt,T*.314)}for(let T of[y,_,A,C,[5.043,4.979],[6.061,2.138]])I(T,T===_?.587:.46);for(let T of[-.389,.389]){let O=[[1.267,1.486],[1.822,2.464],[2.79,3.738],[3.07,3.853],[4.4,4.466],[5.075,4.845],[5.422,4.49],[5.755,3.18]];for(let V=1;V<O.length;V++)yt(x,[...O[V-1],T],[...O[V],T],.052,"#273b52");R([1.489,1.721],[2.763,3.379],.046,.043,"#ffe783",T)}let L=[[5.84,1.708],[6.288,1.354],[6.191,.685],[5.782,.424],[4.83,.428]];for(let T=1;T<L.length;T++)R(L[T-1],L[T],.158,1.394,h);for(let T of[-1,1])for(let O=0;O<7;O++)R([5.186+O*.088,.48],[5.946+O*.041,1.52-O*.061],.129,.098,c,.674*T);for(let T=-2;T<=2;T++)R([5.008,.439],[4.583,.444],.097,.142,d,.287*T);return x.build(),{root:o,update(T){g.rotation.y=-.064}}}function Md(n,e,t,i,r){let s=we(n,e,0,t),a=new Je(s),o=we(s,0,i,0),l=new Je(o);a.block(0,.45,0,4.8,.9,4.8,"#928674");for(let f of[-1,1])for(let g of[-1,1])a.block(f*.92,i/2,.92*g,.19,i,.19,Xt);for(let f=0;f<i-1;f+=2.6)for(let g of[-1,1]){a.block(0,f,g*.91,1.95,.175,.18,En),a.block(g*.91,f,0,.18,.175,1.95,En);let m=Math.round(f/2.6)%2?1:-1;a.block(0,f+1.3,g*.92,.122,3.2,.125,Xt,0,0,.62*m),a.block(g*.92,f+1.3,0,.125,3.2,.122,Xt,.5*_r,0,.62*m)}a.build(),l.cylinder(0,.1,0,3,.6,ut),l.block(0,1.4,0,3.8,2.44,3.23,En),l.block(-1.93,1.42,1.44,1.97,2.19,1.9,am),l.block(-1.93,2.46,1.44,2.1,.195,2,jn),l.block(-11.56,2.76,0,45,.28,1.46,Xt),l.block(-11.56,4.37,0,45,.23,.32,Xt);for(let f=0;f<32;f++)l.block(-33.4+1.408*f,3.58,0,.17,2.19,.175,Xt,0,0,f%2?.737:-.737);for(let f of[-1,1]){yt(l,[f*1.2,3.81,0],[0,9.3,0],.31,En);for(let g of[-31,-17,9])yt(l,[0,9.2,0],[g,4.08,.54*f],.078,ut)}for(let f=0;f<4;f++)l.block(9.71-f*.89,1.87,0,.812,2.49,2.26,"#787372");l.glow(0,9.44,0,.447,.53,.447,"#f04425"),l.build();let c=we(o,-13,2.7,0),h=we(c),d=we(c),u=new Je(d),p=new Je(h);for(let f of[-1,1])p.block(.32*f,-.5,0,.064,1,.074,ut);p.build(),u.block(0,0,0,1.12,1,.76,xd);for(let f of[-1,1])for(let g of[-1,1])yt(u,[0,-.3,0],[f*3,-3,g*1.33],.09,ut);return u.block(0,-3.18,0,6.4,.51,2.97,"#c7c3bb"),u.build(),f=>{s.visible=f>10.9&&f<34.55;let g=Ye(f,10.9,16)*(1-Ye(f,32.2,34.55));s.visible=g>.01,s.scale.y=.001+.999*g,o.scale.y=1/(.001+.999*g),o.rotation.y=(r<0?_r:0)+ki(f*.415+r)*.71,c.position.x=-13-8*ki(f*.71+r);let m=Math.max(2.4,Math.min((i-6)*(1-.833*Ye(f,16,27))*(.67+.27*ki(f*1.04+r)),i-4-55*Ye(f,15.98,25.6))),v=Math.min(m,Math.max(1.48,i*g-1.4));h.scale.y=v,d.position.y=-v}}function om(n,e,t,i,r,s){let a=we(n,e,0,t),o=we(a,0,.938,0),l=we(o,0,.524,.028);Kl(l,s,!1),$l(o,s,!1),a.scale.setScalar(.958+.052*ki(i*27));let c=[-1,1].map(h=>{let d=we(a,h*.109,.96,0),u=we(o,h*.211,.415,0),p=we(d,0,-.418,0),f=we(u,0,-.303,0),g=[0,i%3?e2:"#394353"];function m(y,_,A,C){let R=new ft(y,r);R.put(yd,0,-A/2,0,_,A,C,g);for(let I of[0,-A])R.ell(0,I,0,_,_,C,g);R.build()}m(d,.182,.418,.191),m(p,.157,.429,.169),m(u,.151,.303,.159),m(f,.127,.258,.133);let v=new ft(p,r),x=new ft(f,r);return v.soft(0,-.449,.061,.159,.133,.295,[3,"#765133"]),v.soft(0,-.511,.061,.161,.037,.302,$r),v.build(),x.ell(0,-.342,0,.082,.182,.105,[3,"#b88851"]),x.build(),u.rotation.z=h*.094,{leg:d,arm:u,wrist:f,calf:p,s:h}});return h=>{let d=h*.56+i,u=h*5.31+i;a.position.x=e+ki(d)*1.47,a.position.z=t,a.rotation.y=sm(yr(d),.21),o.position.y=.938+.013*yr(u*2),l.rotation.y=.245*ki(d),l.rotation.x=.114+.052*ki(h),o.rotation.y=.103*yr(u);for(let p of c){let f=yr(d);p.leg.rotation.x=ki(u)*.319*p.s*f-.067,p.calf.rotation.x=.07+Math.max(0,yr(u)*p.s*f)*.399,p.arm.rotation.x=-p.leg.rotation.x+.045,p.wrist.rotation.x=-.353-.121*ki(u)*p.s}}}var ki,yr,_r,sm,Qv,ut,$r,vd,am,En,Xt,jn,xd,e2,yd,t2,Ye,r2,bd=Tt(()=>{ic();_i();Ql();mr();Yr();({sin:ki,cos:yr,PI:_r,atan2:sm,hypot:Qv}=Math),ut="#34404a",$r="#212733",vd="#b2c1c5",am="#355d76",En="#e49d22",Xt="#ffbb28",jn="#fff3d9",xd="#eb5b20",e2="#25384b",yd=new xt(.5,.5,1,16),t2=n=>Math.min(1,Math.max(0,n)),Ye=(n,e,t)=>{let i=t2((n-e)/(t-e));return i*i*(3-2*i)};r2="#485058"});function um(n,e,t,i,r,s,a){let o=we(n,-11,.026,21),l=we(n),c=we(l),h=we(l),d=rm(o,s,Ye,a),u=new ft(o,s),p=we(o);pt(p,a.rock,[.007,.509,.483,.48],0,-.003,.25,6,3.9,4,3,"#e9d8bd");let f=[[0,.235,.164,.174],[.174,.164,.134,.076],[.25,.134,.101,.082],[.332,.101,.077,.064],[.396,.077,.058,.052]].map(([b,S,U,F])=>[new xt(U*.5,S*.5,F,30),b+.052+F/2]);for(let b=0;b<3;b++){let S=-1.24-b*.39,U=-.43-b*.35;u.soft(S,.023,U,.296,.054,.296,[5,"#292929"],b*.14),f.forEach(([F,M],E)=>u.put(F,S,M,U,1,1,1,E%2?"#fff5e0":"#e04e14")),u.cylinder(S,.501,U,.053,.005,"#613c29")}for(let b of[-1,1])u.block(.802,.037,b*.13-.86,.09,.076,1.08,[8,"#ae8050"],.32),u.block(.777,.101,b*.13-.89,.099,.063,.87,[8,"#d7ab72"],.32);let g=we(o,.712,.012,-.066),m=new ft(g,s);g.rotation.y=-.51,m.soft(0,.026,0,.512,.053,.061,[4,"#e1aa31"]),m.block(0,.026,.031,.474,.026,.002,"#92712c");for(let b of[-1,1])m.soft(.253*b,.026,0,.028,.058,.064,"#222831"),m.block(0,.027+b*.022,.031,.492,.003,.004,"#e6cf91"),m.soft(.168*b,.026,.032,.029,.029,.002,"#35352f"),m.soft(.168*b,.026,.034,.01,.021,.002,"#cedc76");m.soft(0,.026,.031,.074,.039,.006,"#282829"),m.soft(0,.026,.035,.057,.016,.005,"#d2da72"),m.ell(0,.027,.039,.013,.008,.003,"#fffed9"),m.build(),u.soft(-.671,.018,-.179,.053,.039,.331,[8,"#a86836"],.26),u.soft(-.64,.028,-.02,.224,.061,.059,[5,"#646260"],.26);for(let b=0;b<68;b++){let S=1.75*lm(b*323),U=.53*s2(b*63)+.095,F=.006+.009*(1+lm(b*475));Math.abs(S)<.41&&U<.269||u.ell(S,.001,U,F,F*.49,F*.78,b%3?"#a48c6f":"#806749")}u.build();let v=[],x=["#f1e0cf","#fff1e0","#ffe2d3","#ecd9c0","#faf1e9"];for(let b of[-1,1]){let S=we(o);ia(S,a.rock,b*1.356,.099,.075,1.874,.199,.266,1,"#d7cabe"),v.push({obj:S,start:4.48,dy:-.21,dx:0})}for(let b=0;b<5;b++)for(let S=-7;S<=7-b%2;S++){if(!b&&!S)continue;let U=we(o),F=(S+b%2*.5)*.303,M=.251+b*.101;ia(U,a.rock,F,M,.078,.297,.093,.149,0,x[(S+7+3*b)%5],.0024);let E=new ft(U,s);E.block(F,M-.004,.078,.303,.102,.136,[7,"#c6b29a"]),E.build(),v.push({obj:U,start:4.58+b*.298+Math.abs(F)*.214,dy:.034,dx:F*.052})}let y=$f(n),_=new ft(c,s);_.block(0,-10.51,3,111,1.06,56,"#896248");for(let b of[-1,1]){_.block(b*51.41,-5,-1,8.14,10,38,"#a37f5d"),_.block(0,-5,23.5*b+2.01,111,10,10,"#b68e64"),pt(c,e,[.017,.519,.465,.456],0,.005,b*23.5+2,111,10,12,1,"#ffe1a5");for(let S=-54;S<=54;S+=6)b>0&&S>=-18&&S<=0||(_.block(S,.51,2+b*28.31,.16,1.02,.16,"#4e5558"),_.block(S+2.87,.66,2+b*28.31,5.91,.73,.11,"#385164"));for(let S=-47;S<48;S+=2)_.block(S,-5,b*18.52+2,.28,10,.23,"#785944")}let A=we(c);Ja(A,111,38.59,!0),_.block(0,-.18,31.277,111,.335,3.8,"#efd2a9");let C=we(c),R=new Je(C);R.block(0,-.153,355,1408,.272,644.5,"#c89a64"),R.block(0,-.014,34.4,177,.041,3.6,"#a8b967"),R.block(0,-.012,37.14,172,.037,2.4,"#e29453");for(let b=0;b<9;b++){let S=47+b*6.21;R.block(0,-.01,S,220,.034,1.687,"#cc9f62")}R.build();let I=new Je(c);for(let b of[-16,-1.23])for(let S=0;S<3;S++){let U=S*.22+.18;for(let F=-1;F<2;F++)I.block(b,U,18.72+F*.45,3.28,.215,.44,S===1?"#e09550":"#ffb968");for(let F of[-1,1])I.block(b+F*1.04,U,18.72,.094,.24,1.389,"#714f4e")}for(let b of[20.17,21.95])for(let S=-38;S<=27;S++)I.block(-8+S*.27,.019,b,.159,.02,.71,"#b67c46",.11);for(let b=0;b<5;b++){let S=-19.41+4.8*b;b!==2&&(I.cylinder(S,.721,23.86,.084,1.44,"#e96734"),I.cylinder(S,1.429,23.86,.137,.072,"#ffe9b6"),I.cylinder(S,.161,23.86,.42,.313,"#314055"))}I.build();for(let b=0;b<5;b++){let S=-42+14*b;_.block(S,.41,-24.36,5.3,.81,2.1,"#a8a195");for(let U=0;U<3;U++)_.block(S,1.03,-24.98+.57*U,5.26,.39,.45,"#c7c7ba");for(let U=0;U<3;U++)_.block(S,1.48,-24.98+.57*U,5.26,.39,.45,"#c7c7ba")}for(let b=-1;b<=1;b++){let S=33*b;for(let U=-2;U<=2;U++){let F=S+U*2.7;_.block(F,.129,-17.97,2.53,.207,1.83,[8,"#835937"]);for(let M=0;M<4;M++)_.block(F,.367+.33*M,-17.97,2.5,.319,1.81,[7,"#988e7e"]);for(let M of[-1,1])_.block(F+.76*M,.802,-17.97,.077,1.52,1.86,"#605145")}for(let U of[-26,30.18]){let F=U===-26?-1:1;for(let M=-4;M<=4;M++)if(!(U>0&&S+M*3>=-18&&S+M*3<=0)){_.block(S+M*3,.701,U,2.961,1.311,.066,M%2?"#3f504e":"#334544"),_.block(S+M*3,.98,U+.034*F,2.96,.048,.041,"#d6a461");for(let E=-1;E<=1;E++)_.block(S+M*3+E*.184,.672,U+.056*F,.115,E===0?.58:.426,.049,"#e1c79f")}}}for(let b of[-35,-24,-15,4,9,23,29,39]){_.block(b,.583,19.373,1.932,1.164,.42,"#e1d7c7");for(let S=-2;S<=2;S++)_.block(b+.33*S,.543,19.591,.168,1.03,.024,"#bd551d",0,0,-.328)}for(let b=0;b<9;b++){let S=-45+b*11;b>0&&b<5||(_.cylinder(S,3,-23,.093,6,"#35424a"),_.block(S,6,-23,1.751,.66,.242,"#364145"),_.block(S,6,-22.86,1.63,.559,.024,"#fff2cb"))}_.build();let P=new ft(h,s);P.block(0,-5.27,2,94.82,10.43,37.22,"#895737"),pt(h,e,[.017,.519,.465,.456],0,-.046,2,94.9,37.16,10,4,"#efbf8d");for(let b=-43;b<=43;b+=5)for(let S=-13;S<=14;S+=6)P.cylinder(b,.012,S,1.08,.14,[7,"#c7c0b9"]),P.cylinder(b,.1,S,.46,.08,"#856955");P.build();let L=we(l),T=[[-9.21,21.05,0],[22,-21.5,Math.PI],[-27,-21.6,0],[38.5,-21.06,Math.PI]],O=T.map(([b,S,U])=>nc(L,b,.03,S,s,U,a.rock)),V=_d(L,!1,s),H=_d(L,!0,s),G=we(L),X=Array.from({length:10},(b,S)=>om(G,[-43,-38,-31,-24,-16,-2.03,11,18,24,32][S],22.714+S%3*.131,S,s,a)),$=[Md(l,15,-9,65,1),Md(l,-16,11,61,-1)],K=[],ae=[],ce=[];function te(b,S,U,F,M,E,w,D,N,W){let B=we(b,S,U,F),j=new Je(B),Z="#dab891",J=W?12:4;for(let ee=0;ee<=J;ee++)for(let re of[-1,0,1]){let fe=(ee/J-.5)*(M-1.42);j.block(fe,w*.5,(E/2-.69)*re,W?.77:.51,w,.61,"#f4b888")}j.block(0,w-.15,0,M,.3,E,Z);for(let ee of[-1,1]){j.block(0,w-.07,ee*E*.497,M,.19,.3,"#eb903b"),j.block(ee*M*.497,w-.07,0,.26,.19,E,"#eda152");for(let re=-1;re<2;re++)j.block(re*M*.28,w+.014,ee*E*.26,M*.24,.024,E*.439,"#d4b28e")}if(j.block(0,w/2,-1.47,W?8:5.7,w,5.3,"#b98974"),!W){j.block(0,w-.26,E*.5,.996*M,.24,.14,"#dc9e52");for(let ee of[-1,1]){j.block(0,w-.07,ee*(E*.5+.016),M,.12,.19,"#ded6c9"),j.block(ee*(M/2-.078),w-.069,0,.182,.13,E,"#e8e1d3"),j.block(0,w-.44,E*.5-.41,M,.29,.41,"#b67d54");for(let re=-3;re<=3;re++)j.block(re*3.76,w*.58,ee*8.46,.139,w*.84,.14,"#5797a4"),j.block(re*3.76,w-.48,ee*8.51,.197,.26,.23,"#ffc556");j.block(0,w-.67,ee*8.57,M,.101,.14,"#376885"),j.block(ee*7.61,w*.5,0,.235,w,9.47,"#db9966");for(let re=-2;re<=2;re++)j.block(re*5.84,w*.5,ee*6.267,.22,w,.21,"#e8bf90")}}j.build(),K.push({g:B,when:D,last:N})}let ne=we(n);for(let b=0;b<3;b++)te(ne,0,-9.6+b*3.2,0,94.12,35,3.2,12.41+b*1.14,13.63+b*1.14,!0);te(ne,0,0,-2.85,93.65,26.2,4.61,15.85,17.63,!0);for(let b of bt){let S=we(ne,b.x,4.61,b.z);for(let M=0;M<b.levels;M++){let E=17.36+M*.49+.45*Math.abs(2-b.n);te(S,0,M*Ze,0,24,18,Ze,E,E+.91,!1);let w=we(S,0,(M+.5)*Ze,0);Gn(w,r,b.n,0,0,9.06,24,Ze);for(let W of[-1,1])Gn(w,r,b.n,12.06*W,0,0,18,Ze,W*cm/2,0,1,W===1?.91:.76);Gn(w,r,b.n,0,0,-9.06,24,Ze,cm,0,1,.62);let D=new Je(w),N=b.n===1?"#a14629":"#2a4b64";for(let W of[-1,1]){for(let j=-8;j<=8;j++)D.block(j*1.5,0,W*9.144,j%2?.095:.174,Ze,.245,N);for(let j=-5;j<=5;j++)D.block(12.13*W,0,j*1.5,.257,Ze,j%2?.094:.155,N);let B=b.n===1?"#ffb977":"#ffe5b6";D.block(11.88*W,0,9.215,.39,Ze,.45,B),M%2===0&&(D.block(0,-1.57,W*9.201,24.49,.21,.43,B),D.block(W*12.126,-1.57,0,.39,.214,18.4,B)),D.block(0,-1.47,W*9.086,24,.24,.161,N),D.block(W*12.086,-1.47,0,.163,.24,18,N)}D.build(),ae.push({shell:w,when:25.89+M*.366+(b.n-1)*.201})}let U=we(S,0,b.levels*Ze,0),F=new Je(U);Hl(F,0,b.n),F.build(),ce.push(U)}let le=we(n);Za(le,t,-1,i,r);let de=le.children.slice(-3),pe=le.children.slice(0,-3);return(b,S)=>{var E,w,D;y(b),A.visible=b>9.43,A.position.y=-9*(1-Ye(b,9.43,10.38)),C.visible=b<10.4;let U=S<.94,F=Ye(b,9.01,12.39),M=Ye(b,34.4,36.73);if(o.visible=b<6.56,o.visible){d(b);for(let{obj:N,start:W,dx:B,dy:j}of v){let Z=Ye(b,W,W+.254);N.visible=Z>.002,N.position.set(B*(1-Z)+(1-(j>0?.96+.04*Z:1))*N.children[0].position.x,j*(1-Z),0),N.scale.setScalar(j>0?.96+.04*Z:1)}}if(l.visible=b>=6.56&&b<36.74,l.visible){c.visible=b>=6.56,h.position.y=-9.76*F,h.visible=b<16.2;for(let N=0;N<O.length;N++){let W=O[N],B=Ye(b,10.48+N*.13,15.3+N*.23);W.root.visible=B<1,W.root.position.x=T[N][0]+(N===0||N===2?-56:49)*B,W.update(b)}V.root.position.set(An(36,-57,Ye(b,4.9,17.32)),.025,25.39),V.update(b),H.root.position.set(An(57,-52,Ye(b,10.64,23.27)),.025,28.27),H.update(b),V.root.visible=b<17.3,H.root.visible=b>10.9&&b<23.2,G.visible=b>6.36,X.forEach((N,W)=>N(b+W)),$.forEach(N=>N(b))}if(ne.visible=b>12.41&&b<34.56,ne.visible){for(let{g:N,when:W,last:B}of K)N.visible=b>=W,N.scale.y=Xn(1e-4,Ye(b,W,B));for(let{shell:N,when:W}of ae)N.visible=b>=W,N.scale.y=Xn(.001,Ye(b,W,W+.54)),N.position.y=((w=(E=N.userData).rest)!=null?w:E.rest=N.position.y)-Ze/2*(1-N.scale.y);for(let N=0;N<3;N++){let W=Ye(b,32.13+N*.44,33.42+N*.44);ce[N].visible=W>0,ce[N].scale.y=Xn(.001,W)}}if(le.visible=b>=34.56,le.visible){de.forEach(N=>N.visible=!0);for(let N of pe)N.visible=!0,N.position.y=(D=N.userData.baseY)!=null?D:N.position.y,N.userData.baseY=N.position.y,N.position.y-=8*(1-M),N.scale.y=.25+.75*M;c.visible=b<36.4}if(b>=6.56)return o2(b,S);if(b<6.56){let N=Ye(b,4.18,6.56),W=Ye(b,1.04,3.41)*(1-Ye(b,4.26,5.93)),B=Ye(b,0,1.37),j=Xn(.955-.122*B-.304*W+1.31*N,(.61-.065*B+.16*W+1.081*N)/S),Z=.96+.063*B-.755*W-.276*N;return{tx:-11+.018*(1-W),ty:Z,tz:21+An(-.271,.065,W),px:U?.506:.616,py:U?.391:.464,span:j,pitch:-.059+.058*B+.318*W+.163*N,yaw:.114+.133*Ye(b,0,2.78)-.163*Ye(b,3.1,4.5)+.208*N}}}}function o2(n,e){let t=e<.94,i=e>1.92,r=Ye(n,6.56,9.92),s=Ye(n,9.12,12.86),a=Ye(n,13.2,17.19),o=Ye(n,16.9,26.55),l=Ye(n,25.9,31.28),c=Ye(n,31.3,34.07),h=Ye(n,34.15,39.87),d=Ye(n,16.12,20.5)*(1-Ye(n,22,26)),u=-.34+.63*r-.48*s+.37*a+.35*o-.8*l-.17*c+.724*h,p=.063+.143*r+.422*s-.432*a+.15*o-.072*l+.449*c-.481*h,f=t?.388:i?.454:.439,g=t?.5:.62-.046*s,m=An(9.43,12.8,r),v=a2(An(hm(Xn(m,(t?11.92:13.12)/e)),hm(Xn(66,124/e)),s)),x=An(v,Xn(115,120/e),a),y=An(x,Xn(106,122/e),o),_=An(y,Xn(104,121/e),l)-d*(t?65:3)-(t?0:8)*c+h*(t?10:5),A=An(-6.977,0,s)+d*(t?-9:0),C=3.29+2.7*Ye(n,17.1,21.6)*(1-Ye(n,31.9,34.4))+.12*r-2.59*s+32.7*a+1.8*o-1.42*l+4.4*c-7.81*h,R=An(21.33,1.8,s)+4.73*h;return{tx:A,ty:C,tz:R,span:_,px:g,py:f,pitch:p,yaw:u,cartoon:!0}}var lm,s2,cm,Xn,w_,a2,hm,An,na,qn,wd=Tt(()=>{ad();_i();Ql();ic();mr();Xa();bd();Yr();({sin:lm,cos:s2,PI:cm,max:Xn,min:w_,exp:a2,log:hm}=Math),An=(n,e,t)=>n+(e-n)*t,na=40,qn=[[0,"\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u0438\u0440\u043F\u0438\u0447","\u0417\u0430\u043A\u043B\u0430\u0434\u043A\u0430","\u0421 \u044D\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430."],[6.56,"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430","\u041D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0443 \u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430."],[12.4,"\u0424\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435","\u041F\u043E\u0434 \u0437\u0435\u043C\u043B\u0451\u0439 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0442\u0440\u0438 \u0443\u0440\u043E\u0432\u043D\u044F \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430."],[17.6,"\u041A\u0430\u0440\u043A\u0430\u0441","\u041A\u0430\u0440\u043A\u0430\u0441","\u041D\u0430 \u043E\u0431\u0449\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 12, 16 \u0438 14 \u044D\u0442\u0430\u0436\u0435\u0439."],[26,"\u0424\u0430\u0441\u0430\u0434\u044B","\u0424\u0430\u0441\u0430\u0434\u044B","\u0422\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430, \u0442\u0451\u043C\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B \u0438 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0435 \u0441\u0442\u0435\u043A\u043B\u043E."],[32.6,"\u0421\u043F\u043E\u0440\u0442 \u0438 \u0441\u0430\u0434","\u0411\u043B\u0430\u0433\u043E\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","\u0422\u0440\u0438 \u043A\u0440\u044B\u0448\u0438 \u0434\u043B\u044F \u0441\u043F\u043E\u0440\u0442\u0430 \u0438 \u0434\u0432\u0435 \u0434\u0435\u0442\u0441\u043A\u0438\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438."],[37.4,"Riva Park","\u041A\u0432\u0430\u0440\u0442\u0430\u043B","\u0422\u0440\u0438 \u0434\u043E\u043C\u0430, 168 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0438 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u0431\u0443\u043B\u044C\u0432\u0430\u0440 \u043F\u0435\u0440\u0435\u0434 \u0434\u043E\u043C\u0430\u043C\u0438."]]});function rc(n){var C;if(n.renderer.isWebGLRenderer||typeof document.createElement!="function")return;let e=document.createElement("video");if(!((C=e.canPlayType)!=null&&C.call(e,'video/mp4; codecs="avc1.4D4028"')))return;let t=n.el.clientWidth<n.el.clientHeight,i=t?"tall":"land";e.className="siteMovie "+i,e.muted=!0,e.defaultMuted=!0,e.playsInline=!0,e.preload="auto",e.disablePictureInPicture=!0,e.setAttribute("muted",""),e.setAttribute("playsinline",""),e.setAttribute("aria-label","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park \u0432 3D");let r="riva-"+i+".mp4?v=11",s=!0,a,o=n.time,l,c,h=!1,d=!1,u,p=()=>{clearTimeout(a),a=setTimeout(x,4800)},f=()=>{if(!(!s||h||n.inspecting)){if(d&&!e.seeking){if(Math.abs(e.currentTime-o)>.32)return l?x():_();d=!1}d||(clearTimeout(a),clearTimeout(u),n.renderer.domElement.hidden=!0,e.hidden=!1,n.draw())}},g=()=>{if(!s||n.paused||document.hidden||h)return;let R=e.play();R==null||R.catch(I=>{s&&I.name!=="AbortError"&&x()})};function m(){document.hidden?(clearTimeout(a),e.pause()):n.paused||(e.readyState<2&&p(),g())}document.addEventListener("visibilitychange",m);function v(){document.removeEventListener("visibilitychange",m),s=!1,clearTimeout(a),clearTimeout(u),c==null||c.abort(),e.onended=e.onerror=e.onloadedmetadata=e.onloadeddata=e.onwaiting=e.onplaying=e.onseeked=null,e.pause(),e.removeAttribute("src"),e.load(),e.remove(),l&&URL.revokeObjectURL(l),n.renderer.domElement.hidden=!1}function x(){s&&(v(),n.clip=null,n.reference=0,n.draw())}function y(){!s||!d||!n.layout||n.inspecting||(n.layout(1),n.renderer.render(n.world,n.camera,!1),e.hidden=!0,n.renderer.domElement.hidden=!1)}async function _(){if(!(h||!s)){h=d=!0,e.pause(),p(),clearTimeout(u),u=setTimeout(y,160);try{c=new AbortController;let R=await fetch(r,{signal:c.signal,cache:"force-cache"});if(!R.ok)throw Error("Film unavailable");let I=await R.blob();if(!s)return;l=URL.createObjectURL(I.slice(0,I.size,"video/mp4")),e.src=l,e.load()}catch{x()}}}function A(R,I){if(o=R,n.events.frame(R),I&&e.pause(),h){clearTimeout(u),u=setTimeout(y,100);return}if(e.readyState>0&&Math.abs(e.currentTime-R)>.045){d=!0;let P=e.seekable;if(!l&&P&&(!P.length||R>P.end(P.length-1)+.01)||(e.currentTime=R,!l&&!e.seeking&&Math.abs(e.currentTime-R)>.32))return _();p()}I||g(),e.readyState<2&&p()}return e.onloadedmetadata=()=>{h&&!l||(h=!1,d=!1,A(o,n.paused))},e.onplaying=f,e.onwaiting=()=>{document.hidden||p()},e.onseeked=f,e.onloadeddata=f,e.onerror=x,e.onended=()=>{s&&!n.paused&&n.events.finish()},e.poster="mason-"+i+".webp?v=11",e.src=r,n.renderer.domElement.hidden=!0,n.el.append(e),document.hidden||(p(),g()),{destroy:v,seek:A,portrait:t,inspect(R){R&&(e.pause(),clearTimeout(a),clearTimeout(u)),e.hidden=R,n.renderer.domElement.hidden=!R},frame(){s&&(!h&&!d&&!e.seeking&&e.readyState>=2&&(n.time=e.currentTime,n.events.frame(n.time)),!n.paused&&!e.ended&&n.draw())}}}var mm=Tt(()=>{});function Mm(n,e){var c;let t=n.attributes.position.array,i=(c=n.index)==null?void 0:c.array,r=tt,s=0,a=tt,o=0;for(let h=0,d=0;h<t.length;h+=3,d++){let u=t[h],p=t[h+1],f=t[h+2],g=Mr[d]=(e[0]*u+e[4]*p+e[8]*f+e[12]+1)*tt*.5,m=br[d]=(e[1]*u+e[5]*p+e[9]*f+e[13]+1)*tt*.5;sc[d]=e[2]*u+e[6]*p+e[10]*f+e[14],r=bi(r,g),s=ci(s,g),a=bi(a,m),o=ci(o,m)}if(r>=tt||s<0||a>=tt||o<0||o-a<.4||s-r<.4)return;let l=i?i.length:t.length/3;for(let h=0;h<l;h+=3){let d=i?i[h]:h,u=i?i[h+1]:h+1,p=i?i[h+2]:h+2,f=Mr[d],g=br[d],m=Mr[u]-f,v=br[u]-g,x=Mr[p]-f,y=br[p]-g,_=m*y-v*x;if(_<.06)continue;let A=ci(0,_m(bi(f,Mr[u],Mr[p]))),C=bi(tt-1,ym(ci(f,Mr[u],Mr[p]))),R=ci(0,_m(bi(g,br[u],br[p]))),I=bi(tt-1,ym(ci(g,br[u],br[p]))),P=y/_,L=-v/_,T=sc[d],O=sc[u]-T,V=sc[p]-T;for(let H=R;H<=I;H++){let G=((A-f)*y-(H-g)*x)/_,X=((H-g)*m-(A-f)*v)/_;for(let $=H*tt+A,K=H*tt+C;$<=K;$++,G+=P,X+=L)if(G>=0&&X>=0&&G+X<=1){let ae=T+G*O+X*V;ae<wr[$]&&(wr[$]=ae)}}}}function f2(n,e,t){let{tx:i,ty:r,tz:s}=e.userData.look;Fi.left=Fi.bottom=-t,Fi.right=Fi.top=t,Fi.near=.01,Fi.far=4*t,Fi.position.set(i+1.31*t,r+(e.userData.focus===1?.64:1.26)*t,s+(e.userData.focus===1?1.14:.57)*t),Fi.lookAt(i,r,s),Fi.updateProjectionMatrix(),Fi.updateMatrixWorld(!0),ac.multiplyMatrices(Fi.projectionMatrix,Fi.matrixWorldInverse),wr.fill(1/0),n.traverseVisible(a=>{if(!a.isMesh||!a.castShadow||a.material.transparent)return;let o=a.geometry;if(a.isInstancedMesh)for(let l=0;l<a.count;l++){a.getMatrixAt(l,vm),xm.multiplyMatrices(a.matrixWorld,vm);let c=gm.multiplyMatrices(ac,xm).elements,h=o;if(o.attributes.position.count>90){let d=(sa(c[0])+sa(c[4])+sa(c[8])+sa(c[1])+sa(c[5])+sa(c[9]))*tt;if(d<1)continue;d<35&&o.type==="RoundedBoxGeometry"?h=d2:d<40&&o.type==="CylinderGeometry"&&(h=p2)}Mm(h,c)}else Mm(o,gm.multiplyMatrices(ac,a.matrixWorld).elements)})}function bm(n,e,t,i){let{w:r,h:s,pixels:a,depth:o}=t,{focus:l,look:c}=e.userData;if(!c)return;let h=!!c.cartoon,d=t.exporting?h?1472:1920:t.moving?846:1450;tt!==d&&(tt=d,wr=new Float32Array(tt*tt));let u=l===1?ci(.69,c.span*.78):l===2?ci(12,c.span*1.14):86;f2(n,e,u);let p=h2.multiplyMatrices(ac,u2.copy(i).invert()).elements,f=2/r,g=2/s,m=p[0]*f*tt*.5,v=p[1]*f*tt*.5,x=p[2]*f,y=p[8]*tt*.5,_=p[9]*tt*.5,A=p[10],C=2.18/tt,R=449.95*s/c.span,I=l===1?3:2,P=I*r;for(let L=0,T=0;L<s;L++){let O=1-L*g,V=(1-p[0]+p[4]*O+p[12])*tt*.5,H=(1-p[1]+p[5]*O+p[13])*tt*.5,G=-p[2]+p[6]*O+p[14]-C;for(let X=0;X<r;X++,T++,V+=m,H+=v,G+=x){let $=a[T];if(!$)continue;let K=o[T],ae=V+K*y,ce=H+K*_,te=G+K*A,ne=0;if(ae>0&&ae<tt-1&&ce>0&&ce<tt-1){let U=ae|0,F=ce|0,M=U+tt*F,E=ae-U,w=ce-F;ne=((wr[M]<te?1-E:0)+(wr[M+1]<te?E:0))*(1-w)+((wr[M+tt]<te?1-E:0)+(wr[M+tt+1]<te?E:0))*w}let le=0;if(X>=I&&X<r-I&&L>=I&&L<s-I){let U=(K-o[T-I])*R,F=(K-o[T+I])*R,M=(K-o[T-P])*R,E=(K-o[T+P])*R;U>2&&U<45&&U+F>2&&(le+=.057),F>2&&F<45&&F+U>2&&(le+=.057),E>2&&E<45&&E+M>2&&(le+=.057),M>2&&M<45&&M+E>2&&(le+=.057)}if(h){let U=r>1700?2:1,F=r*U,M=X>=U&&X<r-U&&L>=U&&L<s-U?bi(o[T-U],o[T+U],o[T-F],o[T+F]):K,E=bi(1,ci(0,((K-M)*R-4.9)*.081)),w=le*.87+ne*.24,D=l===2?.06*bi(1,ci(0,(K+.41)*16)):bi(.65,ci(0,((K+.42236)*449.95-21)*.012)),N=1-E*.37,W=$&255,B=$>>8&255,j=$>>16&255,Z=W*.28+B*.54+j*.18,J=(W*1.075-Z*.075)*(1-w)*N+4+5*ne,ee=(B*1.063-Z*.063)*(1-w*.945)*N+6+9*ne,re=(j*1.02-Z*.02)*(1-w*.687)*N+12+18*ne+10*E;a[T]=4278190080|bi(255,ci(0,J+(185-J)*D))|bi(255,ci(0,ee+(212-ee)*D))<<8|bi(255,ci(0,re+(225-re)*D))<<16;continue}let de=1-le,pe=($&255)*(de*.998-ne*(l===1?.17:.37)),b=($>>8&255)*(de*.98-ne*(l===1?.145:.32)),S=($>>16&255)*(de*.957-ne*(l===1?.105:.26));a[T]=4278190080|pe+1|b+2<<8|S+6<<16}}}var ac,h2,u2,gm,vm,xm,Fi,Mr,br,sc,sa,bi,ci,ym,_m,d2,p2,wr,tt,wm=Tt(()=>{_i();ac=new Ee,h2=new Ee,u2=new Ee,gm=new Ee,vm=new Ee,xm=new Ee,Fi=new dr,Mr=new Float32Array(64e3),br=new Float32Array(64e3),sc=new Float32Array(64e3),{abs:sa,min:bi,max:ci,floor:ym,ceil:_m}=Math,d2=new vt,p2=new xt(.5,.5,1,7),tt=0});function Cm(n,e){if(!n||e<=0||n.w<8||n.h<8)return n;if(!n.low){let t=n.w>>1,i=n.h>>1,r=new Uint32Array(t*i),s=n.p;for(let a=0;a<i;a++)for(let o=0;o<t;o++){let l=2*(o+a*n.w);r[a*t+o]=pc(pc(s[l],s[l+1]),pc(s[l+n.w],s[l+n.w+1]))}n.low={w:t,h:i,p:r}}return Cm(n.low,e-1)}function Qr(n){let e=n==null?void 0:n.image;if(!e||!e.width||!e.height)return;if(oc.has(e))return oc.get(e);if(n.isDataTexture){let a={w:e.width,h:e.height,p:new Uint32Array(e.data.buffer)};return oc.set(e,a),a}let t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,s={w:t.width,h:t.height,p:new Uint32Array(r.buffer)};return oc.set(e,s),s}function y2(n,e){let t=(.045-n[2])/(e[2]-n[2]);return n.map((i,r)=>i+(e[r]-i)*t)}function _2(n,e,t){let i=e|0,r=t|0,s=e-i,a=t-r,o=i+r*n.w,l=n.p[o],c=n.p[o+1],h=n.p[o+n.w],d=n.p[o+n.w+1],u=(l&255)+((c&255)-(l&255))*s,p=(h&255)+((d&255)-(h&255))*s;return u+(p-u)*a}function Rd(n,e,t){return(n&16711935)*(256-t)+(e&16711935)*t>>>8&16711935|(n&65280)*(256-t)+(e&65280)*t>>>8&65280}function Pd(n,e,t){let i=e|0,r=t|0,s=(e-i)*256|0,a=(t-r)*256|0,o=i+r*n.w,l=Rd(n.p[o],n.p[o+1],s),c=Rd(n.p[o+n.w],n.p[o+n.w+1],s);return Rd(l,c,a)}function M2(n,e,t){let{w:i,h:r,pixels:s,depth:a}=t,o=e.isOrthographicCamera,l=n.material.uniforms,c=Qr(l.lightMapRiva.value),h=Qr(l.finishMap.value),d=Qr(l.fabricMap.value),u=Qr(l.artMap.value),p=Qr(l.landscapeMap.value),f=n.geometry.attributes,g=f.position.array,m=f.uv.array,v=f.atlas.array,x=f.kind.array,y=f.tint.array,_=Am.multiplyMatrices(e.matrixWorldInverse,n.matrixWorld).elements,A=e.projectionMatrix.elements[0]*i/2,C=e.projectionMatrix.elements[5]*r/2,R=(1+e.projectionMatrix.elements[12])*i*.5,I=(1-e.projectionMatrix.elements[13])*r*.5,P=e.matrixWorld.elements,L=Array.from({length:4},()=>new Float64Array(7)),T=-R/A,O=(i-R)/A,V=-(r-I)/C,H=I/C;for(let G=0;G<g.length/3;G+=4){let X=L,$=0,K=15;for(let U=G;U<G+4;U++){let F=g[U*3],M=g[U*3+1],E=g[U*3+2],w=_[0]*F+_[4]*M+_[8]*E+_[12],D=_[1]*F+_[5]*M+_[9]*E+_[13],N=-(_[2]*F+_[6]*M+_[10]*E+_[14]);N>.045&&$++;let W=o?1:N;K&=(w<T*W?1:0)|(w>O*W?2:0)|(D<V*W?4:0)|(D>H*W?8:0);let B=X[U-G];B[0]=w,B[1]=D,B[2]=N,B[3]=m[2*U],B[4]=m[2*U+1],B[5]=v[2*U],B[6]=v[2*U+1]}if(!$||K)continue;if($<4){let U=[];for(let F=0;F<4;F++){let M=X[F],E=X[(F+1)%4];M[2]>.045&&U.push(M),M[2]>.045!=E[2]>.045&&U.push(y2(M,E))}X=U}for(let U of X){let F=o?1:1/U[2];U[0]=R+U[0]*A*F,U[1]=I-U[1]*C*F,U[2]=o?U[2]:-F,U[3]*=F,U[4]*=F,U[5]*=F,U[6]*=F}let ae=x[G],ce=ae>=14?ae-14:ae>=10?ae-10:ae-1,te=ce%2,ne=ce>>1,le=ae>=10&&ae<14,de=ae>=14?u:le?d:h,pe=y[G*3],b=y[G*3+1],S=y[G*3+2];for(let U=2;U<X.length;U++){let F=X[0],M=X[U-1],E=X[U],w=F[0],D=F[1],N=M[0]-w,W=M[1]-D,B=E[0]-w,j=E[1]-D,Z=N*j-B*W;if(Math.abs(Z)<.01)continue;let J=Math.max(0,Math.ceil(Math.min(w,M[0],E[0]))),ee=Math.min(i-1,Math.floor(Math.max(w,M[0],E[0]))),re=Math.max(0,Math.ceil(Math.min(D,M[1],E[1]))),fe=Math.min(r-1,Math.floor(Math.max(D,M[1],E[1])));if(J>ee||re>fe)continue;let xe=j/Z,Se=-W/Z;for(let ye=re;ye<=fe;ye++){let me=((J-w)*j-(ye-D)*B)/Z,Ae=((ye-D)*N-(J-w)*W)/Z;for(let Re=J,Ie=ye*i+J;Re<=ee;Re++,me+=xe,Ae+=Se,Ie++){let ge=1-me-Ae;if(me<-1e-5||Ae<-1e-5||ge<-1e-5)continue;let Ne=ge*F[2]+me*M[2]+Ae*E[2];if(Ne>=a[Ie])continue;if(a[Ie]=Ne,ae===6){if(!p){s[Ie]=4293581510;continue}let Xi=(Re-R)/A,qi=(I-ye)/C,ni=P[0]*Xi+P[4]*qi-P[8],Yi=P[1]*Xi+P[5]*qi-P[9],Zi=P[2]*Xi+P[6]*qi-P[10],To=Math.max(.007,Math.min(.993,.5-Math.atan2(ni,Math.max(Zi,1e-4))*.302+l.offsetRiva.value)),Eo=Math.max(.007,Math.min(.993,l.horizon.value-Math.atan2(Yi,Math.sqrt(ni*ni+Zi*Zi))*.617)),Ji=Pd(p,p.w*To-.5,p.h*(Eo+l.park.value)*.5-.5);s[Ie]=es((Ji&255)*.91+22,(Ji>>8&255)*.91+22,(Ji>>16&255)*.91+20);continue}if(ae===5){s[Ie]=es(pe*255,b*255,S*255);continue}let je=o?1:-1/Ne,Ht=.9,Vt=.84,_t=.78;if(c){let Xi=(ge*F[5]+me*M[5]+Ae*E[5])*je*c.w-.5,qi=(ge*F[6]+me*M[6]+Ae*E[6])*je*c.h-.5,ni=c.p[Math.round(qi)*c.w+Math.round(Xi)],Yi=_2(c,Xi,qi);Ht=Yi/128,Vt=Math.max(0,Yi+(ni>>8&255)-(ni&255))/128,_t=Math.max(0,Yi+(ni>>16&255)-(ni&255))/128}let Gt=255,mi=255,q=255;if((ae>=1&&ae<=4||ae>=10)&&de){let Xi=(ge*F[3]+me*M[3]+Ae*E[3])*je,qi=(ge*F[4]+me*M[4]+Ae*E[4])*je,ni=(te+.009+.982*(1-Math.abs(Xi%2-1)))*.5,Yi=(ne+.009+.982*(1-Math.abs(qi%2-1)))*.5,Zi=t.moving?de.p[Math.floor(Yi*de.h)*de.w+Math.floor(ni*de.w)]:Pd(de,de.w*ni-.5,de.h*Yi-.5);Gt=Zi&255,mi=Zi>>8&255,q=Zi>>16&255,le&&(Gt*=1.11,mi*=1.14,q*=1.2)}let Yt=Gt*pe*Ht,Ci=mi*b*Vt,rt=q*S*_t;Yt>223&&(Yt=223+(Yt-223)/(1+(Yt-223)*.026)),Ci>223&&(Ci=223+(Ci-223)/(1+(Ci-223)*.026)),rt>223&&(rt=223+(rt-223)/(1+(rt-223)*.026));let ds=ae===7?(Re*331^ye*77)%12-5:0;s[Ie]=es(Math.max(0,Yt+ds),Math.max(0,Ci+ds),Math.max(0,rt+ds))}}}}}var oc,m2,g2,v2,Sm,Ed,Am,Tm,Ad,no,x2,hn,lc,cc,hc,ro,uc,Cd,Em,dc,es,pc,fc,Rm=Tt(()=>{wm();_i();oc=new WeakMap,m2=new vt,g2=new xt(.5,.5,1,10),v2=new Qt(.5,9,6),Sm=new Ee,Ed=new Ee,Am=new Ee,Tm=new Ee,Ad=new Fe,no=new Oe,x2=new z(-.69,1.35,.82).normalize(),hn=new z,lc=new Float32Array(64e3),cc=new Float32Array(64e3),hc=new Float32Array(64e3),ro=new Float32Array(64e3),uc=new Float32Array(64e3),Cd=new z(1.31,1.26,.57).normalize(),Em=new z,dc=new z;es=(n,e,t)=>4278190080|Math.min(255,n)|Math.min(255,e)<<8|Math.min(255,t)<<16,pc=(n,e)=>4278190080|(n&16711422)+(e&16711422)>>1,fc=class{constructor(e){this.domElement=e,this.ctx=e.getContext("2d"),this.ratio=1}setPixelRatio(e){this.ratio=e}setSize(e,t){this.width=e,this.height=t,this.domElement.style.width=e+"px",this.domElement.style.height=t+"px"}render(e,t,i=!1){var c;this.moving=i,this.movieStyle=!!t.userData.movie&&!!((c=t.userData.look)!=null&&c.cartoon),this.movie=!!t.userData.movie||!i&&!!t.userData.detailed,this.movie&&(Cd.set(1.31,t.userData.focus===1?.64:1.26,t.userData.focus===1?1.14:.57).normalize(),dc.setFromMatrixColumn(t.matrixWorld,2),Em.copy(dc).add(Cd).normalize());let r=this.movie?i?1280:2850:t.isPerspectiveCamera?i?860:2112:i?1120:2100,s=this.exporting?1:Math.min(this.ratio,r/Math.max(this.width,this.height)),a=Math.round(this.width*s),o=Math.round(this.height*s);(a!==this.w||o!==this.h)&&(this.domElement.width=this.w=a,this.domElement.height=this.h=o,this.im=this.ctx.createImageData(a,o),this.pixels=new Uint32Array(this.im.data.buffer),this.depth=new Float32Array(a*o)),this.pixels.fill(0),this.depth.fill(1/0),Ed.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),e.updateMatrixWorld(!0);let l;e.traverseVisible(h=>{if(h.isMesh){if(h.userData.inside){M2(h,t,this);return}if(h.userData.panorama){this.panorama(Qr(h.material.map),t);return}if(h.material.transparent){l=h;return}if(h.isInstancedMesh){let d=h.geometry;!h.userData.detail&&d.type==="CylinderGeometry"&&(d=g2),!h.userData.detail&&d.type==="SphereGeometry"&&(d=v2),!h.userData.detail&&(d.type==="RoundedBoxGeometry"||d.attributes.position.count>200)&&(d=m2);for(let u=0;u<h.count;u++)h.getMatrixAt(u,Sm),h.getColorAt(u,no),Tm.multiplyMatrices(h.matrixWorld,Sm),this.mesh(d,Tm,no,h.material)}else this.mesh(h.geometry,h.matrixWorld,h.material.color,h.material)}}),l&&this.mesh(l.geometry,l.matrixWorld,l.material.color,l.material),this.movie&&bm(e,t,this,Ed),this.exporting||this.ctx.putImageData(this.im,0,0)}mesh(e,t,i,r){var O,V;let s=e.attributes.position.array,a=e.attributes.normal.array,o=(O=e.index)==null?void 0:O.array,l=this.w,c=this.h,h=this.pixels,d=this.depth,u=Am.multiplyMatrices(Ed,t).elements;if(this.movie&&(s.length>120||this.movieStyle)){e.boundingBox||e.computeBoundingBox();let{min:H,max:G}=e.boundingBox,X=G.x+H.x,$=G.y+H.y,K=G.z+H.z,ae=G.x-H.x,ce=G.y-H.y,te=G.z-H.z,ne=Math.abs(u[0])*ae+Math.abs(u[4])*ce+Math.abs(u[8])*te,le=Math.abs(u[1])*ae+Math.abs(u[5])*ce+Math.abs(u[9])*te;if(Math.abs(u[0]*X+u[4]*$+u[8]*K+2*u[12])>2+ne||Math.abs(u[1]*X+u[5]*$+u[9]*K+2*u[13])>2+le||(this.moving||this.movieStyle)&&ne*l<1.6&&le*c<1.6)return}let p=r.transparent,f=Qr(r.map),g=(V=e.attributes.uv)==null?void 0:V.array;Ad.getNormalMatrix(t);let m=255*qe.fromWorkingColorSpace(no.copy(i),Et).r,v=255*no.g,x=255*no.b,y=this.movie&&!r.transparent,_=r.userData.finish,A=y&&!r.isMeshBasicMaterial,C=_===4||_===2||_===5||_===-2,R=l,I=0,P=c,L=0;for(let H=0,G=0;H<s.length;H+=3,G++){let X=s[H],$=s[H+1],K=s[H+2],ae=(u[0]*X+u[4]*$+u[8]*K+u[12]+1)*l*.5,ce=(1-u[1]*X-u[5]*$-u[9]*K-u[13])*c*.5;if(lc[G]=ae,cc[G]=ce,hc[G]=u[2]*X+u[6]*$+u[10]*K+u[14],A){hn.fromArray(a,H).applyNormalMatrix(Ad),r.side===ai&&hn.dot(dc)<0&&hn.negate();let te=Math.max(0,hn.dot(Cd)),ne=Math.max(0,hn.dot(Em)),le=1-Math.max(0,hn.dot(dc));ro[G]=_===11?.983+.046*hn.y+.198*te+.054*le*le:.626+.166*hn.y+.504*te+.081*le*le;let de=ne*ne,pe=de*de,b=pe*pe;if(this.movieStyle){let S=.771+.082*hn.y+.344*te+.105*le*le,U=te>.64?1.204:te>.16?1.041:.808;ro[G]=.69*S+.31*U}uc[G]=_===11?b*b*3:C?b*b*b*68+le*le*16:b*8}ae<R&&(R=ae),ae>I&&(I=ae),ce<P&&(P=ce),ce>L&&(L=ce)}if(R>=l||I<0||P>=c||L<0)return;let T=o?o.length:s.length/3;for(let H=0;H<T;H+=3){let G=o?o[H]:H,X=o?o[H+1]:H+1,$=o?o[H+2]:H+2,K=lc[G],ae=cc[G],ce=lc[X],te=cc[X],ne=lc[$],le=cc[$],de=ce-K,pe=te-ae,b=ne-K,S=le-ae,U=de*S-pe*b;if(Math.abs(U)<.017||y&&U>0&&r.side!==ai)continue;let F=Math.max(0,Math.ceil(Math.min(K,ce,ne))),M=Math.min(l-1,Math.floor(Math.max(K,ce,ne))),E=Math.max(0,Math.ceil(Math.min(ae,te,le))),w=Math.min(c-1,Math.floor(Math.max(ae,te,le))),D=r.isMeshBasicMaterial?1:.69+.36*Math.max(0,hn.fromArray(a,G*3).applyNormalMatrix(Ad).dot(x2))+.085*hn.y,N=es(D*m,D*v,D*x*.97),W=f;if(f&&y){let Ae=g[X*2]-g[G*2],Re=g[X*2+1]-g[G*2+1],Ie=g[$*2]-g[G*2],ge=g[$*2+1]-g[G*2+1],Ne=Math.abs((Ae*ge-Re*Ie)/U)*f.w*f.h;Ne>2.7&&(W=Cm(f,Math.min(6,Math.round(.5*Math.log2(Ne)))))}let B=A?ro[G]:1,j=ro[X]-B,Z=ro[$]-B,J=uc[G],ee=uc[X]-J,re=uc[$]-J,fe=S/U,xe=-pe/U,Se=hc[G],ye=hc[X]-Se,me=hc[$]-Se;for(let Ae=E;Ae<=w;Ae++){let Re=((F-K)*S-(Ae-ae)*b)/U,Ie=((Ae-ae)*de-(F-K)*pe)/U,ge=Ae*l+F;for(let Ne=F;Ne<=M;Ne++,Re+=fe,Ie+=xe,ge++){if(Re<-1e-5||Ie<-1e-5||Re+Ie>1.00001)continue;let je=Se+Re*ye+Ie*me;if(!(je>=d[ge])){if(y){let Ht=A?B+j*Re+Z*Ie:1,Vt=A?J+ee*Re+re*Ie:0;if(W){let _t=(g[G*2]*(1-Re-Ie)+g[X*2]*Re+g[$*2]*Ie)*W.w,Gt=(1-g[G*2+1]*(1-Re-Ie)-g[X*2+1]*Re-g[$*2+1]*Ie)*W.h,mi=Math.min(W.w-2,Math.max(0,_t)),q=Math.min(W.h-2,Math.max(0,Gt)),Yt=Pd(W,mi,q),Ci=Ht/255;h[ge]=es((Yt&255)*m*Ci+Vt,(Yt>>8&255)*v*Ci+Vt,(Yt>>16&255)*x*Ci+Vt)}else h[ge]=es(Ht*m+Vt,Ht*v+Vt,Ht*x+Vt)}else if(f){let Ht=(g[G*2]*(1-Re-Ie)+g[X*2]*Re+g[$*2]*Ie)*f.w,Vt=(1-g[G*2+1]*(1-Re-Ie)-g[X*2+1]*Re-g[$*2+1]*Ie)*f.h,_t=f.p[Math.min(f.h-1,Math.max(0,Math.floor(Vt)))*f.w+Math.min(f.w-1,Math.max(0,Math.floor(Ht)))];h[ge]=es((_t&255)*m/255,(_t>>8&255)*v/255,(_t>>16&255)*x/255)}else if(p)if(U<0)h[ge]=pc(N,h[ge]);else continue;else h[ge]=N;d[ge]=je}}}}}panorama(e,t){if(!e)return;let i=this.pixels,r=this.w,s=this.h,a=2*Math.tan(t.fov*Math.PI/360)/s,o=t.matrixWorld.elements;for(let l=0;l<s;l++){let c=(s/2-l)*a,h=o[4]*c-o[8]-r/2*a*o[0],d=o[5]*c-o[9]-r/2*a*o[1],u=o[6]*c-o[10]-r/2*a*o[2];for(let p=0,f=l*r;p<r;p++,f++,h+=o[0]*a,d+=o[1]*a,u+=o[2]*a){let g=Math.floor((.5+Math.atan2(h,-u)/(2*Math.PI))*e.w)%e.w,m=Math.min(e.h-1,Math.floor((.5-Math.atan2(d,Math.sqrt(h*h+u*u))/Math.PI)*e.h));i[f]=e.p[m*e.w+g]}}}}});function w2(n){let e=39;for(;;e-=2){let t=0,i=0,r=0;for(let a of n){let o=l=>Math.max(1,Math.ceil(l*e*a.res-1e-5));a.w=o(Math.max(mc(a.p[0],a.p[1]),mc(a.p[3],a.p[2]))),a.h=o(Math.max(mc(a.p[0],a.p[3]),mc(a.p[1],a.p[2])))}let s=n.slice().sort((a,o)=>o.h-a.h||o.w-a.w);for(let a of s)t+a.w+2>1536&&(i+=r,t=r=0),a.x=t+1,a.y=i+1,t+=a.w+2,r=Math.max(r,a.h+2);if(i+r<=1536)break}}function Pm(n){let e=[],t=[],i=[],r=[],s=n.w,a=n.d,o=n.rooms===1?3.25:3.75,l=n.rooms===3?2:1,c=o*l,h=(c+s)/2,d=s-c,u="#eeeae2",p="#ede5d3",f="#292523",g="walnut",m="stone",v="#bf9354",x="#1e1c1b",y="#fffcf6",_="marble",A="glow",C={walnut:[1,"#eeeae8"],oak:[2,"#e4dace"],stone:[3,"#f1ece6"],marble:[4,"#fffdf9"],glow:[5,"#fff0c1"],light:[5,"#fff9e6"],rug:[7,"#c7b499"],linen:[7,p],taupe:[7,"#a58468"],metal:[8,v],mirror:[9,"#929894"]},R="hall";function I(M,E,w=1){let[D,N]=C[E]||[0,E],W=parseInt(N.slice(1),16);e.push({p:M,kind:D,mat:E,zone:R,color:[W>>16,W>>8&255,W&255],res:D===5?0:w})}function P(M,E,w,D,N,W,B,j=1,Z=0){let J=(ee,re,fe)=>[M+D*ee*.5*zi(Z)+W*fe*.5*Pt(Z),E+N*re*.5,w+W*fe*.5*zi(Z)-D*ee*.5*Pt(Z)];for(let ee of[-1,1])I([J(-ee,-1,ee),J(ee,-1,ee),J(ee,1,ee),J(-ee,1,ee)],B,j),I([J(ee,-1,ee),J(ee,-1,-ee),J(ee,1,-ee),J(ee,1,ee)],B,j),I([J(-1,ee,ee),J(1,ee,ee),J(1,ee,-ee),J(-1,ee,-ee)],B,j)}function L(M,E,w,D){r.push([M-w*.5,E-D*.5,M+w*.5,E+D*.5])}function T(M,E,w,D,N,W,B,j=1){P(M,E,w,D,N,W,B,j),E+N*.5>.19&&E-N*.5<1.73&&L(M,w,D,W)}function O(M,E,w,D,N=.2){i.push([M,E,w,D,N])}function V(M,E,w,D,N=18,W=1,B=0,j=.4){let Z=ee=>Math.sign(ee)*Math.abs(ee)**W,J=(ee,re)=>{let[fe,xe,Se=xe,ye=0]=ee,me=ts*2*re/N,Ae=xe*Z(zi(me)),Re=Se*Z(Pt(me))+ye;return[M+Ae*zi(B)+Re*Pt(B),fe,E+Re*zi(B)-Ae*Pt(B)]};for(let ee=0;ee<N;ee++)for(let re=1;re<w.length;re++){let fe=w[re-1],xe=w[re];I([J(fe,ee+1),J(fe,ee),J(xe,ee),J(xe,ee+1)],D,j)}}function H(M,E,w,D,N,W,B=18,j=.35){V(M,w,[[E-N/2,0],[E-N/2,D],[E+N/2,D],[E+N/2,0]],W,B,1,0,j)}function G(M,E,w,D,N,W,B,j=.08,Z=0,J=0){let ee=D/2,re=W/2,fe=E-N/2,xe=E+N/2;j=Math.min(j,re*.75,ee*.75,N*.44);let Se=[[fe,0,0,-J]];for(let ye=0;ye<4;ye++){let me=ye*ts/6;Se.push([fe+j*(1-zi(me)),ee-j+j*Pt(me),re-j+j*Pt(me),-J])}for(let ye=3;ye>=0;ye--){let me=ye*ts/6;Se.push([xe-j*(1-zi(me)),ee-j+j*Pt(me),re-j+j*Pt(me),J])}Se.push([xe+.008,0,0,J]),V(M,w,Se,B,24,.46,Z,.47)}function X(M,E,w,D,N){V(M,w,[[E,.1*D],[E+.11*D,.14*D],[E+.23*D,.112*D],[E+.32*D,.05*D],[E+.37*D,.05*D],[E+.37*D,.035*D],[E+.33*D,.035*D]],N)}function $(M,E,w,D=0){V(M,E,[[D,.17*w],[D+.44*w,.245*w],[D+.47*w,.223*w],[D+.445*w,.19*w],[D+.445*w,0]],m,22);for(let N=0;N<22;N++){let W=N*2.39996,B=(.17+.28*Math.abs(Pt(N*5.2)))*w,j=(.79+.86*(N/22))*w,Z=.1+.19*(N%3)/2,J=(re,fe=0,xe=0)=>{let Se=B*(re*1.14-.09+.055*Pt(re*3.4)),ye=.047*w*Pt(W*6+re*3)*re;return[M+Se*zi(W)+Pt(W)*(fe+ye),D+.448*w+(1-(1-re)**1.37)*(j-.448*w)-w*Z*re**6+xe,E+Se*Pt(W)-zi(W)*(fe+ye)]},ee=["#5f7834","#869048","#57713b","#657f47"][N%4];I([J(0,-.004),J(0,.004),J(.55,.006),J(.55,-.006)],"#5c6e2d",.13);for(let re of[-1,1]){let fe=xe=>{let Se=.42+.58*xe/7,ye=Math.sin(xe*ts/7);return[J(Se,0,.022*w*ye),J(Se,re*w*ye**.77*(.041+.01*(N%3)),.008*Pt(N+Se*4)*ye*w)]};for(let xe=0;xe<7;xe++){let[Se,ye]=fe(xe),[me,Ae]=fe(xe+1);I([Se,ye,Ae,me],re===1?ee:"#537034",.22)}}}}let K=(M,E,w,D,N,W,B=-.095)=>t.push({name:M,icon:E,x:w,z:D,yaw:Math.atan2(N-w,D-W),pitch:B}),ae=d<5;K("\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","Sofa",h-(ae?.32:.59),3.07,h+.08,6.45,-.17),K("\u041A\u0443\u0445\u043D\u044F","CookingPot",s-1.6,3.8,s-1.62,.33,-.148);for(let M=0;M<l;M++)K(M?"\u0414\u0435\u0442\u0441\u043A\u0430\u044F":"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",M?"House":"BedDouble",M*o+o-.76,6.74,M*o+o*.44,3.2,-.12);K("\u0412\u0430\u043D\u043D\u0430\u044F","Bath",2.3,1.08,.2,1.4,-.075),K("\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F","DoorOpen",s-3.18,1.06,2.4,1.55,-.06);let ce=3.2;I([[0,0,a],[s,0,a],[s,0,0],[0,0,0]],"oak",1.45),I([[0,ce,0],[s,ce,0],[s,ce,a],[0,ce,a]],"#fffdfa"),I([[0,0,0],[s,0,0],[s,ce,0],[0,ce,0]],u),I([[0,0,a],[0,0,0],[0,ce,0],[0,ce,a]],u),I([[s,0,0],[s,0,a],[s,ce,a],[s,ce,0]],u);let te=s-3.19;P(te,1.38,.021,1.14,2.76,.04,f),P(te,1.36,.052,1.1,2.72,.026,g),P(te+.41,1.05,.1,.045,.58,.07,"metal",.26);for(let[M,E]of[[2.74,te-.66],[te+.66,s]])if(E-M>.54&&M<te){let w=E-M,D=Math.ceil(w/.62);T((M+E)/2,1.53,.331,w,3.06,.62,f,.24);for(let N=0;N<D;N++){let W=M+(N+.5)*w/D;P(W,1.54,.663,w/D-.01,3.03,.04,N%4===0?"mirror":g,.75),P(W+.15,1.27,.7,.014,1.22,.045,"metal",.25)}P((M+E)/2,3.07,.59,w,.012,.045,A),O((M+E)/2,3.08,.74,.3,.5)}for(let M of[-1,1]){let E=M>0?s-.022:.022;P(E,.056,a/2,.044,.112,a,u,.6),P(E,.13,a/2,.026,.012,a,f,.21)}P(s*.5,.11,a-.045,s,.22,.11,x),P(s*.5,3.09,a-.051,s,.23,.15,x);let ne=[0,...Array.from({length:l},(M,E)=>(E+1)*o),s];for(let M=1;M<ne.length;M++){let E=ne[M-1],w=ne[M],D=w-E,N=Math.max(2,Math.round(D/1.53));for(let W=0;W<=N;W++){let B=E+W*D/N;P(B,1.6,a-.052,.075,3.2,.149,x,.52),P(B,1.6,a-.131,.051,3.2,.018,"#524233",.39)}P(E+D/2,.027,a-.27,D,.054,.21,"#5d4e44",.4);for(let W=0;W<D*16;W++)P(E+.02+W*.062,.059,a-.27,.02,.02,.179,"#9b8c7c",.06);P(E+D/2,3.105,a-.23,D,.19,.46,u),P(E+D/2,3.005,a-.39,D,.008,.03,A);for(let W of[-1,1]){let B=W<0?E+.08:w-.08;for(let j=0;j<27;j++){let Z=(J,ee)=>[B-W*J*.023*(1+.085*(1-ee/3)),ee,a-.27+.109*Pt(J*.87)];I([Z(j,.023),Z(j+1,.023),Z(j+1,3.032),Z(j,3.032)],"linen",.55)}}}R="kitchen";let le=s-1.42;T(le,.46,.39,2.8,.9,.76,g);for(let M=0;M<5;M++)for(let E=0;E<2;E++)P(s-2.53+M*.56,.27+E*.404,.79,.55,.39,.043,g,.71);P(le,.94,.421,2.83,.1,.84,_),P(le,1.46,.092,2.84,.96,.16,_);for(let M=0;M<5;M++)P(s-2.53+M*.56,2.51,.272,.551,1.38,.5,g);P(le,1.821,.435,2.71,.016,.045,A);for(let M of[-.89,0,.89])O(le+M,1.73,.42,.29,.26);P(le-.62,.998,.449,.66,.014,.457,f),P(le+.51,.998,.449,.77,.013,.44,x);for(let M of[-1,1])for(let E of[-1,1])H(le+.51+M*.18,1.008,.449+E*.096,.083,.01,"#565552",14),H(le+.51+M*.18,1.015,.449+E*.096,.076,.01,x,14);H(le-.66,1.17,.23,.016,.38,"metal"),P(le-.66,1.35,.344,.032,.036,.26,"metal"),H(le-.66,1.316,.46,.016,.085,"metal"),T(s-.387,1.585,1.45,.76,3.17,1.34,f,.4);for(let M=0;M<2;M++){let E=1.115+M*.666;P(s-.79,1.6,E,.055,3.085,.652,g),M===1&&(P(s-.822,1.183,E,.031,.66,.6,x,.4),P(s-.84,1.145,E,.032,.452,.49,"#3b3b38",.39),P(s-.89,1.39,E,.073,.028,.54,"metal",.31))}let de=s-(ae?1.38:1.75),pe=ae?1.51:2.08;T(de,.49,2.38,pe-.19,.94,.76,g);for(let M=-1;M<=1;M+=2)P(de+M*(pe-.105)/2,.51,2.38,.102,1,.97,_);P(de,1.024,2.38,pe,.1,.985,_,1.08);for(let M of[-1,1]){let E=de+M*pe*.264;H(E,2.73,2.38,.008,.956,x,8),V(E,2.38,[[2.1,.171],[2.12,.177],[2.24,.099],[2.26,.04],[2.29,.032]],"metal",22),H(E,2.1,2.38,.166,.012,"light"),O(E,2.04,2.38,.29,.25)}X(de+.37,1.076,2.41,.84,"#84634d"),H(de-.18,1.095,2.46,.182,.04,g),R="bath";let b=2.63;T(b,1.6,.256,.139,3.2,.51,m),T(b,1.6,2.068,.139,3.2,1.041,m),P(b,2.98,1.025,.139,.44,1.055,m),P(1.29,.021,1.27,2.57,.042,2.53,m);for(let M=0;M<3;M++)P(.014,1.6,.43+M*.844,.028,3.2,.839,m),P(.43+M*.844,1.6,.018,.839,3.2,.036,m);P(1.29,1.6,2.484,2.57,3.2,.032,_),T(.61,.65,2.14,1.09,.49,.59,g),P(.61,.92,2.14,1.14,.095,.64,_),G(.61,1.015,2.12,.77,.135,.411,y,.055),P(.61,1.09,2.123,.526,.005,.264,"#d4cfc5"),H(.61,1.116,2.38,.014,.31,"metal"),P(.61,1.264,2.3,.034,.035,.18,"metal"),P(.61,1.994,2.436,1.04,1.44,.044,A),P(.61,1.994,2.401,.981,1.38,.029,"mirror"),O(.64,2.23,2.24,.95,.5),T(.6,.089,.72,1.14,.111,1.306,_),P(.5,1.454,.073,.027,2.27,.066,"metal"),P(.5,2.58,.35,.035,.04,.68,"metal"),H(.5,2.549,.67,.242,.043,"metal",26),P(.51,1.08,.177,.34,.049,.097,"metal");for(let M of[.058,1.36])P(1.181,1.4,M,.026,2.74,.026,"metal");P(1.181,2.76,.71,.026,.026,1.35,"metal"),P(1.181,.16,.71,.026,.026,1.35,"metal"),T(1.9,.27,.39,.44,.47,.51,y),G(1.9,.49,.524,.489,.108,.697,y,.052),P(1.9,1.07,.053,.29,.16,.03,"metal"),O(1.16,2.93,1.25,2.12,.48),R="bed";for(let M=0;M<l;M++){let E=M*o,w=E+o*.44,D=2.59,N=M?"#b7b7a5":"taupe";T(E+(o-1.05)/2,1.6,D,o-1.05,3.2,.158,u),T(E+o,1.6,5.195,.145,3.2,5.22,u),P(E+o-.536,2.964,D,1.072,.472,.158,u),P(E+o-.533,2.72,D,.913,.05,.226,g);for(let B of[o-1.05,o-.098])P(E+B,1.359,D,.055,2.721,.219,g);for(let B=0;B<4;B++)P(E+.333+B*(o-1.04)/4,1.586,D+.11,(o-1.04)/4-.01,3.172,.081,g);P(w,1.111,2.842,2.16,1.65,.18,N);for(let B=0;B<5;B++)P(w-.933+B*.469,3.081,2.948,.464,.16,.159,u);P(w,3.004,2.982,2.368,.026,.022,A),P(w,.013,4.813,2.7,.026,3.64,"rug",1.13);let W=M?1.44:1.834;L(w,4.11,W,2.37),G(w,.249,4.11,W,.42,2.305,"taupe",.13),G(w,.535,4.096,W,.246,2.232,"linen",.12),G(w,.611,4.48,W+.13,.275,1.68,"linen",.135),G(w,.737,4.89,W+.14,.077,.59,N,.03);for(let B of[-1,1]){G(w+B*.43,.757,3.335,.78,.28,.54,"linen",.13,B*.08),G(w+B*.32,.824,3.62,.54,.371,.181,N,.08,B*.13,.09);let j=w+B*(W/2+.299);H(j,.318,3.18,.221,.564,g,21),H(j,.61,3.18,.242,.03,m,21),H(j,2.255,3.173,.009,1.993,f,7),H(j,1.229,3.173,.104,.176,"metal"),H(j,1.113,3.173,.091,.092,"light"),O(j,1.045,3.17,.32,.128),O(j,2.88,3.067,.36,.33)}T(E+.34,1.6,5.76,.53,3.2,2.42,g,.62);for(let B=0;B<4;B++)P(E+.631,1.6,4.859+B*.601,.034,3.15,.59,B===2?"mirror":g),P(E+.668,1.36,5.07+B*.601,.033,1.24,.022,"metal");$(E+.894,7.199,.825),O(E+o*.56,2.9,5.095,1.56,.86)}R="lounge";let S=5.56;for(let M=0;M<15;M++){let E=3.151+M*.063;P(c+.134,1.585,E,.107,3.17,.048,g,.37)}P(c+.118,1.57,5.548,.085,3.11,2.961,m),P(c+.206,2.826,5.48,.06,.025,2.7,"metal"),P(c+.224,2.806,5.48,.05,.013,2.63,A);for(let M of[4.67,5.46,6.26])O(c+.361,2.694,M,.26,.226);P(h,.014,S+.01,d-1.625,.028,3.27,"rug",1.24);let U=c+.946;L(U,S,1.157,2.67),G(U,.249,S,1.126,.396,2.736,"linen",.127),G(U-.476,.56,S,.318,.751,2.807,"linen",.145);for(let M=0;M<3;M++)G(U+.079,.436,S+(M-1)*.86,.94,.265,.846,"linen",.117);for(let M of[-1,1])G(U,.5,S+M*1.334,1.162,.597,.219,"linen",.092),G(U-.17,.78,S+M*.898,.527,.555,.244,M>0?"taupe":"#a0927d",.114,ts/2+M*.235,.063);let F=h+.079;L(F,S,1.18,1.153),R="table",V(F,S,[[.035,.407],[.063,.437],[.289,.37],[.329,.584],[.441,.603],[.469,.561],[.469,0]],m,34,1,0,.79),R="lounge",P(F+.176,.497,S+.096,.284,.053,.394,g,.49,-.164),P(F+.176,.542,S+.096,.252,.038,.34,"#f0e2d0",.49,.082),X(F-.187,.467,S-.174,.91,f),H(F-.108,.525,S+.263,.078,.115,v);for(let M=0;M<6;M++)P(s-.139,1.59,3.356+M*.657,.226,3.18,.649,g);P(s-.293,1.575,5.37,.093,3.13,2.611,_,1.35),P(s-.384,1.572,5.41,.097,1.042,1.855,x),P(s-.437,1.572,5.41,.015,.985,1.79,"#282727"),T(s-.461,.406,5.394,.46,.34,3.353,g),P(s-.461,.596,5.394,.533,.065,3.386,m);for(let M=0;M<6;M++)P(s-.71,.404,4.008+M*.555,.04,.332,.548,g,.45);P(s-.558,.231,5.394,.041,.018,3.32,A);for(let M=0;M<5;M++){let E=.61+.503*M;P(s-.428,E,3.711,.358,.051,.618,g),P(s-.516,E-.033,3.71,.036,.02,.56,A),O(s-.54,E-.109,3.71,.072,.11),M%2===1&&X(s-.449,E+.026,3.72,.89,m)}for(let M of[4.26,5.41,6.48])O(s-.694,.184,M,.127,.35),O(s-.69,2.932,M,.53,.42);$(s-.936,6.995,1.27),L(s-.934,6.99,.613,.613),R="lamp";for(let M=0;M<3;M++){let E=ts*.667*M;H(h+.447*zi(E),2.856,S+.447*Pt(E),.006,.723,f,7)}for(let M=0;M<51;M++){let E=2*ts*M/51,w=.701;P(h+w*Pt(E),2.495,S+w*zi(E),.091,.056,.031,"metal",0,E),P(h+w*Pt(E),2.466,S+w*zi(E),.089,.015,.029,"light",0,E)}R="ceiling",O(h,2.37,S,1.29,.68);for(let M=0;M<2;M++){let E=M?s-.85:c+.957;P(E,3.187,4.572,.048,.025,4.824,f,.35);for(let w=0;w<5;w++){let D=2.812+w*.969;H(E,3.138,D,.043,.089,x,8,.09),H(E,3.092,D,.034,.012,"light",8)}}for(let M=3.33;M<=s-3.107;M+=1.55)H(M,3.181,1.41,.079,.034,f,12),H(M,3.152,1.41,.06,.023,"light",12),O(M,2.945,1.41,.97,.35);return O(le,2.937,1.236,1.261,.52),O(h,2.936,3.509,.86,.75),w2(e),{faces:e,lights:i,blocks:r,stops:t,W:s,D:a,X:c,B:o,count:l}}var ts,zi,Pt,b2,mc,Lm=Tt(()=>{ts=Math.PI,zi=Math.cos,Pt=Math.sin,b2=(n,e)=>n.map((t,i)=>t-e[i]),mc=(n,e)=>Math.hypot(...b2(n,e))});function S2(n){return Ld.has(n.w)||Ld.set(n.w,Pm(n)),Ld.get(n.w)}function C2(n,e){let[t,i,r]=n.p[0],s=n.zone==="lounge",a=n.zone==="bed";return n.zone==="bath"&&n.mat==="stone"&&n.p.every(o=>o[2]<.05)&&e.trim%2?[4,hi(e.door)]:n.zone==="bath"&&n.mat==="walnut"?[13,hi(e.accent)]:n.zone==="kitchen"&&n.mat==="#84634d"?[13,hi(e.deep)]:n.zone==="lounge"&&n.mat==="#292523"?[13,hi(e.deep)]:n.mat==="linen"?[s?10:11,hi(s?e.sofa:a?"#fffaf6":e.tintCurtain)]:n.mat==="taupe"||n.mat==="#b7b7a5"||n.mat==="#a0927d"?[11,hi(n.mat==="taupe"?e.accent:e.deep)]:n.mat==="rug"?[12,hi(e.rug)]:n.mat==="#eeeae2"?[13,hi(e.plaster)]:n.mat==="walnut"?n.zone==="kitchen"&&e.trim%3===2&&i>1.55?[13,hi(e.wallPanel)]:(a&&r<2.77||s&&r<4.2)&&e.trim%3===1?[13,hi(e.wallPanel)]:[1,hi(e.door)]:n.mat==="metal"||n.mat==="#bf9354"?[8,hi(e.metal)]:n.kind===5?[5,hi(e.light)]:n.mat==="stone"&&n.zone==="table"&&e.trim%2?[4,n.color]:n.mat==="stone"&&s&&i>1.2&&e.trim===2?[4,n.color]:[n.kind,n.color]}function R2(n,e,t){let{X:i,W:r,B:s,count:a}=n;function o(c,h,d,u,p,f,g){if(!c)return;let m=Math.abs(c.p[0][0]-c.p[1][0])<.001?2:0;function v(x,y,_,A,C){let R=h-x*.5,I=d-y*.5,P=[0,1,2,3].map(O=>m?[i+_,I+vc[O]*y,R+gc[O]*x]:[R+gc[O]*x,I+vc[O]*y,_]),L=(O,V,H,G,X)=>V+.5+(O-H)*(G-1)/X,T=P.map(O=>[L(O[m],c.x,c.p[0][m],c.w,c.p[1][m]-c.p[0][m]),L(O[1],c.y,c.p[0][1],c.h,c.p[3][1]-c.p[0][1])]);t.push({kind:A,color:hi(C),p:P,atlas:T,decor:!0})}v(u+.07,p+.07,g,0,"#342b24"),v(u+.048,p+.048,g+.005,8,e.metal),v(u,p,g+.012,14+f,"#ffffff")}let l=n.faces.find(c=>c.zone==="lounge"&&c.mat==="stone"&&c.p.every(h=>Math.abs(h[0]-i-.1605)<.001)&&c.h>5);o(l,5.55,1.9,1.37,1.37,e.art,.174);for(let c=0;c<a;c++){let h=n.faces.find(d=>d.zone==="bed"&&d.mat==="#eeeae2"&&d.p.every(u=>Math.abs(u[2]-2.669)<.001)&&d.w>10&&d.p[0][0]>=c*s-.01&&d.p[0][0]<c*s+.01);o(h,c*s+s*.44,2.405,.78,.78,(e.art+1+c)%4,2.806)}}function P2(n,e,t){var g;let i=[],r=[],s=[],a=[],o=[],l=[],c=[],h=new z,d=new z,u=new z,p=n.faces.slice();e||R2(n,t,p),e||p.push({p:[[-.2,-.4,8.06],[n.W+.2,-.4,8.06],[n.W+.2,3.8,8.06],[-.2,3.8,8.06]],x:1,y:1,w:1,h:1,kind:6,color:[255,255,255]});for(let m of p){let v=m.p;if(e&&Math.min(...v.map(I=>I[1]))>1.72)continue;d.fromArray(v[2]).sub(u.fromArray(v[0])).cross(h.fromArray(v[3]).sub(u.fromArray(v[1]))).normalize();let x=Math.abs(d.y)>.68,y=Math.abs(d.x)>.68,_=i.length/3,[A,C]=C2(m,t),R=(n.W+n.X)/2;for(let I=0;I<4;I++){let[P,L,T]=v[I];if(m.zone==="lamp"){let $=P-R,K=T-5.56,ae=t.trim,ce=Math.atan2($,K),te=ae===3?1/Math.pow(Math.pow(Math.cos(ce),8)+Math.pow(Math.sin(ce),8),.125):1;P=R+$*te*[1,1.42,.82,1,.95,1.23,.85][ae],T=5.56+K*te*[1,.68,1.26,.94,.95,.94,1.11][ae],L+=Math.min(1,(3.22-L)/.66)*[0,0,.24*$,0,.15*Math.sin(3*ce),.175*Math.sin(2*ce),.31*K][ae]}if(m.zone==="table"){let $=P-R-.079,K=T-5.56,ae=t.trim%3,ce=ae===2?Math.hypot($,K)/Math.max(1e-4,Math.pow($**6+K**6,1/6)):1;P=R+.079+$*(ae===1?.83:1)*ce,T=5.56+K*(ae===1?1.18:1)*ce}i.push(P,e?Math.min(1.72,L):L,T),l.push(d.x,d.y,d.z);let O=y?T:P,V=x?T:3.2-L,H=[1,1.62,2.65,2.25,2.1,1,1,1,1,1,.43,.32,.82,1.15][A]||1,G=A===1?3.2:H;m.decor?r.push(gc[I],1-vc[I]):A===2&&t.trim%2?r.push(V/H,O/G):r.push(O/H+t.phase,V/G);let X=((g=m.atlas)==null?void 0:g[I])||[m.x+.5+gc[I]*(m.w-1),m.y+.5+vc[I]*(m.h-1)];s.push(X[0]/1536,X[1]/1536),a.push(A),o.push(...C.map($=>$/255))}for(let I of A2)c.push(_+I)}let f=new et;for(let[m,v,x]of[["position",i,3],["normal",l,3],["uv",r,2],["atlas",s,2],["tint",o,3],["kind",a,1]])f.setAttribute(m,new Ce(v,x));return f.setIndex(c),f}function Um(n,e,t,i=!1){let r={...e.design||Wl(e.num),phase:(e.num||1)*.317%1};r.tintCurtain=r.trim%2?"#e4d7c5":"#fffefa";let s=S2(e),a={finishMap:t(r.map),fabricMap:t("cloth"),artMap:t("artworks"),landscapeMap:t("parkview"),lightMapRiva:t("light"+(e.i===2?0:e.i))},o={};for(let[y,_]of Object.entries(a))_.colorSpace=mn,_.generateMipmaps=y!=="lightMapRiva",_.minFilter=_.generateMipmaps?Li:$t,_.anisotropy=_.generateMipmaps?4:1,o[y]={value:_};let l={hasFabric:"fabricMap",hasArt:"artMap",hasLandscape:"landscapeMap",hasSurface:"finishMap",hasLight:"lightMapRiva"};for(let y in l)o[y]={value:0};o.park={value:e.i>=2?1:0},o.horizon={value:.519+(e.f-7)*.01},o.offsetRiva={value:(e.i<2?.132:.061)+(e.b-2)*.034};let c=new Ii({uniforms:o,side:ai,vertexShader:T2,fragmentShader:E2}),h=new lt(P2(s,i,r),c);h.userData.local=!0,h.userData.inside=!0,h.onBeforeRender=()=>{var y;for(let _ in l)o[_].value=(y=a[l[_]].image)!=null&&y.width?1:0},i&&h.position.set(-e.w*.5,0,-e.d*.5),n.add(h);let d=(s.X+s.W)/2,u=(s.W-s.X)/6.65,[p,f]=[[-1.42,-.8],[.98,-.21],[-.7,.73],[.7,-.91]][r.index],g=d+p*u,m=3.14+.04*(r.trim%3),v=Math.atan2((f-p)*u+(r.tone-2.5)*.11,m-5.94),x=s.stops.slice();return x[0]={...x[0],x:g,z:m,yaw:v,pitch:-.132},e.rooms===3&&(x[3]={...x[3],x:s.B+1.1,yaw:.22,pitch:-.18}),{...s,stops:x}}function aa(n,e,t,i=.168){return e>i&&t>i&&e<n.W-i&&t<n.D-i-.12&&!n.blocks.some(([r,s,a,o])=>e>r-i&&e<a+i&&t>s-i&&t<o+i)}function Id(n,e,t){let i=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)*28);for(let r=1;r<=i;r++)if(!aa(n,Dm(e.x,t.x,r/i),Dm(e.z,t.z,r/i)))return!1;return!0}function Nm(n,e,t){if(Id(n,e,t))return[t];let i=9,r=Math.ceil(n.W*i),s=Math.ceil(n.D*i),a=new Int32Array(r*s);a.fill(-1);let o=Math.round(e.z*i)*r+Math.round(e.x*i);a[o]=o;let l=[o],c=h=>({x:h%r/i,z:Math.floor(h/r)/i});for(let h=0;h<l.length;h++){let d=l[h],u=c(d);if(Math.hypot(u.x-t.x,u.z-t.z)<.18&&Id(n,u,t)){let p=[t],f=d;for(;f!==o;)p.push(c(f)),f=a[f];let g=e,m=[];for(;p.length;){let v=p.findIndex(x=>Id(n,g,x));if(v<0)return[];g=p[v],m.push(g),p.length=v}return m}for(let p of[1,-1,r,-r]){let f=d+p;if(a[f]!==-1)continue;let g=c(f);aa(n,g.x,g.z,.175)&&(a[f]=d,l.push(f))}}return[]}var Ld,T2,E2,A2,gc,vc,hi,Dm,Om=Tt(()=>{_i();Lm();jl();Ld=new Map;T2=`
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
  }`,E2=`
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
  }`,A2=[0,1,2,0,2,3],gc=[0,1,1,0],vc=[0,0,1,1],hi=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));Dm=(n,e,t)=>n+(e-n)*t});var Vm={};y0(Vm,{Stage:()=>Od});function Nd(n,e,t=!1){var s;let i=t?"linear-"+n:n;if(Ud.has(i)){let a=Ud.get(i);return(s=a.image)!=null&&s.complete||a.userData.listeners.push(e),a}let r=new Ll().load("./"+n+".webp",a=>{for(let o of a.userData.listeners)o();a.userData.listeners.length=0});return r.colorSpace=t?mn:Et,r.anisotropy=t?1:8,r.userData.listeners=[e],Ud.set(i,r),r}function zm(n){n.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.userData.disposeTexture&&e.material.map.dispose(),e.userData.local&&(e.geometry.dispose(),e.material.dispose())}),n.removeFromParent()}function Bm(n,e){n.traverse(t=>{var s;if(!t.userData.local||!((s=t.material)!=null&&s.map)||t.castShadow||!t.material.isMeshBasicMaterial)return;let i=t.material;if(t.rotation.x>-.1||t.position.y<-.12&&i.map!==e)return;let r=new _n({map:i.map,color:i.color,roughness:.96,side:ai});i.map===e&&(r.bumpMap=e,r.bumpScale=.003),t.material=r,t.receiveShadow=!0,i.dispose()})}function L2(n,e,t){if(e===1){pt(n,t,[.516,.514,.473,.468],0,.437,0,21.94,14.38,1,1,"#abb8aa");return}let i=512,r=new Uint8Array(i*i*4),s=e+12;for(let l=0;l<i*i;l++){s=Math.imul(s,1664525)+1013904223>>>0;let c=242+(s>>>28)-(l%128===0?8:0);for(let h=0;h<3;h++)r[l*4+h]=Math.min(255,c);r[l*4+3]=255}let a=new Gr(r,i,i);a.colorSpace=Et,a.generateMipmaps=!0,a.minFilter=Li,a.magFilter=$t,a.needsUpdate=!0;let o=(l,c,h,d,u)=>{pt(n,a,[0,0,1,1],l,c,0,h,d,2,2,u),n.children.at(-1).userData.disposeTexture=!0};if(e===2){o(0,.422,21.94,14.38,"#ca704b");for(let l of[-1,1])o(7.9*l,.441,4.32,4.26,"#43626c")}else o(0,.424,21.94,14.38,"#5699a7"),o(0,.444,18,9,"#eb976b")}function I2(n){n.traverse(e=>{let t=e.material;!(t!=null&&t.isMeshStandardMaterial)||t.onBeforeCompile===Hm||(t.onBeforeCompile=Hm,t.needsUpdate=!0)})}function Hm(n){n.fragmentShader=n.fragmentShader.replace("#include <fog_fragment>",["#ifdef USE_FOG"," vec3 keyDir = mat3(viewMatrix)*normalize(vec3(1.31,1.26,.57));"," float lightCos = max(0.,dot(normal,keyDir));"," float cell = .81 + .228*smoothstep(.12,.2,lightCos) + .16*smoothstep(.6,.68,lightCos);"," float rim = pow(1.-clamp(normal.z,0.,1.),3.);"," vec3 pigment = gl_FragColor.rgb;"," vec3 tint = mix(vec3(.021,.036,.076),vec3(.029,.02,.014),lightCos);"," vec3 line = mix(vec3(1.),vec3(.68,.72,.84),smoothstep(.59,.955,rim));"," pigment = mix(vec3(dot(pigment,vec3(.28,.54,.18))),pigment,1.075);"," gl_FragColor.rgb = clamp((pigment * (.66+.35*cell) + tint)*line,0.,1.);","#endif","#include <fog_fragment>"].join(`
`))}var di,ui,so,j_,km,Dd,wi,Yn,Fm,xc,Ud,Od,Gm=Tt(()=>{ic();bd();mm();wd();mr();_i();Xa();mr();Rm();Om();di=(n,e,t)=>Math.max(e,Math.min(t,n)),ui=(n,e,t)=>n+(e-n)*t,so=z,j_=new Ee,km=new so,Dd=new so,wi=(n,e,t)=>di((n-e)/(t-e),0,1),Yn=n=>n*n*(3-2*n),Fm=n=>1-(1-n)**3,xc=new he,Ud=new Map;Od=class{constructor(e,t){this.el=e,this.events=t;let i=document.createElement("canvas");i.ariaLabel="\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0441\u043E \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.",i.tabIndex=0;try{let s=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)throw Error();let a=new yl({canvas:i,context:s,alpha:!0,antialias:!0});a.shadowMap.enabled=!0,a.shadowMap.type=gf,this.renderer=a}catch{this.renderer=new fc(document.createElement("canvas"))}let r=this.renderer.domElement;r.tabIndex=0,r.setAttribute("aria-label",i.ariaLabel),this.el.replaceChildren(r),this.world=new Ml,this.ortho=new dr(-1,1,1,-1,.1,900),this.eye=new Kt(73,1,.05,1100),this.key=new Ba("#fff0d6",2.24),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.normalBias=.018,this.key.shadow.bias=-15e-5,this.key.shadow.radius=3,this.fill=new Ba("#ffe3bc",.85),this.fill.position.set(1,.5,-1),this.hemi=new Dl("#fffdf3","#ecc4a9",1.68),this.world.add(this.hemi,this.key,this.key.target,this.fill),this.ray=new Ul,this.pointers=new Map,this.keys=new Set,this.path=[],this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.tick=this.tick.bind(this),this.bind()}hide(){var e;(e=this.clip)==null||e.destroy(),this.clip=null,this.el.classList.remove("preparingFilm","preparingPark"),this.deferClip=!1,this.film=null,this.time=0,this.paused=!1,this.inspecting=!1,this.waitImages=null,this.world.fog=null,this.shown=!1,this.pointers.clear(),this.drag=null,this.stopWalk(),this.flat=null,this.lastFrame=0,this.el.classList.remove("dragging"),cancelAnimationFrame(this.raf),this.raf=0,this.el.style.opacity="",this.root&&(zm(this.root),this.root=null)}show(e){var I,P;let t=this.mode,i=null;if(this.shown&&!this.reduced&&t==="tower"&&e.view==="floor"&&this.model){let L=e.f-1,T=this.model.levels.filter((O,V)=>V!==L);for(let O of T)O.removeFromParent(),O.userData.dy=O.position.y-L*Ze;i={rows:T,pitch:this.pitch,yaw:this.yaw,y:this.model.h*.5-L*Ze,span:this.ortho.top-this.ortho.bottom}}this.hide(),this.shown=!0,this.opts=e,this.slice=i;let{view:r,b:s,place:a,f:o,home:l,anchor:c,play:h,room:d,phase:u,deck:p,zone:f}=e,m=t===r&&(r==="build"||r==="estate"&&a===1&&this.lastPlace===1)?[this.aimYaw,this.aimPitch,this.mag]:null;this.lastPlace=a,this.closed=!1,this.cover=0,this.pieces=[],this.mode=r,this.select=0,this.hits=[],this.items=[],this.anchor=c,this.root=we(this.world),this.model=null,this.duration=0,this.camera=this.ortho,this.ortho.userData.movie=r==="film";let v=()=>this.draw();this.el.style.cursor="grab",this.renderer.domElement.setAttribute("aria-label","\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.");let x=L=>Nd(L,v),y=r==="build"||r==="estate"&&a===0?{atlas:x("siteatlas"),builder:L=>new ft(L,x("workshop")),park:(L,T,O,V)=>nc(L,T,O,V,x("workshop"),0,x("mortar"))}:null,_=["estate","build","film"].includes(r)?x("avenue"):null,A=["estate","tower","build","sports","film"].includes(r)?x("facades"):null,C=["estate","tower","floor","build","film"].includes(r)?x("material"):null;if(this.eye.near=.045,this.renderer.shadowMap&&(this.renderer.shadowMap.enabled=!0),r==="film"){let L=x("siteatlas"),T=x("workshop"),O={skin:x("portraiture"),cloth:x("workwear"),rock:x("mortar")},V=[L,T,...Object.values(O)];e.time>=6.56&&V.push(C,A,_),this.waitImages=V,this.loadedBy=performance.now()+6500;let H;this.film=(G,X)=>(H||(H=um(this.root,L,_,C,A,T,O),this.renderer.isWebGLRenderer&&(Bm(this.root,L),I2(this.root))),H(G,X)),this.light(88,0,15,0),this.key.intensity=2.81,this.hemi.intensity=1.58,this.hemi.color.set(14477823),this.hemi.groundColor.set(13015925),this.fill.intensity=.59,this.time=e.time||0,this.paused=!1,this.reference=0,this.maxTime=na,this.quality=1,this.smoothing=0,this.refresh=17,this.changed=0,this.el.style.cursor="auto",this.renderer.domElement.setAttribute("aria-label","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park \u0432 3D"),this.deferClip=!!e.inspect,this.deferClip||(this.clip=rc(this)),this.clip||this.el.classList.add(e.time>=6.56?"preparingPark":"preparingFilm")}else if(r==="sports"){let L=we(this.root,0,-Ze*2,0);Ya(L,{levels:2,n:e.court},A,!1),L2(this.root,e.court,x("siteatlas")),this.light(22,0,0,0),this.duration=760}else if(r==="build")this.pieces=Yf(this.root,u,_,C,A,y),this.light(88,0,13,1),this.duration=1050;else if(r==="estate"){if(Za(this.root,_,a,C,A,p,y),a===1&&(this.aimX=this.shift=Ys[f-1]||0,this.nearZone=this.targetZone=f?1:0,Ys.forEach((L,T)=>this.hit(T+1,L,1,0,31,3,44))),a===-1){for(let L of bt)this.hit(L.n,L.x,4.6+L.levels*Ze*.5,L.z,24,L.levels*Ze,18);this.hit(4,26,2,20,19,5,11),this.hit(5,47,1.7,17,8,3.8,11)}this.light(70,0,14,2),this.duration=820}else if(r==="tower"){this.model=Xf(this.root,s,A,C);let L=this.model.h;for(let T=0;T<this.model.levels.length;T++)this.hit(T+1,0,(T+.5)*Ze,0,24,Ze,18.3);this.light(36,0,L/2,0),h&&(this.duration=3400)}else if(r==="floor"){if(i)for(let L of i.rows)this.root.add(L);this.items=jf(this.root,s,o,C,x),pr.forEach((L,T)=>this.hit(T+1,L.x,.59,L.z,L.w,1.64,L.d)),this.light(19,0,0,0),this.duration=i?1120:520}else if(r==="home"||r==="walk"){let L=r==="walk";this.flat=Um(this.root,l,T=>Nd(T,v,!0),!L),this.stop=L?d:0,L&&(this.camera=this.eye,(P=(I=this.events).rooms)==null||P.call(I,this.flat.stops)),this.duration=L?380:720}else if(r==="tour"){this.camera=this.eye;let L=Nd(d?"bed":"living",v),T=new Qt(500,64,40);T.scale(-1,1,1),T.rotateY(-Math.PI/2);let O=new lt(T,new on({map:L}));O.userData.local=!0,O.userData.panorama=!0,this.root.add(O),this.duration=520}this.ortho.userData.detailed=["sports","build"].includes(r)||r==="estate"&&a!==1,this.ortho.userData.detailed&&this.renderer.isWebGLRenderer&&Bm(this.root,y==null?void 0:y.atlas),this.root.traverse(L=>{L.isMesh&&(L.frustumCulled=!1)});let R=new lt(new vt(1,1,1),new on({color:"#ffd798",transparent:!0,opacity:.43,depthWrite:!1,side:ai}));R.userData.local=!0,R.visible=!1,R.renderOrder=10,this.root.add(R),this.hilite=R,this.started=performance.now(),this.reset(!1),m&&(this.yaw=this.aimYaw=m[0],this.pitch=this.aimPitch=m[1],this.mag=this.aimZoom=m[2],r==="estate"&&(this.duration=340)),this.resize(),r==="film"&&e.inspect&&this.inspectFilm(!0),this.reduced&&(this.duration=0)}hit(e,t,i,r,s,a,o){let l=new so(t,i,r),c=new so(s,a,o);this.hits.push({n:e,center:l,size:c,box:new yi().setFromCenterAndSize(l,c)})}light(e,t,i,r){this.hemi.color.set(16776691),this.hemi.groundColor.set(15516841),this.fill.intensity=.85,this.key.target.position.set(t,i,r),this.key.position.set(t-e*.69,i+e*1.35,r+e*.82);let s=this.key.shadow.camera;Object.assign(s,{left:-e,right:e,top:e,bottom:-e,near:.1,far:e*4}),s.updateProjectionMatrix(),this.key.shadow.normalBias=e*.0016,this.key.shadow.needsUpdate=!0,this.hemi.intensity=this.mode==="tower"?2.05:1.75,this.key.intensity=this.mode==="tower"?1.91:2.05}resize(){if(!this.shown)return;this.w=this.el.clientWidth||innerWidth,this.h=this.el.clientHeight||innerHeight,this.clip&&this.clip.portrait!==this.w<this.h&&(this.clip.destroy(),this.clip=rc(this),this.clip&&(this.clip.seek(this.time,this.paused),this.clip.inspect(this.inspecting))),this.aspect=this.w/this.h,this.mobile=this.w<=760&&!(this.aspect>1&&this.h<=540);let e=Math.min(window.devicePixelRatio||1,2,2880/Math.max(this.w,this.h));this.baseRatio=e,this.renderer.setPixelRatio(this.baseRatio),this.renderer.setSize(this.w,this.h),this.draw()}reset(e=!0){if(!this.shown)return;if(this.mode==="walk")return this.goRoom(this.stop,e);let t={film:[0,0],sports:[.34,.83],build:[.36,.51],estate:[[.32,.37],[-.35,.49],[.14,1.02],[-.57,.32]][this.opts.place+1],tower:[this.closed?.71:.38,.145],floor:[.12,1.125],home:[-.42,.999],tour:[-.18,-.07]}[this.mode];this.aimYaw=t[0],this.aimPitch=t[1],this.aimZoom=1,!e||this.reduced?(this.yaw=this.aimYaw,this.pitch=this.aimPitch,this.mag=1):this.yaw=this.aimYaw+Math.atan2(Math.sin(this.yaw-this.aimYaw),Math.cos(this.yaw-this.aimYaw)),this.draw()}zoom(e){let t=this.mode==="tour"?2.1:this.mode==="estate"?3.1:2.5;this.aimZoom=di(this.aimZoom*1.21**e,.65,t),this.draw()}rotate(e,t){if(this.mode==="film"){if(!this.inspecting)return;let s=this.time<6.56?.49:this.time<10.9?1.27:Math.PI*2;this.aimYaw=di(this.aimYaw+e,-s,s),this.aimPitch=di(this.aimPitch+t,-.85,1.1),this.draw();return}let[i,r]={sports:[.19,1.56],tower:[-.13,.59],floor:[.46,1.56],home:[.32,1.56],estate:[.09,1.47],build:[.14,1.5],tour:[-1.22,1.22],walk:[-1.34,1.28]}[this.mode];this.aimYaw+=e,this.aimPitch=di(this.aimPitch+t,i,r),this.draw()}garageZone(e){this.aimX=Ys[e-1]||0,this.targetZone=e?1:0,this.aimZoom=1,this.highlight(0),this.draw()}facade(e){this.closed=e,this.aimYaw=e?.71:.38,this.aimPitch=.145,this.aimZoom=1,this.duration=0,this.draw()}finishOpening(){this.mode!=="tower"||!this.shown||(this.duration=0,this.draw())}inspectFilm(e){var t;!this.film||this.inspecting===e||(this.inspecting=e,this.el.style.cursor=e?"grab":"auto",this.drag=null,this.pointers.clear(),this.el.classList.remove("dragging"),this.reset(!1),this.renderer.setPixelRatio(this.baseRatio*(e?1:this.quality)),!e&&this.deferClip&&(this.deferClip=!1,this.clip=rc(this),this.el.classList.remove("preparingFilm","preparingPark")),(t=this.clip)==null||t.inspect(e),this.filmTime(this.time,e),this.events.frame(this.time))}filmTime(e,t=!1){var i;this.film&&(this.time=di(e,0,this.maxTime-.015),this.paused=t,this.reference=0,this.inspecting?this.events.frame(this.time):(i=this.clip)==null||i.seek(this.time,t),this.draw())}stopWalk(){this.keys.clear(),this.path=[]}goRoom(e,t=!0){var r,s,a;if(this.mode!=="walk"||!((r=this.flat)!=null&&r.stops[e]))return;let i=this.flat.stops[e];this.stopWalk(),this.stop=e,this.pos={x:i.x,z:i.z},this.yaw=this.aimYaw=i.yaw,this.pitch=this.aimPitch=i.pitch,this.mag=this.aimZoom=1,t&&!this.reduced&&(this.started=performance.now(),this.duration=220),(a=(s=this.events).room)==null||a.call(s,e),this.draw()}tapToWalk(e,t){xc.set(e/this.w*2-1,-(t/this.h)*2+1),this.ray.setFromCamera(xc,this.eye);let i=this.ray.intersectObject(this.root.children[0],!1)[0];if(!i||i.point.y>.32)return;let r={x:i.point.x,z:i.point.z};aa(this.flat,r.x,r.z)&&(this.path=Nm(this.flat,this.pos,r),this.reduced&&this.path.length&&(this.pos=r,this.path=[],this.trackRoom()),this.draw())}trackRoom(){var l,c;let{stops:e,B:t,X:i,W:r}=this.flat,{x:s,z:a}=this.pos,o=a>2.6&&s<i?2+Math.floor(s/t):s<2.66?e.length-2:a<2.6&&s<r-2.59?e.length-1:a<3.12?1:0;o!==this.stop&&(this.stop=o,(c=(l=this.events).room)==null||c.call(l,o))}walkKey(e,t){return!this.shown||this.mode!=="walk"||!["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown"].includes(e)?!1:(t?(this.keys.add(e),this.path=[],this.draw()):this.keys.delete(e),!0)}step(e){let t=r=>Number(this.keys.has(r)),i=this.pos;if(this.keys.size){let r=t("KeyW")+t("ArrowUp")-t("KeyS")-t("ArrowDown"),s=t("KeyD")-t("KeyA"),a=e*1.95/Math.max(1,Math.hypot(r,s)),o=(Math.sin(this.yaw)*r+Math.cos(this.yaw)*s)*a,l=(-Math.cos(this.yaw)*r+Math.sin(this.yaw)*s)*a,c=Math.max(1,Math.ceil(a/.05));for(let h=0;h<c;h++)aa(this.flat,i.x+o/c,i.z)&&(i.x+=o/c),aa(this.flat,i.x,i.z+l/c)&&(i.z+=l/c)}else if(this.path.length){let r=this.path[0],s=r.x-i.x,a=r.z-i.z,o=Math.hypot(s,a),l=e*2.7;o<=l?(i.x=r.x,i.z=r.z,this.path.shift()):(i.x+=s*l/o,i.z+=a*l/o)}else return!1;return this.trackRoom(),!!(this.path.length||this.keys.size)}draw(){this.shown&&!this.raf&&(this.raf=requestAnimationFrame(this.tick))}tick(e){var a;if(this.raf=0,!this.shown)return;if(this.mode==="film"){if(this.clip&&!this.inspecting){this.clip.frame();return}if(this.waitImages){if(e<this.loadedBy&&this.waitImages.some(o=>{var l;return!((l=o.image)!=null&&l.width)})){this.draw();return}this.waitImages=null}if(!this.paused){if(this.reference){let o=e-this.reference;this.time+=Math.max(0,o)/1e3,this.renderer.isWebGLRenderer&&o<80&&o>1&&(this.smoothing=this.smoothing*.92+o*.08,o>6.5&&(this.refresh=Math.min(o,this.refresh)),this.smoothing>Math.max(10.3,1.24*this.refresh)&&this.quality>.925&&e-this.changed>950&&(this.quality-=.065,this.renderer.setPixelRatio(this.baseRatio*this.quality),this.changed=e))}this.reference=e}if(this.time>=this.maxTime){this.events.finish();return}this.inspecting&&(this.yaw=this.aimYaw,this.pitch=this.aimPitch,this.mag=this.aimZoom),this.layout(1),this.renderer.render(this.world,this.camera,!!this.drag||!this.paused),(a=this.el)==null||a.classList.remove("preparingFilm","preparingPark"),this.events.frame(this.time),this.paused||this.draw();return}let t=this.duration?di((e-this.started)/this.duration,0,1):1,i=t<1,r=di((e-this.lastFrame)*.001,.005,.075);this.lastFrame=e,this.mode==="walk"&&this.step(r)&&(i=!0);for(let[o,l]of[["yaw","aimYaw"],["pitch","aimPitch"],["mag","aimZoom"]]){let c=this[l]-this[o];this.reduced||Math.abs(c)<8e-4?this[o]=this[l]:(this[o]+=c*(1-Math.pow(this.drag?.54:.77,r*60)),i=!0)}let s=(o,l)=>{let c=l-this[o];this.reduced||Math.abs(c)<.002?this[o]=l:(this[o]+=c*(1-Math.pow(.865,r*60)),i=!0)};this.mode==="estate"&&this.opts.place===1&&(s("shift",this.aimX),s("nearZone",this.targetZone)),this.mode==="tower"&&s("cover",this.closed?1:0),this.layout(t),this.renderer.render(this.world,this.camera,i),i&&this.draw()}layout(e){let{b:t,place:i,home:r}=this.opts,s=this.aspect,a=this.mobile,o=s<1,l=Fm(e),c=this.pitch,h=this.yaw,d,u=.5,p=.5,f=new so,g=1,m=this.camera;if(this.mode==="walk"){let{x:v,z:x}=this.pos;m.aspect=this.aspect,m.fov=di((o?83:67)/this.mag,32,99),m.updateProjectionMatrix(),m.position.set(v,1.48,x),m.lookAt(v+Math.sin(h)*Math.cos(c),1.48+Math.sin(c),x-Math.cos(h)*Math.cos(c)),m.updateMatrixWorld(!0),this.el.style.opacity=String(.4+.6*l);return}if(this.mode==="tour"){m.aspect=this.aspect,m.fov=di((o?85:71)/this.mag,33,106),m.updateProjectionMatrix(),m.position.set(0,0,0),h+=.18*(l-1),m.lookAt(Math.sin(h)*Math.cos(c),Math.sin(c),-Math.cos(h)*Math.cos(c)),m.updateMatrixWorld(),this.el.style.opacity=String(l);return}if(this.mode==="film"){let v=this.film(this.time,s);this.renderer.isWebGLRenderer&&!!v.cartoon!=!!this.world.fog&&(this.world.fog=v.cartoon?new _l(12178657,284,382):null,this.hemi.color.set(v.cartoon?16775658:14477823),this.hemi.groundColor.set(v.cartoon?14010607:13015925),this.hemi.intensity=v.cartoon?2.08:1.58,this.key.intensity=v.cartoon?2.6:2.81),{yaw:h,pitch:c,span:d,px:u,py:p}=v,f.set(v.tx,v.ty,v.tz);let x=m.userData.focus=this.time<6.56?1:this.time<10.9?2:3;if(this.inspecting){if(h+=di(this.yaw,x===1?-.49:x===2?-1.27:-7,x===1?.49:x===2?1.27:7),c=di(c+this.pitch,x===1?-.12:.055,x===1?.76:1.45),d/=this.mag,x===1){let A=Yn(wi(this.mag,1,1.99))*(1-Yn(wi(this.time,1.1,2.1)));f.y+=.157*A,f.z-=.12*A}v.span=d}m.userData.look=v;let y=x===1?Math.max(1.25,d*.74):x===2?Math.max(12,d*1.14):86,_=this.key.shadow.camera;this.key.target.position.copy(f),this.key.position.set(y*1.31,y*(x===1?.64:1.26),y*(x===1?1.14:.57)).add(f),Object.assign(_,{left:-y,right:y,top:y,bottom:-y,near:.01,far:y*4}),_.updateProjectionMatrix(),this.key.shadow.normalBias=y*.0012,this.key.shadow.bias=-15e-5,this.key.shadow.needsUpdate=!0}else if(this.mode==="sports")f.y=-.95,p=a?.397:.448,d=Math.max(a?37:30,34/s)+(1-l)*6,g=l,h+=(l-1)*.41;else if(this.mode==="tower"){let{levels:v,wings:x,h:y}=this.model;f.y=y/2,u=a?.5:.49,p=a?.397:.499,d=Math.max((y+5)/(a?.507:.727),(a?33/.9:32/.51)/s);let _=Yn(wi(e,0,.39)),A=Yn(wi(e,.52,1)),C=Yn(wi(e,.56,.98))*(1-this.cover);this.anchor&&e<1&&(u=ui(this.anchor[0],u,_),p=ui(this.anchor[1],p,_),d=ui(y/this.anchor[2],d,_),g=Yn(wi(e,0,.23)));let R=_*(1-A);d*=1-R*(a?.21:.255)-this.cover*.045,h=ui(.055,h,_)+R*.389,c=ui(.012,c,_)+R*.063,u-=a?0:R*.043;for(let I=0;I<2;I++){let P=I?1:-1,L=x[I];L.visible=C<.998,L.position.x=P*(6+C*12.7),L.position.z=9.05+Math.sin(C*Math.PI)*4-C*9,L.rotation.y=P*C*Math.PI*.56,L.scale.x=1-Yn(wi(C,.68,1))*.994}}else if(this.mode==="build"){let x=this.opts.phase<2;f.set(0,x?0:20,6),u=a?.5:.626,p=a?.359:.473,d=Math.max((x?76:102)/(a?.58:.84),(a?149:226)/s);let y=this.pieces.length;this.pieces.forEach((_,A)=>{let C=wi(e,.57*A/y,.43+.57*A/y);_.scale.y=.002+.998*Fm(C),_.visible=C>0}),g=wi(e,0,.24)}else if(this.mode==="estate")d=Math.max(97,130/s),p=a?.44:.495,f.set(0,21,6),i===0&&(f.set(25.5,2.08,19.5),d=Math.max(17,27/s),p=.43),i===1&&(f.set(this.shift,1.1,0),p=a?.401:.45,u=.5,d=ui(Math.max(85,139/s),Math.max(65,49/s),this.nearZone),a&&(d=Math.max(d,83)),c=Math.max(.09,c-this.nearZone*.235)),i===2&&(f.set(0,6.6,30),d=Math.max(29,48/s)),e<1&&(d*=1+(1-l)*.16,h-=(1-l)*.27,g=l);else if(this.mode==="floor"){f.y=.22,u=a?.5:.512,p=a?.464:.48;let v=Math.abs(Math.cos(h)),x=Math.abs(Math.sin(h));if(d=Math.max((24*v+18*x+1)/(a?.92:.65)/s,((18*v+24*x)*Math.sin(c)+3)/(a?.47:.68)),this.slice){let y=this.slice,_=Yn(wi(e,.08,1)),A=75*Yn(wi(e,.01,.77));for(let C of y.rows){let R=C.userData.dy;C.position.y=R+Math.sign(R)*A}if(e>.7){for(let C of y.rows)zm(C);y.rows.length=0}f.y=ui(y.y,f.y,_),c=ui(y.pitch,c,_),h=ui(y.yaw,h,_),u=ui(a?.5:.49,u,_),p=ui(a?.397:.499,p,_),d=ui(y.span,d,_)}else c=ui(.9,c,l),h+=.18*(1-l),d*=1+(1-l)*.08,g=wi(e,0,.25)}else{let v=Math.abs(Math.cos(h)),x=Math.abs(Math.sin(h));f.y=.59,u=a?.5:.568,p=a?.419:.464,d=Math.max((r.w*v+r.d*x+.3)/(a?.93:.643)/s,((r.d*v+r.w*x)*Math.sin(c)+2.4)/(a?.455:.691)),c=ui(1.38,c,l),h+=.31*(1-l),d*=1+(1-l)*.25,g=wi(e,0,.23)}if(this.el.style.opacity=String(g),this.mode!=="film"&&(d/=this.mag),m.userData.detailed&&(m.userData.look={tx:f.x,ty:f.y,tz:f.z,span:d},m.userData.focus=this.mode==="sports"||this.mode==="estate"&&i>=0?2:3),m.position.set(Math.sin(h)*Math.cos(c),Math.sin(c),Math.cos(h)*Math.cos(c)).multiplyScalar(260).add(f),m.lookAt(f),Object.assign(m,{left:-d*s*u,right:d*s*(1-u),top:d*p,bottom:-d*(1-p)}),m.updateProjectionMatrix(),m.updateMatrixWorld(!0),this.mode!=="film"){if(this.root.updateMatrixWorld(!0),this.mode==="estate"&&i===1&&this.nearZone<.03&&Ys.forEach((v,x)=>this.pin(x+1,v,3.8,-13)),this.mode==="estate"&&i===-1)for(let v of bt)this.pin(v.n,v.x,5+v.levels*Ze*.69,v.z+1);this.mode==="floor"&&pr.forEach((v,x)=>this.pin(x+1,v.x,.72,v.z))}}pin(e,t,i,r){Dd.set(t,i,r).project(this.camera),this.events.pinPosition(e,(Dd.x+1)*this.w*.5,(1-Dd.y)*this.h*.5)}pick(e,t){if(!this.hits.length||!this.shown)return 0;xc.set(e/this.w*2-1,-(t/this.h)*2+1),this.ray.setFromCamera(xc,this.camera);let i=1/0,r=0;for(let s of this.hits)if(this.ray.ray.intersectBox(s.box,km)){let a=km.distanceToSquared(this.ray.ray.origin);a<i&&(i=a,r=s.n)}return r}highlight(e){if(!this.shown||e===this.select)return;this.select=e;let t=this.hits.find(i=>i.n===e);this.hilite.visible=!!t,t&&(this.hilite.position.copy(t.center),this.hilite.scale.copy(t.size).addScalar(this.mode==="tower"?.16:.26),this.hilite.material.opacity=this.mode==="tower"?.5:.235),this.draw()}bind(){let e=this.el,t=()=>{let[s,a]=[...this.pointers.values()];return Math.hypot(s[0]-a[0],s[1]-a[1])},i=()=>{this.highlight(0),this.events.hover(0),e.style.cursor="grab"};e.addEventListener("pointerdown",s=>{!this.shown||this.mode==="film"&&!this.inspecting||s.button!==0||(e.setPointerCapture(s.pointerId),this.pointers.set(s.pointerId,[s.clientX,s.clientY]),this.pointers.size===1?this.drag={x:s.clientX,y:s.clientY,moved:!1}:(this.drag.moved=!0,this.drag.span=t(),this.drag.mag=this.mag),e.classList.add("dragging"))}),e.addEventListener("pointermove",s=>{if(!this.shown)return;let a=s.clientX,o=s.clientY;if(!this.pointers.has(s.pointerId)){if(s.pointerType==="touch")return;let d=this.pick(a,o);this.highlight(d),this.events.hover(d,a,o),e.style.cursor=d?"pointer":"grab";return}this.pointers.set(s.pointerId,[a,o]);let l=this.drag;if(this.pointers.size>=2){this.aimZoom=di(l.mag*t()/l.span,.7,2.4),this.draw();return}if(!l||l.span)return;let c=a-l.x,h=o-l.y;if(Math.abs(c)+Math.abs(h)>4||l.moved){l.moved||i(),l.moved=!0,e.style.cursor="grabbing",l.x=a,l.y=o;let d=(this.mode==="tour"||this.mode==="walk"?2.12/this.mag:4.7)/Math.max(500,Math.min(this.w,this.h));this.rotate(-c*d,h*d*.72)}});let r=s=>{if(this.pointers.delete(s.pointerId),!this.drag||this.pointers.size)return;let a=this.drag.moved;if(this.drag=null,e.classList.remove("dragging"),i(),this.inspecting){this.draw();return}if(a||s.type!=="pointerup")return;if(this.mode==="walk")return this.tapToWalk(s.clientX,s.clientY);let o=this.pick(s.clientX,s.clientY);if(o){if(this.mode==="estate"&&this.opts.place===1)return this.events.click("zone:"+o);this.mode==="estate"&&this.events.click(o<4?"tower:"+o:"place:"+(o-4)),this.mode==="tower"?this.events.click("floor:"+o):this.mode==="floor"&&this.events.click("home:"+wn(this.opts.b,this.opts.f,o-1).num)}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",()=>{this.drag||i()}),e.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(di(-s.deltaY*.008,-1.3,1.3))},{passive:!1})}}});var Wm,jm,Xm,qm=Tt(()=>{Wm=`#version 300 es
precision highp float;
out vec2 vUv;
void main(){
  vUv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(2.*vUv-1.,0.,1.);
}`,jm=`#version 300 es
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
}`,Xm=`#version 300 es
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
}`});var k2={};function U2(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return;let s=r.createImageData(n,e),a=s.data,o=n/2-t,l=e/2-t;for(let c=0,h=0;c<e;c++)for(let d=0;d<n;d++,h+=4){let u=d+.5-n/2,p=c+.5-e/2,f=Math.abs(u)-o,g=Math.abs(p)-l,m=Math.max(0,f),v=Math.max(0,g),x=Math.hypot(m,v),y=Math.max(0,t-x-Math.min(0,Math.max(f,g)));x||(m=+(f>=g),v=1-m),m*=Math.sign(u)/(x||1),v*=Math.sign(p)/(x||1);let _=Math.exp(-y*.176),A=Math.exp(-y*.83),C=Math.exp(-Math.max(n/2-Math.abs(u),e/2-Math.abs(p))*.25),R=8.75*_+4.4*A+3*C,I=Math.sin(25*y/Math.min(n,e))*A*1.25;a[h]=127.5-8*(m*R-v*I),a[h+1]=127.5-8*(v*R+m*I),a[h+2]=128,a[h+3]=255}return r.putImageData(s,0,0),i.toDataURL()}function N2(){if(!window.ResizeObserver||!window.SVGFEImageElement)return;let n="http://www.w3.org/2000/svg";function e(d,u,p){let f=document.createElementNS(n,d);for(let[g,m]of Object.entries(u))f.setAttribute(g,m);return p.append(f),f}let t=e("svg",{width:0,height:0,"aria-hidden":!0,style:"position:absolute;pointer-events:none"},document.body),i=e("defs",{},t),r=0,s=new Map,a=new Set;function o(d){let u=d.offsetWidth,p=d.offsetHeight;if(!u||!p||u*p>155e3)return;let f=Math.min(u/2,p/2,parseFloat(getComputedStyle(d).borderTopLeftRadius)||22),g=[u,p,f].join("-");if(!s.has(g)){let v=U2(u,p,f);if(!v)return;let x="riva-lens-"+r++,y=e("filter",{id:x,x:"0%",y:"0%",width:"100%",height:"100%","color-interpolation-filters":"sRGB"},i);e("feImage",{href:v,x:"0%",y:"0%",width:"100%",height:"100%",preserveAspectRatio:"none",result:"normals"},y),e("feDisplacementMap",{in:"SourceGraphic",in2:"normals",scale:"32",xChannelSelector:"R",yChannelSelector:"G"},y),s.set(g,y)}let m='url("#'+s.get(g).id+'")';d.style.setProperty("--lens",m),d.dataset.optic=g}let l=new ResizeObserver(d=>{for(let{target:u}of d)u.isConnected&&o(u);if(s.size>28){let u=new Set([...a].map(p=>p.dataset.optic));for(let[p,f]of s)u.has(p)||(f.remove(),s.delete(p))}}),c=()=>{for(let d of a)d.isConnected||(l.unobserve(d),a.delete(d));Zn.querySelectorAll(D2).forEach(d=>{a.has(d)||(a.add(d),l.observe(d))})};c();let h=new MutationObserver(c);for(let d of["screen","bottom","tools","points"])h.observe(ao(d),{childList:!0,subtree:!0})}function kd(){if(!Zn.classList.contains("filmed")){Zn.classList.add("filmed");for(let[n,e,t]of[["metal","alloy",80],["gradient","silk",230]]){let i=ao(e),r=i.getContext("2d");if(!r)continue;let s=new Image;s.onload=()=>{var h;let a=s.naturalWidth/10,o=s.naturalHeight/6,l=0,c=()=>{if(clearTimeout(l),document.hidden||e==="silk"&&["walk","tour"].includes(Zn.dataset.view))return;let d=Cn.matches?0:Math.floor(performance.now()/t)%118,u=d<60?d:118-d;r.clearRect(0,0,i.width,i.height),r.drawImage(s,u%10*a,Math.floor(u/10)*o,a,o,0,0,i.width,i.height),i.classList.add("ready"),Cn.matches||(l=setTimeout(c,t))};document.addEventListener("visibilitychange",c),(h=Cn.addEventListener)==null||h.call(Cn,"change",c),new MutationObserver(c).observe(Zn,{attributes:!0,attributeFilter:["data-view"]}),c()},s.src="./"+n+"-frames.webp"}}}function O2(){var P;let n=document.createElement("canvas");n.width=448,n.height=272;let e=n.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return kd();let t=ao("silk"),i=ao("alloy"),r=t.getContext("2d"),s=i.getContext("2d");if(!r||!s)return;function a(L,T){let O=e.createShader(L);if(e.shaderSource(O,T),e.compileShader(O),!e.getShaderParameter(O,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(O));return O}let o=a(e.VERTEX_SHADER,Wm);function l(L,T){let O=a(e.FRAGMENT_SHADER,L),V=e.createProgram();if(e.attachShader(V,o),e.attachShader(V,O),e.linkProgram(V),!e.getProgramParameter(V,e.LINK_STATUS))throw Error(e.getProgramInfoLog(V));e.deleteShader(O),e.useProgram(V);for(let[H,G]of Object.entries(T))e.uniform1f(e.getUniformLocation(V,H),G);return V}let c=l(Xm,{u_ratio:1.04,u_img_ratio:1.04,u_patternScale:2.55,u_refraction:.021,u_edge:.09,u_patternBlur:.045,u_liquid:.22}),h=l(jm,{});e.deleteShader(o);let d=e.getUniformLocation(c,"u_time"),u=e.getUniformLocation(h,"uDrift"),p=e.getUniformLocation(h,"uTime"),f=0,g=0,m=0,v=0,x=0,y=0,_=0,A=0;function C(L){let{width:T,height:O}=L.canvas;e.viewport(0,0,T,O),e.drawArrays(e.TRIANGLES,0,3),L.clearRect(0,0,T,O),L.drawImage(n,0,n.height-O,T,O,0,0,T,O)}function R(L){if(document.hidden||e.isContextLost())return;Cn.matches||(x+=Math.min(.11,(L-y)/1e3),m+=(f-m)*.092,v+=(g-v)*.092),y=L;let T=Zn.dataset.view,O=T==="tour"||T==="walk";O||(e.useProgram(h),e.uniform1f(p,x+6),e.uniform2f(u,m,v),C(r)),e.useProgram(c),e.uniform1f(d,600+x*206+m*115),C(s),Zn.classList.add("polished"),!Cn.matches&&T!=="film"&&(A=setTimeout(()=>{_=requestAnimationFrame(R)},O||ao("panel").open?98:43))}function I(){clearTimeout(A),cancelAnimationFrame(_),document.hidden||(_=requestAnimationFrame(R))}window.addEventListener("pointermove",L=>{f=L.clientX/innerWidth-.5,g=L.clientY/innerHeight-.5},{passive:!0}),document.addEventListener("visibilitychange",I),(P=Cn.addEventListener)==null||P.call(Cn,"change",I),n.addEventListener("webglcontextlost",()=>{Zn.classList.remove("polished"),kd()}),new MutationObserver(I).observe(Zn,{attributes:!0,attributeFilter:["data-view"]}),I()}var Zn,Cn,D2,ao,Ym=Tt(()=>{qm();Zn=document.querySelector("#app"),Cn=matchMedia("(prefers-reduced-motion: reduce)"),D2=".glass,.dock,.pin,.choose,.benefit,.level",ao=n=>document.getElementById(n);try{N2()}catch{}try{O2()}catch{kd()}});wd();Yr();var l2=["\u0412\u0441\u0435","\u041E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435","\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435","\u041C\u0430\u0433\u0430\u0437\u0438\u043D\u044B","\u041F\u0443\u043D\u043A\u0442\u044B \u0432\u044B\u0434\u0430\u0447\u0438","\u041E\u0442\u0434\u044B\u0445"],dm=["","#426b5f","#9a5247","#8e5f2e","#5c558a","#53663a"],io=[[1,"\u0428\u043A\u043E\u043B\u0430 \u0443 \u043F\u0430\u0440\u043A\u0430",7,23,22,"\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0435 \u0438 \u0441\u0442\u0430\u0440\u0448\u0438\u0435 \u043A\u043B\u0430\u0441\u0441\u044B, \u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0437\u0430\u043B \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430. \u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043F\u0443\u0442\u044C \u0438\u0434\u0451\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u043A\u0432\u0435\u0440."],[1,"\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0448\u043A\u043E\u043B\u0430",11,47,10,"\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0448\u043A\u043E\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043E\u0442 \u0441\u0442\u0430\u0434\u0438\u043E\u043D\u0430. \u0412\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0438 \u043A\u043B\u0430\u0441\u0441\u044B \u0434\u043B\u044F \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u043F\u043E\u0441\u043B\u0435 \u0443\u0440\u043E\u043A\u043E\u0432."],[1,"\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434 \u0443 \u0441\u043A\u0432\u0435\u0440\u0430",4,31,53,"\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0438 \u043A\u0440\u044B\u0442\u044B\u0435 \u0432\u0435\u0440\u0430\u043D\u0434\u044B \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0432\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440. \u041F\u043E\u0434\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u043E\u0439 \u0430\u043B\u043B\u0435\u0438."],[1,"\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434 \u043D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0435",6,83,60,"\u042F\u0441\u0435\u043B\u044C\u043D\u044B\u0435 \u0438 \u0434\u043E\u0448\u043A\u043E\u043B\u044C\u043D\u044B\u0435 \u0433\u0440\u0443\u043F\u043F\u044B. \u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u0440\u043E\u043C\u0435\u043D\u0430\u0434\u0430, \u0440\u044F\u0434\u043E\u043C \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u043A\u043E\u043B\u044F\u0441\u043E\u043A."],[2,"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u0430\u044F \u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430",15,90,12,"\u0412 \u043C\u0435\u0434\u0438\u0446\u0438\u043D\u0441\u043A\u043E\u043C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0441\u0442\u0430\u0446\u0438\u043E\u043D\u0430\u0440 \u0438 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441. \u041F\u043E\u0434\u044A\u0435\u0437\u0434 \u0434\u043B\u044F \u043C\u0430\u0448\u0438\u043D \u0432\u044B\u043D\u0435\u0441\u0435\u043D \u043D\u0430 \u0432\u043D\u0435\u0448\u043D\u044E\u044E \u0443\u043B\u0438\u0446\u0443."],[2,"\u0420\u043E\u0434\u0434\u043E\u043C",13,73,18,"\u0423 \u0440\u043E\u0434\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u043E\u043C\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u044A\u0435\u0437\u0434 \u0441 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u0412 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u043C \u043A\u0440\u044B\u043B\u0435 \u0440\u0430\u0441\u043F\u043E\u043B\u0430\u0433\u0430\u0435\u0442\u0441\u044F \u0436\u0435\u043D\u0441\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0443\u043B\u044C\u0442\u0430\u0446\u0438\u044F."],[2,"\u0421\u0435\u043C\u0435\u0439\u043D\u0430\u044F \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u043D\u0438\u043A\u0430",8,69,41,"\u0412\u0437\u0440\u043E\u0441\u043B\u043E\u0435 \u0438 \u0434\u0435\u0442\u0441\u043A\u043E\u0435 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u044F \u0441 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0432\u0445\u043E\u0434\u0430\u043C\u0438, \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u044B \u043F\u0435\u0434\u0438\u0430\u0442\u0440\u0430 \u0438 \u0432\u0440\u0430\u0447\u0430 \u043E\u0431\u0449\u0435\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438."],[2,"\u0410\u043F\u0442\u0435\u043A\u0430",3,62,59,"\u0423\u0433\u043B\u043E\u0432\u043E\u0435 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438, \u0440\u044F\u0434\u043E\u043C \u0441 \u0432\u044B\u0445\u043E\u0434\u043E\u043C \u0438\u0437 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430."],[3,"\u0421\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442",5,46,42,"\u041C\u0430\u0433\u0430\u0437\u0438\u043D \u0434\u043B\u044F \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u043E\u043A\u0443\u043F\u043E\u043A \u0441 \u043E\u0442\u0434\u0435\u043B\u0430\u043C\u0438 \u0441\u0432\u0435\u0436\u0438\u0445 \u043E\u0432\u043E\u0449\u0435\u0439, \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u0431\u043B\u044E\u0434 \u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432 \u0434\u043B\u044F \u0434\u043E\u043C\u0430. \u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430."],[3,"\u041F\u0435\u043A\u0430\u0440\u043D\u044F \u0438 \u043A\u043E\u0444\u0435",2,36,73,"\u041A\u043E\u0444\u0435\u0439\u043D\u044F \u0441 \u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0439 \u0432\u044B\u043F\u0435\u0447\u043A\u043E\u0439 \u0438 \u043B\u0435\u0442\u043D\u0438\u043C\u0438 \u0441\u0442\u043E\u043B\u0438\u043A\u0430\u043C\u0438 \u043D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0435 \u0443 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0434\u043E\u043C\u0430."],[3,"\u0424\u0435\u0440\u043C\u0435\u0440\u0441\u043A\u0430\u044F \u043B\u0430\u0432\u043A\u0430",9,9,47,"\u0421\u0435\u0437\u043E\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u044B, \u043E\u0432\u043E\u0449\u0438 \u0438 \u043C\u043E\u043B\u043E\u0447\u043D\u044B\u0435 \u0442\u043E\u0432\u0430\u0440\u044B \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u043C \u0440\u044F\u0434\u0443 \u043D\u0430\u043F\u0440\u043E\u0442\u0438\u0432 \u043F\u0430\u0440\u043A\u0430."],[4,"Wildberries",4,20,63,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0441 \u043F\u0440\u0438\u043C\u0435\u0440\u043E\u0447\u043D\u044B\u043C\u0438. \u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043E\u043D \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432 \u0437\u0430\u043F\u0430\u0434\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430, \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u043E\u0440\u043E\u0436\u043A\u043E\u0439 \u043E\u0442 \u0441\u0430\u0434\u0430."],[4,"Ozon",3,50,59,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0443 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0430\u043B\u043B\u0435\u0438. \u0412\u0445\u043E\u0434 \u0441 \u0443\u043B\u0438\u0446\u044B, \u0431\u0435\u0437 \u043F\u0440\u043E\u0445\u043E\u0434\u0430 \u0447\u0435\u0440\u0435\u0437 \u0436\u0438\u043B\u043E\u0435 \u043B\u043E\u0431\u0431\u0438."],[4,"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0430\u0440\u043A\u0435\u0442",6,85,38,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0438 \u043F\u043E\u0441\u0442\u0430\u043C\u0430\u0442 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0432\u0445\u043E\u0434\u0430 \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E. \u0423\u0434\u043E\u0431\u043D\u043E \u0437\u0430\u0439\u0442\u0438 \u043F\u043E \u043F\u0443\u0442\u0438 \u043A \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443."],[5,"\u041F\u0430\u0440\u043A \u0438 \u0432\u0435\u043B\u043E\u0434\u043E\u0440\u043E\u0436\u043A\u0430",6,13,31,"\u0412\u0434\u043E\u043B\u044C \u0440\u043E\u0449\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430. \u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u043F\u0435\u0442\u043B\u044F \u0432\u0435\u0434\u0451\u0442 \u043A \u0434\u0435\u0442\u0441\u043A\u0438\u043C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u043C."],[5,"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0446\u0435\u043D\u0442\u0440",9,57,25,"\u0411\u0430\u0441\u0441\u0435\u0439\u043D, \u0441\u0442\u0443\u0434\u0438\u044F \u0434\u043B\u044F \u0433\u0440\u0443\u043F\u043F\u043E\u0432\u044B\u0445 \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u0438 \u0437\u0430\u043B \u0441 \u0442\u0440\u0435\u043D\u0430\u0436\u0451\u0440\u0430\u043C\u0438. \u041E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u0432 \u0441\u0430\u043C\u043E\u043C \u0416\u041A \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0440\u0438 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u043A\u0440\u044B\u0448\u0438."],[5,"\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",2,71,77,"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u0430\u043B\u043B\u0435\u044F \u0438 \u0432\u0435\u043B\u043E\u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0432\u0434\u043E\u043B\u044C \u0442\u0440\u0451\u0445 \u0434\u043E\u043C\u043E\u0432. \u0421\u0440\u0435\u0434\u0438 \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u0438 \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u043E\u0432 \u0440\u0430\u0441\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u044B \u0441\u043A\u0430\u043C\u044C\u0438."]],eo=0,to=0;function c2(){let n=Array.from({length:128},(t,i)=>{let r=i<42?11+i*37%140:21+i*101%555,s=i>=92?369+15*Math.sin(r/110)+i%4*4:i<42?32+i*89%110:i<69?319+Math.sin(i*5)*9:122+i%4*2;return'<circle cx="'+r+'" cy="'+s+'" r="'+(3+i%6)+'" fill="'+["#879f7f","#77936c","#a1b095"][i%3]+'"/>'}).join("");return'<div class="schemeMap"><svg viewBox="0 0 600 400" aria-hidden="true"><rect width="600" height="400" fill="#e7e5d9"/><path fill="#c6d3b6" d="M0 0H157V147H0zM0 264h600v136H0zM167 203h278v73H167z"/>'+Array.from({length:24},(t,i)=>{let r=12+i%8*76,s=19+Math.floor(i/8)*99;return r<160&&s<120||s>210&&r>160&&r<440?"":'<path d="M'+r+" "+s+"h57v58h-14V"+(s+18)+'h-43z" stroke="#cbc8b9" stroke-width="2" fill="#dad6c8"/>'}).join("")+'<path d="M-5 98H152Q170 98 170 113T194 133H600M-1 196H601M487 -9V291M284 0V195M162 0V325M386 0V188Q386 201 398 204L443 224V323M79 152V300M0 300H600" fill="none" stroke="#fffdf7" stroke-width="12"/><path d="M0 148C93 125 86 43 139 0M0 32L137 147L158 185M0 246H596M223 190V315M352 190V315" stroke="#fffdf9" stroke-width="4" fill="none"/><path d="M0 357C210 330 346 382 600 320V400H0" fill="#abc796" stroke="#fffcf0" stroke-width="7"/><path d="M0 376C210 349 346 404 600 339" fill="none" stroke="#fff5dc" stroke-width="5"/>'+n+'<g fill="#9c6842" stroke="#fff" stroke-width="2"><rect x="248" y="258" width="31" height="21" rx="3"/><rect x="284" y="251" width="31" height="26" rx="3"/><rect x="320" y="258" width="31" height="21" rx="3"/></g><rect x="240" y="281" width="120" height="30" fill="#283f38" rx="15"/><text x="300" y="302" font-family="inherit" font-size="17" letter-spacing="1" text-anchor="middle" fill="#fff">RIVA PARK</text></svg>'+io.map(([t,i,r,s,a],o)=>'<button class="mapPoint" data-act="amenity:'+o+'" style="left:'+s+"%;top:"+a+"%;--pin:"+dm[t]+'" aria-label="'+i+'" title="'+i+'">'+(o+1)+"</button>").join("")+"</div>"}function pm(){return eo=0,to=0,'<p class="fiction">\u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u043E\u0433\u043E \u0440\u0430\u0439\u043E\u043D\u0430. \u041E\u0431\u044A\u0435\u043A\u0442\u044B \u0438 \u0432\u0440\u0435\u043C\u044F \u043F\u0435\u0448\u043A\u043E\u043C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p><div class="areaTabs">'+l2.map((n,e)=>'<button data-act="area:'+e+'">'+n+"</button>").join("")+'</div><div class="neighbourhood"><div class="mapbox">'+c2()+'<section id="location" aria-live="polite"></section></div><div class="amenities">'+io.map(([n,e,t],i)=>'<button data-act="amenity:'+i+'" style="--pin:'+dm[n]+'"><b>'+(i+1)+"</b><span>"+e+"</span><small>"+t+" \u043C\u0438\u043D</small></button>").join("")+"</div></div>"}function Sd(n,e=0){n==="area"?(to=e,eo=e?io.findIndex(([d])=>d===e):0):n==="amenity"&&(eo=e);let t=document.querySelector("#modal");t.querySelectorAll(".areaTabs button").forEach((d,u)=>d.setAttribute("aria-pressed",to===u)),t.querySelectorAll('[data-act^="amenity:"]').forEach(d=>{let u=+d.dataset.act.split(":")[1];d.hidden=to!==0&&io[u][0]!==to,d.setAttribute("aria-pressed",u===eo)});let[i,r,s,a,o,l]=io[eo];t.querySelector("#location").innerHTML="<div><b>"+r+"</b><span>"+s+" \u043C\u0438\u043D \u043F\u0435\u0448\u043A\u043E\u043C</span></div><p>"+l+"</p>";let c=t.querySelector(".amenities"),h=c.querySelector("[aria-pressed=true]");c.scrollHeight>c.clientHeight&&(n==="area"?c.scrollTop=0:(h.offsetTop<c.scrollTop||h.offsetTop+h.offsetHeight>c.scrollTop+c.clientHeight)&&(c.scrollTop=h.offsetTop))}jl();var ra=[{name:"\u041A\u043E\u0442\u043B\u043E\u0432\u0430\u043D",title:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430",text:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435 \u0440\u0430\u0437\u043C\u0435\u0447\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u0442\u0440\u0451\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432 \u0438 \u0443\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u0441\u0442\u0435\u043D\u043A\u0438 \u043A\u043E\u0442\u043B\u043E\u0432\u0430\u043D\u0430. \u041F\u043E\u0434 \u043E\u0431\u0449\u0438\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435\u043C \u0434\u043E\u043C\u043E\u0432 \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u0441\u0432\u0430\u0439\u043D\u043E\u0435 \u043F\u043E\u043B\u0435.",detail:"\u041F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0434\u0440\u0435\u043D\u0430\u0436\u043D\u044B\u0435 \u0442\u0440\u0443\u0431\u044B. \u0421\u0442\u0435\u043D\u044B \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0437\u0430\u0449\u0438\u0449\u0430\u044E\u0442 \u043E\u0442 \u0432\u043B\u0430\u0433\u0438 \u0441\u043B\u043E\u0435\u043C \u0433\u0438\u0434\u0440\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u0438."},{name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435",title:"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0435 \u0443\u0440\u043E\u0432\u043D\u0438",text:"\u041D\u0430 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u043D\u043E\u0439 \u043F\u043B\u0438\u0442\u0435 \u0432\u044B\u0440\u0430\u0441\u0442\u0430\u044E\u0442 \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0438 \u0442\u0440\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430. \u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0430\u0436\u0434\u044B\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u043C \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043F\u0440\u043E\u0451\u043C\u044B \u0434\u043B\u044F \u043B\u0438\u0444\u0442\u043E\u0432\u044B\u0445 \u0448\u0430\u0445\u0442.",detail:"\u0412 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0437\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u044B 360 \u043C\u0430\u0448\u0438\u043D\u043E-\u043C\u0435\u0441\u0442, \u0434\u0432\u0430 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u0437\u0434\u0430 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u0438 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u044A\u0435\u0437\u0434 \u0443 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430."},{name:"\u041A\u0430\u0440\u043A\u0430\u0441",title:"\u041C\u043E\u043D\u043E\u043B\u0438\u0442\u043D\u044B\u0439 \u043A\u0430\u0440\u043A\u0430\u0441",text:"\u042D\u0442\u0430\u0436 \u0437\u0430 \u044D\u0442\u0430\u0436\u043E\u043C \u0441\u0442\u0440\u043E\u044F\u0442 \u0441\u0442\u0435\u043D\u044B \u043B\u0435\u0441\u0442\u043D\u0438\u0447\u043D\u044B\u0445 \u043A\u043B\u0435\u0442\u043E\u043A, \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F. \u0423 \u0434\u043E\u043C\u043E\u0432 \u0440\u0430\u0437\u043D\u044B\u0435 \u0432\u044B\u0441\u043E\u0442\u044B \u2014 12, 16 \u0438 14 \u0436\u0438\u043B\u044B\u0445 \u044D\u0442\u0430\u0436\u0435\u0439.",detail:"\u0414\u043E\u043C\u0430 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u043E\u0431\u0449\u0435\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435. \u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043A\u0430\u0440\u043A\u0430\u0441\u0430 \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0433\u0440\u0443\u043F\u043F\u044B \u0438 \u0433\u043E\u0441\u0442\u0438\u043D\u044B\u0435 \u0434\u043B\u044F \u0436\u0438\u0442\u0435\u043B\u0435\u0439."},{name:"\u0424\u0430\u0441\u0430\u0434\u044B",title:"\u041A\u0438\u0440\u043F\u0438\u0447 \u0438 \u0441\u0442\u0435\u043A\u043B\u043E",text:"\u041D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u0435 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u043D\u0430 \u0434\u0432\u0443\u0445 \u0434\u0440\u0443\u0433\u0438\u0445 \u2014 \u0442\u0451\u043C\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438. \u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043E\u043A\u043D\u0430 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0441\u043D\u0438\u0437\u0443 \u0432\u0432\u0435\u0440\u0445.",detail:"\u041A\u043E\u0433\u0434\u0430 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0437\u0430\u043A\u0440\u044B\u0442, \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0441\u0442\u044B\u043A\u0438, \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u044F\u0442 \u043A \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u043C \u0440\u0430\u0431\u043E\u0442\u0430\u043C."},{name:"\u041E\u0442\u0434\u0435\u043B\u043A\u0430",title:"\u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B \u0434\u043E\u043C\u043E\u0432",text:"\u041F\u043E\u0441\u043B\u0435 \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0438 \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u0439 \u0432 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430\u0445 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u043F\u0430\u0440\u043A\u0435\u0442, \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u044B\u0432\u0430\u044E\u0442 \u0432\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u0438. \u0412 \u043B\u043E\u0431\u0431\u0438 \u043F\u043E\u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u0441\u0442\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430 \u0438 \u043B\u0430\u0443\u043D\u0436.",detail:"\u0414\u043B\u044F 168 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u044B \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438. \u041F\u0430\u043B\u0438\u0442\u0440\u044B, \u0441\u0432\u0435\u0442 \u0438 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0432 \u0442\u0440\u0451\u0445\u043C\u0435\u0440\u043D\u044B\u0445 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430\u0445."},{name:"\u0414\u0432\u043E\u0440",title:"\u0421\u0430\u0434 \u0438 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",text:"\u041F\u0435\u0440\u0435\u0434 \u0434\u043E\u043C\u0430\u043C\u0438 \u0432\u044B\u0441\u0430\u0436\u0438\u0432\u0430\u044E\u0442 \u0434\u0435\u0440\u0435\u0432\u044C\u044F, \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0438 \u043F\u0440\u043E\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0438 \u043A \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443. \u041D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0441\u0435\u0442\u043A\u0438, \u0441\u0432\u0435\u0442 \u0438 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F \u0434\u043B\u044F \u043C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B\u0430, \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B\u0430 \u0438 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B\u0430.",detail:"\u0424\u0438\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043B\u0438\u0444\u0442\u044B, \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435, \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u0434\u043E\u043C\u0430. \u0417\u0430\u0442\u0435\u043C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043C\u043E\u0433\u0443\u0442 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0431\u0443\u0434\u0443\u0449\u0438\u043C \u0436\u0438\u0442\u0435\u043B\u044F\u043C."}],fm=[["\u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u0434\u0435\u0442\u044C\u043C\u0438","\u041C\u0435\u0436\u0434\u0443 \u0431\u0430\u0448\u043D\u044F\u043C\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043C\u043E\u0441\u0442. \u0414\u0435\u0442\u0438 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0441\u0442\u0443\u043F\u0435\u043D\u044F\u043C, \u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u043D\u0430\u0441\u0442\u0438\u043B \u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0434\u043D\u0443 \u0438\u0437 \u0433\u043E\u0440\u043E\u043A. \u0420\u044F\u0434\u043E\u043C \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u0435\u0439.","\u041E\u0442\u0434\u044B\u0445 \u0432 \u0442\u0435\u043D\u0438","\u041A\u0440\u043E\u043D\u044B \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u043E\u0442\u0434\u0435\u043B\u044F\u044E\u0442 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u043E\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0437\u043E\u043D\u044B. \u0414\u043E\u0440\u043E\u0436\u043A\u0438 \u0432\u0435\u0434\u0443\u0442 \u043A \u043B\u043E\u0431\u0431\u0438 \u0438 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443."],["\u041C\u0435\u0441\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0438\u0444\u0442\u043E\u043C","\u0417\u043E\u043D\u0430 A \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0435\u0440\u0432\u043E\u043C\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0443, B \u2014 \u043A\u043E \u0432\u0442\u043E\u0440\u043E\u043C\u0443, C \u2014 \u043A \u0442\u0440\u0435\u0442\u044C\u0435\u043C\u0443. \u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u0434\u0432\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u044B\u043C\u0438 \u043F\u0440\u043E\u0435\u0437\u0434\u0430\u043C\u0438.","\u0417\u0430\u0440\u044F\u0434\u043A\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F","\u041F\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043C\u0435\u0441\u0442\u0430 \u0432 \u043A\u0430\u0436\u0434\u043E\u0439 \u0437\u043E\u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u044B \u0437\u0435\u043B\u0451\u043D\u044B\u043C. \u042D\u0442\u043E \u043C\u0435\u0441\u0442\u0430 \u0441 \u0437\u0430\u0440\u044F\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u043C\u0438 \u2014 \u0432\u0441\u0435\u0433\u043E 36 \u0438\u0437 360. \u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0430."],["\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u0430\u043B\u043B\u0435\u0435","\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u0438\u0434\u0451\u0442 \u0432\u0434\u043E\u043B\u044C \u0441\u0430\u0434\u0430, \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0438 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043A \u0442\u0438\u0445\u043E\u043C\u0443 \u0441\u043A\u0432\u0435\u0440\u0443 \u0443 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0434\u043E\u043C\u0430.","\u0412\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","\u041D\u0435\u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0444\u043E\u043D\u0430\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u044E\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0438. \u0421\u043E \u0441\u043A\u0430\u043C\u0435\u0439 \u0432\u0434\u043E\u043B\u044C \u0430\u043B\u043B\u0435\u0438 \u0432\u0438\u0434\u043D\u044B \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u0438, \u0437\u0430 \u043D\u0438\u043C\u0438 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0434\u0432\u043E\u0440."],["\u0427\u0435\u0442\u044B\u0440\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u044F\u0441\u0435\u043D\u044C, \u0442\u0451\u043F\u043B\u044B\u0439 \u043E\u0440\u0435\u0445, \u043C\u043E\u0440\u0451\u043D\u044B\u0439 \u0434\u0443\u0431 \u0438\u043B\u0438 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440. \u0424\u0438\u043B\u044C\u0442\u0440 \xAB\u041E\u0442\u0434\u0435\u043B\u043A\u0430\xBB \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 \u043F\u043E\u043C\u043E\u0436\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0432 \u043D\u0443\u0436\u043D\u043E\u0439 \u043F\u0430\u043B\u0438\u0442\u0440\u0435.","\u0427\u0442\u043E \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0442\u0434\u0435\u043B\u043A\u0443","\u0412 \u0431\u0430\u0437\u043E\u0432\u043E\u043C \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u0434\u0432\u0435\u0440\u0438, \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u041C\u0435\u0431\u0435\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0443\u044E \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0443."]];var Td={Box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',Scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',Heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',Plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',Minus:'<path d="M5 12h14"/>',X:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',Maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',Minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',RotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',ChevronLeft:'<path d="m15 18-6-6 6-6"/>',ChevronRight:'<path d="m9 18 6-6-6-6"/>',ChevronDown:'<path d="m6 9 6 6 6-6"/>',ChevronUp:'<path d="m18 15-6-6-6 6"/>',Building2:'<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',Building:'<path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect x="4" y="2" width="16" height="20" rx="2"/>',Eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',Mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',MousePointer2:'<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',Trees:'<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',CircleParking:'<circle cx="12" cy="12" r="10"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',Waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',LayoutGrid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',Check:'<path d="M20 6 9 17l-5-5"/>',CheckCircle2:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',Move3d:'<path d="M5 3v16h16"/><path d="m5 19 6-6"/><path d="m2 6 3-3 3 3"/><path d="m18 16 3 3-3 3"/>',Move:'<path d="M12 2v20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="M2 12h20"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',Expand:'<path d="m15 15 6 6"/><path d="m15 9 6-6"/><path d="M21 16v5h-5"/><path d="M21 8V3h-5"/><path d="M3 16v5h5"/><path d="m3 21 6-6"/><path d="M3 8V3h5"/><path d="M9 9 3 3"/>',Sofa:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M4 18v2"/><path d="M20 18v2"/><path d="M12 4v9"/>',Layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',Layers3:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',Maximize2:'<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',Warehouse:'<path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/><path d="M6 13h12"/><path d="M6 17h12"/>',PanelsTopLeft:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',Play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',Pause:'<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',MapPin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',Menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',ArrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',CircleHelp:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',Circle:'<circle cx="12" cy="12" r="10"/>',Gauge:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',Bookmark:'<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>',Square:'<rect width="18" height="18" x="3" y="3" rx="2"/>',Split:'<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',DoorOpen:'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',BedDouble:'<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',Bath:'<path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',CookingPot:'<path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="m4 8 16-4"/><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>',LandPlot:'<path d="m12 8 6-3-6-3v10"/><path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"/><path d="m6.49 12.85 11.02 6.3"/><path d="M17.51 12.85 6.5 19.15"/>',Ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',SlidersHorizontal:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',ScanLine:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',House:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',Sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',View:'<path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"/><path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"/><circle cx="12" cy="12" r="1"/><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"/>',Image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',Compass:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',Car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',Hand:'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',MoveHorizontal:'<path d="m18 8 4 4-4 4"/><path d="M2 12h20"/><path d="m6 8-4 4 4 4"/>',Rotate3d:'<path d="M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"/><path d="m15.194 13.707 3.814 1.86-1.86 3.814"/><path d="M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"/>',GalleryHorizontalEnd:'<path d="M2 7v10"/><path d="M6 5v14"/><rect width="12" height="18" x="10" y="3" rx="2"/>',Armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',ListFilter:'<path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>',SquareDashedMousePointer:'<path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"/><path d="M5 3a2 2 0 0 0-2 2"/><path d="M19 3a2 2 0 0 1 2 2"/><path d="M5 21a2 2 0 0 1-2-2"/><path d="M9 3h1"/><path d="M9 21h2"/><path d="M14 3h1"/><path d="M3 9v1"/><path d="M21 9v2"/><path d="M3 14v1"/>',PanelTop:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>'};Object.assign(Td,{ArrowUpRight:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',Footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>',PanelsTopLeft:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',Info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',ConciergeBell:'<path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"/><path d="M20 16a8 8 0 1 0-16 0"/><path d="M12 4v4"/><path d="M10 4h4"/>',ArrowUpDown:'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',Paintbrush:'<path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/>',LampDesk:'<path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"/><path d="m14.207 4.793-3.414 3.414"/><path d="M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"/>',Vault:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/><path d="m7.9 7.9 2.7 2.7"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/><path d="m13.4 10.6 2.7-2.7"/><circle cx="7.5" cy="16.5" r=".5" fill="currentColor"/><path d="m7.9 16.1 2.7-2.7"/><circle cx="16.5" cy="16.5" r=".5" fill="currentColor"/><path d="m13.4 13.4 2.7 2.7"/><circle cx="12" cy="12" r="2"/>',KeyRound:'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',ShieldCheck:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',Sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',SwatchBook:'<path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"/><path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"/><path d="M 7 17h.01"/><path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"/>',PanelTopOpen:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="m15 14-3 3-3-3"/>',DoorClosed:'<path d="M10 12h.01"/><path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/>',ArrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',PanelLeftOpen:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',Aperture:'<circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/>',Elevator:'<rect width="13" height="19" x="2" y="3" rx="1.5"/><path d="M8.5 3V22M18 9l2-3 2 3M18 15l2 3 2-3"/>'});Xa();var Pe=n=>document.querySelector(n),la=n=>[...document.querySelectorAll(n)],Vi=Pe("#app"),qt=Pe("#screen"),hs=Pe("#points"),po=Pe("#tools"),Ai=Pe("#bottom"),Sr=Pe("#landscape"),yc=Pe("#frame"),Zm=Pe("#faces"),F2=Pe("#world"),Si=Pe("#modal"),fi=Pe("#panel"),Rn=Pe("#tip"),_e=n=>'<svg class="i" aria-hidden="true" viewBox="0 0 24 24">'+Td[n]+"</svg>",Me=(n,e,t="",i="")=>'<button type="button" class="'+t+'" data-act="'+n+'" '+(i?'aria-label="'+i+'" title="'+i+'"':"")+">"+e+"</button>",Bt=(n,e,t,i="")=>Me(n,_e(e),"circle glass "+i,t),ii=(n,e,t)=>Math.max(e,Math.min(n,t)),Ar=matchMedia("(prefers-reduced-motion: reduce)").matches,fo=1672,mo=941,ho=1,Bi=0,ss=0,un=!1,is=!1,Ue="overview",Ot=2,Ut=8,mt=wn(2,8,0),se,Fd,Lt=-1,ns=0,Tr=!1,Sc=0,go=2,Jn=new Set,vo=0,Jm=0,us=!1,Er="",Ti={b:0,rooms:0,f:0,finish:0};try{Jn=new Set(JSON.parse(localStorage.getItem("riva-stars-v1")||"[]").filter(n=>Hn[n-1]))}catch{}var _o=()=>{Pe("#favnum").hidden=Jn.size===0,Pe("#favnum").textContent=Jn.size,la('[data-act^="fav:"]').forEach(n=>{let e=Jn.has(+n.dataset.act.split(":")[1]);n.classList.toggle("saved",e),n.setAttribute("aria-pressed",e),n.title=e?"\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E":"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",n.ariaLabel=n.title,n.querySelector("span")&&(n.querySelector("span").textContent=e?"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C":"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435")})};function z2(n){Jn.has(n)?Jn.delete(n):Jn.add(n);try{localStorage.setItem("riva-stars-v1",JSON.stringify([...Jn]))}catch{}_o(),Er==="favs"&&Kd()}function Mo(n){Pe("#live").textContent=n}document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=_e(n.dataset.icon));_o();var Xd=(n,e="")=>'<div class="pic pic'+n+" "+e+'" role="img" aria-label="'+Xs[n].title+'"></div>',Wi=n=>'<div class="eyebrow">'+n+"</div>",$n=n=>Me("back",_e("ChevronLeft")+n,"glass back"),ha=(n,e="Mouse")=>'<div class="hint">'+_e(e)+n+"</div>",bo=n=>'<nav class="dock" aria-label="\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430">'+n.map(([e,t,i,r])=>Me(e,_e(t)+"<span>"+i+"</span>",r?"active":"")).join("")+"</nav>",qd=()=>bo([["lobby","DoorOpen","\u041B\u043E\u0431\u0431\u0438",Ue==="lobby"],["overview","Building2","\u041A\u043E\u0440\u043F\u0443\u0441\u0430",Ue==="overview"],["estate","Box","3D-\u0432\u0438\u0434",Ue==="estate"&&Lt<0],["place:0","Trees","\u0414\u0432\u043E\u0440",Lt===0&&Ue==="estate"],["place:1","CircleParking","\u041F\u0430\u0440\u043A\u0438\u043D\u0433",Lt===1&&Ue==="estate"]]),dn=(n=!0,e=!0)=>{po.innerHTML=(n?'<div class="tool-stack">'+Bt("zoom:1","Plus","\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C")+Bt("zoom:-1","Minus","\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C")+(e?Bt("reset","RotateCcw","\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441","reset"):"")+"</div>":"")+Bt("fullscreen",document.fullscreenElement?"Minimize":"Maximize",document.fullscreenElement?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D","fullscreen")},Nt=1,Ei=[fo/2,mo/2],ti=1,oo=0,lo=0,Kn=0,pi=!1,oa=fo,as=mo,os=bt,B2=[{n:1,levels:12,mark:[169,755],poly:"47,975 47,585 69,570 227,557 293,593 293,975"},{n:2,levels:16,mark:[452,683],poly:"298,973 298,469 318,456 546,444 594,456 618,513 618,973"},{n:3,levels:14,mark:[738,738],poly:"620,974 620,581 650,543 828,531 866,543 866,974"}];function $m(){pi=innerWidth<innerHeight,oa=pi?898:fo,as=pi?1752:mo,os=pi?B2:bt,yc.classList.toggle("tall",pi),yc.style.width=oa+"px",yc.style.height=as+"px",Zm.setAttribute("viewBox","0 0 "+oa+" "+as),Zm.innerHTML=os.map(n=>'<polygon data-tower="'+n.n+'" points="'+n.poly+'"/>').join("")+(pi?'<path data-place="0" fill="transparent" style="cursor:pointer" d="M629 1025h136v100H629z"/><path data-place="1" fill="transparent" style="cursor:pointer" d="M794 1022h104v111H794z"/>':'<path data-place="0" fill="transparent" style="cursor:pointer" d="M1190 650h205v90h-205z"/><path data-place="1" fill="transparent" style="cursor:pointer" d="M1460 645h118v85h-118z"/>')}function Yd(){return Math.max(innerWidth/oa,innerHeight/as)}function xo(){let n=innerWidth,e=innerHeight;ti=Yd()*Nt,oo=ii(n/2-Ei[0]*ti,n-oa*ti,0),lo=ii(e/2-Ei[1]*ti,e-as*ti,0),Ei=[(n/2-oo)/ti,(e/2-lo)/ti],yc.style.transform="translate3d("+oo+"px,"+lo+"px,0) scale("+ti+")";for(let r of os)Qm(r.n,r.mark[0]*ti+oo,r.mark[1]*ti+lo);let t=Pe('[data-act="zoom:-1"]'),i=Pe('[data-act="reset"]');t&&(t.disabled=Nt<=1.001),i&&(i.hidden=Nt<1.005),Pe('[data-act="zoom:1"]')&&(Pe('[data-act="zoom:1"]').disabled=Nt>=2.999)}function Qm(n,e,t){let i=Pe("#mark"+n);if(!i)return;i.style.left=e+"px",i.style.top=t+"px";let r=pi&&Ue==="overview"?18:42;i.hidden=e<r||e>innerWidth-r||t<75||t>innerHeight-65,!i.hidden&&Ue==="overview"&&pi&&(i.style.left=ii(e,50,innerWidth-50)+"px")}function Cc(n,e,t,i=420){cancelAnimationFrame(Kn);let[r,s]=Ei,a=Nt,o=performance.now();function l(c){let h=Ar||i===0?1:1-Math.pow(1-ii((c-o)/i,0,1),3);Nt=a+(n-a)*h,Ei=[r+(e-r)*h,s+(t-s)*h],xo(),h<1&&(Kn=requestAnimationFrame(l))}Kn=requestAnimationFrame(l)}function wo(n=!1){let e=oa/2,t=as/2-(as-innerHeight/Yd())*(pi?.13:.31);if(n)return Cc(1,e,t);Nt=1,Ei=[e,t],xo()}function e0(n){let e=os.reduce((i,r)=>Math.abs(r.mark[0]-Ei[0])<Math.abs(i.mark[0]-Ei[0])?r:i,os[0]),t=os[(e.n-1+n+3)%3];Cc(Math.max(Nt,pi?1.85:1.55),...t.mark,640)}function So(n){Jm=n||0,la("#faces polygon, #points .pin").forEach(e=>e.classList.toggle("over",Number(e.dataset.tower)===Jm))}function t0(){hs.innerHTML=bt.map(n=>'<div class="pin-wrap" id="mark'+n.n+'"><button class="pin" data-act="tower:'+n.n+'" data-tower="'+n.n+'" aria-label="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0440\u043F\u0443\u0441 '+n.n+'">\u041A\u043E\u0440\u043F\u0443\u0441 '+n.n+"<i>"+_e("Plus")+"</i></button></div>").join("")}var Pn=new Map,Qe=null,i0=()=>{let[n,e]=[...Pn.values()];return Math.hypot(n[0]-e[0],n[1]-e[1])};Sr.addEventListener("pointerdown",n=>{n.button===0&&(cancelAnimationFrame(Kn),Sr.setPointerCapture(n.pointerId),Pn.set(n.pointerId,[n.clientX,n.clientY]),Pn.size===1?Qe={x:n.clientX,y:n.clientY,c:Ei.slice(),z:Nt,t:+n.target.dataset.tower,p:n.target.dataset.place,moved:!1}:Pn.size===2&&(Qe.start=i0(),Qe.z=Nt,Qe.moved=!0))});Sr.addEventListener("pointermove",n=>{if(!Pn.has(n.pointerId))return;if(Pn.set(n.pointerId,[n.clientX,n.clientY]),Pn.size>1){Nt=ii(Qe.z*i0()/Qe.start,1,3),xo();return}if(Qe.start)return;let e=n.clientX-Qe.x,t=n.clientY-Qe.y;if(Qe.orbit||Nt===1&&innerWidth/innerHeight>1.1&&Math.abs(e)>28){Qe.orbit?(se==null?void 0:se.mode)==="estate"&&se.rotate((Qe.prevX-n.clientX)*.006,(n.clientY-Qe.prevY)*.003):(Qe.orbit=!0,Qe.moved=!0,Zd()),Qe.prevX=n.clientX,Qe.prevY=n.clientY;return}Math.abs(e)+Math.abs(t)>5&&(Qe.moved=!0),Qe.moved&&(So(0),Sr.classList.add("dragging"),Ei=[Qe.c[0]-e/ti,Qe.c[1]-t/ti],xo())});function n0(n){Pn.delete(n.pointerId),!(!Qe||Pn.size)&&(Sr.classList.remove("dragging"),!Qe.moved&&n.type==="pointerup"?Qe.t?Hi("tower:"+Qe.t):Qe.p!==void 0&&Hi("place:"+Qe.p):Nt===1&&innerWidth/innerHeight<.95&&wo(!0),Qe=null)}Sr.addEventListener("pointerup",n0);Sr.addEventListener("pointercancel",n0);Sr.addEventListener("wheel",n=>{n.preventDefault();let e=ii(Nt*Math.exp(-n.deltaY*.0015),1,3),t=(1/Nt-1/e)/Yd();Cc(e,Ei[0]+(n.clientX-innerWidth/2)*t,Ei[1]+(n.clientY-innerHeight/2)*t,110)},{passive:!1});function ji(n,e){clearTimeout(vo),cancelAnimationFrame(Kn),us=!1,Vi.classList.remove("opening","focusmode","garage","firstLook","approach","inspecting"),un=!1,is=!1,Ue=n,Vi.dataset.view=Ue,qt.setAttribute("aria-label",e),Rn.hidden=!0,hs.className="",qt.innerHTML=hs.innerHTML=Ai.innerHTML="",po.innerHTML="",fi.open&&fi.close(),Er="",Mo(e)}var yo=Pe("#hall"),ca=Pe("#entrance"),_c=[[.321,.563],[.612,.486],[.828,.551]],Rc=.577,Tc=null;function Pc(){let n=innerWidth,e=innerHeight,t=Math.max(n/fo,e/mo),i=fo*t,r=mo*t,s=ii(n/2-Rc*i,n-i,0),a=(e-r)*.5;ca.style.cssText="width:"+i+"px;height:"+r+"px;left:"+s+"px;top:"+a+"px",yo.classList.toggle("draggable",i-n>45);for(let o=0;o<3;o++){let[l,c]=_c[o],h=Pe("#spot"+o);if(!h)continue;let d=s+i*l,u=a+r*c,p=o===1?101:n>850?90:27;h.style.left=ii(d,p,n-p)+"px",h.style.top=u+"px",h.hidden=d<p-75||d>n-p+75}}function zd(n){let e=(innerWidth/2-parseFloat(ca.style.left))/parseFloat(ca.style.width),t=_c.reduce((a,[o],l)=>Math.abs(o-e)<Math.abs(_c[a][0]-e)?l:a,0),i=_c[(t+n+3)%3][0],r=performance.now();cancelAnimationFrame(Kn);let s=a=>{let o=Ar?1:1-(1-ii((a-r)/510,0,1))**3;Rc=e+(i-e)*o,Pc(),o<1&&(Kn=requestAnimationFrame(s))};Kn=requestAnimationFrame(s)}yo.addEventListener("pointerdown",n=>{if(n.button!==0)return;let e=parseFloat(ca.style.width);cancelAnimationFrame(Kn),yo.setPointerCapture(n.pointerId),Tc={x:n.clientX,center:(innerWidth/2-parseFloat(ca.style.left))/e,w:e}});yo.addEventListener("pointermove",n=>{if(!Tc)return;let{w:e,x:t,center:i}=Tc;Rc=ii(i+(t-n.clientX)/e,innerWidth/2/e,1-innerWidth/2/e),Pc()});yo.addEventListener("lostpointercapture",()=>Tc=null);function H2(){ji("lobby","\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438 Riva Park"),se==null||se.hide(),Lt=-1,Tr=!1,Rc=.577,qt.innerHTML='<div class="intro arrival">'+Wi("\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0438 \u0443 \u043F\u0430\u0440\u043A\u0430")+"<h1>\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438</h1>"+Me("about","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435"+_e("ArrowUpRight"),"aboutlink")+'</div><div class="hall-swipe">'+Bt("look:-1","ChevronLeft","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u0441\u043B\u0435\u0432\u0430")+Bt("look:1","ChevronRight","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u0441\u043F\u0440\u0430\u0432\u0430")+"</div>",hs.innerHTML=[["lounge","\u041B\u0430\u0443\u043D\u0436"],["lift","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436"],["service","\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 24/7"]].map(([n,e],t)=>'<div class="spot" id="spot'+t+'" style="--i:'+t+'">'+Me(n,t===1?_e("Elevator")+e+"<i>"+_e("ArrowRight")+"</i>":"<i>"+_e("Plus")+"</i><span>"+e+"</span>","glass detailspot "+(t===1?"lift":"miniSpot"),e)+"</div>").join(""),Ai.innerHTML=qd(),dn(!1),Pc()}var rs=-1,Bd=-1,Mc,$e,bc=-1,Hd=n=>"00:"+String(Math.floor(n)).padStart(2,"0");function co(n=!1,e=0){ji("film","\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430 \u0434\u043E Riva Park"),Lt=-1,rs=-1,Mc=null,Bd=bc=-1,qt.innerHTML='<section class="filmcopy"><div class="eyebrow" id="chapterCount"></div><h1 id="chapterTitle"></h1><p id="chapterText"></p></section>',Ai.innerHTML='<nav class="cinema interactive" aria-label="\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park"><div class="timeline">'+Bt("pauseFilm","Pause","\u041F\u0430\u0443\u0437\u0430")+'<time id="elapsed">00:00</time><input type="range" aria-label="\u0412\u0440\u0435\u043C\u044F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438 \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0430\u0445" id="scrub" min="0" max="'+na+'" step=".01" value="0"><time>'+Hd(na)+"</time>"+Me("inspectFilm",_e("Rotate3d")+"<span>\u041E\u0441\u043C\u043E\u0442\u0440</span> 4D","glass pill inspectButton","\u041E\u0441\u043C\u043E\u0442\u0440 4D")+'</div><div class="jump">'+qn.map((r,s)=>Me("jump:"+s,"<i></i><span>"+r[2]+"</span>","",r[1]+", "+Hd(r[0]))).join("")+"</div></nav>",$e={mode:Pe(".inspectButton"),slider:Pe("#scrub"),title:Pe("#chapterTitle"),count:Pe("#chapterCount"),text:Pe("#chapterText"),pause:Pe(".timeline button"),buttons:la(".jump button"),time:Pe("#elapsed"),back:Pe("#horizon"),copy:Pe(".filmcopy")};let t;$e.slider.addEventListener("pointerdown",()=>{se!=null&&se.film&&(t=se.paused,se.filmTime(se.time,!0))});function i(){se!=null&&se.film&&t!==void 0&&(se.filmTime(+$e.slider.value,t),t=void 0)}$e.slider.addEventListener("pointerup",i),$e.slider.addEventListener("pointercancel",i),$e.slider.addEventListener("lostpointercapture",i),$e.slider.oninput=()=>{se!=null&&se.film&&se.filmTime(+$e.slider.value,se.paused)},r0(e),Ln({inspect:n,time:e}).catch(r=>{console.warn("3D",r),Ue==="film"&&ls()})}function r0(n){var s,a;if(Ue!=="film")return;let e=0;for(;e<qn.length-1&&n>=qn[e+1][0];)e++;if(e!==rs){rs=e;let o=qn[e];$e.title.textContent=o[1],$e.count.textContent="\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E   /   0"+(e+1)+" \u0438\u0437 0"+qn.length,$e.text.textContent=o[3],$e.buttons.forEach((l,c)=>{l.setAttribute("aria-current",c===rs?"step":"false"),l.classList.toggle("seen",c<rs)}),Ar||(a=(s=$e.copy).animate)==null||a.call(s,[{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:540,easing:"ease-out"})}Math.floor(n)!==Bd&&(Bd=Math.floor(n),$e.time.textContent=Hd(n));let t=!!(se!=null&&se.inspecting);t!==$e.inspect&&($e.inspect=t,Vi.classList.toggle("inspecting",t),$e.mode.setAttribute("aria-pressed",String(t)),$e.mode.innerHTML=t?_e("Play")+"\u041A \u0440\u043E\u043B\u0438\u043A\u0443":_e("Rotate3d")+"<span>\u041E\u0441\u043C\u043E\u0442\u0440</span> 4D",$e.mode.ariaLabel=$e.mode.title=t?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0440\u043E\u043B\u0438\u043A\u0443":"\u041E\u0441\u043C\u043E\u0442\u0440 4D",t?(po.innerHTML='<div class="tool-stack">'+Bt("zoom:1","Plus","\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C")+Bt("zoom:-1","Minus","\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C")+Bt("reset","RotateCcw","\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441","reset")+"</div>",Mo("\u041E\u0441\u043C\u043E\u0442\u0440 4D. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430. \u041F\u043E\u043B\u0437\u0443\u043D\u043E\u043A \u043C\u0435\u043D\u044F\u0435\u0442 \u044D\u0442\u0430\u043F \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430.")):po.innerHTML=""),t?$e.text.textContent="\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430. \u041C\u0435\u043D\u044F\u0439\u0442\u0435 \u0432\u0440\u0435\u043C\u044F \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 \u0432\u043D\u0438\u0437\u0443.":Mc!==(se==null?void 0:se.paused)&&($e.text.textContent=qn[e][3]);let i=!!(se!=null&&se.paused);Mc!==i&&(Mc=i,$e.pause.innerHTML=_e(i?"Play":"Pause"),$e.pause.title=$e.pause.ariaLabel=i?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430");let r=+(n<6.56);r!==bc&&(bc=r,$e.back.style.setProperty("--dawn",bc)),$e.slider.value=n,$e.slider.style.setProperty("--done",(n/na*100).toFixed(2)+"%")}function V2(n){let[e,t,i,r]=Ga[n-1];ji("sports",e+" \u043D\u0430 \u043A\u0440\u044B\u0448\u0435 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n),Lt=-1,qt.innerHTML=$n("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<section class="intro compact roofTitle">'+Wi("\u041A\u0440\u044B\u0448\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n)+"<h2>"+e+"</h2><p>"+r+" \xB7 "+i+"</p>"+Me("roofInfo:"+n,_e("Info")+"\u041E \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435","glass pill")+"</section>",Ai.innerHTML=bo(Ga.map(([s],a)=>["sports:"+(a+1),"Circle",s,a+1===n])),dn(),Ln({court:n})}function G2(n){let[e,t,i,r]=Ga[n-1];return Gi("\u041A\u0440\u044B\u0448\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n,e)+"<h3>"+i+" \xB7 "+r+"</h3><p>"+t+'</p><h3 class="spaced">\u041D\u0430\u0434 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u043E\u043C</h3><p class="description">\u041F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0435 \u0441\u0435\u0442\u043A\u0438. \u041F\u043E \u0443\u0433\u043B\u0430\u043C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0438, \u043F\u043E \u043A\u0440\u0430\u044F\u043C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u044B \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0443 \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435.</p><div class="architecture">'+Ga.map(([s],a)=>Me("sports:"+(a+1),"\u041A\u043E\u0440\u043F\u0443\u0441 "+(a+1)+"<span>"+s+"</span>"+_e(a===n-1?"Eye":"ArrowUpRight"))).join("")+"</div>"+Me("tower:"+n,_e("Building2")+"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436 \u0432 \u043A\u043E\u0440\u043F\u0443\u0441\u0435 "+n,"solid dark callout")+'<p class="note">\u041A\u043E\u043D\u0446\u0435\u043F\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0437\u043E\u043D \u0443\u0441\u043B\u043E\u0432\u043D\u044B.</p>'}function ls(n=!1){ji("overview","\u041E\u0431\u0437\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430"),se==null||se.hide(),Lt=-1,Tr=!1,$m(),t0(),dn(),n&&Vi.classList.add("firstLook"),qt.innerHTML='<div class="intro">'+Wi("\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0438 \u0443 \u043F\u0430\u0440\u043A\u0430")+"<h1>Riva Park</h1>"+ha("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u0440\u043F\u0443\u0441 \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430")+'</div><div class="swipe">'+Bt("move:-1","ChevronLeft","\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441")+Bt("move:1","ChevronRight","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441")+"</div>",qt.innerHTML+=Me("film",_e("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","glass pill replayFilm"),Ai.innerHTML=qd(),wo(),So(0)}function W2(){return Fd||(Fd=Promise.resolve().then(()=>(Gm(),Vm)).then(({Stage:n})=>se=new n(F2,{click:Hi,pinPosition:Qm,hover:$2,rooms:Y2,room:Z2,frame:r0,finish:()=>ls()}))),Fd}var Km=0;async function Ln(n={}){let e=Ue,t=++Km;se||await W2(),!(e!==Ue||t!==Km)&&(Ue==="tower"&&!us&&(n.play=!1),se.show({view:Ue,b:Ot,f:Ut,home:mt,place:Lt,room:ns,...n}),Ue==="tower"&&is&&se.facade(!0))}function Zd(n=-1){if(n===1)return s0(1,0);ji("estate","\u041C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430"),Lt=n,Tr=!0,Lt<0&&t0(),qt.innerHTML=(Lt>=0?$n("\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B"):"")+'<div class="intro compact">'+Wi(Lt<0?"3D-\u043C\u043E\u0434\u0435\u043B\u044C":"Riva Park")+"<h2>"+(Lt<0?"\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B":Xs[Lt].title)+"</h2>"+ha("\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C","Rotate3d")+"</div>",qt.innerHTML+=Me("sports:1",_e("ArrowUpRight")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","glass pill roofLink"),Ai.innerHTML=qd(),dn(),Ln()}var wc=["A","B","C"];function s0(n,e){ji("estate","\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433, \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+n),Lt=1,ho=n,Bi=e,Tr=!0,Vi.classList.add("garage"),dn(),qt.innerHTML=$n("\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B")+'<div class="deckSelector glass interactive" aria-label="\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430">'+[1,2,3].map(t=>Me("deck:"+t,"\u2212"+t,ho===t?"current":"","\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+t)).join("")+'</div><div class="intro compact"><div id="deckTitle"></div><button class="pill glass parkingInfo" data-act="place:1">'+_e("Info")+"\u041E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0435</button></div>",a0(),Ln({deck:ho,zone:Bi})}function a0(){let n=(ho-1)*120+Math.max(0,Bi-1)*40+1;Pe("#deckTitle").innerHTML=Wi("\u041F\u0430\u0440\u043A\u0438\u043D\u0433 \xB7 \u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+ho)+"<h2>"+(Bi?"\u0417\u043E\u043D\u0430 "+wc[Bi-1]+" \xB7 \u041A\u043E\u0440\u043F\u0443\u0441 "+Bi:"360 \u043C\u0435\u0441\u0442")+"</h2><p>"+(Bi?"\u041C\u0435\u0441\u0442\u0430 "+n+"\u2013"+(n+39)+" \xB7 4 \u0441 \u0437\u0430\u0440\u044F\u0434\u043A\u043E\u0439":"120 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 \xB7 12 \u0441 \u0437\u0430\u0440\u044F\u0434\u043A\u043E\u0439")+"</p>",hs.innerHTML=Bi?"":wc.map((e,t)=>'<div class="pin-wrap garagePin" id="mark'+(t+1)+'">'+Me("zone:"+(t+1),e,"glass circle","\u0417\u043E\u043D\u0430 "+e+", \u043A\u043E\u0440\u043F\u0443\u0441 "+(t+1))+"</div>").join(""),Ai.innerHTML=bo([["zone:0","LayoutGrid","\u0412\u0441\u0435 \u0437\u043E\u043D\u044B",!Bi],...wc.map((e,t)=>["zone:"+(t+1),"Car","\u0417\u043E\u043D\u0430 "+e,Bi===t+1])])}function j2(n){Bi=n,a0(),se==null||se.garageZone(n),Mo(Pe("#deckTitle").textContent)}function o0(n,e=!1){ss=n,Lt=-1;let t=ra[n];ji("build","\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430. "+t.title),un=e&&n<ra.length-1,qt.innerHTML=$n("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<div class="intro compact buildingStory">'+Wi("\u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \xB7 \u042D\u0442\u0430\u043F "+(n+1)+" \u0438\u0437 6")+"<h2>"+t.title+"</h2><p>"+t.text+'</p><div class="row">'+Me("report",_e("Info")+"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435","glass pill")+(ss===5?Me("estate","\u041A\u0432\u0430\u0440\u0442\u0430\u043B \u0432 3D","solid"):Me("playBuild",_e(un?"Pause":"Play")+(un?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437"),"glass pill auto"))+"</div></div>",Ai.innerHTML='<nav class="stages interactive" aria-label="\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430">'+ra.map((i,r)=>Me("build:"+r,"<i></i>"+i.name,r===n?"current":r<n?"before":"")).join("")+"</nav>",dn(),Ln({phase:ss}),l0()}function l0(){clearTimeout(vo),un&&(vo=setTimeout(()=>{Ue==="build"&&un&&o0(ss+1,!0)},6500))}function c0(){un=!un,Pe(".auto").innerHTML=_e(un?"Pause":"Play")+(un?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437"),l0()}function X2(){let n=ra[ss];return Gi("\u042D\u0442\u0430\u043F "+(ss+1)+" \u0438\u0437 6",n.title)+"<p>"+n.text+'</p><p class="description">'+n.detail+'</p><h3 class="spaced">\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</h3><div class="architecture">'+ra.map((e,t)=>Me("build:"+t,_e(t===ss?"Eye":"Layers")+e.title)).join("")+'</div><p class="note">\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0430\u0431\u043E\u0442 \u0432 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 Riva Park. \u0421\u0440\u043E\u043A\u0438 \u0438 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u044C \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043E\u0442\u0440\u0430\u0436\u0430\u0435\u0442.</p>'}function q2(){return'<div class="benefits">'+zf.map(([n,e,t],i)=>'<div class="benefit" style="--i:'+i+'">'+Xd(n)+"<div><h3>"+e+"</h3><p>"+t+"</p></div></div>").join("")+Me("skip","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436","solid")+"</div>"}var cs=()=>bt[Ot-1].levels;function Vd(n,e=!0){Ue==="overview"&&(Tr=!1),Ue==="estate"&&(Tr=!0);let t=Ue==="overview",i=os[n-1],r=t?[(oo+ti*i.mark[0])/innerWidth,(lo+ti*(pi?i.mark[1]:591-i.levels*15.3))/innerHeight,i.levels*(pi?33:31)*ti/innerHeight]:null;Ot=n,Ut=ii(Ut,1,cs()),ji("tower","\u041A\u043E\u0440\u043F\u0443\u0441 "+Ot),us=e,dn(!1),t&&e&&Vi.classList.add("approach"),qt.innerHTML=$n("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<div class="intro compact">'+Wi("Riva Park")+"<h2>\u041A\u043E\u0440\u043F\u0443\u0441 "+Ot+"</h2><p>"+cs()+" \u044D\u0442\u0430\u0436\u0435\u0439 \xB7 "+Xl(cs()*4)+'</p><div class="row">'+Me("facade",_e("Building2")+"<span>\u0424\u0430\u0441\u0430\u0434</span>","glass pill facade","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0444\u0430\u0441\u0430\u0434")+Me("replay",_e("Play")+"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","glass pill replay","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E")+'</div></div><div id="floorBox"></div>',e?(Vi.classList.add("opening"),Pe("#floorBox").innerHTML=q2(),vo=setTimeout(()=>{Ue==="tower"&&us&&Ec()},Ar?5300:7200)):Ec(),Ln({play:e,anchor:r})}function Ec(){clearTimeout(vo),us=!1,Vi.classList.remove("opening"),se==null||se.finishOpening();let n=Pe("#floorBox");n&&(n.innerHTML='<div class="levels"><h3>\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u0442\u0430\u0436</h3><div class="floorlist interactive">'+Array.from({length:cs()},(e,t)=>cs()-t).map(e=>Me("floor:"+e,e,"level","\u042D\u0442\u0430\u0436 "+e)).join("")+"</div></div>",Ai.innerHTML=ha("\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u044D\u0442\u0430\u0436 \u0434\u043E\u043C\u0430","MousePointer2"),Mo("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u0442\u0430\u0436 \u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u043B\u0438 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435"))}function Gd(n){let e=Ue==="tower"&&!Ar;Ut=ii(n,1,cs()),ji("floor","\u041A\u043E\u0440\u043F\u0443\u0441 "+Ot+", \u044D\u0442\u0430\u0436 "+Ut),dn(),hs.classList.toggle("separating",e),qt.innerHTML=$n("\u041A \u043A\u043E\u0440\u043F\u0443\u0441\u0443")+'<div class="intro compact">'+Wi("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ot)+'<div class="row"><h2>\u042D\u0442\u0430\u0436 '+Ut+'</h2><div class="row step">'+Bt("floor:"+(Ut-1),"ChevronDown","\u042D\u0442\u0430\u0436 \u043D\u0438\u0436\u0435","prev")+Bt("floor:"+(Ut+1),"ChevronUp","\u042D\u0442\u0430\u0436 \u0432\u044B\u0448\u0435","next")+"</div></div><p>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0439\u0442\u0438</p></div>",Pe(".prev").disabled=Ut===1,Pe(".next").disabled=Ut===cs(),hs.innerHTML=pr.map((t,i)=>{let r=wn(Ot,Ut,i);return'<div class="pin-wrap flatmark" id="mark'+(i+1)+'">'+Me("home:"+r.num,"<strong>"+r.areaText+"</strong><span>\u2116 "+r.num+" \xB7 "+r.label+'</span><span class="finishLabel">'+r.design.name+"</span>","flatpin glass")+"</div>"}).join(""),Ai.innerHTML=ha("\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u043B\u0430\u043D","Rotate3d"),Ln()}function Y2(n){Ai.innerHTML=bo(n.map(({name:e,icon:t},i)=>["room:"+i,t,e,Sc===i]))}function Z2(n){var r;Sc=n;let e=la('#bottom [data-act^="room:"]');e.forEach((s,a)=>{s.classList.toggle("active",a===n),s.setAttribute("aria-pressed",String(a===n))});let t=e[n];if(!t)return;Mo(t.textContent);let i=t.parentNode;i.scrollWidth>i.clientWidth&&((r=i.scrollTo)==null||r.call(i,{left:t.offsetLeft-(i.clientWidth-t.clientWidth)/2,behavior:Ar?"instant":"smooth"}))}function uo(n,e=!1){mt=Hn[n-1],Ot=mt.b,Ut=mt.f,e||(Sc=0),ns=Sc,ji("walk","\u0412\u043D\u0443\u0442\u0440\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u2116 "+n),dn(),qt.innerHTML=$n("\u041A \u044D\u0442\u0430\u0436\u0443")+'<div class="intro compact residence">'+Wi("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ot+" \xB7 \u042D\u0442\u0430\u0436 "+Ut)+"<h2>\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n+"</h2><p>"+mt.name+" \xB7 "+mt.areaText+" \xB7 \xAB"+mt.design.name+'\xBB</p><div class="row">'+Me("finish",_e("SwatchBook")+"\u041E\u0442\u0434\u0435\u043B\u043A\u0430","glass pill")+Me("plan",_e("LandPlot")+"\u041F\u043B\u0430\u043D","glass pill")+Bt("fav:"+n,"Heart","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","star")+'</div></div><div class="walkguide glass">'+_e("Footprints")+"<span>\u0422\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430 \xB7 \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043F\u043E\u043B, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0439\u0442\u0438</span></div>",po.insertAdjacentHTML("beforeend",Bt("help","CircleHelp","\u041A\u0430\u043A \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","walkhelp")),_o(),Ln()}function J2(){let{num:n}=mt;ji("home","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n),dn(),qt.innerHTML=$n("\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="intro compact apartment">'+Wi("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ot+" \xB7 \u042D\u0442\u0430\u0436 "+Ut)+"<h2>\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n+"</h2><p>"+mt.name+" \xB7 "+mt.areaText+"</p><p>\u0412\u0438\u0434 "+mt.view.toLowerCase()+'</p><div class="row">'+Me("inside",_e("Footprints")+"\u0412\u043E\u0439\u0442\u0438 \u0432 3D","solid")+Bt("fav:"+n,"Heart","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","star")+"</div></div>",Ai.innerHTML=ha("\u0412\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C","Rotate3d"),_o(),Ln()}var Wd=!1,h0="";function K2(n){Ue!=="tour"&&(Wd=Er==="styles",h0=Ue),ns=n,ji("tour","\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430, "+(ns===0?"\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F":"\u0441\u043F\u0430\u043B\u044C\u043D\u044F")),dn(),qt.innerHTML=$n(Wd?"\u041A \u043E\u0442\u0434\u0435\u043B\u043A\u0435":"\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="intro compact">'+Wi("\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \xB7 360\xB0")+"<h2>"+(ns===0?"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F":"\u0421\u043F\u0430\u043B\u044C\u043D\u044F")+"</h2>"+ha("\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","MoveHorizontal")+"</div>",Ai.innerHTML=bo([["tour:0","Sofa","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F",ns===0],["tour:1","BedDouble","\u0421\u043F\u0430\u043B\u044C\u043D\u044F",ns===1]]),Ln()}function $2(n,e,t){Rn.hidden=!0,Ue==="estate"&&Lt!==1&&So(n),Ue==="estate"&&Lt===1&&n&&e&&(Rn.innerHTML="\u0417\u043E\u043D\u0430 "+wc[n-1]+" \xB7 \u041A\u043E\u0440\u043F\u0443\u0441 "+n,Rn.hidden=!1,Rn.style.left=ii(e,93,innerWidth-93)+"px",Rn.style.top=Math.max(t,70)+"px"),Ue==="floor"&&la(".flatpin").forEach((i,r)=>i.classList.toggle("over",r+1===n)),Ue==="tower"&&!us&&(la(".level").forEach(i=>i.classList.toggle("over",i.dataset.act==="floor:"+n)),n&&e&&(Rn.innerHTML=n+" \u044D\u0442\u0430\u0436 \xB7 4 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",Rn.hidden=!1,Rn.style.left=ii(e,85,innerWidth-85)+"px",Rn.style.top=Math.max(t,70)+"px"))}function u0(){if(fi.open)return Jd();Ue==="tour"&&Wd?(h0==="walk"?uo(mt.num,!0):ls(),jd("styles")):Ue==="tour"||Ue==="home"?uo(mt.num,!0):Ue==="walk"?Gd(Ut):Ue==="floor"?Vd(Ot,!1):Ue==="tower"&&Tr||Ue==="estate"&&Lt>=0?Zd():(Ue==="tower"||Ue!=="overview")&&ls()}async function Q2(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(Vi.requestFullscreen)await Vi.requestFullscreen();else throw new Error}catch{Vi.classList.toggle("focusmode"),Pe(".fullscreen").innerHTML=_e(Vi.classList.contains("focusmode")?"Minimize":"Maximize")}}function Hi(n){let[e,t]=n.split(":"),i=+t;switch(e){case"film":return co();case"jump":se!=null&&se.film&&se.filmTime(qn[i][0],se.paused);return;case"inspectFilm":se!=null&&se.film&&se.inspectFilm(!se.inspecting);return;case"pauseFilm":se!=null&&se.inspecting?se.inspectFilm(!1):se!=null&&se.film&&se.filmTime(se.time,!se.paused);return;case"sports":return V2(i);case"area":case"amenity":return Sd(e,i);case"lobby":return H2();case"look":return zd(i);case"switch":return go=i,p0();case"visit":return Ot=go,Tr=!1,Gd(i);case"overview":return ls();case"build":return o0(Number.isFinite(i)?i:0);case"playBuild":return c0();case"deck":return s0(i,Bi);case"zone":return j2(i);case"facade":{us&&Ec(),is=!is,se==null||se.facade(is);let r=Pe(".facade"),s=is?"\u0420\u0430\u0437\u0440\u0435\u0437":"\u0424\u0430\u0441\u0430\u0434";r.innerHTML=_e(is?"Split":"Building2")+"<span>"+s+"</span>",r.title=r.ariaLabel="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C "+s.toLowerCase();return}case"compare":return uo(wn(Ot,Ut,(mt.i+1)%4).num);case"collection":return jd("catalog"),Ac("finish",i+1);case"estate":return Zd(Number.isFinite(i)?i:-1);case"tower":return Vd(i);case"floor":return Gd(i);case"home":return uo(i);case"plan":return J2();case"room":return se==null?void 0:se.goRoom(i);case"inside":return uo(mt.num,!0);case"tour":return K2(i);case"skip":return Ec();case"replay":return Vd(Ot,!0);case"move":return e0(i);case"fullscreen":return Q2();case"reset":return Ue==="overview"?wo(!0):se==null?void 0:se.reset();case"zoom":return Ue==="overview"?Cc(ii(Nt+i*.4,1,3),...Ei):se==null?void 0:se.zoom(i);case"back":return u0();case"fav":return z2(i);case"close":return Jd();case"filter":return Ac(t,Number(n.split(":")[2]));default:return jd(e,i)}}document.addEventListener("fullscreenchange",()=>{Pe(".fullscreen")&&(Pe(".fullscreen").innerHTML=_e(document.fullscreenElement?"Minimize":"Maximize"))});document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");e&&!e.disabled&&Hi(e.dataset.act)});document.addEventListener("pointerover",n=>{if(n.pointerType==="touch"||fi.open)return;let e=n.target.closest("[data-tower]");e&&!Pn.size&&So(+e.dataset.tower);let t=n.target.closest(".level,.flatpin");if(t&&se){let i=+t.dataset.act.split(":")[1];se.highlight(Ue==="tower"?i:Hn[i-1].i+1)}});document.addEventListener("pointerout",n=>{n.target.closest("[data-tower]")&&So(0),n.target.closest(".level,.flatpin")&&(se==null||se.highlight(0))});document.addEventListener("keydown",n=>{if(!fi.open){if(n.key==="Escape"&&(se!=null&&se.inspecting)){Hi("inspectFilm");return}if(n.key==="Escape"){Ue==="overview"&&Nt>1?wo(!0):u0();return}if(Ue==="film"){if(n.target.matches("input,button")||n.ctrlKey||n.altKey||n.metaKey)return;if(n.code==="Space"&&(n.preventDefault(),Hi("pauseFilm")),se!=null&&se.inspecting){(n.key==="+"||n.key==="=")&&Hi("zoom:1"),n.key==="-"&&Hi("zoom:-1");let e={ArrowUp:[0,.09],ArrowDown:[0,-.09],ArrowRight:[.13,0],ArrowLeft:[-.13,0]}[n.key];if(e){n.preventDefault(),se.rotate(...e);return}}n.key==="ArrowRight"&&Hi("jump:"+Math.min(rs+1,qn.length-1)),n.key==="ArrowLeft"&&Hi("jump:"+Math.max(0,rs-1));return}if(Ue==="walk"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&(se!=null&&se.walkKey(n.code,!0))){n.preventDefault();return}if(Ue==="lobby"){n.key==="ArrowRight"&&zd(1),n.key==="ArrowLeft"&&zd(-1);return}if((n.key==="+"||n.key==="=")&&Hi("zoom:1"),n.key==="-"&&Hi("zoom:-1"),n.key.startsWith("Arrow")){let e={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[n.key];if(!e)return;Ue==="overview"&&e[0]?e0(e[0]):se==null||se.rotate(e[0]*.15,e[1]*.08)}}});document.addEventListener("keyup",n=>se==null?void 0:se.walkKey(n.code,!1));window.addEventListener("blur",()=>se==null?void 0:se.stopWalk());document.addEventListener("visibilitychange",()=>{document.hidden&&(se==null||se.stopWalk()),se!=null&&se.film&&(se.reference=0)});window.addEventListener("resize",()=>{if(Ue==="overview"){let n=pi;$m(),Nt===1||pi!==n?wo():xo()}else Ue==="lobby"?Pc():se==null||se.resize()});function d0(){location.hash==="#park"?co(!0,39.3):location.hash==="#build"?co(!0,24.3):location.hash==="#4d"?co(!0):Ar||location.hash==="#overview"?ls():co()}window.addEventListener("hashchange",d0);d0();function Jd(){fi.open&&fi.close(),Er=""}fi.addEventListener("cancel",()=>Er="");fi.addEventListener("click",n=>{n.target===fi&&Jd()});function Gi(n,e,t=!1){return'<div class="panel-top">'+(t?Me("menu",_e("ChevronLeft")+"\u041C\u0435\u043D\u044E","menureturn"):Wi(n))+Me("close",_e("X"),"circle close","\u0417\u0430\u043A\u0440\u044B\u0442\u044C")+'</div><h2 id="modal-heading">'+e+"</h2>"}function ex(){let n=[["about","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435","Info"],["film","\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","Play"],["district","\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430","MapPin"],["sports:1","\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","Circle"],["estate:0","\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438","Trees"],["build","\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430","Layers3"],["styles","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","SwatchBook"],["lobby","\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438","DoorOpen"],["overview","\u041A\u043E\u0440\u043F\u0443\u0441\u0430","Building2"],["estate","3D-\u043C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430","Box"],["lift","\u0412\u044B\u0431\u043E\u0440 \u044D\u0442\u0430\u0436\u0430","Elevator"],["catalog","\u0412\u044B\u0431\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","LayoutGrid"],["favs","\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","Heart"]];return Gi("Riva Park","\u041C\u0435\u043D\u044E")+'<nav class="sections">'+n.map(([e,t,i])=>Me(e,_e(i)+t,"menulink")).join("")+'</nav><div class="subheading">\u0422\u0435\u0440\u0440\u0438\u0442\u043E\u0440\u0438\u044F \u0438 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B</div><div class="places">'+Xs.map((e,t)=>Me("place:"+t,Xd(t)+"<span>"+e.short+"</span>","feature")).join("")+"</div>"}var tx='<div class="metrics"><div><b>3</b>\u043A\u043E\u0440\u043F\u0443\u0441\u0430</div><div><b>168</b>\u043A\u0432\u0430\u0440\u0442\u0438\u0440</div><div><b>3,2 <small>\u043C</small></b>\u043F\u043E\u0442\u043E\u043B\u043A\u0438</div></div>';function ix(){return Gi("Riva Park","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435",!0)+'<img class="aboutpic" src="'+Pe("#panorama").src+'" alt="\u0412\u0438\u0434 \u043D\u0430 Riva Park \u0441 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430">'+tx+'<p>\u0422\u0440\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u043E\u044F\u0442 \u0432\u0434\u043E\u043B\u044C \u0437\u0435\u043B\u0451\u043D\u043E\u0433\u043E \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430. \u0421 \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043E\u043A\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u043D\u0430 \u0430\u043B\u043B\u0435\u044E \u0441 \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u0430\u043C\u0438, \u0441 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u0438\u0434\u0435\u043D \u043F\u0430\u0440\u043A. \u0412 \u043A\u0430\u0436\u0434\u043E\u043C \u0434\u043E\u043C\u0435 \u043F\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043D\u0430 \u044D\u0442\u0430\u0436\u0435.</p><div class="architecture">'+bt.map(n=>Me("tower:"+n.n,"<b>\u041A\u043E\u0440\u043F\u0443\u0441 "+n.n+"</b><span>"+n.levels+" \u044D\u0442\u0430\u0436\u0435\u0439 \xB7 "+Xl(n.levels*4)+"</span>"+_e("ArrowUpRight"))).join("")+'</div><h3>\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430</h3><p class="description">\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u0430\u043D \u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u043E\u0432\u044B\u043C \u043A\u0438\u0440\u043F\u0438\u0447\u043E\u043C. \u041D\u0430 \u0444\u0430\u0441\u0430\u0434\u0430\u0445 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0438 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0434\u043E\u043C\u043E\u0432 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438 \u0442\u0451\u043C\u043D\u043E\u0433\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0430 \u043E\u0431\u0440\u0430\u043C\u043B\u044F\u044E\u0442 \u0441\u0442\u0435\u043A\u043B\u043E. \u0412\u0441\u0435 \u0442\u0440\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u043E\u044F\u0442 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0441 \u0432\u0445\u043E\u0434\u0430\u043C\u0438 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0430\u0434\u0430.</p>'+Me("build",_e("Layers")+"\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430","solid border callout")+Me("film",_e("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","solid border callout")+'<h3 class="spaced">\u0427\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u043E\u043C\u043E\u043C</h3><p class="description">\u0412 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 \u0440\u0430\u0439\u043E\u043D\u0430 \u2014 \u0434\u0432\u0435 \u0448\u043A\u043E\u043B\u044B \u0438 \u0434\u0432\u0430 \u0434\u0435\u0442\u0441\u043A\u0438\u0445 \u0441\u0430\u0434\u0430. \u0412\u0434\u043E\u043B\u044C \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0441\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442, \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u043D\u0438\u043A\u0430 \u0438 \u0430\u043F\u0442\u0435\u043A\u0430. \u0414\u0430\u043B\u044C\u0448\u0435, \u0437\u0430 \u043F\u0430\u0440\u043A\u043E\u043C, \u2014 \u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430 \u0438 \u0440\u043E\u0434\u0434\u043E\u043C. \u041F\u0443\u043D\u043A\u0442\u044B \u0432\u044B\u0434\u0430\u0447\u0438 Wildberries, Ozon \u0438 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0430\u0440\u043A\u0435\u0442\u0430 \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u044B \u043C\u0435\u0436\u0434\u0443 \u0442\u0440\u0435\u043C\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u043C\u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430\u043C\u0438.</p>'+Me("district",_e("MapPin")+"\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u0440\u0430\u0439\u043E\u043D\u0430","solid border callout")+'<h3 class="spaced">\u0414\u0432\u043E\u0440 \u0438 \u043A\u0440\u044B\u0448\u0438</h3><p class="description">\u0414\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0432 \u0441\u0430\u0434\u0443 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0436\u043A\u043E\u0439. \u041D\u0430 \u043A\u0440\u044B\u0448\u0435 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C \u0432 \u043C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B, \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u2014 \u0432 \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B, \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u2014 \u0432 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B.</p>'+Me("estate:0",_e("Trees")+"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438","solid border callout")+Me("sports:1",_e("Circle")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","solid border callout")+'<h3 class="spaced">\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0441 \u043E\u0442\u0434\u0435\u043B\u043A\u043E\u0439</h3><p class="description">\u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u043E\u0442 45,6 \u0434\u043E 94,8 \u043C\xB2. \u0412 \u043A\u0443\u0445\u043D\u0435-\u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043E\u0441\u0442\u0440\u043E\u0432 \u0438 \u0437\u043E\u043D\u0443 \u043E\u0442\u0434\u044B\u0445\u0430, \u0430 \u0432 \u0442\u0440\u0451\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u043E\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0435 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0432\u0442\u043E\u0440\u0443\u044E \u0441\u043F\u0430\u043B\u044C\u043D\u044E \u043F\u043E\u0434 \u0434\u0435\u0442\u0441\u043A\u0443\u044E \u0438\u043B\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442.</p>'+Me("styles",_e("SwatchBook")+"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441\u0442\u0438\u043B\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout")+'<h3 class="spaced">\u041F\u0443\u0442\u044C \u0434\u043E\u043C\u043E\u0439</h3><p class="description">\u0421 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0432 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043B\u043E\u0431\u0431\u0438 \u0441 \u0437\u043E\u043D\u043E\u0439 \u0434\u043B\u044F \u0432\u0441\u0442\u0440\u0435\u0447. \u0418\u0437 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0433\u043E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430 \u043B\u0438\u0444\u0442 \u0438\u0434\u0451\u0442 \u043F\u0440\u044F\u043C\u043E \u043D\u0430 \u0436\u0438\u043B\u044B\u0435 \u044D\u0442\u0430\u0436\u0438. \u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0441 \u0434\u0435\u0442\u0441\u043A\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u043E\u0439 \u043D\u0435\u0442 \u0441\u043A\u0432\u043E\u0437\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043C\u0430\u0448\u0438\u043D.</p><h3 class="spaced">\u041F\u0430\u0440\u043A\u0438\u043D\u0433 \u043D\u0430 360 \u043C\u0435\u0441\u0442</h3><p class="description">\u041A \u043A\u0430\u0436\u0434\u043E\u043C\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0443 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u0435\u0442 \u0441\u0432\u043E\u044F \u0437\u043E\u043D\u0430 \u043D\u0430 \u0442\u0440\u0451\u0445 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u044F\u0445. \u0418\u0437 120 \u043C\u0435\u0441\u0442 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 12 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u044B \u0437\u0430\u0440\u044F\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u043C\u0438.</p>'+Me("place:1",_e("CircleParking")+"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430","solid border callout")+'<div class="linkrow">'+Me("estate",_e("Box")+"\u041C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430","solid dark")+Me("catalog","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","solid border")+'</div><p class="note">Riva Park \u2014 \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442. \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0432\u0438\u0434\u044B \u0438\u0437 \u043E\u043A\u043E\u043D, \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0438 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p>'}function p0(){let n=bt[go-1];Pe("#liftOptions").innerHTML='<div class="switches">'+bt.map(e=>Me("switch:"+e.n,"\u041A\u043E\u0440\u043F\u0443\u0441 "+e.n,e.n===go?"current":"")).join("")+'</div><div class="liftmeta"><b>'+n.levels+' \u044D\u0442\u0430\u0436\u0435\u0439</b><span>\u041F\u043E 4 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043D\u0430 \u044D\u0442\u0430\u0436\u0435</span></div><div class="buttonsLift">'+Array.from({length:n.levels},(e,t)=>t+1).map(e=>Me("visit:"+e,e,"","\u042D\u0442\u0430\u0436 "+e+", \u043A\u043E\u0440\u043F\u0443\u0441 "+n.n)).join("")+'</div><p class="description">\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u044D\u0442\u0430\u0436, \u0437\u0430\u0442\u0435\u043C \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0435\u0451 \u0438\u0437\u043D\u0443\u0442\u0440\u0438.</p>'+Me("tower:"+n.n,_e("Box")+"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u043E\u0440\u043F\u0443\u0441 \u0432 3D","solid dark callout")+'<div class="architecture">'+Me("place:1",_e("CircleParking")+"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433<span>\u22121, \u22122, \u22123</span>"+_e("ChevronRight"))+"</div>"}function nx(n){let e=n==="service";return Gi("\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438",e?"\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 24/7":"\u041B\u0430\u0443\u043D\u0436 \u0443 \u043E\u043A\u043D\u0430")+'<div class="detailphoto '+n+'"><img src="'+ca.src+'" alt="'+(e?"\u0421\u0442\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430":"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0432 \u043B\u043E\u0431\u0431\u0438")+'"></div>'+(e?'<h3>\u0421\u0442\u043E\u0439\u043A\u0430 \u0443 \u0432\u0445\u043E\u0434\u0430</h3><p class="description">\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442 \u0433\u043E\u0441\u0442\u0435\u0439, \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u0442\u0430\u043A\u0441\u0438 \u0438 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0443. \u0425\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043E \u0437\u0430 \u0441\u0442\u043E\u0439\u043A\u043E\u0439, \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0438\u0444\u0442\u0430\u043C\u0438.</p><h3 class="spaced">\u0414\u043E\u0441\u0442\u0443\u043F \u0432 \u0434\u043E\u043C</h3><p class="description">\u0416\u0438\u0442\u0435\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u044C \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u043C \u043A\u043B\u044E\u0447\u043E\u043C. \u0414\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0443 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430.</p>':'<h3>\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0434\u043B\u044F \u0436\u0438\u0442\u0435\u043B\u0435\u0439</h3><p class="description">\u041C\u044F\u0433\u043A\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430 \u0443 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u0443\u044E \u0430\u043B\u043B\u0435\u044E. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u0442\u044C \u0433\u043E\u0441\u0442\u0435\u0439 \u0438\u043B\u0438 \u0434\u043E\u0436\u0434\u0430\u0442\u044C\u0441\u044F \u043C\u0430\u0448\u0438\u043D\u044B. \u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0440\u0435\u0441\u043B\u0430\u043C\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0434\u043B\u044F \u0437\u0430\u0440\u044F\u0434\u043A\u0438.</p><h3 class="spaced">\u041A\u0430\u043C\u0435\u043D\u044C \u0438 \u0434\u0435\u0440\u0435\u0432\u043E</h3><p class="description">\u0422\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D \u043D\u0430 \u0441\u0442\u0435\u043D\u0430\u0445 \u0441\u043E\u0447\u0435\u0442\u0430\u0435\u0442\u0441\u044F \u0441 \u043E\u0440\u0435\u0445\u043E\u0432\u044B\u043C\u0438 \u043F\u0430\u043D\u0435\u043B\u044F\u043C\u0438. \u0414\u043D\u0451\u043C \u0441\u0432\u0435\u0442 \u043F\u043E\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u043E\u043A\u043D\u0430 \u043F\u043E \u0432\u0441\u0435\u0439 \u0432\u044B\u0441\u043E\u0442\u0435 \u043B\u043E\u0431\u0431\u0438, \u0430 \u0432\u0435\u0447\u0435\u0440\u043E\u043C \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u0430\u044F \u0438\u043D\u0441\u0442\u0430\u043B\u043B\u044F\u0446\u0438\u044F \u0438\u0437 \u0441\u0442\u0435\u043A\u043B\u0430.</p>')+'<div class="linkrow">'+Me("lift",_e("Elevator")+"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436","solid dark")+Me(e?"lounge":"service",e?"\u041B\u0430\u0443\u043D\u0436":"\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436","solid border")+"</div>"}function rx(){return Gi("Riva Park","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",!0)+"<p>\u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B.</p>"+Gl.map((n,e)=>'<div class="collection"><h3>'+n.name+"</h3>"+sx(n)+"<p>"+n.mood+"</p>"+Me("collection:"+e,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \xB7 "+n.name,"solid border")+"</div>").join("")+Me("tour:0",_e("View")+"\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \u0432 360\xB0","solid dark callout")+'<p class="note">\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u0430 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 \u043E\u0434\u0438\u043D \u043F\u0440\u0438\u043C\u0435\u0440 \u043C\u0435\u0431\u043B\u0438\u0440\u043E\u0432\u043A\u0438. \u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.</p>'}function sx(n){return'<div class="samples '+n.map+'">'+n.materials.map((e,t)=>'<div><i class="swatch texture'+t+'"></i>'+e+"</div>").join("")+"</div>"}function ax(){let n=mt.design,e=[[34.2,18.5,0,6.1,13.6],[37.6,18.4,16.9,6.4,15.5],[30.4,16.8,0,5.6,11.4],[20.1,12.9,0,4.6,8]][mt.i],t=["\u041A\u0443\u0445\u043D\u044F-\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0414\u0435\u0442\u0441\u043A\u0430\u044F","\u0412\u0430\u043D\u043D\u0430\u044F","\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F \u0438 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435"];return Gi("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ot+" \xB7 \u042D\u0442\u0430\u0436 "+Ut,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+mt.num)+'<div class="summaryFlat"><strong>'+mt.name+" \xB7 "+mt.areaText+"</strong><span>\u041F\u043E\u0442\u043E\u043B\u043A\u0438 3,2 \u043C \xB7 \u0412\u0438\u0434 "+mt.view.toLowerCase()+"</span></div><h3>\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \xAB"+n.name+'\xBB</h3><p class="description">'+n.mood+'</p><p class="scheme"><i style="background:'+n.accent+'"></i>\u0422\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u2014 '+n.textile+" \xB7 \u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \xAB"+n.lamp+"\xBB</p>"+Me("compare",_e("DoorOpen")+"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+wn(Ot,Ut,(mt.i+1)%4).num,"solid border")+'<h3 class="spaced">\u041E\u0442\u0434\u0435\u043B\u043A\u0430 \u043E\u0442 \u0437\u0430\u0441\u0442\u0440\u043E\u0439\u0449\u0438\u043A\u0430</h3><p class="description">\u0412 \u0447\u0438\u0441\u0442\u043E\u0432\u0443\u044E \u043E\u0442\u0434\u0435\u043B\u043A\u0443 \u0432\u0445\u043E\u0434\u044F\u0442 \u043E\u043A\u0440\u0430\u0441\u043A\u0430 \u0441\u0442\u0435\u043D, \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u0434\u0432\u0435\u0440\u0438, \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442, \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0438 \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0431\u0440\u0430\u0437\u0435\u0446, \u0447\u0442\u043E\u0431\u044B \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438.</p><div class="finishes '+n.map+'">'+Ff(n).map(([i,r,s,a])=>'<details><summary><i class="swatch texture'+a+'"></i><span>'+i+"<small>"+r+"</small></span>"+_e("ChevronDown")+"</summary><p>"+s+"</p></details>").join("")+'</div><p>\u041A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u0433\u0430\u0440\u043D\u0438\u0442\u0443\u0440 \u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043A\u0430\u043A \u043E\u043F\u0446\u0438\u044F. \u041C\u0435\u0431\u0435\u043B\u044C, \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440 \u0432 3D \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u043E\u0431\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.</p><h3 class="spaced">\u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0439</h3><dl class="areas">'+e.map((i,r)=>i?"<div><dt>"+t[r]+"</dt><dd>"+i.toFixed(1).replace(".",",")+" \u043C\xB2</dd></div>":"").join("")+'</dl><div class="linkrow">'+Me("plan",_e("LandPlot")+"\u041F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430","solid dark")+Me("close","\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","solid border")+"</div>"+Me("styles",_e("SwatchBook")+"\u0412\u0441\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout")+'<p class="note">\u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F Riva Park. \u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435, \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u0438 \u0432\u0438\u0434\u044B \u0438\u0437 \u043E\u043A\u043E\u043D \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p>'}function ox(){return Gi("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u0432 3D","\u041A\u0430\u043A \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="instructions">'+[["Hand","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."],["Footprints","\u041F\u0440\u043E\u0439\u0442\u0438","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u043D\u0430 \u043F\u043E\u043B\u0443. \u041D\u0430 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 W, A, S, D \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438."],["DoorOpen","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043D\u0438\u0437\u0443 \u044D\u043A\u0440\u0430\u043D\u0430. \u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u043B\u0435\u043D\u0442\u0443 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443."],["Scan","\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438","\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043E\u043B\u0451\u0441\u0438\u043A\u043E \u043C\u044B\u0448\u0438, \u0436\u0435\u0441\u0442 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0438 \xAB+\xBB \u0438 \xAB\u2212\xBB. \u041A\u0440\u0443\u0433\u043E\u0432\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0435\u0440\u043D\u0451\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u043A\u043E\u043C\u043D\u0430\u0442\u044B."]].map(([n,e,t])=>"<div>"+_e(n)+"<div><h3>"+e+"</h3><p>"+t+"</p></div></div>").join("")+"</div>"+Me("close","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","solid dark callout")}function lx(n){let e=Xs[n],[t,i,r,s]=fm[n];return Gi("Riva Park",e.title,!0)+Xd(n,"large")+'<div class="row pagers">'+Xs.map((a,o)=>Me("place:"+o,_e(a.icon),o===n?"current":"",a.title)).join("")+"</div><h3>"+e.subtitle+'</h3><p class="description">'+e.text+"</p>"+Me(n===3?"catalog":"estate:"+n,_e(n===3?"LayoutGrid":"Box")+e.action,"solid dark callout")+'<h3 class="spaced">'+t+'</h3><p class="description">'+i+'</p><h3 class="spaced">'+r+'</h3><p class="description">'+s+"</p>"+(n===0?Me("sports:1",_e("Circle")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","solid border callout")+Me("district",_e("MapPin")+"\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430","solid border callout"):"")+(n===1?'<p class="note">\u0421\u0445\u0435\u043C\u0430 \u0438 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043C\u0435\u0441\u0442 \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u044B \u0434\u043B\u044F \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438.</p>':"")+(n===3?Me("styles",_e("SwatchBook")+"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout"):"")}function jd(n,e){["district","roofInfo","styles","report","menu","place","favs","about","catalog","lounge","service","lift","finish","help"].includes(n)&&(Ue==="build"&&un&&c0(),se==null||se.stopWalk(),Er=n,fi.dataset.type=n,n==="styles"&&(Si.innerHTML=rx()),n==="report"&&(Si.innerHTML=X2()+Me("film",_e("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","solid border callout")),n==="district"&&(Si.innerHTML=Gi("Riva Park","\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",!0)+pm(),Sd("area",0)),n==="roofInfo"&&(Si.innerHTML=G2(e)),n==="menu"&&(Si.innerHTML=ex()),n==="about"&&(Si.innerHTML=ix()),n==="place"&&(Si.innerHTML=lx(e)),(n==="lounge"||n==="service")&&(Si.innerHTML=nx(n)),n==="finish"&&(Si.innerHTML=ax()),n==="help"&&(Si.innerHTML=ox()),n==="lift"&&(go=Ot,Si.innerHTML=Gi("\u041B\u0438\u0444\u0442\u043E\u0432\u043E\u0439 \u0445\u043E\u043B\u043B","\u0412\u044B\u0431\u043E\u0440 \u044D\u0442\u0430\u0436\u0430")+'<div id="liftOptions"></div>',p0()),(n==="catalog"||n==="favs")&&(n==="catalog"&&(Ti={b:0,rooms:0,f:0,finish:0}),Si.innerHTML=Gi("Riva Park",n==="favs"?"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435":"\u0412\u044B\u0431\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B")+(n==="catalog"?'<div id="filters"></div>':'<p class="favdesc">\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B</p>')+'<div id="results"></div>',n==="catalog"&&f0(),Kd()),fi.open||fi.showModal(),Si.scrollTop=0,fi.scrollTop=0,Pe(".close").focus({preventScroll:!0}))}function Ac(n,e){Ti[n]=e,n==="b"&&e>0&&Ti.f>bt[e-1].levels&&(Ti.f=0),f0(),Kd()}function f0(){let n=(t,i,r)=>'<div class="selection"><label>'+i+'</label><div class="chips">'+[r,1,2,3].map((s,a)=>Me("filter:"+t+":"+a,s,Ti[t]===a?"current":"")).join("")+"</div></div>",e=Ti.b?bt[Ti.b-1].levels:16;Pe("#filters").innerHTML=n("b","\u041A\u043E\u0440\u043F\u0443\u0441","\u0412\u0441\u0435")+n("rooms","\u041A\u043E\u043C\u043D\u0430\u0442","\u0412\u0441\u0435")+'<div class="selection"><label for="selectFloor">\u042D\u0442\u0430\u0436</label><div class="select"><select id="selectFloor"><option value="0">\u041B\u044E\u0431\u043E\u0439</option>'+Array.from({length:e},(t,i)=>'<option value="'+(i+1)+'" '+(Ti.f===i+1?"selected":"")+">"+(i+1)+"</option>").join("")+"</select>"+_e("ChevronDown")+"</div></div>",Pe("#filters").insertAdjacentHTML("beforeend",'<div class="selection"><label for="selectFinish">\u041E\u0442\u0434\u0435\u043B\u043A\u0430</label><div class="select"><select id="selectFinish"><option value="0">\u041B\u044E\u0431\u0430\u044F</option>'+Gl.map((t,i)=>'<option value="'+(i+1)+'" '+(Ti.finish===i+1?"selected":"")+">"+t.name+"</option>").join("")+"</select>"+_e("ChevronDown")+"</div></div>"),Pe("#selectFinish").onchange=t=>Ac("finish",Number(t.target.value)),Pe("#selectFloor").onchange=t=>Ac("f",Number(t.target.value))}function cx(n){let e=n.w*6,t=46.8,i=n.rooms===1?19.5:22.5,r=n.rooms===3?45:i;return'<svg viewBox="-2 -2 '+(e+4)+" "+(t+4)+'" class="mini" aria-hidden="true"><rect width="'+e+'" height="'+t+'" fill="#eee7da" stroke="currentColor" stroke-width="1.8"/><path d="M0 15.6H'+(i-4)+" M16 0V6M16 10V15.6 M"+i+" 16V46.8 "+(n.rooms===3?"M22 15.6H41 M45 16V46.8":"")+'" fill="none" stroke="currentColor" stroke-width="1.3"/><g fill="#c6b294"><path d="M4 20h11v14H4z M'+(r+3)+" 25h5v15h-5z M"+(e-15)+' 2h13v4h-13z"/><circle cx="'+(e-12)+'" cy="12" r="4"/>'+(n.rooms===3?'<rect x="26" y="20" width="12" height="14"/>':"")+'</g><path d="M2 46.8H'+(e-2)+'" stroke="#719096" stroke-width="1.4" stroke-dasharray="9 3"/></svg>'}function Kd(){let n=Er==="favs"?[...Jn].map(e=>Hn[e-1]):Hn.filter(e=>Object.keys(Ti).every(t=>!Ti[t]||Ti[t]===(t==="finish"?e.design.index+1:e[t])));Pe("#results").innerHTML='<div class="resultbar" aria-live="polite">'+Xl(n.length)+(Er==="catalog"&&Object.values(Ti).some(Boolean)?Me("catalog","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","clear"):"")+"</div>"+(n.length?n.map(e=>'<div class="result">'+Me("home:"+e.num,cx(e)+'<span class="property"><b>'+e.label+" \xB7 "+e.areaText+"</b><span>\u041A\u043E\u0440\u043F\u0443\u0441 "+e.b+" \xB7 \u042D\u0442\u0430\u0436 "+e.f+" \xB7 \u2116 "+e.num+'</span><span class="sampleName"><i style="background:'+e.design.accent+'"></i>'+e.design.name+" \xB7 "+e.design.textile+"</span></span>","viewhome","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u2116 "+e.num+" \u0432 3D")+Me("fav:"+e.num,_e("Heart"),"circle star","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435")+"</div>").join(""):'<div class="empty">'+_e("Heart")+"<h3>\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0430\u0448\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B</h3><p>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0435\u0440\u0434\u0446\u0435 \u0443 \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u0432\u0448\u0435\u0439\u0441\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0438.</p>"+Me("catalog","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","solid dark")+"</div>"),_o()}if(!Ar&&matchMedia("(hover: hover)").matches){let n=null,e=0,t,i;document.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let s=r.target.closest(".glass,.dock,.pin,.choose,.level,.buttonsLift button,.switches button");n&&s!==n&&(n.style.removeProperty("--light-x"),n.style.removeProperty("--light-y")),n=s,s&&(t=r.clientX,i=r.clientY,e||(e=requestAnimationFrame(()=>{if(e=0,!n)return;let a=n.getBoundingClientRect();n.style.setProperty("--light-x",t-a.left+"px"),n.style.setProperty("--light-y",i-a.top+"px")})))},{passive:!0})}Promise.resolve().then(()=>(Ym(),k2)).catch(()=>{});})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
