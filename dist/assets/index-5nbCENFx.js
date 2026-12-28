(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const jl="188",Jh=0,Wc=1,Qh=2,Er=1,jh=2,yr=3,cs=0,vn=1,Pt=2,Vs=0,Tr=1,xn=2,Xc=3,qc=4,ed=5,Fs=100,td=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,ld=203,_f=204,Mf=205,cd=206,ud=207,fd=208,hd=209,dd=210,pd=211,md=212,gd=213,xd=214,Ja=0,Qa=1,ja=2,Dr=3,el=4,tl=5,nl=6,il=7,Sf=0,vd=1,_d=2,Ai=0,yf=1,bf=2,wf=3,ec=4,Ef=5,Tf=6,Af=7,Rf=300,qi=301,us=302,Io=303,Do=304,Nr=1e3,wi=1001,sl=1002,Ft=1003,pa=1004,Yc=1005,yn=1006,Md=1007,qs=1008,An=1009,Cf=1010,Pf=1011,Ur=1012,tc=1013,ci=1014,On=1015,ui=1016,nc=1017,ic=1018,Ys=1020,Lf=35902,If=35899,Df=1021,Nf=1022,ai=1023,Li=1026,Si=1027,sc=1028,rc=1029,fs=1030,oc=1031,ac=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,rl=35840,ol=35841,al=35842,ll=35843,cl=36196,ul=37492,fl=37496,hl=37488,dl=37489,Bo=37490,pl=37491,ml=37808,gl=37809,xl=37810,vl=37811,_l=37812,Ml=37813,Sl=37814,yl=37815,bl=37816,wl=37817,El=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Pl=36494,Ll=36495,Il=36283,Dl=36284,Go=36285,Nl=36286,Sd=3200,Ul=0,yd=1,Wi="",Yt="srgb",Ho="srgb-linear",Vo="linear",mt="srgb",ma=7680,bd=519,wd=512,Ed=513,Td=514,Uf=515,Ad=516,Rd=517,Ff=518,Of=519,zf=35044,Cd=35048,Kc="300 es",Zn=2e3,Fr=2001;function Pd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ld(){const n=Wo("canvas");return n.style.display="block",n}const $c={};function Xo(...n){const e="THREE."+n.shift();console.log(e,...n)}function kf(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=kf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ht(...n){n=kf(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ei(...n){const e=n.join(" ");e in $c||($c[e]=!0,Xe(...n))}function Id(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const Dd={[Ja]:Ja,[ja]:nl,[el]:el,[Dr]:tl,[Qa]:Qa,[nl]:ja,[il]:il,[tl]:Dr};class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ga=Math.PI/180,Fl=180/Math.PI;function Zi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function Nd(n,e){return(n%e+e)%e}function xa(n,e,t){return(1-t)*n+t*e}function Ol(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ia(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=ia(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Gf(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;const t=ia(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Cc=class Cc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;let Me=Cc;class Ji{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],g=r[o+1],x=r[o+2],_=r[o+3];if(h!==_||l!==f||c!==g||u!==x){let p=l*f+c*g+u*x+h*_;p<0&&(f=-f,g=-g,x=-x,_=-_,p=-p);let m=1-a;if(p<.9995){const M=Math.acos(p),y=Math.sin(M);m=Math.sin(m*M)/y,a=Math.sin(a*M)/y,l=l*m+f*a,c=c*m+g*a,u=u*m+x*a,h=h*m+_*a}else{l=l*m+f*a,c=c*m+g*a,u=u*m+x*a,h=h*m+_*a;const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],g=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*g-c*f,e[t+1]=l*x+u*f+c*h-a*g,e[t+2]=c*x+u*g+a*f-l*h,e[t+3]=u*x-a*h-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),g=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*g*x,this._y=c*g*h-f*u*x,this._z=c*u*x+f*g*h,this._w=c*u*h-f*g*x;break;case"YXZ":this._x=f*u*h+c*g*x,this._y=c*g*h-f*u*x,this._z=c*u*x-f*g*h,this._w=c*u*h+f*g*x;break;case"ZXY":this._x=f*u*h-c*g*x,this._y=c*g*h+f*u*x,this._z=c*u*x+f*g*h,this._w=c*u*h-f*g*x;break;case"ZYX":this._x=f*u*h-c*g*x,this._y=c*g*h+f*u*x,this._z=c*u*x-f*g*h,this._w=c*u*h+f*g*x;break;case"YZX":this._x=f*u*h+c*g*x,this._y=c*g*h+f*u*x,this._z=c*u*x-f*g*h,this._w=c*u*h-f*g*x;break;case"XZY":this._x=f*u*h-c*g*x,this._y=c*g*h-f*u*x,this._z=c*u*x+f*g*h,this._w=c*u*h+f*g*x;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(i>a&&i>h){const g=2*Math.sqrt(1+i-a-h);this._w=(u-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>h){const g=2*Math.sqrt(1+a-i-h);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+h-i-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pc=class Pc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return va.copy(this).projectOnVector(e),this.sub(va)}reflect(e){return this.sub(va.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pc.prototype.isVector3=!0;let R=Pc;const va=new R,Zc=new Ji,Lc=class Lc{constructor(e,t,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],g=i[5],x=i[8],_=s[0],p=s[3],m=s[6],M=s[1],y=s[4],b=s[7],E=s[2],w=s[5],v=s[8];return r[0]=o*_+a*M+l*E,r[3]=o*p+a*y+l*w,r[6]=o*m+a*b+l*v,r[1]=c*_+u*M+h*E,r[4]=c*p+u*y+h*w,r[7]=c*m+u*b+h*v,r[2]=f*_+g*M+x*E,r[5]=f*p+g*y+x*w,r[8]=f*m+g*b+x*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,g=c*r-o*l,x=t*h+i*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=g*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_a.makeScale(e,t)),this}rotate(e){return Ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return Ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lc.prototype.isMatrix3=!0;let $e=Lc;const _a=new $e,Jc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){const n={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ho]:{primaries:e,whitePoint:i,transfer:Vo,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:Jc,fromXYZ:Qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}const ct=Ud();function Ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let _s;class Fd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_s===void 0&&(_s=Wo("canvas")),_s.width=e.width,_s.height=e.height;const s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Wo("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ri(t[i]/255)*255):t[i]=Ri(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Od=0;class lc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ma(s[o].image)):r.push(Ma(s[o]))}else r=Ma(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ma(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}let zd=0;const Sa=new R;class dn extends ds{constructor(e=dn.DEFAULT_IMAGE,t=dn.DEFAULT_MAPPING,i=wi,s=wi,r=yn,o=qs,a=ai,l=An,c=dn.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Zi(),this.name="",this.source=new lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sa).x}get height(){return this.source.getSize(Sa).y}get depth(){return this.source.getSize(Sa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nr:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nr:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Rf;dn.DEFAULT_ANISOTROPY=1;const Ic=class Ic{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=it(e.w,-1,1);this.w=2*Math.acos(t);const i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],g=l[5],x=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,b=(g+1)/2,E=(m+1)/2,w=(u+f)/4,v=(h+_)/4,S=(x+p)/4;return y>b&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=w/i,r=v/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((p-x)*(p-x)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(h-_)/M,this.z=(f-u)/M,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ic.prototype.isVector4=!0;let wt=Ic;class kd extends ds{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){const a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}const s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new lc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends kd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hf extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const na=class na{constructor(e,t,i,s,r,o,a,l,c,u,h,f,g,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,g,x,_,p)}set(e,t,i,s,r,o,a,l,c,u,h,f,g,x,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=g,m[7]=x,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new na().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,g=o*h,x=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=g+x*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=x+g*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,g=l*h,x=c*u,_=c*h;t[0]=f+_*a,t[4]=x*a-g,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=g*a-x,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,g=l*h,x=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=x+g*a,t[1]=g+x*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,g=o*h,x=a*u,_=a*h;t[0]=l*u,t[4]=x*c-g,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=g*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,g=o*c,x=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=x*h+g,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=g*h+x,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*l,g=o*c,x=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=g*h-x,t[2]=x*h-g,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Hd)}lookAt(e,t,i){const s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Oi.crossVectors(i,wn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Oi.crossVectors(i,wn)),Oi.normalize(),$r.crossVectors(wn,Oi),s[0]=Oi.x,s[4]=$r.x,s[8]=wn.x,s[1]=Oi.y,s[5]=$r.y,s[9]=wn.y,s[2]=Oi.z,s[6]=$r.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],g=i[13],x=i[2],_=i[6],p=i[10],m=i[14],M=i[3],y=i[7],b=i[11],E=i[15],w=s[0],v=s[4],S=s[8],P=s[12],C=s[1],I=s[5],F=s[9],N=s[13],H=s[2],X=s[6],te=s[10],z=s[14],ie=s[3],J=s[7],se=s[11],_e=s[15];return r[0]=o*w+a*C+l*H+c*ie,r[4]=o*v+a*I+l*X+c*J,r[8]=o*S+a*F+l*te+c*se,r[12]=o*P+a*N+l*z+c*_e,r[1]=u*w+h*C+f*H+g*ie,r[5]=u*v+h*I+f*X+g*J,r[9]=u*S+h*F+f*te+g*se,r[13]=u*P+h*N+f*z+g*_e,r[2]=x*w+_*C+p*H+m*ie,r[6]=x*v+_*I+p*X+m*J,r[10]=x*S+_*F+p*te+m*se,r[14]=x*P+_*N+p*z+m*_e,r[3]=M*w+y*C+b*H+E*ie,r[7]=M*v+y*I+b*X+E*J,r[11]=M*S+y*F+b*te+E*se,r[15]=M*P+y*N+b*z+E*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],g=e[14],x=e[3],_=e[7],p=e[11],m=e[15],M=l*g-c*f,y=a*g-c*h,b=a*f-l*h,E=o*g-c*u,w=o*f-l*u,v=o*h-a*u;return t*(_*M-p*y+m*b)-i*(x*M-p*E+m*w)+s*(x*y-_*E+m*v)-r*(x*b-_*w+p*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],g=e[11],x=e[12],_=e[13],p=e[14],m=e[15],M=t*a-i*o,y=t*l-s*o,b=t*c-r*o,E=i*l-s*a,w=i*c-r*a,v=s*c-r*l,S=u*_-h*x,P=u*p-f*x,C=u*m-g*x,I=h*p-f*_,F=h*m-g*_,N=f*m-g*p,H=M*N-y*F+b*I+E*C-w*P+v*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const X=1/H;return e[0]=(a*N-l*F+c*I)*X,e[1]=(s*F-i*N-r*I)*X,e[2]=(_*v-p*w+m*E)*X,e[3]=(f*w-h*v-g*E)*X,e[4]=(l*C-o*N-c*P)*X,e[5]=(t*N-s*C+r*P)*X,e[6]=(p*b-x*v-m*y)*X,e[7]=(u*v-f*b+g*y)*X,e[8]=(o*F-a*C+c*S)*X,e[9]=(i*C-t*F-r*S)*X,e[10]=(x*w-_*b+m*M)*X,e[11]=(h*b-u*w-g*M)*X,e[12]=(a*P-o*I-l*S)*X,e[13]=(t*I-i*P+s*S)*X,e[14]=(_*y-x*E-p*M)*X,e[15]=(u*E-h*y+f*M)*X,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,g=r*u,x=r*h,_=o*u,p=o*h,m=a*h,M=l*c,y=l*u,b=l*h,E=i.x,w=i.y,v=i.z;return s[0]=(1-(_+m))*E,s[1]=(g+b)*E,s[2]=(x-y)*E,s[3]=0,s[4]=(g-b)*w,s[5]=(1-(f+m))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(x+y)*v,s[9]=(p-M)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=Ms.set(s[0],s[1],s[2]).length();const a=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);const c=1/o,u=1/a,h=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,s,r,o,a=Zn,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),g=(i+s)/(i-s);let x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===Zn)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Fr)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Zn,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),g=-(i+s)/(i-s);let x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===Zn)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===Fr)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};na.prototype.isMatrix4=!0;let xt=na;const Ms=new R,Xn=new xt,Gd=new R(0,0,0),Hd=new R(1,1,1),Oi=new R,$r=new R,wn=new R,jc=new xt,eu=new Ji;class Yi{constructor(e=0,t=0,i=0,s=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class Vf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vd=0;const tu=new R,Ss=new Ji,di=new xt,Zr=new R,ur=new R,Wd=new R,Xd=new Ji,nu=new R(1,0,0),iu=new R(0,1,0),su=new R(0,0,1),ru={type:"added"},qd={type:"removed"},ys={type:"childadded",child:null},ya={type:"childremoved",child:null};let ba=!0,wa=!0;class en extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=en.DEFAULT_UP.clone();const e=new R,t=new Yi,i=new Ji,s=new R(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new $e}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=ba,this.matrixWorldAutoUpdate=wa,this.matrixWorldNeedsUpdate=!1,this.layers=new Vf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zr.copy(e):Zr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(ur,Zr,this.up):di.lookAt(Zr,ur,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(di),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),ys.child=e,this.dispatchEvent(ys),ys.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qd),ya.child=e,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,Wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,Xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),g=o(e.animations),x=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ba}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ba=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wa=e}}en.DEFAULT_UP=new R(0,1,0);class tt extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yd={type:"move"};class Ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),g=.02,x=.005;c.inputState.pinching&&f>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new tt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Ta(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ue{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=Nd(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ta(o,r,e+1/3),this.g=Ta(o,r,e),this.b=Ta(o,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=Wf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return ct.workingToColorSpace(fn.copy(this),e),Math.round(it(fn.r*255,0,255))*65536+Math.round(it(fn.g*255,0,255))*256+Math.round(it(fn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(fn.copy(this),t);const i=fn.r,s=fn.g,r=fn.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Yt){ct.workingToColorSpace(fn.copy(this),e);const t=fn.r,i=fn.g,s=fn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(ns),qn.s===0&&(qn.h=ns.h),ns.s===0&&(ns.h=qn.h);const i=xa(qn.h,ns.h,t),s=xa(qn.s,ns.s,t),r=xa(qn.l,ns.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Ue;Ue.NAMES=Wf;class cc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new cc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kd extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Yn=new R,pi=new R,Aa=new R,mi=new R,bs=new R,ws=new R,ou=new R,Ra=new R,Ca=new R,Pa=new R,La=new wt,Ia=new wt,Da=new wt;class yi{constructor(e=new R,t=new R,i=new R){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),pi.subVectors(i,t),Aa.subVectors(e,t);const o=Yn.dot(Yn),a=Yn.dot(pi),l=Yn.dot(Aa),c=pi.dot(pi),u=pi.dot(Aa),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,g=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(o,mi.y),l.addScaledVector(a,mi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return La.setScalar(0),Ia.setScalar(0),Da.setScalar(0),La.fromBufferAttribute(e,t),Ia.fromBufferAttribute(e,i),Da.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(La,r.x),o.addScaledVector(Ia,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),pi.subVectors(e,t),Yn.cross(pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return yi.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let o,a;bs.subVectors(s,i),ws.subVectors(r,i),Ra.subVectors(e,i);const l=bs.dot(Ra),c=ws.dot(Ra);if(l<=0&&c<=0)return t.copy(i);Ca.subVectors(e,s);const u=bs.dot(Ca),h=ws.dot(Ca);if(u>=0&&h<=u)return t.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(bs,o);Pa.subVectors(e,r);const g=bs.dot(Pa),x=ws.dot(Pa);if(x>=0&&g<=x)return t.copy(r);const _=g*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(i).addScaledVector(ws,a);const p=u*x-g*h;if(p<=0&&h-u>=0&&g-x>=0)return ou.subVectors(r,s),a=(h-u)/(h-u+(g-x)),t.copy(s).addScaledVector(ou,a);const m=1/(p+_+f);return o=_*m,a=f*m,t.copy(i).addScaledVector(bs,o).addScaledVector(ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ps{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jr.copy(i.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fr),Qr.subVectors(this.max,fr),Es.subVectors(e.a,fr),Ts.subVectors(e.b,fr),As.subVectors(e.c,fr),!Na($d,Es,Ts,As,Qr)))return!1;zi.subVectors(Ts,Es),ki.subVectors(As,Ts),is.subVectors(Es,As);let t=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-is.z,is.y,zi.z,0,-zi.x,ki.z,0,-ki.x,is.z,0,-is.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-is.y,is.x,0];return Na(t,Es,Ts,As,Qr)?(jr.crossVectors(zi,ki),t=[jr.x,jr.y,jr.z],Na(t,Es,Ts,As,Qr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const gi=[new R,new R,new R,new R,new R,new R,new R,new R],Kn=new R,Jr=new ps,Es=new R,Ts=new R,As=new R,zi=new R,ki=new R,is=new R,fr=new R,Qr=new R,jr=new R,ss=new R,$d=[1,0,0,0,1,0,0,0,1];function Na(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ss.fromArray(n,r);const a=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=e.dot(ss),c=t.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Ht=new R,eo=new Me;let Zd=0;class Ci extends ds{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zf,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?ia(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bf(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.array)}}class Xf extends Ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class qf extends Ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends Ci{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Jd=new ps,hr=new R,Ua=new R;class tr{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Jd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(hr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ua.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Ua)),this.expandByPoint(hr.copy(e.center).sub(Ua))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Qd=0;const Un=new xt,Fa=new en,Rs=new R,En=new ps,dr=new ps,ti=new R,to=new R,no=new R;class Kt extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pd(e)?qf:Xf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Fa.lookAt(e),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(to.addVectors(this.boundingBox.min,En.min),no.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(to),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(to.addVectors(En.min,dr.min),no.addVectors(En.max,dr.max),En.expandByPoint(to),En.expandByPoint(no)):(En.expandByPoint(dr.min),En.expandByPoint(dr.max))}En.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)ti.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ti));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ti.fromBufferAttribute(a,c),l&&(Rs.fromBufferAttribute(e,c),ti.add(Rs)),s=Math.max(s,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ci(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new R,l[P]=new R;const u=new R,h=new R,f=new R,g=new Me,x=new Me,_=new Me,p=new R,m=new R;function M(P,C,I){c[P]=c[C]=c[I]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,C),_.fromBufferAttribute(r,I),h.sub(u),f.sub(u),x.sub(g),_.sub(g);const F=1/(x.x*_.y-_.x*x.y);isFinite(F)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(F),m.copy(f).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(F),a[P].add(p),a[C].add(p),a[I].add(p),l[P].add(m),l[C].add(m),l[I].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,C=y.length;P<C;++P){const I=y[P],F=I.start,N=I.count;for(let H=F,X=Math.min(e.count,F+N);H<X;H+=3)M(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const b=new R,E=new R,w=new R,v=new R;function S(P){w.fromBufferAttribute(s,P),v.copy(w);const C=a[P];b.copy(C),b.sub(w.multiplyScalar(w.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(v.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(v,b).normalize()),E.crossVectors(v,C);const F=E.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,F)}for(let P=0,C=i.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ci(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);const s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let f=0,g=e.count;f<g;f+=3){const x=e.getX(f+0),_=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ti.fromBufferAttribute(e,t),ti.normalize(),e.setXYZ(t,ti.x,ti.y,ti.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let g=0,x=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?g=l[_]*a.data.stride+a.offset:g=l[_]*u;for(let m=0;m<u;m++)f[x++]=c[g++]}return new Ci(f,u,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Kt,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,i);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],g=e(f,i);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const g=c[h];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,g=h.length;f<g;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zf,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=au(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=au(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function au(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const mn=new R;class qo{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ia(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Xo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ci(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new qo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Xo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bf(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gf(e,this.data.array)}}const Oa=new R,e0=new R,t0=new $e;class Hi{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Oa.subVectors(i,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Oa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||t0.getNormalMatrix(e),s=this.coplanarPoint(Oa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let n0=0;class ms extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Tr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_f,this.blendDst=Mf,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class uc extends ms{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Cs;const pr=new R,Ps=new R,Ls=new R,Is=new Me,mr=new Me,Yf=new xt,io=new R,gr=new R,so=new R,lu=new Me,za=new Me,cu=new Me;class Kf extends en{constructor(e=new uc){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new Kt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jd(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new qo(i,3,0,!1)),Cs.setAttribute("uv",new qo(i,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ps.setFromMatrixScale(this.matrixWorld),Yf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ps.multiplyScalar(-Ls.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;ro(io.set(-.5,-.5,0),Ls,o,Ps,s,r),ro(gr.set(.5,-.5,0),Ls,o,Ps,s,r),ro(so.set(.5,.5,0),Ls,o,Ps,s,r),lu.set(0,0),za.set(1,0),cu.set(1,1);let a=e.ray.intersectTriangle(io,gr,so,!1,pr);if(a===null&&(ro(gr.set(-.5,.5,0),Ls,o,Ps,s,r),za.set(0,1),a=e.ray.intersectTriangle(io,so,gr,!1,pr),a===null))return;const l=e.ray.origin.distanceTo(pr);l<e.near||l>e.far||t.push({distance:l,point:pr.clone(),uv:yi.getInterpolation(pr,io,gr,so,lu,za,cu,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function ro(n,e,t,i,s,r){Is.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(mr.x=r*Is.x-s*Is.y,mr.y=s*Is.x+r*Is.y):mr.copy(Is),n.copy(e),n.x+=mr.x,n.y+=mr.y,n.applyMatrix4(Yf)}const xi=new R,ka=new R,oo=new R,ao=new R;class $f{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ka.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(ka);const r=e.distanceTo(t)*.5,o=-this.direction.dot(oo),a=ao.dot(this.direction),l=-ao.dot(oo),c=ao.lengthSq(),u=Math.abs(1-o*o);let h,f,g,x;if(u>0)if(h=o*l-a,f=o*a-l,x=r*u,h>=0)if(f>=-x)if(f<=x){const _=1/u;h*=_,f*=_,g=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),g=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),g=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),g=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ka).addScaledVector(oo,f),g}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);const i=xi.dot(this.direction),s=xi.dot(xi)-i*i,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,g=e.z-o.z,x=t.x-o.x,_=t.y-o.y,p=t.z-o.z,m=i.x-o.x,M=i.y-o.y,y=i.z-o.z,b=Math.abs(l),E=Math.abs(c),w=Math.abs(u);let v,S,P,C,I,F,N,H,X,te,z,ie;if(b>=E&&b>=w?(P=l,F=h,X=x,ie=m,l>=0?(v=c,S=u,C=f,I=g,N=_,H=p,te=M,z=y):(v=u,S=c,C=g,I=f,N=p,H=_,te=y,z=M)):E>=w?(P=c,F=f,X=_,ie=M,c>=0?(v=u,S=l,C=g,I=h,N=p,H=x,te=y,z=m):(v=l,S=u,C=h,I=g,N=x,H=p,te=m,z=y)):(P=u,F=g,X=p,ie=y,u>=0?(v=l,S=c,C=h,I=f,N=x,H=_,te=m,z=M):(v=c,S=l,C=f,I=h,N=_,H=x,te=M,z=m)),P===0)return null;const J=v/P,se=S/P,_e=1/P,Ae=C-J*F,Je=I-se*F,G=N-J*X,ue=H-se*X,Te=te-J*ie,ze=z-se*ie,we=Te*ue-ze*G,Ze=Ae*ze-Je*Te,Bt=G*Je-ue*Ae;if(s){if(we<0||Ze<0||Bt<0)return null}else if((we<0||Ze<0||Bt<0)&&(we>0||Ze>0||Bt>0))return null;const Be=we+Ze+Bt;if(Be===0)return null;const pt=_e*(we*F+Ze*X+Bt*ie);return(Be>0?pt<0:pt>0)?null:this.at(pt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const uu=new xt,rs=new $f,lo=new tr,fu=new R,co=new R,uo=new R,fo=new R,hu=new R,du=new R,pu=new R,ho=new Me,po=new Me,mo=new Me,Ba=new wt,go=new wt,mu=new R,xo=new R;class re extends en{constructor(e=new Kt,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){const s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;i.fromBufferAttribute(r,t);const l=this.morphTargetInfluences;if(o&&l){go.setScalar(0);for(let c=0,u=o.length;c<u;c++){const h=l[c];h!==0&&(Ba.fromBufferAttribute(o[c],t),a?go.addScaledVector(Ba,h):go.addScaledVector(Ba.sub(i),h))}i.add(go)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),rs.copy(e.ray).recast(e.near),!(lo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(lo,fu)===null||rs.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(uu.copy(r).invert(),rs.copy(e.ray).applyMatrix4(uu),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){const p=f[x],m=o[p.materialIndex],M=Math.max(p.start,g.start),y=Math.min(a.count,Math.min(p.start+p.count,g.start+g.count));for(let b=M,E=y;b<E;b+=3){const w=a.getX(b),v=a.getX(b+1),S=a.getX(b+2);s=vo(this,m,e,i,c,u,h,w,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const x=Math.max(0,g.start),_=Math.min(a.count,g.start+g.count);for(let p=x,m=_;p<m;p+=3){const M=a.getX(p),y=a.getX(p+1),b=a.getX(p+2);s=vo(this,o,e,i,c,u,h,M,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){const p=f[x],m=o[p.materialIndex],M=Math.max(p.start,g.start),y=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let b=M,E=y;b<E;b+=3){const w=b,v=b+1,S=b+2;s=vo(this,m,e,i,c,u,h,w,v,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let p=x,m=_;p<m;p+=3){const M=p,y=p+1,b=p+2;s=vo(this,o,e,i,c,u,h,M,y,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function i0(n,e,t,i,s,r,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===cs,a),l===null)return null;xo.copy(a),xo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:n}}function vo(n,e,t,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,co),n.getVertexAttribute("position",l,uo),n.getVertexAttribute("position",c,fo);const u=i0(n,e,t,i,co,uo,fo,mu);if(u){const h=new R;yi.getBarycoord(mu,co,uo,fo,h),s&&(n.getVertexAttribute("uv",a,ho),n.getVertexAttribute("uv",l,po),n.getVertexAttribute("uv",c,mo),u.uv=new Me().addScaledVector(ho,h.x).addScaledVector(po,h.y).addScaledVector(mo,h.z)),r&&(n.getVertexAttribute("uv1",a,ho),n.getVertexAttribute("uv1",l,po),n.getVertexAttribute("uv1",c,mo),u.uv1=new Me().addScaledVector(ho,h.x).addScaledVector(po,h.y).addScaledVector(mo,h.z)),o&&(n.getVertexAttribute("normal",a,hu),n.getVertexAttribute("normal",l,du),n.getVertexAttribute("normal",c,pu),u.normal=new R().addScaledVector(hu,h.x).addScaledVector(du,h.y).addScaledVector(pu,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new R,materialIndex:0};yi.getNormal(co,uo,fo,f.normal),u.face=f,u.barycoord=h}return u}class Zf extends dn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Ft,u=Ft,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ar extends Ci{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new xt,gu=new xt,_o=[],xu=new ps,s0=new xt,xr=new re,vr=new tr;class Rr extends re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ds),xu.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(xu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new tr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ds),vr.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(i),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),gu.multiplyMatrices(i,Ds),xr.matrixWorld=gu,xr.raycast(e,_o);for(let o=0,a=_o.length;o<a;o++){const l=_o[o];l.instanceId=r,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zf(new Float32Array(s*this.count),s,this.count,sc,On));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const os=new tr,r0=new Me(.5,.5),Mo=new R;class Or{constructor(e=new Hi,t=new Hi,i=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn,i=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],g=r[7],x=r[8],_=r[9],p=r[10],m=r[11],M=r[12],y=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-o,g-u,m-x,E-M).normalize(),s[1].setComponents(c+o,g+u,m+x,E+M).normalize(),s[2].setComponents(c+a,g+h,m+_,E+y).normalize(),s[3].setComponents(c-a,g-h,m-_,E-y).normalize(),i)s[4].setComponents(l,f,p,b).normalize(),s[5].setComponents(c-l,g-f,m-p,E-b).normalize();else if(s[4].setComponents(c-l,g-f,m-p,E-b).normalize(),t===Zn)s[5].setComponents(c+l,g+f,m+p,E+b).normalize();else if(t===Fr)s[5].setComponents(l,f,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const t=r0.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const vu=new xt;class fc{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Or),i[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Or),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new fc().copy(this)}}class Jf extends ms{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yo=new R,Ko=new R,_u=new xt,_r=new $f,So=new tr,Ga=new R,Mu=new R;class o0 extends en{constructor(e=new Kt,t=new Jf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Yo.fromBufferAttribute(t,s-1),Ko.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Yo.distanceTo(Ko);e.setAttribute("lineDistance",new ut(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;_u.copy(s).invert(),_r.copy(e.ray).applyMatrix4(_u);const a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const g=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let _=g,p=x-1;_<p;_+=c){const m=u.getX(_),M=u.getX(_+1),y=yo(this,e,_r,l,m,M,_);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(x-1),p=u.getX(g),m=yo(this,e,_r,l,_,p,x-1);m&&t.push(m)}}else{const g=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let _=g,p=x-1;_<p;_+=c){const m=yo(this,e,_r,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=yo(this,e,_r,l,x-1,g,x-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yo(n,e,t,i,s,r,o){const a=n.geometry.attributes.position;if(Yo.fromBufferAttribute(a,s),Ko.fromBufferAttribute(a,r),t.distanceSqToSegment(Yo,Ko,Ga,Mu)>i)return;Ga.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ga);if(!(c<e.near||c>e.far))return{distance:c,point:Mu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}class Qf extends dn{constructor(e=[],t=qi,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gs extends dn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ks extends dn{constructor(e,t,i=ci,s,r,o,a=Ft,l=Ft,c,u=Li,h=1){if(u!==Li&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class jf extends Ks{constructor(e,t=ci,i=qi,s,r,o=Ft,a=Ft,l,c=Li){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class eh extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fe extends Kt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,g=0;x("z","y","x",-1,-1,i,t,e,o,r,0),x("z","y","x",1,-1,i,t,-e,o,r,1),x("x","z","y",1,1,e,i,t,s,o,2),x("x","z","y",1,-1,e,i,-t,s,o,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function x(_,p,m,M,y,b,E,w,v,S,P){const C=b/v,I=E/S,F=b/2,N=E/2,H=w/2,X=v+1,te=S+1;let z=0,ie=0;const J=new R;for(let se=0;se<te;se++){const _e=se*I-N;for(let Ae=0;Ae<X;Ae++){const Je=Ae*C-F;J[_]=Je*M,J[p]=_e*y,J[m]=H,c.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[m]=w>0?1:-1,u.push(J.x,J.y,J.z),h.push(Ae/v),h.push(1-se/S),z+=1}}for(let se=0;se<S;se++)for(let _e=0;_e<v;_e++){const Ae=f+_e+X*se,Je=f+_e+X*(se+1),G=f+(_e+1)+X*(se+1),ue=f+(_e+1)+X*se;l.push(Ae,Je,ue),l.push(Je,G,ue),ie+=6}a.addGroup(g,ie,P),g+=ie,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class hc extends Kt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,g=2*h+f,x=i*2+r,_=s+1,p=new R,m=new R;for(let M=0;M<=x;M++){let y=0,b=0,E=0,w=0;if(M<=i){const P=M/i,C=P*Math.PI/2;b=-u-e*Math.cos(C),E=e*Math.sin(C),w=-e*Math.cos(C),y=P*h}else if(M<=i+r){const P=(M-i)/r;b=-u+P*t,E=e,w=0,y=h+P*f}else{const P=(M-i-r)/i,C=P*Math.PI/2;b=u+e*Math.sin(C),E=e*Math.cos(C),w=e*Math.sin(C),y=h+f+P*h}const v=Math.max(0,Math.min(1,y/g));let S=0;M===0?S=-.5/s:M===x&&(S=.5/s);for(let P=0;P<=s;P++){const C=P/s,I=C*Math.PI*2,F=Math.sin(I),N=Math.cos(I);m.x=-E*N,m.y=b,m.z=E*F,a.push(m.x,m.y,m.z),p.set(-E*N,w,E*F),p.normalize(),l.push(p.x,p.y,p.z),c.push(C+S,v)}if(M>0){const P=(M-1)*_;for(let C=0;C<s;C++){const I=P+C,F=P+C+1,N=M*_+C,H=M*_+C+1;o.push(I,F,N),o.push(F,H,N)}}}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hc(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class $s extends Kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new R,u=new Me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const g=i+h/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class tn extends Kt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],g=[];let x=0;const _=[],p=i/2;let m=0;M(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(g,2));function M(){const b=new R,E=new R;let w=0;const v=(t-e)/i;for(let S=0;S<=r;S++){const P=[],C=S/r,I=C*(t-e)+e;for(let F=0;F<=s;F++){const N=F/s,H=N*l+a,X=Math.sin(H),te=Math.cos(H);E.x=I*X,E.y=-C*i+p,E.z=I*te,h.push(E.x,E.y,E.z),b.set(X,v,te).normalize(),f.push(b.x,b.y,b.z),g.push(N,1-C),P.push(x++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){const C=_[P][S],I=_[P+1][S],F=_[P+1][S+1],N=_[P][S+1];(e>0||P!==0)&&(u.push(C,I,N),w+=3),(t>0||P!==r-1)&&(u.push(I,F,N),w+=3)}c.addGroup(m,w,0),m+=w}function y(b){const E=x,w=new Me,v=new R;let S=0;const P=b===!0?e:t,C=b===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*C,0),f.push(0,C,0),g.push(.5,.5),x++;const I=x;for(let F=0;F<=s;F++){const H=F/s*l+a,X=Math.cos(H),te=Math.sin(H);v.x=P*te,v.y=p*C,v.z=P*X,h.push(v.x,v.y,v.z),f.push(0,C,0),w.x=X*.5+.5,w.y=te*.5*C+.5,g.push(w.x,w.y),x++}for(let F=0;F<s;F++){const N=E+F,H=I+F;b===!0?u.push(H,H+1,N):u.push(H+1,H,N),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nr extends tn{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new nr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vr extends Kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const y=new R,b=new R,E=new R;for(let w=0;w<t.length;w+=3)g(t[w+0],y),g(t[w+1],b),g(t[w+2],E),l(y,b,E,M)}function l(M,y,b,E){const w=E+1,v=[];for(let S=0;S<=w;S++){v[S]=[];const P=M.clone().lerp(b,S/w),C=y.clone().lerp(b,S/w),I=w-S;for(let F=0;F<=I;F++)F===0&&S===w?v[S][F]=P:v[S][F]=P.clone().lerp(C,F/I)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){const C=Math.floor(P/2);P%2===0?(f(v[S][C+1]),f(v[S+1][C]),f(v[S][C])):(f(v[S][C+1]),f(v[S+1][C+1]),f(v[S+1][C]))}}function c(M){const y=new R;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(M),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function u(){const M=new R;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];const b=p(M)/2/Math.PI+.5,E=m(M)/Math.PI+.5;o.push(b,1-E)}x(),h()}function h(){for(let M=0;M<o.length;M+=6){const y=o[M+0],b=o[M+2],E=o[M+4],w=Math.max(y,b,E),v=Math.min(y,b,E);w>.9&&v<.1&&(y<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function g(M,y){const b=M*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function x(){const M=new R,y=new R,b=new R,E=new R,w=new Me,v=new Me,S=new Me;for(let P=0,C=0;P<r.length;P+=9,C+=6){M.set(r[P+0],r[P+1],r[P+2]),y.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),w.set(o[C+0],o[C+1]),v.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),E.copy(M).add(y).add(b).divideScalar(3);const I=p(E);_(w,C+0,M,I),_(v,C+2,y,I),_(S,C+4,b,I)}}function _(M,y,b,E){E<0&&M.x===1&&(o[y]=M.x-1),b.x===0&&b.z===0&&(o[y]=E/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vr(e.vertices,e.indices,e.radius,e.detail)}}class dc extends Vr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dc(e.radius,e.detail)}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const u=i[s],f=i[s+1]-u,g=(o-u)/f;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Me:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new R,s=[],r=[],o=[],a=new R,l=new xt;for(let g=0;g<=e;g++){const x=g/e;s[g]=this.getTangentAt(x,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(it(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,x))}o[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(it(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],g*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class pc extends hi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Me){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,g=c-this.aY;l=f*u-g*h+this.aX,c=f*h+g*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class a0 extends pc{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function mc(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,g=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,g*=u,s(o,a,f,g)},calc:function(r){const o=r*r,a=o*r;return n+e*r+t*o+i*a}}}const Su=new R,yu=new R,Ha=new mc,Va=new mc,Wa=new mc;class l0 extends hi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new R){const i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(yu.subVectors(s[0],s[1]).add(s[0]),c=yu);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Su),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(h),g),_=Math.pow(h.distanceToSquared(f),g),p=Math.pow(f.distanceToSquared(u),g);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),Ha.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,x,_,p),Va.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,x,_,p),Wa.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,x,_,p)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Va.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Wa.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Ha.calc(l),Va.calc(l),Wa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function bu(n,e,t,i,s){const r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function c0(n,e){const t=1-n;return t*t*e}function u0(n,e){return 2*(1-n)*n*e}function f0(n,e){return n*n*e}function Cr(n,e,t,i){return c0(n,e)+u0(n,t)+f0(n,i)}function h0(n,e){const t=1-n;return t*t*t*e}function d0(n,e){const t=1-n;return 3*t*t*n*e}function p0(n,e){return 3*(1-n)*n*n*e}function m0(n,e){return n*n*n*e}function Pr(n,e,t,i,s){return h0(n,e)+d0(n,t)+p0(n,i)+m0(n,s)}class th extends hi{constructor(e=new Me,t=new Me,i=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Me){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class g0 extends hi{constructor(e=new R,t=new R,i=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new R){const i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y),Pr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nh extends hi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class x0 extends hi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ih extends hi{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class v0 extends hi{constructor(e=new R,t=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new R){const i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y),Cr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sh extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(bu(a,l.x,c.x,u.x,h.x),bu(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Me().fromArray(s))}return this}}var wu=Object.freeze({__proto__:null,ArcCurve:a0,CatmullRomCurve3:l0,CubicBezierCurve:th,CubicBezierCurve3:g0,EllipseCurve:pc,LineCurve:nh,LineCurve3:x0,QuadraticBezierCurve:ih,QuadraticBezierCurve3:v0,SplineCurve:sh});class _0 extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new wu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class Eu extends _0{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new nh(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new ih(this.currentPoint.clone(),new Me(e,t),new Me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){const a=new th(this.currentPoint.clone(),new Me(e,t),new Me(i,s),new Me(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new sh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){const c=new pc(e,t,i,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gc extends Eu{constructor(e){super(e),this.uuid=Zi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Eu().fromJSON(s))}return this}}function M0(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=rh(n,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=E0(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<s;f+=t){const g=n[f],x=n[f+1];g<a&&(a=g),x<l&&(l=x),g>u&&(u=g),x>h&&(h=x)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return zr(r,o,t,a,l,c,0),o}function rh(n,e,t,i,s){let r;if(s===F0(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Tu(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Tu(o/i|0,n[o],n[o+1],r);return r&&Zs(r,r.next)&&(Br(r),r=r.next),r}function hs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Zs(t,t.next)||It(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zr(n,e,t,i,s,r,o){if(!n)return;!o&&r&&P0(n,i,s,r);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?y0(n,i,s,r):S0(n)){e.push(l.i,n.i,c.i),Br(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=b0(hs(n),e),zr(n,e,t,i,s,r,2)):o===2&&w0(n,e,t,i,s,r):zr(hs(n),e,t,i,s,r,1);break}}}function S0(n){const e=n.prev,t=n,i=n.next;if(It(e,t,i)>=0)return!1;const s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),g=Math.max(a,l,c);let x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=g&&br(s,a,r,l,o,c,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function y0(n,e,t,i){const s=n.prev,r=n,o=n.next;if(It(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,g=Math.min(a,l,c),x=Math.min(u,h,f),_=Math.max(a,l,c),p=Math.max(u,h,f),m=zl(g,x,e,t,i),M=zl(_,p,e,t,i);let y=n.prevZ,b=n.nextZ;for(;y&&y.z>=m&&b&&b.z<=M;){if(y.x>=g&&y.x<=_&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&br(a,u,l,h,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=g&&b.x<=_&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&br(a,u,l,h,c,f,b.x,b.y)&&It(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=m;){if(y.x>=g&&y.x<=_&&y.y>=x&&y.y<=p&&y!==s&&y!==o&&br(a,u,l,h,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=M;){if(b.x>=g&&b.x<=_&&b.y>=x&&b.y<=p&&b!==s&&b!==o&&br(a,u,l,h,c,f,b.x,b.y)&&It(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function b0(n,e){let t=n;do{const i=t.prev,s=t.next.next;!Zs(i,s)&&ah(i,t,t.next,s)&&kr(i,s)&&kr(s,i)&&(e.push(i.i,t.i,s.i),Br(t),Br(t.next),t=n=s),t=t.next}while(t!==n);return hs(t)}function w0(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&D0(o,a)){let l=lh(o,a);o=hs(o,o.next),l=hs(l,l.next),zr(o,e,t,i,s,r,0),zr(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function E0(n,e,t,i){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=rh(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(I0(c))}s.sort(T0);for(let r=0;r<s.length;r++)t=A0(s[r],t);return t}function T0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function A0(n,e){const t=R0(n,e);if(!t)return e;const i=lh(t,n);return hs(i,i.next),hs(t,t.next)}function R0(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,o;if(Zs(n,t))return t;do{if(Zs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&oh(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const h=Math.abs(s-t.y)/(i-t.x);kr(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&C0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function C0(n,e){return It(n.prev,n,e.prev)<0&&It(e.next,n,n.next)<0}function P0(n,e,t,i){let s=n;do s.z===0&&(s.z=zl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function zl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function I0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function oh(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function br(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&oh(n,e,t,i,s,r,o,a)}function D0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!N0(n,e)&&(kr(n,e)&&kr(e,n)&&U0(n,e)&&(It(n.prev,n,e.prev)||It(n,e.prev,e))||Zs(n,e)&&It(n.prev,n,n.next)>0&&It(e.prev,e,e.next)>0)}function It(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Zs(n,e){return n.x===e.x&&n.y===e.y}function ah(n,e,t,i){const s=wo(It(n,e,t)),r=wo(It(n,e,i)),o=wo(It(t,i,n)),a=wo(It(t,i,e));return!!(s!==r&&o!==a||s===0&&bo(n,t,e)||r===0&&bo(n,i,e)||o===0&&bo(t,n,i)||a===0&&bo(t,e,i))}function bo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function wo(n){return n>0?1:n<0?-1:0}function N0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ah(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function kr(n,e){return It(n.prev,n,n.next)<0?It(n,e,n.next)>=0&&It(n,n.prev,e)>=0:It(n,e,n.prev)<0||It(n,n.next,e)<0}function U0(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function lh(n,e){const t=kl(n.i,n.x,n.y),i=kl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Tu(n,e,t,i){const s=kl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Br(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F0(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class O0{static triangulate(e,t,i=2){return M0(e,t,i)}}class Lr{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Lr.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Au(e),Ru(i,e);let o=e.length;t.forEach(Au);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ru(i,t[l]);const a=O0.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Au(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ru(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Xs extends Vr{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xs(e.radius,e.detail)}}class Rn extends Vr{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rn(e.radius,e.detail)}}class jt extends Kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,g=[],x=[],_=[],p=[];for(let m=0;m<u;m++){const M=m*f-o;for(let y=0;y<c;y++){const b=y*h-r;x.push(b,-M,0),_.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){const y=M+c*m,b=M+c*(m+1),E=M+1+c*(m+1),w=M+1+c*m;g.push(y,b,w),g.push(b,E,w)}this.setIndex(g),this.setAttribute("position",new ut(x,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jn extends Kt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=e;const f=(t-e)/s,g=new R,x=new Me;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){const m=r+p/i*o;g.x=h*Math.cos(m),g.y=h*Math.sin(m),l.push(g.x,g.y,g.z),c.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let _=0;_<s;_++){const p=_*(i+1);for(let m=0;m<i;m++){const M=m+p,y=M,b=M+i+1,E=M+i+2,w=M+1;a.push(y,b,w),a.push(b,E,w)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class sa extends Kt{constructor(e=new gc([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(r,3)),this.setAttribute("uv",new ut(o,2));function c(u){const h=s.length/3,f=u.extractPoints(t);let g=f.shape;const x=f.holes;Lr.isClockWise(g)===!1&&(g=g.reverse());for(let p=0,m=x.length;p<m;p++){const M=x[p];Lr.isClockWise(M)===!0&&(x[p]=M.reverse())}const _=Lr.triangulateShape(g,x);for(let p=0,m=x.length;p<m;p++){const M=x[p];g=g.concat(M)}for(let p=0,m=g.length;p<m;p++){const M=g[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=_.length;p<m;p++){const M=_[p],y=M[0]+h,b=M[1]+h,E=M[2]+h;i.push(y,b,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return z0(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];i.push(o)}return new sa(i,e.curveSegments)}}function z0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class an extends Kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new R,f=new R,g=[],x=[],_=[],p=[];for(let m=0;m<=i;m++){const M=[],y=m/i,b=o+y*a,E=e*Math.cos(b),w=Math.sqrt(e*e-E*E);let v=0;m===0&&o===0?v=.5/t:m===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const P=S/t,C=s+P*r;h.x=-w*Math.cos(C),h.y=E,h.z=w*Math.sin(C),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(P+v,1-y),M.push(c++)}u.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){const y=u[m][M+1],b=u[m][M],E=u[m+1][M],w=u[m+1][M+1];(m!==0||o>0)&&g.push(y,b,w),(m!==i-1||l<Math.PI)&&g.push(b,E,w)}this.setIndex(g),this.setAttribute("position",new ut(x,3)),this.setAttribute("normal",new ut(_,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Mn extends Kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],u=[],h=[],f=new R,g=new R,x=new R;for(let _=0;_<=i;_++){const p=o+_/i*a;for(let m=0;m<=s;m++){const M=m/s*r;g.x=(e+t*Math.cos(p))*Math.cos(M),g.y=(e+t*Math.cos(p))*Math.sin(M),g.z=t*Math.sin(p),c.push(g.x,g.y,g.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),x.subVectors(g,f).normalize(),u.push(x.x,x.y,x.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){const m=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,y=(s+1)*(_-1)+p,b=(s+1)*_+p;l.push(m,M,b),l.push(M,y,b)}this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function Js(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Cu(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function gn(n){const e={};for(let t=0;t<n.length;t++){const i=Js(n[t]);for(const s in i)e[s]=i[s]}return e}function Cu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function k0(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ch(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}const B0={clone:Js,merge:gn};var G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ii extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=k0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new R().fromArray(s.value);break;case"v4":this.uniforms[i].value=new wt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class V0 extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ye extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ul,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class W0 extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class X0 extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class uh extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class q0 extends uh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xa=new xt,Pu=new R,Lu=new R;class Y0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Or,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pu),Lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Xa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Xa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Eo=new R,To=new Ji,ni=new R;class fh extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,To,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,To,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){const s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Eo,To,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,To,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}}const Bi=new R,Iu=new Me,Du=new Me;class $n extends fh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fl*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Iu,Du),t.subVectors(Du,Iu)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hh extends fh{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class K0 extends Y0{constructor(){super(new hh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qa extends uh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new K0}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ns=-90,Us=1;class xc extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new $n(Ns,Us,e,t);s.layers=this.layers,this.add(s);const r=new $n(Ns,Us,e,t);r.layers=this.layers,this.add(r);const o=new $n(Ns,Us,e,t);o.layers=this.layers,this.add(o);const a=new $n(Ns,Us,e,t);a.layers=this.layers,this.add(a);const l=new $n(Ns,Us,e,t);l.layers=this.layers,this.add(l);const c=new $n(Ns,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class $0 extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Nu(n,e,t,i){const s=Z0(i);switch(t){case Df:return n*e;case sc:return n*e/s.components*s.byteLength;case rc:return n*e/s.components*s.byteLength;case fs:return n*e*2/s.components*s.byteLength;case oc:return n*e*2/s.components*s.byteLength;case Nf:return n*e*3/s.components*s.byteLength;case ai:return n*e*4/s.components*s.byteLength;case ac:return n*e*4/s.components*s.byteLength;case No:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:case ll:return Math.max(n,16)*Math.max(e,8)/4;case rl:case al:return Math.max(n,8)*Math.max(e,8)/2;case cl:case ul:case hl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fl:case Bo:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Pl:case Ll:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Il:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Go:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z0(n){switch(n){case An:case Cf:return{byteLength:1,components:1};case Ur:case Pf:case ui:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case ci:case tc:case On:return{byteLength:4,components:1};case Lf:case If:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);function dh(){let n=null,e=!1,t=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function J0(n){const e=new WeakMap;function t(l,c){const u=l.array,h=l.usage,f=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){const h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let g=0;for(let x=1;x<f.length;x++){const _=f[g],p=f[x];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++g,f[g]=p)}f.length=g+1;for(let x=0,_=f.length;x<_;x++){const p=f[x];n.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j0=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,up=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fp=`#ifdef USE_IRIDESCENCE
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
#endif`,hp=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Sp=`#define PI 3.141592653589793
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
} // validated`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Vp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,$p=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Zp=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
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
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,xg=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,bg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Q0,alphahash_pars_fragment:j0,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:op,batching_vertex:ap,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:up,iridescence_fragment:fp,bumpmap_pars_fragment:hp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:xp,color_pars_fragment:vp,color_pars_vertex:_p,color_vertex:Mp,common:Sp,defaultnormal_vertex:yp,displacementmap_pars_vertex:bp,displacementmap_vertex:wp,emissivemap_fragment:Ep,emissivemap_pars_fragment:Tp,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Lp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Vp,envmap_vertex:Dp,fog_vertex:Np,fog_pars_vertex:Up,fog_fragment:Fp,fog_pars_fragment:Op,gradientmap_pars_fragment:zp,lightmap_pars_fragment:kp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Hp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Xp,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Kp,lights_physical_pars_fragment:$p,lights_fragment_begin:Zp,lights_fragment_maps:Jp,lights_fragment_end:Qp,lightprobes_pars_fragment:jp,logdepthbuf_fragment:em,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:um,morphcolor_vertex:fm,morphnormal_vertex:hm,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:xm,normal_pars_vertex:vm,normal_vertex:_m,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:Em,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:zm,skinning_vertex:km,skinnormal_vertex:Bm,specularmap_fragment:Gm,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Km,uv_vertex:$m,worldpos_vertex:Zm,background_vert:Jm,background_frag:Qm,backgroundCube_vert:jm,backgroundCube_frag:eg,cube_vert:tg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distance_vert:rg,distance_frag:og,equirect_vert:ag,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:hg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:xg,meshnormal_frag:vg,meshphong_vert:_g,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:yg,meshtoon_vert:bg,meshtoon_frag:wg,points_vert:Eg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg};class vc extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:Vs});r.uniforms.tEquirect.value=t;const o=new re(s,r),a=t.minFilter;return t.minFilter===qs&&(t.minFilter=yn),new xc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}}class ph{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xc(1,10,null),this._boxMesh=new re(new Fe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===qi||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function $o(n,e,t){return new vc(n,{minFilter:qs,generateMipmaps:e,type:ui,colorSpace:Ho,depthBuffer:t})}function ir(n,e,t){return new Ii({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:vn,blending:Vs,depthTest:!1,depthWrite:!1})}function Uu(n){return ir(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fu(n){return ir(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Lg=256,Ou=256,Ig=512;class Dg{constructor(e){this._cubeMapGenerator=new ph(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){const s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ol(6/r),16),Lg),a=Math.min(2*o,Ou),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=$o(o,!1,!1),i.texture.minFilter=yn);const h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ng());const f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,s=e.mapping===qi||e.mapping===us?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ol(s),Ou),Ig);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$o(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Ng(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const be={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},oi={basic:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:gn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:gn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:gn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Ue(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:gn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:gn([be.points,be.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:gn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:gn([be.common,be.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:gn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:gn([be.sprite,be.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:gn([be.common,be.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:gn([be.lights,be.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};oi.physical={uniforms:gn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const Ao={r:0,b:0,g:0},Ug=new xt,mh=new $e;mh.set(-1,0,0,0,1,0,0,0,1);function Fg(n,e,t,i,s,r){const o=new Ue(0);let a=s===!0?0:1,l,c,u=null,h=0,f=null,g=new WeakMap,x=null;function _(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){const v=w.mapping;(v===qi||v===us||v===Io||v===Do)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(E):w=e.get(w)}return w}function p(E){const w=E.background;let v=g.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},g.set(E,v));const S=E.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new Dg(n)),v.renderTarget=x.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(E){let w=!1;const v=_(E);v===null?y(o,a):v&&v.isColor&&(y(v,1),w=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,w){const v=_(w);v&&v.isCubeTexture?(c===void 0&&(c=new re(new Fe(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Js(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mh),c.material.toneMapped=ct.getTransfer(v.colorSpace)!==mt,(u!==v||h!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new re(new jt(2,2),new Ii({name:"BackgroundMaterial",uniforms:Js(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ct.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function y(E,w){E.getRGB(Ao,ch(n)),t.buffers.color.setClear(Ao.r,Ao.g,Ao.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),a=w,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,y(o,a)},render:m,addToRenderList:M,dispose:b}}function Og(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function a(I,F,N,H,X){let te=!1;const z=h(I,H,N,F);r!==z&&(r=z,c(r.object)),te=g(I,H,N,X),te&&x(I,H,N,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(te||o)&&(o=!1,b(I,F,N,H),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function u(I){return n.deleteVertexArray(I)}function h(I,F,N,H){const X=H.wireframe===!0;let te=i[F.id];te===void 0&&(te={},i[F.id]=te);const z=I.isInstancedMesh===!0?I.id:0;let ie=te[z];ie===void 0&&(ie={},te[z]=ie);let J=ie[N.id];J===void 0&&(J={},ie[N.id]=J);let se=J[X];return se===void 0&&(se=f(l()),J[X]=se),se}function f(I){const F=[],N=[],H=[];for(let X=0;X<t;X++)F[X]=0,N[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:N,attributeDivisors:H,object:I,attributes:{},index:null}}function g(I,F,N,H){const X=r.attributes,te=F.attributes;let z=0;const ie=N.getAttributes();for(const J in ie)if(ie[J].location>=0){const _e=X[J];let Ae=te[J];if(Ae===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(Ae=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(Ae=I.instanceColor)),_e===void 0||_e.attribute!==Ae||Ae&&_e.data!==Ae.data)return!0;z++}return r.attributesNum!==z||r.index!==H}function x(I,F,N,H){const X={},te=F.attributes;let z=0;const ie=N.getAttributes();for(const J in ie)if(ie[J].location>=0){let _e=te[J];_e===void 0&&(J==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),J==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor));const Ae={};Ae.attribute=_e,_e&&_e.data&&(Ae.data=_e.data),X[J]=Ae,z++}r.attributes=X,r.attributesNum=z,r.index=H}function _(){const I=r.newAttributes;for(let F=0,N=I.length;F<N;F++)I[F]=0}function p(I){m(I,0)}function m(I,F){const N=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;N[I]=1,H[I]===0&&(n.enableVertexAttribArray(I),H[I]=1),X[I]!==F&&(n.vertexAttribDivisor(I,F),X[I]=F)}function M(){const I=r.newAttributes,F=r.enabledAttributes;for(let N=0,H=F.length;N<H;N++)F[N]!==I[N]&&(n.disableVertexAttribArray(N),F[N]=0)}function y(I,F,N,H,X,te,z){z===!0?n.vertexAttribIPointer(I,F,N,X,te):n.vertexAttribPointer(I,F,N,H,X,te)}function b(I,F,N,H){_();const X=H.attributes,te=N.getAttributes(),z=F.defaultAttributeValues;for(const ie in te){const J=te[ie];if(J.location>=0){let se=X[ie];if(se===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(se=I.instanceColor)),se!==void 0){const _e=se.normalized,Ae=se.itemSize,Je=e.get(se);if(Je===void 0)continue;const G=Je.buffer,ue=Je.type,Te=Je.bytesPerElement,ze=ue===n.INT||ue===n.UNSIGNED_INT||se.gpuType===tc;if(se.isInterleavedBufferAttribute){const we=se.data,Ze=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Bt=se.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Be=0;Be<J.locationSize;Be++)m(J.location+Be,we.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Be=0;Be<J.locationSize;Be++)p(J.location+Be);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Be=0;Be<J.locationSize;Be++)y(J.location+Be,Ae/J.locationSize,ue,_e,Ze*Te,(Bt+Ae/J.locationSize*Be)*Te,ze)}else{if(se.isInstancedBufferAttribute){for(let we=0;we<J.locationSize;we++)m(J.location+we,se.meshPerAttribute);I.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let we=0;we<J.locationSize;we++)p(J.location+we);n.bindBuffer(n.ARRAY_BUFFER,G);for(let we=0;we<J.locationSize;we++)y(J.location+we,Ae/J.locationSize,ue,_e,Ae*Te,Ae/J.locationSize*we*Te,ze)}}else if(z!==void 0){const _e=z[ie];if(_e!==void 0)switch(_e.length){case 2:n.vertexAttrib2fv(J.location,_e);break;case 3:n.vertexAttrib3fv(J.location,_e);break;case 4:n.vertexAttrib4fv(J.location,_e);break;default:n.vertexAttrib1fv(J.location,_e)}}}}M()}function E(){P();for(const I in i){const F=i[I];for(const N in F){const H=F[N];for(const X in H){const te=H[X];for(const z in te)u(te[z].object),delete te[z];delete H[X]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;const F=i[I.id];for(const N in F){const H=F[N];for(const X in H){const te=H[X];for(const z in te)u(te[z].object),delete te[z];delete H[X]}}delete i[I.id]}function v(I){for(const F in i){const N=i[F];for(const H in N){const X=N[H];if(X[I.id]===void 0)continue;const te=X[I.id];for(const z in te)u(te[z].object),delete te[z];delete X[I.id]}}}function S(I){for(const F in i){const N=i[F],H=I.isInstancedMesh===!0?I.id:0,X=N[H];if(X!==void 0){for(const te in X){const z=X[te];for(const ie in z)u(z[ie].object),delete z[ie];delete X[te]}delete N[H],Object.keys(N).length===0&&delete i[F]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function zg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function kg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ai&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const S=v===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==An&&v!==On&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:b,maxSamples:E,samples:w}}function Bg(n){const e=this;let t=null,i=0,s=!1,r=!1;const o=new Hi,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const g=h.length!==0||f||i!==0||s;return s=f,i=h.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,g){const x=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{const M=r?0:i,y=M*4;let b=m.clippingState||null;l.value=b,b=u(x,f,y,g);for(let E=0;E!==y;++E)b[E]=t[E];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,g,x){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,x!==!0||p===null){const m=g+_*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,b=g;y!==_;++y,b+=4)o.copy(h[y]).applyMatrix4(M,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}const zu=256,Gg=3,Hg=20,gh=256,xh=16,Vg=3,Wg=new R,Xg=new Ue;class Zo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ph(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:o=256,position:a=Wg}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Xg));const p=new xc(i,s,u);return p.position.copy(a),p.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=x,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zu,Ol(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===us?this._setSize(e.image.length===0?zu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=$o(e,!1,!1),i=Math.log2(e)-Gg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=$o(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qg(),this._integrationMaterial=Yg());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xh);for(let o=0;o<=i;o++){const a=Zo.lodToRoughness(o,i);if(o>i-Vg)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(gh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Kg());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}}function qg(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gh}u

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
	`)}function Yg(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xh}},`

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
	`)}function Kg(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hg}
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
	`)}function $g(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?o(f):r(f)}function r(f){if(f&&f.isTexture){const g=f.mapping;if(g===Io||g===Do)if(e.has(f)){const x=e.get(f).texture;return a(x,f.mapping)}else{const x=f.image;if(x&&x.height>0){const _=new vc(x.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const g=f.mapping,x=g===Io||g===Do,_=g===qi||g===us;if(x||_){let p=t.get(f);const m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Zo(n)),p=x?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{const M=f.image;return x&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Zo(n)),p=x?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",u),p.texture):null}}}return f}function a(f,g){return g===Io?f.mapping=qi:g===Do&&(f.mapping=us),f}function l(f){let g=0;const x=6;for(let _=0;_<x;_++)f[_]!==void 0&&g++;return g===x}function c(f){const g=f.target;g.removeEventListener("dispose",c);const x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function u(f){const g=f.target;g.removeEventListener("dispose",u);const x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Zg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Ei("WebGLRenderer: "+i+" extension not supported."),s}}}function Jg(n,e,t,i){const s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);const _=r.get(x);_&&(e.remove(_),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(x){const _=x.attributes;for(const p in _)e.update(_[p],n.ARRAY_BUFFER)}function h(x){const _=x.index,p=x.attributes.position;let m=0;if(p===void 0)return;const M=_!==null?_.count:p.count-1,y=p.count>=65535?qf:Xf,b=new y(Math.ceil(M/3)*6,1),E=b.array;if(_!==null){const v=_.array;m=_.version;for(let S=0,P=0;S<M;S+=3){const C=v[S+0],I=v[S+1],F=v[S+2];E[P++]=C,E[P++]=I,E[P++]=I,E[P++]=F,E[P++]=F,E[P++]=C}}else{m=p.version;for(let v=0,S=0;v<M;v+=3){const P=v+0,C=v+1,I=v+2;E[S++]=P,E[S++]=C,E[S++]=C,E[S++]=I,E[S++]=I,E[S++]=P}}b.version=m;const w=r.get(x);w&&e.remove(w),r.set(x,b)}function f(x){const _=r.get(x);if(_){const p=x.index;p!==null&&_.version<p.version&&h(x)}else h(x);return r.get(x)}function g(){for(const x in s){const _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function Qg(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function c(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,h*o,g),t.update(f,i,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,g);let _=0;for(let p=0;p<g;p++)_+=f[p];t.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function jg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ex(n,e,t){const i=new WeakMap,s=new wt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let C=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var g=C;f!==void 0&&f.texture.dispose();const x=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let b=0;x===!0&&(b=1),_===!0&&(b=2),p===!0&&(b=3);let E=a.attributes.position.count*b,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*w*4*h),S=new Hf(v,E,w,h);S.type=On,S.needsUpdate=!0;const P=b*4;for(let I=0;I<h;I++){const F=m[I],N=M[I],H=y[I],X=E*w*4*I;for(let te=0;te<F.count;te++){const z=te*P;x===!0&&(s.fromBufferAttribute(F,te),v[X+z+0]=s.x,v[X+z+1]=s.y,v[X+z+2]=s.z,v[X+z+3]=0),_===!0&&(s.fromBufferAttribute(N,te),v[X+z+4]=s.x,v[X+z+5]=s.y,v[X+z+6]=s.z,v[X+z+7]=0),p===!0&&(s.fromBufferAttribute(H,te),v[X+z+8]=s.x,v[X+z+9]=s.y,v[X+z+10]=s.z,v[X+z+11]=H.itemSize===4?s.w:1)}}f={count:h,texture:S,size:new Me(E,w)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let x=0;for(let p=0;p<c.length;p++)x+=c[p];const _=a.morphTargetsRelative?1:1-x;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function tx(n,e,t,i,s){let r=new WeakMap;function o(c){const u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return f}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const nx={[yf]:"LINEAR_TONE_MAPPING",[bf]:"REINHARD_TONE_MAPPING",[wf]:"CINEON_TONE_MAPPING",[ec]:"ACES_FILMIC_TONE_MAPPING",[Tf]:"AGX_TONE_MAPPING",[Af]:"NEUTRAL_TONE_MAPPING",[Ef]:"CUSTOM_TONE_MAPPING"};function ix(n,e,t,i,s,r){const o=new li(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Kt;u.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ut([0,2,0,0,2,0],2));const h=new V0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new re(u,h),g=new hh(-1,1,1,-1,0,1);let x=null,_=null,p=!1,m,M=null,y=[],b=!1,E=performance.now();this.setSize=function(w,v){o.setSize(w,v),a!==null&&a.setSize(w,v),l!==null&&l.setSize(w,v);for(let S=0;S<y.length;S++){const P=y[S];P.setSize&&P.setSize(w,v)}},this.setEffects=function(w){y=w,b=y.length>0&&y[0].isRenderPass===!0;const v=o.width,S=o.height;y.length>0&&a===null&&(a=new li(v,S,{type:ui,depthBuffer:!1,stencilBuffer:!1}),l=new li(v,S,{type:ui,depthBuffer:!1,stencilBuffer:!1}));const P=s===!0&&y.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Ks(v,S),r===!0&&(c.format=Si,c.type=Ys)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<y.length;C++){const I=y[C];I.setSize&&I.setSize(v,S),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(w,v){if(p||w.toneMapping===Ai&&y.length===0)return!1;if(M=v,v!==null){const S=v.width,P=v.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return b===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,p=!0;const v=performance.now(),S=(v-E)/1e3;E=v;let P=o,C=a;for(let I=0;I<y.length;I++){const F=y[I];F.enabled!==!1&&(F.render(w,C,P,S),F.needsSwap!==!1&&(P=C,C=C===a?l:a))}if(x!==w.outputColorSpace||_!==w.toneMapping){x=w.outputColorSpace,_=w.toneMapping,h.defines={},ct.getTransfer(x)===mt&&(h.defines.SRGB_TRANSFER="");const I=nx[_];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(M),w.render(f,g),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}const vh=new dn,_h=new Ks(1,1),Mh=new jf(1),Sh=new Hf,yh=new Bd,bh=new Qf,ku=[],Bu=[],Gu=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);function sr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=ku[s];if(r===void 0&&(r=new Float32Array(s),ku[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ra(n,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function lx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;Vu.set(i),n.uniformMatrix2fv(this.addr,!1,Vu),Zt(t,i)}}function cx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;Hu.set(i),n.uniformMatrix3fv(this.addr,!1,Hu),Zt(t,i)}}function ux(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,i))return;Gu.set(i),n.uniformMatrix4fv(this.addr,!1,Gu),Zt(t,i)}}function fx(n,e){const t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function dx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function px(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function mx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function xx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function vx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function oa(n){return n.version===0&&(n.compareFunction=Of,n.needsUpdate=!0),n}function _x(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oa(_h):r=vh,t.setTexture2D(e||r,s)}function Mx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||yh,s)}function Sx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oa(Mh):r=bh,t.setTextureCube(e||r,s)}function yx(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Sh,s)}function bx(n){switch(n){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return hx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return yx}}function wx(n,e){n.uniform1fv(this.addr,e)}function Ex(n,e){const t=sr(e,this.size,2);n.uniform2fv(this.addr,t)}function Tx(n,e){const t=sr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ax(n,e){const t=sr(e,this.size,4);n.uniform4fv(this.addr,t)}function Rx(n,e){const t=sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Cx(n,e){const t=sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Px(n,e){const t=sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Lx(n,e){n.uniform1iv(this.addr,e)}function Ix(n,e){n.uniform2iv(this.addr,e)}function Dx(n,e){n.uniform3iv(this.addr,e)}function Nx(n,e){n.uniform4iv(this.addr,e)}function Ux(n,e){n.uniform1uiv(this.addr,e)}function Fx(n,e){n.uniform2uiv(this.addr,e)}function Ox(n,e){n.uniform3uiv(this.addr,e)}function zx(n,e){n.uniform4uiv(this.addr,e)}function kx(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=oa(_h):o=vh;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Bx(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||yh,r[o])}function Gx(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=oa(Mh):o=bh;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Hx(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);$t(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Sh,r[o])}function Vx(n){switch(n){case 5126:return wx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Ix;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return Ox;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}class Wx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bx(t.type)}}class Xx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vx(t.type)}}class qx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],i)}}}const Ya=/(\w+)(\])?(\[|\.)?/g;function Wu(n,e){n.seq.push(e),n.map[e.id]=e}function Yx(n,e,t){const i=n.name,s=i.length;for(Ya.lastIndex=0;;){const r=Ya.exec(i),o=Ya.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Wu(t,c===void 0?new Wx(a,n,e):new Xx(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new qx(a),Wu(t,h)),t=h}}}class zo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Yx(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&i.push(o)}return i}}function Xu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Kx=37297;let $x=0;function Zx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const qu=new $e;function Jx(n){ct._getMatrix(qu,ct.workingColorSpace,n);const e=`mat3( ${qu.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(n)){case Vo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Zx(n.getShaderSource(e),a)}else return r}function Qx(n,e){const t=Jx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const jx={[yf]:"Linear",[bf]:"Reinhard",[wf]:"Cineon",[ec]:"ACESFilmic",[Tf]:"AgX",[Af]:"Neutral",[Ef]:"Custom"};function ev(n,e){const t=jx[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ro=new R;function tv(){ct.getLuminanceCoefficients(Ro);const n=Ro.x.toFixed(4),e=Ro.y.toFixed(4),t=Ro.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function iv(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sv(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function wr(n){return n!==""}function Ku(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $u(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(n){return n.replace(rv,ov)}function ov(n,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Bl(t)}const av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(n){return n.replace(av,lv)}function lv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const cv={[Er]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function uv(n){return cv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const fv={[us]:"ENVMAP_MODE_REFRACTION"};function hv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const dv={[Sf]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function pv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dv[n.combine]||"ENVMAP_BLENDING_NONE"}function mv(n,e,t,i){const s=n.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=uv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hv(t),h=pv(t),f=nv(t),g=iv(r),x=s.createProgram();let _,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(wr).join(`
`),p.length>0&&(p+=`
`)):(_=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),p=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?et.tonemapping_pars_fragment:"",t.toneMapping!==Ai?ev("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Qx("linearToOutputTexel",t.outputColorSpace),tv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),o=Bl(o),o=Ku(o,t),o=$u(o,t),a=Bl(a),a=Ku(a,t),a=$u(a,t),o=Zu(o),a=Zu(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=m+_+o,y=m+p+a,b=Xu(s,s.VERTEX_SHADER,M),E=Xu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(C){if(n.debug.checkShaderErrors){const I=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(E)||"",H=I.trim(),X=F.trim(),te=N.trim();let z=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,E);else{const J=Yu(s,b,"vertex"),se=Yu(s,E,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+J+`
`+se)}else H!==""?Xe("WebGLProgram: Program Info Log:",H):(X===""||te==="")&&(ie=!1);ie&&(C.diagnostics={runnable:z,programLog:H,vertexShader:{log:X,prefix:_},fragmentShader:{log:te,prefix:p}})}s.deleteShader(b),s.deleteShader(E),v=new zo(s,x),S=sv(s,x)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,Kx)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$x++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}let gv=0;class xv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new vv(e),t.set(e,i)),i}}class vv{constructor(e){this.id=gv++,this.code=e,this.usedTimes=0}}function _v(n){return n===fs||n===Bo||n===Go}function Mv(n,e,t,i,s,r){const o=new Vf,a=new xv,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,S,P,C,I,F){const N=C.fog,H=I.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,te=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||X,te),ie=f[v.type];let J=i.precision;v.precision!==null&&(J=i.getMaxPrecision(v.precision),J!==v.precision&&Xe("WebGLProgram.getParameters:",v.precision,"not supported, using",J,"instead."));const se=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_e=se!==void 0?se.length:0;let Ae=0;H.morphAttributes.position!==void 0&&(Ae=1),H.morphAttributes.normal!==void 0&&(Ae=2),H.morphAttributes.color!==void 0&&(Ae=3);let Je,G,ue,Te;if(ie){const ye=oi[ie];Je=ye.vertexShader,G=ye.fragmentShader}else{Je=v.vertexShader,G=v.fragmentShader;const ye=a.getVertexShaderStage(v),je=a.getFragmentShaderStage(v);a.update(v,ye,je),ue=ye.id,Te=je.id}const ze=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Ze=I.isInstancedMesh===!0,Bt=I.isBatchedMesh===!0,Be=!!v.map,pt=!!v.matcap,Tt=!!z,ot=Tt&&z.isPMREMTexture===!0,nn=!!v.aoMap,Nt=!!v.lightMap,Ln=!!v.bumpMap&&v.wireframe===!1,At=!!v.normalMap,Hn=!!v.displacementMap,sn=!!v.emissiveMap,bn=!!v.metalnessMap,In=!!v.roughnessMap,Dn=v.anisotropy>0,O=v.clearcoat>0,Nn=v.diffuseRoughness>0,Rt=v.dispersion>0,Ct=v.retroreflectivity>0,pe=v.iridescence>0,Wt=v.sheen>0,Ge=v.transmission>0,Ke=Dn&&!!v.anisotropyMap,L=O&&!!v.clearcoatMap,T=O&&!!v.clearcoatNormalMap,k=O&&!!v.clearcoatRoughnessMap,oe=Nn&&!!v.diffuseRoughnessMap,ne=pe&&!!v.iridescenceMap,fe=pe&&!!v.iridescenceThicknessMap,me=Wt&&!!v.sheenColorMap,j=Wt&&!!v.sheenRoughnessMap,ee=!!v.specularMap,de=!!v.specularColorMap,Re=!!v.specularIntensityMap,D=Ge&&!!v.transmissionMap,Q=Ge&&!!v.thicknessMap,ae=!!v.gradientMap,ce=!!v.alphaMap,ve=v.alphaTest>0,Se=!!v.alphaHash,He=!!v.extensions;let le=Ai;v.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(le=n.toneMapping);const Qe=ot?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ne={shaderID:ie,shaderType:v.type,shaderName:v.name,vertexShader:Je,fragmentShader:G,defines:v.defines,customVertexShaderID:ue,customFragmentShaderID:Te,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:J,batching:Bt,batchingColor:Bt&&I._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&I.instanceColor!==null,instancingMorph:Ze&&I.morphTexture!==null,outputColorSpace:ze===null?n.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Be,matcap:pt,envMap:Tt,envMapMode:Tt&&z.mapping,envMapPMREM:ot,envMapMaxLod:ot?Qe.length-1:null,envMapSize:ot?Qe[0].width:null,aoMap:nn,lightMap:Nt,bumpMap:Ln,normalMap:At,displacementMap:Hn,emissiveMap:sn,normalMapObjectSpace:At&&v.normalMapType===yd,normalMapTangentSpace:At&&v.normalMapType===Ul,packedNormalMap:At&&v.normalMapType===Ul&&_v(v.normalMap.format),metalnessMap:bn,roughnessMap:In,anisotropy:Dn,anisotropyMap:Ke,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:k,diffuseRoughness:Nn,diffuseRoughnessMap:oe,dispersion:Rt,retroreflection:Ct,iridescence:pe,iridescenceMap:ne,iridescenceThicknessMap:fe,sheen:Wt,sheenColorMap:me,sheenRoughnessMap:j,specularMap:ee,specularColorMap:de,specularIntensityMap:Re,transmission:Ge,transmissionMap:D,thicknessMap:Q,gradientMap:ae,opaque:v.transparent===!1&&v.blending===Tr&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:Se,combine:v.combine,mapUv:Be&&g(v.map.channel),aoMapUv:nn&&g(v.aoMap.channel),lightMapUv:Nt&&g(v.lightMap.channel),bumpMapUv:Ln&&g(v.bumpMap.channel),normalMapUv:At&&g(v.normalMap.channel),displacementMapUv:Hn&&g(v.displacementMap.channel),emissiveMapUv:sn&&g(v.emissiveMap.channel),metalnessMapUv:bn&&g(v.metalnessMap.channel),roughnessMapUv:In&&g(v.roughnessMap.channel),anisotropyMapUv:Ke&&g(v.anisotropyMap.channel),clearcoatMapUv:L&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(v.sheenRoughnessMap.channel),specularMapUv:ee&&g(v.specularMap.channel),specularColorMapUv:de&&g(v.specularColorMap.channel),specularIntensityMapUv:Re&&g(v.specularIntensityMap.channel),transmissionMapUv:D&&g(v.transmissionMap.channel),thicknessMapUv:Q&&g(v.thicknessMap.channel),alphaMapUv:ce&&g(v.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(At||Dn),vertexNormals:!!H.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Be||ce),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||H.attributes.normal===void 0&&At===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ae,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Be&&v.map.isVideoTexture===!0&&ct.getTransfer(v.map.colorSpace)===mt,decodeVideoTextureEmissive:sn&&v.emissiveMap.isVideoTexture===!0&&ct.getTransfer(v.emissiveMap.colorSpace)===mt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pt,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:He&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&v.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function _(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function M(v){const S=f[v.type];let P;if(S){const C=oi[S];P=B0.clone(C.uniforms)}else P=v.uniforms;return P}function y(v,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new mv(n,S,v,s),c.push(P),u.set(S,P)),P}function b(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:M,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:w}}function Sv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function yv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Qu(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ju(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function a(f,g,x,_,p,m){let M=n[e];return M===void 0?(M={id:f.id,object:f,geometry:g,material:x,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:p,group:m},n[e]=M):(M.id=f.id,M.object=f,M.geometry=g,M.material=x,M.materialVariant=o(f),M.groupOrder=_,M.renderOrder=f.renderOrder,M.z=p,M.group=m),e++,M}function l(f,g,x,_,p,m,M){M.reversedDepth===!0&&(p=-p);const y=a(f,g,x,_,p,m);x.transmission>0?i.push(y):x.transparent===!0?s.push(y):t.push(y)}function c(f,g,x,_,p,m){const M=a(f,g,x,_,p,m);x.transmission>0?i.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function u(f,g){t.length>1&&t.sort(f||yv),i.length>1&&i.sort(g||Qu),s.length>1&&s.sort(g||Qu)}function h(){for(let f=e,g=n.length;f<g;f++){const x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function bv(){let n=new WeakMap;function e(i,s){const r=n.get(i);let o;return r===void 0?(o=new ju,n.set(i,[o])):s>=r.length?(o=new ju,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Ue};break;case"SpotLight":t={position:new R,direction:new R,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new R,halfWidth:new R,halfHeight:new R};break}return n[e.id]=t,t}}}function Ev(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Tv=0;function Av(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rv(n){const e=new wv,t=Ev(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new R,r=new xt,o=new xt;function a(c){let u=0,h=0,f=0,g=0,x=0,_=0,p=0,m=0,M=0,y=0,b=0,E=0,w=0,v=0,S=0,P=0;c.sort(Av);for(let I=0,F=c.length;I<F;I++){const N=c[I],H=N.color,X=N.intensity,te=N.distance;let z=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===fs?z=N.shadow.map.texture:z=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=H.r*X,h+=H.g*X,f+=H.b*X;else if(N.isSunLight){const ie=e.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const J=N.shadow,se=t.get(N);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[x]=se,i.sunShadowMap[x]=z;const _e=J.getViewportCount();for(let Ae=0;Ae<_e;Ae++)i.sunShadowMatrix[_+Ae]=J.getMatrix(Ae),i.sunShadowCascade[_+Ae]=J._cascadeData[Ae];_+=_e,x++}i.sun[g]=ie,g++}else if(N.isDirectionalLight){const ie=e.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const J=N.shadow,se=t.get(N);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.directionalShadow[p]=se,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=N.shadow.matrix,E++}i.directional[p]=ie,p++}else if(N.isSpotLight){const ie=e.get(N);ie.position.setFromMatrixPosition(N.matrixWorld),ie.color.copy(H).multiplyScalar(X),ie.distance=te,ie.coneCos=Math.cos(N.angle),ie.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ie.decay=N.decay,i.spot[M]=ie;const J=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,J.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[M]=J.matrix,N.castShadow){const se=t.get(N);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.spotShadow[M]=se,i.spotShadowMap[M]=z,v++}M++}else if(N.isRectAreaLight){const ie=e.get(N);ie.color.copy(H).multiplyScalar(X),ie.halfWidth.set(N.width*.5,0,0),ie.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=ie,y++}else if(N.isPointLight){const ie=e.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity),ie.distance=N.distance,ie.decay=N.decay,N.castShadow){const J=N.shadow,se=t.get(N);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,se.shadowCameraNear=J.camera.near,se.shadowCameraFar=J.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=N.shadow.matrix,w++}i.point[m]=ie,m++}else if(N.isHemisphereLight){const ie=e.get(N);ie.skyColor.copy(N.color).multiplyScalar(X),ie.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[b]=ie,b++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.sunLength!==g||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==y||C.hemiLength!==b||C.numSunShadows!==x||C.numDirectionalShadows!==E||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==S)&&(i.sun.length=g,i.directional.length=p,i.spot.length=M,i.rectArea.length=y,i.point.length=m,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,C.sunLength=g,C.directionalLength=p,C.pointLength=m,C.spotLength=M,C.rectAreaLength=y,C.hemiLength=b,C.numSunShadows=x,C.numDirectionalShadows=E,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=S,i.version=Tv++)}function l(c,u){let h=0,f=0,g=0,x=0,_=0,p=0;const m=u.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){const b=c[M];if(b.isSunLight){const E=i.sun[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(m),h++}else if(b.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(b.isSpotLight){const E=i.spot[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),x++}else if(b.isRectAreaLight){const E=i.rectArea[_];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){const E=i.point[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(m),g++}else if(b.isHemisphereLight){const E=i.hemi[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function ef(n){const e=new Rv(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cv(n){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new ef(n),e.set(s,[a])):r>=o.length?(a=new ef(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Iv=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Dv=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],tf=new xt,Mr=new R,Ka=new R;function Nv(n,e,t){let i=new Or;const s=new Me,r=new Me,o=new wt,a=new W0,l=new X0,c={},u=t.maxTextureSize,h={[cs]:vn,[vn]:cs,[Pt]:Pt},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Pv,fragmentShader:Lv}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const x=new Kt;x.setAttribute("position",new Ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let m=this.type;this.render=function(w,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===jh&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);const P=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Vs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const N=m!==this.type;N&&v.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(X=>X.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,X=w.length;H<X;H++){const te=w[H],z=te.shadow;if(z===void 0){Xe("WebGLShadowMap:",te,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const ie=z.getFrameExtents();s.multiply(ie),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,z.mapSize.y=r.y));const J=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=J,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===yr){if(te.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new li(s.x,s.y,{format:fs,type:ui,minFilter:yn,magFilter:yn,generateMipmaps:!1}),z.map.texture.name=te.name+".shadowMap",z.map.depthTexture=new Ks(s.x,s.y,On),z.map.depthTexture.name=te.name+".shadowMapDepth",z.map.depthTexture.format=Li,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ft,z.map.depthTexture.magFilter=Ft}else te.isPointLight?(z.map=new vc(s.x),z.map.depthTexture=new jf(s.x,ci)):(z.map=new li(s.x,s.y),z.map.depthTexture=new Ks(s.x,s.y,ci)),z.map.depthTexture.name=te.name+".shadowMap",z.map.depthTexture.format=Li,this.type===Er?(z.map.depthTexture.compareFunction=J?Ff:Uf,z.map.depthTexture.minFilter=yn,z.map.depthTexture.magFilter=yn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ft,z.map.depthTexture.magFilter=Ft);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);const se=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();te.isPointLight!==!0&&z.updateMatrices(te,S);const _e=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let Ae=0;Ae<se;Ae++){const Je=z.getCamera(Ae);if(te.isPointLight){const G=z.camera,ue=z.matrix,Te=te.distance||G.far;Te!==G.far&&(G.far=Te,G.updateProjectionMatrix()),Mr.setFromMatrixPosition(te.matrixWorld),G.position.copy(Mr),Ka.copy(G.position),Ka.add(Iv[Ae]),G.up.copy(Dv[Ae]),G.lookAt(Ka),G.updateMatrixWorld(),ue.makeTranslation(-Mr.x,-Mr.y,-Mr.z),tf.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),z._frustum.setFromProjectionMatrix(tf,G.coordinateSystem,G.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(z.map),n.clear());const G=z.getViewport(Ae);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),F.viewport(o)}i=z.getFrustum(Ae),b(v,S,Je,te,_e,this.type)}z.isPointLightShadow!==!0&&this.type===yr&&M(z,S),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(P,C,I)};function M(w,v){const S=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new li(s.x,s.y,{format:fs,type:ui}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,S,f,_,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,S,g,_,null)}function y(w,v,S,P){let C=null;const I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const F=C.uuid,N=v.uuid;let H=c[F];H===void 0&&(H={},c[F]=H);let X=H[N];X===void 0&&(X=C.clone(),H[N]=X,v.addEventListener("dispose",E)),C=X}if(C.visible=v.visible,C.wireframe=v.wireframe,P===yr?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:h[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const F=n.properties.get(C);F.light=S}return C}function b(w,v,S,P,C,I){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===yr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const H=e.update(w),X=w.material;if(Array.isArray(X)){const te=H.groups;for(let z=0,ie=te.length;z<ie;z++){const J=te[z],se=X[J.materialIndex];if(se&&se.visible){const _e=y(w,se,P,I);w.onBeforeShadow(n,w,v,S,H,_e,J),n.renderBufferDirect(S,null,H,_e,w,J),w.onAfterShadow(n,w,v,S,H,_e,J)}}}else if(X.visible){const te=y(w,X,P,I);w.onBeforeShadow(n,w,v,S,H,te,null),n.renderBufferDirect(S,null,H,te,w,null),w.onAfterShadow(n,w,v,S,H,te,null)}}const N=w.children;for(let H=0,X=N.length;H<X;H++)b(N[H],v,S,P,C,I)}function E(w){w.target.removeEventListener("dispose",E);for(const S in c){const P=c[S],C=w.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Uv(n,e){function t(){let D=!1;const Q=new wt;let ae=null;const ce=new wt(0,0,0,0);return{setMask:function(ve){ae!==ve&&!D&&(n.colorMask(ve,ve,ve,ve),ae=ve)},setLocked:function(ve){D=ve},setClear:function(ve,Se,He,le,Qe){Qe===!0&&(ve*=le,Se*=le,He*=le),Q.set(ve,Se,He,le),ce.equals(Q)===!1&&(n.clearColor(ve,Se,He,le),ce.copy(Q))},reset:function(){D=!1,ae=null,ce.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,ae=null,ce=null,ve=null;return{setReversed:function(Se){if(Q!==Se){const He=e.get("EXT_clip_control");Se?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Q=Se;const le=ve;ve=null,this.setClear(le)}},getReversed:function(){return Q},setTest:function(Se){Se?we(n.DEPTH_TEST):Ze(n.DEPTH_TEST)},setMask:function(Se){ae!==Se&&!D&&(n.depthMask(Se),ae=Se)},setFunc:function(Se){if(Q&&(Se=Dd[Se]),ce!==Se){switch(Se){case Ja:n.depthFunc(n.NEVER);break;case Qa:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case Dr:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case nl:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Se}},setLocked:function(Se){D=Se},setClear:function(Se){ve!==Se&&(ve=Se,Q&&(Se=1-Se),n.clearDepth(Se))},reset:function(){D=!1,ae=null,ce=null,ve=null,Q=!1}}}function s(){let D=!1,Q=null,ae=null,ce=null,ve=null,Se=null,He=null,le=null,Qe=null;return{setTest:function(Ne){D||(Ne?we(n.STENCIL_TEST):Ze(n.STENCIL_TEST))},setMask:function(Ne){Q!==Ne&&!D&&(n.stencilMask(Ne),Q=Ne)},setFunc:function(Ne,ye,je){(ae!==Ne||ce!==ye||ve!==je)&&(n.stencilFunc(Ne,ye,je),ae=Ne,ce=ye,ve=je)},setOp:function(Ne,ye,je){(Se!==Ne||He!==ye||le!==je)&&(n.stencilOp(Ne,ye,je),Se=Ne,He=ye,le=je)},setLocked:function(Ne){D=Ne},setClear:function(Ne){Qe!==Ne&&(n.clearStencil(Ne),Qe=Ne)},reset:function(){D=!1,Q=null,ae=null,ce=null,ve=null,Se=null,He=null,le=null,Qe=null}}}const r=new t,o=new i,a=new s;let l={};const c=new WeakMap;let u={},h={},f={},g=new WeakMap,x=[],_=null,p=!1,m=null,M=null,y=null,b=null,E=null,w=null,v=null,S=new Ue(0,0,0),P=0,C=!1,I=null,F=null,N=null,H=null,X=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,ie=0;const J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(J)[1]),z=ie>=1):J.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),z=ie>=2);let se=null,_e={};const Ae=n.getParameter(n.SCISSOR_BOX),Je=n.getParameter(n.VIEWPORT),G=new wt().fromArray(Ae),ue=new wt().fromArray(Je);function Te(D,Q,ae,ce){const ve=new Uint8Array(4),Se=n.createTexture();n.bindTexture(D,Se),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<ae;He++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,ce,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(Q+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return Se}const ze={};ze[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),ze[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ze[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),we(n.DEPTH_TEST),o.setFunc(Dr),At(!1),Hn(Wc),we(n.CULL_FACE),Nt(Vs);function we(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ze(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Bt(D,Q){return D===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===Q&&f[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),f[n.DRAW_FRAMEBUFFER]=Q,f[n.READ_FRAMEBUFFER]=Q,!0):f[D]===Q?!1:(n.bindFramebuffer(D,Q),f[D]=Q,!0)}function Be(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),f[D]||null}function pt(D,Q){let ae=x,ce=!1;if(D){ae=g.get(Q),ae===void 0&&(ae=[],g.set(Q,ae));const ve=D.textures;if(ae.length!==ve.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,He=ve.length;Se<He;Se++)ae[Se]=n.COLOR_ATTACHMENT0+Se;ae.length=ve.length,ce=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ce=!0);ce&&n.drawBuffers(ae)}function Tt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}const ot={[Fs]:n.FUNC_ADD,[td]:n.FUNC_SUBTRACT,[nd]:n.FUNC_REVERSE_SUBTRACT};ot[id]=n.MIN,ot[sd]=n.MAX;const nn={[rd]:n.ZERO,[od]:n.ONE,[ad]:n.SRC_COLOR,[_f]:n.SRC_ALPHA,[dd]:n.SRC_ALPHA_SATURATE,[fd]:n.DST_COLOR,[cd]:n.DST_ALPHA,[ld]:n.ONE_MINUS_SRC_COLOR,[Mf]:n.ONE_MINUS_SRC_ALPHA,[hd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[pd]:n.CONSTANT_COLOR,[md]:n.ONE_MINUS_CONSTANT_COLOR,[gd]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function Nt(D,Q,ae,ce,ve,Se,He,le,Qe,Ne){if(D===Vs){p===!0&&(Ze(n.BLEND),p=!1);return}if(p===!1&&(we(n.BLEND),p=!0),D!==ed){if(D!==m||Ne!==C){if((M!==Fs||E!==Fs)&&(n.blendEquation(n.FUNC_ADD),M=Fs,E=Fs),Ne)switch(D){case Tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xn:n.blendFunc(n.ONE,n.ONE);break;case Xc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ht("WebGLState: Invalid blending: ",D);break}else switch(D){case Tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",D);break}y=null,b=null,w=null,v=null,S.set(0,0,0),P=0,m=D,C=Ne}return}ve=ve||Q,Se=Se||ae,He=He||ce,(Q!==M||ve!==E)&&(n.blendEquationSeparate(ot[Q],ot[ve]),M=Q,E=ve),(ae!==y||ce!==b||Se!==w||He!==v)&&(n.blendFuncSeparate(nn[ae],nn[ce],nn[Se],nn[He]),y=ae,b=ce,w=Se,v=He),(le.equals(S)===!1||Qe!==P)&&(n.blendColor(le.r,le.g,le.b,Qe),S.copy(le),P=Qe),m=D,C=!1}function Ln(D,Q){D.side===Pt?Ze(n.CULL_FACE):we(n.CULL_FACE);let ae=D.side===vn;Q&&(ae=!ae),At(ae),D.blending===Tr&&D.transparent===!1?Nt(Vs):Nt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const ce=D.stencilWrite;a.setTest(ce),ce&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),bn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):Ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function Hn(D){D!==Jh?(we(n.CULL_FACE),D!==F&&(D===Wc?n.cullFace(n.BACK):D===Qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ze(n.CULL_FACE),F=D}function sn(D){D!==N&&(z&&n.lineWidth(D),N=D)}function bn(D,Q,ae){D?(we(n.POLYGON_OFFSET_FILL),(H!==Q||X!==ae)&&(H=Q,X=ae,o.getReversed()&&(Q=-Q,ae=-ae),n.polygonOffset(Q,ae))):Ze(n.POLYGON_OFFSET_FILL)}function In(D){D?we(n.SCISSOR_TEST):Ze(n.SCISSOR_TEST)}function Dn(D){D===void 0&&(D=n.TEXTURE0+te-1),se!==D&&(n.activeTexture(D),se=D)}function O(D,Q,ae){ae===void 0&&(se===null?ae=n.TEXTURE0+te-1:ae=se);let ce=_e[ae];ce===void 0&&(ce={type:void 0,texture:void 0},_e[ae]=ce),(ce.type!==D||ce.texture!==Q)&&(se!==ae&&(n.activeTexture(ae),se=ae),n.bindTexture(D,Q||ze[D]),ce.type=D,ce.texture=Q)}function Nn(){const D=_e[se];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Rt(){try{n.compressedTexImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function pe(){try{n.texSubImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function Wt(){try{n.texSubImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function Ke(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function L(){try{n.texStorage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function T(){try{n.texStorage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function k(){try{n.texImage2D(...arguments)}catch(D){ht("WebGLState:",D)}}function oe(){try{n.texImage3D(...arguments)}catch(D){ht("WebGLState:",D)}}function ne(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function fe(D,Q){h[D]!==Q&&(n.pixelStorei(D,Q),h[D]=Q)}function me(D){G.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),G.copy(D))}function j(D){ue.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ue.copy(D))}function ee(D,Q){let ae=c.get(Q);ae===void 0&&(ae=new WeakMap,c.set(Q,ae));let ce=ae.get(D);ce===void 0&&(ce=n.getUniformBlockIndex(Q,D.name),n.uniformBlockBinding(Q,ce,ce),ae.set(D,ce))}function de(D,Q,ae){const ve=c.get(Q).get(D);l[ve]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,ae),l[ve]=ae)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},se=null,_e={},f={},l={},g=new WeakMap,x=[],_=null,p=!1,m=null,M=null,y=null,b=null,E=null,w=null,v=null,S=new Ue(0,0,0),P=0,C=!1,I=null,F=null,N=null,H=null,X=null,G.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:we,disable:Ze,bindFramebuffer:Bt,getBoundFramebuffer:Be,drawBuffers:pt,useProgram:Tt,setBlending:Nt,setMaterial:Ln,setFlipSided:At,setCullFace:Hn,setLineWidth:sn,setPolygonOffset:bn,setScissorTest:In,activeTexture:Dn,bindTexture:O,unbindTexture:Nn,compressedTexImage2D:Rt,compressedTexImage3D:Ct,texImage2D:k,texImage3D:oe,pixelStorei:fe,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:de,texStorage2D:L,texStorage3D:T,texSubImage2D:pe,texSubImage3D:Wt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ke,scissor:me,viewport:j,reset:Re}}function Fv(n,e,t,i,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,u=new WeakMap,h=new Set;let f;const g=new WeakMap,x=new Set,_=new FinalizationRegistry(L=>x.delete(L));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return p?new OffscreenCanvas(L,T):Wo("canvas")}function M(L,T,k){let oe=1;const ne=Ke(L);if((ne.width>k||ne.height>k)&&(oe=k/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const fe=Math.floor(oe*ne.width),me=Math.floor(oe*ne.height);f===void 0&&(f=m(fe,me));const j=T?m(fe,me):f;return j.width=fe,j.height=me,j.getContext("2d").drawImage(L,0,0,fe,me),Xe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+fe+"x"+me+")."),j}else return"data"in L&&Xe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),L;return L}function y(L){return L.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){n.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(L,T,k,oe,ne,fe=!1){if(L!==null){if(n[L]!==void 0)return n[L];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let me;oe&&(me=e.get("EXT_texture_norm16"),me||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8),k===n.UNSIGNED_SHORT&&me&&(j=me.R16_EXT),k===n.SHORT&&me&&(j=me.R16_SNORM_EXT)),T===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),T===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8),k===n.UNSIGNED_SHORT&&me&&(j=me.RG16_EXT),k===n.SHORT&&me&&(j=me.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),T===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),T===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),T===n.RGB&&(k===n.UNSIGNED_SHORT&&me&&(j=me.RGB16_EXT),k===n.SHORT&&me&&(j=me.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),T===n.RGBA){const ee=fe?Vo:ct.getTransfer(ne);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=ee===mt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&me&&(j=me.RGBA16_EXT),k===n.SHORT&&me&&(j=me.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(L,T){let k;return L?T===null||T===ci||T===Ys?k=n.DEPTH24_STENCIL8:T===On?k=n.DEPTH32F_STENCIL8:T===Ur&&(k=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ci||T===Ys?k=n.DEPTH_COMPONENT24:T===On?k=n.DEPTH_COMPONENT32F:T===Ur&&(k=n.DEPTH_COMPONENT16),k}function S(L,T){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ft&&L.minFilter!==yn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function P(L){const T=new WeakRef(L);i.get(L).__ref=T,x.add(T),_.register(L,T,T)}function C(L){const T=i.get(L).__ref;T!==void 0&&(x.delete(T),_.unregister(T))}function I(L){N(L.target)}function F(L){H(L.target)}function N(L){L.removeEventListener("dispose",I),C(L),te(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&h.delete(L)}function H(L){L.removeEventListener("dispose",F),C(L),ie(L)}function X(){for(const L of x){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?H(T):N(T))}x.clear(),h.clear()}function te(L){const T=i.get(L);if(T.__webglInit===void 0)return;const k=L.source,oe=g.get(k);if(oe){const ne=oe[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&z(L),Object.keys(oe).length===0&&g.delete(k)}i.remove(L)}function z(L){const T=i.get(L);n.deleteTexture(T.__webglTexture);const k=L.source,oe=g.get(k);delete oe[T.__cacheKey],o.memory.textures--}function ie(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const k=L.depthTexture;if(k&&k.renderTarget===L&&N(k),L.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(T.__webglFramebuffer[ne]))for(let fe=0;fe<T.__webglFramebuffer[ne].length;fe++)n.deleteFramebuffer(T.__webglFramebuffer[ne][fe]);else n.deleteFramebuffer(T.__webglFramebuffer[ne]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ne])}else{if(Array.isArray(T.__webglFramebuffer))for(let ne=0;ne<T.__webglFramebuffer.length;ne++)n.deleteFramebuffer(T.__webglFramebuffer[ne]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ne=0;ne<T.__webglColorRenderbuffer.length;ne++)T.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ne]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const oe=L.textures;for(let ne=0,fe=oe.length;ne<fe;ne++){const me=i.get(oe[ne]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),o.memory.textures--),i.remove(oe[ne])}i.remove(L)}let J=0;function se(){J=0}function _e(){return J}function Ae(L){J=L}function Je(){const L=J;return L>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,L}function G(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ue(L,T){const k=i.get(L);if(L.isVideoTexture&&Wt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&k.__version!==L.version){const oe=L.image;if(oe===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(k,L,T);return}}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+T)}function Te(L,T){const k=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){Nt(k,L,T);return}else L.isExternalTexture&&(k.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+T)}function ze(L,T){const k=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&k.__version!==L.version){Nt(k,L,T);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+T)}function we(L,T){const k=i.get(L);if(L.version>0&&k.__version!==L.version){Ln(k,L,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+T)}const Ze={[Nr]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},Bt={[Ft]:n.NEAREST,[pa]:n.NEAREST_MIPMAP_NEAREST,[Yc]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[Md]:n.LINEAR_MIPMAP_NEAREST,[qs]:n.LINEAR_MIPMAP_LINEAR},Be={[wd]:n.NEVER,[Of]:n.ALWAYS,[Ed]:n.LESS,[Uf]:n.LEQUAL,[Td]:n.EQUAL,[Ff]:n.GEQUAL,[Ad]:n.GREATER,[Rd]:n.NOTEQUAL};function pt(L,T){let k=T.magFilter,oe=T.minFilter;if(T.type===On&&T.format!==Li&&T.format!==Si&&e.has("OES_texture_float_linear")===!1&&((k!==Ft||oe!==Ft&&oe!==pa)&&Ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Ft,oe=oe!==Ft&&oe!==yn&&T.mipmaps.length>0?pa:Ft),n.texParameteri(L,n.TEXTURE_WRAP_S,Ze[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ze[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ze[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Bt[k]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Bt[oe]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ft||T.minFilter!==Yc&&T.minFilter!==qs||T.type===On&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Tt(L,T){let k=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I),P(T));const oe=T.source;let ne=g.get(oe);ne===void 0&&(ne={},g.set(oe,ne));const fe=G(T);if(fe!==L.__cacheKey){ne[fe]===void 0&&(ne[fe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ne[fe].usedTimes++;const me=ne[L.__cacheKey];me!==void 0&&(ne[L.__cacheKey].usedTimes--,me.usedTimes===0&&z(T)),L.__cacheKey=fe,L.__webglTexture=ne[fe].texture}return k}function ot(L,T,k){return Math.floor(Math.floor(L/k)/T)}function nn(L,T,k,oe){const fe=L.updateRanges;if(fe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,k,oe,T.data);else{fe.sort((Re,D)=>Re.start-D.start);let me=0;for(let Re=1;Re<fe.length;Re++){const D=fe[me],Q=fe[Re],ae=D.start+D.count,ce=ot(Q.start,T.width,4),ve=ot(D.start,T.width,4);Q.start<=ae+1&&ce===ve&&ot(Q.start+Q.count-1,T.width,4)===ce?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++me,fe[me]=Q)}fe.length=me+1;const j=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),de=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Re=0,D=fe.length;Re<D;Re++){const Q=fe[Re],ae=Math.floor(Q.start/4),ce=Math.ceil(Q.count/4),ve=ae%T.width,Se=Math.floor(ae/T.width),He=ce,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,ve,Se,He,le,k,oe,T.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function Nt(L,T,k){let oe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=n.TEXTURE_3D);const ne=Tt(L,T),fe=T.source;t.bindTexture(oe,L.__webglTexture,n.TEXTURE0+k);const me=i.get(fe);if(fe.version!==me.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const le=ct.getPrimaries(ct.workingColorSpace),Qe=T.colorSpace===Wi?null:ct.getPrimaries(T.colorSpace),Ne=T.colorSpace===Wi||le===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ee=M(T.image,!1,s.maxTextureSize);ee=Ge(T,ee);const de=r.convert(T.format,T.colorSpace),Re=r.convert(T.type);let D=w(T.internalFormat,de,Re,T.normalized,T.colorSpace,T.isVideoTexture);pt(oe,T);let Q;const ae=T.mipmaps,ce=T.isVideoTexture!==!0,ve=me.__version===void 0||ne===!0,Se=fe.dataReady,He=S(T,ee);if(T.isDepthTexture)D=v(T.format===Si,T.type),ve&&(ce?t.texStorage2D(n.TEXTURE_2D,1,D,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,D,ee.width,ee.height,0,de,Re,null));else if(T.isDataTexture)if(ae.length>0){ce&&ve&&t.texStorage2D(n.TEXTURE_2D,He,D,ae[0].width,ae[0].height);for(let le=0,Qe=ae.length;le<Qe;le++)Q=ae[le],ce?Se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,de,Re,Q.data):t.texImage2D(n.TEXTURE_2D,le,D,Q.width,Q.height,0,de,Re,Q.data);T.generateMipmaps=!1}else ce?(ve&&t.texStorage2D(n.TEXTURE_2D,He,D,ee.width,ee.height),Se&&nn(T,ee,de,Re)):t.texImage2D(n.TEXTURE_2D,0,D,ee.width,ee.height,0,de,Re,ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ce&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,D,ae[0].width,ae[0].height,ee.depth);for(let le=0,Qe=ae.length;le<Qe;le++)if(Q=ae[le],T.format!==ai)if(de!==null)if(ce){if(Se)if(T.layerUpdates.size>0){const Ne=Nu(Q.width,Q.height,T.format,T.type);for(const ye of T.layerUpdates){const je=Q.data.subarray(ye*Ne/Q.data.BYTES_PER_ELEMENT,(ye+1)*Ne/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,ye,Q.width,Q.height,1,de,je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,ee.depth,de,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,D,Q.width,Q.height,ee.depth,0,Q.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Q.width,Q.height,ee.depth,de,Re,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,D,Q.width,Q.height,ee.depth,0,de,Re,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ce&&ve&&t.texStorage2D(n.TEXTURE_2D,He,D,ae[0].width,ae[0].height);for(let le=0,Qe=ae.length;le<Qe;le++)Q=ae[le],T.format!==ai?de!==null?ce?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,de,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,le,D,Q.width,Q.height,0,Q.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Q.width,Q.height,de,Re,Q.data):t.texImage2D(n.TEXTURE_2D,le,D,Q.width,Q.height,0,de,Re,Q.data)}else if(T.isDataArrayTexture)if(ce){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,He,D,ee.width,ee.height,ee.depth),Se)if(T.layerUpdates.size>0){const le=Nu(ee.width,ee.height,T.format,T.type);for(const Qe of T.layerUpdates){const Ne=ee.data.subarray(Qe*le/ee.data.BYTES_PER_ELEMENT,(Qe+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,ee.width,ee.height,1,de,Re,Ne)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,Re,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,de,Re,ee.data);else if(T.isData3DTexture)ce?(ve&&t.texStorage3D(n.TEXTURE_3D,He,D,ee.width,ee.height,ee.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,Re,ee.data)):t.texImage3D(n.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,de,Re,ee.data);else if(T.isFramebufferTexture){if(ve)if(ce)t.texStorage2D(n.TEXTURE_2D,He,D,ee.width,ee.height);else{let le=ee.width,Qe=ee.height;for(let Ne=0;Ne<He;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,D,le,Qe,0,de,Re,null),le>>=1,Qe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){const le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==le){le.appendChild(ee),h.add(T),le.onpaint=je=>{const Gt=je.changedElements;for(const Vn of h)Gt.includes(Vn.image)&&(Vn.needsUpdate=!0)},le.requestPaint();return}let Qe;try{Qe=le.getElementImageDefaultSize(ee)}catch(je){if(je.name!=="InvalidStateError")throw je;le.requestPaint();return}const Ne=Math.ceil(Qe.width),ye=Math.ceil(Qe.height);if(Ne===0||ye===0)return;(ve||L.__width!==Ne||L.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ne,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Ne,L.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:Ne,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ce&&ve){const le=Ke(ae[0]);t.texStorage2D(n.TEXTURE_2D,He,D,le.width,le.height)}for(let le=0,Qe=ae.length;le<Qe;le++)Q=ae[le],ce?Se&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,de,Re,Q):t.texImage2D(n.TEXTURE_2D,le,D,de,Re,Q);T.generateMipmaps=!1}else if(ce){if(ve){const le=Ke(ee);t.texStorage2D(n.TEXTURE_2D,He,D,le.width,le.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,Re,ee)}else t.texImage2D(n.TEXTURE_2D,0,D,de,Re,ee);y(T)&&T.mipmapsAutoUpdate===!0&&b(oe),me.__version=fe.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ln(L,T,k){if(T.image.length!==6)return;const oe=Tt(L,T),ne=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+k);const fe=i.get(ne);if(ne.version!==fe.__version||oe===!0){t.activeTexture(n.TEXTURE0+k);const me=ct.getPrimaries(ct.workingColorSpace),j=T.colorSpace===Wi?null:ct.getPrimaries(T.colorSpace),ee=T.colorSpace===Wi||me===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const de=T.isCompressedTexture||T.image[0].isCompressedTexture,Re=T.image[0]&&T.image[0].isDataTexture,D=[];for(let ye=0;ye<6;ye++)!de&&!Re?D[ye]=M(T.image[ye],!0,s.maxCubemapSize):D[ye]=Re?T.image[ye].image:T.image[ye],D[ye]=Ge(T,D[ye]);const Q=D[0],ae=r.convert(T.format,T.colorSpace),ce=r.convert(T.type);let ve=w(T.internalFormat,ae,ce,T.normalized,T.colorSpace);const Se=T.isVideoTexture!==!0,He=fe.__version===void 0||oe===!0,le=ne.dataReady;let Qe=S(T,Q);pt(n.TEXTURE_CUBE_MAP,T);let Ne;if(T.isDepthTexture){if(ve=v(T.format===Si,T.type),He)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,Q.width,Q.height,0,ae,ce,null)}else if(de){Se&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,ve,Q.width,Q.height);for(let ye=0;ye<6;ye++){Ne=D[ye].mipmaps;for(let je=0;je<Ne.length;je++){const Gt=Ne[je];T.format!==ai?ae!==null?Se?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,0,0,Gt.width,Gt.height,ae,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,ve,Gt.width,Gt.height,0,Gt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,0,0,Gt.width,Gt.height,ae,ce,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je,ve,Gt.width,Gt.height,0,ae,ce,Gt.data)}}}else{if(Ne=T.mipmaps,Se&&He){Ne.length>0&&Qe++;const ye=Ke(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Re){Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,D[ye].width,D[ye].height,ae,ce,D[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,D[ye].width,D[ye].height,0,ae,ce,D[ye].data);for(let je=0;je<Ne.length;je++){const Vn=Ne[je].image[ye].image;Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,0,0,Vn.width,Vn.height,ae,ce,Vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,ve,Vn.width,Vn.height,0,ae,ce,Vn.data)}}else{Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ae,ce,D[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,ae,ce,D[ye]);for(let je=0;je<Ne.length;je++){const Gt=Ne[je];Se?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,0,0,ae,ce,Gt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,je+1,ve,ae,ce,Gt.image[ye])}}}y(T)&&T.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),fe.__version=ne.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function At(L,T,k,oe,ne,fe){const me=r.convert(k.format,k.colorSpace),j=r.convert(k.type),ee=w(k.internalFormat,me,j,k.normalized,k.colorSpace),de=i.get(T),Re=i.get(k);if(Re.__renderTarget=T,!de.__hasExternalTextures){const D=Math.max(1,T.width>>fe),Q=Math.max(1,T.height>>fe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,fe,ee,D,Q,T.depth,0,me,j,null):t.texImage2D(ne,fe,ee,D,Q,0,me,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ne,Re.__webglTexture,0,Ct(T)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ne,Re.__webglTexture,fe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Hn(L,T,k){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){const oe=T.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,fe=v(T.stencilBuffer,ne),me=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(T),fe,T.width,T.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(T),fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,fe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,L)}else{const oe=T.textures;for(let ne=0;ne<oe.length;ne++){const fe=oe[ne],me=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),ee=w(fe.internalFormat,me,j,fe.normalized,fe.colorSpace);pe(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(T),ee,T.width,T.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(T),ee,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ee,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function sn(L,T,k){const oe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(T.depthTexture);ne.__renderTarget=T;const fe=oe?T.depthTexture.image[0]:T.depthTexture.image;(!ne.__webglTexture||fe.width!==T.width||fe.height!==T.height)&&(fe.width=T.width,fe.height=T.height,T.depthTexture.needsUpdate=!0),oe?we(T.depthTexture,0):ue(T.depthTexture,0);const me=ne.__webglTexture,j=Ct(T),ee=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,de=T.depthTexture.format===Si?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Li)pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ee,me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,de,ee,me,0);else if(T.depthTexture.format===Si)pe(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,ee,me,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,de,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(L){const T=i.get(L),k=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const oe=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){const ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=oe}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(k)for(let oe=0;oe<6;oe++)sn(T.__webglFramebuffer[oe],L,oe);else L.texture.mipmaps.length>0?sn(T.__webglFramebuffer[0],L,0):sn(T.__webglFramebuffer,L,0);else if(k){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=n.createRenderbuffer(),Hn(T.__webglDepthbuffer[oe],L,!1);else{const ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Hn(T.__webglDepthbuffer,L,!1);else{const ne=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,fe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,fe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function In(L,T,k){const oe=i.get(L);T!==void 0&&At(oe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&bn(L)}function Dn(L){const T=L.texture,k=i.get(L),oe=i.get(T);L.addEventListener("dispose",F),P(L);const ne=L.textures,fe=L.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=T.version,o.memory.textures++),fe){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let ee=0;ee<T.mipmaps.length;ee++)k.__webglFramebuffer[j][ee]=n.createFramebuffer()}else k.__webglFramebuffer[j]=n.createFramebuffer()}else{if(T.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)k.__webglFramebuffer[j]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(me)for(let j=0,ee=ne.length;j<ee;j++){const de=i.get(ne[j]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&pe(L)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){const ee=ne[j];k.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[j]);const de=r.convert(ee.format,ee.colorSpace),Re=r.convert(ee.type),D=w(ee.internalFormat,de,Re,ee.normalized,ee.colorSpace,L.isXRRenderTarget===!0),Q=Ct(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,D,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,k.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),Hn(k.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(fe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),pt(n.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)At(k.__webglFramebuffer[j][ee],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else At(k.__webglFramebuffer[j],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(T)?b(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(me){for(let j=0,ee=ne.length;j<ee;j++){const de=ne[j],Re=i.get(de);let D=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(D=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Re.__webglTexture),pt(D,de),At(k.__webglFramebuffer,L,de,n.COLOR_ATTACHMENT0+j,D,0),y(de)&&b(D)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,oe.__webglTexture),pt(j,T),T.mipmaps.length>0)for(let ee=0;ee<T.mipmaps.length;ee++)At(k.__webglFramebuffer[ee],L,T,n.COLOR_ATTACHMENT0,j,ee);else At(k.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,j,0);y(T)?b(j):T.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&bn(L)}function O(L){const T=L.textures;for(let k=0,oe=T.length;k<oe;k++){const ne=T[k];if(y(ne)&&ne.mipmapsAutoUpdate===!0){const fe=E(L),me=i.get(ne).__webglTexture;t.bindTexture(fe,me),b(fe),t.unbindTexture()}}}const Nn=[];function Rt(L){if(L.samples>0){if(pe(L)===!1){const T=L.textures,k=L.width,oe=L.height;let ne=n.COLOR_BUFFER_BIT;const fe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(L),j=T.length>1;if(j)for(let de=0;de<T.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<T.length;de++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);const Re=i.get(T[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Re,0)}n.blitFramebuffer(0,0,k,oe,0,0,k,oe,ne,n.NEAREST),l===!0&&(Nn.length=0,Nn.push(n.COLOR_ATTACHMENT0+de),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Nn.push(fe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let de=0;de<T.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,me.__webglColorRenderbuffer[de]);const Re=i.get(T[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,Re,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ct(L){return Math.min(s.maxSamples,L.samples)}function pe(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(L){const T=o.render.frame;u.get(L)!==T&&(u.set(L,T),L.update())}function Ge(L,T){const k=L.colorSpace,oe=L.format,ne=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||k!==Ho&&k!==Wi&&(ct.getTransfer(k)===mt?(oe!==ai||ne!==An)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",k)),T}function Ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=se,this.getTextureUnits=_e,this.setTextureUnits=Ae,this.setTexture2D=ue,this.setTexture2DArray=Te,this.setTexture3D=ze,this.setTextureCube=we,this.rebindTextures=In,this.setupRenderTarget=Dn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=At,this.useMultisampledRTT=pe,this.dispose=X}function Ov(n,e){function t(i,s=Wi){let r;const o=ct.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===If)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cf)return n.BYTE;if(i===Pf)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===tc)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===Df)return n.ALPHA;if(i===Nf)return n.RGB;if(i===ai)return n.RGBA;if(i===Li)return n.DEPTH_COMPONENT;if(i===Si)return n.DEPTH_STENCIL;if(i===sc)return n.RED;if(i===rc)return n.RED_INTEGER;if(i===fs)return n.RG;if(i===oc)return n.RG_INTEGER;if(i===ac)return n.RGBA_INTEGER;if(i===No||i===Uo||i===Fo||i===Oo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===ol||i===al||i===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===ul||i===fl||i===hl||i===dl||i===Bo||i===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cl||i===ul)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hl)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Bo)return r.COMPRESSED_RG11_EAC;if(i===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ml||i===gl||i===xl||i===vl||i===_l||i===Ml||i===Sl||i===yl||i===bl||i===wl||i===El||i===Tl||i===Al||i===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cl||i===Pl||i===Ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Cl)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Dl||i===Go||i===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kv=`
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

}`;class Bv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new eh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ii({vertexShader:zv,fragmentShader:kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new jt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gv extends ds{constructor(e,t){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,g=null,x=null;const _=typeof XRWebGLBinding<"u",p=new Bv,m={},M=t.getContextAttributes();let y=null,b=null;const E=[],w=[],v=new Me;let S=null,P=null;const C=new $n;C.viewport=new wt;const I=new $n;I.viewport=new wt;const F=[C,I],N=new $0;let H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ue=E[G];return ue===void 0&&(ue=new Ea,E[G]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(G){let ue=E[G];return ue===void 0&&(ue=new Ea,E[G]=ue),ue.getGripSpace()},this.getHand=function(G){let ue=E[G];return ue===void 0&&(ue=new Ea,E[G]=ue),ue.getHandSpace()};function te(G){const ue=w.indexOf(G.inputSource);if(ue===-1)return;const Te=E[ue];Te!==void 0&&(Te.update(G.inputSource,G.frame,c||o),Te.dispatchEvent({type:G.type,data:G.inputSource}))}function z(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",ie);for(let G=0;G<E.length;G++){const ue=w[G];ue!==null&&(w[G]=null,E[G].disconnect(ue))}H=null,X=null,p.reset();for(const G in m)delete m[G];if(e.setRenderTarget(y),g=null,f=null,h=null,s=null,b=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),P!==null){const G=P.camera;G.fov=P.fov,G.zoom=P.zoom,G.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",z),s.addEventListener("inputsourceschange",ie),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ze=null,we=null;M.depth&&(we=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=M.stencil?Si:Li,ze=M.stencil?Ys:ci);const Ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ze),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new li(f.textureWidth,f.textureHeight,{format:ai,type:An,depthTexture:new Ks(f.textureWidth,f.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Te={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new li(g.framebufferWidth,g.framebufferHeight,{format:ai,type:An,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(G){for(let ue=0;ue<G.removed.length;ue++){const Te=G.removed[ue],ze=w.indexOf(Te);ze>=0&&(w[ze]=null,E[ze].disconnect(Te))}for(let ue=0;ue<G.added.length;ue++){const Te=G.added[ue];let ze=w.indexOf(Te);if(ze===-1){for(let Ze=0;Ze<E.length;Ze++)if(Ze>=w.length){w.push(Te),ze=Ze;break}else if(w[Ze]===null){w[Ze]=Te,ze=Ze;break}if(ze===-1)break}const we=E[ze];we&&we.connect(Te)}}function J(G,ue){ue===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ue.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ue=G.near,Te=G.far;p.texture!==null&&(p.depthNear>0&&(ue=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),N.near=I.near=C.near=ue,N.far=I.far=C.far=Te,(H!==N.near||X!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,X=N.far),N.layers.mask=G.layers.mask|6,C.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;const ze=G.parent,we=N.cameras;J(N,ze);for(let Ze=0;Ze<we.length;Ze++)J(we[Ze],ze);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&G.isPerspectiveCamera&&(P={camera:G,fov:G.fov,zoom:G.zoom}),se(G,N,ze)};function se(G,ue,Te){Te===null?G.matrix.copy(ue.matrixWorld):(G.matrix.copy(Te.matrixWorld),G.matrix.invert(),G.matrix.multiply(ue.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ue.projectionMatrix),G.projectionMatrixInverse.copy(ue.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Fl*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(G){return m[G]};let _e=null;function Ae(G,ue){if(u=ue.getViewerPose(c||o),x=ue,u!==null){const Te=u.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let ze=!1;Te.length!==N.cameras.length&&(N.cameras.length=0,ze=!0);for(let Be=0;Be<Te.length;Be++){const pt=Te[Be];let Tt=null;if(g!==null)Tt=g.getViewport(pt);else{const nn=h.getViewSubImage(f,pt);Tt=nn.viewport,Be===0&&(e.setRenderTargetTextures(b,nn.colorTexture,nn.depthStencilTexture),e.setRenderTarget(b))}let ot=F[Be];ot===void 0&&(ot=new $n,ot.layers.enable(Be),ot.viewport=new wt,F[Be]=ot),ot.matrix.fromArray(pt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(pt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Be===0&&(N.matrix.copy(ot.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ze===!0&&N.cameras.push(ot)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const Be=h.getDepthInformation(Te[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Be=0;Be<Te.length;Be++){const pt=Te[Be].camera;if(pt){let Tt=m[pt];Tt||(Tt=new eh,m[pt]=Tt);const ot=h.getCameraImage(pt);Tt.sourceTexture=ot}}}}for(let Te=0;Te<E.length;Te++){const ze=w[Te],we=E[Te];ze!==null&&we!==void 0&&we.update(ze,ue,c||o)}_e&&_e(G,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),x=null}const Je=new dh;Je.setAnimationLoop(Ae),this.setAnimationLoop=function(G){_e=G},this.dispose=function(){}}}const Hv=new xt,wh=new $e;wh.set(-1,0,0,0,1,0,0,0,1);function Vv(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ch(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,y,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&g(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,M,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=e.get(m),y=M.envMap,b=M.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(Hv.makeRotationFromEuler(b)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wh),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wv(n,e,t,i){let s={},r={};function o(M,y){const b=y.program;i.uniformBlockBinding(M,b,s[M.id])}function a(M,y){let b=s[M.id];b===void 0&&(x(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",p));const E=y.program;i.updateUBOMapping(M,E);const w=e.render.frame;r[M.id]!==w&&(c(M),r[M.id]=w)}function l(M){const y=n.createBuffer(),b=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(M){const y=s[M.id],b=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let w=0,v=b.length;w<v;w++){const S=b[w];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],w,P,E);else u(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(M,y,b,E){if(f(M,y,b,E)===!0){const w=M.__offset,v=M.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){const C=v[P],I=_(C,!0);h(C,M.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,M.__data)}}function h(M,y,b){typeof M=="number"||typeof M=="boolean"?y[b]=M:M.isMatrix3?(y[b]=M.elements[0],y[b+1]=M.elements[1],y[b+2]=M.elements[2],y[b+3]=0,y[b+4]=M.elements[3],y[b+5]=M.elements[4],y[b+6]=M.elements[5],y[b+7]=0,y[b+8]=M.elements[6],y[b+9]=M.elements[7],y[b+10]=M.elements[8],y[b+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-b),b):M.toArray(y,b)}function f(M,y,b,E){const w=M.value,v=y+"_"+b;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);const S=E[v];let P=!1;for(let C=0;C<w.length;C++)g(w[C],S,C)===!0&&(P=!0);return P}return g(w,E,v)}function g(M,y,b){if(y[b]===void 0)return typeof M=="number"||typeof M=="boolean"?y[b]=M:ArrayBuffer.isView(M)?y[b]=M.slice():y[b]=M.clone(),!0;{const E=y[b];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return y[b]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function x(M){const y=M.uniforms;let b=0;const E=16;for(let v=0,S=y.length;v<S;v++){const P=Array.isArray(y[v])?y[v]:[y[v]];for(let C=0,I=P.length;C<I;C++){const F=P[C],N=Array.isArray(F.value)?F.value:[F.value],H=Array.isArray(y[v])||Array.isArray(F.value);let X=b;for(let z=0,ie=N.length;z<ie;z++){const J=N[z],se=_(J,H),_e=b%E,Ae=_e%se.boundary,Je=_e+Ae;b+=Ae,Je!==0&&E-Je<se.storage&&(b+=E-Je),z===0&&(X=b),b+=se.storage}const te=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new te((b-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}const w=b%E;return w>0&&(b+=E-w),M.__size=b,M.__cache={},this}function _(M,y){const b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=16,b.storage=48):M.isMatrix4?(b.boundary=16,b.storage=64):M.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(b.boundary=16,b.storage=M.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(M){const y=M.target;y.removeEventListener("dispose",p),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}const Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ii=null;function qv(){return ii===null&&(ii=new Zf(Xv,16,16,fs,ui),ii.name="DFG_LUT",ii.minFilter=yn,ii.magFilter=yn,ii.wrapS=wi,ii.wrapT=wi,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}class Yv{constructor(e={}){const{canvas:t=Ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:g=An}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;const _=g,p=new Set([ac,oc,rc]),m=new Set([An,ci,Ur,Ys,nc,ic]),M=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let E=null,w=null;const v=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let I=!1,F=null,N=null,H=null,X=null;this._outputColorSpace=Yt;let te=0,z=0,ie=null,J=-1,se=null;const _e=new wt,Ae=new wt;let Je=null;const G=new Ue(0);let ue=0,Te=t.width,ze=t.height,we=1,Ze=null,Bt=null;const Be=new wt(0,0,Te,ze),pt=new wt(0,0,Te,ze);let Tt=!1;const ot=new Or,nn=new fc;let Nt=!1,Ln=!1;const At=new xt,Hn=new R,sn=new wt,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let In=!1;function Dn(){return ie===null?we:1}let O=i;function Nn(A,U){return t.getContext(A,U)}let Rt,Ct,pe,Wt,Ge,Ke,L,T,k,oe,ne,fe,me,j,ee,de,Re,D,Q,ae,ce,ve,Se;try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jl}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ye,!1),O===null){const U="webgl2";if(O=Nn(U,A),O===null)throw Nn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(A){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ht("WebGLRenderer: "+A.message),A}function He(){Rt=new Zg(O),Rt.init(),ce=new Ov(O,Rt),Ct=new kg(O,Rt,e,ce),pe=new Uv(O,Rt),Ct.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),N=O.createFramebuffer(),H=O.createFramebuffer(),X=O.createFramebuffer(),Wt=new jg(O),Ge=new Sv,Ke=new Fv(O,Rt,pe,Ge,Ct,ce,Wt),L=new $g(C),T=new J0(O),ve=new Og(O,T),k=new Jg(O,T,Wt,ve),oe=new tx(O,k,T,ve,Wt),D=new ex(O,Ct,Ke),ee=new Bg(Ge),ne=new Mv(C,L,Rt,Ct,ve,ee),fe=new Vv(C,Ge),me=new bv,j=new Cv(Rt),Re=new Fg(C,L,pe,oe,x,l),de=new Nv(C,oe,Ct),Se=new Wv(O,Wt,Ct,pe),Q=new zg(O,Rt,Wt),ae=new Qg(O,Rt,Wt),Wt.programs=ne.programs,C.capabilities=Ct,C.extensions=Rt,C.properties=Ge,C.renderLists=me,C.shadowMap=de,C.state=pe,C.info=Wt}_!==An&&(P=new ix(_,t.width,t.height,a,s,r));const le=new Gv(C,O);this.xr=le,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=Rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(A){A===void 0||A===we||(we=A,this.setSize(Te,ze,!1))},this.getSize=function(A){return A.set(Te,ze)},this.setSize=function(A,U,Y=!0){if(le.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,ze=U,t.width=Math.floor(A*we),t.height=Math.floor(U*we),Y===!0&&(t.style.width=A+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Te*we,ze*we).floor()},this.setDrawingBufferSize=function(A,U,Y){Te=A,ze=U,we=Y,t.width=Math.floor(A*Y),t.height=Math.floor(U*Y),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(_===An){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(_e)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,U,Y,B){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,U,Y,B),pe.viewport(_e.copy(Be).multiplyScalar(Dn()).round())},this.getScissor=function(A){return A.copy(pt)},this.setScissor=function(A,U,Y,B){A.isVector4?pt.set(A.x,A.y,A.z,A.w):pt.set(A,U,Y,B),pe.scissor(Ae.copy(pt).multiplyScalar(Dn()).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(A){pe.setScissorTest(Tt=A)},this.setOpaqueSort=function(A){Ze=A},this.setTransparentSort=function(A){Bt=A},this.getClearColor=function(A){return A.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,Y=!0){let B=0;if(A){let V=!1;if(ie!==null){const ge=ie.texture.format;V=p.has(ge)}if(V){const ge=ie.texture.type,Ce=m.has(ge),xe=Re.getClearColor(),Ee=Re.getClearAlpha(),Oe=xe.r,We=xe.g,at=xe.b;Ce?(M[0]=Oe,M[1]=We,M[2]=at,M[3]=Ee,O.clearBufferuiv(O.COLOR,0,M)):(y[0]=Oe,y[1]=We,y[2]=at,y[3]=Ee,O.clearBufferiv(O.COLOR,0,y))}else B|=O.COLOR_BUFFER_BIT}U&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),P!==null&&P.dispose(),Re.dispose(),me.dispose(),j.dispose(),Ke.dispose(),Ge.dispose(),L.dispose(),oe.dispose(),k.dispose(),ve.dispose(),Se.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",Nc),le.removeEventListener("sessionend",Uc),ji.stop()};function Qe(A){A.preventDefault(),Xo("WebGLRenderer: Context Lost."),I=!0}function Ne(){Xo("WebGLRenderer: Context Restored."),I=!1;const A=Wt.autoReset,U=de.enabled,Y=de.autoUpdate,B=de.needsUpdate,V=de.type;He(),Wt.autoReset=A,de.enabled=U,de.autoUpdate=Y,de.needsUpdate=B,de.type=V}function ye(A){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function je(A){const U=A.target;U.removeEventListener("dispose",je),Gt(U)}function Gt(A){Vn(A),Ge.remove(A)}function Vn(A){const U=Ge.get(A).programs;U!==void 0&&(U.forEach(function(Y){ne.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,Y,B,V,ge){U===null&&(U=bn);const Ce=V.isMesh&&V.matrixWorld.determinantAffine()<0,xe=Kh(A,U,Y,B,V);pe.setMaterial(B,Ce);let Ee=Y.index,Oe=1;if(B.wireframe===!0){if(Ee=k.getWireframeAttribute(Y),Ee===void 0)return;Oe=2}const We=Y.drawRange,at=Y.attributes.position;let Ie=We.start*Oe,nt=(We.start+We.count)*Oe;ge!==null&&(Ie=Math.max(Ie,ge.start*Oe),nt=Math.min(nt,(ge.start+ge.count)*Oe)),Ee!==null?(Ie=Math.max(Ie,0),nt=Math.min(nt,Ee.count)):at!=null&&(Ie=Math.max(Ie,0),nt=Math.min(nt,at.count));const Ut=nt-Ie;if(Ut<0||Ut===1/0)return;ve.setup(V,B,xe,Y,Ee);let St,_t=Q;if(Ee!==null&&(St=T.get(Ee),_t=ae,_t.setIndex(St)),V.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*Dn()),_t.setMode(O.LINES)):_t.setMode(O.TRIANGLES);else if(V.isLine){let ln=B.linewidth;ln===void 0&&(ln=1),pe.setLineWidth(ln*Dn()),V.isLineSegments?_t.setMode(O.LINES):V.isLineLoop?_t.setMode(O.LINE_LOOP):_t.setMode(O.LINE_STRIP)}else V.isPoints?_t.setMode(O.POINTS):V.isSprite&&_t.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))_t.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const ln=V._multiDrawStarts,Pe=V._multiDrawCounts,pn=V._multiDrawCount,dt=Ee?T.get(Ee).bytesPerElement:1,es=Ge.get(B).currentProgram.getUniforms();for(let cn=0;cn<pn;cn++)es.setValue(O,"_gl_DrawID",cn),_t.render(ln[cn]/dt,Pe[cn])}else if(V.isInstancedMesh)_t.renderInstances(Ie,Ut,V.count);else if(Y.isInstancedBufferGeometry){const ln=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Pe=Math.min(Y.instanceCount,ln);_t.renderInstances(Ie,Ut,Pe)}else _t.render(Ie,Ut)};function Dc(A,U,Y,B){F!==null&&A.isNodeMaterial&&F.setObject(B,A),Nt===!0&&ee.setState(A,Y,!1),A.transparent===!0&&A.side===Pt&&A.forceSinglePass===!1?(A.side=vn,A.needsUpdate=!0,cr(A,U,B),A.side=cs,A.needsUpdate=!0,cr(A,U,B),A.side=Pt):cr(A,U,B)}this.compile=function(A,U,Y=null){Y===null&&(Y=A),F!==null&&F.renderStart(A,U,Y),w=j.get(Y),w.init(U),S.push(w),Y.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),A!==Y&&A.traverseVisible(function(V){V.isLight&&V.layers.test(U.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),Ln=this.localClippingEnabled,Nt=ee.init(this.clippingPlanes,Ln),Nt===!0&&ee.setGlobalState(this.clippingPlanes,U),F!==null&&de.render(w.state.shadowsArray,Y,U);const B=new Set;return A.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ge=V.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){const xe=ge[Ce];Dc(xe,Y,U,V),B.add(xe)}else Dc(ge,Y,U,V),B.add(ge)}),w=S.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(A,U,Y=null){const B=this.compile(A,U,Y);return new Promise(V=>{function ge(){if(B.forEach(function(Ce){const Ee=Ge.get(Ce).currentProgram;(Ee===void 0||Ee.isReady())&&B.delete(Ce)}),B.size===0){V(A);return}setTimeout(ge,10)}Rt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ha=null;function qh(A){ha&&ha(A)}function Nc(){ji.stop()}function Uc(){ji.start()}const ji=new dh;ji.setAnimationLoop(qh),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(A){ha=A,le.setAnimationLoop(A),A===null?ji.stop():ji.start()},le.addEventListener("sessionstart",Nc),le.addEventListener("sessionend",Uc),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;F!==null&&F.renderStart(A,U);const Y=le.enabled===!0&&le.isPresenting===!0,B=P!==null&&(ie===null||Y)&&P.begin(C,ie);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,U,ie),w=j.get(A,S.length),w.init(U),w.state.textureUnits=Ke.getTextureUnits(),S.push(w),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?nn.setFromArrayCamera(U):ot.setFromProjectionMatrix(At,Zn,U.reversedDepth),Ln=this.localClippingEnabled,Nt=ee.init(this.clippingPlanes,Ln),E=me.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Ce=C.xr.getDepthSensingMesh();Ce!==null&&da(Ce,U,-1/0,C.sortObjects)}da(A,U,0,C.sortObjects),E.finish(),F!==null&&F.updateLights(w.state.lightsArray),C.sortObjects===!0&&E.sort(Ze,Bt),In=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,In&&Re.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),Nt===!0&&ee.beginShadows();const V=w.state.shadowsArray;if(de.render(V,A,U),Nt===!0&&ee.endShadows(),(B&&P.hasRenderPass())===!1){const Ce=E.opaque,xe=E.transmissive;if(w.setupLights(),U.isArrayCamera){const Ee=U.cameras;if(xe.length>0)for(let Oe=0,We=Ee.length;Oe<We;Oe++){const at=Ee[Oe];Oc(Ce,xe,A,at)}In&&Re.render(A);for(let Oe=0,We=Ee.length;Oe<We;Oe++){const at=Ee[Oe];Fc(E,A,at,at.viewport)}}else xe.length>0&&Oc(Ce,xe,A,U),In&&Re.render(A),Fc(E,A,U)}ie!==null&&z===0&&(Ke.updateMultisampleRenderTarget(ie),Ke.updateRenderTargetMipmap(ie)),B&&P.end(C),A.isScene===!0&&A.onAfterRender(C,A,U),ve.resetDefaultState(),J=-1,se=null,S.pop(),S.length>0?(w=S[S.length-1],Ke.setTextureUnits(w.state.textureUnits),Nt===!0&&ee.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,F!==null&&F.renderEnd()};function da(A,U,Y,B){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Ce=U.isArrayCamera?nn:ot;if(!A.frustumCulled||A.intersectsFrustum(Ce)){B&&sn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(At);const xe=oe.update(A),Ee=A.material;Ee.visible&&E.push(A,xe,Ee,Y,sn.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){const Ce=U.isArrayCamera?nn:ot;if(!A.frustumCulled||A.intersectsFrustum(Ce)){const xe=oe.update(A),Ee=A.material;if(B&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),sn.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),sn.copy(xe.boundingSphere.center)),sn.applyMatrix4(A.matrixWorld).applyMatrix4(At)),Array.isArray(Ee)){const Oe=xe.groups;for(let We=0,at=Oe.length;We<at;We++){const Ie=Oe[We],nt=Ee[Ie.materialIndex];nt&&nt.visible&&E.push(A,xe,nt,Y,sn.z,Ie,U)}}else Ee.visible&&E.push(A,xe,Ee,Y,sn.z,null,U)}}}const ge=A.children;for(let Ce=0,xe=ge.length;Ce<xe;Ce++)da(ge[Ce],U,Y,B)}function Fc(A,U,Y,B){const{opaque:V,transmissive:ge,transparent:Ce}=A;w.setupLightsView(Y),Nt===!0&&ee.setGlobalState(C.clippingPlanes,Y),B&&pe.viewport(_e.copy(B)),V.length>0&&Yr(V,U,Y),ge.length>0&&Yr(ge,U,Y),Ce.length>0&&Yr(Ce,U,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Oc(A,U,Y,B){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){const Ie=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new li(1,1,{generateMipmaps:!0,type:Ie?ui:An,minFilter:qs,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}const ge=w.state.transmissionRenderTarget[B.id],Ce=B.viewport||_e;ge.setSize(Ce.z*C.transmissionResolutionScale,Ce.w*C.transmissionResolutionScale);const xe=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Oe=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(G),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),In&&Re.render(Y);const We=C.toneMapping;C.toneMapping=Ai;const at=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Nt===!0&&ee.setGlobalState(C.clippingPlanes,B),Yr(A,Y,B),Ke.updateMultisampleRenderTarget(ge),Ke.updateRenderTargetMipmap(ge),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let nt=0,Ut=U.length;nt<Ut;nt++){const St=U[nt],{object:_t,geometry:ln,material:Pe,group:pn}=St;if(Pe.side===Pt&&_t.layers.test(B.layers)){const dt=Pe.side;Pe.side=vn,Pe.needsUpdate=!0,zc(_t,Y,B,ln,Pe,pn),Pe.side=dt,Pe.needsUpdate=!0,Ie=!0}}Ie===!0&&(Ke.updateMultisampleRenderTarget(ge),Ke.updateRenderTargetMipmap(ge))}C.setRenderTarget(xe,Ee,Oe),C.setClearColor(G,ue),at!==void 0&&(B.viewport=at),C.toneMapping=We}function Yr(A,U,Y){const B=U.isScene===!0?U.overrideMaterial:null;for(let V=0,ge=A.length;V<ge;V++){const Ce=A[V],{object:xe,geometry:Ee,group:Oe}=Ce;let We=Ce.material;We.allowOverride===!0&&B!==null&&(We=B),xe.layers.test(Y.layers)&&zc(xe,U,Y,Ee,We,Oe)}}function zc(A,U,Y,B,V,ge){F!==null&&V.isNodeMaterial&&F.setObject(A,V),A.onBeforeRender(C,U,Y,B,V,ge),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),V.onBeforeRender(C,U,Y,B,A,ge),V.transparent===!0&&V.side===Pt&&V.forceSinglePass===!1?(V.side=vn,V.needsUpdate=!0,C.renderBufferDirect(Y,U,B,V,A,ge),V.side=cs,V.needsUpdate=!0,C.renderBufferDirect(Y,U,B,V,A,ge),V.side=Pt):C.renderBufferDirect(Y,U,B,V,A,ge),A.onAfterRender(C,U,Y,B,V,ge)}function kc(A){let U=0;for(const Y of A)Y.texture!==null&&U++;return U}function cr(A,U,Y){U.isScene!==!0&&(U=bn);const B=Ge.get(A),V=w.state.lights,ge=w.state.shadowsArray,Ce=V.state.version,xe=ne.getParameters(A,V.state,ge,U,Y,w.state.lightProbeGridArray),Ee=ne.getProgramCacheKey(xe);let Oe=B.programs;B.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const We=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;B.envMap=L.get(A.envMap||B.environment,We),B.envMapRotation=B.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Oe===void 0&&(A.addEventListener("dispose",je),Oe=new Map,B.programs=Oe,B.programVariants=new Map);let at=Oe.get(Ee);if(at!==void 0){if(B.currentProgram===at&&B.lightsStateVersion===Ce)return Gc(A,xe),at}else xe.uniforms=ne.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,Y,xe),A.onBeforeCompile(xe,C),at=ne.acquireProgram(xe,Ee),Oe.set(Ee,at),B.uniforms=xe.uniforms;const Ie=B.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=ee.uniform),Gc(A,xe),B.needsLights=Zh(A),B.lightsStateVersion=Ce,B.needsLights&&(Ie.ambientLightColor.value=V.state.ambient,Ie.sunLights.value=V.state.sun,Ie.sunLightShadows.value=V.state.sunShadow,Ie.directionalLights.value=V.state.directional,Ie.directionalLightShadows.value=V.state.directionalShadow,Ie.spotLights.value=V.state.spot,Ie.spotLightShadows.value=V.state.spotShadow,Ie.rectAreaLights.value=V.state.rectArea,Ie.ltc_1.value=V.state.rectAreaLTC1,Ie.ltc_2.value=V.state.rectAreaLTC2,Ie.pointLights.value=V.state.point,Ie.pointLightShadows.value=V.state.pointShadow,Ie.hemisphereLights.value=V.state.hemi,Ie.sunShadowMatrix.value=V.state.sunShadowMatrix,Ie.sunShadowCascade.value=V.state.sunShadowCascade,Ie.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ie.spotLightMatrix.value=V.state.spotLightMatrix,Ie.spotLightMap.value=V.state.spotLightMap,Ie.pointShadowMatrix.value=V.state.pointShadowMatrix),B.numLightProbeGrids=kc(w.state.lightProbeGridArray),B.currentProgram=at,B.uniformsList=null,at}function Yh(A,U,Y,B,V){const ge=Ge.get(A),Ce=ge.currentProgram.id+","+B+","+V;let xe=ge.programVariants.get(Ce);return xe===void 0?(xe=cr(A,U,Y),ge.programVariants.set(Ce,xe)):(ge.currentProgram=xe,ge.uniformsList=null,ge.outputColorSpace=B,ge.toneMapping=V),xe}function Bc(A){if(A.uniformsList===null){const U=A.currentProgram.getUniforms();A.uniformsList=zo.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Gc(A,U){const Y=Ge.get(A);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Kh(A,U,Y,B,V){U.isScene!==!0&&(U=bn),Ke.resetTextureUnits();const ge=U.fog,Ce=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,xe=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ct.workingColorSpace,Ee=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Oe=L.get(B.envMap||Ce,Ee),We=B.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,at=!!Y.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ie=!!Y.morphAttributes.position,nt=!!Y.morphAttributes.normal,Ut=!!Y.morphAttributes.color;let St=Ai;B.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(St=C.toneMapping);const _t=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ln=_t!==void 0?_t.length:0,Pe=Ge.get(B),pn=w.state.lights;if(Nt===!0&&(Ln===!0||A!==se)){const bt=A===se&&B.id===J;ee.setState(B,A,bt)}let dt=!1,es=!1;B.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==pn.state.version||V.isBatchedMesh&&Pe.batching===!1||!V.isBatchedMesh&&Pe.batching===!0||V.isBatchedMesh&&Pe.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Pe.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Pe.instancing===!1||!V.isInstancedMesh&&Pe.instancing===!0||V.isSkinnedMesh&&Pe.skinning===!1||!V.isSkinnedMesh&&Pe.skinning===!0||V.isInstancedMesh&&Pe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Pe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Pe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Pe.instancingMorph===!1&&V.morphTexture!==null||Pe.envMap!==Oe||B.fog===!0&&Pe.fog!==ge||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==We||Pe.vertexTangents!==at||Pe.morphTargets!==Ie||Pe.morphNormals!==nt||Pe.morphColors!==Ut||Pe.morphTargetsCount!==ln||Pe.numLightProbeGrids!==kc(w.state.lightProbeGridArray)?dt=!0:(Pe.outputColorSpace!==xe||Pe.toneMapping!==St)&&(es=!0):(dt=!0,Pe.__version=B.version);let cn=Pe.currentProgram;(dt===!0||es===!0)&&(cn=es===!0?Yh(B,U,V,xe,St):cr(B,U,V),F&&B.isNodeMaterial&&F.onUpdateProgram(B,cn,Pe));let Kr=!1,Fi=!1,ts=!1;const ft=cn.getUniforms(),Jt=Pe.uniforms;if(pe.useProgram(cn.program)&&(Kr=!0,Fi=!0,ts=!0),B.id!==J&&(J=B.id,Fi=!0),Kr||se!==A){pe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ft.setValue(O,"projectionMatrix",A.projectionMatrix),ft.setValue(O,"viewMatrix",A.matrixWorldInverse);const Xt=ft.map.cameraPosition;Xt!==void 0&&Xt.setValue(O,Hn.setFromMatrixPosition(A.matrixWorld)),Ct.logarithmicDepthBuffer&&ft.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ft.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),se!==A&&(se=A,Fi=!0,ts=!0)}if(Pe.needsLights&&(pn.state.sunShadowMap.length>0&&ft.setValue(O,"sunShadowMap",pn.state.sunShadowMap,Ke),pn.state.directionalShadowMap.length>0&&ft.setValue(O,"directionalShadowMap",pn.state.directionalShadowMap,Ke),pn.state.spotShadowMap.length>0&&ft.setValue(O,"spotShadowMap",pn.state.spotShadowMap,Ke),pn.state.pointShadowMap.length>0&&ft.setValue(O,"pointShadowMap",pn.state.pointShadowMap,Ke)),V.isSkinnedMesh){ft.setOptional(O,V,"bindMatrix"),ft.setOptional(O,V,"bindMatrixInverse");const bt=V.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ft.setValue(O,"boneTexture",bt.boneTexture,Ke))}V.isBatchedMesh&&(ft.setOptional(O,V,"batchingTexture"),ft.setValue(O,"batchingTexture",V._matricesTexture,Ke),ft.setOptional(O,V,"batchingIdTexture"),ft.setValue(O,"batchingIdTexture",V._indirectTexture,Ke),ft.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&ft.setValue(O,"batchingColorTexture",V._colorsTexture,Ke));const Wn=Y.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&D.update(V,Y,cn),(Fi||Pe.receiveShadow!==V.receiveShadow)&&(Pe.receiveShadow=V.receiveShadow,ft.setValue(O,"receiveShadow",V.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Jt.envMapIntensity.value=U.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=qv()),Fi){if(ft.setValue(O,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&$h(Jt,ts),ge&&B.fog===!0&&fe.refreshFogUniforms(Jt,ge),fe.refreshMaterialUniforms(Jt,B,we,ze,w.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const bt=b;let Xt=0;for(const ei of w.state.lightProbeGridArray)ei.texture!==null&&(bt.textures[Xt]=ei.texture,bt.min[Xt]=ei.boundingBox.min,bt.max[Xt]=ei.boundingBox.max,bt.resolution[Xt]=ei.resolution,bt.intensity[Xt]=ei.intensity,Xt++);for(const ei in bt)bt[ei].length=Xt;Jt.probesSH.value=bt.textures,Jt.probesMin.value=bt.min,Jt.probesMax.value=bt.max,Jt.probesResolution.value=bt.resolution,Jt.probesIntensity.value=bt.intensity}zo.upload(O,Bc(Pe),Jt,Ke)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(zo.upload(O,Bc(Pe),Jt,Ke),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ft.setValue(O,"center",V.center),ft.setValue(O,"modelViewMatrix",V.modelViewMatrix),ft.setValue(O,"normalMatrix",V.normalMatrix),ft.setValue(O,"modelMatrix",V.matrixWorld),B.uniformsGroups!==void 0){const bt=B.uniformsGroups;for(let Xt=0,ei=bt.length;Xt<ei;Xt++){const Vc=bt[Xt];Se.update(Vc,cn),Se.bind(Vc,cn)}}return cn}function $h(A,U){A.ambientLightColor.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function Zh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(A,U,Y){const B=Ge.get(A);B.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=U,Ge.get(A.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:Y,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){const Y=Ge.get(A);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,Y=0){ie=A,te=U,z=Y;let B=null,V=!1,ge=!1;if(A){const xe=Ge.get(A);if(xe.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,xe.__webglFramebuffer),_e.copy(A.viewport),Ae.copy(A.scissor),Je=A.scissorTest,pe.viewport(_e),pe.scissor(Ae),pe.setScissorTest(Je),J=-1;return}else if(xe.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(xe.__hasExternalTextures)Ke.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const We=A.depthTexture;if(xe.__boundDepthTexture!==We){if(We!==null&&Ge.has(We)&&(A.width!==We.image.width||A.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}const Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ge=!0);const Oe=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Oe[U])?B=Oe[U][Y]:B=Oe[U],V=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?B=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(Oe)?B=Oe[Y]:B=Oe,_e.copy(A.viewport),Ae.copy(A.scissor),Je=A.scissorTest}else _e.copy(Be).multiplyScalar(we).round(),Ae.copy(pt).multiplyScalar(we).round(),Je=Tt;if(Y!==0&&(B=N),pe.bindFramebuffer(O.FRAMEBUFFER,B)&&pe.drawBuffers(A,B),pe.viewport(_e),pe.scissor(Ae),pe.setScissorTest(Je),V){const xe=Ge.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,Y)}else if(ge){const xe=U;for(let Ee=0;Ee<A.textures.length;Ee++){const Oe=Ge.get(A.textures[Ee]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ee,Oe.__webglTexture,Y,xe)}}else if(A!==null&&Y!==0){const xe=Ge.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,Y)}J=-1};function Hc(A){const U=Ge.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ct.textureFormatReadable(A.format),U.__typeReadable=Ct.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,Y,B,V,ge,Ce,xe=0){if(!(A&&A.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){const Oe=pe.getBoundFramebuffer(O.READ_FRAMEBUFFER);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Ee);try{const We=A.textures[xe],at=We.format,Ie=We.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);const nt=Hc(We);if(nt.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-B&&Y>=0&&Y<=A.height-V&&O.readPixels(U,Y,B,V,ce.convert(at),ce.convert(Ie),ge)}finally{pe.bindFramebuffer(O.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(A,U,Y,B,V,ge,Ce,xe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ee=Ee[Ce]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(U>=0&&U<=A.width-B&&Y>=0&&Y<=A.height-V){const Oe=pe.getBoundFramebuffer(O.READ_FRAMEBUFFER);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Ee);const We=A.textures[xe],at=We.format,Ie=We.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+xe);const nt=Hc(We);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ut=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ut),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(U,Y,B,V,ce.convert(at),ce.convert(Ie),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);const St=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Id(O,St,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ut),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Ut),O.deleteSync(St),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,Y=0){const B=Math.pow(2,-Y),V=Math.floor(A.image.width*B),ge=Math.floor(A.image.height*B),Ce=U!==null?U.x:0,xe=U!==null?U.y:0;Ke.setTexture2D(A,0),pe.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Ce,xe,V,ge),pe.unbindTexture()},this.copyTextureToTexture=function(A,U,Y=null,B=null,V=0,ge=0){let Ce,xe,Ee,Oe,We,at,Ie,nt,Ut;const St=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(Y!==null)Ce=Y.max.x-Y.min.x,xe=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Oe=Y.min.x,We=Y.min.y,at=Y.isBox3?Y.min.z:0;else{const ft=Math.pow(2,-V);Ce=Math.floor(A.width*ft),xe=Math.floor(A.height*ft),A.isDataArrayTexture?Ee=St.depth:A.isData3DTexture?Ee=Math.floor(St.depth*ft):Ee=1,Oe=0,We=0,at=0}B!==null?(Ie=B.x,nt=B.y,Ut=B.z):(Ie=0,nt=0,Ut=0);const _t=ce.convert(U.format),ln=ce.convert(U.type);let Pe;U.isData3DTexture?(Ke.setTexture3D(U,0),Pe=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ke.setTexture2DArray(U,0),Pe=O.TEXTURE_2D_ARRAY):(Ke.setTexture2D(U,0),Pe=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const pn=pe.getParameter(O.UNPACK_ROW_LENGTH),dt=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),es=pe.getParameter(O.UNPACK_SKIP_PIXELS),cn=pe.getParameter(O.UNPACK_SKIP_ROWS),Kr=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,St.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),pe.pixelStorei(O.UNPACK_SKIP_ROWS,We),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,at);const Fi=A.isDataArrayTexture||A.isData3DTexture,ts=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){const ft=Ge.get(A),Jt=Ge.get(U),Wn=Ge.get(ft.__renderTarget),bt=Ge.get(Jt.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Wn.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Xt=0;Xt<Ee;Xt++)Fi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,V,at+Xt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(U).__webglTexture,ge,Ut+Xt)),O.blitFramebuffer(Oe,We,Oe+Ce,We+xe,Ie,nt,Ie+Ce,nt+xe,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||A.isRenderTargetTexture||Ge.has(A)){const ft=Ge.get(A),Jt=Ge.get(U);pe.bindFramebuffer(O.READ_FRAMEBUFFER,H),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let Wn=0;Wn<Ee;Wn++)Fi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ft.__webglTexture,V,at+Wn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,V),ts?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Jt.__webglTexture,ge,Ut+Wn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Jt.__webglTexture,ge),V!==0?O.blitFramebuffer(Oe,We,Oe+Ce,We+xe,Ie,nt,Ie+Ce,nt+xe,O.COLOR_BUFFER_BIT,O.NEAREST):ts?O.copyTexSubImage3D(Pe,ge,Ie,nt,Ut+Wn,Oe,We,Ce,xe):O.copyTexSubImage2D(Pe,ge,Ie,nt,Oe,We,Ce,xe);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ts?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Pe,ge,Ie,nt,Ut,Ce,xe,Ee,_t,ln,St.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Pe,ge,Ie,nt,Ut,St.width,St.height,Ee,_t,St.data):O.texSubImage3D(Pe,ge,Ie,nt,Ut,Ce,xe,Ee,_t,ln,St):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ge,Ie,nt,Ce,xe,_t,ln,St.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ge,Ie,nt,St.width,St.height,_t,St.data):O.texSubImage2D(O.TEXTURE_2D,ge,Ie,nt,Ce,xe,_t,ln,St);pe.pixelStorei(O.UNPACK_ROW_LENGTH,pn),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,es),pe.pixelStorei(O.UNPACK_SKIP_ROWS,cn),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Kr),ge===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Pe),pe.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),pe.unbindTexture()},this.resetState=function(){te=0,z=0,ie=null,pe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Qn=["ironman","cap","thor","hulk","widow","hawkeye","witch","strange","panther","spiderman","marvel","vision"],kn={ironman:{id:"ironman",name:"Iron Man",alias:"Tony Stark",role:"TECH · FLIGHT",icon:"ironman",color:"#e3342b",color2:"#ffb52e",ui:"#ff6a4d",glow:"#72ecff",flight:!0,hp:145,speed:9.6,stats:{power:8,speed:8,mobility:10},desc:"Genius. Billionaire. Philanthropist. Armored in bleeding-edge Stark tech, Iron Man owns the sky with repulsors, missiles and the devastating Unibeam.",basic:{type:"ranged",label:"BLAST",dmg:21,rate:.22,speed:72,color:"#7cecff",fx:"repulsor",size:.24},abilities:[{name:"Repulsor Barrage",short:"BARRAGE",icon:"blast",cd:4,kind:"barrage",fx:"repulsor",count:6,interval:.06,dmg:15,speed:64,radius:.65,size:.3,color:"#6fe9ff",desc:"Rapid-fire volley of palm repulsor blasts."},{name:"Unibeam",short:"UNIBEAM",icon:"beam",cd:7,kind:"beam",fx:"unibeam",dmg:64,range:38,width:1.1,knock:10,color:"#8ff5ff",desc:"Chest-mounted particle beam that cuts through everything in its path."},{name:"Micro-Missiles",short:"MISSILES",icon:"rocket",cd:9,kind:"rain",fx:"missile",count:8,dmg:25,radius:3.1,range:30,interval:.07,color:"#ffb347",desc:"Homing micro-missile swarm that blankets nearby targets."},{name:"House Party Protocol",short:"HOUSE PARTY",icon:"rocket",cd:0,ult:!0,kind:"ultimate",fx:"houseparty",dmg:135,radius:18,heal:30,color:"#ffcf5a",desc:"Call in an Iron Legion missile strike from above. Devastating area bombardment."}]},cap:{id:"cap",name:"Captain America",alias:"Steve Rogers",role:"VANGUARD · GROUND",icon:"cap",color:"#2456ba",color2:"#e2474b",ui:"#5a93ff",glow:"#ffd66b",flight:!1,hp:170,speed:8.9,stats:{power:8,speed:7,mobility:7},desc:"The world's first super-soldier and its greatest tactical mind. Armed with an indestructible vibranium shield, he leads from the front.",basic:{type:"melee",label:"STRIKE",dmg:25,rate:.36,range:4,color:"#ffd66b",fx:"shieldbash"},abilities:[{name:"Shield Throw",short:"SHIELD",icon:"shield",cd:3.5,kind:"bolt",fx:"shield",count:1,dmg:31,speed:50,radius:.8,pierce:5,homing:2.4,size:.75,color:"#ff5b4d",desc:"Hurl the shield to ricochet between up to five enemies."},{name:"Shield Rush",short:"RUSH",icon:"dash",cd:5,kind:"dash",fx:"shieldrush",distance:13,dmg:39,radius:1.9,color:"#ffd66b",desc:"Charge through enemies behind a raised vibranium shield."},{name:"Liberty Slam",short:"SLAM",icon:"slam",cd:7,kind:"leap",fx:"star",distance:9,up:8.5,dmg:47,radius:5.3,color:"#ff5b4d",desc:"Leap high and crash down with a star-spangled shockwave."},{name:"Avengers Assemble",short:"ASSEMBLE",icon:"star",cd:0,ult:!0,kind:"ultimate",fx:"assemble",dmg:88,radius:13,heal:45,color:"#ffd66b",desc:"A rallying war cry that staggers every foe and restores your health."}]},thor:{id:"thor",name:"Thor",alias:"God of Thunder",role:"ASGARDIAN · FLIGHT",icon:"thor",color:"#2f5f9e",color2:"#9fd8ff",ui:"#7cc8ff",glow:"#8ee7ff",flight:!0,hp:180,speed:8.6,stats:{power:10,speed:7,mobility:9},desc:"King of Asgard and wielder of Mjolnir. The God of Thunder commands storms, lightning and the fury of the heavens themselves.",basic:{type:"melee",label:"STRIKE",dmg:29,rate:.45,range:4.2,color:"#8ee7ff",fx:"hammer"},abilities:[{name:"Lightning Bolt",short:"BOLT",icon:"bolt",cd:3.2,kind:"bolt",fx:"lightningbolt",count:1,dmg:42,speed:88,radius:2,chain:2,size:.7,color:"#8ee7ff",desc:"Hurl a charged bolt of lightning that arcs to nearby foes."},{name:"Chain Lightning",short:"CHAIN",icon:"i-chain",cd:6,kind:"chain",fx:"chain",count:5,dmg:32,range:15,stun:1.2,color:"#8ee7ff",desc:"Arc lightning between up to five enemies, stunning them."},{name:"Thunder Slam",short:"SLAM",icon:"slam",cd:7,kind:"nova",fx:"thunder",dmg:53,radius:8.2,stun:1.8,knock:12,color:"#8ee7ff",desc:"Summon a thunderclap around you that stuns everything nearby."},{name:"God of Thunder",short:"GODSTORM",icon:"storm",cd:0,ult:!0,kind:"strike",fx:"storm",count:9,dmg:70,radius:4.2,range:40,stun:2.4,interval:.09,color:"#c5f2ff",desc:"The sky splits open. Nine bolts of divine lightning hammer the battlefield."}]},hulk:{id:"hulk",name:"Hulk",alias:"Bruce Banner",role:"BRUISER · GROUND",icon:"hulk",color:"#3f8c33",color2:"#a5ff6b",ui:"#8ee867",glow:"#a5ff6b",flight:!1,scale:1.36,hp:250,speed:8.4,stats:{power:10,speed:5,mobility:6},desc:"The strongest there is. When Bruce Banner loses control, the Jade Giant smashes through anything standing in his way.",basic:{type:"melee",label:"SMASH",dmg:40,rate:.56,range:4.8,color:"#a5ff6b",fx:"hulksmash"},abilities:[{name:"Thunder Clap",short:"CLAP",icon:"clap",cd:4,kind:"nova",fx:"clap",dmg:46,radius:7.5,knock:22,color:"#b6ff8a",desc:"A concussive thunderclap that sends enemies flying."},{name:"Gamma Leap",short:"LEAP",icon:"leap",cd:4.5,kind:"leap",fx:"hulksmash",distance:19,up:14.5,dmg:52,radius:6.2,color:"#9dff6b",desc:"Soar across the city and smash down like a meteor."},{name:"Seismic Slam",short:"SLAM",icon:"slam",cd:7,kind:"nova",fx:"seismic",dmg:64,radius:9.6,knock:15,stun:1.2,color:"#9dff6b",desc:"Ground-shaking double-fist smash with massive reach."},{name:"Worldbreaker",short:"WORLDBRK",icon:"fist",cd:0,ult:!0,kind:"ultimate",fx:"worldbreaker",dmg:138,radius:14,heal:55,color:"#9dff6b",desc:"Unleash the Hulk's bottomless rage in a chain of earth-shattering blows."}]},widow:{id:"widow",name:"Black Widow",alias:"Natasha Romanoff",role:"SPY · GROUND",icon:"widow",color:"#2a2c36",color2:"#e5314a",ui:"#ff5b6e",glow:"#ff4d6d",flight:!1,hp:130,speed:10.4,stats:{power:6,speed:10,mobility:8},desc:"Master spy, martial artist and assassin. Natasha turns every battlefield into her Red Room with acrobatics, gadgets and lethal precision.",basic:{type:"ranged",label:"STRIKE",dmg:15,rate:.15,speed:68,color:"#ff5b6e",fx:"bite",size:.17},abilities:[{name:"Widow's Bite",short:"BITE",icon:"zap",cd:3,kind:"barrage",fx:"bite",count:5,interval:.055,dmg:20,speed:78,radius:.6,size:.22,stun:1,color:"#ff4d6d",desc:"Rapid-fire electro-stun darts from her gauntlets."},{name:"Acrobatic Strike",short:"STRIKE",icon:"dash",cd:4,kind:"dash",fx:"acrobat",distance:12,dmg:39,radius:2.3,color:"#ff4d6d",desc:"A flipping kick-flurry that tears through a line of foes."},{name:"Taser Grenade",short:"TASER",icon:"blast",cd:7,kind:"bolt",fx:"grenade",count:1,dmg:45,speed:38,radius:4.2,stun:2.2,size:.34,color:"#ff6b81",desc:"Lob an electric grenade that shocks and stuns a crowd."},{name:"Red Room Onslaught",short:"ONSLAUGHT",icon:"spin",cd:0,ult:!0,kind:"spin",duration:1.8,interval:.15,radius:5.2,tickDmg:11,color:"#ff4d6d",fx:"redroom",desc:"A whirlwind of takedowns and widow bites against everything nearby."}]},hawkeye:{id:"hawkeye",name:"Hawkeye",alias:"Clint Barton",role:"MARKSMAN · GROUND",icon:"hawkeye",color:"#5a2b9a",color2:"#b7ff5e",ui:"#b58cff",glow:"#c7ff5e",flight:!1,hp:135,speed:9,stats:{power:7,speed:8,mobility:7},desc:"The greatest marksman alive. Clint Barton never misses — and every arrow in his quiver is a different kind of trouble.",basic:{type:"ranged",label:"SHOOT",dmg:26,rate:.31,speed:92,color:"#c7ff5e",fx:"arrow",size:.28},abilities:[{name:"Explosive Arrow",short:"BOOM",icon:"rocket",cd:3.5,kind:"bolt",fx:"explosivearrow",count:1,dmg:46,speed:74,radius:4.3,size:.4,color:"#ff9f43",desc:"A trick arrow tipped with a volatile warhead."},{name:"Trick Shot",short:"TRICK",icon:"arrows",cd:5,kind:"barrage",fx:"arrow",count:5,spread:15,interval:.05,dmg:21,speed:86,size:.3,color:"#c7ff5e",desc:"A fan of five precision arrows in a single breath."},{name:"Grapple Zip",short:"ZIP",icon:"grapple",cd:4,kind:"dash",fx:"grapple",distance:18,dmg:31,radius:2,color:"#c7ff5e",desc:"Fire a grapple line and zip across the battlefield."},{name:"Rain of Arrows",short:"ARROWRAIN",icon:"rain",cd:0,ult:!0,kind:"rain",fx:"arrowrain",count:14,dmg:25,radius:3.3,range:30,interval:.055,color:"#e9ff9c",desc:"Blot out the sky with fourteen explosive arrows."}]},witch:{id:"witch",name:"Scarlet Witch",alias:"Wanda Maximoff",role:"MYSTIC · FLIGHT",icon:"witch",color:"#a8173b",color2:"#ff567c",ui:"#ff5c8a",glow:"#ff3c78",flight:!0,hp:130,speed:8.8,stats:{power:9,speed:7,mobility:9},desc:"Nexus being and wielder of chaos magic. Wanda twists probability, rewrites reality and turns the tide with a thought.",basic:{type:"ranged",label:"BLAST",dmg:24,rate:.26,speed:58,color:"#ff466e",fx:"chaos",size:.28},abilities:[{name:"Hex Bolt",short:"HEX BOLT",icon:"hex",cd:3.2,kind:"bolt",fx:"chaos",count:3,spread:11,dmg:25,speed:54,radius:1.9,size:.34,color:"#ff466e",desc:"A triplicate volley of reality-warping hex bolts."},{name:"Chaos Sphere",short:"CHAOS",icon:"orb",cd:6.5,kind:"bolt",fx:"chaosorb",count:1,dmg:62,speed:28,radius:5.6,slow:2.5,size:.7,color:"#ff3c78",desc:"A slow-moving orb of chaos that erupts on impact."},{name:"Telekinesis",short:"LIFT",icon:"telekinesis",cd:7,kind:"nova",fx:"telekinesis",dmg:54,radius:10,knock:8,stun:1.8,color:"#ff466e",desc:"Lift nearby enemies into the air and crush them back down."},{name:"Reality Warp",short:"WARP",icon:"chaos",cd:0,ult:!0,kind:"ultimate",fx:"realitywarp",dmg:142,radius:20,heal:40,color:"#ff3c78",desc:"Rewrite reality in a crimson eruption that consumes all nearby foes."}]},strange:{id:"strange",name:"Doctor Strange",alias:"Stephen Strange",role:"SORCERER · FLIGHT",icon:"strange",color:"#20489a",color2:"#ffb44a",ui:"#ffbd5c",glow:"#ffb44a",flight:!0,hp:135,speed:8.9,stats:{power:9,speed:7,mobility:9},desc:"Master of the Mystic Arts and former Sorcerer Supreme. Strange bends space and time with eldritch energy and forbidden spells.",basic:{type:"ranged",label:"CAST",dmg:23,rate:.27,speed:60,color:"#ffb44a",fx:"mystic",size:.26},abilities:[{name:"Eldritch Bolts",short:"BOLTS",icon:"spark",cd:3,kind:"barrage",fx:"mystic",count:4,spread:9,interval:.065,dmg:23,speed:66,radius:.7,size:.3,color:"#ffb44a",desc:"A rapid volley of searing eldritch bolts."},{name:"Mirror Dimension",short:"MIRROR",icon:"portal",cd:6,kind:"nova",fx:"mirror",dmg:48,radius:9.5,slow:3.2,stun:.8,color:"#7fffd4",desc:"Fold space around you, fracturing and slowing enemies."},{name:"Portal Blink",short:"BLINK",icon:"blink",cd:5,kind:"dash",teleport:!0,fx:"portal",distance:17,dmg:43,radius:3.5,color:"#ffb44a",desc:"Open a portal, step through and emerge in a mystic burst."},{name:"Time Loop",short:"TIMELOOP",icon:"eye",cd:0,ult:!0,kind:"ultimate",fx:"timeloop",dmg:128,radius:22,heal:35,stun:3.5,color:"#ffae42",desc:"Freeze time in a crimson loop and shatter it with mystic force."}]},panther:{id:"panther",name:"Black Panther",alias:"T'Challa",role:"KING · GROUND",icon:"panther",color:"#3d2c78",color2:"#a56bff",ui:"#b27aff",glow:"#a56bff",flight:!1,hp:160,speed:9.9,stats:{power:8,speed:9,mobility:8},desc:"King of Wakanda, protected by a vibranium suit that absorbs energy and returns it with interest. Grace, ferocity and honor.",basic:{type:"melee",label:"SLASH",dmg:31,rate:.32,range:4.1,color:"#b168ff",fx:"claw"},abilities:[{name:"Vibranium Slash",short:"CLAWS",icon:"claw",cd:3.5,kind:"dash",fx:"pantherslash",distance:11,dmg:45,radius:2.1,color:"#b168ff",desc:"Kinetic claw dash straight through your targets."},{name:"Kinetic Pulse",short:"PULSE",icon:"pulse",cd:6,kind:"nova",fx:"kinetic",dmg:55,radius:8.2,knock:13,color:"#b168ff",desc:"Release stored kinetic energy in a purple shockwave."},{name:"Pounce",short:"POUNCE",icon:"leap",cd:4.5,kind:"leap",fx:"pounce",distance:15,up:9.5,dmg:43,radius:4.7,color:"#c894ff",desc:"Leap onto your prey with claws extended."},{name:"Ancestral Fury",short:"FURY",icon:"panther",cd:0,ult:!0,kind:"spin",duration:1.7,interval:.17,radius:7.2,tickDmg:19,heal:35,color:"#b168ff",fx:"ancestral",desc:"Channel the power of the ancestors in a swirling vibranium storm."}]},spiderman:{id:"spiderman",name:"Spider-Man",alias:"Peter Parker",role:"ACROBAT · GROUND",icon:"spidey",color:"#c62330",color2:"#3a78ff",ui:"#ff5a5a",glow:"#eaf2ff",flight:!1,hp:140,speed:10.9,stats:{power:7,speed:10,mobility:10},desc:"Your friendly neighborhood Spider-Man. Grapple across the city, snare enemies in webs and strike before they even know he's there.",basic:{type:"ranged",label:"WEB",dmg:20,rate:.2,speed:76,color:"#eaf2ff",fx:"web",size:.22},abilities:[{name:"Web Strike",short:"ZIP",icon:"web",cd:3,kind:"webzip",fx:"webstrike",dmg:41,radius:2.7,range:20,color:"#eaf2ff",desc:"Zip to the nearest enemy and slam into them."},{name:"Web Swing",short:"SWING",icon:"swing",cd:4,kind:"leap",fx:"webswing",distance:21,up:10.5,dmg:25,radius:3.6,color:"#eaf2ff",desc:"Swing high across the plaza and crash down on foes."},{name:"Web Bomb",short:"WEB BOMB",icon:"webbomb",cd:6,kind:"bolt",fx:"webbomb",count:1,dmg:39,speed:40,radius:5.2,stun:2.5,size:.45,color:"#dfeaff",desc:"Burst of web fluid that traps enemies in place."},{name:"Spider-Sense Strike",short:"SENSE",icon:"spidey",cd:0,ult:!0,kind:"ultimate",fx:"spiderstrike",dmg:132,radius:18,heal:25,color:"#ff5a5a",desc:"Spider-sense flares — flash-strike every threat in range."}]},marvel:{id:"marvel",name:"Captain Marvel",alias:"Carol Danvers",role:"COSMIC · FLIGHT",icon:"marvel",color:"#1f4fae",color2:"#ffd24a",ui:"#ffd45e",glow:"#ffd76a",flight:!0,hp:185,speed:10.2,stats:{power:10,speed:8,mobility:10},desc:"Cosmically empowered and utterly fearless. Carol Danvers hits like a meteor and can go binary to unleash a supernova.",basic:{type:"ranged",label:"BLAST",dmg:27,rate:.24,speed:80,color:"#ffd76a",fx:"photon",size:.28},abilities:[{name:"Photon Punch",short:"PUNCH",icon:"punch",cd:3.5,kind:"dash",fx:"photonpunch",distance:14,dmg:49,radius:2.3,color:"#ffe17a",desc:"Rocket forward with a glowing cosmic haymaker."},{name:"Stellar Burst",short:"BURST",icon:"star",cd:6,kind:"nova",fx:"stellar",dmg:57,radius:8.6,knock:12,color:"#ffd76a",desc:"Detonate a burst of stellar energy around you."},{name:"Photon Beam",short:"BEAM",icon:"beam",cd:7,kind:"beam",fx:"photonbeam",dmg:67,range:40,width:1.4,knock:8,color:"#ffe17a",desc:"A searing beam of concentrated photon energy."},{name:"Binary Form",short:"BINARY",icon:"binary",cd:0,ult:!0,kind:"ultimate",fx:"binary",dmg:152,radius:24,heal:60,color:"#ffe17a",desc:"Go binary and unleash a supernova that lights up the sky."}]},vision:{id:"vision",name:"Vision",alias:"Synthetic Avenger",role:"SYNTHETIC · FLIGHT",icon:"vision",color:"#2c7b52",color2:"#ffe066",ui:"#ffe169",glow:"#ffe066",flight:!0,hp:145,speed:8.9,stats:{power:9,speed:7,mobility:9},desc:"An android forged from vibranium and powered by the Mind Stone. Vision phases through matter and wields solar energy at will.",basic:{type:"ranged",label:"BLAST",dmg:25,rate:.26,speed:68,color:"#ffe066",fx:"solar",size:.27},abilities:[{name:"Solar Beam",short:"SOLAR",icon:"beam",cd:4,kind:"beam",fx:"solarbeam",dmg:53,range:34,width:.95,color:"#ffe066",desc:"A focused beam fired from the Mind Stone."},{name:"Phase Dash",short:"PHASE",icon:"phase",cd:4,kind:"dash",teleport:!0,fx:"phase",distance:15,dmg:41,radius:2.9,invuln:.7,color:"#ffe066",desc:"Phase through danger and rematerialize with a solar pulse."},{name:"Density Slam",short:"SLAM",icon:"slam",cd:6,kind:"nova",fx:"density",dmg:51,radius:8.2,knock:16,color:"#ffe066",desc:"Become super-dense and send enemies flying."},{name:"Mind Stone Overload",short:"OVERLOAD",icon:"gem",cd:0,ult:!0,kind:"ultimate",fx:"mindstone",dmg:136,radius:22,heal:40,color:"#ffe066",desc:"Overload the Mind Stone in a searing golden pulse."}]}},nf=[{title:"ULTRON INCURSION",desc:"Neutralize the Ultron squad",x:0,z:22,enemyCount:6,kind:"mixed"},{title:"STARK EXPO BREAK-IN",desc:"Drive HYDRA off the expo floor",x:60,z:60,enemyCount:7,kind:"mixed"},{title:"HARBOR SIGNAL",desc:"Destroy the rogue Ultron cell",x:180,z:-180,enemyCount:7,kind:"mixed"},{title:"MIDTOWN AMBUSH",desc:"Stop the HYDRA weapons convoy",x:-60,z:-60,enemyCount:8,kind:"mixed"},{title:"UPPER WEST SIEGE",desc:"Break the Chitauri drone swarm",x:-180,z:-180,enemyCount:8,kind:"mixed"},{title:"EAST RIVER RAID",desc:"Repel the invasion vanguard",x:180,z:180,enemyCount:9,kind:"mixed"},{title:"GREENWICH SORCERY",desc:"Seal the dimensional breach",x:-180,z:180,enemyCount:9,kind:"mixed"},{title:"WAKANDA DAY",desc:"Defend the embassy from mercenaries",x:60,z:-60,enemyCount:10,kind:"mixed"}],Kv=[[-14,38],[16,36],[-34,20],[34,18],[-41,-8],[41,-10],[-38,-34],[40,-37],[-14,-22],[16,-22],[-49,44],[49,44],[-24,4],[24,2],[60,40],[60,-40],[-60,42],[-60,-42],[0,60],[0,-60],[120,0],[-120,0],[0,120],[0,-120],[120,60],[-120,60],[120,-60],[-120,-60],[180,0],[0,180],[-180,0],[0,-180]],$v=[{name:"Avengers Plaza",x:0,z:0,r:92},{name:"Stark District",x:120,z:30,r:62},{name:"Hell's Kitchen",x:-120,z:30,r:62},{name:"Oscorp Heights",x:120,z:-120,r:62},{name:"Avengers Tower",x:-90,z:-120,r:62},{name:"Greenwich Village",x:-120,z:120,r:62},{name:"Wakandan Quarter",x:120,z:120,r:62},{name:"Upper Bay",x:150,z:-210,r:62},{name:"Harbor District",x:-150,z:210,r:62}];function Zv(n,e){let t="New York City",i=1e9;for(const s of $v){const r=Math.hypot(n-s.x,e-s.z);r<s.r&&r<i&&(t=s.name,i=r)}return t}function _c(n){return 160+(n-1)*130}const Ve=Math.PI*2,ke=(n,e,t)=>Math.max(e,Math.min(t,n)),st=(n,e,t)=>n+(e-n)*t,hn=(n,e,t,i)=>st(n,e,1-Math.exp(-t*i)),De=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n),Jv=(n,e)=>Math.floor(De(n,e+1)),Eh=n=>n[Math.floor(Math.random()*n.length)],Vi=n=>1-Math.pow(1-n,3),sf=n=>n*n*(3-2*n),aa=(n,e)=>{let t=(e-n)%Ve;return t>Math.PI&&(t-=Ve),t<-Math.PI&&(t+=Ve),t};function Qv(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.22,"rgba(255,255,255,0.9)"),t.addColorStop(.5,"rgba(255,255,255,0.32)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128);const i=new gs(n);return i.colorSpace=Yt,i}function jv(){const n=document.createElement("canvas");n.width=n.height=128;const e=n.getContext("2d");for(let i=0;i<10;i++){const s=34+Math.random()*60,r=34+Math.random()*60,o=22+Math.random()*26,a=e.createRadialGradient(s,r,0,s,r,o);a.addColorStop(0,"rgba(255,255,255,0.24)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,0,128,128)}return new gs(n)}const e_=Qv(),t_=jv();function Vt(n="#ffffff",e=1,t=1){const i=new uc({map:e_,color:n,transparent:!0,opacity:t,blending:xn,depthWrite:!1,toneMapped:!1,fog:!1}),s=new Kf(i);return s.scale.setScalar(e),s}class n_{constructor(e,t){this.scene=e,this.camera=t,this.items=[],this.dummy=new en,this.tmpColor=new Ue,this.maxParticles=520,this.parts=[];for(let r=0;r<this.maxParticles;r++)this.parts.push({active:!1,pos:new R,vel:new R,life:0,max:1,size:.2,grav:10,drag:.9,color:new Ue});this.partCursor=0;const i=new Rn(.5,0),s=new rt({color:16777215,transparent:!0,opacity:1,blending:xn,depthWrite:!1,toneMapped:!1});this.partMesh=new Rr(i,s,this.maxParticles),this.partMesh.instanceMatrix.setUsage(Cd),this.partMesh.frustumCulled=!1;for(let r=0;r<this.maxParticles;r++)this.partMesh.setColorAt(r,this.tmpColor.setRGB(0,0,0)),this.dummy.position.set(0,-999,0),this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.partMesh.setMatrixAt(r,this.dummy.matrix);this.partMesh.instanceColor.needsUpdate=!0,e.add(this.partMesh),this.ringGeo=new Jn(.8,1,56,1),this.ringGeo.rotateX(-Math.PI/2),this.slashGeo=new Jn(.55,1,28,1,-.85,1.7),this.slashGeo.rotateX(-Math.PI/2),this.sphereGeo=new an(1,18,12),this.planeGeo=new jt(1,1),this.cylGeo=new tn(1,1,1,10,1,!0),this.lineGeo=new Kt,this.popupLayer=document.getElementById("dmg-layer"),this.flashEl=document.getElementById("flash"),this.popCount=0}burst(e,t="#ffffff",i=16,s={}){const{speed:r=9,up:o=3,grav:a=14,size:l=.26,life:c=.6,spread:u=1,dir:h=null,drag:f=.9,bright:g=1.6}=s,x=this.tmpColor.set(t).multiplyScalar(g);for(let _=0;_<i;_++){const p=this.parts[this.partCursor];this.partCursor=(this.partCursor+1)%this.maxParticles,p.active=!0,p.pos.copy(e),p.pos.x+=De(-.3,.3)*u,p.pos.y+=De(-.1,.3)*u,p.pos.z+=De(-.3,.3)*u;const m=De(0,Ve),M=Math.pow(Math.random(),.6);p.vel.set(Math.cos(m)*M*r*u,De(.25,1)*r*.65+o,Math.sin(m)*M*r*u),h&&(p.vel.x+=h.x*r,p.vel.z+=h.z*r),p.life=p.max=c*De(.55,1.25),p.size=l*De(.55,1.35),p.grav=a,p.drag=f,p.color.copy(x)}}ring(e,t={}){const{color:i="#ffcf5a",from:s=.6,to:r=5,dur:o=.45,thickness:a=1,y:l=.09,opacity:c=1,tilt:u=0,delay:h=0,bright:f=1.8}=t,g=new rt({color:new Ue(i).multiplyScalar(f),transparent:!0,opacity:0,blending:xn,depthWrite:!1,side:Pt,toneMapped:!1,fog:!1}),x=new re(this.ringGeo,g);x.position.copy(e),x.position.y+=l,x.rotation.x=u,x.visible=h<=0,this.scene.add(x),this.items.push({obj:x,t:-h,dur:o,update:_=>{if(_<=0){x.visible=!1;return}const p=Vi(_),m=st(s,r,p);x.scale.set(m,1,m),g.opacity=(1-_)*c,g.color.set(i).multiplyScalar(f)},cleanup:()=>{g.dispose()}})}flashSphere(e,t="#ffffff",i=2.5,s=.28,r=.7){const o=new rt({color:new Ue(t).multiplyScalar(1.5),transparent:!0,opacity:r,blending:xn,depthWrite:!1,toneMapped:!1,fog:!1}),a=new re(this.sphereGeo,o);a.position.copy(e),a.scale.setScalar(i*.5),this.scene.add(a),this.items.push({obj:a,t:0,dur:s,update:l=>{a.scale.setScalar(st(i*.45,i,Vi(l))),o.opacity=(1-l)*r},cleanup:()=>o.dispose()})}pillar(e,t="#ffffff",i=6,s=.8,r=.5,o=0){const a=new rt({color:new Ue(t).multiplyScalar(1.4),transparent:!0,opacity:0,blending:xn,depthWrite:!1,side:Pt,toneMapped:!1,fog:!1}),l=new tn(s*.65,s,i,14,1,!0),c=new re(l,a);c.position.copy(e),c.position.y+=i*.5,this.scene.add(c);let u=0;this.items.push({obj:c,t:-o,dur:r,update:(h,f)=>{if(h<=0)return;u+=f*4,c.rotation.y=u;const g=.65+.35*Vi(Math.min(1,h*2.5));c.scale.set(g,1,g),a.opacity=Math.sin(Math.min(1,h)*Math.PI)*.55},cleanup:()=>{a.dispose(),l.dispose()}})}beam(e,t,i="#ffffff",s=.5,r=.28,o={}){const{core:a=!0,opacity:l=1,glow:c=1.6}=o,u=new R().copy(e),h=new R().copy(t),f=new R().subVectors(h,u),g=f.length();if(g<.01)return;const x=new R().addVectors(u,h).multiplyScalar(.5),_=new Ji().setFromUnitVectors(new R(0,1,0),f.clone().normalize()),p=new tt,m=new rt({color:new Ue(i).multiplyScalar(c),transparent:!0,opacity:l,blending:xn,depthWrite:!1,side:Pt,toneMapped:!1,fog:!1}),M=new re(this.cylGeo,m);M.position.copy(x),M.quaternion.copy(_),M.scale.set(s*.5,g,s*.5),p.add(M);let y=null;if(a){y=new rt({color:new Ue("#ffffff").multiplyScalar(2),transparent:!0,opacity:l,blending:xn,depthWrite:!1,side:Pt,toneMapped:!1,fog:!1});const v=new re(this.cylGeo,y);v.position.copy(x),v.quaternion.copy(_),v.scale.set(s*.22,g,s*.22),p.add(v)}const b=Vt(i,s*5.5,l);b.position.copy(u);const E=Vt(i,s*6.5,l);E.position.copy(h),p.add(b,E),this.scene.add(p);let w=0;this.items.push({obj:p,t:0,dur:r,update:(v,S)=>{w+=S;const P=1+Math.sin(w*70)*.12,C=Math.max(.01,s*(.65+.5*Math.min(1,v*3))*P);M.scale.x=C*.75,M.scale.z=C*.75;const I=v<.55?1:1-(v-.55)/.45;m.opacity=l*I,y&&(y.opacity=l*I),b.material.opacity=l*I,E.material.opacity=l*I},cleanup:()=>{m.dispose(),y?.dispose(),b.material.dispose(),E.material.dispose()}})}lightning(e,t,i="#8ee7ff",s={}){const{dur:r=.26,jag:o=.9,segments:a=9,width:l=1,opacity:c=1,branches:u=2}=s,h=new tt,f=new R().copy(e),g=new R().copy(t),x=new R().subVectors(g,f),_=x.length();if(_<.05)return;const p=new R(-x.z,0,x.x).normalize();p.lengthSq()<.01&&p.set(1,0,0);const m=new R().crossVectors(x.clone().normalize(),p).normalize(),M=[],y=(w,v,S,P,C,I)=>{const F=[];for(let te=0;te<=P;te++){const z=te/P,ie=new R().lerpVectors(w,v,z);if(te>0&&te<P){const J=Math.sin(z*Math.PI)*S*_*.11;ie.addScaledVector(p,De(-1,1)*J).addScaledVector(m,De(-1,1)*J*.6)}F.push(ie)}const N=new Kt().setFromPoints(F),H=new Jf({color:new Ue(i).multiplyScalar(C),transparent:!0,opacity:I,blending:xn,depthWrite:!1,toneMapped:!1,fog:!1});M.push(H);const X=new o0(N,H);return h.add(X),{pts:F,geo:N,mat:H}},b=y(f,g,o*l,a,2.2,c);y(f,g,o*l*1.45,a,1,c*.75);for(let w=0;w<u;w++){const v=Math.floor(De(2,a-1)),S=b.pts[v],P=S.clone().add(new R(De(-1,1),De(-1.1,.2),De(-1,1)).multiplyScalar(_*.13)),C=y(S,P,o*.45,4,.9,c*.6);C.geo.userData.side=!0}this.scene.add(h);const E=this;this.items.push({obj:h,t:0,dur:r,update:w=>{const v=(1-w)*(.72+Math.random()*.28);for(const S of M)S.opacity=v*c},cleanup:()=>{for(const w of M)w.dispose();h.traverse(w=>{w.geometry&&w.geometry!==E.lineGeo&&w.geometry.dispose()})}})}slash(e,t,i="#ffcf5a",s={}){const{scale:r=2.6,dur:o=.24,angle:a=0,tilt:l=.25,inner:c=.55}=s,u=new rt({color:new Ue(i).multiplyScalar(1.8),transparent:!0,opacity:.95,blending:xn,depthWrite:!1,side:Pt,toneMapped:!1,fog:!1}),h=new Jn(c,1,26,1,-.95,1.9);h.rotateX(-Math.PI/2);const f=new re(h,u);f.position.copy(e),f.position.y+=1.1,f.rotation.set(0,t+a,l),f.scale.setScalar(r*.8),this.scene.add(f),this.items.push({obj:f,t:0,dur:o,update:g=>{const x=r*(.8+.35*Vi(g));f.scale.set(x,1,x),f.rotation.y=t+a+g*.7,u.opacity=(1-g*g)*.95},cleanup:()=>{u.dispose(),h.dispose()}})}portal(e,t="#ffb44a",{radius:i=2.4,dur:s=.75,delay:r=0}={}){const o=new tt,a=[];for(let c=0;c<3;c++){const u=new Jn(i*(.55+c*.16),i*(.55+c*.16)+.11,36,1,0,Math.PI*1.6),h=new rt({color:new Ue(t).multiplyScalar(1.8-c*.25),transparent:!0,opacity:.9,side:Pt,blending:xn,depthWrite:!1,toneMapped:!1,fog:!1});a.push({mat:h,geo:u});const f=new re(u,h);f.rotation.z=c*2.1,o.add(f)}const l=Vt(t,i*3.2,.75);o.add(l),o.position.copy(e),o.position.y+=1.3,this.scene.add(o),this.items.push({obj:o,t:-r,dur:s,update:c=>{if(c<=0){o.visible=!1;return}o.visible=!0,o.children.forEach(f=>{f.isMesh&&(f.rotation.z+=.16),f.isSprite&&(f.material.rotation+=.1)});const u=.4+.75*Vi(Math.min(1,c*2.6));o.scale.setScalar(u);const h=c>.7?1-(c-.7)/.3:1;for(const f of a)f.mat.opacity=.85*h;l.material.opacity=.7*h},cleanup:()=>{for(const c of a)c.mat.dispose(),c.geo.dispose();l.material.dispose()}})}pop(e,t,i="hit"){if(!this.popupLayer||this.popCount>26)return;const s=new R().copy(e);if(s.y+=2,s.project(this.camera),s.z>1)return;const r=(s.x*.5+.5)*window.innerWidth,o=(-s.y*.5+.5)*window.innerHeight,a=document.createElement("div");a.className=`dmg dmg-${i}`,a.textContent=t,a.style.left=`${r+De(-18,18)}px`,a.style.top=`${o+De(-10,10)}px`,this.popupLayer.appendChild(a),this.popCount++,setTimeout(()=>{a.remove(),this.popCount--},850)}flash(e="#ffcf5a",t=.25,i=240){this.flashEl&&(this.flashEl.style.background=e,this.flashEl.animate([{opacity:t},{opacity:0}],{duration:i,easing:"ease-out"}))}smooth(e,t="#ffffff",i=3,s=.9){const r=new uc({map:t_,color:new Ue(t),transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1}),o=new Kf(r);o.position.copy(e),o.position.y+=1,o.scale.setScalar(i),this.scene.add(o),this.items.push({obj:o,t:0,dur:s,update:a=>{const l=i*(.6+Vi(a)*1.4);o.scale.setScalar(l),o.position.y+=.012,r.opacity=(1-a)*.5,r.rotation+=.01},cleanup:()=>r.dispose()})}update(e){for(let t=0;t<this.maxParticles;t++){const i=this.parts[t];if(!i.active)continue;if(i.life-=e,i.life<=0){i.active=!1,this.dummy.position.set(0,-999,0),this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.partMesh.setMatrixAt(t,this.dummy.matrix);continue}i.vel.y-=i.grav*e,i.vel.multiplyScalar(Math.pow(i.drag,e*60)),i.pos.addScaledVector(i.vel,e),i.pos.y<.08&&(i.pos.y=.08,i.vel.y=Math.abs(i.vel.y)*.35,i.vel.x*=.7,i.vel.z*=.7);const s=i.life/i.max,r=i.size*Math.sqrt(s)*2;this.dummy.position.copy(i.pos),this.dummy.rotation.set(i.life*7,i.life*5,0),this.dummy.scale.setScalar(Math.max(1e-4,r)),this.dummy.updateMatrix(),this.partMesh.setMatrixAt(t,this.dummy.matrix),this.tmpColor.copy(i.color).multiplyScalar(.25+s*.9),this.partMesh.setColorAt(t,this.tmpColor)}this.partMesh.instanceMatrix.needsUpdate=!0,this.partMesh.instanceColor&&(this.partMesh.instanceColor.needsUpdate=!0);for(let t=this.items.length-1;t>=0;t--){const i=this.items[t];if(i.t+=e,i.t<0)continue;const s=Math.min(1,i.t/i.dur);i.update(s,e),s>=1&&(this.scene.remove(i.obj),i.cleanup?.(),this.items.splice(t,1))}}clear(){for(const e of this.items)this.scene.remove(e.obj),e.cleanup?.();this.items.length=0;for(let e=0;e<this.maxParticles;e++){const t=this.parts[e];t.active&&(t.active=!1,this.dummy.position.set(0,-999,0),this.dummy.scale.setScalar(1e-4),this.dummy.updateMatrix(),this.partMesh.setMatrixAt(e,this.dummy.matrix))}this.partMesh.instanceMatrix.needsUpdate=!0}}class i_{constructor(){this.ctx=null,this.master=null,this.muted=!1,this.ambient=null,this.noiseBuf=null}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.55,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate*1.5;this.noiseBuf=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const i=this.noiseBuf.getChannelData(0);for(let s=0;s<t;s++)i[s]=Math.random()*2-1}catch{this.ctx=null}}setMuted(e){this.muted=e,this.master&&this.master.gain.setTargetAtTime(e?0:.55,this.ctx.currentTime,.04)}startAmbient(){if(!(!this.ctx||this.ambient))try{const e=this.ctx,t=e.createGain();t.gain.value=0;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=260;const s=[];for(const[a,l,c]of[[55,0,.16],[82.4,4,.09],[110,-5,.06],[164.8,3,.035]]){const u=e.createOscillator();u.type="sawtooth",u.frequency.value=a,u.detune.value=l;const h=e.createGain();h.gain.value=c,u.connect(h),h.connect(i),u.start(),s.push(u)}i.connect(t),t.connect(this.master);const r=e.createOscillator();r.frequency.value=.07;const o=e.createGain();o.gain.value=60,r.connect(o),o.connect(i.frequency),r.start(),s.push(r),t.gain.setTargetAtTime(.38,e.currentTime,2.5),this.ambient={g:t,oscs:s}}catch{}}tone(e,t,i,s="sine",r=.1,o=0,a=null){const l=this.ctx;if(!l)return;const c=l.currentTime+o,u=l.createOscillator();u.type=s,u.frequency.setValueAtTime(Math.max(20,e),c),u.frequency.exponentialRampToValueAtTime(Math.max(20,t),c+i);const h=l.createGain();h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(r,c+.008),h.gain.exponentialRampToValueAtTime(1e-4,c+i),u.connect(h),h.connect(a||this.master),u.start(c),u.stop(c+i+.03)}noise(e,t=.1,i=1200,s=300,r="lowpass",o=.8,a=0){const l=this.ctx;if(!l)return;const c=l.currentTime+a,u=l.createBufferSource();u.buffer=this.noiseBuf,u.loop=!0;const h=l.createBiquadFilter();h.type=r,h.Q.value=o,h.frequency.setValueAtTime(Math.max(30,i),c),h.frequency.exponentialRampToValueAtTime(Math.max(30,s),c+e);const f=l.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.exponentialRampToValueAtTime(t,c+Math.min(.02,e*.2)),f.gain.exponentialRampToValueAtTime(1e-4,c+e),u.connect(h),h.connect(f),f.connect(this.master),u.start(c,Math.random()),u.stop(c+e+.03)}play(e){if(!(!this.ctx||this.muted))try{switch(e){case"ui":this.tone(520,820,.08,"triangle",.08);break;case"select":this.tone(440,660,.07,"triangle",.07),this.tone(660,990,.09,"triangle",.06,.06);break;case"deploy":this.tone(180,520,.25,"sawtooth",.07),this.noise(.3,.08,600,3200,"bandpass");break;case"repulsor":this.tone(980,260,.14,"sawtooth",.065),this.noise(.08,.04,2800,900,"highpass");break;case"punch":this.noise(.09,.16,420,90,"lowpass"),this.tone(150,48,.1,"sine",.13);break;case"hit":this.noise(.06,.1,1800,500,"bandpass"),this.tone(260,130,.06,"square",.045);break;case"blast":this.tone(520,70,.28,"sawtooth",.11),this.noise(.3,.1,1600,250,"lowpass");break;case"beam":this.tone(190,72,.65,"sawtooth",.09),this.tone(380,150,.6,"square",.035),this.noise(.65,.09,2400,600,"bandpass",2);break;case"thunder":this.noise(.65,.26,2400,120,"lowpass"),this.tone(85,28,.7,"sine",.22),this.noise(.12,.14,4200,900,"highpass");break;case"explosion":this.noise(.5,.24,900,70,"lowpass"),this.tone(120,28,.5,"sine",.22);break;case"web":this.noise(.09,.08,3200,900,"bandpass",3),this.tone(1300,520,.09,"triangle",.04);break;case"magic":this.tone(660,1320,.16,"sine",.07),this.tone(990,1980,.14,"sine",.035,.02);break;case"chaos":this.tone(340,96,.28,"sawtooth",.075),this.tone(680,180,.22,"triangle",.05,.02);break;case"dash":this.noise(.18,.12,700,3600,"bandpass",1.2);break;case"pickup":[660,880,1320].forEach((t,i)=>this.tone(t,t*1.02,.12,"triangle",.08,i*.065));break;case"switch":this.noise(.35,.09,300,2600,"bandpass"),this.tone(240,720,.28,"sine",.07);break;case"hurt":this.tone(190,65,.18,"sawtooth",.1),this.noise(.12,.1,700,160,"lowpass");break;case"ult":this.tone(55,110,.5,"sawtooth",.18),[440,554,659,880].forEach(t=>this.tone(t,t*1.5,.7,"triangle",.045)),this.noise(.8,.15,200,2800,"bandpass");break;case"levelup":[523,659,784,1047].forEach((t,i)=>this.tone(t,t,.22,"triangle",.08,i*.09));break;case"deny":this.tone(180,130,.12,"square",.055);break;case"clear":[440,554,659,880].forEach((t,i)=>this.tone(t,t,.25,"sawtooth",.035,i*.1));break;case"flight":this.noise(.5,.08,300,1800,"bandpass",.8);break;case"rescue":this.tone(392,784,.3,"sine",.08),this.tone(523,1046,.32,"triangle",.05,.08);break;default:this.tone(600,700,.08,"sine",.05)}}catch{}}}const lt=.06,qe=246,Jo=[-210,-150,-90,-30,30,90,150,210],Co=[-240,-180,-120,-60,0,60,120,180,240],Th=(n,e)=>Math.abs(n)===30&&Math.abs(e)===30;function Ah(n){let e=n>>>0;return function(){e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function rf(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#272a35",e.fillRect(0,0,256,256);for(let i=0;i<1800;i++){const s=30+Math.floor(Math.random()*28);e.fillStyle=`rgba(${s},${s+3},${s+10},${.3+Math.random()*.35})`,e.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*2,1+Math.random()*2)}e.fillStyle="#4d5160",e.fillRect(0,0,6,256),e.fillRect(250,0,6,256),e.fillStyle="#8a8f9c",e.fillRect(6,0,2,256),e.fillRect(248,0,2,256),e.fillStyle="#d8a436",e.fillRect(119,0,4,256),e.fillRect(133,0,4,256),e.fillStyle="rgba(220,225,235,0.22)";for(let i=0;i<256;i+=48)e.fillRect(44,i,3,24),e.fillRect(209,i,3,24);const t=new gs(n);return t.wrapS=t.wrapT=Nr,t.colorSpace=Yt,t.anisotropy=4,t}function of(n){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d");if(n==="plaza"){t.fillStyle="#98919c",t.fillRect(0,0,256,256);for(let s=0;s<4;s++)for(let r=0;r<4;r++){const o=138+Math.floor(Math.random()*22);t.fillStyle=`rgb(${o},${o-5},${o+4})`,t.fillRect(r*64+2,s*64+2,60,60),t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(r*64+3,s*64+3,58,3)}t.strokeStyle="rgba(54,48,64,0.55)",t.lineWidth=2;for(let s=0;s<=4;s++)t.beginPath(),t.moveTo(s*64,0),t.lineTo(s*64,256),t.stroke(),t.beginPath(),t.moveTo(0,s*64),t.lineTo(256,s*64),t.stroke()}else{t.fillStyle="#747887",t.fillRect(0,0,256,256);for(let s=0;s<8;s++)for(let r=0;r<4;r++){const o=108+Math.floor(Math.random()*18);t.fillStyle=`rgb(${o},${o+2},${o+12})`,t.fillRect(r*64+2+s%2*30,s*32+2,60,28)}t.fillStyle="rgba(25,28,38,0.5)";for(let s=0;s<=8;s++)t.fillRect(0,s*32-1,256,2)}for(let s=0;s<900;s++)t.fillStyle=`rgba(${Math.random()>.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,t.fillRect(Math.random()*256,Math.random()*256,2,2);const i=new gs(e);return i.wrapS=i.wrapT=Nr,i.colorSpace=Yt,i.anisotropy=4,i}const s_=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,r_=`
  precision highp float;
  varying vec3 vDir;
  uniform float uTime;
  uniform vec3 uSunDir, uHorizon, uMid, uTop, uLow;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 13.1; a *= 0.5; }
    return v;
  }
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.16, h));
    col = mix(col, uTop, smoothstep(0.12, 0.62, h));
    col = mix(col, uLow, smoothstep(0.0, -0.18, h));
    // Sun + layered glow
    float sd = max(dot(d, normalize(uSunDir)), 0.0);
    col += vec3(1.0, 0.42, 0.18) * pow(sd, 5.0) * 0.42;
    col += vec3(1.0, 0.62, 0.32) * pow(sd, 36.0) * 0.7;
    col += vec3(1.0, 0.86, 0.62) * smoothstep(0.9990, 0.99965, sd) * 4.0;
    // High cirrus clouds lit by sunset
    float ang = atan(d.x, -d.z);
    vec2 uv = vec2(ang * 2.4, h * 8.5);
    float n = fbm(uv + vec2(uTime * 0.004, 0.0));
    float n2 = fbm(uv * 1.8 - vec2(uTime * 0.006, 3.0));
    float mask = smoothstep(0.48, 0.78, n * 0.72 + n2 * 0.36) * smoothstep(0.015, 0.11, h) * (1.0 - smoothstep(0.34, 0.7, h));
    vec3 cloudCol = mix(vec3(1.0, 0.42, 0.32), vec3(0.34, 0.2, 0.5), smoothstep(0.04, 0.42, h));
    cloudCol += vec3(1.0, 0.55, 0.3) * pow(sd, 4.0) * 0.75;
    col = mix(col, cloudCol, mask * 0.62);
    // Stars in the upper sky
    vec2 sp = d.xz / max(0.12, d.y) * 26.0;
    float st = step(0.986, hash(floor(sp))) * smoothstep(0.28, 0.72, h) * (0.6 + 0.4 * sin(uTime * 2.0 + hash(floor(sp) + 3.0) * 20.0));
    col += vec3(0.85, 0.92, 1.0) * st * 0.9;
    gl_FragColor = vec4(col, 1.0);
  }
`;function o_(n){const e={uTime:{value:0},uSunDir:{value:new R(-.42,.075,-.9).normalize()},uHorizon:{value:new Ue("#ff8d63")},uMid:{value:new Ue("#c85577")},uTop:{value:new Ue("#0d1a4a")},uLow:{value:new Ue("#1a2348")}},t=new Ii({vertexShader:s_,fragmentShader:r_,uniforms:e,side:vn,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}),i=new re(new an(900,48,28),t);return i.frustumCulled=!1,i.renderOrder=-100,n.add(i),{mesh:i,uniforms:e}}const af=["#8a6f60","#6f7f9c","#9a9aa8","#4d7b91","#5b78a8","#a58d76","#454f6e","#8a4a42","#6d5a8e","#4b8790","#9c806a","#566272"];function yt(n,e,t,i,s,r,o,a=""){n.push({x:e,z:t,w:i,d:s,h:r,tint:o,seed:Math.abs(e*13.7+t*7.3+i*3.1)%97,special:a})}function a_(){const n=[],e=[],t=[],i=[],s={"-90,-90":{name:"Avengers Tower",style:"tower",tint:"#49658f",h:86},"90,-90":{name:"Stark Expo",style:"expo",tint:"#3d7189",h:68},"-90,30":{name:"Sanctum Sanctorum",style:"sanctum",tint:"#8a4a42",h:34},"30,-150":{name:"Wakandan Embassy",style:"wakanda",tint:"#7c6c88",h:56},"90,90":{name:"Daily Bugle",style:"bugle",tint:"#7e8496",h:62},"-150,-150":{name:"Oscorp Tower",style:"oscorp",tint:"#3f5f63",h:74},"-150,150":{name:"Midtown Mutual",style:"mutual",tint:"#7b6b78",h:58},"150,90":{name:"Baxter Building",style:"baxter",tint:"#547896",h:64}};for(const r of Jo)for(const o of Jo){if(Th(o,r))continue;const a=`${o},${r}`,l=s[a],c=Ah(o*7919+r*104729+33);if(l){if(l.style==="tower")yt(n,o,r,42,42,12,l.tint,"tower-base"),yt(n,o,r,30,30,62,l.tint,"tower-shaft"),yt(n,o,r,20,20,10,l.tint,"tower-crown"),n[n.length-2].seed=11,n[n.length-1].seed=21,n[n.length-3].seed=5,i.push({x:o,z:r,h:84,style:"tower"});else{const p=10+Math.floor(c()*4);yt(n,o,r,42,42,p,l.tint,`${l.style}-podium`);let m=p;l.style==="expo"?(yt(n,o-3,r-2,27,27,36,l.tint,"expo-shaft"),yt(n,o+8,r+8,16,16,48,l.tint,"expo-tower"),yt(n,o+8,r+8,9,9,8,l.tint,"expo-cap"),m=p+56):l.style==="sanctum"?(yt(n,o,r,30,32,20,l.tint,"sanctum-main"),yt(n,o-1,r-1,18,18,4,l.tint,"sanctum-roof"),m=p+24):l.style==="wakanda"?(yt(n,o,r,32,32,30,l.tint,"wakanda-mid"),yt(n,o,r,18,18,16,l.tint,"wakanda-top"),m=p+46):l.style==="bugle"?(yt(n,o,r,36,36,34,l.tint,"bugle-shaft"),yt(n,o,r,24,24,8,l.tint,"bugle-cap"),m=p+42):l.style==="oscorp"?(yt(n,o,r,32,32,38,l.tint,"oscorp-shaft"),yt(n,o,r,22,22,18,l.tint,"oscorp-top"),yt(n,o,r,12,12,8,l.tint,"oscorp-cap"),m=p+64):l.style==="baxter"?(yt(n,o,r,28,28,36,l.tint,"baxter-shaft"),yt(n,o,r,20,20,12,l.tint,"baxter-cap"),m=p+48):(yt(n,o,r,30,30,34,l.tint,"mutual-shaft"),yt(n,o,r,20,20,14,l.tint,"mutual-cap"),m=p+48),i.push({x:o,z:r,h:m,style:l.style})}continue}const u=Math.hypot(o,r),h=Math.max(0,1-u/280)*10,f=Math.floor(c()*4),g=()=>af[Math.floor(c()*af.length)],x=(p,m)=>{let M=15+c()*27+h;return c()<.14&&(M+=14+c()*12),Math.min(M,64)},_=g();if(f===0){const p=27+c()*13,m=27+c()*13;yt(n,o,r,p,m,x(),_)}else if(f===1){const p=2.5+c()*2.5,m=(46-p)/2,M=31+c()*11;yt(n,o-(m+p)/2,r+(c()-.5)*4,m,M,x(),_),yt(n,o+(m+p)/2,r+(c()-.5)*4,m,M,x(),g())}else if(f===2){const p=2.5+c()*2.5,m=(46-p)/2,M=31+c()*11;yt(n,o+(c()-.5)*4,r-(m+p)/2,M,m,x(),_),yt(n,o+(c()-.5)*4,r+(m+p)/2,M,m,x(),g())}else{const p=2.4+c()*1.8,m=(46-p)/2;for(let M=0;M<2;M++)for(let y=0;y<2;y++){const b=m-c()*2.5,E=m-c()*2.5;yt(n,o+(M?1:-1)*(m/2+p/2),r+(y?1:-1)*(m/2+p/2),b,E,x(),c()<.55?_:g())}}}for(const r of n)e.push({x:r.x,z:r.z,hw:r.w/2,hd:r.d/2,h:r.h,special:r.special}),t.push({x:r.x,z:r.z,w:r.w,d:r.d,special:r.special});return{boxes:n,colliders:e,footprints:t,landmarkTops:i}}function l_(n,e){const t=new Fe(1,1,1);t.translate(0,.5,0);const i=new Ye({color:16777215,roughness:.8,metalness:.12});i.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
        attribute vec3 aSize;
        attribute float aSeed;
        attribute vec3 aTint;
        varying vec3 vLocalPos;
        varying vec3 vLocalNormal;
        varying vec3 vSize;
        varying float vSeed;
        varying vec3 vTint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vLocalPos = position * aSize;
        vLocalNormal = normal;
        vSize = aSize;
        vSeed = aSeed;
        vTint = aTint;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vLocalPos;
        varying vec3 vLocalNormal;
        varying vec3 vSize;
        varying float vSeed;
        varying vec3 vTint;
        float bHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 bGlow = vec3(0.0);
        if (vLocalNormal.y > 0.5) {
          diffuseColor.rgb = vTint * 0.34;
        } else if (vLocalNormal.y < -0.5) {
          diffuseColor.rgb = vTint * 0.18;
        } else {
          float isX = step(0.5, abs(vLocalNormal.x));
          float facadeW = mix(vSize.x, vSize.z, isX);
          float colPos = mix(vLocalPos.x + vSize.x * 0.5, vLocalPos.z + vSize.z * 0.5, isX);
          float rows = max(1.0, floor(vSize.y / 3.15));
          float cols = max(2.0, floor(facadeW / 2.9));
          vec2 cell = vec2(colPos / facadeW * cols, vLocalPos.y / vSize.y * rows);
          vec2 f = fract(cell);
          vec2 id = floor(cell);
          float wm = step(0.2, f.x) * step(f.x, 0.8) * step(0.24, f.y) * step(f.y, 0.8);
          float seed = vSeed * 97.31 + id.x * 13.7 + id.y * 7.3 + isX * 31.0;
          float rnd = bHash(vec2(seed, id.y + 0.5));
          float lit = step(0.43, rnd);
          vec3 warm = vec3(1.0, 0.64, 0.32);
          vec3 cool = vec3(0.48, 0.74, 1.0);
          vec3 wcol = mix(warm, cool, step(0.73, bHash(vec2(seed + 3.1, id.x + 0.5))));
          float bright = 0.55 + 0.95 * bHash(vec2(seed + 9.0, id.y + 0.5));
          bGlow += wcol * wm * lit * bright;
          // storefront band at street level
          float fx = fract(colPos / 4.2 + vSeed * 0.37);
          float shop = step(vLocalPos.y, 3.4) * step(0.42, fract(vSeed * 17.0 + isX * 0.3));
          float shopMask = step(0.1, fx) * step(fx, 0.9) * smoothstep(0.35, 0.6, vLocalPos.y) * step(vLocalPos.y, 2.9);
          bGlow += vec3(1.0, 0.58, 0.28) * shop * shopMask * 0.9;
          // neon crown band
          float crown = step(vSize.y - 1.1, vLocalPos.y) * step(vLocalPos.y, vSize.y - 0.25);
          float crownOn = step(0.52, fract(vSeed * 5.73));
          vec3 crownCol = mix(vec3(0.25, 0.85, 1.5), vec3(1.45, 0.66, 0.22), step(0.76, fract(vSeed * 3.31)));
          float crownSeg = step(0.28, fract(colPos / 5.5 + vSeed));
          bGlow += crownCol * crown * crownOn * crownSeg * 1.2;
          diffuseColor.rgb = vTint * (0.62 + 0.32 * abs(vLocalNormal.x) + 0.22 * abs(vLocalNormal.z));
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.28, wm * 0.82);
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += bGlow * 1.7;`)},i.customProgramCacheKey=()=>"avengers-city-v2";const s=new Rr(t,i,n.length);s.frustumCulled=!1;const r=new Float32Array(n.length*3),o=new Float32Array(n.length),a=new Float32Array(n.length*3),l=new en,c=new Ue;return n.forEach((u,h)=>{l.position.set(u.x,lt,u.z),l.rotation.set(0,0,0),l.scale.set(u.w,u.h,u.d),l.updateMatrix(),s.setMatrixAt(h,l.matrix),r[h*3]=u.w,r[h*3+1]=u.h,r[h*3+2]=u.d,o[h]=u.seed,c.set(u.tint),a[h*3]=c.r,a[h*3+1]=c.g,a[h*3+2]=c.b}),t.setAttribute("aSize",new Ar(r,3)),t.setAttribute("aSeed",new Ar(o,1)),t.setAttribute("aTint",new Ar(a,3)),s.instanceMatrix.needsUpdate=!0,s}const Cn='"Bebas Neue", Impact, "Arial Narrow", sans-serif',fi='"Rajdhani", "Arial Narrow", Arial, sans-serif';function Dt(n,e,t,i,s,r,o,a,l,c="center",u="middle"){n.font=`${r} ${o}px ${a}`;let h=n.measureText(e).width;h>s&&(o*=s/h,n.font=`${r} ${o}px ${a}`),n.textAlign=c,n.textBaseline=u,n.fillStyle=l,n.fillText(e,t,i)}function c_(n,e,t){const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#081126"),i.addColorStop(.55,"#13153a"),i.addColorStop(1,"#2a122c"),n.fillStyle=i,n.fillRect(0,0,e,t),n.save(),n.globalAlpha=.9,n.fillStyle="#b51f2c",n.beginPath(),n.moveTo(0,t*.8),n.lineTo(e,t*.66),n.lineTo(e,t*.74),n.lineTo(0,t*.9),n.closePath(),n.fill(),n.restore();const s=n.createRadialGradient(e/2,t*.28,4,e/2,t*.28,e*.5);s.addColorStop(0,"rgba(255,196,80,0.55)"),s.addColorStop(.45,"rgba(255,120,60,0.16)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,e,t),n.strokeStyle="#ffd36a",n.lineWidth=e*.035,n.beginPath(),n.arc(e/2,t*.28,e*.25,0,Ve),n.stroke(),n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=e*.009,n.beginPath(),n.arc(e/2,t*.28,e*.215,0,Ve),n.stroke();const r=e/2,o=t*.28,a=e*.155;n.lineCap="round",n.lineJoin="round",n.strokeStyle="#fff6df",n.lineWidth=e*.05,n.beginPath(),n.moveTo(r-a*.72,o+a),n.lineTo(r,o-a),n.lineTo(r+a*.72,o+a),n.stroke(),n.lineWidth=e*.034,n.beginPath(),n.moveTo(r-a*.4,o+a*.3),n.lineTo(r+a*.4,o+a*.3),n.stroke(),n.fillStyle="#fff6df",n.beginPath(),n.moveTo(r,o+a*.06),n.lineTo(r+a*.22,o+a*.5),n.lineTo(r-a*.22,o+a*.5),n.closePath(),n.fill(),n.shadowColor="rgba(255,170,60,0.75)",n.shadowBlur=24,Dt(n,"AVENGERS",e/2,t*.62,e*.86,900,e*.27,Cn,"#ffe7b0"),n.shadowBlur=0,Dt(n,"EARTH'S MIGHTIEST HEROES",e/2,t*.72,e*.8,700,e*.058,fi,"#ffffff"),Dt(n,"WORLD PROTOCOL  //  DEFEND THE CITY",e/2,t*.955,e*.84,700,e*.042,fi,"#ffe7b0"),n.strokeStyle="rgba(255,255,255,0.2)",n.lineWidth=2,n.strokeRect(10,10,e-20,t-20)}function u_(n,e,t){const i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#031424"),i.addColorStop(.55,"#062a41"),i.addColorStop(1,"#060c26"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="rgba(85,215,255,0.16)",n.lineWidth=1.5;for(let a=0;a<9;a++)n.beginPath(),n.moveTo(0,t*.6+a*a*4),n.lineTo(e,t*.6+a*a*4),n.stroke();for(let a=0;a<12;a++)n.beginPath(),n.moveTo(e/2,t*.6),n.lineTo(a/11*e,t),n.stroke();const s=e/2,r=t*.28,o=n.createRadialGradient(s,r,2,s,r,e*.36);o.addColorStop(0,"rgba(190,250,255,0.95)"),o.addColorStop(.3,"rgba(70,205,255,0.55)"),o.addColorStop(1,"rgba(0,100,255,0)"),n.fillStyle=o,n.fillRect(0,0,e,t*.56),n.strokeStyle="#bff4ff",n.lineWidth=e*.04,n.beginPath(),n.arc(s,r,e*.21,0,Ve),n.stroke(),n.strokeStyle="#59d7ff",n.lineWidth=e*.02,n.beginPath(),n.arc(s,r,e*.15,0,Ve),n.stroke();for(let a=0;a<10;a++){const l=a/10*Ve;n.strokeStyle="#8be9ff",n.lineWidth=e*.026,n.beginPath(),n.moveTo(s+Math.cos(l)*e*.08,r+Math.sin(l)*e*.08),n.lineTo(s+Math.cos(l)*e*.125,r+Math.sin(l)*e*.125),n.stroke()}n.fillStyle="#f2fdff",n.beginPath(),n.arc(s,r,e*.062,0,Ve),n.fill(),Dt(n,"STARK EXPO",e/2,t*.64,e*.86,900,e*.25,Cn,"#eafcff"),Dt(n,"FUTURE UNLEASHED",e/2,t*.75,e*.7,700,e*.064,fi,"#ffcf5a"),n.fillStyle="#e63b2e",n.fillRect(e*.12,t*.82,e*.88,t*.055),Dt(n,"A NEW AGE OF HEROES  ·  TOMORROW STARTS NOW",e*.56,t*.848,e*.8,700,e*.038,fi,"#ffffff"),n.strokeStyle="rgba(120,225,255,0.4)",n.lineWidth=3,n.strokeRect(10,10,e-20,t-20)}function f_(n,e,t){n.fillStyle="#efe6d2",n.fillRect(0,0,e,t);for(let o=0;o<2500;o++)n.fillStyle=`rgba(80,60,30,${Math.random()*.055})`,n.fillRect(Math.random()*e,Math.random()*t,2,2);n.fillStyle="#b31e26",n.fillRect(0,t*.035,e,t*.17),Dt(n,"DAILY BUGLE",e/2,t*.12,e*.88,900,e*.235,Cn,"#fff8e8"),n.fillStyle="#1a1920",Dt(n,"NEW YORK'S FINEST NEWS  ·  LATE EDITION",e/2,t*.235,e*.8,700,e*.037,fi,"#3a2f26"),n.fillRect(e*.06,t*.255,e*.88,4),Dt(n,"SPIDER-MAN:",e/2,t*.345,e*.86,900,e*.21,Cn,"#121117"),Dt(n,"THREAT OR MENACE?",e/2,t*.46,e*.86,900,e*.148,Cn,"#b31e26"),n.fillStyle="#22314d",n.fillRect(e*.08,t*.51,e*.84,t*.29),n.strokeStyle="#e9eef8",n.lineWidth=e*.016,n.lineCap="round";const i=e*.5,s=t*.655,r=e*.105;n.beginPath(),n.ellipse(i,s,r*.62,r,0,0,Ve),n.stroke();for(let o of[-1,1])n.beginPath(),n.moveTo(i,s),n.quadraticCurveTo(i+o*r*1,s-r*.8,i+o*r*1.45,s-r*.25),n.stroke(),n.beginPath(),n.moveTo(i,s),n.quadraticCurveTo(i+o*r*1,s-r*.1,i+o*r*1.55,s+r*.2),n.stroke(),n.beginPath(),n.moveTo(i,s),n.quadraticCurveTo(i+o*r*.9,s+r*.5,i+o*r*1.2,s+r*1.1),n.stroke(),n.beginPath(),n.moveTo(i,s),n.quadraticCurveTo(i+o*r*.5,s+r*.6,i+o*r*.55,s+r*1.3),n.stroke();n.fillStyle="#e9eef8",n.beginPath(),n.ellipse(i-r*.28,s-r*.25,r*.26,r*.15,-.35,0,Ve),n.fill(),n.beginPath(),n.ellipse(i+r*.28,s-r*.25,r*.26,r*.15,.35,0,Ve),n.fill();for(let o=0;o<5;o++)n.fillStyle="rgba(40,32,25,0.6)",n.fillRect(e*.08,t*(.835+o*.026),e*(.84-o%2*.2),t*.011);Dt(n,"PHOTOS: P. PARKER",e*.92,t*.53,e*.4,600,e*.03,fi,"#d7dbe6","right")}function h_(n,e,t){const i=n.createLinearGradient(0,0,e,t);i.addColorStop(0,"#160a2d"),i.addColorStop(.6,"#2b1156"),i.addColorStop(1,"#0d0720"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="#e8b84b",n.lineWidth=e*.018;for(let l=0;l<9;l++){const c=l/8*e;n.beginPath(),n.moveTo(c,t*.05),n.lineTo(c+e/16,t*.09),n.lineTo(c,t*.13),n.lineTo(c-e/16,t*.09),n.closePath(),n.stroke(),n.beginPath(),n.moveTo(c,t*.95),n.lineTo(c+e/16,t*.91),n.lineTo(c,t*.87),n.lineTo(c-e/16,t*.91),n.closePath(),n.stroke()}const s=e/2,r=t*.33,o=e*.26,a=n.createRadialGradient(s,r,4,s,r,o*2);a.addColorStop(0,"rgba(185,120,255,0.5)"),a.addColorStop(1,"rgba(100,40,200,0)"),n.fillStyle=a,n.fillRect(0,0,e,t*.68),n.strokeStyle="#f2c55c",n.lineWidth=e*.032,n.lineJoin="round",n.lineCap="round",n.beginPath(),n.moveTo(s-o*.95,r+o*.2),n.lineTo(s-o*.72,r-o*.82),n.lineTo(s-o*.3,r-o*.42),n.lineTo(s+o*.3,r-o*.42),n.lineTo(s+o*.72,r-o*.82),n.lineTo(s+o*.95,r+o*.2),n.lineTo(s+o*.5,r+o*.86),n.lineTo(s,r+o*1.12),n.lineTo(s-o*.5,r+o*.86),n.closePath(),n.stroke(),n.strokeStyle="#c893ff",n.lineWidth=e*.038,n.beginPath(),n.moveTo(s-o*.62,r+o*.02),n.lineTo(s-o*.2,r+o*.12),n.lineTo(s-o*.45,r+o*.36),n.closePath(),n.stroke(),n.beginPath(),n.moveTo(s+o*.62,r+o*.02),n.lineTo(s+o*.2,r+o*.12),n.lineTo(s+o*.45,r+o*.36),n.closePath(),n.stroke(),Dt(n,"WAKANDA",e/2,t*.65,e*.86,900,e*.3,Cn,"#f4cf6f"),Dt(n,"FOREVER",e/2,t*.77,e*.7,900,e*.2,Cn,"#ffffff"),Dt(n,"EMBASSY ROW  ·  OPEN DAY",e/2,t*.87,e*.74,700,e*.05,fi,"#d9b4ff"),n.strokeStyle="rgba(242,197,92,0.55)",n.lineWidth=3,n.strokeRect(8,8,e-16,t-16)}function d_(n,e,t){const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"#04110d"),i.addColorStop(1,"#0b2b22"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="rgba(80,240,160,0.18)",n.lineWidth=2;for(let s=0;s<7;s++)for(let r=0;r<7;r++){const o=r*e/5+(s%2?e/10:0),a=s*t/10,l=e*.07;n.beginPath();for(let c=0;c<6;c++){const u=Math.PI/3*c+Math.PI/6;c?n.lineTo(o+Math.cos(u)*l,a+Math.sin(u)*l):n.moveTo(o+Math.cos(u)*l,a+Math.sin(u)*l)}n.closePath(),n.stroke()}Dt(n,"OSCORP",e/2,t*.42,e*.86,900,e*.29,Cn,"#eafff2"),Dt(n,"TOMORROW, TODAY.",e/2,t*.56,e*.74,700,e*.066,fi,"#65f2a8"),n.fillStyle="#65f2a8",n.fillRect(e*.2,t*.62,e*.6,3),Dt(n,"GENETICS  ·  ENERGY  ·  DEFENSE",e/2,t*.72,e*.74,600,e*.044,fi,"#a7e8c8"),n.strokeStyle="rgba(101,242,168,0.5)",n.lineWidth=4,n.strokeRect(10,10,e-20,t-20)}function p_(n,e,t){n.clearRect(0,0,e,t);const i=e/2,s=t/2,r=e*.42,o=n.createRadialGradient(i,s,2,i,s,r*1.2);o.addColorStop(0,"rgba(60,170,255,0.45)"),o.addColorStop(.7,"rgba(10,30,70,0.85)"),o.addColorStop(1,"rgba(5,15,40,0)"),n.fillStyle=o,n.fillRect(0,0,e,t),n.fillStyle="rgba(7,16,38,0.92)",n.beginPath(),n.arc(i,s,r,0,Ve),n.fill(),n.strokeStyle="#8fe6ff",n.lineWidth=e*.045,n.beginPath(),n.arc(i,s,r*.94,0,Ve),n.stroke(),n.strokeStyle="rgba(255,255,255,0.8)",n.lineWidth=e*.015,n.beginPath(),n.arc(i,s,r*.8,0,Ve),n.stroke(),n.strokeStyle="#ffffff",n.lineWidth=e*.085,n.lineJoin="round",n.lineCap="round";const a=r*.62;n.beginPath(),n.moveTo(i-a*.74,s+a),n.lineTo(i,s-a),n.lineTo(i+a*.74,s+a),n.stroke(),n.beginPath(),n.moveTo(i-a*.42,s+a*.28),n.lineTo(i+a*.42,s+a*.28),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(i,s-a*.12),n.lineTo(i+a*.25,s+a*.46),n.lineTo(i-a*.25,s+a*.46),n.closePath(),n.fill()}function m_(n,e,t,i){if(i==="cap"){n.fillStyle="#b31e2b",n.fillRect(0,0,e,t),n.fillStyle="#f4f0e8",n.fillRect(0,t*.36,e,t*.1),n.fillRect(0,t*.56,e,t*.1),n.fillStyle="#1e4ba6",n.fillRect(0,t*.44,e,t*.12),n.fillStyle="#fff",n.beginPath();const s=e/2,r=t*.5,o=e*.27;for(let a=0;a<10;a++){const l=-Math.PI/2+a*Math.PI/5,c=a%2?o*.42:o;n.lineTo(s+Math.cos(l)*c,r+Math.sin(l)*c)}n.closePath(),n.fill()}else if(i==="stark"){const s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#0b2a54"),s.addColorStop(1,"#07142e"),n.fillStyle=s,n.fillRect(0,0,e,t),n.strokeStyle="#ffcf5a",n.lineWidth=e*.07,n.strokeRect(e*.08,t*.04,e*.84,t*.92),n.fillStyle="#8be9ff",n.beginPath(),n.arc(e/2,t*.32,e*.2,0,Ve),n.fill(),Dt(n,"STARK",e/2,t*.62,e*.8,900,e*.34,Cn,"#ffffff"),Dt(n,"EXPO",e/2,t*.74,e*.7,900,e*.3,Cn,"#ffcf5a")}else if(i==="wakanda"){n.fillStyle="#24104a",n.fillRect(0,0,e,t),n.strokeStyle="#f0c65c",n.lineWidth=e*.07;for(let s=0;s<4;s++)n.beginPath(),n.moveTo(0,t*(.08+s*.27)),n.lineTo(e/2,t*(.2+s*.27)),n.lineTo(e,t*(.08+s*.27)),n.stroke();n.fillStyle="#c08bff",n.beginPath(),n.arc(e/2,t*.5,e*.16,0,Ve),n.fill()}else n.fillStyle="#0c2148",n.fillRect(0,0,e,t),n.fillStyle="#ffd66b",n.fillRect(0,t*.42,e,t*.16),n.fillStyle="#e63b2e",n.beginPath(),n.arc(e/2,t*.5,e*.3,0,Ve),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(e/2,t*.5,e*.17,0,Ve),n.fill()}function Ir(n,e,t,i=512){const s=document.createElement("canvas"),r=Math.round(i*e/n);s.width=i,s.height=r;const o=s.getContext("2d");t(o,i,r);const a=new gs(s);a.colorSpace=Yt,a.anisotropy=4;const l=new tt,c=new Ye({color:856608,roughness:.45,metalness:.75}),u=new re(new Fe(n+.9,e+.9,.5),c);u.position.z=-.3,l.add(u);const h=new rt({map:a,toneMapped:!1,fog:!0}),f=new re(new jt(n,e),h);f.position.z=.02,l.add(f);const g=new rt({color:5626111,toneMapped:!1}),x=new re(new Fe(n+.95,.12,.56),g);return x.position.set(0,-(e/2+.5),-.28),l.add(x),{group:l,canvas:s,g:o,tex:a,drawFn:t,pixelW:i,pixelH:r,redraw(){t(o,i,r),a.needsUpdate=!0}}}function g_(n,e){const t=[{x:-36,z:-48.4,w:15,h:19,draw:c_,y:12.1,facing:0,legs:!0},{x:36,z:-48.4,w:15,h:19,draw:u_,y:12.1,facing:0,legs:!0},{x:-65.7,z:-18,w:12,h:15.5,draw:h_,y:11.2,facing:Math.PI/2,legs:!1},{x:65.7,z:-16,w:12,h:15.5,draw:f_,y:11.2,facing:-Math.PI/2,legs:!1}],i=new Ye({color:1382950,roughness:.5,metalness:.7});for(const r of t){const o=Ir(r.w,r.h,r.draw,512);if(o.group.position.set(r.x,r.y,r.z),o.group.rotation.y=r.facing,n.add(o.group),e.push(o),r.legs){for(const c of[-r.w*.33,r.w*.33]){const u=new re(new Fe(.9,2.6,.9),i);u.position.set(r.x+c,1.36,r.z-.35),n.add(u)}const l=new re(new Fe(r.w+2.2,.35,1.8),i);l.position.set(r.x,.24,r.z-.25),n.add(l)}const a=Vt(r.facing===0?r.x<0?"#ff8a4a":"#55d5ff":"#c188ff",r.h*1.5,.22);a.position.set(r.x+Math.sin(r.facing)*2,r.y,r.z+Math.cos(r.facing)*2),n.add(a)}const s=Ir(20,8,d_,512);s.group.position.set(-150,61,-150+12.8),n.add(s.group),e.push(s)}function x_(n,e,t){const i=n.createLinearGradient(0,0,e,0);i.addColorStop(0,"#04182c"),i.addColorStop(.5,"#083a56"),i.addColorStop(1,"#051226"),n.fillStyle=i,n.fillRect(0,0,e,t),n.strokeStyle="rgba(120,228,255,0.8)",n.lineWidth=4,n.strokeRect(7,7,e-14,t-14),n.strokeStyle="#7ee6ff",n.lineWidth=7,n.beginPath(),n.arc(t*.52,t*.5,t*.28,0,Ve),n.stroke(),n.fillStyle="#c8f6ff",n.beginPath(),n.arc(t*.52,t*.5,t*.12,0,Ve),n.fill(),Dt(n,"STARK EXPO",e*.6,t*.42,e*.62,900,t*.65,Cn,"#effdff"),Dt(n,"FUTURE UNLEASHED",e*.6,t*.78,e*.5,700,t*.2,fi,"#ffcf5a")}function v_(n,e,t,i){const s=new rt({color:6479103,toneMapped:!1}),r=new rt({color:11827455,toneMapped:!1}),o=new rt({color:16763226,toneMapped:!1}),a=new rt({color:6615205,toneMapped:!1});new rt({color:16730685,toneMapped:!1});for(const l of e){const{x:c,z:u,h,style:f}=l,g=Vt(f==="oscorp"?"#65f2a8":f==="expo"?"#6fe6ff":f==="wakanda"?"#c08bff":"#ff5a45",5.5,.9);if(g.position.set(c,h+2.6,u),n.add(g),t.push({sprite:g,base:5.5,speed:1.2+Math.random()*1.4,phase:Math.random()*6}),f==="tower"){const x=new rt({color:6479103,toneMapped:!1,transparent:!0,opacity:.9}),_=new re(new Mn(17.5,.22,8,72),x);_.rotation.x=Math.PI/2,_.position.set(c,h-7,u),n.add(_);const p=new re(new Mn(12.2,.16,8,64),x);p.rotation.x=Math.PI/2,p.position.set(c,h-2.5,u),n.add(p);for(const w of[h-22,h-19.2,h-10.2]){const v=new re(new Fe(30.5,.35,30.5),s);v.position.set(c,w,u),n.add(v)}const m=new re(new tn(.12,.38,9,8),new Ye({color:10135483,metalness:.9,roughness:.3}));m.position.set(c,h+4.5,u),n.add(m);const M=document.createElement("canvas");M.width=M.height=512,p_(M.getContext("2d"),512,512);const y=new gs(M);y.colorSpace=Yt;const b=new re(new jt(15,15),new rt({map:y,transparent:!0,toneMapped:!1,depthWrite:!1}));b.position.set(c,h-14,u+15.25),n.add(b);const E=Vt("#57cfff",30,.35);E.position.set(c,h-14,u+15.7),n.add(E)}else if(f==="expo"){const x=c+8,_=u+8,p=new re(new Mn(5.2,.35,8,40),s);p.position.set(x,h-8,_+4.7),n.add(p);const m=Vt("#7fe8ff",16,.85);m.position.set(x,h-8,_+5.1),n.add(m);const M=Ir(17,5.4,x_,512);M.group.position.set(x-3,38,_+11.75),n.add(M.group),i.push(M)}else if(f==="sanctum"){const x=new re(new $s(3.4,32),new rt({color:16760412,toneMapped:!1}));x.position.set(c,25,u+16.15),n.add(x);const _=new re(new Mn(3.7,.26,8,32),o);_.position.set(c,25,u+16.3),n.add(_);const p=new re(new Mn(2.1,.13,6,24),o);p.position.set(c,25,u+16.45),n.add(p);const m=Vt("#ffb347",12,.6);m.position.set(c,25,u+16.8),n.add(m)}else if(f==="wakanda"){const x=new re(new Mn(12.5,.2,8,48),r);x.rotation.x=Math.PI/2,x.position.set(c,h-4,u),n.add(x);const _=Vt("#bd7bff",14,.6);_.position.set(c,h+1,u),n.add(_)}else if(f==="bugle"){const x=Ir(16,4.6,(_,p,m)=>{_.fillStyle="#b31e26",_.fillRect(0,0,p,m),_.strokeStyle="#fff3dd",_.lineWidth=6,_.strokeRect(8,8,p-16,m-16),Dt(_,"DAILY BUGLE",p/2,m*.52,p*.84,900,m*.78,Cn,"#fff8e8")},512);x.group.position.set(c,h-5,u-18.75),x.group.rotation.y=Math.PI,n.add(x.group),i.push(x)}else if(f==="oscorp"){const x=new re(new Mn(8.2,.22,8,48),a);x.rotation.x=Math.PI/2,x.position.set(c,h-9,u),n.add(x);const _=Vt("#65f2a8",14,.65);_.position.set(c,h+4,u),n.add(_)}else if(f==="baxter"){const x=Ir(10,10,(_,p,m)=>{_.fillStyle="#0d2448",_.fillRect(0,0,p,m),_.strokeStyle="#7ec8ff",_.lineWidth=14,_.strokeRect(16,16,p-32,m-32),Dt(_,"4",p/2,m*.55,p*.62,900,m*.9,Cn,"#eaf7ff")},256);x.group.position.set(c,h-4,u-10.75),x.group.rotation.y=Math.PI,n.add(x.group),i.push(x)}else{const x=new re(new Mn(7.5,.18,8,40),o);x.rotation.x=Math.PI/2,x.position.set(c,h-2,u),n.add(x)}}}function __(n){const e={uTime:{value:0}},t=new Ii({uniforms:e,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
      precision highp float; varying vec3 vW; uniform float uTime;
      void main(){
        float w = sin(vW.x*0.08 + uTime*0.5) + sin(vW.z*0.11 - uTime*0.35) + sin((vW.x+vW.z)*0.045 + uTime*0.25);
        vec3 deep = vec3(0.015, 0.035, 0.085);
        vec3 shal = vec3(0.04, 0.10, 0.19);
        vec3 col = mix(deep, shal, 0.45 + w*0.12);
        float glint = smoothstep(0.72, 1.0, sin(vW.x*0.19 + sin(vW.z*0.09 + uTime*0.3)*2.2)*0.5+0.5) * smoothstep(0.78, 1.0, sin(vW.z*0.15 - uTime*0.22 + 1.3)*0.5+0.5);
        col += vec3(1.0, 0.45, 0.25) * glint * 0.55;
        float dsun = max(0.0, 1.0 - abs(vW.x + vW.z * 0.42 + 40.0) / 380.0);
        col += vec3(1.0, 0.38, 0.20) * pow(dsun, 3.0) * 0.23 * (0.7 + 0.3*w);
        float dist = length(vW.xz);
        col = mix(col, vec3(0.62, 0.28, 0.26), smoothstep(420.0, 1150.0, dist));
        gl_FragColor = vec4(col, 1.0);
      }`}),i=new re(new jt(2600,2600),t);i.rotation.x=-Math.PI/2,i.position.y=-.55,n.add(i);const s=new re(new Fe(507,1,507),new Ye({color:3356742,roughness:.88}));s.position.y=-.47,n.add(s);const r=new re(new jt(504,504),new Ye({color:2764344,roughness:.95}));r.rotation.x=-Math.PI/2,r.position.y=0,r.receiveShadow=!0,n.add(r);const o=rf();new Ye({map:o,roughness:.9,metalness:.08});const a=(v,S,P,C,I)=>{const F=rf();F.center.set(.5,.5),v?(F.rotation=Math.PI/2,F.repeat.set(C/14,1)):F.repeat.set(1,C/14);const N=new Ye({map:F,roughness:.9,metalness:.08}),H=v?new jt(C,14).rotateX(-Math.PI/2):new jt(14,C).rotateX(-Math.PI/2),X=new re(H,N);X.position.set(v?P:S,I,v?S:P),X.receiveShadow=!0,n.add(X)};for(const v of Co)v===0?(a(!1,0,-150,194,.012),a(!1,0,150,194,.012)):a(!1,v,0,494,.012);for(const v of Co)v===0?(a(!0,0,-150,194,.016),a(!0,0,150,194,.016)):a(!0,v,0,494,.016);const l=[];for(const v of Co)for(const S of Co)v===0&&S===0||v===0&&Math.abs(S)<53||S===0&&Math.abs(v)<53||l.push([v,S]);const c=new jt(14,14).rotateX(-Math.PI/2),u=new Ye({color:2435123,roughness:.93}),h=new Rr(c,u,l.length),f=new en,g=new Rr(new Fe(1,.01,1),new rt({color:14277862,transparent:!0,opacity:.6,toneMapped:!1}),l.length*28);g.frustumCulled=!1;let x=0;l.forEach(([v,S],P)=>{f.position.set(v,.025,S),f.rotation.set(0,0,0),f.scale.set(1,1,1),f.updateMatrix(),h.setMatrixAt(P,f.matrix);for(const C of[-1,1])for(let I=0;I<7;I++)f.position.set(v-4.86+I*1.62,.034,S+C*9.6),f.scale.set(.72,1,3.1),f.updateMatrix(),g.setMatrixAt(x++,f.matrix);for(const C of[-1,1])for(let I=0;I<7;I++)f.position.set(v+C*9.6,.034,S-4.86+I*1.62),f.scale.set(3.1,1,.72),f.updateMatrix(),g.setMatrixAt(x++,f.matrix)}),h.instanceMatrix.needsUpdate=!0,g.instanceMatrix.needsUpdate=!0,n.add(h,g);const _=of("sidewalk");_.repeat.set(15,15);const p=new Fe(46,.16,46).translate(0,-.02,0),m=new Ye({map:_,roughness:.92,metalness:.02,color:13159640}),M=new Rr(p,m,60);let y=0;for(const v of Jo)for(const S of Jo)Th(S,v)||(f.position.set(S,.04,v),f.rotation.set(0,0,0),f.scale.set(1,1,1),f.updateMatrix(),M.setMatrixAt(y++,f.matrix));M.receiveShadow=!0,n.add(M);const b=of("plaza");b.repeat.set(15,15);const E=new re(new jt(106,106).rotateX(-Math.PI/2),new Ye({map:b,roughness:.86,metalness:.05,color:13947098}));E.position.y=.061,E.receiveShadow=!0,n.add(E);const w=new Ye({color:9343908,roughness:.8});for(const[v,S,P,C]of[[0,53.3,107,.7],[0,-53.3,107,.7],[53.3,0,.7,107],[-53.3,0,.7,107]]){const I=new re(new Fe(P,.16,C),w);I.position.set(v,.04,S),n.add(I)}return{waterUniforms:e}}function M_(n){const e=new Ye({color:2830144,roughness:.45,metalness:.75}),t=new Ye({color:16762447,roughness:.28,metalness:.85,emissive:16751150,emissiveIntensity:.55}),i=new Ye({color:13225693,roughness:.5,metalness:.5}),s=new re(new $s(17.6,64).rotateX(-Math.PI/2),e);s.position.set(0,.069,0),n.add(s);for(const[l,c,u,h]of[[17,17.45,t,.074],[15.3,15.5,i,.075],[13,13.2,t,.075],[9.6,9.72,i,.075]]){const f=new re(new Jn(l,c,80).rotateX(-Math.PI/2),u);f.position.set(0,h,0),n.add(f)}const r=new Fe(.95,.035,15.4);for(const l of[-1,1]){const c=new re(r,t);c.position.set(l*2.55,.08,.3),c.rotation.y=l*.332,n.add(c)}const o=new re(new Fe(5.5,.035,.85),t);o.position.set(0,.08,2.6),n.add(o);const a=new Fe(.18,.02,1.3);for(let l=0;l<24;l++){const c=l/24*Ve,u=new re(a,i);u.position.set(Math.cos(c)*18.5,.07,Math.sin(c)*18.5),u.rotation.y=-c+Math.PI/2,n.add(u)}}function S_(n){const e=new tt,t=new Ye({color:1910328,roughness:.34,metalness:.8}),i=new Ye({color:3753566,roughness:.4,metalness:.7}),s=new Ye({color:15905850,roughness:.35,metalness:.8,emissive:5911040,emissiveIntensity:.3}),r=new Ye({color:596787,roughness:.05,metalness:.95,emissive:1929128,emissiveIntensity:.45}),o=new rt({color:7923967,toneMapped:!1}),a=new re(new tn(1.28,1.72,7.6,12).rotateX(Math.PI/2),t);a.position.set(0,1.25,-.5),e.add(a);const l=new re(new nr(1.28,3.6,12).rotateX(Math.PI/2),t);l.position.set(0,1.25,5.05),e.add(l);const c=new re(new an(1,14,8,0,Ve,0,Math.PI/2),r);c.scale.set(.78,.72,2.15),c.position.set(0,2.25,1.75),e.add(c);const u=new Fe(.12,.16,7.2);for(const y of[-1,1]){const b=new re(u,s);b.position.set(y*1.62,1.22,-.6),b.rotation.z=y*-.06,e.add(b)}for(const y of[-1,1]){const b=new re(new Fe(5.8,.2,2.8),i);b.position.set(y*3.55,1.05,-1.45),b.rotation.y=y*.38,b.rotation.z=y*-.06,e.add(b);const E=new re(new Fe(.22,1.15,1.7),t);E.position.set(y*6.18,1.45,-2.25),E.rotation.z=y*-.22,e.add(E);const w=new re(new tn(.62,.72,3,10).rotateX(Math.PI/2),t);w.position.set(y*2.35,1.22,-2.4),e.add(w);const v=new re(new $s(.56,16),o);v.position.set(y*2.35,1.22,-3.92),v.rotation.y=Math.PI,e.add(v);const S=Vt("#6fdcff",4.2,.85);S.position.set(y*2.35,1.22,-4.1),e.add(S);const P=new re(new Fe(2,.08,.7),s);P.position.set(y*3.4,1.16,-1.7),P.rotation.y=y*.38,e.add(P)}const h=new re(new Fe(.22,2.6,2.1),t);h.position.set(0,2.4,-3.15),h.rotation.x=-.28,e.add(h);const f=new re(new Fe(.26,.45,.8),s);f.position.set(0,3.55,-3.7),f.rotation.x=-.28,e.add(f);for(const y of[-1,1]){const b=new re(new Fe(.22,.5,3.2),i);b.position.set(y*1.1,.02,.3),e.add(b)}e.position.set(0,.25,-39),e.scale.setScalar(1.12),e.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),n.add(e);const g=new re(new $s(9.2,56).rotateX(-Math.PI/2),new Ye({color:2369848,roughness:.55,metalness:.55}));g.position.set(0,.07,-39),g.receiveShadow=!0,n.add(g);const x=new re(new Jn(8.7,9.15,64).rotateX(-Math.PI/2),new rt({color:16762447,toneMapped:!1}));x.position.set(0,.078,-39),n.add(x);const _=new re(new Jn(5.6,5.72,48).rotateX(-Math.PI/2),new rt({color:8052479,toneMapped:!1}));_.position.set(0,.08,-39),n.add(_);const p=new Fe(3.2,.02,.55),m=new rt({color:14212328,toneMapped:!1});for(const y of[-40.7,-37.3]){const b=new re(p,m);b.position.set(0,.085,y),n.add(b)}for(const y of[-1.35,1.35]){const b=new re(new Fe(.55,.02,3.9),m);b.position.set(y,.085,-39),n.add(b)}const M=Vt("#62d8ff",10,.35);return M.position.set(0,1.3,-39),n.add(M),e}function y_(n,e,t,i=1){const s=new tt,r=new re(new tn(.2,.32,3,6),new Ye({color:5980209,roughness:.95}));r.position.y=1.5,s.add(r);const o=new Ye({color:3108687,roughness:.92}),a=new Ye({color:4097622,roughness:.9}),l=new re(new Xs(1.85,1),o);l.position.y=4.1,l.scale.set(1,.9,1),s.add(l);const c=new re(new Xs(1.3,1),a);c.position.set(.75,5.2,-.3),s.add(c);const u=new re(new Xs(1.2,1),o);return u.position.set(-.7,4.8,.5),s.add(u),s.position.set(e,lt,t),s.scale.setScalar(i),s.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),n.add(s),s}function Po(n,e,t,i,s,r){const o=document.createElement("canvas");o.width=160,o.height=360;const a=o.getContext("2d");m_(a,160,360,i);const l=new gs(o);l.colorSpace=Yt;const c=new Ye({color:10133938,roughness:.35,metalness:.85}),u=new re(new tn(.1,.16,11.5,8),c);u.position.set(e,5.8,t),n.add(u);const h=new re(new an(.26,12,8),new rt({color:s,toneMapped:!1}));h.position.set(e,11.65,t),n.add(h);const f=new jt(2.25,5.2,1,6),g=new Ye({map:l,roughness:.8,side:Pt,emissive:16777215,emissiveMap:l,emissiveIntensity:.22}),x=new re(f,g);x.position.set(e+1.25,8.4,t),x.castShadow=!0,n.add(x),r.push({mesh:x,baseX:e+1.25,phase:Math.random()*6})}function b_(n,e,t,i){const s=new tt,r=new Ye({color:7163192,roughness:.8}),o=new Ye({color:2370103,roughness:.5,metalness:.7}),a=new re(new Fe(3.2,.14,.8),r);a.position.y=.62,s.add(a);const l=new re(new Fe(3.2,.75,.12),r);l.position.set(0,1,-.36),l.rotation.x=-.15,s.add(l);for(const c of[-1,1]){const u=new re(new Fe(.14,.62,.8),o);u.position.set(c*1.3,.31,0),s.add(u)}s.position.set(e,lt,t),s.rotation.y=i,s.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),n.add(s)}function w_(n,e,t,i,s){const r=new tt,o=new Ye({color:1843760,roughness:.45,metalness:.8}),a=new re(new tn(.09,.15,6.4,8),o);a.position.y=3.2,r.add(a);const l=new re(new Fe(.1,.1,1.4),o);l.position.set(0,6.35,.6),r.add(l);const c=new re(new Fe(.45,.16,.7),o);c.position.set(0,6.25,1.25),r.add(c);const u=new re(new an(.18,8,6),new rt({color:16767392,toneMapped:!1}));u.position.set(0,6.08,1.25),r.add(u);const h=Vt("#ffc27a",3.4,.62);h.position.set(0,6.05,1.25),r.add(h),r.position.set(e,lt,t),r.rotation.y=i,n.add(r),s.push({sprite:h,phase:Math.random()*6})}function E_(n,e,t){for(const[a,l,c]of[[-49,-8,1],[-49.5,15,1.1],[-48.5,35,.95],[49,-10,1.05],[49.5,13,.95],[48.5,34,1.1],[-45,-42,1],[45,-43,1.05],[-25,40.5,.9],[26,40.5,.92]])y_(n,a,l,c);for(const[a,l,c]of[[-44,16,Math.PI/2],[-44,24,Math.PI/2],[44,16,-Math.PI/2],[44,24,-Math.PI/2],[-18,42,0],[18,42,0]])b_(n,a,l,c);for(const[a,l,c]of[[-50,-22,Math.PI/2],[-50,4,Math.PI/2],[-50,28,Math.PI/2],[-50,46,Math.PI/2],[50,-22,-Math.PI/2],[50,4,-Math.PI/2],[50,28,-Math.PI/2],[50,46,-Math.PI/2]])w_(n,a,l,c,t);Po(n,-23,-43.5,"cap","#ffd66b",e),Po(n,23,-43.5,"stark","#6fdcff",e),Po(n,-57.5,-41,"wakanda","#c08bff",e),Po(n,57.5,-41,"marvel","#ffd66b",e);const i=new Ye({color:3817294,roughness:.8}),s=new Ye({color:3699279,roughness:.95});for(const[a,l]of[[-33,38],[33,38],[-34,-32],[34,-32],[-20,-32],[20,-32]]){const c=new re(new tn(.85,.65,.8,8),i);c.position.set(a,.46,l),c.castShadow=!0,n.add(c);const u=new re(new Xs(.82,1),s);u.position.set(a,1.35,l),u.scale.y=.85,u.castShadow=!0,n.add(u)}const r=new Ye({color:5913644,roughness:.9}),o=new Ye({color:1844016,roughness:.7,metalness:.5});for(const[a,l,c]of[[-120,-180,36],[150,-30,32],[-30,150,34],[180,60,40],[-180,60,32]]){const u=new re(new tn(1.5,1.7,2.8,10),r);u.position.set(a,c+3.2,l),n.add(u);const h=new re(new nr(1.7,1.2,10),o);h.position.set(a,c+5.2,l),n.add(h);for(const[f,g]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const x=new re(new Fe(.16,2,.16),o);x.position.set(a+f,c+1,l+g),n.add(x)}}}function T_(n){const e=[],t=[-240,-180,-120,-60,60,120,180,240],s=["#d9a520","#c23b32","#2f6ec4","#d9dce3","#3a3f4c","#3f8c5a","#e2e5ee","#c2b280"].map(h=>new Ye({color:h,roughness:.35,metalness:.55})),r=new Ye({color:1055276,roughness:.12,metalness:.9}),o=new Ye({color:855828,roughness:.9}),a=new rt({color:16773572,toneMapped:!1}),l=new rt({color:16726830,toneMapped:!1}),c=new tn(.34,.34,.26,10).rotateZ(Math.PI/2),u=Ah(9182);for(let h=0;h<22;h++){const f=new tt,g=s[Math.floor(u()*s.length)],x=new re(new Fe(1.95,.56,4.3),g);x.position.y=.62,x.castShadow=!0,f.add(x);const _=new re(new Fe(2.02,.22,4.4),g);_.position.y=.4,f.add(_);const p=new re(new Fe(1.7,.55,2.25),r);p.position.set(0,1.06,-.18),f.add(p);const m=new re(new Fe(1.62,.1,1.75),g);m.position.set(0,1.36,-.22),f.add(m);for(const[C,I]of[[-1,1.35],[1,1.35],[-1,-1.38],[1,-1.38]]){const F=new re(c,o);F.position.set(C*.92,.36,I),f.add(F)}for(const C of[-.62,.62]){const I=new re(new Fe(.34,.16,.06),a);I.position.set(C,.68,2.16),f.add(I);const F=new re(new Fe(.38,.13,.06),l);if(F.position.set(C,.7,-2.16),f.add(F),h%2===0){const N=Vt("#ffe8b0",1.7,.65);N.position.set(C,.68,2.35),f.add(N)}}const M=h%2===0,y=u()>.5?1:-1,b=t[Math.floor(u()*t.length)],E=-240+u()*480,w=9+u()*7;f.position.y=.02;let v,S,P;M?(v=b-3.25*y,S=E,P=y>0?0:Math.PI):(v=E,S=b+3.25*y,P=y>0?Math.PI/2:-Math.PI/2),f.position.set(v,.02,S),f.rotation.y=P,n.add(f),e.push({g:f,vertical:M,dir:y,road:b,speed:w,lane:3.25})}return e}function A_(n,e,t){const i=new tt,s=new Ye({color:e[t%e.length],roughness:.85}),r=new Ye({color:2106415,roughness:.9}),o=new Ye({color:["#d99a73","#a86b48","#f0c09a","#7a4b31"][t%4],roughness:.8}),a=new Fe(.17,.62,.22).translate(0,-.31,0),l=new re(a,r);l.position.set(-.13,.68,0),i.add(l);const c=new re(a,r);c.position.set(.13,.68,0),i.add(c);const u=new re(new Fe(.46,.6,.27),s);u.position.y=1,i.add(u);const h=new re(new an(.165,10,8),o);h.position.y=1.46,i.add(h);const f=new re(new an(.17,10,6,0,Ve,0,Math.PI*.55),new Ye({color:[2759958,7031338,1315860,11565626][t%4],roughness:.95}));return f.position.y=1.49,i.add(f),i.scale.setScalar(.95+t%3*.05),i.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),n.add(i),{g:i,legL:l,legR:c,phase:t*1.7}}function R_(n,e,t,i,s){const r=4*(t+i);let o=(s%1+1)%1*r;return o<t*2?{x:n-t+o,z:e-i,ang:0}:(o-=t*2,o<i*2?{x:n+t,z:e-i+o,ang:Math.PI/2}:(o-=i*2,o<t*2?{x:n+t-o,z:e+i,ang:Math.PI}:(o-=t*2,{x:n-t,z:e+i-o,ang:-Math.PI/2})))}function C_(n){const e=[],t=["#c5483e","#3b6fbc","#e0b03a","#3f8b6d","#8b55b5","#d8d5cc","#b35d2e","#2b3f63","#c05b8e"];for(let i=0;i<14;i++){const s=A_(n,t,i);s.t=i/14+i%3*.03,s.speed=.011+i%4*.0022,s.hw=46,s.hd=35,s.cx=0,s.cz=8,e.push(s)}return e}function P_(n){const e=[],t=new Rn(.55,0),i=new Ye({color:16764762,roughness:.2,metalness:.85,emissive:16751406,emissiveIntensity:.9}),s=new rt({color:16766571,toneMapped:!1,transparent:!0,opacity:.85,side:Pt});return Kv.forEach(([r,o],a)=>{const l=new tt;l.position.set(r,lt,o);const c=new re(t,i);c.position.y=1.35,c.castShadow=!0,l.add(c);const u=Vt("#ffcb5a",3.4,.75);u.position.y=1.35,l.add(u);const h=new re(new Jn(.8,1,28).rotateX(-Math.PI/2),s);h.position.y=.06,l.add(h);const f=new rt({color:16763226,transparent:!0,opacity:.14,blending:xn,depthWrite:!1,side:Pt,toneMapped:!1}),g=new re(new tn(.32,.62,8,12,1,!0),f);g.position.y=4.1,l.add(g),n.add(l),e.push({group:l,mesh:c,glow:u,ring:h,beam:g,x:r,z:o,seed:a*1.37,collected:!1})}),e}function L_(n,e){const t=a_(),i=l_(t.boxes);n.add(i);const s=o_(n);n.fog=new cc(13335666,.00145);const r=new q0(10203903,16756860,1.1);n.add(r);const o=new qa(16762254,2.8);o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.near=5,o.shadow.camera.far=230,o.shadow.camera.left=-36,o.shadow.camera.right=36,o.shadow.camera.top=36,o.shadow.camera.bottom=-36,o.shadow.bias=-5e-4,o.shadow.normalBias=.045,n.add(o),n.add(o.target);const a=new qa(7114239,.85);a.position.set(55,38,85),n.add(a);const l=new qa(16748380,.45);l.position.set(-80,24,60),n.add(l);const c=new R(-62,88,-74),u=__(n);M_(n),S_(n);const h=[];g_(n,h);const f=[];v_(n,t.landmarkTops,f,h);let g=0;for(const E of t.boxes){if(E.special||E.h<51||g>=24)continue;const w=Vt("#ff5a45",2.4,.85);w.position.set(E.x,E.h+1.4,E.z),n.add(w),f.push({sprite:w,base:2.4,speed:1.4+Math.random()*1.5,phase:Math.random()*6}),g++}const x=[],_=[];E_(n,x,_);const p=T_(n),m=C_(n),M=P_(n);let y=0;return{colliders:t.colliders,footprints:t.footprints,caches:M,screens:h,sun:o,sky:s,water:u,hemi:r,refreshBillboards(){for(const E of h)E.redraw()},update(E,w,v){y+=E,s.uniforms.uTime.value=y,u.waterUniforms.uTime.value=y,w&&s.mesh.position.copy(w),v&&(o.position.copy(v).add(c),o.target.position.set(v.x,0,v.z),o.target.updateMatrixWorld());for(const S of x)S.mesh.rotation.y=Math.sin(y*1.9+S.phase)*.16,S.mesh.rotation.z=Math.sin(y*2.6+S.phase*1.3)*.05;for(const S of _)S.sprite.material.opacity=.55+Math.sin(y*2+S.phase)*.06;for(const S of f){const P=.55+.45*Math.sin(y*S.speed+S.phase);S.sprite.scale.setScalar(S.base*(.7+.45*P)),S.sprite.material.opacity=.35+.6*P}for(const S of p){const P=S.g.position;S.vertical?(P.z+=S.dir*S.speed*E,P.z>247&&(P.z=-247),P.z<-247&&(P.z=247)):(P.x+=S.dir*S.speed*E,P.x>247&&(P.x=-247),P.x<-247&&(P.x=247))}for(const S of m){S.t+=S.speed*E;const P=R_(S.cx,S.cz,S.hw,S.hd,S.t),C=Math.abs(Math.sin(y*7+S.phase));S.g.position.set(P.x,lt+C*.045,P.z),S.g.rotation.y=-P.ang+Math.PI/2+Math.PI;const I=Math.sin(y*7+S.phase)*.55;S.legL.rotation.x=I,S.legR.rotation.x=-I}for(const S of M){if(S.collected)continue;S.mesh.rotation.y=y*1.6+S.seed,S.mesh.position.y=1.35+Math.sin(y*2.2+S.seed)*.16;const P=1+Math.sin(y*3+S.seed)*.12;S.glow.scale.setScalar(3.4*P),S.ring.scale.setScalar(1+.15*Math.sin(y*2.4+S.seed))}}}}const Sr=new R;function Fn(n,e,t,i,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Sr.copy(e),Sr[i]=0,Sr.normalize();const c=.5*o/(o+a),u=1-Sr.angleTo(n)/l;return Math.sign(Sr[t])===1?u*c:a/(o+a)+c+c*(1-u)}class Mc extends Fe{constructor(e=1,t=1,i=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new R,c=new R,u=new R(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,g=this.attributes.uv.array,x=h.length/6,_=new R,p=.5/o;for(let m=0,M=0;m<h.length;m+=3,M+=2)switch(l.fromArray(h,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),h[m+0]=u.x*Math.sign(l.x)+c.x*r,h[m+1]=u.y*Math.sign(l.y)+c.y*r,h[m+2]=u.z*Math.sign(l.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/x)){case 0:_.set(1,0,0),g[M+0]=Fn(_,c,"z","y",r,i),g[M+1]=1-Fn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),g[M+0]=1-Fn(_,c,"z","y",r,i),g[M+1]=1-Fn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),g[M+0]=1-Fn(_,c,"x","z",r,e),g[M+1]=Fn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),g[M+0]=1-Fn(_,c,"x","z",r,e),g[M+1]=1-Fn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),g[M+0]=1-Fn(_,c,"x","y",r,e),g[M+1]=1-Fn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),g[M+0]=Fn(_,c,"x","y",r,e),g[M+1]=1-Fn(_,c,"y","x",r,t);break}}static fromJSON(e){return new Mc(e.width,e.height,e.depth,e.segments,e.radius)}}function q(n,e,t,i=.05){const s=Math.min(i,n*.45,e*.45,t*.45);return new Mc(n,e,t,3,Math.max(.005,s))}function Lt(n,e=1,t=1,i=1,s=12,r=10){return new an(n,s,r).scale(e,t,i)}function Mt(n,e,t,i=10){return new tn(n,e,t,i)}function Pi(n,e,t=8){return new nr(n,e,t)}function ks(n,e,t=8){return new hc(n,e,4,t)}function Bs(n=.15,e=.062){const t=new gc;for(let i=0;i<10;i++){const s=-Math.PI/2+i*Math.PI/5,r=i%2?e:n,o=Math.cos(s)*r,a=Math.sin(s)*r;i===0?t.moveTo(o,a):t.lineTo(o,a)}return t.closePath(),new sa(t)}function Qs(n,e,t,i={}){const{fold:s=.055,taper:r=.78,segX:o=6,segY:a=10}=i,l=new jt(n,e,o,a);l.translate(0,-e/2,0);const c=l.attributes.position;for(let h=0;h<c.count;h++){const f=c.getX(h),g=c.getY(h),x=ke(-g/e,0,1),_=f*(1-(1-r)*x);c.setX(h,_),c.setZ(h,Math.cos(_/n*Math.PI*.95)*(s+x*.035)-s-Math.sin(x*Math.PI)*.035)}l.computeVertexNormals();const u=new re(l,t);return u.castShadow=!0,u}function Xi(n,e=.6,t=.7){return Vt(n,e,t)}const $a=new Map;function I_(n){return $a.has(n)||$a.set(n,J_(n)),$a.get(n)}function vt(n,e=.25,t=.55,i=null,s=0){return new Ye({color:n,metalness:e,roughness:t,emissive:i||0,emissiveIntensity:i?s:0})}function Pn(n,e=2){return new Ye({color:n,emissive:n,emissiveIntensity:e,roughness:.3,metalness:.2})}function D_(n,e={}){const t=e.bulk||1,i=e.armR||.086*t,s=e.legR||.098*t,r=.335*t+i*.8,o=.155*t,a=new tt,l=new tt;a.add(l);const c=(y,b,E,w=0,v=0,S=0,P=0,C=0,I=0)=>{const F=new re(b,E);return F.position.set(w,v,S),F.rotation.set(P,C,I),F.castShadow=!0,y.add(F),F};c(l,q(.42*t,.25,.3,.09),n.pelvis,0,1,0),c(l,q(.45*t,.075,.33,.03),n.belt||n.secondary||n.pelvis,0,1.11,0);const u=new tt;u.position.y=1.06,l.add(u);const h=c(u,q(.56*t,.6,.34,.12),n.torso,0,.3,0),f=new tt;f.position.y=.6,u.add(f),c(f,Mt(.075*t,.085*t,.14,8),n.neck||n.head,0,.04,0);const g=y=>{const b=new tt;b.position.set(y*r,.5,0),u.add(b),c(b,ks(i,.2,8),n.upperArm,0,-.19,0);const E=new tt;E.position.y=-.38,b.add(E),c(E,ks(i*.86,.2,8),n.forearm,0,-.18,0);const w=c(E,Lt(i*1.1,1,1.1,1),n.hand,0,-.405,.01);return{arm:b,elbow:E,hand:w}},x=g(-1),_=g(1),p=y=>{const b=new tt;b.position.set(y*o,.96,0),l.add(b),c(b,ks(s,.26,8),n.thigh,0,-.23,0);const E=new tt;E.position.y=-.46,b.add(E),c(E,ks(s*.84,.27,8),n.shin,0,-.22,0);const w=c(E,q(s*2.15,.16,s*2.2+.13,.06),n.boot,0,-.435,.06);return{leg:b,knee:E,boot:w}},m=p(-1),M=p(1);return{root:a,body:l,torso:h,torsoPivot:u,headPivot:f,armL:x.arm,armR:_.arm,elbowL:x.elbow,elbowR:_.elbow,handL:x.hand,handR:_.hand,legL:m.leg,legR:M.leg,kneeL:m.knee,kneeR:M.knee,bootL:m.boot,bootR:M.boot,armR_rad:i,legR_rad:s,bulk:t,hipX:o,shoulderX:r,add:c}}function N_(n,e,t=!0,i=!0,s=1){const r=[];if(t)for(const o of[n.elbowL,n.elbowR]){const a=Xi(e,.9*s,.9);a.position.set(0,-.42,.02),a.visible=!1,o.add(a),r.push(a);const l=Xi(e,.5*s,.8);l.position.set(0,-.12,.08),l.visible=!1,o.add(l),r.push(l)}if(i)for(const o of[n.bootL,n.bootR]){const a=Xi(e,1.15*s,.95);a.position.set(0,-.06,-.14),a.visible=!1,o.add(a),r.push(a)}return r}function U_(n,e,t=.55,i=.65){const s=[];for(const r of n){const o=Xi(e,t,i);o.position.set(0,-.4,.03),r.add(o),s.push(o)}return s}function F_(n,e,t={}){const{add:i,headPivot:s}=n,r=i(s,Lt(.205,.94,1.08,.96,16,12),e.head,0,.2,0),o=i(s,new an(.217,16,10,0,Ve,0,Math.PI*.56),e.hair,0,.215,-.015,-.14,0,0);if(o.scale.set(.97,1.08,1),e.beard&&i(s,q(.13,.07,.05,.02),e.beard,0,.09,.155),t.eyes!==!1){const a=new rt({color:16052714}),l=new rt({color:t.eyeColor||2760988});for(const u of[-1,1])i(s,Lt(.033,1.15,.72,.5,8,6),a,u*.076,.228,.176),i(s,Lt(.017,1,1,.6,8,6),l,u*.076,.228,.194),i(s,q(.085,.018,.03,.008),e.hair,u*.078,.29,.183,0,0,u*-.12);i(s,q(.03,.06,.045,.012),e.head,0,.17,.192,.18,0,0);const c=new Ye({color:t.lip||9062980,roughness:.7});i(s,q(.085,.022,.03,.01),c,0,.1,.185)}return{head:r,hair:o}}function O_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,armL:o,armR:a,bootL:l,bootR:c}=n,u=n.M.c1,h=n.M.c2,f=n.M.c3,g=n.M.g1;e(t,q(.44,.23,.055,.06),h,0,.42,.16),e(t,Mt(.095,.095,.05,18),g,0,.42,.2,Math.PI/2,0,0),e(t,new Mn(.12,.024,8,22),h,0,.42,.215),e(t,q(.3,.05,.04,.02),f,0,.26,.16),e(t,q(.06,.18,.03,.02),f,0,.16,.16);for(const p of[-1,1])e(t,q(.17,.08,.03,.02),h,p*.12,.14,.155);e(t,q(.34,.32,.1,.05),u,0,.37,-.2);for(const p of[-1,1])e(t,Mt(.055,.07,.18,10),f,p*.11,.22,-.24);for(const[p,m]of[[-1,o],[1,a]])e(m,Lt(.135,1.2,.82,1.08,12,8),h,p*.035,.05,0);for(const[p,m]of[[-1,s],[1,r]])e(m,q(.18,.2,.2,.05),h,0,-.2,.015),e(m,Lt(.03,1,1,1,8,6),g,0,-.385,.085);for(const p of[l,c])e(p,q(.19,.06,.1,.02),g,0,.02,-.06);e(i,Lt(.21,1,1.02,.98,16,12),u,0,.2,-.01),e(i,q(.26,.23,.07,.05),h,0,.165,.17);const x=Pn("#9ff7ff",3);e(i,q(.07,.024,.03,.01),x,-.065,.235,.205,0,0,-.12),e(i,q(.07,.024,.03,.01),x,.065,.235,.205,0,0,.12),e(i,q(.1,.036,.03,.012),f,0,.09,.2),e(i,q(.04,.14,.03,.012),h,-.095,.12,.185),e(i,q(.04,.14,.03,.012),h,.095,.12,.185);for(const p of[-1,1])e(i,Mt(.055,.055,.04,12),h,p*.205,.2,0,0,0,Math.PI/2);const _=Vt("#68e8ff",.9,.85);_.position.set(0,.42,.27),t.add(_),U_([s,r],"#6fe9ff",.3,.35)}function z_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,armL:r,armR:o,body:a}=n,l=n.M.c1,c=n.M.c2,u=n.M.c3,h=n.M.c4,f=n.M.brown;n.M.dark,e(t,Bs(.13,.052),u,0,.43,.178),e(t,Bs(.1,.04),u,-.36,.52,.02,0,-Math.PI/2,0),e(t,Bs(.1,.04),u,.36,.52,.02,0,Math.PI/2,0),[c,u,c,u].forEach((I,F)=>e(t,q(.33,.05,.025,.012),I,0,.22-F*.052,.163));for(const I of[-1,1])e(t,q(.16,.06,.31,.03),c,I*.23,.57,0);e(a,q(.12,.095,.05,.02),h,0,1.11,.165);for(const I of[-1,1])e(a,q(.09,.1,.07,.02),f,I*.2,1.1,.11,0,I*.5,0);e(i,new an(.22,16,10,0,Ve,0,Math.PI*.56),l,0,.225,-.015,-.16,0,0).scale.set(.97,1.06,1.02),e(i,q(.06,.17,.04,.02),l,-.19,.14,.02),e(i,q(.06,.17,.04,.02),l,.19,.14,.02);for(const I of[-1,1])e(i,q(.07,.035,.025,.01),u,I*.11,.33,.155,0,0,I*-.2);e(i,q(.05,.2,.03,.015),l,-.155,.1,.09,0,.35,.16),e(i,q(.05,.2,.03,.015),l,.155,.1,.09,0,-.35,-.16);const _=new tt,p=vt("#c7262e",.55,.35),m=vt("#eef0f4",.45,.4),M=vt("#1f4fae",.55,.35),y=vt("#bcc6d6",.9,.25),b=new re(Mt(.47,.47,.07,36),y);_.add(b);const E=new re(Mt(.47,.47,.075,36),p);E.position.y=.03,_.add(E);const w=new re(Mt(.36,.36,.08,36),m);w.position.y=.038,_.add(w);const v=new re(Mt(.28,.28,.085,36),p);v.position.y=.045,_.add(v);const S=new re(Mt(.195,.195,.09,36),M);S.position.y=.05,_.add(S);const P=new re(Bs(.145,.058),m);P.rotation.x=-Math.PI/2,P.position.y=.097,_.add(P),_.traverse(I=>{I.isMesh&&(I.castShadow=!0)});const C=new tt;C.position.set(-.14,-.18,.04),C.rotation.z=Math.PI/2,C.rotation.y=.08,C.add(_),C.scale.setScalar(1.04),s.add(C),n.extras.shield=_}function k_(n){const{add:e,torsoPivot:t,headPivot:i,elbowR:s,armL:r,armR:o,kneeL:a,kneeR:l,bootL:c,bootR:u,legL:h,legR:f,body:g}=n;n.M.c1;const x=n.M.c2;n.M.c3;const _=n.M.gold,p=n.M.leather;n.M.hand;const m=n.M.hair;for(const S of[.44,.32])for(const P of[-1,1])e(t,Mt(.075,.075,.04,14),x,P*.125,S,.175,Math.PI/2,0,0),e(t,new Mn(.078,.014,6,16),n.M.dark,P*.125,S,.195);e(t,q(.38,.06,.04,.02),_,0,.22,.17);for(const[S,P]of[[-1,r],[1,o]])e(P,Lt(.14,1.15,.72,1.05,12,8),x,S*.035,.055,0);for(const S of[n.elbowL,n.elbowR])e(S,q(.185,.22,.195,.04),x,0,-.2,0),e(S,q(.2,.035,.21,.012),_,0,-.1,0),e(S,q(.2,.035,.21,.012),_,0,-.3,0);e(g,q(.48,.11,.35,.04),_,0,1.1,0),e(g,q(.15,.13,.04,.02),p,0,1.1,.175);for(const S of[-1,1])e(g,q(.19,.28,.06,.025),x,S*.2,.92,.14,-.1,S*.35,0);for(const S of[a,l])e(S,q(.2,.08,.22,.03),p,0,-.34,.02);e(i,q(.3,.24,.16,.07),m,0,.12,-.12),e(i,new an(.222,16,10,0,Ve,0,Math.PI*.48),x,0,.235,-.01,-.1,0,0),e(i,q(.36,.055,.38,.03),x,0,.29,-.01);for(const S of[-1,1]){const P=e(i,Pi(.075,.29,5),x,S*.22,.39,-.02,.1,0,S*-.55);P.scale.z=.55;const C=e(i,Pi(.05,.18,5),x,S*.26,.33,.02,.1,0,S*-.95);C.scale.z=.55}const M=vt("#b02028",.08,.82,"#2a0608",.12);M.side=Pt;const y=new tt;y.position.set(0,.55,-.16),t.add(y);const b=Qs(.78,1.28,M,{fold:.055,taper:.72});y.add(b);for(const S of[-1,1])e(t,Mt(.075,.075,.055,12),_,S*.25,.56,.1,Math.PI/2,0,0);n.extras.cape={pivot:y,mesh:b,base:.1};const E=new tt;e(E,Mt(.032,.038,.52,8),p,0,-.02,0),e(E,Mt(.042,.042,.05,8),_,0,-.27,0),e(E,Mt(.042,.042,.05,8),_,0,.21,0),e(E,q(.27,.19,.46,.035),x,0,.33,0),e(E,q(.285,.05,.39,.02),x,0,.42,0),e(E,q(.285,.05,.39,.02),x,0,.24,0),e(E,q(.045,.12,.3,.02),_,0,.33,.15);const w=Pn("#8ee7ff",2.2);e(E,q(.06,.065,.025,.01),w,0,.33,.235),e(E,q(.06,.065,.025,.01),w,0,.33,-.235);const v=Xi("#8ee7ff",.8,.45);v.position.set(0,.33,.22),E.add(v),E.position.set(0,-.42,.02),E.rotation.x=-.2,s.add(E),n.extras.hammer=E,n.extras.hammerGlow=v}function B_(n){const{add:e,torsoPivot:t,headPivot:i,armL:s,armR:r,elbowL:o,elbowR:a,kneeL:l,kneeR:c,body:u,legR_rad:h}=n,f=n.M.c1,g=n.M.c2,x=n.M.c3,_=n.M.hair;n.M.torn,e(t,q(.7,.23,.4,.12),f,0,.55,-.01);for(const m of[-1,1])e(t,Lt(.2,1.15,.62,.5,12,8),f,m*.17,.43,.17),e(s,Lt(.165,1,.92,1,12,9),f,-.055,.03,0),e(r,Lt(.165,1,.92,1,12,9),f,.055,.03,0);for(const m of[-1,1])e(t,q(.06,.22,.04,.03),x,m*.085,.17,.162);e(t,q(.27,.045,.04,.02),x,0,.06,.16),e(t,q(.62,.16,.38,.07),g,0,.03,0);for(const m of[l,c]){e(m,Mt(h*1.15,h*1.25,.16,9),g,0,-.18,0);for(let M=0;M<3;M++)e(m,Pi(.045,.15,4),g,(M-1)*.09,-.31,.04*(M%2?1:-1),Math.PI,0,0)}for(const m of[o,a])e(m,Lt(.135,1.05,.95,1.1,12,9),f,0,-.42,.02),e(m,q(.21,.06,.12,.03),x,0,-.43,.1);e(i,q(.3,.11,.1,.04),x,0,.27,.155,.18,0,0);const p=Pn("#e9ffd6",1.8);for(const m of[-1,1])e(i,Lt(.027,1,.7,.5,8,6),p,m*.075,.235,.19),e(i,q(.12,.035,.06,.015),x,m*.085,.29,.18,0,0,m*-.25);e(i,q(.16,.055,.06,.02),x,0,.095,.19),e(i,Lt(.2,1,.6,1,12,8),_,0,.35,-.01);for(const[m,M,y,b]of[[-.1,.41,.07,.07],[.07,.43,.06,.06],[0,.43,-.07,.08],[-.13,.37,-.07,.06]])e(i,Lt(b,1.1,.8,1.1,8,6),_,m,M,y);e(t,q(.46,.4,.12,.1),f,0,.35,-.2)}function G_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,armL:o,armR:a,body:l,bootL:c,bootR:u,kneeL:h,kneeR:f}=n;n.M.c1;const g=n.M.c2,x=n.M.c4;n.M.hand;const _=p=>{const m=new gc;return p.forEach(([M,y],b)=>b?m.lineTo(M,y):m.moveTo(M,y)),m.closePath(),new sa(m)};e(t,_([[-.07,.07],[.07,.07],[0,0]]),g,0,.45,.177),e(t,_([[-.07,-.07],[.07,-.07],[0,0]]),g,0,.45,.178),e(l,q(.4,.075,.325,.025),x,0,1.1,0),e(l,Mt(.045,.045,.03,8),g,0,1.1,.17,Math.PI/2,0,0);for(const p of[-1,1])e(l,q(.08,.11,.06,.02),n.M.dark,p*.19,1.03,.11,0,p*.55,0);for(const p of[s,r]){e(p,Mt(.096,.096,.06,10),g,0,-.29,0),e(p,Mt(.088,.088,.035,10),x,0,-.22,0);const m=Xi("#ff3b5c",.42,.8);m.position.set(0,-.3,.07),p.add(m),n.ambientGlows.push(m)}for(const p of[n.legL,n.legR])e(p,q(.06,.2,.14,.025),n.M.dark,.105*Math.sign(p.position.x),-.24,.03),e(p,Mt(.03,.03,.08,6),x,.13*Math.sign(p.position.x),-.09,.04);for(const p of[c,u])e(p,q(.1,.05,.06,.02),x,0,.04,.05);for(const p of[h,f])e(p,q(.15,.07,.08,.025),g,0,-.36,.075);e(i,q(.26,.11,.17,.05),n.M.hair,0,.29,.03,-.1,0,.06),e(i,q(.16,.22,.14,.06),n.M.hair,0,.11,-.13,.15,0,0),e(i,ks(.055,.26,8),n.M.hair,.02,-.06,-.17,.28,0,.1),e(i,q(.07,.022,.03,.011),g,0,.11,.19)}function H_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,armL:o,armR:a,body:l,legL:c,legR:u}=n,h=n.M.c1,f=n.M.c2,g=n.M.c3,x=n.M.leather;n.M.hand,e(t,q(.5,.34,.06,.05),f,0,.38,.155),e(t,q(.07,.64,.04,.02),x,0,.36,.185,0,0,.72),e(t,q(.16,.11,.04,.02),h,0,.46,.195),e(t,Mt(.04,.04,.035,10),g,.12,.25,.195,Math.PI/2,0,0),e(t,Mt(.1,.085,.72,10),x,.1,.34,-.25,0,0,-.28),e(t,Mt(.108,.108,.05,10),h,.19,.65,-.25,0,0,-.28);for(let y=0;y<4;y++){const b=.02+y*.055,E=.72+y%2*.03;e(t,Mt(.011,.011,.34,5),g,b+.06,E+.07,-.25,0,0,-.28);const w=e(t,Pi(.038,.11,4),y%2?h:n.M.c4,b+.085,E+.25,-.25,0,0,-.28);w.scale.z=.35}for(const y of[s,r])e(y,q(.175,.19,.18,.04),x,0,-.2,.005);for(const y of[-1,1])e(l,q(.11,.13,.09,.03),x,y*.19,1.03,.12);e(l,q(.05,.3,.34,.02),x,.18,1,0,0,0,-.35),e(i,q(.15,.08,.12,.04),n.M.hair,.02,.32,.05,-.12,0,.15),e(i,q(.025,.06,.05,.01),g,-.19,.17,.02),e(i,q(.16,.03,.02,.012),n.M.hair,0,.285,.185,0,0,.04);const _=new tt,p=vt("#1d1b20",.5,.45),m=new Mn(.5,.028,6,24,Math.PI*1.1);m.rotateZ(-Math.PI*.55);const M=new re(m,p);M.rotation.y=-Math.PI/2,_.add(M),e(_,Mt(.022,.022,.32,7),h,0,0,.5,Math.PI/2,0,0),e(_,Mt(.008,.008,.86,5),g,0,0,-.075);for(const y of[-1,1])e(_,Mt(.02,.02,.16,6),h,0,y*.38,.3,Math.PI/2,0,0),e(_,Pi(.036,.14,4),g,0,y*.44,.62,.4,0,0);_.position.set(0,-.4,.12),_.rotation.x=.1,s.add(_),n.extras.bow=_}function V_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,armL:o,armR:a,body:l,bootL:c,bootR:u}=n;n.M.c1;const h=n.M.c2,f=n.M.gold,g=n.M.hand;e(t,q(.4,.36,.07,.06),h,0,.29,.155),e(t,q(.41,.04,.075,.015),f,0,.45,.16),e(t,q(.33,.035,.075,.015),f,0,.13,.16);for(const M of[-1,1])e(t,q(.035,.3,.075,.012),f,M*.1,.29,.165,0,0,M*.16);const x=e(t,new Rn(.06,0),Pn("#ffcf6a",1.6),0,.52,.18);x.scale.z=.45;const _=vt("#a11834",.08,.82,"#3a0a14",.15);_.side=Pt,n.extras.coats=[];const p=(M,y,b,E,w,v,S)=>{const P=new tt;P.position.set(M,y,b),P.rotation.y=v,P.rotation.x=S,t.add(P);const C=Qs(E,w,_,{fold:.035,taper:.9});P.add(C),n.extras.coats.push({pivot:P,baseX:S})};p(-.14,.06,-.15,.25,1.12,0,.13),p(.14,.06,-.15,.25,1.12,0,.13),p(-.26,.08,.03,.16,.98,Math.PI/2,.05),p(.26,.08,.03,.16,.98,-Math.PI/2,.05);for(const M of[s,r])e(M,q(.175,.055,.18,.02),f,0,-.32,0),e(M,q(.165,.045,.17,.02),f,0,-.04,0);e(i,q(.34,.52,.16,.07),n.M.hair,0,.04,-.13);for(const M of[-1,1])e(i,q(.075,.38,.1,.03),n.M.hair,M*.195,.08,.03);e(i,q(.24,.1,.16,.04),n.M.hair,0,.3,.02,-.1,0,0),e(i,q(.07,.24,.05,.02),n.M.hair,.17,.22,.12,0,0,-.1),e(i,q(.28,.045,.06,.02),f,0,.335,.1,.16,0,0);for(const M of[-1,1]){const y=e(i,Pi(.055,.2,5),f,M*.125,.41,.07,-.1,0,M*-.38);y.scale.z=.6,e(i,Lt(.03,1,1,.6,8,6),Pn("#ff4068",2.2),M*.135,.36,.13)}const m=e(i,new Rn(.05,0),Pn("#ff4068",2.4),0,.345,.14);m.scale.z=.5,e(i,q(.16,.07,.14,.03),n.M.hair,0,.36,-.04,-.2,0,0),e(t,Lt(.05,1,1,.5,8,6),g,0,.57,.16)}function W_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,body:o}=n;n.M.c1;const a=n.M.c2,l=n.M.redCloak,c=n.M.c4,u=n.M.hair;e(o,q(.48,.085,.365,.035),c,0,1.1,0),e(o,new Rn(.075,0),c,0,1.1,.185).scale.z=.45;const h=vt("#1d3f8f",.1,.8,"#08132e",.12);h.side=Pt,n.extras.coats=[];const f=(p,m,M,y,b,E,w)=>{const v=new tt;v.position.set(p,m,M),v.rotation.y=E,v.rotation.x=w,t.add(v),v.add(Qs(y,b,h,{fold:.025,taper:.92})),n.extras.coats.push({pivot:v,baseX:w})};f(-.11,.04,.16,.2,.74,0,-.03),f(.11,.04,.16,.2,.74,0,-.03),f(-.255,.04,0,.24,.7,Math.PI/2,.03),f(.255,.04,0,.24,.7,-Math.PI/2,.03);for(const p of[-1,1])e(t,q(.03,.6,.025,.01),c,p*.2,-.25,.165);e(t,q(.36,.14,.05,.04),a,0,.5,.16),e(t,new Mn(.075,.024,8,22),c,0,.43,.19),e(t,Lt(.05,1,1,.45,12,8),Pn("#9dffd9",2),0,.43,.19);const g=Xi("#8dffd0",.55,.7);g.position.set(0,.43,.25),t.add(g),n.ambientGlows.push(g);for(const p of[s,r])e(p,q(.175,.2,.185,.04),a,0,-.2,0),e(p,q(.185,.035,.195,.012),c,0,-.1,0),e(p,q(.185,.035,.195,.012),c,0,-.3,0);const x=new tt;x.position.set(0,.56,-.16),t.add(x);const _=Qs(.92,1.38,l,{fold:.065,taper:.86});x.add(_);for(const p of[-1,1])e(t,q(.15,.34,.07,.035),l,p*.25,.67,-.07,-.25,0,p*-.5),e(t,q(.065,.2,.08,.025),c,p*.33,.66,-.07,-.25,0,p*-.5);e(t,q(.42,.22,.08,.035),l,0,.72,-.17,.2,0,0);for(const p of[-1,1])e(t,Mt(.07,.07,.045,12),c,p*.27,.55,.12,Math.PI/2,0,0);n.extras.cape={pivot:x,mesh:_,base:.1},e(i,q(.085,.095,.05,.025),u,0,.055,.17),e(i,q(.13,.028,.04,.012),u,0,.115,.19);for(const p of[-1,1])e(i,q(.05,.19,.13,.025),vt("#a7abb5",.1,.7),p*.185,.25,.015);e(i,q(.14,.085,.12,.035),u,.02,.33,.04,-.12,0,.12)}function X_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,armL:o,armR:a,body:l,legL:c,legR:u,kneeL:h,kneeR:f}=n,g=n.M.c1,x=n.M.c2,_=n.M.c3,p=Pn("#a45cff",2.6);for(const E of[-1,1]){const w=e(i,Pi(.085,.22,4),g,E*.125,.43,0,0,Math.PI/4,E*-.12);w.scale.z=.5}const m=Pn("#b06bff",3);e(i,q(.095,.03,.035,.012),m,-.078,.225,.17,0,0,-.28),e(i,q(.095,.03,.035,.012),m,.078,.225,.17,0,0,.28),e(i,q(.075,.03,.035,.012),_,0,.11,.172),e(i,q(.03,.13,.03,.012),g,0,.16,.18);const M=[-.17,-.09,0,.09,.17],y=[.5,.53,.55,.53,.5];M.forEach((E,w)=>{const v=e(t,Pi(.03,.09,4),w%2?p:_,E,y[w]-.05,.18,Math.PI,0,0);v.scale.z=.7}),e(t,q(.35,.035,.05,.015),_,0,.52,.17,0,0,0);for(const E of[-1,1])e(t,q(.018,.3,.03,.008),p,E*.13,.3,.168),e(t,q(.23,.022,.035,.01),p,E*.16,.2,.16,0,0,E*.22),e(s,q(.13,.02,.03,.008),p,0,-.16,.1,0,0,E*-.3),e(r,q(.13,.02,.03,.008),p,0,-.16,.1,0,0,E*-.3);e(t,q(.26,.03,.04,.012),_,0,.56,.16);for(const E of[-1,1])e(E===-1?o:a,Lt(.13,1.15,.72,1.08,12,8),g,E*.03,.05,0),e(E===-1?o:a,q(.03,.2,.05,.01),x,E*.12,-.16,0);for(const E of[h,f])e(E,q(.14,.05,.05,.015),x,0,-.23,.085);for(const E of[c,u])e(E,q(.025,.26,.04,.01),x,Math.sign(E.position.x)*.085,-.24,.055,0,0,Math.sign(E.position.x)*.1);const b=vt("#d5d9e6",.92,.2,"#5e2fb0",.35);for(const E of[s,r]){for(let w=0;w<3;w++)e(E,Pi(.019,.19,4),b,(w-1)*.052,-.52,.065,2.75,0,0);e(E,q(.185,.065,.19,.025),_,0,-.33,0)}}function q_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,armL:o,armR:a,body:l,kneeL:c,kneeR:u}=n,h=n.M.c1,f=n.M.c2,g=n.M.c3,x=n.M.c4;for(const m of[-1,1])e(t,q(.11,.46,.35,.05),f,m*.225,.29,0);e(t,Lt(.05,.8,1.55,.4,10,8),g,0,.43,.177),e(t,Lt(.038,.9,.9,.5,8,6),g,0,.5,.176);const _=[[.1,.44,.55],[.12,.42,.2],[.12,.38,-.15],[.1,.35,-.55]];for(const m of[-1,1])for(const[M,y,b]of _)e(t,q(M,.017,.014,.006),g,m*(.03+M*.42),.44+y*.18,.176,0,0,m*b);for(const m of[s,r])e(m,q(.165,.055,.175,.02),vt("#c9cfdd",.85,.25),0,-.31,.01),e(m,q(.13,.025,.03,.01),g,0,-.31,.1);for(const m of[-1,1])e(t,q(.15,.05,.24,.02),f,m*.21,.585,0);for(const m of[-1,1])e(i,q(.125,.085,.035,.03),g,m*.085,.238,.15,0,0,m*.44),e(i,q(.095,.058,.04,.022),x,m*.085,.238,.163,0,0,m*.44);const p=vt("#4a0d12",.1,.7);for(const m of[-1,1])e(i,q(.012,.23,.02,.004),p,m*.03,.28,.155,0,0,m*.18),e(i,q(.24,.012,.02,.004),p,0,.31,.145),e(i,q(.022,.16,.02,.004),p,m*.085,.12,.15,0,0,m*.38);e(l,q(.43,.035,.315,.02),g,0,1.12,0),e(l,Lt(.025,1,1.3,.4,8,6),h,0,1.12,.168);for(const m of[c,u])e(m,q(.16,.03,.05,.015),g,0,-.23,.08)}function Y_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,armL:o,armR:a,body:l,bootL:c,bootR:u,kneeL:h,kneeR:f}=n;n.M.c1;const g=n.M.c2,x=n.M.c3;n.M.hand,e(t,q(.37,.27,.055,.06),g,0,.435,.158),e(t,Bs(.13,.052),x,0,.435,.193),e(t,q(.4,.04,.06,.02),x,0,.585,.155);for(const[m,M]of[[-1,o],[1,a]])e(M,q(.15,.055,.28,.025),x,m*.04,.1,0),e(M,q(.13,.045,.26,.02),g,m*.04,.05,0);e(l,q(.46,.09,.35,.03),g,0,1.105,0),e(l,Bs(.075,.03),x,0,1.105,.182);for(const m of[s,r])e(m,q(.195,.06,.2,.025),x,0,-.08,0),e(m,q(.19,.055,.195,.025),x,0,-.3,0);for(const m of[h,f])e(m,q(.2,.06,.23,.025),x,0,-.08,.01);const _=vt("#b5202d",.08,.82,"#39070b",.12);_.side=Pt;const p=new tt;p.position.set(-.225,1.08,-.03),p.rotation.z=.1,p.rotation.x=.06,l.add(p),p.add(Qs(.27,.95,_,{fold:.03,taper:.86})),e(l,q(.12,.12,.34,.03),g,.23,1.08,-.01),n.extras.sash={pivot:p,baseZ:.1},e(i,q(.22,.12,.34,.055),n.M.hair,0,.38,-.03,-.2,0,0),e(i,q(.08,.17,.18,.035),n.M.hair,0,.31,.12,-.25,0,0),e(i,q(.34,.44,.18,.07),n.M.hair,0,.05,-.15,.14,0,0),e(i,q(.27,.075,.1,.035),n.M.hair,.01,.355,.13,-.1,0,.16);for(const m of[-1,1])e(i,q(.09,.32,.22,.045),n.M.hair,m*.22,.17,.015,0,0,m*-.05),e(i,ks(.058,.3,8),n.M.hair,m*.245,-.07,.005,.06,0,m*-.12)}function K_(n){const{add:e,torsoPivot:t,headPivot:i,elbowL:s,elbowR:r,armL:o,armR:a,body:l,bootL:c,bootR:u}=n,h=n.M.c1;n.M.hand;const f=n.M.c4,g=n.M.cloth;e(i,new an(.225,16,10,0,Ve,0,Math.PI*.56),h,0,.235,-.02,-.22,0,0).scale.set(.98,1.07,1.04);for(const y of[-1,1])e(i,q(.055,.24,.17,.025),h,y*.19,.18,-.02);e(i,q(.26,.05,.06,.025),h,0,.375,.11,.3,0,0),e(i,new Rn(.07,0),Pn("#ffe45c",3),0,.32,.17).scale.set(1,1.25,.42);const p=Xi("#ffe066",.75,.85);p.position.set(0,.32,.23),i.add(p),n.ambientGlows.push(p);for(const y of[-1,1])e(i,Lt(.04,1.1,.65,.5,8,6),Pn("#fff3b0",2),y*.075,.235,.172);e(i,q(.075,.022,.035,.01),n.M.dark,0,.115,.185);for(const y of[-1,1])e(t,q(.055,.42,.045,.02),f,y*.1,.47,.165,0,0,y*.32);e(t,new Rn(.075,0),Pn("#ffe45c",2.2),0,.39,.19),e(t,q(.46,.075,.05,.025),f,0,.11,.16);const m=new tt;m.position.set(0,.56,-.16),t.add(m);const M=Qs(.86,1.3,g,{fold:.06,taper:.84});m.add(M);for(const y of[-1,1])e(t,q(.15,.31,.07,.035),g,y*.25,.68,-.08,-.25,0,y*-.48),e(t,q(.05,.21,.075,.02),f,y*.315,.665,-.08,-.25,0,y*-.48);e(t,q(.4,.22,.08,.035),g,0,.72,-.17,.2,0,0),n.extras.cape={pivot:m,mesh:M,base:.1};for(const y of[s,r])e(y,q(.19,.06,.2,.025),f,0,-.07,0),e(y,q(.185,.08,.195,.025),f,0,-.31,0);for(const y of[n.kneeL,n.kneeR])e(y,q(.19,.055,.22,.025),f,0,-.13,.01);e(l,q(.445,.07,.33,.025),f,0,1.115,0),e(l,new Rn(.065,0),f,0,1.115,.175).scale.z=.45}const lf={ironman:{bulk:1.04,metal:.72,rough:.32,c:["#a81f1b","#d9a13a","#161a24","#f1f4f9"],glow:"#8ff4ff",glowInt:3,dark:"#0e1118",hair:"#0e1118",skin:"#161a24",headColor:"#161a24",handColor:"#d9a13a",outfit:{torso:"c1",pelvis:"c1",upperArm:"c1",forearm:"c1",thigh:"c1",shin:"c1",boot:"c1",neck:"c3",belt:"c2"},masked:!0,flight:!0,flightScale:1},cap:{bulk:1.09,metal:.25,rough:.58,c:["#2456ba","#c92a2a","#e8ecf2","#b8c1d1"],dark:"#1a1e2c",brown:"#6b4426",hair:"#d8b26a",skin:"#e8b48f",handColor:"#c92a2a",eyeColor:5211864,outfit:{torso:"c1",pelvis:"c1",upperArm:"c1",forearm:"c1",thigh:"c1",shin:"c1",boot:"c2",neck:"c1",belt:"c2"},masked:!0,hasFace:!0,flight:!1},thor:{bulk:1.15,metal:.48,rough:.44,c:["#1e3c74","#a9b3c2","#8c1c22","#e6c16a"],gold:"#d4a23c",leather:"#4a3120",dark:"#20242f",hair:"#e4c069",skin:"#e8b48f",handColor:"#b7bfcc",eyeColor:7321599,outfit:{torso:"c1",pelvis:"c1",upperArm:"c2",forearm:"c2",thigh:"#222633",shin:"#222633",boot:"#4a3120",neck:"c2",belt:"c4"},hasFace:!0,flight:!0,flightScale:1.1},hulk:{bulk:1.34,scale:1.36,metal:.04,rough:.74,c:["#4d9a35","#683b9c","#1e4d1c","#d6ff9c"],glow:"#b9ff7a",glowInt:2.2,hair:"#1c1a17",skin:"#4d9a35",handColor:"#4d9a35",headColor:"#4d9a35",eyeColor:10223466,outfit:{torso:"c1",pelvis:"c2",upperArm:"c1",forearm:"c1",thigh:"c2",shin:"c2",boot:"c2",neck:"c1",belt:"c3"},hasFace:!0,flight:!1},widow:{bulk:.93,metal:.2,rough:.55,c:["#20222c","#d92c46","#3a3e4c","#8d96a6"],dark:"#11131a",hair:"#a54626",skin:"#e8b48f",handColor:"#e8b48f",eyeColor:5016162,lip:11872828,outfit:{torso:"c1",pelvis:"c1",upperArm:"c1",forearm:"c1",thigh:"c1",shin:"c1",boot:"c1",neck:"c1",belt:"c4"},hasFace:!0,flight:!1},hawkeye:{bulk:1.02,metal:.2,rough:.6,c:["#5c2c98","#22232e","#8a8e9b","#b7ff5e"],leather:"#4a3524",dark:"#14161d",hair:"#3e2c1d",skin:"#e8b48f",handColor:"#e8b48f",eyeColor:5605580,outfit:{torso:"c1",pelvis:"c2",upperArm:"c2",forearm:"c2",thigh:"c2",shin:"c2",boot:"leather",neck:"c1",belt:"leather"},hasFace:!0,flight:!1},witch:{bulk:.95,metal:.15,rough:.6,c:["#a8173b","#2a141e","#5e1428","#ff567c"],gold:"#c99a3e",hair:"#6c2b1c",skin:"#e8b48f",handColor:"#e8b48f",eyeColor:8012838,lip:11545156,outfit:{torso:"c1",pelvis:"c2",upperArm:"c1",forearm:"c1",thigh:"c2",shin:"c2",boot:"c2",neck:"c1",belt:"c2"},hasFace:!0,flight:!0,flightScale:1},strange:{bulk:1,metal:.2,rough:.58,c:["#1f3f8a","#16203c","#0d1730","#d4a23c"],gold:"#d4a23c",redCloak:"#a81f26",hair:"#2c2724",skin:"#e8b48f",handColor:"#e8b48f",eyeColor:6978702,outfit:{torso:"c1",pelvis:"c1",upperArm:"c1",forearm:"c1",thigh:"c1",shin:"c2",boot:"#2a1b12",neck:"c2",belt:"c4"},hasFace:!0,flight:!0,flightScale:1.05},panther:{bulk:1.03,metal:.55,rough:.38,c:["#24233a","#6a3ec2","#bcc4d4","#a56bff"],glow:"#b06bff",glowInt:2.6,dark:"#11101c",hair:"#24233a",skin:"#24233a",headColor:"#24233a",handColor:"#24233a",outfit:{torso:"c1",pelvis:"c1",upperArm:"c1",forearm:"c1",thigh:"c1",shin:"c1",boot:"c1",neck:"c1",belt:"c2"},masked:!0,flight:!1},spiderman:{bulk:.95,metal:.15,rough:.55,c:["#c4232e","#2b5bc4","#141620","#f1f4fa"],dark:"#0d0f16",hair:"#c4232e",skin:"#c4232e",headColor:"#c4232e",handColor:"#c4232e",outfit:{torso:"c1",pelvis:"c2",upperArm:"c2",forearm:"c1",thigh:"c2",shin:"c1",boot:"c1",neck:"c1",belt:"c2"},masked:!0,flight:!1},marvel:{bulk:1,metal:.3,rough:.5,c:["#1f4fae","#c4232e","#e8bf45","#ffe17a"],glow:"#ffd76a",glowInt:2.8,hair:"#f0cc6e",skin:"#e8b48f",handColor:"#e8b48f",eyeColor:5013716,outfit:{torso:"c1",pelvis:"c1",upperArm:"c1",forearm:"c2",thigh:"c1",shin:"c2",boot:"c2",neck:"c1",belt:"c3"},hasFace:!0,flight:!0,flightScale:1.2},vision:{bulk:1.04,metal:.42,rough:.42,c:["#2f8a55","#1d5c39","#8a1f2c","#e8d27a"],cloth:"#d8c56d",glow:"#ffe066",glowInt:2.8,dark:"#23262e",hair:"#2f8a55",skin:"#9b2230",headColor:"#9b2230",handColor:"#9b2230",outfit:{torso:"c1",pelvis:"c1",upperArm:"c1",forearm:"c1",thigh:"c1",shin:"c1",boot:"c4",neck:"c3",belt:"c4"},masked:!0,flight:!0,flightScale:1.05}};function vi(n,e){return n?e[n]?e[n]:vt(n,.3,.6):null}function $_(n){const[e,t,i,s]=n.c,r={c1:vt(e,n.metal,n.rough),c2:vt(t,n.metal,n.rough),c3:vt(i,n.metal,n.rough),c4:vt(s,n.metal,n.rough),dark:vt(n.dark||"#141722",.3,.6),brown:vt(n.brown||"#5c3d24",.15,.7),leather:vt(n.leather||"#44301f",.1,.72),gold:vt(n.gold||"#d4a23c",.82,.28),hair:vt(n.hair||"#2a1c14",.06,.8),redCloak:vt(n.redCloak||"#a8202a",.08,.8),cloth:vt(n.cloth||"#d6c36a",.08,.82),torn:vt(n.torn||"#5c3490",.05,.85),g1:Pn(n.glow||"#8ff4ff",n.glowInt||2.4),head:vt(n.headColor||n.skin||"#e7b18c",.08,.62),hand:vt(n.handColor||n.skin||"#e7b18c",.12,.58)},o=n.outfit;return r.torso=vi(o.torso,r)||r.c1,r.pelvis=vi(o.pelvis,r)||r.c1,r.upperArm=vi(o.upperArm,r)||r.torso,r.forearm=vi(o.forearm,r)||r.upperArm,r.thigh=vi(o.thigh,r)||r.pelvis,r.shin=vi(o.shin,r)||r.thigh,r.boot=vi(o.boot,r)||r.shin,r.neck=vi(o.neck,r)||r.head,r.belt=vi(o.belt,r)||r.c2,r}const Z_={ironman:O_,cap:z_,thor:k_,hulk:B_,widow:G_,hawkeye:H_,witch:V_,strange:W_,panther:X_,spiderman:q_,marvel:Y_,vision:K_};function J_(n){const e=lf[n]||lf.ironman,t=$_(e),s={...D_(t,{bulk:e.bulk||1}),M:t,heroId:n,hero:kn[n],extras:{},ambientGlows:[],flightGlows:[]};return n!=="ironman"&&F_(s,t,{eyes:!e.masked||!!e.hasFace,eyeColor:e.eyeColor,lip:e.lip}),Z_[n]?.(s),e.flight&&(s.flightGlows=N_(s,e.glow||kn[n]?.glow||"#9fe9ff",!0,!0,e.flightScale||1)),s.group=s.root,s.flight=!!e.flight,s.scale=e.scale||1,s.animTime=0,s.spinY=0,s.group.scale.setScalar(s.scale),s.group.traverse(r=>{r.isMesh&&(r.castShadow=!0,r.receiveShadow=!1)}),s}function la(n,e,t={}){if(!n)return;const i=n.animTime+=e,s=ke(t.move??0,0,1),r=!!t.air,o=!!t.flying,a=ke(t.attack??0,0,1),l=ke(t.cast??0,0,1),c=ke(t.spin??0,0,1),u=ke(t.hit??0,0,1),h=t.hover?1:0,f=1-Math.exp(-14*e);let g=Math.sin(i*2.1)*.018+Math.sin(i*3.4+1)*.006,x=0,_=0,p=0,m=0,M=0,y=0,b=-.09,E=.09,w=0,v=0,S=0,P=0,C=0;const I=i*(7.5+s*4.5);if(o){const G=.42+s*.45;g=Math.sin(i*2.6)*.06,S=G*.45,x=.18+Math.sin(i*2.2)*.06,_=.28-Math.sin(i*2.2)*.06,p=.32,m=.2,M=.55,y=.55,b=-.42,E=.42,w=.35,v=.35,s>.2&&(M=.95,y=.95)}else if(r)g=0,x=-.32,_=.28,p=.6,m=.35,b=-.55,E=.55,M=-.2,y=-.25,S=.08;else if(s>.05){const G=Math.sin(I),ue=.72*s;x=-G*ue,_=G*ue,p=Math.max(0,Math.sin(I+1.1))*.85*s+.06,m=Math.max(0,Math.sin(I+1.1+Math.PI))*.85*s+.06,M=G*.68*s,y=-G*.68*s,w=-.35*s,v=-.35*s,S=.14*s,P=G*.08*s,g=Math.abs(Math.sin(I))*.055*s+.01}else b=-.11-Math.sin(i*2.1)*.02,E=.11+Math.sin(i*2.1)*.02,M=Math.sin(i*2.1)*.03,y=-Math.sin(i*2.1)*.03;if(h&&!o&&(g+=Math.sin(i*3.2)*.04+.02,b=-.3,E=.3),a>.001){const G=sf(a);y=st(y,-1.65,G),E=st(E,.18,G),v=st(v,-.15,G),P+=-.34*G,M=st(M,.35,G*.6),S+=.06*G}if(l>.001){const G=sf(l);y=st(y,-1.5,G),v=st(v,-.25,G),E=st(E,.28,G),M=st(M,-.95,G*.8),b=st(b,-.4,G),w=st(w,-.4,G*.8),S-=.1*G}c>.001?(n.spinY+=e*17,b=st(b,-1.35,c),E=st(E,1.35,c),M=st(M,0,c),y=st(y,0,c)):n.spinY!==0&&(n.spinY=0),u>.001&&(S-=.22*u,C=-.2*u,g-=.02*u);const{armL:F,armR:N,elbowL:H,elbowR:X,legL:te,legR:z,kneeL:ie,kneeR:J,body:se,torsoPivot:_e,headPivot:Ae}=n;if(se&&(se.position.y=g,se.rotation.y=st(se.rotation.y,n.spinY,c>.001?1:f),se.rotation.x=st(se.rotation.x,-S,f)),_e&&(_e.rotation.y=st(_e.rotation.y,P,f),_e.rotation.x=st(_e.rotation.x,S*.5,f)),Ae&&(Ae.rotation.x=st(Ae.rotation.x,C,f)),te.rotation.x=st(te.rotation.x,x,f),z.rotation.x=st(z.rotation.x,_,f),ie.rotation.x=st(ie.rotation.x,p,f),J.rotation.x=st(J.rotation.x,m,f),F.rotation.x=st(F.rotation.x,M,f),N.rotation.x=st(N.rotation.x,y,f),F.rotation.z=st(F.rotation.z,b,f),N.rotation.z=st(N.rotation.z,E,f),H.rotation.x=st(H.rotation.x,w,f),X.rotation.x=st(X.rotation.x,v,f),n.flightGlows){const G=o||(t.thrust??0)>.05,ue=.82+Math.sin(i*31)*.13+Math.sin(i*19)*.06;for(const Te of n.flightGlows)if(Te.visible=G,G){const ze=Te.userData.baseScale||(Te.userData.baseScale=Te.scale.x||1);Te.scale.setScalar(ze*ue*(o?1.15:.9))}}if(n.ambientGlows){const G=.9+Math.sin(i*3.4)*.1;for(const ue of n.ambientGlows){const Te=ue.userData.baseScale||(ue.userData.baseScale=ue.scale.x||1);ue.scale.setScalar(Te*G)}}const Je=o?.85:.24*s+.05;if(n.extras?.cape){const G=n.extras.cape;G.pivot.rotation.x=(G.base||.1)+Je+Math.sin(i*3.1)*.07+Math.sin(i*5.3)*.025}if(n.extras?.coats&&n.extras.coats.forEach((G,ue)=>{G.pivot.rotation.x=(G.baseX||0)+Math.sin(i*3.8+ue*1.3)*.055+Je*.7}),n.extras?.sash){const G=n.extras.sash;G.pivot.rotation.z=.1+Math.sin(i*3.2)*.06+Je*.3}if(n.extras?.hammerGlow){const G=n.extras.hammerGlow,ue=.42+.3*(.5+.5*Math.sin(i*5.2))+l*.35;G.material.opacity=Math.min(1,ue)}}const he=n=>document.getElementById(n),Q_=he("stage");let _n;try{_n=new Yv({antialias:!0,powerPreference:"high-performance"})}catch(n){const e=he("loader-sub");throw e&&(e.textContent="WEBGL IS NOT AVAILABLE — PLEASE ENABLE HARDWARE ACCELERATION"),n}_n.setPixelRatio(Math.min(window.devicePixelRatio||1,2));_n.setSize(window.innerWidth,window.innerHeight);_n.shadowMap.enabled=!0;_n.shadowMap.type=Er;_n.toneMapping=ec;_n.toneMappingExposure=1.04;_n.outputColorSpace=Yt;Q_.appendChild(_n.domElement);const zt=new Kd,kt=new $n(60,window.innerWidth/window.innerHeight,.1,1500),Bn=L_(zt),$=new n_(zt,kt),Sn=new i_,Z={yaw:Math.PI,pitch:.3,dist:10,target:new R(0,1.6,4),shake:0,fov:60,fovTarget:60},K={mode:"menu",time:0,incident:null,incidentKilled:0,nextIncidentT:0,rosterSource:"menu",menuAngle:.55,menuT:0,loadDone:!1},Tn=Object.create(null),qt={x:0,y:0,id:null},rn={jumpHeld:!1,attackHeld:!1},d={heroId:"ironman",hero:kn.ironman,model:null,pos:new R(0,lt,10),vel:new R,vy:0,facing:0,facingTarget:0,onGround:!0,flying:!1,flight:!1,hp:kn.ironman.hp,maxHp:kn.ironman.hp,level:1,xp:0,xpNeed:_c(1),score:0,caches:0,ult:35,cooldowns:[0,0,0],attackCd:0,dodgeCd:0,attackAnim:0,castAnim:0,hurt:0,invuln:0,combo:0,comboT:0,spin:null,leap:null,dash:null,dead:0,timers:[],moveBlend:0,jumpBuf:0},Et=[],Ki=[],cf=Object.create(null);function Le(n,e=.06){const t=performance.now();t-(cf[n]||0)<e*1e3||(cf[n]=t,Sn.play(n))}function as(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function rr(n){return n.set(-Math.sin(Z.yaw),0,-Math.cos(Z.yaw))}function j_(n){return n.set(Math.cos(Z.yaw),0,-Math.sin(Z.yaw))}const Sc=Bn.colliders;function ls(n,e,t,i=0){for(const s of Sc)if(!(e>=s.h)&&Math.abs(n-s.x)<s.hw+i&&Math.abs(t-s.z)<s.hd+i)return s;return null}function Di(n,e,t,i=.55){for(let s=0;s<2;s++)for(const r of Sc){if(r.h<=t+i)continue;const o=n.x-r.x,a=n.z-r.z,l=r.hw+e-Math.abs(o),c=r.hd+e-Math.abs(a);l>0&&c>0&&(l<c?n.x+=(o>=0?1:-1)*l:n.z+=(a>=0?1:-1)*c)}n.x=ke(n.x,-qe,qe),n.z=ke(n.z,-qe,qe)}function Gl(n,e,t,i=.5){let s=lt;for(const r of Sc)r.h>t+i||Math.abs(n-r.x)<r.hw-.06&&Math.abs(e-r.z)<r.hd-.06&&r.h>s&&(s=r.h);return s}const Ti=he("toasts");function ca(){if(!Ti)return;const n=he("hud"),e=he("hud-top"),t=he("combo"),i=he("threat-indicator");if(!n||!e||n.classList.contains("hidden")||K.mode==="menu"){Ti.style.top="";return}const s=e.getBoundingClientRect().bottom;if(s<=0)return;const r=window.matchMedia("(max-width: 640px)").matches;r?(i&&(i.style.top=`${Math.round(s+6)}px`),t&&(t.style.top=`${Math.round(s+18)}px`)):(i&&(i.style.top=""),t&&(t.style.top=""));let o=s+(r?28:10);if(r&&t&&t.classList.contains("show")){const a=t.getBoundingClientRect();a.height>0&&(o=Math.max(o,a.bottom+12))}Ti.style.top=`${Math.round(o)}px`}function Gn(n,e="",t=3200){if(!Ti)return;for(ca();Ti.children.length>=4;)Ti.firstElementChild.remove();const i=document.createElement("div");i.className=`toast ${e}`,i.innerHTML=n,Ti.appendChild(i),setTimeout(()=>{i.classList.add("out"),setTimeout(()=>i.remove(),360)},t)}function e1(){Ti&&(Ti.innerHTML="")}const W={hud:he("hud"),menu:he("menu"),roster:he("roster"),pause:he("pause"),loader:he("loader"),rosterGrid:he("roster-grid"),heroDetail:he("hero-detail"),deployBtn:he("btn-deploy"),menuPreview:he("menu-roster-preview"),howPanel:he("how-panel"),hudCrest:he("hud-crest"),hudHeroName:he("hud-hero-name"),hudHeroRole:he("hud-hero-role"),hpFill:he("hp-fill"),hpText:he("hp-text"),lvlText:he("lvl-text"),xpFill:he("xp-fill"),locName:he("loc-name"),objTitle:he("obj-title"),objDesc:he("obj-desc"),objCount:he("obj-count"),objFill:he("obj-fill"),objDist:he("obj-dist"),objKicker:he("obj-kicker"),cacheCount:he("cache-count"),scoreText:he("score-text"),combo:he("combo"),comboNum:he("combo-num"),threat:he("threat-indicator"),flightReadout:he("flight-readout"),flightBtn:he("btn-fly"),cdNums:[he("btn-p1").querySelector(".cd-num"),he("btn-p2").querySelector(".cd-num"),he("btn-p3").querySelector(".cd-num")],abBtns:[he("btn-p1"),he("btn-p2"),he("btn-p3")],minimap:he("minimap")},t1=W.minimap?W.minimap.getContext("2d"):null;Object.assign(W,{detailCrest:he("detail-crest"),detailAlias:he("detail-alias"),detailName:he("detail-name"),detailRole:he("detail-role"),detailDesc:he("detail-desc"),detailStats:he("detail-stats"),detailPowers:he("detail-powers"),pauseCrest:he("pause-crest"),pauseHeroName:he("pause-hero-name"),pauseHeroRole:he("pause-hero-role"),loaderEl:he("loader"),loaderFill:he("loader-fill"),loaderSub:he("loader-sub"),btnSoundMenu:he("btn-sound-menu"),btnPauseSound:he("btn-pause-sound"),btnUlt:he("btn-ult"),ultPct:he("ult-pct"),attackLabel:he("attack-label"),jumpLabel:he("jump-label"),dashLabel:he("dash-label"),joystick:he("joystick"),joyKnob:he("joy-knob"),btnAttack:he("btn-attack"),btnJump:he("btn-jump"),btnDash:he("btn-dash"),btnSwitch:he("btn-switch"),btnPause:he("btn-pause"),threatSpans:Array.from(document.querySelectorAll("#threat-indicator span"))});K.selectedHero=d.heroId;K.incidentCursor=0;K.nextSpawnDelay=5.5;K.locTimer=0;K.lastLoc="";K.allCaches=!1;K.rosterOpen=!1;K.rosterSource=null;K.hudCache=Object.create(null);Z.pos=new R(0,5,0);const Gs={orb:new an(.5,12,9),arrow:new Fe(.13,.13,1.3),disc:new tn(.5,.5,.14,16).rotateX(Math.PI/2),octa:new Rn(.58,0),web:new dc(.55,0),ring:new Jn(.82,1,48).rotateX(-Math.PI/2),barPlane:new jt(1,1),markerBeam:new tn(.5,.9,26,16,1,!0)},on=new R,bi=new R,ri=new R,Qo=new Ji;function gt(n,e){n&&n.textContent!==e&&(n.textContent=e)}function Hl(n,e){if(!n)return;const t=`${ke(e,0,100).toFixed(1)}%`;n.style.width!==t&&(n.style.width=t)}function Mi(n,e){d.timers.push({t:Math.max(0,n),fn:e})}function n1(n){for(let e=d.timers.length-1;e>=0;e--){const t=d.timers[e];if(t.t-=n,t.t<=0){d.timers.splice(e,1);try{t.fn()}catch(i){console.error(i)}}}}function yc(){return 1+(d.level-1)*.09}function jn(){return d.model?.scale||1}function Ot(){return K.mode==="playing"&&!K.rosterOpen}function Ni(){for(const n of Object.keys(Tn))Tn[n]=!1;qt.x=0,qt.y=0,qt.id=null,rn.jumpHeld=!1,rn.attackHeld=!1,rn.dashHeld=!1,W.joyKnob&&(W.joyKnob.style.transform=""),zs=null,$i=null,document.querySelectorAll(".abtn.pressed").forEach(n=>n.classList.remove("pressed"))}function Rh(n){let e=(Tn.KeyD||Tn.ArrowRight?1:0)-(Tn.KeyA||Tn.ArrowLeft?1:0)+qt.x,t=(Tn.KeyW||Tn.ArrowUp?1:0)-(Tn.KeyS||Tn.ArrowDown?1:0)+qt.y;const i=Math.hypot(e,t);i>1&&(e/=i,t/=i);const s=rr(on),r=j_(bi);return n.x=s.x*t+r.x*e,n.z=s.z*t+r.z*e,n.mag=Math.min(1,Math.hypot(n.x,n.z)),n}function Ch(n,e,t){on.copy(n),on.addScaledVector(e,.55);for(let s=.55;s<=t;s+=.45){if(on.copy(n).addScaledVector(e,s),on.y<=.12||Math.abs(on.x)>qe||Math.abs(on.z)>qe)return s;if(ls(on.x,on.y,on.z,.06))return Math.max(.6,s-.45*.5)}return t}function Vl(n,e,t,i=.65){let s=n.x,r=n.z;for(let o=.8;o<=t;o+=.55){const a=n.x+e.x*o,l=n.z+e.z*o;if(Math.abs(a)>qe||Math.abs(l)>qe||ls(a,lt+1,l,i))break;s=a,r=l}return{x:s,z:r}}function or(n=32){const e=rr(on),t=d.pos.x,i=d.pos.y+1.25*jn(),s=d.pos.z;let r=null,o=1e9;for(const a of Et){if(a.dead||a.spawnT>0)continue;const l=a.pos.x-t,c=a.pos.z-s,u=Math.hypot(l,c);if(u>n||Math.abs(a.pos.y+a.height*.5-i)>13+n*.35)continue;const f=u>.01?(l*e.x+c*e.z)/u:1;let g=u*(1.65-f);f<.15&&u>7&&(g+=22),g<o&&(o=g,r=a)}return r}function Wr(n=40){const e=new R(d.pos.x,d.pos.y+1.25*jn(),d.pos.z),t=or(n),i=new R;if(t){const s=t.pos.x,r=t.pos.y+t.height*.55,o=t.pos.z;i.set(s-e.x,r-e.y,o-e.z).normalize(),d.facingTarget=Math.atan2(i.x,i.z)}else rr(i).normalize(),i.lengthSq()<.01&&i.set(Math.sin(d.facing),0,Math.cos(d.facing));return{origin:e,dir:i,target:t}}function ar(n=30){const e=or(n);let t,i;if(e){t=e.pos.x-d.pos.x,i=e.pos.z-d.pos.z;const o=Math.hypot(t,i);if(o>.3)return t/=o,i/=o,d.facingTarget=Math.atan2(t,i),new R(t,0,i)}const s=rr(on);t=s.x,i=s.z;const r=Math.hypot(t,i);return r<.05?(t=Math.sin(d.facing),i=Math.cos(d.facing)):(t/=r,i/=r),new R(t,0,i)}function js(n){if(!n||d.dead>0)return;const e=d.hp;d.hp=Math.min(d.maxHp,d.hp+n);const t=Math.round(d.hp-e);t>0&&$.pop(new R(d.pos.x,d.pos.y+1.9*jn(),d.pos.z),`+${t}`,"heal")}function Gr(n){d.xp+=n,$.pop(new R(d.pos.x,d.pos.y+2.3*jn(),d.pos.z),`+${n} XP`,"xp");let e=!1;for(;d.xp>=d.xpNeed;)d.xp-=d.xpNeed,d.level++,d.xpNeed=_c(d.level),e=!0;if(e){const t=d.maxHp;d.maxHp=d.hero.hp+(d.level-1)*12,d.hp=Math.min(d.maxHp,d.hp+(d.maxHp-t)+20),Le("levelup"),$.pillar(d.pos,"#ffd66b",10,1.4,.7),$.ring(d.pos,{color:"#ffd66b",from:.6,to:6,dur:.7}),$.flash("#ffd66b",.16,260),Gn(`<b>LEVEL ${d.level}</b><small>ALL DAMAGE INCREASED · SUIT INTEGRITY BOOSTED</small>`,"good",3200)}}function i1(n){document.documentElement.style.setProperty("--hero-color",n.ui),W.hudCrest&&(W.hudCrest.innerHTML=`<svg><use href="#i-${n.icon}"/></svg>`),gt(W.hudHeroName,n.name.toUpperCase()),gt(W.hudHeroRole,n.role),n.abilities.slice(0,3).forEach((t,i)=>{const s=W.abBtns[i];s&&(gt(s.querySelector(".ab-short"),t.short),s.querySelector(".ab-ico use")?.setAttribute("href",`#i-${t.icon.replace(/^i-/,"")}`),s.querySelector(".ab-ico")?.style.setProperty("color",n.ui))});const e=n.abilities[3];e&&W.btnUlt&&(gt(W.btnUlt.querySelector(".ab-short"),e.short),W.btnUlt.querySelector(".ab-ico use")?.setAttribute("href",`#i-${e.icon.replace(/^i-/,"")}`)),gt(W.attackLabel,n.basic.label),W.flightBtn&&W.flightBtn.classList.toggle("hidden",!n.flight),W.pauseCrest&&(W.pauseCrest.innerHTML=`<svg><use href="#i-${n.icon}"/></svg>`),gt(W.pauseHeroName,n.name.toUpperCase()),gt(W.pauseHeroRole,n.role)}function Ui(n,e={}){const t=kn[n];if(!t)return null;const i=d.heroId,s=d.maxHp||t.hp,r=ke(d.hp/s,0,1);d.model&&d.model.group.parent===zt&&zt.remove(d.model.group),d.heroId=n,d.hero=t,d.maxHp=t.hp+(d.level-1)*12,K.mode==="menu"||e.preview?d.hp=d.maxHp:d.hp=ke(Math.round(r*d.maxHp),1,d.maxHp);const o=I_(n);return d.model=o,zt.add(o.group),o.group.position.copy(d.pos),o.group.rotation.set(0,d.facing,0),o.group.scale.setScalar(o.scale),o.group.visible=!0,d.flying=!1,d.vy=0,d.cooldowns=[0,0,0],d.attackCd=0,d.spin=null,d.leap=null,d.dash=null,d.timers.length=0,Z.fovTarget=60,K.mode==="playing"&&!e.preview&&(d.invuln=Math.max(d.invuln,1.2)),i1(t),!e.silent&&K.mode==="playing"&&i!==n&&(Le("switch"),$.ring(d.pos,{color:t.ui,from:.5,to:3.8,dur:.55}),$.pillar(d.pos,t.ui,6.5,.9,.5),$.burst(new R(d.pos.x,d.pos.y+1.3*(o.scale||1),d.pos.z),t.ui,18,{speed:7,size:.24,life:.5}),Gn(`<b>${t.name.toUpperCase()}</b><small>${t.role} · ${t.abilities[3].name.toUpperCase()} READY</small>`,"hero",2400)),ua(),K.rosterOpen&&lr(),t}function s1(n=1){const e=Qn.indexOf(d.heroId),t=Qn[(e+n+Qn.length)%Qn.length];K.mode==="menu"?(K.selectedHero=t,Ui(t,{silent:!0,preview:!0}),Le("select"),K.rosterOpen&&lr()):K.mode==="playing"&&Ui(t,{silent:!1})}function er(n){return`<svg><use href="#i-${n}"/></svg>`}function r1(){W.rosterGrid&&(W.rosterGrid.innerHTML="",Qn.forEach((n,e)=>{const t=kn[n],i=document.createElement("button");i.type="button",i.className="roster-card",i.dataset.hero=n,i.style.setProperty("--c",t.ui),i.innerHTML=`<span class="rc-num">${String(e+1).padStart(2,"0")}</span>${er(t.icon)}<span class="rc-name">${t.name.toUpperCase()}</span><span class="rc-role">${t.role}</span>`,i.addEventListener("click",()=>{Sn.init(),Le("select"),Wl(n)}),W.rosterGrid.appendChild(i)})),W.menuPreview&&(W.menuPreview.innerHTML="",Qn.forEach(n=>{const e=kn[n],t=document.createElement("button");t.type="button",t.className="hero-card",t.dataset.hero=n,t.dataset.name=e.name.toUpperCase(),t.style.setProperty("--c",e.ui),t.setAttribute("aria-label",e.name),t.innerHTML=er(e.icon),t.addEventListener("click",()=>{Sn.init(),Le("select"),K.mode==="menu"&&!K.rosterOpen&&Wl(n)}),W.menuPreview.appendChild(t)}))}function ua(){W.menuPreview&&W.menuPreview.querySelectorAll(".hero-card").forEach(n=>{n.classList.toggle("active",n.dataset.hero===(K.selectedHero||d.heroId))})}function o1(n){const e=kn[n];if(!e)return;if(W.heroDetail?.style.setProperty("--hero-color",e.ui),W.detailCrest&&(W.detailCrest.innerHTML=er(e.icon)),gt(W.detailAlias,e.alias.toUpperCase()),gt(W.detailName,e.name.toUpperCase()),gt(W.detailRole,e.role),gt(W.detailDesc,e.desc),W.detailStats){const i=[["POWER",e.stats.power],["SPEED",e.stats.speed],["MOBILITY",e.stats.mobility]];W.detailStats.innerHTML=i.map(([s,r])=>`<div class="stat-row"><span>${s}</span><div class="stat-bar"><i style="width:${r*10}%"></i></div><em>${r}</em></div>`).join("")}W.detailPowers&&(W.detailPowers.innerHTML=e.abilities.map(i=>`
      <div class="power-row">
        <span class="p-ico">${er(i.icon.replace(/^i-/,""))}</span>
        <div class="p-info"><b>${i.name}</b><small>${i.desc}</small></div>
        <span class="p-meta ${i.ult?"ult":""}">${i.ult?"ULTIMATE":`CD ${i.cd}s`}</span>
      </div>`).join(""));const t=W.deployBtn?.querySelector("span");t&&(t.textContent=K.rosterSource==="menu"?"DEPLOY HERO":"SWITCH HERO")}function lr(){const n=K.selectedHero||d.heroId;W.rosterGrid&&W.rosterGrid.querySelectorAll(".roster-card").forEach(e=>{e.classList.toggle("active",e.dataset.hero===n)}),o1(n)}function Wl(n){kn[n]&&(K.selectedHero=n,K.mode==="menu"&&!K.rosterOpen?Ui(n,{silent:!0,preview:!0}):K.mode==="menu"&&K.rosterSource==="menu"&&Ui(n,{silent:!0,preview:!0}),lr(),ua())}function Os(n){K.rosterOpen||K.mode!=="menu"&&K.mode!=="paused"&&K.mode!=="playing"||(K.rosterSource=n,K.rosterOpen=!0,K.selectedHero=d.heroId,n==="hud"&&(K.mode="paused"),Ni(),W.pause&&W.pause.classList.add("hidden"),W.roster&&W.roster.classList.remove("hidden"),lr(),Le("ui"))}function Xl(){if(!K.rosterOpen)return;const n=K.rosterSource;W.roster&&W.roster.classList.add("hidden"),K.rosterOpen=!1,K.rosterSource=null,Ni(),n==="pause"?(K.mode="paused",W.pause&&W.pause.classList.remove("hidden")):n==="hud"?K.mode="playing":K.mode="menu",Le("ui")}function ql(){if(!K.rosterOpen)return;const n=K.selectedHero||d.heroId,e=K.rosterSource;if(W.roster&&W.roster.classList.add("hidden"),K.rosterOpen=!1,K.rosterSource=null,Ni(),e==="menu"){n!==d.heroId&&Ui(n,{silent:!0,preview:!0}),jo();return}W.pause&&W.pause.classList.add("hidden"),K.mode="playing",n!==d.heroId?Ui(n,{silent:!1}):(d.invuln=Math.max(d.invuln,1),Le("select"),$.ring(d.pos,{color:d.hero.ui,from:.5,to:3.2,dur:.45}),Gn(`<b>${d.hero.name.toUpperCase()}</b><small>SUIT LOCKED IN · BACK IN THE FIGHT</small>`,"hero",1900)),Ni()}function ko(){if(K.mode!=="playing"||K.rosterOpen)return;K.mode="paused",Ni();const n=d.hero;W.pauseCrest&&(W.pauseCrest.innerHTML=er(n.icon)),gt(W.pauseHeroName,n.name.toUpperCase()),gt(W.pauseHeroRole,n.role),W.pause&&W.pause.classList.remove("hidden"),Le("ui")}function Yl(){K.mode!=="paused"||K.rosterOpen||(W.pause&&W.pause.classList.add("hidden"),K.mode="playing",Ni(),Le("ui"))}function Ph(){W.pause&&W.pause.classList.add("hidden"),W.roster&&W.roster.classList.add("hidden"),W.howPanel?.classList.add("hidden"),K.rosterOpen=!1,K.rosterSource=null,wc(),Ih()}function bc(){const n=Sn.muted;if(W.btnSoundMenu&&(W.btnSoundMenu.innerHTML=er(n?"mute":"sound")),W.btnPauseSound){const e=W.btnPauseSound.querySelector("use");e&&e.setAttribute("href",n?"#i-mute":"#i-sound"),gt(W.btnPauseSound.querySelector("span"),n?"SOUND: OFF":"SOUND: ON")}}function uf(){Sn.init(),Sn.setMuted(!Sn.muted);try{localStorage.setItem("avengers_world_muted",Sn.muted?"1":"0")}catch{}bc(),Sn.muted||Le("ui")}function Lh(){for(const n of Et)n.root?.parent===zt&&zt.remove(n.root),n.bar?.parent===zt&&zt.remove(n.bar),n.glow?.material?.dispose();Et.length=0}function a1(){for(const n of Ki)n.group?.parent===zt&&zt.remove(n.group),n.group?.traverse(e=>{e.material&&e.material!==void 0&&e!==n.mesh&&e.material.dispose?.()}),n.mat?.dispose?.();Ki.length=0}function wc(){Lh(),a1(),zn&&(zn.visible=!1),K.incident=null,K.incidentKilled=0,K.incidentCursor=0,K.nextIncidentT=1.8,K.nextSpawnDelay=5.5,K.allCaches=!1,K.comboShown=!1;for(const n of Bn.caches)n.collected=!1,n.group.visible=!0;d.level=1,d.xp=0,d.xpNeed=_c(1),d.score=0,d.caches=0,d.ult=35,d.cooldowns=[0,0,0],d.attackCd=0,d.dodgeCd=0,d.attackAnim=0,d.castAnim=0,d.hurt=0,d.invuln=1.6,d.combo=0,d.comboT=0,d.spin=null,d.leap=null,d.dash=null,d.dead=0,d.timers.length=0,d.pos.set(0,lt,10),d.vel.set(0,0,0),d.vy=0,d.facing=0,d.facingTarget=0,d.onGround=!0,d.flying=!1,d.maxHp=kn[K.selectedHero||d.heroId].hp,d.hp=d.maxHp,Z.yaw=Math.PI,Z.pitch=.3,Z.dist=10,Z.shake=0,Z.fov=60,Z.fovTarget=60,Z.target.set(d.pos.x,d.pos.y+1.6,d.pos.z),$.clear(),d.model&&(d.model.group.position.copy(d.pos),d.model.group.rotation.set(0,0,0)),W.combo&&W.combo.classList.remove("show","pop"),W.threat&&W.threat.classList.remove("show"),bc()}function Ih(){K.mode="menu",K.rosterOpen=!1,K.rosterSource=null,K.menuT=0,Ni(),e1(),W.hud?.classList.add("hidden"),W.pause?.classList.add("hidden"),W.roster?.classList.add("hidden"),W.howPanel?.classList.add("hidden"),W.menu?.classList.remove("hidden"),d.pos.set(0,lt,10),d.facing=0,d.facingTarget=0,d.onGround=!0,d.flying=!1,d.vy=0,Ui(K.selectedHero||d.heroId,{silent:!0,preview:!0}),lr(),ua(),Gh(.016,!0)}function jo(){Sn.init(),Sn.startAmbient(),wc();const n=K.selectedHero||d.heroId;W.roster&&W.roster.classList.add("hidden"),K.rosterOpen=!1,K.rosterSource=null,K.mode="playing",W.menu?.classList.add("hidden"),W.pause?.classList.add("hidden"),W.howPanel?.classList.add("hidden"),W.hud?.classList.remove("hidden"),Ui(n,{silent:!0,preview:!0}),d.hp=d.maxHp,d.invuln=1.8,Z.yaw=Math.PI,Z.pitch=.3,Z.dist=10,Z.shake=0,Z.fovTarget=60,Z.target.set(d.pos.x,d.pos.y+1.6,d.pos.z),Z.pos.copy(kt.position),Ni(),Le("deploy"),$.ring(d.pos,{color:d.hero.ui,from:.6,to:4.5,dur:.65}),$.pillar(d.pos,d.hero.ui,8,1.1,.55),Gn(`<b>${d.hero.name.toUpperCase()} DEPLOYED</b><small>DEFEND NEW YORK · RECOVER 32 TECH CACHES</small>`,"hero",3200),vs()}let $i=null,Kl=0,$l=0,Ec=0,Dh=0,zs=null;function si(){Sn.init(),Sn.startAmbient()}function l1(n){if(Ot()&&(si(),$i===null&&!(n.pointerType==="mouse"&&n.button!==0&&n.button!==2))){$i=n.pointerId,Kl=n.clientX,$l=n.clientY,Ec=0,Dh=performance.now();try{_n.domElement.setPointerCapture(n.pointerId)}catch{}}}function c1(n){if(n.pointerId!==$i||!Ot())return;const e=n.clientX-Kl,t=n.clientY-$l;Kl=n.clientX,$l=n.clientY,Ec+=Math.abs(e)+Math.abs(t);const i=n.pointerType==="touch"?.0058:.0042;Z.yaw-=e*i,Z.pitch=ke(Z.pitch+t*i*.85,-.12,1.12)}function u1(n){if(n.pointerId===$i){$i=null;try{_n.domElement.releasePointerCapture(n.pointerId)}catch{}Ot()&&Ec<10&&performance.now()-Dh<360&&Hr()}}function Gi(n,e,t,{hold:i=!1}={}){if(!n)return;n.addEventListener("pointerdown",r=>{if(r.preventDefault(),r.stopPropagation(),!!Ot()){si(),n.classList.add("pressed");try{n.setPointerCapture(r.pointerId)}catch{}e?.(r)}});const s=r=>{n.classList.remove("pressed"),t?.(r);try{r?.pointerId!==void 0&&n.releasePointerCapture(r.pointerId)}catch{}};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",s),n.addEventListener("lostpointercapture",()=>{n.classList.remove("pressed"),i&&t?.()}),n.addEventListener("contextmenu",r=>r.preventDefault())}function f1(){const n=_n.domElement;n.addEventListener("pointerdown",l1),n.addEventListener("pointermove",c1),n.addEventListener("pointerup",u1),n.addEventListener("pointercancel",t=>{if(t.pointerId===$i){$i=null;try{n.releasePointerCapture(t.pointerId)}catch{}}}),n.addEventListener("contextmenu",t=>t.preventDefault()),n.addEventListener("wheel",t=>{Ot()&&(t.preventDefault(),Z.dist=ke(Z.dist+t.deltaY*.006,5.6,15.5))},{passive:!1}),window.addEventListener("keydown",t=>{const i=t.code;if(["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i)&&t.preventDefault(),si(),t.repeat){i==="Space"&&Ot()&&d.flying&&(rn.jumpHeld=!0);return}if(K.rosterOpen){if(i==="Escape")Xl();else if(i==="Enter")ql();else if(i==="Tab"){t.preventDefault();const s=Qn.indexOf(K.selectedHero||d.heroId),r=Qn[(s+(t.shiftKey?-1:1)+Qn.length)%Qn.length];Le("select"),Wl(r)}return}if(K.mode==="menu"){i==="Enter"?jo():i==="Tab"?s1(t.shiftKey?-1:1):i==="Escape"&&W.howPanel?.classList.add("hidden");return}if(K.mode==="paused"){i==="Escape"||i==="Enter"?Yl():i==="Tab"&&Os("pause");return}if(K.mode==="playing")switch(Tn[i]=!0,i){case"Tab":t.preventDefault(),Os("hud");break;case"Escape":ko();break;case"Space":rn.jumpHeld=!0,d.flying||Jl();break;case"ShiftLeft":case"ShiftRight":rn.dashHeld=!0,d.flying||Ql();break;case"KeyJ":Hr();break;case"KeyQ":_i(0);break;case"KeyE":_i(1);break;case"KeyR":_i(2);break;case"KeyF":_i(3);break;case"KeyX":Zl();break}}),window.addEventListener("keyup",t=>{Tn[t.code]=!1,t.code==="Space"&&(rn.jumpHeld=!1),(t.code==="ShiftLeft"||t.code==="ShiftRight")&&(rn.dashHeld=!1)}),window.addEventListener("blur",()=>Ni()),document.addEventListener("visibilitychange",()=>{document.hidden&&K.mode==="playing"&&!K.rosterOpen&&ko()});const e=W.joystick;if(e){const t=s=>{const r=e.getBoundingClientRect(),o=r.left+r.width/2,a=r.top+r.height/2;let l=s.clientX-o,c=s.clientY-a;const u=r.width*.33,h=Math.hypot(l,c);h>u&&(l=l/h*u,c=c/h*u),W.joyKnob&&(W.joyKnob.style.transform=`translate(${l}px, ${c}px)`),qt.x=l/u,qt.y=-c/u};e.addEventListener("pointerdown",s=>{if(s.preventDefault(),s.stopPropagation(),!Ot()||(si(),zs!==null))return;zs=s.pointerId,qt.id=s.pointerId;try{e.setPointerCapture(s.pointerId)}catch{}const r=e.getBoundingClientRect();if(s.clientX<r.left+18||s.clientX>r.right-18||s.clientY<r.top+18||s.clientY>r.bottom-18){qt.x=ke((s.clientX-(r.left+r.width/2))/(r.width*.33),-1,1),qt.y=-ke((s.clientY-(r.top+r.height/2))/(r.width*.33),-1,1);const o=Math.hypot(qt.x,qt.y);o>1&&(qt.x/=o,qt.y/=o),W.joyKnob&&(W.joyKnob.style.transform=`translate(${qt.x*r.width*.33}px, ${-qt.y*r.width*.33}px)`)}else t(s)}),e.addEventListener("pointermove",s=>{s.pointerId===zs&&(s.preventDefault(),t(s))});const i=s=>{s.pointerId===zs&&(zs=null,qt.id=null,qt.x=0,qt.y=0,W.joyKnob&&(W.joyKnob.style.transform=""))};e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("lostpointercapture",i)}Gi(W.btnAttack,()=>{rn.attackHeld=!0,Hr()},()=>{rn.attackHeld=!1},{hold:!0}),Gi(W.btnJump,()=>{rn.jumpHeld=!0,d.flying||Jl()},()=>{rn.jumpHeld=!1}),Gi(W.btnDash,()=>{rn.dashHeld=!0,d.flying||Ql()},()=>{rn.dashHeld=!1},{hold:!0}),Gi(W.flightBtn,()=>Zl()),Gi(he("btn-p1"),()=>_i(0)),Gi(he("btn-p2"),()=>_i(1)),Gi(he("btn-p3"),()=>_i(2)),Gi(W.btnUlt,()=>_i(3)),he("btn-play")?.addEventListener("click",()=>{si(),Le("select"),K.rosterOpen||jo()}),he("btn-roster-menu")?.addEventListener("click",()=>{si(),Os("menu")}),he("btn-how")?.addEventListener("click",()=>{si(),Le("ui"),W.howPanel?.classList.toggle("hidden")}),he("btn-how-close")?.addEventListener("click",()=>{Le("ui"),W.howPanel?.classList.add("hidden")}),W.btnSoundMenu?.addEventListener("click",()=>{si(),uf()}),he("roster-close")?.addEventListener("click",Xl),W.deployBtn?.addEventListener("click",()=>{si(),Le("deploy"),ql()}),he("btn-resume")?.addEventListener("click",Yl),he("btn-pause-roster")?.addEventListener("click",()=>Os("pause")),he("btn-pause-sound")?.addEventListener("click",()=>{si(),uf()}),he("btn-pause-menu")?.addEventListener("click",Ph),W.btnSwitch?.addEventListener("click",()=>{K.mode==="playing"&&Os("hud")}),W.btnPause?.addEventListener("click",ko)}let zn=null,Hs=null,Nh=null;const Uh={x:0,z:0,mag:0},ff={hydra:{name:"HYDRA TROOPER",hp:64,speed:4.7,dmg:9,range:15,meleeRange:2.4,attackCd:1.65,xp:20,score:150,color:"#ff4b58",accent:"#ff3347",main:"#2c5138",dark:"#141d18",radius:.62,height:2.1,scale:1,ranged:!0,boltColor:"#ff6a45",boltSpeed:27},ultron:{name:"ULTRON SENTRY",hp:88,speed:4.1,dmg:12,range:17,meleeRange:2.5,attackCd:1.8,xp:26,score:220,color:"#ff3654",accent:"#ff2f4f",main:"#9aa7b8",dark:"#343d4c",radius:.66,height:2.25,scale:1.1,ranged:!0,boltColor:"#ff3d5a",boltSpeed:30},chitauri:{name:"CHITAURI RAIDER",hp:56,speed:6.2,dmg:11,range:2.3,meleeRange:2.3,attackCd:1.25,xp:22,score:180,color:"#a56bff",accent:"#b388ff",main:"#3d3552",dark:"#1b1726",radius:.6,height:2.05,scale:1,ranged:!1},merc:{name:"MERCMANDAR",hp:76,speed:4.9,dmg:11,range:2.4,meleeRange:2.4,attackCd:1.35,xp:24,score:200,color:"#ffb03a",accent:"#ffc14d",main:"#5b4636",dark:"#2a1f1a",radius:.62,height:2.05,scale:1.04,ranged:!1},drone:{name:"ATTACK DRONE",hp:42,speed:6.6,dmg:8,range:13,meleeRange:2,attackCd:1.9,xp:16,score:130,color:"#ff5a45",accent:"#ff7a5c",main:"#4c5668",dark:"#222936",radius:.58,height:1.7,scale:1,ranged:!0,hover:2,drone:!0,boltColor:"#ff7048",boltSpeed:28},enforcer:{name:"WAR ENFORCER",hp:270,speed:3.8,dmg:17,range:3,meleeRange:3,attackCd:1.5,xp:80,score:800,color:"#ff7a3a",accent:"#ff9a4d",main:"#3a3f4c",dark:"#161a22",radius:.95,height:3.25,scale:1.62,ranged:!1,elite:!0}},Qt={torso:new Fe(.72,.78,.44),chest:new Fe(.44,.26,.08),head:new Fe(.4,.38,.42),visor:new Fe(.3,.09,.06),limb:new Fe(.21,.72,.23),arm:new Fe(.19,.66,.21),boot:new Fe(.25,.2,.36),hand:new Fe(.2,.18,.22),shoulder:new Fe(.3,.2,.36),pelvis:new Fe(.62,.24,.38),pack:new Fe(.46,.44,.2),gun:new Fe(.13,.15,.72),fin:new Fe(.7,.08,.34),drone:new Rn(.52,0),droneCore:new Rn(.55,0)},hf={bg:new jt(1.06,.13),fill:new jt(.94,.075)},Za=new Map;function h1(n,e){if(Za.has(n))return Za.get(n);const t=new Ye({color:new Ue(e.main),metalness:.55,roughness:.45}),i=new Ye({color:new Ue(e.dark),metalness:.4,roughness:.65}),s=new Ye({color:new Ue(e.accent),emissive:new Ue(e.accent),emissiveIntensity:2.2,roughness:.3,metalness:.2}),r={main:t,dark:i,accent:s};return Za.set(n,r),r}function d1(n,e){const t=h1(n,e),i=new tt,s=new tt;i.add(s);const r={body:s},o=(a,l,c,u=0,h=0,f=0)=>{const g=new re(l,c);return g.position.set(u,h,f),g.castShadow=!0,a.add(g),g};if(e.drone){o(s,Qt.drone,t.main,0,1.5,0),o(s,Qt.droneCore,t.accent,0,1.5,0).scale.setScalar(.34);const a=o(s,Qt.fin,t.dark,.5,1.5,0);a.rotation.z=.35;const l=o(s,Qt.fin,t.dark,-.5,1.5,0);l.rotation.z=-.35,o(s,Qt.visor,t.accent,0,1.5,.42),r.droneBody=s}else{const a=c=>{const u=new tt;return u.position.set(c*.2,.86,0),s.add(u),o(u,Qt.limb,t.dark,0,-.3,0),o(u,Qt.boot,t.main,0,-.68,.05),u};r.legL=a(-1),r.legR=a(1),o(s,Qt.pelvis,t.dark,0,.98,0),o(s,Qt.torso,t.main,0,1.46,0),o(s,Qt.chest,t.accent,0,1.54,.23),o(s,Qt.pack,t.dark,0,1.5,-.3),o(s,Qt.head,t.dark,0,2.02,0),o(s,Qt.visor,t.accent,0,2.04,.215),o(s,Qt.shoulder,t.main,.5,1.78,0),o(s,Qt.shoulder,t.main,-.5,1.78,0);const l=c=>{const u=new tt;return u.position.set(c*.52,1.68,0),s.add(u),o(u,Qt.arm,t.main,0,-.3,0),o(u,Qt.hand,t.dark,0,-.64,.02),u};r.armL=l(-1),r.armR=l(1),e.ranged&&o(r.armR,Qt.gun,t.dark,0,-.62,.32)}return{root:i,parts:r}}function Tc(n,e,t,i={}){const s=ff[n]||ff.hydra,{root:r,parts:o}=d1(n,s),a=i.scale||s.scale||1;r.scale.setScalar(.01);const l=lt+(s.hover||0);r.position.set(e,l+2.2,t),zt.add(r);const c=new tt,u=new rt({color:329485,transparent:!0,opacity:.72,depthWrite:!1,toneMapped:!1}),h=new rt({color:new Ue(s.color),transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),f=new re(hf.bg,u),g=new re(hf.fill,h);c.add(f,g),c.visible=!1,zt.add(c);const x=Vt(s.color,1.25,.6);x.position.set(0,s.drone?1.5:1.55,s.drone?0:.36),r.add(x);const _=i.spawnT??.55+De(0,.45),p=(s.elite,1),m={kind:n,cfg:s,root:r,parts:o,bar:c,barFill:g,barBg:f,barMats:[u,h],glow:x,pos:r.position,baseY:l,scale:a,radius:(s.radius||.62)*(a/(s.scale||1)),height:(s.height||2)*a,hp:s.hp*p,maxHp:s.hp*p,speed:s.speed,dmg:s.dmg,ranged:!!s.ranged,attackRange:s.ranged?s.range:s.meleeRange,attackCd:De(.8,1.7),stun:0,slow:0,slowT:0,spawnT:_,spawnDur:_,walkT:De(0,6),facing:De(0,Ve),knock:new R,dead:!1,deathT:0,attackAnim:0,lunge:0,bob:De(0,6),strafeDir:Math.random()<.5?-1:1,strafeT:De(1.2,2.6),incident:i.incident||null,elite:!!s.elite,name:s.name};return Et.push(m),m}function p1(n){const e=Et[n];if(e){e.root.parent===zt&&zt.remove(e.root),e.bar.parent===zt&&zt.remove(e.bar);for(const t of e.barMats||[])t.dispose?.();e.glow?.material?.dispose?.(),Et.splice(n,1)}}function Xr(n,e,t=null){let i=null,s=e;for(const r of Et){if(r.dead||r.spawnT>0||t&&t.has&&t.has(r))continue;const o=r.pos.x-n.x,a=r.pos.y+r.height*.5-n.y,l=r.pos.z-n.z,c=Math.hypot(o,a*.6,l);c<s&&(s=c,i=r)}return i}function Fh(n,e,t=0,i=0,s=0){for(let o=0;o<26;o++){const a=De(0,Ve),l=i<=0?0:De(t,i);let c=ke(n+Math.cos(a)*l,-qe+3,qe-3),u=ke(e+Math.sin(a)*l,-qe+3,qe-3);if(!(s>0&&Math.hypot(c-d.pos.x,u-d.pos.z)<s)&&!ls(c,lt+1.2,u,.9))return{x:c,z:u}}const r=new R(n,0,e);return Di(r,1,lt,.5),{x:ke(r.x,-qe+2,qe-2),z:ke(r.z,-qe+2,qe-2)}}function qr(n){if(d.dead>0)return;const e=d.ult;if(d.ult=ke(d.ult+n,0,100),e<100&&d.ult>=100){Le("rescue",.3),$.ring(d.pos,{color:"#ffd66b",from:.6,to:3.6,dur:.5});const t=W.btnUlt;t&&(t.classList.remove("pop"),t.offsetWidth,t.classList.add("pop"))}}function m1(){d.combo++,d.comboT=3.4}function xs(n,e,t={}){if(!n||n.dead||n.spawnT>0)return 0;let i=e,s=!1;if(!t.noCrit&&!t.critLock&&Math.random()<.1&&(s=!0,i*=1.55),i=Math.max(1,Math.round(i)),n.hp-=i,n.hitFlash=1,n.attackAnim=Math.max(n.attackAnim,.35),t.stun&&(n.stun=Math.max(n.stun,t.stun)),t.slow&&(n.slow=Math.max(n.slow,t.slow),n.slowT=Math.max(n.slowT,2.6)),t.knock){let o,a;t.dir?(o=t.dir.x,a=t.dir.z):(o=n.pos.x-d.pos.x,a=n.pos.z-d.pos.z);const l=Math.hypot(o,a)||1,c=n.elite?t.knock*.35:t.knock;n.knock.x+=o/l*c,n.knock.z+=a/l*c}const r=new R(n.pos.x,n.pos.y+n.height*.62,n.pos.z);return $.pop(r,s?`${i}!`:`${i}`,s?"crit":"hit"),$.burst(r,t.color||"#ffe08a",s?9:5,{speed:4.6,size:.17,life:.3,grav:9}),s&&Le("hit",.05),qr(s?2.4:1.6),m1(),n.hp<=0&&Oh(n,t),i}function Qi(n,e,t,i={}){let s=0;const r=Et.slice();for(const o of r){if(o.dead||o.spawnT>0)continue;const a=Math.hypot(o.pos.x-n.x,o.pos.z-n.z);if(a>e+o.radius||Math.abs(o.pos.y-n.y)>e+5+o.height)continue;let l=i.dir;if(!l&&i.knock){const u=a||1;l=a>.05?{x:(o.pos.x-n.x)/u,z:(o.pos.z-n.z)/u}:{x:De(-1,1),z:De(-1,1)}}xs(o,t,{knock:i.knock,stun:i.stun,slow:i.slow,color:i.color,source:i.source,dir:l,noCrit:i.noCrit})>0&&s++}return s}function g1(n,e,t,i,s,r={}){let o=0;const a=Et.slice();for(const l of a){if(l.dead||l.spawnT>0)continue;const c=l.pos.x-n.x,u=l.pos.y+l.height*.55-n.y,h=l.pos.z-n.z;let f=c*e.x+u*e.y+h*e.z;if(f<-1||f>t+l.radius)continue;f=ke(f,0,t);const g=n.x+e.x*f,x=n.y+e.y*f,_=n.z+e.z*f;if(Math.hypot(l.pos.x-g,l.pos.y+l.height*.55-x,l.pos.z-_)>i+l.radius)continue;xs(l,s,{knock:r.knock,stun:r.stun,slow:r.slow,color:r.color,source:r.source,dir:{x:e.x,z:e.z},noCrit:r.noCrit})>0&&o++}return o}function Oh(n,e={}){if(n.dead)return;n.dead=!0,n.deathT=0,n.hp=0,n.bar&&(n.bar.visible=!1);const t=new R(n.pos.x,n.pos.y+n.height*.5,n.pos.z),i=n.cfg;$.burst(t,i.color,n.elite?40:22,{speed:n.elite?14:9,size:.28,life:.65}),$.ring(new R(n.pos.x,lt,n.pos.z),{color:i.color,from:.4,to:n.elite?6:3.2,dur:.42,y:.12}),$.smooth(t,"#2a3140",n.elite?4.4:2.6,.8),n.elite&&($.flashSphere(t,i.color,4.5,.35,.65),$.pillar(new R(n.pos.x,lt,n.pos.z),i.color,10,1.4,.5)),Le("explosion",n.elite?.02:.07),Z.shake=Math.max(Z.shake,n.elite?.6:.16);const s=1+Math.min(2,d.combo*.03),r=Math.round(n.cfg.score*s);d.score+=r,Gr(n.cfg.xp),qr(n.elite?16:7),js(n.elite?28:5),$.pop(t,`+${r}`,"info"),K.incident&&n.incident===K.incident&&!K.incident.done&&(K.incident.killed++,K.incident.killed>=K.incident.total?q1():vs())}const df={orb:{geo:new an(.5,12,10),scale:1.7,align:!1},enemyOrb:{geo:new an(.5,10,8),scale:1.7,align:!1},arrow:{geo:Gs.arrow,scale:2.4,align:!0},disc:{geo:Gs.disc,scale:1.6,align:!0},octa:{geo:Gs.octa,scale:1.5,align:!1},web:{geo:Gs.web,scale:1.5,align:!1},missile:{geo:new nr(.26,1,8).rotateX(Math.PI/2),scale:1.8,align:!0}},zh=new R(0,0,1);function fa(n){const e=df[n.visual]||df.orb,t=n.color||"#ffffff",i=n.size||.3,s=new tt,r=new rt({color:new Ue(t).multiplyScalar(1.85),toneMapped:!1}),o=new re(e.geo,r);o.scale.setScalar(i*e.scale),s.add(o);const a=Vt(t,Math.max(1.2,i*6.5),.85);s.add(a),s.position.copy(n.pos);const l=n.vel?n.vel.clone():n.dir.clone().normalize().multiplyScalar(n.speed||40);e.align&&(Qo.setFromUnitVectors(zh,l.clone().normalize()),o.quaternion.copy(Qo)),zt.add(s);const c=n.life||2,u={group:s,mesh:o,mat:r,glow:a,pos:s.position,vel:l,vis:e,color:t,size:i,speed:l.length(),owner:n.owner||"player",dmg:n.dmg||0,radius:n.radius??.45,aoeRadius:n.aoeRadius||0,stun:n.stun||0,slow:n.slow||0,knock:n.knock??2,pierce:n.pierce||0,homing:n.homing||0,life:c,maxLife:c,target:n.target||null,hitSet:new Set,source:n.source||"",trailT:0,alive:!0};return u.homing>0&&!u.target&&(u.target=Xr(u.pos,28,u.hitSet)||null),Ki.push(u),u}function Lo(n){const e=Ki[n];e&&(e.group.parent===zt&&zt.remove(e.group),e.mat?.dispose?.(),e.glow?.material?.dispose?.(),Ki.splice(n,1))}function x1(n,e){const t=n.aoeRadius,i=n.color,s=lt,r=new R(e.x,Math.max(.4,Math.min(e.y,3.5)),e.z);$.ring(new R(r.x,s,r.z),{color:i,from:.4,to:t*1.25,dur:.42,y:.12}),$.flashSphere(r,i,t*.72,.28,.65),$.burst(r,i,18,{speed:t*2.4,up:2,size:.3,life:.5}),$.smooth(r,"#30343c",t*.6,.7),n.owner==="player"&&(Qi(r,t,n.dmg,{knock:n.knock,stun:n.stun,slow:n.slow,color:i,source:n.source}),Z.shake=Math.max(Z.shake,.22+t*.025),Le("explosion",.07))}function pf(n,e){return n.aoeRadius>0?(x1(n,n.pos),!0):e?(xs(e,n.dmg,{knock:n.knock,stun:n.stun,slow:n.slow,color:n.color,source:n.source,dir:{x:n.vel.x,z:n.vel.z}}),n.hitSet.add(e),$.burst(n.pos,n.color,8,{speed:5,size:.2,life:.32}),n.pierce>0?(n.pierce--,n.target=Xr(n.pos,28,n.hitSet)||null,!1):!0):($.burst(n.pos,n.color,5,{speed:3.5,size:.16,life:.26}),!0)}function v1(n){for(let e=Ki.length-1;e>=0;e--){const t=Ki[e];if(t.life-=n,t.life<=0){Lo(e);continue}if(t.homing>0&&t.owner==="player"){let a=t.target;(!a||a.dead||a.spawnT>0||t.hitSet.has(a))&&(a=Xr(t.pos,28,t.hitSet),t.target=a),a&&(on.set(a.pos.x-t.pos.x,a.pos.y+a.height*.55-t.pos.y,a.pos.z-t.pos.z).normalize(),bi.copy(t.vel).normalize(),bi.lerp(on,ke(t.homing*n,0,.5)).normalize(),t.vel.copy(bi).multiplyScalar(t.speed||t.vel.length()))}const i=t.vel.length()*n,s=Math.max(1,Math.ceil(i/.45)),r=n/s;let o=!1;for(let a=0;a<s&&!o;a++){t.pos.addScaledVector(t.vel,r);let l=!1;if(t.pos.y<=.16?(t.pos.y=.16,l=!0):(Math.abs(t.pos.x)>qe||Math.abs(t.pos.z)>qe||t.pos.y<140&&ls(t.pos.x,t.pos.y,t.pos.z,.06))&&(l=!0),l){pf(t,null)&&(Lo(e),o=!0);break}if(t.owner==="player")for(const c of Et){if(c.dead||c.spawnT>0||t.hitSet.has(c)||Math.hypot(t.pos.x-c.pos.x,t.pos.z-c.pos.z)>c.radius+t.radius)continue;const h=c.pos.y+c.height*.55;if(!(Math.abs(t.pos.y-h)>c.height*.72+t.radius)&&pf(t,c)){Lo(e),o=!0;break}}else if(d.dead<=0){const c=d.pos.y+1.1*jn();if(Math.hypot(t.pos.x-d.pos.x,t.pos.z-d.pos.z)<.62+t.radius&&Math.abs(t.pos.y-c)<1.35*jn()+t.radius){Rc(t.dmg),$.burst(t.pos,t.color,8,{speed:4,size:.2,life:.3}),Lo(e),o=!0;break}}}o||(t.vis.align?(Qo.setFromUnitVectors(zh,on.copy(t.vel).normalize()),t.mesh.quaternion.copy(Qo)):(t.mesh.rotation.y+=n*7,t.mesh.rotation.x+=n*3),t.trailT-=n,t.trailT<=0&&(t.trailT=.035,$.burst(t.pos,t.color,1,{speed:1.2,up:.2,size:t.size*.55,life:.24,grav:.5,spread:.35})))}}function _1(n){const e=n.cfg,t=new R(n.pos.x+Math.sin(n.facing)*.8,n.pos.y+n.height*.6,n.pos.z+Math.cos(n.facing)*.8),i=d.pos.x,s=d.pos.y+1.15*jn(),r=d.pos.z,o=e.boltSpeed||27,a=Math.hypot(i-t.x,r-t.z),l=Math.min(.65,a/o)*.75,c=new R(i+d.vel.x*l-t.x,s+d.vy*l*.25-t.y,r+d.vel.z*l-t.z);c.lengthSq()<.01&&c.set(Math.sin(n.facing),0,Math.cos(n.facing)),c.normalize(),Le("repulsor",.1),$.flashSphere(t,e.boltColor||e.color,.7,.12,.6),fa({owner:"enemy",pos:t,dir:c,speed:o,visual:"enemyOrb",color:e.boltColor||e.color,size:n.elite?.36:.25,dmg:n.dmg,radius:.3,life:3.2,knock:0,source:n.name})}function M1(n,e){const t=n.bar;if(!t)return;if(n.dead){t.visible=!1;return}if(!(n.spawnT<=0&&e<36&&(n.hp<n.maxHp||e<20))){t.visible&&(t.visible=!1);return}t.visible=!0,t.position.set(n.pos.x,n.pos.y+n.height+.7,n.pos.z),t.quaternion.copy(kt.quaternion);const s=ke(n.hp/n.maxHp,0,1);n.barFill.scale.x=Math.max(.001,s),n.barFill.position.x=-.94*(1-s)*.5}function S1(n){const e=d.pos.x,t=d.pos.z;for(let i=Et.length-1;i>=0;i--){const s=Et[i],r=s.cfg;if(s.dead){s.deathT+=n;const _=ke(s.deathT/.72,0,1);s.root.rotation.x=-_*1.35,s.root.position.y=Math.max(.02,s.baseY+(1-_)*.25),s.root.scale.setScalar(s.scale*Math.max(.02,1-_*_)),s.deathT>=.74&&p1(i);continue}if(s.spawnT>0){s.spawnT-=n;const _=1-ke(s.spawnT/s.spawnDur,0,1);s.root.scale.setScalar(Math.max(.02,s.scale*Vi(_))),s.pos.y=s.baseY+(1-_)*2.4,s.spawnT<=0&&(s.root.scale.setScalar(s.scale),s.pos.y=s.baseY);continue}const o=e-s.pos.x,a=t-s.pos.z,l=Math.hypot(o,a)||.001,c=o/l,u=a/l;s.stun>0&&(s.stun=Math.max(0,s.stun-n)),s.slowT>0&&(s.slowT-=n,s.slowT<=0&&(s.slow=0)),s.attackAnim=Math.max(0,s.attackAnim-n*4.5),s.lunge=Math.max(0,s.lunge-n*3.5),s.hitFlash=Math.max(0,(s.hitFlash||0)-n*5),s.knock.lengthSq()>.02?(s.pos.x+=s.knock.x*n,s.pos.z+=s.knock.z*n,s.knock.multiplyScalar(Math.exp(-7*n)),Di(s.pos,s.radius,lt,.5)):s.knock.set(0,0,0);for(let _=i-1;_>=0;_--){const p=Et[_];if(p.dead||p.spawnT>0)continue;const m=s.pos.x-p.pos.x,M=s.pos.z-p.pos.z,y=Math.hypot(m,M),b=s.radius+p.radius;if(y>.001&&y<b){const E=(b-y)*.5;s.pos.x+=m/y*E,s.pos.z+=M/y*E,p.pos.x-=m/y*E,p.pos.z-=M/y*E}}let h=0;if(s.stun<=0&&d.dead<=0){const _=s.slowT>0?.45:1,p=s.speed*_*(s.attackAnim>.25?.35:1);let m=0,M=0;const y=Math.abs(d.pos.y-s.pos.y);if(s.ranged){const w=s.attackRange*.72;l>w+1.5?(m+=c,M+=u):l<w-3&&l>1.5&&(m-=c*1.1,M-=u*1.1),s.strafeT-=n,s.strafeT<=0&&(s.strafeT=De(1.4,3),Math.random()<.4&&(s.strafeDir*=-1)),m+=-u*s.strafeDir*.55,M+=c*s.strafeDir*.55}else l>s.attackRange*.78&&(m+=c,M+=u);const b=Math.hypot(m,M);if(b>.05){const w=p*n;s.pos.x+=m/b*w,s.pos.z+=M/b*w,Di(s.pos,s.radius*.85,lt,.5),h=Math.min(1,b)}s.facing+=aa(s.facing,Math.atan2(c,u))*Math.min(1,n*8),s.attackCd-=n;const E=s.ranged?l<=s.attackRange+.5:l<=s.attackRange+.8&&y<3.5;if(s.attackCd<=0&&E)if(s.attackCd=r.attackCd*De(.85,1.2),s.attackAnim=1,s.lunge=1,s.ranged)_1(s);else{const w=new R(s.pos.x,s.pos.y,s.pos.z);$.slash(w,Math.atan2(c,u)+De(-.3,.3),r.color,{scale:s.elite?3.4:2.1,dur:.2,tilt:.2}),Le("hit",.09),l<=s.attackRange+1&&y<3.6&&Rc(s.dmg)}}else s.attackCd=Math.max(s.attackCd,.35);const f=K.time+s.bob;s.pos.y=s.baseY+(r.hover?Math.sin(f*2.4)*.22:0),s.walkT+=n*(4+s.speed*.9)*(.25+h);const g=Math.sin(s.walkT)*.6*Math.min(1,h+.15),x=s.parts;r.drone?(x.body.rotation.y+=n*2.2,x.body.position.y=Math.sin(f*3.1)*.1):x.legL&&(x.legL.rotation.x=g,x.legR.rotation.x=-g,x.armL.rotation.x=-g*.8-s.attackAnim*.4,x.armR.rotation.x=s.ranged?-1.15-s.attackAnim*.25:g*.9-s.attackAnim*1.8,x.armL.rotation.z=s.ranged?-.3:0,x.body.position.y=Math.abs(Math.sin(s.walkT))*.045*h+Math.sin(f*2.2)*.015,x.body.rotation.x=s.stun>0?-.22:s.lunge*.12,x.body.rotation.z=s.stun>0?Math.sin(f*26)*.05:0),s.root.position.x=s.pos.x,s.root.position.z=s.pos.z,s.root.rotation.y=s.facing,s.glow&&s.glow.scale.setScalar(1.25+s.hitFlash*1.6+Math.sin(f*5)*.12),M1(s,l)}}function Hr(){if(!Ot()||d.dead>0||d.attackCd>0||d.leap||d.dash||d.spin)return;const n=d.hero,e=n.basic;d.attackCd=e.rate,d.attackAnim=1;const t=e.dmg*yc();if(e.type==="melee"){const i=ar(e.range+2.5);d.faceHold=.3;const s=d.pos.x,r=d.pos.z,o=e.range;let a=0;for(const l of Et){if(l.dead||l.spawnT>0)continue;const c=l.pos.x-s,u=l.pos.z-r,h=Math.hypot(c,u);h>o+l.radius||Math.abs(l.pos.y-d.pos.y)>3.6||(h>.01?(c*i.x+u*i.z)/h:1)<.15&&h>1.9||(a++,xs(l,t,{knock:Math.min(9,4+t*.07),dir:{x:i.x,z:i.z},color:e.color,source:e.label}))}$.slash(new R(s,d.pos.y,r),Math.atan2(i.x,i.z),e.color,{scale:o*.72+.8,dur:.22,tilt:.18}),a?(Le(n.id==="hulk"?"thunder":"punch",.05),Z.shake=Math.max(Z.shake,.2+Math.min(.28,a*.06))):Le("dash",.09)}else{const i=Wr(46);d.faceHold=.35;const s=e.fx||"",r=s==="arrow"?"arrow":s==="web"?"web":s==="bite"?"octa":"orb";fa({owner:"player",pos:i.origin,dir:i.dir,speed:e.speed,visual:r,color:e.color,size:e.size||.25,dmg:t,radius:.4,knock:1.4,life:1.9,source:e.label});const o=i.origin.clone().addScaledVector(i.dir,.95);$.burst(o,e.color,3,{speed:2.6,size:.16,life:.18,grav:0,dir:i.dir}),$.flashSphere(o,e.color,.55,.12,.55),Le(n.id==="spiderman"||n.id==="hawkeye"?"web":n.id==="ironman"?"repulsor":"blast",.05),d.castAnim=Math.max(d.castAnim,.35)}}function kh(){const n=jn();return new R(d.pos.x+Math.sin(d.facing)*.35,d.pos.y+1.3*n,d.pos.z+Math.cos(d.facing)*.35)}function Ac(n,e){const t=e*Math.PI/180,i=Math.cos(t),s=Math.sin(t);return new R(n.x*i+n.z*s,n.y,-n.x*s+n.z*i)}function y1(n){switch(n){case"arrow":case"explosivearrow":case"arrowrain":return"arrow";case"shield":case"shieldrush":return"disc";case"web":case"webbomb":case"webstrike":case"webswing":case"spiderstrike":return"web";case"grenade":case"bite":return"octa";case"missile":case"houseparty":return"missile";default:return"orb"}}function ea(n){switch(n.fx){case"unibeam":case"photonbeam":case"solarbeam":case"beam":return"beam";case"lightningbolt":case"chain":case"thunder":case"storm":return"thunder";case"chaos":case"chaosorb":case"hex":case"realitywarp":return"chaos";case"portal":case"blink":case"timeloop":case"mystic":case"mirror":case"telekinesis":case"mindstone":case"spark":return"magic";case"web":case"webbomb":case"webstrike":case"webswing":case"spiderstrike":return"web";case"repulsor":case"houseparty":return"repulsor";default:return"blast"}}let mf=-10;function b1(){K.time-mf<2.5||(mf=K.time,Gn(`<b>ULTIMATE CHARGING</b><small>${Math.floor(d.ult)}% — LAND HITS TO BUILD ENERGY</small>`,"alert",1500))}function Bh(n,e,t={}){let i=t.dir?t.dir.clone():null,s=t.origin?t.origin.clone():null;if(!i){const u=Wr(46);i=u.dir.clone(),s=s||u.origin}s||(s=kh()),t.spreadDeg&&(i=Ac(i,De(-t.spreadDeg,t.spreadDeg))),i.normalize();const r=t.fx||n.fx||"",o=t.visual||y1(r),a=t.aoe??0,l=t.speed??n.speed??60,c=t.life??ke((t.range||46)/l+.35,.75,2.6);return fa({owner:"player",pos:s,dir:i,speed:l,visual:o,color:t.color||n.color||d.hero.ui,size:t.size??n.size??.3,dmg:e,radius:t.radius??.42,aoeRadius:a,stun:t.stun??n.stun??0,slow:t.slow??n.slow??0,knock:t.knock??(a>0?7:2.2),pierce:t.pierce??0,homing:t.homing??0,life:c,source:t.source||n.name||""})}function _i(n){if(!Ot()||d.dead>0)return;const e=d.hero.abilities[n];if(!e)return;if(e.ult){if(d.ult<100){Le("deny",.14),b1();return}}else if(d.cooldowns[n]>0){Le("deny",.12);return}if(d.leap||d.dash&&!d.dash.dodge||d.spin)return;e.ult?(d.ult=0,Le("ult"),$.flash(e.color||d.hero.ui,.16,300)):d.cooldowns[n]=e.cd,d.castAnim=1;const t=(e.dmg||0)*yc();switch(d.cooldowns[n]=d.cooldowns[n]||0,e.kind){case"barrage":w1(e,t);break;case"beam":E1(e,t);break;case"rain":R1(e,t);break;case"strike":C1(e,t);break;case"chain":A1(e,t);break;case"nova":T1(e,t);break;case"bolt":gf(e,t);break;case"dash":P1(e,t);break;case"leap":L1(e,t);break;case"webzip":I1(e,t);break;case"spin":D1(e);break;case"ultimate":N1(e,t);break;default:gf(e,t);break}}function w1(n,e){const t=n.count||5,i=n.interval||.06,s=n.spread||0,r=n.color||d.hero.ui;ar(42),d.faceHold=.45;for(let o=0;o<t;o++)Mi(o*i,()=>{if(!Ot()||d.dead>0||d.leap)return;const a=Wr(46);d.faceHold=.3;let l=a.dir;if(s>0&&t>1){const c=(o/(t-1)-.5)*2*s+De(-.2,.2)*s;l=Ac(a.dir,c)}Bh(n,e,{dir:l,origin:a.origin,color:r,speed:n.speed,size:n.size,range:46}),$.burst(a.origin.clone().addScaledVector(l,.8),r,2,{speed:2.2,size:.15,life:.18,grav:0,dir:l}),d.attackAnim=Math.max(d.attackAnim,.55),d.castAnim=Math.max(d.castAnim,.6),Le(ea(n),.04)});Le(ea(n),.02),Z.shake=Math.max(Z.shake,.12)}function gf(n,e){const t=n.count||1,i=n.spread||0,s=n.color||d.hero.ui,r=Wr(46);d.faceHold=.4;const o=!!n.pierce,a=o?0:n.radius&&n.radius>1.05?n.radius*.74:0;for(let c=0;c<t;c++){let u=r.dir.clone();if(t>1){const f=(c/(t-1)-.5)*2*i;u=Ac(u,f)}const h=r.origin.clone();h.y+=(c-(t-1)/2)*.12,Bh(n,e,{dir:u,origin:h,color:s,speed:n.speed,size:n.size,range:46,aoe:a,stun:n.stun,slow:n.slow,pierce:o?n.pierce:0,homing:n.homing||0,radius:.48})}const l=r.origin.clone().addScaledVector(r.dir,.9);$.burst(l,s,8,{speed:4,size:.2,life:.25,grav:0,dir:r.dir}),$.flashSphere(l,s,t>1?1.5:1.1,.16,.6),Z.shake=Math.max(Z.shake,.22),Le(ea(n),.05)}function E1(n,e){const t=n.range||38,i=n.width||1,s=n.color||d.hero.ui,r=Wr(t+2),o=r.origin,a=r.dir;d.faceHold=.45;const l=Ch(o,a,t);o.clone().addScaledVector(a,l);const c=r.target?Math.min(l,o.distanceTo(new R(r.target.pos.x,r.target.pos.y+r.target.height*.55,r.target.pos.z))):l,u=o.clone().addScaledVector(a,l);$.beam(o,u,s,i,.55,{core:!0}),$.beam(o,u,"#ffffff",i*.42,.32,{core:!1,opacity:.9}),$.flashSphere(o,s,1.5,.2,.65),$.flashSphere(u,s,2.4,.3,.75),$.burst(u,s,16,{speed:9,size:.3,life:.4});for(let h=0;h<3;h++){const f=c*De(.35,.95),g=o.clone().addScaledVector(a,f);$.burst(g,s,2,{speed:3,size:.22,life:.35})}g1(o,a,c,i*1.1+.85,e,{knock:n.knock,stun:n.stun,slow:n.slow,color:s,source:n.name}),Z.shake=Math.max(Z.shake,.38),Le("beam",.04)}function T1(n,e){const t=n.color||d.hero.ui,i=n.radius||7,s=new R(d.pos.x,d.pos.y,d.pos.z);d.faceHold=.2,$.ring(s,{color:t,from:.8,to:i,dur:.5,y:.15}),$.ring(s,{color:"#ffffff",from:.4,to:i*.7,dur:.36,y:.22}),$.flashSphere(new R(s.x,s.y+1.2,s.z),t,i*.55,.3,.6),$.pillar(s,t,8,1.3,.45),$.burst(new R(s.x,s.y+1.2,s.z),t,28,{speed:i*1.7,up:2,size:.32,life:.55}),Z.shake=Math.max(Z.shake,.6),Qi(s,i,e,{knock:n.knock??9,stun:n.stun,slow:n.slow,color:t,source:n.name,dir:{x:Math.sin(d.facing),z:Math.cos(d.facing)}});const r=n.fx==="thunder"||n.fx==="seismic"||n.fx==="clap"||n.fx==="density"||n.fx==="kinetic"||n.fx==="stellar";Le(r?"thunder":ea(n),.05)}function A1(n,e){const t=n.range||15,i=n.color||"#8ee7ff",s=n.count||5;let r=kh();const o=new Set;for(let a=0;a<s;a++){const l=Xr(r,a===0?t:t*.85,o);if(!l)break;o.add(l);const c=new R(l.pos.x,l.pos.y+l.height*.6,l.pos.z);$.lightning(r,c,i,{dur:.3,width:1.15-a*.07,jag:.9}),$.burst(c,i,8,{speed:5,size:.22,life:.35}),$.flashSphere(c,i,1.3,.16,.6),xs(l,a===s-1?e*1.15:e,{stun:n.stun,color:i,source:n.name}),r=c}Z.shake=Math.max(Z.shake,.35),Le("thunder",.05)}function R1(n,e){const t=n.color||d.hero.ui,i=n.radius||3.2,s=n.count||8,r=n.interval||.06,o=n.range||30;let a;const l=or(o);if(l)a=new R(l.pos.x,lt,l.pos.z);else{const u=rr(on),h=Math.min(15,o*.55);a=new R(d.pos.x+u.x*h,lt,d.pos.z+u.z*h)}if(a.x=ke(a.x,-qe+4,qe-4),a.z=ke(a.z,-qe+4,qe-4),ls(a.x,1,a.z,.5))for(let u=0;u<12;u++){const h=u/12*Ve,f=6+u*1.3,g=ke(a.x+Math.cos(h)*f,-qe+4,qe-4),x=ke(a.z+Math.sin(h)*f,-qe+4,qe-4);if(!ls(g,1,x,.8)){a.x=g,a.z=x;break}}const c=n.fx==="arrowrain"||n.fx==="arrow";n.ult&&($.ring(a,{color:t,from:i*2,to:i*.7,dur:.6,y:.14}),$.pillar(a,t,20,1.6,.6),Z.shake=Math.max(Z.shake,.45)),Le(c?"web":"repulsor",.05);for(let u=0;u<s;u++)Mi(.16+u*r,()=>{if(!Ot())return;const h=De(0,Ve),f=Math.sqrt(Math.random())*i*.85;let g=a.x+Math.cos(h)*f,x=a.z+Math.sin(h)*f;g=ke(g,-qe+2,qe-2),x=ke(x,-qe+2,qe-2),ls(g,lt+1.5,x,.4)&&(g=st(g,a.x,.65),x=st(x,a.z,.65));const _=new R(g+De(-2,2),28+De(0,9),x+De(-2,2));fa({owner:"player",pos:_,vel:new R(De(-.08,.08),-1,De(-.08,.08)).normalize().multiplyScalar(58),visual:c?"arrow":"missile",color:t,size:c?.42:.4,dmg:e,radius:.5,aoeRadius:i*.72,knock:7,stun:n.stun||0,life:2.4,source:n.name})})}function C1(n,e){const t=n.color||"#c5f2ff",i=n.count||9,s=n.range||40,r=n.radius||4.2,o=n.interval||.09,a=Et.filter(c=>!c.dead&&c.spawnT<=0&&as(c.pos,d.pos)<=s).sort((c,u)=>as(c.pos,d.pos)-as(u.pos,d.pos)),l=ar(30);for(let c=0;c<i;c++){let u,h;if(a.length&&c<a.length&&c<i-1)u=a[c].pos.x,h=a[c].pos.z;else if(c===0&&!a.length)u=d.pos.x+l.x*12,h=d.pos.z+l.z*12;else{const g=De(0,Ve),x=De(2,16);u=d.pos.x+Math.cos(g)*x,h=d.pos.z+Math.sin(g)*x}const f=new R(ke(u,-qe+2,qe-2),lt,ke(h,-qe+2,qe-2));Mi(c*o,()=>{if(!Ot())return;const g=new R(f.x+De(-2.5,2.5),36,f.z+De(-2.5,2.5));$.lightning(g,new R(f.x,.3,f.z),t,{dur:.34,width:1.8,jag:1.2,segments:11,branches:3}),$.pillar(f,t,28,1.2,.35),$.flashSphere(new R(f.x,1.2,f.z),t,r*.72,.28,.7),$.ring(f,{color:t,from:.6,to:r,dur:.45,y:.12}),$.burst(new R(f.x,1,f.z),t,18,{speed:10,up:5,size:.28,life:.5}),Qi(f,r,e,{stun:n.stun,color:t,knock:4,source:n.name}),Z.shake=Math.max(Z.shake,.42),Le("thunder",.07)})}Z.shake=Math.max(Z.shake,.3)}function P1(n,e){const t=n.color||d.hero.ui,i=ar(30),s=n.distance||12;if(d.faceHold=.4,n.teleport){const r=d.pos.clone(),o=or(s+8);let a;if(o){let l=o.pos.x-r.x,c=o.pos.z-r.z;const u=Math.hypot(l,c)||1;l/=u,c/=u;const h=o.radius+1.35,f=Math.min(s,u+h*.75);a=Vl(r,new R(l,0,c),f,.85),i.set(l,0,c)}else a=Vl(r,i,s,.85);$.portal(r,t,{radius:2.3,dur:.6}),$.burst(new R(r.x,r.y+1.2,r.z),t,14,{speed:6,size:.26,life:.45}),d.pos.set(a.x,d.pos.y,a.z),Di(d.pos,.55,d.pos.y,.55),d.vel.set(0,0,0),d.invuln=Math.max(d.invuln,n.invuln||.5),$.portal(d.pos,t,{radius:2.5,dur:.65}),$.ring(d.pos,{color:t,from:.5,to:n.radius||3.5,dur:.42,y:.15}),$.flashSphere(new R(d.pos.x,d.pos.y+1.2,d.pos.z),t,(n.radius||3.5)*.55,.28,.6),$.burst(new R(d.pos.x,d.pos.y+1.1,d.pos.z),t,16,{speed:7,size:.26,life:.4}),Qi(d.pos,n.radius||3.5,e,{knock:8,color:t,source:n.name}),Z.shake=Math.max(Z.shake,.35),Le("magic",.05),d.model.group.position.copy(d.pos),d.facing=Math.atan2(i.x,i.z),d.facingTarget=d.facing,d.model.group.rotation.set(0,d.facing,0);return}d.dash={dir:i.clone(),speed:s/.26,time:.26,maxTime:.26,dmg:e,radius:n.radius||1.9,fx:n.fx,color:t,hitSet:new Set,trailT:0,ability:!0,name:n.name,knock:6,dodge:!1},d.invuln=Math.max(d.invuln,.35),d.facingTarget=Math.atan2(i.x,i.z),$.burst(new R(d.pos.x,d.pos.y+1.1,d.pos.z),t,10,{speed:5,size:.24,life:.35}),Le("dash",.04),Z.shake=Math.max(Z.shake,.2)}function L1(n,e){const t=n.color||d.hero.ui,i=ar(34),s=n.distance||12;let r=s;const o=or(s+7);if(o){const u=Math.hypot(o.pos.x-d.pos.x,o.pos.z-d.pos.z);r=ke(u+1.2,3.2,s)}const a=Vl(d.pos,i,r,.9),l=d.pos.clone(),c=ke(.5+r*.014,.55,.85);d.leap={from:l,dest:a,t:0,dur:c,up:n.up||9,dmg:e,radius:n.radius||5,color:t,fx:n.fx,name:n.name,knock:n.knock??8,trailT:0},d.vy=0,d.flying=!1,d.onGround=!1,d.facingTarget=Math.atan2(i.x,i.z),d.faceHold=.6,$.ring(d.pos,{color:t,from:.5,to:3.5,dur:.35}),$.burst(new R(d.pos.x,d.pos.y+.3,d.pos.z),t,14,{speed:6,up:2,size:.26,life:.4}),Le("dash",.04)}function I1(n,e){const t=n.color||"#f2f7ff";let i=or(n.range||20);if(i||(i=Xr(d.pos,n.range||20)),!i){const h=ar(20);d.dash={dir:h.clone(),speed:12/.24,time:.24,maxTime:.24,dmg:e*.6,radius:n.radius||2.7,fx:n.fx,color:t,hitSet:new Set,trailT:0,ability:!0,name:n.name,knock:6,dodge:!1},d.invuln=Math.max(d.invuln,.3),d.facingTarget=Math.atan2(h.x,h.z),d.faceHold=.4,Le("web",.04);return}const s=new R(d.pos.x,d.pos.y+1.2,d.pos.z),r=new R(i.pos.x,i.pos.y+i.height*.6,i.pos.z);$.beam(s,r,"#f2f7ff",.16,.35,{core:!0});let o=d.pos.x-i.pos.x,a=d.pos.z-i.pos.z;const l=Math.hypot(o,a)||1;o/=l,a/=l;const c=i.pos.x+o*(i.radius+1.35),u=i.pos.z+a*(i.radius+1.35);d.pos.x=c,d.pos.z=u,Di(d.pos,.55,d.pos.y,.55),d.vel.set(0,0,0),d.invuln=Math.max(d.invuln,.35),d.facingTarget=Math.atan2(i.pos.x-d.pos.x,i.pos.z-d.pos.z),d.faceHold=.45,$.burst(r,t,16,{speed:7,size:.26,life:.45}),$.ring(d.pos,{color:t,from:.5,to:n.radius||2.7,dur:.4,y:.15}),$.slash(d.pos,d.facingTarget,t,{scale:3.2,dur:.25}),Qi(d.pos,n.radius||2.7,e,{knock:8,color:t,source:n.name}),Z.shake=Math.max(Z.shake,.35),Le("web",.04),d.castAnim=1}function D1(n,e){const t=n.color||d.hero.ui;d.spin={time:n.duration||1.8,interval:n.interval||.15,tickT:.04,radius:n.radius||5.2,tickDmg:n.tickDmg||12,color:t,fx:n.fx,sfx:n.fx==="redroom"?"dash":"magic"},n.heal&&js(n.heal),d.invuln=Math.max(d.invuln,n.ult?.9:.45),$.ring(d.pos,{color:t,from:.5,to:d.spin.radius,dur:.5,y:.3}),$.pillar(d.pos,t,10,1.4,.5),$.flashSphere(new R(d.pos.x,d.pos.y+1.2,d.pos.z),t,d.spin.radius*.45,.35,.55),$.burst(new R(d.pos.x,d.pos.y+1.2,d.pos.z),t,22,{speed:9,size:.3,life:.5}),n.ult&&($.flash(t,.16,280),Z.shake=Math.max(Z.shake,.65)),Le("dash",.05)}function N1(n,e){const t=n.color||d.hero.ui,i=new R(d.pos.x,d.pos.y,d.pos.z),s=n.radius||16,r=n.fx||"";d.invuln=Math.max(d.invuln,1.1),d.faceHold=.6;const o=new R(i.x,i.y+1.3*jn(),i.z);if($.pillar(i,t,15,2.2,.6),$.ring(i,{color:t,from:.8,to:s,dur:.65,y:.16}),$.ring(i,{color:"#ffffff",from:.5,to:s*.7,dur:.5,y:.22}),$.flashSphere(o,t,s*.42,.4,.7),$.burst(o,t,46,{speed:s*2.1,up:4,size:.38,life:.8}),Z.shake=Math.max(Z.shake,1),Z.fovTarget=72,Mi(.5,()=>{d.flying||(Z.fovTarget=60)}),r==="houseparty")for(let a=0;a<12;a++){const l=a/12*Ve+De(-.2,.2),c=De(2.5,s*.85);Mi(.08+a*.055,()=>{if(!Ot())return;const u=ke(d.pos.x+Math.cos(l)*c,-qe+3,qe-3),h=ke(d.pos.z+Math.sin(l)*c,-qe+3,qe-3),f=new R(u,.3,h);$.ring(f,{color:"#ffcf5a",from:.4,to:4.2,dur:.4,y:.12}),$.flashSphere(new R(u,1.2,h),"#ffb347",3.2,.3,.65),$.burst(new R(u,1,h),"#ffb347",14,{speed:9,up:3,size:.3,life:.5}),$.smooth(new R(u,.6,h),"#2c2f36",3.4,.7),$.pillar(new R(u,0,h),"#ffb347",18,.8,.35),Le("explosion",.08)})}else if(r==="assemble"){$.ring(i,{color:"#ffd66b",from:2,to:s*1.15,dur:.8,y:.3});for(let a=0;a<8;a++)$.slash(i,a/8*Ve,"#ffd66b",{scale:4.5,dur:.4,tilt:.2})}else if(r==="worldbreaker")for(let a=0;a<3;a++)Mi(a*.16,()=>{if(!Ot())return;const l=d.pos.clone();$.ring(l,{color:"#9dff6b",from:.8,to:s*(.8+a*.1),dur:.45,y:.14}),$.burst(new R(l.x,1,l.z),"#9dff6b",26,{speed:12,up:5,size:.34,life:.55}),$.smooth(new R(l.x,.5,l.z),"#3a3f44",5,.8),Z.shake=Math.max(Z.shake,.8),Le("thunder",.08)});else if(r==="realitywarp"){for(let a=0;a<5;a++)Mi(a*.07,()=>{Ot()&&$.ring(i,{color:"#ff3c78",from:1,to:s*(.6+a*.1),dur:.5,y:.4+a*.5,tilt:De(-.3,.3)})});for(let a=0;a<6;a++){const l=a/6*Ve,c=new R(i.x+Math.cos(l)*s*.55,1,i.z+Math.sin(l)*s*.55);$.lightning(new R(c.x,16,c.z),c,"#ff3c78",{dur:.4,width:1.2})}}else if(r==="timeloop"){$.ring(i,{color:"#ffae42",from:2,to:s,dur:.7,y:.5}),$.portal(new R(i.x,i.y+1,i.z),"#ffae42",{radius:5.5,dur:1.1});for(const a of Et)a.dead||a.spawnT>0||as(a.pos,i)>s||$.lightning(new R(a.pos.x,a.pos.y+7,a.pos.z),new R(a.pos.x,a.pos.y+.4,a.pos.z),"#ffae42",{dur:.4,width:.9})}else if(r==="spiderstrike")for(const a of Et){if(a.dead||a.spawnT>0||as(a.pos,i)>s)continue;const l=new R(a.pos.x,a.pos.y+a.height*.6,a.pos.z);$.beam(o,l,"#f4f8ff",.22,.28,{core:!0}),$.slash(a.pos,De(0,Ve),"#ff5a5a",{scale:3,dur:.25})}else if(r==="binary"){for(let a=0;a<3;a++)Mi(a*.09,()=>{Ot()&&$.flashSphere(o,a===0?"#ffffff":"#ffe17a",s*(.35+a*.1),.45,.55)});$.pillar(i,"#ffe17a",40,3.2,.9)}else r==="mindstone"&&($.pillar(i,"#ffe066",26,2.4,.7),$.lightning(new R(i.x,30,i.z),new R(i.x,1,i.z),"#ffe066",{dur:.6,width:2.4,jag:.5,branches:5}));Mi(.16,()=>{if(!Ot())return;const a=new R(d.pos.x,d.pos.y,d.pos.z);Qi(a,s,e,{knock:n.knock??14,stun:n.stun,slow:n.slow,color:t,source:n.name,noCrit:!0}),$.pop(new R(a.x,a.y+2.6,a.z),`${n.short}!`,"ult")}),n.heal&&js(n.heal)}function Zl(){if(!(!Ot()||d.dead>0)){if(!d.hero.flight){Le("deny",.2),K.time-(K.lastFlyHint||-10)>2.5&&(K.lastFlyHint=K.time,Gn(`<b>${d.hero.name.toUpperCase()}</b><small>NO FLIGHT SUIT — USE MOBILITY POWERS</small>`,"alert",1400));return}if(!d.leap)if(d.flying=!d.flying,d.flying){d.onGround=!1,d.vy=2.6,d.pos.y=Math.max(d.pos.y,lt+.9);const n=d.hero.glow||d.hero.ui;$.ring(d.pos,{color:n,from:.5,to:3.4,dur:.4,y:.25}),$.pillar(d.pos,n,6,.9,.45),Z.fovTarget=68,Le("flight",.1)}else d.vy=0,Z.fovTarget=60,$.burst(d.pos,d.hero.glow||d.hero.ui,10,{speed:4,size:.22,life:.35}),Le("ui",.1)}}function Jl(){if(!(!Ot()||d.dead>0)&&!(d.flying||d.leap)){if(!d.onGround){d.jumpBuf=.14;return}d.vy=10.4,d.onGround=!1,d.jumpBuf=0,Le("dash",.08)}}function Ql(){if(!Ot()||d.dead>0||d.flying||d.leap||d.dash||d.spin||d.dodgeCd>0)return;const n=Rh(Uh);let e,t;if(n.mag>.12){const i=Math.hypot(n.x,n.z)||1;e=n.x/i,t=n.z/i}else e=-Math.sin(d.facing),t=-Math.cos(d.facing);d.dash={dir:new R(e,0,t),speed:23,time:.22,maxTime:.22,dmg:0,radius:0,fx:"dodge",color:d.hero.ui,hitSet:new Set,trailT:0,ability:!1,dodge:!0,name:"dodge"},d.dodgeCd=.85,d.invuln=Math.max(d.invuln,.34),Le("dash",.06),$.burst(new R(d.pos.x,d.pos.y+1,d.pos.z),d.hero.ui,8,{speed:4,size:.2,life:.3})}function Rc(n,e){if(!Ot()||d.dead>0||d.invuln>0)return;const t=Math.max(1,Math.round(n*(1-Math.min(.35,(d.level-1)*.025))));d.hp-=t,d.lastHurtT=K.time,d.hurt=1,d.invuln=.55,d.combo=0,d.comboT=0,Z.shake=Math.max(Z.shake,.45),$.flash("#ff2a3c",.2,210),$.pop(new R(d.pos.x,d.pos.y+2*jn(),d.pos.z),`-${t}`,"hurt"),Le("hurt",.1),d.hp<=0&&(d.hp=0,U1())}function U1(){d.dead=1.9,d.spin=null,d.leap=null,d.dash=null,d.flying=!1,Z.fovTarget=60;const n=new R(d.pos.x,d.pos.y+1.1,d.pos.z);$.burst(n,d.hero.ui,34,{speed:12,up:4,size:.32,life:.75}),$.ring(d.pos,{color:"#ff5563",from:.5,to:6,dur:.6,y:.15}),$.flashSphere(n,"#ff5563",3.2,.35,.65),$.flash("#ff2a3c",.3,320),Z.shake=Math.max(Z.shake,.9),d.model&&(d.model.group.visible=!1),Le("explosion",.05),Gn("<b>SUIT CRITICAL</b><small>EMERGENCY REDEPLOYMENT IN PROGRESS</small>","alert",2e3)}function F1(){d.dead=0,d.pos.set(0,lt,10),d.vel.set(0,0,0),d.vy=0,d.flying=!1,d.onGround=!0,d.hp=d.maxHp,d.invuln=2.6,d.combo=0,d.comboT=0,d.faceHold=0,d.model&&(d.model.group.visible=!0),Z.target.set(d.pos.x,d.pos.y+1.6,d.pos.z),Z.fovTarget=60,$.pillar(d.pos,d.hero.ui,8,1.1,.55),$.ring(d.pos,{color:d.hero.ui,from:.6,to:4.5,dur:.6}),Gn(`<b>${d.hero.name.toUpperCase()} REDEPLOYED</b><small>SUIT RESTORED · BACK IN THE FIGHT</small>`,"hero",2200),Le("deploy",.1)}function O1(n){for(let e=0;e<3;e++)d.cooldowns[e]>0&&(d.cooldowns[e]=Math.max(0,d.cooldowns[e]-n));d.attackCd>0&&(d.attackCd-=n),d.dodgeCd>0&&(d.dodgeCd-=n),d.invuln>0&&(d.invuln-=n),d.faceHold>0&&(d.faceHold-=n),d.attackAnim=hn(d.attackAnim,0,11,n),d.castAnim=hn(d.castAnim,0,9,n),d.hurt=hn(d.hurt,0,7,n),d.comboT>0&&(d.comboT-=n,d.comboT<=0&&(d.combo=0)),d.dead<=0&&d.hp<d.maxHp&&K.time-(d.lastHurtT??-99)>5&&(d.hp=Math.min(d.maxHp,d.hp+7*n)),n1(n),Ot()&&(rn.attackHeld||Tn.KeyJ)&&Hr()}function z1(n){const e=d.dash;if(e){if(e.time-=n,d.pos.x+=e.dir.x*e.speed*n,d.pos.z+=e.dir.z*e.speed*n,Di(d.pos,.55,d.pos.y,.55),!d.flying){const t=Gl(d.pos.x,d.pos.z,d.pos.y,.55);d.pos.y<t?(d.pos.y=t,d.vy=0,d.onGround=!0):d.pos.y>t+.06?(d.vy-=27*n,d.pos.y=Math.max(t,d.pos.y+d.vy*n),d.pos.y<=t+.001&&(d.pos.y=t,d.vy=0,d.onGround=!0)):(d.pos.y=t,d.vy=0,d.onGround=!0)}if(e.trailT-=n,e.trailT<=0&&(e.trailT=.032,$.burst(new R(d.pos.x,d.pos.y+.7+De(0,.8),d.pos.z),e.color,2,{speed:2.2,size:e.dodge?.18:.24,life:.3,grav:1,up:.5,spread:.5}),e.ability&&Math.random()<.65&&$.slash(new R(d.pos.x,d.pos.y,d.pos.z),d.facing+De(-.4,.4),e.color,{scale:(e.radius||2)*.95,dur:.2,tilt:.15})),e.ability&&e.radius>0)for(const t of Et)t.dead||t.spawnT>0||e.hitSet.has(t)||as(t.pos,d.pos)>e.radius+t.radius||Math.abs(t.pos.y-d.pos.y)>3.6+t.height||(e.hitSet.add(t),$.slash(new R(t.pos.x,t.pos.y,t.pos.z),De(0,Ve),e.color,{scale:2.4,dur:.22}),xs(t,e.dmg,{knock:e.knock||6,color:e.color,dir:e.dir,source:e.name}));d.facing+=aa(d.facing,d.facingTarget)*Math.min(1,n*20),d.model&&(d.model.group.position.copy(d.pos),d.model.group.rotation.set(0,d.facing,0)),d.moveBlend=hn(d.moveBlend,1,16,n),la(d.model,n,{move:1,flying:d.flying,air:!d.onGround,attack:.5,cast:.4}),e.time<=0&&(d.dash=null,d.vel.set(e.dir.x*4,0,e.dir.z*4))}}function k1(n){const e=d.leap;if(!e)return;e.t+=n;const t=ke(e.t/e.dur,0,1),i=st(e.from.x,e.dest.x,t),s=st(e.from.z,e.dest.z,t),r=st(e.from.y,lt,t)+4*e.up*t*(1-t);if(d.pos.set(i,r,s),d.vy=0,d.onGround=!1,d.facing+=aa(d.facing,d.facingTarget)*Math.min(1,n*14),d.model&&(d.model.group.position.copy(d.pos),d.model.group.rotation.set(0,d.facing,0)),d.moveBlend=1,la(d.model,n,{move:.4,air:!0,cast:.7}),e.trailT-=n,e.trailT<=0&&(e.trailT=.04,$.burst(new R(i,r+.5,s),e.color,2,{speed:2,size:.26,life:.35})),e.t>=e.dur){d.leap=null,d.pos.set(e.dest.x,lt,e.dest.z),Di(d.pos,.55,lt,.55),d.onGround=!0,d.vy=0;const o=new R(d.pos.x,lt,d.pos.z);$.ring(o,{color:e.color,from:.8,to:e.radius,dur:.5,y:.14}),$.ring(o,{color:"#ffffff",from:.4,to:e.radius*.65,dur:.36,y:.2}),$.pillar(o,e.color,9,1.5,.45),$.flashSphere(new R(o.x,1.2,o.z),e.color,e.radius*.6,.3,.65),$.burst(new R(o.x,.8,o.z),e.color,26,{speed:e.radius*2,up:3,size:.32,life:.55}),$.smooth(new R(o.x,.5,o.z),"#3a3f44",e.radius*.8,.7),Z.shake=Math.max(Z.shake,.75),Qi(o,e.radius,e.dmg,{knock:e.knock,color:e.color,source:e.name}),Le("explosion",.05)}}function B1(n){const e=d.model;if(!e)return;if(d.dead>0){d.dead-=n,Z.fovTarget=60,d.dead<=0&&F1();return}if(d.leap){k1(n);return}if(d.dash){z1(n);return}const t=d.hero,i=Rh(Uh),s=t.speed*(d.spin?.72:1);if(i.mag>.06&&(d.faceHold??0)<=0&&!d.spin&&(d.facingTarget=Math.atan2(i.x,i.z)),d.flying){const a=s*1.65;d.vel.x=hn(d.vel.x,i.x*a,7,n),d.vel.z=hn(d.vel.z,i.z*a,7,n);let l=0;rn.jumpHeld&&(l+=1),rn.dashHeld&&(l-=1),d.vy=hn(d.vy,l*8.8,6,n),d.pos.x+=d.vel.x*n,d.pos.z+=d.vel.z*n,d.pos.y+=d.vy*n,Di(d.pos,.55,d.pos.y,.55);const c=Gl(d.pos.x,d.pos.z,d.pos.y,.55);if(d.pos.y<c+1&&(d.pos.y=c+1,d.vy<0&&(d.vy=0)),d.pos.y>64&&(d.pos.y=64,d.vy=Math.min(0,d.vy)),d.onGround=!1,Z.fovTarget=66+Math.min(6,Math.hypot(d.vel.x,d.vel.z)*.22),d.flightFxT=(d.flightFxT||0)-n,d.flightFxT<=0){d.flightFxT=.085;const u=t.glow||t.ui;$.burst(new R(d.pos.x,d.pos.y+.4,d.pos.z),u,2,{speed:2,up:-2.5,grav:1,size:.15,life:.36,spread:.4})}}else{d.vel.x=hn(d.vel.x,i.x*s,d.onGround?14:5,n),d.vel.z=hn(d.vel.z,i.z*s,d.onGround?14:5,n),d.pos.x+=d.vel.x*n,d.pos.z+=d.vel.z*n,d.vy-=27*n,d.pos.y+=d.vy*n,Di(d.pos,.55,d.pos.y,.55);const a=Gl(d.pos.x,d.pos.z,Math.max(d.pos.y,lt),.55);d.pos.y<=a?(d.vy<-19&&($.burst(new R(d.pos.x,a+.15,d.pos.z),"#c8d2e0",10,{speed:5,up:1.5,size:.22,life:.4}),Z.shake=Math.max(Z.shake,.25),Le("punch",.1)),d.pos.y=a,d.vy=0,d.onGround=!0):d.vy<=0&&d.pos.y-a<.1?(d.pos.y=a,d.vy=0,d.onGround=!0):d.onGround=!1,(d.jumpBuf??0)>0&&(d.jumpBuf-=n,d.onGround&&!d.spin&&(d.vy=10.4,d.onGround=!1,d.jumpBuf=0,Le("dash",.08))),Z.fovTarget=60}if(d.spin){const a=d.spin;if(a.time-=n,a.tickT-=n,a.tickT<=0){a.tickT=a.interval;const l=new R(d.pos.x,d.pos.y,d.pos.z);$.ring(l,{color:a.color,from:.5,to:a.radius,dur:.34,y:.35+De(0,.5)});for(let c=0;c<3;c++)$.slash(l,De(0,Ve),a.color,{scale:a.radius*.72,dur:.22,tilt:.2,angle:De(0,Ve)});Qi(l,a.radius,a.tickDmg*yc(),{knock:4,color:a.color,source:"spin",noCrit:!0}),Le(a.sfx||"dash",.1)}a.time<=0&&(d.spin=null,$.ring(new R(d.pos.x,d.pos.y,d.pos.z),{color:a.color,from:a.radius*.5,to:a.radius*1.25,dur:.4,y:.25}))}d.facing+=aa(d.facing,d.facingTarget)*Math.min(1,n*14),e.group.position.copy(d.pos),e.group.rotation.set(0,d.facing,0);const r=Math.hypot(d.vel.x,d.vel.z),o=d.flying?ke(.35+r/Math.max(1,s),0,1):ke(r/Math.max(1,t.speed),0,1.25);d.moveBlend=hn(d.moveBlend,o,10,n),la(e,n,{move:d.moveBlend,air:!d.onGround&&!d.flying,flying:d.flying,hover:d.flying,attack:d.attackAnim,cast:d.castAnim,spin:d.spin?1:0,hit:d.hurt,thrust:d.flying?ke(Math.abs(d.vy)*.12+i.mag,0,1):0})}function G1(n){const e=jn(),t=d.pos.y+1.55*e+(d.flying?.2:0);Z.target.x=hn(Z.target.x,d.pos.x,14,n),Z.target.y=hn(Z.target.y,t,8,n),Z.target.z=hn(Z.target.z,d.pos.z,14,n);const i=Math.cos(Z.pitch),s=Math.sin(Z.pitch),r=on.set(Z.target.x+Math.sin(Z.yaw)*i*Z.dist,Z.target.y+s*Z.dist,Z.target.z+Math.cos(Z.yaw)*i*Z.dist),o=r.x-Z.target.x,a=r.y-Z.target.y,l=r.z-Z.target.z,c=Math.hypot(o,a,l)||1;bi.set(o/c,a/c,l/c);const u=Ch(Z.target,bi,c),h=Math.max(2,Math.min(c,u-.35));r.set(Z.target.x+bi.x*h,Z.target.y+bi.y*h,Z.target.z+bi.z*h),r.y<.55&&(r.y=.55);const f=1-Math.exp(-11*n);Z.pos.x+=(r.x-Z.pos.x)*f,Z.pos.y+=(r.y-Z.pos.y)*f,Z.pos.z+=(r.z-Z.pos.z)*f,Z.shake=hn(Z.shake,0,7,n);let g=0,x=0,_=0;Z.shake>.002&&(g=(Math.random()-.5)*Z.shake*.6,x=(Math.random()-.5)*Z.shake*.5,_=(Math.random()-.5)*Z.shake*.4),kt.position.set(Z.pos.x+g,Z.pos.y+x,Z.pos.z+_),ri.set(Z.target.x,Z.target.y+.12,Z.target.z),kt.lookAt(ri),Z.fov=hn(Z.fov,Z.fovTarget,5,n),Math.abs(kt.fov-Z.fov)>.01&&(kt.fov=Z.fov,kt.updateProjectionMatrix()),d.model&&(d.model.group.visible=d.dead<=0)}function Gh(n,e=!1){const t=K.menuT,i=d.model?.scale||1,s=.55+Math.sin(t*.22)*.48,r=5.3*Math.pow(i,.95);ri.set(d.pos.x,d.pos.y+1.04*i,d.pos.z+.05);const o=ri.x+Math.sin(s)*r,a=ri.z+Math.cos(s)*r,l=ri.y+.8*Math.pow(i,.8)+Math.sin(t*.33)*.16;if(e)Z.pos.set(o,l,a);else{const h=1-Math.exp(-4.5*n);Z.pos.x+=(o-Z.pos.x)*h,Z.pos.y+=(l-Z.pos.y)*h,Z.pos.z+=(a-Z.pos.z)*h}kt.position.copy(Z.pos);const u=(kt.aspect>1.15?.2:.06)*Math.tan(44*Math.PI/360)*r*kt.aspect;kt.lookAt(ri.x-Math.cos(s)*u,ri.y+.08,ri.z+Math.sin(s)*u),Z.fov=hn(Z.fov,44,3,n),Math.abs(kt.fov-Z.fov)>.01&&(kt.fov=Z.fov,kt.updateProjectionMatrix())}function vs(){const n=K.incident;let e,t,i,s,r;if(n)e=n.title,t=n.desc,i=`${Math.min(n.killed,n.total)} / ${n.total}`,s=ke(n.killed/Math.max(1,n.total)*100,0,100),r=`${Math.round(Math.hypot(n.x-d.pos.x,n.z-d.pos.z))}m`;else{const o=Math.max(0,K.nextIncidentT||0);e="PATROL SECTOR",t="Scanning for hostiles — new incident inbound",i=`${Math.ceil(o)}s`,s=100-ke(o/7*100,0,100),r="--"}gt(W.objTitle,e),gt(W.objKicker,n?"PRIORITY INCIDENT":"SECTOR SCAN"),gt(W.objDesc,t),gt(W.objCount,i),Hl(W.objFill,s),gt(W.objDist,r),gt(W.cacheCount,`${d.caches} / ${Bn.caches.length}`),gt(W.scoreText,String(d.score).padStart(6,"0")),gt(W.locName,Zv(d.pos.x,d.pos.z))}function H1(n){const e=K.hudCache,t=ke(d.hp/d.maxHp,0,1);Hl(W.hpFill,t*100);const i=t<.3;W.hpFill&&W.hpFill.classList.contains("low")!==i&&W.hpFill.classList.toggle("low",i),gt(W.hpText,String(Math.max(0,Math.ceil(d.hp)))),gt(W.lvlText,`LV ${d.level}`),Hl(W.xpFill,ke(d.xp/d.xpNeed,0,1)*100);for(let u=0;u<3;u++){const h=W.abBtns[u],f=d.hero.abilities[u],g=d.cooldowns[u]||0,x=W.cdNums[u];if(!h||!f)continue;const _=g>.02;if(h.classList.contains("cooling")!==_&&h.classList.toggle("cooling",_),_){const p=ke(g/f.cd,0,1).toFixed(3);e["cdp"+u]!==p&&(e["cdp"+u]=p,h.style.setProperty("--p",p));const m=g>1?String(Math.ceil(g)):g.toFixed(1);x&&e["cdt"+u]!==m&&(e["cdt"+u]=m,x.textContent=m)}else e["cdt"+u]!==""&&(e["cdt"+u]="",x&&(x.textContent=""))}const s=d.ult>=100;W.btnUlt&&W.btnUlt.classList.contains("ready")!==s&&W.btnUlt.classList.toggle("ready",s),gt(W.ultPct,s?"100%":`${Math.floor(d.ult)}%`);const r=d.flying&&!!d.hero.flight;if(W.flightBtn&&W.flightBtn.classList.contains("active")!==r&&W.flightBtn.classList.toggle("active",r),W.flightReadout){const u=!d.flying;W.flightReadout.classList.contains("hidden")!==u&&W.flightReadout.classList.toggle("hidden",u)}gt(W.jumpLabel,d.flying?"ASCEND":"JUMP"),gt(W.dashLabel,d.flying?"DESCEND":"DASH");const o=d.combo>=2&&d.comboT>0;W.combo&&(W.combo.classList.contains("show")!==o&&(W.combo.classList.toggle("show",o),ca()),o&&(gt(W.comboNum,String(d.combo)),K.lastComboPop!==d.combo&&(K.lastComboPop=d.combo,W.combo.classList.remove("pop"),W.combo.offsetWidth,W.combo.classList.add("pop"))));let a=0,l=0;for(const u of Et){if(u.dead||u.spawnT>0)continue;const h=Math.hypot(u.pos.x-d.pos.x,u.pos.z-d.pos.z);h<26&&a++,h<14&&l++}const c=l>0?ke(l,1,3):a>0?1:0;if(W.threat){const u=c>0;W.threat.classList.contains("show")!==u&&W.threat.classList.toggle("show",u),W.threatSpans.forEach((h,f)=>{const g=f<c;h.classList.contains("hot")!==g&&h.classList.toggle("hot",g)})}K.hudT=(K.hudT||0)-n,K.hudT<=0&&(K.hudT=.12,vs(),V1())}function V1(){const n=t1;if(!n||!W.minimap)return;const e=W.minimap.width,t=W.minimap.height,i=e/2,s=t/2,r=e/2-4,o=r/(qe+8),a=K.time;n.clearRect(0,0,e,t),n.save(),n.beginPath(),n.arc(i,s,r,0,Ve),n.clip();const l=n.createRadialGradient(i,s,20,i,s,r);l.addColorStop(0,"#142644"),l.addColorStop(1,"#071226"),n.fillStyle=l,n.fillRect(0,0,e,t),n.fillStyle="rgba(84, 118, 178, 0.2)";for(let f=-210;f<=210;f+=60)for(let g=-210;g<=210;g+=60)Math.abs(f)===30&&Math.abs(g)===30||n.fillRect(i+(f-23)*o,s+(g-23)*o,46*o,46*o);n.fillStyle="rgba(92, 138, 206, 0.26)",n.fillRect(i-30*o,s-30*o,60*o,60*o);for(const f of Bn.footprints)n.fillStyle=f.special?"rgba(255, 205, 95, 0.62)":"rgba(130, 162, 220, 0.55)",n.fillRect(i+(f.x-f.w/2)*o,s+(f.z-f.d/2)*o,Math.max(1.6,f.w*o),Math.max(1.6,f.d*o));n.strokeStyle="rgba(150, 190, 255, 0.25)",n.lineWidth=2,n.strokeRect(i-qe*o,s-qe*o,qe*2*o,qe*2*o);for(const f of Bn.caches){if(f.collected)continue;const g=i+f.x*o,x=s+f.z*o;n.globalAlpha=.7+.3*Math.sin(a*4+f.seed),n.fillStyle="#ffd66b",n.beginPath(),n.arc(g,x,4.4,0,Ve),n.fill(),n.globalAlpha=1}if(K.incident){const f=K.incident,g=i+f.x*o,x=s+f.z*o,_=i+d.pos.x*o,p=s+d.pos.z*o;n.strokeStyle="rgba(255, 85, 99, 0.4)",n.lineWidth=2.5,n.setLineDash([6,6]),n.beginPath(),n.moveTo(_,p),n.lineTo(g,x),n.stroke(),n.setLineDash([]);const m=10+Math.sin(a*4)*3;n.strokeStyle="#ff5563",n.lineWidth=3.5,n.beginPath(),n.arc(g,x,m,0,Ve),n.stroke(),n.fillStyle="#ff5563",n.beginPath(),n.arc(g,x,4.2,0,Ve),n.fill()}for(const f of Et){if(f.dead||f.spawnT>0)continue;const g=i+f.pos.x*o,x=s+f.pos.z*o;n.fillStyle=f.elite?"#ffb03a":"#ff4b58",n.beginPath(),n.arc(g,x,f.elite?5:3.3,0,Ve),n.fill()}const c=i+d.pos.x*o,u=s+d.pos.z*o,h=rr(ri);n.save(),n.translate(c,u),n.rotate(Math.atan2(h.x,-h.z)),n.fillStyle="rgba(160, 220, 255, 0.16)",n.beginPath(),n.moveTo(0,0),n.arc(0,0,36,-Math.PI/2-.58,-Math.PI/2+.58),n.closePath(),n.fill(),n.restore(),n.save(),n.translate(c,u),n.rotate(Math.atan2(Math.sin(d.facing),-Math.cos(d.facing))),n.fillStyle=d.hero.ui,n.strokeStyle="#ffffff",n.lineWidth=2.2,n.beginPath(),n.moveTo(0,-9),n.lineTo(6,6.5),n.lineTo(0,3),n.lineTo(-6,6.5),n.closePath(),n.fill(),n.stroke(),n.restore(),n.restore(),n.strokeStyle="rgba(255, 255, 255, 0.16)",n.lineWidth=3,n.beginPath(),n.arc(i,s,r-1.5,0,Ve),n.stroke()}function W1(){zn=new tt;const n=new rt({color:16734810,transparent:!0,opacity:.24,blending:xn,depthWrite:!1,side:Pt,toneMapped:!1,fog:!1}),e=new re(Gs.markerBeam,n);e.position.y=13,zn.add(e),Nh=n;const t=new rt({color:16738906,transparent:!0,opacity:.85,blending:xn,depthWrite:!1,side:Pt,toneMapped:!1,fog:!1});Hs=new re(Gs.ring,t),Hs.scale.setScalar(8.5),Hs.position.y=.12,zn.add(Hs),zn.visible=!1,zt.add(zn)}function X1(){if(zn)if(K.incident){zn.visible=!0,zn.position.set(K.incident.x,.02,K.incident.z);const n=1+Math.sin(K.time*3.2)*.12;Hs.scale.setScalar(8.5*n),Hs.rotation.y=K.time*.6,Nh.opacity=.16+.08*(.5+.5*Math.sin(K.time*4))}else zn.visible&&(zn.visible=!1)}function Hh(){if(K.incident)return;if(Et.length>14){K.nextIncidentT=2.5;return}const n=nf[K.incidentCursor%nf.length];K.incidentCursor++;const e={id:K.incidentCursor,title:n.title,desc:n.desc,x:n.x,z:n.z,total:n.enemyCount,killed:0,done:!1};K.incident=e;const t=["hydra","ultron","chitauri","merc"],i=n.enemyCount>=7?1:0;for(let r=0;r<n.enemyCount;r++){const o=r>=n.enemyCount-i?"enforcer":Eh(t),a=De(0,Ve),l=De(r===0?2.5:4.5,11),c=Fh(e.x+Math.cos(a)*l,e.z+Math.sin(a)*l,2,12,5);Tc(o,c.x,c.z,{incident:e,spawnT:.45+De(0,.75)})}const s=new R(e.x,lt,e.z);$.ring(s,{color:"#ff5563",from:2,to:13,dur:.9,y:.12}),$.pillar(s,"#ff5563",28,1.4,.9),Gn(`<b>${e.title}</b><small>${e.desc.toUpperCase()} · ${e.total} HOSTILES</small>`,"alert",3600),Le("rescue",.2),Z.shake=Math.max(Z.shake,.25),vs(),ca()}function q1(){const n=K.incident;if(!n)return;n.done=!0;const e=800+n.total*90;d.score+=e,qr(16),js(20),Gr(70+n.total*12),Gn(`<b>INCIDENT CLEARED</b><small>${n.title} · +${e} PTS BONUS</small>`,"good",3400),Le("clear",.1),$.ring(new R(d.pos.x,lt,d.pos.z),{color:"#67e8a0",from:1,to:9,dur:.7,y:.14}),$.pillar(d.pos,"#67e8a0",14,1.5,.6),K.incident=null,K.nextIncidentT=7,vs()}function Vh(){const n=Jv(2,3),e=De(0,Ve),t=["hydra","merc","chitauri","drone"];for(let i=0;i<n&&!(Et.length>=16);i++){const s=e+i/n*1.5+De(-.3,.3),r=De(24,36),o=ke(d.pos.x+Math.cos(s)*r,-qe+4,qe-4),a=ke(d.pos.z+Math.sin(s)*r,-qe+4,qe-4),l=Fh(o,a,0,7);as(l,d.pos)<14||Tc(Eh(t),l.x,l.z,{spawnT:De(.5,1.1)})}}function Y1(n){if(K.incident||(K.nextIncidentT-=n,K.nextIncidentT<=0&&Hh()),K.nextSpawnDelay-=n,K.nextSpawnDelay<=0){K.nextSpawnDelay=17+De(0,8);let e=0;for(const t of Et)!t.dead&&!t.incident&&e++;e<3&&Et.length<15&&Vh()}}function Wh(n){if(n.collected)return;n.collected=!0,n.group.visible=!1,d.caches++,d.score+=300,qr(8),js(12),Gr(40),Le("pickup",.05);const e=new R(n.x,lt+1.2,n.z);$.burst(e,"#ffd66b",18,{speed:7,up:3,size:.28,life:.6}),$.ring(new R(n.x,lt,n.z),{color:"#ffd66b",from:.5,to:3.6,dur:.5,y:.1}),$.pillar(new R(n.x,lt,n.z),"#ffd66b",7,.7,.5);const t=Bn.caches.length;d.caches>=t?(K.allCaches=!0,d.score+=5e3,Gr(300),js(d.maxHp),$.flash("#ffd66b",.28,400),Gn(`<b>ALL ${t} TECH CACHES RECOVERED</b><small>STARK PROTOCOL COMPLETE · +5000 PTS</small>`,"good",4200),Le("levelup")):Gn(`<b>TECH CACHE ${d.caches} / ${t}</b><small>+300 PTS · +40 XP · SUIT PATCHED</small>`,"",2e3),vs()}function K1(){if(d.dead>0)return;const n=d.pos.x,e=d.pos.y,t=d.pos.z;for(const i of Bn.caches)i.collected||Math.abs(i.x-n)>2.3||Math.abs(i.z-t)>2.3||Math.hypot(i.x-n,i.z-t)<2.15&&Math.abs(e-lt)<3.4&&Wh(i)}function $1(n){O1(n),B1(n),v1(n),S1(n),Y1(n),K1(),X1(),G1(n),$.update(n),Bn.update(n,kt.position,d.pos),H1(n)}let xf=0,vf=!1;function Z1(n){if(vf)return;xf+=n;const e=ke(xf/1.6,0,1);W.loaderFill&&(W.loaderFill.style.width=`${Math.round(Vi(e)*100)}%`);let t="INITIALIZING NEW YORK…";e>1||e>.85?t="AVENGERS ASSEMBLE":e>.6?t="SYNCING CITY GRID…":e>.3&&(t="CALIBRATING HERO SUITS…"),gt(W.loaderSub,t),e>=1&&(vf=!0,K.loadDone=!0,W.loader?.classList.add("done"),setTimeout(()=>{W.loader&&(W.loader.style.display="none")},700))}let ta=performance.now();function Xh(n){requestAnimationFrame(Xh);let e=(n-ta)/1e3;ta=n,e>0||(e=.016),Z1(e);const t=Math.min(e,.05);K.mode==="playing"&&!K.rosterOpen?(K.time+=t,$1(t)):K.mode==="menu"?(K.menuT+=t,la(d.model,t,{move:0}),Gh(t,!1),Bn.update(t,kt.position,d.pos),$.update(t)):Bn.update(t*.35,kt.position,d.pos),_n.render(zt,kt)}function J1(){const n=window.innerWidth,e=window.innerHeight;_n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),_n.setSize(n,e),kt.aspect=n/e,kt.updateProjectionMatrix(),ca()}function Q1(){try{localStorage.getItem("avengers_world_muted")==="1"&&Sn.setMuted(!0)}catch{}W1(),r1(),bc(),f1(),lr(),ua(),Ih(),vs(),window.addEventListener("resize",J1),document.addEventListener("visibilitychange",()=>{ta=performance.now()}),document.fonts?.ready&&document.fonts.ready.then(()=>{try{Bn.refreshBillboards()}catch{}}),requestAnimationFrame(n=>{ta=n,requestAnimationFrame(Xh)})}new URLSearchParams(location.search).has("debug")&&(window.__avengers={state:K,player:d,enemies:Et,projectiles:Ki,cam:Z,world:Bn,startGame:jo,resetRun:wc,switchHero:Ui,spawnEnemy:Tc,spawnAmbientSquad:Vh,startIncident:Hh,clearEnemies:Lh,tryAbility:_i,tryAttack:Hr,toggleFlight:Zl,tryJump:Jl,tryDodge:Ql,hurtPlayer:Rc,addUlt:qr,damageEnemy:xs,killEnemy:Oh,collectCache:Wh,gainXP:Gr,openRoster:Os,closeRoster:Xl,deployFromRoster:ql,pauseGame:ko,resumeGame:Yl,quitToTitle:Ph,HERO_ORDER:Qn,HEROES:kn});Q1();
