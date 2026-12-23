var Wu=Object.defineProperty;var Xu=(i,t,e)=>t in i?Wu(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var it=(i,t,e)=>Xu(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _c="170",qu=0,Hc=1,Yu=2,Ph=1,$u=2,qn=3,fi=0,Qe=1,ln=2,hi=0,Ri=1,er=2,Vc=3,Wc=4,Lh=5,wi=100,Zu=101,ju=102,Ku=103,Ju=104,Qu=200,Ih=201,tf=202,ef=203,Sa=204,ho=205,nf=206,sf=207,rf=208,of=209,af=210,cf=211,lf=212,hf=213,uf=214,ba=0,Ea=1,wa=2,fs=3,Ta=4,Aa=5,Ca=6,Ra=7,So=0,ff=1,df=2,ui=0,pf=1,mf=2,gf=3,_f=4,xf=5,vf=6,Mf=7,Dh=300,ds=301,ps=302,Pa=303,La=304,bo=306,nr=1e3,Ai=1001,Ia=1002,Ze=1003,yf=1004,xr=1005,In=1006,Io=1007,Ci=1008,Zn=1009,Uh=1010,Nh=1011,ir=1012,xc=1013,Pi=1014,Dn=1015,fr=1016,vc=1017,Mc=1018,ms=1020,Fh=35902,Oh=1021,zh=1022,Tn=1023,Bh=1024,kh=1025,hs=1026,gs=1027,yc=1028,Sc=1029,Gh=1030,bc=1031,Ec=1033,eo=33776,no=33777,io=33778,so=33779,Da=35840,Ua=35841,Na=35842,Fa=35843,Oa=36196,za=37492,Ba=37496,ka=37808,Ga=37809,Ha=37810,Va=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,$a=37816,Za=37817,ja=37818,Ka=37819,Ja=37820,Qa=37821,ro=36492,tc=36494,ec=36495,Hh=36283,nc=36284,ic=36285,sc=36286,Sf=3200,bf=3201,wc=0,Ef=1,ai="",Te="srgb",vs="srgb-linear",Eo="linear",me="srgb",ki=7680,Xc=519,wf=512,Tf=513,Af=514,Vh=515,Cf=516,Rf=517,Pf=518,Lf=519,rc=35044,qc="300 es",Yn=2e3,uo=2001;class Ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yc=1234567;const $s=Math.PI/180,sr=180/Math.PI;function Un(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ze(i,t,e){return Math.max(t,Math.min(e,i))}function Tc(i,t){return(i%t+t)%t}function If(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Df(i,t,e){return i!==t?(e-i)/(t-i):0}function Zs(i,t,e){return(1-e)*i+e*t}function Uf(i,t,e,n){return Zs(i,t,1-Math.exp(-e*n))}function Nf(i,t=1){return t-Math.abs(Tc(i,t*2)-t)}function Ff(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Of(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bf(i,t){return i+Math.random()*(t-i)}function kf(i){return i*(.5-Math.random())}function Gf(i){i!==void 0&&(Yc=i);let t=Yc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hf(i){return i*$s}function Vf(i){return i*sr}function Wf(i){return(i&i-1)===0&&i!==0}function Xf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ae={DEG2RAD:$s,RAD2DEG:sr,generateUUID:Un,clamp:ze,euclideanModulo:Tc,mapLinear:If,inverseLerp:Df,lerp:Zs,damp:Uf,pingpong:Nf,smoothstep:Ff,smootherstep:Of,randInt:zf,randFloat:Bf,randFloatSpread:kf,seededRandom:Gf,degToRad:Hf,radToDeg:Vf,isPowerOfTwo:Wf,ceilPowerOfTwo:Xf,floorPowerOfTwo:qf,setQuaternionFromProperEuler:Yf,normalize:pe,denormalize:wn};class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qt{constructor(t,e,n,s,r,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],g=s[0],m=s[3],p=s[6],y=s[1],x=s[4],v=s[7],C=s[2],w=s[5],T=s[8];return r[0]=o*g+a*y+c*C,r[3]=o*m+a*x+c*w,r[6]=o*p+a*v+c*T,r[1]=l*g+h*y+u*C,r[4]=l*m+h*x+u*w,r[7]=l*p+h*v+u*T,r[2]=f*g+d*y+_*C,r[5]=f*m+d*x+_*w,r[8]=f*p+d*v+_*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,_=e*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Do.makeScale(t,e)),this}rotate(t){return this.premultiply(Do.makeRotation(-t)),this}translate(t,e){return this.premultiply(Do.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Do=new qt;function Wh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){const i=rr("canvas");return i.style.display="block",i}const $c={};function Xs(i){i in $c||($c[i]=!0,console.warn(i))}function Zf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const le={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(i.r=us(i.r),i.g=us(i.g),i.b=us(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?Eo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Zc=[.64,.33,.3,.6,.15,.06],jc=[.2126,.7152,.0722],Kc=[.3127,.329],Jc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[vs]:{primaries:Zc,whitePoint:Kc,transfer:Eo,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:jc,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:Zc,whitePoint:Kc,transfer:me,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:jc,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}});let Gi;class Jf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Gi===void 0&&(Gi=rr("canvas")),Gi.width=t.width,Gi.height=t.height;const n=Gi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Gi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qf=0;class Xh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uo(s[o].image)):r.push(Uo(s[o]))}else r=Uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let td=0;class Ge extends Ms{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=Ai,s=Ai,r=In,o=Ci,a=Tn,c=Zn,l=Ge.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Un(),this.name="",this.source=new Xh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Dh;Ge.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,s=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],_=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(d+1)/2,C=(p+1)/2,w=(h+f)/4,T=(u+g)/4,P=(_+m)/4;return x>v&&x>C?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=w/n,r=T/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=P/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=T/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-_)/y,this.y=(u-g)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ed extends Ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Xh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Li extends ed{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qh extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nd extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ys{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=_,t[e+3]=g;return}if(u!==g||c!==f||l!==d||h!==_){let m=1-a;const p=c*f+l*d+h*_+u*g,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const C=Math.sqrt(x),w=Math.atan2(C,p*y);m=Math.sin(m*w)/C,a=Math.sin(a*w)/C}const v=a*y;if(c=c*m+f*v,l=l*m+d*v,h=h*m+_*v,u=u*m+g*v,m===1-a){const C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],_=r[o+3];return t[e]=a*_+h*u+c*d-l*f,t[e+1]=c*_+h*f+l*u-a*d,t[e+2]=l*_+h*d+a*f-c*u,t[e+3]=h*_-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u+f*d*_;break;case"YZX":this._x=f*h*u+l*d*_,this._y=l*d*u+f*h*_,this._z=l*h*_-f*d*u,this._w=l*h*u-f*d*_;break;case"XZY":this._x=f*h*u-l*d*_,this._y=l*d*u-f*h*_,this._z=l*h*_+f*d*u,this._w=l*h*u+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return No.copy(this).projectOnVector(t),this.sub(No)}reflect(t){return this.sub(No.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const No=new R,tl=new ys;class Ni{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vr.copy(n.boundingBox)),vr.applyMatrix4(t.matrixWorld),this.union(vr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(As),Mr.subVectors(this.max,As),Hi.subVectors(t.a,As),Vi.subVectors(t.b,As),Wi.subVectors(t.c,As),Qn.subVectors(Vi,Hi),ti.subVectors(Wi,Vi),mi.subVectors(Hi,Wi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-mi.z,mi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,mi.z,0,-mi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-mi.y,mi.x,0];return!Fo(e,Hi,Vi,Wi,Mr)||(e=[1,0,0,0,1,0,0,0,1],!Fo(e,Hi,Vi,Wi,Mr))?!1:(yr.crossVectors(Qn,ti),e=[yr.x,yr.y,yr.z],Fo(e,Hi,Vi,Wi,Mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gn=[new R,new R,new R,new R,new R,new R,new R,new R],yn=new R,vr=new Ni,Hi=new R,Vi=new R,Wi=new R,Qn=new R,ti=new R,mi=new R,As=new R,Mr=new R,yr=new R,gi=new R;function Fo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){gi.fromArray(i,r);const a=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const id=new Ni,Cs=new R,Oo=new R;class Fi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):id.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);const e=Cs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(Oo)),this.expandByPoint(Cs.copy(t.center).sub(Oo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Hn=new R,zo=new R,Sr=new R,ei=new R,Bo=new R,br=new R,ko=new R;class wo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),Sr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(zo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Sr),a=ei.dot(this.direction),c=-ei.dot(Sr),l=ei.lengthSq(),h=Math.abs(1-o*o);let u,f,d,_;if(h>0)if(u=o*c-a,f=o*a-c,_=r*h,u>=0)if(f>=-_)if(f<=_){const g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zo).addScaledVector(Sr,f),d}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){Bo.subVectors(e,t),br.subVectors(n,t),ko.crossVectors(Bo,br);let o=this.direction.dot(ko),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);const c=a*this.direction.dot(br.crossVectors(ei,br));if(c<0)return null;const l=a*this.direction.dot(Bo.cross(ei));if(l<0||c+l>o)return null;const h=-a*ei.dot(ko);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,_,g,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,_,g,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Xi.setFromMatrixColumn(t,0).length(),r=1/Xi.setFromMatrixColumn(t,1).length(),o=1/Xi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,_=a*h,g=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+_*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=_+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,_=l*h,g=l*u;e[0]=f+g*a,e[4]=_*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-_,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,_=l*h,g=l*u;e[0]=f-g*a,e[4]=-o*u,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,_=a*h,g=a*u;e[0]=c*h,e[4]=_*l-d,e[8]=f*l+g,e[1]=c*u,e[5]=g*l+f,e[9]=d*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,_=a*c,g=a*l;e[0]=c*h,e[4]=g-f*u,e[8]=_*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+_,e[10]=f-g*u}else if(t.order==="XZY"){const f=o*c,d=o*l,_=a*c,g=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-_,e[2]=_*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sd,t,rd)}lookAt(t,e,n){const s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ni.crossVectors(n,rn),ni.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ni.crossVectors(n,rn)),ni.normalize(),Er.crossVectors(rn,ni),s[0]=ni.x,s[4]=Er.x,s[8]=rn.x,s[1]=ni.y,s[5]=Er.y,s[9]=rn.y,s[2]=ni.z,s[6]=Er.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],g=n[6],m=n[10],p=n[14],y=n[3],x=n[7],v=n[11],C=n[15],w=s[0],T=s[4],P=s[8],E=s[12],M=s[1],L=s[5],W=s[9],z=s[13],V=s[2],X=s[6],D=s[10],B=s[14],O=s[3],K=s[7],Q=s[11],rt=s[15];return r[0]=o*w+a*M+c*V+l*O,r[4]=o*T+a*L+c*X+l*K,r[8]=o*P+a*W+c*D+l*Q,r[12]=o*E+a*z+c*B+l*rt,r[1]=h*w+u*M+f*V+d*O,r[5]=h*T+u*L+f*X+d*K,r[9]=h*P+u*W+f*D+d*Q,r[13]=h*E+u*z+f*B+d*rt,r[2]=_*w+g*M+m*V+p*O,r[6]=_*T+g*L+m*X+p*K,r[10]=_*P+g*W+m*D+p*Q,r[14]=_*E+g*z+m*B+p*rt,r[3]=y*w+x*M+v*V+C*O,r[7]=y*T+x*L+v*X+C*K,r[11]=y*P+x*W+v*D+C*Q,r[15]=y*E+x*z+v*B+C*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+g*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],_=t[12],g=t[13],m=t[14],p=t[15],y=u*m*l-g*f*l+g*c*d-a*m*d-u*c*p+a*f*p,x=_*f*l-h*m*l-_*c*d+o*m*d+h*c*p-o*f*p,v=h*g*l-_*u*l+_*a*d-o*g*d-h*a*p+o*u*p,C=_*u*c-h*g*c-_*a*f+o*g*f+h*a*m-o*u*m,w=e*y+n*x+s*v+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return t[0]=y*T,t[1]=(g*f*r-u*m*r-g*s*d+n*m*d+u*s*p-n*f*p)*T,t[2]=(a*m*r-g*c*r+g*s*l-n*m*l-a*s*p+n*c*p)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*T,t[4]=x*T,t[5]=(h*m*r-_*f*r+_*s*d-e*m*d-h*s*p+e*f*p)*T,t[6]=(_*c*r-o*m*r-_*s*l+e*m*l+o*s*p-e*c*p)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*T,t[8]=v*T,t[9]=(_*u*r-h*g*r-_*n*d+e*g*d+h*n*p-e*u*p)*T,t[10]=(o*g*r-_*a*r+_*n*l-e*g*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*T,t[12]=C*T,t[13]=(h*g*s-_*u*s+_*n*f-e*g*f-h*n*m+e*u*m)*T,t[14]=(_*a*s-o*g*s-_*n*c+e*g*c+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,_=r*u,g=o*h,m=o*u,p=a*u,y=c*l,x=c*h,v=c*u,C=n.x,w=n.y,T=n.z;return s[0]=(1-(g+p))*C,s[1]=(d+v)*C,s[2]=(_-x)*C,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(_+x)*T,s[9]=(m-y)*T,s[10]=(1-(f+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Xi.set(s[0],s[1],s[2]).length();const o=Xi.set(s[4],s[5],s[6]).length(),a=Xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);const l=1/r,h=1/o,u=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Yn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,_;if(a===Yn)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===uo)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h;let _,g;if(a===Yn)_=(o+r)*u,g=-2*u;else if(a===uo)_=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Xi=new R,Sn=new he,sd=new R(0,0,0),rd=new R(1,1,1),ni=new R,Er=new R,rn=new R,el=new he,nl=new ys;class xn{constructor(t=0,e=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return el.makeRotationFromQuaternion(t),this.setFromRotationMatrix(el,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nl.setFromEuler(this),this.setFromQuaternion(nl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Ac{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let od=0;const il=new R,qi=new ys,Vn=new he,wr=new R,Rs=new R,ad=new R,cd=new ys,sl=new R(1,0,0),rl=new R(0,1,0),ol=new R(0,0,1),al={type:"added"},ld={type:"removed"},Yi={type:"childadded",child:null},Go={type:"childremoved",child:null};class Ce extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new R,e=new xn,n=new ys,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new qt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ac,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.multiply(qi),this}rotateOnWorldAxis(t,e){return qi.setFromAxisAngle(t,e),this.quaternion.premultiply(qi),this}rotateX(t){return this.rotateOnAxis(sl,t)}rotateY(t){return this.rotateOnAxis(rl,t)}rotateZ(t){return this.rotateOnAxis(ol,t)}translateOnAxis(t,e){return il.copy(t).applyQuaternion(this.quaternion),this.position.add(il.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sl,t)}translateY(t){return this.translateOnAxis(rl,t)}translateZ(t){return this.translateOnAxis(ol,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Rs,wr,this.up):Vn.lookAt(wr,Rs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),qi.setFromRotationMatrix(Vn),this.quaternion.premultiply(qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(al),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ld),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(al),Yi.child=t,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,cd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ce.DEFAULT_UP=new R(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new R,Wn=new R,Ho=new R,Xn=new R,$i=new R,Zi=new R,cl=new R,Vo=new R,Wo=new R,Xo=new R,qo=new ge,Yo=new ge,$o=new ge;class gn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Wn.subVectors(n,e),Ho.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(Wn),c=bn.dot(Ho),l=Wn.dot(Wn),h=Wn.dot(Ho),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return qo.setScalar(0),Yo.setScalar(0),$o.setScalar(0),qo.fromBufferAttribute(t,e),Yo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qo,r.x),o.addScaledVector(Yo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Wn.subVectors(t,e),bn.cross(Wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),bn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;$i.subVectors(s,n),Zi.subVectors(r,n),Vo.subVectors(t,n);const c=$i.dot(Vo),l=Zi.dot(Vo);if(c<=0&&l<=0)return e.copy(n);Wo.subVectors(t,s);const h=$i.dot(Wo),u=Zi.dot(Wo);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector($i,o);Xo.subVectors(t,r);const d=$i.dot(Xo),_=Zi.dot(Xo);if(_>=0&&d<=_)return e.copy(r);const g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Zi,a);const m=h*_-d*u;if(m<=0&&u-h>=0&&d-_>=0)return cl.subVectors(r,s),a=(u-h)/(u-h+(d-_)),e.copy(s).addScaledVector(cl,a);const p=1/(m+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector($i,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function Zo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=Tc(t,1),e=ze(e,0,1),n=ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Zo(o,r,t+1/3),this.g=Zo(o,r,t),this.b=Zo(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=Yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return le.fromWorkingColorSpace(Ve.copy(this),t),Math.round(ze(Ve.r*255,0,255))*65536+Math.round(ze(Ve.g*255,0,255))*256+Math.round(ze(Ve.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Te){le.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Tr);const n=Zs(ii.h,Tr.h,e),s=Zs(ii.s,Tr.s,e),r=Zs(ii.l,Tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new Yt;Yt.NAMES=Yh;let hd=0;class jn extends Ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Un(),this.name="",this.blending=Ri,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ho,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ki,this.stencilZFail=ki,this.stencilZPass=ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nn extends jn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new R,Ar=new ot;class Ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}}class $h extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Zh extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ud=0;const pn=new he,jo=new Ce,ji=new R,on=new Ni,Ps=new Ni,Oe=new R;class ye extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wh(t)?Zh:$h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return jo.lookAt(t),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(on.min,Ps.min),on.expandByPoint(Oe),Oe.addVectors(on.max,Ps.max),on.expandByPoint(Oe)):(on.expandByPoint(Ps.min),on.expandByPoint(Ps.max))}on.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Oe.fromBufferAttribute(a,l),c&&(ji.fromBufferAttribute(t,l),Oe.add(ji)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new R,c[P]=new R;const l=new R,h=new R,u=new R,f=new ot,d=new ot,_=new ot,g=new R,m=new R;function p(P,E,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,E),_.fromBufferAttribute(r,M),h.sub(l),u.sub(l),d.sub(f),_.sub(f);const L=1/(d.x*_.y-_.x*d.y);isFinite(L)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(L),a[P].add(g),a[E].add(g),a[M].add(g),c[P].add(m),c[E].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,E=y.length;P<E;++P){const M=y[P],L=M.start,W=M.count;for(let z=L,V=L+W;z<V;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new R,v=new R,C=new R,w=new R;function T(P){C.fromBufferAttribute(s,P),w.copy(C);const E=a[P];x.copy(E),x.sub(C.multiplyScalar(C.dot(E))).normalize(),v.crossVectors(w,E);const L=v.dot(c[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,E=y.length;P<E;++P){const M=y[P],L=M.start,W=M.count;for(let z=L,V=L+W;z<V;z+=3)T(t.getX(z+0)),T(t.getX(z+1)),T(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const _=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,_=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*h;for(let p=0;p<h;p++)f[_++]=l[d++]}return new Ie(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ll=new he,_i=new wo,Cr=new Fi,hl=new R,Rr=new R,Pr=new R,Lr=new R,Ko=new R,Ir=new R,ul=new R,Dr=new R;class te extends Ce{constructor(t=new ye,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Ko.fromBufferAttribute(u,t),o?Ir.addScaledVector(Ko,h):Ir.addScaledVector(Ko.sub(e),h))}e.add(Ir)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Cr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Cr,hl)===null||_i.origin.distanceToSquared(hl)>(t.far-t.near)**2))&&(ll.copy(r).invert(),_i.copy(t.ray).applyMatrix4(ll),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,C=x;v<C;v+=3){const w=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);s=Ur(this,p,t,n,l,h,u,w,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const y=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);s=Ur(this,o,t,n,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,C=x;v<C;v+=3){const w=v,T=v+1,P=v+2;s=Ur(this,p,t,n,l,h,u,w,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const y=m,x=m+1,v=m+2;s=Ur(this,o,t,n,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function fd(i,t,e,n,s,r,o,a){let c;if(t.side===Qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===fi,a),c===null)return null;Dr.copy(a),Dr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Dr);return l<e.near||l>e.far?null:{distance:l,point:Dr.clone(),object:i}}function Ur(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Rr),i.getVertexPosition(c,Pr),i.getVertexPosition(l,Lr);const h=fd(i,t,e,n,Rr,Pr,Lr,ul);if(h){const u=new R;gn.getBarycoord(ul,Rr,Pr,Lr,u),s&&(h.uv=gn.getInterpolatedAttribute(s,a,c,l,u,new ot)),r&&(h.uv1=gn.getInterpolatedAttribute(r,a,c,l,u,new ot)),o&&(h.normal=gn.getInterpolatedAttribute(o,a,c,l,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new R,materialIndex:0};gn.getNormal(Rr,Pr,Lr,f.normal),h.face=f,h.barycoord=u}return h}class tn extends ye{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function _(g,m,p,y,x,v,C,w,T,P,E){const M=v/T,L=C/P,W=v/2,z=C/2,V=w/2,X=T+1,D=P+1;let B=0,O=0;const K=new R;for(let Q=0;Q<D;Q++){const rt=Q*L-z;for(let dt=0;dt<X;dt++){const It=dt*M-W;K[g]=It*y,K[m]=rt*x,K[p]=V,l.push(K.x,K.y,K.z),K[g]=0,K[m]=0,K[p]=w>0?1:-1,h.push(K.x,K.y,K.z),u.push(dt/T),u.push(1-Q/P),B+=1}}for(let Q=0;Q<P;Q++)for(let rt=0;rt<T;rt++){const dt=f+rt+X*Q,It=f+rt+X*(Q+1),Y=f+(rt+1)+X*(Q+1),nt=f+(rt+1)+X*Q;c.push(dt,It,nt),c.push(It,Y,nt),O+=6}a.addGroup(d,O,E),d+=O,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _s(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=_s(i[e]);for(const s in n)t[s]=n[s]}return t}function dd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const pd={clone:_s,merge:$e};var md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends jn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=dd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kh extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const si=new R,fl=new ot,dl=new ot;class cn extends Kh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,fl,dl),e.subVectors(dl,fl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ki=-90,Ji=1;class _d extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(Ki,Ji,t,e);s.layers=this.layers,this.add(s);const r=new cn(Ki,Ji,t,e);r.layers=this.layers,this.add(r);const o=new cn(Ki,Ji,t,e);o.layers=this.layers,this.add(o);const a=new cn(Ki,Ji,t,e);a.layers=this.layers,this.add(a);const c=new cn(Ki,Ji,t,e);c.layers=this.layers,this.add(c);const l=new cn(Ki,Ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Jh extends Ge{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xd extends Li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Jh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:hi});r.uniforms.tEquirect.value=e;const o=new te(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=In),new _d(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Jo=new R,vd=new R,Md=new qt;class bi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Jo.subVectors(n,e).cross(vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Md.getNormalMatrix(t),s=this.coplanarPoint(Jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new Fi,Nr=new R;class Cc{constructor(t=new bi,e=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],_=s[9],g=s[10],m=s[11],p=s[12],y=s[13],x=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,m-d,v-p).normalize(),n[1].setComponents(c+r,f+l,m+d,v+p).normalize(),n[2].setComponents(c+o,f+h,m+_,v+y).normalize(),n[3].setComponents(c-o,f-h,m-_,v-y).normalize(),n[4].setComponents(c-a,f-u,m-g,v-x).normalize(),e===Yn)n[5].setComponents(c+a,f+u,m+g,v+x).normalize();else if(e===uo)n[5].setComponents(a,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Nr.x=s.normal.x>0?t.max.x:t.min.x,Nr.y=s.normal.y>0?t.max.y:t.min.y,Nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<u.length;d++){const _=u[f],g=u[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,_=u.length;d<_;d++){const g=u[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class be extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],_=[],g=[],m=[];for(let p=0;p<h;p++){const y=p*f-o;for(let x=0;x<l;x++){const v=x*u-r;_.push(v,-y,0),g.push(0,0,1),m.push(x/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,v=y+l*(p+1),C=y+1+l*(p+1),w=y+1+l*p;d.push(x,v,w),d.push(v,C,w)}this.setIndex(d),this.setAttribute("position",new se(_,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new be(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cd=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pd=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nd=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xd=`#define PI 3.141592653589793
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
} // validated`,qd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,Mp=`struct PhysicalMaterial {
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
}`,yp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,C0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,k0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,$0=`#define TOON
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
}`,Z0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,tm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Sd,alphahash_pars_fragment:bd,alphamap_fragment:Ed,alphamap_pars_fragment:wd,alphatest_fragment:Td,alphatest_pars_fragment:Ad,aomap_fragment:Cd,aomap_pars_fragment:Rd,batching_pars_vertex:Pd,batching_vertex:Ld,begin_vertex:Id,beginnormal_vertex:Dd,bsdfs:Ud,iridescence_fragment:Nd,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Od,clipping_planes_pars_fragment:zd,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:kd,color_fragment:Gd,color_pars_fragment:Hd,color_pars_vertex:Vd,color_vertex:Wd,common:Xd,cube_uv_reflection_fragment:qd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:$d,displacementmap_vertex:Zd,emissivemap_fragment:jd,emissivemap_pars_fragment:Kd,colorspace_fragment:Jd,colorspace_pars_fragment:Qd,envmap_fragment:tp,envmap_common_pars_fragment:ep,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:op,fog_fragment:ap,fog_pars_fragment:cp,gradientmap_pars_fragment:lp,lightmap_pars_fragment:hp,lights_lambert_fragment:up,lights_lambert_pars_fragment:fp,lights_pars_begin:dp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:_p,lights_phong_pars_fragment:xp,lights_physical_fragment:vp,lights_physical_pars_fragment:Mp,lights_fragment_begin:yp,lights_fragment_maps:Sp,lights_fragment_end:bp,logdepthbuf_fragment:Ep,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:Ap,map_fragment:Cp,map_pars_fragment:Rp,map_particle_fragment:Pp,map_particle_pars_fragment:Lp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Up,morphcolor_vertex:Np,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:zp,normal_fragment_begin:Bp,normal_fragment_maps:kp,normal_pars_fragment:Gp,normal_pars_vertex:Hp,normal_vertex:Vp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:$p,opaque_fragment:Zp,packing:jp,premultiplied_alpha_fragment:Kp,project_vertex:Jp,dithering_fragment:Qp,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:c0,skinning_vertex:l0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:f0,tonemapping_fragment:d0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:_0,uv_pars_vertex:x0,uv_vertex:v0,worldpos_vertex:M0,background_vert:y0,background_frag:S0,backgroundCube_vert:b0,backgroundCube_frag:E0,cube_vert:w0,cube_frag:T0,depth_vert:A0,depth_frag:C0,distanceRGBA_vert:R0,distanceRGBA_frag:P0,equirect_vert:L0,equirect_frag:I0,linedashed_vert:D0,linedashed_frag:U0,meshbasic_vert:N0,meshbasic_frag:F0,meshlambert_vert:O0,meshlambert_frag:z0,meshmatcap_vert:B0,meshmatcap_frag:k0,meshnormal_vert:G0,meshnormal_frag:H0,meshphong_vert:V0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:$0,points_vert:Z0,points_frag:j0,shadow_vert:K0,shadow_frag:J0,sprite_vert:Q0,sprite_frag:tm},mt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Ln={basic:{uniforms:$e([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:$e([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:$e([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:$e([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:$e([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:$e([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:$e([mt.points,mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:$e([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:$e([mt.common,mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:$e([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:$e([mt.sprite,mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:$e([mt.common,mt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:$e([mt.lights,mt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ln.physical={uniforms:$e([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Fr={r:0,b:0,g:0},vi=new xn,em=new he;function nm(i,t,e,n,s,r,o){const a=new Yt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function _(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function g(y){let x=!1;const v=_(y);v===null?p(a,c):v&&v.isColor&&(p(v,1),x=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,x){const v=_(x);v&&(v.isCubeTexture||v.mapping===bo)?(h===void 0&&(h=new te(new tn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:_s(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(x.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(vi)),h.material.toneMapped=le.getTransfer(v.colorSpace)!==me,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new te(new be(2,2),new un({name:"BackgroundMaterial",uniforms:_s(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Fr,jh(i)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:g,addToRenderList:m}}function im(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(M,L,W,z,V){let X=!1;const D=u(z,W,L);r!==D&&(r=D,l(r.object)),X=d(M,z,W,V),X&&_(M,z,W,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,v(M,L,W,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,W){const z=W.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let X=V[L.id];X===void 0&&(X={},V[L.id]=X);let D=X[z];return D===void 0&&(D=f(c()),X[z]=D),D}function f(M){const L=[],W=[],z=[];for(let V=0;V<e;V++)L[V]=0,W[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,L,W,z){const V=r.attributes,X=L.attributes;let D=0;const B=W.getAttributes();for(const O in B)if(B[O].location>=0){const Q=V[O];let rt=X[O];if(rt===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(rt=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(rt=M.instanceColor)),Q===void 0||Q.attribute!==rt||rt&&Q.data!==rt.data)return!0;D++}return r.attributesNum!==D||r.index!==z}function _(M,L,W,z){const V={},X=L.attributes;let D=0;const B=W.getAttributes();for(const O in B)if(B[O].location>=0){let Q=X[O];Q===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));const rt={};rt.attribute=Q,Q&&Q.data&&(rt.data=Q.data),V[O]=rt,D++}r.attributes=V,r.attributesNum=D,r.index=z}function g(){const M=r.newAttributes;for(let L=0,W=M.length;L<W;L++)M[L]=0}function m(M){p(M,0)}function p(M,L){const W=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;W[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),V[M]!==L&&(i.vertexAttribDivisor(M,L),V[M]=L)}function y(){const M=r.newAttributes,L=r.enabledAttributes;for(let W=0,z=L.length;W<z;W++)L[W]!==M[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function x(M,L,W,z,V,X,D){D===!0?i.vertexAttribIPointer(M,L,W,V,X):i.vertexAttribPointer(M,L,W,z,V,X)}function v(M,L,W,z){g();const V=z.attributes,X=W.getAttributes(),D=L.defaultAttributeValues;for(const B in X){const O=X[B];if(O.location>=0){let K=V[B];if(K===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),K!==void 0){const Q=K.normalized,rt=K.itemSize,dt=t.get(K);if(dt===void 0)continue;const It=dt.buffer,Y=dt.type,nt=dt.bytesPerElement,yt=Y===i.INT||Y===i.UNSIGNED_INT||K.gpuType===xc;if(K.isInterleavedBufferAttribute){const lt=K.data,Ct=lt.stride,zt=K.offset;if(lt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<O.locationSize;Bt++)p(O.location+Bt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Bt=0;Bt<O.locationSize;Bt++)m(O.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let Bt=0;Bt<O.locationSize;Bt++)x(O.location+Bt,rt/O.locationSize,Y,Q,Ct*nt,(zt+rt/O.locationSize*Bt)*nt,yt)}else{if(K.isInstancedBufferAttribute){for(let lt=0;lt<O.locationSize;lt++)p(O.location+lt,K.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<O.locationSize;lt++)m(O.location+lt);i.bindBuffer(i.ARRAY_BUFFER,It);for(let lt=0;lt<O.locationSize;lt++)x(O.location+lt,rt/O.locationSize,Y,Q,rt*nt,rt/O.locationSize*lt*nt,yt)}}else if(D!==void 0){const Q=D[B];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(O.location,Q);break;case 3:i.vertexAttrib3fv(O.location,Q);break;case 4:i.vertexAttrib4fv(O.location,Q);break;default:i.vertexAttrib1fv(O.location,Q)}}}}y()}function C(){P();for(const M in n){const L=n[M];for(const W in L){const z=L[W];for(const V in z)h(z[V].object),delete z[V];delete L[W]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const L=n[M.id];for(const W in L){const z=L[W];for(const V in z)h(z[V].object),delete z[V];delete L[W]}delete n[M.id]}function T(M){for(const L in n){const W=n[L];if(W[M.id]===void 0)continue;const z=W[M.id];for(const V in z)h(z[V].object),delete z[V];delete W[M.id]}}function P(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function sm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let _=0;_<u;_++)d+=h[_];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],h[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*f[g];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Tn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Zn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Dn&&!P)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=_>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:C,maxSamples:w}}function om(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new bi,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{const y=r?0:n,x=y*4;let v=p.clippingState||null;c.value=v,v=h(_,f,x,d);for(let C=0;C!==x;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,_){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const p=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=d;x!==g;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function am(i){let t=new WeakMap;function e(o,a){return a===Pa?o.mapping=ds:a===La&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Pa||a===La)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new xd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class tu extends Kh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const as=4,pl=[.125,.215,.35,.446,.526,.582],Ti=20,Qo=new tu,ml=new Yt;let ta=null,ea=0,na=0,ia=!1;const Ei=(1+Math.sqrt(5))/2,Qi=1/Ei,gl=[new R(-Ei,Qi,0),new R(Ei,Qi,0),new R(-Qi,0,Ei),new R(Qi,0,Ei),new R(0,Ei,-Qi),new R(0,Ei,Qi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class _l{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ta=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ml(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ta,ea,na),this._renderer.xr.enabled=ia,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ta=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:fr,format:Tn,colorSpace:vs,depthBuffer:!1},s=xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cm(r)),this._blurMaterial=lm(r,t,e)}return s}_compileMaterial(t){const e=new te(this._lodPlanes[0],t);this._renderer.compile(e,Qo)}_sceneToCubeUV(t,e,n,s){const a=new cn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ml),h.toneMapping=ui,h.autoClear=!1;const d=new Nn({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),_=new te(new tn,d);let g=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(ml),g=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):y===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const x=this._cubeSize;Or(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),g&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ml()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Or(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Qo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gl[(s-r-1)%gl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new te(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ti-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):Ti;m>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const p=[];let y=0;for(let T=0;T<Ti;++T){const P=T/g,E=Math.exp(-P*P/2);p.push(E),T===0?y+=E:T<m&&(y+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:x}=this;f.dTheta.value=_,f.mipInt.value=x-n;const v=this._sizeLods[s],C=3*v*(s>x-as?s-x+as:0),w=4*(this._cubeSize-v);Or(e,C,w,3*v,2*v),c.setRenderTarget(e),c.render(u,Qo)}}function cm(i){const t=[],e=[],n=[];let s=i;const r=i-as+1+pl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-as?c=pl[o-i+as-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,g=3,m=2,p=1,y=new Float32Array(g*_*d),x=new Float32Array(m*_*d),v=new Float32Array(p*_*d);for(let w=0;w<d;w++){const T=w%3*2/3-1,P=w>2?0:-1,E=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(E,g*_*w),x.set(f,m*_*w);const M=[w,w,w,w,w,w];v.set(M,p*_*w)}const C=new ye;C.setAttribute("position",new Ie(y,g)),C.setAttribute("uv",new Ie(x,m)),C.setAttribute("faceIndex",new Ie(v,p)),t.push(C),s>as&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function xl(i,t,e){const n=new Li(i,t,e);return n.texture.mapping=bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lm(i,t,e){const n=new Float32Array(Ti),s=new R(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function vl(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rc(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ml(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rc(),fragmentShader:`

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
	`}function hm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Pa||c===La,h=c===ds||c===ps;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new _l(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new _l(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function um(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fm(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const g=f.morphAttributes[_];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const _ in f)t.update(f[_],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const _ in d){const g=d[_];for(let m=0,p=g.length;m<p;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,_=u.attributes.position;let g=0;if(d!==null){const y=d.array;g=d.version;for(let x=0,v=y.length;x<v;x+=3){const C=y[x+0],w=y[x+1],T=y[x+2];f.push(C,w,w,T,T,C)}}else if(_!==void 0){const y=_.array;g=_.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const C=x+0,w=x+1,T=x+2;f.push(C,w,w,T,T,C)}}else return;const m=new(Wh(f)?Zh:$h)(f,1);m.version=g;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function dm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,r,f*o,_),e.update(d,n,_))}function h(f,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];e.update(m,n,1)}function u(f,d,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,_);let p=0;for(let y=0;y<_;y++)p+=d[y]*g[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,t,e){const n=new WeakMap,s=new ge;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var d=M;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let C=a.attributes.position.count*v,w=1;C>t.maxTextureSize&&(w=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const T=new Float32Array(C*w*4*u),P=new qh(T,C,w,u);P.type=Dn,P.needsUpdate=!0;const E=v*4;for(let L=0;L<u;L++){const W=p[L],z=y[L],V=x[L],X=C*w*4*L;for(let D=0;D<W.count;D++){const B=D*E;_===!0&&(s.fromBufferAttribute(W,D),T[X+B+0]=s.x,T[X+B+1]=s.y,T[X+B+2]=s.z,T[X+B+3]=0),g===!0&&(s.fromBufferAttribute(z,D),T[X+B+4]=s.x,T[X+B+5]=s.y,T[X+B+6]=s.z,T[X+B+7]=0),m===!0&&(s.fromBufferAttribute(V,D),T[X+B+8]=s.x,T[X+B+9]=s.y,T[X+B+10]=s.z,T[X+B+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new ot(C,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const g=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function gm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class eu extends Ge{constructor(t,e,n,s,r,o,a,c,l,h=hs){if(h!==hs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hs&&(n=Pi),n===void 0&&h===gs&&(n=ms),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=c!==void 0?c:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nu=new Ge,yl=new eu(1,1),iu=new qh,su=new nd,ru=new Jh,Sl=[],bl=[],El=new Float32Array(16),wl=new Float32Array(9),Tl=new Float32Array(4);function Ss(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Sl[s];if(r===void 0&&(r=new Float32Array(s),Sl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function To(i,t){let e=bl[t];e===void 0&&(e=new Int32Array(t),bl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Tl.set(n),i.uniformMatrix2fv(this.addr,!1,Tl),Ue(e,n)}}function Sm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;wl.set(n),i.uniformMatrix3fv(this.addr,!1,wl),Ue(e,n)}}function bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;El.set(n),i.uniformMatrix4fv(this.addr,!1,El),Ue(e,n)}}function Em(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Tm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Cm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yl.compareFunction=Vh,r=yl):r=nu,e.setTexture2D(t||r,s)}function Dm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||su,s)}function Um(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ru,s)}function Nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||iu,s)}function Fm(i){switch(i){case 5126:return _m;case 35664:return xm;case 35665:return vm;case 35666:return Mm;case 35674:return ym;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return Em;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return Cm;case 36294:return Rm;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Nm}}function Om(i,t){i.uniform1fv(this.addr,t)}function zm(i,t){const e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function Bm(i,t){const e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function km(i,t){const e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function Gm(i,t){const e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hm(i,t){const e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Vm(i,t){const e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wm(i,t){i.uniform1iv(this.addr,t)}function Xm(i,t){i.uniform2iv(this.addr,t)}function qm(i,t){i.uniform3iv(this.addr,t)}function Ym(i,t){i.uniform4iv(this.addr,t)}function $m(i,t){i.uniform1uiv(this.addr,t)}function Zm(i,t){i.uniform2uiv(this.addr,t)}function jm(i,t){i.uniform3uiv(this.addr,t)}function Km(i,t){i.uniform4uiv(this.addr,t)}function Jm(i,t,e){const n=this.cache,s=t.length,r=To(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||nu,r[o])}function Qm(i,t,e){const n=this.cache,s=t.length,r=To(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||su,r[o])}function tg(i,t,e){const n=this.cache,s=t.length,r=To(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ru,r[o])}function eg(i,t,e){const n=this.cache,s=t.length,r=To(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||iu,r[o])}function ng(i){switch(i){case 5126:return Om;case 35664:return zm;case 35665:return Bm;case 35666:return km;case 35674:return Gm;case 35675:return Hm;case 35676:return Vm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Ym;case 5125:return $m;case 36294:return Zm;case 36295:return jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}class ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fm(e.type)}}class sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}}class rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const sa=/(\w+)(\])?(\[|\.)?/g;function Al(i,t){i.seq.push(t),i.map[t.id]=t}function og(i,t,e){const n=i.name,s=n.length;for(sa.lastIndex=0;;){const r=sa.exec(n),o=sa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Al(e,l===void 0?new ig(a,i,t):new sg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new rg(a),Al(e,u)),e=u}}}class oo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);og(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Cl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ag=37297;let cg=0;function lg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Rl=new qt;function hg(i){le._getMatrix(Rl,le.workingColorSpace,i);const t=`mat3( ${Rl.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Eo:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lg(i.getShaderSource(t),o)}else return s}function ug(i,t){const e=hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fg(i,t){let e;switch(t){case pf:e="Linear";break;case mf:e="Reinhard";break;case gf:e="Cineon";break;case _f:e="ACESFilmic";break;case vf:e="AgX";break;case Mf:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zr=new R;function dg(){le.getLuminanceCoefficients(zr);const i=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function mg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qs(i){return i!==""}function Ll(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Il(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(i){return i.replace(_g,vg)}const xg=new Map;function vg(i,t){let e=jt[t];if(e===void 0){const n=xg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const Mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(i){return i.replace(Mg,yg)}function yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ul(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Sg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===$u?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case So:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function Tg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ag(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Sg(e),l=bg(e),h=Eg(e),u=wg(e),f=Tg(e),d=pg(e),_=mg(r),g=s.createProgram();let m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[Ul(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?jt.tonemapping_pars_fragment:"",e.toneMapping!==ui?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),o=oc(o),o=Ll(o,e),o=Il(o,e),a=oc(a),a=Ll(a,e),a=Il(a,e),o=Dl(o),a=Dl(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+m+o,v=y+p+a,C=Cl(s,s.VERTEX_SHADER,x),w=Cl(s,s.FRAGMENT_SHADER,v);s.attachShader(g,C),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(g).trim(),z=s.getShaderInfoLog(C).trim(),V=s.getShaderInfoLog(w).trim();let X=!0,D=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,w);else{const B=Pl(s,C,"vertex"),O=Pl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+B+`
`+O)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||V==="")&&(D=!1);D&&(L.diagnostics={runnable:X,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(C),s.deleteShader(w),P=new oo(s,g),E=gg(s,g)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,ag)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=w,this}let Cg=0;class Rg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Pg(t),e.set(t,n)),n}}class Pg{constructor(t){this.id=Cg++,this.code=t,this.usedTimes=0}}function Lg(i,t,e,n,s,r,o){const a=new Ac,c=new Rg,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,M,L,W,z){const V=W.fog,X=z.geometry,D=E.isMeshStandardMaterial?W.environment:null,B=(E.isMeshStandardMaterial?e:t).get(E.envMap||D),O=B&&B.mapping===bo?B.image.height:null,K=_[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const Q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,rt=Q!==void 0?Q.length:0;let dt=0;X.morphAttributes.position!==void 0&&(dt=1),X.morphAttributes.normal!==void 0&&(dt=2),X.morphAttributes.color!==void 0&&(dt=3);let It,Y,nt,yt;if(K){const oe=Ln[K];It=oe.vertexShader,Y=oe.fragmentShader}else It=E.vertexShader,Y=E.fragmentShader,c.update(E),nt=c.getVertexShaderID(E),yt=c.getFragmentShaderID(E);const lt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),zt=z.isInstancedMesh===!0,Bt=z.isBatchedMesh===!0,Qt=!!E.map,tt=!!E.matcap,at=!!B,I=!!E.aoMap,Tt=!!E.lightMap,st=!!E.bumpMap,bt=!!E.normalMap,ut=!!E.displacementMap,kt=!!E.emissiveMap,Et=!!E.metalnessMap,A=!!E.roughnessMap,S=E.anisotropy>0,G=E.clearcoat>0,$=E.dispersion>0,Z=E.iridescence>0,j=E.sheen>0,At=E.transmission>0,pt=S&&!!E.anisotropyMap,St=G&&!!E.clearcoatMap,Kt=G&&!!E.clearcoatNormalMap,ct=G&&!!E.clearcoatRoughnessMap,vt=Z&&!!E.iridescenceMap,Nt=Z&&!!E.iridescenceThicknessMap,Ht=j&&!!E.sheenColorMap,wt=j&&!!E.sheenRoughnessMap,re=!!E.specularMap,Xt=!!E.specularColorMap,ee=!!E.specularIntensityMap,F=At&&!!E.transmissionMap,gt=At&&!!E.thicknessMap,q=!!E.gradientMap,J=!!E.alphaMap,_t=E.alphaTest>0,ft=!!E.alphaHash,Wt=!!E.extensions;let _e=ui;E.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(_e=i.toneMapping);const Ne={shaderID:K,shaderType:E.type,shaderName:E.name,vertexShader:It,fragmentShader:Y,defines:E.defines,customVertexShaderID:nt,customFragmentShaderID:yt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Bt,batchingColor:Bt&&z._colorsTexture!==null,instancing:zt,instancingColor:zt&&z.instanceColor!==null,instancingMorph:zt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:vs,alphaToCoverage:!!E.alphaToCoverage,map:Qt,matcap:tt,envMap:at,envMapMode:at&&B.mapping,envMapCubeUVHeight:O,aoMap:I,lightMap:Tt,bumpMap:st,normalMap:bt,displacementMap:f&&ut,emissiveMap:kt,normalMapObjectSpace:bt&&E.normalMapType===Ef,normalMapTangentSpace:bt&&E.normalMapType===wc,metalnessMap:Et,roughnessMap:A,anisotropy:S,anisotropyMap:pt,clearcoat:G,clearcoatMap:St,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ct,dispersion:$,iridescence:Z,iridescenceMap:vt,iridescenceThicknessMap:Nt,sheen:j,sheenColorMap:Ht,sheenRoughnessMap:wt,specularMap:re,specularColorMap:Xt,specularIntensityMap:ee,transmission:At,transmissionMap:F,thicknessMap:gt,gradientMap:q,opaque:E.transparent===!1&&E.blending===Ri&&E.alphaToCoverage===!1,alphaMap:J,alphaTest:_t,alphaHash:ft,combine:E.combine,mapUv:Qt&&g(E.map.channel),aoMapUv:I&&g(E.aoMap.channel),lightMapUv:Tt&&g(E.lightMap.channel),bumpMapUv:st&&g(E.bumpMap.channel),normalMapUv:bt&&g(E.normalMap.channel),displacementMapUv:ut&&g(E.displacementMap.channel),emissiveMapUv:kt&&g(E.emissiveMap.channel),metalnessMapUv:Et&&g(E.metalnessMap.channel),roughnessMapUv:A&&g(E.roughnessMap.channel),anisotropyMapUv:pt&&g(E.anisotropyMap.channel),clearcoatMapUv:St&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:wt&&g(E.sheenRoughnessMap.channel),specularMapUv:re&&g(E.specularMap.channel),specularColorMapUv:Xt&&g(E.specularColorMap.channel),specularIntensityMapUv:ee&&g(E.specularIntensityMap.channel),transmissionMapUv:F&&g(E.transmissionMap.channel),thicknessMapUv:gt&&g(E.thicknessMap.channel),alphaMapUv:J&&g(E.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(bt||S),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Qt||J),fog:!!V,useFog:E.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:dt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:Qt&&E.map.isVideoTexture===!0&&le.getTransfer(E.map.colorSpace)===me,decodeVideoTextureEmissive:kt&&E.emissiveMap.isVideoTexture===!0&&le.getTransfer(E.emissiveMap.colorSpace)===me,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ln,flipSided:E.side===Qe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Wt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&E.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function p(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)M.push(L),M.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(y(M,E),x(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function y(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function x(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function v(E){const M=_[E.type];let L;if(M){const W=Ln[M];L=pd.clone(W.uniforms)}else L=E.uniforms;return L}function C(E,M){let L;for(let W=0,z=h.length;W<z;W++){const V=h[W];if(V.cacheKey===M){L=V,++L.usedTimes;break}}return L===void 0&&(L=new Ag(i,M,E,r),h.push(L)),L}function w(E){if(--E.usedTimes===0){const M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function T(E){c.remove(E)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:P}}function Ig(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Dg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Nl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,_,g,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=g,p.group=m),t++,p}function a(u,f,d,_,g,m){const p=o(u,f,d,_,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,_,g,m){const p=o(u,f,d,_,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Dg),n.length>1&&n.sort(f||Nl),s.length>1&&s.sort(f||Nl)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Ug(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Fl,i.set(n,[o])):s>=r.length?(o=new Fl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ng(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Yt};break;case"SpotLight":e={position:new R,direction:new R,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Fg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Og=0;function zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bg(i){const t=new Ng,e=Fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const s=new R,r=new he,o=new he;function a(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,_=0,g=0,m=0,p=0,y=0,x=0,v=0,C=0,w=0,T=0;l.sort(zg);for(let E=0,M=l.length;E<M;E++){const L=l[E],W=L.color,z=L.intensity,V=L.distance,X=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=W.r*z,u+=W.g*z,f+=W.b*z;else if(L.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(L.sh.coefficients[D],z);T++}else if(L.isDirectionalLight){const D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const B=L.shadow,O=e.get(L);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=D,d++}else if(L.isSpotLight){const D=t.get(L);D.position.setFromMatrixPosition(L.matrixWorld),D.color.copy(W).multiplyScalar(z),D.distance=V,D.coneCos=Math.cos(L.angle),D.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),D.decay=L.decay,n.spot[g]=D;const B=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,B.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[g]=B.matrix,L.castShadow){const O=e.get(L);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=X,v++}g++}else if(L.isRectAreaLight){const D=t.get(L);D.color.copy(W).multiplyScalar(z),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=D,m++}else if(L.isPointLight){const D=t.get(L);if(D.color.copy(L.color).multiplyScalar(L.intensity),D.distance=L.distance,D.decay=L.decay,L.castShadow){const B=L.shadow,O=e.get(L);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=L.shadow.matrix,x++}n.point[_]=D,_++}else if(L.isHemisphereLight){const D=t.get(L);D.skyColor.copy(L.color).multiplyScalar(z),D.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==d||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==C||P.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+C-w,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.directionalLength=d,P.pointLength=_,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=C,P.numLightProbes=T,n.version=Og++)}function c(l,h){let u=0,f=0,d=0,_=0,g=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function Ol(i){const t=new Bg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function kg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ol(i),t.set(s,[a])):r>=o.length?(a=new Ol(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Gg extends jn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hg extends jn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,t,e){let n=new Cc;const s=new ot,r=new ot,o=new ge,a=new Gg({depthPacking:bf}),c=new Hg,l={},h=e.maxTextureSize,u={[fi]:Qe,[Qe]:fi,[ln]:ln},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new ye;_.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new te(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let p=this.type;this.render=function(w,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const E=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(hi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const z=p!==qn&&this.type===qn,V=p===qn&&this.type!==qn;for(let X=0,D=w.length;X<D;X++){const B=w[X],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const K=O.getFrameExtents();if(s.multiply(K),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,O.mapSize.y=r.y)),O.map===null||z===!0||V===!0){const rt=this.type!==qn?{minFilter:Ze,magFilter:Ze}:{};O.map!==null&&O.map.dispose(),O.map=new Li(s.x,s.y,rt),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const Q=O.getViewportCount();for(let rt=0;rt<Q;rt++){const dt=O.getViewport(rt);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),W.viewport(o),O.updateMatrices(B,rt),n=O.getFrustum(),v(T,P,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===qn&&y(O,P),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,M,L)};function y(w,T){const P=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Li(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,P,d,g,null)}function x(w,T,P,E){let M=null;const L=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)M=L;else if(M=P.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const W=M.uuid,z=T.uuid;let V=l[W];V===void 0&&(V={},l[W]=V);let X=V[z];X===void 0&&(X=M.clone(),V[z]=X,T.addEventListener("dispose",C)),M=X}if(M.visible=T.visible,M.wireframe=T.wireframe,E===qn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const W=i.properties.get(M);W.light=P}return M}function v(w,T,P,E,M){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===qn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const z=t.update(w),V=w.material;if(Array.isArray(V)){const X=z.groups;for(let D=0,B=X.length;D<B;D++){const O=X[D],K=V[O.materialIndex];if(K&&K.visible){const Q=x(w,K,E,M);w.onBeforeShadow(i,w,T,P,z,Q,O),i.renderBufferDirect(P,null,z,Q,w,O),w.onAfterShadow(i,w,T,P,z,Q,O)}}}else if(V.visible){const X=x(w,V,E,M);w.onBeforeShadow(i,w,T,P,z,X,null),i.renderBufferDirect(P,null,z,X,w,null),w.onAfterShadow(i,w,T,P,z,X,null)}}const W=w.children;for(let z=0,V=W.length;z<V;z++)v(W[z],T,P,E,M)}function C(w){w.target.removeEventListener("dispose",C);for(const P in l){const E=l[P],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const qg={[ba]:Ea,[wa]:Ca,[Ta]:Ra,[fs]:Aa,[Ea]:ba,[Ca]:wa,[Ra]:Ta,[Aa]:fs};function Yg(i,t){function e(){let F=!1;const gt=new ge;let q=null;const J=new ge(0,0,0,0);return{setMask:function(_t){q!==_t&&!F&&(i.colorMask(_t,_t,_t,_t),q=_t)},setLocked:function(_t){F=_t},setClear:function(_t,ft,Wt,_e,Ne){Ne===!0&&(_t*=_e,ft*=_e,Wt*=_e),gt.set(_t,ft,Wt,_e),J.equals(gt)===!1&&(i.clearColor(_t,ft,Wt,_e),J.copy(gt))},reset:function(){F=!1,q=null,J.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,q=null,J=null,_t=null;return{setReversed:function(ft){if(gt!==ft){const Wt=t.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const _e=_t;_t=null,this.setClear(_e)}gt=ft},getReversed:function(){return gt},setTest:function(ft){ft?lt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(ft){q!==ft&&!F&&(i.depthMask(ft),q=ft)},setFunc:function(ft){if(gt&&(ft=qg[ft]),J!==ft){switch(ft){case ba:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ft}},setLocked:function(ft){F=ft},setClear:function(ft){_t!==ft&&(gt&&(ft=1-ft),i.clearDepth(ft),_t=ft)},reset:function(){F=!1,q=null,J=null,_t=null,gt=!1}}}function s(){let F=!1,gt=null,q=null,J=null,_t=null,ft=null,Wt=null,_e=null,Ne=null;return{setTest:function(oe){F||(oe?lt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(oe){gt!==oe&&!F&&(i.stencilMask(oe),gt=oe)},setFunc:function(oe,je,vn){(q!==oe||J!==je||_t!==vn)&&(i.stencilFunc(oe,je,vn),q=oe,J=je,_t=vn)},setOp:function(oe,je,vn){(ft!==oe||Wt!==je||_e!==vn)&&(i.stencilOp(oe,je,vn),ft=oe,Wt=je,_e=vn)},setLocked:function(oe){F=oe},setClear:function(oe){Ne!==oe&&(i.clearStencil(oe),Ne=oe)},reset:function(){F=!1,gt=null,q=null,J=null,_t=null,ft=null,Wt=null,_e=null,Ne=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],_=null,g=!1,m=null,p=null,y=null,x=null,v=null,C=null,w=null,T=new Yt(0,0,0),P=0,E=!1,M=null,L=null,W=null,z=null,V=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,B=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=B>=2);let K=null,Q={};const rt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),It=new ge().fromArray(rt),Y=new ge().fromArray(dt);function nt(F,gt,q,J){const _t=new Uint8Array(4),ft=i.createTexture();i.bindTexture(F,ft),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<q;Wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(gt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return ft}const yt={};yt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(fs),st(!1),bt(Hc),lt(i.CULL_FACE),I(hi);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ct(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function zt(F,gt){return u[F]!==gt?(i.bindFramebuffer(F,gt),u[F]=gt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Bt(F,gt){let q=d,J=!1;if(F){q=f.get(gt),q===void 0&&(q=[],f.set(gt,q));const _t=F.textures;if(q.length!==_t.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Wt=_t.length;ft<Wt;ft++)q[ft]=i.COLOR_ATTACHMENT0+ft;q.length=_t.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function Qt(F){return _!==F?(i.useProgram(F),_=F,!0):!1}const tt={[wi]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};tt[Ku]=i.MIN,tt[Ju]=i.MAX;const at={[Qu]:i.ZERO,[Ih]:i.ONE,[tf]:i.SRC_COLOR,[Sa]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[nf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[of]:i.ONE_MINUS_DST_COLOR,[sf]:i.ONE_MINUS_DST_ALPHA,[cf]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(F,gt,q,J,_t,ft,Wt,_e,Ne,oe){if(F===hi){g===!0&&(Ct(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),F!==Lh){if(F!==m||oe!==E){if((p!==wi||v!==wi)&&(i.blendEquation(i.FUNC_ADD),p=wi,v=wi),oe)switch(F){case Ri:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.ONE,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case er:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,x=null,C=null,w=null,T.set(0,0,0),P=0,m=F,E=oe}return}_t=_t||gt,ft=ft||q,Wt=Wt||J,(gt!==p||_t!==v)&&(i.blendEquationSeparate(tt[gt],tt[_t]),p=gt,v=_t),(q!==y||J!==x||ft!==C||Wt!==w)&&(i.blendFuncSeparate(at[q],at[J],at[ft],at[Wt]),y=q,x=J,C=ft,w=Wt),(_e.equals(T)===!1||Ne!==P)&&(i.blendColor(_e.r,_e.g,_e.b,Ne),T.copy(_e),P=Ne),m=F,E=!1}function Tt(F,gt){F.side===ln?Ct(i.CULL_FACE):lt(i.CULL_FACE);let q=F.side===Qe;gt&&(q=!q),st(q),F.blending===Ri&&F.transparent===!1?I(hi):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const J=F.stencilWrite;a.setTest(J),J&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function bt(F){F!==qu?(lt(i.CULL_FACE),F!==L&&(F===Hc?i.cullFace(i.BACK):F===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),L=F}function ut(F){F!==W&&(D&&i.lineWidth(F),W=F)}function kt(F,gt,q){F?(lt(i.POLYGON_OFFSET_FILL),(z!==gt||V!==q)&&(i.polygonOffset(gt,q),z=gt,V=q)):Ct(i.POLYGON_OFFSET_FILL)}function Et(F){F?lt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function A(F){F===void 0&&(F=i.TEXTURE0+X-1),K!==F&&(i.activeTexture(F),K=F)}function S(F,gt,q){q===void 0&&(K===null?q=i.TEXTURE0+X-1:q=K);let J=Q[q];J===void 0&&(J={type:void 0,texture:void 0},Q[q]=J),(J.type!==F||J.texture!==gt)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(F,gt||yt[F]),J.type=F,J.texture=gt)}function G(){const F=Q[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(F){It.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),It.copy(F))}function wt(F){Y.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function re(F,gt){let q=l.get(gt);q===void 0&&(q=new WeakMap,l.set(gt,q));let J=q.get(F);J===void 0&&(J=i.getUniformBlockIndex(gt,F.name),q.set(F,J))}function Xt(F,gt){const J=l.get(gt).get(F);c.get(gt)!==J&&(i.uniformBlockBinding(gt,J,F.__bindingPointIndex),c.set(gt,J))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,Q={},u={},f=new WeakMap,d=[],_=null,g=!1,m=null,p=null,y=null,x=null,v=null,C=null,w=null,T=new Yt(0,0,0),P=0,E=!1,M=null,L=null,W=null,z=null,V=null,It.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Ct,bindFramebuffer:zt,drawBuffers:Bt,useProgram:Qt,setBlending:I,setMaterial:Tt,setFlipSided:st,setCullFace:bt,setLineWidth:ut,setPolygonOffset:kt,setScissorTest:Et,activeTexture:A,bindTexture:S,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:vt,texImage3D:Nt,updateUBOMapping:re,uniformBlockBinding:Xt,texStorage2D:Kt,texStorage3D:ct,texSubImage2D:j,texSubImage3D:At,compressedTexSubImage2D:pt,compressedTexSubImage3D:St,scissor:Ht,viewport:wt,reset:ee}}function zl(i,t,e,n){const s=$g(n);switch(e){case Oh:return i*t;case Bh:return i*t;case kh:return i*t*2;case yc:return i*t/s.components*s.byteLength;case Sc:return i*t/s.components*s.byteLength;case Gh:return i*t*2/s.components*s.byteLength;case bc:return i*t*2/s.components*s.byteLength;case zh:return i*t*3/s.components*s.byteLength;case Tn:return i*t*4/s.components*s.byteLength;case Ec:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Fa:return Math.max(i,16)*Math.max(t,8)/4;case Da:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Oa:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ro:case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hh:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $g(i){switch(i){case Zn:case Uh:return{byteLength:1,components:1};case ir:case Nh:case fr:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case Pi:case xc:case Dn:return{byteLength:4,components:1};case Fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Zg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ot,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,S){return d?new OffscreenCanvas(A,S):rr("canvas")}function g(A,S,G){let $=1;const Z=Et(A);if((Z.width>G||Z.height>G)&&($=G/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor($*Z.width),At=Math.floor($*Z.height);u===void 0&&(u=_(j,At));const pt=S?_(j,At):u;return pt.width=j,pt.height=At,pt.getContext("2d").drawImage(A,0,0,j,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+j+"x"+At+")."),pt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,S,G,$,Z=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=S;if(S===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),S===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),S===i.RGBA){const At=Z?Eo:le.getTransfer($);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=At===me?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function v(A,S){let G;return A?S===null||S===Pi||S===ms?G=i.DEPTH24_STENCIL8:S===Dn?G=i.DEPTH32F_STENCIL8:S===ir&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Pi||S===ms?G=i.DEPTH_COMPONENT24:S===Dn?G=i.DEPTH_COMPONENT32F:S===ir&&(G=i.DEPTH_COMPONENT16),G}function C(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ze&&A.minFilter!==In?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function w(A){const S=A.target;S.removeEventListener("dispose",w),P(S),S.isVideoTexture&&h.delete(S)}function T(A){const S=A.target;S.removeEventListener("dispose",T),M(S)}function P(A){const S=n.get(A);if(S.__webglInit===void 0)return;const G=A.source,$=f.get(G);if($){const Z=$[S.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&E(A),Object.keys($).length===0&&f.delete(G)}n.remove(A)}function E(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const G=A.source,$=f.get(G);delete $[S.__cacheKey],o.memory.textures--}function M(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let Z=0;Z<S.__webglFramebuffer[$].length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[$][Z]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=A.textures;for(let $=0,Z=G.length;$<Z;$++){const j=n.get(G[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(A)}let L=0;function W(){L=0}function z(){const A=L;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),L+=1,A}function V(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function X(A,S){const G=n.get(A);if(A.isVideoTexture&&ut(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const $=A.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,A,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function D(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Y(G,A,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function B(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Y(G,A,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function O(A,S){const G=n.get(A);if(A.version>0&&G.__version!==A.version){nt(G,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const K={[nr]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},Q={[Ze]:i.NEAREST,[yf]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},rt={[wf]:i.NEVER,[Lf]:i.ALWAYS,[Tf]:i.LESS,[Vh]:i.LEQUAL,[Af]:i.EQUAL,[Pf]:i.GEQUAL,[Cf]:i.GREATER,[Rf]:i.NOTEQUAL};function dt(A,S){if(S.type===Dn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===In||S.magFilter===Io||S.magFilter===xr||S.magFilter===Ci||S.minFilter===In||S.minFilter===Io||S.minFilter===xr||S.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,K[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Q[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Q[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==xr&&S.minFilter!==Ci||S.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function It(A,S){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",w));const $=S.source;let Z=f.get($);Z===void 0&&(Z={},f.set($,Z));const j=V(S);if(j!==A.__cacheKey){Z[j]===void 0&&(Z[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),Z[j].usedTimes++;const At=Z[A.__cacheKey];At!==void 0&&(Z[A.__cacheKey].usedTimes--,At.usedTimes===0&&E(S)),A.__cacheKey=j,A.__webglTexture=Z[j].texture}return G}function Y(A,S,G){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);const Z=It(A,S),j=S.source;e.bindTexture($,A.__webglTexture,i.TEXTURE0+G);const At=n.get(j);if(j.version!==At.__version||Z===!0){e.activeTexture(i.TEXTURE0+G);const pt=le.getPrimaries(le.workingColorSpace),St=S.colorSpace===ai?null:le.getPrimaries(S.colorSpace),Kt=S.colorSpace===ai||pt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ct=g(S.image,!1,s.maxTextureSize);ct=kt(S,ct);const vt=r.convert(S.format,S.colorSpace),Nt=r.convert(S.type);let Ht=x(S.internalFormat,vt,Nt,S.colorSpace,S.isVideoTexture);dt($,S);let wt;const re=S.mipmaps,Xt=S.isVideoTexture!==!0,ee=At.__version===void 0||Z===!0,F=j.dataReady,gt=C(S,ct);if(S.isDepthTexture)Ht=v(S.format===gs,S.type),ee&&(Xt?e.texStorage2D(i.TEXTURE_2D,1,Ht,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ht,ct.width,ct.height,0,vt,Nt,null));else if(S.isDataTexture)if(re.length>0){Xt&&ee&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,re[0].width,re[0].height);for(let q=0,J=re.length;q<J;q++)wt=re[q],Xt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,vt,Nt,wt.data):e.texImage2D(i.TEXTURE_2D,q,Ht,wt.width,wt.height,0,vt,Nt,wt.data);S.generateMipmaps=!1}else Xt?(ee&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,ct.width,ct.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,vt,Nt,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,ct.width,ct.height,0,vt,Nt,ct.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ht,re[0].width,re[0].height,ct.depth);for(let q=0,J=re.length;q<J;q++)if(wt=re[q],S.format!==Tn)if(vt!==null)if(Xt){if(F)if(S.layerUpdates.size>0){const _t=zl(wt.width,wt.height,S.format,S.type);for(const ft of S.layerUpdates){const Wt=wt.data.subarray(ft*_t/wt.data.BYTES_PER_ELEMENT,(ft+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,ft,wt.width,wt.height,1,vt,Wt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,ct.depth,vt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,Ht,wt.width,wt.height,ct.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,wt.width,wt.height,ct.depth,vt,Nt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,Ht,wt.width,wt.height,ct.depth,0,vt,Nt,wt.data)}else{Xt&&ee&&e.texStorage2D(i.TEXTURE_2D,gt,Ht,re[0].width,re[0].height);for(let q=0,J=re.length;q<J;q++)wt=re[q],S.format!==Tn?vt!==null?Xt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,vt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,wt.width,wt.height,vt,Nt,wt.data):e.texImage2D(i.TEXTURE_2D,q,Ht,wt.width,wt.height,0,vt,Nt,wt.data)}else if(S.isDataArrayTexture)if(Xt){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Ht,ct.width,ct.height,ct.depth),F)if(S.layerUpdates.size>0){const q=zl(ct.width,ct.height,S.format,S.type);for(const J of S.layerUpdates){const _t=ct.data.subarray(J*q/ct.data.BYTES_PER_ELEMENT,(J+1)*q/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ct.width,ct.height,1,vt,Nt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,vt,Nt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,ct.width,ct.height,ct.depth,0,vt,Nt,ct.data);else if(S.isData3DTexture)Xt?(ee&&e.texStorage3D(i.TEXTURE_3D,gt,Ht,ct.width,ct.height,ct.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,vt,Nt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,ct.width,ct.height,ct.depth,0,vt,Nt,ct.data);else if(S.isFramebufferTexture){if(ee)if(Xt)e.texStorage2D(i.TEXTURE_2D,gt,Ht,ct.width,ct.height);else{let q=ct.width,J=ct.height;for(let _t=0;_t<gt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ht,q,J,0,vt,Nt,null),q>>=1,J>>=1}}else if(re.length>0){if(Xt&&ee){const q=Et(re[0]);e.texStorage2D(i.TEXTURE_2D,gt,Ht,q.width,q.height)}for(let q=0,J=re.length;q<J;q++)wt=re[q],Xt?F&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,vt,Nt,wt):e.texImage2D(i.TEXTURE_2D,q,Ht,vt,Nt,wt);S.generateMipmaps=!1}else if(Xt){if(ee){const q=Et(ct);e.texStorage2D(i.TEXTURE_2D,gt,Ht,q.width,q.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Nt,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ht,vt,Nt,ct);m(S)&&p($),At.__version=j.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function nt(A,S,G){if(S.image.length!==6)return;const $=It(A,S),Z=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);const j=n.get(Z);if(Z.version!==j.__version||$===!0){e.activeTexture(i.TEXTURE0+G);const At=le.getPrimaries(le.workingColorSpace),pt=S.colorSpace===ai?null:le.getPrimaries(S.colorSpace),St=S.colorSpace===ai||At===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Kt=S.isCompressedTexture||S.image[0].isCompressedTexture,ct=S.image[0]&&S.image[0].isDataTexture,vt=[];for(let J=0;J<6;J++)!Kt&&!ct?vt[J]=g(S.image[J],!0,s.maxCubemapSize):vt[J]=ct?S.image[J].image:S.image[J],vt[J]=kt(S,vt[J]);const Nt=vt[0],Ht=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),re=x(S.internalFormat,Ht,wt,S.colorSpace),Xt=S.isVideoTexture!==!0,ee=j.__version===void 0||$===!0,F=Z.dataReady;let gt=C(S,Nt);dt(i.TEXTURE_CUBE_MAP,S);let q;if(Kt){Xt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,re,Nt.width,Nt.height);for(let J=0;J<6;J++){q=vt[J].mipmaps;for(let _t=0;_t<q.length;_t++){const ft=q[_t];S.format!==Tn?Ht!==null?Xt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,ft.width,ft.height,Ht,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,re,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,0,0,ft.width,ft.height,Ht,wt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t,re,ft.width,ft.height,0,Ht,wt,ft.data)}}}else{if(q=S.mipmaps,Xt&&ee){q.length>0&&gt++;const J=Et(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,re,J.width,J.height)}for(let J=0;J<6;J++)if(ct){Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,vt[J].width,vt[J].height,Ht,wt,vt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,re,vt[J].width,vt[J].height,0,Ht,wt,vt[J].data);for(let _t=0;_t<q.length;_t++){const Wt=q[_t].image[J].image;Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,Wt.width,Wt.height,Ht,wt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,re,Wt.width,Wt.height,0,Ht,wt,Wt.data)}}else{Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ht,wt,vt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,re,Ht,wt,vt[J]);for(let _t=0;_t<q.length;_t++){const ft=q[_t];Xt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,0,0,Ht,wt,ft.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,_t+1,re,Ht,wt,ft.image[J])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),j.__version=Z.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function yt(A,S,G,$,Z,j){const At=r.convert(G.format,G.colorSpace),pt=r.convert(G.type),St=x(G.internalFormat,At,pt,G.colorSpace),Kt=n.get(S),ct=n.get(G);if(ct.__renderTarget=S,!Kt.__hasExternalTextures){const vt=Math.max(1,S.width>>j),Nt=Math.max(1,S.height>>j);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,j,St,vt,Nt,S.depth,0,At,pt,null):e.texImage2D(Z,j,St,vt,Nt,0,At,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,Z,ct.__webglTexture,0,st(S)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,Z,ct.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(A,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const $=S.depthTexture,Z=$&&$.isDepthTexture?$.type:null,j=v(S.stencilBuffer,Z),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=st(S);bt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,j,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,A)}else{const $=S.textures;for(let Z=0;Z<$.length;Z++){const j=$[Z],At=r.convert(j.format,j.colorSpace),pt=r.convert(j.type),St=x(j.internalFormat,At,pt,j.colorSpace),Kt=st(S);G&&bt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,St,S.width,S.height):bt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,St,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,St,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),X(S.depthTexture,0);const Z=$.__webglTexture,j=st(S);if(S.depthTexture.format===hs)bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(S.depthTexture.format===gs)bt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function zt(A){const S=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const $=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const Z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),S.__depthDisposeCallback=Z}S.__boundDepthTexture=$}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Ct(S.__webglFramebuffer,A)}else if(G){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),lt(S.__webglDepthbuffer[$],A,!1);else{const Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),lt(S.__webglDepthbuffer,A,!1);else{const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(A,S,G){const $=n.get(A);S!==void 0&&yt($.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&zt(A)}function Qt(A){const S=A.texture,G=n.get(A),$=n.get(S);A.addEventListener("dispose",T);const Z=A.textures,j=A.isWebGLCubeRenderTarget===!0,At=Z.length>1;if(At||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[pt]=[];for(let St=0;St<S.mipmaps.length;St++)G.__webglFramebuffer[pt][St]=i.createFramebuffer()}else G.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)G.__webglFramebuffer[pt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(At)for(let pt=0,St=Z.length;pt<St;pt++){const Kt=n.get(Z[pt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&bt(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pt=0;pt<Z.length;pt++){const St=Z[pt];G.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pt]);const Kt=r.convert(St.format,St.colorSpace),ct=r.convert(St.type),vt=x(St.internalFormat,Kt,ct,St.colorSpace,A.isXRRenderTarget===!0),Nt=st(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,vt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,G.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),dt(i.TEXTURE_CUBE_MAP,S);for(let pt=0;pt<6;pt++)if(S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)yt(G.__webglFramebuffer[pt][St],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,St);else yt(G.__webglFramebuffer[pt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let pt=0,St=Z.length;pt<St;pt++){const Kt=Z[pt],ct=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),dt(i.TEXTURE_2D,Kt),yt(G.__webglFramebuffer,A,Kt,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,$.__webglTexture),dt(pt,S),S.mipmaps&&S.mipmaps.length>0)for(let St=0;St<S.mipmaps.length;St++)yt(G.__webglFramebuffer[St],A,S,i.COLOR_ATTACHMENT0,pt,St);else yt(G.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,pt,0);m(S)&&p(pt),e.unbindTexture()}A.depthBuffer&&zt(A)}function tt(A){const S=A.textures;for(let G=0,$=S.length;G<$;G++){const Z=S[G];if(m(Z)){const j=y(A),At=n.get(Z).__webglTexture;e.bindTexture(j,At),p(j),e.unbindTexture()}}}const at=[],I=[];function Tt(A){if(A.samples>0){if(bt(A)===!1){const S=A.textures,G=A.width,$=A.height;let Z=i.COLOR_BUFFER_BIT;const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(A),pt=S.length>1;if(pt)for(let St=0;St<S.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let St=0;St<S.length;St++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const Kt=n.get(S[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,Z,i.NEAREST),c===!0&&(at.length=0,I.length=0,at.push(i.COLOR_ATTACHMENT0+St),A.depthBuffer&&A.resolveDepthBuffer===!1&&(at.push(j),I.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let St=0;St<S.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,At.__webglColorRenderbuffer[St]);const Kt=n.get(S[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function st(A){return Math.min(s.maxSamples,A.samples)}function bt(A){const S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ut(A){const S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function kt(A,S){const G=A.colorSpace,$=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==vs&&G!==ai&&(le.getTransfer(G)===me?($!==Tn||Z!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Et(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=X,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=Bt,this.setupRenderTarget=Qt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=bt}function jg(i,t){function e(n,s=ai){let r;const o=le.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.BYTE;if(n===Nh)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===Oh)return i.ALPHA;if(n===zh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Bh)return i.LUMINANCE;if(n===kh)return i.LUMINANCE_ALPHA;if(n===hs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===yc)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===Gh)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===Ec)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Da||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Da)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===za||n===Ba)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===za)return o===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ba)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Ga||n===Ha||n===Va||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===ja||n===Ka||n===Ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Va)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$a)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Za)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ja)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ja)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return o===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return o===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Kg extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class _n extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jg={type:"move"};class ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t_=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new un({vertexShader:Qg,fragmentShader:t_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new be(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n_ extends Ms{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,_=null;const g=new e_,m=e.getContextAttributes();let p=null,y=null;const x=[],v=[],C=new ot;let w=null;const T=new cn;T.viewport=new ge;const P=new cn;P.viewport=new ge;const E=[T,P],M=new Kg;let L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=x[Y];return nt===void 0&&(nt=new ra,x[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=x[Y];return nt===void 0&&(nt=new ra,x[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=x[Y];return nt===void 0&&(nt=new ra,x[Y]=nt),nt.getHandSpace()};function z(Y){const nt=v.indexOf(Y.inputSource);if(nt===-1)return;const yt=x[nt];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,l||o),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",X);for(let Y=0;Y<x.length;Y++){const nt=v[Y];nt!==null&&(v[Y]=null,x[Y].disconnect(nt))}L=null,W=null,g.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,y=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Li(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,yt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?gs:hs,yt=m.stencil?ms:Pi);const Ct={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ct),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Li(f.textureWidth,f.textureHeight,{format:Tn,type:Zn,depthTexture:new eu(f.textureWidth,f.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Y){for(let nt=0;nt<Y.removed.length;nt++){const yt=Y.removed[nt],lt=v.indexOf(yt);lt>=0&&(v[lt]=null,x[lt].disconnect(yt))}for(let nt=0;nt<Y.added.length;nt++){const yt=Y.added[nt];let lt=v.indexOf(yt);if(lt===-1){for(let zt=0;zt<x.length;zt++)if(zt>=v.length){v.push(yt),lt=zt;break}else if(v[zt]===null){v[zt]=yt,lt=zt;break}if(lt===-1)break}const Ct=x[lt];Ct&&Ct.connect(yt)}}const D=new R,B=new R;function O(Y,nt,yt){D.setFromMatrixPosition(nt.matrixWorld),B.setFromMatrixPosition(yt.matrixWorld);const lt=D.distanceTo(B),Ct=nt.projectionMatrix.elements,zt=yt.projectionMatrix.elements,Bt=Ct[14]/(Ct[10]-1),Qt=Ct[14]/(Ct[10]+1),tt=(Ct[9]+1)/Ct[5],at=(Ct[9]-1)/Ct[5],I=(Ct[8]-1)/Ct[0],Tt=(zt[8]+1)/zt[0],st=Bt*I,bt=Bt*Tt,ut=lt/(-I+Tt),kt=ut*-I;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(kt),Y.translateZ(ut),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Et=Bt+ut,A=Qt+ut,S=st-kt,G=bt+(lt-kt),$=tt*Qt/A*Et,Z=at*Qt/A*Et;Y.projectionMatrix.makePerspective(S,G,$,Z,Et,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function K(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,yt=Y.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),M.near=P.near=T.near=nt,M.far=P.far=T.far=yt,(L!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,W=M.far),T.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=T.layers.mask|P.layers.mask;const lt=Y.parent,Ct=M.cameras;K(M,lt);for(let zt=0;zt<Ct.length;zt++)K(Ct[zt],lt);Ct.length===2?O(M,T,P):M.projectionMatrix.copy(T.projectionMatrix),Q(Y,M,lt)};function Q(Y,nt,yt){yt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=sr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let rt=null;function dt(Y,nt){if(h=nt.getViewerPose(l||o),_=nt,h!==null){const yt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let lt=!1;yt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let zt=0;zt<yt.length;zt++){const Bt=yt[zt];let Qt=null;if(d!==null)Qt=d.getViewport(Bt);else{const at=u.getViewSubImage(f,Bt);Qt=at.viewport,zt===0&&(t.setRenderTargetTextures(y,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let tt=E[zt];tt===void 0&&(tt=new cn,tt.layers.enable(zt),tt.viewport=new ge,E[zt]=tt),tt.matrix.fromArray(Bt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Bt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),zt===0&&(M.matrix.copy(tt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(tt)}const Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const zt=u.getDepthInformation(yt[0]);zt&&zt.isValid&&zt.texture&&g.init(t,zt,s.renderState)}}for(let yt=0;yt<x.length;yt++){const lt=v[yt],Ct=x[yt];lt!==null&&Ct!==void 0&&Ct.update(lt,nt,l||o)}rt&&rt(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),_=null}const It=new Qh;It.setAnimationLoop(dt),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}}const Mi=new xn,i_=new he;function s_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,jh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,v=y.envMapRotation;x&&(m.envMap.value=x,Mi.copy(v),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),m.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(Mi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=s[y.id];v===void 0&&(_(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));const C=x.program;n.updateUBOMapping(y,C);const w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function h(y){const x=u();y.__bindingPointIndex=x;const v=i.createBuffer(),C=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,T=v.length;w<T;w++){const P=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,M=P.length;E<M;E++){const L=P[E];if(d(L,w,E,C)===!0){const W=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let V=0;for(let X=0;X<z.length;X++){const D=z[X],B=g(D);typeof D=="number"||typeof D=="boolean"?(L.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,W+V,L.__data)):D.isMatrix3?(L.__data[0]=D.elements[0],L.__data[1]=D.elements[1],L.__data[2]=D.elements[2],L.__data[3]=0,L.__data[4]=D.elements[3],L.__data[5]=D.elements[4],L.__data[6]=D.elements[5],L.__data[7]=0,L.__data[8]=D.elements[6],L.__data[9]=D.elements[7],L.__data[10]=D.elements[8],L.__data[11]=0):(D.toArray(L.__data,V),V+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,x,v,C){const w=y.value,T=x+"_"+v;if(C[T]===void 0)return typeof w=="number"||typeof w=="boolean"?C[T]=w:C[T]=w.clone(),!0;{const P=C[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return C[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function _(y){const x=y.uniforms;let v=0;const C=16;for(let T=0,P=x.length;T<P;T++){const E=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,L=E.length;M<L;M++){const W=E[M],z=Array.isArray(W.value)?W.value:[W.value];for(let V=0,X=z.length;V<X;V++){const D=z[V],B=g(D),O=v%C,K=O%B.boundary,Q=O+K;v+=K,Q!==0&&C-Q<B.storage&&(v+=C-Q),W.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=B.storage}}}const w=v%C;return w>0&&(v+=C-w),y.__size=v,y.__cache={},this}function g(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){const x=y.target;x.removeEventListener("dispose",m);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class o_{constructor(t={}){const{canvas:e=$f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=ui,this.toneMappingExposure=1;const v=this;let C=!1,w=0,T=0,P=null,E=-1,M=null;const L=new ge,W=new ge;let z=null;const V=new Yt(0);let X=0,D=e.width,B=e.height,O=1,K=null,Q=null;const rt=new ge(0,0,D,B),dt=new ge(0,0,D,B);let It=!1;const Y=new Cc;let nt=!1,yt=!1;const lt=new he,Ct=new he,zt=new R,Bt=new ge,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function at(){return P===null?O:1}let I=n;function Tt(b,U){return e.getContext(b,U)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${_c}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){const U="webgl2";if(I=Tt(U,b),I===null)throw Tt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let st,bt,ut,kt,Et,A,S,G,$,Z,j,At,pt,St,Kt,ct,vt,Nt,Ht,wt,re,Xt,ee,F;function gt(){st=new um(I),st.init(),Xt=new jg(I,st),bt=new rm(I,st,t,Xt),ut=new Yg(I,st),bt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),kt=new pm(I),Et=new Ig,A=new Zg(I,st,ut,Et,bt,Xt,kt),S=new am(v),G=new hm(v),$=new yd(I),ee=new im(I,$),Z=new fm(I,$,kt,ee),j=new gm(I,Z,$,kt),Ht=new mm(I,bt,A),ct=new om(Et),At=new Lg(v,S,G,st,bt,ee,ct),pt=new s_(v,Et),St=new Ug,Kt=new kg(st),Nt=new nm(v,S,G,ut,j,d,c),vt=new Xg(v,j,bt),F=new r_(I,kt,bt,ut),wt=new sm(I,st,kt),re=new dm(I,st,kt),kt.programs=At.programs,v.capabilities=bt,v.extensions=st,v.properties=Et,v.renderLists=St,v.shadowMap=vt,v.state=ut,v.info=kt}gt();const q=new n_(v,I);this.xr=q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=st.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=st.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(b){b!==void 0&&(O=b,this.setSize(D,B,!1))},this.getSize=function(b){return b.set(D,B)},this.setSize=function(b,U,k=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=b,B=U,e.width=Math.floor(b*O),e.height=Math.floor(U*O),k===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(D*O,B*O).floor()},this.setDrawingBufferSize=function(b,U,k){D=b,B=U,O=k,e.width=Math.floor(b*k),e.height=Math.floor(U*k),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(rt)},this.setViewport=function(b,U,k,H){b.isVector4?rt.set(b.x,b.y,b.z,b.w):rt.set(b,U,k,H),ut.viewport(L.copy(rt).multiplyScalar(O).round())},this.getScissor=function(b){return b.copy(dt)},this.setScissor=function(b,U,k,H){b.isVector4?dt.set(b.x,b.y,b.z,b.w):dt.set(b,U,k,H),ut.scissor(W.copy(dt).multiplyScalar(O).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(b){ut.setScissorTest(It=b)},this.setOpaqueSort=function(b){K=b},this.setTransparentSort=function(b){Q=b},this.getClearColor=function(b){return b.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(b=!0,U=!0,k=!0){let H=0;if(b){let N=!1;if(P!==null){const ht=P.texture.format;N=ht===Ec||ht===bc||ht===Sc}if(N){const ht=P.texture.type,Mt=ht===Zn||ht===Pi||ht===ir||ht===ms||ht===vc||ht===Mc,Rt=Nt.getClearColor(),Pt=Nt.getClearAlpha(),Vt=Rt.r,Zt=Rt.g,Lt=Rt.b;Mt?(_[0]=Vt,_[1]=Zt,_[2]=Lt,_[3]=Pt,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=Vt,g[1]=Zt,g[2]=Lt,g[3]=Pt,I.clearBufferiv(I.COLOR,0,g))}else H|=I.COLOR_BUFFER_BIT}U&&(H|=I.DEPTH_BUFFER_BIT),k&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),St.dispose(),Kt.dispose(),Et.dispose(),S.dispose(),G.dispose(),j.dispose(),ee.dispose(),F.dispose(),At.dispose(),q.dispose(),q.removeEventListener("sessionstart",gr),q.removeEventListener("sessionend",_r),nn.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=kt.autoReset,U=vt.enabled,k=vt.autoUpdate,H=vt.needsUpdate,N=vt.type;gt(),kt.autoReset=b,vt.enabled=U,vt.autoUpdate=k,vt.needsUpdate=H,vt.type=N}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Wt(b){const U=b.target;U.removeEventListener("dispose",Wt),_e(U)}function _e(b){Ne(b),Et.remove(b)}function Ne(b){const U=Et.get(b).programs;U!==void 0&&(U.forEach(function(k){At.releaseProgram(k)}),b.isShaderMaterial&&At.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,k,H,N,ht){U===null&&(U=Qt);const Mt=N.isMesh&&N.matrixWorld.determinant()<0,Rt=Re(b,U,k,H,N);ut.setMaterial(H,Mt);let Pt=k.index,Vt=1;if(H.wireframe===!0){if(Pt=Z.getWireframeAttribute(k),Pt===void 0)return;Vt=2}const Zt=k.drawRange,Lt=k.attributes.position;let ue=Zt.start*Vt,xe=(Zt.start+Zt.count)*Vt;ht!==null&&(ue=Math.max(ue,ht.start*Vt),xe=Math.min(xe,(ht.start+ht.count)*Vt)),Pt!==null?(ue=Math.max(ue,0),xe=Math.min(xe,Pt.count)):Lt!=null&&(ue=Math.max(ue,0),xe=Math.min(xe,Lt.count));const ve=xe-ue;if(ve<0||ve===1/0)return;ee.setup(N,H,Rt,k,Pt);let Ke,fe=wt;if(Pt!==null&&(Ke=$.get(Pt),fe=re,fe.setIndex(Ke)),N.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*at()),fe.setMode(I.LINES)):fe.setMode(I.TRIANGLES);else if(N.isLine){let Ut=H.linewidth;Ut===void 0&&(Ut=1),ut.setLineWidth(Ut*at()),N.isLineSegments?fe.setMode(I.LINES):N.isLineLoop?fe.setMode(I.LINE_LOOP):fe.setMode(I.LINE_STRIP)}else N.isPoints?fe.setMode(I.POINTS):N.isSprite&&fe.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)fe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))fe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ut=N._multiDrawStarts,kn=N._multiDrawCounts,de=N._multiDrawCount,Mn=Pt?$.get(Pt).bytesPerElement:1,Bi=Et.get(H).currentProgram.getUniforms();for(let sn=0;sn<de;sn++)Bi.setValue(I,"_gl_DrawID",sn),fe.render(Ut[sn]/Mn,kn[sn])}else if(N.isInstancedMesh)fe.renderInstances(ue,ve,N.count);else if(k.isInstancedBufferGeometry){const Ut=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,kn=Math.min(k.instanceCount,Ut);fe.renderInstances(ue,ve,kn)}else fe.render(ue,ve)};function oe(b,U,k){b.transparent===!0&&b.side===ln&&b.forceSinglePass===!1?(b.side=Qe,b.needsUpdate=!0,Ft(b,U,k),b.side=fi,b.needsUpdate=!0,Ft(b,U,k),b.side=ln):Ft(b,U,k)}this.compile=function(b,U,k=null){k===null&&(k=b),p=Kt.get(k),p.init(U),x.push(p),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),b!==k&&b.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const H=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ht=N.material;if(ht)if(Array.isArray(ht))for(let Mt=0;Mt<ht.length;Mt++){const Rt=ht[Mt];oe(Rt,k,N),H.add(Rt)}else oe(ht,k,N),H.add(ht)}),x.pop(),p=null,H},this.compileAsync=function(b,U,k=null){const H=this.compile(b,U,k);return new Promise(N=>{function ht(){if(H.forEach(function(Mt){Et.get(Mt).currentProgram.isReady()&&H.delete(Mt)}),H.size===0){N(b);return}setTimeout(ht,10)}st.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let je=null;function vn(b){je&&je(b)}function gr(){nn.stop()}function _r(){nn.start()}const nn=new Qh;nn.setAnimationLoop(vn),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(b){je=b,q.setAnimationLoop(b),b===null?nn.stop():nn.start()},q.addEventListener("sessionstart",gr),q.addEventListener("sessionend",_r),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(U),U=q.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,U,P),p=Kt.get(b,x.length),p.init(U),x.push(p),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Ct),yt=this.localClippingEnabled,nt=ct.init(this.clippingPlanes,yt),m=St.get(b,y.length),m.init(),y.push(m),q.enabled===!0&&q.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&Bn(ht,U,-1/0,v.sortObjects)}Bn(b,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(K,Q),tt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,tt&&Nt.addToRenderList(m,b),this.info.render.frame++,nt===!0&&ct.beginShadows();const k=p.state.shadowsArray;vt.render(k,b,U),nt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const ht=U.cameras;if(N.length>0)for(let Mt=0,Rt=ht.length;Mt<Rt;Mt++){const Pt=ht[Mt];Es(H,N,b,Pt)}tt&&Nt.render(b);for(let Mt=0,Rt=ht.length;Mt<Rt;Mt++){const Pt=ht[Mt];bs(m,b,Pt,Pt.viewport)}}else N.length>0&&Es(H,N,b,U),tt&&Nt.render(b),bs(m,b,U);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(v,b,U),ee.resetDefaultState(),E=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],nt===!0&&ct.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Bn(b,U,k,H){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){H&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ct);const Mt=j.update(b),Rt=b.material;Rt.visible&&m.push(b,Mt,Rt,k,Bt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const Mt=j.update(b),Rt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Bt.copy(Mt.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(Ct)),Array.isArray(Rt)){const Pt=Mt.groups;for(let Vt=0,Zt=Pt.length;Vt<Zt;Vt++){const Lt=Pt[Vt],ue=Rt[Lt.materialIndex];ue&&ue.visible&&m.push(b,Mt,ue,k,Bt.z,Lt)}}else Rt.visible&&m.push(b,Mt,Rt,k,Bt.z,null)}}const ht=b.children;for(let Mt=0,Rt=ht.length;Mt<Rt;Mt++)Bn(ht[Mt],U,k,H)}function bs(b,U,k,H){const N=b.opaque,ht=b.transmissive,Mt=b.transparent;p.setupLightsView(k),nt===!0&&ct.setGlobalState(v.clippingPlanes,k),H&&ut.viewport(L.copy(H)),N.length>0&&et(N,U,k),ht.length>0&&et(ht,U,k),Mt.length>0&&et(Mt,U,k),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Es(b,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Li(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?fr:Zn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const ht=p.state.transmissionRenderTarget[H.id],Mt=H.viewport||L;ht.setSize(Mt.z,Mt.w);const Rt=v.getRenderTarget();v.setRenderTarget(ht),v.getClearColor(V),X=v.getClearAlpha(),X<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Nt.render(k);const Pt=v.toneMapping;v.toneMapping=ui;const Vt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),nt===!0&&ct.setGlobalState(v.clippingPlanes,H),et(b,k,H),A.updateMultisampleRenderTarget(ht),A.updateRenderTargetMipmap(ht),st.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Lt=0,ue=U.length;Lt<ue;Lt++){const xe=U[Lt],ve=xe.object,Ke=xe.geometry,fe=xe.material,Ut=xe.group;if(fe.side===ln&&ve.layers.test(H.layers)){const kn=fe.side;fe.side=Qe,fe.needsUpdate=!0,xt(ve,k,H,Ke,fe,Ut),fe.side=kn,fe.needsUpdate=!0,Zt=!0}}Zt===!0&&(A.updateMultisampleRenderTarget(ht),A.updateRenderTargetMipmap(ht))}v.setRenderTarget(Rt),v.setClearColor(V,X),Vt!==void 0&&(H.viewport=Vt),v.toneMapping=Pt}function et(b,U,k){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ht=b.length;N<ht;N++){const Mt=b[N],Rt=Mt.object,Pt=Mt.geometry,Vt=H===null?Mt.material:H,Zt=Mt.group;Rt.layers.test(k.layers)&&xt(Rt,U,k,Pt,Vt,Zt)}}function xt(b,U,k,H,N,ht){b.onBeforeRender(v,U,k,H,N,ht),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(v,U,k,H,b,ht),N.transparent===!0&&N.side===ln&&N.forceSinglePass===!1?(N.side=Qe,N.needsUpdate=!0,v.renderBufferDirect(k,U,H,N,b,ht),N.side=fi,N.needsUpdate=!0,v.renderBufferDirect(k,U,H,N,b,ht),N.side=ln):v.renderBufferDirect(k,U,H,N,b,ht),b.onAfterRender(v,U,k,H,N,ht)}function Ft(b,U,k){U.isScene!==!0&&(U=Qt);const H=Et.get(b),N=p.state.lights,ht=p.state.shadowsArray,Mt=N.state.version,Rt=At.getParameters(b,N.state,ht,U,k),Pt=At.getProgramCacheKey(Rt);let Vt=H.programs;H.environment=b.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(b.isMeshStandardMaterial?G:S).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Vt===void 0&&(b.addEventListener("dispose",Wt),Vt=new Map,H.programs=Vt);let Zt=Vt.get(Pt);if(Zt!==void 0){if(H.currentProgram===Zt&&H.lightsStateVersion===Mt)return Dt(b,Rt),Zt}else Rt.uniforms=At.getUniforms(b),b.onBeforeCompile(Rt,v),Zt=At.acquireProgram(Rt,Pt),Vt.set(Pt,Zt),H.uniforms=Rt.uniforms;const Lt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),Dt(b,Rt),H.needsLights=Fe(b),H.lightsStateVersion=Mt,H.needsLights&&(Lt.ambientLightColor.value=N.state.ambient,Lt.lightProbe.value=N.state.probe,Lt.directionalLights.value=N.state.directional,Lt.directionalLightShadows.value=N.state.directionalShadow,Lt.spotLights.value=N.state.spot,Lt.spotLightShadows.value=N.state.spotShadow,Lt.rectAreaLights.value=N.state.rectArea,Lt.ltc_1.value=N.state.rectAreaLTC1,Lt.ltc_2.value=N.state.rectAreaLTC2,Lt.pointLights.value=N.state.point,Lt.pointLightShadows.value=N.state.pointShadow,Lt.hemisphereLights.value=N.state.hemi,Lt.directionalShadowMap.value=N.state.directionalShadowMap,Lt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Lt.spotShadowMap.value=N.state.spotShadowMap,Lt.spotLightMatrix.value=N.state.spotLightMatrix,Lt.spotLightMap.value=N.state.spotLightMap,Lt.pointShadowMap.value=N.state.pointShadowMap,Lt.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Zt,H.uniformsList=null,Zt}function ne(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=oo.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Dt(b,U){const k=Et.get(b);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Re(b,U,k,H,N){U.isScene!==!0&&(U=Qt),A.resetTextureUnits();const ht=U.fog,Mt=H.isMeshStandardMaterial?U.environment:null,Rt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:vs,Pt=(H.isMeshStandardMaterial?G:S).get(H.envMap||Mt),Vt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Zt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Lt=!!k.morphAttributes.position,ue=!!k.morphAttributes.normal,xe=!!k.morphAttributes.color;let ve=ui;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ve=v.toneMapping);const Ke=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,fe=Ke!==void 0?Ke.length:0,Ut=Et.get(H),kn=p.state.lights;if(nt===!0&&(yt===!0||b!==M)){const dn=b===M&&H.id===E;ct.setState(H,b,dn)}let de=!1;H.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==kn.state.version||Ut.outputColorSpace!==Rt||N.isBatchedMesh&&Ut.batching===!1||!N.isBatchedMesh&&Ut.batching===!0||N.isBatchedMesh&&Ut.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ut.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ut.instancing===!1||!N.isInstancedMesh&&Ut.instancing===!0||N.isSkinnedMesh&&Ut.skinning===!1||!N.isSkinnedMesh&&Ut.skinning===!0||N.isInstancedMesh&&Ut.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ut.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ut.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ut.instancingMorph===!1&&N.morphTexture!==null||Ut.envMap!==Pt||H.fog===!0&&Ut.fog!==ht||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ct.numPlanes||Ut.numIntersection!==ct.numIntersection)||Ut.vertexAlphas!==Vt||Ut.vertexTangents!==Zt||Ut.morphTargets!==Lt||Ut.morphNormals!==ue||Ut.morphColors!==xe||Ut.toneMapping!==ve||Ut.morphTargetsCount!==fe)&&(de=!0):(de=!0,Ut.__version=H.version);let Mn=Ut.currentProgram;de===!0&&(Mn=Ft(H,U,N));let Bi=!1,sn=!1,ws=!1;const Me=Mn.getUniforms(),Rn=Ut.uniforms;if(ut.useProgram(Mn.program)&&(Bi=!0,sn=!0,ws=!0),H.id!==E&&(E=H.id,sn=!0),Bi||M!==b){ut.buffers.depth.getReversed()?(lt.copy(b.projectionMatrix),jf(lt),Kf(lt),Me.setValue(I,"projectionMatrix",lt)):Me.setValue(I,"projectionMatrix",b.projectionMatrix),Me.setValue(I,"viewMatrix",b.matrixWorldInverse);const Kn=Me.map.cameraPosition;Kn!==void 0&&Kn.setValue(I,zt.setFromMatrixPosition(b.matrixWorld)),bt.logarithmicDepthBuffer&&Me.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Me.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,sn=!0,ws=!0)}if(N.isSkinnedMesh){Me.setOptional(I,N,"bindMatrix"),Me.setOptional(I,N,"bindMatrixInverse");const dn=N.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Me.setValue(I,"boneTexture",dn.boneTexture,A))}N.isBatchedMesh&&(Me.setOptional(I,N,"batchingTexture"),Me.setValue(I,"batchingTexture",N._matricesTexture,A),Me.setOptional(I,N,"batchingIdTexture"),Me.setValue(I,"batchingIdTexture",N._indirectTexture,A),Me.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&Me.setValue(I,"batchingColorTexture",N._colorsTexture,A));const Ts=k.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&Ht.update(N,k,Mn),(sn||Ut.receiveShadow!==N.receiveShadow)&&(Ut.receiveShadow=N.receiveShadow,Me.setValue(I,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Rn.envMap.value=Pt,Rn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(Rn.envMapIntensity.value=U.environmentIntensity),sn&&(Me.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ut.needsLights&&ce(Rn,ws),ht&&H.fog===!0&&pt.refreshFogUniforms(Rn,ht),pt.refreshMaterialUniforms(Rn,H,O,B,p.state.transmissionRenderTarget[b.id]),oo.upload(I,ne(Ut),Rn,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(oo.upload(I,ne(Ut),Rn,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Me.setValue(I,"center",N.center),Me.setValue(I,"modelViewMatrix",N.modelViewMatrix),Me.setValue(I,"normalMatrix",N.normalMatrix),Me.setValue(I,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const dn=H.uniformsGroups;for(let Kn=0,Jn=dn.length;Kn<Jn;Kn++){const Gc=dn[Kn];F.update(Gc,Mn),F.bind(Gc,Mn)}}return Mn}function ce(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Fe(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,U,k){Et.get(b.texture).__webglTexture=U,Et.get(b.depthTexture).__webglTexture=k;const H=Et.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const k=Et.get(b);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,k=0){P=b,w=U,T=k;let H=!0,N=null,ht=!1,Mt=!1;if(b){const Pt=Et.get(b);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(Pt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Pt.__hasExternalTextures)A.rebindTextures(b,Et.get(b.texture).__webglTexture,Et.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Lt=b.depthTexture;if(Pt.__boundDepthTexture!==Lt){if(Lt!==null&&Et.has(Lt)&&(b.width!==Lt.image.width||b.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Vt=b.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);const Zt=Et.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Zt[U])?N=Zt[U][k]:N=Zt[U],ht=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?N=Et.get(b).__webglMultisampledFramebuffer:Array.isArray(Zt)?N=Zt[k]:N=Zt,L.copy(b.viewport),W.copy(b.scissor),z=b.scissorTest}else L.copy(rt).multiplyScalar(O).floor(),W.copy(dt).multiplyScalar(O).floor(),z=It;if(ut.bindFramebuffer(I.FRAMEBUFFER,N)&&H&&ut.drawBuffers(b,N),ut.viewport(L),ut.scissor(W),ut.setScissorTest(z),ht){const Pt=Et.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pt.__webglTexture,k)}else if(Mt){const Pt=Et.get(b.texture),Vt=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,k||0,Vt)}E=-1},this.readRenderTargetPixels=function(b,U,k,H,N,ht,Mt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){ut.bindFramebuffer(I.FRAMEBUFFER,Rt);try{const Pt=b.texture,Vt=Pt.format,Zt=Pt.type;if(!bt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-H&&k>=0&&k<=b.height-N&&I.readPixels(U,k,H,N,Xt.convert(Vt),Xt.convert(Zt),ht)}finally{const Pt=P!==null?Et.get(P).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(b,U,k,H,N,ht,Mt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Et.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){const Pt=b.texture,Vt=Pt.format,Zt=Pt.type;if(!bt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-H&&k>=0&&k<=b.height-N){ut.bindFramebuffer(I.FRAMEBUFFER,Rt);const Lt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),I.readPixels(U,k,H,N,Xt.convert(Vt),Xt.convert(Zt),0);const ue=P!==null?Et.get(P).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,ue);const xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zf(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Lt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(Lt),I.deleteSync(xe),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,k=0){b.isTexture!==!0&&(Xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const H=Math.pow(2,-k),N=Math.floor(b.image.width*H),ht=Math.floor(b.image.height*H),Mt=U!==null?U.x:0,Rt=U!==null?U.y:0;A.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,Mt,Rt,N,ht),ut.unbindTexture()},this.copyTextureToTexture=function(b,U,k=null,H=null,N=0){b.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],U=arguments[2],N=arguments[3]||0,k=null);let ht,Mt,Rt,Pt,Vt,Zt,Lt,ue,xe;const ve=b.isCompressedTexture?b.mipmaps[N]:b.image;k!==null?(ht=k.max.x-k.min.x,Mt=k.max.y-k.min.y,Rt=k.isBox3?k.max.z-k.min.z:1,Pt=k.min.x,Vt=k.min.y,Zt=k.isBox3?k.min.z:0):(ht=ve.width,Mt=ve.height,Rt=ve.depth||1,Pt=0,Vt=0,Zt=0),H!==null?(Lt=H.x,ue=H.y,xe=H.z):(Lt=0,ue=0,xe=0);const Ke=Xt.convert(U.format),fe=Xt.convert(U.type);let Ut;U.isData3DTexture?(A.setTexture3D(U,0),Ut=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Ut=I.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Ut=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const kn=I.getParameter(I.UNPACK_ROW_LENGTH),de=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Mn=I.getParameter(I.UNPACK_SKIP_PIXELS),Bi=I.getParameter(I.UNPACK_SKIP_ROWS),sn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);const ws=b.isDataArrayTexture||b.isData3DTexture,Me=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Rn=Et.get(b),Ts=Et.get(U),dn=Et.get(Rn.__renderTarget),Kn=Et.get(Ts.__renderTarget);ut.bindFramebuffer(I.READ_FRAMEBUFFER,dn.__webglFramebuffer),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Jn=0;Jn<Rt;Jn++)ws&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(b).__webglTexture,N,Zt+Jn),b.isDepthTexture?(Me&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Et.get(U).__webglTexture,N,xe+Jn),I.blitFramebuffer(Pt,Vt,ht,Mt,Lt,ue,ht,Mt,I.DEPTH_BUFFER_BIT,I.NEAREST)):Me?I.copyTexSubImage3D(Ut,N,Lt,ue,xe+Jn,Pt,Vt,ht,Mt):I.copyTexSubImage2D(Ut,N,Lt,ue,xe+Jn,Pt,Vt,ht,Mt);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Me?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Ut,N,Lt,ue,xe,ht,Mt,Rt,Ke,fe,ve.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Ut,N,Lt,ue,xe,ht,Mt,Rt,Ke,ve.data):I.texSubImage3D(Ut,N,Lt,ue,xe,ht,Mt,Rt,Ke,fe,ve):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,N,Lt,ue,ht,Mt,Ke,fe,ve.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,N,Lt,ue,ve.width,ve.height,Ke,ve.data):I.texSubImage2D(I.TEXTURE_2D,N,Lt,ue,ht,Mt,Ke,fe,ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,kn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,de),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Mn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,sn),N===0&&U.generateMipmaps&&I.generateMipmap(Ut),ut.unbindTexture()},this.copyTextureToTexture3D=function(b,U,k=null,H=null,N=0){return b.isTexture!==!0&&(Xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,b=arguments[2],U=arguments[3],N=arguments[4]||0),Xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,k,H,N)},this.initRenderTarget=function(b){Et.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),ut.unbindTexture()},this.resetState=function(){w=0,T=0,P=null,ut.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class a_ extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class c_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new R;class fo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new fo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ii extends jn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ts;const Ls=new R,es=new R,ns=new R,is=new ot,Is=new ot,ou=new he,Br=new R,Ds=new R,kr=new R,Bl=new ot,oa=new ot,kl=new ot;class xs extends Ce{constructor(t=new Ii){if(super(),this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new c_(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new fo(n,3,0,!1)),ts.setAttribute("uv",new fo(n,2,3,!1))}this.geometry=ts,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),es.setFromMatrixScale(this.matrixWorld),ou.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&es.multiplyScalar(-ns.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Gr(Br.set(-.5,-.5,0),ns,o,es,s,r),Gr(Ds.set(.5,-.5,0),ns,o,es,s,r),Gr(kr.set(.5,.5,0),ns,o,es,s,r),Bl.set(0,0),oa.set(1,0),kl.set(1,1);let a=t.ray.intersectTriangle(Br,Ds,kr,!1,Ls);if(a===null&&(Gr(Ds.set(-.5,.5,0),ns,o,es,s,r),oa.set(0,1),a=t.ray.intersectTriangle(Br,kr,Ds,!1,Ls),a===null))return;const c=t.ray.origin.distanceTo(Ls);c<t.near||c>t.far||e.push({distance:c,point:Ls.clone(),uv:gn.getInterpolation(Ls,Br,Ds,kr,Bl,oa,kl,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Gr(i,t,e,n,s,r){is.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Is.x=r*is.x-s*is.y,Is.y=s*is.x+r*is.y):Is.copy(is),i.copy(t),i.x+=Is.x,i.y+=Is.y,i.applyMatrix4(ou)}class l_ extends Ge{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ze,h=Ze,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gl extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ss=new he,Hl=new he,Hr=[],Vl=new Ni,h_=new he,Us=new te,Ns=new Fi;class u_ extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,h_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Vl.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Vl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Ns.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),Hl.multiplyMatrices(n,ss),Us.matrixWorld=Hl,Us.raycast(t,Hr);for(let o=0,a=Hr.length;o<a;o++){const c=Hr[o];c.instanceId=r,c.object=this,e.push(c)}Hr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new l_(new Float32Array(s*this.count),s,this.count,yc,Dn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class au extends jn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const po=new R,mo=new R,Wl=new he,Fs=new wo,Vr=new Fi,aa=new R,Xl=new R;class f_ extends Ce{constructor(t=new ye,e=new au){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)po.fromBufferAttribute(e,s-1),mo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=po.distanceTo(mo);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(s),Vr.radius+=r,t.ray.intersectsSphere(Vr)===!1)return;Wl.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(Wl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=l){const p=h.getX(g),y=h.getX(g+1),x=Wr(this,t,Fs,c,p,y);x&&e.push(x)}if(this.isLineLoop){const g=h.getX(_-1),m=h.getX(d),p=Wr(this,t,Fs,c,g,m);p&&e.push(p)}}else{const d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=l){const p=Wr(this,t,Fs,c,g,g+1);p&&e.push(p)}if(this.isLineLoop){const g=Wr(this,t,Fs,c,_-1,d);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(po.fromBufferAttribute(o,s),mo.fromBufferAttribute(o,r),e.distanceSqToSegment(po,mo,aa,Xl)>n)return;aa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(aa);if(!(c<t.near||c>t.far))return{distance:c,point:Xl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const ql=new R,Yl=new R;class d_ extends f_{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ql.fromBufferAttribute(e,s),Yl.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ql.distanceTo(Yl);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cu extends jn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const $l=new he,ac=new wo,Xr=new Fi,qr=new R;class Ao extends Ce{constructor(t=new ye,e=new cu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(s),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;$l.copy(s).invert(),ac.copy(t.ray).applyMatrix4($l);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=f,g=d;_<g;_++){const m=l.getX(_);qr.fromBufferAttribute(u,m),Zl(qr,m,c,s,t,e,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=f,g=d;_<g;_++)qr.fromBufferAttribute(u,_),Zl(qr,_,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zl(i,t,e,n,s,r,o){const a=ac.distanceSqToPoint(i);if(a<e){const c=new R;ac.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class di extends Ge{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ot:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],r=[],o=[],a=new R,c=new he;for(let d=0;d<=t;d++){const _=d/t;s[d]=this.getTangentAt(_,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ze(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],d*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Pc extends zn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class p_ extends Pc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Lc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Yr=new R,ca=new Lc,la=new Lc,ha=new Lc;class cc extends zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Yr.subVectors(s[0],s[1]).add(s[0]),l=Yr);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Yr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),ca.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,_,g,m),la.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,_,g,m),ha.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),la.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ha.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ca.calc(c),la.calc(c),ha.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jl(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function m_(i,t){const e=1-i;return e*e*t}function g_(i,t){return 2*(1-i)*i*t}function __(i,t){return i*i*t}function js(i,t,e,n){return m_(i,t)+g_(i,e)+__(i,n)}function x_(i,t){const e=1-i;return e*e*e*t}function v_(i,t){const e=1-i;return 3*e*e*i*t}function M_(i,t){return 3*(1-i)*i*i*t}function y_(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return x_(i,t)+v_(i,e)+M_(i,n)+y_(i,s)}class lu extends zn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class S_ extends zn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ks(t,s.x,r.x,o.x,a.x),Ks(t,s.y,r.y,o.y,a.y),Ks(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hu extends zn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b_ extends zn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uu extends zn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fu extends zn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(js(t,s.x,r.x,o.x),js(t,s.y,r.y,o.y),js(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(jl(a,c.x,l.x,h.x,u.x),jl(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var go=Object.freeze({__proto__:null,ArcCurve:p_,CatmullRomCurve3:cc,CubicBezierCurve:lu,CubicBezierCurve3:S_,EllipseCurve:Pc,LineCurve:hu,LineCurve3:b_,QuadraticBezierCurve:uu,QuadraticBezierCurve3:fu,SplineCurve:du});class E_ extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new go[s.type]().fromJSON(s))}return this}}class Kl extends E_{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hu(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new uu(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new lu(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new du(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Pc(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ic extends ye{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ze(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,u=new R,f=new ot,d=new R,_=new R,g=new R;let m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(_)}for(let y=0;y<=e;y++){const x=n+y*h*s,v=Math.sin(x),C=Math.cos(x);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*C,o.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),a.push(f.x,f.y);const T=c[3*w+0]*v,P=c[3*w+1],E=c[3*w+0]*C;l.push(T,P,E)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const v=x+y*t.length,C=v,w=v+t.length,T=v+t.length+1,P=v+1;r.push(C,w,P),r.push(T,P,w)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.points,t.segments,t.phiStart,t.phiLength)}}class Fn extends ye{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let _=0;const g=[],m=n/2;let p=0;y(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function y(){const v=new R,C=new R;let w=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const E=[],M=P/r,L=M*(e-t)+t;for(let W=0;W<=s;W++){const z=W/s,V=z*c+a,X=Math.sin(V),D=Math.cos(V);C.x=L*X,C.y=-M*n+m,C.z=L*D,u.push(C.x,C.y,C.z),v.set(X,T,D).normalize(),f.push(v.x,v.y,v.z),d.push(z,1-M),E.push(_++)}g.push(E)}for(let P=0;P<s;P++)for(let E=0;E<r;E++){const M=g[E][P],L=g[E+1][P],W=g[E+1][P+1],z=g[E][P+1];(t>0||E!==0)&&(h.push(M,L,z),w+=3),(e>0||E!==r-1)&&(h.push(L,W,z),w+=3)}l.addGroup(p,w,0),p+=w}function x(v){const C=_,w=new ot,T=new R;let P=0;const E=v===!0?t:e,M=v===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),_++;const L=_;for(let W=0;W<=s;W++){const V=W/s*c+a,X=Math.cos(V),D=Math.sin(V);T.x=E*D,T.y=m*M,T.z=E*X,u.push(T.x,T.y,T.z),f.push(0,M,0),w.x=X*.5+.5,w.y=D*.5*M+.5,d.push(w.x,w.y),_++}for(let W=0;W<s;W++){const z=C+W,V=L+W;v===!0?h.push(V,V+1,z):h.push(V+1,V,z),P+=3}l.addGroup(p,P,v===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class li extends Fn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new li(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Co extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new R,v=new R,C=new R;for(let w=0;w<e.length;w+=3)d(e[w+0],x),d(e[w+1],v),d(e[w+2],C),c(x,v,C,y)}function c(y,x,v,C){const w=C+1,T=[];for(let P=0;P<=w;P++){T[P]=[];const E=y.clone().lerp(v,P/w),M=x.clone().lerp(v,P/w),L=w-P;for(let W=0;W<=L;W++)W===0&&P===w?T[P][W]=E:T[P][W]=E.clone().lerp(M,W/L)}for(let P=0;P<w;P++)for(let E=0;E<2*(w-P)-1;E++){const M=Math.floor(E/2);E%2===0?(f(T[P][M+1]),f(T[P+1][M]),f(T[P][M])):(f(T[P][M+1]),f(T[P+1][M+1]),f(T[P+1][M]))}}function l(y){const x=new R;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const y=new R;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=m(y)/2/Math.PI+.5,C=p(y)/Math.PI+.5;o.push(v,1-C)}_(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],v=o[y+2],C=o[y+4],w=Math.max(x,v,C),T=Math.min(x,v,C);w>.9&&T<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),C<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){const v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function _(){const y=new R,x=new R,v=new R,C=new R,w=new ot,T=new ot,P=new ot;for(let E=0,M=0;E<r.length;E+=9,M+=6){y.set(r[E+0],r[E+1],r[E+2]),x.set(r[E+3],r[E+4],r[E+5]),v.set(r[E+6],r[E+7],r[E+8]),w.set(o[M+0],o[M+1]),T.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),C.copy(y).add(x).add(v).divideScalar(3);const L=m(C);g(w,M+0,y,L),g(T,M+2,x,L),g(P,M+4,v,L)}}function g(y,x,v,C){C<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.vertices,t.indices,t.radius,t.details)}}class Ro extends Kl{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Kl().fromJSON(s))}return this}}const w_={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=pu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,f,d;if(n&&(r=P_(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let _=e;_<s;_+=e)u=i[_],f=i[_+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return or(r,o,e,a,c,d,0),o}};function pu(i,t,e,n,s){let r,o;if(s===G_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=Jl(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=Jl(r,i[r],i[r+1],o);return o&&Po(o,o.next)&&(cr(o),o=o.next),o}function Di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Po(e,e.next)||Se(e.prev,e,e.next)===0)){if(cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function or(i,t,e,n,s,r,o){if(!i)return;!o&&r&&N_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?A_(i,n,s,r):T_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),cr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=C_(Di(i),t,e),or(i,t,e,n,s,r,2)):o===2&&R_(i,t,e,n,s,r):or(Di(i),t,e,n,s,r,1);break}}}function T_(i){const t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&cs(s,a,r,c,o,l,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function A_(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,_=h<u?h<f?h:f:u<f?u:f,g=a>c?a>l?a:l:c>l?c:l,m=h>u?h>f?h:f:u>f?u:f,p=lc(d,_,t,e,n),y=lc(g,m,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=d&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&cs(a,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=d&&v.x<=g&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&cs(a,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=g&&x.y>=_&&x.y<=m&&x!==s&&x!==o&&cs(a,h,c,u,l,f,x.x,x.y)&&Se(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=g&&v.y>=_&&v.y<=m&&v!==s&&v!==o&&cs(a,h,c,u,l,f,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function C_(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Po(s,r)&&mu(s,n,n.next,r)&&ar(s,r)&&ar(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),cr(n),cr(n.next),n=i=r),n=n.next}while(n!==i);return Di(n)}function R_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&z_(o,a)){let c=gu(o,a);o=Di(o,o.next),c=Di(c,c.next),or(o,t,e,n,s,r,0),or(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function P_(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=pu(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(O_(l));for(s.sort(L_),r=0;r<s.length;r++)e=I_(s[r],e);return e}function L_(i,t){return i.x-t.x}function I_(i,t){const e=D_(i,t);if(!e)return t;const n=gu(e,i);return Di(n,n.next),Di(e,e.next)}function D_(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&cs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),ar(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&U_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function U_(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function N_(i,t,e,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,F_(s)}function F_(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function O_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function z_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!B_(i,t)&&(ar(i,t)&&ar(t,i)&&k_(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Po(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Po(i,t){return i.x===t.x&&i.y===t.y}function mu(i,t,e,n){const s=Zr(Se(i,t,e)),r=Zr(Se(i,t,n)),o=Zr(Se(e,n,i)),a=Zr(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&$r(i,e,t)||r===0&&$r(i,n,t)||o===0&&$r(e,i,n)||a===0&&$r(e,t,n))}function $r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Zr(i){return i>0?1:i<0?-1:0}function B_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ar(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function k_(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gu(i,t){const e=new hc(i.i,i.x,i.y),n=new hc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jl(i,t,e,n){const s=new hc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function G_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Js{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Js.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Ql(t),th(n,t);let o=t.length;e.forEach(Ql);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,th(n,e[c]);const a=w_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Ql(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function th(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class dr extends ye{constructor(t=new Ro([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new se(s,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:H_;let x,v=!1,C,w,T,P;p&&(x=p.getSpacedPoints(h),v=!0,f=!1,C=p.computeFrenetFrames(h,!1),w=new R,T=new R,P=new R),f||(m=0,d=0,_=0,g=0);const E=a.extractPoints(l);let M=E.shape;const L=E.holes;if(!Js.isClockWise(M)){M=M.reverse();for(let tt=0,at=L.length;tt<at;tt++){const I=L[tt];Js.isClockWise(I)&&(L[tt]=I.reverse())}}const z=Js.triangulateShape(M,L),V=M;for(let tt=0,at=L.length;tt<at;tt++){const I=L[tt];M=M.concat(I)}function X(tt,at,I){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(at,I)}const D=M.length,B=z.length;function O(tt,at,I){let Tt,st,bt;const ut=tt.x-at.x,kt=tt.y-at.y,Et=I.x-tt.x,A=I.y-tt.y,S=ut*ut+kt*kt,G=ut*A-kt*Et;if(Math.abs(G)>Number.EPSILON){const $=Math.sqrt(S),Z=Math.sqrt(Et*Et+A*A),j=at.x-kt/$,At=at.y+ut/$,pt=I.x-A/Z,St=I.y+Et/Z,Kt=((pt-j)*A-(St-At)*Et)/(ut*A-kt*Et);Tt=j+ut*Kt-tt.x,st=At+kt*Kt-tt.y;const ct=Tt*Tt+st*st;if(ct<=2)return new ot(Tt,st);bt=Math.sqrt(ct/2)}else{let $=!1;ut>Number.EPSILON?Et>Number.EPSILON&&($=!0):ut<-Number.EPSILON?Et<-Number.EPSILON&&($=!0):Math.sign(kt)===Math.sign(A)&&($=!0),$?(Tt=-kt,st=ut,bt=Math.sqrt(S)):(Tt=ut,st=kt,bt=Math.sqrt(S/2))}return new ot(Tt/bt,st/bt)}const K=[];for(let tt=0,at=V.length,I=at-1,Tt=tt+1;tt<at;tt++,I++,Tt++)I===at&&(I=0),Tt===at&&(Tt=0),K[tt]=O(V[tt],V[I],V[Tt]);const Q=[];let rt,dt=K.concat();for(let tt=0,at=L.length;tt<at;tt++){const I=L[tt];rt=[];for(let Tt=0,st=I.length,bt=st-1,ut=Tt+1;Tt<st;Tt++,bt++,ut++)bt===st&&(bt=0),ut===st&&(ut=0),rt[Tt]=O(I[Tt],I[bt],I[ut]);Q.push(rt),dt=dt.concat(rt)}for(let tt=0;tt<m;tt++){const at=tt/m,I=d*Math.cos(at*Math.PI/2),Tt=_*Math.sin(at*Math.PI/2)+g;for(let st=0,bt=V.length;st<bt;st++){const ut=X(V[st],K[st],Tt);lt(ut.x,ut.y,-I)}for(let st=0,bt=L.length;st<bt;st++){const ut=L[st];rt=Q[st];for(let kt=0,Et=ut.length;kt<Et;kt++){const A=X(ut[kt],rt[kt],Tt);lt(A.x,A.y,-I)}}}const It=_+g;for(let tt=0;tt<D;tt++){const at=f?X(M[tt],dt[tt],It):M[tt];v?(T.copy(C.normals[0]).multiplyScalar(at.x),w.copy(C.binormals[0]).multiplyScalar(at.y),P.copy(x[0]).add(T).add(w),lt(P.x,P.y,P.z)):lt(at.x,at.y,0)}for(let tt=1;tt<=h;tt++)for(let at=0;at<D;at++){const I=f?X(M[at],dt[at],It):M[at];v?(T.copy(C.normals[tt]).multiplyScalar(I.x),w.copy(C.binormals[tt]).multiplyScalar(I.y),P.copy(x[tt]).add(T).add(w),lt(P.x,P.y,P.z)):lt(I.x,I.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){const at=tt/m,I=d*Math.cos(at*Math.PI/2),Tt=_*Math.sin(at*Math.PI/2)+g;for(let st=0,bt=V.length;st<bt;st++){const ut=X(V[st],K[st],Tt);lt(ut.x,ut.y,u+I)}for(let st=0,bt=L.length;st<bt;st++){const ut=L[st];rt=Q[st];for(let kt=0,Et=ut.length;kt<Et;kt++){const A=X(ut[kt],rt[kt],Tt);v?lt(A.x,A.y+x[h-1].y,x[h-1].x+I):lt(A.x,A.y,u+I)}}}Y(),nt();function Y(){const tt=s.length/3;if(f){let at=0,I=D*at;for(let Tt=0;Tt<B;Tt++){const st=z[Tt];Ct(st[2]+I,st[1]+I,st[0]+I)}at=h+m*2,I=D*at;for(let Tt=0;Tt<B;Tt++){const st=z[Tt];Ct(st[0]+I,st[1]+I,st[2]+I)}}else{for(let at=0;at<B;at++){const I=z[at];Ct(I[2],I[1],I[0])}for(let at=0;at<B;at++){const I=z[at];Ct(I[0]+D*h,I[1]+D*h,I[2]+D*h)}}n.addGroup(tt,s.length/3-tt,0)}function nt(){const tt=s.length/3;let at=0;yt(V,at),at+=V.length;for(let I=0,Tt=L.length;I<Tt;I++){const st=L[I];yt(st,at),at+=st.length}n.addGroup(tt,s.length/3-tt,1)}function yt(tt,at){let I=tt.length;for(;--I>=0;){const Tt=I;let st=I-1;st<0&&(st=tt.length-1);for(let bt=0,ut=h+m*2;bt<ut;bt++){const kt=D*bt,Et=D*(bt+1),A=at+Tt+kt,S=at+st+kt,G=at+st+Et,$=at+Tt+Et;zt(A,S,G,$)}}}function lt(tt,at,I){c.push(tt),c.push(at),c.push(I)}function Ct(tt,at,I){Bt(tt),Bt(at),Bt(I);const Tt=s.length/3,st=y.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Qt(st[0]),Qt(st[1]),Qt(st[2])}function zt(tt,at,I,Tt){Bt(tt),Bt(at),Bt(Tt),Bt(at),Bt(I),Bt(Tt);const st=s.length/3,bt=y.generateSideWallUV(n,s,st-6,st-3,st-2,st-1);Qt(bt[0]),Qt(bt[1]),Qt(bt[3]),Qt(bt[1]),Qt(bt[2]),Qt(bt[3])}function Bt(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function Qt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return V_(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new go[s.type]().fromJSON(s)),new dr(n,t.options)}}const H_={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ot(r,o),new ot(a,c),new ot(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],_=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ot(o,1-c),new ot(l,1-u),new ot(f,1-_),new ot(g,1-p)]:[new ot(a,1-c),new ot(h,1-u),new ot(d,1-_),new ot(m,1-p)]}};function V_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Dc extends Co{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Dc(t.radius,t.detail)}}class Uc extends Co{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Uc(t.radius,t.detail)}}class Oi extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new R,f=new R,d=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const w=C/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+x*a),_.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),m.push(w+v,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=h[p][y+1],v=h[p][y],C=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(x,v,w),(p!==n-1||c<Math.PI)&&d.push(v,C,w)}this.setIndex(d),this.setAttribute("position",new se(_,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nc extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let _=0;_<=s;_++){const g=_/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=s;_++){const g=(s+1)*d+_-1,m=(s+1)*(d-1)+_-1,p=(s+1)*(d-1)+_,y=(s+1)*d+_;o.push(g,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _o extends ye{constructor(t=new fu(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,c=new R,l=new ot;let h=new R;const u=[],f=[],d=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function g(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),p()}function m(x){h=t.getPointAt(x/e,h);const v=o.normals[x],C=o.binormals[x];for(let w=0;w<=s;w++){const T=w/s*Math.PI*2,P=Math.sin(T),E=-Math.cos(T);c.x=E*v.x+P*C.x,c.y=E*v.y+P*C.y,c.z=E*v.z+P*C.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){const C=(s+1)*(x-1)+(v-1),w=(s+1)*x+(v-1),T=(s+1)*x+v,P=(s+1)*(x-1)+v;_.push(C,w,P),_.push(w,T,P)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new _o(new go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class pr extends jn{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Yt(16777215),this.specular=new Yt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zi extends jn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const eh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class _u{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],_=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null}}}const W_=new _u;class Fc{constructor(t){this.manager=t!==void 0?t:W_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";class X_ extends Fc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=eh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=rr("img");function c(){h(),eh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class xu extends Fc{constructor(t){super(t)}load(t,e,n,s){const r=new Ge,o=new X_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Lo extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class q_ extends Lo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new he,nh=new R,ih=new R;class vu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(nh),ih.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ih),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const sh=new he,Os=new R,fa=new R;class Y_ extends vu{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Os.setFromMatrixPosition(t.matrixWorld),n.position.copy(Os),fa.copy(n.position),fa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fa),n.updateMatrixWorld(),s.makeTranslation(-Os.x,-Os.y,-Os.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh)}}class Mu extends Lo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Y_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $_ extends vu{constructor(){super(new tu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Z_ extends Lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new $_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class j_ extends Lo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class K_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=rh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=rh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function rh(){return performance.now()}const oh=new he;class J_{constructor(t,e,n=0,s=1/0){this.ray=new wo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ac,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return oh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oh),this}intersectObject(t,e=!0,n=[]){return uc(t,this,n,e),n.sort(ah),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uc(t[s],this,n,e);return n.sort(ah),n}}function ah(i,t){return i.distance-t.distance}function uc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)uc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);const yu=[{id:"jingle",title:"ジングルベル",origin:"James Pierpont 作曲（1857年）",beats:4,bpm:184,shift:5,melody:`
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
      F:1 C:1 G:1 Am:1 | G:2 C:1 F:1 | C G7 | C`}],Su={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function Q_(i){const t=/^([a-g])(#|b)?(\d)$/.exec(i);if(!t)throw new Error(`音名を読めません: ${i}`);return(Number(t[3])+1)*12+Su[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)}const tx=i=>i.split("|").map(t=>t.trim().split(/\s+/).filter(Boolean));function ch(i,t,e,n,s){const r=[];let o=0;return tx(i).forEach((a,c)=>{let l=0;for(const h of a){const[u,f]=h.split(":"),d=f===void 0?s?t/a.length:1:Number(f);if(!(d>0))throw new Error(`${e} ${c+1}小節め: 拍数を読めません: ${h}`);const _=n(u);_!==null&&r.push({at:o+l,dur:d,value:_}),l+=d}if(Math.abs(l-t)>1e-6)throw new Error(`${e} ${c+1}小節め: ${t}拍のはずが ${l}拍です`);o+=t}),{items:r,length:o}}const ex={"":[0,4,7],m:[0,3,7],7:[0,4,10]};function nx(i){const t=/^([A-G])(#|b)?(m|7)?$/.exec(i);if(!t)throw new Error(`コード名を読めません: ${i}`);return{root:(Su[t[1].toLowerCase()]+(t[2]==="#"?1:t[2]==="b"?11:0))%12,intervals:ex[t[3]??""]}}function bu(i){const t=ch(i.melody,i.beats,`${i.id} 旋律`,n=>n==="r"?null:Q_(n),!1),e=ch(i.chords,i.beats,`${i.id} 和音`,nx,!0);if(t.length!==e.length)throw new Error(`${i.id}: 旋律は${t.length}拍、和音は${e.length}拍で、長さが違います`);return{id:i.id,title:i.title,beats:i.beats,bpm:i.bpm,length:t.length,notes:t.items.map(n=>({at:n.at,dur:n.dur,midi:n.value+i.shift})),chords:e.items.map(n=>{const s=(n.value.root+i.shift)%12,r=40+((s-40)%12+12)%12;return{at:n.at,dur:n.dur,bass:r,tones:n.value.intervals.map(o=>55+(((s+o)%12-55)%12+12)%12)}})}}function Eu(i){const t=yu.find(e=>e.id===i);if(!t)throw new Error(`曲がありません: ${i}`);return t}const da=i=>440*2**((i-69)/12),ix=3,sx=.4,fc=.12,rx=120,lh=new WeakMap;function ox(i){const t=lh.get(i);if(t)return t;const e=i.sampleRate,n=Math.floor(e*.22),s=i.createBuffer(1,n,e),r=s.getChannelData(0);let o=12345;const a=()=>(o=o*1103515245+12345&2147483647)/2147483647;for(let l=0;l<9;l++){const h=Math.floor(a()*e*.035),u=4300+a()*5200,f=22+a()*26,d=.35+a()*.65;for(let _=h;_<n;_++){const g=(_-h)/e;r[_]+=d*Math.exp(-g*f)*(Math.sin(2*Math.PI*u*g)+.5*Math.sin(2*Math.PI*u*1.51*g))}}let c=0;for(let l=0;l<n;l++)c=Math.max(c,Math.abs(r[l]));for(let l=0;l<n;l++)r[l]=r[l]/c*Math.min(1,(n-l)/(e*.02));return lh.set(i,s),s}function wu(i,t,e,n){const s=i.createBufferSource();s.buffer=ox(i);const r=i.createGain();r.gain.value=n,s.connect(r).connect(t),s.start(e)}function Ys(i,t,e,n,s,r){for(const[o,a,c]of[[1,1,1],[2,.32,.6],[4.07,.16,.32]]){if(e*o>14e3)continue;const l=i.createOscillator(),h=i.createGain();l.frequency.value=e*o,h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(r*a,n+.004),h.gain.exponentialRampToValueAtTime(1e-4,n+s*c),l.connect(h).connect(t),l.start(n),l.stop(n+s*c+.02)}}function rs(i,t,e,n,s,r,o,a){const c=i.createOscillator(),l=i.createGain();c.type=e,c.frequency.setValueAtTime(n,s),a&&c.frequency.exponentialRampToValueAtTime(a,s+r),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(o,s+.012),l.gain.setValueAtTime(o,s+Math.max(.012,r*.35)),l.gain.exponentialRampToValueAtTime(1e-4,s+r),c.connect(l).connect(t),c.start(s),c.stop(s+r+.02)}function ax(i,t){const e=[],n=(r,o)=>e.push({at:r,play:o}),s=i.beats===3;for(const r of i.notes){const o=da(r.midi);if(t==="pop")n(r.at,(a,c,l,h)=>{rs(a,c,"triangle",o,l,Math.max(.16,r.dur*h*.95),.034),Ys(a,c,o*2,l,.5,.012)});else{const a=t==="box";n(r.at,(c,l,h,u)=>{Ys(c,l,o*(a?2:1),h,Math.max(a?1.1:1.3,r.dur*u*1.3),a?.05:.058),a||Ys(c,l,o*2,h,.8,.014)})}}for(const r of i.chords){const o=da(r.bass),a=r.tones.map(da);if(t==="pop"){n(r.at,(c,l,h,u)=>{for(const f of a)rs(c,l,"triangle",f,h,Math.max(.3,r.dur*u),.009)});for(let c=0;c<r.dur;c+=s?3:1){const l=c%2===1?o*1.5:o;n(r.at+c,(h,u,f,d)=>rs(h,u,"sine",l,f,d*(s?1.6:.8),.05))}}else{n(r.at,(l,h,u,f)=>{if(rs(l,h,"sine",o*(t==="box"?2:1),u,Math.max(.5,r.dur*f*1.1),.036),t==="cozy")for(const d of a)rs(l,h,"sine",d,u,Math.max(.6,r.dur*f*1.15),.011)});const c=[0,1,2,1];for(let l=0;l*.5<r.dur;l++){const h=a[c[l%c.length]]*(t==="box"?2:1);n(r.at+l*.5,(u,f,d)=>Ys(u,f,h,d,.7,t==="box"?.012:.01))}}}if(t!=="box"){const r=t==="pop",o=r?.5:1;for(let a=0;a<i.length;a+=o){const c=a%i.beats,l=c===0||i.beats===4&&c===2,h=r?Number.isInteger(a)?l?.034:.026:.012:l?.012:.007;n(a,(u,f,d)=>wu(u,f,d,h)),r&&l&&n(a,(u,f,d)=>rs(u,f,"sine",150,d,.12,.055,45))}}return e.sort((r,o)=>r.at-o.at)}class hh{constructor(t){this.opts=t,this.timer=void 0,this.list=[],this.index=0,this.song=void 0,this.out=void 0,this.loop=!0}get playing(){return this.timer!==void 0}get current(){return this.song?{id:this.song.score.id,title:this.song.score.title}:void 0}start(t=yu.map(n=>n.id),e={}){const n=this.opts.context();if(!n||this.playing||t.length===0)return;this.list=[...t],this.index=0,this.loop=e.loop??!0;const s=n.createGain();s.gain.value=this.opts.volume??1,s.connect(n.destination),this.out={ctx:n,gain:s},this.cue(n.currentTime+fc);const r=e.from??0;if(r>0&&this.song){const{cues:o,beat:a}=this.song;this.song.next=o.findIndex(c=>c.at>=r),this.song.start-=r*a}this.timer=setInterval(()=>this.tick(),rx),this.tick()}stop(){if(this.timer!==void 0&&clearInterval(this.timer),this.timer=void 0,this.song=void 0,this.out){const{ctx:t,gain:e}=this.out;e.gain.setTargetAtTime(0,t.currentTime,.08),setTimeout(()=>e.disconnect(),700),this.out=void 0}}cue(t){var s,r;const e=bu(Eu(this.list[this.index])),n=60/(e.bpm*(this.opts.tempo??1));this.song={score:e,cues:ax(e,this.opts.style),next:0,start:t,beat:n},(r=(s=this.opts).onSong)==null||r.call(s,{id:e.id,title:e.title})}tick(){var s,r;const t=this.opts.context();if(!t||!this.song||!this.out)return;const e=this.opts.muted(),n=t.currentTime+sx;for(let o=0;o<4e3;o++){const a=this.song;if(a.next>=a.cues.length){const h=a.start+(a.score.length+ix)*a.beat;if(h>n)return;if(this.index+=1,this.index>=this.list.length){if(!this.loop){this.stop(),(r=(s=this.opts).onEnd)==null||r.call(s);return}this.index=0}this.cue(h);continue}const c=a.cues[a.next];let l=a.start+c.at*a.beat;if(l>n)return;l<t.currentTime-.05&&(a.start+=t.currentTime+.03-l,l=a.start+c.at*a.beat),e||c.play(t,this.out.gain,Math.max(l,t.currentTime),a.beat),a.next+=1}}}const pa=["tannenbaum","silent","deck","noel","jingle","angels","hark","joy","faithful"],dc=bu(Eu("jingle")),Tu=dc.length/2,ma={bpm:dc.bpm,lead:fc,seconds:fc+Tu*60/dc.bpm},uh="senakuma:muted";class cx{constructor(){it(this,"ctx",null);it(this,"muted",!1);it(this,"clipCache",new Map);it(this,"current",null);it(this,"at",-1);it(this,"bgm",new hh({context:()=>this.ac(),muted:()=>this.muted,style:"box",volume:.9,onSong:t=>this.at=pa.indexOf(t.id)}));it(this,"band",new hh({context:()=>this.ac(),muted:()=>this.muted,style:"pop",volume:1.25,onEnd:()=>this.startMusic()}));try{this.muted=localStorage.getItem(uh)==="1"}catch{}const t=()=>{var e;((e=this.ctx)==null?void 0:e.state)==="running"||document.hidden||this.ac()};for(const e of["touchend","click","keydown"])document.addEventListener(e,t,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}ac(){if(document.hidden)return null;try{return this.ctx||(this.ctx=new AudioContext),this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}catch{return null}}unlock(){this.ac()}tone(t,e,n,s,r=0,o){const a=this.ac();if(!a||this.muted)return;const c=a.currentTime+r,l=a.createOscillator(),h=a.createGain();l.type=n,l.frequency.setValueAtTime(t,c),o&&l.frequency.exponentialRampToValueAtTime(o,c+e),h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(s,c+.012),h.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(h).connect(a.destination),l.start(c),l.stop(c+e+.05)}play(t){switch(t){case"click":this.tone(620,.06,"triangle",.08);break;case"back":this.tone(520,.07,"triangle",.07),this.tone(390,.1,"triangle",.06,.06);break;case"jump":this.tone(300,.18,"square",.04,0,700);break;case"step":this.tone(140+Math.random()*40,.05,"triangle",.03);break;case"door":this.tone(180,.35,"sawtooth",.03,0,240),this.tone(900,.05,"square",.04,.32);break;case"warp":this.tone(220,.7,"sine",.09,0,1400),this.tone(330,.7,"triangle",.05,.05,1900),[1568,1976,2349,2794].forEach((e,n)=>this.tone(e,.18,"triangle",.035,.45+n*.07));break;case"chime":[784,988,1175,1568].forEach((e,n)=>this.tone(e,.28,"triangle",.06,n*.09));break;case"pop":this.tone(500,.08,"square",.05,0,900);break;case"cheer":[659,784,1047].forEach((e,n)=>this.tone(e,.14,"triangle",.06,n*.07));break;case"boing":this.tone(180,.7,"sine",.09,0,1500),this.tone(270,.7,"triangle",.04,.03,2200);break;case"fanfare":[[523,0,.1],[523,.12,.1],[523,.24,.1],[659,.36,.18],[784,.56,.2],[1047,.78,.6]].forEach(([e,n,s])=>{this.tone(e,s,"square",.035,n),this.tone(e,s,"triangle",.05,n)}),[523,659,784].forEach(e=>this.tone(e,.6,"triangle",.025,.78));break;case"ornament":this.bells([1046.5,1318.5,1568,2093]);break;case"sleigh":this.shake(12);break;case"fire":for(let e=0;e<12;e++)this.tone(700+Math.random()*1800,.03,"square",.012+Math.random()*.02,Math.random()*1.1,200);this.tone(70,1.1,"triangle",.05,0,55);break;case"drum":[0,.2,.4,.48,.56,.72].forEach((e,n)=>{this.tone(240,.07,"triangle",.09,e,120),this.tone(1500+n%2*300,.04,"square",.014,e,500)}),this.tone(784,.35,"square",.03,.72);break}}bells(t,e=.09){const n=this.ac();!n||this.muted||t.forEach((s,r)=>Ys(n,n.destination,s,n.currentTime+r*e,1.1,.055))}shake(t){const e=this.ac();if(!(!e||this.muted))for(let n=0;n<t;n++)wu(e,e.destination,e.currentTime+n*.16,n%2?.026:.045)}clip(t){if(this.muted)return;let e=this.clipCache.get(t);e!==null&&(e===void 0&&(e=new Audio(t),e.volume=.95,e.addEventListener("error",()=>this.clipCache.set(t,null)),this.clipCache.set(t,e)),this.current&&this.current!==e&&this.current.pause(),this.current=e,e.currentTime=0,e.play().catch(()=>{}))}stopClip(){this.current&&(this.current.pause(),this.current.currentTime=0)}startMusic(){if(this.band.playing)return;const t=this.at+1;this.bgm.start([...pa.slice(t),...pa.slice(0,t)])}playBand(t,e=0){this.bgm.stop(),this.band.stop(),this.band.start([t],{loop:!1,from:e})}playCakeTune(){this.playBand("jingle",Tu)}playFinale(){this.playBand("joy")}toggleMute(){this.muted=!this.muted,this.muted&&this.stopClip();try{localStorage.setItem(uh,this.muted?"1":"0")}catch{}return this.muted}}const ae=new cx,zs=new R;class ga{constructor(t){it(this,"el");it(this,"until",-1);it(this,"w",0);it(this,"h",0);this.el=document.createElement("div"),this.el.className="bubble",this.el.hidden=!0,t.appendChild(this.el)}say(t,e,n=2.4,s=!1){this.el.textContent=t,this.el.classList.toggle("big",s),this.until=e+n,this.w=0,this.el.classList.remove("pop"),this.el.offsetWidth,this.el.classList.add("pop")}get text(){return this.el.hidden?"":this.el.textContent??""}update(t,e,n,s,r){if(t>this.until){this.el.hidden=!0;return}if(zs.set(e,n,s).project(r),zs.z>1||zs.z<-1){this.el.hidden=!0;return}const o=window.innerWidth,a=window.innerHeight;this.el.hidden=!1,this.w===0&&(this.w=this.el.offsetWidth,this.h=this.el.offsetHeight);const c=this.w/2+6,l=Ae.clamp((zs.x+1)/2*o,Math.min(c,o/2),Math.max(o-c,o/2)),h=Ae.clamp((1-zs.y)/2*a,Math.min(this.h+16,a-20),a-20);this.el.style.left=`${l}px`,this.el.style.top=`${h}px`}}function fh(i,t,e,n,s,r){let o=1;for(const a of s){let c=0,l=1;for(const[h,u,f,d]of[[i,e,a.minX-r,a.maxX+r],[t,n,a.minZ-r,a.maxZ+r]]){if(Math.abs(u)<1e-9){(h<=f||h>=d)&&(l=-1);continue}const _=(f-h)/u,g=(d-h)/u;c=Math.max(c,Math.min(_,g)),l=Math.min(l,Math.max(_,g))}c<l&&(o=Math.min(o,c))}return o}const lx=1.5;class hx{constructor(t){it(this,"shots",[]);it(this,"t",-1);it(this,"fromPos",new R);it(this,"fromLook",new R);it(this,"pos",new R);it(this,"look",new R);it(this,"a",new R);it(this,"b",new R);it(this,"lastLook",new R);this.camera=t}get playing(){return this.t>=0}play(t){this.shots=t,this.t=0,this.fromPos.copy(this.camera.position),this.fromLook.copy(this.lastLook)}skip(){const t=this.end;this.t<0||this.t>=t||(this.shots=[{t:0,pos:this.pos.toArray(),look:this.look.toArray()}],this.t=0)}get end(){return this.shots.length?this.shots[this.shots.length-1].t:0}apply(t,e,n){if(this.t<0)this.pos.copy(e),this.look.copy(n);else{this.t+=t;const s=this.shots.findIndex(r=>r.t>=this.t);if(s>=0){const r=this.shots[s],o=this.shots[s-1],a=(o==null?void 0:o.t)??0,c=r.t>a?Ae.smoothstep((this.t-a)/(r.t-a),0,1):1;this.pos.lerpVectors(o?this.a.set(...o.pos):this.fromPos,this.b.set(...r.pos),c),this.look.lerpVectors(o?this.a.set(...o.look):this.fromLook,this.b.set(...r.look),c)}else{const r=this.shots[this.shots.length-1],o=Ae.smoothstep((this.t-r.t)/lx,0,1);this.pos.lerpVectors(this.a.set(...r.pos),e,o),this.look.lerpVectors(this.a.set(...r.look),n,o),o>=1&&(this.t=-1)}}this.lastLook.copy(this.look),this.camera.position.copy(this.pos),this.camera.lookAt(this.look)}}const ie={halfW:13,zFront:15,zBack:-15,ceil:9,wainscot:1.4,stage:.9,stageZ:-8,stepsZ:-6.2},ux=.65,ls={x:0,z:3.5},an={x:6.2,z0:-3.4,z1:3.4,thick:.36,height:3.3},fx=16775920,dx=15327180,px=14857294,mx=16774374;function oi(i,t={}){return new zi({map:i,...t})}function _a(i,t){const e=oi(i);return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`totalEmissiveRadiance += diffuseColor.rgb * ${t.toFixed(3)};`)},e.customProgramCacheKey=()=>`glow${t}`,e}function yi(i,t,e){const n=i.clone();return n.needsUpdate=!0,n.repeat.set(t,e),n}function gx(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#fffaf2",e.fillRect(0,0,128,128);const n=(r,o,a)=>{e.fillStyle=a;for(const c of[-1,0,1])e.beginPath(),e.moveTo((c+r)*128,0),e.lineTo((c+r+o)*128,0),e.lineTo((c+r+o+1)*128,128),e.lineTo((c+r+1)*128,128),e.closePath(),e.fill()};n(0,.46,"#d9303c"),n(.66,.1,"#e8636b");const s=new di(t);return s.colorSpace=Te,s.wrapS=s.wrapT=nr,s}function _x(i,t){const e=ie,n=e.halfW*2,s=e.zFront-e.zBack,r=(e.zFront+e.zBack)/2,o=[],a=D=>new zi({color:D,emissive:D,emissiveIntensity:.2}),c=a(fx),l=a(dx),h=new pr({color:px,specular:16773824,shininess:80}),u=oi(t.carpet),f=D=>i.add(D),d=D=>{D.renderOrder=1,i.add(D)},_=(D,B,O,K,Q,rt,dt)=>{const It=new te(new tn(D,B,O),K);return It.position.set(Q,rt,dt),f(It),It},g=(D,B,O,K,Q,rt)=>{const dt=new te(new be(D,B),O);return dt.rotation.x=-Math.PI/2,dt.position.set(K,Q,rt),d(dt),dt};g(n,s,oi(yi(t.floor,n/4,s/4)),0,0,r);{const D=new te(new be(n,s),_a(yi(t.ceiling,n/2,s/2),.16));D.rotation.x=Math.PI/2,D.position.set(0,e.ceil,r),d(D);const B=new te(new be(9,13.5),new Nn({map:t.skylight}));B.rotation.x=Math.PI/2,B.position.set(0,e.ceil-.02,2.5),d(B);const O=new Mu(16768168,1.5,24,1.4);O.position.set(0,e.ceil-2.6,7.2),f(O)}const m=(D,B,O,K)=>{const Q=new te(new be(D,e.wainscot),_a(yi(t.wallLower,D/2.8,1),.24));Q.position.set(B,e.wainscot/2,O),Q.rotation.y=K,d(Q);const rt=e.ceil-e.wainscot,dt=new te(new be(D,rt),oi(yi(t.wallUpper,D/4,rt/4)));dt.position.set(B,e.wainscot+rt/2,O),dt.rotation.y=K,d(dt);const It=Math.abs(Math.sin(K))>.5,Y=It?Math.sin(K)*.08:0,nt=It?0:Math.cos(K)*.08;for(const[yt,lt]of[[e.wainscot+.06,.12],[e.ceil-.15,.3]]){const Ct=new tn(It?.2:D,lt,It?D:.2),zt=new te(Ct,c);zt.position.set(B+Y,yt,O+nt),f(zt)}};m(n,0,e.zBack,0),m(n,0,e.zFront,Math.PI),m(s,-13,r,Math.PI/2),m(s,e.halfW,r,-Math.PI/2);{const D=e.stageZ-e.zBack,B=(e.stageZ+e.zBack)/2;_(n,e.stage,D,l,0,e.stage/2,B),g(n,D,oi(yi(t.floor,n/4,D/4)),0,e.stage+.002,B);const O=3,K=(e.stepsZ-e.stageZ)/O,Q=e.stage/O;for(let rt=0;rt<O;rt++){const dt=Q*(rt+1);_(n,dt,K,rt%2?l:c,0,dt/2,e.stepsZ-K*(rt+.5))}}{const O=(dt,It,Y)=>{const nt=Math.abs(It-dt);g(3.2,nt,oi(yi(t.carpet,2,nt/1.6)),0,Y,(dt+It)/2);for(const yt of[-1,1])_(.09,.012,nt,h,yt*1.6,Y+.004,(dt+It)/2)};O(e.zFront-.4,ls.z+4.2-.2,.012),O(ls.z-4.2+.2,e.stepsZ,.012),O(e.stageZ,e.zBack+.3,e.stage+.012);const K=3,Q=(e.stepsZ-e.stageZ)/K,rt=e.stage/K;for(let dt=0;dt<K;dt++){const It=rt*(dt+1);_(3.2,.02,Q+.02,u,0,It+.01,e.stepsZ-Q*(dt+.5))}g(4.2*2,4.2*2,oi(t.rug,{transparent:!0,alphaTest:.3}),ls.x,.02,ls.z)}{const D=an,B=D.z1-D.z0,O=a(mx);for(const K of[-1,1]){const Q=K*D.x;_(D.thick,D.height,B,O,Q,D.height/2,(D.z0+D.z1)/2),_(D.thick+.12,.14,B+.12,c,Q,D.height+.07,(D.z0+D.z1)/2),_(D.thick+.1,.22,B+.1,l,Q,.11,(D.z0+D.z1)/2),o.push({minX:Q-D.thick/2,maxX:Q+D.thick/2,minZ:D.z0,maxZ:D.z1,minY:-1,maxY:D.height})}}const p=gx(),y=(D,B,O)=>{const Q=e.ceil-O,rt=new te(new Fn(.3,.3*1.06,Q,20,1,!0),_a(yi(p,1,Q/(Math.PI*2*.3)),.2));rt.position.set(D,O+Q/2,B),f(rt),_(.3*2.8,.26,.3*2.8,l,D,O+.13,B),_(.3*2.6,.2,.3*2.6,l,D,e.ceil-.4,B),o.push({minX:D-.3,maxX:D+.3,minZ:B-.3,maxZ:B+.3,minY:-1,maxY:e.ceil})};for(const D of[-1,1]){for(const B of[11.5,6,.5,-5])y(D*10.4,B,0);y(D*10.4,-11.5,e.stage)}const x=(D,B,O,K,Q,rt,dt)=>{const It=new te(new be(B,O),oi(D,{transparent:!0,alphaTest:.5}));It.position.set(K,Q,rt),It.rotation.y=dt,f(It)},v=.03;x(t.door,3.3,4.4,0,2.2,e.zFront-v,Math.PI),x(t.doorSide,1.5,3,-13+v,1.5,12.2,Math.PI/2),x(t.doorSide,1.5,3,e.halfW-v,1.5,12.2,-Math.PI/2);const C=(D,B,O,K)=>{const Q=new te(new be(1.5,3),new Nn({map:t.window,transparent:!0,alphaTest:.5}));Q.position.set(D,B,O),Q.rotation.y=K,f(Q)};for(const D of[-1,1])for(const B of[8.8,3.2,-2.3])C(D*(e.halfW-v),6.4,B,D<0?Math.PI/2:-Math.PI/2);{const D=new te(new be(3,3),new Nn({map:t.emblem,transparent:!0,alphaTest:.3}));D.position.set(0,6.7,e.zFront-v),D.rotation.y=Math.PI,f(D)}const w=[],T=(D,B,O,K,Q,rt,dt)=>{w.push({pos:new R(D,B,O),normal:new R(K,0,Q),maxW:rt,maxH:dt})},P=e.zBack+.08,E=e.zFront-.08,M=-13+.08,L=e.halfW-.08,W=an,z=W.x-W.thick/2-.02,V=W.x+W.thick/2+.02;for(const D of[-3.9,3.9,-9.2,9.2])T(D,e.stage+3.3,P,0,1,3.4,2.4);T(-z,1.95,0,1,0,3,2),T(z,1.95,0,-1,0,3,2);for(const D of[8.8,3.2])T(M,3.1,D,1,0,2.8,2),T(L,3.1,D,-1,0,2.8,2);return T(-V,1.95,0,-1,0,3,2),T(V,1.95,0,1,0,3,2),T(-6.6,3.1,E,0,-1,2.8,2),T(6.6,3.1,E,0,-1,2.8,2),T(M,3.1,-2.3,1,0,2.8,2),T(L,3.1,-2.3,-1,0,2.8,2),{slots:w,blockers:o,heightAt:(D,B)=>B<=e.stageZ?e.stage:B<e.stepsZ?e.stage*(e.stepsZ-B)/(e.stepsZ-e.stageZ):0}}const Oc=[{id:"candle",name:"アドベントキャンドル",game:"mancala",door:1},{id:"ball_gold",name:"きんの ガラスだま",game:"mancala",door:2},{id:"ball_red",name:"あかい ガラスだま",game:"runner",door:3},{id:"cane",name:"キャンディケイン",game:"runner",door:4},{id:"holly",name:"ひいらぎ",game:"mancala",door:5},{id:"stocking",name:"くつした",game:"gallery",door:6},{id:"wreath",name:"リース",game:"gallery",door:7},{id:"cookie",name:"ジンジャークッキー",game:"mancala",door:8},{id:"ball_blue",name:"ゆきもようの ガラスだま",game:"mancala",door:9},{id:"snowman",name:"ゆきだるま",game:"runner",door:10},{id:"house",name:"おかしの いえ",game:"gallery",door:11},{id:"poinsettia",name:"ポインセチア",game:"mancala",door:12},{id:"angel",name:"てんし",game:"gallery",door:13},{id:"nutcracker",name:"くるみわり にんぎょう",game:"gallery",door:14},{id:"cake",name:"いちごの ケーキ",game:"mancala",door:15},{id:"bell",name:"きんの ベル",game:"runner",door:16},{id:"mitten",name:"てぶくろ",game:"runner",door:17},{id:"reindeer",name:"トナカイ",game:"gallery",door:18},{id:"present",name:"プレゼント",game:"runner",door:19},{id:"santa",name:"サンタさん",game:"gallery",door:20},{id:"globe",name:"スノードーム",game:"gallery",door:21},{id:"snowflake",name:"ゆきの けっしょう",game:"runner",door:22},{id:"potato",name:"サンタぼうの ポテト",game:"runner",door:23},{id:"bear",name:"サンタぼうの くまさん",game:"mancala",door:24},{id:"star",name:"ツリーの ほし",game:null,door:25}],xa="star",zc=new Map(Oc.map(i=>[i.id,i]));function xx(i){return zc.get(i)}function vx(i){return Oc.filter(t=>t.game===i).map(t=>t.id)}const Au="senakuma:xmas:found";function Cu(){try{return globalThis.localStorage}catch{return}}function Mx(i,t=Cu()){try{const e=JSON.parse((t==null?void 0:t.getItem(i))??"[]");return Array.isArray(e)?e:[]}catch{return[]}}function yx(i,t,e=Cu()){try{e==null||e.setItem(i,JSON.stringify(t))}catch{}}function Ru(i){return new Set(Mx(Au,i).filter(t=>typeof t=="string"&&zc.has(t)).map(String))}function Sx(i,t){const e=Ru(t),s=zc.has(i)&&!e.has(i);s&&e.add(i);const r=!e.has(xa)&&Oc.every(o=>o.id===xa||e.has(o.id));return r&&e.add(xa),(s||r)&&yx(Au,[...e],t),{isNew:s,gotStar:r,count:e.size}}const hn=[{id:"stocking",x:-2.25,y:1.75,z:-14.1,hint:"だんろの ひだりに くつしたが おちてたよ"},{id:"wreath",x:-7.4,y:.95,z:0,hint:"ひだりの おおきな プレゼントかべの うらが キラキラしてた！"},{id:"house",x:-7.15,y:.95,z:8,hint:"おかしの いえの うらに まわってみて"},{id:"angel",x:0,y:2.95,z:-1.9,hint:"ツリーの うらで うえを みて… ジャンプ！"},{id:"nutcracker",x:3.55,y:1.25,z:-6.7,hint:"みぎの へいたいさんの うしろが あやしいよ"},{id:"reindeer",x:9.1,y:1.85,z:-10.2,hint:"トナカイさんは ソリの まえに いるはずだよ"},{id:"santa",x:0,y:.95,z:8.3,hint:"げんかんから ツリーへ まっすぐ すすんでみて"},{id:"globe",x:-8.6,y:1.85,z:-10.1,hint:"おおきな スノードームの よこで なにか ひかったよ"}],bx=.9,Ex=1.15,wx=3.6;function Pu(i,t){return Math.hypot(i.x-t.x,i.y-(t.y+bx),i.z-t.z)}class Tx{constructor(t){it(this,"got");const e=hn.filter(n=>t.has(n.id)).map(n=>n.id);this.got=new Set(e.length===hn.length?[]:e)}get done(){return this.got.size===hn.length}rest(){return hn.filter(t=>!this.got.has(t.id))}touching(t){return this.rest().find(e=>Pu(e,t)<Ex)}take(t){return this.got.has(t)||!hn.some(e=>e.id===t)?!1:(this.got.add(t),!0)}hint(t){const e=this.rest();return e.length?e[t%e.length].hint:void 0}}function Lu(i){return Math.atan2(Math.sin(i),Math.cos(i))}function Ax(i,t,e){const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)}const Cx=.05,Rx=.35,Px=1.1;class Lx{constructor(){it(this,"yaw",0);it(this,"held",null)}resolve(t,e,n,s){if(Math.hypot(t,e)<Cx)return this.held=null,{x:0,z:0};const r=Math.atan2(t,e);(this.held===null||s||Math.abs(Lu(r-this.held))>Rx)&&(this.yaw=n,this.held=r);const o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),c=Math.cos(this.yaw),l=-Math.sin(this.yaw);return{x:o*e+c*t,z:a*e+l*t}}}function Ix(i,t,e,n){const s=Math.hypot(t,e);if(s<1e-4)return i;const r=-Math.sin(i),o=-Math.cos(i),a=(t*r+e*o)/s,c=Ax(-.75,-.2,a);if(c<=0)return i;const l=Math.atan2(t,e)+Math.PI,h=Lu(l-i);return i+h*Math.min(1,n*Px*c)}function Dx(i,t,e,n){const s=i*e+t*n;return s>.55?{view:"back",flip:!1}:s<-.55?{view:"front",flip:!1}:{view:"side",flip:i*-n+t*e<0}}const Bs=new Set;class Ux{constructor(t,e,n,s,r,o,a={}){it(this,"stick",{x:0,y:0});it(this,"stickId",null);it(this,"stickOrigin",{x:0,y:0});it(this,"orbitId",null);it(this,"orbitLast",0);it(this,"orbitAccum",0);it(this,"jumpQueued",!1);it(this,"lookQueued",!1);it(this,"tapQueued",null);it(this,"sinceOrbit",999);it(this,"downInfo",new Map);it(this,"isBlocked");it(this,"blockedInFrame",!1);this.joyKnob=n,this.isBlocked=a.isBlocked??(()=>!1);const c=65,l=g=>{this.downInfo.set(g.pointerId,{x:g.clientX,y:g.clientY,t:performance.now(),moved:!1})},h=g=>{const m=this.downInfo.get(g.pointerId);m&&Math.hypot(g.clientX-m.x,g.clientY-m.y)>10&&(m.moved=!0)},u=g=>{const m=this.downInfo.get(g.pointerId);m&&!m.moved&&performance.now()-m.t<300&&(this.tapQueued={x:g.clientX,y:g.clientY}),this.downInfo.delete(g.pointerId)};t.addEventListener("pointerdown",g=>{if(this.stickId!==null)return;this.stickId=g.pointerId,t.setPointerCapture(g.pointerId);const m=t.getBoundingClientRect();this.stickOrigin={x:g.clientX,y:g.clientY},e.style.left=`${g.clientX-m.left-c}px`,e.style.top=`${g.clientY-m.top-c}px`,e.style.bottom="auto",e.style.opacity="1",this.setKnob(0,0),l(g)}),t.addEventListener("pointermove",g=>{if(g.pointerId!==this.stickId)return;h(g);let m=g.clientX-this.stickOrigin.x,p=g.clientY-this.stickOrigin.y;const y=Math.hypot(m,p),x=c-10;y>x&&(m=m/y*x,p=p/y*x),this.setKnob(m,p),this.stick.x=m/x,this.stick.y=-p/x});const f=g=>{g.pointerId===this.stickId&&(this.stickId=null,this.stick.x=this.stick.y=0,this.setKnob(0,0),e.style.opacity="0.6",u(g))};t.addEventListener("pointerup",f),t.addEventListener("pointercancel",f),s.addEventListener("pointerdown",g=>{this.orbitId===null&&(this.orbitId=g.pointerId,s.setPointerCapture(g.pointerId),this.orbitLast=g.clientX,l(g))}),s.addEventListener("pointermove",g=>{if(g.pointerId!==this.orbitId)return;h(g);const m=g.clientX-this.orbitLast;this.orbitLast=g.clientX,this.orbitAccum-=m*.006,Math.abs(m)>0&&(this.sinceOrbit=0)});const d=g=>{g.pointerId===this.orbitId&&(this.orbitId=null,u(g))};s.addEventListener("pointerup",d),s.addEventListener("pointercancel",d),a.tapArea&&(a.tapArea.addEventListener("pointerdown",l),a.tapArea.addEventListener("pointermove",h),a.tapArea.addEventListener("pointerup",u),a.tapArea.addEventListener("pointercancel",g=>this.downInfo.delete(g.pointerId)));const _=(g,m)=>{g.addEventListener("pointerdown",p=>{p.stopPropagation(),p.preventDefault(),m()})};_(r,()=>this.jumpQueued=!0),_(o,()=>this.lookQueued=!0),window.addEventListener("keydown",g=>{if(g.repeat)return;Bs.add(g.code);const m=this.isBlocked();m&&(this.blockedInFrame=!0),m||(g.code==="Space"&&(this.jumpQueued=!0),(g.code==="Enter"||g.code==="KeyF")&&(this.lookQueued=!0)),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(g.code)&&g.preventDefault()}),window.addEventListener("keyup",g=>Bs.delete(g.code)),window.addEventListener("blur",()=>Bs.clear())}setKnob(t,e){this.joyKnob.style.transform=`translate(${t}px, ${e}px)`}poll(t){this.sinceOrbit+=t,(this.isBlocked()||this.blockedInFrame)&&(this.jumpQueued=!1,this.lookQueued=!1,this.tapQueued=null,this.orbitAccum=0),this.blockedInFrame=!1;let e=this.stick.x,n=this.stick.y;const s=(c,l)=>Bs.has(c)||l!==void 0&&Bs.has(l);s("ArrowLeft","KeyA")&&(e-=1),s("ArrowRight","KeyD")&&(e+=1),s("ArrowUp","KeyW")&&(n+=1),s("ArrowDown","KeyS")&&(n-=1);const r=Math.hypot(e,n);r>1&&(e/=r,n/=r);let o=this.orbitAccum;this.orbitAccum=0,s("KeyQ")&&(o+=1.8*t,this.sinceOrbit=0),s("KeyE")&&(o-=1.8*t,this.sinceOrbit=0);const a={stickX:e,stickY:n,orbitDelta:o,jumpPressed:this.jumpQueued,lookPressed:this.lookQueued,tap:this.tapQueued,sinceOrbit:this.sinceOrbit};return this.jumpQueued=!1,this.lookQueued=!1,this.tapQueued=null,a}}const Nx=12;function Fx(i){let t=[];i!=null&&i.paintings&&i.paintings.length>0?t=i.paintings:i!=null&&i.rooms&&(t=i.rooms.flatMap(n=>n.paintings??[])),Array.isArray(t)||(t=[]),t.length===0&&(t=Array.from({length:Nx},()=>({})));const e=n=>{if(typeof n=="string")return n.trim()||void 0;if(typeof n=="number")return String(n)};return t.map((n,s)=>{const r=n&&typeof n=="object"?n:{};return{no:s+1,image:e(r.image),title:e(r.title),laugh:e(r.laugh)}})}const qe=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Gt=14233660,en=10492970,On=3119703,lr=1796670,$t=16039234,Pe=13208098,Ot=16775922,An=16186111,xo=10840636,fn=7291687,vo=[16734815,16765527,6282378,7650559,16751312,16777215],We=[16730704,16761402,4186236,4891391,16743616,16748600];function Ui(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}const hr={value:new R(0,0,1)},ci=1.15;let Mo=!1;const Iu=[];function dh(i){if(i!==Mo){Mo=i;for(const t of Iu)t.needsUpdate=!0}}const Ox=`
{
  vec3 q = -vViewPosition;
  float along = dot(q, uHole) / dot(uHole, uHole);
  if (along > 0.0 && along < 0.93) {
    float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
    if (length(q - uHole * along) < ${ci} * (0.72 + 0.28 * grain)) discard;
  }
}`;function Du(i){const t=hr.value,e=i.dot(t)/t.lengthSq();return t.z<0&&e>0&&e<.93&&Math.hypot(i.x-t.x*e,i.y-t.y*e,i.z-t.z*e)<ci*.86}function mr(i,t){return i.onBeforeCompile=e=>{e.uniforms.uHole=hr,e.fragmentShader=`uniform vec3 uHole;
`+e.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>${Mo?Ox:""}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance += diffuseColor.rgb * ${t.toFixed(3)};`)},i.customProgramCacheKey=()=>`selfLit${t}${Mo?"-hole":""}`,Iu.push(i),i}const zx=mr(new zi({vertexColors:!0}),.42),Bx=mr(new zi({vertexColors:!0,side:ln}),.42),Uu=mr(new pr({specular:16777215,shininess:70}),.4),kx=mr(new zi({color:16756784,emissive:16756784,emissiveIntensity:.6}),.4),ao=(i,t={})=>mr(new zi({map:i,...t}),.34),Qs=new he,pc=new ys,mc=new xn,Je=new R,co=new R,ph=new qt,mn=new Yt,Gx=new Yt,mh=(i,t)=>Math.min(t,i<.06?6:i<.14?8:i<.3?12:t);class Cn{constructor(t=0){it(this,"lumps",new Map);it(this,"base",new he);this.cell=t}at(t,e,n,s=0,r=1){return this.base.compose(Je.set(t,e,n),pc.setFromEuler(mc.set(0,s,0)),co.set(r,r,r)),this}put(t,e,n){const s=t.getAttribute("position"),r=t.getAttribute("normal");let o="";this.cell&&(t.computeBoundingBox(),t.boundingBox.getCenter(Je).applyMatrix4(e),o=`${Math.floor(Je.x/this.cell)},${Math.floor(Je.z/this.cell)}`);let a=this.lumps.get(o);a||this.lumps.set(o,a={pos:[],nor:[],col:[],idx:[]});const c=a.pos.length/3;ph.getNormalMatrix(e);for(let l=0;l<s.count;l++)n(l),a.col.push(mn.r,mn.g,mn.b),Je.fromBufferAttribute(s,l).applyMatrix4(e),a.pos.push(Je.x,Je.y,Je.z),Je.fromBufferAttribute(r,l).applyMatrix3(ph).normalize(),a.nor.push(Je.x,Je.y,Je.z);if(t.index)for(let l=0;l<t.index.count;l++)a.idx.push(c+t.index.getX(l));else for(let l=0;l<s.count;l++)a.idx.push(c+l);return this}add(t,e,n=0,s=0,r=0,o={}){const a=o.s??1;if(co.set(...typeof a=="number"?[a,a,a]:a),Qs.compose(Je.set(n,s,r),pc.setFromEuler(mc.set(o.rx??0,o.ry??0,o.rz??0)),co).premultiply(this.base),typeof e=="number")return mn.setHex(e),this.put(t,Qs,()=>{});t.computeBoundingBox();const c=t.boundingBox.min.y,l=Math.max(1e-6,t.boundingBox.max.y-c),h=t.getAttribute("position");return this.put(t,Qs,u=>mn.setHex(e[0]).lerp(Gx.setHex(e[1]),(h.getY(u)-c)/l))}tris(t,e){const n=new ye;return n.setAttribute("position",new se(t,3)),n.computeVertexNormals(),this.put(n,this.base,s=>mn.setHex(e[s]))}box(t,e,n,s,r=0,o=0,a=0,c){return this.add(new tn(t,e,n),s,r,o,a,c)}cyl(t,e,n,s,r=0,o=0,a=0,c=16,l){return this.add(new Fn(t,e,n,mh(Math.max(t,e),c)).translate(0,n/2,0),s,r,o,a,l)}ball(t,e,n=0,s=0,r=0,o,a=12){const c=mh(t,a);return this.add(new Oi(t,c,Math.max(4,Math.round(c*.62))),e,n,s,r,o)}bead(t,e,n=0,s=0,r=0){return this.add(new Dc(t,0),e,n,s,r)}leaf(t,e,n,s,r,o){return this.add(new Uc(t,0),e,n,s,r,o)}ring(t,e,n,s=0,r=0,o=0,a,c=28){return this.add(new Nc(t,e,7,c),n,s,r,o,a)}tube(t,e,n,s=!1,r=t.length*5,o=6){const a=new cc(t.map(c=>new R(...c)),s);return this.add(new _o(a,r,e,o,s),n)}candy(t,e,n,s=Gt){const r=new cc(t.map(c=>new R(...c))),o=new _o(r,n*2,e,e<.06?6:8,!1).toNonIndexed(),a=o.getAttribute("uv");return this.put(o,this.base,c=>{const l=c-c%3,h=(a.getX(l)+a.getX(l+1)+a.getX(l+2))/3,u=(a.getY(l)+a.getY(l+1)+a.getY(l+2))/3;mn.setHex((h*n+u)%1<.5?s:Ot)})}cane(t,e,n,s,r=1,o=s*.055,a=0){const c=s*.19*r,l=(h,u)=>[t+h+u*a,e+u,n];return this.candy([l(0,0),l(0,s*.35),l(0,s*.72),l(c*.3,s*.92),l(c,s),l(c*1.7,s*.92),l(c*2,s*.74)],o,9)}bow(t,e,n,s,r=Gt,o=en){for(const a of[-1,1])this.ball(.5*s,r,t+a*.46*s,e+.06*s,n,{rz:a*.35,s:[1,.62,.4]},s>.5?10:7),this.box(.24*s,.86*s,.07*s,o,t+a*.27*s,e-.5*s,n-.02*s,{rz:a*.42});return this.ball(.2*s,r,t,e,n+.12*s,{},7)}holly(t,e,n,s){for(const r of[-1,1])this.leaf(.56*s,On,t+r*.46*s,e-.05*s,n,{rz:r*-.3,s:[1,.46,.18]});for(const[r,o]of[[-.14,.02],[.14,.02],[0,.2]])this.bead(.15*s,Gt,t+r*s,e+o*s,n+.1*s);return this}gift(t,e,n,s,r,o,a=0,c=0){const l={ry:a};this.box(n,s,n,r,t,c+s/2,e,l),this.box(n*1.03,s*.16,n*1.03,r,t,c+s*.93,e,l),this.box(n*1.045,s*1.012,n*.16,o,t,c+s/2,e,l),this.box(n*.16,s*1.012,n*1.045,o,t,c+s/2,e,l);for(const h of[-1,1])this.ball(n*.17,o,t+Math.cos(a)*h*n*.16,c+s*1.08,e-Math.sin(a)*h*n*.16,{ry:a,rz:h*.5,s:[1.3,.7,.6]},8);return this}fir(t,e,n,s,r=.5,o=[2062920,3646821]){this.cyl(s*.05,s*.06,s*.2,fn,t,e,n,7);const a=4;for(let c=0;c<a;c++){const l=s*(.3-c*.055),h=e+s*(.14+c*.185),u=s*.34;this.add(new li(l,u,11).translate(0,u/2,0),o,t,h,n),r&&this.add(new li(l*.62,u*r,11,1,!0).translate(0,u*r/2,0),An,t,h+u*(1-r)+s*.012,n)}return this}star(t,e,n,s,r,o=s*.28,a){const c=new Ro;for(let h=0;h<10;h++){const u=Math.PI/2+h*Math.PI/5,f=h%2?s*.46:s;h?c.lineTo(Math.cos(u)*f,Math.sin(u)*f):c.moveTo(Math.cos(u)*f,Math.sin(u)*f)}c.closePath();const l=new dr(c,{depth:o,bevelEnabled:!0,bevelSize:s*.06,bevelThickness:s*.1,bevelSegments:1,curveSegments:1});return this.add(l.translate(0,0,-o/2),r,t,e,n,a)}flake(t,e,n,s,r,o=0){const a=s*.12,c=[];for(let l=0;l<3;l++){const h=l*Math.PI/3;c.push(new tn(a,s*2,a*.7).rotateZ(h));for(const u of[-1,1])for(const f of[-1,1])c.push(new tn(a*.85,s*.4,a*.6).translate(0,s*.2,0).rotateZ(f*.95).translate(0,s*.5,0).rotateZ(h+(u<0?Math.PI:0)))}for(const l of c)this.add(l,r,t,e,n,{ry:o});return this}candle(t,e,n,s,r,o=Ot){return this.cyl(s,s,r,o,t,e,n,10),this.cyl(s*.12,s*.12,s*.7,3811872,t,e+r,n,5)}snowman(t,e,n,s,r,o=3683404){const a=s/1.62,c=s>.8,l=(h,u,f)=>[t+h*a,e+u*a,n+f*a];this.ball(.46*a,[14543096,16777215],...l(0,.4,0),{s:[1,.92,1]},c?18:10),this.ball(.34*a,[15134458,16777215],...l(0,.98,0),{},c?16:9),this.ring(.27*a,.075*a,r,...l(0,.76,0),{rx:Math.PI/2},c?16:9),this.box(.15*a,.36*a,.07*a,r,...l(.15,.58,.37),{rz:.14,rx:-.2}),this.add(new li(.055*a,.3*a,8).rotateX(Math.PI/2),15895084,...l(0,.97,.45));for(const h of[-1,1])this.bead(.045*a,3352634,...l(h*.12,1.06,.3)),this.ball(.05*a,16754352,...l(h*.2,.96,.27),{s:[1,.7,.4]},8),this.cyl(.018*a,.026*a,.56*a,fn,...l(h*.4,.52,0),6,{rz:-h*.95}),this.ball(.075*a,r,...l(h*.86,.84,0),{},8);for(const h of[.36,.52])this.bead(.04*a,3352634,...l(0,h,.45));return this.cyl(.3*a,.3*a,.05*a,o,...l(0,1.24,0),18),this.cyl(.2*a,.21*a,.32*a,o,...l(0,1.28,0),18),this.cyl(.215*a,.215*a,.07*a,Gt,...l(0,1.3,0),18),this.holly(t+.1*a,e+1.36*a,n+.21*a,.16*a)}firRope(t,e,n,s,r,o=26){const a=Ui(r),c=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=Math.max(4,Math.round(c*o)),h=new li(s*.32,s*1.9,3,1,!0).translate(0,s*.75,0).toNonIndexed(),u=[1862462,2787920,4040808];for(let f=0;f<l;f++){const d=f/(l-1),_=t[1]+(e[1]-t[1])*d-n*4*d*(1-d);this.add(h,u[f%3],t[0]+(e[0]-t[0])*d,_,t[2]+(e[2]-t[2])*d,{rx:a()*6.28,ry:a()*6.28,rz:a()*6.28})}return this}build(t,e=zx){for(const[n,s]of this.lumps){const r=new ye,o=new te(r,e);if(n){const[a,c]=n.split(",").map(l=>(Number(l)+.5)*this.cell);for(let l=0;l<s.pos.length;l+=3)s.pos[l]-=a,s.pos[l+2]-=c;o.position.set(a,0,c)}r.setAttribute("position",new se(s.pos,3)),r.setAttribute("normal",new se(s.nor,3)),r.setAttribute("color",new se(s.col,3)),r.setIndex(s.idx),t.add(o)}this.lumps.clear()}}function Nu(i,t,e,n){const s=new u_(t,e,n.length);return n.forEach(({p:r,c:o,s:a=1,r:c},l)=>{Qs.compose(Je.set(...r),pc.setFromEuler(mc.set(...c??[0,0,0])),co.set(a,a,a)),s.setMatrixAt(l,Qs),o!==void 0&&s.setColorAt(l,mn.setHex(o))}),s.computeBoundingSphere(),i.add(s),s}const Hx=`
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
}`,Vx=`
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
}`;class Fu{constructor(){it(this,"pos",[]);it(this,"col",[]);it(this,"look",[]);it(this,"uniforms",{uTime:{value:0},uScale:{value:400},uBlink:{value:qe?0:1},uMode:{value:0},uPower:{value:1},uHole:hr})}add(t,e,n,s,r=.2,o=Math.random()){return mn.setHex(s),this.pos.push(t,e,n),this.col.push(mn.r,mn.g,mn.b),this.look.push(r,o),this}string(t,e,n,s,r=0,o=.2){for(let a=0;a<s;a++){const c=(a+.5)/s;this.add(t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c-n*4*c*(1-c),t[2]+(e[2]-t[2])*c,We[(a+r)%We.length],o,(a%2+.1)/2)}return this}build(t){const e=new ye;e.setAttribute("position",new se(this.pos,3)),e.setAttribute("aColor",new se(this.col,3)),e.setAttribute("aLook",new se(this.look,2));const n=new un({uniforms:this.uniforms,vertexShader:Hx,fragmentShader:Vx,transparent:!0,depthWrite:!1,blending:Lh,blendSrc:Ih,blendDst:ho}),s=new Ao(e,n);return s.frustumCulled=!1,t.add(s),s}update(t,e){qe||(this.uniforms.uTime.value=t),this.uniforms.uScale.value=e}}let jr;function Bc(){if(jr)return jr;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),jr=new di(i),jr}function ur(i,t,e,n,s,r,o){const a=new xs(new Ii({map:Bc(),color:r,opacity:o,transparent:!0,depthWrite:!1,blending:er}));return a.position.set(t,e,n),a.scale.setScalar(s),i.add(a),a}const Wx="、。！？!?ー…」』）)っゃゅょぁぃぅぇぉッャュョァィゥェォ",gh="のがにではともへや",va=/[一-鿿々]/,ks=/[ぁ-ゟ]/,Ma=/[゠-ヿ]/,_h=/[0-9A-Za-z.]/,yo=i=>i===" "||i==="　";function Xx(i,t){const e=new Array(i.length+1).fill(0);for(let n=1;n<i.length;n++){const s=i[n-1],r=i[n];let o;yo(s)||yo(r)?o=3:Wx.includes(r)||va.test(s)&&(va.test(r)||ks.test(r))||Ma.test(s)&&Ma.test(r)||_h.test(s)&&_h.test(r)?o=0:s==="を"?o=3:ks.test(s)&&(va.test(r)||Ma.test(r))?o=gh.includes(s)?3:2:ks.test(s)&&ks.test(r)?o=gh.includes(s)&&(t!=null&&t.has(n))?2:1:ks.test(r)?o=1:o=2,e[n]=o}return e}const qx=[1/0,.6,.08,0];function Yx(i,t,e,n,s){const r=i.length;if(r===0||n<1)return null;const o=[0];for(const _ of i)o.push(o[o.length-1]+s(_));const a=(_,g)=>{for(;_<g&&yo(i[_]);)_++;for(;g>_&&yo(i[g-1]);)g--;return g>_?o[g]-o[_]:-1},c=[],l=[];for(let _=0;_<=n;_++)c.push(new Array(r+1).fill(1/0)),l.push(new Array(r+1).fill(-1));c[0][0]=0;for(let _=1;_<=n;_++)for(let g=1;g<=r;g++)for(let m=_-1;m<g;m++){if(c[_-1][m]===1/0)continue;const p=m===0?0:qx[t[m]];if(p===1/0)continue;const y=a(m,g);if(y<0||y>e)continue;const x=(e-y)/e,v=c[_-1][m]+x*x+p;v<c[_][g]&&(c[_][g]=v,l[_][g]=m)}let h=0,u=1/0;for(let _=1;_<=n;_++){const g=c[_][r]+_*.05;g<u&&(u=g,h=_)}if(h===0)return null;const f=[];let d=3;for(let _=h,g=r;_>=1;_--){const m=l[_][g];f.unshift(i.slice(m,g).join("").trim()),m>0&&t[m]<d&&(d=t[m]),g=m}return{lines:f,worst:d}}const $x=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Zx=`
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
}`,jx=14264634,Kr=new pr({color:jx,specular:16773296,shininess:80}),Gs=new pr({color:9069600,specular:16769184,shininess:40}),Kx=new zi({color:1708554});class Jx{constructor(t,e,n,s){it(this,"group",new _n);it(this,"canvas");it(this,"material");it(this,"width");it(this,"height");it(this,"near",0);it(this,"card");it(this,"cardTexture");it(this,"revealed");this.slot=t,this.painting=e,this.texture=n,this.hasImage=s;const r=n.image,o=Math.min(t.maxW/r.width,t.maxH/r.height);this.width=r.width*o,this.height=r.height*o;const a=this.width,c=this.height;this.revealed=!s,s&&(this.card=document.createElement("canvas"),this.card.width=Jr,this.card.height=Math.round(Ae.clamp(Jr*r.height/r.width,Jr*.4,Jr*1.4)),this.cardTexture=new di(this.card),this.cardTexture.colorSpace=Te,this.cardTexture.anisotropy=n.anisotropy,this.redrawCard()),this.material=new un({uniforms:{map:{value:this.cardTexture??n},uTime:{value:0},uT0:{value:-100},uCenter:{value:new ot(.5,.5)},uAmp:{value:0},uNear:{value:0}},vertexShader:$x,fragmentShader:Zx}),this.canvas=new te(new be(a,c),this.material),this.canvas.position.z=.03,this.canvas.userData.hung=this,this.group.add(this.canvas);const l=.16,h=.12,u=new te(new tn(a+l*2,c+l*2,.05),Kx);u.position.z=-.02,this.group.add(u);const f=(m,p,y,x,v,C,w)=>{const T=new te(new tn(x,v,C),w);T.position.set(m,p,y),this.group.add(T)};f(0,c/2+l/2,h/2,a+l*2,l,h,Kr),f(0,-c/2-l/2,h/2,a+l*2,l,h,Kr),f(-a/2-l/2,0,h/2,l,c,h,Kr),f(a/2+l/2,0,h/2,l,c,h,Kr);const d=.04;f(0,c/2-d/2,.04,a,d,.03,Gs),f(0,-c/2+d/2,.04,a,d,.03,Gs),f(-a/2+d/2,0,.04,d,c,.03,Gs),f(a/2-d/2,0,.04,d,c,.03,Gs);for(const m of[-1,1])for(const p of[-1,1])f(m*(a/2+l/2),p*(c/2+l/2),h/2+.03,l*1.5,l*1.5,.06,Gs);const _=new Cn().at(0,c/2+l*.5,h+.08).bow(0,0,0,.44);for(const m of[-1,1])_.holly(m*.5,.02,0,.3).holly(m*(a/2+l*.5),.02,.02,.26);_.build(this.group);const g=new te(new be(.7,.26),new Nn({map:e1(e.no),transparent:!0}));g.position.set(0,-c/2-l-.22,.02),this.group.add(g),this.group.position.copy(t.pos),this.group.lookAt(t.pos.clone().add(t.normal))}update(t,e){const n=e.distanceTo(this.slot.pos);return this.near=Ae.clamp(1-(n-1.6)/2.6,0,1),this.material.uniforms.uTime.value=t,this.material.uniforms.uNear.value=this.near,n}redrawCard(){!this.card||!this.cardTexture||(Qx(this.card,this.painting.no,this.painting.title??"（むだい）"),this.cardTexture.needsUpdate=!0)}reveal(){this.revealed||(this.revealed=!0,this.material.uniforms.map.value=this.texture)}burst(t,e,n=.05,s){const r=this.material.uniforms;r.uCenter.value.set(t,e),r.uAmp.value=n,r.uT0.value=s}}const Jr=1024,Qr='"M PLUS Rounded 1c", sans-serif';function Qx(i,t,e){const n=i.getContext("2d"),s=i.width,r=i.height;n.fillStyle="#fff8e8",n.fillRect(0,0,s,r);const o=["#ffdbe0","#d8f0de","#dceaff","#ffeebf"];let a=0;n.lineCap="round";for(let M=40;M<r;M+=92)for(let L=Math.round(M/92)%2*46+40;L<s;L+=92){n.strokeStyle=o[a++%o.length],n.lineWidth=5,n.beginPath();for(let W=0;W<6;W++){const z=W*Math.PI/3+.26,V=Math.cos(z),X=Math.sin(z);n.moveTo(L,M),n.lineTo(L+V*21,M+X*21),n.moveTo(L+V*13-X*7,M+X*13+V*7),n.lineTo(L+V*13,M+X*13),n.lineTo(L+V*13+X*7,M+X*13-V*7)}n.stroke()}n.strokeStyle="#d9303c",n.lineWidth=14,tr(n,20,20,s-40,r-40,34),n.stroke(),n.strokeStyle="#ffd98a",n.lineWidth=5,tr(n,36,36,s-72,r-72,24),n.stroke(),n.textAlign="center",n.textBaseline="middle";const c=`さくひん No.${t}`,l=Math.round(Math.min(46,r*.085));n.font=`800 ${l}px ${Qr}`;const h=n.measureText(c).width+l*1.6,u=36+l*1.5;n.fillStyle="#1f7a48",tr(n,s/2-h/2,u-l*.85,h,l*1.7,l*.85),n.fill(),n.fillStyle="#fff6dc",n.fillText(c,s/2,u+2);const f=Math.round(Math.min(40,r*.075)),d=r-36-f*1.4;n.font=`800 ${f}px ${Qr}`,n.fillStyle="#d9303c",n.fillText("？　どんな え かな　？",s/2,d);const _=u+l*1.1,g=d-f*.9,m=s-150,p=Array.from(e),y=Xx(p,t1(e));let x=null,v=null;for(let M=100;M>=30;M-=4){n.font=`800 ${M}px ${Qr}`;const L=Yx(p,y,m,Math.min(3,Math.floor((g-_)/(M*1.28))),W=>n.measureText(W).width);if(L){if(x??(x={size:M,lay:L}),M<x.size*.6)break;if(L.worst>=2){v={size:M,lay:L};break}}}const C=v??x??{size:30,lay:{lines:[e]}},w=C.size,T=C.lay.lines;n.font=`800 ${w}px ${Qr}`;const P=w*1.28,E=(_+g)/2-(T.length-1)*P/2;n.lineJoin="round",T.forEach((M,L)=>{const W=E+L*P;n.strokeStyle="#ffffff",n.lineWidth=w*.22,n.strokeText(M,s/2,W),n.fillStyle="#5a3a1c",n.fillText(M,s/2,W)})}function t1(i){const t=Intl.Segmenter;if(t)try{const e=new Set;let n=0;for(const{segment:s}of new t("ja",{granularity:"word"}).segment(i))e.add(n),n+=Array.from(s).length;return e}catch{return}}function e1(i){const t=document.createElement("canvas");t.width=280,t.height=104;const e=t.getContext("2d");e.fillStyle="#9a7230",tr(e,0,0,280,104,18),e.fill(),e.fillStyle="#e8c56a",tr(e,8,8,264,88,14),e.fill(),e.fillStyle="#5a3a10",e.font='800 54px "M PLUS Rounded 1c", sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(`No.${i}`,140,54);const n=new di(t);return n.colorSpace=Te,n}function n1(i){const t=document.createElement("canvas");t.width=640,t.height=480;const e=t.getContext("2d");e.fillStyle="#ece2cc",e.fillRect(0,0,640,480),e.strokeStyle="rgba(200,184,150,0.5)",e.lineWidth=1;for(let s=0;s<640;s+=6)e.beginPath(),e.moveTo(s,0),e.lineTo(s,480),e.stroke();for(let s=0;s<480;s+=6)e.beginPath(),e.moveTo(0,s),e.lineTo(640,s),e.stroke();e.fillStyle="#a08a6a",e.textAlign="center",e.textBaseline="middle",e.font='800 72px "M PLUS Rounded 1c", sans-serif',e.fillText(`No.${i}`,320,200),e.font='700 48px "M PLUS Rounded 1c", sans-serif',e.fillText("じゅんびちゅう",320,290);const n=new di(t);return n.colorSpace=Te,n}function tr(i,t,e,n,s,r){i.beginPath(),i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath()}const xh=(i,t,e,n)=>t+n>i.minX&&t-n<i.maxX&&e+n>i.minZ&&e-n<i.maxZ;function i1(i,t,e,n,s,r,o){return i.some(a=>r>=a.minY&&!(a.low&&r>a.maxY)&&xh(a,n,s,o)&&!xh(a,t,e,o))}const s1={front:0,back:1,side:2},ri=1/2e3;class vh{constructor(t,e){it(this,"sprite");it(this,"tex");it(this,"view","front");it(this,"frame",0);it(this,"flip",!1);it(this,"size",new ot);this.tex=t.clone(),this.tex.needsUpdate=!0,this.tex.repeat.set(1/3-2*ri,1/3-2*ri),this.tex.offset.set(ri,2/3+ri);const n=new Ii({map:this.tex,transparent:!0,alphaTest:.3});this.sprite=new xs(n);const s=t.image,r=s&&s.width&&s.height?s.width/s.height:.75;this.size.set(e*r,e),this.sprite.scale.set(this.size.x,this.size.y,1),this.sprite.center.set(.5,0)}nearer(t,e){const n=Math.min(.5,e/this.sprite.position.distanceTo(t));this.sprite.position.lerp(t,n),this.sprite.scale.set(this.size.x*(1-n),this.size.y*(1-n),1)}setFrame(t,e,n){t===this.view&&e===this.frame&&n===this.flip||(this.view=t,this.frame=e,this.flip=n,this.tex.repeat.x=(1/3-2*ri)*(n?-1:1),this.tex.offset.set(n?(e+1)/3-ri:e/3+ri,1-(s1[t]+1)/3+ri))}static viewFor(t,e){return Dx(t.x,t.z,e.x,e.z)}}const Ou=20,r1=.5;class zu{constructor(t,e,n,s,r,o=.42){it(this,"pixel");it(this,"shadow");it(this,"pos",new R);it(this,"facing",new R(0,0,-1));it(this,"vy",0);it(this,"grounded",!0);it(this,"walkT",0);it(this,"moving",!1);it(this,"radius");this.blockers=s,this.heightAt=r,this.radius=o,this.pixel=new vh(e,n),t.add(this.pixel.sprite),this.shadow=new te(new be(1.4,1.4),new Nn({map:o1(),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,t.add(this.shadow)}place(t,e){this.pos.set(t,this.heightAt(t,e),e),this.vy=0,this.grounded=!0}step(t,e,n){const s=Math.hypot(t,e);if(this.moving=s>1e-4,!this.moving)return this.walkT=0,!1;const r=this.pos.x,o=this.pos.z;return this.tryMove(t,0),this.tryMove(0,e),this.facing.set(t/s,0,e/s),this.walkT+=n*9*Math.min(1,s/(n*4.6)),Math.hypot(this.pos.x-r,this.pos.z-o)>1e-4}jump(t){return this.grounded?(this.vy=t,this.grounded=!1,!0):!1}physics(t){const e=this.heightAt(this.pos.x,this.pos.z,this.pos.y);!this.grounded||this.pos.y>e+.01?(this.vy-=Ou*t,this.pos.y+=this.vy*t,this.pos.y<=e?(this.pos.y=e,this.vy=0,this.grounded=!0):this.grounded=!1):this.pos.y=e}tryMove(t,e){const n=this.radius,s=Ae.clamp(this.pos.x+t,-13+n,ie.halfW-n),r=Ae.clamp(this.pos.z+e,ie.zBack+n,ie.zFront-n),o=this.heightAt(s,r,this.pos.y);o>this.pos.y+ux||i1(this.blockers,this.pos.x,this.pos.z,s,r,this.pos.y+.6,n)||(this.pos.x=s,this.pos.z=r,this.grounded&&(o>=this.pos.y-r1?this.pos.y=o:this.grounded=!1))}render(t){const{view:e,flip:n}=vh.viewFor(this.facing,t);let s=0;this.grounded?this.moving&&(s=[1,0,2,0][Math.floor(this.walkT)%4]):s=1,this.pixel.setFrame(e,s,n);const r=this.moving&&this.grounded?Math.abs(Math.sin(this.walkT*Math.PI))*.04:0;this.pixel.sprite.position.set(this.pos.x,this.pos.y+r,this.pos.z);const o=this.heightAt(this.pos.x,this.pos.z,this.pos.y);this.shadow.position.set(this.pos.x,o+.02,this.pos.z);const a=Ae.clamp(1-(this.pos.y-o)/3,.3,1);this.shadow.scale.setScalar(a)}}let to=null;function o1(){if(to)return to;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,8,64,64,64);return e.addColorStop(0,"rgba(0,0,0,0.45)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),to=new di(i),to}const a1=4.6,Mh=7.2;class c1 extends zu{constructor(e,n,s,r){var a;const o=(((a=n.image)==null?void 0:a.height)??99)/3;super(e,n,1.8*o/33,s,r);it(this,"stepT",0);this.place(0,10.9)}hop(){this.jump(Mh)&&ae.play("jump")}update(e,n){const s=Math.hypot(n.mx,n.mz);if(s>.05){const r=Math.min(1,s)*a1*e;this.step(n.mx/s*r,n.mz/s*r,e),this.stepT+=e,this.grounded&&this.stepT>.3&&(this.stepT=0,ae.play("step"))}else this.step(0,0,e);n.jump&&this.jump(Mh)&&ae.play("jump"),this.physics(e)}}class l1 extends zu{constructor(e,n,s,r,o){super(e,n,s.cellHeight,r,o,.38);it(this,"state","wait");it(this,"timer",1+Math.random()*2);it(this,"target",new ot);it(this,"stuckT",0);it(this,"lastX",0);it(this,"lastZ",0);it(this,"cheerHops",0);it(this,"cheerMega",!1);it(this,"cheerFace",new R);it(this,"onMegaLand");this.spec=s,this.place(s.start[0],s.start[1]),this.facing.set(0,0,1)}inZone(e,n,s){return!!s&&s.some(r=>e>=r.x[0]&&e<=r.x[1]&&n>=r.z[0]&&n<=r.z[1])}pickTarget(){for(let e=0;e<20;e++){const n=this.spec.zones[Math.floor(Math.random()*this.spec.zones.length)],s=Ae.lerp(n.x[0],n.x[1],Math.random()),r=Ae.lerp(n.z[0],n.z[1],Math.random());if(!this.inZone(s,r,this.spec.avoid)&&!(Math.abs(this.heightAt(s,r,this.pos.y)-this.pos.y)>.3)){this.target.set(s,r);return}}this.target.set(this.pos.x,this.pos.z)}get cheering(){return this.state==="cheer"}get headY(){return this.pos.y+this.spec.cellHeight*.92}cheer(e,n=!1,s){if(this.state==="cheer")return!1;const r=e.x-this.pos.x,o=e.z-this.pos.z,a=Math.hypot(r,o);a>.01&&this.facing.set(r/a,0,o/a),this.cheerFace.copy(this.facing),this.state="cheer",this.cheerMega=n,this.cheerHops=n?3:1,this.onMegaLand=s;const c=Math.max(2.5,ie.ceil-this.pos.y-this.spec.cellHeight-.4);return this.vy=n?Math.sqrt(2*Ou*c):6.4,this.grounded=!1,!0}updateCheer(e){var n;if(this.step(0,0,e),this.cheerMega){const s=e*15,{x:r,z:o}=this.facing;this.facing.set(r*Math.cos(s)-o*Math.sin(s),0,r*Math.sin(s)+o*Math.cos(s))}this.physics(e),this.grounded&&(this.facing.copy(this.cheerFace),this.cheerMega&&(this.cheerMega=!1,(n=this.onMegaLand)==null||n.call(this)),this.cheerHops>0?(this.cheerHops-=1,this.vy=5.2,this.grounded=!1):(this.state="wait",this.timer=1.2))}update(e,n){if(this.state==="cheer"){this.updateCheer(e);return}if(this.state==="wait"){this.timer-=e,this.step(0,0,e);const s=n.x-this.pos.x,r=n.z-this.pos.z,o=Math.hypot(s,r);o<3&&o>.01&&this.facing.set(s/o,0,r/o),this.timer<=0&&(this.pickTarget(),this.state="walk",this.stuckT=0,this.lastX=this.pos.x,this.lastZ=this.pos.z)}else{const s=this.target.x-this.pos.x,r=this.target.y-this.pos.z,o=Math.hypot(s,r);if(o<.25)this.state="wait",this.timer=1+Math.random()*3,this.step(0,0,e);else{const a=Math.min(o,this.spec.speed*e);this.step(s/o*a,r/o*a,e),this.stuckT+=e,this.stuckT>.6&&(Math.hypot(this.pos.x-this.lastX,this.pos.z-this.lastZ)<.15&&(this.state="wait",this.timer=.4),this.stuckT=0,this.lastX=this.pos.x,this.lastZ=this.pos.z)}}this.physics(e)}}function Xe(i,t,e,n=!1){return i.blockers.push({minX:t.x[0],maxX:t.x[1],minZ:t.z[0],maxZ:t.z[1],minY:-1,maxY:e,low:n}),t}const Le=(i,t,e,n)=>({x:[i-e/2,i+e/2],z:[t-n/2,t+n/2]});function h1(i,t,e){return Math.hypot(Math.max(i.x[0]-t,0,t-i.x[1]),Math.max(i.z[0]-e,0,e-i.z[1]))}const u1=new Nn;function Bu(i,t,e,n,s){const r=new te(t,u1);return r.position.set(e,n,s),r.visible=!1,i.scene.add(r),r.updateMatrixWorld(),r}function pi(i,t,e,n,s,r,o){return Bu(i,new tn(t,e,n),s,r+e/2,o)}function kc(i,t,e,n,s){const r=[t[0][1],t[t.length-1][1]],o=[[0,r[0]],...t,[0,r[1]]].map(([a,c])=>new ot(a,c));return Bu(i,new Ic(o,24),e,n,s)}const f1={x:-5.7,z:9.7,ry:.75};function d1(i){const{x:t,z:e,ry:n}=f1,s=i.hall.at(t,0,e,n),r=1.05,o=.85,a=1.25,c=2.25,l=[11035694,13206854];s.cyl(1.75,1.85,.08,[14280440,An],0,0,0,36);const h=new Ro;h.moveTo(-r,0),h.lineTo(r,0),h.lineTo(r,a),h.lineTo(0,c),h.lineTo(-r,a),h.closePath(),s.add(new dr(h,{depth:o*2,bevelEnabled:!1}).translate(0,0,-o),l,0,.06,0);const u=Math.atan2(c-a,r),f=Math.hypot(c-a,r)+.3;for(const x of[-1,1]){const v=x*((r+.2)/2),C=(c+a-.15)/2+.1;s.box(f,.1,o*2+.44,8013092,v,C,0,{rz:-x*u}),s.box(f,.08,o*2+.36,Ot,v+x*.03,C+.085,0,{rz:-x*u});for(let w=0;w<4;w++)for(let T=0;T<4;T++){const P=(w-1.5)*.32;s.ball(.09,vo[(w+T*2)%5],v+Math.cos(u)*P+x*Math.sin(u)*.17*.6,C-x*Math.sin(u)*P+.15,(T-1.5)*.48,{s:[1,.8,1]},8)}}s.candy([[0,c+.2,-o-.24],[0,c+.2,0],[0,c+.2,o+.24]],.085,12);for(const x of[-1,1])for(let v=0;v<7;v++){const C=(v+.4)/7;s.ball(.1,Ot,x*(r+.16)*C,c+.06-(c-a+.15)*C,o+.21,{s:[1,1+v%3*.35,.5]},8)}s.box(.52,.8,.06,6238744,0,.5,o+.02).cyl(.26,.26,.06,6238744,0,.9,o-.01,20,{rx:Math.PI/2}).ball(.05,$t,.17,.5,o+.07),s.ring(.16,.05,On,0,.92,o+.07,{},16).bow(0,.77,o+.1,.14);const d=(x,v,C,w,T)=>{const P=T?{ry:Math.PI/2}:{};s.box(w,w,.05,16768890,x,v,C,P).box(w+.1,.05,.07,Ot,x,v+w/2,C,P).box(w+.1,.05,.07,Ot,x,v-w/2,C,P);for(const E of[-1,0,1])s.box(.05,w,.07,Ot,x+(T?0:E*w/2),v,C+(T?E*w/2:0),P);s.box(w,.04,.07,Ot,x,v,C,P)};for(const x of[-1,1]){d(x*.65,.82,o+.01,.34,0),d(x*r,.82,.05,.46,1),s.cane(x*.92,.06,o+.28,1.15,x,.05);for(let v=0;v<4;v++)s.ball(.085,vo[(v+(x>0?2:0))%5],x*.36,.14+v*.22,o+.06,{},8)}s.cyl(.17,.17,.05,16768890,0,1.52,o-.01,18,{rx:Math.PI/2}).ring(.18,.04,Ot,0,1.52,o+.05,{},20),s.box(.3,.7,.3,11883310,.55,2.15,-.35).box(.38,.12,.38,Ot,.55,2.52,-.35),s.fir(-1.35,.06,.6,.95).fir(1.42,.06,-.3,1.15);for(let x=0;x<3;x++)s.cyl(.15,.15,.04,14262364,x%2?.06:-.06,.07,o+.3+x*.27,14);yh(s,.6,.08,o+.72,.62),yh(s,-.62,.08,o+.68,.5);const _=Math.cos(n),g=Math.sin(n),m=(x,v,C,w,T)=>i.glows.add(t+x*_+C*g,v,e-x*g+C*_,w,T);for(const x of[-1,1])for(let v=0;v<7;v++)m(x*(r+.24)*((v+.5)/7),c+.2-(c-a+.15)*((v+.5)/7),o+.26,We[(v+(x>0?1:4))%6],.17);const p=Xe(i,Le(t,e,3,3),2.6);let y=0;i.tick.push((x,v)=>{y<=0||(y-=v,Math.floor(y*6)!==Math.floor((y+v)*6)&&i.burst(t+.55*_-.35*g,2.7,e-.55*g-.35*_,7))}),i.things.push({id:"house",object:pi(i,2.4,2.7,2.4,t,0,e),box:p,floor:0,bubble:[t,2.75,e],touch:()=>(y=1.6,ae.bells([784,988,1175,988,1319],.12),{text:"🍪 あま〜い におい… おかしの いえだよ！",seconds:2.8})})}function yh(i,t,e,n,s){const o=s/1;i.ball(.2*o,12088122,t,e+.78*o,n,{s:[1,1,.34]},12).ball(.2*o,12088122,t,e+.44*o,n,{s:[.92,1.2,.34]},12);for(const a of[-1,1])i.ball(.1*o,12088122,t+a*.24*o,e+.52*o,n,{rz:a*.5,s:[1.7,.8,.5]},9).ball(.11*o,12088122,t+a*.11*o,e+.13*o,n,{rz:a*-.2,s:[.8,1.5,.5]},9),i.ball(.026*o,3809557,t+a*.07*o,e+.81*o,n+.07*o,{},6).box(.1*o,.025*o,.02*o,Ot,t+a*.31*o,e+.55*o,n+.05*o,{rz:a*.5+1.57});i.box(.13*o,.02*o,.02*o,Ot,t,e+.7*o,n+.07*o).ball(.03*o,Gt,t,e+.53*o,n+.08*o,{},6).ball(.03*o,On,t,e+.42*o,n+.08*o,{},6)}const p1={x:5.4,z:9.7},Si=.75;function m1(i){const{x:t,z:e}=p1,n=i.hall.at(t,0,e);n.cyl(1.4,1.52,Si,[en,Gt],0,0,0,36).cyl(1.42,1.42,.03,Ot,0,Si-.01,0,36).ring(1.5,.045,$t,0,.06,0,{rx:Math.PI/2},40);for(let g=0;g<12;g++){const m=g/12*Math.PI*2;n.ball(.16,Ot,Math.cos(m)*1.42,Si-.06,Math.sin(m)*1.42,{s:[1,.8,1]},8)}n.gift(-1.72,.9,.52,.44,On,$t,.3).gift(1.75,.7,.44,.56,4161494,Ot,-.4).gift(1.6,-1.05,.56,.4,$t,Gt,.5);const s=new _n;s.position.set(t,Si,e),i.scene.add(s);const r=[],o=[[1.05,.55],[.75,.5],[.46,.42]];let a=0;const c=o.map(([g,m],p)=>{const y=new _n;y.position.y=a,s.add(y),a+=m;const x=new Cn;x.cyl(g,g,m,16774884,0,0,0,36).cyl(g+.01,g+.01,.09,15222620,0,m*.44,0,36).cyl(g+.012,g+.012,.03,15978388,0,m*.38,0,36);const v=Math.round(g*16);for(let C=0;C<v;C++){const w=C/v*Math.PI*2;x.ball(.085,Ot,Math.cos(w)*(g+.01),.05,Math.sin(w)*(g+.01),{},8),C%2?x.ball(.092,[13113900,15745102],Math.cos(w)*(g-.11),m+.09,Math.sin(w)*(g-.11),{s:[1,1.2,1]},10).ball(.06,4169549,Math.cos(w)*(g-.11),m+.195,Math.sin(w)*(g-.11),{s:[1,.3,1]},6):x.ball(.09,Ot,Math.cos(w)*(g-.1),m+.04,Math.sin(w)*(g-.1),{},8)}if(p===0){const C=Math.atan2(2.4,-4.2),w=Math.cos(C)*(g-.2),T=Math.sin(C)*(g-.2);x.box(.5,.24,.05,5910298,w,m+.2,T,{ry:Math.PI/2-C,rx:-.2}).box(.4,.03,.06,16771496,w,m+.23,T,{ry:Math.PI/2-C,rx:-.2}).box(.3,.03,.06,16771496,w,m+.16,T,{ry:Math.PI/2-C,rx:-.2})}if(p===2){x.cyl(.03,.15,.28,Gt,0,m,0,14).cyl(.155,.16,.05,Ot,0,m,0,14).ball(.1,16767421,0,m+.32,0,{},12).ball(.085,Ot,0,m+.27,.05,{s:[1.1,.9,.8]},10),x.cyl(.105,.11,.045,Ot,0,m+.36,0,12).cyl(.01,.1,.18,Gt,.01,m+.4,0,12,{rz:-.2}).ball(.04,Ot,.05,m+.58,0,{},8);for(const C of[-1,1])x.ball(.014,3352634,C*.04,m+.335,.093,{},6);for(let C=0;C<5;C++){const w=C/5*Math.PI*2+.3;x.cyl(.03,.03,.32,[Gt,On,$t,4163292,15891110][C],Math.cos(w)*.32,m,Math.sin(w)*.32,8);const T=new te(new Oi(.052,10,8),kx);T.position.set(Math.cos(w)*.32,m+.4,Math.sin(w)*.32),y.add(T),r.push(T)}}return x.build(y),y}),l=Si+a+.5;let h=-1,u=-1;const f=()=>{s.position.y=Si,s.rotation.set(0,0,0),s.scale.set(1,1,1);for(const g of c)g.position.x=0,g.rotation.z=0},d=g=>{h+=g;const m=ma.seconds;if(h>=m+.4){h=-1,f();return}const p=Math.max(0,h-ma.lead)*ma.bpm/60/2,y=Math.floor(p/2),x=Math.min(1,h/.3,Math.max(0,(m+.4-h)/.6)),v=1+.11*Math.sin(p*Math.PI*2)*x;s.scale.set(1/Math.sqrt(v),v,1/Math.sqrt(v)),s.position.y=Si+Math.abs(Math.sin(p*Math.PI))*.3*x,s.rotation.z=Math.sin(p*Math.PI)*.15*x,s.rotation.x=Math.sin(p*Math.PI*.5)*.07*x,s.rotation.y=y%4===3?(p/2-y)*Math.PI*2:0,c.forEach((C,w)=>{C.position.x=Math.sin(p*Math.PI-w*.8)*.07*w*x,C.rotation.z=Math.sin(p*Math.PI-w*.8)*.09*w*x}),y!==u&&(u=y,i.burst(t,l,e,y%4===0?60:22))};i.tick.push((g,m)=>{const p=h>=0?2.2:1.5;r.forEach((y,x)=>y.scale.set(1,qe?p:p*(1+Math.sin(g*11+x*2.1)*.18),1)),h>=0&&d(m)});const _=Xe(i,Le(t,e,3.6,3.2),3);return i.things.push({id:"cake",object:kc(i,[[1.55,0],[1.55,.8],[1.2,1.35],[.9,1.85],[.6,2.3],[.42,2.85]],t,0,e),box:_,floor:0,bubble:[t,3,e],touch:()=>h>=0?null:(h=0,u=-1,ae.playCakeTune(),{text:"♪ ジングルベル♪ いっしょに おどろう！ ♪",seconds:4.5})}),{dancing:()=>h>=0}}const g1={x:-6.2,z:-5.15};function _1(i){const{x:t,z:e}=g1,n=.78,s=3,r=1.25,o=i.hall.at(t,0,e);o.box(s,n-.08,r,[lr,On],0,(n-.08)/2,0).box(s+.1,.1,r+.1,Ot,0,n-.04,0);for(let f=0;f<9;f++)o.ball(.13,Ot,-s/2+.15+f*((s-.3)/8),n-.1,r/2+.02,{s:[1.2,1+f%3*.3,.6]},8);for(const[f,d]of[[-1,Gt],[0,$t],[1,Gt]])o.bow(f,.4,r/2+.05,.26,d,d===Gt?en:Pe);o.ball(.9,An,-.9,n-.06,-.3,{s:[1,.26,.6]},18).ball(.8,An,.95,n-.08,-.35,{s:[1,.34,.5]},18);const a=(f,d,_,g,m,p,y)=>{const x=i.hall.at(t+f,n+d,e+_,y,g);x.box(.4,.3,.32,m,0,.15,0).add(new Fn(.001,.36,.26,4).rotateY(Math.PI/4).scale(1,1,.86),p,0,.43,0).add(new Fn(.001,.31,.2,4).rotateY(Math.PI/4).scale(1,1,.86),Ot,0,.49,0),x.box(.09,.15,.02,fn,0,.08,.16).box(.05,.16,.05,11883310,.12,.5,-.04);for(const v of[-1,1])x.box(.08,.08,.02,16769146,v*.13,.18,.16);x.box(.02,.08,.08,16769146,.2,.18,0).box(.02,.08,.08,16769146,-.2,.18,0),i.glows.add(t+f+Math.sin(y)*.2*g,n+d+.18*g,e+_+Math.cos(y)*.2*g,16757575,.24,.2)};a(-1.2,.06,-.24,.86,14248538,8010288,.3),a(-.72,.13,-.34,.95,15784360,4160085,.05),a(-1.02,0,.3,.8,8366296,3952512,.35),a(.72,.15,-.36,1,15906720,9060408,-.1),a(1.2,.09,-.22,.9,11063456,4877114,-.35),a(1.1,0,.32,.8,15983536,11028538,-.4),i.hall.at(t,n,e-.3).box(.3,.62,.3,15326664,0,.31,0).box(.36,.05,.36,Ot,0,.64,0).add(new Fn(.001,.25,.42,4).rotateY(Math.PI/4),4160085,0,.87,0).cyl(.1,.1,.02,Ot,0,.47,.15,16,{rx:Math.PI/2}).box(.012,.08,.012,3352634,0,.5,.175).box(.06,.012,.012,3352634,.02,.47,.175).star(0,1.16,0,.09,16767326,.03).box(.12,.17,.02,fn,0,.09,.15),i.glows.add(t,n+1.16,e-.3,16765527,.34),o.at(t,n,e).cyl(.42,.42,.02,11130610,0,.012,.27,28,{s:[1.15,1,.68]}).ring(.42,.04,Ot,0,.02,.27,{rx:Math.PI/2,s:[1.15,.68,1]},28);for(const[f,d,_]of[[-1.38,.1,.36],[-.5,.12,.3],[.46,-.1,.34],[1.4,.08,.36],[-.36,-.5,.42],[.34,-.52,.4],[.64,.42,.28],[-.62,.46,.26]])o.fir(f,0,d,_);o.snowman(.78,0,.12,.24,Gt);for(const f of[-1,1])o.cyl(.012,.016,.34,3358778,f*.56,0,.3,6).ball(.035,16771488,f*.56,.36,.3,{},8),i.glows.add(t+f*.56,n+.36,e+.3,16762976,.26,.2);const l=[Gt,4163292].map(f=>{const d=new _n;return new Cn().cyl(.015,.045,.1,f,0,.03,0,10).ball(.032,16767421,0,.155,0,{},8).ball(.034,f,0,.175,0,{s:[1,.6,1]},8).ball(.014,Ot,0,.205,0,{},6).build(d),i.scene.add(d),d}),h=Xe(i,Le(t,e,s+.1,r+.1),1.7);let u=0;i.tick.push((f,d)=>{u=Math.max(0,u-d*.5);const _=qe?.6:f*.9;l.forEach((g,m)=>{const p=_+m*Math.PI+u*3;g.position.set(t+Math.cos(p)*.3,n+.022,e+.27+Math.sin(p)*.15),g.rotation.z=qe?0:Math.cos(p)*.18,g.rotation.y=u*12})}),i.things.push({id:"village",object:pi(i,s,1.9,r,t,0,e),box:h,floor:0,bubble:[t,2.05,e],touch:()=>(u=1,i.burst(t,n+.5,e,26),ae.bells([1047,1175,1319,1568,1319,1568,2093],.1),{text:"⛸️ ちいさな まちにも クリスマスが きたよ",seconds:2.8})})}const x1={x:6.2,z:-5.15};function v1(i){const{x:t,z:e}=x1,n=.8,s=i.hall.at(t,0,e);s.box(3,.08,1.25,xo,0,n-.05,0);for(const u of[-1,1])for(const f of[-1,1])s.cyl(.07,.05,n-.08,fn,u*1.35,0,f*.5,10);s.box(3.08,.34,1.32,[en,Gt],0,n-.16,0).box(3.1,.03,1.34,Gt,0,n+.005,0).box(.62,.36,1.36,Ot,0,n-.15,0).box(3.12,.03,1.36,$t,0,n-.31,0),s.at(t,n+.02,e),s.cyl(.42,.34,.04,Ot,0,.01,.05,26,{s:[1.2,1,.85]}).ball(.27,[10112796,14256700],0,.24,.05,{s:[1.25,.82,.95]},18);for(const u of[-1,1]){s.ball(.12,[10112796,14256700],u*.22,.2,.24,{rz:u*.5,s:[1,.8,1.2]},10).cyl(.028,.035,.18,15320986,u*.24,.17,.34,8,{rx:1.2}).cyl(.06,.05,.07,Ot,u*.24,.225,.5,10,{rx:1.2});for(let f=0;f<4;f++)s.ball(.06,[4169549,7323482][f%2],u*(.34+f%2*.06),.06,-.22+f*.15,{s:[1,.6,1]},7);s.ball(.05,15018042,u*.42,.07,.1,{},8)}s.cyl(.24,.17,.14,Gt,-.86,.01,.16,20).ring(.24,.02,$t,-.86,.15,.16,{rx:Math.PI/2},20);const r=Ui(66);for(let u=0;u<24;u++)s.box(.035,.25+r()*.08,.035,[14853676,16767326],-.86+(r()-.5)*.3,.23,.16+(r()-.5)*.3,{rx:(r()-.5)*.9,rz:(r()-.5)*.9});s.cyl(.3,.3,.03,xo,.86,.01,.2,24).cyl(.27,.27,.03,14721104,.86,.035,.2,24).cyl(.23,.23,.035,16238666,.86,.037,.2,24);for(let u=0;u<7;u++)s.cyl(.04,.04,.012,u%2?14172975:4169549,.86+Math.cos(u*.9)*(u?.14:0),.07,.2+Math.sin(u*.9)*(u?.14:0),10);s.box(.6,.02,.26,Ot,.72,.01,-.34).cyl(.1,.1,.48,7027232,.96,.12,-.34,14,{rz:Math.PI/2}).cyl(.085,.085,.01,15781784,.475,.12,-.34,14,{rz:Math.PI/2}).cyl(.045,.045,.012,7027232,.472,.12,-.34,12,{rz:Math.PI/2}).holly(.74,.24,-.34,.12);for(let u=0;u<6;u++)s.ball(.04,Ot,.54+u*.075,.215,-.34+(u%2?.03:-.03),{s:[1.3,.5,1.2]},6);s.cyl(.075,.075,.26,2059074,-.4,.01,-.34,14).cyl(.028,.07,.14,2059074,-.4,.27,-.34,12).cyl(.036,.036,.09,$t,-.4,.4,-.34,10).cyl(.078,.078,.12,16773839,-.4,.08,-.34,14);for(const[u,f]of[[-.62,-.36],[-.18,-.4],[-.52,.42],[.46,.44]])s.cyl(.045,.05,.012,15134975,u,.01,f,12).cyl(.01,.01,.09,15134975,u,.02,f,6).cyl(.05,.025,.14,[16767370,16773312],u,.11,f,12);const o=-.98,a=-.36;s.ring(.2,.055,lr,o,.07,a,{rx:Math.PI/2},22);for(let u=0;u<4;u++){const f=u*1.5708+.785;s.candle(o+Math.cos(f)*.2,.08,a+Math.sin(f)*.2,.034,.24,u?Gt:Ot).ball(.035,Gt,o+Math.cos(f+.6)*.21,.13,a+Math.sin(f+.6)*.21,{},6),i.glows.add(t+o+Math.cos(f)*.2,n+.42,e+a+Math.sin(f)*.2,16757575,.26)}const c=Xe(i,Le(t,e,3.1,1.35),1.3),l=["🍗 クリスマスの ごちそう！ ポテトも 山もりだよ","🥂 シャンメリーで かんぱ〜い！","🍕 どれから たべようかな？"];let h=0;i.things.push({id:"dinner",object:pi(i,3,1.45,1.3,t,0,e),box:c,floor:0,bubble:[t,1.65,e],touch:()=>{const u=l[h%l.length];return h%l.length===1?(ae.play("pop"),i.burst(t-.4,n+.55,e-.34,34)):ae.play("cheer"),h+=1,{text:u,seconds:2.8}}})}const M1={x:5,z:13.9};function y1(i){const{x:t,z:e}=M1,n=i.hall.at(t,0,e,Math.PI-.35);n.cyl(.34,.4,.08,An,0,0,0,20).cyl(.07,.08,.72,Ot,0,.05,0,12),n.box(.56,.42,.62,Gt,0,.98,0).cyl(.28,.28,.62,Gt,0,1.19,-.31,22,{rx:Math.PI/2}),n.cyl(.295,.295,.05,$t,0,1.19,.28,22,{rx:Math.PI/2}).box(.6,.44,.05,$t,0,.98,.305).box(.52,.4,.06,en,0,.98,.31).cyl(.255,.255,.06,en,0,1.19,.285,22,{rx:Math.PI/2}),n.box(.34,.05,.03,3350570,0,1.2,.35).box(.3,.2,.012,Ot,.02,1.27,.37,{rx:-.12}).add(new Fn(.03,.03,.014,10).rotateX(Math.PI/2),Gt,.02,1.27,.385),n.ball(.3,An,0,1.42,0,{s:[.9,.26,1.05]},16).box(.03,.34,.03,$t,.31,1.2,.05).box(.02,.13,.2,On,.31,1.33,.15),n.holly(0,.92,.36,.2);const s=Xe(i,Le(t,e,.8,.8),1.7),r=["ことしも げんきに あそべました！","せかいじゅうに えがおが とどきますように","ポテトの Lサイズを おねがいします","トナカイさんにも おやすみを あげてね","また らいねんも びじゅつかんに きてください"];let o=0;i.things.push({id:"mailbox",object:pi(i,.9,1.6,.9,t,0,e),box:s,floor:0,bubble:[t,1.75,e],touch:()=>{const a=`✉️ サンタさんへ 「${r[o++%r.length]}」`;return ae.bells([988,1319],.12),{text:a,seconds:3.4}}})}const S1=[{x:-2.5,z:-5.55},{x:2.5,z:-5.55}];function b1(i){S1.forEach(({x:t,z:e},n)=>{const s=n?3108804:Gt,r=n?2050698:en,o=new _n;o.position.set(t,0,e),i.scene.add(o);const a=new Cn;a.cyl(.42,.46,.14,lr,0,0,0,24).cyl(.43,.43,.03,$t,0,.13,0,24);for(const h of[-1,1]){a.cyl(.115,.115,.36,2827569,h*.14,.14,0,14).cyl(.1,.1,.24,Ot,h*.14,.48,0,14).ball(.13,2827569,h*.14,.17,.06,{s:[.9,.5,1.3]},10),h===(n?-1:1)?a.cyl(.075,.085,.3,s,h*.32,1.02,.02,12,{rz:-h*1.9}).cyl(.06,.07,.34,s,h*.58,1,.04,12,{rz:h*.62}).ball(.075,Ot,h*.36,1.32,.12,{},10):a.cyl(.075,.085,.52,s,h*.33,.62,0,12,{rz:-h*.06}).ball(.08,Ot,h*.36,.58,.02,{},10),a.ball(.14,$t,h*.31,1.14,0,{s:[1.1,.5,1]},12);for(let u=0;u<4;u++)a.ball(.03,$t,h*.09,.8+u*.095,.235,{},7)}a.cyl(.24,.25,.46,[r,s],0,.7,0,20).cyl(.262,.262,.07,Ot,0,.74,0,20).box(.1,.08,.03,$t,0,.775,.26),a.cyl(.19,.19,.34,16768192,0,1.18,0,20).box(.17,.09,.03,Ot,0,1.27,.185).box(.17,.012,.035,3352634,0,1.27,.187);for(const h of[-1,1])a.ball(.03,3352634,h*.075,1.42,.18,{},8).ball(.035,16754352,h*.12,1.35,.165,{s:[1,.7,.5]},8).ball(.06,Ot,h*.055,1.33,.2,{rz:h*-.3,s:[1.2,.45,.5]},8).ball(.08,Ot,h*.17,1.33,.02,{s:[.5,1.5,.9]},8);a.ball(.11,Ot,0,1.18,.15,{s:[1.05,.9,.5]},10).ball(.035,16762016,0,1.375,.21,{},8),a.cyl(.23,.2,.36,2827569,0,1.5,0,20).cyl(.235,.235,.04,$t,0,1.51,0,20).cyl(.24,.24,.03,$t,0,1.84,0,20).star(0,1.69,.225,.08,16767326,.02).ball(.075,n?6273279:16739179,0,1.96,.1,{s:[.7,1.3,.7]},9),a.build(o);const c=Xe(i,Le(t,e,.75,.75),2);let l=0;i.tick.push((h,u)=>{l=Math.max(0,l-u),o.position.y=Math.abs(Math.sin(l*9))*.24*Math.min(1,l*2),o.rotation.y=Math.sin(l*9)*.3*Math.min(1,l)}),i.things.push({id:`soldier${n}`,object:pi(i,.95,2.1,.9,t,0,e),box:c,floor:0,bubble:[t,2.15,e],touch:()=>(l=1.4,ae.play("drum"),{text:n?"🎖️ ツリーの みはり、いじょう なしっ！":"🎖️ メリークリスマスで ありますっ！",seconds:2.4})})})}const Be={x:ls.x,z:ls.z,r:2.7},ya=[[3.4,1.3,2.35],[4.6,2.5,2],[5.65,3.65,1.66],[6.55,4.7,1.32],[7.35,5.65,.98],[8.05,6.5,.62]],Sh=["いろとりどりの あかり","きんいろの あかり","ゆきいろの あかり","にじいろの あかり"];function E1(i,t){const{x:e,z:n}=Be,s=new _n;s.position.set(e,0,n),i.scene.add(s);const r=Ui(1225),o=new Cn,a=new Cn,c=new Fu,l=[];ya.forEach(([x,v,C],w)=>{const T=Math.round(C*9),P=v+(x-v)*.46,E=[],M=[],L=(V,...X)=>{for(const[D,B,O]of X)E.push(Math.cos(O)*D,B,Math.sin(O)*D);for(let D=0;D<X.length;D++)M.push(V)};for(let V=0;V<T;V++){const X=(V+w*.5)/T*Math.PI*2,D=Math.PI*2/T,B=X+D/2,O=X+D,K=C*(.97+r()*.07),Q=v-.08-r()*.08,rt=V%2?2457675:1928255;L(rt,[C*.06,x,X],[C*.5,P,O],[C*.5,P,X]),L(rt,[C*.06,x,X],[C*.06,x,O],[C*.5,P,O]);const dt=(lt,Ct,zt,...Bt)=>{for(const[Qt,tt,at]of Bt)E.push(Math.cos(at)*Qt,tt,Math.sin(at)*Qt);M.push(lt,Ct,zt)},It=V%3?13955040:7128210;dt(rt,3844198,It,[C*.5,P,X],[C*.84,v+.1,X],[K,Q,B]),dt(rt,It,rt,[C*.5,P,X],[K,Q,B],[C*.5,P,O]),dt(rt,It,3844198,[C*.5,P,O],[K,Q,B],[C*.84,v+.1,O]),L(1331247,[C*.84,v+.1,X],[C*.1,v+.42,B],[K,Q,B]),L(1331247,[K,Q,B],[C*.1,v+.42,B],[C*.84,v+.1,O]);const Y=Math.cos(B)*K*.96,nt=Math.sin(B)*K*.96,yt=(V*2+w)%5;if(yt<3){const lt=.115+r()*.05-w*.006;l.push({p:[Y,Q-lt*1.25,nt],c:[Gt,$t,4163292,15266047,15891110,10118108][(V+w*2)%6],s:lt}),o.at(Y,Q-lt*.32,nt).cyl(.03,.035,.06,Pe,0,0,0,7)}else yt===3?o.at(Y,Q-.36,nt,-B+Math.PI/2).cane(0,0,0,.4,V%2?1:-1):w<5&&o.at(Y,Q+.05,nt,-B+Math.PI/2).bow(0,0,0,.2)}a.at(0,0,0).tris(E,M);const W=[],z=Math.max(6,Math.round(C*6));for(let V=0;V<z*2;V++){const X=V/(z*2)*Math.PI*2,D=V%2?.75:.35;W.push([Math.cos(X)*(C*(.5+.34*D)+.05),P+(v+.1-P)*D+.05,Math.sin(X)*(C*(.5+.34*D)+.05)])}o.at(0,0,0).tube(W,.028,w%2?15751776:16766570,!0,z*8,5);for(const[V,X]of[[.98,10],[.55,8],[.12,6]]){const D=Math.round(C*X);for(let B=0;B<D;B++){const O=(B+(V>.5?.5:0)+r()*.4)/D*Math.PI*2,K=C*(.5+.4*V)+.06;c.add(Math.cos(O)*K,P+(v+.06-P)*V+.06,Math.sin(O)*K,We[(B+w)%We.length],.21,r())}}}),o.at(0,0,0).cyl(.2,.26,1.7,fn,0,.3,0,10),o.cyl(.62,.48,.62,[en,Gt],0,.02,0,24).cyl(.65,.65,.1,$t,0,.56,0,24).cyl(.56,.56,.02,An,0,.65,0,24);const h=[[Gt,$t],[3119703,16777215],[4161494,16769162],[16105546,Gt],[16777215,3119703],[10118108,16769162],[15891110,16777215]];for(let x=0;x<15;x++){const v=x/15*Math.PI*2+.1,w=x%3===0?.98:1.55+r()*.2,T=.36+r()*.2,[P,E]=h[x%h.length];o.gift(Math.cos(v)*w,Math.sin(v)*w,T,T*(.6+r()*.7),P,E,r()*1.5)}o.star(0,8.28,0,.5,[Pe,16769162],.13).cyl(.05,.12,.3,Pe,0,7.62,0,8);const u=[ur(s,0,8.28,0,1.9,16767370,.32),ur(s,0,8.28,0,4.6,16762976,0)];a.build(s,Bx),o.build(s),Nu(s,new Oi(1,14,10),Uu,l),c.build(s);const f=[],d=[];for(let x=0;x<t;x++){const[,v,C]=ya[x%2],w=Math.PI/2-x/t*Math.PI*2,T=new R(Math.cos(w)*(C+.16),v-.3,Math.sin(w)*(C+.16)),P=new xs(new Ii({map:w1(),transparent:!0,alphaTest:.1}));P.position.copy(T),P.scale.setScalar(.42),s.add(P),d.push(P),f.push(T.clone().add(s.position))}const _=Be.r;for(const[x,v]of[[_,_*.42],[_*.73,_*.73],[_*.42,_]])Xe(i,{x:[e-x,e+x],z:[n-v,n+v]},3.4);T1(i);let g=0,m=!1;const p=new R,y=[[659,784,1047],[587,740,1175],[784,988,1568],[523,659,784,1047,1319]];return i.things.push({id:"tree",object:kc(i,[[1.95,0],[1.95,.55],...ya.map(([,x,v])=>[v*1.04,x-.15]),[.5,7.9],[.5,8.75]],e,0,n),box:{x:[e-_*.85,e+_*.85],z:[n-_*.85,n+_*.85]},floor:0,bubble:[e,3.6,n],touch:()=>(g=(g+1)%Sh.length,c.uniforms.uMode.value=g,ae.bells(y[g]),{text:`🎄 ${Sh[g]}に なったよ！`,seconds:2.4})}),i.tick.push(x=>{const v=i.glows.uniforms.uScale.value;c.update(x,v),d.forEach((C,w)=>C.visible=!Du(p.copy(f[w]).applyMatrix4(i.camera.matrixWorldInverse))),!qe&&(d.forEach((C,w)=>C.material.rotation=Math.sin(x*1.4+w*.9)*.12),m&&(u[1].material.opacity=.62+Math.sin(x*2.2)*.16))}),{hook:x=>f[x],hang:x=>{const v=d[x];v.material.map=ku(i.tex.ornaments,x,t),v.material.needsUpdate=!0,v.scale.setScalar(.66)},lightStar:()=>{m=!0,u[0].material.opacity=.9,u[1].material.opacity=.62,c.uniforms.uPower.value=1.25}}}function ku(i,t,e){const n=i.clone();return n.repeat.set(1/e,1),n.offset.set(t/e,0),n.needsUpdate=!0,n}let Hs;function w1(){if(Hs)return Hs;const i=document.createElement("canvas");i.width=i.height=96;const t=i.getContext("2d");return t.fillStyle="rgba(255, 250, 236, 0.92)",t.beginPath(),t.arc(48,48,40,0,7),t.fill(),t.strokeStyle="#d9303c",t.lineWidth=6,t.setLineDash([13,9]),t.stroke(),t.fillStyle="#d9303c",t.font='800 54px "M PLUS Rounded 1c", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("?",48,52),Hs=new di(i),Hs.colorSpace=Te,Hs}function T1(i){const e=i.hall.at(Be.x,.03,Be.z);for(const h of[2.38-.1,2.38+.1])e.ring(h,.018,13225688,0,.05,0,{rx:Math.PI/2},72);for(let h=0;h<60;h++)e.box(.36,.03,.07,fn,Math.cos(h/60*6.2832)*2.38,.015,Math.sin(h/60*6.2832)*2.38,{ry:-(h/60)*6.2832});const n=h=>{for(const u of[-1,1])for(const f of[-.15,.15])h.cyl(.075,.075,.035,3814464,u*.13+.0175,.075,f,12,{rz:Math.PI/2})},s=new Cn;s.box(.24,.07,.56,3814464,0,.14,0),s.cyl(.115,.115,.34,Gt,0,.28,-.06,14,{rx:Math.PI/2}).cyl(.122,.122,.03,$t,0,.28,.1,14,{rx:Math.PI/2}).cyl(.1,.1,.03,3814464,0,.28,.27,14,{rx:Math.PI/2}),s.cyl(.055,.035,.15,3814464,0,.37,.18,10).cyl(.062,.062,.03,$t,0,.51,.18,10).ball(.05,$t,0,.4,.02),s.box(.27,.3,.2,lr,0,.32,-.17).box(.18,.1,.21,16771488,0,.38,-.17).box(.32,.035,.28,en,0,.49,-.17).box(.3,.03,.26,An,0,.515,-.17),s.ring(.08,.026,lr,0,.28,.3,{},14).bow(0,.19,.32,.09).add(new li(.13,.12,4).rotateY(Math.PI/4).scale(1,1,.7),Pe,0,.1,.32),n(s);const r=(h,u)=>{const f=new Cn;return f.box(.24,.05,.44,3814464,0,.14,0).box(.28,.14,.42,h,0,.23,0).box(.3,.025,.44,$t,0,.305,0).box(.03,.03,.16,3814464,0,.13,.28),n(f),u(f),f},o=[s,r(Gt,h=>{for(let u=0;u<9;u++)h.box(.05,.26+u%3*.05,.05,[14853676,16767326],(u%3-1)*.075,.42,(Math.floor(u/3)-1)*.1,{rz:(u%3-1)*-.14})}),r(3119703,h=>h.gift(0,.08,.2,.2,4161494,16777215,.3,.3).gift(0,-.12,.17,.15,$t,Gt,-.2,.3)),r(4161494,h=>h.fir(0,.28,0,.5,.45)),r(Pe,h=>h.cane(-.06,.28,.08,.34,1).cane(.06,.28,-.08,.34,-1).ball(.07,Gt,.05,.36,.1).ball(.07,Ot,-.06,.35,-.1))].map(h=>{const u=new _n;return h.build(u),i.scene.add(u),u}),a=qe?[]:Array.from({length:5},()=>{const h=ur(i.scene,0,0,0,.2,16777215,.5);return h.material.blending=Ri,{s:h,x:0,y:0,z:0,age:Math.random()}});let c=.6;const l=()=>o.forEach((h,u)=>{const f=c-u*.6/2.38;h.position.set(Be.x+Math.cos(f)*2.38,.03,Be.z+Math.sin(f)*2.38),h.rotation.y=-f});l(),!qe&&i.tick.push((h,u)=>{c+=u*.5,l();for(const f of a)f.age+=u/1.3,f.age>=1&&(f.age%=1,f.x=Be.x+Math.cos(c+.18/2.38)*2.38,f.z=Be.z+Math.sin(c+.18/2.38)*2.38),f.s.position.set(f.x,.58+f.age*.6,f.z),f.s.scale.setScalar(.14+f.age*.3),f.s.material.opacity=.6*(1-f.age)})}function A1(i,t){if(qe)return()=>{};const e=520,n=new Float32Array(e*3),s=new Float32Array(e*3);for(let c=0;c<e;c++)n.set([(Math.random()*2-1)*(ie.halfW-.4),Math.random(),Ae.lerp(ie.zBack+.4,ie.zFront-.4,Math.random())],c*3),s.set([.035+Math.random()**2*.08,.05+Math.random()*.06,Math.random()*6.28],c*3);const r=new ye;r.setAttribute("position",new Ie(n,3)),r.setAttribute("aLook",new Ie(s,3));const o={value:0},a=new Ao(r,new un({uniforms:{uTime:o,uScale:t},transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aLook; uniform float uTime, uScale; varying float vA;
void main() {
  float y = fract(position.y - uTime * aLook.y) * ${ie.ceil.toFixed(1)};
  vec3 p = vec3(position.x + sin(uTime * 0.7 + aLook.z) * 0.35, y, position.z + cos(uTime * 0.5 + aLook.z * 2.0) * 0.3);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aLook.x * uScale / max(0.1, -mv.z), 1.5, uScale * 0.018);
  vA = smoothstep(0.0, 0.4, y) * smoothstep(0.5, 1.6, -mv.z) * 0.9; // 目の前の大きな粒は うすくする
}`,fragmentShader:"varying float vA; void main() { float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(1.0, 1.0, 1.0, smoothstep(0.5, 0.2, d) * vA); }"}));return a.frustumCulled=!1,i.add(a),c=>o.value=c}const En=class En{constructor(t){it(this,"pos",new Float32Array(En.N*3).fill(-100));it(this,"vel",new Float32Array(En.N*3));it(this,"life",new Float32Array(En.N));it(this,"fall",new Float32Array(En.N));it(this,"attr",new Ie(this.pos,3));it(this,"next",0);const e=new Float32Array(En.N*3),n=new Yt;for(let a=0;a<En.N;a++)n.setHex(vo[a%vo.length]),e.set([n.r,n.g,n.b],a*3);const s=new ye;s.setAttribute("position",this.attr),s.setAttribute("color",new Ie(e,3));const r=new cu({size:.16,vertexColors:!0,sizeAttenuation:!0});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize = min(gl_PointSize, scale * 0.04);
#include <logdepthbuf_vertex>`)};const o=new Ao(s,r);o.frustumCulled=!1,t.add(o)}emit(t,e,n,s,r,o,a,c){const l=this.next;this.next=(this.next+1)%En.N,this.pos.set([t,e,n],l*3),this.vel.set([s,r,o],l*3),this.life[l]=a,this.fall[l]=c}burst(t,e,n,s=90){for(let r=0;r<s;r++){const o=Math.random()*Math.PI*2,a=.6+Math.random()*3.2;this.emit(t,e,n,Math.cos(o)*a,2.5+Math.random()*5.5,Math.sin(o)*a,1.6+Math.random()*1.2,9)}}sparkle(t,e,n){const s=()=>(Math.random()-.5)*.5;this.emit(t+s()*.4,e+s()*.4,n+s()*.4,s(),s()-.2,s(),.7+Math.random()*.6,.6)}update(t){let e=!1;for(let n=0;n<En.N;n++){if(this.life[n]<=0)continue;e=!0;const s=n*3;if(this.life[n]-=t,this.life[n]<=0){this.pos[s+1]=-100;continue}this.vel[s+1]-=this.fall[n]*t;for(let r=0;r<3;r++)this.pos[s+r]+=this.vel[s+r]*t}e&&(this.attr.needsUpdate=!0)}};it(En,"N",460);let gc=En;function C1(i,t,e){const s=new be(4.6,1.5038461538461536),r=new Nn({map:t.sleigh1,transparent:!0,alphaTest:.2,side:ln}),o=new te(s,r);o.visible=!1,i.add(o);const a=15,c=42;let l=4,h=-1;const u=()=>{h>=0||qe||(h=0,ae.play("sleigh"))};return{launch:u,flying:()=>h>=0,update:(f,d)=>{if(qe)return;if(h<0){if(l-=d,l>0)return;u()}h+=d;const _=h/a;if(_>=1){h=-1,l=c,o.visible=!1;return}const g=Ae.smootherstep(Math.min(_,1-_),0,.24),m=Math.PI*.5+_*Math.PI*4,p=.5+g*6,y=8.3-g*2.7+Math.sin(f*2.1)*.12;if(o.visible=!0,o.position.set(Be.x+Math.cos(m)*p,y,Be.z+Math.sin(m)*p),o.scale.setScalar(.12+g*.88),o.rotation.set(0,-m-Math.PI/2,Math.cos(f*2.1)*.05),r.map=Math.floor(f*6)%2?t.sleigh1:t.sleigh2,Math.random()<d*40){const x=2.116*o.scale.x;e.sparkle(o.position.x+Math.sin(m)*x,y-.3*o.scale.x,o.position.z-Math.cos(m)*x)}}}}function Gu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ye;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let _=0;_<d.count;++_)u.push(d.getX(_)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=bh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][f]);const _=bh(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function bh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ie(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let _=0;_<e;_++){const g=h.getComponent(f,_);a.setComponent(f+u,_,g)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Jt=ie.stage,R1={z:ie.zBack},P1=`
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
}`;function L1(i){const t=R1.z,e=i.stage.at(0,Jt,t),n=[],s=(d,_,g,m,p,y)=>{const x=new tn(d,_,g),v=x.getAttribute("uv"),C=[[g,_],[g,_],[d,g],[d,g],[d,_],[d,_]];for(let w=0;w<v.count;w++)v.setXY(w,v.getX(w)*C[Math.floor(w/4)][0]/1.1,v.getY(w)*C[Math.floor(w/4)][1]/1.1);n.push(x.translate(m,Jt+p+_/2,t+y+g/2))};for(const d of[-1,1])s(.62,1.2,.78,d*1.19,0,0);s(3,.46,.78,0,1.2,0),s(2.3,ie.ceil-Jt-1.7,.56,0,1.7,0);const r=new te(Gu(n),ao(i.tex.brick));i.scene.add(r),e.box(1.76,1.2,.06,2889490,0,.6,.05).box(1.76,.05,.78,3809561,0,.03,.39),e.box(3.3,.09,1.3,13616310,0,.045,.75).box(3.36,.05,1.36,15261650,0,.09,.75);for(const[d,_,g,m]of[[-.05,.17,.42,.18],[.1,.17,.62,-.14],[.02,.31,.5,.5]])e.cyl(.09,.09,1.05,fn,d-.52*Math.cos(m),_,g+.52*Math.sin(m),9,{rz:-Math.PI/2,ry:m});e.box(3.5,.13,1.02,[fn,xo],0,1.72,.5).box(3.36,.1,.92,Ot,0,1.61,.48),e.firRope([-1.75,1.8,.98],[0,1.8,.98],.2,.12,3,34).firRope([0,1.8,.98],[1.75,1.8,.98],.2,.12,4,34);for(const d of[-1.72,0,1.72])e.bow(d,1.84,1.05,.24);for(const[d,_,g]of[[-1.42,.42,Gt],[-1.2,.3,Ot],[1.2,.3,Ot],[1.42,.42,Gt]])e.cyl(.1,.13,.05,$t,d,1.79,.55,14).candle(d,1.83,.55,.055,_,g),i.glows.add(d,Jt+1.83+_+.09,t+.55,16757575,.42);e.snowman(-.72,1.78,.6,.5,On).fir(.72,1.78,.6,.62,.5).gift(.42,.62,.2,.18,4161494,16769162,.3,1.78).star(-.36,1.95,.6,.15,[Pe,16769162]),i.glows.string([-1.7,Jt+1.76,t+1.06],[0,Jt+1.76,t+1.06],.2,9,0,.17).string([0,Jt+1.76,t+1.06],[1.7,Jt+1.76,t+1.06],.2,9,3,.17);const o=new _n;for(let d=0;d<5;d++){const _=i.tex.stockings.clone();_.repeat.set(1/5,1),_.offset.set(d/5,0),_.needsUpdate=!0;const g=new te(new be(.62,.62).translate(0,-.29,0),ao(_,{transparent:!0,alphaTest:.4,side:ln}));g.position.set((d-2)*.56,Jt+1.66,t+1.08),o.add(g)}i.scene.add(o);const a=new te(new be(1.7,1.7),ao(i.tex.wreath,{transparent:!0,alphaTest:.3}));a.position.set(0,Jt+3.35,t+.6),i.scene.add(a);const c={uTime:{value:1.3},uFlare:{value:0}},l=new te(new be(1.6,1.14),new un({uniforms:c,transparent:!0,depthWrite:!1,fragmentShader:P1,vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }"}));l.position.set(0,Jt+.68,t+.56),i.scene.add(l);const h=ur(i.scene,0,Jt+.6,t+.95,3.4,16747058,.42),u=new Mu(16751176,1.5,11,1.7);u.position.set(0,Jt+1,t+1.9),i.scene.add(u);let f=0;i.tick.push((d,_)=>{if(f=Math.max(0,f-_*.45),c.uFlare.value=f,qe)return;c.uTime.value=d;const g=Math.sin(d*9.1)*.5+Math.sin(d*5.3+1)*.5;u.intensity=1.5+g*.16+f*1.2,h.material.opacity=.42+g*.04+f*.25}),Xe(i,Le(0,t+.5,3.4,1),ie.ceil),i.things.push({id:"fire",object:pi(i,3.3,3.6,1.1,0,Jt,t+.55),box:Le(0,t+.5,3.4,1),floor:Jt,bubble:[0,Jt+2.75,t+1],touch:()=>(f=1,ae.play("fire"),i.burst(0,Jt+.9,t+1.3,14),{text:"🔥 パチパチ… あったかいね〜",seconds:2.6})})}function I1(i){const e=ie.zBack+.95,n=i.stage.at(2.75,Jt,e);n.cyl(.05,.07,.62,fn,0,0,0,10).cyl(.26,.3,.05,fn,0,0,0,16).cyl(.44,.44,.05,xo,0,.62,0,24),n.cyl(.46,.5,.14,Gt,0,.55,0,24).cyl(.465,.465,.012,Ot,0,.69,0,24),n.cyl(.19,.15,.025,Ot,-.1,.7,.05,20);for(const[s,r,o]of[[-.16,.02,0],[-.04,.1,0],[-.08,-.03,.03]])n.cyl(.07,.07,.028,13208148,s,.725+o,r,12).cyl(.052,.052,.032,16773848,s,.725+o,r,12);n.cyl(.055,.05,.19,15398143,.2,.7,-.05,14).cyl(.049,.045,.15,16777215,.2,.705,-.05,14),n.box(.2,.004,.14,16774358,.14,.706,.2,{ry:.3}).box(.05,.008,.05,Gt,.14,.707,.2,{ry:.3}),Xe(i,Le(2.75,e,.9,.9),Jt+1),i.things.push({id:"cookies",object:pi(i,1,1.1,1,2.75,Jt,e),box:Le(2.75,e,.9,.9),floor:Jt,bubble:[2.75,Jt+1.05,e],touch:()=>(ae.play("pop"),{text:"🍪 サンタさんへ「ミルクと クッキーを どうぞ」",seconds:2.8})})}const D1={x:-6.5,z:-10.1};function U1(i){const{x:t,z:e}=D1,n=.98,s=Jt+.62+n*.86;i.stage.at(t,Jt,e).cyl(1.02,1.12,.2,en,0,0,0,32).cyl(.92,1.02,.34,[en,Gt],0,.2,0,32).cyl(1,1,.1,$t,0,.52,0,32).ring(1.05,.045,$t,0,.2,0,{rx:Math.PI/2},36);for(let p=0;p<8;p++){const y=p/8*Math.PI*2;i.stage.at(t+Math.cos(y)*1,Jt+.37,e+Math.sin(y)*1,-y+Math.PI/2).star(0,0,0,.11,16769162,.03)}const o=new Cn().at(t,s-n*.62,e);o.cyl(.74,.62,.12,[14411768,An],0,-.12,0,28).ball(.74,An,0,-.02,0,{s:[1,.2,1]},24),o.add(new Fn(.3,.21,.5,4,1).rotateY(Math.PI/4).scale(1,1,.66),[Pe,16767326],0,.36,0);for(const[p,y,x]of[[-.14,.36,-.03],[-.05,.48,.03],[.05,.43,-.04],[.14,.38,.03],[0,.3,0]])o.box(.07,y,.07,[14853676,16769658],p,.58+y/2,x,{rz:-p*.6});o.holly(0,.42,.18,.16),o.cyl(.15,.17,.07,Ot,-.02,1.02,0,14,{rz:.1}).cyl(.02,.14,.24,Gt,-.03,1.08,0,14,{rz:.28}).ball(.05,Ot,-.11,1.31,0),o.fir(-.5,.04,.1,.5).fir(.5,.04,-.06,.58).fir(.34,.02,.36,.34).snowman(-.32,.03,.42,.36,Gt),o.build(i.scene);const a=150,c=new Float32Array(a*3),l=new Float32Array(a);for(let p=0;p<a;p++){const y=Math.random()*Math.PI*2,x=Math.sqrt(Math.random());c.set([Math.cos(y)*x,Math.random(),Math.sin(y)*x],p*3),l[p]=Math.random()}const h=new ye;h.setAttribute("position",new Ie(c,3)),h.setAttribute("aSeed",new Ie(l,1));const u={uFall:{value:0},uSpin:{value:0},uScale:i.glows.uniforms.uScale},f=new Ao(h,new un({uniforms:u,transparent:!0,depthWrite:!1,vertexShader:`attribute float aSeed; uniform float uFall, uSpin, uScale;
void main() {
  float y = fract(position.y - uFall * (0.6 + aSeed * 0.7)) * 1.62 - 0.62; // 球の中の高さ（-0.62〜1）
  float w = sqrt(max(0.0, 1.0 - y * y)) * 0.94;
  float a = uSpin * (0.5 + aSeed) + aSeed * 6.0;
  vec2 p = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xz * w;
  vec4 mv = modelViewMatrix * vec4(vec3(p.x, y, p.y) * ${n.toFixed(2)}, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp((0.022 + aSeed * 0.022) * uScale / max(0.1, -mv.z), 1.5, 9.0);
}`,fragmentShader:"void main() { float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(1.0, 1.0, 1.0, smoothstep(0.5, 0.25, d)); }"}));f.position.set(t,s,e),f.frustumCulled=!1,f.renderOrder=1,i.scene.add(f);const d=new te(new Oi(n,32,24),new pr({color:13625087,transparent:!0,opacity:.17,specular:16777215,shininess:160,depthWrite:!1}));d.position.set(t,s,e),d.renderOrder=2,i.scene.add(d);const _=new xs(new Ii({map:Bc(),transparent:!0,opacity:.55,depthWrite:!1,blending:er,rotation:.6}));_.scale.set(.5,.26,1),_.renderOrder=3,i.scene.add(_),ur(i.scene,t,s,e,3,10274047,.16);let g=0;const m=new R;i.tick.push((p,y)=>{m.subVectors(i.camera.position,d.position).normalize(),_.position.copy(d.position).addScaledVector(m,n*.86),_.position.x+=-m.z*n*.36,_.position.z+=m.x*n*.36,_.position.y+=n*.42,g=Math.max(0,g-y*.28),!qe&&(u.uFall.value+=y*(.09-g*.34),u.uSpin.value+=y*(.12+g*3.4),d.position.x=t+Math.sin(p*34)*.025*Math.max(0,g*2-1))}),Xe(i,Le(t,e,2.1,2.1),Jt+2.6),i.things.push({id:"globe",object:kc(i,[[1.12,0],[1.04,.62],[1.02,1.1],[1.02,1.8],[.72,2.2],[.3,2.48]],t,Jt,e),box:Le(t,e,2.1,2.1),floor:Jt,bubble:[t,Jt+2.5,e],touch:()=>(g=1,ae.bells([1568,1319,1047,1319,1568,2093],.13),{text:"❄️ シャカ シャカ… 金のポテトに ゆきが ふるよ",seconds:3})})}const N1={x:6.5,z:-10.2};function F1(i){const{x:t,z:e}=N1,n=i.stage.at(t,Jt,e),s=new Ro;s.moveTo(-1.3,.42),s.bezierCurveTo(-1.55,.9,-1.45,1.3,-1.62,1.5),s.bezierCurveTo(-1.36,1.62,-1.16,1.42,-1.08,1.12),s.bezierCurveTo(-.7,.98,.2,.92,.62,.98),s.bezierCurveTo(1,1.04,1.12,1.24,1.42,1.2),s.bezierCurveTo(1.66,1.14,1.6,.86,1.46,.9),s.bezierCurveTo(1.36,.6,1.1,.42,.8,.42),s.closePath(),((o,a,c=1)=>{const l=new dr(s,{depth:o,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:8});n.add(l.translate(0,0,-o/2),a,0,0,0,{s:c})})(1.12,[en,14826052]);for(const o of[-1,1]){n.tube([[-1.58,1.48,o*.6],[-1.14,1.14,o*.62],[-.4,.98,o*.62],[.5,.98,o*.62],[1.1,1.14,o*.62],[1.42,1.2,o*.6]],.035,$t,!1,30),n.tube([[-1.5,.1,o*.46],[-.6,.05,o*.46],[.6,.05,o*.46],[1.35,.1,o*.46],[1.78,.34,o*.46],[1.78,.62,o*.46],[1.56,.62,o*.46]],.045,$t,!1,44);for(const a of[-.9,0,.9])n.cyl(.03,.03,.4,Pe,a,.06,o*.46,8);for(const a of[-.75,0,.7])n.flake(a,.7,o*.6,.15,16771504)}n.box(.6,.12,.98,fn,.1,1,0).box(.6,.1,.94,On,.1,1.09,0),n.ball(.6,[8014376,11696712],-.72,1.32,0,{s:[.92,.9,.82]},18).ring(.24,.05,$t,-.72,1.82,0,{rx:Math.PI/2}).cyl(.3,.2,.14,11696712,-.72,1.83,0,16),n.gift(-.62,.1,.32,.3,4161494,16769162,.4,1.84).gift(-.92,-.12,.28,.26,On,16777215,-.3,1.82).cane(-.46,1.84,-.14,.52,1).star(-.8,2.2,.05,.14,[Pe,16769162]),n.gift(.98,0,.44,.34,$t,Gt,.2,.98).gift(.1,.18,.34,.28,15891110,16777215,-.3,1.14).gift(.16,-.24,.3,.36,Gt,$t,.5,1.14),n.at(t,Jt,e).gift(-2.05,.55,.46,.4,10118108,16769162,.4).gift(-1.95,-.3,.36,.5,Ot,Gt,-.2);for(let o=0;o<9;o++){const a=o/8;for(const c of[-1,1])i.glows.add(t-1.1+a*2.3,Jt+.92+Math.abs(a-.45)*.3,e+c*.66,We[o%We.length],.18)}Xe(i,Le(t-.1,e,3.6,1.5),Jt+1.9),i.things.push({id:"sleigh",object:pi(i,3.5,2.2,1.5,t,Jt,e),box:Le(t-.1,e,3.6,1.5),floor:Jt,bubble:[t,Jt+2.2,e],touch:()=>(ae.play("sleigh"),i.burst(t-.7,Jt+2.1,e,30),{text:"🛷 シャンシャンシャン！ プレゼント はいたつの じゅんび OK！",seconds:3})})}function O1(i){for(const[t,e,n]of[[-11.9,13.9,0],[11.9,13.9,0],[-11.9,-13.9,Jt],[11.9,-13.9,Jt]]){const s=(n?i.stage:i.hall).at(t,n,e);s.cyl(.4,.3,.44,[en,Gt],0,0,0,18).cyl(.42,.42,.07,$t,0,.4,0,18).fir(0,.2,0,2.7,.42).star(0,2.98,0,.17,[Pe,16769162]);for(let r=0;r<26;r++){const o=(r+.5)/26,a=r*2.4,c=.12+(1-o)*.68;i.glows.add(t+Math.cos(a)*c,n+.75+o*1.9,e+Math.sin(a)*c,We[r%We.length],.18)}for(let r=0;r<6;r++){const o=r*1.05+.4;s.at(t,n,e).ball(.09,[Gt,$t,4163292][r%3],Math.cos(o)*(.74-r*.07),.72+r*.26,Math.sin(o)*(.74-r*.07))}Xe(i,Le(t,e,1.1,1.1),n+2.9)}}const Eh=.82,z1=1.5;class B1{constructor(t,e,n,s,r){it(this,"items");this.hunt=n,this.tree=s,this.confetti=r,this.items=hn.map((o,a)=>{const c=new xs(new Ii({map:Bc(),color:16769946,transparent:!0,opacity:.75,depthWrite:!1,blending:er}));c.position.set(o.x,o.y,o.z),c.scale.setScalar(1.9);const l=new xs(new Ii({map:ku(e.ornaments,a,hn.length),transparent:!0,alphaTest:.1}));l.position.copy(c.position),l.scale.setScalar(Eh),t.add(c,l);const h=n.got.has(o.id);return c.visible=l.visible=!h,h&&s.hang(a),{sprite:l,halo:c,fly:-1,from:c.position.clone()}})}targets(){return hn.flatMap((t,e)=>this.hunt.got.has(t.id)?[]:[{id:t.id,object:this.items[e].sprite}])}collect(t,e){const n=hn.findIndex(r=>r.id===t),s=this.items[n];s.fly=0,s.from.copy(s.sprite.position),s.done=e,s.halo.visible=!1,this.confetti.burst(s.from.x,s.from.y,s.from.z,26)}update(t,e){this.items.forEach((n,s)=>{var l;const r=hn[s];if(n.fly<0){if(!n.sprite.visible||qe)return;const h=r.y+Math.sin(t*1.8+s)*.1;n.sprite.position.y=n.halo.position.y=h,n.sprite.material.rotation=Math.sin(t*1.5+s*2)*.16,n.halo.scale.setScalar(1.9+Math.sin(t*3+s)*.25),Math.random()<e*2.2&&this.confetti.sparkle(r.x,h,r.z);return}n.fly+=e/(qe?.4:z1);const o=Math.min(1,n.fly),a=Ae.smoothstep(o,0,1),c=this.tree.hook(s);n.sprite.position.lerpVectors(n.from,c,a),n.sprite.position.y+=Math.sin(a*Math.PI)*2.2,n.sprite.material.rotation=a*Math.PI*4,n.sprite.scale.setScalar(Eh*(1+Math.sin(a*Math.PI)*.5)),Math.random()<e*45&&this.confetti.sparkle(n.sprite.position.x,n.sprite.position.y,n.sprite.position.z),!(o<1)&&(n.fly=-1,n.sprite.visible=!1,this.tree.hang(s),this.confetti.burst(c.x,c.y,c.z,30),(l=n.done)==null||l.call(n))})}}const Vs=10.4,os=[11.5,6,.5,-5],Ws=ie.halfW-.16,ke=ie.zFront-.12;function k1(i,t){const e=[],n=(a,c,l,h,u,f=.24)=>{const _=g=>[a[0]+(c[0]-a[0])*g,a[1]+(c[1]-a[1])*g-l*4*g*(1-g)+.05,a[2]+(c[2]-a[2])*g];for(let g=0;g<14;g++)e.push(..._(g/14),..._((g+1)/14));i.glows.string(a,c,l,h,u,f)};os.forEach((a,c)=>{for(const l of[-1,1])n([0,8.1,Be.z],[l*(Vs-.25),7.7,a],.75,Math.round(Math.hypot(Vs,a-Be.z)*2.1),c*2+(l>0?3:0))});const s=i.hall;for(const a of[-1,1])for(let c=0;c<os.length-1;c++){const l=[a*(Vs-.3),5.7,os[c]],h=[a*(Vs-.3),5.7,os[c+1]];s.at(0,0,0).firRope(l,h,.62,.15,20+c*2+a,20),i.glows.string(l,h,.72,15,c,.2),s.at(l[0]-a*.1,5.7,l[2],-a*Math.PI/2).bow(0,0,0,.42)}const r=[11.2,8.8,6.4,4,1.6,-.8,-3.2,-5.6];for(const a of[-1,1]){r.forEach((h,u)=>{if(s.at(a*(Ws-.06),1.6,h,-a*Math.PI/2).bow(0,0,0,.3,u%2?$t:Gt,u%2?Pe:en),u===r.length-1)return;const f=[a*Ws,1.62,h],d=[a*Ws,1.62,r[u+1]];s.at(0,0,0).firRope(f,d,.24,.15,40+u*2+a,30),i.glows.string(f,d,.26,6,u*3,.15)});const c=[a*2.3,1.62,ke],l=[a*5.6,1.62,ke];s.at(0,0,0).firRope(c,l,.24,.15,71+a,30).firRope(l,[a*9,1.62,ke],.24,.15,75+a,30),i.glows.string(c,l,.26,8,1,.15).string(l,[a*9,1.62,ke],.26,8,4,.15),s.at(l[0],1.6,ke-.06,Math.PI).bow(0,0,0,.3),n([a*1.9,7.4,ke-.1],[a*10.4,7.7,ke-.1],.8,18,2)}{s.at(0,0,0).firRope([-1.82,.1,ke],[-1.82,4.55,ke],0,.15,81,22).firRope([1.82,.1,ke],[1.82,4.55,ke],0,.15,82,22).firRope([-1.82,4.55,ke],[1.82,4.55,ke],-.24,.17,83,26);for(let u=0;u<9;u++)for(const f of[-1,1])i.glows.add(f*1.82,.4+u*.5,ke-.16,We[(u+(f>0?2:0))%6],.2);for(let u=0;u<9;u++)i.glows.add(-1.82+(u+.5)*(1.82/4.5),4.55+.22-Math.abs(u-4)*.04,ke-.18,We[u%6],.2);s.at(0,4.55+.42,ke-.12,Math.PI).bow(0,0,0,.62).holly(-.8,-.1,0,.36).holly(.8,-.1,0,.36);const l=i.hall.at(0,4.55-.06,ke-.2),h=Ui(7);for(let u=0;u<26;u++){const f=h()*6.28,d=-h()*.42,_=.06+h()*.18;l.leaf(.14,u%2?8174178:5939280,Math.cos(f)*_,d,Math.sin(f)*_,{rx:h()*3,ry:f,rz:h()*3,s:[1,.34,.16]}),u%3===0&&l.bead(.038,Ot,Math.cos(f)*(_+.05),d-.05,Math.sin(f)*(_+.05))}}for(const a of[-1,1])for(const c of[8.8,3.2,-2.3]){for(let l=0;l<20;l++){const h=l/19,u=Math.PI*(1-h),f=Math.cos(u)*.86,d=h<.24?-1.5+h/.24*2.2:h>.76?-1.5+(1-h)/.24*2.2:.7+Math.sin((h-.24)/.52*Math.PI)*.92,_=h<.24?-.86:h>.76?.86:f*1;i.glows.add(a*(Ws+.04),6.4+d,c+_,We[l%6],.17)}s.at(a*Ws,4.86,c,-a*Math.PI/2).holly(-.42,0,0,.32).holly(.42,0,0,.32).bow(0,0,.02,.34)}for(let a=0;a<44;a++){const c=-12.6+a*25.2/43;Math.abs(c)<1.75||(i.glows.add(c,ie.stage-.06,ie.stageZ+.04,We[a%6],.19),i.glows.add(c+.29,.06,ie.stepsZ+.05,We[(a+3)%6],.16))}{const a=an;for(const c of[-1,1]){const l=i.hall.at(c*a.x,0,0);for(const h of[-2.55,2.55])for(const u of[-1,1]){const f=(d,_,g)=>l.add(new be(d,a.height),_,u*(a.thick/2+g),a.height/2,h,{ry:u*Math.PI/2});f(.34,Gt,.015),f(.06,$t,.019)}l.at(0,0,0).firRope([c*a.x,a.height+.18,a.z0],[c*a.x,a.height+.18,a.z1],0,.17,91+c,24);for(let h=0;h<14;h++)i.glows.add(c*a.x-c*.12,a.height+.24,a.z0+.25+h*.485,We[h%6],.2);for(const h of[-2.55,2.55])l.at(c*a.x,a.height+.3,h,-c*Math.PI/2).bow(0,0,0,.62);for(const h of[-1.2,0,1.2])l.at(c*a.x,a.height+.14,h).cyl(.12,.15,.07,$t,0,0,0,12).candle(0,.06,0,.065,.34,h?Gt:Ot),i.glows.add(c*a.x,a.height+.64,h,16757575,.44)}}t.forEach((a,c)=>G1(i,a,c));{const a=[];for(const c of[-1,1])for(const[l,h]of[...os.map(u=>[u,3.2]),[-11.5,ie.stage+3.2]])a.push(new be(1.15,1.15).rotateY(-c*Math.PI/2).translate(c*(Vs-.36),h,l));i.scene.add(new te(Gu(a),ao(i.tex.wreath,{transparent:!0,alphaTest:.3,side:ln})))}for(const a of[-1,1]){for(const c of os)wh(i.hall,a*9.8,0,c,1),Xe(i,Le(a*9.8,c,.5,.5),.9,!0);for(const c of[-9.05])wh(i.stage,a*2.25,ie.stage,c,1.1),Xe(i,Le(a*2.25,c,.5,.5),ie.stage+1,!0)}{const a=i.hall,c=[],l=Ui(24);[[-3.4,12.4],[3.4,12.4],[-6.4,11.4],[6.4,11.4],[-1.9,10.2],[1.9,10.2],[-8.6,8.8],[8.6,8.8],[-4.4,9],[4.4,9],[-8.4,4.6],[8.4,4.6],[-8.6,1.4],[8.6,1.4],[-3.6,-1.6],[3.6,-1.6],[-7.6,-2.4],[7.6,-2.4],[-1.6,-3.4],[1.6,-3.4],[-5,-5.2],[5,-5.2],[-3.2,-8.8],[3.2,-8.8],[-8.6,-7.6],[8.6,-7.6],[-9.2,-11],[9.2,-11],[-4.4,-11.6],[4.4,-11.6]].forEach(([u,f],d)=>{const _=6.7+l()*.75,g=d%5;if(e.push(u,_+.2,f,u,ie.ceil,f),g<2){const m=.27+l()*.12;c.push({p:[u,_,f],c:[Gt,$t,4163292,3518570,15891110,14674431][d%6],s:m}),a.at(u,_+m*.94,f).cyl(.06,.075,.12,Pe,0,0,0,10).at(u,_+m+.12,f).bow(0,0,0,.2)}else if(g===2)a.at(u,_,f).star(0,0,0,.36,[Pe,16769162],.12,{ry:l()*.8-.4});else if(g===3)a.at(u,_,f).flake(0,0,0,.44,d%2?16777215:13625087,l()*.8-.4);else{a.at(u,_,f);for(const m of[-1,1])a.cyl(.07,.24,.36,[Pe,16767344],m*.17,-.24,0,14,{rz:m*.32}).ball(.07,Pe,m*.25,-.28,0);a.bow(0,.14,.06,.36)}}),Nu(i.scene,new Oi(1,20,14),Uu,c)}for(const a of[-1,1]){i.hall.at(0,0,0).snowman(a*2.75,0,13.7,1.75,a<0?Gt:3119703),Xe(i,Le(a*2.75,13.7,1,1),1.8);for(const c of[11.6,9.4,-2.4,-4.4])i.hall.at(a*1.95,0,c,a<0?0:Math.PI).cyl(.13,.17,.12,An,0,0,0,12).cane(0,.06,0,1.05,1,.05).bow(0,.55,.06,.2,3119703,1796670),Xe(i,Le(a*1.95,c,.2,.2),1,!0);n([a*1.95,.95,11.6],[a*1.95,.95,9.4],.3,9,a>0?3:0,.16),n([a*1.95,.95,-2.4],[a*1.95,.95,-4.4],.3,9,a>0?3:0,.16)}const o=new ye;o.setAttribute("position",new se(e,3)),i.scene.add(new d_(o,new au({color:2052408})))}function wh(i,t,e,n,s){i.at(t,e,n,0,s).cyl(.2,.15,.3,[Pe,$t],0,0,0,14).cyl(.18,.18,.02,fn,0,.29,0,12);const r=Ui(Math.round(t*31+n*17)+900),o=(a,c,l,h,u,f)=>i.leaf(h*1.1,f,Math.cos(a)*c,l,Math.sin(a)*c,{ry:-a,rz:u,s:[1,.2,.55]});for(let a=0;a<7;a++)o(a/7*6.28,.22,.42,.17,-.25,a%2?2787920:1862462);for(let a=0;a<4;a++){const c=a/3*6.28+.5,l=a===3?0:.17,h=a===3?.68:.54+r()*.05;for(let u=0;u<6;u++){const f=u/6*6.28+a;i.leaf(.13,u%2?14692412:12853294,Math.cos(c)*l+Math.cos(f)*.09,h,Math.sin(c)*l+Math.sin(f)*.09,{ry:-f,rz:.2,s:[1,.22,.55]})}i.bead(.04,16767326,Math.cos(c)*l,h+.035,Math.sin(c)*l)}}function G1(i,t,e){const n=Math.atan2(t.normal.x,t.normal.z),s=.1,r=t.pos.x+t.normal.x*s,o=t.pos.z+t.normal.z*s,a=(o<ie.stageZ?i.stage:i.hall).at(r,t.pos.y,o,n);switch(e%4){case 0:{const l=Ui(e+300);for(let h=0;h<120;h++){const u=h/120*Math.PI*2,f=.78+(l()-.5)*.26;a.add(new li(.06,.36,4,1,!0),[1862462,2787920,4040808][h%3],Math.cos(u)*f,Math.sin(u)*f,(l()-.3)*.16,{rx:l()-.5,rz:u+(l()-.5)*1.6})}for(let h=0;h<9;h++){const u=h/9*Math.PI*2+.2;a.ball(.1,[Gt,$t,16777215][h%3],Math.cos(u)*.78,Math.sin(u)*.78,.16,{},10)}a.bow(0,-.78-.02,.2,.6);break}case 1:a.cane(-.62,-.92,.05,1.8,1,.075,.42).cane(.62,-.92,.16,1.8,-1,.075,-.42).bow(0,-.12,.27,.72,3119703,1796670).holly(0,.32,.24,.34);break;case 2:a.flake(0,.05,.05,.92,16777215).ball(.12,13625087,0,.05,.1).flake(-1,-.55,.05,.36,13625087).flake(1,.55,.05,.4,13625087);break;default:for(const c of[-1,1])a.cyl(.12,.44,.7,[Pe,16767344],c*.36,-.52,.12,20,{rz:c*.36}).ball(.12,Pe,c*.52,-.6,.14).ring(.42,.04,16771496,c*.34,-.48,.12,{rx:Math.PI/2,ry:c*.36});a.bow(0,.36,.22,.86).holly(-.44,.52,.16,.36).holly(.44,.52,.16,.36);break}for(let c=0;c<6;c++)i.glows.add(r+Math.cos(n)*(c-2.5)*.36,t.pos.y+1.05-Math.abs(c-2.5)*.03,o-Math.sin(n)*(c-2.5)*.36,We[(c+e)%6],.17)}const Hu="せなくま美術館の",lo="メリークリスマス！",H1=Hu+lo,Th='"M PLUS Rounded 1c", sans-serif';function V1(i){const t=document.createElement("canvas");t.width=2048,t.height=440;const e=new di(t);e.colorSpace=Te,e.anisotropy=i.tex.wreath.anisotropy;const n=()=>{W1(t),e.needsUpdate=!0};n();const s=new te(new be(10.4,10.4*440/2048),new Nn({map:e,transparent:!0,alphaTest:.3}));s.position.set(0,6.95,ie.zBack+.68),i.scene.add(s);for(const r of[-1,1])i.glows.string([r*5,8.1,ie.zBack+.75],[0,8.1,ie.zBack+.75],.12,14,r>0?0:3,.22);return n}function W1(i){const t=i.getContext("2d"),e=i.width,n=i.height;t.clearRect(0,0,e,n),t.fillStyle="#a01c2a";for(const h of[-1,1]){const u=h<0?0:e;t.beginPath(),t.moveTo(u+h*-190,120),t.lineTo(u,120),t.lineTo(u+h*-70,265),t.lineTo(u,410),t.lineTo(u+h*-190,410),t.closePath(),t.fill()}const s=(h,u,f,d,_)=>{t.beginPath(),t.roundRect(h,u,f,d,_)};t.fillStyle="#d9303c",s(110,46,e-220,336,44),t.fill(),t.fillStyle="#1b6a3e",s(130,66,e-260,296,32),t.fill(),t.strokeStyle="#ffd98a",t.lineWidth=7,s(146,82,e-292,264,22),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.moveTo(104,74),t.quadraticCurveTo(104,22,156,24),t.lineTo(e-156,24),t.quadraticCurveTo(e-104,22,e-104,74);let r=e-104;for(let h=0;r>104;h++){const u=74+h*37%60,f=Math.max(104,r-u);t.quadraticCurveTo((r+f)/2,98+h*53%34,f,70),r=f}t.closePath(),t.fill(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font=`800 58px ${Th}`,t.fillStyle="#ffe9a8",t.fillText(`★  ${Hu}  ★`,e/2,142);let o=156;for(;o>60&&(t.font=`800 ${o}px ${Th}`,!(t.measureText(lo).width<=e-420));o-=4);const a=["#e0303c","#e79a12","#2f8fd8","#2f9a57","#e0559a","#8a56cc"];let c=e/2-t.measureText(lo).width/2;t.textAlign="left";let l=0;for(const h of lo){const u=t.measureText(h).width;t.strokeStyle="#ffffff",t.lineWidth=o*.2,t.strokeText(h,c,252),t.fillStyle=a[l++%a.length],t.fillText(h,c,252),c+=u}}const Ah="🎄 メリークリスマス！ 🎄",X1=H1;function q1(i,t,e){let n=0,s=1;for(const[r,o,a,c]of[[t.x,e.x,i.minX-ci,i.maxX+ci],[t.y,e.y,-1,i.maxY+ci+1],[t.z,e.z,i.minZ-ci,i.maxZ+ci]]){const l=o-r;if(Math.abs(l)<1e-6){if(r<a||r>c)return!1;continue}const h=(a-r)/l,u=(c-r)/l;n=Math.max(n,Math.min(h,u)),s=Math.min(s,Math.max(h,u))}return n<=s}function Y1(i,t,e,n,s){const r=new gc(i),o={scene:i,camera:t,tex:e,hall:new Cn(6.5),stage:new Cn(6.5),glows:new Fu,blockers:[],things:[],tick:[],burst:(g,m,p,y)=>r.burst(g,m,p,y)},a=E1(o,n.got.size+n.rest().length);L1(o),I1(o),U1(o),F1(o),O1(o),d1(o);const c=m1(o);_1(o),v1(o),y1(o),b1(o),k1(o,s);const l=V1(o);o.hall.build(i),o.stage.build(i),o.glows.build(i);const h=o.glows.uniforms.uScale,u=A1(i,h),f=C1(i,e,r),d=new B1(i,e,n,a,r),_=new R;return{blockers:o.blockers,avoid:o.blockers.map(g=>({x:[g.minX-.8,g.maxX+.8],z:[g.minZ-.8,g.maxZ+.8]})),things:o.things,tree:a,treasures:d,update:(g,m)=>{o.glows.update(g,h.value);for(const p of o.tick)p(g,m);u(g),f.update(g,m),d.update(g,m),r.update(m)},seeThrough:g=>{const m=!!g&&o.blockers.some(p=>q1(p,t.position,g));dh(m),g&&m?hr.value.copy(g).applyMatrix4(t.matrixWorldInverse):hr.value.set(0,0,1)},opened:g=>Du(_.copy(g).applyMatrix4(t.matrixWorldInverse)),warmUp:g=>{for(const m of[!0,!1])dh(m),g.compile(i,t)},resize:g=>{h.value=g/2/Math.tan(Ae.degToRad(t.fov/2))},redrawBanner:l,cakeDancing:c.dancing,burst:o.burst,launchSanta:f.launch,santaFlying:f.flying}}const Ch={floor:"tex_floor.jpg",rug:"xmas/tex_rug.png",wallLower:"xmas/tex_wall_lower.jpg",wallUpper:"xmas/tex_wall_upper.jpg",ceiling:"xmas/tex_ceiling.jpg",skylight:"xmas/tex_skylight.jpg",door:"xmas/tex_door.png",doorSide:"xmas/tex_door_side.png",window:"xmas/tex_window.png",carpet:"xmas/tex_carpet.jpg",emblem:"xmas/glass_emblem.png",charSenakuma:"xmas/char_senakuma.png",charPotato:"xmas/char_potato.png",charCurator:"xmas/char_curator.png",charRabbit:"xmas/char_rabbit.png",charChick:"xmas/char_chick.png",charSanta:"xmas/char_santa.png",charReindeer:"xmas/char_reindeer.png",charSnowman:"xmas/char_snowman.png",brick:"xmas/tex_brick.jpg",wreath:"xmas/wreath.png",stockings:"xmas/stockings.png",ornaments:"xmas/ornaments.png",sleigh1:"xmas/sleigh1.png",sleigh2:"xmas/sleigh2.png"},$1=["floor","wallLower","wallUpper","ceiling","carpet","brick"],Z1=["charSenakuma","charPotato","charCurator","charRabbit","charChick","charSanta","charReindeer","charSnowman"];function Vu(i,t){return new Promise((e,n)=>{i.load(t,s=>{s.colorSpace=Te,e(s)},void 0,n)})}async function j1(i,t){const e=new xu(i),n={};return await Promise.all(Object.keys(Ch).map(async s=>{const r=await Vu(e,`assets/${Ch[s]}`);r.anisotropy=t,$1.includes(s)&&(r.wrapS=r.wrapT=nr),Z1.includes(s)&&(r.magFilter=Ze,r.minFilter=Ze,r.generateMipmaps=!1),n[s]=r})),n}const Pn=i=>document.getElementById(i);class K1{constructor(t,e,n=s=>s){it(this,"state","closed");it(this,"root",Pn("viewer"));it(this,"zoomed",Pn("zoomed"));it(this,"img",Pn("zimg"));it(this,"band",Pn("band"));it(this,"course",Pn("course"));it(this,"ttl",Pn("ttl"));it(this,"face",Pn("face"));it(this,"vhint",Pn("vhint"));it(this,"current");it(this,"lastTap",0);it(this,"lastKeyAt",-1e9);this.camera=t,this.getTime=e,this.resolveAsset=n,Pn("backdrop").addEventListener("pointerup",()=>this.tap()),this.zoomed.addEventListener("pointerup",()=>this.tap()),Pn("close").addEventListener("pointerup",s=>{s.stopPropagation(),this.close()}),window.addEventListener("keydown",s=>{this.state!=="closed"&&(s.code!=="Escape"&&s.code!=="Space"&&s.code!=="Enter"||(this.lastKeyAt=performance.now(),s.code==="Escape"?this.close():this.tap()))})}get isOpen(){return this.state!=="closed"}get blocksInput(){return this.isOpen||performance.now()-this.lastKeyAt<250}open(t,e){if(this.state!=="closed")return;this.state="zooming",this.current=t;const n=this.getTime();t.burst((e==null?void 0:e.x)??.5,(e==null?void 0:e.y)??.5,.06,n),ae.play("warp");const s=window.innerWidth,r=window.innerHeight,o=t.slot.pos.clone().project(this.camera),a=new R().crossVectors(t.slot.normal,new R(0,1,0)).normalize(),c=t.slot.pos.clone().addScaledVector(a,t.width/2).project(this.camera),l=(o.x+1)/2*s,h=(1-o.y)/2*r,u=Math.max(20,Math.abs(c.x-o.x)*s),f=t.texture.image,d=Math.min(s*.86,1e3),_=r<480?76:112,g=Math.min(r*.62,r-_-8-36),m=Math.min(d/f.width,g/f.height),p=Math.round(f.width*m),y=Math.round(f.height*m),x=!t.revealed&&!!t.card;this.img.src=x?t.card.toDataURL():this.pictureSrc(t),this.img.alt=t.painting.title??"",this.img.classList.remove("flip"),this.img.width=p,this.img.height=y,this.img.style.width=`${p}px`,this.img.style.height=`${y}px`,this.root.hidden=!1,this.root.classList.remove("open"),this.band.classList.remove("on"),this.face.classList.remove("on"),this.zoomed.classList.remove("shake"),this.zoomed.style.transition="none";const v=u/p;this.zoomed.style.transform=`translate(calc(-50% + ${l-s/2}px), calc(-50% + ${h-r/2-8}px)) scale(${v})`,this.vhint.textContent="",requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.zoomed.style.transition="",this.root.classList.add("open");const C=Math.min(-16,r/2-_-y/2-18);this.zoomed.style.transform=`translate(-50%, calc(-50% + ${C}px)) scale(1)`,window.setTimeout(()=>{this.state!=="zooming"||this.current!==t||(x?(this.state="title",this.vhint.textContent="タップすると えが みられるよ"):this.showPicture())},720)})})}pictureSrc(t){const e=t.texture.image;return e instanceof HTMLImageElement?e.src:e.toDataURL()}tap(){var e;const t=performance.now();if(!(t-this.lastTap<250))switch(this.lastTap=t,this.state){case"title":this.reveal();break;case"shown":(e=this.current)!=null&&e.hasImage?this.laugh():this.close();break;case"laughed":this.close();break}}reveal(){const t=this.current;t&&(this.state="revealing",ae.play("chime"),this.vhint.textContent="",this.img.classList.add("flip"),window.setTimeout(()=>{this.state!=="revealing"||this.current!==t||(t.reveal(),t.burst(.5,.5,.05,this.getTime()),this.img.src=this.pictureSrc(t),this.img.classList.remove("flip"),this.showPicture())},240))}showPicture(){if(!this.current)return;this.state="shown";const t=this.current.painting,e=t.title??(this.current.hasImage?"（むだい）":"じゅんびちゅう");this.course.textContent=`さくひん No.${t.no}`,this.ttl.innerHTML=`<span class="star">🍟</span>${J1(e)}<span class="star">🍟</span>`,this.band.classList.add("on"),this.current.hasImage?this.vhint.textContent="もういちど タップすると…？":this.vhint.textContent="タップして とじる"}laugh(){if(!this.current)return;this.state="laughed";const t=this.current.painting;t.laugh?ae.clip(this.resolveAsset(`assets/paintings/${t.laugh}`)):ae.play("pop"),this.face.classList.add("on"),this.zoomed.classList.add("shake"),this.current.burst(.5,.5,.05,this.getTime());const e=window.innerHeight;for(let n=0;n<7;n++){const s=document.createElement("div");s.className="lol",s.textContent=n%2?"ｗｗｗ":"あはは",s.style.left=`${10+Math.random()*70}vw`,s.style.top=`${e*.55+Math.random()*e*.2}px`,s.style.fontSize=`${22+Math.random()*18}px`,s.style.setProperty("--rot",`${(Math.random()-.5)*30}deg`),s.style.animationDelay=`${n*.14}s`,this.root.appendChild(s),window.setTimeout(()=>s.remove(),1900+n*140)}this.vhint.textContent=t.laugh?"タップして とじる":"（わらいごえは まだ じゅんびちゅう）タップして とじる"}close(){if(this.state==="closed")return;this.state="closed",ae.stopClip(),ae.play("back"),this.root.classList.remove("open"),this.band.classList.remove("on"),this.face.classList.remove("on"),this.img.classList.remove("flip"),this.zoomed.style.transform="translate(-50%, -50%) scale(0.2)";const t=this.current;window.setTimeout(()=>{this.state==="closed"&&this.current===t&&(this.root.hidden=!0,this.current=void 0)},450)}}function J1(i){return i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}const Rh=["#ff5a50","#ffc84a","#5fe08a","#6fb4ff","#ff8cc4"];function Q1(i,t){const e=(o,a="")=>{const c=document.createElement("div");return c.className=o,c.setAttribute("aria-hidden","true"),c.innerHTML=a,i.prepend(c),c};e("snow far"),e("snow near");const n=[],s=[];for(let o=0;o<4;o++){const a=o*250;n.push(`M${a} 4 Q${a+125} 62 ${a+250} 4`);for(let c=0;c<7;c++){const l=(c+.5)/7,h=o*7+c;s.push(`<circle class="b${h%2}" cx="${(a+l*250).toFixed(1)}" cy="${(4+116*l*(1-l)+9).toFixed(1)}" r="8" fill="${Rh[h%Rh.length]}"/>`)}}e("lights",`<svg viewBox="0 0 1000 60" preserveAspectRatio="xMidYMin slice"><path d="${n.join("")}" fill="none" stroke="#1d5b38" stroke-width="4"/>${s.join("")}</svg>`);const r=vx("gallery");e("baubles",r.map((o,a)=>`<i class="${t.has(o)?"got":""}" style="--i:${a}"><b style="background-position-x:${(a/(r.length-1)*100).toFixed(2)}%"></b></i>`).join(""))}const we=i=>document.getElementById(i);async function tv(){const i=Promise.race([Promise.all([document.fonts.load('800 32px "M PLUS Rounded 1c"'),document.fonts.load('700 32px "M PLUS Rounded 1c"')]),new Promise(et=>setTimeout(et,2500))]),t=Ru();Q1(we("title"),t);const e=we("gl"),n=new o_({canvas:e,antialias:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setSize(window.innerWidth,window.innerHeight),n.outputColorSpace=Te;const s=new a_;s.background=new Yt(1915696);const r=new cn(58,window.innerWidth/window.innerHeight,.1,120);s.add(new q_(16772306,10914428,1.6));const o=new Z_(16773340,.7);o.position.set(6,14,18),s.add(o),s.add(new j_(16771542,.4));const a=we("enter"),c=new _u,l=window.__ASSET_MAP,h=et=>(l==null?void 0:l[et])??et;l&&c.setURLModifier(h),c.onProgress=(et,xt,Ft)=>{a.textContent=`よみこみちゅう… ${Math.round(xt/Math.max(1,Ft)*100)}%`};const u=n.capabilities.getMaxAnisotropy(),[f,d]=await Promise.all([j1(c,u),fetch(h("assets/paintings/manifest.json")).then(et=>et.ok?et.json():void 0).catch(()=>{})]),_=Fx(d),g=_.map(et=>et.title??"").join("")+"さくひんNo.0123456789？どんなえかな（むだい）"+X1+"★",m=document.fonts.load('800 32px "M PLUS Rounded 1c"',g).catch(()=>[]),p=_x(s,f),y=new Tx(t),x=Y1(s,r,f,y,p.slots.slice(_.length));p.blockers.push(...x.blockers),x.resize(n.domElement.height);const v=new xu(c),C=await Promise.all(_.map(async(et,xt)=>{if(!et.image||xt>=p.slots.length)return null;try{const Ft=await Vu(v,`assets/paintings/${et.image}`);return Ft.anisotropy=u,Ft}catch{return console.warn(`絵が読めませんでした: ${et.image}`),null}}));await Promise.race([Promise.all([i,m]),new Promise(et=>setTimeout(et,3e3))]),x.redrawBanner();const w=[];_.forEach((et,xt)=>{const Ft=p.slots[xt];if(!Ft){xt===p.slots.length&&console.warn(`額を掛ける場所は ${p.slots.length} か所までです。No.${et.no} 以降は表示されません`);return}const ne=C[xt],Dt=new Jx(Ft,et,ne??n1(et.no),!!ne);s.add(Dt.group),w.push(Dt)}),m.then(()=>{for(const et of w)et.redrawCard();x.redrawBanner()});const T=new c1(s,f.charSenakuma,p.blockers,p.heightAt),P=[...x.avoid,...[-1,1].map(et=>({x:[et*an.x-.9,et*an.x+.9],z:[an.z0-.7,an.z1+.7]}))],E=[{sheet:f.charPotato,hello:"メリークリスマス！ サンタポテトだよ！",spec:{name:"ポテトくん",cellHeight:1.75,speed:1.7,zones:[{x:[-3.6,8.5],z:[8.2,13.2]}],start:[2.9,12.6]}},{sheet:f.charCurator,hello:"メリークリスマス！ とくべつな よるに ようこそ",spec:{name:"くまの学芸員",cellHeight:2,speed:1.3,zones:[{x:[-10.5,10.5],z:[-13.4,-9.2]}],start:[3.6,-11.8]}},{sheet:f.charRabbit,hello:"メリークリスマス〜！ ゆきの えを かいてるの",spec:{name:"うさぎの絵かき",cellHeight:1.95,speed:2,zones:[{x:[-9.2,-1.8],z:[-5.2,7.5]}],start:[-3.4,-1.4]}},{sheet:f.charChick,hello:"ぴよ！ メリー ピヨスマス！",spec:{name:"ひよこ",cellHeight:1.4,speed:2.3,zones:[{x:[1.8,9.2],z:[-5.2,7.5]}],start:[3.8,-.6]}},{sheet:f.charSanta,hello:"ホッホッホ！ メリークリスマス！",spec:{name:"サンタさん",cellHeight:2.15,speed:1.4,zones:[{x:[-5,5],z:[-1.5,8.6]}],start:[3.5,7.4]}},{sheet:f.charReindeer,hello:"シャンシャン♪ こんやは いそがしいよ〜",spec:{name:"トナカイ",cellHeight:1.95,speed:1.9,zones:[{x:[3.4,9.3],z:[-3,8]}],start:[4.6,5.6]}},{sheet:f.charSnowman,hello:"メリークリスマス！ だんろは ちょっと にがて…",spec:{name:"ゆきだるま",cellHeight:1.9,speed:1.2,zones:[{x:[-9.3,-1.6],z:[7.4,13]}],start:[-3.3,10.6]}}],M=E.map(({spec:et,sheet:xt})=>new l1(s,xt,{...et,avoid:P},p.blockers,p.heightAt)),L=new Ux(we("joy"),we("joy-base"),we("joy-knob"),we("orbit"),we("btn-jump"),we("btn-look"),{isBlocked:()=>V.blocksInput,tapArea:e}),W=new K_;let z=0;const V=new K1(r,()=>z,h),X=we("toast");let D=0;const B=(et,xt=1400)=>{X.textContent=et,X.style.opacity="1",window.clearTimeout(D),D=window.setTimeout(()=>X.style.opacity="0",xt)},O=we("app"),K=M.map(()=>new ga(O)),Q=new ga(O),rt=x.things.map(()=>new ga(O)),dt=new Set;let It=-1;const Y=et=>{if(!dt.has(et))return`🎄 ${E[et].hello}`;const xt=y.hint(et);return xt?`💡 ${xt}`:"🌟 ツリーの ほしが ひかったね！ ありがとう！"},nt=(et,xt=-1,Ft=1)=>{M.forEach((ne,Dt)=>{Dt!==xt&&ne.cheer(T.pos)&&Dt%Ft===0&&K[Dt].say(et,z,2.2)})},yt=et=>{const xt=M[et];if(xt.cheering)return;const Ft=Y(et),ne=!dt.has(et);dt.add(et);const Dt=It<0&&dt.size===3;if(Dt&&(It=et),!Dt){xt.cheer(T.pos)&&(ae.play("cheer"),K[et].say(Ft,z,ne?2.8:4));return}const Re=()=>{x.burst(xt.pos.x,xt.pos.y+.6,xt.pos.z,150),ae.play("fanfare"),B(Ah,2600),nt("🎉 メリークリスマス！",et)};xt.cheer(T.pos,!0,Re)&&(ae.play("boing"),x.burst(xt.pos.x,xt.pos.y+.4,xt.pos.z,50),K[et].say("🎄 せなくまさん メリークリスマ〜ス！！",z,5,!0))},lt=et=>{const xt=x.things[et].touch(z);xt&&rt[et].say(xt.text,z,xt.seconds)},Ct=()=>{T.hop(),Q.say("メリークリスマス！",z,1.8)},zt=et=>et.kind==="npc"?yt(et.i):lt(et.i),Bt=2.2,Qt=1.2,tt=()=>{let et=null,xt=Bt;return M.forEach((Ft,ne)=>{const Dt=Math.hypot(Ft.pos.x-T.pos.x,Ft.pos.z-T.pos.z);Dt<xt&&Math.abs(Ft.pos.y-T.pos.y)<1.2&&(xt=Dt,et={kind:"npc",i:ne})}),et||(xt=Qt,x.things.forEach((Ft,ne)=>{const Dt=h1(Ft.box,T.pos.x,T.pos.z);Dt<xt&&T.pos.y>Ft.floor-.3&&(xt=Dt,et={kind:"thing",i:ne})}),et)},at=we("hunt"),I=()=>{at.textContent=`🎄 ${y.got.size} / ${hn.length}`};I();const Tt=new hx(r);let st=-1;const bt=et=>{var Dt;if(!y.take(et))return;const{isNew:xt,gotStar:Ft}=Sx(et);ae.play("ornament"),T.hop();const ne=((Dt=xx(et))==null?void 0:Dt.name)??"";B(`${xt?"✨ あたらしい オーナメント！":"✨ オーナメントを みつけた！"} 「${ne}」`,2400),x.treasures.collect(et,()=>{I(),at.classList.remove("pop"),at.offsetWidth,at.classList.add("pop"),y.done&&(st=z+.5),Ft&&window.setTimeout(()=>B("25しゅるい ぜんぶ そろった！ ポータルの ツリーに 星が ともったよ",5200),9500)})},ut=()=>{st=-1,Tt.play([{t:.9,pos:[3.6,2.6,12.6],look:[0,4.6,Be.z]},{t:6.4,pos:[-3.4,3.4,12.2],look:[0,5.6,Be.z]}]),window.setTimeout(()=>{x.tree.lightStar(),ae.playFinale(),B("🌟 ツリーの ほしが ひかったよ！ メリークリスマス！ 🌟",5e3),x.launchSanta();for(let et=0;et<6;et++)window.setTimeout(()=>{const xt=et/6*Math.PI*2;x.burst(Be.x+Math.cos(xt)*2.2,et%2?6.4:4.2,Be.z+Math.sin(xt)*2.2,60)},et*420);nt("🎉 メリークリスマス！",-1,3),T.hop()},1e3)},kt=we("btn-look"),Et=we("hint"),A=we("sign"),S=we("btn-mute");S.textContent=ae.muted?"🔇":"🔊",S.addEventListener("pointerup",()=>{S.textContent=ae.toggleMute()?"🔇":"🔊",ae.play("click")}),we("btn-full").addEventListener("pointerup",()=>{var et,xt;ae.play("click"),document.fullscreenElement?document.exitFullscreen():(xt=(et=document.documentElement).requestFullscreen)==null||xt.call(et)}),we("btn-home").addEventListener("pointerup",()=>{ae.play("click"),window.location.href="../"});let G=0;const $=new R,Z=new R,j=new R,At=6.2,pt=3,St=At*.25,Kt=[-1,1].map(et=>({minX:et*an.x-an.thick/2,maxX:et*an.x+an.thick/2,minZ:an.z0,maxZ:an.z1})),ct=(et,xt,Ft,ne=!1)=>{xt&&Ft>1.5&&(G=Ix(G,xt.x,xt.z,et)),Z.set(T.pos.x,T.pos.y+1.4,T.pos.z);const Dt=new R(Math.sin(G)*At,pt-1.4,Math.cos(G)*At),Re=.45;let ce=1;const Fe=(H,N,ht,Mt)=>{H>1e-6?ce=Math.min(ce,(Mt-Re-N)/H):H<-1e-6&&(ce=Math.min(ce,(ht+Re-N)/H))};Fe(Dt.x,Z.x,-13,ie.halfW),Fe(Dt.z,Z.z,ie.zBack,ie.zFront),Fe(Dt.y,Z.y,0,ie.ceil);const b=fh(Z.x,Z.z,Dt.x,Dt.z,Kt,.35);ce=Ae.clamp(Math.min(ce,b),St/At,1);const U=Z.clone().addScaledVector(Dt,ce);if(b<ce&&(U.x=Z.x+Dt.x*b,U.z=Z.z+Dt.z*b),ce<.6&&(U.y=Math.min(U.y+(.6-ce)*4.5,ie.ceil-.5)),U.x=Ae.clamp(U.x,-13+.35,ie.halfW-.35),U.z=Ae.clamp(U.z,ie.zBack+.35,ie.zFront-.35),U.y=Ae.clamp(U.y,.6,ie.ceil-.35),ne)$.copy(U);else{const H=fh(Z.x,Z.z,$.x-Z.x,$.z-Z.z,Kt,.1)<1;$.lerp(U,Math.min(1,et*(H?16:6)))}const k=Math.max(0,1-Math.hypot($.x-Z.x,$.z-Z.z)/St);j.set(Z.x-Math.sin(G)*1.3*k,Z.y-.8*k,Z.z-Math.cos(G)*1.3*k),Tt.apply(et,$,j)};ct(0,null,999,!0);const vt=new J_,Nt=new ot,Ht=(et,xt)=>{Nt.set(et/window.innerWidth*2-1,-(xt/window.innerHeight)*2+1),vt.setFromCamera(Nt,r);const Ft=vt.intersectObjects(w.map(Dt=>Dt.canvas),!1);return Ft.length===0?null:{hp:Ft[0].object.userData.hung,uv:Ft[0].uv??new ot(.5,.5),distance:Ft[0].distance}},wt=4.2,re=M.map(et=>et.pixel.sprite),Xt=40,ee=new R,F=et=>vt.intersectObject(et,!1).filter(xt=>!x.opened(xt.point)),gt=(et,xt,Ft)=>{Nt.set(et/window.innerWidth*2-1,-(xt/window.innerHeight)*2+1),vt.setFromCamera(Nt,r);let ne=null;const Dt=(ce,Fe)=>{Fe.length>0&&(!ne||Fe[0].distance<ne.distance)&&(ne={target:ce,distance:Fe[0].distance})};if(re.forEach((ce,Fe)=>Dt({kind:"npc",i:Fe},vt.intersectObject(ce,!1))),x.things.forEach((ce,Fe)=>Dt({kind:"thing",i:Fe},F(ce.object))),ne||(Dt("player",vt.intersectObject(T.pixel.sprite,!1)),ne||!Ft))return ne;let Re=1;return M.forEach((ce,Fe)=>{ee.set(ce.pos.x,ce.headY,ce.pos.z).project(r);const b=(1-ee.y)/2*window.innerHeight;ee.set(ce.pos.x,ce.pos.y,ce.pos.z).project(r);const U=(1-ee.y)/2*window.innerHeight;ee.set(ce.pos.x,(ce.pos.y+ce.headY)/2,ce.pos.z);const k=r.position.distanceTo(ee);if(ee.project(r),ee.z>1)return;const N=Math.hypot((ee.x+1)/2*window.innerWidth-et,(1-ee.y)/2*window.innerHeight-xt)/Math.max(Xt,Math.abs(U-b)*.7);N<Re&&(Re=N,ne={target:{kind:"npc",i:Fe},distance:k})}),ne},q=(et,xt)=>{Nt.set(et/window.innerWidth*2-1,-(xt/window.innerHeight)*2+1),vt.setFromCamera(Nt,r);const Ft=Math.min(...x.things.map(ne=>{var Dt;return((Dt=F(ne.object)[0])==null?void 0:Dt.distance)??1/0}));for(const{id:ne,object:Dt}of x.treasures.targets()){const Re=vt.intersectObject(Dt,!1)[0];if(Re&&Re.distance<Ft)return hn.find(ce=>ce.id===ne)}};x.warmUp(n),a.disabled=!1,a.textContent="びじゅつかんに はいる";let J=!1;a.addEventListener("click",()=>{J||(J=!0,ae.unlock(),ae.play("door"),ae.startMusic(),we("title").classList.add("off"),G=0,qe||Tt.play([{t:0,pos:[0,7.4,11.4],look:[0,7.9,Be.z]},{t:1.5,pos:[0,6.2,13.2],look:[0,6.2,Be.z]}]),ct(0,null,999,!0),window.setTimeout(()=>Et.style.opacity="0",9e3),window.setTimeout(()=>B(Ah,2400),500),window.setTimeout(()=>B("かくれた オーナメントを 8こ さがして、ツリーに かざろう！",4200),3600))}),window.addEventListener("resize",()=>{n.setSize(window.innerWidth,window.innerHeight),r.aspect=window.innerWidth/window.innerHeight,r.updateProjectionMatrix(),x.resize(n.domElement.height)});let _t=n.getPixelRatio();const ft={time:-4,frames:0},Wt=et=>{_t<=1||et>.5||(ft.time+=et,ft.time>0&&(ft.frames+=1),!(ft.time<3)&&(ft.frames/ft.time<25?(_t=Math.max(1,_t-.5),n.setPixelRatio(_t),x.resize(n.domElement.height),ft.time=-1):ft.time=0,ft.frames=0))},_e={lastTap:"",taps:0,frames:0,pos:T.pos,facing:T.facing,sprite:T.pixel,npcs:M,camYaw:()=>G,started:()=>J,grounded:()=>T.grounded,screen:(et,xt,Ft)=>{const ne=new R(et,xt,Ft).project(r);return[(ne.x+1)/2*window.innerWidth,(1-ne.y)/2*window.innerHeight]},party:()=>({talked:dt.size,megaNpc:It,cakeDancing:x.cakeDancing(),santaFlying:x.santaFlying(),cheering:M.map(et=>et.cheering),bubbles:K.map(et=>et.text),playerBubble:Q.text,things:Object.fromEntries(x.things.map((et,xt)=>[et.id,rt[xt].text]))}),hunt:()=>({got:[...y.got],done:y.done}),spots:hn,things:x.things,cinema:Tt,blockers:p.blockers,heightAt:p.heightAt};window.__gallery=_e;const Ne=new Lx,oe=new R,je=new R(0,0,-1),vn=new R,gr=[T,...M],_r=new R;let nn=null,Bn=null,bs="";const Es=()=>{const et=W.getDelta(),xt=Math.min(.1,et);J&&Wt(et),z+=xt,_e.frames+=1;const Ft=L.poll(xt);if(J&&!V.isOpen){G+=Ft.orbitDelta;const Dt=Ne.resolve(Ft.stickX,Ft.stickY,G,Ft.orbitDelta!==0);oe.set(Dt.x,0,Dt.z);const Re=oe.lengthSq()>.0025;(Re||Ft.jumpPressed||Ft.orbitDelta!==0)&&Tt.skip(),T.update(xt,{mx:oe.x,mz:oe.z,jump:Ft.jumpPressed}),ct(xt,Re?oe:null,Ft.sinceOrbit);let ce=null,Fe=wt;for(const k of w){const H=k.update(z,T.pos);H<Fe&&(Fe=H,ce=k)}nn=ce,Bn=nn?null:tt();const b=nn?"みる":Bn?Bn.kind==="npc"?"はなす":"さわる":"";b!==bs&&(bs=b,kt.classList.toggle("on",b!==""),b&&(kt.textContent=b));const U=y.touching(T.pos);if(U&&bt(U.id),st>=0&&z>=st&&ut(),Ft.lookPressed&&(nn?V.open(nn):Bn&&zt(Bn)),Ft.tap){const k=Ht(Ft.tap.x,Ft.tap.y),H=gt(Ft.tap.x,Ft.tap.y,!k||k.hp.slot.pos.distanceTo(T.pos)>wt),N=q(Ft.tap.x,Ft.tap.y);_e.taps+=1,_e.lastTap=N?"ornament":H&&(!k||H.distance<k.distance)?H.target==="player"?"player":H.target.kind==="npc"?`npc${H.target.i}`:x.things[H.target.i].id:k?"painting":"none",N?Pu(N,T.pos)<wx?bt(N.id):B("✨ なにか ひかってる… ちかづいてみよう"):H&&(!k||H.distance<k.distance)?H.target==="player"?Ct():zt(H.target):k&&(k.hp.slot.pos.distanceTo(T.pos)<=wt?V.open(k.hp,k.uv):(k.hp.burst(k.uv.x,k.uv.y,.03,z),B("もっと ちかづいてね")))}A.textContent=T.pos.y>ie.stage-.2?"とくべつ展示ステージ":"てんじホール"}else{for(const Dt of w)Dt.update(z,T.pos);J||(G+=xt*.08,ct(xt,null,999))}for(const Dt of M)Dt.update(xt,T.pos);x.update(z,xt),r.updateMatrixWorld(),x.seeThrough(J&&!Tt.playing?_r.set(T.pos.x,T.pos.y+1.1,T.pos.z):null),M.forEach((Dt,Re)=>K[Re].update(z,Dt.pos.x,Dt.headY,Dt.pos.z,r)),Q.update(z,T.pos.x,T.pos.y+2.2,T.pos.z,r),x.things.forEach((Dt,Re)=>rt[Re].update(z,...Dt.bubble,r)),je.set(j.x-r.position.x,0,j.z-r.position.z).normalize();const ne=1.7*Ae.smoothstep(-r.getWorldDirection(vn).y,.45,.75);for(const Dt of gr)Dt.render(je),Dt.pixel.nearer(r.position,ne);n.render(s,r),requestAnimationFrame(Es)};Es()}tv().catch(i=>{console.error(i);const t=we("enter");t.textContent="よみこみに しっぱいしました"});
