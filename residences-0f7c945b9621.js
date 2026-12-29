(()=>{var C0=Object.defineProperty;var Et=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var R0=(n,e)=>{for(var t in e)C0(n,t,{get:e[t],enumerable:!0})};function qs(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Yt[255&n]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[255&e]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[63&t|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[255&i]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function Bt(n,e,t){return Math.max(e,Math.min(t,n))}function c1(n,e){return(n%e+e)%e}function Zc(n,e,t){return(1-t)*n+t*e}function va(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ci(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}function Nf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function h1(){let n=Da("canvas");return n.style.display="block",n}function Ea(n){n in yp||(yp[n]=!0,console.warn(n))}function jn(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Us(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}function Kc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?lu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Qc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Or.fromArray(n,s);let o=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=e.dot(Or),c=t.dot(Or),h=i.dot(Or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}function b1(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Jo(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,jo),n.getVertexPosition(l,Xo),n.getVertexPosition(c,qo);let h=(function(u,d,p,f,v,m,g,x){let y;if(y=d.side===1?f.intersectTriangle(g,m,v,!0,x):f.intersectTriangle(v,m,g,d.side===0,x),y===null)return null;Zo.copy(x),Zo.applyMatrix4(u.matrixWorld);let _=p.ray.origin.distanceTo(Zo);return _<p.near||_>p.far?null:{distance:_,point:Zo.clone(),object:u}})(n,e,t,i,jo,Xo,qo,kp);if(h){let u=new z;pr.getBarycoord(kp,jo,Xo,qo,u),r&&(h.uv=pr.getInterpolatedAttribute(r,o,l,c,u,new fe)),s&&(h.uv1=pr.getInterpolatedAttribute(s,o,l,c,u,new fe)),a&&(h.normal=pr.getInterpolatedAttribute(a,o,l,c,u,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};pr.getNormal(jo,Xo,qo,d.normal),h.face=d,h.barycoord=u}return h}function Hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=Hs(n[t]);for(let r in i)e[r]=i[r]}return e}function Of(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}function Ff(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function E1(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),u;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)u=n.FLOAT;else if(o instanceof Uint16Array)u=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=n.SHORT;else if(o instanceof Uint32Array)u=n.UNSIGNED_INT;else if(o instanceof Int32Array)u=n.INT;else if(o instanceof Int8Array)u=n.BYTE;else if(o instanceof Uint8Array)u=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=n.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((u,d)=>u.start-d.start));let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}function C1(n,e,t,i,r,s,a){let o=new Ne(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function f(m){let g=m.isScene===!0?m.background:null;return g&&g.isTexture&&(g=(m.backgroundBlurriness>0?t:e).get(g)),g}function v(m,g){m.getRGB($o,Of(n)),i.buffers.color.setClear($o.r,$o.g,$o.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),h=g,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,v(o,h)},render:function(m){let g=!1,x=f(m);x===null?v(o,h):x&&x.isColor&&(v(x,1),g=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,g){let x=f(g);x&&(x.isCubeTexture||x.mapping===Bl)?(c===void 0&&(c=new ct(new xt(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Hs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,_,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Br.copy(g.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Br)),c.material.toneMapped=Ye.getTransfer(x.colorSpace)!==Qe,u===x&&d===x.version&&p===n.toneMapping||(c.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ct(new ka(2,2),new ki({name:"BackgroundMaterial",uniforms:Hs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(x.colorSpace)!==Qe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),u===x&&d===x.version&&p===n.toneMapping||(l.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function R1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(g){return n.bindVertexArray(g)}function l(g){return n.deleteVertexArray(g)}function c(g){let x=[],y=[],_=[];for(let E=0;E<t;E++)x[E]=0,y[E]=0,_[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:y,attributeDivisors:_,object:g,attributes:{},index:null}}function h(){let g=s.newAttributes;for(let x=0,y=g.length;x<y;x++)g[x]=0}function u(g){d(g,0)}function d(g,x){let y=s.newAttributes,_=s.enabledAttributes,E=s.attributeDivisors;y[g]=1,_[g]===0&&(n.enableVertexAttribArray(g),_[g]=1),E[g]!==x&&(n.vertexAttribDivisor(g,x),E[g]=x)}function p(){let g=s.newAttributes,x=s.enabledAttributes;for(let y=0,_=x.length;y<_;y++)x[y]!==g[y]&&(n.disableVertexAttribArray(y),x[y]=0)}function f(g,x,y,_,E,R,I){I===!0?n.vertexAttribIPointer(g,x,y,E,R):n.vertexAttribPointer(g,x,y,_,E,R)}function v(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,x,y,_,E){let R=!1,I=(function(C,T,P){let O=P.wireframe===!0,S=i[C.id];S===void 0&&(S={},i[C.id]=S);let V=S[T.id];V===void 0&&(V={},S[T.id]=V);let U=V[O];return U===void 0&&(U=c(n.createVertexArray()),V[O]=U),U})(_,y,x);s!==I&&(s=I,o(s.object)),R=(function(C,T,P,O){let S=s.attributes,V=T.attributes,U=0,W=P.getAttributes();for(let X in W)if(W[X].location>=0){let $=S[X],ee=V[X];if(ee===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor)),$===void 0||$.attribute!==ee||ee&&$.data!==ee.data)return!0;U++}return s.attributesNum!==U||s.index!==O})(g,_,y,E),R&&(function(C,T,P,O){let S={},V=T.attributes,U=0,W=P.getAttributes();for(let X in W)if(W[X].location>=0){let $=V[X];$===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let ee={};ee.attribute=$,$&&$.data&&(ee.data=$.data),S[X]=ee,U++}s.attributes=S,s.attributesNum=U,s.index=O})(g,_,y,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(R||a)&&(a=!1,(function(C,T,P,O){h();let S=O.attributes,V=P.getAttributes(),U=T.defaultAttributeValues;for(let W in V){let X=V[W];if(X.location>=0){let $=S[W];if($===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&($=C.instanceColor)),$!==void 0){let ee=$.normalized,se=$.itemSize,ue=e.get($);if(ue===void 0)continue;let ie=ue.buffer,oe=ue.type,ce=ue.bytesPerElement,pe=oe===n.INT||oe===n.UNSIGNED_INT||$.gpuType===id;if($.isInterleavedBufferAttribute){let me=$.data,N=me.stride,D=$.offset;if(me.isInstancedInterleavedBuffer){for(let H=0;H<X.locationSize;H++)d(X.location+H,me.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let H=0;H<X.locationSize;H++)u(X.location+H);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let H=0;H<X.locationSize;H++)f(X.location+H,se/X.locationSize,oe,ee,N*ce,(D+se/X.locationSize*H)*ce,pe)}else{if($.isInstancedBufferAttribute){for(let me=0;me<X.locationSize;me++)d(X.location+me,$.meshPerAttribute);C.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<X.locationSize;me++)u(X.location+me);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let me=0;me<X.locationSize;me++)f(X.location+me,se/X.locationSize,oe,ee,se*ce,se/X.locationSize*me*ce,pe)}}else if(U!==void 0){let ee=U[W];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(X.location,ee);break;case 3:n.vertexAttrib3fv(X.location,ee);break;case 4:n.vertexAttrib4fv(X.location,ee);break;default:n.vertexAttrib1fv(X.location,ee)}}}}p()})(g,x,y,_),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in i){let x=i[g];for(let y in x){let _=x[y];for(let E in _)l(_[E].object),delete _[E];delete x[y]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let x=i[g.id];for(let y in x){let _=x[y];for(let E in _)l(_[E].object),delete _[E];delete x[y]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let x in i){let y=i[x];if(y[g.id]===void 0)continue;let _=y[g.id];for(let E in _)l(_[E].object),delete _[E];delete y[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function P1(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,i,1)}}}function L1(n,e,t,i){let r;function s(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===En||i.convert(d)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===ja&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==mr&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Tn&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function I1(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Wn,o=new Fe,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,v=null;if(f!==0){if(v=l.value,p!==!0||v===null){let m=d+4*f,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let x=0,y=d;x!==f;++x,y+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||r;return r=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,v=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=s?0:i,x=4*g,y=m.clippingState||null;l.value=y,y=c(p,u,x,d);for(let _=0;_!==x;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=g}}}function D1(n){let e=new WeakMap;function t(r,s){return s===Ph?r.mapping=ks:s===Lh&&(r.mapping=Os),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Ph||s===Lh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new du(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function Vp(n,e,t){let i=new Xn(n,e,t);return i.texture.mapping=Bl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Gp(){return new ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Wp(){return new ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function U1(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Ph||s===Lh,o=s===ks||s===Os;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new Ml(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(h)?(t===null&&(t=new Ml(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function N1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ea("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function k1(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,f=d.length;p<f;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let v=h.array;d=h.version;for(let m=0,g=v.length;m<g;m+=3){let x=v[m+0],y=v[m+1],_=v[m+2];c.push(x,y,y,_,_,x)}}else{if(u===void 0)return;{let v=u.array;d=u.version;for(let m=0,g=v.length/3-1;m<g;m+=3){let x=m+0,y=m+1,_=m+2;c.push(x,y,y,_,_,x)}}}let p=new(Nf(c)?_l:yl)(c,1);p.version=d;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,f=d.length;p<f;p++)e.update(d[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function O1(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,i,1)}}}function F1(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function z1(n,e,t){let i=new WeakMap,r=new lt;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==h){let C=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),f===!0&&(x=3);let y=a.attributes.position.count*x,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*_*4*h),R=new xl(E,y,_,h);R.type=Tn,R.needsUpdate=!0;let I=4*x;for(let T=0;T<h;T++){let P=v[T],O=m[T],S=g[T],V=y*_*4*T;for(let U=0;U<P.count;U++){let W=U*I;d===!0&&(r.fromBufferAttribute(P,U),E[V+W+0]=r.x,E[V+W+1]=r.y,E[V+W+2]=r.z,E[V+W+3]=0),p===!0&&(r.fromBufferAttribute(O,U),E[V+W+4]=r.x,E[V+W+5]=r.y,E[V+W+6]=r.z,E[V+W+7]=0),f===!0&&(r.fromBufferAttribute(S,U),E[V+W+8]=r.x,E[V+W+9]=r.y,E[V+W+10]=r.z,E[V+W+11]=S.itemSize===4?r.w:1)}}u={count:h,texture:R,size:new fe(y,_)},i.set(a,u),a.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}}}function B1(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}function Ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Xp[r];if(s===void 0&&(s=new Float32Array(r),Xp[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Rt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Pt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vl(n,e){let t=qp[e];t===void 0&&(t=new Int32Array(e),qp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function H1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function V1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2fv(this.addr,e),Pt(t,e)}}function G1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;n.uniform3fv(this.addr,e),Pt(t,e)}}function W1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4fv(this.addr,e),Pt(t,e)}}function j1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Jp.set(i),n.uniformMatrix2fv(this.addr,!1,Jp),Pt(t,i)}}function X1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Zp.set(i),n.uniformMatrix3fv(this.addr,!1,Zp),Pt(t,i)}}function q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Rt(t,i))return;Yp.set(i),n.uniformMatrix4fv(this.addr,!1,Yp),Pt(t,i)}}function Y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Z1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2iv(this.addr,e),Pt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3iv(this.addr,e),Pt(t,e)}}function K1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4iv(this.addr,e),Pt(t,e)}}function $1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Q1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2uiv(this.addr,e),Pt(t,e)}}function eg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3uiv(this.addr,e),Pt(t,e)}}function tg(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4uiv(this.addr,e),Pt(t,e)}}function ig(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(jp.compareFunction=515,s=jp):s=zf,t.setTexture2D(e||s,r)}function ng(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Hf,r)}function rg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Vf,r)}function sg(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Bf,r)}function ag(n,e){n.uniform1fv(this.addr,e)}function og(n,e){let t=Ys(e,this.size,2);n.uniform2fv(this.addr,t)}function lg(n,e){let t=Ys(e,this.size,3);n.uniform3fv(this.addr,t)}function cg(n,e){let t=Ys(e,this.size,4);n.uniform4fv(this.addr,t)}function hg(n,e){let t=Ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ug(n,e){let t=Ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dg(n,e){let t=Ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pg(n,e){n.uniform1iv(this.addr,e)}function fg(n,e){n.uniform2iv(this.addr,e)}function mg(n,e){n.uniform3iv(this.addr,e)}function gg(n,e){n.uniform4iv(this.addr,e)}function vg(n,e){n.uniform1uiv(this.addr,e)}function xg(n,e){n.uniform2uiv(this.addr,e)}function yg(n,e){n.uniform3uiv(this.addr,e)}function _g(n,e){n.uniform4uiv(this.addr,e)}function bg(n,e,t){let i=this.cache,r=e.length,s=Vl(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||zf,s[a])}function Mg(n,e,t){let i=this.cache,r=e.length,s=Vl(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Hf,s[a])}function wg(n,e,t){let i=this.cache,r=e.length,s=Vl(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Vf,s[a])}function Sg(n,e,t){let i=this.cache,r=e.length,s=Vl(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Pt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Bf,s[a])}function Kp(n,e){n.seq.push(e),n.map[e.id]=e}function Tg(n,e,t){let i=n.name,r=i.length;for(bh.lastIndex=0;;){let s=bh.exec(i),a=bh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Kp(t,c===void 0?new pu(o,n,e):new fu(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new mu(o),Kp(t,h)),t=h}}}function $p(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function ef(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function Ag(n,e){let t=(function(i){Ye._getMatrix(Qp,Ye.workingColorSpace,i);let r=`mat3( ${Qp.elements.map((s=>s.toFixed(4)))} )`;switch(Ye.getTransfer(i)){case Hl:return[r,"LinearTransferOETF"];case Qe:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cg(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Rg(){return Ye.getLuminanceCoefficients(el),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${el.x.toFixed(4)}, ${el.y.toFixed(4)}, ${el.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wa(n){return n!==""}function tf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function gu(n){return n.replace(Pg,Ig)}function Ig(n,e){let t=He[e];if(t===void 0){let i=Lg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return gu(t)}function rf(n){return n.replace(Dg,Ug)}function Ug(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ng(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(O){let S="SHADOWMAP_TYPE_BASIC";return O.shadowMapType===1?S="SHADOWMAP_TYPE_PCF":O.shadowMapType===2?S="SHADOWMAP_TYPE_PCF_SOFT":O.shadowMapType===3&&(S="SHADOWMAP_TYPE_VSM"),S})(t),c=(function(O){let S="ENVMAP_TYPE_CUBE";if(O.envMap)switch(O.envMapMode){case ks:case Os:S="ENVMAP_TYPE_CUBE";break;case Bl:S="ENVMAP_TYPE_CUBE_UV"}return S})(t),h=(function(O){let S="ENVMAP_MODE_REFLECTION";return O.envMap&&O.envMapMode===Os&&(S="ENVMAP_MODE_REFRACTION"),S})(t),u=(function(O){let S="ENVMAP_BLENDING_NONE";if(O.envMap)switch(O.combine){case 0:S="ENVMAP_BLENDING_MULTIPLY";break;case 1:S="ENVMAP_BLENDING_MIX";break;case 2:S="ENVMAP_BLENDING_ADD"}return S})(t),d=(function(O){let S=O.envMapCubeUVHeight;if(S===null)return null;let V=Math.log2(S)-2,U=1/S;return{texelWidth:1/(3*Math.max(Math.pow(2,V),112)),texelHeight:U,maxMip:V}})(t),p=(function(O){return[O.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",O.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)})(t),f=(function(O){let S=[];for(let V in O){let U=O[V];U!==!1&&S.push("#define "+V+" "+U)}return S.join(`
`)})(s),v=r.createProgram(),m,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wa).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(wa).join(`
`),g.length>0&&(g+=`
`)):(m=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),g=[sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?He.tonemapping_pars_fragment:"",t.toneMapping!==0?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Rg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),a=gu(a),a=tf(a,t),a=nf(a,t),o=gu(o),o=tf(o,t),o=nf(o,t),a=rf(a),o=rf(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===xp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+m+a,_=x+g+o,E=$p(r,r.VERTEX_SHADER,y),R=$p(r,r.FRAGMENT_SHADER,_);function I(O){if(n.debug.checkShaderErrors){let S=r.getProgramInfoLog(v).trim(),V=r.getShaderInfoLog(E).trim(),U=r.getShaderInfoLog(R).trim(),W=!0,X=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,E,R);else{let $=ef(r,E,"vertex"),ee=ef(r,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+S+`
`+$+`
`+ee)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):V!==""&&U!==""||(X=!1);X&&(O.diagnostics={runnable:W,programLog:S,vertexShader:{log:V,prefix:m},fragmentShader:{log:U,prefix:g}})}r.deleteShader(E),r.deleteShader(R),C=new Ns(r,v),T=(function(S,V){let U={},W=S.getProgramParameter(V,S.ACTIVE_ATTRIBUTES);for(let X=0;X<W;X++){let $=S.getActiveAttrib(V,X),ee=$.name,se=1;$.type===S.FLOAT_MAT2&&(se=2),$.type===S.FLOAT_MAT3&&(se=3),$.type===S.FLOAT_MAT4&&(se=4),U[ee]={type:$.type,location:S.getAttribLocation(V,ee),locationSize:se}}return U})(r,v)}let C,T;r.attachShader(v,E),r.attachShader(v,R),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return C===void 0&&I(this),C},this.getAttributes=function(){return T===void 0&&I(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(v,37297)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Eg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=R,this}function Og(n,e,t,i,r,s,a){let o=new Ua,l=new vu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,g,x,y,_){let E=y.fog,R=_.geometry,I=m.isMeshStandardMaterial?y.environment:null,C=(m.isMeshStandardMaterial?t:e).get(m.envMap||I),T=C&&C.mapping===Bl?C.image.height:null,P=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let O=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,S=O!==void 0?O.length:0,V,U,W,X,$=0;if(R.morphAttributes.position!==void 0&&($=1),R.morphAttributes.normal!==void 0&&($=2),R.morphAttributes.color!==void 0&&($=3),P){let $t=wn[P];V=$t.vertexShader,U=$t.fragmentShader}else V=m.vertexShader,U=m.fragmentShader,l.update(m),W=l.getVertexShaderID(m),X=l.getFragmentShaderID(m);let ee=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ue=_.isInstancedMesh===!0,ie=_.isBatchedMesh===!0,oe=!!m.map,ce=!!m.matcap,pe=!!C,me=!!m.aoMap,N=!!m.lightMap,D=!!m.bumpMap,H=!!m.normalMap,B=!!m.displacementMap,M=!!m.emissiveMap,A=!!m.metalnessMap,w=!!m.roughnessMap,b=m.anisotropy>0,L=m.clearcoat>0,G=m.dispersion>0,F=m.iridescence>0,j=m.sheen>0,Y=m.transmission>0,q=b&&!!m.anisotropyMap,te=L&&!!m.clearcoatMap,Z=L&&!!m.clearcoatNormalMap,ne=L&&!!m.clearcoatRoughnessMap,de=F&&!!m.iridescenceMap,he=F&&!!m.iridescenceThicknessMap,xe=j&&!!m.sheenColorMap,ve=j&&!!m.sheenRoughnessMap,be=!!m.specularMap,we=!!m.specularColorMap,Le=!!m.specularIntensityMap,ye=Y&&!!m.transmissionMap,ke=Y&&!!m.thicknessMap,Xe=!!m.gradientMap,jt=!!m.alphaMap,Xt=m.alphaTest>0,bt=!!m.alphaHash,qt=!!m.extensions,_i=0;m.toneMapped&&(ee!==null&&ee.isXRRenderTarget!==!0||(_i=n.toneMapping));let J={shaderID:P,shaderType:m.type,shaderName:m.name,vertexShader:V,fragmentShader:U,defines:m.defines,customVertexShaderID:W,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ie,batchingColor:ie&&_._colorsTexture!==null,instancing:ue,instancingColor:ue&&_.instanceColor!==null,instancingMorph:ue&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?n.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Xs,alphaToCoverage:!!m.alphaToCoverage,map:oe,matcap:ce,envMap:pe,envMapMode:pe&&C.mapping,envMapCubeUVHeight:T,aoMap:me,lightMap:N,bumpMap:D,normalMap:H,displacementMap:d&&B,emissiveMap:M,normalMapObjectSpace:H&&m.normalMapType===1,normalMapTangentSpace:H&&m.normalMapType===0,metalnessMap:A,roughnessMap:w,anisotropy:b,anisotropyMap:q,clearcoat:L,clearcoatMap:te,clearcoatNormalMap:Z,clearcoatRoughnessMap:ne,dispersion:G,iridescence:F,iridescenceMap:de,iridescenceThicknessMap:he,sheen:j,sheenColorMap:xe,sheenRoughnessMap:ve,specularMap:be,specularColorMap:we,specularIntensityMap:Le,transmission:Y,transmissionMap:ye,thicknessMap:ke,gradientMap:Xe,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:jt,alphaTest:Xt,alphaHash:bt,combine:m.combine,mapUv:oe&&v(m.map.channel),aoMapUv:me&&v(m.aoMap.channel),lightMapUv:N&&v(m.lightMap.channel),bumpMapUv:D&&v(m.bumpMap.channel),normalMapUv:H&&v(m.normalMap.channel),displacementMapUv:B&&v(m.displacementMap.channel),emissiveMapUv:M&&v(m.emissiveMap.channel),metalnessMapUv:A&&v(m.metalnessMap.channel),roughnessMapUv:w&&v(m.roughnessMap.channel),anisotropyMapUv:q&&v(m.anisotropyMap.channel),clearcoatMapUv:te&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:Z&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(m.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:he&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ve&&v(m.sheenRoughnessMap.channel),specularMapUv:be&&v(m.specularMap.channel),specularColorMapUv:we&&v(m.specularColorMap.channel),specularIntensityMapUv:Le&&v(m.specularIntensityMap.channel),transmissionMapUv:ye&&v(m.transmissionMap.channel),thicknessMapUv:ke&&v(m.thicknessMap.channel),alphaMapUv:jt&&v(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(H||b),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!R.attributes.uv&&(oe||jt),fog:!!E,useFog:m.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:se,skinning:_.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:S,morphTextureStride:$,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:_i,decodeVideoTexture:oe&&m.map.isVideoTexture===!0&&Ye.getTransfer(m.map.colorSpace)===Qe,decodeVideoTextureEmissive:M&&m.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(m.emissiveMap.colorSpace)===Qe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:qt&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&m.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return J.vertexUv1s=c.has(1),J.vertexUv2s=c.has(2),J.vertexUv3s=c.has(3),c.clear(),J},getProgramCacheKey:function(m){let g=[];if(m.shaderID?g.push(m.shaderID):(g.push(m.customVertexShaderID),g.push(m.customFragmentShaderID)),m.defines!==void 0)for(let x in m.defines)g.push(x),g.push(m.defines[x]);return m.isRawShaderMaterial===!1&&((function(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)})(g,m),(function(x,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),x.push(o.mask)})(g,m),g.push(n.outputColorSpace)),g.push(m.customProgramCacheKey),g.join()},getUniforms:function(m){let g=f[m.type],x;if(g){let y=wn[g];x=w1.clone(y.uniforms)}else x=m.uniforms;return x},acquireProgram:function(m,g){let x;for(let y=0,_=h.length;y<_;y++){let E=h[y];if(E.cacheKey===g){x=E,++x.usedTimes;break}}return x===void 0&&(x=new Ng(n,g,m,s),h.push(x)),x},releaseProgram:function(m){if(--m.usedTimes==0){let g=h.indexOf(m);h[g]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function Fg(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function zg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function af(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function of(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,u){let d=n[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},n[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||zg),i.length>1&&i.sort(o||af),r.length>1&&r.sort(o||af)}}}function Bg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new of,n.set(e,[r])):t>=i.length?(r=new of,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function Hg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Ne};break;case"SpotLight":t={position:new z,direction:new z,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new z,halfWidth:new z,halfHeight:new z}}return n[e.id]=t,t}}}function Gg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Wg(n){let e=new Hg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new z);let r=new z,s=new Ce,a=new Ce;return{setup:function(o){let l=0,c=0,h=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let u=0,d=0,p=0,f=0,v=0,m=0,g=0,x=0,y=0,_=0,E=0;o.sort(Gg);for(let I=0,C=o.length;I<C;I++){let T=o[I],P=T.color,O=T.intensity,S=T.distance,V=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)l+=P.r*O,c+=P.g*O,h+=P.b*O;else if(T.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(T.sh.coefficients[U],O);E++}else if(T.isDirectionalLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,X=t.get(T);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.directionalShadow[u]=X,i.directionalShadowMap[u]=V,i.directionalShadowMatrix[u]=T.shadow.matrix,m++}i.directional[u]=U,u++}else if(T.isSpotLight){let U=e.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(P).multiplyScalar(O),U.distance=S,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,i.spot[p]=U;let W=T.shadow;if(T.map&&(i.spotLightMap[y]=T.map,y++,W.updateMatrices(T),T.castShadow&&_++),i.spotLightMatrix[p]=W.matrix,T.castShadow){let X=t.get(T);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.spotShadow[p]=X,i.spotShadowMap[p]=V,x++}p++}else if(T.isRectAreaLight){let U=e.get(T);U.color.copy(P).multiplyScalar(O),U.halfWidth.set(.5*T.width,0,0),U.halfHeight.set(0,.5*T.height,0),i.rectArea[f]=U,f++}else if(T.isPointLight){let U=e.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){let W=T.shadow,X=t.get(T);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,i.pointShadow[d]=X,i.pointShadowMap[d]=V,i.pointShadowMatrix[d]=T.shadow.matrix,g++}i.point[d]=U,d++}else if(T.isHemisphereLight){let U=e.get(T);U.skyColor.copy(T.color).multiplyScalar(O),U.groundColor.copy(T.groundColor).multiplyScalar(O),i.hemi[v]=U,v++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let R=i.hash;R.directionalLength===u&&R.pointLength===d&&R.spotLength===p&&R.rectAreaLength===f&&R.hemiLength===v&&R.numDirectionalShadows===m&&R.numPointShadows===g&&R.numSpotShadows===x&&R.numSpotMaps===y&&R.numLightProbes===E||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=v,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=x+y-_,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=E,R.directionalLength=u,R.pointLength=d,R.spotLength=p,R.rectAreaLength=f,R.hemiLength=v,R.numDirectionalShadows=m,R.numPointShadows=g,R.numSpotShadows=x,R.numSpotMaps=y,R.numLightProbes=E,i.version=Vg++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let v=0,m=o.length;v<m;v++){let g=o[v];if(g.isDirectionalLight){let x=i.directional[c];x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),c++}else if(g.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(f),u++}else if(g.isRectAreaLight){let x=i.rectArea[d];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),a.identity(),s.copy(g.matrixWorld),s.premultiply(f),a.extractRotation(s),x.halfWidth.set(.5*g.width,0,0),x.halfHeight.set(0,.5*g.height,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let x=i.point[h];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(f),h++}else if(g.isHemisphereLight){let x=i.hemi[p];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(f),p++}}},state:i}}function lf(n){let e=new Wg(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function jg(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new lf(n),e.set(t,[s])):i>=r.length?(s=new lf(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function Xg(n,e,t){let i=new Vs,r=new fe,s=new fe,a=new lt,o=new yu({depthPacking:3201}),l=new _u,c={},h=t.maxTextureSize,u={[td]:1,[P0]:0,[ui]:2},d=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new tt;f.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ct(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let g=this.type;function x(R,I){let C=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Xn(r.x,r.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(I,null,C,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(I,null,C,p,v,null)}function y(R,I,C,T){let P=null,O=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)P=O;else if(P=C.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let S=P.uuid,V=I.uuid,U=c[S];U===void 0&&(U={},c[S]=U);let W=U[V];W===void 0&&(W=P.clone(),U[V]=W,I.addEventListener("dispose",E)),P=W}return P.visible=I.visible,P.wireframe=I.wireframe,P.side=T===3?I.shadowSide!==null?I.shadowSide:I.side:I.shadowSide!==null?I.shadowSide:u[I.side],P.alphaMap=I.alphaMap,P.alphaTest=I.alphaTest,P.map=I.map,P.clipShadows=I.clipShadows,P.clippingPlanes=I.clippingPlanes,P.clipIntersection=I.clipIntersection,P.displacementMap=I.displacementMap,P.displacementScale=I.displacementScale,P.displacementBias=I.displacementBias,P.wireframeLinewidth=I.wireframeLinewidth,P.linewidth=I.linewidth,C.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(n.properties.get(P).light=C),P}function _(R,I,C,T,P){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&P===3)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);let S=e.update(R),V=R.material;if(Array.isArray(V)){let U=S.groups;for(let W=0,X=U.length;W<X;W++){let $=U[W],ee=V[$.materialIndex];if(ee&&ee.visible){let se=y(R,ee,T,P);R.onBeforeShadow(n,R,I,C,S,se,$),n.renderBufferDirect(C,null,S,se,R,$),R.onAfterShadow(n,R,I,C,S,se,$)}}}else if(V.visible){let U=y(R,V,T,P);R.onBeforeShadow(n,R,I,C,S,U,null),n.renderBufferDirect(C,null,S,U,R,null),R.onAfterShadow(n,R,I,C,S,U,null)}}let O=R.children;for(let S=0,V=O.length;S<V;S++)_(O[S],I,C,T,P)}function E(R){R.target.removeEventListener("dispose",E);for(let I in c){let C=c[I],T=R.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}this.render=function(R,I,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let T=n.getRenderTarget(),P=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),S=n.state;S.setBlending(0),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let V=g!==3&&this.type===3,U=g===3&&this.type!==3;for(let W=0,X=R.length;W<X;W++){let $=R[W],ee=$.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let se=ee.getFrameExtents();if(r.multiply(se),s.copy(ee.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,ee.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,ee.mapSize.y=s.y)),ee.map===null||V===!0||U===!0){let ie=this.type!==3?{minFilter:un,magFilter:un}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Xn(r.x,r.y,ie),ee.map.texture.name=$.name+".shadowMap",ee.camera.updateProjectionMatrix()}n.setRenderTarget(ee.map),n.clear();let ue=ee.getViewportCount();for(let ie=0;ie<ue;ie++){let oe=ee.getViewport(ie);a.set(s.x*oe.x,s.y*oe.y,s.x*oe.z,s.y*oe.w),S.viewport(a),ee.updateMatrices($,ie),i=ee.getFrustum(),_(I,C,ee.camera,$,this.type)}ee.isPointLightShadow!==!0&&this.type===3&&x(ee,C),ee.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(T,P,O)}}function Yg(n,e){let t=new function(){let w=!1,b=new lt,L=null,G=new lt(0,0,0,0);return{setMask:function(F){L===F||w||(n.colorMask(F,F,F,F),L=F)},setLocked:function(F){w=F},setClear:function(F,j,Y,q,te){te===!0&&(F*=q,j*=q,Y*=q),b.set(F,j,Y,q),G.equals(b)===!1&&(n.clearColor(F,j,Y,q),G.copy(b))},reset:function(){w=!1,L=null,G.set(-1,0,0,0)}}},i=new function(){let w=!1,b=!1,L=null,G=null,F=null;return{setReversed:function(j){if(b!==j){let Y=e.get("EXT_clip_control");b?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT);let q=F;F=null,this.setClear(q)}b=j},getReversed:function(){return b},setTest:function(j){j?pe(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(j){L===j||w||(n.depthMask(j),L=j)},setFunc:function(j){if(b&&(j=qg[j]),G!==j){switch(j){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}G=j}},setLocked:function(j){w=j},setClear:function(j){F!==j&&(b&&(j=1-j),n.clearDepth(j),F=j)},reset:function(){w=!1,L=null,G=null,F=null,b=!1}}},r=new function(){let w=!1,b=null,L=null,G=null,F=null,j=null,Y=null,q=null,te=null;return{setTest:function(Z){w||(Z?pe(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Z){b===Z||w||(n.stencilMask(Z),b=Z)},setFunc:function(Z,ne,de){L===Z&&G===ne&&F===de||(n.stencilFunc(Z,ne,de),L=Z,G=ne,F=de)},setOp:function(Z,ne,de){j===Z&&Y===ne&&q===de||(n.stencilOp(Z,ne,de),j=Z,Y=ne,q=de)},setLocked:function(Z){w=Z},setClear:function(Z){te!==Z&&(n.clearStencil(Z),te=Z)},reset:function(){w=!1,b=null,L=null,G=null,F=null,j=null,Y=null,q=null,te=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,x=null,y=null,_=new Ne(0,0,0),E=0,R=!1,I=null,C=null,T=null,P=null,O=null,S=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,U=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=U>=1):W.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=U>=2);let X=null,$={},ee=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),ue=new lt().fromArray(ee),ie=new lt().fromArray(se);function oe(w,b,L,G){let F=new Uint8Array(4),j=n.createTexture();n.bindTexture(w,j),n.texParameteri(w,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(w,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Y=0;Y<L;Y++)w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY?n.texImage3D(b,0,n.RGBA,1,1,G,0,n.RGBA,n.UNSIGNED_BYTE,F):n.texImage2D(b+Y,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,F);return j}let ce={};function pe(w){o[w]!==!0&&(n.enable(w),o[w]=!0)}function me(w){o[w]!==!1&&(n.disable(w),o[w]=!1)}ce[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),ce[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ce[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),pe(n.DEPTH_TEST),i.setFunc(3),B(!1),M(1),pe(n.CULL_FACE),H(0);let N={[Gr]:n.FUNC_ADD,[L0]:n.FUNC_SUBTRACT,[I0]:n.FUNC_REVERSE_SUBTRACT};N[103]=n.MIN,N[104]=n.MAX;let D={[D0]:n.ZERO,[U0]:n.ONE,[N0]:n.SRC_COLOR,[Ch]:n.SRC_ALPHA,[H0]:n.SRC_ALPHA_SATURATE,[z0]:n.DST_COLOR,[O0]:n.DST_ALPHA,[k0]:n.ONE_MINUS_SRC_COLOR,[Rh]:n.ONE_MINUS_SRC_ALPHA,[B0]:n.ONE_MINUS_DST_COLOR,[F0]:n.ONE_MINUS_DST_ALPHA,[V0]:n.CONSTANT_COLOR,[G0]:n.ONE_MINUS_CONSTANT_COLOR,[W0]:n.CONSTANT_ALPHA,[j0]:n.ONE_MINUS_CONSTANT_ALPHA};function H(w,b,L,G,F,j,Y,q,te,Z){if(w!==0){if(d===!1&&(pe(n.BLEND),d=!0),w===5)F=F||b,j=j||L,Y=Y||G,b===f&&F===g||(n.blendEquationSeparate(N[b],N[F]),f=b,g=F),L===v&&G===m&&j===x&&Y===y||(n.blendFuncSeparate(D[L],D[G],D[j],D[Y]),v=L,m=G,x=j,y=Y),q.equals(_)!==!1&&te===E||(n.blendColor(q.r,q.g,q.b,te),_.copy(q),E=te),p=w,R=!1;else if(w!==p||Z!==R){if(f===Gr&&g===Gr||(n.blendEquation(n.FUNC_ADD),f=Gr,g=Gr),Z)switch(w){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}else switch(w){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w)}v=null,m=null,x=null,y=null,_.set(0,0,0),E=0,p=w,R=Z}}else d===!0&&(me(n.BLEND),d=!1)}function B(w){I!==w&&(w?n.frontFace(n.CW):n.frontFace(n.CCW),I=w)}function M(w){w!==0?(pe(n.CULL_FACE),w!==C&&(w===1?n.cullFace(n.BACK):w===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),C=w}function A(w,b,L){w?(pe(n.POLYGON_OFFSET_FILL),P===b&&O===L||(n.polygonOffset(b,L),P=b,O=L)):me(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:pe,disable:me,bindFramebuffer:function(w,b){return l[w]!==b&&(n.bindFramebuffer(w,b),l[w]=b,w===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=b),w===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=b),!0)},drawBuffers:function(w,b){let L=h,G=!1;if(w){L=c.get(b),L===void 0&&(L=[],c.set(b,L));let F=w.textures;if(L.length!==F.length||L[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Y=F.length;j<Y;j++)L[j]=n.COLOR_ATTACHMENT0+j;L.length=F.length,G=!0}}else L[0]!==n.BACK&&(L[0]=n.BACK,G=!0);G&&n.drawBuffers(L)},useProgram:function(w){return u!==w&&(n.useProgram(w),u=w,!0)},setBlending:H,setMaterial:function(w,b){w.side===2?me(n.CULL_FACE):pe(n.CULL_FACE);let L=w.side===1;b&&(L=!L),B(L),w.blending===1&&w.transparent===!1?H(0):H(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),i.setFunc(w.depthFunc),i.setTest(w.depthTest),i.setMask(w.depthWrite),t.setMask(w.colorWrite);let G=w.stencilWrite;r.setTest(G),G&&(r.setMask(w.stencilWriteMask),r.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),r.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),A(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?pe(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:B,setCullFace:M,setLineWidth:function(w){w!==T&&(V&&n.lineWidth(w),T=w)},setPolygonOffset:A,setScissorTest:function(w){w?pe(n.SCISSOR_TEST):me(n.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=n.TEXTURE0+S-1),X!==w&&(n.activeTexture(w),X=w)},bindTexture:function(w,b,L){L===void 0&&(L=X===null?n.TEXTURE0+S-1:X);let G=$[L];G===void 0&&(G={type:void 0,texture:void 0},$[L]=G),G.type===w&&G.texture===b||(X!==L&&(n.activeTexture(L),X=L),n.bindTexture(w,b||ce[w]),G.type=w,G.texture=b)},unbindTexture:function(){let w=$[X];w!==void 0&&w.type!==void 0&&(n.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},updateUBOMapping:function(w,b){let L=a.get(b);L===void 0&&(L=new WeakMap,a.set(b,L));let G=L.get(w);G===void 0&&(G=n.getUniformBlockIndex(b,w.name),L.set(w,G))},uniformBlockBinding:function(w,b){let L=a.get(b).get(w);s.get(b)!==L&&(n.uniformBlockBinding(b,L,w.__bindingPointIndex),s.set(b,L))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(w){console.error("THREE.WebGLState:",w)}},scissor:function(w){ue.equals(w)===!1&&(n.scissor(w.x,w.y,w.z,w.w),ue.copy(w))},viewport:function(w){ie.equals(w)===!1&&(n.viewport(w.x,w.y,w.z,w.w),ie.copy(w))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},X=null,$={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,v=null,m=null,g=null,x=null,y=null,_=new Ne(0,0,0),E=0,R=!1,I=null,C=null,T=null,P=null,O=null,ue.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function cf(n,e,t,i){let r=(function(s){switch(s){case mr:case Tf:return{byteLength:1,components:1};case La:case Ef:case ja:return{byteLength:2,components:1};case nd:case rd:return{byteLength:2,components:4};case Xr:case id:case Tn:return{byteLength:4,components:1};case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case Cf:case Pf:return n*e;case Lf:return n*e*2;case sd:case ad:return n*e/r.components*r.byteLength;case If:case od:return n*e*2/r.components*r.byteLength;case Rf:return n*e*3/r.components*r.byteLength;case En:case ld:return n*e*4/r.components*r.byteLength;case cl:case hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ul:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Oh:return Math.max(n,16)*Math.max(e,8)/4;case Uh:case kh:return Math.max(n,8)*Math.max(e,8)/2;case Fh:case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bh:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $h:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pl:case tu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Df:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ru:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zg(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(N,D){return p?new OffscreenCanvas(N,D):Da("canvas")}function v(N,D,H){let B=1,M=me(N);if((M.width>H||M.height>H)&&(B=H/Math.max(M.width,M.height)),B<1){if(typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&N instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&N instanceof ImageBitmap||typeof VideoFrame!="undefined"&&N instanceof VideoFrame){let A=Math.floor(B*M.width),w=Math.floor(B*M.height);u===void 0&&(u=f(A,w));let b=D?f(A,w):u;return b.width=A,b.height=w,b.getContext("2d").drawImage(N,0,0,A,w),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+A+"x"+w+")."),b}return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),N}return N}function m(N){return N.generateMipmaps}function g(N){n.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,D,H,B,M=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let A=D;if(D===n.RED&&(H===n.FLOAT&&(A=n.R32F),H===n.HALF_FLOAT&&(A=n.R16F),H===n.UNSIGNED_BYTE&&(A=n.R8)),D===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(A=n.R8UI),H===n.UNSIGNED_SHORT&&(A=n.R16UI),H===n.UNSIGNED_INT&&(A=n.R32UI),H===n.BYTE&&(A=n.R8I),H===n.SHORT&&(A=n.R16I),H===n.INT&&(A=n.R32I)),D===n.RG&&(H===n.FLOAT&&(A=n.RG32F),H===n.HALF_FLOAT&&(A=n.RG16F),H===n.UNSIGNED_BYTE&&(A=n.RG8)),D===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(A=n.RG8UI),H===n.UNSIGNED_SHORT&&(A=n.RG16UI),H===n.UNSIGNED_INT&&(A=n.RG32UI),H===n.BYTE&&(A=n.RG8I),H===n.SHORT&&(A=n.RG16I),H===n.INT&&(A=n.RG32I)),D===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(A=n.RGB8UI),H===n.UNSIGNED_SHORT&&(A=n.RGB16UI),H===n.UNSIGNED_INT&&(A=n.RGB32UI),H===n.BYTE&&(A=n.RGB8I),H===n.SHORT&&(A=n.RGB16I),H===n.INT&&(A=n.RGB32I)),D===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(A=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(A=n.RGBA16UI),H===n.UNSIGNED_INT&&(A=n.RGBA32UI),H===n.BYTE&&(A=n.RGBA8I),H===n.SHORT&&(A=n.RGBA16I),H===n.INT&&(A=n.RGBA32I)),D===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(A=n.RGB9_E5),D===n.RGBA){let w=M?Hl:Ye.getTransfer(B);H===n.FLOAT&&(A=n.RGBA32F),H===n.HALF_FLOAT&&(A=n.RGBA16F),H===n.UNSIGNED_BYTE&&(A=w===Qe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(A=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(A=n.RGB5_A1)}return A!==n.R16F&&A!==n.R32F&&A!==n.RG16F&&A!==n.RG32F&&A!==n.RGBA16F&&A!==n.RGBA32F||e.get("EXT_color_buffer_float"),A}function _(N,D){let H;return N?D===null||D===Xr||D===Fs?H=n.DEPTH24_STENCIL8:D===Tn?H=n.DEPTH32F_STENCIL8:D===La&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Xr||D===Fs?H=n.DEPTH_COMPONENT24:D===Tn?H=n.DEPTH_COMPONENT32F:D===La&&(H=n.DEPTH_COMPONENT16),H}function E(N,D){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==un&&N.minFilter!==ii?Math.log2(Math.max(D.width,D.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?D.mipmaps.length:1}function R(N){let D=N.target;D.removeEventListener("dispose",R),(function(H){let B=i.get(H);if(B.__webglInit===void 0)return;let M=H.source,A=d.get(M);if(A){let w=A[B.__cacheKey];w.usedTimes--,w.usedTimes===0&&C(H),Object.keys(A).length===0&&d.delete(M)}i.remove(H)})(D),D.isVideoTexture&&h.delete(D)}function I(N){let D=N.target;D.removeEventListener("dispose",I),(function(H){let B=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(B.__webglFramebuffer[A]))for(let w=0;w<B.__webglFramebuffer[A].length;w++)n.deleteFramebuffer(B.__webglFramebuffer[A][w]);else n.deleteFramebuffer(B.__webglFramebuffer[A]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[A])}else{if(Array.isArray(B.__webglFramebuffer))for(let A=0;A<B.__webglFramebuffer.length;A++)n.deleteFramebuffer(B.__webglFramebuffer[A]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let A=0;A<B.__webglColorRenderbuffer.length;A++)B.__webglColorRenderbuffer[A]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[A]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let M=H.textures;for(let A=0,w=M.length;A<w;A++){let b=i.get(M[A]);b.__webglTexture&&(n.deleteTexture(b.__webglTexture),a.memory.textures--),i.remove(M[A])}i.remove(H)})(D)}function C(N){let D=i.get(N);n.deleteTexture(D.__webglTexture);let H=N.source;delete d.get(H)[D.__cacheKey],a.memory.textures--}let T=0;function P(N,D){let H=i.get(N);if(N.isVideoTexture&&(function(B){let M=a.render.frame;h.get(B)!==M&&(h.set(B,M),B.update())})(N),N.isRenderTargetTexture===!1&&N.version>0&&H.__version!==N.version){let B=N.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(B.complete!==!1)return void X(H,N,D);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+D)}let O={[Ih]:n.REPEAT,[Pa]:n.CLAMP_TO_EDGE,[Dh]:n.MIRRORED_REPEAT},S={[un]:n.NEAREST,[e1]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[qc]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},V={[t1]:n.NEVER,[l1]:n.ALWAYS,[i1]:n.LESS,[r1]:n.LEQUAL,[n1]:n.EQUAL,[o1]:n.GEQUAL,[s1]:n.GREATER,[a1]:n.NOTEQUAL};function U(N,D){if(D.type!==Tn||e.has("OES_texture_float_linear")!==!1||D.magFilter!==ii&&D.magFilter!==qc&&D.magFilter!==Uo&&D.magFilter!==Ni&&D.minFilter!==ii&&D.minFilter!==qc&&D.minFilter!==Uo&&D.minFilter!==Ni||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,O[D.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,O[D.wrapT]),N!==n.TEXTURE_3D&&N!==n.TEXTURE_2D_ARRAY||n.texParameteri(N,n.TEXTURE_WRAP_R,O[D.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,S[D.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,S[D.minFilter]),D.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,V[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===un||D.minFilter!==Uo&&D.minFilter!==Ni||D.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function W(N,D){let H=!1;N.__webglInit===void 0&&(N.__webglInit=!0,D.addEventListener("dispose",R));let B=D.source,M=d.get(B);M===void 0&&(M={},d.set(B,M));let A=(function(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()})(D);if(A!==N.__cacheKey){M[A]===void 0&&(M[A]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),M[A].usedTimes++;let w=M[N.__cacheKey];w!==void 0&&(M[N.__cacheKey].usedTimes--,w.usedTimes===0&&C(D)),N.__cacheKey=A,N.__webglTexture=M[A].texture}return H}function X(N,D,H){let B=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(B=n.TEXTURE_3D);let M=W(N,D),A=D.source;t.bindTexture(B,N.__webglTexture,n.TEXTURE0+H);let w=i.get(A);if(A.version!==w.__version||M===!0){t.activeTexture(n.TEXTURE0+H);let b=Ye.getPrimaries(Ye.workingColorSpace),L=D.colorSpace===Sn?null:Ye.getPrimaries(D.colorSpace),G=D.colorSpace===Sn||b===L?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let F=v(D.image,!1,r.maxTextureSize);F=pe(D,F);let j=s.convert(D.format,D.colorSpace),Y=s.convert(D.type),q,te=y(D.internalFormat,j,Y,D.colorSpace,D.isVideoTexture);U(B,D);let Z=D.mipmaps,ne=D.isVideoTexture!==!0,de=w.__version===void 0||M===!0,he=A.dataReady,xe=E(D,F);if(D.isDepthTexture)te=_(D.format===zs,D.type),de&&(ne?t.texStorage2D(n.TEXTURE_2D,1,te,F.width,F.height):t.texImage2D(n.TEXTURE_2D,0,te,F.width,F.height,0,j,Y,null));else if(D.isDataTexture)if(Z.length>0){ne&&de&&t.texStorage2D(n.TEXTURE_2D,xe,te,Z[0].width,Z[0].height);for(let ve=0,be=Z.length;ve<be;ve++)q=Z[ve],ne?he&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,q.width,q.height,j,Y,q.data):t.texImage2D(n.TEXTURE_2D,ve,te,q.width,q.height,0,j,Y,q.data);D.generateMipmaps=!1}else ne?(de&&t.texStorage2D(n.TEXTURE_2D,xe,te,F.width,F.height),he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,F.width,F.height,j,Y,F.data)):t.texImage2D(n.TEXTURE_2D,0,te,F.width,F.height,0,j,Y,F.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){ne&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,te,Z[0].width,Z[0].height,F.depth);for(let ve=0,be=Z.length;ve<be;ve++)if(q=Z[ve],D.format!==En)if(j!==null)if(ne){if(he)if(D.layerUpdates.size>0){let we=cf(q.width,q.height,D.format,D.type);for(let Le of D.layerUpdates){let ye=q.data.subarray(Le*we/q.data.BYTES_PER_ELEMENT,(Le+1)*we/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,Le,q.width,q.height,1,j,ye)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,q.width,q.height,F.depth,j,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,te,q.width,q.height,F.depth,0,q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?he&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,q.width,q.height,F.depth,j,Y,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,te,q.width,q.height,F.depth,0,j,Y,q.data)}else{ne&&de&&t.texStorage2D(n.TEXTURE_2D,xe,te,Z[0].width,Z[0].height);for(let ve=0,be=Z.length;ve<be;ve++)q=Z[ve],D.format!==En?j!==null?ne?he&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,q.width,q.height,j,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,te,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?he&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,q.width,q.height,j,Y,q.data):t.texImage2D(n.TEXTURE_2D,ve,te,q.width,q.height,0,j,Y,q.data)}else if(D.isDataArrayTexture)if(ne){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,te,F.width,F.height,F.depth),he)if(D.layerUpdates.size>0){let ve=cf(F.width,F.height,D.format,D.type);for(let be of D.layerUpdates){let we=F.data.subarray(be*ve/F.data.BYTES_PER_ELEMENT,(be+1)*ve/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,F.width,F.height,1,j,Y,we)}D.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,j,Y,F.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,F.width,F.height,F.depth,0,j,Y,F.data);else if(D.isData3DTexture)ne?(de&&t.texStorage3D(n.TEXTURE_3D,xe,te,F.width,F.height,F.depth),he&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,j,Y,F.data)):t.texImage3D(n.TEXTURE_3D,0,te,F.width,F.height,F.depth,0,j,Y,F.data);else if(D.isFramebufferTexture){if(de)if(ne)t.texStorage2D(n.TEXTURE_2D,xe,te,F.width,F.height);else{let ve=F.width,be=F.height;for(let we=0;we<xe;we++)t.texImage2D(n.TEXTURE_2D,we,te,ve,be,0,j,Y,null),ve>>=1,be>>=1}}else if(Z.length>0){if(ne&&de){let ve=me(Z[0]);t.texStorage2D(n.TEXTURE_2D,xe,te,ve.width,ve.height)}for(let ve=0,be=Z.length;ve<be;ve++)q=Z[ve],ne?he&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,j,Y,q):t.texImage2D(n.TEXTURE_2D,ve,te,j,Y,q);D.generateMipmaps=!1}else if(ne){if(de){let ve=me(F);t.texStorage2D(n.TEXTURE_2D,xe,te,ve.width,ve.height)}he&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,j,Y,F)}else t.texImage2D(n.TEXTURE_2D,0,te,j,Y,F);m(D)&&g(B),w.__version=A.version,D.onUpdate&&D.onUpdate(D)}N.__version=D.version}function $(N,D,H,B,M,A){let w=s.convert(H.format,H.colorSpace),b=s.convert(H.type),L=y(H.internalFormat,w,b,H.colorSpace),G=i.get(D),F=i.get(H);if(F.__renderTarget=D,!G.__hasExternalTextures){let j=Math.max(1,D.width>>A),Y=Math.max(1,D.height>>A);M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?t.texImage3D(M,A,L,j,Y,D.depth,0,w,b,null):t.texImage2D(M,A,L,j,Y,0,w,b,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ce(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,M,F.__webglTexture,0,oe(D)):(M===n.TEXTURE_2D||M>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,M,F.__webglTexture,A),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(N,D,H){if(n.bindRenderbuffer(n.RENDERBUFFER,N),D.depthBuffer){let B=D.depthTexture,M=B&&B.isDepthTexture?B.type:null,A=_(D.stencilBuffer,M),w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,b=oe(D);ce(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,b,A,D.width,D.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,b,A,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,A,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,N)}else{let B=D.textures;for(let M=0;M<B.length;M++){let A=B[M],w=s.convert(A.format,A.colorSpace),b=s.convert(A.type),L=y(A.internalFormat,w,b,A.colorSpace),G=oe(D);H&&ce(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,G,L,D.width,D.height):ce(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,G,L,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,L,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(N){let D=i.get(N),H=N.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==N.depthTexture){let B=N.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),B){let M=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,B.removeEventListener("dispose",M)};B.addEventListener("dispose",M),D.__depthDisposeCallback=M}D.__boundDepthTexture=B}if(N.depthTexture&&!D.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");(function(B,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!M.depthTexture||!M.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let A=i.get(M.depthTexture);A.__renderTarget=M,A.__webglTexture&&M.depthTexture.image.width===M.width&&M.depthTexture.image.height===M.height||(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),P(M.depthTexture,0);let w=A.__webglTexture,b=oe(M);if(M.depthTexture.format===Ia)ce(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,w,0);else{if(M.depthTexture.format!==zs)throw new Error("Unknown depthTexture format");ce(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0,b):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,w,0)}})(D.__webglFramebuffer,N)}else if(H){D.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[B]),D.__webglDepthbuffer[B]===void 0)D.__webglDepthbuffer[B]=n.createRenderbuffer(),ee(D.__webglDepthbuffer[B],N,!1);else{let M=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,A=D.__webglDepthbuffer[B];n.bindRenderbuffer(n.RENDERBUFFER,A),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,A)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),ee(D.__webglDepthbuffer,N,!1);else{let B=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,M=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,M),n.framebufferRenderbuffer(n.FRAMEBUFFER,B,n.RENDERBUFFER,M)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let ue=[],ie=[];function oe(N){return Math.min(r.maxSamples,N.samples)}function ce(N){let D=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function pe(N,D){let H=N.colorSpace,B=N.format,M=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||H!==Xs&&H!==Sn&&(Ye.getTransfer(H)===Qe?B===En&&M===mr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),D}function me(N){return typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame!="undefined"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=function(){let N=T;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),T+=1,N},this.resetTextureUnits=function(){T=0},this.setTexture2D=P,this.setTexture2DArray=function(N,D){let H=i.get(N);N.version>0&&H.__version!==N.version?X(H,N,D):t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+D)},this.setTexture3D=function(N,D){let H=i.get(N);N.version>0&&H.__version!==N.version?X(H,N,D):t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+D)},this.setTextureCube=function(N,D){let H=i.get(N);N.version>0&&H.__version!==N.version?(function(B,M,A){if(M.image.length!==6)return;let w=W(B,M),b=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+A);let L=i.get(b);if(b.version!==L.__version||w===!0){t.activeTexture(n.TEXTURE0+A);let G=Ye.getPrimaries(Ye.workingColorSpace),F=M.colorSpace===Sn?null:Ye.getPrimaries(M.colorSpace),j=M.colorSpace===Sn||G===F?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let Y=M.isCompressedTexture||M.image[0].isCompressedTexture,q=M.image[0]&&M.image[0].isDataTexture,te=[];for(let ye=0;ye<6;ye++)te[ye]=Y||q?q?M.image[ye].image:M.image[ye]:v(M.image[ye],!0,r.maxCubemapSize),te[ye]=pe(M,te[ye]);let Z=te[0],ne=s.convert(M.format,M.colorSpace),de=s.convert(M.type),he=y(M.internalFormat,ne,de,M.colorSpace),xe=M.isVideoTexture!==!0,ve=L.__version===void 0||w===!0,be=b.dataReady,we,Le=E(M,Z);if(U(n.TEXTURE_CUBE_MAP,M),Y){xe&&ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,he,Z.width,Z.height);for(let ye=0;ye<6;ye++){we=te[ye].mipmaps;for(let ke=0;ke<we.length;ke++){let Xe=we[ke];M.format!==En?ne!==null?xe?be&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke,0,0,Xe.width,Xe.height,ne,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke,he,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke,0,0,Xe.width,Xe.height,ne,de,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke,he,Xe.width,Xe.height,0,ne,de,Xe.data)}}}else{if(we=M.mipmaps,xe&&ve){we.length>0&&Le++;let ye=me(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,he,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(q){xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,te[ye].width,te[ye].height,ne,de,te[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,te[ye].width,te[ye].height,0,ne,de,te[ye].data);for(let ke=0;ke<we.length;ke++){let Xe=we[ke].image[ye].image;xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke+1,0,0,Xe.width,Xe.height,ne,de,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke+1,he,Xe.width,Xe.height,0,ne,de,Xe.data)}}else{xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ne,de,te[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,ne,de,te[ye]);for(let ke=0;ke<we.length;ke++){let Xe=we[ke];xe?be&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke+1,0,0,ne,de,Xe.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ke+1,he,ne,de,Xe.image[ye])}}}m(M)&&g(n.TEXTURE_CUBE_MAP),L.__version=b.version,M.onUpdate&&M.onUpdate(M)}B.__version=M.version})(H,N,D):t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+D)},this.rebindTextures=function(N,D,H){let B=i.get(N);D!==void 0&&$(B.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&se(N)},this.setupRenderTarget=function(N){let D=N.texture,H=i.get(N),B=i.get(D);N.addEventListener("dispose",I);let M=N.textures,A=N.isWebGLCubeRenderTarget===!0,w=M.length>1;if(w||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=D.version,a.memory.textures++),A){H.__webglFramebuffer=[];for(let b=0;b<6;b++)if(D.mipmaps&&D.mipmaps.length>0){H.__webglFramebuffer[b]=[];for(let L=0;L<D.mipmaps.length;L++)H.__webglFramebuffer[b][L]=n.createFramebuffer()}else H.__webglFramebuffer[b]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){H.__webglFramebuffer=[];for(let b=0;b<D.mipmaps.length;b++)H.__webglFramebuffer[b]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(w)for(let b=0,L=M.length;b<L;b++){let G=i.get(M[b]);G.__webglTexture===void 0&&(G.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&ce(N)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let b=0;b<M.length;b++){let L=M[b];H.__webglColorRenderbuffer[b]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[b]);let G=s.convert(L.format,L.colorSpace),F=s.convert(L.type),j=y(L.internalFormat,G,F,L.colorSpace,N.isXRRenderTarget===!0),Y=oe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,j,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+b,n.RENDERBUFFER,H.__webglColorRenderbuffer[b])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(H.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(A){t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),U(n.TEXTURE_CUBE_MAP,D);for(let b=0;b<6;b++)if(D.mipmaps&&D.mipmaps.length>0)for(let L=0;L<D.mipmaps.length;L++)$(H.__webglFramebuffer[b][L],N,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+b,L);else $(H.__webglFramebuffer[b],N,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+b,0);m(D)&&g(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(w){for(let b=0,L=M.length;b<L;b++){let G=M[b],F=i.get(G);t.bindTexture(n.TEXTURE_2D,F.__webglTexture),U(n.TEXTURE_2D,G),$(H.__webglFramebuffer,N,G,n.COLOR_ATTACHMENT0+b,n.TEXTURE_2D,0),m(G)&&g(n.TEXTURE_2D)}t.unbindTexture()}else{let b=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(b=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(b,B.__webglTexture),U(b,D),D.mipmaps&&D.mipmaps.length>0)for(let L=0;L<D.mipmaps.length;L++)$(H.__webglFramebuffer[L],N,D,n.COLOR_ATTACHMENT0,b,L);else $(H.__webglFramebuffer,N,D,n.COLOR_ATTACHMENT0,b,0);m(D)&&g(b),t.unbindTexture()}N.depthBuffer&&se(N)},this.updateRenderTargetMipmap=function(N){let D=N.textures;for(let H=0,B=D.length;H<B;H++){let M=D[H];if(m(M)){let A=x(N),w=i.get(M).__webglTexture;t.bindTexture(A,w),g(A),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(N){if(N.samples>0){if(ce(N)===!1){let D=N.textures,H=N.width,B=N.height,M=n.COLOR_BUFFER_BIT,A=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=i.get(N),b=D.length>1;if(b)for(let L=0;L<D.length;L++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,w.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglFramebuffer);for(let L=0;L<D.length;L++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(M|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(M|=n.STENCIL_BUFFER_BIT)),b){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,w.__webglColorRenderbuffer[L]);let G=i.get(D[L]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,H,B,0,0,H,B,M,n.NEAREST),l===!0&&(ue.length=0,ie.length=0,ue.push(n.COLOR_ATTACHMENT0+L),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ue.push(A),ie.push(A),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),b)for(let L=0;L<D.length;L++){t.bindFramebuffer(n.FRAMEBUFFER,w.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.RENDERBUFFER,w.__webglColorRenderbuffer[L]);let G=i.get(D[L]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.TEXTURE_2D,G,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,w.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let D=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}},this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ce}function Jg(n,e){return{convert:function(t,i=""){let r,s=Ye.getTransfer(i);if(t===mr)return n.UNSIGNED_BYTE;if(t===nd)return n.UNSIGNED_SHORT_4_4_4_4;if(t===rd)return n.UNSIGNED_SHORT_5_5_5_1;if(t===Af)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===Tf)return n.BYTE;if(t===Ef)return n.SHORT;if(t===La)return n.UNSIGNED_SHORT;if(t===id)return n.INT;if(t===Xr)return n.UNSIGNED_INT;if(t===Tn)return n.FLOAT;if(t===ja)return n.HALF_FLOAT;if(t===Cf)return n.ALPHA;if(t===Rf)return n.RGB;if(t===En)return n.RGBA;if(t===Pf)return n.LUMINANCE;if(t===Lf)return n.LUMINANCE_ALPHA;if(t===Ia)return n.DEPTH_COMPONENT;if(t===zs)return n.DEPTH_STENCIL;if(t===sd)return n.RED;if(t===ad)return n.RED_INTEGER;if(t===If)return n.RG;if(t===od)return n.RG_INTEGER;if(t===ld)return n.RGBA_INTEGER;if(t===cl||t===hl||t===ul||t===dl)if(s===Qe){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===cl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===cl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ul)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Uh||t===Nh||t===kh||t===Oh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===Uh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===kh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Fh||t===zh||t===Bh){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===Fh||t===zh)return s===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===Bh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Hh||t===Vh||t===Gh||t===Wh||t===jh||t===Xh||t===qh||t===Yh||t===Zh||t===Jh||t===Kh||t===$h||t===Qh||t===eu){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Hh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Vh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Gh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Wh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===jh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Xh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===qh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Yh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Zh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Jh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Kh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===$h)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Qh)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===eu)return s===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===pl||t===tu||t===iu){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===pl)return s===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Df||t===nu||t===ru||t===su){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(t===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===su)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Fs?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}function Qg(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Hr.copy(l),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),r.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(Hr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Of(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function ev(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let v=u.value,m=d+"_"+p;if(f[m]===void 0)return f[m]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let g=f[m];if(typeof v=="number"||typeof v=="boolean"){if(g!==v)return f[m]=v,!0}else if(g.equals(v)===!1)return g.copy(v),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=r[u.id];p===void 0&&((function(m){let g=m.uniforms,x=0,y=16;for(let E=0,R=g.length;E<R;E++){let I=Array.isArray(g[E])?g[E]:[g[E]];for(let C=0,T=I.length;C<T;C++){let P=I[C],O=Array.isArray(P.value)?P.value:[P.value];for(let S=0,V=O.length;S<V;S++){let U=c(O[S]),W=x%y,X=W%U.boundary,$=W+X;x+=X,$!==0&&y-$<U.storage&&(x+=y-$),P.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=U.storage}}}let _=x%y;_>0&&(x+=y-_),m.__size=x,m.__cache={}})(u),p=(function(m){let g=(function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=g;let x=n.createBuffer(),y=m.__size,_=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,g,x),x})(u),r[u.id]=p,u.addEventListener("dispose",h));let f=d.program;i.updateUBOMapping(u,f);let v=e.render.frame;s[u.id]!==v&&((function(m){let g=r[m.id],x=m.uniforms,y=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,g);for(let _=0,E=x.length;_<E;_++){let R=Array.isArray(x[_])?x[_]:[x[_]];for(let I=0,C=R.length;I<C;I++){let T=R[I];if(l(T,_,I,y)===!0){let P=T.__offset,O=Array.isArray(T.value)?T.value:[T.value],S=0;for(let V=0;V<O.length;V++){let U=O[V],W=c(U);typeof U=="number"||typeof U=="boolean"?(T.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,P+S,T.__data)):U.isMatrix3?(T.__data[0]=U.elements[0],T.__data[1]=U.elements[1],T.__data[2]=U.elements[2],T.__data[3]=0,T.__data[4]=U.elements[3],T.__data[5]=U.elements[4],T.__data[6]=U.elements[5],T.__data[7]=0,T.__data[8]=U.elements[6],T.__data[9]=U.elements[7],T.__data[10]=U.elements[8],T.__data[11]=0):(U.toArray(T.__data,S),S+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(u),s[u.id]=v)},dispose:function(){for(let u in r)n.deleteBuffer(r[u]);a=[],r={},s={}}}}function hd(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,r(a,o,d,p)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}function df(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function Ca(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function Ra(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}function pf(n,e,t,i,r){let s,a;if(r===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=ff(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=ff(s,n[s],n[s+1],a);return a&&Gl(a,a.next)&&(Ba(a),a=a.next),a}function $r(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Gl(i,i.next)&&dt(i.prev,i,i.next)!==0)i=i.next;else{if(Ba(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Fa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(h,u,d,p){let f=h;do f.z===0&&(f.z=Uu(f.x,f.y,u,d,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(v){let m,g,x,y,_,E,R,I,C=1;do{for(g=v,v=null,_=null,E=0;g;){for(E++,x=g,R=0,m=0;m<C&&(R++,x=x.nextZ,x);m++);for(I=C;R>0||I>0&&x;)R!==0&&(I===0||!x||g.z<=x.z)?(y=g,g=g.nextZ,R--):(y=x,x=x.nextZ,I--),_?_.nextZ=y:v=y,y.prevZ=_,_=y;g=x}_.nextZ=null,C*=2}while(E>1)})(f)})(n,i,r,s);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,s?rv(n,i,r,s):nv(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Ba(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?Fa(n=sv($r(n),e,t),e,t,i,r,s,2):a===2&&av(n,e,t,i,r,s):Fa($r(n),e,t,i,r,s,1);break}}function nv(n){let e=n.prev,t=n,i=n.next;if(dt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ds(r,o,s,l,a,c,f.x,f.y)&&dt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function rv(n,e,t,i){let r=n.prev,s=n,a=n.next;if(dt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<u?h<d?h:d:u<d?u:d,v=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,g=Uu(p,f,e,t,i),x=Uu(v,m,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=g&&_&&_.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Ds(o,h,l,u,c,d,y.x,y.y)&&dt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Ds(o,h,l,u,c,d,_.x,_.y)&&dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&Ds(o,h,l,u,c,d,y.x,y.y)&&dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&Ds(o,h,l,u,c,d,_.x,_.y)&&dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function sv(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Gl(r,s)&&Gf(r,i,i.next,s)&&za(r,s)&&za(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ba(i),Ba(i.next),i=n=s),i=i.next}while(i!==n);return $r(i)}function av(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&uv(a,o)){let l=Wf(a,o);return a=$r(a,a.next),l=$r(l,l.next),Fa(a,e,t,i,r,s,0),void Fa(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function ov(n,e){return n.x-e.x}function lv(n,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,f,v=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&Ds(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),za(o,r)&&(f<v||f===v&&(o.x>a.x||o.x===a.x&&cv(a,o)))&&(a=o,v=f)),o=o.next;while(o!==u);return a})(n,e);if(!t)return e;let i=Wf(t,n);return $r(i,i.next),$r(t,t.next)}function cv(n,e){return dt(n.prev,n,e.prev)<0&&dt(e.next,n,n.next)<0}function Uu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function hv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ds(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function uv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&Gf(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(za(n,e)&&za(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(dt(n.prev,n,e.prev)||dt(n,e.prev,e))||Gl(n,e)&&dt(n.prev,n,n.next)>0&&dt(e.prev,e,e.next)>0)}function dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Gl(n,e){return n.x===e.x&&n.y===e.y}function Gf(n,e,t,i){let r=ol(dt(n,e,t)),s=ol(dt(n,e,i)),a=ol(dt(t,i,n)),o=ol(dt(t,i,e));return r!==s&&a!==o||!(r!==0||!al(n,t,e))||!(s!==0||!al(n,i,e))||!(a!==0||!al(t,n,i))||!(o!==0||!al(t,e,i))}function al(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ol(n){return n>0?1:n<0?-1:0}function za(n,e){return dt(n.prev,n,n.next)<0?dt(n,e,n.next)>=0&&dt(n,n.prev,e)>=0:dt(n,e,n.prev)<0||dt(n,n.next,e)<0}function Wf(n,e){let t=new Nu(n.i,n.x,n.y),i=new Nu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function ff(n,e,t,i){let r=new Nu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ba(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Nu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function gf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function vf(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}function ll(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function pv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mf(n,e){return n.distance-e.distance}function ed(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)ed(s[a],e,t,!0)}}var wf,td,P0,ui,Gr,L0,I0,D0,U0,N0,k0,Ch,Rh,O0,F0,z0,B0,H0,V0,G0,W0,j0,X0,q0,Y0,Z0,J0,K0,$0,Q0,Sf,ks,Os,Ph,Lh,Bl,Ih,Pa,Dh,un,e1,Uo,ii,qc,Ni,mr,Tf,Ef,La,id,Xr,Tn,ja,nd,rd,Fs,Af,Cf,Rf,En,Pf,Lf,Ia,zs,sd,ad,If,od,ld,cl,hl,ul,dl,Uh,Nh,kh,Oh,Fh,zh,Bh,Hh,Vh,Gh,Wh,jh,Xh,qh,Yh,Zh,Jh,Kh,$h,Qh,eu,pl,tu,iu,Df,nu,ru,su,ml,au,Yc,fp,mp,gp,Sn,At,Xs,Hl,Qe,ys,t1,i1,n1,r1,s1,a1,o1,l1,vp,Uf,xp,Bs,gl,gr,Yt,fl,ou,fe,Fe,Jc,yp,Ye,_p,bp,Mp,wp,Sp,_s,lu,u1,vl,d1,hi,lt,cu,Xn,xl,hu,An,z,$c,Tp,Si,zn,on,No,bs,Ms,ws,or,lr,kr,xa,ko,Oo,Or,p1,ya,eh,pn,Bn,th,Fo,cr,ih,zo,nh,qr,Ce,Ss,ln,f1,m1,hr,Bo,bi,Ep,Ap,Cn,Ua,g1,Cp,Ts,Hn,Ho,_a,v1,x1,Rp,Pp,Lp,Ip,y1,Es,rh,Ct,cn,Vn,sh,Gn,As,Cs,Dp,ah,oh,lh,ch,hh,uh,pr,kf,ur,Vo,Ne,Zt,_1,Yr,fn,yx,Mt,Go,wi,yl,_l,Re,M1,Ui,ph,Rs,Mi,ba,Dt,tt,Up,Fr,Wo,Np,jo,Xo,qo,fh,Yo,kp,Zo,ct,xt,w1,ki,Na,dr,Op,Fp,ti,Ps,uu,bl,du,mh,S1,T1,Wn,zr,Ko,Vs,ka,He,_e,wn,$o,Br,A1,vr,zp,Ma,gh,Bp,vh,xh,yh,_h,Vr,Ls,Hp,Ml,wl,zf,jp,Bf,Hf,Vf,Xp,qp,Yp,Zp,Jp,pu,fu,mu,bh,Ns,Eg,Qp,el,Pg,Lg,Dg,kg,vu,xu,Vg,yu,_u,qg,bu,hn,Kg,Aa,Mu,wu,Hr,$g,Sl,Tl,El,_x,bx,Mx,wx,Sx,Tx,Ex,Ax,Cx,Rx,Px,Lx,Ix,Dx,Ux,Nx,kx,Ox,Fx,zx,Bx,Hx,Vx,Gx,Zr,Wx,jx,Al,Is,hf,tl,uf,tv,Sa,Ta,xr,Su,Xx,qx,Yx,Zx,Jx,Kx,$x,Qx,ey,ty,iy,ny,ry,sy,ay,oy,ly,cy,hy,uy,dy,py,fy,Oi,Oa,Tu,il,Mh,wh,Sh,Gs,Cl,Eu,Rl,Au,Pl,Ll,Il,Dl,Cu,Jr,Ul,Ru,Pu,yt,Lu,Kr,Iu,nl,rl,Th,sl,Du,Ws,iv,fr,Ha,dv,Qr,ku,Ou,Fu,Ht,zu,Bu,Hu,Va,Vu,my,Rn,js,Gu,Wu,ju,dn,Wr,Xu,qu,Yu,Nl,jr,Zu,xf,Ju,fv,Ga,Ku,kl,Ol,Fl,Eh,yf,_f,$u,gy,vy,xy,Qu,Wa,yy,_y,by,My,wy,Sy,Ty,Ey,Ay,Cy,Ry,ud,mv,Ah,gv,vv,xv,ot,Py,bf,zl,Ly,Iy,Dy,Uy,Ny,ky,Oy,Fy,zy,By,Hy,Vy,Gy,Wy,jy,Xy,qy,Ti=Et(()=>{wf=2,td=0,P0=1,ui=2,Gr=100,L0=101,I0=102,D0=200,U0=201,N0=202,k0=203,Ch=204,Rh=205,O0=206,F0=207,z0=208,B0=209,H0=210,V0=211,G0=212,W0=213,j0=214,X0=0,q0=1,Y0=2,Z0=3,J0=4,K0=5,$0=6,Q0=7,Sf=300,ks=301,Os=302,Ph=303,Lh=304,Bl=306,Ih=1e3,Pa=1001,Dh=1002,un=1003,e1=1004,Uo=1005,ii=1006,qc=1007,Ni=1008,mr=1009,Tf=1010,Ef=1011,La=1012,id=1013,Xr=1014,Tn=1015,ja=1016,nd=1017,rd=1018,Fs=1020,Af=35902,Cf=1021,Rf=1022,En=1023,Pf=1024,Lf=1025,Ia=1026,zs=1027,sd=1028,ad=1029,If=1030,od=1031,ld=1033,cl=33776,hl=33777,ul=33778,dl=33779,Uh=35840,Nh=35841,kh=35842,Oh=35843,Fh=36196,zh=37492,Bh=37496,Hh=37808,Vh=37809,Gh=37810,Wh=37811,jh=37812,Xh=37813,qh=37814,Yh=37815,Zh=37816,Jh=37817,Kh=37818,$h=37819,Qh=37820,eu=37821,pl=36492,tu=36494,iu=36495,Df=36283,nu=36284,ru=36285,su=36286,ml=2300,au=2301,Yc=2302,fp=2400,mp=2401,gp=2402,Sn="",At="srgb",Xs="srgb-linear",Hl="linear",Qe="srgb",ys=7680,t1=512,i1=513,n1=514,r1=515,s1=516,a1=517,o1=518,l1=519,vp=35044,Uf=35048,xp="300 es",Bs=2e3,gl=2001,gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fl=Math.PI/180,ou=180/Math.PI;fe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],f=i[8],v=r[0],m=r[3],g=r[6],x=r[1],y=r[4],_=r[7],E=r[2],R=r[5],I=r[8];return s[0]=a*v+o*x+l*E,s[3]=a*m+o*y+l*R,s[6]=a*g+o*_+l*I,s[1]=c*v+h*x+u*E,s[4]=c*m+h*y+u*R,s[7]=c*g+h*_+u*I,s[2]=d*v+p*x+f*E,s[5]=d*m+p*y+f*R,s[8]=d*g+p*_+f*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,f=t*u+i*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=u*v,e[1]=(r*c-h*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new Fe;yp={};Ye={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Qe&&(n.r=jn(n.r),n.g=jn(n.g),n.b=jn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Qe&&(n.r=Us(n.r),n.g=Us(n.g),n.b=Us(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?Hl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};_p=[.64,.33,.3,.6,.15,.06],bp=[.2126,.7152,.0722],Mp=[.3127,.329],wp=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[Xs]:{primaries:_p,whitePoint:Mp,transfer:Hl,toXYZ:wp,fromXYZ:Sp,luminanceCoefficients:bp,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:_p,whitePoint:Mp,transfer:Qe,toXYZ:wp,fromXYZ:Sp,luminanceCoefficients:bp,outputColorSpaceConfig:{drawingBufferColorSpace:At}}});lu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{_s===void 0&&(_s=Da("canvas")),_s.width=e.width,_s.height=e.height;let i=_s.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=_s}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*jn(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*jn(t[i]/255)):t[i]=jn(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},u1=0,vl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Kc(r[a].image)):s.push(Kc(r[a]))}else s=Kc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};d1=0,hi=class n extends gr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=qs(),this.name="",this.source=new vl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ih:e.x=e.x-Math.floor(e.x);break;case Pa:e.x=e.x<0?0:1;break;case Dh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ih:e.y=e.y-Math.floor(e.y);break;case Pa:e.y=e.y<0?0:1;break;case Dh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null,hi.DEFAULT_MAPPING=Sf,hi.DEFAULT_ANISOTROPY=1;lt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,E=(g+1)/2,R=(h+d)/4,I=(u+v)/4,C=(f+m)/4;return y>_&&y>E?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=R/i,s=I/i):_>E?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=R/r,s=C/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=I/s,r=C/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-f)*(m-f)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-f)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cu=class extends gr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new hi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new vl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends cu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xl=class extends hi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hu=class extends hi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},An=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=v);if(u!==v||l!==d||c!==p||h!==f){let m=1-o,g=l*d+c*p+h*f+u*v,x=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let E=Math.sqrt(y),R=Math.atan2(E,g*x);m=Math.sin(m*R)/E,o=Math.sin(o*R)/E}let _=o*x;if(l=l*m+d*_,c=c*m+p*_,h=h*m+f*_,u=u*m+v*_,m===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new z,Tp=new An,Si=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(s,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),No.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(e.matrixWorld),this.union(No)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),ko.subVectors(this.max,xa),bs.subVectors(e.a,xa),Ms.subVectors(e.b,xa),ws.subVectors(e.c,xa),or.subVectors(Ms,bs),lr.subVectors(ws,Ms),kr.subVectors(bs,ws);let t=[0,-or.z,or.y,0,-lr.z,lr.y,0,-kr.z,kr.y,or.z,0,-or.x,lr.z,0,-lr.x,kr.z,0,-kr.x,-or.y,or.x,0,-lr.y,lr.x,0,-kr.y,kr.x,0];return!!Qc(t,bs,Ms,ws,ko)&&(t=[1,0,0,0,1,0,0,0,1],!!Qc(t,bs,Ms,ws,ko)&&(Oo.crossVectors(or,lr),t=[Oo.x,Oo.y,Oo.z],Qc(t,bs,Ms,ws,ko)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(on).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zn=[new z,new z,new z,new z,new z,new z,new z,new z],on=new z,No=new Si,bs=new z,Ms=new z,ws=new z,or=new z,lr=new z,kr=new z,xa=new z,ko=new z,Oo=new z,Or=new z;p1=new Si,ya=new z,eh=new z,pn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):p1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(eh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(eh)),this.expandByPoint(ya.copy(e.center).sub(eh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new z,th=new z,Fo=new z,cr=new z,ih=new z,zo=new z,nh=new z,qr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bn.copy(this.origin).addScaledVector(this.direction,t),Bn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){th.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),cr.copy(this.origin).sub(th);let s=.5*e.distanceTo(t),a=-this.direction.dot(Fo),o=cr.dot(this.direction),l=-cr.dot(Fo),c=cr.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=s*h,u>=0)if(d>=-f)if(d<=f){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(th).addScaledVector(Fo,d),p}intersectSphere(e,t){Bn.subVectors(e.center,this.origin);let i=Bn.dot(this.direction),r=Bn.dot(Bn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Bn)!==null}intersectTriangle(e,t,i,r,s){ih.subVectors(t,e),zo.subVectors(i,e),nh.crossVectors(ih,zo);let a,o=this.direction.dot(nh);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}cr.subVectors(this.origin,e);let l=a*this.direction.dot(zo.crossVectors(cr,zo));if(l<0)return null;let c=a*this.direction.dot(ih.cross(cr));if(c<0||l+c>o)return null;let h=-a*cr.dot(nh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class n{constructor(e,t,i,r,s,a,o,l,c,h,u,d,p,f,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,d,p,f,v,m)}set(e,t,i,r,s,a,o,l,c,h,u,d,p,f,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d+v*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,v=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f1,e,m1)}lookAt(e,t,i){let r=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),hr.crossVectors(i,bi),hr.lengthSq()===0&&(Math.abs(i.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),hr.crossVectors(i,bi)),hr.normalize(),Bo.crossVectors(bi,hr),r[0]=hr.x,r[4]=Bo.x,r[8]=bi.x,r[1]=hr.y,r[5]=Bo.y,r[9]=bi.y,r[2]=hr.z,r[6]=Bo.z,r[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],x=i[3],y=i[7],_=i[11],E=i[15],R=r[0],I=r[4],C=r[8],T=r[12],P=r[1],O=r[5],S=r[9],V=r[13],U=r[2],W=r[6],X=r[10],$=r[14],ee=r[3],se=r[7],ue=r[11],ie=r[15];return s[0]=a*R+o*P+l*U+c*ee,s[4]=a*I+o*O+l*W+c*se,s[8]=a*C+o*S+l*X+c*ue,s[12]=a*T+o*V+l*$+c*ie,s[1]=h*R+u*P+d*U+p*ee,s[5]=h*I+u*O+d*W+p*se,s[9]=h*C+u*S+d*X+p*ue,s[13]=h*T+u*V+d*$+p*ie,s[2]=f*R+v*P+m*U+g*ee,s[6]=f*I+v*O+m*W+g*se,s[10]=f*C+v*S+m*X+g*ue,s[14]=f*T+v*V+m*$+g*ie,s[3]=x*R+y*P+_*U+E*ee,s[7]=x*I+y*O+_*W+E*se,s[11]=x*C+y*S+_*X+E*ue,s[15]=x*T+y*V+_*$+E*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-r*c*u-s*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+i*a*p+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*u+t*o*d+r*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],x=u*m*c-v*d*c+v*l*p-o*m*p-u*l*g+o*d*g,y=f*d*c-h*m*c-f*l*p+a*m*p+h*l*g-a*d*g,_=h*v*c-f*u*c+f*o*p-a*v*p-h*o*g+a*u*g,E=f*u*l-h*v*l-f*o*d+a*v*d+h*o*m-a*u*m,R=t*x+i*y+r*_+s*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return e[0]=x*I,e[1]=(v*d*s-u*m*s-v*r*p+i*m*p+u*r*g-i*d*g)*I,e[2]=(o*m*s-v*l*s+v*r*c-i*m*c-o*r*g+i*l*g)*I,e[3]=(u*l*s-o*d*s-u*r*c+i*d*c+o*r*p-i*l*p)*I,e[4]=y*I,e[5]=(h*m*s-f*d*s+f*r*p-t*m*p-h*r*g+t*d*g)*I,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*g-t*l*g)*I,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*p+t*l*p)*I,e[8]=_*I,e[9]=(f*u*s-h*v*s-f*i*p+t*v*p+h*i*g-t*u*g)*I,e[10]=(a*v*s-f*o*s+f*i*c-t*v*c-a*i*g+t*o*g)*I,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*p-t*o*p)*I,e[12]=E*I,e[13]=(h*v*r-f*u*r+f*i*d-t*v*d-h*i*m+t*u*m)*I,e[14]=(f*o*r-a*v*r-f*i*l+t*v*l+a*i*m-t*o*m)*I,e[15]=(a*u*r-h*o*r+h*i*l-t*u*l-a*i*d+t*o*d)*I,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,f=s*u,v=a*h,m=a*u,g=o*u,x=l*c,y=l*h,_=l*u,E=i.x,R=i.y,I=i.z;return r[0]=(1-(v+g))*E,r[1]=(p+_)*E,r[2]=(f-y)*E,r[3]=0,r[4]=(p-_)*R,r[5]=(1-(d+g))*R,r[6]=(m+x)*R,r[7]=0,r[8]=(f+y)*I,r[9]=(m-x)*I,r[10]=(1-(d+v))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ss.set(r[0],r[1],r[2]).length(),a=Ss.set(r[4],r[5],r[6]).length(),o=Ss.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);let l=1/s,c=1/a,h=1/o;return ln.elements[0]*=l,ln.elements[1]*=l,ln.elements[2]*=l,ln.elements[4]*=c,ln.elements[5]*=c,ln.elements[6]*=c,ln.elements[8]*=h,ln.elements[9]*=h,ln.elements[10]*=h,t.setFromRotationMatrix(ln),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),u=(t+e)/(t-e),d=(i+r)/(i-r),p,f;if(o===Bs)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==gl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),u=1/(a-s),d=(t+e)*c,p=(i+r)*h,f,v;if(o===Bs)f=(a+s)*u,v=-2*u;else{if(o!==gl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*u,v=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ss=new z,ln=new Ce,f1=new z(0,0,0),m1=new z(1,1,1),hr=new z,Bo=new z,bi=new z,Ep=new Ce,Ap=new An,Cn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ep.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ep,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";Ua=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},g1=0,Cp=new z,Ts=new An,Hn=new Ce,Ho=new z,_a=new z,v1=new z,x1=new An,Rp=new z(1,0,0),Pp=new z(0,1,0),Lp=new z(0,0,1),Ip={type:"added"},y1={type:"removed"},Es={type:"childadded",child:null},rh={type:"childremoved",child:null},Ct=class n extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new Cn,i=new An,r=new z(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Fe}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Rp,e)}rotateY(e){return this.rotateOnAxis(Pp,e)}rotateZ(e){return this.rotateOnAxis(Lp,e)}translateOnAxis(e,t){return Cp.copy(e).applyQuaternion(this.quaternion),this.position.add(Cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rp,e)}translateY(e){return this.translateOnAxis(Pp,e)}translateZ(e){return this.translateOnAxis(Lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ho.copy(e):Ho.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(_a,Ho,this.up):Hn.lookAt(Ho,_a,this.up),this.quaternion.setFromRotationMatrix(Hn),r&&(Hn.extractRotation(r.matrixWorld),Ts.setFromRotationMatrix(Hn),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ip),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y1),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ip),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,v1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,x1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ct.DEFAULT_UP=new z(0,1,0),Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;cn=new z,Vn=new z,sh=new z,Gn=new z,As=new z,Cs=new z,Dp=new z,ah=new z,oh=new z,lh=new z,ch=new lt,hh=new lt,uh=new lt,pr=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),cn.subVectors(e,t),r.cross(cn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){cn.subVectors(r,t),Vn.subVectors(i,t),sh.subVectors(e,t);let a=cn.dot(cn),o=cn.dot(Vn),l=cn.dot(sh),c=Vn.dot(Vn),h=Vn.dot(sh),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Gn)!==null&&Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return ch.setScalar(0),hh.setScalar(0),uh.setScalar(0),ch.fromBufferAttribute(e,t),hh.fromBufferAttribute(e,i),uh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ch,s.x),a.addScaledVector(hh,s.y),a.addScaledVector(uh,s.z),a}static isFrontFacing(e,t,i,r){return cn.subVectors(i,t),Vn.subVectors(e,t),cn.cross(Vn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),.5*cn.cross(Vn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;As.subVectors(r,i),Cs.subVectors(s,i),ah.subVectors(e,i);let l=As.dot(ah),c=Cs.dot(ah);if(l<=0&&c<=0)return t.copy(i);oh.subVectors(e,r);let h=As.dot(oh),u=Cs.dot(oh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(As,a);lh.subVectors(e,s);let p=As.dot(lh),f=Cs.dot(lh);if(f>=0&&p<=f)return t.copy(s);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Cs,o);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return Dp.subVectors(s,r),o=(u-h)/(u-h+(p-f)),t.copy(r).addScaledVector(Dp,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(As,a).addScaledVector(Cs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ur={h:0,s:0,l:0},Vo={h:0,s:0,l:0};Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=c1(e,1),t=Bt(t,0,1),i=Bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=dh(a,s,e+1/3),this.g=dh(a,s,e),this.b=dh(a,s,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=At){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let i=kf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return Ye.fromWorkingColorSpace(Zt.copy(this),e),65536*Math.round(Bt(255*Zt.r,0,255))+256*Math.round(Bt(255*Zt.g,0,255))+Math.round(Bt(255*Zt.b,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Zt.copy(this),t);let i=Zt.r,r=Zt.g,s=Zt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=At){Ye.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,r=Zt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(ur),this.setHSL(ur.h+e,ur.s+t,ur.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ur),e.getHSL(Vo);let i=Zc(ur.h,Vo.h,t),r=Zc(ur.s,Vo.s,t),s=Zc(ur.l,Vo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ne;Ne.NAMES=kf;_1=0,Yr=class extends gr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=qs(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Rh,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ch&&(i.blendSrc=this.blendSrc),this.blendDst!==Rh&&(i.blendDst=this.blendDst),this.blendEquation!==Gr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends Yr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yx=b1();Mt=new z,Go=new fe,wi=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vp,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=va(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ci(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=va(t,this.array)),t}setX(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=va(t,this.array)),t}setY(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=va(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=va(t,this.array)),t}setW(e,t){return this.normalized&&(t=ci(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array),r=ci(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ci(t,this.array),i=ci(i,this.array),r=ci(r,this.array),s=ci(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vp&&(e.usage=this.usage),e}},yl=class extends wi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},_l=class extends wi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Re=class extends wi{constructor(e,t,i){super(new Float32Array(e),t,i)}},M1=0,Ui=new Ce,ph=new Ct,Rs=new z,Mi=new Si,ba=new Si,Dt=new z,tt=class n extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?_l:yl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Mi.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new z,1/0);if(e){let i=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(Mi.min,ba.min),Mi.expandByPoint(Dt),Dt.addVectors(Mi.max,ba.max),Mi.expandByPoint(Dt)):(Mi.expandByPoint(ba.min),Mi.expandByPoint(ba.max))}Mi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Dt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),Dt.add(Rs)),r=Math.max(r,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new z,l[C]=new z;let c=new z,h=new z,u=new z,d=new fe,p=new fe,f=new fe,v=new z,m=new z;function g(C,T,P){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,P),d.fromBufferAttribute(s,C),p.fromBufferAttribute(s,T),f.fromBufferAttribute(s,P),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let O=1/(p.x*f.y-f.x*p.y);isFinite(O)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(O),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(O),o[C].add(v),o[T].add(v),o[P].add(v),l[C].add(m),l[T].add(m),l[P].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,T=x.length;C<T;++C){let P=x[C],O=P.start;for(let S=O,V=O+P.count;S<V;S+=3)g(e.getX(S+0),e.getX(S+1),e.getX(S+2))}let y=new z,_=new z,E=new z,R=new z;function I(C){E.fromBufferAttribute(r,C),R.copy(E);let T=o[C];y.copy(T),y.sub(E.multiplyScalar(E.dot(T))).normalize(),_.crossVectors(R,T);let P=_.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,P)}for(let C=0,T=x.length;C<T;++C){let P=x[C],O=P.start;for(let S=O,V=O+P.count;S<V;S+=3)I(e.getX(S+0)),I(e.getX(S+1)),I(e.getX(S+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wi(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new z,s=new z,a=new z,o=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[f++]=c[p++]}return new wi(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Up=new Ce,Fr=new qr,Wo=new pn,Np=new z,jo=new z,Xo=new z,qo=new z,fh=new z,Yo=new z,kp=new z,Zo=new z,ct=class extends Ct{constructor(e=new tt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Yo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(fh.fromBufferAttribute(u,e),a?Yo.addScaledVector(fh,h):Yo.addScaledVector(fh.sub(t),h))}t.add(Yo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(s),Fr.copy(e.ray).recast(e.near),Wo.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Wo,Np)===null||Fr.origin.distanceToSquared(Np)>(e.far-e.near)**2))return;Up.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(Up),i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Fr)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)r=Jo(this,g,e,i,c,h,u,o.getX(x),o.getX(x+1),o.getX(x+2)),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);f<v;f+=3)r=Jo(this,a,e,i,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){let m=d[f],g=a[m.materialIndex];for(let x=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));x<y;x+=3)r=Jo(this,g,e,i,c,h,u,x,x+1,x+2),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);f<v;f+=3)r=Jo(this,a,e,i,c,h,u,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};xt=class n extends tt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function f(v,m,g,x,y,_,E,R,I,C,T){let P=_/I,O=E/C,S=_/2,V=E/2,U=R/2,W=I+1,X=C+1,$=0,ee=0,se=new z;for(let ue=0;ue<X;ue++){let ie=ue*O-V;for(let oe=0;oe<W;oe++){let ce=oe*P-S;se[v]=ce*x,se[m]=ie*y,se[g]=U,c.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[g]=R>0?1:-1,h.push(se.x,se.y,se.z),u.push(oe/I),u.push(1-ue/C),$+=1}}for(let ue=0;ue<C;ue++)for(let ie=0;ie<I;ie++){let oe=d+ie+W*ue,ce=d+ie+W*(ue+1),pe=d+(ie+1)+W*(ue+1),me=d+(ie+1)+W*ue;l.push(oe,ce,me),l.push(ce,pe,me),ee+=6}o.addGroup(p,ee,T),p+=ee,d+=$}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};w1={clone:Hs,merge:ei},ki=class extends Yr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Na=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Bs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},dr=new z,Op=new fe,Fp=new fe,ti=class extends Na{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ou*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*fl*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ou*Math.atan(Math.tan(.5*fl*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dr.x,dr.y).multiplyScalar(-e/dr.z),dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(dr.x,dr.y).multiplyScalar(-e/dr.z)}getViewSize(e,t){return this.getViewBounds(e,Op,Fp),t.subVectors(Fp,Op)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*fl*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ps=-90,uu=class extends Ct{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ti(Ps,1,e,t);r.layers=this.layers,this.add(r);let s=new ti(Ps,1,e,t);s.layers=this.layers,this.add(s);let a=new ti(Ps,1,e,t);a.layers=this.layers,this.add(a);let o=new ti(Ps,1,e,t);o.layers=this.layers,this.add(o);let l=new ti(Ps,1,e,t);l.layers=this.layers,this.add(l);let c=new ti(Ps,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bs)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==gl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},bl=class extends hi{constructor(e,t,i,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ks,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},du=class extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xt(5,5,5),s=new ki({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new ct(r,s),o=t.minFilter;return t.minFilter===Ni&&(t.minFilter=ii),new uu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},mh=new z,S1=new z,T1=new Fe,Wn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=mh.subVectors(i,t).cross(S1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(mh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||T1.getNormalMatrix(e),r=this.coplanarPoint(mh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zr=new pn,Ko=new z,Vs=class{constructor(e=new Wn,t=new Wn,i=new Wn,r=new Wn,s=new Wn,a=new Wn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],f=r[9],v=r[10],m=r[11],g=r[12],x=r[13],y=r[14],_=r[15];if(i[0].setComponents(l-s,d-c,m-p,_-g).normalize(),i[1].setComponents(l+s,d+c,m+p,_+g).normalize(),i[2].setComponents(l+a,d+h,m+f,_+x).normalize(),i[3].setComponents(l-a,d-h,m-f,_-x).normalize(),i[4].setComponents(l-o,d-u,m-v,_-y).normalize(),t===Bs)i[5].setComponents(l+o,d+u,m+v,_+y).normalize();else{if(t!==gl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,v,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zr)}intersectsSprite(e){return zr.center.set(0,0,0),zr.radius=.7071067811865476,zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(zr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ko.x=r.normal.x>0?e.max.x:e.min.x,Ko.y=r.normal.y>0?e.max.y:e.min.y,Ko.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ko)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};ka=class n extends tt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<h;g++){let x=g*d-a;for(let y=0;y<c;y++){let _=y*u-s;f.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let y=x+c*g,_=x+c*(g+1),E=x+1+c*(g+1),R=x+1+c*g;p.push(y,_,R),p.push(_,E,R)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},He={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},_e={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},wn={basic:{uniforms:ei([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:ei([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ne(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:ei([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:ei([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:ei([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ne(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:ei([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:ei([_e.points,_e.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:ei([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:ei([_e.common,_e.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:ei([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:ei([_e.sprite,_e.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:ei([_e.common,_e.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:ei([_e.lights,_e.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};wn.physical={uniforms:ei([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};$o={r:0,b:0,g:0},Br=new Cn,A1=new Ce;vr=class extends Na{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zp=[.125,.215,.35,.446,.526,.582],Ma=20,gh=new vr,Bp=new Ne,vh=null,xh=0,yh=0,_h=!1,Vr=(1+Math.sqrt(5))/2,Ls=1/Vr,Hp=[new z(-Vr,Ls,0),new z(Vr,Ls,0),new z(-Ls,0,Vr),new z(Ls,0,Vr),new z(0,Vr,-Ls),new z(0,Vr,Ls),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Ml=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){vh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,xh,yh),this._renderer.xr.enabled=_h,e.scissorTest=!1,Qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),xh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),_h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:ja,format:En,colorSpace:Xs,depthBuffer:!1},r=Vp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+zp.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let f=1/p;d>a-4?f=zp[d-a+4-1]:d===0&&(f=0),c.push(f);let v=1/(p-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],y=6,_=6,E=3,R=2,I=1,C=new Float32Array(E*_*y),T=new Float32Array(R*_*y),P=new Float32Array(I*_*y);for(let S=0;S<y;S++){let V=S%3*2/3-1,U=S>2?0:-1,W=[V,U,0,V+2/3,U,0,V+2/3,U+1,0,V,U,0,V+2/3,U+1,0,V,U+1,0];C.set(W,E*_*S),T.set(x,R*_*S);let X=[S,S,S,S,S,S];P.set(X,I*_*S)}let O=new tt;O.setAttribute("position",new wi(C,E)),O.setAttribute("uv",new wi(T,R)),O.setAttribute("faceIndex",new wi(P,I)),o.push(O),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ma),h=new z(0,1,0);return new ki({name:"SphericalGaussianBlur",defines:{n:Ma,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:cd(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,gh)}_sceneToCubeUV(e,t,i,r){let s=new ti(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Bp),l.toneMapping=0,l.autoClear=!1;let u=new fn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),d=new ct(new xt,u),p=!1,f=e.background;f?f.isColor&&(u.color.copy(f),e.background=null,p=!0):(u.color.copy(Bp),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(s.up.set(0,a[v],0),s.lookAt(o[v],0,0)):m===1?(s.up.set(0,0,a[v]),s.lookAt(0,o[v],0)):(s.up.set(0,a[v],0),s.lookAt(0,0,o[v]));let g=this._cubeSize;Qo(r,m*g,v>2?g:0,g,g),l.setRenderTarget(r),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ks||e.mapping===Os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ct(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;Qo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,gh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Hp[(r-s-1)%Hp.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new ct(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,f=s/p,v=isFinite(s)?1+Math.floor(3*f):Ma;v>Ma&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let m=[],g=0;for(let _=0;_<Ma;++_){let E=_/f,R=Math.exp(-E*E/2);m.push(R),_===0?g+=R:_<v&&(g+=2*R)}for(let _=0;_<m.length;_++)m[_]=m[_]/g;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-i;let y=this._sizeLods[r];Qo(t,3*y*(r>x-4?r-x+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,gh)}};wl=class extends hi{constructor(e,t,i,r,s,a,o,l,c,h=1026){if(h!==Ia&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ia&&(i=Xr),i===void 0&&h===zs&&(i=Fs),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zf=new hi,jp=new wl(1,1),Bf=new xl,Hf=new hu,Vf=new bl,Xp=[],qp=[],Yp=new Float32Array(16),Zp=new Float32Array(9),Jp=new Float32Array(4);pu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return H1;case 35664:return V1;case 35665:return G1;case 35666:return W1;case 35674:return j1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return J1;case 35669:case 35673:return K1;case 5125:return $1;case 36294:return Q1;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return sg}})(t.type)}},fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return fg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return xg;case 36295:return yg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Sg}})(t.type)}},mu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},bh=/(\w+)(\])?(\[|\.)?/g;Ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);Tg(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};Eg=0,Qp=new Fe;el=new z;Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;Lg=new Map;Dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;kg=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xu(e),t.set(e,i)),i}},xu=class{constructor(e){this.id=kg++,this.code=e,this.usedTimes=0}};Vg=0;yu=class extends Yr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_u=class extends Yr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};qg={[X0]:1,[Y0]:6,[J0]:7,[Z0]:5,[q0]:0,[$0]:2,[Q0]:4,[K0]:3};bu=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},hn=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},Aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new hi;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ki({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new ka(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends gr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,v=new Mu,m=t.getContextAttributes(),g=null,x=null,y=[],_=[],E=new fe,R=null,I=new ti;I.viewport=new lt;let C=new ti;C.viewport=new lt;let T=[I,C],P=new bu,O=null,S=null;function V(ie){let oe=_.indexOf(ie.inputSource);if(oe===-1)return;let ce=y[oe];ce!==void 0&&(ce.update(ie.inputSource,ie.frame,c||a),ce.dispatchEvent({type:ie.type,data:ie.inputSource}))}function U(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",W);for(let ie=0;ie<y.length;ie++){let oe=_[ie];oe!==null&&(_[ie]=null,y[ie].disconnect(oe))}O=null,S=null,v.reset(),e.setRenderTarget(g),p=null,d=null,u=null,r=null,x=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}function W(ie){for(let oe=0;oe<ie.removed.length;oe++){let ce=ie.removed[oe],pe=_.indexOf(ce);pe>=0&&(_[pe]=null,y[pe].disconnect(ce))}for(let oe=0;oe<ie.added.length;oe++){let ce=ie.added[oe],pe=_.indexOf(ce);if(pe===-1){for(let N=0;N<y.length;N++){if(N>=_.length){_.push(ce),pe=N;break}if(_[N]===null){_[N]=ce,pe=N;break}}if(pe===-1)break}let me=y[pe];me&&me.connect(ce)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let oe=y[ie];return oe===void 0&&(oe=new Aa,y[ie]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(ie){let oe=y[ie];return oe===void 0&&(oe=new Aa,y[ie]=oe),oe.getGripSpace()},this.getHand=function(ie){let oe=y[ie];return oe===void 0&&(oe=new Aa,y[ie]=oe),oe.getHandSpace()},this.setFramebufferScaleFactor=function(ie){s=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",U),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){let oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Xn(p.framebufferWidth,p.framebufferHeight,{format:En,type:mr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,ce=null,pe=null;m.depth&&(pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?zs:Ia,ce=m.stencil?Fs:Xr);let me={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(me),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Xn(d.textureWidth,d.textureHeight,{format:En,type:mr,depthTexture:new wl(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let X=new z,$=new z;function ee(ie,oe){oe===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(oe.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let oe=ie.near,ce=ie.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),P.near=C.near=I.near=oe,P.far=C.far=I.far=ce,O===P.near&&S===P.far||(r.updateRenderState({depthNear:P.near,depthFar:P.far}),O=P.near,S=P.far),I.layers.mask=2|ie.layers.mask,C.layers.mask=4|ie.layers.mask,P.layers.mask=I.layers.mask|C.layers.mask;let pe=ie.parent,me=P.cameras;ee(P,pe);for(let N=0;N<me.length;N++)ee(me[N],pe);me.length===2?(function(N,D,H){X.setFromMatrixPosition(D.matrixWorld),$.setFromMatrixPosition(H.matrixWorld);let B=X.distanceTo($),M=D.projectionMatrix.elements,A=H.projectionMatrix.elements,w=M[14]/(M[10]-1),b=M[14]/(M[10]+1),L=(M[9]+1)/M[5],G=(M[9]-1)/M[5],F=(M[8]-1)/M[0],j=(A[8]+1)/A[0],Y=w*F,q=w*j,te=B/(-F+j),Z=te*-F;if(D.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(Z),N.translateZ(te),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),M[10]===-1)N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let ne=w+te,de=b+te,he=Y-Z,xe=q+(B-Z),ve=L*b/de*ne,be=G*b/de*ne;N.projectionMatrix.makePerspective(he,xe,ve,be,ne,de),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}})(P,I,C):P.projectionMatrix.copy(I.projectionMatrix),(function(N,D,H){H===null?N.matrix.copy(D.matrixWorld):(N.matrix.copy(H.matrixWorld),N.matrix.invert(),N.matrix.multiply(D.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(D.projectionMatrix),N.projectionMatrixInverse.copy(D.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=2*ou*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)})(ie,P,pe)},this.getCamera=function(){return P},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)};let se=null,ue=new Ff;ue.setAnimationLoop((function(ie,oe){if(h=oe.getViewerPose(c||a),f=oe,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let pe=!1;ce.length!==P.cameras.length&&(P.cameras.length=0,pe=!0);for(let N=0;N<ce.length;N++){let D=ce[N],H=null;if(p!==null)H=p.getViewport(D);else{let M=u.getViewSubImage(d,D);H=M.viewport,N===0&&(e.setRenderTargetTextures(x,M.colorTexture,d.ignoreDepthValues?void 0:M.depthStencilTexture),e.setRenderTarget(x))}let B=T[N];B===void 0&&(B=new ti,B.layers.enable(N),B.viewport=new lt,T[N]=B),B.matrix.fromArray(D.transform.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale),B.projectionMatrix.fromArray(D.projectionMatrix),B.projectionMatrixInverse.copy(B.projectionMatrix).invert(),B.viewport.set(H.x,H.y,H.width,H.height),N===0&&(P.matrix.copy(B.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),pe===!0&&P.cameras.push(B)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")){let N=u.getDepthInformation(ce[0]);N&&N.isValid&&N.texture&&v.init(e,N,r.renderState)}}for(let ce=0;ce<y.length;ce++){let pe=_[ce],me=y[ce];pe!==null&&me!==void 0&&me.update(pe,oe,c||a)}se&&se(ie,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),f=null})),this.setAnimationLoop=function(ie){se=ie},this.dispose=function(){}}},Hr=new Cn,$g=new Ce;Sl=class{constructor(e={}){let{canvas:t=h1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=0,this.toneMappingExposure=1;let _=this,E=!1,R=0,I=0,C=null,T=-1,P=null,O=new lt,S=new lt,V=null,U=new Ne(0),W=0,X=t.width,$=t.height,ee=1,se=null,ue=null,ie=new lt(0,0,X,$),oe=new lt(0,0,X,$),ce=!1,pe=new Vs,me=!1,N=!1,D=new Ce,H=new Ce,B=new z,M=new lt,A={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},w=!1;function b(){return C===null?ee:1}let L,G,F,j,Y,q,te,Z,ne,de,he,xe,ve,be,we,Le,ye,ke,Xe,jt,Xt,bt,qt,_i,J=i;function $t(k,K){return t.getContext(k,K)}try{let k={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",vs,!1),t.addEventListener("webglcontextrestored",$i,!1),t.addEventListener("webglcontextcreationerror",Qi,!1),J===null){let K="webgl2";if(J=$t(K,k),J===null)throw $t(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}function Ii(){L=new N1(J),L.init(),bt=new Jg(J,L),G=new L1(J,L,e,bt),F=new Yg(J,L),G.reverseDepthBuffer&&d&&F.buffers.depth.setReversed(!0),j=new F1(J),Y=new Fg,q=new Zg(J,L,F,Y,G,bt,j),te=new D1(_),Z=new U1(_),ne=new E1(J),qt=new R1(J,ne),de=new k1(J,ne,j,qt),he=new B1(J,de,ne,j),Xe=new z1(J,G,q),Le=new I1(Y),xe=new Og(_,te,Z,L,G,qt,Le),ve=new Qg(_,Y),be=new Bg,we=new jg(L),ke=new C1(_,te,Z,F,he,p,l),ye=new Xg(_,he,G),_i=new ev(J,j,G,F),jt=new P1(J,L,j),Xt=new O1(J,L,j),j.programs=xe.programs,_.capabilities=G,_.extensions=L,_.properties=Y,_.renderLists=be,_.shadowMap=ye,_.state=F,_.info=j}Ii();let st=new wu(_,J);function vs(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function $i(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let k=j.autoReset,K=ye.enabled,re=ye.autoUpdate,le=ye.needsUpdate,Q=ye.type;Ii(),j.autoReset=k,ye.enabled=K,ye.autoUpdate=re,ye.needsUpdate=le,ye.type=Q}function Qi(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function li(k){let K=k.target;K.removeEventListener("dispose",li),(function(re){(function(le){let Q=Y.get(le).programs;Q!==void 0&&(Q.forEach((function(ge){xe.releaseProgram(ge)})),le.isShaderMaterial&&xe.releaseShaderCache(le))})(re),Y.remove(re)})(K)}function en(k,K,re){k.transparent===!0&&k.side===2&&k.forceSinglePass===!1?(k.side=1,k.needsUpdate=!0,Do(k,K,re),k.side=0,k.needsUpdate=!0,Do(k,K,re),k.side=2):Do(k,K,re)}this.xr=st,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let k=L.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=L.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(k){k!==void 0&&(ee=k,this.setSize(X,$,!1))},this.getSize=function(k){return k.set(X,$)},this.setSize=function(k,K,re=!0){st.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=k,$=K,t.width=Math.floor(k*ee),t.height=Math.floor(K*ee),re===!0&&(t.style.width=k+"px",t.style.height=K+"px"),this.setViewport(0,0,k,K))},this.getDrawingBufferSize=function(k){return k.set(X*ee,$*ee).floor()},this.setDrawingBufferSize=function(k,K,re){X=k,$=K,ee=re,t.width=Math.floor(k*re),t.height=Math.floor(K*re),this.setViewport(0,0,k,K)},this.getCurrentViewport=function(k){return k.copy(O)},this.getViewport=function(k){return k.copy(ie)},this.setViewport=function(k,K,re,le){k.isVector4?ie.set(k.x,k.y,k.z,k.w):ie.set(k,K,re,le),F.viewport(O.copy(ie).multiplyScalar(ee).round())},this.getScissor=function(k){return k.copy(oe)},this.setScissor=function(k,K,re,le){k.isVector4?oe.set(k.x,k.y,k.z,k.w):oe.set(k,K,re,le),F.scissor(S.copy(oe).multiplyScalar(ee).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(k){F.setScissorTest(ce=k)},this.setOpaqueSort=function(k){se=k},this.setTransparentSort=function(k){ue=k},this.getClearColor=function(k){return k.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(k=!0,K=!0,re=!0){let le=0;if(k){let Q=!1;if(C!==null){let ge=C.texture.format;Q=ge===ld||ge===od||ge===ad}if(Q){let ge=C.texture.type,Ee=ge===mr||ge===Xr||ge===La||ge===Fs||ge===nd||ge===rd,Ae=ke.getClearColor(),Ie=ke.getClearAlpha(),ze=Ae.r,Be=Ae.g,Ue=Ae.b;Ee?(f[0]=ze,f[1]=Be,f[2]=Ue,f[3]=Ie,J.clearBufferuiv(J.COLOR,0,f)):(v[0]=ze,v[1]=Be,v[2]=Ue,v[3]=Ie,J.clearBufferiv(J.COLOR,0,v))}else le|=J.COLOR_BUFFER_BIT}K&&(le|=J.DEPTH_BUFFER_BIT),re&&(le|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",vs,!1),t.removeEventListener("webglcontextrestored",$i,!1),t.removeEventListener("webglcontextcreationerror",Qi,!1),be.dispose(),we.dispose(),Y.dispose(),te.dispose(),Z.dispose(),he.dispose(),qt.dispose(),_i.dispose(),xe.dispose(),st.dispose(),st.removeEventListener("sessionstart",Po),st.removeEventListener("sessionend",Lo),nn.stop()},this.renderBufferDirect=function(k,K,re,le,Q,ge){K===null&&(K=A);let Ee=Q.isMesh&&Q.matrixWorld.determinant()<0,Ae=(function(qe,Qt,zt,Ve,Oe){Qt.isScene!==!0&&(Qt=A),q.resetTextureUnits();let rn=Qt.fog,Hc=Ve.isMeshStandardMaterial?Qt.environment:null,ma=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xs,xs=(Ve.isMeshStandardMaterial?Z:te).get(Ve.envMap||Hc),Vc=Ve.vertexColors===!0&&!!zt.attributes.color&&zt.attributes.color.itemSize===4,Gc=!!zt.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),Wc=!!zt.morphAttributes.position,sr=!!zt.morphAttributes.normal,T0=!!zt.morphAttributes.color,hp=0;Ve.toneMapped&&(C!==null&&C.isXRRenderTarget!==!0||(hp=_.toneMapping));let up=zt.morphAttributes.position||zt.morphAttributes.normal||zt.morphAttributes.color,E0=up!==void 0?up.length:0,We=Y.get(Ve),A0=g.state.lights;if(me===!0&&(N===!0||qe!==P)){let Di=qe===P&&Ve.id===T;Le.setState(Ve,qe,Di)}let sn=!1;Ve.version===We.__version?We.needsLights&&We.lightsStateVersion!==A0.state.version||We.outputColorSpace!==ma||Oe.isBatchedMesh&&We.batching===!1?sn=!0:Oe.isBatchedMesh||We.batching!==!0?Oe.isBatchedMesh&&We.batchingColor===!0&&Oe.colorTexture===null||Oe.isBatchedMesh&&We.batchingColor===!1&&Oe.colorTexture!==null||Oe.isInstancedMesh&&We.instancing===!1?sn=!0:Oe.isInstancedMesh||We.instancing!==!0?Oe.isSkinnedMesh&&We.skinning===!1?sn=!0:Oe.isSkinnedMesh||We.skinning!==!0?Oe.isInstancedMesh&&We.instancingColor===!0&&Oe.instanceColor===null||Oe.isInstancedMesh&&We.instancingColor===!1&&Oe.instanceColor!==null||Oe.isInstancedMesh&&We.instancingMorph===!0&&Oe.morphTexture===null||Oe.isInstancedMesh&&We.instancingMorph===!1&&Oe.morphTexture!==null||We.envMap!==xs||Ve.fog===!0&&We.fog!==rn?sn=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===Le.numPlanes&&We.numIntersection===Le.numIntersection?(We.vertexAlphas!==Vc||We.vertexTangents!==Gc||We.morphTargets!==Wc||We.morphNormals!==sr||We.morphColors!==T0||We.toneMapping!==hp||We.morphTargetsCount!==E0)&&(sn=!0):sn=!0:sn=!0:sn=!0:sn=!0:(sn=!0,We.__version=Ve.version);let Ur=We.currentProgram;sn===!0&&(Ur=Do(Ve,Qt,Oe));let dp=!1,ga=!1,jc=!1,vt=Ur.getUniforms(),ar=We.uniforms;if(F.useProgram(Ur.program)&&(dp=!0,ga=!0,jc=!0),Ve.id!==T&&(T=Ve.id,ga=!0),dp||P!==qe){F.buffers.depth.getReversed()?(D.copy(qe.projectionMatrix),(function(Nr){let at=Nr.elements;at[2]=.5*at[2]+.5*at[3],at[6]=.5*at[6]+.5*at[7],at[10]=.5*at[10]+.5*at[11],at[14]=.5*at[14]+.5*at[15]})(D),(function(Nr){let at=Nr.elements;at[11]===-1?(at[10]=-at[10]-1,at[14]=-at[14]):(at[10]=-at[10],at[14]=1-at[14])})(D),vt.setValue(J,"projectionMatrix",D)):vt.setValue(J,"projectionMatrix",qe.projectionMatrix),vt.setValue(J,"viewMatrix",qe.matrixWorldInverse);let Di=vt.map.cameraPosition;Di!==void 0&&Di.setValue(J,B.setFromMatrixPosition(qe.matrixWorld)),G.logarithmicDepthBuffer&&vt.setValue(J,"logDepthBufFC",2/(Math.log(qe.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&vt.setValue(J,"isOrthographic",qe.isOrthographicCamera===!0),P!==qe&&(P=qe,ga=!0,jc=!0)}if(Oe.isSkinnedMesh){vt.setOptional(J,Oe,"bindMatrix"),vt.setOptional(J,Oe,"bindMatrixInverse");let Di=Oe.skeleton;Di&&(Di.boneTexture===null&&Di.computeBoneTexture(),vt.setValue(J,"boneTexture",Di.boneTexture,q))}Oe.isBatchedMesh&&(vt.setOptional(J,Oe,"batchingTexture"),vt.setValue(J,"batchingTexture",Oe._matricesTexture,q),vt.setOptional(J,Oe,"batchingIdTexture"),vt.setValue(J,"batchingIdTexture",Oe._indirectTexture,q),vt.setOptional(J,Oe,"batchingColorTexture"),Oe._colorsTexture!==null&&vt.setValue(J,"batchingColorTexture",Oe._colorsTexture,q));let Xc=zt.morphAttributes;Xc.position===void 0&&Xc.normal===void 0&&Xc.color===void 0||Xe.update(Oe,zt,Ur),(ga||We.receiveShadow!==Oe.receiveShadow)&&(We.receiveShadow=Oe.receiveShadow,vt.setValue(J,"receiveShadow",Oe.receiveShadow)),Ve.isMeshGouraudMaterial&&Ve.envMap!==null&&(ar.envMap.value=xs,ar.flipEnvMap.value=xs.isCubeTexture&&xs.isRenderTargetTexture===!1?-1:1),Ve.isMeshStandardMaterial&&Ve.envMap===null&&Qt.environment!==null&&(ar.envMapIntensity.value=Qt.environmentIntensity),ga&&(vt.setValue(J,"toneMappingExposure",_.toneMappingExposure),We.needsLights&&(an=jc,(Mn=ar).ambientLightColor.needsUpdate=an,Mn.lightProbe.needsUpdate=an,Mn.directionalLights.needsUpdate=an,Mn.directionalLightShadows.needsUpdate=an,Mn.pointLights.needsUpdate=an,Mn.pointLightShadows.needsUpdate=an,Mn.spotLights.needsUpdate=an,Mn.spotLightShadows.needsUpdate=an,Mn.rectAreaLights.needsUpdate=an,Mn.hemisphereLights.needsUpdate=an),rn&&Ve.fog===!0&&ve.refreshFogUniforms(ar,rn),ve.refreshMaterialUniforms(ar,Ve,ee,$,g.state.transmissionRenderTarget[qe.id]),Ns.upload(J,lp(We),ar,q));var Mn,an;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Ns.upload(J,lp(We),ar,q),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&vt.setValue(J,"center",Oe.center),vt.setValue(J,"modelViewMatrix",Oe.modelViewMatrix),vt.setValue(J,"normalMatrix",Oe.normalMatrix),vt.setValue(J,"modelMatrix",Oe.matrixWorld),Ve.isShaderMaterial||Ve.isRawShaderMaterial){let Di=Ve.uniformsGroups;for(let Nr=0,at=Di.length;Nr<at;Nr++){let pp=Di[Nr];_i.update(pp,Ur),_i.bind(pp,Ur)}}return Ur})(k,K,re,le,Q);F.setMaterial(le,Ee);let Ie=re.index,ze=1;if(le.wireframe===!0){if(Ie=de.getWireframeAttribute(re),Ie===void 0)return;ze=2}let Be=re.drawRange,Ue=re.attributes.position,Ge=Be.start*ze,pt=(Be.start+Be.count)*ze;ge!==null&&(Ge=Math.max(Ge,ge.start*ze),pt=Math.min(pt,(ge.start+ge.count)*ze)),Ie!==null?(Ge=Math.max(Ge,0),pt=Math.min(pt,Ie.count)):Ue!=null&&(Ge=Math.max(Ge,0),pt=Math.min(pt,Ue.count));let nt=pt-Ge;if(nt<0||nt===1/0)return;let Tt;qt.setup(Q,le,Ae,re,Ie);let rt=jt;if(Ie!==null&&(Tt=ne.get(Ie),rt=Xt,rt.setIndex(Tt)),Q.isMesh)le.wireframe===!0?(F.setLineWidth(le.wireframeLinewidth*b()),rt.setMode(J.LINES)):rt.setMode(J.TRIANGLES);else if(Q.isLine){let qe=le.linewidth;qe===void 0&&(qe=1),F.setLineWidth(qe*b()),Q.isLineSegments?rt.setMode(J.LINES):Q.isLineLoop?rt.setMode(J.LINE_LOOP):rt.setMode(J.LINE_STRIP)}else Q.isPoints?rt.setMode(J.POINTS):Q.isSprite&&rt.setMode(J.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)rt.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let qe=Q._multiDrawStarts,Qt=Q._multiDrawCounts,zt=Q._multiDrawCount,Ve=Ie?ne.get(Ie).bytesPerElement:1,Oe=Y.get(le).currentProgram.getUniforms();for(let rn=0;rn<zt;rn++)Oe.setValue(J,"_gl_DrawID",rn),rt.render(qe[rn]/Ve,Qt[rn])}else if(Q.isInstancedMesh)rt.renderInstances(Ge,nt,Q.count);else if(re.isInstancedBufferGeometry){let qe=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Qt=Math.min(re.instanceCount,qe);rt.renderInstances(Ge,nt,Qt)}else rt.render(Ge,nt)},this.compile=function(k,K,re=null){re===null&&(re=k),g=we.get(re),g.init(K),y.push(g),re.traverseVisible((function(Q){Q.isLight&&Q.layers.test(K.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))})),k!==re&&k.traverseVisible((function(Q){Q.isLight&&Q.layers.test(K.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))})),g.setupLights();let le=new Set;return k.traverse((function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let ge=Q.material;if(ge)if(Array.isArray(ge))for(let Ee=0;Ee<ge.length;Ee++){let Ae=ge[Ee];en(Ae,re,Q),le.add(Ae)}else en(ge,re,Q),le.add(ge)})),y.pop(),g=null,le},this.compileAsync=function(k,K,re=null){let le=this.compile(k,K,re);return new Promise((Q=>{function ge(){le.forEach((function(Ee){Y.get(Ee).currentProgram.isReady()&&le.delete(Ee)})),le.size!==0?setTimeout(ge,10):Q(k)}L.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)}))};let tn=null;function Po(){nn.stop()}function Lo(){nn.start()}let nn=new Ff;function Bc(k,K,re,le){if(k.visible===!1)return;if(k.layers.test(K.layers)){if(k.isGroup)re=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(K);else if(k.isLight)g.pushLight(k),k.castShadow&&g.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||pe.intersectsSprite(k)){le&&M.setFromMatrixPosition(k.matrixWorld).applyMatrix4(H);let ge=he.update(k),Ee=k.material;Ee.visible&&m.push(k,ge,Ee,re,M.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||pe.intersectsObject(k))){let ge=he.update(k),Ee=k.material;if(le&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),M.copy(k.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),M.copy(ge.boundingSphere.center)),M.applyMatrix4(k.matrixWorld).applyMatrix4(H)),Array.isArray(Ee)){let Ae=ge.groups;for(let Ie=0,ze=Ae.length;Ie<ze;Ie++){let Be=Ae[Ie],Ue=Ee[Be.materialIndex];Ue&&Ue.visible&&m.push(k,ge,Ue,re,M.z,Be)}}else Ee.visible&&m.push(k,ge,Ee,re,M.z,null)}}let Q=k.children;for(let ge=0,Ee=Q.length;ge<Ee;ge++)Bc(Q[ge],K,re,le)}function sp(k,K,re,le){let Q=k.opaque,ge=k.transmissive,Ee=k.transparent;g.setupLightsView(re),me===!0&&Le.setGlobalState(_.clippingPlanes,re),le&&F.viewport(O.copy(le)),Q.length>0&&Io(Q,K,re),ge.length>0&&Io(ge,K,re),Ee.length>0&&Io(Ee,K,re),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function ap(k,K,re,le){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[le.id]===void 0&&(g.state.transmissionRenderTarget[le.id]=new Xn(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?ja:mr,minFilter:Ni,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let Q=g.state.transmissionRenderTarget[le.id],ge=le.viewport||O;Q.setSize(ge.z,ge.w);let Ee=_.getRenderTarget();_.setRenderTarget(Q),_.getClearColor(U),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),w&&ke.render(re);let Ae=_.toneMapping;_.toneMapping=0;let Ie=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),g.setupLightsView(le),me===!0&&Le.setGlobalState(_.clippingPlanes,le),Io(k,re,le),q.updateMultisampleRenderTarget(Q),q.updateRenderTargetMipmap(Q),L.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Be=0,Ue=K.length;Be<Ue;Be++){let Ge=K[Be],pt=Ge.object,nt=Ge.geometry,Tt=Ge.material,rt=Ge.group;if(Tt.side===2&&pt.layers.test(le.layers)){let qe=Tt.side;Tt.side=1,Tt.needsUpdate=!0,op(pt,re,le,nt,Tt,rt),Tt.side=qe,Tt.needsUpdate=!0,ze=!0}}ze===!0&&(q.updateMultisampleRenderTarget(Q),q.updateRenderTargetMipmap(Q))}_.setRenderTarget(Ee),_.setClearColor(U,W),Ie!==void 0&&(le.viewport=Ie),_.toneMapping=Ae}function Io(k,K,re){let le=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,ge=k.length;Q<ge;Q++){let Ee=k[Q],Ae=Ee.object,Ie=Ee.geometry,ze=le===null?Ee.material:le,Be=Ee.group;Ae.layers.test(re.layers)&&op(Ae,K,re,Ie,ze,Be)}}function op(k,K,re,le,Q,ge){k.onBeforeRender(_,K,re,le,Q,ge),k.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),Q.onBeforeRender(_,K,re,le,k,ge),Q.transparent===!0&&Q.side===2&&Q.forceSinglePass===!1?(Q.side=1,Q.needsUpdate=!0,_.renderBufferDirect(re,K,le,Q,k,ge),Q.side=0,Q.needsUpdate=!0,_.renderBufferDirect(re,K,le,Q,k,ge),Q.side=2):_.renderBufferDirect(re,K,le,Q,k,ge),k.onAfterRender(_,K,re,le,Q,ge)}function Do(k,K,re){K.isScene!==!0&&(K=A);let le=Y.get(k),Q=g.state.lights,ge=g.state.shadowsArray,Ee=Q.state.version,Ae=xe.getParameters(k,Q.state,ge,K,re),Ie=xe.getProgramCacheKey(Ae),ze=le.programs;le.environment=k.isMeshStandardMaterial?K.environment:null,le.fog=K.fog,le.envMap=(k.isMeshStandardMaterial?Z:te).get(k.envMap||le.environment),le.envMapRotation=le.environment!==null&&k.envMap===null?K.environmentRotation:k.envMapRotation,ze===void 0&&(k.addEventListener("dispose",li),ze=new Map,le.programs=ze);let Be=ze.get(Ie);if(Be!==void 0){if(le.currentProgram===Be&&le.lightsStateVersion===Ee)return cp(k,Ae),Be}else Ae.uniforms=xe.getUniforms(k),k.onBeforeCompile(Ae,_),Be=xe.acquireProgram(Ae,Ie),ze.set(Ie,Be),le.uniforms=Ae.uniforms;let Ue=le.uniforms;return(k.isShaderMaterial||k.isRawShaderMaterial)&&k.clipping!==!0||(Ue.clippingPlanes=Le.uniform),cp(k,Ae),le.needsLights=(function(Ge){return Ge.isMeshLambertMaterial||Ge.isMeshToonMaterial||Ge.isMeshPhongMaterial||Ge.isMeshStandardMaterial||Ge.isShadowMaterial||Ge.isShaderMaterial&&Ge.lights===!0})(k),le.lightsStateVersion=Ee,le.needsLights&&(Ue.ambientLightColor.value=Q.state.ambient,Ue.lightProbe.value=Q.state.probe,Ue.directionalLights.value=Q.state.directional,Ue.directionalLightShadows.value=Q.state.directionalShadow,Ue.spotLights.value=Q.state.spot,Ue.spotLightShadows.value=Q.state.spotShadow,Ue.rectAreaLights.value=Q.state.rectArea,Ue.ltc_1.value=Q.state.rectAreaLTC1,Ue.ltc_2.value=Q.state.rectAreaLTC2,Ue.pointLights.value=Q.state.point,Ue.pointLightShadows.value=Q.state.pointShadow,Ue.hemisphereLights.value=Q.state.hemi,Ue.directionalShadowMap.value=Q.state.directionalShadowMap,Ue.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ue.spotShadowMap.value=Q.state.spotShadowMap,Ue.spotLightMatrix.value=Q.state.spotLightMatrix,Ue.spotLightMap.value=Q.state.spotLightMap,Ue.pointShadowMap.value=Q.state.pointShadowMap,Ue.pointShadowMatrix.value=Q.state.pointShadowMatrix),le.currentProgram=Be,le.uniformsList=null,Be}function lp(k){if(k.uniformsList===null){let K=k.currentProgram.getUniforms();k.uniformsList=Ns.seqWithValue(K.seq,k.uniforms)}return k.uniformsList}function cp(k,K){let re=Y.get(k);re.outputColorSpace=K.outputColorSpace,re.batching=K.batching,re.batchingColor=K.batchingColor,re.instancing=K.instancing,re.instancingColor=K.instancingColor,re.instancingMorph=K.instancingMorph,re.skinning=K.skinning,re.morphTargets=K.morphTargets,re.morphNormals=K.morphNormals,re.morphColors=K.morphColors,re.morphTargetsCount=K.morphTargetsCount,re.numClippingPlanes=K.numClippingPlanes,re.numIntersection=K.numClipIntersection,re.vertexAlphas=K.vertexAlphas,re.vertexTangents=K.vertexTangents,re.toneMapping=K.toneMapping}nn.setAnimationLoop((function(k){tn&&tn(k)})),typeof self!="undefined"&&nn.setContext(self),this.setAnimationLoop=function(k){tn=k,st.setAnimationLoop(k),k===null?nn.stop():nn.start()},st.addEventListener("sessionstart",Po),st.addEventListener("sessionend",Lo),this.render=function(k,K){if(K!==void 0&&K.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(E===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(K),K=st.getCamera()),k.isScene===!0&&k.onBeforeRender(_,k,K,C),g=we.get(k,y.length),g.init(K),y.push(g),H.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),pe.setFromProjectionMatrix(H),N=this.localClippingEnabled,me=Le.init(this.clippingPlanes,N),m=be.get(k,x.length),m.init(),x.push(m),st.enabled===!0&&st.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&Bc(ge,K,-1/0,_.sortObjects)}Bc(k,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(se,ue),w=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,w&&ke.addToRenderList(m,k),this.info.render.frame++,me===!0&&Le.beginShadows();let re=g.state.shadowsArray;ye.render(re,k,K),me===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,Q=m.transmissive;if(g.setupLights(),K.isArrayCamera){let ge=K.cameras;if(Q.length>0)for(let Ee=0,Ae=ge.length;Ee<Ae;Ee++)ap(le,Q,k,ge[Ee]);w&&ke.render(k);for(let Ee=0,Ae=ge.length;Ee<Ae;Ee++){let Ie=ge[Ee];sp(m,k,Ie,Ie.viewport)}}else Q.length>0&&ap(le,Q,k,K),w&&ke.render(k),sp(m,k,K);C!==null&&(q.updateMultisampleRenderTarget(C),q.updateRenderTargetMipmap(C)),k.isScene===!0&&k.onAfterRender(_,k,K),qt.resetDefaultState(),T=-1,P=null,y.pop(),y.length>0?(g=y[y.length-1],me===!0&&Le.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,x.pop(),m=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(k,K,re){Y.get(k.texture).__webglTexture=K,Y.get(k.depthTexture).__webglTexture=re;let le=Y.get(k);le.__hasExternalTextures=!0,le.__autoAllocateDepthBuffer=re===void 0,le.__autoAllocateDepthBuffer||L.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),le.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(k,K){let re=Y.get(k);re.__webglFramebuffer=K,re.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(k,K=0,re=0){C=k,R=K,I=re;let le=!0,Q=null,ge=!1,Ee=!1;if(k){let Ae=Y.get(k);if(Ae.__useDefaultFramebuffer!==void 0)F.bindFramebuffer(J.FRAMEBUFFER,null),le=!1;else if(Ae.__webglFramebuffer===void 0)q.setupRenderTarget(k);else if(Ae.__hasExternalTextures)q.rebindTextures(k,Y.get(k.texture).__webglTexture,Y.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Be=k.depthTexture;if(Ae.__boundDepthTexture!==Be){if(Be!==null&&Y.has(Be)&&(k.width!==Be.image.width||k.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(k)}}let Ie=k.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ee=!0);let ze=Y.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Q=Array.isArray(ze[K])?ze[K][re]:ze[K],ge=!0):Q=k.samples>0&&q.useMultisampledRTT(k)===!1?Y.get(k).__webglMultisampledFramebuffer:Array.isArray(ze)?ze[re]:ze,O.copy(k.viewport),S.copy(k.scissor),V=k.scissorTest}else O.copy(ie).multiplyScalar(ee).floor(),S.copy(oe).multiplyScalar(ee).floor(),V=ce;if(F.bindFramebuffer(J.FRAMEBUFFER,Q)&&le&&F.drawBuffers(k,Q),F.viewport(O),F.scissor(S),F.setScissorTest(V),ge){let Ae=Y.get(k.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ae.__webglTexture,re)}else if(Ee){let Ae=Y.get(k.texture),Ie=K||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,Ae.__webglTexture,re||0,Ie)}T=-1},this.readRenderTargetPixels=function(k,K,re,le,Q,ge,Ee){if(!k||!k.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Y.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee]),Ae){F.bindFramebuffer(J.FRAMEBUFFER,Ae);try{let Ie=k.texture,ze=Ie.format,Be=Ie.type;if(!G.textureFormatReadable(ze))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Be))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");K>=0&&K<=k.width-le&&re>=0&&re<=k.height-Q&&J.readPixels(K,re,le,Q,bt.convert(ze),bt.convert(Be),ge)}finally{let Ie=C!==null?Y.get(C).__webglFramebuffer:null;F.bindFramebuffer(J.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(k,K,re,le,Q,ge,Ee){if(!k||!k.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Y.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ae=Ae[Ee]),Ae){let Ie=k.texture,ze=Ie.format,Be=Ie.type;if(!G.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!G.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=k.width-le&&re>=0&&re<=k.height-Q){F.bindFramebuffer(J.FRAMEBUFFER,Ae);let Ue=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Ue),J.bufferData(J.PIXEL_PACK_BUFFER,ge.byteLength,J.STREAM_READ),J.readPixels(K,re,le,Q,bt.convert(ze),bt.convert(Be),0);let Ge=C!==null?Y.get(C).__webglFramebuffer:null;F.bindFramebuffer(J.FRAMEBUFFER,Ge);let pt=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await(function(nt,Tt,rt){return new Promise((function(qe,Qt){setTimeout((function zt(){switch(nt.clientWaitSync(Tt,nt.SYNC_FLUSH_COMMANDS_BIT,0)){case nt.WAIT_FAILED:Qt();break;case nt.TIMEOUT_EXPIRED:setTimeout(zt,rt);break;default:qe()}}),rt)}))})(J,pt,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Ue),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,ge),J.deleteBuffer(Ue),J.deleteSync(pt),ge}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(k,K=null,re=0){k.isTexture!==!0&&(Ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,k=arguments[1]);let le=Math.pow(2,-re),Q=Math.floor(k.image.width*le),ge=Math.floor(k.image.height*le),Ee=K!==null?K.x:0,Ae=K!==null?K.y:0;q.setTexture2D(k,0),J.copyTexSubImage2D(J.TEXTURE_2D,re,0,0,Ee,Ae,Q,ge),F.unbindTexture()},this.copyTextureToTexture=function(k,K,re=null,le=null,Q=0){let ge,Ee,Ae,Ie,ze,Be,Ue,Ge,pt;k.isTexture!==!0&&(Ea("WebGLRenderer: copyTextureToTexture function signature has changed."),le=arguments[0]||null,k=arguments[1],K=arguments[2],Q=arguments[3]||0,re=null);let nt=k.isCompressedTexture?k.mipmaps[Q]:k.image;re!==null?(ge=re.max.x-re.min.x,Ee=re.max.y-re.min.y,Ae=re.isBox3?re.max.z-re.min.z:1,Ie=re.min.x,ze=re.min.y,Be=re.isBox3?re.min.z:0):(ge=nt.width,Ee=nt.height,Ae=nt.depth||1,Ie=0,ze=0,Be=0),le!==null?(Ue=le.x,Ge=le.y,pt=le.z):(Ue=0,Ge=0,pt=0);let Tt=bt.convert(K.format),rt=bt.convert(K.type),qe;K.isData3DTexture?(q.setTexture3D(K,0),qe=J.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(q.setTexture2DArray(K,0),qe=J.TEXTURE_2D_ARRAY):(q.setTexture2D(K,0),qe=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,K.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,K.unpackAlignment);let Qt=J.getParameter(J.UNPACK_ROW_LENGTH),zt=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Ve=J.getParameter(J.UNPACK_SKIP_PIXELS),Oe=J.getParameter(J.UNPACK_SKIP_ROWS),rn=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,nt.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,nt.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ie),J.pixelStorei(J.UNPACK_SKIP_ROWS,ze),J.pixelStorei(J.UNPACK_SKIP_IMAGES,Be);let Hc=k.isDataArrayTexture||k.isData3DTexture,ma=K.isDataArrayTexture||K.isData3DTexture;if(k.isRenderTargetTexture||k.isDepthTexture){let xs=Y.get(k),Vc=Y.get(K),Gc=Y.get(xs.__renderTarget),Wc=Y.get(Vc.__renderTarget);F.bindFramebuffer(J.READ_FRAMEBUFFER,Gc.__webglFramebuffer),F.bindFramebuffer(J.DRAW_FRAMEBUFFER,Wc.__webglFramebuffer);for(let sr=0;sr<Ae;sr++)Hc&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Y.get(k).__webglTexture,Q,Be+sr),k.isDepthTexture?(ma&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Y.get(K).__webglTexture,Q,pt+sr),J.blitFramebuffer(Ie,ze,ge,Ee,Ue,Ge,ge,Ee,J.DEPTH_BUFFER_BIT,J.NEAREST)):ma?J.copyTexSubImage3D(qe,Q,Ue,Ge,pt+sr,Ie,ze,ge,Ee):J.copyTexSubImage2D(qe,Q,Ue,Ge,pt+sr,Ie,ze,ge,Ee);F.bindFramebuffer(J.READ_FRAMEBUFFER,null),F.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else ma?k.isDataTexture||k.isData3DTexture?J.texSubImage3D(qe,Q,Ue,Ge,pt,ge,Ee,Ae,Tt,rt,nt.data):K.isCompressedArrayTexture?J.compressedTexSubImage3D(qe,Q,Ue,Ge,pt,ge,Ee,Ae,Tt,nt.data):J.texSubImage3D(qe,Q,Ue,Ge,pt,ge,Ee,Ae,Tt,rt,nt):k.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Q,Ue,Ge,ge,Ee,Tt,rt,nt.data):k.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Q,Ue,Ge,nt.width,nt.height,Tt,nt.data):J.texSubImage2D(J.TEXTURE_2D,Q,Ue,Ge,ge,Ee,Tt,rt,nt);J.pixelStorei(J.UNPACK_ROW_LENGTH,Qt),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,zt),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Ve),J.pixelStorei(J.UNPACK_SKIP_ROWS,Oe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,rn),Q===0&&K.generateMipmaps&&J.generateMipmap(qe),F.unbindTexture()},this.copyTextureToTexture3D=function(k,K,re=null,le=null,Q=0){return k.isTexture!==!0&&(Ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,le=arguments[1]||null,k=arguments[2],K=arguments[3],Q=arguments[4]||0),Ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(k,K,re,le,Q)},this.initRenderTarget=function(k){Y.get(k).__webglFramebuffer===void 0&&q.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?q.setTextureCube(k,0):k.isData3DTexture?q.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?q.setTexture2DArray(k,0):q.setTexture2D(k,0),F.unbindTexture()},this.resetState=function(){R=0,I=0,C=null,F.reset(),qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}},Tl=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},El=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},_x=new z,bx=new z,Mx=new z,wx=new z,Sx=new fe,Tx=new fe,Ex=new Ce,Ax=new z,Cx=new z,Rx=new z,Px=new fe,Lx=new fe,Ix=new fe,Dx=new z,Ux=new z,Nx=new z,kx=new lt,Ox=new lt,Fx=new z,zx=new Ce,Bx=new z,Hx=new pn,Vx=new Ce,Gx=new qr,Zr=class extends hi{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wx=new Ce,jx=new Ce,Al=class extends wi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Is=new Ce,hf=new Ce,tl=[],uf=new Si,tv=new Ce,Sa=new ct,Ta=new pn,xr=class extends ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Al(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),uf.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),Ta.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Is),hf.multiplyMatrices(i,Is),Sa.matrixWorld=hf,Sa.raycast(e,tl);for(let a=0,o=tl.length;a<o;a++){let l=tl[a];l.instanceId=s,l.object=this,t.push(l)}tl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Al(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(r*this.count),r,this.count,sd,Tn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Su=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},Xx=new Ce,qx=new Ne(1,1,1),Yx=new Vs,Zx=new Si,Jx=new pn,Kx=new z,$x=new z,Qx=new z,ey=new Su,ty=new ct,iy=new z,ny=new z,ry=new Ce,sy=new qr,ay=new pn,oy=new z,ly=new z,cy=new z,hy=new z,uy=new Ce,dy=new qr,py=new pn,fy=new z,Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new fe:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new z,r=[],s=[],a=[],o=new z,l=new Ce;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new z)}s[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Bt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Bt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oa=class extends Oi{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new fe){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tu=class extends Oa{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};il=new z,Mh=new hd,wh=new hd,Sh=new hd,Gs=class extends Oi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(il.subVectors(r[0],r[1]).add(r[0]),o=il);let u=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(il.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=il),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(l),p);v<1e-4&&(v=1),f<1e-4&&(f=v),m<1e-4&&(m=v),Mh.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,v,m),wh.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,v,m),Sh.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,v,m)}else this.curveType==="catmullrom"&&(Mh.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),wh.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Sh.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(Mh.calc(h),wh.calc(h),Sh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Cl=class extends Oi{constructor(e=new fe,t=new fe,i=new fe,r=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new fe){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ra(e,r.x,s.x,a.x,o.x),Ra(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eu=class extends Oi{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ra(e,r.x,s.x,a.x,o.x),Ra(e,r.y,s.y,a.y,o.y),Ra(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends Oi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Au=class extends Oi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pl=class extends Oi{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ca(e,r.x,s.x,a.x),Ca(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ll=class extends Oi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ca(e,r.x,s.x,a.x),Ca(e,r.y,s.y,a.y),Ca(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(df(o,l.x,c.x,h.x,u.x),df(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new fe().fromArray(r))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Tu,CatmullRomCurve3:Gs,CubicBezierCurve:Cl,CubicBezierCurve3:Eu,EllipseCurve:Oa,LineCurve:Rl,LineCurve3:Au,QuadraticBezierCurve:Pl,QuadraticBezierCurve3:Ll,SplineCurve:Il}),Cu=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Dl[r.type]().fromJSON(r))}return this}},Jr=class extends Cu{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Rl(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Pl(this.currentPoint.clone(),new fe(e,t),new fe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new Cl(this.currentPoint.clone(),new fe(e,t),new fe(i,r),new fe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Il(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new Oa(e,t,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ul=class n extends tt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Bt(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new z,d=new fe,p=new z,f=new z,v=new z,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,p.x=1*g,p.y=-m,p.z=0*g,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let x=0;x<=t;x++){let y=i+x*h*r,_=Math.sin(y),E=Math.cos(y);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*_,u.y=e[R].y,u.z=e[R].x*E,a.push(u.x,u.y,u.z),d.x=x/t,d.y=R/(e.length-1),o.push(d.x,d.y);let I=l[3*R+0]*_,C=l[3*R+1],T=l[3*R+0]*E;c.push(I,C,T)}}for(let x=0;x<t;x++)for(let y=0;y<e.length-1;y++){let _=y+x*e.length,E=_,R=_+e.length,I=_+e.length+1,C=_+1;s.push(E,R,C),s.push(I,C,R)}this.setIndex(s),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Ru=class n extends Ul{constructor(e=1,t=1,i=4,r=8){let s=new Jr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Pu=class n extends tt{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new z,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yt=class n extends tt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],f=0,v=[],m=i/2,g=0;function x(y){let _=f,E=new fe,R=new z,I=0,C=y===!0?e:t,T=y===!0?1:-1;for(let O=1;O<=r;O++)u.push(0,m*T,0),d.push(0,T,0),p.push(.5,.5),f++;let P=f;for(let O=0;O<=r;O++){let S=O/r*l+o,V=Math.cos(S),U=Math.sin(S);R.x=C*U,R.y=m*T,R.z=C*V,u.push(R.x,R.y,R.z),d.push(0,T,0),E.x=.5*V+.5,E.y=.5*U*T+.5,p.push(E.x,E.y),f++}for(let O=0;O<r;O++){let S=_+O,V=P+O;y===!0?h.push(V,V+1,S):h.push(V+1,V,S),I+=3}c.addGroup(g,I,y===!0?1:2),g+=I}(function(){let y=new z,_=new z,E=0,R=(t-e)/i;for(let I=0;I<=s;I++){let C=[],T=I/s,P=T*(t-e)+e;for(let O=0;O<=r;O++){let S=O/r,V=S*l+o,U=Math.sin(V),W=Math.cos(V);_.x=P*U,_.y=-T*i+m,_.z=P*W,u.push(_.x,_.y,_.z),y.set(U,R,W).normalize(),d.push(y.x,y.y,y.z),p.push(S,1-T),C.push(f++)}v.push(C)}for(let I=0;I<r;I++)for(let C=0;C<s;C++){let T=v[C][I],P=v[C+1][I],O=v[C+1][I+1],S=v[C][I+1];(e>0||C!==0)&&(h.push(T,P,S),E+=3),(t>0||C!==s-1)&&(h.push(P,O,S),E+=3)}c.addGroup(g,E,0),g+=E})(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lu=class n extends yt{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kr=class n extends tt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(d,p,f,v){let m=v+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let y=d.clone().lerp(f,x/m),_=p.clone().lerp(f,x/m),E=m-x;for(let R=0;R<=E;R++)g[x][R]=R===0&&x===m?y:y.clone().lerp(_,R/E)}for(let x=0;x<m;x++)for(let y=0;y<2*(m-x)-1;y++){let _=Math.floor(y/2);y%2==0?(l(g[x][_+1]),l(g[x+1][_]),l(g[x][_])):(l(g[x][_+1]),l(g[x+1][_+1]),l(g[x+1][_]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let f=3*d;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(d,p,f,v){v<0&&d.x===1&&(a[p]=d.x-1),f.x===0&&f.z===0&&(a[p]=v/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new z,f=new z,v=new z;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],v),o(p,f,v,d)})(r),(function(d){let p=new z;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(d),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let d=new z;for(let f=0;f<s.length;f+=3){d.x=s[f+0],d.y=s[f+1],d.z=s[f+2];let v=u(d)/2/Math.PI+.5,m=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(v,1-m)}var p;(function(){let f=new z,v=new z,m=new z,g=new z,x=new fe,y=new fe,_=new fe;for(let E=0,R=0;E<s.length;E+=9,R+=6){f.set(s[E+0],s[E+1],s[E+2]),v.set(s[E+3],s[E+4],s[E+5]),m.set(s[E+6],s[E+7],s[E+8]),x.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),g.copy(f).add(v).add(m).divideScalar(3);let I=u(g);h(x,R+0,f,I),h(y,R+2,v,I),h(_,R+4,m,I)}})(),(function(){for(let f=0;f<a.length;f+=6){let v=a[f+0],m=a[f+2],g=a[f+4],x=Math.max(v,m,g),y=Math.min(v,m,g);x>.9&&y<.1&&(v<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),g<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(s.slice(),3)),this.setAttribute("uv",new Re(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Iu=class n extends Kr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nl=new z,rl=new z,Th=new z,sl=new pr,Du=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(fl*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:v,b:m,c:g}=sl;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),sl.getNormal(Th),u[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let x=0;x<3;x++){let y=(x+1)%3,_=u[x],E=u[y],R=sl[h[x]],I=sl[h[y]],C=`${_}_${E}`,T=`${E}_${_}`;T in d&&d[T]?(Th.dot(d[T].normal)<=s&&(p.push(R.x,R.y,R.z),p.push(I.x,I.y,I.z)),d[T]=null):C in d||(d[C]={index0:c[x],index1:c[y],normal:Th.clone()})}}for(let f in d)if(d[f]){let{index0:v,index1:m}=d[f];nl.fromBufferAttribute(o,v),rl.fromBufferAttribute(o,m),p.push(nl.x,nl.y,nl.z),p.push(rl.x,rl.y,rl.z)}this.setAttribute("position",new Re(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ws=class extends Jr{constructor(e){super(e),this.uuid=qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Jr().fromJSON(r))}return this}},iv=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=pf(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=(function(f,v,m,g){let x=[],y,_,E,R,I;for(y=0,_=v.length;y<_;y++)E=v[y]*g,R=y<_-1?v[y+1]*g:f.length,I=pf(f,E,R,g,!1),I===I.next&&(I.steiner=!0),x.push(hv(I));for(x.sort(ov),y=0;y<x.length;y++)m=lv(x[y],m);return m})(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<r;f+=t)u=n[f],d=n[f+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Fa(s,a,t,o,l,p,0),a};fr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];mf(e),gf(i,e);let a=e.length;t.forEach(mf);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,gf(i,t[l]);let o=iv(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};Ha=class n extends tt{constructor(e=new Ws([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:dv,y,_,E,R,I,C=!1;g&&(y=g.getSpacedPoints(h),C=!0,d=!1,_=g.computeFrenetFrames(h,!1),E=new z,R=new z,I=new z),d||(m=0,p=0,f=0,v=0);let T=o.extractPoints(c),P=T.shape,O=T.holes;if(!fr.isClockWise(P)){P=P.reverse();for(let B=0,M=O.length;B<M;B++){let A=O[B];fr.isClockWise(A)&&(O[B]=A.reverse())}}let S=fr.triangulateShape(P,O),V=P;for(let B=0,M=O.length;B<M;B++){let A=O[B];P=P.concat(A)}function U(B,M,A){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(M,A)}let W=P.length,X=S.length;function $(B,M,A){let w,b,L,G=B.x-M.x,F=B.y-M.y,j=A.x-B.x,Y=A.y-B.y,q=G*G+F*F,te=G*Y-F*j;if(Math.abs(te)>Number.EPSILON){let Z=Math.sqrt(q),ne=Math.sqrt(j*j+Y*Y),de=M.x-F/Z,he=M.y+G/Z,xe=((A.x-Y/ne-de)*Y-(A.y+j/ne-he)*j)/(G*Y-F*j);w=de+G*xe-B.x,b=he+F*xe-B.y;let ve=w*w+b*b;if(ve<=2)return new fe(w,b);L=Math.sqrt(ve/2)}else{let Z=!1;G>Number.EPSILON?j>Number.EPSILON&&(Z=!0):G<-Number.EPSILON?j<-Number.EPSILON&&(Z=!0):Math.sign(F)===Math.sign(Y)&&(Z=!0),Z?(w=-F,b=G,L=Math.sqrt(q)):(w=G,b=F,L=Math.sqrt(q/2))}return new fe(w/L,b/L)}let ee=[];for(let B=0,M=V.length,A=M-1,w=B+1;B<M;B++,A++,w++)A===M&&(A=0),w===M&&(w=0),ee[B]=$(V[B],V[A],V[w]);let se=[],ue,ie=ee.concat();for(let B=0,M=O.length;B<M;B++){let A=O[B];ue=[];for(let w=0,b=A.length,L=b-1,G=w+1;w<b;w++,L++,G++)L===b&&(L=0),G===b&&(G=0),ue[w]=$(A[w],A[L],A[G]);se.push(ue),ie=ie.concat(ue)}for(let B=0;B<m;B++){let M=B/m,A=p*Math.cos(M*Math.PI/2),w=f*Math.sin(M*Math.PI/2)+v;for(let b=0,L=V.length;b<L;b++){let G=U(V[b],ee[b],w);pe(G.x,G.y,-A)}for(let b=0,L=O.length;b<L;b++){let G=O[b];ue=se[b];for(let F=0,j=G.length;F<j;F++){let Y=U(G[F],ue[F],w);pe(Y.x,Y.y,-A)}}}let oe=f+v;for(let B=0;B<W;B++){let M=d?U(P[B],ie[B],oe):P[B];C?(R.copy(_.normals[0]).multiplyScalar(M.x),E.copy(_.binormals[0]).multiplyScalar(M.y),I.copy(y[0]).add(R).add(E),pe(I.x,I.y,I.z)):pe(M.x,M.y,0)}for(let B=1;B<=h;B++)for(let M=0;M<W;M++){let A=d?U(P[M],ie[M],oe):P[M];C?(R.copy(_.normals[B]).multiplyScalar(A.x),E.copy(_.binormals[B]).multiplyScalar(A.y),I.copy(y[B]).add(R).add(E),pe(I.x,I.y,I.z)):pe(A.x,A.y,u/h*B)}for(let B=m-1;B>=0;B--){let M=B/m,A=p*Math.cos(M*Math.PI/2),w=f*Math.sin(M*Math.PI/2)+v;for(let b=0,L=V.length;b<L;b++){let G=U(V[b],ee[b],w);pe(G.x,G.y,u+A)}for(let b=0,L=O.length;b<L;b++){let G=O[b];ue=se[b];for(let F=0,j=G.length;F<j;F++){let Y=U(G[F],ue[F],w);C?pe(Y.x,Y.y+y[h-1].y,y[h-1].x+A):pe(Y.x,Y.y,u+A)}}}function ce(B,M){let A=B.length;for(;--A>=0;){let w=A,b=A-1;b<0&&(b=B.length-1);for(let L=0,G=h+2*m;L<G;L++){let F=W*L,j=W*(L+1);N(M+w+F,M+b+F,M+b+j,M+w+j)}}}function pe(B,M,A){l.push(B),l.push(M),l.push(A)}function me(B,M,A){D(B),D(M),D(A);let w=r.length/3,b=x.generateTopUV(i,r,w-3,w-2,w-1);H(b[0]),H(b[1]),H(b[2])}function N(B,M,A,w){D(B),D(M),D(w),D(M),D(A),D(w);let b=r.length/3,L=x.generateSideWallUV(i,r,b-6,b-3,b-2,b-1);H(L[0]),H(L[1]),H(L[3]),H(L[1]),H(L[2]),H(L[3])}function D(B){r.push(l[3*B+0]),r.push(l[3*B+1]),r.push(l[3*B+2])}function H(B){s.push(B.x),s.push(B.y)}(function(){let B=r.length/3;if(d){let M=0,A=W*M;for(let w=0;w<X;w++){let b=S[w];me(b[2]+A,b[1]+A,b[0]+A)}M=h+2*m,A=W*M;for(let w=0;w<X;w++){let b=S[w];me(b[0]+A,b[1]+A,b[2]+A)}}else{for(let M=0;M<X;M++){let A=S[M];me(A[2],A[1],A[0])}for(let M=0;M<X;M++){let A=S[M];me(A[0]+W*h,A[1]+W*h,A[2]+W*h)}}i.addGroup(B,r.length/3-B,0)})(),(function(){let B=r.length/3,M=0;ce(V,M),M+=V.length;for(let A=0,w=O.length;A<w;A++){let b=O[A];ce(b,M),M+=b.length}i.addGroup(B,r.length/3-B,1)})()}this.setAttribute("position",new Re(r,3)),this.setAttribute("uv",new Re(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Dl[r.type]().fromJSON(r)),new n(i,e.options)}},dv={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new fe(s,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*r],p=e[3*r+1],f=e[3*r+2],v=e[3*s],m=e[3*s+1],g=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-u),new fe(d,1-f),new fe(v,1-g)]:[new fe(o,1-l),new fe(h,1-u),new fe(p,1-f),new fe(m,1-g)]}},Qr=class n extends Kr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ku=class n extends Kr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ou=class n extends tt{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(r=Math.max(1,r)),p=new z,f=new fe;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let g=s+m/i*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let v=0;v<r;v++){let m=v*(i+1);for(let g=0;g<i;g++){let x=g+m,y=x,_=x+i+1,E=x+i+2,R=x+1;o.push(y,_,R),o.push(_,E,R)}}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Fu=class n extends tt{constructor(e=new Ws([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;fr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=f.length;m<g;m++){let x=f[m];fr.isClockWise(x)===!0&&(f[m]=x.reverse())}let v=fr.triangulateShape(p,f);for(let m=0,g=f.length;m<g;m++){let x=f[m];p=p.concat(x)}for(let m=0,g=p.length;m<g;m++){let x=p[m];r.push(x.x,x.y,0),s.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=v.length;m<g;m++){let x=v[m],y=x[0]+u,_=x[1]+u,E=x[2]+u;i.push(y,_,E),l+=3}}this.setIndex(i),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(s,3)),this.setAttribute("uv",new Re(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},Ht=class n extends tt{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new z,d=new z,p=[],f=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],y=g/i,_=0;g===0&&a===0?_=.5/t:g===i&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let R=E/t;u.x=-e*Math.cos(r+R*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(r+R*s)*Math.sin(a+y*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+_,1-y),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let y=h[g][x+1],_=h[g][x],E=h[g+1][x],R=h[g+1][x+1];(g!==0||a>0)&&p.push(y,_,R),(g!==i-1||l<Math.PI)&&p.push(_,E,R)}this.setIndex(p),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},zu=class n extends Kr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Bu=class n extends tt{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new z,u=new z,d=new z;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let v=f/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let v=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,g=(r+1)*(p-1)+f,x=(r+1)*p+f;a.push(v,m,x),a.push(m,g,x)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(l,3)),this.setAttribute("uv",new Re(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Hu=class n extends tt{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=new z,d=new z,p=new z,f=new z,v=new z,m=new z,g=new z;for(let y=0;y<=i;++y){let _=y/i*s*Math.PI*2;x(_,s,a,e,p),x(_+.01,s,a,e,f),m.subVectors(f,p),g.addVectors(f,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let E=0;E<=r;++E){let R=E/r*Math.PI*2,I=-t*Math.cos(R),C=t*Math.sin(R);u.x=p.x+(I*g.x+C*v.x),u.y=p.y+(I*g.y+C*v.y),u.z=p.z+(I*g.z+C*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(y/i),h.push(E/r)}}for(let y=1;y<=i;y++)for(let _=1;_<=r;_++){let E=(r+1)*(y-1)+(_-1),R=(r+1)*y+(_-1),I=(r+1)*y+_,C=(r+1)*(y-1)+_;o.push(E,R,C),o.push(R,I,C)}function x(y,_,E,R,I){let C=Math.cos(y),T=Math.sin(y),P=E/_*y,O=Math.cos(P);I.x=R*(2+O)*.5*C,I.y=R*(2+O)*T*.5,I.z=R*Math.sin(P)*.5}this.setIndex(o),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Va=class n extends tt{constructor(e=new Ll(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,l=new z,c=new fe,h=new z,u=[],d=[],p=[],f=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],x=a.binormals[m];for(let y=0;y<=r;y++){let _=y/r*Math.PI*2,E=Math.sin(_),R=-Math.cos(_);l.x=R*g.x+E*x.x,l.y=R*g.y+E*x.y,l.z=R*g.z+E*x.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=r;g++)c.x=m/t,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=r;g++){let x=(r+1)*(m-1)+(g-1),y=(r+1)*m+(g-1),_=(r+1)*m+g,E=(r+1)*(m-1)+g;f.push(x,y,E),f.push(y,_,E)}})()})(),this.setIndex(f),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(d,3)),this.setAttribute("uv",new Re(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Dl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vu=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new z,s=new z;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,g),vf(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),vf(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Re(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};my=Object.freeze({__proto__:null,BoxGeometry:xt,CapsuleGeometry:Ru,CircleGeometry:Pu,ConeGeometry:Lu,CylinderGeometry:yt,DodecahedronGeometry:Iu,EdgesGeometry:Du,ExtrudeGeometry:Ha,IcosahedronGeometry:Qr,LatheGeometry:Ul,OctahedronGeometry:ku,PlaneGeometry:ka,PolyhedronGeometry:Kr,RingGeometry:Ou,ShapeGeometry:Fu,SphereGeometry:Ht,TetrahedronGeometry:zu,TorusGeometry:Bu,TorusKnotGeometry:Hu,TubeGeometry:Va,WireframeGeometry:Vu}),Rn=class extends Yr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};js=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends js{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fp,endingEnd:fp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case mp:s=e,o=2*t-i;break;case gp:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mp:a=e,l=2*i-t;break;case gp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),v=f*f,m=v*f,g=-d*m+2*d*v-d*f,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*f+1,y=(-1-p)*m+(1.5+p)*v+.5*f,_=p*m-p*v;for(let E=0;E!==o;++E)s[E]=g*a[h+E]+x*a[c+E]+y*a[l+E]+_*a[u+E];return s}},Wu=class extends js{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},ju=class extends js{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ml:t=this.InterpolantFactoryMethodDiscrete;break;case au:t=this.InterpolantFactoryMethodLinear;break;case Yc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return au;case this.InterpolantFactoryMethodSmooth:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&pv(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Yc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};dn.prototype.TimeBufferType=Float32Array,dn.prototype.ValueBufferType=Float32Array,dn.prototype.DefaultInterpolation=au;Wr=class extends dn{constructor(e,t,i){super(e,t,i)}};Wr.prototype.ValueTypeName="bool",Wr.prototype.ValueBufferType=Array,Wr.prototype.DefaultInterpolation=ml,Wr.prototype.InterpolantFactoryMethodLinear=void 0,Wr.prototype.InterpolantFactoryMethodSmooth=void 0;Xu=class extends dn{};Xu.prototype.ValueTypeName="color";qu=class extends dn{};qu.prototype.ValueTypeName="number";Yu=class extends js{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(s,0,a,c-o,a,c,l);return s}},Nl=class extends dn{InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}};Nl.prototype.ValueTypeName="quaternion",Nl.prototype.InterpolantFactoryMethodSmooth=void 0;jr=class extends dn{constructor(e,t,i){super(e,t,i)}};jr.prototype.ValueTypeName="string",jr.prototype.ValueBufferType=Array,jr.prototype.DefaultInterpolation=ml,jr.prototype.InterpolantFactoryMethodLinear=void 0,jr.prototype.InterpolantFactoryMethodSmooth=void 0;Zu=class extends dn{};Zu.prototype.ValueTypeName="vector";xf={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ju=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},fv=new Ju,Ga=class{constructor(e){this.manager=e!==void 0?e:fv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";Ku=class extends Ga{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=xf.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=Da("img");function l(){h(),xf.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},kl=class extends Ga{constructor(e){super(e)}load(e,t,i,r){let s=new hi,a=new Ku(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,r),s}},Ol=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Fl=class extends Ol{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Eh=new Ce,yf=new z,_f=new z,$u=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gy=new Ce,vy=new z,xy=new z,Qu=class extends $u{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wa=class extends Ol{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},yy=new Ce,_y=new Ce,by=new Ce,My=new z,wy=new An,Sy=new z,Ty=new z,Ey=new z,Ay=new An,Cy=new z,Ry=new z,ud="\\[\\]\\.:\\/",mv=new RegExp("["+ud+"]","g"),Ah="[^"+ud+"]",gv="[^"+ud.replace("\\.","")+"]",vv=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Ah)+/(WCOD+)?/.source.replace("WCOD",gv)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah)+"$"),xv=["material","materials","bones","map"],ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mv,"")}static parseTrackName(e){let t=vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);xv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=class{constructor(n,e,t){let i=t||ot.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray],ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Py=new Float32Array(1),bf=new Ce,zl=class{constructor(e,t,i=0,r=1/0){this.ray=new qr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(e,t=!0,i=[]){return ed(e,this,i,t),i.sort(Mf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ed(e[r],this,i,t);return i.sort(Mf),i}};Ly=new fe,Iy=new z,Dy=new z,Uy=new z,Ny=new z,ky=new Ce,Oy=new Ce,Fy=new z,zy=new Ne,By=new Ne,Hy=new z,Vy=new z,Gy=new z,Wy=new z,jy=new Na,Xy=new Si,qy=new z;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function _t(n,e,t,i,r){let[s,a,o]=e,l=t[0]-s,c=t[1]-a,h=t[2]-o;n.put(yv,s+l/2,a+c/2,o+h/2,i,jl(l,c,h),i,r,Math.atan2(l,h),Math.atan2(jl(l,h),c))}function Wl(n,e,t,i,r,s,a=.08,o=1,l=0){let c=Math.ceil(42*o);for(let h=0;h<c;h++){let u=l+2*qn*o*(h+.5)/c;n.block(e+r*Pn(u),t,i+r*di(u),a,.024,2*qn*r*o/c+.012,s,-u)}}function Xl(n,e,t){let i=e+.39,r=["#5f935e","#bc714e","#4e92a1"][t-1];n.block(0,e+.075,0,24.34,.32,18.34,"#382f26"),n.block(0,e+.274,0,24.15,.15,18.15,"#beb5a4"),n.block(0,i-.027,0,23.64,.054,17.64,t===3?"#3b727b":"#516365"),n.block(0,i+.016,0,21.95,.03,14.4,r);let s=t===3?9:10.1,a=t===3?4.5:6.48,o=(l,c,h,u,d=ni)=>n.block(l,i+.067,c,h,.019,u,d);if(t===1)for(let l=-5;l<=5;l+=2)n.block(l*2,i+.04,0,1.97,.012,14.38,"#699f60");t===3&&n.block(0,i+.04,0,18,.024,9,"#d58f6b"),o(0,0,.088,a*2);for(let l of[-1,1]){if(o(0,l*a,2*s,.092),o(l*s,0,.092,2*a),t===1){n.block(l*(s-1.6),i+.052,0,.15,.025,.15,ni),o(l*(s-2),0,.085,6.6);for(let c of[-1,1])o(l*(s-1),c*3.3,2,.085),n.cylinder(l*s,i+1.04,c*1.65,.105,2,ni),_t(n,[l*s,i+2,c*1.65],[l*(s+.97),i+.1,c*1.65],.055,Xa);n.block(l*s,i+2.03,0,.1,.11,3.37,ni);for(let c=0;c<=12;c++)_t(n,[l*s,i+2,1.65-.275*c],[l*(s+.97),i+.1,1.65-.275*c],.022,ni);for(let c=1;c<=7;c++)n.block(l*(s+.97*c/7),i+2-1.9*c/7,0,.023,.023,3.33,ni)}else if(t===2){n.block(l*7.9,i+.04,0,4.32,.014,4.26,"#43626c");for(let c of[-2.15,2.15])o(l*7.87,c,4.42,.09);o(5.68*l,0,.092,4.4),Wl(n,5.68*l,i+.068,0,1.36,ni),Wl(n,10.06*l,i+.068,0,5.73,ni,.09,.5,l===1?qn/2:-qn/2),n.block(l*10.75,i+1.75,0,.23,3.5,.26,Ut),n.block(l*10.11,i+3.45,0,1.49,.18,.18,Ut),n.block(l*9.39,i+3.5,0,.09,1.12,1.98,ni);for(let c of[-1,1])n.block(l*9.335,i+3.4,.33*c,.05,.54,.046,Zs),n.block(l*9.335,i+3.4+.25*c,0,.05,.045,.67,Zs);Wl(n,9.02*l,i+3.08,0,.29,"#e25320",.053);for(let c=0;c<9;c++){let h=c*.698;_t(n,[l*9.02+.27*Pn(h),i+3.08,.27*di(h)],[l*9.02+.175*Pn(h+.31),i+2.66,.175*di(h+.31)],.019,ni)}}else o(l*3,0,.078,9),n.cylinder(0,i+1.37,l*5.22,.13,2.74,Ut),n.cylinder(0,i+.65,l*5.22,.23,1.3,Zs);for(let c=-4;c<=4;c++){let h=c%4===0;n.cylinder(c*2.9,i+(h?2.12:1.55),8.56*l,.073,h?4.24:3.1,Ut),h&&(n.block(c*2.9,i+4.25,8.56*l,.83,.4,.14,Ut,0,l*.3),n.glow(c*2.9,i+4.22,8.45*l,.72,.28,.036,"#ffe9ae",0,l*.3))}for(let c=0;c<12;c++){let h=c===11?.063:.014;n.block(0,i+.12+c*.269,8.56*l,23.23,h,h,Ut),n.block(l*11.6,i+.12+c*.269,0,h,h,17.18,Ut)}for(let c=-13;c<=13;c++)n.block(l*11.61,i+1.56,c*.63,.018,3.05,.018,Ut);for(let c=-18;c<=18;c++)n.block(c*.64,i+1.56,l*8.56,.017,3.05,.017,Ut);for(let c=-2;c<=2;c++)n.cylinder(l*11.6,i+1.55,c*2.85,.073,3.1,Ut);n.block(l*6.2,i+.53,-7.77,3.47,.12,.56,"#b67c44");for(let c of[-1.34,1.34])n.block(l*6.2+c,i+.25,-7.77,.16,.51,.48,Ut)}if(t===3){for(let l=0;l<=7;l++)n.block(0,i+1.44+l*.145,0,.026,l===7?.083:.022,10.36,l===7?ni:Ut);for(let l=-31;l<=31;l++)n.block(0,i+1.95,l*.16,.018,1,.018,Ut)}else Wl(n,0,i+.069,0,t===1?2.15:1.66,ni);n.put(_v,2.8,i+.23,1.63,.32,.32,.32,[ni,"#ff7b32",bv][t-1]),n.block(0,i+.04,-7.84,2.28,.074,1.13,Ut),n.block(0,i+.091,-7.84,2.18,.043,1.04,"#8e928b")}function jf(n){let e="#c18d59",t="#895436",i="#e8ca85",r="#167fca",s="#429358",a="#f18131",o="#f8c335",l=(c,h,u,d)=>_t(n,c,h,u,d);n.cylinder(25.4,.145,19.1,21,.19,"#cfb27f",12.15),n.cylinder(29.72,.252,19.1,11.12,.025,"#ac7655",10.7);for(let c=0;c<10;c++)for(let h=0;h<8;h++)(c-4.5)**2/23+(h-3.5)**2/16>=1||n.block(29.7+c-4.5,.272,19.3+h-3.5,.97,.04,.97,(c+h)%2?"#46796c":"#a85846");for(let c=0;c<62;c++){let h=2*qn*c/62;di(h)>.5&&Math.abs(Pn(h))<.32||Math.abs(di(h))<.17||n.block(25.4+10.31*Pn(h),.5,19+6*di(h),.48,.93,.1,t,-h-qn/2)}for(let[c,h,u,d]of[[18.55,18.5,1.56,1.74],[23.25,17.6,1.81,2.21]]){n.cylinder(c,d,h,u*2,.24,t),n.cylinder(c,d+.13,h,u*1.98,.034,e);for(let p=0;p<32;p++){let f=p*qn/16,v=c+Pn(f)*u,m=h+di(f)*u;p%4===2&&n.cylinder(v,d*.5,m,.16,d,t),!(Math.abs(di(f))<.39||di(f)>.62&&Math.abs(Pn(f))<.46)&&n.block(v,d+1.25,m,.157,2.4+.32*di(f*2),.107,p%2?e:t,-f)}for(let p of[-1,1])l([c+p*.55,d+.14,h+u-.2],[c+p*.55,.39,h+u+2.56],.145,Xa),l([c+p*.55,.39,h+u+2.56],[c+p*.55,.39,h+u+3.07],.145,Xa);n.block(c,d/2+.198,h+u+1.19,1.075,.121,jl(d-.25,2.77),Xa,0,Math.atan2(d-.25,2.77)),n.block(c,.32,h+u+2.83,1.05,.12,.58,Xa)}for(let c=0;c<22;c++){let h=18.55+c*.22,u=1.84+c*.021,d=18.45-c*.04;n.block(h,u,d,.22,.115,1.49,e,.17);for(let p of[-1,1])n.block(h,u+.51,d+p*.719,.112,1.13,.098,t)}for(let c=0;c<9;c++)n.block(21,.33+c*.173,21.33-c*.32,1.27,.14,.369,t);for(let[c,h,u,d,p]of[[0,27.23,18.7,1.5,r],[1,30.77,18.8,2.07,Zs],[2,33.28,17.86,1.61,s]]){for(let f of[-1,1])for(let v of[-1,1])n.cylinder(h+f*.88,(d+2.22)/2,u+v*.87,.118,d+2.19,"#382d27"),n.globe(h+f*.88,d+2.2,u+v*.87,.204,.189,.204,p);n.block(h,d,u,1.84,.17,1.84,Ut),n.soft(h,d+2.16,u,2.27,.32,2.24,p),n.globe(h,d+2.48,u,1.34,.85,1.47,p),n.globe(h,d+2.76,u+.58,.85,.85,.81,p),n.globe(h,d+2.7,u+.99,.615,.34,.34,c===1?a:o);for(let f of[-1,1])n.globe(h+.218*f,d+2.93,u+.889,.187,.219,.124,ni),n.globe(h+.218*f,d+2.93,u+.962,.075,.089,.056,Ut),n.soft(h+f*.86,d+.583,u,.104,1,1.22,c===0?o:a);if(!c)for(let f=-4;f<=4;f++){let v=f*.26;n.globe(h+.91*di(v),d+2.68+.98*Pn(v),u-.5,.49,.82,.22,r),n.globe(h+.91*di(v),d+2.74+.98*Pn(v),u-.39,.12,.165,.045,"#1958a7")}if(c===2){for(let f=0;f<=6;f++)n.block(h,.32+f*.206,u+2.63-.26*f,1.3,.14,.32,f%2?Zs:o);continue}for(let f=0;f<18;f++){let v=f/18,m=v+1/18,g=E=>d+.07-(d-.24)*E*E*(3-2*E),x=u+.86+3.61*v,y=u+.86+3.61*m,_=c?a:o;n.block(h,(g(v)+g(m))/2,(x+y)/2,.96,.092,jl(.2,g(m)-g(v))+.028,_,0,Math.atan2(g(v)-g(m),.2));for(let E of[-1,1])l([h+E*.49,g(v)+.072,x],[h+E*.49,g(m)+.072,y],.173,_)}}for(let c=0;c<=9;c++){let h=c/9;for(let u=0;u<12;u++){let d=p=>[28.11+1.78*h,2.12+.582*h+.635*Pn(p*qn/6),18.73+.636*di(p*qn/6)];l(d(u),d(u+1),.041,i),c===0&&l(d(u),[d(u)[0]+1.78,d(u)[1]+.58,d(u)[2]],.036,ni)}}n.block(32.08,1.885,18.46,1.41,.148,1.21,s,.31);for(let c=0;c<5;c++){let h=26+c*.7,u=23.18+.28*di(c*1.3);n.cylinder(h,.367,u,.14,.534,Ut),n.cylinder(h,.625,u,.51,.114,[s,o,Zs,r,a][c])}for(let c of[19,30,34]){n.block(c,.545,13.43,2.75,.15,.52,e);for(let h of[-1,1])n.block(c+h,.34,13.43,.14,.42,.55,Ut)}}var yv,_v,ni,Ut,bv,Xa,Zs,di,Pn,qn,jl,qa,es=Et(()=>{Ti();yv=new yt(.5,.5,1,10),_v=new Qr(.5,1),ni="#fbfaf1",Ut="#30393b",bv="#ecb028",Xa="#cad4d2",Zs="#dd452f",{sin:di,cos:Pn,PI:qn,hypot:jl}=Math;qa=[["\u041C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0438 \u0438\u0433\u0440\u0430 \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u043E\u043C\u0430\u043D\u0434\u0430\u0445. \u041D\u0430 \u043F\u043E\u043B\u0435 \u0441 \u043F\u043E\u043B\u043E\u0441\u0430\u0442\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0434\u0432\u043E\u0435 \u0432\u043E\u0440\u043E\u0442 \u0441 \u0441\u0435\u0442\u043A\u0430\u043C\u0438.","\u0418\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0442\u0440\u0430\u0432\u0430","20,2 \xD7 13 \u043C"],["\u0411\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B","\u0414\u0432\u0430 \u0449\u0438\u0442\u0430 \u0441 \u043A\u043E\u043B\u044C\u0446\u0430\u043C\u0438, \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0430 \u0448\u0442\u0440\u0430\u0444\u043D\u043E\u0439 \u0437\u043E\u043D\u044B \u0438 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0440\u0443\u0433. \u041C\u043E\u0436\u043D\u043E \u0438\u0433\u0440\u0430\u0442\u044C \u043D\u0430 \u043E\u0434\u043D\u043E \u043A\u043E\u043B\u044C\u0446\u043E \u0438\u043B\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0434\u0432\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u044B.","\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u043E\u043B\u0438\u043C\u0435\u0440","20,2 \xD7 13 \u043C"],["\u0412\u043E\u043B\u0435\u0439\u0431\u043E\u043B","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 \u0441 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u044B\u043C\u0438 \u0431\u043E\u043A\u043E\u0432\u044B\u043C\u0438 \u043B\u0438\u043D\u0438\u044F\u043C\u0438, \u0441\u0435\u0442\u043A\u043E\u0439 \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0437\u043E\u043D\u043E\u0439 \u043F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443. \u0412\u0434\u043E\u043B\u044C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0441\u0442\u043E\u044F\u0442 \u0441\u043A\u0430\u043C\u044C\u0438.","\u0423\u043F\u0440\u0443\u0433\u043E\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435","18 \xD7 9 \u043C"]]});function Fi(n,e,t,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Ya.copy(e),Ya[i]=0,Ya.normalize();let c=.5*a/(a+o),h=1-Ya.angleTo(n)/l;return Math.sign(Ya[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ya,Ln,ql=Et(()=>{Ti();Ya=new z;Ln=class extends xt{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new z,l=new z,c=new z(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,f=new z,v=.5/r;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:f.set(1,0,0),d[g+0]=Fi(f,l,"z","y",s,i),d[g+1]=1-Fi(f,l,"y","z",s,t);break;case 1:f.set(-1,0,0),d[g+0]=1-Fi(f,l,"z","y",s,i),d[g+1]=1-Fi(f,l,"y","z",s,t);break;case 2:f.set(0,1,0),d[g+0]=1-Fi(f,l,"x","z",s,e),d[g+1]=Fi(f,l,"z","x",s,i);break;case 3:f.set(0,-1,0),d[g+0]=1-Fi(f,l,"x","z",s,e),d[g+1]=1-Fi(f,l,"z","x",s,i);break;case 4:f.set(0,0,1),d[g+0]=1-Fi(f,l,"x","y",s,e),d[g+1]=1-Fi(f,l,"y","x",s,t);break;case 5:f.set(0,0,-1),d[g+0]=Fi(f,l,"x","y",s,e),d[g+1]=1-Fi(f,l,"y","x",s,t);break}}}});function Za(n,e,t){return"#"+[1,3,5].map(i=>Math.round(parseInt(n.slice(i,i+2),16)*(1-t)+parseInt(e.slice(i,i+2),16)*t).toString(16).padStart(2,"0")).join("")}function Zl(n=1){let e=Math.floor((n-1)/4),t=(e+n-1)%4,i=(e*11+t*8)%42,r=Math.floor(i/6),s=i%6,a=Yl[t],[o,l,c,h,u]=Mv[s],d=(t+e)%4;return{...a,index:t,trim:r,tone:s,textile:o,accent:l,deep:u,art:d,lamp:wv[r],rug:Za(h,a.seating,.14),sofa:Za(c,a.seating,r%2?.24:.5),plaster:Za(a.wall,l,[.08,.16,.25,.32,.04,.2,.12][r]),door:Za("#ffffff",l,[0,.08,.19,.04,.29,.12,.23][r]),wallPanel:Za(a.wall,u,[.05,.34,.5,.02,.22,.46,.68][r])}}function Xf(n){let e=n.materials;return[[e[1],"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0438 \u0441\u043F\u0430\u043B\u044C\u043D\u044F","\u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0441 \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C. \u0421\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0438\u043D\u0442\u0443\u0441 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0446\u0432\u0435\u0442 \u0441\u0442\u0435\u043D\u044B.",1],[e[0],"\u0414\u0432\u0435\u0440\u0438 \u0438 \u043F\u0430\u043D\u0435\u043B\u0438","\u041F\u0430\u043D\u0435\u043B\u0438 \u0441 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u043C \u0434\u0440\u0435\u0432\u0435\u0441\u0438\u043D\u044B. \u041C\u0435\u0436\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u044B\u0435 \u0434\u0432\u0435\u0440\u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0432 \u043E\u0434\u043D\u043E\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438 \u0441\u043E \u0441\u0442\u0435\u043D\u043E\u0439.",0],[e[2],"\u0412\u0430\u043D\u043D\u0430\u044F \u0438 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430","\u041A\u0440\u0443\u043F\u043D\u043E\u0444\u043E\u0440\u043C\u0430\u0442\u043D\u044B\u0439 \u043A\u0435\u0440\u0430\u043C\u043E\u0433\u0440\u0430\u043D\u0438\u0442 \u043F\u043E\u0434 \u043A\u0430\u043C\u0435\u043D\u044C. \u0412 \u0432\u0430\u043D\u043D\u043E\u0439 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u043E\u043B, \u0434\u0443\u0448\u0435\u0432\u0430\u044F \u0437\u043E\u043D\u0430 \u0438 \u0437\u0435\u0440\u043A\u0430\u043B\u043E \u0441 \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u043E\u0439.",2],[e[3],"\u0424\u0430\u0440\u0442\u0443\u043A \u0438 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u043E\u0441\u0442\u0440\u043E\u0432","\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u043C \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0430\u043C\u043D\u044F. \u0421\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0430 \u0438 \u0444\u0430\u0440\u0442\u0443\u043A \u0432\u0445\u043E\u0434\u044F\u0442 \u0432 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u043A\u0443\u0445\u043D\u0438.",3]]}var Yl,Mv,wv,Jl=Et(()=>{Yl=[{name:"\u042F\u043D\u0442\u0430\u0440\u044C",map:"material",wood:"#724534",wall:"#f2e9da",metal:"#d19b54",light:"#ffdea4",seating:"#f4e0bf",mood:"\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u043F\u0435\u0441\u043E\u0447\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0438 \u0442\u0451\u043F\u043B\u0430\u044F \u043B\u0430\u0442\u0443\u043D\u044C. \u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u043F\u043E\u0434\u0447\u0451\u0440\u043A\u0438\u0432\u0430\u0435\u0442 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u0442\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D\u0430.",materials:["\u0428\u043F\u043E\u043D \u043E\u0440\u0435\u0445\u0430","\u0414\u0443\u0431, \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0430\u044F \u0451\u043B\u043E\u0447\u043A\u0430","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0442\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D","\u041C\u0440\u0430\u043C\u043E\u0440 \u0441 \u0437\u043E\u043B\u043E\u0442\u044B\u043C\u0438 \u0436\u0438\u043B\u0430\u043C\u0438"]},{name:"\u0421\u0435\u0432\u0435\u0440",map:"bianco",wood:"#d0bfa5",wall:"#f4f4f0",metal:"#999fa2",light:"#fff8eb",seating:"#dae4e5",mood:"\u041F\u043E\u0447\u0442\u0438 \u0431\u0435\u043B\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u043E\u0442\u0440\u0430\u0436\u0430\u044E\u0442 \u0434\u043D\u0435\u0432\u043D\u043E\u0439 \u0441\u0432\u0435\u0442. \u042F\u0441\u0435\u043D\u044C \u0441 \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u0432\u043E\u043B\u043E\u043A\u043D\u0430\u043C\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0434\u0443\u0431 \u0441\u043E\u0447\u0435\u0442\u0430\u044E\u0442\u0441\u044F \u0441 \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C.",materials:["\u0412\u044B\u0431\u0435\u043B\u0435\u043D\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","\u041F\u0430\u043B\u0443\u0431\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0438\u0437 \u0434\u0443\u0431\u0430","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044F\u043A","\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u0440\u0430\u0440\u0441\u043A\u0438\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"]},{name:"\u0413\u0440\u0430\u0444\u0438\u0442",map:"nero",wood:"#493328",wall:"#aea7a1",metal:"#9a7850",light:"#ffdc9c",seating:"#af967e",mood:"\u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 \u0447\u0435\u0440\u0435\u0434\u0443\u044E\u0442\u0441\u044F \u0441 \u0441\u0435\u0440\u044B\u043C \u043A\u0430\u043C\u043D\u0435\u043C. \u041A\u043E\u043D\u0442\u0443\u0440\u043D\u0430\u044F \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u043E\u0442\u0434\u0435\u043B\u044F\u0435\u0442 \u043C\u0435\u0431\u0435\u043B\u044C \u043E\u0442 \u0441\u0442\u0435\u043D, \u0430 \u043D\u0430 \u043A\u0443\u0445\u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u044F\u0435\u0442\u0441\u044F \u0431\u0435\u043B\u044B\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u043D\u0430 \u0447\u0451\u0440\u043D\u043E\u0439 \u0441\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0435.",materials:["\u041C\u043E\u0440\u0451\u043D\u044B\u0439 \u0434\u0443\u0431","\u041E\u0440\u0435\u0445, \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0430\u044F \u0451\u043B\u043E\u0447\u043A\u0430","\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u0431\u0435\u0442\u043E\u043D","\u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440 \u041C\u0430\u0440\u043A\u0438\u043D\u0430"]},{name:"\u0420\u043E\u0449\u0430",map:"verde",wood:"#b48a52",wall:"#dedfcd",metal:"#b99560",light:"#fff1d2",seating:"#dee1bd",mood:"\u0414\u0443\u0431 \u043C\u0435\u0434\u043E\u0432\u043E\u0433\u043E \u043E\u0442\u0442\u0435\u043D\u043A\u0430 \u0438 \u0441\u0442\u0435\u043D\u044B \u0441 \u043E\u043B\u0438\u0432\u043A\u043E\u0432\u044B\u043C \u043F\u043E\u0434\u0442\u043E\u043D\u043E\u043C \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u044E\u0442 \u043F\u0430\u043B\u0438\u0442\u0440\u0443 \u0441\u0430\u0434\u0430. \u041D\u0430 \u0442\u0435\u0440\u0440\u0430\u0446\u0446\u043E \u0432 \u0432\u0430\u043D\u043D\u043E\u0439 \u0432\u0438\u0434\u043D\u044B \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0437\u0435\u043B\u0451\u043D\u044B\u0435 \u0432\u043A\u0440\u0430\u043F\u043B\u0435\u043D\u0438\u044F.",materials:["\u0428\u043F\u043E\u043D \u0437\u043E\u043B\u043E\u0442\u0438\u0441\u0442\u043E\u0433\u043E \u0434\u0443\u0431\u0430","\u041F\u0430\u0440\u043A\u0435\u0442 \xAB\u0412\u0435\u0440\u0441\u0430\u043B\u044C\xBB","\u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0442\u0435\u0440\u0440\u0430\u0446\u0446\u043E","\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"]}],Mv=[["\u043B\u0451\u043D","#b39b82","#f3eee1","#ded4c2","#846c53"],["\u0448\u0430\u043B\u0444\u0435\u0439","#647b62","#b5c2a8","#d6d3bf","#455744"],["\u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430","#bd6845","#e7c4a9","#c5a48a","#863a2b"],["\u0438\u043D\u0434\u0438\u0433\u043E","#415675","#9eafbf","#bdbfbe","#33445a"],["\u0432\u0438\u043D\u043D\u044B\u0439","#853e4c","#d6b3a5","#c1a594","#672834"],["\u0441\u043B\u0430\u043D\u0435\u0446","#50555a","#888787","#b0a698","#3a3936"]],wv=["\u041A\u0440\u0443\u0433","\u041E\u0432\u0430\u043B","\u0414\u0443\u0433\u0430","\u041A\u043E\u043D\u0442\u0443\u0440","\u041A\u0430\u0441\u043A\u0430\u0434","\u0412\u043E\u043B\u043D\u0430","\u041E\u0440\u0431\u0438\u0442\u0430"]});function Sv(n,e,t,i){return n+" "+(n%100>=11&&n%100<=14?i:n%10===1?e:n%10>1&&n%10<5?t:i)}var wt,yr,Yn,In,Kl,Js,qf,Ja=Et(()=>{Jl();wt=[{n:1,levels:12,x:-32,z:0,mark:[400,371],poly:"270,210 284,207 284,201 345,201 345,194 410,194 410,188 448,188 497,205 497,216 548,235 548,573 470,591 270,591"},{n:2,levels:16,x:0,z:-2,mark:[859,303],poly:"701,110 705,97 720,92 748,92 748,85 824,85 824,79 892,79 899,85 980,85 994,95 1033,142 1033,574 990,591 702,591"},{n:3,levels:14,x:32,z:0,mark:[1290,345],poly:"1159,216 1190,177 1210,170 1210,164 1289,164 1295,159 1330,159 1330,165 1404,165 1412,177 1412,590 1195,590 1159,572"}],yr=[{rooms:2,area:72.4,name:"\u0414\u0432\u0443\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",w:10.4,d:7.8,x:-6.8,z:5.1,sx:1,sz:1},{rooms:3,area:94.8,name:"\u0422\u0440\u0451\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",w:13.6,d:7.8,x:5.2,z:5.1,sx:-1,sz:1},{rooms:2,area:64.2,name:"\u0414\u0432\u0443\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u043F\u0430\u0440\u043A",w:10.4,d:7.8,x:6.8,z:-5.1,sx:-1,sz:-1},{rooms:1,area:45.6,name:"\u041E\u0434\u043D\u043E\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u043F\u0430\u0440\u043A",w:7.8,d:7.8,x:-8.1,z:-5.1,sx:1,sz:-1}],Yn=[];for(let n of wt)for(let e=1;e<=n.levels;e++)for(let t=0;t<4;t++){let i=yr[t],r=Yn.length+1;Yn.push({...i,i:t,b:n.n,f:e,num:r,design:Zl(r),areaText:i.area.toFixed(1).replace(".",",")+" \u043C\xB2",label:i.rooms+"-\u043A\u043E\u043C\u043D."})}In=(n,e,t)=>Yn.find(i=>i.b===n&&i.f===e&&i.i===t);Kl=n=>Sv(n,"\u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430","\u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","\u043A\u0432\u0430\u0440\u0442\u0438\u0440"),Js=[{title:"\u0414\u0432\u043E\u0440 \u0438 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438",short:"\u0414\u0432\u043E\u0440",icon:"Trees",subtitle:"\u0421\u0430\u0434 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D",text:"\u0412 \u0446\u0435\u043D\u0442\u0440\u0435 \u0441\u0430\u0434\u0430 \u0434\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B. \u0412 \u043E\u0434\u043D\u043E\u0439 \u2014 \u0446\u0432\u0435\u0442\u043D\u044B\u0435 \u0431\u0430\u0448\u043D\u0438, \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0438 \u0433\u043E\u0440\u043A\u0438, \u0432\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u2014 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0438\u043B\u044B \u0438 \u0441\u043F\u0443\u0441\u043A\u0438 \u0438\u0437 \u043C\u0435\u0442\u0430\u043B\u043B\u0430. \u041A \u043D\u0438\u043C \u0432\u0435\u0434\u0451\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u043E\u0442 \u043B\u043E\u0431\u0431\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u044F \u0441 \u043F\u0440\u043E\u0435\u0437\u0434\u043E\u043C.",action:"\u041A \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u043C \u0432 3D"},{title:"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433",short:"\u041F\u0430\u0440\u043A\u0438\u043D\u0433",icon:"CircleParking",subtitle:"360 \u043C\u0435\u0441\u0442 \u043D\u0430 \u0442\u0440\u0451\u0445 \u0443\u0440\u043E\u0432\u043D\u044F\u0445",text:"\u0412\u044A\u0435\u0437\u0434 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D \u0441\u0431\u043E\u043A\u0443 \u043E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430. \u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E 120 \u043C\u0435\u0441\u0442. \u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0438\u0437 \u0442\u0440\u0451\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432 \u0441\u0432\u043E\u0439 \u043B\u0438\u0444\u0442\u043E\u0432\u043E\u0439 \u0445\u043E\u043B\u043B, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0434\u043E\u043C\u043E\u0439 \u0447\u0435\u0440\u0435\u0437 \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434.",action:"\u0421\u0445\u0435\u043C\u0430 \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430 \u0432 3D"},{title:"\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",short:"\u0411\u0443\u043B\u044C\u0432\u0430\u0440",icon:"Trees",subtitle:"\u0410\u043B\u043B\u0435\u044F \u0443 \u0434\u043E\u043C\u0430",text:"\u0414\u043E\u0440\u043E\u0436\u043A\u0430 \u0441\u043E\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u0442\u0440\u0438 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0438 \u043E\u0433\u0438\u0431\u0430\u0435\u0442 \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u0438. \u0414\u043B\u044F \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438 \u043D\u0430 \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u0435 \u0432\u0434\u043E\u043B\u044C \u0430\u043B\u043B\u0435\u0438 \u043F\u0440\u043E\u043B\u043E\u0436\u0435\u043D\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430. \u041F\u043E\u0434 \u0434\u0435\u0440\u0435\u0432\u044C\u044F\u043C\u0438 \u0441\u0442\u043E\u044F\u0442 \u0441\u043A\u0430\u043C\u044C\u0438.",action:"\u041D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440 \u0432 3D"},{title:"\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043E\u043A\u043D\u0430",short:"\u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B",icon:"Sun",subtitle:"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",text:"\u0418\u0437 \u043E\u0434\u043D\u0438\u0445 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0432\u0438\u0434\u043D\u044B \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u0438 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430, \u0438\u0437 \u0434\u0440\u0443\u0433\u0438\u0445 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0432\u0438\u0434 \u043D\u0430 \u043F\u0430\u0440\u043A. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435, \u043A\u0430\u043A \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0433\u043B\u044F\u0434\u0435\u0442\u044C \u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0432 \u0432\u0435\u0447\u0435\u0440\u043D\u0435\u043C \u0441\u0432\u0435\u0442\u0435.",action:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443"}],qf=[[3,"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0438\u043B\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0438","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u0430, \u043A\u0430\u043C\u043D\u044F \u0438 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044F."],[0,"\u0414\u0432\u043E\u0440 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D","\u0414\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0438 \u0442\u0438\u0445\u0438\u0439 \u0441\u0430\u0434 \u0432 \u0442\u0435\u043D\u0438 \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432."],[1,"360 \u043C\u0430\u0448\u0438\u043D\u043E-\u043C\u0435\u0441\u0442","\u0422\u0440\u0438 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u044F \u0441 \u043B\u0438\u0444\u0442\u0430\u043C\u0438 \u0432 \u043A\u0430\u0436\u0434\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441."]]});function Me(n,e=0,t=0,i=0){let r=new hn;return r.position.set(e,t,i),n.add(r),r}function ht(n,e,t,i,r,s,a,o,l,c,h,u=!1){if(!e)return;let[d,p,f,v]=t,m=[],g=[],x=[];for(let R=0;R<c;R++)for(let I=0;I<l;I++){let C=m.length/3;for(let[T,P]of[[0,0],[1,0],[1,1],[0,1]])m.push(a*((T+I)/l-.5),o*(.5-(P+R)/c),0),g.push(d+f*(I%2?1-T:T),1-p-v*(R%2?1-P:P));for(let T of[0,2,1,0,3,2])x.push(T+C)}let y=new tt;y.setAttribute("position",new Re(m,3)),y.setAttribute("uv",new Re(g,2)),y.setIndex(x),y.computeVertexNormals();let _=new fn({map:e,color:h,side:ui}),E=new ct(y,_);E.position.set(i,r,s),u||(E.rotation.x=-Math.PI*.5),E.userData.local=!0,n.add(E)}function Lv(){if(Dn)return Dn;let n=384,e=new Uint8Array(n*n*4),t=311,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new Float32Array(n*n);for(let s of[3,6,12,24,48,96]){let a=Float32Array.from({length:s*s},()=>i()-.5);for(let o=0;o<n*n;o++){let l=o%n*s/n,c=Math.floor(o/n)*s/n,h=Math.floor(l),u=Math.floor(c)*s,d=(h+1)%s,p=(u+s)%(s*s),f=l-h,v=c-Math.floor(c);r[o]+=((a[h+u]*(1-f)+a[d+u]*f)*(1-v)+(a[h+p]*(1-f)+a[d+p]*f)*v)*16}}for(let s=0;s<n*n;s++){let a=s*4,o=r[s]+(i()-.5)*37;e[a]=109+o*1.07,e[a+1]=119+o,e[a+2]=58+o*.76,e[a+3]=255}return Dn=new Zr(e,n,n),Dn.flipY=!0,Dn.colorSpace=At,Dn.magFilter=ii,Dn.minFilter=Ni,Dn.generateMipmaps=!0,Dn.needsUpdate=!0,Dn}function Zf(n,e,t,i,r=1){n.cylinder(e,t+.22*r,i,.44*r,.44*r,"#b49575"),n.cylinder(e,t+.45*r,i,.39*r,.02,"#5b402c");for(let s=0;s<8;s++){let a=s*2.39;n.put(fd,e+.2*r*Math.cos(a),t+(.7+s*.07)*r,i+.2*r*Math.sin(a),.28*r,.7*r,.4*r,ts(["#536740","#4d6636","#89955f","#496345"]),a,.34,a*.07)}}function Dv(n,e,t=!0,i){_r=e.i+213;let r=e.w,s=e.d,a=e.rooms===3?2:1,o=e.rooms===1?3.25:3.75,l=a*o,c=Me(n,-r/2,0,-s/2),h=new je(c),{plaster:u,wood:d,sofa:p,accent:f}=e.design,v="#8b7662",m="#363331";function g(P,O,S,V,U,W,X){h.block(P+V/2,O+U/2,S+W/2,V,U,W,X)}function x(P,O,S,V,U=t?1.62:1.04){g(P,0,O,S,U,V,u),g(P,U,O,S,.035,V,"#fff7e7")}g(-.04,-.34,-.04,r+.08,.28,s+.08,v),g(0,-.08,0,r,.08,s,"#9b7955");for(let P=0;P<(t?36:20);P++){let O=s/(t?36:20),S=t?4:1,V=0;for(let U=0;U<S;U++){let W=U===S-1?r-V:r/S*(.7+Zn()*.45);g(V,0,P*O,W-.009,.025,O-.008,ts(Iv)),V+=W}}let y=2.63;ht(c,i,$f,r/2,.029,s/2,r,s,Math.round(r/3),3,"#ecdfcb"),ht(c,i,Ks,y/2,.047,1.27,y,2.54,1,1,"#e1dddb");for(let P=0;P<4;P++)for(let O=0;O<4;O++)g(P*y/4,.027,O*.635,y/4-.01,.018,.625,(P+O)%3?"#aeaca2":"#bcb9ac");let _=r-3.68;x(-.08,-.08,_+.08,.19),x(_+1,-.08,r-_-.9,.19),g(_,.032,0,1,.015,.1,d),x(-.08,0,.17,s),x(r-.09,0,.17,s);for(let P=0;P<a;P++)x(P*o,2.52,o-.91,.14);x(y,0,.14,.56),x(y,1.52,.14,1.08),x(0,s-.07,r,.15,.28);for(let P=0;P<=Math.floor(r/1.45);P++)g(P*r/Math.floor(r/1.45)-.035,.25,s-.045,.07,.45,.08,m);g(0,.68,s-.045,r,.055,.08,m);for(let P=0;P<a;P++){let O=P*o,S=O+o/2-.16;x(O+o-.075,3.8,.15,s-3.8),a>1&&x(O+o-.075,2.52,.15,1.37),P===1&&g(O+.1,.036,2.64,o-1.32,.9,.42,d);let V=o>3.5?1.88:1.62;g(S-1.29,.033,3.7,2.65,.018,3.22,P===0?"#eadfc7":"#beb9a8"),h.soft(S,.57,3.05,V+.22,1.1,.22,"#946d50"),h.soft(S,.34,4.24,V,.59,2.32,p),h.soft(S,.6,4.65,V+.04,.21,1.55,P===0?e.design.rug:e.design.deep),h.soft(S,.709,5.04,V+.06,.07,.53,P===0?e.design.accent:e.design.wallPanel);for(let U of[-1,1]){let W=S+U*(V/2+.24);h.soft(S+U*.43,.7,3.56,.74,.21,.46,"#fff8e9",U*.06),h.block(W,.3,3.45,.42,.55,.44,d),h.cylinder(W,.69,3.46,.06,.24,"#ad883a"),h.cylinder(W,.85,3.46,.27,.25,p)}g(O+.22,.04,7.17,1.3,.68,.38,d),Zf(h,O+o-.62,.02,6.97,.78)}if(g(.16,.05,.22,.93,.1,1.18,"#e7e4dc"),g(1.05,.08,.2,.04,.94,1.2,"#90a4a4"),h.cylinder(.43,1.11,.65,.25,.07,m),g(.15,.16,1.74,1.18,.5,.56,d),h.soft(.69,.7,2.02,.91,.15,.46,"#fefefa"),h.soft(.69,.78,2.02,.64,.035,.28,"#b6b9b6"),h.soft(2.07,.27,.56,.47,.44,.74,"#fbfaf8"),h.cylinder(2.07,.497,.6,.28,.025,"#a8a59a",.42),_>3.4){let P=_-3.03;for(let O=0;O<3;O++)g(2.86+O*P/3,.03,.13,P/3-.016,1.13,.53,O===0?d:"#936b50");g(2.98,.034,1.12,Math.max(_-3.2,.7),.015,.82,"#e6d7bd")}g(r-2.58,.04,.14,2.44,.8,.68,d),g(r-2.59,.84,.13,2.46,.07,.7,"#ede3ce");for(let P=0;P<4;P++)g(r-2.54+P*.6,.08,.82,.57,.72,.035,"#a37856");g(r-1.04,.91,.24,.68,.02,.44,m);for(let P=0;P<2;P++)h.cylinder(r-.87+P*.31,.93,.46,.2,.016,"#787369");g(r-2.27,.92,.3,.67,.025,.4,"#938879"),g(r-.83,0,.87,.7,1.35,.86,"#72503c");let E=l+(r-l)*.42,R=2.56;for(let P of[-1,1])for(let O of[-1,1]){let S=E+.43*O,V=R+P*.73;h.cylinder(S,.34,V,.44,.5,f),h.soft(S,.56,V+P*.18,.43,.58,.11,"#aa8766")}h.cylinder(E,.39,R,.38,.77,d),h.cylinder(E,.81,R,1.79,.11,"#916648",1.06),h.cylinder(E,.98,R,.21,.24,p),h.globe(E,1.14,R,.35,.37,.31,"#798452");let I=l+.86,C=5.86;g(l+.44,.03,4.43,r-l-1.44,.027,2.83,e.design.rug),h.soft(I,.29,C,1.12,.47,2.76,p),h.soft(I+.37,.27,C+.92,1.75,.42,.9,p),h.soft(I-.45,.55,C,.32,.72,2.64,"#dfcdb6");for(let P=0;P<3;P++)h.soft(I+.04,.52,C+.9*(P-1),.83,.21,.89,p),h.soft(I-.24,.77,C+.83*(P-1),.32,.47,.64,P===1?f:p,.03,0,.18);let T=I+1.4;return h.cylinder(T,.25,C-.15,1,.38,"#b39c7c"),h.cylinder(T,.46,C-.15,1.08,.08,"#f2e6d1"),h.cylinder(T+.19,.57,C,.25,.17,"#896849"),g(r-.61,.06,C-1.3,.46,.36,2.52,d),g(r-.34,.44,C-.85,.08,.88,1.63,"#302f2b"),Zf(h,r-.66,.03,s-.58,1.03),r>9&&(h.soft(r-1.67,.33,s-1.17,.92,.52,.9,"#b68b65",-.53),h.soft(r-1.45,.59,s-.88,.92,.69,.32,"#967054",.63),h.cylinder(r-1.22,.47,4.09,.53,.78,d),h.cylinder(r-1.22,1.04,4.09,.42,.26,p)),h.build(),c}function Qf(n,e,t,i,r){let s=new je(n);s.block(0,-.55,0,24.36,.51,18.3,"#4a433a"),s.block(0,-.19,0,24,.34,2.4,"#b1aa9b"),ht(n,i,Ks,0,-.01,0,24,2.4,8,1,"#cecbba"),s.block(-1.3,-.17,-5.1,5.8,.32,7.8,"#968c7e");for(let a of[-3.35,.72])s.block(a,.44,-5.17,.17,1,7.8,"#f1e4cd");for(let a=0;a<12;a++)s.block(-2.39,.045*a,-8.56+a*.46,1.52,.08+a*.086,.45,"#d7cbb8");for(let a of[-3.7,-6.8])s.block(-.49,.62,a,1.82,1.3,2.44,"#423f38"),s.block(-.49,1.3,a,1.55,.09,2.1,"#786f65"),s.block(-.49,.61,a+1.23,1.3,1.22,.06,"#d6b682");return s.build(),yr.map((a,o)=>{let l=Me(n,a.x,0,a.z);l.scale.set(a.sx,1,a.sz);let c=In(e,t,o);return Dv(l,c,!1,r(c.design.map)),l})}function Jn(n,e,t,i,r,s,a,o,l=0,c=0,h=1,u=1){let d=[],p=[],f=[],v=Math.round(o/Ze),m=Math.round(a/3),g=t===1?.5:0;for(let R=0;R<v;R++)for(let I=0;I<m;I++){let C=d.length/3,T=(I+Math.round(c*8)+Math.floor(Zn()*4))%4;for(let[P,O]of[[0,0],[1,0],[1,1],[0,1]])d.push((I+P)*a/m-a/2,o/2-(R+O)*Ze,0),p.push((T+.009+P*.982)*.25,1-g-(R%2+.012+O*.976)*.25);for(let P of[0,2,1,0,3,2])f.push(C+P)}let x=new tt;x.setAttribute("position",new Re(d,3)),x.setAttribute("uv",new Re(p,2)),x.setIndex(f),x.computeVertexNormals();let y=new Ne(u*.94,u*.985,u*1.04),_=new fn({map:e,color:y,side:ui}),E=new ct(x,_);return E.position.set(i,r,s),E.rotation.y=l,E.castShadow=!0,E.userData.local=!0,n.add(E),E}function Uv(n,e,t){Xl(n,e,t)}function $a(n,e,t,i){let r=e.levels*Ze,s=new je(n),a=e.n===1?"#9d4c30":"#254664",o=e.n===1?8:16,l=[];for(let c of[-1,1]){let h=Me(n,c*6,r/2,9.045),u=Jn(h,t,e.n,0,0,0,12,r,0,c===1?.5:0,c===1?1:.5,1.13),d=new je(h);for(let p=0;p<=o/2;p++)d.block(-6+p*(24/o),0,.05,.106,r,.14,a);for(let p=0;p<e.levels;p++)d.block(0,-r/2+p*Ze,.06,12,.14,.12,a);if(d.build(),l.push(h),Jn(n,t,e.n,c*12.01,r/2,0,18,r,c*Math.PI/2,0,.75,c===1?.82:.7),!i){let p=e.n===1?"#f8ac75":"#ffe5b6";s.block(c*11.88,r*.5,9.21,.38,r,.44,p);for(let f=0;f<=e.levels;f+=2){let v=f*Ze;s.block(0,v,c*9.169,24.51,.205,.425,p),s.block(c*12.117,v,0,.38,.204,18.42,p)}}for(let p=0;p<=12;p++)s.block(c*12.07,r/2,p*1.5-9,.15,r,.13,a);for(let p=0;p<e.levels;p++)s.block(c*12.07,p*Ze,0,.15,.13,18,a);s.block(c*12,r/2,-9,.19,r,.19,a)}Jn(n,t,e.n,0,r/2,-9,24,r,Math.PI,0,1,.65);for(let c=0;c<=o;c++)s.block(-12+c*24/o,r/2,-9.06,.105,r,.13,a);return i||s.block(0,r/2,0,23.94,r,17.94,"#42362e"),Uv(s,r,e.n),s.build(),l}function em(n,e,t,i){_r=e;let r=wt[e-1],s=r.levels*Ze,a=$a(n,r,t,!0),o=new je(n);o.block(0,-.55,0,25.8,1,19.5,"#625244"),o.block(0,-.16,0,25.98,.24,19.68,"#b49573"),o.block(0,s/2,1.24,23.95,s,.22,"#ac8c68"),o.build();let l=[];for(let c=0;c<r.levels;c++){let h=Me(n,0,c*Ze,0),u=new je(h);l.push(h);let d=["#ae896a","#c3ab8a","#bd9971","#ba9e84","#ac8160","#967861"],p=ts(["#b29270","#997656","#ccab85"]),f=ts(["#755038","#603f2a","#664b35","#815637"]),v=[0,1].map(x=>In(e,c+1,x).design),m=Ze;u.block(0,.068,0,24,.14,18.18,p),ht(h,i,$f,0,.146,5.95,23.9,6.1,7,2,"#d7c6bc"),ht(h,i,Ks,0,1.6,3.14,23.85,2.91,7,1,c%2?"#cfc0b6":"#bba79b",!0),u.block(0,.105,9.12,24.25,.25,.18,"#392c25"),u.block(0,.178,9.24,24.08,.054,.06,"#cdad80");for(let x of[-11.93,-8.32,-1.58,4.52,8.21,11.93])u.block(x,m*.5,5.1,.145,m,7.88,"#e1c4a0"),u.block(x,m*.5,9.08,.125,m,.1,"#946d50");[[-10.15,3.45],[-4.92,6.51],[1.45,5.93],[6.36,3.45],[10.11,3.54]].forEach(([x,y],_)=>{let E=_===0||_>2,{accent:R,sofa:I,wood:C}=v[_>1?1:0];u.block(x,1.69,3.06,y,3.1,.14,ts(d)),u.block(x,3.04,6.11,y,.2,5.9,"#a8896d"),u.glow(x,2.92,4.2,y-.22,.055,.05,"#ffdfaa"),u.block(x-.42,1.82,3.18,1.58,1.24,.09,C),u.block(x-.42,1.82,3.25,1.39,1.1,.07,R),u.block(x+.21,1.63,3.3,.27,.68,.05,"#d7ad72"),E?(u.block(x,.55,6.19,2.13,.77,2.77,I),u.block(x,.96,6.83,2.16,.12,1.38,R),u.block(x,.99,5.3,1.72,.2,.6,"#efe0c8"),u.block(x-1.32,.42,5.05,.48,.54,.51,C),u.glow(x-1.32,1.18,5.05,.36,.46,.36,"#ffdf9a"),u.block(x+1.31,1.58,4.18,.53,2.91,1.86,C)):(u.block(x-1.19,.67,6.8,3.2,.83,1.32,I),u.block(x-1.19,.98,6.31,3.22,.84,.38,I),u.block(x-2.24,1.24,6.69,.58,.52,.33,R,.07),u.block(x-.34,1.21,6.68,.54,.58,.39,"#b38858",-.08),u.block(x-1,.43,8.04,1.8,.54,.59,C),u.block(x+1.82,.6,5.3,1.72,.94,.87,"#a0784e"),u.block(x+1.82,1.08,5.3,1.85,.13,.98,"#dec9ab"),u.block(x+1.8,2.69,5.21,.06,.6,.05,"#5d482b"),u.glow(x+1.8,2.3,5.21,.73,.28,.66,"#ffe0a6"),u.cylinder(x+2.18,.43,7.96,.6,.61,p),u.put(fd,x+2.18,1.23,7.93,.89,1.56,.86,"#667748"))}),u.build()}return{levels:l,wings:a,h:s}}function Jf(n,e,t,i=1,r=0){Qs(n,e,t,i,r,Math.abs(Math.floor(e+t))%5)}function Kf(n){jf(n)}function tm(n,e,t,i){n.soft(e,.67,t,1.88,.84,4.35,i),n.soft(e,1.14,t-.19,1.66,.84,2.65,"#30434c"),n.soft(e,1.56,t-.19,1.59,.13,2.4,i);for(let r of[-1,1]){n.block(e+r*.835,1.24,t-.09,.06,.62,.13,i),n.glow(e+.61*r,.79,t+2.18,.49,.18,.04,"#fff3cf"),n.glow(e+.6*r,.82,t-2.18,.53,.18,.04,"#ea7447");for(let s of[-1,1])n.put(pd,e+.91*r,.37,t+s*1.39,.69,.19,.69,"#292725",0,0,Math.PI/2),n.put(pd,e+1.02*r,.37,t+s*1.39,.4,.04,.4,"#a8a499",0,0,Math.PI/2)}}function Nv(n,e,t){_r=10+t;let i=new je(n),r=110,s=["#bc8d54","#799989","#8399b3"],a="#e2d9be",o="#383434";i.block(0,-.55,0,r,1.08,44,"#4c443c"),ht(n,e,Ks,0,.005,0,r,44,9,4,"#817c75");for(let l of[-1,1]){i.block(0,.27,l*21.82,r,.63,.36,o),i.block(0,.59,l*21.82,r,.047,.39,s[t-1]),i.block(l*54.84,.27,0,.34,.63,44,o);for(let c=-51;c<=51;c+=3)i.block(c,.039,l*8.92,1.36,.018,.12,a);for(let c=-54;c<=54;c+=36)for(let h=0;h<6;h++)i.block(c/54*51.9,.027,l*(1.6+h*3),.12,.015,1.6,a)}for(let[l,c]of $s.entries()){let h=s[l];for(let u of[-17,-1,15])i.block(c,.039,u,30,.05,.22,o);for(let u of[-9,9])for(let d of[-1,1]){let p=c+d*7;i.block(p,.046,u+1.6,2.4,.02,.15,a);for(let f of[-1,1])i.block(p+.74,.048,u+1.6+f*.28,.98,.02,.14,a,f*.62)}for(let u=0;u<4;u++){let d=u<2?-1:1,p=d*(u===0||u===3?14.85:3.24),f=u===0||u===3?d:-d;for(let v=0;v<=10;v++){let m=c-15+v*3;if(i.block(m,.031,p,.1,.043,5.6,a),v%5===0&&(i.block(m,1.56,p+f*1.68,.46,3.12,.57,o),i.block(m,1.74,p+f*1.68,.48,1.31,.59,h),i.glow(m,3,p+f*1.68,.49,.089,.6,"#ffeac9")),v===10)continue;let g=m+1.5;v===0&&(i.block(g,.042,p,2.8,.032,5.51,"#598875"),i.block(g,1.02,p+f*2.56,.54,2.05,.28,o),i.glow(g,1.59,p+f*2.56,.55,.42,.29,"#9bffdf")),i.block(g,.11,p+f*2.19,1.75,.16,.17,o),!(Zn()<.43)&&(i.block(g,.068,p,2.2,.018,4.59,"#3f3933"),tm(i,g,p,ts(["#f0e2d5","#dce0db","#424f59","#c1a68d","#574946","#273947","#713929","#464442"])))}}i.block(c,1.83,-19.86,14,3.65,4.13,h),i.block(c,3.71,-19.86,14.4,.16,4.4,o);for(let u of[c-2,c+2])i.block(u,1.35,-17.735,2,2.73,.19,"#574d40"),i.block(u,1.35,-17.63,.036,2.73,.04,"#d7c4a4"),i.glow(u,2.91,-17.59,2.09,.12,.08,"#ffe0ab");i.block(c,.085,-17.53,30,.09,.43,h),i.block(c,.08,17.74,30,.09,.36,h)}i.build()}function Qa(n,e,t,i,r,s=1,a=null){if(_r=6,t===1){Nv(n,i,s);return}let o=new je(n);o.block(0,-1.48,4.2,108,2.9,58,"#766650"),o.block(0,-.064,4.2,108,.14,58,"#79b85b"),eo(n),ht(n,Lv(),[.003,.003,.994,.994],0,.015,18.9,106,14.4,14,2,"#ffffff"),ht(n,i,Ks,0,.134,29.3,108,6.74,16,1,"#eee8df"),ht(n,i,Ks,0,.178,11.31,100,2.54,32,1,"#f1e2d2"),ht(n,e,[.453,.645,.099,.042],0,2.062,10.132,92,4.055,7,1,"#c6c3c4",!0),ht(n,i,Pv,0,4.32,10.372,93.8,.56,12,1,"#f6eadc",!0),o.block(0,.06,29.3,108,.13,6.8,"#d4c8ae"),o.block(0,-.54,32.85,108,1.45,.42,"#977c59"),o.block(0,2.04,-2.84,93,4.17,25.93,"#526364");for(let l=-46;l<=46;l+=2)o.block(l,2.18,10.17,l%6===0?.37:.11,4.31,.24,l%6===0?"#d6b98c":"#3b3936"),Zn()>.36&&o.glow(l+1,3.45,10.16,1.75,.12,.09,"#f9d99d");o.block(0,4.32,-2.86,93.8,.58,26.42,"#b69d79"),o.block(0,.08,11.31,100,.18,2.56,"#dac7a9");for(let l of[-36,-9,5,39])o.block(l,.08,19.12,2.8,.11,14.4,"#ccb997");for(let l of[16.4,23.1])for(let c=-46;c<14;c+=6)Math.abs(c+36)<2||Math.abs(c+9)<2||Math.abs(c-5)<2||Jf(o,c,l,.88+Zn()*.39);for(let l=-49;l<52;l+=4)Jf(o,l,-19-Zn()*3,1+Zn()*.56),o.cylinder(l,.77,31.76,.12,1.35,"#433c32"),o.glow(l,1.46,31.76,.27,.25,.27,"#ffeac2"),l%3===0&&(o.block(l,.43,26.83,3,.56,.58,"#996643"),o.block(l,.86,26.54,3,.55,.13,"#7a5135"));for(let l=0;l<35;l++){let c=Math.PI*Zn();o.put(fd,26+Math.cos(c)*10,.44,18.5-Math.sin(c)*4.7,1.44,1.15,1.6,ts(["#536746","#667535","#697b49"]))}if(a){let l=a.builder(n);Kf(l),l.build()}else Kf(o);for(let l of[43.4,51.4])o.block(l,1.48,17,.4,3.12,11,"#aa8d6a");o.block(47.4,3.04,15.08,8.4,.55,7.3,"#ba9b79"),o.block(47.4,.03,23.7,8,.13,10.53,"#64615a"),o.block(47.4,1.47,13,7.6,2.94,.18,"#312a25"),o.glow(47.4,2.56,15,7.61,.12,.24,"#fee1a0"),tm(o,47.26,22.26,"#404a51"),o.build();for(let l of wt)$a(Me(n,l.x,4.61,l.z),l,r,!1)}function dd(n,e,t,i){let r="#d79a45",s="#575452";for(let a of[-.77,.77])for(let o of[-.77,.77])n.block(e+a,i/2,t+o,.22,i,.22,r);for(let a=1;a<i-1;a+=2){n.block(e,a,t,1.75,.2,1.75,r);for(let o of[-1,1])n.block(e,a+1,t+o*.77,.15,2.54,.15,r,0,0,a%4===1?.64:-.64)}n.block(e,i+.5,t,4,1.7,3.3,r),n.block(e-1.4,i+.69,t+1.43,1.4,1.31,1.1,"#3f4d57"),n.block(e-10,i+1.9,t,40,.28,1.4,r),n.block(e-10,i+3.1,t,40,.21,.23,r);for(let a=0;a<32;a++)n.block(e-29.45+a*1.24,i+2.49,t,.14,1.75,.14,r,0,0,a%2?.8:-.8);n.block(e+7,i+1.1,t,3.4,2.6,2.19,s),n.block(e-16,i-5.67,t,.09,15,.09,s),n.block(e-16,i-13.35,t,.51,.63,.64,r)}function im(n,e,t,i,r,s){if(_r=307,e===5)return Qa(n,t,-1,i,r),[];let a=d=>s?s.builder(d):new je(d),o=a(n),l=[],c="#b6aea2",h=s?[7,"#b7ad9f"]:"#b7ad9f",u=s?[7,"#886345"]:"#886345";if(s){for(let d of[-25,29])ht(n,s.atlas,[.016,.516,.465,.464],0,.018,d,114,7,13,1,"#eedfc4");e===0&&ht(n,s.atlas,[.016,.516,.465,.464],0,-9.984,2,101.95,46.94,15,7,"#e1caac"),eo(n,114,38.67,!0)}o.block(0,-10.65,2,114,1.3,61,u);for(let d of[-1,1]){o.block(0,-5,2+d*27,114,10,7,u),o.block(d*54,-5,2,6,10,47,u);for(let p=-50;p<=50;p+=2)o.block(p,-5,2+d*23.4,.37,10,.31,"#695441");for(let p=-55;p<=55;p+=5)o.block(p,.67,2+d*29,.12,1.32,.14,"#5b5f63");o.block(0,.77,2+d*29,111,.73,.11,"#627377");for(let p=0;p<4;p++)o.block(d*51,-8+p*2,2,.48,.25,47,c)}for(let d=0;d<10;d++){o.block(-45+d*8,.14,-24,5.3,.28,2.1,"#857d73");for(let p=0;p<5;p++)o.block(-45+d*8,.49,-24.95+p*.42,4.4,.48,.39,c)}if(e===0){for(let d=-48;d<=48;d+=8)for(let p=-18;p<=22;p+=8)o.cylinder(d,-9.6,p,1.2,1,c);if(s)for(let d of[-38,-7,26])s.park(n,d,.014,27.52)}else if(e===1){o.block(0,-9.7,2,101,.63,46,c);for(let d=0;d<3;d++){let p=Me(n,0,-9.3+d*3.1,0),f=a(p);for(let v=-48;v<=48;v+=8)for(let m=-18;m<=22;m+=8)f.block(v,1.47,m,.62,3,.62,c);f.block(0,2.94,1,101,.34,d===2?26:42,h),f.build(),l.push(p)}dd(o,53,6,21)}else{o.block(0,-5,2,102,10,47,"#84796a"),o.block(0,.15,-2.8,94,.31,26.4,h);for(let d=-45;d<=45;d+=5)for(let p of[-15,-4,9.5])o.block(d,2.21,p,.64,4.42,.65,c);o.block(0,4.37,-2.86,93.8,.48,26.42,h),e>=3&&o.block(0,2.23,-2.86,91.7,4.2,25.9,"#455360");for(let d of wt)if(e===4){let p=Me(n,d.x,4.61,d.z);$a(p,d,r,!1),l.push(p)}else{let p=e===2?[7,12,5][d.n-1]:d.levels;for(let f=0;f<p;f++){let v=Me(n,d.x,4.61+f*Ze,d.z),m=a(v);m.block(0,1.6,-2,6.5,3.21,6.3,"#9a9080");for(let x=-11;x<=11;x+=5.5)for(let y of[-8,0,8])m.block(x,1.59,y,.55,3.21,.56,c);m.block(0,3.12,0,24,.29,18,h),(f===p-1||f%3===0)&&m.block(0,2.95,9.1,24,.39,.11,"#d4a675"),m.build(),l.push(v)}if(e===3){let f=(p-[2,4,6][d.n-1])*Ze;Jn(n,r,d.n,d.x,4.61+f/2,d.z+9.05,24,f);for(let v of[-1,1])Jn(n,r,d.n,d.x+v*12.01,4.61+f/2,d.z,18,f,v*Math.PI/2,0,1,.75)}}if(e<4)dd(o,15,-9,e===2?49:61),dd(o,-17,13,e===2?39:51);else{for(let d=-45;d<=45;d+=3)o.block(d,2.13,10.26,.31,4.26,.34,c),o.glow(d+1.34,3.52,10.25,2.31,.14,.12,"#ffdea4");o.block(0,.035,17.64,94,.08,10.8,"#aa9f90")}}return o.build(),l}var Yf,Tv,pd,s_,fd,Ev,Av,Cv,Ka,Rv,Ze,_r,Zn,ts,$f,Ks,Pv,Dn,je,Iv,$s,br=Et(()=>{md();es();Ti();ql();Ja();Yf=new xt,Tv=new Ln(1,1,1,1,.14),pd=new yt(.5,.5,1,20),s_=new yt(.06,.5,1,10),fd=new Qr(.5,0),Ev=new Ht(.5,9,6),Av=new Rn({roughness:.72,metalness:.035}),Cv=new fn,Ka=new Ct,Rv=new Ne,Ze=3.25,_r=21,Zn=()=>(_r=Math.imul(_r,1664525)+1013904223>>>0,_r/4294967296),ts=n=>n[Math.floor(Zn()*n.length)];$f=[.507,.007,.486,.486],Ks=[.007,.507,.486,.486],Pv=[.007,.007,.486,.486];je=class{constructor(e){this.parent=e,this.data=new Map}put(e,t,i,r,s,a,o,l,c=0,h=0,u=0){this.data.has(e)||this.data.set(e,[]);let d=this.data.get(e);Ka.position.set(t,i,r),Ka.rotation.set(h,c,u,"YXZ"),Ka.scale.set(s,a,o),Ka.updateMatrix(),d.push([Ka.matrix.clone(),Rv.set(l).clone()])}block(...e){this.put(Yf,...e)}soft(...e){this.put(Tv,...e)}cylinder(e,t,i,r,s,a,o=r){this.put(pd,e,t,i,r,s,o,a)}globe(e,t,i,r,s,a,o,l=0){this.put(Ev,e,t,i,r,s,a,o,l)}glow(...e){this.put("glow",...e)}build(){for(let[e,t]of this.data){let i=e==="glow",r=new xr(i?Yf:e,i?Cv:Av,t.length);t.forEach(([s,a],o)=>{r.setMatrixAt(o,s),r.setColorAt(o,a)}),r.castShadow=!i,r.receiveShadow=!i,this.parent.add(r)}return this.data.clear(),this.parent}};Iv=["#c49b74","#cfa87f","#d8b288","#d0a276","#c59b72","#d2a882","#c8a07b"];$s=[-36,0,36]});function pi(n,e,t,i,r,s,a,o,l=ea,c=0){n.put(l,e,t,i,r,s,a,o,e+i,c)}function Qs(n,e,t,i=1,r=0,s=0){let a=e*3.3+t*13.8,o=rm[s],l=(3.42+zi(a)*.85)*i,c=zi(a+1)>.75;n.put(Ql,e,r+l*.38,t,.35*i,l*.76,.35*i,"#83462f");for(let u=0;u<3;u++){let d=u*2.0944+a;_t(n,[e,r+l*.416,t],[e+.95*i*Kn(d),r+.86*l,t+.95*i*St(d)],.14*i,"#845136")}let h=i*(c?.71:1.04);pi(n,e,r+l,t,3.98*h,l*1.03,3.69*h,o[1],to,.13);for(let u=0;u<4;u++){let d=u*2.39+a,p=2.2+.65*zi(a+u);pi(n,e+1.23*h*St(d),r+l*(.862+.058*u),t+1.15*h*Kn(d),p*h,p*i,p*h,o[St(d)<-.24?0:u%3===0?2:1],ea,.18)}pi(n,e+.31*h,r+l*1.29,t-.09*h,2.95*h,(c?4.7:2.81)*i,2.89*h,o[2],to,-.13),s!==5&&pi(n,e+1.07*h,r+l*1.38,t+.03*h,1.58*h,1.59*i,1.48*h,o[3])}function nm(n,e,t,i,r=1){let s=rm[i%2],a=["#f98164","#fff9d6","#ffc438","#c67cd0","#ffcec1"];for(let o=0;o<4;o++){let l=e+r*(o-1.5)*.8,c=t+St(11*o)*.22*r,h=(.68+.54*zi(e+o))*r;pi(n,l,h*.4,c,1.62*r,h,1.22*r,s[1+o%2]);for(let u=-1;u<2;u++)pi(n,l+u*.24*r,h*(.78+zi(c+o+u)*.15),c+.28*r,.28*r,.24*r,.28*r,a[i%5])}}function sm(n,e,t,i){n.put(Ql,e,i*.49,t,.165,i,.165,"#384758"),n.cylinder(e,.26,t,.273,.52,"#304051"),n.cylinder(e,i-.16,t,.38,.16,"#304057"),n.glow(e,i+.1,t,.34,.404,.34,"#fff6b8"),n.cylinder(e,i+.36,t,.57,.12,"#34414a"),n.cylinder(e,i+.46,t,.18,.18,"#d59d57")}function Bv(n,e,t,i){let r=Kn(i),s=-St(i),a=(o,l,c,h,u,d,p)=>n.block(e+r*o-s*c,l,t+s*o+r*c,h,u,d,p,i);for(let o=0;o<4;o++)a(0,.52,-.217+o*.149,2.67,.085,.134,"#d58c43");for(let o=0;o<3;o++)a(0,.764+o*.145,-.31,2.67,.121,.09,"#db9247");for(let o of[-1,1])a(.91*o,.26,0,.108,.54,.477,"#465368"),a(.91*o,.758,-.37,.092,.592,.073,"#465368")}function eo(n,e=108,t=39,i=!1){let r=new je(n);r.block(0,-.55,t,e,1,12.6,"#82c055"),r.block(0,-.028,t+2.35,e,.089,2.49,"#eb8961");for(let s of[-1,1])r.block(0,.03,t+2.35+1.18*s,e,.037,.09,"#ffe9b7");r.block(0,-.039,t-1.32,e,.16,3.74,"#f4d6a5");for(let s=-5;s<=5;s++){let a=s*9.64,o=(s+5)%4===0;r.block(a,.032,t+2.35,1.066,.04,.067,"#fff0cf"),r.block(a,.032,t-3.72,2.58,.085,2.16,"#96c65b"),(!i||s%3!==0&&Math.abs(s)>1)&&(Qs(r,a,t-4.732,.83+.17*St(s*13),-.04,o?3:s%3?0:1),nm(r,a+2.55,t-4.54,s+5,.897)),!i&&s%2===0&&Bv(r,a-2.56,t-3.51,0),s%2!==0&&sm(r,a+3.32,t-.06,3.61),s%2===0&&nm(r,a-3,t+4.78,s+7,.94);for(let l=0;l<3;l++)pi(r,a+l*1.3,.28,t+4.84,1.88,.84,1.584,["#369458","#56ab52","#68ba57"][l])}r.build()}function Hv(n,e,t,i){let r=Me(n,0,.01,t),s=new je(r),a=["#ffc63d","#ec5941","#efeee3","#459bc1","#19ab9b","#ffc757"][e],o="#304258";r.rotation.y=i<0?$l:0,s.soft(0,.67,0,4.27,.91,1.91,a),s.soft(-.23,1.22,0,2.79,.877,1.73,o),s.soft(-.23,1.596,0,2.486,.205,1.78,a);for(let l of[-1,1]){for(let c of[-1.34,1.34])s.put(Ql,c,.449,l*.917,.86,.27,.86,"#263644",0,$l/2),s.put(Ql,c,.449,l*1.07,.433,.05,.433,"#dfddd4",0,$l/2);s.block(-.387,1.308,l*.872,.123,.601,.06,a),s.glow(2.139,.774,l*.512,.051,.23,.483,"#fff7dd")}return s.build(),l=>{r.position.x=i*((l*(6+e*.25)+e*42)%260-130)}}function Vv(n,e,t){let i=Me(n);i.scale.setScalar(e);let r=new je(i),s=new Ht(.5,7,9);for(let a=0;a<14;a++){let o=zv*a/14;r.put(s,2.06*St(o),.16,2.06*Kn(o),1.54,6.99,2.73,a%2?"#ff8b38":"#f06039",o,.228),a%2===0&&_t(r,[.65*St(o),-3.26,.65*Kn(o)],[.38*St(o),-4.758,.38*Kn(o)],.049,"#79564c")}return pi(r,0,.13,0,5.92,6.98,5.92,"#ffb438",to),r.cylinder(0,-3.36,0,1.44,.51,"#f7963d"),r.soft(0,-4.961,0,1,.87,.94,"#9b5535"),r.block(0,-4.52,0,1.1,.132,1.026,"#502f38"),r.build(),a=>{i.position.set(-56+t+St(a*.19)*4,34+e*5+St(a*.61)*1.13,-38),i.rotation.z=St(a*.87)*.052,i.rotation.y=a*.066}}function Gv(n,e){let t=Me(n),i=[];for(let r of[-1,1]){let s=Me(t),a=new je(s);pi(a,.53*r,.037,0,1.12,.179,.366,"#435069",ea),a.block(.911*r,.134,.03,.815,.117,.211,"#344459",r*.34,0,.277*r),a.build(),i.push(s)}return r=>{t.position.set((r-21.7)*6.52-9+e*3.21,43+St(e*3)*1.9+Kn(r*.68+e*.105)*3,-13.7-kv(e-2)*2.77);let s=.28+.38*St(r*4.83+e*1.68);i[0].rotation.z=-s,i[1].rotation.z=s}}function am(n){let e=Me(n),t=new je(e);for(let a of[-1,1])t.block(136*a,-.82,3,164,.984,61,"#64a964");t.block(0,-.82,-48.52,436,.984,42.38,"#6aad61"),t.block(0,-.82,508,2500,.984,950,"#6caa56"),t.block(0,-.266,32.25,436,.328,3.8,"#75ae59");for(let a=0;a<8;a++){let o=80+a*29;t.block(0,-.258,o,406,.331,27.28,["#73ac51","#629c5b","#578f4d","#4d8456"][a%4]);for(let l=-6;l<=6;l++){let c=a*6.8+l*12.98,h=l*23.17+7*St(c),u=7.1+3.89*St(c*1.3);pi(t,h,-1.7,o+5.9*St(c),34,u*1.8,29,["#5a9946","#50a25a","#3e925a","#529a4f"][(l+a+6)%4],ea),pi(t,h+4,-.54,o+4,19,u*1.43,18,"#7db64d",ea),a<4&&pi(t,h-4,-.47,o+10,12,u*1.24,21,"#2d7c58",ea)}}t.block(0,-.22,48.72,361,.29,7.379,"#777987"),t.block(0,-.19,53.79,361,.33,2.92,"#f8d7a4");for(let a=-26;a<=26;a++)t.block(a*5,-.043,48.73,2.46,.06,.122,"#fff0c4");for(let a of[-1,1]){t.block(0,-.086,48.72+a*3.493,360,.11,.138,"#ffecba"),t.block(a*60.96,-.131,-3.4,6.4,.285,96,"#dec692");for(let o=-2;o<=2;o++)t.block(a*61.1+o*.996,-.038,48.72,.553,.09,6.54,"#fff7e2");for(let o=-6;o<=4;o++)Qs(t,a*(67+zi(o)*2),o*9,1.12+zi(o+6)*.69,-.27,o%3?1:2)}for(let a=0;a<2;a++)for(let o=-20;o<=20;o++){let l=o*7.58+2*a,c=-51-a*9+4*St(2.34*o),h=1.42+zi(o*2.73+8*a)*.991;Qs(t,l,c,h,-.3,a?5:o%4?1:0)}for(let a=0;a<36;a++)Qs(t,(a-18)*7.54,59+zi(a)*5,1.06+.746*zi(a+66),-.29,a%4===0?2:a%5===1?3:0);for(let a=0;a<28;a++){let o=(a-14)*9;pi(t,o,-.247,68+St(a*11)*4,16+zi(a)*11,2.95,15,"#61ad55",to),pi(t,o,-.41,-35+Kn(a*11)*2,15+zi(a)*7,3.27,12,"#65aa53",to),a%2===0&&sm(t,o,54.1,4.55)}t.build();let i=Array.from({length:6},(a,o)=>Hv(e,o,o%2?47:50.5,o%2?1:-1)),r=Vv(e,1.21,-6),s=Array.from({length:5},(a,o)=>Gv(e,o));return a=>{if(e.visible=a>9.43,!e.visible)return;let o=Ov(1,Fv(0,(a-9.73)/.89));e.position.y=-8*(1-o)**2,r(a);for(let l of i)l(a);for(let l of s)l(a)}}var St,Kn,kv,Ov,Fv,$l,zv,zi,to,ea,Ql,rm,md=Et(()=>{Ti();br();es();({sin:St,cos:Kn,abs:kv,min:Ov,max:Fv,PI:$l}=Math),zv=$l*2,zi=n=>.5+.5*St(n*13.7247+Kn(n*3.1)*12.6),to=new Ht(.5,11,8),ea=new Ht(.5,8,6),Ql=new yt(.31,.5,1,7),rm=[["#21766a","#47a255","#9bc950","#b6dd60"],["#176971","#249873","#56be6e","#94da72"],["#799638","#b3bd3c","#e4c346","#ffe474"],["#9b4865","#dc6160","#ff946e","#ffb686"],["#267263","#5caa45","#97c649","#c1de5c"],["#295e67","#408761","#63ae5c","#add951"]]});function jv(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],r=n[t+1],s=n[na(t-1,0)],a=n[vd(t+2,n.length-1)],o=r[0]-i[0],l=sa((e-i[0])/o);return i.map((c,h)=>{let u=(r[h]-s[h])*o/(r[0]-s[0]),d=(a[h]-i[h])*o/(a[0]-i[0]);return xd(c,r[h],l*l*(3-2*l))+l*(1-l)*((1-l)*u-l*d)})}function Mr(n,e,t,i=0,r="#ffffff",s=.79,a=0){let o=new Rn({color:r,map:t,roughness:s,side:ui});a&&(o.bumpMap=t,o.bumpScale=a),i===11&&(o.emissiveMap=t,o.emissive.setScalar(.34)),o.userData.finish=i;let l=new ct(e,o);return l.userData.local=!0,l.receiveShadow=l.castShadow=!0,n.add(l),l}function ia(n,e,t,i,...r){let s=[],a=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++){let[u,d,p,f,v]=i(h/e,c/t);if(s.push(u,d,p),a.push(f,1-v),h<e&&c<t){let m=c*(e+1)+h;o.push(m,m+1,m+e+1,m+1,m+e+2,m+e+1)}}let l=new tt;return l.setAttribute("position",new Re(s,3)),l.setAttribute("uv",new Re(a,2)),l.setIndex(o),l.computeVertexNormals(),Mr(n,l,...r)}function ns(n,e,t,i,r,...s){let a,o;return ia(n,t,i,(l,c)=>{c!==a&&(a=c,o=jv(e,xd(e[0][0],e[e.length-1][0],c)));let h=ta*(l-.5);return r(h,...o,l,c)},...s)}function ic(n,{skin:e,cloth:t},i=!0){let a=ns(n,Xv,i?152:32,i?106:22,(h,u,d,p,f,v)=>{let m=-h,g=ut(m)*d,x=Vt(m),y=g*396e-6,_=.021+(616-u)*391e-6,E=v+(x>=0?p-v:v-f)*x;if(x>0){let I=tc(g),C=(T,P,O,S)=>is(-gn((I-T)/O)-gn((u-P)/S));E+=(.005*C(75,231,69,34)-.008*C(87,283,48,25)+.0025*C(91,287,32,14)+.0065*C(106,346,75,47)+.0128*C(0,320,31,86)+.0185*C(0,368,35,27)+.008*C(36,381,16,16)-.0047*C(24,393,13,7)+.003*C(16,445,36,19)+.0043*C(6,462,64,9)+.0048*C(13,485,53,12)-.0025*C(4,509,40,9)+.0023*C(13,560,60,31)-.0044*C(96,461,33,45))*vd(1,x*4)}let R=x<0?Math.sign(g)*d*(.97+.19*x):g;return[y,_,E,(321+R)/640,x<0?xd(u,54,-x)/640:u/640]},e,11,"#ffffff",.9);a.name="\u0421\u043A\u0443\u043B\u044B, \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0430, \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A";for(let h of[-1,1])ia(n,i?24:9,i?34:9,(u,d)=>{let p=sa(.008+d*.984),f=gd(4*p*(1-p),.35),v=(u-.5)*f,m=218+42*v+(p-.5)*18,g=400-155*p,x=.002+.008*gn(v*2)+.005*Vt(ta*p)-.0045*ut(ra*u);return[h*m*402e-6,.021+(616-g)*391e-6,x,(320+h*m)/640,g/640]},e,11,"#f3d9cb");let o=Me(n,0,.191,-.012);if(o.rotation.x=-.082,ns(o,[[0,.108,.122],[.007,.11,.125],[.021,.106,.12],[.054,.097,.109],[.082,.079,.094],[.098,.058,.068],[.108,.027,.037],[.109,.002,.003]],i?112:40,i?29:10,(h,u,d,p,f,v)=>{let m=ut(h)*d,g=Vt(h)*p,x=(.0045*is(-gn((tc(m)-.042)/.006))+.005*is(-gn(m/.018)))*sa((u-.02)*32);return[m,u+x,g+.014,.548+.32*(m/.25+.5),.628+.22*(g/.28+.5)]},t,4,"#ffefcc",.34,25e-5),ia(o,i?96:32,12,(h,u)=>{let d=(h-.5)*ta,p=Vt(d),f=ut(d),v=1+(u-.52)*.25,m=gd(na(0,p),3);return[f*(.113+.014*m)*v,.002-.005*m-m*(v-1)*.059+.003*ut(ra*u),.014+p*.126*v+m*(.023+.018*u),.58+.32*h,.62+.08*u]},t,4,"#ffe8b5",.34),ia(o,i?80:24,3,(h,u)=>{let d=(h-.5)*ta,p=Vt(d),f=ut(d),v=gd(na(0,p),3);return[f*(.113+.014*v)*1.12,-.004+.006*u-.012*v,.014+p*.126*1.12+.041*v,.62+.15*h,.68+.039*u]},t,4,"#ffce87",.33),!i)return;for(let h of[-1,1])for(let u=0;u<5;u++){let d=Mr(o,new Ln(.004,.006,.009,1,.001),null,5,"#533e23");d.position.set(h*(.104-6e-4*u),.029,.025-u*.013),d.rotation.x=-.3}let c=Mr(o,new Ln(.044,.022,.003,2,.0014),null,2,"#443933");c.position.set(0,.026,.133),c.rotation.x=-.22;for(let h=-1;h<=1;h++){let u=Mr(o,new xt(.004,h?.009:.015,.002),null,2,"#f7dfb3");u.position.set(h*.007,.026,.136),u.rotation.x=-.22}}function wr(n,e,t){return[(n%2+.012+.976*sa(e))/2,(Math.floor(n/2)+.012+.976*sa(t))/2]}function qv(n,e,t,i,r,s){let a=(.029*ut(5*n+s*13)+.022*Vt(8*n-s*8)+.051*Vt(4*n+s*31)+.03*ut(5*n+s*52))*ut(ra*s);return[t*(1+a)*ut(n),e,i*(1+a)*Vt(n),...wr(1,r,1-s)]}function nc(n,{cloth:e,skin:t},i=!0){ns(n,[[-.052,.133,.122],[0,.195,.16],[.056,.212,.154],[.099,.203,.153],[.15,.216,.146],[.23,.195,.135],[.31,.221,.143],[.407,.226,.145],[.445,.206,.131],[.478,.175,.114],[.499,.138,.093],[.51,.086,.084],[.52,.053,.041]],i?92:16,i?54:15,(s,a,o,l,c,h)=>{let u=ut(s),d=Vt(s),p=o*u,f=.0035*ut(s*10+a*33)+.004*Vt(s*7-a*18)+.009*Vt(s*2.7+a*61)*sa(1-a*3),v=.0035*is(-gn(p/.007))+.0035*is(-gn((p-.094)/.057)-gn((a-.317)/.084)),m=d<0?.125+.07*u:.521+.47*u;return[(o+f)*u,a+.004*ut(s*6+a*23),d*(l+f+v),...wr(0,m,1-h)]},e,13,"#fffbed",.89,.0013),ns(n,[[.465,.081,.099],[.52,.073,.078],[.579,.062,.067],[.626,.066,.072]],i?48:12,i?19:4,(s,a,o,l,c,h)=>[o*ut(s),a,.011+l*Vt(s),.478+.152*ut(s),.121+.144*(1-h)],t,11,"#c49c87");for(let s of[-1,1])ia(n,i?28:10,i?12:4,(a,o)=>{let l=ra*a;return[s*(.096-.01*o)*ut(l),.487+.048*o+.014*a-.054*(1-a)**5,.013+.095*Vt(l)+.002*o,...wr(1,a,o*.4)]},e,13,"#d4d8de")}function io(n,{cloth:e},t){let i=Me(n),r=t<0,s=t===1,a=r?1.36:s?1.08:.92;if(ns(i,s?[[-.201,.008],[-.177,.039],[-.123,.059],[-.035,.073],[.079,.077],[.245,.071],[.36,.068],[.55,.064],[.64,.068],[.82,.061],[.908,.064],[.99,.052],[1.08,.044],[1.13,.002]]:[[-.118,.009],[-.066,.054],[.028,.074],[.23,.071],[.36,.068],[.55,.064],[.64,.068],[.82,.061],[.908,.064],[.99,.052],[1.08,.044],[1.13,.002]],36,38,(l,c,h,u,d)=>qv(l,c,a*h,a*h*.96,u,d),e,13,"#ffffff",.95,.0017),!s){let l=r?.86:.917;ns(i,[[l-.09,.06],[l-.085,.064],[l+.03,.062],[l+.045,.051],[1.04,.05],[1.052,.041]],36,14,(c,h,u,d,p)=>[ut(c)*a*u,h,Vt(c)*a*u,...wr(1,d,p*.28)],e,13,"#8a8180")}return i}function om(n,{cloth:e},t){let i="#ebd9c5",r="#694b3b";ns(n,[[-.091,.018,.032,.037,.04],[-.061,.026,.046,.026,.028],[-.022,.028,.052,.017,.013],[.017,.026,.053,.015,.006],[.046,.023,.047,.012,.003],[.058,.01,.036,.009,.001]],40,26,(o,l,c,h,u,d,p,f)=>{let v=1+.026*ut(3*o+22*f)+.02*ut(6*o-13*f);return[t*(u+c*Vt(o)*v),d+h*ut(o)*v,l,...wr(2,.23+.76*p,f*.9)]},e,12,i,.94,.0011);let a=[];for(let o=0;o<5;o++){let l=o===4,c=Me(n),h=.035-.0225*o,u=.009*(o-1)**2/4,d=l?[[.013,.029,-.061],[.009,.052,-.038],[-.012,.063,-.021],[-.037,.063,-.007],[-.052,.062,.007],[-.065,.06,.018],[-.072,.061,.021]]:[[.018,h,.012],[.016,h,.045-u],[.006,h-.002,.065-u*.32],[-.008,h-.004,.078],[-.026,h-.005,.082],[-.042+u,h-.008,.084],[-.054+u,h-.008,.083]],p=d[0],f=new Gs(d.map(_=>new ec(t*(_[0]-p[0]),_[1]-p[1],_[2]-p[2]))),v=l?.0165:.01245-53e-5*o;c.position.set(t*p[0],p[1],p[2]);let m=new ec(0,1,0),g=new ec,x=new ec,y=(_,E,R=0)=>{let I=f.getPoint(_),C=f.getTangent(_);x.crossVectors(C,m).normalize(),g.crossVectors(x,C).normalize();let T=1-.112*is(-gn((_-.58)*32))-.088*is(-gn((_-.77)*43)),P=v*(1.09-.2*_)*T*Wv(na(.001,1-gn(na(0,(_-.875)/.125))))+R;return I.addScaledVector(x,P*Vt(E)*(1.08+ut(_*60)*.025)),I.addScaledVector(g,P*ut(E)),I};ia(c,20,36,(_,E)=>[...y(E,_*ta),...wr(2,.09+_*.44+.059*o,.14+.61*E)],e,12,i,.91,74e-5);for(let _ of[1.32,-1.52]){let E=Array.from({length:24},(R,I)=>y(.2+.785*I/23,_,13e-5));Mr(c,new Va(new Gs(E),23,47e-5,5),null,0,r)}a.push(c)}return o=>{for(let[l,c]of a.entries())c.rotation.y=t*(l===4?.26:.48+.048*l)*o,c.rotation.x=(l===4?-.24:.12)*o}}function aa(n,e,t,i,r,s,a,o,l,c="#ffffff",h=.0027){let u=new Ln(s,a,o,2,h),d=u.attributes.uv;for(let f=0;f<d.count;f++){let[v,m]=wr(l,d.getX(f),1-d.getY(f));d.setXY(f,v,1-m)}let p=Mr(n,u,e,14,c,.95,.0018);return p.position.set(t,i,r),p}function lm(n,e){let a=new Ws;a.moveTo(-.146+.0036,-.072),a.lineTo(.146-.0036,-.072),a.quadraticCurveTo(.146,-.072,.146,-.072+.0036),a.lineTo(.146,.072-.0036),a.quadraticCurveTo(.146,.072,.146-.0036,.072),a.lineTo(-.146+.0036,.072),a.quadraticCurveTo(-.146,.072,-.146,.072-.0036),a.lineTo(-.146,-.072+.0036),a.quadraticCurveTo(-.146,-.072,-.146+.0036,-.072);for(let d=0;d<6;d++)for(let p of[-1,1]){let f=new Jr;f.absellipse(-.11+d*.044,p*.032,.014,.017,0,ta,!0),a.holes.push(f)}let o=new Ha(a,{depth:.0444*2,curveSegments:9,bevelSegments:2,bevelSize:.002,bevelThickness:.002,steps:1});o.translate(0,0,-.0444),o.rotateX(-ra/2);let{uv:l,position:c,normal:h}=o.attributes;for(let d=0;d<c.count;d++){let p=c.getX(d),f=c.getY(d),v=c.getZ(d),m=tc(h.getX(d))>.8,g=tc(h.getY(d))>.66,x=(m?v/(.072*2.08):p/(.146*2.08))+.5,y=g?.51+v*.5/(.072*1.04):.52-f/(.0444*2.15),_=wr(0,x,y);l.setXY(d,_[0],1-_[1]),c.setXYZ(d,p+44e-5*ut(v*186+f*135),f+42e-5*ut(133*p+v*28),v+36e-5*Vt(f*286-p*131))}let u=Mr(n,o,e,14,"#fff5ea",.99,.0038);u.name="\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u0438\u0440\u043F\u0438\u0447 \xB7 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F",Mr(n,new xt(.278,.003,.138),null,0,"#2d1511").position.y=.008}var ut,Vt,tc,vd,na,is,Wv,gd,ra,ta,gn,xd,sa,ec,Xv,rc=Et(()=>{Ti();br();ql();({sin:ut,cos:Vt,abs:tc,min:vd,max:na,exp:is,sqrt:Wv,pow:gd,PI:ra}=Math),ta=2*ra,gn=n=>n*n,xd=(n,e,t)=>n+(e-n)*t,sa=(n,e=0,t=1)=>na(e,vd(t,n)),ec=z;Xv=[[4,114,.064,-.074,-.005],[65,193,.084,-.103,-.012],[134,216,.093,-.101,-.008],[193,207,.094,-.104,-.002],[235,204,.094,-.105,0],[270,202,.091,-.106,0],[317,200,.092,-.102,.003],[352,195,.093,-.094,.005],[397,189,.093,-.082,.008],[447,181,.095,-.065,.01],[492,172,.094,-.047,.015],[530,153,.093,-.028,.026],[566,116,.095,.006,.036],[594,78,.095,.024,.048],[608,47,.09,.04,.055],[616,4,.075,.069,.072]]});function Td(n,e){return _d.has(n)||_d.set(n,e()),_d.get(n)}function e2(n,e){if(e<0)return n;bd.has(n)||bd.set(n,new Map);let t=bd.get(n);if(!t.has(e)){let i=n.clone(),r=i.attributes.uv;for(let s=0;s<r.count;s++)r.setXY(s,(e%3+.025+Math.min(1,Math.max(0,r.getX(s)))*.95)/3,(2-Math.floor(e/3)+.025+Math.min(1,Math.max(0,r.getY(s)))*.95)/3);i.userData.craft=e,t.set(e,i)}return t.get(e)}function t2(n,e){var s;Md.has(n)||Md.set(n,{});let t=Md.get(n);if(t[e])return t[e];let i=(s=[.99,.88,.38,.93,.42,.55,.95,.98,.78][e])!=null?s:.69,r=new Rn({roughness:i,metalness:e===2||e===5?.26:.018,side:td});return e>=0&&(r.map=n,r.bumpMap=n,r.bumpScale=[.0015,6e-4,1e-4,.0014,5e-4,5e-4,.004,.003,.001][e]),e===-2&&(r.roughness=.15,r.metalness=.26),r.userData.finish=e,t[e]=r,r}function i2(n,e){if(Sr.set(n),e>=0){let t=Qv[e];Sr.r=yd(1.63,Sr.r/t.r),Sr.g=yd(1.63,Sr.g/t.g),Sr.b=yd(1.63,Sr.b/t.b)}return Sr.clone()}function sc(n,e,t){n.position.copy(e),wd.subVectors(t,e),n.scale.y=wd.length(),n.quaternion.setFromUnitVectors(a2,wd.normalize())}function o2(n,e,t){let i=[3,"#81502e"];n.soft(e,.057,t,.161,.103,.288,i),n.soft(e,.126,t-.046,.152,.151,.173,i),n.soft(e,.067,t+.095,.158,.085,.107,ac),n.soft(e,.031,t,.172,.051,.3,ac);for(let r=0;r<9;r++)n.soft(e,.009,t-.13+r*.032,.167,.017,.019,"#302922");for(let r=0;r<4;r++){let s=.131+.012*r,a=t+.059-r*.012;for(let o of[-1,1])_t(n,[e+o*.042,s,a],[e-o*.042,s+.012,a-.012],.006,"#d7a866")}}function l2(n,e,t){let i=new ft(n,e),r=[7,"#b2aca1"];aa(n,t,0,.094,.075,.834,.187,.351,1,"#e3dbcf",.005),i.block(0,.015,.075,.842,.03,.36,[7,"#736c62"]),aa(n,t,0,.192,.075,.416,.025,.17,1,"#e4d8c6",.01);for(let s=0;s<54;s++){let a=.008+.006*Yv(43*s);i.ell(Un(s*77)*.199,.197,.154+.006*Un(s*35),.021,a,.013,r)}i.block(0,.102,.252,.318,.098,.005,ac),i.block(0,.102,.256,.309,.09,.006,"#967044"),i.block(0,.102,.26,.304,.085,.002,[5,"#433732"]);for(let s of[-1,1])for(let a of[-1,1])i.ell(.14*s,.102+.032*a,.263,.007,.007,.004,"#bc9965");for(let s=-1;s<=1;s++)i.block(s*.023,.102,.264,.014,s===0?.057:.039,.005,"#e9c58f"),i.block(s*.023-.006,.102,.267,.002,s===0?.057:.039,.001,"#fff3cd");i.build()}function dm(n,e,t,i){let r=new ft(n,e);for(let h of[-1,1]){let u=new Bi(.117*h,.422,-.579),d=h===1?new Bi(.225,.105,-.335):new Bi(-.312,.404,-.259),p=h===1?new Bi(.218,.125,-.762):new Bi(-.345,.13,-.313);sc(io(n,i,-1),u,d),sc(io(n,i,-1),d,p),r.ell(...d,.216,.213,.211,hm),r.soft(d.x,d.y-.01,d.z+.067,.177,.156,.085,ac);for(let f=-1;f<=1;f++)r.soft(d.x,d.y-.012+.03*f,d.z+.11,.124,.012,.005,cm);o2(r,p.x,p.z+(h===1?-.056:.078))}r.ell(0,.424,-.584,.401,.207,.265,hm),r.build();let s=Me(n,0,.46,-.58);nc(s,i);let a=new ft(s,e);a.soft(0,.004,.161,.081,.038,.016,cm);for(let h of[-1,1])a.soft(.16*h,.067,.098,.105,.139,.065,[3,"#76513a"],h*.31),a.ell(.167*h,.089,.133,.018,.018,.012,Kv);a.build();let o=Me(s,0,.513,.046);o.scale.setScalar(1.074),ic(o,i);let l=Me(n);lm(l,i.rock),l2(n,e,i.rock);let c=[-1,1].map(h=>{let u=Me(n);return{hand:u,s:h,bend:om(u,i,h),upper:io(n,i,1),forearm:io(n,i,0),shoulder:new Bi,elbow:new Bi,wrist:new Bi,axis:new Bi,out:new Bi}});return h=>{let u=t(h,.88,3.54),d=t(h,3.78,5.06),p=.005*Un(2.4*h);s.rotation.x=.279+.542*u-.582*d+p,s.rotation.y=.016*Un(h*1.52)-.021,o.rotation.order="YXZ",o.rotation.x=.185+.122*t(h,.09,1.53)+.344*u-.423*d+.009*Un(2.46*h)-s.rotation.x,o.rotation.y=-.117+.103*t(h,0,1.91)+.124*d+.017*Un(2.3*h),o.rotation.z=-.048*Un(1.59*h+.21),l.position.set(.026*(1-u),.251+.328*(1-u)+.0023*(1-u)*Un(2.57*h),.077-.166*(1-u)),l.rotation.y=-.07*(1-u),l.rotation.x=.054*(1-u);for(let{hand:f,s:v,upper:m,forearm:g,shoulder:x,elbow:y,wrist:_,axis:E,out:R,bend:I}of c){let C=t(h,3.74+.057*v,4.96+.082*v);f.position.set(v*(.154+C*.132+.031*Un(Sd*C)),.182*C+.027*Un(C*Sd),-.3*C*C),f.position.applyQuaternion(l.quaternion).add(l.position),f.rotation.set(l.rotation.x-.29*C,l.rotation.y-v*.361*C,-.128*v*C,"YXZ"),I(t(h,3.76+v*.049,4.34+v*.067)),x.set(.197*v,.418,-.003).applyQuaternion(s.quaternion).add(s.position),_.set(.031*v,.042,-.067).applyQuaternion(f.quaternion).add(f.position),E.subVectors(_,x);let T=E.length(),P=.313,O=.282;E.normalize();let S=(T*T+P*P-O*O)/(2*T);R.set(.367*v,-.89,-.97),R.addScaledVector(E,-E.dot(R)).normalize(),y.copy(x).addScaledVector(E,S).addScaledVector(R,Jv(Zv(1e-4,P*P-S*S))),sc(m,x,y),sc(g,y,_)}}}var Sd,Un,Yv,yd,Zv,Jv,v_,Bi,_d,bd,Md,no,Sr,cm,ac,hm,Kv,$v,Qv,n2,r2,um,s2,ft,wd,a2,oc=Et(()=>{rc();Ti();ql();br();es();({PI:Sd,sin:Un,cos:Yv,min:yd,max:Zv,sqrt:Jv}=Math),v_=2*Sd,Bi=z,_d=new Map,bd=new WeakMap,Md=new WeakMap,no=new Ct,Sr=new Ne,cm="#48484a",ac="#282b2c",hm="#25354a",Kv="#df9526",$v=new Map([["#c18d59",8],["#895436",8],["#e8ca85",8],["#ac7655",7],["#cfb27f",7],["#a85846",7],["#46796c",7],["#cad4d2",2],["#d79a45",4],["#695441",8],["#84796a",7],["#9a9080",7],["#aa9f90",7],["#857d73",7],["#25354a",0],["#315473",0],["#293346",0],["#eb5b20",1],["#ed6223",1],["#c5cbbe",2],["#b2c1c5",2],["#d3a762",3],["#ffbb28",4],["#e49d22",4],["#df9526",4],["#d99628",4],["#48484a",5],["#282b2c",5],["#34404a",5],["#212733",5],["#b8844d",8],["#b9b4a9",7],["#b6aea2",7],["#9b938a",7],["#c7c3bb",7],["#a8a195",7],["#c7c7ba",7],["#a37f5d",7],["#b68e64",7],["#896248",7],["#785944",8],["#774834",6],["#ab532f",6],["#bd6139",6],["#ae4528",6]]),Qv=["#293852","#ee6226","#bac2c3","#c79d63","#f9b72a","#424449","#c3613a","#bcb7af","#b98455"].map(n=>new Ne(n));n2=Td("orb",()=>new Ht(.5,24,16)),r2=Td("cyl",()=>new yt(.5,.5,1,32)),um=new xt,s2=Td("rounded",()=>new Ln(1,1,1,2,.19)),ft=class extends je{constructor(e,t){super(e),this.map=t}put(e,t,i,r,s,a,o,l,c=0,h=0,u=0){var m;let d=Array.isArray(l)?l[0]:(m=$v.get(l))!=null?m:-1,p=Array.isArray(l)?l[1]:l,f=e2(e,d);this.data.has(f)||this.data.set(f,new Map);let v=this.data.get(f);v.has(d)||v.set(d,[]),no.position.set(t,i,r),no.scale.set(s,a,o),no.rotation.set(h,c,u,"YXZ"),no.updateMatrix(),v.get(d).push([no.matrix.clone(),i2(p,d)])}block(...e){this.put(um,...e)}glow(...e){this.put(um,...e)}soft(...e){this.put(s2,...e)}ell(...e){this.put(n2,...e)}cylinder(e,t,i,r,s,a,o=r){this.put(r2,e,t,i,r,s,o,a)}build(){for(let[e,t]of this.data)for(let[i,r]of t){let s=new xr(e,t2(this.map,i),r.length);r.forEach(([a,o],l)=>{s.setMatrixAt(l,a),s.setColorAt(l,o)}),s.castShadow=s.receiveShadow=!0,s.userData.detail=!0,this.parent.add(s)}return this.data.clear(),this.parent}},wd=new Bi,a2=new Bi(0,1,0)});function Nt(n,e,t,i,r,s,a){n.put(cc,e,t,i,r,s,r,a,0,fi/2)}function d2(n,e=1.1){for(let t of[-1,1])for(let i of[-2.25,.78,2.14])Nt(n,i,.62,t*e,1.22,.47,rs),Nt(n,i,.62,t*(e+.244),.74,.044,Je),Nt(n,i,.62,t*(e+.28),.49,.044,Tr)}function p2(n){n.soft(-2.28,1.96,0,2.04,2.32,2.47,Vi),n.soft(-2.32,2.44,0,2.06,1.02,2.51,fm),n.block(-2.23,3.068,0,2.16,.19,2.58,Vi),n.block(-3.31,1.44,0,.11,.44,1.61,Je);for(let e of[-1,1])n.block(-3.37,1.16,.9*e,.112,.21,.45,"#ffdf97"),n.block(-2.68,2.43,e*1.26,.092,.99,.096,Vi),n.block(-1.51,2.43,e*1.26,.19,1.06,.105,Vi),n.soft(-3.04,2.35,e*1.49,.26,.56,.14,rs);n.block(.16,.88,0,6.34,.45,1.89,Je),d2(n)}function Ad(n,e,t){let i=Me(n),r=new ft(i,t);p2(r);let s=[-2.25,.78,2.14].map(c=>{let h=Me(i,c,.62,0),u=new je(h);for(let d of[-1,1]){let p=1.415*d;Nt(u,0,0,p,.21,.067,Je);for(let f=0;f<6;f++){let v=f*fi/3;Nt(u,.173*mt(v),.173*Hi(v),p,.061,.064,lc)}u.block(0,.307,p,.07,.111,.047,"#ffe9b2"),u.block(0,.487,p-.068*d,.038,.127,.023,"#53525a"),u.block(.197,-.38,p-.068*d,.059,.095,.023,"#4e5057",0,0,.49)}return u.build(),h}),a=e?"#ed5820":"#ffb32a";for(let c of[-1,1]){r.block(-2.31,1.759,1.245*c,1.93,.185,.049,a),r.block(-2.32,1.597,1.253*c,1.89,.044,.035,Je),r.soft(-1.738,1.863,1.269*c,.25,.068,.064,Je),r.block(-3.03,2.447,1.35*c,.052,.064,.369,Je),r.block(-2.42,2.741,1.269*c,.65,.054,.03,"#a9d8e8",0,0,.35),r.block(-1.928,2.691,1.269*c,.35,.035,.038,"#84bbd7",0,0,.35),r.block(-2.844,1.275,1.21*c,.602,.115,.214,"#ffd174"),r.block(-3.295,1.023,c*.955,.23,.112,.29,a),r.block(-.453,.73,c*1.234,1.026,.105,.242,Tr),r.soft(-.46,1.177,c*1.061,1.05,.691,.413,lc);for(let h=0;h<5;h++)r.block(-.795+h*.163,1.19,c*1.279,.057,.372,.059,Je);r.block(-2.34,3.187,c*.91,1.267,.1,.132,Tr),r.cylinder(-2.28,3.243,.876*c,.223,.126,Je),r.cylinder(-2.28,3.353,.876*c,.171,.19,"#ff912a"),r.block(3.256,1.095,c*1.07,.19,.184,.259,"#f23621")}for(let c=0;c<4;c++)r.block(-3.386,1.321+c*.087,0,.058,.035,1.38,Tr);r.soft(-1.966,3.226,0,.862,.199,1.35,"#f2e7ca");let o=Me(i,e?.85:3.34,e?2.36:1.28,0),l=new ft(o,t);if(e){o.rotation.z=.24;for(let c=0;c<12;c++){let h=-1.98+c*.36,u=2.46-Math.max(0,h-.2)*.85-Math.max(0,-h-1)*.84;l.put(cc,h,0,0,u,.375,u,c%6>2?Ed:Vi,0,0,fi/2)}for(let c=0;c<4;c++){let h=fi*.5*c;l.block(-.245,1.219*Hi(h),1.219*mt(h),1.43,.04,.113,"#f5c364",0,h)}for(let c of[-.923,.18])l.put(cc,c,0,0,2.495,.069,2.495,lc,0,0,fi/2);for(let c=0;c<6;c++)r.block(3.14,1.275+.354*c,0,.15,.07,1.87,Tr);for(let c of[-1,1])r.block(3.11,2.22,.91*c,.126,2.178,.121,Je);r.block(1.09,1.37,0,4.35,.169,2.48,Je),r.block(1.13,1.27,0,3.72,.27,1.76,Ed),r.block(2.93,2.29,0,.24,2.32,1.84,Tr),r.block(3.47,1.72,0,2.2,.19,.57,Tr,0,0,-.55)}else{l.block(-2.18,.06,0,4.52,.23,2.54,vn);for(let c of[-1,1]){l.block(-2.18,.83,c*1.23,4.6,1.43,.165,vn),l.block(-2.18,1.514,c*1.29,4.665,.125,.22,"#ffcd53"),l.block(-2.18,.15,c*1.29,4.665,.093,.194,lc);for(let h=0;h<5;h++)l.block(-.677-.75*h,.273,c*1.364,.406,.084,.046,Vi);for(let h=0;h<6;h++)l.block(-.4-h*.736,.81,c*1.33,.16,1.41,.108,Jt,0,0,-.23)}l.block(-4.42,1.03,0,.2,1.87,2.62,Jt),l.block(-.031,.8,0,.22,1.59,2.45,vn);for(let c=0;c<4;c++)l.globe(-3.5+c,1.37,0,1.79,1.01,2.21,"#8b6541")}return l.build(),r.build(),{root:i,update(c,h){for(let u of s)u.rotation.z=h/.61;e&&(o.rotation.x=c*1.57)}}}function hc(n,e,t,i,r,s,a){let o=Me(n,e,t,i),l=new ft(o,r);o.rotation.y=s,o.name="Excavator \xB7 transport lock";let c=[5,"#27282a"],h=[5,"#565654"],u=[2,"#ced4d8"],d=[4,"#e89613"],p=[-2,"#344e61"],f="#fff5cb",v=[-1.848,1.848].map(S=>{let V=Me(o,S,.51,0),U=new je(V);for(let W of[-1,1])for(let X=0;X<6;X++){let $=X*fi/3;Nt(U,.216*mt($),.216*Hi($),W*1.336,.067,.067,X===0?vn:Tr)}return U.build(),V});for(let S of[-1,1]){let V=function(U,W,X){l.block(U,W,S*.926,.181,.077,.746,h,0,0,X),l.block(U-.038*mt(X),W+.038*Hi(X),S*.926,.045,.02,.738,Je,0,0,X)};l.soft(0,.543,S*.926,3.98,.83,.563,c);for(let U=-3;U<=3;U++){let W=U*.616,X=.51;Nt(l,W,X,S*.926,U%3?.62:.87,.617,rs),Nt(l,W,X,S*1.253,U%3?.53:.77,.049,h),Nt(l,W,X,S*1.283,U%3?.413:.582,.026,c),Nt(l,W,X,S*1.301,.21,.048,h),Nt(l,W,X,S*1.337,.105,.038,u);for(let $=0;$<6;$++)Nt(l,W+.156*mt($*fi/3),X+.156*Hi($*fi/3),S*1.321,.037,.057,u)}for(let U=0;U<20;U++)V(-1.81+U*.19,1.008,0),V(-1.81+U*.19,.053,fi);for(let U of[-1,1])for(let W=0;W<8;W++){let X=-U*fi*(W+.5)/8;V(U*1.9-.478*mt(X),.53+.478*Hi(X),X)}}l.block(0,.723,0,2.4,.42,1.79,Je);for(let S=0;S<4;S++)l.cylinder(0,.95+S*.074,0,2.14-.02*(S%2),.069,S%2?h:c);l.build();let m=Me(o,0,1.126,0),g=new ft(m,r);g.soft(-.341,.224,0,4.307,.477,2.616,Je),g.soft(-.341,.342,0,4.293,.209,2.622,d),g.soft(-1.255,.855,0,2.483,.999,2.559,Jt),g.soft(-1.27,1.368,-.03,2.1,.145,2.255,vn),g.soft(-1.371,.962,1.292,1.823,.702,.037,d),g.soft(-1.52,1,1.321,1.216,.49,.032,Je);for(let S=0;S<12;S++)g.block(-2.024+S*.093,1,1.341,.052,.429,.016,h,0,0,.15);g.soft(-.37,.918,1.305,.31,.437,.048,Jt),g.block(-.23,.92,1.336,.04,.16,.022,rs),g.soft(-2.44,.72,0,.21,.72,2.33,d),g.soft(-2.493,.71,.005,.112,.274,2.33,c),g.block(-1.27,1.345,1.324,2.047,.062,.047,"#ffe25f");for(let S=0;S<3;S++)g.block(-.526+.081*S,1.015,1.361,.042,.298,.024,"#fffada",0,0,-.27),g.soft(-2.469,.789,1.189-S*.206,.129,.149,.12,S===0?"#ff5426":"#fff3c2");for(let S=-2;S<=2;S++)g.block(-1.417+S*.19,1.46,.06,.122,.055,.802,"#423633");g.block(-2.292,1.049,1.318,.116,.315,.066,"#ff5532"),g.soft(-1.263,.29,1.335,2.41,.138,.045,"#ffcb36"),g.soft(-1.73,.456,1.334,1.36,.213,.038,c);for(let S=0;S<8;S++)g.block(-2.282+.155*S,.456,1.356,.075,.181,.009,Jt,0,0,-.55);if(g.cylinder(-1.34,1.716,-.61,.14,.739,Je),g.cylinder(-1.34,1.582,-.61,.203,.419,h),g.cylinder(-1.34,2.086,-.61,.174,.064,rs),g.soft(.906,.791,.739,1.91,.854,1.18,Jt),g.soft(.793,1.68,.707,1.766,2.132,1.182,Je),g.block(.739,1.778,1.306,1.503,1.636,.03,p),g.block(1.687,1.855,.695,.032,1.581,1.072,p),a)ht(m,a,[.507,.506,.48,.48],.74,1.966,1.333,1.48,1.17,1,1,"#d2e6ee",!0);else for(let S=0;S<5;S++)g.block(.74,2.433-S*.234,1.326,1.487,.231,.009,[-2,["#7b9dad","#698999","#577989","#415f74","#34485c"][S]]);g.block(.698,1.311,1.336,1.506,.061,.041,Je);for(let S of[-.045,.384,1.028,1.51])g.block(S,1.732,1.342,.057,1.8,.062,Je);g.soft(.831,2.787,.721,1.982,.145,1.308,Jt),g.soft(.831,2.854,.721,1.7,.085,1.134,Je),g.soft(1.783,2.77,.714,.147,.147,.91,Je);for(let S=0;S<8;S++)g.block(1.861,2.77,.328+.112*S,.024,.094,.076,Vi);g.block(.74,2.603,1.344,1.55,.059,.048,"#9ccfd5");for(let S of[-.012,1.478])g.soft(S,2.855,1.349,.22,.123,.082,"#fff6b8");for(let S=0;S<3;S++)g.block(.013+S*.097,2.414,1.345,.035,.272,.017,"#9fddea",0,0,-.48);_t(g,[.461,1.434,1.373],[1.157,2.251,1.373],.027,Je),_t(g,[.72,2.117,1.391],[1.371,2.327,1.391],.034,rs),g.cylinder(.333,2.949,.712,.191,.107,Je),g.cylinder(.333,3.048,.712,.144,.139,"#f76818"),g.block(.34,1.62,1.394,.048,.215,.059,Vi);for(let S=0;S<3;S++)g.block(1.25+S*.06,.865,1.336,.037,.16,.025,Je,0,0,-.3);for(let S=0;S<3;S++)g.block(.712,.052+S*.185,1.407,.841,.048,.261,h);for(let S of[-1,1]){let U=.694+.451*S;_t(g,[U,.081,1.414],[U,.847,1.414],.046,f),_t(g,[U,.847,1.414],[U,1.062,1.329],.046,f)}for(let S of[-2.129,-1.03,-.386])_t(g,[S,1.383,.85],[S,1.849,.85],.042,Je);g.block(-1.262,1.847,.85,1.791,.043,.043,Je),g.build();let x=Me(m,0,0,-.432),y=new ft(x,r),_=[.84,.696],E=[2.92,3.417],R=[5.167,4.432],I=[5.832,1.593];function C(S,V,U,W,X,$=0){let ee=V[0]-S[0],se=V[1]-S[1];y.block((S[0]+V[0])/2,(S[1]+V[1])/2,$,c2(ee,se),U,W,X,0,0,pm(se,ee))}function T([S,V],U){Nt(y,S,V,0,U,.649,vn),Nt(y,S,V,0,U*.709,.695,h),Nt(y,S,V,0,U*.382,.722,u)}function P(S,V,U){let W=[S[0]+(V[0]-S[0])*.65,S[1]+(V[1]-S[1])*.65];_t(y,[...S,U],[...W,U],.204,Je),_t(y,[...W,U],[...V,U],.112,u);for(let X of[S,V])Nt(y,...X,U,.25,.251,h)}C(_,E,.597,.579,Jt),C(E,R,.496,.565,Jt),C([5.008,5.044],I,.399,.52,vn);for(let S of[-1,1]){let V=.31*S;C([1.54,1.56],[2.774,3.151],.094,.027,d,V),C([3.133,3.495],[4.687,4.199],.196,.021,c,V);for(let U=0;U<3;U++)C([3.24+U*.14,3.484+U*.067],[3.282+U*.14,3.631+U*.067],.051,.028,Vi,V*1.09);P([1.766,.561],[2.911,3.051],S*.459),P([2.31,3.13],[5.043,4.979],S*.162),P([5.469,4.334],[6.061,2.138],S*.233),C([6.061,2.138],[6.219,1.384],.118,.077,h,S*.314),C([6.061,2.138],[5.608,2.385],.119,.081,Jt,S*.314)}for(let S of[_,E,R,I,[5.043,4.979],[6.061,2.138]])T(S,S===E?.587:.46);for(let S of[-.389,.389]){let V=[[1.267,1.486],[1.822,2.464],[2.79,3.738],[3.07,3.853],[4.4,4.466],[5.075,4.845],[5.422,4.49],[5.755,3.18]];for(let U=1;U<V.length;U++)_t(y,[...V[U-1],S],[...V[U],S],.052,"#273b52");C([1.489,1.721],[2.763,3.379],.046,.043,"#ffe783",S)}let O=[[5.84,1.708],[6.288,1.354],[6.191,.685],[5.782,.424],[4.83,.428]];for(let S=1;S<O.length;S++)C(O[S-1],O[S],.158,1.394,h);for(let S of[-1,1])for(let V=0;V<7;V++)C([5.186+V*.088,.48],[5.946+V*.041,1.52-V*.061],.129,.098,c,.674*S);for(let S=-2;S<=2;S++)C([5.008,.439],[4.583,.444],.097,.142,u,.287*S);return y.build(),{root:o,update(S,V){m.rotation.y=-.064+.025*mt(S*1.34+e),m.position.y=1.126+.014*mt(V*3.2);for(let U of v)U.rotation.z=-V/.478}}}function Cd(n,e,t,i,r){let s=Me(n,e,0,t),a=new je(s),o=Me(s,0,i,0),l=new je(o);a.block(0,.45,0,4.8,.9,4.8,"#928674");for(let f of[-1,1])for(let v of[-1,1])a.block(f*.92,i/2,.92*v,.19,i,.19,Jt);for(let f=0;f<i-1;f+=2.6)for(let v of[-1,1]){a.block(0,f,v*.91,1.95,.175,.18,vn),a.block(v*.91,f,0,.18,.175,1.95,vn);let m=Math.round(f/2.6)%2?1:-1;a.block(0,f+1.3,v*.92,.122,3.2,.125,Jt,0,0,.62*m),a.block(v*.92,f+1.3,0,.125,3.2,.122,Jt,.5*fi,0,.62*m)}a.build(),l.cylinder(0,.1,0,3,.6,Je),l.block(0,1.4,0,3.8,2.44,3.23,vn),l.block(-1.93,1.42,1.44,1.97,2.19,1.9,fm),l.block(-1.93,2.46,1.44,2.1,.195,2,Vi),l.block(-11.56,2.76,0,45,.28,1.46,Jt),l.block(-11.56,4.37,0,45,.23,.32,Jt);for(let f=0;f<32;f++)l.block(-33.4+1.408*f,3.58,0,.17,2.19,.175,Jt,0,0,f%2?.737:-.737);for(let f of[-1,1]){_t(l,[f*1.2,3.81,0],[0,9.3,0],.31,vn);for(let v of[-31,-17,9])_t(l,[0,9.2,0],[v,4.08,.54*f],.078,Je)}for(let f=0;f<4;f++)l.block(9.71-f*.89,1.87,0,.812,2.49,2.26,"#787372");l.glow(0,9.44,0,.447,.53,.447,"#f04425"),l.build();let c=Me(o,-13,2.7,0),h=Me(c),u=Me(c),d=new je(u),p=new je(h);for(let f of[-1,1])p.block(.32*f,-.5,0,.064,1,.074,Je);p.build(),d.block(0,0,0,1.12,1,.76,Ed);for(let f of[-1,1])for(let v of[-1,1])_t(d,[0,-.3,0],[f*3,-3,v*1.33],.09,Je);return d.block(0,-3.18,0,6.4,.51,2.97,"#c7c3bb"),d.build(),f=>{let v=f-r*.145,m=Ke(v,10.92,16)*(1-Ke(v,32.23,34.26)),g=Ke(v,12.21,15.31)*(1-Ke(v,30.82,32.32));s.visible=m>4e-4,s.scale.y=Math.max(1e-4,m),o.visible=g>.001,o.scale.set(g,Math.sqrt(g)/s.scale.y,Math.sqrt(g)),o.rotation.y=(r<0?fi:0)+mt(f*.415+r)*.71,c.position.x=-13-8*mt(f*.71+r);let x=Math.max(2.4,Math.min((i-6)*(1-.833*Ke(f,16,27))*(.67+.27*mt(f*1.04+r)),i-4-55*Ke(f,15.98,25.6))),y=Math.min(x,Math.max(1.48,i*m-1.4));h.scale.y=y,u.position.y=-y}}function mm(n){let e=new hn,t=new hn;return ic(e,n,!1),nc(t,n,!1),{face:e,vest:t}}function gm(n,e){let t=new Map,i=new Ce,r=new Ne;e.traverse(a=>{if(!a.isMesh)return;let o=a.geometry.id+"-"+a.material.id;t.has(o)||t.set(o,[]);let l=t.get(o);if(a.isInstancedMesh)for(let c=0;c<a.count;c++)a.getMatrixAt(c,i),a.getColorAt(c,r),l.push({source:a,offset:i.clone(),tone:r.clone()});else l.push({source:a})});let s=[];for(let a of t.values()){let{source:o}=a[0],l=new xr(o.geometry,o.material,a.length);l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1,l.instanceMatrix.setUsage(Uf),a.forEach(({tone:c},h)=>{c&&l.setColorAt(h,c)}),n.add(l),s.push({mesh:l,rows:a})}return e.visible=!1,()=>{e.updateMatrixWorld(!0);for(let{mesh:a,rows:o}of s){for(let l=0;l<o.length;l++){let{source:c,offset:h}=o[l];a.setMatrixAt(l,h?i.multiplyMatrices(c.matrixWorld,h):c.matrixWorld)}a.instanceMatrix.needsUpdate=!0}}}function vm(n,e,t,i,r,s,a="walk"){let o=Math.sign(e)||1,l=a==="guide",c=a==="plans",h=Me(n,e,0,t),u=Me(h,0,.938,0),d=Me(u,0,.524,.028);d.add(s.face.clone()),u.add(s.vest.clone()),h.scale.setScalar(1.01+.059*mt(i*27));let p=new je(u),f=l?"#e7eb37":c?"#fff5b4":i%4?"#ff791f":"#e3ce30";for(let m of[-1,1]){for(let g of[-1,1])p.block(.13*m,.325,.125*g,.096,.31,.043,f,0,0,.063*m),p.block(.13*m,.3,.151*g,.038,.271,.019,"#f7f5de");p.block(0,.137,.157*m,.345,.051,.041,"#ffeec7"),p.block(0,.075,.159*m,.351,.053,.041,f)}p.build();let v=[-1,1].map(m=>{let g=Me(h,m*.109,.96,0),x=Me(u,m*.211,.415,0),y=Me(g,0,-.418,0),_=Me(x,0,-.303,0),E=[0,i%3?h2:"#394353"];function R(T,P,O,S){let V=new ft(T,r);V.put(cc,0,-O/2,0,P,O,S,E);for(let U of[0,-O])V.put(f2,0,U,0,P,P,S,E);V.build()}R(g,.182,.418,.191),R(y,.157,.429,.169),R(x,.151,.303,.159),R(_,.127,.258,.133);let I=new ft(y,r),C=new ft(_,r);if(I.soft(0,-.449,.061,.159,.133,.295,[3,"#765133"]),I.soft(0,-.511,.061,.161,.037,.302,rs),I.build(),C.ell(0,-.342,0,.082,.182,.105,[3,"#b88851"]),C.build(),l&&m===o){let T=new je(_);T.block(0,-.478,0,.043,.402,.043,Je),Nt(T,0,-.745,0,.392,.052,Vi),Nt(T,0,-.745,0,.298,.065,"#149353"),T.build()}if(c&&m===1){let T=new je(_);T.block(0,-.338,.093,.35,.025,.435,"#635043"),T.block(0,-.321,.09,.323,.012,.401,Vi);for(let P=0;P<5;P++)T.block(0,-.311,-.064+P*.061,.212,.01,.014,"#6d88ad");T.build()}return x.rotation.z=m*.094,{leg:g,arm:x,wrist:_,calf:y,s:m}});return m=>{let g=m*(.48+.069*mt(4*i))+i*1.69,x=m*5.79+i*.86,y=Ke(m,37.18+i%4*.126,38.39+i%4*.091),_=Ke(m,37.98+.085*(i%5)+.011*Math.abs(e),41.52+.134*(i%5)),E=l||c?0:1,I=(E?Math.abs(Hi(g)):0)*(1-y)+y,C=x+Math.max(0,m-38)*4.66,T=m*(1-y)+37.66*y,P=E?pm(Hi(T*(.48+.069*mt(4*i))+i*1.69),.34):(l?-o*.41:o*.86)+mt(g)*.11,O=l?1.83:E?1.29:2.86;h.position.set(e+mt(g)*.836*E*(1-y)-o*O*_,.039+.042*_,t-(t-7.4)*_);let S=E?Hi(37.8*(.48+.069*mt(4*i))+i*1.69):l?-o:o;h.rotation.y=P*(1-y)+(S>=0?fi:-fi)*y,u.position.y=.938+.023*Hi(C*2)*I+.006*mt(g*5),d.rotation.y=.27*mt(g),d.rotation.x=.066+.084*mt(m*1.18+i)+(c?.287:0)*(1-y),u.rotation.y=.102*Hi(C)*I;let V=l?Ke(m,34.76+.18*o,35.81)*(1-y):0;for(let U of v){let W=mt(C)*I*U.s;U.leg.rotation.x=W*.343-.065,U.calf.rotation.x=.075+Math.max(0,Hi(C)*U.s*I)*.396,U.arm.rotation.z=U.s*(.114+(U.s===o?V*(1.97+.39*mt(5*m+i)):0)),U.arm.rotation.x=-W*.297-.086,U.wrist.rotation.x=-.315-.122*W,c&&(U.arm.rotation.x-=(1-y)*.219,U.wrist.rotation.x-=(1-y)*1.1)}}}var mt,Hi,fi,pm,c2,Je,rs,Tr,fm,vn,Jt,Vi,Ed,h2,cc,u2,Ke,lc,f2,Rd=Et(()=>{oc();Ti();rc();br();es();({sin:mt,cos:Hi,PI:fi,atan2:pm,hypot:c2}=Math),Je="#34404a",rs="#212733",Tr="#b2c1c5",fm="#355d76",vn="#e49d22",Jt="#ffbb28",Vi="#fff3d9",Ed="#eb5b20",h2="#25384b",cc=new yt(.5,.5,1,16),u2=n=>Math.min(1,Math.max(0,n)),Ke=(n,e,t)=>{let i=u2((n-e)/(t-e));return i*i*(3-2*i)};lc="#485058";f2=new Ht(.5,10,7)});function _m(n,e,t,i,r,s,a){let o=Me(n,-11,.026,21),l=Me(n),c=Me(l),h=Me(l),u=dm(o,s,Ke,a),d=new ft(o,s),p=Me(o);ht(p,a.rock,[.007,.509,.483,.48],0,-.003,.25,6,3.9,4,3,"#e9d8bd");let f=[[0,.235,.164,.174],[.174,.164,.134,.076],[.25,.134,.101,.082],[.332,.101,.077,.064],[.396,.077,.058,.052]].map(([b,L,G,F])=>[new yt(G*.5,L*.5,F,30),b+.052+F/2]);for(let b=0;b<3;b++){let L=-1.24-b*.39,G=-.43-b*.35;d.soft(L,.023,G,.296,.054,.296,[5,"#292929"],b*.14),f.forEach(([F,j],Y)=>d.put(F,L,j,G,1,1,1,Y%2?"#fff5e0":"#e04e14")),d.cylinder(L,.501,G,.053,.005,"#613c29")}for(let b of[-1,1])d.block(.802,.037,b*.13-.86,.09,.076,1.08,[8,"#ae8050"],.32),d.block(.777,.101,b*.13-.89,.099,.063,.87,[8,"#d7ab72"],.32);let v=Me(o,.712,.012,-.066),m=new ft(v,s);v.rotation.y=-.51,m.soft(0,.026,0,.512,.053,.061,[4,"#e1aa31"]),m.block(0,.026,.031,.474,.026,.002,"#92712c");for(let b of[-1,1])m.soft(.253*b,.026,0,.028,.058,.064,"#222831"),m.block(0,.027+b*.022,.031,.492,.003,.004,"#e6cf91"),m.soft(.168*b,.026,.032,.029,.029,.002,"#35352f"),m.soft(.168*b,.026,.034,.01,.021,.002,"#cedc76");m.soft(0,.026,.031,.074,.039,.006,"#282829"),m.soft(0,.026,.035,.057,.016,.005,"#d2da72"),m.ell(0,.027,.039,.013,.008,.003,"#fffed9"),m.build(),d.soft(-.671,.018,-.179,.053,.039,.331,[8,"#a86836"],.26),d.soft(-.64,.028,-.02,.224,.061,.059,[5,"#646260"],.26);for(let b=0;b<68;b++){let L=1.75*uc(b*323),G=.53*xm(b*63)+.095,F=.006+.009*(1+uc(b*475));Math.abs(L)<.41&&G<.269||d.ell(L,.001,G,F,F*.49,F*.78,b%3?"#a48c6f":"#806749")}d.build();let g=[],x=["#f1e0cf","#fff1e0","#ffe2d3","#ecd9c0","#faf1e9"];for(let b of[-1,1]){let L=Me(o);aa(L,a.rock,b*1.356,.099,.075,1.874,.199,.266,1,"#d7cabe"),g.push({obj:L,start:4.48,dy:-.21,dx:0})}for(let b=0;b<5;b++)for(let L=-7;L<=7-b%2;L++){if(!b&&!L)continue;let G=Me(o),F=(L+b%2*.5)*.303,j=.251+b*.101;aa(G,a.rock,F,j,.078,.297,.093,.149,0,x[(L+7+3*b)%5],.0024);let Y=new ft(G,s);Y.block(F,j-.004,.078,.303,.102,.136,[7,"#c6b29a"]),Y.build(),g.push({obj:G,start:4.58+b*.298+Math.abs(F)*.214,dy:.034,dx:F*.052})}let y=am(n),_=new ft(c,s);_.block(0,-10.51,3,111,1.06,56,"#896248");for(let b of[-1,1]){_.block(b*51.41,-5,-1,8.14,10,38,"#a37f5d"),_.block(0,-5,23.5*b+2.01,111,10,10,"#b68e64"),ht(c,e,[.017,.519,.465,.456],0,.005,b*23.5+2,111,10,12,1,"#ffe1a5");for(let L=-54;L<=54;L+=6)b>0&&L>=-24&&L<=18||(_.block(L,.51,2+b*28.31,.16,1.02,.16,"#4e5558"),_.block(L+2.87,.66,2+b*28.31,5.91,.73,.11,"#385164"));for(let L=-47;L<48;L+=2)_.block(L,-5,b*18.52+2,.28,10,.23,"#785944")}let E=Me(c);eo(E,111,38.59,!0),_.block(0,-.18,31.277,111,.335,3.8,"#efd2a9");for(let b of[-1,1])_.block(56.62*b,-.12,23.93,6.51,.231,13.07,"#d7ad77"),_.block(56.62*b,-.12,-21.5,6.51,.231,8.85,"#d7ad77");let R=Me(c),I=new je(R);I.block(0,-.153,355,1408,.272,644.5,"#c89a64"),I.block(0,-.014,34.4,177,.041,3.6,"#a8b967"),I.block(0,-.012,37.14,172,.037,2.4,"#e29453");for(let b=0;b<9;b++){let L=47+b*6.21;I.block(0,-.01,L,220,.034,1.687,"#cc9f62")}I.build();let C=Me(c),T=new je(C);for(let b of[-16,-1.23])for(let L=0;L<3;L++){let G=L*.22+.18;for(let F=-1;F<2;F++)T.block(b,G,18.72+F*.45,3.28,.215,.44,L===1?"#e09550":"#ffb968");for(let F of[-1,1])T.block(b+F*1.04,G,18.72,.094,.24,1.389,"#714f4e")}for(let b of[20.17,21.95])for(let L=-38;L<=27;L++)T.block(-8+L*.27,.019,b,.159,.02,.71,"#b67c46",.11);for(let b=-5;b<=5;b++){let L=4.8*b;T.cylinder(L,.721,23.86,.084,1.44,"#e96734"),T.cylinder(L,1.429,23.86,.137,.072,"#ffe9b6"),T.cylinder(L,.161,23.86,.42,.313,"#314055")}for(let b=0;b<5;b++){let L=-42+14*b;_.block(L,.41,-24.36,5.3,.81,2.1,"#a8a195");for(let G=0;G<3;G++)_.block(L,1.03,-24.98+.57*G,5.26,.39,.45,"#c7c7ba");for(let G=0;G<3;G++)_.block(L,1.48,-24.98+.57*G,5.26,.39,.45,"#c7c7ba")}for(let b=-1;b<=1;b++){let L=33*b;for(let G=-2;G<=2;G++){let F=L+G*2.7;_.block(F,.129,-17.97,2.53,.207,1.83,[8,"#835937"]);for(let j=0;j<4;j++)_.block(F,.367+.33*j,-17.97,2.5,.319,1.81,[7,"#988e7e"]);for(let j of[-1,1])_.block(F+.76*j,.802,-17.97,.077,1.52,1.86,"#605145")}for(let G of[-26,30.18]){let F=G===-26?-1:1;for(let j=-4;j<=4;j++)if(!(G>0&&L+j*3>=-21&&L+j*3<=21)){_.block(L+j*3,.701,G,2.961,1.311,.066,j%2?"#3f504e":"#334544"),_.block(L+j*3,.98,G+.034*F,2.96,.048,.041,"#d6a461");for(let Y=-1;Y<=1;Y++)_.block(L+j*3+Y*.184,.672,G+.056*F,.115,Y===0?.58:.426,.049,"#e1c79f")}}}for(let b of[-35,-24,-15,4,9,23,29,39]){T.block(b,.583,19.373,1.932,1.164,.42,"#e1d7c7");for(let L=-2;L<=2;L++)T.block(b+.33*L,.543,19.591,.168,1.03,.024,"#bd551d",0,0,-.328)}for(let b=0;b<9;b++){let L=-45+b*11;b>0&&b<5||(_.cylinder(L,3,-23,.093,6,"#35424a"),_.block(L,6,-23,1.751,.66,.242,"#364145"),_.block(L,6,-22.86,1.63,.559,.024,"#fff2cb"))}T.build(),_.build();let P=new ft(h,s);P.block(0,-5.27,2,94.82,10.43,37.22,"#895737"),ht(h,e,[.017,.519,.465,.456],0,-.046,2,94.9,37.16,10,4,"#efbf8d");for(let b=-43;b<=43;b+=5)for(let L=-13;L<=14;L+=6)P.cylinder(b,.012,L,1.08,.14,[7,"#c7c0b9"]),P.cylinder(b,.1,L,.46,.08,"#856955");P.build();let O=Me(l),S=[[-9.21,21.67,0],[-29,21.67,Er],[-27,-21.45,Er],[31,-21.45,0]],V=S.map(([b,L,G])=>hc(O,b,.03,L,s,G,a.rock)),U=Ad(O,!1,s),W=Ad(O,!0,s);W.root.rotation.y=Er;let X=Me(O),$=[],ee=mm(a);function se(b,L,G){for(let F of L){let j=$.length;$.push(vm(X,F,b+.126*uc(j*9),j,s,ee,G))}}se(29.22,[-3.14,3.14],"guide"),se(29.11,[-40,-22,-12.15,10.3,25.9,39.8],"plans"),se(29.36,[-36.9,-28,-19.9,-14.5,-7.7,6.53,12.77,19.77,28.09,36.91]),se(23.86,[-36.7,-13.02,-1.7,15.2,33.26],"plans"),se(23.82,[-43.1,-31.6,-22.72,-17.67,-10.65,-5.99,1.66,6.76,10.43,18.43,26.67,36.48,43.32]);let ue=a.gpu?gm(O,X):null,ie=[Cd(l,15,-9,65,1),Cd(l,-16,11,61,-1)],oe=[],ce=[],pe=[];function me(b,L,G,F,j,Y,q,te,Z,ne){let de=Me(b,L,G,F),he=new je(de),xe="#dab891",ve=ne?12:4;for(let be=0;be<=ve;be++)for(let we of[-1,0,1]){let Le=(be/ve-.5)*(j-1.42);he.block(Le,q*.5,(Y/2-.69)*we,ne?.77:.51,q,.61,"#f4b888")}he.block(0,q-.15,0,j,.3,Y,xe);for(let be of[-1,1]){he.block(0,q-.07,be*Y*.497,j,.19,.3,"#eb903b"),he.block(be*j*.497,q-.07,0,.26,.19,Y,"#eda152");for(let we=-1;we<2;we++)he.block(we*j*.28,q+.014,be*Y*.26,j*.24,.024,Y*.439,"#d4b28e")}if(he.block(0,q/2,-1.47,ne?8:5.7,q,5.3,"#b98974"),!ne){he.block(0,q-.26,Y*.5,.996*j,.24,.14,"#dc9e52");for(let be of[-1,1]){he.block(0,q-.07,be*(Y*.5+.016),j,.12,.19,"#ded6c9"),he.block(be*(j/2-.078),q-.069,0,.182,.13,Y,"#e8e1d3"),he.block(0,q-.44,Y*.5-.41,j,.29,.41,"#b67d54");for(let we=-3;we<=3;we++)he.block(we*3.76,q*.58,be*8.46,.139,q*.84,.14,"#5797a4"),he.block(we*3.76,q-.48,be*8.51,.197,.26,.23,"#ffc556");he.block(0,q-.67,be*8.57,j,.101,.14,"#376885"),he.block(be*7.61,q*.5,0,.235,q,9.47,"#db9966");for(let we=-2;we<=2;we++)he.block(we*5.84,q*.5,be*6.267,.22,q,.21,"#e8bf90")}}he.build(),oe.push({g:de,when:te,last:Z})}let N=Me(n);for(let b=0;b<3;b++)me(N,0,-9.6+b*3.2,0,94.12,35,3.2,12.41+b*1.14,13.63+b*1.14,!0);me(N,0,0,-2.85,93.65,26.2,4.61,15.85,17.63,!0);for(let b of wt){let L=Me(N,b.x,4.61,b.z);for(let j=0;j<b.levels;j++){let Y=17.36+j*.49+.45*Math.abs(2-b.n);me(L,0,j*Ze,0,24,18,Ze,Y,Y+.91,!1);let q=Me(L,0,(j+.5)*Ze,0);Jn(q,r,b.n,0,0,9.06,24,Ze);for(let ne of[-1,1])Jn(q,r,b.n,12.06*ne,0,0,18,Ze,ne*Er/2,0,1,ne===1?.91:.76);Jn(q,r,b.n,0,0,-9.06,24,Ze,Er,0,1,.62);let te=new je(q),Z=b.n===1?"#a14629":"#2a4b64";for(let ne of[-1,1]){for(let he=-8;he<=8;he++)te.block(he*1.5,0,ne*9.144,he%2?.095:.174,Ze,.245,Z);for(let he=-5;he<=5;he++)te.block(12.13*ne,0,he*1.5,.257,Ze,he%2?.094:.155,Z);let de=b.n===1?"#ffb977":"#ffe5b6";te.block(11.88*ne,0,9.215,.39,Ze,.45,de),j%2===0&&(te.block(0,-1.57,ne*9.201,24.49,.21,.43,de),te.block(ne*12.126,-1.57,0,.39,.214,18.4,de)),te.block(0,-1.47,ne*9.086,24,.24,.161,Z),te.block(ne*12.086,-1.47,0,.163,.24,18,Z)}te.build(),ce.push({shell:q,when:25.89+j*.366+(b.n-1)*.201})}let G=Me(L,0,b.levels*Ze,0),F=new je(G);Xl(F,0,b.n),F.build(),pe.push(G)}let D=Me(N),H=new je(D);ht(D,t,[.453,.645,.099,.042],0,2.088,10.36,93.64,4.14,7,1,"#e6e5dc",!0),ht(D,i,[.007,.507,.486,.486],0,.049,15.46,94,10.72,16,2,"#efe3d8"),H.block(0,-.17,15.46,94,.408,10.72,"#b8a185"),H.block(0,4.371,10.427,93.92,.516,.59,"#784a34"),H.block(0,4.151,10.627,93.96,.044,.249,"#ffb04e");for(let b=-46;b<=46;b+=2)H.block(b,2.125,10.476,b%6===0?.35:.105,4.235,.218,b%6===0?"#b38969":"#233747"),b%6!==0&&H.glow(b-.968,3.825,10.417,1.58,.075,.088,"#ffe2a2");for(let b of[-32,0,32]){H.block(b,3.617,11.525,6.83,.227,2.47,"#473930"),H.block(b,3.588,12.761,6.85,.074,.109,"#e6b570");for(let L of[-1,1])H.block(b+L*2.85,1.79,12.51,.148,3.58,.143,"#815533")}H.build();let B=Me(n);Qa(B,t,-1,i,r);let M=B.children.slice(-3),A=B.children.slice(0,-3);function w(b,L,G,F,j,Y,q,te){let Z=L.root,ne=8,de=60.96-ne,he=ri(0,F+q-de),xe=dc(he/ne,Er/2),ve=dc(F+q,de)+ne*uc(xe),be=j-ne*(1-xm(xe))-ri(0,he-Er*ne/2);Z.position.set(G*ve,.025,be),Z.rotation.y=Y+G*xe,Z.visible=be>-48,L.update(b,F+q-te)}return(b,L)=>{var Y,q,te;y(b),E.visible=b>9.43,E.position.y=-9*(1-Ke(b,9.43,10.38)),R.visible=b<10.4;let G=L<.94,F=Ke(b,9.01,12.39),j=Wi(b,40.31,42.51);if(o.visible=b<6.56,o.visible){u(b);for(let{obj:Z,start:ne,dx:de,dy:he}of g){let xe=Ke(b,ne,ne+.254);Z.visible=xe>.002,Z.position.set(de*(1-xe)+(1-(he>0?.96+.04*xe:1))*Z.children[0].position.x,he*(1-xe),0),Z.scale.setScalar(he>0?.96+.04*xe:1)}}if(l.visible=b>=6.56&&b<42.68,l.visible){C.position.y=-1.85*Wi(b,38.44,39.93),c.visible=!0,h.position.y=-9.76*F,h.visible=b<16.2;for(let Z=0;Z<V.length;Z++){let ne=V[Z],de=Z===0||Z===3?1:-1,he=S[Z][0],xe=Z<2?Gi(he,de*3.23,Wi(b,12.6+Z*2.15,24.21+Z*3.32)):he,ve=Z<2?so(b,36.39+Z*.18,9.31,1.15)+so(b,38.93,19,1.16):so(b,34.34+Z*.19,10.6,1.31);w(b,ne,de,de*xe,S[Z][1],S[Z][2],ve,de*he)}for(let Z of[U,W]){let ne=Z===U,de=ne?-1:1,he=ne?4.13:5.09,xe=ne?39.39:43.7,ve=Gi(xe,he,Wi(b,ne?8.8:10.45,ne?18.2:20.81)),be=so(b,ne?35.88:36.12,11.24,.99)+so(b,38.79,18,1.26);w(b,Z,de,ve,26.63,ne?0:Er,be,xe)}$.forEach(Z=>Z(b)),ue==null||ue(),ie.forEach(Z=>Z(b))}if(N.visible=b>12.41&&b<42.52,D.visible=b>26.4,D.position.y=-4.71*(1-Wi(b,26.4,28.28)),N.visible){for(let{g:Z,when:ne,last:de}of oe)Z.visible=b>=ne,Z.scale.y=ri(1e-4,Ke(b,ne,de));for(let{shell:Z,when:ne}of ce)Z.visible=b>=ne,Z.scale.y=ri(.001,Ke(b,ne,ne+.54)),Z.position.y=((q=(Y=Z.userData).rest)!=null?q:Y.rest=Z.position.y)-Ze/2*(1-Z.scale.y);for(let Z=0;Z<3;Z++){let ne=Ke(b,32.13+Z*.44,33.42+Z*.44);pe[Z].visible=ne>0,pe[Z].scale.y=ri(.001,ne)}}if(B.visible=b>=40.31,B.visible){M.forEach(Z=>Z.visible=!N.visible);for(let Z of A)Z.visible=!0,Z.position.y=(te=Z.userData.baseY)!=null?te:Z.position.y,Z.userData.baseY=Z.position.y,Z.position.y-=8*(1-j),Z.scale.y=.25+.75*j;c.visible=b<42.48}if(b>=6.56)return m2(b,L);if(b<6.56){let Z=Wi(b,4.08,6.56),ne=Ke(b,1.04,3.41)*(1-Ke(b,4.26,5.93)),de=Ke(b,0,1.37),he=ri(.955-.122*de-.304*ne+1.31*Z,(.61-.065*de+.16*ne+1.081*Z)/L),xe=.96+.063*de-.755*ne-.276*Z;return{tx:-11+.018*(1-ne),ty:xe,tz:21+Gi(-.271,.065,ne),px:G?.506:.616,py:G?.391:.464,span:he,pitch:-.059+.058*de+.318*ne+.163*Z,yaw:.114+.133*Ke(b,0,2.78)-.163*Ke(b,3.1,4.5)+.208*Z}}}}function m2(n,e){let t=e<.94,i=e>1.92,r=Ke(n,6.56,10.17),s=Wi(n,8.38,13.43),a=Ke(n,13.12,17.63),o=Ke(n,16.9,26.55),l=Ke(n,25.9,31.28),c=Ke(n,31.05,33.91),h=Ke(n,16.12,20.5)*(1-Ke(n,22,26)),u=-.34+.63*r-.48*s+.37*a+.35*o-.8*l-.17*c,d=.063+.143*r+.422*s-.432*a+.15*o-.072*l+.449*c,p=t?.388:i?.454:.439,f=t?.5:.62-.046*s,v=Gi(9.43,12.8,r),m=ym(Gi(ro(ri(v,(t?11.92:13.12)/e)),ro(ri(66,124/e)),s)),g=Gi(m,ri(115,120/e),a),x=Gi(g,ri(106,122/e),o),y=Gi(x,ri(104,121/e),l)-h*(t?65:3)-(t?0:8)*c,_=Gi(-6.977,0,s)+h*(t?-9:0),E=3.29+2.7*Ke(n,17.1,21.6)*(1-Ke(n,31.9,34.4))+.12*r-2.59*s+32.7*a+1.8*o-1.42*l+4.4*c,R=Gi(21.86,1.8,s),I=Wi(n,33.26,36.18),C=Wi(n,38.88,43.98),T=Ke(n,35.65,39.93),P=ri(17.55+3.83*T,(21.21+5.73*T)/e),O=(S,V,U)=>Gi(Gi(S,V,I),U,C);return{tx:_,ty:O(E,2.84-.38*T,29.2),tz:O(R,24.99+T,6.53),yaw:O(u,-.085+.16*T,.284),pitch:O(d,.446-.103*T,.242),span:ym(O(ro(y),ro(P),ro(y+(t?10:5)))),px:O(f,.5,f),py:O(p,t?.377:.404,p),cartoon:!0,close:1-Wi(n,9.87,12.01)+Wi(n,34.2,35.88)*(1-Wi(n,39.27,41.71))}}var uc,xm,Er,ri,dc,ym,ro,Gi,Wi,so,xn,$n,Pd=Et(()=>{md();Ti();rc();oc();br();Ja();Rd();es();({sin:uc,cos:xm,PI:Er,max:ri,min:dc,exp:ym,log:ro}=Math),Gi=(n,e,t)=>n+(e-n)*t,Wi=(n,e,t)=>{let i=dc(1,ri(0,(n-e)/(t-e)));return i*i*i*(10+i*(6*i-15))},so=(n,e,t,i)=>{let r=ri(0,n-e),s=dc(1,r/i);return t*(i*s*s*s*(1-.5*s)+ri(0,r-i))},xn=44,$n=[[0,"\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u0438\u0440\u043F\u0438\u0447","\u0417\u0430\u043A\u043B\u0430\u0434\u043A\u0430","\u0421 \u044D\u0442\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0438\u0441\u0442\u043E\u0440\u0438\u044F \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430."],[6.56,"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430","\u041D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0443 \u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430."],[12.4,"\u0424\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435","\u041F\u043E\u0434 \u0437\u0435\u043C\u043B\u0451\u0439 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0442\u0440\u0438 \u0443\u0440\u043E\u0432\u043D\u044F \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430."],[17.6,"\u041A\u0430\u0440\u043A\u0430\u0441","\u041A\u0430\u0440\u043A\u0430\u0441","\u041D\u0430 \u043E\u0431\u0449\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 12, 16 \u0438 14 \u044D\u0442\u0430\u0436\u0435\u0439."],[26,"\u0424\u0430\u0441\u0430\u0434\u044B","\u0424\u0430\u0441\u0430\u0434\u044B","\u0422\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430, \u0442\u0451\u043C\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B \u0438 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0435 \u0441\u0442\u0435\u043A\u043B\u043E."],[32.6,"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","\u041A\u0440\u044B\u0448\u0438","\u041D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445 \u0433\u043E\u0442\u043E\u0432\u044B \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0434\u043B\u044F \u0444\u0443\u0442\u0431\u043E\u043B\u0430, \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B\u0430 \u0438 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B\u0430."],[35,"\u0412\u044B\u0435\u0437\u0434 \u0442\u0435\u0445\u043D\u0438\u043A\u0438","\u0412\u044B\u0435\u0437\u0434","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u0438 \u043E\u0441\u0432\u043E\u0431\u043E\u0436\u0434\u0430\u044E\u0442 \u0434\u0432\u043E\u0440 \u0434\u043B\u044F \u0434\u0435\u0442\u0441\u043A\u0438\u0445 \u043F\u043B\u043E\u0449\u0430\u0434\u043E\u043A \u0438 \u0441\u0430\u0434\u0430."],[41.45,"Riva Park","\u041A\u0432\u0430\u0440\u0442\u0430\u043B","\u0422\u0440\u0438 \u0434\u043E\u043C\u0430, 168 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0438 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u0431\u0443\u043B\u044C\u0432\u0430\u0440 \u043F\u0435\u0440\u0435\u0434 \u0434\u043E\u043C\u0430\u043C\u0438."]]});function pc(n){var I;if(typeof document.createElement!="function")return;let e=document.createElement("video"),t=n.el.clientWidth<n.el.clientHeight,i=t?"avc1.64002A":"avc1.640032";if(!((I=e.canPlayType)!=null&&I.call(e,'video/mp4; codecs="'+i+'"')))return;let r=t?"tall":"land";e.className="siteMovie "+r,e.muted=!0,e.defaultMuted=!0,e.playsInline=!0,e.preload="auto",e.disablePictureInPicture=!0,e.setAttribute("muted",""),e.setAttribute("playsinline",""),e.setAttribute("aria-label","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park \u0432 3D");let s="riva-"+r+".mp4?v=12",a=!0,o,l=n.time,c,h,u=!1,d=!1,p,f=()=>{clearTimeout(o),o=setTimeout(y,u?12e3:6500)},v=()=>{if(!(!a||u||n.inspecting)){if(d&&!e.seeking){if(Math.abs(e.currentTime-l)>.32)return c?y():E();d=!1}d||(clearTimeout(o),clearTimeout(p),n.renderer.domElement.hidden=!0,e.hidden=!1,n.draw())}},m=()=>{if(!a||n.paused||n.inspecting||document.hidden||u)return;let C=e.play();C==null||C.catch(T=>{a&&T.name!=="AbortError"&&y()})};function g(){document.hidden?(clearTimeout(o),e.pause()):n.paused||(e.readyState<2&&f(),m())}document.addEventListener("visibilitychange",g);function x(){document.removeEventListener("visibilitychange",g),a=!1,clearTimeout(o),clearTimeout(p),h==null||h.abort(),e.onended=e.onerror=e.onloadedmetadata=e.onloadeddata=e.onwaiting=e.onplaying=e.onseeked=null,e.pause(),e.removeAttribute("src"),e.load(),e.remove(),c&&URL.revokeObjectURL(c),n.renderer.domElement.hidden=!1}function y(){a&&(x(),n.clip=null,n.reference=0,n.draw())}function _(){!a||!d||!n.layout||n.inspecting||n.el.querySelector(".siteMovie")!==e||(n.layout(1),n.renderer.render(n.world,n.camera,!1),e.hidden=!0,n.renderer.domElement.hidden=!1)}async function E(){if(!(u||!a)){u=d=!0,e.pause(),f(),clearTimeout(p),p=setTimeout(_,160);try{h=new AbortController;let C=await fetch(s,{signal:h.signal,cache:"force-cache"});if(!C.ok)throw Error("Film unavailable");let T=await C.blob();if(!a)return;c=URL.createObjectURL(T.slice(0,T.size,"video/mp4")),e.src=c,e.load()}catch{y()}}}function R(C,T){if(l=C,n.events.frame(C),T&&e.pause(),e.readyState===0){C===0&&!T&&m(),n.inspecting||f();return}if(u){clearTimeout(p),p=setTimeout(_,100);return}if(Math.abs(e.currentTime-C)>.016){d=!0;let P=e.seekable;if(!c&&P&&(!P.length||C>P.end(P.length-1)+.01)||(e.currentTime=C,!c&&!e.seeking&&Math.abs(e.currentTime-C)>.32))return E();f()}T||m(),e.readyState<2&&f()}return e.onloadedmetadata=()=>{!a||u&&!c||(u=!1,d=!1,R(l,n.paused))},e.onplaying=v,e.onwaiting=()=>{!document.hidden&&!n.paused&&!n.inspecting&&f()},e.onseeked=v,e.onloadeddata=v,e.onerror=y,e.onended=()=>{a&&!n.paused&&n.events.finish()},(l<6.56||l>=35&&l<39)&&(e.poster=""+(l>=35?"exit-":"mason-")+r+".webp?v=12"),e.src=s,n.renderer.domElement.hidden=!0,n.el.append(e),!document.hidden&&!n.inspecting&&(f(),l?e.load():m()),{destroy:x,seek:R,portrait:t,inspect(C){C&&(e.pause(),clearTimeout(o),clearTimeout(p)),e.hidden=C,n.renderer.domElement.hidden=!C},frame(){a&&(!u&&!d&&!e.seeking&&e.readyState>=2&&(n.time=e.currentTime,n.events.frame(n.time)),!n.paused&&!e.ended&&n.draw())}}}var Sm=Et(()=>{});function Pm(n,e){var c;let t=n.attributes.position.array,i=(c=n.index)==null?void 0:c.array,r=it,s=0,a=it,o=0;for(let h=0,u=0;h<t.length;h+=3,u++){let d=t[h],p=t[h+1],f=t[h+2],v=Ar[u]=(e[0]*d+e[4]*p+e[8]*f+e[12]+1)*it*.5,m=Cr[u]=(e[1]*d+e[5]*p+e[9]*f+e[13]+1)*it*.5;fc[u]=e[2]*d+e[6]*p+e[10]*f+e[14],r=mi(r,v),s=gi(s,v),a=mi(a,m),o=gi(o,m)}if(r>=it||s<0||a>=it||o<0||o-a<.4||s-r<.4)return;let l=i?i.length:t.length/3;for(let h=0;h<l;h+=3){let u=i?i[h]:h,d=i?i[h+1]:h+1,p=i?i[h+2]:h+2,f=Ar[u],v=Cr[u],m=Ar[d]-f,g=Cr[d]-v,x=Ar[p]-f,y=Cr[p]-v,_=m*y-g*x;if(_<.06)continue;let E=gi(0,Rm(mi(f,Ar[d],Ar[p]))),R=mi(it-1,Cm(gi(f,Ar[d],Ar[p]))),I=gi(0,Rm(mi(v,Cr[d],Cr[p]))),C=mi(it-1,Cm(gi(v,Cr[d],Cr[p]))),T=y/_,P=-g/_,O=fc[u],S=fc[d]-O,V=fc[p]-O;for(let U=I;U<=C;U++){let W=((E-f)*y-(U-v)*x)/_,X=((U-v)*m-(E-f)*g)/_;for(let $=U*it+E,ee=U*it+R;$<=ee;$++,W+=T,X+=P)if(W>=0&&X>=0&&W+X<=1){let se=O+W*S+X*V;se<Rr[$]&&(Rr[$]=se)}}}}function M2(n,e,t){let{tx:i,ty:r,tz:s}=e.userData.look;ji.left=ji.bottom=-t,ji.right=ji.top=t,ji.near=.01,ji.far=4*t,ji.position.set(i+1.31*t,r+(e.userData.focus===1?.64:1.26)*t,s+(e.userData.focus===1?1.14:.57)*t),ji.lookAt(i,r,s),ji.updateProjectionMatrix(),ji.updateMatrixWorld(!0),mc.multiplyMatrices(ji.projectionMatrix,ji.matrixWorldInverse),Rr.fill(1/0),n.traverseVisible(a=>{if(!a.isMesh||!a.castShadow||a.material.transparent)return;let o=a.geometry;if(a.isInstancedMesh)for(let l=0;l<a.count;l++){a.getMatrixAt(l,Em),Am.multiplyMatrices(a.matrixWorld,Em);let c=Tm.multiplyMatrices(mc,Am).elements,h=o;if(o.attributes.position.count>90){let u=(la(c[0])+la(c[4])+la(c[8])+la(c[1])+la(c[5])+la(c[9]))*it;if(u<1)continue;u<35&&o.type==="RoundedBoxGeometry"?h=_2:u<40&&o.type==="CylinderGeometry"&&(h=b2)}Pm(h,c)}else Pm(o,Tm.multiplyMatrices(mc,a.matrixWorld).elements)})}function Lm(n,e,t,i){var P;let{w:r,h:s,pixels:a,depth:o}=t,{focus:l,look:c}=e.userData;if(!c)return;let h=!!c.cartoon,u=t.exporting?h?1472:1920:t.moving?846:1450;it!==u&&(it=u,Rr=new Float32Array(it*it));let d=l===1?gi(.69,c.span*.78):86+(mi(86,gi(12,c.span*1.14))-86)*((P=c.close)!=null?P:0);M2(n,e,d);let p=x2.multiplyMatrices(mc,y2.copy(i).invert()).elements,f=2/r,v=2/s,m=p[0]*f*it*.5,g=p[1]*f*it*.5,x=p[2]*f,y=p[8]*it*.5,_=p[9]*it*.5,E=p[10],R=2.18/it,I=449.95*s/c.span,C=l===1?3:2,T=C*r;for(let O=0,S=0;O<s;O++){let V=1-O*v,U=(1-p[0]+p[4]*V+p[12])*it*.5,W=(1-p[1]+p[5]*V+p[13])*it*.5,X=-p[2]+p[6]*V+p[14]-R;for(let $=0;$<r;$++,S++,U+=m,W+=g,X+=x){let ee=a[S];if(!ee)continue;let se=o[S],ue=U+se*y,ie=W+se*_,oe=X+se*E,ce=0;if(ue>0&&ue<it-1&&ie>0&&ie<it-1){let B=ue|0,M=ie|0,A=B+it*M,w=ue-B,b=ie-M;ce=((Rr[A]<oe?1-w:0)+(Rr[A+1]<oe?w:0))*(1-b)+((Rr[A+it]<oe?1-w:0)+(Rr[A+it+1]<oe?w:0))*b}let pe=0;if($>=C&&$<r-C&&O>=C&&O<s-C){let B=(se-o[S-C])*I,M=(se-o[S+C])*I,A=(se-o[S-T])*I,w=(se-o[S+T])*I;B>2&&B<45&&B+M>2&&(pe+=.057),M>2&&M<45&&M+B>2&&(pe+=.057),w>2&&w<45&&w+A>2&&(pe+=.057),A>2&&A<45&&A+w>2&&(pe+=.057)}if(h){let B=r>1700?2:1,M=r*B,A=$>=B&&$<r-B&&O>=B&&O<s-B?mi(o[S-B],o[S+B],o[S-M],o[S+M]):se,w=mi(1,gi(0,((se-A)*I-4.9)*.081)),b=pe*.87+ce*.24,L=c.close*.06*mi(1,gi(0,(se+.41)*16))+(1-c.close)*mi(.65,gi(0,((se+.42236)*449.95-21)*.012)),G=1-w*.37,F=ee&255,j=ee>>8&255,Y=ee>>16&255,q=F*.28+j*.54+Y*.18,te=(F*1.075-q*.075)*(1-b)*G+4+5*ce,Z=(j*1.063-q*.063)*(1-b*.945)*G+6+9*ce,ne=(Y*1.02-q*.02)*(1-b*.687)*G+12+18*ce+10*w;a[S]=4278190080|mi(255,gi(0,te+(185-te)*L))|mi(255,gi(0,Z+(212-Z)*L))<<8|mi(255,gi(0,ne+(225-ne)*L))<<16;continue}let me=1-pe,N=(ee&255)*(me*.998-ce*(l===1?.17:.37)),D=(ee>>8&255)*(me*.98-ce*(l===1?.145:.32)),H=(ee>>16&255)*(me*.957-ce*(l===1?.105:.26));a[S]=4278190080|N+1|D+2<<8|H+6<<16}}}var mc,x2,y2,Tm,Em,Am,ji,Ar,Cr,fc,la,mi,gi,Cm,Rm,_2,b2,Rr,it,Im=Et(()=>{Ti();mc=new Ce,x2=new Ce,y2=new Ce,Tm=new Ce,Em=new Ce,Am=new Ce,ji=new vr,Ar=new Float32Array(64e3),Cr=new Float32Array(64e3),fc=new Float32Array(64e3),{abs:la,min:mi,max:gi,floor:Cm,ceil:Rm}=Math,_2=new xt,b2=new yt(.5,.5,1,7),it=0});function Om(n,e){if(!n||e<=0||n.w<8||n.h<8)return n;if(!n.low){let t=n.w>>1,i=n.h>>1,r=new Uint32Array(t*i),s=n.p;for(let a=0;a<i;a++)for(let o=0;o<t;o++){let l=2*(o+a*n.w);r[a*t+o]=Mc(Mc(s[l],s[l+1]),Mc(s[l+n.w],s[l+n.w+1]))}n.low={w:t,h:i,p:r}}return Om(n.low,e-1)}function ss(n){let e=n==null?void 0:n.image;if(!e||!e.width||!e.height)return;if(gc.has(e))return gc.get(e);if(n.isDataTexture){let a={w:e.width,h:e.height,p:new Uint32Array(e.data.buffer)};return gc.set(e,a),a}let t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,s={w:t.width,h:t.height,p:new Uint32Array(r.buffer)};return gc.set(e,s),s}function A2(n,e){let t=(.045-n[2])/(e[2]-n[2]);return n.map((i,r)=>i+(e[r]-i)*t)}function C2(n,e,t){let i=e|0,r=t|0,s=e-i,a=t-r,o=i+r*n.w,l=n.p[o],c=n.p[o+1],h=n.p[o+n.w],u=n.p[o+n.w+1],d=(l&255)+((c&255)-(l&255))*s,p=(h&255)+((u&255)-(h&255))*s;return d+(p-d)*a}function kd(n,e,t){return(n&16711935)*(256-t)+(e&16711935)*t>>>8&16711935|(n&65280)*(256-t)+(e&65280)*t>>>8&65280}function Od(n,e,t){let i=e|0,r=t|0,s=(e-i)*256|0,a=(t-r)*256|0,o=i+r*n.w,l=kd(n.p[o],n.p[o+1],s),c=kd(n.p[o+n.w],n.p[o+n.w+1],s);return kd(l,c,a)}function R2(n,e,t){let{w:i,h:r,pixels:s,depth:a}=t,o=e.isOrthographicCamera,l=n.material.uniforms,c=ss(l.lightMapRiva.value),h=ss(l.finishMap.value),u=ss(l.fabricMap.value),d=ss(l.artMap.value),p=ss(l.landscapeMap.value),f=n.geometry.attributes,v=f.position.array,m=f.uv.array,g=f.atlas.array,x=f.kind.array,y=f.tint.array,_=km.multiplyMatrices(e.matrixWorldInverse,n.matrixWorld).elements,E=e.projectionMatrix.elements[0]*i/2,R=e.projectionMatrix.elements[5]*r/2,I=(1+e.projectionMatrix.elements[12])*i*.5,C=(1-e.projectionMatrix.elements[13])*r*.5,T=e.matrixWorld.elements,P=Array.from({length:4},()=>new Float64Array(7)),O=-I/E,S=(i-I)/E,V=-(r-C)/R,U=C/R;for(let W=0;W<v.length/3;W+=4){let X=P,$=0,ee=15;for(let H=W;H<W+4;H++){let B=v[H*3],M=v[H*3+1],A=v[H*3+2],w=_[0]*B+_[4]*M+_[8]*A+_[12],b=_[1]*B+_[5]*M+_[9]*A+_[13],L=-(_[2]*B+_[6]*M+_[10]*A+_[14]);L>.045&&$++;let G=o?1:L;ee&=(w<O*G?1:0)|(w>S*G?2:0)|(b<V*G?4:0)|(b>U*G?8:0);let F=X[H-W];F[0]=w,F[1]=b,F[2]=L,F[3]=m[2*H],F[4]=m[2*H+1],F[5]=g[2*H],F[6]=g[2*H+1]}if(!$||ee)continue;if($<4){let H=[];for(let B=0;B<4;B++){let M=X[B],A=X[(B+1)%4];M[2]>.045&&H.push(M),M[2]>.045!=A[2]>.045&&H.push(A2(M,A))}X=H}for(let H of X){let B=o?1:1/H[2];H[0]=I+H[0]*E*B,H[1]=C-H[1]*R*B,H[2]=o?H[2]:-B,H[3]*=B,H[4]*=B,H[5]*=B,H[6]*=B}let se=x[W],ue=se>=14?se-14:se>=10?se-10:se-1,ie=ue%2,oe=ue>>1,ce=se>=10&&se<14,pe=se>=14?d:ce?u:h,me=y[W*3],N=y[W*3+1],D=y[W*3+2];for(let H=2;H<X.length;H++){let B=X[0],M=X[H-1],A=X[H],w=B[0],b=B[1],L=M[0]-w,G=M[1]-b,F=A[0]-w,j=A[1]-b,Y=L*j-F*G;if(Math.abs(Y)<.01)continue;let q=Math.max(0,Math.ceil(Math.min(w,M[0],A[0]))),te=Math.min(i-1,Math.floor(Math.max(w,M[0],A[0]))),Z=Math.max(0,Math.ceil(Math.min(b,M[1],A[1]))),ne=Math.min(r-1,Math.floor(Math.max(b,M[1],A[1])));if(q>te||Z>ne)continue;let de=j/Y,he=-G/Y;for(let xe=Z;xe<=ne;xe++){let ve=((q-w)*j-(xe-b)*F)/Y,be=((xe-b)*L-(q-w)*G)/Y;for(let we=q,Le=xe*i+q;we<=te;we++,ve+=de,be+=he,Le++){let ye=1-ve-be;if(ve<-1e-5||be<-1e-5||ye<-1e-5)continue;let ke=ye*B[2]+ve*M[2]+be*A[2];if(ke>=a[Le])continue;if(a[Le]=ke,se===6){if(!p){s[Le]=4293581510;continue}let $i=(we-I)/E,Qi=(C-xe)/R,li=T[0]*$i+T[4]*Qi-T[8],en=T[1]*$i+T[5]*Qi-T[9],tn=T[2]*$i+T[6]*Qi-T[10],Po=Math.max(.007,Math.min(.993,.5-Math.atan2(li,Math.max(tn,1e-4))*.302+l.offsetRiva.value)),Lo=Math.max(.007,Math.min(.993,l.horizon.value-Math.atan2(en,Math.sqrt(li*li+tn*tn))*.617)),nn=Od(p,p.w*Po-.5,p.h*(Lo+l.park.value)*.5-.5);s[Le]=as((nn&255)*.91+22,(nn>>8&255)*.91+22,(nn>>16&255)*.91+20);continue}if(se===5){s[Le]=as(me*255,N*255,D*255);continue}let Xe=o?1:-1/ke,jt=.9,Xt=.84,bt=.78;if(c){let $i=(ye*B[5]+ve*M[5]+be*A[5])*Xe*c.w-.5,Qi=(ye*B[6]+ve*M[6]+be*A[6])*Xe*c.h-.5,li=c.p[Math.round(Qi)*c.w+Math.round($i)],en=C2(c,$i,Qi);jt=en/128,Xt=Math.max(0,en+(li>>8&255)-(li&255))/128,bt=Math.max(0,en+(li>>16&255)-(li&255))/128}let qt=255,_i=255,J=255;if((se>=1&&se<=4||se>=10)&&pe){let $i=(ye*B[3]+ve*M[3]+be*A[3])*Xe,Qi=(ye*B[4]+ve*M[4]+be*A[4])*Xe,li=(ie+.009+.982*(1-Math.abs($i%2-1)))*.5,en=(oe+.009+.982*(1-Math.abs(Qi%2-1)))*.5,tn=t.moving?pe.p[Math.floor(en*pe.h)*pe.w+Math.floor(li*pe.w)]:Od(pe,pe.w*li-.5,pe.h*en-.5);qt=tn&255,_i=tn>>8&255,J=tn>>16&255,ce&&(qt*=1.11,_i*=1.14,J*=1.2)}let $t=qt*me*jt,Ii=_i*N*Xt,st=J*D*bt;$t>223&&($t=223+($t-223)/(1+($t-223)*.026)),Ii>223&&(Ii=223+(Ii-223)/(1+(Ii-223)*.026)),st>223&&(st=223+(st-223)/(1+(st-223)*.026));let vs=se===7?(we*331^xe*77)%12-5:0;s[Le]=as(Math.max(0,$t+vs),Math.max(0,Ii+vs),Math.max(0,st+vs))}}}}}var gc,w2,S2,T2,Dm,Dd,km,Um,Ud,co,E2,yn,vc,xc,yc,ho,_c,Nd,Nm,bc,as,Mc,wc,Fm=Et(()=>{Im();Ti();gc=new WeakMap,w2=new xt,S2=new yt(.5,.5,1,10),T2=new Ht(.5,9,6),Dm=new Ce,Dd=new Ce,km=new Ce,Um=new Ce,Ud=new Fe,co=new Ne,E2=new z(-.69,1.35,.82).normalize(),yn=new z,vc=new Float32Array(64e3),xc=new Float32Array(64e3),yc=new Float32Array(64e3),ho=new Float32Array(64e3),_c=new Float32Array(64e3),Nd=new z(1.31,1.26,.57).normalize(),Nm=new z,bc=new z;as=(n,e,t)=>4278190080|Math.min(255,n)|Math.min(255,e)<<8|Math.min(255,t)<<16,Mc=(n,e)=>4278190080|(n&16711422)+(e&16711422)>>1,wc=class{constructor(e){this.domElement=e,this.ctx=e.getContext("2d"),this.ratio=1}setPixelRatio(e){this.ratio=e}setSize(e,t){this.width=e,this.height=t,this.domElement.style.width=e+"px",this.domElement.style.height=t+"px"}render(e,t,i=!1){var c;this.moving=i,this.movieStyle=!!t.userData.movie&&!!((c=t.userData.look)!=null&&c.cartoon),this.movie=!!t.userData.movie||!i&&!!t.userData.detailed,this.movie&&(Nd.set(1.31,t.userData.focus===1?.64:1.26,t.userData.focus===1?1.14:.57).normalize(),bc.setFromMatrixColumn(t.matrixWorld,2),Nm.copy(bc).add(Nd).normalize());let r=this.movie?i?1280:2850:t.isPerspectiveCamera?i?860:2112:i?1120:2100,s=this.exporting?1:Math.min(this.ratio,r/Math.max(this.width,this.height)),a=Math.round(this.width*s),o=Math.round(this.height*s);(a!==this.w||o!==this.h)&&(this.domElement.width=this.w=a,this.domElement.height=this.h=o,this.im=this.ctx.createImageData(a,o),this.pixels=new Uint32Array(this.im.data.buffer),this.depth=new Float32Array(a*o)),this.pixels.fill(0),this.depth.fill(1/0),Dd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),e.updateMatrixWorld(!0);let l;e.traverseVisible(h=>{if(h.isMesh){if(h.userData.inside){R2(h,t,this);return}if(h.userData.panorama){this.panorama(ss(h.material.map),t);return}if(h.material.transparent){l=h;return}if(h.isInstancedMesh){let u=h.geometry;!h.userData.detail&&u.type==="CylinderGeometry"&&(u=S2),!h.userData.detail&&u.type==="SphereGeometry"&&(u=T2),!h.userData.detail&&(u.type==="RoundedBoxGeometry"||u.attributes.position.count>200)&&(u=w2);for(let d=0;d<h.count;d++)h.getMatrixAt(d,Dm),h.getColorAt(d,co),Um.multiplyMatrices(h.matrixWorld,Dm),this.mesh(u,Um,co,h.material)}else this.mesh(h.geometry,h.matrixWorld,h.material.color,h.material)}}),l&&this.mesh(l.geometry,l.matrixWorld,l.material.color,l.material),this.movie&&Lm(e,t,this,Dd),this.exporting||this.ctx.putImageData(this.im,0,0)}mesh(e,t,i,r){var S,V;let s=e.attributes.position.array,a=e.attributes.normal.array,o=(S=e.index)==null?void 0:S.array,l=this.w,c=this.h,h=this.pixels,u=this.depth,d=km.multiplyMatrices(Dd,t).elements;if(this.movie&&(s.length>120||this.movieStyle)){e.boundingBox||e.computeBoundingBox();let{min:U,max:W}=e.boundingBox,X=W.x+U.x,$=W.y+U.y,ee=W.z+U.z,se=W.x-U.x,ue=W.y-U.y,ie=W.z-U.z,oe=Math.abs(d[0])*se+Math.abs(d[4])*ue+Math.abs(d[8])*ie,ce=Math.abs(d[1])*se+Math.abs(d[5])*ue+Math.abs(d[9])*ie;if(Math.abs(d[0]*X+d[4]*$+d[8]*ee+2*d[12])>2+oe||Math.abs(d[1]*X+d[5]*$+d[9]*ee+2*d[13])>2+ce||(this.moving||this.movieStyle)&&oe*l<1.6&&ce*c<1.6)return}let p=r.transparent,f=ss(r.map),v=(V=e.attributes.uv)==null?void 0:V.array;Ud.getNormalMatrix(t);let m=255*Ye.fromWorkingColorSpace(co.copy(i),At).r,g=255*co.g,x=255*co.b,y=this.movie&&!r.transparent,_=r.userData.finish,E=y&&!r.isMeshBasicMaterial,R=_===4||_===2||_===5||_===-2,I=l,C=0,T=c,P=0;for(let U=0,W=0;U<s.length;U+=3,W++){let X=s[U],$=s[U+1],ee=s[U+2],se=(d[0]*X+d[4]*$+d[8]*ee+d[12]+1)*l*.5,ue=(1-d[1]*X-d[5]*$-d[9]*ee-d[13])*c*.5;if(vc[W]=se,xc[W]=ue,yc[W]=d[2]*X+d[6]*$+d[10]*ee+d[14],E){yn.fromArray(a,U).applyNormalMatrix(Ud),r.side===ui&&yn.dot(bc)<0&&yn.negate();let ie=Math.max(0,yn.dot(Nd)),oe=Math.max(0,yn.dot(Nm)),ce=1-Math.max(0,yn.dot(bc));ho[W]=_===11?.983+.046*yn.y+.198*ie+.054*ce*ce:.626+.166*yn.y+.504*ie+.081*ce*ce;let pe=oe*oe,me=pe*pe,N=me*me;if(this.movieStyle){let D=.771+.082*yn.y+.344*ie+.105*ce*ce,H=ie>.64?1.204:ie>.16?1.041:.808;ho[W]=.69*D+.31*H}_c[W]=_===11?N*N*3:R?N*N*N*68+ce*ce*16:N*8}se<I&&(I=se),se>C&&(C=se),ue<T&&(T=ue),ue>P&&(P=ue)}if(I>=l||C<0||T>=c||P<0)return;let O=o?o.length:s.length/3;for(let U=0;U<O;U+=3){let W=o?o[U]:U,X=o?o[U+1]:U+1,$=o?o[U+2]:U+2,ee=vc[W],se=xc[W],ue=vc[X],ie=xc[X],oe=vc[$],ce=xc[$],pe=ue-ee,me=ie-se,N=oe-ee,D=ce-se,H=pe*D-me*N;if(Math.abs(H)<.017||y&&H>0&&r.side!==ui)continue;let B=Math.max(0,Math.ceil(Math.min(ee,ue,oe))),M=Math.min(l-1,Math.floor(Math.max(ee,ue,oe))),A=Math.max(0,Math.ceil(Math.min(se,ie,ce))),w=Math.min(c-1,Math.floor(Math.max(se,ie,ce))),b=r.isMeshBasicMaterial?1:.69+.36*Math.max(0,yn.fromArray(a,W*3).applyNormalMatrix(Ud).dot(E2))+.085*yn.y,L=as(b*m,b*g,b*x*.97),G=f;if(f&&y){let be=v[X*2]-v[W*2],we=v[X*2+1]-v[W*2+1],Le=v[$*2]-v[W*2],ye=v[$*2+1]-v[W*2+1],ke=Math.abs((be*ye-we*Le)/H)*f.w*f.h;ke>2.7&&(G=Om(f,Math.min(6,Math.round(.5*Math.log2(ke)))))}let F=E?ho[W]:1,j=ho[X]-F,Y=ho[$]-F,q=_c[W],te=_c[X]-q,Z=_c[$]-q,ne=D/H,de=-me/H,he=yc[W],xe=yc[X]-he,ve=yc[$]-he;for(let be=A;be<=w;be++){let we=((B-ee)*D-(be-se)*N)/H,Le=((be-se)*pe-(B-ee)*me)/H,ye=be*l+B;for(let ke=B;ke<=M;ke++,we+=ne,Le+=de,ye++){if(we<-1e-5||Le<-1e-5||we+Le>1.00001)continue;let Xe=he+we*xe+Le*ve;if(!(Xe>=u[ye])){if(y){let jt=E?F+j*we+Y*Le:1,Xt=E?q+te*we+Z*Le:0;if(G){let bt=(v[W*2]*(1-we-Le)+v[X*2]*we+v[$*2]*Le)*G.w,qt=(1-v[W*2+1]*(1-we-Le)-v[X*2+1]*we-v[$*2+1]*Le)*G.h,_i=Math.min(G.w-2,Math.max(0,bt)),J=Math.min(G.h-2,Math.max(0,qt)),$t=Od(G,_i,J),Ii=jt/255;h[ye]=as(($t&255)*m*Ii+Xt,($t>>8&255)*g*Ii+Xt,($t>>16&255)*x*Ii+Xt)}else h[ye]=as(jt*m+Xt,jt*g+Xt,jt*x+Xt)}else if(f){let jt=(v[W*2]*(1-we-Le)+v[X*2]*we+v[$*2]*Le)*f.w,Xt=(1-v[W*2+1]*(1-we-Le)-v[X*2+1]*we-v[$*2+1]*Le)*f.h,bt=f.p[Math.min(f.h-1,Math.max(0,Math.floor(Xt)))*f.w+Math.min(f.w-1,Math.max(0,Math.floor(jt)))];h[ye]=as((bt&255)*m/255,(bt>>8&255)*g/255,(bt>>16&255)*x/255)}else if(p)if(H<0)h[ye]=Mc(L,h[ye]);else continue;else h[ye]=L;u[ye]=Xe}}}}}panorama(e,t){if(!e)return;let i=this.pixels,r=this.w,s=this.h,a=2*Math.tan(t.fov*Math.PI/360)/s,o=t.matrixWorld.elements;for(let l=0;l<s;l++){let c=(s/2-l)*a,h=o[4]*c-o[8]-r/2*a*o[0],u=o[5]*c-o[9]-r/2*a*o[1],d=o[6]*c-o[10]-r/2*a*o[2];for(let p=0,f=l*r;p<r;p++,f++,h+=o[0]*a,u+=o[1]*a,d+=o[2]*a){let v=Math.floor((.5+Math.atan2(h,-d)/(2*Math.PI))*e.w)%e.w,m=Math.min(e.h-1,Math.floor((.5-Math.atan2(u,Math.sqrt(h*h+d*d))/Math.PI)*e.h));i[f]=e.p[m*e.w+v]}}}}});function L2(n){let e=39;for(;;e-=2){let t=0,i=0,r=0;for(let a of n){let o=l=>Math.max(1,Math.ceil(l*e*a.res-1e-5));a.w=o(Math.max(Sc(a.p[0],a.p[1]),Sc(a.p[3],a.p[2]))),a.h=o(Math.max(Sc(a.p[0],a.p[3]),Sc(a.p[1],a.p[2])))}let s=n.slice().sort((a,o)=>o.h-a.h||o.w-a.w);for(let a of s)t+a.w+2>1536&&(i+=r,t=r=0),a.x=t+1,a.y=i+1,t+=a.w+2,r=Math.max(r,a.h+2);if(i+r<=1536)break}}function zm(n){let e=[],t=[],i=[],r=[],s=n.w,a=n.d,o=n.rooms===1?3.25:3.75,l=n.rooms===3?2:1,c=o*l,h=(c+s)/2,u=s-c,d="#eeeae2",p="#ede5d3",f="#292523",v="walnut",m="stone",g="#bf9354",x="#1e1c1b",y="#fffcf6",_="marble",E="glow",R={walnut:[1,"#eeeae8"],oak:[2,"#e4dace"],stone:[3,"#f1ece6"],marble:[4,"#fffdf9"],glow:[5,"#fff0c1"],light:[5,"#fff9e6"],rug:[7,"#c7b499"],linen:[7,p],taupe:[7,"#a58468"],metal:[8,g],mirror:[9,"#929894"]},I="hall";function C(M,A,w=1){let[b,L]=R[A]||[0,A],G=parseInt(L.slice(1),16);e.push({p:M,kind:b,mat:A,zone:I,color:[G>>16,G>>8&255,G&255],res:b===5?0:w})}function T(M,A,w,b,L,G,F,j=1,Y=0){let q=(te,Z,ne)=>[M+b*te*.5*Xi(Y)+G*ne*.5*Lt(Y),A+L*Z*.5,w+G*ne*.5*Xi(Y)-b*te*.5*Lt(Y)];for(let te of[-1,1])C([q(-te,-1,te),q(te,-1,te),q(te,1,te),q(-te,1,te)],F,j),C([q(te,-1,te),q(te,-1,-te),q(te,1,-te),q(te,1,te)],F,j),C([q(-1,te,te),q(1,te,te),q(1,te,-te),q(-1,te,-te)],F,j)}function P(M,A,w,b){r.push([M-w*.5,A-b*.5,M+w*.5,A+b*.5])}function O(M,A,w,b,L,G,F,j=1){T(M,A,w,b,L,G,F,j),A+L*.5>.19&&A-L*.5<1.73&&P(M,w,b,G)}function S(M,A,w,b,L=.2){i.push([M,A,w,b,L])}function V(M,A,w,b,L=18,G=1,F=0,j=.4){let Y=te=>Math.sign(te)*Math.abs(te)**G,q=(te,Z)=>{let[ne,de,he=de,xe=0]=te,ve=os*2*Z/L,be=de*Y(Xi(ve)),we=he*Y(Lt(ve))+xe;return[M+be*Xi(F)+we*Lt(F),ne,A+we*Xi(F)-be*Lt(F)]};for(let te=0;te<L;te++)for(let Z=1;Z<w.length;Z++){let ne=w[Z-1],de=w[Z];C([q(ne,te+1),q(ne,te),q(de,te),q(de,te+1)],b,j)}}function U(M,A,w,b,L,G,F=18,j=.35){V(M,w,[[A-L/2,0],[A-L/2,b],[A+L/2,b],[A+L/2,0]],G,F,1,0,j)}function W(M,A,w,b,L,G,F,j=.08,Y=0,q=0){let te=b/2,Z=G/2,ne=A-L/2,de=A+L/2;j=Math.min(j,Z*.75,te*.75,L*.44);let he=[[ne,0,0,-q]];for(let xe=0;xe<4;xe++){let ve=xe*os/6;he.push([ne+j*(1-Xi(ve)),te-j+j*Lt(ve),Z-j+j*Lt(ve),-q])}for(let xe=3;xe>=0;xe--){let ve=xe*os/6;he.push([de-j*(1-Xi(ve)),te-j+j*Lt(ve),Z-j+j*Lt(ve),q])}he.push([de+.008,0,0,q]),V(M,w,he,F,24,.46,Y,.47)}function X(M,A,w,b,L){V(M,w,[[A,.1*b],[A+.11*b,.14*b],[A+.23*b,.112*b],[A+.32*b,.05*b],[A+.37*b,.05*b],[A+.37*b,.035*b],[A+.33*b,.035*b]],L)}function $(M,A,w,b=0){V(M,A,[[b,.17*w],[b+.44*w,.245*w],[b+.47*w,.223*w],[b+.445*w,.19*w],[b+.445*w,0]],m,22);for(let L=0;L<22;L++){let G=L*2.39996,F=(.17+.28*Math.abs(Lt(L*5.2)))*w,j=(.79+.86*(L/22))*w,Y=.1+.19*(L%3)/2,q=(Z,ne=0,de=0)=>{let he=F*(Z*1.14-.09+.055*Lt(Z*3.4)),xe=.047*w*Lt(G*6+Z*3)*Z;return[M+he*Xi(G)+Lt(G)*(ne+xe),b+.448*w+(1-(1-Z)**1.37)*(j-.448*w)-w*Y*Z**6+de,A+he*Lt(G)-Xi(G)*(ne+xe)]},te=["#5f7834","#869048","#57713b","#657f47"][L%4];C([q(0,-.004),q(0,.004),q(.55,.006),q(.55,-.006)],"#5c6e2d",.13);for(let Z of[-1,1]){let ne=de=>{let he=.42+.58*de/7,xe=Math.sin(de*os/7);return[q(he,0,.022*w*xe),q(he,Z*w*xe**.77*(.041+.01*(L%3)),.008*Lt(L+he*4)*xe*w)]};for(let de=0;de<7;de++){let[he,xe]=ne(de),[ve,be]=ne(de+1);C([he,xe,be,ve],Z===1?te:"#537034",.22)}}}}let ee=(M,A,w,b,L,G,F=-.095)=>t.push({name:M,icon:A,x:w,z:b,yaw:Math.atan2(L-w,b-G),pitch:F}),se=u<5;ee("\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","Sofa",h-(se?.32:.59),3.07,h+.08,6.45,-.17),ee("\u041A\u0443\u0445\u043D\u044F","CookingPot",s-1.6,3.8,s-1.62,.33,-.148);for(let M=0;M<l;M++)ee(M?"\u0414\u0435\u0442\u0441\u043A\u0430\u044F":"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",M?"House":"BedDouble",M*o+o-.76,6.74,M*o+o*.44,3.2,-.12);ee("\u0412\u0430\u043D\u043D\u0430\u044F","Bath",2.3,1.08,.2,1.4,-.075),ee("\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F","DoorOpen",s-3.18,1.06,2.4,1.55,-.06);let ue=3.2;C([[0,0,a],[s,0,a],[s,0,0],[0,0,0]],"oak",1.45),C([[0,ue,0],[s,ue,0],[s,ue,a],[0,ue,a]],"#fffdfa"),C([[0,0,0],[s,0,0],[s,ue,0],[0,ue,0]],d),C([[0,0,a],[0,0,0],[0,ue,0],[0,ue,a]],d),C([[s,0,0],[s,0,a],[s,ue,a],[s,ue,0]],d);let ie=s-3.19;T(ie,1.38,.021,1.14,2.76,.04,f),T(ie,1.36,.052,1.1,2.72,.026,v),T(ie+.41,1.05,.1,.045,.58,.07,"metal",.26);for(let[M,A]of[[2.74,ie-.66],[ie+.66,s]])if(A-M>.54&&M<ie){let w=A-M,b=Math.ceil(w/.62);O((M+A)/2,1.53,.331,w,3.06,.62,f,.24);for(let L=0;L<b;L++){let G=M+(L+.5)*w/b;T(G,1.54,.663,w/b-.01,3.03,.04,L%4===0?"mirror":v,.75),T(G+.15,1.27,.7,.014,1.22,.045,"metal",.25)}T((M+A)/2,3.07,.59,w,.012,.045,E),S((M+A)/2,3.08,.74,.3,.5)}for(let M of[-1,1]){let A=M>0?s-.022:.022;T(A,.056,a/2,.044,.112,a,d,.6),T(A,.13,a/2,.026,.012,a,f,.21)}T(s*.5,.11,a-.045,s,.22,.11,x),T(s*.5,3.09,a-.051,s,.23,.15,x);let oe=[0,...Array.from({length:l},(M,A)=>(A+1)*o),s];for(let M=1;M<oe.length;M++){let A=oe[M-1],w=oe[M],b=w-A,L=Math.max(2,Math.round(b/1.53));for(let G=0;G<=L;G++){let F=A+G*b/L;T(F,1.6,a-.052,.075,3.2,.149,x,.52),T(F,1.6,a-.131,.051,3.2,.018,"#524233",.39)}T(A+b/2,.027,a-.27,b,.054,.21,"#5d4e44",.4);for(let G=0;G<b*16;G++)T(A+.02+G*.062,.059,a-.27,.02,.02,.179,"#9b8c7c",.06);T(A+b/2,3.105,a-.23,b,.19,.46,d),T(A+b/2,3.005,a-.39,b,.008,.03,E);for(let G of[-1,1]){let F=G<0?A+.08:w-.08;for(let j=0;j<27;j++){let Y=(q,te)=>[F-G*q*.023*(1+.085*(1-te/3)),te,a-.27+.109*Lt(q*.87)];C([Y(j,.023),Y(j+1,.023),Y(j+1,3.032),Y(j,3.032)],"linen",.55)}}}I="kitchen";let ce=s-1.42;O(ce,.46,.39,2.8,.9,.76,v);for(let M=0;M<5;M++)for(let A=0;A<2;A++)T(s-2.53+M*.56,.27+A*.404,.79,.55,.39,.043,v,.71);T(ce,.94,.421,2.83,.1,.84,_),T(ce,1.46,.092,2.84,.96,.16,_);for(let M=0;M<5;M++)T(s-2.53+M*.56,2.51,.272,.551,1.38,.5,v);T(ce,1.821,.435,2.71,.016,.045,E);for(let M of[-.89,0,.89])S(ce+M,1.73,.42,.29,.26);T(ce-.62,.998,.449,.66,.014,.457,f),T(ce+.51,.998,.449,.77,.013,.44,x);for(let M of[-1,1])for(let A of[-1,1])U(ce+.51+M*.18,1.008,.449+A*.096,.083,.01,"#565552",14),U(ce+.51+M*.18,1.015,.449+A*.096,.076,.01,x,14);U(ce-.66,1.17,.23,.016,.38,"metal"),T(ce-.66,1.35,.344,.032,.036,.26,"metal"),U(ce-.66,1.316,.46,.016,.085,"metal"),O(s-.387,1.585,1.45,.76,3.17,1.34,f,.4);for(let M=0;M<2;M++){let A=1.115+M*.666;T(s-.79,1.6,A,.055,3.085,.652,v),M===1&&(T(s-.822,1.183,A,.031,.66,.6,x,.4),T(s-.84,1.145,A,.032,.452,.49,"#3b3b38",.39),T(s-.89,1.39,A,.073,.028,.54,"metal",.31))}let pe=s-(se?1.38:1.75),me=se?1.51:2.08;O(pe,.49,2.38,me-.19,.94,.76,v);for(let M=-1;M<=1;M+=2)T(pe+M*(me-.105)/2,.51,2.38,.102,1,.97,_);T(pe,1.024,2.38,me,.1,.985,_,1.08);for(let M of[-1,1]){let A=pe+M*me*.264;U(A,2.73,2.38,.008,.956,x,8),V(A,2.38,[[2.1,.171],[2.12,.177],[2.24,.099],[2.26,.04],[2.29,.032]],"metal",22),U(A,2.1,2.38,.166,.012,"light"),S(A,2.04,2.38,.29,.25)}X(pe+.37,1.076,2.41,.84,"#84634d"),U(pe-.18,1.095,2.46,.182,.04,v),I="bath";let N=2.63;O(N,1.6,.256,.139,3.2,.51,m),O(N,1.6,2.068,.139,3.2,1.041,m),T(N,2.98,1.025,.139,.44,1.055,m),T(1.29,.021,1.27,2.57,.042,2.53,m);for(let M=0;M<3;M++)T(.014,1.6,.43+M*.844,.028,3.2,.839,m),T(.43+M*.844,1.6,.018,.839,3.2,.036,m);T(1.29,1.6,2.484,2.57,3.2,.032,_),O(.61,.65,2.14,1.09,.49,.59,v),T(.61,.92,2.14,1.14,.095,.64,_),W(.61,1.015,2.12,.77,.135,.411,y,.055),T(.61,1.09,2.123,.526,.005,.264,"#d4cfc5"),U(.61,1.116,2.38,.014,.31,"metal"),T(.61,1.264,2.3,.034,.035,.18,"metal"),T(.61,1.994,2.436,1.04,1.44,.044,E),T(.61,1.994,2.401,.981,1.38,.029,"mirror"),S(.64,2.23,2.24,.95,.5),O(.6,.089,.72,1.14,.111,1.306,_),T(.5,1.454,.073,.027,2.27,.066,"metal"),T(.5,2.58,.35,.035,.04,.68,"metal"),U(.5,2.549,.67,.242,.043,"metal",26),T(.51,1.08,.177,.34,.049,.097,"metal");for(let M of[.058,1.36])T(1.181,1.4,M,.026,2.74,.026,"metal");T(1.181,2.76,.71,.026,.026,1.35,"metal"),T(1.181,.16,.71,.026,.026,1.35,"metal"),O(1.9,.27,.39,.44,.47,.51,y),W(1.9,.49,.524,.489,.108,.697,y,.052),T(1.9,1.07,.053,.29,.16,.03,"metal"),S(1.16,2.93,1.25,2.12,.48),I="bed";for(let M=0;M<l;M++){let A=M*o,w=A+o*.44,b=2.59,L=M?"#b7b7a5":"taupe";O(A+(o-1.05)/2,1.6,b,o-1.05,3.2,.158,d),O(A+o,1.6,5.195,.145,3.2,5.22,d),T(A+o-.536,2.964,b,1.072,.472,.158,d),T(A+o-.533,2.72,b,.913,.05,.226,v);for(let F of[o-1.05,o-.098])T(A+F,1.359,b,.055,2.721,.219,v);for(let F=0;F<4;F++)T(A+.333+F*(o-1.04)/4,1.586,b+.11,(o-1.04)/4-.01,3.172,.081,v);T(w,1.111,2.842,2.16,1.65,.18,L);for(let F=0;F<5;F++)T(w-.933+F*.469,3.081,2.948,.464,.16,.159,d);T(w,3.004,2.982,2.368,.026,.022,E),T(w,.013,4.813,2.7,.026,3.64,"rug",1.13);let G=M?1.44:1.834;P(w,4.11,G,2.37),W(w,.249,4.11,G,.42,2.305,"taupe",.13),W(w,.535,4.096,G,.246,2.232,"linen",.12),W(w,.611,4.48,G+.13,.275,1.68,"linen",.135),W(w,.737,4.89,G+.14,.077,.59,L,.03);for(let F of[-1,1]){W(w+F*.43,.757,3.335,.78,.28,.54,"linen",.13,F*.08),W(w+F*.32,.824,3.62,.54,.371,.181,L,.08,F*.13,.09);let j=w+F*(G/2+.299);U(j,.318,3.18,.221,.564,v,21),U(j,.61,3.18,.242,.03,m,21),U(j,2.255,3.173,.009,1.993,f,7),U(j,1.229,3.173,.104,.176,"metal"),U(j,1.113,3.173,.091,.092,"light"),S(j,1.045,3.17,.32,.128),S(j,2.88,3.067,.36,.33)}O(A+.34,1.6,5.76,.53,3.2,2.42,v,.62);for(let F=0;F<4;F++)T(A+.631,1.6,4.859+F*.601,.034,3.15,.59,F===2?"mirror":v),T(A+.668,1.36,5.07+F*.601,.033,1.24,.022,"metal");$(A+.894,7.199,.825),S(A+o*.56,2.9,5.095,1.56,.86)}I="lounge";let D=5.56;for(let M=0;M<15;M++){let A=3.151+M*.063;T(c+.134,1.585,A,.107,3.17,.048,v,.37)}T(c+.118,1.57,5.548,.085,3.11,2.961,m),T(c+.206,2.826,5.48,.06,.025,2.7,"metal"),T(c+.224,2.806,5.48,.05,.013,2.63,E);for(let M of[4.67,5.46,6.26])S(c+.361,2.694,M,.26,.226);T(h,.014,D+.01,u-1.625,.028,3.27,"rug",1.24);let H=c+.946;P(H,D,1.157,2.67),W(H,.249,D,1.126,.396,2.736,"linen",.127),W(H-.476,.56,D,.318,.751,2.807,"linen",.145);for(let M=0;M<3;M++)W(H+.079,.436,D+(M-1)*.86,.94,.265,.846,"linen",.117);for(let M of[-1,1])W(H,.5,D+M*1.334,1.162,.597,.219,"linen",.092),W(H-.17,.78,D+M*.898,.527,.555,.244,M>0?"taupe":"#a0927d",.114,os/2+M*.235,.063);let B=h+.079;P(B,D,1.18,1.153),I="table",V(B,D,[[.035,.407],[.063,.437],[.289,.37],[.329,.584],[.441,.603],[.469,.561],[.469,0]],m,34,1,0,.79),I="lounge",T(B+.176,.497,D+.096,.284,.053,.394,v,.49,-.164),T(B+.176,.542,D+.096,.252,.038,.34,"#f0e2d0",.49,.082),X(B-.187,.467,D-.174,.91,f),U(B-.108,.525,D+.263,.078,.115,g);for(let M=0;M<6;M++)T(s-.139,1.59,3.356+M*.657,.226,3.18,.649,v);T(s-.293,1.575,5.37,.093,3.13,2.611,_,1.35),T(s-.384,1.572,5.41,.097,1.042,1.855,x),T(s-.437,1.572,5.41,.015,.985,1.79,"#282727"),O(s-.461,.406,5.394,.46,.34,3.353,v),T(s-.461,.596,5.394,.533,.065,3.386,m);for(let M=0;M<6;M++)T(s-.71,.404,4.008+M*.555,.04,.332,.548,v,.45);T(s-.558,.231,5.394,.041,.018,3.32,E);for(let M=0;M<5;M++){let A=.61+.503*M;T(s-.428,A,3.711,.358,.051,.618,v),T(s-.516,A-.033,3.71,.036,.02,.56,E),S(s-.54,A-.109,3.71,.072,.11),M%2===1&&X(s-.449,A+.026,3.72,.89,m)}for(let M of[4.26,5.41,6.48])S(s-.694,.184,M,.127,.35),S(s-.69,2.932,M,.53,.42);$(s-.936,6.995,1.27),P(s-.934,6.99,.613,.613),I="lamp";for(let M=0;M<3;M++){let A=os*.667*M;U(h+.447*Xi(A),2.856,D+.447*Lt(A),.006,.723,f,7)}for(let M=0;M<51;M++){let A=2*os*M/51,w=.701;T(h+w*Lt(A),2.495,D+w*Xi(A),.091,.056,.031,"metal",0,A),T(h+w*Lt(A),2.466,D+w*Xi(A),.089,.015,.029,"light",0,A)}I="ceiling",S(h,2.37,D,1.29,.68);for(let M=0;M<2;M++){let A=M?s-.85:c+.957;T(A,3.187,4.572,.048,.025,4.824,f,.35);for(let w=0;w<5;w++){let b=2.812+w*.969;U(A,3.138,b,.043,.089,x,8,.09),U(A,3.092,b,.034,.012,"light",8)}}for(let M=3.33;M<=s-3.107;M+=1.55)U(M,3.181,1.41,.079,.034,f,12),U(M,3.152,1.41,.06,.023,"light",12),S(M,2.945,1.41,.97,.35);return S(ce,2.937,1.236,1.261,.52),S(h,2.936,3.509,.86,.75),L2(e),{faces:e,lights:i,blocks:r,stops:t,W:s,D:a,X:c,B:o,count:l}}var os,Xi,Lt,P2,Sc,Bm=Et(()=>{os=Math.PI,Xi=Math.cos,Lt=Math.sin,P2=(n,e)=>n.map((t,i)=>t-e[i]),Sc=(n,e)=>Math.hypot(...P2(n,e))});function I2(n){return Fd.has(n.w)||Fd.set(n.w,zm(n)),Fd.get(n.w)}function k2(n,e){let[t,i,r]=n.p[0],s=n.zone==="lounge",a=n.zone==="bed";return n.zone==="bath"&&n.mat==="stone"&&n.p.every(o=>o[2]<.05)&&e.trim%2?[4,vi(e.door)]:n.zone==="bath"&&n.mat==="walnut"?[13,vi(e.accent)]:n.zone==="kitchen"&&n.mat==="#84634d"?[13,vi(e.deep)]:n.zone==="lounge"&&n.mat==="#292523"?[13,vi(e.deep)]:n.mat==="linen"?[s?10:11,vi(s?e.sofa:a?"#fffaf6":e.tintCurtain)]:n.mat==="taupe"||n.mat==="#b7b7a5"||n.mat==="#a0927d"?[11,vi(n.mat==="taupe"?e.accent:e.deep)]:n.mat==="rug"?[12,vi(e.rug)]:n.mat==="#eeeae2"?[13,vi(e.plaster)]:n.mat==="walnut"?n.zone==="kitchen"&&e.trim%3===2&&i>1.55?[13,vi(e.wallPanel)]:(a&&r<2.77||s&&r<4.2)&&e.trim%3===1?[13,vi(e.wallPanel)]:[1,vi(e.door)]:n.mat==="metal"||n.mat==="#bf9354"?[8,vi(e.metal)]:n.kind===5?[5,vi(e.light)]:n.mat==="stone"&&n.zone==="table"&&e.trim%2?[4,n.color]:n.mat==="stone"&&s&&i>1.2&&e.trim===2?[4,n.color]:[n.kind,n.color]}function O2(n,e,t){let{X:i,W:r,B:s,count:a}=n;function o(c,h,u,d,p,f,v){if(!c)return;let m=Math.abs(c.p[0][0]-c.p[1][0])<.001?2:0;function g(x,y,_,E,R){let I=h-x*.5,C=u-y*.5,T=[0,1,2,3].map(S=>m?[i+_,C+Ec[S]*y,I+Tc[S]*x]:[I+Tc[S]*x,C+Ec[S]*y,_]),P=(S,V,U,W,X)=>V+.5+(S-U)*(W-1)/X,O=T.map(S=>[P(S[m],c.x,c.p[0][m],c.w,c.p[1][m]-c.p[0][m]),P(S[1],c.y,c.p[0][1],c.h,c.p[3][1]-c.p[0][1])]);t.push({kind:E,color:vi(R),p:T,atlas:O,decor:!0})}g(d+.07,p+.07,v,0,"#342b24"),g(d+.048,p+.048,v+.005,8,e.metal),g(d,p,v+.012,14+f,"#ffffff")}let l=n.faces.find(c=>c.zone==="lounge"&&c.mat==="stone"&&c.p.every(h=>Math.abs(h[0]-i-.1605)<.001)&&c.h>5);o(l,5.55,1.9,1.37,1.37,e.art,.174);for(let c=0;c<a;c++){let h=n.faces.find(u=>u.zone==="bed"&&u.mat==="#eeeae2"&&u.p.every(d=>Math.abs(d[2]-2.669)<.001)&&u.w>10&&u.p[0][0]>=c*s-.01&&u.p[0][0]<c*s+.01);o(h,c*s+s*.44,2.405,.78,.78,(e.art+1+c)%4,2.806)}}function F2(n,e,t){var v;let i=[],r=[],s=[],a=[],o=[],l=[],c=[],h=new z,u=new z,d=new z,p=n.faces.slice();e||O2(n,t,p),e||p.push({p:[[-.2,-.4,8.06],[n.W+.2,-.4,8.06],[n.W+.2,3.8,8.06],[-.2,3.8,8.06]],x:1,y:1,w:1,h:1,kind:6,color:[255,255,255]});for(let m of p){let g=m.p;if(e&&Math.min(...g.map(C=>C[1]))>1.72)continue;u.fromArray(g[2]).sub(d.fromArray(g[0])).cross(h.fromArray(g[3]).sub(d.fromArray(g[1]))).normalize();let x=Math.abs(u.y)>.68,y=Math.abs(u.x)>.68,_=i.length/3,[E,R]=k2(m,t),I=(n.W+n.X)/2;for(let C=0;C<4;C++){let[T,P,O]=g[C];if(m.zone==="lamp"){let $=T-I,ee=O-5.56,se=t.trim,ue=Math.atan2($,ee),ie=se===3?1/Math.pow(Math.pow(Math.cos(ue),8)+Math.pow(Math.sin(ue),8),.125):1;T=I+$*ie*[1,1.42,.82,1,.95,1.23,.85][se],O=5.56+ee*ie*[1,.68,1.26,.94,.95,.94,1.11][se],P+=Math.min(1,(3.22-P)/.66)*[0,0,.24*$,0,.15*Math.sin(3*ue),.175*Math.sin(2*ue),.31*ee][se]}if(m.zone==="table"){let $=T-I-.079,ee=O-5.56,se=t.trim%3,ue=se===2?Math.hypot($,ee)/Math.max(1e-4,Math.pow($**6+ee**6,1/6)):1;T=I+.079+$*(se===1?.83:1)*ue,O=5.56+ee*(se===1?1.18:1)*ue}i.push(T,e?Math.min(1.72,P):P,O),l.push(u.x,u.y,u.z);let S=y?O:T,V=x?O:3.2-P,U=[1,1.62,2.65,2.25,2.1,1,1,1,1,1,.43,.32,.82,1.15][E]||1,W=E===1?3.2:U;m.decor?r.push(Tc[C],1-Ec[C]):E===2&&t.trim%2?r.push(V/U,S/W):r.push(S/U+t.phase,V/W);let X=((v=m.atlas)==null?void 0:v[C])||[m.x+.5+Tc[C]*(m.w-1),m.y+.5+Ec[C]*(m.h-1)];s.push(X[0]/1536,X[1]/1536),a.push(E),o.push(...R.map($=>$/255))}for(let C of N2)c.push(_+C)}let f=new tt;for(let[m,g,x]of[["position",i,3],["normal",l,3],["uv",r,2],["atlas",s,2],["tint",o,3],["kind",a,1]])f.setAttribute(m,new Re(g,x));return f.setIndex(c),f}function Gm(n,e,t,i=!1){let r={...e.design||Zl(e.num),phase:(e.num||1)*.317%1};r.tintCurtain=r.trim%2?"#e4d7c5":"#fffefa";let s=I2(e),a={finishMap:t(r.map),fabricMap:t("cloth"),artMap:t("artworks"),landscapeMap:t("parkview"),lightMapRiva:t("light"+(e.i===2?0:e.i))},o={};for(let[y,_]of Object.entries(a))_.colorSpace=Sn,_.generateMipmaps=y!=="lightMapRiva",_.minFilter=_.generateMipmaps?Ni:ii,_.anisotropy=_.generateMipmaps?4:1,o[y]={value:_};let l={hasFabric:"fabricMap",hasArt:"artMap",hasLandscape:"landscapeMap",hasSurface:"finishMap",hasLight:"lightMapRiva"};for(let y in l)o[y]={value:0};o.park={value:e.i>=2?1:0},o.horizon={value:.519+(e.f-7)*.01},o.offsetRiva={value:(e.i<2?.132:.061)+(e.b-2)*.034};let c=new ki({uniforms:o,side:ui,vertexShader:D2,fragmentShader:U2}),h=new ct(F2(s,i,r),c);h.userData.local=!0,h.userData.inside=!0,h.onBeforeRender=()=>{var y;for(let _ in l)o[_].value=(y=a[l[_]].image)!=null&&y.width?1:0},i&&h.position.set(-e.w*.5,0,-e.d*.5),n.add(h);let u=(s.X+s.W)/2,d=(s.W-s.X)/6.65,[p,f]=[[-1.42,-.8],[.98,-.21],[-.7,.73],[.7,-.91]][r.index],v=u+p*d,m=3.14+.04*(r.trim%3),g=Math.atan2((f-p)*d+(r.tone-2.5)*.11,m-5.94),x=s.stops.slice();return x[0]={...x[0],x:v,z:m,yaw:g,pitch:-.132},e.rooms===3&&(x[3]={...x[3],x:s.B+1.1,yaw:.22,pitch:-.18}),{...s,stops:x}}function ca(n,e,t,i=.168){return e>i&&t>i&&e<n.W-i&&t<n.D-i-.12&&!n.blocks.some(([r,s,a,o])=>e>r-i&&e<a+i&&t>s-i&&t<o+i)}function zd(n,e,t){let i=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)*28);for(let r=1;r<=i;r++)if(!ca(n,Vm(e.x,t.x,r/i),Vm(e.z,t.z,r/i)))return!1;return!0}function Wm(n,e,t){if(zd(n,e,t))return[t];let i=9,r=Math.ceil(n.W*i),s=Math.ceil(n.D*i),a=new Int32Array(r*s);a.fill(-1);let o=Math.round(e.z*i)*r+Math.round(e.x*i);a[o]=o;let l=[o],c=h=>({x:h%r/i,z:Math.floor(h/r)/i});for(let h=0;h<l.length;h++){let u=l[h],d=c(u);if(Math.hypot(d.x-t.x,d.z-t.z)<.18&&zd(n,d,t)){let p=[t],f=u;for(;f!==o;)p.push(c(f)),f=a[f];let v=e,m=[];for(;p.length;){let g=p.findIndex(x=>zd(n,v,x));if(g<0)return[];v=p[g],m.push(v),p.length=g}return m}for(let p of[1,-1,r,-r]){let f=u+p;if(a[f]!==-1)continue;let v=c(f);ca(n,v.x,v.z,.175)&&(a[f]=u,l.push(f))}}return[]}var Fd,D2,U2,N2,Tc,Ec,vi,Vm,jm=Et(()=>{Ti();Bm();Jl();Fd=new Map;D2=`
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
  }`,U2=`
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
  }`,N2=[0,1,2,0,2,3],Tc=[0,1,1,0],Ec=[0,0,1,1],vi=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));Vm=(n,e,t)=>n+(e-n)*t});var Km={};R0(Km,{Stage:()=>Gd});function Vd(n,e,t=!1){var s;let i=t?"linear-"+n:n;if(Hd.has(i)){let a=Hd.get(i);return(s=a.image)!=null&&s.complete||a.userData.listeners.push(e),a}let r=new kl().load("./"+n+".webp",a=>{for(let o of a.userData.listeners)o();a.userData.listeners.length=0});return r.colorSpace=t?Sn:At,r.anisotropy=t?1:8,r.userData.listeners=[e],Hd.set(i,r),r}function Ym(n){n.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.userData.disposeTexture&&e.material.map.dispose(),e.userData.local&&(e.geometry.dispose(),e.material.dispose())}),n.removeFromParent()}function Zm(n,e){n.traverse(t=>{var s;if(!t.userData.local||!((s=t.material)!=null&&s.map)||t.castShadow||!t.material.isMeshBasicMaterial)return;let i=t.material;if(t.rotation.x>-.1||t.position.y<-.12&&i.map!==e)return;let r=new Rn({map:i.map,color:i.color,roughness:.96,side:ui});i.map===e&&(r.bumpMap=e,r.bumpScale=.003),t.material=r,t.receiveShadow=!0,i.dispose()})}function z2(n,e,t){if(e===1){ht(n,t,[.516,.514,.473,.468],0,.437,0,21.94,14.38,1,1,"#abb8aa");return}let i=512,r=new Uint8Array(i*i*4),s=e+12;for(let l=0;l<i*i;l++){s=Math.imul(s,1664525)+1013904223>>>0;let c=242+(s>>>28)-(l%128===0?8:0);for(let h=0;h<3;h++)r[l*4+h]=Math.min(255,c);r[l*4+3]=255}let a=new Zr(r,i,i);a.colorSpace=At,a.generateMipmaps=!0,a.minFilter=Ni,a.magFilter=ii,a.needsUpdate=!0;let o=(l,c,h,u,d)=>{ht(n,a,[0,0,1,1],l,c,0,h,u,2,2,d),n.children.at(-1).userData.disposeTexture=!0};if(e===2){o(0,.422,21.94,14.38,"#ca704b");for(let l of[-1,1])o(7.9*l,.441,4.32,4.26,"#43626c")}else o(0,.424,21.94,14.38,"#5699a7"),o(0,.444,18,9,"#eb976b")}function B2(n){n.traverse(e=>{let t=e.material;!(t!=null&&t.isMeshStandardMaterial)||t.onBeforeCompile===Jm||(t.onBeforeCompile=Jm,t.needsUpdate=!0)})}function Jm(n){n.fragmentShader=n.fragmentShader.replace("#include <fog_fragment>",["#ifdef USE_FOG"," vec3 keyDir = mat3(viewMatrix)*normalize(vec3(1.31,1.26,.57));"," float lightCos = max(0.,dot(normal,keyDir));"," float cell = .81 + .228*smoothstep(.12,.2,lightCos) + .16*smoothstep(.6,.68,lightCos);"," float rim = pow(1.-clamp(normal.z,0.,1.),3.);"," vec3 pigment = gl_FragColor.rgb;"," vec3 tint = mix(vec3(.021,.036,.076),vec3(.029,.02,.014),lightCos);"," vec3 line = mix(vec3(1.),vec3(.68,.72,.84),smoothstep(.59,.955,rim));"," pigment = mix(vec3(dot(pigment,vec3(.28,.54,.18))),pigment,1.075);"," gl_FragColor.rgb = clamp((pigment * (.66+.35*cell) + tint)*line,0.,1.);","#endif","#include <fog_fragment>"].join(`
`))}var Gt,si,uo,$_,Xm,Bd,Ei,Qn,qm,Ac,Hd,Gd,$m=Et(()=>{oc();Rd();Sm();Pd();br();Ti();Ja();br();Fm();jm();Gt=(n,e,t)=>Math.max(e,Math.min(t,n)),si=(n,e,t)=>n+(e-n)*t,uo=z,$_=new Ce,Xm=new uo,Bd=new uo,Ei=(n,e,t)=>Gt((n-e)/(t-e),0,1),Qn=n=>n*n*(3-2*n),qm=n=>1-(1-n)**3,Ac=new fe,Hd=new Map;Gd=class{constructor(e,t){this.el=e,this.events=t;let i=document.createElement("canvas");i.ariaLabel="\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0441\u043E \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.",i.tabIndex=0;try{let s=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)throw Error();let a=new Sl({canvas:i,context:s,alpha:!0,antialias:!0});a.shadowMap.enabled=!0,a.shadowMap.type=wf,this.renderer=a}catch{this.renderer=new wc(document.createElement("canvas"))}let r=this.renderer.domElement;r.tabIndex=0,r.setAttribute("aria-label",i.ariaLabel),this.el.replaceChildren(r),this.world=new El,this.ortho=new vr(-1,1,1,-1,.1,900),this.eye=new ti(73,1,.05,1100),this.key=new Wa("#fff0d6",2.24),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.normalBias=.018,this.key.shadow.bias=-15e-5,this.key.shadow.radius=3,this.fill=new Wa("#ffe3bc",.85),this.fill.position.set(1,.5,-1),this.hemi=new Fl("#fffdf3","#ecc4a9",1.68),this.world.add(this.hemi,this.key,this.key.target,this.fill),this.ray=new zl,this.pointers=new Map,this.keys=new Set,this.path=[],this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.tick=this.tick.bind(this),this.bind()}hide(){var e;(e=this.clip)==null||e.destroy(),this.clip=null,this.el.classList.remove("preparingFilm","preparingPark"),this.deferClip=!1,this.film=null,this.time=0,this.paused=!1,this.inspecting=!1,this.waitImages=null,this.world.fog=null,this.shown=!1,this.pointers.clear(),this.drag=null,this.stopWalk(),this.flat=null,this.lastFrame=0,this.el.classList.remove("dragging"),cancelAnimationFrame(this.raf),this.raf=0,this.el.style.opacity="",this.root&&(Ym(this.root),this.root=null)}show(e){var C,T;let t=this.mode,i=null;if(this.shown&&!this.reduced&&t==="tower"&&e.view==="floor"&&this.model){let P=e.f-1,O=this.model.levels.filter((S,V)=>V!==P);for(let S of O)S.removeFromParent(),S.userData.dy=S.position.y-P*Ze;i={rows:O,pitch:this.pitch,yaw:this.yaw,y:this.model.h*.5-P*Ze,span:this.ortho.top-this.ortho.bottom}}this.hide(),this.shown=!0,this.opts=e,this.slice=i;let{view:r,b:s,place:a,f:o,home:l,anchor:c,play:h,room:u,phase:d,deck:p,zone:f}=e,m=t===r&&(r==="build"||r==="estate"&&a===1&&this.lastPlace===1)?[this.aimYaw,this.aimPitch,this.mag]:null;this.lastPlace=a,this.closed=!1,this.cover=0,this.pieces=[],this.mode=r,this.select=0,this.hits=[],this.items=[],this.anchor=c,this.root=Me(this.world),this.model=null,this.duration=0,this.camera=this.ortho,this.ortho.userData.movie=r==="film";let g=()=>this.draw();this.el.style.cursor="grab",this.renderer.domElement.setAttribute("aria-label","\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.");let x=P=>Vd(P,g),y=r==="build"||r==="estate"&&a===0?{atlas:x("siteatlas"),builder:P=>new ft(P,x("workshop")),park:(P,O,S,V)=>hc(P,O,S,V,x("workshop"),0,x("mortar"))}:null,_=["estate","build","film"].includes(r)?x("avenue"):null,E=["estate","tower","build","sports","film"].includes(r)?x("facades"):null,R=["estate","tower","floor","build","film"].includes(r)?x("material"):null;if(this.eye.near=.045,this.renderer.shadowMap&&(this.renderer.shadowMap.enabled=!0),r==="film"){let P=x("siteatlas"),O=x("workshop"),S={skin:x("portraiture"),cloth:x("workwear"),rock:x("mortar")},V=[P,O,...Object.values(S)];e.time>=6.56&&V.push(R,E,_),this.waitImages=V,this.loadedBy=performance.now()+6500;let U;this.film=(W,X)=>(U||(U=_m(this.root,P,_,R,E,O,{...S,gpu:this.renderer.isWebGLRenderer}),this.renderer.isWebGLRenderer&&(Zm(this.root,P),B2(this.root))),U(W,X)),this.light(88,0,15,0),this.key.intensity=2.81,this.hemi.intensity=1.58,this.hemi.color.set(14477823),this.hemi.groundColor.set(13015925),this.fill.intensity=.59,this.time=e.time||0,this.paused=!1,this.reference=0,this.maxTime=xn,this.quality=1,this.smoothing=0,this.refresh=17,this.changed=0,this.el.style.cursor="auto",this.renderer.domElement.setAttribute("aria-label","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park \u0432 3D"),this.deferClip=!!e.inspect,this.deferClip||(this.clip=pc(this)),this.clip||this.el.classList.add(e.time>=6.56?"preparingPark":"preparingFilm")}else if(r==="sports"){let P=Me(this.root,0,-Ze*2,0);$a(P,{levels:2,n:e.court},E,!1),z2(this.root,e.court,x("siteatlas")),this.light(22,0,0,0),this.duration=760}else if(r==="build")this.pieces=im(this.root,d,_,R,E,y),this.light(88,0,13,1),this.duration=1050;else if(r==="estate"){if(Qa(this.root,_,a,R,E,p,y),a===1&&(this.aimX=this.shift=$s[f-1]||0,this.nearZone=this.targetZone=f?1:0,$s.forEach((P,O)=>this.hit(O+1,P,1,0,31,3,44))),a===-1){for(let P of wt)this.hit(P.n,P.x,4.6+P.levels*Ze*.5,P.z,24,P.levels*Ze,18);this.hit(4,26,2,20,19,5,11),this.hit(5,47,1.7,17,8,3.8,11)}this.light(70,0,14,2),this.duration=820}else if(r==="tower"){this.model=em(this.root,s,E,R);let P=this.model.h;for(let O=0;O<this.model.levels.length;O++)this.hit(O+1,0,(O+.5)*Ze,0,24,Ze,18.3);this.light(36,0,P/2,0),h&&(this.duration=3400)}else if(r==="floor"){if(i)for(let P of i.rows)this.root.add(P);this.items=Qf(this.root,s,o,R,x),yr.forEach((P,O)=>this.hit(O+1,P.x,.59,P.z,P.w,1.64,P.d)),this.light(19,0,0,0),this.duration=i?1120:520}else if(r==="home"||r==="walk"){let P=r==="walk";this.flat=Gm(this.root,l,O=>Vd(O,g,!0),!P),this.stop=P?u:0,P&&(this.camera=this.eye,(T=(C=this.events).rooms)==null||T.call(C,this.flat.stops)),this.duration=P?380:720}else if(r==="tour"){this.camera=this.eye;let P=Vd(u?"bed":"living",g),O=new Ht(500,64,40);O.scale(-1,1,1),O.rotateY(-Math.PI/2);let S=new ct(O,new fn({map:P}));S.userData.local=!0,S.userData.panorama=!0,this.root.add(S),this.duration=520}this.ortho.userData.detailed=["sports","build"].includes(r)||r==="estate"&&a!==1,this.ortho.userData.detailed&&this.renderer.isWebGLRenderer&&Zm(this.root,y==null?void 0:y.atlas),this.root.traverse(P=>{P.isMesh&&(P.frustumCulled=!1)});let I=new ct(new xt(1,1,1),new fn({color:"#ffd798",transparent:!0,opacity:.43,depthWrite:!1,side:ui}));I.userData.local=!0,I.visible=!1,I.renderOrder=10,this.root.add(I),this.hilite=I,this.started=performance.now(),this.reset(!1),m&&(this.yaw=this.aimYaw=m[0],this.pitch=this.aimPitch=m[1],this.mag=this.aimZoom=m[2],r==="estate"&&(this.duration=340)),this.resize(),r==="film"&&e.inspect&&this.inspectFilm(!0),this.reduced&&(this.duration=0)}hit(e,t,i,r,s,a,o){let l=new uo(t,i,r),c=new uo(s,a,o);this.hits.push({n:e,center:l,size:c,box:new Si().setFromCenterAndSize(l,c)})}light(e,t,i,r){this.hemi.color.set(16776691),this.hemi.groundColor.set(15516841),this.fill.intensity=.85,this.key.target.position.set(t,i,r),this.key.position.set(t-e*.69,i+e*1.35,r+e*.82);let s=this.key.shadow.camera;Object.assign(s,{left:-e,right:e,top:e,bottom:-e,near:.1,far:e*4}),s.updateProjectionMatrix(),this.key.shadow.normalBias=e*.0016,this.key.shadow.needsUpdate=!0,this.hemi.intensity=this.mode==="tower"?2.05:1.75,this.key.intensity=this.mode==="tower"?1.91:2.05}resize(){if(!this.shown)return;this.w=this.el.clientWidth||innerWidth,this.h=this.el.clientHeight||innerHeight,this.clip&&this.clip.portrait!==this.w<this.h&&(this.clip.destroy(),this.clip=pc(this),this.clip&&(this.clip.seek(this.time,this.paused),this.clip.inspect(this.inspecting))),this.aspect=this.w/this.h,this.mobile=this.w<=760&&!(this.aspect>1&&this.h<=540);let e=Math.min(window.devicePixelRatio||1,2,2880/Math.max(this.w,this.h));this.baseRatio=e,this.renderer.setPixelRatio(this.baseRatio),this.renderer.setSize(this.w,this.h),this.draw()}reset(e=!0){if(!this.shown)return;if(this.mode==="walk")return this.goRoom(this.stop,e);let t={film:[0,0],sports:[.34,.83],build:[.36,.51],estate:[[.32,.37],[-.35,.49],[.14,1.02],[-.57,.32]][this.opts.place+1],tower:[this.closed?.71:.38,.145],floor:[.12,1.125],home:[-.42,.999],tour:[-.18,-.07]}[this.mode];this.aimYaw=t[0],this.aimPitch=t[1],this.aimZoom=1,!e||this.reduced?(this.yaw=this.aimYaw,this.pitch=this.aimPitch,this.mag=1):this.yaw=this.aimYaw+Math.atan2(Math.sin(this.yaw-this.aimYaw),Math.cos(this.yaw-this.aimYaw)),this.draw()}zoom(e){let t=this.mode==="tour"?2.1:this.mode==="estate"?3.1:2.5;this.aimZoom=Gt(this.aimZoom*1.21**e,.65,t),this.draw()}rotate(e,t){var s;if(this.mode==="film"){if(!this.inspecting)return;let a=this.time<6.56?.49:this.time<10.9||((s=this.camera.userData.look)==null?void 0:s.close)>.5?1.27:Math.PI*2;this.aimYaw=Gt(this.aimYaw+e,-a,a),this.aimPitch=Gt(this.aimPitch+t,-.85,1.1),this.draw();return}let[i,r]={sports:[.19,1.56],tower:[-.13,.59],floor:[.46,1.56],home:[.32,1.56],estate:[.09,1.47],build:[.14,1.5],tour:[-1.22,1.22],walk:[-1.34,1.28]}[this.mode];this.aimYaw+=e,this.aimPitch=Gt(this.aimPitch+t,i,r),this.draw()}garageZone(e){this.aimX=$s[e-1]||0,this.targetZone=e?1:0,this.aimZoom=1,this.highlight(0),this.draw()}facade(e){this.closed=e,this.aimYaw=e?.71:.38,this.aimPitch=.145,this.aimZoom=1,this.duration=0,this.draw()}finishOpening(){this.mode!=="tower"||!this.shown||(this.duration=0,this.draw())}inspectFilm(e){var t;!this.film||this.inspecting===e||(this.inspecting=e,this.lastFrame=0,this.el.style.cursor=e?"grab":"auto",this.drag=null,this.pointers.clear(),this.el.classList.remove("dragging"),this.reset(!1),this.renderer.setPixelRatio(this.baseRatio*(e?1:this.quality)),!e&&this.deferClip&&(this.deferClip=!1,this.clip=pc(this),this.el.classList.remove("preparingFilm","preparingPark")),(t=this.clip)==null||t.inspect(e),this.filmTime(this.time,e),this.events.frame(this.time))}filmTime(e,t=!1){var i;this.film&&(this.time=Gt(e,0,this.maxTime-.015),this.paused=t,this.reference=0,this.inspecting?this.events.frame(this.time):(i=this.clip)==null||i.seek(this.time,t),this.draw())}stopWalk(){this.keys.clear(),this.path=[]}goRoom(e,t=!0){var r,s,a;if(this.mode!=="walk"||!((r=this.flat)!=null&&r.stops[e]))return;let i=this.flat.stops[e];this.stopWalk(),this.stop=e,this.pos={x:i.x,z:i.z},this.yaw=this.aimYaw=i.yaw,this.pitch=this.aimPitch=i.pitch,this.mag=this.aimZoom=1,t&&!this.reduced&&(this.started=performance.now(),this.duration=220),(a=(s=this.events).room)==null||a.call(s,e),this.draw()}tapToWalk(e,t){Ac.set(e/this.w*2-1,-(t/this.h)*2+1),this.ray.setFromCamera(Ac,this.eye);let i=this.ray.intersectObject(this.root.children[0],!1)[0];if(!i||i.point.y>.32)return;let r={x:i.point.x,z:i.point.z};ca(this.flat,r.x,r.z)&&(this.path=Wm(this.flat,this.pos,r),this.reduced&&this.path.length&&(this.pos=r,this.path=[],this.trackRoom()),this.draw())}trackRoom(){var l,c;let{stops:e,B:t,X:i,W:r}=this.flat,{x:s,z:a}=this.pos,o=a>2.6&&s<i?2+Math.floor(s/t):s<2.66?e.length-2:a<2.6&&s<r-2.59?e.length-1:a<3.12?1:0;o!==this.stop&&(this.stop=o,(c=(l=this.events).room)==null||c.call(l,o))}walkKey(e,t){return!this.shown||this.mode!=="walk"||!["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown"].includes(e)?!1:(t?(this.keys.add(e),this.path=[],this.draw()):this.keys.delete(e),!0)}step(e){let t=r=>Number(this.keys.has(r)),i=this.pos;if(this.keys.size){let r=t("KeyW")+t("ArrowUp")-t("KeyS")-t("ArrowDown"),s=t("KeyD")-t("KeyA"),a=e*1.95/Math.max(1,Math.hypot(r,s)),o=(Math.sin(this.yaw)*r+Math.cos(this.yaw)*s)*a,l=(-Math.cos(this.yaw)*r+Math.sin(this.yaw)*s)*a,c=Math.max(1,Math.ceil(a/.05));for(let h=0;h<c;h++)ca(this.flat,i.x+o/c,i.z)&&(i.x+=o/c),ca(this.flat,i.x,i.z+l/c)&&(i.z+=l/c)}else if(this.path.length){let r=this.path[0],s=r.x-i.x,a=r.z-i.z,o=Math.hypot(s,a),l=e*2.7;o<=l?(i.x=r.x,i.z=r.z,this.path.shift()):(i.x+=s*l/o,i.z+=a*l/o)}else return!1;return this.trackRoom(),!!(this.path.length||this.keys.size)}draw(){this.shown&&!this.raf&&(this.raf=requestAnimationFrame(this.tick))}tick(e){var a;if(this.raf=0,!this.shown)return;if(this.mode==="film"){if(this.clip&&!this.inspecting){this.clip.frame();return}if(this.waitImages){if(e<this.loadedBy&&this.waitImages.some(o=>{var l;return!((l=o.image)!=null&&l.width)})){this.draw();return}this.waitImages=null}if(!this.paused){if(this.reference){let o=e-this.reference;this.time+=Gt(o,0,180)/1e3,this.renderer.isWebGLRenderer&&o<80&&o>1&&(this.smoothing=this.smoothing*.92+o*.08,o>6.5&&(this.refresh=Math.min(o,this.refresh)),this.smoothing>Math.max(10.3,1.24*this.refresh)&&this.quality>.925&&e-this.changed>950&&(this.quality-=.065,this.renderer.setPixelRatio(this.baseRatio*this.quality),this.changed=e))}this.reference=e}if(this.time>=this.maxTime){this.events.finish();return}if(this.inspecting){let o=this.lastFrame?Gt((e-this.lastFrame)*.001,.002,.16):.016666666666666666,l=this.renderer.isWebGLRenderer?1-Math.exp(-o*(this.drag?29:13.6)):1;for(let[c,h]of[["yaw","aimYaw"],["pitch","aimPitch"],["mag","aimZoom"]]){let u=this[h]-this[c];this.reduced||l===1||Math.abs(u)<8e-4?this[c]=this[h]:(this[c]+=u*l,this.draw())}this.lastFrame=e}this.layout(1),this.renderer.render(this.world,this.camera,!!this.drag||!!this.raf||!this.paused),(a=this.el)==null||a.classList.remove("preparingFilm","preparingPark"),this.events.frame(this.time),this.paused||this.draw();return}let t=this.duration?Gt((e-this.started)/this.duration,0,1):1,i=t<1,r=Gt((e-this.lastFrame)*.001,.005,.075);this.lastFrame=e,this.mode==="walk"&&this.step(r)&&(i=!0);for(let[o,l]of[["yaw","aimYaw"],["pitch","aimPitch"],["mag","aimZoom"]]){let c=this[l]-this[o];this.reduced||Math.abs(c)<8e-4?this[o]=this[l]:(this[o]+=c*(1-Math.pow(this.drag?.54:.77,r*60)),i=!0)}let s=(o,l)=>{let c=l-this[o];this.reduced||Math.abs(c)<.002?this[o]=l:(this[o]+=c*(1-Math.pow(.865,r*60)),i=!0)};this.mode==="estate"&&this.opts.place===1&&(s("shift",this.aimX),s("nearZone",this.targetZone)),this.mode==="tower"&&s("cover",this.closed?1:0),this.layout(t),this.renderer.render(this.world,this.camera,i),i&&this.draw()}layout(e){let{b:t,place:i,home:r}=this.opts,s=this.aspect,a=this.mobile,o=s<1,l=qm(e),c=this.pitch,h=this.yaw,u,d=.5,p=.5,f=new uo,v=1,m=this.camera;if(this.mode==="walk"){let{x:g,z:x}=this.pos;m.aspect=this.aspect,m.fov=Gt((o?83:67)/this.mag,32,99),m.updateProjectionMatrix(),m.position.set(g,1.48,x),m.lookAt(g+Math.sin(h)*Math.cos(c),1.48+Math.sin(c),x-Math.cos(h)*Math.cos(c)),m.updateMatrixWorld(!0),this.el.style.opacity=String(.4+.6*l);return}if(this.mode==="tour"){m.aspect=this.aspect,m.fov=Gt((o?85:71)/this.mag,33,106),m.updateProjectionMatrix(),m.position.set(0,0,0),h+=.18*(l-1),m.lookAt(Math.sin(h)*Math.cos(c),Math.sin(c),-Math.cos(h)*Math.cos(c)),m.updateMatrixWorld(),this.el.style.opacity=String(l);return}if(this.mode==="film"){let g=this.film(this.time,s);this.renderer.isWebGLRenderer&&!!g.cartoon!=!!this.world.fog&&(this.world.fog=g.cartoon?new Tl(12178657,284,382):null,this.hemi.color.set(g.cartoon?16775658:14477823),this.hemi.groundColor.set(g.cartoon?14010607:13015925),this.hemi.intensity=g.cartoon?2.08:1.58,this.key.intensity=g.cartoon?2.6:2.81),{yaw:h,pitch:c,span:u,px:d,py:p}=g,f.set(g.tx,g.ty,g.tz);let x=m.userData.focus=this.time<6.56?1:g.close>.5?2:3;if(this.inspecting){if(h+=Gt(this.yaw,x===1?-.49:x===2?-1.27:-7,x===1?.49:x===2?1.27:7),c=Gt(c+this.pitch,x===1?-.12:.055,x===1?.76:1.45),u/=this.mag,x===1){let E=Qn(Ei(this.mag,1,1.99))*(1-Qn(Ei(this.time,1.1,2.1)));f.y+=.157*E,f.z-=.12*E}g.span=u}m.userData.look=g;let y=x===1?Math.max(1.25,u*.74):si(86,Gt(u*1.14,12,86),g.close),_=this.key.shadow.camera;this.key.target.position.copy(f),this.key.position.set(y*1.31,y*(x===1?.64:1.26),y*(x===1?1.14:.57)).add(f),Object.assign(_,{left:-y,right:y,top:y,bottom:-y,near:.01,far:y*4}),_.updateProjectionMatrix(),this.key.shadow.normalBias=y*.0012,this.key.shadow.bias=-15e-5,this.key.shadow.needsUpdate=!0}else if(this.mode==="sports")f.y=-.95,p=a?.397:.448,u=Math.max(a?37:30,34/s)+(1-l)*6,v=l,h+=(l-1)*.41;else if(this.mode==="tower"){let{levels:g,wings:x,h:y}=this.model;f.y=y/2,d=a?.5:.49,p=a?.397:.499,u=Math.max((y+5)/(a?.507:.727),(a?33/.9:32/.51)/s);let _=Qn(Ei(e,0,.39)),E=Qn(Ei(e,.52,1)),R=Qn(Ei(e,.56,.98))*(1-this.cover);this.anchor&&e<1&&(d=si(this.anchor[0],d,_),p=si(this.anchor[1],p,_),u=si(y/this.anchor[2],u,_),v=Qn(Ei(e,0,.23)));let I=_*(1-E);u*=1-I*(a?.21:.255)-this.cover*.045,h=si(.055,h,_)+I*.389,c=si(.012,c,_)+I*.063,d-=a?0:I*.043;for(let C=0;C<2;C++){let T=C?1:-1,P=x[C];P.visible=R<.998,P.position.x=T*(6+R*12.7),P.position.z=9.05+Math.sin(R*Math.PI)*4-R*9,P.rotation.y=T*R*Math.PI*.56,P.scale.x=1-Qn(Ei(R,.68,1))*.994}}else if(this.mode==="build"){let x=this.opts.phase<2;f.set(0,x?0:20,6),d=a?.5:.626,p=a?.359:.473,u=Math.max((x?76:102)/(a?.58:.84),(a?149:226)/s);let y=this.pieces.length;this.pieces.forEach((_,E)=>{let R=Ei(e,.57*E/y,.43+.57*E/y);_.scale.y=.002+.998*qm(R),_.visible=R>0}),v=Ei(e,0,.24)}else if(this.mode==="estate")u=Math.max(97,130/s),p=a?.44:.495,f.set(0,21,6),i===0&&(f.set(25.5,2.08,19.5),u=Math.max(17,27/s),p=.43),i===1&&(f.set(this.shift,1.1,0),p=a?.401:.45,d=.5,u=si(Math.max(85,139/s),Math.max(65,49/s),this.nearZone),a&&(u=Math.max(u,83)),c=Math.max(.09,c-this.nearZone*.235)),i===2&&(f.set(0,6.6,30),u=Math.max(29,48/s)),e<1&&(u*=1+(1-l)*.16,h-=(1-l)*.27,v=l);else if(this.mode==="floor"){f.y=.22,d=a?.5:.512,p=a?.464:.48;let g=Math.abs(Math.cos(h)),x=Math.abs(Math.sin(h));if(u=Math.max((24*g+18*x+1)/(a?.92:.65)/s,((18*g+24*x)*Math.sin(c)+3)/(a?.47:.68)),this.slice){let y=this.slice,_=Qn(Ei(e,.08,1)),E=75*Qn(Ei(e,.01,.77));for(let R of y.rows){let I=R.userData.dy;R.position.y=I+Math.sign(I)*E}if(e>.7){for(let R of y.rows)Ym(R);y.rows.length=0}f.y=si(y.y,f.y,_),c=si(y.pitch,c,_),h=si(y.yaw,h,_),d=si(a?.5:.49,d,_),p=si(a?.397:.499,p,_),u=si(y.span,u,_)}else c=si(.9,c,l),h+=.18*(1-l),u*=1+(1-l)*.08,v=Ei(e,0,.25)}else{let g=Math.abs(Math.cos(h)),x=Math.abs(Math.sin(h));f.y=.59,d=a?.5:.568,p=a?.419:.464,u=Math.max((r.w*g+r.d*x+.3)/(a?.93:.643)/s,((r.d*g+r.w*x)*Math.sin(c)+2.4)/(a?.455:.691)),c=si(1.38,c,l),h+=.31*(1-l),u*=1+(1-l)*.25,v=Ei(e,0,.23)}if(this.el.style.opacity=String(v),this.mode!=="film"&&(u/=this.mag),m.userData.detailed&&(m.userData.look={tx:f.x,ty:f.y,tz:f.z,span:u},m.userData.focus=this.mode==="sports"||this.mode==="estate"&&i>=0?2:3),m.position.set(Math.sin(h)*Math.cos(c),Math.sin(c),Math.cos(h)*Math.cos(c)).multiplyScalar(260).add(f),m.lookAt(f),Object.assign(m,{left:-u*s*d,right:u*s*(1-d),top:u*p,bottom:-u*(1-p)}),m.updateProjectionMatrix(),m.updateMatrixWorld(!0),this.mode!=="film"){if(this.root.updateMatrixWorld(!0),this.mode==="estate"&&i===1&&this.nearZone<.03&&$s.forEach((g,x)=>this.pin(x+1,g,3.8,-13)),this.mode==="estate"&&i===-1)for(let g of wt)this.pin(g.n,g.x,5+g.levels*Ze*.69,g.z+1);this.mode==="floor"&&yr.forEach((g,x)=>this.pin(x+1,g.x,.72,g.z))}}pin(e,t,i,r){Bd.set(t,i,r).project(this.camera),this.events.pinPosition(e,(Bd.x+1)*this.w*.5,(1-Bd.y)*this.h*.5)}pick(e,t){if(!this.hits.length||!this.shown)return 0;Ac.set(e/this.w*2-1,-(t/this.h)*2+1),this.ray.setFromCamera(Ac,this.camera);let i=1/0,r=0;for(let s of this.hits)if(this.ray.ray.intersectBox(s.box,Xm)){let a=Xm.distanceToSquared(this.ray.ray.origin);a<i&&(i=a,r=s.n)}return r}highlight(e){if(!this.shown||e===this.select)return;this.select=e;let t=this.hits.find(i=>i.n===e);this.hilite.visible=!!t,t&&(this.hilite.position.copy(t.center),this.hilite.scale.copy(t.size).addScalar(this.mode==="tower"?.16:.26),this.hilite.material.opacity=this.mode==="tower"?.5:.235),this.draw()}bind(){let e=this.el,t=()=>{let[s,a]=[...this.pointers.values()];return Math.hypot(s[0]-a[0],s[1]-a[1])},i=()=>{this.highlight(0),this.events.hover(0),e.style.cursor="grab"};e.addEventListener("pointerdown",s=>{!this.shown||this.mode==="film"&&!this.inspecting||s.button!==0||(e.setPointerCapture(s.pointerId),this.pointers.set(s.pointerId,[s.clientX,s.clientY]),this.pointers.size===1?this.drag={x:s.clientX,y:s.clientY,moved:!1}:(this.drag.moved=!0,this.drag.span=t(),this.drag.mag=this.mag),e.classList.add("dragging"))}),e.addEventListener("pointermove",s=>{if(!this.shown)return;let a=s.clientX,o=s.clientY;if(!this.pointers.has(s.pointerId)){if(s.pointerType==="touch")return;let u=this.pick(a,o);this.highlight(u),this.events.hover(u,a,o),e.style.cursor=u?"pointer":"grab";return}this.pointers.set(s.pointerId,[a,o]);let l=this.drag;if(this.pointers.size>=2){this.aimZoom=Gt(l.mag*t()/l.span,.7,2.4),this.draw();return}if(!l||l.span)return;let c=a-l.x,h=o-l.y;if(Math.abs(c)+Math.abs(h)>4||l.moved){l.moved||i(),l.moved=!0,e.style.cursor="grabbing",l.x=a,l.y=o;let u=(this.mode==="tour"||this.mode==="walk"?2.12/this.mag:4.7)/Math.max(500,Math.min(this.w,this.h));this.rotate(-c*u,h*u*.72)}});let r=s=>{if(this.pointers.delete(s.pointerId),!this.drag||this.pointers.size)return;let a=this.drag.moved;if(this.drag=null,e.classList.remove("dragging"),i(),this.inspecting){this.draw();return}if(a||s.type!=="pointerup")return;if(this.mode==="walk")return this.tapToWalk(s.clientX,s.clientY);let o=this.pick(s.clientX,s.clientY);if(o){if(this.mode==="estate"&&this.opts.place===1)return this.events.click("zone:"+o);this.mode==="estate"&&this.events.click(o<4?"tower:"+o:"place:"+(o-4)),this.mode==="tower"?this.events.click("floor:"+o):this.mode==="floor"&&this.events.click("home:"+In(this.opts.b,this.opts.f,o-1).num)}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",()=>{this.drag||i()}),e.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(Gt(-s.deltaY*.008,-1.3,1.3))},{passive:!1})}}});var Qm,e0,t0,i0=Et(()=>{Qm=`#version 300 es
precision highp float;
out vec2 vUv;
void main(){
  vUv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(2.*vUv-1.,0.,1.);
}`,e0=`#version 300 es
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
}`,t0=`#version 300 es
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
}`});var j2={};function V2(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return;let s=r.createImageData(n,e),a=s.data,o=n/2-t,l=e/2-t;for(let c=0,h=0;c<e;c++)for(let u=0;u<n;u++,h+=4){let d=u+.5-n/2,p=c+.5-e/2,f=Math.abs(d)-o,v=Math.abs(p)-l,m=Math.max(0,f),g=Math.max(0,v),x=Math.hypot(m,g),y=Math.max(0,t-x-Math.min(0,Math.max(f,v)));x||(m=+(f>=v),g=1-m),m*=Math.sign(d)/(x||1),g*=Math.sign(p)/(x||1);let _=Math.exp(-y*.176),E=Math.exp(-y*.83),R=Math.exp(-Math.max(n/2-Math.abs(d),e/2-Math.abs(p))*.25),I=8.75*_+4.4*E+3*R,C=Math.sin(25*y/Math.min(n,e))*E*1.25;a[h]=127.5-8*(m*I-g*C),a[h+1]=127.5-8*(g*I+m*C),a[h+2]=128,a[h+3]=255}return r.putImageData(s,0,0),i.toDataURL()}function G2(){if(!window.ResizeObserver||!window.SVGFEImageElement)return;let n="http://www.w3.org/2000/svg";function e(u,d,p){let f=document.createElementNS(n,u);for(let[v,m]of Object.entries(d))f.setAttribute(v,m);return p.append(f),f}let t=e("svg",{width:0,height:0,"aria-hidden":!0,style:"position:absolute;pointer-events:none"},document.body),i=e("defs",{},t),r=0,s=new Map,a=new Set;function o(u){let d=u.offsetWidth,p=u.offsetHeight;if(!d||!p||d*p>155e3)return;let f=Math.min(d/2,p/2,parseFloat(getComputedStyle(u).borderTopLeftRadius)||22),v=[d,p,f].join("-");if(!s.has(v)){let g=V2(d,p,f);if(!g)return;let x="riva-lens-"+r++,y=e("filter",{id:x,x:"0%",y:"0%",width:"100%",height:"100%","color-interpolation-filters":"sRGB"},i);e("feImage",{href:g,x:"0%",y:"0%",width:"100%",height:"100%",preserveAspectRatio:"none",result:"normals"},y),e("feDisplacementMap",{in:"SourceGraphic",in2:"normals",scale:"32",xChannelSelector:"R",yChannelSelector:"G"},y),s.set(v,y)}let m='url("#'+s.get(v).id+'")';u.style.setProperty("--lens",m),u.dataset.optic=v}let l=new ResizeObserver(u=>{for(let{target:d}of u)d.isConnected&&o(d);if(s.size>28){let d=new Set([...a].map(p=>p.dataset.optic));for(let[p,f]of s)d.has(p)||(f.remove(),s.delete(p))}}),c=()=>{for(let u of a)u.isConnected||(l.unobserve(u),a.delete(u));er.querySelectorAll(H2).forEach(u=>{a.has(u)||(a.add(u),l.observe(u))})};c();let h=new MutationObserver(c);for(let u of["screen","bottom","tools","points"])h.observe(po(u),{childList:!0,subtree:!0})}function Wd(){if(!er.classList.contains("filmed")){er.classList.add("filmed");for(let[n,e,t]of[["metal","alloy",80],["gradient","silk",230]]){let i=po(e),r=i.getContext("2d");if(!r)continue;let s=new Image;s.onload=()=>{var h;let a=s.naturalWidth/10,o=s.naturalHeight/6,l=0,c=()=>{if(clearTimeout(l),document.hidden||e==="silk"&&["walk","tour"].includes(er.dataset.view))return;let u=Nn.matches?0:Math.floor(performance.now()/t)%118,d=u<60?u:118-u;r.clearRect(0,0,i.width,i.height),r.drawImage(s,d%10*a,Math.floor(d/10)*o,a,o,0,0,i.width,i.height),i.classList.add("ready"),Nn.matches||(l=setTimeout(c,t))};document.addEventListener("visibilitychange",c),(h=Nn.addEventListener)==null||h.call(Nn,"change",c),new MutationObserver(c).observe(er,{attributes:!0,attributeFilter:["data-view"]}),c()},s.src="./"+n+"-frames.webp"}}}function W2(){var T;let n=document.createElement("canvas");n.width=448,n.height=272;let e=n.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return Wd();let t=po("silk"),i=po("alloy"),r=t.getContext("2d"),s=i.getContext("2d");if(!r||!s)return;function a(P,O){let S=e.createShader(P);if(e.shaderSource(S,O),e.compileShader(S),!e.getShaderParameter(S,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(S));return S}let o=a(e.VERTEX_SHADER,Qm);function l(P,O){let S=a(e.FRAGMENT_SHADER,P),V=e.createProgram();if(e.attachShader(V,o),e.attachShader(V,S),e.linkProgram(V),!e.getProgramParameter(V,e.LINK_STATUS))throw Error(e.getProgramInfoLog(V));e.deleteShader(S),e.useProgram(V);for(let[U,W]of Object.entries(O))e.uniform1f(e.getUniformLocation(V,U),W);return V}let c=l(t0,{u_ratio:1.04,u_img_ratio:1.04,u_patternScale:2.55,u_refraction:.021,u_edge:.09,u_patternBlur:.045,u_liquid:.22}),h=l(e0,{});e.deleteShader(o);let u=e.getUniformLocation(c,"u_time"),d=e.getUniformLocation(h,"uDrift"),p=e.getUniformLocation(h,"uTime"),f=0,v=0,m=0,g=0,x=0,y=0,_=0,E=0;function R(P){let{width:O,height:S}=P.canvas;e.viewport(0,0,O,S),e.drawArrays(e.TRIANGLES,0,3),P.clearRect(0,0,O,S),P.drawImage(n,0,n.height-S,O,S,0,0,O,S)}function I(P){if(document.hidden||e.isContextLost())return;Nn.matches||(x+=Math.min(.11,(P-y)/1e3),m+=(f-m)*.092,g+=(v-g)*.092),y=P;let O=er.dataset.view,S=O==="tour"||O==="walk";S||(e.useProgram(h),e.uniform1f(p,x+6),e.uniform2f(d,m,g),R(r)),e.useProgram(c),e.uniform1f(u,600+x*206+m*115),R(s),er.classList.add("polished"),!Nn.matches&&O!=="film"&&(E=setTimeout(()=>{_=requestAnimationFrame(I)},S||po("panel").open?98:43))}function C(){clearTimeout(E),cancelAnimationFrame(_),document.hidden||(_=requestAnimationFrame(I))}window.addEventListener("pointermove",P=>{f=P.clientX/innerWidth-.5,v=P.clientY/innerHeight-.5},{passive:!0}),document.addEventListener("visibilitychange",C),(T=Nn.addEventListener)==null||T.call(Nn,"change",C),n.addEventListener("webglcontextlost",()=>{er.classList.remove("polished"),Wd()}),new MutationObserver(C).observe(er,{attributes:!0,attributeFilter:["data-view"]}),C()}var er,Nn,H2,po,n0=Et(()=>{i0();er=document.querySelector("#app"),Nn=matchMedia("(prefers-reduced-motion: reduce)"),H2=".glass,.dock,.pin,.choose,.benefit,.level",po=n=>document.getElementById(n);try{G2()}catch{}try{W2()}catch{Wd()}});Pd();es();var g2=["\u0412\u0441\u0435","\u041E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435","\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435","\u041C\u0430\u0433\u0430\u0437\u0438\u043D\u044B","\u041F\u0443\u043D\u043A\u0442\u044B \u0432\u044B\u0434\u0430\u0447\u0438","\u041E\u0442\u0434\u044B\u0445"],bm=["","#426b5f","#9a5247","#8e5f2e","#5c558a","#53663a"],lo=[[1,"\u0428\u043A\u043E\u043B\u0430 \u0443 \u043F\u0430\u0440\u043A\u0430",7,23,22,"\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0435 \u0438 \u0441\u0442\u0430\u0440\u0448\u0438\u0435 \u043A\u043B\u0430\u0441\u0441\u044B, \u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0437\u0430\u043B \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430. \u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043F\u0443\u0442\u044C \u0438\u0434\u0451\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u043A\u0432\u0435\u0440."],[1,"\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0448\u043A\u043E\u043B\u0430",11,47,10,"\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0448\u043A\u043E\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043E\u0442 \u0441\u0442\u0430\u0434\u0438\u043E\u043D\u0430. \u0412\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0438 \u043A\u043B\u0430\u0441\u0441\u044B \u0434\u043B\u044F \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u043F\u043E\u0441\u043B\u0435 \u0443\u0440\u043E\u043A\u043E\u0432."],[1,"\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434 \u0443 \u0441\u043A\u0432\u0435\u0440\u0430",4,31,53,"\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0438 \u043A\u0440\u044B\u0442\u044B\u0435 \u0432\u0435\u0440\u0430\u043D\u0434\u044B \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0432\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440. \u041F\u043E\u0434\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u043E\u0439 \u0430\u043B\u043B\u0435\u0438."],[1,"\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434 \u043D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0435",6,83,60,"\u042F\u0441\u0435\u043B\u044C\u043D\u044B\u0435 \u0438 \u0434\u043E\u0448\u043A\u043E\u043B\u044C\u043D\u044B\u0435 \u0433\u0440\u0443\u043F\u043F\u044B. \u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u0440\u043E\u043C\u0435\u043D\u0430\u0434\u0430, \u0440\u044F\u0434\u043E\u043C \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u043A\u043E\u043B\u044F\u0441\u043E\u043A."],[2,"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u0430\u044F \u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430",15,90,12,"\u0412 \u043C\u0435\u0434\u0438\u0446\u0438\u043D\u0441\u043A\u043E\u043C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0441\u0442\u0430\u0446\u0438\u043E\u043D\u0430\u0440 \u0438 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441. \u041F\u043E\u0434\u044A\u0435\u0437\u0434 \u0434\u043B\u044F \u043C\u0430\u0448\u0438\u043D \u0432\u044B\u043D\u0435\u0441\u0435\u043D \u043D\u0430 \u0432\u043D\u0435\u0448\u043D\u044E\u044E \u0443\u043B\u0438\u0446\u0443."],[2,"\u0420\u043E\u0434\u0434\u043E\u043C",13,73,18,"\u0423 \u0440\u043E\u0434\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u043E\u043C\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u044A\u0435\u0437\u0434 \u0441 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u0412 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u043C \u043A\u0440\u044B\u043B\u0435 \u0440\u0430\u0441\u043F\u043E\u043B\u0430\u0433\u0430\u0435\u0442\u0441\u044F \u0436\u0435\u043D\u0441\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0443\u043B\u044C\u0442\u0430\u0446\u0438\u044F."],[2,"\u0421\u0435\u043C\u0435\u0439\u043D\u0430\u044F \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u043D\u0438\u043A\u0430",8,69,41,"\u0412\u0437\u0440\u043E\u0441\u043B\u043E\u0435 \u0438 \u0434\u0435\u0442\u0441\u043A\u043E\u0435 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u044F \u0441 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0432\u0445\u043E\u0434\u0430\u043C\u0438, \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u044B \u043F\u0435\u0434\u0438\u0430\u0442\u0440\u0430 \u0438 \u0432\u0440\u0430\u0447\u0430 \u043E\u0431\u0449\u0435\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438."],[2,"\u0410\u043F\u0442\u0435\u043A\u0430",3,62,59,"\u0423\u0433\u043B\u043E\u0432\u043E\u0435 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438, \u0440\u044F\u0434\u043E\u043C \u0441 \u0432\u044B\u0445\u043E\u0434\u043E\u043C \u0438\u0437 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430."],[3,"\u0421\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442",5,46,42,"\u041C\u0430\u0433\u0430\u0437\u0438\u043D \u0434\u043B\u044F \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u043E\u043A\u0443\u043F\u043E\u043A \u0441 \u043E\u0442\u0434\u0435\u043B\u0430\u043C\u0438 \u0441\u0432\u0435\u0436\u0438\u0445 \u043E\u0432\u043E\u0449\u0435\u0439, \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u0431\u043B\u044E\u0434 \u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432 \u0434\u043B\u044F \u0434\u043E\u043C\u0430. \u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430."],[3,"\u041F\u0435\u043A\u0430\u0440\u043D\u044F \u0438 \u043A\u043E\u0444\u0435",2,36,73,"\u041A\u043E\u0444\u0435\u0439\u043D\u044F \u0441 \u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0439 \u0432\u044B\u043F\u0435\u0447\u043A\u043E\u0439 \u0438 \u043B\u0435\u0442\u043D\u0438\u043C\u0438 \u0441\u0442\u043E\u043B\u0438\u043A\u0430\u043C\u0438 \u043D\u0430 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0435 \u0443 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0434\u043E\u043C\u0430."],[3,"\u0424\u0435\u0440\u043C\u0435\u0440\u0441\u043A\u0430\u044F \u043B\u0430\u0432\u043A\u0430",9,9,47,"\u0421\u0435\u0437\u043E\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u044B, \u043E\u0432\u043E\u0449\u0438 \u0438 \u043C\u043E\u043B\u043E\u0447\u043D\u044B\u0435 \u0442\u043E\u0432\u0430\u0440\u044B \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u043C \u0440\u044F\u0434\u0443 \u043D\u0430\u043F\u0440\u043E\u0442\u0438\u0432 \u043F\u0430\u0440\u043A\u0430."],[4,"Wildberries",4,20,63,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0441 \u043F\u0440\u0438\u043C\u0435\u0440\u043E\u0447\u043D\u044B\u043C\u0438. \u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043E\u043D \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432 \u0437\u0430\u043F\u0430\u0434\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430, \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u043E\u0440\u043E\u0436\u043A\u043E\u0439 \u043E\u0442 \u0441\u0430\u0434\u0430."],[4,"Ozon",3,50,59,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0443 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0430\u043B\u043B\u0435\u0438. \u0412\u0445\u043E\u0434 \u0441 \u0443\u043B\u0438\u0446\u044B, \u0431\u0435\u0437 \u043F\u0440\u043E\u0445\u043E\u0434\u0430 \u0447\u0435\u0440\u0435\u0437 \u0436\u0438\u043B\u043E\u0435 \u043B\u043E\u0431\u0431\u0438."],[4,"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0430\u0440\u043A\u0435\u0442",6,85,38,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0438 \u043F\u043E\u0441\u0442\u0430\u043C\u0430\u0442 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0432\u0445\u043E\u0434\u0430 \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E. \u0423\u0434\u043E\u0431\u043D\u043E \u0437\u0430\u0439\u0442\u0438 \u043F\u043E \u043F\u0443\u0442\u0438 \u043A \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443."],[5,"\u041F\u0430\u0440\u043A \u0438 \u0432\u0435\u043B\u043E\u0434\u043E\u0440\u043E\u0436\u043A\u0430",6,13,31,"\u0412\u0434\u043E\u043B\u044C \u0440\u043E\u0449\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430. \u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u043F\u0435\u0442\u043B\u044F \u0432\u0435\u0434\u0451\u0442 \u043A \u0434\u0435\u0442\u0441\u043A\u0438\u043C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u043C."],[5,"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0446\u0435\u043D\u0442\u0440",9,57,25,"\u0411\u0430\u0441\u0441\u0435\u0439\u043D, \u0441\u0442\u0443\u0434\u0438\u044F \u0434\u043B\u044F \u0433\u0440\u0443\u043F\u043F\u043E\u0432\u044B\u0445 \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u0438 \u0437\u0430\u043B \u0441 \u0442\u0440\u0435\u043D\u0430\u0436\u0451\u0440\u0430\u043C\u0438. \u041E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u0432 \u0441\u0430\u043C\u043E\u043C \u0416\u041A \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0440\u0438 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u043A\u0440\u044B\u0448\u0438."],[5,"\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",2,71,77,"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u0430\u043B\u043B\u0435\u044F \u0438 \u0432\u0435\u043B\u043E\u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0432\u0434\u043E\u043B\u044C \u0442\u0440\u0451\u0445 \u0434\u043E\u043C\u043E\u0432. \u0421\u0440\u0435\u0434\u0438 \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u0438 \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u043E\u0432 \u0440\u0430\u0441\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u044B \u0441\u043A\u0430\u043C\u044C\u0438."]],ao=0,oo=0;function v2(){let n=Array.from({length:128},(t,i)=>{let r=i<42?11+i*37%140:21+i*101%555,s=i>=92?369+15*Math.sin(r/110)+i%4*4:i<42?32+i*89%110:i<69?319+Math.sin(i*5)*9:122+i%4*2;return'<circle cx="'+r+'" cy="'+s+'" r="'+(3+i%6)+'" fill="'+["#879f7f","#77936c","#a1b095"][i%3]+'"/>'}).join("");return'<div class="schemeMap"><svg viewBox="0 0 600 400" aria-hidden="true"><rect width="600" height="400" fill="#e7e5d9"/><path fill="#c6d3b6" d="M0 0H157V147H0zM0 264h600v136H0zM167 203h278v73H167z"/>'+Array.from({length:24},(t,i)=>{let r=12+i%8*76,s=19+Math.floor(i/8)*99;return r<160&&s<120||s>210&&r>160&&r<440?"":'<path d="M'+r+" "+s+"h57v58h-14V"+(s+18)+'h-43z" stroke="#cbc8b9" stroke-width="2" fill="#dad6c8"/>'}).join("")+'<path d="M-5 98H152Q170 98 170 113T194 133H600M-1 196H601M487 -9V291M284 0V195M162 0V325M386 0V188Q386 201 398 204L443 224V323M79 152V300M0 300H600" fill="none" stroke="#fffdf7" stroke-width="12"/><path d="M0 148C93 125 86 43 139 0M0 32L137 147L158 185M0 246H596M223 190V315M352 190V315" stroke="#fffdf9" stroke-width="4" fill="none"/><path d="M0 357C210 330 346 382 600 320V400H0" fill="#abc796" stroke="#fffcf0" stroke-width="7"/><path d="M0 376C210 349 346 404 600 339" fill="none" stroke="#fff5dc" stroke-width="5"/>'+n+'<g fill="#9c6842" stroke="#fff" stroke-width="2"><rect x="248" y="258" width="31" height="21" rx="3"/><rect x="284" y="251" width="31" height="26" rx="3"/><rect x="320" y="258" width="31" height="21" rx="3"/></g><rect x="240" y="281" width="120" height="30" fill="#283f38" rx="15"/><text x="300" y="302" font-family="inherit" font-size="17" letter-spacing="1" text-anchor="middle" fill="#fff">RIVA PARK</text></svg>'+lo.map(([t,i,r,s,a],o)=>'<button class="mapPoint" data-act="amenity:'+o+'" style="left:'+s+"%;top:"+a+"%;--pin:"+bm[t]+'" aria-label="'+i+'" title="'+i+'">'+(o+1)+"</button>").join("")+"</div>"}function Mm(){return ao=0,oo=0,'<p class="fiction">\u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u043E\u0433\u043E \u0440\u0430\u0439\u043E\u043D\u0430. \u041E\u0431\u044A\u0435\u043A\u0442\u044B \u0438 \u0432\u0440\u0435\u043C\u044F \u043F\u0435\u0448\u043A\u043E\u043C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p><div class="areaTabs">'+g2.map((n,e)=>'<button data-act="area:'+e+'">'+n+"</button>").join("")+'</div><div class="neighbourhood"><div class="mapbox">'+v2()+'<section id="location" aria-live="polite"></section></div><div class="amenities">'+lo.map(([n,e,t],i)=>'<button data-act="amenity:'+i+'" style="--pin:'+bm[n]+'"><b>'+(i+1)+"</b><span>"+e+"</span><small>"+t+" \u043C\u0438\u043D</small></button>").join("")+"</div></div>"}function Ld(n,e=0){n==="area"?(oo=e,ao=e?lo.findIndex(([u])=>u===e):0):n==="amenity"&&(ao=e);let t=document.querySelector("#modal");t.querySelectorAll(".areaTabs button").forEach((u,d)=>u.setAttribute("aria-pressed",oo===d)),t.querySelectorAll('[data-act^="amenity:"]').forEach(u=>{let d=+u.dataset.act.split(":")[1];u.hidden=oo!==0&&lo[d][0]!==oo,u.setAttribute("aria-pressed",d===ao)});let[i,r,s,a,o,l]=lo[ao];t.querySelector("#location").innerHTML="<div><b>"+r+"</b><span>"+s+" \u043C\u0438\u043D \u043F\u0435\u0448\u043A\u043E\u043C</span></div><p>"+l+"</p>";let c=t.querySelector(".amenities"),h=c.querySelector("[aria-pressed=true]");c.scrollHeight>c.clientHeight&&(n==="area"?c.scrollTop=0:(h.offsetTop<c.scrollTop||h.offsetTop+h.offsetHeight>c.scrollTop+c.clientHeight)&&(c.scrollTop=h.offsetTop))}Jl();var oa=[{name:"\u041A\u043E\u0442\u043B\u043E\u0432\u0430\u043D",title:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430",text:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435 \u0440\u0430\u0437\u043C\u0435\u0447\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u0442\u0440\u0451\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432 \u0438 \u0443\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u0441\u0442\u0435\u043D\u043A\u0438 \u043A\u043E\u0442\u043B\u043E\u0432\u0430\u043D\u0430. \u041F\u043E\u0434 \u043E\u0431\u0449\u0438\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435\u043C \u0434\u043E\u043C\u043E\u0432 \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u0441\u0432\u0430\u0439\u043D\u043E\u0435 \u043F\u043E\u043B\u0435.",detail:"\u041F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0434\u0440\u0435\u043D\u0430\u0436\u043D\u044B\u0435 \u0442\u0440\u0443\u0431\u044B. \u0421\u0442\u0435\u043D\u044B \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0437\u0430\u0449\u0438\u0449\u0430\u044E\u0442 \u043E\u0442 \u0432\u043B\u0430\u0433\u0438 \u0441\u043B\u043E\u0435\u043C \u0433\u0438\u0434\u0440\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u0438."},{name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435",title:"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0435 \u0443\u0440\u043E\u0432\u043D\u0438",text:"\u041D\u0430 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u043D\u043E\u0439 \u043F\u043B\u0438\u0442\u0435 \u0432\u044B\u0440\u0430\u0441\u0442\u0430\u044E\u0442 \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0438 \u0442\u0440\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430. \u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0430\u0436\u0434\u044B\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u043C \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043F\u0440\u043E\u0451\u043C\u044B \u0434\u043B\u044F \u043B\u0438\u0444\u0442\u043E\u0432\u044B\u0445 \u0448\u0430\u0445\u0442.",detail:"\u0412 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0437\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u044B 360 \u043C\u0430\u0448\u0438\u043D\u043E-\u043C\u0435\u0441\u0442, \u0434\u0432\u0430 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u0437\u0434\u0430 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u0438 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u044A\u0435\u0437\u0434 \u0443 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430."},{name:"\u041A\u0430\u0440\u043A\u0430\u0441",title:"\u041C\u043E\u043D\u043E\u043B\u0438\u0442\u043D\u044B\u0439 \u043A\u0430\u0440\u043A\u0430\u0441",text:"\u042D\u0442\u0430\u0436 \u0437\u0430 \u044D\u0442\u0430\u0436\u043E\u043C \u0441\u0442\u0440\u043E\u044F\u0442 \u0441\u0442\u0435\u043D\u044B \u043B\u0435\u0441\u0442\u043D\u0438\u0447\u043D\u044B\u0445 \u043A\u043B\u0435\u0442\u043E\u043A, \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F. \u0423 \u0434\u043E\u043C\u043E\u0432 \u0440\u0430\u0437\u043D\u044B\u0435 \u0432\u044B\u0441\u043E\u0442\u044B \u2014 12, 16 \u0438 14 \u0436\u0438\u043B\u044B\u0445 \u044D\u0442\u0430\u0436\u0435\u0439.",detail:"\u0414\u043E\u043C\u0430 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u043E\u0431\u0449\u0435\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435. \u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043A\u0430\u0440\u043A\u0430\u0441\u0430 \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0433\u0440\u0443\u043F\u043F\u044B \u0438 \u0433\u043E\u0441\u0442\u0438\u043D\u044B\u0435 \u0434\u043B\u044F \u0436\u0438\u0442\u0435\u043B\u0435\u0439."},{name:"\u0424\u0430\u0441\u0430\u0434\u044B",title:"\u041A\u0438\u0440\u043F\u0438\u0447 \u0438 \u0441\u0442\u0435\u043A\u043B\u043E",text:"\u041D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u0435 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u043D\u0430 \u0434\u0432\u0443\u0445 \u0434\u0440\u0443\u0433\u0438\u0445 \u2014 \u0442\u0451\u043C\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438. \u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043E\u043A\u043D\u0430 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0441\u043D\u0438\u0437\u0443 \u0432\u0432\u0435\u0440\u0445.",detail:"\u041A\u043E\u0433\u0434\u0430 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0437\u0430\u043A\u0440\u044B\u0442, \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0441\u0442\u044B\u043A\u0438, \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u044F\u0442 \u043A \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u043C \u0440\u0430\u0431\u043E\u0442\u0430\u043C."},{name:"\u041E\u0442\u0434\u0435\u043B\u043A\u0430",title:"\u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B \u0434\u043E\u043C\u043E\u0432",text:"\u041F\u043E\u0441\u043B\u0435 \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0438 \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u0439 \u0432 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430\u0445 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u043F\u0430\u0440\u043A\u0435\u0442, \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u044B\u0432\u0430\u044E\u0442 \u0432\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u0438. \u0412 \u043B\u043E\u0431\u0431\u0438 \u043F\u043E\u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u0441\u0442\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430 \u0438 \u043B\u0430\u0443\u043D\u0436.",detail:"\u0414\u043B\u044F 168 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u044B \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438. \u041F\u0430\u043B\u0438\u0442\u0440\u044B, \u0441\u0432\u0435\u0442 \u0438 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0432 \u0442\u0440\u0451\u0445\u043C\u0435\u0440\u043D\u044B\u0445 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430\u0445."},{name:"\u0414\u0432\u043E\u0440",title:"\u0421\u0430\u0434 \u0438 \u0431\u0443\u043B\u044C\u0432\u0430\u0440",text:"\u041F\u0435\u0440\u0435\u0434 \u0434\u043E\u043C\u0430\u043C\u0438 \u0432\u044B\u0441\u0430\u0436\u0438\u0432\u0430\u044E\u0442 \u0434\u0435\u0440\u0435\u0432\u044C\u044F, \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0438 \u043F\u0440\u043E\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0438 \u043A \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443. \u041D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0441\u0435\u0442\u043A\u0438, \u0441\u0432\u0435\u0442 \u0438 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F \u0434\u043B\u044F \u043C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B\u0430, \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B\u0430 \u0438 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B\u0430.",detail:"\u0424\u0438\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043B\u0438\u0444\u0442\u044B, \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435, \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u0434\u043E\u043C\u0430. \u0417\u0430\u0442\u0435\u043C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043C\u043E\u0433\u0443\u0442 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0431\u0443\u0434\u0443\u0449\u0438\u043C \u0436\u0438\u0442\u0435\u043B\u044F\u043C."}],wm=[["\u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u0434\u0435\u0442\u044C\u043C\u0438","\u041C\u0435\u0436\u0434\u0443 \u0431\u0430\u0448\u043D\u044F\u043C\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043C\u043E\u0441\u0442. \u0414\u0435\u0442\u0438 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0441\u0442\u0443\u043F\u0435\u043D\u044F\u043C, \u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u043D\u0430\u0441\u0442\u0438\u043B \u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0434\u043D\u0443 \u0438\u0437 \u0433\u043E\u0440\u043E\u043A. \u0420\u044F\u0434\u043E\u043C \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u0435\u0439.","\u041E\u0442\u0434\u044B\u0445 \u0432 \u0442\u0435\u043D\u0438","\u041A\u0440\u043E\u043D\u044B \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u043E\u0442\u0434\u0435\u043B\u044F\u044E\u0442 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u043E\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0437\u043E\u043D\u044B. \u0414\u043E\u0440\u043E\u0436\u043A\u0438 \u0432\u0435\u0434\u0443\u0442 \u043A \u043B\u043E\u0431\u0431\u0438 \u0438 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0443."],["\u041C\u0435\u0441\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0438\u0444\u0442\u043E\u043C","\u0417\u043E\u043D\u0430 A \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0435\u0440\u0432\u043E\u043C\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0443, B \u2014 \u043A\u043E \u0432\u0442\u043E\u0440\u043E\u043C\u0443, C \u2014 \u043A \u0442\u0440\u0435\u0442\u044C\u0435\u043C\u0443. \u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u0434\u0432\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u044B\u043C\u0438 \u043F\u0440\u043E\u0435\u0437\u0434\u0430\u043C\u0438.","\u0417\u0430\u0440\u044F\u0434\u043A\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F","\u041F\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043C\u0435\u0441\u0442\u0430 \u0432 \u043A\u0430\u0436\u0434\u043E\u0439 \u0437\u043E\u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u044B \u0437\u0435\u043B\u0451\u043D\u044B\u043C. \u042D\u0442\u043E \u043C\u0435\u0441\u0442\u0430 \u0441 \u0437\u0430\u0440\u044F\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u043C\u0438 \u2014 \u0432\u0441\u0435\u0433\u043E 36 \u0438\u0437 360. \u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0430."],["\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u043F\u043E \u0430\u043B\u043B\u0435\u0435","\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u0438\u0434\u0451\u0442 \u0432\u0434\u043E\u043B\u044C \u0441\u0430\u0434\u0430, \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0438 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043A \u0442\u0438\u0445\u043E\u043C\u0443 \u0441\u043A\u0432\u0435\u0440\u0443 \u0443 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0434\u043E\u043C\u0430.","\u0412\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","\u041D\u0435\u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0444\u043E\u043D\u0430\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u044E\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0438. \u0421\u043E \u0441\u043A\u0430\u043C\u0435\u0439 \u0432\u0434\u043E\u043B\u044C \u0430\u043B\u043B\u0435\u0438 \u0432\u0438\u0434\u043D\u044B \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u0438, \u0437\u0430 \u043D\u0438\u043C\u0438 \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u0434\u0432\u043E\u0440."],["\u0427\u0435\u0442\u044B\u0440\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u044F\u0441\u0435\u043D\u044C, \u0442\u0451\u043F\u043B\u044B\u0439 \u043E\u0440\u0435\u0445, \u043C\u043E\u0440\u0451\u043D\u044B\u0439 \u0434\u0443\u0431 \u0438\u043B\u0438 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440. \u0424\u0438\u043B\u044C\u0442\u0440 \xAB\u041E\u0442\u0434\u0435\u043B\u043A\u0430\xBB \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 \u043F\u043E\u043C\u043E\u0436\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0432 \u043D\u0443\u0436\u043D\u043E\u0439 \u043F\u0430\u043B\u0438\u0442\u0440\u0435.","\u0427\u0442\u043E \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0442\u0434\u0435\u043B\u043A\u0443","\u0412 \u0431\u0430\u0437\u043E\u0432\u043E\u043C \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u0434\u0432\u0435\u0440\u0438, \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u041C\u0435\u0431\u0435\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0443\u044E \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0443."]];var Id={Box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',Scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',Heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',Plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',Minus:'<path d="M5 12h14"/>',X:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',Maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',Minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',RotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',ChevronLeft:'<path d="m15 18-6-6 6-6"/>',ChevronRight:'<path d="m9 18 6-6-6-6"/>',ChevronDown:'<path d="m6 9 6 6 6-6"/>',ChevronUp:'<path d="m18 15-6-6-6 6"/>',Building2:'<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',Building:'<path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect x="4" y="2" width="16" height="20" rx="2"/>',Eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',Mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',MousePointer2:'<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',Trees:'<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',CircleParking:'<circle cx="12" cy="12" r="10"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',Waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',LayoutGrid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',Check:'<path d="M20 6 9 17l-5-5"/>',CheckCircle2:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',Move3d:'<path d="M5 3v16h16"/><path d="m5 19 6-6"/><path d="m2 6 3-3 3 3"/><path d="m18 16 3 3-3 3"/>',Move:'<path d="M12 2v20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="M2 12h20"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',Expand:'<path d="m15 15 6 6"/><path d="m15 9 6-6"/><path d="M21 16v5h-5"/><path d="M21 8V3h-5"/><path d="M3 16v5h5"/><path d="m3 21 6-6"/><path d="M3 8V3h5"/><path d="M9 9 3 3"/>',Sofa:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M4 18v2"/><path d="M20 18v2"/><path d="M12 4v9"/>',Layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',Layers3:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',Maximize2:'<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',Warehouse:'<path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/><path d="M6 13h12"/><path d="M6 17h12"/>',PanelsTopLeft:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',Play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',Pause:'<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',MapPin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',Menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',ArrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',CircleHelp:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',Circle:'<circle cx="12" cy="12" r="10"/>',Gauge:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',Bookmark:'<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>',Square:'<rect width="18" height="18" x="3" y="3" rx="2"/>',Split:'<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',DoorOpen:'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',BedDouble:'<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',Bath:'<path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',CookingPot:'<path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="m4 8 16-4"/><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>',LandPlot:'<path d="m12 8 6-3-6-3v10"/><path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"/><path d="m6.49 12.85 11.02 6.3"/><path d="M17.51 12.85 6.5 19.15"/>',Ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',SlidersHorizontal:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',ScanLine:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',House:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',Sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',View:'<path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"/><path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"/><circle cx="12" cy="12" r="1"/><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"/>',Image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',Compass:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',Car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',Hand:'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',MoveHorizontal:'<path d="m18 8 4 4-4 4"/><path d="M2 12h20"/><path d="m6 8-4 4 4 4"/>',Rotate3d:'<path d="M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"/><path d="m15.194 13.707 3.814 1.86-1.86 3.814"/><path d="M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"/>',GalleryHorizontalEnd:'<path d="M2 7v10"/><path d="M6 5v14"/><rect width="12" height="18" x="10" y="3" rx="2"/>',Armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',ListFilter:'<path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>',SquareDashedMousePointer:'<path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"/><path d="M5 3a2 2 0 0 0-2 2"/><path d="M19 3a2 2 0 0 1 2 2"/><path d="M5 21a2 2 0 0 1-2-2"/><path d="M9 3h1"/><path d="M9 21h2"/><path d="M14 3h1"/><path d="M3 9v1"/><path d="M21 9v2"/><path d="M3 14v1"/>',PanelTop:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>'};Object.assign(Id,{ArrowUpRight:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',Footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>',PanelsTopLeft:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',Info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',ConciergeBell:'<path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"/><path d="M20 16a8 8 0 1 0-16 0"/><path d="M12 4v4"/><path d="M10 4h4"/>',ArrowUpDown:'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',Paintbrush:'<path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/>',LampDesk:'<path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"/><path d="m14.207 4.793-3.414 3.414"/><path d="M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"/>',Vault:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/><path d="m7.9 7.9 2.7 2.7"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/><path d="m13.4 10.6 2.7-2.7"/><circle cx="7.5" cy="16.5" r=".5" fill="currentColor"/><path d="m7.9 16.1 2.7-2.7"/><circle cx="16.5" cy="16.5" r=".5" fill="currentColor"/><path d="m13.4 13.4 2.7 2.7"/><circle cx="12" cy="12" r="2"/>',KeyRound:'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',ShieldCheck:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',Sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',SwatchBook:'<path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"/><path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"/><path d="M 7 17h.01"/><path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"/>',PanelTopOpen:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="m15 14-3 3-3-3"/>',DoorClosed:'<path d="M10 12h.01"/><path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/>',ArrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',PanelLeftOpen:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',Aperture:'<circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/>',Elevator:'<rect width="13" height="19" x="2" y="3" rx="1.5"/><path d="M8.5 3V22M18 9l2-3 2 3M18 15l2 3 2-3"/>'});Ja();var Pe=n=>document.querySelector(n),da=n=>[...document.querySelectorAll(n)],Ri=Pe("#app"),Kt=Pe("#screen"),ms=Pe("#points"),xo=Pe("#tools"),Li=Pe("#bottom"),Lr=Pe("#landscape"),Cc=Pe("#frame"),r0=Pe("#faces"),o0=Pe("#world"),Ai=Pe("#modal"),yi=Pe("#panel"),kn=Pe("#tip"),Se=n=>'<svg class="i" aria-hidden="true" viewBox="0 0 24 24">'+Id[n]+"</svg>",Te=(n,e,t="",i="")=>'<button type="button" class="'+t+'" data-act="'+n+'" '+(i?'aria-label="'+i+'" title="'+i+'"':"")+">"+e+"</button>",Wt=(n,e,t,i="")=>Te(n,Se(e),"circle glass "+i,t),oi=(n,e,t)=>Math.max(e,Math.min(n,t)),nr=matchMedia("(prefers-reduced-motion: reduce)").matches,yo=1672,_o=941,go=1,qi=0,us=0,_n=!1,ls=!1,De="overview",Ft=2,kt=8,gt=In(2,8,0),ae,jd,It=-1,cs=0,Ir=!1,Dc=0,bo=2,tr=new Set,Mo=0,s0=0,gs=!1,Dr="",Ci={b:0,rooms:0,f:0,finish:0};try{tr=new Set(JSON.parse(localStorage.getItem("riva-stars-v1")||"[]").filter(n=>Yn[n-1]))}catch{}var To=()=>{Pe("#favnum").hidden=tr.size===0,Pe("#favnum").textContent=tr.size,da('[data-act^="fav:"]').forEach(n=>{let e=tr.has(+n.dataset.act.split(":")[1]);n.classList.toggle("saved",e),n.setAttribute("aria-pressed",e),n.title=e?"\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E":"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",n.ariaLabel=n.title,n.querySelector("span")&&(n.querySelector("span").textContent=e?"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C":"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435")})};function X2(n){tr.has(n)?tr.delete(n):tr.add(n);try{localStorage.setItem("riva-stars-v1",JSON.stringify([...tr]))}catch{}To(),Dr==="favs"&&rp()}function Eo(n){Pe("#live").textContent=n}document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=Se(n.dataset.icon));To();var Qd=(n,e="")=>'<div class="pic pic'+n+" "+e+'" role="img" aria-label="'+Js[n].title+'"></div>',Ji=n=>'<div class="eyebrow">'+n+"</div>",rr=n=>Te("back",Se("ChevronLeft")+n,"glass back"),fa=(n,e="Mouse")=>'<div class="hint">'+Se(e)+n+"</div>",Ao=n=>'<nav class="dock" aria-label="\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430">'+n.map(([e,t,i,r])=>Te(e,Se(t)+"<span>"+i+"</span>",r?"active":"")).join("")+"</nav>",ep=()=>Ao([["lobby","DoorOpen","\u041B\u043E\u0431\u0431\u0438",De==="lobby"],["overview","Building2","\u041A\u043E\u0440\u043F\u0443\u0441\u0430",De==="overview"],["estate","Box","3D-\u0432\u0438\u0434",De==="estate"&&It<0],["place:0","Trees","\u0414\u0432\u043E\u0440",It===0&&De==="estate"],["place:1","CircleParking","\u041F\u0430\u0440\u043A\u0438\u043D\u0433",It===1&&De==="estate"]]),bn=(n=!0,e=!0)=>{xo.innerHTML=(n?'<div class="tool-stack">'+Wt("zoom:1","Plus","\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C")+Wt("zoom:-1","Minus","\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C")+(e?Wt("reset","RotateCcw","\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441","reset"):"")+"</div>":"")+Wt("fullscreen",document.fullscreenElement?"Minimize":"Maximize",document.fullscreenElement?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D","fullscreen")},Ot=1,Pi=[yo/2,_o/2],ai=1,fo=0,mo=0,ir=0,xi=!1,ua=yo,ds=_o,ps=wt,q2=[{n:1,levels:12,mark:[169,755],poly:"47,975 47,585 69,570 227,557 293,593 293,975"},{n:2,levels:16,mark:[452,683],poly:"298,973 298,469 318,456 546,444 594,456 618,513 618,973"},{n:3,levels:14,mark:[738,738],poly:"620,974 620,581 650,543 828,531 866,543 866,974"}];function l0(){xi=innerWidth<innerHeight,ua=xi?898:yo,ds=xi?1752:_o,ps=xi?q2:wt,Cc.classList.toggle("tall",xi),Cc.style.width=ua+"px",Cc.style.height=ds+"px",r0.setAttribute("viewBox","0 0 "+ua+" "+ds),r0.innerHTML=ps.map(n=>'<polygon data-tower="'+n.n+'" points="'+n.poly+'"/>').join("")+(xi?'<path data-place="0" fill="transparent" style="cursor:pointer" d="M629 1025h136v100H629z"/><path data-place="1" fill="transparent" style="cursor:pointer" d="M794 1022h104v111H794z"/>':'<path data-place="0" fill="transparent" style="cursor:pointer" d="M1190 650h205v90h-205z"/><path data-place="1" fill="transparent" style="cursor:pointer" d="M1460 645h118v85h-118z"/>')}function tp(){return Math.max(innerWidth/ua,innerHeight/ds)}function wo(){let n=innerWidth,e=innerHeight;ai=tp()*Ot,fo=oi(n/2-Pi[0]*ai,n-ua*ai,0),mo=oi(e/2-Pi[1]*ai,e-ds*ai,0),Pi=[(n/2-fo)/ai,(e/2-mo)/ai],Cc.style.transform="translate3d("+fo+"px,"+mo+"px,0) scale("+ai+")";for(let r of ps)c0(r.n,r.mark[0]*ai+fo,r.mark[1]*ai+mo);let t=Pe('[data-act="zoom:-1"]'),i=Pe('[data-act="reset"]');t&&(t.disabled=Ot<=1.001),i&&(i.hidden=Ot<1.005),Pe('[data-act="zoom:1"]')&&(Pe('[data-act="zoom:1"]').disabled=Ot>=2.999)}function c0(n,e,t){let i=Pe("#mark"+n);if(!i)return;i.style.left=e+"px",i.style.top=t+"px";let r=xi&&De==="overview"?18:42;i.hidden=e<r||e>innerWidth-r||t<75||t>innerHeight-65,!i.hidden&&De==="overview"&&xi&&(i.style.left=oi(e,50,innerWidth-50)+"px")}function Oc(n,e,t,i=420){cancelAnimationFrame(ir);let[r,s]=Pi,a=Ot,o=performance.now();function l(c){let h=nr||i===0?1:1-Math.pow(1-oi((c-o)/i,0,1),3);Ot=a+(n-a)*h,Pi=[r+(e-r)*h,s+(t-s)*h],wo(),h<1&&(ir=requestAnimationFrame(l))}ir=requestAnimationFrame(l)}function Co(n=!1){let e=ua/2,t=ds/2-(ds-innerHeight/tp())*(xi?.13:.31);if(n)return Oc(1,e,t);Ot=1,Pi=[e,t],wo()}function h0(n){let e=ps.reduce((i,r)=>Math.abs(r.mark[0]-Pi[0])<Math.abs(i.mark[0]-Pi[0])?r:i,ps[0]),t=ps[(e.n-1+n+3)%3];Oc(Math.max(Ot,xi?1.85:1.55),...t.mark,640)}function Ro(n){s0=n||0,da("#faces polygon, #points .pin").forEach(e=>e.classList.toggle("over",Number(e.dataset.tower)===s0))}function u0(){ms.innerHTML=wt.map(n=>'<div class="pin-wrap" id="mark'+n.n+'"><button class="pin" data-act="tower:'+n.n+'" data-tower="'+n.n+'" aria-label="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0440\u043F\u0443\u0441 '+n.n+'">\u041A\u043E\u0440\u043F\u0443\u0441 '+n.n+"<i>"+Se("Plus")+"</i></button></div>").join("")}var On=new Map,et=null,d0=()=>{let[n,e]=[...On.values()];return Math.hypot(n[0]-e[0],n[1]-e[1])};Lr.addEventListener("pointerdown",n=>{n.button===0&&(cancelAnimationFrame(ir),Lr.setPointerCapture(n.pointerId),On.set(n.pointerId,[n.clientX,n.clientY]),On.size===1?et={x:n.clientX,y:n.clientY,c:Pi.slice(),z:Ot,t:+n.target.dataset.tower,p:n.target.dataset.place,moved:!1}:On.size===2&&(et.start=d0(),et.z=Ot,et.moved=!0))});Lr.addEventListener("pointermove",n=>{if(!On.has(n.pointerId))return;if(On.set(n.pointerId,[n.clientX,n.clientY]),On.size>1){Ot=oi(et.z*d0()/et.start,1,3),wo();return}if(et.start)return;let e=n.clientX-et.x,t=n.clientY-et.y;if(et.orbit||Ot===1&&innerWidth/innerHeight>1.1&&Math.abs(e)>28){et.orbit?(ae==null?void 0:ae.mode)==="estate"&&ae.rotate((et.prevX-n.clientX)*.006,(n.clientY-et.prevY)*.003):(et.orbit=!0,et.moved=!0,ip()),et.prevX=n.clientX,et.prevY=n.clientY;return}Math.abs(e)+Math.abs(t)>5&&(et.moved=!0),et.moved&&(Ro(0),Lr.classList.add("dragging"),Pi=[et.c[0]-e/ai,et.c[1]-t/ai],wo())});function p0(n){On.delete(n.pointerId),!(!et||On.size)&&(Lr.classList.remove("dragging"),!et.moved&&n.type==="pointerup"?et.t?Yi("tower:"+et.t):et.p!==void 0&&Yi("place:"+et.p):Ot===1&&innerWidth/innerHeight<.95&&Co(!0),et=null)}Lr.addEventListener("pointerup",p0);Lr.addEventListener("pointercancel",p0);Lr.addEventListener("wheel",n=>{n.preventDefault();let e=oi(Ot*Math.exp(-n.deltaY*.0015),1,3),t=(1/Ot-1/e)/tp();Oc(e,Pi[0]+(n.clientX-innerWidth/2)*t,Pi[1]+(n.clientY-innerHeight/2)*t,110)},{passive:!1});function Ki(n,e){clearTimeout(Mo),cancelAnimationFrame(ir),gs=!1,Ri.classList.remove("opening","focusmode","garage","firstLook","approach","inspecting"),_n=!1,ls=!1,De=n,Ri.dataset.view=De,Kt.setAttribute("aria-label",e),kn.hidden=!0,ms.className="",Kt.innerHTML=ms.innerHTML=Li.innerHTML="",xo.innerHTML="",yi.open&&yi.close(),Dr="",Eo(e)}var So=Pe("#hall"),pa=Pe("#entrance"),Rc=[[.321,.563],[.612,.486],[.828,.551]],Fc=.577,Uc=null;function zc(){let n=innerWidth,e=innerHeight,t=Math.max(n/yo,e/_o),i=yo*t,r=_o*t,s=oi(n/2-Fc*i,n-i,0),a=(e-r)*.5;pa.style.cssText="width:"+i+"px;height:"+r+"px;left:"+s+"px;top:"+a+"px",So.classList.toggle("draggable",i-n>45);for(let o=0;o<3;o++){let[l,c]=Rc[o],h=Pe("#spot"+o);if(!h)continue;let u=s+i*l,d=a+r*c,p=o===1?101:n>850?90:27;h.style.left=oi(u,p,n-p)+"px",h.style.top=d+"px",h.hidden=u<p-75||u>n-p+75}}function Xd(n){let e=(innerWidth/2-parseFloat(pa.style.left))/parseFloat(pa.style.width),t=Rc.reduce((a,[o],l)=>Math.abs(o-e)<Math.abs(Rc[a][0]-e)?l:a,0),i=Rc[(t+n+3)%3][0],r=performance.now();cancelAnimationFrame(ir);let s=a=>{let o=nr?1:1-(1-oi((a-r)/510,0,1))**3;Fc=e+(i-e)*o,zc(),o<1&&(ir=requestAnimationFrame(s))};ir=requestAnimationFrame(s)}So.addEventListener("pointerdown",n=>{if(n.button!==0)return;let e=parseFloat(pa.style.width);cancelAnimationFrame(ir),So.setPointerCapture(n.pointerId),Uc={x:n.clientX,center:(innerWidth/2-parseFloat(pa.style.left))/e,w:e}});So.addEventListener("pointermove",n=>{if(!Uc)return;let{w:e,x:t,center:i}=Uc;Fc=oi(i+(t-n.clientX)/e,innerWidth/2/e,1-innerWidth/2/e),zc()});So.addEventListener("lostpointercapture",()=>Uc=null);function Y2(){Ki("lobby","\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438 Riva Park"),ae==null||ae.hide(),It=-1,Ir=!1,Fc=.577,Kt.innerHTML='<div class="intro arrival">'+Ji("\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0438 \u0443 \u043F\u0430\u0440\u043A\u0430")+"<h1>\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438</h1>"+Te("about","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435"+Se("ArrowUpRight"),"aboutlink")+'</div><div class="hall-swipe">'+Wt("look:-1","ChevronLeft","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u0441\u043B\u0435\u0432\u0430")+Wt("look:1","ChevronRight","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u0441\u043F\u0440\u0430\u0432\u0430")+"</div>",ms.innerHTML=[["lounge","\u041B\u0430\u0443\u043D\u0436"],["lift","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436"],["service","\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 24/7"]].map(([n,e],t)=>'<div class="spot" id="spot'+t+'" style="--i:'+t+'">'+Te(n,t===1?Se("Elevator")+e+"<i>"+Se("ArrowRight")+"</i>":"<i>"+Se("Plus")+"</i><span>"+e+"</span>","glass detailspot "+(t===1?"lift":"miniSpot"),e)+"</div>").join(""),Li.innerHTML=ep(),bn(!1),zc()}var hs=-1,qd=-1,Pc,$e,Lc=-1,Yd=n=>"00:"+String(Math.floor(n)).padStart(2,"0");function ha(n=!1,e=0){Ki("film","\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430 \u0434\u043E Riva Park"),It=-1,hs=-1,Pc=null,qd=Lc=-1,Kt.innerHTML='<section class="filmcopy"><div class="eyebrow" id="chapterCount"></div><h1 id="chapterTitle"></h1><p id="chapterText"></p></section>',Li.innerHTML='<nav class="cinema interactive" aria-label="\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park"><div class="timeline">'+Wt("pauseFilm","Pause","\u041F\u0430\u0443\u0437\u0430")+'<time id="elapsed">00:00</time><input type="range" aria-label="\u0412\u0440\u0435\u043C\u044F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438 \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0430\u0445" id="scrub" min="0" max="'+xn+'" step=".01" value="0"><time>'+Yd(xn)+"</time>"+Te("inspectFilm",Se("Rotate3d")+"<span>\u041E\u0441\u043C\u043E\u0442\u0440</span> 4D","glass pill inspectButton","\u041E\u0441\u043C\u043E\u0442\u0440 4D")+'</div><div class="jump">'+$n.map((r,s)=>Te("jump:"+s,"<i></i><span>"+r[2]+"</span>","",r[1]+", "+Yd(r[0]))).join("")+"</div></nav>",$e={mode:Pe(".inspectButton"),slider:Pe("#scrub"),title:Pe("#chapterTitle"),count:Pe("#chapterCount"),text:Pe("#chapterText"),pause:Pe(".timeline button"),buttons:da(".jump button"),time:Pe("#elapsed"),back:Pe("#horizon"),copy:Pe(".filmcopy")};let t;$e.slider.addEventListener("pointerdown",()=>{ae!=null&&ae.film&&(t=ae.paused,ae.filmTime(ae.time,!0))});function i(){ae!=null&&ae.film&&t!==void 0&&(ae.filmTime(+$e.slider.value,t),t=void 0)}$e.slider.addEventListener("pointerup",i),$e.slider.addEventListener("pointercancel",i),$e.slider.addEventListener("lostpointercapture",i),$e.slider.oninput=()=>{ae!=null&&ae.film&&ae.filmTime(+$e.slider.value,ae.paused)},f0(e),Fn({inspect:n,time:e}).catch(r=>{console.warn("3D",r),De==="film"&&Pr()})}function f0(n){var s,a,o;if(De!=="film")return;let e=0;for(;e<$n.length-1&&n>=$n[e+1][0];)e++;if(e!==hs){hs=e;let l=$n[e];$e.title.textContent=l[1],$e.count.textContent="\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E   /   0"+(e+1)+" \u0438\u0437 0"+$n.length,$e.text.textContent=l[3],$e.buttons.forEach((c,h)=>{c.setAttribute("aria-current",h===hs?"step":"false"),c.classList.toggle("seen",h<hs)}),nr||((s=$e.transition)==null||s.cancel(),$e.transition=(o=(a=$e.copy).animate)==null?void 0:o.call(a,[{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:540,easing:"cubic-bezier(.24,.54,.27,1)"}))}Math.floor(n)!==qd&&(qd=Math.floor(n),$e.time.textContent=Yd(n));let t=!!(ae!=null&&ae.inspecting);t!==$e.inspect&&($e.inspect=t,Ri.classList.toggle("inspecting",t),$e.mode.setAttribute("aria-pressed",String(t)),$e.mode.innerHTML=t?Se("Play")+"\u041A \u0440\u043E\u043B\u0438\u043A\u0443":Se("Rotate3d")+"<span>\u041E\u0441\u043C\u043E\u0442\u0440</span> 4D",$e.mode.ariaLabel=$e.mode.title=t?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0440\u043E\u043B\u0438\u043A\u0443":"\u041E\u0441\u043C\u043E\u0442\u0440 4D",t?(xo.innerHTML='<div class="tool-stack">'+Wt("zoom:1","Plus","\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C")+Wt("zoom:-1","Minus","\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C")+Wt("reset","RotateCcw","\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441","reset")+"</div>",Eo("\u041E\u0441\u043C\u043E\u0442\u0440 4D. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430. \u041F\u043E\u043B\u0437\u0443\u043D\u043E\u043A \u043C\u0435\u043D\u044F\u0435\u0442 \u044D\u0442\u0430\u043F \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430.")):xo.innerHTML=""),t?$e.text.textContent="\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430. \u041C\u0435\u043D\u044F\u0439\u0442\u0435 \u0432\u0440\u0435\u043C\u044F \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 \u0432\u043D\u0438\u0437\u0443.":Pc!==(ae==null?void 0:ae.paused)&&($e.text.textContent=$n[e][3]);let i=!!(ae!=null&&ae.paused);Pc!==i&&(Pc=i,$e.pause.innerHTML=Se(i?"Play":"Pause"),$e.pause.title=$e.pause.ariaLabel=i?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430");let r=+(n<6.56);r!==Lc&&(Lc=r,$e.back.style.setProperty("--dawn",Lc)),$e.slider.value=n,$e.slider.style.setProperty("--done",(n/xn*100).toFixed(2)+"%")}function Z2(n){let[e,t,i,r]=qa[n-1];Ki("sports",e+" \u043D\u0430 \u043A\u0440\u044B\u0448\u0435 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n),It=-1,Kt.innerHTML=rr("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<section class="intro compact roofTitle">'+Ji("\u041A\u0440\u044B\u0448\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n)+"<h2>"+e+"</h2><p>"+r+" \xB7 "+i+"</p>"+Te("roofInfo:"+n,Se("Info")+"\u041E \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435","glass pill")+"</section>",Li.innerHTML=Ao(qa.map(([s],a)=>["sports:"+(a+1),"Circle",s,a+1===n])),bn(),Fn({court:n})}function J2(n){let[e,t,i,r]=qa[n-1];return Zi("\u041A\u0440\u044B\u0448\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n,e)+"<h3>"+i+" \xB7 "+r+"</h3><p>"+t+'</p><h3 class="spaced">\u041D\u0430\u0434 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u043E\u043C</h3><p class="description">\u041F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0435 \u0441\u0435\u0442\u043A\u0438. \u041F\u043E \u0443\u0433\u043B\u0430\u043C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0438, \u043F\u043E \u043A\u0440\u0430\u044F\u043C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u044B \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0443 \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435.</p><div class="architecture">'+qa.map(([s],a)=>Te("sports:"+(a+1),"\u041A\u043E\u0440\u043F\u0443\u0441 "+(a+1)+"<span>"+s+"</span>"+Se(a===n-1?"Eye":"ArrowUpRight"))).join("")+"</div>"+Te("tower:"+n,Se("Building2")+"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436 \u0432 \u043A\u043E\u0440\u043F\u0443\u0441\u0435 "+n,"solid dark callout")+'<p class="note">\u041A\u043E\u043D\u0446\u0435\u043F\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0437\u043E\u043D \u0443\u0441\u043B\u043E\u0432\u043D\u044B.</p>'}function Pr(n=!1){Ki("overview","\u041E\u0431\u0437\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430"),ae==null||ae.hide(),It=-1,Ir=!1,l0(),u0(),bn(),n&&Ri.classList.add("firstLook"),Kt.innerHTML='<div class="intro">'+Ji("\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0438 \u0443 \u043F\u0430\u0440\u043A\u0430")+"<h1>Riva Park</h1>"+fa("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u0440\u043F\u0443\u0441 \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430")+'</div><div class="swipe">'+Wt("move:-1","ChevronLeft","\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441")+Wt("move:1","ChevronRight","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441")+"</div>",Kt.innerHTML+=Te("film",Se("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 "+xn+" \u0441\u0435\u043A\u0443\u043D\u0434\u044B","glass pill replayFilm"),Li.innerHTML=ep(),Co(),Ro(0)}function K2(){if(De!=="film")return;if(nr){Pr();return}let n=o0.querySelector("video:not([hidden]),canvas:not([hidden])"),e;try{if(n){let t=document.createElement("canvas"),i=getComputedStyle(n);t.width=n.videoWidth||n.width,t.height=n.videoHeight||n.height,t.getContext("2d").drawImage(n,0,0),t.className="handover",t.style.objectFit=i.objectFit,t.style.objectPosition=i.objectPosition,t.setAttribute("aria-hidden","true"),e=t}}catch{}if(Pr(),e&&e.animate){Ri.append(e);let t=e.animate([{opacity:1},{opacity:0}],{duration:860,easing:"cubic-bezier(.36,0,.2,1)"});t.onfinish=t.oncancel=()=>e.remove()}}function $2(){return jd||(jd=Promise.resolve().then(()=>($m(),Km)).then(({Stage:n})=>ae=new n(o0,{click:Yi,pinPosition:c0,hover:ax,rooms:ix,room:nx,frame:f0,finish:K2}))),jd}var a0=0;async function Fn(n={}){let e=De,t=++a0;ae||await $2(),!(e!==De||t!==a0)&&(De==="tower"&&!gs&&(n.play=!1),ae.show({view:De,b:Ft,f:kt,home:gt,place:It,room:cs,...n}),De==="tower"&&ls&&ae.facade(!0))}function ip(n=-1){if(n===1)return m0(1,0);Ki("estate","\u041C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430"),It=n,Ir=!0,It<0&&u0(),Kt.innerHTML=(It>=0?rr("\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B"):"")+'<div class="intro compact">'+Ji(It<0?"3D-\u043C\u043E\u0434\u0435\u043B\u044C":"Riva Park")+"<h2>"+(It<0?"\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B":Js[It].title)+"</h2>"+fa("\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C","Rotate3d")+"</div>",Kt.innerHTML+=Te("sports:1",Se("ArrowUpRight")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","glass pill roofLink"),Li.innerHTML=ep(),bn(),Fn()}var Ic=["A","B","C"];function m0(n,e){Ki("estate","\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433, \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+n),It=1,go=n,qi=e,Ir=!0,Ri.classList.add("garage"),bn(),Kt.innerHTML=rr("\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B")+'<div class="deckSelector glass interactive" aria-label="\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430">'+[1,2,3].map(t=>Te("deck:"+t,"\u2212"+t,go===t?"current":"","\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+t)).join("")+'</div><div class="intro compact"><div id="deckTitle"></div><button class="pill glass parkingInfo" data-act="place:1">'+Se("Info")+"\u041E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0435</button></div>",g0(),Fn({deck:go,zone:qi})}function g0(){let n=(go-1)*120+Math.max(0,qi-1)*40+1;Pe("#deckTitle").innerHTML=Ji("\u041F\u0430\u0440\u043A\u0438\u043D\u0433 \xB7 \u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+go)+"<h2>"+(qi?"\u0417\u043E\u043D\u0430 "+Ic[qi-1]+" \xB7 \u041A\u043E\u0440\u043F\u0443\u0441 "+qi:"360 \u043C\u0435\u0441\u0442")+"</h2><p>"+(qi?"\u041C\u0435\u0441\u0442\u0430 "+n+"\u2013"+(n+39)+" \xB7 4 \u0441 \u0437\u0430\u0440\u044F\u0434\u043A\u043E\u0439":"120 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 \xB7 12 \u0441 \u0437\u0430\u0440\u044F\u0434\u043A\u043E\u0439")+"</p>",ms.innerHTML=qi?"":Ic.map((e,t)=>'<div class="pin-wrap garagePin" id="mark'+(t+1)+'">'+Te("zone:"+(t+1),e,"glass circle","\u0417\u043E\u043D\u0430 "+e+", \u043A\u043E\u0440\u043F\u0443\u0441 "+(t+1))+"</div>").join(""),Li.innerHTML=Ao([["zone:0","LayoutGrid","\u0412\u0441\u0435 \u0437\u043E\u043D\u044B",!qi],...Ic.map((e,t)=>["zone:"+(t+1),"Car","\u0417\u043E\u043D\u0430 "+e,qi===t+1])])}function Q2(n){qi=n,g0(),ae==null||ae.garageZone(n),Eo(Pe("#deckTitle").textContent)}function v0(n,e=!1){us=n,It=-1;let t=oa[n];Ki("build","\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430. "+t.title),_n=e&&n<oa.length-1,Kt.innerHTML=rr("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<div class="intro compact buildingStory">'+Ji("\u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \xB7 \u042D\u0442\u0430\u043F "+(n+1)+" \u0438\u0437 6")+"<h2>"+t.title+"</h2><p>"+t.text+'</p><div class="row">'+Te("report",Se("Info")+"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435","glass pill")+(us===5?Te("estate","\u041A\u0432\u0430\u0440\u0442\u0430\u043B \u0432 3D","solid"):Te("playBuild",Se(_n?"Pause":"Play")+(_n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437"),"glass pill auto"))+"</div></div>",Li.innerHTML='<nav class="stages interactive" aria-label="\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430">'+oa.map((i,r)=>Te("build:"+r,"<i></i>"+i.name,r===n?"current":r<n?"before":"")).join("")+"</nav>",bn(),Fn({phase:us}),x0()}function x0(){clearTimeout(Mo),_n&&(Mo=setTimeout(()=>{De==="build"&&_n&&v0(us+1,!0)},6500))}function y0(){_n=!_n,Pe(".auto").innerHTML=Se(_n?"Pause":"Play")+(_n?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437"),x0()}function ex(){let n=oa[us];return Zi("\u042D\u0442\u0430\u043F "+(us+1)+" \u0438\u0437 6",n.title)+"<p>"+n.text+'</p><p class="description">'+n.detail+'</p><h3 class="spaced">\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</h3><div class="architecture">'+oa.map((e,t)=>Te("build:"+t,Se(t===us?"Eye":"Layers")+e.title)).join("")+'</div><p class="note">\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0430\u0431\u043E\u0442 \u0432 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 Riva Park. \u0421\u0440\u043E\u043A\u0438 \u0438 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u044C \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043E\u0442\u0440\u0430\u0436\u0430\u0435\u0442.</p>'}function tx(){return'<div class="benefits">'+qf.map(([n,e,t],i)=>'<div class="benefit" style="--i:'+i+'">'+Qd(n)+"<div><h3>"+e+"</h3><p>"+t+"</p></div></div>").join("")+Te("skip","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436","solid")+"</div>"}var fs=()=>wt[Ft-1].levels;function Zd(n,e=!0){De==="overview"&&(Ir=!1),De==="estate"&&(Ir=!0);let t=De==="overview",i=ps[n-1],r=t?[(fo+ai*i.mark[0])/innerWidth,(mo+ai*(xi?i.mark[1]:591-i.levels*15.3))/innerHeight,i.levels*(xi?33:31)*ai/innerHeight]:null;Ft=n,kt=oi(kt,1,fs()),Ki("tower","\u041A\u043E\u0440\u043F\u0443\u0441 "+Ft),gs=e,bn(!1),t&&e&&Ri.classList.add("approach"),Kt.innerHTML=rr("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<div class="intro compact">'+Ji("Riva Park")+"<h2>\u041A\u043E\u0440\u043F\u0443\u0441 "+Ft+"</h2><p>"+fs()+" \u044D\u0442\u0430\u0436\u0435\u0439 \xB7 "+Kl(fs()*4)+'</p><div class="row">'+Te("facade",Se("Building2")+"<span>\u0424\u0430\u0441\u0430\u0434</span>","glass pill facade","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0444\u0430\u0441\u0430\u0434")+Te("replay",Se("Play")+"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","glass pill replay","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E")+'</div></div><div id="floorBox"></div>',e?(Ri.classList.add("opening"),Pe("#floorBox").innerHTML=tx(),Mo=setTimeout(()=>{De==="tower"&&gs&&Nc()},nr?5300:7200)):Nc(),Fn({play:e,anchor:r})}function Nc(){clearTimeout(Mo),gs=!1,Ri.classList.remove("opening"),ae==null||ae.finishOpening();let n=Pe("#floorBox");n&&(n.innerHTML='<div class="levels"><h3>\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u0442\u0430\u0436</h3><div class="floorlist interactive">'+Array.from({length:fs()},(e,t)=>fs()-t).map(e=>Te("floor:"+e,e,"level","\u042D\u0442\u0430\u0436 "+e)).join("")+"</div></div>",Li.innerHTML=fa("\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u044D\u0442\u0430\u0436 \u0434\u043E\u043C\u0430","MousePointer2"),Eo("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u0442\u0430\u0436 \u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u043B\u0438 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435"))}function Jd(n){let e=De==="tower"&&!nr;kt=oi(n,1,fs()),Ki("floor","\u041A\u043E\u0440\u043F\u0443\u0441 "+Ft+", \u044D\u0442\u0430\u0436 "+kt),bn(),ms.classList.toggle("separating",e),Kt.innerHTML=rr("\u041A \u043A\u043E\u0440\u043F\u0443\u0441\u0443")+'<div class="intro compact">'+Ji("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ft)+'<div class="row"><h2>\u042D\u0442\u0430\u0436 '+kt+'</h2><div class="row step">'+Wt("floor:"+(kt-1),"ChevronDown","\u042D\u0442\u0430\u0436 \u043D\u0438\u0436\u0435","prev")+Wt("floor:"+(kt+1),"ChevronUp","\u042D\u0442\u0430\u0436 \u0432\u044B\u0448\u0435","next")+"</div></div><p>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0439\u0442\u0438</p></div>",Pe(".prev").disabled=kt===1,Pe(".next").disabled=kt===fs(),ms.innerHTML=yr.map((t,i)=>{let r=In(Ft,kt,i);return'<div class="pin-wrap flatmark" id="mark'+(i+1)+'">'+Te("home:"+r.num,"<strong>"+r.areaText+"</strong><span>\u2116 "+r.num+" \xB7 "+r.label+'</span><span class="finishLabel">'+r.design.name+"</span>","flatpin glass")+"</div>"}).join(""),Li.innerHTML=fa("\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u043B\u0430\u043D","Rotate3d"),Fn()}function ix(n){Li.innerHTML=Ao(n.map(({name:e,icon:t},i)=>["room:"+i,t,e,Dc===i]))}function nx(n){var r;Dc=n;let e=da('#bottom [data-act^="room:"]');e.forEach((s,a)=>{s.classList.toggle("active",a===n),s.setAttribute("aria-pressed",String(a===n))});let t=e[n];if(!t)return;Eo(t.textContent);let i=t.parentNode;i.scrollWidth>i.clientWidth&&((r=i.scrollTo)==null||r.call(i,{left:t.offsetLeft-(i.clientWidth-t.clientWidth)/2,behavior:nr?"instant":"smooth"}))}function vo(n,e=!1){gt=Yn[n-1],Ft=gt.b,kt=gt.f,e||(Dc=0),cs=Dc,Ki("walk","\u0412\u043D\u0443\u0442\u0440\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u2116 "+n),bn(),Kt.innerHTML=rr("\u041A \u044D\u0442\u0430\u0436\u0443")+'<div class="intro compact residence">'+Ji("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ft+" \xB7 \u042D\u0442\u0430\u0436 "+kt)+"<h2>\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n+"</h2><p>"+gt.name+" \xB7 "+gt.areaText+" \xB7 \xAB"+gt.design.name+'\xBB</p><div class="row">'+Te("finish",Se("SwatchBook")+"\u041E\u0442\u0434\u0435\u043B\u043A\u0430","glass pill")+Te("plan",Se("LandPlot")+"\u041F\u043B\u0430\u043D","glass pill")+Wt("fav:"+n,"Heart","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","star")+'</div></div><div class="walkguide glass">'+Se("Footprints")+"<span>\u0422\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430 \xB7 \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043F\u043E\u043B, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0439\u0442\u0438</span></div>",xo.insertAdjacentHTML("beforeend",Wt("help","CircleHelp","\u041A\u0430\u043A \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","walkhelp")),To(),Fn()}function rx(){let{num:n}=gt;Ki("home","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n),bn(),Kt.innerHTML=rr("\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="intro compact apartment">'+Ji("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ft+" \xB7 \u042D\u0442\u0430\u0436 "+kt)+"<h2>\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n+"</h2><p>"+gt.name+" \xB7 "+gt.areaText+"</p><p>\u0412\u0438\u0434 "+gt.view.toLowerCase()+'</p><div class="row">'+Te("inside",Se("Footprints")+"\u0412\u043E\u0439\u0442\u0438 \u0432 3D","solid")+Wt("fav:"+n,"Heart","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","star")+"</div></div>",Li.innerHTML=fa("\u0412\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C","Rotate3d"),To(),Fn()}var Kd=!1,_0="";function sx(n){De!=="tour"&&(Kd=Dr==="styles",_0=De),cs=n,Ki("tour","\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430, "+(cs===0?"\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F":"\u0441\u043F\u0430\u043B\u044C\u043D\u044F")),bn(),Kt.innerHTML=rr(Kd?"\u041A \u043E\u0442\u0434\u0435\u043B\u043A\u0435":"\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="intro compact">'+Ji("\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \xB7 360\xB0")+"<h2>"+(cs===0?"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F":"\u0421\u043F\u0430\u043B\u044C\u043D\u044F")+"</h2>"+fa("\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","MoveHorizontal")+"</div>",Li.innerHTML=Ao([["tour:0","Sofa","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F",cs===0],["tour:1","BedDouble","\u0421\u043F\u0430\u043B\u044C\u043D\u044F",cs===1]]),Fn()}function ax(n,e,t){kn.hidden=!0,De==="estate"&&It!==1&&Ro(n),De==="estate"&&It===1&&n&&e&&(kn.innerHTML="\u0417\u043E\u043D\u0430 "+Ic[n-1]+" \xB7 \u041A\u043E\u0440\u043F\u0443\u0441 "+n,kn.hidden=!1,kn.style.left=oi(e,93,innerWidth-93)+"px",kn.style.top=Math.max(t,70)+"px"),De==="floor"&&da(".flatpin").forEach((i,r)=>i.classList.toggle("over",r+1===n)),De==="tower"&&!gs&&(da(".level").forEach(i=>i.classList.toggle("over",i.dataset.act==="floor:"+n)),n&&e&&(kn.innerHTML=n+" \u044D\u0442\u0430\u0436 \xB7 4 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",kn.hidden=!1,kn.style.left=oi(e,85,innerWidth-85)+"px",kn.style.top=Math.max(t,70)+"px"))}function b0(){if(yi.open)return np();De==="tour"&&Kd?(_0==="walk"?vo(gt.num,!0):Pr(),$d("styles")):De==="tour"||De==="home"?vo(gt.num,!0):De==="walk"?Jd(kt):De==="floor"?Zd(Ft,!1):De==="tower"&&Ir||De==="estate"&&It>=0?ip():(De==="tower"||De!=="overview")&&Pr()}async function ox(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(Ri.requestFullscreen)await Ri.requestFullscreen();else throw new Error}catch{Ri.classList.toggle("focusmode"),Pe(".fullscreen").innerHTML=Se(Ri.classList.contains("focusmode")?"Minimize":"Maximize")}}function Yi(n){let[e,t]=n.split(":"),i=+t;switch(e){case"film":return ha();case"jump":ae!=null&&ae.film&&ae.filmTime($n[i][0],ae.paused);return;case"inspectFilm":ae!=null&&ae.film&&ae.inspectFilm(!ae.inspecting);return;case"pauseFilm":ae!=null&&ae.inspecting?ae.inspectFilm(!1):ae!=null&&ae.film&&ae.filmTime(ae.time,!ae.paused);return;case"sports":return Z2(i);case"area":case"amenity":return Ld(e,i);case"lobby":return Y2();case"look":return Xd(i);case"switch":return bo=i,w0();case"visit":return Ft=bo,Ir=!1,Jd(i);case"overview":return Pr();case"build":return v0(Number.isFinite(i)?i:0);case"playBuild":return y0();case"deck":return m0(i,qi);case"zone":return Q2(i);case"facade":{gs&&Nc(),ls=!ls,ae==null||ae.facade(ls);let r=Pe(".facade"),s=ls?"\u0420\u0430\u0437\u0440\u0435\u0437":"\u0424\u0430\u0441\u0430\u0434";r.innerHTML=Se(ls?"Split":"Building2")+"<span>"+s+"</span>",r.title=r.ariaLabel="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C "+s.toLowerCase();return}case"compare":return vo(In(Ft,kt,(gt.i+1)%4).num);case"collection":return $d("catalog"),kc("finish",i+1);case"estate":return ip(Number.isFinite(i)?i:-1);case"tower":return Zd(i);case"floor":return Jd(i);case"home":return vo(i);case"plan":return rx();case"room":return ae==null?void 0:ae.goRoom(i);case"inside":return vo(gt.num,!0);case"tour":return sx(i);case"skip":return Nc();case"replay":return Zd(Ft,!0);case"move":return h0(i);case"fullscreen":return ox();case"reset":return De==="overview"?Co(!0):ae==null?void 0:ae.reset();case"zoom":return De==="overview"?Oc(oi(Ot+i*.4,1,3),...Pi):ae==null?void 0:ae.zoom(i);case"back":return b0();case"fav":return X2(i);case"close":return np();case"filter":return kc(t,Number(n.split(":")[2]));default:return $d(e,i)}}document.addEventListener("fullscreenchange",()=>{Pe(".fullscreen")&&(Pe(".fullscreen").innerHTML=Se(document.fullscreenElement?"Minimize":"Maximize"))});document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");e&&!e.disabled&&Yi(e.dataset.act)});document.addEventListener("pointerover",n=>{if(n.pointerType==="touch"||yi.open)return;let e=n.target.closest("[data-tower]");e&&!On.size&&Ro(+e.dataset.tower);let t=n.target.closest(".level,.flatpin");if(t&&ae){let i=+t.dataset.act.split(":")[1];ae.highlight(De==="tower"?i:Yn[i-1].i+1)}});document.addEventListener("pointerout",n=>{n.target.closest("[data-tower]")&&Ro(0),n.target.closest(".level,.flatpin")&&(ae==null||ae.highlight(0))});document.addEventListener("keydown",n=>{if(!yi.open){if(n.key==="Escape"&&(ae!=null&&ae.inspecting)){Yi("inspectFilm");return}if(n.key==="Escape"){De==="overview"&&Ot>1?Co(!0):b0();return}if(De==="film"){if(n.target.matches("input,button")||n.ctrlKey||n.altKey||n.metaKey)return;if(n.code==="Space"&&(n.preventDefault(),Yi("pauseFilm")),ae!=null&&ae.inspecting){(n.key==="+"||n.key==="=")&&Yi("zoom:1"),n.key==="-"&&Yi("zoom:-1");let e={ArrowUp:[0,.09],ArrowDown:[0,-.09],ArrowRight:[.13,0],ArrowLeft:[-.13,0]}[n.key];if(e){n.preventDefault(),ae.rotate(...e);return}}n.key==="ArrowRight"&&Yi("jump:"+Math.min(hs+1,$n.length-1)),n.key==="ArrowLeft"&&Yi("jump:"+Math.max(0,hs-1));return}if(De==="walk"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&(ae!=null&&ae.walkKey(n.code,!0))){n.preventDefault();return}if(De==="lobby"){n.key==="ArrowRight"&&Xd(1),n.key==="ArrowLeft"&&Xd(-1);return}if((n.key==="+"||n.key==="=")&&Yi("zoom:1"),n.key==="-"&&Yi("zoom:-1"),n.key.startsWith("Arrow")){let e={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[n.key];if(!e)return;De==="overview"&&e[0]?h0(e[0]):ae==null||ae.rotate(e[0]*.15,e[1]*.08)}}});document.addEventListener("keyup",n=>ae==null?void 0:ae.walkKey(n.code,!1));window.addEventListener("blur",()=>ae==null?void 0:ae.stopWalk());document.addEventListener("visibilitychange",()=>{document.hidden&&(ae==null||ae.stopWalk()),ae!=null&&ae.film&&(ae.reference=0)});window.addEventListener("resize",()=>{if(De==="overview"){let n=xi;l0(),Ot===1||xi!==n?Co():wo()}else De==="lobby"?zc():ae==null||ae.resize()});function M0(){location.hash==="#exit"?ha(!1,35.6):location.hash==="#park"?ha(!0,xn-.52):location.hash==="#build"?ha(!0,24.3):location.hash==="#4d"?ha(!0):nr||location.hash==="#overview"?Pr():ha()}window.addEventListener("hashchange",M0);M0();function np(){yi.open&&yi.close(),Dr=""}yi.addEventListener("cancel",()=>Dr="");yi.addEventListener("click",n=>{n.target===yi&&np()});function Zi(n,e,t=!1){return'<div class="panel-top">'+(t?Te("menu",Se("ChevronLeft")+"\u041C\u0435\u043D\u044E","menureturn"):Ji(n))+Te("close",Se("X"),"circle close","\u0417\u0430\u043A\u0440\u044B\u0442\u044C")+'</div><h2 id="modal-heading">'+e+"</h2>"}function lx(){let n=[["about","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435","Info"],["film","\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 "+xn+" \u0441\u0435\u043A\u0443\u043D\u0434\u044B","Play"],["district","\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430","MapPin"],["sports:1","\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","Circle"],["estate:0","\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438","Trees"],["build","\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430","Layers3"],["styles","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","SwatchBook"],["lobby","\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438","DoorOpen"],["overview","\u041A\u043E\u0440\u043F\u0443\u0441\u0430","Building2"],["estate","3D-\u043C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430","Box"],["lift","\u0412\u044B\u0431\u043E\u0440 \u044D\u0442\u0430\u0436\u0430","Elevator"],["catalog","\u0412\u044B\u0431\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","LayoutGrid"],["favs","\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","Heart"]];return Zi("Riva Park","\u041C\u0435\u043D\u044E")+'<nav class="sections">'+n.map(([e,t,i])=>Te(e,Se(i)+t,"menulink")).join("")+'</nav><div class="subheading">\u0422\u0435\u0440\u0440\u0438\u0442\u043E\u0440\u0438\u044F \u0438 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B</div><div class="places">'+Js.map((e,t)=>Te("place:"+t,Qd(t)+"<span>"+e.short+"</span>","feature")).join("")+"</div>"}var cx='<div class="metrics"><div><b>3</b>\u043A\u043E\u0440\u043F\u0443\u0441\u0430</div><div><b>168</b>\u043A\u0432\u0430\u0440\u0442\u0438\u0440</div><div><b>3,2 <small>\u043C</small></b>\u043F\u043E\u0442\u043E\u043B\u043A\u0438</div></div>';function hx(){return Zi("Riva Park","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435",!0)+'<img class="aboutpic" src="'+Pe("#panorama").src+'" alt="\u0412\u0438\u0434 \u043D\u0430 Riva Park \u0441 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430">'+cx+'<p>\u0422\u0440\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u043E\u044F\u0442 \u0432\u0434\u043E\u043B\u044C \u0437\u0435\u043B\u0451\u043D\u043E\u0433\u043E \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430. \u0421 \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043E\u043A\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u043D\u0430 \u0430\u043B\u043B\u0435\u044E \u0441 \u0446\u0432\u0435\u0442\u043D\u0438\u043A\u0430\u043C\u0438, \u0441 \u0434\u0440\u0443\u0433\u043E\u0439 \u0432\u0438\u0434\u0435\u043D \u043F\u0430\u0440\u043A. \u0412 \u043A\u0430\u0436\u0434\u043E\u043C \u0434\u043E\u043C\u0435 \u043F\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043D\u0430 \u044D\u0442\u0430\u0436\u0435.</p><div class="architecture">'+wt.map(n=>Te("tower:"+n.n,"<b>\u041A\u043E\u0440\u043F\u0443\u0441 "+n.n+"</b><span>"+n.levels+" \u044D\u0442\u0430\u0436\u0435\u0439 \xB7 "+Kl(n.levels*4)+"</span>"+Se("ArrowUpRight"))).join("")+'</div><h3>\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430</h3><p class="description">\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u0430\u043D \u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u043E\u0432\u044B\u043C \u043A\u0438\u0440\u043F\u0438\u0447\u043E\u043C. \u041D\u0430 \u0444\u0430\u0441\u0430\u0434\u0430\u0445 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0438 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0434\u043E\u043C\u043E\u0432 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438 \u0442\u0451\u043C\u043D\u043E\u0433\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0430 \u043E\u0431\u0440\u0430\u043C\u043B\u044F\u044E\u0442 \u0441\u0442\u0435\u043A\u043B\u043E. \u0412\u0441\u0435 \u0442\u0440\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u043E\u044F\u0442 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0441 \u0432\u0445\u043E\u0434\u0430\u043C\u0438 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0430\u0434\u0430.</p>'+Te("build",Se("Layers")+"\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430","solid border callout")+Te("film",Se("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 "+xn+" \u0441\u0435\u043A\u0443\u043D\u0434\u044B","solid border callout")+'<h3 class="spaced">\u0427\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u043E\u043C\u043E\u043C</h3><p class="description">\u0412 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 \u0440\u0430\u0439\u043E\u043D\u0430 \u2014 \u0434\u0432\u0435 \u0448\u043A\u043E\u043B\u044B \u0438 \u0434\u0432\u0430 \u0434\u0435\u0442\u0441\u043A\u0438\u0445 \u0441\u0430\u0434\u0430. \u0412\u0434\u043E\u043B\u044C \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0441\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442, \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u043D\u0438\u043A\u0430 \u0438 \u0430\u043F\u0442\u0435\u043A\u0430. \u0414\u0430\u043B\u044C\u0448\u0435, \u0437\u0430 \u043F\u0430\u0440\u043A\u043E\u043C, \u2014 \u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430 \u0438 \u0440\u043E\u0434\u0434\u043E\u043C. \u041F\u0443\u043D\u043A\u0442\u044B \u0432\u044B\u0434\u0430\u0447\u0438 Wildberries, Ozon \u0438 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0430\u0440\u043A\u0435\u0442\u0430 \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u044B \u043C\u0435\u0436\u0434\u0443 \u0442\u0440\u0435\u043C\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u043C\u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430\u043C\u0438.</p>'+Te("district",Se("MapPin")+"\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u0440\u0430\u0439\u043E\u043D\u0430","solid border callout")+'<h3 class="spaced">\u0414\u0432\u043E\u0440 \u0438 \u043A\u0440\u044B\u0448\u0438</h3><p class="description">\u0414\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0432 \u0441\u0430\u0434\u0443 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0436\u043A\u043E\u0439. \u041D\u0430 \u043A\u0440\u044B\u0448\u0435 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C \u0432 \u043C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B, \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u2014 \u0432 \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B, \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u2014 \u0432 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B.</p>'+Te("estate:0",Se("Trees")+"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438","solid border callout")+Te("sports:1",Se("Circle")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","solid border callout")+'<h3 class="spaced">\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0441 \u043E\u0442\u0434\u0435\u043B\u043A\u043E\u0439</h3><p class="description">\u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u043E\u0442 45,6 \u0434\u043E 94,8 \u043C\xB2. \u0412 \u043A\u0443\u0445\u043D\u0435-\u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043E\u0441\u0442\u0440\u043E\u0432 \u0438 \u0437\u043E\u043D\u0443 \u043E\u0442\u0434\u044B\u0445\u0430, \u0430 \u0432 \u0442\u0440\u0451\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u043E\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0435 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0432\u0442\u043E\u0440\u0443\u044E \u0441\u043F\u0430\u043B\u044C\u043D\u044E \u043F\u043E\u0434 \u0434\u0435\u0442\u0441\u043A\u0443\u044E \u0438\u043B\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442.</p>'+Te("styles",Se("SwatchBook")+"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441\u0442\u0438\u043B\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout")+'<h3 class="spaced">\u041F\u0443\u0442\u044C \u0434\u043E\u043C\u043E\u0439</h3><p class="description">\u0421 \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0432 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043B\u043E\u0431\u0431\u0438 \u0441 \u0437\u043E\u043D\u043E\u0439 \u0434\u043B\u044F \u0432\u0441\u0442\u0440\u0435\u0447. \u0418\u0437 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0433\u043E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430 \u043B\u0438\u0444\u0442 \u0438\u0434\u0451\u0442 \u043F\u0440\u044F\u043C\u043E \u043D\u0430 \u0436\u0438\u043B\u044B\u0435 \u044D\u0442\u0430\u0436\u0438. \u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0441 \u0434\u0435\u0442\u0441\u043A\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u043E\u0439 \u043D\u0435\u0442 \u0441\u043A\u0432\u043E\u0437\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043C\u0430\u0448\u0438\u043D.</p><h3 class="spaced">\u041F\u0430\u0440\u043A\u0438\u043D\u0433 \u043D\u0430 360 \u043C\u0435\u0441\u0442</h3><p class="description">\u041A \u043A\u0430\u0436\u0434\u043E\u043C\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0443 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u0435\u0442 \u0441\u0432\u043E\u044F \u0437\u043E\u043D\u0430 \u043D\u0430 \u0442\u0440\u0451\u0445 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u044F\u0445. \u0418\u0437 120 \u043C\u0435\u0441\u0442 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 12 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u044B \u0437\u0430\u0440\u044F\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u043C\u0438.</p>'+Te("place:1",Se("CircleParking")+"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430","solid border callout")+'<div class="linkrow">'+Te("estate",Se("Box")+"\u041C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430","solid dark")+Te("catalog","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","solid border")+'</div><p class="note">Riva Park \u2014 \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442. \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0432\u0438\u0434\u044B \u0438\u0437 \u043E\u043A\u043E\u043D, \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0438 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p>'}function w0(){let n=wt[bo-1];Pe("#liftOptions").innerHTML='<div class="switches">'+wt.map(e=>Te("switch:"+e.n,"\u041A\u043E\u0440\u043F\u0443\u0441 "+e.n,e.n===bo?"current":"")).join("")+'</div><div class="liftmeta"><b>'+n.levels+' \u044D\u0442\u0430\u0436\u0435\u0439</b><span>\u041F\u043E 4 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043D\u0430 \u044D\u0442\u0430\u0436\u0435</span></div><div class="buttonsLift">'+Array.from({length:n.levels},(e,t)=>t+1).map(e=>Te("visit:"+e,e,"","\u042D\u0442\u0430\u0436 "+e+", \u043A\u043E\u0440\u043F\u0443\u0441 "+n.n)).join("")+'</div><p class="description">\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u044D\u0442\u0430\u0436, \u0437\u0430\u0442\u0435\u043C \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0435\u0451 \u0438\u0437\u043D\u0443\u0442\u0440\u0438.</p>'+Te("tower:"+n.n,Se("Box")+"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u043E\u0440\u043F\u0443\u0441 \u0432 3D","solid dark callout")+'<div class="architecture">'+Te("place:1",Se("CircleParking")+"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433<span>\u22121, \u22122, \u22123</span>"+Se("ChevronRight"))+"</div>"}function ux(n){let e=n==="service";return Zi("\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438",e?"\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 24/7":"\u041B\u0430\u0443\u043D\u0436 \u0443 \u043E\u043A\u043D\u0430")+'<div class="detailphoto '+n+'"><img src="'+pa.src+'" alt="'+(e?"\u0421\u0442\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430":"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0432 \u043B\u043E\u0431\u0431\u0438")+'"></div>'+(e?'<h3>\u0421\u0442\u043E\u0439\u043A\u0430 \u0443 \u0432\u0445\u043E\u0434\u0430</h3><p class="description">\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442 \u0433\u043E\u0441\u0442\u0435\u0439, \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u0442\u0430\u043A\u0441\u0438 \u0438 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0443. \u0425\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043E \u0437\u0430 \u0441\u0442\u043E\u0439\u043A\u043E\u0439, \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0438\u0444\u0442\u0430\u043C\u0438.</p><h3 class="spaced">\u0414\u043E\u0441\u0442\u0443\u043F \u0432 \u0434\u043E\u043C</h3><p class="description">\u0416\u0438\u0442\u0435\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u044C \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u043C \u043A\u043B\u044E\u0447\u043E\u043C. \u0414\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0443 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430.</p>':'<h3>\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0434\u043B\u044F \u0436\u0438\u0442\u0435\u043B\u0435\u0439</h3><p class="description">\u041C\u044F\u0433\u043A\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430 \u0443 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u0443\u044E \u0430\u043B\u043B\u0435\u044E. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u0442\u044C \u0433\u043E\u0441\u0442\u0435\u0439 \u0438\u043B\u0438 \u0434\u043E\u0436\u0434\u0430\u0442\u044C\u0441\u044F \u043C\u0430\u0448\u0438\u043D\u044B. \u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0440\u0435\u0441\u043B\u0430\u043C\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0434\u043B\u044F \u0437\u0430\u0440\u044F\u0434\u043A\u0438.</p><h3 class="spaced">\u041A\u0430\u043C\u0435\u043D\u044C \u0438 \u0434\u0435\u0440\u0435\u0432\u043E</h3><p class="description">\u0422\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D \u043D\u0430 \u0441\u0442\u0435\u043D\u0430\u0445 \u0441\u043E\u0447\u0435\u0442\u0430\u0435\u0442\u0441\u044F \u0441 \u043E\u0440\u0435\u0445\u043E\u0432\u044B\u043C\u0438 \u043F\u0430\u043D\u0435\u043B\u044F\u043C\u0438. \u0414\u043D\u0451\u043C \u0441\u0432\u0435\u0442 \u043F\u043E\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u043E\u043A\u043D\u0430 \u043F\u043E \u0432\u0441\u0435\u0439 \u0432\u044B\u0441\u043E\u0442\u0435 \u043B\u043E\u0431\u0431\u0438, \u0430 \u0432\u0435\u0447\u0435\u0440\u043E\u043C \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u0430\u044F \u0438\u043D\u0441\u0442\u0430\u043B\u043B\u044F\u0446\u0438\u044F \u0438\u0437 \u0441\u0442\u0435\u043A\u043B\u0430.</p>')+'<div class="linkrow">'+Te("lift",Se("Elevator")+"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436","solid dark")+Te(e?"lounge":"service",e?"\u041B\u0430\u0443\u043D\u0436":"\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436","solid border")+"</div>"}function dx(){return Zi("Riva Park","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",!0)+"<p>\u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B.</p>"+Yl.map((n,e)=>'<div class="collection"><h3>'+n.name+"</h3>"+px(n)+"<p>"+n.mood+"</p>"+Te("collection:"+e,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \xB7 "+n.name,"solid border")+"</div>").join("")+Te("tour:0",Se("View")+"\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \u0432 360\xB0","solid dark callout")+'<p class="note">\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u0430 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 \u043E\u0434\u0438\u043D \u043F\u0440\u0438\u043C\u0435\u0440 \u043C\u0435\u0431\u043B\u0438\u0440\u043E\u0432\u043A\u0438. \u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.</p>'}function px(n){return'<div class="samples '+n.map+'">'+n.materials.map((e,t)=>'<div><i class="swatch texture'+t+'"></i>'+e+"</div>").join("")+"</div>"}function fx(){let n=gt.design,e=[[34.2,18.5,0,6.1,13.6],[37.6,18.4,16.9,6.4,15.5],[30.4,16.8,0,5.6,11.4],[20.1,12.9,0,4.6,8]][gt.i],t=["\u041A\u0443\u0445\u043D\u044F-\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0414\u0435\u0442\u0441\u043A\u0430\u044F","\u0412\u0430\u043D\u043D\u0430\u044F","\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F \u0438 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435"];return Zi("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ft+" \xB7 \u042D\u0442\u0430\u0436 "+kt,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+gt.num)+'<div class="summaryFlat"><strong>'+gt.name+" \xB7 "+gt.areaText+"</strong><span>\u041F\u043E\u0442\u043E\u043B\u043A\u0438 3,2 \u043C \xB7 \u0412\u0438\u0434 "+gt.view.toLowerCase()+"</span></div><h3>\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \xAB"+n.name+'\xBB</h3><p class="description">'+n.mood+'</p><p class="scheme"><i style="background:'+n.accent+'"></i>\u0422\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u2014 '+n.textile+" \xB7 \u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \xAB"+n.lamp+"\xBB</p>"+Te("compare",Se("DoorOpen")+"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+In(Ft,kt,(gt.i+1)%4).num,"solid border")+'<h3 class="spaced">\u041E\u0442\u0434\u0435\u043B\u043A\u0430 \u043E\u0442 \u0437\u0430\u0441\u0442\u0440\u043E\u0439\u0449\u0438\u043A\u0430</h3><p class="description">\u0412 \u0447\u0438\u0441\u0442\u043E\u0432\u0443\u044E \u043E\u0442\u0434\u0435\u043B\u043A\u0443 \u0432\u0445\u043E\u0434\u044F\u0442 \u043E\u043A\u0440\u0430\u0441\u043A\u0430 \u0441\u0442\u0435\u043D, \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u0434\u0432\u0435\u0440\u0438, \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442, \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0438 \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0431\u0440\u0430\u0437\u0435\u0446, \u0447\u0442\u043E\u0431\u044B \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438.</p><div class="finishes '+n.map+'">'+Xf(n).map(([i,r,s,a])=>'<details><summary><i class="swatch texture'+a+'"></i><span>'+i+"<small>"+r+"</small></span>"+Se("ChevronDown")+"</summary><p>"+s+"</p></details>").join("")+'</div><p>\u041A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u0433\u0430\u0440\u043D\u0438\u0442\u0443\u0440 \u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043A\u0430\u043A \u043E\u043F\u0446\u0438\u044F. \u041C\u0435\u0431\u0435\u043B\u044C, \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440 \u0432 3D \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u043E\u0431\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.</p><h3 class="spaced">\u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0439</h3><dl class="areas">'+e.map((i,r)=>i?"<div><dt>"+t[r]+"</dt><dd>"+i.toFixed(1).replace(".",",")+" \u043C\xB2</dd></div>":"").join("")+'</dl><div class="linkrow">'+Te("plan",Se("LandPlot")+"\u041F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430","solid dark")+Te("close","\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","solid border")+"</div>"+Te("styles",Se("SwatchBook")+"\u0412\u0441\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout")+'<p class="note">\u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F Riva Park. \u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435, \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u0438 \u0432\u0438\u0434\u044B \u0438\u0437 \u043E\u043A\u043E\u043D \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p>'}function mx(){return Zi("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u0432 3D","\u041A\u0430\u043A \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="instructions">'+[["Hand","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."],["Footprints","\u041F\u0440\u043E\u0439\u0442\u0438","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u043D\u0430 \u043F\u043E\u043B\u0443. \u041D\u0430 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 W, A, S, D \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438."],["DoorOpen","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043D\u0438\u0437\u0443 \u044D\u043A\u0440\u0430\u043D\u0430. \u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u043B\u0435\u043D\u0442\u0443 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443."],["Scan","\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438","\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043E\u043B\u0451\u0441\u0438\u043A\u043E \u043C\u044B\u0448\u0438, \u0436\u0435\u0441\u0442 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0438 \xAB+\xBB \u0438 \xAB\u2212\xBB. \u041A\u0440\u0443\u0433\u043E\u0432\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0435\u0440\u043D\u0451\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u043A\u043E\u043C\u043D\u0430\u0442\u044B."]].map(([n,e,t])=>"<div>"+Se(n)+"<div><h3>"+e+"</h3><p>"+t+"</p></div></div>").join("")+"</div>"+Te("close","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","solid dark callout")}function gx(n){let e=Js[n],[t,i,r,s]=wm[n];return Zi("Riva Park",e.title,!0)+Qd(n,"large")+'<div class="row pagers">'+Js.map((a,o)=>Te("place:"+o,Se(a.icon),o===n?"current":"",a.title)).join("")+"</div><h3>"+e.subtitle+'</h3><p class="description">'+e.text+"</p>"+Te(n===3?"catalog":"estate:"+n,Se(n===3?"LayoutGrid":"Box")+e.action,"solid dark callout")+'<h3 class="spaced">'+t+'</h3><p class="description">'+i+'</p><h3 class="spaced">'+r+'</h3><p class="description">'+s+"</p>"+(n===0?Te("sports:1",Se("Circle")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","solid border callout")+Te("district",Se("MapPin")+"\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430","solid border callout"):"")+(n===1?'<p class="note">\u0421\u0445\u0435\u043C\u0430 \u0438 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043C\u0435\u0441\u0442 \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u044B \u0434\u043B\u044F \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438.</p>':"")+(n===3?Te("styles",Se("SwatchBook")+"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout"):"")}function $d(n,e){["district","roofInfo","styles","report","menu","place","favs","about","catalog","lounge","service","lift","finish","help"].includes(n)&&(De==="build"&&_n&&y0(),ae==null||ae.stopWalk(),Dr=n,yi.dataset.type=n,n==="styles"&&(Ai.innerHTML=dx()),n==="report"&&(Ai.innerHTML=ex()+Te("film",Se("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 "+xn+" \u0441\u0435\u043A\u0443\u043D\u0434\u044B","solid border callout")),n==="district"&&(Ai.innerHTML=Zi("Riva Park","\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",!0)+Mm(),Ld("area",0)),n==="roofInfo"&&(Ai.innerHTML=J2(e)),n==="menu"&&(Ai.innerHTML=lx()),n==="about"&&(Ai.innerHTML=hx()),n==="place"&&(Ai.innerHTML=gx(e)),(n==="lounge"||n==="service")&&(Ai.innerHTML=ux(n)),n==="finish"&&(Ai.innerHTML=fx()),n==="help"&&(Ai.innerHTML=mx()),n==="lift"&&(bo=Ft,Ai.innerHTML=Zi("\u041B\u0438\u0444\u0442\u043E\u0432\u043E\u0439 \u0445\u043E\u043B\u043B","\u0412\u044B\u0431\u043E\u0440 \u044D\u0442\u0430\u0436\u0430")+'<div id="liftOptions"></div>',w0()),(n==="catalog"||n==="favs")&&(n==="catalog"&&(Ci={b:0,rooms:0,f:0,finish:0}),Ai.innerHTML=Zi("Riva Park",n==="favs"?"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435":"\u0412\u044B\u0431\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B")+(n==="catalog"?'<div id="filters"></div>':'<p class="favdesc">\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B</p>')+'<div id="results"></div>',n==="catalog"&&S0(),rp()),yi.open||yi.showModal(),Ai.scrollTop=0,yi.scrollTop=0,Pe(".close").focus({preventScroll:!0}))}function kc(n,e){Ci[n]=e,n==="b"&&e>0&&Ci.f>wt[e-1].levels&&(Ci.f=0),S0(),rp()}function S0(){let n=(t,i,r)=>'<div class="selection"><label>'+i+'</label><div class="chips">'+[r,1,2,3].map((s,a)=>Te("filter:"+t+":"+a,s,Ci[t]===a?"current":"")).join("")+"</div></div>",e=Ci.b?wt[Ci.b-1].levels:16;Pe("#filters").innerHTML=n("b","\u041A\u043E\u0440\u043F\u0443\u0441","\u0412\u0441\u0435")+n("rooms","\u041A\u043E\u043C\u043D\u0430\u0442","\u0412\u0441\u0435")+'<div class="selection"><label for="selectFloor">\u042D\u0442\u0430\u0436</label><div class="select"><select id="selectFloor"><option value="0">\u041B\u044E\u0431\u043E\u0439</option>'+Array.from({length:e},(t,i)=>'<option value="'+(i+1)+'" '+(Ci.f===i+1?"selected":"")+">"+(i+1)+"</option>").join("")+"</select>"+Se("ChevronDown")+"</div></div>",Pe("#filters").insertAdjacentHTML("beforeend",'<div class="selection"><label for="selectFinish">\u041E\u0442\u0434\u0435\u043B\u043A\u0430</label><div class="select"><select id="selectFinish"><option value="0">\u041B\u044E\u0431\u0430\u044F</option>'+Yl.map((t,i)=>'<option value="'+(i+1)+'" '+(Ci.finish===i+1?"selected":"")+">"+t.name+"</option>").join("")+"</select>"+Se("ChevronDown")+"</div></div>"),Pe("#selectFinish").onchange=t=>kc("finish",Number(t.target.value)),Pe("#selectFloor").onchange=t=>kc("f",Number(t.target.value))}function vx(n){let e=n.w*6,t=46.8,i=n.rooms===1?19.5:22.5,r=n.rooms===3?45:i;return'<svg viewBox="-2 -2 '+(e+4)+" "+(t+4)+'" class="mini" aria-hidden="true"><rect width="'+e+'" height="'+t+'" fill="#eee7da" stroke="currentColor" stroke-width="1.8"/><path d="M0 15.6H'+(i-4)+" M16 0V6M16 10V15.6 M"+i+" 16V46.8 "+(n.rooms===3?"M22 15.6H41 M45 16V46.8":"")+'" fill="none" stroke="currentColor" stroke-width="1.3"/><g fill="#c6b294"><path d="M4 20h11v14H4z M'+(r+3)+" 25h5v15h-5z M"+(e-15)+' 2h13v4h-13z"/><circle cx="'+(e-12)+'" cy="12" r="4"/>'+(n.rooms===3?'<rect x="26" y="20" width="12" height="14"/>':"")+'</g><path d="M2 46.8H'+(e-2)+'" stroke="#719096" stroke-width="1.4" stroke-dasharray="9 3"/></svg>'}function rp(){let n=Dr==="favs"?[...tr].map(e=>Yn[e-1]):Yn.filter(e=>Object.keys(Ci).every(t=>!Ci[t]||Ci[t]===(t==="finish"?e.design.index+1:e[t])));Pe("#results").innerHTML='<div class="resultbar" aria-live="polite">'+Kl(n.length)+(Dr==="catalog"&&Object.values(Ci).some(Boolean)?Te("catalog","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","clear"):"")+"</div>"+(n.length?n.map(e=>'<div class="result">'+Te("home:"+e.num,vx(e)+'<span class="property"><b>'+e.label+" \xB7 "+e.areaText+"</b><span>\u041A\u043E\u0440\u043F\u0443\u0441 "+e.b+" \xB7 \u042D\u0442\u0430\u0436 "+e.f+" \xB7 \u2116 "+e.num+'</span><span class="sampleName"><i style="background:'+e.design.accent+'"></i>'+e.design.name+" \xB7 "+e.design.textile+"</span></span>","viewhome","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u2116 "+e.num+" \u0432 3D")+Te("fav:"+e.num,Se("Heart"),"circle star","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435")+"</div>").join(""):'<div class="empty">'+Se("Heart")+"<h3>\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0430\u0448\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B</h3><p>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0435\u0440\u0434\u0446\u0435 \u0443 \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u0432\u0448\u0435\u0439\u0441\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0438.</p>"+Te("catalog","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","solid dark")+"</div>"),To()}if(!nr&&matchMedia("(hover: hover)").matches){let n=null,e=0,t,i;document.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let s=r.target.closest(".glass,.dock,.pin,.choose,.level,.buttonsLift button,.switches button");n&&s!==n&&(n.style.removeProperty("--light-x"),n.style.removeProperty("--light-y")),n=s,s&&(t=r.clientX,i=r.clientY,e||(e=requestAnimationFrame(()=>{if(e=0,!n)return;let a=n.getBoundingClientRect();n.style.setProperty("--light-x",t-a.left+"px"),n.style.setProperty("--light-y",i-a.top+"px")})))},{passive:!0})}Promise.resolve().then(()=>(n0(),j2)).catch(()=>{});})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
