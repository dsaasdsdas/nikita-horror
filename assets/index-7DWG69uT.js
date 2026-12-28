const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/farm-TSB5UahM.js","assets/house-furniture-CGl9KfBj.js","assets/night-maps-CcOG2j1P.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,A=1031,j=1033,M=33776,N=33777,te=33778,P=33779,ne=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,F=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,I=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,je=36286,Me=2300,L=2301,Ne=2302,Pe=2303,Fe=2400,R=2401,Ie=2402,Le=2500,Re=3200,ze=`srgb`,Be=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=35048,Ke=2e3;function qe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Je(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ye(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Xe(){let e=Ye(`canvas`);return e.style.display=`block`,e}var Ze={};function Qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function z(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=z(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function $e(...e){e=z(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Ze||(Ze[t]=!0,B(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=1234567,ot=Math.PI/180,st=180/Math.PI;function V(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function ct(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function H(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ut(e,t,n){return e===t?0:(n-e)/(t-e)}function dt(e,t,n){return(1-n)*e+n*t}function ft(e,t,n,r){return dt(e,t,1-Math.exp(-n*r))}function pt(e,t=1){return t-Math.abs(lt(e,t*2)-t)}function mt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function gt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function _t(e,t){return e+Math.random()*(t-e)}function vt(e){return e*(.5-Math.random())}function yt(e){e!==void 0&&(at=e);let t=at+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bt(e){return e*ot}function xt(e){return e*st}function St(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ct(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function wt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Tt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Et(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dt(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ot(e,t){if(t.constructor===Float32Array)return e;let n=Et(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var kt={DEG2RAD:ot,RAD2DEG:st,generateUUID:V,clamp:ct,euclideanModulo:lt,mapLinear:H,inverseLerp:ut,lerp:dt,damp:ft,pingpong:pt,smoothstep:mt,smootherstep:ht,randInt:gt,randFloat:_t,randFloatSpread:vt,seededRandom:yt,degToRad:bt,radToDeg:xt,isPowerOfTwo:St,ceilPowerOfTwo:Ct,floorPowerOfTwo:wt,setQuaternionFromProperEuler:Tt,normalize:Ot,denormalize:Dt},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jt.copy(this).projectOnVector(e),this.sub(jt)}reflect(e){return this.sub(jt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jt=new W,Mt=new At,Nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Pt.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Pt.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Pt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pt=new Nt,Ft=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),It=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lt(){let e={enabled:!0,workingColorSpace:Be,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Bt(e.r),e.g=Bt(e.g),e.b=Bt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Be]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Ft,fromXYZ:It,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Ft,fromXYZ:It,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var Rt=Lt();function zt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Bt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Vt,Ht=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vt===void 0&&(Vt=Ye(`canvas`)),Vt.width=e.width,Vt.height=e.height;let t=Vt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Vt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ye(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=zt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(zt(t[e]/255)*255):t[e]=zt(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ut=0,Wt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ut++}),this.uuid=V(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Gt(r[t].image)):e.push(Gt(r[t]))}else e=Gt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Gt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ht.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Kt=0,qt=new W,Jt=class e extends rt{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=V(),this.name=``,this.source=new Wt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qt).x}get height(){return this.source.getSize(qt).y}get depth(){return this.source.getSize(qt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=300,Jt.DEFAULT_ANISOTROPY=1;var Yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Jt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Wt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Zt=class extends Xt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qt=class extends Jt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$t=class extends Jt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},en=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/tn.setFromMatrixColumn(e,0).length(),i=1/tn.setFromMatrixColumn(e,1).length(),a=1/tn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rn,e,an)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),on.crossVectors(n,cn),on.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),on.crossVectors(n,cn)),on.normalize(),sn.crossVectors(cn,on),r[0]=on.x,r[4]=sn.x,r[8]=cn.x,r[1]=on.y,r[5]=sn.y,r[9]=cn.y,r[2]=on.z,r[6]=sn.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],A=r[10],j=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*ee+c*M,i[4]=a*S+o*E+s*k+c*N,i[8]=a*C+o*D+s*A+c*te,i[12]=a*w+o*O+s*j+c*P,i[1]=l*x+u*T+d*ee+f*M,i[5]=l*S+u*E+d*k+f*N,i[9]=l*C+u*D+d*A+f*te,i[13]=l*w+u*O+d*j+f*P,i[2]=p*x+m*T+h*ee+g*M,i[6]=p*S+m*E+h*k+g*N,i[10]=p*C+m*D+h*A+g*te,i[14]=p*w+m*O+h*j+g*P,i[3]=_*x+v*T+y*ee+b*M,i[7]=_*S+v*E+y*k+b*N,i[11]=_*C+v*D+y*A+b*te,i[15]=_*w+v*O+y*j+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=tn.set(r[0],r[1],r[2]).length(),o=tn.set(r[4],r[5],r[6]).length(),s=tn.set(r[8],r[9],r[10]).length();i<0&&(a=-a),nn.copy(this);let c=1/a,l=1/o,u=1/s;return nn.elements[0]*=c,nn.elements[1]*=c,nn.elements[2]*=c,nn.elements[4]*=l,nn.elements[5]*=l,nn.elements[6]*=l,nn.elements[8]*=u,nn.elements[9]*=u,nn.elements[10]*=u,t.setFromRotationMatrix(nn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},tn=new W,nn=new en,rn=new W(0,0,0),an=new W(1,1,1),on=new W,sn=new W,cn=new W,ln=new en,un=new At,dn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ct(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ct(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ln.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ln,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return un.setFromEuler(this),this.setFromQuaternion(un,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER=`XYZ`;var fn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pn=0,mn=new W,hn=new At,gn=new en,_n=new W,vn=new W,yn=new W,bn=new At,xn=new W(1,0,0),Sn=new W(0,1,0),G=new W(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},Dn=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pn++}),this.uuid=V(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new dn,r=new At,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new en},normalMatrix:{value:new Nt}}),this.matrix=new en,this.matrixWorld=new en,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.multiply(hn),this}rotateOnWorldAxis(e,t){return hn.setFromAxisAngle(e,t),this.quaternion.premultiply(hn),this}rotateX(e){return this.rotateOnAxis(xn,e)}rotateY(e){return this.rotateOnAxis(Sn,e)}rotateZ(e){return this.rotateOnAxis(G,e)}translateOnAxis(e,t){return mn.copy(e).applyQuaternion(this.quaternion),this.position.add(mn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xn,e)}translateY(e){return this.translateOnAxis(Sn,e)}translateZ(e){return this.translateOnAxis(G,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_n.copy(e):_n.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(vn,_n,this.up):gn.lookAt(_n,vn,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),hn.setFromRotationMatrix(gn),this.quaternion.premultiply(hn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?($e(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):$e(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,e,yn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,bn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Dn.DEFAULT_UP=new W(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var K=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},On={type:`move`},kn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(On)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},An={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},jn={h:0,s:0,l:0},Mn={h:0,s:0,l:0};function Nn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Pn=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Rt.workingColorSpace){if(e=lt(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Nn(i,r,e+1/3),this.g=Nn(i,r,e),this.b=Nn(i,r,e-1/3)}return Rt.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=An[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}copyLinearToSRGB(e){return this.r=Bt(e.r),this.g=Bt(e.g),this.b=Bt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return Rt.workingToColorSpace(Fn.copy(this),e),Math.round(ct(Fn.r*255,0,255))*65536+Math.round(ct(Fn.g*255,0,255))*256+Math.round(ct(Fn.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,i=Fn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=ze){Rt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Mn);let n=dt(jn.h,Mn.h,t),r=dt(jn.s,Mn.s,t),i=dt(jn.l,Mn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Pn;Pn.NAMES=An;var In=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new Pn(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new W,zn=new W,Bn=new W,Vn=new W,Hn=new W,Un=new W,Wn=new W,Gn=new W,Kn=new W,qn=new W,Jn=new Yt,Yn=new Yt,Xn=new Yt,Zn=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rn.subVectors(r,t),zn.subVectors(n,t),Bn.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(zn),s=Rn.dot(Bn),c=zn.dot(zn),l=zn.dot(Bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vn.x),s.addScaledVector(a,Vn.y),s.addScaledVector(o,Vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jn.setScalar(0),Yn.setScalar(0),Xn.setScalar(0),Jn.fromBufferAttribute(e,t),Yn.fromBufferAttribute(e,n),Xn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jn,i.x),a.addScaledVector(Yn,i.y),a.addScaledVector(Xn,i.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),zn.subVectors(e,t),Rn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Rn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hn.subVectors(r,n),Un.subVectors(i,n),Gn.subVectors(e,n);let s=Hn.dot(Gn),c=Un.dot(Gn);if(s<=0&&c<=0)return t.copy(n);Kn.subVectors(e,r);let l=Hn.dot(Kn),u=Un.dot(Kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Hn,a);qn.subVectors(e,i);let f=Hn.dot(qn),p=Un.dot(qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,er):er.fromBufferAttribute(r,t),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),lr.subVectors(this.max,cr),nr.subVectors(e.a,cr),rr.subVectors(e.b,cr),ir.subVectors(e.c,cr),ar.subVectors(rr,nr),or.subVectors(ir,rr),sr.subVectors(nr,ir);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-sr.z,sr.y,ar.z,0,-ar.x,or.z,0,-or.x,sr.z,0,-sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-sr.y,sr.x,0];return!fr(t,nr,rr,ir,lr)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,nr,rr,ir,lr))?!1:(ur.crossVectors(ar,or),t=[ur.x,ur.y,ur.z],fr(t,nr,rr,ir,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new W,new W,new W,new W,new W,new W,new W,new W],er=new W,tr=new Qn,nr=new W,rr=new W,ir=new W,ar=new W,or=new W,sr=new W,cr=new W,lr=new W,ur=new W,dr=new W;function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dr.fromArray(e,a);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),s=t.dot(dr),c=n.dot(dr),l=r.dot(dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new W,mr=new U,hr=0,gr=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:Et(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.array):Math.round(e*t)}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yr=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},br=new Qn,xr=new W,Sr=new W,Cr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Sr)),this.expandByPoint(xr.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=0,Tr=new en,Er=new Dn,Dr=new W,Or=new Qn,kr=new Qn,Ar=new W,jr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=V(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(qe(e)?vr:_r)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Nt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,n){return Tr.makeTranslation(e,t,n),this.applyMatrix4(Tr),this}scale(e,t,n){return Tr.makeScale(e,t,n),this.applyMatrix4(Tr),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,Or.min),this.boundingBox.expandByPoint(Ar),Ar.addVectors(this.boundingBox.max,Or.max),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(Or.min),this.boundingBox.expandByPoint(Or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)$e(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(Or.min,kr.min),Or.expandByPoint(Ar),Ar.addVectors(Or.max,kr.max),Or.expandByPoint(Ar)):(Or.expandByPoint(kr.min),Or.expandByPoint(kr.max))}Or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ar));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ar.fromBufferAttribute(a,t),o&&(Dr.fromBufferAttribute(e,t),Ar.add(Dr)),r=Math.max(r,n.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=We,this.updateRanges=[],this.version=0,this.uuid=V()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Nr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Nr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=V()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Pr=new W,Fr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Et(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix4(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyNormalMatrix(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.transformDirection(e),this.setXYZ(t,Pr.x,Pr.y,Pr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new gr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Dt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ot(e,this.data.array):Math.round(e*t)}},Ir=new W,Lr=new W,Rr=new Nt,zr=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ir.subVectors(n,t).cross(Lr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Ir),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rr.getNormalMatrix(e),r=this.coplanarPoint(Ir).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Br=0,Vr=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Br++}),this.uuid=V(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pn(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pn().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new zr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Hr=class extends Vr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Pn(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ur,Wr=new W,Gr=new W,Kr=new W,qr=new U,Jr=new U,Yr=new en,Xr=new W,Zr=new W,Qr=new W,$r=new U,ei=new U,ti=new U,ni=class extends Dn{constructor(e=new Hr){if(super(),this.isSprite=!0,this.type=`Sprite`,Ur===void 0){Ur=new jr;let e=new Mr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Ur.setIndex([0,1,2,0,2,3]),Ur.setAttribute(`position`,new Fr(e,3,0,!1)),Ur.setAttribute(`uv`,new Fr(e,2,3,!1))}this.geometry=Ur,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&$e(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Gr.setFromMatrixScale(this.matrixWorld),Yr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Kr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ri(Xr.set(-.5,-.5,0),Kr,a,Gr,r,i),ri(Zr.set(.5,-.5,0),Kr,a,Gr,r,i),ri(Qr.set(.5,.5,0),Kr,a,Gr,r,i),$r.set(0,0),ei.set(1,0),ti.set(1,1);let o=e.ray.intersectTriangle(Xr,Zr,Qr,!1,Wr);if(o===null&&(ri(Zr.set(-.5,.5,0),Kr,a,Gr,r,i),ei.set(0,1),o=e.ray.intersectTriangle(Xr,Qr,Zr,!1,Wr),o===null))return;let s=e.ray.origin.distanceTo(Wr);s<e.near||s>e.far||t.push({distance:s,point:Wr.clone(),uv:Zn.getInterpolation(Wr,Xr,Zr,Qr,$r,ei,ti,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ri(e,t,n,r,i,a){qr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Jr.copy(qr):(Jr.x=a*qr.x-i*qr.y,Jr.y=i*qr.x+a*qr.y),e.copy(t),e.x+=Jr.x,e.y+=Jr.y,e.applyMatrix4(Yr)}var ii=new W,ai=new W,oi=new W,si=new W,ci=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ai.copy(e).add(t).multiplyScalar(.5),oi.copy(t).sub(e).normalize(),si.copy(this.origin).sub(ai);let i=e.distanceTo(t)*.5,a=-this.direction.dot(oi),o=si.dot(this.direction),s=-si.dot(oi),c=si.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ai).addScaledVector(oi,d),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,A,j,M;if(y>=b&&y>=x?(w=s,D=u,k=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,A=_,j=v):(S=l,C=c,T=f,E=d,O=h,ee=m,A=v,j=_)):b>=x?(w=c,D=d,k=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,A=v,j=g):(S=s,C=l,T=u,E=f,O=p,ee=h,A=g,j=v)):(w=l,D=f,k=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,A=g,j=_):(S=c,C=s,T=d,E=u,O=m,ee=p,A=_,j=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,ne=T-N*D,re=E-te*D,ie=O-N*k,ae=ee-te*k,oe=A-N*M,se=j-te*M,ce=oe*ae-se*ie,F=ne*se-re*oe,le=ie*re-ae*ne;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=P*(ce*D+F*k+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},li=class extends Vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Pn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ui=new en,di=new ci,fi=new Cr,pi=new W,mi=new W,hi=new W,gi=new W,_i=new W,vi=new W,yi=new W,bi=new W,q=class extends Dn{constructor(e=new jr,t=new li){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){vi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(_i.fromBufferAttribute(s,e),a?vi.addScaledVector(_i,r):vi.addScaledVector(_i.sub(t),r))}t.add(vi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fi.copy(n.boundingSphere),fi.applyMatrix4(i),di.copy(e.ray).recast(e.near),fi.containsPoint(di.origin)===!1&&(di.intersectSphere(fi,pi)===null||di.origin.distanceToSquared(pi)>(e.far-e.near)**2)||(ui.copy(i).invert(),di.copy(e.ray).applyMatrix4(ui),(n.boundingBox===null||di.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Si(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Si(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Si(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Si(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function xi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;bi.copy(s),bi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(bi);return l<n.near||l>n.far?null:{distance:l,point:bi.clone(),object:e}}function Si(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,mi),e.getVertexPosition(c,hi),e.getVertexPosition(l,gi);let u=xi(e,t,n,r,mi,hi,gi,yi);if(u){let e=new W;Zn.getBarycoord(yi,mi,hi,gi,e),i&&(u.uv=Zn.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=Zn.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=Zn.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};Zn.getNormal(mi,hi,gi,t.normal),u.face=t,u.barycoord=e}return u}var Ci=new Yt,wi=new Yt,Ti=new Yt,Ei=new Yt,Di=new en,Oi=new W,ki=new Cr,Ai=new en,ji=new ci,Mi=class extends q{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new en,this.bindMatrixInverse=new en,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Oi),this.boundingBox.expandByPoint(Oi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cr),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,Oi),this.boundingSphere.expandByPoint(Oi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(r),e.ray.intersectsSphere(ki)!==!1&&(Ai.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Ai),(this.boundingBox===null||ji.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ji)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;wi.fromBufferAttribute(r.attributes.skinIndex,e),Ti.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Ci.copy(t),t.set(0,0,0,0)):(Ci.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ci.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=Ti.getComponent(e);if(r!==0){let i=wi.getComponent(e);Di.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Ei.copy(Ci).applyMatrix4(Di),r)}}return t.isVector4&&(t.w=Ci.w),t.applyMatrix4(this.bindMatrixInverse)}},Ni=class extends Dn{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Pi=class extends Jt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fi=new en,Ii=new en,Li=class e{constructor(e=[],t=[]){this.uuid=V(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new en)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new en;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Ii;Fi.multiplyMatrices(i,t[r]),Fi.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Pi(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new Ni),this.bones.push(i),this.boneInverses.push(new en().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ri=class extends gr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zi=new en,Bi=new en,Vi=[],Hi=new Qn,Ui=new en,Wi=new q,Gi=new Cr,Ki=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ui)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Hi.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(Hi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Gi.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(Gi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Wi.geometry=this.geometry,Wi.material=this.material,Wi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gi.copy(this.boundingSphere),Gi.applyMatrix4(n),e.ray.intersectsSphere(Gi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,zi),Bi.multiplyMatrices(n,zi),Wi.matrixWorld=Bi,Wi.raycast(e,Vi);for(let e=0,n=Vi.length;e<n;e++){let n=Vi[e];n.instanceId=i,n.object=this,t.push(n)}Vi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qi=new Cr,Ji=new U(.5,.5),Yi=new W,Xi=class{constructor(e=new zr,t=new zr,n=new zr,r=new zr,i=new zr,a=new zr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ke,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){return qi.center.set(0,0,0),qi.radius=.7071067811865476+Ji.distanceTo(e.center),qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yi.x=r.normal.x>0?e.max.x:e.min.x,Yi.y=r.normal.y>0?e.max.y:e.min.y,Yi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zi=new en,Qi=class e{constructor(){this.coordinateSystem=Ke,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Zi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Xi),n[e].setFromProjectionMatrix(Zi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Xi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},$i=class extends Vr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Pn(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ea=new W,ta=new W,na=new en,ra=new ci,ia=new Cr,aa=new W,oa=new W,sa=class extends Dn{constructor(e=new jr,t=new $i){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ea.fromBufferAttribute(t,e-1),ta.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ea.distanceTo(ta);e.setAttribute(`lineDistance`,new yr(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),ia.radius+=i,e.ray.intersectsSphere(ia)===!1)return;na.copy(r).invert(),ra.copy(e.ray).applyMatrix4(na);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ca(this,e,ra,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ca(this,e,ra,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ca(this,e,ra,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ca(this,e,ra,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ca(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ea.fromBufferAttribute(s,i),ta.fromBufferAttribute(s,a),n.distanceSqToSegment(ea,ta,aa,oa)>r)return;aa.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(aa);if(!(c<t.near||c>t.far))return{distance:c,point:oa.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var la=new W,ua=new W,da=class extends sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)la.fromBufferAttribute(t,e),ua.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+la.distanceTo(ua);e.setAttribute(`lineDistance`,new yr(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},fa=class extends sa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},pa=class extends Vr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Pn(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ma=new en,ha=new ci,ga=new Cr,_a=new W,va=class extends Dn{constructor(e=new jr,t=new pa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),ga.radius+=i,e.ray.intersectsSphere(ga)===!1)return;ma.copy(r).invert(),ha.copy(e.ray).applyMatrix4(ma);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);_a.fromBufferAttribute(l,n),ya(_a,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)_a.fromBufferAttribute(l,a),ya(_a,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ya(e,t,n,r,i,a,o){let s=ha.distanceSqToPoint(e);if(s<n){let n=new W;ha.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ba=class extends Jt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xa=class extends Jt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sa=class extends Jt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ca=class extends Sa{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wa=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},J=class e extends jr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ta=class e extends jr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new yr(o,3)),this.setAttribute(`normal`,new yr(s,3)),this.setAttribute(`uv`,new yr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ea=class e extends jr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new yr(a,3)),this.setAttribute(`normal`,new yr(o,3)),this.setAttribute(`uv`,new yr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Da=class e extends jr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class e extends Da{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class e extends jr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new yr(i,3)),this.setAttribute(`normal`,new yr(i.slice(),3)),this.setAttribute(`uv`,new yr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Aa=class e extends ka{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ja=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new en;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(ct(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(ct(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ma=class extends ja{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Na=class extends Ma{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Pa(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Fa=new W,Ia=new W,La=new Pa,Ra=new Pa,za=new Pa,Ba=class extends ja{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ia.subVectors(r[0],r[1]).add(r[0]),c=Ia);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Fa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Fa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),La.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ra.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),za.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(La.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ra.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),za.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(La.calc(s),Ra.calc(s),za.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Va(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ha(e,t){let n=1-e;return n*n*t}function Ua(e,t){return 2*(1-e)*e*t}function Wa(e,t){return e*e*t}function Ga(e,t,n,r){return Ha(e,t)+Ua(e,n)+Wa(e,r)}function Ka(e,t){let n=1-e;return n*n*n*t}function qa(e,t){let n=1-e;return 3*n*n*e*t}function Ja(e,t){return 3*(1-e)*e*e*t}function Ya(e,t){return e*e*e*t}function Xa(e,t,n,r,i){return Ka(e,t)+qa(e,n)+Ja(e,r)+Ya(e,i)}var Za=class extends ja{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,r.x,i.x,a.x,o.x),Xa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends ja{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Xa(e,r.x,i.x,a.x,o.x),Xa(e,r.y,i.y,a.y,o.y),Xa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$a=class extends ja{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends ja{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends ja{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ga(e,r.x,i.x,a.x),Ga(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends ja{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Ga(e,r.x,i.x,a.x),Ga(e,r.y,i.y,a.y),Ga(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends ja{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Va(o,s.x,c.x,l.x,u.x),Va(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},io=Object.freeze({__proto__:null,ArcCurve:Na,CatmullRomCurve3:Ba,CubicBezierCurve:Za,CubicBezierCurve3:Qa,EllipseCurve:Ma,LineCurve:$a,LineCurve3:eo,QuadraticBezierCurve:to,QuadraticBezierCurve3:no,SplineCurve:ro}),ao=class extends ja{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new io[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new io[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},oo=class extends ao{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new $a(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new to(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Za(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ro([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Ma(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},so=class extends oo{constructor(e){super(e),this.uuid=V(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new oo().fromJSON(n))}return this}};function co(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=lo(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=_o(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return fo(a,o,n,s,c,l,0),o}function lo(e,t,n,r,i){let a;if(i===Vo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Ro(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Ro(i/r|0,e[i],e[i+1],a);return a&&Ao(a,a.next)&&(zo(a),a=a.next),a}function uo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ao(n,n.next)||ko(n.prev,n,n.next)===0)){if(zo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function fo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&So(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?mo(e,r,i,a):po(e))t.push(c.i,e.i,l.i),zo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ho(uo(e),t),fo(e,t,n,r,i,a,2)):o===2&&go(e,t,n,r,i,a):fo(uo(e),t,n,r,i,a,1);break}}}function po(e){let t=e.prev,n=e,r=e.next;if(ko(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Do(i,s,a,c,o,l,m.x,m.y)&&ko(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mo(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ko(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=wo(p,m,t,n,r),v=wo(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Do(s,u,c,d,l,f,y.x,y.y)&&ko(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Do(s,u,c,d,l,f,b.x,b.y)&&ko(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Do(s,u,c,d,l,f,y.x,y.y)&&ko(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Do(s,u,c,d,l,f,b.x,b.y)&&ko(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ho(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ao(r,i)&&jo(r,n,n.next,i)&&Fo(r,i)&&Fo(i,r)&&(t.push(r.i,n.i,i.i),zo(n),zo(n.next),n=e=i),n=n.next}while(n!==e);return uo(n)}function go(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Oo(o,e)){let s=Lo(o,e);o=uo(o,o.next),s=uo(s,s.next),fo(o,t,n,r,i,a,0),fo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function _o(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=lo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(To(o))}i.sort(vo);for(let e=0;e<i.length;e++)n=yo(i[e],n);return n}function vo(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function yo(e,t){let n=bo(e,t);if(!n)return t;let r=Lo(n,e);return uo(r,r.next),uo(n,n.next)}function bo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ao(e,n))return n;do{if(Ao(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Eo(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Fo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function xo(e,t){return ko(e.prev,e,t.prev)<0&&ko(t.next,e,e.next)<0}function So(e,t,n,r){let i=e;do i.z===0&&(i.z=wo(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Co(i)}function Co(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function wo(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function To(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Eo(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Do(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Eo(e,t,n,r,i,a,o,s)}function Oo(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Po(e,t)&&(Fo(e,t)&&Fo(t,e)&&Io(e,t)&&(ko(e.prev,e,t.prev)||ko(e,t.prev,t))||Ao(e,t)&&ko(e.prev,e,e.next)>0&&ko(t.prev,t,t.next)>0)}function ko(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ao(e,t){return e.x===t.x&&e.y===t.y}function jo(e,t,n,r){let i=No(ko(e,t,n)),a=No(ko(e,t,r)),o=No(ko(n,r,e)),s=No(ko(n,r,t));return!!(i!==a&&o!==s||i===0&&Mo(e,n,t)||a===0&&Mo(e,r,t)||o===0&&Mo(n,e,r)||s===0&&Mo(n,t,r))}function Mo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function No(e){return e>0?1:e<0?-1:0}function Po(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&jo(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Fo(e,t){return ko(e.prev,e,e.next)<0?ko(e,t,e.next)>=0&&ko(e,e.prev,t)>=0:ko(e,t,e.prev)<0||ko(e,e.next,t)<0}function Io(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Lo(e,t){let n=Bo(e.i,e.x,e.y),r=Bo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Ro(e,t,n,r){let i=Bo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function zo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Bo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ho=class{static triangulate(e,t,n=2){return co(e,t,n)}},Uo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Wo(e),Go(n,e);let a=e.length;t.forEach(Wo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Go(n,t[e]);let o=Ho.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Wo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Go(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ko=class e extends jr{constructor(e=new so([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new yr(r,3)),this.setAttribute(`uv`,new yr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?qo:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Uo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Uo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||$e(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let A=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=k(D[e],D[n],D[r]);let j=[],M,N=A.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=k(t[e],t[r],t[i]);j.push(M),N=N.concat(M)}let te;if(p===0)te=Uo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],A[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=j[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=Uo.triangulateShape(e,t)}let P=te.length,ne=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],N[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],N[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],A[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=j[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<P;e++){let n=te[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<P;e++){let n=te[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=te[e];se(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=te[e];se(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Jo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new io[i.type]().fromJSON(i)),new e(r,t.options)}},qo={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function Jo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Yo=class e extends ka{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Xo=class e extends jr{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ct(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new yr(a,3)),this.setAttribute(`uv`,new yr(o,2)),this.setAttribute(`normal`,new yr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Zo=class e extends ka{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Qo=class e extends jr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},$o=class e extends jr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},es=class e extends jr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ts=class e extends jr{constructor(e=new no(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new io[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ns(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(is(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(is(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function rs(e){let t={};for(let n=0;n<e.length;n++){let r=ns(e[n]);for(let e in r)t[e]=r[e]}return t}function is(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function as(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function os(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Rt.workingColorSpace}var ss={clone:ns,merge:rs},cs=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ls=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,us=class extends Vr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cs,this.fragmentShader=ls,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=as(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Pn().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Yt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Nt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new en().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ds=class extends us{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},fs=class extends Vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Pn(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ps=class extends fs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pn(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pn(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pn(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){et(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ms=class extends Vr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new Pn(0xffffff),this.specular=new Pn(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hs=class extends Vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Pn(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gs=class extends Vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_s=class extends Vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ys(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function bs(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function xs(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Ss(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var Cs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ws=class extends Cs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case R:i=e,o=2*t-n;break;case Ie:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case R:a=e,s=2*n-t;break;case Ie:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ts=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Es=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ds=class extends Cs{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=As(n,t,g,y,r);i[p]=Os(x,o,_,b,m)}return i}};function Os(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ks(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function As(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Os(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ks(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var js=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ys(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Es(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ts(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ws(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ds(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case Ne:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return Ne;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ys(this.settings)&&(Ms(this.settings.inTangents,e),Ms(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ys(this.settings)&&(Ns(this.settings.inTangents,e),Ns(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&($e(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){$e(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){$e(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Je(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){$e(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ne,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ys(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ms(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ns(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}js.prototype.ValueTypeName=``,js.prototype.TimeBufferType=Float32Array,js.prototype.ValueBufferType=Float32Array,js.prototype.DefaultInterpolation=L;var Ps=class extends js{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName=`bool`,Ps.prototype.ValueBufferType=Array,Ps.prototype.DefaultInterpolation=Me,Ps.prototype.InterpolantFactoryMethodLinear=void 0,Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends js{constructor(e,t,n,r){super(e,t,n,r)}};Fs.prototype.ValueTypeName=`color`;var Is=class extends js{constructor(e,t,n,r){super(e,t,n,r)}};Is.prototype.ValueTypeName=`number`;var Ls=class extends Cs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)At.slerpFlat(i,0,a,c-o,a,c,s);return i}},Rs=class extends js{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ls(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName=`quaternion`,Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends js{constructor(e,t,n){super(e,t,n)}};zs.prototype.ValueTypeName=`string`,zs.prototype.ValueBufferType=Array,zs.prototype.DefaultInterpolation=Me,zs.prototype.InterpolantFactoryMethodLinear=void 0,zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends js{constructor(e,t,n,r){super(e,t,n,r)}};Bs.prototype.ValueTypeName=`vector`;var Vs=class{constructor(e=``,t=-1,n=[],r=Le){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=V(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Us(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(js.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=bs(o);o=xs(o,1,c),s=xs(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Is(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Hs(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Is;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Bs;case`color`:return Fs;case`quaternion`:return Rs;case`bool`:case`boolean`:return Ps;case`string`:return zs}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Us(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Hs(e.type);if(e.times===void 0){let t=[],n=[];Ss(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ys(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Float32Array),outTangents:vs(e.settings.outTangents,Float32Array)}),n}var Ws={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Gs(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Gs(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Gs(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Ks=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},qs=class{constructor(e){this.manager=e===void 0?Ks:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qs.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Js={},Ys=class extends Error{constructor(e,t){super(e),this.response=t}},Xs=class extends qs{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Ws.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Js[e]!==void 0){Js[e].push({onLoad:t,onProgress:n,onError:r});return}Js[e]=[],Js[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Js[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Ys(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Ws.add(`file:${e}`,t);let n=Js[e];delete Js[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Js[e];if(n===void 0)throw this.manager.itemError(e),t;delete Js[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Zs=new WeakMap,Qs=class extends qs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ws.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Zs.get(a);e===void 0&&(e=[],Zs.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Ye(`img`);function s(){l(),t&&t(this);let n=Zs.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Zs.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Ws.remove(`image:${e}`);let n=Zs.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Zs.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ws.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},$s=class extends qs{constructor(e){super(e)}load(e,t,n,r){let i=new Jt,a=new Qs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},ec=class extends Dn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Pn(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},tc=class extends ec{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pn(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nc=new en,rc=new W,ic=new W,ac=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new en,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(rc),ic.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ic),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oc=new W,sc=new At,cc=new W,lc=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new en,this.projectionMatrix=new en,this.projectionMatrixInverse=new en,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(oc,sc,cc),cc.x===1&&cc.y===1&&cc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,sc,cc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(oc,sc,cc),cc.x===1&&cc.y===1&&cc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oc,sc,cc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},uc=new W,dc=new U,fc=new U,pc=class extends lc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){uc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(uc.x,uc.y).multiplyScalar(-e/uc.z),uc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(uc.x,uc.y).multiplyScalar(-e/uc.z)}getViewSize(e,t){return this.getViewBounds(e,dc,fc),t.subVectors(fc,dc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mc=class extends ac{constructor(){super(new pc(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=st*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},hc=class extends ec{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new mc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},gc=class extends ac{constructor(){super(new pc(90,1,.5,500)),this.isPointLightShadow=!0}},_c=class extends ec{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vc=class extends lc{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yc=class extends ac{constructor(){super(new vc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bc=class extends ec{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},xc=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Sc=new WeakMap,Cc=class extends qs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Ws.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Sc.has(a)===!0?(r&&r(Sc.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Ws.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Sc.set(s,t),Ws.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Ws.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},wc=-90,Tc=1,Ec=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pc(wc,Tc,e,t);r.layers=this.layers,this.add(r);let i=new pc(wc,Tc,e,t);i.layers=this.layers,this.add(i);let a=new pc(wc,Tc,e,t);a.layers=this.layers,this.add(a);let o=new pc(wc,Tc,e,t);o.layers=this.layers,this.add(o);let s=new pc(wc,Tc,e,t);s.layers=this.layers,this.add(s);let c=new pc(wc,Tc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dc=class extends pc{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Oc=`\\[\\]\\.:\\/`,kc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ac=`[^\\[\\]\\.:\\/]`,jc=`[^`+Oc.replace(`\\.`,``)+`]`,Mc=`((?:WC+[\\/:])*)`.replace(`WC`,Ac),Nc=`(WCOD+)?`.replace(`WCOD`,jc),Pc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ac),Fc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ac),Ic=RegExp(`^`+Mc+Nc+Pc+Fc+`$`),Lc=[`material`,`materials`,`bones`,`map`],Rc=class{constructor(e,t,n){let r=n||zc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(kc,``)}static parseTrackName(e){let t=Ic.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Lc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){$e(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){$e(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){$e(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){$e(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){$e(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){$e(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){$e(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){$e(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zc.Composite=Rc,zc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},zc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},zc.prototype.GetterByBindingType=[zc.prototype._getValue_direct,zc.prototype._getValue_array,zc.prototype._getValue_arrayElement,zc.prototype._getValue_toArray],zc.prototype.SetterByBindingTypeAndVersioning=[[zc.prototype._setValue_direct,zc.prototype._setValue_direct_setNeedsUpdate,zc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zc.prototype._setValue_array,zc.prototype._setValue_array_setNeedsUpdate,zc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zc.prototype._setValue_arrayElement,zc.prototype._setValue_arrayElement_setNeedsUpdate,zc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zc.prototype._setValue_fromArray,zc.prototype._setValue_fromArray_setNeedsUpdate,zc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bc=new en,Vc=class{constructor(e,t,n=0,r=1/0){this.ray=new ci(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new fn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Bc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bc),this}intersectObject(e,t=!0,n=[]){return Uc(e,this,n,t),n.sort(Hc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Uc(e[r],this,n,t);return n.sort(Hc),n}};function Hc(e,t){return e.distance-t.distance}function Uc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Uc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Wc(e,t,n,r){let i=Gc(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case j:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case ne:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case F:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case I:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Gc(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Kc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function qc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Jc={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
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
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`},Y={common:{diffuse:{value:new Pn(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pn(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Pn(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Pn(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Yc={basic:{uniforms:rs([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Jc.meshbasic_vert,fragmentShader:Jc.meshbasic_frag},lambert:{uniforms:rs([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Pn(0)},envMapIntensity:{value:1}}]),vertexShader:Jc.meshlambert_vert,fragmentShader:Jc.meshlambert_frag},phong:{uniforms:rs([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new Pn(0)},specular:{value:new Pn(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jc.meshphong_vert,fragmentShader:Jc.meshphong_frag},standard:{uniforms:rs([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new Pn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jc.meshphysical_vert,fragmentShader:Jc.meshphysical_frag},toon:{uniforms:rs([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new Pn(0)}}]),vertexShader:Jc.meshtoon_vert,fragmentShader:Jc.meshtoon_frag},matcap:{uniforms:rs([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Jc.meshmatcap_vert,fragmentShader:Jc.meshmatcap_frag},points:{uniforms:rs([Y.points,Y.fog]),vertexShader:Jc.points_vert,fragmentShader:Jc.points_frag},dashed:{uniforms:rs([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jc.linedashed_vert,fragmentShader:Jc.linedashed_frag},depth:{uniforms:rs([Y.common,Y.displacementmap]),vertexShader:Jc.depth_vert,fragmentShader:Jc.depth_frag},normal:{uniforms:rs([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Jc.meshnormal_vert,fragmentShader:Jc.meshnormal_frag},sprite:{uniforms:rs([Y.sprite,Y.fog]),vertexShader:Jc.sprite_vert,fragmentShader:Jc.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jc.background_vert,fragmentShader:Jc.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Jc.backgroundCube_vert,fragmentShader:Jc.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jc.cube_vert,fragmentShader:Jc.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jc.equirect_vert,fragmentShader:Jc.equirect_frag},distance:{uniforms:rs([Y.common,Y.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jc.distance_vert,fragmentShader:Jc.distance_frag},shadow:{uniforms:rs([Y.lights,Y.fog,{color:{value:new Pn(0)},opacity:{value:1}}]),vertexShader:Jc.shadow_vert,fragmentShader:Jc.shadow_frag}};Yc.physical={uniforms:rs([Yc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Pn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Pn(0)},specularColor:{value:new Pn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Jc.meshphysical_vert,fragmentShader:Jc.meshphysical_frag};var Xc={r:0,b:0,g:0},Zc=new en,Qc=new Nt;Qc.set(-1,0,0,0,1,0,0,0,1);function $c(e,t,n,r,i,a){let o=new Pn(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new q(new J(1,1,1),new us({name:`BackgroundCubeMaterial`,uniforms:ns(Yc.backgroundCube.uniforms),vertexShader:Yc.backgroundCube.vertexShader,fragmentShader:Yc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qc),l.material.toneMapped=Rt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new Qo(2,2),new us({name:`BackgroundMaterial`,uniforms:ns(Yc.background.uniforms),vertexShader:Yc.background.vertexShader,fragmentShader:Yc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Xc,os(e)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function el(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function nl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rl(e){let t=this,n=null,r=0,i=!1,a=!1,o=new zr,s=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var il=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new J(5,5,5),i=new us({name:`CubemapFromEquirect`,uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new Ec(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},al=256,ol=3,sl=20,cl=256,ll=16,ul=3,dl=new W,fl=new Pn,pl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ec(1,10,null),this._boxMesh=new q(new J(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=dl}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(fl));let h=new Ec(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(al,wt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?al:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ml(e,!1,!1),n=Math.log2(e)-ol;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ml(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gl(),this._integrationMaterial=_l());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ll);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ul)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(cl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ml(e,t,n){return new il(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:Be,depthBuffer:n})}function hl(e,t,n){return new us({name:e,uniforms:t,vertexShader:Jc.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gl(){return hl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _l(){return hl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ll}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vl(){return hl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function yl(){return hl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bl(){return hl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new il(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new pl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new pl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Sl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?vr:_r)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function wl(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Tl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:$e(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function El(e,t,n){let r=new WeakMap,i=new Yt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Qt(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new U(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Dl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ol={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function kl(e,t,n,r,i,a){let o=new Zt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new jr;u.setAttribute(`position`,new yr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new yr([0,2,0,0,2,0],2));let d=new ds({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new q(u,d),p=new vc(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Zt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new Zt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Sa(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,g=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Rt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Ol[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Al=new Jt,jl=new Sa(1,1),Ml=new Ca(1),Nl=new Qt,Pl=new $t,Fl=new ba,Il=[],Ll=[],Rl=new Float32Array(16),zl=new Float32Array(9),Bl=new Float32Array(4);function Vl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Il[i];if(a===void 0&&(a=new Float32Array(i),Il[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ul(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wl(e,t){let n=Ll[t];n===void 0&&(n=new Int32Array(t),Ll[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hl(n,t))return;e.uniform2fv(this.addr,t),Ul(n,t)}}function ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hl(n,t))return;e.uniform3fv(this.addr,t),Ul(n,t)}}function Jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hl(n,t))return;e.uniform4fv(this.addr,t),Ul(n,t)}}function Yl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ul(n,t)}else{if(Hl(n,r))return;Bl.set(r),e.uniformMatrix2fv(this.addr,!1,Bl),Ul(n,r)}}function Xl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ul(n,t)}else{if(Hl(n,r))return;zl.set(r),e.uniformMatrix3fv(this.addr,!1,zl),Ul(n,r)}}function Zl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ul(n,t)}else{if(Hl(n,r))return;Rl.set(r),e.uniformMatrix4fv(this.addr,!1,Rl),Ul(n,r)}}function Ql(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hl(n,t))return;e.uniform2iv(this.addr,t),Ul(n,t)}}function eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hl(n,t))return;e.uniform3iv(this.addr,t),Ul(n,t)}}function tu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hl(n,t))return;e.uniform4iv(this.addr,t),Ul(n,t)}}function nu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ru(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hl(n,t))return;e.uniform2uiv(this.addr,t),Ul(n,t)}}function iu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hl(n,t))return;e.uniform3uiv(this.addr,t),Ul(n,t)}}function au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hl(n,t))return;e.uniform4uiv(this.addr,t),Ul(n,t)}}function ou(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function su(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ou(jl):Al,n.setTexture2D(t||a,i)}function cu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pl,i)}function lu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ou(Ml):Fl,n.setTextureCube(t||a,i)}function uu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nl,i)}function du(e){switch(e){case 5126:return Gl;case 35664:return Kl;case 35665:return ql;case 35666:return Jl;case 35674:return Yl;case 35675:return Xl;case 35676:return Zl;case 5124:case 35670:return Ql;case 35667:case 35671:return $l;case 35668:case 35672:return eu;case 35669:case 35673:return tu;case 5125:return nu;case 36294:return ru;case 36295:return iu;case 36296:return au;case 35678:case 36198:case 36298:case 36306:case 35682:return su;case 35679:case 36299:case 36307:return cu;case 35680:case 36300:case 36308:case 36293:return lu;case 36289:case 36303:case 36311:case 36292:return uu}}function fu(e,t){e.uniform1fv(this.addr,t)}function pu(e,t){let n=Vl(t,this.size,2);e.uniform2fv(this.addr,n)}function mu(e,t){let n=Vl(t,this.size,3);e.uniform3fv(this.addr,n)}function hu(e,t){let n=Vl(t,this.size,4);e.uniform4fv(this.addr,n)}function gu(e,t){let n=Vl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _u(e,t){let n=Vl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vu(e,t){let n=Vl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yu(e,t){e.uniform1iv(this.addr,t)}function bu(e,t){e.uniform2iv(this.addr,t)}function xu(e,t){e.uniform3iv(this.addr,t)}function Su(e,t){e.uniform4iv(this.addr,t)}function Cu(e,t){e.uniform1uiv(this.addr,t)}function wu(e,t){e.uniform2uiv(this.addr,t)}function Tu(e,t){e.uniform3uiv(this.addr,t)}function Eu(e,t){e.uniform4uiv(this.addr,t)}function Du(e,t,n){let r=this.cache,i=t.length,a=Wl(n,i);Hl(r,a)||(e.uniform1iv(this.addr,a),Ul(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ou(jl):Al;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ou(e,t,n){let r=this.cache,i=t.length,a=Wl(n,i);Hl(r,a)||(e.uniform1iv(this.addr,a),Ul(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pl,a[e])}function ku(e,t,n){let r=this.cache,i=t.length,a=Wl(n,i);Hl(r,a)||(e.uniform1iv(this.addr,a),Ul(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ou(Ml):Fl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Au(e,t,n){let r=this.cache,i=t.length,a=Wl(n,i);Hl(r,a)||(e.uniform1iv(this.addr,a),Ul(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nl,a[e])}function ju(e){switch(e){case 5126:return fu;case 35664:return pu;case 35665:return mu;case 35666:return hu;case 35674:return gu;case 35675:return _u;case 35676:return vu;case 5124:case 35670:return yu;case 35667:case 35671:return bu;case 35668:case 35672:return xu;case 35669:case 35673:return Su;case 5125:return Cu;case 36294:return wu;case 36295:return Tu;case 36296:return Eu;case 35678:case 36198:case 36298:case 36306:case 35682:return Du;case 35679:case 36299:case 36307:return Ou;case 35680:case 36300:case 36308:case 36293:return ku;case 36289:case 36303:case 36311:case 36292:return Au}}var Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=du(t.type)}},Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ju(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fu=/(\w+)(\])?(\[|\.)?/g;function Iu(e,t){e.seq.push(t),e.map[t.id]=t}function Lu(e,t,n){let r=e.name,i=r.length;for(Fu.lastIndex=0;;){let a=Fu.exec(r),o=Fu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Iu(n,l===void 0?new Mu(s,e,t):new Nu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pu(s),Iu(n,e)),n=e}}}var Ru=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Lu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Bu=37297,Vu=0;function Hu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Uu=new Nt;function Wu(e){Rt._getMatrix(Uu,Rt.workingColorSpace,e);let t=`mat3( ${Uu.elements.map(e=>e.toFixed(4))} )`;switch(Rt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hu(e.getShaderSource(t),r)}return i}function Ku(e,t){let n=Wu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var qu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ju(e,t){let n=qu[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yu=new W;function Xu(){return Rt.getLuminanceCoefficients(Yu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yu.x.toFixed(4)}, ${Yu.y.toFixed(4)}, ${Yu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ed).join(`
`)}function Qu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $u(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ed(e){return e!==``}function td(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rd=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(e){return e.replace(rd,ad)}function ad(e,t){let n=Jc[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return id(n)}var od=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(e){return e.replace(od,cd)}function cd(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ld(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ud={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function dd(e){return ud[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fd={302:`ENVMAP_MODE_REFRACTION`};function pd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var md={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:md[e.combine]||`ENVMAP_BLENDING_NONE`}function gd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=dd(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=pd(n),d=hd(n),f=Zu(n),p=Qu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ed).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ed).join(`
`),g.length>0&&(g+=`
`)):(h=[ld(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ed).join(`
`),g=[ld(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Jc.tonemapping_pars_fragment,n.toneMapping===0?``:Ju(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Jc.colorspace_pars_fragment,Ku(`linearToOutputTexel`,n.outputColorSpace),Xu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ed).join(`
`)),o=id(o),o=td(o,n),o=nd(o,n),s=id(s),s=td(s,n),s=nd(s,n),o=sd(o),s=sd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=zu(i,i.VERTEX_SHADER,v),x=zu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Gu(i,b,`vertex`),n=Gu(i,x,`fragment`);$e(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ru(i,m),w=$u(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Bu)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _d=0,vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yd(e),t.set(e,n)),n}},yd=class{constructor(e){this.id=_d++,this.code=e,this.usedTimes=0}};function bd(e){return e===1030||e===37490||e===36285}function xd(e,t,n,r,i,a){let o=new fn,s=new vd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,ee;if(x){let e=Yc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,ee=t.id}let k=e.getRenderTarget(),A=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,N=!!i.map,te=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,I=fe&&!!i.diffuseRoughnessMap,Se=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,Te=ge&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,De=!!i.specularColorMap,Oe=!!i.specularIntensityMap,ke=_e&&!!i.transmissionMap,Ae=_e&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,L=i.alphaTest>0,Ne=!!i.alphaHash,Pe=!!i.extensions,Fe=0;i.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let R=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Ie={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:ee,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:k===null?e.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:te,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?R.length-1:null,envMapSize:ne?R[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&bd(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:I,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:De,specularIntensityMap:Oe,transmission:_e,transmissionMap:ke,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:L,alphaHash:Ne,combine:i.combine,mapUv:N&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:De&&p(i.specularColorMap.channel),specularIntensityMapUv:Oe&&p(i.specularIntensityMap.channel),transmissionMapUv:ke&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(N||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:A,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&Rt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Pe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Pe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Yc[t];n=ss.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new gd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Sd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Cd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Td(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Cd),r.length>1&&r.sort(t||wd),i.length>1&&i.sort(t||wd)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ed(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Td,e.set(t,[i])):n>=r.length?(i=new Td,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Dd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new Pn};break;case`SpotLight`:n={position:new W,direction:new W,color:new Pn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new Pn,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new Pn,groundColor:new Pn};break;case`RectAreaLight`:n={color:new Pn,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function Od(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var kd=0;function Ad(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function jd(e){let t=new Dd,n=Od(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new en,o=new en;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ad);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=kd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Md(e){let t=new jd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Nd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Md(e),t.set(n,[a])):r>=i.length?(a=new Md(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fd=`uniform sampler2D shadow_pass;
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
}`,Id=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Ld=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Rd=new en,zd=new W,Bd=new W;function Vd(e,t,n){let r=new Xi,a=new U,o=new U,c=new Yt,l=new gs,u=new _s,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:Pd,fragmentShader:Fd}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new jr;y.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new q(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Zt(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Sa(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new il(a.x),p.map.depthTexture=new Ca(a.x,h)):(p.map=new Zt(a.x,a.y),p.map.depthTexture=new Sa(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),zd.setFromMatrixPosition(d.matrixWorld),e.position.copy(zd),Bd.copy(e.position),Bd.add(Id[t]),e.up.copy(Ld[t]),e.lookAt(Bd),e.updateMatrixWorld(),n.makeTranslation(-zd.x,-zd.y,-zd.z),Rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Rd,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Zt(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Hd(e,t){function n(){let t=!1,n=new Yt,r=null,i=new Yt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Pn(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,A=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Yt().fromArray(re),oe=new Yt().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:$e(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:$e(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:$e(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:$e(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==ee&&(M&&e.lineWidth(t),ee=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function I(t){t===void 0&&(t=e.TEXTURE0+j-1),P!==t&&(e.activeTexture(t),P=t)}function Se(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+j-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Ce(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function L(){try{e.texImage3D(...arguments)}catch(e){$e(`WebGLState:`,e)}}function Ne(t){return d[t]===void 0?e.getParameter(t):d[t]}function Pe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Fe(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function R(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Le(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Pn(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,A=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:I,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:Me,texImage3D:L,pixelStorei:Pe,getParameter:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:Ae,texStorage3D:je,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:ke,scissor:Fe,viewport:R,reset:Re}}function Ud(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Ye(`canvas`)}function O(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Ve:Rt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function P(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),P(e),oe(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),P(e),ce(e)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&se(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function se(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ce(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ie(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,n){let r=f.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function de(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?be(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let fe={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},pe={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,fe[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,fe[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,fe[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,pe[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,pe[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,me[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=le(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=_e(r.start,n.width,4),c=_e(t.start,n.width,4);r.start<=i+1&&s===c&&_e(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function ye(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ge(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Rt.getPrimaries(Rt.workingColorSpace),r=n.colorSpace===``?null:Rt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=O(n.image,!1,p.maxTextureSize);t=Oe(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=j(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);he(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=N(n,t);if(n.isDepthTexture)u=M(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&ve(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Wc(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Wc(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ke(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=ke(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function be(t,n,r){if(n.image.length!==6)return;let i=ge(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Rt.getPrimaries(Rt.workingColorSpace),s=n.colorSpace===``?null:Rt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=Oe(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=j(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=N(n,h);he(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=M(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=ke(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function xe(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=j(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Te(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=j(a.internalFormat,o,s,a.normalized,a.colorSpace);Ee(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?de(n.depthTexture,0):ue(n.depthTexture,0);let s=a.__webglTexture,c=Te(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)Ee(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Se(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(n.__webglFramebuffer[0],t,0):Se(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),I(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),I(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(p.maxSamples,e.samples)}function Ee(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function De(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Oe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Rt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):$e(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=F;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?ye(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=de,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&xe(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,re),te(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Ee(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=j(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),I(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),he(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)xe(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),he(s,i),xe(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),he(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)xe(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else xe(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=A(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function Wd(e,t){function n(n,r=``){let i,a=Rt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Gd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kd=`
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

}`,qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new us({vertexShader:Gd,fragmentShader:Kd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new Qo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new qd,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new U,ee=null,k=null,A=new pc;A.viewport=new Yt;let j=new pc;j.viewport=new Yt;let M=[A,j],N=new Dc,te=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getHandSpace()};function ne(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Zt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Sa(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Zt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=j.near=A.near=t,N.far=j.far=A.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,A.layers.mask=N.layers.mask&-5,j.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;ae(N,i);for(let e=0;e<a.length;e++)ae(a[e],i);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,N,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new pc,o.layers.enable(n),o.viewport=new Yt,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new wa,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let F=new Kc;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Yd=new en,Xd=new Nt;Xd.set(-1,0,0,0,1,0,0,0,1);function Zd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,os(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Yd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Xd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Qd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var $d=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ef=null;function tf(){return ef===null&&(ef=new Pi($d,16,16,k,_),ef.name=`DFG_LUT`,ef.minFilter=s,ef.magFilter=s,ef.wrapS=n,ef.wrapT=n,ef.generateMipmaps=!1,ef.needsUpdate=!0),ef}var nf=class{constructor(e={}){let{canvas:t=Xe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([j,A,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,M=[],N=[],te=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,ne=!1,re=null,ie=null,ae=null,oe=null;this._outputColorSpace=ze;let se=0,ce=0,F=null,le=-1,ue=null,de=new Yt,fe=new Yt,pe=null,me=new Pn(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Yt(0,0,ge,_e),I=new Yt(0,0,ge,_e),Se=!1,Ce=new Xi,we=new Qi,Te=!1,Ee=!1,De=new en,Oe=new W,ke=new Yt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Me(){return F===null?ve:1}let L=n;function Ne(e,n){return t.getContext(e,n)}let Pe,Fe,R,Ie,Le,Re,Be,Ve,He,Ue,We,Ge,qe,Je,Ye,Ze,z,et,nt,rt,it,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,H,!1),L===null){let t=`webgl2`;if(L=Ne(t,e),L===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,H,!1),$e(`WebGLRenderer: `+e.message),e}function st(){Pe=new Sl(L),Pe.init(),it=new Wd(L,Pe),Fe=new nl(L,Pe,e,it),R=new Hd(L,Pe),Fe.reversedDepthBuffer&&m&&R.buffers.depth.setReversed(!0),ie=L.createFramebuffer(),ae=L.createFramebuffer(),oe=L.createFramebuffer(),Ie=new Tl(L),Le=new Sd,Re=new Ud(L,Pe,R,Le,Fe,it,Ie),Be=new xl(P),Ve=new qc(L),at=new el(L,Ve),He=new Cl(L,Ve,Ie,at),Ue=new Dl(L,He,Ve,at,Ie),et=new El(L,Fe,Re),Ye=new rl(Le),We=new xd(P,Be,Pe,Fe,at,Ye),Ge=new Zd(P,Le),qe=new Ed,Je=new Nd(Pe),z=new $c(P,Be,R,Ue,x,s),Ze=new Vd(P,Ue,Fe),ot=new Qd(L,Ie,Fe,R),nt=new tl(L,Pe,Ie),rt=new wl(L,Pe,Ie),Ie.programs=We.programs,P.capabilities=Fe,P.extensions=Pe,P.properties=Le,P.renderLists=qe,P.shadowMap=Ze,P.state=R,P.info=Ie}S!==1009&&(te=new kl(S,t.width,t.height,o,r,i));let V=new Jd(P,L);this.xr=V,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){V.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),te!==null&&te.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)$e(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}te.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),R.viewport(de.copy(xe).multiplyScalar(Me()).round())},this.getScissor=function(e){return e.copy(I)},this.setScissor=function(e,t,n,r){e.isVector4?I.set(e.x,e.y,e.z,e.w):I.set(e,t,n,r),R.scissor(fe.copy(I).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(e){R.setScissorTest(Se=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=z.getClearColor(),r=z.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,L.clearBufferuiv(L.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),re=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,H,!1),z.dispose(),qe.dispose(),Je.dispose(),Re.dispose(),Le.dispose(),Be.dispose(),Ue.dispose(),He.dispose(),at.dispose(),ot.dispose(),We.dispose(),V.dispose(),V.removeEventListener(`sessionstart`,gt),V.removeEventListener(`sessionend`,_t),vt.stop()};function ct(e){e.preventDefault(),Qe(`WebGLRenderer: Context Lost.`),ne=!0}function lt(){Qe(`WebGLRenderer: Context Restored.`),ne=!1;let e=Ie.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;st(),Ie.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function H(e){$e(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),dt(t)}function dt(e){ft(e),Le.remove(e)}function ft(e){let t=Le.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ae);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ve.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=Le.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){re!==null&&e.isNodeMaterial&&re.setObject(r,e),Te===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),re!==null&&re.renderStart(e,t,n),k=Je.get(n),k.init(t),N.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),re!==null&&re.updateLights(k.state.lightsArray),Ee=this.localClippingEnabled,Te=Ye.init(this.clippingPlanes,Ee),Te===!0&&Ye.setGlobalState(this.clippingPlanes,t),re!==null&&Ze.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),k=N.pop(),re!==null&&re.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Le.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function gt(){vt.stop()}function _t(){vt.start()}let vt=new Kc;vt.setAnimationLoop(ht),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){mt=e,V.setAnimationLoop(e),e===null?vt.stop():vt.start()},V.addEventListener(`sessionstart`,gt),V.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){$e(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;re!==null&&re.renderStart(e,t);let n=V.enabled===!0&&V.isPresenting===!0,r=te!==null&&(F===null||n)&&te.begin(P,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(te===null||te.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(t),t=V.getCamera()),e.isScene===!0&&e.onBeforeRender(P,e,t,F),k=Je.get(e,N.length),k.init(t),k.state.textureUnits=Re.getTextureUnits(),N.push(k),De.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?we.setFromArrayCamera(t):Ce.setFromProjectionMatrix(De,Ke,t.reversedDepth),Ee=this.localClippingEnabled,Te=Ye.init(this.clippingPlanes,Ee),O=qe.get(e,M.length),O.init(),M.push(O),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let e=P.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,P.sortObjects)}yt(e,t,0,P.sortObjects),O.finish(),re!==null&&re.updateLights(k.state.lightsArray),P.sortObjects===!0&&O.sort(ye,be),je=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,je&&z.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Ye.beginShadows();let i=k.state.shadowsArray;if(Ze.render(i,e,t),Te===!0&&Ye.endShadows(),(r&&te.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xt(n,r,e,i[t]);je&&z.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(O,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),je&&z.render(e),bt(O,e,t)}F!==null&&ce===0&&(Re.updateMultisampleRenderTarget(F),Re.updateRenderTargetMipmap(F)),r&&te.end(P),e.isScene===!0&&e.onAfterRender(P,e,t),at.resetDefaultState(),le=-1,ue=null,N.pop(),N.length>0?(k=N[N.length-1],Re.setTextureUnits(k.state.textureUnits),Te===!0&&Ye.setGlobalState(P.clippingPlanes,k.state.camera)):k=null,M.pop(),O=M.length>0?M[M.length-1]:null,re!==null&&re.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ke.setFromMatrixPosition(e.matrixWorld).applyMatrix4(De);let i=Ue.update(e),a=e.material;a.visible&&O.push(e,i,a,n,ke.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?we:Ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ke.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ke.copy(e.boundingSphere.center)),ke.applyMatrix4(e.matrixWorld).applyMatrix4(De)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,ke.z,s,t)}}else a.visible&&O.push(e,i,a,n,ke.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Te===!0&&Ye.setGlobalState(P.clippingPlanes,n),r&&R.viewport(de.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Zt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Fe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*P.transmissionResolutionScale,o.w*P.transmissionResolutionScale);let s=P.getRenderTarget(),c=P.getActiveCubeFace(),d=P.getActiveMipmapLevel();P.setRenderTarget(a),P.getClearColor(me),he=P.getClearAlpha(),he<1&&P.setClearColor(0xffffff,.5),P.clear(),je&&z.render(n);let f=P.toneMapping;P.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Te===!0&&Ye.setGlobalState(P.clippingPlanes,r),St(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}P.setRenderTarget(s,c,d),P.setClearColor(me,he),p!==void 0&&(r.viewport=p),P.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){re!==null&&i.isNodeMaterial&&re.setObject(e,i),e.onBeforeRender(P,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(P,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,P.renderBufferDirect(n,t,r,i,e,a),i.side=2):P.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(P,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=Ae);let r=Le.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=We.getUniforms(e),re!==null&&e.isNodeMaterial&&re.build(e,n,s),e.onBeforeCompile(s,P),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Ot(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=Le.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ru.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=Le.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=Ae),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?P.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Rt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=P.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Le.get(r),y=k.state.lights;if(Te===!0&&(Ee===!0||e!==ue)){let t=e===ue&&r.id===le;Ye.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ye.numPlanes||v.numIntersection!==Ye.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Et(r,t,i,s,h):Tt(r,t,i),re&&r.isNodeMaterial&&re.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(R.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,Oe.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,Re),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,Re),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,Re));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=tf()),w){if(E.setValue(L,`toneMappingExposure`,P.toneMappingExposure),v.needsLights&&U(O,T),a&&r.fog===!0&&Ge.refreshFogUniforms(O,a),Ge.refreshMaterialUniforms(O,r,ve,_e,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Ru.upload(L,Dt(v),O,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ru.upload(L,Dt(v),O,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function U(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=Le.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Le.get(e.texture).__webglTexture=t,Le.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Le.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=Le.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,R.viewport(de),R.scissor(fe),R.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,Le.get(e.texture).__webglTexture,Le.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Le.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Le.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?Le.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(I).multiplyScalar(ve).floor(),pe=Se;if(n!==0&&(r=ie),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(de),R.scissor(fe),R.setScissorTest(pe),i){let r=Le.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Le.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Le.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}le=-1};function jt(e){let t=Le.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){R.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){$e(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=F===null?null:Le.get(F).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Le.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=F===null?null:Le.get(F).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await tt(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Le.get(e),r=Le.get(t),h=Le.get(n.__renderTarget),g=Le.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Le.has(e)){let n=Le.get(e),r=Le.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ae),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){Le.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,R.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};function rf(e){let t=[],n=new Dn;function r(e,r,i,a,o,s,c,l=0,u=0){n.position.set(e,r,i),n.rotation.set(0,u,l),n.scale.set(a,o,s),n.updateMatrix(),t.push({matrix:n.matrix.clone(),color:new Pn(c)})}function i(){if(!t.length)return;let n=new Ki(new J,new hs,t.length);t.forEach(({matrix:e,color:t},r)=>{n.setMatrixAt(r,e),n.setColorAt(r,t)}),e.add(n)}return{add:r,finish:i}}function af(e,t){let n=[],r=(e,n)=>!t.some(t=>t.max.y>.24&&t.min.y<1.6&&e>t.min.x-.22&&e<t.max.x+.22&&n>t.min.z-.22&&n<t.max.z+.22);for(let t=0;t<3;t++){let i=new K;n.push(i),e.add(i);let{add:a,finish:o}=rf(i);for(let e=t;e<18;e+=3)for(let t=0;t<10;t++){let n=e*31+t*19,i=10.6+e*.59+.08*Math.sin(n),o=9.57+t*.58+.12*Math.cos(n);if(Math.abs(i-17.5)<.97||Math.abs(o-12)<.69||Math.hypot(i-13.6,o-13.9)<1.02||!r(i,o))continue;let s=1.48+.38*Math.sin(n*.4);a(i,s*.5,o,.042,s,.042,7566144),a(i,s+.05,o,.056,.21,.057,0xc3a262,.08);for(let e=0;e<5;e++){let t=n+e*2.39,r=s*(.22+e*.14),c=.24-e*.014,l=e%2?5727540:7700539;a(i+c*.6*Math.cos(t),r,o-c*.6*Math.sin(t),c*1.52,.038,.11,l,.6,t),a(i+c*1.72*Math.cos(t),r+.034,o-c*1.72*Math.sin(t),c,.025,.073,l,-.49,t)}n%3&&a(i+.06,s*.65,o,.076,.24,.093,0xd39839,-.29)}o()}let i=new K;i.position.set(13.6,0,13.9),e.add(i);let{add:a,finish:o}=rf(i);a(0,1,0,.105,2,.1,7819313),a(0,1.51,0,2.1,.09,.08,6636581,.05),a(0,1.26,0,.53,.74,.34,8861736);for(let e=-2;e<=2;e++)a(e*.095,.85,0,.083,.15+.12*Math.cos(e*4),.28,6434857);for(let e of[-1,1]){a(e*.56,1.51+e*.02,0,.64,.26,.23,8469034,e*-.07);for(let t=0;t<5;t++)a(e*.93,1.39+t*.046,0,.26,.021,.036,0xe0b05a,t*.08);a(e*.12,1.28,.179,.033,.6,.015,4599074)}o();let s=new K;s.position.y=1.92,i.add(s);let c=rf(s);c.add(0,0,0,.41,.47,.39,0xb99864);for(let e of[-1,1])c.add(e*.082,.033,.203,.065,.09,.026,1512976,e*.24);for(let e=-3;e<=3;e++)c.add(e*.04,-.11+.005*e*e,.204,.023,.052,.017,3612953,.34);c.add(0,.22,0,.74,.052,.69,4929322,-.06),c.add(0,.32,0,.46,.2,.44,3680802),c.finish(),i.rotation.y=-1.9;let l=!1,u=0,d=new W,f=new W;return(e,t)=>{for(let t=0;t<3;t++)n[t].rotation.z=.055*Math.sin(e*1.83+t*.55)+.021*Math.sin(e*3.1);t.getWorldDirection(d),f.copy(s.position).add(i.position).sub(t.position);let r=f.lengthSq()<225,a=f.normalize().dot(d);r&&a>.85&&(l=!0),l&&a<-.12&&e>u&&(s.rotation.y=Math.atan2(-f.x,-f.z)-i.rotation.y,l=!1,u=e+10)}}function of(e){let t=4734520,n=0xa3502c,r=new K;e.add(r),r.position.set(19,0,-12.8);let{add:i,finish:a}=rf(r);i(0,.01,0,4,.65,4,4474954);for(let e of[-1,1]){i(e*1.95,.28,0,.14,.15,4,9334852);for(let n of[-1.6,1.6])i(e*1.72,.51,n,.18,.57,.18,t)}for(let e of[-1,1])for(let r of[-1,1])i(e,2.1,r,.23,5,.25,n),i(e,2.2,0,.085,4.7,.1,t,e*.42,Math.PI/2);i(0,4.6,0,3.2,.36,3.2,t),i(0,5.55,0,2.1,1.72,2,n),i(0,5.83,1.01,1.76,.72,.05,2439229),i(-1.06,5.83,0,.04,.72,1.77,2439229),i(0,6.52,0,2.47,.16,2.45,t);for(let e of[-1,1]){i(-3.68,7.36,e*.43,.14,9.3,.14,n,1.14);for(let e=0;e<9;e++)i(-e*.86,5.69+e*.398,0,.09,.11,.91,t)}i(-7.89,6.8,0,.046,4.96,.046,t),i(-7.89,4.25,0,.4,.42,.3,n),i(-7.89,3.94,0,.12,.32,.1,t),i(-8.04,3.8,0,.37,.11,.1,t),a();let o=[-1,1].map(n=>{let r=new K;e.add(r),r.position.set(n*5,0,-19);let i=rf(r);i.add(0,0,0,.84,.39,.84,t),i.add(0,.48,0,.42,.71,.42,n>0?1403224:0xad3925),i.add(0,.54,0,.44,.17,.44,0xdec8a1),i.add(0,1,0,.085,.58,.085,t),i.finish();let a=new q(new J(.21,.24,.21),new li({color:n>0?7339962:0xff5634}));return r.add(a),a.position.y=1.32,{buoy:r,light:a}}),s=new Ki(new J,new li({color:0xb6d0cc,transparent:!0,opacity:.58,depthWrite:!1}),124);for(let e=0;e<124;e++){let t=(e%2?1:-1)*(2.2+e*.166);s.setMatrixAt(e,new en().makeScale(.21+.39*Math.sin(e)**2,.022,.063+.11*Math.cos(e)**2).setPosition(t,-.184,-9.6+.32*Math.sin(e*31)))}return e.add(s),e=>{o.forEach(({buoy:t,light:n},r)=>{t.position.y=-.26+.11*Math.sin(e*1.45+r),t.rotation.z=.12*Math.sin(e*1.8+r),n.visible=(e+r*1.2)%2.4<.85}),s.position.z=.42*Math.sin(e*1.48),s.material.opacity=.35+.26*Math.cos(e*1.48)}}var sf={battery:[`Схема маяка`,`Покажу щиток, аккумулятор и маяк. Оттуда — к катеру.`],rope:[`Схема колокола`,`Отмечу фал, журнал и колокол. Код всё равно прочти сам.`],bandage:[`Бинт`,`Верну одно сердце прямо сейчас. Последний бинт на смене.`]};function cf(e,t){let n=t.shortcut??`KeyT`,r=document.createElement(`button`);r.id=`trade24`,r.hidden=!0,r.textContent=matchMedia(`(pointer:coarse)`).matches?`Лавка`:n.slice(3)+` · Лавка`;let i=document.createElement(`dialog`);i.id=`counter24`,i.innerHTML=`<header><strong>ПРИЧАЛ 01　/　ЛАВКА</strong><button aria-label="Закрыть лавку">Уйти ×</button></header>
 <small></small><section></section><p role="status"></p><footer><button>Назад</button><button>Купить</button></footer>`,e.append(r,i);let[a,o,s]=i.querySelectorAll(`button`),c=i.querySelector(`section`),l=i.querySelector(`p`),u=i.querySelector(`footer`),d,f,p=!1,m=0;function h(e){d=void 0,u.hidden=!0,c.hidden=!1,l.textContent=e,m=+!t.free(),i.querySelector(`small`).textContent=`Кошелёк · `+t.balance()+` ЖТ　 /　 Только на эту ночь`,c.replaceChildren();for(let e of[`battery`,`rope`,`bandage`]){let n=document.createElement(`button`),r=e===`bandage`?p?`Продано`:t.health()>=2?`Здоровье полное`:``:f?f===e?`Куплено`:`Схема уже выбрана`:``;n.disabled=!!r,n.textContent=sf[e][0]+`　·　`+(r||(m?`1 ЖТ`:`Бесплатно`)),n.onclick=()=>{d=e,l.textContent=sf[e][1],c.hidden=!0,u.hidden=!1,s.textContent=m?`Подтвердить · 1 ЖТ`:`Взять бесплатно`,s.disabled=t.balance()<m,s.disabled&&(l.textContent+=` Не хватает ЖИРтонов.`),o.focus()},c.append(n)}}s.onclick=()=>{let e=d;if(i.open&&e&&t.allowed()&&!(e===`bandage`?p||t.health()>=2:f)){if(m!==+!t.free())return h(`Цена изменилась. Выбери ещё раз.`);if(m&&!t.charge())return h(`Покупка не прошла. Деньги остались у тебя.`);e===`bandage`?(p=!0,t.heal()):f=e,h(e===`bandage`?`Барыга: Перевязал. Береги себя, ёпта.`:`Барыга: Следи за стрелкой. Она показывает направление по прямой.`)}},o.onclick=()=>h(`Барыга: Бери, пока Ася не видит.`),a.onclick=()=>i.close(),i.onclose=t.resume;function g(){!r.hidden&&!i.open&&t.allowed()&&t.pause()&&(h(t.health()<2?`Барыга: Видок у тебя, брат. Бинт нужен?`:`Барыга: Чё ищешь? Схему бери одну на выбор.`),i.showModal())}return r.onclick=g,window.addEventListener(`keydown`,e=>{e.code!==n||e.repeat||e.defaultPrevented||r.hidden||(e.preventDefault(),g())}),{update(e){r.hidden=!e},route:()=>f}}var lf=[[`Первый съёб`,`Впервые сбеги`],[`Тише мыши`,`Сбеги без погони`],[`Бессмертный`,`Сбеги без урона`],[`Механик`,`Уедь на тракторе`],[`Радист`,`Пройди кордон`],[`Дежавю`,`Заверши петлю`],[`Не сегодня`,`Сбеги с одним сердцем`],[`Пешком полезнее`,`Сбеги без бега`],[`Марафонец`,`Преодолей 10 км`],[`Куда я попал`,`Спустись в бункер`],[`Бизнесмен`,`Накопи 50 ЖИРтонов`],[`В тени`,`Спрячься 25 раз`],[`Ночная смена`,`Выиграй в «Кошмаре»`],[`Домой до рассвета`,`Пройди все четыре локации`]];function uf(e){let t=e&&typeof e==`object`?e:{};function n(e){let n=t[e];return typeof n==`number`&&Number.isFinite(n)&&n>=0&&n<1e10?n:0}let r={seconds:n(`seconds`),meters:n(`meters`),hides:n(`hides`),wins:n(`wins`),runs:n(`runs`),maps:n(`maps`)&15,awards:n(`awards`)&16383},i,a=!1,o=!1,s=!1,c=!1,l=[];function u(e,t=!0){t&&!(r.awards&1<<e)&&(r.awards|=1<<e,l.push(lf[e][0]))}function d(e,t,n,l,d,f){if(o||=l,s||=d,c||=f<2,r.seconds+=Math.min(.5,e),i&&!a&&!n){let e=Math.hypot(t.x-i.x,t.z-i.z);e<1&&Math.abs(t.y-i.y)<.5&&(r.meters+=e)}i?(i.x=t.x,i.y=t.y,i.z=t.z):i={x:t.x,y:t.y,z:t.z},n&&!a&&r.hides++,a=n,u(8,r.meters>=1e4),u(9,t.y<-2),u(11,r.hides>=25)}function f(e,t,n,i,a,d){return r.runs++,u(10,a>=50),e&&(r.wins++,r.maps|=1<<t-1,u(0),u(1,!o),u(2,!c&&n===2),u(3,i.includes(`трактор`)),u(4,t===3),u(5,t===4),u(6,n===1),u(7,!s),u(12,d),u(13,r.maps===15)),l.length?`
★ `+l.join(` · `):``}function p(e){e.replaceChildren();let t=document.createElement(`p`);t.textContent=`Победы `+r.wins+` / `+r.runs+`   ·   `+Math.floor(r.seconds/60)+` мин   ·   `+(r.meters/1e3).toFixed(2)+` км   ·   Укрытия `+r.hides,e.append(t),lf.forEach(([t,n],i)=>{let a=document.createElement(`div`),o=!!(r.awards&1<<i);a.classList.toggle(`earned`,o);let s=document.createElement(`strong`);s.textContent=(o?`★ `:`◇ `)+t,a.append(s,document.createTextNode(n)),e.append(a)})}return{data:r,tick:d,finish:f,show:p}}var df=e=>Math.cos(Math.acos(e)+Math.PI/36),ff=[{kind:`busya`,walk:1.55,run:3.42,cone:df(.38),name:`Буся`,nick:`ПулиОтБуси`,color:0xa85733,height:2.2,sight:13},{kind:`asya`,walk:1.82,run:3.92,cone:df(.54),name:`Ася`,nick:`АсяMode1337`,color:0xd1d5d0,height:1.85,sight:15},{kind:`owl`,walk:1.22,run:3.62,cone:df(.1),name:`Пердосрюк`,nick:`Лесной волк`,color:3420234,height:2.08,sight:17}],pf={...ff[2],sight:24,cone:Math.cos(110*Math.PI/180),walk:1.55};function mf(e,t,n,r=!1){return t<=e.sight&&(n>t*e.cone||r&&t<2.1)}function hf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new jr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=gf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=gf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function gf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function _f(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var vf=new Map,yf=[];function bf(e,n=1,r=n){let i=e+`@`+n+`x`+r,a=vf.get(i);if(a)return a;let o;return yf.push(new Promise(e=>{o=e})),a=new $s().load(`/nikita-horror/assets/surfaces/`+e+`.webp`,o,void 0,o),a.wrapS=a.wrapT=t,a.repeat.set(n,r),a.colorSpace=ze,a.anisotropy=[`wood`,`dirt`,`steel`].includes(e)?2:1,vf.set(i,a),a}var xf=()=>Promise.all(yf);function Sf(e){let t=e===8941653,n=e===6898480,r=e===0xe49e39;return new fs({map:t?bf(`sand`,15,8.33):bf(n?`wood`:`coat`),color:t?0xffffff:n?0xffefe0:new Pn(e).multiplyScalar(2.25),roughness:r?.4:n||t?.94:.66,metalness:r?.52:n||t?0:.14})}function Cf(e,t,n){let r=e.children.find(e=>e.userData.terrain);if(!r)return;let i=document.createElement(`canvas`);i.width=1024,i.height=768;let a=i.getContext(`2d`);a.fillStyle=`#eee`,a.fillRect(0,0,i.width,i.height),a.setTransform(16,0,0,16,512,384);let o=762,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296;function c(e,t,n,r,i){a.save(),a.translate(e,t),a.scale(n,r);let o=a.createRadialGradient(0,0,.1,0,0,1);o.addColorStop(0,`rgba(9,8,7,`+i+`)`),o.addColorStop(1,`#11100f00`),a.fillStyle=o,a.fillRect(-1,-1,2,2),a.restore()}for(let e=0;e<580;e++)c(s()*50-25,s()*32-16,.45+s()*3,.25+s()*1.7,.06+s()*.21);for(let e of t){let{min:t,max:n}=e;if(t.y>.45||n.y<0||n.z-t.z>6&&n.x-t.x>6)continue;let r=(t.x+n.x)/2,i=(t.z+n.z)/2,a=(n.x-t.x)/2,o=(n.z-t.z)/2;c(r,i,.58+a*1.35,.58+o*1.35,.8)}if(n){c(7,2.5,2.05,3.55,.98);for(let e of[-1,1])for(let t=0;t<57;t++){a.save();let n=t*.175+1;a.translate(7+e*.96+.14*(n-2.5)-.022*(n-2.5)**2,n),a.rotate(-.16+.044*(n-2.5)),a.fillStyle=`rgba(15,9,4,`+(.35*s()+.21)*(1-t/60)+`)`;for(let e of[-1,1])a.rotate(e*.55),a.fillRect(e*.085-.1,-.04,.2,.08),a.rotate(-e*.55);a.restore()}}else{for(let e=0;e<124;e++)c(e*.45-27,-9+s()*.5,1.4,.85+s(),.39);for(let[e,t]of[[-8,5],[9,9],[5,-2]])c(e,t,4.7,3.1,.69)}for(let e=0;e<38;e++){let t=(n?-5:0)+Math.sin(e*.17)*.52+(e%2?.13:-.13),r=(n?-2:-8)+e*.41;a.fillStyle=`rgba(25,20,16,`+(.18+s()*.35)+`)`,a.fillRect(t,r,.13,.18),a.fillRect(t,r+.24,.13,.08)}let l=new xa(i);if(l.repeat.set((n?180:54)/64,(n?180:30)/48),l.offset.set(.5-.5*l.repeat.x,.5-.5*l.repeat.y-(n?0:.125)),!n){a.globalCompositeOperation=`multiply`,a.fillStyle=`#74879c`,a.fillRect(-32,-24,64,48),a.globalCompositeOperation=`screen`;for(let[e,t,n]of[[-11,-3.2,5],[13,-4.5,4],[-6.3,4.15,3],[7.3,8.15,3],[6.7,-2.85,3]]){let r=a.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,`#ffb84cde`),r.addColorStop(.4,`#ff8b334d`),r.addColorStop(1,`#ff772200`),a.fillStyle=r,a.fillRect(e-n,t-n,n*2,n*2)}let e=r;e.material=new li({map:r.material.map,lightMap:l,lightMapIntensity:3.85})}else r.material.aoMap=l,r.material.needsUpdate=!0}function wf(e){let t=document.createElement(`canvas`),n=t.width=e?512:1024,r=t.height=e?384:768,i=t.getContext(`2d`);i.setTransform(n/33,0,0,(e?-1:1)*r/27,n*.5,r*.5);let a=105,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;i.fillStyle=e?`#14181d`:`#3e3b36`,i.fillRect(-17,-14,34,28);for(let e=-16;e<=16;e++)for(let t=-13;t<=13;t++)i.fillStyle=o()>.48?`#12131518`:`#bcc1ae0d`,i.fillRect(e,t,1,1),i.strokeStyle=`#060b0e60`,i.lineWidth=.024,i.strokeRect(e,t,1,1);for(let e=0;e<17500;e++)i.fillStyle=e%2?`#0206092a`:`#d0c4bd18`,i.fillRect(o()*33-16.5,o()*27-13.5,.04+o()*.086,.038);function s(e,t,n,r,a){i.save(),i.translate(e,t),i.scale(n,r);let o=i.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,a),o.addColorStop(1,a.slice(0,7)+`00`),i.fillStyle=o,i.fillRect(-1,-1,2,2),i.restore()}for(let t of[-9,-3,3,9]){for(let n=-9;n<=9;n+=2)s(t,n,e?1.27:3.88,2.65,e?`#caf2e24d`:`#97bdac24`);if(!e)for(let e of[-4,3])s(t,e,2.22,3.8,`#020a0bfa`)}s(-9,-8,4,5,`#aa271c94`),s(10,9,5,4,`#ff934472`),s(0,-10,3.8,4,`#4de7bc89`);let c=new xa(t);return c.colorSpace=ze,new li({map:c,toneMapped:!1})}function Tf(){let e=document.createElement(`canvas`);e.width=512,e.height=128;let t=e.getContext(`2d`),n=[`#755139`,`#772924`,`#786b4a`,`#274c4d`],r=[`МУКА`,`ТОМАТ`,`САХАР`,`СОЛЬ`],i=new xa(e);return i.colorSpace=ze,r.map((e,r)=>{t.save(),t.translate(128*r,0),t.fillStyle=n[r],t.fillRect(0,0,128,128),t.fillStyle=`#efe2b897`;for(let e of[16,97])t.fillRect(5,e,118,5);t.font=`bold 21px sans-serif`,t.textAlign=`center`,t.fillText(e,64,62),t.fillRect(40,70,48,1),t.fillRect(47,76,34,2);for(let e=0;e<12;e++)t.fillRect(87+e*2,106,1,7);let a=t.createLinearGradient(0,0,0,128);a.addColorStop(0,`#000000ad`),a.addColorStop(.38,`#0e11143d`),a.addColorStop(.92,`#00000075`),a.addColorStop(1,`#000000d6`),t.fillStyle=a,t.fillRect(0,0,128,128),t.restore();let o=i.clone();return o.repeat.set(118/512,.921875),o.offset.set((128*r+5)/512,5/128),new li({map:o,toneMapped:!1})})}function Ef(e,n){let r=new Map;function i(e,n){let r=document.createElement(`canvas`),i=r.width=r.height=512,a=r.getContext(`2d`);a.drawImage(e,0,0,i,i);let o=a.getImageData(0,0,i,i).data,c=new Float32Array(i*i),u=new Uint8Array(i*i*4),d=new Uint8Array(u.length);for(let e=0;e<c.length;e++)c[e]=(o[4*e]+2*o[4*e+1]+o[4*e+2])/1020;for(let e=0;e<c.length;e++){let t=e%i,r=Math.floor(e/i),a=e*4,o=c[r*i+(t+i-1)%i],s=c[r*i+(t+1)%i],l=c[(r+i-1)%i*i+t],f=c[(r+1)%i*i+t],p=(o-s)*2.5,m=(f-l)*2.5,h=127/Math.hypot(p,m,1);u[a]=128+p*h,u[a+1]=128+m*h,u[a+2]=128+h;let g=kt.clamp((o+s+l+f)*.25-c[e],-.2,.2);d[a]=255-Math.max(0,g*335),d[a+1]=Math.min(255,244-c[e]*(n===`steel`?90:33)+g*70),d[a+2]=Math.min(255,242-g*60),d[a+3]=u[a+3]=255}function f(e){let n=new Pi(e,i,i);return n.flipY=!0,n.generateMipmaps=!0,n.minFilter=l,n.magFilter=s,n.wrapS=n.wrapT=t,n.needsUpdate=!0,n}return[f(u),f(d)]}let a=[],o=new Set;e.traverse(e=>{e instanceof q&&e.geometry.attributes.uv&&e.material instanceof fs&&o.add(e.material)});for(let e of o){let t=e.map,o=t?.image;if(!t||!(o instanceof HTMLImageElement)||!o.naturalWidth)continue;let s=o.src.match(/surfaces\/(wood|coat|dirt|steel|sand)\.webp/)?.[1];if(!s)continue;r.has(s)||r.set(s,i(o,s));let[c,l]=r.get(s).map(e=>{let n=e.clone();return n.repeat.copy(t.repeat),n.offset.copy(t.offset),n.needsUpdate=!0,n});t.anisotropy=Math.min(n,8),t.needsUpdate=!0;let u={normalMap:e.normalMap,roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,aoMap:e.aoMap};e.normalMap||(e.normalMap=c,e.normalScale.setScalar(s===`steel`?.48:.76)),e.roughnessMap??=l,e.metalness>0&&(e.metalnessMap??=l),e.aoMap??=l,e.needsUpdate=!0;let d={normalMap:e.normalMap,roughnessMap:e.roughnessMap,metalnessMap:e.metalnessMap,aoMap:e.aoMap};a.push(t=>{Object.assign(e,t?d:u),e.needsUpdate=!0})}let c=!0;return e=>{if(e!==c){c=e;for(let t of a)t(e)}}}function Df(e,t=[]){let n=[],r=[];for(let i of e.children){if(!(i instanceof q)||i.name===`eye`||t.includes(i)||i.children.length||!i.visible)continue;let e=i.material;if(!(e instanceof fs)||e.map||e.transparent||e.emissive.getHex()!==0||e.metalness>.1)continue;i.updateMatrix();let a=i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone();a.applyMatrix4(i.matrix);let o=new Float32Array(a.attributes.position.count*3);for(let t=0;t<o.length;t+=3)e.color.toArray(o,t);a.setAttribute(`color`,new gr(o,3)),n.push(a),r.push(i)}if(n.length<2)return;let i=hf(n);if(!i)return;let a=new q(i,new fs({vertexColors:!0,roughness:.89}));a.castShadow=a.receiveShadow=!0,r.forEach(e=>{e.visible=!1}),e.add(a)}function Of(e){let t=new Map;for(let n of e.children)n instanceof K&&/^rural:(wooden_barrels|barrel_|wooden_crate|wooden_bucket|namaqualand_boulder|metal_jug|wine_barrel|wooden_table|vintage_oil_lamp|wooden_lantern|can_rusted)/.test(n.name)&&(n.updateMatrixWorld(!0),n.traverseVisible(e=>{if(!(e instanceof q)||e.material.transparent||Array.isArray(e.material))return;let n=t.get(e.geometry)??[];n.push(e),t.set(e.geometry,n)}));for(let[n,r]of t){if(r.length<2||r.some(e=>e.material!==r[0].material))continue;let t=new Ki(n,r[0].material,r.length);t.receiveShadow=!0,t.userData.fixed=!0,r.forEach((e,n)=>{t.setMatrixAt(n,e.matrixWorld),e.visible=!1}),e.add(t)}}function kf(e){let t=e.name===`meadow`,n=e.name.startsWith(`rural:`),r=e.userData.trees,i=e.instanceMatrix.array.slice(),a=e.instanceColor?.array.slice(),o=e.geometry;o.computeBoundingSphere();let s=[],c=new en,l=t?e.userData.fullCount:e.instanceMatrix.count;for(let t=0;t<l;t++)e.getMatrixAt(t,c),s.push(o.boundingSphere.clone().applyMatrix4(c));e.frustumCulled=!1,e.instanceMatrix.setUsage(Ge),e.instanceColor?.setUsage(Ge);let u=-1,d=new Int32Array(l).fill(-1);return(c,f,p,m)=>{let h=0,g=!1,_=e.userData.density??l,v=t?m?11:17:n?m?15:22:p;for(let n=0;n<_;n++){let l=s[n],u=l.center.distanceToSquared(f.position);if(!(u>(v+l.radius)**2||!c.intersectsSphere(l))&&!(t&&u>49&&n%5>1)&&!(r&&!(o instanceof Da)&&u>441&&n%3==1)){if(d[h]!==n){g=!0,d[h]=n;let t=e.instanceMatrix.array;for(let e=0;e<16;e++)t[h*16+e]=i[n*16+e];if(a&&e.instanceColor)for(let t=0;t<3;t++)e.instanceColor.array[h*3+t]=a[n*3+t]}h++}}(g||u!==h)&&(e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),u=h),e.count=h,e.visible=h>0}}function Af(e,t){let n=bf(`sky`);t||(n.colorSpace=``);let r=new W,i=new q(new $o(1,48,20),t?new li({map:n,side:1,depthWrite:!1,toneMapped:!1,fog:!1,color:0xc1dbed}):new us({uniforms:{stars:{value:n},moonDir:{value:r}},side:1,depthWrite:!1,vertexShader:`
    varying vec2 coord;
    varying float halo;
    uniform vec3 moonDir;
    void main(){
      coord=uv;
      float c=max(dot(position,moonDir),0.);
      halo=pow(c,44.)*.19+pow(c,150.)*.25;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_Position.z=gl_Position.w*.99999;
    }`,fragmentShader:`
    varying vec2 coord;
    varying float halo;
    uniform sampler2D stars;
    void main(){
      gl_FragColor=vec4(texture2D(stars,coord).rgb*vec3(.73,.85,1.)+halo*vec3(.95,.78,.62),1.);
    }`}));i.renderOrder=900,i.frustumCulled=!1,e.add(i);let a=document.createElement(`canvas`);a.width=a.height=64;let o=a.getContext(`2d`),s=o.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,`#fff`),s.addColorStop(.14,`#ffffff82`),s.addColorStop(.44,`#ffffff32`),s.addColorStop(1,`#ffffff00`),o.fillStyle=s,o.fillRect(0,0,64,64);let c=new xa(a);function l(t,n,r,i,a,o){let s=new ni(new Hr({map:c,color:a,opacity:o,transparent:!0,blending:2,depthWrite:!1,fog:!1}));return s.position.set(t,n,r),s.scale.setScalar(i),e.add(s),s}let u=[];e.traverse(e=>{e instanceof _c&&u.push(e)});let d=u.filter(t=>t.parent===e&&t.intensity>0&&t.position.y>1).map(e=>{let{x:t,y:n,z:r}=e.position,i=t===5.2||t===12.4;return{l:e,o:l(t,n-(i?.26:.03),r+(i?.48:.12),1.9,e.color.getHex(),.42)}}),f=[];if(t)for(let{o:e}of d)for(let t=0;t<38;t++){let t=f.length*13.85;f.push(e.position.x+Math.sin(t)*1.6,e.position.y-1+Math.sin(t*7),e.position.z+Math.cos(t*2.7)*1.32)}let p=new va(new jr().setAttribute(`position`,new yr(f,3)),new pa({size:.023,color:0xffd587,transparent:!0,opacity:.48,depthWrite:!1}));t&&e.add(p);let m=[];if(t){for(let e of u)e.layers.set(5);for(let t=0;t<4;t++){let t=new _c(0,1,1);e.add(t),m.push(t)}}let h=u.map(e=>({l:e,p:new W,score:0})),g=new Cr;return(e,n,a)=>{t||r.set(6,9,-19).sub(e.position).normalize(),i.position.copy(e.position),i.scale.setScalar(e.far-.4),i.updateMatrixWorld();for(let{o:t,l:n}of d)t.visible=n.visible&&n.intensity>.01&&t.position.distanceToSquared(e.position)<550;if(!t)return;let o=performance.now()*52e-5;p.visible=!a,p.position.set(.13*Math.sin(o),.19*Math.sin(o*1.7),.12*Math.cos(o)),p.updateMatrixWorld();for(let t of h){let r=t.l,i=!0;for(let e=r;e;e=e.parent)e.visible||(i=!1);t.p.setFromMatrixPosition(r.matrixWorld),g.center.copy(t.p),g.radius=r.distance*.4,t.score=i?r.intensity*(n.intersectsSphere(g)?1:.12)/(1+t.p.distanceToSquared(e.position)):0}h.sort((e,t)=>t.score-e.score),m.forEach((e,t)=>{let{l:n,p:r,score:i}=h[t];e.position.copy(r),e.updateMatrixWorld(),e.color.copy(n.color).multiplyScalar(i>0?n.intensity:0),e.distance=n.distance,e.decay=n.decay})}}function jf(e){let t=new Xi,n=new en,r=e.children.filter(e=>e instanceof Ki&&(e.userData.trees||e.name===`meadow`)).map(kf);e.onBeforeRender=(i,a,o)=>{t.setFromProjectionMatrix(n.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));let s=e.fog instanceof In?e.fog.far:38;for(let n of r)n(t,o,s,s<=25||e.userData.budget>=2)}}function Mf(e,t,n,r){let i=t;Cf(e,n,r),Nf(e,r),Of(e);let a=e.getObjectByName(`ridge`),o=Af(e,r),s=e.children.filter(e=>e instanceof Ki&&(e.userData.trees||e.userData.fixed||e.name===`meadow`||e.name.startsWith(`rural:`))).map(kf),c=new Xi,l=new en,u=e.children.filter(e=>e instanceof K&&e.name.startsWith(`rural:`)).map(e=>({o:e,sphere:new Qn().setFromObject(e).getBoundingSphere(new Cr)})),d=e.children.filter(e=>e instanceof q&&e.geometry instanceof J&&!e.rotation.x&&!e.rotation.z&&!e.rotation.y&&e.geometry.parameters.height>2.25&&Math.max(e.geometry.parameters.width,e.geometry.parameters.depth)>2.1).map(e=>new Qn().setFromObject(e));function f(e){let t=i.position,n=e.center,r=e.radius;for(let e of d){let i=e.min,a=e.max,o=a.x-i.x>a.z-i.z?`z`:`x`,s=o===`x`?`z`:`x`,c=n[o]-t[o];if(Math.abs(c)<=r)continue;let l=((i[o]+a[o])*.5-t[o])/c;if(l<=0||l>=1-r/Math.abs(c))continue;let u=l*r/(Math.abs(c)-r),d=n[s]-t[s],f=n.y-t.y,p=t[s]+l*d,m=t.y+l*f,h=u*(Math.abs(c)+Math.abs(d)),g=u*(Math.abs(c)+Math.abs(f));if(p-h>i[s]&&p+h<a[s]&&m-g>i.y&&m+g<a.y)return!0}return!1}e.onBeforeRender=(n,r,d)=>{i=d instanceof pc?d:t,l.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),c.setFromProjectionMatrix(l);let p=e.fog instanceof In?e.fog.far:38,m=p<=25||e.userData.budget>=2;a&&(a.position.set(i.position.x*.8,-1,i.position.z+i.far-2),a.updateMatrixWorld()),o(i,c,m);for(let e of s)e(c,i,p,m);for(let{o:e,sphere:t}of u)e.visible=t.center.distanceToSquared(i.position)<Math.min(p+t.radius,8+t.radius*32)**2&&c.intersectsSphere(t)&&!f(t)}}function Nf(e,t){let n=new Ki(new Yo(1,0),new hs({flatShading:!0}),130),r=new Dn,i=new Pn,a=64,o=()=>(a=Math.imul(a,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<130;e++){let a=.028+o()**2*.105;r.position.set(t?Math.sin(e*18)*9+2:o()*46-23,-.011,t?2+Math.cos(e*13)*2:-8.7+o()**2*2.7),r.scale.set(a,a*.48,a*.78),r.rotation.y=o()*6.28,r.updateMatrix(),n.setMatrixAt(e,r.matrix),n.setColorAt(e,i.setHSL(.085,.12,.17+o()*.23))}if(n.userData.fixed=!0,e.add(n),t)return;let s=new Ki(new es(1,.077,5,18),new hs({color:0xb38a5b}),12);for(let e=0;e<12;e++){let t=.21+e%6*.041;r.position.set(e<6?1.02:-1.04,.113,e<6?-10.14:-13.48),r.rotation.set(Math.PI/2,0,e),r.scale.set(t,t,.31),r.updateMatrix(),s.setMatrixAt(e,r.matrix)}e.add(s);let c=new K;for(let[e,t]of[[9,9],[5,-2]])for(let n=0;n<4;n++){let r=e-2.22+.22*n,i=.32+n%3*.14,a=new q(new Da(.013,.013,i,4),new fs({color:0xa27850}));a.position.set(r,2.7-i*.5,t+1.69),c.add(a);let o=new q(new Zo(.125),new fs({color:n%2?0xe16325:0xe6d6ad}));o.scale.y=1.56,o.position.set(r,2.66-i,t+1.69),c.add(o)}Df(c),e.add(c)}function Pf(e){let t=e===`busya`,n=new K;n.name=`hunter:`+e;let r=(e,t=0)=>new fs({color:e,emissive:t,flatShading:!0}),i=r(t?0x9d5031:0xc2c3bd),a=r(t?5515808:5592160),o=r(t?0xe0ad74:0xfff0d7),s=i,c=r(1381657),l=r(0xffcc66,0xff740a);function u(e,t,n,r=0){let i=new Ni;return e.add(i),i.position.set(t,n,r),i}function d(e,t,n,r,i,a,o,s,c=new Aa(1)){let l=new q(c,t);return e.add(l),l.position.set(n,r,i),l.scale.set(a,o,s),l.castShadow=!0,l}let f=u(n,0,.87),p=u(f,0,.8,.05);d(f,s,0,.26,0,t?.37:.294,.49,.224),d(f,s,0,.03,0,.29,.23,.197),d(f,o,0,.325,.105,.211,.339,.15),d(p,i,0,0,0,.314,t?.326:.298,.284),t&&d(p,o,0,.083,.237,.066,.187,.055);let m=u(p,0,-.125,.206);d(m,a,0,-.028,.051,.121,.046,t?.1:.082),d(m,o,0,-.055,.052,.098,.032,.082);let h=r(t?8858913:2252142),g=r(0xc39652);d(f,h,0,.587,.018,.24,.082,.211),d(f,g,0,.493,.234,.046,.065,.016,new Zo);let _=[],v=[],y=[],b=[],x=[];for(let e of[-1,1]){let m=u(p,e*.205,.164);if(x.push(m),t?(d(m,i,0,.112,0,.182,.412,.092,new Oa(1,1,6)),d(m,r(0xc78271),0,.117,.045,.125,.301,.067,new Oa(1,1,6))):(d(m,i,0,.068,0,.146,.324,.136,new Oa(1,1,4)),d(m,r(0xab696d),0,.068,.063,.078,.215,.067,new Oa(1,1,4))),d(p,a,.124*e,.042,.212,.118,.098,.064),d(p,l,.119*e,.037,.27,t?.075:.055,t?.074:.052,.025),d(p,c,.119*e,.037,.294,t?.046:.012,t?.052:.041,.013),d(p,i,.126*e,.119,.245,.13,.04,.05).rotation.z=e*.31,d(p,o,.074*e,-.091,.262,.111,.098,t?.097:.077),!t)for(let t of[-1,0,1])d(p,a,.227*e,-.088+t*.025,.309,.255,.006,.007,new J).rotation.z=t*e*.19;d(p,o,.105*e,.059,.304,.011,.014,.006),d(p,o,.063*e,-.173,.309,.016,.06,.016,new Oa(1,1,6)).rotation.x=Math.PI;for(let n=0;n<3;n++){let r=d(p,n===1?o:i,e*(.265-n*.027),-.069-.046*n,.104,.079,.186,.067,new Oa(1,1,5));r.rotation.z=-e*(1.97+.29*n),d(f,n===1?i:o,e*(.11-.021*n),.443-.064*n,.198,.071,.172,.051,new Oa(1,1,5)).rotation.z=e*2.83,t||(d(p,a,.061*e,.154+.033*n,.212-.029*n,.015,.065,.017).rotation.z=e*.48)}let h=u(f,e*(t?.314:.263),.465),g=u(h,0,-.331);_.push(h),y.push(g),d(h,s,0,-.123,0,.137,.232,.145),d(g,i,0,-.125,0,.103,.219,.106),d(g,a,0,-.225,0,.112,.065,.114),d(g,o,0,-.321,.027,.105,.127,.106);for(let e=-1;e<=1;e++)d(g,o,e*.057,-.39,.071,.043,.07,.058);for(let e=-1;e<=1;e++)d(g,a,e*.057,-.439,.106,.017,.068,.017,new Oa(1,1,5)).rotation.x=2.76;if(!t)for(let e=0;e<2;e++)d(h,a,0,-.13-.076*e,0,.131-e*.01,.03,.146-e*.01);let S=u(n,e*.148,.824),C=u(S,0,-.365);v.push(S),b.push(C),d(S,s,0,-.16,0,.143,.263,.155),d(C,i,0,-.163,0,.107,.232,.114),d(C,a,0,-.342,.04,.132,.122,.193);for(let e=-1;e<=1;e++)d(C,o,e*.068,-.38,.171,.053,.065,.082)}d(p,c,0,-.044,t?.351:.334,.072,.054,.047);let S=u(f,0,.08,-.14);d(S,i,0,.102,-.237,.072,.074,t?.26:.397).rotation.x=.38;let C=u(S,0,t?.18:.24,t?-.412:-.561);d(C,t?o:a,0,.065,-.077,.075,.078,.164).rotation.x=.65;for(let e of[p,f,m,..._,...y,...b,...x])Df(e);function w(e,n,r,i,a){let o=n*(t?4.7:5.3),s=r?Math.sin(o):0;f.position.y=.87+.012*Math.sin(3*e)+.028*Math.abs(s),f.rotation.x=i?.2:.04,f.rotation.y=.12*s,p.rotation.x=-f.rotation.x+.045*Math.cos(e*2),p.rotation.y=(a?.5:.086)*Math.sin(e*(a?4:1.55)),m.rotation.x=(i?.32:.044)+.041*Math.sin(e*(i?10:4)),l.emissiveIntensity=i?1.32:a?.74:.39,p.rotation.z=a?.235*Math.sin(e*2.55):.026*s,C.rotation.y=Math.sin(e*5+.68)*.58,S.rotation.y=Math.sin(e*4)*.43;for(let n=0;n<2;n++){let c=n?1:-1;v[n].rotation.x=c*s*(i?.67:.43),b[n].rotation.x=r?.57*Math.max(0,c*Math.cos(o)):0,_[n].rotation.z=c*(i?.35:.18),_[n].rotation.x=-c*s*.51-(i?.62:0),y[n].rotation.x=-.24-(i?.48:0)+.08*Math.sin(e*3+n),x[n].rotation.x=i?-.56:a?Math.sin(e*6+c)*.31:.043*Math.sin(e*2+c),x[n].rotation.z=c*(t?-.59:-.31)+.085*s}}w(0,0,!1,!1,!1);let T=t?2.16:1.98;return n.scale.setScalar(T/new Qn().setFromObject(n).getSize(new W).y),{group:n,head:p,arms:_,legs:v,height:T,pose:w}}function X(e,t,n,r,i,a){let o=new q(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o}var Ff=(e,t=.8)=>new fs({color:e,roughness:t});function If(e=0){let t=new K,n=Ff(0xe4ac87),r=Ff(0xb8755b),i=Ff(0xb48548),a=Ff(5658205),o=Ff(3618624),s=Ff(0xf1e8cf);e&&a.color.setHex([0,555220,2993094,5592419,1383729,9839928,0xb7dadf,3560778][e]);let c=Ff(1644834),l=Ff(1052954),u=Ff(9448754),d=e===4||e===5;d&&(c.color.setHex(e===4?0xd4dedb:2106937),l.color.setHex(1385272),u.color.setHex(0xf6f2dd),o.color.setHex(e===4?3424341:0xf9cf71));function f(e,t,n,r,i,a,o,s){let c=X(e,new $o(1,12,8),t,n,r,i);return c.scale.set(a,o,s),c}function p(e,t,n,r,i,a,o,s){return X(e,new J(a,o,s),t,n,r,i)}let m=new K,h=new K;if(t.add(m),m.position.y=.73,m.add(h),h.position.y=.65,f(m,c,0,-.045,0,.225,.134,.163),f(m,a,0,.19,0,.266,.364,.194),d){let t=Ff(e===4?0xa82d3b:1780551);p(m,s,0,.194,.197,.126,.112,.014);for(let e=-1;e<=1;e++)p(m,t,.037*e,.18,.208,.023,.074,.011);p(m,l,0,.232,.208,.12,.028,.012);for(let e=-1;e<=1;e++)p(m,s,.034*e,.233,.216,.011,.011,.008);for(let e of[-1,1])p(m,s,.076*e,.311,.183,.134,.012,.014).rotation.z=e*.16,p(m,o,.116*e,.021,.156,.095,.019,.017)}else if(e<2){for(let e=0;e<5;e++){let t=[.241,.262,.268,.261,.247][e];f(m,a,0,-.044+e*.117,.006,t,.129,t*.77)}f(m,u,0,.454,-.084,.275,.14,.181),f(m,s,0,.471,-.082,.259,.123,.19)}else{for(let e of[-1,1])p(m,a,.078*e,.447,.142,.118,.123,.04).rotation.z=e*.57;p(m,o,.117,.301,.175,.057,.024,.021)}if(X(m,new Da(.085,.096,.18,10),n,0,.475,0),e<2){p(m,o,0,.088,.212,.019,.426,.018),p(m,s,0,.37,.203,.145,.184,.026).rotation.x=-.26,p(m,o,0,.36,.235,.012,.166,.012);for(let e of[-1,1])p(m,s,e*.039,.385,.24,.009,.124,.012).rotation.z=e*.09;p(m,s,0,.28,.244,.017,.041,.013)}for(let t of[-1,1])e<2&&(f(m,s,t*.126,.42,.122,.056,.182,.075).rotation.z=-t*.58,f(m,a,t*.178,.393,.113,.063,.17,.078).rotation.z=-t*.47,p(m,o,t*.16,.075,.17,.022,.15,.025).rotation.z=-t*.53),f(h,n,t*.153,-.016,0,.033,.049,.03);f(h,n,0,.014,0,.163,.185,.151),f(h,n,0,-.06,.023,.146,.119,.135),f(h,n,0,-.045,.154,.021,.022,.015),f(h,r,0,-.098,.153,.042,.006,.005);for(let e of[-1,1])f(h,s,e*.061,-.012,.144,.031,.011,.008).name=`eye`,f(h,o,e*.057,-.012,.151,.013,.014,.006).name=`eye`,f(h,s,e*.054,-.008,.157,.003,.003,.002).name=`eye`,f(h,Ff(7557432),e*.062,.023,.143,.044,.009,.006).rotation.z=-e*.1;f(h,i,0,.097,-.022,.187,.144,.174);let g=[i,Ff(0xc19555),Ff(0xc8a060),Ff(0xa97e46)];for(let e=0;e<40;e++){let t=e*Math.PI/20,n=Math.max(0,Math.cos(t)),r=.019+.052*n+.013*Math.sin(5*t)-.02*Math.sin(t)*n,i=new Ba([new W(-.043,.222,-.035),new W(.137*Math.sin(t)-.024,.173,.125*Math.cos(t)-.01),new W(.177*Math.sin(t),r+.031,.167*Math.cos(t)),new W(.18*Math.sin(t)+.008,r-.041,.163*Math.cos(t))]),a=new ts(i,7,.022,5,!1),o=a.attributes.position;for(let e=0;e<=7;e++){let t=i.getPointAt(e/7);for(let n=0;n<6;n++){let r=e*6+n,i=new W().fromBufferAttribute(o,r).sub(t).multiplyScalar(e===7?.06:e===6?.82:1).add(t);o.setXYZ(r,i.x,i.y,i.z)}}a.computeVertexNormals(),X(h,a,g[e*7%4],0,0,0)}function _(r,i){let h=X(i?m:t,new Da(i?.069:.082,i?.09:.096,i?.43:.586,10),i?e>=2?n:a:d?n:c,r*(i?.276:.11),i?.391:.648,0);if(h.geometry.translate(0,i?-.18:-.265,0),i){for(let t=0;t<(e>=2?2:5);t++)f(h,a,r*.018,-t*.086,0,.092-t*.004,.099,.106-t*.004);f(h,o,r*.016,e>=2?-.15:-.391,0,.073,.049,.081),f(h,n,r*.016,-.456,.01,.055,.083,.061);for(let e=0;e<4;e++)f(h,n,r*.018,-.507+.004*e,-.021+e*.022,.028,.036,.014);r<0&&(X(h,new Da(.076,.076,.036,10),l,0,-.392,0),p(h,s,-.065,-.392,.014,.021,.036,.043)),f(h,n,-r*.024,-.445,.042,.026,.046,.026)}else{f(h,c,0,-.138,0,.112,.23,.124),d?(X(h,new Da(.108,.113,.19,10),c,0,-.205,0),p(h,o,r*.098,-.189,0,.019,.19,.04),f(h,s,0,-.485,0,.097,.076,.102)):f(h,c,0,-.442,0,.091,.143,.099),f(h,l,0,-.551,.04,.096,.091,.158),f(h,u,0,-.619,.04,.098,.029,.16);for(let e=0;e<3;e++)p(h,d?s:a,0,-.479-.011*e,.119+.017*e,.094,.009,.014)}return h}if(e===6||e===7){let t=Ff(e===6?2115698:0xffae41),n=Ff(e===6?0xf8ffff:1582890);for(let e of[-1,1])p(m,t,e*.102,.235,-.178,.045,.36,.038).rotation.z=e*.19,p(m,t,e*.119,.22,.174,.046,.33,.041).rotation.z=-e*.16;if(e===6){f(h,t,0,.146,0,.19,.107,.18),f(h,n,0,.244,0,.044,.052,.044);for(let e=0;e<3;e++)p(m,n,0,.23,.206,.014,.14,.012).rotation.z=e*Math.PI/3}else p(m,n,0,.192,-.212,.291,.302,.13),p(m,t,0,.25,-.284,.271,.039,.023),p(m,t,0,.21,.206,.123,.123,.012).rotation.z=.785,p(m,n,0,.21,.219,.08,.08,.012).rotation.z=.785}e===1&&p(m,o,0,.224,.219,.205,.065,.016);let v=[_(-1,!0),_(1,!0)],y=[_(-1,!1),_(1,!1)];Df(h),Df(m,v);for(let e of v)Df(e);return{group:t,head:h,arms:v,legs:y,height:1.62}}function Lf(e,t,n,r=!1){let i=Math.min(1,t/2.8),a=Math.sin(n*(5+i*5))*i;e.legs[0].rotation.x=a*.75,e.legs[1].rotation.x=-a*.75,e.arms[0].rotation.x=-a*.6,e.arms[1].rotation.x=a*.6;let o=kt.smoothstep(t,2.7,4.7),s=e.head.parent;s.rotation.x=.16*o+(r?.17:0),s.rotation.y=a*.123,e.head.rotation.x=-s.rotation.x*.77+.015*Math.sin(n*2.5),e.arms[0].rotation.x-=o*.37,e.arms[1].rotation.x-=o*.37;for(let t of e.head.children)t.name===`eye`&&(t.userData.rest??=t.scale.y,t.scale.y=t.userData.rest*(1-.96*Math.max(0,Math.sin(n*1.86))**280));e.group.scale.y=r?.82:1,e.head.rotation.y=Math.sin(n*.35)*.06*(1-i)}var Rf;function zf(){if(Rf)return Rf;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#ede9df`,t.fillRect(0,0,128,128);for(let e=0;e<1600;e++)t.fillStyle=e%3?`#55372530`:`#fffcec9a`,t.fillRect(e*83%128,(e*37+Math.floor(e/17))%128,1,2+e%7);return Rf=new xa(e),Rf.colorSpace=ze,Rf.magFilter=i,Rf}var Bf=0;function Vf(e){Bf=e}function Hf(e,t=!1){let n=e===`owl`?Uf(`wolf`):Pf(e),r=e===`busya`?1:e===`asya`?2:4,i=n.head.parent,a=new K;i.add(a),a.position.y=n.head.position.y-.49;let o=Ff(r===1?0xcc4121:r===2?1400704:4532832),s=Ff(r===1?0xffdb70:r===2?0xa5f4ee:0xe9a64a),c=Ff(1317155),l=r===1?.37:r===2?.31:.29;function u(e,t,n,r){let i=X(a,new Da(t*.96,t,n,12),r,0,e,0);i.scale.z=.28/t}if(u(0,l,.46,o),u(.207,l+.012,.05,s),u(-.185,l+.014,.049,c),r===1){for(let e of[-1,1])X(a,new J(.061,.32,.053),s,.14*e,.004,.231).rotation.z=-e*.26,X(a,new J(.128,.102,.056),c,.134*e,-.11,.249);X(a,new J(.025,.43,.018),c,0,0,.282)}else if(r===2){for(let e of[-1,1])X(a,new J(.069,.34,.036),s,.102*e,.089,.261).rotation.z=-e*.55,X(a,new J(.065,.21,.046),o,.044*e,-.144,.288).rotation.z=e*.25;X(a,new Zo(.065),c,0,-.041,.304)}else{for(let e of[-1,1]){X(a,new Yo(.137,0),o,.265*e,.136,.013);for(let t=0;t<3;t++)X(a,new Oa(.049,.24,5),s,e*(.21+t*.056),.226,.036).rotation.z=-e*(.18+t*.38)}X(a,new Zo(.102),s,0,.025,.291),X(a,new Zo(.059),c,0,.025,.345)}let d=n.pose;return a.visible=t||!!(Bf&r),n.pose=(e,o,s,c,l)=>{a.visible=t||!!(Bf&r),d(e,o,s,c,l);let u=(e*1e3-(n.group.userData.strike??-1e4))/540;if(u>=0&&u<1){let e=Math.sin(u*Math.PI);n.arms[1].rotation.x-=e*1.21,i.rotation.x+=e*.28,n.head.rotation.x-=e*.13}n.group.userData.stunned&&(i.rotation.x=.48,n.head.rotation.x=.36+.076*Math.sin(e*4),n.arms[0].rotation.x=n.arms[1].rotation.x=.19)},n}function Uf(e){let t=e===`owl`,n=e===`busya`,r=new K,i=t?2.35:n?2.5:2.1;r.scale.setScalar(i/2.2);let a=new fs({color:t?3420234:n?0xa85733:5594985,roughness:.92});a.map=zf();let o=new fs({color:t?0xb99674:n?0xc47a4e:0xa9a59a,roughness:.95}),s=new fs({color:n?5059622:6055024,roughness:.95}),c=new fs({color:0xebb76e,emissive:0x9a4c13,emissiveIntensity:.6}),l=new fs({color:7830904,metalness:.65,roughness:.38}),u=new fs({color:7162927,roughness:.8}),d=new K;d.position.y=1,r.add(d);let f=X(d,new Ta(.27,.46,4,10),a,0,.12,0);f.scale.z=.72,X(d,new Da(.19,.235,.42,10),s,0,-.22,0);let p=new K;p.position.y=.58,d.add(p);let m=X(p,new $o(.25,14,10),a,0,0,0);m.scale.set(1,.96,.96);let h=X(p,new $o(.13,10,8),o,0,-.09,.2);h.scale.set(1,.72,n?1.35:1.65),X(p,new Yo(.057,0),Ff(1381658,.3),0,-.059,.397).scale.set(1.28,.78,.7),r.name=`hunter:`+e;let g=Ff(n?4990492:6908279),_=Ff(0xc38f49,.49);X(d,new $o(.21,10,8),o,0,.15,.12).scale.set(.79,1.16,.45),X(d,new Da(.235,.235,.069,12),g,0,-.18,0),X(d,new J(.115,.085,.032),_,0,-.18,.234);let v=X(d,new Da(.049,.049,.02,n?8:4),_,0,.31,.245);v.rotation.x=Math.PI/2;let y=[],b=[],x=[],S=[],C=[];for(let e of[-1,1]){X(p,new $o(.038,8,6),c,e*.1,.05,.215),X(p,new $o(.016,6,5),Ff(854793,.3),e*.1,.05,.248);let t=X(p,n?new Ta(.075,.34,4,8):new Oa(.1,.24,6),a,e*.16,.27,-.02);t.rotation.z=-e*(n?.16:.3),n&&(t.rotation.x=-.12),y.push(t);let i=X(t,n?new Ta(.043,.234,3,6):new Oa(.06,.16,5),g,0,.014,.047);i.scale.z=.56;let s=X(p,new $o(.058,7,5),g,e*.107,.103,.202);s.scale.set(1.19,.36,.51),s.rotation.z=e*.36,X(p,new $o(.085,8,6),o,e*.117,-.056,.161).scale.set(1.15,.79,.84),X(p,new $o(.009,5,4),_,e*.096,.062,.261),X(p,new Oa(.048,.12,5),g,e*.158,.245,.015);let l=X(d,new Ta(.085,.18,3,8),a,e*.31,.2,.02);l.geometry.translate(0,-.104,0),l.rotation.z=e*.16,S.push(l);let u=new Ni;l.add(u),u.position.y=-.23,b.push(u),X(u,new Ta(.079,.111,3,8),a,0,-.083,0),X(u,new $o(.092,8,6),o,0,-.227,.034);let f=X(r,new Ta(.119,.177,3,8),a,e*.132,.68,0);C.push(f),f.geometry.translate(0,-.123,0);let m=new Ni;f.add(m),m.position.y=-.29,x.push(m),X(m,new Ta(.084,.152,3,8),a,0,-.133,-.012),X(m,new $o(1,9,7),o,0,-.293,.048).scale.set(.108,.083,.162);for(let e=-1;e<=1;e++)X(m,new Yo(1,0),g,e*.066,-.313,.149).scale.set(.051,.046,.081),X(m,new Oa(.016,.054,5),o,e*.066,-.321,.231).rotation.x=Math.PI/2,X(u,new Yo(1,0),o,e*.052,-.274,.064).scale.set(.038,.065,.044)}X(d,new es(.235,.028,6,14),s,0,.38,0).rotation.x=Math.PI/2;let w=X(r,n?new Ta(.05,.42,3,8):new Ta(.035,.55,3,8),a,0,.62,-.3);if(w.rotation.x=n?-.9:.96,!n&&!t&&e!==`wolf`)for(let e of[-1,1])for(let t of[-.12,0,.12]){let n=X(p,new Da(.003,.003,.19,4),o,e*.12,-.075,.24);n.rotation.z=e*(1.1+t),n.rotation.y=e*.3}if(t){w.visible=!1,h.visible=!1,m.scale.set(1.34,1.14,1),X(p,new Oa(.076,.19,5),_,0,-.074,.304).rotation.x=-2.7;for(let e of[-1,1]){X(p,new es(.117,.034,6,12),o,e*.138,.051,.23),X(p,new $o(.076,10,8),c,e*.138,.05,.255),X(p,new $o(.038,8,6),Ff(1050900),e*.138,.05,.32);for(let t=0;t<5;t++){let n=X(S[+(e===1)],new Oa(.109,.86-t*.07,5),t%2?g:a,e*t*.063,-.29,-.06);n.rotation.z=Math.PI+e*t*.09}}}else if(n){let e=X(d,new Da(.045,.026,.95,8),u,.36,-.02,.24);e.rotation.x=.9,e.rotation.z=-.25}else{let e=X(d,new J(.055,.78,.012),l,.37,-.06,.26);e.rotation.x=.95,e.rotation.z=-.2,X(d,new J(.05,.17,.05),u,.3,.3,.44)}for(let e of d.children.slice())e instanceof q&&(e.material===l||e.material===u)&&S[1].attach(e);let T=Ff(2434865),E=Ff(0xc7c5b9),D=new K;p.add(D),D.position.set(0,-.138,.118),X(D,new Yo(1,1),T,0,-.031,.127).scale.set(.101,.046,.15),X(D,new Yo(1,0),o,0,-.064,.132).scale.set(.094,.046,.15);for(let e of[-1,1]){X(p,new Oa(.019,.083,5),E,e*.075,-.183,.304).rotation.x=Math.PI;let t=X(p,new Yo(1,0),T,e*.121,.063,.177);t.scale.set(.115,.062,.042),t.rotation.z=e*.36;for(let t=0;t<3;t++){X(p,new Oa(.105,.29,5),[g,o,T][t],e*(.205-t*.019),.008-t*.073,.026).rotation.set(.46,0,-e*(2.08+t*.22));let n=X(d,new Oa(.137,.39,5),t===0?g:a,e*(.25-t*.048),.307-t*.073,.006);n.rotation.z=-e*(2.38+t*.14),X(b[+(e===1)],new Oa(.014,.081,5),E,(t-1)*.052,-.332,.079).rotation.x=2.74}let n=X(d,new Oa(.121,.39,6),E,e*.066,.22,.19);n.rotation.z=-e*2.88,n.scale.z=.48}X(w,new Yo(1,1),g,0,-.05,0).scale.set(.116,.345,.115),X(w,new Oa(.092,.22,6),E,0,-.365,0).rotation.x=Math.PI;let O=Ff(0xa85946),ee=Ff(4729121),k=new K;d.add(k),k.position.set(0,.32,.282),X(k,new Da(.061,.061,.014,8),_,0,-.045,0).rotation.x=Math.PI/2;for(let e of[-1,1]){X(k,new J(.012,.065,.01),T,.016*e,-.044,.01).rotation.z=e*.35,X(d,new Yo(1,0),g,.293*e,.084,0).scale.set(.143,.19,.153),X(X(b[e<0?0:1],new Da(.092,.083,.086,8),ee,0,-.13,0),new J(.044,.045,.02),_,0,0,.085),X(p,new Yo(1,0),T,e*.036,-.065,.425).scale.set(.018,.012,.007);for(let t=0;t<3;t++)X(p,new Oa(.047,.19,4),t===1?E:g,e*(.064+.052*t),.202-.019*t,.097).rotation.set(-.56,0,-e*.55),X(D,new Oa(.011,.041,5),E,e*(.024+.018*t),-.004,.251-.009*t),X(p,new Yo(.006,0),T,e*(.066+.014*t),-.093+t%2*.009,.341-.019*t)}for(let e of[-.032,.067])X(p,new J(.014,.081,.013),O,-.1+e*.39,.051+e,.237).rotation.z=-.42;X(y[1],new es(.026,.007,4,9),_,.053,-.029,.056);for(let e of[...x,...b])Df(e);Df(p,y),Df(d,[...S,...C]),Df(k),Df(D);function A(e,r,i,a,o){k.rotation.z=Math.sin(r*6.6)*.28,c.emissiveIntensity=a?1.55:o?.88:.54,w.rotation.x=a?1.28:.86+.12*Math.sin(e*2.15);let s=i?Math.sin(r*6.6)*(a?.64:.38):0,l=Math.sin(e*(a?5:2.45));d.position.y=1+.014*l+.049*Math.abs(s),d.rotation.x=a?.185:.028*l,d.rotation.y=s*.19,p.rotation.x=a?-.12:.043*l,p.rotation.z=t?Math.sin(e*1.7)*(o?.38:.12):n?.04*l:.08*s,p.rotation.y=o?Math.sin(e*5)*.43:.065*Math.sin(e*1.73),D.rotation.x=(a?.34:.045)+.043*l,w.rotation.z=Math.sin(e*(i?5:2))*.39;for(let n=0;n<2;n++){let c=n?1:-1;y[n].rotation.x=(a?-.68:o?.19*Math.sin(e*7+c):0)+.09*s+c*.055*Math.sin(e*3),C[n].rotation.x=-c*s,x[n].rotation.x=i?Math.max(0,-c*Math.cos(r*6.6))*(a?.83:.44):.07,b[n].rotation.x=-.19-(a?.55:0)+.16*c*s,t&&(S[n].rotation.z=c*(a?.81+.23*l:.14+.08*l)),S[n].rotation.x=c*s*.72+.045*l-(a?.36:0)}}return{group:r,head:p,arms:S,legs:C,height:i,pose:A}}function Wf(e,t,n){let r=new hs({color:0xb8a789}),i=new hs({color:3222569});function a(){let t=new K;function n(e,n,i,a){let o=new q(e,r);return o.position.set(n,i,a),t.add(o),o}n(new Yo(.2,1),0,1.72,0).scale.set(.81,1.26,.9),n(new Da(.076,.1,.21,7),0,1.47,0),n(new Da(.28,.155,.52,8),0,1.22,0).scale.z=.59,n(new Yo(.23,1),0,.92,0).scale.set(1,.8,.68);for(let e of[-1,1])n(new Da(.101,.057,.78,7),e*.13,.47,0).rotation.z=e*.07,n(new Da(.077,.046,.68,7),e*.314,1.12,0).rotation.z=e*.16,n(new Yo(.079,0),e*.37,.75,0).scale.y=1.53;let a=new q(new Da(.37,.39,.11,12),i);return a.position.y=.055,t.add(a),e.add(t),t}let o=[[-4.5,4.7],[.5,4.8],[5.3,-1],[-5.7,-6.8],[1,-7.8],[12.8,-3.1],[-10.8,7.7],[4.6,7.9]],s=[a(),a(),a()],c=new Xi,l=new en,u=new Cr(new W,1.14),d=(e,t)=>(u.center.set(e,1,t),c.intersectsSphere(u)),f=[0,1,2],p=[!1,!1,!1],m=0,h=0;function g(e,t){let[n,r]=o[t];f[e]=t,s[e].position.set(n,0,r)}return f.forEach((e,t)=>g(t,e)),{models:s,count:()=>h,update(e,r){m+=e,m<.13||(m=0,t.updateMatrixWorld(),c.setFromProjectionMatrix(l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse)),s.forEach((e,t)=>{if(d(e.position.x,e.position.z))p[t]=!0;else if(!(!p[t]||e.position.distanceTo(r)<2.1))for(let i=1;i<o.length;i++){let a=(f[t]+i)%o.length,[s,c]=o[a];if(!(f.includes(a)||d(s,c)||Math.hypot(r.x-s,r.z-c)<2.4)&&!n.some(e=>e.distanceToPoint(u.center)<.51)){g(t,a),e.rotation.y=Math.atan2(r.x-s,r.z-c),p[t]=!1,h++;break}}}))}}}function Gf(e){let t=e??0,n=()=>e===void 0?Math.random():(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296,r=e=>{let t=e===0?0:5,r=e===1?0:3,i=e===2?0:2,a=n()*(t+r+i);return a<t?0:a<t+r?1:2},i=`farmRainStart`,a=-1;if(e===void 0)try{sessionStorage.getItem(i)===`1`&&(a=2)}catch{}let o=r(a),s=r(o),c=0,l=80+n()*60;if(e===void 0)try{sessionStorage.setItem(i,o===2?`1`:`0`)}catch{}return{get phase(){return o},get next(){return s},progress:()=>c/l,advance(e){for(c+=e;c>=l;)c-=l,o=s,s=r(o),l=80+n()*60}}}function Kf(e,t,n,r,i,a,o=0){let s=document.createElement(`canvas`);s.width=640,s.height=144;let c=s.getContext(`2d`),l=t===`ВЫХОД`,u=r>0;c.fillStyle=l?`#08684f`:u?`#673923`:`#343e38`,c.fillRect(0,0,640,144);for(let e=0;e<330;e++)c.fillStyle=e%2?`#e1ac6f20`:`#130c092e`,c.fillRect(e*673%640,e*83%144,u?12+e%120:2+e%8,e%3+1);c.fillStyle=l?`#f0fff2`:`#ffe6b4`,c.font=`900 82px sans-serif`,c.textAlign=`center`,c.textBaseline=`middle`,c.fillText(l?`↑  ВЫХОД`:t,320,77,535);for(let e of[23,617])for(let t of[22,122])c.fillStyle=`#241c17`,c.beginPath(),c.arc(e,t,8,0,7),c.fill(),c.fillStyle=`#ad9d7c`,c.fillRect(e-5,t-5,10,7);let d=new xa(s);d.colorSpace=ze;let f=new q(new J(a,a*.225,.055),new hs({color:u?5716777:2503478}));f.position.set(n,r,i),f.rotation.y=o;let p=new q(new Qo(a,a*.225),new li({map:d}));p.position.z=.029,f.add(p),e.add(f)}function qf(e){let t=new hs({color:3490619}),n=new ms({color:2242629,shininess:65}),r=new hs({color:0xb39c67}),i=(e,t,n)=>new J(e,t,n);function a(e,t,n,r,i,a){let o=new q(t,n);return e.add(o),o.position.set(r,i,a),o}for(let o of[-1,1]){let s=new K;e.add(s),s.position.set(-8.66,-3.81,3+o*.51),s.rotation.y=Math.PI/2;let c=new hs({color:o<0?0xbdb9a2:5856339});a(s,new $o(.24,12,10),c,0,.285,0).scale.set(.85,1.19,.86);for(let e of[-1,1]){let l=new K;s.add(l),l.position.set(.103*e,.336,.171),l.rotation.y=e*.38,a(l,new es(.079,.014,5,14),r,0,0,0),a(l,new Ea(.076,14),n,0,0,.006),a(l,i(.04,.009,.006),c,-.019,.034,.01).rotation.z=.5,o>0&&(a(s,new es(.053,.011,4,10),t,e*.186,.27,0).rotation.y=Math.PI/2)}a(s,new Da(.072,.081,.11,10),t,0,.155,.191).rotation.x=.9,a(s,new Da(.108,.105,.15,12),t,0,.077,.251),o>0&&(a(s,new Da(.062,.063,.045,12),r,0,.201,.233).rotation.x=Math.PI/2),Kf(e,o<0?`ГП-5`:`ГП-5М`,-8.2,-3.88,3+o*.51,.58,Math.PI/2);for(let n of[1.32,4.68])a(e,i(.08,1.9,.08),t,-9+o*.61,-4.05,n)}for(let n=0;n<5;n++){let o=1.96+n*.45;a(e,i(.65,.32,.4),t,-8.92,-4.58,o),a(e,i(.68,.05,.43),r,-8.92,-4.42,o),a(e,i(.05,.12,.08),r,-8.58,-4.5,o)}for(let n=0;n<6;n++)a(e,i(.39,.36,.078),n%2?o():t,-8.8,-3.01,2+n*.094).rotation.x=-.07;function o(){return new hs({color:9787192})}let s=new K;e.add(s),s.position.set(-5.12,-4,.99),a(s,i(.44,.27,.078),t,0,0,0),a(s,i(.4,.16,.01),r,0,.026,.043);for(let e of[-.11,.11])a(s,new es(.042,.015,5,12),n,e,.02,.055);return s}var Jf=[`Ясно`,`Туман`,`Дождь`],Yf=[[],[[-4,-6,5,4],[-9,3,3,3],[17,5,4,3],[-17,8,4,3],[4,14,3,2],[13,5,3,2]],[[4,13.2,1.9,1.55],[-10,12,3.3,2.8],[-8,5,3,2],[5,-2,3,2],[9,9,3,2]],[[13,-9,3.4,2.5],[13,0,2.5,2.5],[-10,1,1.8,1.8],[-15,1,1.8,1.8]]];function Xf(e,t,n,r){let i=3151,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=e===1?Gf(r):void 0,s=o?.phase??Math.floor(Math.random()*3);t.name=Jf[s];let c=t.fog instanceof In?t.fog:null,l=c?.color.clone()??new Pn(1648948),u=new Pn(4674397),d=new Ki(new Qo(.014,.29).rotateZ(-.17),new li({transparent:!0,side:2,forceSinglePass:!0,depthWrite:!1,color:0xbad7ed}),n?780:1490);for(let t=0;t<d.count;t++){let n,r;do n=a()*46-23,r=a()*32-16;while(Yf[e].some(([e,t,i,a])=>Math.abs(n-e)<i&&Math.abs(r-t)<a));d.setMatrixAt(t,new en().makeRotationY(t*2.4).setPosition(n,a()*16-8,r))}d.visible=!1,t.add(d);let f=new hs({color:7557176}),p=new hs({color:3358272}),m=new li({color:0xffba57}),h=(e,n,r,i,a,o,s,c=t)=>{let l=new q(new J(i,a,o),s);return l.position.set(e,n,r),c.add(l),l},g=new K,_=e===3,v=_&&!n?new va(new jr,new pa({color:0xe6f4ff,size:.044,depthWrite:!1,transparent:!0})):void 0;if(v){let e=new Float32Array(2280),n=new en;for(let t=0;t<760;t++)d.getMatrixAt(t,n),e.set(n.elements.slice(12,15),3*t);v.geometry.setAttribute(`position`,new gr(e,3)),v.visible=!1,t.add(v)}let y=!0,b=new li({color:0xffd184}),x=_?new W(11.02,1.23,2.4):new W(-20.55,1.02,1.7),S=new va(new jr().setFromPoints(Array.from({length:62},()=>new W((a()-.5)*2.1,a()*2.2,(a()-.5)*2.1))),new pa({color:0xffb358,size:.032,transparent:!0,opacity:.77,depthWrite:!1}));if(e!==2){if(t.add(g,S),S.position.copy(x),!_){h(x.x,1.04,x.z,.22,.38,.22,b);for(let e of[.83,1.25])h(x.x,e,x.z,.29,.06,.29,p);for(let e of[-1,1])h(x.x+e*.118,1.05,x.z,.024,.4,.26,p)}if(_){S.position.set(11,.46,2.4),h(11.02,1.23,2.4,.51,.38,.16,p),h(11.02,1.23,2.49,.39,.2,.04,b),g.position.set(13,9.24,0),h(13,8.75,0,.1,1.2,.1,p);for(let e=0;e<3;e++){let t=new K;g.add(t),t.rotation.z=e*Math.PI*2/3,h(.42,0,0,.87,.045,.045,p,t),h(.84,0,0,.18,.16,.17,m,t)}for(let e of[-10,-4,3,9]){h(1.7,2.53,e,.13,2.35,.13,f),h(1.7,3.45,e,.74,.09,.11,f);for(let t of[-.26,.26])h(1.7+t,3.56,e,.077,.14,.08,p)}for(let[e,n]of[[-10,-4],[-4,3],[3,9]])for(let r of[-.26,.26]){let i=[];for(let t=0;t<=12;t++)i.push(new W(1.7+r,3.62-.48*Math.sin(t*Math.PI/12),e+(n-e)*t/12));t.add(new sa(new jr().setFromPoints(i),new $i({color:1054230})))}for(let e of[-10,-15]){for(let t=0;t<8;t++)h(e-1.42+t*.41,.023,2.98,.38,.05,.79,f);for(let t of[-1,1])h(e+.55*t,.61,2.59,.78,1.46,.06,f).rotation.z=t*.53}for(let e of[-1,1]){for(let t=0;t<6;t++)h(13+e*2.27,1.63+t*.18,-6.98,1.46,.13,.16,f);for(let t=0;t<8;t++)h(13+e*1.94,.39+t*.68,2.12,.15,.12,.17,t%2?m:p)}for(let e=0;e<10;e++)h(11.02,.47+e*.57,2.2,1.01,.082,.14,f);h(10.49,3,2.2,.095,6,.12,f),h(11.55,3,2.2,.095,6,.12,f),Kf(t,`17`,13,5.25,2.23,1.45)}else{g.position.set(-24,7,6),g.rotation.y=1.22;for(let e of[-1,1]){h(-24,3.5,6+e*.68,.18,7.2,.16,f).rotation.x=-e*.15;for(let t=0;t<5;t++)h(-24,t+1,6,.11,.08,2.18-t*.28,f).rotation.x=e*.47}for(let e=0;e<12;e++){let t=Math.PI*e/6;h(1.35*Math.cos(t),1.35*Math.sin(t),0,1.56,.31,.05,e%3?p:f,g).rotation.set(.33,0,t,`ZXY`)}Kf(t,`ПРИЁМ МОЛОКА`,-20.96,1.79,1.7,1.88,Math.PI/2);for(let e=0;e<9;e++)h(-22.8,.85,3+e*.47,.11,1.7,.3,f).rotation.x=.08*Math.sin(e),h(-22.65,1.4,3+e*.47,.09,.085,.38,p)}let e=new Ki(new Aa(1,0),new hs,_?540:280),n=new Dn,r=new Pn;for(let t=0;t<e.count;t++){let i=a()*44-22,o=a()*30-15,s=(_?Math.abs(i)>2.6&&Math.abs(o-4)>1.9&&Math.abs(i-13)>2:Math.abs(o)>13.75||Math.abs(i)>20.55)?.04+a()*.17:.009;n.position.set(i,s*.1,o),n.scale.set(s*2.1+.05,s,s*1.65+.04),n.rotation.y=a()*6,n.updateMatrix(),e.setMatrixAt(t,n.matrix),e.setColorAt(t,r.setHex([5396548,4341298,6578509,3752245][t%4]))}t.add(e)}let C=e===1?new va(new jr().setFromPoints(Array.from({length:14},(e,t)=>new W(t*1.03+6,3.8+Math.sin(t*1.33)*.3,-24+Math.cos(t)*2))),new pa({color:0xffbb60,size:.145,fog:!1,transparent:!0})):null;C&&(C.visible=!1,t.add(C));let w=new K,T=new K,E=0,D=new W(-21.26,1.18,-6.04),O=new K,ee=new li({color:461837});h(0,.92,0,.39,1.5,.25,ee,O),h(0,1.79,0,.27,.34,.26,ee,O),O.visible=!1,t.add(O);let k=37+a()*17,A=0,j=new K;if(e===1&&(h(D.x,.59,D.z,.11,1.17,.12,f),h(D.x,1.18,D.z,.51,.39,.39,p),h(D.x+.262,1.23,D.z,.023,.05,.28,m),h(D.x,1.46,D.z+.18,.08,.28,.05,new hs({color:0x99392a}))),e===2){let e=document.createElement(`canvas`);e.width=512,e.height=128;let n=e.getContext(`2d`);n.fillStyle=`#2d231d`,n.font=`italic 93px serif`,n.textAlign=`center`,n.fillText(`СЕМЁН`,256,100);let r=new q(new Qo(3,.8),new li({map:new xa(e),transparent:!0,opacity:.8,depthWrite:!1}));r.rotation.x=-Math.PI/2,j.add(r),j.position.set(-5,.035,-7.2),t.add(j)}if(e===2){let e=new li({color:1055007,fog:!1}),n=new li({color:0xff9951,fog:!1});h(0,.15,0,9,.78,1.8,e,w),h(-3,1,0,1.8,1.3,1.36,e,w),h(-3,2,0,.1,1.4,.1,e,w);for(let e of[-3.6,-3,-2.4,4])h(e,1,.93,.19,.12,.08,n,w);h(-3,2.7,0,.16,.12,.12,n,w),T.position.set(8.15,2.65,7.44);let r=new q(new Qo(2.6,1.72,12,8),new li({color:6526602,wireframe:!0,transparent:!0,opacity:.6}));r.position.y=-.86,T.add(r),w.position.set(-18,-.18,-24),j.visible=!1,t.add(T,w)}let M=new Ki(new Ea(1,7),new li({color:1643792,transparent:!0,opacity:.65,depthWrite:!1}),32);M.count=0,M.frustumCulled=!1,t.add(M);let N=0,te=0,P=new W,ne=new Dn;function re(e,t,n,r){ne.position.set(t,.026,n),ne.rotation.set(-Math.PI/2,0,r,`YXZ`),ne.scale.set(.063,.144,1),ne.updateMatrix(),M.setMatrixAt(e,ne.matrix),M.instanceMatrix.needsUpdate=!0}let ie=!1,ae=0;function oe(n,r){ae+=n,C&&(C.visible=r.y>6,C.visible&&(C.material.opacity=.72+.27*Math.sin(ae*3.1))),o?.advance(n);let i=o?.progress()??ae/92,f=o?.phase??(s+Math.floor(i))%3,p=o?.next??(f+1)%3,m=kt.smoothstep(i%1,.78,1),h=e=>(f===e?1-m:0)+(p===e?m:0),b=h(2),x=h(1);if(O.visible&&(ae>A||t.userData.lookAway||r.y<0)&&(O.visible=!1),ae>=k&&r.y===0&&(k=ae+48+a()*55,!t.userData.gentle&&Number.isFinite(t.userData.facing))){let e=t.userData.facing+(a()>.5?1:-1)*.86;O.position.set(r.x-8*Math.sin(e),0,r.z-8*Math.cos(e)),O.rotation.y=e,O.visible=!0,A=ae+1.35,t.userData.hauntAngle=e}let E=t.userData.budget??0;d.count=Math.floor(d.instanceMatrix.count*(1-E*.19));let D=Yf[e].findIndex(([e,t,n,i])=>Math.abs(r.x-e)<n&&Math.abs(r.z-t)<i);if(t.userData.roof=D<0?0:D%2+1,t.userData.wet=r.y>=0?b:0,b>.3?te=32:te-=n,_&&!ie&&t.userData.answered){ie=!0;for(let e=0;e<10;e++)re(e,-10-.21*e+(e%2?.1:-.1),3.48+e*.34,-.53);M.count=10,N=10}if(te>0&&D<0&&r.y===0&&P.distanceToSquared(r)>.36){let e=Math.atan2(r.x-P.x,r.z-P.z),t=N%2?.105:-.105;re(N,r.x+t*Math.cos(e),r.z-t*Math.sin(e),e),N=N===31?ie?10:0:N+1,M.count=Math.min(32,M.count+1),P.copy(r)}te<=0&&(N=M.count=ie?10:0),e===2&&(j.visible=Math.cos(ae/15)<-.5,w.position.set((ae*.91+8)%52-26,-.18+.04*Math.sin(ae),-24),w.rotation.z=.018*Math.sin(ae*.67),t.userData.ship=Math.abs(w.position.x)<.7,T.rotation.x=.14*Math.sin(ae*1.6)+.07*Math.sin(ae*3.1)),v&&(v.visible=t.userData.pc25&&x>.01&&r.y>=0,v.visible&&(v.position.set(.35*Math.sin(ae*.67),8-ae*1.25%8,0),v.material.opacity=x*.69)),d.visible=b>.01&&r.y>=0,d.visible&&(d.position.y=8-ae*8%8,d.material.opacity=b*.49),c&&r.y>=0&&(c.near=12-x*9-b*5,c.color.copy(l).lerp(u,x*.64+b*.26)),e!==2&&(g.rotation[_?`y`:`z`]+=n*(.52+b*1.45+.2*Math.sin(ae*.72)),S.visible=E<3&&r.y>=0&&(_||y),S.rotation.y=ae*.49,S.position.y=(_?.58:.38)+Math.sin(ae*1.45)*.26)}return{tick:oe,action(t,n){if(e===1&&t(D,2.32,.42))return{label:`Почтовый ящик · письмо `+(E%3+1),act(){n([`17 ноября. Не открывай калитку, даже если снаружи ты сам.`,`18 ноября. Калитку открыли в 03:00. На дворе всё ещё семнадцатое.`,`16 ноября. Никита, письмо из завтрашней ночи уже у тебя в руках.`][E++%3])}};if(e===2&&j.visible&&t(j.position,3,1))return{label:`Рассмотреть надпись`,act(){n(`Семён. Так звали лоцмана, пропавшего в ту ночь. Следы уходят в воду.`)}};if(e!==2&&t(x,2.25,.31))return _?{label:`Свериться с метеостанцией`,act(){let e=(s+Math.floor(ae/92))%3;n(`Кордон 17 · `+Jf[e]+`. Прогноз: `+Jf[(e+1)%3].toLowerCase()+`.`)}}:{label:y?`Погасить фонарь`:`Зажечь фонарь`,act(){y=!y,b.color.setHex(y?0xffd184:3158827),n(y?`На стекле проступили слова: «Если прогреваешь трактор, не стой у мотора».`:`Фонарь погас.`)}}}}}var Zf=new W;function Qf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Zf.copy(t),Zf[r]=0,Zf.normalize();let l=.5*o/(o+s),u=1-Zf.angleTo(e)/c;return Math.sign(Zf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var $f=class e extends J{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new W,c=new W,l=new W(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new W,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Qf(m,c,`z`,`y`,i,n),f[a+1]=1-Qf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Qf(m,c,`z`,`y`,i,n),f[a+1]=1-Qf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Qf(m,c,`x`,`z`,i,e),f[a+1]=Qf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Qf(m,c,`x`,`z`,i,e),f[a+1]=1-Qf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Qf(m,c,`x`,`y`,i,e),f[a+1]=1-Qf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Qf(m,c,`x`,`y`,i,e),f[a+1]=1-Qf(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ep=`modulepreload`,tp=function(e){return`/nikita-horror/`+e},np={},rp={},ip=function(e){return e.pathname.endsWith(`.css`)},ap=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},op=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=tp(t,n);let r=s(t),i=ip(r);return ap(np,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?rp[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ep,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete rp[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(rp[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function sp(e,t,n,r,i,a,o=`#ffdc96`){let s=document.createElement(`canvas`);s.width=512,s.height=100;let c=s.getContext(`2d`);c.fillStyle=`#19282b`,c.fillRect(0,0,512,100),c.strokeStyle=c.fillStyle=o,c.lineWidth=4,c.strokeRect(6,6,500,88),c.font=`bold 58px sans-serif`,c.textAlign=`center`,c.fillText(t,256,71,474);let l=new xa(s);l.colorSpace=ze;let u=new q(new Qo(a,a/5),new li({map:l,side:2}));return e.add(u),u.position.set(n,r,i),u}function cp(e,t=!1){let n=new K;e.add(n),n.position.x=-.74;let r=document.createElement(`canvas`);r.width=128,r.height=256;let i=r.getContext(`2d`);i.fillStyle=`#996039`,i.fillRect(0,0,128,256);for(let e=0;e<900;e++)i.fillStyle=e%2?`#37180944`:`#f0bd702e`,i.fillRect(e*73%128,e*e*7%273,1,6+e%71);let a=new xa(r);a.colorSpace=ze;let o=new fs({map:a,emissive:2363398}),s=new fs({color:5333092,metalness:.45,roughness:.48}),c=new fs({color:0xe7ad53,emissive:4269571});function l(e,t,n,r,i,a,o,s){let c=new q(new J(i,a,o),s);return c.position.set(t,n,r),e.add(c),c}if(t){for(let e=0;e<9;e++){let t=1.19+.13*Math.sin(e*Math.PI/8);l(n,.082+e*.164,t/2+.065,0,.144,t,.083,o)}for(let t of[-1,1]){l(e,.83*t,.75,0,.18,1.5,.21,o);for(let r of[.29,1.04]){l(n,.74,r,.068*t,1.47,.12,.064,o),l(n,.22,r,.114*t,.52,.072,.036,s),l(e,-.744,r,t*.11,.068,.21,.075,s);for(let e of[.06,.21,.41,1.4])l(n,e,r,t*.14,.028,.028,.024,c)}}l(n,.74,.66,-.078,1.44,.095,.045,o).rotation.z=.46,l(n,1.39,.86,.084,.19,.24,.069,s),l(n,1.48,.86,.15,.4,.055,.056,c),l(n,1.32,.93,.15,.044,.14,.05,c),l(e,.818,.86,.15,.057,.14,.106,s);let t=new _c(0xffbd77,4,4);return t.position.set(.66,1.78,.74),e.add(t),n}for(let e=0;e<8;e++)l(n,.0925+e*.185,.97,0,.181,1.92,.1,o);for(let t of[-1,1]){l(e,t*.82,1,0,.16,2.1,.22,o);for(let r of[.23,1.68]){l(n,.74,r,t*.07,1.47,.14,.05,o),l(n,.29,r,t*.105,.58,.075,.025,s);for(let e of[.09,.27,.5,1.38])l(n,e,r,t*.122,.035,.035,.028,c);l(e,-.744,r,t*.1,.068,.25,.075,s)}l(n,.74,.96,t*.07,1.72,.108,.04,o).rotation.z=.82,l(n,1.31,1,t*.075,.135,.29,.05,s),l(n,1.31,1.06,t*.13,.06,.06,.13,c),l(n,1.23,1.06,t*.195,.22,.043,.05,c)}l(e,0,2.03,0,1.92,.16,.28,o);let u=new _c(0xffc275,5,4);return u.position.set(0,2.26,e.rotation.y||e.position.z<0?1:-1),e.add(u),n}function lp(e,t,n,r=0){let i=new Ln,a=new pc(42,1,.05,60);i.background=new Pn(1055536),i.fog=new In(1055536,10,35);let o=If(r);i.add(o.group,new tc(0xaccaff,4470343,1.45));let s=(e,t,n,r,a,o,s,c=!1)=>{let l=new q(new J(r,a,o),new fs({color:s,emissive:c?s:0}));return l.position.set(e,t,n),i.add(l),l},c=new _c(0xffbb72,24,9);i.add(c),s(0,-.1,0,70,.2,60,2304054),s(-12,1.8,-2,9,3.6,.15,3555410),s(-12,.29,0,3.4,.58,1.65,5649962),s(-12,.62,0,3.4,.16,1.6,0xcac1aa),s(-12.86,.75,0,.62,.1,1.1,0xffefd5),s(-14,.48,0,.75,.96,.8,5847076),s(-14,1.36,0,.49,.5,.5,0xffae52,!0),sp(i,`03 : 00`,-13.25,2.1,-1.89,1.65,`#ff815b`),s(-14,.98,0,.07,.63,.07,2170137),s(-14,1.38,0,.52,.06,.52,0xa4764a),s(-12,.29,.85,3.54,.18,.09,0x9a6544),s(-10.2,2,-1.85,1.72,2,.08,2245730,!0),s(-10.2,2,-1.79,.075,2,.08,1384230),s(-10.2,2,-1.79,1.72,.075,.08,1384230);for(let e of[-11.2,-9.2])s(e,2,-1.61,.39,2.38,.2,5712952);for(let e=0;e<5;e++)s(-11.5+e*.38,.013,1.68,.22,.025,.75,8470837);for(let e=0;e<26;e++)s(6+e*.08,.01,-1.05+e*.13,.09,.005,.14,5332593);for(let e=0;e<7;e++)s(14,3.95-e*.49,-1.98,9,.03,.06,2438204);s(0,2,-4,11,4,4,4674396),s(0,1.39,-1.96,2.62,2.8,.07,856856);for(let e of[-1,1]){for(let t=0;t<3;t++){let n=e*(1.97+1.37*t);s(n,1.51,-1.89,1.32,2.44,.14,1652545),s(n,.32,-1.73,1.38,.64,.34,4334369),s(n+.68*e,1.55,-1.75,.09,2.9,.18,1251356);for(let e=0;e<2;e++){s(n,.81+e*.75,-1.76,1.31,.07,.19,1644566);for(let r=0;r<5;r++)s(n-.5+r*.24,1+e*.75,-1.77,.16,.29+r%2*.08,.12,[8999486,4476990,0xab844b][(t+r+e)%3])}}s(e*1.35,1.45,-1.73,.14,2.9,.24,1643539)}s(0,2.9,-1.6,11.1,.19,.85,8598307),s(0,3.47,-1.93,5.25,1.06,.16,2104346);let l=[-1,1].map(e=>{let t=s(e*.64,1.39,-1.64,1.27,2.78,.13,2111037);return t.add(new q(new J(1.13,2.53,.145),new fs({color:2573384,emissive:792601}))),t});for(let e of[-6.4,6.4]){for(let t=0;t<4;t++)s(e,1.5,-4-t*2.7,1.9,3+t,2,1911607);s(e*.81,1.5,-1.49,.18,3,.18,8991532)}sp(i,`М А Г Н У З`,0,3.45,-1.83,5,`#ff7950`);for(let e=-5;e<=5;e++)s(e,.012,4,.57,.02,2.6,0xa9a89a);for(let e of[-5,5])s(e,2,2,.09,4,.09,1448738),s(e,4,2,.44,.28,.44,0xffb956,!0);s(14,2,-2,10,4,.2,4284507);for(let e=0;e<4;e++){s(14,.42+e*.82,-1.46,9,.09,.8,0xb7ae91);for(let t=0;t<21;t++)s(10+t*.4,.73+e*.82,-1.4,.28,.53,.38,[0xbd502c,9746046,0xe7bc55,4483222][(e+t)%4])}s(12.21,.49,1.25,3.2,.98,.85,3425098),s(12.21,1,1.25,3.28,.08,.92,0xbdb6a2),s(12.85,1.14,1.29,.55,.19,.42,2370100),s(12.85,1.36,1.38,.47,.28,.09,1646885),sp(i,`03 : 00`,12.85,1.36,1.43,.44,`#88ffc0`);let u=new q(new Da(.098,.098,.312,12),new fs({color:0xe75d1e}));i.add(u);for(let e of[-1,1]){let t=new q(new Da(.096,.096,.018,12),new fs({color:0xd9d3be}));u.add(t),t.position.y=e*.156}sp(i,`КАССА   03`,14,3.38,-1.83,3);let d=new q(new es(.025,.007,5,12),new fs({color:0xccc6a9,metalness:.45}));d.rotation.x=Math.PI/2,d.position.set(0,.17,.025),u.add(d);let f=s(14.41,1.103,.743,.184,.016,.421,0xefe8c9);f.rotation.y=.27;let p=sp(u,`ГАЗЯВА`,0,0,.099,.183,`#fff3ce`);p.scale.y=1.5;let m=o.head.parent,h=new q(new $f(.172,.31,.033,2,.016),new fs({color:1382689,roughness:.3,metalness:.55})),g=s(0,0,0,.155,.282,.008,8311543,!0),_=new _c(8706303,.5,1.2),v=document.createElement(`canvas`);v.width=180,v.height=320;let y=v.getContext(`2d`),b=y.createLinearGradient(0,0,0,320);b.addColorStop(0,`#274c59`),b.addColorStop(1,`#101427`),y.fillStyle=b,y.fillRect(0,0,180,320),y.fillStyle=`white`,y.textAlign=`center`,y.font=`19px sans-serif`,y.fillText(`02:57`,90,35),y.font=`bold 34px sans-serif`,y.fillText(`ЛЁХА`,90,103),y.font=`16px sans-serif`,y.fillText(`Кордон 17`,90,136);for(let e of[-1,1])y.fillStyle=e<0?`#ce3929`:`#46bf78`,y.beginPath(),y.arc(90+e*42,256,26,0,2*Math.PI),y.fill();let x=new xa(v);x.colorSpace=ze,g.material.map=g.material.emissiveMap=x,h.add(g,_),g.position.z=-.019,_.position.z=-.1,o.arms[0].add(h),h.position.set(.03,-.466,.085),h.rotation.x=1.56;let S=o.legs.map(e=>{let t=new K;t.position.y=-.32,e.add(t);for(let n of e.children.slice())n.position.y<-.32&&(t.add(n),n.position.y+=.32);let n=e.geometry,r=new Da(.1,.105,.36,10).translate(0,-.135,0),i=new q(new Da(.098,.105,.34,10),e.material);return i.position.y=-.13,e.add(i),{shin:t,leg:e,trouser:i,original:n,short:r}}),C;e&&op(()=>import(`./farm-TSB5UahM.js`).then(e=>{C=e.createFarm().scene;let t=new _c(0xffcd93,5,5);t.position.set(-6,2,8.4),C.add(t)}),__vite__mapDeps([0,1]));let w=-1,T=-1;return(r,s)=>{let d=e&&s>=22.5?7:s>=(e?11.2:1.55)?5:e&&s>.94?6:-1;if(d!==T&&(n(d),T=d),e&&s>=22.5&&C)return o.group.parent!==C&&C.add(o.group),o.group.position.set(-7,0,7.2),o.group.rotation.set(0,.39,0),m.rotation.x=m.rotation.z=0,Lf(o,0,s),o.head.rotation.x=0,o.head.rotation.y=Math.sin(s*4)*.52,a.position.set(-5.85,1.62,9.5-(s-22.5)*.16),a.lookAt(-7,1.24,7.2),r.render(C,a),s>27.95;e&&(s=s<2.2?Math.max(0,s-1.05):s<12.5?1.15+(s-2.2)*1.85/10.3:3+(s-12.5)*.9);let f=e?kt.smoothstep(s,0,1.08):1;for(let e of o.head.children)e.name===`eye`&&(e.userData.rest===void 0&&(e.userData.rest=e.scale.y),e.scale.y=e.userData.rest*(.07+.93*kt.smoothstep(f,0,.25)));h.visible=s<3&&f>.72;for(let{shin:e,leg:t,trouser:n,original:r,short:i}of S)n.visible=s<3,t.geometry=s<3?i:r,e.rotation.x=s<3?f*1.52:0;let p=s<3?0:s<8?1:2;u.visible=p===2,p>w&&(t([`tick`,`distant_step`,`click`][p]),w=p);let g=o.group;if(Lf(o,p===1?2:0,s),o.arms[0].rotation.y=0,o.arms[0].rotation.z=0,g.rotation.set(0,0,0),m.rotation.x=m.rotation.z=0,o.head.rotation.x=0,!p){let e=f;g.position.set(-12,.18+.07*(1-e),.18+.45*e),g.rotation.y=(1-e)*Math.PI/2,m.rotation.x=-(1-e)*1.53;for(let e of o.legs)e.rotation.x=-1.55;o.head.rotation.x=.39*e+.016*(1-e)*Math.sin(performance.now()*.004),o.arms[0].rotation.x=-e*1.72,o.arms[0].rotation.z=.22,o.arms[0].rotation.y=.29,c.position.set(-13.6,1.9,1),a.position.set(-10.05,1.66+.85*(1-e),3.72-s*.16),a.lookAt(-12,.94,.46)}else if(p===1)l.forEach((e,t)=>e.position.x=(t?1:-1)*(.64+1.23*kt.smoothstep(s,6.6,7.8))),g.position.set(0,0,6-(s-3)*1.46),g.rotation.y=Math.PI,a.position.set(3.2-(s-3)*.51,2,11-(s-3)*1.35),a.lookAt(0,1.85,-1),c.position.set(0,3,1);else{let e=kt.smoothstep(s,8,8.85),n=kt.smoothstep(s,8.85,9.87),r=kt.smoothstep(s,10.48,11.76);g.position.set(14+.17*r,.29*r,.35),g.rotation.z=-1.52*r,o.arms[0].rotation.x=-1.72*e-.48*n,o.arms[0].rotation.z=.22*n,o.head.rotation.x=.24*e-.32*n,u.position.set(13.71+.1*n+.54*r,1.209+.205*n-1.3*r,.89-.15*n+.23*r),u.rotation.set(-.37*n,.37,1.56*r),a.position.set(15.67+.12*r,1.68+.46*r,3.25-(s-8)*.21+r*.58),a.lookAt(14.03+.86*r,1.25-r*.91,.18);let i=kt.smoothstep(s,8,8.35)*(1-kt.smoothstep(s,9.12,9.62));a.position.lerp(u.position.clone().add(new W(.175,.05,.46)),i),a.lookAt(new W(14.03+.86*r,1.25-r*.91,.18).lerp(u.position,i)),c.position.set(14,3,2),c.intensity=s>10.1?23-22*kt.smoothstep(s,10.15,11.79):23,s>10.6&&w===2&&(t(`hide`),w=3)}return a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix(),c.color.setHex(0xffbb72),r.render(i,a),e?s>=16.8:s>=11.8}}function up(e,t,n,r,i,a,o,s){let c=new hs({color:2307124}),l=new hs({color:0xa94e29}),u=new li({color:0xffae55}),d=(e,r,i,a,o,s,c,l=!1)=>{let u=new q(new J(a,o,s),c);return u.position.set(e,r,i),t.add(u),l&&n.push(new Qn().setFromObject(u)),u},f=e<4?Xf(e,t,matchMedia(`(pointer:coarse)`).matches,o):void 0,p=e===3,m=!1,h=!1,g=0,_=p?new Audio(`/nikita-horror/assets/audio/static13.mp3`):void 0;if(_&&(_.loop=!0),p){d(1.7,.74,9.42,1.3,.12,.68,l,!0),d(1.7,1,9.46,.65,.41,.26,c),d(1.56,1.07,9.6,.25,.08,.02,u);for(let e=0;e<5;e++)d(1.83+e*.03,1,9.6,.014,.24,.02,l);d(1.94,1.46,9.44,.02,.56,.02,c),Kf(t,`ПЕЛЕНГ`,1.7,.73,9.78,.65);let e=new hs({color:6713706});d(-6,.29,4,2.4,.58,2,e,!0),d(-6,.62,4,1.68,.11,1.56,c);for(let e of[-1,1])d(-6+e*.74,.69,4,.09,.08,1.5,l);Kf(t,`Б–17`,-6,.33,5.02,1.14);for(let e=0;e<15;e++){let t=-1.65-e*.34,n=7-e*.094+(e%2?.13:-.13);for(let e of[0,1,2,3])d(t+e*.076,.012,n,.055,.018,.137,c).rotation.y=-.25}d(-6,-5.1,4,8,.2,9,e),d(-6,-2,4,8,.2,9,e);for(let t of[-1,1]){d(-6+t*4,-3.5,4,.25,3,9,e,!0),d(-6,-3.5,4+t*4.5,8,3,.25,e,!0);for(let e=0;e<4;e++)d(-6+t*3.79,-3.5,1+e*2,.24,3,.18,l);d(-6+t*3.55,-2.36,4,.2,.2,8.9,c)}for(let e of[-6.5,-5.5])d(e,-3.5,8,.09,3,.1,l);for(let e=0;e<9;e++)d(-6,-4.8+e*.32,8,1,.07,.07,l);Kf(t,`ВЫХОД`,-6,-2.35,7.9,1.2,Math.PI),d(-6,-4.55,.65,2.8,.9,1.25,c,!0),d(-6,-3.85,.94,.85,.53,.42,l),d(-6,-3.81,1.16,.54,.11,.02,u),Kf(t,`АРХИВ   /   17`,-6,-3,.03,2.5);for(let e=0;e<3;e++)d(-9,-4.5+e*.62,3,1.46,.14,3.8,l);let n=new _c(0xff9a53,19,8);n.position.set(-6,-2.6,3),t.add(n),d(-6,-2.45,3,1.5,.1,.25,u)}let v=p?qf(t):null;p&&n.push(new Qn(new W(-9.8,-5,1.1),new W(-8.27,-3,4.9)));let y=t.getObjectByName(`house-lamp`),b=p?new Audio(`/nikita-horror/assets/audio/tape14.mp3`):void 0,x=-1,S=t.getObjectByName(`store-sign`),C=-1,w=new K;e===4&&(t.add(w),w.visible=!1);let T=[],E=[],D=0,O=0,ee=0,k=[[-11,3.4,11],[12,3.4,11],[0,3.4,-10]],A=e===4?If(a):null,j=A?new Zt(384,216):null,M=new pc(76,16/9,.08,45),N;if(A&&j){let e=new li({color:0xffae56,depthTest:!1,depthWrite:!1,fog:!1});A.group.traverse(t=>{t instanceof q&&(t.material=e,t.renderOrder=99,t.castShadow=!1)}),t.add(A.group),A.group.visible=!1,d(6.8,1.65,9.4,2.12,1.27,.23,c),N=new q(new Qo(2,1.12),new li({map:j.texture,toneMapped:!1})),N.position.set(6.8,1.65,9.53),t.add(N),sp(t,`АРХИВ  •  03:00`,6.8,2.4,9.5,1.42);for(let[e,t,n]of k)d(e,3.7,n,.08,.6,.08,c),d(e,t,n,.33,.28,.62,c),d(e,t,n+(n>0?-.32:.32),.15,.15,.06,u)}function te(){_?.pause(),b?.pause()}return{stop:te,resume(){m&&!h&&_?.play().catch(()=>{})},rewind(){if(S?.material.map){x=(x+1+Math.floor(Math.random()*5))%6;let e=S.material.map.image.getContext(`2d`);e.fillStyle=`#19282b`,e.fillRect(10,10,492,80),e.font=`bold 58px sans-serif`,e.textAlign=`center`,Array.from(`МАГНУЗ`).forEach((t,n)=>{e.fillStyle=n===x?`#273539`:`#ffb171`,e.fillText(t,81+n*70,71)}),S.material.map.needsUpdate=!0}if(C=(C+1+Math.floor(Math.random()*(C<0?3:2)))%3,w.visible=!0,!w.children.length)for(let e=0;e<7;e++){let t=new q(new J(.37,.52,.34),e%2?l:u);w.add(t)}t.fog instanceof In&&t.fog.color.setHex([6756887,1591382,2103347][C]),E=T,T=[],O=0,D=0,ee=0},action(t,n,r,a){let o=f?.action(n,a);if(o)return o;if(e===2&&n(new W(-10.8,1,14.02),2.3,.42))return{label:`Журнал жильца`,act(){a(`12 мая. Ася ходила под окнами до рассвета. Ушёл к лодочной. Под балкой навеса есть лаз. Пригнись, иначе застрянешь.`)}};if(p){if(t.y<-2){if(b&&v&&n(v.position,2.5,.36))return{label:b.paused?`Прослушать кассету 17`:`Остановить запись`,act(){b.paused?(s?.(4),b.volume=i(),b.currentTime=0,b.play().catch(()=>{}),a(`Лёха: Я выбрался. Ответь, Никит. Передатчик крутит последнюю минуту, пока не подтвердишь приём.`)):b.pause()}};if(t.z>6&&Math.abs(t.x+6)<1.5&&n(new W(-6,-3.6,8),2.6,.9))return{label:`Подняться по лестнице`,act(){r(-6,5.95,0,Math.PI)}};if(n(new W(-6,-3.85,1.15),2.5,.9))return{label:`Прочитать журнал`,act(){a(`17 ноября. Следы идут от костра. Здесь я один. Кто включил передатчик?`)}}}else{if(n(new W(1.7,1,9.5),2.65,.67))return{label:m?`Отключить пеленгатор`:`Взять пеленгатор`,act(){m=!m,m?(h=!1,_.volume=i()*.7,_?.play().catch(()=>{}),a(`Иди туда, где сильнее сигнал.`)):te()}};if(n(new W(-6,.62,4),3.1,.94))return{label:`Спуститься в бункер`,act(){r(-6,6.85,-5,0)}}}}if(A&&n(new W(6.8,1.65,9.53),3.4,1))return{label:E.length?`Камера `+(ee+1)+` · сменить ракурс`:`Проверить архив`,act(){E.length?(s?.(5),ee=(ee+1)%3,O=0,a(`На записи я опять сбрасываю звонок. Касса повторяет вызов · камера 0`+(ee+1))):a(`Архив пуст. Включи соседнюю кассу.`)}}},hud(e){if(!m||e.y<-2)return``;let t=13-e.x,n=-9-e.z;return`Пеленг `+Math.max(1,Math.round(100-Math.hypot(t,n)*2.8))+`% `+[`→`,`↘`,`↓`,`↙`,`←`,`↖`,`↑`,`↗`][(8+Math.round(Math.atan2(n,t)*4/Math.PI))%8]+` · `},update(n,a,o,s){let c=performance.now()/1e3;if(y&&(y.intensity=13*(c%9<.47?.54+.35*Math.sin(32*c):1)),w.visible&&e===4&&w.children.forEach((e,t)=>{let n=c+t*Math.PI*2/7;C===0&&e.position.set(t-3,2.2+.65*Math.sin(n),6),C===1&&e.position.set(2*Math.cos(n),1.35+.64*Math.cos(2*n),6+Math.sin(n)),C===2&&e.position.set(t-3,3.38-.12*Math.sin(n),6),e.rotation.set(C===2?Math.PI:n,.42*t,c*.55)}),f?.tick(n,a),p&&(g<2&&a.y>=0&&Math.hypot(a.x+(g?5:2),a.z-(g?6:7))<1.6&&(g++,o(`twig`)),m&&_)){let e=Math.hypot(a.x-13,a.z+9);_.volume=i()*Math.min(.8,e/27)*(a.y<0||h?0:1),!h&&e<5&&a.y>=0&&(h=!0,te(),o(`keeper141`),s(`Лесник: настрой вышку на девяносто два. Потом выходи на связь из сторожки.`))}if(!A||!j||!N||(D-=n,D>0)||(D=.15,T.push(a.clone()),T.length>4100&&T.shift(),!E.length||Math.hypot(a.x-6.8,a.z-9.5)>6))return;let l=E[O],u=E[(O+1)%E.length];A.group.position.copy(l),A.group.rotation.y=Math.atan2(u.x-l.x,u.z-l.z),Lf(A,Math.min(4,l.distanceTo(u)*6),O*.15),M.position.fromArray(k[ee]),M.lookAt(l.x,1,l.z),M.fov=kt.clamp(330/M.position.distanceTo(l),15,74),M.updateProjectionMatrix();let d=r.getRenderTarget();A.group.visible=!0,N.visible=!1;try{r.setRenderTarget(j),r.render(t,M)}finally{r.setRenderTarget(d),A.group.visible=!1,N.visible=!0}O=(O+1)%E.length}}}var dp=[`фу сука некст`,`и это же кто то слушает`,`ооооо вот это заебись`],fp=`/nikita-horror/assets/audio/`;function pp(e,t,n){let r=document.createElement(`div`);r.id=`receiver-caption`,document.body.append(r);let i,a=!1,o=0,s,c=[],l=new Audio,u=()=>{++o,a=!1,n(!1),r.textContent=``,c.forEach(e=>e.stop()),c=[],l.pause(),l.currentTime=0};l.onended=u;async function d(){if(a){u();return}let d=++o;a=!0,n(!0);let f=i??=new AudioContext;r.textContent=`Радио · настройка…`;try{if(await f.resume(),d!==o)return;l.src||=fp+`three.mp3`;let n=await(s??=Promise.all([`one`,`two`,`say1`,`say2`,`say3`].map(async e=>f.decodeAudioData(await(await fetch(fp+e+`.mp3`)).arrayBuffer()))));if(d!==o)return;let i=f.currentTime+.06;function a(r,a,o=n[r].duration){let s=f.createBufferSource(),l=f.createGain();return s.buffer=n[r],l.gain.value=r<2?e()*.66:t(),s.connect(l).connect(f.destination),s.start(i+a,0,o),c.push(s),s}let p=4+n[2].duration,m=p+5+n[3].duration,h=(e,t)=>e.onended=()=>{d===o&&(r.textContent=t)};r.textContent=`VILLIAN, madk1d · ДИНАСТИЯ`,h(a(0,0,4),`Никита · `+dp[0]),h(a(2,4),`Lil Uzi Vert · 20 Min`),h(a(1,p,5),`Никита · `+dp[1]),a(3,p+5).onended=()=>{d===o&&(r.textContent=`Нурминский · Белый 500`,l.volume=e()*.48,l.play().catch(()=>{d===o&&(u(),r.textContent=`Радио · включи ещё раз`)}))},h(a(4,m+1.6),``);let g=window.setTimeout(()=>{d===o&&(r.textContent=`Никита · `+dp[2])},(m+1.6)*1e3);c[4].addEventListener(`ended`,()=>clearTimeout(g))}catch{d===o&&(s=void 0,u(),r.textContent=`Радио · включи ещё раз`)}}return{toggle:d,stop:u}}var mp=`
varying vec2 v;
void main(){v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.);}
`,hp=`
varying vec2 v;
uniform sampler2D frame,depthMap;
uniform mat4 inv;
uniform vec2 pixel;
vec3 eyeAt(vec2 uv) {
 vec4 p=inv*vec4(uv*2.-1.,texture2D(depthMap,uv).r*2.-1.,1.);
 return p.xyz/p.w;
}
`,gp=hp+`
void main(){
 vec3 p=eyeAt(v),normal=normalize(cross(dFdx(p),dFdy(p))+vec3(0.,0.,1e-10));
 float occ=0.;
 vec3 lit=vec3(0.);
 vec2 dir=vec2(.73,.68);
 for(int i=0;i<8;i++){
   float k=(float(i)+1.)*.125;
   vec2 q=v+dir*pixel*clamp(100./max(.3,-p.z),5.,27.)*k;
   vec3 d=eyeAt(q)-p;
   float r=length(d);
   occ+=max(0.,dot(normal,d)/(.002+r)-.17)*(1.-smoothstep(.06,.68,r));
   vec3 l=texture2D(frame,v+pixel*dir*(2.+6.*k)).rgb;
   lit+=min(vec3(3.),max(vec3(0.),l-.56));
   dir=mat2(-.737,.676,-.676,-.737)*dir;
 }
 gl_FragColor=vec4(lit*.125,1.-min(.38,occ*.16)*smoothstep(.6,1.3,-p.z));
}
`,_p=hp+`
uniform sampler2D halfFX;
uniform float time,air,grain,beam;
uniform mat4 world;
float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711,.005837))));}
void main(){
 vec3 view=eyeAt(v),ray=mat3(world)*view;
 float dist=min(32.,length(ray));
 float noise=hash(gl_FragCoord.xy+floor(time*18.));
 vec4 fx=texture2D(halfFX,v);
 vec3 c=texture2D(frame,v).rgb*fx.a;
 vec2 r=pixel*4.;
 vec3 glow=texture2D(halfFX,v+r).rgb+texture2D(halfFX,v-r).rgb+
           texture2D(halfFX,v+vec2(r.x,-r.y)).rgb+texture2D(halfFX,v+vec2(-r.x,r.y)).rgb;
 c+=.072*fx.rgb+.036*glow;
 float density=0.;
 for(int i=0;i<5;i++){
   vec3 p=world[3].xyz+normalize(ray)*dist*((float(i)+.33+.34*noise)*.2);
   float mist=sin(p.x*.62+time*.25)*cos(p.z*.56-time*.19);
   density+=max(0.,1.-max(0.,p.y-.35*mist)*.39)*(.68+.32*mist);
 }
 float f=air*(1.-exp(-dist*density*.0038));
 c=mix(c,vec3(.118,.17,.19),f);
 c+=vec3(.039,.032,.021)*beam*(1.-exp(-dist*.13))*smoothstep(.885,.994,normalize(view).z*-1.);
 float y=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(y),c,.95)*mix(vec3(.94,1.02,1.055),vec3(1.055,1.,.945),smoothstep(.10,.75,y));
 c*=1.-.24*smoothstep(.15,.55,dot(v-.5,v-.5));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb+=grain*((noise-.5)*.032+.003*sin(gl_FragCoord.y*2.7+time));
}
`;function vp(e,t,n){if(!e.extensions.has(`EXT_color_buffer_float`))return;let r=new Zt(1,1,{type:_,depthTexture:new Sa(1,1)}),i=new Zt(1,1,{type:_,depthBuffer:!1}),a=new U,o=new jr;o.setAttribute(`position`,new yr([-1,-1,0,3,-1,0,-1,3,0],3));let s={frame:{value:r.texture},depthMap:{value:r.depthTexture},halfFX:{value:i.texture},inv:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},pixel:{value:new U},time:{value:0},beam:{value:0},air:{value:0},grain:{value:0}};function c(e){let t=new q(o,new us({vertexShader:mp,fragmentShader:e,uniforms:s,depthTest:!1,depthWrite:!1}));return t.frustumCulled=!1,t}let l=c(gp),u=c(_p),d=new vc(-1,1,1,-1,0,1);return(o,c,f)=>{e.getDrawingBufferSize(a),r.setSize(a.x,a.y),i.setSize(Math.ceil(a.x/2),Math.ceil(a.y/2)),s.pixel.value.set(1/a.x,1/a.y),s.time.value=o*.001,s.beam.value=+c,s.grain.value=+!f,s.air.value=t.position.y<0||!n.fog?0:n.userData.roof?.09:.52+(n.userData.wet??0)*.33;let p=e.info.autoReset;e.info.autoReset=!1,e.info.reset();try{e.setRenderTarget(r),e.render(n,t),e.setRenderTarget(i),e.render(l,d),e.setRenderTarget(null),e.render(u,d)}finally{e.setRenderTarget(null),e.info.autoReset=p}}}function yp(e){let t=new K,n=new K,r=new K;e.add(t),t.add(n),n.add(r),t.visible=!1;let i=0xe0a47c;function a(e,t,n,r,i,a){let o=new q(t,new fs({color:n,roughness:.72}));return e.add(o),o.position.set(r,i,a),o}let o=(e,t,n,r=12)=>new Da(e,t,n,r).rotateX(-Math.PI/2),s=a(t,o(.057,.088,.36),3289920,-.045,-.092,.148);s.rotation.set(-.54,-.24,0),a(t,o(.061,.066,.044),1973800,-.015,-.029,.049).rotation.copy(s.rotation),a(n,new $o(.06,10,7),i,0,-.013,0).scale.set(.8,.86,1.08);let c=new K;n.add(c);for(let e=0;e<4;e++){let t=a(c,new Ta(.012,.036,3,7),i,.03,-.013,.028-e*.023);t.rotation.z=-.42,a(c,new Ta(.011,.013,2,7),0xeeb38d,.029,.012,.028-e*.023).rotation.z=.87}a(n,new Ta(.016,.052,3,7),0xedb48e,-.025,.016,-.016).rotation.x=-1.05,r.position.set(0,.026,-.036),a(r,o(.033,.033,.212),2368810,0,0,.01),a(r,o(.054,.034,.064),4736834,0,0,-.114);for(let e of[.099,.082,.07,-.07,-.082,-.132,-.152]){let t=e<-.1?.056:.035;a(r,o(t,t,.009,16),e===.099||e===-.152?9211273:1382683,0,0,e)}a(r,o(.031,.035,.01),3619904,0,0,.119),a(r,new $o(.012,8,6),0xbc5729,0,.033,-.047),Df(r),Df(c),Df(n);let l=new hc(0xffe6bc,0,16,.446,.72,1.62);l.position.set(-.095,-.08,-.57),l.target.position.set(.03,-.1,-7),l.shadow.mapSize.setScalar(1024),l.shadow.camera.near=.1,l.shadow.bias=-3e-4,l.shadow.normalBias=.018,l.shadow.focus=1,l.visible=!1,e.add(l,l.target);let u=!1,d=-1e4,f=!1,p=0,m=0,h=0,g=0;return{light:l,toggle(){return u=!u},touch(e){d=performance.now(),f=/двер|откры|поднять|отодвин|завести/i.test(e)},hide(){l.visible=!1,l.intensity=0,t.visible=!1},update(e,i,a,o,s,c,_,v,y){let b=e*.001,x=Math.min(.09,b-p);p=b;let S=Math.sin(Math.PI*kt.clamp((e-d)/(f?620:420),0,1));g=kt.damp(g,+v,14,x),h=kt.damp(h,+_,4,x),m=kt.damp(m,+c,9,x);let C=(y?.32:1)*(.008*Math.min(i,4)*Math.sin(b*(a?12:8))+.003*h*Math.sin(b*46));return n.position.z=-.15*S,n.rotation.set(S*(f?.03:-.47),-.11,-S*(f?.8:.21)),r.visible=u,t.visible=!s&&!o&&(u||S>.001||m>.05||a),t.position.set(-.188+.094*S+C*.5,-.184+.044*S+C*.54-.054*g-.038*m-(u?0:.052),-.37+.03*m),t.rotation.set(.05+C*2-.45*g-.32*m,.06-.16*S,C*2+.29*m),l.visible=u&&!s,l.intensity=l.visible?22:0,l.target.position.y=-.1+C*2.7-.58*m,l.intensity>0}}}function bp(e){let t=new K,n=new K;e.add(t,n);let r=Math.random()<.2;t.visible=n.visible=!1,n.name=`sky-pig`;let i=[],a=new Yo(1,1),o=new hs({color:1381402,flatShading:!0});function s(e,t,n,r,i,s,c,l){let u=new q(a,t===1381402?o:new hs({color:t,flatShading:!0}));return u.position.set(n,r,i),u.scale.set(s,c,l),e.add(u),u}let c=new Ki(a,o,24);t.add(c);let l=[];for(let e=0;e<8;e++){let n=new K;t.add(n),n.position.set(-e*.97,Math.sin(e)*.42,Math.sin(e*3)*3),s(n,1381402,0,0,0,.24,.1,.11);for(let e of[-1,1])i.push(s(n,1381402,0,0,e*.27,.15,.035,.38));for(let e of n.children)e instanceof q&&(e.visible=!1,l.push(e));n.updateMatrix()}c.boundingSphere=new Cr(new W(-3.4,0,0),6);let u=new en;s(n,0x9d4227,0,0,0,1.52,.23,.49),s(n,0xd99054,-.22,.04,0,.46,.08,2),s(n,0xe68c85,0,.58,0,.67,.44,.4),s(n,0xfab199,.52,.76,0,.36,.33,.32),s(n,0x9c514f,.84,.71,0,.14,.12,.17);for(let e of[-1,1]){s(n,1512215,.67,.83,.26*e,.047,.05,.045),s(n,0xdc796d,.41,1.05,.17*e,.13,.2,.08);for(let t of[-.35,.35])s(n,0xce7e72,t,.32,.32*e,.1,.23,.095)}return(e,a)=>{t.position.set(a.x+e*3%38-15,8.5,a.z-10+Math.sin(.19*e)*4),i.forEach((t,n)=>{t.rotation.x=Math.sin(e*7+(n>>1))*(n%2?1:-1)*.81,t.position.y=.23*Math.sin(e*7+(n>>1))}),l.forEach((e,t)=>{e.updateMatrix(),c.setMatrixAt(t,u.multiplyMatrices(e.parent.matrix,e.matrix))}),c.instanceMatrix.needsUpdate=!0,t.visible=!0,n.visible=r,n.position.set(a.x+e*4%90-40,11+Math.sin(e),a.z-9)}}function xp(e,t,n){let r=e.intensity,i=0,a=0,o=-1/0,s=1/0,c=9+t%12,l=()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296;return(t,u,d,f,p)=>{i+=t,u>.68&&!p?a+=t:a=0,a>=c&&(a=0,c=31+l()*29,o=f||d?-1/0:i,s=i+1.1+l()*1.8),(f||d||p)&&(o=-1/0);let m=i-o;e.intensity=r+(m<.8?2.6*kt.smoothstep(m,0,.1)*Math.exp(-5*Math.max(0,m-.1)):0),i>=s&&(s=1/0,p||n(d))}}function Sp(e,t,n,r){let i=new jr;i.setAttribute(`position`,new yr([-.034,-.48,0,.034,-.48,0,.063,.52,.034,0,-.48,-.032,0,-.48,.032,-.064,.32,.022],3)),i.setAttribute(`color`,new yr([.35,.31,.23,.39,.33,.23,1,.92,.7,.42,.4,.32,.4,.4,.28,.84,.83,.62],3));let a=new Ki(i,new li({side:2,vertexColors:!0}),6e3),o=new Dn,s=new Pn,c=127,l=0,u=()=>(c=Math.imul(c,1664525)+0x3c6ef35f>>>0)/4294967296;for(let e=0;e<1200;e++){let e=(u()-.5)*(n?42:46),i=(u()-.5)*29;if(!(Math.abs(e)<1.9||Math.abs(i)<1.1||!n&&i<-8.6||t.some(t=>e>t.min.x-.3&&e<t.max.x+.3&&i>t.min.z-.3&&i<t.max.z+.3))&&(n||![[-10,12,3.3,2.8],[-8,5,3,2],[5,-2,3,2],[9,9,3,2],[17,11,3.3,1.5],[-16,11,3.3,1.5]].some(([t,n,r,a])=>Math.abs(e-t)<r&&Math.abs(i-n)<a))&&!(n&&[[-4,-6,5,4],[-9,3,3,3],[17,5,4,3],[-17,8,4,3],[4,14,3,2],[13,5,3,2]].some(([t,n,r,a])=>Math.abs(e-t)<r&&Math.abs(i-n)<a)))for(let t=0;t<5;t++){let c=.09+u()*.28;o.position.set(e+u()*.44,c*.39,i+u()*.36),o.scale.set(1,c,1),o.rotation.set(u()-.5,t,u()-.5),o.updateMatrix(),a.setMatrixAt(l,o.matrix),a.setColorAt(l++,s.setHSL((r?.24:n?.16:.11)+u()*.035,.29,.19+u()*.16))}}a.name=`meadow`,a.userData.fullCount=l,a.count=l,e.add(a)}var Cp=[[4,13.55],[-17,8.35]];function wp(e){let t=new hs({color:6637110}),n=new hs({color:9592891}),r=new li({color:0xffbc56});function i(t,r,i,a,o,s,c=n){let l=new q(new J(a,o,s),c);l.position.set(t,r,i),e.add(l)}for(let[e,n]of Cp){i(e,.039,n,1.14,.074,1.14,t);for(let t=-2;t<=2;t++)i(e+t*.21,.086,n,.19,.04,1.07);for(let t of[-1,1])i(e,.12,n+.37*t,1.07,.04,.07,r);for(let t of[-1,1])i(e>0?5.77:e+t*.36,-2.8,e>0?n+t*.36:7.46,.08,2.4,.08);for(let t=0;t<7;t++)i(e>0?5.77:e,-3.78+t*.33,e>0?n:7.46,e>0?.07:.77,.07,e>0?.77:.07)}for(let e of[-4.1,-1.55])i(-6,e,13.55,24.5,.2,2.44,t),i(-17,e,9.76,2.3,.2,5.36,t);i(-6,-2.8,14.7,24,2.4,.15,t),i(-5,-2.8,12.4,22,2.4,.15,t),i(-18.1,-2.8,11,.2,2.5,7.7,t),i(-15.9,-2.8,9.85,.2,2.4,5.25,t),i(-17,-2.8,7.25,2.3,2.4,.2,t),i(6,-2.8,13.55,.2,2.4,2.3,t);for(let e=0;e<9;e++){let t=4-e*2.5;for(let e of[-1,1])i(t,-2.8,13.55+e,.14,2.4,.14);i(t,-1.89,13.55,.17,.19,2.1),i(t,-2.1,13.98,.16,.22,.16,r)}let a=new _c(0xff9137,6,6);return e.add(a),e=>{a.visible=e.y<-2,a.position.copy(e),a.position.y+=1.55}}function Tp(e,t,n){return n>6&&Math.hypot(e-16.5,t+10.5)<2.33?7.55:n>-2?0:Math.abs(t-13.55)<.69&&e>=-17.67&&e<5.55||Math.abs(e+17)<.68&&t>7.72&&t<14.23?-4:void 0}function Ep(e){let t=new Map;for(let n of e.children){if(!(n instanceof q)||n instanceof Ki||!(n.geometry instanceof J)||!n.visible||n.name||n.children.length||n.material.transparent||Array.isArray(n.material))continue;let e=t.get(n.material)??[];e.push(n),t.set(n.material,e)}for(let[n,r]of t){if(r.length<4)continue;let t=new Ki(new J,n,r.length);t.castShadow=t.receiveShadow=!0;let i=new en,a=new W;r.forEach((e,n)=>{e.updateMatrixWorld(!0);let{width:r,height:o,depth:s}=e.geometry.parameters;t.setMatrixAt(n,i.copy(e.matrix).scale(a.set(r,o,s))),e.visible=!1}),e.add(t)}}function Dp(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`),n=`#941e1e`,r=`#102c34`,i=`#ffedbd`;t.fillStyle=i,t.fillRect(0,0,512,512);for(let e of[9,22,32])t.strokeStyle=e===22?n:r,t.lineWidth=e===9?10:4,t.strokeRect(e,e,512-2*e,512-2*e);function a(e,n,r,i){t.fillStyle=i,t.textAlign=`center`,t.font=`bold `+r+`px Georgia,serif`,t.fillText(e,256,n,430)}a(`С Е В Е Р Н А Я`,86,43,r),t.fillStyle=n,t.beginPath(),t.arc(256,186,78,0,Math.PI*2),t.fill(),t.fillStyle=i,t.beginPath(),t.arc(233,157,48,0,Math.PI*2),t.fill(),t.fillStyle=n,t.beginPath(),t.arc(252,144,45,0,Math.PI*2),t.fill();for(let e=0;e<17;e++){let n=48+26*e,i=220-e%4*19-24*Math.cos(e);t.fillStyle=r,t.beginPath(),t.moveTo(n,i),t.lineTo(n-25,257),t.lineTo(n+25,257),t.fill()}t.fillStyle=n,t.fillRect(36,260,440,121),a(`ВОДКА`,357,106,i),a(`40%    •    03:00    •    0,5 л`,444,36,r);let o=new xa(e);return o.colorSpace=ze,o.anisotropy=4,o}function Op(){let e=new K;e.name=`Северная 03-00`;let t=new fs({color:3304543,roughness:.21,flatShading:!0,metalness:.18}),n=new q(new Xo([[0,0],[.056,0],[.067,.006],[.07,.018],[.07,.234],[.069,.245],[.063,.262],[.042,.282],[.03,.295],[.026,.31],[.024,.379],[.029,.382],[.029,.39],[.024,.394],[0,.394]].map(([e,t])=>new U(e,t)),16),t);e.add(n);function r(t,n,r,i,a=.1){let o=new fs({color:i,metalness:a,roughness:.35,flatShading:!0}),s=new q(new Da(n,n,r,16),o);s.position.y=t,e.add(s)}r(.018,.0705,.012,2113081),r(.028,.0705,.004,8106140),r(.311,.027,.009,0xc0a164,.58),r(.36,.026,.031,9840669),r(.376,.027,.006,0xd7b576,.6),r(.405,.031,.034,0xb42b22,.35),r(.419,.0316,.005,0xe6b870,.55),r(.394,.0314,.003,6035733);let i=new q(new Da(.0715,.0715,.149,12,1,!0,-1.23,2.46),new fs({map:Dp(),roughness:.83}));return i.position.y=.142,e.add(i),e}function kp(e,t,n,r){let i=document.createElement(`dialog`);i.className=`boutique`,document.body.append(i);let a=[`Полярная ночь`,`Лагуна`,`Графит`,`Июль`,`Закат`,`Иней`,`Проводник`],o=[2,1,1,1,2],s=[`Буся · Спасатель`,`Ася · Прилив`,`Пердосрюк · Затмение`],c=0,l=!1,u=new Map;function d(e){let t=e+(l?a.length:0);if(!u.has(t)){let n=new nf({alpha:!0,antialias:!0});n.setSize(300,360);let r=new Ln,i=new pc(33,5/6,.1,10),a=l?Hf([`busya`,`asya`,`owl`][e],!0):If(e+1);r.add(a.group,new tc(0xfffaff,9671615,2.4));let o=new bc(0xffdda2,2.3);o.position.set(3,5,4),r.add(o),a.group.rotation.y=-.32;let s=new Qn().setFromObject(a.group);i.position.set(0,s.getCenter(new W).y,s.getSize(new W).y*1.95),n.render(r,i),u.set(t,n.domElement.toDataURL()),n.dispose(),n.forceContextLoss()}return u.get(t)}function f(){let u=e.free>Date.now();i.innerHTML=`<header>NIKITA　 /　 СЕЗОН 25 <button id="leave-b">Закрыть ×</button></header><h2>`+(l?`Искатели`:`Никита`)+`</h2><p>`+e.fat+` ЖИРтонов　 ◆ `+n()+` жетонов Fortnite　 <b></b></p><section></section>`;let p=document.createElement(`button`);p.textContent=l?`К Никите`:`К искателям`,p.onclick=()=>{l=!l,f()},i.querySelector(`header`).append(p),i.dataset.seekers=String(l);for(let n=0;n<(l?s:a).length;n++){let c=1<<n,p=l?n===2||t()>n||!!(e.seen&c):!!(e.owned&c),m=document.createElement(`button`),h=!l&&n>4&&!p;m.disabled=h;let g=l?2:o[n],_=l?!!(e.worn&c):e.skin===n+1;m.classList.toggle(`wearing`,_),m.setAttribute(`aria-pressed`,String(_)),m.innerHTML=`<img src="`+d(n)+`" alt=""><em>`+(l?s[n]:a[n])+`</em><span>`+(h?n===5?`Побег без урона`:`Два разных побега`:p?_?`✓ Снять`:`Надеть`:u?`Бесплатно`:`Купить · `+g+` ЖТ`)+`</span>`,m.onclick=()=>{if(!p){if(u&&e.free<=Date.now()){f();return}if(!u){if(e.fat<g){i.querySelector(`b`).textContent=`Нужно ещё `+(g-e.fat)+` ЖТ`;return}e.fat-=g}l?e.seen|=c:e.owned|=c}l?(e.worn^=c,Vf(e.worn)):e.skin=e.skin===n+1?0:n+1,r(),f()},i.querySelector(`section`).append(m)}if(i.insertAdjacentHTML(`beforeend`,`<small>Победа даёт 1 ЖТ, в цикле — 2. За 10 жетонов автоматически включается бесплатный магазин на 5 минут.</small>`),i.querySelector(`header button`).addEventListener(`click`,()=>i.close()),window.clearInterval(c),u){let t=()=>{let t=Math.ceil((e.free-Date.now())/1e3);t<=0?f():i.querySelector(`b`).textContent=`Бесплатно ещё `+Math.floor(t/60)+`:`+String(t%60).padStart(2,`0`)};c=window.setInterval(t,1e3),t()}}return i.onclose=()=>window.clearInterval(c),e=>{l=e,i.showModal(),f()}}function Ap(e,t,n,r,i,a){let o=new q(t,new fs({color:n,roughness:.55}));return e.add(o),o.position.set(r,i,a),o}function jp(e){let t=new K;e.add(t),t.position.set(-15.85,.81,7.1),((e,t,n,r,i,a)=>Ap(e,new Da(t,t,n,12),r,i,a,0))(t,.215,.38,0xad602c,.29,.19),Ap(t,new $o(.216,12,8),0xd38843,.29,.38,0).scale.y=.54,Ap(t,new ts(new Ba(Array.from({length:52},(e,t)=>new W(.05+.082*Math.cos(t*.38),.44+t*.005,.082*Math.sin(t*.38)))),55,.01,5,!1),0xe6a16b,0,0,0),Ap(t,new ts(new Ba([new W(.29,.47,0),new W(.29,.74,0),new W(.14,.74,0),new W(.13,.695,0)]),12,.014,6,!1),0xad602c,0,0,0);let n=Op();return t.add(n),n.position.set(-.26+Math.random()*.16,0,.08+Math.random()*.15),{target:n.getWorldPosition(new W).setY(.99),bottle:n}}function Mp(e,t,n){let r=new K,i=new K,a=new K;r.visible=!1,e.add(t),t.add(r),r.add(i),Ap(i,new Da(.057,.085,.33,9),3487044,0,-.076,.125).rotation.x=-2.08,Ap(i,new $o(.067,9,7),0xe1a27d,0,0,0).scale.set(.87,.86,1),Ap(i,new Ta(.019,.055,3,7),0xf3b995,-.046,.023,-.026).rotation.z=.76;for(let e=0;e<4;e++)Ap(i,new Ta(.013,.05,2,6),0xf3b995,-.034+e*.023,.017,-.071).rotation.x=.6;let o;return(e,t,i)=>{if(r.visible=!!e&&!t,a.visible=!!e,!e)return;if(o!==e){o=e,a.clear();let t=e.clone();e.name===`bowView`&&t.rotation.set(0,-Math.PI/2,0),t.visible=!0,t.position.set(0,0,0);let n=new Qn().setFromObject(t),r=.285/Math.max(.05,...n.getSize(new W).toArray());a.add(t),t.scale.multiplyScalar(r),t.position.copy(n.getCenter(new W)).multiplyScalar(-r)}r.position.set(.19-.17*i,-.164+.13*i,-.435+.19*i),r.rotation.x=i*1.68;let s=n.arms[1];t?(s.add(a),s.rotation.x=-1.24-.92*i,a.position.set(0,-.48,.06),a.rotation.set(1.24,0,0)):(r.add(a),a.position.set(0,.082,-.043),a.rotation.set(0,e.name===`Северная 03-00`?-.39:0,0))}}function Np(e,t,n,r,i=0){let a=new K,o=new K,s=new K;a.position.set(n,0,r),a.rotation.y=i,e.add(a),a.add(o,s),o.position.set(0,.52,-.32);let c=new fs({color:0xe9aa53,emissive:7946249}),l=new fs({color:2635894}),u=new fs({color:0xa5521b,emissive:2165507});function d(e,t,n,r,i,a,o,s){let c=new q(new J(n,r,i),t);c.position.set(a,o,s),e.add(c)}d(a,l,1.08,.1,.66,0,.06,0);for(let e of[-1,1]){for(let t=0;t<3;t++)d(a,u,1.06,.139,.055,0,.165+t*.145,e*.305);d(a,u,.06,.47,.6,e*.5,.28,0),d(a,l,.09,.52,.7,e*.37,.26,0),d(o,c,.083,.21,.69,e*.37,.09,.32);for(let t of[.08,.44])d(a,c,.044,.044,.03,e*.37,t,.357)}d(o,u,1.09,.18,.66,0,.09,.32),d(o,c,.16,.24,.048,0,.005,.676),d(o,l,.046,.09,.05,0,-.02,.68),t.push(new Qn().setFromObject(a));let f=new _c(0xffaf3e,0,3);a.add(f),f.position.y=.79,s.visible=!1,Pp(s,c);for(let e of[-1,1]){d(a,c,1.14,.056,.055,0,.08,e*.35),d(a,c,1.14,.056,.055,0,.505,e*.35);for(let t of[-.49,.49])d(a,c,.075,.48,.06,t,.28,e*.35)}let p=new li({color:7925247});d(o,p,.1,.1,.064,0,.012,.694);for(let e=0;e<5;e++){let t=(e-2)*.5,n=new q(new J(1.09,.068,.186),u);n.position.set(0,.08+.248*Math.cos(t),.32+.31*Math.sin(t)),n.rotation.x=t,o.add(n);for(let e of[-.37,.37])d(n,c,.09,.096,.194,e,0,0)}let m=Array.from({length:28},(e,t)=>{let n=new q(new Zo(.016+t%3*.006),t%2?p:c);return n.visible=!1,a.add(n),n}),h,g=!1;return{coin:s,target:new W(n,.48,r),available:()=>h===void 0,open(){if(h===void 0)return h=performance.now(),g=Math.random()<.1},update(e){if(h===void 0)return;let t=(e-h)/1e3;o.rotation.x=-1.95*kt.smoothstep(t,0,.58);let n=1-kt.smoothstep(t,2.9,3.6);f.intensity=(g?6:1)*n*kt.smoothstep(t,0,.45),m.forEach((e,r)=>{let i=r*2.4+t;e.visible=g&&t>.25&&t<2.4,e.position.set(Math.sin(i)*.43,.6+(t+r*.18)%1.3,Math.cos(i)*.31),e.scale.setScalar(n*(1+.55*Math.sin(t*9+r)))}),s.visible=g&&t>.24&&t<3.6,s.visible&&(s.position.y=.33+.94*kt.smoothstep(t,.24,.95)+.045*Math.sin(t*7),s.rotation.x=-.24,s.rotation.y=2*Math.PI*kt.smoothstep(t,.24,1.28),s.scale.setScalar(n*1.52))}}}function Pp(e,t){let n=new q(new es(.18,.028,6,24),t),r=new q(new Da(.17,.17,.038,24),new li({color:2315606}));r.rotation.x=Math.PI/2,e.add(n,r);let i=`/nikita-horror/assets/coin.webp`;try{let e=localStorage.getItem(`coin-portrait`);e&&e.length<75e4&&e.startsWith(`data:image/jpeg;base64,`)&&(i=e)}catch{}let a=new $s().load(i);a.colorSpace=ze;let o=new li({map:a});for(let t of[-1,1]){let n=new q(new Ea(.17,40),o);n.position.z=.022*t,n.rotation.y=t<0?Math.PI:0,e.add(n)}}function Fp(e){let t=new nf({canvas:e,alpha:!0,antialias:!0}),n=new Ln,r=new pc(35,1,.01,3);r.position.z=.82;let i=new K;Pp(i,new fs({color:0xf2bc59,metalness:.45,roughness:.34}));let a=new bc(0xffe1ac,3);a.position.set(-2,3,2),n.add(i,a,new tc(0xffedce,9984825,1.8));let o=!1;e.onpointerdown=t=>{e.setPointerCapture(t.pointerId),o=!0},e.onlostpointercapture=()=>{o=!1},e.onpointermove=e=>{o&&(i.rotation.y+=e.movementX*.019,i.rotation.x=kt.clamp(i.rotation.x+e.movementY*.016,-1.34,1.34))},t.setAnimationLoop(()=>{e.offsetWidth&&t.render(n,r)})}var Ip={adjustable_wrench:`Разводной ключ`,barrel_03:`Стальная бочка`,can_rusted:`Ржавая банка`,cardboard_box_01:`Картонная коробка`,drawer_cabinet:`Шкаф с ящиками`,metal_jug:`Бидон`,metal_stool_01:`Металлический табурет`,painted_wooden_cabinet:`Тумба`,painted_wooden_chair_01:`Крашеный стул`,painted_wooden_chair_02:`Стул с высокой спинкой`,pot_enamel_01:`Эмалированная кастрюля`,small_oil_can_01:`Маслёнка`,watering_can_metal_01:`Лейка`,wicker_basket_01:`Плетёная корзина`,wine_barrel_01:`Винная бочка`,wooden_barrels_01:`Деревянная бочка`,wooden_bookshelf_worn:`Стеллаж`,wooden_bucket_01:`Ведро`,wooden_bucket_02:`Кадка`,wooden_crate_01:`Деревянный ящик`,wooden_lantern_01:`Фонарь`,wooden_stool_01:`Табурет`,wooden_table_02:`Рабочий стол`,compost_bag_02:`Мешок`,handsaw_wood:`Ножовка`,rusted_spade_01:`Лопата`,small_wooden_table_01:`Стол`,street_rat:`Крыса`,vintage_oil_lamp:`Керосиновая лампа`,wooden_bowl_01:`Миска`,wooden_broom:`Метла`,wooden_cutting_board:`Разделочная доска`,wooden_ladder_02:`Стремянка`,wooden_spoon:`Ложка`,tree_stump_01:`Пень`,tree_stump_02:`Пень`,dead_tree_trunk_02:`Поваленное дерево`,namaqualand_boulder_02:`Валун`,namaqualand_boulder_03:`Валун`};function Lp(e,t,n){let r=new Map,i=new Set(n.filter(e=>!(e instanceof Ki)));for(let t of e.children){let e=t.name.startsWith(`cow:`)?`Корова`:Ip[t.name.replace(/^rural:/,``)];e&&t.traverse(t=>{t instanceof q&&(r.set(t,e),i.add(t))})}let a=[...i],o=new Vc,s=new U,c=-1/0,l=``;return e=>{if(e-c>110){c=e,t.updateMatrixWorld(),o.setFromCamera(s,t),o.far=3.2;let n=o.intersectObjects(a,!1)[0];l=n?r.get(n.object)??``:``}return l}}var Rp={forward:`KeyW`,left:`KeyA`,back:`KeyS`,right:`KeyD`,sprint:`ShiftLeft`,crouch:`ControlLeft`,interact:`KeyE`,dart:`KeyF`,view:`KeyV`};function zp(e,t,n,r,i,a){let o=new Set,s=a.keys,c=e=>[s.forward,s.left,s.back,s.right,s.sprint,s.crouch,s.view].includes(e)||s.crouch===`ControlLeft`&&e===`ControlRight`||s.sprint===`ShiftLeft`&&e===`ShiftRight`,l=new U(a.start[0],a.start[1]),u=a.start[2]??0,d=new U,f=new U,p=new U,m=new W,h=new ci,g=new W,_=new W,v=0,y=new Qn,b=!1,x=!1,S=-.3,C=0,w=!1,T=!1,E,D,O,ee=0,k=0,A=0,j=0,M=1.49,N=100,te=-1/0,P=!1,ne=!1,re=!1,ie=0,ae=0,oe=0,se=!1,ce=!1,F=r.querySelector(`#crouch`);F.onclick=()=>{ce=!ce,F.setAttribute(`aria-pressed`,String(ce))};let le=!1,ue=r.querySelector(`#joystick`),de=r.querySelector(`#stick-zone`),fe=ue.querySelector(`span`),pe=r.querySelector(`#sprint`),me=r.querySelector(`#interact`);function he(e,t,r,i){return n.some(n=>{if(n.max.y<=r+.035||n.min.y>=r+i+.1)return!1;let a=e-kt.clamp(e,n.min.x,n.max.x),o=t-kt.clamp(t,n.min.z,n.max.z);return a*a+o*o<.29**2})}(()=>{let e=a.surfaceAt?a.surfaceAt(l.x,l.y,u):u;if(e!==void 0&&!he(l.x,l.y,e,1.49))u=e;else for(let e=1;e<=12;e++)for(let t=0;t<16;t++){let n=a.start[0]+Math.cos(t/16*Math.PI*2)*e*.5,r=a.start[1]+Math.sin(t/16*Math.PI*2)*e*.5,i=a.surfaceAt?a.surfaceAt(n,r,u):u;if(!(i===void 0||he(n,r,i,1.49))){l.set(n,r),u=i;return}}})();function ge(e,t){try{e.setPointerCapture(t)}catch{}}function _e(){fe.style.transform=`translate(`+f.x*24+`px, `+-f.y*24+`px)`}function ve(){te=-1/0,P=ne=!1,b=!1,o.clear(),v=0,f.set(0,0),_e(),E=D=O=void 0,d.set(0,0)}function ye(e,t,n){S=(S-e*n)%(Math.PI*2),C=kt.clamp(C-t*n*a.vertical,-1.48,1.48)}function be(){if(e.requestPointerLock&&document.pointerLockElement!==e)try{Promise.resolve(e.requestPointerLock()).catch(()=>{})}catch{}}function xe(){a.viewLocked?.()||(T=!T,a.avatar&&(a.avatar.group.visible=T),T?document.pointerLockElement===e&&document.exitPointerLock():w&&!matchMedia(`(pointer:coarse)`).matches&&be(),a.onView())}document.addEventListener(`keydown`,e=>{!w||e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement||((c(e.code)||[`KeyZ`,`KeyX`,`KeyR`].includes(e.code)&&!Object.values(s).includes(e.code))&&(e.preventDefault(),o.add(e.code)),e.repeat||(e.code===s.interact&&i(),e.code===s.dart&&a.onDart(),e.code===s.view&&xe()))}),document.addEventListener(`keyup`,e=>o.delete(e.code)),document.addEventListener(`mousemove`,t=>{w&&document.pointerLockElement===e&&ye(t.movementX,t.movementY,.002*a.mouse)}),document.addEventListener(`pointerlockchange`,()=>{document.pointerLockElement!==e&&ve()}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&ve()}),window.addEventListener(`blur`,ve),e.addEventListener(`pointerdown`,t=>{if(w&&O===void 0&&t.button===0){if(t.pointerType===`mouse`)be();else if(t.clientX<e.getBoundingClientRect().width*.4)return;O=t.pointerId,A=t.clientX,j=t.clientY,ge(e,t.pointerId)}}),e.addEventListener(`pointermove`,t=>{t.pointerId===O&&document.pointerLockElement!==e&&(ye(t.clientX-A,t.clientY-j,t.pointerType===`mouse`?.003*a.mouse:.004*a.touch),A=t.clientX,j=t.clientY)}),e.addEventListener(`lostpointercapture`,e=>{e.pointerId===O&&(O=void 0)}),de.addEventListener(`pointerdown`,e=>{D===void 0&&(D=e.pointerId,ee=e.clientX,k=e.clientY,ge(de,e.pointerId))}),de.addEventListener(`pointermove`,e=>{if(e.pointerId===D){if(f.set((e.clientX-ee)/33,(k-e.clientY)/33).clampLength(0,1),f.length()<.19&&f.set(0,0),f.y>.78&&!ne){let e=performance.now();P=r.classList.contains(`double-run`)&&e-te<360,te=e,ne=!0}f.y<.34&&(ne=P=!1),_e()}}),de.addEventListener(`lostpointercapture`,e=>{e.pointerId===D&&(D=void 0,ne=P=!1,f.set(0,0),_e())}),pe.addEventListener(`pointerdown`,e=>{E===void 0&&(E=e.pointerId,ge(pe,e.pointerId))}),pe.addEventListener(`lostpointercapture`,e=>{e.pointerId===E&&(E=void 0)}),me.addEventListener(`click`,i),r.querySelector(`#dart`)?.addEventListener(`click`,a.onDart),r.querySelector(`#view`)?.addEventListener(`click`,xe);function I(e,t,n){let r=a.surfaceAt?a.surfaceAt(e,t,u):u;if(u>6&&r===0){let n=e-16.5,r=t+10.5,i=2.78/Math.max(Math.abs(n),Math.abs(r));e=16.5+n*i,t=-10.5+r*i}r===void 0||he(e,t,r,n)||(l.set(e,t),u=r)}function Se(){let e=S+(!le&&(b||o.has(`KeyR`)&&!Object.values(s).includes(`KeyR`))?Math.PI:0),r=se?.96:1.49;if(M=kt.damp(M,r,18,1/60),m.set(l.x,u+M,l.y),!T){if(Math.abs(v)>.001){g.set(Math.cos(S),0,-Math.sin(S)).multiplyScalar(Math.sign(v)),h.set(m,g);let e=Math.abs(v);for(let t of n){if(y.copy(t).expandByScalar(.105),y.containsPoint(m)){e=0;break}h.intersectBox(y,_)&&(e=Math.min(e,m.distanceTo(_)))}v=Math.sign(v)*e,m.addScaledVector(g,e),m.y-=e*e*.34}t.position.copy(m),t.rotation.set(C,e,a.viewLocked?.()?0:-v*.36,`YXZ`);return}let i=se?2.1:3.2;g.set(Math.sin(e)*Math.cos(C),-Math.sin(C),Math.cos(e)*Math.cos(C)),h.set(m,g);let c=i;for(let e of n)h.intersectBox(e,_)&&(c=Math.min(c,Math.max(.55,m.distanceTo(_)-.18)));t.position.copy(m).addScaledVector(g,c),t.position.y=Math.max(t.position.y,u+.35),t.rotation.set(C,e,0,`YXZ`)}function Ce(e){let t=!le&&(ce||o.has(s.crouch)||s.crouch===`ControlLeft`&&o.has(`ControlRight`)||se&&he(l.x,l.y,u,1.49));se=t;let n=!le&&(a.autoRun&&f.y>.94||P||E!==void 0||o.has(s.sprint)||s.sprint===`ShiftLeft`&&o.has(`ShiftRight`)),r=le?0:Number(o.has(s.right))-Number(o.has(s.left))+f.x,i=le?0:Number(o.has(s.forward))-Number(o.has(s.back))+f.y,c=Math.hypot(r,i)>.12;u<-2&&(N=100),N<=0&&(re=!0),N>22&&(re=!1);let m=x=n&&c&&!t&&!re;if(!w||T||le||a.viewLocked?.())v=0;else{let t=e=>Number(o.has(e)&&!Object.values(s).includes(e)),n=m?0:t(`KeyX`)-t(`KeyZ`);v=kt.damp(v,n*.38,14,e),!n&&Math.abs(v)<.001&&(v=0)}m?(N=u<-2?100:Math.max(0,N-e*16),ie=.85):(ie-=e,ie<=0&&(N=Math.min(100,N+e*(t?9:16))));let h=t?1.45:m?4.2:2.75,g=Math.cos(S),_=Math.sin(S);p.set(g*r-_*i,-_*r-g*i).clampLength(0,1).multiplyScalar(h),d.lerp(p,1-Math.exp(-e*13));let y=Math.max(1,Math.ceil(e*100));if(w)for(let t=0;t<y;t++)I(l.x+d.x*e/y,l.y,M),I(l.x,l.y+d.y*e/y,M);ae=Math.hypot(d.x,d.y),oe+=e;let b=a.avatar;b&&(b.group.position.set(l.x,u,l.y),b.group.rotation.y=S+Math.PI,Lf(b,ae,oe,se),b.group.visible=T),Se()}return Ce(0),{update:Ce,rear(e){b=e},get lookingBack(){return b||o.has(`KeyR`)&&!Object.values(s).includes(`KeyR`)},get sprinting(){return x},get stamina(){return N},get thirdPerson(){return T},get speed(){return ae},get crouching(){return se},eye:()=>m,feet:()=>new W(l.x,u,l.y),toggleView:xe,freeze(e){le=e,e&&d.set(0,0)},look(e,t=0){S=e,C=t,Ce(0)},setFeet(e,t,n=u){l.set(e,t),d.set(0,0),u=n,Ce(0)},start(t){w=!0,e.focus({preventScroll:!0}),t&&!T&&be()},stop(){w=!1,ve(),document.pointerLockElement===e&&document.exitPointerLock()}}}var Bp=[`17 ноября. Я пообещал Лёхе подменить его на кордоне. Буся притащил мой ботинок и лёг у двери. Я сказал «потом». Теперь он гонит меня из дома каждую ночь. Буся, блин, я уже обулся.`,`02:57. Ася, наша кошка с причала, всегда прибегала на два свистка. В ту ночь из рации дважды свистнул Лёха. Я услышал и убавил звук. Теперь стоит мне шевельнуться, и Ася слышит даже сквозь ветер.`,`Смена №17. «Пердосрюк» — кличка волка из наших детских страшилок. Лёха рисовал ему смешную рожу, чтоб я не боялся идти через лес. На чеке у волка мои глаза. Это я сам не пускаю себя на смену.`],Vp=[[`Ферма · записка из хлева`,Bp[0]],[`Причал · журнал сигналов`,Bp[1]],[`Кордон · оборот чека`,Bp[2]],[`Дом на побережье · включить радио`,`Береговая, приём. В грозу пробило кабель. На одной линии и рация кордона, и касса «Магнуза». С кассы идёт вызов о помощи. Кто-нибудь, снимите трубку!`],[`Под землёй · включить кассету 17`,`Лёха, 02:59. «Никит, я выбрался. Ты там ответь, ладно? Передатчик пишет последнюю минуту по кругу, пока кто-нибудь не подтвердит приём. До усрачки хочу услышать живого человека».`],[`Магнуз · посмотреть запись после отката кассы`,`На плёнке я сам кладу телефон экраном вниз и тянусь за газявой. В 03:00 сканер пищит в такт вызову. Кассир снова протягивает мне мой же чек. Время на нём не меняется.`],[`Сенник · погладить козу`,`Сенька жуёт угол чека. «За тару, ёпта, тоже бабки дают!»`],[`Ферма · позвать крысу`,`Крыса выкатывает крышку. На ней нацарапано «ВОЗВРАТ».`],[`Навес · поговорить с барыгой`,`Барыга прячет под прилавок мешок банок. «Любую смену можно сдать. Тару тоже».`]],Hp=[[`Домой`,`03:00`,`Никита разувается. Буся кладёт ему на колени тёплый ботинок. Из кухни доносятся два коротких свистка. В кармане вместо ключей — чек на одну банку. До «Магнуза» три минуты пешком.`],[`Приём`,`03:01`,`— Лёх, слышу тебя. Прости, что тогда промолчал.
— Да я уже дома, придурок. Чай будешь?
За стеклом расплывается волчья морда, нарисованная пальцем по инею. Ася урчит на подоконнике. Буся тащит ботинок обратно. Касса печатает «ВЫЗОВ ПРИНЯТ». Впервые идёт следующая минута.`],[`Сдачи не надо`,`03:00`,`Никита переворачивает телефон экраном вниз. «Сейчас только за газявой». Кассир уходит, оставив ему свой бейдж. В дверях появляется ещё один Никита. Рука сама протягивает ему чек.`],[`За тару`,`02:59`,`— Вы чек сохранили?
Сенька давится бумагой. Крыса выкатывает крышку. Барыга бьёт по кассе.
— Всё, ёпта. Возврат за целую минуту.
Никита хватает телефон за секунду до звонка. «Лёх, я сам перезвоню. Эти трое мне ещё рубль должны».`]],Up=[`Забрать ключи`,`Ответить Лёхе`,`Перевернуть телефон`,`Сдать банку`],Wp=[`Закончить третью ночь`,`В «Дне сурка» ответить на вызов со всеми шестью уликами`,`В «Дне сурка» отвергнуть вызов или попасться`,`В «Дне сурка» сдать тару после трёх встреч`];function Gp(e){return[!0,e.slice(0,6).filter(Boolean).length===6,!0,e.slice(6,9).filter(Boolean).length===3]}function Kp(e,t){return(t?[[4,`Телефон вибрирует. Семнадцать пропущенных.`],[9,`Никита  /  Лёха? Да я же тебя похоронил.`],[14,`Лёха  /  Ты меня даже не дослушал.`],[18,`КАССА 03   ·   СВЯЗЬ ПРЕРВАНА`],[22.5,`Повторить последнюю минуту?`],[27,`Буся скребётся с той стороны двери.`]]:[[3,`02:57   ·   Лёха, кордон   /   Ты обещал меня сменить.`],[6.1,`Никита  /  Ща, за газявой в «Магнуз» и к тебе.`],[8.3,`Второй свисток. Никита глушит звонок.`],[10.5,`03:00   ·   КАССА 03   /   Входящий вызов`],[11.8,`Свет гаснет. Ноги подкашиваются.`]]).find(([t])=>e<Number(t))?.[1]?.toString()??``}var qp=[`Барыга: Чё ты, как, ёпта?`,`Никита: Я нормально, ёпта, нахуй. А ты тут чё забыл?`,`Барыга: Работаю, бля. А ты чё, по ночам от Аси бегаешь?`,`Никита: Да она меня уже заебала, если честно.`,`Барыга: Так посиди, отдышись. Сюда эта хвостатая хуйня не залезет.`,`Никита: Слушай, а отсюда вообще выбраться можно?`,`Барыга: В будке электрика отключи зарядку. Аккумулятор в лодочной, тащи его к маяку.`,`Барыга: Или бери фал и читай журнал на красном контейнере. Потом звони в колокол.`,`Барыга: Катер к первому причалу приходит. Только не опоздай.`,`Барыга: На той кассе молния в рацию влупила. Теперь вместо сдачи получаешь последнюю минуту. Пока не ответишь.`,`Никита: А если сдать банку?`,`Барыга: Ха! Крышка у крысы, чек у козла. Принесёшь оба — потолкуем.`,`Никита: Ладно, спасибо, брат.`,`Барыга: Давай, не сдохни там, ёпта.`];function Jp(e){let t=new hs({color:5267528}),n=new hs({color:9191714}),r=new hs({color:0xc0865d,emissive:3152135}),i=new hs({color:2301473}),a=new li({color:0xe6be83}),o=new K;o.position.set(4,1.56,13.97),e.add(o);function s(e,t,n,r,i,a,o,s){let c=new q(new J(i,a,o),s);return e.add(c),c.position.set(t,n,r),c}s(e,4,1.04,14,.58,.69,.34,t),s(e,4,1.12,13.818,.045,.51,.02,n),s(o,0,0,0,.37,.45,.32,r),s(o,0,.22,0,.41,.19,.38,n),s(o,0,.143,-.04,.44,.085,.4,n),s(o,0,-.045,-.191,.069,.105,.08,r),s(o,0,-.17,-.036,.376,.19,.31,i);let c=s(o,0,-.216,-.129,.28,.112,.14,i);for(let n of[-1,1])s(o,n*.089,.018,-.165,.082,.038,.02,a),s(o,n*.087,.018,-.181,.026,.038,.02,i),s(o,n*.089,.066,-.174,.122,.035,.038,i).rotation.z=n*.16,s(o,n*.082,-.099,-.182,.187,.055,.05,i).rotation.z=-n*.18,s(e,4+n*.325,1.124,13.872,.135,.395,.19,t).rotation.x=.45,s(e,4+n*.324,1.005,13.626,.15,.142,.42,t),s(e,4+n*.316,1.002,13.368,.136,.112,.16,r);let l=new W(4,1.37,13.8),u=0,d=0,f=0,p=!1;return{tick(e,t){let n=Math.hypot(t.x-4,t.z-13.8);!p&&n<2.1&&(p=!0,f++,u=0),n>3.7&&(p=!1),o.rotation.y=kt.clamp(Math.atan2(4-t.x,13.97-t.z),-.62,.62),o.rotation.x=.06*Math.sin(e*2.7)+(t.z>12&&t.z<13.55?.13:0),c.position.y=-.216-(performance.now()<d?.018*(1+Math.sin(e*29)):0)},action(e,t){if(e(l,2.25,.84))return{label:u?`Продолжить разговор`:`Поговорить с барыгой`,act(){let e=u===0&&f>1?`Барыга: Опять ты? За консультацию два ЖИРтона. Да шучу я, заходи.`:u===qp.length-1?`Барыга: Если на кассе пробьют три нуля, не бери чек. Опять в этой ночи застрянешь.`:qp[u];t(e),d=e.startsWith(`Барыга`)?performance.now()+Math.min(3800,e.length*61):0,u=(u+1)%qp.length}}}}}function Yp(e,t,n){let r=new K;e.add(r),r.position.set(4,0,14),r.updateMatrixWorld(!0);let i=e=>new fs({color:e,flatShading:!0}),a=i(0xc9903d),o=i(7422247),s=i(0xffe6ba),c=i(3680809),l=i(0xe56870);function u(e,t,n,r,i,a,o,s,c=new J){let l=new q(c,t);return l.position.set(n,r,i),l.scale.set(a,o,s),e.add(l),l}function d(e,i,a,s,c,l,d=o){let f=u(r,d,e,i,a,s,c,l);t.push(new Qn().setFromObject(f)),n.push(f)}for(let e of[-1,1]){d(1.95*e,1,0,.13,2,3.55),d(1.26*e,1,-1.7,1.42,2,.15),d(1.42*e,.38,.4,.87,.76,1.74,a);for(let t of[-.14,.91])u(r,o,e*1.42,.39,t,.89,.79,.055)}d(0,1,1.73,4,2,.15),d(0,1.59,-1.7,1.12,.82,.16),d(0,2.06,0,4.24,.14,3.72),sp(r,`СЕНЬКА`,0,1.62,-1.8,2.74).rotation.y=Math.PI;for(let e=0;e<14;e++)u(r,a,Math.cos(e*13)*1.5,.018,Math.sin(e*17)*1.6,.035,.02,.4).rotation.y=e;let f=new _c(0xffc97d,5,4);r.add(f),f.position.set(0,1.82,-.6);let p=new K;r.add(p),p.position.set(0,.96,.53);let m=new Yo(.5,1),h=new Oa(.5,1,6),g=[];u(r,s,0,.62,1,.64,.59,1.08,m),u(r,s,0,.795,.686,.41,.69,.38,m).rotation.x=-.52;let _=u(r,s,0,.805,1.49,.12,.257,.16,m);for(let e=0;e<7;e++)u(r,s,Math.sin(e)*.15,.42,.68+e*.095,.18,.247,.23,h).rotation.z=Math.PI;for(let e of[-1,1]){for(let t of[.68,1.3])u(r,s,e*.19,.353,t,.173,.51,.187,m),u(r,c,e*.19,.165,t,.119,.29,.12,new Da(.56,.39,1,7)),u(r,c,e*.19,.057,t-.023,.135,.117,.18,m);let t=u(p,s,e*.252,.07,0,.29,.135,.14,m);g.push(t),u(t,l,0,0,-.224,.81,.56,.63,m),u(p,c,e*.078,-.084,-.304,.046,.023,.019,m),u(p,c,e*.135,.28,.05,.077,.41,.075,new Oa(1,1,6)).rotation.z=-e*.32,u(p,c,e*.138,.036,-.164,.077,.081,.052,m),u(p,s,e*.145,.047,-.188,.013,.013,.011,m),u(p,s,e*.051,-.25,-.156,.116,.22,.102,h).rotation.z=Math.PI+e*.21}t.push(new Qn(new W(3.63,0,14.06),new W(4.37,1.26,15.5))),u(p,s,0,0,0,.5,.456,.443,m),u(p,s,0,-.116,-.21,.34,.19,.228,m),u(p,s,0,-.28,-.12,.09,.24,.085,new Oa(1,1,6)).rotation.z=Math.PI;let v=u(p,l,0,-.202,-.3,.105,.04,.22),y=-1/0;return{inside:e=>Math.abs(e.x-4)<1.9&&e.z>12.3&&e.z<15.73,target:new W(4,1,14.32),lick(){return performance.now()-y<2100?!1:(y=performance.now(),!0)},update(e){let t=(e-y)/1e3,n=t<1.9?Math.sin(t*1.65)**2:0;_.rotation.x=.69+(.14+n*.41)*Math.sin(e*.013),g.forEach((t,r)=>t.rotation.z=(r?1:-1)*(.33+.17*Math.sin(e*.004+r)+n*.35)),p.rotation.x=-.054*Math.sin(e*.004)-n*.12,p.rotation.z=.14*Math.sin(e*.003)+n*.25,p.position.z=.53-.43*n,v.visible=n>.02,v.scale.z=.12+n*(.57+.32*Math.sin(t*19)),v.position.z=-.29-v.scale.z/2,v.rotation.x=.45*Math.sin(e*.017)}}}function Xp(e,t,n){let[r,i,a,o]=[[.35,9.2,-12,3],[6.9,8.35,-6.5,4.6],[3.75,9.6,-5.7,-6.6]][n-1],s=[`Арбалет`,`Пистолет для усыпления`,`Сигнальный фонарь`][n-1],c=new K,l=new K,u=new K,d=new K;e.add(c,u),c.add(l,d),c.position.set(r,0,i),u.position.set(a,.2,o),l.position.set(0,.63,-.35);let f=new fs({color:4350052}),p=new fs({color:2107689}),m=new fs({color:0xffbb48,emissive:0x9a420a}),h=new li({color:9764823});function g(e,t,n,r,i,a,o,s){let c=new q(new J(a,o,s),t);return e.add(c),c.position.set(n,r,i),c}g(c,f,0,.28,0,1.35,.56,.73),g(c,p,0,.57,0,1.3,.03,.69),g(l,f,0,.02,.35,1.4,.15,.78);for(let e of[-1,1])g(c,p,e*.53,.29,0,.105,.58,.77),g(l,m,e*.53,.025,.35,.1,.16,.79);g(l,m,0,-.055,.76,.14,.23,.06);let _=sp(c,`ЗАПЕРТО`,0,.28,.371,.76),v=sp(c,`ОТКРЫТО`,0,.28,.372,.76,`#94ffd7`);v.visible=!1,t.push(new Qn().setFromObject(c));let y=new q(new es(.098,.024,6,16),m);u.add(y),g(u,m,.19,0,0,.24,.048,.045),g(u,m,.285,-.058,0,.048,.094,.045),g(u,m,.209,-.045,0,.033,.068,.045),g(u,f,-.14,0,0,.13,.19,.04),d.visible=!1;function b(e,t,n,r,i){let a=new q(new Da(n,n,r,10),i);a.rotation.z=Math.PI/2,a.position.set(e,t,0),d.add(a)}if(n===1&&(d.name=`bowView`),n===1){let e=new fs({color:8864553}),t=new fs({color:0xe9b059});g(d,e,.02,0,0,.83,.105,.109),g(d,p,-.06,.052,0,.79,.035,.081),g(d,e,.34,-.063,0,.31,.132,.124).rotation.z=-.23;for(let e of[-1,1]){let n=new no(new W(-.25,0,0),new W(-.46,0,.28*e),new W(-.12,0,.48*e));d.add(new q(new ts(n,9,.036,6),f)),g(d,t,-.12,0,.48*e,.075,.075,.055);let r=new eo(new W(-.12,0,.48*e),new W(.13,.08,0));d.add(new q(new ts(r,1,.006,4),p))}b(-.146,.092,.012,.54,t),b(-.401,.092,.021,.071,f);let n=new q(new es(.067,.011,5,12),f);n.position.set(.12,-.05,0),d.add(n);for(let e of[-.28,-.11,.15,.23])g(d,t,e,0,0,.024,.135,.13)}else if(n===2){g(d,f,0,.09,0,.58,.15,.12),g(d,p,.18,-.07,0,.135,.27,.12).rotation.z=.2,b(-.321,.094,.049,.118,p),b(.006,.212,.04,.228,p),b(-.098,.212,.052,.04,f),g(d,m,.04,.16,0,.09,.067,.083);for(let e=0;e<4;e++)g(d,f,.17+e*.008,-.064-.032*e,0,.146,.011,.133);let e=new q(new es(.075,.012,5,14),p);e.position.set(.071,-.035,0),d.add(e),g(d,h,-.13,.09,0,.11,.155,.13)}else{g(d,p,0,0,0,.26,.45,.26),g(d,h,0,.045,0,.29,.26,.29),g(d,m,0,.26,0,.35,.09,.35);let e=new q(new es(.127,.017,6,16),f);e.position.set(0,.307,0),d.add(e);for(let e of[-1,1])for(let t of[-.136,.136])g(d,p,t,.046,e*.136,.027,.378,.027)}let x=new _c(0xffcc88,1.25,3);x.position.set(0,1.48,.46),c.add(x);let S,C=!1,w=!1;return{title:s,key:u,item:d,target:new W(r,.59,i),get found(){return C},get equipped(){return w},collect(){u.visible=!1,C=!0},label(){return C?S===void 0?`Открыть ящик ключом`:`Забрать · `+s:`Ящик закрыт · нужен ключ`},use(){return C?S===void 0?(S=performance.now(),d.visible=!0,_.visible=!1,v.visible=!0,`Открыто · `+s):(w=!0,d.visible=!1,s+` · снаряжено`):`На замке метка с латунным кольцом.`},update(e){if(S===void 0)return;let t=kt.smoothstep(e-S,0,650);l.rotation.x=-1.98*t,d.position.y=.4+.53*t,d.rotation.y=Math.sin(e*.001)*.32,d.rotation.x=n===1?.46:0}}}function Zp(e,t,n,r){let i=.5,a=.3,o=Math.floor((e.maxX-e.minX)/i)+1,s=Math.floor((e.maxZ-e.minZ)/i)+1;function c(n,r,i){return n<e.minX||n>e.maxX||i<e.minZ||i>e.maxZ?!1:!t.some(e=>{if(e.max.y<=r+.035||e.min.y>=r+1.8)return!1;let t=Math.max(e.min.x-n,n-e.max.x,0),o=Math.max(e.min.z-i,i-e.max.z,0);return t*t+o*o<a*a})}function l(e,t){let n=Math.max(1,Math.ceil(e.distanceTo(t)/.1)),i=e.y;for(let a=0;a<=n;a++){let o=a/n,s=e.x+(t.x-e.x)*o,l=e.z+(t.z-e.z)*o,u=e.y+(t.y-e.y)*o,d=r?r(s,l,i):u;if(d===void 0||Math.abs(d-u)>.11||!c(s,d,l))return!1;i=d}return!0}let u=[],d=Array.from({length:o*s},()=>[]);for(let t=0;t<d.length;t++){let a=e.minX+t%o*i,s=e.minZ+Math.floor(t/o)*i,l=new Set;if(r)for(let e=0;e<=3.21;e+=.2){let t=r(a,s,e);t!==void 0&&l.add(t)}else l.add(n.y);for(let e of l)c(a,e,s)&&(d[t].push(u.length),u.push(new W(a,e,s)))}let f=u.map(()=>[]);for(let e=0;e<d.length;e++)for(let t of[e%o<o-1?e+1:-1,e+o])if(d[t])for(let n of d[e])for(let e of d[t])Math.abs(u[n].y-u[e].y)>.26||!l(u[n],u[e])||(f[n].push(e),f[e].push(n));function p(e,t,n,r){let i=-1,a=n**2;for(let n of t){let t=u[n].distanceToSquared(e);t>=a||r&&!l(e,u[n])||(i=n,a=t)}return i}let m=p(n,u.keys(),1.1,!0),h=new Set;if(m>=0){let e=[m];h.add(m);for(let t=0;t<e.length;t++)for(let n of f[e[t]])h.has(n)||(h.add(n),e.push(n))}function g(e){let t=p(e,h,1.1,!0);return t>=0?u[t].clone():void 0}function _(e,t){if(l(e,t))return[t.clone()];let n=p(e,h,1.2,!0),r=p(t,h,1.2,!0),i=r>=0?r:p(t,h,2.1,!1);if(n<0||i<0)return[];let a=new Int32Array(u.length).fill(-1);a[n]=n;let o=[n];for(let e=0;e<o.length&&a[i]<0;e++)for(let t of f[o[e]])a[t]>=0||(a[t]=o[e],o.push(t));if(a[i]<0)return[];let s=[u[i]];for(let e=i;e!==n;)e=a[e],s.push(u[e]);s.reverse(),r>=0&&s.push(t);let c=[],d=e,m=0;for(;m<s.length;){let e=m;for(;e+1<s.length&&l(d,s[e+1]);)e++;d=s[e],c.push(d.clone()),m=e+1}return c}return{snap:g,route:_,clear:l,stats:{nodes:u.length,reachable:h.size,origin:m}}}var Qp=[`Блять, я вообще за хлебом вышел.`,`Ну всё, Никита, приехали.`,`А можно обратно в меню?`,`Я, конечно, спортсмен, но не настолько.`,`У меня стамина закончилась, а у этой твари подписка на бесконечность.`,`Да где этот ебаный ключ?`,`Тихо, тихо, тихо... Я мебель.`,`Я щас реально домой позвоню.`,`Ну нахуй этот сельский туризм.`,`Керил, если ты это устроил, я тебя запомнил.`,`А ведь мог сейчас дома лежать.`,`Чё я вообще в лесу забыл?`,`О, бесплатное. Забираем.`,`Сука, я сам себя испугался.`,`Да хорош уже за мной бегать, я занят.`,`Интересно, а тут Яндекс Такси работает?`,`Всё, после этого случая я устраиваюсь на работу.`,`Тимофен, какой нахуй зал, я и так набегался.`,`Ну давай, заводись, родная.`,`Если я отсюда выберусь, больше никогда не буду соглашаться на ваши идеи.`],$p=[`Рама`,`Двигатель`,`Колёса`,`Руль`,`Бак`,`Свеча зажигания`],em={bounds:{minX:-21.6,maxX:21.6,minZ:-15.8,maxZ:15.8},start:[-7,7.2],hunter:[16,-5],patrol:[[16,-5],[11,4.65],[2,9],[-6,10],[-13,1],[-10,-7],[-3.9,-5.2],[6,-6],[7,-11.3]],supplies:[[-4.5,2],[0,0],[3,6],[2,1],[-13,1],[-13,-5],[-3,9],[5,11],[10,5],[13,1],[12,-6],[7,-12.8],[-19,0],[-19,-8],[19,-3],[18,12],[-16,-13],[-8,14],[16,13],[0,14],[-12,13],[-20,12],[20,-12]],bike:[12.7,4.6],gate:[-22,-7.5],secret:{point:[-9.8,-7],title:`Записка из хлева`,text:Bp[0]},hiding:[{x:-1.5,z:-3.4,face:0,label:`деревянный ящик`,crate:!0},{x:-6.7,z:-5.15,face:Math.PI/2,label:`за столом доярки`},{x:-15.23,z:9.28,face:Math.PI,viewYaw:.48,label:`в шкафу мастерской`}],extras:[{id:`tractor`,itemName:`Канистра с соляркой`,item:[-4.2,-3.67,.022],deviceLabel:`Завести трактор`,device:[7,4.2],success:`Никита завёл трактор и уехал с фермы.`}]},tm=([e,t,n=0])=>new W(e,n,t),nm=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function rm(e){let{scene:t,camera:n,layout:r,level:i,rival:a,finish:o,playSound:s,feet:c,eye:l}=e,u=e.seed,d=()=>(u=u*16807%0x7fffffff)/0x7fffffff,f=new W,p=new W;function m(t,r,i){p.copy(t),p.y+=.8,e.sfx?.(Dn(p,l())?`footfall`:`muffled`,r,i.kind),f.copy(t).sub(n.position).applyQuaternion(n.quaternion.clone().invert()),e.footCaption(i.name,Math.abs(f.x)>Math.abs(f.z)?f.x>0?`справа`:`слева`:f.z>0?`сзади`:`впереди`)}let h=new K;t.add(h),h.visible=!1;let g=(e,t=0)=>new fs({color:e,emissive:t,roughness:.72}),_=g(5138021),v=g(2434853),y=g(7748908),b=g(6790799,2182980),x=g(0xcb9e57,4335873),S=g(0xd8cfae,7035698);function C(e,t,n,r,i,a){let o=new q(t,n);return o.position.set(r,i,a),e.add(o),o}let w=tm(r.bike),T=tm(r.gate),E=new K;E.position.copy(w),h.add(E),C(E,new J(2.6,.06,1.3),_,0,.04,0);let D=!1;if(i===1){for(let e of[-.72,.72])C(E,new es(.298,.022,6,24),_,e,.36,0),C(E,new J(.055,.65,.085),_,e,.38,0).rotation.z=e*.58;C(E,new J(1.05,.08,.09),_,0,.46,0)}let O=new K;E.add(O);function ee(e,t){switch(t){case 0:{let t=C(e,new Da(.05,.05,1.45,8),y,0,.66,0);t.rotation.z=Math.PI/2;for(let t of[-.42,.42])C(e,new J(.066,.36,.076),y,t,.73,0).rotation.z=t;for(let t of[-.48,-.38,-.28,-.18])C(e,new J(.018,.012,.31),_,t,.924,0);C(e,new J(.53,.12,.32),v,-.32,.86,0);break}case 1:C(e,new J(.37,.35,.34),_,-.04,.44,0),C(e,new Da(.13,.13,.06,12),v,-.04,.44,.173).rotation.x=Math.PI/2;for(let t=0;t<4;t++)C(e,new J(.4,.022,.38),_,-.04,.35+t*.065,0);break;case 2:for(let t of[-.68,.68]){for(let n=0;n<6;n++)C(e,new J(.012,.49,.012),_,t,.33,0).rotation.z=n*Math.PI/6;C(e,new es(.255,.072,8,20),v,t,.33,0),C(e,new Da(.076,.076,.12,8),_,t,.33,0).rotation.x=Math.PI/2}break;case 3:for(let t of[-.22,.22])C(e,new J(.083,.084,.12),v,.46,1.06,t);C(e,new Da(.036,.042,.64,8),_,.55,.76,0).rotation.z=.24,C(e,new Da(.033,.033,.49,8),v,.46,1.06,0).rotation.x=Math.PI/2;break;case 4:C(e,new Da(.06,.06,.052,10),_,.17,.968,0),C(e,new $o(.22,12,8),y,.17,.83,0).scale.set(1.4,.6,.8);break;case 5:for(let t=0;t<4;t++)C(e,new Da(.06,.06,.012,8),_,.14,.56+t*.03,.17);C(e,new Da(.042,.056,.17,8),b,.14,.61,.17)}}let k=``,A=0,j=0,M=!1;function N(e){k=e,A=performance.now(),qe(),Mn(c(),35,A),G(e===`rope`?`Сигнал принят. Катер идёт к причалу № 1.`:`Луч виден с моря. Беги к причалу № 1!`),Nt=A+4800}let te=t.getObjectByName(`platform-signal`),P=new K;P.position.copy(T),h.add(P),(Math.abs(T.x-r.bounds.minX)<.5||Math.abs(T.x-r.bounds.maxX)<.5)&&(P.rotation.y=Math.PI/2),P.visible=i===1||i===4;let ne=cp(P,i===1),re=Np(t,e.blockers,i===1?-8.96:i===4?-14:r.tide?-10.2:r.start[0]-1.45,i===1?1.63:i===4?11.8:r.tide?13.83:r.start[1]-1.65,i===1?0:i===4||r.tide?Math.PI:0),ie=i===1?jp(t):void 0,ae=!1,oe=-1/0,se=0,ce=0,F=[[-4.2,-5.85],[4.87,-10.12],[9.22,-10]].map(([e,t])=>new W(e,1.15,t)),le=3+e.seed%3,ue=new W(-8,1.42,3.83),de=new W(-12.13,1.12,12.5),fe=!1,pe=!1,me=0,he=0,ge=!1,_e=!1,ve=0,ye=i===2&&Math.random()<.2?performance.now()+4e4+Math.random()*24e4:1/0,be=new q(new es(.42,.033,6,36),new li({color:0xffd66b,transparent:!0,opacity:.85,depthTest:!1}));be.rotation.x=Math.PI/2,be.visible=!1,be.renderOrder=21,t.add(be);let xe=0;function I(e){be.position.copy(e),be.position.y+=.16,xe=performance.now()+7e3}let Se=i===1?Yp(t,e.blockers,e.occluders):void 0,Ce=i===1?wp(t):void 0,we=new Qn(new W(2.54,-.2,12.05),new W(5.46,2.05,14.33)),Te=()=>i===2&&we.containsPoint(c()),Ee=0,De=0,Oe=0;function ke(){if(i>2||V!==`playing`||ln||c().y<-.5)return;let e=performance.now();if(Te()){G(`В убежище тихо.`);return}if(e<Ee){G(`Шаги через `+Math.ceil((Ee-e)/1e3)+` с`);return}if(H===`chase`&&An(z.position.clone().setY(1.48))){G(`Сначала скройся из виду.`);return}let t=n.getWorldDirection(new W).setY(0).normalize();for(let n=8;n>=3;n--){let r=st.snap(c().addScaledVector(t,n));if(!(!r||bt&&!bt.snap(r))){H===`chase`&&(H=`lost`,Le=0),Mn(r,50,e),Ee=e+22e3,De=e,Oe=5,G(`Ложные шаги · `+n+` м`);return}}G(`Направь взгляд на свободный участок.`)}let Ae=i===2?Jp(t):void 0,je=!1,Me=0,L=0,Ne=new K;if(i===1){let e=new q(new J(1.16,.9,.13),_);e.position.set(-14.86,1.44,10.92),t.add(e),sp(t,`ТРАКТОР`,-14.86,1.72,11,1.04);let n=new li({color:0xffbb4e}),r=new q(new es(.105,.026,6,14),n);r.position.y=.12,Ne.add(r);let i=new q(new J(.045,.26,.055),n);i.position.y=-.09,Ne.add(i);let a=new q(new J(.14,.06,.05),n);a.position.set(.05,-.2,0),Ne.add(a),Ne.position.set(-14.86,1.34,11.06),t.add(Ne)}let Pe=!1,Fe=i===1?Xp(t,e.blockers,i):void 0,R=0,Ie=0,Le=0,Re=0,ze=!1,Be=0,Ve=0,He=0,Ue=0,We=0,Ge=0,Ke=1/0;function qe(){Ke=performance.now()+(e.nightmare?195e3:9e4)}let Je=i===2||Math.random()<.9?1:2,Ye=e=>e===1?`Дротик`:`Дротики`;i!==1&&(E.visible=!1);let Xe=new K;h.add(Xe),Xe.visible=i===1,Xe.position.copy(tm(r.start)).add(new W(1.3,0,-1.7)),C(Xe,new Da(.065,.14,.94,8),_,0,.47,0),C(Xe,new Da(.21,.21,.08,12),y,0,.96,0),C(Xe,new $o(.14,12,8),x,0,1.02,0);let Ze=0;function Qe(t){V=`won`,e.freeze(!0),e.sfx?.(`creak`);let n=performance.now();function r(){let a=Math.min(1,(performance.now()-n)/730);if(ne.rotation.y=(i===1?-1:1)*1.45*Math.sin(a*Math.PI/2),a<1)requestAnimationFrame(r);else if(i===1){let r=i=>{let a=kt.smoothstep(i-n,1050,1740);ne.rotation.y=-1.45*(1-a),a<1?requestAnimationFrame(r):(e.sfx?.(`click`),Nn(!0,t))};requestAnimationFrame(r)}else Nn(!0,t)}r()}let z=new K;h.add(z);let B=Hf(a.kind);z.add(B.group),z.visible=!1;let $e=new Vc,et=new W,tt=new W,nt=new W,rt=new W,it=new W,at=new W,ot=tm(r.start),st,V=`idle`,ct=0,lt=!1,H=`patrol`,ut=0,dt=0,ft=0,pt=0,mt=0,ht=0,gt=new W,_t=0,vt=0,yt=0,bt,xt=[];function St(){if(!xt.length){r.patrol.forEach((e,t)=>{(!bt||bt.snap(tm(e)))&&xt.push(t)});for(let e=xt.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[xt[e],xt[t]]=[xt[t],xt[e]]}}return xt.pop()??0}let Ct=new Set,wt=0;function Tt(t,n){Ct.has(t)||n<wt||n<Nt||!e.canSpeak()||(Ct.add(t),wt=n+38e3,G(`Никита · `+Qp[t],n),Nt=n+Math.max(3e3,Qp[t].length*60))}let Et=2,Dt=0,Ot=!1,At=!1,jt=[],Mt=``,Nt=0,Pt,Ft=0,It=0,Lt=i===1?$p:[],Rt=[void 0,void 0,void 0],zt=0,Bt=e=>e.startsWith(`part`),Vt=e=>Number(e.slice(4));function Ht(t){let n=Rt.indexOf(void 0);return n<0?!1:(qe(),Rt[n]=t,zt=n,e.voice?.hero(1),e.sfx?.(`pickup`),!0)}function Ut(e){let t=Rt.indexOf(e);t>=0&&(Rt[t]=void 0)}function Wt(e){return Rt.includes(e)}function Gt(){return Rt[zt]}let Kt=new Set,qt=[],Jt=[],Yt=[],Xt=0,Zt=[[1,-9,-2.22],[4,3.3,4.38],[6,11,6.18]],Qt=[1,4,6];if(i===4)for(let e=2;e>0;e--){let t=Math.floor(d()*(e+1));[Qt[e],Qt[t]]=[Qt[t],Qt[e]]}let $t=0,en=()=>Qt.slice($t).map(e=>`0`+e).join(` → `);function tn(){e.kit13.rewind(),e.voice?.hero(20),$t=0,e.placePlayer(0,10,0,0),e.sfx?.(`receipt`),G((e.lastDeath?`Прошлая смерть · `+new Date(e.lastDeath).toLocaleTimeString(`ru-RU`):`03:00`)+` · Пробей чек по рядам `+en())}let nn,rn,an=!1,on=0,sn=new W,cn,ln,un,dn=0,fn,pn=0,mn=!1,hn=!1,gn=``,_n=-1,vn=0,yn,bn,xn=0,Sn;function G(e,t=performance.now()){Mt=e,Nt=t+(e.length>55?6e3:2100)}function Cn(){yn&&=(yn.light.intensity=yn.intensity,void 0),bn&&(bn.traverse(e=>{e instanceof q&&e.geometry.dispose()}),Sn?.dispose(),t.remove(bn),bn=void 0,Sn=void 0)}function wn(i){if(ln||mn||H===`chase`||H===`checking`||H===`stunned`)return;let a=Math.random();if(a<.1){s(855,.5),G(`Издалека донёсся звон.`,i);return}if(a<.16){e.scare?.(),e.sfx?.(`light_pop`);return}if(a<.3){e.sfx?.(`distant_step`);return}if(a<.55){e.sfx?.(`creak`);return}if(a<.78){if(yn)return;let n=[];t.traverse(e=>{e instanceof _c&&e.visible&&e.intensity>1.2&&n.push(e)});let r=n.filter(e=>e.position.distanceTo(c())<24),a=r.length?r:n;if(!a.length){e.sfx?.(`distant_step`);return}let o=a[Math.floor(Math.random()*a.length)];yn={light:o,intensity:o.intensity,until:i+2400+Math.random()*2600},o.intensity=0,e.sfx?.(`light_pop`);return}if(bn)return;let o=c();n.getWorldDirection(tt);let u=r.patrol.filter(e=>{let t=tm(e),n=nm(o,t),r=t.clone().sub(o).normalize().dot(tt);return r>.44&&r<.88&&n>5&&n<15&&Math.abs(t.y-o.y)<1.6&&Dn(l(),t.setY(t.y+1.5))});if(!u.length){e.sfx?.(`distant_step`);return}let d=tm(u[Math.floor(Math.random()*u.length)]),f=new K,p=new li({color:395271,transparent:!0,opacity:.8,depthWrite:!1});Sn=p;let m=new q(new Ta(.24,.82,4,8),p);m.position.y=.95,f.add(m);let h=new q(new $o(.17,8,6),p);h.position.y=1.63,f.add(h),f.position.copy(d),f.rotation.y=Math.atan2(o.x-d.x,o.z-d.z),t.add(f),bn=f,xn=i+1600}let Tn=new W,En=new W(0,1,0);function Dn(t,n){et.subVectors(n,t);let i=et.length();if(i<.1)return!0;if($e.set(t,et.multiplyScalar(1/i)),$e.far=i-.08,r.trunks)for(let e of r.trunks){let n=$e.ray.intersectBox(e,Tn);if(n&&n.distanceToSquared(t)<$e.far*$e.far)return!1}return $e.intersectObjects(e.occluders,!1).length===0}let On=new W,kn=new W;function An(e){let t=c();if(Te()||Se?.inside(t))return!1;if(r.relay){et.copy(t).addScaledVector(En,1.22).sub(e);let n=et.length();$e.ray.set(e,et.normalize());for(let t of r.relay.screens)if($e.ray.intersectBox(t,Tn)&&Tn.distanceToSquared(e)<n*n)return!1}let n=l().y-t.y<1.24?1.19:1.62,i=On.set(e.z-t.z,0,t.x-e.x).normalize(),a=kn,o=0;for(let r of[.08,.32,.55,.77,.94])for(let s=-2;s<=2;s++)if(a.copy(t).addScaledVector(i,s*(r>.9?.061:.106)),a.y+=n*r,!Dn(e,a)&&++o>=5)return!1;return!0}function jn(e,t,r=.65){let i=l();rt.subVectors(e,i);let a=rt.length();return a>t||a<.05?!1:(n.getWorldDirection(tt),tt.dot(rt)>0&&rt.clone().cross(tt).length()<r&&Dn(i,e))}function Mn(t,n,r){if(Pe||Te()||c().y<-2)return;if(V===`playing`)for(let e of er)e.chasing||e.stun>r||nm(e.rig.group.position,t)>n||(e.until=r+4200,e.target.copy(t),e.next=0);if(V!==`playing`||H===`chase`||H===`stunned`||nm(z.position,t)>n+i||bt&&!bt.snap(t))return;let o=t.clone();o.x+=Math.random()*1.6-.8,o.z+=Math.random()*1.6-.8;let s=st.snap(o)??st.snap(t);s&&(at.copy(s),H=`noise`,pt=r+9e3,mt=0,e.voice?.say(`noise`),e.sfx?.(`hunter_alert`,nm(z.position,c()),a.kind))}function Nn(t,n){e.sfx?.(`chase_stop`),Cn(),V=t?`won`:`lost`,o(t,n)}function Pn(t=a,n=z,r=``){mn||(mn=!0,ve=performance.now(),gn=r||`Никита пойман. Искатель — `+t.name+`.`,n.visible=!0,Cn(),e.freeze(!0),e.sfx?.(`chase_stop`),!r&&t.kind===`busya`?e.voice?.say(`win`,t.name):e.custom?.(`loss`)||(s(92,1.2),s(47,2.2),e.sfx?.(`stinger`)))}function Fn(t){let n=e.fuelModel?.();n?t.add(n):(C(t,new J(.28,.36,.18),y,0,0,0),C(t,new J(.1,.05,.05),_,0,.21,0),C(t,new Da(.028,.028,.14,8),_,.13,.18,0))}let In=g(5783596),Ln=new Map;function Rn(e,t){Vn(e,t),Ln.set(e,{y:e.position.y,start:performance.now()}),e.position.y+=.86}let zn=new Vc,Bn=new W(0,-1,0);function Vn(e,n){zn.set(n.clone().addScaledVector(Bn,-.24),Bn),zn.far=.5;let r=zn.intersectObjects(t.children.filter(e=>e!==h&&e instanceof q&&!(e instanceof Ki)),!1)[0];e.position.copy(n),e.position.y=r?.point.y??n.y,e.updateMatrixWorld(!0)}function Hn(e,t,n,r=!1){let i=e.position.clone(),a=new K;a.add(...e.children.slice()),r&&(a.rotation.x=Math.PI/2);let o=new Qn().setFromObject(a,!0),s=o.getSize(new W),c=Math.min(1,n/Math.max(s.x,s.y,s.z));a.scale.setScalar(c);let l=o.getCenter(new W);a.position.set(-l.x,-o.min.y,-l.z).multiplyScalar(c),a.position.y+=.028,e.name=`pickup:`+t,e.add(a);let u=Math.max(.31,s.x*c+.1),d=Math.max(.22,s.z*c+.08);if(e.userData.loose)a.position.y-=.027;else{C(e,new J(u,.028,d),In,0,.014,0);for(let t of[-1,1])C(e,new J(.012,.002,d),x,t*(u/2-.025),.029,0)}e.userData.center=.028+s.y*c/2,h.add(e),Vn(e,i)}let Un=new W;function Wn(e){return Un.copy(e.position),Un.y+=e.userData.center,jn(Un,2.85,.42)}let Gn=!1;function Kn(t=!1){if(Gn=t,Gn&&(Pe=!0),V!==`idle`)return;if(st=Zp(r.bounds,i===2?e.blockers.concat(we):e.blockers,ot,e.surfaceAt),i===1){let t=[[-4.2,-5.8,8.2,6],[-9,3,4.6,4.2],[17.5,5.5,6.4,4.8],[-16.8,8.4,5.4,4.6],[4,14,4,3.6]].map(([e,t,n,r])=>new Qn(new W(e-n/2,0,t-r/2),new W(e+n/2,4,t+r/2)));bt=Zp(r.bounds,e.blockers.concat(t),ot)}let n=r.supplies.map(tm).filter(e=>{let t=st.snap(e);return t&&nm(e,t)<.8});if(n.length<Lt.length+1)throw Error(`Недостаточно доступных мест для игровых предметов.`);let a=st.snap(tm(r.hunter));if(!a)throw Error(`На карте нет доступной точки старта Hunter.`);z.position.copy(a);for(let t=0;i!==3&&t<=Lt.length;t++){let r=t+Math.floor(d()*(n.length-t));if(t===Lt.length){let a=e.fixed?null:sessionStorage.getItem(`lastDart`+i),o=n.slice(t).filter(e=>e.x+`,`+e.z!==a&&qt.every(t=>nm(e,t.object.position)>.7)),s=o[Math.floor(d()*o.length)]??n[r];n[r]=s,e.fixed||sessionStorage.setItem(`lastDart`+i,s.x+`,`+s.z)}let a=n[r];n[r]=n[t];let o=new K;if(o.position.copy(a),t<Lt.length){let e=new K;e.scale.setScalar(.78),ee(e,t),(t===0||t===2||t===3)&&(e.rotation.x=Math.PI/2),o.add(e)}else{o.userData.loose=!0,o.rotation.y=.83,C(o,new Da(.012,.012,.34,6),_,0,0,0).rotation.x=Math.PI/2,C(o,new Oa(.03,.09,6),x,0,0,.2).rotation.x=Math.PI/2;for(let e of[-1,1])C(o,new J(.005,.07,.09),b,0,e*.03,-.15)}Hn(o,Lt[t]??Ye(Je),o.userData.loose?.49:t===2?.48:.355),i===1&&t===0&&o.position.set(-6.07,.846,12.41),i===1&&t===1&&o.position.set(19.45,1.37,8.52),i===1&&t===3&&o.position.set(7.5,1.2,-4.41),qt.push({object:o,index:t})}let o=qt.map(e=>e.object.position);function s(t){let n=[];for(let e=0;e<32;e++){let r=e*2.4,i=.45+e%8*.22,a=st?.snap(new W(t.x+i*Math.sin(r),t.y,t.z+i*Math.cos(r)));a&&Math.abs(a.y-t.y)<.45&&nm(a,t)<2.2&&nm(a,t)>.34&&!o.some(e=>nm(a,e)<.75)&&n.push(a)}if(e.nightmare&&n.length){let e=tm(r.start);n.sort((t,n)=>nm(n,e)-nm(t,e)),n.length=Math.ceil(n.length/4)}let i=n[Math.floor(d()*n.length)]??t;return o.push(i),i}for(let e of r.extras??[]){let t=new K;if(t.position.copy(r.tide?tm(e.item):s(tm(e.item))),e.id===`rope`){let e=new K;for(let t=0;t<3;t++){let n=C(e,new es(.17-t*.02,.022,6,16),y,0,0,0);n.rotation.x=Math.PI/2,n.rotation.z=t*.4}t.add(e)}else e.id===`tractor`?Fn(t):(C(t,new es(.06,.018,6,12),x,0,.1,0),C(t,new J(.02,.18,.02),x,0,-.02,0),C(t,new J(.05,.02,.02),x,.03,-.1,0),C(t,new J(.05,.02,.02),x,-.03,-.12,0));Hn(t,e.itemName,.32,e.id===`garage`),(r.tide||i===3)&&t.position.copy(tm(e.item)),Jt.push({def:e,object:t,taken:!1})}for(let e of r.quest??[]){let t=new K;if(t.position.copy(r.tide?tm(e.item):s(tm(e.item))),e.id===`fuel`)Fn(t);else if(e.id===`battery`){C(t,new J(.34,.24,.22),v,0,0,0),C(t,new J(.3,.03,.18),b,0,.12,0);for(let e of[-.1,.1])C(t,new Da(.022,.022,.07,8),x,e,.17,0)}else C(t,new es(.07,.022,6,12),x,0,.1,0),C(t,new J(.025,.24,.025),x,0,-.04,0),C(t,new J(.1,.025,.025),x,.05,-.15,0),C(t,new J(.05,.025,.025),x,-.04,-.17,0);Hn(t,e.itemName,.31,e.id===`winch`||e.id===`bikekey`),(r.tide||i===3)&&t.position.copy(tm(e.item)),Yt.push({def:e,object:t,taken:!1})}if(r.keySpots?.length){let e=r.keySpots[Math.floor(d()*r.keySpots.length)],t=new K;t.position.copy(s(tm(e))),C(t,new es(.075,.02,6,14),x,0,.09,0),C(t,new J(.026,.26,.026),x,0,-.05,0),C(t,new J(.11,.026,.026),x,.05,-.16,0),C(t,new J(.06,.026,.026),x,-.03,-.18,0),Hn(t,`Ключ`,.23,!0),nn=t}let l=r.secret?s(tm(r.secret.point)):null;if(l&&e.note&&!e.note.found){let e=new K;e.position.copy(l),C(e,new J(.24,.012,.32),S,0,0,0);for(let t of[-.09,-.02,.05])C(e,new J(.16,.004,.012),x,0,.008,t);Hn(e,`Записка`,.27),rn=e}Fe&&Fe.key.position.copy(s(Fe.key.position)).setY(.2),it.copy(c()),h.visible=!0,ut=performance.now()+(i===1?29200:i===3&&!e.nightmare?45e3:2e4),V=`preparing`,Gn&&ir(performance.now())}function qn(t){e.sfx?.(`hide`),e.voice?.hero(0),cn=c().clone(),ln=t,fn=void 0,dn=0;let n=performance.now(),i=new W(t.x,t.y??0,t.z),o=nt.copy(z.position);o.y+=a.height*.78;let l=(cn.x-z.position.x)*Math.sin(z.rotation.y)+(cn.z-z.position.z)*Math.cos(z.rotation.y),u=V===`playing`&&(H===`chase`||mf(a,nm(z.position,cn),l)&&An(o));if(t.crate){Le=0,H=`patrol`,jt=[],mt=0,at.copy(tm(r.patrol[yt]));for(let e of er)e.chasing=!1,e.until=0,e.next=0}an=u&&!t.crate,u&&!t.crate&&(at.copy(i),H=`noise`,pt=n+9e3,mt=0),e.freeze(!0),s(300,.1),t.crate&&e.crateLid?(un={start:performance.now(),mode:`enter`,spot:t,moved:!1},e.sfx?.(`crate_open`),G(`Вы открываете крышку ящика…`)):(e.placePlayer(t.x,t.z,t.y,t.viewYaw??Math.PI+(t.face??0)),G(`Вы спрятались. Действие — выйти.`))}function Jn(t){if(t.crate&&e.crateLid){un={start:performance.now(),mode:`exit`,spot:t,moved:!1},e.sfx?.(`crate_open`);return}ln=void 0,an=!1,e.freeze(!1);let n=t.face??0;cn?e.placePlayer(cn.x,cn.z,cn.y):e.placePlayer(t.x+Math.sin(n)*.95,t.z+Math.cos(n)*.95,t.y),cn=void 0,G(`Вы вышли из укрытия.`)}function Yn(e){if(Pt){let t=Math.min(1,(e-Pt.time)/390);Pt.object.scale.setScalar(Math.max(.01,t)),t>=1&&(Pt=void 0)}}function Xn(){if(j||mn||V!==`preparing`&&V!==`playing`)return;if(Ae&&Te()){let t=Ae.action(jn,t=>{e.clue?.(8),G(t),Nt=performance.now()+Math.max(3e3,t.length*64)});if(t)return t}if(!ln){let t=e.kit13.action(c(),jn,e.placePlayer,G);if(t)return t}if(r.relay&&!ln){let t=r.relay.action(jn,c(),G,t=>{t.startsWith(`code`)?e.custom?.(t):e.sfx?.(t)});if(t)return t}if(Ce&&!ln){let t=c(),n=t.y<-2;if(t.y>6)return{label:`Спуститься по лестнице`,act(){_e=!1,e.placePlayer(16.5,-7.4,0,Math.PI)}};if(Math.hypot(t.x-16.5,t.z+8)<2.1)return{label:`Подняться на водонапорку`,act(){_e=!0,e.placePlayer(16.5,-9.3,7.55,0)}};for(let[r,[i,a]]of Cp.entries())if(!(Math.hypot(t.x-i,t.z-a)>(n?1.86:1.55))&&(n||jn(new W(i,.13,a),2.6,.5)))return{label:n?`Подняться · `+(r?`мастерская`:`Сенька Бабкаёб`):`Спуститься в прокоп`,act(){e.placePlayer(i,a,n?0:-4,n?r?0:Math.PI:r?Math.PI:Math.PI/2),e.sfx?.(`tunnel`),qe()}};if(n)return}if(ln)return{label:un?`…`:`Выйти из укрытия`,act(){un||Jn(ln)}};for(let e of r.hiding??[]){let t=c();if(Math.abs(t.y-(e.y??0))>.38||Math.hypot(t.x-e.x,t.z-e.z)>1.5)continue;n.getWorldDirection(tt);let r=new W(e.x-t.x,0,e.z-t.z).normalize();if(!(tt.x*r.x+tt.z*r.z<.15))return{label:`Спрятаться · `+e.label,act(){qn(e)}}}if(ie){let t=performance.now();if(ie.bottle.visible&&jn(ie.target,2.4,.4))return{label:`Взять водку`,act(){ie.bottle.visible=!1,ae=!0,e.voice?.hero(1),G(`Нажми действие ещё раз, чтобы выпить`)}};if(ae)return{label:`Выпить · Q вернуть на стол`,act(){ae=!1,oe=performance.now(),e.sfx?.(`drink`),G(`Найди корову в хлеву`)}};if(F.some(e=>nm(c(),e)<2.9&&jn(e,3.2,1.5)))return t>ce&&(se=0),{label:`Доить корову · `+se+`/5 · 6 секунд`,act(){se||(ce=performance.now()+6e3),se||e.custom?.(`milk`),++se===5&&(G(t-oe<21e3?`Молоко помогло. В голове прояснилось.`:`Подоил корову. Выпил свежее молоко.`),oe=-1/0,se=0)}}}if(i===1&&jn(new W(18.78,.13,4.31),2.65,.42))return{label:`Позвать крысу`,act(){performance.now()<Ie||(t.userData.ratAt=performance.now(),Ie=performance.now()+8120,e.clue?.(7),e.custom?.(`rat`),G(`Крыса: За крышку чё дашь? На ней написано «Возврат».`))}};if(Se&&Se.inside(c())&&jn(Se.target,2.1,.82))return{label:`Погладить козу`,act(){let t=performance.now();if(t<Be||!Se.lick())return;e.clue?.(6);let n=R++%3;Be=t+[2700,3100,3900][n],e.custom?.([`goat`,`goatOld`,`coinGoat`][n]),G([`Сенька жуёт чек. «За тару тоже бабки дают!»`,`Э, сука, чё делаешь?`,`Монету закинь, да!`][n]),Mn(Se.target,13,t)}};if(Fe&&!Fe.found&&jn(Fe.key.position,2.55,.47))return{label:`Взять ключ с меткой`,act(){V===`playing`?(Fe.collect(),e.voice?.hero(1),qe(),e.sfx?.(`pickup`),G(`Ключ на связке · подойдёт к ящику с полосами.`)):G(`Охота ещё не началась.`)}};if(Fe&&!Fe.equipped&&jn(Fe.target,2.6,.72))return{label:Fe.label(),act(){V===`playing`?(Fe.found?(qe(),e.sfx?.(`crate_open`)):e.sfx?.(`click`),G(Fe.use()),Fe.equipped&&e.voice?.hero(1)):G(`Во время осмотра ящик заперт`)}};if(re.available()&&jn(re.target,2.65,.58))return{label:`Открыть сундук`,act(){let t=re.open();t!==void 0&&(e.sfx?.(`crate_open`),t&&(Ve++,e.voice?.hero(1),e.collect(),s(988,.45)),qe(),G(t?Gn?`Тренировка · жетон не начисляется`:`Никита · `+Qp[12]+` Жетон добавлен в коллекцию`:`Внутри только пыль…`),Mn(re.target,10,performance.now()))}};if(r.tide){if(j)return;if(jn(new W(0,.94,-14.89),3,1.44)){let t=k&&performance.now()-A>=6e3;return{label:t?`Сесть на катер и отплыть`:k?`Катер подходит…`:`Осмотреть причал`,act(){t?(j=performance.now(),e.freeze(!0),e.sfx?.(`chase_stop`),e.sfx?.(`engine`),G(k===`rope`?`Лоцман услышал колокол. Отходим!`:`Лоцман заметил маяк. Отходим!`)):G(k?`Дождись швартовки.`:`Подай сигнал светом маяка или звоном колокола.`)}}}if(jn(de,2.4,.43))return{label:`Вкл. / выкл. радио`,act(){e.custom?.(`radio`),e.clue?.(3),G(`Береговая: Рация кордона замкнула на кассу 03. Снимите трубку!`)}};if(k)return;if(!fe&&jn(ue,2.6,.65))return{label:`Отключить зарядку`,act(){fe=!0,e.sfx?.(`light_pop`),G(`Зарядка отключена. Забери аккумулятор из ящика в лодочной.`)}};if(jn(new W(-19,1.17,3.48),3,1))return{label:`Прочесть журнал сигналов`,act(){pe=!0,G(`Сигнал вызова · `+le+` удара подряд.`),qe()}};if(!Wt(`extra_rope`)&&jn(new W(12,1.46,-4.67),2.85,.94))return{label:`Осмотреть колокол`,act(){G(`Оборван фал. Запасной канат хранили в лодочной.`)}}}if(i===4&&jn(new W(0,2.55,-12.35),3.7,.42))return{label:`Проверить табло`,act(){e.sfx?.(`receipt`),G(`Смена 03:00. Ключ за шестым рядом, батарея за первым.`)}};if(i===1&&jn(Xe.position.clone().setY(1.06),2.6,.32))return{label:`Позвонить · отвлечь искателя`,act(){performance.now()<Ze||(Ze=performance.now()+6500,s(855,.7),Mn(Xe.position,38,performance.now()),G(r.hint??`Ключ у Буси. Остановите её дротиком или соберите «Альфу».`))}};let o=V===`playing`;for(let e of Yt)if(!e.taken&&e.object.visible&&Wn(e.object))return r.tide&&!fe?{label:`Аккумулятор подключён`,act(){I(ue),G(`Сначала отключи зарядку в будке «Электрик».`)}}:{label:`Подобрать · `+e.def.itemName,act(){o?Ht(`quest_`+e.def.id)?(e.taken=!0,e.object.visible=!1,s(460,.12),Mn(c(),5,performance.now()),G(e.def.itemName+` в слоте `+(Rt.indexOf(`quest_`+e.def.id)+1)+`.`)):G(`Все три слота заняты. Освободите место (Q).`):G(`Охота ещё не началась.`)}};if(i===4&&Xt===1&&$t<3){for(let[t,n,r]of Zt)if(jn(new W(n,1.36,r),2.6,.6))return{label:`Пробить чек · 0`+t,act(){t===Qt[$t]?($t++,qe(),e.sfx?.(`receipt`),G($t===3?`Петля разорвана. С ключом к выходу!`:`Далее · `+en())):tn()}};return jn(T.clone().setY(1),2.6,.8)?{label:`Сверить чек`,act(){G(`Остались ряды `+en())}}:void 0}let l=r.quest?.[Xt];if(l&&(nt.copy(tm(l.device)).y+=.95,jn(nt,2.6,.9)))return Wt(`quest_`+l.id)?{label:l.deviceLabel,act(){if(!o){G(`Охота ещё не началась.`);return}if(Ut(`quest_`+l.id),qe(),Xt++,i===4&&Xt===1){tn();return}te&&l.id===`battery`&&(te.visible=!0,e.sfx?.(`rail`)),e.sfx?.(l.id===`train`?`rail`:i===4?`receipt`:`install`);let t=r.quest?.[Xt];t?G(l.success+` `+t.hint):r.tide?N(l.id):i===4?Qe(l.success):Nn(!0,l.success)}}:{label:`Осмотреть · `+l.itemName,act(){r.tide&&!fe?(I(ue),G(`Отключи зарядку у электрика.`)):(I(Yt[Xt].object.position),G(`Нужен предмет · `+l.itemName))}};for(let e of Jt)if(!e.taken&&e.object.visible&&Wn(e.object))return{label:`Подобрать · `+e.def.itemName,act(){o?Ht(`extra_`+e.def.id)?(e.taken=!0,e.object.visible=!1,s(460,.12),Mn(c(),5,performance.now()),G(e.def.itemName+` в слоте `+(Rt.indexOf(`extra_`+e.def.id)+1)+`.`)):G(`Все три слота заняты. Освободите место (Q).`):G(`Охота ещё не началась.`)}};if(i===1&&jn(Ne.position,2.6,.57)&&Me<2)return{label:Me?`Взять ключ зажигания`:`Осмотреть щиток трактора`,act(){Me?(Ne.visible=!1,Me=2,qe(),s(510,.22),G(`Ключ зажигания у тебя. Вернись к трактору.`)):G(`Сначала заправь трактор соляркой.`)}};if(i===1&&Me&&jn(new W(7,.95,4.2),2.6,.9))return Me===1?{label:`Найти ключ зажигания`,act(){I(Ne.position),G(`У южной двери мастерской, на щитке снаружи.`)}}:Me===2?{label:`Запустить двигатель`,act(){Me=3,L=performance.now()+12e3,qe(),e.sfx?.(`engine`),Mn(c(),42,performance.now()),G(`Никита · `+Qp[18]+` Двигатель шумит. Продержись 12 секунд и вернись за руль.`)}}:performance.now()<L?{label:`Прогрев · `+Math.ceil((L-performance.now())/1e3)+` с`,act(){G(`Пока двигатель греется, отойди от трактора.`)}}:{label:`Уехать на тракторе`,act(){e.sfx?.(`engine`),Nn(!0,`Никита выбрался с фермы на тракторе.`)}};for(let t of Jt)if(t.taken&&Wt(`extra_`+t.def.id)&&(nt.copy(tm(t.def.device)).y+=.95,jn(nt,2.6,.9)))return t.def.id===`tractor`?{label:`Заправить трактор`,act(){o?(Ut(`extra_tractor`),Me=1,qe(),I(Ne.position),G(`Теперь нужен ключ зажигания. Щиток снаружи у южной двери мастерской.`)):G(`Дождись начала охоты.`)}}:r.tide&&t.def.id===`rope`&&!pe?{label:`Проверить фал`,act(){I(new W(-19,1.17,3.48)),G(`Прочти журнал на контейнере 03.`)}}:r.tide&&!ze?{label:`Закрепить фал`,act(){ze=!0,he=performance.now(),Mn(c(),18,he),G(`Фал закреплён. Сделай `+le+` удара с интервалом в секунду.`)}}:{label:r.tide?`Ударить в колокол · `+me+`/`+le:t.def.deviceLabel,act(){if(r.tide){let e=performance.now();if(e-he<380)return;if(e-he>2600&&(me=0),he=e,s(382,.78),Mn(c(),40,e),++me<le){G(`Звон · `+me+`/`+le);return}}e.sfx?.(t.def.id===`service`?`tunnel`:t.def.id===`tractor`?`engine`:t.def.id===`garage`?`car_start`:`crate_open`),r.tide?(Ut(`extra_`+t.def.id),N(t.def.id)):t.def.id===`service`?Qe(t.def.success):Nn(!0,t.def.success)}};for(let{object:e,index:t}of qt){if(!e.visible||!Wn(e))continue;let n=t===Lt.length;return{label:`Подобрать · `+(n?Ye(Je):Lt[t]),act(){if(!o){G(`Охота ещё не началась.`);return}if(n&&Wt(`darts`)){G(`Дротики уже в слоте.`);return}let r=n?`darts`:`part`+t;Ht(r)?(e.visible=!1,n&&(Dt=Je),s(440,.11),Mn(c(),5,performance.now()),G(n?`Зарядов для атаки: `+Dt:Lt[t]+` в слоте `+(Rt.indexOf(r)+1))):G(`Все три слота заняты. Освободите место (Q).`)}}}if(rn?.visible&&r.secret&&e.note&&Wn(rn))return{label:`Прочитать · `+r.secret.title,act(){rn&&r.secret&&e.note&&(rn.visible=!1,qe(),e.voice?.hero(16+i),e.note.collect(),e.note.open(r.secret.title,r.secret.text),s(520,.1),G(`Записка добавлена в дневник.`))}};if(nn?.visible&&Wn(nn))return{label:`Подобрать · ключ от главной двери`,act(){o?Ht(`key`)?(Ot=!0,nn.visible=!1,s(590,.16),G(`Ключ от главной двери у вас. Возвращайтесь на первый этаж.`)):G(`Все три слота заняты. Освободите место (Q).`):G(`Охота ещё не началась.`)}};if(r.quest)return i===4&&jn(T.clone().setY(1),2.6,.8)?{label:`Проверить замок`,act(){e.sfx?.(`click`),G(l?.hint??`Дверь открыта.`)}}:void 0;if(nt.copy(z.position).y+=a.height*.55,o&&!r.keySpots&&jn(nt,2.2)&&H===`stunned`&&!Ot)return{label:`Забрать ключ`,act(){Ht(`key`)?(Ot=!0,s(590,.16),G(`Ключ у вас. Найдите запертый выход.`)):G(`Все три слота заняты. Освободите место (Q).`)}};if(nt.copy(T).y+=.95,jn(nt,2.55,.85))return Gn&&i===1&&!Ot?{label:`Взять учебный ключ`,act(){Ot=!0,G(`Учебный ключ получен. Открой замок.`)}}:i===1&&Ot&&!Re?{label:`Открыть замок калитки`,act(){Re=performance.now()+4e3,Mn(T,24,performance.now()),G(`Замок заедает. Через 4 секунды подними засов.`)}}:i===1&&Ot&&performance.now()<Re?{label:`Замок заедает…`,act(){G(`Дождись щелчка замка.`)}}:{label:Ot?`Открыть выход`:`Выход заперт`,act(){o?Ot?(s(320,.2),Qe(i===1?`Вы покинули ферму через калитку.`:`Вы открыли дверь и покинули территорию.`)):G(r.keySpots?`Дверь заперта. Ключ на верхней галерее.`:`Ключ у искателя. Остановите его игровым дротиком.`):G(`Охота ещё не началась.`)}};if(i!==1||(nt.copy(w).y+=.58,!jn(nt,2.85,1)))return;if(Yn(performance.now()),Pt)return{label:`Установка…`,act(){G(`Дождитесь окончания установки.`)}};let u=(Gt()&&Bt(Gt())&&!Kt.has(Vt(Gt()))?Vt(Gt()):void 0)??Rt.map(e=>e&&Bt(e)?Vt(e):void 0).find(e=>e!==void 0&&!Kt.has(e));return u===void 0?Kt.size<Lt.length?{label:`Сборка «Альфы»`,act(){G(o?`Принесите оставшиеся детали.`:`Собирать «Альфу» можно только после начала охоты.`)}}:At?{label:`Уехать на «Альфе»`,act(){o?performance.now()<ft||(s(132,.5),e.sfx?.(`escape`),Nn(!0,`Вы собрали «Альфу» и уехали.`)):G(`Охота ещё не началась.`)}}:{label:`Запустить двигатель`,act(){if(!o){G(`Охота ещё не началась.`);return}if(Pt)return;At=!0;let t=performance.now();ft=t+650,Mn(w,32,t),s(82,.9),e.sfx?.(`engine`),G(`Двигатель работает. Взаимодействуйте снова, чтобы уехать.`)}}:{label:`Установить · `+Lt[u],act(){if(!o){G(`Собирать «Альфу» можно только после начала охоты.`);return}if(Pt)return;let t=new K;t.scale.setScalar(.01),O.add(t),ee(t,u),qe(),Kt.add(u),Ut(`part`+u);let n=performance.now();Pt={object:t,time:n},Mn(w,10,n),s(175,.16),e.sfx?.(`install`)}}}function Zn(){n.updateMatrixWorld();let t=new Vc;t.setFromCamera(new U,n),t.far=11;let r=t.intersectObjects([z,...er.map(e=>e.rig.group),...e.occluders],!0)[0]?.object??null;for(;r;){if(r===z||er.some(e=>e.rig.group===r))return r;r=r.parent}return null}function $n(){if(j||V!==`playing`||ln||mn||Pe||c().y<-2)return;if(Dt===0||!Wt(`darts`)){G(`Нет зарядов.`);return}let t=performance.now();if(Fe&&!Fe.equipped){G(`Нужно снаряжение из запертого ящика.`);return}let n=Zn();if(!n)G(`Наведи центр прицела на искателя.`);else{Dt--,Dt===0&&Ut(`darts`),s(520,.09);for(let r of er)if(n===r.rig.group){r.stun=t+1e4,r.chasing=!1,e.voice?.say(`stunned`,r.spec.name);return}nt.copy(z.position).y+=a.height*.6,n===z?(H=`stunned`,dt=t+1e4,jt=[],e.voice?.say(`stunned`),e.sfx?.(`stunned`,nm(z.position,c()),a.kind),G(i===1?`Искатель остановлен. Подойдите и заберите ключ.`:`Искатель остановлен.`,t)):(Mn(c(),9,t),G(`Промах.`,t))}}let er=(e.trio?ff.slice(1,2):[]).map((e,t)=>{let n=Hf(e.kind);return h.add(n.group),n.group.visible=!1,n.group.position.copy(tm(r.patrol[t?5:2])),{rig:n,spec:e,index:t?6:3,route:[],next:0,travel:0,chasing:!1,memory:0,stun:0,target:new W,until:0}});function tr(t,n){for(let i of er){let a=i.rig.group,o=a.position;if(i.rig.group.userData.stunned=n<i.stun,n<i.stun){i.rig.pose(n*.001,i.travel,!1,!1,!1);continue}let l=nm(o,c()),u=(c().x-o.x)*Math.sin(a.rotation.y)+(c().z-o.z)*Math.cos(a.rotation.y),d=!ln&&mf(i.spec,l,u,i.chasing)&&An(o.clone().setY(1.55));d&&(i.memory=n+3e3);let f=d||!ln&&i.chasing&&n<i.memory;if(f!==i.chasing&&(d&&Math.random()<.8&&e.custom?.(`chase`),e.voice?.say(d?`spotted`:`lost`,i.spec.name),d&&(e.sfx?.(`stinger`),e.scare?.()),i.next=0,i.chasing=f),d&&(i.until=n+5200,i.target.copy(c())),n>=i.next){if(n>i.until&&(nm(o,tm(r.patrol[i.index]))<.7&&(i.index=(i.index+(i.spec.kind===`owl`?1:8))%r.patrol.length),i.target.copy(tm(r.patrol[i.index]))),i.route=st.route(o,i.target),d&&!i.route.length){for(let e of[.2,.45,.7])if(i.route=st.route(o,i.target.clone().lerp(o,e/Math.max(.7,l))),i.route.length)break}i.next=n+(d?280:800)}for(;i.route.length&&nm(o,i.route[0])<.001;)i.route.shift();let p=i.route[0];if(p){let e=p.clone().sub(o),n=e.length(),r=Math.min(n,t*nr*(f?i.spec.run:i.spec.walk));n>.001&&(o.addScaledVector(e,r/n),a.rotation.y=Math.atan2(e.x,e.z)),n<=r&&i.route.shift(),l<12&&Math.floor(i.travel/.82)!==Math.floor((i.travel+r)/.82)&&m(i.rig.group.position,l,i.spec),i.travel+=r}if(i.rig.pose(n*.001,i.travel,!!p,d,n<i.until),d&&l<1.05&&n>=vt&&(i.rig.group.userData.strike=n,Et--,vt=n+2300,s(67,.26),Et<=0)){Pn(i.spec,a);return}}}let nr=1+Math.min(.13,e.shift*.017);function rr(t,n){if(H===`stunned`){if(z.rotation.z=.14,B.group.userData.stunned=n<dt,n<dt){B.pose(n*.001,It,!1,!1,!1);return}z.rotation.z=0,H=`search`,at.copy(z.position),pt=n+3500,mt=0}nt.copy(z.position).y+=a.height*.78;let o=c();if(Te()&&!je){for(let e of er)e.memory=e.until=e.next=0,e.route=[],e.chasing=!1;H=`patrol`,Le=pt=0,jt=[],mt=0,an=!1,yt=St()}je=Te(),rt.subVectors(o,nt);let l=nm(o,z.position),u=Math.cos(z.rotation.y)*rt.z+Math.sin(z.rotation.y)*rt.x,d=!ln&&mf(a,l,u,H===`chase`)&&An(nt);if(d)Le=n+3e3,H!==`chase`&&(pn=n+3200,s(116,.25),e.scare?.(),Math.random()<.8&&e.custom?.(`chase`),e.voice?.say(`spotted`),e.sfx?.(`stinger`),mt=0),H===`chase`&&n>pn&&(e.voice?.say(`chase`),pn=n+6500),i===3&&(H===`chase`?nm(o,at)>.015&&gt.subVectors(o,at).setY(0).normalize():gt.setScalar(0)),H=`chase`,at.copy(o),pt=n+(a.kind===`owl`?9800:a.kind===`asya`?5700:7500);else if(H===`chase`&&(ln||n>=Le)){if(Se?.inside(at)&&(at.set(4,0,11.6),pt=n+6500),i===3&&!ln&&gt.lengthSq()>.5){let e=st.snap(at.clone().addScaledVector(gt,2.4));e&&st.clear(at,e)&&at.copy(e)}H=`lost`,e.voice?.say(`lost`),e.sfx?.(`hunter_lost`),mt=0}if(H===`patrol`?(at.copy(tm(r.patrol[yt])),n>=He&&(He=n+58e3+Math.random()*34e3,e.voice?.say(`patrol`)),z.position.distanceTo(at)<.7&&(yt=St(),at.copy(tm(r.patrol[yt])),mt=0),n-on>2200&&(nm(z.position,sn)<.18&&(yt=St(),at.copy(tm(r.patrol[yt])),mt=0,jt=[]),on=n,sn.copy(z.position))):H!==`chase`&&H!==`checking`&&n>=pt?(H=`patrol`,on=n,sn.copy(z.position),mt=0):(H===`noise`||H===`lost`)&&nm(z.position,at)<.7&&(H=`search`,pt=n+4200,jt=[],e.sfx?.(`search`),e.voice?.say(an?`check`:`search`)),H===`search`&&n>=mt&&nm(z.position,at)<1.4){let e=Math.random()*Math.PI*2,t=2+Math.random()*4.5,r=st.snap(new W(at.x+Math.cos(e)*t,at.y,at.z+Math.sin(e)*t));r&&(jt=(bt?.snap(z.position)?bt:st)?.route(z.position,r)??[]),mt=n+900}if(ln&&an&&(H===`search`||H===`noise`||H===`lost`)&&nm(z.position,new W(ln.x,0,ln.z))<8.5&&(H=`checking`,fn=ln,dn=0,at.set(ln.x,ln.y??0,ln.z),mt=0,e.sfx?.(`hunter_check`,nm(z.position,c()),a.kind)),H===`checking`&&fn){if(!ln)H=`search`,dn=0,an=!1,mt=0;else if(nm(z.position,new W(fn.x,0,fn.z))<1.25){if(dn||=n,n-dn<=3e3){B.pose(n*.001,It,!1,!1,!0),z.rotation.y+=Math.sin((n-dn)*.0042)*t*1.6;return}if(Math.random()<.5){an=!1,dn=0,fn=void 0,H=`patrol`,yt=St(),mt=0,He=n+35e3;return}{dn=0;let t=fn;fn=void 0,ln=void 0,an=!1,e.freeze(!1);let r=t.face??0;e.placePlayer(t.x+Math.sin(r)*1.4,t.z+Math.cos(r)*1.4,t.y),vt=n+2600,s(64,.35),e.sfx?.(`caught`,nm(z.position,c()),a.kind),B.group.userData.strike=n,Et--,Et<=0?Pn():(G(`Искатель нашёл вас в укрытии. Осталось одно попадание.`,n),H=`chase`,at.copy(c()),pt=n+7e3,mt=0)}}}if(n>=mt){if(H!==`search`||jt.length===0){let e=bt&&(H===`patrol`||H===`noise`)&&bt.snap(z.position);if(jt=H===`search`?[]:e&&bt?bt.route(z.position,at):st.route(z.position,at),!jt.length&&H===`chase`)for(let e of[.18,.35,.58]){let t=at.clone().lerp(z.position,e/Math.max(l,.6));if(jt=st.route(z.position,t),jt.length)break}}mt=n+(H===`chase`?280:720)}for(;jt.length&&nm(z.position,jt[0])<.001;)jt.shift();let f=jt[0];if(f){rt.subVectors(f,z.position);let n=Math.hypot(rt.x,rt.z);if(n<.001)jt.shift();else{let r=H===`chase`?i===2&&a.kind===`asya`?3.32:a.run:a.walk,o=Math.min(n,r*nr*t*(i===3&&!e.nightmare?.94:1));z.position.addScaledVector(rt,o/n),z.rotation.y=Math.atan2(rt.x,rt.z),o>=n&&jt.shift(),l<12&&Math.floor(It/.82)!==Math.floor((It+o)/.82)&&m(z.position,l,a),It+=o}}let p=e.surfaceAt?e.surfaceAt(z.position.x,z.position.z,z.position.y):z.position.y;p!==void 0&&(z.position.y=p),B.pose(n*.001,It,!!f,H===`chase`,H===`search`||H===`noise`||H===`lost`&&!!Se?.inside(o)),l<1.05&&Math.abs(o.y+1.1-nt.y)<1.15&&d&&n>=vt&&(vt=n+2300,B.group.userData.strike=n,Et--,s(67,.26),Et<=0?Pn():G(`Осталось одно попадание.`,n))}function ir(t){if(V===`preparing`){qe(),V=`playing`,ut=Gn||i===3?1/0:t+Math.max(18e4,6e5-e.shift*35e3),z.visible=!Pe,yt=St(),at.copy(tm(r.patrol[yt])),H=`patrol`,jt=[],mt=0,He=t+22e3+Math.random()*16e3,on=t,sn.copy(z.position),an=!1,vn=t+16e3+Math.random()*12e3,Pe||e.scare?.(!0),G(``,t);for(let e of er)e.rig.group.visible=!Pe}}function ar(o,u=o){let d=performance.now();if(Ae?.tick(d*.001,c()),(V===`playing`||V===`preparing`)&&r.relay&&!mn&&(e.scene.userData.answered=r.relay.stage()>=7,r.relay.tick(u,c(),()=>Nn(!0,`Вы вышли за кордон.`)),V!==`playing`&&V!==`preparing`))return;Oe&&d>=De&&V===`playing`&&(e.sfx?.(`distant_step`),De=d+340,Oe--),(V===`playing`||V===`preparing`)&&e.kit13.update(o,c(),t=>e.custom?.(t),G);for(let[e,t]of Ln){let n=Math.max(0,.86-4.9*((d-t.start)/1e3)**2);e.position.y=t.y+n,n||Ln.delete(e)}let f=j?(d-j)/1e3:0;if(r.tide?.(d/1e3,k,(d-A)/1e3,f),k&&!M&&d-A>2850&&V===`playing`&&(M=!0,s(890,.12),G(`Береговая служба • Сигнал приняли. Встречай у первого причала.`),Nt=d+3500),j){n.position.set(-4+f*.32,2.4+f*.41,-11+f*.37),n.lookAt(f*1.35,.8,-16-f*.5),f>=7&&V===`playing`&&Nn(!0,k===`rope`?`Лоцман услышал колокол и вывез Никиту за мыс.`:`По свету маяка катер нашёл причал. Никита покинул берег.`);return}if(i!==3&&!mn&&d>ye&&V===`playing`&&!Pe&&(ye=1/0,e.custom?.(`asya`)),i===1){let e=c(),t=Math.abs(e.x+19)<.86&&Math.abs(e.z+4)<.91;t&&!ge&&(G(`Ебать тут запах, фуу!`),Nt=d+3900),ge=t,_e&&e.y<6&&(_e=!1,Et--,vt=d+2300,G(`Падение · −1 здоровье`),Et<=0&&Pn(a,z,`Падение с водонапорки.`))}if(be.visible=d<xe,be.visible&&be.scale.setScalar(1+Math.sin(d*.008)*.18),Ce?.(c()),re.update(performance.now()),i===1&&!D&&nm(c(),w)<3&&!e.voice?.busy()&&Kt.size<Lt.length&&(D=!0,e.voice?.hero(10)),Se?.update(performance.now()),Fe?.update(performance.now()),V===`won`&&i===1&&(n.position.set(T.x+1.94,1.24,T.z-.26),n.lookAt(T.x,.86,T.z)),V!==`preparing`&&V!==`playing`)return;let p=performance.now();if(mn){let e=kt.smoothstep(p-ve,0,4100),t=c();n.position.set(t.x+e*3,t.y+1.6+e*20,t.z+.35+4*e),n.lookAt(t.x,.4+t.y,t.z),p-ve>4200&&Nn(!1,gn);return}if(e.hints?.()!==!1&&!k&&V===`playing`&&p>=Ke&&p>Nt&&!ln&&H!==`chase`){let e=r.quest?.[Xt],t=i===4&&Xt===1?Zt.find(e=>e[0]===Qt[$t]):void 0,n=r.relay?.goal(),a=n?new W(n[0],1,n[1]):Me===1?Ne.position:Me>1||Wt(`extra_tractor`)?new W(7,1,4.2):t?new W(t[1],1.36,t[2]):Ot?T:Wt(`extra_rope`)?new W(pe?12:-19,1,pe?-4.67:3.4):e?Wt(`quest_`+e.id)?tm(e.device):r.tide&&!fe?ue:Yt[Xt]?.object.position:Rt.some(e=>e&&Bt(e))?w:qt.find(e=>e.index<Lt.length&&e.object.visible)?.object.position??w;a&&I(a),G(r.relay?.hint(c())||e?.hint||`Ищи золотое кольцо.`,p),Nt=p+5300,qe()}if(!Gn&&V===`preparing`){let t=Math.ceil((ut-p)/1e3);t<=5&&t>0&&t!==_n&&(_n=t,s(t===1?1180:880,.14),e.sfx?.(`tick`))}if(V===`preparing`&&p>=ut&&ir(p),p>=ut){Pn(a,z,`Время вышло.`);return}if(Yn(p),un&&e.crateLid){let t=(p-un.start)/1e3,n=Math.min(1,t/.35),r=t>.55?Math.max(0,1-(t-.55)/.3):1;e.crateLid.rotation.x=-1.15*Math.min(n,r),!un.moved&&t>.38&&(un.moved=!0,un.mode===`enter`?(e.placePlayer(un.spot.x,un.spot.z-1.05,un.spot.y,Math.PI),e.sfx?.(`crate_close`),G(`Крышка закрыта. Действие — выйти.`)):(ln=void 0,an=!1,e.freeze(!1),cn?e.placePlayer(cn.x,cn.z,cn.y):e.placePlayer(un.spot.x,un.spot.z+.55,un.spot.y),cn=void 0,G(`Вы вышли из ящика.`))),t>.92&&(e.crateLid.rotation.x=0,un=void 0)}let m=c();if(Ft=o>0?nm(m,it)/o:0,it.copy(m),Ft>.5&&p>=_t&&(_t=p+(Ft>3.2?260:425),i===3&&Ft>3.2&&Ft<10&&p>=ht&&!ln&&H!==`chase`&&(ht=p+1800,Mn(m,9,p)),e.sfx?.(i===4?`step_stone`:i===2&&Math.abs(m.x)<2&&m.z<-8?`step_wood`:`step`)),c().y<-2&&hn&&(hn=!1,H=`patrol`,jt=[],mt=0,e.sfx?.(`chase_stop`)),V===`playing`&&!Pe&&c().y>=-2){i===1&&(t.userData.hunter=z.position,t.userData.engine=Me===3&&L>p),We=Ft<.05?We+o:0,We>6&&p>Ge&&H===`search`&&!ln&&!Te()&&nm(c(),z.position)<6&&!Dn(nt.copy(z.position).setY(1.3),l())&&(Ge=p+45e3,e.voice?.say(`check`)),rr(o,p),mn||tr(o,p);let n=H===`chase`||er.some(e=>e.chasing);if(!lt&&!mn&&(ct=!n&&!ln&&!j&&!k&&H===`patrol`&&p>Nt&&Ft<3&&nm(c(),z.position)>10&&!e.voice?.busy()&&e.canSpeak()?ct+o:Math.max(0,ct-o),ct>=5&&(lt=!0,e.voice?.hero(12+e.seed%5))),!mn&&!j&&!k&&!Te()&&c().y>=0){if(n&&!hn)Tt(14,p);else if(ln)Tt(6,p);else if(!n&&p>=wt&&p>Nt&&Math.random()<o*.026){let e=[0,1,2,3,7,9,10,13,15,16,17,19,...i===3?[11]:i===1?[5,8]:[]].filter(e=>!Ct.has(e));e.length&&Tt(e[Math.floor(Math.random()*e.length)],p)}}n!==hn&&(n||(Ue=p+5500),hn=n,e.sfx?.(n?`chase_start`:`chase_stop`))}if(V===`playing`&&!Pe&&c().y>=-2&&p>=vn&&p>=Ue&&!hn&&(wn(p),vn=p+22e3+Math.random()*22e3),yn&&p>=yn.until&&(yn.light.intensity=yn.intensity,yn=void 0),bn){n.getWorldDirection(tt),et.copy(bn.position).sub(l()),et.y=0,et.normalize().dot(tt)>.94&&(xn=Math.min(p+100,xn));let e=xn-p;e<=0?(bn.traverse(e=>{e instanceof q&&e.geometry.dispose()}),Sn?.dispose(),t.remove(bn),bn=void 0,Sn=void 0):Sn&&(Sn.opacity=Math.min(.8,e/500*.8))}}function or(){let t=performance.now(),n=Math.ceil(Math.max(0,ut-t)/1e3),a=Lt.map((e,t)=>({id:`part`+t,name:e,state:Kt.has(t)?`installed`:Wt(`part`+t)?`carried`:`missing`}));for(let e of Jt)a.push({id:`extra_`+e.def.id,name:e.def.itemName,state:Wt(`extra_`+e.def.id)?`carried`:`missing`});for(let[e,t]of(r.quest??[]).entries())a.push({id:`quest_`+t.id,name:t.itemName,state:e<Xt?`installed`:Wt(`quest_`+t.id)?`carried`:`missing`});i!==3&&a.push({id:`darts`,name:Ye(Dt),state:Wt(`darts`)?`carried`:`missing`,count:Dt}),i===1&&a.push({id:`key`,name:r.keySpots?.length?`Ключ от главной двери`:`Ключ`,state:Ot?`carried`:`missing`});let o=Rt.map(e=>{if(!e)return null;if(e===`darts`)return{id:e,name:Ye(Dt),count:Dt};if(e===`key`)return{id:e,name:`Ключ`,count:0};if(Bt(e))return{id:e,name:Lt[Vt(e)],count:0};let t=Jt.find(t=>`extra_`+t.def.id===e);return t?{id:e,name:t.def.itemName,count:0}:{id:e,name:Yt.find(t=>`quest_`+t.def.id===e)?.def.itemName??`Предмет`,count:0}});Fe?.found&&o.push({id:Fe.equipped?`equipment`:`marked`,name:Fe.equipped?Fe.title:`Ключ от ящика`,count:0}),rn&&!rn.visible&&o.push({id:`note`,name:`Записка`,count:0}),ae&&o.push({id:`vodka`,name:`Водка`,count:0}),Ve&&o.push({id:`coin`,name:`Жетон`,count:Ve});let s=(r.quest??[]).map((e,t)=>({name:e.itemName,state:t<Xt?`installed`:Wt(`quest_`+e.id)?`carried`:`missing`}));return{timer:Gn?`Тренировка · без наград`:j?`Отходим от берега`:k?(t-A<6e3?`Катер подходит`:`К причалу № 1 · сесть на катер`)+` · `+n+` с`:i===3&&V===`playing`?`Радиомаяк · `+((r.relay?.stage()??0)+1)+`/9`:(V===`preparing`?`Подготовка `:``)+Math.floor(n/60)+`:`+String(n%60).padStart(2,`0`),quick:o,selected:zt,partStates:s.length?s:Lt.map((e,t)=>({name:e,state:Kt.has(t)?`installed`:Wt(`part`+t)?`carried`:`missing`})),inventory:Te()?`Под навесом тихо`:Me===1?`Ключ · южная дверь мастерской`:Me===2?`Запусти двигатель трактора`:Me===3?t<L?`Прогрев · `+Math.ceil((L-t)/1e3)+` с`:`Трактор готов · уезжай`:i===4&&Xt===1&&$t<3?`Чек · `+en():i===3?e.kit13.hud(c())+(c().y<-2?`Бункер · выход по лестнице`:r.relay?.hint(c())??`Кордон открыт`):r.tide?(k?`Причал № 1`:`Маяк или колокол`)+` · Дротик `+Dt:(Fe?.equipped?Fe.title+` · `:Fe?.found?`Ключ от ящика · `:``)+(r.quest?`Побег: этап `+Math.min(Xt+1,r.quest.length)+`/`+r.quest.length+(i===3?``:` · `+Ye(Dt)+`: `+Dt):i===2?(Ot?`Ключ от двери · `:`Галерея / окно / гараж · `)+Ye(Dt)+`: `+Dt:`«Альфа»: `+Kt.size+`/6 · `+Ye(Dt)+`: `+Dt+(Ot?r.keySpots?.length?` · Ключ от двери`:` · Ключ у вас`:``)),cargo:a.filter(e=>e.state!==`missing`).map(e=>e.name+(e.state===`installed`?` ✓`:` ↑`)),slots:a,chaseActive:hn,hidden:!!ln,crateView:ln?.crate,countdown:!Gn&&V===`preparing`&&n>0?n:0,darts:Dt,hasKey:Ot,feedback:t<Nt?Mt:``,damage:t<vt-1e3,health:Et,hunter:H}}return{exhausted(){Gn||mn||ln||Tt(4,performance.now())},atShop(){return Te()&&!mn&&!k&&!ln&&(V===`playing`||V===`preparing`)},bandage(){Te()&&Et===1&&(Et=2)},chart(e){if(k)return[0,-14.85,`Причал № 1`];if(e===`battery`){if(!fe)return[ue.x,ue.z,`Щиток`];let e=Yt[0].object.position;return Wt(`quest_battery`)?[-12,-2.69,`Маяк`]:[e.x,e.z,`Аккумулятор`]}if(!Wt(`extra_rope`)){let e=Jt[0].object.position;return[e.x,e.z,`Фал`]}return pe?[12,-4.67,`Колокол · `+me+`/`+le]:[-19,3.48,`Журнал 03`]},keypad(){if(!(ln||mn||V!==`preparing`&&V!==`playing`))return r.relay?.panel(c(),jn,G,t=>e.sfx?.(t))},start:Kn,update:ar,action:Xn,useDart:$n,hud:or,decoy:ke,extendPause(e){let t=t=>t&&t+e;un&&(un.start+=e),Pt&&(Pt.time+=e),yn&&(yn.until+=e),mn&&(ve+=e);for(let t of Ln.values())t.start+=e;De=t(De),ce=t(ce),ut+=e,Ee=t(Ee),L=t(L),Le=t(Le),pt=t(pt),A=t(A),j=t(j),he=t(he),Re=t(Re),dt=t(dt),ft=t(ft),vt=t(vt),Ke=t(Ke),Ue=t(Ue),Ge=t(Ge),wt=t(wt),vn=t(vn),mt=t(mt),He=t(He),dn=t(dn),pn=t(pn),_t=t(_t),on=t(on),xn=t(xn),Nt=t(Nt),Ie=t(Ie),Be=t(Be),ye=t(ye),xe=t(xe),Ze=t(Ze),oe=t(oe);for(let e of er)e.memory=t(e.memory),e.until=t(e.until),e.stun=t(e.stun),e.next=t(e.next)},setPrepare(e){V===`preparing`&&(ut=performance.now()+e*1e3)},drinkAge:()=>performance.now()-oe,hand(e){if(e)return e===`key`&&!nn?Fe?.key:e===`vodka`?ie?.bottle:e===`coin`?re.coin:e===`equipment`?Fe?.item:e===`marked`?Fe?.key:(e===`key`?nn:e===`note`?rn:e.startsWith(`extra_`)?Jt.find(t=>`extra_`+t.def.id===e)?.object:e.startsWith(`quest_`)?Yt.find(t=>`quest_`+t.def.id===e)?.object:qt.find(t=>t.index===(e===`darts`?Lt.length:Vt(e)))?.object)?.children[0]},departing:()=>!!j,losing:()=>mn,finished:()=>!!j||mn||V===`won`||V===`lost`,select(e){e>=0&&e<3&&(zt=e)},selected:()=>zt,returnBottle(){ie&&ae&&(ae=!1,ie.bottle.visible=!0,G(`Бутылка снова на столе.`))},drop(){if(j)return;if(c().y<-2){G(`Оставлять предметы можно на поверхности.`);return}if(V!==`playing`&&V!==`preparing`)return;let t=Gt();if(!t)return;if(t===`key`){G(`Ключ выбросить нельзя.`);return}let n=c().clone();if(e.surfaceAt&&Math.abs((e.surfaceAt(n.x,n.z+.2,n.y)??n.y)-n.y)>.035){G(`Положите предмет на ровный пол.`);return}if(t===`darts`){if(Dt<=0)return;Je=Dt;let e=qt.find(e=>e.index===Lt.length);e&&(Rn(e.object,n),e.object.visible=!0),Ut(`darts`),Dt=0,G(Je===1?`Дротик выброшен.`:`Дротики выброшены.`);return}if(Bt(t)){let e=qt.find(e=>e.index===Vt(t));e&&(Rn(e.object,n),e.object.visible=!0),Ut(t),G(`Деталь выброшена.`);return}let r=Yt.find(e=>`quest_`+e.def.id===t);if(r){r.taken=!1,Rn(r.object,n),r.object.visible=!0,Ut(t),G(`Предмет выброшен.`);return}let i=Jt.find(e=>`extra_`+e.def.id===t);i&&(i.taken=!1,Rn(i.object,n),i.object.visible=!0,Ut(t),G(`Предмет выброшен.`))}}}function im(e,t,n){let r=[],i=[],a=e=>e&&typeof e.route==`string`&&e.route.length<=180&&typeof e.team==`string`&&e.team.length<=48&&typeof e.won==`boolean`&&[e.seconds,e.lost,e.time].every(e=>Number.isSafeInteger(e)&&e>=0&&e<9e12);if(Array.isArray(e))for(let t of e.slice(0,22)){if(!a(t))continue;let{route:e,team:n,seconds:o,lost:s,won:c,time:l}=t,u={route:e,team:n,seconds:o,lost:s,won:c,time:l};if(r.length<12&&r.push(u),c&&!i.some(e=>e.team===n))i.push(u);else if(c){let e=i.find(e=>e.team===n);e.seconds>o&&Object.assign(e,u)}}let o=t+` · `+n,s=0,c=2,l=0,u=[];function d(e,t,n){s+=e,l+=Math.max(0,c-n),c=n;let r=u.at(-1);(!r||Math.hypot(t.x-r[0],t.z-r[1])>.42)&&u.push([t.x,t.z]),u.length>3e3&&u.shift()}function f(e,t,n,a){let d={won:e,team:o,seconds:Math.round(s),route:t.slice(0,180),lost:l+Math.max(0,c-n),time:Date.now()};r.unshift(d),r.length=Math.min(12,r.length);let f=i.find(e=>e.team===o);e&&(!f||f.seconds>d.seconds)&&(f?Object.assign(f,d):i.push(d));let p=document.createElement(`details`),m=document.createElement(`summary`);m.textContent=`Маршрут · `+d.seconds+` с · потеряно HP `+d.lost,p.append(m);let h=document.createElement(`canvas`);h.width=360,h.height=216,h.style.cssText=`max-width:100%;background:#101b1c`;let g=h.getContext(`2d`);g.strokeStyle=`#e7c780`,g.lineWidth=2,g.beginPath();for(let[e,t]of u)g.lineTo(180+e*6,108+t*6);g.stroke();for(let[e,t]of[[0,`#8becce`],[-1,`#ff8364`]]){let n=u.at(e);n&&(g.fillStyle=t,g.beginPath(),g.arc(180+n[0]*6,108+n[1]*6,4,0,Math.PI*2),g.fill())}if(p.append(h),!e){let e=document.createElement(`button`);e.textContent=`Скопировать отчёт о поимке`,e.onclick=async()=>{let n=o+` · `+t+` · `+d.seconds+` с · урон `+d.lost+` · X/Z `+u.at(-1)?.map(e=>e.toFixed(1)).join(`/`);try{await navigator.clipboard.writeText(n),e.textContent=`Скопировано`}catch{window.prompt(`Отчёт`,n)}},p.append(e)}a.after(p)}function p(e){e.replaceChildren();for(let[t,n]of[[`Рекорды`,i],[`Последние попытки`,r]]){let r=document.createElement(`strong`);r.textContent=t,e.append(r);for(let t of n){let n=document.createElement(`p`);n.textContent=t.team+` · `+t.seconds+` с · −`+t.lost+` HP · `+t.route,e.append(n)}}}return{tick:d,finish:f,show:p,save:()=>[...r,...i.filter(e=>!r.includes(e))],death:()=>r.find(e=>!e.won)?.time}}var am={Буся:[`Проверю-ка сарай.`,`Слышу шаги!`,`Схожу посмотрю сарай.`,`Я вижу тебя! А ну стой! А ну-ка стой!`,`Дальше не улезешь, терпила.`,`След оборвался. Вот петух!`,`Ой, что-то коленки трясёт и голова кружится. Сейчас насру.`,`Никита, ты ЛС, вылезай.`,`Поймал я тебя за жопу!`,`Вернись обратно на ферму!`,`Где этот толстый говнюк?`,`Сейчас я… [бормочет]`,`[Бормочет себе под нос]`,`Кидаю степ, лечу прямо вверх…`,`[Неразборчиво бормочет]`,`Пу-пу-пу… Бам-бам!`,`Школа не нужна…`,`Никита, чё по майндсету?`,`Ларл виноват, петух.`,`Во, обулся наконец. Лёха с ночи тебя ждёт.`,`Опять к воротам? Я тебе второй ботинок зачем тащил?`],Ася:[`Всё ещё тихо.`,`Кто там стучит?`,`Глянем, что там за углом…`,`А вот ты, сука! Стоять на месте!`,`Я быстрее!`,`Ну где же ты? Вылезай!`,`Ой!`,`Ой, тепло… Ой, горячо! Вот ты, сука!`,`Нашла! Поймала тебя за жопу!`,`Ничего, ещё поймаю!`,`Мне кажется, у него программное обеспечение…`,`Никуда ты не денешься!`,`Два свистка, Никит. Я-то услышала. А ты?`,`На этот раз громкость не убавишь.`],Пердосрюк:[`Полночь близко`,`Я слышу эхо`,`Осмотрю тени`,`Ты на свету`,`Беги до рассвета`,`Снова тишина`,`В глазах темно`,`Я за спиной`,`Настала ночь`,`Рассвет тебя спас`,`Слышу ветер`,`Свет погаснет. Я останусь`,`Рисовали меня вдвоём. А боишься один.`,`Бежишь как я. Даже следы одни на двоих.`],Никита:[`Не, ну вроде тихо, ебать.`,`Ну, это пригодится.`,`Если честно, было нормально. До встречи!`,`Опять этот Магнуз ебаный…`,`А сколько времени?`,`Пить хочется, пизда. Схожу за газявкой.`,`Ну это сон… С одной стороны норм, с другой — нет. Не знаю, пацаны.`,`Да стоп… Сука!`,`Ну, пригодится, наверное.`,`Бля, где я? Как я сюда попал?`,`Чего-то не хватает…`,`Лост БКБшечка!`,`Вот был бы тут Бошда, завоз был бы пиздаааа!`,`Ну когда я на атракционе обрыгался, заебись было.`,`Ну был бы тут Егор, в принципе Бусю выебали бы так.`,`Керил дебил.`,`Тимофен, пошли в зал быстро!`,`Блин, да это ж мой почерк. Я это когда написал?`,`Лёха, я тебя слышал. Я просто не взял трубку.`,`Морду я рисовал. Клыки — Лёха. У него руки тряслись.`,`Заебись. Теперь и касса знает, что я вру.`]},om=[`patrol`,`noise`,`search`,`spotted`,`chase`,`lost`,`stunned`,`check`,`win`,`escape`],sm=[18,17,16,15,14,13,12,2,11,10,8,1,0,9,7,6,5,4,3],cm=[0,10,11,12,13,14,15,16,17,18],lm={Буся:`busya`,Ася:`asya`,Пердосрюк:`wolf`,Никита:`nikita`};function um(e,t){let n=`assets/audio/`+e+`/`+t+`.mp3`;return Object.hasOwn({"assets/audio/asya.mp3":`sha256-5CE/cy74mRkz6/Gi5DAo+N+HCrsv8lc6N+Um2/hTJxI=`,"assets/audio/busya/0.mp3":`sha256-7wW1vc2cO0wlUBguht9Sr5E3zo0k8btnOQ1QvYjpnKU=`,"assets/audio/busya/1.mp3":`sha256-LnSqiQCKQ9H1ttZPge29/YuD239ZvUTM8oU4vMSrzO4=`,"assets/audio/busya/10.mp3":`sha256-seckGIijSO8vWJCbj37am6eQwrrwcviFJaLvTXzcnMM=`,"assets/audio/busya/11.mp3":`sha256-MXumGh4LVQ9CFK5aiQbTQszum8s817hTvumzbXxBwuY=`,"assets/audio/busya/12.mp3":`sha256-w09w4El1Mz8M8IXE4jBObgS4Ee/YxMaKrsLZ0rWvY7A=`,"assets/audio/busya/13.mp3":`sha256-RX4VUDC23ZYkW1ooEn0Yu5AaMLVcNu0iWv01Bsk0JvY=`,"assets/audio/busya/14.mp3":`sha256-8tYM+OxD7rSDUq3GEiWYPrNqi69pLA/kPz+K6/1B8FE=`,"assets/audio/busya/15.mp3":`sha256-0SvTdSpV5n1bv3yftQZbp68GS8IDbwfjHD5Q3xQb0sw=`,"assets/audio/busya/16.mp3":`sha256-icBfn/qxXicIlBBaaqpkKNXNSk+VI/fUqy7pbof2A8I=`,"assets/audio/busya/17.mp3":`sha256-ozs7akJXov14AsCedIsNhgPYu/e1FAiGNdO5/XHpl2g=`,"assets/audio/busya/18.mp3":`sha256-Vk0upQWcEvmD5XxWhbR+QE1ot4xmVCIf9JXJCr9izQ0=`,"assets/audio/busya/2.mp3":`sha256-VPbvJEex4IC9CA/Bu7Wh9J+GqgrM2XszHZt7+8wNhVM=`,"assets/audio/busya/3.mp3":`sha256-bzTVBvTXA6ohRsWx09BrKQ+qrm4K/y1QHHws+6J8Ecs=`,"assets/audio/busya/4.mp3":`sha256-ZHTskGYKlzFG8WAxCsZC2jQf7WWY4R3hqzfKw9AWDI4=`,"assets/audio/busya/5.mp3":`sha256-yFrCAsEDFAuI8QnAhpSUiwvxChV+f4ENiXkdXePXXyc=`,"assets/audio/busya/6.mp3":`sha256-3gwlENQEgsUKMuCXTyL7V9+y/IKUtkra+Qqy4uOXxDk=`,"assets/audio/busya/7.mp3":`sha256-9ONDg74UUld+mj3sii0F5KNt47IkaSWUabFFExVrzpE=`,"assets/audio/busya/8.mp3":`sha256-p63HyD5N+qo8MQaRRh7s1iRG3k48iBTqYkQ7rtyazgA=`,"assets/audio/busya/9.mp3":`sha256-A71PshA2h68eyav+cg5BRD6/dG47yiEtb0/uSV1BcBc=`,"assets/audio/chase.mp3":`sha256-suDL9HD8GR64Gmz5ldjgll0VeCgiThlXbc5sincvwrk=`,"assets/audio/code123.mp3":`sha256-oVOyGrA15b8ieWpCuoJpscS61n33cC8v2ZVuj3K71zE=`,"assets/audio/code231.mp3":`sha256-Xt/p6E+PP4MLElbYhZowbkkgpQJGo4fB4gbCxAHVPzc=`,"assets/audio/code312.mp3":`sha256-lYsTNBtMZQEIbgRJI+uInJwYoYC5OJdIyKteAnr8vEs=`,"assets/audio/coinGoat.mp3":`sha256-QMcC+pUYNAMY5mWr1dvF58cTszi2TBcECZ+isTHLB7w=`,"assets/audio/cycle1.mp3":`sha256-hED9F4oHTVfIpTpNkffXbMiFilSXO8QqXEBDIr3W+pY=`,"assets/audio/cycle2.mp3":`sha256-WUquERGTrmyRGGsq0/aRUWnsj/aGsfPdOcqBk3mShG4=`,"assets/audio/cycle3.mp3":`sha256-pVu6fM8vVH8hYu4SMRhvXfHQj4HlRRyiBH/gAgOORJU=`,"assets/audio/cycle4.mp3":`sha256-Abufmt2pPO7qIgajKAMBkZhgkIeaeQIItkGI0xv6b6w=`,"assets/audio/drink.mp3":`sha256-lYfs/BDcZ+hjLmXu5k5IO46ZYYzFhqphMGI3WBYGV7M=`,"assets/audio/goat.mp3":`sha256-CIa1GNwiUKt5CKqminW04o+EaQ8+5jF5oo9O5CYDaMg=`,"assets/audio/goatOld.mp3":`sha256-xNGvwfE2FZOV1tCuxwI/DEMlwKpKfQI5ISD9Y18RQcg=`,"assets/audio/keeper.mp3":`sha256-su8O19g5ywpzfmmGwMjpfeZkeYrBVVOz18m3S4jLKVU=`,"assets/audio/keeper141.mp3":`sha256-dSALk6uIvWD/2Ok681UyYixk12l3W/eXavGCmyHV+P0=`,"assets/audio/loss.mp3":`sha256-kBCNtRbNBOOaTfpfmqr4O83j9XV831o6WDtCmuhtr7I=`,"assets/audio/menu.mp3":`sha256-e2JFtSgektfsuTGq/lf6g+F94t7wQ19SspmO5TDx11w=`,"assets/audio/milk.mp3":`sha256-DVw/qILTsYMLuEnDaW8s/Heg6E2qkXVUzSYYQrRJ090=`,"assets/audio/night-theme.mp3":`sha256-onFE8d/R2h+q8unuiYu+1dQGRHZECg59VQEqIJCnjD8=`,"assets/audio/nikita/0.mp3":`sha256-BEdpoSqfshqmLd6NYNlzz8JQ/nvGhzYr+i7vHx37FV8=`,"assets/audio/nikita/1.mp3":`sha256-/SWnuxRKY8i8woIMC4eyfXy8e5EDeAWpaCIGbU0f0H8=`,"assets/audio/nikita/10.mp3":`sha256-YJxkYBDomUt2l4mla1kA7Uj2PoK2QL2mzclqFdfOgvY=`,"assets/audio/nikita/11.mp3":`sha256-50NUIhmxOjIRdRSylkxrB6/IE/b8pNMv9/wEmHqL6Qg=`,"assets/audio/nikita/2.mp3":`sha256-+LJFggKEsnJrlTOVJqoSrYBos4f1NbBaarUK/RUKVNw=`,"assets/audio/nikita/3.mp3":`sha256-Oj8QXdQbMrgsCe1Yui3CeYd24kL4LxNnzRDsspERWdU=`,"assets/audio/nikita/4.mp3":`sha256-eurP95oQPzNbAF32VF2TUfbFQogJFcgvYsTnOjja8Mo=`,"assets/audio/nikita/5.mp3":`sha256-gWf9A8nRZJ0mIBr1+2cpI+hzQynW4jh54qLtwqXLEjY=`,"assets/audio/nikita/6.mp3":`sha256-+BvK0nZg5La7b0/iV0F5z8WXUIgqWU/YaOPRq1XaVyY=`,"assets/audio/nikita/7.mp3":`sha256-nEkH4l7EsaxE6KAcEG1dlDcWMJeyO0R9p2y1FYTK2c0=`,"assets/audio/nikita/8.mp3":`sha256-VpxDyewYrX327MiLltwrO359ooY5D525pLilliaMBNk=`,"assets/audio/nikita/9.mp3":`sha256-tl79krawN35iMUKZBxQopMPpk3piyjOH2Vv958a6y5c=`,"assets/audio/one.mp3":`sha256-ub3+sm7sgPOZ4K4viHTzdjEadKOtKuI1o4VenB+2WfI=`,"assets/audio/rat.mp3":`sha256-wfnWKny9ZvCgTxq7DCuuAYCvJ4dFQOEkuaYpBt7dfuU=`,"assets/audio/say1.mp3":`sha256-aANybikkbus7MDHZPFNskkXva5hfcAP7E/EOdceD2NU=`,"assets/audio/say2.mp3":`sha256-5Qdlb/M/xWDTDCrEtpvzpj/4d6N8Euk7WDSJgshQuTQ=`,"assets/audio/say3.mp3":`sha256-ubA6XGHboS9DJGaX2gy5SCvtq7t/RP8yvknJjfmMrFg=`,"assets/audio/static13.mp3":`sha256-quk04vIwMNv3MFoc3ml1eaIVfM/buoRgm6wDnvBfq0U=`,"assets/audio/tape14.mp3":`sha256-yu6EbG8p0r1pr/q7XHtfrkTqib6bzxbUVGgT6vG1DuU=`,"assets/audio/three.mp3":`sha256-l2EhE8MB/e4qRRUJP6ODbpnNiJ9ZM/pVtvM1k99alEE=`,"assets/audio/twig.mp3":`sha256-oqFuwxtD4146tsDIsImevL421YZlPImoKpCuXiMQyzY=`,"assets/audio/two.mp3":`sha256-7T+GLKeoHbA9JqPbqDHzmK46qn3bLZjAv3z67LjwUUM=`,"assets/coin.webp":`sha256-tnUUKm5rWm/Q+nkkenBMHgFeOEbxF9MfU0VawnDIT18=`,"assets/dusk.webp":`sha256-Nrz2i3HwLYAr1DkGXHbAp4a5jDavBLvEs1RSeEqQ4xY=`,"assets/models/rural/adjustable_wrench.glb":`sha256-ZugSwG481zh5q7RHvIPCFIsgCYAMQZlyjHRb117SE/g=`,"assets/models/rural/barrel_03.glb":`sha256-U0RGy/LEt8pmA6poID7kscJGFYxRkbumnkf9dN54TQ0=`,"assets/models/rural/can_rusted.glb":`sha256-WICLhc31GG7paW4nxhe06zQ4socjrmoLd7NX5GADt+U=`,"assets/models/rural/cardboard_box_01.glb":`sha256-aVwqYF5V4IuKstRV7qyzKmiLfoZXLgvYZb1WWIYSIj4=`,"assets/models/rural/compost_bag_02.glb":`sha256-RYXiV3H/2Zy8vownlcCNts9G6kyhsUuwyKUuKj05dVo=`,"assets/models/rural/dead_tree_trunk_02.glb":`sha256-tJX8ky52uPiU8xSlTQJoK7ukUDUeZNf35I8ZDhNXG4A=`,"assets/models/rural/drawer_cabinet.glb":`sha256-XcMJeLu7KGTCm9WV++/nn6yYRn/jQITvXC+YSbM55HI=`,"assets/models/rural/fern_02.glb":`sha256-0pvX9fnD99X/qBLW+EHO77fXx6TMi+FTuatlSHZ/37s=`,"assets/models/rural/fishing-reel.glb":`sha256-lk0OAcil6uZJ+GlRvSWF8bA66sSmFA1IKz6RBIWSlyE=`,"assets/models/rural/grass_medium_01.glb":`sha256-ZDw9XHFX9rHk7a6uXbC/JRvY/wMrYdl3cHhE0jqPPSs=`,"assets/models/rural/handsaw_wood.glb":`sha256-0omWuwz1N/+xipNVXzRZqAcSRYh6RqeBPNVv/0DherQ=`,"assets/models/rural/low-poly-camping-lantern.glb":`sha256-Sg6wTLCH7prIXWag0o5qmDG8xfCycDl6UNz9nlq65XU=`,"assets/models/rural/metal_jerrycan_green.glb":`sha256-YC8ffmCWSYqZXgdYsIqBnFmOK6r78w/IqOZkQKj0VIY=`,"assets/models/rural/metal_jug.glb":`sha256-hEAG/IUmrenNoxswQ5lag7P1EHeT0tFCdVdwTO/NtIU=`,"assets/models/rural/metal_stool_01.glb":`sha256-88ngIyF959dTYmrCoPwVZ8JhACDRVFDUtGMJqxPo/kE=`,"assets/models/rural/namaqualand_boulder_02.glb":`sha256-frIRVYAA6C2zQL5f+O3Vj4CKVOxez2LIl7ZZr+7H4A0=`,"assets/models/rural/namaqualand_boulder_03.glb":`sha256-7enIoi6Mlh/GAecddH/Ru74lrL4E4uKiB1HO2MnpXMQ=`,"assets/models/rural/painted_wooden_cabinet.glb":`sha256-PchYvQSg1eXwgFH+qaeLKBugh3GPJs8zZsVIOU8ZiJY=`,"assets/models/rural/painted_wooden_chair_01.glb":`sha256-j1zdOAf8/LH9Oa9O4T3c1zVZkLdFpF8N/QWfZjD19J8=`,"assets/models/rural/painted_wooden_chair_02.glb":`sha256-4nYFSgykI10ihtPeDNjDllb1wjSBU0kePp7/l/9cpkQ=`,"assets/models/rural/pallet-jack.glb":`sha256-sF1nzSc99+2ZBG7tocrKZ6URXI8VFGo5ekwJKTVwWdM=`,"assets/models/rural/pot_enamel_01.glb":`sha256-sBz2EDE+VHpozsu+9RtW/Gwehgsvf2VDCpgjpllyDU4=`,"assets/models/rural/red-metal-toolbox.glb":`sha256-j2b3S2JFpVtGQqNhbG8T8HgG90ukfQmhLC/GBXpb5rM=`,"assets/models/rural/rusted_spade_01.glb":`sha256-oLBJSTMJyC/6wzQl1KBX7VcDS6SATvMoOE5TmWwAXog=`,"assets/models/rural/ship-anchor.glb":`sha256-quy0jxJoGCBDCJlahONnMOIW/5d91j+uiTAb45kugL4=`,"assets/models/rural/shrub_03.glb":`sha256-KXljwrW9nkhGVYoySsLCFo9Jm43TZA5fjIC+Reiwqmg=`,"assets/models/rural/small_oil_can_01.glb":`sha256-Qkp0lIlvZEPmLpzKwxEjbQpj1voFlgZPxW+DryTx9i8=`,"assets/models/rural/small_wooden_table_01.glb":`sha256-rQaj8UlXO1LNaI2YuahfWTige3mmwsRkz8U85EqrgEY=`,"assets/models/rural/street_rat.glb":`sha256-l7qtEYaj7CDpjrp1NB7qQmOaTIoIDFTSfqeMuxhl2yA=`,"assets/models/rural/tree_stump_01.glb":`sha256-DAcXybfycNMKk603JQ1HYFP3U46qPOnKxIzyp/rchIc=`,"assets/models/rural/tree_stump_02.glb":`sha256-gsRd9sA4aZc5lBLVk1SHZcPyUbK0ut76PfDfDPzOvPQ=`,"assets/models/rural/vintage-wooden-radio.glb":`sha256-j14yG8c2AR3bdXa/zNf2K+4xHDMZsDUBoCY65EkFh+4=`,"assets/models/rural/vintage_oil_lamp.glb":`sha256-cSj/3KCj7920DEyPn6cNXcKoi/C8msJLctJC7x/7hAQ=`,"assets/models/rural/watering_can_metal_01.glb":`sha256-wi9IkVD5v6848jWn3rq5iwdtMR1so9zKtr1lnCb2Clk=`,"assets/models/rural/wicker_basket_01.glb":`sha256-wExRoqZXuF3x691ygNTrzAYeYXfPZmhxgBhaLPWqRFA=`,"assets/models/rural/wine_barrel_01.glb":`sha256-EWYAl74iyXxgKagKLZ/Ptr8sGHakvoxAJfQj/GNlUH8=`,"assets/models/rural/wooden-shipping-pallet.glb":`sha256-OXL2StA1m9r6lelNd7XFv3FnWboVLz3uwED9PkY6kJY=`,"assets/models/rural/wooden_barrels_01.glb":`sha256-c0pPAfii/j8XOtmYUPgNjtg/vRd1Tvp0oIM2kAvIj+M=`,"assets/models/rural/wooden_bookshelf_worn.glb":`sha256-X/xr+2WTzwHfEFeJp8q+tsdbSxQvUjysMHGvQ7y+1yM=`,"assets/models/rural/wooden_bowl_01.glb":`sha256-zozQEE9kHPwaCy06ci0Mf+VmvDRQ8Rkk/tE7OhLAiq0=`,"assets/models/rural/wooden_broom.glb":`sha256-hO8AxqB8MBAMphmyWclH7k0lDXpSg/WfgumbsPj+Xc4=`,"assets/models/rural/wooden_bucket_01.glb":`sha256-WYP757+4RKu33x/OSHD8GKaCC5qq//iHtYQY0Y4F8Rg=`,"assets/models/rural/wooden_bucket_02.glb":`sha256-ZbUD5yqPFqPYhx+OJ4/DMGZfYyw/LtzjtZB1itvl0S4=`,"assets/models/rural/wooden_crate_01.glb":`sha256-Ao1acoliWQR5hkbRhwse9g2FQ3GL1Nu6Evf1RW158U8=`,"assets/models/rural/wooden_cutting_board.glb":`sha256-Yil5svBZYJphZkpAZAlN4kxD6qP4WQDoVnxQLXrhZRs=`,"assets/models/rural/wooden_ladder_02.glb":`sha256-pOYbpSU/G/rIUJ/8sBaUTaSB7Z7TZme6GxzNUAiJ5O8=`,"assets/models/rural/wooden_lantern_01.glb":`sha256-xPV6xBMKrsGwdvMUxZeQP90KafH7O2EnPaV86VEltng=`,"assets/models/rural/wooden_spoon.glb":`sha256-wy06IM4DFEnoU2hQ7j49G00LdDbuiS/L6PMlyMlPoqE=`,"assets/models/rural/wooden_stool_01.glb":`sha256-5Q0Pqx+aw8hgCkFd9bFkVylKTFj25T/rIaru4chaQM0=`,"assets/models/rural/wooden_table_02.glb":`sha256-7lu45GcOwTdFKcuQx1Xlo3bdXJwR0UId1Ox6uDXg1XA=`,"assets/models/wooden_crate_02/textures/wooden_crate_02_arm_1k.jpg":`sha256-p2r5cAWmb+jHzcq/IBdPBoE+am1c2VAhV8k6V/PInVo=`,"assets/models/wooden_crate_02/textures/wooden_crate_02_diff_1k.jpg":`sha256-puVxIxENKJmvlJPCKxkYF08clscH5xJqxnc42Y7hDAc=`,"assets/models/wooden_crate_02/textures/wooden_crate_02_nor_gl_1k.jpg":`sha256-WTQvcwyfM2lQ95bvXkw7jHlM5a29VNmKLstnmn5K5eg=`,"assets/models/wooden_crate_02/wooden_crate_02.bin":`sha256-5o4nJkH3BOUkHkEIiU8LlzY9URlE24uZGkh4fQFg6l4=`,"assets/models/wooden_crate_02/wooden_crate_02_1k.gltf":`sha256-6QmF0xdmRmiYjLlc5wd4TJSrDMxtE8mAynifpppc97Y=`,"assets/scare/nikita-face.png":`sha256-NYY9IAGNUhpU/2L53TETjySUroyE7Y9B5iPSanc7M1s=`,"assets/surfaces/coat.webp":`sha256-gk1Fji0qHnbT4QOQsKbaieDKQp9i5YK2E63hj3gkvpU=`,"assets/surfaces/dirt.webp":`sha256-YIIthg4uEhaAPeNraufJxD7xiXpIWKVgI9w9OCYEA6c=`,"assets/surfaces/sand.webp":`sha256-z7jmT1eYtlVF3rMXWGXq4B7Vq+rQV8QbCH9EdPAdKPA=`,"assets/surfaces/sea.webp":`sha256-2CT0Ps/cxRk+x4vlSeR3ir9opefFi8zahG9CFzSrSW8=`,"assets/surfaces/sky.webp":`sha256-SwdNpU66HIC+voXLxMkETRsxI2KHfUeMO5wKfcFJDSg=`,"assets/surfaces/steel.webp":`sha256-bvGbGz2eDiopHExcxMERFuQ0Jk/cmNv9a0K0IFS0CrU=`,"assets/surfaces/wood.webp":`sha256-syu9k6ITKhlqPslQF3EWXYJJZsL+yOWKKoiFUsEOB24=`},n)?`/nikita-horror/`+n:void 0}function dm(e,t,n){let r=new Set,i=0,a=0,o=Math.floor(Math.random()*cm.length),s=0,c=-1/0;function l(e,r,a=!1){if(!a&&performance.now()<i-650)return;i=performance.now()+Math.max(1800,am[e][r].length*55),n?.pause();let o=um(lm[e],e===`Буся`?sm[r]??r:r);o&&n&&(n.src=o,n.onloadedmetadata=()=>{Number.isFinite(n.duration)&&(i=Math.max(i,performance.now()+n.duration*1e3))},n.play().catch(()=>{})),t.textContent=e+` · `+am[e][r],t.hidden=!1}return{say(t,n=e){if((t===`lost`||t===`patrol`||t===`stunned`)&&r.clear(),t===`chase`||t===`spotted`){let e=n+t;if(r.has(e)||performance.now()<i-650&&t===`chase`)return;r.add(e)}if(t===`patrol`&&performance.now()>=i&&a<2)l(n,(n===`Буся`?19:12)+a++);else if(n===`Буся`){if(t===`patrol`){performance.now()>=i&&l(n,cm[o++%cm.length]);return}if(t===`search`){if(performance.now()-c<3e4)return;c=performance.now()}l(n,om.indexOf(t),[`spotted`,`win`,`escape`,`stunned`,`lost`].includes(t))}else l(n,t===`patrol`&&Math.random()<.5?10:t===`chase`&&Math.random()<.5?11:om.indexOf(t),[`spotted`,`lost`,`win`,`escape`].includes(t))},hero(e){l(`Никита`,e===1&&s++%2==0?8:e,e>=2)},busy(){return performance.now()<i},update(){performance.now()>i&&(t.hidden=!0)},stop(){r.clear(),n?.pause(),t.hidden=!0,i=0}}}var fm={frame:`<rect x="3" y="12" width="26" height="7" rx="2"/><circle cx="9" cy="23" r="4"/><circle cx="23" cy="23" r="4"/><path d="M9 12V8h6"/>`,engine:`<rect x="6" y="9" width="20" height="14" rx="2"/><path d="M9 9V6h14v3M10 13h12M10 16h12M10 19h12"/>`,wheels:`<circle cx="10" cy="16" r="6"/><circle cx="23" cy="16" r="6"/><path d="M10 10v12M4 16h12M23 10v12M17 16h12"/>`,handlebar:`<path d="M6 22l8-12h12"/><path d="M20 8l4 4-4 4M10 22h6"/>`,tank:`<rect x="7" y="10" width="18" height="12" rx="5"/><path d="M11 10V7h8v3"/>`,spark:`<rect x="12" y="6" width="8" height="14" rx="2"/><path d="M14 20v4h4v-4M16 6V3"/>`,dart:`<path d="M5 27L25 7"/><path d="M25 7l-2 6-4-4zM5 27l2-6 4 4z"/><path d="M11 15l6 6"/>`,key:`<circle cx="10" cy="10" r="5"/><path d="M13 13l11 11M20 20l-3 3M23 23l-3 3"/>`,rope:`<ellipse cx="16" cy="10" rx="9" ry="4"/><ellipse cx="16" cy="16" rx="9" ry="4"/><ellipse cx="16" cy="22" rx="9" ry="4"/>`,extra_tractor:`<rect x="7" y="10" width="17" height="16" rx="2"/><path d="M10 10V7h4v3M17 10V7h4v3M11 16h9M11 20h9"/>`,extra_garage:`<circle cx="10" cy="10" r="5"/><path d="M13 13l11 11M20 20l-3 3M23 23l-3 3"/>`,quest_fuel:`<rect x="7" y="10" width="17" height="16" rx="2"/><path d="M10 10V7h4v3M17 10V7h4v3M11 16h9M11 20h9"/>`,quest_winch:`<path d="M8 24l10-14h8"/><circle cx="22" cy="10" r="4"/><path d="M8 24h6"/>`,quest_bikekey:`<circle cx="10" cy="10" r="5"/><path d="M13 13l11 11M20 20l-3 3M23 23l-3 3"/>`};fm.quest_battery=`<rect x="4" y="9" width="24" height="16" rx="2"/><path d="M8 9V6h4v3M20 9V6h4v3M8 17h6M11 14v6M19 17h5"/>`,fm.quest_pass=fm.quest_train=fm.extra_service=fm.key,fm.extra_rope=fm.rope,fm.darts=fm.dart,fm.marked=fm.key,fm.vodka=`<path d="M13 3h6v7l4 4v15H9V14l4-4zM10 19h12"/>`,fm.note=`<rect x="7" y="4" width="18" height="24" rx="2"/><path d="M11 10h10M11 15h10M11 20h6"/>`,fm.coin=`<circle cx="16" cy="16" r="13"/><circle cx="16" cy="16" r="9"/><path d="M12 20v-8l8 8v-8"/>`,fm.equipment=`<rect x="4" y="10" width="24" height="16" rx="3"/><path d="M11 10V6h10v4M4 16h24M14 15h4v4h-4z"/>`;function pm(e){return`<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">`+(fm[e.startsWith(`part`)?[`frame`,`engine`,`wheels`,`handlebar`,`tank`,`spark`][Number(e.slice(4))]:e]??`<rect x="6" y="6" width="20" height="20" rx="3"/><path d="M10 16h12"/>`)+`</svg>`}function mm(e,t){e.innerHTML=`<div class="hotbar-parts" aria-label="Задачи ночи"></div><div class="hotbar" role="list"></div>`;let n=e.querySelector(`.hotbar-parts`),r=e.querySelector(`.hotbar`),i=``;r.addEventListener(`click`,e=>{let n=e.target.closest(`[data-slot]`);n&&t(Number(n.dataset.slot))});function a(e,t,a){let o=JSON.stringify([e,t,a]);o!==i&&(i=o,r.innerHTML=e.map((e,n)=>n>=3&&e?`<button data-slot="`+n+`" class="hotbar-cell auto-item" aria-pressed="`+(n===t)+`" aria-label="`+e.name+`"><span class="hotbar-icon">`+pm(e.id)+`</span><span class="hotbar-name">`+e.name+`</span></button>`:`<button class="hotbar-cell`+(t===n?` is-selected`:``)+(e?``:` is-empty`)+`" data-slot="`+n+`" role="listitem" aria-label="Слот `+(n+1)+(e?`, `+e.name:`, пусто`)+`"><span class="hotbar-key">`+(n+1)+`</span><span class="hotbar-icon">`+(e?pm(e.id):`?`)+`</span>`+(e&&e.count>1?`<b class="hotbar-count">`+e.count+`</b>`:``)+`<span class="hotbar-name">`+(e?e.name:``)+`</span></button>`).join(``),n.innerHTML=a.map(e=>e.state===`missing`?`<span class="part-chip is-missing">?</span>`:`<span class="part-chip is-`+e.state+`" title="`+e.name+`"><i></i>`+e.name+`</span>`).join(``))}return{update:a}}function hm(){let e,t,n={},r={breath:1,steps:1,master:.8,music:.5,sfx:.8,ambient:.6},i,a=[],o,s,c,l=1,u,d;function f(){if(!e){e=new AudioContext,t=e.createGain(),t.gain.value=r.master,t.connect(e.destination);for(let i of[`music`,`sfx`,`ambient`]){let a=e.createGain();a.gain.value=r[i],a.connect(t),n[i]=a}let a=e.sampleRate*2;i=e.createBuffer(1,a,e.sampleRate);let o=i.getChannelData(0);for(let e=0;e<a;e++)o[e]=Math.random()*2-1}return e.state===`suspended`&&e.resume(),e}function p(i){Object.assign(r,i),e&&t&&(t.gain.value=r.master,n.music.gain.value=r.music,n.sfx.gain.value=r.sfx,n.ambient.gain.value=r.ambient,u&&(u.volume=r.music*r.master))}function m(e,t,r,i,a,o){let s=f(),c=s.createOscillator(),l=s.createGain(),u=s.currentTime;c.type=r,c.frequency.setValueAtTime(e,u),o&&c.frequency.exponentialRampToValueAtTime(Math.max(30,o),u+t),l.gain.setValueAtTime(1e-4,u),l.gain.exponentialRampToValueAtTime(Math.max(1e-5,i),u+.012),l.gain.exponentialRampToValueAtTime(1e-4,u+t),c.connect(l).connect(n[a]),c.start(u),c.stop(u+t+.02)}function h(e,t,r,a,o,s){let c=f(),l=c.createBufferSource();l.buffer=i;let u=c.createBiquadFilter();u.type=t,u.frequency.value=r,u.Q.value=a;let d=c.createGain(),p=c.currentTime;d.gain.setValueAtTime(1e-4,p),d.gain.exponentialRampToValueAtTime(Math.max(1e-5,o),p+.01),d.gain.exponentialRampToValueAtTime(1e-4,p+e),l.connect(u).connect(d).connect(n[s]),l.start(p),l.stop(p+e+.02)}function g(e,t,n=0){let r=1/(1+Math.max(0,n-2)/5);if(t===`busya`){if(e===`alert`){for(let e=0;e<2;e++)window.setTimeout(()=>h(.16,`bandpass`,780,1.2,.5*r,`sfx`),e*170);m(190,.12,`square`,.16*r,`sfx`,120)}else e===`growl`?(m(72,.8,`sawtooth`,.3*r,`sfx`,52),h(.7,`lowpass`,300,.7,.22*r,`sfx`)):e===`whine`?m(880,.5,`sine`,.18*r,`sfx`,520):e===`sniff`?h(.09,`highpass`,2200,.8,.18*r,`sfx`):h(.12,`bandpass`,720,1.1,.4*r,`sfx`)}else e===`alert`?(m(660,.38,`sine`,.3*r,`sfx`,420),m(990,.2,`sine`,.12*r,`sfx`,700)):e===`hiss`?h(.45,`highpass`,3600,.6,.4*r,`sfx`):e===`purr`?m(58,.9,`triangle`,.28*r,`sfx`,52):e===`growl`?m(140,.6,`sawtooth`,.22*r,`sfx`,110):m(720,.42,`sine`,.3*r,`sfx`,430)}function _(e=`dirt`,t=!1){if(!r.steps)return;let n=r.steps*(t?.08:.16);h(.07,`lowpass`,e===`wood`?900:e===`stone`?1400:600,.9,n,`sfx`),e===`wood`&&Math.random()<.18&&m(320+Math.random()*120,.09,`triangle`,.05*r.steps,`sfx`,240)}function v(){m(150+Math.random()*90,.5+Math.random()*.4,`sawtooth`,.05,`ambient`,90)}function y(e,t){m(e,t,`sine`,.1,`sfx`)}function b(){m(1200,.05,`square`,.12,`sfx`)}function x(){h(.5,`bandpass`,1400,.8,.4,`sfx`),m(520,.6,`sawtooth`,.22,`sfx`,90),m(740,.5,`square`,.12,`sfx`,130)}function S(){let e=f(),t=e.currentTime,r=e.createBufferSource();r.buffer=i;let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.setValueAtTime(900,t),a.frequency.exponentialRampToValueAtTime(2200,t+.5),a.Q.value=2;let o=e.createGain();if(o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(1.1,t+.03),o.gain.exponentialRampToValueAtTime(1e-4,t+1.3),r.connect(a).connect(o).connect(n.sfx),r.start(t),r.stop(t+1.4),m(320,1.1,`sawtooth`,.5,`sfx`,120),typeof speechSynthesis<`u`)try{let e=new SpeechSynthesisUtterance(`ааааааа`);e.lang=`ru-RU`,e.pitch=.4,e.rate=.85,e.volume=1,speechSynthesis.cancel(),speechSynthesis.speak(e)}catch{}}function C(){if(!e||o)return;let t=e,r=t.createGain();r.gain.value=1e-4,r.gain.exponentialRampToValueAtTime(.5,t.currentTime+.6),r.connect(n.music);let i=t.createOscillator();i.type=`sawtooth`,i.frequency.value=55;let a=t.createGain();a.gain.value=.5;let c=t.createOscillator();c.frequency.value=2.2;let l=t.createGain();l.gain.value=.35,c.connect(l).connect(a.gain);let u=t.createBiquadFilter();u.type=`lowpass`,u.frequency.value=320,i.connect(u).connect(a).connect(r),i.start(),c.start(),s=window.setInterval(()=>{m(52,.18,`sine`,.5,`sfx`,40),window.setTimeout(()=>m(46,.14,`sine`,.35,`sfx`,38),180)},700),o={gain:r,nodes:[i,c],timer:s}}function w(){if(o&&e){o.gain.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+.5);for(let t of o.nodes)`stop`in t&&t.stop(e.currentTime+.6);window.clearInterval(o.timer),s=void 0,o=void 0}}function T(e){let t=f();if(a.length)return;l=e;let r=t.createBufferSource();r.buffer=i,r.loop=!0;let o=t.createBiquadFilter();o.type=`lowpass`,o.frequency.value=420+e*90;let s=t.createGain();s.gain.value=1e-4,s.gain.exponentialRampToValueAtTime(.16,t.currentTime+3),r.connect(o).connect(s).connect(n.ambient),r.start(),a=[r,o,s];let u=[110,98,82][Math.min(2,e-1)],d=t.createOscillator();d.type=`sine`,d.frequency.value=u;let p=t.createGain();p.gain.value=1e-4,p.gain.exponentialRampToValueAtTime(.06,t.currentTime+4),d.connect(p).connect(n.music),d.start();let m=t.createOscillator();m.type=`sine`,m.frequency.value=u*1.5;let g=t.createGain();g.gain.value=.02,m.connect(g).connect(n.music),m.start(),a.push(d,p,m,g),c=window.setInterval(()=>{Math.random()<.5?v():Math.random()<.3&&h(.3,`bandpass`,1800,.5,.04,`ambient`)},6e3)}function E(){if(e){for(let e of a)`stop`in e&&e.stop(),`disconnect`in e&&e.disconnect();a=[],window.clearInterval(c),w()}}let D;function O(){if(f(),D)return;let e=[440,554,659,880,659,554,494,659],t=[110,110,165,147,110,110,165,196],n=0,r=()=>{let r=e[n%e.length];m(r,.16,`triangle`,.11,`music`),m(r*.5,.18,`square`,.035,`music`),n%2==0&&m(t[Math.floor(n/2)%t.length],.28,`sine`,.12,`music`),n%4==0&&m(72,.12,`sine`,.18,`music`,42),n%4==2&&h(.05,`highpass`,5200,.8,.035,`music`),n++};r(),D=window.setInterval(r,190)}function ee(){window.clearInterval(D),D=void 0}function k(t){if(!e||u)return;let n=new Audio(`/nikita-horror/assets/audio/cycle`+t+`.mp3`);n.loop=!0,n.volume=r.music*r.master,n.play().catch(()=>{}),u=n}function A(e=!0){if(!u)return;let t=u;if(u=void 0,!e){t.pause();return}let n=t.volume,r=performance.now(),i=window.setInterval(()=>{let e=Math.max(0,Math.min(1,(performance.now()-r)/900));t.volume=n*(1-e),e>=1&&(window.clearInterval(i),t.pause())},50)}function j(){let e=f();if(d)return;let t=e.createGain();t.gain.value=1e-4,t.gain.exponentialRampToValueAtTime(.12,e.currentTime+.5),t.connect(n.sfx);let r=e.createOscillator();r.type=`sawtooth`,r.frequency.value=46;let a=e.createOscillator();a.frequency.value=9;let o=e.createGain();o.gain.value=5,a.connect(o).connect(r.frequency);let s=e.createBiquadFilter();s.type=`lowpass`,s.frequency.value=220,r.connect(s).connect(t),r.start(),a.start();let c=e.createBufferSource();c.buffer=i,c.loop=!0;let l=e.createBiquadFilter();l.type=`lowpass`,l.frequency.value=160;let u=e.createGain();u.gain.value=.05,c.connect(l).connect(u).connect(n.sfx),c.start(),d={nodes:[r,a,c],engine:r,wobble:a,gain:t,timer:window.setInterval(()=>{Math.random()<.5&&h(.05,`highpass`,3e3,1,.02,`sfx`)},900)}}function M(){d&&e&&(d.gain.gain.exponentialRampToValueAtTime(.16,e.currentTime+1),d.engine.frequency.linearRampToValueAtTime(58,e.currentTime+2),d.wobble.frequency.linearRampToValueAtTime(11,e.currentTime+2))}function N(){if(!d||!e)return;let t=e,n=d;d=void 0,n.gain.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.8),window.clearInterval(n.timer),window.setTimeout(()=>{for(let e of n.nodes)try{e.stop()}catch{}},900),m(300,.2,`square`,.05,`sfx`,120)}function te(e,t=0,i){if(e===`muffled`){let e=.12*r.steps*Math.max(0,1-t/12)**1.4;e>.002&&h(.15,`lowpass`,360,.6,e,`sfx`);return}if(e===`footfall`){let e=.23*r.steps*Math.max(0,1-t/12)**1.4;if(e<.002)return;i===`asya`?h(.21,`bandpass`,1700,.7,e*.55,`sfx`):(m(i===`busya`?104:135,.1,`sine`,e*.68,`sfx`,53),h(.108,`lowpass`,550,.71,e,`sfx`),i===`owl`&&h(.047,`highpass`,3300,.51,e*.29,`sfx`));return}if(i===`owl`){m(e===`stunned`?470:328,.42,`sine`,.17,`sfx`,180),window.setTimeout(()=>m(221,.48,`sine`,.1,`sfx`,169),240);return}let a=f();if(a.state===`running`)switch(e){case`drink`:{let t=new Audio(`/nikita-horror/assets/audio/`+e+`.mp3`);a.createMediaElementSource(t).connect(n.sfx),t.play().catch(e=>console.warn(`Goat audio`,e));break}case`cloth`:h(.24,`bandpass`,980,.8,.084,`sfx`);break;case`horn`:m(73,2,`sine`,.12,`ambient`,68),m(110,1.8,`sine`,.06,`ambient`,102);break;case`step`:_(`dirt`);break;case`step_wood`:_(`wood`);break;case`step_stone`:_(`stone`);break;case`distant_step`:_(`dirt`,!0);break;case`creak`:m(135,.9,`sawtooth`,.04,`sfx`,82),h(.6,`bandpass`,380,1,.05,`sfx`);break;case`light_pop`:h(.08,`highpass`,2600,1,.05,`sfx`),m(110,.35,`square`,.025,`sfx`,55);break;case`crate_open`:m(180,.5,`sawtooth`,.08,`sfx`,120),h(.35,`bandpass`,900,1,.1,`sfx`);break;case`crate_close`:h(.25,`lowpass`,500,.8,.3,`sfx`),m(90,.25,`triangle`,.25,`sfx`,60);break;case`install`:m(420,.12,`square`,.12,`sfx`,300);break;case`engine`:m(70,1,`sawtooth`,.35,`sfx`,110);break;case`escape`:m(330,.6,`triangle`,.25,`sfx`,660);break;case`caught`:g(`growl`,i??`busya`,t);break;case`tick`:b();break;case`stinger`:x();break;case`scream`:S();break;case`chase_start`:C();break;case`car_start`:j();break;case`car_drive`:M();break;case`car_stop`:N();break;case`music_start`:k(l);break;case`music_stop`:A();break;case`finale_start`:O();break;case`finale_stop`:ee();break;case`chase_stop`:w();break;case`hunter_alert`:g(`alert`,i??`busya`,t);break;case`hunter_check`:g(i===`asya`?`hiss`:`sniff`,i??`busya`,t);break;case`hunter_lost`:g(`whine`,i??`busya`,t);break;case`stunned`:g(i===`asya`?`purr`:`whine`,i??`busya`,t);break;case`meow`:g(`meow`,`asya`,t);break;case`bark`:g(`bark`,`busya`,t);break;case`pickup`:h(.125,`highpass`,2100,.4,.06,`sfx`),m(613,.16,`triangle`,.1,`sfx`,821);break;case`rail`:m(392,1,`triangle`,.24,`sfx`,370),m(494,.85,`triangle`,.16,`sfx`,465);break;case`tunnel`:h(1.2,`bandpass`,540,1,.19,`sfx`),m(78,1,`sine`,.32,`sfx`,35);break;case`receipt`:m(1080,.28,`sine`,.16,`sfx`,1540),h(.34,`highpass`,2100,.4,.06,`sfx`);break;case`hide`:m(130,.4,`sine`,.18,`sfx`,55),h(.23,`lowpass`,700,.4,.09,`sfx`);break;case`search`:m(255,.56,`triangle`,.12,`sfx`,162);break;case`click`:m(600,.05,`square`,.08,`sfx`);break;default:m(440,.1,`sine`,.1,`sfx`)}}let P=100,ne=0,re=0,ie=!0;function ae(t){let a=e;if(!a||a.state!==`running`)return;let o=a.currentTime,s=t<P;if(P=t,s&&(re=o+1.1+3*(1-t/100)),o>=re){ie=!0;return}if(o<ne&&!(t===0&&s))return;let c=1-t/100,l=((ie?.48:.64)-c*.23)*(.94+Math.random()*.12),u=a.createBufferSource(),d=a.createBiquadFilter(),f=a.createGain();u.buffer=i,d.type=`bandpass`,d.Q.value=.82;let p=(ie?930:510)+c*160+Math.random()*65;d.frequency.setValueAtTime(p,o),d.frequency.exponentialRampToValueAtTime(p*(ie?1.32:.58),o+l);let m=r.breath*.8*(.09+.37*c*c)*(ie?.8:1)*(t===0?1.45:1)*Math.min(1,re-o);if(f.gain.setValueAtTime(0,o),f.gain.linearRampToValueAtTime(m,o+l*.29),f.gain.linearRampToValueAtTime(m*.68,o+l*.58),f.gain.linearRampToValueAtTime(0,o+l),!ie&&c>.32){let e=a.createOscillator(),t=a.createGain();e.type=`triangle`,e.frequency.setValueAtTime(102+c*34+Math.random()*8,o),e.frequency.exponentialRampToValueAtTime(77+c*14,o+l),t.gain.setValueAtTime(0,o),t.gain.linearRampToValueAtTime(.034*c,o+l*.2),t.gain.linearRampToValueAtTime(0,o+l*.88),e.connect(t).connect(f),e.start(o),e.stop(o+l)}u.connect(d).connect(f).connect(n.sfx),u.start(o,Math.random(),l),ne=o+l+(ie?.045:.28-.18*c),ie=!ie}function oe(e){let t=f(),r=t.createStereoPanner(),i=t.createOscillator(),a=t.createGain();r.pan.value=e,i.frequency.value=480,a.gain.value=.12,a.gain.exponentialRampToValueAtTime(.001,t.currentTime+.4),i.connect(a).connect(r).connect(n.sfx),i.start(),i.stop(t.currentTime+.4)}function se(e,t){e<.04||(h(.48,t?`bandpass`:`highpass`,t===1?950:t===2?3100:2300,.55,.064*e,`ambient`),t===2&&m(1320+Math.random()*580,.052,`sine`,.013*e,`ambient`,800),t===1&&h(.06,`lowpass`,530,1,.08*e,`ambient`))}function ce(t){if(!e||e.state!==`running`||!r.ambient||!r.master)return;let n=t?.36:1;h(.61,`lowpass`,640,.62,.32*n,`ambient`),h(1.95,`lowpass`,164,1.3,1.12*n,`ambient`),m(72,1.65,`sine`,.085*n,`ambient`,37)}return{stereo:oe,rain:se,thunder:ce,breathe:ae,start:f,play:te,beep:y,setVolumes:p,ambientStart:T,ambientStop:E,startChase:C,stopChase:w,startMusic:k,stopMusic:A,level:()=>l}}var gm={Low:{resolution:.68,shadow:0,distance:25},Medium:{resolution:.95,shadow:512,distance:32},High:{resolution:1.25,shadow:1024,distance:38},Ultra:{resolution:1.55,shadow:2048,distance:43}},_m=[`Ферма`,`Побережье у дома БК и ДК`,`Лес · Кордон 17`,`Магнуз`],vm=`nikita-horror-save-v2`,ym=`nikita-horror-save-v1`,bm=matchMedia(`(pointer: coarse)`).matches;function xm(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return(t>>>0).toString(36)}function Sm(e){if(!(!e||e.length>32768))try{let t=JSON.parse(e);if(typeof t?.payload!=`string`||t.check!==xm(t.payload))return;let n=JSON.parse(t.payload);if(n&&typeof n==`object`&&!Array.isArray(n)&&Number.isInteger(n.completed)&&n.completed>=0&&n.completed<=3&&typeof n.profile==`string`)return n}catch{return}}function Cm(){try{let e=Sm(localStorage.getItem(vm))??Sm(localStorage.getItem(vm+`.backup`));if(e)return e;let t=localStorage.getItem(ym);if(t&&t.length<=32768)return{...JSON.parse(t),wallet:void 0}}catch{return{}}return{}}var wm=Cm(),Tm=!!wm.introSeen,Em=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?Math.min(r,Math.max(n,e)):t,Dm=[`sprint`,`crouch`,`dart`,`decoy`,`discard`],Om=Array.isArray(wm.actionOrder)&&wm.actionOrder.length===Dm.length&&Dm.every(e=>wm.actionOrder.includes(e)),km=uf(wm.records),Am=(e,t)=>typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<=t?e:0,Z={film25:wm.film25!==!1,clues25:Am(wm.clues25,511),ends25:Am(wm.ends25,15),vertical:Em(wm.vertical,1,.4,2),fov:Em(wm.fov,67,55,90),autoRun:wm.autoRun===!0,clock23:wm.clock23===!0,reticle:Em(wm.reticle,5,3,12),ring:wm.ring===!0,mint:wm.mint===!0,third23:wm.third23===!0,actionOrder:Om?wm.actionOrder:[...Dm],profile:typeof wm.profile==`string`&&Object.hasOwn(gm,wm.profile)?wm.profile:bm?`Low`:`High`,nightmare:wm.nightmare===!0,captions:wm.captions===!0,daily:wm.daily===!0,breath:Em(wm.breath,1,0,1),steps:Em(wm.steps,1,0,1),opacity:Em(wm.opacity,1,.35,1),leftHand:wm.leftHand===!0,doubleRun:wm.doubleRun===!0,hints:wm.hints!==!1,gentle:wm.gentle===!0,volume:Em(wm.volume,.8,0,1),music:Em(wm.music,.55,0,1),voices:Em(wm.voices,Em(wm.effects,.8,0,1),0,1),effects:Em(wm.effects,.8,0,1),ambient:Em(wm.ambient,.6,0,1),musicOn:wm.musicOn!==!1,effectsOn:wm.effectsOn!==!1,ambientOn:wm.ambientOn!==!1,mouse:Em(wm.mouse,1,.35,2.5),touch:Em(wm.touch,1,.35,2.5),touchSize:Em(wm.touchSize,1,.8,1.2),minimap:typeof wm.minimap==`boolean`?wm.minimap:!bm,keys:{...Rp}};for(let e of Object.keys(Rp))typeof wm.keys?.[e]==`string`&&/^[A-Za-z][A-Za-z0-9]{1,24}$/.test(wm.keys[e])&&(Z.keys[e]=wm.keys[e]);var jm=Math.floor(Em(wm.tokens,0,0,99999)),Mm=Math.floor(Em(wm.completed,0,0,3)),Nm=(e,t)=>Math.floor(Em(wm.wallet?.[e],0,0,t)),Pm={fat:Nm(`fat`,99999),skin:Nm(`skin`,7),owned:Nm(`owned`,127),worn:Nm(`worn`,7),seen:Nm(`seen`,7),free:Nm(`free`,Date.now()+3e5)};Pm.worn&=Pm.seen|4|(Mm>=2?3:Mm),Vf(Pm.worn),Pm.owned&1<<Pm.skin-1||(Pm.skin=0);function Fm(){jm>=10&&Pm.free<=Date.now()&&(jm-=10,Pm.free=Date.now()+3e5)}Fm();var Im=[0,1,2].map(e=>Array.isArray(wm.notes)&&wm.notes.includes(e)),Lm=[0,1,2].map(e=>Array.isArray(wm.perfect)&&wm.perfect[e]===!0);Lm.some(Boolean)&&(Pm.owned|=32);var Rm=Math.floor(Em(wm.currentNight,Math.min(Mm+1,3),1,3));Rm=Math.min(Rm,Math.min(Mm+1,3));var zm=Math.min(Mm+1,3);function Bm(){try{let e=sessionStorage.getItem(`cycle-choice`);if(Mm<3)return null;let t=e;return t&&[`0`,`1`,`2`,`random`,`all`].includes(t)?t:null}catch{return null}}var Vm=Bm(),Q=Vm?4:Rm,Hm=Vm===`all`,Um=Q===3?pf:ff[Q===4?Math.floor(Vm===`random`?Math.random()*3:Em(Number(Vm),0,0,2)):Q-1],Wm=Q===4?Math.trunc(Em(Number(sessionStorage.getItem(`shift20`)),0,0,9999)):0;sessionStorage.removeItem(`shift20`);var Gm=Math.floor(Date.now()/864e5),Km=Z.daily?Gm:1+Math.floor(Math.random()*0x7ffffffd),qm=im(wm.history,Q,(Hm?`Буся и Ася`:Um.name)+(Z.nightmare?` · Кошмар`:``)+(Wm?` · сверхурочно`:``)),Jm=!1,Ym;document.title=`Ночь `+Q+` · `+_m[Q-1];var Xm=Object.entries({forward:`Вперёд`,left:`Влево`,back:`Назад`,right:`Вправо`,sprint:`Бег`,crouch:`Присесть`,interact:`Действие`,dart:`Атака`,view:`Вид`});function Zm(){try{let e=JSON.stringify({...Z,records:km.data,introSeen:Tm,completed:Mm,wallet:Pm,currentNight:Rm,notes:Im.flatMap((e,t)=>e?[t]:[]),perfect:Lm,tokens:jm,history:qm.save()}),t=localStorage.getItem(vm);if(t&&Sm(t)&&JSON.parse(t).payload!==e)try{localStorage.setItem(vm+`.backup`,t)}catch{}localStorage.setItem(vm,JSON.stringify({payload:e,check:xm(e)}));try{localStorage.removeItem(ym)}catch{}return!0}catch{return!1}}Zm();var Qm=document.querySelector(`#app`);Qm.innerHTML=`
  <canvas id="farm-view" tabindex="0" aria-label="Игровая сцена от первого лица"></canvas>
  <div class="night-falloff" aria-hidden="true"></div>
  <header class="farm-hud" hidden>
    <div><h1>Ночь ${Q}. ${_m[Q-1]}</h1><p id="clock23-time" hidden></p><p id="night-timer"></p><p id="inventory"></p><p id="shelter-way" style="color:#85ffbe;font-weight:bold" hidden></p><p id="cargo" hidden></p></div>
    <div class="farm-options">
      <output id="telemetry" aria-label="Частота кадров и интервал кадра"></output>
      <canvas id="night-map" width="150" height="100" aria-label="Карта местности"></canvas>

    </div>
  </header>
  <div id="relay-pad" hidden aria-label="Замок реле">
    <output></output><button>1</button><button>2</button><button>3</button>
  </div>
  <div id="inventory-panel" class="inventory-panel" aria-label="Инвентарь" hidden></div>
  <div id="countdown" class="countdown" role="status" hidden></div>
  <div class="night-bars" hidden>
    <div class="night-bar night-health" aria-label="Здоровье"><span id="health-fill"></span><b id="health-text">2</b></div>
    <div class="night-bar night-stamina" aria-label="Выносливость"><span id="stamina-fill"></span><b id="stamina-text">100</b></div>
  </div>
  <div class="farm-reticle" aria-hidden="true"></div>
  <div class="night-damage" aria-hidden="true"></div>
  <div id="rotate">↻　Поверните телефон горизонтально</div>
  <div id="scare" class="scare" aria-hidden="true"><img src="assets/scare/nikita-face.png" alt=""><b id="hunt-title" hidden>Охота началась…</b></div>
  <output id="direction20" hidden></output><p id="subtitle" class="subtitle" role="status" hidden></p>
  <p id="prompt" class="farm-prompt" role="status" hidden></p>
  <p id="feedback" role="status" hidden></p>
  <button id="exit-hide" hidden>Выйти из укрытия</button>
  <div class="farm-touch" aria-label="Сенсорное управление">
    <div id="stick-zone"><button id="joystick" aria-label="Движение"><span></span></button></div>
    <button id="pause-touch" aria-label="Пауза и настройки"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="7" stroke-width="3"/><circle cx="12" cy="12" r="2"/><path stroke-width="3" d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></svg></button>
    <button id="rear23" aria-label="Удерживай, чтобы оглянуться">↶</button>
    <button id="view" aria-label="Сменить вид">Вид</button>
    <div class="farm-actions">
      <button id="sprint">Бег</button><button id="crouch" aria-label="Присесть" aria-pressed="false">Сесть</button>
      <button id="dart" ${Q===3?`style="display:none"`:``} aria-label="Атака">◎</button><button id="decoy" ${Q>2?`style="display:none"`:``}>Шаги</button><button id="discard" aria-label="Бросить">Сброс</button><button id="interact">Действие</button>
    </div>
  </div>
  <div id="loading" class="loading" role="status" aria-live="polite">
    <h2>Nikita Horror</h2>
    <p id="loading-step">Загрузка движка…</p>
    <div class="loading-track"><span id="loading-fill"></span></div>
    <p class="loading-note">Если потерял след, проверь мастерскую.</p>
  </div>
  <div id="farm-start" class="farm-start" hidden>
    <section aria-labelledby="game-title">
      <h1 id="game-title">Nikita<br>Horror</h1>
      <p id="menu-description">Три ночи и «День сурка». · Жетоны: ${jm}</p>
      <div class="night-picker" role="group" aria-label="Выбор ночи">
        ${[1,2,3].map(e=>`<button type="button" data-night="`+e+`"`+(e>zm?` disabled aria-disabled="true"`:``)+` class="`+(e===Q?`is-current`:``)+(e<=zm&&e<=Mm?` is-done`:``)+(e<=zm&&Lm[e-1]?` is-perfect`:``)+`" aria-pressed="`+(e===Q)+`" aria-label="Ночь `+e+` · `+_m[e-1]+(e>zm?`, закрыто`:e<=zm&&e<=Mm?`, пройдена`:``)+`"><b>Ночь `+e+`</b><span>`+_m[e-1]+`</span><small>`+(e>zm?`Закрыто`:e<=zm&&Lm[e-1]?`Без царапин`:e<=zm&&e<=Mm?`Пройдена`:`Доступна`)+`</small></button>`).join(``)}
      </div>
      <p id="secret-progress" class="secret-progress" ${Im.some(Boolean)?``:`hidden`}>Записки: ${Im.filter(Boolean).length}/3</p>
      <div id="collection" hidden><h2>Предметы</h2>
      <canvas id="medal" width="512" height="512"></canvas>
      <h3>Жетон «03:00» · ×${jm}</h3>
      <p>Портрет того, кто снова вышел за газировкой. Иногда в золотом сундуке вместо пыли остаётся этот жетон. Он сохраняется между ночами и не занимает слот.</p>
      <p>Потяни мышью или пальцем, чтобы повернуть.</p><button id="leave-items">В меню</button></div>
      <div id="menu-actions"  class="night-menu">
        <button id="new-game">Начать</button><button id="resume" ${Mm>0&&Mm<3?``:`hidden`}>Продолжить</button>
        <button id="shop">Магазин</button><button id="roster">Искатели</button>
        <button id="items" ${jm?``:`hidden`}>Предметы</button><button id="cycle"  ${Mm<3?`hidden`:``}>День сурка</button><button id="open-settings">Настройки</button>
        <a class="telegram" href="https://t.me/boshda" target="_blank" rel="noopener noreferrer" aria-label="Telegram автора"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.7 3.3 2.9 10.5c-1 .4-1 1 .1 1.3l4.8 1.5 1.8 5.5c.2.7.4.9 1 .4l2.7-2.6 5.3 3.9c1 .5 1.7.2 1.9-.9l3.4-15.2c.2-1-.4-1.5-1.2-1.1ZM9.7 13.9l9.3-5.9-7.6 6.9-.3 3.1-1.4-4.1Z"/></svg></a>
      </div>
      <div id="loop" hidden><h2>День сурка</h2><p>03:00 · Магнуз снова открыт. Кто выйдет на смену?</p>
        <div class="night-menu">${[...ff.map(e=>e.name),`Случайный`,`Буся и Ася`].map((e,t)=>`<button data-cycle="`+t+`">`+e+`</button>`).join(``)}
        <button id="loop-back">В меню</button></div></div>
      <div id="story" hidden></div>
      <div id="controls-screen" hidden>
        <h2>Управление</h2>
        <p>Удерживай Z / X, чтобы выглянуть от первого лица. Если назначить на них другое действие, наклон отключится.</p>
        <div class="controls-grid">
          ${Xm.map(([e,t])=>`<label>`+t+`<button type="button" data-bind="`+e+`"></button></label>`).join(``)}
        </div>
        <div class="controls-actions">
          <button id="controls-reset">Сбросить клавиши</button>
          <button id="controls-done">Продолжить</button>
        </div>
      </div>
      <div id="briefing" hidden>
        <h2>Ночь ${Q}. ${_m[Q-1]}</h2>
        <canvas id="cast-canvas" class="cast-canvas" width="560" height="300" aria-label="Представление искателя"></canvas>
        <p id="cast"></p>
        <p>${Q===1?`Соберите «Альфу», заправьте трактор или заберите ключ у оглушённой Буси и откройте западную калитку.`:Q===2?`Вызови катер одним из двух сигналов. Дай свет маяком на западе или верни голос колоколу на востоке. Дождись катера и садись с края причала № 1. Ася слышит сигнал.`:Q===3?`Через `+(Z.nightmare?20:45)+` секунд выйдет Пердосрюк. Он слышит бег и видит далеко в стороны. За деревьями двигайся шагом. Иди налево по тропе к задней двери машины. У реле вводи код с записи. Люк в земле можно обойти. Открой багажник и послушай запись. На кордон пропускают только после сеанса связи.`:`Батарея и ключ за дальними рядами. Включи кассу. Время откатится. Пробей чек у торцов рядов в указанном порядке и открой служебную дверь.`}</p>
        <details class="secret-guide"><summary>Заметки Никиты · что можно проверить</summary>
          <p>Золотой сундук открывается один раз за ночь. В одном из десяти случаев внутри жетон.</p>
          <p>${Q===1?`Ящик с полосами открывается ключом с меткой. Внутри — `+[`арбалет`,`пистолет для усыпления`,`сигнальный фонарь`][Q-1]+`. `:``}${[`Ищи раму «Альфы» у восточного склада. В мастерской есть бутылка. Если всё плывёт, подойди к кормушке и пять раз нажми действие за шесть секунд. За низким лазом у южной ограды кто-то жуёт сено. Пригнись у входа в «Сенька Бабкаёб». Погладь козу. Под ногами люк в мастерскую. Собери шесть деталей «Альфы», заправь трактор, забери ключ у южной двери мастерской и прогрей двигатель 12 секунд или забери ключ у оглушённой Буси и открой калитку.`,`Справа от старта, рядом с лодочной, есть навес с тюками. Присядь и пролезь под балкой со стороны моря. За прилавком барыга. Действие — поговорить, клавиша на кнопке «Лавка» — купить бинт или схему. Покупки необязательны. Дом с радио больше не защищает. Выбери один путь. Отключи зарядку у электрика, возьми аккумулятор в лодочной и отнеси на маяк. Или возьми фал в лодочной, прочти журнал на контейнере 03, закрепи фал и ударь в колокол указанное число раз с интервалом в секунду. Иди на конец причала 01 и сядь на катер.`,`1. От места появления иди налево к зелёной машине. 2. Открой багажник и включи магнитофон. Запомни три цифры. 3. Найди люк Б-17. На стене рядом нажми кнопки с этими цифрами по порядку. 4. Возьми катушку за открытой дверью. 5. Справа от главной тропы найди высокую деревянную вышку. Вставь катушку в приёмник под ней. Нажми действие ещё четыре раза, пока не будет 92 МГц. 6. Пройди в домик за вышкой и включи рацию на столе. 7. Вернись на главную тропу и иди к шлагбауму. Нажми кнопку на правом столбике, дождись подъёма и пройди вперёд. Это выход. Бункер исследовать необязательно.`,`Касса вернёт тебя ко входу. На соседней кассе смотри запись прошлой петли. На торцах рядов 01, 04 и 06 есть считыватели. Следуй порядку в чеке. Ошибка сбросит отметки, но оставит ключ. После трёх отметок иди к служебной двери.`][Q-1]}</p></details>
        <p id="control-hint"  class="farm-keyboard"></p>
        <p class="farm-gestures">Слева движение, справа обзор. ${Q===3?`После подготовки время не ограничено.`:`Кнопка «Атака» использует найденный заряд.`}</p>
        <p id="load-status" role="status">Подготовка локации…</p>
        <label><input type="checkbox" id="practice23"> Тренировка без охоты, таймера и наград</label>
        <button id="enter-farm" disabled>Начать ночь</button>
      </div>
      <div id="result" hidden>
        <h2 id="result-title"></h2><p id="result-text"></p>
        <button id="result-primary"></button><button id="result-menu">В меню</button>
      </div>
      <div id="finale" hidden>
        <div class="finale-caption"><b id="finale-title">Никита на свободе</b><span id="finale-text">Три ночи позади. Пора домой.</span></div>
        <button id="finale-skip">Пропустить</button>
      </div>
      <form id="settings" hidden>
        <header class="settings20"><h2>Настройки</h2><button type="submit">Готово</button></header>
        <details class="prefs20" id="book23"><summary>Достижения и статистика</summary><section id="medals23"></section></details>
        <details class="prefs20"><summary>Камера и прицел</summary>
          <small>Удерживай R или ↶, чтобы оглянуться на бегу. Вид от третьего лица запоминается.</small>
          <label>Угол обзора <input id="fov" type="range" min="55" max="90"></label>
          <label>Чувствительность по вертикали <input id="vertical" type="range" min=".4" max="2" step=".05"></label>
          <label>Размер прицела <input id="reticle" type="range" min="3" max="12"></label>
          <label>Прицел кольцом <input id="ring" type="checkbox"></label>
          <label>Мятный прицел <input id="mint" type="checkbox"></label>
          <label>Секундомер <input id="clock23" type="checkbox"></label>
          <label>Бег при полном наклоне джойстика вперёд <input id="autoRun" type="checkbox"></label>
        </details>
        <details class="prefs20"><summary>Управление и доступность</summary>
          <label>Сторона шагов искателя <input id="captions" type="checkbox"></label>
          <label>Джойстик справа <input id="leftHand" type="checkbox"></label>
          <div class="order20" id="order20"></div><button type="button" id="reset20">Сбросить порядок кнопок</button>
          <label>Двойной наклон вперёд для бега <input id="doubleRun" type="checkbox"></label>
          <label>Видимость кнопок <input id="opacity" type="range" min=".35" max="1" step=".05"></label>
          <label>Подсказки после 90 секунд <input id="hints" type="checkbox"></label>
          <label>Смягчить вспышки и качание <input id="gentle" type="checkbox"></label>
          <small>Поменяй кнопки местами, перетащив одну на другую. Озвучка Никиты временная, синтезированная.</small>
          <label>Дыхание <input id="breath" type="range" min="0" max="1" step=".05"></label>
          <label>Шаги <input id="steps" type="range" min="0" max="1" step=".05"></label>
          <button type="button" id="stereoL">◀ Левый</button> <button type="button" id="stereoR">Правый ▶</button>
        </details>
        <details class="prefs20" id="case25"><summary>Дело №17 · улики и концовки</summary><section></section></details>
        <details class="prefs20" id="archive20"><summary>Журнал, повторы и сохранение</summary>
          <output id="ready20"></output>
          <label>Кошмар · дальние тайники и редкие подсказки <input id="nightmare" type="checkbox"></label>
          <label>Задание дня · пройди ночь без урона <input id="daily" type="checkbox"></label>
          <p>Общая расстановка №${Gm} · смена в 00:00 UTC. Изменение перезапустит меню.</p>

          <button type="button" id="export20">Экспорт</button>
          <label>Импорт JSON <input type="file" id="import20" accept=".json"></label>
          <button type="button" id="intro20" ${Tm?``:`hidden`}>Предыстория</button>
          <button type="button" id="ending20" ${Mm<3?`hidden`:``}>Финал</button>
          <div id="runs20"></div>
        </details>
        <label>Фото жетона <input id="coin-image" type="file" accept="image/png,image/jpeg,image/webp"></label>
        <label ${bm?`hidden`:``}>Киноэффекты · High / Ultra <input id="film25" type="checkbox"></label>
        <label>Графика <select id="menu-profile">
          ${Object.keys(gm).map(e=>`<option>`+e+`</option>`).join(``)}
        </select></label>
        <label>Общая громкость <input id="volume" type="range" min="0" max="1" step=".05"></label>
        <label>Музыка <input id="music" type="range" min="0" max="1" step=".05"></label>
        <label>Голоса <input id="voices" type="range" min="0" max="1" step=".05"></label>
        <label>Звуковые эффекты <input id="effects" type="range" min="0" max="1" step=".05"></label>
        <label>Окружение <input id="ambient" type="range" min="0" max="1" step=".05"></label>
        <label>Музыка включена <input id="musicOn" type="checkbox"></label>
        <label>Редкая Ася <input type="file" id="asya-file" accept="audio/*"></label>
        <label>Потрачено <input type="file" id="loss-file" accept="audio/*"></label>
        <label>Звуки включены <input id="effectsOn" type="checkbox"></label>
        <label>Окружение включено <input id="ambientOn" type="checkbox"></label>
        <label>Чувствительность мыши <input id="mouse" type="range" min=".35" max="2.5" step=".05"></label>
        <label>Чувствительность жестов <input id="touch" type="range" min=".35" max="2.5" step=".05"></label>
        <label>Размер сенсорных кнопок <input id="touchSize" type="range" min=".8" max="1.2" step=".05"></label>
        <label>Мини-карта <input id="minimap" type="checkbox"></label>
        <fieldset>
          <legend>Клавиши</legend>
          ${Xm.map(([e,t])=>`<label>`+t+`<button type="button" data-bind="`+e+`"></button></label>`).join(``)}
        </fieldset>

        <button type="button" id="quit-night" hidden>Выйти в меню</button>
      </form>
    </section>
  </div>
  <div id="note" class="note-sheet" role="dialog" aria-modal="false" aria-labelledby="note-title" hidden>
    <article>
      <h2 id="note-title"></h2>
      <p id="note-text"></p>
      <button id="note-close" type="button">Закрыть</button>
    </article>
  </div><aside id="cue25"></aside><dialog id="verdict25"></dialog>`;var $=e=>Qm.querySelector(`#`+e),$m=$(`farm-start`),eh=()=>Vp.map((e,t)=>t<3?Im[t]:!!(Z.clues25&1<<t)),th=$(`case25`);th.ontoggle=()=>{let e=eh(),t=(e,t,n)=>n?`<details><summary>✓ `+e+`</summary><p>`+t+`</p></details>`:`<p>○ `+e+`</p>`;th.querySelector(`section`).innerHTML=`<h4>ВЫЗОВ · `+e.slice(0,6).filter(Boolean).length+`/6</h4>`+Vp.map(([n,r],i)=>(i===6?`<h4>ВОЗВРАТ · `+e.slice(6).filter(Boolean).length+`/3</h4>`:``)+t(n,r,e[i])).join(``)+`<h4>КОНЦОВКИ</h4>`+Hp.map(([e,n,r],i)=>t(Wp[i],n+` · `+e+`
`+r,!!(Z.ends25&1<<i))).join(``)};function nh(e){let t=$(`verdict25`);t.replaceChildren();let n=(e,n)=>{let r=document.createElement(e);return r.textContent=n,t.append(r),r};if(t.oncancel=t=>{e===void 0&&t.preventDefault()},e===void 0){n(`header`,`МАГНУЗ   /   КАССА 03   /   03:00`),n(`h2`,`Входящий вызов`),n(`p`,`На телефоне имя Лёхи. В динамике два свистка. Под ладонью шуршит чек. На этот раз ты помнишь, что будет дальше.`);let e=eh(),t=Gp(e);Up.forEach((r,i)=>{let a=i===1?e.slice(0,6):e.slice(6),o=n(`button`,r+(t[i]?``:` · `+(i===1?`улики `:`встречи `)+a.filter(Boolean).length+`/`+a.length));o.disabled=!t[i],o.onclick=()=>nh(i)})}else{Z.ends25|=1<<e,Zm();let[r,i,a]=Hp[e];n(`header`,`СМЕНА 17   /   `+i+`   /   ФИНАЛ 0`+(e+1)),n(`h2`,r),n(`p`,a),n(`button`,`Продолжить`).onclick=()=>t.close()}t.open||t.showModal(),t.scrollTop=0,t.querySelector(`button`)?.focus({preventScroll:!0})}var rh=new Date,ih=rh.getHours()===3&&rh.getMinutes()===0;function ah(){let e=rh.toDateString();if(!ih||sessionStorage.getItem(`ticket0300`)===e)return;let t=document.createElement(`dialog`);t.id=`ticket0300`,t.innerHTML=`<form method="dialog"><strong>МАГНУЗ</strong>
    КАССА 02　/　03:00<br>СМЕНА № 17
    <hr>ГАЗЯВА　　　　 × 1<br>ВОЗВРАТ　　　 −1<hr>
    ИТОГО　　　　 0 ₽<p>Никита, ты уже забирал этот чек. Завтра.</p>
    <button>Забрать чек</button></form>`,document.body.append(t),t.onclose=()=>{t.remove(),Mh.play(`receipt`)},t.showModal(),sessionStorage.setItem(`ticket0300`,e)}if(!sessionStorage.getItem(`warning10`)){let e=document.createElement(`dialog`);e.id=`warning10`,e.innerHTML=`<form method="dialog"><strong>Дисклеймер:</strong> если вы посмеялись с этой игры, вы реально ебанутый алкаш. Приятной игры!<button>Продолжить</button></form>`,document.body.append(e),e.onclose=()=>{sessionStorage.setItem(`warning10`,`1`),e.remove(),ah()},e.showModal()}var oh=$(`menu-actions`),sh=$(`loop`),ch=$(`story`),lh=$(`briefing`),uh=$(`controls-screen`),dh=$(`result`),fh=$(`finale`),ph=$(`finale-skip`),mh=$(`note`),hh=$(`note-close`),gh=$(`settings`);$(`coin-image`).onchange=async e=>{let t=e.target.files?.[0];if(t)try{let e=await createImageBitmap(t),n=document.createElement(`canvas`);n.width=n.height=384;let r=Math.min(e.width,e.height);n.getContext(`2d`).drawImage(e,(e.width-r)/2,(e.height-r)/2,r,r,0,0,384,384),e.close(),localStorage.setItem(`coin-portrait`,n.toDataURL(`image/jpeg`,.94)),location.reload()}catch{alert(`Не удалось сохранить фото. Попробуйте JPG или PNG.`)}};var _h=$(`menu-profile`),vh=$(`enter-farm`),yh=$(`telemetry`),bh=$(`prompt`),xh=$(`feedback`),Sh=$(`subtitle`),Ch=$(`countdown`),wh=$(`loading`),Th=$(`inventory-panel`),Eh=Qm.querySelector(`.farm-hud`),Dh=$(`night-map`),Oh=$(`game-title`),kh=$(`menu-description`),Ah=!1,jh=()=>{};_h.value=Z.profile;var Mh=hm(),Nh=new Audio(`/nikita-horror/assets/audio/menu.mp3`);Nh.loop=!0;var Ph=!1;function Fh(){Ph&&Z.musicOn?Nh.play().catch(()=>{}):Nh.pause()}document.addEventListener(`pointerdown`,()=>{Ph&&Nh.paused&&Fh()});var Ih=new Map,Lh=!1,Rh=e=>![`twig`,`chase`,`loss`].includes(e);function zh(e,t){if(Ih.set(e,t),Rh(e))for(let e of[`playing`,`pause`,`ended`,`error`])t.addEventListener(e,Vh)}function Bh(e){return Z.effectsOn?(Rh(e)?Z.voices:Z.effects)*Z.volume:0}function Vh(){let e=Lh||Array.from(Ih).some(([e,t])=>Rh(e)&&!t.paused&&!t.ended&&!t.error);for(let[e,t]of Ih)t.volume=Bh(e);Nh.volume=Z.music*Z.volume,Fh(),Mh.setVolumes({breath:Z.breath,steps:Z.steps,master:Z.volume,music:Z.musicOn?Z.music*(e?.3:1):0,sfx:Z.effectsOn?Z.effects:0,ambient:Z.ambientOn?Z.ambient:0})}Vh(),document.getElementById(`warning10`)||ah();var Hh=e=>{},Uh=mm(Th,e=>Hh(e));function Wh(e,t){Mh.beep(e,t)}var Gh=0;function Kh(e){if(e!==Gh&&(Gh=e,Ch.hidden=e===0,e>0)){let t=e===1?`СЕКУНДА`:e>=5?`СЕКУНД`:`СЕКУНДЫ`;Ch.textContent=e+` `+t,Ch.classList.remove(`is-pulse`),Ch.offsetWidth,Ch.classList.add(`is-pulse`)}}var qh=$(`collection`),Jh=!1;$(`items`).onclick=()=>{Yh(qh),Jh||=(Fp($(`medal`)),!0)},$(`leave-items`).onclick=()=>Yh(oh);function Yh(e){$(`archive20`).hidden=!!Qm.classList.contains(`is-playing`),Ph=e===oh||e===sh||Ph&&[gh,qh].includes(e),Fh();for(let t of[qh,oh,sh,ch,uh,lh,dh,gh])t.hidden=t!==e;Oh.hidden=kh.hidden=e!==oh,$m.classList.toggle(`is-menu`,e===oh),$m.hidden=!1,e.querySelector(`button:not([disabled]):not([hidden])`)?.focus()}function Xh(e){Z.profile=e,_h.value=e,Zm(),jh()}_h.addEventListener(`change`,()=>Xh(_h.value)),$(`book23`).addEventListener(`toggle`,()=>km.show($(`medals23`))),Qm.style.setProperty(`--sight23`,Z.reticle+`px`);for(let e of[`vertical`,`reticle`,`fov`,`opacity`,`breath`,`steps`,`volume`,`music`,`voices`,`effects`,`ambient`,`mouse`,`touch`,`touchSize`]){let t=$(e);t.value=String(Z[e]),t.addEventListener(`input`,()=>{Z[e]=t.valueAsNumber,Qm.style.setProperty(`--sight23`,Z.reticle+`px`),Qm.style.setProperty(`--opacity`,String(Z.opacity)),Qm.style.setProperty(`--touch-size`,String(Z.touchSize)),Vh(),Zm()})}Qm.style.setProperty(`--opacity`,String(Z.opacity)),Qm.style.setProperty(`--touch-size`,String(Z.touchSize));var Zh=$(`minimap`);Zh.checked=Z.minimap,Zh.addEventListener(`change`,()=>{Z.minimap=Zh.checked,Dh.hidden=!Z.minimap,Zm()}),Dh.hidden=!Z.minimap;for(let e of[`musicOn`,`effectsOn`,`ambientOn`]){let t=$(e);t.checked=Z[e],t.addEventListener(`change`,()=>{Z[e]=t.checked,Vh(),Zm()})}var Qh;function $h(){for(let e of Qm.querySelectorAll(`[data-bind]`)){let t=e.dataset.bind;e.textContent=Qh===t?`Нажмите клавишу`:Z.keys[t]}$(`control-hint`).textContent=(Q<=2?`Ложные шаги G · `:``)+(bm?``:`Фонарь L · Оглянуться R · `)+Xm.filter(([e])=>Q!==3||e!==`dart`).map(([e,t])=>t+` `+Z.keys[e]).join(` · `)}$h(),Qm.addEventListener(`click`,e=>{e.target instanceof HTMLButtonElement&&e.target.dataset.bind&&(Qh=e.target.dataset.bind,$h())}),window.addEventListener(`keydown`,e=>{if(!(!Qh||gh.hidden&&uh.hidden||e.repeat)){if(e.preventDefault(),e.stopImmediatePropagation(),!/^(KeyQ|KeyG|KeyL|F8|Digit[123]|Numpad[123])$/.test(e.code)&&e.code!==`F2`&&e.code!==`Escape`&&e.code!==`Tab`&&e.code!==`Unidentified`){let t=Z.keys[Qh],n=Xm.find(([t])=>t!==Qh&&Z.keys[t]===e.code);n&&(Z.keys[n[0]]=t),Z.keys[Qh]=e.code,Zm()}Qh=void 0,$h()}},!0);var eg;gh.addEventListener(`submit`,e=>{e.preventDefault(),Qh=void 0,$h(),eg?eg():Yh(oh)}),$(`open-settings`).addEventListener(`click`,()=>Yh(gh)),$(`controls-reset`).addEventListener(`click`,()=>{Object.assign(Z.keys,Rp),Zm(),$h()}),$(`controls-done`).addEventListener(`click`,()=>fg());var tg=new Audio;zh(`narration`,tg),Vh();var ng=dm(`Буся`,Sh,tg),rg=$(`order20`);function ig(){rg.replaceChildren();let e=Qm.querySelector(`.farm-actions`);Z.actionOrder.forEach((t,n)=>{let r=$(t);e.insertBefore(r,$(`interact`)),r.style.gridColumn=`auto`,r.style.gridRow=`auto`;let i=document.createElement(`button`);i.type=`button`,i.textContent=r.getAttribute(`aria-label`)||r.textContent,i.onpointerdown=e=>{i.setPointerCapture(e.pointerId),i.classList.add(`held`)},i.onlostpointercapture=()=>i.classList.remove(`held`),i.onpointerup=e=>{let t=document.elementFromPoint(e.clientX,e.clientY),r=Array.from(rg.children).findIndex(e=>e===t);if(r<0||n===r)return;let i=Z.actionOrder;[i[n],i[r]]=[i[r],i[n]],ig(),Zm()},rg.append(i)})}ig(),$(`reset20`).onclick=()=>{Z.actionOrder=[...Dm],ig(),Zm()};var ag=$(`nightmare`);ag.checked=Z.nightmare,ag.onchange=()=>{Z.nightmare=ag.checked,Z.daily=!1,Zm(),location.reload()};var og=$(`daily`);og.checked=Z.daily,og.onchange=()=>{Z.daily=og.checked,Z.nightmare=!1,Zm(),sessionStorage.removeItem(`layout20`),location.reload()};for(let e of[`film25`,`ring`,`mint`,`autoRun`,`clock23`,`captions`,`leftHand`,`doubleRun`,`hints`,`gentle`]){let t=$(e);t.checked=Z[e];let n=()=>{Z[e]=t.checked,Qm.classList.toggle(e===`doubleRun`?`double-run`:e,t.checked)};n(),t.onchange=()=>{n(),Zm()}}$(`stereoL`).onclick=()=>Mh.stereo(-1),$(`stereoR`).onclick=()=>Mh.stereo(1),qm.show($(`runs20`)),$(`export20`).onclick=()=>{try{Zm();let e=localStorage.getItem(vm);if(!e||!Sm(e))throw Error();let t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([JSON.stringify({version:2,game:`NIKITA`,raw:e})],{type:`application/json`})),t.download=`Nikita-save.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}catch{alert(`Не удалось сохранить файл.`)}};var sg=$(`import20`);sg.onchange=async()=>{try{let e=sg.files?.[0];if(!e)return;if(e.size>65536)throw Error();let t=JSON.parse(await e.text());if(t.version!==2||t.game!==`NIKITA`||typeof t.raw!=`string`||!Sm(t.raw))throw Error();if(!confirm(`Заменить текущий прогресс сохранением из файла?`))return;let n=localStorage.getItem(vm);n&&Sm(n)&&localStorage.setItem(vm+`.backup`,n),localStorage.setItem(vm,t.raw),sessionStorage.removeItem(`cycle-choice`),location.reload()}catch{alert(`Не удалось импортировать сохранение. Проверь файл и версию.`)}finally{sg.value=``}};var cg=!1;$(`intro20`).onclick=()=>{Tm&&(cg=!0,ug(!1))},$(`ending20`).onclick=()=>{Mm>=3&&(cg=!0,ug(!0))};var lg=kp(Pm,()=>Mm,()=>jm,Zm);$(`shop`).onclick=()=>{Fm(),Zm(),lg(!1)},$(`roster`).onclick=()=>{Fm(),Zm(),lg(!0)};function ug(e){!cg&&!e&&Tm?fg():(Yh(ch),ch.hidden=e,fh.hidden=!e,$m.classList.add(`is-finale`),Qm.classList.add(`is-cinema`),Mh.start(),Mh.play(`finale_start`),Ym={start:performance.now(),draw:lp(e,e=>Mh.play(e),e=>ng.hero(e),Pm.skin),ending:e})}function dg(){if(!Ym)return;let e=Ym.ending;Ym=void 0,e||(Tm=!0),$(`cue25`).textContent=``,ng.stop(),Qm.classList.remove(`fade-out`),Mh.play(`finale_stop`),$m.classList.remove(`is-finale`),Qm.classList.remove(`is-cinema`),fh.hidden=!0,Zm(),cg?(cg=!1,Yh(oh)):(Yh(e?sh:uh),e&&!Jm&&nh(0))}$(`cycle`).onclick=()=>{Mm<3||(Q===4?Yh(sh):(sessionStorage.setItem(`cycle-choice`,`all`),location.reload()))},$(`loop-back`).onclick=()=>{sessionStorage.removeItem(`cycle-choice`),location.reload()};for(let e of Qm.querySelectorAll(`[data-cycle]`))e.onclick=()=>{if(Mm<3)return;let t=e.dataset.cycle===`4`?`all`:e.dataset.cycle===`3`?`random`:e.dataset.cycle;sessionStorage.setItem(`cycle-choice`,t),sessionStorage.setItem(`nikita-auto-brief`,`1`),location.reload()};ph.onclick=dg;function fg(){$(`cast`).textContent=(Hm?`Буся · Ася`:Um.name+` · `+Um.nick)+(Z.nightmare?` · Кошмар`:Z.daily?` · Задание дня без урона`:``)+(Wm?` · Смена `+(Wm+1):``),Yh(lh),vg(),$m.scrollTop=0,Ah&&vh.focus({preventScroll:!0})}for(let e of Qm.querySelectorAll(`[data-night]`))e.addEventListener(`click`,()=>{let t=Number(e.dataset.night);!Number.isFinite(t)||t>zm||(t===Q?Q===1?ug(!1):fg():(Rm=t,Zm(),sessionStorage.removeItem(`nikita-auto-brief`),location.href=location.pathname))});$(`new-game`).addEventListener(`click`,()=>{Q===1?ug(!1):fg()}),$(`resume`).addEventListener(`click`,()=>{let e=Math.min(Mm+1,3);e===Q?fg():(Rm=e,Zm(),sessionStorage.setItem(`nikita-auto-brief`,`1`),location.href=location.pathname)}),$(`result-menu`).onclick=()=>{sessionStorage.removeItem(`cycle-choice`),location.reload()};function pg(e,t){$(`note-title`).textContent=e,$(`note-text`).textContent=t,mh.hidden=!1,hh.focus()}hh.addEventListener(`click`,()=>{mh.hidden=!0});var mg=performance.now();function hg(){let e=Math.max(0,950-(performance.now()-mg));window.setTimeout(()=>{wh.hidden=!0;let e=!1;try{e=sessionStorage.getItem(`nikita-auto-brief`)===`1`,sessionStorage.removeItem(`nikita-auto-brief`)}catch{e=!1}e&&Q===1?ug(!1):e?fg():Yh(Q===4?sh:oh)},e)}function gg(e,t){$(`loading-step`).textContent=e,$(`loading-fill`).style.width=t+`%`}var _g=!1;function vg(){if(_g)return;let e=$(`cast-canvas`),t=e.getContext(`webgl2`,{alpha:!0,antialias:!0,preserveDrawingBuffer:!0});if(!t)return;let n=new nf({canvas:e,context:t,alpha:!0});n.outputColorSpace=ze,n.toneMapping=4;let r=new Ln;r.fog=new In(988952,3.6,9.5);let i=new pc(34,e.width/e.height,.1,24);i.position.set(0,1.5,4.3),i.lookAt(0,1.15,0);let a=new bc(0xffdfb6,2.4);a.position.set(2.4,3.2,3.2);let o=new _c(8830130,22,10,2);o.position.set(-2.6,2.1,-1.8),r.add(a,o,new tc(0x9fb4bd,3485738,.85));let s=new q(new Ea(3.6,36),new fs({color:1646879,roughness:.96}));s.rotation.x=-Math.PI/2,r.add(s);let c=(Hm?ff.slice(0,2):[Um]).map((e,t)=>{let n=Hf(e.kind);return n.group.position.x=Hm?(t-.5)*1.24:0,r.add(n.group),n});for(let e of c)e.pose(0,0,!1,!1,!1);n.render(r,i),_g=!0}async function yg(){let e=Object.entries({"assets/audio/asya.mp3":`sha256-5CE/cy74mRkz6/Gi5DAo+N+HCrsv8lc6N+Um2/hTJxI=`,"assets/audio/busya/0.mp3":`sha256-7wW1vc2cO0wlUBguht9Sr5E3zo0k8btnOQ1QvYjpnKU=`,"assets/audio/busya/1.mp3":`sha256-LnSqiQCKQ9H1ttZPge29/YuD239ZvUTM8oU4vMSrzO4=`,"assets/audio/busya/10.mp3":`sha256-seckGIijSO8vWJCbj37am6eQwrrwcviFJaLvTXzcnMM=`,"assets/audio/busya/11.mp3":`sha256-MXumGh4LVQ9CFK5aiQbTQszum8s817hTvumzbXxBwuY=`,"assets/audio/busya/12.mp3":`sha256-w09w4El1Mz8M8IXE4jBObgS4Ee/YxMaKrsLZ0rWvY7A=`,"assets/audio/busya/13.mp3":`sha256-RX4VUDC23ZYkW1ooEn0Yu5AaMLVcNu0iWv01Bsk0JvY=`,"assets/audio/busya/14.mp3":`sha256-8tYM+OxD7rSDUq3GEiWYPrNqi69pLA/kPz+K6/1B8FE=`,"assets/audio/busya/15.mp3":`sha256-0SvTdSpV5n1bv3yftQZbp68GS8IDbwfjHD5Q3xQb0sw=`,"assets/audio/busya/16.mp3":`sha256-icBfn/qxXicIlBBaaqpkKNXNSk+VI/fUqy7pbof2A8I=`,"assets/audio/busya/17.mp3":`sha256-ozs7akJXov14AsCedIsNhgPYu/e1FAiGNdO5/XHpl2g=`,"assets/audio/busya/18.mp3":`sha256-Vk0upQWcEvmD5XxWhbR+QE1ot4xmVCIf9JXJCr9izQ0=`,"assets/audio/busya/2.mp3":`sha256-VPbvJEex4IC9CA/Bu7Wh9J+GqgrM2XszHZt7+8wNhVM=`,"assets/audio/busya/3.mp3":`sha256-bzTVBvTXA6ohRsWx09BrKQ+qrm4K/y1QHHws+6J8Ecs=`,"assets/audio/busya/4.mp3":`sha256-ZHTskGYKlzFG8WAxCsZC2jQf7WWY4R3hqzfKw9AWDI4=`,"assets/audio/busya/5.mp3":`sha256-yFrCAsEDFAuI8QnAhpSUiwvxChV+f4ENiXkdXePXXyc=`,"assets/audio/busya/6.mp3":`sha256-3gwlENQEgsUKMuCXTyL7V9+y/IKUtkra+Qqy4uOXxDk=`,"assets/audio/busya/7.mp3":`sha256-9ONDg74UUld+mj3sii0F5KNt47IkaSWUabFFExVrzpE=`,"assets/audio/busya/8.mp3":`sha256-p63HyD5N+qo8MQaRRh7s1iRG3k48iBTqYkQ7rtyazgA=`,"assets/audio/busya/9.mp3":`sha256-A71PshA2h68eyav+cg5BRD6/dG47yiEtb0/uSV1BcBc=`,"assets/audio/chase.mp3":`sha256-suDL9HD8GR64Gmz5ldjgll0VeCgiThlXbc5sincvwrk=`,"assets/audio/code123.mp3":`sha256-oVOyGrA15b8ieWpCuoJpscS61n33cC8v2ZVuj3K71zE=`,"assets/audio/code231.mp3":`sha256-Xt/p6E+PP4MLElbYhZowbkkgpQJGo4fB4gbCxAHVPzc=`,"assets/audio/code312.mp3":`sha256-lYsTNBtMZQEIbgRJI+uInJwYoYC5OJdIyKteAnr8vEs=`,"assets/audio/coinGoat.mp3":`sha256-QMcC+pUYNAMY5mWr1dvF58cTszi2TBcECZ+isTHLB7w=`,"assets/audio/cycle1.mp3":`sha256-hED9F4oHTVfIpTpNkffXbMiFilSXO8QqXEBDIr3W+pY=`,"assets/audio/cycle2.mp3":`sha256-WUquERGTrmyRGGsq0/aRUWnsj/aGsfPdOcqBk3mShG4=`,"assets/audio/cycle3.mp3":`sha256-pVu6fM8vVH8hYu4SMRhvXfHQj4HlRRyiBH/gAgOORJU=`,"assets/audio/cycle4.mp3":`sha256-Abufmt2pPO7qIgajKAMBkZhgkIeaeQIItkGI0xv6b6w=`,"assets/audio/drink.mp3":`sha256-lYfs/BDcZ+hjLmXu5k5IO46ZYYzFhqphMGI3WBYGV7M=`,"assets/audio/goat.mp3":`sha256-CIa1GNwiUKt5CKqminW04o+EaQ8+5jF5oo9O5CYDaMg=`,"assets/audio/goatOld.mp3":`sha256-xNGvwfE2FZOV1tCuxwI/DEMlwKpKfQI5ISD9Y18RQcg=`,"assets/audio/keeper.mp3":`sha256-su8O19g5ywpzfmmGwMjpfeZkeYrBVVOz18m3S4jLKVU=`,"assets/audio/keeper141.mp3":`sha256-dSALk6uIvWD/2Ok681UyYixk12l3W/eXavGCmyHV+P0=`,"assets/audio/loss.mp3":`sha256-kBCNtRbNBOOaTfpfmqr4O83j9XV831o6WDtCmuhtr7I=`,"assets/audio/menu.mp3":`sha256-e2JFtSgektfsuTGq/lf6g+F94t7wQ19SspmO5TDx11w=`,"assets/audio/milk.mp3":`sha256-DVw/qILTsYMLuEnDaW8s/Heg6E2qkXVUzSYYQrRJ090=`,"assets/audio/night-theme.mp3":`sha256-onFE8d/R2h+q8unuiYu+1dQGRHZECg59VQEqIJCnjD8=`,"assets/audio/nikita/0.mp3":`sha256-BEdpoSqfshqmLd6NYNlzz8JQ/nvGhzYr+i7vHx37FV8=`,"assets/audio/nikita/1.mp3":`sha256-/SWnuxRKY8i8woIMC4eyfXy8e5EDeAWpaCIGbU0f0H8=`,"assets/audio/nikita/10.mp3":`sha256-YJxkYBDomUt2l4mla1kA7Uj2PoK2QL2mzclqFdfOgvY=`,"assets/audio/nikita/11.mp3":`sha256-50NUIhmxOjIRdRSylkxrB6/IE/b8pNMv9/wEmHqL6Qg=`,"assets/audio/nikita/2.mp3":`sha256-+LJFggKEsnJrlTOVJqoSrYBos4f1NbBaarUK/RUKVNw=`,"assets/audio/nikita/3.mp3":`sha256-Oj8QXdQbMrgsCe1Yui3CeYd24kL4LxNnzRDsspERWdU=`,"assets/audio/nikita/4.mp3":`sha256-eurP95oQPzNbAF32VF2TUfbFQogJFcgvYsTnOjja8Mo=`,"assets/audio/nikita/5.mp3":`sha256-gWf9A8nRZJ0mIBr1+2cpI+hzQynW4jh54qLtwqXLEjY=`,"assets/audio/nikita/6.mp3":`sha256-+BvK0nZg5La7b0/iV0F5z8WXUIgqWU/YaOPRq1XaVyY=`,"assets/audio/nikita/7.mp3":`sha256-nEkH4l7EsaxE6KAcEG1dlDcWMJeyO0R9p2y1FYTK2c0=`,"assets/audio/nikita/8.mp3":`sha256-VpxDyewYrX327MiLltwrO359ooY5D525pLilliaMBNk=`,"assets/audio/nikita/9.mp3":`sha256-tl79krawN35iMUKZBxQopMPpk3piyjOH2Vv958a6y5c=`,"assets/audio/one.mp3":`sha256-ub3+sm7sgPOZ4K4viHTzdjEadKOtKuI1o4VenB+2WfI=`,"assets/audio/rat.mp3":`sha256-wfnWKny9ZvCgTxq7DCuuAYCvJ4dFQOEkuaYpBt7dfuU=`,"assets/audio/say1.mp3":`sha256-aANybikkbus7MDHZPFNskkXva5hfcAP7E/EOdceD2NU=`,"assets/audio/say2.mp3":`sha256-5Qdlb/M/xWDTDCrEtpvzpj/4d6N8Euk7WDSJgshQuTQ=`,"assets/audio/say3.mp3":`sha256-ubA6XGHboS9DJGaX2gy5SCvtq7t/RP8yvknJjfmMrFg=`,"assets/audio/static13.mp3":`sha256-quk04vIwMNv3MFoc3ml1eaIVfM/buoRgm6wDnvBfq0U=`,"assets/audio/tape14.mp3":`sha256-yu6EbG8p0r1pr/q7XHtfrkTqib6bzxbUVGgT6vG1DuU=`,"assets/audio/three.mp3":`sha256-l2EhE8MB/e4qRRUJP6ODbpnNiJ9ZM/pVtvM1k99alEE=`,"assets/audio/twig.mp3":`sha256-oqFuwxtD4146tsDIsImevL421YZlPImoKpCuXiMQyzY=`,"assets/audio/two.mp3":`sha256-7T+GLKeoHbA9JqPbqDHzmK46qn3bLZjAv3z67LjwUUM=`,"assets/coin.webp":`sha256-tnUUKm5rWm/Q+nkkenBMHgFeOEbxF9MfU0VawnDIT18=`,"assets/dusk.webp":`sha256-Nrz2i3HwLYAr1DkGXHbAp4a5jDavBLvEs1RSeEqQ4xY=`,"assets/models/rural/adjustable_wrench.glb":`sha256-ZugSwG481zh5q7RHvIPCFIsgCYAMQZlyjHRb117SE/g=`,"assets/models/rural/barrel_03.glb":`sha256-U0RGy/LEt8pmA6poID7kscJGFYxRkbumnkf9dN54TQ0=`,"assets/models/rural/can_rusted.glb":`sha256-WICLhc31GG7paW4nxhe06zQ4socjrmoLd7NX5GADt+U=`,"assets/models/rural/cardboard_box_01.glb":`sha256-aVwqYF5V4IuKstRV7qyzKmiLfoZXLgvYZb1WWIYSIj4=`,"assets/models/rural/compost_bag_02.glb":`sha256-RYXiV3H/2Zy8vownlcCNts9G6kyhsUuwyKUuKj05dVo=`,"assets/models/rural/dead_tree_trunk_02.glb":`sha256-tJX8ky52uPiU8xSlTQJoK7ukUDUeZNf35I8ZDhNXG4A=`,"assets/models/rural/drawer_cabinet.glb":`sha256-XcMJeLu7KGTCm9WV++/nn6yYRn/jQITvXC+YSbM55HI=`,"assets/models/rural/fern_02.glb":`sha256-0pvX9fnD99X/qBLW+EHO77fXx6TMi+FTuatlSHZ/37s=`,"assets/models/rural/fishing-reel.glb":`sha256-lk0OAcil6uZJ+GlRvSWF8bA66sSmFA1IKz6RBIWSlyE=`,"assets/models/rural/grass_medium_01.glb":`sha256-ZDw9XHFX9rHk7a6uXbC/JRvY/wMrYdl3cHhE0jqPPSs=`,"assets/models/rural/handsaw_wood.glb":`sha256-0omWuwz1N/+xipNVXzRZqAcSRYh6RqeBPNVv/0DherQ=`,"assets/models/rural/low-poly-camping-lantern.glb":`sha256-Sg6wTLCH7prIXWag0o5qmDG8xfCycDl6UNz9nlq65XU=`,"assets/models/rural/metal_jerrycan_green.glb":`sha256-YC8ffmCWSYqZXgdYsIqBnFmOK6r78w/IqOZkQKj0VIY=`,"assets/models/rural/metal_jug.glb":`sha256-hEAG/IUmrenNoxswQ5lag7P1EHeT0tFCdVdwTO/NtIU=`,"assets/models/rural/metal_stool_01.glb":`sha256-88ngIyF959dTYmrCoPwVZ8JhACDRVFDUtGMJqxPo/kE=`,"assets/models/rural/namaqualand_boulder_02.glb":`sha256-frIRVYAA6C2zQL5f+O3Vj4CKVOxez2LIl7ZZr+7H4A0=`,"assets/models/rural/namaqualand_boulder_03.glb":`sha256-7enIoi6Mlh/GAecddH/Ru74lrL4E4uKiB1HO2MnpXMQ=`,"assets/models/rural/painted_wooden_cabinet.glb":`sha256-PchYvQSg1eXwgFH+qaeLKBugh3GPJs8zZsVIOU8ZiJY=`,"assets/models/rural/painted_wooden_chair_01.glb":`sha256-j1zdOAf8/LH9Oa9O4T3c1zVZkLdFpF8N/QWfZjD19J8=`,"assets/models/rural/painted_wooden_chair_02.glb":`sha256-4nYFSgykI10ihtPeDNjDllb1wjSBU0kePp7/l/9cpkQ=`,"assets/models/rural/pallet-jack.glb":`sha256-sF1nzSc99+2ZBG7tocrKZ6URXI8VFGo5ekwJKTVwWdM=`,"assets/models/rural/pot_enamel_01.glb":`sha256-sBz2EDE+VHpozsu+9RtW/Gwehgsvf2VDCpgjpllyDU4=`,"assets/models/rural/red-metal-toolbox.glb":`sha256-j2b3S2JFpVtGQqNhbG8T8HgG90ukfQmhLC/GBXpb5rM=`,"assets/models/rural/rusted_spade_01.glb":`sha256-oLBJSTMJyC/6wzQl1KBX7VcDS6SATvMoOE5TmWwAXog=`,"assets/models/rural/ship-anchor.glb":`sha256-quy0jxJoGCBDCJlahONnMOIW/5d91j+uiTAb45kugL4=`,"assets/models/rural/shrub_03.glb":`sha256-KXljwrW9nkhGVYoySsLCFo9Jm43TZA5fjIC+Reiwqmg=`,"assets/models/rural/small_oil_can_01.glb":`sha256-Qkp0lIlvZEPmLpzKwxEjbQpj1voFlgZPxW+DryTx9i8=`,"assets/models/rural/small_wooden_table_01.glb":`sha256-rQaj8UlXO1LNaI2YuahfWTige3mmwsRkz8U85EqrgEY=`,"assets/models/rural/street_rat.glb":`sha256-l7qtEYaj7CDpjrp1NB7qQmOaTIoIDFTSfqeMuxhl2yA=`,"assets/models/rural/tree_stump_01.glb":`sha256-DAcXybfycNMKk603JQ1HYFP3U46qPOnKxIzyp/rchIc=`,"assets/models/rural/tree_stump_02.glb":`sha256-gsRd9sA4aZc5lBLVk1SHZcPyUbK0ut76PfDfDPzOvPQ=`,"assets/models/rural/vintage-wooden-radio.glb":`sha256-j14yG8c2AR3bdXa/zNf2K+4xHDMZsDUBoCY65EkFh+4=`,"assets/models/rural/vintage_oil_lamp.glb":`sha256-cSj/3KCj7920DEyPn6cNXcKoi/C8msJLctJC7x/7hAQ=`,"assets/models/rural/watering_can_metal_01.glb":`sha256-wi9IkVD5v6848jWn3rq5iwdtMR1so9zKtr1lnCb2Clk=`,"assets/models/rural/wicker_basket_01.glb":`sha256-wExRoqZXuF3x691ygNTrzAYeYXfPZmhxgBhaLPWqRFA=`,"assets/models/rural/wine_barrel_01.glb":`sha256-EWYAl74iyXxgKagKLZ/Ptr8sGHakvoxAJfQj/GNlUH8=`,"assets/models/rural/wooden-shipping-pallet.glb":`sha256-OXL2StA1m9r6lelNd7XFv3FnWboVLz3uwED9PkY6kJY=`,"assets/models/rural/wooden_barrels_01.glb":`sha256-c0pPAfii/j8XOtmYUPgNjtg/vRd1Tvp0oIM2kAvIj+M=`,"assets/models/rural/wooden_bookshelf_worn.glb":`sha256-X/xr+2WTzwHfEFeJp8q+tsdbSxQvUjysMHGvQ7y+1yM=`,"assets/models/rural/wooden_bowl_01.glb":`sha256-zozQEE9kHPwaCy06ci0Mf+VmvDRQ8Rkk/tE7OhLAiq0=`,"assets/models/rural/wooden_broom.glb":`sha256-hO8AxqB8MBAMphmyWclH7k0lDXpSg/WfgumbsPj+Xc4=`,"assets/models/rural/wooden_bucket_01.glb":`sha256-WYP757+4RKu33x/OSHD8GKaCC5qq//iHtYQY0Y4F8Rg=`,"assets/models/rural/wooden_bucket_02.glb":`sha256-ZbUD5yqPFqPYhx+OJ4/DMGZfYyw/LtzjtZB1itvl0S4=`,"assets/models/rural/wooden_crate_01.glb":`sha256-Ao1acoliWQR5hkbRhwse9g2FQ3GL1Nu6Evf1RW158U8=`,"assets/models/rural/wooden_cutting_board.glb":`sha256-Yil5svBZYJphZkpAZAlN4kxD6qP4WQDoVnxQLXrhZRs=`,"assets/models/rural/wooden_ladder_02.glb":`sha256-pOYbpSU/G/rIUJ/8sBaUTaSB7Z7TZme6GxzNUAiJ5O8=`,"assets/models/rural/wooden_lantern_01.glb":`sha256-xPV6xBMKrsGwdvMUxZeQP90KafH7O2EnPaV86VEltng=`,"assets/models/rural/wooden_spoon.glb":`sha256-wy06IM4DFEnoU2hQ7j49G00LdDbuiS/L6PMlyMlPoqE=`,"assets/models/rural/wooden_stool_01.glb":`sha256-5Q0Pqx+aw8hgCkFd9bFkVylKTFj25T/rIaru4chaQM0=`,"assets/models/rural/wooden_table_02.glb":`sha256-7lu45GcOwTdFKcuQx1Xlo3bdXJwR0UId1Ox6uDXg1XA=`,"assets/models/wooden_crate_02/textures/wooden_crate_02_arm_1k.jpg":`sha256-p2r5cAWmb+jHzcq/IBdPBoE+am1c2VAhV8k6V/PInVo=`,"assets/models/wooden_crate_02/textures/wooden_crate_02_diff_1k.jpg":`sha256-puVxIxENKJmvlJPCKxkYF08clscH5xJqxnc42Y7hDAc=`,"assets/models/wooden_crate_02/textures/wooden_crate_02_nor_gl_1k.jpg":`sha256-WTQvcwyfM2lQ95bvXkw7jHlM5a29VNmKLstnmn5K5eg=`,"assets/models/wooden_crate_02/wooden_crate_02.bin":`sha256-5o4nJkH3BOUkHkEIiU8LlzY9URlE24uZGkh4fQFg6l4=`,"assets/models/wooden_crate_02/wooden_crate_02_1k.gltf":`sha256-6QmF0xdmRmiYjLlc5wd4TJSrDMxtE8mAynifpppc97Y=`,"assets/scare/nikita-face.png":`sha256-NYY9IAGNUhpU/2L53TETjySUroyE7Y9B5iPSanc7M1s=`,"assets/surfaces/coat.webp":`sha256-gk1Fji0qHnbT4QOQsKbaieDKQp9i5YK2E63hj3gkvpU=`,"assets/surfaces/dirt.webp":`sha256-YIIthg4uEhaAPeNraufJxD7xiXpIWKVgI9w9OCYEA6c=`,"assets/surfaces/sand.webp":`sha256-z7jmT1eYtlVF3rMXWGXq4B7Vq+rQV8QbCH9EdPAdKPA=`,"assets/surfaces/sea.webp":`sha256-2CT0Ps/cxRk+x4vlSeR3ir9opefFi8zahG9CFzSrSW8=`,"assets/surfaces/sky.webp":`sha256-SwdNpU66HIC+voXLxMkETRsxI2KHfUeMO5wKfcFJDSg=`,"assets/surfaces/steel.webp":`sha256-bvGbGz2eDiopHExcxMERFuQ0Jk/cmNv9a0K0IFS0CrU=`,"assets/surfaces/wood.webp":`sha256-syu9k6ITKhlqPslQF3EWXYJJZsL+yOWKKoiFUsEOB24=`}),t=0;await Promise.all(Array.from({length:5},async()=>{for(;t<e.length;){let[n,r]=e[t++],i=await fetch(`/nikita-horror/`+n,{integrity:r,redirect:`error`,cache:`force-cache`});if(!i.ok)throw Error(`Не удалось загрузить `+n);await i.body?.pipeTo(new WritableStream)}}))}async function bg(){let e=yg().then(()=>!0,()=>!1);gg(`Загрузка движка…`,18);let t=$(`farm-view`),n=t.getContext(`webgl2`,{alpha:!1,antialias:!1,powerPreference:`high-performance`});if(!n)throw Error(`Браузер не предоставил контекст WebGL 2.`);let r=new nf({canvas:t,context:n});r.outputColorSpace=ze,r.toneMapping=4,r.toneMappingExposure=1.18,r.shadowMap.type=1,r.shadowMap.autoUpdate=!1,gg(`Загрузка локации…`,45);let i=Q===1?(await op(async()=>{let{createFarm:e}=await import(`./farm-TSB5UahM.js`);return{createFarm:e}},__vite__mapDeps([0,1]))).createFarm():void 0,a=i?void 0:await op(()=>import(`./night-maps-CcOG2j1P.js`).then(e=>Q===4?e.createJunction(!0):Q===3?e.forest(Km):e.coast()),__vite__mapDeps([2,1])),o=i??a;function s(e){ae||Z.clues25&1<<e||(Z.clues25|=1<<e,Zm())}let c=up(Q,o.scene,o.blockers,r,()=>Z.effectsOn?Z.effects*Z.volume:0,Pm.skin,Z.daily?Km:void 0,s);Q<4&&($(`briefing`).querySelector(`h2`).textContent+=` · `+o.scene.name),Ep(o.scene),Q<4&&Sp(o.scene,o.blockers,!!i,Q===3);let l=a?.layout??em,{scene:u,blockers:d,occluders:f,moon:p,propsReady:m}=o;gg(`Подготовка моделей…`,72);let h=new pc(67,1,.06,50),g=()=>!bm&&(Z.profile===`High`||Z.profile===`Ultra`),_=bm?void 0:vp(r,h,u),v=bm?void 0:yp(h),y=!1,b=!1,x=0,S,C=new Vc,w=new W,T=new U,E=!0,D=Q<4?bp(u):void 0,O=Q<4?xp(p,Km,Mh.thunder):void 0,ee=Q===1?af(u,d):void 0,k=Q===2?of(u):void 0,A=0,j=0,M=!1;function N(){let e=Math.max(1,Qm.clientWidth),t=Math.max(1,Qm.clientHeight);h.aspect=e/t,h.updateProjectionMatrix(),r.setSize(e,t,!1)}let te=1,P=0,ne=0;function re(){let e=gm[Z.profile],t=Math.max(Math.min(e.distance,29),e.distance-P*4);u.fog instanceof In&&(u.fog.far=t),h.far=t+7,h.updateProjectionMatrix(),u.userData.budget=P,r.setPixelRatio(Math.min(window.devicePixelRatio||1,e.resolution)*te);let n=g()&&!y?Math.min(e.shadow*2,r.capabilities.maxTextureSize):Math.min(e.shadow,P===0?2048:P===1?1024:512);u.userData.pc25=g(),v&&(v.light.castShadow=g()),g()&&Ah&&!S&&(S=Ef(u,r.capabilities.getMaxAnisotropy())),S?.(g()&&!y),r.shadowMap.enabled=n>0&&P<3,n&&p.shadow.mapSize.x!==n&&(p.shadow.map?.dispose(),p.shadow.map=null,p.shadow.mapSize.setScalar(n)),r.shadowMap.needsUpdate=p.shadow.needsUpdate=!0}jh=()=>{te=1,P=ne=0,y=!1;for(let e of u.children){if(e instanceof Ki&&e.name===`meadow`&&(e.count=Math.floor(e.userData.fullCount*(Z.profile===`Low`?.36:Z.profile===`Medium`?.7:1))),e instanceof Ki&&e.name===`meadow`&&(e.userData.density=e.count),!(e instanceof Ki)||!e.name.startsWith(`rural:`))continue;let t=Z.profile===`Low`?.35:Z.profile===`Medium`?.7:1;e.count=Math.ceil(e.instanceMatrix.count*t),e.userData.density=e.count}re(),N()};function ie(){if(!i)return!1;h.updateMatrixWorld();let e=i.lampSwitch.position;w.subVectors(e,h.position);let t=w.length();return t>2.25||t<.05||(C.setFromCamera(T,h),C.ray.distanceToPoint(e)>.19||C.ray.direction.dot(w)<=0)?!1:(C.set(h.position,w.divideScalar(t)),C.far=t-.1,C.intersectObjects(f,!1).length===0)}let ae=!1,oe=0,se=$(`clock23-time`);function ce(e,n,r=!1){Ih.get(`asya`)?.pause(),c.stop(),ge.stop();for(let[e,t]of Ih)e!==`loss`&&t.pause();if(Qm.classList.remove(`spent`,`at-sea`,`is-hidden`),M=!1,ke.stop(),v?.hide(),ue(void 0,!1,0),$(`exit-hide`).hidden=!0,mh.hidden=!0,Kh(0),ke.freeze(!1),Mh.stopChase(),ye.stop(),Mh.ambientStop(),Mh.stopMusic(),Qm.classList.remove(`is-playing`,`is-hit`,`is-third`,`is-scare`),Eh.hidden=!0,Th.hidden=!0,Qm.querySelector(`.night-bars`).hidden=!0,bh.hidden=xh.hidden=!0,t.classList.remove(`drunk`),ae){$(`result-title`).textContent=`Тренировка завершена`,$(`result-text`).textContent=n+` Прогресс и награды не менялись.`;let e=$(`result-primary`);e.hidden=!1,e.textContent=`К выбору ночи`,e.onclick=()=>location.reload(),Yh(dh);return}r||(qm.finish(e,n,I.hud().health,$(`result-text`)),Zm()),dh.className=e?``:`caught lost-`+Q;let i=Z.daily&&e&&!r?I.hud().health===2?` · Задание дня выполнено!`:` · Задание дня осталось`:``;if(e&&!r){let e=Pm.owned;I.hud().health===2&&(Pm.owned|=32),new Set(qm.save().filter(e=>e.won).map(e=>e.route)).size>=2&&(Pm.owned|=64),e!==Pm.owned&&(i+=` · Новый облик в магазине!`);let t=Q===4?2:1,n=Math.random()<.1;Pm.fat+=t,n&&jm++,Fm(),Zm(),i+=`  +`+t+` ЖТ`+(n?` · +1 жетон Fortnite`:``)}if(e&&!r&&Q!==3){ye.say(`escape`);let e=window.setInterval(()=>{ye.busy()||(window.clearInterval(e),!M&&!dh.hidden?ye.hero(11):ye.stop())},120)}if(r||(i+=km.finish(e,Q,I.hud().health,n,Pm.fat,Z.nightmare),Zm()),e&&Q!==4&&(Mm=Math.max(Mm,Q),!r&&I.hud().health===2&&(Lm[Q-1]=!0),Rm=Math.min(Q+1,3),Zm()),e&&Q===3){Jm=r,ye.hero(11),window.setTimeout(()=>{ye.stop(),ug(!0)},2350);return}$(`result-title`).textContent=e?Q===4?`Смена окончена`:`Ночь пройдена`:`Пойман`,$(`result-text`).textContent=n+i+(e?``:Q===2?`
Попробуй другой сигнал — маяк или колокол.`:`
Сначала оторвись от погони, потом прячься.`);let a=$(`result-primary`);if(Q===4&&e&&!r){let e=document.createElement(`button`);e.textContent=`Остаться на смену №`+(Wm+2)+` · сложнее`,e.onclick=()=>{sessionStorage.setItem(`shift20`,String(Wm+1)),sessionStorage.setItem(`nikita-auto-brief`,`1`),location.reload()},a.after(e)}a.hidden=e&&Q===3,a.textContent=e&&Q===2?`К выбору ночи`:Q===4?`Выбрать искателя`:e?`Следующая ночь`:`Повторить ночь`,a.onclick=()=>{e&&Q===2?location.href=location.pathname:Q===4?Yh(sh):(e&&(Mm=Math.min(3,Math.max(Mm,Q))),!e&&Q===1&&(Tm=!0,sessionStorage.setItem(`retry11`,`1`)),Rm=e?Math.min(Q+1,3):Q,Zm(),sessionStorage.setItem(`nikita-auto-brief`,`1`),location.href=location.pathname)},Yh(dh),Q===4&&!r&&nh(e?void 0:2)}let F=If(Pm.skin),le=Pm.skin,ue=Mp(u,h,F),de=``,fe=``,pe=[`Присядь перед низким лазом`,`Шаги не выдают тебя. Звонок слышен издалека`,`Открой золотой сундук до побега`,`Смотри под ноги у рабочих столов`],me=0,he=window.setInterval(()=>{wh.hidden?clearInterval(he):wh.querySelector(`.loading-note`).textContent=pe[me++%pe.length]},1300);F.group.visible=!1,u.add(F.group);let ge=pp(()=>Z.musicOn?Z.music*Z.volume:0,()=>Bh(`radio`),e=>{Lh=e,Vh()}),_e=new Set;for(let e of[`asya`,`loss`,`goat`,`milk`,`goatOld`,`coinGoat`,`rat`,`chase`,`keeper141`,`twig`,...Q===3?[`code312`,`code123`,`code231`]:[]]){let t=[`goat`,`goatOld`,`coinGoat`].indexOf(e),n=t>=0?um(`goat`,t):e===`rat`?um(`rat`,0):void 0;zh(e,new Audio(n??`/nikita-horror/assets/audio/`+e+`.mp3`));let r=$(e+`-file`);r&&(r.onchange=()=>{let t=r.files?.[0];if(!t||!t.type.startsWith(`audio/`)||t.size>16777216)return;let n=Ih.get(e);n&&(n.pause(),_e.delete(n),n.src.startsWith(`blob:`)&&URL.revokeObjectURL(n.src)),zh(e,new Audio(URL.createObjectURL(t)))})}let ve=new Audio;zh(`busya`,ve),ve.volume=Bh(`busya`);let ye=dm(Um.name,Sh,ve),be=-1/0,xe=0,I=rm({kit13:c,canSpeak:()=>!Lh&&mh.hidden&&Array.from(Ih.values()).every(e=>e.paused||e.ended),nightmare:Z.nightmare,shift:Wm,seed:Km,fixed:Z.daily,footCaption:(e,t)=>{if(!Z.captions)return;let n=$(`direction20`);n.textContent=e+` · `+t,n.hidden=!1,clearTimeout(xe),xe=window.setTimeout(()=>n.hidden=!0,850)},hints:()=>Z.hints,lastDeath:qm.death(),scene:u,camera:h,blockers:d,occluders:f,layout:l,level:Q,rival:Um,trio:Hm,fuelModel:`fuel`in o?o.fuel.clone:void 0,surfaceAt:a?.surfaceAt,feet:()=>ke.feet(),eye:()=>ke.eye(),placePlayer:(e,t,n,r)=>{ke.setFeet(e,t,n),r!==void 0&&ke.look(r)},freeze:e=>ke.freeze(e),voice:ye,custom:e=>{if(e===`radio`)return ge.toggle(),!0;if(e===`loss`&&ge.stop(),e.startsWith(`code`)&&Ih.get(`keeper141`)?.pause(),e===`keeper141`&&Array.from(Ih).some(([e,t])=>e.startsWith(`code`)&&!t.paused))return!0;let t=Ih.get(e);return t?(e===`loss`&&Ih.get(`asya`)?.pause(),e===`chase`&&!t.paused||(t.currentTime=0,t.volume=Bh(e),t.play().catch(e=>{e.name!==`AbortError`&&Mh.play(`stinger`)})),!0):!1},sfx:(e,t,n)=>Mh.play(e,t,n),clue:s,note:{found:Im[Q-1],collect:()=>{ae||(Im[Q-1]=!0,Zm())},open:pg},crateLid:i?.crate.lid,collect:()=>{ae||(jm++,Fm(),Zm())},scare:(e=!1)=>{Qm.classList.contains(`is-scare`)||performance.now()-be<4500||($(`hunt-title`).hidden=!e,be=performance.now(),Qm.classList.add(`is-scare`),window.setTimeout(()=>Qm.classList.remove(`is-scare`),850))},finish:ce,playSound:Wh}),Se=!1;function Ce(){if(!M||je||j||!mh.hidden)return;let e=I.action();if(e){let n=I.hud().hidden;v?.touch(e.label),e.act(),!n&&I.hud().hidden?(Se=document.pointerLockElement===t,Se&&document.exitPointerLock()):n&&Se&&e.label!==`…`&&(Se=!1,ke.start(!0))}else i&&ie()&&(E=!E,i.shedLamp.intensity=E?32:0,i.bulb.emissiveIntensity=E?2:0,Wh(240,.08))}let we=$(`relay-pad`),Te=we.querySelector(`output`);function Ee(e){if(!M||je||j||!mh.hidden||document.querySelector(`dialog[open]`))return!1;let t=I.keypad();return t?(t.enter(e),we.hidden=!I.keypad(),!0):!1}we.querySelectorAll(`button`).forEach((e,n)=>{e.onpointerdown=e=>e.stopPropagation(),e.onclick=()=>{Ee(n),t.focus()}});let De=$(`exit-hide`);De.onclick=()=>{I.hud().hidden&&Ce(),t.focus()},Hh=e=>{let t=e>=3?I.hud().quick[e]?.id:``;de=t&&de!==t?t:``,I.select(e)};function Oe(){de===`vodka`?I.returnBottle():de?de=``:de||I.drop()}$(`discard`).onclick=Oe,$(`decoy`).onclick=()=>I.decoy(),document.addEventListener(`keydown`,e=>{if(!mh.hidden&&(e.code===`Escape`||e.code===Z.keys.interact))mh.hidden=!0,t.focus();else if(M&&!e.repeat&&!I.finished()&&mh.hidden&&!(je||document.querySelector(`dialog[open]`))){if(e.code===`KeyL`&&v&&!Object.values(Z.keys).includes(e.code)&&(v.toggle(),Mh.play(`pickup`)),e.code===`KeyG`&&I.decoy(),/^(Digit|Numpad)[123]$/.test(e.code)){if(Ee(Number(e.code.slice(-1))-1))return;de=``}e.code===`Digit1`||e.code===`Numpad1`?I.select(0):e.code===`Digit2`||e.code===`Numpad2`?I.select(1):e.code===`Digit3`||e.code===`Numpad3`?I.select(2):e.code===`KeyQ`&&Oe()}});let ke=zp(t,h,d,Qm,Ce,{viewLocked:()=>!!j,start:l.start,surfaceAt:i?Tp:a?.surfaceAt,keys:Z.keys,avatar:F,get mouse(){return Z.mouse},get vertical(){return Z.vertical},get autoRun(){return Z.autoRun},get touch(){return Z.touch},onDart:I.useDart,onView:()=>{let e=ke.thirdPerson;Z.third23=e,Zm(),Qm.classList.toggle(`is-third`,e),xh.textContent=e?`Вид от третьего лица`:`Вид от первого лица`,xh.hidden=!1,window.setTimeout(()=>{xh.textContent?.startsWith(`Вид от`)&&(xh.hidden=!0)},1400)}}),Ae=$(`rear23`);Ae.onpointerdown=e=>{e.preventDefault(),Ae.setPointerCapture(e.pointerId),ke.rear(!0)},Ae.onlostpointercapture=()=>ke.rear(!1);let je=0,Me=!1,L=!1,Ne=Q===2?cf(Qm,{shortcut:[...`TYUBNMLJKHIOP`].map(e=>`Key`+e).find(e=>!Object.values(Z.keys).includes(e)),balance:()=>Pm.fat,free:()=>ae||Pm.free>Date.now(),allowed:()=>M&&I.atShop(),health:()=>I.hud().health,heal:I.bandage,charge:()=>Pm.fat<1?!1:(Pm.fat--,Zm()?!0:(Pm.fat++,!1)),pause:()=>je||j||(Fe(),!je)?!1:($m.hidden=!0,!0),resume:()=>eg?.()}):void 0;$(`pause-touch`).onclick=Fe;let Pe=$(`quit-night`);Pe.onclick=()=>{Zm(),sessionStorage.removeItem(`cycle-choice`),location.href=location.pathname};function Fe(){if(!(!M||je||!mh.hidden||document.querySelector(`dialog[open]`)||I.finished())){je=performance.now(),c.stop(),ke.stop(),Pe.hidden=!1;for(let e of Ih.values())!e.paused&&!e.ended&&(_e.add(e),e.pause());Qm.classList.add(`paused`),Yh(gh),$m.scrollTop=0,eg=()=>{let e=performance.now()-je;for(let e of _e)e.play().catch(e=>console.warn(`Не удалось продолжить запись`,e));_e.clear(),I.extendPause(e),c.resume(),j&&(j+=e),z(),je=0,Me=!1,eg=void 0,$m.hidden=!0,Pe.hidden=!0,Qm.classList.remove(`paused`),ke.start(!bm&&!ke.thirdPerson)}}}window.addEventListener(`keydown`,e=>{M&&!e.repeat&&!document.querySelector(`dialog[open]`)&&mh.hidden&&(e.code===`Escape`?(e.preventDefault(),e.stopImmediatePropagation(),eg?eg():Fe()):e.code===`F2`&&!je&&(e.preventDefault(),Me=!Me,Me?document.exitPointerLock():ke.start(!0)))},!0),document.addEventListener(`pointerlockchange`,()=>{let e=L;L=document.pointerLockElement===t,L&&(Me=!1),!e||L||ke.thirdPerson||Me||Se||I.hud().hidden||!document.hasFocus()||Fe()}),window.addEventListener(`resize`,N),jh(),vh.addEventListener(`click`,()=>{try{if(bm){let e=screen.orientation;(Qm.requestFullscreen?.()??Promise.resolve()).then(()=>e?.lock?.(`landscape`)).catch(()=>void 0)}if(Pm.skin!==le){let e=If(Pm.skin);F.group.removeFromParent(),Object.assign(F,e),F.group.visible=!1,u.add(F.group)}let e=sessionStorage.getItem(`retry11`);sessionStorage.removeItem(`retry11`),ae=$(`practice23`).checked,I.start(ae),Z.third23&&!ke.thirdPerson&&ke.toggleView(),Mh.start(),Mh.play(`click`),Mh.ambientStart(Q),Mh.play(`music_start`),M=!0,$m.hidden=!0,Eh.hidden=!1,Th.hidden=!1,Qm.querySelector(`.night-bars`).hidden=!1,Qm.classList.add(`is-playing`),ke.start(!bm&&!ke.thirdPerson),Q<=2&&!e&&(ke.look(Q===1?-.75:0,0),j=performance.now(),ke.freeze(!0),Qm.classList.add(`rising`))}catch(e){$(`load-status`).textContent=e instanceof Error?e.message:`Не удалось начать ночь.`,$(`load-status`).hidden=!1,vh.disabled=!0}});let R=Dh.getContext(`2d`),Ie=document.createElement(`canvas`);Ie.width=300,Ie.height=200;let Le=document.createElement(`canvas`);Le.width=Ie.width,Le.height=Ie.height;let Re=Le.getContext(`2d`);Re.fillStyle=`#05090a`,Re.fillRect(0,0,Le.width,Le.height);let Be=!1;function Ve(e,t){let{bounds:n}=l;return[(e-n.minX)/(n.maxX-n.minX)*Ie.width,(t-n.minZ)/(n.maxZ-n.minZ)*Ie.height]}function He(e,t,n,r,i,a){let[o,s]=Ve(e,t),[c,l]=Ve(n,r);Be=!0,i&&(Ie.getContext(`2d`).fillStyle=i,Ie.getContext(`2d`).fillRect(o,s,c-o,l-s)),a&&(Ie.getContext(`2d`).strokeStyle=a,Ie.getContext(`2d`).lineWidth=1.4,Ie.getContext(`2d`).strokeRect(o,s,c-o,l-s))}function Ue(e,t,n,r,i,a=1.4){let[o,s]=Ve(e,t),[c,l]=Ve(n,r),u=Ie.getContext(`2d`);u.strokeStyle=i,u.lineWidth=a,u.beginPath(),u.moveTo(o,s),u.lineTo(c,l),u.stroke()}function We(){let e=Ie.getContext(`2d`);e.clearRect(0,0,Ie.width,Ie.height);let{bounds:t}=l;if(e.fillStyle=`#111b1c`,e.fillRect(0,0,Ie.width,Ie.height),Q===1)He(t.minX,t.minZ,t.maxX,t.maxZ,`#1b2a26`),He(-8.3,-8.8,-.1,-2.8,`#2a3833`,`#7d9287`),He(-11.3,.9,-6.7,5.1,`#2a3833`,`#7d9287`),He(14.3,3.1,20.7,7.9,`#2a3833`,`#7d9287`),He(-19.5,6.1,-14.1,10.7,`#2a3833`,`#7d9287`),He(-5.4,-8.5,-3,-5.8,`#3a3327`),He(3,-14,11,-8,`#374731`,`#a2a979`),Ue(6,-8,8,-8,`#1b2a26`,3),Ue(-2.6,-4.9,-1.9,-4.1,`#a8946a`,2),Ue(16.5,-12.9,16.5,-8.1,`#6f7c74`,2),Ue(7,2.5,7,5.4,`#6f7c74`,2),He(-21.4,-8.2,-20.8,-6.8,`#c9a86a`);else if(Q===2||Q===3){He(-24,-16,24,16,Q===2?`#60513e`:`#19382c`),Q===2&&(He(-24,-16,24,-9,`#29526a`),He(-1.5,-16,1.5,-9,`#aa8455`));for(let e of l.trails??[])for(let t=1;t<e.length;t++)Ue(e[t-1][0],e[t-1][1],e[t][0],e[t][1],`#97774f`,9);for(let e of d)e.max.z>-9&&e.max.y>0&&He(e.min.x,e.min.z,e.max.x,e.max.z,`#797265`);for(let[e,t]of Q===3?[[-15,11],[-6,1],[13,0],[13,-9],[0,-14]]:[[-12,-3],[12,-5],[0,-14]])He(e-.65,t-.5,e+.65,t+.5,`#ffcb71`)}else{He(t.minX,t.minZ,t.maxX,t.maxZ,`#18241f`);for(let e of d)He(e.min.x,e.min.z,e.max.x,e.max.z,`#515756`);He(-1,-12.6,1,-12,`#8bdbae`)}}let Ge=$(`shelter-way`),Ke=new W,qe=-1/0;function Je(e,t){let[n,r]=Ve(e,t),i=Re.createRadialGradient(n,r,9.1,n,r,26);i.addColorStop(0,`rgba(0,0,0,1)`),i.addColorStop(1,`rgba(0,0,0,0)`),Re.globalCompositeOperation=`destination-out`,Re.fillStyle=i,Re.beginPath(),Re.arc(n,r,26,0,Math.PI*2),Re.fill(),Re.globalCompositeOperation=`source-over`}function Ye(e){if(!R||!Z.minimap)return;Be||We();let t=ke.feet();if(e-qe>260&&(qe=e,Je(t.x,t.z)),R.clearRect(0,0,Dh.width,Dh.height),R.drawImage(Ie,0,0,Dh.width,Dh.height),R.drawImage(Le,0,0,Dh.width,Dh.height),Q===2){let[e,t]=Ve(4,13.2),n=e*Dh.width/Ie.width,r=t*Dh.height/Ie.height;R.fillStyle=`#153927`,R.fillRect(n-11,r-9,22,18),R.fillStyle=`#67ffad`,R.fillRect(n-7,r-2,14,4),R.fillRect(n-2,r-7,4,14)}let n=Ne?.route(),r=n?I.chart(n):l.relay?.goal();if(r&&t.y>=0){let[e,t]=r,[n,i]=Ve(e,t);R.save(),R.translate(n*Dh.width/Ie.width,Math.min(Dh.height-6,i*Dh.height/Ie.height)),R.rotate(Math.PI/4),R.fillStyle=`#78ffcd`,R.fillRect(-3,-3,6,6),R.strokeStyle=`#78ffcd`,R.strokeRect(-5,-5,10,10),R.restore()}let[i,a]=Ve(t.x,t.z);R.save(),R.translate(i/Ie.width*Dh.width,a/Ie.height*Dh.height),R.fillStyle=`#f3d39b`,R.beginPath(),R.moveTo(0,-4),R.lineTo(3,3),R.lineTo(-3,3),R.closePath(),R.fill(),R.restore()}let Xe,Ze=[],Qe=0;function z(){Xe=void 0,Ze.length=0,Qe=0}document.addEventListener(`visibilitychange`,()=>{z(),document.hidden&&Fe()}),t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),r.setAnimationLoop(null),yh.value=`Контекст WebGL потерян`}),t.addEventListener(`webglcontextrestored`,()=>{jh(),z(),r.setAnimationLoop(it)});let B,$e=!1,et=0,tt=!1,nt=Q===4?Wf(u,h,d):void 0,rt=-1/0;function it(e){let n=Xe===void 0?0:e-Xe;if(Xe=e,!(document.hidden||je)){if(!M&&!Ym&&ye.update(),Ym){let t=Math.max(0,e-Ym.start)/1e3;ng.update(),Qm.classList.toggle(`fade-out`,Ym.ending&&t>26.7);let n=$(`cue25`),i=Kp(t,Ym.ending);n.textContent!==i&&(n.textContent=i),Ym.draw(r,t)&&dg()}else if((M||!$m.hidden)&&!(!M&&e-rt<66)){if(M||(rt=e),M){let a=Math.min(n/1e3,.05);if(i?.animateHerd(e*.001),h.fov!==Z.fov&&(h.fov=Z.fov,h.updateProjectionMatrix()),ke.update(a),A+=Math.min(.32,n/1e3),D?.(A,ke.feet()),ee?.(A,h),k?.(A),j){let e=Math.max(0,(performance.now()-j)/4200);if(e<1){let t=(t,n)=>kt.smoothstep(e,t,n),n=t(.17,.52),i=t(.62,.95),a=Math.sin(Math.PI*t(.47,.86));h.position.y=.34+.53*n+.62*i-.09*a+.028*Math.sin(16*e)*(1-e),h.rotation.x=.21*(1-n)-.38*a-.08*Math.sin(10*e)*(1-e),h.rotation.y=(Q===1?-.75:0)+.14*Math.sin(9*e)*(1-i),h.rotation.z=.69*(1-n)-.08*a+.03*Math.sin(18*e)*(1-e),r.render(u,h);return}j=0,Qm.classList.remove(`rising`),ke.look(Q===1?-.75:0,0),ke.freeze(!1),I.setPrepare(Q===1?25:20),ye.hero(9)}if(nt?.update(a,ke.feet()),u.userData.gentle=Z.gentle,u.userData.facing=h.rotation.y,u.userData.lookAway=Math.cos(h.rotation.y-u.userData.hauntAngle)>.86,I.update(a,Math.min(n/1e3,.32)),I.losing()&&M){Qm.classList.add(`spent`),ue(void 0,!1,0),v?.hide(),r.render(u,h);return}if(I.departing()){Qm.classList.toggle(`at-sea`,M),ue(void 0,!1,0),v?.hide(),M&&(xh.textContent=I.hud().feedback,xh.hidden=!xh.textContent,r.render(u,h));return}let o=I.drinkAge(),s=!Z.gentle&&o>=900&&o<21e3;t.classList.toggle(`drunk`,s),s&&!Z.gentle&&(h.rotation.z+=.185*Math.sin(o*.003),h.rotation.x+=.105*Math.cos(o*.004),h.rotation.y+=.16*Math.sin(o*.0017))}if(M){let t=I.hud();t.hidden&&(h.position.copy(ke.eye()),h.position.y-=.24,t.crateView&&(h.position.set(-2.48,1.12,-4.18),h.rotation.set(-.05,2.2,0,`YXZ`)));let r=I.action();if(Ne){Ne.update(I.atShop());let e=Ne.route();if(e){let[t,n,r]=I.chart(e),i=ke.feet();h.getWorldDirection(Ke);let a=t-i.x,o=n-i.z,s=Math.atan2(Ke.x*o-Ke.z*a,Ke.x*a+Ke.z*o);Ge.classList.add(`bearing24`),Ge.style.setProperty(`--bearing`,Math.round(s*57.29578)+`deg`);let c=r+` · `+Math.ceil(Math.hypot(a,o))+` м`;Ge.hidden=!1,Ge.textContent!==c&&(Ge.textContent=c)}}let i=!r&&ie(),a=r?.label??(i?E?`Выключить свет`:`Включить свет`:``);De.hidden=!t.hidden||a===`…`;let o=a||t.hidden?``:B?.(e);if(bh.hidden=!a&&!o,o&&(bh.textContent=o),a&&(bh.textContent=(bm?`Действие`:Z.keys.interact.replace(/^Key/,``))+` · `+a),$(`night-timer`).textContent!==t.timer&&($(`night-timer`).textContent=t.timer),$(`inventory`).textContent!==t.inventory&&($(`inventory`).textContent=t.inventory),l.relay){let e=ke.feet(),t=e.y<0,n=I.keypad();if(we.hidden=!n,n){let e=(bm?``:`Клавиши 1–3 · `)+n.text;Te.textContent!==e&&(Te.textContent=e)}Ge.hidden=t,h.getWorldDirection(Ke);let[r,i]=l.relay.goal(),a=r-e.x,o=i-e.z,s=Math.atan2(Ke.x*o-Ke.z*a,Ke.x*a+Ke.z*o),c=[`↑`,`↗`,`→`,`↘`,`↓`,`↙`,`←`,`↖`][(Math.round(4*s/Math.PI)+8)%8]+`  `+[`Багажник`,`Запись`,`Реле`,`Катушка`,`Вышка`,`92 МГц`,`Рация`,`Шлагбаум`,`Выход`][l.relay.stage()];Ge.textContent!==c&&(Ge.textContent=c)}let s=t.quick.map(e=>e?.id??``).join(`,`);if(s!==fe){let e=fe.split(`,`);de=t.quick.find((t,n)=>n>=3&&t&&!e.includes(t.id))?.id??``,fe=s}let c=I.drinkAge(),d=de||t.quick[t.selected]?.id;ue(t.hidden?void 0:I.hand(c<1100?`vodka`:d??``),ke.thirdPerson,c<1100?Math.sin(Math.PI*c/1100):0),b=v?.update(e,ke.speed,ke.sprinting,ke.thirdPerson,t.hidden,t.damage,t.chaseActive,ke.lookingBack,Z.gentle)??!1,Uh.update(t.quick,de?t.quick.findIndex(e=>e?.id===de):t.selected,t.partStates),Kh(t.countdown),xh.textContent!==t.feedback&&(xh.textContent=t.feedback),xh.hidden=!t.feedback,Qm.classList.toggle(`is-hit`,t.damage),Qm.classList.toggle(`is-hidden`,t.hidden),$(`health-text`).textContent!==String(t.health)&&($(`health-fill`).style.width=t.health/2*100+`%`,$(`health-text`).textContent=String(t.health)),oe+=n/1e3,se.hidden=!Z.clock23,Z.clock23&&(se.textContent=`⏱ `+Math.floor(oe/60)+`:`+(oe%60).toFixed(1).padStart(4,`0`)),ae||km.tick(n/1e3,ke.feet(),t.hidden,t.chaseActive,ke.sprinting,t.health),qm.tick(n/1e3,ke.feet(),t.health),!$e&&ke.crouching&&Mh.play(`cloth`),$e=ke.crouching,O?.(Math.min(n/1e3,.32),u.userData.wet??0,!!u.userData.roof,Z.gentle,ke.eye().y<0),et-=Math.min(n/1e3,.05),et<=0&&Q<4&&(et=.22,Mh.rain(u.userData.wet??0,u.userData.roof??0)),Q===2&&u.userData.ship!==tt&&u.userData.ship!==void 0&&(tt=u.userData.ship,tt&&Mh.play(`horn`)),ke.stamina<=0&&I.exhausted(),Mh.breathe(ke.stamina);let f=Math.round(ke.stamina);$(`stamina-text`).textContent!==String(f)&&($(`stamina-fill`).style.width=f+`%`,$(`stamina-text`).textContent=String(f)),Qm.classList.toggle(`is-tired`,f<22),ye.update(),Ye(e)}if(M){if(M&&n>0&&(Ze.push(n),Qe+=n),Qe>=1e3){Ze.sort((e,t)=>e-t);let e=Ze[Math.ceil(Ze.length*.95)-1];yh.value=Math.round(Ze.length*1e3/Qe)+` FPS · p95 `+e.toFixed(1)+` мс`;let t=e>26&&Qe/Ze.length>19;ne=e<20&&Qe/Ze.length<17.6?ne+1:0;let n=bm?Math.min(.81,.8/gm[Z.profile].resolution):.67,i=Math.max(n,Math.min(1,te+(t?e>45?-.105:-.055:ne>=3?.035:0)));if(Math.abs(i-te)>.001){te=i;let e=!bm&&Z.profile===`High`&&(y?i<.91:i<=.68);y=e;let t=e?1:bm?i<.65?3:i<.8?2:+(i<.94):0;P===t?r.setPixelRatio(Math.min(window.devicePixelRatio||1,gm[Z.profile].resolution)*i):(P=t,re())}Ze.length=0,Qe=0}g()&&(b||!y&&e>=x)&&(r.shadowMap.needsUpdate=!0,p.shadow.autoUpdate=!1,p.shadow.needsUpdate=e>=x,p.shadow.needsUpdate&&(x=e+(te<.78?850:145))),g()&&!y&&_&&Z.film25?_(e,b,Z.gentle):r.render(u,h)}}}}if(r.setAnimationLoop(it),await m,Q===3&&jf(u),(Q===1||Q===2)&&Mf(u,h,d,Q===1),await xf(),g()&&(S=Ef(u,r.capabilities.getMaxAnisotropy()),r.extensions.has(`KHR_parallel_shader_compile`)&&await r.compileAsync(u,h)),!await e)throw Error(`Не удалось проверить ресурсы.`);B=Lp(u,h,f),jh(),r.shadowMap.needsUpdate=!0,gg(`Готово`,100),Ah=!0,vh.disabled=!1,$(`load-status`).hidden=!0,hg()}if(bg().catch(e=>{let t=document.createElement(`p`);t.className=`farm-error`,t.setAttribute(`role`,`alert`),t.textContent=e instanceof Error?e.message:`Не удалось запустить 3D-сцену.`,Qm.replaceChildren(t),console.error(e)}),location.hostname!==`appassets.androidplatform.net`&&`serviceWorker`in navigator&&window.isSecureContext&&location.protocol.startsWith(`http`)&&navigator.serviceWorker.register(`/nikita-horror/sw.js`).catch(()=>{}),`serviceWorker`in navigator&&location.protocol.startsWith(`http`)&&window.isSecureContext){let e=async()=>{try{let e=navigator.serviceWorker.controller;if(!e)return;let t=new MessageChannel;t.port1.onmessage=e=>{e.data===25&&($(`ready20`).textContent=`Можно играть без сети · v25`),t.port1.close()},e.postMessage(`offline-status`,[t.port2])}catch{$(`ready20`).textContent=`Не удалось проверить кэш`}};navigator.serviceWorker.addEventListener(`controllerchange`,e),e()}export{Vr as $,In as A,$o as At,Me as B,Oa as C,t as Ct,Ge as D,Li as Dt,Aa as E,so as Et,Ri as F,U as Ft,fa as G,Xo as H,Ki as I,W as It,l as J,da as K,Mr as L,Bs as Lt,tc as M,Jt as Mt,Yo as N,$s as Nt,Ko as O,Mi as Ot,Cc as P,es as Pt,xc as Q,Fr as R,Rt as S,Rs as St,bc as T,Ln as Tt,sa as U,L as V,$i as W,Be as X,c as Y,qs as Z,xa as _,_c as _t,Df as a,ps as at,n as b,zc as bt,wf as c,i as ct,Vs as d,Is as dt,kt as et,Ni as f,Dn as ft,jr as g,Qo as gt,gr as h,pc as ht,Kf as i,hs as it,K as j,hc as jt,Xs as k,Cr as kt,bf as l,o as lt,J as m,vc as mt,sp as n,q as nt,Tf as o,fs as ot,Qn as p,Zo as pt,s as q,$f as r,li as rt,Sf as s,r as st,Bp as t,en as tt,_f as u,a as ut,Ta as v,va as vt,Da as w,ze as wt,Pn as x,At as xt,Ea as y,pa as yt,Cs as z};