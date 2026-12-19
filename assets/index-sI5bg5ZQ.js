(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=class{level=2;elapsed=0;frames=0;slow=0;good=0;bad=0;reset(e=this.level){this.level=e,this.elapsed=this.frames=this.slow=this.good=this.bad=0}observe(e){if(e<=0||e>250||(this.elapsed+=e,this.frames++,e>22&&this.slow++,this.elapsed<1500))return;let t=this.slow/this.frames;this.bad=t>.18?this.bad+1:0,this.good=t<.025?this.good+1:0,this.elapsed=this.frames=this.slow=0,this.bad>=2&&this.level>0?this.reset(this.level-1):this.good>=8&&this.level<2&&this.reset(this.level+1)}},t=1.25,n=-4.8,r=[{name:`wheel`,zone:14,radius:8.4,depth:t,colour:7167487},{name:`swing`,zone:9,radius:8,depth:n,colour:0xff418a},{name:`pendulum`,zone:10,radius:10,depth:-8,colour:0xff3978},{name:`waltzer`,zone:11,radius:10,depth:-14,colour:0xff9841},{name:`helter`,zone:12,radius:6.6,depth:-11,colour:0xff852e},{name:`surf`,zone:13,radius:10.8,depth:-9,colour:0xff456d},{name:`sizzler`,zone:3,radius:11.6,depth:-11,colour:0xff418a}],i=e=>r[(e%r.length+r.length)%r.length],a=1.45,o={radius:10.25,lane:1.86},s=a+o.radius,c={radius:10.8,turns:2,rise:9.6},l=1e3,u=1001,d=1002,f=1003,p=1004,m=1005,h=1006,g=1007,_=1008,v=1009,y=1010,b=1011,x=1012,S=1013,C=1014,w=1015,T=1016,E=1017,D=1018,O=1020,k=35902,A=35899,j=1021,M=1022,N=1023,ee=1026,P=1027,te=1028,ne=1029,F=1030,re=1031,ie=1033,I=33776,ae=33777,oe=33778,L=33779,se=35840,ce=35841,le=35842,ue=35843,de=36196,fe=37492,pe=37496,me=37488,he=37489,ge=37490,_e=37491,ve=37808,ye=37809,be=37810,xe=37811,Se=37812,Ce=37813,we=37814,Te=37815,Ee=37816,et=37817,tt=37818,nt=37819,rt=37820,R=37821,it=36492,at=36494,ot=36495,z=36283,st=36284,ct=36285,lt=36286,ut=2300,dt=2301,ft=2302,pt=2303,mt=2400,ht=2401,gt=2402,_t=3200,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=35048,Tt=`300 es`,Et=2e3;function en(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function tn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function nn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function rn(){let e=nn(`canvas`);return e.style.display=`block`,e}var an={};function on(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function sn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=sn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=sn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function cn(...e){let t=e.join(` `);t in an||(an[t]=!0,B(...e))}function ln(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var un={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},fn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),pn=1234567,mn=Math.PI/180,hn=180/Math.PI;function gn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(fn[e&255]+fn[e>>8&255]+fn[e>>16&255]+fn[e>>24&255]+`-`+fn[t&255]+fn[t>>8&255]+`-`+fn[t>>16&15|64]+fn[t>>24&255]+`-`+fn[n&63|128]+fn[n>>8&255]+`-`+fn[n>>16&255]+fn[n>>24&255]+fn[r&255]+fn[r>>8&255]+fn[r>>16&255]+fn[r>>24&255]).toLowerCase()}function _n(e,t,n){return Math.max(t,Math.min(n,e))}function vn(e,t){return(e%t+t)%t}function yn(e,t,n){return(1-n)*e+n*t}function bn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function xn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var H={DEG2RAD:mn,RAD2DEG:hn,generateUUID:gn,clamp:_n,euclideanModulo:vn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:yn,damp:function(e,t,n,r){return yn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(vn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(pn=e);let t=pn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*mn},radToDeg:function(e){return e*hn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:xn,denormalize:bn},U=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this.z=_n(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this.z=_n(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cn.copy(this).projectOnVector(e),this.sub(Cn)}reflect(e){return this.sub(Cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_n(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cn=new W,wn=new Sn,Tn=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return cn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(En.makeScale(e,t)),this}rotate(e){return cn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(En.makeRotation(-e)),this}translate(e,t){return cn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(En.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},En=new Tn,er=new Tn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tr=new Tn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),nr=function(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=rr(e.r),e.g=rr(e.g),e.b=rr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ir(e.r),e.g=ir(e.g),e.b=ir(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return cn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return cn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:er,fromXYZ:tr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}();function rr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ir(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ar,or=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=nn(`canvas`)),ar.width=e.width,ar.height=e.height;let t=ar.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=nn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=rr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(rr(t[e]/255)*255):t[e]=rr(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},sr=0,cr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(lr(r[t].image)):e.push(lr(r[t]))}else e=lr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function lr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?or.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var ur=0,dr=new W,fr=class e extends dn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=u,i=u,a=h,o=_,s=N,c=v,l=e.DEFAULT_ANISOTROPY,d=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ur++}),this.uuid=gn(),this.name=``,this.source=new cr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(dr).x}get height(){return this.source.getSize(dr).y}get depth(){return this.source.getSize(dr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case l:e.x-=Math.floor(e.x);break;case u:e.x=e.x<0?0:1;break;case d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case l:e.y-=Math.floor(e.y);break;case u:e.y=e.y<0?0:1;break;case d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fr.DEFAULT_IMAGE=null,fr.DEFAULT_MAPPING=300,fr.DEFAULT_ANISOTROPY=1;var pr=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_n(this.x,e.x,t.x),this.y=_n(this.y,e.y,t.y),this.z=_n(this.z,e.z,t.z),this.w=_n(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_n(this.x,e,t),this.y=_n(this.y,e,t),this.z=_n(this.z,e,t),this.w=_n(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_n(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mr=class extends dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:h,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pr(0,0,e,t),this.scissorTest=!1,this.viewport=new pr(0,0,e,t),this.textures=[];let r=new fr({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:h,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new cr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},hr=class extends mr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_r=class extends fr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=f,this.minFilter=f,this.wrapR=u,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},vr=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/yr.setFromMatrixColumn(e,0).length(),i=1/yr.setFromMatrixColumn(e,1).length(),a=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xr,e,Sr)}lookAt(e,t,n){let r=this.elements;return Tr.subVectors(e,t),Tr.lengthSq()===0&&(Tr.z=1),Tr.normalize(),Cr.crossVectors(n,Tr),Cr.lengthSq()===0&&(Math.abs(n.z)===1?Tr.x+=1e-4:Tr.z+=1e-4,Tr.normalize(),Cr.crossVectors(n,Tr)),Cr.normalize(),wr.crossVectors(Tr,Cr),r[0]=Cr.x,r[4]=wr.x,r[8]=Tr.x,r[1]=Cr.y,r[5]=wr.y,r[9]=Tr.y,r[2]=Cr.z,r[6]=wr.z,r[10]=Tr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=yr.set(r[0],r[1],r[2]).length(),o=yr.set(r[4],r[5],r[6]).length(),s=yr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),br.copy(this);let c=1/a,l=1/o,u=1/s;return br.elements[0]*=c,br.elements[1]*=c,br.elements[2]*=c,br.elements[4]*=l,br.elements[5]*=l,br.elements[6]*=l,br.elements[8]*=u,br.elements[9]*=u,br.elements[10]*=u,t.setFromRotationMatrix(br),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Et,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new W,br=new vr,xr=new W(0,0,0),Sr=new W(1,1,1),Cr=new W,wr=new W,Tr=new W,Er=new vr,ei=new Sn,ti=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_n(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_n(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Er.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Er,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ei.setFromEuler(this),this.setFromQuaternion(ei,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER=`XYZ`;var ni=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ri=0,ii=new W,ai=new Sn,oi=new vr,si=new W,ci=new W,li=new W,ui=new Sn,di=new W(1,0,0),fi=new W(0,1,0),pi=new W(0,0,1),mi={type:`added`},hi={type:`removed`},gi={type:`childadded`,child:null},_i={type:`childremoved`,child:null},vi=class e extends dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ri++}),this.uuid=gn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new ti,r=new Sn,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new vr},normalMatrix:{value:new Tn}}),this.matrix=new vr,this.matrixWorld=new vr,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ni,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ai.setFromAxisAngle(e,t),this.quaternion.multiply(ai),this}rotateOnWorldAxis(e,t){return ai.setFromAxisAngle(e,t),this.quaternion.premultiply(ai),this}rotateX(e){return this.rotateOnAxis(di,e)}rotateY(e){return this.rotateOnAxis(fi,e)}rotateZ(e){return this.rotateOnAxis(pi,e)}translateOnAxis(e,t){return ii.copy(e).applyQuaternion(this.quaternion),this.position.add(ii.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(di,e)}translateY(e){return this.translateOnAxis(fi,e)}translateZ(e){return this.translateOnAxis(pi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?si.copy(e):si.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ci.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ci,si,this.up):oi.lookAt(si,ci,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),ai.setFromRotationMatrix(oi),this.quaternion.premultiply(ai.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hi),_i.child=e,this.dispatchEvent(_i),_i.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mi),gi.child=e,this.dispatchEvent(gi),gi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,e,li),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ci,ui,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};vi.DEFAULT_UP=new W(0,1,0),vi.DEFAULT_MATRIX_AUTO_UPDATE=!0,vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=class extends vi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},bi={type:`move`},xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Ci={h:0,s:0,l:0},wi={h:0,s:0,l:0};function Ti(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ei=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nr.workingColorSpace){return this.r=e,this.g=t,this.b=n,nr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nr.workingColorSpace){if(e=vn(e,1),t=_n(t,0,1),n=_n(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ti(i,r,e+1/3),this.g=Ti(i,r,e),this.b=Ti(i,r,e-1/3)}return nr.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Si[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return nr.workingToColorSpace(ea.copy(this),e),Math.round(_n(ea.r*255,0,255))*65536+Math.round(_n(ea.g*255,0,255))*256+Math.round(_n(ea.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nr.workingColorSpace){nr.workingToColorSpace(ea.copy(this),t);let n=ea.r,r=ea.g,i=ea.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=nr.workingColorSpace){return nr.workingToColorSpace(ea.copy(this),t),e.r=ea.r,e.g=ea.g,e.b=ea.b,e}getStyle(e=vt){nr.workingToColorSpace(ea.copy(this),e);let t=ea.r,n=ea.g,r=ea.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(wi);let n=yn(Ci.h,wi.h,t),r=yn(Ci.s,wi.s,t),i=yn(Ci.l,wi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ea=new Ei;Ei.NAMES=Si;var ta=class extends vi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},na=new W,ra=new W,ia=new W,aa=new W,oa=new W,sa=new W,ca=new W,la=new W,ua=new W,da=new W,fa=new pr,pa=new pr,ma=new pr,ha=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),na.subVectors(e,t),r.cross(na);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){na.subVectors(r,t),ra.subVectors(n,t),ia.subVectors(e,t);let a=na.dot(na),o=na.dot(ra),s=na.dot(ia),c=ra.dot(ra),l=ra.dot(ia),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,aa)!==null&&aa.x>=0&&aa.y>=0&&aa.x+aa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,aa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,aa.x),s.addScaledVector(a,aa.y),s.addScaledVector(o,aa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(e,t),pa.fromBufferAttribute(e,n),ma.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fa,i.x),a.addScaledVector(pa,i.y),a.addScaledVector(ma,i.z),a}static isFrontFacing(e,t,n,r){return na.subVectors(n,t),ra.subVectors(e,t),na.cross(ra).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return na.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),na.cross(ra).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;oa.subVectors(r,n),sa.subVectors(i,n),la.subVectors(e,n);let s=oa.dot(la),c=sa.dot(la);if(s<=0&&c<=0)return t.copy(n);ua.subVectors(e,r);let l=oa.dot(ua),u=sa.dot(ua);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(oa,a);da.subVectors(e,i);let f=oa.dot(da),p=sa.dot(da);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ca.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ca,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(oa,a).addScaledVector(sa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ga=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(va.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(va.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=va.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,va):va.fromBufferAttribute(r,t),va.applyMatrix4(e.matrixWorld),this.expandByPoint(va);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,va),va.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),eo.subVectors(this.max,Ea),ba.subVectors(e.a,Ea),xa.subVectors(e.b,Ea),Sa.subVectors(e.c,Ea),Ca.subVectors(xa,ba),wa.subVectors(Sa,xa),Ta.subVectors(ba,Sa);let t=[0,-Ca.z,Ca.y,0,-wa.z,wa.y,0,-Ta.z,Ta.y,Ca.z,0,-Ca.x,wa.z,0,-wa.x,Ta.z,0,-Ta.x,-Ca.y,Ca.x,0,-wa.y,wa.x,0,-Ta.y,Ta.x,0];return!ro(t,ba,xa,Sa,eo)||(t=[1,0,0,0,1,0,0,0,1],!ro(t,ba,xa,Sa,eo))?!1:(to.crossVectors(Ca,wa),t=[to.x,to.y,to.z],ro(t,ba,xa,Sa,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,va).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(va).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_a=[new W,new W,new W,new W,new W,new W,new W,new W],va=new W,ya=new ga,ba=new W,xa=new W,Sa=new W,Ca=new W,wa=new W,Ta=new W,Ea=new W,eo=new W,to=new W,no=new W;function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){no.fromArray(e,a);let o=i.x*Math.abs(no.x)+i.y*Math.abs(no.y)+i.z*Math.abs(no.z),s=t.dot(no),c=n.dot(no),l=r.dot(no);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new W,ao=new U,oo=0,so=class extends dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=w,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=xn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),r=xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=xn(t,this.array),n=xn(n,this.array),r=xn(r,this.array),i=xn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},G=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},uo=new ga,fo=new W,po=new W,mo=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?uo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fo.subVectors(e,this.center);let t=fo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(fo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fo.copy(e.center).add(po)),this.expandByPoint(fo.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ho=0,go=new vr,_o=new vi,vo=new W,yo=new ga,bo=new ga,xo=new W,So=class e extends dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=gn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(en(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Tn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return go.makeRotationFromQuaternion(e),this.applyMatrix4(go),this}rotateX(e){return go.makeRotationX(e),this.applyMatrix4(go),this}rotateY(e){return go.makeRotationY(e),this.applyMatrix4(go),this}rotateZ(e){return go.makeRotationZ(e),this.applyMatrix4(go),this}translate(e,t,n){return go.makeTranslation(e,t,n),this.applyMatrix4(go),this}scale(e,t,n){return go.makeScale(e,t,n),this.applyMatrix4(go),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new G(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ga);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(this.boundingBox.min,yo.min),this.boundingBox.expandByPoint(xo),xo.addVectors(this.boundingBox.max,yo.max),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(yo.min),this.boundingBox.expandByPoint(yo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(yo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(yo.min,bo.min),yo.expandByPoint(xo),xo.addVectors(yo.max,bo.max),yo.expandByPoint(xo)):(yo.expandByPoint(bo.min),yo.expandByPoint(bo.max))}yo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xo.fromBufferAttribute(a,t),o&&(vo.fromBufferAttribute(e,t),xo.add(vo)),r=Math.max(r,n.distanceToSquared(xo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let c=new W,l=new W,u=new W,d=new U,f=new U,p=new U,m=new W,h=new W;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new W,y=new W,b=new W,x=new W;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xo.fromBufferAttribute(e,t),xo.normalize(),e.setXYZ(t,xo.x,xo.y,xo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=new W,wo=new W,To=new Tn,Eo=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(wo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||To.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},es=0,ts=class extends dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=gn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ei(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ei().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ns=new W,rs=new W,is=new W,as=new W,os=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),as.copy(this.origin).sub(rs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=as.dot(this.direction),s=-as.dot(is),c=as.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rs).addScaledVector(is,d),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),r=ns.dot(ns)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,F=E-P*D,re=O-ee*A,ie=k-P*A,I=j-ee*N,ae=M-P*N,oe=I*ie-ae*re,L=ne*ae-F*I,se=re*F-ie*ne;if(r){if(oe<0||L<0||se<0)return null}else if((oe<0||L<0||se<0)&&(oe>0||L>0||se>0))return null;let ce=oe+L+se;if(ce===0)return null;let le=te*(oe*D+L*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Ei(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cs=new vr,ls=new os,us=new mo,ds=new W,fs=new W,ps=new W,ms=new W,hs=new W,gs=new W,_s=new W,vs=new W,ys=class extends vi{constructor(e=new So,t=new ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gs.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hs.fromBufferAttribute(s,e),a?gs.addScaledVector(hs,r):gs.addScaledVector(hs.sub(t),r))}t.add(gs)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(i),ls.copy(e.ray).recast(e.near),us.containsPoint(ls.origin)===!1&&(ls.intersectSphere(us,ds)===null||ls.origin.distanceToSquared(ds)>(e.far-e.near)**2)||(cs.copy(i).invert(),ls.copy(e.ray).applyMatrix4(cs),(n.boundingBox===null||ls.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=xs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=xs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=xs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=xs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vs.copy(s),vs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vs);return c<n.near||c>n.far?null:{distance:c,point:vs.clone(),object:e}}function xs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fs),e.getVertexPosition(c,ps),e.getVertexPosition(l,ms);let u=bs(e,t,n,r,fs,ps,ms,_s);if(u){let e=new W;ha.getBarycoord(_s,fs,ps,ms,e),i&&(u.uv=ha.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=ha.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=ha.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ha.getNormal(fs,ps,ms,t.normal),u.face=t,u.barycoord=e}return u}var Ss=class extends fr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=f,l=f,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Cs=class extends so{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new vr,Ts=new vr,Es=[],ec=new ga,tc=new vr,nc=new ys,rc=new mo,ic=class extends ys{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ga),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ec.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(ec)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),rc.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nc.geometry=this.geometry,nc.material=this.material,nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(n),e.ray.intersectsSphere(rc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ws),Ts.multiplyMatrices(n,ws),nc.matrixWorld=Ts,nc.raycast(e,Es);for(let e=0,n=Es.length;e<n;e++){let n=Es[e];n.instanceId=i,n.object=this,t.push(n)}Es.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ss(new Float32Array(r*this.count),r,this.count,te,w));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ac=new mo,oc=new U(.5,.5),sc=new W,cc=class{constructor(e=new Eo,t=new Eo,n=new Eo,r=new Eo,i=new Eo,a=new Eo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Et,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ac.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ac.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ac)}intersectsSprite(e){return ac.center.set(0,0,0),ac.radius=.7071067811865476+oc.distanceTo(e.center),ac.applyMatrix4(e.matrixWorld),this.intersectsSphere(ac)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lc=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Ei(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uc=new vr,dc=new os,fc=new mo,pc=new W,mc=class extends vi{constructor(e=new So,t=new lc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),fc.radius+=i,e.ray.intersectsSphere(fc)===!1)return;uc.copy(r).invert(),dc.copy(e.ray).applyMatrix4(uc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pc.fromBufferAttribute(l,n),hc(pc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pc.fromBufferAttribute(l,a),hc(pc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hc(e,t,n,r,i,a,o){let s=dc.distanceSqToPoint(e);if(s<n){let n=new W;dc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gc=class extends fr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends fr{constructor(e,t,n=C,r,i,a,o=f,s=f,c,l=ee,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vc=class extends _c{constructor(e,t=C,n=301,r,i,a=f,o=f,s,c=ee){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yc=class extends fr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bc=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xc=class e extends So{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new G(u,3)),this.setAttribute(`normal`,new G(d,3)),this.setAttribute(`uv`,new G(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sc=class e extends xc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cc=class e extends So{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new G(i,3)),this.setAttribute(`normal`,new G(i.slice(),3)),this.setAttribute(`uv`,new G(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},wc=class e extends Cc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Tc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new vr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(_n(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(_n(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ec=class extends Tc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},el=class extends Ec{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function tl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var nl=new W,rl=new W,il=new tl,al=new tl,ol=new tl,sl=class extends Tc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(rl.subVectors(r[0],r[1]).add(r[0]),c=rl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(nl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=nl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),il.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),al.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),ol.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(il.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),al.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),ol.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(il.calc(s),al.calc(s),ol.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ll(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function ul(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var dl=class extends Tc{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ul(e,r.x,i.x,a.x,o.x),ul(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Tc{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ul(e,r.x,i.x,a.x,o.x),ul(e,r.y,i.y,a.y,o.y),ul(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends Tc{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Tc{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Tc{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ll(e,r.x,i.x,a.x),ll(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Tc{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ll(e,r.x,i.x,a.x),ll(e,r.y,i.y,a.y),ll(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_l=class extends Tc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(cl(o,s.x,c.x,l.x,u.x),cl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:sl,CubicBezierCurve:dl,CubicBezierCurve3:fl,EllipseCurve:Ec,LineCurve:pl,LineCurve3:ml,QuadraticBezierCurve:hl,QuadraticBezierCurve3:gl,SplineCurve:_l}),yl=class extends Tc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new vl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new vl[n.type]().fromJSON(n))}return this}},bl=class extends yl{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pl(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new hl(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new dl(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new _l([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ec(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xl=class extends bl{constructor(e){super(e),this.uuid=gn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new bl().fromJSON(n))}return this}};function Sl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Cl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=ru(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Tl(a,o,n,s,c,l,0),o}function Cl(e,t,n,r,i){let a;if(i===ed(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=wu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=wu(i/r|0,e[i],e[i+1],a);return a&&gu(a,a.next)&&(Tu(a),a=a.next),a}function wl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(gu(n,n.next)||hu(n.prev,n,n.next)===0)){if(Tu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Tl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&cu(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?eu(e,r,i,a):El(e))t.push(c.i,e.i,l.i),Tu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=tu(wl(e),t),Tl(e,t,n,r,i,a,2)):o===2&&nu(e,t,n,r,i,a):Tl(wl(e),t,n,r,i,a,1);break}}}function El(e){let t=e.prev,n=e,r=e.next;if(hu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&pu(i,s,a,c,o,l,m.x,m.y)&&hu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function eu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(hu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=uu(p,m,t,n,r),v=uu(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pu(s,u,c,d,l,f,y.x,y.y)&&hu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pu(s,u,c,d,l,f,b.x,b.y)&&hu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&pu(s,u,c,d,l,f,y.x,y.y)&&hu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&pu(s,u,c,d,l,f,b.x,b.y)&&hu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tu(e,t){let n=e;do{let r=n.prev,i=n.next.next;!gu(r,i)&&_u(r,n,n.next,i)&&xu(r,i)&&xu(i,r)&&(t.push(r.i,n.i,i.i),Tu(n),Tu(n.next),n=e=i),n=n.next}while(n!==e);return wl(n)}function nu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&mu(o,e)){let s=Cu(o,e);o=wl(o,o.next),s=wl(s,s.next),Tl(o,t,n,r,i,a,0),Tl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ru(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Cl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(du(o))}i.sort(iu);for(let e=0;e<i.length;e++)n=au(i[e],n);return n}function iu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function au(e,t){let n=ou(e,t);if(!n)return t;let r=Cu(n,e);return wl(r,r.next),wl(n,n.next)}function ou(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(gu(e,n))return n;do{if(gu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&fu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);xu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&su(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function su(e,t){return hu(e.prev,e,t.prev)<0&&hu(t.next,e,e.next)<0}function cu(e,t,n,r){let i=e;do i.z===0&&(i.z=uu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,lu(i)}function lu(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function uu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function du(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function fu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function pu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&fu(e,t,n,r,i,a,o,s)}function mu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!bu(e,t)&&(xu(e,t)&&xu(t,e)&&Su(e,t)&&(hu(e.prev,e,t.prev)||hu(e,t.prev,t))||gu(e,t)&&hu(e.prev,e,e.next)>0&&hu(t.prev,t,t.next)>0)}function hu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function gu(e,t){return e.x===t.x&&e.y===t.y}function _u(e,t,n,r){let i=yu(hu(e,t,n)),a=yu(hu(e,t,r)),o=yu(hu(n,r,e)),s=yu(hu(n,r,t));return!!(i!==a&&o!==s||i===0&&vu(e,n,t)||a===0&&vu(e,r,t)||o===0&&vu(n,e,r)||s===0&&vu(n,t,r))}function vu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function yu(e){return e>0?1:e<0?-1:0}function bu(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_u(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function xu(e,t){return hu(e.prev,e,e.next)<0?hu(e,t,e.next)>=0&&hu(e,e.prev,t)>=0:hu(e,t,e.prev)<0||hu(e,e.next,t)<0}function Su(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Cu(e,t){let n=Eu(e.i,e.x,e.y),r=Eu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function wu(e,t,n,r){let i=Eu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Tu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Eu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ed(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var td=class{static triangulate(e,t,n=2){return Sl(e,t,n)}},nd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];rd(e),id(n,e);let a=e.length;t.forEach(rd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,id(n,t[e]);let o=td.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function rd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function id(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ad=class e extends So{constructor(e=new xl([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new G(r,3)),this.setAttribute(`uv`,new G(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?od:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!nd.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];nd.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=nd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=nd.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];ie(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];ie(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);I(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){ae(e),ae(t),ae(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);oe(o[0]),oe(o[1]),oe(o[2])}function I(e,t,i,a){ae(e),ae(t),ae(a),ae(t),ae(i),ae(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);oe(s[0]),oe(s[1]),oe(s[3]),oe(s[1]),oe(s[2]),oe(s[3])}function ae(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function oe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return sd(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new vl[i.type]().fromJSON(i)),new e(r,t.options)}},od={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function sd(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var cd=class e extends Cc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ld=class e extends So{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=_n(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new G(a,3)),this.setAttribute(`uv`,new G(o,2)),this.setAttribute(`normal`,new G(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ud=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},dd=class e extends So{constructor(e=new xl([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new G(r,3)),this.setAttribute(`normal`,new G(i,3)),this.setAttribute(`uv`,new G(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;nd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];nd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=nd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return fd(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function fd(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var pd=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new G(p,3)),this.setAttribute(`normal`,new G(m,3)),this.setAttribute(`uv`,new G(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},md=class e extends So{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new G(c,3)),this.setAttribute(`normal`,new G(l,3)),this.setAttribute(`uv`,new G(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function hd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_d(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_d(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gd(e){let t={};for(let n=0;n<e.length;n++){let r=hd(e[n]);for(let e in r)t[e]=r[e]}return t}function _d(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:nr.workingColorSpace}var bd={clone:hd,merge:gd},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cd=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hd(e.uniforms),this.uniformsGroups=vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Ei().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new pr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Tn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new vr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wd=class extends Cd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Td=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ed=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ef(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function tf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var nf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},rf=class extends nf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},af=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},of=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sf=class extends nf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=uf(n,t,g,y,r);i[p]=cf(x,o,_,b,m)}return i}};function cf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function lf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function uf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=cf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=lf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var df=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ef(t,this.TimeBufferType),this.values=ef(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ef(e.times,Array),values:ef(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),tf(e.settings)&&(n.settings={inTangents:ef(e.settings.inTangents,Array),outTangents:ef(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;tf(this.settings)&&(ff(this.settings.inTangents,e),ff(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&tn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ff(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}df.prototype.ValueTypeName=``,df.prototype.TimeBufferType=Float32Array,df.prototype.ValueBufferType=Float32Array,df.prototype.DefaultInterpolation=dt;var pf=class extends df{constructor(e,t,n){super(e,t,n)}};pf.prototype.ValueTypeName=`bool`,pf.prototype.ValueBufferType=Array,pf.prototype.DefaultInterpolation=ut,pf.prototype.InterpolantFactoryMethodLinear=void 0,pf.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName=`color`;var hf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};hf.prototype.ValueTypeName=`number`;var gf=class extends nf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},_f=class extends df{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gf(this.times,this.values,this.getValueSize(),e)}};_f.prototype.ValueTypeName=`quaternion`,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends df{constructor(e,t,n){super(e,t,n)}};vf.prototype.ValueTypeName=`string`,vf.prototype.ValueBufferType=Array,vf.prototype.DefaultInterpolation=ut,vf.prototype.InterpolantFactoryMethodLinear=void 0,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends df{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`vector`;var bf=new W,xf=new Sn,Sf=new W,Cf=class extends vi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new vr,this.projectionMatrix=new vr,this.projectionMatrixInverse=new vr,this.coordinateSystem=Et,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bf,xf,Sf),Sf.x===1&&Sf.y===1&&Sf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bf,xf,Sf.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wf=new W,Tf=new U,Ef=new U,ep=class extends Cf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wf.x,wf.y).multiplyScalar(-e/wf.z),wf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wf.x,wf.y).multiplyScalar(-e/wf.z)}getViewSize(e,t){return this.getViewBounds(e,Tf,Ef),t.subVectors(Ef,Tf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tp=class extends Cf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},np=class extends So{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},rp=-90,ip=1,ap=class extends vi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ep(rp,ip,e,t);r.layers=this.layers,this.add(r);let i=new ep(rp,ip,e,t);i.layers=this.layers,this.add(i);let a=new ep(rp,ip,e,t);a.layers=this.layers,this.add(a);let o=new ep(rp,ip,e,t);o.layers=this.layers,this.add(o);let s=new ep(rp,ip,e,t);s.layers=this.layers,this.add(s);let c=new ep(rp,ip,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},op=class extends ep{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},sp=RegExp(`[\\[\\]\\.:\\/]`,`g`),cp=`[^\\[\\]\\.:\\/]`,lp=`((?:WC+[\\/:])*)`.replace(`WC`,cp),up=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,cp),dp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,cp),fp=RegExp(`^`+lp+`([^\\[\\]:\\/]+)?`+up+dp+`$`),pp=[`material`,`materials`,`bones`,`map`],mp=class{constructor(e,t,n){let r=n||hp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(sp,``)}static parseTrackName(e){let t=fp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hp.Composite=mp,hp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},hp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},hp.prototype.GetterByBindingType=[hp.prototype._getValue_direct,hp.prototype._getValue_array,hp.prototype._getValue_arrayElement,hp.prototype._getValue_toArray],hp.prototype.SetterByBindingTypeAndVersioning=[[hp.prototype._setValue_direct,hp.prototype._setValue_direct_setNeedsUpdate,hp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_array,hp.prototype._setValue_array_setNeedsUpdate,hp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_arrayElement,hp.prototype._setValue_arrayElement_setNeedsUpdate,hp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hp.prototype._setValue_fromArray,hp.prototype._setValue_fromArray_setNeedsUpdate,hp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function gp(e,t,n,r){let i=_p(r);switch(n){case j:return e*t;case te:case ne:return e*t/i.components*i.byteLength;case F:case re:return e*t*2/i.components*i.byteLength;case M:return e*t*3/i.components*i.byteLength;case N:case ie:return e*t*4/i.components*i.byteLength;case I:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case L:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ce:case ue:return Math.max(e,16)*Math.max(t,8)/4;case se:case le:return Math.max(e,8)*Math.max(t,8)/2;case de:case fe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case pe:case ge:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case R:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case it:case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16;case z:case st:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function _p(e){switch(e){case v:case y:return{byteLength:1,components:1};case x:case b:case T:return{byteLength:2,components:1};case E:case D:return{byteLength:2,components:4};case C:case S:case w:return{byteLength:4,components:1};case k:case A:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function vp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function yp(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var bp={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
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
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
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
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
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
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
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
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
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
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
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
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
	#include <premultiplied_alpha_fragment>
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
}`},K={common:{diffuse:{value:new Ei(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tn},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tn}},envmap:{envMap:{value:null},envMapRotation:{value:new Tn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tn},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ei(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new Ei(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0},uvTransform:{value:new Tn}},sprite:{diffuse:{value:new Ei(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tn},alphaMap:{value:null},alphaMapTransform:{value:new Tn},alphaTest:{value:0}}},xp={basic:{uniforms:gd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:bp.meshbasic_vert,fragmentShader:bp.meshbasic_frag},lambert:{uniforms:gd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Ei(0)},envMapIntensity:{value:1}}]),vertexShader:bp.meshlambert_vert,fragmentShader:bp.meshlambert_frag},phong:{uniforms:gd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new Ei(0)},specular:{value:new Ei(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bp.meshphong_vert,fragmentShader:bp.meshphong_frag},standard:{uniforms:gd([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new Ei(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bp.meshphysical_vert,fragmentShader:bp.meshphysical_frag},toon:{uniforms:gd([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new Ei(0)}}]),vertexShader:bp.meshtoon_vert,fragmentShader:bp.meshtoon_frag},matcap:{uniforms:gd([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:bp.meshmatcap_vert,fragmentShader:bp.meshmatcap_frag},points:{uniforms:gd([K.points,K.fog]),vertexShader:bp.points_vert,fragmentShader:bp.points_frag},dashed:{uniforms:gd([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bp.linedashed_vert,fragmentShader:bp.linedashed_frag},depth:{uniforms:gd([K.common,K.displacementmap]),vertexShader:bp.depth_vert,fragmentShader:bp.depth_frag},normal:{uniforms:gd([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:bp.meshnormal_vert,fragmentShader:bp.meshnormal_frag},sprite:{uniforms:gd([K.sprite,K.fog]),vertexShader:bp.sprite_vert,fragmentShader:bp.sprite_frag},background:{uniforms:{uvTransform:{value:new Tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bp.background_vert,fragmentShader:bp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tn}},vertexShader:bp.backgroundCube_vert,fragmentShader:bp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bp.cube_vert,fragmentShader:bp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bp.equirect_vert,fragmentShader:bp.equirect_frag},distance:{uniforms:gd([K.common,K.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bp.distance_vert,fragmentShader:bp.distance_frag},shadow:{uniforms:gd([K.lights,K.fog,{color:{value:new Ei(0)},opacity:{value:1}}]),vertexShader:bp.shadow_vert,fragmentShader:bp.shadow_frag}};xp.physical={uniforms:gd([xp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tn},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tn},sheen:{value:0},sheenColor:{value:new Ei(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tn},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tn},attenuationDistance:{value:0},attenuationColor:{value:new Ei(0)},specularColor:{value:new Ei(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tn},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tn}}]),vertexShader:bp.meshphysical_vert,fragmentShader:bp.meshphysical_frag};var Sp={r:0,b:0,g:0},Cp=new vr,wp=new Tn;wp.set(-1,0,0,0,1,0,0,0,1);function Tp(e,t,n,r,i,a){let o=new Ei(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Sp,yd(e)),n.buffers.color.setClear(Sp.r,Sp.g,Sp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new ys(new bc(1,1,1),new Cd({name:`BackgroundCubeMaterial`,uniforms:hd(xp.backgroundCube.uniforms),vertexShader:xp.backgroundCube.vertexShader,fragmentShader:xp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wp),l.material.toneMapped=nr.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ys(new ud(2,2),new Cd({name:`BackgroundMaterial`,uniforms:hd(xp.background.uniforms),vertexShader:xp.background.vertexShader,fragmentShader:xp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=nr.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Ep(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function em(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function tm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function nm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eo,s=new Tn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var rm=4,im=6,am=20,om=256,sm=new tp,cm=new Ei,lm=null,um=0,dm=0,fm=!1,pm=new W,mm=new W,hm=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pm}=i;lm=this._renderer.getRenderTarget(),um=this._renderer.getActiveCubeFace(),dm=this._renderer.getActiveMipmapLevel(),fm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(lm,um,dm),this._renderer.xr.enabled=fm,e.scissorTest=!1,vm(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lm=this._renderer.getRenderTarget(),um=this._renderer.getActiveCubeFace(),dm=this._renderer.getActiveMipmapLevel(),fm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:h,minFilter:h,generateMipmaps:!1,type:T,format:N,colorSpace:yt,depthBuffer:!1},r=_m(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=gm(r)),this._blurMaterial=bm(r,e,t),this._ggxMaterial=ym(r,e,t)}return r}_compileMaterial(e){let t=new ys(new So,e);this._renderer.compile(t,sm)}_sceneToCubeUV(e,t,n,r,i){let a=new ep(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(cm),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ys(new bc,new ss({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(cm),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;vm(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;vm(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,sm)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-rm?n-d+rm:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,vm(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,sm),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,vm(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,sm)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];vm(t,3*l*(r>this._lodMax-rm?r-this._lodMax+rm:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,sm)}};function gm(e){let t=[],n=[],r=e,i=e-rm+1+im;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?mm.set(1,r,n):e===1?mm.set(-n,1,-r):e===2?mm.set(-n,r,1):e===3?mm.set(-1,r,-n):e===4?mm.set(-n,-1,r):mm.set(n,r,-1),mm.toArray(l,(e*6+t)*3)}}let u=new So;u.setAttribute(`position`,new so(c,3)),u.setAttribute(`outputDirection`,new so(l,3)),n.push(new ys(u,null)),r>rm&&r--}return{lodMeshes:n,sizeLods:t}}function _m(e,t,n){let r=new hr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function vm(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ym(e,t,n){return new Cd({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:om,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Cm(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bm(e,t,n){return new Cd({name:`SphericalGaussianBlur`,defines:{SAMPLES:am,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Cm(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xm(){return new Cd({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Cm(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sm(){return new Cd({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Cm(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var wm=class extends hr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bc(5,5,5),i=new Cd({name:`CubemapFromEquirect`,uniforms:hd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ys(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=h),new ap(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Tm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new wm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new hm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new hm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Em(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&cn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function eh(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?lo:co)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function th(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function rh(e,t,n){let r=new WeakMap,i=new pr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new gr(h,p,m,u);g.type=w,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ih(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ah={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function oh(e,t,n,r,i,a){let o=new hr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new So;l.setAttribute(`position`,new G([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new G([0,2,0,0,2,0],2));let u=new wd({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ys(l,u),f=new tp(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new hr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}),c=new hr(t,n,{type:T,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},nr.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=ah[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var sh=new fr,ch=new _c(1,1),lh=new gr,uh=new _r,dh=new gc,fh=[],ph=[],mh=new Float32Array(16),hh=new Float32Array(9),gh=new Float32Array(4);function _h(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fh[i];if(a===void 0&&(a=new Float32Array(i),fh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bh(e,t){let n=ph[t];n===void 0&&(n=new Int32Array(t),ph[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2fv(this.addr,t),yh(n,t)}}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vh(n,t))return;e.uniform3fv(this.addr,t),yh(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4fv(this.addr,t),yh(n,t)}}function Th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;gh.set(r),e.uniformMatrix2fv(this.addr,!1,gh),yh(n,r)}}function Eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;hh.set(r),e.uniformMatrix3fv(this.addr,!1,hh),yh(n,r)}}function eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;mh.set(r),e.uniformMatrix4fv(this.addr,!1,mh),yh(n,r)}}function tg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2iv(this.addr,t),yh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vh(n,t))return;e.uniform3iv(this.addr,t),yh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4iv(this.addr,t),yh(n,t)}}function ag(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2uiv(this.addr,t),yh(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vh(n,t))return;e.uniform3uiv(this.addr,t),yh(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4uiv(this.addr,t),yh(n,t)}}function lg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(ch.compareFunction=n.isReversedDepthBuffer()?518:515,a=ch):a=sh,n.setTexture2D(t||a,i)}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||uh,i)}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||dh,i)}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lh,i)}function pg(e){switch(e){case 5126:return xh;case 35664:return Sh;case 35665:return Ch;case 35666:return wh;case 35674:return Th;case 35675:return Eh;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return rg;case 35669:case 35673:return ig;case 5125:return ag;case 36294:return og;case 36295:return sg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}function mg(e,t){e.uniform1fv(this.addr,t)}function hg(e,t){let n=_h(t,this.size,2);e.uniform2fv(this.addr,n)}function gg(e,t){let n=_h(t,this.size,3);e.uniform3fv(this.addr,n)}function _g(e,t){let n=_h(t,this.size,4);e.uniform4fv(this.addr,n)}function vg(e,t){let n=_h(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function yg(e,t){let n=_h(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bg(e,t){let n=_h(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function xg(e,t){e.uniform1iv(this.addr,t)}function Sg(e,t){e.uniform2iv(this.addr,t)}function Cg(e,t){e.uniform3iv(this.addr,t)}function wg(e,t){e.uniform4iv(this.addr,t)}function Tg(e,t){e.uniform1uiv(this.addr,t)}function Eg(e,t){e.uniform2uiv(this.addr,t)}function e_(e,t){e.uniform3uiv(this.addr,t)}function t_(e,t){e.uniform4uiv(this.addr,t)}function n_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i),o;vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ch:sh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function r_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i);vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||uh,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i);vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||dh,a[e])}function a_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i);vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lh,a[e])}function o_(e){switch(e){case 5126:return mg;case 35664:return hg;case 35665:return gg;case 35666:return _g;case 35674:return vg;case 35675:return yg;case 35676:return bg;case 5124:case 35670:return xg;case 35667:case 35671:return Sg;case 35668:case 35672:return Cg;case 35669:case 35673:return wg;case 5125:return Tg;case 36294:return Eg;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return a_}}var s_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pg(t.type)}},c_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},l_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u_=/(\w+)(\])?(\[|\.)?/g;function d_(e,t){e.seq.push(t),e.map[t.id]=t}function f_(e,t,n){let r=e.name,i=r.length;for(u_.lastIndex=0;;){let a=u_.exec(r),o=u_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d_(n,l===void 0?new s_(s,e,t):new c_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l_(s),d_(n,e)),n=e}}}var p_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h_=37297,g_=0;function __(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var v_=new Tn;function y_(e){nr._getMatrix(v_,nr.workingColorSpace,e);let t=`mat3( ${v_.elements.map(e=>e.toFixed(4))} )`;switch(nr.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function b_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+__(e.getShaderSource(t),r)}return i}var x_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},S_=new W;function C_(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function w_(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function T_(e){return e!==``}function E_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function e1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function n1(e){return e.replace(t1,i1)}var r1=new Map;function i1(e,t){let n=bp[t];if(n===void 0){let e=r1.get(t);if(e!==void 0)n=bp[e],B(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return n1(n)}var a1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o1(e){return e.replace(a1,s1)}function s1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function c1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var l1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},u1={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},d1={302:`ENVMAP_MODE_REFRACTION`},f1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function p1(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function m1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return l1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:u1[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:d1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:f1[n.combine]||`ENVMAP_BLENDING_NONE`,f=p1(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T_).join(`
`),m=C_(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(T_).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(T_).join(`
`)).length>0&&(_+=`
`)):(g=[c1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T_).join(`
`),_=[c1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:bp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=x_[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,bp.colorspace_pars_fragment,function(e,t){let n=y_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(nr.getLuminanceCoefficients(S_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${S_.x.toFixed(4)}, ${S_.y.toFixed(4)}, ${S_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T_).join(`
`)),o=n1(o),o=E_(o,n),o=e1(o,n),s=n1(s),s=E_(s,n),s=e1(s,n),o=o1(o),s=o1(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=m_(i,i.VERTEX_SHADER,y),S=m_(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=b_(i,x,`vertex`),n=b_(i,S,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new p_(i,h),T=w_(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,h_)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var h1=0,g1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _1(e),t.set(e,n)),n}},_1=class{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}};function v1(e,t,n,r,i,a){let o=new ni,s=new g1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function g(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=xp[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),ee=h.isInstancedMesh===!0,P=h.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,F=!!S,re=!!i.aoMap,ie=!!i.lightMap,I=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,L=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=he&&!!i.transmissionMap,tt=he&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,R=i.alphaTest>0,it=!!i.alphaHash,at=!!i.extensions,ot=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ot=e.toneMapping);let z={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:P,batchingColor:P&&h._colorsTexture!==null,instancing:ee,instancingColor:ee&&h.instanceColor!==null,instancingMorph:ee&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:nr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:F,envMapMode:F&&S.mapping,envMapCubeUVHeight:C,aoMap:re,lightMap:ie,bumpMap:I,normalMap:ae,displacementMap:oe,emissiveMap:L,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:R,alphaHash:it,combine:i.combine,mapUv:te&&m(i.map.channel),aoMapUv:re&&m(i.aoMap.channel),lightMapUv:ie&&m(i.lightMap.channel),bumpMapUv:I&&m(i.bumpMap.channel),normalMapUv:ae&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:L&&m(i.emissiveMap.channel),metalnessMapUv:se&&m(i.metalnessMap.channel),roughnessMapUv:ce&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Te&&m(i.specularColorMap.channel),specularIntensityMapUv:Ee&&m(i.specularIntensityMap.channel),transmissionMapUv:et&&m(i.transmissionMap.channel),thicknessMapUv:tt&&m(i.thicknessMap.channel),alphaMapUv:rt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ae||le),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(te||rt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ot,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&nr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:L&&i.emissiveMap.isVideoTexture===!0&&nr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:at&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(at&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(h(n,t),g(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=xp[t];n=bd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function y1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function b1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||b1),r.length>1&&r.sort(t||x1),i.length>1&&i.sort(t||x1)}}}function C1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new S1,e.set(t,[i])):n>=r.length?(i=new S1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function w1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new Ei};break;case`SpotLight`:n={position:new W,direction:new W,color:new Ei,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new Ei,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new Ei,groundColor:new Ei};break;case`RectAreaLight`:n={color:new Ei,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function T1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var E1=0;function e0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function t0(e){let t=new w1,n=T1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new vr,o=new vr;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(e0);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=E1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function n0(e){let t=new t0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function r0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new n0(e),t.set(n,[a])):r>=i.length?(a=new n0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,o0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],s0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],c0=new vr,l0=new W,u0=new W;function d0(e,t,n){let r=new cc,i=new U,a=new U,o=new pr,s=new Td,c=new Ed,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},p=new Cd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:i0,fragmentShader:a0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new So;g.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ys(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let g=d.getFrameExtents();i.multiply(g),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/g.x),i.x=a.x*g.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/g.y),i.y=a.y*g.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new hr(i.x,i.y,{format:F,type:T,minFilter:h,magFilter:h,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new _c(i.x,i.y,w),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ee,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f}else l.isPointLight?(d.map=new wm(i.x),d.map.depthTexture=new vc(i.x,C)):(d.map=new hr(i.x,i.y),d.map.depthTexture=new _c(i.x,i.y,C)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ee,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=h,d.map.depthTexture.magFilter=h):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=f,d.map.depthTexture.magFilter=f);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),l0.setFromMatrixPosition(l.matrixWorld),e.position.copy(l0),u0.copy(e.position),u0.add(o0[t]),e.up.copy(s0[t]),e.lookAt(u0),e.updateMatrixWorld(),n.makeTranslation(-l0.x,-l0.y,-l0.z),c0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(c0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new hr(i.x,i.y,{format:F,type:T}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function f0(e,t){let n=new function(){let t=!1,n=new pr,r=null,i=new pr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=un[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Ei(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new pr().fromArray(P),F=new pr().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),I(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),I(e.CULL_FACE),se(0);function I(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let L={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(I(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(L[r],L[i],L[o],L[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ae(e.CULL_FACE):(I(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(I(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:I,disable:ae,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):I(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?I(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Ei(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function p0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):nn(`canvas`)}function T(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:nr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),ee(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),ne(t)}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&te(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function te(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ne(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let F=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ie(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let I={[l]:e.REPEAT,[u]:e.CLAMP_TO_EDGE,[d]:e.MIRRORED_REPEAT},ae={[f]:e.NEAREST,[p]:e.NEAREST_MIPMAP_NEAREST,[m]:e.NEAREST_MIPMAP_LINEAR,[h]:e.LINEAR,[g]:e.LINEAR_MIPMAP_NEAREST,[_]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,I[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,I[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,I[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=re(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&te(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ue(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=se(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=nr.getPrimaries(nr.workingColorSpace),r=o.colorSpace===``?null:nr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=T(o.image,!1,i.maxTextureSize);t=be(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=j(o,t);if(o.isDepthTexture)p=A(o.format===P,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&le(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=gp(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=gp(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=xe(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);E(o)&&D(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function de(t,o,s){if(o.image.length!==6)return;let c=se(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=nr.getPrimaries(nr.workingColorSpace),r=o.colorSpace===``?null:nr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=be(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=k(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h),C;if(L(e.TEXTURE_CUBE_MAP,o),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(o)&&D(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ve(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=k(o.internalFormat,c,l,o.normalized,o.colorSpace);ye(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,M)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),L(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else ie(i.depthTexture,0);let u=l.__webglTexture,d=ve(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ye(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[],_e=[];function ve(e){return Math.min(i.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(nr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ie,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&fe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ye(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)fe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)&&D(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),fe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),E(a)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)fe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else fe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)&&D(r),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ge.length=0,_e.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(ge.push(l),_e.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,_e)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ye,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function m0(e,t){return{convert:function(n,r=``){let i,a=nr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g0=`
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

}`,_0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cd({vertexShader:h0,fragmentShader:g0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ys(new ud(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v0=class extends dn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new _0,g={},_=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new U,T=null,E=null,D=new ep;D.viewport=new pr;let k=new ep;k.viewport=new pr;let A=[D,k],j=new op,M=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new xi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new xi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new xi,x[e]=t),t.getHandSpace()};function ne(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?P:ee,a=_.stencil?O:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new hr(d.textureWidth,d.textureHeight,{format:N,type:v,depthTexture:new _c(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new hr(f.framebufferWidth,f.framebufferHeight,{format:N,type:v,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let ie=new W,I=new W;function ae(e,t,n){ie.setFromMatrixPosition(t.matrixWorld),I.setFromMatrixPosition(n.matrixWorld);let r=ie.distanceTo(I),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=k.near=D.near=t,j.far=k.far=D.far=n,(M!==j.near||te!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,te=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,k.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;oe(j,i);for(let e=0;e<a.length;e++)oe(a[e],i);a.length===2?ae(j,D,k):j.projectionMatrix.copy(D.projectionMatrix),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),L(e,j,i)};function L(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let se=null,ce=new vp;ce.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new ep,o.layers.enable(n),o.viewport=new pr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new yc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},y0=new vr,b0=new Tn;b0.set(-1,0,0,0,1,0,0,0,1);function x0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(y0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(b0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function S0(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t){let n=l();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function l(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return V(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function u(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)d(t[n],e,n,a);else d(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(t,n,r,i){if(p(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i);f(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function f(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let l=t.render.frame;a[e.id]!==l&&(u(e),a[e.id]=l)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var C0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),w0=null;function T0(){return w0===null&&(w0=new Ss(C0,16,16,F,T),w0.name=`DFG_LUT`,w0.minFilter=h,w0.magFilter=h,w0.wrapS=u,w0.wrapT=u,w0.generateMipmaps=!1,w0.needsUpdate=!0),w0}var E0=class{constructor(e={}){let{canvas:t=rn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=v}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ie,re,ne]),g=new Set([v,C,x,O,E,D]),y=new Uint32Array(4),b=new Int32Array(4),S=new W,w=null,k=null,A=[],j=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ee=!1,P=null,te=null,F=null,I=null;this._outputColorSpace=vt;let ae=0,oe=0,L=null,se=-1,ce=null,le=new pr,ue=new pr,de=null,fe=new Ei(0),pe=0,me=t.width,he=t.height,ge=1,_e=null,ve=null,ye=new pr(0,0,me,he),be=new pr(0,0,me,he),xe=!1,Se=new cc,Ce=!1,we=!1,Te=new vr,Ee=new W,et=new pr,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function rt(){return L===null?ge:1}let R=n;function it(e,n){return t.getContext(e,n)}let at,ot,z,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,yt,bt,xt,St,Ct,wt,Tt,en,tn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),R===null){let t=`webgl2`;if((R=it(t,e))===null)throw it(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}nn()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),V(`WebGLRenderer: `+e.message),e}function nn(){at=new Em(R),at.init(),Tt=new m0(R,at),ot=new tm(R,at,e,Tt),z=new f0(R,at),ot.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),te=R.createFramebuffer(),F=R.createFramebuffer(),I=R.createFramebuffer(),st=new nh(R),ct=new y1,lt=new p0(R,at,z,ct,ot,Tt,st),ut=new Tm(N),dt=new yp(R),en=new Ep(R,dt),ft=new eh(R,dt,st,en),pt=new ih(R,ft,dt,en,st),St=new rh(R,ot,lt),yt=new nm(ct),mt=new v1(N,ut,at,ot,en,yt),ht=new x0(N,ct),gt=new C1,_t=new r0(at),xt=new Tp(N,ut,z,pt,p,s),bt=new d0(N,pt,ot),tn=new S0(R,st,ot,z),Ct=new em(R,at,st),wt=new th(R,at,st),st.programs=mt.programs,N.capabilities=ot,N.extensions=at,N.properties=ct,N.renderLists=gt,N.shadowMap=bt,N.state=z,N.info=st}m!==1009&&(M=new oh(m,t.width,t.height,o,r,i));let an=new v0(N,R);this.xr=an,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=at.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=at.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(e){e!==void 0&&(ge=e,this.setSize(me,he,!1))},this.getSize=function(e){return e.set(me,he)},this.setSize=function(e,n,r=!0){an.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(me=e,he=n,t.width=Math.floor(e*ge),t.height=Math.floor(n*ge),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(me*ge,he*ge).floor()},this.setDrawingBufferSize=function(e,n,r){me=e,he=n,ge=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}M.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(le)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),z.viewport(le.copy(ye).multiplyScalar(ge).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),z.scissor(ue.copy(be).multiplyScalar(ge).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){z.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=h.has(t)}if(e){let e=L.texture.type,t=g.has(e),n=xt.getClearColor(),r=xt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,R.clearBufferuiv(R.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,R.clearBufferiv(R.COLOR,0,b))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),xt.dispose(),gt.dispose(),_t.dispose(),ct.dispose(),ut.dispose(),pt.dispose(),en.dispose(),tn.dispose(),mt.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,mn),an.removeEventListener(`sessionend`,hn),gn.stop()};function sn(e){e.preventDefault(),on(`WebGLRenderer: Context Lost.`),ee=!0}function cn(){on(`WebGLRenderer: Context Restored.`),ee=!1;let e=st.autoReset,t=bt.enabled,n=bt.autoUpdate,r=bt.needsUpdate,i=bt.type;nn(),st.autoReset=e,bt.enabled=t,bt.autoUpdate=n,bt.needsUpdate=r,bt.type=i}function un(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dn(e){let t=e.target;t.removeEventListener(`dispose`,dn),function(e){(function(e){let t=ct.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial&&mt.releaseShaderCache(e))})(e),ct.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=tt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;en.setup(i,r,s,n,c);let h,g=Ct;if(c!==null&&(h=dt.get(c),(g=wt).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*rt()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*rt()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(at.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?dt.get(c).bytesPerElement:1,o=ct.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function fn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ce===!0&&yt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,H(e,t,r),e.side=0,e.needsUpdate=!0,H(e,t,r),e.side=2):H(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),k=_t.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),P!==null&&P.updateLights(k.state.lightsArray),we=this.localClippingEnabled,(Ce=yt.init(this.clippingPlanes,we))===!0&&yt.setGlobalState(this.clippingPlanes,t),P!==null&&bt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];fn(o,n,t,e),r.add(o)}else fn(i,n,t,e),r.add(i)}}),k=j.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ct.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}at.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pn=null;function mn(){gn.stop()}function hn(){gn.start()}let gn=new vp;gn.setAnimationLoop(function(e){pn&&pn(e)}),typeof self<`u`&&gn.setContext(self),this.setAnimationLoop=function(e){pn=e,an.setAnimationLoop(e),e===null?gn.stop():gn.start()},an.addEventListener(`sessionstart`,mn),an.addEventListener(`sessionend`,hn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;P!==null&&P.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=M!==null&&(L===null||n)&&M.begin(N,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,L),k=_t.get(e,j.length),k.init(t),k.state.textureUnits=lt.getTextureUnits(),j.push(k),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Se.setFromProjectionMatrix(Te,Et,t.reversedDepth),we=this.localClippingEnabled,Ce=yt.init(this.clippingPlanes,we),w=gt.get(e,A.length),w.init(),A.push(w),an.enabled===!0&&an.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&_n(e,t,-1/0,N.sortObjects)}_n(e,t,0,N.sortObjects),w.finish(),P!==null&&P.updateLights(k.state.lightsArray),N.sortObjects===!0&&w.sort(_e,ve),(nt=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&xt.addToRenderList(w,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ce===!0&&yt.beginShadows();let i=k.state.shadowsArray;if(bt.render(i,e,t),Ce===!0&&yt.endShadows(),(r&&M.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);nt&&xt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(w,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),nt&&xt.render(e),vn(w,e,t)}L!==null&&oe===0&&(lt.updateMultisampleRenderTarget(L),lt.updateRenderTargetMipmap(L)),r&&M.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),en.resetDefaultState(),se=-1,ce=null,j.pop(),j.length>0?(k=j[j.length-1],lt.setTextureUnits(k.state.textureUnits),Ce===!0&&yt.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,A.pop(),w=A.length>0?A[A.length-1]:null,P!==null&&P.renderEnd()};function _n(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)k.pushLightProbeGrid(e);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Se)){r&&et.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=pt.update(e),a=e.material;a.visible&&w.push(e,i,a,n,et.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Se))){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),et.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),et.copy(e.boundingSphere.center)),et.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,et.z,s,t)}}else a.visible&&w.push(e,i,a,n,et.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_n(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ce===!0&&yt.setGlobalState(N.clippingPlanes,n),r&&z.viewport(le.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=at.has(`EXT_color_buffer_half_float`)||at.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new hr(1,1,{generateMipmaps:!0,type:e?T:v,minFilter:_,samples:Math.max(4,ot.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nr.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||le;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(fe),(pe=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),nt&&xt.render(n);let u=N.toneMapping;N.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ce===!0&&yt.setGlobalState(N.clippingPlanes,r),bn(e,n,r),lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a),at.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(lt.updateMultisampleRenderTarget(a),lt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(fe,pe),d!==void 0&&(r.viewport=d),N.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function H(e,t,n){t.isScene!==!0&&(t=tt);let r=ct.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ut.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dn),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Sn(e,s),d}else s.uniforms=mt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=yt.uniform),Sn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=k.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function U(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Sn(e,t){let n=ct.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Cn(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];S.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(S))return n}return null}function wn(e,t,n,r,i){t.isScene!==!0&&(t=tt),lt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?N.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:nr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ut.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ct.get(r),y=k.state.lights;if(Ce===!0&&(we===!0||e!==ce)){let t=e===ce&&r.id===se;yt.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==yt.numPlanes||v.numIntersection!==yt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=k.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=H(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(z.useProgram(x.program)&&(w=C=S=!0),r.id!==se&&(se=r.id,C=!0),v.needsLights){let e=Cn(k.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ce!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(R,`projectionMatrix`,e.projectionMatrix),T.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(R,Ee.setFromMatrixPosition(e.matrixWorld)),ot.logarithmicDepthBuffer&&T.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ce!==e&&(ce=e,w=C=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(R,`sunShadowMap`,y.state.sunShadowMap,lt),y.state.directionalShadowMap.length>0&&T.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,lt),y.state.spotShadowMap.length>0&&T.setValue(R,`spotShadowMap`,y.state.spotShadowMap,lt),y.state.pointShadowMap.length>0&&T.setValue(R,`pointShadowMap`,y.state.pointShadowMap,lt)),i.isSkinnedMesh){T.setOptional(R,i,`bindMatrix`),T.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(R,`boneTexture`,e.boneTexture,lt))}i.isBatchedMesh&&(T.setOptional(R,i,`batchingTexture`),T.setValue(R,`batchingTexture`,i._matricesTexture,lt),T.setOptional(R,i,`batchingIdTexture`),T.setValue(R,`batchingIdTexture`,i._indirectTexture,lt),T.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(R,`batchingColorTexture`,i._colorsTexture,lt));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&St.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=T0()),C){if(T.setValue(R,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Tn(E,w),a&&r.fog===!0&&ht.refreshFogUniforms(E,a),ht.refreshMaterialUniforms(E,r,ge,he,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}p_.upload(R,U(v),E,lt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p_.upload(R,U(v),E,lt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(R,`center`,i.center),T.setValue(R,`modelViewMatrix`,i.modelViewMatrix),T.setValue(R,`normalMatrix`,i.normalMatrix),T.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];tn.update(n,x),tn.bind(n,x)}}return x}function Tn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return oe},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=ct.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ct.get(e.texture).__webglTexture=t,ct.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ct.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ae=t,oe=n;let r=null,i=!1,a=!1;if(e){let o=ct.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest,z.viewport(le),z.scissor(ue),z.setScissorTest(de),se=-1;return}if(o.__webglFramebuffer===void 0)lt.setupRenderTarget(e);else if(o.__hasExternalTextures)lt.rebindTextures(e,ct.get(e.texture).__webglTexture,ct.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ct.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);lt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ct.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&lt.useMultisampledRTT(e)===!1?ct.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,le.copy(e.viewport),ue.copy(e.scissor),de=e.scissorTest}else le.copy(ye).multiplyScalar(ge).floor(),ue.copy(be).multiplyScalar(ge).floor(),de=xe;if(n!==0&&(r=te),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(le),z.scissor(ue),z.setScissorTest(de),i){let r=ct.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=ct.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=ct.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}se=-1};function En(e){let t=ct.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ot.textureFormatReadable(e.format),t.__typeReadable=ot.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Tt.convert(c),Tt.convert(l),a)}finally{let e=L===null?null:ct.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ct.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=En(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Tt.convert(l),Tt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=L===null?null:ct.get(L).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ln(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;lt.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Tt.convert(t.format),_=Tt.convert(t.type),v;t.isData3DTexture?(lt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(lt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(lt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ct.get(e),r=ct.get(t),h=ct.get(n.__renderTarget),g=ct.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ct.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ct.has(e)){let n=ct.get(e),r=ct.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,F),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,I);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){ct.get(e).__webglFramebuffer===void 0&&lt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?lt.setTextureCube(e,0):e.isData3DTexture?lt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?lt.setTexture2DArray(e,0):lt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ae=0,oe=0,L=null,z.reset(),en.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Et}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nr._getDrawingBufferColorSpace(e),t.unpackColorSpace=nr._getUnpackColorSpace()}},q=2*Math.PI,ev=[[8,2.35,7.3],[12,1.18,7.8],[17,3.28,7.6],[21,2.5,6.5],[24,1.34,3],[25,1.87,-2],[24,4.7,-8],[23,5.6,-14],[20,3.9,-20],[14,2.6,-23],[7,1.3,-24],[1,2.9,-23],[-5,6.9,-19],[-11.9,10.1,-15.6]];for(let e=0;e<=36;e++){let t=q*e/24;ev.push([-16-7*Math.sin(t),10.65-e*.218,-8-7*Math.cos(t)])}ev.push([-12.6,2.25,-.4],[-10,1.47,2.3],[-7,1.12,6],[-3,3.5,8.3],[.8,2.74,8.8],[4,1.38,8]);var tv=[[0,1.39,6.4],[4,1.92,5.2],[8,1.31,1.1],[10.7,1.68,-.73]];for(let e=0;e<=36;e++){let t=q*e/24;tv.push([13+7*Math.sin(t),1.91+e*.216,-8+7*Math.cos(t)])}tv.push([9.8,9.8,-15.72],[5,8.1,-19.67],[-2,4.1,-22.2],[-9,2.2,-21.5],[-15,3.45,-20],[-21,4.9,-17.7],[-24,3.81,-13],[-23,1.4,-7.5],[-20,1.25,-2.4],[-17,2.3,2.4],[-13,1.11,5.6],[-9,1.64,6.2],[-4,2.77,7.62]);function nv(e,t){let n=new sl(e.map(([e,t,n])=>new W(e,t,n)),!0);n.arcLengthDivisions=6e3;let r=n.getLength(),i=e=>e-r*Math.floor(e/r+.5),a=e=>n.getPointAt(e/r-Math.floor(e/r)),o=4096,s=r/o,c=[0];for(let e=1;e<=o;e++){let t=Math.sqrt(116-7.8*a(-21+(e-.5)*s).y);c.push(c[e-1]+s/t)}let l=c[o];return{length:r,wrap:i,point:a,frame:function(e){let t=a(e),n=a(e+.02).sub(a(e-.02)).normalize(),r=Math.atan2(-n.z,n.x),i=Math.asin(n.y),o=new W(Math.sin(r),0,Math.cos(r));return{p:t,t:n,yaw:r,pitch:i,right:o,up:o.clone().cross(n)}},duration:l,position:function(e){let t=e-l*Math.floor(e/l),n=0,r=o;for(;r-n>1;){let e=n+r>>1;c[e]<=t?n=e:r=e}return i((n+(t-c[n])/(c[r]-c[n]))*s+-21)},cx:t}}var rv=nv(ev,-16),iv=nv(tv,13),{length:av,wrap:ov,point:sv,frame:cv,duration:lv,position:uv}=rv,dv=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function fv(e){let t=e/13;return t<=0?0:t>=1?e-6.5:13*t*t*t*(1-t*.5)}function pv(e,t=!1){let n=q*2*(fv(e+25)-(t?0:fv(e-57)))/82;return{angle:n,rotor:-n*3,power:dv((e+25)/15)*(t?1:dv((71-e)/17))}}var mv=Object.keys({heartline:`Heartline roll`,stall:`Zero-G stall`,topHat:`Top hat`,nonInverting:`Non-inverting loop`,batwing:`Batwing`}),hv=Math.PI;function gv(e){let t=Math.min(1,Math.max(0,e));return t*t*t*(10+t*(-15+6*t))}function _v(e,t){let n=[],r=[];function i(e,i,o=0,s=0){n.push(new W(e,a+i,6+t*o)),r.push(t*s)}function o(e,t){for(let r=+!!n.length;r<=e;r++)t(r/e)}let s=[];switch(e){case`heartline`:o(600,e=>{let t=q*gv((e-.18)/.64),n=Math.sin(hv*e)**2;i(56*e-28,3.7*n+.9*(1-Math.cos(t)),1.45*n-.9*Math.sin(t),t)});break;case`stall`:o(640,e=>{let t=Math.min(e,1-e);i(56*e-28,9.4*gv(t/.39)+2*Math.sin(hv*e)**2,2.1*Math.sin(hv*e)**2,hv*gv((t-.08)/.29))});break;case`topHat`:{let e=5.6,t=17.8;function n(e,n,r){let a=gv(n/t),o=gv(n/7.5)+gv((n-t+7.5)/7.5);i(r*e,n,-1.25*o,r*1.24*Math.sin(hv*a))}o(128,t=>i(-28+(28-2*e)*t,0)),o(96,t=>n(2*e-e*Math.sin(hv*t/2),e*(1-Math.cos(hv*t/2)),-1)),o(88,r=>n(e,e+(t-2*e)*r,-1)),o(192,t=>n(e*Math.abs(Math.cos(hv*t)),12.200000000000001+e*Math.sin(hv*t),t<.5?-1:1)),o(88,r=>n(e,12.200000000000001-(t-2*e)*r,1)),o(96,t=>n(2*e-e*Math.cos(hv*t/2),e*(1-Math.sin(hv*t/2)),1)),o(128,t=>i(2*e+(28-2*e)*t,0));break}case`nonInverting`:{o(224,e=>i(28*(e-1),1.4*Math.sin(hv*e)**2,-2.45*gv(e)));let e=n.length-1;o(480,e=>{let t=q*e;i(6.8*Math.sin(t)*(1+.2*Math.cos(t)),6.8*(1-Math.cos(t)),-2.45*Math.cos(hv*e),hv*gv((Math.min(e,1-e)-.06)/.36))}),s.push({first:e,last:n.length-1,x:0}),o(224,e=>i(28*e,1.4*Math.sin(hv*e)**2,2.45*gv(1-e)));break}case`batwing`:{function e(e,t){let n=gv(e/.42)*gv((1-e)/.32);i(t*(28-36*e),12*gv((e-.28)/.72),t*3.25*n,hv*gv((e-.31)/.65))}o(396,t=>e(t,-1)),o(192,e=>i(8+6*Math.sin(hv*e),6*(1+Math.cos(hv*e)),0,hv)),o(144,e=>i(8-16*e,1.1*Math.sin(hv*e)**2,0,hv)),o(192,e=>i(-8-6*Math.sin(hv*e),6*(1-Math.cos(hv*e)),0,hv)),o(396,t=>e(1-t,1)),s.push({first:308,last:n.length-1-308,x:0})}}return{points:n,rolls:r,holds:s}}var vv={z:-6,turns:3,radius:12,inner:5.35,rise:15.6,starY:20.35};function yv(e){let t=e=>e<.05?e*e/.1:e-.025,n=e<.5?t(e)/.95:1-t(1-e)/.95,r=vv.radius-(vv.radius-vv.inner)*n,i=e*vv.turns*q;return new W(r*Math.sin(i),a+vv.rise*n,vv.z+r*Math.cos(i))}function bv(e,t){let n=e/q%1,r=vv.turns*((t-a)/vv.rise*.95+.025);return n+Math.max(0,Math.min(vv.turns-1,Math.round(r-n)))}var xv=new W;function Sv(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;xv.copy(t),xv[r]=0,xv.normalize();let l=.5*o/(o+s),u=1-xv.angleTo(e)/c;return Math.sign(xv[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Cv=class e extends bc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new W,c=new W,l=new W(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new W,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Sv(m,c,`z`,`y`,i,n),f[a+1]=1-Sv(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Sv(m,c,`z`,`y`,i,n),f[a+1]=1-Sv(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Sv(m,c,`x`,`z`,i,e),f[a+1]=Sv(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Sv(m,c,`x`,`z`,i,e),f[a+1]=1-Sv(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Sv(m,c,`x`,`y`,i,e),f[a+1]=1-Sv(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Sv(m,c,`x`,`y`,i,e),f[a+1]=1-Sv(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},J=[0,0,0],Y=0xff2266,wv=0xff64b0,Tv=2450687,Ev=1240575,X=0xffb213,Z=0xffe473,Q=0xfff2cc,$=2168914,ey=6628814,ty=59570,ny=(e=5,t=.52)=>{let n=new xl;for(let r=0;r<2*e;r++){let i=q*r/(2*e),a=r%2?t:1;n[r?`lineTo`:`moveTo`](Math.sin(i)*a,Math.cos(i)*a)}return n.closePath(),new ad(n,{depth:.16,bevelSegments:2,bevelSize:.052,bevelThickness:.055}).translate(0,0,-.08)},ry={box:new bc,round:new Cv(1,1,1,2,.21),soft:new Cv(1,1,1,1,.13),ball:new pd(1,20,14),bead:new pd(1,10,7),bulb:new cd(1,0),pole:new xc(1,1,1,10),drum:new xc(1,1,1,40),disc:new xc(1,1,1,96),cone:new Sc(1,1,14),taper:new xc(.62,1,1,20),star:ny(),spark:ny(4,.34)},iy=(e=J,t=J,n=[1,1,1])=>new vr().compose(new W(...e),new Sn().setFromEuler(new ti(...t,`YXZ`)),new W(...n)),ay=class{kinds=[];joints=Array.from({length:59},()=>new vr);batches=new Map;joint=0;zone=0;sources={point:[],properties:[],flux:[],bulb:[]};base=new vr;local(e,t,n){let r=this.base;this.base=r.clone().multiply(iy(e,t)),n(),this.base=r}spill(e,t,n,r=`area`){this.kinds.push(r),this.sources.point.push(...new W(...e).applyMatrix4(this.base).toArray()),this.sources.bulb.push(0,0),this.sources.properties.push(this.joint,1,-1,this.zone),this.sources.flux.push(...new Ei(t).multiplyScalar(n).toArray())}part(e,t,n,r,i=J,a=0,o=-1,s){let c=typeof e==`string`?ry[e]:e;this.batches.has(c)||this.batches.set(c,{matrices:[],data:[],paint:[],bulb:[]});let l=this.batches.get(c),u=iy(n,i,r).premultiply(this.base),d=new Ei(t);l.matrices.push(u),l.data.push(this.joint,a,o,this.zone),l.paint.push(...d.toArray());let f=a>=2&&(e===`bulb`||e===`bead`)?r[0]:0,p=this.sources.point.length*.20601133%1;if(l.bulb.push(f,p),a<.5||e===`disc`)return;let m=e===`pole`,h=m?Math.ceil(r[1]/.7):1,g=m?r[0]*r[1]*.7:r[0]*r[0],_=d.multiplyScalar(Math.min(.43,g)*1.62/h*(this.zone===2?.25:1));for(let e=0;e<h;e++){let t=new W(0,(e+.5)/h-.5,0).applyMatrix4(u);this.kinds.push(s??(f?`bulb`:`area`)),this.sources.point.push(...t.toArray()),this.sources.properties.push(this.joint,a,o,this.zone),this.sources.bulb.push(f,p),this.sources.flux.push(..._.toArray())}}dot(e,t,n,r=0,i=-1,a){this.part(n<.105?`bulb`:`bead`,e,t,[n,n,n],J,r,i,a)}bar(e,t,n,r,i=0,a=-1){let o=new W(...t),s=new W(...n),c=s.clone().sub(o),l=c.length(),u=new ti().setFromQuaternion(new Sn().setFromUnitVectors(new W(0,1,0),c.normalize()),`YXZ`);this.part(`pole`,e,o.lerp(s,.5).toArray(),[r,l,r],[u.x,u.y,u.z],i,a)}ring(e,t,n,r,i=0,a=64){for(let o=0;o<a;o++){let s=e=>[t[0]+n*Math.cos(q*e/a),t[1],t[2]+n*Math.sin(q*e/a)];this.bar(e,s(o),s(o+1),r,i)}}appendLights(e){this.kinds.push(...e.kinds);for(let t of Object.keys(this.sources))this.sources[t].push(...e.sources[t])}finish(e,t){for(let[n,r]of this.batches){let i=n.clone();i.setAttribute(`paint`,new Cs(new Float32Array(r.paint),3)),i.setAttribute(`bulb`,new Cs(new Float32Array(r.bulb),2)),i.setAttribute(`info`,new Cs(new Float32Array(r.data),4));let a=new ic(i,t,r.matrices.length);r.matrices.forEach((e,t)=>a.setMatrixAt(t,e)),a.frustumCulled=!1,e.add(a)}this.batches.clear()}},oy=[X,Y,Ev,ey,ty];function sy(e,t){let n=[0xffa652,Q,0xffde38,0xff986d,0xc3dbff][t],r=2166075;e.local([.03,1.95,0],[0,-.64,-.06],()=>{e.part(`ball`,n,[0,-.46,0],[.38,.52,.37]);let i=[.22,.49,0,.24,.2][t];for(let r of[-1,1]){if(i){let a=[-.05,.4+i*.32,r*.335];e.part(t===3?`cone`:`ball`,n,a,[.172,t===3?.53:i,.17],[r*.22,0,.16]),e.part(`ball`,wv,[.033,a[1],a[2]],[.105,i*.76,.105],[r*.22,0,.16])}e.bar(n,[.06,-.37,r*.24],[.39,-.16,r*.4],.145),e.dot(n,[.42,-.15,r*.395],.16)}e.part(`ball`,n,[0,0,0],[.49,.52,.535]);for(let t of[-1,1])e.part(`bead`,r,[.445,.065,t*.2],[.057,.084,.061]),e.dot(Q,[.49,.101,t*.2],.022,1),e.part(`bead`,0xff5975,[.403,-.059,t*.3],[.035,.055,.077],[0,-t*.57,0],.22);e.part(`bead`,t===2?0xff6411:Q,[.48,-.077,0],[.122,.116,.181]),t!==2&&e.dot(r,[.589,-.025,0],.055),t===0&&(e.part(`cone`,Y,[0,.72,0],[.245,.61,.245],[0,0,.18]),e.dot(Z,[-.05,1.023,0],.087,2),e.part(`pole`,X,[.03,.47,0],[.261,.081,.261]))})}function cy(e){oy.forEach((t,n)=>{e.joint=5+n,e.part(`round`,$,[0,.37,0],[1.98,.32,1.42]);for(let n of[-1,1]){for(let t of[-.68,.68])for(let[r,i,a,o]of[[.69,.262,$,0],[.83,.186,Q,.32],[.89,.107,X,1.9]])e.part(`drum`,a,[t,.26,r*n],[i,.15,i],[Math.PI/2,0,0],o);e.part(`soft`,t,[0,.525,n*.796],[1.97,.09,.089],J,3.5)}e.part(`round`,t,[0,.86,0],[2.25,.81,1.63]),e.part(`round`,$,[0,1.19,0],[1.7,.38,1.27]),e.part(`round`,t,[-.843,1.37,0],[.49,1.09,1.59],[0,0,.11]),e.part(`round`,$,[-.601,1.454,0],[.198,.68,1.29],[0,0,.11]),e.part(`round`,t,[.803,1.19,0],[.626,.68,1.536],[0,0,-.23]);for(let n of[-1,1]){e.part(`round`,t,[0,1.208,n*.727],[2.115,.592,.252],[0,0,-.094]),e.bar(Q,[.53,1.28,n*.543],[.374,1.784,n*.53],.056),e.part(`soft`,Q,[0,.859,n*.825],[2.064,.148,.051],J,.5),e.part(`drum`,$,[0,1.08,n*.86],[.4,.055,.4],[Math.PI/2,0,0]),e.part(`star`,Z,[0,1.087,n*.916],[.324,.324,.49],[0,0,-.13],2.8);for(let t=-4;t<=4;t++)Math.abs(t)>1&&e.dot(Q,[t*.215,1.278-.018*t,n*.838],.055,6)}if(e.bar(Y,[.39,1.77,-.545],[.39,1.77,.545],.084),n===0){e.part(`round`,X,[.94,1.028,0],[.895,.726,1.522],[0,0,-.31]);for(let t of[-1,1])e.part(`drum`,$,[1.335,1.031,.43*t],[.215,.15,.215],[0,0,1.32]),e.dot(Q,[1.411,1.055,.43*t],.164,9);e.part(`round`,Y,[1.15,.691,0],[.54,.26,1.473])}n<oy.length-1&&e.part(`pole`,$,[-1.22,.732,0],[.093,.74,.093],[0,0,Math.PI/2]),sy(e,n)}),e.joint=0}var ly=.5,uy=5.1*ly,dy=new W(ly,ly,ly);function fy(e,t,{frame:n}=rv){for(let r=0;r<oy.length;r++){let{p:i,t:a,up:o,right:s}=n(t+uy-r*2.55*ly);e.joints[5+r].makeBasis(a,o,s).scale(dy).setPosition(i)}}function py(e,{frame:t,cx:n}){let{p:r,up:i}=t(e),a=r.clone().addScaledVector(i,-.205),o=new W(n-r.x,0,-8-r.z),s=a.clone();if(Math.abs(o.length()-7)<1.3&&Math.abs(r.x-n)<8.4){let e=o.length()>7.43?-.98:1.13;s.addScaledVector(o.normalize(),e)}return{top:s,anchor:a}}function my(e=rv){let{length:t}=e,n=Math.round(t/1.94),r=Array.from({length:n},(r,i)=>({...py(t*i/n,e),shared:!1}));for(let e of r){if(e.anchor.equals(e.top))continue;let t=r.find(({top:t})=>t.y>e.top.y+3&&Math.hypot(t.x-e.top.x,t.z-e.top.z)<.68);t&&(e.top.x=t.top.x,e.top.z=t.top.z,e.shared=!0)}return r}function hy(e,t=rv){let{frame:n,length:r}=t,i=t!==rv,a=my(t),o=a.length*6,s=Array.from({length:o},(e,t)=>n(r*t/o)),c=(e,t,n)=>{let{p:r,right:i,up:a}=s[e%o];return r.clone().addScaledVector(i,t).addScaledVector(a,-n).toArray()};for(let t=0;t<o;t++){let{p:n}=s[t];for(let n of[-1,1]){let r=c(t,.338*n,.05),a=c(t+1,.338*n,.05);e.bar(i?0xe7b674:0xff8257,r,a,.056,i?.13:.49)}if(e.bar(i?0xbf5f47:8574154,c(t,-.415,.14),c(t,.415,.14),.042,.13),t%6!=0)continue;let{anchor:r,top:o,shared:l}=a[t/6];if(r.equals(o)||(e.bar(7514287,o.toArray(),r.toArray(),.061),e.bar(7514287,[o.x,o.y-.53,o.z],r.toArray(),.039)),l||(e.bar(i?7491666:0x99bac5,[o.x,.05,o.z],o.toArray(),.069,.062),e.part(`pole`,0xddcec9,[o.x,.064,o.z],[.202,.128,.202]),e.part(`pole`,3893103,[o.x,.203,o.z],[.102,.193,.102])),t%12==0||n.y>6){let n=c(t,.414,.43);e.bar(0xe29259,c(t,.414,.13),n,.028),e.dot(i?0xffb548:Z,n,.111,i?5:8)}}}var gy=[`midway`,`wheel`,`swing`],_y=[`village`,`tree`,`takeoff`,`landing`];function vy(e){return e?_y:gy}function yy(e,t){return vy(e)[t]??`tunnel`}var by={midway:[-28,16],wheel:[0,-44],swing:[30,29],village:[0,8],tree:[0,-26],takeoff:[-20,26],landing:[20,26]};function xy(e,t,n,r,a,o,s=0){let[c,l]=by[e];return{...i(t),x:n-c,z:r-l,start:a,end:o,offset:s}}var Sy={midway:[xy(`midway`,6,-34,4,0,.36),xy(`midway`,4,-10,15,.36,1)],wheel:[xy(`wheel`,5,-26,-54,0,.32,21),xy(`wheel`,0,0,by.wheel[1]+i(0).depth,.32,.72),xy(`wheel`,2,39,-20,.72,1)],swing:[xy(`swing`,3,11,-10,0,.26,-16),xy(`swing`,1,30,by.swing[1]+i(1).depth,.26,1)]};function Cy(e){return e===`midway`||e===`wheel`||e===`swing`?Sy[e]:[]}function wy(e){if(!e)return Ty(`midway`,[[-56,a,22],[-51,a,22],[-42,2.64,20],[-33,3.7,19],[-23,2.21,23],[-12,2.65,31.5],[-3,4.4,27],[1,5.2,19],[-1,4.1,10],[-9,2.6,5],[-17,2.1,2],[-21,3.1,-5],[-27,a,-11],[-32,a,-11]]);let t=[[-28,a,6],[-24,a,6],[-19,2.8,6.5],[-14,1.37,6.8],[-9,2.68,6],[-4,2.1,7],[1,1.4,5.7],[6,2.4,2.8],[9,1.95,1]];for(let e=0;e<=48;e++){let n=q*e/32;t.push([12+8.7*Math.sin(n),2.05+e*.188,-8.5+8.7*Math.cos(n)])}return t.push([7.5,10.6,-17.8],[1,7.4,-21],[-5,4,-23],[-12,2.47,-22.5],[-19,4.04,-20],[-23,6.9,-14],[-23.5,4.18,-7],[-21,5.56,0],[-16,8.2,5.4],[-10,7.8,10]),t.push([5,4.58,12.5],[11,2.01,12],[17,3.69,9.2],[22,2.51,6.5],[25,a,6],[28,a,6]),o2(t)}function Ty(e,t){let[n,r]=by[e];return o2(t.map(([e,t,i])=>[e-n,t,i-r]))}function Ey(){return Ty(`wheel`,[[-32,a,-11],[-36,a,-11],[-44,3.4,-16],[-45,5.8,-27],[-43,4.6,-38],[-36,3.1,-47],[-25,2.7,-46],[-14,a,-40.89],[-8,a,-40.89],[0,a,-40.89]])}function e2(){return Ty(`wheel`,[[0,a,-44.61],[9,a,-44.61],[18,2.7,-42],[24,5.6,-31],[25,4.1,-21],[23,2.6,-10],[21,3.9,-2],[16,a,2],[12,a,2]])}function t2(){return Ty(`swing`,[[12,a,2],[8,a,2],[3,3.9,5],[4,4.2,13],[9,4.5,23],[17,2.4,32],[26,a,35],[30,a,35]])}var n2={x:45,z:-23,radius:14,yaw:-Math.atan2(8,5)},r2={x:-21,z:-56.5,radius:10,y:8.9,deck:2.05,railZ:2.5,railY:3.45,portalHeight:.72,portalRadius:1.76,trim:.132};function i2(){let{x:e,railY:t,railZ:n}=r2,r=r2.z+n;return Ty(`tree`,[[28,a,14],[31,a,14],[36,3.3,10],[39,6.1,3],[47,4.5,-3],[51,1.8,-9],[50,.92,-15],[n2.x,.84,n2.z],[40,.94,-31],[37,2.3,-38],[31,5.1,-47],[24,6.3,-56],[15,5.7,-62],[8,7.9,-62],[1,6.7,-57],[e+15,t,r],[e+9,t,r],[e,t,r],[e-9,t,r],[e-15,t,r],[-42,4.4,-50],[-44,5.8,-42],[-39,4.5,-34],[-30,6.6,-30],[-19,5,-24],[-12,2.7,-20],[-5,a,-20],[0,a,-20]])}function a2(){return Ty(`tree`,[[0,17.05,-26.65],[5,17.05,-26.65],[13,15.6,-25],[18,13.8,-20],[18,13.3,-13],[14,14.9,-9],[6,14.7,-10],[-4,11.6,-14],[-15,9.7,-15],[-25,7,-12],[-34,3.2,-10],[-44,4.3,-12],[-53,5.6,-18],[-62,3.1,-15],[-65,1.65,-6],[-61,2.3,4],[-56,6.2,14],[-54,10.6,24],[-55,7.8,33],[-51,4.7,37],[-44,a,32],[-40,a,32]])}function o2(e){let t=new sl(e.map(([e,t,n])=>new W(e,t,n)));return t.arcLengthDivisions=4e3,e=>t.getPointAt(e)}function s2(e,r,i){let{feature:a,tree:o,length:c}=e,{smoothstep:l,lerp:u}=H,d=e.point(r),f=0,p=0,m=0;for(let e=-8;e<=8;e++){let t=i(r+1.6*e);f+=t.x/17,p+=t.z/17,m+=t.y/17}let h=1.065,g=0,_=0;m=3+.42*m,p-=4;function v(e,t,n,r,i){f=u(f,e,i),m=u(m,t,i),p=u(p,n,i),h=u(h,r,i)}let y=f+e.origin.x,b=p+e.origin.z;if(f-=.51*Math.sign(y)*Math.max(0,Math.abs(y)-21),p+=.64*Math.max(0,-b-29),p-=.36*Math.max(0,b-18),e.district===`midway`&&v(.37*d.x+1,4.6,-7+.27*(d.z+7),1.16,l(c-r,0,37)),e.district===`village`){let e=1-l(r,c-38,c);v(.19*d.x,4.4,-6+.19*(d.z+6),1.13,e);let t=l(r,20,59)*l(-r,-156,-113);v(10.2+.13*(d.x-12),8.23,-8+.09*(d.z+9),.87,t)}if(a?.name===`wheel`&&(v(-24,6,3,1.15,l(r,14,45)*l(a.entry-r,0,38)),v(27,6,24,1.18,l(r-a.exit,18,45)*l(c-r,0,25)),v(0,s,t,1.07,l(Math.min(r-a.entry,a.exit-r),-30,0))),a?.name===`swing`&&(v(-21,5,-24,1.2,l(r,0,14)*l(a.entry-r,12,40)),v(0,5.3+.16*d.y,n,.95,l(Math.min(r-a.entry,a.exit-r),-20,0))),o){if(e.crossings){let t=r-e.crossings.cave,n=r-e.crossings.globe,i=l(t,0,t-n),a=n2.x-e.origin.x,o=r2.x-e.origin.x,s=n2.z-e.origin.z,c=r2.z-e.origin.z,f=l(t,-41,-8)*l(-n,-42,-8);v(-31,5.7,-13,1.12,l(n,12,35)*l(-n,-71,-40)),v(u(u(a,o,i),d.x,.39),5.4+2.1*i,u(u(s,c,i),d.z-1.5,.33),.86+.16*i,f)}v(0,6,vv.z,1.2,l(r,o.entry-48,o.entry-19)*l(o.entry-r,0,23)*.83);let t=c-r;g=l(-t,-120,-73)*l(t,0,32),_=g*l(-t,-66,-29),v(-60+.55*(d.x+60),4.3+_*8.3,32+.6*(d.z-32),.92+.26*_,g),v(0,8.7+2.74*l(o.turn(r),1.1,vv.turns),vv.z,1.04,l(Math.min(r-o.entry,o.exit+9-r),-24,0))}if(e.flight){let t=1-l(Math.abs(e.flightPhase(d.x)),36,56);v(d.x+4,d.y+2.1,d.z,.69,t)}return{x:f,z:p+8,y:m,zoom:h,festival:g,sky:_}}var c2=e=>23+(e%3+3)%3;function l2(e,t,n){let r=0x811c9dc5;for(let i of JSON.stringify([e,t,n]))r=Math.imul(r^i.charCodeAt(0),16777619);return()=>{r=r+0x6d2b79f5|0;let e=Math.imul(r^r>>>15,1|r);return(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/4294967296}}var u2=e=>e*e*(3-2*e);function d2(e,t=!1){return 145-(t?3.7:7.4)*(e-a)-7.4*a}function f2(e,t,n,r,i){let a=Math.ceil(e/.4),o=e/a,s=new Float32Array(a+1),c=new Float32Array(a+1),l=t===`loop`||t===`double`,u=(l?34:t===`helix`?60:44)*Math.PI/180;for(let e=1;e<a;e++){let t=e*o,{p:a,right:s,up:d}=i(t),f=1.15,p=n(t+f).add(n(t-f)).addScaledVector(a,-2).multiplyScalar(d2(a.y,r)/(f*f));p.y+=9.81;let m=Math.atan2(p.dot(s),Math.max(l?4:9.81,p.dot(d)));c[e]=Math.max(-u,Math.min(u,m))}let d=Math.ceil((t===`helix`?7:t===`slalom`?5.8:4.5)/o);for(let e=1;e<a;e++){let t=0,n=0;for(let r=-d;r<=d;r++){let i=(1-(r/d)**2)**2;t+=i*(c[e+r]??0),n+=i}s[e]=t/n*u2(Math.min(1,e*o/5,(a-e)*o/5))}return t=>{if(t<=0||t>=e)return 0;let n=t/o,r=Math.min(a-1,Math.floor(n));return s[r]+(n-r)*(s[r+1]-s[r])}}function p2(e,t){return e<=0?`hills`:e===1?`climb`:e===2?`loop`:e===3?`helix`:e%4==0?`slalom`:e%2==0?t()<.5?`hills`:`climb`:e>=7&&(e%12==9||t()<.36)?`double`:t()<.5?`loop`:`helix`}function m2(e,t){if(t<0)return{plot:t,element:null};let n=e===`thrills`?mv.length:0;if(t<n)return{plot:0,element:mv[t]};let r=t-n,i=Math.floor(r/3),a=r-i;if(r%3!=2)return{plot:a,element:null};let o=[...mv],s=l2(e,Math.floor(i/o.length),`elements`);for(let e=o.length-1;e>0;e--){let t=Math.floor(s()*(e+1));[o[e],o[t]]=[o[t],o[e]]}return{plot:a,element:o[i%o.length]}}function h2(e,t,n=!1,r=!1){let s=r?yy(!n,t):null,l=s===`landing`?10:c2(t),u=r?function(e,t){let n=yy(e,t),[r,i]=n===`tunnel`?t<0?e?[-56,8]:[-84,16]:e?[68,26]:[86,29]:by[n];return new W(r,0,i)}(!n,t):new W(t*56,0,0),d=s===`midway`||s===`village`,{plot:f,element:p}=s?{plot:t,element:null}:m2(e,!n&&e===`flight`&&t>=0&&t<5&&t!==2?t+(t<2?3:-3):t),m=l2(e,f,`rail`),h=s?s===`wheel`?i(0):s===`swing`?i(1):null:n&&!p?i(f):null,g=h?.name===`wheel`||h?.name===`swing`?h:null,_=s?s===`tree`:!n&&!p&&f%7==0,v=f%14,y=s?s===`takeoff`||s===`landing`?s:null:!n&&!p&&(v===2||v===3||v===10||v===11)?f%2==0?`takeoff`:`landing`:null,b=!!y||_||g?.name===`wheel`||p===`topHat`,x=g?.name===`wheel`?`loop`:g||_||d?`helix`:p2(f,m),S=p??(y?`flight`:d?`circuit`:s===`tunnel`?`tunnel`:x),C=4.35+m()*.73+Math.min(1.25,Math.max(0,f-2)*.13),w=(p?l2(e,t,`hand`)():m())<.5?1:-1,T=m()<.5?2:3,E=S===`climb`?5+m()*2.6:1.9+m()*1.25,D=p?_v(p,w):null,O=[],k=[];function A(e,t,n){let r=O.length-1;j(t,n),k.push({first:r,last:O.length-1,x:e})}function j(e,t){for(let n=+!!O.length;n<=e;n++)O.push(t(n/e))}let M=s===`swing`?1:c.turns,N=a,ee=r&&y?40:56;function P(e){let t=ee*(e-.5),n=Math.min(1,Math.max(0,(e-.15)/.7));return new W(t,N,6+(r?6*Math.sin(Math.PI*n)**2:0))}let te=e=>e*56/ee+(y===`takeoff`?-28:28);if(d)j(1800,wy(!n));else if(s===`tunnel`)j(56,e=>new W(56*(e-.5),N,6));else if(y)j(560,e=>{let t=P(e),n=Math.max(0,1-Math.abs(te(t.x))/29),r=n*n*n*(10+n*(-15+6*n));return t.setY(N+16.6*r).setZ(t.z+-4.6*r)});else if(D)O.push(...D.points),k.push(...D.holds);else if(_)r?j(1450,i2()):j(220,e=>new W(28*(e-1),N+1.36*Math.sin(Math.PI*e)**2,6)),A(0,480*vv.turns,yv),r?j(920,a2()):j(300,e=>{let t=u2(Math.max(0,(28*e-5)/23));return new W(28*e,N+vv.rise*(1-t),6-(vv.radius-vv.inner)*(1-u2(e)))});else if(g?.name===`wheel`){let{radius:e,lane:t}=o,n=g.depth;function i(e,r){let i=u2(Math.max(0,(28*e-11)/17)),a=n-r*t;return new W(r*28*e,N+1.95*Math.sin(Math.PI*i)**2,a+(6-a)*i)}r?j(680,Ey()):j(210,e=>i(1-e,-1)),A(0,520,n=>{let r=q*n;return new W(e*Math.sin(r),N+e*(1-Math.cos(r)),g.depth+t*Math.cos(r*.5)-1.45*Math.sin(r)**3)}),r?j(720,e2()):j(210,e=>i(e,1))}else if(g?.name===`swing`){let e=c.radius,t=c.rise*M/c.turns;s===`swing`?j(340,t2()):j(210,e=>new W(28*(e-1),N+1.64*Math.sin(Math.PI*e)**2,6)),A(0,480*M,n=>{let r=q*M*n,i=e=>e<.08?e*e/.16:e-.04,a=n<.5?i(n)/.92:1-i(1-n)/.92;return new W(e*Math.sin(r),N+t*a,g.depth+e*Math.cos(r))}),j(240,e=>new W(28*e,N+t*(1-u2(e)),6+2.15*Math.sin(Math.PI*e)**2))}else if(S===`slalom`){let e=3.25+m()*.64;j(480,t=>{let n=Math.sin(Math.PI*t)**2;return new W(56*(t-.5),N+E*n*(1+.5*Math.cos(3*q*t)),6+w*e*n*Math.sin(2*q*t))})}else if(S===`hills`||S===`climb`)j(420,e=>new W(56*(e-.5),N+E*Math.sin(Math.PI*e*T)**2*(.73+.27*Math.sin(Math.PI*e)),6+w*4.35*Math.sin(Math.PI*e)**2*Math.sin(q*e)));else if(S===`helix`){let e=f>=9?2:1,t=e*4.6;j(200,e=>new W(28*(e-1),N+1.6*Math.sin(Math.PI*e)**2,6)),A(0,300*e,n=>new W(6*Math.sin(q*e*n),N+t*(n-Math.sin(q*n)/q),6*Math.cos(q*e*n))),j(200,e=>new W(28*e,N+t*(1-u2(e)),6))}else{let e=S===`double`?[-11,11]:[0],t=-28,n=6;for(let r of e){let e=w*(r>0?-1.9:1.9),i=6-e;j(170,e=>new W(t+(r-t)*e,N+1.3*Math.sin(Math.PI*e)**2,n+(i-n)*u2(e))),A(r,360,t=>{let n=q*t,a=1-Math.cos(n);return new W(r+C*Math.sin(n)*(1+.22*Math.cos(n)),N+C*a,i+2*e*u2(t)+e*.64*a*(2-.5*a))}),t=r,n=6+e}j(170,e=>new W(t+(28-t)*e,N+1.3*Math.sin(Math.PI*e)**2,n+(6-n)*u2(e)))}function ne(e){let t=Math.sqrt(d2(e.y,b));if(s&&n&&s!==`tunnel`){let n=s===`midway`?e.x+28:s===`swing`?28-e.x:1/0,r=s===`wheel`?Math.min(1,Math.max(0,(21-Math.abs(e.x))/10))*u2(Math.max(0,1-Math.abs(e.z)/16)):0;return t*(1-.37*u2(Math.min(1,n/10))*(1-r))}if(s===`tree`){let n=e.x+u.x,r=e.z+u.z;if(n<-40&&r>-26)return t*(1-.59*(u2(Math.min(1,(-40-n)/13))*u2(Math.min(1,(r+26)/8))));let i=Math.hypot(n-n2.x,r-n2.z),a=Math.hypot(n-r2.x,r-r2.z-r2.railZ);return t*(1-.56*u2(Math.min(1,Math.max(0,(21-Math.min(i,a))/11))))}if(!y)return t;let r=56-Math.abs(te(e.x));return t*(1-.49*u2(Math.min(1,r/6))*u2(Math.max(0,Math.min(1,(26-r)/10))))}let F=[0],re=[0];for(let e=1;e<O.length;e++){let t=O[e].distanceTo(O[e-1]);F.push(F[e-1]+t),re.push(re[e-1]+t/ne(O[e]))}function ie(e,t){let n=0,r=e.length-1;for(;r>n+1;){let i=n+r>>1;e[i]<=t?n=i:r=i}return n}let I=F.at(-1),ae=re.at(-1),oe=new W(1,0,0),L=s===`swing`||s===`wheel`?-1:1,se=s===`wheel`||s===`midway`?-1:1;function ce(e){if(e<=0)return O[0].clone().addScaledVector(oe,L*e);if(e>=I)return O.at(-1).clone().addScaledVector(oe,se*(e-I));let t=ie(F,e);return O[t].clone().lerp(O[t+1],(e-F[t])/(F[t+1]-F[t]))}function le(e){let t=ce(e),n=e<=0?new W(L,0,0):e>=I?new W(se,0,0):ce(e+.12).sub(ce(e-.12)).normalize(),r=(s===`wheel`?e>=F[k[0].first]&&e<=F[k[0].last]:D||S===`loop`||S===`double`)?new W(0,0,1).addScaledVector(n,-n.z).normalize():new W(-n.z,0,n.x).normalize();return{p:t,t:n,right:r,up:r.clone().cross(n)}}let ue=D?e=>{let t=ie(F,e),n=D.rolls;return n[t]+(n[t+1]-n[t])*(e-F[t])/(F[t+1]-F[t])}:f2(I,y?`hills`:x,ce,b,le),de=g?{...g,turns:M,entry:F[k[0].first],exit:F[k[0].last]}:null;function fe(e,t){let n=1/0,r=0;for(let i=0;i<k[0].first;i++){let a=(O[i].x+u.x-e)**2+(O[i].z+u.z-t)**2;a<n&&(n=a,r=i)}return F[r]}return{id:t,plot:f,district:s,joint:l,origin:u,span:ee,runwayFrame:function(e){let t=P(e),n=P(e+1e-4).sub(P(e-1e-4)).normalize(),i=e*560,a=Math.min(559,Math.floor(i)),o=F[a]+(i-a)*(F[a+1]-F[a]),s=new W(-n.z,0,n.x).applyAxisAngle(n,r?ue(o):0);return{p:t,up:s.clone().cross(n),right:s}},flightPhase:te,kind:S,element:p,length:I,duration:ae,point:ce,frame:function(e){let{p:t,t:n,right:r,up:i}=le(e),a=ue(e);return i.multiplyScalar(Math.cos(a)).addScaledVector(r,Math.sin(a)),r.crossVectors(n,i),{p:t,t:n,right:r,up:i,bank:a}},distance:function(e){let t=ie(re,e);return F[t]+(F[t+1]-F[t])*(e-re[t])/(re[t+1]-re[t])},follow:function(e){let t=Math.min(d?11:6,e,I-e),n=0;for(let r=-4;r<=4;r++){let i=e+t*r/4,a=k.find(e=>i>=F[e.first]&&i<=F[e.last]);n+=a?.x??ce(i).x}return n/9},crossings:s===`tree`?{cave:fe(n2.x,n2.z),globe:fe(r2.x,r2.z+r2.railZ)}:null,feature:de,tree:_?function(){let{first:e,last:t}=k[0],n=F[e],r=F[t],i=r-uy,a=ie(F,i);return{entry:n,exit:r,summit:re[a]+(re[a+1]-re[a])*(i-F[a])/(F[a+1]-F[a]),turn:function(i){if(i<n)return(i-n)/(q*vv.radius);if(i>=r)return vv.turns+(i-r)/(q*vv.inner);let a=ie(F,i);return vv.turns*(a-e+(i-F[a])/(F[a+1]-F[a]))/(t-e)}}}():null,flight:y,speed:ne,boost:b}}var g2=`tour`,_2=new Map,v2=.87;function y2(e){if(!_2.has(e)){let t=vy(e).map((t,n)=>h2(g2,n,!e,!0));_2.set(e,{duration:t.reduce((e,t)=>e+t.duration,0),length:t.reduce((e,t)=>e+t.length,0),start:t[0].distance(v2)})}return _2.get(e)}var b2=class{seed;pieces=new Map;id=0;start=0;metres=0;fairground;tour;constructor(e,t=!1,n=!1){this.seed=e,this.fairground=t,this.tour=n}get(e){return this.pieces.has(e)||this.pieces.set(e,h2(this.seed,e,this.fairground,this.tour)),this.pieces.get(e)}at(e){for(e<this.start&&(this.id=0,this.start=this.metres=0,this.tour||this.pieces.clear());e>=this.start+this.get(this.id).duration;){let e=this.get(this.id++);this.metres+=e.length,this.start+=e.duration,this.tour||this.pieces.delete(this.id-2)}let t=this.get(this.id),n=t.distance(e-this.start),r=e=>{let n=t;for(;e<0;)n=this.get(n.id-1),e+=n.length;for(;e>n.length;)e-=n.length,n=this.get(n.id+1);return{part:n,s:e}},i=this.tour?s2(t,n,e=>{let{part:n,s:i}=r(e);return n.point(i).add(n.origin).sub(t.origin)}):null,a=i?.x??t.follow(n),o=i?.z??0,s=e=>{let{part:n,s:i}=r(e),s=n.frame(i);return s.p.x+=n.origin.x-t.origin.x-a,s.p.z+=n.origin.z-t.origin.z-o,s},c=t.point(n),l=t.speed(c),u=t.tree?{turn:t.tree.turn(n+uy),age:e-this.start-t.tree.summit}:null,d=t.crossings,f=d?{cave:n+uy-d.cave,globe:n+uy-d.globe}:null,p=t.district===`tree`?e-this.start-t.duration:t.district===`takeoff`?e-this.start:t.district===`landing`?e-this.start+this.get(t.id-1).duration:null,m=t.flight?t.flightPhase(c.x):null;return{id:t.id,piece:t,x:a,z:o,view:i,d:n,speed:l,lights:u,winter:f,festival:p,flightX:m,metres:this.metres+n,frame:s,point:e=>s(e).p}}},x2=Array.from({length:12},(e,t)=>t+1),S2=[`Very easy`,`Easy`,`Medium`,`Hard`,`Very hard`],C2=[.3,.55,1,1.5,2.1];function w2(e){let t=x2.filter(t=>Array.isArray(e)&&e.includes(t));return t.length?t:x2.slice(1)}function T2(e,t=Math.random){let n=w2(e),r=[];return()=>{if(!r.length){r=n.flatMap(e=>x2.map(t=>[e,t]));for(let e=r.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[r[e],r[n]]=[r[n],r[e]]}}return r.pop()}}var E2=class{next;drag;feedbackTime=0;accepted;fact;state=`ready`;answer=``;correct=0;score=0;streak=0;bestStreak=0;momentum=0;feedback=``;constructor(e,t,n=Math.random){this.next=T2(e,n),this.fact=this.next(),this.drag=.075*(C2[t]??1)}get shown(){return this.accepted??this.fact}get digits(){return this.accepted?String(this.accepted[0]*this.accepted[1]):this.answer}get boost(){return this.feedback===`correct`?(this.feedbackTime/.72)**2:0}get remaining(){return Math.log1p(this.momentum/.6)/this.drag}pause(){this.state===`riding`&&(this.state=`paused`)}resume(){this.state===`paused`&&(this.state=`riding`)}input(e){if(this.state!==`paused`&&this.state!==`over`&&(e!==`Enter`||this.answer)){if(e===`Backspace`)this.answer=this.answer.slice(0,-1);else if(e===`Escape`)this.answer=``;else if(/^\d$/.test(e)&&this.answer.length<3)this.answer+=e;else if(e!==`Enter`)return;if(this.accepted=void 0,this.feedback=``,this.answer){if(Number(this.answer)===this.fact[0]*this.fact[1])this.momentum=this.state===`ready`?.72:Math.min(1,this.momentum+.34),this.state=`riding`,this.streak++,this.correct++,this.bestStreak=Math.max(this.streak,this.bestStreak),this.score+=100+10*Math.min(this.streak-1,10),this.accepted=this.fact,this.fact=this.next(),this.feedback=`correct`;else if(e===`Enter`)this.streak=0,this.feedback=`retry`;else return;return this.answer=``,this.feedbackTime=.72,this.feedback}}}advance(e){if(this.state===`over`||this.state===`paused`||e<=0||(this.feedbackTime=Math.max(0,this.feedbackTime-e),this.feedbackTime<=.37&&(this.accepted=void 0),this.feedbackTime||(this.feedback=``),this.state===`ready`))return 0;let t=this.remaining,n=Math.min(e,t),r=-(this.momentum+.6)*Math.expm1(-this.drag*n);return this.momentum=Math.max(0,this.momentum-r),e>=t&&(this.momentum=0,this.state=`over`),2*(r/this.drag-.6*n)}},e4=e=>document.getElementById(e),t4=`keep-going-tour-settings`;function n4(e){try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}}function r4(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var{smoothstep:i4}=H,{abs:a4,sin:o4,cos:s4,max:c4}=Math;function l4(e,t){let n=78-24*i4(-t,13,53);return c4(e-(64-28*i4(-t,26,65)),-e-n,-t-67,t-57)}function u4(e,t){let n=l4(e,t),r=5+2.4*o4(.13*e+.11*t)+2.8*s4(.08*e-.21*t)+1.7*o4(.26*e-.08*t),i=9+4*o4(e*.114+t*.15)+4*s4(e*.19-t*.09)+2*o4(e*.33+t*.28);return-1+(e<0?i4(-t,-17,21):1)*(i4(n,-4,14)*r+i4(n,19,48)*i)}function d4(e){let t=l2(`tour`,0,`fells`),n=[],r=[];function i(e,t,i,a,o=1){n.push(...e,...t,...i);let[s,c,l]=a;for(let e=0;e<3;e++)r.push(s*o,c*o,l*o)}function a(e,t,n,r,a,o=1){i(e,t,n,a,o),i(e,n,r,a,o)}let o=[.101,.174,.34],s=[.045,.063,.148],c=[.009,.025,.061],l=[];for(let[e,n]of[[-64,-49],[-82,-32],[-38,-82],[5,-83],[41,-68],[75,-22],[76,4],[81,31]])for(let r=0;r<4;r++){let c=e+r*5.8-8+t(),u=n+9*t()-5,d=l4(c,u);if(d<7||d>24)continue;let f=c4(u4(c,u),1.2),p=1.12+t()*.52;l.push([c,f,u]);let m=(e,t,n)=>[c+p*e,f+t*p*.61,u+p*n],h=[.094,.042,.082],g=[1.11,.42,.092];a(m(-1,-4,1),m(1,-4,1),m(1,2.5,1),m(-1,2.5,1),h),i(m(-1,2.5,1),m(1,2.5,1),m(0,4,1),h),a(m(-.14,2.59,1.02),m(.14,2.59,1.02),m(.14,3.02,1.02),m(-.14,3.02,1.02),g,.8),a(m(-.18,0,1.02),m(.18,0,1.02),m(.18,1.74,1.02),m(-.18,1.74,1.02),s,.33),a(m(.57,2.92,-.22),m(.87,2.92,-.22),m(.87,4.47,-.22),m(.57,4.47,-.22),h);for(let e of[-1,1])a(m(e,-4,-1),m(e,-4,1),m(e,2.5,1),m(e,2.5,-1),h,.58),a(m(e*1.22,2.33,-1.24),m(e*1.22,2.33,1.24),m(0,4.2,1.24),m(0,4.2,-1.24),o,1.21+e*.41),a(m(e*.34,.86,1.01),m(e*.76,.86,1.01),m(e*.76,1.78,1.01),m(e*.34,1.78,1.01),g),a(m(e*1.01,.9,-.28),m(e*1.01,.9,.28),m(e*1.01,1.69,.28),m(e*1.01,1.69,-.28),g,.74)}let u=n.length,d=new W,f=new W;function p(e,t,n){d.set(t[0]-e[0],t[1]-e[1],t[2]-e[2]),f.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]),d.cross(f).normalize();let r=a4(d.y),a=c4(0,.56*d.x+.76*d.y+.34*d.z),c=i4((e[1]+t[1]+n[1])/3,6,23);i(e,t,n,r<.49&&c<.85?s:o,(.26+.84*a)*(.74+1.31*c))}let m=[];for(let e=-51;e<=20;e++){let n=[];m.push(n);for(let r=-51;r<=51;r++){let i=r*3+1.48*t(),a=e*3+1.48*t(),o=u4(i,a)+i4(l4(i,a),9,42)*t()*1.85;for(let[e,t,n]of l)o=H.lerp(o,t,1-i4((i-e)**2+(a-n)**2,6,25));if(n.push([i,o,a]),r===-51||e===-51||l4(i,a)<-10)continue;let s=m[m.length-2],c=n.length-1;p(s[c-1],n[c-1],n[c]),p(n[c],s[c],s[c-1])}}for(let e=u;e<n.length;e+=3)for(let[t,,i]of l){let a=(n[e]-t)**2+(n[e+2]-i-2)**2;if(a>=16)continue;let o=.69*(1-a/16)**3;r[e]+=o,r[e+1]+=.34*o,r[e+2]+=.062*o}function h(e,n,r){let s=c4(0,u4(e,n))-.31*r,l=t();for(let t=0;t<3;t++){let u=r*(.27-.052*t),d=s+r*(.12+.218*t),f=(t,i)=>[e+i*u*s4(t),d+(1-i)*r*.51,n+i*u*o4(t)],p=[e,d+r*.51,n];for(let e=0;e<5;e++){let n=l+q*e/5,r=n+q/5,s=.48+.34*c4(0,s4(n+.11))+.068*t;a(f(n,1),f(r,1),f(r,.84),f(n,.84),c,s),i(f(n,.84),f(r,.84),p,o,s*.85)}}}for(let e=0;e<1540;e++){let e=196*t()-100,n=143*t()-99,r=l4(e,n);r<0||r>26||n>43||e<0&&n>8||l.some(([t,,r])=>(t-e)**2+(r-n)**2<10)||o4(e*.33+n*.15)+s4(n*.53-e*.19)<-.79||h(e,n,3.8+t()*5.2)}let g=new So;g.setAttribute(`position`,new G(n,3)),g.setAttribute(`pigment`,new G(r,3));let _=new ys(g,new Cd({uniforms:e,side:2,vertexShader:`
      attribute vec3 pigment;
      uniform float ambient;
      uniform vec2 surfaceOrigin;
      varying vec3 tone;
      void main(){
        vec3 p=position-vec3(surfaceOrigin.x,0.,surfaceOrigin.y);
        vec4 v=viewMatrix*vec4(p,1.);
        float mist=smoothstep(85.,175.,-v.z);
        vec3 blue=mix(vec3(.071,.105,.24),vec3(.136,.127,.308),mist);
        float windows=step(.8,pigment.r);
        tone=mix(pigment*mix(ambient,1.,windows),blue*ambient,.72*mist);
        // Keep the far ridges inside the depth range during the low pan.
        if(v.z< -172.)v.xyz*=(172.+54.*(1.-exp((v.z+172.)/54.)))/-v.z;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`varying vec3 tone; void main(){gl_FragColor=vec4(tone,1.);}`}));return _.frustumCulled=!1,_}var f4=`
uniform int mode;
uniform bool clustered;
uniform float power,travel,cycle,rideAngle,swingPower,swingAngle;
// Active spotlight zone and per-stage (motion phase, light power).
uniform float midway;
uniform vec2 shows[5];
// Angular position of the lead sleigh and seconds relative to the summit.
uniform vec2 treeCue,winterCue;
uniform float clockCue;
uniform vec4 riders;
float rideGain(float zone){return shows[int(zone)-10].y;}
uniform vec3 trainPos;
float intensity(vec3 p,vec3 data){
  float g=data.x, phase=data.y, zone=data.z;
  if(g==0.)return 0.;
  float d=length(p-trainPos);
  if((zone==14.||zone==9.)&&phase>=0.&&zone==midway){
    float passing=1.-smoothstep(1.4,5.8,d);
    g*=1.+1.15*passing*passing;
  }
  if(zone==6.){
    float age=treeCue.y;
    if(phase<0.){
      float ignition=smoothstep(-.065,.035,age);
      return g*(.013+ignition*(1.+2.1*exp(-max(0.,age)*5.)));
    }
    float delta=treeCue.x-phase;
    float lit=smoothstep(-.037,.005,delta);
    float crest=1.-smoothstep(.005,.091,abs(delta));
    float ripple=1.-smoothstep(0.,.23,abs(age-.36*(3.-phase)));
    return g*(.005+lit*(.57+1.27*crest+.84*ripple));
  }else if(zone>=10.){
    if(phase<0.)g*=.3+.78*rideGain(zone);
  }else if(zone==9.){
    if(phase<0.)g*=.21+.85*swingPower;
    else if(mode==0)g*=.2+swingPower;
  }else if(zone==0.){
    float lit=1.-smoothstep(2.,13.,d);
    g*=.72+lit*lit*.48;
  }else if(zone==1.){
    float arrival=1.-smoothstep(2.,10.,d);
    float wave=.5+.5*cos(d*1.4);
    g*=g<.5?.65+.58*arrival:.28+(1.1+wave*wave)*arrival;
  }else if(zone==4.&&phase< -1.){
    float delta=phase< -128.?clockCue+160.+phase:phase< -64.?winterCue.y+96.+phase:winterCue.x+32.+phase;
    float lit=smoothstep(-2.,.6,delta);
    g*=.055+lit*(.81+1.28*(1.-smoothstep(.2,3.,delta)));
  }else if(zone==4.){
    float nearTrain=1.-smoothstep(2.,12.,d);
    g*=.74+.48*nearTrain;
    if(phase>=0. && mode==0)g*=.64+nearTrain*(1.15+.77*cos(phase-travel*1.15));
  }else if(zone==3.){
    if(mode!=0 && phase>=0.)return g;
    float chase=.5+.5*cos(travel*1.5-phase);
    float pulse=phase<0.?1.:.19+1.38*chase*chase;
    g*=((phase<0.?.21:.115)+power*pulse);
  }
  return g;
}
// Integer oscillations per lap keep every sparkle periodic when seeking.
// The output controls the bulb, its irradiance and its diffraction glint.
vec3 bulbLight(vec3 rgb,vec4 info,vec2 bulb,out float flash){
  flash=0.;
  if(bulb.x==0.||mode==0)return rgb;
  float seed=bulb.y,phase=info.z,zone=info.w;
  float t=6.2831853*cycle;
  float beat=.5+.5*cos(t*(9.+floor(13.*seed))+seed*109.);
  float slow=.5+.5*sin(t*(2.+floor(seed*5.))+seed*93.);
  flash=pow(beat,9.)*smoothstep(.38,.97,slow);
  // Let individual bulbs fall quiet between glints even while a whole
  // bank is chasing. This rhythm stays independent of the ambient slider.
  float shimmer=.5+.5*sin(t*(13.+floor(seed*19.))+seed*217.);
  float sparkle=.56+.55*shimmer+.92*flash;
  float gain=.54+.48*slow+.31*beat+2.7*flash;
  if(zone==6.){
    float wave=.5+.5*cos(phase*23.-t*8.);
    gain=.61+.36*shimmer+.28*wave+flash*2.9;
    if(phase<0.)gain=1.+flash;
  }else if(zone>=10. && phase>=0.){
    // Light runs up the legs and out along the boom. The Waltzer has
    // counter-rotating scallops, the slide a descending string of crests.
    float motion=shows[int(zone)-10].x*6.2831853;
    float wave=zone==10.?2.*phase-7.*motion:
      zone==11.?5.*phase+(info.x==31.?8.:-6.)*motion:4.*phase-7.*motion;
    // Follow the reversal of the surf cranks. Counter-chase around
    // the wheel rim and along the roof and sill of each tumbling car.
    if(zone==13.){
      float travelOut=smoothstep(0.,1.,1.-abs(2.*shows[int(zone)-10].x-1.));
      wave=3.*phase-18.849556*travelOut;
    }
    if(zone==14.){
      // The eight lit crests on the loop track the eight pod axles.
      bool track=info.x>=23.&&info.x<=25.;
      wave=track?8.*(phase-motion):info.x==50.?3.*phase+5.*motion:phase-6.*motion;
    }
    float pulse=.5+.5*cos(wave);
    float peak=pulse*pulse*pulse;
    float on=rideGain(zone);
    if(zone==12. && phase<6.284){
      // A small wave of light runs alongside each sliding mat, trailing
      // it by a couple of bulbs. Hidden riders have progress -1.
      vec4 delta=abs(phase/6.2831853+.012-riders);
      float d=min(min(delta.x,delta.y),min(delta.z,delta.w));
      peak=.16*peak+1.14*(1.-smoothstep(.004,.045,d));
    }
    flash*=on*(.28+.72*peak);
    gain=.13+.09*slow+on*(.18+1.96*peak)*sparkle+flash*2.1;
  }else if(zone==9. && phase>=0.){
    float wave=info.x>=23.&&info.x<=25.?10.*(phase-swingAngle):info.x==0.?4.*(phase-swingAngle):info.x==12.?phase-swingAngle*4.:phase+swingAngle*5.;
    float pulse=.5+.5*cos(wave);
    flash*=.13+.87*swingPower;
    float chase=.23+1.66*pulse*pulse;
    return rgb*(.12+swingPower*chase*sparkle+flash*2.45);
  }else if(zone==8.){
    // Phase is the azimuth of a stationary bulb. Three coloured crests
    // rotate in step with the actual hubs, with a short trailing ripple.
    float a=phase-rideAngle-.3;
    vec3 weight=.5+.5*cos(a-vec3(0.,2.094395,4.18879));
    weight*=weight;
    weight*=weight;
    weight*=weight;
    float ripple=.5+.5*cos(18.*a-rideAngle*5.);
    vec3 wash=mat3(vec3(1.,.01,.24),vec3(.01,.78,1.),vec3(1.,.33,.016))*weight;
    flash*=.64*power;
    return rgb*(.041*vec3(1.,.44,.14)+power*wash*(.27+1.94*ripple*ripple+flash)*sparkle);
  }else if(zone==4.&&phase< -1.){
    gain=.63+.41*shimmer+flash*2.4;
  }else if(zone==4.){
    // Intermittent clear, ruby, jade and ice-blue bulbs amid warm gold.
    vec3 tint=seed<.135?vec3(1.,.012,.082):seed<.27?vec3(.015,1.,.48):
      seed<.41?vec3(.032,.38,1.):seed<.49?vec3(1.,.065,.52):vec3(1.,.48,.072);
    rgb=max(rgb.r,max(rgb.g,rgb.b))*tint;
    float wave=phase<0.?slow:.5+.5*cos(phase-t*6.);
    gain=.11+(.65*slow+.96*wave*wave)*sparkle+5.*flash;
  }else if(zone==3. && phase>=0.){
    // Outward pairs along the arms, a counter-chase on the cars and
    // the slower ring around the platform all follow the train clutch.
    float run=info.x==0.?rideAngle*3.-phase:
      info.x==1.?rideAngle*7.-phase:rideAngle*5.+phase+info.x*2.094395;
    float chase=.5+.5*cos(run);
    float peak=chase*chase*chase;
    flash*=power*(.42+.58*peak);
    gain=.055+.11*slow+power*(.06+2.08*peak)*sparkle+flash*2.15;
    if(info.x>1.)gain*=.92;
  }else if(zone==1.){
    gain=.55+.52*slow+3.6*flash;
  }else if(zone==2.){
    gain=.75+.31*slow+.86*flash;
  }
  return rgb*gain;
}`;function p4(e,t,n=!1){let r=n?7:4,i=r*4,a=new hr(576,112*r,{count:2,type:T,depthBuffer:!1}),o=new np,s=new ud(2,2);o.index=s.index,o.setAttribute(`position`,s.attributes.position);for(let[t,n]of Object.entries(e.sources))o.setAttribute(t,new Cs(new Float32Array(n),t===`properties`?4:t===`bulb`?2:3,!1,i));let c=e.kinds.flatMap(e=>[e===`dust`?0:1,e===`area`?1:e===`treeFill`?.12:0]);o.setAttribute(`weights`,new Cs(new Float32Array(c),2,!1,i)),o.instanceCount=e.sources.flux.length/3*i;let l=new ys(o,new Cd({glslVersion:Tt,uniforms:t,depthWrite:!1,depthTest:!1,transparent:!0,blending:5,blendSrc:201,blendDst:201,blendEquation:100,vertexShader:f4+`
      in vec3 point,flux;
      in vec2 bulb,weights;
      in vec4 properties;
      uniform mat4 joints[59];
      out vec3 toLamp,energy;
      out vec2 tileUV;
      out float range2;
      void main(){
        float layer=float(gl_InstanceID%${i});
        vec3 p=(joints[int(properties.x)]*vec4(point,1.)).xyz;
        float weight=clustered?weights.y:weights.x;
        if(weight==0.){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        float gain=weight*intensity(p,properties.yzw);
        float flash;
        energy=bulbLight(flux,properties,bulb,flash)*gain;
        if(mode!=0 && properties.w==4. && bulb.x>0.)energy*=1.66;
        float radius=min(7.,sqrt(max(energy.r,max(energy.g,energy.b)))*9.);
        range2=radius*radius;
        float dy=p.y-layer*.9;
        vec2 center=vec2(-4.,-8.);
        vec2 v=p.xz-center;
        if(abs(dy)>radius||abs(v.x)>40.+radius||abs(v.y)>28.+radius||radius<.32){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec2 delta=position.xy*sqrt(max(0.,range2-dy*dy));
        toLamp=vec3(-delta.x,dy,-delta.y);
        tileUV=(v+delta)/vec2(80.,56.)+.5;
        vec2 tile=vec2(mod(layer,4.),floor(layer*.25));
        gl_Position=vec4((tile+tileUV)*vec2(.5,2./${r}.)-1.,0.,1.);
      }`,fragmentShader:`
      in vec3 toLamp,energy;
      in vec2 tileUV;
      in float range2;
      layout(location=0) out vec4 light;
      layout(location=1) out vec4 direction;
      void main(){
        float d2=dot(toLamp,toLamp);
        if(d2>=range2||any(greaterThan(abs(tileUV-.5),vec2(.5))))discard;
        float edge=1.-d2/range2;
        vec3 c=energy*(edge*edge/(d2+.42));
        float lum=dot(c,vec3(.28,.54,.18));
        light=vec4(c,lum);
        direction=vec4(toLamp*inversesqrt(d2+.08)*lum,0.);
      }`}));return l.frustumCulled=!1,{mesh:l,volume:a,rows:r}}var m4=`
uniform sampler2D fluxMap,directionMap;
uniform float fieldRows;
vec2 atlas(vec2 f,float y){return (f+vec2(mod(y,4.),floor(y*.25)))/vec2(4.,fieldRows);}
vec3 field(vec3 p,vec3 n,vec3 v,vec3 pigment){
  vec3 q=p+.16*n;
  vec2 f=(q.xz-vec2(-4.,-8.))/vec2(80.,56.);
  float edge=1.-smoothstep(.44,.494,max(abs(f.x),abs(f.y)));
  float y=clamp(q.y/.9,0.,4.*fieldRows-1.001);
  vec2 a=atlas(f+.5,floor(y)), b=atlas(f+.5,floor(y)+1.);
  vec4 energy=mix(texture2D(fluxMap,a),texture2D(fluxMap,b),fract(y));
  vec3 L=mix(texture2D(directionMap,a),texture2D(directionMap,b),fract(y)).rgb/(energy.a+.0001);
  float wrapLight=max(.09,.36+.63*dot(L,n));
  float gloss=pow(max(dot(reflect(-v,n),normalize(L+vec3(.0001))),0.),12.)*length(L);
  return edge*energy.rgb*((pigment+.027)*wrapLight+.43*gloss);
}
`,h4=64,g4=18,_4=1.5,v4=-48,y4=-1.5,b4=-37.5,x4=256;function S4(e,t,n){let r=Math.max(.19,n*1.65);switch(e){case`area`:case`treeFill`:return null;case`tree`:return t===6?[3.2,1.75,.21]:[3.85,2.2,.21];case`smallTree`:return[2.05,1.14,.24];case`downlight`:return t===3?[3.35,4.1,-.49]:[5.6,6.5,-.65];case`glitter`:return[2.8,.73,.38];case`dust`:return[.82,.58,.15]}return t===4?[2.45,2.12,r]:t===2?[n>.12?2.3:1.12,1.3,r]:t===3?[n>.1?3:1.72,1.18,r]:t===8?[1.75,1.54,r]:t===9?[n>.09?2.35:1.95,1.18,r]:[n>.1?3.25:1.95,1.45,r]}function C4(e,t,n=!1){let r=new Ss(e,t,e.length/t/(n?2:1),n?re:ne,n?C:x);return r.internalFormat=n?`RG32UI`:`R16UI`,r.needsUpdate=!0,r}var w4=class{ranges=new Uint32Array(92160);table=C4(this.ranges,h4,!0);indices;list;hits;radii;constructor(e){if(this.radii=e,e.length>65536)throw Error(`Cluster index exceeds 16 bits`);let t=0;for(let n of e)n>0&&(t+=(1+Math.ceil(2*n/_4))**3);this.hits=new Uint32Array(t),this.indices=new Uint16Array(x4*Math.max(1,Math.ceil(t/x4))),this.list=C4(this.indices,x4)}rebuild(e){let{ranges:t,hits:n,radii:r,indices:i}=this;t.fill(0);let a=0;for(let i=0;i<r.length;i++){let o=r[i];if(o===0)continue;let s=e[3*i]-v4,c=e[3*i+1]-y4,l=e[3*i+2]-b4,u=Math.max(0,Math.floor((s-o)/_4)),d=Math.min(63,Math.floor((s+o)/_4)),f=Math.max(0,Math.floor((c-o)/_4)),p=Math.min(17,Math.floor((c+o)/_4)),m=Math.max(0,Math.floor((l-o)/_4)),h=Math.min(39,Math.floor((l+o)/_4));for(let e=m;e<=h;e++){let r=Math.max(0,Math.abs(l-(e+.5)*_4)-_4*.5);for(let l=f;l<=p;l++){let f=Math.max(0,Math.abs(c-(l+.5)*_4)-_4*.5),p=o*o-r*r-f*f;if(!(p<=0))for(let r=u;r<=d;r++){let o=Math.max(0,Math.abs(s-(r+.5)*_4)-_4*.5);if(o*o>=p)continue;let c=r+h4*(l+g4*e);t[2*c]++,n[a++]=c<<16|i}}}}let o=0;for(let e=0;e<t.length;e+=2){let n=t[e];t[e]=t[e+1]=o,o+=n}for(let e=0;e<a;e++){let r=n[e];i[t[(r>>>16)*2+1]++]=r&65535}return this.table.needsUpdate=this.list.needsUpdate=!0,a}};function T4(e,t,n){let r=t.attributes,i=[],a=[],{bulb:o,properties:s}=e.sources;e.kinds.forEach((e,t)=>{let n=S4(e,s[t*4+3],o[2*t]);n&&(i.push(t),a.push(...n))});let c=new w4(Float32Array.from(i,(e,t)=>a[3*t])),l=new So,u=new so(new Float32Array(3*i.length),3).setUsage(wt),d=new so(new Float32Array(3*i.length),3).setUsage(wt);l.setAttribute(`position`,u),l.setAttribute(`flux`,d),l.setAttribute(`distribution`,new G(a,3)),l.setAttribute(`info`,new G(i.flatMap(e=>s.slice(e*4,e*4+4)),4)),l.setAttribute(`bulb`,new G(i.flatMap(e=>o.slice(e*2,e*2+2)),2));let p=Math.ceil(i.length/x4),m=new hr(x4,p,{type:w,count:2,depthBuffer:!1,minFilter:f,magFilter:f}),h=new mc(l,new Cd({glslVersion:Tt,uniforms:n,depthTest:!1,depthWrite:!1,vertexShader:f4+`
      in vec4 info;
      in vec2 bulb;
      in vec3 flux;
      in vec3 distribution;
      flat out vec4 locationRange,emitted;
      void main(){
        vec2 xy=vec2(gl_VertexID%${x4},gl_VertexID/${x4});
        gl_Position=vec4((xy+.5)*2./vec2(${x4},${p})-1.,0.,1.);
        gl_PointSize=1.;
        float flash;
        vec3 powerRGB=bulbLight(flux,info,bulb,flash)*intensity(position,info.yzw);
        // Radiant intensity is proportional to the emitting area. Account
        // for miniature lamps, frosted lenses and the trail's diffuse dust.
        float radius=distribution.x;
        float soft=distribution.z;
        locationRange=vec4(position,1./(radius*radius));
        emitted=vec4(powerRGB*distribution.y,soft*abs(soft));
      }`,fragmentShader:`
      flat in vec4 locationRange,emitted;
      layout(location=0) out vec4 light;
      layout(location=1) out vec4 energy;
      void main(){light=locationRange;energy=emitted;}`}));h.frustumCulled=!1;let g=new hr(x4,c.indices.length/x4,{type:w,count:2,depthBuffer:!1,minFilter:f,magFilter:f}),_=new Cd({uniforms:{ids:{value:c.list},locations:{value:m.textures[0]},energy:{value:m.textures[1]}},depthTest:!1,depthWrite:!1,glslVersion:Tt,vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
      uniform highp usampler2D ids;
      uniform highp sampler2D locations,energy;
      layout(location=0) out vec4 center;
      layout(location=1) out vec4 emitted;
      void main(){
        uint id=texelFetch(ids,ivec2(gl_FragCoord.xy),0).r;
        ivec2 at=ivec2(id%${x4}u,id/${x4}u);
        center=texelFetch(locations,at,0);
        emitted=texelFetch(energy,at,0);
      }`}),v=new W;return{mesh:h,lights:m,update:function(t,l=!1){if(n.lightCells.value=c.table,n.lightPositions.value=g.textures[0],n.lightEnergy.value=g.textures[1],!t)return;for(let t=0;t<i.length;t++){let n=i[t];v.fromBufferAttribute(r.point,n).applyMatrix4(e.joints[s[4*n]]);let f=e.kinds[n],p=f===`tree`||f===`smallTree`||f===`bulb`,m=Math.max(0,Math.min(1,(Math.abs(v.x)-17)/10)),h=o[2*n+1],g=l&&p?h<.22?1:h<.5?1-m:0:1,_=l&&(f===`dust`||g===0);c.radii[t]=_?0:a[3*t],u.setXYZ(t,v.x,v.y,v.z);let y=l&&p?g*(1.58+m*1.23):1;d.setXYZ(t,r.flux.getX(n)*y,r.flux.getY(n)*y,r.flux.getZ(n)*y)}u.needsUpdate=d.needsUpdate=!0;let f=c.rebuild(u.array);g.viewport.w=Math.ceil(f/x4)},grid:c,gather:_,ordered:g}}var E4=`
uniform bool bulbOnly;
uniform highp usampler2D lightCells;
uniform highp sampler2D lightPositions,lightEnergy;
vec3 pointLights(vec3 p,vec3 n,vec3 v,vec3 pigment){
  ivec3 cell=ivec3(floor((p-vec3(${v4},${y4},${b4}))/${_4}));
  if(any(lessThan(cell,ivec3(0)))||any(greaterThanEqual(cell,ivec3(${h4},${g4},40))))return vec3(0.);
  ivec2 limits=ivec2(texelFetch(lightCells,ivec2(cell.x,cell.y+${g4}*cell.z),0).rg);
  vec3 sum=vec3(0.);
  vec3 mirrorDir=reflect(-v,n);
  for(int j=limits.x;j<limits.y;j++){
    ivec2 at=ivec2(j%${x4},j/${x4});
    vec4 source=texelFetch(lightPositions,at,0);
    vec3 delta=source.xyz-p;
    float r2=dot(delta,delta);
    float u=r2*source.w;
    if(u>=1.)continue;
    vec4 energy=texelFetch(lightEnergy,at,0);
    vec3 l=delta*inversesqrt(r2+.00001);
    float falloff=1.-u*u;
    if(energy.a<0.)falloff*=smoothstep(.47,.92,l.y);
    // Finite emitter radius regularises the inverse-square law. The broad
    // diffuse lobe models snow scattering. Gloss follows each lamp direction.
    float wrap=winter?.26:.15;
    float diffuse=max(0.,dot(n,l)*(1.-wrap)+wrap);
    float shine=max(0.,dot(mirrorDir,l));
    shine*=shine;shine*=shine;shine*=shine;shine*=shine;
    sum+=energy.rgb*((falloff*falloff)/(r2+abs(energy.a)))*
      (diffuse*(pigment+.065)+.31*shine);
  }
  return sum;
}
`,e3=0xe5edff,t3=7356471,n3=0xc63441,r3=1536105,i3=0xffb64f,a3=new xc(1,1,1,3).rotateX(-Math.PI/2),o3=new md(.252,.067,6,16),s3=new Sc(1,1,11).toNonIndexed();s3.computeVertexNormals();function c3(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);t?.occlude(n,r,4.8*a,.8),e.local([n,0,r],[0,i,0],()=>{e.base.scale(new W(a,a,a)),e.part(`soft`,7628677,[0,.18,0],[5.12,.36,4.18]),e.part(`box`,o,[0,1.64,0],[4.87,2.87,3.91]);for(let t=0;t<7;t++)e.part(`soft`,o,[0,.495+.391*t,0],[5.01,.376,4.045]);for(let t of[-1,1])for(let n of[-1,1])e.part(`box`,t3,[t*2.407,1.63,n*1.985],[.153,2.9,.158]);e.part(a3,o,[0,3.64,0],[2.84,1.19,4.02]);for(let t of[-1,1]){let n=-t*.636;e.part(`box`,t3,[t*1.43,3.81,0],[3.6,.29,4.97],[0,0,n]),e.part(`soft`,e3,[t*1.49,4.031,0],[3.81,.36,5.11],[0,0,n]);for(let n=0;n<8;n++){let r=(n+.43)/8;e.dot(n%4==0?n3:i3,[t*r*2.84,4.626-2.11*r,2.5],.068,4.8)}}e.part(`round`,e3,[0,5.061,0],[.46,.336,5.067]),e.part(`box`,t3,[1.58,4.63,-.71],[.704,2.116,.75]),e.part(`soft`,n3,[1.58,5.64,-.71],[.846,.25,.86]),e.part(`soft`,e3,[1.58,5.77,-.71],[.89,.21,.92]),e.part(`box`,t3,[0,1.252,2.049],[1.026,2.26,.206]),e.part(`box`,0xc27a41,[0,1.226,2.18],[.808,2.097,.092]),e.part(o3,2519621,[0,1.67,2.254],[1,1,1]),e.dot(n3,[0,1.47,2.317],.092),e.dot(X,[.305,1.031,2.236],.075),e.part(`soft`,t3,[0,.16,2.423],[1.38,.31,.69]),e.part(`soft`,e3,[0,.071,2.837],[1.63,.162,.44]),e.part(`round`,i3,[0,2.63,2.248],[.33,.421,.332],J,6),e.spill([0,1.68,2.7],0xff9942,1.24),e.part(`drum`,t3,[0,3.7,2.04],[.533,.16,.533],[Math.PI/2,0,0]),e.part(`drum`,i3,[0,3.7,2.133],[.391,.11,.391],[Math.PI/2,0,0],3);for(let o of[-1,1])for(let l of[!0,!1]){let u=l?o*1.536:o*2.52,d=l?2.057:.217,f=l?0:o*Math.PI/2;t?.window(n+a*(s*u+c*d),r+a*(s*d-c*u),i+f,a),e.local([u,1.56,d],[0,f,0],()=>{e.part(`box`,t3,J,[1.35,1.514,.195]),e.part(`box`,i3,[0,0,.105],[1.099,1.241,.06],J,3.3),e.part(`box`,t3,[0,0,.164],[.077,1.32,.11]),e.part(`box`,t3,[0,0,.164],[1.19,.079,.11]),e.part(`soft`,e3,[0,-.722,.144],[1.48,.153,.367])})}})}function l3(e,t,n,r,i){e.part(`soft`,i,[t,r*.5,n],[r,r,r]),e.part(`box`,X,[t,r*.5,n],[r*1.009,r*1.008,r*.146]),e.part(`box`,X,[t,r*.5,n],[r*.146,r*1.009,r*1.009]);for(let i of[-1,1])e.part(`bead`,i3,[t+i*r*.127,r*1.056,n],[r*.164,r*.082,.062],[0,0,i*.42])}function u3(e,t,n,r,i,a=!1){t?.occlude(n,r,i*.387,.66),e.part(`pole`,t3,[n,i*.184,r],[i*.047,i*.362,i*.047]);for(let t=0;t<3;t++){let o=i*(.29-.059*t),s=i*(.342+t*.218),c=i*(.471-.059*t);if(e.part(s3,r3,[n,s,r],[o,c,o]),e.part(s3,e3,[n,s+c*.13,r],[o*.884,c*.819,o*.884]),a){let a=Math.round(o*15);for(let l=0;l<a;l++){let u=q*l/a,d=.085+.052*Math.sin(5*u),f=[n+Math.cos(u)*o*(1.04-d),s+c*(d-.5),r+Math.sin(u)*o*(1.04-d)];e.dot([n3,i3,5570524,i3,Q][l%5],f,.114,8.5,u*3+t*2,i<8?`smallTree`:`tree`)}}}if(a){e.part(`star`,X,[n,i*1.043,r],[i*.094,i*.094,.94],[0,-.13,0],3.4),e.part(`star`,Q,[n,i*1.043,r+.16],[i*.059,i*.059,.75],[0,-.13,0],3),e.spill([n,i*.267,r],i3,3,`treeFill`);for(let t=0;t<8;t++){let a=q*t/8;e.spill([n+i*.235*Math.cos(a),i*.141,r+i*.235*Math.sin(a)],t%2?i3:0xff5630,.82,`treeFill`)}}}function d3(e,t,n,r){t.occlude(n,r,.63,.63),e.part(`pole`,t3,[n,1.34,r],[.083,2.68,.083]),e.part(`box`,t3,[n,2.37,r],[.55,.095,.55]),e.part(`box`,i3,[n,2.664,r],[.423,.531,.423],J,5.2),e.part(`cone`,e3,[n,3.121,r],[.521,.471,.521],[0,.786,0]),e.spill([n,2.08,r],0xff963a,2.67)}function f3(e,t,n,r){t?.occlude(n,r,1.55,.58),e.dot(e3,[n,.625,r],.822),e.dot(e3,[n,1.56,r],.578),e.part(`drum`,n3,[n,1.26,r],[.61,.189,.61]),e.part(`round`,n3,[n+.308,1.007,r+.621],[.206,.733,.107],[.41,0,.21]);for(let t of[-1,1])e.dot($,[n+.222*t,1.661,r+.53],.059),e.bar(t3,[n,.76,r],[n+1.37*t,1.44,r],.056);e.part(`cone`,0xff7000,[n,1.512,r+.769],[.109,.513,.111],[Math.PI/2,0,0]),e.part(`drum`,$,[n,2.047,r],[.657,.104,.657]),e.part(`drum`,$,[n,2.292,r],[.43,.554,.43]),e.part(`drum`,e3,[n,2.579,r],[.45,.087,.45])}function p3(e,t){e.zone=4,c3(e,t,-8.2,-6.3,.31,1.27,0xc65736),c3(e,t,-16.9,-9,.35,.854,4425347),c3(e,t,.76,-10.53,-.47,.914,0xc33f49),c3(e,t,-15,-26,.13,.83,0xc35e48),c3(e,t,23.91,-5,-.72,.82,0x9b4258),c3(e,t,4,-27.4,.21,.91,4817784),c3(e,t,19.83,6.8,-.455,.81,0xb94c46),u3(e,t,13,-8,13.03,!0),u3(e,t,-1,.6,5.61,!0);for(let t=0;t<13;t++){let n=q*t/13;l3(e,13+4.08*Math.cos(n),-8+4.08*Math.sin(n),.68+.21*Math.sin(t*432),[n3,4242078,8681170][t%3])}for(let[n,r,i]of[[-15.7,.3,4.9],[-13.6,-1.2,3.41],[-19.1,-4,3.72],[-14,-14.3,6.21],[-11.5,-14,4.51],[-6,-16,5.72],[-3.6,-14.63,3.36],[4.7,-11.77,4.42],[3.42,-4.11,3.69],[18.21,1.45,3.88],[16.07,2.81,4.98],[22.51,-13,6.32],[24.6,-11.81,4.36],[8.06,-23.71,5.25],[13,-19.3,6.2],[17,-21,3.42],[-25,-21,5.81],[-27.71,-12,5.35],[-23,2.56,5.15],[-26,-.55,4.26],[-17.56,9.71,4.72],[-14.63,11.36,3.87],[-5.67,13.26,4.3],[5.44,11.3,3.71],[9.4,9.73,5.92],[12.67,11.41,4.3],[26.18,2.14,4.19],[-26,10,4.2],[-8.25,-25.71,4.32]])u3(e,t,n,r,i);for(let n=0;n<27;n++)u3(e,t,-44+n*3.41,-33+2.5*Math.cos(n*5),4.6+1.87*Math.cos(n*2.22));for(let[n,r]of[[-10,1],[-4,3.5],[-14,2.4],[-22,-1.27],[-17,-15],[2,-17],[4.72,8.23],[17,4.8],[21,-10],[9,-18],[-9,10.14],[-2,-24],[-26,-7]])d3(e,t,n,r);f3(e,t,-4.4,-1.55),f3(e,t,12,4.59),f3(e,t,-21,-15.6),e.zone=5;for(let t=0;t<38;t++){let n=30*Math.sin(t*912.13),r=-8+21*Math.cos(t*5.41);Math.hypot(n+7,r+5)>10&&e.part(`bead`,e3,[n,-.19,r],[1.72,.388,1.06])}}var m3=0xe93a58,h3=0xff9f35,g3=0xbd6e46,_3=4931684,v3=new xc(0,1,1,1,1,!0,0,q/12).translate(0,-.5,0),y3=new Sc(1,1,8).toNonIndexed();y3.computeVertexNormals();var b3=new wc(1);function x3(e,t,n,r){let i=[wv,Ev,0xff6349,ey,4492005,ty][r%6],a=[Q,0xffad6f,0xe7bcf4,0xffdb58,0xafe3fe][r%5];e.local(t,[0,n,0],()=>{e.part(`taper`,i,[0,.293,0],[.276,.524,.276]),e.dot(a,[0,.768,0],.34);for(let t of[-1,1])e.dot($,[t*.132,.79,.306],.043),r%5!=3&&e.part(`bead`,a,[t*.205,1.054,0],[.105,r%3?.117:.265,.097],[0,0,-t*.18]),e.dot(a,[t*.242,.394,.152],.092),e.dot(_3,[t*.124,.072,.109],.101);e.part(`bead`,r%5==3?h3:0xff8080,[0,.708,.338],[.079,.048,.066])})}function S3(e,t,n,r,i){e.local([t,0,n],[0,r,0],()=>{e.part(`soft`,_3,[0,.129,0],[2.76,.258,2.08]),e.part(`box`,i,[0,.67,0],[2.4,1.02,1.82]);for(let t of[-1,1])for(let n of[-1,1])e.bar(g3,[t*1.14,1,n*.83],[t*1.14,2.5,n*.83],.063);e.part(`box`,Q,[0,1.15,.8],[2.56,.11,.61]),e.part(`box`,_3,[0,1.79,-.85],[2.37,1.26,.088]),e.part(`box`,Z,[0,2.32,0],[2.06,.082,1.3],J,2.3);for(let t=-3;t<=3;t++)e.part(`box`,t%2?i:Q,[t*.412,2.51,0],[.414,.12,2.23],[.219,0,0]),e.part(`bead`,t%2?i:Q,[t*.412,2.213,1.071],[.212,.163,.067]);e.spill([0,1.41,1.81],0xff9635,2.9),x3(e,[0,1.11,.053],.22,3);for(let t=-2;t<=2;t++)e.dot(Z,[t*.51,2.099,1.131],.066,5)})}function C3(e,t,n,r){e.local([t,0,n],J,()=>{e.part(`drum`,_3,[0,.15,0],[2.444,.3,2.444]);for(let t=0;t<12;t++){let n=q*t/12;e.part(v3,t%2?r:Q,[0,4.66,0],[2.61,1.78,2.61],[0,n,0]);let i=Math.sin(n),a=Math.cos(n);t%2==1&&e.bar(g3,[i*2.3,.25,a*2.3],[i*2.3,2.99,a*2.3],.071),e.dot(Z,[i*2.54,2.78,a*2.54],.109,7)}e.bar(h3,[0,4.56,0],[0,5.82,0],.044),e.part(`cone`,r,[.51,5.51,0],[.342,1.04,.058],[0,0,-Math.PI/2]),e.part(`drum`,g3,[0,.579,0],[1.32,.51,1.32]),e.spill([0,1.41,2.1],0xff973b,2.75),e.dot(h3,[0,2.78,0],.31,6);for(let t=0;t<4;t++)x3(e,[.79*Math.cos(t*q/4),.83,.79*Math.sin(t*q/4)],Math.PI/2-t*q/4,t+1)})}function w3(e,t,n,r){e.local([t,0,n],[0,r,0],()=>{for(let t=-1;t<=1;t++)e.part(`soft`,g3,[0,.51,t*.222],[2.28,.097,.191]);for(let t of[-1,1])e.bar(_3,[t*.83,0,.28],[t*.83,.51,.28],.06),e.bar(_3,[t*.83,0,-.2],[t*.83,1.19,-.39],.06);for(let t=0;t<2;t++)e.part(`soft`,g3,[0,.79+t*.26,-.33],[2.28,.198,.105])})}function T3(e,t,n){e.part(`taper`,_3,[t,.27,n],[.26,.54,.26]),e.bar(_3,[t,.3,n],[t,2.99,n],.071),e.part(`pole`,X,[t,2.62,n],[.232,.094,.232]),e.part(`soft`,0xffc76d,[t,2.953,n],[.431,.626,.431],[0,.28,0],6.5),e.part(`cone`,_3,[t,3.414,n],[.476,.4,.476]),e.spill([t,1.82,n],0xffad52,3.6),e.dot(h3,[t,3.64,n],.087,.64)}function E3(e,t,n,r,i){e.part(`pole`,g3,[t,r*.175,n],[r*.045,r*.35,r*.045]);let a=[2137494,4750518,6902700,3704694][i%4];i%3==0?e.part(b3,a,[t,r*.64,n],[r*.272,r*.441,r*.285]):(e.part(y3,a,[t,r*.51,n],[r*.301,r*.61,r*.301]),e.part(y3,a,[t,r*.756,n],[r*.232,r*.552,r*.232],[0,.14,0]))}function e6(e,t,n){e.part(`pole`,$,[t,.29,n],[.166,.578,.166]);for(let r=0;r<5;r++){let i=r*q/5,a=[t+.476*Math.sin(i),2.63+r%3*.412,n+.463*Math.cos(i)];e.bar(Q,[t,.5,n],a,.014),e.part(`ball`,[Y,Ev,X,wv,ty][r],a,[.356,.46,.356])}}function t6(e){S3(e,2.19,1.23,-.33,m3),S3(e,-19,6.1,.37,1481647),S3(e,30,-14,-.49,Y),C3(e,-16,-8,m3),C3(e,23.7,-23.6,ey),C3(e,-31,-19,Tv),S3(e,-31,2,.31,ey),e6(e,-34,.7);for(let[t,n,r]of[[-4,-11,.45],[-12,6,.7],[19,-1,-.87],[8,-29,.04],[15,12,-2.87],[-36,2,.68]])w3(e,t,n,r);for(let[t,n]of[[-6,-10],[-23,4],[-10,8],[-1,-16],[11,-29],[22,1],[15,1],[12,12],[-36,-15],[-22,-21],[28,-9],[3,-21.3],[-5,13]])T3(e,t,n);for(let[t,n]of[[-21,6],[17.5,1.42],[26,-20],[-6,-16]])e6(e,t,n);let t=[[-41,-9,5],[-39,-14,3.2],[-27.4,3.1,3.6],[-25,8,4],[-16,11,4.7],[-13,13,3.2],[-5,-6,3.3],[-3,-4,2.2],[-1,2.23,3.55],[20,4,2.6],[27,3,4.7],[31,-5,6.4],[28,-16,3.9],[30,-20,6.2],[18,-26,5],[15,-30,3.3],[-11,-23,3.3],[-16,-20,5.3],[-19,-22,3.7],[-5,-27,5.4],[1,-30,4],[-29,12,4.6],[24,13,5],[-9,15,5],[18,15,4],[-39,1,3.1],[33,9,4.7],[-25,-26,5.3],[-27,-23,3.1],[30,-27,5.8]];for(let e=0;e<14;e++)t.push([-44+Math.sin(e*4)*2,-26+3*e,3.4+1.3*Math.sin(e*7)]);t.push([-32,-24,4.4],[-37,-19,5],[-38,8,4],[-32,10,3.4],[-35,-28,4.4]),t.forEach(([t,n,r],i)=>{E3(e,t,n,r,i),e.part(b3,9600169,[t+.77,.206,n+.65],[.422,.293,.393]),e.part(b3,6512525,[t+1.2,.134,n+.77],[.259,.178,.222])});for(let[t,n,r,i]of[[3.5,3,2.7,2],[4.3,3.3,3,0],[10,3.56,-1.9,1],[-16,7,-1.5,4],[-3,-10,.43,0],[18,-.4,-1.6,3],[27,-5,.01,5],[-29,1,2,0],[-28,1.45,-1,3],[-8,10.1,.1,4],[-23,-18,2.18,0],[7,-26,1,4],[-4,2,2.8,1]])x3(e,[t,0,n],r,i);for(let t=0;t<25;t++)E3(e,t*3.7-44,-35-3*Math.cos(t*21),4+1.5*Math.sin(t*3.4),t)}var n6=0xe7f4ff,r6=7813430,i6=0xd32336,a6=619625;function o6(e,t,...n){let r=new sl(n.map(([e,t])=>new W(e,0,t))),i=Math.ceil(r.getLength()*4);for(let n=0;n<=i;n++){let a=r.getPointAt(n/i);e.pave(a.x,a.z,t)}}function s6(e,t,n,r,i,a,[o,s]){let c=a===`bakery`||a===`toys`?-1.64:0,l=e=>[t+i*(Math.cos(r)*c+Math.sin(r)*e),n+i*(Math.cos(r)*e-Math.sin(r)*c)];o6(e,.67*i,l(2.35),l(3.05),[o-e.offset.x,s-e.offset.z])}function c6(e){let t=(t,...n)=>o6(e,t,...n);t(1.56,[-29,10],[-22,10],[-16,10],[-9,9.1],[-4,9],[2,7],[7,4],[12,3],[18,4],[24,6],[30,5],[36,1]),t(1,[-16,10],[-14,6],[-14,1],[-11,-1.4],[-7,-1.6],[-4,1],[-4,5],[-4,9]),t(1.12,[-4,1],[1,.4],[5,-1],[12,-1]),e.pave(12,-1,6.2),t(1.35,[12,-1],[12,-9],[12,-11],[18,-10],[26,-11],[32,-7],[36,1],[44,4],[51,2]),t(.98,[12,-11],[6,-10],[2,-7],[1,.4]),t(1.1,[12,-11],[12,-16],[16,-24],[13,-31],[8.7,-37],[1,-41],[-9,-37],[-13,-31],[-16,-23],[-12,-16],[-11,-12],[-6,-11],[6,-10]),t(1.12,[1,-41],[-7,-46],[-15,-45],[-22,-44],[-29,-43],[-34,-37],[-33,-29],[-27,-23],[-23,-16],[-24,-8],[-22,2],[-22,10]),t(.94,[-23,-16],[-16,-16],[-11,-12]),t(.94,[-27,-23],[-22,-27],[-16,-23]),t(.97,[26,-11],[26,-20],[23,-27],[17,-29],[13,-31]),t(.88,[23,-27],[26,-37],[23,-45],[14,-49],[3,-48],[-7,-46]),t(1.04,[36,1],[41,-6],[50,-7],[57,-13],[56,-21],[59,-30],[55,-36],[49,-36]),t(1.1,[-22,10],[-31,11],[-38,10],[-44,10],[-46,16],[-40,20],[-36,28],[-30,31],[-21,31],[-10,31],[1,31],[11,30],[19,30],[26,27],[33,23],[39,26],[41,28]),t(1.04,[-38,10],[-35,14],[-31,19],[-24,21],[-17,17],[-16,10]),t(1.12,[-30,31],[-31,25],[-31,19]),t(1.3,[2,7],[1,13],[3,21],[1,31]),t(1.2,[24,6],[23,11],[20,16],[21,20],[19,30]),t(1.14,[-17,17],[-8,18],[2,18],[13,16],[20,16],[28,16],[35,15],[42,12],[48,7],[51,2]),t(.91,[35,15],[33,23]);for(let[t,n,r]of[[-22,10,2.6],[-9,9.1,2.2],[24,6,3.7],[-22,-44,2.45],[-31,19,2.5],[11,30,2.45],[35,15,2.95]])e.pave(t,n,r)}function l6(e,t,n,r,i,a){e.local([n,0,r],[0,i,0],()=>{let o=1.62*a;for(let o=0;o<=a;o++){let a=o*1.62;e.part(`box`,r6,[a,.55,0],[.21,1.1,.21]),e.part(`soft`,n6,[a,1.12,0],[.32,.2,.32]),t.occlude(n+a*Math.cos(i),r-a*Math.sin(i),.46)}for(let t of[.37,.84])e.part(`box`,r6,[o*.5,t,0],[o,.145,.124]);e.part(`box`,n6,[o*.5,.94,0],[o,.086,.184])})}function u6(e,t,n,r=!1){e.part(`taper`,t,[0,.71,0],[.337,.66,.337]),e.part(`bead`,0xffbf8a,[0,1.27,0],[.29,.32,.29]),e.part(`bead`,n,[0,1.45,0],[.325,.265,.32]),e.part(`pole`,Q,[0,1.42,0],[.34,.115,.34]),e.dot(Q,[0,1.765,0],.108),e.part(`pole`,n,[0,1.01,0],[.3,.155,.3]),e.part(`soft`,n,[.14,.84,.29],[.134,.395,.09],[0,0,.25]);for(let i of[-1,1]){let a=r?i*.19:0;e.dot($,[i*.11,1.27,.269],.035),e.bar($,[i*.13,.51,0],[i*.14,.12,a],.085),e.part(`soft`,$,[i*.14,.119,a+.05],[.186,.182,.29]),r&&e.part(`box`,Q,[i*.14,.029,a+.06],[.041,.057,.41]);let o=r?[i*.62,.86+i*.11,.1]:[i*.365,.637,.116];e.bar(t,[i*.2,.9,0],o,.101),e.dot(n,o,.12)}}var d6=[-9,3.6],f6=57;function p6(e,t,n,r){for(let i=0;i<2;i++){let a=r*.061+i*3.21,o=2.74*Math.sin(a),s=1.94*Math.cos(a);e.joints[f6+i].makeRotationY(Math.atan2(2.74*Math.cos(a),-1.94*Math.sin(a))).setPosition(t+d6[0]+o,.194,n+d6[1]+s)}}function m6(e,t){let[n,r]=d6;e.part(`disc`,n6,[n,.05,r],[4.11,.14,3.42]),e.part(`disc`,5019582,[n,.14,r],[3.92,.1,3.19],J,.23);for(let t=0;t<28;t++){let i=q*t/28;e.part(`bead`,n6,[n+4*Math.sin(i),.109,r+3.29*Math.cos(i)],[.54,.23+.051*Math.cos(7*i),.46])}for(let t=0;t<3;t++){let i=1.87*t,a=e=>[n+(2.78-.24*t)*Math.sin(i+e*.18),.191,r+(1.95+.19*t)*Math.cos(i+e*.18)];for(let t=0;t<15;t++)e.bar(9885692,a(t),a(t+1),.017,.31)}for(let i of[-1,1]){let a=n+i*3.58;d3(e,t,a,r-2.34),t.pool(a,r-2.34,3.4,0xffaf54,31)}let i=e=>[n+3.58*(e/7-1),2.94-.49*Math.sin(Math.PI*e/14),r-2.34];for(let t=1;t<=14;t++){e.bar(r6,i(t-1),i(t),.023);let[n,r,a]=i(t-.5);e.dot(t%4==0?i6:Z,[n,r-.1,a],.082,5.4),(t===4||t===11)&&e.part(`star`,X,[n,r-.39,a],[.21,.21,.33],J,2.6)}let a=e.joint,o=e.base;e.base=o.clone().identity();for(let t=0;t<2;t++)e.joint=f6+t,e.local(J,[0,0,.17],()=>u6(e,t?a6:i6,t?i6:X,!0));e.joint=a,e.base=o}function h6(e,t,n,r,i){t.occlude(n,r,.95,.71),e.local([n,0,r],[0,i,0],()=>{e.part(`pole`,$,[0,.159,0],[.47,.318,.47]),e.part(`drum`,i6,[0,.922,0],[.409,1.4,.409]),e.part(`drum`,X,[0,1.53,0],[.46,.077,.46]),e.part(`drum`,i6,[0,1.644,0],[.508,.18,.508]),e.part(`bead`,n6,[0,1.72,0],[.54,.17,.54]),e.part(`box`,$,[0,1.26,.391],[.52,.112,.089]),e.part(`star`,X,[0,.773,.416],[.19,.19,.25],J,.43),e.part(`soft`,Q,[.1,1.24,.52],[.251,.025,.24],[.24,-.15,0])})}function g6(e,t,n,r,i,a){t.occlude(n,r,2.7,.8),t.pool(n+1.45*Math.sin(i),r+1.45*Math.cos(i),3.3,0xff9b3a,53),e.local([n,0,r],[0,i,0],()=>{e.part(`soft`,r6,[0,.53,0],[3.34,1.06,1.91]),e.part(`box`,a,[0,1.47,-.87],[3.22,2.63,.19]),e.part(`soft`,0xffad42,[0,1.68,-.74],[2.81,1.31,.11],J,1.93),e.part(`soft`,r6,[0,1.075,.85],[3.66,.21,.68]);for(let t of[-1,1]){e.part(`box`,r6,[t*1.56,1.66,.81],[.15,1.8,.15]),e.part(`soft`,a,[t*.89,2.78,0],[2.12,.31,2.63],[0,0,-t*.49]),e.part(`soft`,n6,[t*.9,2.97,0],[2.15,.24,2.71],[0,0,-t*.49]);for(let n=1;n<=5;n++)e.dot(Z,[t*n*.331,3.14-.179*n,1.33],.083,5);for(let n=1;n<=3;n++)e.part(`pole`,n%2?a:Q,[t*n*.41,1.344,.88],[.149,.34,.149]),e.part(`pole`,X,[t*n*.41,1.49,.88],[.158,.073,.158])}e.part(`star`,X,[0,3.23,1.394],[.38,.38,.48],J,3),e.spill([0,1.9,1.18],0xffa436,2)})}function _6(e,t){c6(t),m6(e,t),h6(e,t,1.7,4.54,-.36),h6(e,t,-34,9.15,.31),h6(e,t,20.8,28.79,-.38);for(let[n,r,i,a]of[[-22,7.4,.08,3],[-12,11.6,0,4],[3,8.4,.46,3],[17,6.28,-.28,3],[-19,-7.4,1.11,3],[21,-8,.09,4],[-30,-39,.32,3],[-19,-46,-.11,3],[-39,12,-.31,3],[-29,21.6,.31,3],[-16,20.5,.08,4],[6,19,.24,4],[-33,29.6,.12,3],[-23,33,.04,4],[4,32,.06,4],[30,27,.44,3],[42,10,.58,3],[25,-23,.97,3],[-24,-23,1.21,3],[50,-4,.48,3]])l6(e,t,n,r,i,a);for(let[n,r,i]of[[-11,10.9,3],[6,2.15,-.78],[17,-5,-.68],[31,12,.44],[-23,23,2.97],[-29,-40,.78],[8,28,.21]])w3(e,n,r,i),t.occlude(n,r,1.58);g6(e,t,23.5,1,.16,i6),g6(e,t,32,7.9,-.26,a6),g6(e,t,-25,17.65,.12,i6),g6(e,t,9,24,-.3,i6),g6(e,t,-30,-46,.28,a6);for(let[n,r]of[[-19,8],[-2,10.4],[6,6.74],[20,7],[28,3],[38,14],[14,16.9],[0,21],[-12,16.6],[-29,9],[-39,19],[-24,-11],[-30,-25],[27,-13],[32,-4],[53,-8],[-19,-42],[3,-40],[24,-27]])d3(e,t,n,r),t.pool(n,r,3.49,0xffad46,33);for(let[n,r,i]of[[-13,8,-1.3],[-4.8,9.3,-.6],[3,5,1.4],[16,2.5,-.7],[23.5,4,3.43],[25,6,-1],[32,10.25,2.8],[-27,19.4,2.5],[-24,20,-1],[-30,-43,3.14],[-33,-36,.4],[8,27,3.1],[14,30,-1.9],[-35,11,.79]])e.local([n,0,r],[0,i,0],()=>u6(e,n%2?a6:i6,n%3?X:a6)),t.occlude(n,r,.75,.85)}var v6=12,y6=-9,b6=.33,x6=7.47,S6=0xf5a126,C6=0xf3f7ff,w6=745575,T6=0xb32439,E6=6762552,eb=[Math.PI/2,0,0],tb=new xc(.45,1,1,4).rotateY(Math.PI/4),nb=new Sc(1,1,8),rb=new md(1,.053,6,44),ib=e=>b6-e*Math.PI/2,ab=18,ob=22,sb=56,cb=e=>-160-e;function lb(e,t){t.occlude(v6,y6,5,.72),e.local([v6,0,y6],[0,b6,0],()=>{let t=(t,n,r,i,a=0)=>e.part(`soft`,i,[0,t,0],[n,r,n],J,a);t(.25,5.4,.5,E6),t(.52,5.15,.17,C6),t(2.92,4,4.77,T6),t(5.02,4.59,.4,w6),t(5.33,5.16,.27,S6,.25),t(5.54,5.29,.19,C6),t(x6,3.94,3.86,w6),t(9.37,4.49,.26,S6,.26),t(9.61,5.14,.32,w6);for(let t=0;t<4;t++)e.local(J,[0,-t*q/4,0],()=>{e.part(`soft`,Q,[1.89,2.8,1.9],[.36,4.62,.35]),e.part(`pole`,S6,[1.94,x6,1.94],[.132,3.64,.132],J,.3);for(let t of[-1,1]){e.part(`round`,E6,[t*1.29,2.51,2.01],[.61,3.26,.21]),e.part(`round`,0xffab3a,[t*1.29,2.51,2.13],[.36,2.89,.11],J,3);for(let n=-1;n<=1;n++)e.part(`box`,E6,[t*1.29,2.51+n*.82,2.21],[.49,.09,.1])}e.part(`round`,E6,[0,2.83,2.01],[1.76,3.94,.28]),e.part(`round`,799049,[0,2.83,2.15],[1.49,3.68,.13]),t&&e.part(`star`,Z,[0,2.74,2.25],[.54,.54,.33],J,2);for(let t of[-1,1])e.bar(S6,[t*1.84,4.01,2.04],[t*1.84,5.15,2.53],.1,.31),e.part(`pole`,X,[t*2.32,5.99,2.32],[.076,.89,.076]),e.dot(Z,[t*2.32,6.52,2.32],.14,5,cb(-18));let n=e=>[e*.25,5.45-.51*Math.cos(e*Math.PI/16),2.62];for(let t=-9;t<=9;t++){let[r,i,a]=n(t);e.dot(947531,[r,i,a],.175),t%2==0&&e.dot(t%4?0xff3526:Z,[r,i,a+.151],.089,5,cb(-25+t))}for(let t of[-1,1])e.part(`bead`,T6,[t*.22,5,2.85],[.27,.24,.16],[0,0,t*.29]);if(e.dot(X,[0,5,2.99],.13,.5),t<2){e.part(`drum`,S6,[0,x6,2],[1.83,.26,1.83],eb,.46),e.part(`drum`,$,[0,x6,2.15],[1.68,.13,1.68],eb),e.part(`drum`,0xffce7b,[0,x6,2.24],[1.57,.09,1.57],eb,2.12),e.part(rb,Z,[0,x6,2.29],[1.68,1.68,1.5],J,.68,cb(-8));for(let t=0;t<12;t++){let n=q*t/12;e.part(`box`,$,[1.34*Math.sin(n),x6+1.34*Math.cos(n),2.32],[.111,t%3?.26:.39,.09],[0,0,-n]),e.dot(Q,[1.77*Math.sin(n),x6+1.77*Math.cos(n),2.23],.081,3,cb(-22+t*1.75))}e.dot(T6,[0,x6,2.53],.15)}for(let t=-4;t<=4;t++)e.dot(t%2?0xff8540:Z,[t*.51,9.42,2.62],.087,4,cb(-11+t));e.part(`cone`,w6,[2.12,10.47,2.12],[.53,1.84,.53]),e.part(`cone`,C6,[2.12,10.76,2.12],[.42,1.47,.42]),e.dot(X,[2.12,11.54,2.12],.153,3,cb(-5)),e.part(`pole`,S6,[1.04,12.49,1.04],[.124,2.82,.124],J,.32),e.part(`pole`,E6,[.96,12.49,.96],[.173,2.82,.173])});e.part(tb,w6,[0,10.42,0],[3.8,1.56,3.8]),e.part(tb,C6,[0,10.66,0],[3.61,1.43,3.61]),t(11.3,2.74,.19,w6,.06),t(13.82,3.05,.26,w6),e.part(nb,w6,[0,15.48,0],[2.28,3.31,2.28]),e.part(nb,C6,[0,15.92,0],[1.91,2.9,1.91]);for(let t=0;t<26;t++){let n=q*t/26;e.dot(Z,[2.08*Math.sin(n),13.95,2.08*Math.cos(n)],.105,5,cb(-6+t*.27))}e.part(`pole`,S6,[0,17.39,0],[.078,1,.078]),e.part(`star`,X,[0,18.06,0],[.94,.94,.78],[0,-.46,0],5,cb(0)),e.dot(Q,[-.08,18.06,.18],.19,7,cb(0))});let n=e.joint;for(let t=0;t<4;t++){e.joint=ab+t;let n=t%2?1.21:.83,r=t%2?.115:.15;e.part(`soft`,1380651,[0,n*.4,0],[r,n*1.24,.084]),e.part(`box`,1380651,[0,n*.88,0],[.205,.205,.097],[0,0,.785])}e.joint=ob,e.bar(X,J,[0,-2.28,0],.056,.29),e.part(`drum`,X,[0,-2.33,0],[.44,.15,.44],eb,.44),e.part(`star`,Z,[0,-2.33,.1],[.33,.33,.47],J,2.1),e.joint=sb,e.part(`taper`,S6,[0,-.78,0],[.73,1.1,.73],J,.53,cb(-5)),e.part(`drum`,X,[0,-1.32,0],[.86,.17,.86],J,1.13,cb(-5)),e.dot(Z,[0,-1.55,0],.217,4,cb(-5)),e.joint=n}function ub(e,t,n,r){let i=610+110*H.smoothstep(r,39,106);for(let r=0;r<4;r++){let a=ib(r>>1),o=r%2?2.48:2.39;e.joints[ab+r].makeRotationFromEuler(new ti(0,a,-q*i/(r%2?60:720),`YXZ`)).setPosition(v6+t+o*Math.sin(a),x6,y6+n+o*Math.cos(a))}let a=Math.sin(r*.39);e.joints[ob].makeRotationFromEuler(new ti(0,b6,.15*a,`YXZ`)).setPosition(v6+t+2.36*Math.sin(b6),4.41,y6+n+2.36*Math.cos(b6));let o=H.smoothstep(r,99,106)*(1-H.smoothstep(r,117,144));e.joints[sb].makeRotationFromEuler(new ti(0,b6,.54*o*a,`YXZ`)).setPosition(v6+t,13.76,y6+n)}var db=e=>Math.min(1,Math.max(0,e)),fb=e=>{let t=db(e);return t*t*(3-2*t)},pb=class{data;pavement;direct;W;H;ppm;offset=new W;constructor(e=80,t=16,n=56){this.ppm=t;let r=this.W=e*t,i=this.H=n*t;this.data=new Uint8Array(r*i*4),this.direct=new Uint8Array(r*i*3);for(let e=3;e<this.data.length;e+=4)this.data[e]=255}static join(e){let{W:t,H:n}=e[0],r=t*4,i=new Uint8Array(r*n*e.length);e.forEach((t,a)=>{for(let o=0;o<n;o++)i.set(t.data.subarray(o*r,(o+1)*r),(o*e.length+a)*r)});let a=new Ss(i,t*e.length,n);return a.minFilter=a.magFilter=h,a.needsUpdate=!0,a}pave(e,t,n){let r=this.pavement??=new Uint8Array(this.W*this.H);this.patch(e,t,n+1,(e,t,i)=>{let a=n-Math.sqrt(e*e+t*t);r[i/4]=Math.max(r[i/4],Math.min(255,128+a*120))})}pavementTexture(){if(!this.pavement)return null;let e=new Ss(this.pavement,this.W,this.H,te);return e.minFilter=e.magFilter=h,e.needsUpdate=!0,e}pool(e,t,n,r,i){let a=new Ei(r).toArray();this.patch(e,t,n,(e,t,r)=>{let o=i*Math.max(0,1-(e*e+t*t)/(n*n))**3;for(let e=0;e<3;e++)this.data[r+e]=Math.min(255,this.data[r+e]+o*a[e])})}texture(e=!1){let{W:t,H:n}=this,r=this.data.slice();if(e)for(let e=0;e<t*n;e++)for(let t=0;t<3;t++)r[e*4+t]=this.direct[e*3+t];let i=new Ss(r,t,n);return i.minFilter=i.magFilter=h,i.needsUpdate=!0,i}patch(e,t,n,r){let{W:i,H:a,ppm:o}=this,s=(e+this.offset.x)*o+i*.5,c=(t+this.offset.z+8)*o+a*.5,l=n*o;for(let e=Math.max(0,Math.floor(c-l));e<Math.min(a,c+l);e++)for(let t=Math.max(0,Math.floor(s-l));t<Math.min(i,s+l);t++)r((t+.5-s)/o,(e+.5-c)/o,(e*i+t)*4)}occlude(e,t,n,r=.5){this.patch(e,t,n,(e,t,i)=>{let a=Math.max(0,1-(e*e+t*t)/(n*n));this.data[i+3]*=1-r*a*a})}window(e,t,n,r){let i=Math.cos(n),a=Math.sin(n);this.patch(e,t,6*r,(e,t,n)=>{let o=(e*i-t*a)/r,s=(e*a+t*i)/r;if(s<0)return;let c=1+s*.52,l=Math.abs(o)/c,u=(s-1.85)/c,d=.034+.034*s,f=fb((.55+d-l)/(2*d))*fb((.69+d-Math.abs(u))/(2*d))*(.18+.82*(fb((l-.024+d)/(2*d))*fb((Math.abs(u)-.041+d)/(2*d))))*1.7/(1+.31*s*s),p=.32*Math.exp(-.33*o*o-.21*s*s),m=n/4*3;for(let[e,t]of[118,48,10].entries())this.direct[m+e]=Math.min(255,this.direct[m+e]+f*t);let h=f+p;this.data[n]=Math.min(255,this.data[n]+h*118),this.data[n+1]=Math.min(255,this.data[n+1]+h*48),this.data[n+2]=Math.min(255,this.data[n+2]+h*10)})}},mb=0xc5e0f0,hb=0xffaf28,gb=[0xff1342,hb,655252,0xffb421,2394879,0xff237a,0xffd149,0xff3019],_b=(e,t,n)=>[Math.sin(e)*t,n,vv.z+Math.cos(e)*t];function vb(e,t){let n=new xc(e,1,1,72,3),r=n.attributes.position;for(let e=0;e<r.count;e++){let n=r.getX(e),i=r.getZ(e),a=r.getY(e),o=Math.atan2(n,i),s=(.5-a)**3*Math.hypot(n,i),c=.5+.5*Math.cos(12*o),l=1+s*(c*.061-.024);r.setXYZ(e,n*l,a-s*(.058*c+(t?.028*Math.cos(24*o):0)),i*l)}let i=n.toNonIndexed();return i.computeVertexNormals(),i}var yb=vb(.39,!1),bb=vb(.37,!0),xb=vb(.01,!1),Sb=vb(.008,!0);function Cb(e,t){let{z:n,starY:r}=vv;t.occlude(0,n,9.5,.83),e.part(`drum`,6500675,[0,1.5,n],[.94,3,.94]);for(let t=0;t<30;t++){let r=t*q/30,i=7.45+.67*Math.cos(t*2.3);l3(e,i*Math.sin(r),n+i*Math.cos(r),.7+.53*Math.sin(t*3.72)**2,gb[t%8])}e.zone=6;for(let t=0;t<6;t++){let r=7.35-t*1.06,i=1.99+2.55*t,a=t===5,o=a?4.7:3.46,s=t*.275;e.part(a?xb:yb,t%2?480328:813141,[0,i+o/2,n],[r,o,r],[0,s,0]),e.part(a?Sb:bb,mb,[0,i+o/2+.77,n],[r*(a?.765:.836),o-1.02,r*(a?.765:.836)],[0,s,0]);let c=14-t*2,l=c*7;function u(e){let t=.5-.5*Math.cos((e-s)*c);return _b(e,r*(1.02+.022*t),i+.55-.73*t)}for(let n=0;n<l;n++){let a=n*q/l+s,o=u(a),c=bv(a,o[1]);if(e.bar(0xffb33a,o,u(a+q/l),.029,.125),e.dot(gb[(n+3*t)%8],o,n%7==0?.158:.116,7.2,c,`tree`),n%7==0){let t=_b(a,r*.807,i+1.19);e.bar(X,o,t,.043),e.dot(0xffdb75,t,.081,6.5,c)}if(n%7!=3)continue;let d=a+Math.PI/l,f=u(d),p=f[1]-.42;e.bar(X,f,[f[0],p+.12,f[2]],.032),e.part(`pole`,X,[f[0],p+.23,f[2]],[.106,.12,.106]);let m=[f[0],p,f[2]];(Math.floor(n/7)+t)%3==0?e.part(`star`,hb,m,[.3,.3,.48],[0,d,0],2.6,c):(e.dot(gb[(n+t*2)%8],m,.247,2.7,c,`tree`),e.dot(Q,[f[0]+.185*Math.sin(d),p+.132,f[2]+.185*Math.cos(d)],.059,4,c))}}for(let t=0;t<38;t++){let n=t/37,r=q*(2*n-.06),i=1.61-1.16*n;e.dot(t%3==0?Q:hb,_b(r,i,16.11+2.63*n),.091,5.8,vv.turns-.245+.234*n)}e.part(`pole`,X,[0,r-1,n],[.105,1.85,.105]),e.local([0,r,n],[-.4,-.14,0],()=>{e.part(`star`,0xe8840f,J,[1.96,1.96,1.35],J,.55),e.part(`star`,0xffba23,[0,0,.26],[1.68,1.68,.9],J,3.3),e.part(`star`,0xfff5ac,[0,0,.46],[1.25,1.25,.72],J,6.2);for(let t=0;t<10;t++){let n=q*t/10,r=t%2?.95:1.8;e.dot(Q,[r*Math.sin(n),r*Math.cos(n),.39],.103,7)}e.dot(0xffce45,[0,0,.57],.31,7,-1,`tree`)}),e.zone=4}var wb=0xeff8ff,Tb=0xac1d37,Eb=0xe99b39,e8=e=>-32-e,t8=e=>-96-e;function n8(e,t){let n=r2.x-t.offset.x,r=r2.z-t.offset.z;t.occlude(n,r,11,.88),e.local([n,0,r],J,()=>{e.part(`disc`,Tb,[0,.96,0],[8.06,1.77,8.06]);for(let[t,n,r]of[[8.43,.14,.28],[8.25,.41,.26],[8.32,1.6,.19],[8.49,1.79,.22]])e.part(`disc`,Eb,[0,n,0],[t,r,t],J,.22);e.part(`disc`,wb,[0,1.945,0],[8.39,.21,8.39]);for(let t=0;t<48;t++){let n=q*t/48,r=t8(-6*Math.sin(n));e.local(J,[0,n,0],()=>{t%2==0?e.part(`star`,X,[0,1,8.09],[.43,.43,.51],J,2.7,r):e.dot(Z,[0,1,8.12],.125,5,r),e.dot(t%3?Q:0xff5554,[0,1.83,8.44],.088,4,r)})}for(let t of[-1,1]){let n=e=>{let n=q*e/40,r=r2.railY+r2.portalHeight+r2.portalRadius*Math.sin(n),i=r2.railZ+r2.portalRadius*Math.cos(n);return[t*Math.sqrt(r2.radius**2-(r-r2.y)**2-i*i),r,i]};for(let r=0;r<40;r++)e.bar(r%4<2?Eb:Tb,n(r),n(r+1),r2.trim,.24),r%2==0&&e.dot(0xffcb54,n(r),.153,5,t8(-t*8))}e.local([0,r2.deck,0],J,()=>{for(let t of[-1,1])c3(e,null,t*3.87,-.42,-t*.28,.51,t<0?2131835:0xce393b),u3(e,null,t*5.26,-3,4.6,!0),u3(e,null,t*2.84,-4.6,4.15),u3(e,null,t*5.15,3.96,2.36),l3(e,t*2.61,4.92,.69,t<0?0xff213e:2334870),l3(e,t*3.31,4.77,.48,0xffac2c);f3(e,null,-.95,5.32),u3(e,null,1.13,5.55,2.21,!0),e.local([0,0,-2.05],[0,-.12,0],()=>{e.part(`soft`,0xb33736,[0,2.38,0],[2.82,4.76,2.82]);for(let t of[.32,3.6,4.76,6.68])e.part(`soft`,wb,[0,t,0],[3.23,.24,3.23]);for(let t=0;t<4;t++)e.local(J,[0,t*q/4,0],()=>{e.part(`box`,Q,[1.31,2.46,1.37],[.21,4.61,.2]),e.part(`pole`,Eb,[1.2,5.69,1.2],[.12,2.1,.12]);for(let t of[-1,1])e.part(`round`,0xffab39,[t*.59,2,1.444],[.59,1.85,.12],J,3.6,t8(-2)),e.part(`box`,Eb,[t*.59,2,1.52],[.64,.08,.09]);for(let t=-3;t<=3;t++)e.dot(Z,[.45*t,6.65,1.62],.112,5,t8(1))});for(let t=0;t<20;t++){let n=q*t/20;e.dot(t%2?0xffbe38:0xff4942,[2.06*Math.sin(n),7.12,2.06*Math.cos(n)],.111,4.6,t8(2))}e.part(`taper`,X,[0,5.73,0],[.79,1.13,.79],J,1.5,t8(2)),e.dot(Z,[0,5.06,0],.23,4,t8(2)),e.part(`cone`,1140597,[0,8.15,0],[2.31,3,2.31]),e.part(`cone`,wb,[0,8.54,0],[2.13,3.1,2.13]),e.part(`star`,X,[0,10.48,0],[.87,.87,.8],J,6,t8(3)),e.dot(Q,[0,10.48,.15],.18,7,t8(3))})})})}var r8=0xffb447,i8=0xf1f6ff,a8=6630705,o8=0xc82035,s8=29788,c8=new xc(1,1,1,3).rotateX(-Math.PI/2),l8=new md(.35,.097,6,16),u8=new xc(.51,1,1,4).rotateY(Math.PI/4),d8=[Math.PI/2,0,0];function f8(e,t,n,r,i,a,o,s){let c=new W(1.58,5.86,-.71),l=Math.cos(i),u=Math.sin(i);return s===`cottage`?c3(e,t,n,r,i,a,o):e.local([n,0,r],[0,i,0],()=>{e.base.scale(new W(a,a,a)),t.occlude(n,r,4.8*a,.78);let d=s===`bakery`||s===`toys`,f=s===`inn`,p=d?3.66:f?5.05:5.72,m=s===`toys`?s8:o8;function h(o,s,c,d,f,p){e.local([o,s,c],[0,d,0],()=>{e.part(`soft`,a8,J,[f+.22,p+.26,.19]),e.part(`box`,r8,[0,0,.112],[f,p,.08],J,2.75),e.part(`box`,a8,[0,0,.18],[.071,p,.08]),e.part(`box`,a8,[0,p*.12,.18],[f,.071,.08]),e.part(`soft`,i8,[0,-p*.5-.1,.13],[f+.29,.135,.34])}),s<2&&t.window(n+a*(o*l+c*u),r+a*(c*l-o*u),i+d,a)}e.part(`soft`,a8,[0,.23,0],[5.09,.46,4.14]),e.part(`box`,o,[0,p*.5,0],[4.82,p,3.93]);for(let t of[-1,1]){for(let n of[-1,1])e.part(`box`,f?a8:Q,[t*2.34,p*.51,n*1.94],[.23,p,.23]),h(t*2.41,1.56,n*.91,t*Math.PI*.5,1.02,1.32);d||h(t*2.41,3.86,0,t*Math.PI*.5,1.18,1.36)}let g=d?-1.64:0;if(e.part(`soft`,a8,[g,1.43,2],[1.19,2.49,.24]),e.part(`soft`,d?m:9783090,[g,1.36,2.13],[.98,2.23,.13]),e.dot(X,[g+.32,1.22,2.24],.078,.32),e.part(`drum`,r8,[g,1.96,2.22],[.281,.1,.281],d8,2.65),e.part(`soft`,i8,[g,.15,2.37],[1.46,.29,.7]),e.spill([g,1.79,2.66],0xff9037,1.42),d){e.part(`soft`,a8,[.68,1.5,2.01],[3.1,2.16,.29]),e.part(`box`,r8,[.68,1.56,2.17],[2.86,1.75,.07],J,2.3),e.spill([.68,1.3,2.89],r8,1.89),t.window(n+a*(.68*l+2*u),r+a*(2*l-.68*u),i,1.22*a);for(let t of[-1,0,1])if(e.part(`box`,a8,[.68+t*.94,1.54,2.24],[.079,1.82,.11]),s===`toys`)e.local([.65+t*.9,.84,2.53],J,()=>l3(e,0,0,.61+.11*t,[o8,s8,6499250][t+1]));else for(let n=0;n<3;n++)e.part(`bead`,0xda7731,[.65+t*.92+.19*(n-1),1+.22*n,2.46],[.36,.165,.21],[0,0,.27]);e.part(`box`,a8,[.69,.72,2.39],[3.19,.24,.84]);for(let t=-5;t<=5;t++){let n=t%2?m:Q;e.part(`box`,n,[t*.48,2.93,2.57],[.481,.17,1.43],[.45,0,0]),e.part(`round`,n,[t*.48,2.51,3.18],[.485,.45,.16]),e.dot(Z,[t*.48,2.29,3.14],.068,4.7)}if(s===`bakery`){e.part(c8,o,[0,p+.64,0],[2.81,1.29,4.05]);for(let t of[-1,1]){e.part(`soft`,a8,[t*1.42,p+.59,0],[3.59,.3,5.02],[0,0,-t*.66]),e.part(`soft`,i8,[t*1.48,p+.82,0],[3.72,.38,5.17],[0,0,-t*.66]),e.part(l8,X,[t*.34,4.2,2.21],[1.45,1.23,1],[0,0,t*.46],.85),e.bar(X,[t*.56,3.81,2.19],[-t*.49,4.75,2.19],.115,.8);for(let n=1;n<=7;n++)e.dot(Q,[t*.35*n,5.14-n*.261,2.54],.089,3.9)}}else{e.part(u8,s8,[0,4.47,0],[4,1.92,3.6]),e.part(u8,i8,[0,4.79,0],[3.79,1.82,3.39]),e.part(`drum`,m,[-1.68,4.52,1.43],[.92,2.18,.92]),e.part(`cone`,o8,[-1.68,6.56,1.43],[1.27,2.31,1.27]),e.part(`cone`,i8,[-1.68,6.94,1.43],[1.02,1.94,1.02]),e.part(`star`,X,[-1.68,8.01,1.43],[.43,.43,.41],J,4);for(let t=-2;t<=2;t++)e.dot(Z,[-1.68+.36*t,5.22,2.32-.09*t*t],.099,5);e.local([.47,5.67,.24],[0,.25,0],()=>l3(e,0,0,1.36,o8)),c.y=6.28}}else{for(let e of[-1,1])h(1.49*e,1.56,2,0,1.12,1.38),h(1.26*e,3.89,2,0,1.26,1.32);if(e.part(`box`,Q,[0,2.87,0],[4.99,.19,4.14]),f){e.part(u8,a8,[0,5.82,0],[4.32,1.91,3.79]),e.part(u8,i8,[0,6.15,0],[4.24,1.81,3.72]),e.part(`soft`,a8,[0,2.97,2.43],[5.18,.19,1.04]),e.bar(a8,[-2.49,3.67,2.91],[2.49,3.67,2.91],.079);for(let t=-7;t<=7;t++)e.bar(a8,[t*.34,3,2.91],[t*.34,3.67,2.91],.049),e.dot(s8,[t*.34,3.59,2.94],.181),e.dot(t%2?Z:0xff3443,[t*.34,3.61,3.09],.084,4.9);for(let t of[-1,1]){e.bar(a8,[t*.52,3,2.09],[-t*.52,5,2.09],.094),e.part(`box`,o,[t*1.29,5.82,1.44],[1.23,1.47,1.28]),h(t*1.29,5.84,2.1,0,.74,.73);for(let n of[-1,1])e.part(`soft`,i8,[t*1.29+n*.39,6.76,1.61],[1.13,.23,1.93],[0,0,-n*.53])}c.y=7.79}else{for(let t=0;t<4;t++){let n=4.89-t*1.16;e.part(`box`,o,[0,5.9+t*.58,0],[n,.62,4]),e.part(`soft`,i8,[0,6.22+t*.58,0],[n+.22,.19,4.25])}e.part(`drum`,a8,[0,6.04,2.14],[.77,.26,.77],d8),e.part(`drum`,r8,[0,6.04,2.33],[.573,.18,.573],d8,3),e.part(`star`,o8,[0,6.04,2.45],[.38,.38,.29]);for(let t=-5;t<=5;t++)e.dot(Z,[t*.43,5+.018*t*t,2.16],.082,5);c.y=7.7}}e.part(`soft`,a8,[c.x,c.y-.91,c.z],[.71,1.81,.74]),e.part(`soft`,o8,[c.x,c.y-.25,c.z],[.88,.29,.87]),e.part(`soft`,i8,[c.x,c.y-.07,c.z],[.94,.17,.93])}),c.multiplyScalar(a).applyAxisAngle(new W(0,1,0),i).add(new W(n,0,r))}var p8=0xe2f6ff;function m8(e){let t=e.toNonIndexed();return t.computeVertexNormals(),t}var h8=m8(new pd(1,7,5)),g8=m8(new xc(.82,1,1,6)),_8=m8(new Sc(1,1,6));function v8(e,t){let n=n2.x-t.offset.x,r=n2.z-t.offset.z;t.occlude(n,r,13,.82),e.local([n,0,r],[0,n2.yaw,0],()=>{let t=(e,t)=>e8(-e+.35*t-1);function n(n,r,i,a,o,s,c){let l=a<0,u=t(n,i+.5*a);e.local([n,i,r],[0,0,s+(l?Math.PI:0)],()=>{let t=Math.abs(a);e.part(g8,c,[0,t*.34,0],[o,t*.68,o],[0,n,0],.62,u),e.part(_8,6934015,[0,t*.84,0],[o*.82,t*.32,o*.82],[0,n,0],1.04,u),e.bar(6287103,[0,.07,o*.97],[0,t*.69,o*.77],Math.min(o*.07,.043),1.32,u),e.dot(0xbaffff,[0,t,0],.079,5.1,u)})}for(let r=-6;r<=6;r++){let i=r*1.75,a=Math.abs(r)/6,o=8.6-3.25*a**3+.42*Math.sin(r*4),s=o+2.7+1.64*Math.sin(1.79*r)+1.6*(1-a),c=.57*Math.cos(r*7),l=t(i,2);if(e.part(h8,1064598,[i,3,-6.5+c],[3.2,6.8,3.6],[.12,r,.07],.14,l),e.part(h8,2456548,[i,o+1.1,-1.9],[2.76,2.65,6.4],[.09,c*.15,.035],.25,l),e.part(h8,3893422,[i,(s+5)*.5,-4.4],[3.35,(s-3)*.58,4.62],[.11,.26*r,.15],.18,l),e.part(h8,p8,[i,s+.19,-4.26],[3.47,1.78,4.78],[.12,r*.19,.06],.07,l),e.part(h8,p8,[i,o+2.24,.44],[2.9,1.53,4.2],[.21,.16*r,.06],.062,l),r%3!=0||r===0){for(let e=-1;e<=1;e++)n(i+.63*e,1.57,o+3.15,2.14+.92*Math.cos(r*4)+1.28*(1-Math.abs(e)),.52,-.35*e+.12*Math.sin(r),1596370);e.dot(2788095,[i,o+4.14,1.84],.23,4.6,t(i,o)),e.dot(7591935,[i+.6,o+2.15,4.14],.106,4.5,t(i,o))}e.part(h8,7124717,[i,o+.65,2.42],[2.47,1.49,1.91],[0,.21*r,-.08],.29,t(i,o)),e.part(h8,p8,[i,o+1.51,2.75],[2.15,.81,1.88],[.07,.21*r,-.08],.12,l);for(let e=0;e<4;e++){let t=i-.72+.46*e,r=1.07+1.63*(.5+.5*Math.sin(13*t))**2;n(t,3.86+.35*Math.sin(t*4),o+.16,-r,.19+.067*Math.cos(t),.08*Math.sin(3*t),4558079)}for(let e=0;e<2;e++){let t=i+e*.84-.43,a=2.21+(1.4+Math.sin(7*t))*1.33;n(t,-3.6+.4*Math.sin(t*5),0,a,.53+.25*Math.cos(t*5),.29*Math.sin(t*3),[740351,764159,5064959][(r+6+e)%3])}e.dot(r%3?2132735:5326847,[i,.52,-3.08],.22,6.2,l),e.dot(2604799,[i,o-.81,.18],.21,4.2,t(i,o))}for(let r of[-1,1])for(let i=0;i<3;i++){let a=r*(9.85+i*.88),o=r>0?5.06:3.88;e.part(h8,2646974,[a,2.54,o],[1.98,3.61,2.1],[0,i,.07*r],.26,t(a,2)),e.part(h8,p8,[a,5.26,o+.22],[1.97,1.14,2.13],[.2,i,.19*r]),e.part(h8,8309498,[a,.02,o+.22],[2.45,1.48,2.44],[0,i,0],.15,t(a,0)),n(a,o+2.55,0,2.7+i*.63,.62,r*.27,4357887),n(r*(12.8+i*.56),-3.1,0,3.4-i*.7,.65,-r*.24,5672447)}for(let n of[-1,1])for(let r=0;r<5;r++){let i=n*(11.3+.81*r),a=6.8-.3*r,o=2.8-r*.31;if(e.part(h8,4360373,[i,.07,a],[1.75,o,1.93],[0,r,0],.19,t(i,2)),e.part(h8,p8,[i,o*.71,a],[1.57,o*.44,1.67],[.17,r,0]),r===2||r===4){let t=r===2?3.35:2.29;for(let n=0;n<3;n++){let r=t*(.32-n*.06),s=[i,o+t*(.19+n*.24),a];e.part(_8,410453,s,[r,t*.59,r]),e.part(_8,p8,[i,s[1]+t*.073,a],[r*.84,t*.54,r*.84])}}}for(let t=-9;t<=9;t++){let r=5.47+.58*Math.cos(t*1.36);if(e.part(h8,p8,[t,.05,r],[1.26,.31+.19*Math.sin(t),.92],[0,t,0]),t%3==0)for(let e=-1;e<=1;e++)n(t+.34*e,r,0,(e?.78:1.38)+Math.abs(t)*.07,.25,-.42*e,1477375)}})}function y8(e,t){function n(e,...n){let r=new sl(n.map(([e,t])=>new W(e,0,t))),i=Math.ceil(r.getLength()*2);for(let n=0;n<=i;n++){let a=r.getPointAt(n/i);t.pave(a.x,a.z,e)}}n(3.4,[-51,16],[-37,16],[-23,12],[-14,0],[-10,-13],[-8,-23],[0,-34]),n(2.7,[-39,15],[-47,6],[-45,-6],[-33,-18],[-10,-13],[1,-21],[18,-25],[30,-13],[40,-11]),n(3,[-29,-47],[-26,-36],[-16,-31],[0,-34],[19,-31],[31,-39]),n(2.6,[-29,-35],[-32,-26],[-33,-18]),n(3,[-23,12],[-16,21],[-5,23],[9,13],[24,6],[39,-3],[40,-14]),n(2.9,[-10,-13],[-3,-3],[10,1],[26,3],[40,7],[45,18],[32,32],[16,29],[9,13]),n(2.4,[45,18],[51,22],[58,24]);for(let[e,n,r]of[[-10,-13,8],[-26,-34,6],[-35,15,6],[-19,12,5],[-7,21,5],[0,-34,7],[14,2,5],[37,-10,6],[40,5,5],[10,15,6],[45,17,5],[29,30,6]])t.pave(e,n,r);function r(n,r){T3(e,n,r),t.pool(n,r,3.9,0xffaf53,29)}function i(t,n,r,i){for(let a=0;a<r;a++){let r=2.4*a+t,o=.58*Math.sqrt(a);x3(e,[t+o*Math.sin(r),0,n+o*Math.cos(r)],i+.6*Math.sin(6*t+2*a),Math.abs(Math.floor(t+3*a))%6)}}function a(n,r,a,o){S3(e,n,r,a,o);let s=n+2.1*Math.sin(a),c=r+2.1*Math.cos(a);i(s,c,2,a+Math.PI),t.pool(s,c,3.6,0xff9946,40),t.occlude(n,r,2)}function o(n,r,i){C3(e,n,r,i),t.pave(n,r,3.1),t.occlude(n,r,3),t.pool(n,r,4.7,0xff9432,41)}function s(t,n,r,i){let a=Math.ceil(Math.hypot(r,i)/.75),o=-Math.atan2(i,r),s=e=>[t+r*e/a,4.45-1.08*Math.sin(Math.PI*e/a),n+i*e/a];for(let t of[0,a]){let[n,,r]=s(t);e.bar($,[n,0,r],[n,4.55,r],.073),e.part(`pole`,X,[n,.4,r],[.144,.8,.144]),e.dot(Z,[n,4.56,r],.146,6)}for(let t=1;t<=a;t++){e.bar($,s(t-1),s(t),.028);let[n,r,i]=s(t-.5);t%2?e.dot(Z,[n,r-.095,i],.096,6.4):e.part(`cone`,[Y,Ev,X,ey][t/2%4],[n,r-.32,i],[.34,.66,.045],[0,o,Math.PI],.59)}}function c(t,n,r,i){e.local([t,0,n],[0,r,0],()=>{for(let t of[-.78,.78])for(let n=0;n<=i;n+=2)e.bar(X,[t,0,n],[t,.83,n],.046),e.dot(Q,[t,.84,n],.095,1.3),n<i&&(e.bar(Y,[t,.74,n],[t,.54,n+1],.039),e.bar(Y,[t,.54,n+1],[t,.74,n+2],.039));for(let t=0;t<i;t++)x3(e,[.19*Math.sin(t*3.6),0,t+.44],Math.PI+.32*Math.sin(t),t)})}o(-49,10,ey),a(-21,9,.36,Y),a(-20,5,.72,Ev),a(-27.3,15,.28,ey),e6(e,-23,11),s(-46,13,2,5.5),c(-37.3,14,-.87,4),c(-12,20.7,.38,4),i(-27,14,4,-1.9),i(-5,22,3,-2),w3(e,-42,15,.3),o(-10,-13,Y),s(-17,-8,8,3),s(-9,-5,8,-7),a(-18,-13,1.35,Ev),a(-18,-17,1.14,ey),a(-17,-21,1.02,Y),a(-14,-24,.58,X),e6(e,-14,-18),w3(e,-6,-17,-.88),w3(e,-4,-14,-1.15),i(-14,-10,4,.83),i(-6,-10,3,-1.8),i(-9,-21,3,2.6),o(-36,-25,Ev),a(-28,-30,-2.86,Y),a(-24,-29,-2.79,ey),a(-20,-28,-2.79,X),s(-33,-32,11,3),e6(e,-31,-34),i(-25,-36,4,3.1),i(-2,-33,5,2.7),r(-35,-37),r(-21,-37),r(-5,-33),s(-36,-33,12,-6),s(-24,-39,12,4),c(-26,-43,0,4),e6(e,-10,-31),w3(e,-17,-31,.32),a(-9,-26,2.88,Ev),a(-5,-26,-2.9,Y),i(-13,-30,3,-.39),i(1,-29,2,2.9),c(3,-39,.57,4),o(12,-31,ey),o(30,-38,Y),a(16,-28,-.33,Ev),a(12,-27,-.23,Y),s(5,-29,13,-3),i(7,-30,4,1.2),c(39,-14,0,4),c(9,-1,1.47,4),a(33,-9,.38,ey),a(30,-6,.61,X),e6(e,36,-7),o(39,1,Y),o(27,7,Ev),a(15,6,-2.73,Y),a(19,6,-2.89,Ev),s(12,4,10,1),i(19,1,3,1.9),i(35,-1,4,.41),i(11,16,3,-.4),w3(e,14,16,-1.5),a(43,10,-1.08,X),a(45,14,-1.02,Y),e6(e,42,7),s(40,10,8,10),w3(e,47,23,-1.9),i(44,20,4,-1.2),i(26,30,3,2.4);for(let[e,t]of[[-50,17],[-26,16],[-17,17],[-3,19],[-12,0],[-47,0],[-38,-16],[-11,-19],[-5,-8],[-31,-22],[-30,-38],[-15,-35],[7,-35],[19,-27],[29,-17],[44,-10],[35,-5],[29,0],[6,10],[15,22],[34,6],[45,25],[52,21]])r(e,t);let l=(n,r,i)=>{E3(e,n,r,i,Math.floor(Math.abs(13*n+r*7))),t.occlude(n,r,i*.4)};for(let e=0;e<24;e++)e!==19&&l(-53+Math.sin(e*4)*2,-59+e*4.2,5+Math.cos(e*5)*2),l(55+Math.cos(e*3)*2,-58+e*3.7,5.3+Math.sin(e*8)*2),l(-49+e*4.3,-62+Math.cos(e*1.86)*2,6+Math.sin(e*8)*2);for(let[e,t]of[[-43,28],[-33,25],[-27,28],[-18,36],[3,32],[12,34],[24,41],[39,42],[-48,-12],[-37,-21],[-24,-18],[-24,-23],[-40,-39],[-12,-51],[13,-49],[17,-52],[21,-46],[27,-43],[39,-36],[45,-33],[41,-32],[48,-5],[45,-2],[33,6],[51,14],[14,12]])l(e,t,3.8+Math.sin(e))}var b8=0xe8f3ff,x8=new xc(1,1,1,24,1,!0,0,Math.PI).rotateZ(Math.PI/2);function S8(e,t,n,r,i=28*n){let a=r?0x9e2840:5715118;t.occlude(i,6,7,.88);for(let t of[-1,1]){e.part(`soft`,$,[i,1.39,6+t*2.2],[9,2.8,.61]);for(let n=-4;n<=4;n+=2)e.part(`soft`,a,[i+n,1.48,6+t*2.42],[1.78,2.95,.37]),e.part(`box`,X,[i+n,.3,6+t*2.48],[1.85,.22,.4]),e.part(`star`,Z,[i+n,1.52,6+t*2.65],[.47,.47,.52],J,1.9)}e.part(x8,r?b8:a,[i,2.65,6],[9.4,2.62,2.62]);let o=i-4.47*n;for(let t=0;t<=24;t++){let i=Math.PI*t/24,a=e=>[o,2.65+2.56*Math.sin(e),6+2.56*Math.cos(e)];t<24&&e.bar(X,a(i),a(i+Math.PI/24),.19,.28);let s=a(i);s[0]-=.2*n,e.dot(t%2?Z:r?0xff4041:Ev,s,.122,5)}e.part(`star`,X,[o,5.42,6],[.81,.81,.65],[0,-.33,0],2.8),e.part(`star`,Q,[o,5.42,6.18],[.5,.5,.57],[0,-.33,0],3.8),t.pool(o,6,4,0xffb33d,45)}function C8(e,t,n,r,i){let a=[];function o(n,r,i,a=!1){u3(e,t,n,r,i,a)}function s(n,r){d3(e,t,n,r),t.pool(n,r,3.68,0xffa749,27)}function c(n,r,i,o,s,c,l){s6(t,n,r,i,o,c,l),a.push(f8(e,t,n,r,i,o,s,c))}if(e.zone=r?4:0,i===0&&S8(e,t,-1,r),n===`swing`&&S8(e,t,1,!1),n===`landing`&&S8(e,t,1,!0,20),n===`tree`){v8(e,t),n8(e,t);for(let n of[-1,1])c(n*16,-10,-n*.24,.97,n<0?2463378:0xbc3347,n<0?`gable`:`bakery`,[n*13,-31]),c(n*11,-16,-n*.42,.8,9984329,`cottage`,[n*9,-37]),o(n*17,-5,6,!0),o(n*14,-14,4.7,!0),s(n*14,-1),f3(e,t,n*12,1);c(-36,-16,.63,.92,0xbd3837,`bakery`,[-34,-37]),f3(e,t,-31,-15),s(-39,-20),s(-22,-16),o(-41,-17,5);for(let[e,t]of[[-29,-20],[-15,-21],[-37,-12],[-46,-23],[18,-31],[22,-14]])o(e,t,4.3+.7*Math.cos(e));for(let t=0;t<7;t++)l3(e,-24+t*1.12,-21+.7*Math.cos(t*3),.7+.19*Math.sin(4*t),[0xd03845,Ev,ey][t%3]);c(-31,5,.5,1.13,3771265,`toys`,[-23,-16]),c(28,9,-.2,.92,9982278,`inn`,[26,-11]);for(let e=0;e<8;e++)o(-51+1.8*Math.sin(e*3),-35+e*3.8,5+2*Math.sin(e*4));for(let e=-14;e<=11;e++)e%5!=0&&(o(e*3.78,-43+2.6*Math.cos(e),5+2*Math.sin(e*4)),e%3==1&&o(e*3.78-2,-47+1.5*Math.cos(e),3.1));for(let[e,t]of[[-39,-34],[-8,-35],[13,-29],[23,-38],[29,-26],[39,-15],[54,-13],[59,9],[39,17],[31,4]])o(e,t,5.4,!0);for(let[e,t]of[[-33,-24],[14,-26],[31,7],[59,-4],[55,17]])s(e,t);for(let e=0;e<14;e++)e%4!=0&&o(67+3*Math.cos(4*e),-32+3.6*e,5.8+Math.cos(e));for(let e=0;e<6;e++)o(43+3.7*e,-21+Math.sin(e),5.4);c(60,5,-1.08,.94,0xb21738,`gable`,[56,-21]),c(51,-14,-.51,.95,1212784,`inn`,[49,-36]),f3(e,t,56,13),f3(e,t,14,-27);for(let e of[-34,-12,-6,7,12,16])o(e,e>0?-24.8:-22.4,4+Math.cos(e),!0);for(let[e,t]of[[-36.5,-11.6],[-29,-.9],[-34.5,9],[21,-6],[27.6,4],[23,18]])o(e,t,6,!0);return a}if(n===`takeoff`){c(-17,-23,.36,1.1,0xc93836,`toys`,[-38,10]),c(-21,-11,.66,.89,2654856,`cottage`,[-40,20]),c(-16,-3,.12,.86,0xa04232,`gable`,[-36,28]),c(-5,1,-.08,.94,2463378,`inn`,[-24,31]),c(11,0,.18,.8,0xc33538,`cottage`,[-10,31]),c(38,0,-.28,.84,9982025,`bakery`,[19,30]),c(47,-4,-.32,1,0xb73137,`cottage`,[26,27]),c(48,-27,-.52,.95,3639939,`inn`,[31,4]),s(51,-22),o(46,-23.3,5.6,!0),f3(e,t,49,-21);for(let e of[-17,-12])o(e,-42,5.7+Math.cos(e));for(let[e,t]of[[-21,-20],[-12,-19],[-15,-9],[-22,-3],[0,2],[6,1],[33,1],[43,1],[56,-4]])o(e,t,5.6,!0);for(let[e,t]of[[-23,-16],[-12,2],[-1,6],[8,5],[28,5],[44,5],[55,2]])s(e,t);for(let n of[-17,-4,12,32,48])f3(e,t,n,4);for(let e=0;e<9;e++)o(79+Math.sin(e*6)*3,-23+e*3.6,5+Math.sin(e)*2);for(let e=0;e<18;e++)o(-61+Math.sin(e*4)*2,-45+e*3.6,5.6+Math.sin(e)*2);for(let e=0;e<8;e++)o(-57+e*3.5,-52+Math.sin(e)*2,5+Math.sin(5*e));for(let e=0;e<8;e++)o(-58+e*4.1,20+1.5*Math.cos(e*5),4.3+Math.sin(7*e));for(let e=0;e<21;e++){let t=-23+e*4.4;e%5!=1&&(o(t,20+Math.sin(e*4)*2,4.1+1.6*Math.sin(e*1.2)),e%4<2&&o(t+2,23+Math.cos(e*4)*2,3.6+1.5*Math.cos(e)))}return a}if(n===`landing`||n===`tunnel`)return a;if(n===`village`){lb(e,t);for(let t=2;t<14;t++){let n=q*t/14;l3(e,12+3.48*Math.sin(n),-9+3.48*Math.cos(n),.69+.19*Math.sin(t*4),[Y,ey,Ev,0xe43132][t%4])}c(-16,-12,.37,1.04,0xc5362c,`inn`,[-14,1]),c(-3,-15,-.28,.91,0xad2830,`gable`,[-7,-1.6]),c(-10,-17,.18,.81,9980216,`cottage`,[-11,-1.4]),c(-16,-4,.67,.86,2526625,`bakery`,[-16,10]),c(-2,-3,-.34,.83,0xaf3646,`toys`,[-4,9]),c(19,-23,-.39,1.05,0xc73542,`inn`,[18,-10]),c(7,-24,.12,.9,2520178,`bakery`,[6,-10]);for(let[e,t,n]of[[-20,-8,6],[2.6,-12.25,6.8],[17,-8,5.7],[7,-10,5.9],[16.5,-4.95,3.7],[-7.6,-12.45,5.6],[25,1.65,4.2],[-17,-26,5],[3,-25,4.8],[-26,-17,6.6]])o(e,t,n,!0);let n=t.offset.clone();t.offset.set(0,0,0),e.local([-n.x,0,-n.z],J,()=>_6(e,t)),t.offset.copy(n);for(let[e,t]of[[-12,1],[-6,.7],[9,-5],[15,-5],[-18,10],[8,6],[19,4],[-24,2]])s(e,t);for(let[n,r]of[[-8,2.45],[-4,3],[10,6],[18,1],[16,-12],[-19,.65]])f3(e,t,n,r);return a}for(let e of Cy(n))t.occlude(e.x,e.z,e.radius,.86),t.pool(e.x,e.z,e.radius+1,e.colour,24);if(n===`midway`){let n=t.offset.clone();t.offset.set(0,0,0),e.local([-n.x,0,-n.z],J,()=>y8(e,t)),t.offset.copy(n)}return a}function w8(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=r*r+i*i;for(let e of n){let n=Math.max(e.y-t.y,0);if(n>.65)continue;let o=e.x-t.x,s=e.z-t.z;if(o*o+s*s+n*n<.65**2)return!1;if(!a||e.y<t.y-.65)continue;let c=Math.max(0,Math.min(1,-(o*r+s*i)/a));if((o+c*r)**2+(s+c*i)**2+(e.y-t.y)**2<.65**2)return!1}return!0}function T8(e,t,n,r,i){e.zone=1;let a=Math.ceil((n.flight?n.span:n.length)/1.94)*6,o=Array.from({length:a+1},(e,t)=>n.flight?n.runwayFrame(t/a):n.frame(n.length*t/a));if(n.flight){let t=n.flight===`takeoff`?-1:1;for(let r of[-1,1])for(let i=0;i<4;i++){let{p:a,right:o}=n.runwayFrame(.5+t*(1+2.2*i)/n.span),{x:s,z:c}=a.addScaledVector(o,r*1.45),l=1.94-i*.23;for(let t=0;t<8;t++)e.part(`pole`,t%2?Q:0xd82339,[s,l*(t+.5)/8,c],[.087,l/8,.087]);e.part(`star`,X,[s,l+.2,c],[.29,.29,.46],[0,-.18,0],1.56),e.dot(0xffcf4e,[s,l+.2,c+.09],.113,6)}}let l=[.36,.82,1.27,1.66],u=o.flatMap(({p:e,up:t})=>l.map(n=>e.clone().addScaledVector(t,n)));for(let e of i){if(e===n)continue;let t=e.origin.clone().sub(n.origin);for(let n=0;n<e.length;n+=.3){let{p:r,up:i}=e.frame(n);r.add(t);for(let e of l)u.push(r.clone().addScaledVector(i,e))}}function d(e,t,n){let{p:r,right:i,up:a}=o[e];return r.clone().addScaledVector(i,t).addScaledVector(a,-n).toArray()}let f=n.feature,p=n.tree,m=f?.name===`wheel`,h=f?Math.round(a*f.entry/n.length):0,g=f?Math.round(a*f.exit/n.length):0,_=r?[0xff3953,0xffd26d]:[0xff439d,2878460];if(n.element){let t=e=>d(e,0,.34+.5*H.smoothstep(o[e].p.y,2,6));for(let n=0;n<a;n+=3){(o[n].p.y>2||o[n+3].p.y>2)&&(e.bar(r?0xb54351:6705593,t(n),t(n+3),.069,.24),e.bar(X,t(n),d(n+1,0,.34),.031,.22),e.bar(X,d(n+1,0,.34),t(n+3),.031,.22));let i=n%6?1:-1;e.dot(_[+(i>0)],d(n,.451*i,.14),.105,6)}}if(f){let t=e=>{if(m)return d(e,0,.48+.62*H.smoothstep(o[e].p.y,2,6));let t=d(e,.52,.2);return t[1]-=.16+.41*Math.sin(Math.PI*(e-h)/12)**2,t},n=m?[Y,X,Ev,ey]:[Ev,Z,Y,Q];for(let r=h;r<g;r++){let i=r-h,a=t(r);if(e.bar(m?7751596:X,a,t(r+1),m?.093:.039,.27),m&&i%3==0){let t=Math.min(g,r+3);e.bar(0xffae54,a,d(r,0,.34),.037,.26),e.bar(0xf58749,a,d(t,0,.34),.041,.26)}else!m&&i%12==0&&e.bar(X,a,d(r,.39,.13),.04,.18);if(i%2)continue;let c=o[r].p,l=m?Math.atan2(c.x,s-c.y):Math.atan2(c.x,c.z-f.depth);e.zone=f.zone,e.dot(n[Math.floor(i/8)%4],a,m?.14:.113,m?6:5,(l+q)%q),e.zone=1}if(m){let[n,r,i]=t(Math.round((h+g)/2));e.bar(X,[n,r,i],[n,r+1.32,i],.088),e.part(`star`,X,[n,r+1.47,i],[1.12,1.12,.78],J,1.64),e.part(`star`,Z,[n,r+1.47,i+.18],[.74,.74,.48],J,3)}}let v=new Map;function y(n){e.bar(r?7491666:0x99bac5,[n.x,.04,n.z],n.toArray(),.073,.065),e.part(`pole`,0xddcec9,[n.x,.06,n.z],[.194,.12,.194]),t.occlude(n.x,n.z,.55,.54)}if(n.element===`stall`||n.element===`batwing`){let t=n.element===`stall`?7:9;for(let n of[-1,1]){let i=o.findIndex(({p:e,up:r})=>Math.abs(e.x-n*t)<.2&&r.y<-.96);if(i<0)continue;let a=new W(...d(i,0,.84));for(let t of[-1,1]){let n=a.clone();for(let i of[2.35,3.25,4.7])if(n.z=a.z+t*i,w8(a,n,u)){y(n),e.bar(X,a.toArray(),n.toArray(),.064,.16),e.part(`pole`,r?0xb53945:5457573,n.toArray(),[.17,.32,.17]),e.dot(r?Z:_[+(t>0)],[n.x,n.y+.24,n.z],.15,6);break}}}}for(let t=0;t<a;t++){let i=t>=h&&t<g,s=p?.turn(n.length*t/a),l=s!==void 0&&s>=0&&s<vv.turns,b=n.crossings,x=b?n.length*t/a-b.cave:1/0,S=b?n.length*t/a-b.globe:1/0,C=Math.abs(x)<13,w=Math.abs(S)<11;if((C||w)&&t%3==0){e.zone=4;for(let n of[-1,1])e.dot(C?7666431:Z,d(t,.43*n,.15),.091,C?4.5:2.3,C?e8(x):t8(S));e.zone=1}let T=C?0x9edfff:l?0xffbe40:i?m?0xff4982:2157787:r?0xe7b674:0xff8257;for(let i of[-.338,.338]){let a=n.element?_[+(i>0)]:T;e.bar(a,d(t,i,.05),d(t+1,i,.05),.056,r&&!n.element?.13:.49)}if(e.bar(l&&t%4<2?Q:r?0xbf5f47:8574154,d(t,-.415,.14),d(t,.415,.14),.042,.13),e.bar(r?8733776:3374232,d(t,0,.34),d(t+1,0,.34),.093,.1),t%2==0&&e.bar(r?0xc97850:6666685,d(t,0,.14),d(t,0,.34),.064,.13),l&&t%3==0&&(e.zone=6,e.bar(X,d(t,.42,.14),d(t,.55,.42),.033),e.dot(t%6?0xff4532:0xffce51,d(t,.55,.42),.122,6.7,s),e.zone=1),t%6)continue;let{p:E,up:D}=o[t];if(!i&&!l&&!n.element&&!C&&!w&&(t%12==0||E.y>4)&&(e.bar(0xe29259,d(t,.41,.13),d(t,.41,.43),.029),e.dot(r?0xffb548:Z,d(t,.41,.43),.109,r?5:8)),D.y<0||n.element&&E.y>5&&t%18)continue;if(n.district&&!r&&!i){let e=E.x+n.origin.x,t=E.z+n.origin.z;if(Math.abs(t-14)<2.2&&Math.abs(e-4)<5||Math.abs(t+17)<2.2&&Math.abs(e-24)<2||Math.abs(e+26)<2.3&&t<-42||Math.abs(e-11)<2.2&&Math.abs(t-2)<2||Math.abs(t-4)<1.8&&Math.abs(e+12)<4)continue}let O=E.clone().addScaledVector(D,-.34),k=O.clone(),A=-1;if(l){if(t%24)continue;let e=q*s;k.x+=1.12*Math.sin(e),k.z+=1.12*Math.cos(e)}else if(i&&!m&&f){let e=18*f.turns,n=Math.round((t-h)*e/(g-h));if(Math.round((h+n*(g-h)/e)/6)*6!==t)continue;A=n%18;let r=q*A/18,i=c.radius+1.15;k.x=i*Math.sin(r),k.z=f.depth+i*Math.cos(r)}else!f&&!p&&n.kind===`helix`&&Math.abs(Math.hypot(E.x,E.z)-6)<.18&&(k.x=E.x*1.23,k.z=E.z*1.23);m&&i&&E.y>2.84?k.x+=Math.sign(E.x)*1.03:(n.kind===`loop`||n.kind===`double`)&&E.y>2.84&&(k.z+=E.z<6?-1.36:1.36),!w8(O,k,u)&&(A>=0||![-1.5,1.5,-2.7,2.7].some(e=>(k.copy(O).z+=e,w8(O,k,u))))||((i||l)&&!k.equals(O)&&(e.bar(X,[k.x,k.y-.73,k.z],O.toArray(),.046,.18),e.part(`pole`,l?0xff3445:m?Y:Ev,[k.x,k.y-.7,k.z],[.131,.19,.131],J,.42)),k.equals(O)||e.bar(7908278,O.toArray(),k.toArray(),.064),A>=0?v.set(A,k):y(k))}for(let e of v.values())y(e)}function E8(e){if(e.element)return{name:`track`,zone:1,radius:6,colour:0xff9252,x:0,z:-15};let t=i(e.plot),n=t.name===`pendulum`?6.1:t.name===`surf`?5:t.radius,r=!e.feature&&e.kind===`helix`?-8.5-n:t.depth,a=t.name===`helter`&&e.kind===`loop`?-6:0;return{...t,x:a,z:r}}function ex(e,t,n,r=new pb(56,10),i=[]){let a=new ay;t.district&&r.offset.copy(t.origin);let o=l2(e,t.id,n?`village`:`midway`),s=(e,t)=>e+o()*(t-e),c=e=>e[Math.floor(o()*e.length)],l=t.kind===`helix`;if(a.joint=t.joint,T8(a,r,t,n,i),t.district){let e=C8(a,r,t.district,n,t.id);return t.tree&&Cb(a,r),{k:a,map:r,stacks:e}}a.zone=n?4:0;function u(e,t,i){n?u3(a,r,e,t,i):(E3(a,e,t,i,Math.floor(o()*12)),r.occlude(e,t,i*.33))}function d(e,t){n?d3(a,r,e,t):T3(a,e,t),r.pool(e,t,3.7,0xffa147,22)}for(let e=0;e<17;e++){let t=-26.4+e*3.28;u(t,s(-33,!n&&l&&Math.abs(t)<11?-32:-28),s(3.6,7.7))}let f=[];if(n){let e=l?10.4:t.element?t.element===`stall`?5.8:7.2:s(9,12.8),n=l?0:t.element?-7:s(-9,-6),i=t.id!==0&&o()<.44;if(t.tree)Cb(a,r);else{u3(a,r,0,n,e,!0),r.pool(0,n,7.6,0xff613e,24);for(let e=0;e<11;e++){let t=q*e/11;l3(a,4*Math.sin(t),n+4*Math.cos(t),s(.48,.93),c([Y,ey,Ev,0xd32a48]))}}let p=l?[-19,-9,0,9,19]:i?[-13,3,15]:[-18,-7,7,18];for(let e of p.concat([-18,17])){let n=f.length>=p.length,o=e+s(-1.5,1.5),l=n?s(-6,-3):t.tree?-24:s(-22,-17);if(n&&i&&e>0){for(let e=0;e<5;e++)u(o+s(-3,3),l+s(-2,2),s(3,6.8));continue}let d=s(-.4,.4)-e*.009,m=s(.8,n?1.15:1);c3(a,r,o,l,d,m,c([0xc65736,4425347,0xb93949,0xb94c46])),f.push(new W(1.58,5.86,-.71).multiplyScalar(m).applyAxisAngle(new W(0,1,0),d).add(new W(o,0,l)))}for(let e of[-1,1]){let n=t.tree?-13:l?-6:s(-3,.5);u3(a,r,(t.tree?15.6:s(9.8,11.7))*e,n,s(4.2,6.1),o()<.8),f3(a,r,s(17,20)*e,1.7),d(14*e,t.element?-.6:1.4);for(let t=0;t<4;t++)u(e*s(22.5,26.2),-23+4*t,s(3.2,6.5));t.tree||(u(8*e,-12,s(3.2,5.3)),u(13*e,-10.7,s(3.1,5.1)),d(e*s(4,7),l?-10:-3.5)),o()<.78&&u(6*e,s(t.element?12:11,13),s(2.9,4.6))}a.zone=5;for(let e=0;e<24;e++)a.part(`bead`,0xe5edff,[s(-26,26),-.19,s(-25,16)],[1.72,.388,1.06]);a.zone=4}else{let e=[Y,Tv,ey,0xe93a58,1481647],{x:n,z:i,radius:f,colour:p}=E8(t);if(r.occlude(n,i,f,.8),r.pool(n,i,f+2,p,24),t.element){C3(a,0,i,c(e));for(let t of[-1,1]){let n=t<0?Y:Tv;a.part(`drum`,2367568,[t*9,.15,13],[.52,.3,.52]),a.part(`drum`,X,[t*9,.32,13],[.4,.08,.4]),a.dot(n,[t*9,.42,13],.28,3),r.pool(t*9,13,1.7,n,12),S3(a,7*t,i+3,-t*.32,c(e)),e6(a,9*t,i+2),d(4*t,i+6),x3(a,[t*6,0,i+5],t*.6,Math.floor(o()*5)),u(8*t,i-5,s(4.5,7))}}n<0&&(C3(a,7,-12,c(e)),e6(a,9,-9),d(3,-9),x3(a,[5,0,-8.3],-.9,2),x3(a,[6,0,-8],-.75,0)),l&&!t.feature&&C3(a,0,0,c(e));for(let i of[-1,1]){let p=i*s(t.feature?16:14,18),m=o()<.5,h=s(-22,-17);m?(S3(a,p,h,-i*.4,c(e)),S3(a,p+3.6*i,h+.38,-i*.2,c(e)),C3(a,i*21,-9,c(e))):(C3(a,p,h,c(e)),S3(a,i*21,-9,-i*.65,c(e)));let g=t.feature?.name===`wheel`&&i>0?s(-5.4,-4.6):s(-3.3,-1.3);S3(a,p,g,-i*.28,c(e)),r.pool(p,g+1.4,3,0xff8c39,38),e6(a,p+2.4*i,g-.8),x3(a,[p+.3,0,g+2.48],i*.68,Math.floor(o()*5));for(let e=0;e<3;e++){let n=s(-1,1);x3(a,[i*((t.feature?13.2:12.4)+e*.91),0,-7+n],n+1.5,Math.floor(o()*5))}!l&&f<=8&&w3(a,i*6,0,-i*.32),w3(a,i*(i<0&&n<0?14.5:13),-10,-i*.75),d(i*(t.feature?13.6:12),t.feature?.name===`wheel`?-6.6:-4),d(i*19,-12);for(let e=0;e<5;e++)u(i*s(20,26),-26+2.8*e,s(2.7,5))}}for(let e of[-1,1])d(e*23,t.feature?.name===`wheel`?-.5:2),d(e*17,t.element?12:10.7),u(e*24,-3,s(3.4,5.9)),u(e*21,12,s(2.8,5.5)),u(e*18,15,s(2.6,4.4)),u(e*24,16,s(3.5,5.2)),u(e*12,16,s(2.4,3.8)),o()>.5&&u(e*s(5,9),16,s(2.3,3.6)),n?o()<.67&&f3(a,r,e*14.5,12):o()<.6?e6(a,e*20,10):w3(a,e*20,10,Math.PI);return{k:a,map:r,stacks:f}}var tx=[0xff388b,2416613,0xff9615],nx=6.12,rx=0xf6b45d,ix=0xa61f68;function ax(e){e.zone=3,e.local([8,0,-9],J,()=>{e.part(`disc`,3220546,[0,.115,0],[10.84,.23,10.84]),e.part(`disc`,6899558,[0,.25,0],[10.76,.065,10.76]);let t=(e,t)=>[10.57*Math.sin(e*q/40),t,10.57*Math.cos(e*q/40)];for(let n=0;n<40;n++)n!==37&&n!==38&&(e.bar(rx,t(n,1.12),t(n+1,1.12),.046,.19),e.bar(rx,t(n,.62),t(n+1,.62),.032)),n!==38&&(n%2==0?e.bar(rx,t(n,.25),t(n,1.12),.044):(e.part(`soft`,ix,t(n,.77),[.29,1.08,.29],[0,n*q/40,0]),e.part(`pole`,rx,t(n,1.33),[.187,.113,.187]),e.dot(Z,t(n,1.48),.165,7,n*.88)));e.part(`drum`,rx,[0,.41,0],[1.49,.23,1.49]),e.part(`taper`,ix,[0,1.59,0],[1.04,2.28,1.04]),e.part(`drum`,$,[0,2.46,0],[1.04,.32,1.04])}),e.joint=1,e.part(`drum`,ix,[0,3.14,0],[1.09,1.24,1.09]),e.part(`cone`,Y,[0,4.04,0],[1.17,.74,1.17]),e.part(`drum`,X,[0,3.75,0],[1.15,.12,1.15],J,.27),e.dot(Z,[0,4.46,0],.189,5);for(let t=0;t<18;t++){let n=q*t/18;for(let r=0;r<3;r++)e.dot(Z,[1.1*Math.cos(n),2.83+.318*r,1.1*Math.sin(n)],.088,7,t*.72)}for(let t=0;t<3;t++){let n=tx[t];e.joint=1,e.local(J,[0,t*q/3,0],()=>{e.part(`soft`,n,[3.56,3.17,0],[5.12,.48,.68]),e.bar(rx,[1,2.59,0],[6,3,0],.099);for(let t=0;t<16;t++)for(let r of[-1,1])e.dot(t%3?n:Q,[1.26+t*.289,3.419,r*.17],.089,8,t*.48),e.dot(n,[1.26+t*.289,3.17,r*.34],.089,6,t*.48)}),e.joint=2+t,e.part(`drum`,rx,[0,2.46,0],[.24,1.7,.24]),e.part(`drum`,n,[0,1.69,0],[.48,.63,.48]),e.part(`drum`,$,[0,3.27,0],[.49,.45,.49]),e.part(`taper`,n,[0,3.57,0],[.5,.23,.5]),e.dot(Q,[0,3.83,0],.144,4);for(let r=0;r<4;r++)e.local(J,[0,r*q/4,0],()=>{e.part(`soft`,rx,[1.49,1.56,0],[2.98,.26,.3]),e.local([2.85,1.64,0],[0,0,.09],()=>{e.part(`round`,n,[0,0,0],[1.59,.65,1.91]),e.part(`round`,$,[0,.24,0],[1.33,.31,1.69]),e.part(`round`,n,[.61,.417,0],[.389,1.01,1.92]);for(let t of[-1,1]){e.part(`round`,n,[0,.29,t*.835],[1.59,.65,.228],[0,0,.18]),e.bar(rx,[-.6,.28,t*.703],[-.69,.788,t*.703],.043);for(let r=-2;r<=2;r++)e.dot(r%2?Q:n,[.234*r,.16,t*.956],.075,5,r+2)}e.bar(Z,[-.69,.788,-.71],[-.69,.788,.71],.05);for(let t=-3;t<=3;t++)for(let r of[.18,.54])e.dot(r>.2?Z:n,[.807,r,t*.226],.074,6,t+3);e.part(`soft`,n,[0,-.32,0],[1.2,.084,1.44],J,2,-1,`downlight`),x3(e,[-.06,.39,0],-Math.PI/2,t+r)})})}e.joint=0}function ox(e){e.zone=8,e.joint=11;for(let t=0;t<144;t++){let n=q*t/144;e.dot(0xffffff,[8+10.69*Math.cos(n),.29,-9-10.69*Math.sin(n)],.091,6.8,n)}for(let t=0;t<36;t++){let n=q*t/36;e.dot(0xffffff,[8+1.5*Math.cos(n),.53,-9-1.5*Math.sin(n)],.083,4,n)}e.joint=0,e.zone=0}function sx(e,t,n=-3*t){e.joints[1].copy(iy([8,0,-9],[0,t+.3,0]));for(let r=0;r<3;r++){let i=t+.3+r*q/3;e.joints[r+2].copy(iy([8+nx*Math.cos(i),0,-9-nx*Math.sin(i)],[0,n+r*q/3,0]))}}var cx=-31.9,lx=-7.7,ux=6501530,dx=44701,fx=0xff475a,px=0xf69729,mx=(e,t,n)=>[e*Math.sin(n),t,e*Math.cos(n)],hx=[Y,Ev,Z,0xb67aff,2293691];function gx(e){e.zone=9,e.local([cx,0,lx],J,()=>{e.part(`disc`,$,[0,.13,0],[7.16,.26,7.16]),e.part(`disc`,4411779,[0,.272,0],[7.02,.046,7.02]),e.part(`disc`,3617118,[0,.303,0],[5.16,.024,5.16]),e.ring(px,[0,.309,0],5.15,.054,.22),e.ring(X,[0,.291,0],7.04,.071,.33,96),e.part(`drum`,ux,[0,.51,0],[1.87,.43,1.87]),e.part(`taper`,dx,[0,1.29,0],[1.49,1.26,1.49]),e.part(`drum`,px,[0,1.98,0],[.97,.21,.97]),e.part(`pole`,fx,[0,3.84,0],[.68,4.08,.68]);for(let t=0;t<12;t++){let n=q*t/12;e.bar(t%2?Q:px,mx(.676,2.07,n),mx(.676,5.69,n),.073,.36),e.part(`star`,X,mx(1.292,1.23,n),[.234,.234,.28],[-.423,n,0],1.18)}for(let t=0;t<96;t++){let n=q*t/96;e.dot(t%2?Q:hx[Math.floor(t/4)%5],mx(6.92,.35,n),.084,4.2,n),t%4==0&&(e.bar(px,mx(7.09,.18,n),mx(7.09,.92,n),.048),e.dot(t%8?Z:Ev,mx(7.09,.99,n),.106,4.2,n),t!==4&&e.bar(px,mx(7.09,.84,n),mx(7.09,.84,n+q/24),.038))}}),e.zone=0}var _x=4.66,vx=3.41,yx=new xc(.14,1,1,3,1,!0,0,q/20);function bx(e){e.zone=9,e.joint=12,e.part(`drum`,px,[0,-.91,0],[.49,1.93,.49],J,.22),e.part(`taper`,dx,[0,-.34,0],[.976,.67,.976],[0,0,Math.PI],.27),e.part(`drum`,ux,[0,.36,0],[4.05,.74,4.05]),e.part(`drum`,dx,[0,-.04,0],[3.98,.15,3.98]),e.part(`drum`,X,[0,.765,0],[4.16,.109,4.16],J,.48),e.part(`drum`,X,[0,.023,0],[4.1,.094,4.1],J,.47),e.part(`drum`,dx,[0,2.28,0],[.66,.415,.66]),e.part(`cone`,fx,[0,2.84,0],[.78,.81,.78]),e.bar(px,[0,3,0],[0,3.74,0],.065),e.dot(Z,[0,3.39,0],.155,6);for(let t of[0,Math.PI/2])e.part(`star`,X,[0,3.91,0],[.61,.61,.55],[0,t,0],2.45);e.spill([0,2.94,0],0xff8542,1.99);for(let t=0;t<20;t++){let n=q*t/20;e.part(yx,t%2?Q:t%4?fx:dx,[0,1.51,0],[4.15,1.46,4.15],[0,n,0]),e.bar(px,mx(4.15,.781,n),mx(.59,2.25,n),.036,.47),e.local(J,[0,n+q/40,0],()=>{let r=hx[t%5];e.part(`soft`,t%2?dx:fx,[0,.387,4.012],[1.19,.62,.161]),e.part(`bead`,t%2?dx:fx,[0,.11,4.009],[.603,.33,.084]),e.part(`star`,Z,[0,.394,4.119],[.226,.226,.382],J,1.75);for(let t of[-1,1])e.dot(r,[t*.444,.38,4.135],.088,6,n*3);for(let t=-2;t<=2;t++)e.dot(t%2?Z:r,[.234*t,-.185+.042*t*t,4.07],.077,6.2,n*3+t*.32+1);for(let t=0;t<4;t++)e.dot(Q,[(t-1.5)*.309,.782,4.14],.071,5,n*3+t*.23);e.bar(px,[0,-.14,.48],[0,-.14,3.78],.055),t%2==0&&e.spill([0,-.55,2.94],r,1.74)})}for(let t=0;t<10;t++){e.joint=13+t;let n=hx[t%5];for(let r of[-1,1]){e.dot(px,[0,0,.46*r],.113),e.bar(Q,[0,0,.46*r],[0,-4.66,.46*r],.027,.32),e.bar(X,[0,-4.66+.82,.46*r],[.41,-4.66,.46*r],.029,.28);for(let i=1;i<=4;i++)e.dot(n,[0,-i*.914,.46*r],.057,4.5,i*1.18+t*.62)}e.local([0,-4.66,0],J,()=>{e.part(`round`,n,J,[1.1,.229,1.13]),e.part(`soft`,n,[-.479,.371,0],[.205,.872,1.09],[0,0,.09]),e.part(`star`,Q,[-.625,.421,0],[.247,.247,.38],[0,-Math.PI/2,0],2.2),e.bar(X,[.416,.35,-.46],[.416,.35,.46],.04,.7);for(let r of[-1,1]){e.bar(n,[-.411,.32,r*.459],[.416,.35,r*.459],.072,.72);for(let n=-1;n<=1;n++)e.dot(Z,[n*.36,0,.56*r],.078,5,t+n+2)}e.spill([0,-.27,0],n,1.87,`downlight`),x3(e,[.043,.118,0],Math.PI/2,t)})}e.zone=e.joint=0}var xx=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Sx(e,t){let n=e<0?e+rv.length:e,r=e=>e<=0?0:e>=19?e-9.5:e*(e/19)**2*(1-e/38),i=xx((n-66)/19)-xx((n-139)/19),a=q*2*(r(n-66)-r(n-139))/73,o=xx((n-60)/17)*xx((161-n)/15),s=t??Math.sqrt(116-7.8*(rv.point(n-5).y+2*rv.point(n).y+rv.point(n+5).y)*.25),c=i*q*2/73*s,l=xx((n-46)/42)*xx((171-n)/30);return{angle:a,power:o,tilt:Cx(c),engagement:i,follow:l}}function Cx(e){let t=0;for(let n=0;n<7;n++)t=Math.atan(e*e*(vx+_x*Math.sin(t))/19);return t}function wx(e,t,n,r,i=!1){let a=2*c.turns,o=i?1/37:(a-.5)/(r-n),s=.5/o,l=i?e-n:Math.min(e-n,r-e),u=Math.max(0,Math.min(1,1+l/s)),d=xx(u);return{angle:q*(l>=0?.25+(e-n)*o:e<n?.5*u**3*(1-.5*u):a-.5*u**3*(1-.5*u)),power:xx((l+s+7)/15),tilt:Cx(q*o*t*d),engagement:d,follow:0}}function Tx(e,{angle:t,power:n,tilt:r,engagement:i}){let a=e.joints[12],o=.104*i;a.makeRotationFromEuler(new ti(o*Math.cos(t),0,o*Math.sin(t))).multiply(iy(J,[0,t,0])).setPosition(cx,5.92+n*1.21,lx);let s=new W;for(let n=0;n<10;n++){let o=q*n/10;s.set(...mx(vx,0,o)).applyMatrix4(a);let c=r*(1+.061*Math.sin(o+2*t)),l=-.074*i-.058*Math.sin(o+t)*i;e.joints[13+n].makeRotationFromEuler(new ti(-c,o+t,l,`YXZ`)).setPosition(s)}}var Ex=0xff3852,e5=27560,t5=1642048,n5=[q/4,0,0],r5=5.12,i5=3.42,a5=4.05,o5=10,s5=48,c5=49;function l5(e){return new dd(new xl(e.map(([e,t])=>new U(e,t))))}var u5=l5([[0,0],[.73,.57],[1.49,.65],[2.17,.32],[2.63,-.24],[1.93,.06],[1.67,.02],[1.56,.24],[1.48,.02],[1.05,.12],[.86,.34],[.81,.12],[.42,.17]]),d5=l5([[-10.5,0],[10.5,0],[10.5,8],[8.9,9.6],[-8.9,9.6],[-10.5,8]]),f5=Array.from({length:8},(e,t)=>{let n=-2.68+t*.67,r=e=>Math.sqrt(2.72**2-e*e),i=n+.46+.024*t;return l5([[-r(n),n],[r(n),n],[r(i),i],[-r(i),i]])}),p5=[Y,Ex,0xff5244,0xff7733,0xff9e23,X,Z,Q],m5=[Ev,ty,Z,Y];function h5(e){e.part(`soft`,t5,[0,4.05,-1.74],[20.78,8.08,.51]),e.part(`soft`,t5,[0,8.72,-1.74],[17.82,1.65,.51]),e.part(d5,5775509,[0,0,-1.46],[1,1,1],J,.25);for(let t=0;t<8;t++)e.part(f5[t],p5[t],[0,5.61,-1.23],[1,1,1],J,.84),e.part(`box`,[1392828,1463501,e5,1416641,0xee3588,0xce226f,0x9e236e,8594042][t],[0,.62+t*.82,-1.395],[20.84,.823,.034],J,.32);for(let t=0;t<4;t++)e.part(`soft`,t%2?Y:Ev,[0,2.85-.35*t,-1.19],[4.35-t*.69,.086,.068],J,1.53);for(let t of[-1,1]){let n=6.9*t;e.bar(t5,[8.92*t,.69,-1.28],[8.17*t,4.32,-1.28],.235),e.bar(t5,[8.17*t,4.32,-1.28],[n,7.15,-1.28],.192);for(let t of[-.88,-.21,.51,1.03,2.47,3.22,3.84])e.part(u5,t5,[n,7.14,-1.255],[1,1,1],[0,0,t]);for(let[n,r]of[[3.2,7.77],[5.1,8.38],[5.49,4.88],[9.38,5.37]])e.part(`spark`,Q,[n*t,r,-1.13],[.23,.31,.21],J,2.2);for(let[n,r,i,a]of[[10.46,4.4,7.18,0],[9.66,8.8,2.32,t*q/8]])e.local([t*n,r,-1.23],[0,0,a],()=>{e.part(`soft`,Ex,J,[.56,i,.46]);for(let t=0;t<Math.round(i*3);t++)e.dot(m5[Math.floor(t/3)%4],[0,t/3-i*.5+.17,.244],.116,6,t*.29)})}for(let t=0;t<55;t++){let n=(t-27)*.326;e.dot(t%2?Y:Z,[n,9.51,-1.28],.093,6,t*q/55),e.dot(t%2?Ev:Q,[n,.52,3.73],.093,6,t*q/55)}}var g5={M:[[0,0],[0,1],[.46,.39],[.92,1],[.92,0]],I:[[0,1],[.63,1],null,[.315,1],[.315,0],null,[0,0],[.63,0]],A:[[0,0],[.43,1],[.86,0],null,[.16,.37],[.7,.37]],S:[[.82,1],[.14,1],[0,.84],[.08,.58],[.72,.44],[.8,.16],[.67,0],[0,0]],U:[[0,1],[0,.16],[.16,0],[.65,0],[.82,.16],[.82,1]],R:[[0,0],[0,1],[.6,1],[.78,.82],[.78,.63],[.59,.48],[0,.48],null,[.37,.48],[.85,0]],F:[[0,0],[0,1],[.8,1],null,[0,.49],[.63,.49]]};function _5(e){e.local([0,10.68,-1.35],[-.24,0,0],()=>{e.part(`soft`,Y,J,[16.25,2.14,.43],J,.59),e.part(`soft`,t5,[0,0,.16],[16,1.91,.32]);let t=[`M`,`I`,`A`,`M`,`I`,`S`,`U`,`R`,`F`],n=-6.78;t.forEach((t,r)=>{let i;for(let a of g5[t]){if(!a){i=void 0;continue}let t=[n+1.3*a[0]+.2*a[1],1.31*(a[1]-.5),.39];i&&e.bar(r<5?Z:Ev,i,t,.096,2.65),i=t}let a=Math.max(...g5[t].map(e=>e?.[0]??0));n+=1.3*a+(r===4?1.04:.41)});for(let t of[-1,1])e.part(`star`,Z,[7.55*t,0,.39],[.39,.39,.36],J,2)})}function v5(e){e.part(`soft`,$,[0,.36,0],[21.7,.72,7.35]),e.part(`soft`,e5,[0,.755,0],[21.55,.12,7.26]),e.part(`soft`,Ex,[0,.38,3.63],[21.44,.61,.17],J,.22);for(let t=0;t<3;t++)e.part(`soft`,t%2?X:e5,[0,.12+t*.24,4.71-t*.42],[3.7,.24,.53]);for(let t of[-1,1]){for(let n=0;n<6;n++){let r=t*(1.9+n*1.72);e.bar(X,[r,.77,3.46],[r,1.66,3.46],.046),e.dot(Z,[r,1.7,3.46],.112,4.5,n*.72)}for(let n of[1.21,1.62])e.bar(Q,[t*1.9,n,3.46],[t*10.53,n,3.46],.043);e.part(`drum`,$,[t*a5,r5,-.78],[.85,.71,.85],n5),e.part(`drum`,X,[t*a5,r5,-.38],[.64,.21,.64],n5),e.spill([t*6,2.1,-.29],Y,2.3)}}function y5(e){e.part(`soft`,$,[0,-1.71,0],[.59,i5,.49]),e.part(`drum`,Y,J,[.46,.63,.46],n5),e.part(`star`,Z,[0,0,.34],[.32,.32,.27],J,1.9),e.part(`drum`,X,[0,-3.42,.44],[.36,1.12,.36],n5);for(let t=0;t<9;t++)for(let n of[-1,1])e.dot(t%2?Y:Q,[n*.149,-.6-t*.29,.267],.093,6,t*q/9)}function b5(e){e.part(`soft`,$,J,[13.51,.5,1.62]),e.part(`soft`,Y,[0,-.072,.82],[13.49,.37,.14],J,.28),e.part(`soft`,e5,[0,.72,-.68],[13.51,1.77,.34]);for(let t=0;t<12;t++){let n=(t-5.5)*1.108,r=[Y,Ex,X,ty,Ev,ey][t%6];e.part(`round`,r,[n,.98,-.43],[1.06,1.31,.37]),e.part(`round`,r,[n,.266,.108],[1.05,.24,1.06]),x3(e,[n,.39,.117],0,t);for(let t of[-1,1])e.bar($,[n+t*.363,1.23,-.24],[n+t*.363,.72,.62],.074);e.bar(X,[n-.39,.72,.62],[n+.39,.72,.62],.075,.37);for(let i=-1;i<=1;i++)e.dot(i?r:Q,[n+i*.34,-.078,.911],.105,7,(3*t+1+i)*q/36);e.spill([n,1.29,.84],0xffce8a,.42),e.dot(Z,[n,1.62,-.42],.094,5,t*q/12),t%2==0&&e.spill([n,-.39,0],r,1.62,`downlight`)}}function x5(e,t,n){e.zone=13,e.local([t,0,n],J,()=>{v5(e),h5(e),_5(e)}),e.joint=s5,y5(e),e.joint=c5,y5(e),e.joint=o5,b5(e),e.zone=e.joint=0}function S5(e,t,n,r){let i=Math.min(r,1-r)*2,a=1.5*q*H.smoothstep(i,0,1);for(let r of[-1,1])e.joints[r<0?s5:c5].makeRotationZ(a).setPosition(t+r*a5,r5,n+.02);e.joints[o5].makeTranslation(t+i5*Math.sin(a),r5-i5*Math.cos(a),n+1.56)}var C5=5.83,w5=50,T5=51,E5=7358441,e7=33702,t7=0xff9441,n7=0xec2151,r7=[Y,X,ty,E5,0xff5123,Ev,0xff50b5,4623103],i7=r7.length,a7=[q/4,0,0],o7=(e,t,n)=>[e*Math.sin(t),-e*Math.cos(t),n];function s7(e){e.part(`soft`,$,[0,.18,0],[16.65,.36,8.1]),e.part(`soft`,4735352,[0,.383,0],[16.44,.086,7.94]),e.part(`soft`,e7,[0,.25,3.99],[16.48,.26,.19],J,.24);for(let t of[-1,1]){for(let n of[-1,1]){let r=t*4.72,i=n*3.81,a=(e,a=0)=>[r*(1-e)+t*a,.95+(s-.95)*e,i*(1-e)+n*2.26*e];e.part(`soft`,n7,[r,.658,i],[1.33,.5,1.26]),e.part(`soft`,X,[r,.95,i],[1.16,.14,1.09]),e.bar(e7,a(0),a(1),.25),e.bar(t7,a(0,.53),a(1,.53),.08,.36);for(let t=0;t<18;t++)if(e.bar(e7,a(t/18),a((t+.72)/18,.53),.06),n>0){let n=a(t/18);n[2]+=.249,e.dot(t%2?Z:Ev,n,.106,5,t*q/18)}}e.bar(t7,[t*4.72,.535,-3.81],[t*4.72,.535,3.81],.085);for(let n=0;n<6;n++){let r=t*(1.8+n*1.23);e.bar(t7,[r,.4,3.73],[r,1.23,3.73],.05),e.dot(n%2?Y:Z,[r,1.28,3.73],.109,5,n*q/6)}for(let n of[.83,1.21])e.bar(X,[t*1.8,n,3.73],[t*7.95,n,3.73],.039);e.spill([t*4.74,1.24,2.64],Ev,1.78)}e.bar(t7,[0,s,-2.5],[0,s,2.5],.36),e.part(`drum`,n7,[0,s,2.28],[1.16,.49,1.16],a7),e.part(`drum`,$,[0,s,2.56],[.94,.12,.94],a7),e.part(`star`,Z,[0,s,2.69],[.787,.787,.59],J,2.32);for(let t=0;t<20;t++){let n=t*q/20;e.dot(t%2?Z:Q,[1.045*Math.sin(n),s+1.045*Math.cos(n),2.57],.093,6,n)}}function c7(e){e.part(`drum`,e7,[0,0,-1.63],[1.28,.76,1.28],a7);let t=i7*6;for(let n=0;n<t;n++){let r=n*q/t,i=(n+1)*q/t,a=r7[Math.floor(n/6)];for(let t of[C5,5.24])e.bar(t===C5?n7:e7,o7(t,r,-1.53),o7(t,i,-1.53),.118),e.dot(t===C5?a:Q,o7(t,r,-1.397),.118,6,r);e.bar(t7,o7(C5-n%2*.59,r,-1.53),o7(C5-.59*(1-n%2),i,-1.53),.057,.21)}for(let t=0;t<i7;t++){let n=t*q/i7,r=r7[t];e.bar(E5,o7(.66,n,-1.54),o7(C5,n,-1.54),.17),e.bar(X,o7(1.21,n+.34,-1.75),o7(C5,n,-1.75),.076),e.bar(e7,o7(1.21,n-.34,-1.75),o7(C5,n,-1.75),.076);for(let t=0;t<11;t++)e.dot(t%3?r:Z,o7(1.32+.335*t,n,-1.36),.115,6,t*q/11);e.bar(t7,o7(C5,n,-1.83),o7(C5,n,-.55),.22)}}function l7(e,t){let n=r7[t];e.part(`drum`,$,[0,0,-.7],[.62,.26,.62],a7),e.part(`round`,n,[0,-.74,0],[2.39,.68,1.53]),e.part(`round`,$,[0,-.42,.04],[2.12,.22,1.22]),e.part(`round`,n,[0,.064,-.49],[2.22,1.51,.42]),e.part(`soft`,X,[0,-.54,.756],[2.18,.094,.092],J,.51);for(let r of[-1,1])x3(e,[r*.459,-.32,.135],-.09*r,2*t+ +(r>0)),e.part(`soft`,n,[r*1.087,-.26,.065],[.231,.774,1.29]),e.bar(X,[r*.998,-.15,.662],[r*1.09,.02,-.13],.074),e.bar(e7,[r*1.08,-.33,-.23],[r*1.11,.78,-.23],.095),e.bar(e7,[r*1.11,.78,-.23],[r*.72,1.22,-.23],.095),e.dot(Z,[r*1.11,.78,-.135],.113,5,t*.67),e.dot(Q,[r*1.107,-.15,.71],.094,5,t*.67);e.bar(Q,[-1.06,.045,.688],[1.06,.045,.688],.061,.4),e.part(`soft`,n,[0,1.22,-.23],[1.66,.17,.61]),e.part(`star`,Z,[0,-.807,.78],[.208,.208,.22],J,1.54);for(let t=-3;t<=3;t++)t&&e.dot(t%2?Q:n,[t*.302,-.807,.78],.097,6,(t+3)*q/7),e.dot(t%2?n:Z,[t*.222,1.222,.092],.078,5,(t+3)*q/7);e.spill([0,-1.25,0],n,1.34),e.spill([0,.51,.94],0xffce94,.57)}function u7(e,t,n){e.zone=14,e.local([t,0,n],J,()=>s7(e)),e.joint=w5,c7(e);for(let t=0;t<i7;t++)e.joint=T5+t,l7(e,t);e.zone=e.joint=0}function d7(e,t=!1){let n=e=>e<0?0:e<.2?25*e*e*e*(1-2.5*e):e-.1;return t?n(e)/.8%1:(n(e)-n(e-.8))/.8}function f7(e,t,n,r,i=!1){let a=d7(r,i),o=q*a;e.joints[w5].makeRotationZ(o).setPosition(t,s,n);for(let r=0;r<i7;r++){let i=o+r*q/i7,c=a-(.045+.073*((r*3+3)%i7)),l=Math.PI*(H.smoothstep(c,0,.17)+H.smoothstep(c,.24,.42)),u=.35*Math.sin(i*3+r)*Math.sin(Math.PI*a)**2;e.joints[T5+r].makeRotationZ((r%2?l:-l)+u).setPosition(t+C5*Math.sin(i),s-C5*Math.cos(i),n)}}var p7=10.05,m7=0xc02658,h7=3428525,g7=0xf29a38,_7=[Ev,5701547,Z,0xff7d49,Y,0xbc70ff],v7=[q/4,0,0];function y7(e){e.part(`soft`,$,[0,.12,0],[19.6,.24,12.2]),e.part(`soft`,5587050,[0,.25,0],[19.45,.1,12.06]),e.part(`drum`,3680336,[0,.3,0],[3.72,.035,3.72]),e.ring(g7,[0,.325,0],3.67,.033,.33,40),e.part(`star`,m7,[0,.33,0],[3.08,3.08,.045],[-q/4,0,0]);for(let t of[-1,1]){for(let n=-4;n<=4;n++){if(!n&&t===1)continue;let r=n*2.25,i=5.5*t;if(e.bar(g7,[r,.28,i],[r,1.04,i],.056),e.dot(Z,[r,1.09,i],.107,5,(n+4)*q/9),n<4&&(n!==-1||t===-1))for(let t of[.61,.98])e.bar(g7,[r,t,i],[r+2.25,t,i],.034,.23)}for(let n of[.61,.98])e.bar(g7,[9*t,n,-5.5],[9*t,n,5.5],.04);for(let n of[-2.75,0,2.75])e.bar(g7,[9*t,.28,n],[9*t,.99,n],.054);let n=t*4.21;for(let r of[-1,1]){let i=r*5.52;e.part(`soft`,$,[i,.55,n],[1.67,.49,1.53]),e.part(`soft`,g7,[i,.81,n],[1.41,.18,1.31]);let a=Math.hypot(i,9.33);e.local([i,.72,n],[0,0,Math.atan2(i,9.33)],()=>{e.part(`soft`,h7,[0,a/2,0],[.57,a,.57]),e.bar(Tv,[r*.66,0,0],[r*.66,a-.71,0],.092);for(let t=0;t<12;t++){let n=.24+t*.84;e.bar(h7,[r*.23,n,0],[r*.66,n+.37,0],.059),e.bar(h7,[r*.66,n+.37,0],[r*.23,n+.84,0],.059)}for(let t of[.97,a-.92])e.part(`soft`,m7,[r*.19,t,0],[1.13,.52,.66]);for(let n=0;n<24;n++){let r=n*q/24;e.dot(_7[Math.floor(n/4)],[0,1.39+n*.372,.314],.114,t>0?6:4,r)}}),e.spill([i,1,n+t*.84],0xff974b,1.44)}e.part(`drum`,g7,[0,p7,n],[.98,1.04,.98],v7),e.part(`drum`,m7,[0,p7,n+.54],[.86,.13,.86],v7),e.part(`star`,Z,[0,p7,n+.65],[.56,.56,.6],J,2.1);for(let t=0;t<12;t++){let r=t*q/12;e.dot(Q,[.746*Math.sin(r),p7+.746*Math.cos(r),n+.63],.087,5,r)}}e.part(`pole`,$,[0,p7,0],[.29,8.44,.29],v7)}function b7(e){e.part(`drum`,m7,J,[.87,1.61,.87],v7),e.part(`soft`,m7,[0,-3.07,0],[.94,5.76,.85]);for(let t of[-1,1]){e.bar(g7,[t*.46,-.5,0],[t*.46,-5.65,0],.091,.34),e.part(`drum`,X,[0,0,t*.82],[.64,.12,.64],v7);for(let n=0;n<18;n++){let r=_7[Math.floor(n/3)];e.dot(r,[t*.287,-.85-n*.27,.44],.096,8,n*q/18),e.dot(r,[t*.49,-.85-n*.27,.17],.086,6,n*q/18)}}e.part(`drum`,g7,[0,-5.69,0],[.72,.22,.72]),e.part(`taper`,m7,[0,-6.04,0],[.94,.61,.94])}function x7(e){e.part(`drum`,$,[0,1.61,0],[.88,.35,.88]),e.part(`drum`,g7,[0,1.37,0],[.81,.14,.81]),e.ring(g7,[0,-.21,0],2.45,.133,.3,24),e.ring(m7,[0,.42,0],2.23,.138,0,24);for(let t=0;t<12;t++){let n=t*q/12,r=t%4<2?Y:Ev;e.local(J,[0,n,0],()=>{if(t%2==0){e.bar(m7,[0,1.59,.55],[0,-.22,2.45],.175);for(let t=0;t<5;t++)e.dot(r,[0,1.53-t*.204,.88+t*.217],.094,7,n+t*.22);e.spill([0,-.61,2.45],r,1.48,`downlight`)}e.part(`round`,r,[0,-.12,2.66],[1.19,.42,.97]),e.part(`round`,r,[0,.42,2.27],[1.13,1.21,.28],[.07,0,0]),e.part(`soft`,$,[0,.087,2.72],[.94,.14,.77]),x3(e,[0,.15,2.74],0,t);for(let t of[-1,1])e.bar(g7,[t*.411,.62,2.36],[t*.411,.44,3.097],.052);e.bar(X,[-.411,.44,3.097],[.411,.44,3.097],.05,.42);for(let t=-2;t<=2;t++){let i=n+(t+2)*q/60;e.dot(t%2?Q:r,[t*.218,-.12,3.145],.088,7,i)}e.dot(Z,[0,-.338,2.79],.119,5,n)})}}function S7(e){e.zone=10,e.joint=28,y7(e),e.joint=29,b7(e),e.joint=30,x7(e),e.zone=e.joint=0}function C7(e,t,n,r,i=!1){let a=i?r:Math.min(1,Math.max(0,r)),o=Math.min(1,(i?a:Math.min(a,1-a))/.34),s=1.64*o*o*(3-2*o)*Math.cos(2*q*a),c=i?2*q*(a<.2?2.5*a*a:a-.1):2*(q*a-Math.sin(q*a));e.joints[28].makeTranslation(t,0,n),e.joints[29].makeRotationZ(s).setPosition(t,p7,n),e.joints[30].makeRotationY(c).setPosition(0,-8.05,0).premultiply(e.joints[29])}var w7=5.92,T7=.57,E7=0xffae42,e9=0xe62357,t9=106423,n9=[Y,t9,X,ey,0xff552e,Ev,wv,3502847,ty,e9],r9=(e,t,n)=>[e*Math.sin(n),t,e*Math.cos(n)],i9=e=>1.4-T7*Math.cos(3*e);function a9(e){let t=new ld(e.map(([e,t])=>new U(e,t)),120),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getY(e);n.setY(e,t===0?0:t+i9(Math.atan2(n.getX(e),n.getZ(e))))}return t.computeVertexNormals(),t}var o9=a9([[8.45,0],[8.45,-.22]]),s9=a9([[8.45,-.22],[8.61,-.17],[8.61,-.05],[8.49,.015],[8.24,.015]]),c9=a9([[8.24,.01],[3.66,.01]]),l9=a9([[8.03,.024],[7.78,.024]]),u9=a9([[6.01,.025],[5.83,.025]]);function d9(e){e.part(`disc`,$,[0,.14,0],[9.27,.28,9.27]),e.part(`disc`,E7,[0,.28,0],[9.11,.06,9.11],J,.29);for(let[t,n]of[[o9,e9],[s9,E7],[c9,5653619],[l9,t9],[u9,E7]])e.part(t,n,J,[1,1,1]);for(let t=0;t<90;t++){let n=q*t/90;if(e.dot(t%3?Z:Ev,r9(8.61,i9(n)-.074,n),.098,6,n),t%3==0){let r=n+q/30;e.bar(E7,r9(8.92,.29,n),r9(8.92,1.28,n),.051),e.dot(t%2?wv:Q,r9(8.92,1.31,n),.127,5,n),t!==0&&t!==87&&e.bar(E7,r9(8.92,1.17,n),r9(8.92,1.17,r),.046,.24)}}e.part(`soft`,t9,[0,.45,8.73],[2.5,.32,.93]),e.part(`soft`,E7,[0,.66,8.53],[2.43,.16,.58])}var f9=[[[-.51,.55],[-.29,-.55],[0,.04],[.29,-.55],[.51,.55]],[[-.44,-.55],[0,.55],[.44,-.55],null,[.296,-.19],[-.296,-.19]],[[-.34,.55],[-.34,-.55],[.37,-.55]],[[-.44,.55],[.44,.55],null,[0,.55],[0,-.55]],[[-.39,.55],[.39,.55],[-.39,-.55],[.39,-.55]],[[.36,.55],[-.36,.55],[-.36,-.55],[.36,-.55],null,[-.36,0],[.25,0]],[[-.36,-.55],[-.36,.55],[.22,.55],[.39,.39],[.39,.14],[.22,0],[-.36,0],null,[0,0],[.42,-.55]]];function p9(e){e.local([0,6.8,-6.23],[-.29,0,0],()=>{e.part(`soft`,E7,J,[11.45,2.08,.41],J,.37),e.part(`soft`,$,[0,0,.16],[11.18,1.88,.26]);for(let t of[-1,1]){e.part(`star`,X,[t*4.99,0,.36],[.48,.48,.52],J,2);for(let n=-12;n<=12;n++){let r=n*.44;e.dot(n%2?Y:Z,[r,t*.908,.29],.09,6,Math.PI-Math.atan(r/6.23))}}f9.forEach((t,n)=>{let r;for(let i of t){if(!i){r=void 0;continue}let t=[(n-3)*1.265+i[0],i[1],.36];r&&e.bar(Q,r,t,.091,2.5),r=t}})})}var m9=new xc(6.42,9.28,.94,4,1,!0,0,q/36);function h9(e){for(let t=9;t<27;t++){let n=(t+.5)*q/36,r=t%2?e9:t9;e.part(m9,t%2?e9:Q,[0,5.58,0],[1,1,1],[0,t*q/36,0],.18),e.local(J,[0,n,0],()=>{e.part(`soft`,r,[0,4.94,9.18],[1.61,.39,.17]),e.part(`bead`,r,[0,4.8,9.17],[.802,.41,.089]),e.part(`soft`,r,[0,5.87,6.44],[1.14,.39,.15]),e.part(`bead`,r,[0,5.66,6.44],[.565,.305,.094]),e.part(`star`,Z,[0,5.77,6.32],[.237,.237,.38],[0,Math.PI,0],1.4);for(let r of[-1,1])e.dot(t%2?Z:Ev,[.38*r,5.66,6.34],.093,6,n-.059*r)})}for(let t=0;t<=6;t++){let n=q*(.25+t/12);e.bar(E7,r9(8.89,.27,n),r9(8.89,5.19,n),.113,.26),e.bar(E7,r9(8.89,4.29,n),r9(6.44,5.85,n),.065),e.spill(r9(6.68,4.8,n),t%2?wv:Ev,2.3,`downlight`)}p9(e)}function g9(e){e.part(`drum`,t9,[0,1,0],[3.74,2,3.74]),e.part(`drum`,E7,[0,2.01,0],[3.8,.128,3.8],J,.28),e.part(`taper`,e9,[0,2.61,0],[2.64,1.1,2.64]),e.part(`drum`,$,[0,3.22,0],[1.86,.23,1.86]),e.part(`bead`,X,[0,3.27,0],[1.63,.53,1.63],J,.33),e.bar(E7,[0,3.57,0],[0,4.68,0],.09);for(let t of[0,q/4])e.part(`star`,Z,[0,4.56,0],[.79,.79,.88],[0,t,0],2.2);for(let t=0;t<30;t++){let n=t*q/30;e.dot(t%2?Q:wv,r9(3.59,2.125,n),.103,6,n),t%3==0&&(e.part(`star`,Q,r9(2.177,2.64,n),[.359,.359,.53],[-.734,n,0],1.1),e.spill(r9(3.76,3.06,n),t%2?Z:Y,1.25))}}var _9=new ld([[1.17,.39],[1.36,.61],[1.41,1.42],[1.35,1.52],[1.17,1.52],[1.13,1.4],[1.07,.54]].map(([e,t])=>new U(e,t)),24,.99,q-1.98);function v9(e,t){let n=n9[t];e.part(`drum`,$,[0,.19,0],[.63,.38,.63]),e.part(`drum`,n,[0,.467,0],[1.28,.33,1.28]),e.part(`drum`,E7,[0,.56,0],[1.33,.091,1.33],J,.3),e.part(`drum`,$,[0,.655,0],[1.115,.129,1.115]),e.part(_9,n,J,[1,1,1],J,.17),e.part(`round`,$,[0,1.07,-.736],[1.67,.84,.46]);for(let r of[-1,1])e.bar(n,[1.036*r,.57,.616],[1.08*r,1.44,.68],.136),e.bar(E7,[1.032*r,.74,.546],[.897*r,1.108,.84],.06),x3(e,[.428*r,.7,-.157],-.17*r,t+(r===1?2:0));e.bar(Q,[-.9,1.11,.84],[.9,1.11,.84],.057,.34),e.part(`star`,Q,[0,1.085,-1.411],[.361,.361,.47],[0,Math.PI,0],1.27);for(let t=0;t<10;t++){let r=1.11+(q-2.22)*t/9;e.dot(t%2?Z:n,r9(1.31,1.52,r),.088,6,r)}e.spill([0,.225,0],n,1.72,`downlight`)}function y9(e){e.zone=11,e.joint=31,d9(e),h9(e),e.joint=32,g9(e);for(let t=0;t<n9.length;t++)e.joint=33+t,v9(e,t);e.joint=e.zone=0}function b9(e){return e<=0?0:e>=.2?e-.1:25*e*e*e*(1-2.5*e)}var x9=new vr;function S9(e,t,n,r,i=!1){let a=!i&&(r<=0||r>=1)?0:q*(b9(r)-(i?0:b9(r-.8)))/.8;e.joints[31].makeTranslation(t,0,n),e.joints[32].makeRotationY(a).setPosition(t,0,n);for(let r=0;r<n9.length;r++){let i=q*r/n9.length,o=a+i,s=Math.atan(3*T7*Math.sin(3*o)/w7),c=[-3,2,-4,3,-2][r%5],l=.36*Math.sin(i*3)+c*a+.55*Math.sin(3*o+r);e.joints[33+r].makeRotationY(o).multiply(x9.makeRotationZ(s)).multiply(x9.makeRotationY(l)).setPosition(t+w7*Math.sin(o),i9(o),n+w7*Math.cos(o))}}var C9=0xf32738,w9=35748,T9=0xf39528,E9=9.52,eS=8.96,tS=2.32,nS=.94,rS=(e,t,n)=>[e*Math.sin(n),t,e*Math.cos(n)],iS=new xc(2.12,3.46,eS,5,1,!0,0,q/16),aS=new xc(.16,3.95,1.63,5,1,!0,0,q/16);function oS(e,t=0,n=0){let r=Math.min(1,e/nS),i=Math.max(0,(e-nS)/.06000000000000005),a=rS(3.02+1.34*r+t,E9-eS*r-.22*i*(2-i)+t*.118*(1-i)+n,q*tS*(r-1));return a[0]+=3.2*i,a}function sS(e){let t=[],n=[];for(let[r,i,a,o]of e)for(let e=0;e<=200;e++){let s=t.length/3;t.push(...oS(e/200,r,i),...oS(e/200,a,o)),e&&n.push(s-2,s-1,s,s,s-1,s+1)}let r=new So;return r.setAttribute(`position`,new G(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function cS(e){e.local(oS(0),[0,-q*tS,0],()=>{e.part(`soft`,w9,[-.53,-.15,0],[1.1,.22,1.83]),e.part(`soft`,w9,[-.53,.09,.83],[1.1,.63,.16]),e.bar(X,[-1.05,.44,.83],[0,.55,.83],.065),e.bar(T9,[-1,.34,.83],[-1,1.5300000000000011,.83],.061)}),e.part(sS([[-.92,0,.76,0]]),0xffb958,J,[1,1,1],J,.14),e.part(sS([[.76,0,.76,.37],[.91,.37,.91,-.2],[.91,-.2,-.92,-.2],[-.92,-.2,-.92,0]]),w9,J,[1,1,1],J,.16),e.part(sS([[.76,.37,.73,.46],[.73,.46,.94,.46],[.94,.46,.91,.37],[.91,-.13,.93,-.16],[.93,-.16,.91,-.2]]),X,J,[1,1,1],J,.39),e.part(`soft`,w9,[3.2,.242,4.36],[.07,.2,1.83]),e.part(`soft`,C9,[3.2,.49,5.19],[.085,.65,.16]);for(let t=0;t<=160;t++){let n=t/160;e.dot(t%4==0?Ev:t%4==2?Y:Q,oS(n,.88,.516),.102,6,q*n),t%8==0&&n<.88&&e.bar(T9,oS(n,-.92,-.94),oS(n,.66,-.19),.071)}e.part(`soft`,C9,[2.68,.21,4.36],[1.94,.25,1.86]);for(let t of[3.44,5.28])for(let n of[1.89,3.52])e.bar(T9,[n,.26,t],[n,2.16,t],.061);for(let t=0;t<6;t++){let n=1.83+t*.35,r=t%2?Q:C9;e.part(`box`,r,[n,2.09,4.36],[.351,.14,2.13],[.16,0,0]),e.part(`bead`,r,[n,1.88,5.39],[.177,.17,.065])}e.spill([2.62,1.21,4.35],Z,1.7)}function lS(e){e.part(`disc`,$,[0,.089,0],[5.88,.178,5.88]),e.part(`disc`,5784167,[0,.177,0],[5.74,.069,5.74]),e.part(`drum`,w9,[0,.405,0],[3.52,.4,3.52]),e.part(`drum`,X,[0,.611,0],[3.51,.11,3.51],J,.35),e.part(`drum`,w9,[0,E9,0],[2.19,.27,2.19]),e.part(`drum`,$,[0,10.31,0],[1.47,1.48,1.47]),e.part(`drum`,w9,[0,11.18,0],[3.93,.34,3.93]),e.part(`drum`,T9,[0,11.39,0],[4,.094,4],J,.36);for(let t=0;t<16;t++){let n=q*t/16,r=n+q/32;if(e.part(iS,t%2?Q:C9,[0,E9-eS/2,0],[1,1,1],[0,n,0],.11),e.part(aS,t%2?Q:C9,[0,12.25,0],[1,1,1],[0,n,0],.21),e.bar(X,rS(.16,13.07,n),rS(3.95,11.44,n),.045,.44),e.part(`bead`,t%2?Q:C9,rS(3.85,11.04,r),[.76,.31,.13],[0,r,0]),e.part(`star`,X,rS(3.994,11.11,r),[.211,.211,.34],[0,r,0],1.3),t%2==0){e.bar(T9,rS(2.01,9.54,n),rS(2.01,11.06,n),.073),e.part(`soft`,Z,rS(1.43,10.34,n),[.72,.94,.139],[0,n,0],1.42);for(let t=0;t<3;t++){let n=1+(r/q-.5-t)/tS;if(n<.07||n>.88)continue;let i=2.12+1.34*n,a=E9-eS*n;e.part(`drum`,T9,rS(i,a,r),[.365,.17,.365],[q/4-.15,r,0]),e.part(`bead`,Z,rS(i+.085,a,r),[.247,.247,.061],[-.15,r,0],1.72)}}}for(let t=0;t<48;t++){let n=q*t/48;e.dot(t%3?Z:Ev,rS(4,11.47,n),.103,5.4,2*q+n),e.dot(t%2?Z:Y,rS(5.76,.228,n),.088,4.8,2*q+n)}e.bar(T9,[0,13,0],[0,13.86,0],.055),e.part(`cone`,C9,[.87,13.47,0],[.36,1.79,.085],[0,0,-q/4],.34),e.part(`star`,Z,[.42,13.47,.084],[.176,.176,.19],J,1.65),e.dot(Z,[0,13.87,0],.126,6,2*q)}function uS(e,t){let n=[Ev,Y,ty,9198079][t],r=[Q,0xffae73,Z,0xf4c5fd][t];e.part(`round`,n,[0,.085,0],[1.04,.135,1.42],J,.36),e.spill([0,.52,.63],n,.72),e.bar(Q,[-.48,.205,.66],[.48,.205,.66],.088),e.part(`taper`,n,[0,.39,-.1],[.329,.5,.329],[-.19,0,0],.26),e.dot(r,[0,.92,-.19],.398);for(let i of[-1,1])e.dot($,[i*.15,.978,.177],.054),t!==2&&e.part(`bead`,r,[i*.242,1.247,-.228],[.128,t?.138:.23,.107],[0,0,-i*.24]),e.dot($,[i*.175,.279,.355],.141),e.bar(n,[i*.23,.49,-.08],[i*.469,.784,.069],.097),e.dot(r,[i*.484,.815,.092],.119);e.part(`bead`,t===2?T9:0xff7777,[0,.867,.207],[.106,.067,.081])}function dS(e){e.zone=12,e.joint=43,lS(e),cS(e);for(let t=0;t<4;t++)e.joint=44+t,uS(e,t);e.zone=e.joint=0}function fS(e,t,n,r,i,a=!1){e.joints[43].makeTranslation(t,0,n);for(let o=0;o<4;o++){let s=r-.03-(a?.15:.13)*o,c=(a?s%.6:s)/.55,l=e.joints[44+o];if(c<=0||c>=1){l.makeTranslation(t,-500,n),i?.setComponent(o,-1);continue}let u=c*c*(2-c)+.74*c*c*c*(1-c);i?.setComponent(o,u);let d=new W(...oS(u)),f=new W(...oS(u+1e-4)).sub(d).normalize(),p=d.clone().sub(new W(...oS(u,1))),m=f.clone().cross(p).normalize();l.makeBasis(p.crossVectors(m,f),m,f).setPosition(d.x+t,d.y,d.z+n)}}var pS=`
varying vec3 tint;
varying vec4 glint;
void main(){
  vec2 v=2.*gl_PointCoord-1.;
  float d=length(v);
  if(d>=1.)discard;
  vec2 q=abs(mat2(glint.z,glint.w,-glint.w,glint.z)*v);
  float ray=exp(-min(q.x,q.y)*(24.+52.*d))*pow(1.-d,2.);
  float halo=exp(-5.6*d)*(1.-d);
  float core=exp(-d*d*glint.y);
  vec3 color=tint*(.42*halo+glint.x*ray+core);
  color+=sqrt(tint)*glint.x*(.28*core+.095*ray);
  gl_FragColor=vec4(color,1.);
}`;function mS(e,t){let n=new So,{point:r,flux:i,properties:a,bulb:o}=e.sources,s=[],c=[],l=[],u=[];for(let e=0;e<o.length/2;e++){if(!o[2*e])continue;s.push(...r.slice(e*3,e*3+3));let t=i.slice(e*3,e*3+3),n=Math.max(...t);c.push(...t.map(e=>e/n)),l.push(...a.slice(e*4,e*4+4)),u.push(o[2*e],o[2*e+1])}n.setAttribute(`position`,new G(s,3)),n.setAttribute(`paint`,new G(c,3)),n.setAttribute(`info`,new G(l,4)),n.setAttribute(`bulb`,new G(u,2));let d=new mc(n,new Cd({uniforms:t,transparent:!0,depthWrite:!1,blending:2,vertexShader:f4+`
      attribute vec4 info;
      attribute vec3 paint;
      attribute vec2 bulb;
      uniform mat4 joints[59];
      uniform vec2 size;
      varying vec4 glint;
      varying vec3 tint;
      void main(){
        mat4 joint=joints[int(info.x)];
        vec3 p=(joint*vec4(position,1.)).xyz;
        vec4 eye=viewMatrix*vec4(p,1.);
        float radius=bulb.x*length(joint[0].xyz);
        // Move the disc to the front of the glass, keeping depth testing
        // against cars, branches and buildings between the lens and bulb.
        eye.xyz*=1.-1.17*radius/length(eye.xyz);
        gl_Position=projectionMatrix*eye;
        float flash;
        vec3 rgb=bulbLight(paint,info,bulb,flash);
        float gain=intensity(p,info.yzw);
        float diameter=radius*projectionMatrix[1][1]*size.y/-eye.z;
        float flare=info.w==3.?.92:1.;
        gl_PointSize=max(3.,diameter*(3.1+flash*4.*flare));
        tint=rgb*gain*.145*flare;
        float a=bulb.y*.67-.32;
        glint=vec4(flash*flare*3.,145.,cos(a),sin(a));
      }`,fragmentShader:pS}));return d.frustumCulled=!1,d}var hS=e=>e-Math.floor(e);function gS(e){for(let t=0;t<oy.length;t++){e.joint=5+t,e.local([0,.19,0],J,()=>{e.base.scale(new W(.75,1,1)),_S(e,t)});for(let t of[-1,1])for(let n of[-.71,.71])e.part(`drum`,3154754,[n,.159,t*.66],[.157,.13,.157],[Math.PI/2,0,0]),e.dot(X,[n,.159,t*.747],.086);t<oy.length-1&&e.bar(X,[-.83,.45,0],[-1.7,.45,0],.065),t||(e.bar(X,[.87,.85,0],[1.22,1.21,0],.096),e.dot(Q,[1.27,1.15,0],.22,9))}e.joint=0}function _S(e,t){let n=t%2?37737:0xf21534;e.part(`round`,n,[0,.54,0],[2.5,.56,1.35]),e.part(`soft`,8853558,[-.14,.86,0],[1.78,.13,1.23]),e.part(`round`,n,[-1.09,1.04,0],[.35,1.29,1.42],[0,0,.24]),e.part(`round`,n,[1.06,.83,0],[.31,.91,1.42],[0,0,-.31]);for(let t of[-1,1]){let r=(e,n)=>[e,n,.57*t];e.bar(X,r(-1.47,0),r(1.17,0),.076,1.38);for(let t of[-.85,.79])e.bar(X,r(t,0),r(t*.83,.4),.063,.42);let i=e=>r(1.17+.434*Math.sin(e),.434-.434*Math.cos(e));for(let t=0;t<11;t++)e.bar(X,i(t*.36),i(t*.36+.36),.077,.38);e.dot(Q,i(3.96),.085,4),e.dot(0xffbc45,r(-1.47,0),.093,6),e.part(`round`,n,[0,.756,.65*t],[2.39,.6,.18]);let a=[[-1.25,1.61,t*.69],[-.89,1.24,t*.69],[-.52,1.05,t*.69],[.57,1.05,t*.69],[1.23,1.26,t*.69]];for(let t=1;t<a.length;t++)e.bar(X,a[t-1],a[t],.057,.74);e.part(`star`,X,[0,.746,.764*t],[.24,.24,.26],J,2.4);for(let n of[-.87,-.56,.56,.87])e.dot(Q,[n,.74,.747*t],.044,3)}if(e.bar(X,[-1.25,1.61,-.67],[-1.25,1.61,.67],.091,.63),t===0){e.part(`bead`,567165,[-.21,1.27,0],[.59,.63,.54]),e.dot(Q,[-.22,2.02,0],.68),e.part(`drum`,n,[-.21,1.57,0],[.59,.18,.59],J,.23);for(let t of[-1,1])e.dot(Q,[-.38,2.49,.51*t],.213),e.dot(2102326,[.23,2.087,.442*t],.085),e.dot(Q,[.334,1.34,.51*t],.195);e.part(`bead`,0xffdb97,[.397,1.93,0],[.27,.23,.31]),e.dot(2299442,[.641,1.99,0],.117),e.part(`cone`,n,[-.42,2.89,0],[.51,.89,.51],[0,0,.41],.19),e.dot(Q,[-.61,3.33,0],.16,2)}else for(let[n,r,i,a,o]of[[-.55,1.29,-.18,.85,706715],[.35,1.2,.17,.69,0xff8b21],[-.45,1.92,-.16,.51,0xd22d74],[.48,1.71,.15,.37,2594303]])e.local([n,r,i],[0,.22*n,0],()=>{e.part(`soft`,[o,0xf23b69,0xff8c17,1227755,9390575][(t+Math.round(r*10))%5],J,[a,a,a],J,.35),e.part(`box`,Q,J,[a*1.02,a*1.02,.095],J,.39),e.part(`box`,X,J,[.095,a*1.03,a*1.03],J,.51);for(let t of[-1,1])e.part(`bead`,X,[t*.1,a*.5+.05,0],[.12,.054,.05],[0,0,t*.46],.7)});e.spill([0,-.31,0],0xffad32,1.92),e.spill([.04,.64,.95],0xff5c26,.58),e.spill([.04,.64,-.95],0xff5c26,.58)}var vS=1600,yS=1/11,bS=new ay,xS=Array.from({length:vS},(e,t)=>{fy(bS,iv.position(iv.duration*t/vS),iv);let n=bS.joints[5+oy.length-1];return[-1,1].map(e=>new W(-1.1025,.19,.57*e).applyMatrix4(n))}),SS=56,CS=650,wS=[0xffbe35,0xffed90,0xff7621,0xff3680,0xc449ff,3399679,0xffdc4c].map(e=>new Ei(e));function TS(e,t){e.zone=7;let n=e.sources.flux.length/3;for(let t=0;t<CS;t++)e.spill(J,0,0,t<SS?`glitter`:`dust`);e.zone=0;let r=new So;function i(e,t){let n=new so(new Float32Array(CS*t),t).setUsage(wt);return r.setAttribute(e,n),n}let a=i(`position`,3),o=i(`flux`,3),s=i(`rays`,3),c=new mc(r,new Cd({uniforms:t,transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      attribute vec3 flux,rays;
      uniform vec2 size;
      varying vec3 tint;
      varying vec4 glint;
      void main(){
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
        float scale=size.y*projectionMatrix[1][1]/(2.*gl_Position.w);
        gl_PointSize=max(2.,rays.x*scale);
        glint=vec4(rays.y,rays.y>.01?92.:14.,cos(rays.z),sin(rays.z));
        tint=flux;
      }
    `,fragmentShader:pS}));c.frustumCulled=!1;let l=23,u=()=>(l=l*16807%0x7fffffff)/0x7fffffff,d=Array.from({length:CS},(e,t)=>({phase:t<SS?(t+.3)/SS:u(),spin:u()*q,cloud:u()**2,side:u()<.5?0:1,rate:1+Math.floor(5*u()),size:u(),hue:u()})),f=new W,p=new Ei,m=Array.from({length:81},()=>[new W,new W]);return{mesh:c,update:function(e,t,r,i){let c=t.getAttribute(`point`),l=t.getAttribute(`flux`);if(!r)l.array.fill(0,n*3,(n+CS)*3),l.needsUpdate=!0;else{if(i)for(let e=0;e<m.length;e++){fy(bS,i.d-e*.22,i);let t=bS.joints[5+oy.length-1];m[e].forEach((e,n)=>e.set(-1.1025,.19,n?.57:-.57).applyMatrix4(t))}for(let t=0;t<CS;t++){let r=d[t],u=hS(e/yS+r.phase),h=i?u*80:hS(e-u*yS)*vS,g=Math.floor(h),_=i?m:xS;f.lerpVectors(_[g][r.side],_[(g+1)%_.length][r.side],h-g);let v=u*11+q*e*3+r.side*Math.PI,y=Math.sqrt(u)*(.18+r.cloud*1.34),b=.55*Math.sin(Math.PI*u);f.x+=y*Math.cos(r.spin),f.z+=y*Math.sin(r.spin)+b*Math.cos(v),f.y+=y*Math.sin(r.spin*3)+b*Math.sin(v)+u*(1.72-2.16*u),f.y=Math.max(.05,f.y);let x=(.5+.5*Math.cos(r.spin+u*q*r.rate))**6,S=Math.min(1,u*17)*(1-u*u)**2,C=Math.min(5.99,u*5.6+r.hue*1.19);p.copy(wS[Math.floor(C)]).lerp(wS[Math.floor(C)+1],C%1);let w=t<SS,T=S*(w?1.74+5*x:.64+4.2*x);a.setXYZ(t,f.x,f.y,f.z),o.setXYZ(t,p.r*T,p.g*T,p.b*T),s.setXYZ(t,w?.31+r.size*.23+x*.86:.105+.205*r.size,w?.3+x*2.7:0,r.spin+u*1.2);let E=T*(w?.27:.011);c.setXYZ(n+t,f.x,f.y,f.z),l.setXYZ(n+t,p.r*E,p.g*E,p.b*E)}for(let e of[c,l])e.clearUpdateRanges(),e.addUpdateRange(n*3,CS*3),e.needsUpdate=!0;for(let e of[a,o,s])e.needsUpdate=!0}}}}var ES=e=>26+e*10,eC=(e,t)=>12+2*e+ +(t>0),tC=3479851,nC=7484714,rC=0xffbd56,iC=[-1,1];function aC(e){e.zone=7;for(let t=0;t<3;t++){let n=[0xb65a2d,0xdd8742,0xb94f27][t],r=[40329,0xcc1940,553307][t],i=ES(t);e.joint=i,e.part(`ball`,n,J,[.77,.41,.384]),e.part(`bead`,0xffd79c,[.05,-.14,0],[.59,.31,.34]),e.part(`bead`,Q,[-.715,.21,0],[.238,.128,.132],[0,0,-.49]),e.part(`bead`,n,[.51,.28,0],[.328,.53,.328],[0,0,-.49]),e.part(`bead`,Q,[.714,.19,0],[.176,.38,.252],[0,0,-.39]),e.part(`drum`,r,[.611,.444,0],[.36,.189,.358],[0,0,-.49]),e.dot(X,[.936,.254,0],.143,.49),e.dot(0xffda72,[.963,.21,.09],.068,3.4),e.spill([.84,.27,.47],0xffb45d,.76),e.part(`drum`,nC,[-.04,0,0],[.426,.177,.397],[0,0,Math.PI/2]);for(let t of iC){e.dot(X,[-.04,.03,t*.402],.101,.37),e.dot(Q,[-.04,.03,t*.48],.048,3);for(let n=0;n<3;n++)e.dot(0xffdaab,[-.53+n*.144,.14+n%2*.09,t*(.247+.023*n)],.058)}e.joint=i+1,e.part(`ball`,n,J,[.459,.448,.441]),e.part(`bead`,0xffdfb5,[.339,-.118,0],[.31,.244,.326]),e.dot(t===2?0xff132b:tC,[.584,-.054,0],t===2?.191:.154,t===2?5:0),e.dot(Q,[.682,.011,.086],.043,2);for(let t of iC){e.dot(tC,[.196,.057,.38*t],.099),e.dot(Q,[.22,.098,.451*t],.034,1.3),e.part(`bead`,n,[-.192,.22,.439*t],[.16,.133,.306],[t*-.55,-t*.42,0]),e.part(`bead`,0xff9a83,[-.112,.234,.49*t],[.091,.092,.19],[t*-.55,-t*.42,0]);let r=[-.12,.29,t*.227],i=[-.288,.618,t*.344],a=[-.563,.782,t*.463];e.bar(nC,r,i,.088,.12),e.bar(nC,i,a,.078,.12);for(let[n,r]of[[i,[-.212,.944,t*.4]],[a,[-.544,1.08,t*.51]],[a,[-.863,.948,t*.543]]])e.bar(0xd78940,n,r,.065,.23),e.dot(rC,r,.069,2.15)}for(let t=0;t<4;t++)e.joint=i+2+2*t,e.part(`bead`,n,[0,-.14,0],[.147,.263,.135]),e.joint++,e.bar(nC,J,[0,-.32,0],.098,.075),e.part(`pole`,Q,[0,-.216,0],[.108,.122,.108]),e.part(`soft`,tC,[.031,-.368,0],[.257,.186,.205]);for(let n of iC){e.joint=eC(t,n),e.bar(0xffb52c,J,[1,0,0],.03,1.68);for(let t=1;t<9;t++)e.part(`bead`,Q,[t/9,0,0],[.017,.044,.044],J,4)}}}var oC=H.smoothstep,sC=new W(1,0,0),cC=new W,lC=new Sn,uC=new W;function dC(e,t,n,r){r<.001?e.makeTranslation(0,-100,0):(cC.subVectors(n,t),uC.set(cC.length()*r,1,1),lC.setFromUnitVectors(sC,cC.normalize()),e.compose(t,lC,uC))}function fC(e,t){let n=t.flightX;if(n===null){for(let t=12;t<=55;t++)(t<=17||t>=26)&&e.joints[t].makeTranslation(0,-100,0);return}let r=1-oC(n,-56,-41),i=t.piece.district===`landing`,o=i?oC(n,27,46):oC(n,35,55),s=oC(n,-42,-38)*(1-(i?oC(n,32,33.5):oC(n,32,36))),c=t.frame(t.d+uy),l=iC.map(e=>c.p.clone().addScaledVector(c.t,.53).addScaledVector(c.up,.51).addScaledVector(c.right,e*.28));for(let c=0;c<3;c++){let u=ES(c),d=e.joints[u],f=t.metres*q/7.35-c*1.49,p=uy+3.2+c*2.88,m=t.frame(t.d+p);n>35&&!i&&(m.t.set(1,0,0),m.up.set(0,1,0),m.right.set(0,0,1),m.p.set(n+p-28-t.x,a,6));let h=(23-c*2)*r+(24+c*1.5)*o,g=.126*Math.sin(f)+.042*Math.sin(f*2);m.p.addScaledVector(m.up,1.24+g+.119*c),m.p.x+=-17*r+14*(i?o**3:o),m.p.y+=h,m.p.z+=-4*r+o*(c-1)*3.2;let _=.095*Math.cos(f)-2.76*r*(1-r)+2.9*o*(1-o);d.makeBasis(m.t,m.up,m.right).setPosition(m.p),d.multiply(new vr().makeRotationZ(_)),e.joints[u+1].makeRotationZ(.095*Math.sin(f-.51)+.08).setPosition(.725,.806,0).premultiply(d);for(let t=0;t<4;t++){let n=t>=2?1:-1,r=t%2?1:-1,i=f+.56*r+(n<0?Math.PI+.46:0),a=e.joints[u+2+t*2];a.makeRotationZ(n*.23+.72*Math.sin(i)).setPosition(n*.418,-.18,r*.208).premultiply(d),e.joints[u+3+t*2].makeRotationZ(-n*(.49+.47*Math.cos(i))).setPosition(0,-.36,0).premultiply(a)}iC.forEach((t,n)=>{let r=new W(-.04,.03,t*.415).applyMatrix4(d),i=c===0?s:1;dC(e.joints[eC(c,t)],l[n],r,i),l[n]=r})}}function pC(e){let t=new So,n=[],r=31,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<230;e++)n.push(i(),i(),i());t.setAttribute(`position`,new G(n,3));let a=new mc(t,new Cd({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform mat4 joints[59];
      uniform vec2 size;
      uniform float flightX,travel;
      varying vec4 glint;
      varying vec3 tint;
      void main(){
        float angle=6.2831853*position.x;
        float pulse=pow(.5+.5*cos(5.*travel+angle),5.);
        vec3 p;
        float age,radius;
        if(gl_VertexID<80){
          age=(flightX<0.?flightX+39.4:flightX-32.)*.24-position.y*.25;
          if(age<=0.||age>=1.){
            gl_Position=vec4(2.,2.,2.,1.);
            return;
          }
          p=(joints[5]*vec4(1.12,1.08,0.,1.)).xyz;
          p+=vec3(1.55*age,.46*age-age*age,0.)+
            vec3(cos(angle),sin(angle),position.y-.5)*age*(.75+position.z*1.45);
          radius=.56+.55*pulse;
        }else{
          int i=(gl_VertexID-80)/50;
          age=fract(travel/6.2831853+position.y);
          p=(joints[${ES(0)}+i*10]*vec4(-.3-age*1.49,-.86-.42*age,.43*cos(angle),1.)).xyz;
          p.y+=sin(angle)*(.16+.26*age);
          radius=.13+.28*pulse;
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=max(2.,radius*size.y*projectionMatrix[1][1]/(2.*gl_Position.w));
        glint=vec4(.42+2.4*pulse,76.,cos(angle),sin(angle));
        vec3 hue=position.z>.76?vec3(.28,.96,1.):vec3(1.,.61,.09);
        tint=hue*(.67+2.24*pulse)*smoothstep(0.,.14,age)*(1.-age);
      }
    `,fragmentShader:pS}));return a.frustumCulled=!1,a}var mC=256,{smoothstep:hC}=H;function gC(e){let t=l2(`tour`,e.id,`lanterns`),n=[];for(let t=-21;t<=0;t+=.1){let r=e.point(e.distance(e.duration+t)).add(e.origin);n.push({x:r.x,z:r.z,t})}let r=[];for(let e=0;e<12e3&&r.length<mC;e++){let e=-76+32*t(),i=-13+42*t();if(((e+60)/17)**2+((i-8)/23)**2>1.1||r.some(t=>(e-t.x)**2+(i-t.z)**2<1.46**2))continue;let a=1/0,o=0,s=1;for(let t of n){let n=(e-t.x)**2+(i-t.z)**2;n<a&&(a=n,o=t.t,s=Math.sign(e-t.x))}if(a<2.25**2)continue;let c=.68+.61*t(),l=H.lerp(o,i*.235-11.7,.36),u=.087*Math.sqrt(a)+3.85*t()-2.57;r.push({x:e,z:i,side:s,size:c,launch:l+u,spin:q*t(),tint:t(),rise:1.79+1.76*t(),drift:.35+.62*t()})}return r}function _C(){let e=new ld([[0,-.3],[.11,-.48],[.15,-.36],[.244,-.36],[.254,-.31],[.355,-.07],[.367,.24],[.31,.442],[.25,.495],[0,.52]].map(([e,t])=>new U(e,t)),10),t=new np;return t.index=e.index,t.setAttribute(`position`,e.attributes.position),t.setAttribute(`uv`,e.attributes.uv),t}function vC(e,t){let n=gC(t),r=Math.min(...n.map(e=>e.launch))-1.7,i=e.kinds.length;e.zone=7;for(let t=0;t<n.length;t++)e.spill(J,0,0);e.zone=0;let a=_C(),o=new Cs(new Float32Array(n.length*4),4).setUsage(wt),s=new Cs(new Float32Array(n.length*3),3).setUsage(wt);a.setAttribute(`pose`,o),a.setAttribute(`fire`,s),a.instanceCount=n.length;let c=new ys(a,new Cd({vertexShader:`
      attribute vec4 pose;
      attribute vec3 fire;
      varying vec2 paper;
      varying vec3 tint;
      varying float power;
      void main(){
        vec3 p=position;
        p.xy=mat2(cos(fire.z),sin(fire.z),-sin(fire.z),cos(fire.z))*p.xy;
        vec4 v=viewMatrix*vec4(pose.xyz+pose.w*p,1.);
        gl_Position=projectionMatrix*v;
        paper=uv;
        tint=mix(vec3(1.,.019,.012),vec3(1.,.48,.073),fire.y*fire.y);
        power=fire.x;
      }`,fragmentShader:`
      varying vec2 paper;
      varying vec3 tint;
      varying float power;
      void main(){
        float y=paper.y;
        float strips=abs(fract(paper.x*10.)-.5);
        float rib=smoothstep(.39,.49,strips);
        float core=1.-smoothstep(.36,.94,y);
        vec3 light=mix(tint,vec3(1.,.67,.18),core*core*core);
        float weave=.93+.07*cos(102.*y);
        vec3 col=light*(.83+3.3*core)*weave*(1.-.26*rib);
        if(y<.33)col=vec3(5.8,2.93,.71);
        else if(y<.444||y>.897)col=tint*.19;
        else if(abs(y-.49)<.017||abs(y-.838)<.014)col=vec3(2.1,.92,.15);
        gl_FragColor=vec4(col*power,1.);
      }`}));return c.frustumCulled=!1,c.visible=!1,{mesh:c,update:function(e,t){let a=e.festival,l=t.getAttribute(`point`),u=t.getAttribute(`flux`),d=c.visible;if(c.visible=a!==null&&a>r,i+n.length===l.count&&(t.instanceCount=(c.visible?l.count:i)*l.meshPerAttribute),a===null||!c.visible){if(!d)return;u.array.fill(0,i*3,(i+n.length)*3),u.addUpdateRange(i*3,n.length*3),u.needsUpdate=!0;return}let f=e.piece.origin.x+e.x,p=e.piece.origin.z+e.z;for(let e=0;e<n.length;e++){let t=n[e],r=a-t.launch,c=Math.max(0,r),d=c*c/(c+1.32),m=1.12*c+.27*Math.sin(c*1.4+t.spin),h=Math.sin(m+t.spin),g=d*hC(c,1,4),_=t.x-f+t.side*Math.min(2.2,c*t.drift)+g*(.55+t.drift)+.68*(h-Math.sin(t.spin)),v=t.z-p+g*(.9+.58*Math.sin(t.spin))+1.15*(Math.sin(.88*c+t.spin)-Math.sin(t.spin)),y=t.size*hC(r,-1.7,-.22),b=.51*y+d*t.rise,x=.94+.085*Math.sin(r*6.1+t.spin)+.056*Math.sin(r*13.1+3*t.spin),S=hC(r,-1.67,-.38)*x*(1+.28*Math.exp(-r*r*2));o.setXYZW(e,_,b,v,y),s.setXYZ(e,S,t.tint,.14*h*hC(c,0,1.6)),l.setXYZ(i+e,_,b-.24*y,v);let C=S*y*y*2.08;u.setXYZ(i+e,C,C*(.12+.26*t.tint),C*.029)}for(let e of[l,u])e.addUpdateRange(i*3,n.length*3),e.needsUpdate=!0;o.needsUpdate=s.needsUpdate=!0}}}function yC(e){for(let t of e.children)t.geometry.dispose(),t.dispose();e.removeFromParent()}function bC(e,t,n,r,i){let a=e.get(t),o=e.tour?vy(n).map((t,n)=>e.get(n)):[],s=ex(e.seed,a,n,i,o),c=n?[]:a.district?Cy(a.district):[{...E8(a),start:0,end:1,offset:0}],{k:l}=s;a.flight===`takeoff`&&aC(l);for(let e of c)switch(l.joint=a.joint,e.name){case`surf`:x5(l,e.x,e.z);break;case`wheel`:u7(l,e.x,e.z);break;case`pendulum`:S7(l);break;case`waltzer`:y9(l);break;case`helter`:dS(l);break;case`sizzler`:l.joint=26,ax(l),ox(l);break;case`swing`:l.joint=27,gx(l),bx(l)}let u=new yi;return l.finish(u,r),{...s,section:a,group:u,rides:c,tall:a.boost,team:a.flight===`takeoff`}}function xC(e,t,n,r){let i=new ay;i.appendLights(t);for(let t of e)i.appendLights(t.k);let a=n?TS(i,r):null,o=e.find(e=>e.section.district===`tree`),s=o?vC(i,o.section):null,c=p4(i,r,e.some(e=>e.tall)),l=T4(i,c.mesh.geometry,r),u=mS(i,r),d=e[0].map.pavementTexture(),f=e[0].section.district?e[0].map.texture():pb.join(e.map(e=>e.map));return{kit:i,field:c,stars:u,clusters:l,magic:a,lanterns:s,baked:f,pavement:d,direct:null,dispose:function(){for(let e of[u,c.mesh,l.mesh,a?.mesh,s?.mesh])e?.geometry.dispose(),e?.material.dispose();c.volume.dispose(),l.lights.dispose(),l.ordered.dispose(),l.gather.dispose(),l.grid.table.dispose(),l.grid.list.dispose(),d?.dispose(),f.dispose()}}}function SC(e,t,n,r,i=!1){let a=new b2(e,!t,i),o=new ta,s=new pr,c=Array.from({length:5},()=>new U),l=new Map,u=new ay,d=new yi;u.zone=2,t?gS(u):cy(u),u.finish(d,n),o.add(d);let f,p=NaN,m=i?new pb(144,10,128):void 0,h=[];function g(e){return l.has(e)||l.set(e,bC(a,e,t,n,m)),l.get(e)}return{seed:e,snow:t,journey:a,update:function(e){if(!f||!i&&p!==e.id){p=e.id,f?.dispose();for(let[e,t]of l)Math.abs(e-p)>1&&(yC(t.group),l.delete(e));h=i?vy(t).map((e,t)=>g(t)):[-1,0,1].map(e=>g(p+e));for(let e of h)e.group.parent||o.add(e.group);f=xC(h,u,t,r)}!i&&e.d>e.piece.length*.55&&g(p+2);let n=f.kit,a=0;for(let i of h){let{origin:o}=i.section,s=o.x-e.piece.origin.x-e.x,c=o.z-e.piece.origin.z-e.z;if(n.joints[i.section.joint].makeTranslation(s,0,c),t){i.team&&fC(n,e),i.section.district===`village`&&(ub(n,s,c,e.metres),p6(n,s,c-o.z,e.metres));let t=r.stacks.value;for(let e of i.stacks){if(a>=t.length)break;let n=t[a++];n.copy(e),n.x+=s,n.z+=c}}}if(t){let e=r.stacks.value;for(;a<e.length;)e[a++].set(0,-100,0)}return{...f,models:o}},animate:function(e,t){let n=l.get(e.id).rides,a=e.d/e.piece.length,o=n.find(e=>a<e.end)??n.at(-1),u=e.piece.feature,d=t=>t.name===`wheel`&&u?.name===`wheel`?function(e,t,n){return H.clamp(.1+.8*(e-t)/(n-t),0,1)}(e.d,u.entry,u.exit):H.clamp((a-t.start)/(t.end-t.start),0,1),f=H.smoothstep(Math.min(a-o.start,o.end-a)/(o.end-o.start),0,.2),p=d(o),m=pv(i?e.metres-25:o.name===`sizzler`?p*96-25:-25,i),g=m.angle*.5,_=u?.name===`swing`?wx(e.d,e.speed,u.entry,u.exit,i):Sx(60,0),v=1/0;r.rideCenter.value.set(-200,0),r.swingCenter.value.set(-200,0);let y=0;for(let e of c)e.set(0,0);for(let n of h){let a=n.section.id-e.id,o=e.metres-y;y+=n.section.length;for(let l of n.rides){let{name:u}=l,p=n.section.origin.x-e.piece.origin.x-e.x+l.x,m=n.section.origin.z-e.piece.origin.z-e.z+l.z,h=Math.max(0,o-n.section.length*l.start-l.offset),y=a===0?d(l):+(a<0);if(i){let e=n.section.feature;y=u===`wheel`&&e?Math.max(0,.1+.8*(o-e.entry)/(e.exit-e.entry)):u===`surf`?h/52%1:h/(u===`waltzer`?50:u===`helter`?56:63)}if(l.zone>=10){let e=u===`wheel`?d7(y,i):y;c[l.zone-10].set(e,i?H.smoothstep(h,0,10):a===0?f:0)}switch(u){case`surf`:S5(t,p,m,y);break;case`wheel`:v=Math.abs(p),f7(t,p,m,y,i);break;case`pendulum`:C7(t,p,m,y,i);break;case`waltzer`:S9(t,p,m,y,i);break;case`helter`:fS(t,p,m,y,s,i);break;case`sizzler`:sx(t,g),t.joints[11].makeTranslation(p-8,0,m- -9),t.joints[26].copy(t.joints[11]);for(let e=1;e<=4;e++)t.joints[e].premultiply(t.joints[26]);r.rideCenter.value.set(p,m);break;case`swing`:Tx(t,_),t.joints[27].makeTranslation(p-cx,0,m-lx);for(let e=12;e<=22;e++)t.joints[e].premultiply(t.joints[27]);r.swingCenter.value.set(p,m)}}}return{shows:c,swing:_,power:m.power,angle:g,current:o,wheelDistance:v,t:o.name===`wheel`?d7(p):p,gain:f,riders:s}},dispose:function(){f?.dispose(),yC(d);for(let e of l.values())yC(e.group);l.clear()}}}var CC=`
in vec2 st;
layout(location=0) out vec4 blurred;
layout(location=1) out vec4 scatter;
uniform sampler2D src,depthMap;
uniform float aspect,fov,focusDepth;
uniform bool defocus,lighting;
uniform mat4 viewToWorld;
uniform vec3 trainPos;
uniform vec2 treeCue;
uniform vec3 spotPos[3],spotDir[3];
uniform vec3 spotColor[3];
float depth(vec2 p){
  float z=texture2D(depthMap,p).r;
  return 2300./(230.-z*220.);
}
vec3 rayAt(vec2 p){
  return mat3(viewToWorld)*vec3((p-.5)*vec2(aspect,1.)*fov,-1.);
}
float coc(float d,vec2 p){
  float trainDepth=dot(trainPos-viewToWorld[3].xyz,-viewToWorld[2].xyz);
  float depthBlur=smoothstep(9.,34.,abs(d-focusDepth));
  float tilt=smoothstep(.268,.536,abs(p.y-.515));
  return (.47*depthBlur+.59*tilt)*smoothstep(1.,7.,abs(d-trainDepth));
}
vec3 shafts(vec3 ray,float d){
  vec3 eye=viewToWorld[3].xyz;
  vec3 total=vec3(0.);
  // Integrate a soft Gaussian cone along each viewing ray. Evaluate its
  // width at the point of closest approach, then clip against scene depth.
  for(int i=0;i<3;i++){
    vec3 axis=spotDir[i],o=eye-spotPos[i];
    float a=dot(ray,axis), b=dot(o,axis);
    vec3 q=ray-axis*a, r=o-axis*b;
    float u=-dot(q,r)/max(dot(q,q),.001);
    float t=b+a*u;
    float width=i==0?.135+.165*max(t,0.):.12+.089*max(t,0.);
    vec3 delta=r+u*q;
    float gauss=exp(-dot(delta,delta)/(width*width));
    float end=i==0?9.:18.;
    float fade=smoothstep(-.32,.45,t)*(1.-smoothstep(.2*end,end,t));
    fade*=smoothstep(-width,width,d-u);
    total+=spotColor[i]*gauss*fade/(1.+.22*max(t,0.));
  }
  return total;
}
// Approximate contact occlusion using neighbouring visible surfaces. Depth
// differences larger than the toy-scale search radius do not cast a shadow.
float contact(float d){
  if(d>175.)return 1.;
  vec3 center=rayAt(st)*d;
  vec3 normal=normalize(cross(dFdx(center),dFdy(center)));
  vec2 disk=vec2(.71,.71);
  float occlusion=0.;
  for(int i=0;i<12;i++){
    disk=mat2(-.73737,-.67549,.67549,-.73737)*disk;
    float t=(float(i)+1.)/12.;
    vec2 uv=st+vec2(1./aspect,1.)*disk*(.049+.77*t*t)/(d*fov);
    vec3 delta=rayAt(uv)*depth(uv)-center;
    float len=length(delta);
    occlusion+=max(0.,dot(normal,delta)/(len+.0001)-.12)*(1.-smoothstep(.08,1.1,len));
  }
  return max(.39,1.-occlusion*.165);
}
void main(){
  float d=depth(st), blur=defocus?coc(d,st):0.;
  // The additive fireworks have no depth of their own. Keep the sparks
  // above the crown in focus instead of blurring them with the distant sky.
  float burst=smoothstep(-.4,0.,treeCue.y)*(1.-smoothstep(2.,2.7,treeCue.y));
  blur*=1.-burst*smoothstep(.48,.68,st.y);
  vec2 stepSize=vec2(1./aspect,1.)*.0095*blur;
  vec3 color=texture2D(src,st).rgb;
  if(blur>.045){
    vec3 sum=color;
    float weights=1.;
    vec2 disk=vec2(1.,0.);
    for(int i=0;i<12;i++){
      disk=mat2(-.73737,-.67549,.67549,-.73737)*disk;
      vec2 p=st+disk*stepSize*sqrt((float(i)+.5)/12.);
      float other=depth(p);
      // Reject nearer occluders when blurring the distant fairground.
      float w=smoothstep(-3.,-.4,other-d);
      vec3 rgb=textureLod(src,p,clamp(blur*2.25,0.,2.)).rgb;
      w*=1.+min(1.8,max(rgb.r,max(rgb.g,rgb.b)));
      sum+=w*rgb;
      weights+=w;
    }
    color=sum/weights;
  }
  blurred=vec4(color,smoothstep(.025,.235,blur));
  scatter=vec4(lighting?shafts(rayAt(st),d):vec3(0.),contact(d));
}`;function wC(e){let t=e?iv:rv,n=new pb,r=new ay;r.zone=2,e?gS(r):cy(r),r.zone=1,hy(r,t);for(let{top:e,shared:r}of my(t))r||n.occlude(e.x,e.z,.55,.52);return e?p3(r,n):(ax(r),gx(r),n.occlude(cx,lx,8.4,.85),r.zone=0,t6(r),n.occlude(8,-9,12.2,.9)),{kit:r,course:t,map:n}}var TC=function(e,[t,n,r]){let i=new _r(e,t,n,r);return i.minFilter=i.magFilter=h,i.needsUpdate=!0,i}(new Uint8Array(4),[1,1,1]);function EC(e,t,n,r){e.sceneGI.value=t.scenery,e.trainGI.value=t.train,e.rideGI.value=t.ride,e.skyAccess.value=t.sky,e.floorBounce.value=t.ground;let i=(r/n.length+1)%1*240,a=Math.floor(i);for(let t of[0,1]){let r=(a+t)%240,i=n.point(r*n.length/240);(t===0?e.fromPose:e.toPose).value.set(i.x,i.y,i.z,r)}e.trainMix.value=i-a,e.ridePose.value=pv(r).angle/q*96}var ew=`
uniform bool iceMirror;
vec3 caveFloor(vec3 ground,vec2 a,vec2 uv,vec3 eye){
  vec2 p=a-vec2(${n2.x.toFixed(2)},${n2.z.toFixed(2)});
  if(dot(p,p)>256.)return ground;
  vec2 q=mat2(${Math.cos(n2.yaw)},${Math.sin(n2.yaw)},${-Math.sin(n2.yaw)},${Math.cos(n2.yaw)})*p;
  float edge=length(max(abs(q)-vec2(9.,1.4),0.))-4.;
  float grain=hash(floor(a*26.));
  vec3 col=ground*vec3(.21,.56,.88)+vec3(.004,.022,.084)*ambient;
  if(iceMirror){
    vec2 t=vec2(1.-uv.x,uv.y)+.0009*vec2(grain-.5,sin(29.*a.y+8.*a.x));
    vec3 image=texture2D(mirror,t).rgb*.56;
    vec2 delta=vec2(.0008,.0026);
    image+=.22*(texture2D(mirror,t+delta).rgb+texture2D(mirror,t-delta).rgb);
    col+=image*vec3(.27,.42,.54)*(.66+.92*(1.-eye.y));
  }
  float wake=winterCue.x+q.x;
  float wave=exp(-abs(wake)*.36);
  float lit=smoothstep(-3.,1.,wake);
  float seam=abs(sin(q.x*1.72+abs(q.y*.8+sin(q.x*2.1))+.16*sin(q.y*6.)));
  col+=vec3(.014,.27,.78)*(wave+.12*lit+.34*wave*exp(-seam*9.));
  col+=vec3(.44,.84,1.)*(wave+.34*lit)*step(.982,grain);
  return mix(col,ground,smoothstep(-.64,.25,edge+.15*grain));
}
`;function tw(e){let t=new So,n=[];for(let e=1;e<=1150;e++)n.push(e*.61803399%1,e*.75487767%1,e*.41421356%1);t.setAttribute(`position`,new G(n,3)),t.boundingSphere=new mo(new W,17);let r=new mc(t,new Cd({uniforms:e,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      uniform vec2 size,winterCue;
      varying float flash;
      varying vec3 tint;
      void main(){
        float t=winterCue.x;
        float x=26.*position.x-13.;
        float age=t+x;
        float ignite=smoothstep(-3.,.7,age);
        float burst=1.-smoothstep(.4,10.,abs(age-2.));
        float v=fract(position.y+.044*age);
        float y=.18+v*(6.55-2.2*pow(abs(x)/13.,3.));
        vec3 p=vec3(x+.23*sin(age*1.1+position.z*60.),y,6.9*position.z-2.);
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        float peak=pow(.5+.5*sin(position.z*373.+t*(1.5+position.x)),9.);
        flash=peak*step(.78,fract(position.x*54.67));
        tint=mix(vec3(.08,.49,1.),vec3(.82,1.,1.),position.z);
        tint*=ignite*(.23+burst)*(.4+peak*3.2+flash*4.)*sin(v*3.14159);
        gl_PointSize=clamp(size.y*(.21+.24*position.x+flash*1.94)/-eye.z,1.,62.);
      }`,fragmentShader:`
      varying float flash;
      varying vec3 tint;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=length(p);
        float ray=min(abs(p.x),abs(abs(p.x)*.5-abs(p.y)*.866));
        float star=exp(-35.*ray)*max(0.,1.-r);
        gl_FragColor=vec4(tint*(exp(-13.*r*r)+flash*star),1.);
      }`}));return r.rotation.y=n2.yaw,r}function nw(e,t){let n={...e,backdrop:{value:t}},r=new So,i=[];for(let e=1;e<=780;e++)i.push(e*.618034%1,e*.7548777%1,e*.41421356%1);r.boundingSphere=new mo(new W,r2.radius),r.setAttribute(`position`,new G(i,3));let a=new mc(r,new Cd({uniforms:n,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
    uniform vec2 winterCue,size;
    varying vec3 light;
    void main(){
      float d=winterCue.y;
      float shake=smoothstep(-11.,1.,d)*(1.-smoothstep(9.,41.,d));
      float rise=fract(position.x+.026*d);
      float star=step(.944,position.y);
      float y=-6.7+(15.9*rise)*(.18+.82*shake);
      float r=sqrt(92.-y*y)*sqrt(position.z);
      float a=position.y*6.283185+d*(.117+.106*position.z)+.32*sin(y);
      vec3 p=vec3(r*cos(a),y,r*sin(a));
      vec4 eye=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*eye;
      float glint=pow(.5+.5*sin(114.*position.y+d*2.08),9.);
      float fade=smoothstep(0.,.1,rise)*smoothstep(0.,.1,1.-rise);
      light=mix(vec3(.4,.77,1.),vec3(1.,.57,.13),step(.82,position.z))
        *fade*(.13+shake)*(.58+glint*2.65+star*.38);
      gl_PointSize=max(1.,size.y*(.14+.32*position.y+.25*glint+.67*star)/-eye.z);
    }`,fragmentShader:`
    varying vec3 light;
    void main(){
      vec2 p=abs(2.*gl_PointCoord-1.);
      float r=length(p);
      float rays=exp(-13.*min(p.x,p.y));
      gl_FragColor=vec4(light*(exp(-10.*r*r)+rays*max(0.,1.-r)),1.);
    }`}));return{shell:new ys(new pd(r2.radius,96,64),new Cd({uniforms:n,transparent:!0,depthWrite:!1,vertexShader:`
    varying vec3 local,n,ray;
    void main(){
      local=position;
      n=normalMatrix*normal;
      ray=(modelViewMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*vec4(ray,1.);
    }`,fragmentShader:`
    uniform vec2 size,winterCue;
    uniform sampler2D backdrop;
    uniform int quality;
    varying vec3 local,n,ray;
    void main(){
      if(local.y<${r2.deck-r2.y})discard;
      if(length(local.yz-vec2(${r2.railY+r2.portalHeight-r2.y},${r2.railZ}))<${r2.portalRadius})discard;
      vec3 normal=normalize(n),v=normalize(-ray);
      float face=clamp(dot(normal,v),0.,1.);
      float edge=pow(1.-face,2.5);
      vec2 uv=gl_FragCoord.xy/size;
      vec2 off=normal.xy*vec2(size.y/size.x,1.)*(.006+.028*edge);
      vec3 glass=vec3(0.),env=vec3(0.);
      if(quality>0){
        glass=texture2D(backdrop,uv-off).rgb;
        env=texture2D(backdrop,uv-normal.xy*.28).rgb;
      }
      // Curved softbox highlights across the shoulders of the glass.
      vec2 h=normal.xy;
      float arc=length(h+vec2(.037,-.018));
      float left=smoothstep(.17,.64,h.y-h.x*.33)*smoothstep(.15,.67,-h.x);
      float right=smoothstep(.29,.77,h.x)*(1.-smoothstep(.08,.55,abs(h.y-.16)));
      float band=exp(-52.*abs(arc-.83))+.36*exp(-94.*abs(arc-.76));
      float gloss=band*(2.4*left+.72*right);
      float sparkle=pow(max(0.,dot(normal,normalize(vec3(-.62,.52,.55)))),190.);
      float wake=smoothstep(-12.,-2.,winterCue.y);
      vec3 blue=vec3(.32,.68,1.);
      vec3 col=glass*vec3(.94,1.,1.04)+env*(.029+.15*edge);
      col+=blue*(.027+edge*(.71+.36*wake)+.08*left);
      col+=vec3(.84,.94,1.)*(gloss+sparkle*.71);
      gl_FragColor=vec4(col,min(1.,(quality>0?.22:.045)+edge*2.+gloss+sparkle));
    }`})),flakes:a}}function rw(e){let t=2300,n=new So,r=new Float32Array(t*3),i=5768;function a(){return(i=i*16807%0x7fffffff)/0x7fffffff}for(let e=0;e<t;e++)r[e*3]=a()*76-38,r[e*3+1]=a()*18,r[e*3+2]=a()*56-36;n.setAttribute(`position`,new so(r,3));let o=new mc(n,new Cd({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float cycle;
      uniform vec2 surfaceOrigin;
      uniform bool endless;
      uniform vec3 stacks[24];
      uniform vec2 size;
      uniform vec3 spotPos[3],spotDir[3];
      uniform bool lighting;
      varying float warm;
      varying float kind,brightness;
      void main(){
        vec3 p=position;
        kind=0.;warm=0.;
        if(gl_VertexID<100){
          float age=fract(cycle*4.+float(gl_VertexID%20)/20.);
          vec3 stack=gl_VertexID<20?vec3(-6.57,7.2,-7.77):gl_VertexID<40?vec3(1.75,5.21,-10.47):
            gl_VertexID<60?vec3(-15.84,4.9,-10.03):gl_VertexID<80?vec3(24.49,4.78,-6.32):vec3(20.71,4.61,5.72);
          if(endless)stack=stacks[gl_VertexID%24];
          p=stack+vec3(-2.3*age*age+.22*sin(age*8.+cycle*25.1327),4.27*age,.06*sin(age*17.));
          kind=1.;
          brightness=.135*(1.-age);
          gl_PointSize=(.58+1.25*age)*size.y/33.;
        }else{
          if(endless)p.xz=mod(p.xz+vec2(38.,36.)-surfaceOrigin,vec2(76.,56.))-vec2(38.,36.);
          p.y=mod(position.y-cycle*36.,18.);
          p.x+=sin(position.y+cycle*12.56637)*.91;
          p.z+=cos(position.x+cycle*6.283185)*.51;
          brightness=(.14+.32*fract(position.x))*smoothstep(0.,2.,p.y)*smoothstep(0.,3.,18.-p.y);
          vec3 v=p-spotPos[0];
          float d=dot(v,spotDir[0]);
          if(lighting&&d>.0&&d<8.)
            warm=1.-smoothstep(.0,.28*d+.24,length(v-d*spotDir[0]));
          gl_PointSize=max(1.,size.y*(.00112+.0026*fract(position.z)));
        }
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      uniform float ambient;
      varying float warm;
      varying float kind,brightness;
      void main(){
        float a=1.-smoothstep(.16,.5,length(gl_PointCoord-.5));
        gl_FragColor=vec4(ambient*mix(vec3(.88,.93,1.),vec3(.44,.46,.56),kind)+vec3(3.,1.15,.2)*warm,a*brightness);
      }`}));return o.frustumCulled=!1,o}function iw(e){let t=[],n=[],r=[],i=128,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;function o(e,i,o,s,c,l,u){let d=new Ei(l);for(let l=0;l<=u;l++){let f=l/Math.max(1,u);t.push(e,i,o),r.push(d.r,d.g,d.b),n.push(s,c,f,a())}}for(let e=0;e<68;e++){let t=q*(e+a()*.45)/68,n=6.6+4*a();o(n*Math.sin(t),n*Math.cos(t)+2,a()*8-4,a()*.055,1.05+a()*.55,e%3?0xffba37:0xfff4b0,24)}for(let e of[-1,1])for(let t=0;t<34;t++){let n=.24+1.05*a(),r=9+4*a(),i=t%3==0?0xffc433:e<0?0xff306b:2686944;o(e*r*Math.sin(n),r*Math.cos(n),a()*6-3,.32+t*.009+a()*.17,1.12+a()*.48,i,17)}for(let e=0;e<310;e++){let t=a()*q,n=3+a()*6;o(n*Math.cos(t),n*Math.sin(t)+1,a()*5-2,a()*1.39,.28+a()*.49,e%2?0xffe985:0xff9432,0)}let s=new So;s.setAttribute(`position`,new G(t,3)),s.setAttribute(`spark`,new G(n,4)),s.setAttribute(`colour`,new G(r,3));let c=new mc(s,new Cd({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      attribute vec4 spark;
      attribute vec3 colour;
      uniform vec2 treeCue,size;
      uniform vec2 scroll;
      varying vec3 tint;
      varying vec4 glint;
      void main(){
        float lag=spark.z,seed=spark.w;
        float age=treeCue.y-spark.x-.31*lag;
        float f=age/spark.y;
        if(f<0.||f>1.){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec3 p=vec3(-scroll.x,${vv.starY.toFixed(2)},${vv.z.toFixed(2)}-scroll.y);
        // Linear drag on the spray and a quadratic fall under gravity.
        p+=position*((1.-exp(-.45*age))/.45);
        p.y-=4.65*age*age;
        p.xy+=lag*lag*.3*vec2(sin(seed*68.),cos(seed*45.));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        float scale=size.y*projectionMatrix[1][1]/(2.*gl_Position.w);
        float pulse=pow(.5+.5*sin(seed*204.+age*29.),6.);
        float head=lag==0.?1.:0.;
        float ray=head*(.65+2.4*pulse);
        float fall=(1.-smoothstep(.52,1.,f))*smoothstep(0.,.055,age);
        gl_PointSize=max(2.,scale*(.29+.46*head+.49*ray)*(1.-.63*lag));
        glint=vec4(ray,head>0.?98.:14.,cos(seed),sin(seed));
        tint=colour*(.78+2.1*pulse+head*1.25)*fall*(1.-lag);
      }
    `,fragmentShader:pS}));return c.frustumCulled=!1,c}var aw=f4+`
attribute vec2 bulb;
attribute vec3 paint;
attribute vec4 info;
uniform mat4 joints[59];
varying vec3 world, N, albedo;
varying vec3 emission;
void main(){
  mat4 m=joints[int(info.x)]*instanceMatrix;
  vec4 p=m*vec4(position,1.);
  world=p.xyz;
  mat3 b=mat3(m);
  N=normalize(b*(normal/vec3(dot(b[0],b[0]),dot(b[1],b[1]),dot(b[2],b[2]))));
  float flash;
  albedo=bulbLight(paint,info,bulb,flash);
  emission=info.yzw;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,ow=`
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
`,sw=f4+m4+ow+`
uniform bool lighting,winter,endless;
uniform vec2 scroll,surfaceOrigin;
uniform bool tour;
uniform vec2 rideCenter,swingCenter;
uniform int quality;
vec2 surfaceUV(vec2 p){
  if(tour)return (p+surfaceOrigin+vec2(72.,72.))/vec2(144.,128.);
  return endless?vec2((p.x+scroll.x)/168.+.5,(p.y+36.)/56.):(p+vec2(40.,36.))/vec2(80.,56.);
}
uniform float ambient;
${E4}

uniform highp sampler3D sceneGI,trainGI,rideGI;
uniform sampler2D skyAccess,floorBounce;
uniform vec4 fromPose,toPose;
uniform float trainMix,ridePose;
vec3 decodeProbe(vec4 packedLight,vec3 n){
  float vertical=(packedLight.a*255.-128.)/112.;
  return .5*packedLight.rgb*packedLight.rgb*max(.055,1.+1.7*n.y*vertical);
}
vec3 trainField(vec3 p,vec3 n,vec4 pose){
  vec3 q=(p-pose.xyz)/vec3(19.2,9.6,19.2);
  float dist=max(abs(q.x),max(abs(q.y),abs(q.z)));
  if(dist>=.45)return vec3(0.);
  vec2 tile=vec2(mod(pose.w,16.),floor(pose.w/16.));
  vec3 uv=(q+.5+vec3(tile,0.))/vec3(16.,15.,1.);
  return decodeProbe(texture(trainGI,uv),n)*(1.-smoothstep(.32,.45,dist));
}
vec3 rotorField(vec3 q,vec3 n,float index){
  vec2 tile=vec2(mod(index,16.),floor(mod(index,96.)/16.));
  vec3 uv=(q+.5+vec3(tile,0.))/vec3(16.,6.,1.);
  return decodeProbe(texture(rideGI,uv),n);
}
vec3 indirect(vec3 p,vec3 n,vec3 base,bool surface){
  if(mode!=2)return vec3(0.);
  vec3 q=p+n*.21;
  vec3 uv=(q+vec3(40.,0.,36.))/vec3(80.,12.,56.);
  float edge=max(abs(uv.x-.5),abs(uv.z-.5));
  vec3 fixedLight=decodeProbe(texture(sceneGI,uv),n)*(1.-smoothstep(.43,.5,edge));
  if(surface){
    vec3 photons=texture2D(floorBounce,uv.xz).rgb;
    fixedLight=photons*photons*.25;
  }
  vec3 mobile=mix(trainField(q,n,fromPose),trainField(q,n,toPose),trainMix);
  vec3 ride=vec3(0.);
  if(!winter){
    vec3 local=(q-vec3(8.,3.,-9.))/vec3(27.2,10.2,27.2);
    float dist=max(abs(local.x),max(abs(local.y),abs(local.z)));
    if(dist<.45){
      float pose=floor(ridePose);
      ride=mix(rotorField(local,n,pose),rotorField(local,n,pose+1.),fract(ridePose));
      ride*=(.12+power)*(1.-smoothstep(.37,.45,dist));
    }
  }
  float gain=winter?3.55:4.15;
  return (base+.042)*(fixedLight*gain+mobile*6.2+ride*4.15);
}

uniform highp sampler2D beamShadow;
uniform mat4 beamVP;
uniform sampler2D baked;
uniform vec3 lamps[4],coach[4];
uniform float answerBoost;
vec3 windowLight(vec3 p,vec3 n){
  vec3 color=vec3(0.);
  for(int i=0;i<4;i++){
    vec3 d=coach[i]-p;
    float r2=dot(d,d);
    float angle=max(0.,dot(n,d)*inversesqrt(.01+r2));
    float fall=1.-smoothstep(5.,37.,r2);
    color+=vec3(1.,.36,.064)*angle*fall/(r2+1.);
  }
  return color;
}

uniform vec3 spotDir[3],spotPos[3],spotColor[3];
uniform highp sampler2D shadowTex;
const vec3 key=vec3(.473,.675,.568);
float visibility(vec3 coords){
  if(any(greaterThan(abs(coords-.5),vec3(.499))))return 1.;
  float lit=0.;
  for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
    float z=texture2D(shadowTex,coords.xy+vec2(float(i),float(j))*.00049).x;
    lit+=smoothstep(-.0006,.0006,z-coords.z+.001);
  }
  return lit/9.;
}
vec3 localLight(vec3 p,vec3 n,vec3 v,vec3 pos,vec3 tint,vec3 base,float gain){
  vec3 delta=pos-p;
  float a=dot(delta,delta);
  vec3 l=delta*inversesqrt(a+.0001);
  float diffuse=max(dot(l,n),0.);
  float spec=pow(max(0.,dot(n,normalize(l+v))),34.);
  return gain*tint*(base*(.12+diffuse)+.57*spec)/(a+2.);
}
float lampVisibility(vec3 p){
  vec4 clip=beamVP*vec4(p,1.);
  vec3 q=clip.xyz/clip.w*.5+.5;
  if(clip.w<=0.||any(greaterThan(abs(q-.5),vec3(.498))))return 0.;
  // Treat the headlight as a finite emitter. Estimate blocker distance
  // first so sleepers cast progressively softer shadows on distant banks.
  float z=texture2D(beamShadow,q.xy).r;
  float blocker=1.26/(12.-11.895*z);
  float radius=.008+.031*clamp((clip.w-blocker)/clip.w,0.,1.);
  float hit=0.;
  vec2 disk=vec2(.76,.65);
  for(int i=0;i<16;i++){
    disk=mat2(-.73737,-.67549,.67549,-.73737)*disk;
    float sampleZ=texture2D(beamShadow,q.xy+disk*radius*sqrt((float(i)+.5)/16.)).r;
    hit+=smoothstep(-.0004,.0004,sampleZ-q.z+.00055);
  }
  return .15+.85*hit/16.;
}
// Coloured strips underneath the Sizzler cars sweep across the dark
// platform. Integrate a short sector behind each rotor to soften the motion.
vec3 trail(vec3 p,vec3 hub,float offset,vec3 color){
  vec2 q=p.xz-hub.xz;
  float r=length(q);
  vec2 rel=hub.xz-rideCenter;
  float a=atan(q.y,q.x)+offset+3.*(atan(rel.y,rel.x)+.3);
  float u=fract(-a*.63661977);
  float streak=smoothstep(.0,.081,u)*(1.-smoothstep(.1,.79,u));
  float dist=r-2.85;
  if(mode==0)return color*streak*exp(-6.*dist*dist);
  // The leading pool sits under the car. Taper the reflected streak
  // behind it, with a narrower specular core on the polished deck.
  float head=exp(-22.*min(u,1.-u)*min(u,1.-u));
  float ribbon=exp(-18.*dist*dist);
  return color*((.77*streak+1.44*head)*exp(-2.5*dist*dist)+1.52*streak*ribbon);
}
uniform vec3 chairs[10];
vec3 chairLights(vec3 p){
  vec3 color=vec3(0.);
  const vec3 hues[5]=vec3[5](vec3(1.,.014,.15),vec3(.009,.76,1.),vec3(1.,.55,.038),vec3(.52,.061,1.),vec3(.019,1.,.42));
  for(int i=0;i<10;i++){
    vec3 delta=chairs[i]-p;
    float h=max(0.,delta.y);
    float r2=dot(delta.xz,delta.xz);
    float pool=exp(-r2/(.56+.22*h*h))/(1.+.31*h*h);
    color+=hues[i%5]*pool;
  }
  return color*(.09+1.18*swingPower);
}
vec3 illuminate(vec3 p,vec3 n,vec3 v,vec3 base){
  if(bulbOnly)return pointLights(p,n,v,base);
  if(!lighting)return vec3(0.);
  float sweep=mode==0?.83:(clustered?.28:.41)+.145*cos(rideAngle*7.);
  vec3 c=field(p,n,v,base)*(winter?.59:1.55);
  if(power>0.)c+=sweep*power*(
    localLight(p,n,v,lamps[0],vec3(1.,.027,.18),base,34.)+
    localLight(p,n,v,lamps[1],vec3(.01,.73,1.),base,35.)+
    localLight(p,n,v,lamps[2],vec3(1.,.48,.016),base,32.));
  if(clustered)c+=pointLights(p,n,v,base);
  if(power>.01 && p.y<.4 && length(p.xz-rideCenter)<10.55)
    c+=power*(clustered?.19:.37)*(trail(p,lamps[0],0.,vec3(1.,.017,.28))+trail(p,lamps[1],2.094395,vec3(.008,.84,1.))+trail(p,lamps[2],4.18879,vec3(1.,.45,.013)));
  if(!clustered && !winter && p.y<.34 && length(p.xz-swingCenter)<7.18)
    c+=chairLights(p);
  if(winter && length(p-trainPos)<10.) c+=.99*windowLight(p,n)*base;
  c+=localLight(p,n,v,lamps[3],vec3(1.,.48,.116),base,winter?2.92:2.3);
  if(answerBoost>0. && length(p-trainPos)<12.){
    c+=answerBoost*localLight(p,n,v,lamps[3],vec3(1.,.65,.12),base,28.);
    c+=answerBoost*windowLight(p,n)*base*6.;
  }

  for(int i=0;i<3;i++){
    if(i>0&&winter)break;
    vec3 path=p-spotPos[i];
    float a=dot(path,spotDir[i]);
    vec3 delta=path-a*spotDir[i];
    float radius=i==0?.18+.346*a:.25+.191*a;
    float falloff=1.-smoothstep(0.,radius*radius,dot(delta,delta));
    float gain=falloff*smoothstep(0.,.32,a)*(1.-smoothstep(1.,i==0?10.:19.,a));
    if(i==0&&gain>0.&&quality>0)gain*=lampVisibility(p+.018*n);
    if(gain<=0.)continue;
    if(i>0){
      // A rotating cutout in the two show lights produces a scalloped
      // edge, and breaks the colour across objects as they cross the beam.
      float theta=atan(delta.z,delta.x);
      float contour=.80+.18*cos(5.*theta+cycle*37.699);
      gain*=.32+.68*(1.-smoothstep(.25*contour,.94*contour,dot(delta,delta)/(radius*radius)));
    }
    c+=gain*spotColor[i]*(i==0?5.6:3.9)*(base*(.2+max(0.,dot(n,-spotDir[i])))+.18);
  }
  return c;
}
vec3 snowSurface(vec3 world,vec3 v,vec3 normal,float sun,vec4 lightmap,vec4 traced){
    vec2 a=world.xz+surfaceOrigin;
    vec3 received=traced.rgb*traced.rgb;
    // Small wind ripples, grain and occasional sharp glints in the snow.
    vec2 slope=.047*vec2(sin(2.3*a.x+a.y*.3)+.56*sin(a.y*3.7),cos(1.6*a.y+.54*a.x));
    float flake=hash(floor(a*39.));
    vec3 n=normalize(normal+vec3(slope.x+.034*(flake-.5),0.,slope.y));
    vec3 moon=vec3(.038,.066,.153)+sun*vec3(.065,.106,.218);
    vec3 spill=illuminate(world,n,v,vec3(.53,.401,.279));
    if(bulbOnly)return spill*.83*mix(.28,1.,lightmap.a)*mix(.3,1.,traced.a);
    if(mode==0){
      if(lighting)spill+=lightmap.rgb*vec3(2.24,1.89,1.38);
    }else{
      moon*=vec3(.61,.64,.76);
      spill=spill*.83+lightmap.rgb*vec3(1.93,1.51,1.07)+received*vec3(1.57,1.28,1.);
    }
    float grain=1.+.057*(flake-.5)+.38*slope.y;
    vec3 col=grain*(ambient*moon+spill)*mix(.28,1.,lightmap.a);
    col+=smoothstep(.991,1.,flake)*(.075*ambient+spill*.154)*sun;
    if(mode!=0){
      col*=mix(.3,1.,traced.a);
      col+=indirect(world,vec3(0,1,0),vec3(.83,.85,.94),true);
    }
    return col;
}
vec3 fogged(vec3 rgb,vec3 p){
  if(bulbOnly)return rgb;
  float haze=1.-smoothstep(-55.,-23.,p.z);
  return mix(rgb,ambient*(winter?vec3(.054,.099,.214):vec3(.048,.021,.074)),haze*.92);
}
`,cw=f4+`
in vec3 world,N,albedo,emission;
layout(location=0) out vec2 surface;
layout(location=1) out vec4 colour;
void main(){
  vec3 n=normalize(N);
  n/=abs(n.x)+abs(n.y)+abs(n.z);
  if(n.z<0.)n.xy=(1.-abs(n.yx))*mix(vec2(-1.),vec2(1.),step(vec2(0.),n.xy));
  // Two 10-bit octahedral coordinates and a 4-bit zone fit exactly in
  // one float. Reserve zero for background and keep full depth precision.
  uvec2 oct=uvec2(round((n.xy*.5+.5)*1023.));
  uint packedNormal=oct.x|(oct.y<<10u)|((uint(round(emission.z))+1u)<<20u);
  surface=vec2(float(packedNormal),gl_FragCoord.z);
  colour=vec4(albedo,intensity(world,emission));
}`,lw=sw+`
uniform highp sampler2D surfaces,colours;
uniform mat4 viewToWorld,lightVP;
uniform float aspect,fov;
varying vec2 st;
void main(){
  ivec2 pixel=ivec2(gl_FragCoord.xy);
  vec2 packedSurface=texelFetch(surfaces,pixel,0).rg;
  uint bits=uint(packedSurface.x);
  if(bits==0u)discard;
  gl_FragDepth=packedSurface.y;
  float d=2300./(230.-packedSurface.y*220.);
  vec3 ray=mat3(viewToWorld)*vec3((st-.5)*vec2(aspect,1.)*fov,-1.);
  vec3 world=cameraPosition+d*ray;
  vec3 lightCoord=(lightVP*vec4(world,1.)).xyz*.5+.5;
  vec4 colour=texelFetch(colours,pixel,0);
  vec3 albedo=colour.rgb;
  float zone=float((bits>>20u)-1u);
  vec2 oct=vec2(bits&1023u,(bits>>10u)&1023u)*(2./1023.)-1.;
  vec3 n=vec3(oct,1.-abs(oct.x)-abs(oct.y));
  n.xy-=clamp(-n.z,0.,1.)*mix(vec2(-1.),vec2(1.),step(vec2(0.),n.xy));
  n=normalize(n);
  vec3 v=-normalize(ray);
  float fres=pow(1.-max(dot(n,v),0.),3.);
  float light=visibility(lightCoord+n*.00076);
  if(mode!=0 && zone==5.){
    vec2 uv=surfaceUV(world.xz);
    vec3 surface=snowSurface(world,v,mix(vec3(0,1,0),n,.68),light,texture2D(baked,uv),texture2D(skyAccess,uv));
    gl_FragColor=vec4(fogged(surface,world),1.);
    return;
  }
  if(bulbOnly){
    gl_FragColor=vec4(colour.a>=.5?vec3(0.):.74*pointLights(world,n,v,albedo),1.);
    return;
  }
  vec3 sky=mix(vec3(.067,.033,.155),vec3(.264,.32,.608),.5+.5*n.y);
  vec3 base=albedo*(sky+vec3(.98,.82,.69)*light*max(0.,dot(n,key)));
  vec3 r=reflect(-v,n);
  vec3 spec=vec3(1.,.88,.69)*light*pow(max(dot(r,key),0.),50.)*.78;
  spec+=vec3(.24,.59,1.)*pow(max(dot(r,normalize(vec3(-.73,.49,-.56))),0.),16.);
  spec+=vec3(1.,.079,.32)*pow(max(dot(r,normalize(vec3(.82,.22,-.65))),0.),16.)*.66;
  float fill=zone==9.?.34+.46*swingPower:zone==2.?.71:(zone>=3.?.29+.112*power:.318);
  if(zone>=10.)fill=.33+.25*rideGain(zone);
  vec3 col=base*fill*vec3(.69,.76,1.23)
    +spec*(.06+fill*.52)+fres*vec3(.071,.087,.21)*(.58+n.y*.36);
  if(winter){
    // A cool key on the snow and diffuse light reflected up from the ground.
    vec3 cool=vec3(.052,.097,.209)*(.66+.34*n.y);
    cool+=vec3(.087,.129,.223)*light*max(0.,dot(n,key));
    col=albedo*(cool+vec3(.053,.08,.14)*max(0.,-n.y))+.24*spec+vec3(.029,.065,.12)*fres;
  }
  // Scale the sky, moon, rim and studio highlights in linear space before
  // local lamps, traced light, reflections and emissive materials are added.
  col*=ambient;
  if(winter&&zone==7.){
    // Warm the near side of the deer with the light from the traces.
    // A cool rim keeps their ears and antlers distinct against the sky.
    col+=albedo*(vec3(.37,.225,.11)*(.66+.34*n.z)+vec3(.4,.38,.39)*max(0.,dot(n,key)));
    col+=vec3(.13,.34,.48)*fres*(.6+.4*n.y);
  }
  if(winter&&lighting&&mode==0){
    vec3 bounce=texture2D(baked,surfaceUV(world.xz)).rgb;
    col+=1.4*bounce*albedo*exp(-world.y*.57);
  }
  if(mode!=0){
    // The baseline carries a uniform tint into every shadow. Let geometry
    // control the sky contribution and reserve that range for traced light.
    float access=texture2D(skyAccess,surfaceUV(world.xz)).a;
    // Upward-facing snowdrifts must not inherit their own ground shadows.
    access=mix(access,1.,smoothstep(.38,.91,n.y));
    col*=mix(.56,.91,light)*mix(.52,1.,mix(access,1.,smoothstep(0.,3.,world.y)));
    col+=indirect(world,n,albedo,false);
  }
  col+=.74*illuminate(world,n,v,albedo);

  if(zone==3. && power>0. && world.y>.265 && world.y<.288){
    vec2 rel=world.xz-rideCenter;
    float radial=length(rel);
    float stripes=.5+.5*sin(12.*atan(rel.y,rel.x)+travel*.61+radial*.8);
    col+=power*.052*pow(stripes,4.)*vec3(.31,.38,1.);
  }
  col+=colour.a*(albedo+.009);
  gl_FragColor=vec4(fogged(col,world),1.);
}`,uw=f4+m4+`
varying vec3 world,N,albedo,emission;
uniform float ambient;
void main(){
  vec3 n=normalize(N);
  vec3 c=albedo*(ambient*.14)+intensity(world,emission)*(albedo+.009);
  c+=field(world,n,normalize(cameraPosition-world),albedo);
  gl_FragColor=vec4(c,1.);
}`,dw=`
varying vec2 st;
void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,fw=ow+`
float star(vec2 p,float scale){
  vec2 grid=p*scale;
  vec2 i=floor(grid);
  float seed=hash(i);
  vec2 d=abs(fract(grid)-.25-.5*vec2(hash(i+1.),hash(i-1.)));
  float r=.016+.045*seed*seed;
  float point=1.-smoothstep(r*.12,r,length(d));
  float rays=1.-smoothstep(.01,.018,d.x*d.y*8.+.1*(d.x+d.y));
  return step(.56,seed)*(point+step(.947,seed)*rays)*(.72+.28*sin(seed*176.+travel*.4712389));
}
`,pw=`
varying vec2 st;
uniform float travel, power, aspect, fov, tilt, ambient;
uniform bool winter;
`+fw+`
void main(){
  vec2 uv=(st-.5)*vec2(aspect,1.);
  vec2 p=uv*fov+vec2(.019*sin(travel*.078539816),-tilt);
  vec3 col=mix(vec3(.058,.018,.124),vec3(.029,.012,.112),smoothstep(-.25,.085,p.y));
  col=mix(col,vec3(.008,.009,.062),smoothstep(.055,.24,p.y));
  col*=ambient;
  col+=vec3(.57,.73,1.)*star(p,24.)+vec3(.9,.44,.52)*star(p+33.,41.)*.42;
  vec2 q=uv-vec2(.34*aspect,.335);
  float moon=1.-smoothstep(.056,.057,length(q));
  moon*=smoothstep(.05,.051,length(q-vec2(.021,.019)));
  col+=vec3(1.,.68,.29)*(moon*3.+.18*exp(-length(q)*14.));
  if(!winter)for(int i=0;i<4;i++){
    float side=mod(float(i),2.)*2.-1.;
    float a=side*(.39+.12*sin(travel*.15708+float(i)*2.4));
    float beam=abs(uv.x-side*(.37+floor(float(i)/2.)*.105)+a*(uv.y+.22));
    float b=1.-smoothstep(.001,.009+.084*max(.0,uv.y+.22),beam);
    col+=mix(vec3(.043,.14,.39),vec3(.36,.037,.18),step(1.5,float(i)))*b*(1.-smoothstep(.04,.48,uv.y))*(.35+power);
  }
  gl_FragColor=vec4(col,1.);
}`,mw=`
varying vec2 st;
uniform mat4 viewToWorld;
uniform float aspect,fov,travel,flightX,ambient,lanternSky;
`+fw+`
void main(){
  vec2 uv=(st-.5)*vec2(aspect,1.);
  vec3 ray=mat3(viewToWorld)*vec3(uv*fov,-1.);
  if(lanternSky>0.){
    float depth=cameraPosition.y/max(.001,-ray.y);
    float edge=smoothstep(121.,181.,depth)*smoothstep(.0,.38,lanternSky);
    if(edge<=0.)discard;
    vec2 p=vec2(uv.x,ray.y);
    vec3 night=mix(vec3(.087,.069,.173),vec3(.009,.006,.056),smoothstep(-.29,.04,p.y));
    night*=.61+ambient;
    night+=vec3(.68,.74,1.)*(star(p,15.)+.48*star(p+6.,22.));
    vec2 q=uv-vec2(.311*aspect,.361);
    float moon=(1.-smoothstep(.058,.06,length(q)))*smoothstep(.044,.046,length(q-vec2(.026,.021)));
    night+=vec3(1.,.72,.34)*(moon*2.7+.135*exp(-length(q)*11.));
    gl_FragColor=vec4(night,edge);
    return;
  }
  float z=cameraPosition.z-ray.z*cameraPosition.y/min(-.001,ray.y);
  float edge=smoothstep(31.,56.,-z)*(1.-smoothstep(39.,56.,abs(flightX)));
  if(edge<=0.)discard;
  vec2 p=vec2(uv.x+.004*flightX,ray.y*.8);
  vec3 color=mix(vec3(.047,.059,.148),vec3(.009,.007,.058),smoothstep(-.39,-.04,p.y));
  color*=.65+ambient;
  for(int i=0;i<3;i++){
    float layer=float(i);
    float x=p.x+layer*.17+.0018*flightX;
    float wave=.057*sin(x*5.+layer)+.019*sin(x*13.+.034*flightX)+.009*cos(24.*x);
    float h=p.y+.19-.043*layer-wave;
    float curtain=smoothstep(-.021,.011,h)*exp(-max(h,0.)*(17.+layer*3.));
    float folds=.72+.21*sin(89.*x+wave*30.)+.07*cos(218.*x+wave*17.);
    vec3 tint=mix(vec3(.009,.39,.265),vec3(.177,.025,.42),.5*layer);
    color+=tint*folds*curtain*(.42+.32*sin(5.*x+layer*2.));
  }
  vec2 dome=vec2(p.x,(ray.y+.19)/fov);
  color+=vec3(.95,.88,1.)*star(dome,10.)+vec3(.52,.78,1.)*star(dome+13.,16.)*.68;
  vec2 q=dome-vec2(.506,.237);
  float moon=(1.-smoothstep(.084,.086,length(q)))*smoothstep(.074,.077,length(q-vec2(.033,.026)));
  color+=vec3(1.,.76,.39)*(moon*3.6+.24*exp(-length(q)*13.));
  gl_FragColor=vec4(color,edge);
}`,hw=`
uniform mat4 lightVP;
varying vec3 world,lightCoord;
void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  world=p.xyz; lightCoord=(lightVP*p).xyz*.5+.5;
  gl_Position=projectionMatrix*viewMatrix*p;
}`,gw=sw+`
uniform vec2 size;
uniform sampler2D mirror,pavement;
${ew}
varying vec3 world,lightCoord;
// Snow gets packed down on the stone setts. The pale lip left by
// shovelling catches exactly the same window projections as the lane.
vec3 snowLane(vec3 snow,vec2 p,vec2 uv){
  float edge=texture2D(pavement,uv).r;
  if(edge<.08)return snow;
  float drift=.041*sin(3.1*p.x+2.4*p.y)+.02*sin(8.*p.y-4.7*p.x);
  edge+=drift;
  vec2 tile=p*vec2(1.28,2.23);
  tile.x+=.5*mod(floor(tile.y),2.);
  float variance=hash(floor(tile));
  vec2 seam=abs(fract(tile)-.5);
  float mortar=smoothstep(.37,.5,max(seam.x,seam.y));
  vec3 slates=vec3(.77,.65,.59)*(.8+.32*variance-.23*mortar);
  // Radial brass and pale granite bands around the clock.
  float r=length(p-vec2(12.,-1.));
  float band=1.-smoothstep(.055,.14,min(abs(r-5.22),abs(r-5.64)));
  slates=mix(slates,vec3(1.67,1.23,.79),band);
  float bank=1.-smoothstep(.045,.22,abs(edge-.33));
  float cut=1.-smoothstep(.01,.09,abs(edge-.503));
  return snow*mix(vec3(1.+.63*bank-.29*cut),slates,smoothstep(.49,.65,edge-.055*variance));
}
void main(){
  vec2 uv=gl_FragCoord.xy/size;
  vec2 a=world.xz;
  vec3 v=normalize(cameraPosition-world);
  vec4 lightmap=texture2D(baked,surfaceUV(a));
  float sun=visibility(lightCoord);
  vec3 col;
  vec2 lightUV=surfaceUV(a);
  vec4 traced=texture2D(skyAccess,lightUV);
  vec3 received=traced.rgb*traced.rgb;
  if(winter){
    col=snowSurface(world,v,vec3(0,1,0),sun,lightmap,traced);
    if(tour)col=caveFloor(snowLane(col,a+surfaceOrigin,lightUV),a+surfaceOrigin,uv,v);
  }else{
    float ripple=hash(floor((a+surfaceOrigin)*vec2(4.,32.)));
    vec2 q=vec2(1.-uv.x,uv.y)+vec2(.003,.014)*(ripple-.5);
    vec3 reflected=vec3(0.);
    if(quality==2){
    reflected=texture2D(mirror,q).rgb*.4;
    for(int i=1;i<=3;i++){
      vec2 d=vec2(.001,.004)*float(i);
      reflected+=.1*(texture2D(mirror,q+d).rgb+texture2D(mirror,q-d).rgb);
    }
    }
    vec3 base=vec3(.061,.029,.102);
    if(tour){
      float edge=texture2D(pavement,lightUV).r;
      vec2 brick=(a+surfaceOrigin)*vec2(1.1,1.9);
      brick.x+=.5*mod(floor(brick.y),2.);
      vec2 seam=abs(fract(brick)-.5);
      float grout=smoothstep(.41,.5,max(seam.x,seam.y));
      vec3 stone=vec3(.23,.13,.19)*(.94+.13*hash(floor(brick))-.18*grout);
      float rim=1.-smoothstep(.025,.085,abs(edge-.53));
      base=mix(vec3(.027,.052,.077),stone,smoothstep(.4,.51,edge));
      base+=vec3(.35,.21,.09)*(rim+.38*(1.-smoothstep(.01,.06,abs(edge-.72))));
    }
    if(bulbOnly){
      gl_FragColor=vec4(.82*pointLights(world,vec3(0,1,0),v,base*1.94)*mix(.34,1.,lightmap.a)*mix(.3,1.,traced.a),1.);
      return;
    }
    col=ambient*base*(.51+.49*sun)+illuminate(world,vec3(0,1,0),v,base*1.94);
    if(mode!=0)col=col*.82+received*vec3(.83,.67,.96);
    if(endless)col+=lightmap.rgb*.58;
    col+=reflected*(.019+.063*pow(1.-v.y,3.))*(.74+.26*ripple);
    col*=mix(.34,1.,lightmap.a);
    if(mode!=0){
      col*=mix(.3,1.,traced.a);
      col+=indirect(world,vec3(0,1,0),vec3(.31,.16,.39),true);
    }
  }
  gl_FragColor=vec4(fogged(col,world),1.);
}`,_w=`
varying vec2 st;
uniform sampler2D src;
uniform vec2 stepUV;
uniform bool first;
void main(){
  vec2 d=stepUV*.67;
  vec3 a=(texture2D(src,st+d).rgb+texture2D(src,st-d).rgb+texture2D(src,st+vec2(d.x,-d.y)).rgb+texture2D(src,st+vec2(-d.x,d.y)).rgb)*.25;
  float m=max(a.r,max(a.g,a.b));
  if(first)a*=smoothstep(.68,1.62,m);
  gl_FragColor=vec4(a,1.);
}`,vw=`
varying vec2 st;
uniform float passage;
uniform sampler2D src,lensColor,scattering,b0,b1,b2,b3,b4,b5;
uniform bool bulbOnly;
void main(){
  vec3 glow=texture2D(b1,st).rgb*.25+texture2D(b2,st).rgb*.18+texture2D(b3,st).rgb*.21+texture2D(b4,st).rgb*.255+texture2D(b5,st).rgb*.315;
  vec4 blurred=texture2D(lensColor,st);
  vec3 c=mix(texture2D(src,st).rgb,blurred.rgb,blurred.a)+texture2D(scattering,st).rgb+glow*.31;
  c*=texture2D(scattering,st).a;
  if(bulbOnly)c=texture2D(src,st).rgb;
  c*= .86-.57*dot(st-.5,st-.5);
  c=max(c-.003,vec3(0.));
  c=(c*(2.1*c+.078))/(c*(2.07*c+.79)+.202);
  vec3 display=pow(clamp(c,0.,1.),vec3(.4545));
  float iris=smoothstep(0.,1.,passage*1.68-length(st-.5)*.96);
  gl_FragColor=vec4(mix(vec3(.038,.026,.092),display,iris),1.);
}`,yw=(e,t)=>new Cd({uniforms:t,vertexShader:dw,fragmentShader:e,depthTest:!1,depthWrite:!1}),bw=(e=!1)=>new hr(1,1,{type:T,depthBuffer:e});function xw(e){let r=new E0({canvas:e,powerPreference:`high-performance`,antialias:!1});if(!r.extensions.has(`EXT_color_buffer_float`))throw Error(`HDR rendering requires EXT_color_buffer_float.`);r.autoClear=!1,r.setClearColor(0,0),r.info.autoReset=!1;let i=new ep(40,1,10,230),a=i.clone(),o=new tp(-43,43,43,-43,.5,145),c=new hr(2048,2048);c.depthTexture=new _c(2048,2048);let l=bw(!0),u=bw(!0),d=Array.from({length:6},()=>bw());l.depthTexture=new _c(1,1);let p=new hr(1,1,{type:T,count:2,depthBuffer:!1});d[0].texture.generateMipmaps=!0,d[0].texture.minFilter=_;let m=new ep(65,1,.105,12),h=new hr(768,768);h.depthTexture=new _c(768,768);let g=new Ss(new Uint8Array([0,0,0,255]),1,1);g.needsUpdate=!0;let v,y={lanternSky:{value:0},passage:{value:1},flightX:{value:-56},endless:{value:!1},tour:{value:!1},scroll:{value:new U},surfaceOrigin:{value:new U},quality:{value:2},rideCenter:{value:new U(8,-9)},swingCenter:{value:new U(-31.9,-7.7)},midway:{value:0},shows:{value:Array.from({length:5},()=>new U)},riders:{value:new pr},clockCue:{value:0},winterCue:{value:new U},iceMirror:{value:!1},treeCue:{value:new U(-1,-10)},stacks:{value:Array.from({length:24},()=>new W)},mode:{value:0},sceneGI:{value:TC},trainGI:{value:TC},rideGI:{value:TC},floorBounce:{value:null},skyAccess:{value:null},fromPose:{value:new pr},toPose:{value:new pr},trainMix:{value:0},ridePose:{value:0},clustered:{value:!1},bulbOnly:{value:!1},lightCells:{value:null},lightPositions:{value:null},lightEnergy:{value:null},beamShadow:{value:h.depthTexture},beamVP:{value:new vr},swingPower:{value:0},swingAngle:{value:0},chairs:{value:Array.from({length:10},()=>new W)},cycle:{value:0},rideAngle:{value:0},winter:{value:!1},pavement:{value:g},baked:{value:null},fluxMap:{value:null},directionMap:{value:null},fieldRows:{value:4},ambient:{value:1},lighting:{value:!0},defocus:{value:!0},trainPos:{value:new W},answerBoost:{value:0},joints:{value:[]},power:{value:0},travel:{value:0},focusDepth:{value:97},aspect:{value:1},fov:{value:1},tilt:{value:0},viewToWorld:{value:i.matrixWorld},spotPos:{value:[new W,new W(1.1,.7,-15.5),new W(15,.7,-15.5)]},spotDir:{value:Array.from({length:3},()=>new W)},spotColor:{value:[new W(.68,.39,.13),new W,new W]},coach:{value:Array.from({length:4},()=>new W)},lamps:{value:Array.from({length:4},()=>new W)},shadowTex:{value:c.depthTexture},lightVP:{value:new vr},mirror:{value:u.texture},size:{value:new U}},b=new hr(1,1,{count:2,type:w,minFilter:f,magFilter:f});b.textures[0].format=F,b.textures[1].type=T;let x=new Cd({uniforms:y,vertexShader:aw,fragmentShader:cw,glslVersion:Tt}),S=new Cd({uniforms:y,vertexShader:aw,fragmentShader:uw}),C=yw(lw,{...y,surfaces:{value:b.textures[0]},colours:{value:b.textures[1]}});C.depthWrite=C.depthTest=!0;function E(e){let{kit:t,map:n}=wC(e);e||(ox(t),bx(t));let r=e?TS(t,y):null,i=new ta;t.finish(i,x);let a=p4(t,y),o=T4(t,a.mesh.geometry,y);return{kit:t,models:i,magic:r,lanterns:null,stars:mS(t,y),field:a,clusters:o,pavement:null,baked:n.texture(),direct:e?n.texture(!0):null}}let D=[],O=tw(y),{shell:k,flakes:A}=nw(y,u.texture),j=new cc,M=new vr,N=new mo(new W,n2.radius),ee=new mo(k.position,r2.radius),P=rw(y),te=iw(y),ne=pC(y),re=new Cd({uniforms:y,vertexShader:aw,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`,colorWrite:!1}),ie=bw(),I={value:new U},ae=new ys(new ud(320,320),new Cd({uniforms:{...y,size:I},vertexShader:hw,fragmentShader:gw,depthTest:!1,depthWrite:!1})),oe=new ys(ae.geometry,new Cd({uniforms:{size:y.size,src:{value:ie.texture}},vertexShader:`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D src;
      uniform vec2 size;
      void main(){gl_FragColor=texture2D(src,gl_FragCoord.xy/size);}`}));oe.rotation.x=ae.rotation.x=-Math.PI/2;let L=yw(pw,y),se,ce=yw(mw,y);ce.transparent=!0;let le=new ys(new ud(2,2),L);le.frustumCulled=!1;let ue=(e,t)=>{le.material=e,r.setRenderTarget(t),r.render(le,i)};function de(){r.setRenderTarget(ie);let e=i.aspect<1.2||i.aspect>3||y.tilt.value<.36;e&&r.clear(),r.render(ae,i),r.setRenderTarget(l),r.clear(),e&&!y.bulbOnly.value&&ue(L,l),r.render(oe,i),y.bulbOnly.value||(y.lanternSky.value>0&&ue(ce,l),y.tour.value&&y.winter.value&&r.render(se??=d4(y),i),Math.abs(y.flightX.value)<56&&ue(ce,l))}let fe=d.map((e,t)=>yw(_w,{src:{value:t?d[t-1].texture:l.texture},first:{value:t===1},stepUV:{value:new U}})),pe=yw(CC,{...y,src:{value:d[0].texture},depthMap:{value:l.depthTexture}});pe.glslVersion=Tt;let me=yw(vw,{passage:y.passage,bulbOnly:y.bulbOnly,lensColor:{value:p.textures[0]},scattering:{value:p.textures[1]},src:{value:l.texture},...Object.fromEntries(d.map((e,t)=>[`b`+t,{value:e.texture}]))});function he(){let t=Math.max(1,e.clientWidth),n=Math.max(1,e.clientHeight),a=Math.min(devicePixelRatio*1.35,Math.sqrt([144e4,225e4,32e5][y.quality.value]/(t*n)));r.setPixelRatio(a),r.setSize(t,n,!1),r.getDrawingBufferSize(y.size.value);let{x:o,y:s}=y.size.value;i.aspect=y.aspect.value=t/n,i.fov=2*Math.atan(Math.max(.177,.286/i.aspect))*180/Math.PI,y.fov.value=Math.tan(i.fov*Math.PI/360)*2,i.updateProjectionMatrix(),ie.setSize(Math.max(1,o>>1),Math.max(1,s>>1)),I.value.set(ie.width,ie.height),b.setSize(o,s),l.setSize(o,s),p.setSize(o>>1,s>>1),u.setSize(o>>1,s>>1),d.forEach((e,t)=>{e.setSize(Math.max(1,o>>t+1),Math.max(1,s>>t+1));let n=t?d[t-1]:l;fe[t].uniforms.stepUV.value.set(1/n.width,1/n.height)})}return he(),{render:function(e,f,_,w,T,F=2,ie=!1){ie&&(T=g2),y.quality.value!==F&&(y.quality.value=F,he()),v&&(T!==v.seed||f!==v.snow||ie!==v.journey.tour)&&(v.dispose(),v=void 0),T!==void 0&&!v&&(v=SC(T,f,x,y,ie));let I=v?.journey.at(e),ae=f?iv:rv,{kit:oe,models:L,magic:se,lanterns:ce,stars:le,field:ge,clusters:_e,pavement:ve,baked:ye,direct:be}=I?v.update(I):D[Number(f)]??=E(f),xe=I??ae,{point:Se}=xe;y.endless.value=!!I;let Ce=I&&ie?Math.min(I.id===0?I.d:1/0,I.id===vy(f).length-1?I.piece.length-I.d:1/0):1/0;y.passage.value=H.smoothstep(Ce,.8,6.9),y.tour.value=ie,y.scroll.value.set(I?.x??0,I?.z??0),I?.lights?y.treeCue.value.set(I.lights.turn,I.lights.age):I&&f&&(ie?I.id>1:v.journey.get(I.id-1).tree)?y.treeCue.value.set(4,10):y.treeCue.value.set(-1,-10),I?y.surfaceOrigin.value.set((I.piece.origin.x+I.x)%4096,I.piece.origin.z+I.z):y.surfaceOrigin.value.set(0,0),y.clockCue.value=(I?.metres??0)-106;let we=I?.piece.flight?100:-100;y.winterCue.value.set(I?.winter?.cave??we,I?.winter?.globe??we),y.rideCenter.value.set(8,-9),y.swingCenter.value.set(-31.9,-7.7),y.joints.value=oe.joints,y.mode.value=I?1:w?_===3?2:_:0,y.clustered.value=y.mode.value!==0&&_!==3&&(F>0||_===4),y.bulbOnly.value=_===4&&y.clustered.value,y.pavement.value=ve??g,y.baked.value=y.mode.value!==0&&be?be:ye,y.fieldRows.value=ge.rows,y.fluxMap.value=ge.volume.textures[0],y.directionMap.value=ge.volume.textures[1],y.winter.value=f,y.cycle.value=I?e%20/20:e/ae.duration,se?se.update(y.cycle.value,ge.mesh.geometry,y.mode.value!==0,I):oe.joints[11].makeTranslation(0,y.mode.value?0:-500,0),ce&&I&&ce.update(I,ge.mesh.geometry),r.info.reset();let Te=I?.d??ae.position(e);I?y.skyAccess.value=g:w&&EC(y,w,ae,Te),y.travel.value=I?I.metres%(Math.PI*40):Te,y.trainPos.value.copy(Se(Te));let Ee=I&&!f?v.animate(I,oe):null;y.midway.value=Ee?.current.zone??0,Ee&&(y.shows.value=Ee.shows),Ee&&y.riders.value.copy(Ee.riders),y.rideAngle.value=f?0:Ee?.angle??pv(Te).angle,y.power.value=f?0:Ee?.power??function(e,t){let{angle:n,rotor:r,power:i}=pv(t);return sx(e,n,r),i}(oe,Te);let et=f?null:Ee?.swing??Sx(Te);y.swingPower.value=et?.power??0,y.swingAngle.value=et?.angle??0,et&&(I||Tx(oe,et),y.chairs.value.forEach((e,t)=>e.set(0,-_x,0).applyMatrix4(oe.joints[13+t]))),fy(oe,Te,xe);for(let e=0;e<3;e++)y.lamps.value[e].set(0,2.17,0).applyMatrix4(oe.joints[2+e]);for(let e=0;e<4;e++)y.coach.value[e].set(0,1.39,0).applyMatrix4(oe.joints[e+6]);y.lamps.value[3].set(2.2,1.38,0).applyMatrix4(oe.joints[5]),y.spotPos.value[0].set(1.45,1.03,0).applyMatrix4(oe.joints[5]),y.spotDir.value[0].set(1,-.14,0).transformDirection(oe.joints[5]),y.spotDir.value[0].y-=.148,y.spotDir.value[0].normalize(),y.spotColor.value[0].set(f?1.18:.62,f?.516:.36,f?.096:.113),I?.flightX!=null&&y.spotColor.value[0].multiplyScalar(.22+.78*H.smoothstep(Math.abs(I.flightX),26,46)),m.position.copy(y.spotPos.value[0]),m.lookAt(m.position.clone().add(y.spotDir.value[0])),m.updateMatrixWorld(),y.beamVP.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);let tt=y.cycle.value*Math.PI*2,nt=!I&&(Te>64||Te<-23),rt=Number(nt),R=Math.sin(tt*5),it=y.spotPos.value[2],at=y.spotPos.value[1];at.set(1.1-21*rt,.7+8.2*rt,-15.5+5*rt),it.set(15-25*rt,.7+6.4*rt,-15.5+9*rt),y.spotDir.value[1].set(.48+.64*R,.28-1.47*rt,1).normalize(),y.spotDir.value[2].set(-.48+.64*Math.sin(tt*5+1.3),.28-1.32*rt,1-1.62*rt).normalize();let ot=nt?Te>0?(Te-64)/14:(-23-Te)/16:Te>0?(64-Te)/11:(23+Te)/11,z=f?0:I?y.power.value:Math.min(1,Math.max(0,ot))*(nt?.87:1);if(Ee&&I){let{zone:e,radius:t}=Ee.current,n=Ee.current.z-I.z,r=Ee.current.x-I.x;if(at.set(r-6,.7,n-6),it.set(r+6,.7,n-6),ie&&(z=Ee.current.name===`sizzler`?z*Ee.gain:0),Ee.current.name===`track`)at.set(r-9,.42,13),it.set(r+9,.42,13),y.spotDir.value[1].subVectors(Se(Te+2),at).normalize(),y.spotDir.value[2].subVectors(Se(Te-2),it).normalize(),z=Ee.gain*.78;else if(e>=10){let i=t*.62,a=e===11?3:e===14?11:7,o=2.6*Math.sin(Ee.t*Math.PI*6);at.set(r-i,.7,n+i),it.set(r+i,.7,n+i),y.spotDir.value[1].set(i+o,a,-i).normalize(),y.spotDir.value[2].set(-i+o,a,-i).normalize(),z=Ee.gain*.84}}y.spotColor.value[1].set(.52,.019,.171).multiplyScalar(z),y.spotColor.value[2].set(.013,.255,.58).multiplyScalar(z);let st=Se(Te-4).add(Se(Te+4)).add(Se(Te)).multiplyScalar(1/3),ct=f||I?0:1-H.smoothstep(Math.abs(ae.wrap(Te+21)),1,24),lt=st.x*.258-(et?.follow??0)*15.7,ut=Ee?.current.name===`wheel`&&I?.id===0?H.smoothstep(-I.x,0,28):0,dt=Ee?1-H.smoothstep(Ee.wheelDistance,13,42)*(1-ut):0,ft=I?.piece.feature?.name===`swing`?1-H.smoothstep(Math.abs(I.x),4,28):0,pt=I?.piece.element,mt=I&&pt?1-H.smoothstep(Math.abs(I.x),8,25):0,ht=I?.lights&&I.id===0?H.smoothstep(-I.x,2,28):0,gt=I?.lights?1-H.smoothstep(I.id===0?I.x:Math.abs(I.x),6,28):0,_t=I?.lights?H.smoothstep(I.lights.turn,1.1,vv.turns):0,vt=dt+ft+mt+gt,yt=I?.flightX;y.flightX.value=yt??-56;let bt=yt==null?0:1-H.smoothstep(Math.abs(yt),39,56),xt=I?.view?0:I?(3.7+st.x*.14)*(1-.87*vt)+.13*ft*st.x+13.5*ut+12.8*ht+.85*bt:H.lerp(lt,-10.1,ct),St=I?.view?.zoom??1+.17*ct+.038*dt-.113*ft+.055*ut-(pt===`topHat`?.08:.19)*mt+.03*gt+.084*ht-.402*bt;y.focusDepth.value=97*St;let Ct=I?-5+.18*(st.z-6):-8+.237*(st.z+8),wt=H.lerp(n,st.z,.11),Tt=H.lerp(H.lerp(Ct,wt,ft),t,dt),Et=I?.view?-8:H.lerp(H.lerp(Tt+9*mt,vv.z,gt),st.z,bt),en=H.lerp(2.28+.24*st.y,5.3+.16*st.y,ft),tn=pt===`topHat`?10:pt===`heartline`?4:7.4,nn=H.lerp(H.lerp(en,s,dt),tn,mt),rn=bt?(st.y+Se(Te+9).y)*.5+1.6:0,an=I?.view?.y??H.lerp(H.lerp(nn,8.7+2.74*_t,gt),rn,bt),on=I?.winter?1-H.smoothstep(Math.abs(I.winter.cave),9,39):0,sn=I?.view?.festival??0,B=I?.view?.sky??0;y.lanternSky.value=B;let V=48-20*on-6*sn-38*B+(ie?6*(1-bt):0)-bt*(12+18*H.smoothstep(rn,4,18)),cn=12+36*on+54*sn,ln=xt-cn*St,un=an+V*St,dn=Et+Math.sqrt(9504-V*V-cn*cn)*St;i.position.set(ln,un,dn),i.lookAt(xt,an,Et),y.tilt.value=V/Math.sqrt(9360-V*V);let fn=!1;if(y.iceMirror.value=!1,f&&ie){i.updateMatrixWorld(),j.setFromProjectionMatrix(M.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse));let{x:e,y:t}=y.surfaceOrigin.value;N.center.set(n2.x-e,0,n2.z-t),O.position.copy(N.center),k.position.set(r2.x-e,r2.y,r2.z-t),A.position.copy(k.position),fn=j.intersectsSphere(ee),y.iceMirror.value=F===2&&j.intersectsSphere(N)}return a.copy(i),a.position.y=-un,a.up.y=-1,a.lookAt(xt,-an,Et),o.position.set(35,50,34),o.lookAt(0,0,-8),o.updateMatrixWorld(),y.lightVP.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),_e.update(y.clustered.value,F===1&&!y.bulbOnly.value),y.clustered.value&&(r.setRenderTarget(_e.lights),r.render(_e.mesh,i),ue(_e.gather,_e.ordered)),y.bulbOnly.value||(r.setRenderTarget(ge.volume),r.clear(),y.lighting.value&&r.render(ge.mesh,i),r.setRenderTarget(c),r.clear(),L.overrideMaterial=re,r.render(L,o),y.lighting.value&&F>0&&(r.setRenderTarget(h),r.clear(),r.render(L,m)),L.overrideMaterial=null,(!f&&F===2||y.iceMirror.value)&&(r.setRenderTarget(u),r.clear(),L.overrideMaterial=S,r.render(L,a),L.overrideMaterial=null,y.mode.value&&r.render(le,a))),r.setRenderTarget(b),r.clear(),r.render(L,i),de(),ue(C,l),y.bulbOnly.value?(ue(me,null),I):(ce&&r.render(ce.mesh,i),y.mode.value&&r.render(le,i),se&&y.mode.value&&r.render(se.mesh,i),yt!=null&&r.render(ne,i),I?.lights&&I.lights.age>=0&&I.lights.age<2.8&&r.render(te,i),f&&ie&&I?.winter&&r.render(O,i),fn&&(r.render(A,i),F>0&&(ue(fe[0],u),r.setRenderTarget(l)),r.render(k,i)),f&&r.render(P,i),d.forEach((e,t)=>ue(fe[t],e)),ue(pe,p),ue(me,null),I)},resize:he,boost:y.answerBoost,ambient:y.ambient,lighting:y.lighting,defocus:y.defocus}}var Sw=e=>document.getElementById(e),Cw=document.querySelector(`canvas`),ww=Sw(`status`),Tw=document.querySelectorAll(`[data-world]`),Ew=document.querySelector(`small`),eT=Sw(`ambient`),tT=Sw(`quality`),nT=new e,rT=location.hash===`#lapland`,iT=v2,aT=0,oT=0,sT=!0;function cT(){let e=rT?`Twilight Lapland`:`Midnight Midway`;Tw.forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.world===`lapland`===rT))),Ew.textContent=e,document.title=`Keep it going! · `+e,Cw.setAttribute(`aria-label`,rT?`A Christmas sleigh coaster in a snowy village`:`A toy rollercoaster at a night fairground`)}function lT(){rT=location.hash===`#lapland`,iT=v2,aT=-y2(rT).start,oT=0,sT=!0,cT()}var uT=function(e){let t=n4(t4),n=w2(t?.tables),r=Number.isInteger(t?.level)&&S2[t.level]?Number(t.level):2,i=t?.sound!==!1,a=()=>r4(t4,{tables:n,level:r,sound:i}),o=e4(`setup`),s=e4(`break`),c=e4(`challenge`),l=e4(`sum`),u=e4(`keypad`),d=e4(`charge`),f=d.parentElement,p=e4(`power`),m=e4(`metres`),h=e4(`prompt`),g=new E2(n,r),_;function v(e){if(!i||!window.AudioContext)return;let t=_??=new AudioContext;t.state===`suspended`&&t.resume();let n=523.25*2**([0,2,4,7,9][(g.streak-1)%5]/12);for(let[r,i]of(e?[n,n*1.5]:[246,196]).entries()){let e=t.createOscillator(),n=t.createGain(),a=t.currentTime+r*.078;e.frequency.value=i,n.gain.setValueAtTime(0,a),n.gain.linearRampToValueAtTime(.064,a+.012),n.gain.exponentialRampToValueAtTime(1e-4,a+.35),e.connect(n).connect(t.destination),e.start(a),e.stop(a+.38)}}let y=e4(`sound`);y.setAttribute(`aria-pressed`,String(i)),y.onclick=()=>{i=!i,y.setAttribute(`aria-pressed`,String(i)),a()};function b(){let[e,t]=g.shown;e4(`factors`).textContent=e+` × `+t+` =`,e4(`answer`).textContent=g.digits||`?`,c.dataset.feedback=g.feedback;let n=u.hidden?`Type the answer to start`:`Tap the answer to start`;h.textContent=g.feedback===`correct`?`⚡ Boost!`:g.feedback===`retry`?`Try again`:g.state===`ready`?n:g.answer.length===3?`Check your answer`:``,e4(`solved`).textContent=String(g.correct),e4(`streak`).textContent=String(g.streak)}function x(e){u.hidden=!e,l.setAttribute(`aria-expanded`,String(e)),l.title=e?`Hide number pad`:`Show number pad`,b()}l.onclick=()=>{S.matches||x(!!u.hidden)};for(let e of[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`Backspace`,`0`,`Enter`]){let t=document.createElement(`button`);t.textContent=e===`Backspace`?`⌫`:e===`Enter`?`✓`:e,t.setAttribute(`aria-label`,e===`Enter`?`Submit answer`:e===`Backspace`?`Delete digit`:e),t.onclick=()=>{w(e),t.blur()},u.append(t)}let S=matchMedia(`(pointer: coarse), (max-width: 800px), (max-height: 540px) and (max-width: 1000px)`);function C(){document.body.classList.toggle(`touch`,S.matches),l.toggleAttribute(`disabled`,S.matches),x(S.matches),S.matches&&l.removeAttribute(`title`)}C(),S.onchange=C;function w(e){if(s.open||o.open)return;document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur();let t=g.state===`ready`,n=g.input(e);n===`correct`&&t&&(document.body.dataset.ride=`riding`,P(0)),b(),n&&v(n===`correct`)}let T=e4(`difficulty`);S2.forEach((e,t)=>T.add(new Option(e,String(t))));let E=x2.map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.textContent=e+`×`,t.onclick=()=>{t.setAttribute(`aria-pressed`,String(t.getAttribute(`aria-pressed`)!==`true`)),O()},e4(`tables`).append(t),t});function D(){return x2.filter(e=>E[e-1].getAttribute(`aria-pressed`)===`true`)}function O(){let e=!D().length;e4(`saveTables`).disabled=e,e4(`setupHelp`).textContent=e?`Choose at least one table.`:`The harder the ride, the faster you lose momentum.`}function k(e){E.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(e.includes(n+1)))),O()}document.querySelectorAll(`[data-preset]`).forEach(e=>{e.onclick=()=>k(e.dataset.preset===`all`?x2:e.dataset.preset===`easy`?[2,5,10]:[])}),e4(`chooseTables`).onclick=()=>{k(n),T.value=String(r),o.showModal()},e4(`dismiss`).onclick=()=>o.close(),e4(`mathSetup`).onsubmit=e=>{e.preventDefault(),D().length&&(n=D(),r=Number(T.value),a(),A())};function A(){o.close(),s.close(),M=0,m.textContent=`0 m`,document.body.dataset.ride=`ready`,c.classList.remove(`low`),p.classList.remove(`low`),e4(`powerLabel`).textContent=`Momentum`,e(),g=new E2(n,r),b()}function j(e){let t=g.state===`over`,i=`keep-going-tour-best-`+r+`-`+n.join(`-`),a=Number(n4(i))||0,o=Math.max(e,a);t&&o>a&&r4(i,o),e4(`breakTitle`).textContent=t?`You rode `+e.toLocaleString()+` m`:`Ride paused`;let[c,l]=g.shown;e4(`summary`).textContent=t?`The train stopped. `+c+` × `+l+` = `+c*l+`.`:S2[r]+` · `+e.toLocaleString()+` m`,e4(`total`).textContent=String(g.correct),e4(`bestStreak`).textContent=String(g.bestStreak),e4(`score`).textContent=g.score.toLocaleString(),e4(`record`).textContent=t&&e>a?`New distance record!`:`Best distance · `+a.toLocaleString()+` m`,e4(`continue`).textContent=t?`Play again`:`Resume`,e4(`restart`).hidden=t,s.showModal(),e4(`continue`).focus()}let M=0;function N(){g.state===`riding`&&(g.pause(),j(M))}function ee(){s.close(),g.resume()}e4(`hold`).onclick=N,e4(`continue`).onclick=()=>g.state===`over`?A():ee(),e4(`restart`).onclick=A,e4(`leave`).onclick=A,s.oncancel=e=>{e.preventDefault(),g.state===`paused`?ee():A()},document.addEventListener(`visibilitychange`,()=>{document.hidden&&N()}),window.addEventListener(`keydown`,e=>{e.metaKey||e.altKey||e.ctrlKey||e.repeat||o.open||(e.key===`Enter`||e.key===` `)&&e.target instanceof HTMLButtonElement||(e.key.toLowerCase()===`p`||e.key===` `?(e.preventDefault(),g.state===`paused`?ee():N()):!s.open&&(/^\d$/.test(e.key)||[`Escape`,`Backspace`,`Enter`].includes(e.key))&&(e.preventDefault(),w(e.key)))});function P(e){if(g.state!==`riding`&&g.state!==`over`)return;M=Math.max(0,Math.floor(e));let t=M.toLocaleString()+` m`;m.textContent!==t&&(m.textContent=t);let n=String(Math.round(g.momentum*100));f.getAttribute(`aria-valuenow`)!==n&&(f.setAttribute(`aria-valuenow`,n),d.style.transform=`scaleX(`+g.momentum+`)`);let r=g.remaining<3;p.classList.contains(`low`)!==r&&(p.classList.toggle(`low`,r),c.classList.toggle(`low`,r),e4(`powerLabel`).textContent=r?`Boost now!`:`Momentum`),g.state===`over`&&!s.open&&j(M)}return{reset:A,advance:function(e){let t=g.feedback,n=g.shown,r=g.advance(e);return(t!==g.feedback||n!==g.shown)&&b(),r},update:P,get boost(){return g.boost},get waiting(){return o.open||s.open}}}(lT);lT(),Tw.forEach(e=>e.onclick=()=>{location.hash=e.dataset.world}),window.addEventListener(`hashchange`,uT.reset);var dT=Sw(`full`);async function fT(){try{document.fullscreenElement?await document.exitFullscreen():document.fullscreenEnabled&&await document.documentElement.requestFullscreen()}catch{dT.title=`Full screen unavailable in this browser`}}dT.onclick=fT,dT.hidden=!document.fullscreenEnabled,document.onfullscreenchange=()=>dT.setAttribute(`aria-label`,document.fullscreenElement?`Exit full screen`:`Full screen`),window.addEventListener(`keydown`,e=>{uT.waiting||e.code!==`KeyF`||e.altKey||e.metaKey||e.ctrlKey||e.repeat||fT()}),document.onvisibilitychange=()=>{oT=0};try{let e=xw(Cw);function t(){nT.reset(tT.value===`auto`?document.body.classList.contains(`touch`)?1:2:Number(tT.value)),sT=!0}t(),tT.onchange=t;function n(){e.ambient.value=eT.valueAsNumber/100;let t=eT.value+`%`;Sw(`level`).value=t,eT.setAttribute(`aria-valuetext`,t),sT=!0}eT.oninput=n,n(),new ResizeObserver(()=>{e.resize(),oT=0,sT=!0}).observe(Cw);function r(t){if(!uT.waiting){let e=oT?Math.min(.1,(t-oT)/1e3):0,n=uT.advance(e);if(n>0){tT.value===`auto`&&nT.observe(t-oT),iT+=n;let e=y2(rT);iT>=e.duration&&(aT+=e.length,iT-=e.duration,rT=!rT,history.replaceState(null,``,rT?`#lapland`:`#fairground`),cT()),sT=!0}}if(oT=uT.waiting?0:t,sT){e.boost.value=uT.boost;let t=e.render(iT,rT,2,void 0,void 0,nT.level,!0);uT.update(aT+t.metres);let n=t.piece.flight?`Reindeer flight`:t.piece.tree?`Starlight spiral`:rT?`Twilight Lapland`:`Midnight Midway`;Ew.textContent!==n&&(Ew.textContent=n);let r=`Auto · `+[`Eco`,`Balanced`,`High`][nT.level];tT.options[0].text!==r&&(tT.options[0].text=r),ww.hidden=!0,sT=!1}requestAnimationFrame(r)}requestAnimationFrame(r)}catch(e){ww.textContent=`This game needs WebGL 2 with HDR. Enable graphics acceleration and reload.`,console.error(e)}