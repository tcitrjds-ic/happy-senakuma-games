var $u=Object.defineProperty;var Zu=(i,t,e)=>t in i?$u(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var it=(i,t,e)=>Zu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _c="170",ju=0,Vc=1,Ku=2,Uh=1,Ju=2,Xn=3,fi=0,Qe=1,an=2,hi=0,Pi=1,nr=2,Wc=3,Xc=4,Nh=5,Ti=100,Qu=101,tf=102,ef=103,nf=104,sf=200,Fh=201,rf=202,of=203,Sa=204,ho=205,af=206,cf=207,lf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,ba=0,Ea=1,wa=2,ds=3,Ta=4,Aa=5,Ca=6,Ra=7,So=0,gf=1,_f=2,ui=0,xf=1,vf=2,Mf=3,yf=4,Sf=5,bf=6,Ef=7,Oh=300,ps=301,ms=302,Pa=303,La=304,bo=306,ir=1e3,Ci=1001,Ia=1002,Ze=1003,wf=1004,xr=1005,Pn=1006,Io=1007,Ri=1008,Zn=1009,zh=1010,Bh=1011,sr=1012,xc=1013,Li=1014,Ln=1015,dr=1016,vc=1017,Mc=1018,gs=1020,kh=35902,Gh=1021,Hh=1022,En=1023,Vh=1024,Wh=1025,us=1026,_s=1027,yc=1028,Sc=1029,Xh=1030,bc=1031,Ec=1033,eo=33776,no=33777,io=33778,so=33779,Da=35840,Ua=35841,Na=35842,Fa=35843,Oa=36196,za=37492,Ba=37496,ka=37808,Ga=37809,Ha=37810,Va=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,$a=37816,Za=37817,ja=37818,Ka=37819,Ja=37820,Qa=37821,ro=36492,tc=36494,ec=36495,qh=36283,nc=36284,ic=36285,sc=36286,Tf=3200,Af=3201,wc=0,Cf=1,ai="",Te="srgb",Ms="srgb-linear",Eo="linear",me="srgb",Gi=7680,qc=519,Rf=512,Pf=513,Lf=514,Yh=515,If=516,Df=517,Uf=518,Nf=519,rc=35044,Yc="300 es",Yn=2e3,uo=2001;class ys{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $c=1234567;const Zs=Math.PI/180,rr=180/Math.PI;function In(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function Tc(i,t){return(i%t+t)%t}function Ff(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Of(i,t,e){return i!==t?(e-i)/(t-i):0}function js(i,t,e){return(1-e)*i+e*t}function zf(i,t,e,n){return js(i,t,1-Math.exp(-e*n))}function Bf(i,t=1){return t-Math.abs(Tc(i,t*2)-t)}function kf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vf(i,t){return i+Math.random()*(t-i)}function Wf(i){return i*(.5-Math.random())}function Xf(i){i!==void 0&&($c=i);let t=$c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qf(i){return i*Zs}function Yf(i){return i*rr}function $f(i){return(i&i-1)===0&&i!==0}function Zf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ae={DEG2RAD:Zs,RAD2DEG:rr,generateUUID:In,clamp:Oe,euclideanModulo:Tc,mapLinear:Ff,inverseLerp:Of,lerp:js,damp:zf,pingpong:Bf,smoothstep:kf,smootherstep:Gf,randInt:Hf,randFloat:Vf,randFloatSpread:Wf,seededRandom:Xf,degToRad:qf,radToDeg:Yf,isPowerOfTwo:$f,ceilPowerOfTwo:Zf,floorPowerOfTwo:jf,setQuaternionFromProperEuler:Kf,normalize:de,denormalize:bn};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,a,o,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],_=s[4],v=s[7],C=s[2],E=s[5],T=s[8];return r[0]=a*x+o*M+c*C,r[3]=a*g+o*_+c*E,r[6]=a*p+o*v+c*T,r[1]=l*x+h*M+u*C,r[4]=l*g+h*_+u*E,r[7]=l*p+h*v+u*T,r[2]=f*x+d*M+m*C,r[5]=f*g+d*_+m*E,r[8]=f*p+d*v+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Do.makeScale(t,e)),this}rotate(t){return this.premultiply(Do.makeRotation(-t)),this}translate(t,e){return this.premultiply(Do.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Do=new qt;function $h(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jf(){const i=or("canvas");return i.style.display="block",i}const Zc={};function qs(i){i in Zc||(Zc[i]=!0,console.warn(i))}function Qf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function td(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ed(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?Eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const jc=[.64,.33,.3,.6,.15,.06],Kc=[.2126,.7152,.0722],Jc=[.3127,.329],Qc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tl=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[Ms]:{primaries:jc,whitePoint:Jc,transfer:Eo,toXYZ:Qc,fromXYZ:tl,luminanceCoefficients:Kc,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:jc,whitePoint:Jc,transfer:me,toXYZ:Qc,fromXYZ:tl,luminanceCoefficients:Kc,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});let Hi;class nd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Hi===void 0&&(Hi=or("canvas")),Hi.width=t.width,Hi.height=t.height;const n=Hi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Hi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=or("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let id=0;class Zh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=In(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?nd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sd=0;class Ge extends ys{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Ci,s=Ci,r=Pn,a=Ri,o=En,c=Zn,l=Ge.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=In(),this.name="",this.source=new Zh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ir:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ir:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Oh;Ge.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(l+1)/2,v=(d+1)/2,C=(p+1)/2,E=(h+f)/4,T=(u+x)/4,R=(m+g)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=T/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=R/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class rd extends ys{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Zh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends rd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jh extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class od extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-o;const p=c*f+l*d+h*m+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const C=Math.sqrt(_),E=Math.atan2(C,p*M);g=Math.sin(g*E)/C,o=Math.sin(o*E)/C}const v=o*M;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-o){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-o*d,t[e+2]=l*m+h*d+o*f-c*u,t[e+3]=h*m-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(el.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(el.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new P,el=new Ss;class Fi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),Mr.subVectors(this.max,Cs),Vi.subVectors(t.a,Cs),Wi.subVectors(t.b,Cs),Xi.subVectors(t.c,Cs),ti.subVectors(Wi,Vi),ei.subVectors(Xi,Wi),gi.subVectors(Vi,Xi);let e=[0,-ti.z,ti.y,0,-ei.z,ei.y,0,-gi.z,gi.y,ti.z,0,-ti.x,ei.z,0,-ei.x,gi.z,0,-gi.x,-ti.y,ti.x,0,-ei.y,ei.x,0,-gi.y,gi.x,0];return!Fo(e,Vi,Wi,Xi,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,Vi,Wi,Xi,Mr))?!1:(yr.crossVectors(ti,ei),e=[yr.x,yr.y,yr.z],Fo(e,Vi,Wi,Xi,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new P,new P,new P,new P,new P,new P,new P,new P],vn=new P,vr=new Fi,Vi=new P,Wi=new P,Xi=new P,ti=new P,ei=new P,gi=new P,Cs=new P,Mr=new P,yr=new P,_i=new P;function Fo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_i.fromArray(i,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=t.dot(_i),l=e.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const ad=new Fi,Rs=new P,Oo=new P;class Oi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ad.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);const e=Rs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(Oo)),this.expandByPoint(Rs.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new P,zo=new P,Sr=new P,ni=new P,Bo=new P,br=new P,ko=new P;class wo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),ni.copy(this.origin).sub(zo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Sr),o=ni.dot(this.direction),c=-ni.dot(Sr),l=ni.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zo).addScaledVector(Sr,f),d}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);const n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){Bo.subVectors(e,t),br.subVectors(n,t),ko.crossVectors(Bo,br);let a=this.direction.dot(ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,t);const c=o*this.direction.dot(br.crossVectors(ni,br));if(c<0)return null;const l=o*this.direction.dot(Bo.cross(ni));if(l<0||c+l>a)return null;const h=-o*ni.dot(ko);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,g){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,g)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),r=1/qi.setFromMatrixColumn(t,1).length(),a=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-o*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,x=o*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*c,d=a*l,m=o*c,x=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,ld)}lookAt(t,e,n){const s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ii.crossVectors(n,sn),ii.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ii.crossVectors(n,sn)),ii.normalize(),Er.crossVectors(sn,ii),s[0]=ii.x,s[4]=Er.x,s[8]=sn.x,s[1]=ii.y,s[5]=Er.y,s[9]=sn.y,s[2]=ii.z,s[6]=Er.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],_=n[7],v=n[11],C=n[15],E=s[0],T=s[4],R=s[8],w=s[12],y=s[1],L=s[5],V=s[9],z=s[13],G=s[2],W=s[6],X=s[10],D=s[14],O=s[3],j=s[7],Q=s[11],nt=s[15];return r[0]=a*E+o*y+c*G+l*O,r[4]=a*T+o*L+c*W+l*j,r[8]=a*R+o*V+c*X+l*Q,r[12]=a*w+o*z+c*D+l*nt,r[1]=h*E+u*y+f*G+d*O,r[5]=h*T+u*L+f*W+d*j,r[9]=h*R+u*V+f*X+d*Q,r[13]=h*w+u*z+f*D+d*nt,r[2]=m*E+x*y+g*G+p*O,r[6]=m*T+x*L+g*W+p*j,r[10]=m*R+x*V+g*X+p*Q,r[14]=m*w+x*z+g*D+p*nt,r[3]=M*E+_*y+v*G+C*O,r[7]=M*T+_*L+v*W+C*j,r[11]=M*R+_*V+v*X+C*Q,r[15]=M*w+_*z+v*D+C*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+x*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+g*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*l-x*f*l+x*c*d-o*g*d-u*c*p+o*f*p,_=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,v=h*x*l-m*u*l+m*o*d-a*x*d-h*o*p+a*u*p,C=m*u*c-h*x*c-m*o*f+a*x*f+h*o*g-a*u*g,E=e*M+n*_+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*T,t[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*p+n*c*p)*T,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*T,t[4]=_*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*T,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*T,t[8]=v*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(a*x*r-m*o*r+m*n*l-e*x*l-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*T,t[12]=C*T,t[13]=(h*x*s-m*u*s+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*o*s-a*x*s-m*n*c+e*x*c+a*n*g-e*o*g)*T,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,M=c*l,_=c*h,v=c*u,C=n.x,E=n.y,T=n.z;return s[0]=(1-(x+p))*C,s[1]=(d+v)*C,s[2]=(m-_)*C,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(f+p))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(m+_)*T,s[9]=(g-M)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=qi.set(s[0],s[1],s[2]).length();const a=qi.set(s[4],s[5],s[6]).length(),o=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const l=1/r,h=1/a,u=1/o;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,m;if(o===Yn)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===uo)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h;let m,x;if(o===Yn)m=(a+r)*u,x=-2*u;else if(o===uo)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qi=new P,Mn=new ce,cd=new P(0,0,0),ld=new P(1,1,1),ii=new P,Er=new P,sn=new P,nl=new ce,il=new Ss;class _n{constructor(t=0,e=0,n=0,s=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return il.setFromEuler(this),this.setFromQuaternion(il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hd=0;const sl=new P,Yi=new Ss,Hn=new ce,wr=new P,Ps=new P,ud=new P,fd=new Ss,rl=new P(1,0,0),ol=new P(0,1,0),al=new P(0,0,1),cl={type:"added"},dd={type:"removed"},$i={type:"childadded",child:null},Go={type:"childremoved",child:null};class Ce extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new P,e=new _n,n=new Ss,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new qt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(rl,t)}rotateY(t){return this.rotateOnAxis(ol,t)}rotateZ(t){return this.rotateOnAxis(al,t)}translateOnAxis(t,e){return sl.copy(t).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rl,t)}translateY(t){return this.translateOnAxis(ol,t)}translateZ(t){return this.translateOnAxis(al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ps,wr,this.up):Hn.lookAt(wr,Ps,this.up),this.quaternion.setFromRotationMatrix(Hn),s&&(Hn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cl),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dd),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cl),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new P(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new P,Vn=new P,Ho=new P,Wn=new P,Zi=new P,ji=new P,ll=new P,Vo=new P,Wo=new P,Xo=new P,qo=new ge,Yo=new ge,$o=new ge;class mn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Vn.subVectors(n,e),Ho.subVectors(t,e);const a=yn.dot(yn),o=yn.dot(Vn),c=yn.dot(Ho),l=Vn.dot(Vn),h=Vn.dot(Ho),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(a,Wn.y),c.addScaledVector(o,Wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return qo.setScalar(0),Yo.setScalar(0),$o.setScalar(0),qo.fromBufferAttribute(t,e),Yo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(qo,r.x),a.addScaledVector(Yo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Vn.subVectors(t,e),yn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),yn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return mn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return mn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return mn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return mn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return mn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;Zi.subVectors(s,n),ji.subVectors(r,n),Vo.subVectors(t,n);const c=Zi.dot(Vo),l=ji.dot(Vo);if(c<=0&&l<=0)return e.copy(n);Wo.subVectors(t,s);const h=Zi.dot(Wo),u=ji.dot(Wo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Zi,a);Xo.subVectors(t,r);const d=Zi.dot(Xo),m=ji.dot(Xo);if(m>=0&&d<=m)return e.copy(r);const x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ji,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ll.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(ll,o);const p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Zi,a).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function Zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ae.workingColorSpace){if(t=Tc(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Zo(a,r,t+1/3),this.g=Zo(a,r,t),this.b=Zo(a,r,t-1/3)}return ae.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return ae.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Oe(Ve.r*255,0,255))*65536+Math.round(Oe(Ve.g*255,0,255))*256+Math.round(Oe(Ve.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Te){ae.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(si),this.setHSL(si.h+t,si.s+e,si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(si),t.getHSL(Tr);const n=js(si.h,Tr.h,e),s=js(si.s,Tr.s,e),r=js(si.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Yt;Yt.NAMES=Kh;let pd=0;class jn extends ys{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=In(),this.name="",this.blending=Pi,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ho,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dn extends jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new P,Ar=new at;class De{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}}class Jh extends De{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qh extends De{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends De{constructor(t,e,n){super(new Float32Array(t),e,n)}}let md=0;const dn=new ce,jo=new Ce,Ki=new P,rn=new Fi,Ls=new Fi,Fe=new P;class Me extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($h(t)?Qh:Jh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(rn.min,Ls.min),rn.expandByPoint(Fe),Fe.addVectors(rn.max,Ls.max),rn.expandByPoint(Fe)):(rn.expandByPoint(Ls.min),rn.expandByPoint(Ls.max))}rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fe.fromBufferAttribute(o,l),c&&(Ki.fromBufferAttribute(t,l),Fe.add(Ki)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new De(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new P,c[R]=new P;const l=new P,h=new P,u=new P,f=new at,d=new at,m=new at,x=new P,g=new P;function p(R,w,y){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),m.sub(f);const L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),o[R].add(x),o[w].add(x),o[y].add(x),c[R].add(g),c[w].add(g),c[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){const y=M[R],L=y.start,V=y.count;for(let z=L,G=L+V;z<G;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const _=new P,v=new P,C=new P,E=new P;function T(R){C.fromBufferAttribute(s,R),E.copy(C);const w=o[R];_.copy(w),_.sub(C.multiplyScalar(C.dot(w))).normalize(),v.crossVectors(E,w);const L=v.dot(c[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,w=M.length;R<w;++R){const y=M[R],L=y.start,V=y.count;for(let z=L,G=L+V;z<G;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new De(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hl=new ce,xi=new wo,Cr=new Oi,ul=new P,Rr=new P,Pr=new P,Lr=new P,Ko=new P,Ir=new P,fl=new P,Dr=new P;class ne extends Ce{constructor(t=new Me,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ko.fromBufferAttribute(u,t),a?Ir.addScaledVector(Ko,h):Ir.addScaledVector(Ko.sub(e),h))}e.add(Ir)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),xi.copy(t.ray).recast(t.near),!(Cr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Cr,ul)===null||xi.origin.distanceToSquared(ul)>(t.far-t.near)**2))&&(hl.copy(r).invert(),xi.copy(t.ray).applyMatrix4(hl),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,C=_;v<C;v+=3){const E=o.getX(v),T=o.getX(v+1),R=o.getX(v+2);s=Ur(this,p,t,n,l,h,u,E,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=o.getX(g),_=o.getX(g+1),v=o.getX(g+2);s=Ur(this,a,t,n,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=M,C=_;v<C;v+=3){const E=v,T=v+1,R=v+2;s=Ur(this,p,t,n,l,h,u,E,T,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=g,_=g+1,v=g+2;s=Ur(this,a,t,n,l,h,u,M,_,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function gd(i,t,e,n,s,r,a,o){let c;if(t.side===Qe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===fi,o),c===null)return null;Dr.copy(o),Dr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Dr);return l<e.near||l>e.far?null:{distance:l,point:Dr.clone(),object:i}}function Ur(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Rr),i.getVertexPosition(c,Pr),i.getVertexPosition(l,Lr);const h=gd(i,t,e,n,Rr,Pr,Lr,fl);if(h){const u=new P;mn.getBarycoord(fl,Rr,Pr,Lr,u),s&&(h.uv=mn.getInterpolatedAttribute(s,o,c,l,u,new at)),r&&(h.uv1=mn.getInterpolatedAttribute(r,o,c,l,u,new at)),a&&(h.normal=mn.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new P,materialIndex:0};mn.getNormal(Rr,Pr,Lr,f.normal),h.face=f,h.barycoord=u}return h}class tn extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function m(x,g,p,M,_,v,C,E,T,R,w){const y=v/T,L=C/R,V=v/2,z=C/2,G=E/2,W=T+1,X=R+1;let D=0,O=0;const j=new P;for(let Q=0;Q<X;Q++){const nt=Q*L-z;for(let pt=0;pt<W;pt++){const wt=pt*y-V;j[x]=wt*M,j[g]=nt*_,j[p]=G,l.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[p]=E>0?1:-1,h.push(j.x,j.y,j.z),u.push(pt/T),u.push(1-Q/R),D+=1}}for(let Q=0;Q<R;Q++)for(let nt=0;nt<T;nt++){const pt=f+nt+W*Q,wt=f+nt+W*(Q+1),q=f+(nt+1)+W*(Q+1),st=f+(nt+1)+W*Q;c.push(pt,wt,st),c.push(wt,q,st),O+=6}o.addGroup(d,O,w),d+=O,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=xs(i[e]);for(const s in n)t[s]=n[s]}return t}function _d(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const xd={clone:xs,merge:$e};var vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class eu extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new P,dl=new at,pl=new at;class on extends eu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,dl,pl),e.subVectors(pl,dl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ji=-90,Qi=1;class yd extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(Ji,Qi,t,e);s.layers=this.layers,this.add(s);const r=new on(Ji,Qi,t,e);r.layers=this.layers,this.add(r);const a=new on(Ji,Qi,t,e);a.layers=this.layers,this.add(a);const o=new on(Ji,Qi,t,e);o.layers=this.layers,this.add(o);const c=new on(Ji,Qi,t,e);c.layers=this.layers,this.add(c);const l=new on(Ji,Qi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class nu extends Ge{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Sd extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new nu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:hi});r.uniforms.tEquirect.value=e;const a=new ne(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=Pn),new yd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Jo=new P,bd=new P,Ed=new qt;class Ei{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Jo.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ed.getNormalMatrix(t),s=this.coplanarPoint(Jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Oi,Nr=new P;class Cc{constructor(t=new Ei,e=new Ei,n=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],M=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,g-d,v-p).normalize(),n[1].setComponents(c+r,f+l,g+d,v+p).normalize(),n[2].setComponents(c+a,f+h,g+m,v+M).normalize(),n[3].setComponents(c-a,f-h,g-m,v-M).normalize(),n[4].setComponents(c-o,f-u,g-x,v-_).normalize(),e===Yn)n[5].setComponents(c+o,f+u,g+x,v+_).normalize();else if(e===uo)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function iu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wd(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}class be extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const M=p*f-a;for(let _=0;_<l;_++){const v=_*u-r;m.push(v,-M,0),x.push(0,0,1),g.push(_/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<o;M++){const _=M+l*p,v=M+l*(p+1),C=M+1+l*(p+1),E=M+1+l*p;d.push(_,v,E),d.push(v,C,E)}this.setIndex(d),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.width,t.height,t.widthSegments,t.heightSegments)}}var Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ad=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Id=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Od=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,kd=`#ifdef USE_BUMPMAP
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,jd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kd=`vec3 transformedNormal = objectNormal;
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
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bp=`PhysicalMaterial material;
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
#endif`,Ep=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,u0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const w0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,z0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,G0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,q0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,$0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,j0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,J0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Td,alphahash_pars_fragment:Ad,alphamap_fragment:Cd,alphamap_pars_fragment:Rd,alphatest_fragment:Pd,alphatest_pars_fragment:Ld,aomap_fragment:Id,aomap_pars_fragment:Dd,batching_pars_vertex:Ud,batching_vertex:Nd,begin_vertex:Fd,beginnormal_vertex:Od,bsdfs:zd,iridescence_fragment:Bd,bumpmap_pars_fragment:kd,clipping_planes_fragment:Gd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Wd,color_fragment:Xd,color_pars_fragment:qd,color_pars_vertex:Yd,color_vertex:$d,common:Zd,cube_uv_reflection_fragment:jd,defaultnormal_vertex:Kd,displacementmap_pars_vertex:Jd,displacementmap_vertex:Qd,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:op,envmap_pars_vertex:ap,envmap_physical_pars_fragment:xp,envmap_vertex:cp,fog_vertex:lp,fog_pars_vertex:hp,fog_fragment:up,fog_pars_fragment:fp,gradientmap_pars_fragment:dp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:_p,lights_toon_fragment:vp,lights_toon_pars_fragment:Mp,lights_phong_fragment:yp,lights_phong_pars_fragment:Sp,lights_physical_fragment:bp,lights_physical_pars_fragment:Ep,lights_fragment_begin:wp,lights_fragment_maps:Tp,lights_fragment_end:Ap,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Rp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Ip,map_pars_fragment:Dp,map_particle_fragment:Up,map_particle_pars_fragment:Np,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Op,morphinstance_vertex:zp,morphcolor_vertex:Bp,morphnormal_vertex:kp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Hp,normal_fragment_begin:Vp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:Jp,opaque_fragment:Qp,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:c0,shadowmap_vertex:l0,shadowmask_pars_fragment:h0,skinbase_vertex:u0,skinning_pars_vertex:f0,skinning_vertex:d0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:_0,tonemapping_pars_fragment:x0,transmission_fragment:v0,transmission_pars_fragment:M0,uv_pars_fragment:y0,uv_pars_vertex:S0,uv_vertex:b0,worldpos_vertex:E0,background_vert:w0,background_frag:T0,backgroundCube_vert:A0,backgroundCube_frag:C0,cube_vert:R0,cube_frag:P0,depth_vert:L0,depth_frag:I0,distanceRGBA_vert:D0,distanceRGBA_frag:U0,equirect_vert:N0,equirect_frag:F0,linedashed_vert:O0,linedashed_frag:z0,meshbasic_vert:B0,meshbasic_frag:k0,meshlambert_vert:G0,meshlambert_frag:H0,meshmatcap_vert:V0,meshmatcap_frag:W0,meshnormal_vert:X0,meshnormal_frag:q0,meshphong_vert:Y0,meshphong_frag:$0,meshphysical_vert:Z0,meshphysical_frag:j0,meshtoon_vert:K0,meshtoon_frag:J0,points_vert:Q0,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},xt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Rn={basic:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:$e([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:$e([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:$e([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:$e([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:$e([xt.points,xt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:$e([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:$e([xt.common,xt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:$e([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:$e([xt.sprite,xt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:$e([xt.common,xt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:$e([xt.lights,xt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Rn.physical={uniforms:$e([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Fr={r:0,b:0,g:0},Mi=new _n,rm=new ce;function om(i,t,e,n,s,r,a){const o=new Yt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const v=m(M);v===null?p(o,c):v&&v.isColor&&(p(v,1),_=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,_){const v=m(_);v&&(v.isCubeTexture||v.mapping===bo)?(h===void 0&&(h=new ne(new tn(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:xs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(_.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(Mi)),h.material.toneMapped=ae.getTransfer(v.colorSpace)!==me,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ne(new be(2,2),new ln({name:"BackgroundMaterial",uniforms:xs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ae.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Fr,tu(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:x,addToRenderList:g}}function am(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(y,L,V,z,G){let W=!1;const X=u(z,V,L);r!==X&&(r=X,l(r.object)),W=d(y,z,V,G),W&&m(y,z,V,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,v(y,L,V,z),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,L,V){const z=V.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let W=G[L.id];W===void 0&&(W={},G[L.id]=W);let X=W[z];return X===void 0&&(X=f(c()),W[z]=X),X}function f(y){const L=[],V=[],z=[];for(let G=0;G<e;G++)L[G]=0,V[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:z,object:y,attributes:{},index:null}}function d(y,L,V,z){const G=r.attributes,W=L.attributes;let X=0;const D=V.getAttributes();for(const O in D)if(D[O].location>=0){const Q=G[O];let nt=W[O];if(nt===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),Q===void 0||Q.attribute!==nt||nt&&Q.data!==nt.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function m(y,L,V,z){const G={},W=L.attributes;let X=0;const D=V.getAttributes();for(const O in D)if(D[O].location>=0){let Q=W[O];Q===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));const nt={};nt.attribute=Q,Q&&Q.data&&(nt.data=Q.data),G[O]=nt,X++}r.attributes=G,r.attributesNum=X,r.index=z}function x(){const y=r.newAttributes;for(let L=0,V=y.length;L<V;L++)y[L]=0}function g(y){p(y,0)}function p(y,L){const V=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;V[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),G[y]!==L&&(i.vertexAttribDivisor(y,L),G[y]=L)}function M(){const y=r.newAttributes,L=r.enabledAttributes;for(let V=0,z=L.length;V<z;V++)L[V]!==y[V]&&(i.disableVertexAttribArray(V),L[V]=0)}function _(y,L,V,z,G,W,X){X===!0?i.vertexAttribIPointer(y,L,V,G,W):i.vertexAttribPointer(y,L,V,z,G,W)}function v(y,L,V,z){x();const G=z.attributes,W=V.getAttributes(),X=L.defaultAttributeValues;for(const D in W){const O=W[D];if(O.location>=0){let j=G[D];if(j===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(j=y.instanceColor)),j!==void 0){const Q=j.normalized,nt=j.itemSize,pt=t.get(j);if(pt===void 0)continue;const wt=pt.buffer,q=pt.type,st=pt.bytesPerElement,Mt=q===i.INT||q===i.UNSIGNED_INT||j.gpuType===xc;if(j.isInterleavedBufferAttribute){const lt=j.data,Pt=lt.stride,kt=j.offset;if(lt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<O.locationSize;Ot++)p(O.location+Ot,lt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ot=0;Ot<O.locationSize;Ot++)g(O.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let Ot=0;Ot<O.locationSize;Ot++)_(O.location+Ot,nt/O.locationSize,q,Q,Pt*st,(kt+nt/O.locationSize*Ot)*st,Mt)}else{if(j.isInstancedBufferAttribute){for(let lt=0;lt<O.locationSize;lt++)p(O.location+lt,j.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let lt=0;lt<O.locationSize;lt++)g(O.location+lt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let lt=0;lt<O.locationSize;lt++)_(O.location+lt,nt/O.locationSize,q,Q,nt*st,nt/O.locationSize*lt*st,Mt)}}else if(X!==void 0){const Q=X[D];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}M()}function C(){R();for(const y in n){const L=n[y];for(const V in L){const z=L[V];for(const G in z)h(z[G].object),delete z[G];delete L[V]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const V in L){const z=L[V];for(const G in z)h(z[G].object),delete z[G];delete L[V]}delete n[y.id]}function T(y){for(const L in n){const V=n[L];if(V[y.id]===void 0)continue;const z=V[y.id];for(const G in z)h(z[G].object),delete z[G];delete V[y.id]}}function R(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function cm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==En&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const R=T===dr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ln&&!R)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function hm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Ei,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const M=r?0:n,_=M*4;let v=p.clippingState||null;c.value=v,v=h(m,f,_,d);for(let C=0;C!==_;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=c.value,m!==!0||g===null){const p=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function um(i){let t=new WeakMap;function e(a,o){return o===Pa?a.mapping=ps:o===La&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Pa||o===La)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Sd(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class su extends eu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const cs=4,ml=[.125,.215,.35,.446,.526,.582],Ai=20,Qo=new su,gl=new Yt;let ta=null,ea=0,na=0,ia=!1;const wi=(1+Math.sqrt(5))/2,ts=1/wi,_l=[new P(-wi,ts,0),new P(wi,ts,0),new P(-ts,0,wi),new P(ts,0,wi),new P(0,wi,-ts),new P(0,wi,ts),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class xl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ta=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ta,ea,na),this._renderer.xr.enabled=ia,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ta=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pn,minFilter:Pn,generateMipmaps:!1,type:dr,format:En,colorSpace:Ms,depthBuffer:!1},s=vl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fm(r)),this._blurMaterial=dm(r,t,e)}return s}_compileMaterial(t){const e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,Qo)}_sceneToCubeUV(t,e,n,s){const o=new on(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(gl),h.toneMapping=ui,h.autoClear=!1;const d=new Dn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new ne(new tn,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(gl),x=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):M===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const _=this._cubeSize;Or(s,M*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ml());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Or(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Qo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_l[(s-r-1)%_l.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ne(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ai-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Ai;g>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ai}`);const p=[];let M=0;for(let T=0;T<Ai;++T){const R=T/x,w=Math.exp(-R*R/2);p.push(w),T===0?M+=w:T<g&&(M+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const v=this._sizeLods[s],C=3*v*(s>_-cs?s-_+cs:0),E=4*(this._cubeSize-v);Or(e,C,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Qo)}}function fm(i){const t=[],e=[],n=[];let s=i;const r=i-cs+1+ml.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-cs?c=ml[a-i+cs-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let E=0;E<d;E++){const T=E%3*2/3-1,R=E>2?0:-1,w=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];M.set(w,x*m*E),_.set(f,g*m*E);const y=[E,E,E,E,E,E];v.set(y,p*m*E)}const C=new Me;C.setAttribute("position",new De(M,x)),C.setAttribute("uv",new De(_,g)),C.setAttribute("faceIndex",new De(v,p)),t.push(C),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vl(i,t,e){const n=new Ii(i,t,e);return n.texture.mapping=bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function dm(i,t,e){const n=new Float32Array(Ai),s=new P(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ml(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function yl(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Rc(){return`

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
	`}function pm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Pa||c===La,h=c===ps||c===ms;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new xl(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new xl(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function mm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let _=0,v=M.length;_<v;_+=3){const C=M[_+0],E=M[_+1],T=M[_+2];f.push(C,E,E,T,T,C)}}else if(m!==void 0){const M=m.array;x=m.version;for(let _=0,v=M.length/3-1;_<v;_+=3){const C=_+0,E=_+1,T=_+2;f.push(C,E,E,T,T,C)}}else return;const g=new($h(f)?Qh:Jh)(f,1);g.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function _m(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function xm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vm(i,t,e){const n=new WeakMap,s=new ge;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var d=y;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),x===!0&&(v=2),g===!0&&(v=3);let C=o.attributes.position.count*v,E=1;C>t.maxTextureSize&&(E=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const T=new Float32Array(C*E*4*u),R=new jh(T,C,E,u);R.type=Ln,R.needsUpdate=!0;const w=v*4;for(let L=0;L<u;L++){const V=p[L],z=M[L],G=_[L],W=C*E*4*L;for(let X=0;X<V.count;X++){const D=X*w;m===!0&&(s.fromBufferAttribute(V,X),T[W+D+0]=s.x,T[W+D+1]=s.y,T[W+D+2]=s.z,T[W+D+3]=0),x===!0&&(s.fromBufferAttribute(z,X),T[W+D+4]=s.x,T[W+D+5]=s.y,T[W+D+6]=s.z,T[W+D+7]=0),g===!0&&(s.fromBufferAttribute(G,X),T[W+D+8]=s.x,T[W+D+9]=s.y,T[W+D+10]=s.z,T[W+D+11]=G.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new at(C,E)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class ru extends Ge{constructor(t,e,n,s,r,a,o,c,l,h=us){if(h!==us&&h!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===us&&(n=Li),n===void 0&&h===_s&&(n=gs),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ze,this.minFilter=c!==void 0?c:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ou=new Ge,Sl=new ru(1,1),au=new jh,cu=new od,lu=new nu,bl=[],El=[],wl=new Float32Array(16),Tl=new Float32Array(9),Al=new Float32Array(4);function bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=bl[s];if(r===void 0&&(r=new Float32Array(s),bl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=El[t];e===void 0&&(e=new Int32Array(t),El[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ym(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Al.set(n),i.uniformMatrix2fv(this.addr,!1,Al),Ne(e,n)}}function Tm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Tl.set(n),i.uniformMatrix3fv(this.addr,!1,Tl),Ne(e,n)}}function Am(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;wl.set(n),i.uniformMatrix4fv(this.addr,!1,wl),Ne(e,n)}}function Cm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Im(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sl.compareFunction=Yh,r=Sl):r=ou,e.setTexture2D(t||r,s)}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||cu,s)}function zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||lu,s)}function Bm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||au,s)}function km(i){switch(i){case 5126:return ym;case 35664:return Sm;case 35665:return bm;case 35666:return Em;case 35674:return wm;case 35675:return Tm;case 35676:return Am;case 5124:case 35670:return Cm;case 35667:case 35671:return Rm;case 35668:case 35672:return Pm;case 35669:case 35673:return Lm;case 5125:return Im;case 36294:return Dm;case 36295:return Um;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Bm}}function Gm(i,t){i.uniform1fv(this.addr,t)}function Hm(i,t){const e=bs(t,this.size,2);i.uniform2fv(this.addr,e)}function Vm(i,t){const e=bs(t,this.size,3);i.uniform3fv(this.addr,e)}function Wm(i,t){const e=bs(t,this.size,4);i.uniform4fv(this.addr,e)}function Xm(i,t){const e=bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function qm(i,t){const e=bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ym(i,t){const e=bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $m(i,t){i.uniform1iv(this.addr,t)}function Zm(i,t){i.uniform2iv(this.addr,t)}function jm(i,t){i.uniform3iv(this.addr,t)}function Km(i,t){i.uniform4iv(this.addr,t)}function Jm(i,t){i.uniform1uiv(this.addr,t)}function Qm(i,t){i.uniform2uiv(this.addr,t)}function tg(i,t){i.uniform3uiv(this.addr,t)}function eg(i,t){i.uniform4uiv(this.addr,t)}function ng(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ou,r[a])}function ig(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||cu,r[a])}function sg(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||lu,r[a])}function rg(i,t,e){const n=this.cache,s=t.length,r=To(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||au,r[a])}function og(i){switch(i){case 5126:return Gm;case 35664:return Hm;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return $m;case 35667:case 35671:return Zm;case 35668:case 35672:return jm;case 35669:case 35673:return Km;case 5125:return Jm;case 36294:return Qm;case 36295:return tg;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}class ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=km(e.type)}}class cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=og(e.type)}}class lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function Cl(i,t){i.seq.push(t),i.map[t.id]=t}function hg(i,t,e){const n=i.name,s=n.length;for(sa.lastIndex=0;;){const r=sa.exec(n),a=sa.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Cl(e,l===void 0?new ag(o,i,t):new cg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new lg(o),Cl(e,u)),e=u}}}class oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);hg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Rl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ug=37297;let fg=0;function dg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Pl=new qt;function pg(i){ae._getMatrix(Pl,ae.workingColorSpace,i);const t=`mat3( ${Pl.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ll(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(t),a)}else return s}function mg(i,t){const e=pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gg(i,t){let e;switch(t){case xf:e="Linear";break;case vf:e="Reinhard";break;case Mf:e="Cineon";break;case yf:e="ACESFilmic";break;case bf:e="AgX";break;case Ef:e="Neutral";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zr=new P;function _g(){ae.getLuminanceCoefficients(zr);const i=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function vg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ys(i){return i!==""}function Il(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(yg,bg)}const Sg=new Map;function bg(i,t){let e=jt[t];if(e===void 0){const n=Sg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(i){return i.replace(Eg,wg)}function wg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ag(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function Rg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case So:t="ENVMAP_BLENDING_MULTIPLY";break;case gf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function Pg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Lg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Tg(e),l=Ag(e),h=Cg(e),u=Rg(e),f=Pg(e),d=xg(e),m=vg(r),x=s.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ys).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Ys).join(`
`),p.length>0&&(p+=`
`)):(g=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?jt.tonemapping_pars_fragment:"",e.toneMapping!==ui?gg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,mg("linearToOutputTexel",e.outputColorSpace),_g(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),a=oc(a),a=Il(a,e),a=Dl(a,e),o=oc(o),o=Il(o,e),o=Dl(o,e),a=Ul(a),o=Ul(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+g+a,v=M+p+o,C=Rl(s,s.VERTEX_SHADER,_),E=Rl(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(L){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(E).trim();let W=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,E);else{const D=Ll(s,C,"vertex"),O=Ll(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+D+`
`+O)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||G==="")&&(X=!1);X&&(L.diagnostics={runnable:W,programLog:V,vertexShader:{log:z,prefix:g},fragmentShader:{log:G,prefix:p}})}s.deleteShader(C),s.deleteShader(E),R=new oo(s,x),w=Mg(s,x)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,ug)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}let Ig=0;class Dg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ug(t),e.set(t,n)),n}}class Ug{constructor(t){this.id=Ig++,this.code=t,this.usedTimes=0}}function Ng(i,t,e,n,s,r,a){const o=new Ac,c=new Dg,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,y,L,V,z){const G=V.fog,W=z.geometry,X=w.isMeshStandardMaterial?V.environment:null,D=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),O=D&&D.mapping===bo?D.image.height:null,j=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const Q=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=Q!==void 0?Q.length:0;let pt=0;W.morphAttributes.position!==void 0&&(pt=1),W.morphAttributes.normal!==void 0&&(pt=2),W.morphAttributes.color!==void 0&&(pt=3);let wt,q,st,Mt;if(j){const he=Rn[j];wt=he.vertexShader,q=he.fragmentShader}else wt=w.vertexShader,q=w.fragmentShader,c.update(w),st=c.getVertexShaderID(w),Mt=c.getFragmentShaderID(w);const lt=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),kt=z.isInstancedMesh===!0,Ot=z.isBatchedMesh===!0,te=!!w.map,tt=!!w.matcap,ct=!!D,I=!!w.aoMap,At=!!w.lightMap,rt=!!w.bumpMap,yt=!!w.normalMap,ut=!!w.displacementMap,Gt=!!w.emissiveMap,St=!!w.metalnessMap,A=!!w.roughnessMap,S=w.anisotropy>0,H=w.clearcoat>0,$=w.dispersion>0,J=w.iridescence>0,Y=w.sheen>0,Ct=w.transmission>0,ft=S&&!!w.anisotropyMap,bt=H&&!!w.clearcoatMap,Kt=H&&!!w.clearcoatNormalMap,ht=H&&!!w.clearcoatRoughnessMap,Et=J&&!!w.iridescenceMap,Dt=J&&!!w.iridescenceThicknessMap,Bt=Y&&!!w.sheenColorMap,Tt=Y&&!!w.sheenRoughnessMap,ee=!!w.specularMap,Xt=!!w.specularColorMap,pe=!!w.specularIntensityMap,N=Ct&&!!w.transmissionMap,mt=Ct&&!!w.thicknessMap,Z=!!w.gradientMap,et=!!w.alphaMap,dt=w.alphaTest>0,gt=!!w.alphaHash,Ht=!!w.extensions;let ye=ui;w.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(ye=i.toneMapping);const Ee={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:wt,fragmentShader:q,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:Mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ot,batchingColor:Ot&&z._colorsTexture!==null,instancing:kt,instancingColor:kt&&z.instanceColor!==null,instancingMorph:kt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ms,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:tt,envMap:ct,envMapMode:ct&&D.mapping,envMapCubeUVHeight:O,aoMap:I,lightMap:At,bumpMap:rt,normalMap:yt,displacementMap:f&&ut,emissiveMap:Gt,normalMapObjectSpace:yt&&w.normalMapType===Cf,normalMapTangentSpace:yt&&w.normalMapType===wc,metalnessMap:St,roughnessMap:A,anisotropy:S,anisotropyMap:ft,clearcoat:H,clearcoatMap:bt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ht,dispersion:$,iridescence:J,iridescenceMap:Et,iridescenceThicknessMap:Dt,sheen:Y,sheenColorMap:Bt,sheenRoughnessMap:Tt,specularMap:ee,specularColorMap:Xt,specularIntensityMap:pe,transmission:Ct,transmissionMap:N,thicknessMap:mt,gradientMap:Z,opaque:w.transparent===!1&&w.blending===Pi&&w.alphaToCoverage===!1,alphaMap:et,alphaTest:dt,alphaHash:gt,combine:w.combine,mapUv:te&&x(w.map.channel),aoMapUv:I&&x(w.aoMap.channel),lightMapUv:At&&x(w.lightMap.channel),bumpMapUv:rt&&x(w.bumpMap.channel),normalMapUv:yt&&x(w.normalMap.channel),displacementMapUv:ut&&x(w.displacementMap.channel),emissiveMapUv:Gt&&x(w.emissiveMap.channel),metalnessMapUv:St&&x(w.metalnessMap.channel),roughnessMapUv:A&&x(w.roughnessMap.channel),anisotropyMapUv:ft&&x(w.anisotropyMap.channel),clearcoatMapUv:bt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&x(w.sheenRoughnessMap.channel),specularMapUv:ee&&x(w.specularMap.channel),specularColorMapUv:Xt&&x(w.specularColorMap.channel),specularIntensityMapUv:pe&&x(w.specularIntensityMap.channel),transmissionMapUv:N&&x(w.transmissionMap.channel),thicknessMapUv:mt&&x(w.thicknessMap.channel),alphaMapUv:et&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(yt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(te||et),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:pt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:Gt&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===an,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ht&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&w.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const L in w.defines)y.push(L),y.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(M(y,w),_(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function _(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){const y=m[w.type];let L;if(y){const V=Rn[y];L=xd.clone(V.uniforms)}else L=w.uniforms;return L}function C(w,y){let L;for(let V=0,z=h.length;V<z;V++){const G=h[V];if(G.cacheKey===y){L=G,++L.usedTimes;break}}return L===void 0&&(L=new Lg(i,y,w,r),h.push(L)),L}function E(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function T(w){c.remove(w)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:R}}function Fg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ol(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,f,d,m,x,g){const p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,m,x,g){const p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Og),n.length>1&&n.sort(f||Fl),s.length>1&&s.sort(f||Fl)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function zg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ol,i.set(n,[a])):s>=r.length?(a=new Ol,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Yt};break;case"SpotLight":e={position:new P,direction:new P,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function kg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gg=0;function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vg(i){const t=new Bg,e=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const s=new P,r=new ce,a=new ce;function o(l){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,_=0,v=0,C=0,E=0,T=0;l.sort(Hg);for(let w=0,y=l.length;w<y;w++){const L=l[w],V=L.color,z=L.intensity,G=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=V.r*z,u+=V.g*z,f+=V.b*z;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],z);T++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const D=L.shadow,O=e.get(L);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=W,n.directionalShadowMatrix[d]=L.shadow.matrix,M++}n.directional[d]=X,d++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(V).multiplyScalar(z),X.distance=G,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[x]=X;const D=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,D.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=D.matrix,L.castShadow){const O=e.get(L);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=W,v++}x++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(V).multiplyScalar(z),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=X,g++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const D=L.shadow,O=e.get(L);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,O.shadowCameraNear=D.camera.near,O.shadowCameraFar=D.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=L.shadow.matrix,_++}n.point[m]=X,m++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(z),X.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==C||R.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,R.directionalLength=d,R.pointLength=m,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=C,R.numLightProbes=T,n.version=Gg++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const _=l[p];if(_.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(_.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function zl(i){const t=new Vg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Wg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new zl(i),t.set(s,[o])):r>=a.length?(o=new zl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Xg extends jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class qg extends jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$g=`uniform sampler2D shadow_pass;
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
}`;function Zg(i,t,e){let n=new Cc;const s=new at,r=new at,a=new ge,o=new Xg({depthPacking:Af}),c=new qg,l={},h=e.maxTextureSize,u={[fi]:Qe,[Qe]:fi,[an]:an},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Yg,fragmentShader:$g}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Me;m.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ne(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let p=this.type;this.render=function(E,T,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),V=i.state;V.setBlending(hi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=p!==Xn&&this.type===Xn,G=p===Xn&&this.type!==Xn;for(let W=0,X=E.length;W<X;W++){const D=E[W],O=D.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||z===!0||G===!0){const nt=this.type!==Xn?{minFilter:Ze,magFilter:Ze}:{};O.map!==null&&O.map.dispose(),O.map=new Ii(s.x,s.y,nt),O.map.texture.name=D.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const Q=O.getViewportCount();for(let nt=0;nt<Q;nt++){const pt=O.getViewport(nt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),V.viewport(a),O.updateMatrices(D,nt),n=O.getFrustum(),v(T,R,O.camera,D,this.type)}O.isPointLightShadow!==!0&&this.type===Xn&&M(O,R),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,y,L)};function M(E,T){const R=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,R,d,x,null)}function _(E,T,R,w){let y=null;const L=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)y=L;else if(y=R.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const V=y.uuid,z=T.uuid;let G=l[V];G===void 0&&(G={},l[V]=G);let W=G[z];W===void 0&&(W=y.clone(),G[z]=W,T.addEventListener("dispose",C)),y=W}if(y.visible=T.visible,y.wireframe=T.wireframe,w===Xn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const V=i.properties.get(y);V.light=R}return y}function v(E,T,R,w,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Xn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const z=t.update(E),G=E.material;if(Array.isArray(G)){const W=z.groups;for(let X=0,D=W.length;X<D;X++){const O=W[X],j=G[O.materialIndex];if(j&&j.visible){const Q=_(E,j,w,y);E.onBeforeShadow(i,E,T,R,z,Q,O),i.renderBufferDirect(R,null,z,Q,E,O),E.onAfterShadow(i,E,T,R,z,Q,O)}}}else if(G.visible){const W=_(E,G,w,y);E.onBeforeShadow(i,E,T,R,z,W,null),i.renderBufferDirect(R,null,z,W,E,null),E.onAfterShadow(i,E,T,R,z,W,null)}}const V=E.children;for(let z=0,G=V.length;z<G;z++)v(V[z],T,R,w,y)}function C(E){E.target.removeEventListener("dispose",C);for(const R in l){const w=l[R],y=E.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const jg={[ba]:Ea,[wa]:Ca,[Ta]:Ra,[ds]:Aa,[Ea]:ba,[Ca]:wa,[Ra]:Ta,[Aa]:ds};function Kg(i,t){function e(){let N=!1;const mt=new ge;let Z=null;const et=new ge(0,0,0,0);return{setMask:function(dt){Z!==dt&&!N&&(i.colorMask(dt,dt,dt,dt),Z=dt)},setLocked:function(dt){N=dt},setClear:function(dt,gt,Ht,ye,Ee){Ee===!0&&(dt*=ye,gt*=ye,Ht*=ye),mt.set(dt,gt,Ht,ye),et.equals(mt)===!1&&(i.clearColor(dt,gt,Ht,ye),et.copy(mt))},reset:function(){N=!1,Z=null,et.set(-1,0,0,0)}}}function n(){let N=!1,mt=!1,Z=null,et=null,dt=null;return{setReversed:function(gt){if(mt!==gt){const Ht=t.get("EXT_clip_control");mt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const ye=dt;dt=null,this.setClear(ye)}mt=gt},getReversed:function(){return mt},setTest:function(gt){gt?lt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(gt){Z!==gt&&!N&&(i.depthMask(gt),Z=gt)},setFunc:function(gt){if(mt&&(gt=jg[gt]),et!==gt){switch(gt){case ba:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=gt}},setLocked:function(gt){N=gt},setClear:function(gt){dt!==gt&&(mt&&(gt=1-gt),i.clearDepth(gt),dt=gt)},reset:function(){N=!1,Z=null,et=null,dt=null,mt=!1}}}function s(){let N=!1,mt=null,Z=null,et=null,dt=null,gt=null,Ht=null,ye=null,Ee=null;return{setTest:function(he){N||(he?lt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(he){mt!==he&&!N&&(i.stencilMask(he),mt=he)},setFunc:function(he,Be,un){(Z!==he||et!==Be||dt!==un)&&(i.stencilFunc(he,Be,un),Z=he,et=Be,dt=un)},setOp:function(he,Be,un){(gt!==he||Ht!==Be||ye!==un)&&(i.stencilOp(he,Be,un),gt=he,Ht=Be,ye=un)},setLocked:function(he){N=he},setClear:function(he){Ee!==he&&(i.clearStencil(he),Ee=he)},reset:function(){N=!1,mt=null,Z=null,et=null,dt=null,gt=null,Ht=null,ye=null,Ee=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,_=null,v=null,C=null,E=null,T=new Yt(0,0,0),R=0,w=!1,y=null,L=null,V=null,z=null,G=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,D=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(O)[1]),X=D>=1):O.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),X=D>=2);let j=null,Q={};const nt=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),wt=new ge().fromArray(nt),q=new ge().fromArray(pt);function st(N,mt,Z,et){const dt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(N,gt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Z;Ht++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(mt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return gt}const Mt={};Mt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(ds),rt(!1),yt(Vc),lt(i.CULL_FACE),I(hi);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Pt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function kt(N,mt){return u[N]!==mt?(i.bindFramebuffer(N,mt),u[N]=mt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function Ot(N,mt){let Z=d,et=!1;if(N){Z=f.get(mt),Z===void 0&&(Z=[],f.set(mt,Z));const dt=N.textures;if(Z.length!==dt.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Ht=dt.length;gt<Ht;gt++)Z[gt]=i.COLOR_ATTACHMENT0+gt;Z.length=dt.length,et=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,et=!0);et&&i.drawBuffers(Z)}function te(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const tt={[Ti]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};tt[ef]=i.MIN,tt[nf]=i.MAX;const ct={[sf]:i.ZERO,[Fh]:i.ONE,[rf]:i.SRC_COLOR,[Sa]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[lf]:i.DST_COLOR,[af]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(N,mt,Z,et,dt,gt,Ht,ye,Ee,he){if(N===hi){x===!0&&(Pt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),N!==Nh){if(N!==g||he!==w){if((p!==Ti||v!==Ti)&&(i.blendEquation(i.FUNC_ADD),p=Ti,v=Ti),he)switch(N){case Pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nr:i.blendFunc(i.ONE,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,_=null,C=null,E=null,T.set(0,0,0),R=0,g=N,w=he}return}dt=dt||mt,gt=gt||Z,Ht=Ht||et,(mt!==p||dt!==v)&&(i.blendEquationSeparate(tt[mt],tt[dt]),p=mt,v=dt),(Z!==M||et!==_||gt!==C||Ht!==E)&&(i.blendFuncSeparate(ct[Z],ct[et],ct[gt],ct[Ht]),M=Z,_=et,C=gt,E=Ht),(ye.equals(T)===!1||Ee!==R)&&(i.blendColor(ye.r,ye.g,ye.b,Ee),T.copy(ye),R=Ee),g=N,w=!1}function At(N,mt){N.side===an?Pt(i.CULL_FACE):lt(i.CULL_FACE);let Z=N.side===Qe;mt&&(Z=!Z),rt(Z),N.blending===Pi&&N.transparent===!1?I(hi):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const et=N.stencilWrite;o.setTest(et),et&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(N){y!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),y=N)}function yt(N){N!==ju?(lt(i.CULL_FACE),N!==L&&(N===Vc?i.cullFace(i.BACK):N===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),L=N}function ut(N){N!==V&&(X&&i.lineWidth(N),V=N)}function Gt(N,mt,Z){N?(lt(i.POLYGON_OFFSET_FILL),(z!==mt||G!==Z)&&(i.polygonOffset(mt,Z),z=mt,G=Z)):Pt(i.POLYGON_OFFSET_FILL)}function St(N){N?lt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+W-1),j!==N&&(i.activeTexture(N),j=N)}function S(N,mt,Z){Z===void 0&&(j===null?Z=i.TEXTURE0+W-1:Z=j);let et=Q[Z];et===void 0&&(et={type:void 0,texture:void 0},Q[Z]=et),(et.type!==N||et.texture!==mt)&&(j!==Z&&(i.activeTexture(Z),j=Z),i.bindTexture(N,mt||Mt[N]),et.type=N,et.texture=mt)}function H(){const N=Q[j];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(N){wt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),wt.copy(N))}function Tt(N){q.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function ee(N,mt){let Z=l.get(mt);Z===void 0&&(Z=new WeakMap,l.set(mt,Z));let et=Z.get(N);et===void 0&&(et=i.getUniformBlockIndex(mt,N.name),Z.set(N,et))}function Xt(N,mt){const et=l.get(mt).get(N);c.get(mt)!==et&&(i.uniformBlockBinding(mt,et,N.__bindingPointIndex),c.set(mt,et))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,Q={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,M=null,_=null,v=null,C=null,E=null,T=new Yt(0,0,0),R=0,w=!1,y=null,L=null,V=null,z=null,G=null,wt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Pt,bindFramebuffer:kt,drawBuffers:Ot,useProgram:te,setBlending:I,setMaterial:At,setFlipSided:rt,setCullFace:yt,setLineWidth:ut,setPolygonOffset:Gt,setScissorTest:St,activeTexture:A,bindTexture:S,unbindTexture:H,compressedTexImage2D:$,compressedTexImage3D:J,texImage2D:Et,texImage3D:Dt,updateUBOMapping:ee,uniformBlockBinding:Xt,texStorage2D:Kt,texStorage3D:ht,texSubImage2D:Y,texSubImage3D:Ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:bt,scissor:Bt,viewport:Tt,reset:pe}}function Bl(i,t,e,n){const s=Jg(n);switch(e){case Gh:return i*t;case Vh:return i*t;case Wh:return i*t*2;case yc:return i*t/s.components*s.byteLength;case Sc:return i*t/s.components*s.byteLength;case Xh:return i*t*2/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case Hh:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case Ec:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Fa:return Math.max(i,16)*Math.max(t,8)/4;case Da:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Oa:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ro:case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qh:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(i){switch(i){case Zn:case zh:return{byteLength:1,components:1};case sr:case Bh:case dr:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case Li:case xc:case Ln:return{byteLength:4,components:1};case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new at,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return d?new OffscreenCanvas(A,S):or("canvas")}function x(A,S,H){let $=1;const J=St(A);if((J.width>H||J.height>H)&&($=H/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor($*J.width),Ct=Math.floor($*J.height);u===void 0&&(u=m(Y,Ct));const ft=S?m(Y,Ct):u;return ft.width=Y,ft.height=Ct,ft.getContext("2d").drawImage(A,0,0,Y,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Y+"x"+Ct+")."),ft}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,S,H,$,J=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=S;if(S===i.RED&&(H===i.FLOAT&&(Y=i.R32F),H===i.HALF_FLOAT&&(Y=i.R16F),H===i.UNSIGNED_BYTE&&(Y=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.R8UI),H===i.UNSIGNED_SHORT&&(Y=i.R16UI),H===i.UNSIGNED_INT&&(Y=i.R32UI),H===i.BYTE&&(Y=i.R8I),H===i.SHORT&&(Y=i.R16I),H===i.INT&&(Y=i.R32I)),S===i.RG&&(H===i.FLOAT&&(Y=i.RG32F),H===i.HALF_FLOAT&&(Y=i.RG16F),H===i.UNSIGNED_BYTE&&(Y=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RG8UI),H===i.UNSIGNED_SHORT&&(Y=i.RG16UI),H===i.UNSIGNED_INT&&(Y=i.RG32UI),H===i.BYTE&&(Y=i.RG8I),H===i.SHORT&&(Y=i.RG16I),H===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),H===i.UNSIGNED_INT&&(Y=i.RGB32UI),H===i.BYTE&&(Y=i.RGB8I),H===i.SHORT&&(Y=i.RGB16I),H===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),H===i.UNSIGNED_INT&&(Y=i.RGBA32UI),H===i.BYTE&&(Y=i.RGBA8I),H===i.SHORT&&(Y=i.RGBA16I),H===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),S===i.RGBA){const Ct=J?Eo:ae.getTransfer($);H===i.FLOAT&&(Y=i.RGBA32F),H===i.HALF_FLOAT&&(Y=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Y=Ct===me?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(A,S){let H;return A?S===null||S===Li||S===gs?H=i.DEPTH24_STENCIL8:S===Ln?H=i.DEPTH32F_STENCIL8:S===sr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Li||S===gs?H=i.DEPTH_COMPONENT24:S===Ln?H=i.DEPTH_COMPONENT32F:S===sr&&(H=i.DEPTH_COMPONENT16),H}function C(A,S){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ze&&A.minFilter!==Pn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function E(A){const S=A.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function T(A){const S=A.target;S.removeEventListener("dispose",T),y(S)}function R(A){const S=n.get(A);if(S.__webglInit===void 0)return;const H=A.source,$=f.get(H);if($){const J=$[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(A),Object.keys($).length===0&&f.delete(H)}n.remove(A)}function w(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const H=A.source,$=f.get(H);delete $[S.__cacheKey],a.memory.textures--}function y(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let J=0;J<S.__webglFramebuffer[$].length;J++)i.deleteFramebuffer(S.__webglFramebuffer[$][J]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=A.textures;for(let $=0,J=H.length;$<J;$++){const Y=n.get(H[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(H[$])}n.remove(A)}let L=0;function V(){L=0}function z(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function G(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function W(A,S){const H=n.get(A);if(A.isVideoTexture&&ut(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(H,A,S);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function X(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){q(H,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function D(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){q(H,A,S);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function O(A,S){const H=n.get(A);if(A.version>0&&H.__version!==A.version){st(H,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}const j={[ir]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},Q={[Ze]:i.NEAREST,[wf]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},nt={[Rf]:i.NEVER,[Nf]:i.ALWAYS,[Pf]:i.LESS,[Yh]:i.LEQUAL,[Lf]:i.EQUAL,[Uf]:i.GEQUAL,[If]:i.GREATER,[Df]:i.NOTEQUAL};function pt(A,S){if(S.type===Ln&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Pn||S.magFilter===Io||S.magFilter===xr||S.magFilter===Ri||S.minFilter===Pn||S.minFilter===Io||S.minFilter===xr||S.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,j[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,j[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,j[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Q[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Q[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==xr&&S.minFilter!==Ri||S.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function wt(A,S){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",E));const $=S.source;let J=f.get($);J===void 0&&(J={},f.set($,J));const Y=G(S);if(Y!==A.__cacheKey){J[Y]===void 0&&(J[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),J[Y].usedTimes++;const Ct=J[A.__cacheKey];Ct!==void 0&&(J[A.__cacheKey].usedTimes--,Ct.usedTimes===0&&w(S)),A.__cacheKey=Y,A.__webglTexture=J[Y].texture}return H}function q(A,S,H){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);const J=wt(A,S),Y=S.source;e.bindTexture($,A.__webglTexture,i.TEXTURE0+H);const Ct=n.get(Y);if(Y.version!==Ct.__version||J===!0){e.activeTexture(i.TEXTURE0+H);const ft=ae.getPrimaries(ae.workingColorSpace),bt=S.colorSpace===ai?null:ae.getPrimaries(S.colorSpace),Kt=S.colorSpace===ai||ft===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ht=x(S.image,!1,s.maxTextureSize);ht=Gt(S,ht);const Et=r.convert(S.format,S.colorSpace),Dt=r.convert(S.type);let Bt=_(S.internalFormat,Et,Dt,S.colorSpace,S.isVideoTexture);pt($,S);let Tt;const ee=S.mipmaps,Xt=S.isVideoTexture!==!0,pe=Ct.__version===void 0||J===!0,N=Y.dataReady,mt=C(S,ht);if(S.isDepthTexture)Bt=v(S.format===_s,S.type),pe&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Bt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ht.width,ht.height,0,Et,Dt,null));else if(S.isDataTexture)if(ee.length>0){Xt&&pe&&e.texStorage2D(i.TEXTURE_2D,mt,Bt,ee[0].width,ee[0].height);for(let Z=0,et=ee.length;Z<et;Z++)Tt=ee[Z],Xt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Dt,Tt.data):e.texImage2D(i.TEXTURE_2D,Z,Bt,Tt.width,Tt.height,0,Et,Dt,Tt.data);S.generateMipmaps=!1}else Xt?(pe&&e.texStorage2D(i.TEXTURE_2D,mt,Bt,ht.width,ht.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,Et,Dt,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,ht.width,ht.height,0,Et,Dt,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Bt,ee[0].width,ee[0].height,ht.depth);for(let Z=0,et=ee.length;Z<et;Z++)if(Tt=ee[Z],S.format!==En)if(Et!==null)if(Xt){if(N)if(S.layerUpdates.size>0){const dt=Bl(Tt.width,Tt.height,S.format,S.type);for(const gt of S.layerUpdates){const Ht=Tt.data.subarray(gt*dt/Tt.data.BYTES_PER_ELEMENT,(gt+1)*dt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,gt,Tt.width,Tt.height,1,Et,Ht)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,ht.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,Bt,Tt.width,Tt.height,ht.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,ht.depth,Et,Dt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,Bt,Tt.width,Tt.height,ht.depth,0,Et,Dt,Tt.data)}else{Xt&&pe&&e.texStorage2D(i.TEXTURE_2D,mt,Bt,ee[0].width,ee[0].height);for(let Z=0,et=ee.length;Z<et;Z++)Tt=ee[Z],S.format!==En?Et!==null?Xt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,Bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,Et,Dt,Tt.data):e.texImage2D(i.TEXTURE_2D,Z,Bt,Tt.width,Tt.height,0,Et,Dt,Tt.data)}else if(S.isDataArrayTexture)if(Xt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Bt,ht.width,ht.height,ht.depth),N)if(S.layerUpdates.size>0){const Z=Bl(ht.width,ht.height,S.format,S.type);for(const et of S.layerUpdates){const dt=ht.data.subarray(et*Z/ht.data.BYTES_PER_ELEMENT,(et+1)*Z/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,ht.width,ht.height,1,Et,Dt,dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,Dt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ht.width,ht.height,ht.depth,0,Et,Dt,ht.data);else if(S.isData3DTexture)Xt?(pe&&e.texStorage3D(i.TEXTURE_3D,mt,Bt,ht.width,ht.height,ht.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,Dt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ht.width,ht.height,ht.depth,0,Et,Dt,ht.data);else if(S.isFramebufferTexture){if(pe)if(Xt)e.texStorage2D(i.TEXTURE_2D,mt,Bt,ht.width,ht.height);else{let Z=ht.width,et=ht.height;for(let dt=0;dt<mt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Bt,Z,et,0,Et,Dt,null),Z>>=1,et>>=1}}else if(ee.length>0){if(Xt&&pe){const Z=St(ee[0]);e.texStorage2D(i.TEXTURE_2D,mt,Bt,Z.width,Z.height)}for(let Z=0,et=ee.length;Z<et;Z++)Tt=ee[Z],Xt?N&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Et,Dt,Tt):e.texImage2D(i.TEXTURE_2D,Z,Bt,Et,Dt,Tt);S.generateMipmaps=!1}else if(Xt){if(pe){const Z=St(ht);e.texStorage2D(i.TEXTURE_2D,mt,Bt,Z.width,Z.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Dt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Bt,Et,Dt,ht);g(S)&&p($),Ct.__version=Y.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function st(A,S,H){if(S.image.length!==6)return;const $=wt(A,S),J=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+H);const Y=n.get(J);if(J.version!==Y.__version||$===!0){e.activeTexture(i.TEXTURE0+H);const Ct=ae.getPrimaries(ae.workingColorSpace),ft=S.colorSpace===ai?null:ae.getPrimaries(S.colorSpace),bt=S.colorSpace===ai||Ct===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,ht=S.image[0]&&S.image[0].isDataTexture,Et=[];for(let et=0;et<6;et++)!Kt&&!ht?Et[et]=x(S.image[et],!0,s.maxCubemapSize):Et[et]=ht?S.image[et].image:S.image[et],Et[et]=Gt(S,Et[et]);const Dt=Et[0],Bt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),ee=_(S.internalFormat,Bt,Tt,S.colorSpace),Xt=S.isVideoTexture!==!0,pe=Y.__version===void 0||$===!0,N=J.dataReady;let mt=C(S,Dt);pt(i.TEXTURE_CUBE_MAP,S);let Z;if(Kt){Xt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,ee,Dt.width,Dt.height);for(let et=0;et<6;et++){Z=Et[et].mipmaps;for(let dt=0;dt<Z.length;dt++){const gt=Z[dt];S.format!==En?Bt!==null?Xt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,gt.width,gt.height,Bt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,ee,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,0,0,gt.width,gt.height,Bt,Tt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt,ee,gt.width,gt.height,0,Bt,Tt,gt.data)}}}else{if(Z=S.mipmaps,Xt&&pe){Z.length>0&&mt++;const et=St(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,ee,et.width,et.height)}for(let et=0;et<6;et++)if(ht){Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et[et].width,Et[et].height,Bt,Tt,Et[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Et[et].width,Et[et].height,0,Bt,Tt,Et[et].data);for(let dt=0;dt<Z.length;dt++){const Ht=Z[dt].image[et].image;Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Ht.width,Ht.height,Bt,Tt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,ee,Ht.width,Ht.height,0,Bt,Tt,Ht.data)}}else{Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Bt,Tt,Et[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Bt,Tt,Et[et]);for(let dt=0;dt<Z.length;dt++){const gt=Z[dt];Xt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,0,0,Bt,Tt,gt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,dt+1,ee,Bt,Tt,gt.image[et])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),Y.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Mt(A,S,H,$,J,Y){const Ct=r.convert(H.format,H.colorSpace),ft=r.convert(H.type),bt=_(H.internalFormat,Ct,ft,H.colorSpace),Kt=n.get(S),ht=n.get(H);if(ht.__renderTarget=S,!Kt.__hasExternalTextures){const Et=Math.max(1,S.width>>Y),Dt=Math.max(1,S.height>>Y);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Y,bt,Et,Dt,S.depth,0,Ct,ft,null):e.texImage2D(J,Y,bt,Et,Dt,0,Ct,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,J,ht.__webglTexture,0,rt(S)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,J,ht.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(A,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const $=S.depthTexture,J=$&&$.isDepthTexture?$.type:null,Y=v(S.stencilBuffer,J),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=rt(S);yt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,Y,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,Y,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Y,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,A)}else{const $=S.textures;for(let J=0;J<$.length;J++){const Y=$[J],Ct=r.convert(Y.format,Y.colorSpace),ft=r.convert(Y.type),bt=_(Y.internalFormat,Ct,ft,Y.colorSpace),Kt=rt(S);H&&yt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,bt,S.width,S.height):yt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const J=$.__webglTexture,Y=rt(S);if(S.depthTexture.format===us)yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(S.depthTexture.format===_s)yt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function kt(A){const S=n.get(A),H=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=$}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Pt(S.__webglFramebuffer,A)}else if(H){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),lt(S.__webglDepthbuffer[$],A,!1);else{const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),lt(S.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(A,S,H){const $=n.get(A);S!==void 0&&Mt($.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&kt(A)}function te(A){const S=A.texture,H=n.get(A),$=n.get(S);A.addEventListener("dispose",T);const J=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Ct=J.length>1;if(Ct||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,a.memory.textures++),Y){H.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ft]=[];for(let bt=0;bt<S.mipmaps.length;bt++)H.__webglFramebuffer[ft][bt]=i.createFramebuffer()}else H.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)H.__webglFramebuffer[ft]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ft=0,bt=J.length;ft<bt;ft++){const Kt=n.get(J[ft]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&yt(A)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ft=0;ft<J.length;ft++){const bt=J[ft];H.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);const Kt=r.convert(bt.format,bt.colorSpace),ht=r.convert(bt.type),Et=_(bt.internalFormat,Kt,ht,bt.colorSpace,A.isXRRenderTarget===!0),Dt=rt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,Et,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,H.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),pt(i.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)Mt(H.__webglFramebuffer[ft][bt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else Mt(H.__webglFramebuffer[ft],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ft=0,bt=J.length;ft<bt;ft++){const Kt=J[ft],ht=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),pt(i.TEXTURE_2D,Kt),Mt(H.__webglFramebuffer,A,Kt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),g(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ft=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,$.__webglTexture),pt(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)Mt(H.__webglFramebuffer[bt],A,S,i.COLOR_ATTACHMENT0,ft,bt);else Mt(H.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ft,0);g(S)&&p(ft),e.unbindTexture()}A.depthBuffer&&kt(A)}function tt(A){const S=A.textures;for(let H=0,$=S.length;H<$;H++){const J=S[H];if(g(J)){const Y=M(A),Ct=n.get(J).__webglTexture;e.bindTexture(Y,Ct),p(Y),e.unbindTexture()}}}const ct=[],I=[];function At(A){if(A.samples>0){if(yt(A)===!1){const S=A.textures,H=A.width,$=A.height;let J=i.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(A),ft=S.length>1;if(ft)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);const Kt=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,H,$,0,0,H,$,J,i.NEAREST),c===!0&&(ct.length=0,I.length=0,ct.push(i.COLOR_ATTACHMENT0+bt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ct.push(Y),I.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[bt]);const Kt=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function rt(A){return Math.min(s.maxSamples,A.samples)}function yt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ut(A){const S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Gt(A,S){const H=A.colorSpace,$=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==Ms&&H!==ai&&(ae.getTransfer(H)===me?($!==En||J!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function St(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=D,this.setTextureCube=O,this.rebindTextures=Ot,this.setupRenderTarget=te,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=yt}function t_(i,t){function e(n,s=ai){let r;const a=ae.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===dr)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===En)return i.RGBA;if(n===Vh)return i.LUMINANCE;if(n===Wh)return i.LUMINANCE_ALPHA;if(n===us)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===Xh)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===za||n===Ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===za)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===ja||n===Ka||n===Ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class e_ extends on{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class gn extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const n_={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(n_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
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

}`;class r_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ln({vertexShader:i_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o_ extends ys{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null;const x=new r_,g=e.getContextAttributes();let p=null,M=null;const _=[],v=[],C=new at;let E=null;const T=new on;T.viewport=new ge;const R=new on;R.viewport=new ge;const w=[T,R],y=new e_;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=_[q];return st===void 0&&(st=new ra,_[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=_[q];return st===void 0&&(st=new ra,_[q]=st),st.getGripSpace()},this.getHand=function(q){let st=_[q];return st===void 0&&(st=new ra,_[q]=st),st.getHandSpace()};function z(q){const st=v.indexOf(q.inputSource);if(st===-1)return;const Mt=_[st];Mt!==void 0&&(Mt.update(q.inputSource,q.frame,l||a),Mt.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",W);for(let q=0;q<_.length;q++){const st=v[q];st!==null&&(v[q]=null,_[q].disconnect(st))}L=null,V=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Ii(d.framebufferWidth,d.framebufferHeight,{format:En,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,Mt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?_s:us,Mt=g.stencil?gs:Li);const Pt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Ii(f.textureWidth,f.textureHeight,{format:En,type:Zn,depthTexture:new ru(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),wt.setContext(s),wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(q){for(let st=0;st<q.removed.length;st++){const Mt=q.removed[st],lt=v.indexOf(Mt);lt>=0&&(v[lt]=null,_[lt].disconnect(Mt))}for(let st=0;st<q.added.length;st++){const Mt=q.added[st];let lt=v.indexOf(Mt);if(lt===-1){for(let kt=0;kt<_.length;kt++)if(kt>=v.length){v.push(Mt),lt=kt;break}else if(v[kt]===null){v[kt]=Mt,lt=kt;break}if(lt===-1)break}const Pt=_[lt];Pt&&Pt.connect(Mt)}}const X=new P,D=new P;function O(q,st,Mt){X.setFromMatrixPosition(st.matrixWorld),D.setFromMatrixPosition(Mt.matrixWorld);const lt=X.distanceTo(D),Pt=st.projectionMatrix.elements,kt=Mt.projectionMatrix.elements,Ot=Pt[14]/(Pt[10]-1),te=Pt[14]/(Pt[10]+1),tt=(Pt[9]+1)/Pt[5],ct=(Pt[9]-1)/Pt[5],I=(Pt[8]-1)/Pt[0],At=(kt[8]+1)/kt[0],rt=Ot*I,yt=Ot*At,ut=lt/(-I+At),Gt=ut*-I;if(st.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Gt),q.translateZ(ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Pt[10]===-1)q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const St=Ot+ut,A=te+ut,S=rt-Gt,H=yt+(lt-Gt),$=tt*te/A*St,J=ct*te/A*St;q.projectionMatrix.makePerspective(S,H,$,J,St,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function j(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let st=q.near,Mt=q.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),y.near=R.near=T.near=st,y.far=R.far=T.far=Mt,(L!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,V=y.far),T.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,y.layers.mask=T.layers.mask|R.layers.mask;const lt=q.parent,Pt=y.cameras;j(y,lt);for(let kt=0;kt<Pt.length;kt++)j(Pt[kt],lt);Pt.length===2?O(y,T,R):y.projectionMatrix.copy(T.projectionMatrix),Q(q,y,lt)};function Q(q,st,Mt){Mt===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(Mt.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=rr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(q){c=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let nt=null;function pt(q,st){if(h=st.getViewerPose(l||a),m=st,h!==null){const Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let lt=!1;Mt.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let kt=0;kt<Mt.length;kt++){const Ot=Mt[kt];let te=null;if(d!==null)te=d.getViewport(Ot);else{const ct=u.getViewSubImage(f,Ot);te=ct.viewport,kt===0&&(t.setRenderTargetTextures(M,ct.colorTexture,f.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(M))}let tt=w[kt];tt===void 0&&(tt=new on,tt.layers.enable(kt),tt.viewport=new ge,w[kt]=tt),tt.matrix.fromArray(Ot.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Ot.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(te.x,te.y,te.width,te.height),kt===0&&(y.matrix.copy(tt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(tt)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const kt=u.getDepthInformation(Mt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let Mt=0;Mt<_.length;Mt++){const lt=v[Mt],Pt=_[Mt];lt!==null&&Pt!==void 0&&Pt.update(lt,st,l||a)}nt&&nt(q,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const wt=new iu;wt.setAnimationLoop(pt),this.setAnimationLoop=function(q){nt=q},this.dispose=function(){}}}const yi=new _n,a_=new ce;function c_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,tu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,M,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,v=M.envMapRotation;_&&(g.envMap.value=_,yi.copy(v),yi.x*=-1,yi.y*=-1,yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),g.envMapRotation.value.setFromMatrix4(a_.makeRotationFromEuler(yi)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function l_(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){const v=_.program;n.uniformBlockBinding(M,v)}function l(M,_){let v=s[M.id];v===void 0&&(m(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",g));const C=_.program;n.updateUBOMapping(M,C);const E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){const _=u();M.__bindingPointIndex=_;const v=i.createBuffer(),C=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=s[M.id],v=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,T=v.length;E<T;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,y=R.length;w<y;w++){const L=R[w];if(d(L,E,w,C)===!0){const V=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let G=0;for(let W=0;W<z.length;W++){const X=z[W],D=x(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,V+G,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,G),G+=D.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,_,v,C){const E=M.value,T=_+"_"+v;if(C[T]===void 0)return typeof E=="number"||typeof E=="boolean"?C[T]=E:C[T]=E.clone(),!0;{const R=C[T];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return C[T]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function m(M){const _=M.uniforms;let v=0;const C=16;for(let T=0,R=_.length;T<R;T++){const w=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,L=w.length;y<L;y++){const V=w[y],z=Array.isArray(V.value)?V.value:[V.value];for(let G=0,W=z.length;G<W;G++){const X=z[G],D=x(X),O=v%C,j=O%D.boundary,Q=O+j;v+=j,Q!==0&&C-Q<D.storage&&(v+=C-Q),V.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=D.storage}}}const E=v%C;return E>0&&(v+=C-E),M.__size=v,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class h_{constructor(t={}){const{canvas:e=Jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=ui,this.toneMappingExposure=1;const v=this;let C=!1,E=0,T=0,R=null,w=-1,y=null;const L=new ge,V=new ge;let z=null;const G=new Yt(0);let W=0,X=e.width,D=e.height,O=1,j=null,Q=null;const nt=new ge(0,0,X,D),pt=new ge(0,0,X,D);let wt=!1;const q=new Cc;let st=!1,Mt=!1;const lt=new ce,Pt=new ce,kt=new P,Ot=new ge,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function ct(){return R===null?O:1}let I=n;function At(b,F){return e.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),I===null){const F="webgl2";if(I=At(F,b),I===null)throw At(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let rt,yt,ut,Gt,St,A,S,H,$,J,Y,Ct,ft,bt,Kt,ht,Et,Dt,Bt,Tt,ee,Xt,pe,N;function mt(){rt=new mm(I),rt.init(),Xt=new t_(I,rt),yt=new lm(I,rt,t,Xt),ut=new Kg(I,rt),yt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),Gt=new xm(I),St=new Fg,A=new Qg(I,rt,ut,St,yt,Xt,Gt),S=new um(v),H=new pm(v),$=new wd(I),pe=new am(I,$),J=new gm(I,$,Gt,pe),Y=new Mm(I,J,$,Gt),Bt=new vm(I,yt,A),ht=new hm(St),Ct=new Ng(v,S,H,rt,yt,pe,ht),ft=new c_(v,St),bt=new zg,Kt=new Wg(rt),Dt=new om(v,S,H,ut,Y,d,c),Et=new Zg(v,Y,yt),N=new l_(I,Gt,yt,ut),Tt=new cm(I,rt,Gt),ee=new _m(I,rt,Gt),Gt.programs=Ct.programs,v.capabilities=yt,v.extensions=rt,v.properties=St,v.renderLists=bt,v.shadowMap=Et,v.state=ut,v.info=Gt}mt();const Z=new o_(v,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(b){b!==void 0&&(O=b,this.setSize(X,D,!1))},this.getSize=function(b){return b.set(X,D)},this.setSize=function(b,F,k=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,D=F,e.width=Math.floor(b*O),e.height=Math.floor(F*O),k===!0&&(e.style.width=b+"px",e.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(X*O,D*O).floor()},this.setDrawingBufferSize=function(b,F,k){X=b,D=F,O=k,e.width=Math.floor(b*k),e.height=Math.floor(F*k),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(nt)},this.setViewport=function(b,F,k,B){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,F,k,B),ut.viewport(L.copy(nt).multiplyScalar(O).round())},this.getScissor=function(b){return b.copy(pt)},this.setScissor=function(b,F,k,B){b.isVector4?pt.set(b.x,b.y,b.z,b.w):pt.set(b,F,k,B),ut.scissor(V.copy(pt).multiplyScalar(O).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(b){ut.setScissorTest(wt=b)},this.setOpaqueSort=function(b){j=b},this.setTransparentSort=function(b){Q=b},this.getClearColor=function(b){return b.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(b=!0,F=!0,k=!0){let B=0;if(b){let U=!1;if(R!==null){const ot=R.texture.format;U=ot===Ec||ot===bc||ot===Sc}if(U){const ot=R.texture.type,vt=ot===Zn||ot===Li||ot===sr||ot===gs||ot===vc||ot===Mc,Rt=Dt.getClearColor(),Lt=Dt.getClearAlpha(),Wt=Rt.r,Zt=Rt.g,It=Rt.b;vt?(m[0]=Wt,m[1]=Zt,m[2]=It,m[3]=Lt,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Wt,x[1]=Zt,x[2]=It,x[3]=Lt,I.clearBufferiv(I.COLOR,0,x))}else B|=I.COLOR_BUFFER_BIT}F&&(B|=I.DEPTH_BUFFER_BIT),k&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),bt.dispose(),Kt.dispose(),St.dispose(),S.dispose(),H.dispose(),Y.dispose(),pe.dispose(),N.dispose(),Ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",gr),Z.removeEventListener("sessionend",_r),On.stop()};function et(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=Gt.autoReset,F=Et.enabled,k=Et.autoUpdate,B=Et.needsUpdate,U=Et.type;mt(),Gt.autoReset=b,Et.enabled=F,Et.autoUpdate=k,Et.needsUpdate=B,Et.type=U}function gt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ht(b){const F=b.target;F.removeEventListener("dispose",Ht),ye(F)}function ye(b){Ee(b),St.remove(b)}function Ee(b){const F=St.get(b).programs;F!==void 0&&(F.forEach(function(k){Ct.releaseProgram(k)}),b.isShaderMaterial&&Ct.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,k,B,U,ot){F===null&&(F=te);const vt=U.isMesh&&U.matrixWorld.determinant()<0,Rt=Ut(b,F,k,B,U);ut.setMaterial(B,vt);let Lt=k.index,Wt=1;if(B.wireframe===!0){if(Lt=J.getWireframeAttribute(k),Lt===void 0)return;Wt=2}const Zt=k.drawRange,It=k.attributes.position;let le=Zt.start*Wt,_e=(Zt.start+Zt.count)*Wt;ot!==null&&(le=Math.max(le,ot.start*Wt),_e=Math.min(_e,(ot.start+ot.count)*Wt)),Lt!==null?(le=Math.max(le,0),_e=Math.min(_e,Lt.count)):It!=null&&(le=Math.max(le,0),_e=Math.min(_e,It.count));const xe=_e-le;if(xe<0||xe===1/0)return;pe.setup(U,B,Rt,k,Lt);let je,ue=Tt;if(Lt!==null&&(je=$.get(Lt),ue=ee,ue.setIndex(je)),U.isMesh)B.wireframe===!0?(ut.setLineWidth(B.wireframeLinewidth*ct()),ue.setMode(I.LINES)):ue.setMode(I.TRIANGLES);else if(U.isLine){let Nt=B.linewidth;Nt===void 0&&(Nt=1),ut.setLineWidth(Nt*ct()),U.isLineSegments?ue.setMode(I.LINES):U.isLineLoop?ue.setMode(I.LINE_LOOP):ue.setMode(I.LINE_STRIP)}else U.isPoints?ue.setMode(I.POINTS):U.isSprite&&ue.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)ue.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))ue.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const Nt=U._multiDrawStarts,Bn=U._multiDrawCounts,fe=U._multiDrawCount,xn=Lt?$.get(Lt).bytesPerElement:1,ki=St.get(B).currentProgram.getUniforms();for(let nn=0;nn<fe;nn++)ki.setValue(I,"_gl_DrawID",nn),ue.render(Nt[nn]/xn,Bn[nn])}else if(U.isInstancedMesh)ue.renderInstances(le,xe,U.count);else if(k.isInstancedBufferGeometry){const Nt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Bn=Math.min(k.instanceCount,Nt);ue.renderInstances(le,xe,Bn)}else ue.render(le,xe)};function he(b,F,k){b.transparent===!0&&b.side===an&&b.forceSinglePass===!1?(b.side=Qe,b.needsUpdate=!0,_t(b,F,k),b.side=fi,b.needsUpdate=!0,_t(b,F,k),b.side=an):_t(b,F,k)}this.compile=function(b,F,k=null){k===null&&(k=b),p=Kt.get(k),p.init(F),_.push(p),k.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),b!==k&&b.traverseVisible(function(U){U.isLight&&U.layers.test(F.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const B=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const ot=U.material;if(ot)if(Array.isArray(ot))for(let vt=0;vt<ot.length;vt++){const Rt=ot[vt];he(Rt,k,U),B.add(Rt)}else he(ot,k,U),B.add(ot)}),_.pop(),p=null,B},this.compileAsync=function(b,F,k=null){const B=this.compile(b,F,k);return new Promise(U=>{function ot(){if(B.forEach(function(vt){St.get(vt).currentProgram.isReady()&&B.delete(vt)}),B.size===0){U(b);return}setTimeout(ot,10)}rt.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let Be=null;function un(b){Be&&Be(b)}function gr(){On.stop()}function _r(){On.start()}const On=new iu;On.setAnimationLoop(un),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(b){Be=b,Z.setAnimationLoop(b),b===null?On.stop():On.start()},Z.addEventListener("sessionstart",gr),Z.addEventListener("sessionend",_r),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,F,R),p=Kt.get(b,_.length),p.init(F),_.push(p),Pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(Pt),Mt=this.localClippingEnabled,st=ht.init(this.clippingPlanes,Mt),g=bt.get(b,M.length),g.init(),M.push(g),Z.enabled===!0&&Z.isPresenting===!0){const ot=v.xr.getDepthSensingMesh();ot!==null&&zn(ot,F,-1/0,v.sortObjects)}zn(b,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(j,Q),tt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,tt&&Dt.addToRenderList(g,b),this.info.render.frame++,st===!0&&ht.beginShadows();const k=p.state.shadowsArray;Et.render(k,b,F),st===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=g.opaque,U=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ot=F.cameras;if(U.length>0)for(let vt=0,Rt=ot.length;vt<Rt;vt++){const Lt=ot[vt];ws(B,U,b,Lt)}tt&&Dt.render(b);for(let vt=0,Rt=ot.length;vt<Rt;vt++){const Lt=ot[vt];Kn(g,b,Lt,Lt.viewport)}}else U.length>0&&ws(B,U,b,F),tt&&Dt.render(b),Kn(g,b,F);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(v,b,F),pe.resetDefaultState(),w=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],st===!0&&ht.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function zn(b,F,k,B){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){B&&Ot.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pt);const vt=Y.update(b),Rt=b.material;Rt.visible&&g.push(b,vt,Rt,k,Ot.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){const vt=Y.update(b),Rt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ot.copy(b.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ot.copy(vt.boundingSphere.center)),Ot.applyMatrix4(b.matrixWorld).applyMatrix4(Pt)),Array.isArray(Rt)){const Lt=vt.groups;for(let Wt=0,Zt=Lt.length;Wt<Zt;Wt++){const It=Lt[Wt],le=Rt[It.materialIndex];le&&le.visible&&g.push(b,vt,le,k,Ot.z,It)}}else Rt.visible&&g.push(b,vt,Rt,k,Ot.z,null)}}const ot=b.children;for(let vt=0,Rt=ot.length;vt<Rt;vt++)zn(ot[vt],F,k,B)}function Kn(b,F,k,B){const U=b.opaque,ot=b.transmissive,vt=b.transparent;p.setupLightsView(k),st===!0&&ht.setGlobalState(v.clippingPlanes,k),B&&ut.viewport(L.copy(B)),U.length>0&&mi(U,F,k),ot.length>0&&mi(ot,F,k),vt.length>0&&mi(vt,F,k),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function ws(b,F,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Ii(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?dr:Zn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const ot=p.state.transmissionRenderTarget[B.id],vt=B.viewport||L;ot.setSize(vt.z,vt.w);const Rt=v.getRenderTarget();v.setRenderTarget(ot),v.getClearColor(G),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Dt.render(k);const Lt=v.toneMapping;v.toneMapping=ui;const Wt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),st===!0&&ht.setGlobalState(v.clippingPlanes,B),mi(b,k,B),A.updateMultisampleRenderTarget(ot),A.updateRenderTargetMipmap(ot),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let It=0,le=F.length;It<le;It++){const _e=F[It],xe=_e.object,je=_e.geometry,ue=_e.material,Nt=_e.group;if(ue.side===an&&xe.layers.test(B.layers)){const Bn=ue.side;ue.side=Qe,ue.needsUpdate=!0,K(xe,k,B,je,ue,Nt),ue.side=Bn,ue.needsUpdate=!0,Zt=!0}}Zt===!0&&(A.updateMultisampleRenderTarget(ot),A.updateRenderTargetMipmap(ot))}v.setRenderTarget(Rt),v.setClearColor(G,W),Wt!==void 0&&(B.viewport=Wt),v.toneMapping=Lt}function mi(b,F,k){const B=F.isScene===!0?F.overrideMaterial:null;for(let U=0,ot=b.length;U<ot;U++){const vt=b[U],Rt=vt.object,Lt=vt.geometry,Wt=B===null?vt.material:B,Zt=vt.group;Rt.layers.test(k.layers)&&K(Rt,F,k,Lt,Wt,Zt)}}function K(b,F,k,B,U,ot){b.onBeforeRender(v,F,k,B,U,ot),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(v,F,k,B,b,ot),U.transparent===!0&&U.side===an&&U.forceSinglePass===!1?(U.side=Qe,U.needsUpdate=!0,v.renderBufferDirect(k,F,B,U,b,ot),U.side=fi,U.needsUpdate=!0,v.renderBufferDirect(k,F,B,U,b,ot),U.side=an):v.renderBufferDirect(k,F,B,U,b,ot),b.onAfterRender(v,F,k,B,U,ot)}function _t(b,F,k){F.isScene!==!0&&(F=te);const B=St.get(b),U=p.state.lights,ot=p.state.shadowsArray,vt=U.state.version,Rt=Ct.getParameters(b,U.state,ot,F,k),Lt=Ct.getProgramCacheKey(Rt);let Wt=B.programs;B.environment=b.isMeshStandardMaterial?F.environment:null,B.fog=F.fog,B.envMap=(b.isMeshStandardMaterial?H:S).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Wt===void 0&&(b.addEventListener("dispose",Ht),Wt=new Map,B.programs=Wt);let Zt=Wt.get(Lt);if(Zt!==void 0){if(B.currentProgram===Zt&&B.lightsStateVersion===vt)return ie(b,Rt),Zt}else Rt.uniforms=Ct.getUniforms(b),b.onBeforeCompile(Rt,v),Zt=Ct.acquireProgram(Rt,Lt),Wt.set(Lt,Zt),B.uniforms=Rt.uniforms;const It=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(It.clippingPlanes=ht.uniform),ie(b,Rt),B.needsLights=oe(b),B.lightsStateVersion=vt,B.needsLights&&(It.ambientLightColor.value=U.state.ambient,It.lightProbe.value=U.state.probe,It.directionalLights.value=U.state.directional,It.directionalLightShadows.value=U.state.directionalShadow,It.spotLights.value=U.state.spot,It.spotLightShadows.value=U.state.spotShadow,It.rectAreaLights.value=U.state.rectArea,It.ltc_1.value=U.state.rectAreaLTC1,It.ltc_2.value=U.state.rectAreaLTC2,It.pointLights.value=U.state.point,It.pointLightShadows.value=U.state.pointShadow,It.hemisphereLights.value=U.state.hemi,It.directionalShadowMap.value=U.state.directionalShadowMap,It.directionalShadowMatrix.value=U.state.directionalShadowMatrix,It.spotShadowMap.value=U.state.spotShadowMap,It.spotLightMatrix.value=U.state.spotLightMatrix,It.spotLightMap.value=U.state.spotLightMap,It.pointShadowMap.value=U.state.pointShadowMap,It.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Zt,B.uniformsList=null,Zt}function zt(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=oo.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function ie(b,F){const k=St.get(b);k.outputColorSpace=F.outputColorSpace,k.batching=F.batching,k.batchingColor=F.batchingColor,k.instancing=F.instancing,k.instancingColor=F.instancingColor,k.instancingMorph=F.instancingMorph,k.skinning=F.skinning,k.morphTargets=F.morphTargets,k.morphNormals=F.morphNormals,k.morphColors=F.morphColors,k.morphTargetsCount=F.morphTargetsCount,k.numClippingPlanes=F.numClippingPlanes,k.numIntersection=F.numClipIntersection,k.vertexAlphas=F.vertexAlphas,k.vertexTangents=F.vertexTangents,k.toneMapping=F.toneMapping}function Ut(b,F,k,B,U){F.isScene!==!0&&(F=te),A.resetTextureUnits();const ot=F.fog,vt=B.isMeshStandardMaterial?F.environment:null,Rt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ms,Lt=(B.isMeshStandardMaterial?H:S).get(B.envMap||vt),Wt=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Zt=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),It=!!k.morphAttributes.position,le=!!k.morphAttributes.normal,_e=!!k.morphAttributes.color;let xe=ui;B.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(xe=v.toneMapping);const je=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ue=je!==void 0?je.length:0,Nt=St.get(B),Bn=p.state.lights;if(st===!0&&(Mt===!0||b!==y)){const fn=b===y&&B.id===w;ht.setState(B,b,fn)}let fe=!1;B.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Bn.state.version||Nt.outputColorSpace!==Rt||U.isBatchedMesh&&Nt.batching===!1||!U.isBatchedMesh&&Nt.batching===!0||U.isBatchedMesh&&Nt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Nt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Nt.instancing===!1||!U.isInstancedMesh&&Nt.instancing===!0||U.isSkinnedMesh&&Nt.skinning===!1||!U.isSkinnedMesh&&Nt.skinning===!0||U.isInstancedMesh&&Nt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Nt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Nt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Nt.instancingMorph===!1&&U.morphTexture!==null||Nt.envMap!==Lt||B.fog===!0&&Nt.fog!==ot||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ht.numPlanes||Nt.numIntersection!==ht.numIntersection)||Nt.vertexAlphas!==Wt||Nt.vertexTangents!==Zt||Nt.morphTargets!==It||Nt.morphNormals!==le||Nt.morphColors!==_e||Nt.toneMapping!==xe||Nt.morphTargetsCount!==ue)&&(fe=!0):(fe=!0,Nt.__version=B.version);let xn=Nt.currentProgram;fe===!0&&(xn=_t(B,F,U));let ki=!1,nn=!1,Ts=!1;const ve=xn.getUniforms(),An=Nt.uniforms;if(ut.useProgram(xn.program)&&(ki=!0,nn=!0,Ts=!0),B.id!==w&&(w=B.id,nn=!0),ki||y!==b){ut.buffers.depth.getReversed()?(lt.copy(b.projectionMatrix),td(lt),ed(lt),ve.setValue(I,"projectionMatrix",lt)):ve.setValue(I,"projectionMatrix",b.projectionMatrix),ve.setValue(I,"viewMatrix",b.matrixWorldInverse);const Jn=ve.map.cameraPosition;Jn!==void 0&&Jn.setValue(I,kt.setFromMatrixPosition(b.matrixWorld)),yt.logarithmicDepthBuffer&&ve.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ve.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,nn=!0,Ts=!0)}if(U.isSkinnedMesh){ve.setOptional(I,U,"bindMatrix"),ve.setOptional(I,U,"bindMatrixInverse");const fn=U.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),ve.setValue(I,"boneTexture",fn.boneTexture,A))}U.isBatchedMesh&&(ve.setOptional(I,U,"batchingTexture"),ve.setValue(I,"batchingTexture",U._matricesTexture,A),ve.setOptional(I,U,"batchingIdTexture"),ve.setValue(I,"batchingIdTexture",U._indirectTexture,A),ve.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&ve.setValue(I,"batchingColorTexture",U._colorsTexture,A));const As=k.morphAttributes;if((As.position!==void 0||As.normal!==void 0||As.color!==void 0)&&Bt.update(U,k,xn),(nn||Nt.receiveShadow!==U.receiveShadow)&&(Nt.receiveShadow=U.receiveShadow,ve.setValue(I,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(An.envMap.value=Lt,An.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&F.environment!==null&&(An.envMapIntensity.value=F.environmentIntensity),nn&&(ve.setValue(I,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&Re(An,Ts),ot&&B.fog===!0&&ft.refreshFogUniforms(An,ot),ft.refreshMaterialUniforms(An,B,O,D,p.state.transmissionRenderTarget[b.id]),oo.upload(I,zt(Nt),An,A)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(oo.upload(I,zt(Nt),An,A),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ve.setValue(I,"center",U.center),ve.setValue(I,"modelViewMatrix",U.modelViewMatrix),ve.setValue(I,"normalMatrix",U.normalMatrix),ve.setValue(I,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const fn=B.uniformsGroups;for(let Jn=0,Qn=fn.length;Jn<Qn;Jn++){const Hc=fn[Jn];N.update(Hc,xn),N.bind(Hc,xn)}}return xn}function Re(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function oe(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,F,k){St.get(b.texture).__webglTexture=F,St.get(b.depthTexture).__webglTexture=k;const B=St.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=k===void 0,B.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,F){const k=St.get(b);k.__webglFramebuffer=F,k.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,k=0){R=b,E=F,T=k;let B=!0,U=null,ot=!1,vt=!1;if(b){const Lt=St.get(b);if(Lt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(I.FRAMEBUFFER,null),B=!1;else if(Lt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Lt.__hasExternalTextures)A.rebindTextures(b,St.get(b.texture).__webglTexture,St.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const It=b.depthTexture;if(Lt.__boundDepthTexture!==It){if(It!==null&&St.has(It)&&(b.width!==It.image.width||b.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Wt=b.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(vt=!0);const Zt=St.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[F])?U=Zt[F][k]:U=Zt[F],ot=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?U=St.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?U=Zt[k]:U=Zt,L.copy(b.viewport),V.copy(b.scissor),z=b.scissorTest}else L.copy(nt).multiplyScalar(O).floor(),V.copy(pt).multiplyScalar(O).floor(),z=wt;if(ut.bindFramebuffer(I.FRAMEBUFFER,U)&&B&&ut.drawBuffers(b,U),ut.viewport(L),ut.scissor(V),ut.setScissorTest(z),ot){const Lt=St.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,Lt.__webglTexture,k)}else if(vt){const Lt=St.get(b.texture),Wt=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Lt.__webglTexture,k||0,Wt)}w=-1},this.readRenderTargetPixels=function(b,F,k,B,U,ot,vt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(Rt=Rt[vt]),Rt){ut.bindFramebuffer(I.FRAMEBUFFER,Rt);try{const Lt=b.texture,Wt=Lt.format,Zt=Lt.type;if(!yt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-B&&k>=0&&k<=b.height-U&&I.readPixels(F,k,B,U,Xt.convert(Wt),Xt.convert(Zt),ot)}finally{const Lt=R!==null?St.get(R).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(b,F,k,B,U,ot,vt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=St.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&vt!==void 0&&(Rt=Rt[vt]),Rt){const Lt=b.texture,Wt=Lt.format,Zt=Lt.type;if(!yt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=b.width-B&&k>=0&&k<=b.height-U){ut.bindFramebuffer(I.FRAMEBUFFER,Rt);const It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,ot.byteLength,I.STREAM_READ),I.readPixels(F,k,B,U,Xt.convert(Wt),Xt.convert(Zt),0);const le=R!==null?St.get(R).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,le);const _e=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qf(I,_e,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ot),I.deleteBuffer(It),I.deleteSync(_e),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,F=null,k=0){b.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,b=arguments[1]);const B=Math.pow(2,-k),U=Math.floor(b.image.width*B),ot=Math.floor(b.image.height*B),vt=F!==null?F.x:0,Rt=F!==null?F.y:0;A.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,vt,Rt,U,ot),ut.unbindTexture()},this.copyTextureToTexture=function(b,F,k=null,B=null,U=0){b.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],F=arguments[2],U=arguments[3]||0,k=null);let ot,vt,Rt,Lt,Wt,Zt,It,le,_e;const xe=b.isCompressedTexture?b.mipmaps[U]:b.image;k!==null?(ot=k.max.x-k.min.x,vt=k.max.y-k.min.y,Rt=k.isBox3?k.max.z-k.min.z:1,Lt=k.min.x,Wt=k.min.y,Zt=k.isBox3?k.min.z:0):(ot=xe.width,vt=xe.height,Rt=xe.depth||1,Lt=0,Wt=0,Zt=0),B!==null?(It=B.x,le=B.y,_e=B.z):(It=0,le=0,_e=0);const je=Xt.convert(F.format),ue=Xt.convert(F.type);let Nt;F.isData3DTexture?(A.setTexture3D(F,0),Nt=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Nt=I.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Nt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const Bn=I.getParameter(I.UNPACK_ROW_LENGTH),fe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xn=I.getParameter(I.UNPACK_SKIP_PIXELS),ki=I.getParameter(I.UNPACK_SKIP_ROWS),nn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);const Ts=b.isDataArrayTexture||b.isData3DTexture,ve=F.isDataArrayTexture||F.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const An=St.get(b),As=St.get(F),fn=St.get(An.__renderTarget),Jn=St.get(As.__renderTarget);ut.bindFramebuffer(I.READ_FRAMEBUFFER,fn.__webglFramebuffer),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let Qn=0;Qn<Rt;Qn++)Ts&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(b).__webglTexture,U,Zt+Qn),b.isDepthTexture?(ve&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.get(F).__webglTexture,U,_e+Qn),I.blitFramebuffer(Lt,Wt,ot,vt,It,le,ot,vt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ve?I.copyTexSubImage3D(Nt,U,It,le,_e+Qn,Lt,Wt,ot,vt):I.copyTexSubImage2D(Nt,U,It,le,_e+Qn,Lt,Wt,ot,vt);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ve?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Nt,U,It,le,_e,ot,vt,Rt,je,ue,xe.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Nt,U,It,le,_e,ot,vt,Rt,je,xe.data):I.texSubImage3D(Nt,U,It,le,_e,ot,vt,Rt,je,ue,xe):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,U,It,le,ot,vt,je,ue,xe.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,U,It,le,xe.width,xe.height,je,xe.data):I.texSubImage2D(I.TEXTURE_2D,U,It,le,ot,vt,je,ue,xe);I.pixelStorei(I.UNPACK_ROW_LENGTH,Bn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ki),I.pixelStorei(I.UNPACK_SKIP_IMAGES,nn),U===0&&F.generateMipmaps&&I.generateMipmap(Nt),ut.unbindTexture()},this.copyTextureToTexture3D=function(b,F,k=null,B=null,U=0){return b.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,B=arguments[1]||null,b=arguments[2],F=arguments[3],U=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,F,k,B,U)},this.initRenderTarget=function(b){St.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,ut.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class u_ extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class f_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new P;class fo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new De(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Di extends jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let es;const Is=new P,ns=new P,is=new P,ss=new at,Ds=new at,hu=new ce,Br=new P,Us=new P,kr=new P,kl=new at,oa=new at,Gl=new at;class vs extends Ce{constructor(t=new Di){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new f_(e,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new fo(n,3,0,!1)),es.setAttribute("uv",new fo(n,2,3,!1))}this.geometry=es,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ns.setFromMatrixScale(this.matrixWorld),hu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),is.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ns.multiplyScalar(-is.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Gr(Br.set(-.5,-.5,0),is,a,ns,s,r),Gr(Us.set(.5,-.5,0),is,a,ns,s,r),Gr(kr.set(.5,.5,0),is,a,ns,s,r),kl.set(0,0),oa.set(1,0),Gl.set(1,1);let o=t.ray.intersectTriangle(Br,Us,kr,!1,Is);if(o===null&&(Gr(Us.set(-.5,.5,0),is,a,ns,s,r),oa.set(0,1),o=t.ray.intersectTriangle(Br,kr,Us,!1,Is),o===null))return;const c=t.ray.origin.distanceTo(Is);c<t.near||c>t.far||e.push({distance:c,point:Is.clone(),uv:mn.getInterpolation(Is,Br,Us,kr,kl,oa,Gl,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Gr(i,t,e,n,s,r){ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ds.x=r*ss.x-s*ss.y,Ds.y=s*ss.x+r*ss.y):Ds.copy(ss),i.copy(t),i.x+=Ds.x,i.y+=Ds.y,i.applyMatrix4(hu)}class d_ extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Ze,h=Ze,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hl extends De{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const rs=new ce,Vl=new ce,Hr=[],Wl=new Fi,p_=new ce,Ns=new ne,Fs=new Oi;class m_ extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Wl.copy(t.boundingBox).applyMatrix4(rs),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rs),Fs.copy(t.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ns.geometry=this.geometry,Ns.material=this.material,Ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),Vl.multiplyMatrices(n,rs),Ns.matrixWorld=Vl,Ns.raycast(t,Hr);for(let a=0,o=Hr.length;a<o;a++){const c=Hr[a];c.instanceId=r,c.object=this,e.push(c)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new d_(new Float32Array(s*this.count),s,this.count,yc,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class uu extends jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const po=new P,mo=new P,Xl=new ce,Os=new wo,Vr=new Oi,aa=new P,ql=new P;class g_ extends Ce{constructor(t=new Me,e=new uu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)po.fromBufferAttribute(e,s-1),mo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=po.distanceTo(mo);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;Xl.copy(s).invert(),Os.copy(t.ray).applyMatrix4(Xl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){const p=h.getX(x),M=h.getX(x+1),_=Wr(this,t,Os,c,p,M);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(d),p=Wr(this,t,Os,c,x,g);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){const p=Wr(this,t,Os,c,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=Wr(this,t,Os,c,m-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(po.fromBufferAttribute(a,s),mo.fromBufferAttribute(a,r),e.distanceSqToSegment(po,mo,aa,ql)>n)return;aa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(aa);if(!(c<t.near||c>t.far))return{distance:c,point:ql.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Yl=new P,$l=new P;class __ extends g_{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yl.fromBufferAttribute(e,s),$l.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yl.distanceTo($l);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fu extends jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zl=new ce,ac=new wo,Xr=new Oi,qr=new P;class Ao extends Ce{constructor(t=new Me,e=new fu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;Zl.copy(s).invert(),ac.copy(t.ray).applyMatrix4(Zl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){const g=l.getX(m);qr.fromBufferAttribute(u,g),jl(qr,g,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)qr.fromBufferAttribute(u,m),jl(qr,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function jl(i,t,e,n,s,r,a){const o=ac.distanceSqToPoint(i);if(o<e){const c=new P;ac.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class di extends Ge{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new at:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,s=[],r=[],a=[],o=new P,c=new ce;for(let d=0;d<=t;d++){const m=d/t;s[d]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Pc extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new at){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class x_ extends Pc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Lc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Yr=new P,ca=new Lc,la=new Lc,ha=new Lc;class cc extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),l=Yr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ca.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),la.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),ha.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),la.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ha.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ca.calc(c),la.calc(c),ha.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Kl(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function v_(i,t){const e=1-i;return e*e*t}function M_(i,t){return 2*(1-i)*i*t}function y_(i,t){return i*i*t}function Ks(i,t,e,n){return v_(i,t)+M_(i,e)+y_(i,n)}function S_(i,t){const e=1-i;return e*e*e*t}function b_(i,t){const e=1-i;return 3*e*e*i*t}function E_(i,t){return 3*(1-i)*i*i*t}function w_(i,t){return i*i*i*t}function Js(i,t,e,n,s){return S_(i,t)+b_(i,e)+E_(i,n)+w_(i,s)}class du extends Fn{constructor(t=new at,e=new at,n=new at,s=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Js(t,s.x,r.x,a.x,o.x),Js(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class T_ extends Fn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Js(t,s.x,r.x,a.x,o.x),Js(t,s.y,r.y,a.y,o.y),Js(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pu extends Fn{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class A_ extends Fn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mu extends Fn{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends Fn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ks(t,s.x,r.x,a.x),Ks(t,s.y,r.y,a.y),Ks(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Kl(o,c.x,l.x,h.x,u.x),Kl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new at().fromArray(s))}return this}}var go=Object.freeze({__proto__:null,ArcCurve:x_,CatmullRomCurve3:cc,CubicBezierCurve:du,CubicBezierCurve3:T_,EllipseCurve:Pc,LineCurve:pu,LineCurve3:A_,QuadraticBezierCurve:mu,QuadraticBezierCurve3:gu,SplineCurve:_u});class C_ extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new go[s.type]().fromJSON(s))}return this}}class Jl extends C_{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pu(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new mu(this.currentPoint.clone(),new at(t,e),new at(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new du(this.currentPoint.clone(),new at(t,e),new at(n,s),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _u(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Pc(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ic extends Me{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Oe(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new P,f=new at,d=new P,m=new P,x=new P;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=e;M++){const _=n+M*h*s,v=Math.sin(_),C=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*C,a.push(u.x,u.y,u.z),f.x=M/e,f.y=E/(t.length-1),o.push(f.x,f.y);const T=c[3*E+0]*v,R=c[3*E+1],w=c[3*E+0]*C;l.push(T,R,w)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const v=_+M*t.length,C=v,E=v+t.length,T=v+t.length+1,R=v+1;r.push(C,E,R),r.push(T,R,E)}this.setIndex(r),this.setAttribute("position",new se(a,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.points,t.segments,t.phiStart,t.phiLength)}}class Un extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function M(){const v=new P,C=new P;let E=0;const T=(e-t)/n;for(let R=0;R<=r;R++){const w=[],y=R/r,L=y*(e-t)+t;for(let V=0;V<=s;V++){const z=V/s,G=z*c+o,W=Math.sin(G),X=Math.cos(G);C.x=L*W,C.y=-y*n+g,C.z=L*X,u.push(C.x,C.y,C.z),v.set(W,T,X).normalize(),f.push(v.x,v.y,v.z),d.push(z,1-y),w.push(m++)}x.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){const y=x[w][R],L=x[w+1][R],V=x[w+1][R+1],z=x[w][R+1];(t>0||w!==0)&&(h.push(y,L,z),E+=3),(e>0||w!==r-1)&&(h.push(L,V,z),E+=3)}l.addGroup(p,E,0),p+=E}function _(v){const C=m,E=new at,T=new P;let R=0;const w=v===!0?t:e,y=v===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const L=m;for(let V=0;V<=s;V++){const G=V/s*c+o,W=Math.cos(G),X=Math.sin(G);T.x=w*X,T.y=g*y,T.z=w*W,u.push(T.x,T.y,T.z),f.push(0,y,0),E.x=W*.5+.5,E.y=X*.5*y+.5,d.push(E.x,E.y),m++}for(let V=0;V<s;V++){const z=C+V,G=L+V;v===!0?h.push(G,G+1,z):h.push(G+1,G,z),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class li extends Un{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new li(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Co extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new P,v=new P,C=new P;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],v),d(e[E+2],C),c(_,v,C,M)}function c(M,_,v,C){const E=C+1,T=[];for(let R=0;R<=E;R++){T[R]=[];const w=M.clone().lerp(v,R/E),y=_.clone().lerp(v,R/E),L=E-R;for(let V=0;V<=L;V++)V===0&&R===E?T[R][V]=w:T[R][V]=w.clone().lerp(y,V/L)}for(let R=0;R<E;R++)for(let w=0;w<2*(E-R)-1;w++){const y=Math.floor(w/2);w%2===0?(f(T[R][y+1]),f(T[R+1][y]),f(T[R][y])):(f(T[R][y+1]),f(T[R+1][y+1]),f(T[R+1][y]))}}function l(M){const _=new P;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(M),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){const M=new P;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const v=g(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;a.push(v,1-C)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){const _=a[M+0],v=a[M+2],C=a[M+4],E=Math.max(_,v,C),T=Math.min(_,v,C);E>.9&&T<.1&&(_<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){const v=M*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function m(){const M=new P,_=new P,v=new P,C=new P,E=new at,T=new at,R=new at;for(let w=0,y=0;w<r.length;w+=9,y+=6){M.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),E.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),R.set(a[y+4],a[y+5]),C.copy(M).add(_).add(v).divideScalar(3);const L=g(C);x(E,y+0,M,L),x(T,y+2,_,L),x(R,y+4,v,L)}}function x(M,_,v,C){C<0&&M.x===1&&(a[_]=M.x-1),v.x===0&&v.z===0&&(a[_]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.vertices,t.indices,t.radius,t.details)}}class Ro extends Jl{constructor(t){super(t),this.uuid=In(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Jl().fromJSON(s))}return this}}const R_={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=xu(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(n&&(r=U_(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return ar(r,a,e,o,c,d,0),a}};function xu(i,t,e,n,s){let r,a;if(s===X_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Ql(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Ql(r,i[r],i[r+1],a);return a&&Po(a,a.next)&&(lr(a),a=a.next),a}function Ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Po(e,e.next)||Se(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(i,t,e,n,s,r,a){if(!i)return;!a&&r&&B_(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?L_(i,n,s,r):P_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),lr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=I_(Ui(i),t,e),ar(i,t,e,n,s,r,2)):a===2&&D_(i,t,e,n,s,r):ar(Ui(i),t,e,n,s,r,1);break}}}function P_(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ls(s,o,r,c,a,l,m.x,m.y)&&Se(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function L_(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Se(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,x=o>c?o>l?o:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=lc(d,m,t,e,n),M=lc(x,g,t,e,n);let _=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ls(o,h,c,u,l,f,_.x,_.y)&&Se(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ls(o,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&ls(o,h,c,u,l,f,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&ls(o,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function I_(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Po(s,r)&&vu(s,n,n.next,r)&&cr(s,r)&&cr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),lr(n),lr(n.next),n=i=r),n=n.next}while(n!==i);return Ui(n)}function D_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&H_(a,o)){let c=Mu(a,o);a=Ui(a,a.next),c=Ui(c,c.next),ar(a,t,e,n,s,r,0),ar(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function U_(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=xu(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(G_(l));for(s.sort(N_),r=0;r<s.length;r++)e=F_(s[r],e);return e}function N_(i,t){return i.x-t.x}function F_(i,t){const e=O_(i,t);if(!e)return t;const n=Mu(e,i);return Ui(n,n.next),Ui(e,e.next)}function O_(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ls(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),cr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&z_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function z_(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function B_(i,t,e,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k_(s)}function k_(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function G_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ls(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function H_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!V_(i,t)&&(cr(i,t)&&cr(t,i)&&W_(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Po(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Po(i,t){return i.x===t.x&&i.y===t.y}function vu(i,t,e,n){const s=Zr(Se(i,t,e)),r=Zr(Se(i,t,n)),a=Zr(Se(e,n,i)),o=Zr(Se(e,n,t));return!!(s!==r&&a!==o||s===0&&$r(i,e,t)||r===0&&$r(i,n,t)||a===0&&$r(e,i,n)||o===0&&$r(e,t,n))}function $r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zr(i){return i>0?1:i<0?-1:0}function V_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function W_(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Mu(i,t){const e=new hc(i.i,i.x,i.y),n=new hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ql(i,t,e,n){const s=new hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function lr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function X_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Qs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Qs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];th(t),eh(n,t);let a=t.length;e.forEach(th);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,eh(n,e[c]);const o=R_.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function th(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function eh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class pr extends Me{constructor(t=new Ro([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:q_;let _,v=!1,C,E,T,R;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,C=p.computeFrenetFrames(h,!1),E=new P,T=new P,R=new P),f||(g=0,d=0,m=0,x=0);const w=o.extractPoints(l);let y=w.shape;const L=w.holes;if(!Qs.isClockWise(y)){y=y.reverse();for(let tt=0,ct=L.length;tt<ct;tt++){const I=L[tt];Qs.isClockWise(I)&&(L[tt]=I.reverse())}}const z=Qs.triangulateShape(y,L),G=y;for(let tt=0,ct=L.length;tt<ct;tt++){const I=L[tt];y=y.concat(I)}function W(tt,ct,I){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ct,I)}const X=y.length,D=z.length;function O(tt,ct,I){let At,rt,yt;const ut=tt.x-ct.x,Gt=tt.y-ct.y,St=I.x-tt.x,A=I.y-tt.y,S=ut*ut+Gt*Gt,H=ut*A-Gt*St;if(Math.abs(H)>Number.EPSILON){const $=Math.sqrt(S),J=Math.sqrt(St*St+A*A),Y=ct.x-Gt/$,Ct=ct.y+ut/$,ft=I.x-A/J,bt=I.y+St/J,Kt=((ft-Y)*A-(bt-Ct)*St)/(ut*A-Gt*St);At=Y+ut*Kt-tt.x,rt=Ct+Gt*Kt-tt.y;const ht=At*At+rt*rt;if(ht<=2)return new at(At,rt);yt=Math.sqrt(ht/2)}else{let $=!1;ut>Number.EPSILON?St>Number.EPSILON&&($=!0):ut<-Number.EPSILON?St<-Number.EPSILON&&($=!0):Math.sign(Gt)===Math.sign(A)&&($=!0),$?(At=-Gt,rt=ut,yt=Math.sqrt(S)):(At=ut,rt=Gt,yt=Math.sqrt(S/2))}return new at(At/yt,rt/yt)}const j=[];for(let tt=0,ct=G.length,I=ct-1,At=tt+1;tt<ct;tt++,I++,At++)I===ct&&(I=0),At===ct&&(At=0),j[tt]=O(G[tt],G[I],G[At]);const Q=[];let nt,pt=j.concat();for(let tt=0,ct=L.length;tt<ct;tt++){const I=L[tt];nt=[];for(let At=0,rt=I.length,yt=rt-1,ut=At+1;At<rt;At++,yt++,ut++)yt===rt&&(yt=0),ut===rt&&(ut=0),nt[At]=O(I[At],I[yt],I[ut]);Q.push(nt),pt=pt.concat(nt)}for(let tt=0;tt<g;tt++){const ct=tt/g,I=d*Math.cos(ct*Math.PI/2),At=m*Math.sin(ct*Math.PI/2)+x;for(let rt=0,yt=G.length;rt<yt;rt++){const ut=W(G[rt],j[rt],At);lt(ut.x,ut.y,-I)}for(let rt=0,yt=L.length;rt<yt;rt++){const ut=L[rt];nt=Q[rt];for(let Gt=0,St=ut.length;Gt<St;Gt++){const A=W(ut[Gt],nt[Gt],At);lt(A.x,A.y,-I)}}}const wt=m+x;for(let tt=0;tt<X;tt++){const ct=f?W(y[tt],pt[tt],wt):y[tt];v?(T.copy(C.normals[0]).multiplyScalar(ct.x),E.copy(C.binormals[0]).multiplyScalar(ct.y),R.copy(_[0]).add(T).add(E),lt(R.x,R.y,R.z)):lt(ct.x,ct.y,0)}for(let tt=1;tt<=h;tt++)for(let ct=0;ct<X;ct++){const I=f?W(y[ct],pt[ct],wt):y[ct];v?(T.copy(C.normals[tt]).multiplyScalar(I.x),E.copy(C.binormals[tt]).multiplyScalar(I.y),R.copy(_[tt]).add(T).add(E),lt(R.x,R.y,R.z)):lt(I.x,I.y,u/h*tt)}for(let tt=g-1;tt>=0;tt--){const ct=tt/g,I=d*Math.cos(ct*Math.PI/2),At=m*Math.sin(ct*Math.PI/2)+x;for(let rt=0,yt=G.length;rt<yt;rt++){const ut=W(G[rt],j[rt],At);lt(ut.x,ut.y,u+I)}for(let rt=0,yt=L.length;rt<yt;rt++){const ut=L[rt];nt=Q[rt];for(let Gt=0,St=ut.length;Gt<St;Gt++){const A=W(ut[Gt],nt[Gt],At);v?lt(A.x,A.y+_[h-1].y,_[h-1].x+I):lt(A.x,A.y,u+I)}}}q(),st();function q(){const tt=s.length/3;if(f){let ct=0,I=X*ct;for(let At=0;At<D;At++){const rt=z[At];Pt(rt[2]+I,rt[1]+I,rt[0]+I)}ct=h+g*2,I=X*ct;for(let At=0;At<D;At++){const rt=z[At];Pt(rt[0]+I,rt[1]+I,rt[2]+I)}}else{for(let ct=0;ct<D;ct++){const I=z[ct];Pt(I[2],I[1],I[0])}for(let ct=0;ct<D;ct++){const I=z[ct];Pt(I[0]+X*h,I[1]+X*h,I[2]+X*h)}}n.addGroup(tt,s.length/3-tt,0)}function st(){const tt=s.length/3;let ct=0;Mt(G,ct),ct+=G.length;for(let I=0,At=L.length;I<At;I++){const rt=L[I];Mt(rt,ct),ct+=rt.length}n.addGroup(tt,s.length/3-tt,1)}function Mt(tt,ct){let I=tt.length;for(;--I>=0;){const At=I;let rt=I-1;rt<0&&(rt=tt.length-1);for(let yt=0,ut=h+g*2;yt<ut;yt++){const Gt=X*yt,St=X*(yt+1),A=ct+At+Gt,S=ct+rt+Gt,H=ct+rt+St,$=ct+At+St;kt(A,S,H,$)}}}function lt(tt,ct,I){c.push(tt),c.push(ct),c.push(I)}function Pt(tt,ct,I){Ot(tt),Ot(ct),Ot(I);const At=s.length/3,rt=M.generateTopUV(n,s,At-3,At-2,At-1);te(rt[0]),te(rt[1]),te(rt[2])}function kt(tt,ct,I,At){Ot(tt),Ot(ct),Ot(At),Ot(ct),Ot(I),Ot(At);const rt=s.length/3,yt=M.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);te(yt[0]),te(yt[1]),te(yt[3]),te(yt[1]),te(yt[2]),te(yt[3])}function Ot(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function te(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Y_(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new go[s.type]().fromJSON(s)),new pr(n,t.options)}}const q_={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new at(r,a),new at(o,c),new at(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new at(a,1-c),new at(l,1-u),new at(f,1-m),new at(x,1-p)]:[new at(o,1-c),new at(h,1-u),new at(d,1-m),new at(g,1-p)]}};function Y_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Dc extends Co{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Dc(t.radius,t.detail)}}class Uc extends Co{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Uc(t.radius,t.detail)}}class zi extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new P,f=new P,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+v,1-_),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const _=h[p][M+1],v=h[p][M],C=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&d.push(_,v,E),(p!==n-1||c<Math.PI)&&d.push(v,C,E)}this.setIndex(d),this.setAttribute("position",new se(m,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nc extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new P,u=new P,f=new P;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){const x=m/s*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){const x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,M=(s+1)*d+m;a.push(x,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _o extends Me{constructor(t=new gu(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new P,c=new P,l=new at;let h=new P;const u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),p()}function g(_){h=t.getPointAt(_/e,h);const v=a.normals[_],C=a.binormals[_];for(let E=0;E<=s;E++){const T=E/s*Math.PI*2,R=Math.sin(T),w=-Math.cos(T);c.x=w*v.x+R*C.x,c.y=w*v.y+R*C.y,c.z=w*v.z+R*C.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){const C=(s+1)*(_-1)+(v-1),E=(s+1)*_+(v-1),T=(s+1)*_+v,R=(s+1)*(_-1)+v;m.push(C,E,R),m.push(E,T,R)}}function M(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _o(new go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class mr extends jn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bi extends jn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const nh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class yu{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const $_=new yu;class Fc{constructor(t){this.manager=t!==void 0?t:$_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Z_ extends Fc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=nh.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=or("img");function c(){h(),nh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Su extends Fc{constructor(t){super(t)}load(t,e,n,s){const r=new Ge,a=new Z_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Lo extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class j_ extends Lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new ce,ih=new P,sh=new P;class bu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cc,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(ih),sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sh),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const rh=new ce,zs=new P,fa=new P;class K_ extends bu{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zs.setFromMatrixPosition(t.matrixWorld),n.position.copy(zs),fa.copy(n.position),fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fa),n.updateMatrixWorld(),s.makeTranslation(-zs.x,-zs.y,-zs.z),rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rh)}}class Eu extends Lo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new K_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class J_ extends bu{constructor(){super(new su(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Q_ extends Lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new J_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class tx extends Lo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class ex{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=oh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=oh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function oh(){return performance.now()}const ah=new ce;class nx{constructor(t,e,n=0,s=1/0){this.ray=new wo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ah.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(t,e=!0,n=[]){return uc(t,this,n,e),n.sort(ch),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uc(t[s],this,n,e);return n.sort(ch),n}}function ch(i,t){return i.distance-t.distance}function uc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)uc(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);const wu=[{id:"jingle",title:"ジングルベル",origin:"James Pierpont 作曲（1857年）",beats:4,bpm:184,shift:5,melody:`
      g4 e5 d5 c5 | g4:3 g4:.5 g4:.5 | g4 e5 d5 c5 | a4:4 | a4 f5 e5 d5 | b4:4 | g5 g5 f5 d5 | e5:4 |
      g4 e5 d5 c5 | g4:4 | g4 e5 d5 c5 | a4:3 a4 | a4 f5 e5 d5 | g5 g5 g5 g5 | a5 g5 f5 d5 | c5:2 g5:2 |
      e5 e5 e5:2 | e5 e5 e5:2 | e5 g5 c5:1.5 d5:.5 | e5:4 | f5 f5 f5:1.5 f5:.5 | f5 e5 e5 e5:.5 e5:.5 | e5 d5 d5 e5 | d5:2 g5:2 |
      e5 e5 e5:2 | e5 e5 e5:2 | e5 g5 c5:1.5 d5:.5 | e5:4 | f5 f5 f5:1.5 f5:.5 | f5 e5 e5 e5:.5 e5:.5 | g5 g5 f5 d5 | c5:4`,chords:`
      C | C | C | F | Dm | G | G7 | C | C | C | C | F | Dm | G | G7 | C G |
      C | C | C | C | F | C | D7 | G7 | C | C | C | C7 | F | C | G7 | C`},{id:"deck",title:"ひいらぎかざろう",origin:"ウェールズ民謡（16世紀ごろ・作者不詳）",beats:4,bpm:160,shift:2,melody:`
      g5:1.5 f5:.5 e5 d5 | c5 d5 e5 c5 | d5:.5 e5:.5 f5:.5 d5:.5 e5:1.5 d5:.5 | c5 b4 c5:2 |
      g5:1.5 f5:.5 e5 d5 | c5 d5 e5 c5 | d5:.5 e5:.5 f5:.5 d5:.5 e5:1.5 d5:.5 | c5 b4 c5:2 |
      d5:1.5 e5:.5 f5 d5 | e5:1.5 f5:.5 g5 d5 | e5:.5 f#5:.5 g5 a5:.5 b5:.5 c6 | b5 a5 g5:2 |
      g5:1.5 f5:.5 e5 d5 | c5 d5 e5 c5 | a5:.5 a5:.5 a5:.5 a5:.5 g5:1.5 f5:.5 | e5 d5 c5:2`,chords:`
      C | C | G C | C:1 G:1 C:2 | C | C | G C | C:1 G:1 C:2 |
      G | C:3 G:1 | Em Am | G:1 D7:1 G:2 | C | C | F C | C:1 G7:1 C:2`},{id:"joy",title:"もろびとこぞりて",origin:"Lowell Mason 編（1839年・ヘンデルの旋律にもとづく）",beats:2,bpm:96,shift:0,melody:`
      c6 b5:.75 a5:.25 | g5:1.5 f5:.5 | e5 d5 | c5:1.5 g5:.5 | a5:1.5 a5:.5 | b5:1.5 b5:.5 | c6:1.5 c6:.5 |
      c6:.5 b5:.5 a5:.5 g5:.5 | g5:.75 f5:.25 e5:.5 c6:.5 | c6:.5 b5:.5 a5:.5 g5:.5 | g5:.75 f5:.25 e5:.5 e5:.5 |
      e5:.5 e5:.5 e5:.5 e5:.25 f5:.25 | g5:1.5 f5:.25 e5:.25 | d5:.5 d5:.5 d5:.5 d5:.25 e5:.25 | f5:1.5 e5:.25 d5:.25 |
      c5:.5 c6 a5:.5 | g5:.75 f5:.25 e5:.5 f5:.5 | e5 d5 | c5:2 | r:2`,chords:`
      C G | C | C G7 | C | F | G | C | C | C | C | C | C | C | G7 | G7 | C:1.5 F:.5 | C | C G7 | C | C`},{id:"silent",title:"きよしこの夜",origin:"Franz Xaver Gruber 作曲（1818年）",beats:3,bpm:92,shift:5,melody:`
      g4:1.5 a4:.5 g4 | e4:3 | g4:1.5 a4:.5 g4 | e4:3 | d5:2 d5 | b4:3 | c5:2 c5 | g4:3 |
      a4:2 a4 | c5:1.5 b4:.5 a4 | g4:1.5 a4:.5 g4 | e4:3 | a4:2 a4 | c5:1.5 b4:.5 a4 | g4:1.5 a4:.5 g4 | e4:3 |
      d5:2 d5 | f5:1.5 d5:.5 b4 | c5:3 | e5:3 | c5 g4 e4 | g4:1.5 f4:.5 d4 | c4:3 | r:3`,chords:`
      C | C | C | C | G7 | G7 | C | C | F | F | C | C | F | F | C | C | G7 | G7 | C | C | C | G7 | C | C`},{id:"tannenbaum",title:"もみの木",origin:"ドイツ民謡（16〜18世紀ごろ・作者不詳）",beats:3,bpm:104,shift:5,melody:`
      r:2.5 g4:.5 |
      c5:.75 c5:.25 c5:1.5 d5:.5 | e5:.75 e5:.25 e5:1.5 e5:.5 | d5:.5 e5:.5 f5 b4 | d5 c5 r:.5 g4:.5 |
      c5:.75 c5:.25 c5:1.5 d5:.5 | e5:.75 e5:.25 e5:1.5 e5:.5 | d5:.5 e5:.5 f5 b4 | d5 c5 r:.5 g5:.5 |
      g5:.5 e5:.5 a5:1.5 g5:.5 | g5:.5 f5:.5 f5:1.5 f5:.5 | f5:.5 d5:.5 g5:1.5 f5:.5 | f5:.5 e5:.5 e5 r:.5 g4:.5 |
      c5:.75 c5:.25 c5:1.5 d5:.5 | e5:.75 e5:.25 e5:1.5 e5:.5 | d5:.5 e5:.5 f5 b4 | d5 c5:2`,chords:`
      C | C | C | Dm:1 G7:2 | C | C | C | Dm:1 G7:2 | C | C | G7 | G7 | C | C | C | Dm:1 G7:2 | C`},{id:"hark",title:"天には栄え",origin:"Felix Mendelssohn 作曲（1840年）",beats:4,bpm:126,shift:0,melody:`
      g4 c5 c5:1.5 b4:.5 | c5 e5 e5 d5 | g5 g5 g5:1.5 f5:.5 | e5 d5 e5:2 |
      g4 c5 c5:1.5 b4:.5 | c5 e5 e5 d5 | g5 d5 d5:1.5 b4:.5 | b4 a4 g4:2 |
      g5 g5 g5 c5 | f5 e5 e5 d5 | g5 g5 g5 c5 | f5 e5 e5 d5 |
      a5 a5 a5 g5 | f5 e5 f5:2 | d5 e5:.5 f5:.5 g5:1.5 c5:.5 | c5 d5 e5:2 |
      a5:1.5 a5:.5 a5 g5 | f5 e5 f5:2 | d5 e5:.5 f5:.5 g5:1.5 c5:.5 | c5 d5 c5:2`,chords:`
      C | C:3 G:1 | C | C:1 G:1 C:2 | C | Am:3 D7:1 | G | G:1 D7:1 G:2 |
      C | G7:1 C:2 G:1 | C | G7:1 C:2 G:1 | F | Dm:1 A7:1 Dm:2 | G7 C | C:1 G7:1 C:2 |
      F | Dm:1 A7:1 Dm:2 | G7 C | C:1 G7:1 C:2`},{id:"angels",title:"荒野の果てに",origin:"フランス民謡（18世紀ごろ・作者不詳）",beats:4,bpm:126,shift:0,melody:`
      e5 e5 e5 g5 | g5:1.5 f5:.5 e5:2 | e5 d5 e5 g5 | e5:1.5 d5:.5 c5:2 |
      e5 e5 e5 g5 | g5:1.5 f5:.5 e5:2 | e5 d5 e5 g5 | e5:1.5 d5:.5 c5:2 |
      g5:2 a5:.5 g5:.5 f5:.5 e5:.5 | f5:2 g5:.5 f5:.5 e5:.5 d5:.5 | e5:2 f5:.5 e5:.5 d5:.5 c5:.5 | d5:1.5 g4:.5 g4:2 | c5 d5 e5 f5 | e5:2 d5:2 |
      g5:2 a5:.5 g5:.5 f5:.5 e5:.5 | f5:2 g5:.5 f5:.5 e5:.5 d5:.5 | e5:2 f5:.5 e5:.5 d5:.5 c5:.5 | d5:1.5 g4:.5 g4:2 | c5 d5 e5 f5 | e5:3 d5 | c5:4`,chords:`
      C | G7 C | C | G7 C | C | G7 C | C | G7 C |
      C Am | Dm G7 | C F | G | C:1 G:1 C:1 F:1 | C G |
      C Am | Dm G7 | C F | G | C:1 G:1 C:1 F:1 | C G7 | C`},{id:"noel",title:"牧人ひつじを",origin:"イングランド民謡（18世紀ごろ・作者不詳）",beats:3,bpm:108,shift:5,melody:`
      r:2 e4:.5 d4:.5 |
      c4:1.5 d4:.5 e4:.5 f4:.5 | g4:2 a4:.5 b4:.5 | c5 b4 a4 | g4:2 a4:.5 b4:.5 | c5 b4 a4 | g4 a4 b4 | c5 g4 f4 | e4:2 e4:.5 d4:.5 |
      c4:1.5 d4:.5 e4:.5 f4:.5 | g4:2 a4:.5 b4:.5 | c5 b4 a4 | g4:2 a4:.5 b4:.5 | c5 b4 a4 | g4 a4 b4 | c5 g4 f4 | e4:2 e4:.5 d4:.5 |
      c4:1.5 d4:.5 e4:.5 f4:.5 | g4:2 c5:.5 b4:.5 | a4:2 a4 | g4:3 | c5 b4 a4 | g4 a4 b4 | c5 g4 f4 | e4:3`,chords:`
      C | C | C:2 G:1 | Am:1 Em:1 F:1 | C:2 G:1 | Am:1 Em:1 F:1 | C:1 F:1 G:1 | C:2 G7:1 | C |
      C | C:2 G:1 | Am:1 Em:1 F:1 | C:2 G:1 | Am:1 Em:1 F:1 | C:1 F:1 G:1 | C:2 G7:1 | C |
      C | C | F | C | Am:1 Em:1 F:1 | C:1 F:1 G:1 | C:2 G7:1 | C`},{id:"faithful",title:"神の御子は",origin:"John Francis Wade（1751年に出版・Adeste Fideles）",beats:4,bpm:116,shift:0,melody:`
      r:3 c5 |
      c5:2 g4 c5 | d5:2 g4:2 | e5 d5 e5 f5 | e5:2 d5 c5 | c5:2 b4 a4 | b4 c5 d5 e5 | b4:2 a4:1.5 g4:.5 | g4:4 |
      g5:2 f5 e5 | f5:2 e5:2 | d5 e5 c5 d5 | b4:1.5 a4:.5 g4 c5 | c5 b4 c5 d5 | c5:2 g4 e5 | e5 d5 e5 f5 | e5:2 d5 e5 |
      f5 e5 d5 c5 | b4:2 c5 f5 | e5:2 d5:1.5 c5:.5 | c5:4`,chords:`
      C | C | G | C:1 G:1 C:1 F:1 | C:2 G:1 Am:1 | Am:1 Em:2 D7:1 | G:2 D7:1 Em:1 | G D7 | G |
      C:2 G:1 C:1 | G7 C | G:1 C:1 Am:1 Dm:1 | G:3 C:1 | C:1 G:1 C:1 G:1 | C | C:1 G:1 C:1 F:1 | C:2 G:1 C:1 |
      F:1 C:1 G:1 Am:1 | G:2 C:1 F:1 | C G7 | C`}],Tu={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function ix(i){const t=/^([a-g])(#|b)?(\d)$/.exec(i);if(!t)throw new Error(`音名を読めません: ${i}`);return(Number(t[3])+1)*12+Tu[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)}const sx=i=>i.split("|").map(t=>t.trim().split(/\s+/).filter(Boolean));function lh(i,t,e,n,s){const r=[];let a=0;return sx(i).forEach((o,c)=>{let l=0;for(const h of o){const[u,f]=h.split(":"),d=f===void 0?s?t/o.length:1:Number(f);if(!(d>0))throw new Error(`${e} ${c+1}小節め: 拍数を読めません: ${h}`);const m=n(u);m!==null&&r.push({at:a+l,dur:d,value:m}),l+=d}if(Math.abs(l-t)>1e-6)throw new Error(`${e} ${c+1}小節め: ${t}拍のはずが ${l}拍です`);a+=t}),{items:r,length:a}}const rx={"":[0,4,7],m:[0,3,7],7:[0,4,10]};function ox(i){const t=/^([A-G])(#|b)?(m|7)?$/.exec(i);if(!t)throw new Error(`コード名を読めません: ${i}`);return{root:(Tu[t[1].toLowerCase()]+(t[2]==="#"?1:t[2]==="b"?11:0))%12,intervals:rx[t[3]??""]}}function Au(i){const t=lh(i.melody,i.beats,`${i.id} 旋律`,n=>n==="r"?null:ix(n),!1),e=lh(i.chords,i.beats,`${i.id} 和音`,ox,!0);if(t.length!==e.length)throw new Error(`${i.id}: 旋律は${t.length}拍、和音は${e.length}拍で、長さが違います`);return{id:i.id,title:i.title,beats:i.beats,bpm:i.bpm,length:t.length,notes:t.items.map(n=>({at:n.at,dur:n.dur,midi:n.value+i.shift})),chords:e.items.map(n=>{const s=(n.value.root+i.shift)%12,r=40+((s-40)%12+12)%12;return{at:n.at,dur:n.dur,bass:r,tones:n.value.intervals.map(a=>55+(((s+a)%12-55)%12+12)%12)}})}}function Cu(i){const t=wu.find(e=>e.id===i);if(!t)throw new Error(`曲がありません: ${i}`);return t}const da=i=>440*2**((i-69)/12),ax=3,cx=.4,fc=.12,lx=120,hh=new WeakMap;function hx(i){const t=hh.get(i);if(t)return t;const e=i.sampleRate,n=Math.floor(e*.22),s=i.createBuffer(1,n,e),r=s.getChannelData(0);let a=12345;const o=()=>(a=a*1103515245+12345&2147483647)/2147483647;for(let l=0;l<9;l++){const h=Math.floor(o()*e*.035),u=4300+o()*5200,f=22+o()*26,d=.35+o()*.65;for(let m=h;m<n;m++){const x=(m-h)/e;r[m]+=d*Math.exp(-x*f)*(Math.sin(2*Math.PI*u*x)+.5*Math.sin(2*Math.PI*u*1.51*x))}}let c=0;for(let l=0;l<n;l++)c=Math.max(c,Math.abs(r[l]));for(let l=0;l<n;l++)r[l]=r[l]/c*Math.min(1,(n-l)/(e*.02));return hh.set(i,s),s}function Ru(i,t,e,n){const s=i.createBufferSource();s.buffer=hx(i);const r=i.createGain();r.gain.value=n,s.connect(r).connect(t),s.start(e)}function $s(i,t,e,n,s,r){for(const[a,o,c]of[[1,1,1],[2,.32,.6],[4.07,.16,.32]]){if(e*a>14e3)continue;const l=i.createOscillator(),h=i.createGain();l.frequency.value=e*a,h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(r*o,n+.004),h.gain.exponentialRampToValueAtTime(1e-4,n+s*c),l.connect(h).connect(t),l.start(n),l.stop(n+s*c+.02)}}function os(i,t,e,n,s,r,a,o){const c=i.createOscillator(),l=i.createGain();c.type=e,c.frequency.setValueAtTime(n,s),o&&c.frequency.exponentialRampToValueAtTime(o,s+r),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(a,s+.012),l.gain.setValueAtTime(a,s+Math.max(.012,r*.35)),l.gain.exponentialRampToValueAtTime(1e-4,s+r),c.connect(l).connect(t),c.start(s),c.stop(s+r+.02)}function ux(i,t){const e=[],n=(r,a)=>e.push({at:r,play:a}),s=i.beats===3;for(const r of i.notes){const a=da(r.midi);if(t==="pop")n(r.at,(o,c,l,h)=>{os(o,c,"triangle",a,l,Math.max(.16,r.dur*h*.95),.034),$s(o,c,a*2,l,.5,.012)});else{const o=t==="box";n(r.at,(c,l,h,u)=>{$s(c,l,a*(o?2:1),h,Math.max(o?1.1:1.3,r.dur*u*1.3),o?.05:.058),o||$s(c,l,a*2,h,.8,.014)})}}for(const r of i.chords){const a=da(r.bass),o=r.tones.map(da);if(t==="pop"){n(r.at,(c,l,h,u)=>{for(const f of o)os(c,l,"triangle",f,h,Math.max(.3,r.dur*u),.009)});for(let c=0;c<r.dur;c+=s?3:1){const l=c%2===1?a*1.5:a;n(r.at+c,(h,u,f,d)=>os(h,u,"sine",l,f,d*(s?1.6:.8),.05))}}else{n(r.at,(l,h,u,f)=>{if(os(l,h,"sine",a*(t==="box"?2:1),u,Math.max(.5,r.dur*f*1.1),.036),t==="cozy")for(const d of o)os(l,h,"sine",d,u,Math.max(.6,r.dur*f*1.15),.011)});const c=[0,1,2,1];for(let l=0;l*.5<r.dur;l++){const h=o[c[l%c.length]]*(t==="box"?2:1);n(r.at+l*.5,(u,f,d)=>$s(u,f,h,d,.7,t==="box"?.012:.01))}}}if(t!=="box"){const r=t==="pop",a=r?.5:1;for(let o=0;o<i.length;o+=a){const c=o%i.beats,l=c===0||i.beats===4&&c===2,h=r?Number.isInteger(o)?l?.034:.026:.012:l?.012:.007;n(o,(u,f,d)=>Ru(u,f,d,h)),r&&l&&n(o,(u,f,d)=>os(u,f,"sine",150,d,.12,.055,45))}}return e.sort((r,a)=>r.at-a.at)}class uh{constructor(t){this.opts=t,this.timer=void 0,this.list=[],this.index=0,this.song=void 0,this.out=void 0,this.loop=!0}get playing(){return this.timer!==void 0}get current(){return this.song?{id:this.song.score.id,title:this.song.score.title}:void 0}start(t=wu.map(n=>n.id),e={}){const n=this.opts.context();if(!n||this.playing||t.length===0)return;this.list=[...t],this.index=0,this.loop=e.loop??!0;const s=n.createGain();s.gain.value=this.opts.volume??1,s.connect(n.destination),this.out={ctx:n,gain:s},this.cue(n.currentTime+fc);const r=e.from??0;if(r>0&&this.song){const{cues:a,beat:o}=this.song;this.song.next=a.findIndex(c=>c.at>=r),this.song.start-=r*o}this.timer=setInterval(()=>this.tick(),lx),this.tick()}stop(){if(this.timer!==void 0&&clearInterval(this.timer),this.timer=void 0,this.song=void 0,this.out){const{ctx:t,gain:e}=this.out;e.gain.setTargetAtTime(0,t.currentTime,.08),setTimeout(()=>e.disconnect(),700),this.out=void 0}}cue(t){var s,r;const e=Au(Cu(this.list[this.index])),n=60/(e.bpm*(this.opts.tempo??1));this.song={score:e,cues:ux(e,this.opts.style),next:0,start:t,beat:n},(r=(s=this.opts).onSong)==null||r.call(s,{id:e.id,title:e.title})}tick(){var s,r;const t=this.opts.context();if(!t||!this.song||!this.out)return;const e=this.opts.muted(),n=t.currentTime+cx;for(let a=0;a<4e3;a++){const o=this.song;if(o.next>=o.cues.length){const h=o.start+(o.score.length+ax)*o.beat;if(h>n)return;if(this.index+=1,this.index>=this.list.length){if(!this.loop){this.stop(),(r=(s=this.opts).onEnd)==null||r.call(s);return}this.index=0}this.cue(h);continue}const c=o.cues[o.next];let l=o.start+c.at*o.beat;if(l>n)return;l<t.currentTime-.05&&(o.start+=t.currentTime+.03-l,l=o.start+c.at*o.beat),e||c.play(t,this.out.gain,Math.max(l,t.currentTime),o.beat),o.next+=1}}}const Oc=[{id:"candle",name:"アドベントキャンドル",game:"mancala",door:1},{id:"ball_gold",name:"きんの ガラスだま",game:"mancala",door:2},{id:"ball_red",name:"あかい ガラスだま",game:"runner",door:3},{id:"cane",name:"キャンディケイン",game:"runner",door:4},{id:"holly",name:"ひいらぎ",game:"mancala",door:5},{id:"stocking",name:"くつした",game:"gallery",door:6},{id:"wreath",name:"リース",game:"gallery",door:7},{id:"cookie",name:"ジンジャークッキー",game:"mancala",door:8},{id:"ball_blue",name:"ゆきもようの ガラスだま",game:"mancala",door:9},{id:"snowman",name:"ゆきだるま",game:"runner",door:10},{id:"house",name:"おかしの いえ",game:"gallery",door:11},{id:"poinsettia",name:"ポインセチア",game:"mancala",door:12},{id:"angel",name:"てんし",game:"gallery",door:13},{id:"nutcracker",name:"くるみわり にんぎょう",game:"gallery",door:14},{id:"cake",name:"いちごの ケーキ",game:"mancala",door:15},{id:"bell",name:"きんの ベル",game:"runner",door:16},{id:"mitten",name:"てぶくろ",game:"runner",door:17},{id:"reindeer",name:"トナカイ",game:"gallery",door:18},{id:"present",name:"プレゼント",game:"runner",door:19},{id:"santa",name:"サンタさん",game:"gallery",door:20},{id:"globe",name:"スノードーム",game:"gallery",door:21},{id:"snowflake",name:"ゆきの けっしょう",game:"runner",door:22},{id:"potato",name:"サンタぼうの ポテト",game:"runner",door:23},{id:"bear",name:"サンタぼうの くまさん",game:"mancala",door:24},{id:"star",name:"ツリーの ほし",game:null,door:25}],pa="star",zc=new Map(Oc.map(i=>[i.id,i]));function fx(i){return zc.get(i)}function dx(i){return Oc.filter(t=>t.game===i).map(t=>t.id)}const Pu="senakuma:xmas:found";function Bc(){try{return globalThis.localStorage}catch{return}}function px(i,t=Bc()){try{const e=JSON.parse((t==null?void 0:t.getItem(i))??"[]");return Array.isArray(e)?e:[]}catch{return[]}}function mx(i,t,e=Bc()){try{e==null||e.setItem(i,JSON.stringify(t))}catch{}}function gx(i,t=Bc()){const e=()=>{try{return(t==null?void 0:t.getItem(i))??null}catch{return null}};let n=e();return{news(){const s=e();return s===n?null:(n=s,s)},wrote(){n=e()}}}function Lu(i){return new Set(px(Pu,i).filter(t=>typeof t=="string"&&zc.has(t)).map(String))}function _x(i,t){const e=Lu(t),s=zc.has(i)&&!e.has(i);s&&e.add(i);const r=!e.has(pa)&&Oc.every(a=>a.id===pa||e.has(a.id));return r&&e.add(pa),(s||r)&&mx(Pu,[...e],t),{isNew:s,gotStar:r,count:e.size}}const ma=["tannenbaum","silent","deck","noel","jingle","angels","hark","joy","faithful"],dc=Au(Cu("jingle")),Iu=dc.length/2,ga={bpm:dc.bpm,lead:fc,seconds:fc+Iu*60/dc.bpm},_a="senakuma:muted";class xx{constructor(){it(this,"ctx",null);it(this,"muted",!1);it(this,"kept",gx(_a));it(this,"onMute",()=>{});it(this,"clipCache",new Map);it(this,"current",null);it(this,"at",-1);it(this,"bgm",new uh({context:()=>this.ac(),muted:()=>this.muted,style:"box",volume:.9,onSong:t=>this.at=ma.indexOf(t.id)}));it(this,"band",new uh({context:()=>this.ac(),muted:()=>this.muted,style:"pop",volume:1.25,onEnd:()=>this.startMusic()}));try{this.muted=localStorage.getItem(_a)==="1"}catch{}const t=()=>{var n;((n=this.ctx)==null?void 0:n.state)==="running"||document.hidden||this.ac()};for(const n of["touchend","click","keydown"])document.addEventListener(n,t,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())});const e=()=>{const n=this.kept.news();n!==null&&(this.muted=n==="1",this.muted&&this.stopClip(),this.onMute(this.muted))};window.addEventListener("pageshow",e),window.addEventListener("storage",e),document.addEventListener("visibilitychange",e)}ac(){if(document.hidden)return null;try{return this.ctx||(this.ctx=new AudioContext),this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}catch{return null}}unlock(){this.ac()}tone(t,e,n,s,r=0,a){const o=this.ac();if(!o||this.muted)return;const c=o.currentTime+r,l=o.createOscillator(),h=o.createGain();l.type=n,l.frequency.setValueAtTime(t,c),a&&l.frequency.exponentialRampToValueAtTime(a,c+e),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(s,c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(h).connect(o.destination),l.start(c),l.stop(c+e+.05)}play(t){switch(t){case"click":this.tone(620,.06,"triangle",.08);break;case"back":this.tone(520,.07,"triangle",.07),this.tone(390,.1,"triangle",.06,.06);break;case"jump":this.tone(300,.18,"square",.04,0,700);break;case"step":this.tone(140+Math.random()*40,.05,"triangle",.03);break;case"door":this.tone(180,.35,"sawtooth",.03,0,240),this.tone(900,.05,"square",.04,.32);break;case"warp":this.tone(220,.7,"sine",.09,0,1400),this.tone(330,.7,"triangle",.05,.05,1900),[1568,1976,2349,2794].forEach((e,n)=>this.tone(e,.18,"triangle",.035,.45+n*.07));break;case"chime":[784,988,1175,1568].forEach((e,n)=>this.tone(e,.28,"triangle",.06,n*.09));break;case"pop":this.tone(500,.08,"square",.05,0,900);break;case"cheer":[659,784,1047].forEach((e,n)=>this.tone(e,.14,"triangle",.06,n*.07));break;case"boing":this.tone(180,.7,"sine",.09,0,1500),this.tone(270,.7,"triangle",.04,.03,2200);break;case"fanfare":[[523,0,.1],[523,.12,.1],[523,.24,.1],[659,.36,.18],[784,.56,.2],[1047,.78,.6]].forEach(([e,n,s])=>{this.tone(e,s,"square",.035,n),this.tone(e,s,"triangle",.05,n)}),[523,659,784].forEach(e=>this.tone(e,.6,"triangle",.025,.78));break;case"ornament":this.bells([1046.5,1318.5,1568,2093]);break;case"sleigh":this.shake(12);break;case"fire":for(let e=0;e<12;e++)this.tone(700+Math.random()*1800,.03,"square",.012+Math.random()*.02,Math.random()*1.1,200);this.tone(70,1.1,"triangle",.05,0,55);break;case"drum":[0,.2,.4,.48,.56,.72].forEach((e,n)=>{this.tone(240,.07,"triangle",.09,e,120),this.tone(1500+n%2*300,.04,"square",.014,e,500)}),this.tone(784,.35,"square",.03,.72);break}}bells(t,e=.09){const n=this.ac();!n||this.muted||t.forEach((s,r)=>$s(n,n.destination,s,n.currentTime+r*e,1.1,.055))}shake(t){const e=this.ac();if(!(!e||this.muted))for(let n=0;n<t;n++)Ru(e,e.destination,e.currentTime+n*.16,n%2?.026:.045)}clip(t){if(this.muted)return;let e=this.clipCache.get(t);e!==null&&(e===void 0&&(e=new Audio(t),e.volume=.95,e.addEventListener("error",()=>this.clipCache.set(t,null)),this.clipCache.set(t,e)),this.current&&this.current!==e&&this.current.pause(),this.current=e,e.currentTime=0,e.play().catch(()=>{}))}stopClip(){this.current&&(this.current.pause(),this.current.currentTime=0)}startMusic(){if(this.band.playing)return;const t=this.at+1;this.bgm.start([...ma.slice(t),...ma.slice(0,t)])}playBand(t,e=0){this.bgm.stop(),this.band.stop(),this.band.start([t],{loop:!1,from:e})}playCakeTune(){this.playBand("jingle",Iu)}playFinale(){this.playBand("joy")}toggleMute(){this.muted=!this.muted,this.muted&&this.stopClip();try{localStorage.setItem(_a,this.muted?"1":"0")}catch{}return this.kept.wrote(),this.muted}}const re=new xx,Bs=new P;class xa{constructor(t){it(this,"el");it(this,"until",-1);it(this,"w",0);it(this,"h",0);this.el=document.createElement("div"),this.el.className="bubble",this.el.hidden=!0,t.appendChild(this.el)}say(t,e,n=2.4,s=!1){this.el.textContent=t,this.el.classList.toggle("big",s),this.until=e+n,this.w=0,this.el.classList.remove("pop"),this.el.offsetWidth,this.el.classList.add("pop")}get text(){return this.el.hidden?"":this.el.textContent??""}update(t,e,n,s,r){if(t>this.until){this.el.hidden=!0;return}if(Bs.set(e,n,s).project(r),Bs.z>1||Bs.z<-1){this.el.hidden=!0;return}const a=window.innerWidth,o=window.innerHeight;this.el.hidden=!1,this.w===0&&(this.w=this.el.offsetWidth,this.h=this.el.offsetHeight);const c=this.w/2+6,l=Ae.clamp((Bs.x+1)/2*a,Math.min(c,a/2),Math.max(a-c,a/2)),h=Ae.clamp((1-Bs.y)/2*o,Math.min(this.h+16,o-20),o-20);this.el.style.left=`${l}px`,this.el.style.top=`${h}px`}}function fh(i,t,e,n,s,r){let a=1;for(const o of s){let c=0,l=1;for(const[h,u,f,d]of[[i,e,o.minX-r,o.maxX+r],[t,n,o.minZ-r,o.maxZ+r]]){if(Math.abs(u)<1e-9){(h<=f||h>=d)&&(l=-1);continue}const m=(f-h)/u,x=(d-h)/u;c=Math.max(c,Math.min(m,x)),l=Math.min(l,Math.max(m,x))}c<l&&(a=Math.min(a,c))}return a}const dh=(i,t,e)=>Math.min(1,Math.max(0,(e-i)/(t-i))),ph=.35;function vx(i,t,e){const[n,s,r]=[e.x-t.x,e.y-t.y,e.z-t.z],[a,o,c]=[i.x-t.x,i.y-t.y,i.z-t.z],l=(a*n+o*s+c*r)/(n*n+s*s+r*r);if(l<=0||l>=1)return 1;const h=Math.hypot(a-n*l,o-s*l,c-r*l),u=.4+.95*l;return dh(.8,2,Math.hypot(a,o,c))*(ph+(1-ph)*dh(u-.2,u+.3,h))}const Mx=1.5;class yx{constructor(t){it(this,"shots",[]);it(this,"t",-1);it(this,"fromPos",new P);it(this,"fromLook",new P);it(this,"pos",new P);it(this,"look",new P);it(this,"a",new P);it(this,"b",new P);it(this,"lastLook",new P);this.camera=t}get playing(){return this.t>=0}play(t){this.shots=t,this.t=0,this.fromPos.copy(this.camera.position),this.fromLook.copy(this.lastLook)}skip(){const t=this.end;this.t<0||this.t>=t||(this.shots=[{t:0,pos:this.pos.toArray(),look:this.look.toArray()}],this.t=0)}get end(){return this.shots.length?this.shots[this.shots.length-1].t:0}apply(t,e,n){if(this.t<0)this.pos.copy(e),this.look.copy(n);else{this.t+=t;const s=this.shots.findIndex(r=>r.t>=this.t);if(s>=0){const r=this.shots[s],a=this.shots[s-1],o=(a==null?void 0:a.t)??0,c=r.t>o?Ae.smoothstep((this.t-o)/(r.t-o),0,1):1;this.pos.lerpVectors(a?this.a.set(...a.pos):this.fromPos,this.b.set(...r.pos),c),this.look.lerpVectors(a?this.a.set(...a.look):this.fromLook,this.b.set(...r.look),c)}else{const r=this.shots[this.shots.length-1],a=Ae.smoothstep((this.t-r.t)/Mx,0,1);this.pos.lerpVectors(this.a.set(...r.pos),e,a),this.look.lerpVectors(this.a.set(...r.look),n,a),a>=1&&(this.t=-1)}}this.lastLook.copy(this.look),this.camera.position.copy(this.pos),this.camera.lookAt(this.look)}}const qe=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Vt=14233660,en=10492970,Nn=3119703,hr=1796670,$t=16039234,Le=13208098,Ft=16775922,wn=16186111,xo=10840636,hn=7291687,vo=[16734815,16765527,6282378,7650559,16751312,16777215],We=[16730704,16761402,4186236,4891391,16743616,16748600];function Ni(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const ur={value:new P(0,0,1)},ci=1.15;let Mo=!1;const Du=[];function mh(i){if(i!==Mo){Mo=i;for(const t of Du)t.needsUpdate=!0}}const Sx=`
{
  vec3 q = -vViewPosition;
  float along = dot(q, uHole) / dot(uHole, uHole);
  if (along > 0.0 && along < 0.93) {
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    if (length(q - uHole * along) < ${ci} * (0.72 + 0.28 * grain)) discard;
  }
}`;function Uu(i){const t=ur.value,e=i.dot(t)/t.lengthSq();return t.z<0&&e>0&&e<.93&&Math.hypot(i.x-t.x*e,i.y-t.y*e,i.z-t.z*e)<ci*.86}function Es(i,t){return i.onBeforeCompile=e=>{e.uniforms.uHole=ur,e.fragmentShader=`uniform vec3 uHole;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>${Mo?Sx:""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance += diffuseColor.rgb * ${t.toFixed(3)};`)},i.customProgramCacheKey=()=>`selfLit${t}${Mo?"-hole":""}`,Du.push(i),i}const bx=Es(new Bi({vertexColors:!0}),.42),Ex=Es(new Bi({vertexColors:!0,side:an}),.42),Nu=Es(new mr({specular:16777215,shininess:70}),.4),wx=Es(new Bi({color:16756784,emissive:16756784,emissiveIntensity:.6}),.4),ao=(i,t={})=>Es(new Bi({map:i,...t}),.34),tr=new ce,pc=new Ss,mc=new _n,Ke=new P,co=new P,gh=new qt,pn=new Yt,Tx=new Yt,_h=(i,t)=>Math.min(t,i<.06?6:i<.14?8:i<.3?12:t);class Tn{constructor(t=0){it(this,"lumps",new Map);it(this,"base",new ce);this.cell=t}at(t,e,n,s=0,r=1){return this.base.compose(Ke.set(t,e,n),pc.setFromEuler(mc.set(0,s,0)),co.set(r,r,r)),this}put(t,e,n){const s=t.getAttribute("position"),r=t.getAttribute("normal");let a="";this.cell&&(t.computeBoundingBox(),t.boundingBox.getCenter(Ke).applyMatrix4(e),a=`${Math.floor(Ke.x/this.cell)},${Math.floor(Ke.z/this.cell)}`);let o=this.lumps.get(a);o||this.lumps.set(a,o={pos:[],nor:[],col:[],idx:[]});const c=o.pos.length/3;gh.getNormalMatrix(e);for(let l=0;l<s.count;l++)n(l),o.col.push(pn.r,pn.g,pn.b),Ke.fromBufferAttribute(s,l).applyMatrix4(e),o.pos.push(Ke.x,Ke.y,Ke.z),Ke.fromBufferAttribute(r,l).applyMatrix3(gh).normalize(),o.nor.push(Ke.x,Ke.y,Ke.z);if(t.index)for(let l=0;l<t.index.count;l++)o.idx.push(c+t.index.getX(l));else for(let l=0;l<s.count;l++)o.idx.push(c+l);return this}add(t,e,n=0,s=0,r=0,a={}){const o=a.s??1;if(co.set(...typeof o=="number"?[o,o,o]:o),tr.compose(Ke.set(n,s,r),pc.setFromEuler(mc.set(a.rx??0,a.ry??0,a.rz??0)),co).premultiply(this.base),typeof e=="number")return pn.setHex(e),this.put(t,tr,()=>{});t.computeBoundingBox();const c=t.boundingBox.min.y,l=Math.max(1e-6,t.boundingBox.max.y-c),h=t.getAttribute("position");return this.put(t,tr,u=>pn.setHex(e[0]).lerp(Tx.setHex(e[1]),(h.getY(u)-c)/l))}tris(t,e){const n=new Me;return n.setAttribute("position",new se(t,3)),n.computeVertexNormals(),this.put(n,this.base,s=>pn.setHex(e[s]))}box(t,e,n,s,r=0,a=0,o=0,c){return this.add(new tn(t,e,n),s,r,a,o,c)}cyl(t,e,n,s,r=0,a=0,o=0,c=16,l){return this.add(new Un(t,e,n,_h(Math.max(t,e),c)).translate(0,n/2,0),s,r,a,o,l)}ball(t,e,n=0,s=0,r=0,a,o=12){const c=_h(t,o);return this.add(new zi(t,c,Math.max(4,Math.round(c*.62))),e,n,s,r,a)}bead(t,e,n=0,s=0,r=0){return this.add(new Dc(t,0),e,n,s,r)}leaf(t,e,n,s,r,a){return this.add(new Uc(t,0),e,n,s,r,a)}ring(t,e,n,s=0,r=0,a=0,o,c=28){return this.add(new Nc(t,e,7,c),n,s,r,a,o)}tube(t,e,n,s=!1,r=t.length*5,a=6){const o=new cc(t.map(c=>new P(...c)),s);return this.add(new _o(o,r,e,a,s),n)}candy(t,e,n,s=Vt){const r=new cc(t.map(c=>new P(...c))),a=new _o(r,n*2,e,e<.06?6:8,!1).toNonIndexed(),o=a.getAttribute("uv");return this.put(a,this.base,c=>{const l=c-c%3,h=(o.getX(l)+o.getX(l+1)+o.getX(l+2))/3,u=(o.getY(l)+o.getY(l+1)+o.getY(l+2))/3;pn.setHex((h*n+u)%1<.5?s:Ft)})}cane(t,e,n,s,r=1,a=s*.055,o=0){const c=s*.19*r,l=(h,u)=>[t+h+u*o,e+u,n];return this.candy([l(0,0),l(0,s*.35),l(0,s*.72),l(c*.3,s*.92),l(c,s),l(c*1.7,s*.92),l(c*2,s*.74)],a,9)}bow(t,e,n,s,r=Vt,a=en){for(const o of[-1,1])this.ball(.5*s,r,t+o*.46*s,e+.06*s,n,{rz:o*.35,s:[1,.62,.4]},s>.5?10:7),this.box(.24*s,.86*s,.07*s,a,t+o*.27*s,e-.5*s,n-.02*s,{rz:o*.42});return this.ball(.2*s,r,t,e,n+.12*s,{},7)}holly(t,e,n,s){for(const r of[-1,1])this.leaf(.56*s,Nn,t+r*.46*s,e-.05*s,n,{rz:r*-.3,s:[1,.46,.18]});for(const[r,a]of[[-.14,.02],[.14,.02],[0,.2]])this.bead(.15*s,Vt,t+r*s,e+a*s,n+.1*s);return this}gift(t,e,n,s,r,a,o=0,c=0){const l={ry:o};this.box(n,s,n,r,t,c+s/2,e,l),this.box(n*1.03,s*.16,n*1.03,r,t,c+s*.93,e,l),this.box(n*1.045,s*1.012,n*.16,a,t,c+s/2,e,l),this.box(n*.16,s*1.012,n*1.045,a,t,c+s/2,e,l);for(const h of[-1,1])this.ball(n*.17,a,t+Math.cos(o)*h*n*.16,c+s*1.08,e-Math.sin(o)*h*n*.16,{ry:o,rz:h*.5,s:[1.3,.7,.6]},8);return this}fir(t,e,n,s,r=.5,a=[2062920,3646821]){this.cyl(s*.05,s*.06,s*.2,hn,t,e,n,7);const o=4;for(let c=0;c<o;c++){const l=s*(.3-c*.055),h=e+s*(.14+c*.185),u=s*.34;this.add(new li(l,u,11).translate(0,u/2,0),a,t,h,n),r&&this.add(new li(l*.62,u*r,11,1,!0).translate(0,u*r/2,0),wn,t,h+u*(1-r)+s*.012,n)}return this}star(t,e,n,s,r,a=s*.28,o){const c=new Ro;for(let h=0;h<10;h++){const u=Math.PI/2+h*Math.PI/5,f=h%2?s*.46:s;h?c.lineTo(Math.cos(u)*f,Math.sin(u)*f):c.moveTo(Math.cos(u)*f,Math.sin(u)*f)}c.closePath();const l=new pr(c,{depth:a,bevelEnabled:!0,bevelSize:s*.06,bevelThickness:s*.1,bevelSegments:1,curveSegments:1});return this.add(l.translate(0,0,-a/2),r,t,e,n,o)}flake(t,e,n,s,r,a=0){const o=s*.12,c=[];for(let l=0;l<3;l++){const h=l*Math.PI/3;c.push(new tn(o,s*2,o*.7).rotateZ(h));for(const u of[-1,1])for(const f of[-1,1])c.push(new tn(o*.85,s*.4,o*.6).translate(0,s*.2,0).rotateZ(f*.95).translate(0,s*.5,0).rotateZ(h+(u<0?Math.PI:0)))}for(const l of c)this.add(l,r,t,e,n,{ry:a});return this}candle(t,e,n,s,r,a=Ft){return this.cyl(s,s,r,a,t,e,n,10),this.cyl(s*.12,s*.12,s*.7,3811872,t,e+r,n,5)}snowman(t,e,n,s,r,a=3683404){const o=s/1.62,c=s>.8,l=(h,u,f)=>[t+h*o,e+u*o,n+f*o];this.ball(.46*o,[14543096,16777215],...l(0,.4,0),{s:[1,.92,1]},c?18:10),this.ball(.34*o,[15134458,16777215],...l(0,.98,0),{},c?16:9),this.ring(.27*o,.075*o,r,...l(0,.76,0),{rx:Math.PI/2},c?16:9),this.box(.15*o,.36*o,.07*o,r,...l(.15,.58,.37),{rz:.14,rx:-.2}),this.add(new li(.055*o,.3*o,8).rotateX(Math.PI/2),15895084,...l(0,.97,.45));for(const h of[-1,1])this.bead(.045*o,3352634,...l(h*.12,1.06,.3)),this.ball(.05*o,16754352,...l(h*.2,.96,.27),{s:[1,.7,.4]},8),this.cyl(.018*o,.026*o,.56*o,hn,...l(h*.4,.52,0),6,{rz:-h*.95}),this.ball(.075*o,r,...l(h*.86,.84,0),{},8);for(const h of[.36,.52])this.bead(.04*o,3352634,...l(0,h,.45));return this.cyl(.3*o,.3*o,.05*o,a,...l(0,1.24,0),18),this.cyl(.2*o,.21*o,.32*o,a,...l(0,1.28,0),18),this.cyl(.215*o,.215*o,.07*o,Vt,...l(0,1.3,0),18),this.holly(t+.1*o,e+1.36*o,n+.21*o,.16*o)}firRope(t,e,n,s,r,a=26){const o=Ni(r),c=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=Math.max(4,Math.round(c*a)),h=new li(s*.32,s*1.9,3,1,!0).translate(0,s*.75,0).toNonIndexed(),u=[1862462,2787920,4040808];for(let f=0;f<l;f++){const d=f/(l-1),m=t[1]+(e[1]-t[1])*d-n*4*d*(1-d);this.add(h,u[f%3],t[0]+(e[0]-t[0])*d,m,t[2]+(e[2]-t[2])*d,{rx:o()*6.28,ry:o()*6.28,rz:o()*6.28})}return this}build(t,e=bx){for(const[n,s]of this.lumps){const r=new Me,a=new ne(r,e);if(n){const[o,c]=n.split(",").map(l=>(Number(l)+.5)*this.cell);for(let l=0;l<s.pos.length;l+=3)s.pos[l]-=o,s.pos[l+2]-=c;a.position.set(o,0,c)}r.setAttribute("position",new se(s.pos,3)),r.setAttribute("normal",new se(s.nor,3)),r.setAttribute("color",new se(s.col,3)),r.setIndex(s.idx),t.add(a)}this.lumps.clear()}}function Fu(i,t,e,n){const s=new m_(t,e,n.length);return n.forEach(({p:r,c:a,s:o=1,r:c},l)=>{tr.compose(Ke.set(...r),pc.setFromEuler(mc.set(...c??[0,0,0])),co.set(o,o,o)),s.setMatrixAt(l,tr),a!==void 0&&s.setColorAt(l,pn.setHex(a))}),s.computeBoundingSphere(),i.add(s),s}const Ax=`
attribute vec3 aColor;
attribute vec2 aLook; // 大きさ(m), またたきのずれ
uniform float uTime;
uniform float uScale;
uniform float uBlink;
uniform float uMode;
uniform float uPower;
uniform vec3 uHole;
varying vec3 vColor;
varying float vPower;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aLook.x * uScale / max(0.1, -mv.z), 2.0, uScale * 0.09);
  float along = dot(mv.xyz, uHole) / dot(uHole, uHole);
  if (along > 0.0 && along < 0.93 && length(mv.xyz - uHole * along) < ${ci}) gl_Position = vec4(0.0, 0.0, 2.0, 1.0); // 穴の中の玉は描かない
  vPower = uPower * mix(1.0, 0.6 + 0.4 * sin(uTime * 2.6 + aLook.y * 6.2832), uBlink);
  vColor = aColor;
  if (uMode > 2.5) {
    // にじ色が、下から上へ流れる
    vec3 h = abs(fract(position.y * 0.16 - uTime * 0.22 + vec3(0.0, 0.667, 0.333)) * 6.0 - 3.0) - 1.0;
    vColor = clamp(h, 0.08, 1.0);
  } else if (uMode > 1.5) {
    vColor = aLook.y > 0.5 ? vec3(0.32, 0.62, 1.0) : vec3(0.92, 0.97, 1.0);
  } else if (uMode > 0.5) {
    vColor = vec3(1.0, 0.7, 0.26);
  }
}`,Cx=`
varying vec3 vColor;
varying float vPower;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float core = smoothstep(0.42, 0.26, d);
  float halo = (1.0 - d) * (1.0 - d);
  vec3 c = vColor * (halo * 0.7 + core * 0.75) + vec3(smoothstep(0.24, 0.0, d) * 0.6);
  gl_FragColor = vec4(c * vPower, core * 0.9);
  #include <colorspace_fragment>
}`;class Ou{constructor(){it(this,"pos",[]);it(this,"col",[]);it(this,"look",[]);it(this,"uniforms",{uTime:{value:0},uScale:{value:400},uBlink:{value:qe?0:1},uMode:{value:0},uPower:{value:1},uHole:ur})}add(t,e,n,s,r=.2,a=Math.random()){return pn.setHex(s),this.pos.push(t,e,n),this.col.push(pn.r,pn.g,pn.b),this.look.push(r,a),this}string(t,e,n,s,r=0,a=.2){for(let o=0;o<s;o++){const c=(o+.5)/s;this.add(t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c-n*4*c*(1-c),t[2]+(e[2]-t[2])*c,We[(o+r)%We.length],a,(o%2+.1)/2)}return this}build(t){const e=new Me;e.setAttribute("position",new se(this.pos,3)),e.setAttribute("aColor",new se(this.col,3)),e.setAttribute("aLook",new se(this.look,2));const n=new ln({uniforms:this.uniforms,vertexShader:Ax,fragmentShader:Cx,transparent:!0,depthWrite:!1,blending:Nh,blendSrc:Fh,blendDst:ho}),s=new Ao(e,n);return s.frustumCulled=!1,t.add(s),s}update(t,e){qe||(this.uniforms.uTime.value=t),this.uniforms.uScale.value=e}}let jr;function kc(){if(jr)return jr;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),jr=new di(i),jr}function fr(i,t,e,n,s,r,a){const o=new vs(new Di({map:kc(),color:r,opacity:a,transparent:!0,depthWrite:!1,blending:nr}));return o.position.set(t,e,n),o.scale.setScalar(s),i.add(o),o}const Qt={halfW:13,zFront:15,zBack:-15,ceil:9,wainscot:1.4,stage:.9,stageZ:-8,stepsZ:-6.2},Rx=.65,hs={x:0,z:3.5},Je={x:6.2,z0:-3.4,z1:3.4,thick:.36,height:3.3},Px=16775920,Lx=15327180,Ix=14857294,Dx=16774374;function qn(i,t={}){return new Bi({map:i,...t})}function xh(i,t){const e=qn(i);return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance += diffuseColor.rgb * ${t.toFixed(3)};`)},e.customProgramCacheKey=()=>`glow${t}`,e}function Si(i,t,e){const n=i.clone();return n.needsUpdate=!0,n.repeat.set(t,e),n}function Ux(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#fffaf2",e.fillRect(0,0,128,128);const n=(r,a,o)=>{e.fillStyle=o;for(const c of[-1,0,1])e.beginPath(),e.moveTo((c+r)*128,0),e.lineTo((c+r+a)*128,0),e.lineTo((c+r+a+1)*128,128),e.lineTo((c+r+1)*128,128),e.closePath(),e.fill()};n(0,.46,"#d9303c"),n(.66,.1,"#e8636b");const s=new di(t);return s.colorSpace=Te,s.wrapS=s.wrapT=ir,s}function Nx(i,t){const e=Qt,n=e.halfW*2,s=e.zFront-e.zBack,r=(e.zFront+e.zBack)/2,a=[],o=D=>new Bi({color:D,emissive:D,emissiveIntensity:.2}),c=o(Px),l=o(Lx),h=new mr({color:Ix,specular:16773824,shininess:80}),u=qn(t.carpet),f=D=>i.add(D),d=D=>{D.renderOrder=1,i.add(D)},m=(D,O,j,Q,nt,pt,wt)=>{const q=new ne(new tn(D,O,j),Q);return q.position.set(nt,pt,wt),f(q),q},x=(D,O,j,Q,nt,pt)=>{const wt=new ne(new be(D,O),j);return wt.rotation.x=-Math.PI/2,wt.position.set(Q,nt,pt),d(wt),wt};x(n,s,qn(Si(t.floor,n/4,s/4)),0,0,r);{const D=new ne(new be(n,s),xh(Si(t.ceiling,n/2,s/2),.16));D.rotation.x=Math.PI/2,D.position.set(0,e.ceil,r),d(D);const O=new ne(new be(9,13.5),new Dn({map:t.skylight}));O.rotation.x=Math.PI/2,O.position.set(0,e.ceil-.02,2.5),d(O);const j=new Eu(16768168,1.5,24,1.4);j.position.set(0,e.ceil-2.6,7.2),f(j)}const g=(D,O,j,Q)=>{const nt=new ne(new be(D,e.wainscot),xh(Si(t.wallLower,D/2.8,1),.24));nt.position.set(O,e.wainscot/2,j),nt.rotation.y=Q,d(nt);const pt=e.ceil-e.wainscot,wt=new ne(new be(D,pt),qn(Si(t.wallUpper,D/4,pt/4)));wt.position.set(O,e.wainscot+pt/2,j),wt.rotation.y=Q,d(wt);const q=Math.abs(Math.sin(Q))>.5,st=q?Math.sin(Q)*.08:0,Mt=q?0:Math.cos(Q)*.08;for(const[lt,Pt]of[[e.wainscot+.06,.12],[e.ceil-.15,.3]]){const kt=new tn(q?.2:D,Pt,q?D:.2),Ot=new ne(kt,c);Ot.position.set(O+st,lt,j+Mt),f(Ot)}};g(n,0,e.zBack,0),g(n,0,e.zFront,Math.PI),g(s,-13,r,Math.PI/2),g(s,e.halfW,r,-Math.PI/2);{const D=e.stageZ-e.zBack,O=(e.stageZ+e.zBack)/2;m(n,e.stage,D,l,0,e.stage/2,O),x(n,D,qn(Si(t.floor,n/4,D/4)),0,e.stage+.002,O);const j=3,Q=(e.stepsZ-e.stageZ)/j,nt=e.stage/j;for(let pt=0;pt<j;pt++){const wt=nt*(pt+1);m(n,wt,Q,pt%2?l:c,0,wt/2,e.stepsZ-Q*(pt+.5))}}{const j=(wt,q,st)=>{const Mt=Math.abs(q-wt);x(3.2,Mt,qn(Si(t.carpet,2,Mt/1.6)),0,st,(wt+q)/2);for(const lt of[-1,1])m(.09,.012,Mt,h,lt*1.6,st+.004,(wt+q)/2)};j(e.zFront-.4,hs.z+4.2-.2,.012),j(hs.z-4.2+.2,e.stepsZ,.012),j(e.stageZ,e.zBack+.3,e.stage+.012);const Q=3,nt=(e.stepsZ-e.stageZ)/Q,pt=e.stage/Q;for(let wt=0;wt<Q;wt++){const q=pt*(wt+1);m(3.2,.02,nt+.02,u,0,q+.01,e.stepsZ-nt*(wt+.5))}x(4.2*2,4.2*2,qn(t.rug,{transparent:!0,alphaTest:.3}),hs.x,.02,hs.z)}{const D=Je,O=D.z1-D.z0,j=o(Dx);for(const Q of[-1,1]){const nt=Q*D.x;m(D.thick,D.height,O,j,nt,D.height/2,(D.z0+D.z1)/2),m(D.thick+.12,.14,O+.12,c,nt,D.height+.07,(D.z0+D.z1)/2),m(D.thick+.1,.22,O+.1,l,nt,.11,(D.z0+D.z1)/2),a.push({minX:nt-D.thick/2,maxX:nt+D.thick/2,minZ:D.z0,maxZ:D.z1,minY:-1,maxY:D.height})}}const p=Ux(),M=[],_=(D,O,j)=>{const nt=e.ceil-j,pt=new ne(new Un(.3,.3*1.06,nt,20,1,!0),Es(qn(Si(p,1,nt/(Math.PI*2*.3))),.2));pt.position.set(D,j+nt/2,O),f(pt),m(.3*2.8,.26,.3*2.8,l,D,j+.13,O),m(.3*2.6,.2,.3*2.6,l,D,e.ceil-.4,O),M.push({minX:D-.3,maxX:D+.3,minZ:O-.3,maxZ:O+.3,minY:-1,maxY:e.ceil})};for(const D of[-1,1]){for(const O of[11.5,6,.5,-5])_(D*10.4,O,0);_(D*10.4,-11.5,e.stage)}a.push(...M);const v=(D,O,j,Q,nt,pt,wt)=>{const q=new ne(new be(O,j),qn(D,{transparent:!0,alphaTest:.5}));q.position.set(Q,nt,pt),q.rotation.y=wt,f(q)},C=.03;v(t.door,3.3,4.4,0,2.2,e.zFront-C,Math.PI),v(t.doorSide,1.5,3,-13+C,1.5,12.2,Math.PI/2),v(t.doorSide,1.5,3,e.halfW-C,1.5,12.2,-Math.PI/2);const E=(D,O,j,Q)=>{const nt=new ne(new be(1.5,3),new Dn({map:t.window,transparent:!0,alphaTest:.5}));nt.position.set(D,O,j),nt.rotation.y=Q,f(nt)};for(const D of[-1,1])for(const O of[8.8,3.2,-2.3])E(D*(e.halfW-C),6.4,O,D<0?Math.PI/2:-Math.PI/2);{const D=new ne(new be(3,3),new Dn({map:t.emblem,transparent:!0,alphaTest:.3}));D.position.set(0,6.7,e.zFront-C),D.rotation.y=Math.PI,f(D)}const T=[],R=(D,O,j,Q,nt,pt,wt)=>{T.push({pos:new P(D,O,j),normal:new P(Q,0,nt),maxW:pt,maxH:wt})},w=e.zBack+.08,y=e.zFront-.08,L=-13+.08,V=e.halfW-.08,z=Je,G=z.x-z.thick/2-.02,W=z.x+z.thick/2+.02;for(const D of[-3.9,3.9,-9.2,9.2])R(D,e.stage+3.3,w,0,1,3.4,2.4);R(-G,1.95,0,1,0,3,2),R(G,1.95,0,-1,0,3,2);for(const D of[8.8,3.2])R(L,3.1,D,1,0,2.8,2),R(V,3.1,D,-1,0,2.8,2);return R(-W,1.95,0,-1,0,3,2),R(W,1.95,0,1,0,3,2),R(-6.6,3.1,y,0,-1,2.8,2),R(6.6,3.1,y,0,-1,2.8,2),R(L,3.1,-2.3,1,0,2.8,2),R(V,3.1,-2.3,-1,0,2.8,2),{slots:T,blockers:a,pillars:M,heightAt:(D,O)=>O<=e.stageZ?e.stage:O<e.stepsZ?e.stage*(e.stepsZ-O)/(e.stepsZ-e.stageZ):0}}const cn=[{id:"stocking",x:-2.25,y:1.75,z:-14.1,hint:"だんろの ひだりに くつしたが おちてたよ"},{id:"wreath",x:-7.4,y:.95,z:0,hint:"ひだりの おおきな プレゼントかべの うらが キラキラしてた！"},{id:"house",x:-7.15,y:.95,z:8,hint:"おかしの いえの うらに まわってみて"},{id:"angel",x:0,y:2.95,z:-1.9,hint:"ツリーの うらで うえを みて… ジャンプ！"},{id:"nutcracker",x:3.55,y:1.25,z:-6.7,hint:"みぎの へいたいさんの うしろが あやしいよ"},{id:"reindeer",x:9.1,y:1.85,z:-10.2,hint:"トナカイさんは ソリの まえに いるはずだよ"},{id:"santa",x:0,y:.95,z:8.3,hint:"げんかんから ツリーへ まっすぐ すすんでみて"},{id:"globe",x:-8.6,y:1.85,z:-10.1,hint:"おおきな スノードームの よこで なにか ひかったよ"}],Fx=.9,Ox=1.15,zx=3.6;function zu(i,t){return Math.hypot(i.x-t.x,i.y-(t.y+Fx),i.z-t.z)}class Bx{constructor(t){it(this,"got");const e=cn.filter(n=>t.has(n.id)).map(n=>n.id);this.got=new Set(e.length===cn.length?[]:e)}get done(){return this.got.size===cn.length}rest(){return cn.filter(t=>!this.got.has(t.id))}touching(t){return this.rest().find(e=>zu(e,t)<Ox)}take(t){return this.got.has(t)||!cn.some(e=>e.id===t)?!1:(this.got.add(t),!0)}hint(t){const e=this.rest();return e.length?e[t%e.length].hint:void 0}}function Bu(i){return Math.atan2(Math.sin(i),Math.cos(i))}function kx(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}const Gx=.05,Hx=.35,Vx=1.1;class Wx{constructor(){it(this,"yaw",0);it(this,"held",null)}resolve(t,e,n,s){if(Math.hypot(t,e)<Gx)return this.held=null,{x:0,z:0};const r=Math.atan2(t,e);(this.held===null||s||Math.abs(Bu(r-this.held))>Hx)&&(this.yaw=n,this.held=r);const a=-Math.sin(this.yaw),o=-Math.cos(this.yaw),c=Math.cos(this.yaw),l=-Math.sin(this.yaw);return{x:a*e+c*t,z:o*e+l*t}}}function Xx(i,t,e,n){const s=Math.hypot(t,e);if(s<1e-4)return i;const r=-Math.sin(i),a=-Math.cos(i),o=(t*r+e*a)/s,c=kx(-.75,-.2,o);if(c<=0)return i;const l=Math.atan2(t,e)+Math.PI,h=Bu(l-i);return i+h*Math.min(1,n*Vx*c)}function qx(i,t,e,n){const s=i*e+t*n;return s>.55?{view:"back",flip:!1}:s<-.55?{view:"front",flip:!1}:{view:"side",flip:i*-n+t*e<0}}const ks=new Set;class Yx{constructor(t,e,n,s,r,a,o={}){it(this,"stick",{x:0,y:0});it(this,"stickId",null);it(this,"stickOrigin",{x:0,y:0});it(this,"orbitId",null);it(this,"orbitLast",0);it(this,"orbitAccum",0);it(this,"jumpQueued",!1);it(this,"lookQueued",!1);it(this,"tapQueued",null);it(this,"sinceOrbit",999);it(this,"downInfo",new Map);it(this,"isBlocked");it(this,"blockedInFrame",!1);this.joyKnob=n,this.isBlocked=o.isBlocked??(()=>!1);const c=65,l=M=>{this.downInfo.set(M.pointerId,{x:M.clientX,y:M.clientY,t:performance.now(),moved:!1})},h=M=>{const _=this.downInfo.get(M.pointerId);_&&Math.hypot(M.clientX-_.x,M.clientY-_.y)>10&&(_.moved=!0)},u=M=>{const _=this.downInfo.get(M.pointerId);M.type==="pointerup"&&_&&!_.moved&&performance.now()-_.t<300&&(this.tapQueued={x:M.clientX,y:M.clientY}),this.downInfo.delete(M.pointerId)},f=(M,_)=>M===null||_.isPrimary;t.addEventListener("pointerdown",M=>{if(!f(this.stickId,M))return;this.stickId=M.pointerId,t.setPointerCapture(M.pointerId);const _=t.getBoundingClientRect();this.stickOrigin={x:M.clientX,y:M.clientY},e.style.left=`${M.clientX-_.left-c}px`,e.style.top=`${M.clientY-_.top-c}px`,e.style.bottom="auto",e.style.opacity="1",this.setKnob(0,0),l(M)}),t.addEventListener("pointermove",M=>{if(M.pointerId!==this.stickId)return;h(M);let _=M.clientX-this.stickOrigin.x,v=M.clientY-this.stickOrigin.y;const C=Math.hypot(_,v),E=c-10;C>E&&(_=_/C*E,v=v/C*E),this.setKnob(_,v),this.stick.x=_/E,this.stick.y=-v/E});const d=()=>{this.stickId=null,this.stick.x=this.stick.y=0,this.setKnob(0,0),e.style.opacity="0.6"},m=M=>{M.pointerId===this.stickId&&(d(),u(M))};t.addEventListener("pointerup",m),t.addEventListener("pointercancel",m),s.addEventListener("pointerdown",M=>{f(this.orbitId,M)&&(this.orbitId=M.pointerId,s.setPointerCapture(M.pointerId),this.orbitLast=M.clientX,l(M))}),s.addEventListener("pointermove",M=>{if(M.pointerId!==this.orbitId)return;h(M);const _=M.clientX-this.orbitLast;this.orbitLast=M.clientX,this.orbitAccum-=_*.006,Math.abs(_)>0&&(this.sinceOrbit=0)});const x=M=>{M.pointerId===this.orbitId&&(this.orbitId=null,u(M))};s.addEventListener("pointerup",x),s.addEventListener("pointercancel",x),o.tapArea&&(o.tapArea.addEventListener("pointerdown",l),o.tapArea.addEventListener("pointermove",h),o.tapArea.addEventListener("pointerup",u),o.tapArea.addEventListener("pointercancel",u));const g=(M,_)=>{M.addEventListener("pointerdown",v=>{v.stopPropagation(),v.preventDefault(),_()})};g(r,()=>this.jumpQueued=!0),g(a,()=>this.lookQueued=!0),window.addEventListener("keydown",M=>{if(M.repeat)return;ks.add(M.code);const _=this.isBlocked();_&&(this.blockedInFrame=!0),_||(M.code==="Space"&&(this.jumpQueued=!0),(M.code==="Enter"||M.code==="KeyF")&&(this.lookQueued=!0)),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(M.code)&&M.preventDefault()}),window.addEventListener("keyup",M=>ks.delete(M.code));const p=()=>{ks.clear(),this.downInfo.clear(),this.orbitId=null,d()};window.addEventListener("blur",p),window.addEventListener("pagehide",p),document.addEventListener("visibilitychange",p)}setKnob(t,e){this.joyKnob.style.transform=`translate(${t}px, ${e}px)`}poll(t){this.sinceOrbit+=t,(this.isBlocked()||this.blockedInFrame)&&(this.jumpQueued=!1,this.lookQueued=!1,this.tapQueued=null,this.orbitAccum=0),this.blockedInFrame=!1;let e=this.stick.x,n=this.stick.y;const s=(c,l)=>ks.has(c)||l!==void 0&&ks.has(l);s("ArrowLeft","KeyA")&&(e-=1),s("ArrowRight","KeyD")&&(e+=1),s("ArrowUp","KeyW")&&(n+=1),s("ArrowDown","KeyS")&&(n-=1);const r=Math.hypot(e,n);r>1&&(e/=r,n/=r);let a=this.orbitAccum;this.orbitAccum=0,s("KeyQ")&&(a+=1.8*t,this.sinceOrbit=0),s("KeyE")&&(a-=1.8*t,this.sinceOrbit=0);const o={stickX:e,stickY:n,orbitDelta:a,jumpPressed:this.jumpQueued,lookPressed:this.lookQueued,tap:this.tapQueued,sinceOrbit:this.sinceOrbit};return this.jumpQueued=!1,this.lookQueued=!1,this.tapQueued=null,o}}const $x=12;function Zx(i){let t=[];i!=null&&i.paintings&&i.paintings.length>0?t=i.paintings:i!=null&&i.rooms&&(t=i.rooms.flatMap(n=>n.paintings??[])),Array.isArray(t)||(t=[]),t.length===0&&(t=Array.from({length:$x},()=>({})));const e=n=>{if(typeof n=="string")return n.trim()||void 0;if(typeof n=="number")return String(n)};return t.map((n,s)=>{const r=n&&typeof n=="object"?n:{};return{no:s+1,image:e(r.image),title:e(r.title),laugh:e(r.laugh)}})}const jx="、。！？!?ー…」』）)っゃゅょぁぃぅぇぉッャュョァィゥェォ",vh="のがにではともへや",va=/[一-鿿々]/,Gs=/[ぁ-ゟ]/,Ma=/[゠-ヿ]/,Mh=/[0-9A-Za-z.]/,yo=i=>i===" "||i==="　";function Kx(i,t){const e=new Array(i.length+1).fill(0);for(let n=1;n<i.length;n++){const s=i[n-1],r=i[n];let a;yo(s)||yo(r)?a=3:jx.includes(r)||va.test(s)&&(va.test(r)||Gs.test(r))||Ma.test(s)&&Ma.test(r)||Mh.test(s)&&Mh.test(r)?a=0:s==="を"?a=3:Gs.test(s)&&(va.test(r)||Ma.test(r))?a=vh.includes(s)?3:2:Gs.test(s)&&Gs.test(r)?a=vh.includes(s)&&(t!=null&&t.has(n))?2:1:Gs.test(r)?a=1:a=2,e[n]=a}return e}const Jx=[1/0,.6,.08,0];function Qx(i,t,e,n,s){const r=i.length;if(r===0||n<1)return null;const a=[0];for(const m of i)a.push(a[a.length-1]+s(m));const o=(m,x)=>{for(;m<x&&yo(i[m]);)m++;for(;x>m&&yo(i[x-1]);)x--;return x>m?a[x]-a[m]:-1},c=[],l=[];for(let m=0;m<=n;m++)c.push(new Array(r+1).fill(1/0)),l.push(new Array(r+1).fill(-1));c[0][0]=0;for(let m=1;m<=n;m++)for(let x=1;x<=r;x++)for(let g=m-1;g<x;g++){if(c[m-1][g]===1/0)continue;const p=g===0?0:Jx[t[g]];if(p===1/0)continue;const M=o(g,x);if(M<0||M>e)continue;const _=(e-M)/e,v=c[m-1][g]+_*_+p;v<c[m][x]&&(c[m][x]=v,l[m][x]=g)}let h=0,u=1/0;for(let m=1;m<=n;m++){const x=c[m][r]+m*.05;x<u&&(u=x,h=m)}if(h===0)return null;const f=[];let d=3;for(let m=h,x=r;m>=1;m--){const g=l[m][x];f.unshift(i.slice(g,x).join("").trim()),g>0&&t[g]<d&&(d=t[g]),x=g}return{lines:f,worst:d}}const t1=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,e1=`
uniform sampler2D map;
uniform float uTime;
uniform float uT0;
uniform vec2 uCenter;
uniform float uAmp;
uniform float uNear;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(map, vUv);
  float band = vUv.x + vUv.y * 0.35 - fract(uTime * 0.2) * 2.4 + 0.7;
  float shine = exp(-band * band * 70.0) * 0.18 * uNear;
  float t = uTime - uT0;
  float r = length(vUv - uCenter);
  float w = (r - t * 0.9) * 14.0;
  float ring = exp(-w * w) * uAmp * 6.0 * max(0.0, 1.0 - t * 0.8);
  c.rgb += shine + ring;
  gl_FragColor = c;
  #include <colorspace_fragment>
}`,n1=14264634,Kr=new mr({color:n1,specular:16773296,shininess:80}),Hs=new mr({color:9069600,specular:16769184,shininess:40}),i1=new Bi({color:1708554});class s1{constructor(t,e,n,s){it(this,"group",new gn);it(this,"canvas");it(this,"material");it(this,"width");it(this,"height");it(this,"near",0);it(this,"card");it(this,"cardTexture");it(this,"revealed");this.slot=t,this.painting=e,this.texture=n,this.hasImage=s;const r=n.image,a=Math.min(t.maxW/r.width,t.maxH/r.height);this.width=r.width*a,this.height=r.height*a;const o=this.width,c=this.height;this.revealed=!s,s&&(this.card=document.createElement("canvas"),this.card.width=Jr,this.card.height=Math.round(Ae.clamp(Jr*r.height/r.width,Jr*.4,Jr*1.4)),this.cardTexture=new di(this.card),this.cardTexture.colorSpace=Te,this.cardTexture.anisotropy=n.anisotropy,this.redrawCard()),this.material=new ln({uniforms:{map:{value:this.cardTexture??n},uTime:{value:0},uT0:{value:-100},uCenter:{value:new at(.5,.5)},uAmp:{value:0},uNear:{value:0}},vertexShader:t1,fragmentShader:e1}),this.canvas=new ne(new be(o,c),this.material),this.canvas.position.z=.03,this.canvas.userData.hung=this,this.group.add(this.canvas);const l=.16,h=.12,u=new ne(new tn(o+l*2,c+l*2,.05),i1);u.position.z=-.02,this.group.add(u);const f=(g,p,M,_,v,C,E)=>{const T=new ne(new tn(_,v,C),E);T.position.set(g,p,M),this.group.add(T)};f(0,c/2+l/2,h/2,o+l*2,l,h,Kr),f(0,-c/2-l/2,h/2,o+l*2,l,h,Kr),f(-o/2-l/2,0,h/2,l,c,h,Kr),f(o/2+l/2,0,h/2,l,c,h,Kr);const d=.04;f(0,c/2-d/2,.04,o,d,.03,Hs),f(0,-c/2+d/2,.04,o,d,.03,Hs),f(-o/2+d/2,0,.04,d,c,.03,Hs),f(o/2-d/2,0,.04,d,c,.03,Hs);for(const g of[-1,1])for(const p of[-1,1])f(g*(o/2+l/2),p*(c/2+l/2),h/2+.03,l*1.5,l*1.5,.06,Hs);const m=new Tn().at(0,c/2+l*.5,h+.08).bow(0,0,0,.44);for(const g of[-1,1])m.holly(g*.5,.02,0,.3).holly(g*(o/2+l*.5),.02,.02,.26);m.build(this.group);const x=new ne(new be(.7,.26),new Dn({map:a1(e.no),transparent:!0}));x.position.set(0,-c/2-l-.22,.02),this.group.add(x),this.group.position.copy(t.pos),this.group.lookAt(t.pos.clone().add(t.normal))}update(t,e){const n=e.distanceTo(this.slot.pos);return this.near=Ae.clamp(1-(n-1.6)/2.6,0,1),this.material.uniforms.uTime.value=t,this.material.uniforms.uNear.value=this.near,n}redrawCard(){!this.card||!this.cardTexture||(r1(this.card,this.painting.no,this.painting.title??"（むだい）"),this.cardTexture.needsUpdate=!0)}reveal(){this.revealed||(this.revealed=!0,this.material.uniforms.map.value=this.texture)}burst(t,e,n=.05,s){const r=this.material.uniforms;r.uCenter.value.set(t,e),r.uAmp.value=n,r.uT0.value=s}}const Jr=1024,Qr='"M PLUS Rounded 1c", sans-serif';function r1(i,t,e){const n=i.getContext("2d"),s=i.width,r=i.height;n.fillStyle="#fff8e8",n.fillRect(0,0,s,r);const a=["#ffdbe0","#d8f0de","#dceaff","#ffeebf"];let o=0;n.lineCap="round";for(let y=40;y<r;y+=92)for(let L=Math.round(y/92)%2*46+40;L<s;L+=92){n.strokeStyle=a[o++%a.length],n.lineWidth=5,n.beginPath();for(let V=0;V<6;V++){const z=V*Math.PI/3+.26,G=Math.cos(z),W=Math.sin(z);n.moveTo(L,y),n.lineTo(L+G*21,y+W*21),n.moveTo(L+G*13-W*7,y+W*13+G*7),n.lineTo(L+G*13,y+W*13),n.lineTo(L+G*13+W*7,y+W*13-G*7)}n.stroke()}n.strokeStyle="#d9303c",n.lineWidth=14,er(n,20,20,s-40,r-40,34),n.stroke(),n.strokeStyle="#ffd98a",n.lineWidth=5,er(n,36,36,s-72,r-72,24),n.stroke(),n.textAlign="center",n.textBaseline="middle";const c=`さくひん No.${t}`,l=Math.round(Math.min(46,r*.085));n.font=`800 ${l}px ${Qr}`;const h=n.measureText(c).width+l*1.6,u=36+l*1.5;n.fillStyle="#1f7a48",er(n,s/2-h/2,u-l*.85,h,l*1.7,l*.85),n.fill(),n.fillStyle="#fff6dc",n.fillText(c,s/2,u+2);const f=Math.round(Math.min(40,r*.075)),d=r-36-f*1.4;n.font=`800 ${f}px ${Qr}`,n.fillStyle="#d9303c",n.fillText("？　どんな え かな　？",s/2,d);const m=u+l*1.1,x=d-f*.9,g=s-150,p=Array.from(e),M=Kx(p,o1(e));let _=null,v=null;for(let y=100;y>=30;y-=4){n.font=`800 ${y}px ${Qr}`;const L=Qx(p,M,g,Math.min(3,Math.floor((x-m)/(y*1.28))),V=>n.measureText(V).width);if(L){if(_??(_={size:y,lay:L}),y<_.size*.6)break;if(L.worst>=2){v={size:y,lay:L};break}}}const C=v??_??{size:30,lay:{lines:[e]}},E=C.size,T=C.lay.lines;n.font=`800 ${E}px ${Qr}`;const R=E*1.28,w=(m+x)/2-(T.length-1)*R/2;n.lineJoin="round",T.forEach((y,L)=>{const V=w+L*R;n.strokeStyle="#ffffff",n.lineWidth=E*.22,n.strokeText(y,s/2,V),n.fillStyle="#5a3a1c",n.fillText(y,s/2,V)})}function o1(i){const t=Intl.Segmenter;if(t)try{const e=new Set;let n=0;for(const{segment:s}of new t("ja",{granularity:"word"}).segment(i))e.add(n),n+=Array.from(s).length;return e}catch{return}}function a1(i){const t=document.createElement("canvas");t.width=280,t.height=104;const e=t.getContext("2d");e.fillStyle="#9a7230",er(e,0,0,280,104,18),e.fill(),e.fillStyle="#e8c56a",er(e,8,8,264,88,14),e.fill(),e.fillStyle="#5a3a10",e.font='800 54px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(`No.${i}`,140,54);const n=new di(t);return n.colorSpace=Te,n}function c1(i){const t=document.createElement("canvas");t.width=640,t.height=480;const e=t.getContext("2d");e.fillStyle="#ece2cc",e.fillRect(0,0,640,480),e.strokeStyle="rgba(200,184,150,0.5)",e.lineWidth=1;for(let s=0;s<640;s+=6)e.beginPath(),e.moveTo(s,0),e.lineTo(s,480),e.stroke();for(let s=0;s<480;s+=6)e.beginPath(),e.moveTo(0,s),e.lineTo(640,s),e.stroke();e.fillStyle="#a08a6a",e.textAlign="center",e.textBaseline="middle",e.font='800 72px "M PLUS Rounded 1c", sans-serif',e.fillText(`No.${i}`,320,200),e.font='700 48px "M PLUS Rounded 1c", sans-serif',e.fillText("じゅんびちゅう",320,290);const n=new di(t);return n.colorSpace=Te,n}function er(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}const yh=(i,t,e,n)=>t+n>i.minX&&t-n<i.maxX&&e+n>i.minZ&&e-n<i.maxZ;function l1(i,t,e,n,s,r,a){return i.some(o=>r>=o.minY&&!(o.low&&r>o.maxY)&&yh(o,n,s,a)&&!yh(o,t,e,a))}const h1={front:0,back:1,side:2},oi=1/2e3,u1=.4;class Sh{constructor(t,e){it(this,"sprite");it(this,"tex");it(this,"view","front");it(this,"frame",0);it(this,"flip",!1);it(this,"size",new at);it(this,"near",{value:0});this.tex=t.clone(),this.tex.needsUpdate=!0,this.tex.repeat.set(1/3-2*oi,1/3-2*oi),this.tex.offset.set(oi,2/3+oi);const n=new Di({map:this.tex,transparent:!0,alphaTest:.3});n.onBeforeCompile=a=>{a.uniforms.uNear=this.near,a.vertexShader=`uniform float uNear;
`+a.vertexShader.replace("#include <logdepthbuf_vertex>",`
	float ahead = max( 0.0, rotatedPosition.y * viewMatrix[ 1 ].z + ${u1.toFixed(2)} - uNear );
	vec4 upright = projectionMatrix * vec4( 0.0, 0.0, min( mvPosition.z + ahead, - 0.2 ), 1.0 );
	gl_Position.z = upright.z / upright.w * gl_Position.w;
	#include <logdepthbuf_vertex>`)},this.sprite=new vs(n);const s=t.image,r=s&&s.width&&s.height?s.width/s.height:.75;this.size.set(e*r,e),this.sprite.scale.set(this.size.x,this.size.y,1),this.sprite.center.set(.5,0)}nearer(t,e){const n=this.sprite.position.distanceTo(t),s=Math.min(.5,e/n);this.near.value=s*n,this.sprite.position.lerp(t,s),this.sprite.scale.set(this.size.x*(1-s),this.size.y*(1-s),1)}setFrame(t,e,n){t===this.view&&e===this.frame&&n===this.flip||(this.view=t,this.frame=e,this.flip=n,this.tex.repeat.x=(1/3-2*oi)*(n?-1:1),this.tex.offset.set(n?(e+1)/3-oi:e/3+oi,1-(h1[t]+1)/3+oi))}static viewFor(t,e){return qx(t.x,t.z,e.x,e.z)}}const ku=20,f1=.5;class Gu{constructor(t,e,n,s,r,a=.42){it(this,"pixel");it(this,"shadow");it(this,"pos",new P);it(this,"facing",new P(0,0,-1));it(this,"vy",0);it(this,"grounded",!0);it(this,"walkT",0);it(this,"moving",!1);it(this,"radius");this.blockers=s,this.heightAt=r,this.radius=a,this.pixel=new Sh(e,n),t.add(this.pixel.sprite),this.shadow=new ne(new be(1.4,1.4),new Dn({map:d1(),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,t.add(this.shadow)}place(t,e){this.pos.set(t,this.heightAt(t,e),e),this.vy=0,this.grounded=!0}step(t,e,n){const s=Math.hypot(t,e);if(this.moving=s>1e-4,!this.moving)return this.walkT=0,!1;const r=this.pos.x,a=this.pos.z;return this.tryMove(t,0),this.tryMove(0,e),this.facing.set(t/s,0,e/s),this.walkT+=n*9*Math.min(1,s/(n*4.6)),Math.hypot(this.pos.x-r,this.pos.z-a)>1e-4}jump(t){return this.grounded?(this.vy=t,this.grounded=!1,!0):!1}physics(t){const e=this.heightAt(this.pos.x,this.pos.z,this.pos.y);!this.grounded||this.pos.y>e+.01?(this.vy-=ku*t,this.pos.y+=this.vy*t,this.pos.y<=e?(this.pos.y=e,this.vy=0,this.grounded=!0):this.grounded=!1):this.pos.y=e}tryMove(t,e){const n=this.radius,s=Ae.clamp(this.pos.x+t,-13+n,Qt.halfW-n),r=Ae.clamp(this.pos.z+e,Qt.zBack+n,Qt.zFront-n),a=this.heightAt(s,r,this.pos.y);a>this.pos.y+Rx||l1(this.blockers,this.pos.x,this.pos.z,s,r,this.pos.y+.6,n)||(this.pos.x=s,this.pos.z=r,this.grounded&&(a>=this.pos.y-f1?this.pos.y=a:this.grounded=!1))}render(t){const{view:e,flip:n}=Sh.viewFor(this.facing,t);let s=0;this.grounded?this.moving&&(s=[1,0,2,0][Math.floor(this.walkT)%4]):s=1,this.pixel.setFrame(e,s,n);const r=this.moving&&this.grounded?Math.abs(Math.sin(this.walkT*Math.PI))*.04:0;this.pixel.sprite.position.set(this.pos.x,this.pos.y+r,this.pos.z);const a=this.heightAt(this.pos.x,this.pos.z,this.pos.y);this.shadow.position.set(this.pos.x,a+.02,this.pos.z);const o=Ae.clamp(1-(this.pos.y-a)/3,.3,1);this.shadow.scale.setScalar(o)}}let to=null;function d1(){if(to)return to;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,8,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0.45)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),to=new di(i),to}const p1=4.6,bh=7.2;class m1 extends Gu{constructor(e,n,s,r){var o;const a=(((o=n.image)==null?void 0:o.height)??99)/3;super(e,n,1.8*a/33,s,r);it(this,"stepT",0);this.place(0,10.9)}hop(){this.jump(bh)&&re.play("jump")}update(e,n){const s=Math.hypot(n.mx,n.mz);if(s>.05){const r=Math.min(1,s)*p1*e;this.step(n.mx/s*r,n.mz/s*r,e),this.stepT+=e,this.grounded&&this.stepT>.3&&(this.stepT=0,re.play("step"))}else this.step(0,0,e);n.jump&&this.jump(bh)&&re.play("jump"),this.physics(e)}}const g1=[400,1200,3e3];async function Hu(i,t=g1){for(const e of t)try{return await i()}catch{await new Promise(n=>setTimeout(n,e))}return i()}class _1 extends Gu{constructor(e,n,s,r,a){super(e,n,s.cellHeight,r,a,.38);it(this,"state","wait");it(this,"timer",1+Math.random()*2);it(this,"target",new at);it(this,"stuckT",0);it(this,"lastX",0);it(this,"lastZ",0);it(this,"cheerHops",0);it(this,"cheerMega",!1);it(this,"cheerFace",new P);it(this,"onMegaLand");this.spec=s,this.place(s.start[0],s.start[1]),this.facing.set(0,0,1)}inZone(e,n,s){return!!s&&s.some(r=>e>=r.x[0]&&e<=r.x[1]&&n>=r.z[0]&&n<=r.z[1])}pickTarget(){for(let e=0;e<20;e++){const n=this.spec.zones[Math.floor(Math.random()*this.spec.zones.length)],s=Ae.lerp(n.x[0],n.x[1],Math.random()),r=Ae.lerp(n.z[0],n.z[1],Math.random());if(!this.inZone(s,r,this.spec.avoid)&&!(Math.abs(this.heightAt(s,r,this.pos.y)-this.pos.y)>.3)){this.target.set(s,r);return}}this.target.set(this.pos.x,this.pos.z)}get cheering(){return this.state==="cheer"}get headY(){return this.pos.y+this.spec.cellHeight*.92}cheer(e,n=!1,s){if(this.state==="cheer")return!1;const r=e.x-this.pos.x,a=e.z-this.pos.z,o=Math.hypot(r,a);o>.01&&this.facing.set(r/o,0,a/o),this.cheerFace.copy(this.facing),this.state="cheer",this.cheerMega=n,this.cheerHops=n?3:1,this.onMegaLand=s;const c=Math.max(2.5,Qt.ceil-this.pos.y-this.spec.cellHeight-.4);return this.vy=n?Math.sqrt(2*ku*c):6.4,this.grounded=!1,!0}updateCheer(e){var n;if(this.step(0,0,e),this.cheerMega){const s=e*15,{x:r,z:a}=this.facing;this.facing.set(r*Math.cos(s)-a*Math.sin(s),0,r*Math.sin(s)+a*Math.cos(s))}this.physics(e),this.grounded&&(this.facing.copy(this.cheerFace),this.cheerMega&&(this.cheerMega=!1,(n=this.onMegaLand)==null||n.call(this)),this.cheerHops>0?(this.cheerHops-=1,this.vy=5.2,this.grounded=!1):(this.state="wait",this.timer=1.2))}update(e,n){if(this.state==="cheer"){this.updateCheer(e);return}if(this.state==="wait"){this.timer-=e,this.step(0,0,e);const s=n.x-this.pos.x,r=n.z-this.pos.z,a=Math.hypot(s,r);a<3&&a>.01&&this.facing.set(s/a,0,r/a),this.timer<=0&&(this.pickTarget(),this.state="walk",this.stuckT=0,this.lastX=this.pos.x,this.lastZ=this.pos.z)}else{const s=this.target.x-this.pos.x,r=this.target.y-this.pos.z,a=Math.hypot(s,r);if(a<.25)this.state="wait",this.timer=1+Math.random()*3,this.step(0,0,e);else{const o=Math.min(a,this.spec.speed*e);this.step(s/a*o,r/a*o,e),this.stuckT+=e,this.stuckT>.6&&(Math.hypot(this.pos.x-this.lastX,this.pos.z-this.lastZ)<.15&&(this.state="wait",this.timer=.4),this.stuckT=0,this.lastX=this.pos.x,this.lastZ=this.pos.z)}}this.physics(e)}}function Xe(i,t,e,n=!1){return i.blockers.push({minX:t.x[0],maxX:t.x[1],minZ:t.z[0],maxZ:t.z[1],minY:-1,maxY:e,low:n}),t}const Ie=(i,t,e,n)=>({x:[i-e/2,i+e/2],z:[t-n/2,t+n/2]});function x1(i,t,e){return Math.hypot(Math.max(i.x[0]-t,0,t-i.x[1]),Math.max(i.z[0]-e,0,e-i.z[1]))}const v1=new Dn;function Vu(i,t,e,n,s){const r=new ne(t,v1);return r.position.set(e,n,s),r.visible=!1,i.scene.add(r),r.updateMatrixWorld(),r}function pi(i,t,e,n,s,r,a){return Vu(i,new tn(t,e,n),s,r+e/2,a)}function Gc(i,t,e,n,s){const r=[t[0][1],t[t.length-1][1]],a=[[0,r[0]],...t,[0,r[1]]].map(([o,c])=>new at(o,c));return Vu(i,new Ic(a,24),e,n,s)}const M1={x:-5.7,z:9.7,ry:.75};function y1(i){const{x:t,z:e,ry:n}=M1,s=i.hall.at(t,0,e,n),r=1.05,a=.85,o=1.25,c=2.25,l=[11035694,13206854];s.cyl(1.75,1.85,.08,[14280440,wn],0,0,0,36);const h=new Ro;h.moveTo(-r,0),h.lineTo(r,0),h.lineTo(r,o),h.lineTo(0,c),h.lineTo(-r,o),h.closePath(),s.add(new pr(h,{depth:a*2,bevelEnabled:!1}).translate(0,0,-a),l,0,.06,0);const u=Math.atan2(c-o,r),f=Math.hypot(c-o,r)+.3;for(const _ of[-1,1]){const v=_*((r+.2)/2),C=(c+o-.15)/2+.1;s.box(f,.1,a*2+.44,8013092,v,C,0,{rz:-_*u}),s.box(f,.08,a*2+.36,Ft,v+_*.03,C+.085,0,{rz:-_*u});for(let E=0;E<4;E++)for(let T=0;T<4;T++){const R=(E-1.5)*.32;s.ball(.09,vo[(E+T*2)%5],v+Math.cos(u)*R+_*Math.sin(u)*.17*.6,C-_*Math.sin(u)*R+.15,(T-1.5)*.48,{s:[1,.8,1]},8)}}s.candy([[0,c+.2,-a-.24],[0,c+.2,0],[0,c+.2,a+.24]],.085,12);for(const _ of[-1,1])for(let v=0;v<7;v++){const C=(v+.4)/7;s.ball(.1,Ft,_*(r+.16)*C,c+.06-(c-o+.15)*C,a+.21,{s:[1,1+v%3*.35,.5]},8)}s.box(.52,.8,.06,6238744,0,.5,a+.02).cyl(.26,.26,.06,6238744,0,.9,a-.01,20,{rx:Math.PI/2}).ball(.05,$t,.17,.5,a+.07),s.ring(.16,.05,Nn,0,.92,a+.07,{},16).bow(0,.77,a+.1,.14);const d=(_,v,C,E,T)=>{const R=T?{ry:Math.PI/2}:{};s.box(E,E,.05,16768890,_,v,C,R).box(E+.1,.05,.07,Ft,_,v+E/2,C,R).box(E+.1,.05,.07,Ft,_,v-E/2,C,R);for(const w of[-1,0,1])s.box(.05,E,.07,Ft,_+(T?0:w*E/2),v,C+(T?w*E/2:0),R);s.box(E,.04,.07,Ft,_,v,C,R)};for(const _ of[-1,1]){d(_*.65,.82,a+.01,.34,0),d(_*r,.82,.05,.46,1),s.cane(_*.92,.06,a+.28,1.15,_,.05);for(let v=0;v<4;v++)s.ball(.085,vo[(v+(_>0?2:0))%5],_*.36,.14+v*.22,a+.06,{},8)}s.cyl(.17,.17,.05,16768890,0,1.52,a-.01,18,{rx:Math.PI/2}).ring(.18,.04,Ft,0,1.52,a+.05,{},20),s.box(.3,.7,.3,11883310,.55,2.15,-.35).box(.38,.12,.38,Ft,.55,2.52,-.35),s.fir(-1.35,.06,.6,.95).fir(1.42,.06,-.3,1.15);for(let _=0;_<3;_++)s.cyl(.15,.15,.04,14262364,_%2?.06:-.06,.07,a+.3+_*.27,14);Eh(s,.6,.08,a+.72,.62),Eh(s,-.62,.08,a+.68,.5);const m=Math.cos(n),x=Math.sin(n),g=(_,v,C,E,T)=>i.glows.add(t+_*m+C*x,v,e-_*x+C*m,E,T);for(const _ of[-1,1])for(let v=0;v<7;v++)g(_*(r+.24)*((v+.5)/7),c+.2-(c-o+.15)*((v+.5)/7),a+.26,We[(v+(_>0?1:4))%6],.17);const p=Xe(i,Ie(t,e,3,3),2.6);let M=0;i.tick.push((_,v)=>{M<=0||(M-=v,Math.floor(M*6)!==Math.floor((M+v)*6)&&i.burst(t+.55*m-.35*x,2.7,e-.55*x-.35*m,7))}),i.things.push({id:"house",object:pi(i,2.4,2.7,2.4,t,0,e),box:p,floor:0,bubble:[t,2.75,e],touch:()=>(M=1.6,re.bells([784,988,1175,988,1319],.12),{text:"🍪 あま〜い におい… おかしの いえだよ！",seconds:2.8})})}function Eh(i,t,e,n,s){const a=s/1;i.ball(.2*a,12088122,t,e+.78*a,n,{s:[1,1,.34]},12).ball(.2*a,12088122,t,e+.44*a,n,{s:[.92,1.2,.34]},12);for(const o of[-1,1])i.ball(.1*a,12088122,t+o*.24*a,e+.52*a,n,{rz:o*.5,s:[1.7,.8,.5]},9).ball(.11*a,12088122,t+o*.11*a,e+.13*a,n,{rz:o*-.2,s:[.8,1.5,.5]},9),i.ball(.026*a,3809557,t+o*.07*a,e+.81*a,n+.07*a,{},6).box(.1*a,.025*a,.02*a,Ft,t+o*.31*a,e+.55*a,n+.05*a,{rz:o*.5+1.57});i.box(.13*a,.02*a,.02*a,Ft,t,e+.7*a,n+.07*a).ball(.03*a,Vt,t,e+.53*a,n+.08*a,{},6).ball(.03*a,Nn,t,e+.42*a,n+.08*a,{},6)}const S1={x:5.4,z:9.7},bi=.75;function b1(i){const{x:t,z:e}=S1,n=i.hall.at(t,0,e);n.cyl(1.4,1.52,bi,[en,Vt],0,0,0,36).cyl(1.42,1.42,.03,Ft,0,bi-.01,0,36).ring(1.5,.045,$t,0,.06,0,{rx:Math.PI/2},40);for(let x=0;x<12;x++){const g=x/12*Math.PI*2;n.ball(.16,Ft,Math.cos(g)*1.42,bi-.06,Math.sin(g)*1.42,{s:[1,.8,1]},8)}n.gift(-1.72,.9,.52,.44,Nn,$t,.3).gift(1.75,.7,.44,.56,4161494,Ft,-.4).gift(1.6,-1.05,.56,.4,$t,Vt,.5);const s=new gn;s.position.set(t,bi,e),i.scene.add(s);const r=[],a=[[1.05,.55],[.75,.5],[.46,.42]];let o=0;const c=a.map(([x,g],p)=>{const M=new gn;M.position.y=o,s.add(M),o+=g;const _=new Tn;_.cyl(x,x,g,16774884,0,0,0,36).cyl(x+.01,x+.01,.09,15222620,0,g*.44,0,36).cyl(x+.012,x+.012,.03,15978388,0,g*.38,0,36);const v=Math.round(x*16);for(let C=0;C<v;C++){const E=C/v*Math.PI*2;_.ball(.085,Ft,Math.cos(E)*(x+.01),.05,Math.sin(E)*(x+.01),{},8),C%2?_.ball(.092,[13113900,15745102],Math.cos(E)*(x-.11),g+.09,Math.sin(E)*(x-.11),{s:[1,1.2,1]},10).ball(.06,4169549,Math.cos(E)*(x-.11),g+.195,Math.sin(E)*(x-.11),{s:[1,.3,1]},6):_.ball(.09,Ft,Math.cos(E)*(x-.1),g+.04,Math.sin(E)*(x-.1),{},8)}if(p===0){const C=Math.atan2(2.4,-4.2),E=Math.cos(C)*(x-.2),T=Math.sin(C)*(x-.2);_.box(.5,.24,.05,5910298,E,g+.2,T,{ry:Math.PI/2-C,rx:-.2}).box(.4,.03,.06,16771496,E,g+.23,T,{ry:Math.PI/2-C,rx:-.2}).box(.3,.03,.06,16771496,E,g+.16,T,{ry:Math.PI/2-C,rx:-.2})}if(p===2){_.cyl(.03,.15,.28,Vt,0,g,0,14).cyl(.155,.16,.05,Ft,0,g,0,14).ball(.1,16767421,0,g+.32,0,{},12).ball(.085,Ft,0,g+.27,.05,{s:[1.1,.9,.8]},10),_.cyl(.105,.11,.045,Ft,0,g+.36,0,12).cyl(.01,.1,.18,Vt,.01,g+.4,0,12,{rz:-.2}).ball(.04,Ft,.05,g+.58,0,{},8);for(const C of[-1,1])_.ball(.014,3352634,C*.04,g+.335,.093,{},6);for(let C=0;C<5;C++){const E=C/5*Math.PI*2+.3;_.cyl(.03,.03,.32,[Vt,Nn,$t,4163292,15891110][C],Math.cos(E)*.32,g,Math.sin(E)*.32,8);const T=new ne(new zi(.052,10,8),wx);T.position.set(Math.cos(E)*.32,g+.4,Math.sin(E)*.32),M.add(T),r.push(T)}}return _.build(M),M}),l=bi+o+.5;let h=-1,u=-1;const f=()=>{s.position.y=bi,s.rotation.set(0,0,0),s.scale.set(1,1,1);for(const x of c)x.position.x=0,x.rotation.z=0},d=x=>{h+=x;const g=ga.seconds;if(h>=g+.4){h=-1,f();return}const p=Math.max(0,h-ga.lead)*ga.bpm/60/2,M=Math.floor(p/2),_=Math.min(1,h/.3,Math.max(0,(g+.4-h)/.6)),v=1+.11*Math.sin(p*Math.PI*2)*_;s.scale.set(1/Math.sqrt(v),v,1/Math.sqrt(v)),s.position.y=bi+Math.abs(Math.sin(p*Math.PI))*.3*_,s.rotation.z=Math.sin(p*Math.PI)*.15*_,s.rotation.x=Math.sin(p*Math.PI*.5)*.07*_,s.rotation.y=M%4===3?(p/2-M)*Math.PI*2:0,c.forEach((C,E)=>{C.position.x=Math.sin(p*Math.PI-E*.8)*.07*E*_,C.rotation.z=Math.sin(p*Math.PI-E*.8)*.09*E*_}),M!==u&&(u=M,i.burst(t,l,e,M%4===0?60:22))};i.tick.push((x,g)=>{const p=h>=0?2.2:1.5;r.forEach((M,_)=>M.scale.set(1,qe?p:p*(1+Math.sin(x*11+_*2.1)*.18),1)),h>=0&&d(g)});const m=Xe(i,Ie(t,e,3.6,3.2),3);return i.things.push({id:"cake",object:Gc(i,[[1.55,0],[1.55,.8],[1.2,1.35],[.9,1.85],[.6,2.3],[.42,2.85]],t,0,e),box:m,floor:0,bubble:[t,3,e],touch:()=>h>=0?null:(h=0,u=-1,re.playCakeTune(),{text:"♪ ジングルベル♪ いっしょに おどろう！ ♪",seconds:4.5})}),{dancing:()=>h>=0}}const E1={x:-6.2,z:-5.15};function w1(i){const{x:t,z:e}=E1,n=.78,s=3,r=1.25,a=i.hall.at(t,0,e);a.box(s,n-.08,r,[hr,Nn],0,(n-.08)/2,0).box(s+.1,.1,r+.1,Ft,0,n-.04,0);for(let f=0;f<9;f++)a.ball(.13,Ft,-s/2+.15+f*((s-.3)/8),n-.1,r/2+.02,{s:[1.2,1+f%3*.3,.6]},8);for(const[f,d]of[[-1,Vt],[0,$t],[1,Vt]])a.bow(f,.4,r/2+.05,.26,d,d===Vt?en:Le);a.ball(.9,wn,-.9,n-.06,-.3,{s:[1,.26,.6]},18).ball(.8,wn,.95,n-.08,-.35,{s:[1,.34,.5]},18);const o=(f,d,m,x,g,p,M)=>{const _=i.hall.at(t+f,n+d,e+m,M,x);_.box(.4,.3,.32,g,0,.15,0).add(new Un(.001,.36,.26,4).rotateY(Math.PI/4).scale(1,1,.86),p,0,.43,0).add(new Un(.001,.31,.2,4).rotateY(Math.PI/4).scale(1,1,.86),Ft,0,.49,0),_.box(.09,.15,.02,hn,0,.08,.16).box(.05,.16,.05,11883310,.12,.5,-.04);for(const v of[-1,1])_.box(.08,.08,.02,16769146,v*.13,.18,.16);_.box(.02,.08,.08,16769146,.2,.18,0).box(.02,.08,.08,16769146,-.2,.18,0),i.glows.add(t+f+Math.sin(M)*.2*x,n+d+.18*x,e+m+Math.cos(M)*.2*x,16757575,.24,.2)};o(-1.2,.06,-.24,.86,14248538,8010288,.3),o(-.72,.13,-.34,.95,15784360,4160085,.05),o(-1.02,0,.3,.8,8366296,3952512,.35),o(.72,.15,-.36,1,15906720,9060408,-.1),o(1.2,.09,-.22,.9,11063456,4877114,-.35),o(1.1,0,.32,.8,15983536,11028538,-.4),i.hall.at(t,n,e-.3).box(.3,.62,.3,15326664,0,.31,0).box(.36,.05,.36,Ft,0,.64,0).add(new Un(.001,.25,.42,4).rotateY(Math.PI/4),4160085,0,.87,0).cyl(.1,.1,.02,Ft,0,.47,.15,16,{rx:Math.PI/2}).box(.012,.08,.012,3352634,0,.5,.175).box(.06,.012,.012,3352634,.02,.47,.175).star(0,1.16,0,.09,16767326,.03).box(.12,.17,.02,hn,0,.09,.15),i.glows.add(t,n+1.16,e-.3,16765527,.34),a.at(t,n,e).cyl(.42,.42,.02,11130610,0,.012,.27,28,{s:[1.15,1,.68]}).ring(.42,.04,Ft,0,.02,.27,{rx:Math.PI/2,s:[1.15,.68,1]},28);for(const[f,d,m]of[[-1.38,.1,.36],[-.5,.12,.3],[.46,-.1,.34],[1.4,.08,.36],[-.36,-.5,.42],[.34,-.52,.4],[.64,.42,.28],[-.62,.46,.26]])a.fir(f,0,d,m);a.snowman(.78,0,.12,.24,Vt);for(const f of[-1,1])a.cyl(.012,.016,.34,3358778,f*.56,0,.3,6).ball(.035,16771488,f*.56,.36,.3,{},8),i.glows.add(t+f*.56,n+.36,e+.3,16762976,.26,.2);const l=[Vt,4163292].map(f=>{const d=new gn;return new Tn().cyl(.015,.045,.1,f,0,.03,0,10).ball(.032,16767421,0,.155,0,{},8).ball(.034,f,0,.175,0,{s:[1,.6,1]},8).ball(.014,Ft,0,.205,0,{},6).build(d),i.scene.add(d),d}),h=Xe(i,Ie(t,e,s+.1,r+.1),1.7);let u=0;i.tick.push((f,d)=>{u=Math.max(0,u-d*.5);const m=qe?.6:f*.9;l.forEach((x,g)=>{const p=m+g*Math.PI+u*3;x.position.set(t+Math.cos(p)*.3,n+.022,e+.27+Math.sin(p)*.15),x.rotation.z=qe?0:Math.cos(p)*.18,x.rotation.y=u*12})}),i.things.push({id:"village",object:pi(i,s,1.9,r,t,0,e),box:h,floor:0,bubble:[t,2.05,e],touch:()=>(u=1,i.burst(t,n+.5,e,26),re.bells([1047,1175,1319,1568,1319,1568,2093],.1),{text:"⛸️ ちいさな まちにも クリスマスが きたよ",seconds:2.8})})}const T1={x:6.2,z:-5.15};function A1(i){const{x:t,z:e}=T1,n=.8,s=i.hall.at(t,0,e);s.box(3,.08,1.25,xo,0,n-.05,0);for(const u of[-1,1])for(const f of[-1,1])s.cyl(.07,.05,n-.08,hn,u*1.35,0,f*.5,10);s.box(3.08,.34,1.32,[en,Vt],0,n-.16,0).box(3.1,.03,1.34,Vt,0,n+.005,0).box(.62,.36,1.36,Ft,0,n-.15,0).box(3.12,.03,1.36,$t,0,n-.31,0),s.at(t,n+.02,e),s.cyl(.42,.34,.04,Ft,0,.01,.05,26,{s:[1.2,1,.85]}).ball(.27,[10112796,14256700],0,.24,.05,{s:[1.25,.82,.95]},18);for(const u of[-1,1]){s.ball(.12,[10112796,14256700],u*.22,.2,.24,{rz:u*.5,s:[1,.8,1.2]},10).cyl(.028,.035,.18,15320986,u*.24,.17,.34,8,{rx:1.2}).cyl(.06,.05,.07,Ft,u*.24,.225,.5,10,{rx:1.2});for(let f=0;f<4;f++)s.ball(.06,[4169549,7323482][f%2],u*(.34+f%2*.06),.06,-.22+f*.15,{s:[1,.6,1]},7);s.ball(.05,15018042,u*.42,.07,.1,{},8)}s.cyl(.24,.17,.14,Vt,-.86,.01,.16,20).ring(.24,.02,$t,-.86,.15,.16,{rx:Math.PI/2},20);const r=Ni(66);for(let u=0;u<24;u++)s.box(.035,.25+r()*.08,.035,[14853676,16767326],-.86+(r()-.5)*.3,.23,.16+(r()-.5)*.3,{rx:(r()-.5)*.9,rz:(r()-.5)*.9});s.cyl(.3,.3,.03,xo,.86,.01,.2,24).cyl(.27,.27,.03,14721104,.86,.035,.2,24).cyl(.23,.23,.035,16238666,.86,.037,.2,24);for(let u=0;u<7;u++)s.cyl(.04,.04,.012,u%2?14172975:4169549,.86+Math.cos(u*.9)*(u?.14:0),.07,.2+Math.sin(u*.9)*(u?.14:0),10);s.box(.6,.02,.26,Ft,.72,.01,-.34).cyl(.1,.1,.48,7027232,.96,.12,-.34,14,{rz:Math.PI/2}).cyl(.085,.085,.01,15781784,.475,.12,-.34,14,{rz:Math.PI/2}).cyl(.045,.045,.012,7027232,.472,.12,-.34,12,{rz:Math.PI/2}).holly(.74,.24,-.34,.12);for(let u=0;u<6;u++)s.ball(.04,Ft,.54+u*.075,.215,-.34+(u%2?.03:-.03),{s:[1.3,.5,1.2]},6);s.cyl(.075,.075,.26,2059074,-.4,.01,-.34,14).cyl(.028,.07,.14,2059074,-.4,.27,-.34,12).cyl(.036,.036,.09,$t,-.4,.4,-.34,10).cyl(.078,.078,.12,16773839,-.4,.08,-.34,14);for(const[u,f]of[[-.62,-.36],[-.18,-.4],[-.52,.42],[.46,.44]])s.cyl(.045,.05,.012,15134975,u,.01,f,12).cyl(.01,.01,.09,15134975,u,.02,f,6).cyl(.05,.025,.14,[16767370,16773312],u,.11,f,12);const a=-.98,o=-.36;s.ring(.2,.055,hr,a,.07,o,{rx:Math.PI/2},22);for(let u=0;u<4;u++){const f=u*1.5708+.785;s.candle(a+Math.cos(f)*.2,.08,o+Math.sin(f)*.2,.034,.24,u?Vt:Ft).ball(.035,Vt,a+Math.cos(f+.6)*.21,.13,o+Math.sin(f+.6)*.21,{},6),i.glows.add(t+a+Math.cos(f)*.2,n+.42,e+o+Math.sin(f)*.2,16757575,.26)}const c=Xe(i,Ie(t,e,3.1,1.35),1.3),l=["🍗 クリスマスの ごちそう！ ポテトも 山もりだよ","🥂 シャンメリーで かんぱ〜い！","🍕 どれから たべようかな？"];let h=0;i.things.push({id:"dinner",object:pi(i,3,1.45,1.3,t,0,e),box:c,floor:0,bubble:[t,1.65,e],touch:()=>{const u=l[h%l.length];return h%l.length===1?(re.play("pop"),i.burst(t-.4,n+.55,e-.34,34)):re.play("cheer"),h+=1,{text:u,seconds:2.8}}})}const C1={x:5,z:13.9};function R1(i){const{x:t,z:e}=C1,n=i.hall.at(t,0,e,Math.PI-.35);n.cyl(.34,.4,.08,wn,0,0,0,20).cyl(.07,.08,.72,Ft,0,.05,0,12),n.box(.56,.42,.62,Vt,0,.98,0).cyl(.28,.28,.62,Vt,0,1.19,-.31,22,{rx:Math.PI/2}),n.cyl(.295,.295,.05,$t,0,1.19,.28,22,{rx:Math.PI/2}).box(.6,.44,.05,$t,0,.98,.305).box(.52,.4,.06,en,0,.98,.31).cyl(.255,.255,.06,en,0,1.19,.285,22,{rx:Math.PI/2}),n.box(.34,.05,.03,3350570,0,1.2,.35).box(.3,.2,.012,Ft,.02,1.27,.37,{rx:-.12}).add(new Un(.03,.03,.014,10).rotateX(Math.PI/2),Vt,.02,1.27,.385),n.ball(.3,wn,0,1.42,0,{s:[.9,.26,1.05]},16).box(.03,.34,.03,$t,.31,1.2,.05).box(.02,.13,.2,Nn,.31,1.33,.15),n.holly(0,.92,.36,.2);const s=Xe(i,Ie(t,e,.8,.8),1.7),r=["ことしも げんきに あそべました！","せかいじゅうに えがおが とどきますように","ポテトの Lサイズを おねがいします","トナカイさんにも おやすみを あげてね","また らいねんも びじゅつかんに きてください"];let a=0;i.things.push({id:"mailbox",object:pi(i,.9,1.6,.9,t,0,e),box:s,floor:0,bubble:[t,1.75,e],touch:()=>{const o=`✉️ サンタさんへ 「${r[a++%r.length]}」`;return re.bells([988,1319],.12),{text:o,seconds:3.4}}})}const P1=[{x:-2.5,z:-5.55},{x:2.5,z:-5.55}];function L1(i){P1.forEach(({x:t,z:e},n)=>{const s=n?3108804:Vt,r=n?2050698:en,a=new gn;a.position.set(t,0,e),i.scene.add(a);const o=new Tn;o.cyl(.42,.46,.14,hr,0,0,0,24).cyl(.43,.43,.03,$t,0,.13,0,24);for(const h of[-1,1]){o.cyl(.115,.115,.36,2827569,h*.14,.14,0,14).cyl(.1,.1,.24,Ft,h*.14,.48,0,14).ball(.13,2827569,h*.14,.17,.06,{s:[.9,.5,1.3]},10),h===(n?-1:1)?o.cyl(.075,.085,.3,s,h*.32,1.02,.02,12,{rz:-h*1.9}).cyl(.06,.07,.34,s,h*.58,1,.04,12,{rz:h*.62}).ball(.075,Ft,h*.36,1.32,.12,{},10):o.cyl(.075,.085,.52,s,h*.33,.62,0,12,{rz:-h*.06}).ball(.08,Ft,h*.36,.58,.02,{},10),o.ball(.14,$t,h*.31,1.14,0,{s:[1.1,.5,1]},12);for(let u=0;u<4;u++)o.ball(.03,$t,h*.09,.8+u*.095,.235,{},7)}o.cyl(.24,.25,.46,[r,s],0,.7,0,20).cyl(.262,.262,.07,Ft,0,.74,0,20).box(.1,.08,.03,$t,0,.775,.26),o.cyl(.19,.19,.34,16768192,0,1.18,0,20).box(.17,.09,.03,Ft,0,1.27,.185).box(.17,.012,.035,3352634,0,1.27,.187);for(const h of[-1,1])o.ball(.03,3352634,h*.075,1.42,.18,{},8).ball(.035,16754352,h*.12,1.35,.165,{s:[1,.7,.5]},8).ball(.06,Ft,h*.055,1.33,.2,{rz:h*-.3,s:[1.2,.45,.5]},8).ball(.08,Ft,h*.17,1.33,.02,{s:[.5,1.5,.9]},8);o.ball(.11,Ft,0,1.18,.15,{s:[1.05,.9,.5]},10).ball(.035,16762016,0,1.375,.21,{},8),o.cyl(.23,.2,.36,2827569,0,1.5,0,20).cyl(.235,.235,.04,$t,0,1.51,0,20).cyl(.24,.24,.03,$t,0,1.84,0,20).star(0,1.69,.225,.08,16767326,.02).ball(.075,n?6273279:16739179,0,1.96,.1,{s:[.7,1.3,.7]},9),o.build(a);const c=Xe(i,Ie(t,e,.75,.75),2);let l=0;i.tick.push((h,u)=>{l=Math.max(0,l-u),a.position.y=Math.abs(Math.sin(l*9))*.24*Math.min(1,l*2),a.rotation.y=Math.sin(l*9)*.3*Math.min(1,l)}),i.things.push({id:`soldier${n}`,object:pi(i,.95,2.1,.9,t,0,e),box:c,floor:0,bubble:[t,2.15,e],touch:()=>(l=1.4,re.play("drum"),{text:n?"🎖️ ツリーの みはり、いじょう なしっ！":"🎖️ メリークリスマスで ありますっ！",seconds:2.4})})})}const ze={x:hs.x,z:hs.z,r:2.7},ya=[[3.4,1.3,2.35],[4.6,2.5,2],[5.65,3.65,1.66],[6.55,4.7,1.32],[7.35,5.65,.98],[8.05,6.5,.62]],wh=["いろとりどりの あかり","きんいろの あかり","ゆきいろの あかり","にじいろの あかり"];function I1(i,t){const{x:e,z:n}=ze,s=new gn;s.position.set(e,0,n),i.scene.add(s);const r=Ni(1225),a=new Tn,o=new Tn,c=new Ou,l=[];ya.forEach(([_,v,C],E)=>{const T=Math.round(C*9),R=v+(_-v)*.46,w=[],y=[],L=(G,...W)=>{for(const[X,D,O]of W)w.push(Math.cos(O)*X,D,Math.sin(O)*X);for(let X=0;X<W.length;X++)y.push(G)};for(let G=0;G<T;G++){const W=(G+E*.5)/T*Math.PI*2,X=Math.PI*2/T,D=W+X/2,O=W+X,j=C*(.97+r()*.07),Q=v-.08-r()*.08,nt=G%2?2457675:1928255;L(nt,[C*.06,_,W],[C*.5,R,O],[C*.5,R,W]),L(nt,[C*.06,_,W],[C*.06,_,O],[C*.5,R,O]);const pt=(lt,Pt,kt,...Ot)=>{for(const[te,tt,ct]of Ot)w.push(Math.cos(ct)*te,tt,Math.sin(ct)*te);y.push(lt,Pt,kt)},wt=G%3?13955040:7128210;pt(nt,3844198,wt,[C*.5,R,W],[C*.84,v+.1,W],[j,Q,D]),pt(nt,wt,nt,[C*.5,R,W],[j,Q,D],[C*.5,R,O]),pt(nt,wt,3844198,[C*.5,R,O],[j,Q,D],[C*.84,v+.1,O]),L(1331247,[C*.84,v+.1,W],[C*.1,v+.42,D],[j,Q,D]),L(1331247,[j,Q,D],[C*.1,v+.42,D],[C*.84,v+.1,O]);const q=Math.cos(D)*j*.96,st=Math.sin(D)*j*.96,Mt=(G*2+E)%5;if(Mt<3){const lt=.115+r()*.05-E*.006;l.push({p:[q,Q-lt*1.25,st],c:[Vt,$t,4163292,15266047,15891110,10118108][(G+E*2)%6],s:lt}),a.at(q,Q-lt*.32,st).cyl(.03,.035,.06,Le,0,0,0,7)}else Mt===3?a.at(q,Q-.36,st,-D+Math.PI/2).cane(0,0,0,.4,G%2?1:-1):E<5&&a.at(q,Q+.05,st,-D+Math.PI/2).bow(0,0,0,.2)}o.at(0,0,0).tris(w,y);const V=[],z=Math.max(6,Math.round(C*6));for(let G=0;G<z*2;G++){const W=G/(z*2)*Math.PI*2,X=G%2?.75:.35;V.push([Math.cos(W)*(C*(.5+.34*X)+.05),R+(v+.1-R)*X+.05,Math.sin(W)*(C*(.5+.34*X)+.05)])}a.at(0,0,0).tube(V,.028,E%2?15751776:16766570,!0,z*8,5);for(const[G,W]of[[.98,10],[.55,8],[.12,6]]){const X=Math.round(C*W);for(let D=0;D<X;D++){const O=(D+(G>.5?.5:0)+r()*.4)/X*Math.PI*2,j=C*(.5+.4*G)+.06;c.add(Math.cos(O)*j,R+(v+.06-R)*G+.06,Math.sin(O)*j,We[(D+E)%We.length],.21,r())}}}),a.at(0,0,0).cyl(.2,.26,1.7,hn,0,.3,0,10),a.cyl(.62,.48,.62,[en,Vt],0,.02,0,24).cyl(.65,.65,.1,$t,0,.56,0,24).cyl(.56,.56,.02,wn,0,.65,0,24);const h=[[Vt,$t],[3119703,16777215],[4161494,16769162],[16105546,Vt],[16777215,3119703],[10118108,16769162],[15891110,16777215]];for(let _=0;_<15;_++){const v=_/15*Math.PI*2+.1,E=_%3===0?.98:1.55+r()*.2,T=.36+r()*.2,[R,w]=h[_%h.length];a.gift(Math.cos(v)*E,Math.sin(v)*E,T,T*(.6+r()*.7),R,w,r()*1.5)}a.star(0,8.28,0,.5,[Le,16769162],.13).cyl(.05,.12,.3,Le,0,7.62,0,8);const u=[fr(s,0,8.28,0,1.9,16767370,.32),fr(s,0,8.28,0,4.6,16762976,0)];o.build(s,Ex),a.build(s),Fu(s,new zi(1,14,10),Nu,l),c.build(s);const f=[],d=[];for(let _=0;_<t;_++){const[,v,C]=ya[_%2],E=Math.PI/2-_/t*Math.PI*2,T=new P(Math.cos(E)*(C+.16),v-.3,Math.sin(E)*(C+.16)),R=new vs(new Di({map:D1(),transparent:!0,alphaTest:.1}));R.position.copy(T),R.scale.setScalar(.42),s.add(R),d.push(R),f.push(T.clone().add(s.position))}const m=ze.r;for(const[_,v]of[[m,m*.42],[m*.73,m*.73],[m*.42,m]])Xe(i,{x:[e-_,e+_],z:[n-v,n+v]},3.4);U1(i);let x=0,g=!1;const p=new P,M=[[659,784,1047],[587,740,1175],[784,988,1568],[523,659,784,1047,1319]];return i.things.push({id:"tree",object:Gc(i,[[1.95,0],[1.95,.55],...ya.map(([,_,v])=>[v*1.04,_-.15]),[.5,7.9],[.5,8.75]],e,0,n),box:{x:[e-m*.85,e+m*.85],z:[n-m*.85,n+m*.85]},floor:0,bubble:[e,3.6,n],touch:()=>(x=(x+1)%wh.length,c.uniforms.uMode.value=x,re.bells(M[x]),{text:`🎄 ${wh[x]}に なったよ！`,seconds:2.4})}),i.tick.push(_=>{const v=i.glows.uniforms.uScale.value;c.update(_,v),d.forEach((C,E)=>C.visible=!Uu(p.copy(f[E]).applyMatrix4(i.camera.matrixWorldInverse))),!qe&&(d.forEach((C,E)=>C.material.rotation=Math.sin(_*1.4+E*.9)*.12),g&&(u[1].material.opacity=.62+Math.sin(_*2.2)*.16))}),{hook:_=>f[_],hang:_=>{const v=d[_];v.material.map=Wu(i.tex.ornaments,_,t),v.material.needsUpdate=!0,v.scale.setScalar(.66)},lightStar:()=>{g=!0,u[0].material.opacity=.9,u[1].material.opacity=.62,c.uniforms.uPower.value=1.25}}}function Wu(i,t,e){const n=i.clone();return n.repeat.set(1/e,1),n.offset.set(t/e,0),n.needsUpdate=!0,n}let Vs;function D1(){if(Vs)return Vs;const i=document.createElement("canvas");i.width=i.height=96;const t=i.getContext("2d");return t.fillStyle="rgba(255, 250, 236, 0.92)",t.beginPath(),t.arc(48,48,40,0,7),t.fill(),t.strokeStyle="#d9303c",t.lineWidth=6,t.setLineDash([13,9]),t.stroke(),t.fillStyle="#d9303c",t.font='800 54px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("?",48,52),Vs=new di(i),Vs.colorSpace=Te,Vs}function U1(i){const e=i.hall.at(ze.x,.03,ze.z);for(const h of[2.38-.1,2.38+.1])e.ring(h,.018,13225688,0,.05,0,{rx:Math.PI/2},72);for(let h=0;h<60;h++)e.box(.36,.03,.07,hn,Math.cos(h/60*6.2832)*2.38,.015,Math.sin(h/60*6.2832)*2.38,{ry:-(h/60)*6.2832});const n=h=>{for(const u of[-1,1])for(const f of[-.15,.15])h.cyl(.075,.075,.035,3814464,u*.13+.0175,.075,f,12,{rz:Math.PI/2})},s=new Tn;s.box(.24,.07,.56,3814464,0,.14,0),s.cyl(.115,.115,.34,Vt,0,.28,-.06,14,{rx:Math.PI/2}).cyl(.122,.122,.03,$t,0,.28,.1,14,{rx:Math.PI/2}).cyl(.1,.1,.03,3814464,0,.28,.27,14,{rx:Math.PI/2}),s.cyl(.055,.035,.15,3814464,0,.37,.18,10).cyl(.062,.062,.03,$t,0,.51,.18,10).ball(.05,$t,0,.4,.02),s.box(.27,.3,.2,hr,0,.32,-.17).box(.18,.1,.21,16771488,0,.38,-.17).box(.32,.035,.28,en,0,.49,-.17).box(.3,.03,.26,wn,0,.515,-.17),s.ring(.08,.026,hr,0,.28,.3,{},14).bow(0,.19,.32,.09).add(new li(.13,.12,4).rotateY(Math.PI/4).scale(1,1,.7),Le,0,.1,.32),n(s);const r=(h,u)=>{const f=new Tn;return f.box(.24,.05,.44,3814464,0,.14,0).box(.28,.14,.42,h,0,.23,0).box(.3,.025,.44,$t,0,.305,0).box(.03,.03,.16,3814464,0,.13,.28),n(f),u(f),f},a=[s,r(Vt,h=>{for(let u=0;u<9;u++)h.box(.05,.26+u%3*.05,.05,[14853676,16767326],(u%3-1)*.075,.42,(Math.floor(u/3)-1)*.1,{rz:(u%3-1)*-.14})}),r(3119703,h=>h.gift(0,.08,.2,.2,4161494,16777215,.3,.3).gift(0,-.12,.17,.15,$t,Vt,-.2,.3)),r(4161494,h=>h.fir(0,.28,0,.5,.45)),r(Le,h=>h.cane(-.06,.28,.08,.34,1).cane(.06,.28,-.08,.34,-1).ball(.07,Vt,.05,.36,.1).ball(.07,Ft,-.06,.35,-.1))].map(h=>{const u=new gn;return h.build(u),i.scene.add(u),u}),o=qe?[]:Array.from({length:5},()=>{const h=fr(i.scene,0,0,0,.2,16777215,.5);return h.material.blending=Pi,{s:h,x:0,y:0,z:0,age:Math.random()}});let c=.6;const l=()=>a.forEach((h,u)=>{const f=c-u*.6/2.38;h.position.set(ze.x+Math.cos(f)*2.38,.03,ze.z+Math.sin(f)*2.38),h.rotation.y=-f});l(),!qe&&i.tick.push((h,u)=>{c+=u*.5,l();for(const f of o)f.age+=u/1.3,f.age>=1&&(f.age%=1,f.x=ze.x+Math.cos(c+.18/2.38)*2.38,f.z=ze.z+Math.sin(c+.18/2.38)*2.38),f.s.position.set(f.x,.58+f.age*.6,f.z),f.s.scale.setScalar(.14+f.age*.3),f.s.material.opacity=.6*(1-f.age)})}function N1(i,t){if(qe)return()=>{};const e=520,n=new Float32Array(e*3),s=new Float32Array(e*3);for(let c=0;c<e;c++)n.set([(Math.random()*2-1)*(Qt.halfW-.4),Math.random(),Ae.lerp(Qt.zBack+.4,Qt.zFront-.4,Math.random())],c*3),s.set([.035+Math.random()**2*.08,.05+Math.random()*.06,Math.random()*6.28],c*3);const r=new Me;r.setAttribute("position",new De(n,3)),r.setAttribute("aLook",new De(s,3));const a={value:0},o=new Ao(r,new ln({uniforms:{uTime:a,uScale:t},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aLook; uniform float uTime, uScale; varying float vA;
void main() {
  float y = fract(position.y - uTime * aLook.y) * ${Qt.ceil.toFixed(1)};
  vec3 p = vec3(position.x + sin(uTime * 0.7 + aLook.z) * 0.35, y, position.z + cos(uTime * 0.5 + aLook.z * 2.0) * 0.3);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aLook.x * uScale / max(0.1, -mv.z), 1.5, uScale * 0.018);
  vA = smoothstep(0.0, 0.4, y) * smoothstep(0.5, 1.6, -mv.z) * 0.9; // 目の前の大きな粒は うすくする
}`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(1.0, 1.0, 1.0, smoothstep(0.5, 0.2, d) * vA); }"}));return o.frustumCulled=!1,i.add(o),c=>a.value=c}const Sn=class Sn{constructor(t){it(this,"pos",new Float32Array(Sn.N*3).fill(-100));it(this,"vel",new Float32Array(Sn.N*3));it(this,"life",new Float32Array(Sn.N));it(this,"fall",new Float32Array(Sn.N));it(this,"attr",new De(this.pos,3));it(this,"next",0);const e=new Float32Array(Sn.N*3),n=new Yt;for(let o=0;o<Sn.N;o++)n.setHex(vo[o%vo.length]),e.set([n.r,n.g,n.b],o*3);const s=new Me;s.setAttribute("position",this.attr),s.setAttribute("color",new De(e,3));const r=new fu({size:.16,vertexColors:!0,sizeAttenuation:!0});r.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize = min(gl_PointSize, scale * 0.04);
#include <logdepthbuf_vertex>`)};const a=new Ao(s,r);a.frustumCulled=!1,t.add(a)}emit(t,e,n,s,r,a,o,c){const l=this.next;this.next=(this.next+1)%Sn.N,this.pos.set([t,e,n],l*3),this.vel.set([s,r,a],l*3),this.life[l]=o,this.fall[l]=c}burst(t,e,n,s=90){for(let r=0;r<s;r++){const a=Math.random()*Math.PI*2,o=.6+Math.random()*3.2;this.emit(t,e,n,Math.cos(a)*o,2.5+Math.random()*5.5,Math.sin(a)*o,1.6+Math.random()*1.2,9)}}sparkle(t,e,n){const s=()=>(Math.random()-.5)*.5;this.emit(t+s()*.4,e+s()*.4,n+s()*.4,s(),s()-.2,s(),.7+Math.random()*.6,.6)}update(t){let e=!1;for(let n=0;n<Sn.N;n++){if(this.life[n]<=0)continue;e=!0;const s=n*3;if(this.life[n]-=t,this.life[n]<=0){this.pos[s+1]=-100;continue}this.vel[s+1]-=this.fall[n]*t;for(let r=0;r<3;r++)this.pos[s+r]+=this.vel[s+r]*t}e&&(this.attr.needsUpdate=!0)}};it(Sn,"N",460);let gc=Sn;function F1(i,t,e){const s=new be(4.6,1.5038461538461536),r=new Dn({map:t.sleigh1,transparent:!0,alphaTest:.2,side:an}),a=new ne(s,r);a.visible=!1,i.add(a);const o=15,c=42;let l=4,h=-1;const u=()=>{h>=0||qe||(h=0,re.play("sleigh"))};return{launch:u,flying:()=>h>=0,update:(f,d)=>{if(qe)return;if(h<0){if(l-=d,l>0)return;u()}h+=d;const m=h/o;if(m>=1){h=-1,l=c,a.visible=!1;return}const x=Ae.smootherstep(Math.min(m,1-m),0,.24),g=Math.PI*.5+m*Math.PI*4,p=.5+x*6,M=8.3-x*2.7+Math.sin(f*2.1)*.12;if(a.visible=!0,a.position.set(ze.x+Math.cos(g)*p,M,ze.z+Math.sin(g)*p),a.scale.setScalar(.12+x*.88),a.rotation.set(0,-g-Math.PI/2,Math.cos(f*2.1)*.05),r.map=Math.floor(f*6)%2?t.sleigh1:t.sleigh2,Math.random()<d*40){const _=2.116*a.scale.x;e.sparkle(a.position.x+Math.sin(g)*_,M-.3*a.scale.x,a.position.z-Math.cos(g)*_)}}}}function Xu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Me;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Th(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);const m=Th(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Th(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new De(a,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<e;m++){const x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Jt=Qt.stage,O1={z:Qt.zBack},z1=`
uniform float uTime;
uniform float uFlare;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
  float n = noise(vec2(p.x * 3.0, p.y * 3.2 - uTime * 2.4)) * 0.6 + noise(vec2(p.x * 7.0 + 4.0, p.y * 6.0 - uTime * 4.2)) * 0.4;
  // 3つの炎の山
  float tongues = 0.62 + 0.26 * cos(p.x * 6.2) + 0.1 * sin(p.x * 11.0 + uTime * 1.7);
  float h = tongues * (0.86 + uFlare * 0.4) * (1.0 - p.x * p.x * 0.8);
  float f = (h - p.y) * 1.7 + (n - 0.5) * 1.1 * (0.35 + p.y);
  float a = smoothstep(0.0, 0.12, f) * smoothstep(1.0, 0.86, abs(p.x));
  if (a < 0.02) discard;
  vec3 c = mix(vec3(0.95, 0.2, 0.05), vec3(1.0, 0.56, 0.1), smoothstep(0.05, 0.4, f));
  c = mix(c, vec3(1.0, 0.93, 0.55), smoothstep(0.45, 0.95, f));
  gl_FragColor = vec4(c, a);
  #include <colorspace_fragment>
}`;function B1(i){const t=O1.z,e=i.stage.at(0,Jt,t),n=[],s=(d,m,x,g,p,M)=>{const _=new tn(d,m,x),v=_.getAttribute("uv"),C=[[x,m],[x,m],[d,x],[d,x],[d,m],[d,m]];for(let E=0;E<v.count;E++)v.setXY(E,v.getX(E)*C[Math.floor(E/4)][0]/1.1,v.getY(E)*C[Math.floor(E/4)][1]/1.1);n.push(_.translate(g,Jt+p+m/2,t+M+x/2))};for(const d of[-1,1])s(.62,1.2,.78,d*1.19,0,0);s(3,.46,.78,0,1.2,0),s(2.3,Qt.ceil-Jt-1.7,.56,0,1.7,0);const r=new ne(Xu(n),ao(i.tex.brick));i.scene.add(r),e.box(1.76,1.2,.06,2889490,0,.6,.05).box(1.76,.05,.78,3809561,0,.03,.39),e.box(3.3,.09,1.3,13616310,0,.045,.75).box(3.36,.05,1.36,15261650,0,.09,.75);for(const[d,m,x,g]of[[-.05,.17,.42,.18],[.1,.17,.62,-.14],[.02,.31,.5,.5]])e.cyl(.09,.09,1.05,hn,d-.52*Math.cos(g),m,x+.52*Math.sin(g),9,{rz:-Math.PI/2,ry:g});e.box(3.5,.13,1.02,[hn,xo],0,1.72,.5).box(3.36,.1,.92,Ft,0,1.61,.48),e.firRope([-1.75,1.8,.98],[0,1.8,.98],.2,.12,3,34).firRope([0,1.8,.98],[1.75,1.8,.98],.2,.12,4,34);for(const d of[-1.72,0,1.72])e.bow(d,1.84,1.05,.24);for(const[d,m,x]of[[-1.42,.42,Vt],[-1.2,.3,Ft],[1.2,.3,Ft],[1.42,.42,Vt]])e.cyl(.1,.13,.05,$t,d,1.79,.55,14).candle(d,1.83,.55,.055,m,x),i.glows.add(d,Jt+1.83+m+.09,t+.55,16757575,.42);e.snowman(-.72,1.78,.6,.5,Nn).fir(.72,1.78,.6,.62,.5).gift(.42,.62,.2,.18,4161494,16769162,.3,1.78).star(-.36,1.95,.6,.15,[Le,16769162]),i.glows.string([-1.7,Jt+1.76,t+1.06],[0,Jt+1.76,t+1.06],.2,9,0,.17).string([0,Jt+1.76,t+1.06],[1.7,Jt+1.76,t+1.06],.2,9,3,.17);const a=new gn;for(let d=0;d<5;d++){const m=i.tex.stockings.clone();m.repeat.set(1/5,1),m.offset.set(d/5,0),m.needsUpdate=!0;const x=new ne(new be(.62,.62).translate(0,-.29,0),ao(m,{transparent:!0,alphaTest:.4,side:an}));x.position.set((d-2)*.56,Jt+1.66,t+1.08),a.add(x)}i.scene.add(a);const o=new ne(new be(1.7,1.7),ao(i.tex.wreath,{transparent:!0,alphaTest:.3}));o.position.set(0,Jt+3.35,t+.6),i.scene.add(o);const c={uTime:{value:1.3},uFlare:{value:0}},l=new ne(new be(1.6,1.14),new ln({uniforms:c,transparent:!0,depthWrite:!1,fragmentShader:z1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }"}));l.position.set(0,Jt+.68,t+.56),i.scene.add(l);const h=fr(i.scene,0,Jt+.6,t+.95,3.4,16747058,.42),u=new Eu(16751176,1.5,11,1.7);u.position.set(0,Jt+1,t+1.9),i.scene.add(u);let f=0;i.tick.push((d,m)=>{if(f=Math.max(0,f-m*.45),c.uFlare.value=f,qe)return;c.uTime.value=d;const x=Math.sin(d*9.1)*.5+Math.sin(d*5.3+1)*.5;u.intensity=1.5+x*.16+f*1.2,h.material.opacity=.42+x*.04+f*.25}),Xe(i,Ie(0,t+.5,3.4,1),Qt.ceil),i.things.push({id:"fire",object:pi(i,3.3,3.6,1.1,0,Jt,t+.55),box:Ie(0,t+.5,3.4,1),floor:Jt,bubble:[0,Jt+2.75,t+1],touch:()=>(f=1,re.play("fire"),i.burst(0,Jt+.9,t+1.3,14),{text:"🔥 パチパチ… あったかいね〜",seconds:2.6})})}function k1(i){const e=Qt.zBack+.95,n=i.stage.at(2.75,Jt,e);n.cyl(.05,.07,.62,hn,0,0,0,10).cyl(.26,.3,.05,hn,0,0,0,16).cyl(.44,.44,.05,xo,0,.62,0,24),n.cyl(.46,.5,.14,Vt,0,.55,0,24).cyl(.465,.465,.012,Ft,0,.69,0,24),n.cyl(.19,.15,.025,Ft,-.1,.7,.05,20);for(const[s,r,a]of[[-.16,.02,0],[-.04,.1,0],[-.08,-.03,.03]])n.cyl(.07,.07,.028,13208148,s,.725+a,r,12).cyl(.052,.052,.032,16773848,s,.725+a,r,12);n.cyl(.055,.05,.19,15398143,.2,.7,-.05,14).cyl(.049,.045,.15,16777215,.2,.705,-.05,14),n.box(.2,.004,.14,16774358,.14,.706,.2,{ry:.3}).box(.05,.008,.05,Vt,.14,.707,.2,{ry:.3}),Xe(i,Ie(2.75,e,.9,.9),Jt+1),i.things.push({id:"cookies",object:pi(i,1,1.1,1,2.75,Jt,e),box:Ie(2.75,e,.9,.9),floor:Jt,bubble:[2.75,Jt+1.05,e],touch:()=>(re.play("pop"),{text:"🍪 サンタさんへ「ミルクと クッキーを どうぞ」",seconds:2.8})})}const G1={x:-6.5,z:-10.1};function H1(i){const{x:t,z:e}=G1,n=.98,s=Jt+.62+n*.86;i.stage.at(t,Jt,e).cyl(1.02,1.12,.2,en,0,0,0,32).cyl(.92,1.02,.34,[en,Vt],0,.2,0,32).cyl(1,1,.1,$t,0,.52,0,32).ring(1.05,.045,$t,0,.2,0,{rx:Math.PI/2},36);for(let p=0;p<8;p++){const M=p/8*Math.PI*2;i.stage.at(t+Math.cos(M)*1,Jt+.37,e+Math.sin(M)*1,-M+Math.PI/2).star(0,0,0,.11,16769162,.03)}const a=new Tn().at(t,s-n*.62,e);a.cyl(.74,.62,.12,[14411768,wn],0,-.12,0,28).ball(.74,wn,0,-.02,0,{s:[1,.2,1]},24),a.add(new Un(.3,.21,.5,4,1).rotateY(Math.PI/4).scale(1,1,.66),[Le,16767326],0,.36,0);for(const[p,M,_]of[[-.14,.36,-.03],[-.05,.48,.03],[.05,.43,-.04],[.14,.38,.03],[0,.3,0]])a.box(.07,M,.07,[14853676,16769658],p,.58+M/2,_,{rz:-p*.6});a.holly(0,.42,.18,.16),a.cyl(.15,.17,.07,Ft,-.02,1.02,0,14,{rz:.1}).cyl(.02,.14,.24,Vt,-.03,1.08,0,14,{rz:.28}).ball(.05,Ft,-.11,1.31,0),a.fir(-.5,.04,.1,.5).fir(.5,.04,-.06,.58).fir(.34,.02,.36,.34).snowman(-.32,.03,.42,.36,Vt),a.build(i.scene);const o=150,c=new Float32Array(o*3),l=new Float32Array(o);for(let p=0;p<o;p++){const M=Math.random()*Math.PI*2,_=Math.sqrt(Math.random());c.set([Math.cos(M)*_,Math.random(),Math.sin(M)*_],p*3),l[p]=Math.random()}const h=new Me;h.setAttribute("position",new De(c,3)),h.setAttribute("aSeed",new De(l,1));const u={uFall:{value:0},uSpin:{value:0},uScale:i.glows.uniforms.uScale},f=new Ao(h,new ln({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`attribute float aSeed; uniform float uFall, uSpin, uScale;
void main() {
  float y = fract(position.y - uFall * (0.6 + aSeed * 0.7)) * 1.62 - 0.62; // 球の中の高さ（-0.62〜1）
  float w = sqrt(max(0.0, 1.0 - y * y)) * 0.94;
  float a = uSpin * (0.5 + aSeed) + aSeed * 6.0;
  vec2 p = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xz * w;
  vec4 mv = modelViewMatrix * vec4(vec3(p.x, y, p.y) * ${n.toFixed(2)}, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp((0.022 + aSeed * 0.022) * uScale / max(0.1, -mv.z), 1.5, 9.0);
}`,fragmentShader:"void main() { float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(1.0, 1.0, 1.0, smoothstep(0.5, 0.25, d)); }"}));f.position.set(t,s,e),f.frustumCulled=!1,f.renderOrder=1,i.scene.add(f);const d=new ne(new zi(n,32,24),new mr({color:13625087,transparent:!0,opacity:.17,specular:16777215,shininess:160,depthWrite:!1}));d.position.set(t,s,e),d.renderOrder=2,i.scene.add(d);const m=new vs(new Di({map:kc(),transparent:!0,opacity:.55,depthWrite:!1,blending:nr,rotation:.6}));m.scale.set(.5,.26,1),m.renderOrder=3,i.scene.add(m),fr(i.scene,t,s,e,3,10274047,.16);let x=0;const g=new P;i.tick.push((p,M)=>{g.subVectors(i.camera.position,d.position).normalize(),m.position.copy(d.position).addScaledVector(g,n*.86),m.position.x+=-g.z*n*.36,m.position.z+=g.x*n*.36,m.position.y+=n*.42,x=Math.max(0,x-M*.28),!qe&&(u.uFall.value+=M*(.09-x*.34),u.uSpin.value+=M*(.12+x*3.4),d.position.x=t+Math.sin(p*34)*.025*Math.max(0,x*2-1))}),Xe(i,Ie(t,e,2.1,2.1),Jt+2.6),i.things.push({id:"globe",object:Gc(i,[[1.12,0],[1.04,.62],[1.02,1.1],[1.02,1.8],[.72,2.2],[.3,2.48]],t,Jt,e),box:Ie(t,e,2.1,2.1),floor:Jt,bubble:[t,Jt+2.5,e],touch:()=>(x=1,re.bells([1568,1319,1047,1319,1568,2093],.13),{text:"❄️ シャカ シャカ… 金のポテトに ゆきが ふるよ",seconds:3})})}const V1={x:6.5,z:-10.2};function W1(i){const{x:t,z:e}=V1,n=i.stage.at(t,Jt,e),s=new Ro;s.moveTo(-1.3,.42),s.bezierCurveTo(-1.55,.9,-1.45,1.3,-1.62,1.5),s.bezierCurveTo(-1.36,1.62,-1.16,1.42,-1.08,1.12),s.bezierCurveTo(-.7,.98,.2,.92,.62,.98),s.bezierCurveTo(1,1.04,1.12,1.24,1.42,1.2),s.bezierCurveTo(1.66,1.14,1.6,.86,1.46,.9),s.bezierCurveTo(1.36,.6,1.1,.42,.8,.42),s.closePath(),((a,o,c=1)=>{const l=new pr(s,{depth:a,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:8});n.add(l.translate(0,0,-a/2),o,0,0,0,{s:c})})(1.12,[en,14826052]);for(const a of[-1,1]){n.tube([[-1.58,1.48,a*.6],[-1.14,1.14,a*.62],[-.4,.98,a*.62],[.5,.98,a*.62],[1.1,1.14,a*.62],[1.42,1.2,a*.6]],.035,$t,!1,30),n.tube([[-1.5,.1,a*.46],[-.6,.05,a*.46],[.6,.05,a*.46],[1.35,.1,a*.46],[1.78,.34,a*.46],[1.78,.62,a*.46],[1.56,.62,a*.46]],.045,$t,!1,44);for(const o of[-.9,0,.9])n.cyl(.03,.03,.4,Le,o,.06,a*.46,8);for(const o of[-.75,0,.7])n.flake(o,.7,a*.6,.15,16771504)}n.box(.6,.12,.98,hn,.1,1,0).box(.6,.1,.94,Nn,.1,1.09,0),n.ball(.6,[8014376,11696712],-.72,1.32,0,{s:[.92,.9,.82]},18).ring(.24,.05,$t,-.72,1.82,0,{rx:Math.PI/2}).cyl(.3,.2,.14,11696712,-.72,1.83,0,16),n.gift(-.62,.1,.32,.3,4161494,16769162,.4,1.84).gift(-.92,-.12,.28,.26,Nn,16777215,-.3,1.82).cane(-.46,1.84,-.14,.52,1).star(-.8,2.2,.05,.14,[Le,16769162]),n.gift(.98,0,.44,.34,$t,Vt,.2,.98).gift(.1,.18,.34,.28,15891110,16777215,-.3,1.14).gift(.16,-.24,.3,.36,Vt,$t,.5,1.14),n.at(t,Jt,e).gift(-2.05,.55,.46,.4,10118108,16769162,.4).gift(-1.95,-.3,.36,.5,Ft,Vt,-.2);for(let a=0;a<9;a++){const o=a/8;for(const c of[-1,1])i.glows.add(t-1.1+o*2.3,Jt+.92+Math.abs(o-.45)*.3,e+c*.66,We[a%We.length],.18)}Xe(i,Ie(t-.1,e,3.6,1.5),Jt+1.9),i.things.push({id:"sleigh",object:pi(i,3.5,2.2,1.5,t,Jt,e),box:Ie(t-.1,e,3.6,1.5),floor:Jt,bubble:[t,Jt+2.2,e],touch:()=>(re.play("sleigh"),i.burst(t-.7,Jt+2.1,e,30),{text:"🛷 シャンシャンシャン！ プレゼント はいたつの じゅんび OK！",seconds:3})})}function X1(i){for(const[t,e,n]of[[-11.9,13.9,0],[11.9,13.9,0],[-11.9,-13.9,Jt],[11.9,-13.9,Jt]]){const s=(n?i.stage:i.hall).at(t,n,e);s.cyl(.4,.3,.44,[en,Vt],0,0,0,18).cyl(.42,.42,.07,$t,0,.4,0,18).fir(0,.2,0,2.7,.42).star(0,2.98,0,.17,[Le,16769162]);for(let r=0;r<26;r++){const a=(r+.5)/26,o=r*2.4,c=.12+(1-a)*.68;i.glows.add(t+Math.cos(o)*c,n+.75+a*1.9,e+Math.sin(o)*c,We[r%We.length],.18)}for(let r=0;r<6;r++){const a=r*1.05+.4;s.at(t,n,e).ball(.09,[Vt,$t,4163292][r%3],Math.cos(a)*(.74-r*.07),.72+r*.26,Math.sin(a)*(.74-r*.07))}Xe(i,Ie(t,e,1.1,1.1),n+2.9)}}const Ah=.82,q1=1.5,Ch=.75;class Y1{constructor(t,e,n,s,r){it(this,"items");this.hunt=n,this.tree=s,this.confetti=r,this.items=cn.map((a,o)=>{const c=new vs(new Di({map:kc(),color:16769946,transparent:!0,opacity:Ch,depthWrite:!1,blending:nr}));c.position.set(a.x,a.y,a.z),c.scale.setScalar(1.9);const l=new vs(new Di({map:Wu(e.ornaments,o,cn.length),transparent:!0,alphaTest:.1}));l.position.copy(c.position),l.scale.setScalar(Ah),t.add(c,l);const h=n.got.has(a.id);return c.visible=l.visible=!h,h&&s.hang(o),{sprite:l,halo:c,fly:-1,from:c.position.clone()}})}targets(){return cn.flatMap((t,e)=>this.hunt.got.has(t.id)||this.items[e].sprite.material.opacity<.2?[]:[{id:t.id,object:this.items[e].sprite}])}giveWay(t,e){for(const{sprite:n,halo:s}of this.items){const r=e?vx(n.position,t,e):1;n.material.opacity=r,s.material.opacity=Ch*r}}collect(t,e){const n=cn.findIndex(r=>r.id===t),s=this.items[n];s.fly=0,s.from.copy(s.sprite.position),s.done=e,s.halo.visible=!1,this.confetti.burst(s.from.x,s.from.y,s.from.z,26)}update(t,e){this.items.forEach((n,s)=>{var l;const r=cn[s];if(n.fly<0){if(!n.sprite.visible||qe)return;const h=r.y+Math.sin(t*1.8+s)*.1;n.sprite.position.y=n.halo.position.y=h,n.sprite.material.rotation=Math.sin(t*1.5+s*2)*.16,n.halo.scale.setScalar(1.9+Math.sin(t*3+s)*.25),Math.random()<e*2.2&&this.confetti.sparkle(r.x,h,r.z);return}n.fly+=e/(qe?.4:q1);const a=Math.min(1,n.fly),o=Ae.smoothstep(a,0,1),c=this.tree.hook(s);n.sprite.position.lerpVectors(n.from,c,o),n.sprite.position.y+=Math.sin(o*Math.PI)*2.2,n.sprite.material.rotation=o*Math.PI*4,n.sprite.scale.setScalar(Ah*(1+Math.sin(o*Math.PI)*.5)),Math.random()<e*45&&this.confetti.sparkle(n.sprite.position.x,n.sprite.position.y,n.sprite.position.z),!(a<1)&&(n.fly=-1,n.sprite.visible=!1,this.tree.hang(s),this.confetti.burst(c.x,c.y,c.z,30),(l=n.done)==null||l.call(n))})}}const Ws=10.4,as=[11.5,6,.5,-5],Xs=Qt.halfW-.16,ke=Qt.zFront-.12,$1=(()=>{const t=(s,r,a,o)=>({minX:s,maxX:r,minZ:a,maxZ:o,minY:-1,maxY:Qt.ceil}),e=Qt,n=Je;return[t(-13,-13+.5,e.zBack,e.zFront),t(e.halfW-.5,e.halfW,e.zBack,e.zFront),t(-13,e.halfW,e.zFront-.5,e.zFront),t(-13,e.halfW,e.zBack,e.zBack+.5),...[-6.2,n.x].map(s=>t(s-n.thick/2-.5,s+n.thick/2+.5,n.z0,n.z1))]})();function Z1(i,t){const e=[],n=(o,c,l,h,u,f=.24)=>{const m=x=>[o[0]+(c[0]-o[0])*x,o[1]+(c[1]-o[1])*x-l*4*x*(1-x)+.05,o[2]+(c[2]-o[2])*x];for(let x=0;x<14;x++)e.push(...m(x/14),...m((x+1)/14));i.glows.string(o,c,l,h,u,f)};as.forEach((o,c)=>{for(const l of[-1,1])n([0,8.1,ze.z],[l*(Ws-.25),7.7,o],.75,Math.round(Math.hypot(Ws,o-ze.z)*2.1),c*2+(l>0?3:0))});const s=i.hall;for(const o of[-1,1])for(let c=0;c<as.length-1;c++){const l=[o*(Ws-.3),5.7,as[c]],h=[o*(Ws-.3),5.7,as[c+1]];s.at(0,0,0).firRope(l,h,.62,.15,20+c*2+o,20),i.glows.string(l,h,.72,15,c,.2),s.at(l[0]-o*.1,5.7,l[2],-o*Math.PI/2).bow(0,0,0,.42)}const r=[11.2,8.8,6.4,4,1.6,-.8,-3.2,-5.6];for(const o of[-1,1]){r.forEach((h,u)=>{if(s.at(o*(Xs-.06),1.6,h,-o*Math.PI/2).bow(0,0,0,.3,u%2?$t:Vt,u%2?Le:en),u===r.length-1)return;const f=[o*Xs,1.62,h],d=[o*Xs,1.62,r[u+1]];s.at(0,0,0).firRope(f,d,.24,.15,40+u*2+o,30),i.glows.string(f,d,.26,6,u*3,.15)});const c=[o*2.3,1.62,ke],l=[o*5.6,1.62,ke];s.at(0,0,0).firRope(c,l,.24,.15,71+o,30).firRope(l,[o*9,1.62,ke],.24,.15,75+o,30),i.glows.string(c,l,.26,8,1,.15).string(l,[o*9,1.62,ke],.26,8,4,.15),s.at(l[0],1.6,ke-.06,Math.PI).bow(0,0,0,.3),n([o*1.9,7.4,ke-.1],[o*10.4,7.7,ke-.1],.8,18,2)}{s.at(0,0,0).firRope([-1.82,.1,ke],[-1.82,4.55,ke],0,.15,81,22).firRope([1.82,.1,ke],[1.82,4.55,ke],0,.15,82,22).firRope([-1.82,4.55,ke],[1.82,4.55,ke],-.24,.17,83,26);for(let u=0;u<9;u++)for(const f of[-1,1])i.glows.add(f*1.82,.4+u*.5,ke-.16,We[(u+(f>0?2:0))%6],.2);for(let u=0;u<9;u++)i.glows.add(-1.82+(u+.5)*(1.82/4.5),4.55+.22-Math.abs(u-4)*.04,ke-.18,We[u%6],.2);s.at(0,4.55+.42,ke-.12,Math.PI).bow(0,0,0,.62).holly(-.8,-.1,0,.36).holly(.8,-.1,0,.36);const l=i.hall.at(0,4.55-.06,ke-.2),h=Ni(7);for(let u=0;u<26;u++){const f=h()*6.28,d=-h()*.42,m=.06+h()*.18;l.leaf(.14,u%2?8174178:5939280,Math.cos(f)*m,d,Math.sin(f)*m,{rx:h()*3,ry:f,rz:h()*3,s:[1,.34,.16]}),u%3===0&&l.bead(.038,Ft,Math.cos(f)*(m+.05),d-.05,Math.sin(f)*(m+.05))}}for(const o of[-1,1])for(const c of[8.8,3.2,-2.3]){for(let l=0;l<20;l++){const h=l/19,u=Math.PI*(1-h),f=Math.cos(u)*.86,d=h<.24?-1.5+h/.24*2.2:h>.76?-1.5+(1-h)/.24*2.2:.7+Math.sin((h-.24)/.52*Math.PI)*.92,m=h<.24?-.86:h>.76?.86:f*1;i.glows.add(o*(Xs+.04),6.4+d,c+m,We[l%6],.17)}s.at(o*Xs,4.86,c,-o*Math.PI/2).holly(-.42,0,0,.32).holly(.42,0,0,.32).bow(0,0,.02,.34)}for(let o=0;o<44;o++){const c=-12.6+o*25.2/43;Math.abs(c)<1.75||(i.glows.add(c,Qt.stage-.06,Qt.stageZ+.04,We[o%6],.19),i.glows.add(c+.29,.06,Qt.stepsZ+.05,We[(o+3)%6],.16))}{const o=Je;for(const c of[-1,1]){const l=i.hall.at(c*o.x,0,0);for(const h of[-2.55,2.55])for(const u of[-1,1]){const f=(d,m,x)=>l.add(new be(d,o.height),m,u*(o.thick/2+x),o.height/2,h,{ry:u*Math.PI/2});f(.34,Vt,.015),f(.06,$t,.019)}l.at(0,0,0).firRope([c*o.x,o.height+.18,o.z0],[c*o.x,o.height+.18,o.z1],0,.17,91+c,24);for(let h=0;h<14;h++)i.glows.add(c*o.x-c*.12,o.height+.24,o.z0+.25+h*.485,We[h%6],.2);for(const h of[-2.55,2.55])l.at(c*o.x,o.height+.3,h,-c*Math.PI/2).bow(0,0,0,.62);for(const h of[-1.2,0,1.2])l.at(c*o.x,o.height+.14,h).cyl(.12,.15,.07,$t,0,0,0,12).candle(0,.06,0,.065,.34,h?Vt:Ft),i.glows.add(c*o.x,o.height+.64,h,16757575,.44)}}t.forEach((o,c)=>j1(i,o,c));{const o=[];for(const c of[-1,1])for(const[l,h]of[...as.map(u=>[u,3.2]),[-11.5,Qt.stage+3.2]])o.push(new be(1.15,1.15).rotateY(-c*Math.PI/2).translate(c*(Ws-.36),h,l));i.scene.add(new ne(Xu(o),ao(i.tex.wreath,{transparent:!0,alphaTest:.3,side:an})))}for(const o of[-1,1]){for(const c of as)Rh(i.hall,o*9.8,0,c,1),Xe(i,Ie(o*9.8,c,.5,.5),.9,!0);for(const c of[-9.05])Rh(i.stage,o*2.25,Qt.stage,c,1.1),Xe(i,Ie(o*2.25,c,.5,.5),Qt.stage+1,!0)}{const o=i.hall,c=[],l=Ni(24);[[-3.4,12.4],[3.4,12.4],[-6.4,11.4],[6.4,11.4],[-1.9,10.2],[1.9,10.2],[-8.6,8.8],[8.6,8.8],[-4.4,9],[4.4,9],[-8.4,4.6],[8.4,4.6],[-8.6,1.4],[8.6,1.4],[-3.6,-1.6],[3.6,-1.6],[-7.6,-2.4],[7.6,-2.4],[-1.6,-3.4],[1.6,-3.4],[-5,-5.2],[5,-5.2],[-3.2,-8.8],[3.2,-8.8],[-8.6,-7.6],[8.6,-7.6],[-9.2,-11],[9.2,-11],[-4.4,-11.6],[4.4,-11.6]].forEach(([u,f],d)=>{const m=6.7+l()*.75,x=d%5;if(e.push(u,m+.2,f,u,Qt.ceil,f),x<2){const g=.27+l()*.12;c.push({p:[u,m,f],c:[Vt,$t,4163292,3518570,15891110,14674431][d%6],s:g}),o.at(u,m+g*.94,f).cyl(.06,.075,.12,Le,0,0,0,10).at(u,m+g+.12,f).bow(0,0,0,.2)}else if(x===2)o.at(u,m,f).star(0,0,0,.36,[Le,16769162],.12,{ry:l()*.8-.4});else if(x===3)o.at(u,m,f).flake(0,0,0,.44,d%2?16777215:13625087,l()*.8-.4);else{o.at(u,m,f);for(const g of[-1,1])o.cyl(.07,.24,.36,[Le,16767344],g*.17,-.24,0,14,{rz:g*.32}).ball(.07,Le,g*.25,-.28,0);o.bow(0,.14,.06,.36)}}),Fu(i.scene,new zi(1,20,14),Nu,c)}for(const o of[-1,1]){i.hall.at(0,0,0).snowman(o*2.75,0,13.7,1.75,o<0?Vt:3119703),Xe(i,Ie(o*2.75,13.7,1,1),1.8);for(const c of[11.6,9.4,-2.4,-4.4])i.hall.at(o*1.95,0,c,o<0?0:Math.PI).cyl(.13,.17,.12,wn,0,0,0,12).cane(0,.06,0,1.05,1,.05).bow(0,.55,.06,.2,3119703,1796670),Xe(i,Ie(o*1.95,c,.2,.2),1,!0);n([o*1.95,.95,11.6],[o*1.95,.95,9.4],.3,9,o>0?3:0,.16),n([o*1.95,.95,-2.4],[o*1.95,.95,-4.4],.3,9,o>0?3:0,.16)}const a=new Me;a.setAttribute("position",new se(e,3)),i.scene.add(new __(a,new uu({color:2052408})))}function Rh(i,t,e,n,s){i.at(t,e,n,0,s).cyl(.2,.15,.3,[Le,$t],0,0,0,14).cyl(.18,.18,.02,hn,0,.29,0,12);const r=Ni(Math.round(t*31+n*17)+900),a=(o,c,l,h,u,f)=>i.leaf(h*1.1,f,Math.cos(o)*c,l,Math.sin(o)*c,{ry:-o,rz:u,s:[1,.2,.55]});for(let o=0;o<7;o++)a(o/7*6.28,.22,.42,.17,-.25,o%2?2787920:1862462);for(let o=0;o<4;o++){const c=o/3*6.28+.5,l=o===3?0:.17,h=o===3?.68:.54+r()*.05;for(let u=0;u<6;u++){const f=u/6*6.28+o;i.leaf(.13,u%2?14692412:12853294,Math.cos(c)*l+Math.cos(f)*.09,h,Math.sin(c)*l+Math.sin(f)*.09,{ry:-f,rz:.2,s:[1,.22,.55]})}i.bead(.04,16767326,Math.cos(c)*l,h+.035,Math.sin(c)*l)}}function j1(i,t,e){const n=Math.atan2(t.normal.x,t.normal.z),s=.1,r=t.pos.x+t.normal.x*s,a=t.pos.z+t.normal.z*s,o=(a<Qt.stageZ?i.stage:i.hall).at(r,t.pos.y,a,n);switch(e%4){case 0:{const l=Ni(e+300);for(let h=0;h<120;h++){const u=h/120*Math.PI*2,f=.78+(l()-.5)*.26;o.add(new li(.06,.36,4,1,!0),[1862462,2787920,4040808][h%3],Math.cos(u)*f,Math.sin(u)*f,(l()-.3)*.16,{rx:l()-.5,rz:u+(l()-.5)*1.6})}for(let h=0;h<9;h++){const u=h/9*Math.PI*2+.2;o.ball(.1,[Vt,$t,16777215][h%3],Math.cos(u)*.78,Math.sin(u)*.78,.16,{},10)}o.bow(0,-.78-.02,.2,.6);break}case 1:o.cane(-.62,-.92,.05,1.8,1,.075,.42).cane(.62,-.92,.16,1.8,-1,.075,-.42).bow(0,-.12,.27,.72,3119703,1796670).holly(0,.32,.24,.34);break;case 2:o.flake(0,.05,.05,.92,16777215).ball(.12,13625087,0,.05,.1).flake(-1,-.55,.05,.36,13625087).flake(1,.55,.05,.4,13625087);break;default:for(const c of[-1,1])o.cyl(.12,.44,.7,[Le,16767344],c*.36,-.52,.12,20,{rz:c*.36}).ball(.12,Le,c*.52,-.6,.14).ring(.42,.04,16771496,c*.34,-.48,.12,{rx:Math.PI/2,ry:c*.36});o.bow(0,.36,.22,.86).holly(-.44,.52,.16,.36).holly(.44,.52,.16,.36);break}for(let c=0;c<6;c++)i.glows.add(r+Math.cos(n)*(c-2.5)*.36,t.pos.y+1.05-Math.abs(c-2.5)*.03,a-Math.sin(n)*(c-2.5)*.36,We[(c+e)%6],.17)}const qu="せなくま美術館の",lo="メリークリスマス！",K1=qu+lo,Ph='"M PLUS Rounded 1c", sans-serif';function J1(i){const t=document.createElement("canvas");t.width=2048,t.height=440;const e=new di(t);e.colorSpace=Te,e.anisotropy=i.tex.wreath.anisotropy;const n=()=>{Q1(t),e.needsUpdate=!0};n();const s=new ne(new be(10.4,10.4*440/2048),new Dn({map:e,transparent:!0,alphaTest:.3}));s.position.set(0,6.95,Qt.zBack+.68),i.scene.add(s);for(const r of[-1,1])i.glows.string([r*5,8.1,Qt.zBack+.75],[0,8.1,Qt.zBack+.75],.12,14,r>0?0:3,.22);return n}function Q1(i){const t=i.getContext("2d"),e=i.width,n=i.height;t.clearRect(0,0,e,n),t.fillStyle="#a01c2a";for(const h of[-1,1]){const u=h<0?0:e;t.beginPath(),t.moveTo(u+h*-190,120),t.lineTo(u,120),t.lineTo(u+h*-70,265),t.lineTo(u,410),t.lineTo(u+h*-190,410),t.closePath(),t.fill()}const s=(h,u,f,d,m)=>{t.beginPath(),t.roundRect(h,u,f,d,m)};t.fillStyle="#d9303c",s(110,46,e-220,336,44),t.fill(),t.fillStyle="#1b6a3e",s(130,66,e-260,296,32),t.fill(),t.strokeStyle="#ffd98a",t.lineWidth=7,s(146,82,e-292,264,22),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(104,74),t.quadraticCurveTo(104,22,156,24),t.lineTo(e-156,24),t.quadraticCurveTo(e-104,22,e-104,74);let r=e-104;for(let h=0;r>104;h++){const u=74+h*37%60,f=Math.max(104,r-u);t.quadraticCurveTo((r+f)/2,98+h*53%34,f,70),r=f}t.closePath(),t.fill(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font=`800 58px ${Ph}`,t.fillStyle="#ffe9a8",t.fillText(`★  ${qu}  ★`,e/2,142);let a=156;for(;a>60&&(t.font=`800 ${a}px ${Ph}`,!(t.measureText(lo).width<=e-420));a-=4);const o=["#e0303c","#e79a12","#2f8fd8","#2f9a57","#e0559a","#8a56cc"];let c=e/2-t.measureText(lo).width/2;t.textAlign="left";let l=0;for(const h of lo){const u=t.measureText(h).width;t.strokeStyle="#ffffff",t.lineWidth=a*.2,t.strokeText(h,c,252),t.fillStyle=o[l++%o.length],t.fillText(h,c,252),c+=u}}const Lh="🎄 メリークリスマス！ 🎄",tv=K1;function ev(i,t,e){let n=0,s=1;for(const[r,a,o,c]of[[t.x,e.x,i.minX-ci,i.maxX+ci],[t.y,e.y,-1,i.maxY+ci+1],[t.z,e.z,i.minZ-ci,i.maxZ+ci]]){const l=a-r;if(Math.abs(l)<1e-6){if(r<o||r>c)return!1;continue}const h=(o-r)/l,u=(c-r)/l;n=Math.max(n,Math.min(h,u)),s=Math.min(s,Math.max(h,u))}return n<=s}function nv(i,t,e,n,s,r){const a=new gc(i),o={scene:i,camera:t,tex:e,hall:new Tn(6.5),stage:new Tn(6.5),glows:new Ou,blockers:[],things:[],tick:[],burst:(p,M,_,v)=>a.burst(p,M,_,v)},c=I1(o,n.got.size+n.rest().length);B1(o),k1(o),H1(o),W1(o),X1(o),y1(o);const l=b1(o);w1(o),A1(o),R1(o),L1(o),Z1(o,s);const h=J1(o);o.hall.build(i),o.stage.build(i),o.glows.build(i);const u=o.glows.uniforms.uScale,f=N1(i,u),d=F1(i,e,a),m=new Y1(i,e,n,c,a),x=new P,g=[...o.blockers,...r,...$1];return{blockers:o.blockers,avoid:o.blockers.map(p=>({x:[p.minX-.8,p.maxX+.8],z:[p.minZ-.8,p.maxZ+.8]})),things:o.things,tree:c,treasures:m,update:(p,M)=>{o.glows.update(p,u.value);for(const _ of o.tick)_(p,M);f(p),d.update(p,M),m.update(p,M),a.update(M)},seeThrough:p=>{m.giveWay(t.position,p);const M=!!p&&g.some(_=>ev(_,t.position,p));mh(M),p&&M?ur.value.copy(p).applyMatrix4(t.matrixWorldInverse):ur.value.set(0,0,1)},opened:p=>Uu(x.copy(p).applyMatrix4(t.matrixWorldInverse)),warmUp:p=>{for(const M of[!0,!1])mh(M),p.compile(i,t)},resize:p=>{u.value=p/2/Math.tan(Ae.degToRad(t.fov/2))},redrawBanner:h,cakeDancing:l.dancing,burst:o.burst,launchSanta:d.launch,santaFlying:d.flying}}const Ih={floor:"tex_floor.jpg",rug:"xmas/tex_rug.png",wallLower:"xmas/tex_wall_lower.jpg",wallUpper:"xmas/tex_wall_upper.jpg",ceiling:"xmas/tex_ceiling.jpg",skylight:"xmas/tex_skylight.jpg",door:"xmas/tex_door.png",doorSide:"xmas/tex_door_side.png",window:"xmas/tex_window.png",carpet:"xmas/tex_carpet.jpg",emblem:"xmas/glass_emblem.png",charSenakuma:"xmas/char_senakuma.png",charPotato:"xmas/char_potato.png",charCurator:"xmas/char_curator.png",charRabbit:"xmas/char_rabbit.png",charChick:"xmas/char_chick.png",charSanta:"xmas/char_santa.png",charReindeer:"xmas/char_reindeer.png",charSnowman:"xmas/char_snowman.png",brick:"xmas/tex_brick.jpg",wreath:"xmas/wreath.png",stockings:"xmas/stockings.png",ornaments:"xmas/ornaments.png",sleigh1:"xmas/sleigh1.png",sleigh2:"xmas/sleigh2.png"},iv=["floor","wallLower","wallUpper","ceiling","carpet","brick"],sv=["charSenakuma","charPotato","charCurator","charRabbit","charChick","charSanta","charReindeer","charSnowman"];async function Yu(i,t){const e=await Hu(()=>i.loadAsync(t));return e.colorSpace=Te,e}async function rv(i,t){const e=new Su(i),n={};return await Promise.all(Object.keys(Ih).map(async s=>{const r=await Yu(e,`assets/${Ih[s]}`);r.anisotropy=t,iv.includes(s)&&(r.wrapS=r.wrapT=ir),sv.includes(s)&&(r.magFilter=Ze,r.minFilter=Ze,r.generateMipmaps=!1),n[s]=r})),n}const Cn=i=>document.getElementById(i);class ov{constructor(t,e,n=s=>s){it(this,"state","closed");it(this,"root",Cn("viewer"));it(this,"zoomed",Cn("zoomed"));it(this,"img",Cn("zimg"));it(this,"band",Cn("band"));it(this,"course",Cn("course"));it(this,"ttl",Cn("ttl"));it(this,"face",Cn("face"));it(this,"vhint",Cn("vhint"));it(this,"current");it(this,"lastTap",0);it(this,"lastKeyAt",-1e9);this.camera=t,this.getTime=e,this.resolveAsset=n,Cn("backdrop").addEventListener("pointerup",()=>this.tap()),this.zoomed.addEventListener("pointerup",()=>this.tap()),Cn("close").addEventListener("pointerup",s=>{s.stopPropagation(),this.close()}),window.addEventListener("keydown",s=>{this.state!=="closed"&&(s.code!=="Escape"&&s.code!=="Space"&&s.code!=="Enter"||(this.lastKeyAt=performance.now(),s.code==="Escape"?this.close():this.tap()))}),window.addEventListener("resize",()=>{this.current&&this.isOpen&&(this.zoomed.style.transform=this.fit(this.current).center)})}get isOpen(){return this.state!=="closed"}get blocksInput(){return this.isOpen||performance.now()-this.lastKeyAt<250}open(t,e){if(this.state!=="closed")return;this.state="zooming",this.current=t;const n=this.getTime();t.burst((e==null?void 0:e.x)??.5,(e==null?void 0:e.y)??.5,.06,n),re.play("warp");const s=window.innerWidth,r=window.innerHeight,a=t.slot.pos.clone().project(this.camera),o=new P().crossVectors(t.slot.normal,new P(0,1,0)).normalize(),c=t.slot.pos.clone().addScaledVector(o,t.width/2).project(this.camera),l=(a.x+1)/2*s,h=(1-a.y)/2*r,u=Math.max(20,Math.abs(c.x-a.x)*s),{w:f}=this.fit(t),d=!t.revealed&&!!t.card;this.img.src=d?t.card.toDataURL():this.pictureSrc(t),this.img.alt=t.painting.title??"",this.img.classList.remove("flip"),this.root.hidden=!1,this.root.classList.remove("open"),this.band.classList.remove("on"),this.face.classList.remove("on"),this.zoomed.classList.remove("shake"),this.zoomed.style.transition="none";const m=u/f;this.zoomed.style.transform=`translate(calc(-50% + ${l-s/2}px), calc(-50% + ${h-r/2-8}px)) scale(${m})`,this.vhint.textContent="",requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.zoomed.style.transition="",!(this.current!==t||!this.isOpen)&&(this.root.classList.add("open"),this.zoomed.style.transform=this.fit(t).center,window.setTimeout(()=>{this.state!=="zooming"||this.current!==t||(d?(this.state="title",this.vhint.textContent="タップすると えが みられるよ"):this.showPicture())},720))})})}fit(t){const e=window.innerWidth,n=window.innerHeight,s=t.texture.image,r=Math.min(e*.86,1e3),a=n<480?76:112,o=Math.min(n*.62,n-a-8-36),c=Math.min(r/s.width,o/s.height),l=Math.round(s.width*c),h=Math.round(s.height*c);this.img.width=l,this.img.height=h,this.img.style.width=`${l}px`,this.img.style.height=`${h}px`;const u=Math.min(-16,n/2-a-h/2-18);return{w:l,center:`translate(-50%, calc(-50% + ${u}px)) scale(1)`}}pictureSrc(t){const e=t.texture.image;return e instanceof HTMLImageElement?e.src:e.toDataURL()}tap(){var e;const t=performance.now();if(!(t-this.lastTap<250))switch(this.lastTap=t,this.state){case"title":this.reveal();break;case"shown":(e=this.current)!=null&&e.hasImage?this.laugh():this.close();break;case"laughed":this.close();break}}reveal(){const t=this.current;t&&(this.state="revealing",re.play("chime"),this.vhint.textContent="",this.img.classList.add("flip"),window.setTimeout(()=>{this.state!=="revealing"||this.current!==t||(t.reveal(),t.burst(.5,.5,.05,this.getTime()),this.img.src=this.pictureSrc(t),this.img.classList.remove("flip"),this.showPicture())},240))}showPicture(){if(!this.current)return;this.state="shown";const t=this.current.painting,e=t.title??(this.current.hasImage?"（むだい）":"じゅんびちゅう");this.course.textContent=`さくひん No.${t.no}`,this.ttl.innerHTML=`<span class="star">🍟</span>${av(e)}<span class="star">🍟</span>`,this.band.classList.add("on"),this.current.hasImage?this.vhint.textContent="もういちど タップすると…？":this.vhint.textContent="タップして とじる"}laugh(){if(!this.current)return;this.state="laughed";const t=this.current.painting;t.laugh?re.clip(this.resolveAsset(`assets/paintings/${t.laugh}`)):re.play("pop"),this.face.classList.add("on"),this.zoomed.classList.add("shake"),this.current.burst(.5,.5,.05,this.getTime());const e=window.innerHeight;for(let n=0;n<7;n++){const s=document.createElement("div");s.className="lol",s.textContent=n%2?"ｗｗｗ":"あはは",s.style.left=`${10+Math.random()*70}vw`,s.style.top=`${e*.55+Math.random()*e*.2}px`,s.style.fontSize=`${22+Math.random()*18}px`,s.style.setProperty("--rot",`${(Math.random()-.5)*30}deg`),s.style.animationDelay=`${n*.14}s`,this.root.appendChild(s),window.setTimeout(()=>s.remove(),1900+n*140)}this.vhint.textContent=t.laugh?"タップして とじる":"（わらいごえは まだ じゅんびちゅう）タップして とじる"}close(){if(this.state==="closed")return;this.state="closed",re.stopClip(),re.play("back"),this.root.classList.remove("open"),this.band.classList.remove("on"),this.face.classList.remove("on"),this.img.classList.remove("flip"),this.zoomed.style.transform="translate(-50%, -50%) scale(0.2)";const t=this.current;window.setTimeout(()=>{this.state==="closed"&&this.current===t&&(this.root.hidden=!0,this.current=void 0)},450)}}function av(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}const Dh=["#ff5a50","#ffc84a","#5fe08a","#6fb4ff","#ff8cc4"];function cv(i,t){const e=(a,o="")=>{const c=document.createElement("div");return c.className=a,c.setAttribute("aria-hidden","true"),c.innerHTML=o,i.prepend(c),c};e("snow far"),e("snow near");const n=[],s=[];for(let a=0;a<4;a++){const o=a*250;n.push(`M${o} 4 Q${o+125} 62 ${o+250} 4`);for(let c=0;c<7;c++){const l=(c+.5)/7,h=a*7+c;s.push(`<circle class="b${h%2}" cx="${(o+l*250).toFixed(1)}" cy="${(4+116*l*(1-l)+9).toFixed(1)}" r="8" fill="${Dh[h%Dh.length]}"/>`)}}e("lights",`<svg viewBox="0 0 1000 60" preserveAspectRatio="xMidYMin slice"><path d="${n.join("")}" fill="none" stroke="#1d5b38" stroke-width="4"/>${s.join("")}</svg>`);const r=dx("gallery");e("baubles",r.map((a,o)=>`<i class="${t.has(a)?"got":""}" style="--i:${o}"><b style="background-position-x:${(o/(r.length-1)*100).toFixed(2)}%"></b></i>`).join(""))}const Pe=i=>document.getElementById(i);async function lv(){const i=Promise.race([Promise.all([document.fonts.load('800 32px "M PLUS Rounded 1c"'),document.fonts.load('700 32px "M PLUS Rounded 1c"')]),new Promise(K=>setTimeout(K,2500))]),t=Lu();cv(Pe("title"),t);const e=Pe("gl"),n=new h_({canvas:e,antialias:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setSize(window.innerWidth,window.innerHeight),n.outputColorSpace=Te;const s=new u_;s.background=new Yt(1915696);const r=new on(58,window.innerWidth/window.innerHeight,.1,120);s.add(new j_(16772306,10914428,1.6));const a=new Q_(16773340,.7);a.position.set(6,14,18),s.add(a),s.add(new tx(16771542,.4));const o=Pe("enter"),c=new yu,l=window.__ASSET_MAP,h=K=>(l==null?void 0:l[K])??K;l&&c.setURLModifier(h),c.onProgress=(K,_t,zt)=>{o.textContent=`よみこみちゅう… ${Math.round(_t/Math.max(1,zt)*100)}%`};const u=n.capabilities.getMaxAnisotropy(),[f,d]=await Promise.all([rv(c,u),Hu(async()=>{const K=await fetch(h("assets/paintings/manifest.json"));if(K.status>=500)throw new Error(`manifest.json: ${K.status}`);return K.ok?await K.json():void 0}).catch(()=>{})]),m=Zx(d),x=m.map(K=>K.title??"").join("")+"さくひんNo.0123456789？どんなえかな（むだい）"+tv+"★",g=document.fonts.load('800 32px "M PLUS Rounded 1c"',x).catch(()=>[]),p=Nx(s,f),M=new Bx(t),_=nv(s,r,f,M,p.slots.slice(m.length),p.pillars);p.blockers.push(..._.blockers),_.resize(n.domElement.height);const v=new Su(c),C=await Promise.all(m.map(async(K,_t)=>{if(!K.image||_t>=p.slots.length)return null;try{const zt=await Yu(v,`assets/paintings/${K.image}`);return zt.anisotropy=u,zt}catch{return console.warn(`絵が読めませんでした: ${K.image}`),null}}));await Promise.race([Promise.all([i,g]),new Promise(K=>setTimeout(K,3e3))]),_.redrawBanner();const E=[];m.forEach((K,_t)=>{const zt=p.slots[_t];if(!zt){_t===p.slots.length&&console.warn(`額を掛ける場所は ${p.slots.length} か所までです。No.${K.no} 以降は表示されません`);return}const ie=C[_t],Ut=new s1(zt,K,ie??c1(K.no),!!ie);s.add(Ut.group),E.push(Ut)}),g.then(()=>{for(const K of E)K.redrawCard();_.redrawBanner()});const T=new m1(s,f.charSenakuma,p.blockers,p.heightAt),R=[..._.avoid,...[-1,1].map(K=>({x:[K*Je.x-.9,K*Je.x+.9],z:[Je.z0-.7,Je.z1+.7]}))],w=[{sheet:f.charPotato,hello:"メリークリスマス！ サンタポテトだよ！",spec:{name:"ポテトくん",cellHeight:1.75,speed:1.7,zones:[{x:[-3.6,8.5],z:[8.2,13.2]}],start:[2.9,12.6]}},{sheet:f.charCurator,hello:"メリークリスマス！ とくべつな よるに ようこそ",spec:{name:"くまの学芸員",cellHeight:2,speed:1.3,zones:[{x:[-10.5,10.5],z:[-13.4,-9.2]}],start:[3.6,-11.8]}},{sheet:f.charRabbit,hello:"メリークリスマス〜！ ゆきの えを かいてるの",spec:{name:"うさぎの絵かき",cellHeight:1.95,speed:2,zones:[{x:[-9.2,-1.8],z:[-5.2,7.5]}],start:[-3.4,-1.4]}},{sheet:f.charChick,hello:"ぴよ！ メリー ピヨスマス！",spec:{name:"ひよこ",cellHeight:1.4,speed:2.3,zones:[{x:[1.8,9.2],z:[-5.2,7.5]}],start:[3.8,-.6]}},{sheet:f.charSanta,hello:"ホッホッホ！ メリークリスマス！",spec:{name:"サンタさん",cellHeight:2.15,speed:1.4,zones:[{x:[-5,5],z:[-1.5,8.6]}],start:[3.5,7.4]}},{sheet:f.charReindeer,hello:"シャンシャン♪ こんやは いそがしいよ〜",spec:{name:"トナカイ",cellHeight:1.95,speed:1.9,zones:[{x:[3.4,9.3],z:[-3,8]}],start:[4.6,5.6]}},{sheet:f.charSnowman,hello:"メリークリスマス！ だんろは ちょっと にがて…",spec:{name:"ゆきだるま",cellHeight:1.9,speed:1.2,zones:[{x:[-9.3,-1.6],z:[7.4,13]}],start:[-3.3,10.6]}}],y=w.map(({spec:K,sheet:_t})=>new _1(s,_t,{...K,avoid:R},p.blockers,p.heightAt)),L=new Yx(Pe("joy"),Pe("joy-base"),Pe("joy-knob"),Pe("orbit"),Pe("btn-jump"),Pe("btn-look"),{isBlocked:()=>G.blocksInput,tapArea:e}),V=new ex;let z=0;const G=new ov(r,()=>z,h),W=Pe("toast");let X=0;const D=(K,_t=1400)=>{W.textContent=K,W.style.opacity="1",window.clearTimeout(X),X=window.setTimeout(()=>W.style.opacity="0",_t)},O=Pe("app"),j=y.map(()=>new xa(O)),Q=new xa(O),nt=_.things.map(()=>new xa(O)),pt=new Set;let wt=-1;const q=K=>{if(!pt.has(K))return`🎄 ${w[K].hello}`;const _t=M.hint(K);return _t?`💡 ${_t}`:"🌟 ツリーの ほしが ひかったね！ ありがとう！"},st=(K,_t=-1,zt=1)=>{y.forEach((ie,Ut)=>{Ut!==_t&&ie.cheer(T.pos)&&Ut%zt===0&&j[Ut].say(K,z,2.2)})},Mt=K=>{const _t=y[K];if(_t.cheering)return;const zt=q(K),ie=!pt.has(K);pt.add(K);const Ut=wt<0&&pt.size===3;if(Ut&&(wt=K),!Ut){_t.cheer(T.pos)&&(re.play("cheer"),j[K].say(zt,z,ie?2.8:4));return}const Re=()=>{_.burst(_t.pos.x,_t.pos.y+.6,_t.pos.z,150),re.play("fanfare"),D(Lh,2600),st("🎉 メリークリスマス！",K)};_t.cheer(T.pos,!0,Re)&&(re.play("boing"),_.burst(_t.pos.x,_t.pos.y+.4,_t.pos.z,50),j[K].say("🎄 せなくまさん メリークリスマ〜ス！！",z,5,!0))},lt=K=>{const _t=_.things[K].touch(z);_t&&nt[K].say(_t.text,z,_t.seconds)},Pt=()=>{T.hop(),Q.say("メリークリスマス！",z,1.8)},kt=K=>K.kind==="npc"?Mt(K.i):lt(K.i),Ot=2.2,te=1.2,tt=()=>{let K=null,_t=Ot;return y.forEach((zt,ie)=>{const Ut=Math.hypot(zt.pos.x-T.pos.x,zt.pos.z-T.pos.z);Ut<_t&&Math.abs(zt.pos.y-T.pos.y)<1.2&&(_t=Ut,K={kind:"npc",i:ie})}),K||(_t=te,_.things.forEach((zt,ie)=>{const Ut=x1(zt.box,T.pos.x,T.pos.z);Ut<_t&&T.pos.y>zt.floor-.3&&(_t=Ut,K={kind:"thing",i:ie})}),K)},ct=Pe("hunt"),I=()=>{ct.textContent=`🎄 ${M.got.size} / ${cn.length}`};I();const At=new yx(r);let rt=-1;const yt=K=>{var Ut;if(!M.take(K))return;const{isNew:_t,gotStar:zt}=_x(K);re.play("ornament"),T.hop();const ie=((Ut=fx(K))==null?void 0:Ut.name)??"";D(`${_t?"✨ あたらしい オーナメント！":"✨ オーナメントを みつけた！"} 「${ie}」`,2400),_.treasures.collect(K,()=>{I(),ct.classList.remove("pop"),ct.offsetWidth,ct.classList.add("pop"),M.done&&(rt=z+.5),zt&&window.setTimeout(()=>D("25しゅるい ぜんぶ そろった！ ポータルの ツリーに 星が ともったよ",5200),9500)})},ut=()=>{rt=-1,At.play([{t:.9,pos:[3.6,2.6,12.6],look:[0,4.6,ze.z]},{t:6.4,pos:[-3.4,3.4,12.2],look:[0,5.6,ze.z]}]),window.setTimeout(()=>{_.tree.lightStar(),re.playFinale(),D("🌟 ツリーの ほしが ひかったよ！ メリークリスマス！ 🌟",5e3),_.launchSanta();for(let K=0;K<6;K++)window.setTimeout(()=>{const _t=K/6*Math.PI*2;_.burst(ze.x+Math.cos(_t)*2.2,K%2?6.4:4.2,ze.z+Math.sin(_t)*2.2,60)},K*420);st("🎉 メリークリスマス！",-1,3),T.hop()},1e3)},Gt=Pe("btn-look"),St=Pe("hint"),A=Pe("sign"),S=Pe("btn-mute"),H=K=>{S.textContent=K?"🔇":"🔊"};H(re.muted),re.onMute=H,S.addEventListener("pointerup",()=>{H(re.toggleMute()),re.play("click")}),Pe("btn-full").addEventListener("pointerup",()=>{var K,_t;re.play("click"),document.fullscreenElement?document.exitFullscreen():(_t=(K=document.documentElement).requestFullscreen)==null||_t.call(K)}),Pe("btn-home").addEventListener("pointerup",()=>{re.play("click"),window.location.href="../"});let $=0;const J=new P,Y=new P,Ct=new P,ft=6.2,bt=3,Kt=ft*.25,ht=[-1,1].map(K=>({minX:K*Je.x-Je.thick/2,maxX:K*Je.x+Je.thick/2,minZ:Je.z0,maxZ:Je.z1})),Et=(K,_t,zt,ie=!1)=>{_t&&zt>1.5&&($=Xx($,_t.x,_t.z,K)),Y.set(T.pos.x,T.pos.y+1.4,T.pos.z);const Ut=new P(Math.sin($)*ft,bt-1.4,Math.cos($)*ft),Re=.45;let oe=1;const b=(U,ot,vt,Rt)=>{U>1e-6?oe=Math.min(oe,(Rt-Re-ot)/U):U<-1e-6&&(oe=Math.min(oe,(vt+Re-ot)/U))};b(Ut.x,Y.x,-13,Qt.halfW),b(Ut.z,Y.z,Qt.zBack,Qt.zFront),b(Ut.y,Y.y,0,Qt.ceil);const F=fh(Y.x,Y.z,Ut.x,Ut.z,ht,.35);oe=Ae.clamp(Math.min(oe,F),Kt/ft,1);const k=Y.clone().addScaledVector(Ut,oe);if(F<oe&&(k.x=Y.x+Ut.x*F,k.z=Y.z+Ut.z*F),oe<.6&&(k.y=Math.min(k.y+(.6-oe)*4.5,Qt.ceil-.5)),k.x=Ae.clamp(k.x,-13+.35,Qt.halfW-.35),k.z=Ae.clamp(k.z,Qt.zBack+.35,Qt.zFront-.35),k.y=Ae.clamp(k.y,.6,Qt.ceil-.35),ie)J.copy(k);else{const U=fh(Y.x,Y.z,J.x-Y.x,J.z-Y.z,ht,.1)<1;J.lerp(k,Math.min(1,K*(U?16:6)))}const B=Math.max(0,1-Math.hypot(J.x-Y.x,J.z-Y.z)/Kt);Ct.set(Y.x-Math.sin($)*1.3*B,Y.y-.8*B,Y.z-Math.cos($)*1.3*B),At.apply(K,J,Ct)};Et(0,null,999,!0);const Dt=new nx,Bt=new at,Tt=(K,_t)=>{Bt.set(K/window.innerWidth*2-1,-(_t/window.innerHeight)*2+1),Dt.setFromCamera(Bt,r);const zt=Dt.intersectObjects(E.map(Ut=>Ut.canvas),!1);return zt.length===0?null:{hp:zt[0].object.userData.hung,uv:zt[0].uv??new at(.5,.5),distance:zt[0].distance}},ee=4.2,Xt=y.map(K=>K.pixel.sprite),pe=40,N=new P,mt=K=>Dt.intersectObject(K,!1).filter(_t=>!_.opened(_t.point)),Z=(K,_t,zt)=>{Bt.set(K/window.innerWidth*2-1,-(_t/window.innerHeight)*2+1),Dt.setFromCamera(Bt,r);let ie=null;const Ut=(oe,b)=>{b.length>0&&(!ie||b[0].distance<ie.distance)&&(ie={target:oe,distance:b[0].distance})};if(Xt.forEach((oe,b)=>Ut({kind:"npc",i:b},Dt.intersectObject(oe,!1))),_.things.forEach((oe,b)=>Ut({kind:"thing",i:b},mt(oe.object))),ie||(Ut("player",Dt.intersectObject(T.pixel.sprite,!1)),ie||!zt))return ie;let Re=1;return y.forEach((oe,b)=>{N.set(oe.pos.x,oe.headY,oe.pos.z).project(r);const F=(1-N.y)/2*window.innerHeight;N.set(oe.pos.x,oe.pos.y,oe.pos.z).project(r);const k=(1-N.y)/2*window.innerHeight;N.set(oe.pos.x,(oe.pos.y+oe.headY)/2,oe.pos.z);const B=r.position.distanceTo(N);if(N.project(r),N.z>1)return;const ot=Math.hypot((N.x+1)/2*window.innerWidth-K,(1-N.y)/2*window.innerHeight-_t)/Math.max(pe,Math.abs(k-F)*.7);ot<Re&&(Re=ot,ie={target:{kind:"npc",i:b},distance:B})}),ie},et=(K,_t)=>{Bt.set(K/window.innerWidth*2-1,-(_t/window.innerHeight)*2+1),Dt.setFromCamera(Bt,r);const zt=Math.min(..._.things.map(ie=>{var Ut;return((Ut=mt(ie.object)[0])==null?void 0:Ut.distance)??1/0}));for(const{id:ie,object:Ut}of _.treasures.targets()){const Re=Dt.intersectObject(Ut,!1)[0];if(Re&&Re.distance<zt)return cn.find(oe=>oe.id===ie)}};_.warmUp(n),o.disabled=!1,o.textContent="びじゅつかんに はいる";let dt=!1;o.addEventListener("click",()=>{dt||(dt=!0,re.unlock(),re.play("door"),re.startMusic(),Pe("title").classList.add("off"),$=0,qe||At.play([{t:0,pos:[0,7.4,11.4],look:[0,7.9,ze.z]},{t:1.5,pos:[0,6.2,13.2],look:[0,6.2,ze.z]}]),Et(0,null,999,!0),window.setTimeout(()=>St.style.opacity="0",9e3),window.setTimeout(()=>D(Lh,2400),500),window.setTimeout(()=>D("かくれた オーナメントを 8こ さがして、ツリーに かざろう！",4200),3600))}),window.addEventListener("resize",()=>{n.setSize(window.innerWidth,window.innerHeight),r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),_.resize(n.domElement.height)});let gt=n.getPixelRatio();const Ht={time:-4,frames:0},ye=K=>{gt<=1||K>.5||(Ht.time+=K,Ht.time>0&&(Ht.frames+=1),!(Ht.time<3)&&(Ht.frames/Ht.time<25?(gt=Math.max(1,gt-.5),n.setPixelRatio(gt),_.resize(n.domElement.height),Ht.time=-1):Ht.time=0,Ht.frames=0))},Ee={lastTap:"",taps:0,frames:0,pos:T.pos,facing:T.facing,sprite:T.pixel,npcs:y,camYaw:()=>$,started:()=>dt,grounded:()=>T.grounded,screen:(K,_t,zt)=>{const ie=new P(K,_t,zt).project(r);return[(ie.x+1)/2*window.innerWidth,(1-ie.y)/2*window.innerHeight]},party:()=>({talked:pt.size,megaNpc:wt,cakeDancing:_.cakeDancing(),santaFlying:_.santaFlying(),cheering:y.map(K=>K.cheering),bubbles:j.map(K=>K.text),playerBubble:Q.text,things:Object.fromEntries(_.things.map((K,_t)=>[K.id,nt[_t].text]))}),hunt:()=>({got:[...M.got],done:M.done}),spots:cn,things:_.things,cinema:At,blockers:p.blockers,heightAt:p.heightAt};window.__gallery=Ee;const he=new Wx,Be=new P,un=new P(0,0,-1),gr=new P,_r=[T,...y],On=new P;let zn=null,Kn=null,ws="";const mi=()=>{const K=V.getDelta(),_t=Math.min(.1,K);dt&&ye(K),z+=_t,Ee.frames+=1;const zt=L.poll(_t);if(dt&&!G.isOpen){$+=zt.orbitDelta;const Ut=he.resolve(zt.stickX,zt.stickY,$,zt.orbitDelta!==0);Be.set(Ut.x,0,Ut.z);const Re=Be.lengthSq()>.0025;(Re||zt.jumpPressed||zt.orbitDelta!==0)&&At.skip(),T.update(_t,{mx:Be.x,mz:Be.z,jump:zt.jumpPressed}),Et(_t,Re?Be:null,zt.sinceOrbit);let oe=null,b=ee;for(const B of E){const U=B.update(z,T.pos);U<b&&(b=U,oe=B)}zn=oe,Kn=zn?null:tt();const F=zn?"みる":Kn?Kn.kind==="npc"?"はなす":"さわる":"";F!==ws&&(ws=F,Gt.classList.toggle("on",F!==""),F&&(Gt.textContent=F));const k=M.touching(T.pos);if(k&&yt(k.id),rt>=0&&z>=rt&&ut(),zt.lookPressed&&(zn?G.open(zn):Kn&&kt(Kn)),zt.tap){const B=Tt(zt.tap.x,zt.tap.y),U=Z(zt.tap.x,zt.tap.y,!B||B.hp.slot.pos.distanceTo(T.pos)>ee),ot=et(zt.tap.x,zt.tap.y);Ee.taps+=1,Ee.lastTap=ot?"ornament":U&&(!B||U.distance<B.distance)?U.target==="player"?"player":U.target.kind==="npc"?`npc${U.target.i}`:_.things[U.target.i].id:B?"painting":"none",ot?zu(ot,T.pos)<zx?yt(ot.id):D("✨ なにか ひかってる… ちかづいてみよう"):U&&(!B||U.distance<B.distance)?U.target==="player"?Pt():kt(U.target):B&&(B.hp.slot.pos.distanceTo(T.pos)<=ee?G.open(B.hp,B.uv):(B.hp.burst(B.uv.x,B.uv.y,.03,z),D("もっと ちかづいてね")))}A.textContent=T.pos.y>Qt.stage-.2?"とくべつ展示ステージ":"てんじホール"}else{for(const Ut of E)Ut.update(z,T.pos);dt||($+=_t*.08,Et(_t,null,999))}for(const Ut of y)Ut.update(_t,T.pos);_.update(z,_t),r.updateMatrixWorld(),_.seeThrough(dt&&!At.playing?On.set(T.pos.x,T.pos.y+1.1,T.pos.z):null),y.forEach((Ut,Re)=>j[Re].update(z,Ut.pos.x,Ut.headY,Ut.pos.z,r)),Q.update(z,T.pos.x,T.pos.y+2.2,T.pos.z,r),_.things.forEach((Ut,Re)=>nt[Re].update(z,...Ut.bubble,r)),un.set(Ct.x-r.position.x,0,Ct.z-r.position.z).normalize();const ie=1.7*Ae.smoothstep(-r.getWorldDirection(gr).y,.45,.75);for(const Ut of _r)Ut.render(un),Ut.pixel.nearer(r.position,ie);n.render(s,r),requestAnimationFrame(mi)};mi()}lv().catch(i=>{console.error(i),document.documentElement.classList.add("failed")});
