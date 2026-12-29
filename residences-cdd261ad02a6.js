(()=>{var t0=Object.defineProperty;var Rt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var i0=(n,e)=>{for(var t in e)t0(n,t,{get:e[t],enumerable:!0})};function Ns(){let n=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Vt[255&n]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]+"-"+Vt[255&e]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[63&t|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[255&i]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.min(t,n))}function O0(n,e){return(n%e+e)%e}function Rc(n,e,t){return(1-t)*n+t*e}function aa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ii(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(4294967295*n);case Uint16Array:return Math.round(65535*n);case Uint8Array:return Math.round(255*n);case Int32Array:return Math.round(2147483647*n);case Int16Array:return Math.round(32767*n);case Int8Array:return Math.round(127*n);default:throw new Error("Invalid component type.")}}function mf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ba(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function F0(){let n=ba("canvas");return n.style.display="block",n}function ma(n){n in ep||(ep[n]=!0,console.warn(n))}function Un(n){return n<.04045?.0773993808*n:Math.pow(.9478672986*n+.0521327014,2.4)}function Ms(n){return n<.0031308?12.92*n:1.055*Math.pow(n,.41666)-.055}function Lc(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Vh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Dc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Tr.fromArray(n,s);let o=r.x*Math.abs(Tr.x)+r.y*Math.abs(Tr.y)+r.z*Math.abs(Tr.z),l=e.dot(Tr),c=t.dot(Tr),h=i.dot(Tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Xc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+6*(e-n)*t:t<.5?e:t<2/3?n+6*(e-n)*(2/3-t):n}function Y0(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function No(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Po),n.getVertexPosition(l,Lo),n.getVertexPosition(c,Io);let h=(function(d,u,p,f,x,m,v,g){let y;if(y=u.side===1?f.intersectTriangle(v,m,x,!0,g):f.intersectTriangle(x,m,v,u.side===0,g),y===null)return null;Uo.copy(g),Uo.applyMatrix4(d.matrixWorld);let _=p.ray.origin.distanceTo(Uo);return _<p.near||_>p.far?null:{distance:_,point:Uo.clone(),object:d}})(n,e,t,i,Po,Lo,Io,vp);if(h){let d=new O;tr.getBarycoord(vp,Po,Lo,Io,d),r&&(h.uv=tr.getInterpolatedAttribute(r,o,l,c,d,new pe)),s&&(h.uv1=tr.getInterpolatedAttribute(s,o,l,c,d,new pe)),a&&(h.normal=tr.getInterpolatedAttribute(a,o,l,c,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};tr.getNormal(Po,Lo,Io,u.normal),h.face=u,h.barycoord=d}return h}function Cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Zt(n){let e={};for(let t=0;t<n.length;t++){let i=Cs(n[t]);for(let r in i)e[r]=i[r]}return e}function vf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}function xf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Q0(n){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(n.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let s=e.get(t);return void((!s||s.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let r=e.get(t);if(r===void 0)e.set(t,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,h=n.createBuffer(),d;if(n.bindBuffer(a,h),n.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=n.FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?n.HALF_FLOAT:n.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=n.SHORT;else if(o instanceof Uint32Array)d=n.UNSIGNED_INT;else if(o instanceof Int32Array)d=n.INT;else if(o instanceof Int8Array)d=n.BYTE;else if(o instanceof Uint8Array)d=n.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=n.UNSIGNED_BYTE}return{buffer:h,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(t,i));else if(r.version<t.version){if(r.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(n.bindBuffer(o,s),c.length===0)n.bufferSubData(o,0,l);else{c.sort(((d,u)=>d.start-u.start));let h=0;for(let d=1;d<c.length;d++){let u=c[h],p=c[d];p.start<=u.start+u.count+1?u.count=Math.max(u.count,p.start+p.count-u.start):(++h,c[h]=p)}c.length=h+1;for(let d=0,u=c.length;d<u;d++){let p=c[d];n.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,t,i),r.version=t.version}}}}function t1(n,e,t,i,r,s,a){let o=new Oe(0),l,c,h=s===!0?0:1,d=null,u=0,p=null;function f(m){let v=m.isScene===!0?m.background:null;return v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v}function x(m,v){m.getRGB(Fo,vf(n)),i.buffers.color.setClear(Fo.r,Fo.g,Fo.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(m,v=1){o.set(m),h=v,x(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(m){h=m,x(o,h)},render:function(m){let v=!1,g=f(m);g===null?x(o,h):g&&g.isColor&&(x(g,1),v=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,a):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))},addToRenderList:function(m,v){let g=f(v);g&&(g.isCubeTexture||g.mapping===Sl)?(c===void 0&&(c=new lt(new gt(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Cs(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,_,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),Cr.copy(v.backgroundRotation),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),c.material.uniforms.envMap.value=g,c.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(e1.makeRotationFromEuler(Cr)),c.material.toneMapped=Ye.getTransfer(g.colorSpace)!==Je,d===g&&u===g.version&&p===n.toneMapping||(c.material.needsUpdate=!0,d=g,u=g.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new lt(new Ta(2,2),new Ai({name:"BackgroundMaterial",uniforms:Cs(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(g.colorSpace)!==Je,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),d===g&&u===g.version&&p===n.toneMapping||(l.material.needsUpdate=!0,d=g,u=g.version,p=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}}}function i1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(v){return n.bindVertexArray(v)}function l(v){return n.deleteVertexArray(v)}function c(v){let g=[],y=[],_=[];for(let T=0;T<t;T++)g[T]=0,y[T]=0,_[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:y,attributeDivisors:_,object:v,attributes:{},index:null}}function h(){let v=s.newAttributes;for(let g=0,y=v.length;g<y;g++)v[g]=0}function d(v){u(v,0)}function u(v,g){let y=s.newAttributes,_=s.enabledAttributes,T=s.attributeDivisors;y[v]=1,_[v]===0&&(n.enableVertexAttribArray(v),_[v]=1),T[v]!==g&&(n.vertexAttribDivisor(v,g),T[v]=g)}function p(){let v=s.newAttributes,g=s.enabledAttributes;for(let y=0,_=g.length;y<_;y++)g[y]!==v[y]&&(n.disableVertexAttribArray(y),g[y]=0)}function f(v,g,y,_,T,E,R){R===!0?n.vertexAttribIPointer(v,g,y,T,E):n.vertexAttribPointer(v,g,y,_,T,E)}function x(){m(),a=!0,s!==r&&(s=r,o(s.object))}function m(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(v,g,y,_,T){let E=!1,R=(function(D,A,P){let S=P.wireframe===!0,U=i[D.id];U===void 0&&(U={},i[D.id]=U);let G=U[A.id];G===void 0&&(G={},U[A.id]=G);let B=G[S];return B===void 0&&(B=c(n.createVertexArray()),G[S]=B),B})(_,y,g);s!==R&&(s=R,o(s.object)),E=(function(D,A,P,S){let U=s.attributes,G=A.attributes,B=0,W=P.getAttributes();for(let X in W)if(W[X].location>=0){let $=U[X],Q=G[X];if(Q===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor)),$===void 0||$.attribute!==Q||Q&&$.data!==Q.data)return!0;B++}return s.attributesNum!==B||s.index!==S})(v,_,y,T),E&&(function(D,A,P,S){let U={},G=A.attributes,B=0,W=P.getAttributes();for(let X in W)if(W[X].location>=0){let $=G[X];$===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let Q={};Q.attribute=$,$&&$.data&&(Q.data=$.data),U[X]=Q,B++}s.attributes=U,s.attributesNum=B,s.index=S})(v,_,y,T),T!==null&&e.update(T,n.ELEMENT_ARRAY_BUFFER),(E||a)&&(a=!1,(function(D,A,P,S){h();let U=S.attributes,G=P.getAttributes(),B=A.defaultAttributeValues;for(let W in G){let X=G[W];if(X.location>=0){let $=U[W];if($===void 0&&(W==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),W==="instanceColor"&&D.instanceColor&&($=D.instanceColor)),$!==void 0){let Q=$.normalized,oe=$.itemSize,de=e.get($);if(de===void 0)continue;let ie=de.buffer,z=de.type,Z=de.bytesPerElement,se=z===n.INT||z===n.UNSIGNED_INT||$.gpuType===Ou;if($.isInterleavedBufferAttribute){let le=$.data,L=le.stride,C=$.offset;if(le.isInstancedInterleavedBuffer){for(let F=0;F<X.locationSize;F++)u(X.location+F,le.meshPerAttribute);D.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let F=0;F<X.locationSize;F++)d(X.location+F);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let F=0;F<X.locationSize;F++)f(X.location+F,oe/X.locationSize,z,Q,L*Z,(C+oe/X.locationSize*F)*Z,se)}else{if($.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)u(X.location+le,$.meshPerAttribute);D.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let le=0;le<X.locationSize;le++)d(X.location+le);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let le=0;le<X.locationSize;le++)f(X.location+le,oe/X.locationSize,z,Q,oe*Z,oe/X.locationSize*le*Z,se)}}else if(B!==void 0){let Q=B[W];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(X.location,Q);break;case 3:n.vertexAttrib3fv(X.location,Q);break;case 4:n.vertexAttrib4fv(X.location,Q);break;default:n.vertexAttrib1fv(X.location,Q)}}}}p()})(v,g,y,_),T!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(T).buffer))},reset:x,resetDefaultState:m,dispose:function(){x();for(let v in i){let g=i[v];for(let y in g){let _=g[y];for(let T in _)l(_[T].object),delete _[T];delete g[y]}delete i[v]}},releaseStatesOfGeometry:function(v){if(i[v.id]===void 0)return;let g=i[v.id];for(let y in g){let _=g[y];for(let T in _)l(_[T].object),delete _[T];delete g[y]}delete i[v.id]},releaseStatesOfProgram:function(v){for(let g in i){let y=i[g];if(y[v.id]===void 0)continue;let _=y[v.id];for(let T in _)l(_[T].object),delete _[T];delete y[v.id]}},initAttributes:h,enableAttribute:d,disableUnusedAttributes:p}}function n1(n,e,t){let i;function r(s,a,o){o!==0&&(n.drawArraysInstanced(i,s,a,o),t.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){n.drawArrays(i,s,a),t.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<s.length;h++)r(s[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let h=0;for(let d=0;d<o;d++)h+=a[d]*l[d];t.update(h,i,1)}}}function r1(n,e,t,i){let r;function s(u){if(u==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=s(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let u=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(u){return u===dn||i.convert(u)===n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(u){let p=u===Ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(u!==rr&&i.convert(u)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&u!==un&&!p)},precision:a,logarithmicDepthBuffer:l,reverseDepthBuffer:c,maxTextures:h,maxVertexTextures:d,maxTextureSize:n.getParameter(n.MAX_TEXTURE_SIZE),maxCubemapSize:n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:n.getParameter(n.MAX_VERTEX_ATTRIBS),maxVertexUniforms:n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:n.getParameter(n.MAX_VARYING_VECTORS),maxFragmentUniforms:n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:n.getParameter(n.MAX_SAMPLES)}}function s1(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Dn,o=new ze,l={value:null,needsUpdate:!1};function c(h,d,u,p){let f=h!==null?h.length:0,x=null;if(f!==0){if(x=l.value,p!==!0||x===null){let m=u+4*f,v=d.matrixWorldInverse;o.getNormalMatrix(v),(x===null||x.length<m)&&(x=new Float32Array(m));for(let g=0,y=u;g!==f;++g,y+=4)a.copy(h[g]).applyMatrix4(v,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,x}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||r;return r=d,i=h.length,u},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=c(h,d,0)},this.setState=function(h,d,u){let p=h.clippingPlanes,f=h.clipIntersection,x=h.clipShadows,m=n.get(h);if(!r||p===null||p.length===0||s&&!x)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let v=s?0:i,g=4*v,y=m.clippingState||null;l.value=y,y=c(p,d,g,u);for(let _=0;_!==g;++_)y[_]=t[_];m.clippingState=y,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=v}}}function a1(n){let e=new WeakMap;function t(r,s){return s===hh?r.mapping=ws:s===uh&&(r.mapping=Ss),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===hh||s===uh){if(e.has(r))return t(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Xh(a.height);return o.fromEquirectangularTexture(n,r),e.set(r,o),r.addEventListener("dispose",i),t(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function wp(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=Sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function zo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Sp(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Tp(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Gu(){return`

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
	`}function o1(n){let e=new WeakMap,t=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===hh||s===uh,o=s===ws||s===Ss;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return t===null&&(t=new ol(n)),l=a?t.fromEquirectangular(r,l):t.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let h=r.image;return a&&h&&h.height>0||o&&h&&(function(d){let u=0,p=6;for(let f=0;f<p;f++)d[f]!==void 0&&u++;return u===p})(h)?(t===null&&(t=new ol(n)),l=a?t.fromEquirectangular(r):t.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function l1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ma("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function c1(n,e,t,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);for(let d in c.morphAttributes){let u=c.morphAttributes[d];for(let p=0,f=u.length;p<f;p++)e.remove(u[p])}c.removeEventListener("dispose",a),delete r[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,d=l.attributes.position,u=0;if(h!==null){let x=h.array;u=h.version;for(let m=0,v=x.length;m<v;m+=3){let g=x[m+0],y=x[m+1],_=x[m+2];c.push(g,y,y,_,_,g)}}else{if(d===void 0)return;{let x=d.array;u=d.version;for(let m=0,v=x.length/3-1;m<v;m+=3){let g=m+0,y=m+1,_=m+2;c.push(g,y,y,_,_,g)}}}let p=new(mf(c)?sl:rl)(c,1);p.version=u;let f=s.get(l);f&&e.remove(f),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let d in c)e.update(c[d],n.ARRAY_BUFFER);let h=l.morphAttributes;for(let d in h){let u=h[d];for(let p=0,f=u.length;p<f;p++)e.update(u[p],n.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function h1(n,e,t){let i,r,s;function a(o,l,c){c!==0&&(n.drawElementsInstanced(i,l,r,o*s,c),t.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){n.drawElements(i,l,r,o*s),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let h=0;for(let d=0;d<c;d++)h+=l[d];t.update(h,i,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<o.length;u++)a(o[u]/s,l[u],h[u]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,h,0,c);let u=0;for(let p=0;p<c;p++)u+=l[p]*h[p];t.update(u,i,1)}}}function u1(n){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,r){switch(e.calls++,i){case n.TRIANGLES:e.triangles+=r*(t/3);break;case n.LINES:e.lines+=r*(t/2);break;case n.LINE_STRIP:e.lines+=r*(t-1);break;case n.LINE_LOOP:e.lines+=r*t;break;case n.POINTS:e.points+=r*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function d1(n,e,t){let i=new WeakMap,r=new ot;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==h){let D=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],g=0;u===!0&&(g=1),p===!0&&(g=2),f===!0&&(g=3);let y=a.attributes.position.count*g,_=1;y>e.maxTextureSize&&(_=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*_*4*h),E=new nl(T,y,_,h);E.type=un,E.needsUpdate=!0;let R=4*g;for(let A=0;A<h;A++){let P=x[A],S=m[A],U=v[A],G=y*_*4*A;for(let B=0;B<P.count;B++){let W=B*R;u===!0&&(r.fromBufferAttribute(P,B),T[G+W+0]=r.x,T[G+W+1]=r.y,T[G+W+2]=r.z,T[G+W+3]=0),p===!0&&(r.fromBufferAttribute(S,B),T[G+W+4]=r.x,T[G+W+5]=r.y,T[G+W+6]=r.z,T[G+W+7]=0),f===!0&&(r.fromBufferAttribute(U,B),T[G+W+8]=r.x,T[G+W+9]=r.y,T[G+W+10]=r.z,T[G+W+11]=U.itemSize===4?r.w:1)}}d={count:h,texture:E,size:new pe(y,_)},i.set(a,d),a.addEventListener("dispose",D)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let u=0;for(let f=0;f<l.length;f++)u+=l[f];let p=a.morphTargetsRelative?1:1-u;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}}}function p1(n,e,t,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;r.get(h)!==o&&(h.update(),r.set(h,o))}return c},dispose:function(){r=new WeakMap}}}function Os(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ap[r];if(s===void 0&&(s=new Float32Array(r),Ap[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function El(n,e){let t=Cp[e];t===void 0&&(t=new Int32Array(e),Cp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function g1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function v1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function x1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Lp.set(i),n.uniformMatrix2fv(this.addr,!1,Lp),Tt(t,i)}}function y1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Pp.set(i),n.uniformMatrix3fv(this.addr,!1,Pp),Tt(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Rp.set(i),n.uniformMatrix4fv(this.addr,!1,Rp),Tt(t,i)}}function M1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function w1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function S1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function T1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function R1(n,e,t){let i=this.cache,r=t.allocateTextureUnit(),s;i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),this.type===n.SAMPLER_2D_SHADOW?(Ep.compareFunction=515,s=Ep):s=yf,t.setTexture2D(e||s,r)}function P1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Mf,r)}function L1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bf,r)}function I1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_f,r)}function D1(n,e){n.uniform1fv(this.addr,e)}function U1(n,e){let t=Os(e,this.size,2);n.uniform2fv(this.addr,t)}function N1(n,e){let t=Os(e,this.size,3);n.uniform3fv(this.addr,t)}function O1(n,e){let t=Os(e,this.size,4);n.uniform4fv(this.addr,t)}function F1(n,e){let t=Os(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z1(n,e){let t=Os(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k1(n,e){let t=Os(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B1(n,e){n.uniform1iv(this.addr,e)}function H1(n,e){n.uniform2iv(this.addr,e)}function V1(n,e){n.uniform3iv(this.addr,e)}function G1(n,e){n.uniform4iv(this.addr,e)}function W1(n,e){n.uniform1uiv(this.addr,e)}function j1(n,e){n.uniform2uiv(this.addr,e)}function X1(n,e){n.uniform3uiv(this.addr,e)}function q1(n,e){n.uniform4uiv(this.addr,e)}function Y1(n,e,t){let i=this.cache,r=e.length,s=El(t,r);St(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||yf,s[a])}function Z1(n,e,t){let i=this.cache,r=e.length,s=El(t,r);St(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Mf,s[a])}function J1(n,e,t){let i=this.cache,r=e.length,s=El(t,r);St(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bf,s[a])}function K1(n,e,t){let i=this.cache,r=e.length,s=El(t,r);St(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||_f,s[a])}function Ip(n,e){n.seq.push(e),n.map[e.id]=e}function $1(n,e,t){let i=n.name,r=i.length;for(th.lastIndex=0;;){let s=th.exec(i),a=th.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Ip(t,c===void 0?new qh(o,n,e):new Yh(o,n,e));break}{let h=t.map[o];h===void 0&&(h=new Zh(o),Ip(t,h)),t=h}}}function Dp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function Np(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),h=[],d=Math.max(l-6,0),u=Math.min(l+6,c.length);for(let p=d;p<u;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(n.getShaderSource(e),a)}return r}function eg(n,e){let t=(function(i){Ye._getMatrix(Up,Ye.workingColorSpace,i);let r=`mat3( ${Up.elements.map((s=>s.toFixed(4)))} )`;switch(Ye.getTransfer(i)){case Tl:return[r,"LinearTransferOETF"];case Je:return[r,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tg(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ig(){return Ye.getLuminanceCoefficients(ko),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ko.x.toFixed(4)}, ${ko.y.toFixed(4)}, ${ko.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function da(n){return n!==""}function Op(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Jh(n){return n.replace(ng,sg)}function sg(n,e){let t=Ve[e];if(t===void 0){let i=rg.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Jh(t)}function zp(n){return n.replace(ag,og)}function og(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function lg(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(S){let U="SHADOWMAP_TYPE_BASIC";return S.shadowMapType===1?U="SHADOWMAP_TYPE_PCF":S.shadowMapType===2?U="SHADOWMAP_TYPE_PCF_SOFT":S.shadowMapType===3&&(U="SHADOWMAP_TYPE_VSM"),U})(t),c=(function(S){let U="ENVMAP_TYPE_CUBE";if(S.envMap)switch(S.envMapMode){case ws:case Ss:U="ENVMAP_TYPE_CUBE";break;case Sl:U="ENVMAP_TYPE_CUBE_UV"}return U})(t),h=(function(S){let U="ENVMAP_MODE_REFLECTION";return S.envMap&&S.envMapMode===Ss&&(U="ENVMAP_MODE_REFRACTION"),U})(t),d=(function(S){let U="ENVMAP_BLENDING_NONE";if(S.envMap)switch(S.combine){case 0:U="ENVMAP_BLENDING_MULTIPLY";break;case 1:U="ENVMAP_BLENDING_MIX";break;case 2:U="ENVMAP_BLENDING_ADD"}return U})(t),u=(function(S){let U=S.envMapCubeUVHeight;if(U===null)return null;let G=Math.log2(U)-2,B=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:B,maxMip:G}})(t),p=(function(S){return[S.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",S.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)})(t),f=(function(S){let U=[];for(let G in S){let B=S[G];B!==!1&&U.push("#define "+G+" "+B)}return U.join(`
`)})(s),x=r.createProgram(),m,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(da).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(da).join(`
`),v.length>0&&(v+=`
`)):(m=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),v=[kp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ve.tonemapping_pars_fragment:"",t.toneMapping!==0?tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,eg("linearToOutputTexel",t.outputColorSpace),ig(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),a=Jh(a),a=Op(a,t),a=Fp(a,t),o=Jh(o),o=Op(o,t),o=Fp(o,t),a=zp(a),o=zp(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=g+m+a,_=g+v+o,T=Dp(r,r.VERTEX_SHADER,y),E=Dp(r,r.FRAGMENT_SHADER,_);function R(S){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(x).trim(),G=r.getShaderInfoLog(T).trim(),B=r.getShaderInfoLog(E).trim(),W=!0,X=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,E);else{let $=Np(r,T,"vertex"),Q=Np(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+$+`
`+Q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):G!==""&&B!==""||(X=!1);X&&(S.diagnostics={runnable:W,programLog:U,vertexShader:{log:G,prefix:m},fragmentShader:{log:B,prefix:v}})}r.deleteShader(T),r.deleteShader(E),D=new bs(r,x),A=(function(U,G){let B={},W=U.getProgramParameter(G,U.ACTIVE_ATTRIBUTES);for(let X=0;X<W;X++){let $=U.getActiveAttrib(G,X),Q=$.name,oe=1;$.type===U.FLOAT_MAT2&&(oe=2),$.type===U.FLOAT_MAT3&&(oe=3),$.type===U.FLOAT_MAT4&&(oe=4),B[Q]={type:$.type,location:U.getAttribLocation(G,Q),locationSize:oe}}return B})(r,x)}let D,A;r.attachShader(x,T),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x),this.getUniforms=function(){return D===void 0&&R(this),D},this.getAttributes=function(){return A===void 0&&R(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(x,37297)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}function hg(n,e,t,i,r,s,a){let o=new wa,l=new Kh,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return c.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,g,y,_){let T=y.fog,E=_.geometry,R=m.isMeshStandardMaterial?y.environment:null,D=(m.isMeshStandardMaterial?t:e).get(m.envMap||R),A=D&&D.mapping===Sl?D.image.height:null,P=f[m.type];m.precision!==null&&(p=r.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let S=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,U=S!==void 0?S.length:0,G,B,W,X,$=0;if(E.morphAttributes.position!==void 0&&($=1),E.morphAttributes.normal!==void 0&&($=2),E.morphAttributes.color!==void 0&&($=3),P){let qt=cn[P];G=qt.vertexShader,B=qt.fragmentShader}else G=m.vertexShader,B=m.fragmentShader,l.update(m),W=l.getVertexShaderID(m),X=l.getFragmentShaderID(m);let Q=n.getRenderTarget(),oe=n.state.buffers.depth.getReversed(),de=_.isInstancedMesh===!0,ie=_.isBatchedMesh===!0,z=!!m.map,Z=!!m.matcap,se=!!D,le=!!m.aoMap,L=!!m.lightMap,C=!!m.bumpMap,F=!!m.normalMap,k=!!m.displacementMap,M=!!m.emissiveMap,w=!!m.metalnessMap,b=!!m.roughnessMap,I=m.anisotropy>0,V=m.clearcoat>0,j=m.dispersion>0,H=m.iridescence>0,Y=m.sheen>0,ee=m.transmission>0,K=I&&!!m.anisotropyMap,ae=V&&!!m.clearcoatMap,ue=V&&!!m.clearcoatNormalMap,ge=V&&!!m.clearcoatRoughnessMap,ye=H&&!!m.iridescenceMap,Te=H&&!!m.iridescenceThicknessMap,_e=Y&&!!m.sheenColorMap,ne=Y&&!!m.sheenRoughnessMap,ve=!!m.specularMap,Se=!!m.specularColorMap,Ce=!!m.specularIntensityMap,me=ee&&!!m.transmissionMap,Ne=ee&&!!m.thicknessMap,Xe=!!m.gradientMap,kt=!!m.alphaMap,Bt=m.alphaTest>0,xt=!!m.alphaHash,Ht=!!m.extensions,ui=0;m.toneMapped&&(Q!==null&&Q.isXRRenderTarget!==!0||(ui=n.toneMapping));let q={shaderID:P,shaderType:m.type,shaderName:m.name,vertexShader:G,fragmentShader:B,defines:m.defines,customVertexShaderID:W,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:ie,batchingColor:ie&&_._colorsTexture!==null,instancing:de,instancingColor:de&&_.instanceColor!==null,instancingMorph:de&&_.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Us,alphaToCoverage:!!m.alphaToCoverage,map:z,matcap:Z,envMap:se,envMapMode:se&&D.mapping,envMapCubeUVHeight:A,aoMap:le,lightMap:L,bumpMap:C,normalMap:F,displacementMap:u&&k,emissiveMap:M,normalMapObjectSpace:F&&m.normalMapType===1,normalMapTangentSpace:F&&m.normalMapType===0,metalnessMap:w,roughnessMap:b,anisotropy:I,anisotropyMap:K,clearcoat:V,clearcoatMap:ae,clearcoatNormalMap:ue,clearcoatRoughnessMap:ge,dispersion:j,iridescence:H,iridescenceMap:ye,iridescenceThicknessMap:Te,sheen:Y,sheenColorMap:_e,sheenRoughnessMap:ne,specularMap:ve,specularColorMap:Se,specularIntensityMap:Ce,transmission:ee,transmissionMap:me,thicknessMap:Ne,gradientMap:Xe,opaque:m.transparent===!1&&m.blending===1&&m.alphaToCoverage===!1,alphaMap:kt,alphaTest:Bt,alphaHash:xt,combine:m.combine,mapUv:z&&x(m.map.channel),aoMapUv:le&&x(m.aoMap.channel),lightMapUv:L&&x(m.lightMap.channel),bumpMapUv:C&&x(m.bumpMap.channel),normalMapUv:F&&x(m.normalMap.channel),displacementMapUv:k&&x(m.displacementMap.channel),emissiveMapUv:M&&x(m.emissiveMap.channel),metalnessMapUv:w&&x(m.metalnessMap.channel),roughnessMapUv:b&&x(m.roughnessMap.channel),anisotropyMapUv:K&&x(m.anisotropyMap.channel),clearcoatMapUv:ae&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:ue&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(m.sheenRoughnessMap.channel),specularMapUv:ve&&x(m.specularMap.channel),specularColorMapUv:Se&&x(m.specularColorMap.channel),specularIntensityMapUv:Ce&&x(m.specularIntensityMap.channel),transmissionMapUv:me&&x(m.transmissionMap.channel),thicknessMapUv:Ne&&x(m.thicknessMap.channel),alphaMapUv:kt&&x(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(F||I),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!E.attributes.uv&&(z||kt),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.flatShading===!0,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:oe,skinning:_.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:$,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&g.length>0,shadowMapType:n.shadowMap.type,toneMapping:ui,decodeVideoTexture:z&&m.map.isVideoTexture===!0&&Ye.getTransfer(m.map.colorSpace)===Je,decodeVideoTextureEmissive:M&&m.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(m.emissiveMap.colorSpace)===Je,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===2,flipSided:m.side===1,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ht&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&m.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return q.vertexUv1s=c.has(1),q.vertexUv2s=c.has(2),q.vertexUv3s=c.has(3),c.clear(),q},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let g in m.defines)v.push(g),v.push(m.defines[g]);return m.isRawShaderMaterial===!1&&((function(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)})(v,m),(function(g,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),g.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),g.push(o.mask)})(v,m),v.push(n.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=f[m.type],g;if(v){let y=cn[v];g=J0.clone(y.uniforms)}else g=m.uniforms;return g},acquireProgram:function(m,v){let g;for(let y=0,_=h.length;y<_;y++){let T=h[y];if(T.cacheKey===v){g=T,++g.usedTimes;break}}return g===void 0&&(g=new lg(n,v,m,s),h.push(g)),g},releaseProgram:function(m){if(--m.usedTimes==0){let v=h.indexOf(m);h[v]=h[h.length-1],h.pop(),m.destroy()}},releaseShaderCache:function(m){l.remove(m)},programs:h,dispose:function(){l.dispose()}}}function ug(){let n=new WeakMap;return{has:function(e){return n.has(e)},get:function(e){let t=n.get(e);return t===void 0&&(t={},n.set(e,t)),t},remove:function(e){n.delete(e)},update:function(e,t,i){n.get(e)[t]=i},dispose:function(){n=new WeakMap}}}function dg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Bp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Hp(){let n=[],e=0,t=[],i=[],r=[];function s(a,o,l,c,h,d){let u=n[e];return u===void 0?(u={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:d},n[e]=u):(u.id=a.id,u.object=a,u.geometry=o,u.material=l,u.groupOrder=c,u.renderOrder=a.renderOrder,u.z=h,u.group=d),e++,u}return{opaque:t,transmissive:i,transparent:r,init:function(){e=0,t.length=0,i.length=0,r.length=0},push:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.push(u):l.transparent===!0?r.push(u):t.push(u)},unshift:function(a,o,l,c,h,d){let u=s(a,o,l,c,h,d);l.transmission>0?i.unshift(u):l.transparent===!0?r.unshift(u):t.unshift(u)},finish:function(){for(let a=e,o=n.length;a<o;a++){let l=n[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||dg),i.length>1&&i.sort(o||Bp),r.length>1&&r.sort(o||Bp)}}}function pg(){let n=new WeakMap;return{get:function(e,t){let i=n.get(e),r;return i===void 0?(r=new Hp,n.set(e,[r])):t>=i.length?(r=new Hp,i.push(r)):r=i[t],r},dispose:function(){n=new WeakMap}}}function fg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Oe};break;case"SpotLight":t={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O}}return n[e.id]=t,t}}}function gg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vg(n){let e=new fg,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new O);let r=new O,s=new Re,a=new Re;return{setup:function(o){let l=0,c=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let d=0,u=0,p=0,f=0,x=0,m=0,v=0,g=0,y=0,_=0,T=0;o.sort(gg);for(let R=0,D=o.length;R<D;R++){let A=o[R],P=A.color,S=A.intensity,U=A.distance,G=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)l+=P.r*S,c+=P.g*S,h+=P.b*S;else if(A.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(A.sh.coefficients[B],S);T++}else if(A.isDirectionalLight){let B=e.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let W=A.shadow,X=t.get(A);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=A.shadow.matrix,m++}i.directional[d]=B,d++}else if(A.isSpotLight){let B=e.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(P).multiplyScalar(S),B.distance=U,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,i.spot[p]=B;let W=A.shadow;if(A.map&&(i.spotLightMap[y]=A.map,y++,W.updateMatrices(A),A.castShadow&&_++),i.spotLightMatrix[p]=W.matrix,A.castShadow){let X=t.get(A);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,i.spotShadow[p]=X,i.spotShadowMap[p]=G,g++}p++}else if(A.isRectAreaLight){let B=e.get(A);B.color.copy(P).multiplyScalar(S),B.halfWidth.set(.5*A.width,0,0),B.halfHeight.set(0,.5*A.height,0),i.rectArea[f]=B,f++}else if(A.isPointLight){let B=e.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let W=A.shadow,X=t.get(A);X.shadowIntensity=W.intensity,X.shadowBias=W.bias,X.shadowNormalBias=W.normalBias,X.shadowRadius=W.radius,X.shadowMapSize=W.mapSize,X.shadowCameraNear=W.camera.near,X.shadowCameraFar=W.camera.far,i.pointShadow[u]=X,i.pointShadowMap[u]=G,i.pointShadowMatrix[u]=A.shadow.matrix,v++}i.point[u]=B,u++}else if(A.isHemisphereLight){let B=e.get(A);B.skyColor.copy(A.color).multiplyScalar(S),B.groundColor.copy(A.groundColor).multiplyScalar(S),i.hemi[x]=B,x++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=h;let E=i.hash;E.directionalLength===d&&E.pointLength===u&&E.spotLength===p&&E.rectAreaLength===f&&E.hemiLength===x&&E.numDirectionalShadows===m&&E.numPointShadows===v&&E.numSpotShadows===g&&E.numSpotMaps===y&&E.numLightProbes===T||(i.directional.length=d,i.spot.length=p,i.rectArea.length=f,i.point.length=u,i.hemi.length=x,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=g+y-_,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=T,E.directionalLength=d,E.pointLength=u,E.spotLength=p,E.rectAreaLength=f,E.hemiLength=x,E.numDirectionalShadows=m,E.numPointShadows=v,E.numSpotShadows=g,E.numSpotMaps=y,E.numLightProbes=T,i.version=mg++)},setupView:function(o,l){let c=0,h=0,d=0,u=0,p=0,f=l.matrixWorldInverse;for(let x=0,m=o.length;x<m;x++){let v=o[x];if(v.isDirectionalLight){let g=i.directional[c];g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(f),c++}else if(v.isSpotLight){let g=i.spot[d];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(f),d++}else if(v.isRectAreaLight){let g=i.rectArea[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),g.halfWidth.set(.5*v.width,0,0),g.halfHeight.set(0,.5*v.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),u++}else if(v.isPointLight){let g=i.point[h];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(f),h++}else if(v.isHemisphereLight){let g=i.hemi[p];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(f),p++}}},state:i}}function Vp(n){let e=new vg(n),t=[],i=[],r={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,t.length=0,i.length=0},state:r,setupLights:function(){e.setup(t)},setupLightsView:function(s){e.setupView(t,s)},pushLight:function(s){t.push(s)},pushShadow:function(s){i.push(s)}}}function xg(n){let e=new WeakMap;return{get:function(t,i=0){let r=e.get(t),s;return r===void 0?(s=new Vp(n),e.set(t,[s])):i>=r.length?(s=new Vp(n),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function yg(n,e,t){let i=new Rs,r=new pe,s=new pe,a=new ot,o=new Qh({depthPacking:3201}),l=new eu,c={},h=t.maxTextureSize,d={[Nu]:1,[n0]:0,[ri]:2},u=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new Qe;f.setAttribute("position",new fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;function g(E,R){let D=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Nn(r.x,r.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,D,u,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,D,p,x,null)}function y(E,R,D,A){let P=null,S=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)P=S;else if(P=D.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let U=P.uuid,G=R.uuid,B=c[U];B===void 0&&(B={},c[U]=B);let W=B[G];W===void 0&&(W=P.clone(),B[G]=W,R.addEventListener("dispose",T)),P=W}return P.visible=R.visible,P.wireframe=R.wireframe,P.side=A===3?R.shadowSide!==null?R.shadowSide:R.side:R.shadowSide!==null?R.shadowSide:d[R.side],P.alphaMap=R.alphaMap,P.alphaTest=R.alphaTest,P.map=R.map,P.clipShadows=R.clipShadows,P.clippingPlanes=R.clippingPlanes,P.clipIntersection=R.clipIntersection,P.displacementMap=R.displacementMap,P.displacementScale=R.displacementScale,P.displacementBias=R.displacementBias,P.wireframeLinewidth=R.wireframeLinewidth,P.linewidth=R.linewidth,D.isPointLight===!0&&P.isMeshDistanceMaterial===!0&&(n.properties.get(P).light=D),P}function _(E,R,D,A,P){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&P===3)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let U=e.update(E),G=E.material;if(Array.isArray(G)){let B=U.groups;for(let W=0,X=B.length;W<X;W++){let $=B[W],Q=G[$.materialIndex];if(Q&&Q.visible){let oe=y(E,Q,A,P);E.onBeforeShadow(n,E,R,D,U,oe,$),n.renderBufferDirect(D,null,U,oe,E,$),E.onAfterShadow(n,E,R,D,U,oe,$)}}}else if(G.visible){let B=y(E,G,A,P);E.onBeforeShadow(n,E,R,D,U,B,null),n.renderBufferDirect(D,null,U,B,E,null),E.onAfterShadow(n,E,R,D,U,B,null)}}let S=E.children;for(let U=0,G=S.length;U<G;U++)_(S[U],R,D,A,P)}function T(E){E.target.removeEventListener("dispose",T);for(let R in c){let D=c[R],A=E.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}this.render=function(E,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let A=n.getRenderTarget(),P=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),U=n.state;U.setBlending(0),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=v!==3&&this.type===3,B=v===3&&this.type!==3;for(let W=0,X=E.length;W<X;W++){let $=E[W],Q=$.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;r.copy(Q.mapSize);let oe=Q.getFrameExtents();if(r.multiply(oe),s.copy(Q.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/oe.x),r.x=s.x*oe.x,Q.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/oe.y),r.y=s.y*oe.y,Q.mapSize.y=s.y)),Q.map===null||G===!0||B===!0){let ie=this.type!==3?{minFilter:Qi,magFilter:Qi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Nn(r.x,r.y,ie),Q.map.texture.name=$.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let de=Q.getViewportCount();for(let ie=0;ie<de;ie++){let z=Q.getViewport(ie);a.set(s.x*z.x,s.y*z.y,s.x*z.z,s.y*z.w),U.viewport(a),Q.updateMatrices($,ie),i=Q.getFrustum(),_(R,D,Q.camera,$,this.type)}Q.isPointLightShadow!==!0&&this.type===3&&g(Q,D),Q.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(A,P,S)}}function Mg(n,e){let t=new function(){let b=!1,I=new ot,V=null,j=new ot(0,0,0,0);return{setMask:function(H){V===H||b||(n.colorMask(H,H,H,H),V=H)},setLocked:function(H){b=H},setClear:function(H,Y,ee,K,ae){ae===!0&&(H*=K,Y*=K,ee*=K),I.set(H,Y,ee,K),j.equals(I)===!1&&(n.clearColor(H,Y,ee,K),j.copy(I))},reset:function(){b=!1,V=null,j.set(-1,0,0,0)}}},i=new function(){let b=!1,I=!1,V=null,j=null,H=null;return{setReversed:function(Y){if(I!==Y){let ee=e.get("EXT_clip_control");I?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT);let K=H;H=null,this.setClear(K)}I=Y},getReversed:function(){return I},setTest:function(Y){Y?se(n.DEPTH_TEST):le(n.DEPTH_TEST)},setMask:function(Y){V===Y||b||(n.depthMask(Y),V=Y)},setFunc:function(Y){if(I&&(Y=_g[Y]),j!==Y){switch(Y){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:default:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL)}j=Y}},setLocked:function(Y){b=Y},setClear:function(Y){H!==Y&&(I&&(Y=1-Y),n.clearDepth(Y),H=Y)},reset:function(){b=!1,V=null,j=null,H=null,I=!1}}},r=new function(){let b=!1,I=null,V=null,j=null,H=null,Y=null,ee=null,K=null,ae=null;return{setTest:function(ue){b||(ue?se(n.STENCIL_TEST):le(n.STENCIL_TEST))},setMask:function(ue){I===ue||b||(n.stencilMask(ue),I=ue)},setFunc:function(ue,ge,ye){V===ue&&j===ge&&H===ye||(n.stencilFunc(ue,ge,ye),V=ue,j=ge,H=ye)},setOp:function(ue,ge,ye){Y===ue&&ee===ge&&K===ye||(n.stencilOp(ue,ge,ye),Y=ue,ee=ge,K=ye)},setLocked:function(ue){b=ue},setClear:function(ue){ae!==ue&&(n.clearStencil(ue),ae=ue)},reset:function(){b=!1,I=null,V=null,j=null,H=null,Y=null,ee=null,K=null,ae=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,x=null,m=null,v=null,g=null,y=null,_=new Oe(0,0,0),T=0,E=!1,R=null,D=null,A=null,P=null,S=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,B=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=B>=1):W.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=B>=2);let X=null,$={},Q=n.getParameter(n.SCISSOR_BOX),oe=n.getParameter(n.VIEWPORT),de=new ot().fromArray(Q),ie=new ot().fromArray(oe);function z(b,I,V,j){let H=new Uint8Array(4),Y=n.createTexture();n.bindTexture(b,Y),n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ee=0;ee<V;ee++)b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?n.texImage3D(I,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,H):n.texImage2D(I+ee,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,H);return Y}let Z={};function se(b){o[b]!==!0&&(n.enable(b),o[b]=!0)}function le(b){o[b]!==!1&&(n.disable(b),o[b]=!1)}Z[n.TEXTURE_2D]=z(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),r.setClear(0),se(n.DEPTH_TEST),i.setFunc(3),k(!1),M(1),se(n.CULL_FACE),F(0);let L={[Lr]:n.FUNC_ADD,[r0]:n.FUNC_SUBTRACT,[s0]:n.FUNC_REVERSE_SUBTRACT};L[103]=n.MIN,L[104]=n.MAX;let C={[a0]:n.ZERO,[o0]:n.ONE,[l0]:n.SRC_COLOR,[lh]:n.SRC_ALPHA,[f0]:n.SRC_ALPHA_SATURATE,[d0]:n.DST_COLOR,[h0]:n.DST_ALPHA,[c0]:n.ONE_MINUS_SRC_COLOR,[ch]:n.ONE_MINUS_SRC_ALPHA,[p0]:n.ONE_MINUS_DST_COLOR,[u0]:n.ONE_MINUS_DST_ALPHA,[m0]:n.CONSTANT_COLOR,[g0]:n.ONE_MINUS_CONSTANT_COLOR,[v0]:n.CONSTANT_ALPHA,[x0]:n.ONE_MINUS_CONSTANT_ALPHA};function F(b,I,V,j,H,Y,ee,K,ae,ue){if(b!==0){if(u===!1&&(se(n.BLEND),u=!0),b===5)H=H||I,Y=Y||V,ee=ee||j,I===f&&H===v||(n.blendEquationSeparate(L[I],L[H]),f=I,v=H),V===x&&j===m&&Y===g&&ee===y||(n.blendFuncSeparate(C[V],C[j],C[Y],C[ee]),x=V,m=j,g=Y,y=ee),K.equals(_)!==!1&&ae===T||(n.blendColor(K.r,K.g,K.b,ae),_.copy(K),T=ae),p=b,E=!1;else if(b!==p||ue!==E){if(f===Lr&&v===Lr||(n.blendEquation(n.FUNC_ADD),f=Lr,v=Lr),ue)switch(b){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}x=null,m=null,g=null,y=null,_.set(0,0,0),T=0,p=b,E=ue}}else u===!0&&(le(n.BLEND),u=!1)}function k(b){R!==b&&(b?n.frontFace(n.CW):n.frontFace(n.CCW),R=b)}function M(b){b!==0?(se(n.CULL_FACE),b!==D&&(b===1?n.cullFace(n.BACK):b===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):le(n.CULL_FACE),D=b}function w(b,I,V){b?(se(n.POLYGON_OFFSET_FILL),P===I&&S===V||(n.polygonOffset(I,V),P=I,S=V)):le(n.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:r},enable:se,disable:le,bindFramebuffer:function(b,I){return l[b]!==I&&(n.bindFramebuffer(b,I),l[b]=I,b===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=I),b===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=I),!0)},drawBuffers:function(b,I){let V=h,j=!1;if(b){V=c.get(I),V===void 0&&(V=[],c.set(I,V));let H=b.textures;if(V.length!==H.length||V[0]!==n.COLOR_ATTACHMENT0){for(let Y=0,ee=H.length;Y<ee;Y++)V[Y]=n.COLOR_ATTACHMENT0+Y;V.length=H.length,j=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,j=!0);j&&n.drawBuffers(V)},useProgram:function(b){return d!==b&&(n.useProgram(b),d=b,!0)},setBlending:F,setMaterial:function(b,I){b.side===2?le(n.CULL_FACE):se(n.CULL_FACE);let V=b.side===1;I&&(V=!V),k(V),b.blending===1&&b.transparent===!1?F(0):F(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let j=b.stencilWrite;r.setTest(j),j&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),w(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):le(n.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:k,setCullFace:M,setLineWidth:function(b){b!==A&&(G&&n.lineWidth(b),A=b)},setPolygonOffset:w,setScissorTest:function(b){b?se(n.SCISSOR_TEST):le(n.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=n.TEXTURE0+U-1),X!==b&&(n.activeTexture(b),X=b)},bindTexture:function(b,I,V){V===void 0&&(V=X===null?n.TEXTURE0+U-1:X);let j=$[V];j===void 0&&(j={type:void 0,texture:void 0},$[V]=j),j.type===b&&j.texture===I||(X!==V&&(n.activeTexture(V),X=V),n.bindTexture(b,I||Z[b]),j.type=b,j.texture=I)},unbindTexture:function(){let b=$[X];b!==void 0&&b.type!==void 0&&(n.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{n.compressedTexImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{n.compressedTexImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{n.texImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{n.texImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,I){let V=a.get(I);V===void 0&&(V=new WeakMap,a.set(I,V));let j=V.get(b);j===void 0&&(j=n.getUniformBlockIndex(I,b.name),V.set(b,j))},uniformBlockBinding:function(b,I){let V=a.get(I).get(b);s.get(I)!==V&&(n.uniformBlockBinding(I,V,b.__bindingPointIndex),s.set(I,V))},texStorage2D:function(){try{n.texStorage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{n.texStorage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{n.texSubImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{n.texSubImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){de.equals(b)===!1&&(n.scissor(b.x,b.y,b.z,b.w),de.copy(b))},viewport:function(b){ie.equals(b)===!1&&(n.viewport(b.x,b.y,b.z,b.w),ie.copy(b))},reset:function(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),i.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),o={},X=null,$={},l={},c=new WeakMap,h=[],d=null,u=!1,p=null,f=null,x=null,m=null,v=null,g=null,y=null,_=new Oe(0,0,0),T=0,E=!1,R=null,D=null,A=null,P=null,S=null,de.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),t.reset(),i.reset(),r.reset()}}}function Gp(n,e,t,i){let r=(function(s){switch(s){case rr:case af:return{byteLength:1,components:1};case _a:case of:case Ua:return{byteLength:2,components:1};case Fu:case zu:return{byteLength:2,components:4};case Ur:case Ou:case un:return{byteLength:4,components:1};case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(t){case cf:case uf:return n*e;case df:return n*e*2;case ku:case Bu:return n*e/r.components*r.byteLength;case pf:case Hu:return n*e*2/r.components*r.byteLength;case hf:return n*e*3/r.components*r.byteLength;case dn:case Vu:return n*e*4/r.components*r.byteLength;case Yo:case Zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jo:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:case vh:return Math.max(n,16)*Math.max(e,8)/4;case fh:case gh:return Math.max(n,8)*Math.max(e,8)/2;case xh:case yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _h:case Mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case bh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Th:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Rh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Dh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $o:case Nh:case Oh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ff:case Fh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zh:case kh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bg(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator!="undefined"&&/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,C){return p?new OffscreenCanvas(L,C):ba("canvas")}function x(L,C,F){let k=1,M=le(L);if((M.width>F||M.height>F)&&(k=F/Math.max(M.width,M.height)),k<1){if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let w=Math.floor(k*M.width),b=Math.floor(k*M.height);d===void 0&&(d=f(w,b));let I=C?f(w,b):d;return I.width=w,I.height=b,I.getContext("2d").drawImage(L,0,0,w,b),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+w+"x"+b+")."),I}return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),L}return L}function m(L){return L.generateMipmaps}function v(L){n.generateMipmap(L)}function g(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(L,C,F,k,M=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let w=C;if(C===n.RED&&(F===n.FLOAT&&(w=n.R32F),F===n.HALF_FLOAT&&(w=n.R16F),F===n.UNSIGNED_BYTE&&(w=n.R8)),C===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(w=n.R8UI),F===n.UNSIGNED_SHORT&&(w=n.R16UI),F===n.UNSIGNED_INT&&(w=n.R32UI),F===n.BYTE&&(w=n.R8I),F===n.SHORT&&(w=n.R16I),F===n.INT&&(w=n.R32I)),C===n.RG&&(F===n.FLOAT&&(w=n.RG32F),F===n.HALF_FLOAT&&(w=n.RG16F),F===n.UNSIGNED_BYTE&&(w=n.RG8)),C===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(w=n.RG8UI),F===n.UNSIGNED_SHORT&&(w=n.RG16UI),F===n.UNSIGNED_INT&&(w=n.RG32UI),F===n.BYTE&&(w=n.RG8I),F===n.SHORT&&(w=n.RG16I),F===n.INT&&(w=n.RG32I)),C===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(w=n.RGB8UI),F===n.UNSIGNED_SHORT&&(w=n.RGB16UI),F===n.UNSIGNED_INT&&(w=n.RGB32UI),F===n.BYTE&&(w=n.RGB8I),F===n.SHORT&&(w=n.RGB16I),F===n.INT&&(w=n.RGB32I)),C===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(w=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(w=n.RGBA16UI),F===n.UNSIGNED_INT&&(w=n.RGBA32UI),F===n.BYTE&&(w=n.RGBA8I),F===n.SHORT&&(w=n.RGBA16I),F===n.INT&&(w=n.RGBA32I)),C===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(w=n.RGB9_E5),C===n.RGBA){let b=M?Tl:Ye.getTransfer(k);F===n.FLOAT&&(w=n.RGBA32F),F===n.HALF_FLOAT&&(w=n.RGBA16F),F===n.UNSIGNED_BYTE&&(w=b===Je?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(w=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(w=n.RGB5_A1)}return w!==n.R16F&&w!==n.R32F&&w!==n.RG16F&&w!==n.RG32F&&w!==n.RGBA16F&&w!==n.RGBA32F||e.get("EXT_color_buffer_float"),w}function _(L,C){let F;return L?C===null||C===Ur||C===Ts?F=n.DEPTH24_STENCIL8:C===un?F=n.DEPTH32F_STENCIL8:C===_a&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ur||C===Ts?F=n.DEPTH_COMPONENT24:C===un?F=n.DEPTH_COMPONENT32F:C===_a&&(F=n.DEPTH_COMPONENT16),F}function T(L,C){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qi&&L.minFilter!==Kt?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function E(L){let C=L.target;C.removeEventListener("dispose",E),(function(F){let k=i.get(F);if(k.__webglInit===void 0)return;let M=F.source,w=u.get(M);if(w){let b=w[k.__cacheKey];b.usedTimes--,b.usedTimes===0&&D(F),Object.keys(w).length===0&&u.delete(M)}i.remove(F)})(C),C.isVideoTexture&&h.delete(C)}function R(L){let C=L.target;C.removeEventListener("dispose",R),(function(F){let k=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(k.__webglFramebuffer[w]))for(let b=0;b<k.__webglFramebuffer[w].length;b++)n.deleteFramebuffer(k.__webglFramebuffer[w][b]);else n.deleteFramebuffer(k.__webglFramebuffer[w]);k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer[w])}else{if(Array.isArray(k.__webglFramebuffer))for(let w=0;w<k.__webglFramebuffer.length;w++)n.deleteFramebuffer(k.__webglFramebuffer[w]);else n.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&n.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&n.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let w=0;w<k.__webglColorRenderbuffer.length;w++)k.__webglColorRenderbuffer[w]&&n.deleteRenderbuffer(k.__webglColorRenderbuffer[w]);k.__webglDepthRenderbuffer&&n.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let M=F.textures;for(let w=0,b=M.length;w<b;w++){let I=i.get(M[w]);I.__webglTexture&&(n.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(M[w])}i.remove(F)})(C)}function D(L){let C=i.get(L);n.deleteTexture(C.__webglTexture);let F=L.source;delete u.get(F)[C.__cacheKey],a.memory.textures--}let A=0;function P(L,C){let F=i.get(L);if(L.isVideoTexture&&(function(k){let M=a.render.frame;h.get(k)!==M&&(h.set(k,M),k.update())})(L),L.isRenderTargetTexture===!1&&L.version>0&&F.__version!==L.version){let k=L.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void X(F,L,C);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+C)}let S={[dh]:n.REPEAT,[ya]:n.CLAMP_TO_EDGE,[ph]:n.MIRRORED_REPEAT},U={[Qi]:n.NEAREST,[A0]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[Kt]:n.LINEAR,[Ac]:n.LINEAR_MIPMAP_NEAREST,[Ei]:n.LINEAR_MIPMAP_LINEAR},G={[C0]:n.NEVER,[N0]:n.ALWAYS,[R0]:n.LESS,[L0]:n.LEQUAL,[P0]:n.EQUAL,[U0]:n.GEQUAL,[I0]:n.GREATER,[D0]:n.NOTEQUAL};function B(L,C){if(C.type!==un||e.has("OES_texture_float_linear")!==!1||C.magFilter!==Kt&&C.magFilter!==Ac&&C.magFilter!==yo&&C.magFilter!==Ei&&C.minFilter!==Kt&&C.minFilter!==Ac&&C.minFilter!==yo&&C.minFilter!==Ei||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,S[C.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,S[C.wrapT]),L!==n.TEXTURE_3D&&L!==n.TEXTURE_2D_ARRAY||n.texParameteri(L,n.TEXTURE_WRAP_R,S[C.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,U[C.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,U[C.minFilter]),C.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,G[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Qi||C.minFilter!==yo&&C.minFilter!==Ei||C.type===un&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function W(L,C){let F=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",E));let k=C.source,M=u.get(k);M===void 0&&(M={},u.set(k,M));let w=(function(b){let I=[];return I.push(b.wrapS),I.push(b.wrapT),I.push(b.wrapR||0),I.push(b.magFilter),I.push(b.minFilter),I.push(b.anisotropy),I.push(b.internalFormat),I.push(b.format),I.push(b.type),I.push(b.generateMipmaps),I.push(b.premultiplyAlpha),I.push(b.flipY),I.push(b.unpackAlignment),I.push(b.colorSpace),I.join()})(C);if(w!==L.__cacheKey){M[w]===void 0&&(M[w]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),M[w].usedTimes++;let b=M[L.__cacheKey];b!==void 0&&(M[L.__cacheKey].usedTimes--,b.usedTimes===0&&D(C)),L.__cacheKey=w,L.__webglTexture=M[w].texture}return F}function X(L,C,F){let k=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(k=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(k=n.TEXTURE_3D);let M=W(L,C),w=C.source;t.bindTexture(k,L.__webglTexture,n.TEXTURE0+F);let b=i.get(w);if(w.version!==b.__version||M===!0){t.activeTexture(n.TEXTURE0+F);let I=Ye.getPrimaries(Ye.workingColorSpace),V=C.colorSpace===hn?null:Ye.getPrimaries(C.colorSpace),j=C.colorSpace===hn||I===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let H=x(C.image,!1,r.maxTextureSize);H=se(C,H);let Y=s.convert(C.format,C.colorSpace),ee=s.convert(C.type),K,ae=y(C.internalFormat,Y,ee,C.colorSpace,C.isVideoTexture);B(k,C);let ue=C.mipmaps,ge=C.isVideoTexture!==!0,ye=b.__version===void 0||M===!0,Te=w.dataReady,_e=T(C,H);if(C.isDepthTexture)ae=_(C.format===Es,C.type),ye&&(ge?t.texStorage2D(n.TEXTURE_2D,1,ae,H.width,H.height):t.texImage2D(n.TEXTURE_2D,0,ae,H.width,H.height,0,Y,ee,null));else if(C.isDataTexture)if(ue.length>0){ge&&ye&&t.texStorage2D(n.TEXTURE_2D,_e,ae,ue[0].width,ue[0].height);for(let ne=0,ve=ue.length;ne<ve;ne++)K=ue[ne],ge?Te&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,Y,ee,K.data):t.texImage2D(n.TEXTURE_2D,ne,ae,K.width,K.height,0,Y,ee,K.data);C.generateMipmaps=!1}else ge?(ye&&t.texStorage2D(n.TEXTURE_2D,_e,ae,H.width,H.height),Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,H.width,H.height,Y,ee,H.data)):t.texImage2D(n.TEXTURE_2D,0,ae,H.width,H.height,0,Y,ee,H.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ge&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,ae,ue[0].width,ue[0].height,H.depth);for(let ne=0,ve=ue.length;ne<ve;ne++)if(K=ue[ne],C.format!==dn)if(Y!==null)if(ge){if(Te)if(C.layerUpdates.size>0){let Se=Gp(K.width,K.height,C.format,C.type);for(let Ce of C.layerUpdates){let me=K.data.subarray(Ce*Se/K.data.BYTES_PER_ELEMENT,(Ce+1)*Se/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,Ce,K.width,K.height,1,Y,me)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,H.depth,Y,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ne,ae,K.width,K.height,H.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ne,0,0,0,K.width,K.height,H.depth,Y,ee,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ne,ae,K.width,K.height,H.depth,0,Y,ee,K.data)}else{ge&&ye&&t.texStorage2D(n.TEXTURE_2D,_e,ae,ue[0].width,ue[0].height);for(let ne=0,ve=ue.length;ne<ve;ne++)K=ue[ne],C.format!==dn?Y!==null?ge?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,Y,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ne,ae,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Te&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,K.width,K.height,Y,ee,K.data):t.texImage2D(n.TEXTURE_2D,ne,ae,K.width,K.height,0,Y,ee,K.data)}else if(C.isDataArrayTexture)if(ge){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,ae,H.width,H.height,H.depth),Te)if(C.layerUpdates.size>0){let ne=Gp(H.width,H.height,C.format,C.type);for(let ve of C.layerUpdates){let Se=H.data.subarray(ve*ne/H.data.BYTES_PER_ELEMENT,(ve+1)*ne/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,H.width,H.height,1,Y,ee,Se)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,Y,ee,H.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,H.width,H.height,H.depth,0,Y,ee,H.data);else if(C.isData3DTexture)ge?(ye&&t.texStorage3D(n.TEXTURE_3D,_e,ae,H.width,H.height,H.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,Y,ee,H.data)):t.texImage3D(n.TEXTURE_3D,0,ae,H.width,H.height,H.depth,0,Y,ee,H.data);else if(C.isFramebufferTexture){if(ye)if(ge)t.texStorage2D(n.TEXTURE_2D,_e,ae,H.width,H.height);else{let ne=H.width,ve=H.height;for(let Se=0;Se<_e;Se++)t.texImage2D(n.TEXTURE_2D,Se,ae,ne,ve,0,Y,ee,null),ne>>=1,ve>>=1}}else if(ue.length>0){if(ge&&ye){let ne=le(ue[0]);t.texStorage2D(n.TEXTURE_2D,_e,ae,ne.width,ne.height)}for(let ne=0,ve=ue.length;ne<ve;ne++)K=ue[ne],ge?Te&&t.texSubImage2D(n.TEXTURE_2D,ne,0,0,Y,ee,K):t.texImage2D(n.TEXTURE_2D,ne,ae,Y,ee,K);C.generateMipmaps=!1}else if(ge){if(ye){let ne=le(H);t.texStorage2D(n.TEXTURE_2D,_e,ae,ne.width,ne.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Y,ee,H)}else t.texImage2D(n.TEXTURE_2D,0,ae,Y,ee,H);m(C)&&v(k),b.__version=w.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function $(L,C,F,k,M,w){let b=s.convert(F.format,F.colorSpace),I=s.convert(F.type),V=y(F.internalFormat,b,I,F.colorSpace),j=i.get(C),H=i.get(F);if(H.__renderTarget=C,!j.__hasExternalTextures){let Y=Math.max(1,C.width>>w),ee=Math.max(1,C.height>>w);M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY?t.texImage3D(M,w,V,Y,ee,C.depth,0,b,I,null):t.texImage2D(M,w,V,Y,ee,0,b,I,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Z(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,k,M,H.__webglTexture,0,z(C)):(M===n.TEXTURE_2D||M>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,k,M,H.__webglTexture,w),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(L,C,F){if(n.bindRenderbuffer(n.RENDERBUFFER,L),C.depthBuffer){let k=C.depthTexture,M=k&&k.isDepthTexture?k.type:null,w=_(C.stencilBuffer,M),b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,I=z(C);Z(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I,w,C.width,C.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,I,w,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,w,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,L)}else{let k=C.textures;for(let M=0;M<k.length;M++){let w=k[M],b=s.convert(w.format,w.colorSpace),I=s.convert(w.type),V=y(w.internalFormat,b,I,w.colorSpace),j=z(C);F&&Z(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,j,V,C.width,C.height):Z(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,V,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,V,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(L){let C=i.get(L),F=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let k=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),k){let M=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,k.removeEventListener("dispose",M)};k.addEventListener("dispose",M),C.__depthDisposeCallback=M}C.__boundDepthTexture=k}if(L.depthTexture&&!C.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");(function(k,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!M.depthTexture||!M.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let w=i.get(M.depthTexture);w.__renderTarget=M,w.__webglTexture&&M.depthTexture.image.width===M.width&&M.depthTexture.image.height===M.height||(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),P(M.depthTexture,0);let b=w.__webglTexture,I=z(M);if(M.depthTexture.format===Ma)Z(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,b,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,b,0);else{if(M.depthTexture.format!==Es)throw new Error("Unknown depthTexture format");Z(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,b,0,I):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,b,0)}})(C.__webglFramebuffer,L)}else if(F){C.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[k]),C.__webglDepthbuffer[k]===void 0)C.__webglDepthbuffer[k]=n.createRenderbuffer(),Q(C.__webglDepthbuffer[k],L,!1);else{let M=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,w=C.__webglDepthbuffer[k];n.bindRenderbuffer(n.RENDERBUFFER,w),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,w)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Q(C.__webglDepthbuffer,L,!1);else{let k=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,M=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,M),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,M)}t.bindFramebuffer(n.FRAMEBUFFER,null)}let de=[],ie=[];function z(L){return Math.min(r.maxSamples,L.samples)}function Z(L){let C=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function se(L,C){let F=L.colorSpace,k=L.format,M=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||F!==Us&&F!==hn&&(Ye.getTransfer(F)===Je?k===dn&&M===rr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),C}function le(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=function(){let L=A;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),A+=1,L},this.resetTextureUnits=function(){A=0},this.setTexture2D=P,this.setTexture2DArray=function(L,C){let F=i.get(L);L.version>0&&F.__version!==L.version?X(F,L,C):t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+C)},this.setTexture3D=function(L,C){let F=i.get(L);L.version>0&&F.__version!==L.version?X(F,L,C):t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+C)},this.setTextureCube=function(L,C){let F=i.get(L);L.version>0&&F.__version!==L.version?(function(k,M,w){if(M.image.length!==6)return;let b=W(k,M),I=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+w);let V=i.get(I);if(I.version!==V.__version||b===!0){t.activeTexture(n.TEXTURE0+w);let j=Ye.getPrimaries(Ye.workingColorSpace),H=M.colorSpace===hn?null:Ye.getPrimaries(M.colorSpace),Y=M.colorSpace===hn||j===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ee=M.isCompressedTexture||M.image[0].isCompressedTexture,K=M.image[0]&&M.image[0].isDataTexture,ae=[];for(let me=0;me<6;me++)ae[me]=ee||K?K?M.image[me].image:M.image[me]:x(M.image[me],!0,r.maxCubemapSize),ae[me]=se(M,ae[me]);let ue=ae[0],ge=s.convert(M.format,M.colorSpace),ye=s.convert(M.type),Te=y(M.internalFormat,ge,ye,M.colorSpace),_e=M.isVideoTexture!==!0,ne=V.__version===void 0||b===!0,ve=I.dataReady,Se,Ce=T(M,ue);if(B(n.TEXTURE_CUBE_MAP,M),ee){_e&&ne&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Te,ue.width,ue.height);for(let me=0;me<6;me++){Se=ae[me].mipmaps;for(let Ne=0;Ne<Se.length;Ne++){let Xe=Se[Ne];M.format!==dn?ge!==null?_e?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,Xe.width,Xe.height,ge,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,Te,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,0,0,Xe.width,Xe.height,ge,ye,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne,Te,Xe.width,Xe.height,0,ge,ye,Xe.data)}}}else{if(Se=M.mipmaps,_e&&ne){Se.length>0&&Ce++;let me=le(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,Te,me.width,me.height)}for(let me=0;me<6;me++)if(K){_e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ae[me].width,ae[me].height,ge,ye,ae[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Te,ae[me].width,ae[me].height,0,ge,ye,ae[me].data);for(let Ne=0;Ne<Se.length;Ne++){let Xe=Se[Ne].image[me].image;_e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,Xe.width,Xe.height,ge,ye,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,Te,Xe.width,Xe.height,0,ge,ye,Xe.data)}}else{_e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ge,ye,ae[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Te,ge,ye,ae[me]);for(let Ne=0;Ne<Se.length;Ne++){let Xe=Se[Ne];_e?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,0,0,ge,ye,Xe.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ne+1,Te,ge,ye,Xe.image[me])}}}m(M)&&v(n.TEXTURE_CUBE_MAP),V.__version=I.version,M.onUpdate&&M.onUpdate(M)}k.__version=M.version})(F,L,C):t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+C)},this.rebindTextures=function(L,C,F){let k=i.get(L);C!==void 0&&$(k.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&oe(L)},this.setupRenderTarget=function(L){let C=L.texture,F=i.get(L),k=i.get(C);L.addEventListener("dispose",R);let M=L.textures,w=L.isWebGLCubeRenderTarget===!0,b=M.length>1;if(b||(k.__webglTexture===void 0&&(k.__webglTexture=n.createTexture()),k.__version=C.version,a.memory.textures++),w){F.__webglFramebuffer=[];for(let I=0;I<6;I++)if(C.mipmaps&&C.mipmaps.length>0){F.__webglFramebuffer[I]=[];for(let V=0;V<C.mipmaps.length;V++)F.__webglFramebuffer[I][V]=n.createFramebuffer()}else F.__webglFramebuffer[I]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){F.__webglFramebuffer=[];for(let I=0;I<C.mipmaps.length;I++)F.__webglFramebuffer[I]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(b)for(let I=0,V=M.length;I<V;I++){let j=i.get(M[I]);j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Z(L)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let I=0;I<M.length;I++){let V=M[I];F.__webglColorRenderbuffer[I]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[I]);let j=s.convert(V.format,V.colorSpace),H=s.convert(V.type),Y=y(V.internalFormat,j,H,V.colorSpace,L.isXRRenderTarget===!0),ee=z(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,Y,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+I,n.RENDERBUFFER,F.__webglColorRenderbuffer[I])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(F.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(w){t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture),B(n.TEXTURE_CUBE_MAP,C);for(let I=0;I<6;I++)if(C.mipmaps&&C.mipmaps.length>0)for(let V=0;V<C.mipmaps.length;V++)$(F.__webglFramebuffer[I][V],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,V);else $(F.__webglFramebuffer[I],L,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(C)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(b){for(let I=0,V=M.length;I<V;I++){let j=M[I],H=i.get(j);t.bindTexture(n.TEXTURE_2D,H.__webglTexture),B(n.TEXTURE_2D,j),$(F.__webglFramebuffer,L,j,n.COLOR_ATTACHMENT0+I,n.TEXTURE_2D,0),m(j)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let I=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(I=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,k.__webglTexture),B(I,C),C.mipmaps&&C.mipmaps.length>0)for(let V=0;V<C.mipmaps.length;V++)$(F.__webglFramebuffer[V],L,C,n.COLOR_ATTACHMENT0,I,V);else $(F.__webglFramebuffer,L,C,n.COLOR_ATTACHMENT0,I,0);m(C)&&v(I),t.unbindTexture()}L.depthBuffer&&oe(L)},this.updateRenderTargetMipmap=function(L){let C=L.textures;for(let F=0,k=C.length;F<k;F++){let M=C[F];if(m(M)){let w=g(L),b=i.get(M).__webglTexture;t.bindTexture(w,b),v(w),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(L){if(L.samples>0){if(Z(L)===!1){let C=L.textures,F=L.width,k=L.height,M=n.COLOR_BUFFER_BIT,w=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,b=i.get(L),I=C.length>1;if(I)for(let V=0;V<C.length;V++)t.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,b.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,b.__webglFramebuffer);for(let V=0;V<C.length;V++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(M|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(M|=n.STENCIL_BUFFER_BIT)),I){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,b.__webglColorRenderbuffer[V]);let j=i.get(C[V]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,j,0)}n.blitFramebuffer(0,0,F,k,0,0,F,k,M,n.NEAREST),l===!0&&(de.length=0,ie.length=0,de.push(n.COLOR_ATTACHMENT0+V),L.depthBuffer&&L.resolveDepthBuffer===!1&&(de.push(w),ie.push(w),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),I)for(let V=0;V<C.length;V++){t.bindFramebuffer(n.FRAMEBUFFER,b.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,b.__webglColorRenderbuffer[V]);let j=i.get(C[V]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.TEXTURE_2D,j,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,b.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let C=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Z}function wg(n,e){return{convert:function(t,i=""){let r,s=Ye.getTransfer(i);if(t===rr)return n.UNSIGNED_BYTE;if(t===Fu)return n.UNSIGNED_SHORT_4_4_4_4;if(t===zu)return n.UNSIGNED_SHORT_5_5_5_1;if(t===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(t===af)return n.BYTE;if(t===of)return n.SHORT;if(t===_a)return n.UNSIGNED_SHORT;if(t===Ou)return n.INT;if(t===Ur)return n.UNSIGNED_INT;if(t===un)return n.FLOAT;if(t===Ua)return n.HALF_FLOAT;if(t===cf)return n.ALPHA;if(t===hf)return n.RGB;if(t===dn)return n.RGBA;if(t===uf)return n.LUMINANCE;if(t===df)return n.LUMINANCE_ALPHA;if(t===Ma)return n.DEPTH_COMPONENT;if(t===Es)return n.DEPTH_STENCIL;if(t===ku)return n.RED;if(t===Bu)return n.RED_INTEGER;if(t===pf)return n.RG;if(t===Hu)return n.RG_INTEGER;if(t===Vu)return n.RGBA_INTEGER;if(t===Yo||t===Zo||t===Jo||t===Ko)if(s===Je){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(t===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(t===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===fh||t===mh||t===gh||t===vh){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(t===fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===gh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===xh||t===yh||t===_h){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(t===xh||t===yh)return s===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(t===_h)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(t===Mh||t===bh||t===wh||t===Sh||t===Th||t===Eh||t===Ah||t===Ch||t===Rh||t===Ph||t===Lh||t===Ih||t===Dh||t===Uh){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(t===Mh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===bh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===wh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Sh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Th)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Eh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Ah)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Ch)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Rh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Ph)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Lh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Ih)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Dh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Uh)return s===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===$o||t===Nh||t===Oh){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(t===$o)return s===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Oh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===ff||t===Fh||t===zh||t===kh){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(t===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(t===Fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===zh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ts?n.UNSIGNED_INT_24_8:n[t]!==void 0?n[t]:null}}}function Eg(n,e){function t(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,t(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,t(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,t(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===1&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,t(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===1&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,t(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,t(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,Rr.copy(l),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),r.envMapRotation.value.setFromMatrix4(Tg.makeRotationFromEuler(Rr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,t(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,vf(n)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,h,d){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===1&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,h){let d=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(r,s)):s.isPointsMaterial?(function(c,h,d,u){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*d,c.scale.value=.5*u,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function Ag(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,u,p,f){let x=d.value,m=u+"_"+p;if(f[m]===void 0)return f[m]=typeof x=="number"||typeof x=="boolean"?x:x.clone(),!0;{let v=f[m];if(typeof x=="number"||typeof x=="boolean"){if(v!==x)return f[m]=x,!0}else if(v.equals(x)===!1)return v.copy(x),!0}return!1}function c(d){let u={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(u.boundary=4,u.storage=4):d.isVector2?(u.boundary=8,u.storage=8):d.isVector3||d.isColor?(u.boundary=16,u.storage=12):d.isVector4?(u.boundary=16,u.storage=16):d.isMatrix3?(u.boundary=48,u.storage=48):d.isMatrix4?(u.boundary=64,u.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),u}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=a.indexOf(u.__bindingPointIndex);a.splice(p,1),n.deleteBuffer(r[u.id]),delete r[u.id],delete s[u.id]}return{bind:function(d,u){let p=u.program;i.uniformBlockBinding(d,p)},update:function(d,u){let p=r[d.id];p===void 0&&((function(m){let v=m.uniforms,g=0,y=16;for(let T=0,E=v.length;T<E;T++){let R=Array.isArray(v[T])?v[T]:[v[T]];for(let D=0,A=R.length;D<A;D++){let P=R[D],S=Array.isArray(P.value)?P.value:[P.value];for(let U=0,G=S.length;U<G;U++){let B=c(S[U]),W=g%y,X=W%B.boundary,$=W+X;g+=X,$!==0&&y-$<B.storage&&(g+=y-$),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=g,g+=B.storage}}}let _=g%y;_>0&&(g+=y-_),m.__size=g,m.__cache={}})(d),p=(function(m){let v=(function(){for(let T=0;T<o;T++)if(a.indexOf(T)===-1)return a.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();m.__bindingPointIndex=v;let g=n.createBuffer(),y=m.__size,_=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,g),n.bufferData(n.UNIFORM_BUFFER,y,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,g),g})(d),r[d.id]=p,d.addEventListener("dispose",h));let f=u.program;i.updateUBOMapping(d,f);let x=e.render.frame;s[d.id]!==x&&((function(m){let v=r[m.id],g=m.uniforms,y=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let _=0,T=g.length;_<T;_++){let E=Array.isArray(g[_])?g[_]:[g[_]];for(let R=0,D=E.length;R<D;R++){let A=E[R];if(l(A,_,R,y)===!0){let P=A.__offset,S=Array.isArray(A.value)?A.value:[A.value],U=0;for(let G=0;G<S.length;G++){let B=S[G],W=c(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,P+U,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)})(d),s[d.id]=x)},dispose:function(){for(let d in r)n.deleteBuffer(r[d]);a=[],r={},s={}}}}function Wu(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,d){let u=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,r(a,o,u,p)},calc:function(s){let a=s*s;return n+e*s+t*a+i*(a*s)}}}function Xp(n,e,t,i,r){let s=.5*(i-e),a=.5*(r-t),o=n*n;return(2*t-2*i+s+a)*(n*o)+(-3*t+3*i-2*s-a)*o+s*n+t}function va(n,e,t,i){return(function(r,s){let a=1-r;return a*a*s})(n,e)+(function(r,s){return 2*(1-r)*r*s})(n,t)+(function(r,s){return r*r*s})(n,i)}function xa(n,e,t,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(n,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(n,t)+(function(s,a){return 3*(1-s)*s*s*a})(n,i)+(function(s,a){return s*s*s*a})(n,r)}function qp(n,e,t,i,r){let s,a;if(r===(function(o,l,c,h){let d=0;for(let u=l,p=c-h;u<c;u+=h)d+=(o[p]-o[u])*(o[u+1]+o[p+1]),p=u;return d})(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Yp(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Yp(s,n[s],n[s+1],a);return a&&Al(a,a.next)&&(Ra(a),a=a.next),a}function Br(n,e){if(!n)return n;e||(e=n);let t,i=n;do if(t=!1,i.steiner||!Al(i,i.next)&&ht(i.prev,i,i.next)!==0)i=i.next;else{if(Ra(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Aa(n,e,t,i,r,s,a){if(!n)return;!a&&s&&(function(h,d,u,p){let f=h;do f.z===0&&(f.z=fu(f.x,f.y,d,u,p)),f.prevZ=f.prev,f.nextZ=f.next,f=f.next;while(f!==h);f.prevZ.nextZ=null,f.prevZ=null,(function(x){let m,v,g,y,_,T,E,R,D=1;do{for(v=x,x=null,_=null,T=0;v;){for(T++,g=v,E=0,m=0;m<D&&(E++,g=g.nextZ,g);m++);for(R=D;E>0||R>0&&g;)E!==0&&(R===0||!g||v.z<=g.z)?(y=v,v=v.nextZ,E--):(y=g,g=g.nextZ,R--),_?_.nextZ=y:x=y,y.prevZ=_,_=y;v=g}_.nextZ=null,D*=2}while(T>1)})(f)})(n,i,r,s);let o,l,c=n;for(;n.prev!==n.next;)if(o=n.prev,l=n.next,s?Lg(n,i,r,s):Pg(n))e.push(o.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Ra(n),n=l.next,c=l.next;else if((n=l)===c){a?a===1?Aa(n=Ig(Br(n),e,t),e,t,i,r,s,2):a===2&&Dg(n,e,t,i,r,s):Aa(Br(n),e,t,i,r,s,1);break}}function Pg(n){let e=n.prev,t=n,i=n.next;if(ht(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=r<s?r<a?r:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,u=r>s?r>a?r:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&_s(r,o,s,l,a,c,f.x,f.y)&&ht(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Lg(n,e,t,i){let r=n.prev,s=n,a=n.next;if(ht(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,d=s.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,f=h<d?h<u?h:u:d<u?d:u,x=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,v=fu(p,f,e,t,i),g=fu(x,m,e,t,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=v&&_&&_.z<=g;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&_s(o,h,l,d,c,u,y.x,y.y)&&ht(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&_s(o,h,l,d,c,u,_.x,_.y)&&ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=v;){if(y.x>=p&&y.x<=x&&y.y>=f&&y.y<=m&&y!==r&&y!==a&&_s(o,h,l,d,c,u,y.x,y.y)&&ht(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=g;){if(_.x>=p&&_.x<=x&&_.y>=f&&_.y<=m&&_!==r&&_!==a&&_s(o,h,l,d,c,u,_.x,_.y)&&ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ig(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!Al(r,s)&&wf(r,i,i.next,s)&&Ca(r,s)&&Ca(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ra(i),Ra(i.next),i=n=s),i=i.next}while(i!==n);return Br(i)}function Dg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zg(a,o)){let l=Sf(a,o);return a=Br(a,a.next),l=Br(l,l.next),Aa(a,e,t,i,r,s,0),void Aa(l,e,t,i,r,s,0)}o=o.next}a=a.next}while(a!==n)}function Ug(n,e){return n.x-e.x}function Ng(n,e){let t=(function(r,s){let a,o=s,l=-1/0,c=r.x,h=r.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let m=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(m<=c&&m>l&&(l=m,a=o.x<o.next.x?o:o.next,m===c))return a}o=o.next}while(o!==s);if(!a)return null;let d=a,u=a.x,p=a.y,f,x=1/0;o=a;do c>=o.x&&o.x>=u&&c!==o.x&&_s(h<p?c:l,h,u,p,h<p?l:c,h,o.x,o.y)&&(f=Math.abs(h-o.y)/(c-o.x),Ca(o,r)&&(f<x||f===x&&(o.x>a.x||o.x===a.x&&Og(a,o)))&&(a=o,x=f)),o=o.next;while(o!==d);return a})(n,e);if(!t)return e;let i=Sf(t,n);return Br(i,i.next),Br(t,t.next)}function Og(n,e){return ht(n.prev,n,e.prev)<0&&ht(e.next,n,n.next)<0}function fu(n,e,t,i,r){return(n=1431655765&((n=858993459&((n=252645135&((n=16711935&((n=(n-t)*r|0)|n<<8))|n<<4))|n<<2))|n<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Fg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function _s(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function zg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!(function(t,i){let r=t;do{if(r.i!==t.i&&r.next.i!==t.i&&r.i!==i.i&&r.next.i!==i.i&&wf(r,r.next,t,i))return!0;r=r.next}while(r!==t);return!1})(n,e)&&(Ca(n,e)&&Ca(e,n)&&(function(t,i){let r=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==t);return s})(n,e)&&(ht(n.prev,n,e.prev)||ht(n,e.prev,e))||Al(n,e)&&ht(n.prev,n,n.next)>0&&ht(e.prev,e,e.next)>0)}function ht(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Al(n,e){return n.x===e.x&&n.y===e.y}function wf(n,e,t,i){let r=Xo(ht(n,e,t)),s=Xo(ht(n,e,i)),a=Xo(ht(t,i,n)),o=Xo(ht(t,i,e));return r!==s&&a!==o||!(r!==0||!jo(n,t,e))||!(s!==0||!jo(n,i,e))||!(a!==0||!jo(t,n,i))||!(o!==0||!jo(t,e,i))}function jo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xo(n){return n>0?1:n<0?-1:0}function Ca(n,e){return ht(n.prev,n,n.next)<0?ht(n,e,n.next)>=0&&ht(n,n.prev,e)>=0:ht(n,e,n.prev)<0||ht(n,n.next,e)<0}function Sf(n,e){let t=new mu(n.i,n.x,n.y),i=new mu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Yp(n,e,t,i){let r=new mu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Kp(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)!==!0&&t.has(r)!==!0&&(t.add(i),t.add(r),!0)}function qo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function nf(n,e){return n.distance-e.distance}function Uu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Uu(s[a],e,t,!0)}}var rf,Nu,n0,ri,Lr,r0,s0,a0,o0,l0,c0,lh,ch,h0,u0,d0,p0,f0,m0,g0,v0,x0,y0,_0,M0,b0,w0,S0,T0,E0,sf,ws,Ss,hh,uh,Sl,dh,ya,ph,Qi,A0,yo,Kt,Ac,Ei,rr,af,of,_a,Ou,Ur,un,Ua,Fu,zu,Ts,lf,cf,hf,dn,uf,df,Ma,Es,ku,Bu,pf,Hu,Vu,Yo,Zo,Jo,Ko,fh,mh,gh,vh,xh,yh,_h,Mh,bh,wh,Sh,Th,Eh,Ah,Ch,Rh,Ph,Lh,Ih,Dh,Uh,$o,Nh,Oh,ff,Fh,zh,kh,el,Bh,Cc,Zd,Jd,Kd,hn,bt,Us,Tl,Je,as,C0,R0,P0,L0,I0,D0,U0,N0,$d,Qd,As,tl,sr,Vt,Qo,Hh,pe,ze,Pc,ep,Ye,tp,ip,np,rp,sp,os,Vh,z0,il,k0,ni,ot,Gh,Nn,nl,Wh,pn,O,Ic,ap,mi,Cn,Ji,_o,ls,cs,hs,Zn,Jn,Sr,oa,Mo,bo,Tr,B0,la,Uc,tn,Rn,Nc,wo,Kn,Oc,So,Fc,Nr,Re,us,Ki,H0,V0,$n,To,di,op,lp,fn,wa,G0,cp,ds,Pn,Eo,ca,W0,j0,hp,up,dp,pp,X0,ps,zc,wt,$i,Ln,kc,In,fs,ms,fp,Bc,Hc,Vc,Gc,Wc,jc,tr,gf,Qn,Ao,Oe,Gt,q0,Or,nn,z2,yt,Co,fi,rl,sl,Pe,Z0,Ti,qc,gs,pi,ha,Pt,Qe,mp,Er,Ro,gp,Po,Lo,Io,Yc,Do,vp,Uo,lt,gt,J0,Ai,Sa,er,xp,yp,Jt,vs,jh,al,Xh,Zc,K0,$0,Dn,Ar,Oo,Rs,Ta,Ve,xe,cn,Fo,Cr,e1,ar,_p,ua,Jc,Mp,Kc,$c,Qc,eh,Pr,xs,bp,ol,ll,yf,Ep,_f,Mf,bf,Ap,Cp,Rp,Pp,Lp,qh,Yh,Zh,th,bs,Q1,Up,ko,ng,rg,ag,cg,Kh,$h,mg,Qh,eu,_g,tu,ir,Sg,ga,iu,nu,Rr,Tg,cl,hl,k2,B2,H2,V2,G2,W2,j2,X2,q2,Y2,Z2,J2,K2,$2,Q2,ex,tx,ix,nx,rx,sx,ax,ox,lx,Fr,cx,hx,ul,ys,Wp,Bo,jp,Cg,pa,fa,Ps,ru,ux,dx,px,fx,mx,gx,vx,xx,yx,_x,Mx,bx,wx,Sx,Tx,Ex,Ax,Cx,Rx,Px,Lx,Ix,Dx,Ci,Ea,su,Ho,ih,nh,rh,Ls,dl,au,pl,ou,fl,ml,gl,vl,lu,zr,xl,cu,hu,Et,uu,kr,du,Vo,Go,sh,Wo,pu,Is,Rg,nr,Pa,kg,Hr,gu,vu,xu,rn,yu,_u,Mu,La,bu,Ux,mn,Ds,wu,Su,Tu,en,Ir,Eu,Au,Cu,yl,Dr,Ru,$p,Pu,Hg,Ia,Lu,_l,Ml,bl,ah,Qp,ef,Iu,Nx,Ox,Fx,Du,Da,zx,kx,Bx,Hx,Vx,Gx,Wx,jx,Xx,qx,Yx,ju,Vg,oh,Gg,Wg,jg,at,Zx,tf,wl,Jx,Kx,$x,Qx,ey,ty,iy,ny,ry,sy,ay,oy,ly,cy,hy,uy,dy,Ri=Rt(()=>{rf=2,Nu=0,n0=1,ri=2,Lr=100,r0=101,s0=102,a0=200,o0=201,l0=202,c0=203,lh=204,ch=205,h0=206,u0=207,d0=208,p0=209,f0=210,m0=211,g0=212,v0=213,x0=214,y0=0,_0=1,M0=2,b0=3,w0=4,S0=5,T0=6,E0=7,sf=300,ws=301,Ss=302,hh=303,uh=304,Sl=306,dh=1e3,ya=1001,ph=1002,Qi=1003,A0=1004,yo=1005,Kt=1006,Ac=1007,Ei=1008,rr=1009,af=1010,of=1011,_a=1012,Ou=1013,Ur=1014,un=1015,Ua=1016,Fu=1017,zu=1018,Ts=1020,lf=35902,cf=1021,hf=1022,dn=1023,uf=1024,df=1025,Ma=1026,Es=1027,ku=1028,Bu=1029,pf=1030,Hu=1031,Vu=1033,Yo=33776,Zo=33777,Jo=33778,Ko=33779,fh=35840,mh=35841,gh=35842,vh=35843,xh=36196,yh=37492,_h=37496,Mh=37808,bh=37809,wh=37810,Sh=37811,Th=37812,Eh=37813,Ah=37814,Ch=37815,Rh=37816,Ph=37817,Lh=37818,Ih=37819,Dh=37820,Uh=37821,$o=36492,Nh=36494,Oh=36495,ff=36283,Fh=36284,zh=36285,kh=36286,el=2300,Bh=2301,Cc=2302,Zd=2400,Jd=2401,Kd=2402,hn="",bt="srgb",Us="srgb-linear",Tl="linear",Je="srgb",as=7680,C0=512,R0=513,P0=514,L0=515,I0=516,D0=517,U0=518,N0=519,$d=35044,Qd="300 es",As=2e3,tl=2001,sr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qo=Math.PI/180,Hh=180/Math.PI;pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ze=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],f=i[8],x=r[0],m=r[3],v=r[6],g=r[1],y=r[4],_=r[7],T=r[2],E=r[5],R=r[8];return s[0]=a*x+o*g+l*T,s[3]=a*m+o*y+l*E,s[6]=a*v+o*_+l*R,s[1]=c*x+h*g+d*T,s[4]=c*m+h*y+d*E,s[7]=c*v+h*_+d*R,s[2]=u*x+p*g+f*T,s[5]=u*m+p*y+f*E,s[8]=u*v+p*_+f*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,f=t*d+i*u+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=d*x,e[1]=(r*c-h*i)*x,e[2]=(o*i-r*a)*x,e[3]=u*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new ze;ep={};Ye={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(n,e,t){return this.enabled!==!1&&e!==t&&e&&t&&(this.spaces[e].transfer===Je&&(n.r=Un(n.r),n.g=Un(n.g),n.b=Un(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Je&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===hn?Tl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};tp=[.64,.33,.3,.6,.15,.06],ip=[.2126,.7152,.0722],np=[.3127,.329],rp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ye.define({[Us]:{primaries:tp,whitePoint:np,transfer:Tl,toXYZ:rp,fromXYZ:sp,luminanceCoefficients:ip,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:tp,whitePoint:np,transfer:Je,toXYZ:rp,fromXYZ:sp,luminanceCoefficients:ip,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}});Vh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{os===void 0&&(os=ba("canvas")),os.width=e.width,os.height=e.height;let i=os.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ba("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Un(s[a]/255);return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*Un(t[i]/255)):t[i]=Un(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z0=0,il=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Lc(r[a].image)):s.push(Lc(r[a]))}else s=Lc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};k0=0,ni=class n extends sr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=n.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ns(),this.name="",this.source=new il(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case dh:e.x=e.x-Math.floor(e.x);break;case ya:e.x=e.x<0?0:1;break;case ph:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case dh:e.y=e.y-Math.floor(e.y);break;case ya:e.y=e.y<0?0:1;break;case ph:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null,ni.DEFAULT_MAPPING=sf,ni.DEFAULT_ANISOTROPY=1;ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],f=l[9],x=l[2],m=l[6],v=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,T=(v+1)/2,E=(h+u)/4,R=(d+x)/4,D=(f+m)/4;return y>_&&y>T?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=R/i):_>T?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=E/r,s=D/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=R/s,r=D/s),this.set(i,r,s,t),this}let g=Math.sqrt((m-f)*(m-f)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(m-f)/g,this.y=(d-x)/g,this.z=(u-h)/g,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gh=class extends sr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new ni(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new il(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Gh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nl=class extends ni{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Wh=class extends ni{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Qi,this.minFilter=Qi,this.wrapR=ya,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},pn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],f=s[a+2],x=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=d);if(o===1)return e[t+0]=u,e[t+1]=p,e[t+2]=f,void(e[t+3]=x);if(d!==x||l!==u||c!==p||h!==f){let m=1-o,v=l*u+c*p+h*f+d*x,g=v>=0?1:-1,y=1-v*v;if(y>Number.EPSILON){let T=Math.sqrt(y),E=Math.atan2(T,v*g);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let _=o*g;if(l=l*m+u*_,c=c*m+p*_,h=h*m+f*_,d=d*m+x*_,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+h*d+l*p-c*u,e[t+1]=l*f+h*u+c*d-o*p,e[t+2]=c*f+h*p+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"YXZ":this._x=u*h*d+c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"ZXY":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d-u*p*f;break;case"ZYX":this._x=u*h*d-c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d+u*p*f;break;case"YZX":this._x=u*h*d+c*p*f,this._y=c*p*d+u*h*f,this._z=c*h*f-u*p*d,this._w=c*h*d-u*p*f;break;case"XZY":this._x=u*h*d-c*p*f,this._y=c*p*d-u*h*f,this._z=c*h*f+u*p*d,this._w=c*h*d+u*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new O,ap=new pn,mi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ji):Ji.fromBufferAttribute(s,a),Ji.applyMatrix4(e.matrixWorld),this.expandByPoint(Ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_o.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(e.matrixWorld),this.union(_o)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ji),Ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),Mo.subVectors(this.max,oa),ls.subVectors(e.a,oa),cs.subVectors(e.b,oa),hs.subVectors(e.c,oa),Zn.subVectors(cs,ls),Jn.subVectors(hs,cs),Sr.subVectors(ls,hs);let t=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-Sr.z,Sr.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,Sr.z,0,-Sr.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-Sr.y,Sr.x,0];return!!Dc(t,ls,cs,hs,Mo)&&(t=[1,0,0,0,1,0,0,0,1],!!Dc(t,ls,cs,hs,Mo)&&(bo.crossVectors(Zn,Jn),t=[bo.x,bo.y,bo.z],Dc(t,ls,cs,hs,Mo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ji).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cn=[new O,new O,new O,new O,new O,new O,new O,new O],Ji=new O,_o=new mi,ls=new O,cs=new O,hs=new O,Zn=new O,Jn=new O,Sr=new O,oa=new O,Mo=new O,bo=new O,Tr=new O;B0=new mi,la=new O,Uc=new O,tn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):B0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;la.subVectors(e,this.center);let t=la.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=.5*(i-this.radius);this.center.addScaledVector(la,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(la.copy(e.center).add(Uc)),this.expandByPoint(la.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rn=new O,Nc=new O,wo=new O,Kn=new O,Oc=new O,So=new O,Fc=new O,Nr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Nc.copy(e).add(t).multiplyScalar(.5),wo.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Nc);let s=.5*e.distanceTo(t),a=-this.direction.dot(wo),o=Kn.dot(this.direction),l=-Kn.dot(wo),c=Kn.lengthSq(),h=Math.abs(1-a*a),d,u,p,f;if(h>0)if(d=a*l-o,u=a*o-l,f=s*h,d>=0)if(u>=-f)if(u<=f){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Nc).addScaledVector(wo,u),p}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);let i=Rn.dot(this.direction),r=Rn.dot(Rn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,t)))}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,i,r,s){Oc.subVectors(t,e),So.subVectors(i,e),Fc.crossVectors(Oc,So);let a,o=this.direction.dot(Fc);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Kn.subVectors(this.origin,e);let l=a*this.direction.dot(So.crossVectors(Kn,So));if(l<0)return null;let c=a*this.direction.dot(Oc.cross(Kn));if(c<0||l+c>o)return null;let h=-a*Kn.dot(Fc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class n{constructor(e,t,i,r,s,a,o,l,c,h,d,u,p,f,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,x,m)}set(e,t,i,r,s,a,o,l,c,h,d,u,p,f,x,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=r,v[1]=s,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=x,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/us.setFromMatrixColumn(e,0).length(),s=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*d,f=o*h,x=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+f*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,x=c*d;t[0]=u+x*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,x=c*d;t[0]=u-x*o,t[4]=-a*d,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,f=o*h,x=o*d;t[0]=l*h,t[4]=f*c-p,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=x-u*d,t[8]=f*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+f,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*l,p=a*c,f=o*l,x=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-f,t[2]=f*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H0,e,V0)}lookAt(e,t,i){let r=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),$n.crossVectors(i,di),$n.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),$n.crossVectors(i,di)),$n.normalize(),To.crossVectors(di,$n),r[0]=$n.x,r[4]=To.x,r[8]=di.x,r[1]=$n.y,r[5]=To.y,r[9]=di.y,r[2]=$n.z,r[6]=To.z,r[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],f=i[2],x=i[6],m=i[10],v=i[14],g=i[3],y=i[7],_=i[11],T=i[15],E=r[0],R=r[4],D=r[8],A=r[12],P=r[1],S=r[5],U=r[9],G=r[13],B=r[2],W=r[6],X=r[10],$=r[14],Q=r[3],oe=r[7],de=r[11],ie=r[15];return s[0]=a*E+o*P+l*B+c*Q,s[4]=a*R+o*S+l*W+c*oe,s[8]=a*D+o*U+l*X+c*de,s[12]=a*A+o*G+l*$+c*ie,s[1]=h*E+d*P+u*B+p*Q,s[5]=h*R+d*S+u*W+p*oe,s[9]=h*D+d*U+u*X+p*de,s[13]=h*A+d*G+u*$+p*ie,s[2]=f*E+x*P+m*B+v*Q,s[6]=f*R+x*S+m*W+v*oe,s[10]=f*D+x*U+m*X+v*de,s[14]=f*A+x*G+m*$+v*ie,s[3]=g*E+y*P+_*B+T*Q,s[7]=g*R+y*S+_*W+T*oe,s[11]=g*D+y*U+_*X+T*de,s[15]=g*A+y*G+_*$+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14];return e[3]*(+s*l*d-r*c*d-s*o*u+i*c*u+r*o*p-i*l*p)+e[7]*(+t*l*p-t*c*u+s*a*u-r*a*p+r*c*h-s*l*h)+e[11]*(+t*c*d-t*o*p-s*a*d+i*a*p+s*o*h-i*c*h)+e[15]*(-r*o*h-t*l*d+t*o*u+r*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],x=e[13],m=e[14],v=e[15],g=d*m*c-x*u*c+x*l*p-o*m*p-d*l*v+o*u*v,y=f*u*c-h*m*c-f*l*p+a*m*p+h*l*v-a*u*v,_=h*x*c-f*d*c+f*o*p-a*x*p-h*o*v+a*d*v,T=f*d*l-h*x*l-f*o*u+a*x*u+h*o*m-a*d*m,E=t*g+i*y+r*_+s*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=g*R,e[1]=(x*u*s-d*m*s-x*r*p+i*m*p+d*r*v-i*u*v)*R,e[2]=(o*m*s-x*l*s+x*r*c-i*m*c-o*r*v+i*l*v)*R,e[3]=(d*l*s-o*u*s-d*r*c+i*u*c+o*r*p-i*l*p)*R,e[4]=y*R,e[5]=(h*m*s-f*u*s+f*r*p-t*m*p-h*r*v+t*u*v)*R,e[6]=(f*l*s-a*m*s-f*r*c+t*m*c+a*r*v-t*l*v)*R,e[7]=(a*u*s-h*l*s+h*r*c-t*u*c-a*r*p+t*l*p)*R,e[8]=_*R,e[9]=(f*d*s-h*x*s-f*i*p+t*x*p+h*i*v-t*d*v)*R,e[10]=(a*x*s-f*o*s+f*i*c-t*x*c-a*i*v+t*o*v)*R,e[11]=(h*o*s-a*d*s-h*i*c+t*d*c+a*i*p-t*o*p)*R,e[12]=T*R,e[13]=(h*x*r-f*d*r+f*i*u-t*x*u-h*i*m+t*d*m)*R,e[14]=(f*o*r-a*x*r-f*i*l+t*x*l+a*i*m-t*o*m)*R,e[15]=(a*d*r-h*o*r+h*i*l-t*d*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,f=s*d,x=a*h,m=a*d,v=o*d,g=l*c,y=l*h,_=l*d,T=i.x,E=i.y,R=i.z;return r[0]=(1-(x+v))*T,r[1]=(p+_)*T,r[2]=(f-y)*T,r[3]=0,r[4]=(p-_)*E,r[5]=(1-(u+v))*E,r[6]=(m+g)*E,r[7]=0,r[8]=(f+y)*R,r[9]=(m-g)*R,r[10]=(1-(u+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=us.set(r[0],r[1],r[2]).length(),a=us.set(r[4],r[5],r[6]).length(),o=us.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ki.copy(this);let l=1/s,c=1/a,h=1/o;return Ki.elements[0]*=l,Ki.elements[1]*=l,Ki.elements[2]*=l,Ki.elements[4]*=c,Ki.elements[5]*=c,Ki.elements[6]*=c,Ki.elements[8]*=h,Ki.elements[9]*=h,Ki.elements[10]*=h,t.setFromRotationMatrix(Ki),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-r),d=(t+e)/(t-e),u=(i+r)/(i-r),p,f;if(o===As)p=-(a+s)/(a-s),f=-2*a*s/(a-s);else{if(o!==tl)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),f=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-r),d=1/(a-s),u=(t+e)*c,p=(i+r)*h,f,x;if(o===As)f=(a+s)*d,x=-2*d;else{if(o!==tl)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=s*d,x=-1*d}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},us=new O,Ki=new Re,H0=new O(0,0,0),V0=new O(1,1,1),$n=new O,To=new O,di=new O,op=new Re,lp=new pn,fn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return op.makeRotationFromQuaternion(e),this.setFromRotationMatrix(op,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lp.setFromEuler(this),this.setFromQuaternion(lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";wa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return!!(this.mask&e.mask)}isEnabled(e){return!!(this.mask&1<<e)}},G0=0,cp=new O,ds=new pn,Pn=new Re,Eo=new O,ca=new O,W0=new O,j0=new pn,hp=new O(1,0,0),up=new O(0,1,0),dp=new O(0,0,1),pp={type:"added"},X0={type:"removed"},ps={type:"childadded",child:null},zc={type:"childremoved",child:null},wt=class n extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new fn,i=new pn,r=new O(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new ze}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(hp,e)}rotateY(e){return this.rotateOnAxis(up,e)}rotateZ(e){return this.rotateOnAxis(dp,e)}translateOnAxis(e,t){return cp.copy(e).applyQuaternion(this.quaternion),this.position.add(cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hp,e)}translateY(e){return this.translateOnAxis(up,e)}translateZ(e){return this.translateOnAxis(dp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Eo.copy(e):Eo.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ca,Eo,this.up):Pn.lookAt(Eo,ca,this.up),this.quaternion.setFromRotationMatrix(Pn),r&&(Pn.extractRotation(r.matrixWorld),ds.setFromRotationMatrix(Pn),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pp),ps.child=e,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(X0),zc.child=e,this.dispatchEvent(zc),zc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pp),ps.child=e,this.dispatchEvent(ps),ps.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,W0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,j0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};wt.DEFAULT_UP=new O(0,1,0),wt.DEFAULT_MATRIX_AUTO_UPDATE=!0,wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$i=new O,Ln=new O,kc=new O,In=new O,fs=new O,ms=new O,fp=new O,Bc=new O,Hc=new O,Vc=new O,Gc=new ot,Wc=new ot,jc=new ot,tr=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$i.subVectors(e,t),r.cross($i);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){$i.subVectors(r,t),Ln.subVectors(i,t),kc.subVectors(e,t);let a=$i.dot($i),o=$i.dot(Ln),l=$i.dot(kc),c=Ln.dot(Ln),h=Ln.dot(kc),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,f=(a*h-o*l)*u;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,In)!==null&&In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(a,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Gc.setScalar(0),Wc.setScalar(0),jc.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,i),jc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gc,s.x),a.addScaledVector(Wc,s.y),a.addScaledVector(jc,s.z),a}static isFrontFacing(e,t,i,r){return $i.subVectors(i,t),Ln.subVectors(e,t),$i.cross(Ln).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),.5*$i.cross(Ln).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;fs.subVectors(r,i),ms.subVectors(s,i),Bc.subVectors(e,i);let l=fs.dot(Bc),c=ms.dot(Bc);if(l<=0&&c<=0)return t.copy(i);Hc.subVectors(e,r);let h=fs.dot(Hc),d=ms.dot(Hc);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(fs,a);Vc.subVectors(e,s);let p=fs.dot(Vc),f=ms.dot(Vc);if(f>=0&&p<=f)return t.copy(s);let x=p*c-l*f;if(x<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(ms,o);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return fp.subVectors(s,r),o=(d-h)/(d-h+(p-f)),t.copy(r).addScaledVector(fp,o);let v=1/(m+x+u);return a=x*v,o=u*v,t.copy(i).addScaledVector(fs,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Ao={h:0,s:0,l:0};Oe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ye.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ye.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ye.workingColorSpace){if(e=O0(e,1),t=Ot(t,0,1),i=Ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Xc(a,s,e+1/3),this.g=Xc(a,s,e),this.b=Xc(a,s,e-1/3)}return Ye.toWorkingColorSpace(this,r),this}setStyle(e,t=bt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=gf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return Ye.fromWorkingColorSpace(Gt.copy(this),e),65536*Math.round(Ot(255*Gt.r,0,255))+256*Math.round(Ot(255*Gt.g,0,255))+Math.round(Ot(255*Gt.b,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.fromWorkingColorSpace(Gt.copy(this),t);let i=Gt.r,r=Gt.g,s=Gt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ye.workingColorSpace){return Ye.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=bt){Ye.fromWorkingColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,r=Gt.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Ao);let i=Rc(Qn.h,Ao.h,t),r=Rc(Qn.s,Ao.s,t),s=Rc(Qn.l,Ao.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new Oe;Oe.NAMES=gf;q0=0,Or=class extends sr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Ns(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lh,this.blendDst=ch,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==lh&&(i.blendSrc=this.blendSrc),this.blendDst!==ch&&(i.blendDst=this.blendDst),this.blendEquation!==Lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(i.stencilFail=this.stencilFail),this.stencilZFail!==as&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},nn=class extends Or{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},z2=Y0();yt=new O,Co=new pe,fi=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$d,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=aa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ii(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=aa(t,this.array)),t}setX(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=aa(t,this.array)),t}setY(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=aa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=aa(t,this.array)),t}setW(e,t){return this.normalized&&(t=ii(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),i=ii(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),i=ii(i,this.array),r=ii(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ii(t,this.array),i=ii(i,this.array),r=ii(r,this.array),s=ii(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$d&&(e.usage=this.usage),e}},rl=class extends fi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},sl=class extends fi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Pe=class extends fi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Z0=0,Ti=new Re,qc=new wt,gs=new O,pi=new mi,ha=new mi,Pt=new O,Qe=class n extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?sl:rl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,i){return Ti.makeTranslation(e,t,i),this.applyMatrix4(Ti),this}scale(e,t,i){return Ti.makeScale(e,t,i),this.applyMatrix4(Ti),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(i,3))}else{for(let i=0,r=t.count;i<r;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];pi.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new O,1/0);if(e){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ha.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(pi.min,ha.min),pi.expandByPoint(Pt),Pt.addVectors(pi.max,ha.max),pi.expandByPoint(Pt)):(pi.expandByPoint(ha.min),pi.expandByPoint(ha.max))}pi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(e,c),Pt.add(gs)),r=Math.max(r,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fi(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new O,l[D]=new O;let c=new O,h=new O,d=new O,u=new pe,p=new pe,f=new pe,x=new O,m=new O;function v(D,A,P){c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),u.fromBufferAttribute(s,D),p.fromBufferAttribute(s,A),f.fromBufferAttribute(s,P),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let S=1/(p.x*f.y-f.x*p.y);isFinite(S)&&(x.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(S),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(S),o[D].add(x),o[A].add(x),o[P].add(x),l[D].add(m),l[A].add(m),l[P].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let D=0,A=g.length;D<A;++D){let P=g[D],S=P.start;for(let U=S,G=S+P.count;U<G;U+=3)v(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new O,_=new O,T=new O,E=new O;function R(D){T.fromBufferAttribute(r,D),E.copy(T);let A=o[D];y.copy(A),y.sub(T.multiplyScalar(T.dot(A))).normalize(),_.crossVectors(E,A);let P=_.dot(l[D])<0?-1:1;a.setXYZW(D,y.x,y.y,y.z,P)}for(let D=0,A=g.length;D<A;++D){let P=g[D],S=P.start;for(let U=S,G=S+P.count;U<G;U+=3)R(e.getX(U+0)),R(e.getX(U+1)),R(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fi(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),x=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let x=0,m=l.length;x<m;x++){p=o.isInterleavedBufferAttribute?l[x]*o.data.stride+o.offset:l[x]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new fi(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){let u=e(c[h],i);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mp=new Re,Er=new Nr,Ro=new tn,gp=new O,Po=new O,Lo=new O,Io=new O,Yc=new O,Do=new O,vp=new O,Uo=new O,lt=class extends wt{constructor(e=new Qe,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Do.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],d=s[l];h!==0&&(Yc.fromBufferAttribute(d,e),a?Do.addScaledVector(Yc,h):Do.addScaledVector(Yc.sub(t),h))}t.add(Do)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Ro.copy(i.boundingSphere),Ro.applyMatrix4(s),Er.copy(e.ray).recast(e.near),Ro.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Ro,gp)===null||Er.origin.distanceToSquared(gp)>(e.far-e.near)**2))return;mp.copy(s).invert(),Er.copy(e.ray).applyMatrix4(mp),i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Er)}}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],v=a[m.materialIndex];for(let g=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));g<y;g+=3)r=No(this,v,e,i,c,h,d,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);f<x;f+=3)r=No(this,a,e,i,c,h,d,o.getX(f),o.getX(f+1),o.getX(f+2)),r&&(r.faceIndex=Math.floor(f/3),t.push(r));else if(l!==void 0)if(Array.isArray(a))for(let f=0,x=u.length;f<x;f++){let m=u[f],v=a[m.materialIndex];for(let g=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));g<y;g+=3)r=No(this,v,e,i,c,h,d,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}else for(let f=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);f<x;f+=3)r=No(this,a,e,i,c,h,d,f,f+1,f+2),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}};gt=class n extends Qe{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;function f(x,m,v,g,y,_,T,E,R,D,A){let P=_/R,S=T/D,U=_/2,G=T/2,B=E/2,W=R+1,X=D+1,$=0,Q=0,oe=new O;for(let de=0;de<X;de++){let ie=de*S-G;for(let z=0;z<W;z++){let Z=z*P-U;oe[x]=Z*g,oe[m]=ie*y,oe[v]=B,c.push(oe.x,oe.y,oe.z),oe[x]=0,oe[m]=0,oe[v]=E>0?1:-1,h.push(oe.x,oe.y,oe.z),d.push(z/R),d.push(1-de/D),$+=1}}for(let de=0;de<D;de++)for(let ie=0;ie<R;ie++){let z=u+ie+W*de,Z=u+ie+W*(de+1),se=u+(ie+1)+W*(de+1),le=u+(ie+1)+W*de;l.push(z,Z,le),l.push(Z,se,le),Q+=6}o.addGroup(p,Q,A),p+=Q,u+=$}f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};J0={clone:Cs,merge:Zt},Ai=class extends Or{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sa=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=As}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},er=new O,xp=new pe,yp=new pe,Jt=class extends Sa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Hh*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Qo*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Hh*Math.atan(Math.tan(.5*Qo*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,xp,yp),t.subVectors(yp,xp)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Qo*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vs=-90,jh=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(vs,1,e,t);r.layers=this.layers,this.add(r);let s=new Jt(vs,1,e,t);s.layers=this.layers,this.add(s);let a=new Jt(vs,1,e,t);a.layers=this.layers,this.add(a);let o=new Jt(vs,1,e,t);o.layers=this.layers,this.add(o);let l=new Jt(vs,1,e,t);l.layers=this.layers,this.add(l);let c=new Jt(vs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===As)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==tl)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},al=class extends ni{constructor(e,t,i,r,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:ws,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xh=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new al(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gt(5,5,5),s=new Ai({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let a=new lt(r,s),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Kt),new jh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Zc=new O,K0=new O,$0=new ze,Dn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Zc.subVectors(i,t).cross(K0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Zc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$0.getNormalMatrix(e),r=this.coplanarPoint(Zc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ar=new tn,Oo=new O,Rs=class{constructor(e=new Dn,t=new Dn,i=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],p=r[8],f=r[9],x=r[10],m=r[11],v=r[12],g=r[13],y=r[14],_=r[15];if(i[0].setComponents(l-s,u-c,m-p,_-v).normalize(),i[1].setComponents(l+s,u+c,m+p,_+v).normalize(),i[2].setComponents(l+a,u+h,m+f,_+g).normalize(),i[3].setComponents(l-a,u-h,m-f,_-g).normalize(),i[4].setComponents(l-o,u-d,m-x,_-y).normalize(),t===As)i[5].setComponents(l+o,u+d,m+x,_+y).normalize();else{if(t!==tl)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,d,x,y).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){return Ar.center.set(0,0,0),Ar.radius=.7071067811865476,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Oo.x=r.normal.x>0?e.max.x:e.min.x,Oo.y=r.normal.y>0?e.max.y:e.min.y,Oo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Ta=class n extends Qe{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],f=[],x=[],m=[];for(let v=0;v<h;v++){let g=v*u-a;for(let y=0;y<c;y++){let _=y*d-s;f.push(_,-g,0),x.push(0,0,1),m.push(y/o),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let g=0;g<o;g++){let y=g+c*v,_=g+c*(v+1),T=g+1+c*(v+1),E=g+1+c*v;p.push(y,_,E),p.push(_,T,E)}this.setIndex(p),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ve={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},xe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},cn={basic:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Zt([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Zt([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Zt([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Zt([xe.points,xe.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Zt([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Zt([xe.common,xe.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Zt([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Zt([xe.sprite,xe.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Zt([xe.common,xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Zt([xe.lights,xe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};cn.physical={uniforms:Zt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};Fo={r:0,b:0,g:0},Cr=new fn,e1=new Re;ar=class extends Sa{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_p=[.125,.215,.35,.446,.526,.582],ua=20,Jc=new ar,Mp=new Oe,Kc=null,$c=0,Qc=0,eh=!1,Pr=(1+Math.sqrt(5))/2,xs=1/Pr,bp=[new O(-Pr,xs,0),new O(Pr,xs,0),new O(-xs,0,Pr),new O(xs,0,Pr),new O(0,Pr,-xs),new O(0,Pr,xs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ol=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Kc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kc,$c,Qc),this._renderer.xr.enabled=eh,e.scissorTest=!1,zo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ws||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Ua,format:dn,colorSpace:Us,depthBuffer:!1},r=wp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wp(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,d=a-4+1+_p.length;for(let u=0;u<d;u++){let p=Math.pow(2,h);l.push(p);let f=1/p;u>a-4?f=_p[u-a+4-1]:u===0&&(f=0),c.push(f);let x=1/(p-2),m=-x,v=1+x,g=[m,m,v,m,v,v,m,m,v,v,m,v],y=6,_=6,T=3,E=2,R=1,D=new Float32Array(T*_*y),A=new Float32Array(E*_*y),P=new Float32Array(R*_*y);for(let U=0;U<y;U++){let G=U%3*2/3-1,B=U>2?0:-1,W=[G,B,0,G+2/3,B,0,G+2/3,B+1,0,G,B,0,G+2/3,B+1,0,G,B+1,0];D.set(W,T*_*U),A.set(g,E*_*U);let X=[U,U,U,U,U,U];P.set(X,R*_*U)}let S=new Qe;S.setAttribute("position",new fi(D,T)),S.setAttribute("uv",new fi(A,E)),S.setAttribute("faceIndex",new fi(P,R)),o.push(S),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(ua),h=new O(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:ua,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return r}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Jc)}_sceneToCubeUV(e,t,i,r){let s=new Jt(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Mp),l.toneMapping=0,l.autoClear=!1;let d=new nn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),u=new lt(new gt,d),p=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,p=!0):(d.color.copy(Mp),p=!0);for(let x=0;x<6;x++){let m=x%3;m===0?(s.up.set(0,a[x],0),s.lookAt(o[x],0,0)):m===1?(s.up.set(0,0,a[x]),s.lookAt(0,o[x],0)):(s.up.set(0,a[x],0),s.lookAt(0,0,o[x]));let v=this._cubeSize;zo(r,m*v,x>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(u,s),l.render(e,s)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ws||e.mapping===Ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sp());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new lt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;zo(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Jc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bp[(r-s-1)%bp.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new lt(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*u):2*Math.PI/39,f=s/p,x=isFinite(s)?1+Math.floor(3*f):ua;x>ua&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to 20`);let m=[],v=0;for(let _=0;_<ua;++_){let T=_/f,E=Math.exp(-T*T/2);m.push(E),_===0?v+=E:_<x&&(v+=2*E)}for(let _=0;_<m.length;_++)m[_]=m[_]/v;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:g}=this;d.dTheta.value=p,d.mipInt.value=g-i;let y=this._sizeLods[r];zo(t,3*y*(r>g-4?r-g+4:0),4*(this._cubeSize-y),3*y,2*y),l.setRenderTarget(t),l.render(h,Jc)}};ll=class extends ni{constructor(e,t,i,r,s,a,o,l,c,h=1026){if(h!==Ma&&h!==Es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ma&&(i=Ur),i===void 0&&h===Es&&(i=Ts),super(null,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Qi,this.minFilter=l!==void 0?l:Qi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},yf=new ni,Ep=new ll(1,1),_f=new nl,Mf=new Wh,bf=new al,Ap=[],Cp=[],Rp=new Float32Array(16),Pp=new Float32Array(9),Lp=new Float32Array(4);qh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return f1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return x1;case 35675:return y1;case 35676:return _1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return w1;case 35669:case 35673:return S1;case 5125:return T1;case 36294:return E1;case 36295:return A1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return P1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return I1}})(t.type)}},Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return D1;case 35664:return U1;case 35665:return N1;case 35666:return O1;case 35674:return F1;case 35675:return z1;case 35676:return k1;case 5124:case 35670:return B1;case 35667:case 35671:return H1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return j1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return K1}})(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},th=/(\w+)(\])?(\[|\.)?/g;bs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r);$1(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};Q1=0,Up=new ze;ko=new O;ng=/^[ \t]*#include +<([\w\d./]+)>/gm;rg=new Map;ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cg=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $h(e),t.set(e,i)),i}},$h=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};mg=0;Qh=class extends Or{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eu=class extends Or{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};_g={[y0]:1,[M0]:6,[w0]:7,[b0]:5,[_0]:0,[T0]:2,[E0]:4,[S0]:3};tu=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ir=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ir,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ir,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ir,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),v=this._getHandJoint(c,x);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,f=.005;c.inputState.pinching&&u>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ir;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new ni;e.properties.get(r).__webglTexture=t.texture,t.depthNear==i.depthNear&&t.depthFar==i.depthFar||(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ai({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ta(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends sr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,f=null,x=new iu,m=t.getContextAttributes(),v=null,g=null,y=[],_=[],T=new pe,E=null,R=new Jt;R.viewport=new ot;let D=new Jt;D.viewport=new ot;let A=[R,D],P=new tu,S=null,U=null;function G(ie){let z=_.indexOf(ie.inputSource);if(z===-1)return;let Z=y[z];Z!==void 0&&(Z.update(ie.inputSource,ie.frame,c||a),Z.dispatchEvent({type:ie.type,data:ie.inputSource}))}function B(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",W);for(let ie=0;ie<y.length;ie++){let z=_[ie];z!==null&&(_[ie]=null,y[ie].disconnect(z))}S=null,U=null,x.reset(),e.setRenderTarget(v),p=null,u=null,d=null,r=null,g=null,de.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}function W(ie){for(let z=0;z<ie.removed.length;z++){let Z=ie.removed[z],se=_.indexOf(Z);se>=0&&(_[se]=null,y[se].disconnect(Z))}for(let z=0;z<ie.added.length;z++){let Z=ie.added[z],se=_.indexOf(Z);if(se===-1){for(let L=0;L<y.length;L++){if(L>=_.length){_.push(Z),se=L;break}if(_[L]===null){_[L]=Z,se=L;break}}if(se===-1)break}let le=y[se];le&&le.connect(Z)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let z=y[ie];return z===void 0&&(z=new ga,y[ie]=z),z.getTargetRaySpace()},this.getControllerGrip=function(ie){let z=y[ie];return z===void 0&&(z=new ga,y[ie]=z),z.getGripSpace()},this.getHand=function(ie){let z=y[ie];return z===void 0&&(z=new ga,y[ie]=z),z.getHandSpace()},this.setFramebufferScaleFactor=function(ie){s=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){o=ie,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",B),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(T),r.renderState.layers===void 0){let z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,z),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Nn(p.framebufferWidth,p.framebufferHeight,{format:dn,type:rr,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let z=null,Z=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=m.stencil?Es:Ma,Z=m.stencil?Ts:Ur);let le={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(le),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new Nn(u.textureWidth,u.textureHeight,{format:dn,type:rr,depthTexture:new ll(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};let X=new O,$=new O;function Q(ie,z){z===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(z.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let z=ie.near,Z=ie.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&(Z=x.depthFar)),P.near=D.near=R.near=z,P.far=D.far=R.far=Z,S===P.near&&U===P.far||(r.updateRenderState({depthNear:P.near,depthFar:P.far}),S=P.near,U=P.far),R.layers.mask=2|ie.layers.mask,D.layers.mask=4|ie.layers.mask,P.layers.mask=R.layers.mask|D.layers.mask;let se=ie.parent,le=P.cameras;Q(P,se);for(let L=0;L<le.length;L++)Q(le[L],se);le.length===2?(function(L,C,F){X.setFromMatrixPosition(C.matrixWorld),$.setFromMatrixPosition(F.matrixWorld);let k=X.distanceTo($),M=C.projectionMatrix.elements,w=F.projectionMatrix.elements,b=M[14]/(M[10]-1),I=M[14]/(M[10]+1),V=(M[9]+1)/M[5],j=(M[9]-1)/M[5],H=(M[8]-1)/M[0],Y=(w[8]+1)/w[0],ee=b*H,K=b*Y,ae=k/(-H+Y),ue=ae*-H;if(C.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(ue),L.translateZ(ae),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),M[10]===-1)L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse);else{let ge=b+ae,ye=I+ae,Te=ee-ue,_e=K+(k-ue),ne=V*I/ye*ge,ve=j*I/ye*ge;L.projectionMatrix.makePerspective(Te,_e,ne,ve,ge,ye),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}})(P,R,D):P.projectionMatrix.copy(R.projectionMatrix),(function(L,C,F){F===null?L.matrix.copy(C.matrixWorld):(L.matrix.copy(F.matrixWorld),L.matrix.invert(),L.matrix.multiply(C.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=2*Hh*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)})(ie,P,se)},this.getCamera=function(){return P},this.getFoveation=function(){if(u!==null||p!==null)return l},this.setFoveation=function(ie){l=ie,u!==null&&(u.fixedFoveation=ie),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)};let oe=null,de=new xf;de.setAnimationLoop((function(ie,z){if(h=z.getViewerPose(c||a),f=z,h!==null){let Z=h.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let se=!1;Z.length!==P.cameras.length&&(P.cameras.length=0,se=!0);for(let L=0;L<Z.length;L++){let C=Z[L],F=null;if(p!==null)F=p.getViewport(C);else{let M=d.getViewSubImage(u,C);F=M.viewport,L===0&&(e.setRenderTargetTextures(g,M.colorTexture,u.ignoreDepthValues?void 0:M.depthStencilTexture),e.setRenderTarget(g))}let k=A[L];k===void 0&&(k=new Jt,k.layers.enable(L),k.viewport=new ot,A[L]=k),k.matrix.fromArray(C.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(C.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(F.x,F.y,F.width,F.height),L===0&&(P.matrix.copy(k.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),se===!0&&P.cameras.push(k)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")){let L=d.getDepthInformation(Z[0]);L&&L.isValid&&L.texture&&x.init(e,L,r.renderState)}}for(let Z=0;Z<y.length;Z++){let se=_[Z],le=y[Z];se!==null&&le!==void 0&&le.update(se,z,c||a)}oe&&oe(ie,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),f=null})),this.setAnimationLoop=function(ie){oe=ie},this.dispose=function(){}}},Rr=new fn,Tg=new Re;cl=class{constructor(e={}){let{canvas:t=F0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),x=new Int32Array(4),m=null,v=null,g=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=bt,this.toneMapping=0,this.toneMappingExposure=1;let _=this,T=!1,E=0,R=0,D=null,A=-1,P=null,S=new ot,U=new ot,G=null,B=new Oe(0),W=0,X=t.width,$=t.height,Q=1,oe=null,de=null,ie=new ot(0,0,X,$),z=new ot(0,0,X,$),Z=!1,se=new Rs,le=!1,L=!1,C=new Re,F=new Re,k=new O,M=new ot,w={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},b=!1;function I(){return D===null?Q:1}let V,j,H,Y,ee,K,ae,ue,ge,ye,Te,_e,ne,ve,Se,Ce,me,Ne,Xe,kt,Bt,xt,Ht,ui,q=i;function qt(N,J){return t.getContext(N,J)}try{let N={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",rs,!1),t.addEventListener("webglcontextrestored",Vi,!1),t.addEventListener("webglcontextcreationerror",Gi,!1),q===null){let J="webgl2";if(q=qt(J,N),q===null)throw qt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}function wi(){V=new l1(q),V.init(),xt=new wg(q,V),j=new r1(q,V,e,xt),H=new Mg(q,V),j.reverseDepthBuffer&&u&&H.buffers.depth.setReversed(!0),Y=new u1(q),ee=new ug,K=new bg(q,V,H,ee,j,xt,Y),ae=new a1(_),ue=new o1(_),ge=new Q0(q),Ht=new i1(q,ge),ye=new c1(q,ge,Y,Ht),Te=new p1(q,ye,ge,Y),Xe=new d1(q,j,K),Ce=new s1(ee),_e=new hg(_,ae,ue,V,j,Ht,Ce),ne=new Eg(_,ee),ve=new pg,Se=new xg(V),Ne=new t1(_,ae,ue,H,Te,p,l),me=new yg(_,Te,j),ui=new Ag(q,Y,j,H),kt=new n1(q,V,Y),Bt=new h1(q,V,Y),Y.programs=_e.programs,_.capabilities=j,_.extensions=V,_.properties=ee,_.renderLists=ve,_.shadowMap=me,_.state=H,_.info=Y}wi();let rt=new nu(_,q);function rs(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Vi(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let N=Y.autoReset,J=me.enabled,re=me.autoUpdate,he=me.needsUpdate,te=me.type;wi(),Y.autoReset=N,me.enabled=J,me.autoUpdate=re,me.needsUpdate=he,me.type=te}function Gi(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ti(N){let J=N.target;J.removeEventListener("dispose",ti),(function(re){(function(he){let te=ee.get(he).programs;te!==void 0&&(te.forEach((function(fe){_e.releaseProgram(fe)})),he.isShaderMaterial&&_e.releaseShaderCache(he))})(re),ee.remove(re)})(J)}function Wi(N,J,re){N.transparent===!0&&N.side===2&&N.forceSinglePass===!1?(N.side=1,N.needsUpdate=!0,xo(N,J,re),N.side=0,N.needsUpdate=!0,xo(N,J,re),N.side=2):xo(N,J,re)}this.xr=rt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let N=V.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=V.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(N){N!==void 0&&(Q=N,this.setSize(X,$,!1))},this.getSize=function(N){return N.set(X,$)},this.setSize=function(N,J,re=!0){rt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(X=N,$=J,t.width=Math.floor(N*Q),t.height=Math.floor(J*Q),re===!0&&(t.style.width=N+"px",t.style.height=J+"px"),this.setViewport(0,0,N,J))},this.getDrawingBufferSize=function(N){return N.set(X*Q,$*Q).floor()},this.setDrawingBufferSize=function(N,J,re){X=N,$=J,Q=re,t.width=Math.floor(N*re),t.height=Math.floor(J*re),this.setViewport(0,0,N,J)},this.getCurrentViewport=function(N){return N.copy(S)},this.getViewport=function(N){return N.copy(ie)},this.setViewport=function(N,J,re,he){N.isVector4?ie.set(N.x,N.y,N.z,N.w):ie.set(N,J,re,he),H.viewport(S.copy(ie).multiplyScalar(Q).round())},this.getScissor=function(N){return N.copy(z)},this.setScissor=function(N,J,re,he){N.isVector4?z.set(N.x,N.y,N.z,N.w):z.set(N,J,re,he),H.scissor(U.copy(z).multiplyScalar(Q).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(N){H.setScissorTest(Z=N)},this.setOpaqueSort=function(N){oe=N},this.setTransparentSort=function(N){de=N},this.getClearColor=function(N){return N.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(N=!0,J=!0,re=!0){let he=0;if(N){let te=!1;if(D!==null){let fe=D.texture.format;te=fe===Vu||fe===Hu||fe===Bu}if(te){let fe=D.texture.type,we=fe===rr||fe===Ur||fe===_a||fe===Ts||fe===Fu||fe===zu,Ee=Ne.getClearColor(),Ie=Ne.getClearAlpha(),ke=Ee.r,He=Ee.g,De=Ee.b;we?(f[0]=ke,f[1]=He,f[2]=De,f[3]=Ie,q.clearBufferuiv(q.COLOR,0,f)):(x[0]=ke,x[1]=He,x[2]=De,x[3]=Ie,q.clearBufferiv(q.COLOR,0,x))}else he|=q.COLOR_BUFFER_BIT}J&&(he|=q.DEPTH_BUFFER_BIT),re&&(he|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",rs,!1),t.removeEventListener("webglcontextrestored",Vi,!1),t.removeEventListener("webglcontextcreationerror",Gi,!1),ve.dispose(),Se.dispose(),ee.dispose(),ae.dispose(),ue.dispose(),Te.dispose(),Ht.dispose(),ui.dispose(),_e.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",mo),rt.removeEventListener("sessionend",go),Xi.stop()},this.renderBufferDirect=function(N,J,re,he,te,fe){J===null&&(J=w);let we=te.isMesh&&te.matrixWorld.determinant()<0,Ee=(function(qe,Yt,Nt,Ge,Fe){Yt.isScene!==!0&&(Yt=w),K.resetTextureUnits();let qi=Yt.fog,Mc=Ge.isMeshStandardMaterial?Yt.environment:null,ra=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Us,ss=(Ge.isMeshStandardMaterial?ue:ae).get(Ge.envMap||Mc),bc=Ge.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,wc=!!Nt.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),Sc=!!Nt.morphAttributes.position,qn=!!Nt.morphAttributes.normal,$m=!!Nt.morphAttributes.color,jd=0;Ge.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(jd=_.toneMapping));let Xd=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,Qm=Xd!==void 0?Xd.length:0,je=ee.get(Ge),e0=v.state.lights;if(le===!0&&(L===!0||qe!==P)){let Si=qe===P&&Ge.id===A;Ce.setState(Ge,qe,Si)}let Yi=!1;Ge.version===je.__version?je.needsLights&&je.lightsStateVersion!==e0.state.version||je.outputColorSpace!==ra||Fe.isBatchedMesh&&je.batching===!1?Yi=!0:Fe.isBatchedMesh||je.batching!==!0?Fe.isBatchedMesh&&je.batchingColor===!0&&Fe.colorTexture===null||Fe.isBatchedMesh&&je.batchingColor===!1&&Fe.colorTexture!==null||Fe.isInstancedMesh&&je.instancing===!1?Yi=!0:Fe.isInstancedMesh||je.instancing!==!0?Fe.isSkinnedMesh&&je.skinning===!1?Yi=!0:Fe.isSkinnedMesh||je.skinning!==!0?Fe.isInstancedMesh&&je.instancingColor===!0&&Fe.instanceColor===null||Fe.isInstancedMesh&&je.instancingColor===!1&&Fe.instanceColor!==null||Fe.isInstancedMesh&&je.instancingMorph===!0&&Fe.morphTexture===null||Fe.isInstancedMesh&&je.instancingMorph===!1&&Fe.morphTexture!==null||je.envMap!==ss||Ge.fog===!0&&je.fog!==qi?Yi=!0:je.numClippingPlanes===void 0||je.numClippingPlanes===Ce.numPlanes&&je.numIntersection===Ce.numIntersection?(je.vertexAlphas!==bc||je.vertexTangents!==wc||je.morphTargets!==Sc||je.morphNormals!==qn||je.morphColors!==$m||je.toneMapping!==jd||je.morphTargetsCount!==Qm)&&(Yi=!0):Yi=!0:Yi=!0:Yi=!0:Yi=!0:(Yi=!0,je.__version=Ge.version);let br=je.currentProgram;Yi===!0&&(br=xo(Ge,Yt,Fe));let qd=!1,sa=!1,Tc=!1,mt=br.getUniforms(),Yn=je.uniforms;if(H.useProgram(br.program)&&(qd=!0,sa=!0,Tc=!0),Ge.id!==A&&(A=Ge.id,sa=!0),qd||P!==qe){H.buffers.depth.getReversed()?(C.copy(qe.projectionMatrix),(function(wr){let st=wr.elements;st[2]=.5*st[2]+.5*st[3],st[6]=.5*st[6]+.5*st[7],st[10]=.5*st[10]+.5*st[11],st[14]=.5*st[14]+.5*st[15]})(C),(function(wr){let st=wr.elements;st[11]===-1?(st[10]=-st[10]-1,st[14]=-st[14]):(st[10]=-st[10],st[14]=1-st[14])})(C),mt.setValue(q,"projectionMatrix",C)):mt.setValue(q,"projectionMatrix",qe.projectionMatrix),mt.setValue(q,"viewMatrix",qe.matrixWorldInverse);let Si=mt.map.cameraPosition;Si!==void 0&&Si.setValue(q,k.setFromMatrixPosition(qe.matrixWorld)),j.logarithmicDepthBuffer&&mt.setValue(q,"logDepthBufFC",2/(Math.log(qe.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&mt.setValue(q,"isOrthographic",qe.isOrthographicCamera===!0),P!==qe&&(P=qe,sa=!0,Tc=!0)}if(Fe.isSkinnedMesh){mt.setOptional(q,Fe,"bindMatrix"),mt.setOptional(q,Fe,"bindMatrixInverse");let Si=Fe.skeleton;Si&&(Si.boneTexture===null&&Si.computeBoneTexture(),mt.setValue(q,"boneTexture",Si.boneTexture,K))}Fe.isBatchedMesh&&(mt.setOptional(q,Fe,"batchingTexture"),mt.setValue(q,"batchingTexture",Fe._matricesTexture,K),mt.setOptional(q,Fe,"batchingIdTexture"),mt.setValue(q,"batchingIdTexture",Fe._indirectTexture,K),mt.setOptional(q,Fe,"batchingColorTexture"),Fe._colorsTexture!==null&&mt.setValue(q,"batchingColorTexture",Fe._colorsTexture,K));let Ec=Nt.morphAttributes;Ec.position===void 0&&Ec.normal===void 0&&Ec.color===void 0||Xe.update(Fe,Nt,br),(sa||je.receiveShadow!==Fe.receiveShadow)&&(je.receiveShadow=Fe.receiveShadow,mt.setValue(q,"receiveShadow",Fe.receiveShadow)),Ge.isMeshGouraudMaterial&&Ge.envMap!==null&&(Yn.envMap.value=ss,Yn.flipEnvMap.value=ss.isCubeTexture&&ss.isRenderTargetTexture===!1?-1:1),Ge.isMeshStandardMaterial&&Ge.envMap===null&&Yt.environment!==null&&(Yn.envMapIntensity.value=Yt.environmentIntensity),sa&&(mt.setValue(q,"toneMappingExposure",_.toneMappingExposure),je.needsLights&&(Zi=Tc,(ln=Yn).ambientLightColor.needsUpdate=Zi,ln.lightProbe.needsUpdate=Zi,ln.directionalLights.needsUpdate=Zi,ln.directionalLightShadows.needsUpdate=Zi,ln.pointLights.needsUpdate=Zi,ln.pointLightShadows.needsUpdate=Zi,ln.spotLights.needsUpdate=Zi,ln.spotLightShadows.needsUpdate=Zi,ln.rectAreaLights.needsUpdate=Zi,ln.hemisphereLights.needsUpdate=Zi),qi&&Ge.fog===!0&&ne.refreshFogUniforms(Yn,qi),ne.refreshMaterialUniforms(Yn,Ge,Q,$,v.state.transmissionRenderTarget[qe.id]),bs.upload(q,Gd(je),Yn,K));var ln,Zi;if(Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&(bs.upload(q,Gd(je),Yn,K),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&mt.setValue(q,"center",Fe.center),mt.setValue(q,"modelViewMatrix",Fe.modelViewMatrix),mt.setValue(q,"normalMatrix",Fe.normalMatrix),mt.setValue(q,"modelMatrix",Fe.matrixWorld),Ge.isShaderMaterial||Ge.isRawShaderMaterial){let Si=Ge.uniformsGroups;for(let wr=0,st=Si.length;wr<st;wr++){let Yd=Si[wr];ui.update(Yd,br),ui.bind(Yd,br)}}return br})(N,J,re,he,te);H.setMaterial(he,we);let Ie=re.index,ke=1;if(he.wireframe===!0){if(Ie=ye.getWireframeAttribute(re),Ie===void 0)return;ke=2}let He=re.drawRange,De=re.attributes.position,We=He.start*ke,dt=(He.start+He.count)*ke;fe!==null&&(We=Math.max(We,fe.start*ke),dt=Math.min(dt,(fe.start+fe.count)*ke)),Ie!==null?(We=Math.max(We,0),dt=Math.min(dt,Ie.count)):De!=null&&(We=Math.max(We,0),dt=Math.min(dt,De.count));let tt=dt-We;if(tt<0||tt===1/0)return;let Mt;Ht.setup(te,he,Ee,re,Ie);let it=kt;if(Ie!==null&&(Mt=ge.get(Ie),it=Bt,it.setIndex(Mt)),te.isMesh)he.wireframe===!0?(H.setLineWidth(he.wireframeLinewidth*I()),it.setMode(q.LINES)):it.setMode(q.TRIANGLES);else if(te.isLine){let qe=he.linewidth;qe===void 0&&(qe=1),H.setLineWidth(qe*I()),te.isLineSegments?it.setMode(q.LINES):te.isLineLoop?it.setMode(q.LINE_LOOP):it.setMode(q.LINE_STRIP)}else te.isPoints?it.setMode(q.POINTS):te.isSprite&&it.setMode(q.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)it.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))it.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let qe=te._multiDrawStarts,Yt=te._multiDrawCounts,Nt=te._multiDrawCount,Ge=Ie?ge.get(Ie).bytesPerElement:1,Fe=ee.get(he).currentProgram.getUniforms();for(let qi=0;qi<Nt;qi++)Fe.setValue(q,"_gl_DrawID",qi),it.render(qe[qi]/Ge,Yt[qi])}else if(te.isInstancedMesh)it.renderInstances(We,tt,te.count);else if(re.isInstancedBufferGeometry){let qe=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Yt=Math.min(re.instanceCount,qe);it.renderInstances(We,tt,Yt)}else it.render(We,tt)},this.compile=function(N,J,re=null){re===null&&(re=N),v=Se.get(re),v.init(J),y.push(v),re.traverseVisible((function(te){te.isLight&&te.layers.test(J.layers)&&(v.pushLight(te),te.castShadow&&v.pushShadow(te))})),N!==re&&N.traverseVisible((function(te){te.isLight&&te.layers.test(J.layers)&&(v.pushLight(te),te.castShadow&&v.pushShadow(te))})),v.setupLights();let he=new Set;return N.traverse((function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let fe=te.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let Ee=fe[we];Wi(Ee,re,te),he.add(Ee)}else Wi(fe,re,te),he.add(fe)})),y.pop(),v=null,he},this.compileAsync=function(N,J,re=null){let he=this.compile(N,J,re);return new Promise((te=>{function fe(){he.forEach((function(we){ee.get(we).currentProgram.isReady()&&he.delete(we)})),he.size!==0?setTimeout(fe,10):te(N)}V.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)}))};let ji=null;function mo(){Xi.stop()}function go(){Xi.start()}let Xi=new xf;function _c(N,J,re,he){if(N.visible===!1)return;if(N.layers.test(J.layers)){if(N.isGroup)re=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(J);else if(N.isLight)v.pushLight(N),N.castShadow&&v.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||se.intersectsSprite(N)){he&&M.setFromMatrixPosition(N.matrixWorld).applyMatrix4(F);let fe=Te.update(N),we=N.material;we.visible&&m.push(N,fe,we,re,M.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||se.intersectsObject(N))){let fe=Te.update(N),we=N.material;if(he&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),M.copy(N.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),M.copy(fe.boundingSphere.center)),M.applyMatrix4(N.matrixWorld).applyMatrix4(F)),Array.isArray(we)){let Ee=fe.groups;for(let Ie=0,ke=Ee.length;Ie<ke;Ie++){let He=Ee[Ie],De=we[He.materialIndex];De&&De.visible&&m.push(N,fe,De,re,M.z,He)}}else we.visible&&m.push(N,fe,we,re,M.z,null)}}let te=N.children;for(let fe=0,we=te.length;fe<we;fe++)_c(te[fe],J,re,he)}function Bd(N,J,re,he){let te=N.opaque,fe=N.transmissive,we=N.transparent;v.setupLightsView(re),le===!0&&Ce.setGlobalState(_.clippingPlanes,re),he&&H.viewport(S.copy(he)),te.length>0&&vo(te,J,re),fe.length>0&&vo(fe,J,re),we.length>0&&vo(we,J,re),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Hd(N,J,re,he){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[he.id]===void 0&&(v.state.transmissionRenderTarget[he.id]=new Nn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?Ua:rr,minFilter:Ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let te=v.state.transmissionRenderTarget[he.id],fe=he.viewport||S;te.setSize(fe.z,fe.w);let we=_.getRenderTarget();_.setRenderTarget(te),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),b&&Ne.render(re);let Ee=_.toneMapping;_.toneMapping=0;let Ie=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),v.setupLightsView(he),le===!0&&Ce.setGlobalState(_.clippingPlanes,he),vo(N,re,he),K.updateMultisampleRenderTarget(te),K.updateRenderTargetMipmap(te),V.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let He=0,De=J.length;He<De;He++){let We=J[He],dt=We.object,tt=We.geometry,Mt=We.material,it=We.group;if(Mt.side===2&&dt.layers.test(he.layers)){let qe=Mt.side;Mt.side=1,Mt.needsUpdate=!0,Vd(dt,re,he,tt,Mt,it),Mt.side=qe,Mt.needsUpdate=!0,ke=!0}}ke===!0&&(K.updateMultisampleRenderTarget(te),K.updateRenderTargetMipmap(te))}_.setRenderTarget(we),_.setClearColor(B,W),Ie!==void 0&&(he.viewport=Ie),_.toneMapping=Ee}function vo(N,J,re){let he=J.isScene===!0?J.overrideMaterial:null;for(let te=0,fe=N.length;te<fe;te++){let we=N[te],Ee=we.object,Ie=we.geometry,ke=he===null?we.material:he,He=we.group;Ee.layers.test(re.layers)&&Vd(Ee,J,re,Ie,ke,He)}}function Vd(N,J,re,he,te,fe){N.onBeforeRender(_,J,re,he,te,fe),N.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),te.onBeforeRender(_,J,re,he,N,fe),te.transparent===!0&&te.side===2&&te.forceSinglePass===!1?(te.side=1,te.needsUpdate=!0,_.renderBufferDirect(re,J,he,te,N,fe),te.side=0,te.needsUpdate=!0,_.renderBufferDirect(re,J,he,te,N,fe),te.side=2):_.renderBufferDirect(re,J,he,te,N,fe),N.onAfterRender(_,J,re,he,te,fe)}function xo(N,J,re){J.isScene!==!0&&(J=w);let he=ee.get(N),te=v.state.lights,fe=v.state.shadowsArray,we=te.state.version,Ee=_e.getParameters(N,te.state,fe,J,re),Ie=_e.getProgramCacheKey(Ee),ke=he.programs;he.environment=N.isMeshStandardMaterial?J.environment:null,he.fog=J.fog,he.envMap=(N.isMeshStandardMaterial?ue:ae).get(N.envMap||he.environment),he.envMapRotation=he.environment!==null&&N.envMap===null?J.environmentRotation:N.envMapRotation,ke===void 0&&(N.addEventListener("dispose",ti),ke=new Map,he.programs=ke);let He=ke.get(Ie);if(He!==void 0){if(he.currentProgram===He&&he.lightsStateVersion===we)return Wd(N,Ee),He}else Ee.uniforms=_e.getUniforms(N),N.onBeforeCompile(Ee,_),He=_e.acquireProgram(Ee,Ie),ke.set(Ie,He),he.uniforms=Ee.uniforms;let De=he.uniforms;return(N.isShaderMaterial||N.isRawShaderMaterial)&&N.clipping!==!0||(De.clippingPlanes=Ce.uniform),Wd(N,Ee),he.needsLights=(function(We){return We.isMeshLambertMaterial||We.isMeshToonMaterial||We.isMeshPhongMaterial||We.isMeshStandardMaterial||We.isShadowMaterial||We.isShaderMaterial&&We.lights===!0})(N),he.lightsStateVersion=we,he.needsLights&&(De.ambientLightColor.value=te.state.ambient,De.lightProbe.value=te.state.probe,De.directionalLights.value=te.state.directional,De.directionalLightShadows.value=te.state.directionalShadow,De.spotLights.value=te.state.spot,De.spotLightShadows.value=te.state.spotShadow,De.rectAreaLights.value=te.state.rectArea,De.ltc_1.value=te.state.rectAreaLTC1,De.ltc_2.value=te.state.rectAreaLTC2,De.pointLights.value=te.state.point,De.pointLightShadows.value=te.state.pointShadow,De.hemisphereLights.value=te.state.hemi,De.directionalShadowMap.value=te.state.directionalShadowMap,De.directionalShadowMatrix.value=te.state.directionalShadowMatrix,De.spotShadowMap.value=te.state.spotShadowMap,De.spotLightMatrix.value=te.state.spotLightMatrix,De.spotLightMap.value=te.state.spotLightMap,De.pointShadowMap.value=te.state.pointShadowMap,De.pointShadowMatrix.value=te.state.pointShadowMatrix),he.currentProgram=He,he.uniformsList=null,He}function Gd(N){if(N.uniformsList===null){let J=N.currentProgram.getUniforms();N.uniformsList=bs.seqWithValue(J.seq,N.uniforms)}return N.uniformsList}function Wd(N,J){let re=ee.get(N);re.outputColorSpace=J.outputColorSpace,re.batching=J.batching,re.batchingColor=J.batchingColor,re.instancing=J.instancing,re.instancingColor=J.instancingColor,re.instancingMorph=J.instancingMorph,re.skinning=J.skinning,re.morphTargets=J.morphTargets,re.morphNormals=J.morphNormals,re.morphColors=J.morphColors,re.morphTargetsCount=J.morphTargetsCount,re.numClippingPlanes=J.numClippingPlanes,re.numIntersection=J.numClipIntersection,re.vertexAlphas=J.vertexAlphas,re.vertexTangents=J.vertexTangents,re.toneMapping=J.toneMapping}Xi.setAnimationLoop((function(N){ji&&ji(N)})),typeof self!="undefined"&&Xi.setContext(self),this.setAnimationLoop=function(N){ji=N,rt.setAnimationLoop(N),N===null?Xi.stop():Xi.start()},rt.addEventListener("sessionstart",mo),rt.addEventListener("sessionend",go),this.render=function(N,J){if(J!==void 0&&J.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(T===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(J),J=rt.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,J,D),v=Se.get(N,y.length),v.init(J),y.push(v),F.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),se.setFromProjectionMatrix(F),L=this.localClippingEnabled,le=Ce.init(this.clippingPlanes,L),m=ve.get(N,g.length),m.init(),g.push(m),rt.enabled===!0&&rt.isPresenting===!0){let fe=_.xr.getDepthSensingMesh();fe!==null&&_c(fe,J,-1/0,_.sortObjects)}_c(N,J,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(oe,de),b=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,b&&Ne.addToRenderList(m,N),this.info.render.frame++,le===!0&&Ce.beginShadows();let re=v.state.shadowsArray;me.render(re,N,J),le===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let he=m.opaque,te=m.transmissive;if(v.setupLights(),J.isArrayCamera){let fe=J.cameras;if(te.length>0)for(let we=0,Ee=fe.length;we<Ee;we++)Hd(he,te,N,fe[we]);b&&Ne.render(N);for(let we=0,Ee=fe.length;we<Ee;we++){let Ie=fe[we];Bd(m,N,Ie,Ie.viewport)}}else te.length>0&&Hd(he,te,N,J),b&&Ne.render(N),Bd(m,N,J);D!==null&&(K.updateMultisampleRenderTarget(D),K.updateRenderTargetMipmap(D)),N.isScene===!0&&N.onAfterRender(_,N,J),Ht.resetDefaultState(),A=-1,P=null,y.pop(),y.length>0?(v=y[y.length-1],le===!0&&Ce.setGlobalState(_.clippingPlanes,v.state.camera)):v=null,g.pop(),m=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(N,J,re){ee.get(N.texture).__webglTexture=J,ee.get(N.depthTexture).__webglTexture=re;let he=ee.get(N);he.__hasExternalTextures=!0,he.__autoAllocateDepthBuffer=re===void 0,he.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),he.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,J){let re=ee.get(N);re.__webglFramebuffer=J,re.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(N,J=0,re=0){D=N,E=J,R=re;let he=!0,te=null,fe=!1,we=!1;if(N){let Ee=ee.get(N);if(Ee.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(q.FRAMEBUFFER,null),he=!1;else if(Ee.__webglFramebuffer===void 0)K.setupRenderTarget(N);else if(Ee.__hasExternalTextures)K.rebindTextures(N,ee.get(N.texture).__webglTexture,ee.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let He=N.depthTexture;if(Ee.__boundDepthTexture!==He){if(He!==null&&ee.has(He)&&(N.width!==He.image.width||N.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(N)}}let Ie=N.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(we=!0);let ke=ee.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(te=Array.isArray(ke[J])?ke[J][re]:ke[J],fe=!0):te=N.samples>0&&K.useMultisampledRTT(N)===!1?ee.get(N).__webglMultisampledFramebuffer:Array.isArray(ke)?ke[re]:ke,S.copy(N.viewport),U.copy(N.scissor),G=N.scissorTest}else S.copy(ie).multiplyScalar(Q).floor(),U.copy(z).multiplyScalar(Q).floor(),G=Z;if(H.bindFramebuffer(q.FRAMEBUFFER,te)&&he&&H.drawBuffers(N,te),H.viewport(S),H.scissor(U),H.setScissorTest(G),fe){let Ee=ee.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee.__webglTexture,re)}else if(we){let Ee=ee.get(N.texture),Ie=J||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ee.__webglTexture,re||0,Ie)}A=-1},this.readRenderTargetPixels=function(N,J,re,he,te,fe,we){if(!N||!N.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ee.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee){H.bindFramebuffer(q.FRAMEBUFFER,Ee);try{let Ie=N.texture,ke=Ie.format,He=Ie.type;if(!j.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(He))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");J>=0&&J<=N.width-he&&re>=0&&re<=N.height-te&&q.readPixels(J,re,he,te,xt.convert(ke),xt.convert(He),fe)}finally{let Ie=D!==null?ee.get(D).__webglFramebuffer:null;H.bindFramebuffer(q.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(N,J,re,he,te,fe,we){if(!N||!N.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=ee.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee){let Ie=N.texture,ke=Ie.format,He=Ie.type;if(!j.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=N.width-he&&re>=0&&re<=N.height-te){H.bindFramebuffer(q.FRAMEBUFFER,Ee);let De=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,De),q.bufferData(q.PIXEL_PACK_BUFFER,fe.byteLength,q.STREAM_READ),q.readPixels(J,re,he,te,xt.convert(ke),xt.convert(He),0);let We=D!==null?ee.get(D).__webglFramebuffer:null;H.bindFramebuffer(q.FRAMEBUFFER,We);let dt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await(function(tt,Mt,it){return new Promise((function(qe,Yt){setTimeout((function Nt(){switch(tt.clientWaitSync(Mt,tt.SYNC_FLUSH_COMMANDS_BIT,0)){case tt.WAIT_FAILED:Yt();break;case tt.TIMEOUT_EXPIRED:setTimeout(Nt,it);break;default:qe()}}),it)}))})(q,dt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,De),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,fe),q.deleteBuffer(De),q.deleteSync(dt),fe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,J=null,re=0){N.isTexture!==!0&&(ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,N=arguments[1]);let he=Math.pow(2,-re),te=Math.floor(N.image.width*he),fe=Math.floor(N.image.height*he),we=J!==null?J.x:0,Ee=J!==null?J.y:0;K.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,re,0,0,we,Ee,te,fe),H.unbindTexture()},this.copyTextureToTexture=function(N,J,re=null,he=null,te=0){let fe,we,Ee,Ie,ke,He,De,We,dt;N.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture function signature has changed."),he=arguments[0]||null,N=arguments[1],J=arguments[2],te=arguments[3]||0,re=null);let tt=N.isCompressedTexture?N.mipmaps[te]:N.image;re!==null?(fe=re.max.x-re.min.x,we=re.max.y-re.min.y,Ee=re.isBox3?re.max.z-re.min.z:1,Ie=re.min.x,ke=re.min.y,He=re.isBox3?re.min.z:0):(fe=tt.width,we=tt.height,Ee=tt.depth||1,Ie=0,ke=0,He=0),he!==null?(De=he.x,We=he.y,dt=he.z):(De=0,We=0,dt=0);let Mt=xt.convert(J.format),it=xt.convert(J.type),qe;J.isData3DTexture?(K.setTexture3D(J,0),qe=q.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(K.setTexture2DArray(J,0),qe=q.TEXTURE_2D_ARRAY):(K.setTexture2D(J,0),qe=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,J.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,J.unpackAlignment);let Yt=q.getParameter(q.UNPACK_ROW_LENGTH),Nt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ge=q.getParameter(q.UNPACK_SKIP_PIXELS),Fe=q.getParameter(q.UNPACK_SKIP_ROWS),qi=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,tt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,tt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ie),q.pixelStorei(q.UNPACK_SKIP_ROWS,ke),q.pixelStorei(q.UNPACK_SKIP_IMAGES,He);let Mc=N.isDataArrayTexture||N.isData3DTexture,ra=J.isDataArrayTexture||J.isData3DTexture;if(N.isRenderTargetTexture||N.isDepthTexture){let ss=ee.get(N),bc=ee.get(J),wc=ee.get(ss.__renderTarget),Sc=ee.get(bc.__renderTarget);H.bindFramebuffer(q.READ_FRAMEBUFFER,wc.__webglFramebuffer),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,Sc.__webglFramebuffer);for(let qn=0;qn<Ee;qn++)Mc&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ee.get(N).__webglTexture,te,He+qn),N.isDepthTexture?(ra&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ee.get(J).__webglTexture,te,dt+qn),q.blitFramebuffer(Ie,ke,fe,we,De,We,fe,we,q.DEPTH_BUFFER_BIT,q.NEAREST)):ra?q.copyTexSubImage3D(qe,te,De,We,dt+qn,Ie,ke,fe,we):q.copyTexSubImage2D(qe,te,De,We,dt+qn,Ie,ke,fe,we);H.bindFramebuffer(q.READ_FRAMEBUFFER,null),H.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ra?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(qe,te,De,We,dt,fe,we,Ee,Mt,it,tt.data):J.isCompressedArrayTexture?q.compressedTexSubImage3D(qe,te,De,We,dt,fe,we,Ee,Mt,tt.data):q.texSubImage3D(qe,te,De,We,dt,fe,we,Ee,Mt,it,tt):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,te,De,We,fe,we,Mt,it,tt.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,te,De,We,tt.width,tt.height,Mt,tt.data):q.texSubImage2D(q.TEXTURE_2D,te,De,We,fe,we,Mt,it,tt);q.pixelStorei(q.UNPACK_ROW_LENGTH,Yt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Nt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ge),q.pixelStorei(q.UNPACK_SKIP_ROWS,Fe),q.pixelStorei(q.UNPACK_SKIP_IMAGES,qi),te===0&&J.generateMipmaps&&q.generateMipmap(qe),H.unbindTexture()},this.copyTextureToTexture3D=function(N,J,re=null,he=null,te=0){return N.isTexture!==!0&&(ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,he=arguments[1]||null,N=arguments[2],J=arguments[3],te=arguments[4]||0),ma('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,J,re,he,te)},this.initRenderTarget=function(N){ee.get(N).__webglFramebuffer===void 0&&K.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?K.setTextureCube(N,0):N.isData3DTexture?K.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?K.setTexture2DArray(N,0):K.setTexture2D(N,0),H.unbindTexture()},this.resetState=function(){E=0,R=0,D=null,H.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return As}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}},hl=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},k2=new O,B2=new O,H2=new O,V2=new O,G2=new pe,W2=new pe,j2=new Re,X2=new O,q2=new O,Y2=new O,Z2=new pe,J2=new pe,K2=new pe,$2=new O,Q2=new O,ex=new O,tx=new ot,ix=new ot,nx=new O,rx=new Re,sx=new O,ax=new tn,ox=new Re,lx=new Nr,Fr=class extends ni{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,h=1003,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cx=new Re,hx=new Re,ul=class extends fi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new Re,Wp=new Re,Bo=[],jp=new mi,Cg=new Re,pa=new lt,fa=new tn,Ps=class extends lt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ul(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ys),jp.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ys),fa.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ys),Wp.multiplyMatrices(i,ys),pa.matrixWorld=Wp,pa.raycast(e,Bo);for(let a=0,o=Bo.length;a<o;a++){let l=Bo[a];l.instanceId=s,l.object=this,t.push(l)}Bo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ul(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(r*this.count),r,this.count,ku,un));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ru=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},ux=new Re,dx=new Oe(1,1,1),px=new Rs,fx=new mi,mx=new tn,gx=new O,vx=new O,xx=new O,yx=new ru,_x=new lt,Mx=new O,bx=new O,wx=new Re,Sx=new Nr,Tx=new tn,Ex=new O,Ax=new O,Cx=new O,Rx=new O,Px=new Re,Lx=new Nr,Ix=new tn,Dx=new O,Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let h=i[r];return(r+(a-h)/(i[r+1]-h))/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new pe:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new O,r=[],s=[],a=[],o=new O,l=new Re;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new O)}s[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ot(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ot(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let f=1;f<=e;f++)s[f].applyMatrix4(l.makeRotationAxis(r[f],p*f)),a[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ea=class extends Ci{constructor(e=0,t=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new pe){let i=t,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},su=class extends Ea{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ho=new O,ih=new Wu,nh=new Wu,rh=new Wu,Ls=class extends Ci{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new O){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=r[(c-1)%s]:(Ho.subVectors(r[0],r[1]).add(r[0]),o=Ho);let d=r[c%s],u=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Ho.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Ho),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(l),p);x<1e-4&&(x=1),f<1e-4&&(f=x),m<1e-4&&(m=x),ih.initNonuniformCatmullRom(o.x,d.x,u.x,l.x,f,x,m),nh.initNonuniformCatmullRom(o.y,d.y,u.y,l.y,f,x,m),rh.initNonuniformCatmullRom(o.z,d.z,u.z,l.z,f,x,m)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(o.x,d.x,u.x,l.x,this.tension),nh.initCatmullRom(o.y,d.y,u.y,l.y,this.tension),rh.initCatmullRom(o.z,d.z,u.z,l.z,this.tension));return i.set(ih.calc(h),nh.calc(h),rh.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};dl=class extends Ci{constructor(e=new pe,t=new pe,i=new pe,r=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(xa(e,r.x,s.x,a.x,o.x),xa(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},au=class extends Ci{constructor(e=new O,t=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(xa(e,r.x,s.x,a.x,o.x),xa(e,r.y,s.y,a.y,o.y),xa(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Ci{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ou=class extends Ci{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Ci{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(va(e,r.x,s.x,a.x),va(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Ci{constructor(e=new O,t=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new O){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(va(e,r.x,s.x,a.x),va(e,r.y,s.y,a.y),va(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(Xp(o,l.x,c.x,h.x,d.x),Xp(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new pe().fromArray(r))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:su,CatmullRomCurve3:Ls,CubicBezierCurve:dl,CubicBezierCurve3:au,EllipseCurve:Ea,LineCurve:pl,LineCurve3:ou,QuadraticBezierCurve:fl,QuadraticBezierCurve3:ml,SplineCurve:gl}),lu=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new vl[r.type]().fromJSON(r))}return this}},zr=class extends lu{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new pl(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new fl(this.currentPoint.clone(),new pe(e,t),new pe(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new dl(this.currentPoint.clone(),new pe(e,t),new pe(i,r),new pe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new gl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new Ea(e,t,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xl=class n extends Qe{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ot(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,d=new O,u=new pe,p=new O,f=new O,x=new O,m=0,v=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,p.x=1*v,p.y=-m,p.z=0*v,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[g+1].x-e[g].x,v=e[g+1].y-e[g].y,p.x=1*v,p.y=-m,p.z=0*v,f.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(f)}for(let g=0;g<=t;g++){let y=i+g*h*r,_=Math.sin(y),T=Math.cos(y);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*_,d.y=e[E].y,d.z=e[E].x*T,a.push(d.x,d.y,d.z),u.x=g/t,u.y=E/(e.length-1),o.push(u.x,u.y);let R=l[3*E+0]*_,D=l[3*E+1],A=l[3*E+0]*T;c.push(R,D,A)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){let _=y+g*e.length,T=_,E=_+e.length,R=_+e.length+1,D=_+1;s.push(T,E,D),s.push(R,D,E)}this.setIndex(s),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},cu=class n extends xl{constructor(e=1,t=1,i=4,r=8){let s=new zr;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:r}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},hu=class n extends Qe{constructor(e=1,t=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new O,h=new pe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Et=class n extends Qe{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],f=0,x=[],m=i/2,v=0;function g(y){let _=f,T=new pe,E=new O,R=0,D=y===!0?e:t,A=y===!0?1:-1;for(let S=1;S<=r;S++)d.push(0,m*A,0),u.push(0,A,0),p.push(.5,.5),f++;let P=f;for(let S=0;S<=r;S++){let U=S/r*l+o,G=Math.cos(U),B=Math.sin(U);E.x=D*B,E.y=m*A,E.z=D*G,d.push(E.x,E.y,E.z),u.push(0,A,0),T.x=.5*G+.5,T.y=.5*B*A+.5,p.push(T.x,T.y),f++}for(let S=0;S<r;S++){let U=_+S,G=P+S;y===!0?h.push(G,G+1,U):h.push(G+1,G,U),R+=3}c.addGroup(v,R,y===!0?1:2),v+=R}(function(){let y=new O,_=new O,T=0,E=(t-e)/i;for(let R=0;R<=s;R++){let D=[],A=R/s,P=A*(t-e)+e;for(let S=0;S<=r;S++){let U=S/r,G=U*l+o,B=Math.sin(G),W=Math.cos(G);_.x=P*B,_.y=-A*i+m,_.z=P*W,d.push(_.x,_.y,_.z),y.set(B,E,W).normalize(),u.push(y.x,y.y,y.z),p.push(U,1-A),D.push(f++)}x.push(D)}for(let R=0;R<r;R++)for(let D=0;D<s;D++){let A=x[D][R],P=x[D+1][R],S=x[D+1][R+1],U=x[D][R+1];(e>0||D!==0)&&(h.push(A,P,U),T+=3),(t>0||D!==s-1)&&(h.push(P,S,U),T+=3)}c.addGroup(v,T,0),v+=T})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uu=class n extends Et{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},kr=class n extends Qe{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],a=[];function o(u,p,f,x){let m=x+1,v=[];for(let g=0;g<=m;g++){v[g]=[];let y=u.clone().lerp(f,g/m),_=p.clone().lerp(f,g/m),T=m-g;for(let E=0;E<=T;E++)v[g][E]=E===0&&g===m?y:y.clone().lerp(_,E/T)}for(let g=0;g<m;g++)for(let y=0;y<2*(m-g)-1;y++){let _=Math.floor(y/2);y%2==0?(l(v[g][_+1]),l(v[g+1][_]),l(v[g][_])):(l(v[g][_+1]),l(v[g+1][_+1]),l(v[g+1][_]))}}function l(u){s.push(u.x,u.y,u.z)}function c(u,p){let f=3*u;p.x=e[f+0],p.y=e[f+1],p.z=e[f+2]}function h(u,p,f,x){x<0&&u.x===1&&(a[p]=u.x-1),f.x===0&&f.z===0&&(a[p]=x/2/Math.PI+.5)}function d(u){return Math.atan2(u.z,-u.x)}(function(u){let p=new O,f=new O,x=new O;for(let m=0;m<t.length;m+=3)c(t[m+0],p),c(t[m+1],f),c(t[m+2],x),o(p,f,x,u)})(r),(function(u){let p=new O;for(let f=0;f<s.length;f+=3)p.x=s[f+0],p.y=s[f+1],p.z=s[f+2],p.normalize().multiplyScalar(u),s[f+0]=p.x,s[f+1]=p.y,s[f+2]=p.z})(i),(function(){let u=new O;for(let f=0;f<s.length;f+=3){u.x=s[f+0],u.y=s[f+1],u.z=s[f+2];let x=d(u)/2/Math.PI+.5,m=(p=u,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(x,1-m)}var p;(function(){let f=new O,x=new O,m=new O,v=new O,g=new pe,y=new pe,_=new pe;for(let T=0,E=0;T<s.length;T+=9,E+=6){f.set(s[T+0],s[T+1],s[T+2]),x.set(s[T+3],s[T+4],s[T+5]),m.set(s[T+6],s[T+7],s[T+8]),g.set(a[E+0],a[E+1]),y.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),v.copy(f).add(x).add(m).divideScalar(3);let R=d(v);h(g,E+0,f,R),h(y,E+2,x,R),h(_,E+4,m,R)}})(),(function(){for(let f=0;f<a.length;f+=6){let x=a[f+0],m=a[f+2],v=a[f+4],g=Math.max(x,m,v),y=Math.min(x,m,v);g>.9&&y<.1&&(x<.2&&(a[f+0]+=1),m<.2&&(a[f+2]+=1),v<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},du=class n extends kr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Vo=new O,Go=new O,sh=new O,Wo=new tr,pu=class extends Qe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Qo*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:x,b:m,c:v}=Wo;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),v.fromBufferAttribute(o,c[2]),Wo.getNormal(sh),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[2]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let g=0;g<3;g++){let y=(g+1)%3,_=d[g],T=d[y],E=Wo[h[g]],R=Wo[h[y]],D=`${_}_${T}`,A=`${T}_${_}`;A in u&&u[A]?(sh.dot(u[A].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(R.x,R.y,R.z)),u[A]=null):D in u||(u[D]={index0:c[g],index1:c[y],normal:sh.clone()})}}for(let f in u)if(u[f]){let{index0:x,index1:m}=u[f];Vo.fromBufferAttribute(o,x),Go.fromBufferAttribute(o,m),p.push(Vo.x,Vo.y,Vo.z),p.push(Go.x,Go.y,Go.z)}this.setAttribute("position",new Pe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Is=class extends zr{constructor(e){super(e),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new zr().fromJSON(r))}return this}},Rg=function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=qp(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,d,u,p;if(i&&(s=(function(f,x,m,v){let g=[],y,_,T,E,R;for(y=0,_=x.length;y<_;y++)T=x[y]*v,E=y<_-1?x[y+1]*v:f.length,R=qp(f,T,E,v,!1),R===R.next&&(R.steiner=!0),g.push(Fg(R));for(g.sort(Ug),y=0;y<g.length;y++)m=Ng(g[y],m);return m})(n,e,s,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let f=t;f<r;f+=t)d=n[f],u=n[f+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Aa(s,a,t,o,l,p,0),a};nr=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Zp(e),Jp(i,e);let a=e.length;t.forEach(Zp);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Jp(i,t[l]);let o=Rg(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};Pa=class n extends Qe{constructor(e=new Is([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:kg,y,_,T,E,R,D=!1;v&&(y=v.getSpacedPoints(h),D=!0,u=!1,_=v.computeFrenetFrames(h,!1),T=new O,E=new O,R=new O),u||(m=0,p=0,f=0,x=0);let A=o.extractPoints(c),P=A.shape,S=A.holes;if(!nr.isClockWise(P)){P=P.reverse();for(let k=0,M=S.length;k<M;k++){let w=S[k];nr.isClockWise(w)&&(S[k]=w.reverse())}}let U=nr.triangulateShape(P,S),G=P;for(let k=0,M=S.length;k<M;k++){let w=S[k];P=P.concat(w)}function B(k,M,w){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(M,w)}let W=P.length,X=U.length;function $(k,M,w){let b,I,V,j=k.x-M.x,H=k.y-M.y,Y=w.x-k.x,ee=w.y-k.y,K=j*j+H*H,ae=j*ee-H*Y;if(Math.abs(ae)>Number.EPSILON){let ue=Math.sqrt(K),ge=Math.sqrt(Y*Y+ee*ee),ye=M.x-H/ue,Te=M.y+j/ue,_e=((w.x-ee/ge-ye)*ee-(w.y+Y/ge-Te)*Y)/(j*ee-H*Y);b=ye+j*_e-k.x,I=Te+H*_e-k.y;let ne=b*b+I*I;if(ne<=2)return new pe(b,I);V=Math.sqrt(ne/2)}else{let ue=!1;j>Number.EPSILON?Y>Number.EPSILON&&(ue=!0):j<-Number.EPSILON?Y<-Number.EPSILON&&(ue=!0):Math.sign(H)===Math.sign(ee)&&(ue=!0),ue?(b=-H,I=j,V=Math.sqrt(K)):(b=j,I=H,V=Math.sqrt(K/2))}return new pe(b/V,I/V)}let Q=[];for(let k=0,M=G.length,w=M-1,b=k+1;k<M;k++,w++,b++)w===M&&(w=0),b===M&&(b=0),Q[k]=$(G[k],G[w],G[b]);let oe=[],de,ie=Q.concat();for(let k=0,M=S.length;k<M;k++){let w=S[k];de=[];for(let b=0,I=w.length,V=I-1,j=b+1;b<I;b++,V++,j++)V===I&&(V=0),j===I&&(j=0),de[b]=$(w[b],w[V],w[j]);oe.push(de),ie=ie.concat(de)}for(let k=0;k<m;k++){let M=k/m,w=p*Math.cos(M*Math.PI/2),b=f*Math.sin(M*Math.PI/2)+x;for(let I=0,V=G.length;I<V;I++){let j=B(G[I],Q[I],b);se(j.x,j.y,-w)}for(let I=0,V=S.length;I<V;I++){let j=S[I];de=oe[I];for(let H=0,Y=j.length;H<Y;H++){let ee=B(j[H],de[H],b);se(ee.x,ee.y,-w)}}}let z=f+x;for(let k=0;k<W;k++){let M=u?B(P[k],ie[k],z):P[k];D?(E.copy(_.normals[0]).multiplyScalar(M.x),T.copy(_.binormals[0]).multiplyScalar(M.y),R.copy(y[0]).add(E).add(T),se(R.x,R.y,R.z)):se(M.x,M.y,0)}for(let k=1;k<=h;k++)for(let M=0;M<W;M++){let w=u?B(P[M],ie[M],z):P[M];D?(E.copy(_.normals[k]).multiplyScalar(w.x),T.copy(_.binormals[k]).multiplyScalar(w.y),R.copy(y[k]).add(E).add(T),se(R.x,R.y,R.z)):se(w.x,w.y,d/h*k)}for(let k=m-1;k>=0;k--){let M=k/m,w=p*Math.cos(M*Math.PI/2),b=f*Math.sin(M*Math.PI/2)+x;for(let I=0,V=G.length;I<V;I++){let j=B(G[I],Q[I],b);se(j.x,j.y,d+w)}for(let I=0,V=S.length;I<V;I++){let j=S[I];de=oe[I];for(let H=0,Y=j.length;H<Y;H++){let ee=B(j[H],de[H],b);D?se(ee.x,ee.y+y[h-1].y,y[h-1].x+w):se(ee.x,ee.y,d+w)}}}function Z(k,M){let w=k.length;for(;--w>=0;){let b=w,I=w-1;I<0&&(I=k.length-1);for(let V=0,j=h+2*m;V<j;V++){let H=W*V,Y=W*(V+1);L(M+b+H,M+I+H,M+I+Y,M+b+Y)}}}function se(k,M,w){l.push(k),l.push(M),l.push(w)}function le(k,M,w){C(k),C(M),C(w);let b=r.length/3,I=g.generateTopUV(i,r,b-3,b-2,b-1);F(I[0]),F(I[1]),F(I[2])}function L(k,M,w,b){C(k),C(M),C(b),C(M),C(w),C(b);let I=r.length/3,V=g.generateSideWallUV(i,r,I-6,I-3,I-2,I-1);F(V[0]),F(V[1]),F(V[3]),F(V[1]),F(V[2]),F(V[3])}function C(k){r.push(l[3*k+0]),r.push(l[3*k+1]),r.push(l[3*k+2])}function F(k){s.push(k.x),s.push(k.y)}(function(){let k=r.length/3;if(u){let M=0,w=W*M;for(let b=0;b<X;b++){let I=U[b];le(I[2]+w,I[1]+w,I[0]+w)}M=h+2*m,w=W*M;for(let b=0;b<X;b++){let I=U[b];le(I[0]+w,I[1]+w,I[2]+w)}}else{for(let M=0;M<X;M++){let w=U[M];le(w[2],w[1],w[0])}for(let M=0;M<X;M++){let w=U[M];le(w[0]+W*h,w[1]+W*h,w[2]+W*h)}}i.addGroup(k,r.length/3-k,0)})(),(function(){let k=r.length/3,M=0;Z(G,M),M+=G.length;for(let w=0,b=S.length;w<b;w++){let I=S[w];Z(I,M),M+=I.length}i.addGroup(k,r.length/3-k,1)})()}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,r){if(r.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];r.shapes.push(o.uuid)}else r.shapes.push(t.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vl[r.type]().fromJSON(r)),new n(i,e.options)}},kg={generateTopUV:function(n,e,t,i,r){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*r],h=e[3*r+1];return[new pe(s,a),new pe(o,l),new pe(c,h)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],d=e[3*i+2],u=e[3*r],p=e[3*r+1],f=e[3*r+2],x=e[3*s],m=e[3*s+1],v=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new pe(a,1-l),new pe(c,1-d),new pe(u,1-f),new pe(x,1-v)]:[new pe(o,1-l),new pe(h,1-d),new pe(p,1-f),new pe(m,1-v)]}},Hr=class n extends kr{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gu=class n extends kr{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vu=class n extends Qe{constructor(e=.5,t=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/(r=Math.max(1,r)),p=new O,f=new pe;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let v=s+m/i*a;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}d+=u}for(let x=0;x<r;x++){let m=x*(i+1);for(let v=0;v<i;v++){let g=v+m,y=g,_=g+i+1,T=g+i+2,E=g+1;o.push(y,_,E),o.push(_,T,E)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xu=class n extends Qe{constructor(e=new Is([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let d=r.length/3,u=h.extractPoints(t),p=u.shape,f=u.holes;nr.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let g=f[m];nr.isClockWise(g)===!0&&(f[m]=g.reverse())}let x=nr.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let g=f[m];p=p.concat(g)}for(let m=0,v=p.length;m<v;m++){let g=p[m];r.push(g.x,g.y,0),s.push(0,0,1),a.push(g.x,g.y)}for(let m=0,v=x.length;m<v;m++){let g=x[m],y=g[0]+d,_=g[1]+d,T=g[2]+d;i.push(y,_,T),l+=3}}this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let a=t[r];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=t[e.shapes[r]];i.push(a)}return new n(i,e.curveSegments)}},rn=class n extends Qe{constructor(e=1,t=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new O,u=new O,p=[],f=[],x=[],m=[];for(let v=0;v<=i;v++){let g=[],y=v/i,_=0;v===0&&a===0?_=.5/t:v===i&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let E=T/t;d.x=-e*Math.cos(r+E*s)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(r+E*s)*Math.sin(a+y*o),f.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(E+_,1-y),g.push(c++)}h.push(g)}for(let v=0;v<i;v++)for(let g=0;g<t;g++){let y=h[v][g+1],_=h[v][g],T=h[v+1][g],E=h[v+1][g+1];(v!==0||a>0)&&p.push(y,_,E),(v!==i-1||l<Math.PI)&&p.push(_,T,E)}this.setIndex(p),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},yu=class n extends kr{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_u=class n extends Qe{constructor(e=1,t=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],h=new O,d=new O,u=new O;for(let p=0;p<=i;p++)for(let f=0;f<=r;f++){let x=f/r*s,m=p/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(f/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=r;f++){let x=(r+1)*p+f-1,m=(r+1)*(p-1)+f-1,v=(r+1)*(p-1)+f,g=(r+1)*p+f;a.push(x,m,g),a.push(m,v,g)}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Mu=class n extends Qe{constructor(e=1,t=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=new O,u=new O,p=new O,f=new O,x=new O,m=new O,v=new O;for(let y=0;y<=i;++y){let _=y/i*s*Math.PI*2;g(_,s,a,e,p),g(_+.01,s,a,e,f),m.subVectors(f,p),v.addVectors(f,p),x.crossVectors(m,v),v.crossVectors(x,m),x.normalize(),v.normalize();for(let T=0;T<=r;++T){let E=T/r*Math.PI*2,R=-t*Math.cos(E),D=t*Math.sin(E);d.x=p.x+(R*v.x+D*x.x),d.y=p.y+(R*v.y+D*x.y),d.z=p.z+(R*v.z+D*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(y/i),h.push(T/r)}}for(let y=1;y<=i;y++)for(let _=1;_<=r;_++){let T=(r+1)*(y-1)+(_-1),E=(r+1)*y+(_-1),R=(r+1)*y+_,D=(r+1)*(y-1)+_;o.push(T,E,D),o.push(E,R,D)}function g(y,_,T,E,R){let D=Math.cos(y),A=Math.sin(y),P=T/_*y,S=Math.cos(P);R.x=E*(2+S)*.5*D,R.y=E*(2+S)*A*.5,R.z=E*Math.sin(P)*.5}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},La=class n extends Qe{constructor(e=new ml(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new pe,h=new O,d=[],u=[],p=[],f=[];function x(m){h=e.getPointAt(m/t,h);let v=a.normals[m],g=a.binormals[m];for(let y=0;y<=r;y++){let _=y/r*Math.PI*2,T=Math.sin(_),E=-Math.cos(_);l.x=E*v.x+T*g.x,l.y=E*v.y+T*g.y,l.z=E*v.z+T*g.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)x(m);x(s===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let v=0;v<=r;v++)c.x=m/t,c.y=v/r,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let v=1;v<=r;v++){let g=(r+1)*(m-1)+(v-1),y=(r+1)*m+(v-1),_=(r+1)*m+v,T=(r+1)*(m-1)+v;f.push(g,y,T),f.push(y,_,T)}})()})(),this.setIndex(f),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new vl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},bu=class extends Qe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,r=new O,s=new O;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start;for(let p=u,f=u+d.count;p<f;p+=3)for(let x=0;x<3;x++){let m=o.getX(p+x),v=o.getX(p+(x+1)%3);r.fromBufferAttribute(a,m),s.fromBufferAttribute(a,v),Kp(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,h),s.fromBufferAttribute(a,d),Kp(r,s,i)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};Ux=Object.freeze({__proto__:null,BoxGeometry:gt,CapsuleGeometry:cu,CircleGeometry:hu,ConeGeometry:uu,CylinderGeometry:Et,DodecahedronGeometry:du,EdgesGeometry:pu,ExtrudeGeometry:Pa,IcosahedronGeometry:Hr,LatheGeometry:xl,OctahedronGeometry:gu,PlaneGeometry:Ta,PolyhedronGeometry:kr,RingGeometry:vu,ShapeGeometry:xu,SphereGeometry:rn,TetrahedronGeometry:yu,TorusGeometry:_u,TorusKnotGeometry:Mu,TubeGeometry:La,WireframeGeometry:bu}),mn=class extends Or{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};Ds=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];t:{e:{let a;i:{n:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break i}if(e>=s)break t;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wu=class extends Ds{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zd,endingEnd:Zd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jd:s=e,o=2*t-i;break;case Kd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jd:a=e,l=2*i-t;break;case Kd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),x=f*f,m=x*f,v=-u*m+2*u*x-u*f,g=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*f+1,y=(-1-p)*m+(1.5+p)*x+.5*f,_=p*m-p*x;for(let T=0;T!==o;++T)s[T]=v*a[h+T]+g*a[c+T]+y*a[l+T]+_*a[d+T];return s}},Su=class extends Ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),d=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*h;return s}},Tu=class extends Ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},en=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=qo(t,this.TimeBufferType),this.values=qo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:qo(e.times,Array),values:qo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case el:t=this.InterpolantFactoryMethodDiscrete;break;case Bh:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return el;case this.InterpolantFactoryMethodLinear:return Bh;case this.InterpolantFactoryMethodSmooth:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Bg(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Cc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=t[h+p];if(f!==t[d+p]||f!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[h+u]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};en.prototype.TimeBufferType=Float32Array,en.prototype.ValueBufferType=Float32Array,en.prototype.DefaultInterpolation=Bh;Ir=class extends en{constructor(e,t,i){super(e,t,i)}};Ir.prototype.ValueTypeName="bool",Ir.prototype.ValueBufferType=Array,Ir.prototype.DefaultInterpolation=el,Ir.prototype.InterpolantFactoryMethodLinear=void 0,Ir.prototype.InterpolantFactoryMethodSmooth=void 0;Eu=class extends en{};Eu.prototype.ValueTypeName="color";Au=class extends en{};Au.prototype.ValueTypeName="number";Cu=class extends Ds{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(s,0,a,c-o,a,c,l);return s}},yl=class extends en{InterpolantFactoryMethodLinear(e){return new Cu(this.times,this.values,this.getValueSize(),e)}};yl.prototype.ValueTypeName="quaternion",yl.prototype.InterpolantFactoryMethodSmooth=void 0;Dr=class extends en{constructor(e,t,i){super(e,t,i)}};Dr.prototype.ValueTypeName="string",Dr.prototype.ValueBufferType=Array,Dr.prototype.DefaultInterpolation=el,Dr.prototype.InterpolantFactoryMethodLinear=void 0,Dr.prototype.InterpolantFactoryMethodSmooth=void 0;Ru=class extends en{};Ru.prototype.ValueTypeName="vector";$p={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Pu=class{constructor(e,t,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],f=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null}}},Hg=new Pu,Ia=class{constructor(e){this.manager=e!==void 0?e:Hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(r,s){i.load(e,r,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";Lu=class extends Ia{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=$p.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=ba("img");function l(){h(),$p.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}},_l=class extends Ia{constructor(e){super(e)}load(e,t,i,r){let s=new ni,a=new Lu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,r),s}},Ml=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bl=class extends Ml{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ah=new Re,Qp=new O,ef=new O,Iu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qp),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nx=new Re,Ox=new O,Fx=new O,Du=class extends Iu{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends Ml{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Du}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zx=new Re,kx=new Re,Bx=new Re,Hx=new O,Vx=new pn,Gx=new O,Wx=new O,jx=new O,Xx=new pn,qx=new O,Yx=new O,ju="\\[\\]\\.:\\/",Vg=new RegExp("["+ju+"]","g"),oh="[^"+ju+"]",Gg="[^"+ju.replace("\\.","")+"]",Wg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",oh)+/(WCOD+)?/.source.replace("WCOD",Gg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh)+"$"),jg=["material","materials","bones","map"],at=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Vg,"")}static parseTrackName(e){let t=Wg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);jg.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=class{constructor(n,e,t){let i=t||at.parseTrackName(e);this._targetGroup=n,this._bindings=n.subscribe_(e,i)}getValue(n,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(n,e)}setValue(n,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=t.length;i!==r;++i)t[i].setValue(n,e)}bind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].bind()}unbind(){let n=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=n.length;e!==t;++e)n[e].unbind()}},at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray],at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Zx=new Float32Array(1),tf=new Re,wl=class{constructor(e,t,i=0,r=1/0){this.ray=new Nr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tf),this}intersectObject(e,t=!0,i=[]){return Uu(e,this,i,t),i.sort(nf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Uu(e[r],this,i,t);return i.sort(nf),i}};Jx=new pe,Kx=new O,$x=new O,Qx=new O,ey=new O,ty=new Re,iy=new Re,ny=new O,ry=new Oe,sy=new Oe,ay=new O,oy=new O,ly=new O,cy=new O,hy=new Sa,uy=new mi,dy=new O;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}})),typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function Qt(n,e,t,i,r){let[s,a,o]=e,l=t[0]-s,c=t[1]-a,h=t[2]-o;n.put(Xg,s+l/2,a+c/2,o+h/2,i,Rl(l,c,h),i,r,Math.atan2(l,h),Math.atan2(Rl(l,h),c))}function Cl(n,e,t,i,r,s,a=.08,o=1,l=0){let c=Math.ceil(42*o);for(let h=0;h<c;h++){let d=l+2*On*o*(h+.5)/c;n.block(e+r*vn(d),t,i+r*si(d),a,.024,2*On*r*o/c+.012,s,-d)}}function Pl(n,e,t){let i=e+.39,r=["#5f935e","#bc714e","#4e92a1"][t-1];n.block(0,e+.075,0,24.34,.32,18.34,"#382f26"),n.block(0,e+.274,0,24.15,.15,18.15,"#beb5a4"),n.block(0,i-.027,0,23.64,.054,17.64,t===3?"#3b727b":"#516365"),n.block(0,i+.016,0,21.95,.03,14.4,r);let s=t===3?9:10.1,a=t===3?4.5:6.48,o=(l,c,h,d,u=$t)=>n.block(l,i+.067,c,h,.019,d,u);if(t===1)for(let l=-5;l<=5;l+=2)n.block(l*2,i+.04,0,1.97,.012,14.38,"#699f60");t===3&&n.block(0,i+.04,0,18,.024,9,"#d58f6b"),o(0,0,.088,a*2);for(let l of[-1,1]){if(o(0,l*a,2*s,.092),o(l*s,0,.092,2*a),t===1){n.block(l*(s-1.6),i+.052,0,.15,.025,.15,$t),o(l*(s-2),0,.085,6.6);for(let c of[-1,1])o(l*(s-1),c*3.3,2,.085),n.cylinder(l*s,i+1.04,c*1.65,.105,2,$t),Qt(n,[l*s,i+2,c*1.65],[l*(s+.97),i+.1,c*1.65],.055,Na);n.block(l*s,i+2.03,0,.1,.11,3.37,$t);for(let c=0;c<=12;c++)Qt(n,[l*s,i+2,1.65-.275*c],[l*(s+.97),i+.1,1.65-.275*c],.022,$t);for(let c=1;c<=7;c++)n.block(l*(s+.97*c/7),i+2-1.9*c/7,0,.023,.023,3.33,$t)}else if(t===2){n.block(l*7.9,i+.04,0,4.32,.014,4.26,"#43626c");for(let c of[-2.15,2.15])o(l*7.87,c,4.42,.09);o(5.68*l,0,.092,4.4),Cl(n,5.68*l,i+.068,0,1.36,$t),Cl(n,10.06*l,i+.068,0,5.73,$t,.09,.5,l===1?On/2:-On/2),n.block(l*10.75,i+1.75,0,.23,3.5,.26,Lt),n.block(l*10.11,i+3.45,0,1.49,.18,.18,Lt),n.block(l*9.39,i+3.5,0,.09,1.12,1.98,$t);for(let c of[-1,1])n.block(l*9.335,i+3.4,.33*c,.05,.54,.046,Fs),n.block(l*9.335,i+3.4+.25*c,0,.05,.045,.67,Fs);Cl(n,9.02*l,i+3.08,0,.29,"#e25320",.053);for(let c=0;c<9;c++){let h=c*.698;Qt(n,[l*9.02+.27*vn(h),i+3.08,.27*si(h)],[l*9.02+.175*vn(h+.31),i+2.66,.175*si(h+.31)],.019,$t)}}else o(l*3,0,.078,9),n.cylinder(0,i+1.37,l*5.22,.13,2.74,Lt),n.cylinder(0,i+.65,l*5.22,.23,1.3,Fs);for(let c=-4;c<=4;c++){let h=c%4===0;n.cylinder(c*2.9,i+(h?2.12:1.55),8.56*l,.073,h?4.24:3.1,Lt),h&&(n.block(c*2.9,i+4.25,8.56*l,.83,.4,.14,Lt,0,l*.3),n.glow(c*2.9,i+4.22,8.45*l,.72,.28,.036,"#ffe9ae",0,l*.3))}for(let c=0;c<12;c++){let h=c===11?.063:.014;n.block(0,i+.12+c*.269,8.56*l,23.23,h,h,Lt),n.block(l*11.6,i+.12+c*.269,0,h,h,17.18,Lt)}for(let c=-13;c<=13;c++)n.block(l*11.61,i+1.56,c*.63,.018,3.05,.018,Lt);for(let c=-18;c<=18;c++)n.block(c*.64,i+1.56,l*8.56,.017,3.05,.017,Lt);for(let c=-2;c<=2;c++)n.cylinder(l*11.6,i+1.55,c*2.85,.073,3.1,Lt);n.block(l*6.2,i+.53,-7.77,3.47,.12,.56,"#b67c44");for(let c of[-1.34,1.34])n.block(l*6.2+c,i+.25,-7.77,.16,.51,.48,Lt)}if(t===3){for(let l=0;l<=7;l++)n.block(0,i+1.44+l*.145,0,.026,l===7?.083:.022,10.36,l===7?$t:Lt);for(let l=-31;l<=31;l++)n.block(0,i+1.95,l*.16,.018,1,.018,Lt)}else Cl(n,0,i+.069,0,t===1?2.15:1.66,$t);n.put(qg,2.8,i+.23,1.63,.32,.32,.32,[$t,"#ff7b32",Yg][t-1]),n.block(0,i+.04,-7.84,2.28,.074,1.13,Lt),n.block(0,i+.091,-7.84,2.18,.043,1.04,"#8e928b")}function Tf(n){let e="#c18d59",t="#895436",i="#e8ca85",r="#167fca",s="#429358",a="#f18131",o="#f8c335",l=(c,h,d,u)=>Qt(n,c,h,d,u);n.cylinder(25.4,.145,19.1,21,.19,"#cfb27f",12.15),n.cylinder(29.72,.252,19.1,11.12,.025,"#ac7655",10.7);for(let c=0;c<10;c++)for(let h=0;h<8;h++)(c-4.5)**2/23+(h-3.5)**2/16>=1||n.block(29.7+c-4.5,.272,19.3+h-3.5,.97,.04,.97,(c+h)%2?"#46796c":"#a85846");for(let c=0;c<62;c++){let h=2*On*c/62;si(h)>.5&&Math.abs(vn(h))<.32||Math.abs(si(h))<.17||n.block(25.4+10.31*vn(h),.5,19+6*si(h),.48,.93,.1,t,-h-On/2)}for(let[c,h,d,u]of[[18.55,18.5,1.56,1.74],[23.25,17.6,1.81,2.21]]){n.cylinder(c,u,h,d*2,.24,t),n.cylinder(c,u+.13,h,d*1.98,.034,e);for(let p=0;p<32;p++){let f=p*On/16,x=c+vn(f)*d,m=h+si(f)*d;p%4===2&&n.cylinder(x,u*.5,m,.16,u,t),!(Math.abs(si(f))<.39||si(f)>.62&&Math.abs(vn(f))<.46)&&n.block(x,u+1.25,m,.157,2.4+.32*si(f*2),.107,p%2?e:t,-f)}for(let p of[-1,1])l([c+p*.55,u+.14,h+d-.2],[c+p*.55,.39,h+d+2.56],.145,Na),l([c+p*.55,.39,h+d+2.56],[c+p*.55,.39,h+d+3.07],.145,Na);n.block(c,u/2+.198,h+d+1.19,1.075,.121,Rl(u-.25,2.77),Na,0,Math.atan2(u-.25,2.77)),n.block(c,.32,h+d+2.83,1.05,.12,.58,Na)}for(let c=0;c<22;c++){let h=18.55+c*.22,d=1.84+c*.021,u=18.45-c*.04;n.block(h,d,u,.22,.115,1.49,e,.17);for(let p of[-1,1])n.block(h,d+.51,u+p*.719,.112,1.13,.098,t)}for(let c=0;c<9;c++)n.block(21,.33+c*.173,21.33-c*.32,1.27,.14,.369,t);for(let[c,h,d,u,p]of[[0,27.23,18.7,1.5,r],[1,30.77,18.8,2.07,Fs],[2,33.28,17.86,1.61,s]]){for(let f of[-1,1])for(let x of[-1,1])n.cylinder(h+f*.88,(u+2.22)/2,d+x*.87,.118,u+2.19,"#382d27"),n.globe(h+f*.88,u+2.2,d+x*.87,.204,.189,.204,p);n.block(h,u,d,1.84,.17,1.84,Lt),n.soft(h,u+2.16,d,2.27,.32,2.24,p),n.globe(h,u+2.48,d,1.34,.85,1.47,p),n.globe(h,u+2.76,d+.58,.85,.85,.81,p),n.globe(h,u+2.7,d+.99,.615,.34,.34,c===1?a:o);for(let f of[-1,1])n.globe(h+.218*f,u+2.93,d+.889,.187,.219,.124,$t),n.globe(h+.218*f,u+2.93,d+.962,.075,.089,.056,Lt),n.soft(h+f*.86,u+.583,d,.104,1,1.22,c===0?o:a);if(!c)for(let f=-4;f<=4;f++){let x=f*.26;n.globe(h+.91*si(x),u+2.68+.98*vn(x),d-.5,.49,.82,.22,r),n.globe(h+.91*si(x),u+2.74+.98*vn(x),d-.39,.12,.165,.045,"#1958a7")}if(c===2){for(let f=0;f<=6;f++)n.block(h,.32+f*.206,d+2.63-.26*f,1.3,.14,.32,f%2?Fs:o);continue}for(let f=0;f<18;f++){let x=f/18,m=x+1/18,v=T=>u+.07-(u-.24)*T*T*(3-2*T),g=d+.86+3.61*x,y=d+.86+3.61*m,_=c?a:o;n.block(h,(v(x)+v(m))/2,(g+y)/2,.96,.092,Rl(.2,v(m)-v(x))+.028,_,0,Math.atan2(v(x)-v(m),.2));for(let T of[-1,1])l([h+T*.49,v(x)+.072,g],[h+T*.49,v(m)+.072,y],.173,_)}}for(let c=0;c<=9;c++){let h=c/9;for(let d=0;d<12;d++){let u=p=>[28.11+1.78*h,2.12+.582*h+.635*vn(p*On/6),18.73+.636*si(p*On/6)];l(u(d),u(d+1),.041,i),c===0&&l(u(d),[u(d)[0]+1.78,u(d)[1]+.58,u(d)[2]],.036,$t)}}n.block(32.08,1.885,18.46,1.41,.148,1.21,s,.31);for(let c=0;c<5;c++){let h=26+c*.7,d=23.18+.28*si(c*1.3);n.cylinder(h,.367,d,.14,.534,Lt),n.cylinder(h,.625,d,.51,.114,[s,o,Fs,r,a][c])}for(let c of[19,30,34]){n.block(c,.545,13.43,2.75,.15,.52,e);for(let h of[-1,1])n.block(c+h,.34,13.43,.14,.42,.55,Lt)}}var Xg,qg,$t,Lt,Yg,Na,Fs,si,vn,On,Rl,Oa,zs=Rt(()=>{Ri();Xg=new Et(.5,.5,1,10),qg=new Hr(.5,1),$t="#fbfaf1",Lt="#30393b",Yg="#ecb028",Na="#cad4d2",Fs="#dd452f",{sin:si,cos:vn,PI:On,hypot:Rl}=Math;Oa=[["\u041C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B","\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u0447\u0438 \u0438 \u0438\u0433\u0440\u0430 \u0432 \u043C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0445 \u043A\u043E\u043C\u0430\u043D\u0434\u0430\u0445. \u041D\u0430 \u043F\u043E\u043B\u0435 \u0441 \u043F\u043E\u043B\u043E\u0441\u0430\u0442\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0434\u0432\u043E\u0435 \u0432\u043E\u0440\u043E\u0442 \u0441 \u0441\u0435\u0442\u043A\u0430\u043C\u0438.","\u0418\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u0442\u0440\u0430\u0432\u0430","20,2 \xD7 13 \u043C"],["\u0411\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B","\u0414\u0432\u0430 \u0449\u0438\u0442\u0430 \u0441 \u043A\u043E\u043B\u044C\u0446\u0430\u043C\u0438, \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0430 \u0448\u0442\u0440\u0430\u0444\u043D\u043E\u0439 \u0437\u043E\u043D\u044B \u0438 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0439 \u043A\u0440\u0443\u0433. \u041C\u043E\u0436\u043D\u043E \u0438\u0433\u0440\u0430\u0442\u044C \u043D\u0430 \u043E\u0434\u043D\u043E \u043A\u043E\u043B\u044C\u0446\u043E \u0438\u043B\u0438 \u0440\u0430\u0437\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F \u043D\u0430 \u0434\u0432\u0435 \u043A\u043E\u043C\u0430\u043D\u0434\u044B.","\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u043F\u043E\u043B\u0438\u043C\u0435\u0440","20,2 \xD7 13 \u043C"],["\u0412\u043E\u043B\u0435\u0439\u0431\u043E\u043B","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430 \u0441 \u043A\u043E\u043D\u0442\u0440\u0430\u0441\u0442\u043D\u044B\u043C\u0438 \u0431\u043E\u043A\u043E\u0432\u044B\u043C\u0438 \u043B\u0438\u043D\u0438\u044F\u043C\u0438, \u0441\u0435\u0442\u043A\u043E\u0439 \u0438 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0437\u043E\u043D\u043E\u0439 \u043F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443. \u0412\u0434\u043E\u043B\u044C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0441\u0442\u043E\u044F\u0442 \u0441\u043A\u0430\u043C\u044C\u0438.","\u0423\u043F\u0440\u0443\u0433\u043E\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435","18 \xD7 9 \u043C"]]});function Pi(n,e,t,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;Fa.copy(e),Fa[i]=0,Fa.normalize();let c=.5*a/(a+o),h=1-Fa.angleTo(n)/l;return Math.sign(Fa[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Fa,xn,Ll=Rt(()=>{Ri();Fa=new O;xn=class extends gt{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new O,l=new O,c=new O(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,f=new O,x=.5/r;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:f.set(1,0,0),u[v+0]=Pi(f,l,"z","y",s,i),u[v+1]=1-Pi(f,l,"y","z",s,t);break;case 1:f.set(-1,0,0),u[v+0]=1-Pi(f,l,"z","y",s,i),u[v+1]=1-Pi(f,l,"y","z",s,t);break;case 2:f.set(0,1,0),u[v+0]=1-Pi(f,l,"x","z",s,e),u[v+1]=Pi(f,l,"z","x",s,i);break;case 3:f.set(0,-1,0),u[v+0]=1-Pi(f,l,"x","z",s,e),u[v+1]=1-Pi(f,l,"z","x",s,i);break;case 4:f.set(0,0,1),u[v+0]=1-Pi(f,l,"x","y",s,e),u[v+1]=1-Pi(f,l,"y","x",s,t);break;case 5:f.set(0,0,-1),u[v+0]=Pi(f,l,"x","y",s,e),u[v+1]=1-Pi(f,l,"y","x",s,t);break}}}});function za(n,e,t){return"#"+[1,3,5].map(i=>Math.round(parseInt(n.slice(i,i+2),16)*(1-t)+parseInt(e.slice(i,i+2),16)*t).toString(16).padStart(2,"0")).join("")}function Dl(n=1){let e=Math.floor((n-1)/4),t=(e+n-1)%4,i=(e*11+t*8)%42,r=Math.floor(i/6),s=i%6,a=Il[t],[o,l,c,h,d]=Zg[s],u=(t+e)%4;return{...a,index:t,trim:r,tone:s,textile:o,accent:l,deep:d,art:u,lamp:Jg[r],rug:za(h,a.seating,.14),sofa:za(c,a.seating,r%2?.24:.5),plaster:za(a.wall,l,[.08,.16,.25,.32,.04,.2,.12][r]),door:za("#ffffff",l,[0,.08,.19,.04,.29,.12,.23][r]),wallPanel:za(a.wall,d,[.05,.34,.5,.02,.22,.46,.68][r])}}function Ef(n){let e=n.materials;return[[e[1],"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0438 \u0441\u043F\u0430\u043B\u044C\u043D\u044F","\u0418\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0441 \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u043C \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u0435\u043C. \u0421\u043A\u0440\u044B\u0442\u044B\u0439 \u043F\u043B\u0438\u043D\u0442\u0443\u0441 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0435\u0442 \u0446\u0432\u0435\u0442 \u0441\u0442\u0435\u043D\u044B.",1],[e[0],"\u0414\u0432\u0435\u0440\u0438 \u0438 \u043F\u0430\u043D\u0435\u043B\u0438","\u041F\u0430\u043D\u0435\u043B\u0438 \u0441 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u043C \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u043C \u0434\u0440\u0435\u0432\u0435\u0441\u0438\u043D\u044B. \u041C\u0435\u0436\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u044B\u0435 \u0434\u0432\u0435\u0440\u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0432 \u043E\u0434\u043D\u043E\u0439 \u043F\u043B\u043E\u0441\u043A\u043E\u0441\u0442\u0438 \u0441\u043E \u0441\u0442\u0435\u043D\u043E\u0439.",0],[e[2],"\u0412\u0430\u043D\u043D\u0430\u044F \u0438 \u0430\u043A\u0446\u0435\u043D\u0442\u043D\u0430\u044F \u0441\u0442\u0435\u043D\u0430","\u041A\u0440\u0443\u043F\u043D\u043E\u0444\u043E\u0440\u043C\u0430\u0442\u043D\u044B\u0439 \u043A\u0435\u0440\u0430\u043C\u043E\u0433\u0440\u0430\u043D\u0438\u0442 \u043F\u043E\u0434 \u043A\u0430\u043C\u0435\u043D\u044C. \u0412 \u0432\u0430\u043D\u043D\u043E\u0439 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u043E\u043B, \u0434\u0443\u0448\u0435\u0432\u0430\u044F \u0437\u043E\u043D\u0430 \u0438 \u0437\u0435\u0440\u043A\u0430\u043B\u043E \u0441 \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u043E\u0439.",2],[e[3],"\u0424\u0430\u0440\u0442\u0443\u043A \u0438 \u043A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u043E\u0441\u0442\u0440\u043E\u0432","\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u0441 \u0440\u0438\u0441\u0443\u043D\u043A\u043E\u043C \u043D\u0430\u0442\u0443\u0440\u0430\u043B\u044C\u043D\u043E\u0433\u043E \u043A\u0430\u043C\u043D\u044F. \u0421\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0430 \u0438 \u0444\u0430\u0440\u0442\u0443\u043A \u0432\u0445\u043E\u0434\u044F\u0442 \u0432 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u043A\u0443\u0445\u043D\u0438.",3]]}var Il,Zg,Jg,Ul=Rt(()=>{Il=[{name:"\u042F\u043D\u0442\u0430\u0440\u044C",map:"material",wood:"#724534",wall:"#f2e9da",metal:"#d19b54",light:"#ffdea4",seating:"#f4e0bf",mood:"\u041E\u0440\u0435\u0445\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u043F\u0435\u0441\u043E\u0447\u043D\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u0438 \u0442\u0451\u043F\u043B\u0430\u044F \u043B\u0430\u0442\u0443\u043D\u044C. \u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442 \u043F\u043E\u0434\u0447\u0451\u0440\u043A\u0438\u0432\u0430\u0435\u0442 \u0433\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u0442\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D\u0430.",materials:["\u0428\u043F\u043E\u043D \u043E\u0440\u0435\u0445\u0430","\u0414\u0443\u0431, \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0430\u044F \u0451\u043B\u043E\u0447\u043A\u0430","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0442\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D","\u041C\u0440\u0430\u043C\u043E\u0440 \u0441 \u0437\u043E\u043B\u043E\u0442\u044B\u043C\u0438 \u0436\u0438\u043B\u0430\u043C\u0438"]},{name:"\u0421\u0435\u0432\u0435\u0440",map:"bianco",wood:"#d0bfa5",wall:"#f4f4f0",metal:"#999fa2",light:"#fff8eb",seating:"#dae4e5",mood:"\u041F\u043E\u0447\u0442\u0438 \u0431\u0435\u043B\u044B\u0435 \u0441\u0442\u0435\u043D\u044B \u043E\u0442\u0440\u0430\u0436\u0430\u044E\u0442 \u0434\u043D\u0435\u0432\u043D\u043E\u0439 \u0441\u0432\u0435\u0442. \u042F\u0441\u0435\u043D\u044C \u0441 \u043F\u0440\u044F\u043C\u044B\u043C\u0438 \u0432\u043E\u043B\u043E\u043A\u043D\u0430\u043C\u0438 \u0438 \u0441\u0432\u0435\u0442\u043B\u044B\u0439 \u0434\u0443\u0431 \u0441\u043E\u0447\u0435\u0442\u0430\u044E\u0442\u0441\u044F \u0441 \u043C\u0430\u0442\u043E\u0432\u044B\u043C \u043C\u0435\u0442\u0430\u043B\u043B\u043E\u043C.",materials:["\u0412\u044B\u0431\u0435\u043B\u0435\u043D\u043D\u044B\u0439 \u044F\u0441\u0435\u043D\u044C","\u041F\u0430\u043B\u0443\u0431\u043D\u0430\u044F \u0434\u043E\u0441\u043A\u0430 \u0438\u0437 \u0434\u0443\u0431\u0430","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u0438\u0437\u0432\u0435\u0441\u0442\u043D\u044F\u043A","\u0411\u0435\u043B\u044B\u0439 \u043A\u0430\u0440\u0440\u0430\u0440\u0441\u043A\u0438\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"]},{name:"\u0413\u0440\u0430\u0444\u0438\u0442",map:"nero",wood:"#493328",wall:"#aea7a1",metal:"#9a7850",light:"#ffdc9c",seating:"#af967e",mood:"\u0412 \u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u0442\u0451\u043C\u043D\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438 \u0447\u0435\u0440\u0435\u0434\u0443\u044E\u0442\u0441\u044F \u0441 \u0441\u0435\u0440\u044B\u043C \u043A\u0430\u043C\u043D\u0435\u043C. \u041A\u043E\u043D\u0442\u0443\u0440\u043D\u0430\u044F \u043F\u043E\u0434\u0441\u0432\u0435\u0442\u043A\u0430 \u043E\u0442\u0434\u0435\u043B\u044F\u0435\u0442 \u043C\u0435\u0431\u0435\u043B\u044C \u043E\u0442 \u0441\u0442\u0435\u043D, \u0430 \u043D\u0430 \u043A\u0443\u0445\u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u044F\u0435\u0442\u0441\u044F \u0431\u0435\u043B\u044B\u0439 \u0440\u0438\u0441\u0443\u043D\u043E\u043A \u043D\u0430 \u0447\u0451\u0440\u043D\u043E\u0439 \u0441\u0442\u043E\u043B\u0435\u0448\u043D\u0438\u0446\u0435.",materials:["\u041C\u043E\u0440\u0451\u043D\u044B\u0439 \u0434\u0443\u0431","\u041E\u0440\u0435\u0445, \u0444\u0440\u0430\u043D\u0446\u0443\u0437\u0441\u043A\u0430\u044F \u0451\u043B\u043E\u0447\u043A\u0430","\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u0431\u0435\u0442\u043E\u043D","\u0427\u0451\u0440\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440 \u041C\u0430\u0440\u043A\u0438\u043D\u0430"]},{name:"\u0420\u043E\u0449\u0430",map:"verde",wood:"#b48a52",wall:"#dedfcd",metal:"#b99560",light:"#fff1d2",seating:"#dee1bd",mood:"\u0414\u0443\u0431 \u043C\u0435\u0434\u043E\u0432\u043E\u0433\u043E \u043E\u0442\u0442\u0435\u043D\u043A\u0430 \u0438 \u0441\u0442\u0435\u043D\u044B \u0441 \u043E\u043B\u0438\u0432\u043A\u043E\u0432\u044B\u043C \u043F\u043E\u0434\u0442\u043E\u043D\u043E\u043C \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u044E\u0442 \u043F\u0430\u043B\u0438\u0442\u0440\u0443 \u0441\u0430\u0434\u0430. \u041D\u0430 \u0442\u0435\u0440\u0440\u0430\u0446\u0446\u043E \u0432 \u0432\u0430\u043D\u043D\u043E\u0439 \u0432\u0438\u0434\u043D\u044B \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u0437\u0435\u043B\u0451\u043D\u044B\u0435 \u0432\u043A\u0440\u0430\u043F\u043B\u0435\u043D\u0438\u044F.",materials:["\u0428\u043F\u043E\u043D \u0437\u043E\u043B\u043E\u0442\u0438\u0441\u0442\u043E\u0433\u043E \u0434\u0443\u0431\u0430","\u041F\u0430\u0440\u043A\u0435\u0442 \xAB\u0412\u0435\u0440\u0441\u0430\u043B\u044C\xBB","\u0421\u0432\u0435\u0442\u043B\u043E\u0435 \u0442\u0435\u0440\u0440\u0430\u0446\u0446\u043E","\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440"]}],Zg=[["\u043B\u0451\u043D","#b39b82","#f3eee1","#ded4c2","#846c53"],["\u0448\u0430\u043B\u0444\u0435\u0439","#647b62","#b5c2a8","#d6d3bf","#455744"],["\u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430","#bd6845","#e7c4a9","#c5a48a","#863a2b"],["\u0438\u043D\u0434\u0438\u0433\u043E","#415675","#9eafbf","#bdbfbe","#33445a"],["\u0432\u0438\u043D\u043D\u044B\u0439","#853e4c","#d6b3a5","#c1a594","#672834"],["\u0441\u043B\u0430\u043D\u0435\u0446","#50555a","#888787","#b0a698","#3a3936"]],Jg=["\u041A\u0440\u0443\u0433","\u041E\u0432\u0430\u043B","\u0414\u0443\u0433\u0430","\u041A\u043E\u043D\u0442\u0443\u0440","\u041A\u0430\u0441\u043A\u0430\u0434","\u0412\u043E\u043B\u043D\u0430","\u041E\u0440\u0431\u0438\u0442\u0430"]});function Kg(n,e,t,i){return n+" "+(n%100>=11&&n%100<=14?i:n%10===1?e:n%10>1&&n%10<5?t:i)}var _t,or,Fn,yn,Nl,ks,Af,ka=Rt(()=>{Ul();_t=[{n:1,levels:12,x:-32,z:0,mark:[400,371],poly:"270,210 284,207 284,201 345,201 345,194 410,194 410,188 448,188 497,205 497,216 548,235 548,573 470,591 270,591"},{n:2,levels:16,x:0,z:-2,mark:[859,303],poly:"701,110 705,97 720,92 748,92 748,85 824,85 824,79 892,79 899,85 980,85 994,95 1033,142 1033,574 990,591 702,591"},{n:3,levels:14,x:32,z:0,mark:[1290,345],poly:"1159,216 1190,177 1210,170 1210,164 1289,164 1295,159 1330,159 1330,165 1404,165 1412,177 1412,590 1195,590 1159,572"}],or=[{rooms:2,area:72.4,name:"\u0414\u0432\u0443\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u0440\u0435\u043A\u0443",w:10.4,d:7.8,x:-6.8,z:5.1,sx:1,sz:1},{rooms:3,area:94.8,name:"\u0422\u0440\u0451\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u0440\u0435\u043A\u0443",w:13.6,d:7.8,x:5.2,z:5.1,sx:-1,sz:1},{rooms:2,area:64.2,name:"\u0414\u0432\u0443\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u043F\u0430\u0440\u043A",w:10.4,d:7.8,x:6.8,z:-5.1,sx:-1,sz:-1},{rooms:1,area:45.6,name:"\u041E\u0434\u043D\u043E\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u0430\u044F",view:"\u041D\u0430 \u043F\u0430\u0440\u043A",w:7.8,d:7.8,x:-8.1,z:-5.1,sx:1,sz:-1}],Fn=[];for(let n of _t)for(let e=1;e<=n.levels;e++)for(let t=0;t<4;t++){let i=or[t],r=Fn.length+1;Fn.push({...i,i:t,b:n.n,f:e,num:r,design:Dl(r),areaText:i.area.toFixed(1).replace(".",",")+" \u043C\xB2",label:i.rooms+"-\u043A\u043E\u043C\u043D."})}yn=(n,e,t)=>Fn.find(i=>i.b===n&&i.f===e&&i.i===t);Nl=n=>Kg(n,"\u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430","\u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","\u043A\u0432\u0430\u0440\u0442\u0438\u0440"),ks=[{title:"\u0414\u0432\u043E\u0440 \u0438 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438",short:"\u0414\u0432\u043E\u0440",icon:"Trees",subtitle:"\u0421\u0430\u0434 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D",text:"\u0412 \u0446\u0435\u043D\u0442\u0440\u0435 \u0441\u0430\u0434\u0430 \u0434\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B. \u0412 \u043E\u0434\u043D\u043E\u0439 \u2014 \u0446\u0432\u0435\u0442\u043D\u044B\u0435 \u0431\u0430\u0448\u043D\u0438, \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u0438 \u0433\u043E\u0440\u043A\u0438, \u0432\u043E \u0432\u0442\u043E\u0440\u043E\u0439 \u2014 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u0435 \u043D\u0430\u0441\u0442\u0438\u043B\u044B \u0438 \u0441\u043F\u0443\u0441\u043A\u0438 \u0438\u0437 \u043C\u0435\u0442\u0430\u043B\u043B\u0430. \u041A \u043D\u0438\u043C \u0432\u0435\u0434\u0451\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u043E\u0442 \u043B\u043E\u0431\u0431\u0438 \u0431\u0435\u0437 \u043F\u0435\u0440\u0435\u0441\u0435\u0447\u0435\u043D\u0438\u044F \u0441 \u043F\u0440\u043E\u0435\u0437\u0434\u043E\u043C.",action:"\u041A \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u043C \u0432 3D"},{title:"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433",short:"\u041F\u0430\u0440\u043A\u0438\u043D\u0433",icon:"CircleParking",subtitle:"360 \u043C\u0435\u0441\u0442 \u043D\u0430 \u0442\u0440\u0451\u0445 \u0443\u0440\u043E\u0432\u043D\u044F\u0445",text:"\u0412\u044A\u0435\u0437\u0434 \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D \u0441\u0431\u043E\u043A\u0443 \u043E\u0442 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430. \u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E 120 \u043C\u0435\u0441\u0442. \u0423 \u043A\u0430\u0436\u0434\u043E\u0433\u043E \u0438\u0437 \u0442\u0440\u0451\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432 \u0441\u0432\u043E\u0439 \u043B\u0438\u0444\u0442\u043E\u0432\u043E\u0439 \u0445\u043E\u043B\u043B, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u0441 \u043F\u0430\u0440\u043A\u043E\u0432\u043A\u0438 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0434\u043E\u043C\u043E\u0439 \u0447\u0435\u0440\u0435\u0437 \u0442\u0451\u043F\u043B\u044B\u0439 \u043F\u0435\u0440\u0435\u0445\u043E\u0434.",action:"\u0421\u0445\u0435\u043C\u0430 \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430 \u0432 3D"},{title:"\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",short:"\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",icon:"Waves",subtitle:"\u0423 \u0441\u0430\u043C\u043E\u0439 \u0432\u043E\u0434\u044B",text:"\u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u0432\u0441\u0435\u0439 \u043B\u0438\u043D\u0438\u0438 \u0434\u043E\u043C\u043E\u0432. \u041D\u0430 \u043F\u0443\u0442\u0438 \u043E\u0442 \u0441\u0430\u0434\u0430 \u043A \u0440\u0435\u043A\u0435 \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430 \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u044B\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0441 \u0432\u0438\u0434\u043E\u043C \u043D\u0430 \u0437\u0430\u043A\u0430\u0442.",action:"\u041A \u0440\u0435\u043A\u0435 \u0432 3D"},{title:"\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043E\u043A\u043D\u0430",short:"\u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B",icon:"Sun",subtitle:"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",text:"\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430\u0445 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439 \u043E\u043A\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u043D\u0430 \u0440\u0435\u043A\u0443. \u0421 \u0434\u0440\u0443\u0433\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0434\u043E\u043C\u0430 \u0432\u0438\u0434\u0435\u043D \u043F\u0430\u0440\u043A. \u041F\u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435, \u043A\u0430\u043A \u043C\u043E\u0436\u0435\u0442 \u0432\u044B\u0433\u043B\u044F\u0434\u0435\u0442\u044C \u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0432 \u0432\u0435\u0447\u0435\u0440\u043D\u0435\u043C \u0441\u0432\u0435\u0442\u0435.",action:"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443"}],Af=[[3,"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0442\u0438\u043B\u044F \u043E\u0442\u0434\u0435\u043B\u043A\u0438","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u043E\u0447\u0435\u0442\u0430\u043D\u0438\u0435 \u0434\u0435\u0440\u0435\u0432\u0430, \u043A\u0430\u043C\u043D\u044F \u0438 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044F."],[0,"\u0414\u0432\u043E\u0440 \u0431\u0435\u0437 \u043C\u0430\u0448\u0438\u043D","\u0414\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0438 \u0442\u0438\u0445\u0438\u0439 \u0441\u0430\u0434 \u0443 \u0432\u043E\u0434\u044B."],[1,"360 \u043C\u0430\u0448\u0438\u043D\u043E-\u043C\u0435\u0441\u0442","\u0422\u0440\u0438 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u044F \u0441 \u043B\u0438\u0444\u0442\u0430\u043C\u0438 \u0432 \u043A\u0430\u0436\u0434\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441."]]});function Ae(n,e=0,t=0,i=0){let r=new ir;return r.position.set(e,t,i),n.add(r),r}function nt(n,e,t,i,r,s,a,o,l,c,h,d=!1){if(!e)return;let[u,p,f,x]=t,m=[],v=[],g=[];for(let E=0;E<c;E++)for(let R=0;R<l;R++){let D=m.length/3;for(let[A,P]of[[0,0],[1,0],[1,1],[0,1]])m.push(a*((A+R)/l-.5),o*(.5-(P+E)/c),0),v.push(u+f*(R%2?1-A:A),1-p-x*(E%2?1-P:P));for(let A of[0,2,1,0,3,2])g.push(A+D)}let y=new Qe;y.setAttribute("position",new Pe(m,3)),y.setAttribute("uv",new Pe(v,2)),y.setIndex(g),y.computeVertexNormals();let _=new nn({map:e,color:h,side:ri}),T=new lt(y,_);T.position.set(i,r,s),d||(T.rotation.x=-Math.PI*.5),T.userData.local=!0,n.add(T)}function rv(){if(_n)return _n;let n=384,e=new Uint8Array(n*n*4),t=311,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296,r=new Float32Array(n*n);for(let s of[3,6,12,24,48,96]){let a=Float32Array.from({length:s*s},()=>i()-.5);for(let o=0;o<n*n;o++){let l=o%n*s/n,c=Math.floor(o/n)*s/n,h=Math.floor(l),d=Math.floor(c)*s,u=(h+1)%s,p=(d+s)%(s*s),f=l-h,x=c-Math.floor(c);r[o]+=((a[h+d]*(1-f)+a[u+d]*f)*(1-x)+(a[h+p]*(1-f)+a[u+p]*f)*x)*16}}for(let s=0;s<n*n;s++){let a=s*4,o=r[s]+(i()-.5)*37;e[a]=109+o*1.07,e[a+1]=119+o,e[a+2]=58+o*.76,e[a+3]=255}return _n=new Fr(e,n,n),_n.flipY=!0,_n.colorSpace=bt,_n.magFilter=Kt,_n.minFilter=Ei,_n.generateMipmaps=!0,_n.needsUpdate=!0,_n}function Rf(n,e,t,i,r=1){n.cylinder(e,t+.22*r,i,.44*r,.44*r,"#b49575"),n.cylinder(e,t+.45*r,i,.39*r,.02,"#5b402c");for(let s=0;s<8;s++){let a=s*2.39;n.put(Ol,e+.2*r*Math.cos(a),t+(.7+s*.07)*r,i+.2*r*Math.sin(a),.28*r,.7*r,.4*r,zn(["#536740","#4d6636","#89955f","#496345"]),a,.34,a*.07)}}function av(n,e,t=!0,i){lr=e.i+213;let r=e.w,s=e.d,a=e.rooms===3?2:1,o=e.rooms===1?3.25:3.75,l=a*o,c=Ae(n,-r/2,0,-s/2),h=new vt(c),{plaster:d,wood:u,sofa:p,accent:f}=e.design,x="#8b7662",m="#363331";function v(P,S,U,G,B,W,X){h.block(P+G/2,S+B/2,U+W/2,G,B,W,X)}function g(P,S,U,G,B=t?1.62:1.04){v(P,0,S,U,B,G,d),v(P,B,S,U,.035,G,"#fff7e7")}v(-.04,-.34,-.04,r+.08,.28,s+.08,x),v(0,-.08,0,r,.08,s,"#9b7955");for(let P=0;P<(t?36:20);P++){let S=s/(t?36:20),U=t?4:1,G=0;for(let B=0;B<U;B++){let W=B===U-1?r-G:r/U*(.7+gi()*.45);v(G,0,P*S,W-.009,.025,S-.008,zn(sv)),G+=W}}let y=2.63;nt(c,i,If,r/2,.029,s/2,r,s,Math.round(r/3),3,"#ecdfcb"),nt(c,i,Bs,y/2,.047,1.27,y,2.54,1,1,"#e1dddb");for(let P=0;P<4;P++)for(let S=0;S<4;S++)v(P*y/4,.027,S*.635,y/4-.01,.018,.625,(P+S)%3?"#aeaca2":"#bcb9ac");let _=r-3.68;g(-.08,-.08,_+.08,.19),g(_+1,-.08,r-_-.9,.19),v(_,.032,0,1,.015,.1,u),g(-.08,0,.17,s),g(r-.09,0,.17,s);for(let P=0;P<a;P++)g(P*o,2.52,o-.91,.14);g(y,0,.14,.56),g(y,1.52,.14,1.08),g(0,s-.07,r,.15,.28);for(let P=0;P<=Math.floor(r/1.45);P++)v(P*r/Math.floor(r/1.45)-.035,.25,s-.045,.07,.45,.08,m);v(0,.68,s-.045,r,.055,.08,m);for(let P=0;P<a;P++){let S=P*o,U=S+o/2-.16;g(S+o-.075,3.8,.15,s-3.8),a>1&&g(S+o-.075,2.52,.15,1.37),P===1&&v(S+.1,.036,2.64,o-1.32,.9,.42,u);let G=o>3.5?1.88:1.62;v(U-1.29,.033,3.7,2.65,.018,3.22,P===0?"#eadfc7":"#beb9a8"),h.soft(U,.57,3.05,G+.22,1.1,.22,"#946d50"),h.soft(U,.34,4.24,G,.59,2.32,p),h.soft(U,.6,4.65,G+.04,.21,1.55,P===0?e.design.rug:e.design.deep),h.soft(U,.709,5.04,G+.06,.07,.53,P===0?e.design.accent:e.design.wallPanel);for(let B of[-1,1]){let W=U+B*(G/2+.24);h.soft(U+B*.43,.7,3.56,.74,.21,.46,"#fff8e9",B*.06),h.block(W,.3,3.45,.42,.55,.44,u),h.cylinder(W,.69,3.46,.06,.24,"#ad883a"),h.cylinder(W,.85,3.46,.27,.25,p)}v(S+.22,.04,7.17,1.3,.68,.38,u),Rf(h,S+o-.62,.02,6.97,.78)}if(v(.16,.05,.22,.93,.1,1.18,"#e7e4dc"),v(1.05,.08,.2,.04,.94,1.2,"#90a4a4"),h.cylinder(.43,1.11,.65,.25,.07,m),v(.15,.16,1.74,1.18,.5,.56,u),h.soft(.69,.7,2.02,.91,.15,.46,"#fefefa"),h.soft(.69,.78,2.02,.64,.035,.28,"#b6b9b6"),h.soft(2.07,.27,.56,.47,.44,.74,"#fbfaf8"),h.cylinder(2.07,.497,.6,.28,.025,"#a8a59a",.42),_>3.4){let P=_-3.03;for(let S=0;S<3;S++)v(2.86+S*P/3,.03,.13,P/3-.016,1.13,.53,S===0?u:"#936b50");v(2.98,.034,1.12,Math.max(_-3.2,.7),.015,.82,"#e6d7bd")}v(r-2.58,.04,.14,2.44,.8,.68,u),v(r-2.59,.84,.13,2.46,.07,.7,"#ede3ce");for(let P=0;P<4;P++)v(r-2.54+P*.6,.08,.82,.57,.72,.035,"#a37856");v(r-1.04,.91,.24,.68,.02,.44,m);for(let P=0;P<2;P++)h.cylinder(r-.87+P*.31,.93,.46,.2,.016,"#787369");v(r-2.27,.92,.3,.67,.025,.4,"#938879"),v(r-.83,0,.87,.7,1.35,.86,"#72503c");let T=l+(r-l)*.42,E=2.56;for(let P of[-1,1])for(let S of[-1,1]){let U=T+.43*S,G=E+P*.73;h.cylinder(U,.34,G,.44,.5,f),h.soft(U,.56,G+P*.18,.43,.58,.11,"#aa8766")}h.cylinder(T,.39,E,.38,.77,u),h.cylinder(T,.81,E,1.79,.11,"#916648",1.06),h.cylinder(T,.98,E,.21,.24,p),h.globe(T,1.14,E,.35,.37,.31,"#798452");let R=l+.86,D=5.86;v(l+.44,.03,4.43,r-l-1.44,.027,2.83,e.design.rug),h.soft(R,.29,D,1.12,.47,2.76,p),h.soft(R+.37,.27,D+.92,1.75,.42,.9,p),h.soft(R-.45,.55,D,.32,.72,2.64,"#dfcdb6");for(let P=0;P<3;P++)h.soft(R+.04,.52,D+.9*(P-1),.83,.21,.89,p),h.soft(R-.24,.77,D+.83*(P-1),.32,.47,.64,P===1?f:p,.03,0,.18);let A=R+1.4;return h.cylinder(A,.25,D-.15,1,.38,"#b39c7c"),h.cylinder(A,.46,D-.15,1.08,.08,"#f2e6d1"),h.cylinder(A+.19,.57,D,.25,.17,"#896849"),v(r-.61,.06,D-1.3,.46,.36,2.52,u),v(r-.34,.44,D-.85,.08,.88,1.63,"#302f2b"),Rf(h,r-.66,.03,s-.58,1.03),r>9&&(h.soft(r-1.67,.33,s-1.17,.92,.52,.9,"#b68b65",-.53),h.soft(r-1.45,.59,s-.88,.92,.69,.32,"#967054",.63),h.cylinder(r-1.22,.47,4.09,.53,.78,u),h.cylinder(r-1.22,1.04,4.09,.42,.26,p)),h.build(),c}function Df(n,e,t,i,r){let s=new vt(n);s.block(0,-.55,0,24.36,.51,18.3,"#4a433a"),s.block(0,-.19,0,24,.34,2.4,"#b1aa9b"),nt(n,i,Bs,0,-.01,0,24,2.4,8,1,"#cecbba"),s.block(-1.3,-.17,-5.1,5.8,.32,7.8,"#968c7e");for(let a of[-3.35,.72])s.block(a,.44,-5.17,.17,1,7.8,"#f1e4cd");for(let a=0;a<12;a++)s.block(-2.39,.045*a,-8.56+a*.46,1.52,.08+a*.086,.45,"#d7cbb8");for(let a of[-3.7,-6.8])s.block(-.49,.62,a,1.82,1.3,2.44,"#423f38"),s.block(-.49,1.3,a,1.55,.09,2.1,"#786f65"),s.block(-.49,.61,a+1.23,1.3,1.22,.06,"#d6b682");return s.build(),or.map((a,o)=>{let l=Ae(n,a.x,0,a.z);l.scale.set(a.sx,1,a.sz);let c=yn(e,t,o);return av(l,c,!1,r(c.design.map)),l})}function kn(n,e,t,i,r,s,a,o,l=0,c=0,h=1,d=1){let u=[],p=[],f=[],x=Math.round(o/Ze),m=Math.round(a/3),v=t===1?.5:0;for(let E=0;E<x;E++)for(let R=0;R<m;R++){let D=u.length/3,A=(R+Math.round(c*8)+Math.floor(gi()*4))%4;for(let[P,S]of[[0,0],[1,0],[1,1],[0,1]])u.push((R+P)*a/m-a/2,o/2-(E+S)*Ze,0),p.push((A+.009+P*.982)*.25,1-v-(E%2+.012+S*.976)*.25);for(let P of[0,2,1,0,3,2])f.push(D+P)}let g=new Qe;g.setAttribute("position",new Pe(u,3)),g.setAttribute("uv",new Pe(p,2)),g.setIndex(f),g.computeVertexNormals();let y=new Oe(d*.94,d*.985,d*1.04),_=new nn({map:e,color:y,side:ri}),T=new lt(g,_);return T.position.set(i,r,s),T.rotation.y=l,T.castShadow=!0,T.userData.local=!0,n.add(T),T}function ov(n,e,t){Pl(n,e,t)}function Ha(n,e,t,i){let r=e.levels*Ze,s=new vt(n),a=e.n===1?"#774834":"#2e2927",o=e.n===1?8:16,l=[];for(let c of[-1,1]){let h=Ae(n,c*6,r/2,9.045),d=kn(h,t,e.n,0,0,0,12,r,0,c===1?.5:0,c===1?1:.5,1.13),u=new vt(h);for(let p=0;p<=o/2;p++)u.block(-6+p*(24/o),0,.05,.106,r,.14,a);for(let p=0;p<e.levels;p++)u.block(0,-r/2+p*Ze,.06,12,.14,.12,a);u.build(),l.push(h),kn(n,t,e.n,c*12.01,r/2,0,18,r,c*Math.PI/2,0,.75,c===1?.61:.91);for(let p=0;p<=12;p++)s.block(c*12.07,r/2,p*1.5-9,.15,r,.13,a);for(let p=0;p<e.levels;p++)s.block(c*12.07,p*Ze,0,.15,.13,18,a);s.block(c*12,r/2,-9,.19,r,.19,a)}kn(n,t,e.n,0,r/2,-9,24,r,Math.PI,0,1,.65);for(let c=0;c<=o;c++)s.block(-12+c*24/o,r/2,-9.06,.105,r,.13,a);return i||s.block(0,r/2,0,23.94,r,17.94,"#42362e"),ov(s,r,e.n),s.build(),l}function Uf(n,e,t,i){lr=e;let r=_t[e-1],s=r.levels*Ze,a=Ha(n,r,t,!0),o=new vt(n);o.block(0,-.55,0,25.8,1,19.5,"#625244"),o.block(0,-.16,0,25.98,.24,19.68,"#b49573"),o.block(0,s/2,1.24,23.95,s,.22,"#ac8c68"),o.build();let l=[];for(let c=0;c<r.levels;c++){let h=Ae(n,0,c*Ze,0),d=new vt(h);l.push(h);let u=["#ae896a","#c3ab8a","#bd9971","#ba9e84","#ac8160","#967861"],p=zn(["#b29270","#997656","#ccab85"]),f=zn(["#755038","#603f2a","#664b35","#815637"]),x=[0,1].map(g=>yn(e,c+1,g).design),m=Ze;d.block(0,.068,0,24,.14,18.18,p),nt(h,i,If,0,.146,5.95,23.9,6.1,7,2,"#d7c6bc"),nt(h,i,Bs,0,1.6,3.14,23.85,2.91,7,1,c%2?"#cfc0b6":"#bba79b",!0),d.block(0,.105,9.12,24.25,.25,.18,"#392c25"),d.block(0,.178,9.24,24.08,.054,.06,"#cdad80");for(let g of[-11.93,-8.32,-1.58,4.52,8.21,11.93])d.block(g,m*.5,5.1,.145,m,7.88,"#e1c4a0"),d.block(g,m*.5,9.08,.125,m,.1,"#946d50");[[-10.15,3.45],[-4.92,6.51],[1.45,5.93],[6.36,3.45],[10.11,3.54]].forEach(([g,y],_)=>{let T=_===0||_>2,{accent:E,sofa:R,wood:D}=x[_>1?1:0];d.block(g,1.69,3.06,y,3.1,.14,zn(u)),d.block(g,3.04,6.11,y,.2,5.9,"#a8896d"),d.glow(g,2.92,4.2,y-.22,.055,.05,"#ffdfaa"),d.block(g-.42,1.82,3.18,1.58,1.24,.09,D),d.block(g-.42,1.82,3.25,1.39,1.1,.07,E),d.block(g+.21,1.63,3.3,.27,.68,.05,"#d7ad72"),T?(d.block(g,.55,6.19,2.13,.77,2.77,R),d.block(g,.96,6.83,2.16,.12,1.38,E),d.block(g,.99,5.3,1.72,.2,.6,"#efe0c8"),d.block(g-1.32,.42,5.05,.48,.54,.51,D),d.glow(g-1.32,1.18,5.05,.36,.46,.36,"#ffdf9a"),d.block(g+1.31,1.58,4.18,.53,2.91,1.86,D)):(d.block(g-1.19,.67,6.8,3.2,.83,1.32,R),d.block(g-1.19,.98,6.31,3.22,.84,.38,R),d.block(g-2.24,1.24,6.69,.58,.52,.33,E,.07),d.block(g-.34,1.21,6.68,.54,.58,.39,"#b38858",-.08),d.block(g-1,.43,8.04,1.8,.54,.59,D),d.block(g+1.82,.6,5.3,1.72,.94,.87,"#a0784e"),d.block(g+1.82,1.08,5.3,1.85,.13,.98,"#dec9ab"),d.block(g+1.8,2.69,5.21,.06,.6,.05,"#5d482b"),d.glow(g+1.8,2.3,5.21,.73,.28,.66,"#ffe0a6"),d.cylinder(g+2.18,.43,7.96,.6,.61,p),d.put(Ol,g+2.18,1.23,7.93,.89,1.56,.86,"#667748"))}),d.build()}return{levels:l,wings:a,h:s}}function Pf(n,e,t,i=1,r=0){n.cylinder(e,r+1.43*i,t,.21*i,2.86*i,"#594432");for(let s=0;s<6;s++){let a=s*2.39,o=(s===5?.1:.72)*i;n.put(Ol,e+Math.cos(a)*o,r+(3.4+gi()*.65+(s===5?.84:0))*i,t+Math.sin(a)*o,2.44*i,2.87*i,2.42*i,zn(["#516940","#687a40","#485836","#778647","#425534"]),a,.3)}}function Lf(n){Tf(n)}function Nf(n,e,t,i){n.soft(e,.67,t,1.88,.84,4.35,i),n.soft(e,1.14,t-.19,1.66,.84,2.65,"#30434c"),n.soft(e,1.56,t-.19,1.59,.13,2.4,i);for(let r of[-1,1]){n.block(e+r*.835,1.24,t-.09,.06,.62,.13,i),n.glow(e+.61*r,.79,t+2.18,.49,.18,.04,"#fff3cf"),n.glow(e+.6*r,.82,t-2.18,.53,.18,.04,"#ea7447");for(let s of[-1,1])n.put(qu,e+.91*r,.37,t+s*1.39,.69,.19,.69,"#292725",0,0,Math.PI/2),n.put(qu,e+1.02*r,.37,t+s*1.39,.4,.04,.4,"#a8a499",0,0,Math.PI/2)}}function lv(n,e,t){lr=10+t;let i=new vt(n),r=110,s=["#bc8d54","#799989","#8399b3"],a="#e2d9be",o="#383434";i.block(0,-.55,0,r,1.08,44,"#4c443c"),nt(n,e,Bs,0,.005,0,r,44,9,4,"#817c75");for(let l of[-1,1]){i.block(0,.27,l*21.82,r,.63,.36,o),i.block(0,.59,l*21.82,r,.047,.39,s[t-1]),i.block(l*54.84,.27,0,.34,.63,44,o);for(let c=-51;c<=51;c+=3)i.block(c,.039,l*8.92,1.36,.018,.12,a);for(let c=-54;c<=54;c+=36)for(let h=0;h<6;h++)i.block(c/54*51.9,.027,l*(1.6+h*3),.12,.015,1.6,a)}for(let[l,c]of Hs.entries()){let h=s[l];for(let d of[-17,-1,15])i.block(c,.039,d,30,.05,.22,o);for(let d of[-9,9])for(let u of[-1,1]){let p=c+u*7;i.block(p,.046,d+1.6,2.4,.02,.15,a);for(let f of[-1,1])i.block(p+.74,.048,d+1.6+f*.28,.98,.02,.14,a,f*.62)}for(let d=0;d<4;d++){let u=d<2?-1:1,p=u*(d===0||d===3?14.85:3.24),f=d===0||d===3?u:-u;for(let x=0;x<=10;x++){let m=c-15+x*3;if(i.block(m,.031,p,.1,.043,5.6,a),x%5===0&&(i.block(m,1.56,p+f*1.68,.46,3.12,.57,o),i.block(m,1.74,p+f*1.68,.48,1.31,.59,h),i.glow(m,3,p+f*1.68,.49,.089,.6,"#ffeac9")),x===10)continue;let v=m+1.5;x===0&&(i.block(v,.042,p,2.8,.032,5.51,"#598875"),i.block(v,1.02,p+f*2.56,.54,2.05,.28,o),i.glow(v,1.59,p+f*2.56,.55,.42,.29,"#9bffdf")),i.block(v,.11,p+f*2.19,1.75,.16,.17,o),!(gi()<.43)&&(i.block(v,.068,p,2.2,.018,4.59,"#3f3933"),Nf(i,v,p,zn(["#f0e2d5","#dce0db","#424f59","#c1a68d","#574946","#273947","#713929","#464442"])))}}i.block(c,1.83,-19.86,14,3.65,4.13,h),i.block(c,3.71,-19.86,14.4,.16,4.4,o);for(let d of[c-2,c+2])i.block(d,1.35,-17.735,2,2.73,.19,"#574d40"),i.block(d,1.35,-17.63,.036,2.73,.04,"#d7c4a4"),i.glow(d,2.91,-17.59,2.09,.12,.08,"#ffe0ab");i.block(c,.085,-17.53,30,.09,.43,h),i.block(c,.08,17.74,30,.09,.36,h)}i.build()}function Va(n,e,t,i,r,s=1,a=null){if(lr=6,t===1){lv(n,i,s);return}let o=new vt(n);o.block(0,-1.48,4.2,108,2.9,58,"#766650"),o.block(0,-.064,4.2,108,.14,58,"#7e8d55"),o.block(0,-.42,39,108,.45,12,"#426d73"),nt(n,e,[.35,.86,.625,.135],0,-.167,39,108,11.98,2,1,"#e4faff"),nt(n,rv(),[.003,.003,.994,.994],0,.015,18.9,106,14.4,14,2,"#ffffff"),nt(n,i,Bs,0,.134,29.3,108,6.74,16,1,"#eee8df"),nt(n,i,Bs,0,.178,11.31,100,2.54,32,1,"#f1e2d2"),nt(n,e,[.453,.645,.099,.042],0,2.062,10.132,92,4.055,7,1,"#c6c3c4",!0),nt(n,i,nv,0,4.32,10.372,93.8,.56,12,1,"#f6eadc",!0);for(let l=0;l<163;l++)o.block((gi()-.5)*106,-.18,33.5+gi()*11,gi()*1.97+.16,.035,.047,zn(["#729293","#9ba89a","#719194","#40656d"]));o.block(0,.06,29.3,108,.13,6.8,"#d4c8ae"),o.block(0,-.54,32.85,108,1.45,.42,"#977c59"),o.block(0,2.04,-2.84,93,4.17,25.93,"#526364");for(let l=-46;l<=46;l+=2)o.block(l,2.18,10.17,l%6===0?.37:.11,4.31,.24,l%6===0?"#d6b98c":"#3b3936"),gi()>.36&&o.glow(l+1,3.45,10.16,1.75,.12,.09,"#f9d99d");o.block(0,4.32,-2.86,93.8,.58,26.42,"#b69d79"),o.block(0,.08,11.31,100,.18,2.56,"#dac7a9");for(let l of[-36,-9,5,39])o.block(l,.08,19.12,2.8,.11,14.4,"#ccb997");for(let l of[16.4,23.1])for(let c=-46;c<14;c+=6)Math.abs(c+36)<2||Math.abs(c+9)<2||Math.abs(c-5)<2||Pf(o,c,l,.88+gi()*.39);for(let l=-49;l<52;l+=4)Pf(o,l,-19-gi()*3,1+gi()*.56),o.cylinder(l,.77,31.76,.12,1.35,"#433c32"),o.glow(l,1.46,31.76,.27,.25,.27,"#ffeac2"),l%3===0&&(o.block(l,.43,26.83,3,.56,.58,"#996643"),o.block(l,.86,26.54,3,.55,.13,"#7a5135"));for(let l=0;l<35;l++){let c=Math.PI*gi();o.put(Ol,26+Math.cos(c)*10,.44,18.5-Math.sin(c)*4.7,1.44,1.15,1.6,zn(["#536746","#667535","#697b49"]))}if(a){let l=a.builder(n);Lf(l),l.build()}else Lf(o);for(let l of[43.4,51.4])o.block(l,1.48,17,.4,3.12,11,"#aa8d6a");o.block(47.4,3.04,15.08,8.4,.55,7.3,"#ba9b79"),o.block(47.4,.03,23.7,8,.13,10.53,"#64615a"),o.block(47.4,1.47,13,7.6,2.94,.18,"#312a25"),o.glow(47.4,2.56,15,7.61,.12,.24,"#fee1a0"),Nf(o,47.26,22.26,"#404a51"),o.build();for(let l of _t)Ha(Ae(n,l.x,4.61,l.z),l,r,!1)}function Xu(n,e,t,i){let r="#d79a45",s="#575452";for(let a of[-.77,.77])for(let o of[-.77,.77])n.block(e+a,i/2,t+o,.22,i,.22,r);for(let a=1;a<i-1;a+=2){n.block(e,a,t,1.75,.2,1.75,r);for(let o of[-1,1])n.block(e,a+1,t+o*.77,.15,2.54,.15,r,0,0,a%4===1?.64:-.64)}n.block(e,i+.5,t,4,1.7,3.3,r),n.block(e-1.4,i+.69,t+1.43,1.4,1.31,1.1,"#3f4d57"),n.block(e-10,i+1.9,t,40,.28,1.4,r),n.block(e-10,i+3.1,t,40,.21,.23,r);for(let a=0;a<32;a++)n.block(e-29.45+a*1.24,i+2.49,t,.14,1.75,.14,r,0,0,a%2?.8:-.8);n.block(e+7,i+1.1,t,3.4,2.6,2.19,s),n.block(e-16,i-5.67,t,.09,15,.09,s),n.block(e-16,i-13.35,t,.51,.63,.64,r)}function Of(n,e,t,i,r,s){if(lr=307,e===5)return Va(n,t,-1,i,r),[];let a=u=>s?s.builder(u):new vt(u),o=a(n),l=[],c="#b6aea2",h=s?[7,"#b7ad9f"]:"#b7ad9f",d=s?[7,"#886345"]:"#886345";if(s){for(let u of[-25,29])nt(n,s.atlas,[.016,.516,.465,.464],0,.018,u,114,7,13,1,"#eedfc4");e===0&&nt(n,s.atlas,[.016,.516,.465,.464],0,-9.984,2,101.95,46.94,15,7,"#e1caac"),nt(n,t,[.27,.863,.586,.119],0,-.249,36,114,7,2,1,"#ecffff")}o.block(0,-10.65,2,114,1.3,61,d);for(let u of[-1,1]){o.block(0,-5,2+u*27,114,10,7,d),o.block(u*54,-5,2,6,10,47,d);for(let p=-50;p<=50;p+=2)o.block(p,-5,2+u*23.4,.37,10,.31,"#695441");for(let p=-55;p<=55;p+=5)o.block(p,.67,2+u*29,.12,1.32,.14,"#5b5f63");o.block(0,.77,2+u*29,111,.73,.11,"#627377");for(let p=0;p<4;p++)o.block(u*51,-8+p*2,2,.48,.25,47,c)}o.block(0,-.6,36,114,.67,7,"#506c72");for(let u=0;u<10;u++){o.block(-45+u*8,.14,-24,5.3,.28,2.1,"#857d73");for(let p=0;p<5;p++)o.block(-45+u*8,.49,-24.95+p*.42,4.4,.48,.39,c)}if(e===0){for(let u=-48;u<=48;u+=8)for(let p=-18;p<=22;p+=8)o.cylinder(u,-9.6,p,1.2,1,c);if(s)for(let u of[-38,-7,26])s.park(n,u,.014,27.52)}else if(e===1){o.block(0,-9.7,2,101,.63,46,c);for(let u=0;u<3;u++){let p=Ae(n,0,-9.3+u*3.1,0),f=a(p);for(let x=-48;x<=48;x+=8)for(let m=-18;m<=22;m+=8)f.block(x,1.47,m,.62,3,.62,c);f.block(0,2.94,1,101,.34,u===2?26:42,h),f.build(),l.push(p)}Xu(o,53,6,21)}else{o.block(0,-5,2,102,10,47,"#84796a"),o.block(0,.15,-2.8,94,.31,26.4,h);for(let u=-45;u<=45;u+=5)for(let p of[-15,-4,9.5])o.block(u,2.21,p,.64,4.42,.65,c);o.block(0,4.37,-2.86,93.8,.48,26.42,h),e>=3&&o.block(0,2.23,-2.86,91.7,4.2,25.9,"#455360");for(let u of _t)if(e===4){let p=Ae(n,u.x,4.61,u.z);Ha(p,u,r,!1),l.push(p)}else{let p=e===2?[7,12,5][u.n-1]:u.levels;for(let f=0;f<p;f++){let x=Ae(n,u.x,4.61+f*Ze,u.z),m=a(x);m.block(0,1.6,-2,6.5,3.21,6.3,"#9a9080");for(let g=-11;g<=11;g+=5.5)for(let y of[-8,0,8])m.block(g,1.59,y,.55,3.21,.56,c);m.block(0,3.12,0,24,.29,18,h),(f===p-1||f%3===0)&&m.block(0,2.95,9.1,24,.39,.11,"#d4a675"),m.build(),l.push(x)}if(e===3){let f=(p-[2,4,6][u.n-1])*Ze;kn(n,r,u.n,u.x,4.61+f/2,u.z+9.05,24,f);for(let x of[-1,1])kn(n,r,u.n,u.x+x*12.01,4.61+f/2,u.z,18,f,x*Math.PI/2,0,1,.75)}}if(e<4)Xu(o,15,-9,e===2?49:61),Xu(o,-17,13,e===2?39:51);else{for(let u=-45;u<=45;u+=3)o.block(u,2.13,10.26,.31,4.26,.34,c),o.glow(u+1.34,3.52,10.25,2.31,.14,.12,"#ffdea4");o.block(0,.035,17.64,94,.08,10.8,"#aa9f90")}}return o.build(),l}var Cf,$g,qu,wy,Ol,Qg,ev,tv,Ba,iv,Ze,lr,gi,zn,If,Bs,nv,_n,vt,sv,Hs,Vr=Rt(()=>{zs();Ri();Ll();ka();Cf=new gt,$g=new xn(1,1,1,1,.14),qu=new Et(.5,.5,1,20),wy=new Et(.06,.5,1,10),Ol=new Hr(.5,0),Qg=new rn(.5,9,6),ev=new mn({roughness:.72,metalness:.035}),tv=new nn,Ba=new wt,iv=new Oe,Ze=3.25,lr=21,gi=()=>(lr=Math.imul(lr,1664525)+1013904223>>>0,lr/4294967296),zn=n=>n[Math.floor(gi()*n.length)];If=[.507,.007,.486,.486],Bs=[.007,.507,.486,.486],nv=[.007,.007,.486,.486];vt=class{constructor(e){this.parent=e,this.data=new Map}put(e,t,i,r,s,a,o,l,c=0,h=0,d=0){this.data.has(e)||this.data.set(e,[]);let u=this.data.get(e);Ba.position.set(t,i,r),Ba.rotation.set(h,c,d,"YXZ"),Ba.scale.set(s,a,o),Ba.updateMatrix(),u.push([Ba.matrix.clone(),iv.set(l).clone()])}block(...e){this.put(Cf,...e)}soft(...e){this.put($g,...e)}cylinder(e,t,i,r,s,a,o=r){this.put(qu,e,t,i,r,s,o,a)}globe(e,t,i,r,s,a,o,l=0){this.put(Qg,e,t,i,r,s,a,o,l)}glow(...e){this.put("glow",...e)}build(){for(let[e,t]of this.data){let i=e==="glow",r=new Ps(i?Cf:e,i?tv:ev,t.length);t.forEach(([s,a],o)=>{r.setMatrixAt(o,s),r.setColorAt(o,a)}),r.castShadow=!i,r.receiveShadow=!i,this.parent.add(r)}return this.data.clear(),this.parent}};sv=["#c49b74","#cfa87f","#d8b288","#d0a276","#c59b72","#d2a882","#c8a07b"];Hs=[-36,0,36]});function hv(n,e){let t=0;for(;t<n.length-2&&e>n[t+1][0];)t++;let i=n[t],r=n[t+1],s=n[Ws(t-1,0)],a=n[Zu(t+2,n.length-1)],o=r[0]-i[0],l=Xs((e-i[0])/o);return i.map((c,h)=>{let d=(r[h]-s[h])*o/(r[0]-s[0]),u=(a[h]-i[h])*o/(a[0]-i[0]);return Ju(c,r[h],l*l*(3-2*l))+l*(1-l)*((1-l)*d-l*u)})}function cr(n,e,t,i=0,r="#ffffff",s=.79,a=0){let o=new mn({color:r,map:t,roughness:s,side:ri});a&&(o.bumpMap=t,o.bumpScale=a),i===11&&(o.emissiveMap=t,o.emissive.setScalar(.34)),o.userData.finish=i;let l=new lt(e,o);return l.userData.local=!0,l.receiveShadow=l.castShadow=!0,n.add(l),l}function Gs(n,e,t,i,...r){let s=[],a=[],o=[];for(let c=0;c<=t;c++)for(let h=0;h<=e;h++){let[d,u,p,f,x]=i(h/e,c/t);if(s.push(d,u,p),a.push(f,1-x),h<e&&c<t){let m=c*(e+1)+h;o.push(m,m+1,m+e+1,m+1,m+e+2,m+e+1)}}let l=new Qe;return l.setAttribute("position",new Pe(s,3)),l.setAttribute("uv",new Pe(a,2)),l.setIndex(o),l.computeVertexNormals(),cr(n,l,...r)}function Wr(n,e,t,i,r,...s){let a,o;return Gs(n,t,i,(l,c)=>{c!==a&&(a=c,o=hv(e,Ju(e[0][0],e[e.length-1][0],c)));let h=Vs*(l-.5);return r(h,...o,l,c)},...s)}function kl(n,{skin:e,cloth:t},i=!0){let a=Wr(n,uv,i?152:32,i?106:22,(h,d,u,p,f,x)=>{let m=-h,v=ct(m)*u,g=Ft(m),y=v*396e-6,_=.021+(616-d)*391e-6,T=x+(g>=0?p-x:x-f)*g;if(g>0){let R=zl(v),D=(A,P,S,U)=>Gr(-sn((R-A)/S)-sn((d-P)/U));T+=(.005*D(75,231,69,34)-.008*D(87,283,48,25)+.0025*D(91,287,32,14)+.0065*D(106,346,75,47)+.0128*D(0,320,31,86)+.0185*D(0,368,35,27)+.008*D(36,381,16,16)-.0047*D(24,393,13,7)+.003*D(16,445,36,19)+.0043*D(6,462,64,9)+.0048*D(13,485,53,12)-.0025*D(4,509,40,9)+.0023*D(13,560,60,31)-.0044*D(96,461,33,45))*Zu(1,g*4)}let E=g<0?Math.sign(v)*u*(.97+.19*g):v;return[y,_,T,(321+E)/640,g<0?Ju(d,54,-g)/640:d/640]},e,11,"#ffffff",.9);a.name="\u0421\u043A\u0443\u043B\u044B, \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0446\u0430, \u043F\u043E\u0434\u0431\u043E\u0440\u043E\u0434\u043E\u043A";for(let h of[-1,1])Gs(n,i?24:9,i?34:9,(d,u)=>{let p=Xs(.008+u*.984),f=Yu(4*p*(1-p),.35),x=(d-.5)*f,m=218+42*x+(p-.5)*18,v=400-155*p,g=.002+.008*sn(x*2)+.005*Ft(Vs*p)-.0045*ct(js*d);return[h*m*402e-6,.021+(616-v)*391e-6,g,(320+h*m)/640,v/640]},e,11,"#f3d9cb");let o=Ae(n,0,.191,-.012);if(o.rotation.x=-.082,Wr(o,[[0,.108,.122],[.007,.11,.125],[.021,.106,.12],[.054,.097,.109],[.082,.079,.094],[.098,.058,.068],[.108,.027,.037],[.109,.002,.003]],i?112:40,i?29:10,(h,d,u,p,f,x)=>{let m=ct(h)*u,v=Ft(h)*p,g=(.0045*Gr(-sn((zl(m)-.042)/.006))+.005*Gr(-sn(m/.018)))*Xs((d-.02)*32);return[m,d+g,v+.014,.548+.32*(m/.25+.5),.628+.22*(v/.28+.5)]},t,4,"#ffefcc",.34,25e-5),Gs(o,i?96:32,12,(h,d)=>{let u=(h-.5)*Vs,p=Ft(u),f=ct(u),x=1+(d-.52)*.25,m=Yu(Ws(0,p),3);return[f*(.113+.014*m)*x,.002-.005*m-m*(x-1)*.059+.003*ct(js*d),.014+p*.126*x+m*(.023+.018*d),.58+.32*h,.62+.08*d]},t,4,"#ffe8b5",.34),Gs(o,i?80:24,3,(h,d)=>{let u=(h-.5)*Vs,p=Ft(u),f=ct(u),x=Yu(Ws(0,p),3);return[f*(.113+.014*x)*1.12,-.004+.006*d-.012*x,.014+p*.126*1.12+.041*x,.62+.15*h,.68+.039*d]},t,4,"#ffce87",.33),!i)return;for(let h of[-1,1])for(let d=0;d<5;d++){let u=cr(o,new xn(.004,.006,.009,1,.001),null,5,"#533e23");u.position.set(h*(.104-6e-4*d),.029,.025-d*.013),u.rotation.x=-.3}let c=cr(o,new xn(.044,.022,.003,2,.0014),null,2,"#443933");c.position.set(0,.026,.133),c.rotation.x=-.22;for(let h=-1;h<=1;h++){let d=cr(o,new gt(.004,h?.009:.015,.002),null,2,"#f7dfb3");d.position.set(h*.007,.026,.136),d.rotation.x=-.22}}function hr(n,e,t){return[(n%2+.012+.976*Xs(e))/2,(Math.floor(n/2)+.012+.976*Xs(t))/2]}function dv(n,e,t,i,r,s){let a=(.029*ct(5*n+s*13)+.022*Ft(8*n-s*8)+.051*Ft(4*n+s*31)+.03*ct(5*n+s*52))*ct(js*s);return[t*(1+a)*ct(n),e,i*(1+a)*Ft(n),...hr(1,r,1-s)]}function Bl(n,{cloth:e,skin:t},i=!0){Wr(n,[[-.052,.133,.122],[0,.195,.16],[.056,.212,.154],[.099,.203,.153],[.15,.216,.146],[.23,.195,.135],[.31,.221,.143],[.407,.226,.145],[.445,.206,.131],[.478,.175,.114],[.499,.138,.093],[.51,.086,.084],[.52,.053,.041]],i?92:16,i?54:15,(s,a,o,l,c,h)=>{let d=ct(s),u=Ft(s),p=o*d,f=.0035*ct(s*10+a*33)+.004*Ft(s*7-a*18)+.009*Ft(s*2.7+a*61)*Xs(1-a*3),x=.0035*Gr(-sn(p/.007))+.0035*Gr(-sn((p-.094)/.057)-sn((a-.317)/.084)),m=u<0?.125+.07*d:.521+.47*d;return[(o+f)*d,a+.004*ct(s*6+a*23),u*(l+f+x),...hr(0,m,1-h)]},e,13,"#fffbed",.89,.0013),Wr(n,[[.465,.081,.099],[.52,.073,.078],[.579,.062,.067],[.626,.066,.072]],i?48:12,i?19:4,(s,a,o,l,c,h)=>[o*ct(s),a,.011+l*Ft(s),.478+.152*ct(s),.121+.144*(1-h)],t,11,"#c49c87");for(let s of[-1,1])Gs(n,i?28:10,i?12:4,(a,o)=>{let l=js*a;return[s*(.096-.01*o)*ct(l),.487+.048*o+.014*a-.054*(1-a)**5,.013+.095*Ft(l)+.002*o,...hr(1,a,o*.4)]},e,13,"#d4d8de")}function Ga(n,{cloth:e},t){let i=Ae(n),r=t<0,s=t===1,a=r?1.36:s?1.08:.92;if(Wr(i,s?[[-.201,.008],[-.177,.039],[-.123,.059],[-.035,.073],[.079,.077],[.245,.071],[.36,.068],[.55,.064],[.64,.068],[.82,.061],[.908,.064],[.99,.052],[1.08,.044],[1.13,.002]]:[[-.118,.009],[-.066,.054],[.028,.074],[.23,.071],[.36,.068],[.55,.064],[.64,.068],[.82,.061],[.908,.064],[.99,.052],[1.08,.044],[1.13,.002]],36,38,(l,c,h,d,u)=>dv(l,c,a*h,a*h*.96,d,u),e,13,"#ffffff",.95,.0017),!s){let l=r?.86:.917;Wr(i,[[l-.09,.06],[l-.085,.064],[l+.03,.062],[l+.045,.051],[1.04,.05],[1.052,.041]],36,14,(c,h,d,u,p)=>[ct(c)*a*d,h,Ft(c)*a*d,...hr(1,u,p*.28)],e,13,"#8a8180")}return i}function Ff(n,{cloth:e},t){let i="#ebd9c5",r="#694b3b";Wr(n,[[-.091,.018,.032,.037,.04],[-.061,.026,.046,.026,.028],[-.022,.028,.052,.017,.013],[.017,.026,.053,.015,.006],[.046,.023,.047,.012,.003],[.058,.01,.036,.009,.001]],40,26,(o,l,c,h,d,u,p,f)=>{let x=1+.026*ct(3*o+22*f)+.02*ct(6*o-13*f);return[t*(d+c*Ft(o)*x),u+h*ct(o)*x,l,...hr(2,.23+.76*p,f*.9)]},e,12,i,.94,.0011);let a=[];for(let o=0;o<5;o++){let l=o===4,c=Ae(n),h=.035-.0225*o,d=.009*(o-1)**2/4,u=l?[[.013,.029,-.061],[.009,.052,-.038],[-.012,.063,-.021],[-.037,.063,-.007],[-.052,.062,.007],[-.065,.06,.018],[-.072,.061,.021]]:[[.018,h,.012],[.016,h,.045-d],[.006,h-.002,.065-d*.32],[-.008,h-.004,.078],[-.026,h-.005,.082],[-.042+d,h-.008,.084],[-.054+d,h-.008,.083]],p=u[0],f=new Ls(u.map(_=>new Fl(t*(_[0]-p[0]),_[1]-p[1],_[2]-p[2]))),x=l?.0165:.01245-53e-5*o;c.position.set(t*p[0],p[1],p[2]);let m=new Fl(0,1,0),v=new Fl,g=new Fl,y=(_,T,E=0)=>{let R=f.getPoint(_),D=f.getTangent(_);g.crossVectors(D,m).normalize(),v.crossVectors(g,D).normalize();let A=1-.112*Gr(-sn((_-.58)*32))-.088*Gr(-sn((_-.77)*43)),P=x*(1.09-.2*_)*A*cv(Ws(.001,1-sn(Ws(0,(_-.875)/.125))))+E;return R.addScaledVector(g,P*Ft(T)*(1.08+ct(_*60)*.025)),R.addScaledVector(v,P*ct(T)),R};Gs(c,20,36,(_,T)=>[...y(T,_*Vs),...hr(2,.09+_*.44+.059*o,.14+.61*T)],e,12,i,.91,74e-5);for(let _ of[1.32,-1.52]){let T=Array.from({length:24},(E,R)=>y(.2+.785*R/23,_,13e-5));cr(c,new La(new Ls(T),23,47e-5,5),null,0,r)}a.push(c)}return o=>{for(let[l,c]of a.entries())c.rotation.y=t*(l===4?.26:.48+.048*l)*o,c.rotation.x=(l===4?-.24:.12)*o}}function qs(n,e,t,i,r,s,a,o,l,c="#ffffff",h=.0027){let d=new xn(s,a,o,2,h),u=d.attributes.uv;for(let f=0;f<u.count;f++){let[x,m]=hr(l,u.getX(f),1-u.getY(f));u.setXY(f,x,1-m)}let p=cr(n,d,e,14,c,.95,.0018);return p.position.set(t,i,r),p}function zf(n,e){let a=new Is;a.moveTo(-.146+.0036,-.072),a.lineTo(.146-.0036,-.072),a.quadraticCurveTo(.146,-.072,.146,-.072+.0036),a.lineTo(.146,.072-.0036),a.quadraticCurveTo(.146,.072,.146-.0036,.072),a.lineTo(-.146+.0036,.072),a.quadraticCurveTo(-.146,.072,-.146,.072-.0036),a.lineTo(-.146,-.072+.0036),a.quadraticCurveTo(-.146,-.072,-.146+.0036,-.072);for(let u=0;u<6;u++)for(let p of[-1,1]){let f=new zr;f.absellipse(-.11+u*.044,p*.032,.014,.017,0,Vs,!0),a.holes.push(f)}let o=new Pa(a,{depth:.0444*2,curveSegments:9,bevelSegments:2,bevelSize:.002,bevelThickness:.002,steps:1});o.translate(0,0,-.0444),o.rotateX(-js/2);let{uv:l,position:c,normal:h}=o.attributes;for(let u=0;u<c.count;u++){let p=c.getX(u),f=c.getY(u),x=c.getZ(u),m=zl(h.getX(u))>.8,v=zl(h.getY(u))>.66,g=(m?x/(.072*2.08):p/(.146*2.08))+.5,y=v?.51+x*.5/(.072*1.04):.52-f/(.0444*2.15),_=hr(0,g,y);l.setXY(u,_[0],1-_[1]),c.setXYZ(u,p+44e-5*ct(x*186+f*135),f+42e-5*ct(133*p+x*28),x+36e-5*Ft(f*286-p*131))}let d=cr(n,o,e,14,"#fff5ea",.99,.0038);d.name="\u041A\u0435\u0440\u0430\u043C\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u0438\u0440\u043F\u0438\u0447 \xB7 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0435 \u043E\u0442\u0432\u0435\u0440\u0441\u0442\u0438\u044F",cr(n,new gt(.278,.003,.138),null,0,"#2d1511").position.y=.008}var ct,Ft,zl,Zu,Ws,Gr,cv,Yu,js,Vs,sn,Ju,Xs,Fl,uv,Hl=Rt(()=>{Ri();Vr();Ll();({sin:ct,cos:Ft,abs:zl,min:Zu,max:Ws,exp:Gr,sqrt:cv,pow:Yu,PI:js}=Math),Vs=2*js,sn=n=>n*n,Ju=(n,e,t)=>n+(e-n)*t,Xs=(n,e=0,t=1)=>Ws(e,Zu(t,n)),Fl=O;uv=[[4,114,.064,-.074,-.005],[65,193,.084,-.103,-.012],[134,216,.093,-.101,-.008],[193,207,.094,-.104,-.002],[235,204,.094,-.105,0],[270,202,.091,-.106,0],[317,200,.092,-.102,.003],[352,195,.093,-.094,.005],[397,189,.093,-.082,.008],[447,181,.095,-.065,.01],[492,172,.094,-.047,.015],[530,153,.093,-.028,.026],[566,116,.095,.006,.036],[594,78,.095,.024,.048],[608,47,.09,.04,.055],[616,4,.075,.069,.072]]});function nd(n,e){return $u.has(n)||$u.set(n,e()),$u.get(n)}function yv(n,e){if(e<0)return n;Qu.has(n)||Qu.set(n,new Map);let t=Qu.get(n);if(!t.has(e)){let i=n.clone(),r=i.attributes.uv;for(let s=0;s<r.count;s++)r.setXY(s,(e%3+.025+Math.min(1,Math.max(0,r.getX(s)))*.95)/3,(2-Math.floor(e/3)+.025+Math.min(1,Math.max(0,r.getY(s)))*.95)/3);i.userData.craft=e,t.set(e,i)}return t.get(e)}function _v(n,e){var s;ed.has(n)||ed.set(n,{});let t=ed.get(n);if(t[e])return t[e];let i=(s=[.99,.88,.38,.93,.42,.55,.95,.98,.78][e])!=null?s:.69,r=new mn({roughness:i,metalness:e===2||e===5?.26:.018,side:Nu});return e>=0&&(r.map=n,r.bumpMap=n,r.bumpScale=[.0015,6e-4,1e-4,.0014,5e-4,5e-4,.004,.003,.001][e]),e===-2&&(r.roughness=.15,r.metalness=.26),r.userData.finish=e,t[e]=r,r}function Mv(n,e){if(ur.set(n),e>=0){let t=xv[e];ur.r=Ku(1.63,ur.r/t.r),ur.g=Ku(1.63,ur.g/t.g),ur.b=Ku(1.63,ur.b/t.b)}return ur.clone()}function Vl(n,e,t){n.position.copy(e),td.subVectors(t,e),n.scale.y=td.length(),n.quaternion.setFromUnitVectors(Tv,td.normalize())}function Ev(n,e,t){let i=[3,"#81502e"];n.soft(e,.057,t,.161,.103,.288,i),n.soft(e,.126,t-.046,.152,.151,.173,i),n.soft(e,.067,t+.095,.158,.085,.107,Gl),n.soft(e,.031,t,.172,.051,.3,Gl);for(let r=0;r<9;r++)n.soft(e,.009,t-.13+r*.032,.167,.017,.019,"#302922");for(let r=0;r<4;r++){let s=.131+.012*r,a=t+.059-r*.012;for(let o of[-1,1])Qt(n,[e+o*.042,s,a],[e-o*.042,s+.012,a-.012],.006,"#d7a866")}}function Av(n,e,t){let i=new ut(n,e),r=[7,"#b2aca1"];qs(n,t,0,.094,.075,.834,.187,.351,1,"#e3dbcf",.005),i.block(0,.015,.075,.842,.03,.36,[7,"#736c62"]),qs(n,t,0,.192,.075,.416,.025,.17,1,"#e4d8c6",.01);for(let s=0;s<54;s++){let a=.008+.006*pv(43*s);i.ell(Mn(s*77)*.199,.197,.154+.006*Mn(s*35),.021,a,.013,r)}i.block(0,.102,.252,.318,.098,.005,Gl),i.block(0,.102,.256,.309,.09,.006,"#967044"),i.block(0,.102,.26,.304,.085,.002,[5,"#433732"]);for(let s of[-1,1])for(let a of[-1,1])i.ell(.14*s,.102+.032*a,.263,.007,.007,.004,"#bc9965");for(let s=-1;s<=1;s++)i.block(s*.023,.102,.264,.014,s===0?.057:.039,.005,"#e9c58f"),i.block(s*.023-.006,.102,.267,.002,s===0?.057:.039,.001,"#fff3cd");i.build()}function Vf(n,e,t,i){let r=new ut(n,e);for(let h of[-1,1]){let d=new Li(.117*h,.422,-.579),u=h===1?new Li(.225,.105,-.335):new Li(-.312,.404,-.259),p=h===1?new Li(.218,.125,-.762):new Li(-.345,.13,-.313);Vl(Ga(n,i,-1),d,u),Vl(Ga(n,i,-1),u,p),r.ell(...u,.216,.213,.211,Bf),r.soft(u.x,u.y-.01,u.z+.067,.177,.156,.085,Gl);for(let f=-1;f<=1;f++)r.soft(u.x,u.y-.012+.03*f,u.z+.11,.124,.012,.005,kf);Ev(r,p.x,p.z+(h===1?-.056:.078))}r.ell(0,.424,-.584,.401,.207,.265,Bf),r.build();let s=Ae(n,0,.46,-.58);Bl(s,i);let a=new ut(s,e);a.soft(0,.004,.161,.081,.038,.016,kf);for(let h of[-1,1])a.soft(.16*h,.067,.098,.105,.139,.065,[3,"#76513a"],h*.31),a.ell(.167*h,.089,.133,.018,.018,.012,gv);a.build();let o=Ae(s,0,.513,.046);o.scale.setScalar(1.074),kl(o,i);let l=Ae(n);zf(l,i.rock),Av(n,e,i.rock);let c=[-1,1].map(h=>{let d=Ae(n);return{hand:d,s:h,bend:Ff(d,i,h),upper:Ga(n,i,1),forearm:Ga(n,i,0),shoulder:new Li,elbow:new Li,wrist:new Li,axis:new Li,out:new Li}});return h=>{let d=t(h,.88,3.54),u=t(h,3.78,5.06),p=.005*Mn(2.4*h);s.rotation.x=.279+.542*d-.582*u+p,s.rotation.y=.016*Mn(h*1.52)-.021,o.rotation.order="YXZ",o.rotation.x=.185+.122*t(h,.09,1.53)+.344*d-.423*u+.009*Mn(2.46*h)-s.rotation.x,o.rotation.y=-.117+.103*t(h,0,1.91)+.124*u+.017*Mn(2.3*h),o.rotation.z=-.048*Mn(1.59*h+.21),l.position.set(.026*(1-d),.251+.328*(1-d)+.0023*(1-d)*Mn(2.57*h),.077-.166*(1-d)),l.rotation.y=-.07*(1-d),l.rotation.x=.054*(1-d);for(let{hand:f,s:x,upper:m,forearm:v,shoulder:g,elbow:y,wrist:_,axis:T,out:E,bend:R}of c){let D=t(h,3.74+.057*x,4.96+.082*x);f.position.set(x*(.154+D*.132+.031*Mn(id*D)),.182*D+.027*Mn(D*id),-.3*D*D),f.position.applyQuaternion(l.quaternion).add(l.position),f.rotation.set(l.rotation.x-.29*D,l.rotation.y-x*.361*D,-.128*x*D,"YXZ"),R(t(h,3.76+x*.049,4.34+x*.067)),g.set(.197*x,.418,-.003).applyQuaternion(s.quaternion).add(s.position),_.set(.031*x,.042,-.067).applyQuaternion(f.quaternion).add(f.position),T.subVectors(_,g);let A=T.length(),P=.313,S=.282;T.normalize();let U=(A*A+P*P-S*S)/(2*A);E.set(.367*x,-.89,-.97),E.addScaledVector(T,-T.dot(E)).normalize(),y.copy(g).addScaledVector(T,U).addScaledVector(E,mv(fv(1e-4,P*P-U*U))),Vl(m,g,y),Vl(v,y,_)}}}var id,Mn,pv,Ku,fv,mv,Iy,Li,$u,Qu,ed,Wa,ur,kf,Gl,Bf,gv,vv,xv,bv,wv,Hf,Sv,ut,td,Tv,Wl=Rt(()=>{Hl();Ri();Ll();Vr();zs();({PI:id,sin:Mn,cos:pv,min:Ku,max:fv,sqrt:mv}=Math),Iy=2*id,Li=O,$u=new Map,Qu=new WeakMap,ed=new WeakMap,Wa=new wt,ur=new Oe,kf="#48484a",Gl="#282b2c",Bf="#25354a",gv="#df9526",vv=new Map([["#c18d59",8],["#895436",8],["#e8ca85",8],["#ac7655",7],["#cfb27f",7],["#a85846",7],["#46796c",7],["#cad4d2",2],["#d79a45",4],["#695441",8],["#84796a",7],["#9a9080",7],["#aa9f90",7],["#857d73",7],["#25354a",0],["#315473",0],["#293346",0],["#eb5b20",1],["#ed6223",1],["#c5cbbe",2],["#b2c1c5",2],["#d3a762",3],["#ffbb28",4],["#e49d22",4],["#df9526",4],["#d99628",4],["#48484a",5],["#282b2c",5],["#34404a",5],["#212733",5],["#b8844d",8],["#b9b4a9",7],["#b6aea2",7],["#9b938a",7],["#c7c3bb",7],["#a8a195",7],["#c7c7ba",7],["#a37f5d",7],["#b68e64",7],["#896248",7],["#785944",8],["#774834",6],["#ab532f",6],["#bd6139",6],["#ae4528",6]]),xv=["#293852","#ee6226","#bac2c3","#c79d63","#f9b72a","#424449","#c3613a","#bcb7af","#b98455"].map(n=>new Oe(n));bv=nd("orb",()=>new rn(.5,24,16)),wv=nd("cyl",()=>new Et(.5,.5,1,32)),Hf=new gt,Sv=nd("rounded",()=>new xn(1,1,1,2,.19)),ut=class extends vt{constructor(e,t){super(e),this.map=t}put(e,t,i,r,s,a,o,l,c=0,h=0,d=0){var m;let u=Array.isArray(l)?l[0]:(m=vv.get(l))!=null?m:-1,p=Array.isArray(l)?l[1]:l,f=yv(e,u);this.data.has(f)||this.data.set(f,new Map);let x=this.data.get(f);x.has(u)||x.set(u,[]),Wa.position.set(t,i,r),Wa.scale.set(s,a,o),Wa.rotation.set(h,c,d,"YXZ"),Wa.updateMatrix(),x.get(u).push([Wa.matrix.clone(),Mv(p,u)])}block(...e){this.put(Hf,...e)}glow(...e){this.put(Hf,...e)}soft(...e){this.put(Sv,...e)}ell(...e){this.put(bv,...e)}cylinder(e,t,i,r,s,a,o=r){this.put(wv,e,t,i,r,s,o,a)}build(){for(let[e,t]of this.data)for(let[i,r]of t){let s=new Ps(e,_v(this.map,i),r.length);r.forEach(([a,o],l)=>{s.setMatrixAt(l,a),s.setColorAt(l,o)}),s.castShadow=s.receiveShadow=!0,s.userData.detail=!0,this.parent.add(s)}return this.data.clear(),this.parent}},td=new Li,Tv=new Li(0,1,0)});function vi(n,e,t,i,r,s,a){n.put(ad,e,t,i,r,s,r,a,0,pr/2)}function Lv(n,e=1.1){for(let t of[-1,1])for(let i of[-2.25,.78,2.14])vi(n,i,.62,t*e,1.22,.47,Ys),vi(n,i,.62,t*(e+.244),.74,.044,pt),vi(n,i,.62,t*(e+.28),.49,.044,rd)}function Iv(n){n.soft(-2.28,1.96,0,2.04,2.32,2.47,Bn),n.soft(-2.32,2.44,0,2.06,1.02,2.51,Wf),n.block(-2.23,3.068,0,2.16,.19,2.58,Bn),n.block(-3.31,1.44,0,.11,.44,1.61,pt);for(let e of[-1,1])n.block(-3.37,1.16,.9*e,.112,.21,.45,"#ffdf97"),n.block(-2.68,2.43,e*1.26,.092,.99,.096,Bn),n.block(-1.51,2.43,e*1.26,.19,1.06,.105,Bn),n.soft(-3.04,2.35,e*1.49,.26,.56,.14,Ys);n.block(.16,.88,0,6.34,.45,1.89,pt),Lv(n)}function od(n,e,t){let i=Ae(n),r=new ut(i,t);Iv(r);let s=Ae(i,e?.85:3.34,e?2.36:1.28,0),a=new ut(s,t);if(e){s.rotation.z=.24;for(let o=0;o<12;o++){let l=-1.98+o*.36,c=2.46-Math.max(0,l-.2)*.85-Math.max(0,-l-1)*.84;a.put(ad,l,0,0,c,.375,c,o%6>2?sd:Bn,0,0,pr/2)}a.block(.02,1.186,0,2.34,.087,.134,Dv),r.block(1.13,1.27,0,3.72,.27,1.76,sd),r.block(2.93,2.29,0,.24,2.32,1.84,rd),r.block(3.47,1.72,0,2.2,.19,.57,rd,0,0,-.55)}else{a.block(-2.18,.06,0,4.52,.23,2.54,bn);for(let o of[-1,1]){a.block(-2.18,.83,o*1.23,4.6,1.43,.165,bn);for(let l=0;l<6;l++)a.block(-.4-l*.736,.81,o*1.33,.16,1.41,.108,Wt,0,0,-.23)}a.block(-4.42,1.03,0,.2,1.87,2.62,Wt),a.block(-.031,.8,0,.22,1.59,2.45,bn);for(let o=0;o<4;o++)a.globe(-3.5+o,1.37,0,1.79,1.01,2.21,"#8b6541")}return a.build(),r.build(),{root:i,update(o){e?s.rotation.x=o*3.1:s.rotation.z=0}}}function jl(n,e,t,i,r,s,a){let o=Ae(n,e,t,i),l=new ut(o,r);o.rotation.y=s,o.name="Excavator \xB7 transport lock";let c=[5,"#27282a"],h=[5,"#565654"],d=[2,"#ced4d8"],u=[4,"#e89613"],p=[-2,"#344e61"],f="#fff5cb";for(let S of[-1,1]){let U=function(G,B,W){l.block(G,B,S*.926,.181,.077,.746,h,0,0,W),l.block(G-.038*Ii(W),B+.038*dr(W),S*.926,.045,.02,.738,pt,0,0,W)};l.soft(0,.543,S*.926,3.98,.83,.563,c);for(let G=-3;G<=3;G++){let B=G*.616,W=.51;vi(l,B,W,S*.926,G%3?.62:.87,.617,Ys),vi(l,B,W,S*1.253,G%3?.53:.77,.049,h),vi(l,B,W,S*1.283,G%3?.413:.582,.026,c),vi(l,B,W,S*1.301,.21,.048,h),vi(l,B,W,S*1.337,.105,.038,d);for(let X=0;X<6;X++)vi(l,B+.156*Ii(X*pr/3),W+.156*dr(X*pr/3),S*1.321,.037,.057,d)}for(let G=0;G<20;G++)U(-1.81+G*.19,1.008,0),U(-1.81+G*.19,.053,pr);for(let G of[-1,1])for(let B=0;B<8;B++){let W=-G*pr*(B+.5)/8;U(G*1.9-.478*Ii(W),.53+.478*dr(W),W)}}l.block(0,.723,0,2.4,.42,1.79,pt);for(let S=0;S<4;S++)l.cylinder(0,.95+S*.074,0,2.14-.02*(S%2),.069,S%2?h:c);l.build();let x=Ae(o,0,1.126,0),m=new ut(x,r);m.soft(-.341,.224,0,4.307,.477,2.616,pt),m.soft(-.341,.342,0,4.293,.209,2.622,u),m.soft(-1.255,.855,0,2.483,.999,2.559,Wt),m.soft(-1.27,1.368,-.03,2.1,.145,2.255,bn),m.soft(-1.371,.962,1.292,1.823,.702,.037,u),m.soft(-1.52,1,1.321,1.216,.49,.032,pt);for(let S=0;S<12;S++)m.block(-2.024+S*.093,1,1.341,.052,.429,.016,h,0,0,.15);m.soft(-.37,.918,1.305,.31,.437,.048,Wt),m.block(-.23,.92,1.336,.04,.16,.022,Ys),m.soft(-1.73,.456,1.334,1.36,.213,.038,c);for(let S=0;S<8;S++)m.block(-2.282+.155*S,.456,1.356,.075,.181,.009,Wt,0,0,-.55);if(m.cylinder(-1.34,1.716,-.61,.14,.739,pt),m.cylinder(-1.34,1.582,-.61,.203,.419,h),m.cylinder(-1.34,2.086,-.61,.174,.064,Ys),m.soft(.906,.791,.739,1.91,.854,1.18,Wt),m.soft(.793,1.68,.707,1.766,2.132,1.182,pt),m.block(.739,1.778,1.306,1.503,1.636,.03,p),m.block(1.687,1.855,.695,.032,1.581,1.072,p),a)nt(x,a,[.507,.506,.48,.48],.74,1.966,1.333,1.48,1.17,1,1,"#d2e6ee",!0);else for(let S=0;S<5;S++)m.block(.74,2.433-S*.234,1.326,1.487,.231,.009,[-2,["#7b9dad","#698999","#577989","#415f74","#34485c"][S]]);m.block(.698,1.311,1.336,1.506,.061,.041,pt);for(let S of[-.045,.384,1.028,1.51])m.block(S,1.732,1.342,.057,1.8,.062,pt);m.soft(.831,2.787,.721,1.982,.145,1.308,Wt),m.soft(.831,2.854,.721,1.7,.085,1.134,pt),m.soft(1.783,2.77,.714,.147,.147,.91,pt);for(let S=0;S<8;S++)m.block(1.861,2.77,.328+.112*S,.024,.094,.076,Bn);m.cylinder(.333,2.949,.712,.191,.107,pt),m.cylinder(.333,3.048,.712,.144,.139,"#f76818"),m.block(.34,1.62,1.394,.048,.215,.059,Bn);for(let S=0;S<3;S++)m.block(1.25+S*.06,.865,1.336,.037,.16,.025,pt,0,0,-.3);for(let S=0;S<3;S++)m.block(.712,.052+S*.185,1.407,.841,.048,.261,h);for(let S of[-1,1]){let G=.694+.451*S;Qt(m,[G,.081,1.414],[G,.847,1.414],.046,f),Qt(m,[G,.847,1.414],[G,1.062,1.329],.046,f)}for(let S of[-2.129,-1.03,-.386])Qt(m,[S,1.383,.85],[S,1.849,.85],.042,pt);m.block(-1.262,1.847,.85,1.791,.043,.043,pt),m.build();let v=Ae(x,0,0,-.432),g=new ut(v,r),y=[.84,.696],_=[2.92,3.417],T=[5.167,4.432],E=[5.832,1.593];function R(S,U,G,B,W,X=0){let $=U[0]-S[0],Q=U[1]-S[1];g.block((S[0]+U[0])/2,(S[1]+U[1])/2,X,Cv($,Q),G,B,W,0,0,Gf(Q,$))}function D([S,U],G){vi(g,S,U,0,G,.649,bn),vi(g,S,U,0,G*.709,.695,h),vi(g,S,U,0,G*.382,.722,d)}function A(S,U,G){let B=[S[0]+(U[0]-S[0])*.65,S[1]+(U[1]-S[1])*.65];Qt(g,[...S,G],[...B,G],.204,pt),Qt(g,[...B,G],[...U,G],.112,d);for(let W of[S,U])vi(g,...W,G,.25,.251,h)}R(y,_,.597,.579,Wt),R(_,T,.496,.565,Wt),R([5.008,5.044],E,.399,.52,bn);for(let S of[-1,1]){let U=.31*S;R([1.54,1.56],[2.774,3.151],.094,.027,u,U),R([3.133,3.495],[4.687,4.199],.196,.021,c,U);for(let G=0;G<3;G++)R([3.24+G*.14,3.484+G*.067],[3.282+G*.14,3.631+G*.067],.051,.028,Bn,U*1.09);A([1.766,.561],[2.911,3.051],S*.459),A([2.31,3.13],[5.043,4.979],S*.162),A([5.469,4.334],[6.061,2.138],S*.233),R([6.061,2.138],[6.219,1.384],.118,.077,h,S*.314),R([6.061,2.138],[5.608,2.385],.119,.081,Wt,S*.314)}for(let S of[y,_,T,E,[5.043,4.979],[6.061,2.138]])D(S,S===_?.587:.46);let P=[[5.84,1.708],[6.288,1.354],[6.191,.685],[5.782,.424],[4.83,.428]];for(let S=1;S<P.length;S++)R(P[S-1],P[S],.158,1.394,h);for(let S of[-1,1])for(let U=0;U<7;U++)R([5.186+U*.088,.48],[5.946+U*.041,1.52-U*.061],.129,.098,c,.674*S);for(let S=-2;S<=2;S++)R([5.008,.439],[4.583,.444],.097,.142,d,.287*S);return g.build(),{root:o,update(S){x.rotation.y=-.064}}}function ld(n,e,t,i,r){let s=Ae(n,e,0,t),a=new vt(s),o=Ae(s,0,i,0),l=new vt(o);a.block(0,.45,0,4.8,.9,4.8,"#928674");for(let f of[-1,1])for(let x of[-1,1])a.block(f*.92,i/2,.92*x,.19,i,.19,Wt);for(let f=0;f<i-1;f+=2.6)for(let x of[-1,1]){a.block(0,f,x*.91,1.95,.175,.18,bn),a.block(x*.91,f,0,.18,.175,1.95,bn);let m=Math.round(f/2.6)%2?1:-1;a.block(0,f+1.3,x*.92,.122,3.2,.125,Wt,0,0,.62*m),a.block(x*.92,f+1.3,0,.125,3.2,.122,Wt,.5*pr,0,.62*m)}a.build(),l.cylinder(0,.1,0,3,.6,pt),l.block(0,1.4,0,3.8,2.44,3.23,bn),l.block(-1.93,1.42,1.44,1.97,2.19,1.9,Wf),l.block(-1.93,2.46,1.44,2.1,.195,2,Bn),l.block(-11.56,2.76,0,45,.28,1.46,Wt),l.block(-11.56,4.37,0,45,.23,.32,Wt);for(let f=0;f<32;f++)l.block(-33.4+1.408*f,3.58,0,.17,2.19,.175,Wt,0,0,f%2?.737:-.737);for(let f of[-1,1]){Qt(l,[f*1.2,3.81,0],[0,9.3,0],.31,bn);for(let x of[-31,-17,9])Qt(l,[0,9.2,0],[x,4.08,.54*f],.078,pt)}for(let f=0;f<4;f++)l.block(9.71-f*.89,1.87,0,.812,2.49,2.26,"#787372");l.glow(0,9.44,0,.447,.53,.447,"#f04425"),l.build();let c=Ae(o,-13,2.7,0),h=Ae(c),d=Ae(c),u=new vt(d),p=new vt(h);for(let f of[-1,1])p.block(.32*f,-.5,0,.064,1,.074,pt);p.build(),u.block(0,0,0,1.12,1,.76,sd);for(let f of[-1,1])for(let x of[-1,1])Qt(u,[0,-.3,0],[f*3,-3,x*1.33],.09,pt);return u.block(0,-3.18,0,6.4,.51,2.97,"#c7c3bb"),u.build(),f=>{s.visible=f>10.9&&f<34.55;let x=Be(f,10.9,16)*(1-Be(f,32.2,34.55));s.scale.y=.001+.999*x,o.rotation.y=(r<0?pr:0)+Ii(f*.415+r)*.71,c.position.x=-13-8*Ii(f*.71+r);let m=Math.max(2.4,Math.min((i-6)*(1-.833*Be(f,16,27))*(.67+.27*Ii(f*1.04+r)),i-4-55*Be(f,15.98,25.6)));h.scale.y=m,d.position.y=-m}}function jf(n,e,t,i,r,s){let a=Ae(n,e,0,t),o=Ae(a,0,.938,0),l=Ae(o,0,.524,.028);kl(l,s,!1),Bl(o,s,!1),a.scale.setScalar(.958+.052*Ii(i*27));let c=[-1,1].map(h=>{let d=Ae(a,h*.109,.96,0),u=Ae(o,h*.211,.415,0),p=Ae(d,0,-.418,0),f=Ae(u,0,-.303,0),x=[0,i%3?Rv:"#394353"];function m(y,_,T,E){let R=new ut(y,r);R.put(ad,0,-T/2,0,_,T,E,x);for(let D of[0,-T])R.ell(0,D,0,_,_,E,x);R.build()}m(d,.182,.418,.191),m(p,.157,.429,.169),m(u,.151,.303,.159),m(f,.127,.258,.133);let v=new ut(p,r),g=new ut(f,r);return v.soft(0,-.449,.061,.159,.133,.295,[3,"#765133"]),v.soft(0,-.511,.061,.161,.037,.302,Ys),v.build(),g.ell(0,-.342,0,.082,.182,.105,[3,"#b88851"]),g.build(),u.rotation.z=h*.094,{leg:d,arm:u,wrist:f,calf:p,s:h}});return h=>{let d=h*.56+i,u=h*5.31+i;a.position.x=e+Ii(d)*1.47,a.position.z=t,a.rotation.y=Gf(dr(d),.21),o.position.y=.938+.013*dr(u*2),l.rotation.y=.245*Ii(d),l.rotation.x=.114+.052*Ii(h),o.rotation.y=.103*dr(u);for(let p of c){let f=dr(d);p.leg.rotation.x=Ii(u)*.319*p.s*f-.067,p.calf.rotation.x=.07+Math.max(0,dr(u)*p.s*f)*.399,p.arm.rotation.x=-p.leg.rotation.x+.045,p.wrist.rotation.x=-.353-.121*Ii(u)*p.s}}}var Ii,dr,pr,Gf,Cv,pt,Ys,rd,Wf,bn,Wt,Bn,sd,Rv,ad,Pv,Be,Dv,cd=Rt(()=>{Wl();Ri();Hl();Vr();zs();({sin:Ii,cos:dr,PI:pr,atan2:Gf,hypot:Cv}=Math),pt="#34404a",Ys="#212733",rd="#b2c1c5",Wf="#355d76",bn="#e49d22",Wt="#ffbb28",Bn="#fff3d9",sd="#eb5b20",Rv="#25384b",ad=new Et(.5,.5,1,16),Pv=n=>Math.min(1,Math.max(0,n)),Be=(n,e,t)=>{let i=Pv((n-e)/(t-e));return i*i*(3-2*i)};Dv="#485058"});function Zf(n,e,t,i,r,s,a){let o=Ae(n,-11,.026,21),l=Ae(n),c=Ae(l),h=Ae(l),d=Vf(o,s,Be,a),u=new ut(o,s),p=Ae(o),f=[.007,.509,.483,.48];nt(p,a.rock,[.007,.509,.483,.48],0,-.003,.25,6,3.9,4,3,"#e9d8bd");let x=[[0,.235,.164,.174],[.174,.164,.134,.076],[.25,.134,.101,.082],[.332,.101,.077,.064],[.396,.077,.058,.052]].map(([z,Z,se,le])=>[new Et(se*.5,Z*.5,le,30),z+.052+le/2]);for(let z=0;z<3;z++){let Z=-1.24-z*.39,se=-.43-z*.35;u.soft(Z,.023,se,.296,.054,.296,[5,"#292929"],z*.14),x.forEach(([le,L],C)=>u.put(le,Z,L,se,1,1,1,C%2?"#fff5e0":"#e04e14")),u.cylinder(Z,.501,se,.053,.005,"#613c29")}for(let z of[-1,1])u.block(.802,.037,z*.13-.86,.09,.076,1.08,[8,"#ae8050"],.32),u.block(.777,.101,z*.13-.89,.099,.063,.87,[8,"#d7ab72"],.32);let m=Ae(o,.712,.012,-.066),v=new ut(m,s);m.rotation.y=-.51,v.soft(0,.026,0,.512,.053,.061,[4,"#e1aa31"]),v.block(0,.026,.031,.474,.026,.002,"#92712c");for(let z of[-1,1])v.soft(.253*z,.026,0,.028,.058,.064,"#222831"),v.block(0,.027+z*.022,.031,.492,.003,.004,"#e6cf91"),v.soft(.168*z,.026,.032,.029,.029,.002,"#35352f"),v.soft(.168*z,.026,.034,.01,.021,.002,"#cedc76");v.soft(0,.026,.031,.074,.039,.006,"#282829"),v.soft(0,.026,.035,.057,.016,.005,"#d2da72"),v.ell(0,.027,.039,.013,.008,.003,"#fffed9"),v.build(),u.soft(-.671,.018,-.179,.053,.039,.331,[8,"#a86836"],.26),u.soft(-.64,.028,-.02,.224,.061,.059,[5,"#646260"],.26);for(let z=0;z<68;z++){let Z=1.75*Xf(z*323),se=.53*Uv(z*63)+.095,le=.006+.009*(1+Xf(z*475));Math.abs(Z)<.41&&se<.269||u.ell(Z,.001,se,le,le*.49,le*.78,z%3?"#a48c6f":"#806749")}u.build();let g=[],y=["#f1e0cf","#fff1e0","#ffe2d3","#ecd9c0","#faf1e9"];for(let z of[-1,1]){let Z=Ae(o);qs(Z,a.rock,z*1.356,.099,.075,1.874,.199,.266,1,"#d7cabe"),g.push({obj:Z,start:4.48,dy:-.21,dx:0})}for(let z=0;z<5;z++)for(let Z=-7;Z<=7-z%2;Z++){if(!z&&!Z)continue;let se=Ae(o),le=(Z+z%2*.5)*.303,L=.251+z*.101;qs(se,a.rock,le,L,.078,.297,.093,.149,0,y[(Z+7+3*z)%5],.0024);let C=new ut(se,s);C.block(le,L-.004,.078,.303,.102,.136,[7,"#c6b29a"]),C.build(),g.push({obj:se,start:4.58+z*.298+Math.abs(le)*.214,dy:.034,dx:le*.052})}let _=new ut(c,s);_.block(0,-10.51,3,111,1.06,56,"#896248");for(let z of[-1,1]){_.block(z*51.41,-5,-1,8.14,10,38,"#a37f5d"),_.block(0,-5,23.5*z+2.01,111,10,10,"#b68e64"),nt(c,a.rock,f,0,.005,z*23.5+2,111,10,12,1,"#e3ceaf");for(let Z=-54;Z<=54;Z+=6)_.block(Z,.51,2+z*28.31,.16,1.02,.16,"#4e5558"),_.block(Z+2.87,.66,2+z*28.31,5.91,.73,.11,"#385164");for(let Z=-47;Z<48;Z+=2)_.block(Z,-5,z*18.52+2,.28,10,.23,"#785944")}_.block(0,-.5,36,111,.58,11,"#3f7277"),nt(c,t,[.27,.863,.586,.119],0,-.174,36,111,11,2,1,"#f1ffff");for(let z=0;z<5;z++){let Z=-42+14*z;_.block(Z,.41,-24.36,5.3,.81,2.1,"#a8a195");for(let se=0;se<3;se++)_.block(Z,1.03,-24.98+.57*se,5.26,.39,.45,"#c7c7ba");for(let se=0;se<3;se++)_.block(Z,1.48,-24.98+.57*se,5.26,.39,.45,"#c7c7ba")}for(let z=-1;z<=1;z++){let Z=33*z;for(let se=-2;se<=2;se++){let le=Z+se*2.7;_.block(le,.129,-17.97,2.53,.207,1.83,[8,"#835937"]);for(let L=0;L<4;L++)_.block(le,.367+.33*L,-17.97,2.5,.319,1.81,[7,"#988e7e"]);for(let L of[-1,1])_.block(le+.76*L,.802,-17.97,.077,1.52,1.86,"#605145")}for(let se of[-26,30.18]){let le=se===-26?-1:1;for(let L=-4;L<=4;L++){_.block(Z+L*3,.701,se,2.961,1.311,.066,L%2?"#3f504e":"#334544"),_.block(Z+L*3,.98,se+.034*le,2.96,.048,.041,"#d6a461");for(let C=-1;C<=1;C++)_.block(Z+L*3+C*.184,.672,se+.056*le,.115,C===0?.58:.426,.049,"#e1c79f")}}}for(let z of[-35,-24,-14,9,23,29,39]){_.block(z,.583,19.373,1.932,1.164,.42,"#e1d7c7");for(let Z=-2;Z<=2;Z++)_.block(z+.33*Z,.543,19.591,.168,1.03,.024,"#bd551d",0,0,-.328)}for(let z=0;z<9;z++){let Z=-45+z*11;_.cylinder(Z,3,-23,.093,6,"#35424a"),_.block(Z,6,-23,1.751,.66,.242,"#364145"),_.block(Z,6,-22.86,1.63,.559,.024,"#fff2cb")}_.build();let T=new ut(h,s);T.block(0,-5.27,2,94.82,10.43,37.22,"#895737"),nt(h,a.rock,f,0,-.046,2,94.9,37.16,10,4,"#eed6bb");for(let z=-43;z<=43;z+=5)for(let Z=-13;Z<=14;Z+=6)T.cylinder(z,.012,Z,1.08,.14,[7,"#c7c0b9"]),T.cylinder(z,.1,Z,.46,.08,"#856955");T.build();let E=Ae(l),R=[[-9.21,21.05,0],[22,-21.5,Math.PI],[-27,-21.6,0],[38.5,-21.06,Math.PI]],D=R.map(([z,Z,se])=>jl(E,z,.03,Z,s,se,a.rock)),A=od(E,!1,s),P=od(E,!0,s),S=Ae(E),U=Array.from({length:10},(z,Z)=>jf(S,[-43,-38,-31,-24,-17,5.1,11,18,24,32][Z],22.714+Z%3*.131,Z,s,a)),G=[ld(l,15,-9,65,1),ld(l,-16,11,61,-1)],B=[],W=[],X=[];function $(z,Z,se,le,L,C,F,k,M,w){let b=Ae(z,Z,se,le),I=new ut(b,s),V="#b9b4a9",j=w?12:4;for(let H=0;H<=j;H++)for(let Y of[-1,0,1]){let ee=(H/j-.5)*(L-1.42);I.block(ee,F*.5,(C/2-.69)*Y,w?.77:.51,F,.61,"#b6aea2")}if(I.block(0,F-.15,0,L,.3,C,V),I.block(0,F/2,-1.47,w?8:5.7,F,5.3,"#9b938a"),!w){I.block(0,F-.26,C*.5,.996*L,.24,.14,"#dc9e52");for(let H of[-1,1]){I.block(0,F-.07,H*(C*.5+.016),L,.12,.19,"#ded6c9"),I.block(H*(L/2-.078),F-.069,0,.182,.13,C,"#e8e1d3"),I.block(0,F-.44,C*.5-.41,L,.29,.41,"#8e8170"),I.block(H*7.61,F*.5,0,.235,F,9.47,[7,"#999186"]);for(let Y=-2;Y<=2;Y++)I.block(Y*5.84,F*.5,H*6.267,.22,F,.21,[7,"#918d88"])}}I.build(),B.push({g:b,when:k,last:M})}let Q=Ae(n);for(let z=0;z<3;z++)$(Q,0,-9.6+z*3.2,0,94.12,35,3.2,12.41+z*1.14,13.63+z*1.14,!0);$(Q,0,0,-2.85,93.65,26.2,4.61,15.85,17.63,!0);for(let z of _t){let Z=Ae(Q,z.x,4.61,z.z);for(let L=0;L<z.levels;L++){let C=17.36+L*.49+.45*Math.abs(2-z.n);$(Z,0,L*Ze,0,24,18,Ze,C,C+.91,!1);let F=Ae(Z,0,(L+.5)*Ze,0);kn(F,r,z.n,0,0,9.06,24,Ze);for(let w of[-1,1])kn(F,r,z.n,12.06*w,0,0,18,Ze,w*qf/2,0,1,w===1?.69:1.04);kn(F,r,z.n,0,0,-9.06,24,Ze,qf,0,1,.62);let k=new vt(F),M=z.n===1?"#704539":"#262932";for(let w of[-1,1]){for(let b=-8;b<=8;b++)k.block(b*1.5,0,w*9.144,b%2?.095:.174,Ze,.245,M);for(let b=-5;b<=5;b++)k.block(12.13*w,0,b*1.5,.257,Ze,b%2?.094:.155,M);k.block(0,-1.47,w*9.086,24,.24,.161,M),k.block(w*12.086,-1.47,0,.163,.24,18,M)}k.build(),W.push({shell:F,when:25.89+L*.366+(z.n-1)*.201})}let se=Ae(Z,0,z.levels*Ze,0),le=new vt(se);Pl(le,0,z.n),le.build(),X.push(se)}let oe=Ae(n);Va(oe,t,-1,i,r);let de=oe.children.slice(-3),ie=oe.children.slice(0,-3);return(z,Z)=>{var ye,Te,_e;let se=Z<.94,le=Be(z,4.38,8.64),L=Be(z,7.23,12.42),C=Be(z,9.01,12.39),F=Be(z,15,27),k=Be(z,29,34),M=Be(z,34.4,36.73);if(o.visible=z<6.56,o.visible){d(z);for(let{obj:ne,start:ve,dx:Se,dy:Ce}of g){let me=Be(z,ve,ve+.254);ne.visible=me>.002,ne.position.set(Se*(1-me)+(1-(Ce>0?.96+.04*me:1))*ne.children[0].position.x,Ce*(1-me),0),ne.scale.setScalar(Ce>0?.96+.04*me:1)}}if(l.visible=z>=6.56&&z<36.74,l.visible){c.visible=z>=6.56,h.position.y=-9.76*C,h.visible=z<16.2;for(let ne=0;ne<D.length;ne++){let ve=D[ne],Se=Be(z,10.48+ne*.13,15.3+ne*.23);ve.root.visible=Se<1,ve.root.position.x=R[ne][0]+(ne===0||ne===2?-56:49)*Se,ve.update(z)}A.root.position.set(Di(36,-57,Be(z,4.9,17.32)),.025,25.39),A.update(z),P.root.position.set(Di(57,-52,Be(z,10.64,23.27)),.025,28.27),P.update(z),A.root.visible=z<17.3,P.root.visible=z>10.9&&z<23.2,S.visible=z>6.36,U.forEach((ne,ve)=>ne(z+ve)),G.forEach(ne=>ne(z))}if(Q.visible=z>12.41&&z<34.56,Q.visible){for(let{g:ne,when:ve,last:Se}of B)ne.visible=z>=ve,ne.scale.y=ja(1e-4,Be(z,ve,Se));for(let{shell:ne,when:ve}of W)ne.visible=z>=ve,ne.scale.y=ja(.001,Be(z,ve,ve+.54)),ne.position.y=((Te=(ye=ne.userData).rest)!=null?Te:ye.rest=ne.position.y)-Ze/2*(1-ne.scale.y);for(let ne=0;ne<3;ne++){let ve=Be(z,32.13+ne*.44,33.42+ne*.44);X[ne].visible=ve>0,X[ne].scale.y=ja(.001,ve)}}if(oe.visible=z>=34.56,oe.visible){de.forEach(ne=>ne.visible=!0);for(let ne of ie)ne.visible=!0,ne.position.y=(_e=ne.userData.baseY)!=null?_e:ne.position.y,ne.userData.baseY=ne.position.y,ne.position.y-=8*(1-M),ne.scale.y=.25+.75*M;c.visible=z<36.4}let w=Be(z,.26,3.49)*(1-Be(z,4.05,5.52)),b=.68-.42*Be(z,0,5.5)+.28*le-.68*Be(z,9,20)+.59*Be(z,19,32.6)-.28*Be(z,34,40),I=.16+.18*w+.178*le+.31*L-.427*Be(z,13.8,20.7)+.27*Be(z,24,32.5)+.16*Be(z,32,34.3)-.293*Be(z,34.9,40);if(z<6.56){let ne=Be(z,4.18,6.56),ve=Be(z,1.04,3.41)*(1-Be(z,4.26,5.93)),Se=Be(z,0,1.37),Ce=ja(.955-.122*Se-.304*ve+1.31*ne,(.61-.065*Se+.16*ve+1.081*ne)/Z),me=.96+.063*Se-.755*ve-.276*ne;return{tx:-11+.018*(1-ve),ty:me,tz:21+Di(-.271,.065,ve),px:se?.506:.616,py:se?.391:.464,span:Ce,pitch:-.059+.058*Se+.318*ve+.163*ne,yaw:.114+.133*Be(z,0,2.78)-.163*Be(z,3.1,4.5)+.208*ne}}let V=Be(z,6.56,9.25),j=Be(z,8.94,12.48),H=Be(z,12,17)*(1-Be(z,20,27)),Y=ja(Nv(Di(Yf(9.54+2.56*V),Yf(80),j))+F*33-19*k+6*M+34*H,Di(12,131,j)/Z),ee=Di(se?.5:.583,.5+Math.min(.109,Math.max(0,Z-1.1)*.178),j),K=Di(se?.392:.454,se?.392:.435,j),ae=Di(-7.21,0,j),ue=Di(3.21,.42,j)+23.17*F+8*k-10*M+27*H+4.4*Be(z,20,26)*(1-Be(z,31,34)),ge=Di(21.3,1.29,j)+4*M;return{tx:ae,ty:ue,tz:ge,px:ee,py:K,span:Y,pitch:Di(.124+.197*V,I,j),yaw:Di(-.345+.693*V,b,j)}}}var Xf,Uv,qf,ja,jy,Nv,Yf,Di,Zs,Hn,hd=Rt(()=>{Ri();Hl();Wl();Vr();ka();cd();zs();({sin:Xf,cos:Uv,PI:qf,max:ja,min:jy,exp:Nv,log:Yf}=Math),Di=(n,e,t)=>n+(e-n)*t,Zs=40,Hn=[[0,"\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u0438\u0440\u043F\u0438\u0447","\u0417\u0430\u043A\u043B\u0430\u0434\u043A\u0430","\u0418\u0441\u0442\u043E\u0440\u0438\u044F Riva Park \u043D\u0430\u0447\u0438\u043D\u0430\u0435\u0442\u0441\u044F \u043D\u0430 \u0431\u0435\u0440\u0435\u0433\u0443 \u0440\u0435\u043A\u0438."],[6.8,"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430","\u041F\u043B\u043E\u0449\u0430\u0434\u043A\u0430","\u041D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0443 \u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B \u0434\u043B\u044F \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u0430."],[12.4,"\u0424\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442","\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435","\u041F\u043E\u0434 \u0437\u0435\u043C\u043B\u0451\u0439 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0442\u0440\u0438 \u0443\u0440\u043E\u0432\u043D\u044F \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430."],[17.6,"\u041A\u0430\u0440\u043A\u0430\u0441","\u041A\u0430\u0440\u043A\u0430\u0441","\u041D\u0430 \u043E\u0431\u0449\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0440\u0430\u0441\u0442\u0443\u0442 12, 16 \u0438 14 \u044D\u0442\u0430\u0436\u0435\u0439."],[26,"\u0424\u0430\u0441\u0430\u0434\u044B","\u0424\u0430\u0441\u0430\u0434\u044B","\u0422\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u0430, \u0442\u0451\u043C\u043D\u044B\u0439 \u043C\u0435\u0442\u0430\u043B\u043B \u0438 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0435 \u0441\u0442\u0435\u043A\u043B\u043E."],[32.6,"\u0421\u043F\u043E\u0440\u0442 \u0438 \u0441\u0430\u0434","\u0411\u043B\u0430\u0433\u043E\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E","\u0422\u0440\u0438 \u043A\u0440\u044B\u0448\u0438 \u0434\u043B\u044F \u0441\u043F\u043E\u0440\u0442\u0430 \u0438 \u0434\u0432\u0435 \u0434\u0435\u0442\u0441\u043A\u0438\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438."],[37.4,"Riva Park","\u041A\u0432\u0430\u0440\u0442\u0430\u043B","\u0422\u0440\u0438 \u0434\u043E\u043C\u0430, 168 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0438 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u044B\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u0432\u0434\u043E\u043B\u044C \u0432\u043E\u0434\u044B."]]});function Xl(n){var E;if(n.renderer.isWebGLRenderer||typeof document.createElement!="function")return;let e=document.createElement("video");if(!((E=e.canPlayType)!=null&&E.call(e,'video/mp4; codecs="avc1.4D4028"')))return;let t=n.el.clientWidth<n.el.clientHeight,i=t?"tall":"land";e.className="siteMovie "+i,e.muted=!0,e.defaultMuted=!0,e.playsInline=!0,e.preload="auto",e.disablePictureInPicture=!0,e.setAttribute("muted",""),e.setAttribute("playsinline",""),e.setAttribute("aria-label","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park \u0432 3D");let r="riva-"+i+".mp4?v=10",s=!0,a,o=n.time,l,c,h=!1,d=!1,u,p=()=>{clearTimeout(a),a=setTimeout(g,4800)},f=()=>{if(!(!s||h||n.inspecting)){if(d&&!e.seeking){if(Math.abs(e.currentTime-o)>.32)return l?g():_();d=!1}d||(clearTimeout(a),clearTimeout(u),n.renderer.domElement.hidden=!0,e.hidden=!1,n.draw())}},x=()=>{if(!s||n.paused||document.hidden||h)return;let R=e.play();R==null||R.catch(D=>{s&&D.name!=="AbortError"&&g()})};function m(){document.hidden?(clearTimeout(a),e.pause()):n.paused||(e.readyState<2&&p(),x())}document.addEventListener("visibilitychange",m);function v(){document.removeEventListener("visibilitychange",m),s=!1,clearTimeout(a),clearTimeout(u),c==null||c.abort(),e.onended=e.onerror=e.onloadedmetadata=e.onloadeddata=e.onwaiting=e.onplaying=e.onseeked=null,e.pause(),e.removeAttribute("src"),e.load(),e.remove(),l&&URL.revokeObjectURL(l),n.renderer.domElement.hidden=!1}function g(){s&&(v(),n.clip=null,n.reference=0,n.draw())}function y(){!s||!d||!n.layout||n.inspecting||(n.layout(1),n.renderer.render(n.world,n.camera,!1),e.hidden=!0,n.renderer.domElement.hidden=!1)}async function _(){if(!(h||!s)){h=d=!0,e.pause(),p(),clearTimeout(u),u=setTimeout(y,160);try{c=new AbortController;let R=await fetch(r,{signal:c.signal,cache:"force-cache"});if(!R.ok)throw Error("Film unavailable");let D=await R.blob();if(!s)return;l=URL.createObjectURL(D.slice(0,D.size,"video/mp4")),e.src=l,e.load()}catch{g()}}}function T(R,D){if(o=R,n.events.frame(R),D&&e.pause(),h){clearTimeout(u),u=setTimeout(y,100);return}if(e.readyState>0&&Math.abs(e.currentTime-R)>.045){d=!0;let A=e.seekable;if(!l&&A&&(!A.length||R>A.end(A.length-1)+.01)||(e.currentTime=R,!l&&!e.seeking&&Math.abs(e.currentTime-R)>.32))return _();p()}D||x(),e.readyState<2&&p()}return e.onloadedmetadata=()=>{h&&!l||(h=!1,d=!1,T(o,n.paused))},e.onplaying=f,e.onwaiting=()=>{document.hidden||p()},e.onseeked=f,e.onloadeddata=f,e.onerror=g,e.onended=()=>{s&&!n.paused&&n.events.finish()},e.poster="mason-"+i+".webp?v=10",e.src=r,n.renderer.domElement.hidden=!0,n.el.append(e),document.hidden||(p(),x()),{destroy:v,seek:T,portrait:t,inspect(R){R&&(e.pause(),clearTimeout(a),clearTimeout(u)),e.hidden=R,n.renderer.domElement.hidden=!R},frame(){s&&(!h&&!d&&!e.seeking&&e.readyState>=2&&(n.time=e.currentTime,n.events.frame(n.time)),!n.paused&&!e.ended&&n.draw())}}}var Qf=Rt(()=>{});function sm(n,e){var c;let t=n.attributes.position.array,i=(c=n.index)==null?void 0:c.array,r=et,s=0,a=et,o=0;for(let h=0,d=0;h<t.length;h+=3,d++){let u=t[h],p=t[h+1],f=t[h+2],x=fr[d]=(e[0]*u+e[4]*p+e[8]*f+e[12]+1)*et*.5,m=mr[d]=(e[1]*u+e[5]*p+e[9]*f+e[13]+1)*et*.5;ql[d]=e[2]*u+e[6]*p+e[10]*f+e[14],r=$s(r,x),s=gr(s,x),a=$s(a,m),o=gr(o,m)}if(r>=et||s<0||a>=et||o<0||o-a<.4||s-r<.4)return;let l=i?i.length:t.length/3;for(let h=0;h<l;h+=3){let d=i?i[h]:h,u=i?i[h+1]:h+1,p=i?i[h+2]:h+2,f=fr[d],x=mr[d],m=fr[u]-f,v=mr[u]-x,g=fr[p]-f,y=mr[p]-x,_=m*y-v*g;if(_<.06)continue;let T=gr(0,rm($s(f,fr[u],fr[p]))),E=$s(et-1,nm(gr(f,fr[u],fr[p]))),R=gr(0,rm($s(x,mr[u],mr[p]))),D=$s(et-1,nm(gr(x,mr[u],mr[p]))),A=y/_,P=-v/_,S=ql[d],U=ql[u]-S,G=ql[p]-S;for(let B=R;B<=D;B++){let W=((T-f)*y-(B-x)*g)/_,X=((B-x)*m-(T-f)*v)/_;for(let $=B*et+T,Q=B*et+E;$<=Q;$++,W+=A,X+=P)if(W>=0&&X>=0&&W+X<=1){let oe=S+W*U+X*G;oe<vr[$]&&(vr[$]=oe)}}}}function Vv(n,e,t){let{tx:i,ty:r,tz:s}=e.userData.look;Ui.left=Ui.bottom=-t,Ui.right=Ui.top=t,Ui.near=.01,Ui.far=4*t,Ui.position.set(i+1.31*t,r+(e.userData.focus===1?.64:1.26)*t,s+(e.userData.focus===1?1.14:.57)*t),Ui.lookAt(i,r,s),Ui.updateProjectionMatrix(),Ui.updateMatrixWorld(!0),Yl.multiplyMatrices(Ui.projectionMatrix,Ui.matrixWorldInverse),vr.fill(1/0),n.traverseVisible(a=>{if(!a.isMesh||!a.castShadow||a.material.transparent)return;let o=a.geometry;if(a.isInstancedMesh)for(let l=0;l<a.count;l++){a.getMatrixAt(l,tm),im.multiplyMatrices(a.matrixWorld,tm);let c=em.multiplyMatrices(Yl,im).elements,h=o;if(o.attributes.position.count>90){let d=(Ks(c[0])+Ks(c[4])+Ks(c[8])+Ks(c[1])+Ks(c[5])+Ks(c[9]))*et;if(d<1)continue;d<35&&o.type==="RoundedBoxGeometry"?h=Bv:d<40&&o.type==="CylinderGeometry"&&(h=Hv)}sm(h,c)}else sm(o,em.multiplyMatrices(Yl,a.matrixWorld).elements)})}function am(n,e,t,i){let{w:r,h:s,pixels:a,depth:o}=t,{focus:l,look:c}=e.userData;if(!c)return;let h=t.exporting?1920:t.moving?920:1450;et!==h&&(et=h,vr=new Float32Array(et*et));let d=l===1?gr(.69,c.span*.78):l===2?gr(12,c.span*1.14):86;Vv(n,e,d);let u=zv.multiplyMatrices(Yl,kv.copy(i).invert()).elements,p=2/r,f=2/s,x=u[0]*p*et*.5,m=u[1]*p*et*.5,v=u[2]*p,g=u[8]*et*.5,y=u[9]*et*.5,_=u[10],T=2.18/et,E=449.95*s/c.span,R=l===1?3:2,D=R*r;for(let A=0,P=0;A<s;A++){let S=1-A*f,U=(1-u[0]+u[4]*S+u[12])*et*.5,G=(1-u[1]+u[5]*S+u[13])*et*.5,B=-u[2]+u[6]*S+u[14]-T;for(let W=0;W<r;W++,P++,U+=x,G+=m,B+=v){let X=a[P];if(!X)continue;let $=o[P],Q=U+$*g,oe=G+$*y,de=B+$*_,ie=0;if(Q>0&&Q<et-1&&oe>0&&oe<et-1){let C=Q|0,F=oe|0,k=C+et*F,M=Q-C,w=oe-F;ie=((vr[k]<de?1-M:0)+(vr[k+1]<de?M:0))*(1-w)+((vr[k+et]<de?1-M:0)+(vr[k+et+1]<de?M:0))*w}let z=0;if(W>=R&&W<r-R&&A>=R&&A<s-R){let C=($-o[P-R])*E,F=($-o[P+R])*E,k=($-o[P-D])*E,M=($-o[P+D])*E;C>2&&C<45&&C+F>2&&(z+=.057),F>2&&F<45&&F+C>2&&(z+=.057),M>2&&M<45&&M+k>2&&(z+=.057),k>2&&k<45&&k+M>2&&(z+=.057)}let Z=1-z,se=(X&255)*(Z*.998-ie*(l===1?.17:.37)),le=(X>>8&255)*(Z*.98-ie*(l===1?.145:.32)),L=(X>>16&255)*(Z*.957-ie*(l===1?.105:.26));a[P]=4278190080|se+1|le+2<<8|L+6<<16}}}var Yl,zv,kv,em,tm,im,Ui,fr,mr,ql,Ks,$s,gr,nm,rm,Bv,Hv,vr,et,om=Rt(()=>{Ri();Yl=new Re,zv=new Re,kv=new Re,em=new Re,tm=new Re,im=new Re,Ui=new ar,fr=new Float32Array(64e3),mr=new Float32Array(64e3),ql=new Float32Array(64e3),{abs:Ks,min:$s,max:gr,floor:nm,ceil:rm}=Math,Bv=new gt,Hv=new Et(.5,.5,1,7),et=0});function dm(n,e){if(!n||e<=0||n.w<8||n.h<8)return n;if(!n.low){let t=n.w>>1,i=n.h>>1,r=new Uint32Array(t*i),s=n.p;for(let a=0;a<i;a++)for(let o=0;o<t;o++){let l=2*(o+a*n.w);r[a*t+o]=ic(ic(s[l],s[l+1]),ic(s[l+n.w],s[l+n.w+1]))}n.low={w:t,h:i,p:r}}return dm(n.low,e-1)}function jr(n){let e=n==null?void 0:n.image;if(!e||!e.width||!e.height)return;if(Zl.has(e))return Zl.get(e);if(n.isDataTexture){let a={w:e.width,h:e.height,p:new Uint32Array(e.data.buffer)};return Zl.set(e,a),a}let t=document.createElement("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e,0,0);let r=i.getImageData(0,0,t.width,t.height).data,s={w:t.width,h:t.height,p:new Uint32Array(r.buffer)};return Zl.set(e,s),s}function qv(n,e){let t=(.045-n[2])/(e[2]-n[2]);return n.map((i,r)=>i+(e[r]-i)*t)}function Yv(n,e,t){let i=e|0,r=t|0,s=e-i,a=t-r,o=i+r*n.w,l=n.p[o],c=n.p[o+1],h=n.p[o+n.w],d=n.p[o+n.w+1],u=(l&255)+((c&255)-(l&255))*s,p=(h&255)+((d&255)-(h&255))*s;return u+(p-u)*a}function gd(n,e,t){return(n&16711935)*(256-t)+(e&16711935)*t>>>8&16711935|(n&65280)*(256-t)+(e&65280)*t>>>8&65280}function vd(n,e,t){let i=e|0,r=t|0,s=(e-i)*256|0,a=(t-r)*256|0,o=i+r*n.w,l=gd(n.p[o],n.p[o+1],s),c=gd(n.p[o+n.w],n.p[o+n.w+1],s);return gd(l,c,a)}function Zv(n,e,t){let{w:i,h:r,pixels:s,depth:a}=t,o=e.isOrthographicCamera,l=n.material.uniforms,c=jr(l.lightMapRiva.value),h=jr(l.finishMap.value),d=jr(l.fabricMap.value),u=jr(l.artMap.value),p=jr(l.landscapeMap.value),f=n.geometry.attributes,x=f.position.array,m=f.uv.array,v=f.atlas.array,g=f.kind.array,y=f.tint.array,_=um.multiplyMatrices(e.matrixWorldInverse,n.matrixWorld).elements,T=e.projectionMatrix.elements[0]*i/2,E=e.projectionMatrix.elements[5]*r/2,R=(1+e.projectionMatrix.elements[12])*i*.5,D=(1-e.projectionMatrix.elements[13])*r*.5,A=e.matrixWorld.elements,P=Array.from({length:4},()=>new Float64Array(7)),S=-R/T,U=(i-R)/T,G=-(r-D)/E,B=D/E;for(let W=0;W<x.length/3;W+=4){let X=P,$=0,Q=15;for(let F=W;F<W+4;F++){let k=x[F*3],M=x[F*3+1],w=x[F*3+2],b=_[0]*k+_[4]*M+_[8]*w+_[12],I=_[1]*k+_[5]*M+_[9]*w+_[13],V=-(_[2]*k+_[6]*M+_[10]*w+_[14]);V>.045&&$++;let j=o?1:V;Q&=(b<S*j?1:0)|(b>U*j?2:0)|(I<G*j?4:0)|(I>B*j?8:0);let H=X[F-W];H[0]=b,H[1]=I,H[2]=V,H[3]=m[2*F],H[4]=m[2*F+1],H[5]=v[2*F],H[6]=v[2*F+1]}if(!$||Q)continue;if($<4){let F=[];for(let k=0;k<4;k++){let M=X[k],w=X[(k+1)%4];M[2]>.045&&F.push(M),M[2]>.045!=w[2]>.045&&F.push(qv(M,w))}X=F}for(let F of X){let k=o?1:1/F[2];F[0]=R+F[0]*T*k,F[1]=D-F[1]*E*k,F[2]=o?F[2]:-k,F[3]*=k,F[4]*=k,F[5]*=k,F[6]*=k}let oe=g[W],de=oe>=14?oe-14:oe>=10?oe-10:oe-1,ie=de%2,z=de>>1,Z=oe>=10&&oe<14,se=oe>=14?u:Z?d:h,le=y[W*3],L=y[W*3+1],C=y[W*3+2];for(let F=2;F<X.length;F++){let k=X[0],M=X[F-1],w=X[F],b=k[0],I=k[1],V=M[0]-b,j=M[1]-I,H=w[0]-b,Y=w[1]-I,ee=V*Y-H*j;if(Math.abs(ee)<.01)continue;let K=Math.max(0,Math.ceil(Math.min(b,M[0],w[0]))),ae=Math.min(i-1,Math.floor(Math.max(b,M[0],w[0]))),ue=Math.max(0,Math.ceil(Math.min(I,M[1],w[1]))),ge=Math.min(r-1,Math.floor(Math.max(I,M[1],w[1])));if(K>ae||ue>ge)continue;let ye=Y/ee,Te=-j/ee;for(let _e=ue;_e<=ge;_e++){let ne=((K-b)*Y-(_e-I)*H)/ee,ve=((_e-I)*V-(K-b)*j)/ee;for(let Se=K,Ce=_e*i+K;Se<=ae;Se++,ne+=ye,ve+=Te,Ce++){let me=1-ne-ve;if(ne<-1e-5||ve<-1e-5||me<-1e-5)continue;let Ne=me*k[2]+ne*M[2]+ve*w[2];if(Ne>=a[Ce])continue;if(a[Ce]=Ne,oe===6){if(!p){s[Ce]=4293581510;continue}let Vi=(Se-R)/T,Gi=(D-_e)/E,ti=A[0]*Vi+A[4]*Gi-A[8],Wi=A[1]*Vi+A[5]*Gi-A[9],ji=A[2]*Vi+A[6]*Gi-A[10],mo=Math.max(.007,Math.min(.993,.5-Math.atan2(ti,Math.max(ji,1e-4))*.302+l.offsetRiva.value)),go=Math.max(.007,Math.min(.993,l.horizon.value-Math.atan2(Wi,Math.sqrt(ti*ti+ji*ji))*.617)),Xi=vd(p,p.w*mo-.5,p.h*(go+l.park.value)*.5-.5);s[Ce]=Xr((Xi&255)*.91+22,(Xi>>8&255)*.91+22,(Xi>>16&255)*.91+20);continue}if(oe===5){s[Ce]=Xr(le*255,L*255,C*255);continue}let Xe=o?1:-1/Ne,kt=.9,Bt=.84,xt=.78;if(c){let Vi=(me*k[5]+ne*M[5]+ve*w[5])*Xe*c.w-.5,Gi=(me*k[6]+ne*M[6]+ve*w[6])*Xe*c.h-.5,ti=c.p[Math.round(Gi)*c.w+Math.round(Vi)],Wi=Yv(c,Vi,Gi);kt=Wi/128,Bt=Math.max(0,Wi+(ti>>8&255)-(ti&255))/128,xt=Math.max(0,Wi+(ti>>16&255)-(ti&255))/128}let Ht=255,ui=255,q=255;if((oe>=1&&oe<=4||oe>=10)&&se){let Vi=(me*k[3]+ne*M[3]+ve*w[3])*Xe,Gi=(me*k[4]+ne*M[4]+ve*w[4])*Xe,ti=(ie+.009+.982*(1-Math.abs(Vi%2-1)))*.5,Wi=(z+.009+.982*(1-Math.abs(Gi%2-1)))*.5,ji=t.moving?se.p[Math.floor(Wi*se.h)*se.w+Math.floor(ti*se.w)]:vd(se,se.w*ti-.5,se.h*Wi-.5);Ht=ji&255,ui=ji>>8&255,q=ji>>16&255,Z&&(Ht*=1.11,ui*=1.14,q*=1.2)}let qt=Ht*le*kt,wi=ui*L*Bt,rt=q*C*xt;qt>223&&(qt=223+(qt-223)/(1+(qt-223)*.026)),wi>223&&(wi=223+(wi-223)/(1+(wi-223)*.026)),rt>223&&(rt=223+(rt-223)/(1+(rt-223)*.026));let rs=oe===7?(Se*331^_e*77)%12-5:0;s[Ce]=Xr(Math.max(0,qt+rs),Math.max(0,wi+rs),Math.max(0,rt+rs))}}}}}var Zl,Gv,Wv,jv,lm,pd,um,cm,fd,Za,Xv,wn,Jl,Kl,$l,Ql,ec,md,hm,tc,Xr,ic,nc,pm=Rt(()=>{om();Ri();Zl=new WeakMap,Gv=new gt,Wv=new Et(.5,.5,1,10),jv=new rn(.5,9,6),lm=new Re,pd=new Re,um=new Re,cm=new Re,fd=new ze,Za=new Oe,Xv=new O(-.69,1.35,.82).normalize(),wn=new O,Jl=new Float32Array(64e3),Kl=new Float32Array(64e3),$l=new Float32Array(64e3),Ql=new Float32Array(64e3),ec=new Float32Array(64e3),md=new O(1.31,1.26,.57).normalize(),hm=new O,tc=new O;Xr=(n,e,t)=>4278190080|Math.min(255,n)|Math.min(255,e)<<8|Math.min(255,t)<<16,ic=(n,e)=>4278190080|(n&16711422)+(e&16711422)>>1,nc=class{constructor(e){this.domElement=e,this.ctx=e.getContext("2d"),this.ratio=1}setPixelRatio(e){this.ratio=e}setSize(e,t){this.width=e,this.height=t,this.domElement.style.width=e+"px",this.domElement.style.height=t+"px"}render(e,t,i=!1){this.moving=i,this.movie=!!t.userData.movie||!i&&!!t.userData.detailed,this.movie&&(md.set(1.31,t.userData.focus===1?.64:1.26,t.userData.focus===1?1.14:.57).normalize(),tc.setFromMatrixColumn(t.matrixWorld,2),hm.copy(tc).add(md).normalize());let r=this.movie?i?1280:2850:t.isPerspectiveCamera?i?860:2112:i?1120:2100,s=this.exporting?1:Math.min(this.ratio,r/Math.max(this.width,this.height)),a=Math.round(this.width*s),o=Math.round(this.height*s);(a!==this.w||o!==this.h)&&(this.domElement.width=this.w=a,this.domElement.height=this.h=o,this.im=this.ctx.createImageData(a,o),this.pixels=new Uint32Array(this.im.data.buffer),this.depth=new Float32Array(a*o)),this.pixels.fill(0),this.depth.fill(1/0),pd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),e.updateMatrixWorld(!0);let l;e.traverseVisible(c=>{if(c.isMesh){if(c.userData.inside){Zv(c,t,this);return}if(c.userData.panorama){this.panorama(jr(c.material.map),t);return}if(c.material.transparent){l=c;return}if(c.isInstancedMesh){let h=c.geometry;!c.userData.detail&&h.type==="CylinderGeometry"&&(h=Wv),!c.userData.detail&&h.type==="SphereGeometry"&&(h=jv),!c.userData.detail&&(h.type==="RoundedBoxGeometry"||h.attributes.position.count>200)&&(h=Gv);for(let d=0;d<c.count;d++)c.getMatrixAt(d,lm),c.getColorAt(d,Za),cm.multiplyMatrices(c.matrixWorld,lm),this.mesh(h,cm,Za,c.material)}else this.mesh(c.geometry,c.matrixWorld,c.material.color,c.material)}}),l&&this.mesh(l.geometry,l.matrixWorld,l.material.color,l.material),this.movie&&am(e,t,this,pd),this.ctx.putImageData(this.im,0,0)}mesh(e,t,i,r){var U,G;let s=e.attributes.position.array,a=e.attributes.normal.array,o=(U=e.index)==null?void 0:U.array,l=this.w,c=this.h,h=this.pixels,d=this.depth,u=um.multiplyMatrices(pd,t).elements;if(this.movie&&s.length>120){e.boundingBox||e.computeBoundingBox();let{min:B,max:W}=e.boundingBox,X=W.x+B.x,$=W.y+B.y,Q=W.z+B.z,oe=W.x-B.x,de=W.y-B.y,ie=W.z-B.z,z=Math.abs(u[0])*oe+Math.abs(u[4])*de+Math.abs(u[8])*ie,Z=Math.abs(u[1])*oe+Math.abs(u[5])*de+Math.abs(u[9])*ie;if(Math.abs(u[0]*X+u[4]*$+u[8]*Q+2*u[12])>2+z||Math.abs(u[1]*X+u[5]*$+u[9]*Q+2*u[13])>2+Z||this.moving&&z*l<3&&Z*c<3)return}let p=r.transparent,f=jr(r.map),x=(G=e.attributes.uv)==null?void 0:G.array;fd.getNormalMatrix(t);let m=255*Ye.fromWorkingColorSpace(Za.copy(i),bt).r,v=255*Za.g,g=255*Za.b,y=this.movie&&!r.transparent,_=r.userData.finish,T=y&&!r.isMeshBasicMaterial,E=_===4||_===2||_===5||_===-2,R=l,D=0,A=c,P=0;for(let B=0,W=0;B<s.length;B+=3,W++){let X=s[B],$=s[B+1],Q=s[B+2],oe=(u[0]*X+u[4]*$+u[8]*Q+u[12]+1)*l*.5,de=(1-u[1]*X-u[5]*$-u[9]*Q-u[13])*c*.5;if(Jl[W]=oe,Kl[W]=de,$l[W]=u[2]*X+u[6]*$+u[10]*Q+u[14],T){wn.fromArray(a,B).applyNormalMatrix(fd),r.side===ri&&wn.dot(tc)<0&&wn.negate();let ie=Math.max(0,wn.dot(md)),z=Math.max(0,wn.dot(hm)),Z=1-Math.max(0,wn.dot(tc));Ql[W]=_===11?.983+.046*wn.y+.198*ie+.054*Z*Z:.626+.166*wn.y+.504*ie+.081*Z*Z;let se=z*z,le=se*se,L=le*le;ec[W]=_===11?L*L*3:E?L*L*L*68+Z*Z*16:L*8}oe<R&&(R=oe),oe>D&&(D=oe),de<A&&(A=de),de>P&&(P=de)}if(R>=l||D<0||A>=c||P<0)return;let S=o?o.length:s.length/3;for(let B=0;B<S;B+=3){let W=o?o[B]:B,X=o?o[B+1]:B+1,$=o?o[B+2]:B+2,Q=Jl[W],oe=Kl[W],de=Jl[X],ie=Kl[X],z=Jl[$],Z=Kl[$],se=de-Q,le=ie-oe,L=z-Q,C=Z-oe,F=se*C-le*L;if(Math.abs(F)<.017||y&&F>0&&r.side!==ri)continue;let k=Math.max(0,Math.ceil(Math.min(Q,de,z))),M=Math.min(l-1,Math.floor(Math.max(Q,de,z))),w=Math.max(0,Math.ceil(Math.min(oe,ie,Z))),b=Math.min(c-1,Math.floor(Math.max(oe,ie,Z))),I=r.isMeshBasicMaterial?1:.69+.36*Math.max(0,wn.fromArray(a,W*3).applyNormalMatrix(fd).dot(Xv))+.085*wn.y,V=Xr(I*m,I*v,I*g*.97),j=f;if(f&&y){let ve=x[X*2]-x[W*2],Se=x[X*2+1]-x[W*2+1],Ce=x[$*2]-x[W*2],me=x[$*2+1]-x[W*2+1],Ne=Math.abs((ve*me-Se*Ce)/F)*f.w*f.h;Ne>2.7&&(j=dm(f,Math.min(6,Math.round(.5*Math.log2(Ne)))))}let H=T?Ql[W]:1,Y=Ql[X]-H,ee=Ql[$]-H,K=ec[W],ae=ec[X]-K,ue=ec[$]-K,ge=C/F,ye=-le/F,Te=$l[W],_e=$l[X]-Te,ne=$l[$]-Te;for(let ve=w;ve<=b;ve++){let Se=((k-Q)*C-(ve-oe)*L)/F,Ce=((ve-oe)*se-(k-Q)*le)/F,me=ve*l+k;for(let Ne=k;Ne<=M;Ne++,Se+=ge,Ce+=ye,me++){if(Se<-1e-5||Ce<-1e-5||Se+Ce>1.00001)continue;let Xe=Te+Se*_e+Ce*ne;if(!(Xe>=d[me])){if(y){let kt=T?H+Y*Se+ee*Ce:1,Bt=T?K+ae*Se+ue*Ce:0;if(j){let xt=(x[W*2]*(1-Se-Ce)+x[X*2]*Se+x[$*2]*Ce)*j.w,Ht=(1-x[W*2+1]*(1-Se-Ce)-x[X*2+1]*Se-x[$*2+1]*Ce)*j.h,ui=Math.min(j.w-2,Math.max(0,xt)),q=Math.min(j.h-2,Math.max(0,Ht)),qt=vd(j,ui,q),wi=kt/255;h[me]=Xr((qt&255)*m*wi+Bt,(qt>>8&255)*v*wi+Bt,(qt>>16&255)*g*wi+Bt)}else h[me]=Xr(kt*m+Bt,kt*v+Bt,kt*g+Bt)}else if(f){let kt=(x[W*2]*(1-Se-Ce)+x[X*2]*Se+x[$*2]*Ce)*f.w,Bt=(1-x[W*2+1]*(1-Se-Ce)-x[X*2+1]*Se-x[$*2+1]*Ce)*f.h,xt=f.p[Math.min(f.h-1,Math.max(0,Math.floor(Bt)))*f.w+Math.min(f.w-1,Math.max(0,Math.floor(kt)))];h[me]=Xr((xt&255)*m/255,(xt>>8&255)*v/255,(xt>>16&255)*g/255)}else if(p)if(F<0)h[me]=ic(V,h[me]);else continue;else h[me]=V;d[me]=Xe}}}}}panorama(e,t){if(!e)return;let i=this.pixels,r=this.w,s=this.h,a=2*Math.tan(t.fov*Math.PI/360)/s,o=t.matrixWorld.elements;for(let l=0;l<s;l++){let c=(s/2-l)*a,h=o[4]*c-o[8]-r/2*a*o[0],d=o[5]*c-o[9]-r/2*a*o[1],u=o[6]*c-o[10]-r/2*a*o[2];for(let p=0,f=l*r;p<r;p++,f++,h+=o[0]*a,d+=o[1]*a,u+=o[2]*a){let x=Math.floor((.5+Math.atan2(h,-u)/(2*Math.PI))*e.w)%e.w,m=Math.min(e.h-1,Math.floor((.5-Math.atan2(d,Math.sqrt(h*h+u*u))/Math.PI)*e.h));i[f]=e.p[m*e.w+x]}}}}});function Kv(n){let e=39;for(;;e-=2){let t=0,i=0,r=0;for(let a of n){let o=l=>Math.max(1,Math.ceil(l*e*a.res-1e-5));a.w=o(Math.max(rc(a.p[0],a.p[1]),rc(a.p[3],a.p[2]))),a.h=o(Math.max(rc(a.p[0],a.p[3]),rc(a.p[1],a.p[2])))}let s=n.slice().sort((a,o)=>o.h-a.h||o.w-a.w);for(let a of s)t+a.w+2>1536&&(i+=r,t=r=0),a.x=t+1,a.y=i+1,t+=a.w+2,r=Math.max(r,a.h+2);if(i+r<=1536)break}}function fm(n){let e=[],t=[],i=[],r=[],s=n.w,a=n.d,o=n.rooms===1?3.25:3.75,l=n.rooms===3?2:1,c=o*l,h=(c+s)/2,d=s-c,u="#eeeae2",p="#ede5d3",f="#292523",x="walnut",m="stone",v="#bf9354",g="#1e1c1b",y="#fffcf6",_="marble",T="glow",E={walnut:[1,"#eeeae8"],oak:[2,"#e4dace"],stone:[3,"#f1ece6"],marble:[4,"#fffdf9"],glow:[5,"#fff0c1"],light:[5,"#fff9e6"],rug:[7,"#c7b499"],linen:[7,p],taupe:[7,"#a58468"],metal:[8,v],mirror:[9,"#929894"]},R="hall";function D(M,w,b=1){let[I,V]=E[w]||[0,w],j=parseInt(V.slice(1),16);e.push({p:M,kind:I,mat:w,zone:R,color:[j>>16,j>>8&255,j&255],res:I===5?0:b})}function A(M,w,b,I,V,j,H,Y=1,ee=0){let K=(ae,ue,ge)=>[M+I*ae*.5*Ni(ee)+j*ge*.5*At(ee),w+V*ue*.5,b+j*ge*.5*Ni(ee)-I*ae*.5*At(ee)];for(let ae of[-1,1])D([K(-ae,-1,ae),K(ae,-1,ae),K(ae,1,ae),K(-ae,1,ae)],H,Y),D([K(ae,-1,ae),K(ae,-1,-ae),K(ae,1,-ae),K(ae,1,ae)],H,Y),D([K(-1,ae,ae),K(1,ae,ae),K(1,ae,-ae),K(-1,ae,-ae)],H,Y)}function P(M,w,b,I){r.push([M-b*.5,w-I*.5,M+b*.5,w+I*.5])}function S(M,w,b,I,V,j,H,Y=1){A(M,w,b,I,V,j,H,Y),w+V*.5>.19&&w-V*.5<1.73&&P(M,b,I,j)}function U(M,w,b,I,V=.2){i.push([M,w,b,I,V])}function G(M,w,b,I,V=18,j=1,H=0,Y=.4){let ee=ae=>Math.sign(ae)*Math.abs(ae)**j,K=(ae,ue)=>{let[ge,ye,Te=ye,_e=0]=ae,ne=qr*2*ue/V,ve=ye*ee(Ni(ne)),Se=Te*ee(At(ne))+_e;return[M+ve*Ni(H)+Se*At(H),ge,w+Se*Ni(H)-ve*At(H)]};for(let ae=0;ae<V;ae++)for(let ue=1;ue<b.length;ue++){let ge=b[ue-1],ye=b[ue];D([K(ge,ae+1),K(ge,ae),K(ye,ae),K(ye,ae+1)],I,Y)}}function B(M,w,b,I,V,j,H=18,Y=.35){G(M,b,[[w-V/2,0],[w-V/2,I],[w+V/2,I],[w+V/2,0]],j,H,1,0,Y)}function W(M,w,b,I,V,j,H,Y=.08,ee=0,K=0){let ae=I/2,ue=j/2,ge=w-V/2,ye=w+V/2;Y=Math.min(Y,ue*.75,ae*.75,V*.44);let Te=[[ge,0,0,-K]];for(let _e=0;_e<4;_e++){let ne=_e*qr/6;Te.push([ge+Y*(1-Ni(ne)),ae-Y+Y*At(ne),ue-Y+Y*At(ne),-K])}for(let _e=3;_e>=0;_e--){let ne=_e*qr/6;Te.push([ye-Y*(1-Ni(ne)),ae-Y+Y*At(ne),ue-Y+Y*At(ne),K])}Te.push([ye+.008,0,0,K]),G(M,b,Te,H,24,.46,ee,.47)}function X(M,w,b,I,V){G(M,b,[[w,.1*I],[w+.11*I,.14*I],[w+.23*I,.112*I],[w+.32*I,.05*I],[w+.37*I,.05*I],[w+.37*I,.035*I],[w+.33*I,.035*I]],V)}function $(M,w,b,I=0){G(M,w,[[I,.17*b],[I+.44*b,.245*b],[I+.47*b,.223*b],[I+.445*b,.19*b],[I+.445*b,0]],m,22);for(let V=0;V<22;V++){let j=V*2.39996,H=(.17+.28*Math.abs(At(V*5.2)))*b,Y=(.79+.86*(V/22))*b,ee=.1+.19*(V%3)/2,K=(ue,ge=0,ye=0)=>{let Te=H*(ue*1.14-.09+.055*At(ue*3.4)),_e=.047*b*At(j*6+ue*3)*ue;return[M+Te*Ni(j)+At(j)*(ge+_e),I+.448*b+(1-(1-ue)**1.37)*(Y-.448*b)-b*ee*ue**6+ye,w+Te*At(j)-Ni(j)*(ge+_e)]},ae=["#5f7834","#869048","#57713b","#657f47"][V%4];D([K(0,-.004),K(0,.004),K(.55,.006),K(.55,-.006)],"#5c6e2d",.13);for(let ue of[-1,1]){let ge=ye=>{let Te=.42+.58*ye/7,_e=Math.sin(ye*qr/7);return[K(Te,0,.022*b*_e),K(Te,ue*b*_e**.77*(.041+.01*(V%3)),.008*At(V+Te*4)*_e*b)]};for(let ye=0;ye<7;ye++){let[Te,_e]=ge(ye),[ne,ve]=ge(ye+1);D([Te,_e,ve,ne],ue===1?ae:"#537034",.22)}}}}let Q=(M,w,b,I,V,j,H=-.095)=>t.push({name:M,icon:w,x:b,z:I,yaw:Math.atan2(V-b,I-j),pitch:H}),oe=d<5;Q("\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F","Sofa",h-(oe?.32:.59),3.07,h+.08,6.45,-.17),Q("\u041A\u0443\u0445\u043D\u044F","CookingPot",s-1.6,3.8,s-1.62,.33,-.148);for(let M=0;M<l;M++)Q(M?"\u0414\u0435\u0442\u0441\u043A\u0430\u044F":"\u0421\u043F\u0430\u043B\u044C\u043D\u044F",M?"House":"BedDouble",M*o+o-.76,6.74,M*o+o*.44,3.2,-.12);Q("\u0412\u0430\u043D\u043D\u0430\u044F","Bath",2.3,1.08,.2,1.4,-.075),Q("\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F","DoorOpen",s-3.18,1.06,2.4,1.55,-.06);let de=3.2;D([[0,0,a],[s,0,a],[s,0,0],[0,0,0]],"oak",1.45),D([[0,de,0],[s,de,0],[s,de,a],[0,de,a]],"#fffdfa"),D([[0,0,0],[s,0,0],[s,de,0],[0,de,0]],u),D([[0,0,a],[0,0,0],[0,de,0],[0,de,a]],u),D([[s,0,0],[s,0,a],[s,de,a],[s,de,0]],u);let ie=s-3.19;A(ie,1.38,.021,1.14,2.76,.04,f),A(ie,1.36,.052,1.1,2.72,.026,x),A(ie+.41,1.05,.1,.045,.58,.07,"metal",.26);for(let[M,w]of[[2.74,ie-.66],[ie+.66,s]])if(w-M>.54&&M<ie){let b=w-M,I=Math.ceil(b/.62);S((M+w)/2,1.53,.331,b,3.06,.62,f,.24);for(let V=0;V<I;V++){let j=M+(V+.5)*b/I;A(j,1.54,.663,b/I-.01,3.03,.04,V%4===0?"mirror":x,.75),A(j+.15,1.27,.7,.014,1.22,.045,"metal",.25)}A((M+w)/2,3.07,.59,b,.012,.045,T),U((M+w)/2,3.08,.74,.3,.5)}for(let M of[-1,1]){let w=M>0?s-.022:.022;A(w,.056,a/2,.044,.112,a,u,.6),A(w,.13,a/2,.026,.012,a,f,.21)}A(s*.5,.11,a-.045,s,.22,.11,g),A(s*.5,3.09,a-.051,s,.23,.15,g);let z=[0,...Array.from({length:l},(M,w)=>(w+1)*o),s];for(let M=1;M<z.length;M++){let w=z[M-1],b=z[M],I=b-w,V=Math.max(2,Math.round(I/1.53));for(let j=0;j<=V;j++){let H=w+j*I/V;A(H,1.6,a-.052,.075,3.2,.149,g,.52),A(H,1.6,a-.131,.051,3.2,.018,"#524233",.39)}A(w+I/2,.027,a-.27,I,.054,.21,"#5d4e44",.4);for(let j=0;j<I*16;j++)A(w+.02+j*.062,.059,a-.27,.02,.02,.179,"#9b8c7c",.06);A(w+I/2,3.105,a-.23,I,.19,.46,u),A(w+I/2,3.005,a-.39,I,.008,.03,T);for(let j of[-1,1]){let H=j<0?w+.08:b-.08;for(let Y=0;Y<27;Y++){let ee=(K,ae)=>[H-j*K*.023*(1+.085*(1-ae/3)),ae,a-.27+.109*At(K*.87)];D([ee(Y,.023),ee(Y+1,.023),ee(Y+1,3.032),ee(Y,3.032)],"linen",.55)}}}R="kitchen";let Z=s-1.42;S(Z,.46,.39,2.8,.9,.76,x);for(let M=0;M<5;M++)for(let w=0;w<2;w++)A(s-2.53+M*.56,.27+w*.404,.79,.55,.39,.043,x,.71);A(Z,.94,.421,2.83,.1,.84,_),A(Z,1.46,.092,2.84,.96,.16,_);for(let M=0;M<5;M++)A(s-2.53+M*.56,2.51,.272,.551,1.38,.5,x);A(Z,1.821,.435,2.71,.016,.045,T);for(let M of[-.89,0,.89])U(Z+M,1.73,.42,.29,.26);A(Z-.62,.998,.449,.66,.014,.457,f),A(Z+.51,.998,.449,.77,.013,.44,g);for(let M of[-1,1])for(let w of[-1,1])B(Z+.51+M*.18,1.008,.449+w*.096,.083,.01,"#565552",14),B(Z+.51+M*.18,1.015,.449+w*.096,.076,.01,g,14);B(Z-.66,1.17,.23,.016,.38,"metal"),A(Z-.66,1.35,.344,.032,.036,.26,"metal"),B(Z-.66,1.316,.46,.016,.085,"metal"),S(s-.387,1.585,1.45,.76,3.17,1.34,f,.4);for(let M=0;M<2;M++){let w=1.115+M*.666;A(s-.79,1.6,w,.055,3.085,.652,x),M===1&&(A(s-.822,1.183,w,.031,.66,.6,g,.4),A(s-.84,1.145,w,.032,.452,.49,"#3b3b38",.39),A(s-.89,1.39,w,.073,.028,.54,"metal",.31))}let se=s-(oe?1.38:1.75),le=oe?1.51:2.08;S(se,.49,2.38,le-.19,.94,.76,x);for(let M=-1;M<=1;M+=2)A(se+M*(le-.105)/2,.51,2.38,.102,1,.97,_);A(se,1.024,2.38,le,.1,.985,_,1.08);for(let M of[-1,1]){let w=se+M*le*.264;B(w,2.73,2.38,.008,.956,g,8),G(w,2.38,[[2.1,.171],[2.12,.177],[2.24,.099],[2.26,.04],[2.29,.032]],"metal",22),B(w,2.1,2.38,.166,.012,"light"),U(w,2.04,2.38,.29,.25)}X(se+.37,1.076,2.41,.84,"#84634d"),B(se-.18,1.095,2.46,.182,.04,x),R="bath";let L=2.63;S(L,1.6,.256,.139,3.2,.51,m),S(L,1.6,2.068,.139,3.2,1.041,m),A(L,2.98,1.025,.139,.44,1.055,m),A(1.29,.021,1.27,2.57,.042,2.53,m);for(let M=0;M<3;M++)A(.014,1.6,.43+M*.844,.028,3.2,.839,m),A(.43+M*.844,1.6,.018,.839,3.2,.036,m);A(1.29,1.6,2.484,2.57,3.2,.032,_),S(.61,.65,2.14,1.09,.49,.59,x),A(.61,.92,2.14,1.14,.095,.64,_),W(.61,1.015,2.12,.77,.135,.411,y,.055),A(.61,1.09,2.123,.526,.005,.264,"#d4cfc5"),B(.61,1.116,2.38,.014,.31,"metal"),A(.61,1.264,2.3,.034,.035,.18,"metal"),A(.61,1.994,2.436,1.04,1.44,.044,T),A(.61,1.994,2.401,.981,1.38,.029,"mirror"),U(.64,2.23,2.24,.95,.5),S(.6,.089,.72,1.14,.111,1.306,_),A(.5,1.454,.073,.027,2.27,.066,"metal"),A(.5,2.58,.35,.035,.04,.68,"metal"),B(.5,2.549,.67,.242,.043,"metal",26),A(.51,1.08,.177,.34,.049,.097,"metal");for(let M of[.058,1.36])A(1.181,1.4,M,.026,2.74,.026,"metal");A(1.181,2.76,.71,.026,.026,1.35,"metal"),A(1.181,.16,.71,.026,.026,1.35,"metal"),S(1.9,.27,.39,.44,.47,.51,y),W(1.9,.49,.524,.489,.108,.697,y,.052),A(1.9,1.07,.053,.29,.16,.03,"metal"),U(1.16,2.93,1.25,2.12,.48),R="bed";for(let M=0;M<l;M++){let w=M*o,b=w+o*.44,I=2.59,V=M?"#b7b7a5":"taupe";S(w+(o-1.05)/2,1.6,I,o-1.05,3.2,.158,u),S(w+o,1.6,5.195,.145,3.2,5.22,u),A(w+o-.536,2.964,I,1.072,.472,.158,u),A(w+o-.533,2.72,I,.913,.05,.226,x);for(let H of[o-1.05,o-.098])A(w+H,1.359,I,.055,2.721,.219,x);for(let H=0;H<4;H++)A(w+.333+H*(o-1.04)/4,1.586,I+.11,(o-1.04)/4-.01,3.172,.081,x);A(b,1.111,2.842,2.16,1.65,.18,V);for(let H=0;H<5;H++)A(b-.933+H*.469,3.081,2.948,.464,.16,.159,u);A(b,3.004,2.982,2.368,.026,.022,T),A(b,.013,4.813,2.7,.026,3.64,"rug",1.13);let j=M?1.44:1.834;P(b,4.11,j,2.37),W(b,.249,4.11,j,.42,2.305,"taupe",.13),W(b,.535,4.096,j,.246,2.232,"linen",.12),W(b,.611,4.48,j+.13,.275,1.68,"linen",.135),W(b,.737,4.89,j+.14,.077,.59,V,.03);for(let H of[-1,1]){W(b+H*.43,.757,3.335,.78,.28,.54,"linen",.13,H*.08),W(b+H*.32,.824,3.62,.54,.371,.181,V,.08,H*.13,.09);let Y=b+H*(j/2+.299);B(Y,.318,3.18,.221,.564,x,21),B(Y,.61,3.18,.242,.03,m,21),B(Y,2.255,3.173,.009,1.993,f,7),B(Y,1.229,3.173,.104,.176,"metal"),B(Y,1.113,3.173,.091,.092,"light"),U(Y,1.045,3.17,.32,.128),U(Y,2.88,3.067,.36,.33)}S(w+.34,1.6,5.76,.53,3.2,2.42,x,.62);for(let H=0;H<4;H++)A(w+.631,1.6,4.859+H*.601,.034,3.15,.59,H===2?"mirror":x),A(w+.668,1.36,5.07+H*.601,.033,1.24,.022,"metal");$(w+.894,7.199,.825),U(w+o*.56,2.9,5.095,1.56,.86)}R="lounge";let C=5.56;for(let M=0;M<15;M++){let w=3.151+M*.063;A(c+.134,1.585,w,.107,3.17,.048,x,.37)}A(c+.118,1.57,5.548,.085,3.11,2.961,m),A(c+.206,2.826,5.48,.06,.025,2.7,"metal"),A(c+.224,2.806,5.48,.05,.013,2.63,T);for(let M of[4.67,5.46,6.26])U(c+.361,2.694,M,.26,.226);A(h,.014,C+.01,d-1.625,.028,3.27,"rug",1.24);let F=c+.946;P(F,C,1.157,2.67),W(F,.249,C,1.126,.396,2.736,"linen",.127),W(F-.476,.56,C,.318,.751,2.807,"linen",.145);for(let M=0;M<3;M++)W(F+.079,.436,C+(M-1)*.86,.94,.265,.846,"linen",.117);for(let M of[-1,1])W(F,.5,C+M*1.334,1.162,.597,.219,"linen",.092),W(F-.17,.78,C+M*.898,.527,.555,.244,M>0?"taupe":"#a0927d",.114,qr/2+M*.235,.063);let k=h+.079;P(k,C,1.18,1.153),R="table",G(k,C,[[.035,.407],[.063,.437],[.289,.37],[.329,.584],[.441,.603],[.469,.561],[.469,0]],m,34,1,0,.79),R="lounge",A(k+.176,.497,C+.096,.284,.053,.394,x,.49,-.164),A(k+.176,.542,C+.096,.252,.038,.34,"#f0e2d0",.49,.082),X(k-.187,.467,C-.174,.91,f),B(k-.108,.525,C+.263,.078,.115,v);for(let M=0;M<6;M++)A(s-.139,1.59,3.356+M*.657,.226,3.18,.649,x);A(s-.293,1.575,5.37,.093,3.13,2.611,_,1.35),A(s-.384,1.572,5.41,.097,1.042,1.855,g),A(s-.437,1.572,5.41,.015,.985,1.79,"#282727"),S(s-.461,.406,5.394,.46,.34,3.353,x),A(s-.461,.596,5.394,.533,.065,3.386,m);for(let M=0;M<6;M++)A(s-.71,.404,4.008+M*.555,.04,.332,.548,x,.45);A(s-.558,.231,5.394,.041,.018,3.32,T);for(let M=0;M<5;M++){let w=.61+.503*M;A(s-.428,w,3.711,.358,.051,.618,x),A(s-.516,w-.033,3.71,.036,.02,.56,T),U(s-.54,w-.109,3.71,.072,.11),M%2===1&&X(s-.449,w+.026,3.72,.89,m)}for(let M of[4.26,5.41,6.48])U(s-.694,.184,M,.127,.35),U(s-.69,2.932,M,.53,.42);$(s-.936,6.995,1.27),P(s-.934,6.99,.613,.613),R="lamp";for(let M=0;M<3;M++){let w=qr*.667*M;B(h+.447*Ni(w),2.856,C+.447*At(w),.006,.723,f,7)}for(let M=0;M<51;M++){let w=2*qr*M/51,b=.701;A(h+b*At(w),2.495,C+b*Ni(w),.091,.056,.031,"metal",0,w),A(h+b*At(w),2.466,C+b*Ni(w),.089,.015,.029,"light",0,w)}R="ceiling",U(h,2.37,C,1.29,.68);for(let M=0;M<2;M++){let w=M?s-.85:c+.957;A(w,3.187,4.572,.048,.025,4.824,f,.35);for(let b=0;b<5;b++){let I=2.812+b*.969;B(w,3.138,I,.043,.089,g,8,.09),B(w,3.092,I,.034,.012,"light",8)}}for(let M=3.33;M<=s-3.107;M+=1.55)B(M,3.181,1.41,.079,.034,f,12),B(M,3.152,1.41,.06,.023,"light",12),U(M,2.945,1.41,.97,.35);return U(Z,2.937,1.236,1.261,.52),U(h,2.936,3.509,.86,.75),Kv(e),{faces:e,lights:i,blocks:r,stops:t,W:s,D:a,X:c,B:o,count:l}}var qr,Ni,At,Jv,rc,mm=Rt(()=>{qr=Math.PI,Ni=Math.cos,At=Math.sin,Jv=(n,e)=>n.map((t,i)=>t-e[i]),rc=(n,e)=>Math.hypot(...Jv(n,e))});function $v(n){return xd.has(n.w)||xd.set(n.w,fm(n)),xd.get(n.w)}function i2(n,e){let[t,i,r]=n.p[0],s=n.zone==="lounge",a=n.zone==="bed";return n.zone==="bath"&&n.mat==="stone"&&n.p.every(o=>o[2]<.05)&&e.trim%2?[4,ai(e.door)]:n.zone==="bath"&&n.mat==="walnut"?[13,ai(e.accent)]:n.zone==="kitchen"&&n.mat==="#84634d"?[13,ai(e.deep)]:n.zone==="lounge"&&n.mat==="#292523"?[13,ai(e.deep)]:n.mat==="linen"?[s?10:11,ai(s?e.sofa:a?"#fffaf6":e.tintCurtain)]:n.mat==="taupe"||n.mat==="#b7b7a5"||n.mat==="#a0927d"?[11,ai(n.mat==="taupe"?e.accent:e.deep)]:n.mat==="rug"?[12,ai(e.rug)]:n.mat==="#eeeae2"?[13,ai(e.plaster)]:n.mat==="walnut"?n.zone==="kitchen"&&e.trim%3===2&&i>1.55?[13,ai(e.wallPanel)]:(a&&r<2.77||s&&r<4.2)&&e.trim%3===1?[13,ai(e.wallPanel)]:[1,ai(e.door)]:n.mat==="metal"||n.mat==="#bf9354"?[8,ai(e.metal)]:n.kind===5?[5,ai(e.light)]:n.mat==="stone"&&n.zone==="table"&&e.trim%2?[4,n.color]:n.mat==="stone"&&s&&i>1.2&&e.trim===2?[4,n.color]:[n.kind,n.color]}function n2(n,e,t){let{X:i,W:r,B:s,count:a}=n;function o(c,h,d,u,p,f,x){if(!c)return;let m=Math.abs(c.p[0][0]-c.p[1][0])<.001?2:0;function v(g,y,_,T,E){let R=h-g*.5,D=d-y*.5,A=[0,1,2,3].map(U=>m?[i+_,D+ac[U]*y,R+sc[U]*g]:[R+sc[U]*g,D+ac[U]*y,_]),P=(U,G,B,W,X)=>G+.5+(U-B)*(W-1)/X,S=A.map(U=>[P(U[m],c.x,c.p[0][m],c.w,c.p[1][m]-c.p[0][m]),P(U[1],c.y,c.p[0][1],c.h,c.p[3][1]-c.p[0][1])]);t.push({kind:T,color:ai(E),p:A,atlas:S,decor:!0})}v(u+.07,p+.07,x,0,"#342b24"),v(u+.048,p+.048,x+.005,8,e.metal),v(u,p,x+.012,14+f,"#ffffff")}let l=n.faces.find(c=>c.zone==="lounge"&&c.mat==="stone"&&c.p.every(h=>Math.abs(h[0]-i-.1605)<.001)&&c.h>5);o(l,5.55,1.9,1.37,1.37,e.art,.174);for(let c=0;c<a;c++){let h=n.faces.find(d=>d.zone==="bed"&&d.mat==="#eeeae2"&&d.p.every(u=>Math.abs(u[2]-2.669)<.001)&&d.w>10&&d.p[0][0]>=c*s-.01&&d.p[0][0]<c*s+.01);o(h,c*s+s*.44,2.405,.78,.78,(e.art+1+c)%4,2.806)}}function r2(n,e,t){var x;let i=[],r=[],s=[],a=[],o=[],l=[],c=[],h=new O,d=new O,u=new O,p=n.faces.slice();e||n2(n,t,p),e||p.push({p:[[-.2,-.4,8.06],[n.W+.2,-.4,8.06],[n.W+.2,3.8,8.06],[-.2,3.8,8.06]],x:1,y:1,w:1,h:1,kind:6,color:[255,255,255]});for(let m of p){let v=m.p;if(e&&Math.min(...v.map(D=>D[1]))>1.72)continue;d.fromArray(v[2]).sub(u.fromArray(v[0])).cross(h.fromArray(v[3]).sub(u.fromArray(v[1]))).normalize();let g=Math.abs(d.y)>.68,y=Math.abs(d.x)>.68,_=i.length/3,[T,E]=i2(m,t),R=(n.W+n.X)/2;for(let D=0;D<4;D++){let[A,P,S]=v[D];if(m.zone==="lamp"){let $=A-R,Q=S-5.56,oe=t.trim,de=Math.atan2($,Q),ie=oe===3?1/Math.pow(Math.pow(Math.cos(de),8)+Math.pow(Math.sin(de),8),.125):1;A=R+$*ie*[1,1.42,.82,1,.95,1.23,.85][oe],S=5.56+Q*ie*[1,.68,1.26,.94,.95,.94,1.11][oe],P+=Math.min(1,(3.22-P)/.66)*[0,0,.24*$,0,.15*Math.sin(3*de),.175*Math.sin(2*de),.31*Q][oe]}if(m.zone==="table"){let $=A-R-.079,Q=S-5.56,oe=t.trim%3,de=oe===2?Math.hypot($,Q)/Math.max(1e-4,Math.pow($**6+Q**6,1/6)):1;A=R+.079+$*(oe===1?.83:1)*de,S=5.56+Q*(oe===1?1.18:1)*de}i.push(A,e?Math.min(1.72,P):P,S),l.push(d.x,d.y,d.z);let U=y?S:A,G=g?S:3.2-P,B=[1,1.62,2.65,2.25,2.1,1,1,1,1,1,.43,.32,.82,1.15][T]||1,W=T===1?3.2:B;m.decor?r.push(sc[D],1-ac[D]):T===2&&t.trim%2?r.push(G/B,U/W):r.push(U/B+t.phase,G/W);let X=((x=m.atlas)==null?void 0:x[D])||[m.x+.5+sc[D]*(m.w-1),m.y+.5+ac[D]*(m.h-1)];s.push(X[0]/1536,X[1]/1536),a.push(T),o.push(...E.map($=>$/255))}for(let D of t2)c.push(_+D)}let f=new Qe;for(let[m,v,g]of[["position",i,3],["normal",l,3],["uv",r,2],["atlas",s,2],["tint",o,3],["kind",a,1]])f.setAttribute(m,new Pe(v,g));return f.setIndex(c),f}function xm(n,e,t,i=!1){let r={...e.design||Dl(e.num),phase:(e.num||1)*.317%1};r.tintCurtain=r.trim%2?"#e4d7c5":"#fffefa";let s=$v(e),a={finishMap:t(r.map),fabricMap:t("cloth"),artMap:t("artworks"),landscapeMap:t("outlook"),lightMapRiva:t("light"+(e.i===2?0:e.i))},o={};for(let[y,_]of Object.entries(a))_.colorSpace=hn,_.generateMipmaps=y!=="lightMapRiva",_.minFilter=_.generateMipmaps?Ei:Kt,_.anisotropy=_.generateMipmaps?4:1,o[y]={value:_};let l={hasFabric:"fabricMap",hasArt:"artMap",hasLandscape:"landscapeMap",hasSurface:"finishMap",hasLight:"lightMapRiva"};for(let y in l)o[y]={value:0};o.park={value:e.i>=2?1:0},o.horizon={value:.519+(e.f-7)*.01},o.offsetRiva={value:(e.i<2?.132:.061)+(e.b-2)*.034};let c=new Ai({uniforms:o,side:ri,vertexShader:Qv,fragmentShader:e2}),h=new lt(r2(s,i,r),c);h.userData.local=!0,h.userData.inside=!0,h.onBeforeRender=()=>{var y;for(let _ in l)o[_].value=(y=a[l[_]].image)!=null&&y.width?1:0},i&&h.position.set(-e.w*.5,0,-e.d*.5),n.add(h);let d=(s.X+s.W)/2,u=(s.W-s.X)/6.65,[p,f]=[[-1.42,-.8],[.98,-.21],[-.7,.73],[.7,-.91]][r.index],x=d+p*u,m=3.14+.04*(r.trim%3),v=Math.atan2((f-p)*u+(r.tone-2.5)*.11,m-5.94),g=s.stops.slice();return g[0]={...g[0],x,z:m,yaw:v,pitch:-.132},e.rooms===3&&(g[3]={...g[3],x:s.B+1.1,yaw:.22,pitch:-.18}),{...s,stops:g}}function Qs(n,e,t,i=.168){return e>i&&t>i&&e<n.W-i&&t<n.D-i-.12&&!n.blocks.some(([r,s,a,o])=>e>r-i&&e<a+i&&t>s-i&&t<o+i)}function yd(n,e,t){let i=Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)*28);for(let r=1;r<=i;r++)if(!Qs(n,vm(e.x,t.x,r/i),vm(e.z,t.z,r/i)))return!1;return!0}function ym(n,e,t){if(yd(n,e,t))return[t];let i=9,r=Math.ceil(n.W*i),s=Math.ceil(n.D*i),a=new Int32Array(r*s);a.fill(-1);let o=Math.round(e.z*i)*r+Math.round(e.x*i);a[o]=o;let l=[o],c=h=>({x:h%r/i,z:Math.floor(h/r)/i});for(let h=0;h<l.length;h++){let d=l[h],u=c(d);if(Math.hypot(u.x-t.x,u.z-t.z)<.18&&yd(n,u,t)){let p=[t],f=d;for(;f!==o;)p.push(c(f)),f=a[f];let x=e,m=[];for(;p.length;){let v=p.findIndex(g=>yd(n,x,g));if(v<0)return[];x=p[v],m.push(x),p.length=v}return m}for(let p of[1,-1,r,-r]){let f=d+p;if(a[f]!==-1)continue;let x=c(f);Qs(n,x.x,x.z,.175)&&(a[f]=d,l.push(f))}}return[]}var xd,Qv,e2,t2,sc,ac,ai,vm,_m=Rt(()=>{Ri();mm();Ul();xd=new Map;Qv=`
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
  }`,e2=`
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
  }`,t2=[0,1,2,0,2,3],sc=[0,1,1,0],ac=[0,0,1,1],ai=n=>[1,3,5].map(e=>parseInt(n.slice(e,e+2),16));vm=(n,e,t)=>n+(e-n)*t});var Tm={};i0(Tm,{Stage:()=>wd});function bd(n,e,t=!1){var s;let i=t?"linear-"+n:n;if(Md.has(i)){let a=Md.get(i);return(s=a.image)!=null&&s.complete||a.userData.listeners.push(e),a}let r=new _l().load("./"+n+".webp",a=>{for(let o of a.userData.listeners)o();a.userData.listeners.length=0});return r.colorSpace=t?hn:bt,r.anisotropy=t?1:8,r.userData.listeners=[e],Md.set(i,r),r}function wm(n){n.traverse(e=>{e.isInstancedMesh&&e.dispose(),e.userData.disposeTexture&&e.material.map.dispose(),e.userData.local&&(e.geometry.dispose(),e.material.dispose())}),n.removeFromParent()}function Sm(n,e){n.traverse(t=>{var s;if(!t.userData.local||!((s=t.material)!=null&&s.map)||t.castShadow||!t.material.isMeshBasicMaterial)return;let i=t.material;if(t.rotation.x>-.1||t.position.y<-.12&&i.map!==e)return;let r=new mn({map:i.map,color:i.color,roughness:.96,side:ri});i.map===e&&(r.bumpMap=e,r.bumpScale=.003),t.material=r,t.receiveShadow=!0,i.dispose()})}function s2(n,e,t){if(e===1){nt(n,t,[.516,.514,.473,.468],0,.437,0,21.94,14.38,1,1,"#abb8aa");return}let i=512,r=new Uint8Array(i*i*4),s=e+12;for(let l=0;l<i*i;l++){s=Math.imul(s,1664525)+1013904223>>>0;let c=242+(s>>>28)-(l%128===0?8:0);for(let h=0;h<3;h++)r[l*4+h]=Math.min(255,c);r[l*4+3]=255}let a=new Fr(r,i,i);a.colorSpace=bt,a.generateMipmaps=!0,a.minFilter=Ei,a.magFilter=Kt,a.needsUpdate=!0;let o=(l,c,h,d,u)=>{nt(n,a,[0,0,1,1],l,c,0,h,d,2,2,u),n.children.at(-1).userData.disposeTexture=!0};if(e===2){o(0,.422,21.94,14.38,"#ca704b");for(let l of[-1,1])o(7.9*l,.441,4.32,4.26,"#43626c")}else o(0,.424,21.94,14.38,"#5699a7"),o(0,.444,18,9,"#eb976b")}var li,oi,Ja,p_,Mm,_d,xi,Vn,bm,oc,Md,wd,Em=Rt(()=>{Wl();cd();Qf();hd();Vr();Ri();ka();Vr();pm();_m();li=(n,e,t)=>Math.max(e,Math.min(t,n)),oi=(n,e,t)=>n+(e-n)*t,Ja=O,p_=new Re,Mm=new Ja,_d=new Ja,xi=(n,e,t)=>li((n-e)/(t-e),0,1),Vn=n=>n*n*(3-2*n),bm=n=>1-(1-n)**3,oc=new pe,Md=new Map;wd=class{constructor(e,t){this.el=e,this.events=t;let i=document.createElement("canvas");i.ariaLabel="\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043B\u0430\u0432\u0438\u0448\u0438 \u0441\u043E \u0441\u0442\u0440\u0435\u043B\u043A\u0430\u043C\u0438 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.",i.tabIndex=0;try{let s=i.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"});if(!s)throw Error();let a=new cl({canvas:i,context:s,alpha:!0,antialias:!0});a.shadowMap.enabled=!0,a.shadowMap.type=rf,this.renderer=a}catch{this.renderer=new nc(document.createElement("canvas"))}let r=this.renderer.domElement;r.tabIndex=0,r.setAttribute("aria-label",i.ariaLabel),this.el.replaceChildren(r),this.world=new hl,this.ortho=new ar(-1,1,1,-1,.1,900),this.eye=new Jt(73,1,.05,1100),this.key=new Da("#fff0d6",2.24),this.key.castShadow=!0,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.normalBias=.018,this.key.shadow.bias=-15e-5,this.key.shadow.radius=3,this.fill=new Da("#ffe3bc",.85),this.fill.position.set(1,.5,-1),this.hemi=new bl("#fffdf3","#ecc4a9",1.68),this.world.add(this.hemi,this.key,this.key.target,this.fill),this.ray=new wl,this.pointers=new Map,this.keys=new Set,this.path=[],this.reduced=matchMedia("(prefers-reduced-motion: reduce)").matches,this.tick=this.tick.bind(this),this.bind()}hide(){var e;(e=this.clip)==null||e.destroy(),this.clip=null,this.el.classList.remove("preparingFilm"),this.deferClip=!1,this.film=null,this.time=0,this.paused=!1,this.inspecting=!1,this.waitImages=null,this.shown=!1,this.pointers.clear(),this.drag=null,this.stopWalk(),this.flat=null,this.lastFrame=0,this.el.classList.remove("dragging"),cancelAnimationFrame(this.raf),this.raf=0,this.el.style.opacity="",this.root&&(wm(this.root),this.root=null)}show(e){var D,A;let t=this.mode,i=null;if(this.shown&&!this.reduced&&t==="tower"&&e.view==="floor"&&this.model){let P=e.f-1,S=this.model.levels.filter((U,G)=>G!==P);for(let U of S)U.removeFromParent(),U.userData.dy=U.position.y-P*Ze;i={rows:S,pitch:this.pitch,yaw:this.yaw,y:this.model.h*.5-P*Ze,span:this.ortho.top-this.ortho.bottom}}this.hide(),this.shown=!0,this.opts=e,this.slice=i;let{view:r,b:s,place:a,f:o,home:l,anchor:c,play:h,room:d,phase:u,deck:p,zone:f}=e,m=t===r&&(r==="build"||r==="estate"&&a===1&&this.lastPlace===1)?[this.aimYaw,this.aimPitch,this.mag]:null;this.lastPlace=a,this.closed=!1,this.cover=0,this.pieces=[],this.mode=r,this.select=0,this.hits=[],this.items=[],this.anchor=c,this.root=Ae(this.world),this.model=null,this.duration=0,this.camera=this.ortho,this.ortho.userData.movie=r==="film";let v=()=>this.draw();this.el.style.cursor="grab",this.renderer.domElement.setAttribute("aria-label","\u0418\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430.");let g=P=>bd(P,v),y=r==="build"||r==="estate"&&a===0?{atlas:g("siteatlas"),builder:P=>new ut(P,g("workshop")),park:(P,S,U,G)=>jl(P,S,U,G,g("workshop"),0,g("mortar"))}:null,_=["estate","build","film"].includes(r)?g("riva"):null,T=["estate","tower","build","sports","film"].includes(r)?g("windows"):null,E=["estate","tower","floor","build","film"].includes(r)?g("material"):null;if(this.eye.near=.045,this.renderer.shadowMap&&(this.renderer.shadowMap.enabled=!0),r==="film"){let P=g("siteatlas"),S=g("workshop"),U={skin:g("portraiture"),cloth:g("workwear"),rock:g("mortar")},G=[P,S,...Object.values(U)];this.waitImages=G,this.loadedBy=performance.now()+6500;let B;this.film=(W,X)=>(B||(B=Zf(this.root,P,_,E,T,S,U),this.renderer.isWebGLRenderer&&Sm(this.root,P)),B(W,X)),this.light(88,0,15,0),this.key.intensity=2.81,this.hemi.intensity=1.58,this.hemi.color.set(14477823),this.hemi.groundColor.set(13015925),this.fill.intensity=.59,this.time=e.time||0,this.paused=!1,this.reference=0,this.maxTime=Zs,this.quality=1,this.smoothing=0,this.refresh=17,this.changed=0,this.el.style.cursor="auto",this.renderer.domElement.setAttribute("aria-label","\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park \u0432 3D"),this.deferClip=!!e.inspect,this.deferClip||(this.clip=Xl(this)),this.clip||this.el.classList.add("preparingFilm")}else if(r==="sports"){let P=Ae(this.root,0,-Ze*2,0);Ha(P,{levels:2,n:e.court},T,!1),s2(this.root,e.court,g("siteatlas")),this.light(22,0,0,0),this.duration=760}else if(r==="build")this.pieces=Of(this.root,u,_,E,T,y),this.light(88,0,13,1),this.duration=1050;else if(r==="estate"){if(Va(this.root,_,a,E,T,p,y),a===1&&(this.aimX=this.shift=Hs[f-1]||0,this.nearZone=this.targetZone=f?1:0,Hs.forEach((P,S)=>this.hit(S+1,P,1,0,31,3,44))),a===-1){for(let P of _t)this.hit(P.n,P.x,4.6+P.levels*Ze*.5,P.z,24,P.levels*Ze,18);this.hit(4,26,2,20,19,5,11),this.hit(5,47,1.7,17,8,3.8,11)}this.light(70,0,14,2),this.duration=820}else if(r==="tower"){this.model=Uf(this.root,s,T,E);let P=this.model.h;for(let S=0;S<this.model.levels.length;S++)this.hit(S+1,0,(S+.5)*Ze,0,24,Ze,18.3);this.light(36,0,P/2,0),h&&(this.duration=3400)}else if(r==="floor"){if(i)for(let P of i.rows)this.root.add(P);this.items=Df(this.root,s,o,E,g),or.forEach((P,S)=>this.hit(S+1,P.x,.59,P.z,P.w,1.64,P.d)),this.light(19,0,0,0),this.duration=i?1120:520}else if(r==="home"||r==="walk"){let P=r==="walk";this.flat=xm(this.root,l,S=>bd(S,v,!0),!P),this.stop=P?d:0,P&&(this.camera=this.eye,(A=(D=this.events).rooms)==null||A.call(D,this.flat.stops)),this.duration=P?380:720}else if(r==="tour"){this.camera=this.eye;let P=bd(d?"bed":"living",v),S=new rn(500,64,40);S.scale(-1,1,1),S.rotateY(-Math.PI/2);let U=new lt(S,new nn({map:P}));U.userData.local=!0,U.userData.panorama=!0,this.root.add(U),this.duration=520}this.ortho.userData.detailed=["sports","build"].includes(r)||r==="estate"&&a!==1,this.ortho.userData.detailed&&this.renderer.isWebGLRenderer&&Sm(this.root,y==null?void 0:y.atlas),this.root.traverse(P=>{P.isMesh&&(P.frustumCulled=!1)});let R=new lt(new gt(1,1,1),new nn({color:"#ffd798",transparent:!0,opacity:.43,depthWrite:!1,side:ri}));R.userData.local=!0,R.visible=!1,R.renderOrder=10,this.root.add(R),this.hilite=R,this.started=performance.now(),this.reset(!1),m&&(this.yaw=this.aimYaw=m[0],this.pitch=this.aimPitch=m[1],this.mag=this.aimZoom=m[2],r==="estate"&&(this.duration=340)),this.resize(),r==="film"&&e.inspect&&this.inspectFilm(!0),this.reduced&&(this.duration=0)}hit(e,t,i,r,s,a,o){let l=new Ja(t,i,r),c=new Ja(s,a,o);this.hits.push({n:e,center:l,size:c,box:new mi().setFromCenterAndSize(l,c)})}light(e,t,i,r){this.hemi.color.set(16776691),this.hemi.groundColor.set(15516841),this.fill.intensity=.85,this.key.target.position.set(t,i,r),this.key.position.set(t-e*.69,i+e*1.35,r+e*.82);let s=this.key.shadow.camera;Object.assign(s,{left:-e,right:e,top:e,bottom:-e,near:.1,far:e*4}),s.updateProjectionMatrix(),this.key.shadow.normalBias=e*.0016,this.key.shadow.needsUpdate=!0,this.hemi.intensity=this.mode==="tower"?2.05:1.75,this.key.intensity=this.mode==="tower"?1.91:2.05}resize(){if(!this.shown)return;this.w=this.el.clientWidth||innerWidth,this.h=this.el.clientHeight||innerHeight,this.clip&&this.clip.portrait!==this.w<this.h&&(this.clip.destroy(),this.clip=Xl(this),this.clip&&(this.clip.seek(this.time,this.paused),this.clip.inspect(this.inspecting))),this.aspect=this.w/this.h,this.mobile=this.w<=760&&!(this.aspect>1&&this.h<=540);let e=Math.min(window.devicePixelRatio||1,2,2880/Math.max(this.w,this.h));this.baseRatio=e,this.renderer.setPixelRatio(this.baseRatio),this.renderer.setSize(this.w,this.h),this.draw()}reset(e=!0){if(!this.shown)return;if(this.mode==="walk")return this.goRoom(this.stop,e);let t={film:[0,0],sports:[.34,.83],build:[.36,.51],estate:[[.32,.37],[-.35,.49],[.14,1.02],[-.57,.32]][this.opts.place+1],tower:[this.closed?.71:.38,.145],floor:[.12,1.125],home:[-.42,.999],tour:[-.18,-.07]}[this.mode];this.aimYaw=t[0],this.aimPitch=t[1],this.aimZoom=1,!e||this.reduced?(this.yaw=this.aimYaw,this.pitch=this.aimPitch,this.mag=1):this.yaw=this.aimYaw+Math.atan2(Math.sin(this.yaw-this.aimYaw),Math.cos(this.yaw-this.aimYaw)),this.draw()}zoom(e){let t=this.mode==="tour"?2.1:this.mode==="estate"?3.1:2.5;this.aimZoom=li(this.aimZoom*1.21**e,.65,t),this.draw()}rotate(e,t){if(this.mode==="film"){if(!this.inspecting)return;let s=this.time<6.56?.49:this.time<10.9?1.27:Math.PI*2;this.aimYaw=li(this.aimYaw+e,-s,s),this.aimPitch=li(this.aimPitch+t,-.85,1.1),this.draw();return}let[i,r]={sports:[.19,1.56],tower:[-.13,.59],floor:[.46,1.56],home:[.32,1.56],estate:[.09,1.47],build:[.14,1.5],tour:[-1.22,1.22],walk:[-1.34,1.28]}[this.mode];this.aimYaw+=e,this.aimPitch=li(this.aimPitch+t,i,r),this.draw()}garageZone(e){this.aimX=Hs[e-1]||0,this.targetZone=e?1:0,this.aimZoom=1,this.highlight(0),this.draw()}facade(e){this.closed=e,this.aimYaw=e?.71:.38,this.aimPitch=.145,this.aimZoom=1,this.duration=0,this.draw()}finishOpening(){this.mode!=="tower"||!this.shown||(this.duration=0,this.draw())}inspectFilm(e){var t;!this.film||this.inspecting===e||(this.inspecting=e,this.el.style.cursor=e?"grab":"auto",this.drag=null,this.pointers.clear(),this.el.classList.remove("dragging"),this.reset(!1),this.renderer.setPixelRatio(this.baseRatio*(e?1:this.quality)),!e&&this.deferClip&&(this.deferClip=!1,this.clip=Xl(this),this.el.classList.remove("preparingFilm")),(t=this.clip)==null||t.inspect(e),this.filmTime(this.time,e),this.events.frame(this.time))}filmTime(e,t=!1){var i;this.film&&(this.time=li(e,0,this.maxTime-.015),this.paused=t,this.reference=0,this.inspecting?this.events.frame(this.time):(i=this.clip)==null||i.seek(this.time,t),this.draw())}stopWalk(){this.keys.clear(),this.path=[]}goRoom(e,t=!0){var r,s,a;if(this.mode!=="walk"||!((r=this.flat)!=null&&r.stops[e]))return;let i=this.flat.stops[e];this.stopWalk(),this.stop=e,this.pos={x:i.x,z:i.z},this.yaw=this.aimYaw=i.yaw,this.pitch=this.aimPitch=i.pitch,this.mag=this.aimZoom=1,t&&!this.reduced&&(this.started=performance.now(),this.duration=220),(a=(s=this.events).room)==null||a.call(s,e),this.draw()}tapToWalk(e,t){oc.set(e/this.w*2-1,-(t/this.h)*2+1),this.ray.setFromCamera(oc,this.eye);let i=this.ray.intersectObject(this.root.children[0],!1)[0];if(!i||i.point.y>.32)return;let r={x:i.point.x,z:i.point.z};Qs(this.flat,r.x,r.z)&&(this.path=ym(this.flat,this.pos,r),this.reduced&&this.path.length&&(this.pos=r,this.path=[],this.trackRoom()),this.draw())}trackRoom(){var l,c;let{stops:e,B:t,X:i,W:r}=this.flat,{x:s,z:a}=this.pos,o=a>2.6&&s<i?2+Math.floor(s/t):s<2.66?e.length-2:a<2.6&&s<r-2.59?e.length-1:a<3.12?1:0;o!==this.stop&&(this.stop=o,(c=(l=this.events).room)==null||c.call(l,o))}walkKey(e,t){return!this.shown||this.mode!=="walk"||!["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown"].includes(e)?!1:(t?(this.keys.add(e),this.path=[],this.draw()):this.keys.delete(e),!0)}step(e){let t=r=>Number(this.keys.has(r)),i=this.pos;if(this.keys.size){let r=t("KeyW")+t("ArrowUp")-t("KeyS")-t("ArrowDown"),s=t("KeyD")-t("KeyA"),a=e*1.95/Math.max(1,Math.hypot(r,s)),o=(Math.sin(this.yaw)*r+Math.cos(this.yaw)*s)*a,l=(-Math.cos(this.yaw)*r+Math.sin(this.yaw)*s)*a,c=Math.max(1,Math.ceil(a/.05));for(let h=0;h<c;h++)Qs(this.flat,i.x+o/c,i.z)&&(i.x+=o/c),Qs(this.flat,i.x,i.z+l/c)&&(i.z+=l/c)}else if(this.path.length){let r=this.path[0],s=r.x-i.x,a=r.z-i.z,o=Math.hypot(s,a),l=e*2.7;o<=l?(i.x=r.x,i.z=r.z,this.path.shift()):(i.x+=s*l/o,i.z+=a*l/o)}else return!1;return this.trackRoom(),!!(this.path.length||this.keys.size)}draw(){this.shown&&!this.raf&&(this.raf=requestAnimationFrame(this.tick))}tick(e){var a;if(this.raf=0,!this.shown)return;if(this.mode==="film"){if(this.clip&&!this.inspecting){this.clip.frame();return}if(this.waitImages){if(e<this.loadedBy&&this.waitImages.some(o=>{var l;return!((l=o.image)!=null&&l.width)})){this.draw();return}this.waitImages=null}if(!this.paused){if(this.reference){let o=e-this.reference;this.time+=Math.max(0,o)/1e3,this.renderer.isWebGLRenderer&&o<80&&o>1&&(this.smoothing=this.smoothing*.92+o*.08,o>6.5&&(this.refresh=Math.min(o,this.refresh)),this.smoothing>Math.max(10.3,1.24*this.refresh)&&this.quality>.925&&e-this.changed>950&&(this.quality-=.065,this.renderer.setPixelRatio(this.baseRatio*this.quality),this.changed=e))}this.reference=e}if(this.time>=this.maxTime){this.events.finish();return}this.inspecting&&(this.yaw=this.aimYaw,this.pitch=this.aimPitch,this.mag=this.aimZoom),this.layout(1),this.renderer.render(this.world,this.camera,!!this.drag||!this.paused),(a=this.el)==null||a.classList.remove("preparingFilm"),this.events.frame(this.time),this.paused||this.draw();return}let t=this.duration?li((e-this.started)/this.duration,0,1):1,i=t<1,r=li((e-this.lastFrame)*.001,.005,.075);this.lastFrame=e,this.mode==="walk"&&this.step(r)&&(i=!0);for(let[o,l]of[["yaw","aimYaw"],["pitch","aimPitch"],["mag","aimZoom"]]){let c=this[l]-this[o];this.reduced||Math.abs(c)<8e-4?this[o]=this[l]:(this[o]+=c*(1-Math.pow(this.drag?.54:.77,r*60)),i=!0)}let s=(o,l)=>{let c=l-this[o];this.reduced||Math.abs(c)<.002?this[o]=l:(this[o]+=c*(1-Math.pow(.865,r*60)),i=!0)};this.mode==="estate"&&this.opts.place===1&&(s("shift",this.aimX),s("nearZone",this.targetZone)),this.mode==="tower"&&s("cover",this.closed?1:0),this.layout(t),this.renderer.render(this.world,this.camera,i),i&&this.draw()}layout(e){let{b:t,place:i,home:r}=this.opts,s=this.aspect,a=this.mobile,o=s<1,l=bm(e),c=this.pitch,h=this.yaw,d,u=.5,p=.5,f=new Ja,x=1,m=this.camera;if(this.mode==="walk"){let{x:v,z:g}=this.pos;m.aspect=this.aspect,m.fov=li((o?83:67)/this.mag,32,99),m.updateProjectionMatrix(),m.position.set(v,1.48,g),m.lookAt(v+Math.sin(h)*Math.cos(c),1.48+Math.sin(c),g-Math.cos(h)*Math.cos(c)),m.updateMatrixWorld(!0),this.el.style.opacity=String(.4+.6*l);return}if(this.mode==="tour"){m.aspect=this.aspect,m.fov=li((o?85:71)/this.mag,33,106),m.updateProjectionMatrix(),m.position.set(0,0,0),h+=.18*(l-1),m.lookAt(Math.sin(h)*Math.cos(c),Math.sin(c),-Math.cos(h)*Math.cos(c)),m.updateMatrixWorld(),this.el.style.opacity=String(l);return}if(this.mode==="film"){let v=this.film(this.time,s);({yaw:h,pitch:c,span:d,px:u,py:p}=v),f.set(v.tx,v.ty,v.tz);let g=m.userData.focus=this.time<6.56?1:this.time<10.9?2:3;if(this.inspecting){if(h+=li(this.yaw,g===1?-.49:g===2?-1.27:-7,g===1?.49:g===2?1.27:7),c=li(c+this.pitch,g===1?-.12:.055,g===1?.76:1.45),d/=this.mag,g===1){let T=Vn(xi(this.mag,1,1.99))*(1-Vn(xi(this.time,1.1,2.1)));f.y+=.157*T,f.z-=.12*T}v.span=d}m.userData.look=v;let y=g===1?Math.max(1.25,d*.74):g===2?Math.max(12,d*1.14):86,_=this.key.shadow.camera;this.key.target.position.copy(f),this.key.position.set(y*1.31,y*(g===1?.64:1.26),y*(g===1?1.14:.57)).add(f),Object.assign(_,{left:-y,right:y,top:y,bottom:-y,near:.01,far:y*4}),_.updateProjectionMatrix(),this.key.shadow.normalBias=y*.0012,this.key.shadow.bias=-15e-5,this.key.shadow.needsUpdate=!0}else if(this.mode==="sports")f.y=-.95,p=a?.397:.448,d=Math.max(a?37:30,34/s)+(1-l)*6,x=l,h+=(l-1)*.41;else if(this.mode==="tower"){let{levels:v,wings:g,h:y}=this.model;f.y=y/2,u=a?.5:.49,p=a?.397:.499,d=Math.max((y+5)/(a?.507:.727),(a?33/.9:32/.51)/s);let _=Vn(xi(e,0,.39)),T=Vn(xi(e,.52,1)),E=Vn(xi(e,.56,.98))*(1-this.cover);this.anchor&&e<1&&(u=oi(this.anchor[0],u,_),p=oi(this.anchor[1],p,_),d=oi(y/this.anchor[2],d,_),x=Vn(xi(e,0,.23)));let R=_*(1-T);d*=1-R*(a?.21:.255)-this.cover*.045,h=oi(.055,h,_)+R*.389,c=oi(.012,c,_)+R*.063,u-=a?0:R*.043;for(let D=0;D<2;D++){let A=D?1:-1,P=g[D];P.visible=E<.998,P.position.x=A*(6+E*12.7),P.position.z=9.05+Math.sin(E*Math.PI)*4-E*9,P.rotation.y=A*E*Math.PI*.56,P.scale.x=1-Vn(xi(E,.68,1))*.994}}else if(this.mode==="build"){let g=this.opts.phase<2;f.set(0,g?0:20,6),u=a?.5:.626,p=a?.359:.473,d=Math.max((g?76:102)/(a?.58:.84),(a?149:226)/s);let y=this.pieces.length;this.pieces.forEach((_,T)=>{let E=xi(e,.57*T/y,.43+.57*T/y);_.scale.y=.002+.998*bm(E),_.visible=E>0}),x=xi(e,0,.24)}else if(this.mode==="estate")d=Math.max(97,130/s),p=a?.44:.495,f.set(0,21,6),i===0&&(f.set(25.5,2.08,19.5),d=Math.max(17,27/s),p=.43),i===1&&(f.set(this.shift,1.1,0),p=a?.401:.45,u=.5,d=oi(Math.max(85,139/s),Math.max(65,49/s),this.nearZone),a&&(d=Math.max(d,83)),c=Math.max(.09,c-this.nearZone*.235)),i===2&&(f.set(0,6.6,30),d=Math.max(29,48/s)),e<1&&(d*=1+(1-l)*.16,h-=(1-l)*.27,x=l);else if(this.mode==="floor"){f.y=.22,u=a?.5:.512,p=a?.464:.48;let v=Math.abs(Math.cos(h)),g=Math.abs(Math.sin(h));if(d=Math.max((24*v+18*g+1)/(a?.92:.65)/s,((18*v+24*g)*Math.sin(c)+3)/(a?.47:.68)),this.slice){let y=this.slice,_=Vn(xi(e,.08,1)),T=75*Vn(xi(e,.01,.77));for(let E of y.rows){let R=E.userData.dy;E.position.y=R+Math.sign(R)*T}if(e>.7){for(let E of y.rows)wm(E);y.rows.length=0}f.y=oi(y.y,f.y,_),c=oi(y.pitch,c,_),h=oi(y.yaw,h,_),u=oi(a?.5:.49,u,_),p=oi(a?.397:.499,p,_),d=oi(y.span,d,_)}else c=oi(.9,c,l),h+=.18*(1-l),d*=1+(1-l)*.08,x=xi(e,0,.25)}else{let v=Math.abs(Math.cos(h)),g=Math.abs(Math.sin(h));f.y=.59,u=a?.5:.568,p=a?.419:.464,d=Math.max((r.w*v+r.d*g+.3)/(a?.93:.643)/s,((r.d*v+r.w*g)*Math.sin(c)+2.4)/(a?.455:.691)),c=oi(1.38,c,l),h+=.31*(1-l),d*=1+(1-l)*.25,x=xi(e,0,.23)}if(this.el.style.opacity=String(x),this.mode!=="film"&&(d/=this.mag),m.userData.detailed&&(m.userData.look={tx:f.x,ty:f.y,tz:f.z,span:d},m.userData.focus=this.mode==="sports"||this.mode==="estate"&&i>=0?2:3),m.position.set(Math.sin(h)*Math.cos(c),Math.sin(c),Math.cos(h)*Math.cos(c)).multiplyScalar(260).add(f),m.lookAt(f),Object.assign(m,{left:-d*s*u,right:d*s*(1-u),top:d*p,bottom:-d*(1-p)}),m.updateProjectionMatrix(),m.updateMatrixWorld(!0),this.mode!=="film"){if(this.root.updateMatrixWorld(!0),this.mode==="estate"&&i===1&&this.nearZone<.03&&Hs.forEach((v,g)=>this.pin(g+1,v,3.8,-13)),this.mode==="estate"&&i===-1)for(let v of _t)this.pin(v.n,v.x,5+v.levels*Ze*.69,v.z+1);this.mode==="floor"&&or.forEach((v,g)=>this.pin(g+1,v.x,.72,v.z))}}pin(e,t,i,r){_d.set(t,i,r).project(this.camera),this.events.pinPosition(e,(_d.x+1)*this.w*.5,(1-_d.y)*this.h*.5)}pick(e,t){if(!this.hits.length||!this.shown)return 0;oc.set(e/this.w*2-1,-(t/this.h)*2+1),this.ray.setFromCamera(oc,this.camera);let i=1/0,r=0;for(let s of this.hits)if(this.ray.ray.intersectBox(s.box,Mm)){let a=Mm.distanceToSquared(this.ray.ray.origin);a<i&&(i=a,r=s.n)}return r}highlight(e){if(!this.shown||e===this.select)return;this.select=e;let t=this.hits.find(i=>i.n===e);this.hilite.visible=!!t,t&&(this.hilite.position.copy(t.center),this.hilite.scale.copy(t.size).addScalar(this.mode==="tower"?.16:.26),this.hilite.material.opacity=this.mode==="tower"?.5:.235),this.draw()}bind(){let e=this.el,t=()=>{let[s,a]=[...this.pointers.values()];return Math.hypot(s[0]-a[0],s[1]-a[1])},i=()=>{this.highlight(0),this.events.hover(0),e.style.cursor="grab"};e.addEventListener("pointerdown",s=>{!this.shown||this.mode==="film"&&!this.inspecting||s.button!==0||(e.setPointerCapture(s.pointerId),this.pointers.set(s.pointerId,[s.clientX,s.clientY]),this.pointers.size===1?this.drag={x:s.clientX,y:s.clientY,moved:!1}:(this.drag.moved=!0,this.drag.span=t(),this.drag.mag=this.mag),e.classList.add("dragging"))}),e.addEventListener("pointermove",s=>{if(!this.shown)return;let a=s.clientX,o=s.clientY;if(!this.pointers.has(s.pointerId)){if(s.pointerType==="touch")return;let d=this.pick(a,o);this.highlight(d),this.events.hover(d,a,o),e.style.cursor=d?"pointer":"grab";return}this.pointers.set(s.pointerId,[a,o]);let l=this.drag;if(this.pointers.size>=2){this.aimZoom=li(l.mag*t()/l.span,.7,2.4),this.draw();return}if(!l||l.span)return;let c=a-l.x,h=o-l.y;if(Math.abs(c)+Math.abs(h)>4||l.moved){l.moved||i(),l.moved=!0,e.style.cursor="grabbing",l.x=a,l.y=o;let d=(this.mode==="tour"||this.mode==="walk"?2.12/this.mag:4.7)/Math.max(500,Math.min(this.w,this.h));this.rotate(-c*d,h*d*.72)}});let r=s=>{if(this.pointers.delete(s.pointerId),!this.drag||this.pointers.size)return;let a=this.drag.moved;if(this.drag=null,e.classList.remove("dragging"),i(),this.inspecting){this.draw();return}if(a||s.type!=="pointerup")return;if(this.mode==="walk")return this.tapToWalk(s.clientX,s.clientY);let o=this.pick(s.clientX,s.clientY);if(o){if(this.mode==="estate"&&this.opts.place===1)return this.events.click("zone:"+o);this.mode==="estate"&&this.events.click(o<4?"tower:"+o:"place:"+(o-4)),this.mode==="tower"?this.events.click("floor:"+o):this.mode==="floor"&&this.events.click("home:"+yn(this.opts.b,this.opts.f,o-1).num)}};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",()=>{this.drag||i()}),e.addEventListener("wheel",s=>{s.preventDefault(),this.zoom(li(-s.deltaY*.008,-1.3,1.3))},{passive:!1})}}});var Am,Cm,Rm,Pm=Rt(()=>{Am=`#version 300 es
precision highp float;
out vec2 vUv;
void main(){
  vUv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
  gl_Position=vec4(2.*vUv-1.,0.,1.);
}`,Cm=`#version 300 es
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
}`,Rm=`#version 300 es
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
}`});var h2={};function o2(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return;let s=r.createImageData(n,e),a=s.data,o=n/2-t,l=e/2-t;for(let c=0,h=0;c<e;c++)for(let d=0;d<n;d++,h+=4){let u=d+.5-n/2,p=c+.5-e/2,f=Math.abs(u)-o,x=Math.abs(p)-l,m=Math.max(0,f),v=Math.max(0,x),g=Math.hypot(m,v),y=Math.max(0,t-g-Math.min(0,Math.max(f,x)));g||(m=+(f>=x),v=1-m),m*=Math.sign(u)/(g||1),v*=Math.sign(p)/(g||1);let _=Math.exp(-y*.176),T=Math.exp(-y*.83),E=Math.exp(-Math.max(n/2-Math.abs(u),e/2-Math.abs(p))*.25),R=8.75*_+4.4*T+3*E,D=Math.sin(25*y/Math.min(n,e))*T*1.25;a[h]=127.5-8*(m*R-v*D),a[h+1]=127.5-8*(v*R+m*D),a[h+2]=128,a[h+3]=255}return r.putImageData(s,0,0),i.toDataURL()}function l2(){if(!window.ResizeObserver||!window.SVGFEImageElement)return;let n="http://www.w3.org/2000/svg";function e(d,u,p){let f=document.createElementNS(n,d);for(let[x,m]of Object.entries(u))f.setAttribute(x,m);return p.append(f),f}let t=e("svg",{width:0,height:0,"aria-hidden":!0,style:"position:absolute;pointer-events:none"},document.body),i=e("defs",{},t),r=0,s=new Map,a=new Set;function o(d){let u=d.offsetWidth,p=d.offsetHeight;if(!u||!p||u*p>155e3)return;let f=Math.min(u/2,p/2,parseFloat(getComputedStyle(d).borderTopLeftRadius)||22),x=[u,p,f].join("-");if(!s.has(x)){let v=o2(u,p,f);if(!v)return;let g="riva-lens-"+r++,y=e("filter",{id:g,x:"0%",y:"0%",width:"100%",height:"100%","color-interpolation-filters":"sRGB"},i);e("feImage",{href:v,x:"0%",y:"0%",width:"100%",height:"100%",preserveAspectRatio:"none",result:"normals"},y),e("feDisplacementMap",{in:"SourceGraphic",in2:"normals",scale:"32",xChannelSelector:"R",yChannelSelector:"G"},y),s.set(x,y)}let m='url("#'+s.get(x).id+'")';d.style.setProperty("--lens",m),d.dataset.optic=x}let l=new ResizeObserver(d=>{for(let{target:u}of d)u.isConnected&&o(u);if(s.size>28){let u=new Set([...a].map(p=>p.dataset.optic));for(let[p,f]of s)u.has(p)||(f.remove(),s.delete(p))}}),c=()=>{for(let d of a)d.isConnected||(l.unobserve(d),a.delete(d));Gn.querySelectorAll(a2).forEach(d=>{a.has(d)||(a.add(d),l.observe(d))})};c();let h=new MutationObserver(c);for(let d of["screen","bottom","tools","points"])h.observe(Ka(d),{childList:!0,subtree:!0})}function Sd(){if(!Gn.classList.contains("filmed")){Gn.classList.add("filmed");for(let[n,e,t]of[["metal","alloy",80],["gradient","silk",230]]){let i=Ka(e),r=i.getContext("2d");if(!r)continue;let s=new Image;s.onload=()=>{var h;let a=s.naturalWidth/10,o=s.naturalHeight/6,l=0,c=()=>{if(clearTimeout(l),document.hidden||e==="silk"&&["walk","tour"].includes(Gn.dataset.view))return;let d=Sn.matches?0:Math.floor(performance.now()/t)%118,u=d<60?d:118-d;r.clearRect(0,0,i.width,i.height),r.drawImage(s,u%10*a,Math.floor(u/10)*o,a,o,0,0,i.width,i.height),i.classList.add("ready"),Sn.matches||(l=setTimeout(c,t))};document.addEventListener("visibilitychange",c),(h=Sn.addEventListener)==null||h.call(Sn,"change",c),new MutationObserver(c).observe(Gn,{attributes:!0,attributeFilter:["data-view"]}),c()},s.src="./"+n+"-frames.webp"}}}function c2(){var A;let n=document.createElement("canvas");n.width=448,n.height=272;let e=n.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,powerPreference:"low-power"});if(!e)return Sd();let t=Ka("silk"),i=Ka("alloy"),r=t.getContext("2d"),s=i.getContext("2d");if(!r||!s)return;function a(P,S){let U=e.createShader(P);if(e.shaderSource(U,S),e.compileShader(U),!e.getShaderParameter(U,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(U));return U}let o=a(e.VERTEX_SHADER,Am);function l(P,S){let U=a(e.FRAGMENT_SHADER,P),G=e.createProgram();if(e.attachShader(G,o),e.attachShader(G,U),e.linkProgram(G),!e.getProgramParameter(G,e.LINK_STATUS))throw Error(e.getProgramInfoLog(G));e.deleteShader(U),e.useProgram(G);for(let[B,W]of Object.entries(S))e.uniform1f(e.getUniformLocation(G,B),W);return G}let c=l(Rm,{u_ratio:1.04,u_img_ratio:1.04,u_patternScale:2.55,u_refraction:.021,u_edge:.09,u_patternBlur:.045,u_liquid:.22}),h=l(Cm,{});e.deleteShader(o);let d=e.getUniformLocation(c,"u_time"),u=e.getUniformLocation(h,"uDrift"),p=e.getUniformLocation(h,"uTime"),f=0,x=0,m=0,v=0,g=0,y=0,_=0,T=0;function E(P){let{width:S,height:U}=P.canvas;e.viewport(0,0,S,U),e.drawArrays(e.TRIANGLES,0,3),P.clearRect(0,0,S,U),P.drawImage(n,0,n.height-U,S,U,0,0,S,U)}function R(P){if(document.hidden||e.isContextLost())return;Sn.matches||(g+=Math.min(.11,(P-y)/1e3),m+=(f-m)*.092,v+=(x-v)*.092),y=P;let S=Gn.dataset.view,U=S==="tour"||S==="walk";U||(e.useProgram(h),e.uniform1f(p,g+6),e.uniform2f(u,m,v),E(r)),e.useProgram(c),e.uniform1f(d,600+g*206+m*115),E(s),Gn.classList.add("polished"),!Sn.matches&&S!=="film"&&(T=setTimeout(()=>{_=requestAnimationFrame(R)},U||Ka("panel").open?98:43))}function D(){clearTimeout(T),cancelAnimationFrame(_),document.hidden||(_=requestAnimationFrame(R))}window.addEventListener("pointermove",P=>{f=P.clientX/innerWidth-.5,x=P.clientY/innerHeight-.5},{passive:!0}),document.addEventListener("visibilitychange",D),(A=Sn.addEventListener)==null||A.call(Sn,"change",D),n.addEventListener("webglcontextlost",()=>{Gn.classList.remove("polished"),Sd()}),new MutationObserver(D).observe(Gn,{attributes:!0,attributeFilter:["data-view"]}),D()}var Gn,Sn,a2,Ka,Lm=Rt(()=>{Pm();Gn=document.querySelector("#app"),Sn=matchMedia("(prefers-reduced-motion: reduce)"),a2=".glass,.dock,.pin,.choose,.benefit,.level",Ka=n=>document.getElementById(n);try{l2()}catch{}try{c2()}catch{Sd()}});hd();zs();var Ov=["\u0412\u0441\u0435","\u041E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u043D\u0438\u0435","\u0417\u0434\u043E\u0440\u043E\u0432\u044C\u0435","\u041C\u0430\u0433\u0430\u0437\u0438\u043D\u044B","\u041F\u0443\u043D\u043A\u0442\u044B \u0432\u044B\u0434\u0430\u0447\u0438","\u041E\u0442\u0434\u044B\u0445"],Jf=["","#426b5f","#9a5247","#8e5f2e","#5c558a","#53663a"],Ya=[[1,"\u0428\u043A\u043E\u043B\u0430 \u0443 \u043F\u0430\u0440\u043A\u0430",7,23,22,"\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0435 \u0438 \u0441\u0442\u0430\u0440\u0448\u0438\u0435 \u043A\u043B\u0430\u0441\u0441\u044B, \u0441\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0437\u0430\u043B \u0438 \u043E\u0442\u043A\u0440\u044B\u0442\u0430\u044F \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430. \u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043F\u0443\u0442\u044C \u0438\u0434\u0451\u0442 \u0447\u0435\u0440\u0435\u0437 \u0441\u043A\u0432\u0435\u0440."],[1,"\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u0430\u044F \u0448\u043A\u043E\u043B\u0430",11,47,10,"\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0448\u043A\u043E\u043B\u044C\u043D\u044B\u0439 \u0434\u0432\u043E\u0440 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u043E\u0442 \u0441\u0442\u0430\u0434\u0438\u043E\u043D\u0430. \u0412\u043D\u0443\u0442\u0440\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0431\u0438\u0431\u043B\u0438\u043E\u0442\u0435\u043A\u0430 \u0438 \u043A\u043B\u0430\u0441\u0441\u044B \u0434\u043B\u044F \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u043F\u043E\u0441\u043B\u0435 \u0443\u0440\u043E\u043A\u043E\u0432."],[1,"\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434 \u0443 \u0441\u043A\u0432\u0435\u0440\u0430",4,31,53,"\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0438 \u043A\u0440\u044B\u0442\u044B\u0435 \u0432\u0435\u0440\u0430\u043D\u0434\u044B \u0432\u044B\u0445\u043E\u0434\u044F\u0442 \u0432\u043E \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0434\u0432\u043E\u0440. \u041F\u043E\u0434\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u043E\u0439 \u0430\u043B\u043B\u0435\u0438."],[1,"\u0414\u0435\u0442\u0441\u043A\u0438\u0439 \u0441\u0430\u0434 \u0443 \u0440\u0435\u043A\u0438",6,83,60,"\u042F\u0441\u0435\u043B\u044C\u043D\u044B\u0435 \u0438 \u0434\u043E\u0448\u043A\u043E\u043B\u044C\u043D\u044B\u0435 \u0433\u0440\u0443\u043F\u043F\u044B. \u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u043F\u0440\u043E\u043C\u0435\u043D\u0430\u0434\u0430, \u0440\u044F\u0434\u043E\u043C \u043C\u0435\u0441\u0442\u043E \u0434\u043B\u044F \u043A\u043E\u043B\u044F\u0441\u043E\u043A."],[2,"\u0413\u043E\u0440\u043E\u0434\u0441\u043A\u0430\u044F \u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430",15,90,12,"\u0412 \u043C\u0435\u0434\u0438\u0446\u0438\u043D\u0441\u043A\u043E\u043C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0441\u0442\u0430\u0446\u0438\u043E\u043D\u0430\u0440 \u0438 \u0434\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441. \u041F\u043E\u0434\u044A\u0435\u0437\u0434 \u0434\u043B\u044F \u043C\u0430\u0448\u0438\u043D \u0432\u044B\u043D\u0435\u0441\u0435\u043D \u043D\u0430 \u0432\u043D\u0435\u0448\u043D\u044E\u044E \u0443\u043B\u0438\u0446\u0443."],[2,"\u0420\u043E\u0434\u0434\u043E\u043C",13,73,18,"\u0423 \u0440\u043E\u0434\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0434\u043E\u043C\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0434\u044A\u0435\u0437\u0434 \u0441 \u0441\u0435\u0432\u0435\u0440\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u044B. \u0412 \u0441\u043E\u0441\u0435\u0434\u043D\u0435\u043C \u043A\u0440\u044B\u043B\u0435 \u0440\u0430\u0441\u043F\u043E\u043B\u0430\u0433\u0430\u0435\u0442\u0441\u044F \u0436\u0435\u043D\u0441\u043A\u0430\u044F \u043A\u043E\u043D\u0441\u0443\u043B\u044C\u0442\u0430\u0446\u0438\u044F."],[2,"\u0421\u0435\u043C\u0435\u0439\u043D\u0430\u044F \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u043D\u0438\u043A\u0430",8,69,41,"\u0412\u0437\u0440\u043E\u0441\u043B\u043E\u0435 \u0438 \u0434\u0435\u0442\u0441\u043A\u043E\u0435 \u043E\u0442\u0434\u0435\u043B\u0435\u043D\u0438\u044F \u0441 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0432\u0445\u043E\u0434\u0430\u043C\u0438, \u043A\u0430\u0431\u0438\u043D\u0435\u0442\u044B \u043F\u0435\u0434\u0438\u0430\u0442\u0440\u0430 \u0438 \u0432\u0440\u0430\u0447\u0430 \u043E\u0431\u0449\u0435\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438."],[2,"\u0410\u043F\u0442\u0435\u043A\u0430",3,62,59,"\u0423\u0433\u043B\u043E\u0432\u043E\u0435 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u0439 \u0433\u0430\u043B\u0435\u0440\u0435\u0438, \u0440\u044F\u0434\u043E\u043C \u0441 \u0432\u044B\u0445\u043E\u0434\u043E\u043C \u0438\u0437 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430."],[3,"\u0421\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442",5,46,42,"\u041C\u0430\u0433\u0430\u0437\u0438\u043D \u0434\u043B\u044F \u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u043E\u043A\u0443\u043F\u043E\u043A \u0441 \u043E\u0442\u0434\u0435\u043B\u0430\u043C\u0438 \u0441\u0432\u0435\u0436\u0438\u0445 \u043E\u0432\u043E\u0449\u0435\u0439, \u0433\u043E\u0442\u043E\u0432\u044B\u0445 \u0431\u043B\u044E\u0434 \u0438 \u0442\u043E\u0432\u0430\u0440\u043E\u0432 \u0434\u043B\u044F \u0434\u043E\u043C\u0430. \u0412\u0445\u043E\u0434 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430."],[3,"\u041F\u0435\u043A\u0430\u0440\u043D\u044F \u0438 \u043A\u043E\u0444\u0435",2,36,73,"\u041A\u043E\u0444\u0435\u0439\u043D\u044F \u0441 \u0443\u0442\u0440\u0435\u043D\u043D\u0435\u0439 \u0432\u044B\u043F\u0435\u0447\u043A\u043E\u0439 \u0438 \u043B\u0435\u0442\u043D\u0438\u043C\u0438 \u0441\u0442\u043E\u043B\u0438\u043A\u0430\u043C\u0438 \u043D\u0430 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439 \u0443 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u0434\u043E\u043C\u0430."],[3,"\u0424\u0435\u0440\u043C\u0435\u0440\u0441\u043A\u0430\u044F \u043B\u0430\u0432\u043A\u0430",9,9,47,"\u0421\u0435\u0437\u043E\u043D\u043D\u044B\u0435 \u043F\u0440\u043E\u0434\u0443\u043A\u0442\u044B, \u043E\u0432\u043E\u0449\u0438 \u0438 \u043C\u043E\u043B\u043E\u0447\u043D\u044B\u0435 \u0442\u043E\u0432\u0430\u0440\u044B \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u043E\u043C \u0440\u044F\u0434\u0443 \u043D\u0430\u043F\u0440\u043E\u0442\u0438\u0432 \u043F\u0430\u0440\u043A\u0430."],[4,"Wildberries",4,20,63,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0441 \u043F\u0440\u0438\u043C\u0435\u0440\u043E\u0447\u043D\u044B\u043C\u0438. \u041D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043E\u043D \u043D\u0430\u0445\u043E\u0434\u0438\u0442\u0441\u044F \u0432 \u0437\u0430\u043F\u0430\u0434\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430, \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u043E\u0440\u043E\u0436\u043A\u043E\u0439 \u043E\u0442 \u0441\u0430\u0434\u0430."],[4,"Ozon",3,50,59,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0443 \u0446\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0439 \u0430\u043B\u043B\u0435\u0438. \u0412\u0445\u043E\u0434 \u0441 \u0443\u043B\u0438\u0446\u044B, \u0431\u0435\u0437 \u043F\u0440\u043E\u0445\u043E\u0434\u0430 \u0447\u0435\u0440\u0435\u0437 \u0436\u0438\u043B\u043E\u0435 \u043B\u043E\u0431\u0431\u0438."],[4,"\u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0430\u0440\u043A\u0435\u0442",6,85,38,"\u041F\u0443\u043D\u043A\u0442 \u0432\u044B\u0434\u0430\u0447\u0438 \u0438 \u043F\u043E\u0441\u0442\u0430\u043C\u0430\u0442 \u0443 \u0432\u043E\u0441\u0442\u043E\u0447\u043D\u043E\u0433\u043E \u0432\u0445\u043E\u0434\u0430 \u0432 \u0442\u043E\u0440\u0433\u043E\u0432\u0443\u044E \u0433\u0430\u043B\u0435\u0440\u0435\u044E. \u0423\u0434\u043E\u0431\u043D\u043E \u0437\u0430\u0439\u0442\u0438 \u043F\u043E \u043F\u0443\u0442\u0438 \u043A \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439."],[5,"\u041F\u0430\u0440\u043A \u0438 \u0432\u0435\u043B\u043E\u0434\u043E\u0440\u043E\u0436\u043A\u0430",6,13,31,"\u0412\u0434\u043E\u043B\u044C \u0440\u043E\u0449\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u0430\u044F \u0432\u0435\u043B\u043E\u0441\u0438\u043F\u0435\u0434\u043D\u0430\u044F \u0434\u043E\u0440\u043E\u0436\u043A\u0430. \u041F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u0430\u044F \u043F\u0435\u0442\u043B\u044F \u0432\u0435\u0434\u0451\u0442 \u043A \u0434\u0435\u0442\u0441\u043A\u0438\u043C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0430\u043C."],[5,"\u0421\u043F\u043E\u0440\u0442\u0438\u0432\u043D\u044B\u0439 \u0446\u0435\u043D\u0442\u0440",9,57,25,"\u0411\u0430\u0441\u0441\u0435\u0439\u043D, \u0441\u0442\u0443\u0434\u0438\u044F \u0434\u043B\u044F \u0433\u0440\u0443\u043F\u043F\u043E\u0432\u044B\u0445 \u0437\u0430\u043D\u044F\u0442\u0438\u0439 \u0438 \u0437\u0430\u043B \u0441 \u0442\u0440\u0435\u043D\u0430\u0436\u0451\u0440\u0430\u043C\u0438. \u041E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u0432 \u0441\u0430\u043C\u043E\u043C \u0416\u041A \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0442\u0440\u0438 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u043A\u0440\u044B\u0448\u0438."],[5,"\u041D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",2,71,77,"\u041F\u0440\u043E\u043C\u0435\u043D\u0430\u0434 \u0441 \u0432\u0438\u0434\u043E\u043C \u043D\u0430 \u0440\u0435\u043A\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0432\u0434\u043E\u043B\u044C \u0442\u0440\u0451\u0445 \u0434\u043E\u043C\u043E\u0432. \u0423 \u0432\u043E\u0434\u044B \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u044B \u0441\u043A\u0430\u043C\u044C\u0438 \u0438 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430."]],Xa=0,qa=0;function Fv(){let n=Array.from({length:92},(t,i)=>{let r=i<42?11+i*37%140:21+i*101%555,s=i<42?32+i*89%110:i<69?319+Math.sin(i*5)*9:122+i%4*2;return'<circle cx="'+r+'" cy="'+s+'" r="'+(3+i%6)+'" fill="'+["#879f7f","#77936c","#a1b095"][i%3]+'"/>'}).join("");return'<div class="schemeMap"><svg viewBox="0 0 600 400" aria-hidden="true"><rect width="600" height="400" fill="#e7e5d9"/><path fill="#c6d3b6" d="M0 0H157V147H0zM0 264h600v136H0zM167 203h278v73H167z"/>'+Array.from({length:24},(t,i)=>{let r=12+i%8*76,s=19+Math.floor(i/8)*99;return r<160&&s<120||s>210&&r>160&&r<440?"":'<path d="M'+r+" "+s+"h57v58h-14V"+(s+18)+'h-43z" stroke="#cbc8b9" stroke-width="2" fill="#dad6c8"/>'}).join("")+'<path d="M-5 98H152Q170 98 170 113T194 133H600M-1 196H601M487 -9V291M284 0V195M162 0V325M386 0V188Q386 201 398 204L443 224V323M79 152V300M0 300H600" fill="none" stroke="#fffdf7" stroke-width="12"/><path d="M0 148C93 125 86 43 139 0M0 32L137 147L158 185M0 246H596M223 190V315M352 190V315" stroke="#fffdf9" stroke-width="4" fill="none"/><path d="M0 357C210 330 346 382 600 320V400H0" fill="#8bb4bb" stroke="#fffcf0" stroke-width="7"/><path d="M0 376C210 349 346 404 600 339" fill="none" stroke="#d4e8e4" stroke-width="1.6"/>'+n+'<g fill="#9c6842" stroke="#fff" stroke-width="2"><rect x="248" y="258" width="31" height="21" rx="3"/><rect x="284" y="251" width="31" height="26" rx="3"/><rect x="320" y="258" width="31" height="21" rx="3"/></g><rect x="240" y="281" width="120" height="30" fill="#283f38" rx="15"/><text x="300" y="302" font-family="Georgia,serif" font-size="18" letter-spacing="2" text-anchor="middle" fill="#fff">RIVA PARK</text></svg>'+Ya.map(([t,i,r,s,a],o)=>'<button class="mapPoint" data-act="amenity:'+o+'" style="left:'+s+"%;top:"+a+"%;--pin:"+Jf[t]+'" aria-label="'+i+'" title="'+i+'">'+(o+1)+"</button>").join("")+"</div>"}function Kf(){return Xa=0,qa=0,'<p class="fiction">\u0423\u0441\u043B\u043E\u0432\u043D\u0430\u044F \u0441\u0445\u0435\u043C\u0430 \u0432\u044B\u043C\u044B\u0448\u043B\u0435\u043D\u043D\u043E\u0433\u043E \u0440\u0430\u0439\u043E\u043D\u0430. \u041E\u0431\u044A\u0435\u043A\u0442\u044B \u0438 \u0432\u0440\u0435\u043C\u044F \u043F\u0435\u0448\u043A\u043E\u043C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p><div class="areaTabs">'+Ov.map((n,e)=>'<button data-act="area:'+e+'">'+n+"</button>").join("")+'</div><div class="neighbourhood"><div class="mapbox">'+Fv()+'<section id="location" aria-live="polite"></section></div><div class="amenities">'+Ya.map(([n,e,t],i)=>'<button data-act="amenity:'+i+'" style="--pin:'+Jf[n]+'"><b>'+(i+1)+"</b><span>"+e+"</span><small>"+t+" \u043C\u0438\u043D</small></button>").join("")+"</div></div>"}function ud(n,e=0){n==="area"?(qa=e,Xa=e?Ya.findIndex(([d])=>d===e):0):n==="amenity"&&(Xa=e);let t=document.querySelector("#modal");t.querySelectorAll(".areaTabs button").forEach((d,u)=>d.setAttribute("aria-pressed",qa===u)),t.querySelectorAll('[data-act^="amenity:"]').forEach(d=>{let u=+d.dataset.act.split(":")[1];d.hidden=qa!==0&&Ya[u][0]!==qa,d.setAttribute("aria-pressed",u===Xa)});let[i,r,s,a,o,l]=Ya[Xa];t.querySelector("#location").innerHTML="<div><b>"+r+"</b><span>"+s+" \u043C\u0438\u043D \u043F\u0435\u0448\u043A\u043E\u043C</span></div><p>"+l+"</p>";let c=t.querySelector(".amenities"),h=c.querySelector("[aria-pressed=true]");c.scrollHeight>c.clientHeight&&(n==="area"?c.scrollTop=0:(h.offsetTop<c.scrollTop||h.offsetTop+h.offsetHeight>c.scrollTop+c.clientHeight)&&(c.scrollTop=h.offsetTop))}Ul();var Js=[{name:"\u041A\u043E\u0442\u043B\u043E\u0432\u0430\u043D",title:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u0443\u0447\u0430\u0441\u0442\u043A\u0430",text:"\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043D\u0430 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435 \u0440\u0430\u0437\u043C\u0435\u0447\u0430\u044E\u0442 \u043A\u043E\u043D\u0442\u0443\u0440\u044B \u0442\u0440\u0451\u0445 \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u0432 \u0438 \u0443\u043A\u0440\u0435\u043F\u043B\u044F\u044E\u0442 \u0441\u0442\u0435\u043D\u043A\u0438 \u043A\u043E\u0442\u043B\u043E\u0432\u0430\u043D\u0430. \u041F\u043E\u0434 \u043E\u0431\u0449\u0438\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435\u043C \u0434\u043E\u043C\u043E\u0432 \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u0441\u0432\u0430\u0439\u043D\u043E\u0435 \u043F\u043E\u043B\u0435.",detail:"\u0423 \u0440\u0435\u043A\u0438 \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0432\u0430\u0436\u043D\u043E \u0437\u0430\u0449\u0438\u0442\u0438\u0442\u044C \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u043E\u0442 \u0432\u043E\u0434\u044B. \u0412 \u043F\u0440\u043E\u0435\u043A\u0442\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0434\u0440\u0435\u043D\u0430\u0436 \u0438 \u0433\u0438\u0434\u0440\u043E\u0438\u0437\u043E\u043B\u044F\u0446\u0438\u044F \u043F\u043E \u043A\u043E\u043D\u0442\u0443\u0440\u0443 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F."},{name:"\u041E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435",title:"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0435 \u0443\u0440\u043E\u0432\u043D\u0438",text:"\u041D\u0430 \u0444\u0443\u043D\u0434\u0430\u043C\u0435\u043D\u0442\u043D\u043E\u0439 \u043F\u043B\u0438\u0442\u0435 \u0432\u044B\u0440\u0430\u0441\u0442\u0430\u044E\u0442 \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0438 \u0442\u0440\u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430. \u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0430\u0436\u0434\u044B\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u043E\u043C \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u043F\u0440\u043E\u0451\u043C\u044B \u0434\u043B\u044F \u043B\u0438\u0444\u0442\u043E\u0432\u044B\u0445 \u0448\u0430\u0445\u0442.",detail:"\u0412 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0437\u0430\u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u044B 360 \u043C\u0430\u0448\u0438\u043D\u043E-\u043C\u0435\u0441\u0442, \u0434\u0432\u0430 \u0441\u043A\u0432\u043E\u0437\u043D\u044B\u0445 \u043F\u0440\u043E\u0435\u0437\u0434\u0430 \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u0438 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u0439 \u0432\u044A\u0435\u0437\u0434 \u0443 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430."},{name:"\u041A\u0430\u0440\u043A\u0430\u0441",title:"\u041C\u043E\u043D\u043E\u043B\u0438\u0442\u043D\u044B\u0439 \u043A\u0430\u0440\u043A\u0430\u0441",text:"\u042D\u0442\u0430\u0436 \u0437\u0430 \u044D\u0442\u0430\u0436\u043E\u043C \u0441\u0442\u0440\u043E\u044F\u0442 \u0441\u0442\u0435\u043D\u044B \u043B\u0435\u0441\u0442\u043D\u0438\u0447\u043D\u044B\u0445 \u043A\u043B\u0435\u0442\u043E\u043A, \u043A\u043E\u043B\u043E\u043D\u043D\u044B \u0438 \u043F\u0435\u0440\u0435\u043A\u0440\u044B\u0442\u0438\u044F. \u0423 \u0434\u043E\u043C\u043E\u0432 \u0440\u0430\u0437\u043D\u044B\u0435 \u0432\u044B\u0441\u043E\u0442\u044B \u2014 12, 16 \u0438 14 \u0436\u0438\u043B\u044B\u0445 \u044D\u0442\u0430\u0436\u0435\u0439.",detail:"\u0414\u043E\u043C\u0430 \u043E\u0431\u044A\u0435\u0434\u0438\u043D\u044F\u0435\u0442 \u043E\u0431\u0449\u0435\u0435 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0435. \u041F\u043E\u0441\u043B\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043A\u0430\u0440\u043A\u0430\u0441\u0430 \u043D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0445\u043E\u0434\u043D\u044B\u0435 \u0433\u0440\u0443\u043F\u043F\u044B \u0438 \u0433\u043E\u0441\u0442\u0438\u043D\u044B\u0435 \u0434\u043B\u044F \u0436\u0438\u0442\u0435\u043B\u0435\u0439."},{name:"\u0424\u0430\u0441\u0430\u0434\u044B",title:"\u041A\u0438\u0440\u043F\u0438\u0447 \u0438 \u0441\u0442\u0435\u043A\u043B\u043E",text:"\u041D\u0430 \u043F\u0435\u0440\u0432\u043E\u043C \u043A\u043E\u0440\u043F\u0443\u0441\u0435 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u043E\u0432\u044B\u0435 \u043F\u0430\u043D\u0435\u043B\u0438, \u043D\u0430 \u0434\u0432\u0443\u0445 \u0434\u0440\u0443\u0433\u0438\u0445 \u2014 \u0442\u0451\u043C\u043D\u044B\u0435 \u043C\u0435\u0442\u0430\u043B\u043B\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438. \u041F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u044B\u0435 \u043E\u043A\u043D\u0430 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0441\u043D\u0438\u0437\u0443 \u0432\u0432\u0435\u0440\u0445.",detail:"\u041A\u043E\u0433\u0434\u0430 \u0432\u043D\u0435\u0448\u043D\u0438\u0439 \u043A\u043E\u043D\u0442\u0443\u0440 \u0437\u0430\u043A\u0440\u044B\u0442, \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u044E\u0442 \u0441\u0442\u044B\u043A\u0438, \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u043D\u0430\u0440\u0443\u0436\u043D\u043E\u0435 \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435 \u0438 \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u044F\u0442 \u043A \u0432\u043D\u0443\u0442\u0440\u0435\u043D\u043D\u0438\u043C \u0440\u0430\u0431\u043E\u0442\u0430\u043C."},{name:"\u041E\u0442\u0434\u0435\u043B\u043A\u0430",title:"\u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B \u0434\u043E\u043C\u043E\u0432",text:"\u041F\u043E\u0441\u043B\u0435 \u0440\u0430\u0437\u0432\u043E\u0434\u043A\u0438 \u043A\u043E\u043C\u043C\u0443\u043D\u0438\u043A\u0430\u0446\u0438\u0439 \u0432 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430\u0445 \u0443\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u044E\u0442 \u043F\u0430\u0440\u043A\u0435\u0442, \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u044B\u0432\u0430\u044E\u0442 \u0432\u0430\u043D\u043D\u044B\u0435 \u0438 \u0443\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u0438. \u0412 \u043B\u043E\u0431\u0431\u0438 \u043F\u043E\u044F\u0432\u043B\u044F\u044E\u0442\u0441\u044F \u0441\u0442\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430 \u0438 \u043B\u0430\u0443\u043D\u0436.",detail:"\u0414\u043B\u044F 168 \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u044B \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438. \u041F\u0430\u043B\u0438\u0442\u0440\u044B, \u0441\u0432\u0435\u0442 \u0438 \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u043C\u043E\u0436\u043D\u043E \u0441\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0432 \u0442\u0440\u0451\u0445\u043C\u0435\u0440\u043D\u044B\u0445 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430\u0445."},{name:"\u0414\u0432\u043E\u0440",title:"\u0421\u0430\u0434 \u0438 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u0430\u044F",text:"\u041F\u0435\u0440\u0435\u0434 \u0434\u043E\u043C\u0430\u043C\u0438 \u0432\u044B\u0441\u0430\u0436\u0438\u0432\u0430\u044E\u0442 \u0434\u0435\u0440\u0435\u0432\u044C\u044F, \u0443\u0441\u0442\u0440\u0430\u0438\u0432\u0430\u044E\u0442 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0438 \u0432\u0435\u0434\u0443\u0442 \u0434\u043E\u0440\u043E\u0436\u043A\u0438 \u043A \u0432\u043E\u0434\u0435. \u041D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445 \u043C\u043E\u043D\u0442\u0438\u0440\u0443\u044E\u0442 \u0441\u0435\u0442\u043A\u0438, \u0441\u0432\u0435\u0442 \u0438 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F \u0434\u043B\u044F \u043C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B\u0430, \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B\u0430 \u0438 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B\u0430.",detail:"\u0424\u0438\u043D\u0430\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043E\u0445\u0432\u0430\u0442\u044B\u0432\u0430\u0435\u0442 \u043B\u0438\u0444\u0442\u044B, \u043E\u0441\u0432\u0435\u0449\u0435\u043D\u0438\u0435, \u0438\u043D\u0436\u0435\u043D\u0435\u0440\u043D\u044B\u0435 \u0441\u0438\u0441\u0442\u0435\u043C\u044B \u0438 \u0434\u043E\u0441\u0442\u0443\u043F \u0432 \u0434\u043E\u043C\u0430. \u0417\u0430\u0442\u0435\u043C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043C\u043E\u0433\u0443\u0442 \u043F\u0435\u0440\u0435\u0434\u0430\u0442\u044C \u0431\u0443\u0434\u0443\u0449\u0438\u043C \u0436\u0438\u0442\u0435\u043B\u044F\u043C."}],$f=[["\u0412\u043C\u0435\u0441\u0442\u0435 \u0441 \u0434\u0435\u0442\u044C\u043C\u0438","\u041C\u0435\u0436\u0434\u0443 \u0431\u0430\u0448\u043D\u044F\u043C\u0438 \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u0441\u0435\u0442\u0447\u0430\u0442\u044B\u0439 \u043C\u043E\u0441\u0442. \u0414\u0435\u0442\u0438 \u043C\u043E\u0433\u0443\u0442 \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E \u0446\u0432\u0435\u0442\u043D\u044B\u043C \u0441\u0442\u0443\u043F\u0435\u043D\u044F\u043C, \u043F\u043E\u0434\u043D\u044F\u0442\u044C\u0441\u044F \u043D\u0430 \u043D\u0430\u0441\u0442\u0438\u043B \u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u043E\u0434\u043D\u0443 \u0438\u0437 \u0433\u043E\u0440\u043E\u043A. \u0420\u044F\u0434\u043E\u043C \u0435\u0441\u0442\u044C \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u0435\u0439.","\u041E\u0442\u0434\u044B\u0445 \u0432 \u0442\u0435\u043D\u0438","\u041A\u0440\u043E\u043D\u044B \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u043E\u0442\u0434\u0435\u043B\u044F\u044E\u0442 \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u043E\u0442 \u0430\u043A\u0442\u0438\u0432\u043D\u043E\u0439 \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0437\u043E\u043D\u044B. \u0414\u043E\u0440\u043E\u0436\u043A\u0438 \u0432\u0435\u0434\u0443\u0442 \u043A \u043B\u043E\u0431\u0431\u0438 \u0438 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u043E\u0439 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439."],["\u041C\u0435\u0441\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0438\u0444\u0442\u043E\u043C","\u0417\u043E\u043D\u0430 A \u0432\u0435\u0434\u0451\u0442 \u043A \u043F\u0435\u0440\u0432\u043E\u043C\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0443, B \u2014 \u043A\u043E \u0432\u0442\u043E\u0440\u043E\u043C\u0443, C \u2014 \u043A \u0442\u0440\u0435\u0442\u044C\u0435\u043C\u0443. \u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u0443\u0440\u043E\u0432\u043D\u0435 \u0434\u0432\u0435 \u043F\u0440\u043E\u0434\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043B\u043E\u0441\u044B \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u043F\u043E\u043F\u0435\u0440\u0435\u0447\u043D\u044B\u043C\u0438 \u043F\u0440\u043E\u0435\u0437\u0434\u0430\u043C\u0438.","\u0417\u0430\u0440\u044F\u0434\u043A\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F","\u041F\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043C\u0435\u0441\u0442\u0430 \u0432 \u043A\u0430\u0436\u0434\u043E\u0439 \u0437\u043E\u043D\u0435 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u044B \u0437\u0435\u043B\u0451\u043D\u044B\u043C. \u042D\u0442\u043E \u043C\u0435\u0441\u0442\u0430 \u0441 \u0437\u0430\u0440\u044F\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u043C\u0438 \u2014 \u0432\u0441\u0435\u0433\u043E 36 \u0438\u0437 360. \u041C\u0430\u0448\u0438\u043D\u044B \u043D\u0430 \u0441\u0445\u0435\u043C\u0435 \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0430."],["\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u0443 \u0432\u043E\u0434\u044B","\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u0434\u043E\u0440\u043E\u0436\u043A\u0430 \u0438\u0434\u0451\u0442 \u0432\u0434\u043E\u043B\u044C \u0441\u0430\u0434\u0430, \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0442 \u043C\u0438\u043C\u043E \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u0438 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043A \u0442\u0438\u0445\u043E\u0439 \u0447\u0430\u0441\u0442\u0438 \u0431\u0435\u0440\u0435\u0433\u0430 \u0443 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0434\u043E\u043C\u0430.","\u0412\u0435\u0447\u0435\u0440\u043D\u0438\u0439 \u0441\u0432\u0435\u0442","\u041D\u0435\u0432\u044B\u0441\u043E\u043A\u0438\u0435 \u0444\u043E\u043D\u0430\u0440\u0438 \u043F\u043E\u0434\u0441\u0432\u0435\u0447\u0438\u0432\u0430\u044E\u0442 \u043A\u0440\u0430\u0439 \u043F\u0440\u043E\u043C\u0435\u043D\u0430\u0434\u0430. \u0421\u043A\u0430\u043C\u044C\u0438 \u043F\u043E\u0432\u0451\u0440\u043D\u0443\u0442\u044B \u043A \u0440\u0435\u043A\u0435, \u0430 \u0434\u0432\u043E\u0440 \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0437\u0430 \u043F\u043E\u043B\u043E\u0441\u043E\u0439 \u0437\u0435\u043B\u0435\u043D\u0438."],["\u0427\u0435\u0442\u044B\u0440\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438","\u0421\u0432\u0435\u0442\u043B\u044B\u0439 \u044F\u0441\u0435\u043D\u044C, \u0442\u0451\u043F\u043B\u044B\u0439 \u043E\u0440\u0435\u0445, \u043C\u043E\u0440\u0451\u043D\u044B\u0439 \u0434\u0443\u0431 \u0438\u043B\u0438 \u0437\u0435\u043B\u0451\u043D\u044B\u0439 \u043C\u0440\u0430\u043C\u043E\u0440. \u0424\u0438\u043B\u044C\u0442\u0440 \xAB\u041E\u0442\u0434\u0435\u043B\u043A\u0430\xBB \u0432 \u043A\u0430\u0442\u0430\u043B\u043E\u0433\u0435 \u043F\u043E\u043C\u043E\u0436\u0435\u0442 \u043D\u0430\u0439\u0442\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0432 \u043D\u0443\u0436\u043D\u043E\u0439 \u043F\u0430\u043B\u0438\u0442\u0440\u0435.","\u0427\u0442\u043E \u0432\u0445\u043E\u0434\u0438\u0442 \u0432 \u043E\u0442\u0434\u0435\u043B\u043A\u0443","\u0412 \u0431\u0430\u0437\u043E\u0432\u043E\u043C \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0435 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u0434\u0432\u0435\u0440\u0438, \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0438 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442. \u041C\u0435\u0431\u0435\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u043E\u0437\u043C\u043E\u0436\u043D\u0443\u044E \u0440\u0430\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0443."]];var dd={Box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',Scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',Heart:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>',Plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',Minus:'<path d="M5 12h14"/>',X:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',Maximize:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',Minimize:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',RotateCcw:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',ChevronLeft:'<path d="m15 18-6-6 6-6"/>',ChevronRight:'<path d="m9 18 6-6-6-6"/>',ChevronDown:'<path d="m6 9 6 6 6-6"/>',ChevronUp:'<path d="m18 15-6-6-6 6"/>',Building2:'<path d="M10 12h4"/><path d="M10 8h4"/><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"/><path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/>',Building:'<path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect x="4" y="2" width="16" height="20" rx="2"/>',Eye:'<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',Mouse:'<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>',MousePointer2:'<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',Trees:'<path d="M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"/><path d="M7 16v6"/><path d="M13 19v3"/><path d="M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"/>',CircleParking:'<circle cx="12" cy="12" r="10"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',Waves:'<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',LayoutGrid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',Check:'<path d="M20 6 9 17l-5-5"/>',CheckCircle2:'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',Move3d:'<path d="M5 3v16h16"/><path d="m5 19 6-6"/><path d="m2 6 3-3 3 3"/><path d="m18 16 3 3-3 3"/>',Move:'<path d="M12 2v20"/><path d="m15 19-3 3-3-3"/><path d="m19 9 3 3-3 3"/><path d="M2 12h20"/><path d="m5 9-3 3 3 3"/><path d="m9 5 3-3 3 3"/>',Expand:'<path d="m15 15 6 6"/><path d="m15 9 6-6"/><path d="M21 16v5h-5"/><path d="M21 8V3h-5"/><path d="M3 16v5h5"/><path d="m3 21 6-6"/><path d="M3 8V3h5"/><path d="M9 9 3 3"/>',Sofa:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M4 18v2"/><path d="M20 18v2"/><path d="M12 4v9"/>',Layers:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',Layers3:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',Maximize2:'<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/><path d="M9 21H3v-6"/>',Warehouse:'<path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"/><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"/><path d="M6 13h12"/><path d="M6 17h12"/>',PanelsTopLeft:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',Play:'<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',Pause:'<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',MapPin:'<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',Menu:'<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',ArrowLeft:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',CircleHelp:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',Circle:'<circle cx="12" cy="12" r="10"/>',Gauge:'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',Bookmark:'<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"/>',Square:'<rect width="18" height="18" x="3" y="3" rx="2"/>',Split:'<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',DoorOpen:'<path d="M11 20H2"/><path d="M11 4.562v16.157a1 1 0 0 0 1.242.97L19 20V5.562a2 2 0 0 0-1.515-1.94l-4-1A2 2 0 0 0 11 4.561z"/><path d="M11 4H8a2 2 0 0 0-2 2v14"/><path d="M14 12h.01"/><path d="M22 20h-3"/>',BedDouble:'<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>',Bath:'<path d="M10 4 8 6"/><path d="M17 19v2"/><path d="M2 12h20"/><path d="M7 19v2"/><path d="M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',CookingPot:'<path d="M2 12h20"/><path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8"/><path d="m4 8 16-4"/><path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8"/>',LandPlot:'<path d="m12 8 6-3-6-3v10"/><path d="m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12"/><path d="m6.49 12.85 11.02 6.3"/><path d="M17.51 12.85 6.5 19.15"/>',Ruler:'<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>',SlidersHorizontal:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>',ScanLine:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',House:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',Sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',View:'<path d="M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2"/><path d="M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2"/><circle cx="12" cy="12" r="1"/><path d="M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"/>',Image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',Compass:'<circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/>',Car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',Hand:'<path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',MoveHorizontal:'<path d="m18 8 4 4-4 4"/><path d="M2 12h20"/><path d="m6 8-4 4 4 4"/>',Rotate3d:'<path d="M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"/><path d="m15.194 13.707 3.814 1.86-1.86 3.814"/><path d="M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"/>',GalleryHorizontalEnd:'<path d="M2 7v10"/><path d="M6 5v14"/><rect width="12" height="18" x="10" y="3" rx="2"/>',Armchair:'<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',ListFilter:'<path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>',SquareDashedMousePointer:'<path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"/><path d="M5 3a2 2 0 0 0-2 2"/><path d="M19 3a2 2 0 0 1 2 2"/><path d="M5 21a2 2 0 0 1-2-2"/><path d="M9 3h1"/><path d="M9 21h2"/><path d="M14 3h1"/><path d="M3 9v1"/><path d="M21 9v2"/><path d="M3 14v1"/>',PanelTop:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/>'};Object.assign(dd,{ArrowUpRight:'<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',Footprints:'<path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/>',PanelsTopLeft:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/>',Info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',ConciergeBell:'<path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"/><path d="M20 16a8 8 0 1 0-16 0"/><path d="M12 4v4"/><path d="M10 4h4"/>',ArrowUpDown:'<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>',Paintbrush:'<path d="m14.622 17.897-10.68-2.913"/><path d="M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z"/><path d="M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15"/>',LampDesk:'<path d="M10.293 2.293a1 1 0 0 1 1.414 0l2.5 2.5 5.994 1.227a1 1 0 0 1 .506 1.687l-7 7a1 1 0 0 1-1.687-.506l-1.227-5.994-2.5-2.5a1 1 0 0 1 0-1.414z"/><path d="m14.207 4.793-3.414 3.414"/><path d="M3 20a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="m9.086 6.5-4.793 4.793a1 1 0 0 0-.18 1.17L7 18"/>',Vault:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/><path d="m7.9 7.9 2.7 2.7"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/><path d="m13.4 10.6 2.7-2.7"/><circle cx="7.5" cy="16.5" r=".5" fill="currentColor"/><path d="m7.9 16.1 2.7-2.7"/><circle cx="16.5" cy="16.5" r=".5" fill="currentColor"/><path d="m13.4 13.4 2.7 2.7"/><circle cx="12" cy="12" r="2"/>',KeyRound:'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',ShieldCheck:'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',Sparkles:'<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/>',SwatchBook:'<path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"/><path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"/><path d="M 7 17h.01"/><path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"/>',PanelTopOpen:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="m15 14-3 3-3-3"/>',DoorClosed:'<path d="M10 12h.01"/><path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"/><path d="M2 20h20"/>',ArrowRight:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',PanelLeftOpen:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>',Aperture:'<circle cx="12" cy="12" r="10"/><path d="m14.31 8 5.74 9.94"/><path d="M9.69 8h11.48"/><path d="m7.38 12 5.74-9.94"/><path d="M9.69 16 3.95 6.06"/><path d="M14.31 16H2.83"/><path d="m16.62 12-5.74 9.94"/>',Elevator:'<rect width="13" height="19" x="2" y="3" rx="1.5"/><path d="M8.5 3V22M18 9l2-3 2 3M18 15l2 3 2-3"/>'});ka();var Le=n=>document.querySelector(n),ta=n=>[...document.querySelectorAll(n)],zi=Le("#app"),jt=Le("#screen"),is=Le("#points"),io=Le("#tools"),bi=Le("#bottom"),xr=Le("#landscape"),lc=Le("#frame"),Im=Le("#faces"),u2=Le("#world"),yi=Le("#modal"),hi=Le("#panel"),Tn=Le("#tip"),Me=n=>'<svg class="i" aria-hidden="true" viewBox="0 0 24 24">'+dd[n]+"</svg>",be=(n,e,t="",i="")=>'<button type="button" class="'+t+'" data-act="'+n+'" '+(i?'aria-label="'+i+'" title="'+i+'"':"")+">"+e+"</button>",zt=(n,e,t,i="")=>be(n,Me(e),"circle glass "+i,t),Xt=(n,e,t)=>Math.max(e,Math.min(n,t)),Mr=matchMedia("(prefers-reduced-motion: reduce)").matches,no=1672,ro=941,eo=1,Oi=0,Kr=0,an=!1,Yr=!1,Ue="overview",Ut=2,It=8,ft=yn(2,8,0),ce,Td,Ct=-1,Zr=0,yr=!1,pc=0,so=2,Wn=new Set,ao=0,Dm=0,ns=!1,_r="",_i={b:0,rooms:0,f:0,finish:0};try{Wn=new Set(JSON.parse(localStorage.getItem("riva-stars-v1")||"[]").filter(n=>Fn[n-1]))}catch{}var co=()=>{Le("#favnum").hidden=Wn.size===0,Le("#favnum").textContent=Wn.size,ta('[data-act^="fav:"]').forEach(n=>{let e=Wn.has(+n.dataset.act.split(":")[1]);n.classList.toggle("saved",e),n.setAttribute("aria-pressed",e),n.title=e?"\u0423\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0433\u043E":"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435",n.ariaLabel=n.title,n.querySelector("span")&&(n.querySelector("span").textContent=e?"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u043C":"\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435")})};function d2(n){Wn.has(n)?Wn.delete(n):Wn.add(n);try{localStorage.setItem("riva-stars-v1",JSON.stringify([...Wn]))}catch{}co(),_r==="favs"&&kd()}function ho(n){Le("#live").textContent=n}document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=Me(n.dataset.icon));co();var Ud=(n,e="")=>'<div class="pic pic'+n+" "+e+'" role="img" aria-label="'+ks[n].title+'"></div>',Bi=n=>'<div class="eyebrow">'+n+"</div>",Xn=n=>be("back",Me("ChevronLeft")+n,"glass back"),na=(n,e="Mouse")=>'<div class="hint">'+Me(e)+n+"</div>",uo=n=>'<nav class="dock" aria-label="\u0420\u0435\u0436\u0438\u043C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430">'+n.map(([e,t,i,r])=>be(e,Me(t)+"<span>"+i+"</span>",r?"active":"")).join("")+"</nav>",Nd=()=>uo([["lobby","DoorOpen","\u041B\u043E\u0431\u0431\u0438",Ue==="lobby"],["overview","Building2","\u041A\u043E\u0440\u043F\u0443\u0441\u0430",Ue==="overview"],["estate","Box","3D-\u0432\u0438\u0434",Ue==="estate"&&Ct<0],["place:0","Trees","\u0414\u0432\u043E\u0440",Ct===0&&Ue==="estate"],["place:1","CircleParking","\u041F\u0430\u0440\u043A\u0438\u043D\u0433",Ct===1&&Ue==="estate"]]),on=(n=!0,e=!0)=>{io.innerHTML=(n?'<div class="tool-stack">'+zt("zoom:1","Plus","\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C")+zt("zoom:-1","Minus","\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C")+(e?zt("reset","RotateCcw","\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441","reset"):"")+"</div>":"")+zt("fullscreen",document.fullscreenElement?"Minimize":"Maximize",document.fullscreenElement?"\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C":"\u041D\u0430 \u0432\u0435\u0441\u044C \u044D\u043A\u0440\u0430\u043D","fullscreen")},Dt=1,Mi=[no/2,ro/2],ei=1,$a=0,Qa=0,jn=0,ci=!1,ea=no,$r=ro,Qr=_t,p2=[{n:1,levels:12,mark:[169,755],poly:"47,975 47,585 69,570 227,557 293,593 293,975"},{n:2,levels:16,mark:[452,683],poly:"298,973 298,469 318,456 546,444 594,456 618,513 618,973"},{n:3,levels:14,mark:[738,738],poly:"620,974 620,581 650,543 828,531 866,543 866,974"}];function Nm(){ci=innerWidth<innerHeight,ea=ci?898:no,$r=ci?1752:ro,Qr=ci?p2:_t,lc.classList.toggle("tall",ci),lc.style.width=ea+"px",lc.style.height=$r+"px",Im.setAttribute("viewBox","0 0 "+ea+" "+$r),Im.innerHTML=Qr.map(n=>'<polygon data-tower="'+n.n+'" points="'+n.poly+'"/>').join("")+(ci?'<path data-place="0" fill="transparent" style="cursor:pointer" d="M629 1025h136v100H629z"/><path data-place="1" fill="transparent" style="cursor:pointer" d="M794 1022h104v111H794z"/>':'<path data-place="0" fill="transparent" style="cursor:pointer" d="M1190 650h205v90h-205z"/><path data-place="1" fill="transparent" style="cursor:pointer" d="M1460 645h118v85h-118z"/>')}function Od(){return Math.max(innerWidth/ea,innerHeight/$r)}function oo(){let n=innerWidth,e=innerHeight;ei=Od()*Dt,$a=Xt(n/2-Mi[0]*ei,n-ea*ei,0),Qa=Xt(e/2-Mi[1]*ei,e-$r*ei,0),Mi=[(n/2-$a)/ei,(e/2-Qa)/ei],lc.style.transform="translate3d("+$a+"px,"+Qa+"px,0) scale("+ei+")";for(let r of Qr)Om(r.n,r.mark[0]*ei+$a,r.mark[1]*ei+Qa);let t=Le('[data-act="zoom:-1"]'),i=Le('[data-act="reset"]');t&&(t.disabled=Dt<=1.001),i&&(i.hidden=Dt<1.005),Le('[data-act="zoom:1"]')&&(Le('[data-act="zoom:1"]').disabled=Dt>=2.999)}function Om(n,e,t){let i=Le("#mark"+n);if(!i)return;i.style.left=e+"px",i.style.top=t+"px";let r=ci&&Ue==="overview"?18:42;i.hidden=e<r||e>innerWidth-r||t<75||t>innerHeight-65,!i.hidden&&Ue==="overview"&&ci&&(i.style.left=Xt(e,50,innerWidth-50)+"px")}function vc(n,e,t,i=420){cancelAnimationFrame(jn);let[r,s]=Mi,a=Dt,o=performance.now();function l(c){let h=Mr||i===0?1:1-Math.pow(1-Xt((c-o)/i,0,1),3);Dt=a+(n-a)*h,Mi=[r+(e-r)*h,s+(t-s)*h],oo(),h<1&&(jn=requestAnimationFrame(l))}jn=requestAnimationFrame(l)}function po(n=!1){let e=ea/2,t=$r/2-($r-innerHeight/Od())*(ci?.13:.31);if(n)return vc(1,e,t);Dt=1,Mi=[e,t],oo()}function Fm(n){let e=Qr.reduce((i,r)=>Math.abs(r.mark[0]-Mi[0])<Math.abs(i.mark[0]-Mi[0])?r:i,Qr[0]),t=Qr[(e.n-1+n+3)%3];vc(Math.max(Dt,ci?1.85:1.55),...t.mark,640)}function fo(n){Dm=n||0,ta("#faces polygon, #points .pin").forEach(e=>e.classList.toggle("over",Number(e.dataset.tower)===Dm))}function zm(){is.innerHTML=_t.map(n=>'<div class="pin-wrap" id="mark'+n.n+'"><button class="pin" data-act="tower:'+n.n+'" data-tower="'+n.n+'" aria-label="\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u043E\u0440\u043F\u0443\u0441 '+n.n+'">\u041A\u043E\u0440\u043F\u0443\u0441 '+n.n+"<i>"+Me("Plus")+"</i></button></div>").join("")}var En=new Map,$e=null,km=()=>{let[n,e]=[...En.values()];return Math.hypot(n[0]-e[0],n[1]-e[1])};xr.addEventListener("pointerdown",n=>{n.button===0&&(cancelAnimationFrame(jn),xr.setPointerCapture(n.pointerId),En.set(n.pointerId,[n.clientX,n.clientY]),En.size===1?$e={x:n.clientX,y:n.clientY,c:Mi.slice(),z:Dt,t:+n.target.dataset.tower,p:n.target.dataset.place,moved:!1}:En.size===2&&($e.start=km(),$e.z=Dt,$e.moved=!0))});xr.addEventListener("pointermove",n=>{if(!En.has(n.pointerId))return;if(En.set(n.pointerId,[n.clientX,n.clientY]),En.size>1){Dt=Xt($e.z*km()/$e.start,1,3),oo();return}if($e.start)return;let e=n.clientX-$e.x,t=n.clientY-$e.y;if($e.orbit||Dt===1&&innerWidth/innerHeight>1.1&&Math.abs(e)>28){$e.orbit?(ce==null?void 0:ce.mode)==="estate"&&ce.rotate(($e.prevX-n.clientX)*.006,(n.clientY-$e.prevY)*.003):($e.orbit=!0,$e.moved=!0,Fd()),$e.prevX=n.clientX,$e.prevY=n.clientY;return}Math.abs(e)+Math.abs(t)>5&&($e.moved=!0),$e.moved&&(fo(0),xr.classList.add("dragging"),Mi=[$e.c[0]-e/ei,$e.c[1]-t/ei],oo())});function Bm(n){En.delete(n.pointerId),!(!$e||En.size)&&(xr.classList.remove("dragging"),!$e.moved&&n.type==="pointerup"?$e.t?Fi("tower:"+$e.t):$e.p!==void 0&&Fi("place:"+$e.p):Dt===1&&innerWidth/innerHeight<.95&&po(!0),$e=null)}xr.addEventListener("pointerup",Bm);xr.addEventListener("pointercancel",Bm);xr.addEventListener("wheel",n=>{n.preventDefault();let e=Xt(Dt*Math.exp(-n.deltaY*.0015),1,3),t=(1/Dt-1/e)/Od();vc(e,Mi[0]+(n.clientX-innerWidth/2)*t,Mi[1]+(n.clientY-innerHeight/2)*t,110)},{passive:!1});function Hi(n,e){clearTimeout(ao),cancelAnimationFrame(jn),ns=!1,zi.classList.remove("opening","focusmode","garage","firstLook","approach","inspecting"),an=!1,Yr=!1,Ue=n,zi.dataset.view=Ue,jt.setAttribute("aria-label",e),Tn.hidden=!0,is.className="",jt.innerHTML=is.innerHTML=bi.innerHTML="",io.innerHTML="",hi.open&&hi.close(),_r="",ho(e)}var lo=Le("#hall"),ia=Le("#entrance"),cc=[[.321,.563],[.612,.486],[.828,.551]],xc=.577,fc=null;function yc(){let n=innerWidth,e=innerHeight,t=Math.max(n/no,e/ro),i=no*t,r=ro*t,s=Xt(n/2-xc*i,n-i,0),a=(e-r)*.5;ia.style.cssText="width:"+i+"px;height:"+r+"px;left:"+s+"px;top:"+a+"px",lo.classList.toggle("draggable",i-n>45);for(let o=0;o<3;o++){let[l,c]=cc[o],h=Le("#spot"+o);if(!h)continue;let d=s+i*l,u=a+r*c,p=o===1?101:n>850?90:27;h.style.left=Xt(d,p,n-p)+"px",h.style.top=u+"px",h.hidden=d<p-75||d>n-p+75}}function Ed(n){let e=(innerWidth/2-parseFloat(ia.style.left))/parseFloat(ia.style.width),t=cc.reduce((a,[o],l)=>Math.abs(o-e)<Math.abs(cc[a][0]-e)?l:a,0),i=cc[(t+n+3)%3][0],r=performance.now();cancelAnimationFrame(jn);let s=a=>{let o=Mr?1:1-(1-Xt((a-r)/510,0,1))**3;xc=e+(i-e)*o,yc(),o<1&&(jn=requestAnimationFrame(s))};jn=requestAnimationFrame(s)}lo.addEventListener("pointerdown",n=>{if(n.button!==0)return;let e=parseFloat(ia.style.width);cancelAnimationFrame(jn),lo.setPointerCapture(n.pointerId),fc={x:n.clientX,center:(innerWidth/2-parseFloat(ia.style.left))/e,w:e}});lo.addEventListener("pointermove",n=>{if(!fc)return;let{w:e,x:t,center:i}=fc;xc=Xt(i+(t-n.clientX)/e,innerWidth/2/e,1-innerWidth/2/e),yc()});lo.addEventListener("lostpointercapture",()=>fc=null);function f2(){Hi("lobby","\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438 Riva Park"),ce==null||ce.hide(),Ct=-1,yr=!1,xc=.577,jt.innerHTML='<div class="intro arrival">'+Bi("\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0438 \u0443 \u0432\u043E\u0434\u044B")+"<h1>\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438</h1>"+be("about","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435"+Me("ArrowUpRight"),"aboutlink")+'</div><div class="hall-swipe">'+zt("look:-1","ChevronLeft","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u0441\u043B\u0435\u0432\u0430")+zt("look:1","ChevronRight","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F \u0441\u043F\u0440\u0430\u0432\u0430")+"</div>",is.innerHTML=[["lounge","\u041B\u0430\u0443\u043D\u0436"],["lift","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436"],["service","\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 24/7"]].map(([n,e],t)=>'<div class="spot" id="spot'+t+'" style="--i:'+t+'">'+be(n,t===1?Me("Elevator")+e+"<i>"+Me("ArrowRight")+"</i>":"<i>"+Me("Plus")+"</i><span>"+e+"</span>","glass detailspot "+(t===1?"lift":"miniSpot"),e)+"</div>").join(""),bi.innerHTML=Nd(),on(!1),yc()}var Jr=-1,Ad=-1,hc,Ke,uc=-1,Cd=n=>"00:"+String(Math.floor(n)).padStart(2,"0");function Rd(n=!1){Hi("film","\u041E\u0442 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u0438\u0440\u043F\u0438\u0447\u0430 \u0434\u043E Riva Park"),Ct=-1,Jr=-1,hc=null,Ad=uc=-1,jt.innerHTML='<section class="filmcopy"><div class="eyebrow" id="chapterCount"></div><h1 id="chapterTitle"></h1><p id="chapterText"></p></section>',bi.innerHTML='<nav class="cinema interactive" aria-label="\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E Riva Park"><div class="timeline">'+zt("pauseFilm","Pause","\u041F\u0430\u0443\u0437\u0430")+'<time id="elapsed">00:00</time><input type="range" aria-label="\u0412\u0440\u0435\u043C\u044F \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u0438 \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0430\u0445" id="scrub" min="0" max="'+Zs+'" step=".01" value="0"><time>'+Cd(Zs)+"</time>"+be("inspectFilm",Me("Rotate3d")+"<span>\u041E\u0441\u043C\u043E\u0442\u0440</span> 4D","glass pill inspectButton","\u041E\u0441\u043C\u043E\u0442\u0440 4D")+'</div><div class="jump">'+Hn.map((i,r)=>be("jump:"+r,"<i></i><span>"+i[2]+"</span>","",i[1]+", "+Cd(i[0]))).join("")+"</div></nav>",Ke={mode:Le(".inspectButton"),slider:Le("#scrub"),title:Le("#chapterTitle"),count:Le("#chapterCount"),text:Le("#chapterText"),pause:Le(".timeline button"),buttons:ta(".jump button"),time:Le("#elapsed"),back:Le("#horizon"),copy:Le(".filmcopy")};let e;Ke.slider.addEventListener("pointerdown",()=>{ce!=null&&ce.film&&(e=ce.paused,ce.filmTime(ce.time,!0))});function t(){ce!=null&&ce.film&&e!==void 0&&(ce.filmTime(+Ke.slider.value,e),e=void 0)}Ke.slider.addEventListener("pointerup",t),Ke.slider.addEventListener("pointercancel",t),Ke.slider.addEventListener("lostpointercapture",t),Ke.slider.oninput=()=>{ce!=null&&ce.film&&ce.filmTime(+Ke.slider.value,ce.paused)},Hm(0),An({inspect:n}).catch(i=>{console.warn("3D",i),Ue==="film"&&es()})}function Hm(n){var s,a;if(Ue!=="film")return;let e=0;for(;e<Hn.length-1&&n>=Hn[e+1][0];)e++;if(e!==Jr){Jr=e;let o=Hn[e];Ke.title.textContent=o[1],Ke.count.textContent="\u0421\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u043E   /   0"+(e+1)+" \u0438\u0437 0"+Hn.length,Ke.text.textContent=o[3],Ke.buttons.forEach((l,c)=>{l.setAttribute("aria-current",c===Jr?"step":"false"),l.classList.toggle("seen",c<Jr)}),Mr||(a=(s=Ke.copy).animate)==null||a.call(s,[{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:540,easing:"ease-out"})}Math.floor(n)!==Ad&&(Ad=Math.floor(n),Ke.time.textContent=Cd(n));let t=!!(ce!=null&&ce.inspecting);t!==Ke.inspect&&(Ke.inspect=t,zi.classList.toggle("inspecting",t),Ke.mode.setAttribute("aria-pressed",String(t)),Ke.mode.innerHTML=t?Me("Play")+"\u041A \u0440\u043E\u043B\u0438\u043A\u0443":Me("Rotate3d")+"<span>\u041E\u0441\u043C\u043E\u0442\u0440</span> 4D",Ke.mode.ariaLabel=Ke.mode.title=t?"\u0412\u0435\u0440\u043D\u0443\u0442\u044C\u0441\u044F \u043A \u0440\u043E\u043B\u0438\u043A\u0443":"\u041E\u0441\u043C\u043E\u0442\u0440 4D",t?(io.innerHTML='<div class="tool-stack">'+zt("zoom:1","Plus","\u041F\u0440\u0438\u0431\u043B\u0438\u0437\u0438\u0442\u044C")+zt("zoom:-1","Minus","\u041E\u0442\u0434\u0430\u043B\u0438\u0442\u044C")+zt("reset","RotateCcw","\u0418\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441","reset")+"</div>",ho("\u041E\u0441\u043C\u043E\u0442\u0440 4D. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430. \u041F\u043E\u043B\u0437\u0443\u043D\u043E\u043A \u043C\u0435\u043D\u044F\u0435\u0442 \u044D\u0442\u0430\u043F \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430.")):io.innerHTML=""),t?Ke.text.textContent="\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043F\u043E\u0432\u043E\u0440\u043E\u0442\u0430. \u041C\u0435\u043D\u044F\u0439\u0442\u0435 \u0432\u0440\u0435\u043C\u044F \u043D\u0430 \u0448\u043A\u0430\u043B\u0435 \u0432\u043D\u0438\u0437\u0443.":hc!==(ce==null?void 0:ce.paused)&&(Ke.text.textContent=Hn[e][3]);let i=!!(ce!=null&&ce.paused);hc!==i&&(hc=i,Ke.pause.innerHTML=Me(i?"Play":"Pause"),Ke.pause.title=Ke.pause.ariaLabel=i?"\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C":"\u041F\u0430\u0443\u0437\u0430");let r=Xt((11.3-n)/2.25,0,1);r!==uc&&(uc=r,Ke.back.style.setProperty("--dawn",uc)),Ke.slider.value=n,Ke.slider.style.setProperty("--done",(n/Zs*100).toFixed(2)+"%")}function m2(n){let[e,t,i,r]=Oa[n-1];Hi("sports",e+" \u043D\u0430 \u043A\u0440\u044B\u0448\u0435 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n),Ct=-1,jt.innerHTML=Xn("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<section class="intro compact roofTitle">'+Bi("\u041A\u0440\u044B\u0448\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n)+"<h2>"+e+"</h2><p>"+r+" \xB7 "+i+"</p>"+be("roofInfo:"+n,Me("Info")+"\u041E \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435","glass pill")+"</section>",bi.innerHTML=uo(Oa.map(([s],a)=>["sports:"+(a+1),"Circle",s,a+1===n])),on(),An({court:n})}function g2(n){let[e,t,i,r]=Oa[n-1];return ki("\u041A\u0440\u044B\u0448\u0430 \u043A\u043E\u0440\u043F\u0443\u0441\u0430 "+n,e)+"<h3>"+i+" \xB7 "+r+"</h3><p>"+t+'</p><h3 class="spaced">\u041D\u0430\u0434 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u043E\u043C</h3><p class="description">\u041F\u043E \u043F\u0435\u0440\u0438\u043C\u0435\u0442\u0440\u0443 \u043F\u0440\u043E\u0445\u043E\u0434\u044F\u0442 \u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0435 \u0441\u0435\u0442\u043A\u0438. \u041F\u043E \u0443\u0433\u043B\u0430\u043C \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B \u0441\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A\u0438, \u043F\u043E \u043A\u0440\u0430\u044F\u043C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438 \u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u044B \u043C\u0435\u0441\u0442\u0430 \u0434\u043B\u044F \u043E\u0442\u0434\u044B\u0445\u0430. \u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C, \u0447\u0442\u043E\u0431\u044B \u0440\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0440\u0430\u0437\u043C\u0435\u0442\u043A\u0443 \u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u0438\u0435.</p><div class="architecture">'+Oa.map(([s],a)=>be("sports:"+(a+1),"\u041A\u043E\u0440\u043F\u0443\u0441 "+(a+1)+"<span>"+s+"</span>"+Me(a===n-1?"Eye":"ArrowUpRight"))).join("")+"</div>"+be("tower:"+n,Me("Building2")+"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436 \u0432 \u043A\u043E\u0440\u043F\u0443\u0441\u0435 "+n,"solid dark callout")+'<p class="note">\u041A\u043E\u043D\u0446\u0435\u043F\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C. \u0420\u0430\u0437\u043C\u0435\u0440\u044B \u0438\u0433\u0440\u043E\u0432\u044B\u0445 \u0437\u043E\u043D \u0443\u0441\u043B\u043E\u0432\u043D\u044B.</p>'}function es(n=!1){Hi("overview","\u041E\u0431\u0437\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430"),ce==null||ce.hide(),Ct=-1,yr=!1,Nm(),zm(),on(),n&&zi.classList.add("firstLook"),jt.innerHTML='<div class="intro">'+Bi("\u0420\u0435\u0437\u0438\u0434\u0435\u043D\u0446\u0438\u0438 \u0443 \u0432\u043E\u0434\u044B")+"<h1>Riva Park</h1>"+na("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u0440\u043F\u0443\u0441 \u0434\u043B\u044F \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430")+'</div><div class="swipe">'+zt("move:-1","ChevronLeft","\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441")+zt("move:1","ChevronRight","\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u043A\u043E\u0440\u043F\u0443\u0441")+"</div>",jt.innerHTML+=be("film",Me("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","glass pill replayFilm"),bi.innerHTML=Nd(),po(),fo(0)}function v2(){return Td||(Td=Promise.resolve().then(()=>(Em(),Tm)).then(({Stage:n})=>ce=new n(u2,{click:Fi,pinPosition:Om,hover:T2,rooms:M2,room:b2,frame:Hm,finish:()=>es()}))),Td}var Um=0;async function An(n={}){let e=Ue,t=++Um;ce||await v2(),!(e!==Ue||t!==Um)&&(Ue==="tower"&&!ns&&(n.play=!1),ce.show({view:Ue,b:Ut,f:It,home:ft,place:Ct,room:Zr,...n}),Ue==="tower"&&Yr&&ce.facade(!0))}function Fd(n=-1){if(n===1)return Vm(1,0);Hi("estate","\u041C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430"),Ct=n,yr=!0,Ct<0&&zm(),jt.innerHTML=(Ct>=0?Xn("\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B"):"")+'<div class="intro compact">'+Bi(Ct<0?"3D-\u043C\u043E\u0434\u0435\u043B\u044C":"Riva Park")+"<h2>"+(Ct<0?"\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B":ks[Ct].title)+"</h2>"+na("\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C","Rotate3d")+"</div>",jt.innerHTML+=be("sports:1",Me("ArrowUpRight")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","glass pill roofLink"),bi.innerHTML=Nd(),on(),An()}var dc=["A","B","C"];function Vm(n,e){Hi("estate","\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433, \u0443\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+n),Ct=1,eo=n,Oi=e,yr=!0,zi.classList.add("garage"),on(),jt.innerHTML=Xn("\u0412\u0435\u0441\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B")+'<div class="deckSelector glass interactive" aria-label="\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430">'+[1,2,3].map(t=>be("deck:"+t,"\u2212"+t,eo===t?"current":"","\u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+t)).join("")+'</div><div class="intro compact"><div id="deckTitle"></div><button class="pill glass parkingInfo" data-act="place:1">'+Me("Info")+"\u041E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0435</button></div>",Gm(),An({deck:eo,zone:Oi})}function Gm(){let n=(eo-1)*120+Math.max(0,Oi-1)*40+1;Le("#deckTitle").innerHTML=Bi("\u041F\u0430\u0440\u043A\u0438\u043D\u0433 \xB7 \u0423\u0440\u043E\u0432\u0435\u043D\u044C \u2212"+eo)+"<h2>"+(Oi?"\u0417\u043E\u043D\u0430 "+dc[Oi-1]+" \xB7 \u041A\u043E\u0440\u043F\u0443\u0441 "+Oi:"360 \u043C\u0435\u0441\u0442")+"</h2><p>"+(Oi?"\u041C\u0435\u0441\u0442\u0430 "+n+"\u2013"+(n+39)+" \xB7 4 \u0441 \u0437\u0430\u0440\u044F\u0434\u043A\u043E\u0439":"120 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 \xB7 12 \u0441 \u0437\u0430\u0440\u044F\u0434\u043A\u043E\u0439")+"</p>",is.innerHTML=Oi?"":dc.map((e,t)=>'<div class="pin-wrap garagePin" id="mark'+(t+1)+'">'+be("zone:"+(t+1),e,"glass circle","\u0417\u043E\u043D\u0430 "+e+", \u043A\u043E\u0440\u043F\u0443\u0441 "+(t+1))+"</div>").join(""),bi.innerHTML=uo([["zone:0","LayoutGrid","\u0412\u0441\u0435 \u0437\u043E\u043D\u044B",!Oi],...dc.map((e,t)=>["zone:"+(t+1),"Car","\u0417\u043E\u043D\u0430 "+e,Oi===t+1])])}function x2(n){Oi=n,Gm(),ce==null||ce.garageZone(n),ho(Le("#deckTitle").textContent)}function Wm(n,e=!1){Kr=n,Ct=-1;let t=Js[n];Hi("build","\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430. "+t.title),an=e&&n<Js.length-1,jt.innerHTML=Xn("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<div class="intro compact buildingStory">'+Bi("\u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F \xB7 \u042D\u0442\u0430\u043F "+(n+1)+" \u0438\u0437 6")+"<h2>"+t.title+"</h2><p>"+t.text+'</p><div class="row">'+be("report",Me("Info")+"\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435","glass pill")+(Kr===5?be("estate","\u041A\u0432\u0430\u0440\u0442\u0430\u043B \u0432 3D","solid"):be("playBuild",Me(an?"Pause":"Play")+(an?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437"),"glass pill auto"))+"</div></div>",bi.innerHTML='<nav class="stages interactive" aria-label="\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430">'+Js.map((i,r)=>be("build:"+r,"<i></i>"+i.name,r===n?"current":r<n?"before":"")).join("")+"</nav>",on(),An({phase:Kr}),jm()}function jm(){clearTimeout(ao),an&&(ao=setTimeout(()=>{Ue==="build"&&an&&Wm(Kr+1,!0)},6500))}function Xm(){an=!an,Le(".auto").innerHTML=Me(an?"Pause":"Play")+(an?"\u041F\u0430\u0443\u0437\u0430":"\u0410\u0432\u0442\u043E\u043F\u043E\u043A\u0430\u0437"),jm()}function y2(){let n=Js[Kr];return ki("\u042D\u0442\u0430\u043F "+(Kr+1)+" \u0438\u0437 6",n.title)+"<p>"+n.text+'</p><p class="description">'+n.detail+'</p><h3 class="spaced">\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430</h3><div class="architecture">'+Js.map((e,t)=>be("build:"+t,Me(t===Kr?"Eye":"Layers")+e.title)).join("")+'</div><p class="note">\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C \u0440\u0430\u0431\u043E\u0442 \u0432 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 Riva Park. \u0421\u0440\u043E\u043A\u0438 \u0438 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u0433\u043E\u0442\u043E\u0432\u043D\u043E\u0441\u0442\u044C \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0435 \u043E\u0442\u0440\u0430\u0436\u0430\u0435\u0442.</p>'}function _2(){return'<div class="benefits">'+Af.map(([n,e,t],i)=>'<div class="benefit" style="--i:'+i+'">'+Ud(n)+"<div><h3>"+e+"</h3><p>"+t+"</p></div></div>").join("")+be("skip","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436","solid")+"</div>"}var ts=()=>_t[Ut-1].levels;function Pd(n,e=!0){Ue==="overview"&&(yr=!1),Ue==="estate"&&(yr=!0);let t=Ue==="overview",i=Qr[n-1],r=t?[($a+ei*i.mark[0])/innerWidth,(Qa+ei*(ci?i.mark[1]:591-i.levels*15.3))/innerHeight,i.levels*(ci?33:31)*ei/innerHeight]:null;Ut=n,It=Xt(It,1,ts()),Hi("tower","\u041A\u043E\u0440\u043F\u0443\u0441 "+Ut),ns=e,on(!1),t&&e&&zi.classList.add("approach"),jt.innerHTML=Xn("\u041A \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0443")+'<div class="intro compact">'+Bi("Riva Park")+"<h2>\u041A\u043E\u0440\u043F\u0443\u0441 "+Ut+"</h2><p>"+ts()+" \u044D\u0442\u0430\u0436\u0435\u0439 \xB7 "+Nl(ts()*4)+'</p><div class="row">'+be("facade",Me("Building2")+"<span>\u0424\u0430\u0441\u0430\u0434</span>","glass pill facade","\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0444\u0430\u0441\u0430\u0434")+be("replay",Me("Play")+"\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C","glass pill replay","\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E")+'</div></div><div id="floorBox"></div>',e?(zi.classList.add("opening"),Le("#floorBox").innerHTML=_2(),ao=setTimeout(()=>{Ue==="tower"&&ns&&mc()},Mr?5300:7200)):mc(),An({play:e,anchor:r})}function mc(){clearTimeout(ao),ns=!1,zi.classList.remove("opening"),ce==null||ce.finishOpening();let n=Le("#floorBox");n&&(n.innerHTML='<div class="levels"><h3>\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u0442\u0430\u0436</h3><div class="floorlist interactive">'+Array.from({length:ts()},(e,t)=>ts()-t).map(e=>be("floor:"+e,e,"level","\u042D\u0442\u0430\u0436 "+e)).join("")+"</div></div>",bi.innerHTML=na("\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u044D\u0442\u0430\u0436 \u0434\u043E\u043C\u0430","MousePointer2"),ho("\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u044D\u0442\u0430\u0436 \u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u043B\u0438 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435"))}function Ld(n){let e=Ue==="tower"&&!Mr;It=Xt(n,1,ts()),Hi("floor","\u041A\u043E\u0440\u043F\u0443\u0441 "+Ut+", \u044D\u0442\u0430\u0436 "+It),on(),is.classList.toggle("separating",e),jt.innerHTML=Xn("\u041A \u043A\u043E\u0440\u043F\u0443\u0441\u0443")+'<div class="intro compact">'+Bi("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ut)+'<div class="row"><h2>\u042D\u0442\u0430\u0436 '+It+'</h2><div class="row step">'+zt("floor:"+(It-1),"ChevronDown","\u042D\u0442\u0430\u0436 \u043D\u0438\u0436\u0435","prev")+zt("floor:"+(It+1),"ChevronUp","\u042D\u0442\u0430\u0436 \u0432\u044B\u0448\u0435","next")+"</div></div><p>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443, \u0447\u0442\u043E\u0431\u044B \u0432\u043E\u0439\u0442\u0438</p></div>",Le(".prev").disabled=It===1,Le(".next").disabled=It===ts(),is.innerHTML=or.map((t,i)=>{let r=yn(Ut,It,i);return'<div class="pin-wrap flatmark" id="mark'+(i+1)+'">'+be("home:"+r.num,"<strong>"+r.areaText+"</strong><span>\u2116 "+r.num+" \xB7 "+r.label+'</span><span class="finishLabel">'+r.design.name+"</span>","flatpin glass")+"</div>"}).join(""),bi.innerHTML=na("\u041F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043F\u043B\u0430\u043D","Rotate3d"),An()}function M2(n){bi.innerHTML=uo(n.map(({name:e,icon:t},i)=>["room:"+i,t,e,pc===i]))}function b2(n){var r;pc=n;let e=ta('#bottom [data-act^="room:"]');e.forEach((s,a)=>{s.classList.toggle("active",a===n),s.setAttribute("aria-pressed",String(a===n))});let t=e[n];if(!t)return;ho(t.textContent);let i=t.parentNode;i.scrollWidth>i.clientWidth&&((r=i.scrollTo)==null||r.call(i,{left:t.offsetLeft-(i.clientWidth-t.clientWidth)/2,behavior:Mr?"instant":"smooth"}))}function to(n,e=!1){ft=Fn[n-1],Ut=ft.b,It=ft.f,e||(pc=0),Zr=pc,Hi("walk","\u0412\u043D\u0443\u0442\u0440\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u2116 "+n),on(),jt.innerHTML=Xn("\u041A \u044D\u0442\u0430\u0436\u0443")+'<div class="intro compact residence">'+Bi("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ut+" \xB7 \u042D\u0442\u0430\u0436 "+It)+"<h2>\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n+"</h2><p>"+ft.name+" \xB7 "+ft.areaText+" \xB7 \xAB"+ft.design.name+'\xBB</p><div class="row">'+be("finish",Me("SwatchBook")+"\u041E\u0442\u0434\u0435\u043B\u043A\u0430","glass pill")+be("plan",Me("LandPlot")+"\u041F\u043B\u0430\u043D","glass pill")+zt("fav:"+n,"Heart","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","star")+'</div></div><div class="walkguide glass">'+Me("Footprints")+"<span>\u0422\u044F\u043D\u0438\u0442\u0435 \u0434\u043B\u044F \u043E\u0431\u0437\u043E\u0440\u0430 \xB7 \u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043F\u043E\u043B, \u0447\u0442\u043E\u0431\u044B \u043F\u0440\u043E\u0439\u0442\u0438</span></div>",io.insertAdjacentHTML("beforeend",zt("help","CircleHelp","\u041A\u0430\u043A \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","walkhelp")),co(),An()}function w2(){let{num:n}=ft;Hi("home","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n),on(),jt.innerHTML=Xn("\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="intro compact apartment">'+Bi("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ut+" \xB7 \u042D\u0442\u0430\u0436 "+It)+"<h2>\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+n+"</h2><p>"+ft.name+" \xB7 "+ft.areaText+"</p><p>\u0412\u0438\u0434 "+ft.view.toLowerCase()+'</p><div class="row">'+be("inside",Me("Footprints")+"\u0412\u043E\u0439\u0442\u0438 \u0432 3D","solid")+zt("fav:"+n,"Heart","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","star")+"</div></div>",bi.innerHTML=na("\u0412\u0440\u0430\u0449\u0430\u0439\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043C\u044B\u0448\u044C\u044E \u0438\u043B\u0438 \u043F\u0430\u043B\u044C\u0446\u0435\u043C","Rotate3d"),co(),An()}var Id=!1,qm="";function S2(n){Ue!=="tour"&&(Id=_r==="styles",qm=Ue),Zr=n,Hi("tour","\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430, "+(Zr===0?"\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F":"\u0441\u043F\u0430\u043B\u044C\u043D\u044F")),on(),jt.innerHTML=Xn(Id?"\u041A \u043E\u0442\u0434\u0435\u043B\u043A\u0435":"\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="intro compact">'+Bi("\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \xB7 360\xB0")+"<h2>"+(Zr===0?"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F":"\u0421\u043F\u0430\u043B\u044C\u043D\u044F")+"</h2>"+na("\u041F\u043E\u0442\u044F\u043D\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","MoveHorizontal")+"</div>",bi.innerHTML=uo([["tour:0","Sofa","\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F",Zr===0],["tour:1","BedDouble","\u0421\u043F\u0430\u043B\u044C\u043D\u044F",Zr===1]]),An()}function T2(n,e,t){Tn.hidden=!0,Ue==="estate"&&Ct!==1&&fo(n),Ue==="estate"&&Ct===1&&n&&e&&(Tn.innerHTML="\u0417\u043E\u043D\u0430 "+dc[n-1]+" \xB7 \u041A\u043E\u0440\u043F\u0443\u0441 "+n,Tn.hidden=!1,Tn.style.left=Xt(e,93,innerWidth-93)+"px",Tn.style.top=Math.max(t,70)+"px"),Ue==="floor"&&ta(".flatpin").forEach((i,r)=>i.classList.toggle("over",r+1===n)),Ue==="tower"&&!ns&&(ta(".level").forEach(i=>i.classList.toggle("over",i.dataset.act==="floor:"+n)),n&&e&&(Tn.innerHTML=n+" \u044D\u0442\u0430\u0436 \xB7 4 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B",Tn.hidden=!1,Tn.style.left=Xt(e,85,innerWidth-85)+"px",Tn.style.top=Math.max(t,70)+"px"))}function Ym(){if(hi.open)return zd();Ue==="tour"&&Id?(qm==="walk"?to(ft.num,!0):es(),Dd("styles")):Ue==="tour"||Ue==="home"?to(ft.num,!0):Ue==="walk"?Ld(It):Ue==="floor"?Pd(Ut,!1):Ue==="tower"&&yr||Ue==="estate"&&Ct>=0?Fd():(Ue==="tower"||Ue!=="overview")&&es()}async function E2(){try{if(document.fullscreenElement)await document.exitFullscreen();else if(zi.requestFullscreen)await zi.requestFullscreen();else throw new Error}catch{zi.classList.toggle("focusmode"),Le(".fullscreen").innerHTML=Me(zi.classList.contains("focusmode")?"Minimize":"Maximize")}}function Fi(n){let[e,t]=n.split(":"),i=+t;switch(e){case"film":return Rd();case"jump":ce!=null&&ce.film&&ce.filmTime(Hn[i][0],ce.paused);return;case"inspectFilm":ce!=null&&ce.film&&ce.inspectFilm(!ce.inspecting);return;case"pauseFilm":ce!=null&&ce.inspecting?ce.inspectFilm(!1):ce!=null&&ce.film&&ce.filmTime(ce.time,!ce.paused);return;case"sports":return m2(i);case"area":case"amenity":return ud(e,i);case"lobby":return f2();case"look":return Ed(i);case"switch":return so=i,Jm();case"visit":return Ut=so,yr=!1,Ld(i);case"overview":return es();case"build":return Wm(Number.isFinite(i)?i:0);case"playBuild":return Xm();case"deck":return Vm(i,Oi);case"zone":return x2(i);case"facade":{ns&&mc(),Yr=!Yr,ce==null||ce.facade(Yr);let r=Le(".facade"),s=Yr?"\u0420\u0430\u0437\u0440\u0435\u0437":"\u0424\u0430\u0441\u0430\u0434";r.innerHTML=Me(Yr?"Split":"Building2")+"<span>"+s+"</span>",r.title=r.ariaLabel="\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C "+s.toLowerCase();return}case"compare":return to(yn(Ut,It,(ft.i+1)%4).num);case"collection":return Dd("catalog"),gc("finish",i+1);case"estate":return Fd(Number.isFinite(i)?i:-1);case"tower":return Pd(i);case"floor":return Ld(i);case"home":return to(i);case"plan":return w2();case"room":return ce==null?void 0:ce.goRoom(i);case"inside":return to(ft.num,!0);case"tour":return S2(i);case"skip":return mc();case"replay":return Pd(Ut,!0);case"move":return Fm(i);case"fullscreen":return E2();case"reset":return Ue==="overview"?po(!0):ce==null?void 0:ce.reset();case"zoom":return Ue==="overview"?vc(Xt(Dt+i*.4,1,3),...Mi):ce==null?void 0:ce.zoom(i);case"back":return Ym();case"fav":return d2(i);case"close":return zd();case"filter":return gc(t,Number(n.split(":")[2]));default:return Dd(e,i)}}document.addEventListener("fullscreenchange",()=>{Le(".fullscreen")&&(Le(".fullscreen").innerHTML=Me(document.fullscreenElement?"Minimize":"Maximize"))});document.addEventListener("click",n=>{let e=n.target.closest("[data-act]");e&&!e.disabled&&Fi(e.dataset.act)});document.addEventListener("pointerover",n=>{if(n.pointerType==="touch"||hi.open)return;let e=n.target.closest("[data-tower]");e&&!En.size&&fo(+e.dataset.tower);let t=n.target.closest(".level,.flatpin");if(t&&ce){let i=+t.dataset.act.split(":")[1];ce.highlight(Ue==="tower"?i:Fn[i-1].i+1)}});document.addEventListener("pointerout",n=>{n.target.closest("[data-tower]")&&fo(0),n.target.closest(".level,.flatpin")&&(ce==null||ce.highlight(0))});document.addEventListener("keydown",n=>{if(!hi.open){if(n.key==="Escape"&&(ce!=null&&ce.inspecting)){Fi("inspectFilm");return}if(n.key==="Escape"){Ue==="overview"&&Dt>1?po(!0):Ym();return}if(Ue==="film"){if(n.target.matches("input,button")||n.ctrlKey||n.altKey||n.metaKey)return;if(n.code==="Space"&&(n.preventDefault(),Fi("pauseFilm")),ce!=null&&ce.inspecting){(n.key==="+"||n.key==="=")&&Fi("zoom:1"),n.key==="-"&&Fi("zoom:-1");let e={ArrowUp:[0,.09],ArrowDown:[0,-.09],ArrowRight:[.13,0],ArrowLeft:[-.13,0]}[n.key];if(e){n.preventDefault(),ce.rotate(...e);return}}n.key==="ArrowRight"&&Fi("jump:"+Math.min(Jr+1,Hn.length-1)),n.key==="ArrowLeft"&&Fi("jump:"+Math.max(0,Jr-1));return}if(Ue==="walk"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&(ce!=null&&ce.walkKey(n.code,!0))){n.preventDefault();return}if(Ue==="lobby"){n.key==="ArrowRight"&&Ed(1),n.key==="ArrowLeft"&&Ed(-1);return}if((n.key==="+"||n.key==="=")&&Fi("zoom:1"),n.key==="-"&&Fi("zoom:-1"),n.key.startsWith("Arrow")){let e={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowRight:[1,0],ArrowLeft:[-1,0]}[n.key];if(!e)return;Ue==="overview"&&e[0]?Fm(e[0]):ce==null||ce.rotate(e[0]*.15,e[1]*.08)}}});document.addEventListener("keyup",n=>ce==null?void 0:ce.walkKey(n.code,!1));window.addEventListener("blur",()=>ce==null?void 0:ce.stopWalk());document.addEventListener("visibilitychange",()=>{document.hidden&&(ce==null||ce.stopWalk()),ce!=null&&ce.film&&(ce.reference=0)});window.addEventListener("resize",()=>{if(Ue==="overview"){let n=ci;Nm(),Dt===1||ci!==n?po():oo()}else Ue==="lobby"?yc():ce==null||ce.resize()});function Zm(){location.hash==="#4d"?Rd(!0):Mr||location.hash==="#overview"?es():Rd()}window.addEventListener("hashchange",Zm);Zm();function zd(){hi.open&&hi.close(),_r=""}hi.addEventListener("cancel",()=>_r="");hi.addEventListener("click",n=>{n.target===hi&&zd()});function ki(n,e,t=!1){return'<div class="panel-top">'+(t?be("menu",Me("ChevronLeft")+"\u041C\u0435\u043D\u044E","menureturn"):Bi(n))+be("close",Me("X"),"circle close","\u0417\u0430\u043A\u0440\u044B\u0442\u044C")+'</div><h2 id="modal-heading">'+e+"</h2>"}function A2(){let n=[["about","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435","Info"],["film","\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","Play"],["district","\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430","MapPin"],["sports:1","\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","Circle"],["estate:0","\u0418\u0433\u0440\u043E\u0432\u044B\u0435 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438","Trees"],["build","\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430","Layers3"],["styles","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","SwatchBook"],["lobby","\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438","DoorOpen"],["overview","\u041A\u043E\u0440\u043F\u0443\u0441\u0430","Building2"],["estate","3D-\u043C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430","Box"],["lift","\u0412\u044B\u0431\u043E\u0440 \u044D\u0442\u0430\u0436\u0430","Elevator"],["catalog","\u0412\u044B\u0431\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","LayoutGrid"],["favs","\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435","Heart"]];return ki("Riva Park","\u041C\u0435\u043D\u044E")+'<nav class="sections">'+n.map(([e,t,i])=>be(e,Me(i)+t,"menulink")).join("")+'</nav><div class="subheading">\u0422\u0435\u0440\u0440\u0438\u0442\u043E\u0440\u0438\u044F \u0438 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u044B</div><div class="places">'+ks.map((e,t)=>be("place:"+t,Ud(t)+"<span>"+e.short+"</span>","feature")).join("")+"</div>"}var C2='<div class="metrics"><div><b>3</b>\u043A\u043E\u0440\u043F\u0443\u0441\u0430</div><div><b>168</b>\u043A\u0432\u0430\u0440\u0442\u0438\u0440</div><div><b>3,2 <small>\u043C</small></b>\u043F\u043E\u0442\u043E\u043B\u043A\u0438</div></div>';function R2(){return ki("Riva Park","\u041E \u043F\u0440\u043E\u0435\u043A\u0442\u0435",!0)+'<img class="aboutpic" src="'+Le("#panorama").src+'" alt="\u0412\u0438\u0434 \u043D\u0430 Riva Park \u0441 \u0432\u043E\u0434\u044B">'+C2+'<p>\u0422\u0440\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u043E\u044F\u0442 \u0432\u0434\u043E\u043B\u044C \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439. \u0418\u0437 \u043E\u043A\u043E\u043D \u043A\u0432\u0430\u0440\u0442\u0438\u0440 \u043D\u0430 \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u043E\u0440\u043E\u043D\u0435 \u0432\u0438\u0434\u043D\u0430 \u0440\u0435\u043A\u0430, \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u0439 \u2014 \u043A\u0440\u043E\u043D\u044B \u0434\u0435\u0440\u0435\u0432\u044C\u0435\u0432 \u0438 \u043F\u0430\u0440\u043A. \u0412 \u043A\u0430\u0436\u0434\u043E\u043C \u0434\u043E\u043C\u0435 \u043F\u043E \u0447\u0435\u0442\u044B\u0440\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043D\u0430 \u044D\u0442\u0430\u0436\u0435.</p><div class="architecture">'+_t.map(n=>be("tower:"+n.n,"<b>\u041A\u043E\u0440\u043F\u0443\u0441 "+n.n+"</b><span>"+n.levels+" \u044D\u0442\u0430\u0436\u0435\u0439 \xB7 "+Nl(n.levels*4)+"</span>"+Me("ArrowUpRight"))).join("")+'</div><h3>\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u0430 \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430</h3><p class="description">\u041F\u0435\u0440\u0432\u044B\u0439 \u043A\u043E\u0440\u043F\u0443\u0441 \u043E\u0431\u043B\u0438\u0446\u043E\u0432\u0430\u043D \u0442\u0435\u0440\u0440\u0430\u043A\u043E\u0442\u043E\u0432\u044B\u043C \u043A\u0438\u0440\u043F\u0438\u0447\u043E\u043C. \u041D\u0430 \u0444\u0430\u0441\u0430\u0434\u0430\u0445 \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u0438 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u0434\u043E\u043C\u043E\u0432 \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0435 \u043F\u0440\u043E\u0444\u0438\u043B\u0438 \u0442\u0451\u043C\u043D\u043E\u0433\u043E \u043C\u0435\u0442\u0430\u043B\u043B\u0430 \u043E\u0431\u0440\u0430\u043C\u043B\u044F\u044E\u0442 \u0441\u0442\u0435\u043A\u043B\u043E. \u0412\u0441\u0435 \u0442\u0440\u0438 \u0434\u043E\u043C\u0430 \u0441\u0442\u043E\u044F\u0442 \u043D\u0430 \u043E\u0431\u0449\u0435\u043C \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u0438 \u0441 \u0432\u0445\u043E\u0434\u0430\u043C\u0438 \u0441\u043E \u0441\u0442\u043E\u0440\u043E\u043D\u044B \u0441\u0430\u0434\u0430.</p>'+be("build",Me("Layers")+"\u042D\u0442\u0430\u043F\u044B \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430","solid border callout")+be("film",Me("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","solid border callout")+'<h3 class="spaced">\u0427\u0442\u043E \u0440\u044F\u0434\u043E\u043C \u0441 \u0434\u043E\u043C\u043E\u043C</h3><p class="description">\u0412 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438 \u0440\u0430\u0439\u043E\u043D\u0430 \u2014 \u0434\u0432\u0435 \u0448\u043A\u043E\u043B\u044B \u0438 \u0434\u0432\u0430 \u0434\u0435\u0442\u0441\u043A\u0438\u0445 \u0441\u0430\u0434\u0430. \u0412\u0434\u043E\u043B\u044C \u0431\u0443\u043B\u044C\u0432\u0430\u0440\u0430 \u043D\u0430\u0445\u043E\u0434\u044F\u0442\u0441\u044F \u0441\u0443\u043F\u0435\u0440\u043C\u0430\u0440\u043A\u0435\u0442, \u043F\u043E\u043B\u0438\u043A\u043B\u0438\u043D\u0438\u043A\u0430 \u0438 \u0430\u043F\u0442\u0435\u043A\u0430. \u0414\u0430\u043B\u044C\u0448\u0435, \u0437\u0430 \u043F\u0430\u0440\u043A\u043E\u043C, \u2014 \u0431\u043E\u043B\u044C\u043D\u0438\u0446\u0430 \u0438 \u0440\u043E\u0434\u0434\u043E\u043C. \u041F\u0443\u043D\u043A\u0442\u044B \u0432\u044B\u0434\u0430\u0447\u0438 Wildberries, Ozon \u0438 \u042F\u043D\u0434\u0435\u043A\u0441 \u041C\u0430\u0440\u043A\u0435\u0442\u0430 \u0440\u0430\u0441\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u044B \u043C\u0435\u0436\u0434\u0443 \u0442\u0440\u0435\u043C\u044F \u043F\u0435\u0448\u0435\u0445\u043E\u0434\u043D\u044B\u043C\u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0430\u043C\u0438.</p>'+be("district",Me("MapPin")+"\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430 \u0440\u0430\u0439\u043E\u043D\u0430","solid border callout")+'<h3 class="spaced">\u0414\u0432\u043E\u0440 \u0438 \u043A\u0440\u044B\u0448\u0438</h3><p class="description">\u0414\u0432\u0435 \u0438\u0433\u0440\u043E\u0432\u044B\u0435 \u0437\u043E\u043D\u044B \u0432 \u0441\u0430\u0434\u0443 \u0441\u043E\u0435\u0434\u0438\u043D\u0435\u043D\u044B \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u043E\u0439 \u0434\u043E\u0440\u043E\u0436\u043A\u043E\u0439. \u041D\u0430 \u043A\u0440\u044B\u0448\u0435 \u043F\u0435\u0440\u0432\u043E\u0433\u043E \u043A\u043E\u0440\u043F\u0443\u0441\u0430 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u0438\u0433\u0440\u0430\u0442\u044C \u0432 \u043C\u0438\u043D\u0438-\u0444\u0443\u0442\u0431\u043E\u043B, \u0432\u0442\u043E\u0440\u043E\u0433\u043E \u2014 \u0432 \u0431\u0430\u0441\u043A\u0435\u0442\u0431\u043E\u043B, \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u2014 \u0432 \u0432\u043E\u043B\u0435\u0439\u0431\u043E\u043B.</p>'+be("estate:0",Me("Trees")+"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0438","solid border callout")+be("sports:1",Me("Circle")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","solid border callout")+'<h3 class="spaced">\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0441 \u043E\u0442\u0434\u0435\u043B\u043A\u043E\u0439</h3><p class="description">\u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u043E\u0442 45,6 \u0434\u043E 94,8 \u043C\xB2. \u0412 \u043A\u0443\u0445\u043D\u0435-\u0433\u043E\u0441\u0442\u0438\u043D\u043E\u0439 \u043C\u043E\u0436\u043D\u043E \u0440\u0430\u0437\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043E\u0441\u0442\u0440\u043E\u0432 \u0438 \u0437\u043E\u043D\u0443 \u043E\u0442\u0434\u044B\u0445\u0430, \u0430 \u0432 \u0442\u0440\u0451\u0445\u043A\u043E\u043C\u043D\u0430\u0442\u043D\u043E\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0435 \u0432\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0432\u0442\u043E\u0440\u0443\u044E \u0441\u043F\u0430\u043B\u044C\u043D\u044E \u043F\u043E\u0434 \u0434\u0435\u0442\u0441\u043A\u0443\u044E \u0438\u043B\u0438 \u043A\u0430\u0431\u0438\u043D\u0435\u0442.</p>'+be("styles",Me("SwatchBook")+"\u0421\u0440\u0430\u0432\u043D\u0438\u0442\u044C \u0441\u0442\u0438\u043B\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout")+'<h3 class="spaced">\u041F\u0443\u0442\u044C \u0434\u043E\u043C\u043E\u0439</h3><p class="description">\u0421 \u043D\u0430\u0431\u0435\u0440\u0435\u0436\u043D\u043E\u0439 \u043C\u043E\u0436\u043D\u043E \u043F\u043E\u043F\u0430\u0441\u0442\u044C \u0432 \u0441\u0432\u0435\u0442\u043B\u043E\u0435 \u043B\u043E\u0431\u0431\u0438 \u0441 \u0437\u043E\u043D\u043E\u0439 \u0434\u043B\u044F \u0432\u0441\u0442\u0440\u0435\u0447. \u0418\u0437 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u043E\u0433\u043E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430 \u043B\u0438\u0444\u0442 \u0438\u0434\u0451\u0442 \u043F\u0440\u044F\u043C\u043E \u043D\u0430 \u0436\u0438\u043B\u044B\u0435 \u044D\u0442\u0430\u0436\u0438. \u0412\u043E \u0434\u0432\u043E\u0440\u0435 \u0441 \u0434\u0435\u0442\u0441\u043A\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u043E\u0439 \u043D\u0435\u0442 \u0441\u043A\u0432\u043E\u0437\u043D\u043E\u0433\u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043C\u0430\u0448\u0438\u043D.</p><h3 class="spaced">\u041F\u0430\u0440\u043A\u0438\u043D\u0433 \u043D\u0430 360 \u043C\u0435\u0441\u0442</h3><p class="description">\u041A \u043A\u0430\u0436\u0434\u043E\u043C\u0443 \u043A\u043E\u0440\u043F\u0443\u0441\u0443 \u043F\u0440\u0438\u043B\u0435\u0433\u0430\u0435\u0442 \u0441\u0432\u043E\u044F \u0437\u043E\u043D\u0430 \u043D\u0430 \u0442\u0440\u0451\u0445 \u043F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0445 \u0443\u0440\u043E\u0432\u043D\u044F\u0445. \u0418\u0437 120 \u043C\u0435\u0441\u0442 \u043D\u0430 \u0443\u0440\u043E\u0432\u043D\u0435 12 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u044B \u0437\u0430\u0440\u044F\u0434\u043D\u044B\u043C\u0438 \u0441\u0442\u0430\u043D\u0446\u0438\u044F\u043C\u0438.</p>'+be("place:1",Me("CircleParking")+"\u0423\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043F\u0430\u0440\u043A\u0438\u043D\u0433\u0430","solid border callout")+'<div class="linkrow">'+be("estate",Me("Box")+"\u041C\u043E\u0434\u0435\u043B\u044C \u043A\u0432\u0430\u0440\u0442\u0430\u043B\u0430","solid dark")+be("catalog","\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B","solid border")+'</div><p class="note">Riva Park \u2014 \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442. \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0432\u0438\u0434\u044B \u0438\u0437 \u043E\u043A\u043E\u043D, \u043F\u043B\u043E\u0449\u0430\u0434\u0438 \u0438 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p>'}function Jm(){let n=_t[so-1];Le("#liftOptions").innerHTML='<div class="switches">'+_t.map(e=>be("switch:"+e.n,"\u041A\u043E\u0440\u043F\u0443\u0441 "+e.n,e.n===so?"current":"")).join("")+'</div><div class="liftmeta"><b>'+n.levels+' \u044D\u0442\u0430\u0436\u0435\u0439</b><span>\u041F\u043E 4 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u043D\u0430 \u044D\u0442\u0430\u0436\u0435</span></div><div class="buttonsLift">'+Array.from({length:n.levels},(e,t)=>t+1).map(e=>be("visit:"+e,e,"","\u042D\u0442\u0430\u0436 "+e+", \u043A\u043E\u0440\u043F\u0443\u0441 "+n.n)).join("")+'</div><p class="description">\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u044D\u0442\u0430\u0436, \u0437\u0430\u0442\u0435\u043C \u043D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u0438 \u043E\u0441\u043C\u043E\u0442\u0440\u0438\u0442\u0435 \u0435\u0451 \u0438\u0437\u043D\u0443\u0442\u0440\u0438.</p>'+be("tower:"+n.n,Me("Box")+"\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u043E\u0440\u043F\u0443\u0441 \u0432 3D","solid dark callout")+'<div class="architecture">'+be("place:1",Me("CircleParking")+"\u041F\u043E\u0434\u0437\u0435\u043C\u043D\u044B\u0439 \u043F\u0430\u0440\u043A\u0438\u043D\u0433<span>\u22121, \u22122, \u22123</span>"+Me("ChevronRight"))+"</div>"}function P2(n){let e=n==="service";return ki("\u0413\u0440\u0430\u043D\u0434-\u043B\u043E\u0431\u0431\u0438",e?"\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 24/7":"\u041B\u0430\u0443\u043D\u0436 \u0443 \u043E\u043A\u043D\u0430")+'<div class="detailphoto '+n+'"><img src="'+ia.src+'" alt="'+(e?"\u0421\u0442\u043E\u0439\u043A\u0430 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430":"\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0432 \u043B\u043E\u0431\u0431\u0438")+'"></div>'+(e?'<h3>\u0421\u0442\u043E\u0439\u043A\u0430 \u0443 \u0432\u0445\u043E\u0434\u0430</h3><p class="description">\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442 \u0433\u043E\u0441\u0442\u0435\u0439, \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0432\u044B\u0437\u0432\u0430\u0442\u044C \u0442\u0430\u043A\u0441\u0438 \u0438 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u0435\u0442 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0443. \u0425\u0440\u0430\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0445 \u043F\u043E\u0441\u044B\u043B\u043E\u043A \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043E \u0437\u0430 \u0441\u0442\u043E\u0439\u043A\u043E\u0439, \u0440\u044F\u0434\u043E\u043C \u0441 \u043B\u0438\u0444\u0442\u0430\u043C\u0438.</p><h3 class="spaced">\u0414\u043E\u0441\u0442\u0443\u043F \u0432 \u0434\u043E\u043C</h3><p class="description">\u0416\u0438\u0442\u0435\u043B\u0438 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u044E\u0442 \u0434\u0432\u0435\u0440\u044C \u044D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u044B\u043C \u043A\u043B\u044E\u0447\u043E\u043C. \u0414\u043B\u044F \u0433\u043E\u0441\u0442\u0435\u0439 \u043C\u043E\u0436\u043D\u043E \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0440\u0430\u0437\u043E\u0432\u044B\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A \u0443 \u043A\u043E\u043D\u0441\u044C\u0435\u0440\u0436\u0430.</p>':'<h3>\u0413\u043E\u0441\u0442\u0438\u043D\u0430\u044F \u0434\u043B\u044F \u0436\u0438\u0442\u0435\u043B\u0435\u0439</h3><p class="description">\u041C\u044F\u0433\u043A\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430 \u0443 \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u043D\u043E\u0433\u043E \u043E\u043A\u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0438\u0442 \u043D\u0430 \u043F\u0440\u043E\u0433\u0443\u043B\u043E\u0447\u043D\u0443\u044E \u0430\u043B\u043B\u0435\u044E. \u0417\u0434\u0435\u0441\u044C \u043C\u043E\u0436\u043D\u043E \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u0442\u044C \u0433\u043E\u0441\u0442\u0435\u0439 \u0438\u043B\u0438 \u0434\u043E\u0436\u0434\u0430\u0442\u044C\u0441\u044F \u043C\u0430\u0448\u0438\u043D\u044B. \u0420\u044F\u0434\u043E\u043C \u0441 \u043A\u0440\u0435\u0441\u043B\u0430\u043C\u0438 \u043F\u0440\u0435\u0434\u0443\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u044B \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0434\u043B\u044F \u0437\u0430\u0440\u044F\u0434\u043A\u0438.</p><h3 class="spaced">\u041A\u0430\u043C\u0435\u043D\u044C \u0438 \u0434\u0435\u0440\u0435\u0432\u043E</h3><p class="description">\u0422\u0440\u0430\u0432\u0435\u0440\u0442\u0438\u043D \u043D\u0430 \u0441\u0442\u0435\u043D\u0430\u0445 \u0441\u043E\u0447\u0435\u0442\u0430\u0435\u0442\u0441\u044F \u0441 \u043E\u0440\u0435\u0445\u043E\u0432\u044B\u043C\u0438 \u043F\u0430\u043D\u0435\u043B\u044F\u043C\u0438. \u0414\u043D\u0451\u043C \u0441\u0432\u0435\u0442 \u043F\u043E\u0441\u0442\u0443\u043F\u0430\u0435\u0442 \u0447\u0435\u0440\u0435\u0437 \u043E\u043A\u043D\u0430 \u043F\u043E \u0432\u0441\u0435\u0439 \u0432\u044B\u0441\u043E\u0442\u0435 \u043B\u043E\u0431\u0431\u0438, \u0430 \u0432\u0435\u0447\u0435\u0440\u043E\u043C \u0437\u0430\u0433\u043E\u0440\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0434\u0432\u0435\u0441\u043D\u0430\u044F \u0438\u043D\u0441\u0442\u0430\u043B\u043B\u044F\u0446\u0438\u044F \u0438\u0437 \u0441\u0442\u0435\u043A\u043B\u0430.</p>')+'<div class="linkrow">'+be("lift",Me("Elevator")+"\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u044D\u0442\u0430\u0436","solid dark")+be(e?"lounge":"service",e?"\u041B\u0430\u0443\u043D\u0436":"\u041A\u043E\u043D\u0441\u044C\u0435\u0440\u0436","solid border")+"</div>"}function L2(){return ki("Riva Park","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438",!0)+"<p>\u041D\u0430 \u043A\u0430\u0436\u0434\u043E\u043C \u044D\u0442\u0430\u0436\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u0430. \u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044E, \u0447\u0442\u043E\u0431\u044B \u0443\u0432\u0438\u0434\u0435\u0442\u044C \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B.</p>"+Il.map((n,e)=>'<div class="collection"><h3>'+n.name+"</h3>"+I2(n)+"<p>"+n.mood+"</p>"+be("collection:"+e,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \xB7 "+n.name,"solid border")+"</div>").join("")+be("tour:0",Me("View")+"\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u044C\u0435\u0440\u0430 \u0432 360\xB0","solid dark callout")+'<p class="note">\u041F\u0430\u043D\u043E\u0440\u0430\u043C\u0430 \u0438\u043B\u043B\u044E\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442 \u043E\u0434\u0438\u043D \u043F\u0440\u0438\u043C\u0435\u0440 \u043C\u0435\u0431\u043B\u0438\u0440\u043E\u0432\u043A\u0438. \u0418\u043D\u0442\u0435\u0440\u044C\u0435\u0440 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u043E\u0439 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0432 \u0440\u0435\u0436\u0438\u043C\u0435 \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0438.</p>'}function I2(n){return'<div class="samples '+n.map+'">'+n.materials.map((e,t)=>'<div><i class="swatch texture'+t+'"></i>'+e+"</div>").join("")+"</div>"}function D2(){let n=ft.design,e=[[34.2,18.5,0,6.1,13.6],[37.6,18.4,16.9,6.4,15.5],[30.4,16.8,0,5.6,11.4],[20.1,12.9,0,4.6,8]][ft.i],t=["\u041A\u0443\u0445\u043D\u044F-\u0433\u043E\u0441\u0442\u0438\u043D\u0430\u044F","\u0421\u043F\u0430\u043B\u044C\u043D\u044F","\u0414\u0435\u0442\u0441\u043A\u0430\u044F","\u0412\u0430\u043D\u043D\u0430\u044F","\u041F\u0440\u0438\u0445\u043E\u0436\u0430\u044F \u0438 \u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435"];return ki("\u041A\u043E\u0440\u043F\u0443\u0441 "+Ut+" \xB7 \u042D\u0442\u0430\u0436 "+It,"\u041A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+ft.num)+'<div class="summaryFlat"><strong>'+ft.name+" \xB7 "+ft.areaText+"</strong><span>\u041F\u043E\u0442\u043E\u043B\u043A\u0438 3,2 \u043C \xB7 \u0412\u0438\u0434 "+ft.view.toLowerCase()+"</span></div><h3>\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u044F \xAB"+n.name+'\xBB</h3><p class="description">'+n.mood+'</p><p class="scheme"><i style="background:'+n.accent+'"></i>\u0422\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u2014 '+n.textile+" \xB7 \u0421\u0432\u0435\u0442\u0438\u043B\u044C\u043D\u0438\u043A \xAB"+n.lamp+"\xBB</p>"+be("compare",Me("DoorOpen")+"\u0421\u043E\u0441\u0435\u0434\u043D\u044F\u044F \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0430 \u2116 "+yn(Ut,It,(ft.i+1)%4).num,"solid border")+'<h3 class="spaced">\u041E\u0442\u0434\u0435\u043B\u043A\u0430 \u043E\u0442 \u0437\u0430\u0441\u0442\u0440\u043E\u0439\u0449\u0438\u043A\u0430</h3><p class="description">\u0412 \u0447\u0438\u0441\u0442\u043E\u0432\u0443\u044E \u043E\u0442\u0434\u0435\u043B\u043A\u0443 \u0432\u0445\u043E\u0434\u044F\u0442 \u043E\u043A\u0440\u0430\u0441\u043A\u0430 \u0441\u0442\u0435\u043D, \u043D\u0430\u043F\u043E\u043B\u044C\u043D\u044B\u0435 \u043F\u043E\u043A\u0440\u044B\u0442\u0438\u044F, \u0434\u0432\u0435\u0440\u0438, \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u0441\u0432\u0435\u0442, \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0438 \u0441\u0430\u043D\u0442\u0435\u0445\u043D\u0438\u043A\u0430. \u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u043E\u0431\u0440\u0430\u0437\u0435\u0446, \u0447\u0442\u043E\u0431\u044B \u0443\u0437\u043D\u0430\u0442\u044C \u043F\u043E\u0434\u0440\u043E\u0431\u043D\u043E\u0441\u0442\u0438.</p><div class="finishes '+n.map+'">'+Ef(n).map(([i,r,s,a])=>'<details><summary><i class="swatch texture'+a+'"></i><span>'+i+"<small>"+r+"</small></span>"+Me("ChevronDown")+"</summary><p>"+s+"</p></details>").join("")+'</div><p>\u041A\u0443\u0445\u043E\u043D\u043D\u044B\u0439 \u0433\u0430\u0440\u043D\u0438\u0442\u0443\u0440 \u0438 \u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043A\u0430\u043A \u043E\u043F\u0446\u0438\u044F. \u041C\u0435\u0431\u0435\u043B\u044C, \u0442\u0435\u043A\u0441\u0442\u0438\u043B\u044C \u0438 \u0434\u0435\u043A\u043E\u0440 \u0432 3D \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0432\u0430\u0440\u0438\u0430\u043D\u0442 \u043E\u0431\u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0430.</p><h3 class="spaced">\u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u043F\u043E\u043C\u0435\u0449\u0435\u043D\u0438\u0439</h3><dl class="areas">'+e.map((i,r)=>i?"<div><dt>"+t[r]+"</dt><dd>"+i.toFixed(1).replace(".",",")+" \u043C\xB2</dd></div>":"").join("")+'</dl><div class="linkrow">'+be("plan",Me("LandPlot")+"\u041F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0430","solid dark")+be("close","\u0412 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","solid border")+"</div>"+be("styles",Me("SwatchBook")+"\u0412\u0441\u0435 \u043A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout")+'<p class="note">\u041A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u044F Riva Park. \u041F\u043B\u043E\u0449\u0430\u0434\u0438 \u0443\u0441\u043B\u043E\u0432\u043D\u044B\u0435, \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430\u0446\u0438\u044F \u0438 \u0432\u0438\u0434\u044B \u0438\u0437 \u043E\u043A\u043E\u043D \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u044B \u0434\u043B\u044F \u043F\u0440\u0438\u043C\u0435\u0440\u0430.</p>'}function U2(){return ki("\u041F\u0440\u043E\u0433\u0443\u043B\u043A\u0430 \u0432 3D","\u041A\u0430\u043A \u043E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443")+'<div class="instructions">'+[["Hand","\u041E\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C\u0441\u044F","\u0417\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043C\u044B\u0448\u0438 \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u0430\u043B\u044C\u0446\u0435\u043C \u043F\u043E \u044D\u043A\u0440\u0430\u043D\u0443, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043A\u0430\u043C\u0435\u0440\u0443."],["Footprints","\u041F\u0440\u043E\u0439\u0442\u0438","\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u043D\u0430 \u043F\u043E\u043B\u0443. \u041D\u0430 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 W, A, S, D \u0438\u043B\u0438 \u0441\u0442\u0440\u0435\u043B\u043A\u0438."],["DoorOpen","\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u043A\u043E\u043C\u043D\u0430\u0442\u0443","\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u043A\u043E\u043C\u043D\u0430\u0442\u044B \u0432\u043D\u0438\u0437\u0443 \u044D\u043A\u0440\u0430\u043D\u0430. \u041D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u043B\u0435\u043D\u0442\u0443 \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u043E\u043A\u0440\u0443\u0442\u0438\u0442\u044C \u0432 \u0441\u0442\u043E\u0440\u043E\u043D\u0443."],["Scan","\u0420\u0430\u0441\u0441\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0434\u0435\u0442\u0430\u043B\u0438","\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u043A\u043E\u043B\u0451\u0441\u0438\u043A\u043E \u043C\u044B\u0448\u0438, \u0436\u0435\u0441\u0442 \u0434\u0432\u0443\u043C\u044F \u043F\u0430\u043B\u044C\u0446\u0430\u043C\u0438 \u0438\u043B\u0438 \u043A\u043D\u043E\u043F\u043A\u0438 \xAB+\xBB \u0438 \xAB\u2212\xBB. \u041A\u0440\u0443\u0433\u043E\u0432\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u043A\u0430 \u0432\u0435\u0440\u043D\u0451\u0442 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0440\u0430\u043A\u0443\u0440\u0441 \u043A\u043E\u043C\u043D\u0430\u0442\u044B."]].map(([n,e,t])=>"<div>"+Me(n)+"<div><h3>"+e+"</h3><p>"+t+"</p></div></div>").join("")+"</div>"+be("close","\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043F\u0440\u043E\u0433\u0443\u043B\u043A\u0443","solid dark callout")}function N2(n){let e=ks[n],[t,i,r,s]=$f[n];return ki("Riva Park",e.title,!0)+Ud(n,"large")+'<div class="row pagers">'+ks.map((a,o)=>be("place:"+o,Me(a.icon),o===n?"current":"",a.title)).join("")+"</div><h3>"+e.subtitle+'</h3><p class="description">'+e.text+"</p>"+be(n===3?"catalog":"estate:"+n,Me(n===3?"LayoutGrid":"Box")+e.action,"solid dark callout")+'<h3 class="spaced">'+t+'</h3><p class="description">'+i+'</p><h3 class="spaced">'+r+'</h3><p class="description">'+s+"</p>"+(n===0?be("sports:1",Me("Circle")+"\u0421\u043F\u043E\u0440\u0442 \u043D\u0430 \u043A\u0440\u044B\u0448\u0430\u0445","solid border callout")+be("district",Me("MapPin")+"\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430","solid border callout"):"")+(n===1?'<p class="note">\u0421\u0445\u0435\u043C\u0430 \u0438 \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u043C\u0435\u0441\u0442 \u043F\u0440\u0438\u0432\u0435\u0434\u0435\u043D\u044B \u0434\u043B\u044F \u0434\u0435\u043C\u043E\u043D\u0441\u0442\u0440\u0430\u0446\u0438\u043E\u043D\u043D\u043E\u0439 \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0438.</p>':"")+(n===3?be("styles",Me("SwatchBook")+"\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u0438 \u043E\u0442\u0434\u0435\u043B\u043A\u0438","solid border callout"):"")}function Dd(n,e){["district","roofInfo","styles","report","menu","place","favs","about","catalog","lounge","service","lift","finish","help"].includes(n)&&(Ue==="build"&&an&&Xm(),ce==null||ce.stopWalk(),_r=n,hi.dataset.type=n,n==="styles"&&(yi.innerHTML=L2()),n==="report"&&(yi.innerHTML=y2()+be("film",Me("Play")+"\u0421\u0442\u0440\u043E\u0439\u043A\u0430 \u0437\u0430 40 \u0441\u0435\u043A\u0443\u043D\u0434","solid border callout")),n==="district"&&(yi.innerHTML=ki("Riva Park","\u0418\u043D\u0444\u0440\u0430\u0441\u0442\u0440\u0443\u043A\u0442\u0443\u0440\u0430",!0)+Kf(),ud("area",0)),n==="roofInfo"&&(yi.innerHTML=g2(e)),n==="menu"&&(yi.innerHTML=A2()),n==="about"&&(yi.innerHTML=R2()),n==="place"&&(yi.innerHTML=N2(e)),(n==="lounge"||n==="service")&&(yi.innerHTML=P2(n)),n==="finish"&&(yi.innerHTML=D2()),n==="help"&&(yi.innerHTML=U2()),n==="lift"&&(so=Ut,yi.innerHTML=ki("\u041B\u0438\u0444\u0442\u043E\u0432\u043E\u0439 \u0445\u043E\u043B\u043B","\u0412\u044B\u0431\u043E\u0440 \u044D\u0442\u0430\u0436\u0430")+'<div id="liftOptions"></div>',Jm()),(n==="catalog"||n==="favs")&&(n==="catalog"&&(_i={b:0,rooms:0,f:0,finish:0}),yi.innerHTML=ki("Riva Park",n==="favs"?"\u0418\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435":"\u0412\u044B\u0431\u043E\u0440 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B")+(n==="catalog"?'<div id="filters"></div>':'<p class="favdesc">\u0421\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u044B\u0435 \u0432 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B</p>')+'<div id="results"></div>',n==="catalog"&&Km(),kd()),hi.open||hi.showModal(),yi.scrollTop=0,hi.scrollTop=0,Le(".close").focus({preventScroll:!0}))}function gc(n,e){_i[n]=e,n==="b"&&e>0&&_i.f>_t[e-1].levels&&(_i.f=0),Km(),kd()}function Km(){let n=(t,i,r)=>'<div class="selection"><label>'+i+'</label><div class="chips">'+[r,1,2,3].map((s,a)=>be("filter:"+t+":"+a,s,_i[t]===a?"current":"")).join("")+"</div></div>",e=_i.b?_t[_i.b-1].levels:16;Le("#filters").innerHTML=n("b","\u041A\u043E\u0440\u043F\u0443\u0441","\u0412\u0441\u0435")+n("rooms","\u041A\u043E\u043C\u043D\u0430\u0442","\u0412\u0441\u0435")+'<div class="selection"><label for="selectFloor">\u042D\u0442\u0430\u0436</label><div class="select"><select id="selectFloor"><option value="0">\u041B\u044E\u0431\u043E\u0439</option>'+Array.from({length:e},(t,i)=>'<option value="'+(i+1)+'" '+(_i.f===i+1?"selected":"")+">"+(i+1)+"</option>").join("")+"</select>"+Me("ChevronDown")+"</div></div>",Le("#filters").insertAdjacentHTML("beforeend",'<div class="selection"><label for="selectFinish">\u041E\u0442\u0434\u0435\u043B\u043A\u0430</label><div class="select"><select id="selectFinish"><option value="0">\u041B\u044E\u0431\u0430\u044F</option>'+Il.map((t,i)=>'<option value="'+(i+1)+'" '+(_i.finish===i+1?"selected":"")+">"+t.name+"</option>").join("")+"</select>"+Me("ChevronDown")+"</div></div>"),Le("#selectFinish").onchange=t=>gc("finish",Number(t.target.value)),Le("#selectFloor").onchange=t=>gc("f",Number(t.target.value))}function O2(n){let e=n.w*6,t=46.8,i=n.rooms===1?19.5:22.5,r=n.rooms===3?45:i;return'<svg viewBox="-2 -2 '+(e+4)+" "+(t+4)+'" class="mini" aria-hidden="true"><rect width="'+e+'" height="'+t+'" fill="#eee7da" stroke="currentColor" stroke-width="1.8"/><path d="M0 15.6H'+(i-4)+" M16 0V6M16 10V15.6 M"+i+" 16V46.8 "+(n.rooms===3?"M22 15.6H41 M45 16V46.8":"")+'" fill="none" stroke="currentColor" stroke-width="1.3"/><g fill="#c6b294"><path d="M4 20h11v14H4z M'+(r+3)+" 25h5v15h-5z M"+(e-15)+' 2h13v4h-13z"/><circle cx="'+(e-12)+'" cy="12" r="4"/>'+(n.rooms===3?'<rect x="26" y="20" width="12" height="14"/>':"")+'</g><path d="M2 46.8H'+(e-2)+'" stroke="#719096" stroke-width="1.4" stroke-dasharray="9 3"/></svg>'}function kd(){let n=_r==="favs"?[...Wn].map(e=>Fn[e-1]):Fn.filter(e=>Object.keys(_i).every(t=>!_i[t]||_i[t]===(t==="finish"?e.design.index+1:e[t])));Le("#results").innerHTML='<div class="resultbar" aria-live="polite">'+Nl(n.length)+(_r==="catalog"&&Object.values(_i).some(Boolean)?be("catalog","\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C","clear"):"")+"</div>"+(n.length?n.map(e=>'<div class="result">'+be("home:"+e.num,O2(e)+'<span class="property"><b>'+e.label+" \xB7 "+e.areaText+"</b><span>\u041A\u043E\u0440\u043F\u0443\u0441 "+e.b+" \xB7 \u042D\u0442\u0430\u0436 "+e.f+" \xB7 \u2116 "+e.num+'</span><span class="sampleName"><i style="background:'+e.design.accent+'"></i>'+e.design.name+" \xB7 "+e.design.textile+"</span></span>","viewhome","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443 \u2116 "+e.num+" \u0432 3D")+be("fav:"+e.num,Me("Heart"),"circle star","\u0412 \u0438\u0437\u0431\u0440\u0430\u043D\u043D\u043E\u0435")+"</div>").join(""):'<div class="empty">'+Me("Heart")+"<h3>\u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u0432\u0430\u0448\u0438 \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u044B</h3><p>\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043D\u0430 \u0441\u0435\u0440\u0434\u0446\u0435 \u0443 \u043F\u043E\u043D\u0440\u0430\u0432\u0438\u0432\u0448\u0435\u0439\u0441\u044F \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u043A\u0438.</p>"+be("catalog","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0432\u0430\u0440\u0442\u0438\u0440\u0443","solid dark")+"</div>"),co()}if(!Mr&&matchMedia("(hover: hover)").matches){let n=null,e=0,t,i;document.addEventListener("pointermove",r=>{if(r.pointerType==="touch")return;let s=r.target.closest(".glass,.dock,.pin,.choose,.level,.buttonsLift button,.switches button");n&&s!==n&&(n.style.removeProperty("--light-x"),n.style.removeProperty("--light-y")),n=s,s&&(t=r.clientX,i=r.clientY,e||(e=requestAnimationFrame(()=>{if(e=0,!n)return;let a=n.getBoundingClientRect();n.style.setProperty("--light-x",t-a.left+"px"),n.style.setProperty("--light-y",i-a.top+"px")})))},{passive:!0})}Promise.resolve().then(()=>(Lm(),h2)).catch(()=>{});})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
