var A_=Object.defineProperty;var C_=(s,t,e)=>t in s?A_(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var zt=(s,t,e)=>C_(s,typeof t!="symbol"?t+"":t,e);var em=0,mf=1,im=2;var Ar=1,nm=2,Eo=3,nr=0,Ri=1,yn=2,Cr=0,Ao=1,Fa=2,gf=3,_f=4,sm=5;var Rr=100,rm=101,om=102,am=103,lm=104,cm=200,hm=201,um=202,fm=203,vf=204,xf=205,dm=206,pm=207,mm=208,gm=209,_m=210,vm=211,xm=212,ym=213,Sm=214,ac=0,lc=1,cc=2,_o=3,hc=4,uc=5,fc=6,dc=7,yf=0,Mm=1,bm=2,rs=0,Sf=1,Mf=2,bf=3,Ua=4,wf=5,Tf=6,Ef=7;var Af=300,Pr=301,Co=302,Yc=303,Zc=304,pc=1e3,is=1001,mc=1002,yi=1003,wm=1004;var Oa=1005;var Si=1006,Jc=1007;var As=1008;var ki=1009,Cf=1010,Rf=1011,Ro=1012,$c=1013,Sn=1014,Un=1015,Mn=1016,Kc=1017,Qc=1018,Ir=1020,Pf=35902,If=35899,Lf=1021,Df=1022,bn=1023,Ms=1026,Cs=1027,jc=1028,th=1029,sr=1030,eh=1031;var ih=1033,Ba=33776,za=33777,ka=33778,Va=33779,nh=35840,sh=35841,rh=35842,oh=35843,ah=36196,lh=37492,ch=37496,hh=37488,uh=37489,Ga=37490,fh=37491,dh=37808,ph=37809,mh=37810,gh=37811,_h=37812,vh=37813,xh=37814,yh=37815,Sh=37816,Mh=37817,bh=37818,wh=37819,Th=37820,Eh=37821,Ah=36492,Ch=36494,Rh=36495,Ph=36283,Ih=36284,Ha=36285,Lh=36286;var ua=2300,gc=2301,rc=2302,rf=2303,of=2400,af=2401,lf=2402;var Tm=3200;var Dh=0,Em=1,Rs="",Ki="srgb",fa="srgb-linear",da="linear",be="srgb";var oc=7680;var Am=519,Cm=512,Rm=513,Pm=514,Nf=515,Im=516,Lm=517,Ff=518,Uf=519,Dm=35044;var Of="300 es",Dn=2e3,vo=2001;function R_(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function P_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function pa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nm(){let s=pa("canvas");return s.style.display="block",s}var bp={},xo=null;function Bf(...s){let t="THREE."+s.shift();xo?xo("log",t,...s):console.log(t,...s)}function Fm(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Xt(...s){s=Fm(s);let t="THREE."+s.shift();if(xo)xo("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Yt(...s){s=Fm(s);let t="THREE."+s.shift();if(xo)xo("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function la(...s){let t=s.join(" ");t in bp||(bp[t]=!0,Xt(...s))}function Um(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Om={[ac]:ac,[cc]:fc,[hc]:hc,[_o]:uc,[lc]:lc,[fc]:cc,[dc]:dc,[uc]:_o},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},Ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Du=Math.PI/180,_c=180/Math.PI;function Wa(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ui[s&255]+Ui[s>>8&255]+Ui[s>>16&255]+Ui[s>>24&255]+"-"+Ui[t&255]+Ui[t>>8&255]+"-"+Ui[t>>16&15|64]+Ui[t>>24&255]+"-"+Ui[e&63|128]+Ui[e>>8&255]+"-"+Ui[e>>16&255]+Ui[e>>24&255]+Ui[i&255]+Ui[i>>8&255]+Ui[i>>16&255]+Ui[i>>24&255]).toLowerCase()}function ce(s,t,e){return Math.max(t,Math.min(e,s))}function I_(s,t){return(s%t+t)%t}function Nu(s,t,e){return(1-e)*s+e*t}function Bm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function zf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L_(s,t){if(t.constructor===Float32Array)return s;let e=zf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function D_(s,t){if(t.constructor===Float32Array)return s;let e=zf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Xf=class Xf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xf.prototype.isVector2=!0;var Ut=Xf,je=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],f=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*_;m<0&&(f=-f,u=-u,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+_*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-a*u,t[e+2]=c*p+h*u+a*f-l*d,t[e+3]=h*p-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(r/2),f=l(i/2),u=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-n)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(n+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(n+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-n)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qf=class qf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=n+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fu.copy(this).projectOnVector(t),this.sub(Fu)}reflect(t){return this.sub(Fu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qf.prototype.isVector3=!0;var F=qf,Fu=new F,wp=new je,Yf=class Yf{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],_=n[0],m=n[3],g=n[6],x=n[1],M=n[4],y=n[7],w=n[2],T=n[5],v=n[8];return r[0]=o*_+a*x+l*w,r[3]=o*m+a*M+l*T,r[6]=o*g+a*y+l*v,r[1]=c*_+h*x+d*w,r[4]=c*m+h*M+d*T,r[7]=c*g+h*y+d*v,r[2]=f*_+u*x+p*w,r[5]=f*m+u*M+p*T,r[8]=f*g+u*y+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,p=e*d+i*f+n*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(n*c-h*i)*_,t[2]=(a*i-n*o)*_,t[3]=f*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return la("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uu.makeScale(t,e)),this}rotate(t){return la("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uu.makeRotation(-t)),this}translate(t,e){return la("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Yf.prototype.isMatrix3=!0;var Jt=Yf,Uu=new Jt,Tp=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N_(){let s={enabled:!0,workingColorSpace:fa,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(n.r=Ss(n.r),n.g=Ss(n.g),n.b=Ss(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(n.r=go(n.r),n.g=go(n.g),n.b=go(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Rs?da:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[fa]:{primaries:t,whitePoint:i,transfer:da,toXYZ:Tp,fromXYZ:Ep,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ki},outputColorSpaceConfig:{drawingBufferColorSpace:Ki}},[Ki]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Tp,fromXYZ:Ep,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ki}}}),s}var fe=N_();function Ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function go(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var eo,vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{eo===void 0&&(eo=pa("canvas")),eo.width=t.width,eo.height=t.height;let n=eo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=eo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ss(e[i]/255)*255):e[i]=Ss(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},F_=0,yo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=Wa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ou(n[o].image)):r.push(Ou(n[o]))}else r=Ou(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ou(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var U_=0,Bu=new F,ln=class s extends ns{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=is,n=is,r=Si,o=As,a=bn,l=ki,c=s.DEFAULT_ANISOTROPY,h=Rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=Wa(),this.name="",this.source=new yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bu).x}get height(){return this.source.getSize(Bu).y}get depth(){return this.source.getSize(Bu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pc:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pc:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Af;ln.DEFAULT_ANISOTROPY=1;var Zf=class Zf{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(u+1)/2,w=(g+1)/2,T=(h+f)/4,v=(d+_)/4,S=(p+m)/4;return M>y&&M>w?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=T/i,r=v/i):y>w?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=T/n,r=S/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=v/r,n=S/r),this.set(i,n,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zf.prototype.isVector4=!0;var ke=Zf,xc=class extends ns{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new yo(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends xc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ma=class extends ln{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=yi,this.minFilter=yi,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends ln{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=yi,this.minFilter=yi,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qc=class qc{constructor(t,e,i,n,r,o,a,l,c,h,d,f,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,d,f,u,p,_,m)}set(t,e,i,n,r,o,a,l,c,h,d,f,u,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/io.setFromMatrixColumn(t,0).length(),r=1/io.setFromMatrixColumn(t,1).length(),o=1/io.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,p=c*h,_=c*d;e[0]=f+_*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,p=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,p=a*h,_=a*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=p*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O_,t,B_)}lookAt(t,e,i){let n=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ws.crossVectors(i,_n),Ws.lengthSq()===0&&(Math.abs(i.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ws.crossVectors(i,_n)),Ws.normalize(),Ul.crossVectors(_n,Ws),n[0]=Ws.x,n[4]=Ul.x,n[8]=_n.x,n[1]=Ws.y,n[5]=Ul.y,n[9]=_n.y,n[2]=Ws.z,n[6]=Ul.z,n[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],_=i[6],m=i[10],g=i[14],x=i[3],M=i[7],y=i[11],w=i[15],T=n[0],v=n[4],S=n[8],P=n[12],A=n[1],O=n[5],N=n[9],J=n[13],D=n[2],Y=n[6],q=n[10],G=n[14],at=n[3],Q=n[7],L=n[11],ct=n[15];return r[0]=o*T+a*A+l*D+c*at,r[4]=o*v+a*O+l*Y+c*Q,r[8]=o*S+a*N+l*q+c*L,r[12]=o*P+a*J+l*G+c*ct,r[1]=h*T+d*A+f*D+u*at,r[5]=h*v+d*O+f*Y+u*Q,r[9]=h*S+d*N+f*q+u*L,r[13]=h*P+d*J+f*G+u*ct,r[2]=p*T+_*A+m*D+g*at,r[6]=p*v+_*O+m*Y+g*Q,r[10]=p*S+_*N+m*q+g*L,r[14]=p*P+_*J+m*G+g*ct,r[3]=x*T+M*A+y*D+w*at,r[7]=x*v+M*O+y*Y+w*Q,r[11]=x*S+M*N+y*q+w*L,r[15]=x*P+M*J+y*G+w*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],_=t[7],m=t[11],g=t[15],x=l*u-c*f,M=a*u-c*d,y=a*f-l*d,w=o*u-c*h,T=o*f-l*h,v=o*d-a*h;return e*(_*x-m*M+g*y)-i*(p*x-m*w+g*T)+n*(p*M-_*w+g*v)-r*(p*y-_*T+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],_=t[13],m=t[14],g=t[15],x=e*a-i*o,M=e*l-n*o,y=e*c-r*o,w=i*l-n*a,T=i*c-r*a,v=n*c-r*l,S=h*_-d*p,P=h*m-f*p,A=h*g-u*p,O=d*m-f*_,N=d*g-u*_,J=f*g-u*m,D=x*J-M*N+y*O+w*A-T*P+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/D;return t[0]=(a*J-l*N+c*O)*Y,t[1]=(n*N-i*J-r*O)*Y,t[2]=(_*v-m*T+g*w)*Y,t[3]=(f*T-d*v-u*w)*Y,t[4]=(l*A-o*J-c*P)*Y,t[5]=(e*J-n*A+r*P)*Y,t[6]=(m*y-p*v-g*M)*Y,t[7]=(h*v-f*y+u*M)*Y,t[8]=(o*N-a*A+c*S)*Y,t[9]=(i*A-e*N-r*S)*Y,t[10]=(p*T-_*y+g*x)*Y,t[11]=(d*y-h*T-u*x)*Y,t[12]=(a*P-o*O-l*S)*Y,t[13]=(e*O-i*P+n*S)*Y,t[14]=(_*M-p*w-m*x)*Y,t[15]=(h*w-d*M+f*x)*Y,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,p=r*d,_=o*h,m=o*d,g=a*d,x=l*c,M=l*h,y=l*d,w=i.x,T=i.y,v=i.z;return n[0]=(1-(_+g))*w,n[1]=(u+y)*w,n[2]=(p-M)*w,n[3]=0,n[4]=(u-y)*T,n[5]=(1-(f+g))*T,n[6]=(m+x)*T,n[7]=0,n[8]=(p+M)*v,n[9]=(m-x)*v,n[10]=(1-(f+_))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=io.set(n[0],n[1],n[2]).length(),a=io.set(n[4],n[5],n[6]).length(),l=io.set(n[8],n[9],n[10]).length();r<0&&(o=-o),qn.copy(this);let c=1/o,h=1/a,d=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,e.setFromRotationMatrix(qn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Dn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),f=(e+t)/(e-t),u=(i+n)/(i-n),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Dn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===vo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Dn,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),f=-(e+t)/(e-t),u=-(i+n)/(i-n),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Dn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===vo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};qc.prototype.isMatrix4=!0;var ve=qc,io=new F,qn=new ve,O_=new F(0,0,0),B_=new F(1,1,1),Ws=new F,Ul=new F,_n=new F,Ap=new ve,Cp=new je,bs=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],f=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ap.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ap,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cp.setFromEuler(this),this.setFromQuaternion(Cp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bs.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},z_=0,Rp=new F,no=new je,gs=new ve,Ol=new F,ia=new F,k_=new F,V_=new je,Pp=new F(1,0,0),Ip=new F(0,1,0),Lp=new F(0,0,1),Dp={type:"added"},G_={type:"removed"},so={type:"childadded",child:null},zu={type:"childremoved",child:null},ti=class s extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z_++}),this.uuid=Wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new bs,i=new je,n=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new Jt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return no.setFromAxisAngle(t,e),this.quaternion.multiply(no),this}rotateOnWorldAxis(t,e){return no.setFromAxisAngle(t,e),this.quaternion.premultiply(no),this}rotateX(t){return this.rotateOnAxis(Pp,t)}rotateY(t){return this.rotateOnAxis(Ip,t)}rotateZ(t){return this.rotateOnAxis(Lp,t)}translateOnAxis(t,e){return Rp.copy(t).applyQuaternion(this.quaternion),this.position.add(Rp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pp,t)}translateY(t){return this.translateOnAxis(Ip,t)}translateZ(t){return this.translateOnAxis(Lp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ol.copy(t):Ol.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(ia,Ol,this.up):gs.lookAt(Ol,ia,this.up),this.quaternion.setFromRotationMatrix(gs),n&&(gs.extractRotation(n.matrixWorld),no.setFromRotationMatrix(gs),this.quaternion.premultiply(no.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dp),so.child=t,this.dispatchEvent(so),so.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(G_),zu.child=t,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gs.multiply(t.parent.matrixWorld)),t.applyMatrix4(gs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dp),so.child=t,this.dispatchEvent(so),so.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,k_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,V_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ti.DEFAULT_UP=new F(0,1,0);ti.DEFAULT_MATRIX_AUTO_UPDATE=!0;ti.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},H_={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H_)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xs={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function ku(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ki){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=I_(t,1),e=ce(e,0,1),i=ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ku(o,r,t+1/3),this.g=ku(o,r,t),this.b=ku(o,r,t-1/3)}return fe.colorSpaceToWorking(this,n),this}setStyle(t,e=Ki){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ki){let i=zm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=go(t.r),this.g=go(t.g),this.b=go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ki){return fe.workingToColorSpace(Oi.copy(this),t),Math.round(ce(Oi.r*255,0,255))*65536+Math.round(ce(Oi.g*255,0,255))*256+Math.round(ce(Oi.b*255,0,255))}getHexString(t=Ki){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Oi.copy(this),e);let i=Oi.r,n=Oi.g,r=Oi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Oi.copy(this),e),t.r=Oi.r,t.g=Oi.g,t.b=Oi.b,t}getStyle(t=Ki){fe.workingToColorSpace(Oi.copy(this),t);let e=Oi.r,i=Oi.g,n=Oi.b;return t!==Ki?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Xs),this.setHSL(Xs.h+t,Xs.s+e,Xs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Xs),t.getHSL(Bl);let i=Nu(Xs.h,Bl.h,e),n=Nu(Xs.s,Bl.s,e),r=Nu(Xs.l,Bl.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oi=new qt;qt.NAMES=zm;var ga=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new F,_s=new F,Vu=new F,vs=new F,ro=new F,oo=new F,Np=new F,Gu=new F,Hu=new F,Wu=new F,Xu=new ke,qu=new ke,Yu=new ke,Js=class s{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Yn.subVectors(t,e),n.cross(Yn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Yn.subVectors(n,e),_s.subVectors(i,e),Vu.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(_s),l=Yn.dot(Vu),c=_s.dot(_s),h=_s.dot(Vu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(o,vs.y),l.addScaledVector(a,vs.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return Xu.setScalar(0),qu.setScalar(0),Yu.setScalar(0),Xu.fromBufferAttribute(t,e),qu.fromBufferAttribute(t,i),Yu.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(Xu,r.x),o.addScaledVector(qu,r.y),o.addScaledVector(Yu,r.z),o}static isFrontFacing(t,e,i,n){return Yn.subVectors(i,e),_s.subVectors(t,e),Yn.cross(_s).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Yn.cross(_s).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;ro.subVectors(n,i),oo.subVectors(r,i),Gu.subVectors(t,i);let l=ro.dot(Gu),c=oo.dot(Gu);if(l<=0&&c<=0)return e.copy(i);Hu.subVectors(t,n);let h=ro.dot(Hu),d=oo.dot(Hu);if(h>=0&&d<=h)return e.copy(n);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ro,o);Wu.subVectors(t,r);let u=ro.dot(Wu),p=oo.dot(Wu);if(p>=0&&u<=p)return e.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(oo,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return Np.subVectors(r,n),a=(d-h)/(d-h+(u-p)),e.copy(n).addScaledVector(Np,a);let g=1/(m+_+f);return o=_*g,a=f*g,e.copy(i).addScaledVector(ro,o).addScaledVector(oo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ss=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(t.matrixWorld),this.union(zl)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(na),kl.subVectors(this.max,na),ao.subVectors(t.a,na),lo.subVectors(t.b,na),co.subVectors(t.c,na),qs.subVectors(lo,ao),Ys.subVectors(co,lo),Sr.subVectors(ao,co);let e=[0,-qs.z,qs.y,0,-Ys.z,Ys.y,0,-Sr.z,Sr.y,qs.z,0,-qs.x,Ys.z,0,-Ys.x,Sr.z,0,-Sr.x,-qs.y,qs.x,0,-Ys.y,Ys.x,0,-Sr.y,Sr.x,0];return!Zu(e,ao,lo,co,kl)||(e=[1,0,0,0,1,0,0,0,1],!Zu(e,ao,lo,co,kl))?!1:(Vl.crossVectors(qs,Ys),e=[Vl.x,Vl.y,Vl.z],Zu(e,ao,lo,co,kl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new F,new F,new F,new F,new F,new F,new F,new F],Zn=new F,zl=new ss,ao=new F,lo=new F,co=new F,qs=new F,Ys=new F,Sr=new F,na=new F,kl=new F,Vl=new F,Mr=new F;function Zu(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Mr.fromArray(s,r);let a=n.x*Math.abs(Mr.x)+n.y*Math.abs(Mr.y)+n.z*Math.abs(Mr.z),l=t.dot(Mr),c=e.dot(Mr),h=i.dot(Mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var oi=new F,Gl=new Ut,W_=0,zi=class extends ns{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dm,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?zf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gl.fromBufferAttribute(this,e),Gl.applyMatrix3(t),this.setXY(e,Gl.x,Gl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix3(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyMatrix4(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.applyNormalMatrix(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)oi.fromBufferAttribute(this,e),oi.transformDirection(t),this.setXYZ(e,oi.x,oi.y,oi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):L_(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):D_(t,this.array)}};var _a=class extends zi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var va=class extends zi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ze=class extends zi{constructor(t,e,i){super(new Float32Array(t),e,i)}},X_=new ss,sa=new F,Ju=new F,ws=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X_.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(sa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ju.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(Ju)),this.expandByPoint(sa.copy(t.center).sub(Ju))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},q_=0,Ln=new ve,$u=new ti,ho=new F,vn=new ss,ra=new ss,vi=new F,Ei=class s extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q_++}),this.uuid=Wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(R_(t)?va:_a)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,i){return Ln.makeTranslation(t,e,i),this.applyMatrix4(Ln),this}scale(t,e,i){return Ln.makeScale(t,e,i),this.applyMatrix4(Ln),this}lookAt(t){return $u.lookAt(t),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(vn.min,ra.min),vn.expandByPoint(vi),vi.addVectors(vn.max,ra.max),vn.expandByPoint(vi)):(vn.expandByPoint(ra.min),vn.expandByPoint(ra.max))}vn.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)vi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(vi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)vi.fromBufferAttribute(a,c),l&&(ho.fromBufferAttribute(t,c),vi.add(ho)),n=Math.max(n,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new F,l[P]=new F;let h=new F,d=new F,f=new F,u=new Ut,p=new Ut,_=new Ut,m=new F,g=new F;function x(P,A,O){c[P]=c[A]=c[O]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,O),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,O),d.sub(h),f.sub(h),p.sub(u),_.sub(u);let N=1/(p.x*_.y-_.x*p.y);isFinite(N)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(N),a[P].add(m),a[A].add(m),a[O].add(m),l[P].add(g),l[A].add(g),l[O].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,A=M.length;P<A;++P){let O=M[P],N=O.start,J=O.count;for(let D=N,Y=N+J;D<Y;D+=3)x(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new F,w=new F,T=new F,v=new F;function S(P){T.fromBufferAttribute(n,P),v.copy(T);let A=a[P];y.copy(A),y.sub(T.multiplyScalar(T.dot(A))).normalize(),w.crossVectors(v,A);let N=w.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,N)}for(let P=0,A=i.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new zi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let n=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,d=new F;if(t)for(let f=0,u=t.count;f<u;f+=3){let p=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)vi.fromBufferAttribute(t,e),vi.normalize(),t.setXYZ(e,vi.x,vi.y,vi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new zi(f,h,d)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ku=new F,Y_=new F,Z_=new Jt,Jn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ku.subVectors(i,e).cross(Y_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ku),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Z_.getNormalMatrix(t),n=this.coplanarPoint(Ku).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},J_=0,Ts=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J_++}),this.uuid=Wa(),this.name="",this.type="Material",this.blending=Ao,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vf,this.blendDst=xf,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=_o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ys=new F,Qu=new F,Hl=new F,Wl=new F,bo=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ys.copy(this.origin).addScaledVector(this.direction,e),ys.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Qu.copy(t).add(e).multiplyScalar(.5),Hl.copy(e).sub(t).normalize(),Wl.copy(this.origin).sub(Qu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Hl),a=Wl.dot(this.direction),l=-Wl.dot(Hl),c=Wl.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Qu).addScaledVector(Hl,f),u}intersectSphere(t,e){if(t.radius<0)return null;ys.subVectors(t.center,this.origin);let i=ys.dot(this.direction),n=ys.dot(ys)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ys)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=i.x-o.x,x=i.y-o.y,M=i.z-o.z,y=Math.abs(l),w=Math.abs(c),T=Math.abs(h),v,S,P,A,O,N,J,D,Y,q,G,at;if(y>=w&&y>=T?(P=l,N=d,Y=p,at=g,l>=0?(v=c,S=h,A=f,O=u,J=_,D=m,q=x,G=M):(v=h,S=c,A=u,O=f,J=m,D=_,q=M,G=x)):w>=T?(P=c,N=f,Y=_,at=x,c>=0?(v=h,S=l,A=u,O=d,J=m,D=p,q=M,G=g):(v=l,S=h,A=d,O=u,J=p,D=m,q=g,G=M)):(P=h,N=u,Y=m,at=M,h>=0?(v=l,S=c,A=d,O=f,J=p,D=_,q=g,G=x):(v=c,S=l,A=f,O=d,J=_,D=p,q=x,G=g)),P===0)return null;let Q=v/P,L=S/P,ct=1/P,vt=A-Q*N,St=O-L*N,it=J-Q*Y,mt=D-L*Y,Mt=q-Q*at,gt=G-L*at,xt=Mt*mt-gt*it,Ct=vt*gt-St*Mt,Ht=it*St-mt*vt;if(n){if(xt<0||Ct<0||Ht<0)return null}else if((xt<0||Ct<0||Ht<0)&&(xt>0||Ct>0||Ht>0))return null;let wt=xt+Ct+Ht;if(wt===0)return null;let Wt=ct*(xt*N+Ct*Y+Ht*at);return(wt>0?Wt<0:Wt>0)?null:this.at(Wt/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sc=class extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=yf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fp=new ve,br=new bo,Xl=new ws,Up=new F,ql=new F,Yl=new F,Zl=new F,ju=new F,Jl=new F,Op=new F,$l=new F,de=class extends ti{constructor(t=new Ei,e=new Sc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Jl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ju.fromBufferAttribute(d,t),o?Jl.addScaledVector(ju,h):Jl.addScaledVector(ju.sub(e),h))}e.add(Jl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(r),br.copy(t.ray).recast(t.near),!(Xl.containsPoint(br.origin)===!1&&(br.intersectSphere(Xl,Up)===null||br.origin.distanceToSquared(Up)>(t.far-t.near)**2))&&(Fp.copy(r).invert(),br.copy(t.ray).applyMatrix4(Fp),!(i.boundingBox!==null&&br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,br)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,u.start),M=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,w=M;y<w;y+=3){let T=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);n=Kl(this,g,t,i,c,h,d,T,v,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let x=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);n=Kl(this,o,t,i,c,h,d,x,M,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,u.start),M=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,w=M;y<w;y+=3){let T=y,v=y+1,S=y+2;n=Kl(this,g,t,i,c,h,d,T,v,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let x=m,M=m+1,y=m+2;n=Kl(this,o,t,i,c,h,d,x,M,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function $_(s,t,e,i,n,r,o,a){let l;if(t.side===Ri?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===nr,a),l===null)return null;$l.copy(a),$l.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo($l);return c<e.near||c>e.far?null:{distance:c,point:$l.clone(),object:s}}function Kl(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,ql),s.getVertexPosition(l,Yl),s.getVertexPosition(c,Zl);let h=$_(s,t,e,i,ql,Yl,Zl,Op);if(h){let d=new F;Js.getBarycoord(Op,ql,Yl,Zl,d),n&&(h.uv=Js.getInterpolatedAttribute(n,a,l,c,d,new Ut)),r&&(h.uv1=Js.getInterpolatedAttribute(r,a,l,c,d,new Ut)),o&&(h.normal=Js.getInterpolatedAttribute(o,a,l,c,d,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Js.getNormal(ql,Yl,Zl,f.normal),h.face=f,h.barycoord=d}return h}var xa=class extends ln{constructor(t=null,e=1,i=1,n,r,o,a,l,c=yi,h=yi,d,f){super(null,o,a,l,c,h,n,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends zi{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},uo=new ve,Bp=new ve,Ql=[],zp=new ss,K_=new ve,oa=new de,aa=new ws,ya=class extends de{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,K_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,uo),zp.copy(t.boundingBox).applyMatrix4(uo),this.boundingBox.union(zp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,uo),aa.copy(t.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),t.ray.intersectsSphere(aa)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,uo),Bp.multiplyMatrices(i,uo),oa.matrixWorld=Bp,oa.raycast(t,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,e.push(l)}Ql.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new xa(new Float32Array(n*this.count),n,this.count,jc,Un));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wr=new ws,Q_=new Ut(.5,.5),jl=new F,Qs=class{constructor(t=new Jn,e=new Jn,i=new Jn,n=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Dn,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],M=r[13],y=r[14],w=r[15];if(n[0].setComponents(c-o,u-h,g-p,w-x).normalize(),n[1].setComponents(c+o,u+h,g+p,w+x).normalize(),n[2].setComponents(c+a,u+d,g+_,w+M).normalize(),n[3].setComponents(c-a,u-d,g-_,w-M).normalize(),i)n[4].setComponents(l,f,m,y).normalize(),n[5].setComponents(c-l,u-f,g-m,w-y).normalize();else if(n[4].setComponents(c-l,u-f,g-m,w-y).normalize(),e===Dn)n[5].setComponents(c+l,u+f,g+m,w+y).normalize();else if(e===vo)n[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=Q_.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(jl.x=n.normal.x>0?t.max.x:t.min.x,jl.y=n.normal.y>0?t.max.y:t.min.y,jl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(jl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kp=new ve,Mc=class s{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];kp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Qs),i[n].setFromProjectionMatrix(kp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Qs),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var bc=class extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vp=new ve,cf=new bo,tc=new ws,ec=new F,Sa=class extends ti{constructor(t=new Ei,e=new bc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(n),tc.radius+=r,t.ray.intersectsSphere(tc)===!1)return;Vp.copy(n).invert(),cf.copy(t.ray).applyMatrix4(Vp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=f,_=u;p<_;p++){let m=c.getX(p);ec.fromBufferAttribute(d,m),Gp(ec,m,l,n,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,_=u;p<_;p++)ec.fromBufferAttribute(d,p),Gp(ec,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gp(s,t,e,i,n,r,o){let a=cf.distanceSqToPoint(s);if(a<e){let l=new F;cf.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ma=class extends ln{constructor(t=[],e=Pr,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var $n=class extends ln{constructor(t,e,i=Sn,n,r,o,a=yi,l=yi,c,h=Ms,d=1){if(h!==Ms&&h!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ba=class extends $n{constructor(t,e=Sn,i=Pr,n,r,o=yi,a=yi,l,c=Ms){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wa=class extends ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ai=class s extends Ei{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function p(_,m,g,x,M,y,w,T,v,S,P){let A=y/v,O=w/S,N=y/2,J=w/2,D=T/2,Y=v+1,q=S+1,G=0,at=0,Q=new F;for(let L=0;L<q;L++){let ct=L*O-J;for(let vt=0;vt<Y;vt++){let St=vt*A-N;Q[_]=St*x,Q[m]=ct*M,Q[g]=D,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[g]=T>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(vt/v),d.push(1-L/S),G+=1}}for(let L=0;L<S;L++)for(let ct=0;ct<v;ct++){let vt=f+ct+Y*L,St=f+ct+Y*(L+1),it=f+(ct+1)+Y*(L+1),mt=f+(ct+1)+Y*L;l.push(vt,St,mt),l.push(St,it,mt),at+=6}a.addGroup(u,at,P),u+=at,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Kn=class s extends Ei{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,_=[],m=i/2,g=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(u,2));function x(){let y=new F,w=new F,T=0,v=(e-t)/i;for(let S=0;S<=r;S++){let P=[],A=S/r,O=A*(e-t)+t;for(let N=0;N<=n;N++){let J=N/n,D=J*l+a,Y=Math.sin(D),q=Math.cos(D);w.x=O*Y,w.y=-A*i+m,w.z=O*q,d.push(w.x,w.y,w.z),y.set(Y,v,q).normalize(),f.push(y.x,y.y,y.z),u.push(J,1-A),P.push(p++)}_.push(P)}for(let S=0;S<n;S++)for(let P=0;P<r;P++){let A=_[P][S],O=_[P+1][S],N=_[P+1][S+1],J=_[P][S+1];(t>0||P!==0)&&(h.push(A,O,J),T+=3),(e>0||P!==r-1)&&(h.push(O,N,J),T+=3)}c.addGroup(g,T,0),g+=T}function M(y){let w=p,T=new Ut,v=new F,S=0,P=y===!0?t:e,A=y===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,m*A,0),f.push(0,A,0),u.push(.5,.5),p++;let O=p;for(let N=0;N<=n;N++){let D=N/n*l+a,Y=Math.cos(D),q=Math.sin(D);v.x=P*q,v.y=m*A,v.z=P*Y,d.push(v.x,v.y,v.z),f.push(0,A,0),T.x=Y*.5+.5,T.y=q*.5*A+.5,u.push(T.x,T.y),p++}for(let N=0;N<n;N++){let J=w+N,D=O+N;y===!0?h.push(D,D+1,J):h.push(D+1,D,J),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var wc=class s extends Ei{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new F,y=new F,w=new F;for(let T=0;T<e.length;T+=3)u(e[T+0],M),u(e[T+1],y),u(e[T+2],w),l(M,y,w,x)}function l(x,M,y,w){let T=w+1,v=[];for(let S=0;S<=T;S++){v[S]=[];let P=x.clone().lerp(y,S/T),A=M.clone().lerp(y,S/T),O=T-S;for(let N=0;N<=O;N++)N===0&&S===T?v[S][N]=P:v[S][N]=P.clone().lerp(A,N/O)}for(let S=0;S<T;S++)for(let P=0;P<2*(T-S)-1;P++){let A=Math.floor(P/2);P%2===0?(f(v[S][A+1]),f(v[S+1][A]),f(v[S][A])):(f(v[S][A+1]),f(v[S+1][A+1]),f(v[S+1][A]))}}function c(x){let M=new F;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let x=new F;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=m(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(y,1-w)}p(),d()}function d(){for(let x=0;x<o.length;x+=6){let M=o[x+0],y=o[x+2],w=o[x+4],T=Math.max(M,y,w),v=Math.min(M,y,w);T>.9&&v<.1&&(M<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,M){let y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let x=new F,M=new F,y=new F,w=new F,T=new Ut,v=new Ut,S=new Ut;for(let P=0,A=0;P<r.length;P+=9,A+=6){x.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),T.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),w.copy(x).add(M).add(y).divideScalar(3);let O=m(w);_(T,A+0,x,O),_(v,A+2,M,O),_(S,A+4,y,O)}}function _(x,M,y,w){w<0&&x.x===1&&(o[M]=x.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,u=(o-h)/f;return(n+u)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,n=[],r=[],o=[],a=new F,l=new ve;for(let u=0;u<=t;u++){let p=u/t;n[u]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(n[u-1],n[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ce(n[u-1].dot(n[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(n[u],r[u])}if(e===!0){let u=Math.acos(ce(r[0].dot(r[t]),-1,1));u/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],u*p)),o[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ta=class extends Nn{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends Ta{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kf(){let s=0,t=0,e=0,i=0;function n(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){n(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,n(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}var Hp=new F,Wp=new F,tf=new kf,ef=new kf,nf=new kf,Fn=class extends Nn{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new F){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%r]:(Wp.subVectors(n[0],n[1]).add(n[0]),c=Wp);let d=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Hp.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Hp),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),tf.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,_,m),ef.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,_,m),nf.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(tf.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),ef.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),nf.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(tf.calc(l),ef.calc(l),nf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new F().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xp(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,l=s*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*s+e}function j_(s,t){let e=1-s;return e*e*t}function tv(s,t){return 2*(1-s)*s*t}function ev(s,t){return s*s*t}function ca(s,t,e,i){return j_(s,t)+tv(s,e)+ev(s,i)}function iv(s,t){let e=1-s;return e*e*e*t}function nv(s,t){let e=1-s;return 3*e*e*s*t}function sv(s,t){return 3*(1-s)*s*s*t}function rv(s,t){return s*s*s*t}function ha(s,t,e,i,n){return iv(s,t)+nv(s,e)+sv(s,i)+rv(s,n)}var Ec=class extends Nn{constructor(t=new Ut,e=new Ut,i=new Ut,n=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new Ut){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ha(t,n.x,r.x,o.x,a.x),ha(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ac=class extends Nn{constructor(t=new F,e=new F,i=new F,n=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new F){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ha(t,n.x,r.x,o.x,a.x),ha(t,n.y,r.y,o.y,a.y),ha(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends Nn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends Nn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends Nn{constructor(t=new Ut,e=new Ut,i=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ut){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(ca(t,n.x,r.x,o.x),ca(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Nn{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(ca(t,n.x,r.x,o.x),ca(t,n.y,r.y,o.y),ca(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(Xp(a,l.x,c.x,h.x,d.x),Xp(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new Ut().fromArray(n))}return this}},ov=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Fn,CubicBezierCurve:Ec,CubicBezierCurve3:Ac,EllipseCurve:Ta,LineCurve:Cc,LineCurve3:Rc,QuadraticBezierCurve:Pc,QuadraticBezierCurve3:Ea,SplineCurve:Ic});var Aa=class s extends wc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Es=class s extends Ei{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,f=e/l,u=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*f-o;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let M=x+c*g,y=x+c*(g+1),w=x+1+c*(g+1),T=x+1+c*g;u.push(M,y,T),u.push(y,w,T)}this.setIndex(u),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Tr=class s extends Ei{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new F,f=new F,u=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let x=[],M=g/i,y=o+M*a,w=t*Math.cos(y),T=Math.sqrt(t*t-w*w),v=0;g===0&&o===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let P=S/e,A=n+P*r;d.x=-T*Math.cos(A),d.y=w,d.z=T*Math.sin(A),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(P+v,1-M),x.push(c++)}h.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let M=h[g][x+1],y=h[g][x],w=h[g+1][x],T=h[g+1][x+1];(g!==0||o>0)&&u.push(M,y,T),(g!==i-1||l<Math.PI)&&u.push(y,w,T)}this.setIndex(u),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(_,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var js=class s extends Ei{constructor(t=new Ea(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Ut,h=new F,d=[],f=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(u,2));function _(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),x(),g()}function m(M){h=t.getPointAt(M/e,h);let y=o.normals[M],w=o.binormals[M];for(let T=0;T<=n;T++){let v=T/n*Math.PI*2,S=Math.sin(v),P=-Math.cos(v);l.x=P*y.x+S*w.x,l.y=P*y.y+S*w.y,l.z=P*y.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=n;y++){let w=(n+1)*(M-1)+(y-1),T=(n+1)*M+(y-1),v=(n+1)*M+y,S=(n+1)*(M-1)+y;p.push(w,T,S),p.push(T,v,S)}}function x(){for(let M=0;M<=e;M++)for(let y=0;y<=n;y++)c.x=M/e,c.y=y/n,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ov[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Lr(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(qp(n))n.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(qp(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Vi(s){let t={};for(let e=0;e<s.length;e++){let i=Lr(s[e]);for(let n in i)t[n]=i[n]}return t}function qp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function av(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Vf(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var km={clone:Lr,merge:Vi},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=av(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"v3":this.uniforms[i].value=new F().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ke().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Jt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Lc=class extends Ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},De=class extends Ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Dc=class extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Nc=class extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ic(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var tr=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends tr{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:of,endingEnd:of}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case af:r=t,a=2*e-i;break;case lf:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case af:o=t,l=2*i-e;break;case lf:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-e)/(n-e),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-u)*m+(1.5+u)*_+.5*p,y=u*m-u*_;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+x*o[c+w]+M*o[l+w]+y*o[d+w];return r}},Uc=class extends tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Oc=class extends tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Bc=class extends tr{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let f=a*2,u=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=u*f+p*2,x=d[g],M=d[g+1],y=t*f+p*2,w=h[y],T=h[y+1],v=uv(i,e,x,w,n);r[p]=Vm(v,_,M,T,m)}return r}};function Vm(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function hv(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function uv(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=Vm(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=hv(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fo(e,this.TimeBufferType),this.values=fo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fo(t.times,Array),values:fo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ic(t.settings)&&(i.settings={inTangents:fo(t.settings.inTangents,Array),outTangents:fo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Bc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ua:e=this.InterpolantFactoryMethodDiscrete;break;case gc:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break;case rf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return rf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ic(this.settings)&&(Yp(this.settings.inTangents,t),Yp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ic(this.settings)&&(Zp(this.settings.inTangents,t),Zp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Yt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&P_(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let _=e[d+p];if(_!==e[f+p]||_!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ic(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Yp(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Zp(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=gc;var er=class extends xn{constructor(t,e,i){super(t,e,i)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=ua;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends xn{constructor(t,e,i,n){super(t,e,i,n)}};zc.prototype.ValueTypeName="color";var kc=class extends xn{constructor(t,e,i,n){super(t,e,i,n)}};kc.prototype.ValueTypeName="number";var Vc=class extends tr{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)je.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ca=class extends xn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends xn{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ua;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends xn{constructor(t,e,i,n){super(t,e,i,n)}};Gc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gm=new Hc,Wc=class{constructor(t){this.manager=t!==void 0?t:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends ti{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ra=class extends wo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sf=new ve,Jp=new F,$p=new F,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=ki,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jp),$p.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($p),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){sf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===vo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(sf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nc=new F,sc=new je,es=new F,Er=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nc,sc,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,sc,es.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(nc,sc,es),es.x===1&&es.y===1&&es.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,sc,es.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zs=new F,Kp=new Ut,Qp=new Ut,Bi=class extends Er{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_c*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Du*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _c*2*Math.atan(Math.tan(Du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z)}getViewSize(t,e){return this.getViewBounds(t,Kp,Qp),e.subVectors(Qp,Kp)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Du*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hf=class extends Pa{constructor(){super(new Bi(90,1,.5,500)),this.isPointLightShadow=!0}},Ia=class extends wo{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new hf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},La=class extends Er{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uf=class extends Pa{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.shadow=new uf}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var po=-90,mo=1,To=class extends ti{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Bi(po,mo,t,e);n.layers=this.layers,this.add(n);let r=new Bi(po,mo,t,e);r.layers=this.layers,this.add(r);let o=new Bi(po,mo,t,e);o.layers=this.layers,this.add(o);let a=new Bi(po,mo,t,e);a.layers=this.layers,this.add(a);let l=new Bi(po,mo,t,e);l.layers=this.layers,this.add(l);let c=new Bi(po,mo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Xc=class extends Bi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gf="\\[\\]\\.:\\/",fv=new RegExp("["+Gf+"]","g"),Hf="[^"+Gf+"]",dv="[^"+Gf.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Hf),mv=/(WCOD+)?/.source.replace("WCOD",dv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hf),_v=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hf),vv=new RegExp("^"+pv+mv+gv+_v+"$"),xv=["material","materials","bones","map"],ff=class{constructor(t,e,i){let n=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fv,"")}static parseTrackName(t){let e=vv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);xv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=ff;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ew=new Float32Array(1);var jp=new ve,Na=class{constructor(t,e,i=0,n=1/0){this.ray=new bo(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new So,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jp),this}intersectObject(t,e=!0,i=[]){return df(t,this,i,e),i.sort(tm),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)df(t[n],this,i,e);return i.sort(tm),i}};function tm(s,t){return s.distance-t.distance}function df(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)df(r[o],t,e,!0)}}var Jf=class Jf{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Jf.prototype.isMatrix2=!0;var pf=Jf;function Wf(s,t,e,i){let n=yv(i);switch(e){case Lf:return s*t;case jc:return s*t/n.components*n.byteLength;case th:return s*t/n.components*n.byteLength;case sr:return s*t*2/n.components*n.byteLength;case eh:return s*t*2/n.components*n.byteLength;case Df:return s*t*3/n.components*n.byteLength;case bn:return s*t*4/n.components*n.byteLength;case ih:return s*t*4/n.components*n.byteLength;case Ba:case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ka:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sh:case oh:return Math.max(s,16)*Math.max(t,8)/4;case nh:case rh:return Math.max(s,8)*Math.max(t,8)/2;case ah:case lh:case hh:case uh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ch:case Ga:case fh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _h:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case vh:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ah:case Ch:case Rh:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ph:case Ih:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ha:case Lh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yv(s){switch(s){case ki:case Cf:return{byteLength:1,components:1};case Ro:case Rf:case Mn:return{byteLength:2,components:1};case Kc:case Qc:return{byteLength:2,components:4};case Sn:case $c:case Un:return{byteLength:4,components:1};case Pf:case If:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function h0(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mv(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],_=d[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let _=d[u];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Av=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rv=`#ifdef USE_AOMAP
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
#endif`,Pv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ov=`#ifdef USE_BUMPMAP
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qv=`#define PI 3.141592653589793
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
} // validated`,Yv=`vec3 transformedNormal = objectNormal;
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
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",jv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ax=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cx=`#ifdef USE_GRADIENTMAP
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
}`,hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,yx=`uniform sampler2D dfgLUT;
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
}`,Sx=`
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Px=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lx=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ox=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Xx=`#ifdef USE_NORMALMAP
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
#endif`,qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ay=`float getShadowMask() {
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
}`,ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,hy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,my=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#ifdef USE_TRANSMISSION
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,My=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,by=`uniform sampler2D t2D;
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
}`,wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform float backgroundBlurriness;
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`#include <common>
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
}`,Ry=`#if DEPTH_PACKING == 3200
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
}`,Py=`#define DISTANCE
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
}`,Iy=`#define DISTANCE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Uy=`#include <common>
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#define LAMBERT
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
}`,zy=`#define LAMBERT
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
}`,ky=`#define MATCAP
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
}`,Vy=`#define MATCAP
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
}`,Gy=`#define NORMAL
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
}`,Hy=`#define NORMAL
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
}`,Wy=`#define PHONG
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
}`,Xy=`#define PHONG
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
}`,qy=`#define STANDARD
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
}`,Yy=`#define STANDARD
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
}`,Zy=`#define TOON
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
}`,Jy=`#define TOON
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
}`,$y=`uniform float size;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,jy=`uniform vec3 color;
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
}`,tS=`uniform float rotation;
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
}`,eS=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:bv,alphahash_pars_fragment:wv,alphamap_fragment:Tv,alphamap_pars_fragment:Ev,alphatest_fragment:Av,alphatest_pars_fragment:Cv,aomap_fragment:Rv,aomap_pars_fragment:Pv,batching_pars_vertex:Iv,batching_vertex:Lv,begin_vertex:Dv,beginnormal_vertex:Nv,bsdfs:Fv,iridescence_fragment:Uv,bumpmap_pars_fragment:Ov,clipping_planes_fragment:Bv,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:Vv,color_fragment:Gv,color_pars_fragment:Hv,color_pars_vertex:Wv,color_vertex:Xv,common:qv,defaultnormal_vertex:Yv,displacementmap_pars_vertex:Zv,displacementmap_vertex:Jv,emissivemap_fragment:$v,emissivemap_pars_fragment:Kv,colorspace_fragment:Qv,colorspace_pars_fragment:jv,envmap_fragment:tx,envmap_common_pars_fragment:ex,envmap_pars_fragment:ix,envmap_pars_vertex:nx,envmap_physical_pars_fragment:px,envmap_vertex:sx,fog_vertex:rx,fog_pars_vertex:ox,fog_fragment:ax,fog_pars_fragment:lx,gradientmap_pars_fragment:cx,lightmap_pars_fragment:hx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:fx,lights_pars_begin:dx,lights_toon_fragment:mx,lights_toon_pars_fragment:gx,lights_phong_fragment:_x,lights_phong_pars_fragment:vx,lights_physical_fragment:xx,lights_physical_pars_fragment:yx,lights_fragment_begin:Sx,lights_fragment_maps:Mx,lights_fragment_end:bx,lightprobes_pars_fragment:wx,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Ex,logdepthbuf_pars_vertex:Ax,logdepthbuf_vertex:Cx,map_fragment:Rx,map_pars_fragment:Px,map_particle_fragment:Ix,map_particle_pars_fragment:Lx,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Fx,morphcolor_vertex:Ux,morphnormal_vertex:Ox,morphtarget_pars_vertex:Bx,morphtarget_vertex:zx,normal_fragment_begin:kx,normal_fragment_maps:Vx,normal_pars_fragment:Gx,normal_pars_vertex:Hx,normal_vertex:Wx,normalmap_pars_fragment:Xx,clearcoat_normal_fragment_begin:qx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:Zx,iridescence_pars_fragment:Jx,opaque_fragment:$x,packing:Kx,premultiplied_alpha_fragment:Qx,project_vertex:jx,dithering_fragment:ty,dithering_pars_fragment:ey,roughnessmap_fragment:iy,roughnessmap_pars_fragment:ny,shadowmap_pars_fragment:sy,shadowmap_pars_vertex:ry,shadowmap_vertex:oy,shadowmask_pars_fragment:ay,skinbase_vertex:ly,skinning_pars_vertex:cy,skinning_vertex:hy,skinnormal_vertex:uy,specularmap_fragment:fy,specularmap_pars_fragment:dy,tonemapping_fragment:py,tonemapping_pars_fragment:my,transmission_fragment:gy,transmission_pars_fragment:_y,uv_pars_fragment:vy,uv_pars_vertex:xy,uv_vertex:yy,worldpos_vertex:Sy,background_vert:My,background_frag:by,backgroundCube_vert:wy,backgroundCube_frag:Ty,cube_vert:Ey,cube_frag:Ay,depth_vert:Cy,depth_frag:Ry,distance_vert:Py,distance_frag:Iy,equirect_vert:Ly,equirect_frag:Dy,linedashed_vert:Ny,linedashed_frag:Fy,meshbasic_vert:Uy,meshbasic_frag:Oy,meshlambert_vert:By,meshlambert_frag:zy,meshmatcap_vert:ky,meshmatcap_frag:Vy,meshnormal_vert:Gy,meshnormal_frag:Hy,meshphong_vert:Wy,meshphong_frag:Xy,meshphysical_vert:qy,meshphysical_frag:Yy,meshtoon_vert:Zy,meshtoon_frag:Jy,points_vert:$y,points_frag:Ky,shadow_vert:Qy,shadow_frag:jy,sprite_vert:tS,sprite_frag:eS},Et={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},as={basic:{uniforms:Vi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Vi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Vi([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Vi([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Vi([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new qt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Vi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Vi([Et.points,Et.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Vi([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Vi([Et.common,Et.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Vi([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Vi([Et.sprite,Et.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distance:{uniforms:Vi([Et.common,Et.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distance_vert,fragmentShader:ne.distance_frag},shadow:{uniforms:Vi([Et.lights,Et.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};as.physical={uniforms:Vi([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Nh={r:0,b:0,g:0},iS=new ve,u0=new Jt;u0.set(-1,0,0,0,1,0,0,0,1);function nS(s,t,e,i,n,r){let o=new qt(0),a=n===!0?0:1,l,c,h=null,d=0,f=null;function u(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(x){let M=!1,y=u(x);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,M){let y=u(M);y&&y.isCubeTexture?(c===void 0&&(c=new de(new Ai(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Lr(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iS.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(u0),c.material.toneMapped=fe.getTransfer(y.colorSpace)!==be,(h!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new de(new Es(2,2),new Ci({name:"BackgroundMaterial",uniforms:Lr(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(Nh,Vf(s)),e.buffers.color.setClear(Nh.r,Nh.g,Nh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:_,dispose:g}}function sS(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(O,N,J,D,Y){let q=!1,G=d(O,D,J,N);r!==G&&(r=G,c(r.object)),q=u(O,D,J,Y),q&&p(O,D,J,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(O,N,J,D),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return s.createVertexArray()}function c(O){return s.bindVertexArray(O)}function h(O){return s.deleteVertexArray(O)}function d(O,N,J,D){let Y=D.wireframe===!0,q=i[N.id];q===void 0&&(q={},i[N.id]=q);let G=O.isInstancedMesh===!0?O.id:0,at=q[G];at===void 0&&(at={},q[G]=at);let Q=at[J.id];Q===void 0&&(Q={},at[J.id]=Q);let L=Q[Y];return L===void 0&&(L=f(l()),Q[Y]=L),L}function f(O){let N=[],J=[],D=[];for(let Y=0;Y<e;Y++)N[Y]=0,J[Y]=0,D[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:J,attributeDivisors:D,object:O,attributes:{},index:null}}function u(O,N,J,D){let Y=r.attributes,q=N.attributes,G=0,at=J.getAttributes();for(let Q in at)if(at[Q].location>=0){let ct=Y[Q],vt=q[Q];if(vt===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(vt=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(vt=O.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function p(O,N,J,D){let Y={},q=N.attributes,G=0,at=J.getAttributes();for(let Q in at)if(at[Q].location>=0){let ct=q[Q];ct===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(ct=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(ct=O.instanceColor));let vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),Y[Q]=vt,G++}r.attributes=Y,r.attributesNum=G,r.index=D}function _(){let O=r.newAttributes;for(let N=0,J=O.length;N<J;N++)O[N]=0}function m(O){g(O,0)}function g(O,N){let J=r.newAttributes,D=r.enabledAttributes,Y=r.attributeDivisors;J[O]=1,D[O]===0&&(s.enableVertexAttribArray(O),D[O]=1),Y[O]!==N&&(s.vertexAttribDivisor(O,N),Y[O]=N)}function x(){let O=r.newAttributes,N=r.enabledAttributes;for(let J=0,D=N.length;J<D;J++)N[J]!==O[J]&&(s.disableVertexAttribArray(J),N[J]=0)}function M(O,N,J,D,Y,q,G){G===!0?s.vertexAttribIPointer(O,N,J,Y,q):s.vertexAttribPointer(O,N,J,D,Y,q)}function y(O,N,J,D){_();let Y=D.attributes,q=J.getAttributes(),G=N.defaultAttributeValues;for(let at in q){let Q=q[at];if(Q.location>=0){let L=Y[at];if(L===void 0&&(at==="instanceMatrix"&&O.instanceMatrix&&(L=O.instanceMatrix),at==="instanceColor"&&O.instanceColor&&(L=O.instanceColor)),L!==void 0){let ct=L.normalized,vt=L.itemSize,St=t.get(L);if(St===void 0)continue;let it=St.buffer,mt=St.type,Mt=St.bytesPerElement,gt=mt===s.INT||mt===s.UNSIGNED_INT||L.gpuType===$c;if(L.isInterleavedBufferAttribute){let xt=L.data,Ct=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ht=L.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let wt=0;wt<Q.locationSize;wt++)g(Q.location+wt,xt.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let wt=0;wt<Q.locationSize;wt++)m(Q.location+wt);s.bindBuffer(s.ARRAY_BUFFER,it);for(let wt=0;wt<Q.locationSize;wt++)M(Q.location+wt,vt/Q.locationSize,mt,ct,Ct*Mt,(Ht+vt/Q.locationSize*wt)*Mt,gt)}else{if(L.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)g(Q.location+xt,L.meshPerAttribute);O.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let xt=0;xt<Q.locationSize;xt++)m(Q.location+xt);s.bindBuffer(s.ARRAY_BUFFER,it);for(let xt=0;xt<Q.locationSize;xt++)M(Q.location+xt,vt/Q.locationSize,mt,ct,vt*Mt,vt/Q.locationSize*xt*Mt,gt)}}else if(G!==void 0){let ct=G[at];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(Q.location,ct);break;case 3:s.vertexAttrib3fv(Q.location,ct);break;case 4:s.vertexAttrib4fv(Q.location,ct);break;default:s.vertexAttrib1fv(Q.location,ct)}}}}x()}function w(){P();for(let O in i){let N=i[O];for(let J in N){let D=N[J];for(let Y in D){let q=D[Y];for(let G in q)h(q[G].object),delete q[G];delete D[Y]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let N=i[O.id];for(let J in N){let D=N[J];for(let Y in D){let q=D[Y];for(let G in q)h(q[G].object),delete q[G];delete D[Y]}}delete i[O.id]}function v(O){for(let N in i){let J=i[N];for(let D in J){let Y=J[D];if(Y[O.id]===void 0)continue;let q=Y[O.id];for(let G in q)h(q[G].object),delete q[G];delete Y[O.id]}}}function S(O){for(let N in i){let J=i[N],D=O.isInstancedMesh===!0?O.id:0,Y=J[D];if(Y!==void 0){for(let q in Y){let G=Y[q];for(let at in G)h(G[at].object),delete G[at];delete Y[q]}delete J[D],Object.keys(J).length===0&&delete i[N]}}}function P(){A(),o=!0,r!==n&&(r=n,c(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:P,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function rS(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function oS(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(v){return!(v!==bn&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===Mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ki&&v!==Un&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Xt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:T}}function aS(s){let t=this,e=null,i=0,n=!1,r=!1,o=new Jn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||n;return n=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,M=x*4,y=g.clippingState||null;l.value=y,y=h(p,f,M,u);for(let w=0;w!==M;++w)y[w]=e[w];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=u+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=u;M!==_;++M,y+=4)o.copy(d[M]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Ya=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ma(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ai(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ri,blending:Cr});r.uniforms.tEquirect.value=e;let o=new de(n,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=Si),new To(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},Hm=256,lS=3,cS=20,f0=256,d0=16,hS=3,uS=new F,fS=new qt,Io=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new To(1,10,null),this._boxMesh=new de(new Ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=uS}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(fS));let m=new To(i,n,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hm,Bm(t))}_fromTexture(t,e){t.mapping===Pr||t.mapping===Co?this._setSize(t.image.length===0?Hm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wm(t,!1,!1),i=Math.log2(t)-lS;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Pr||t.mapping===Co?(this._cubemapMaterial===null&&(this._cubemapMaterial=qm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dS(),this._integrationMaterial=pS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/d0);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-hS)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(f0*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mS());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Wm(s,t,e){return new Ya(s,{minFilter:As,generateMipmaps:t,type:Mn,colorSpace:fa,depthBuffer:e})}function Za(s,t,e){return new Ci({name:s,uniforms:t,vertexShader:ne.cube_vert,fragmentShader:e,side:Ri,blending:Cr,depthTest:!1,depthWrite:!1})}function dS(){return Za("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f0}u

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
	`)}function pS(){return Za("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d0}},`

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
	`)}function mS(){return Za("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cS}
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
	`)}function Xm(){return Za("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qm(){return Za("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gS(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Yc||u===Zc)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Ya(p.height);return _.fromEquirectangularTexture(s,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===Yc||u===Zc,_=u===Pr||u===Co;if(p||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Io(s)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Io(s)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===Yc?f.mapping=Pr:u===Zc&&(f.mapping=Co),f}function l(f){let u=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function _S(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&la("WebGLRenderer: "+i+" extension not supported."),n}}}function vS(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return n[_.id]!==void 0||(_.addEventListener("dispose",a),n[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],s.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?va:_a,y=new M(Math.ceil(x/3)*6,1),w=y.array;if(_!==null){let v=_.array;g=_.version;for(let S=0,P=0;S<x;S+=3){let A=v[S+0],O=v[S+1],N=v[S+2];w[P++]=A,w[P++]=O,w[P++]=O,w[P++]=N,w[P++]=N,w[P++]=A}}else{g=m.version;for(let v=0,S=0;v<x;v+=3){let P=v+0,A=v+1,O=v+2;w[S++]=P,w[S++]=A,w[S++]=A,w[S++]=O,w[S++]=O,w[S++]=P}}y.version=g;let T=r.get(p);T&&t.remove(T),r.set(p,y)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in n){let _=n[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function xS(s,t,e){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(i,f,r,d*o,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let _=0;for(let m=0;m<u;m++)_+=f[m];e.update(_,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function yS(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Yt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function SS(s,t,e){let i=new WeakMap,n=new ke;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let P=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;u===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*w*4*d),v=new ma(T,y,w,d);v.type=Un,v.needsUpdate=!0;let S=M*4;for(let A=0;A<d;A++){let O=m[A],N=g[A],J=x[A],D=y*w*4*A;for(let Y=0;Y<O.count;Y++){let q=Y*S;u===!0&&(n.fromBufferAttribute(O,Y),T[D+q+0]=n.x,T[D+q+1]=n.y,T[D+q+2]=n.z,T[D+q+3]=0),p===!0&&(n.fromBufferAttribute(N,Y),T[D+q+4]=n.x,T[D+q+5]=n.y,T[D+q+6]=n.z,T[D+q+7]=0),_===!0&&(n.fromBufferAttribute(J,Y),T[D+q+8]=n.x,T[D+q+9]=n.y,T[D+q+10]=n.z,T[D+q+11]=J.itemSize===4?n.w:1)}}f={count:d,texture:v,size:new Ut(y,w)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function MS(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var bS={[Sf]:"LINEAR_TONE_MAPPING",[Mf]:"REINHARD_TONE_MAPPING",[bf]:"CINEON_TONE_MAPPING",[Ua]:"ACES_FILMIC_TONE_MAPPING",[Tf]:"AGX_TONE_MAPPING",[Ef]:"NEUTRAL_TONE_MAPPING",[wf]:"CUSTOM_TONE_MAPPING"};function wS(s,t,e,i,n,r){let o=new Ti(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ei;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let d=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new de(h,d),u=new La(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,M=[],y=!1;this.setSize=function(w,T){o.setSize(w,T),a!==null&&a.setSize(w,T),l!==null&&l.setSize(w,T);for(let v=0;v<M.length;v++){let S=M[v];S.setSize&&S.setSize(w,T)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let T=o.width,v=o.height;M.length>0&&a===null&&(a=new Ti(T,v,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(T,v,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&M.some(P=>P.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new $n(T,v),r===!0&&(c.format=Cs,c.type=Ir)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let P=0;P<M.length;P++){let A=M[P];A.setSize&&A.setSize(T,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(w,T){if(m||w.toneMapping===rs&&M.length===0)return!1;if(x=T,T!==null){let v=T.width,S=T.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return y===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=rs,!0},this.hasRenderPass=function(){return y},this.end=function(w,T){w.toneMapping=g,m=!0;let v=o,S=a;for(let P=0;P<M.length;P++){let A=M[P];A.enabled!==!1&&(A.render(w,S,v,T),A.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(p!==w.outputColorSpace||_!==w.toneMapping){p=w.outputColorSpace,_=w.toneMapping,d.defines={},fe.getTransfer(p)===be&&(d.defines.SRGB_TRANSFER="");let P=bS[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(x),w.render(f,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var p0=new ln,m0=new $n(1,1),g0=new ba(1),_0=new ma,v0=new yc,x0=new Ma,Ym=[],Zm=[],Jm=new Float32Array(16),$m=new Float32Array(9),Km=new Float32Array(4);function Lo(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ym[n];if(r===void 0&&(r=new Float32Array(n),Ym[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function fi(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function di(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Oh(s,t){let e=Zm[t];e===void 0&&(e=new Int32Array(t),Zm[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function TS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ES(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2fv(this.addr,t),di(e,t)}}function AS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fi(e,t))return;s.uniform3fv(this.addr,t),di(e,t)}}function CS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4fv(this.addr,t),di(e,t)}}function RS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;Km.set(i),s.uniformMatrix2fv(this.addr,!1,Km),di(e,i)}}function PS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;$m.set(i),s.uniformMatrix3fv(this.addr,!1,$m),di(e,i)}}function IS(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(fi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),di(e,t)}else{if(fi(e,i))return;Jm.set(i),s.uniformMatrix4fv(this.addr,!1,Jm),di(e,i)}}function LS(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function DS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2iv(this.addr,t),di(e,t)}}function NS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;s.uniform3iv(this.addr,t),di(e,t)}}function FS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4iv(this.addr,t),di(e,t)}}function US(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function OS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fi(e,t))return;s.uniform2uiv(this.addr,t),di(e,t)}}function BS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fi(e,t))return;s.uniform3uiv(this.addr,t),di(e,t)}}function zS(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fi(e,t))return;s.uniform4uiv(this.addr,t),di(e,t)}}function Bh(s){return s.version===0&&(s.compareFunction=Uf,s.needsUpdate=!0),s}function kS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Bh(m0):r=p0,e.setTexture2D(t||r,n)}function VS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||v0,n)}function GS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Bh(g0):r=x0,e.setTextureCube(t||r,n)}function HS(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||_0,n)}function WS(s){switch(s){case 5126:return TS;case 35664:return ES;case 35665:return AS;case 35666:return CS;case 35674:return RS;case 35675:return PS;case 35676:return IS;case 5124:case 35670:return LS;case 35667:case 35671:return DS;case 35668:case 35672:return NS;case 35669:case 35673:return FS;case 5125:return US;case 36294:return OS;case 36295:return BS;case 36296:return zS;case 35678:case 36198:case 36298:case 36306:case 35682:return kS;case 35679:case 36299:case 36307:return VS;case 35680:case 36300:case 36308:case 36293:return GS;case 36289:case 36303:case 36311:case 36292:return HS}}function XS(s,t){s.uniform1fv(this.addr,t)}function qS(s,t){let e=Lo(t,this.size,2);s.uniform2fv(this.addr,e)}function YS(s,t){let e=Lo(t,this.size,3);s.uniform3fv(this.addr,e)}function ZS(s,t){let e=Lo(t,this.size,4);s.uniform4fv(this.addr,e)}function JS(s,t){let e=Lo(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $S(s,t){let e=Lo(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function KS(s,t){let e=Lo(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function QS(s,t){s.uniform1iv(this.addr,t)}function jS(s,t){s.uniform2iv(this.addr,t)}function tM(s,t){s.uniform3iv(this.addr,t)}function eM(s,t){s.uniform4iv(this.addr,t)}function iM(s,t){s.uniform1uiv(this.addr,t)}function nM(s,t){s.uniform2uiv(this.addr,t)}function sM(s,t){s.uniform3uiv(this.addr,t)}function rM(s,t){s.uniform4uiv(this.addr,t)}function oM(s,t,e){let i=this.cache,n=t.length,r=Oh(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Bh(m0):o=p0;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function aM(s,t,e){let i=this.cache,n=t.length,r=Oh(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||v0,r[o])}function lM(s,t,e){let i=this.cache,n=t.length,r=Oh(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Bh(g0):o=x0;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function cM(s,t,e){let i=this.cache,n=t.length,r=Oh(e,n);fi(i,r)||(s.uniform1iv(this.addr,r),di(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||_0,r[o])}function hM(s){switch(s){case 5126:return XS;case 35664:return qS;case 35665:return YS;case 35666:return ZS;case 35674:return JS;case 35675:return $S;case 35676:return KS;case 5124:case 35670:return QS;case 35667:case 35671:return jS;case 35668:case 35672:return tM;case 35669:case 35673:return eM;case 5125:return iM;case 36294:return nM;case 36295:return sM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return aM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return cM}}var Qf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=WS(e.type)}},jf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hM(e.type)}},td=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},$f=/(\w+)(\])?(\[|\.)?/g;function Qm(s,t){s.seq.push(t),s.map[t.id]=t}function uM(s,t,e){let i=s.name,n=i.length;for($f.lastIndex=0;;){let r=$f.exec(i),o=$f.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Qm(e,c===void 0?new Qf(a,s,t):new jf(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new td(a),Qm(e,d)),e=d}}}var Po=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);uM(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function jm(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var fM=37297,dM=0;function pM(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var t0=new Jt;function mM(s){fe._getMatrix(t0,fe.workingColorSpace,s);let t=`mat3( ${t0.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case da:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function e0(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+pM(s.getShaderSource(t),a)}else return r}function gM(s,t){let e=mM(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _M={[Sf]:"Linear",[Mf]:"Reinhard",[bf]:"Cineon",[Ua]:"ACESFilmic",[Tf]:"AgX",[Ef]:"Neutral",[wf]:"Custom"};function vM(s,t){let e=_M[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fh=new F;function xM(){fe.getLuminanceCoefficients(Fh);let s=Fh.x.toFixed(4),t=Fh.y.toFixed(4),e=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function SM(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function MM(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function qa(s){return s!==""}function i0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function n0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(s){return s.replace(bM,wM)}function wM(s,t){let e=ne[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ed(e)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s0(s){return s.replace(TM,EM)}function EM(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function r0(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var AM={[Ar]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function CM(s){return AM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var RM={[Co]:"ENVMAP_MODE_REFRACTION"};function PM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":RM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var IM={[yf]:"ENVMAP_BLENDING_MULTIPLY",[Mm]:"ENVMAP_BLENDING_MIX",[bm]:"ENVMAP_BLENDING_ADD"};function LM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":IM[s.combine]||"ENVMAP_BLENDING_NONE"}function DM(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=CM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=PM(e),d=LM(e),f=yM(e),u=SM(r),p=n.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qa).join(`
`),m.length>0&&(m+=`
`)):(_=[r0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),m=[r0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==rs?"#define TONE_MAPPING":"",e.toneMapping!==rs?ne.tonemapping_pars_fragment:"",e.toneMapping!==rs?vM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,gM("linearToOutputTexel",e.outputColorSpace),xM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qa).join(`
`)),o=ed(o),o=i0(o,e),o=n0(o,e),a=ed(a),a=i0(a,e),a=n0(a,e),o=s0(o),a=s0(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Of?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+o,M=g+m+a,y=jm(n,n.VERTEX_SHADER,x),w=jm(n,n.FRAGMENT_SHADER,M);n.attachShader(p,y),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(A){if(s.debug.checkShaderErrors){let O=n.getProgramInfoLog(p)||"",N=n.getShaderInfoLog(y)||"",J=n.getShaderInfoLog(w)||"",D=O.trim(),Y=N.trim(),q=J.trim(),G=!0,at=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,w);else{let Q=e0(n,y,"vertex"),L=e0(n,w,"fragment");Yt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+Q+`
`+L)}else D!==""?Xt("WebGLProgram: Program Info Log:",D):(Y===""||q==="")&&(at=!1);at&&(A.diagnostics={runnable:G,programLog:D,vertexShader:{log:Y,prefix:_},fragmentShader:{log:q,prefix:m}})}n.deleteShader(y),n.deleteShader(w),v=new Po(n,p),S=MM(n,p)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(p,fM)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var NM=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nd(t),e.set(t,i)),i}},nd=class{constructor(t){this.id=NM++,this.code=t,this.usedTimes=0}};function FM(s){return s===sr||s===Ga||s===Ha}function UM(s,t,e,i,n,r){let o=new So,a=new id,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,S,P,A,O,N){let J=A.fog,D=O.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=t.get(v.envMap||Y,q),at=f[v.type],Q=i.precision;v.precision!==null&&(Q=i.getMaxPrecision(v.precision),Q!==v.precision&&Xt("WebGLProgram.getParameters:",v.precision,"not supported, using",Q,"instead."));let L=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=L!==void 0?L.length:0,vt=0;D.morphAttributes.position!==void 0&&(vt=1),D.morphAttributes.normal!==void 0&&(vt=2),D.morphAttributes.color!==void 0&&(vt=3);let St,it,mt,Mt;if(at){let nt=as[at];St=nt.vertexShader,it=nt.fragmentShader}else{St=v.vertexShader,it=v.fragmentShader;let nt=a.getVertexShaderStage(v),pt=a.getFragmentShaderStage(v);a.update(v,nt,pt),mt=nt.id,Mt=pt.id}let gt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ct=O.isInstancedMesh===!0,Ht=O.isBatchedMesh===!0,wt=!!v.map,Wt=!!v.matcap,It=!!G,Rt=It&&G.isPMREMTexture===!0,jt=!!v.aoMap,Kt=!!v.lightMap,st=!!v.bumpMap&&v.wireframe===!1,Zt=!!v.normalMap,Ae=!!v.displacementMap,me=!!v.emissiveMap,te=!!v.metalnessMap,ge=!!v.roughnessMap,Se=v.anisotropy>0,k=v.clearcoat>0,ie=v.diffuseRoughness>0,re=v.dispersion>0,kt=v.retroreflectivity>0,yt=v.iridescence>0,Qt=v.sheen>0,Pt=v.transmission>0,Ot=Se&&!!v.anisotropyMap,C=k&&!!v.clearcoatMap,b=k&&!!v.clearcoatNormalMap,Z=k&&!!v.clearcoatRoughnessMap,dt=ie&&!!v.diffuseRoughnessMap,lt=yt&&!!v.iridescenceMap,_t=yt&&!!v.iridescenceThicknessMap,B=Qt&&!!v.sheenColorMap,R=Qt&&!!v.sheenRoughnessMap,U=!!v.specularMap,V=!!v.specularColorMap,I=!!v.specularIntensityMap,H=Pt&&!!v.transmissionMap,$=Pt&&!!v.thicknessMap,ut=!!v.gradientMap,ot=!!v.alphaMap,ht=v.alphaTest>0,W=!!v.alphaHash,tt=!!v.extensions,X=rs;v.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(X=s.toneMapping);let j=Rt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ft={shaderID:at,shaderType:v.type,shaderName:v.name,vertexShader:St,fragmentShader:it,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Q,batching:Ht,batchingColor:Ht&&O._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&O.instanceColor!==null,instancingMorph:Ct&&O.morphTexture!==null,outputColorSpace:gt===null?s.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:wt,matcap:Wt,envMap:It,envMapMode:It&&G.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?j.length-1:null,envMapSize:Rt?j[0].width:null,aoMap:jt,lightMap:Kt,bumpMap:st,normalMap:Zt,displacementMap:Ae,emissiveMap:me,normalMapObjectSpace:Zt&&v.normalMapType===Em,normalMapTangentSpace:Zt&&v.normalMapType===Dh,packedNormalMap:Zt&&v.normalMapType===Dh&&FM(v.normalMap.format),metalnessMap:te,roughnessMap:ge,anisotropy:Se,anisotropyMap:Ot,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:Z,diffuseRoughness:ie,diffuseRoughnessMap:dt,dispersion:re,retroreflection:kt,iridescence:yt,iridescenceMap:lt,iridescenceThicknessMap:_t,sheen:Qt,sheenColorMap:B,sheenRoughnessMap:R,specularMap:U,specularColorMap:V,specularIntensityMap:I,transmission:Pt,transmissionMap:H,thicknessMap:$,gradientMap:ut,opaque:v.transparent===!1&&v.blending===Ao&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:W,combine:v.combine,mapUv:wt&&u(v.map.channel),aoMapUv:jt&&u(v.aoMap.channel),lightMapUv:Kt&&u(v.lightMap.channel),bumpMapUv:st&&u(v.bumpMap.channel),normalMapUv:Zt&&u(v.normalMap.channel),displacementMapUv:Ae&&u(v.displacementMap.channel),emissiveMapUv:me&&u(v.emissiveMap.channel),metalnessMapUv:te&&u(v.metalnessMap.channel),roughnessMapUv:ge&&u(v.roughnessMap.channel),anisotropyMapUv:Ot&&u(v.anisotropyMap.channel),clearcoatMapUv:C&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:B&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:R&&u(v.sheenRoughnessMap.channel),specularMapUv:U&&u(v.specularMap.channel),specularColorMapUv:V&&u(v.specularColorMap.channel),specularIntensityMapUv:I&&u(v.specularIntensityMap.channel),transmissionMapUv:H&&u(v.transmissionMap.channel),thicknessMapUv:$&&u(v.thicknessMap.channel),alphaMapUv:ot&&u(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Zt||Se),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!D.attributes.uv&&(wt||ot),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Zt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:vt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(nt=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:X,decodeVideoTexture:wt&&v.map.isVideoTexture===!0&&fe.getTransfer(v.map.colorSpace)===be,decodeVideoTextureEmissive:me&&v.emissiveMap.isVideoTexture===!0&&fe.getTransfer(v.emissiveMap.colorSpace)===be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yn,flipSided:v.side===Ri,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:tt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&v.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function _(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let S=f[v.type],P;if(S){let A=as[S];P=km.clone(A.uniforms)}else P=v.uniforms;return P}function M(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new DM(s,S,v,n),c.push(P),h.set(S,P)),P}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:T}}function OM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function BM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function o0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function a0(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,_,m,g){let x=s[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},s[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=p,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=m,x.group=g),t++,x}function l(f,u,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let M=a(f,u,p,_,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(f,u,p,_,m,g){let x=a(f,u,p,_,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||BM),i.length>1&&i.sort(u||o0),n.length>1&&n.sort(u||o0)}function d(){for(let f=t,u=s.length;f<u;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function zM(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new a0,s.set(i,[o])):n>=r.length?(o=new a0,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function kM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new qt};break;case"SpotLight":e={position:new F,direction:new F,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function VM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var GM=0;function HM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function WM(s){let t=new kM,e=VM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let n=new F,r=new ve,o=new ve;function a(c){let h=0,d=0,f=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let u=0,p=0,_=0,m=0,g=0,x=0,M=0,y=0,w=0,T=0,v=0,S=0,P=0,A=0;c.sort(HM);for(let N=0,J=c.length;N<J;N++){let D=c[N],Y=D.color,q=D.intensity,G=D.distance,at=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===sr?at=D.shadow.map.texture:at=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=Y.r*q,d+=Y.g*q,f+=Y.b*q;else if(D.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(D.sh.coefficients[Q],q);A++}else if(D.isSunLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,ct=e.get(D);ct.shadowIntensity=L.intensity,ct.shadowBias=L.bias,ct.shadowNormalBias=L.normalBias,ct.shadowRadius=L.radius,ct.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),i.sunShadow[p]=ct,i.sunShadowMap[p]=at;let vt=L.getViewportCount();for(let St=0;St<vt;St++)i.sunShadowMatrix[_+St]=L.getMatrix(St),i.sunShadowCascade[_+St]=L._cascadeData[St];_+=vt,p++}i.sun[u]=Q,u++}else if(D.isDirectionalLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let L=D.shadow,ct=e.get(D);ct.shadowIntensity=L.intensity,ct.shadowBias=L.bias,ct.shadowNormalBias=L.normalBias,ct.shadowRadius=L.radius,ct.shadowMapSize=L.mapSize,i.directionalShadow[m]=ct,i.directionalShadowMap[m]=at,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=Q,m++}else if(D.isSpotLight){let Q=t.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(Y).multiplyScalar(q),Q.distance=G,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,i.spot[x]=Q;let L=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,L.updateMatrices(D),D.castShadow&&P++),i.spotLightMatrix[x]=L.matrix,D.castShadow){let ct=e.get(D);ct.shadowIntensity=L.intensity,ct.shadowBias=L.bias,ct.shadowNormalBias=L.normalBias,ct.shadowRadius=L.radius,ct.shadowMapSize=L.mapSize,i.spotShadow[x]=ct,i.spotShadowMap[x]=at,v++}x++}else if(D.isRectAreaLight){let Q=t.get(D);Q.color.copy(Y).multiplyScalar(q),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),i.rectArea[M]=Q,M++}else if(D.isPointLight){let Q=t.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let L=D.shadow,ct=e.get(D);ct.shadowIntensity=L.intensity,ct.shadowBias=L.bias,ct.shadowNormalBias=L.normalBias,ct.shadowRadius=L.radius,ct.shadowMapSize=L.mapSize,ct.shadowCameraNear=L.camera.near,ct.shadowCameraFar=L.camera.far,i.pointShadow[g]=ct,i.pointShadowMap[g]=at,i.pointShadowMatrix[g]=D.shadow.matrix,T++}i.point[g]=Q,g++}else if(D.isHemisphereLight){let Q=t.get(D);Q.skyColor.copy(D.color).multiplyScalar(q),Q.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[y]=Q,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Et.LTC_FLOAT_1,i.rectAreaLTC2=Et.LTC_FLOAT_2):(i.rectAreaLTC1=Et.LTC_HALF_1,i.rectAreaLTC2=Et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let O=i.hash;(O.sunLength!==u||O.directionalLength!==m||O.pointLength!==g||O.spotLength!==x||O.rectAreaLength!==M||O.hemiLength!==y||O.numSunShadows!==p||O.numDirectionalShadows!==w||O.numPointShadows!==T||O.numSpotShadows!==v||O.numSpotMaps!==S||O.numLightProbes!==A)&&(i.sun.length=u,i.directional.length=m,i.spot.length=x,i.rectArea.length=M,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=A,O.sunLength=u,O.directionalLength=m,O.pointLength=g,O.spotLength=x,O.rectAreaLength=M,O.hemiLength=y,O.numSunShadows=p,O.numDirectionalShadows=w,O.numPointShadows=T,O.numSpotShadows=v,O.numSpotMaps=S,O.numLightProbes=A,i.version=GM++)}function l(c,h){let d=0,f=0,u=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),f++}else if(y.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function l0(s){let t=new WM(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),n.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function XM(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new l0(s),t.set(n,[a])):r>=o.length?(a=new l0(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var qM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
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
}`,ZM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],JM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],c0=new ve,Xa=new F,Kf=new F;function $M(s,t,e){let i=new Qs,n=new Ut,r=new Ut,o=new ke,a=new Dc,l=new Nc,c={},h=e.maxTextureSize,d={[nr]:Ri,[Ri]:nr,[yn]:yn},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:qM,fragmentShader:YM}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ei;p.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ar;let g=this.type;this.render=function(T,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===nm&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ar);let P=s.getRenderTarget(),A=s.getActiveCubeFace(),O=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Cr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let J=g!==this.type;J&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(Y=>Y.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,Y=T.length;D<Y;D++){let q=T[D],G=q.shadow;if(G===void 0){Xt("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;n.copy(G.mapSize);let at=G.getFrameExtents();n.multiply(at),r.copy(G.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/at.x),n.x=r.x*at.x,G.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/at.y),n.y=r.y*at.y,G.mapSize.y=r.y));let Q=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Q,G.map===null||J===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Eo){if(q.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ti(n.x,n.y,{format:sr,type:Mn,minFilter:Si,magFilter:Si,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new $n(n.x,n.y,Un),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=Ms,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=yi,G.map.depthTexture.magFilter=yi}else q.isPointLight?(G.map=new Ya(n.x),G.map.depthTexture=new ba(n.x,Sn)):(G.map=new Ti(n.x,n.y),G.map.depthTexture=new $n(n.x,n.y,Sn)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=Ms,this.type===Ar?(G.map.depthTexture.compareFunction=Q?Ff:Nf,G.map.depthTexture.minFilter=Si,G.map.depthTexture.magFilter=Si):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=yi,G.map.depthTexture.magFilter=yi);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==n.x||G.map.height!==n.y)&&G.map.setSize(n.x,n.y);let L=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,S);let ct=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let vt=0;vt<L;vt++){let St=G.getCamera(vt);if(q.isPointLight){let it=G.camera,mt=G.matrix,Mt=q.distance||it.far;Mt!==it.far&&(it.far=Mt,it.updateProjectionMatrix()),Xa.setFromMatrixPosition(q.matrixWorld),it.position.copy(Xa),Kf.copy(it.position),Kf.add(ZM[vt]),it.up.copy(JM[vt]),it.lookAt(Kf),it.updateMatrixWorld(),mt.makeTranslation(-Xa.x,-Xa.y,-Xa.z),c0.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),G._frustum.setFromProjectionMatrix(c0,it.coordinateSystem,it.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(G.map),s.clear());let it=G.getViewport(vt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),N.viewport(o)}i=G.getFrustum(vt),y(v,S,St,q,ct,this.type)}G.isPointLightShadow!==!0&&this.type===Eo&&x(G,S),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,A,O)};function x(T,v){let S=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,u.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ti(n.x,n.y,{format:sr,type:Mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(v,null,S,f,_,null),u.uniforms.shadow_pass.value=T.mapPass.texture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(v,null,S,u,_,null)}function M(T,v,S,P){let A=null,O=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)A=O;else if(A=S.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=A.uuid,J=v.uuid,D=c[N];D===void 0&&(D={},c[N]=D);let Y=D[J];Y===void 0&&(Y=A.clone(),D[J]=Y,v.addEventListener("dispose",w)),A=Y}if(A.visible=v.visible,A.wireframe=v.wireframe,P===Eo?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:d[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=s.properties.get(A);N.light=S}return A}function y(T,v,S,P,A,O){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===Eo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let D=t.update(T),Y=T.material;if(Array.isArray(Y)){let q=D.groups;for(let G=0,at=q.length;G<at;G++){let Q=q[G],L=Y[Q.materialIndex];if(L&&L.visible){let ct=M(T,L,P,O);T.onBeforeShadow(s,T,v,S,D,ct,Q),s.renderBufferDirect(S,null,D,ct,T,Q),T.onAfterShadow(s,T,v,S,D,ct,Q)}}}else if(Y.visible){let q=M(T,Y,P,O);T.onBeforeShadow(s,T,v,S,D,q,null),s.renderBufferDirect(S,null,D,q,T,null),T.onAfterShadow(s,T,v,S,D,q,null)}}let J=T.children;for(let D=0,Y=J.length;D<Y;D++)y(J[D],v,S,P,A,O)}function w(T){T.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],A=T.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function KM(s,t){function e(){let I=!1,H=new ke,$=null,ut=new ke(0,0,0,0);return{setMask:function(ot){$!==ot&&!I&&(s.colorMask(ot,ot,ot,ot),$=ot)},setLocked:function(ot){I=ot},setClear:function(ot,ht,W,tt,X){X===!0&&(ot*=tt,ht*=tt,W*=tt),H.set(ot,ht,W,tt),ut.equals(H)===!1&&(s.clearColor(ot,ht,W,tt),ut.copy(H))},reset:function(){I=!1,$=null,ut.set(-1,0,0,0)}}}function i(){let I=!1,H=!1,$=null,ut=null,ot=null;return{setReversed:function(ht){if(H!==ht){let W=t.get("EXT_clip_control");ht?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),H=ht;let tt=ot;ot=null,this.setClear(tt)}},getReversed:function(){return H},setTest:function(ht){ht?xt(s.DEPTH_TEST):Ct(s.DEPTH_TEST)},setMask:function(ht){$!==ht&&!I&&(s.depthMask(ht),$=ht)},setFunc:function(ht){if(H&&(ht=Om[ht]),ut!==ht){switch(ht){case ac:s.depthFunc(s.NEVER);break;case lc:s.depthFunc(s.ALWAYS);break;case cc:s.depthFunc(s.LESS);break;case _o:s.depthFunc(s.LEQUAL);break;case hc:s.depthFunc(s.EQUAL);break;case uc:s.depthFunc(s.GEQUAL);break;case fc:s.depthFunc(s.GREATER);break;case dc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=ht}},setLocked:function(ht){I=ht},setClear:function(ht){ot!==ht&&(ot=ht,H&&(ht=1-ht),s.clearDepth(ht))},reset:function(){I=!1,$=null,ut=null,ot=null,H=!1}}}function n(){let I=!1,H=null,$=null,ut=null,ot=null,ht=null,W=null,tt=null,X=null;return{setTest:function(j){I||(j?xt(s.STENCIL_TEST):Ct(s.STENCIL_TEST))},setMask:function(j){H!==j&&!I&&(s.stencilMask(j),H=j)},setFunc:function(j,ft,nt){($!==j||ut!==ft||ot!==nt)&&(s.stencilFunc(j,ft,nt),$=j,ut=ft,ot=nt)},setOp:function(j,ft,nt){(ht!==j||W!==ft||tt!==nt)&&(s.stencilOp(j,ft,nt),ht=j,W=ft,tt=nt)},setLocked:function(j){I=j},setClear:function(j){X!==j&&(s.clearStencil(j),X=j)},reset:function(){I=!1,H=null,$=null,ut=null,ot=null,ht=null,W=null,tt=null,X=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],_=null,m=!1,g=null,x=null,M=null,y=null,w=null,T=null,v=null,S=new qt(0,0,0),P=0,A=!1,O=null,N=null,J=null,D=null,Y=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,at=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),G=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),G=at>=2);let L=null,ct={},vt=s.getParameter(s.SCISSOR_BOX),St=s.getParameter(s.VIEWPORT),it=new ke().fromArray(vt),mt=new ke().fromArray(St);function Mt(I,H,$,ut){let ot=new Uint8Array(4),ht=s.createTexture();s.bindTexture(I,ht),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let W=0;W<$;W++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(H,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(H+W,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return ht}let gt={};gt[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(s.DEPTH_TEST),o.setFunc(_o),st(!1),Zt(mf),xt(s.CULL_FACE),jt(Cr);function xt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Ct(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Ht(I,H){return f[I]!==H?(s.bindFramebuffer(I,H),f[I]=H,I===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=H),I===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=H),!0):!1}function wt(I,H){let $=p,ut=!1;if(I){$=u.get(H),$===void 0&&($=[],u.set(H,$));let ot=I.textures;if($.length!==ot.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,W=ot.length;ht<W;ht++)$[ht]=s.COLOR_ATTACHMENT0+ht;$.length=ot.length,ut=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,ut=!0);ut&&s.drawBuffers($)}function Wt(I){return _!==I?(s.useProgram(I),_=I,!0):!1}let It={[Rr]:s.FUNC_ADD,[rm]:s.FUNC_SUBTRACT,[om]:s.FUNC_REVERSE_SUBTRACT};It[am]=s.MIN,It[lm]=s.MAX;let Rt={[cm]:s.ZERO,[hm]:s.ONE,[um]:s.SRC_COLOR,[vf]:s.SRC_ALPHA,[_m]:s.SRC_ALPHA_SATURATE,[mm]:s.DST_COLOR,[dm]:s.DST_ALPHA,[fm]:s.ONE_MINUS_SRC_COLOR,[xf]:s.ONE_MINUS_SRC_ALPHA,[gm]:s.ONE_MINUS_DST_COLOR,[pm]:s.ONE_MINUS_DST_ALPHA,[vm]:s.CONSTANT_COLOR,[xm]:s.ONE_MINUS_CONSTANT_COLOR,[ym]:s.CONSTANT_ALPHA,[Sm]:s.ONE_MINUS_CONSTANT_ALPHA};function jt(I,H,$,ut,ot,ht,W,tt,X,j){if(I===Cr){m===!0&&(Ct(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),I!==sm){if(I!==g||j!==A){if((x!==Rr||w!==Rr)&&(s.blendEquation(s.FUNC_ADD),x=Rr,w=Rr),j)switch(I){case Ao:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fa:s.blendFunc(s.ONE,s.ONE);break;case gf:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _f:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Yt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case gf:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _f:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",I);break}M=null,y=null,T=null,v=null,S.set(0,0,0),P=0,g=I,A=j}return}ot=ot||H,ht=ht||$,W=W||ut,(H!==x||ot!==w)&&(s.blendEquationSeparate(It[H],It[ot]),x=H,w=ot),($!==M||ut!==y||ht!==T||W!==v)&&(s.blendFuncSeparate(Rt[$],Rt[ut],Rt[ht],Rt[W]),M=$,y=ut,T=ht,v=W),(tt.equals(S)===!1||X!==P)&&(s.blendColor(tt.r,tt.g,tt.b,X),S.copy(tt),P=X),g=I,A=!1}function Kt(I,H){I.side===yn?Ct(s.CULL_FACE):xt(s.CULL_FACE);let $=I.side===Ri;H&&($=!$),st($),I.blending===Ao&&I.transparent===!1?jt(Cr):jt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ut=I.stencilWrite;a.setTest(ut),ut&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),me(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function st(I){O!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),O=I)}function Zt(I){I!==em?(xt(s.CULL_FACE),I!==N&&(I===mf?s.cullFace(s.BACK):I===im?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ct(s.CULL_FACE),N=I}function Ae(I){I!==J&&(G&&s.lineWidth(I),J=I)}function me(I,H,$){I?(xt(s.POLYGON_OFFSET_FILL),(D!==H||Y!==$)&&(D=H,Y=$,o.getReversed()&&(H=-H,$=-$),s.polygonOffset(H,$))):Ct(s.POLYGON_OFFSET_FILL)}function te(I){I?xt(s.SCISSOR_TEST):Ct(s.SCISSOR_TEST)}function ge(I){I===void 0&&(I=s.TEXTURE0+q-1),L!==I&&(s.activeTexture(I),L=I)}function Se(I,H,$){$===void 0&&(L===null?$=s.TEXTURE0+q-1:$=L);let ut=ct[$];ut===void 0&&(ut={type:void 0,texture:void 0},ct[$]=ut),(ut.type!==I||ut.texture!==H)&&(L!==$&&(s.activeTexture($),L=$),s.bindTexture(I,H||gt[I]),ut.type=I,ut.texture=H)}function k(){let I=ct[L];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ie(){try{s.compressedTexImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function re(){try{s.compressedTexImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function kt(){try{s.texSubImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function yt(){try{s.texSubImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function Qt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function Pt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function Ot(){try{s.texStorage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function C(){try{s.texStorage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function b(){try{s.texImage2D(...arguments)}catch(I){Yt("WebGLState:",I)}}function Z(){try{s.texImage3D(...arguments)}catch(I){Yt("WebGLState:",I)}}function dt(I){return d[I]!==void 0?d[I]:s.getParameter(I)}function lt(I,H){d[I]!==H&&(s.pixelStorei(I,H),d[I]=H)}function _t(I){it.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),it.copy(I))}function B(I){mt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),mt.copy(I))}function R(I,H){let $=c.get(H);$===void 0&&($=new WeakMap,c.set(H,$));let ut=$.get(I);ut===void 0&&(ut=s.getUniformBlockIndex(H,I.name),s.uniformBlockBinding(H,ut,ut),$.set(I,ut))}function U(I,H,$){let ot=c.get(H).get(I);l[ot]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,$),l[ot]=$)}function V(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},L=null,ct={},f={},l={},u=new WeakMap,p=[],_=null,m=!1,g=null,x=null,M=null,y=null,w=null,T=null,v=null,S=new qt(0,0,0),P=0,A=!1,O=null,N=null,J=null,D=null,Y=null,it.set(0,0,s.canvas.width,s.canvas.height),mt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Ct,bindFramebuffer:Ht,drawBuffers:wt,useProgram:Wt,setBlending:jt,setMaterial:Kt,setFlipSided:st,setCullFace:Zt,setLineWidth:Ae,setPolygonOffset:me,setScissorTest:te,activeTexture:ge,bindTexture:Se,unbindTexture:k,compressedTexImage2D:ie,compressedTexImage3D:re,texImage2D:b,texImage3D:Z,pixelStorei:lt,getParameter:dt,updateUBOMapping:R,uniformBlockBinding:U,texStorage2D:Ot,texStorage3D:C,texSubImage2D:kt,texSubImage3D:yt,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Pt,scissor:_t,viewport:B,reset:V}}function QM(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):pa("canvas")}function x(C,b,Z){let dt=1,lt=Ot(C);if((lt.width>Z||lt.height>Z)&&(dt=Z/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _t=Math.floor(dt*lt.width),B=Math.floor(dt*lt.height);f===void 0&&(f=g(_t,B));let R=b?g(_t,B):f;return R.width=_t,R.height=B,R.getContext("2d").drawImage(C,0,0,_t,B),Xt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+_t+"x"+B+")."),R}else return"data"in C&&Xt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),C;return C}function M(C){return C.generateMipmaps}function y(C){s.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(C,b,Z,dt,lt,_t=!1){if(C!==null){if(s[C]!==void 0)return s[C];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let B;dt&&(B=t.get("EXT_texture_norm16"),B||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let R=b;if(b===s.RED&&(Z===s.FLOAT&&(R=s.R32F),Z===s.HALF_FLOAT&&(R=s.R16F),Z===s.UNSIGNED_BYTE&&(R=s.R8),Z===s.UNSIGNED_SHORT&&B&&(R=B.R16_EXT),Z===s.SHORT&&B&&(R=B.R16_SNORM_EXT)),b===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(R=s.R8UI),Z===s.UNSIGNED_SHORT&&(R=s.R16UI),Z===s.UNSIGNED_INT&&(R=s.R32UI),Z===s.BYTE&&(R=s.R8I),Z===s.SHORT&&(R=s.R16I),Z===s.INT&&(R=s.R32I)),b===s.RG&&(Z===s.FLOAT&&(R=s.RG32F),Z===s.HALF_FLOAT&&(R=s.RG16F),Z===s.UNSIGNED_BYTE&&(R=s.RG8),Z===s.UNSIGNED_SHORT&&B&&(R=B.RG16_EXT),Z===s.SHORT&&B&&(R=B.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(R=s.RG8UI),Z===s.UNSIGNED_SHORT&&(R=s.RG16UI),Z===s.UNSIGNED_INT&&(R=s.RG32UI),Z===s.BYTE&&(R=s.RG8I),Z===s.SHORT&&(R=s.RG16I),Z===s.INT&&(R=s.RG32I)),b===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(R=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(R=s.RGB16UI),Z===s.UNSIGNED_INT&&(R=s.RGB32UI),Z===s.BYTE&&(R=s.RGB8I),Z===s.SHORT&&(R=s.RGB16I),Z===s.INT&&(R=s.RGB32I)),b===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(R=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(R=s.RGBA16UI),Z===s.UNSIGNED_INT&&(R=s.RGBA32UI),Z===s.BYTE&&(R=s.RGBA8I),Z===s.SHORT&&(R=s.RGBA16I),Z===s.INT&&(R=s.RGBA32I)),b===s.RGB&&(Z===s.UNSIGNED_SHORT&&B&&(R=B.RGB16_EXT),Z===s.SHORT&&B&&(R=B.RGB16_SNORM_EXT),Z===s.UNSIGNED_INT_5_9_9_9_REV&&(R=s.RGB9_E5),Z===s.UNSIGNED_INT_10F_11F_11F_REV&&(R=s.R11F_G11F_B10F)),b===s.RGBA){let U=_t?da:fe.getTransfer(lt);Z===s.FLOAT&&(R=s.RGBA32F),Z===s.HALF_FLOAT&&(R=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(R=U===be?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT&&B&&(R=B.RGBA16_EXT),Z===s.SHORT&&B&&(R=B.RGBA16_SNORM_EXT),Z===s.UNSIGNED_SHORT_4_4_4_4&&(R=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(R=s.RGB5_A1)}return(R===s.R16F||R===s.R32F||R===s.RG16F||R===s.RG32F||R===s.RGBA16F||R===s.RGBA32F)&&t.get("EXT_color_buffer_float"),R}function v(C,b){let Z;return C?b===null||b===Sn||b===Ir?Z=s.DEPTH24_STENCIL8:b===Un?Z=s.DEPTH32F_STENCIL8:b===Ro&&(Z=s.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Sn||b===Ir?Z=s.DEPTH_COMPONENT24:b===Un?Z=s.DEPTH_COMPONENT32F:b===Ro&&(Z=s.DEPTH_COMPONENT16),Z}function S(C,b){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==yi&&C.minFilter!==Si?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function P(C){let b=new WeakRef(C);i.get(C).__ref=b,p.add(b),_.register(C,b,b)}function A(C){let b=i.get(C).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function O(C){J(C.target)}function N(C){D(C.target)}function J(C){C.removeEventListener("dispose",O),A(C),q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function D(C){C.removeEventListener("dispose",N),A(C),at(C)}function Y(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):J(b))}p.clear(),d.clear()}function q(C){let b=i.get(C);if(b.__webglInit===void 0)return;let Z=C.source,dt=u.get(Z);if(dt){let lt=dt[b.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&G(C),Object.keys(dt).length===0&&u.delete(Z)}i.remove(C)}function G(C){let b=i.get(C);s.deleteTexture(b.__webglTexture);let Z=C.source,dt=u.get(Z);delete dt[b.__cacheKey],o.memory.textures--}function at(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&J(Z),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(b.__webglFramebuffer[lt]))for(let _t=0;_t<b.__webglFramebuffer[lt].length;_t++)s.deleteFramebuffer(b.__webglFramebuffer[lt][_t]);else s.deleteFramebuffer(b.__webglFramebuffer[lt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let lt=0;lt<b.__webglFramebuffer.length;lt++)s.deleteFramebuffer(b.__webglFramebuffer[lt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let lt=0;lt<b.__webglColorRenderbuffer.length;lt++)b.__webglColorRenderbuffer[lt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[lt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let dt=C.textures;for(let lt=0,_t=dt.length;lt<_t;lt++){let B=i.get(dt[lt]);B.__webglTexture&&(s.deleteTexture(B.__webglTexture),o.memory.textures--),i.remove(dt[lt])}i.remove(C)}let Q=0;function L(){Q=0}function ct(){return Q}function vt(C){Q=C}function St(){let C=Q;return C>=n.maxTextures&&Xt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),Q+=1,C}function it(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function mt(C,b){let Z=i.get(C);if(C.isVideoTexture&&Qt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let dt=C.image;if(dt===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Kt(Z,C,b);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+b)}function Mt(C,b){let Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){Kt(Z,C,b);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+b)}function gt(C,b){let Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){Kt(Z,C,b);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+b)}function xt(C,b){let Z=i.get(C);if(C.version>0&&Z.__version!==C.version){st(Z,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+b)}let Ct={[pc]:s.REPEAT,[is]:s.CLAMP_TO_EDGE,[mc]:s.MIRRORED_REPEAT},Ht={[yi]:s.NEAREST,[wm]:s.NEAREST_MIPMAP_NEAREST,[Oa]:s.NEAREST_MIPMAP_LINEAR,[Si]:s.LINEAR,[Jc]:s.LINEAR_MIPMAP_NEAREST,[As]:s.LINEAR_MIPMAP_LINEAR},wt={[Cm]:s.NEVER,[Uf]:s.ALWAYS,[Rm]:s.LESS,[Nf]:s.LEQUAL,[Pm]:s.EQUAL,[Ff]:s.GEQUAL,[Im]:s.GREATER,[Lm]:s.NOTEQUAL};function Wt(C,b){if(b.type===Un&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Si||b.magFilter===Jc||b.magFilter===Oa||b.magFilter===As||b.minFilter===Si||b.minFilter===Jc||b.minFilter===Oa||b.minFilter===As)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Ct[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ct[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ct[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Ht[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Ht[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,wt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===yi||b.minFilter!==Oa&&b.minFilter!==As||b.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function It(C,b){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",O),P(b));let dt=b.source,lt=u.get(dt);lt===void 0&&(lt={},u.set(dt,lt));let _t=it(b);if(_t!==C.__cacheKey){lt[_t]===void 0&&(lt[_t]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),lt[_t].usedTimes++;let B=lt[C.__cacheKey];B!==void 0&&(lt[C.__cacheKey].usedTimes--,B.usedTimes===0&&G(b)),C.__cacheKey=_t,C.__webglTexture=lt[_t].texture}return Z}function Rt(C,b,Z){return Math.floor(Math.floor(C/Z)/b)}function jt(C,b,Z,dt){let _t=C.updateRanges;if(_t.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,Z,dt,b.data);else{_t.sort((I,H)=>I.start-H.start);let B=0;for(let I=1;I<_t.length;I++){let H=_t[B],$=_t[I],ut=H.start+H.count,ot=Rt($.start,b.width,4),ht=Rt(H.start,b.width,4);$.start<=ut+1&&ot===ht&&Rt($.start+$.count-1,b.width,4)===ot?H.count=Math.max(H.count,$.start+$.count-H.start):(++B,_t[B]=$)}_t.length=B+1;let R=e.getParameter(s.UNPACK_ROW_LENGTH),U=e.getParameter(s.UNPACK_SKIP_PIXELS),V=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let I=0,H=_t.length;I<H;I++){let $=_t[I],ut=Math.floor($.start/4),ot=Math.ceil($.count/4),ht=ut%b.width,W=Math.floor(ut/b.width),tt=ot,X=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(s.UNPACK_SKIP_ROWS,W),e.texSubImage2D(s.TEXTURE_2D,0,ht,W,tt,X,Z,dt,b.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,R),e.pixelStorei(s.UNPACK_SKIP_PIXELS,U),e.pixelStorei(s.UNPACK_SKIP_ROWS,V)}}function Kt(C,b,Z){let dt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(dt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(dt=s.TEXTURE_3D);let lt=It(C,b),_t=b.source;e.bindTexture(dt,C.__webglTexture,s.TEXTURE0+Z);let B=i.get(_t);if(_t.version!==B.__version||lt===!0){if(e.activeTexture(s.TEXTURE0+Z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let X=fe.getPrimaries(fe.workingColorSpace),j=b.colorSpace===Rs?null:fe.getPrimaries(b.colorSpace),ft=b.colorSpace===Rs||X===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let U=x(b.image,!1,n.maxTextureSize);U=Pt(b,U);let V=r.convert(b.format,b.colorSpace),I=r.convert(b.type),H=T(b.internalFormat,V,I,b.normalized,b.colorSpace,b.isVideoTexture);Wt(dt,b);let $,ut=b.mipmaps,ot=b.isVideoTexture!==!0,ht=B.__version===void 0||lt===!0,W=_t.dataReady,tt=S(b,U);if(b.isDepthTexture)H=v(b.format===Cs,b.type),ht&&(ot?e.texStorage2D(s.TEXTURE_2D,1,H,U.width,U.height):e.texImage2D(s.TEXTURE_2D,0,H,U.width,U.height,0,V,I,null));else if(b.isDataTexture)if(ut.length>0){ot&&ht&&e.texStorage2D(s.TEXTURE_2D,tt,H,ut[0].width,ut[0].height);for(let X=0,j=ut.length;X<j;X++)$=ut[X],ot?W&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,$.width,$.height,V,I,$.data):e.texImage2D(s.TEXTURE_2D,X,H,$.width,$.height,0,V,I,$.data);b.generateMipmaps=!1}else ot?(ht&&e.texStorage2D(s.TEXTURE_2D,tt,H,U.width,U.height),W&&jt(b,U,V,I)):e.texImage2D(s.TEXTURE_2D,0,H,U.width,U.height,0,V,I,U.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ot&&ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,tt,H,ut[0].width,ut[0].height,U.depth);for(let X=0,j=ut.length;X<j;X++)if($=ut[X],b.format!==bn)if(V!==null)if(ot){if(W)if(b.layerUpdates.size>0){let ft=Wf($.width,$.height,b.format,b.type);for(let nt of b.layerUpdates){let pt=$.data.subarray(nt*ft/$.data.BYTES_PER_ELEMENT,(nt+1)*ft/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,nt,$.width,$.height,1,V,pt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,$.width,$.height,U.depth,V,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,H,$.width,$.height,U.depth,0,$.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?W&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,$.width,$.height,U.depth,V,I,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,H,$.width,$.height,U.depth,0,V,I,$.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ot&&ht&&e.texStorage2D(s.TEXTURE_2D,tt,H,ut[0].width,ut[0].height);for(let X=0,j=ut.length;X<j;X++)$=ut[X],b.format!==bn?V!==null?ot?W&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,$.width,$.height,V,$.data):e.compressedTexImage2D(s.TEXTURE_2D,X,H,$.width,$.height,0,$.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?W&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,$.width,$.height,V,I,$.data):e.texImage2D(s.TEXTURE_2D,X,H,$.width,$.height,0,V,I,$.data)}else if(b.isDataArrayTexture)if(ot){if(ht&&e.texStorage3D(s.TEXTURE_2D_ARRAY,tt,H,U.width,U.height,U.depth),W)if(b.layerUpdates.size>0){let X=Wf(U.width,U.height,b.format,b.type);for(let j of b.layerUpdates){let ft=U.data.subarray(j*X/U.data.BYTES_PER_ELEMENT,(j+1)*X/U.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,U.width,U.height,1,V,I,ft)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,V,I,U.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,H,U.width,U.height,U.depth,0,V,I,U.data);else if(b.isData3DTexture)ot?(ht&&e.texStorage3D(s.TEXTURE_3D,tt,H,U.width,U.height,U.depth),W&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,V,I,U.data)):e.texImage3D(s.TEXTURE_3D,0,H,U.width,U.height,U.depth,0,V,I,U.data);else if(b.isFramebufferTexture){if(ht)if(ot)e.texStorage2D(s.TEXTURE_2D,tt,H,U.width,U.height);else{let X=U.width,j=U.height;for(let ft=0;ft<tt;ft++)e.texImage2D(s.TEXTURE_2D,ft,H,X,j,0,V,I,null),X>>=1,j>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let X=s.canvas;if(X.hasAttribute("layoutsubtree")||X.setAttribute("layoutsubtree","true"),U.parentNode!==X){X.appendChild(U),d.add(b),X.onpaint=j=>{let ft=j.changedElements;for(let nt of d)ft.includes(nt.image)&&(nt.needsUpdate=!0)},X.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,U);else{let ft=s.RGBA,nt=s.RGBA,pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,ft,nt,pt,U)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&ht){let X=Ot(ut[0]);e.texStorage2D(s.TEXTURE_2D,tt,H,X.width,X.height)}for(let X=0,j=ut.length;X<j;X++)$=ut[X],ot?W&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,V,I,$):e.texImage2D(s.TEXTURE_2D,X,H,V,I,$);b.generateMipmaps=!1}else if(ot){if(ht){let X=Ot(U);e.texStorage2D(s.TEXTURE_2D,tt,H,X.width,X.height)}W&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,V,I,U)}else e.texImage2D(s.TEXTURE_2D,0,H,V,I,U);M(b)&&b.mipmapsAutoUpdate===!0&&y(dt),B.__version=_t.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function st(C,b,Z){if(b.image.length!==6)return;let dt=It(C,b),lt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Z);let _t=i.get(lt);if(lt.version!==_t.__version||dt===!0){e.activeTexture(s.TEXTURE0+Z);let B=fe.getPrimaries(fe.workingColorSpace),R=b.colorSpace===Rs?null:fe.getPrimaries(b.colorSpace),U=b.colorSpace===Rs||B===R?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let V=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,H=[];for(let nt=0;nt<6;nt++)!V&&!I?H[nt]=x(b.image[nt],!0,n.maxCubemapSize):H[nt]=I?b.image[nt].image:b.image[nt],H[nt]=Pt(b,H[nt]);let $=H[0],ut=r.convert(b.format,b.colorSpace),ot=r.convert(b.type),ht=T(b.internalFormat,ut,ot,b.normalized,b.colorSpace),W=b.isVideoTexture!==!0,tt=_t.__version===void 0||dt===!0,X=lt.dataReady,j=S(b,$);Wt(s.TEXTURE_CUBE_MAP,b);let ft;if(b.isDepthTexture){if(ht=v(b.format===Cs,b.type),tt)if(W)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ht,$.width,$.height);else for(let nt=0;nt<6;nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ht,$.width,$.height,0,ut,ot,null)}else if(V){W&&tt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,j,ht,$.width,$.height);for(let nt=0;nt<6;nt++){ft=H[nt].mipmaps;for(let pt=0;pt<ft.length;pt++){let Vt=ft[pt];b.format!==bn?ut!==null?W?X&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,0,0,Vt.width,Vt.height,ut,Vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,ht,Vt.width,Vt.height,0,Vt.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,0,0,Vt.width,Vt.height,ut,ot,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt,ht,Vt.width,Vt.height,0,ut,ot,Vt.data)}}}else{if(ft=b.mipmaps,W&&tt){ft.length>0&&j++;let nt=Ot(H[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,j,ht,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(I){W?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,H[nt].width,H[nt].height,ut,ot,H[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ht,H[nt].width,H[nt].height,0,ut,ot,H[nt].data);for(let pt=0;pt<ft.length;pt++){let Gt=ft[pt].image[nt].image;W?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,0,0,Gt.width,Gt.height,ut,ot,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,ht,Gt.width,Gt.height,0,ut,ot,Gt.data)}}else{W?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ut,ot,H[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ht,ut,ot,H[nt]);for(let pt=0;pt<ft.length;pt++){let Vt=ft[pt];W?X&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,0,0,ut,ot,Vt.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,pt+1,ht,ut,ot,Vt.image[nt])}}}M(b)&&b.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),_t.__version=lt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Zt(C,b,Z,dt,lt,_t){let B=r.convert(Z.format,Z.colorSpace),R=r.convert(Z.type),U=T(Z.internalFormat,B,R,Z.normalized,Z.colorSpace),V=i.get(b),I=i.get(Z);if(I.__renderTarget=b,!V.__hasExternalTextures){let H=Math.max(1,b.width>>_t),$=Math.max(1,b.height>>_t);lt===s.TEXTURE_3D||lt===s.TEXTURE_2D_ARRAY?e.texImage3D(lt,_t,U,H,$,b.depth,0,B,R,null):e.texImage2D(lt,_t,U,H,$,0,B,R,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),yt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,dt,lt,I.__webglTexture,0,kt(b)):(lt===s.TEXTURE_2D||lt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,dt,lt,I.__webglTexture,_t),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(C,b,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){let dt=b.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,_t=v(b.stencilBuffer,lt),B=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;yt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,kt(b),_t,b.width,b.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,kt(b),_t,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,_t,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,B,s.RENDERBUFFER,C)}else{let dt=b.textures;for(let lt=0;lt<dt.length;lt++){let _t=dt[lt],B=r.convert(_t.format,_t.colorSpace),R=r.convert(_t.type),U=T(_t.internalFormat,B,R,_t.normalized,_t.colorSpace);yt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,kt(b),U,b.width,b.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,kt(b),U,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,U,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(C,b,Z){let dt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=i.get(b.depthTexture);lt.__renderTarget=b;let _t=dt?b.depthTexture.image[0]:b.depthTexture.image;(!lt.__webglTexture||_t.width!==b.width||_t.height!==b.height)&&(_t.width=b.width,_t.height=b.height,b.depthTexture.needsUpdate=!0),dt?xt(b.depthTexture,0):mt(b.depthTexture,0);let B=lt.__webglTexture,R=kt(b),U=dt?s.TEXTURE_CUBE_MAP_POSITIVE_X+Z:s.TEXTURE_2D,V=b.depthTexture.format===Cs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ms)yt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,V,U,B,0,R):s.framebufferTexture2D(s.FRAMEBUFFER,V,U,B,0);else if(b.depthTexture.format===Cs)yt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,V,U,B,0,R):s.framebufferTexture2D(s.FRAMEBUFFER,V,U,B,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(C){let b=i.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),dt){let lt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),b.__depthDisposeCallback=lt}b.__boundDepthTexture=dt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(Z)for(let dt=0;dt<6;dt++)me(b.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?me(b.__webglFramebuffer[0],C,0):me(b.__webglFramebuffer,C,0);else if(Z){b.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[dt]),b.__webglDepthbuffer[dt]===void 0)b.__webglDepthbuffer[dt]=s.createRenderbuffer(),Ae(b.__webglDepthbuffer[dt],C,!1);else{let lt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer[dt];s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,_t)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Ae(b.__webglDepthbuffer,C,!1);else{let lt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_t),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,_t)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(C,b,Z){let dt=i.get(C);b!==void 0&&Zt(dt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&te(C)}function Se(C){let b=C.texture,Z=i.get(C),dt=i.get(b);C.addEventListener("dispose",N),P(C);let lt=C.textures,_t=C.isWebGLCubeRenderTarget===!0,B=lt.length>1;if(B||(dt.__webglTexture===void 0&&(dt.__webglTexture=s.createTexture()),dt.__version=b.version,o.memory.textures++),_t){Z.__webglFramebuffer=[];for(let R=0;R<6;R++)if(b.mipmaps.length>0){Z.__webglFramebuffer[R]=[];for(let U=0;U<b.mipmaps.length;U++)Z.__webglFramebuffer[R][U]=s.createFramebuffer()}else Z.__webglFramebuffer[R]=s.createFramebuffer()}else{if(b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let R=0;R<b.mipmaps.length;R++)Z.__webglFramebuffer[R]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(B)for(let R=0,U=lt.length;R<U;R++){let V=i.get(lt[R]);V.__webglTexture===void 0&&(V.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&yt(C)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let R=0;R<lt.length;R++){let U=lt[R];Z.__webglColorRenderbuffer[R]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[R]);let V=r.convert(U.format,U.colorSpace),I=r.convert(U.type),H=T(U.internalFormat,V,I,U.normalized,U.colorSpace,C.isXRRenderTarget===!0),$=kt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,H,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+R,s.RENDERBUFFER,Z.__webglColorRenderbuffer[R])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),Ae(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_t){e.bindTexture(s.TEXTURE_CUBE_MAP,dt.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,b);for(let R=0;R<6;R++)if(b.mipmaps.length>0)for(let U=0;U<b.mipmaps.length;U++)Zt(Z.__webglFramebuffer[R][U],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+R,U);else Zt(Z.__webglFramebuffer[R],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+R,0);M(b)?y(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(B){for(let R=0,U=lt.length;R<U;R++){let V=lt[R],I=i.get(V),H=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(H=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(H,I.__webglTexture),Wt(H,V),Zt(Z.__webglFramebuffer,C,V,s.COLOR_ATTACHMENT0+R,H,0),M(V)&&y(H)}e.unbindTexture()}else{let R=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(R=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(R,dt.__webglTexture),Wt(R,b),b.mipmaps.length>0)for(let U=0;U<b.mipmaps.length;U++)Zt(Z.__webglFramebuffer[U],C,b,s.COLOR_ATTACHMENT0,R,U);else Zt(Z.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,R,0);M(b)?y(R):b.mipmaps.length>0&&s.texParameteri(R,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&te(C)}function k(C){let b=C.textures;for(let Z=0,dt=b.length;Z<dt;Z++){let lt=b[Z];if(M(lt)&&lt.mipmapsAutoUpdate===!0){let _t=w(C),B=i.get(lt).__webglTexture;e.bindTexture(_t,B),y(_t),e.unbindTexture()}}}let ie=[];function re(C){if(C.samples>0){if(yt(C)===!1){let b=C.textures,Z=C.width,dt=C.height,lt=s.COLOR_BUFFER_BIT,_t=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,B=i.get(C),R=b.length>1;if(R)for(let V=0;V<b.length;V++)e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let V=0;V<b.length;V++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(lt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(lt|=s.STENCIL_BUFFER_BIT)),R){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,B.__webglColorRenderbuffer[V]);let I=i.get(b[V]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,Z,dt,0,0,Z,dt,lt,s.NEAREST),l===!0&&(ie.length=0,ie.push(s.COLOR_ATTACHMENT0+V),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ie.push(_t),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),R)for(let V=0;V<b.length;V++){e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,B.__webglColorRenderbuffer[V]);let I=i.get(b[V]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function kt(C){return Math.min(n.maxSamples,C.samples)}function yt(C){let b=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Qt(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function Pt(C,b){let Z=C.colorSpace,dt=C.format,lt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==fa&&Z!==Rs&&(fe.getTransfer(Z)===be?(dt!==bn||lt!==ki)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",Z)),b}function Ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=St,this.resetTextureUnits=L,this.getTextureUnits=ct,this.setTextureUnits=vt,this.setTexture2D=mt,this.setTexture2DArray=Mt,this.setTexture3D=gt,this.setTextureCube=xt,this.rebindTextures=ge,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=yt,this.dispose=Y}function jM(s,t){function e(i,n=Rs){let r,o=fe.getTransfer(n);if(i===ki)return s.UNSIGNED_BYTE;if(i===Kc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Qc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Pf)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===If)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cf)return s.BYTE;if(i===Rf)return s.SHORT;if(i===Ro)return s.UNSIGNED_SHORT;if(i===$c)return s.INT;if(i===Sn)return s.UNSIGNED_INT;if(i===Un)return s.FLOAT;if(i===Mn)return s.HALF_FLOAT;if(i===Lf)return s.ALPHA;if(i===Df)return s.RGB;if(i===bn)return s.RGBA;if(i===Ms)return s.DEPTH_COMPONENT;if(i===Cs)return s.DEPTH_STENCIL;if(i===jc)return s.RED;if(i===th)return s.RED_INTEGER;if(i===sr)return s.RG;if(i===eh)return s.RG_INTEGER;if(i===ih)return s.RGBA_INTEGER;if(i===Ba||i===za||i===ka||i===Va)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nh||i===sh||i===rh||i===oh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===lh||i===ch||i===hh||i===uh||i===Ga||i===fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ah||i===lh)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ch)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===hh)return r.COMPRESSED_R11_EAC;if(i===uh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ga)return r.COMPRESSED_RG11_EAC;if(i===fh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===_h||i===vh||i===xh||i===yh||i===Sh||i===Mh||i===bh||i===wh||i===Th||i===Eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===dh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_h)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Th)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ah||i===Ch||i===Rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ah)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ph||i===Ih||i===Ha||i===Lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ir?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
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

}`,sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ci({vertexShader:tb,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends ns{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,_=typeof XRWebGLBinding<"u",m=new sd,g={},x=e.getContextAttributes(),M=null,y=null,w=[],T=[],v=new Ut,S=null,P=null,A=new Bi;A.viewport=new ke;let O=new Bi;O.viewport=new ke;let N=[A,O],J=new Xc,D=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let mt=w[it];return mt===void 0&&(mt=new Mo,w[it]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(it){let mt=w[it];return mt===void 0&&(mt=new Mo,w[it]=mt),mt.getGripSpace()},this.getHand=function(it){let mt=w[it];return mt===void 0&&(mt=new Mo,w[it]=mt),mt.getHandSpace()};function q(it){let mt=T.indexOf(it.inputSource);if(mt===-1)return;let Mt=w[mt];Mt!==void 0&&(Mt.update(it.inputSource,it.frame,c||o),Mt.dispatchEvent({type:it.type,data:it.inputSource}))}function G(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",at);for(let it=0;it<w.length;it++){let mt=T[it];mt!==null&&(T[it]=null,w[it].disconnect(mt))}D=null,Y=null,m.reset();for(let it in g)delete g[it];if(t.setRenderTarget(M),u=null,f=null,d=null,n=null,y=null,St.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let it=P.camera;it.fov=P.fov,it.zoom=P.zoom,it.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(it){if(n=it,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",G),n.addEventListener("inputsourceschange",at),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,gt=null,xt=null;x.depth&&(xt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=x.stencil?Cs:Ms,gt=x.stencil?Ir:Sn);let Ct={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ct),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ti(f.textureWidth,f.textureHeight,{format:bn,type:ki,depthTexture:new $n(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Ti(u.framebufferWidth,u.framebufferHeight,{format:bn,type:ki,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),St.setContext(n),St.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function at(it){for(let mt=0;mt<it.removed.length;mt++){let Mt=it.removed[mt],gt=T.indexOf(Mt);gt>=0&&(T[gt]=null,w[gt].disconnect(Mt))}for(let mt=0;mt<it.added.length;mt++){let Mt=it.added[mt],gt=T.indexOf(Mt);if(gt===-1){for(let Ct=0;Ct<w.length;Ct++)if(Ct>=T.length){T.push(Mt),gt=Ct;break}else if(T[Ct]===null){T[Ct]=Mt,gt=Ct;break}if(gt===-1)break}let xt=w[gt];xt&&xt.connect(Mt)}}function Q(it,mt){mt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(mt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(n===null)return;let mt=it.near,Mt=it.far;m.texture!==null&&(m.depthNear>0&&(mt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),J.near=O.near=A.near=mt,J.far=O.far=A.far=Mt,(D!==J.near||Y!==J.far)&&(n.updateRenderState({depthNear:J.near,depthFar:J.far}),D=J.near,Y=J.far),J.layers.mask=it.layers.mask|6,A.layers.mask=J.layers.mask&-5,O.layers.mask=J.layers.mask&-3;let gt=it.parent,xt=J.cameras;Q(J,gt);for(let Ct=0;Ct<xt.length;Ct++)Q(xt[Ct],gt);J.projectionMatrix.copy(A.projectionMatrix),J.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&it.isPerspectiveCamera&&(P={camera:it,fov:it.fov,zoom:it.zoom}),L(it,J,gt)};function L(it,mt,Mt){Mt===null?it.matrix.copy(mt.matrixWorld):(it.matrix.copy(Mt.matrixWorld),it.matrix.invert(),it.matrix.multiply(mt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(mt.projectionMatrix),it.projectionMatrixInverse.copy(mt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=_c*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=it)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(J)},this.getCameraTexture=function(it){return g[it]};let ct=null;function vt(it,mt){if(h=mt.getViewerPose(c||o),p=mt,h!==null){let Mt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let gt=!1;Mt.length!==J.cameras.length&&(J.cameras.length=0,gt=!0);for(let wt=0;wt<Mt.length;wt++){let Wt=Mt[wt],It=null;if(u!==null)It=u.getViewport(Wt);else{let jt=d.getViewSubImage(f,Wt);It=jt.viewport,wt===0&&(t.setRenderTargetTextures(y,jt.colorTexture,jt.depthStencilTexture),t.setRenderTarget(y))}let Rt=N[wt];Rt===void 0&&(Rt=new Bi,Rt.layers.enable(wt),Rt.viewport=new ke,N[wt]=Rt),Rt.matrix.fromArray(Wt.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(Wt.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(It.x,It.y,It.width,It.height),wt===0&&(J.matrix.copy(Rt.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),gt===!0&&J.cameras.push(Rt)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let wt=d.getDepthInformation(Mt[0]);wt&&wt.isValid&&wt.texture&&m.init(wt,n.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let wt=0;wt<Mt.length;wt++){let Wt=Mt[wt].camera;if(Wt){let It=g[Wt];It||(It=new wa,g[Wt]=It);let Rt=d.getCameraImage(Wt);It.sourceTexture=Rt}}}}for(let Mt=0;Mt<w.length;Mt++){let gt=T[Mt],xt=w[Mt];gt!==null&&xt!==void 0&&xt.update(gt,mt,c||o)}ct&&ct(it,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),p=null}let St=new h0;St.setAnimationLoop(vt),this.setAnimationLoop=function(it){ct=it},this.dispose=function(){}}},ib=new ve,y0=new Jt;y0.set(-1,0,0,0,1,0,0,0,1);function nb(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Vf(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,x,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ri&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ri&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(y0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ri&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function sb(s,t,e,i){let n={},r={};function o(x,M){let y=M.program;i.uniformBlockBinding(x,y,n[x.id])}function a(x,M){let y=n[x.id];y===void 0&&(p(x),y=l(x),n[x.id]=y,x.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(x,w);let T=t.render.frame;r[x.id]!==T&&(c(x),r[x.id]=T)}function l(x){let M=s.createBuffer(),y=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(x){let M=n[x.id],y=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,v=y.length;T<v;T++){let S=y[T];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],T,P,w);else h(S,T,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(x,M,y,w){if(f(x,M,y,w)===!0){let T=x.__offset,v=x.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let A=v[P],O=_(A,!0);d(A,x.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,x.__data)}}function d(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function f(x,M,y,w){let T=x.value,v=M+"_"+y;if(Array.isArray(T)){w[v]===void 0&&(w[v]=[]);let S=w[v],P=!1;for(let A=0;A<T.length;A++)u(T[A],S,A)===!0&&(P=!0);return P}return u(T,w,v)}function u(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let w=M[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let M=x.uniforms,y=0,w=16;for(let v=0,S=M.length;v<S;v++){let P=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,O=P.length;A<O;A++){let N=P[A],J=Array.isArray(N.value)?N.value:[N.value],D=Array.isArray(M[v])||Array.isArray(N.value),Y=y;for(let G=0,at=J.length;G<at;G++){let Q=J[G],L=_(Q,D),ct=y%w,vt=ct%L.boundary,St=ct+vt;y+=vt,St!==0&&w-St<L.storage&&(y+=w-St),G===0&&(Y=y),y+=L.storage}let q=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new q((y-Y)/Float32Array.BYTES_PER_ELEMENT),N.__offset=Y}}let T=y%w;return T>0&&(y+=w-T),x.__size=y,x.__cache={},this}function _(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let M=x.target;M.removeEventListener("dispose",m),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:o,update:a,dispose:g}}var rb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function ob(){return os===null&&(os=new xa(rb,16,16,sr,Mn),os.name="DFG_LUT",os.minFilter=Si,os.magFilter=Si,os.wrapS=is,os.wrapT=is,os.generateMipmaps=!1,os.needsUpdate=!0),os}var Uh=class{constructor(t={}){let{canvas:e=Nm(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=ki}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=u,m=new Set([ih,eh,th]),g=new Set([ki,Sn,Ro,Ir,Kc,Qc]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,T=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,O=!1,N=null,J=null,D=null,Y=null;this._outputColorSpace=Ki;let q=0,G=0,at=null,Q=-1,L=null,ct=new ke,vt=new ke,St=null,it=new qt(0),mt=0,Mt=e.width,gt=e.height,xt=1,Ct=null,Ht=null,wt=new ke(0,0,Mt,gt),Wt=new ke(0,0,Mt,gt),It=!1,Rt=new Qs,jt=new Mc,Kt=!1,st=!1,Zt=new ve,Ae=new F,me=new ke,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Se(){return at===null?xt:1}let k=i;function ie(E,z){return e.getContext(E,z)}let re,kt,yt,Qt,Pt,Ot,C,b,Z,dt,lt,_t,B,R,U,V,I,H,$,ut,ot,ht,W;try{let E={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",nt,!1),k===null){let z="webgl2";if(k=ie(z,E),k===null)throw ie(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(E){throw e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Yt("WebGLRenderer: "+E.message),E}function tt(){re=new _S(k),re.init(),ot=new jM(k,re),kt=new oS(k,re,t,ot),yt=new KM(k,re),kt.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),J=k.createFramebuffer(),D=k.createFramebuffer(),Y=k.createFramebuffer(),Qt=new yS(k),Pt=new OM,Ot=new QM(k,re,yt,Pt,kt,ot,Qt),C=new gS(A),b=new Mv(k),ht=new sS(k,b),Z=new vS(k,b,Qt,ht),dt=new MS(k,Z,b,ht,Qt),H=new SS(k,kt,Ot),U=new aS(Pt),lt=new UM(A,C,re,kt,ht,U),_t=new nb(A,Pt),B=new zM,R=new XM(re),I=new nS(A,C,yt,dt,p,l),V=new $M(A,dt,kt),W=new sb(k,Qt,kt,yt),$=new rS(k,re,Qt),ut=new xS(k,re,Qt),Qt.programs=lt.programs,A.capabilities=kt,A.extensions=re,A.properties=Pt,A.renderLists=B,A.shadowMap=V,A.state=yt,A.info=Qt}_!==ki&&(P=new wS(_,e.width,e.height,a,n,r));let X=new rd(A,k);this.xr=X,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(E){E!==void 0&&(xt=E,this.setSize(Mt,gt,!1))},this.getSize=function(E){return E.set(Mt,gt)},this.setSize=function(E,z,rt=!0){if(X.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=E,gt=z,e.width=Math.floor(E*xt),e.height=Math.floor(z*xt),rt===!0&&(e.style.width=E+"px",e.style.height=z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Mt*xt,gt*xt).floor()},this.setDrawingBufferSize=function(E,z,rt){Mt=E,gt=z,xt=rt,e.width=Math.floor(E*rt),e.height=Math.floor(z*rt),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(_===ki){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ct)},this.getViewport=function(E){return E.copy(wt)},this.setViewport=function(E,z,rt,K){E.isVector4?wt.set(E.x,E.y,E.z,E.w):wt.set(E,z,rt,K),yt.viewport(ct.copy(wt).multiplyScalar(Se()).round())},this.getScissor=function(E){return E.copy(Wt)},this.setScissor=function(E,z,rt,K){E.isVector4?Wt.set(E.x,E.y,E.z,E.w):Wt.set(E,z,rt,K),yt.scissor(vt.copy(Wt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(E){yt.setScissorTest(It=E)},this.setOpaqueSort=function(E){Ct=E},this.setTransparentSort=function(E){Ht=E},this.getClearColor=function(E){return E.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,rt=!0){let K=0;if(E){let et=!1;if(at!==null){let Tt=at.texture.format;et=m.has(Tt)}if(et){let Tt=at.texture.type,Dt=g.has(Tt),bt=I.getClearColor(),At=I.getClearAlpha(),Bt=bt.r,$t=bt.g,he=bt.b;Dt?(x[0]=Bt,x[1]=$t,x[2]=he,x[3]=At,k.clearBufferuiv(k.COLOR,0,x)):(M[0]=Bt,M[1]=$t,M[2]=he,M[3]=At,k.clearBufferiv(k.COLOR,0,M))}else K|=k.COLOR_BUFFER_BIT}z&&(K|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),I.dispose(),B.dispose(),R.dispose(),Ot.dispose(),Pt.dispose(),C.dispose(),dt.dispose(),Z.dispose(),ht.dispose(),W.dispose(),lt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Pe),X.removeEventListener("sessionend",Me),ci.stop()};function j(E){E.preventDefault(),Bf("WebGLRenderer: Context Lost."),O=!0}function ft(){Bf("WebGLRenderer: Context Restored."),O=!1;let E=Qt.autoReset,z=V.enabled,rt=V.autoUpdate,K=V.needsUpdate,et=V.type;tt(),Qt.autoReset=E,V.enabled=z,V.autoUpdate=rt,V.needsUpdate=K,V.type=et}function nt(E){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pt(E){let z=E.target;z.removeEventListener("dispose",pt),Vt(z)}function Vt(E){Gt(E),Pt.remove(E)}function Gt(E){let z=Pt.get(E).programs;z!==void 0&&(z.forEach(function(rt){lt.releaseProgram(rt)}),E.isShaderMaterial&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,rt,K,et,Tt){z===null&&(z=te);let Dt=et.isMesh&&et.matrixWorld.determinantAffine()<0,bt=In(E,z,rt,K,et);yt.setMaterial(K,Dt);let At=rt.index,Bt=1;if(K.wireframe===!0){if(At=Z.getWireframeAttribute(rt),At===void 0)return;Bt=2}let $t=rt.drawRange,he=rt.attributes.position,Nt=$t.start*Bt,ue=($t.start+$t.count)*Bt;Tt!==null&&(Nt=Math.max(Nt,Tt.start*Bt),ue=Math.min(ue,(Tt.start+Tt.count)*Bt)),At!==null?(Nt=Math.max(Nt,0),ue=Math.min(ue,At.count)):he!=null&&(Nt=Math.max(Nt,0),ue=Math.min(ue,he.count));let ri=ue-Nt;if(ri<0||ri===1/0)return;ht.setup(et,K,bt,rt,At);let Fe,Le=$;if(At!==null&&(Fe=b.get(At),Le=ut,Le.setIndex(Fe)),et.isMesh)K.wireframe===!0?(yt.setLineWidth(K.wireframeLinewidth*Se()),Le.setMode(k.LINES)):Le.setMode(k.TRIANGLES);else if(et.isLine){let Ni=K.linewidth;Ni===void 0&&(Ni=1),yt.setLineWidth(Ni*Se()),et.isLineSegments?Le.setMode(k.LINES):et.isLineLoop?Le.setMode(k.LINE_LOOP):Le.setMode(k.LINE_STRIP)}else et.isPoints?Le.setMode(k.POINTS):et.isSprite&&Le.setMode(k.TRIANGLES);if(et.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Le.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Ni=et._multiDrawStarts,Ft=et._multiDrawCounts,$i=et._multiDrawCount,ye=At?b.get(At).bytesPerElement:1,xr=Pt.get(K).currentProgram.getUniforms();for(let Fi=0;Fi<$i;Fi++)xr.setValue(k,"_gl_DrawID",Fi),Le.render(Ni[Fi]/ye,Ft[Fi])}else if(et.isInstancedMesh)Le.renderInstances(Nt,ri,et.count);else if(rt.isInstancedBufferGeometry){let Ni=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ft=Math.min(rt.instanceCount,Ni);Le.renderInstances(Nt,ri,Ft)}else Le.render(Nt,ri)};function xe(E,z,rt,K){N!==null&&E.isNodeMaterial&&N.setObject(K,E),Kt===!0&&U.setState(E,rt,!1),E.transparent===!0&&E.side===yn&&E.forceSinglePass===!1?(E.side=Ri,E.needsUpdate=!0,gn(E,z,K),E.side=nr,E.needsUpdate=!0,gn(E,z,K),E.side=yn):gn(E,z,K)}this.compile=function(E,z,rt=null){rt===null&&(rt=E),N!==null&&N.renderStart(E,z,rt),T=R.get(rt),T.init(z),S.push(T),rt.traverseVisible(function(et){et.isLight&&et.layers.test(z.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),E!==rt&&E.traverseVisible(function(et){et.isLight&&et.layers.test(z.layers)&&(T.pushLight(et),et.castShadow&&T.pushShadow(et))}),T.setupLights(),N!==null&&N.updateLights(T.state.lightsArray),st=this.localClippingEnabled,Kt=U.init(this.clippingPlanes,st),Kt===!0&&U.setGlobalState(this.clippingPlanes,z),N!==null&&V.render(T.state.shadowsArray,rt,z);let K=new Set;return E.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Tt=et.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){let bt=Tt[Dt];xe(bt,rt,z,et),K.add(bt)}else xe(Tt,rt,z,et),K.add(Tt)}),T=S.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(E,z,rt=null){let K=this.compile(E,z,rt);return new Promise(et=>{function Tt(){if(K.forEach(function(Dt){let At=Pt.get(Dt).currentProgram;(At===void 0||At.isReady())&&K.delete(Dt)}),K.size===0){et(E);return}setTimeout(Tt,10)}re.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Be=null;function Ce(E){Be&&Be(E)}function Pe(){ci.stop()}function Me(){ci.start()}let ci=new h0;ci.setAnimationLoop(Ce),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(E){Be=E,X.setAnimationLoop(E),E===null?ci.stop():ci.start()},X.addEventListener("sessionstart",Pe),X.addEventListener("sessionend",Me),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;N!==null&&N.renderStart(E,z);let rt=X.enabled===!0&&X.isPresenting===!0,K=P!==null&&(at===null||rt)&&P.begin(A,at);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(z),z=X.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,z,at),T=R.get(E,S.length),T.init(z),T.state.textureUnits=Ot.getTextureUnits(),S.push(T),Zt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?jt.setFromArrayCamera(z):Rt.setFromProjectionMatrix(Zt,Dn,z.reversedDepth),st=this.localClippingEnabled,Kt=U.init(this.clippingPlanes,st),w=B.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let Dt=A.xr.getDepthSensingMesh();Dt!==null&&Ie(Dt,z,-1/0,A.sortObjects)}Ie(E,z,0,A.sortObjects),w.finish(),N!==null&&N.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(Ct,Ht),ge=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ge&&I.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Kt===!0&&U.beginShadows();let et=T.state.shadowsArray;if(V.render(et,E,z),Kt===!0&&U.endShadows(),(K&&P.hasRenderPass())===!1){let Dt=w.opaque,bt=w.transmissive;if(T.setupLights(),z.isArrayCamera){let At=z.cameras;if(bt.length>0)for(let Bt=0,$t=At.length;Bt<$t;Bt++){let he=At[Bt];mn(Dt,bt,E,he)}ge&&I.render(E);for(let Bt=0,$t=At.length;Bt<$t;Bt++){let he=At[Bt];Di(w,E,he,he.viewport)}}else bt.length>0&&mn(Dt,bt,E,z),ge&&I.render(E),Di(w,E,z)}at!==null&&G===0&&(Ot.updateMultisampleRenderTarget(at),Ot.updateRenderTargetMipmap(at)),K&&P.end(A),E.isScene===!0&&E.onAfterRender(A,E,z),ht.resetDefaultState(),Q=-1,L=null,S.pop(),S.length>0?(T=S[S.length-1],Ot.setTextureUnits(T.state.textureUnits),Kt===!0&&U.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,N!==null&&N.renderEnd()};function Ie(E,z,rt,K){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)rt=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){let Dt=z.isArrayCamera?jt:Rt;if(!E.frustumCulled||E.intersectsFrustum(Dt)){K&&me.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Zt);let bt=dt.update(E),At=E.material;At.visible&&w.push(E,bt,At,rt,me.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Dt=z.isArrayCamera?jt:Rt;if(!E.frustumCulled||E.intersectsFrustum(Dt)){let bt=dt.update(E),At=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),me.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),me.copy(bt.boundingSphere.center)),me.applyMatrix4(E.matrixWorld).applyMatrix4(Zt)),Array.isArray(At)){let Bt=bt.groups;for(let $t=0,he=Bt.length;$t<he;$t++){let Nt=Bt[$t],ue=At[Nt.materialIndex];ue&&ue.visible&&w.push(E,bt,ue,rt,me.z,Nt,z)}}else At.visible&&w.push(E,bt,At,rt,me.z,null,z)}}}let Tt=E.children;for(let Dt=0,bt=Tt.length;Dt<bt;Dt++)Ie(Tt[Dt],z,rt,K)}function Di(E,z,rt,K){let{opaque:et,transmissive:Tt,transparent:Dt}=E;T.setupLightsView(rt),Kt===!0&&U.setGlobalState(A.clippingPlanes,rt),K&&yt.viewport(ct.copy(K)),et.length>0&&Ze(et,z,rt),Tt.length>0&&Ze(Tt,z,rt),Dt.length>0&&Ze(Dt,z,rt),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function mn(E,z,rt,K){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){let Nt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new Ti(1,1,{generateMipmaps:!0,type:Nt?Mn:ki,minFilter:As,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Tt=T.state.transmissionRenderTarget[K.id],Dt=K.viewport||ct;Tt.setSize(Dt.z*A.transmissionResolutionScale,Dt.w*A.transmissionResolutionScale);let bt=A.getRenderTarget(),At=A.getActiveCubeFace(),Bt=A.getActiveMipmapLevel();A.setRenderTarget(Tt),A.getClearColor(it),mt=A.getClearAlpha(),mt<1&&A.setClearColor(16777215,.5),A.clear(),ge&&I.render(rt);let $t=A.toneMapping;A.toneMapping=rs;let he=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),Kt===!0&&U.setGlobalState(A.clippingPlanes,K),Ze(E,rt,K),Ot.updateMultisampleRenderTarget(Tt),Ot.updateRenderTargetMipmap(Tt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ue=0,ri=z.length;ue<ri;ue++){let Fe=z[ue],{object:Le,geometry:Ni,material:Ft,group:$i}=Fe;if(Ft.side===yn&&Le.layers.test(K.layers)){let ye=Ft.side;Ft.side=Ri,Ft.needsUpdate=!0,si(Le,rt,K,Ni,Ft,$i),Ft.side=ye,Ft.needsUpdate=!0,Nt=!0}}Nt===!0&&(Ot.updateMultisampleRenderTarget(Tt),Ot.updateRenderTargetMipmap(Tt))}A.setRenderTarget(bt,At,Bt),A.setClearColor(it,mt),he!==void 0&&(K.viewport=he),A.toneMapping=$t}function Ze(E,z,rt){let K=z.isScene===!0?z.overrideMaterial:null;for(let et=0,Tt=E.length;et<Tt;et++){let Dt=E[et],{object:bt,geometry:At,group:Bt}=Dt,$t=Dt.material;$t.allowOverride===!0&&K!==null&&($t=K),bt.layers.test(rt.layers)&&si(bt,z,rt,At,$t,Bt)}}function si(E,z,rt,K,et,Tt){N!==null&&et.isNodeMaterial&&N.setObject(E,et),E.onBeforeRender(A,z,rt,K,et,Tt),E.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),et.onBeforeRender(A,z,rt,K,E,Tt),et.transparent===!0&&et.side===yn&&et.forceSinglePass===!1?(et.side=Ri,et.needsUpdate=!0,A.renderBufferDirect(rt,z,K,et,E,Tt),et.side=nr,et.needsUpdate=!0,A.renderBufferDirect(rt,z,K,et,E,Tt),et.side=yn):A.renderBufferDirect(rt,z,K,et,E,Tt),E.onAfterRender(A,z,rt,K,et,Tt)}function hi(E){let z=0;for(let rt of E)rt.texture!==null&&z++;return z}function gn(E,z,rt){z.isScene!==!0&&(z=te);let K=Pt.get(E),et=T.state.lights,Tt=T.state.shadowsArray,Dt=et.state.version,bt=lt.getParameters(E,et.state,Tt,z,rt,T.state.lightProbeGridArray),At=lt.getProgramCacheKey(bt),Bt=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,K.fog=z.fog;let $t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=C.get(E.envMap||K.environment,$t),K.envMapRotation=K.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Bt===void 0&&(E.addEventListener("dispose",pt),Bt=new Map,K.programs=Bt,K.programVariants=new Map);let he=Bt.get(At);if(he!==void 0){if(K.currentProgram===he&&K.lightsStateVersion===Dt)return Je(E,bt),he}else bt.uniforms=lt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,rt,bt),E.onBeforeCompile(bt,A),he=lt.acquireProgram(bt,At),Bt.set(At,he),K.uniforms=bt.uniforms;let Nt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Nt.clippingPlanes=U.uniform),Je(E,bt),K.needsLights=Nl(E),K.lightsStateVersion=Dt,K.needsLights&&(Nt.ambientLightColor.value=et.state.ambient,Nt.lightProbe.value=et.state.probe,Nt.sunLights.value=et.state.sun,Nt.sunLightShadows.value=et.state.sunShadow,Nt.directionalLights.value=et.state.directional,Nt.directionalLightShadows.value=et.state.directionalShadow,Nt.spotLights.value=et.state.spot,Nt.spotLightShadows.value=et.state.spotShadow,Nt.rectAreaLights.value=et.state.rectArea,Nt.ltc_1.value=et.state.rectAreaLTC1,Nt.ltc_2.value=et.state.rectAreaLTC2,Nt.pointLights.value=et.state.point,Nt.pointLightShadows.value=et.state.pointShadow,Nt.hemisphereLights.value=et.state.hemi,Nt.sunShadowMatrix.value=et.state.sunShadowMatrix,Nt.sunShadowCascade.value=et.state.sunShadowCascade,Nt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Nt.spotLightMatrix.value=et.state.spotLightMatrix,Nt.spotLightMap.value=et.state.spotLightMap,Nt.pointShadowMatrix.value=et.state.pointShadowMatrix),K.numLightProbeGrids=hi(T.state.lightProbeGridArray),K.currentProgram=he,K.uniformsList=null,he}function to(E,z,rt,K,et){let Tt=Pt.get(E),Dt=Tt.currentProgram.id+","+K+","+et,bt=Tt.programVariants.get(Dt);return bt===void 0?(bt=gn(E,z,rt),Tt.programVariants.set(Dt,bt)):(Tt.currentProgram=bt,Tt.uniformsList=null,Tt.outputColorSpace=K,Tt.toneMapping=et),bt}function ui(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Po.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Je(E,z){let rt=Pt.get(E);rt.outputColorSpace=z.outputColorSpace,rt.batching=z.batching,rt.batchingColor=z.batchingColor,rt.instancing=z.instancing,rt.instancingColor=z.instancingColor,rt.instancingMorph=z.instancingMorph,rt.skinning=z.skinning,rt.morphTargets=z.morphTargets,rt.morphNormals=z.morphNormals,rt.morphColors=z.morphColors,rt.morphTargetsCount=z.morphTargetsCount,rt.numClippingPlanes=z.numClippingPlanes,rt.numIntersection=z.numClipIntersection,rt.vertexAlphas=z.vertexAlphas,rt.vertexTangents=z.vertexTangents,rt.toneMapping=z.toneMapping}function In(E,z,rt,K,et){z.isScene!==!0&&(z=te),Ot.resetTextureUnits();let Tt=z.fog,Dt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?z.environment:null,bt=at===null?A.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:fe.workingColorSpace,At=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Bt=C.get(K.envMap||Dt,At),$t=K.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,he=!!rt.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Nt=!!rt.morphAttributes.position,ue=!!rt.morphAttributes.normal,ri=!!rt.morphAttributes.color,Fe=rs;K.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Fe=A.toneMapping);let Le=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ni=Le!==void 0?Le.length:0,Ft=Pt.get(K),$i=T.state.lights;if(Kt===!0&&(st===!0||E!==L)){let He=E===L&&K.id===Q;U.setState(K,E,He)}let ye=!1,xr=!1;K.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==$i.state.version||et.isBatchedMesh&&Ft.batching===!1||!et.isBatchedMesh&&Ft.batching===!0||et.isBatchedMesh&&Ft.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Ft.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Ft.instancing===!1||!et.isInstancedMesh&&Ft.instancing===!0||et.isSkinnedMesh&&Ft.skinning===!1||!et.isSkinnedMesh&&Ft.skinning===!0||et.isInstancedMesh&&Ft.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Ft.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Ft.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Ft.instancingMorph===!1&&et.morphTexture!==null||Ft.envMap!==Bt||K.fog===!0&&Ft.fog!==Tt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==U.numPlanes||Ft.numIntersection!==U.numIntersection)||Ft.vertexAlphas!==$t||Ft.vertexTangents!==he||Ft.morphTargets!==Nt||Ft.morphNormals!==ue||Ft.morphColors!==ri||Ft.morphTargetsCount!==Ni||Ft.numLightProbeGrids!==hi(T.state.lightProbeGridArray)?ye=!0:(Ft.outputColorSpace!==bt||Ft.toneMapping!==Fe)&&(xr=!0):(ye=!0,Ft.__version=K.version);let Fi=Ft.currentProgram;(ye===!0||xr===!0)&&(Fi=xr===!0?to(K,z,et,bt,Fe):gn(K,z,et),N&&K.isNodeMaterial&&N.onUpdateProgram(K,Fi,Ft));let Fl=!1,Hs=!1,yr=!1,_e=Fi.getUniforms(),wi=Ft.uniforms;if(yt.useProgram(Fi.program)&&(Fl=!0,Hs=!0,yr=!0),K.id!==Q&&(Q=K.id,Hs=!0),Fl||L!==E){yt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(k,"projectionMatrix",E.projectionMatrix),_e.setValue(k,"viewMatrix",E.matrixWorldInverse);let _i=_e.map.cameraPosition;_i!==void 0&&_i.setValue(k,Ae.setFromMatrixPosition(E.matrixWorld)),kt.logarithmicDepthBuffer&&_e.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&_e.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),L!==E&&(L=E,Hs=!0,yr=!0)}if(Ft.needsLights&&($i.state.sunShadowMap.length>0&&_e.setValue(k,"sunShadowMap",$i.state.sunShadowMap,Ot),$i.state.directionalShadowMap.length>0&&_e.setValue(k,"directionalShadowMap",$i.state.directionalShadowMap,Ot),$i.state.spotShadowMap.length>0&&_e.setValue(k,"spotShadowMap",$i.state.spotShadowMap,Ot),$i.state.pointShadowMap.length>0&&_e.setValue(k,"pointShadowMap",$i.state.pointShadowMap,Ot)),et.isSkinnedMesh){_e.setOptional(k,et,"bindMatrix"),_e.setOptional(k,et,"bindMatrixInverse");let He=et.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),_e.setValue(k,"boneTexture",He.boneTexture,Ot))}et.isBatchedMesh&&(_e.setOptional(k,et,"batchingTexture"),_e.setValue(k,"batchingTexture",et._matricesTexture,Ot),_e.setOptional(k,et,"batchingIdTexture"),_e.setValue(k,"batchingIdTexture",et._indirectTexture,Ot),_e.setOptional(k,et,"batchingColorTexture"),et._colorsTexture!==null&&_e.setValue(k,"batchingColorTexture",et._colorsTexture,Ot));let Xn=rt.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&H.update(et,rt,Fi),(Hs||Ft.receiveShadow!==et.receiveShadow)&&(Ft.receiveShadow=et.receiveShadow,_e.setValue(k,"receiveShadow",et.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&z.environment!==null&&(wi.envMapIntensity.value=z.environmentIntensity),wi.dfgLUT!==void 0&&(wi.dfgLUT.value=ob()),Hs){if(_e.setValue(k,"toneMappingExposure",A.toneMappingExposure),Ft.needsLights&&ea(wi,yr),Tt&&K.fog===!0&&_t.refreshFogUniforms(wi,Tt),_t.refreshMaterialUniforms(wi,K,xt,gt,T.state.transmissionRenderTarget[E.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let He=y,_i=0;for(let ms of T.state.lightProbeGridArray)ms.texture!==null&&(He.textures[_i]=ms.texture,He.min[_i]=ms.boundingBox.min,He.max[_i]=ms.boundingBox.max,He.resolution[_i]=ms.resolution,_i++);for(let ms in He)He[ms].length=_i;wi.probesSH.value=He.textures,wi.probesMin.value=He.min,wi.probesMax.value=He.max,wi.probesResolution.value=He.resolution}Po.upload(k,ui(Ft),wi,Ot)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Po.upload(k,ui(Ft),wi,Ot),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&_e.setValue(k,"center",et.center),_e.setValue(k,"modelViewMatrix",et.modelViewMatrix),_e.setValue(k,"normalMatrix",et.normalMatrix),_e.setValue(k,"modelMatrix",et.matrixWorld),K.uniformsGroups!==void 0){let He=K.uniformsGroups;for(let _i=0,ms=He.length;_i<ms;_i++){let Mp=He[_i];W.update(Mp,Fi),W.bind(Mp,Fi)}}return Fi}function ea(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Nl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(E,z,rt){let K=Pt.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Pt.get(E.texture).__webglTexture=z,Pt.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:rt,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let rt=Pt.get(E);rt.__webglFramebuffer=z,rt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,rt=0){at=E,q=z,G=rt;let K=null,et=!1,Tt=!1;if(E){let bt=Pt.get(E);if(bt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(k.FRAMEBUFFER,bt.__webglFramebuffer),ct.copy(E.viewport),vt.copy(E.scissor),St=E.scissorTest,yt.viewport(ct),yt.scissor(vt),yt.setScissorTest(St),Q=-1;return}else if(bt.__webglFramebuffer===void 0)Ot.setupRenderTarget(E);else if(bt.__hasExternalTextures)Ot.rebindTextures(E,Pt.get(E.texture).__webglTexture,Pt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $t=E.depthTexture;if(bt.__boundDepthTexture!==$t){if($t!==null&&Pt.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Tt=!0);let Bt=Pt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Bt[z])?K=Bt[z][rt]:K=Bt[z],et=!0):E.samples>0&&Ot.useMultisampledRTT(E)===!1?K=Pt.get(E).__webglMultisampledFramebuffer:Array.isArray(Bt)?K=Bt[rt]:K=Bt,ct.copy(E.viewport),vt.copy(E.scissor),St=E.scissorTest}else ct.copy(wt).multiplyScalar(xt).floor(),vt.copy(Wt).multiplyScalar(xt).floor(),St=It;if(rt!==0&&(K=J),yt.bindFramebuffer(k.FRAMEBUFFER,K)&&yt.drawBuffers(E,K),yt.viewport(ct),yt.scissor(vt),yt.setScissorTest(St),et){let bt=Pt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,rt)}else if(Tt){let bt=z;for(let At=0;At<E.textures.length;At++){let Bt=Pt.get(E.textures[At]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+At,Bt.__webglTexture,rt,bt)}}else if(E!==null&&rt!==0){let bt=Pt.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,rt)}Q=-1};function Gs(E){let z=Pt.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=kt.textureFormatReadable(E.format),z.__typeReadable=kt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,rt,K,et,Tt,Dt,bt=0){if(!(E&&E.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt],Array.isArray(At)&&(At=At[0])),At){yt.bindFramebuffer(k.FRAMEBUFFER,At);try{let Bt=E.textures[bt],$t=Bt.format,he=Bt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+bt);let Nt=Gs(Bt);if(Nt.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-K&&rt>=0&&rt<=E.height-et&&k.readPixels(z,rt,K,et,ot.convert($t),ot.convert(he),Tt)}finally{let Bt=at!==null?Pt.get(at).__webglFramebuffer:null;yt.bindFramebuffer(k.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(E,z,rt,K,et,Tt,Dt,bt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Pt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt],Array.isArray(At)&&(At=At[0])),At)if(z>=0&&z<=E.width-K&&rt>=0&&rt<=E.height-et){yt.bindFramebuffer(k.FRAMEBUFFER,At);let Bt=E.textures[bt],$t=Bt.format,he=Bt.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+bt);let Nt=Gs(Bt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ue=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.bufferData(k.PIXEL_PACK_BUFFER,Tt.byteLength,k.STREAM_READ),k.readPixels(z,rt,K,et,ot.convert($t),ot.convert(he),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let ri=at!==null?Pt.get(at).__webglFramebuffer:null;yt.bindFramebuffer(k.FRAMEBUFFER,ri);let Fe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Um(k,Fe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ue),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Tt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ue),k.deleteSync(Fe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,rt=0){let K=Math.pow(2,-rt),et=Math.floor(E.image.width*K),Tt=Math.floor(E.image.height*K),Dt=z!==null?z.x:0,bt=z!==null?z.y:0;Ot.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,rt,0,0,Dt,bt,et,Tt),yt.unbindTexture()},this.copyTextureToTexture=function(E,z,rt=null,K=null,et=0,Tt=0){let Dt,bt,At,Bt,$t,he,Nt,ue,ri,Fe=E.isCompressedTexture?E.mipmaps[Tt]:E.image;if(rt!==null)Dt=rt.max.x-rt.min.x,bt=rt.max.y-rt.min.y,At=rt.isBox3?rt.max.z-rt.min.z:1,Bt=rt.min.x,$t=rt.min.y,he=rt.isBox3?rt.min.z:0;else{let _e=Math.pow(2,-et);Dt=Math.floor(Fe.width*_e),bt=Math.floor(Fe.height*_e),E.isDataArrayTexture?At=Fe.depth:E.isData3DTexture?At=Math.floor(Fe.depth*_e):At=1,Bt=0,$t=0,he=0}K!==null?(Nt=K.x,ue=K.y,ri=K.z):(Nt=0,ue=0,ri=0);let Le=ot.convert(z.format),Ni=ot.convert(z.type),Ft;z.isData3DTexture?(Ot.setTexture3D(z,0),Ft=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Ot.setTexture2DArray(z,0),Ft=k.TEXTURE_2D_ARRAY):(Ot.setTexture2D(z,0),Ft=k.TEXTURE_2D),yt.activeTexture(k.TEXTURE0),yt.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),yt.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),yt.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let $i=yt.getParameter(k.UNPACK_ROW_LENGTH),ye=yt.getParameter(k.UNPACK_IMAGE_HEIGHT),xr=yt.getParameter(k.UNPACK_SKIP_PIXELS),Fi=yt.getParameter(k.UNPACK_SKIP_ROWS),Fl=yt.getParameter(k.UNPACK_SKIP_IMAGES);yt.pixelStorei(k.UNPACK_ROW_LENGTH,Fe.width),yt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Fe.height),yt.pixelStorei(k.UNPACK_SKIP_PIXELS,Bt),yt.pixelStorei(k.UNPACK_SKIP_ROWS,$t),yt.pixelStorei(k.UNPACK_SKIP_IMAGES,he);let Hs=E.isDataArrayTexture||E.isData3DTexture,yr=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let _e=Pt.get(E),wi=Pt.get(z),Xn=Pt.get(_e.__renderTarget),He=Pt.get(wi.__renderTarget);yt.bindFramebuffer(k.READ_FRAMEBUFFER,Xn.__webglFramebuffer),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let _i=0;_i<At;_i++)Hs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.get(E).__webglTexture,et,he+_i),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.get(z).__webglTexture,Tt,ri+_i)),k.blitFramebuffer(Bt,$t,Bt+Dt,$t+bt,Nt,ue,Nt+Dt,ue+bt,k.DEPTH_BUFFER_BIT,k.NEAREST);yt.bindFramebuffer(k.READ_FRAMEBUFFER,null),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(et!==0||E.isRenderTargetTexture||Pt.has(E)){let _e=Pt.get(E),wi=Pt.get(z);yt.bindFramebuffer(k.READ_FRAMEBUFFER,D),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Y);for(let Xn=0;Xn<At;Xn++)Hs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.__webglTexture,et,he+Xn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,_e.__webglTexture,et),yr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wi.__webglTexture,Tt,ri+Xn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wi.__webglTexture,Tt),et!==0?k.blitFramebuffer(Bt,$t,Bt+Dt,$t+bt,Nt,ue,Nt+Dt,ue+bt,k.COLOR_BUFFER_BIT,k.NEAREST):yr?k.copyTexSubImage3D(Ft,Tt,Nt,ue,ri+Xn,Bt,$t,Dt,bt):k.copyTexSubImage2D(Ft,Tt,Nt,ue,Bt,$t,Dt,bt);yt.bindFramebuffer(k.READ_FRAMEBUFFER,null),yt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else yr?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ft,Tt,Nt,ue,ri,Dt,bt,At,Le,Ni,Fe.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ft,Tt,Nt,ue,ri,Dt,bt,At,Le,Fe.data):k.texSubImage3D(Ft,Tt,Nt,ue,ri,Dt,bt,At,Le,Ni,Fe):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Tt,Nt,ue,Dt,bt,Le,Ni,Fe.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Tt,Nt,ue,Fe.width,Fe.height,Le,Fe.data):k.texSubImage2D(k.TEXTURE_2D,Tt,Nt,ue,Dt,bt,Le,Ni,Fe);yt.pixelStorei(k.UNPACK_ROW_LENGTH,$i),yt.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ye),yt.pixelStorei(k.UNPACK_SKIP_PIXELS,xr),yt.pixelStorei(k.UNPACK_SKIP_ROWS,Fi),yt.pixelStorei(k.UNPACK_SKIP_IMAGES,Fl),Tt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Ft),yt.unbindTexture()},this.initRenderTarget=function(E){Pt.get(E).__webglFramebuffer===void 0&&Ot.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ot.setTextureCube(E,0):E.isData3DTexture?Ot.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ot.setTexture2DArray(E,0):Ot.setTexture2D(E,0),yt.unbindTexture()},this.resetState=function(){q=0,G=0,at=null,yt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};function Ps(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function R0(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var fn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},tl={duration:.5,overwrite:!1,delay:0},Sd,Pi,Ve,Bn=1e8,Re=1/Bn,dd=Math.PI*2,ab=dd/4,lb=0,P0=Math.sqrt,cb=Math.cos,hb=Math.sin,pi=function(t){return typeof t=="string"},$e=function(t){return typeof t=="function"},Ls=function(t){return typeof t=="number"},$h=function(t){return typeof t>"u"},hs=function(t){return typeof t=="object"},un=function(t){return t!==!1},Md=function(){return typeof window<"u"},zh=function(t){return $e(t)||pi(t)},I0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Hi=Array.isArray,ub=/random\([^)]+\)/g,fb=/,\s*/g,S0=/(?:-?\.?\d|\.)+/gi,bd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ur=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,od=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,wd=/[+-]=-?[.\d]+/,db=/[^,'"\[\]\s]+/gi,pb=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Xe,ls,pd,Td,Tn={},Hh={},L0,D0=function(t){return(Hh=No(t,Tn))&&Wi},Kh=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},el=function(t,e){return!e&&console.warn(t)},N0=function(t,e){return t&&(Tn[t]=e)&&Hh&&(Hh[t]=e)||Tn},il=function(){return 0},mb={suppressEvents:!0,isStart:!0,kill:!1},kh={suppressEvents:!0,kill:!1},gb={suppressEvents:!0},Ed={},or=[],md={},F0,cn={},ad={},M0=30,Vh=[],Ad="",Cd=function(t){var e=t[0],i,n;if(hs(e)||$e(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=Vh.length;n--&&!Vh[n].targetTest(e););i=Vh[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new Ld(t[n],i)))||t.splice(n,1);return t},ar=function(t){return t._gsap||Cd(zn(t))[0]._gsap},Rd=function(t,e,i){return(i=t[e])&&$e(i)?t[e]():$h(i)&&t.getAttribute&&t.getAttribute(e)||i},Qi=function(t,e){return(t=t.split(",")).forEach(e)||t},Ke=function(t){return Math.round(t*1e5)/1e5||0},We=function(t){return Math.round(t*1e7)/1e7||0},Or=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},_b=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},Wh=function(){var t=or.length,e=or.slice(0),i,n;for(md={},or.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Pd=function(t){return!!(t._initted||t._startAt||t.add)},U0=function(t,e,i,n){or.length&&!Pi&&Wh(),t.render(e,i,n||!!(Pi&&e<0&&Pd(t))),or.length&&!Pi&&Wh()},O0=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(db).length<2?e:pi(t)?t.trim():t},B0=function(t){return t},En=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},vb=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},No=function(t,e){for(var i in e)t[i]=e[i];return t},b0=function s(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=hs(e[i])?s(t[i]||(t[i]={}),e[i]):e[i]);return t},Xh=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},Ka=function(t){var e=t.parent||Xe,i=t.keyframes?vb(Hi(t.keyframes)):En;if(un(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},xb=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},z0=function(t,e,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=t[n],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=o,e.parent=e._dp=t,e},Qh=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=e._prev,o=e._next;r?r._next=o:t[i]===e&&(t[i]=o),o?o._prev=r:t[n]===e&&(t[n]=r),e._next=e._prev=e.parent=null},lr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Dr=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},yb=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},gd=function(t,e,i,n){return t._startAt&&(Pi?t._startAt.revert(kh):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},Sb=function s(t){return!t||t._ts&&s(t.parent)},w0=function(t){return t._repeat?Fo(t._tTime,t=t.duration()+t._rDelay)*t:0},Fo=function(t,e){var i=Math.floor(t=We(t/e));return t&&i===t?i-1:i},qh=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},jh=function(t){return t._end=We(t._start+(t._tDur/Math.abs(t._ts||t._rts||Re)||0))},tu=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=We(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),jh(t),i._dirty||Dr(i,t)),t},k0=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=qh(t.rawTime(),e),(!e._dur||ol(0,e.totalDuration(),i)-e._tTime>Re)&&e.render(i,!0)),Dr(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-Re}},cs=function(t,e,i,n){return e.parent&&lr(e),e._start=We((Ls(i)?i:!i&&Yh(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==Xe?On(t,i,e):t._time)+e._delay),e._end=We(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),z0(t,e,"_first","_last",t._sort?"_start":0),Yh(e)||(t._recent=e),n||k0(t,e),t._ts<0&&tu(t,t._tTime),t},V0=function(t,e){return(Tn.ScrollTrigger||Kh("scrollTrigger",e))&&Tn.ScrollTrigger.create(e,t)},G0=function(t,e,i,n,r){if(Fd(t,e,r),!t._initted)return 1;if(!i&&t._pt&&!Pi&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&F0!==hn.frame)return or.push(t),t._lazy=[r,n],1},Mb=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Yh=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},bb=function(t,e,i,n){var r=t.ratio,o=e<0||!e&&(!t._start&&Mb(t)&&!(!t._initted&&Yh(t))||(t._ts<0||t._dp._ts<0)&&!Yh(t))?0:1,a=t._rDelay,l=0,c,h,d;if(a&&t._repeat&&(l=ol(0,t._tDur,e),h=Fo(l,a),t._yoyo&&h&1&&(o=1-o),h!==Fo(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Pi||n||t._zTime===Re||!e&&t._zTime){if(!t._initted&&G0(t,e,n,i,l))return;for(d=t._zTime,t._zTime=e||(i?Re:0),i||(i=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&gd(t,e,i,!0),t._onUpdate&&!i&&wn(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&wn(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&lr(t,1),!i&&!Pi&&(wn(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},wb=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},Uo=function(t,e,i,n){var r=t._repeat,o=We(e)||0,a=t._tTime/t._tDur;return a&&!n&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:We(o*(r+1)+t._rDelay*r):o,a>0&&!n&&tu(t,t._tTime=t._tDur*a),t.parent&&jh(t),i||Dr(t.parent,t),t},T0=function(t){return t instanceof Gi?Dr(t):Uo(t,t._dur)},Tb={_start:0,endTime:il,totalDuration:il},On=function s(t,e,i){var n=t.labels,r=t._recent||Tb,o=t.duration()>=Bn?r.endTime(!1):t._dur,a,l,c;return pi(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1)):a<0?(e in n||(n[e]=o),n[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&i&&(l=l/100*(Hi(i)?i[0]:i).totalDuration()),a>1?s(t,e.substr(0,a-1),i)+l:o+l)):e==null?o:+e},Qa=function(t,e,i){var n=Ls(e[1]),r=(n?2:1)+(t<2?0:1),o=e[r],a,l;if(n&&(o.duration=e[1]),o.parent=i,t){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=un(l.vars.inherit)&&l.parent;o.immediateRender=un(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new ei(e[0],o,e[r+1])},cr=function(t,e){return t||t===0?e(t):e},ol=function(t,e,i){return i<t?t:i>e?e:i},Ii=function(t,e){return!pi(t)||!(e=pb.exec(t))?"":e[1]},Eb=function(t,e,i){return cr(i,function(n){return ol(t,e,n)})},_d=[].slice,H0=function(t,e){return t&&hs(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&hs(t[0]))&&!t.nodeType&&t!==ls},Ab=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var r;return pi(n)&&!e||H0(n,1)?(r=i).push.apply(r,zn(n)):i.push(n)})||i},zn=function(t,e,i){return Ve&&!e&&Ve.selector?Ve.selector(t):pi(t)&&!i&&(pd||!Oo())?_d.call((e||Td).querySelectorAll(t),0):Hi(t)?Ab(t,i):H0(t)?_d.call(t,0):t?[t]:[]},vd=function(t){return t=zn(t)[0]||el("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return zn(e,i.querySelectorAll?i:i===t?el("Invalid scope")||Td.createElement("div"):t)}},W0=function(t){return t.sort(function(){return .5-Math.random()})},X0=function(t){if($e(t))return t;var e=hs(t)?t:{each:t},i=Nr(e.ease),n=e.from||0,r=parseFloat(e.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=e.axis,h=n,d=n;return pi(n)?h=d={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],d=n[1]),function(f,u,p){var _=(p||e).length,m=o[_],g,x,M,y,w,T,v,S,P;if(!m){if(P=e.grid==="auto"?0:(e.grid||[1,Bn])[1],!P){for(v=-Bn;v<(v=p[P++].getBoundingClientRect().left)&&P<_;);P<_&&P--}for(m=o[_]=[],g=l?Math.min(P,_)*h-.5:n%P,x=P===Bn?0:l?_*d/P-.5:n/P|0,v=0,S=Bn,T=0;T<_;T++)M=T%P-g,y=x-(T/P|0),m[T]=w=c?Math.abs(c==="y"?y:M):P0(M*M+y*y),w>v&&(v=w),w<S&&(S=w);n==="random"&&W0(m),m.max=v-S,m.min=S,m.v=_=(parseFloat(e.amount)||parseFloat(e.each)*(P>_?_-1:c?c==="y"?_/P:P:Math.max(P,_/P))||0)*(n==="edges"?-1:1),m.b=_<0?r-_:r,m.u=Ii(e.amount||e.each)||0,i=i&&_<0?kb(i):i}return _=(m[f]-m.min)/m.max||0,We(m.b+(i?i(_):_)*m.v)+m.u}},xd=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=We(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(Ls(i)?0:Ii(i))}},q0=function(t,e){var i=Hi(t),n,r;return!i&&hs(t)&&(n=i=t.radius||Bn,t.values?(t=zn(t.values),(r=!Ls(t[0]))&&(n*=n)):t=xd(t.increment)),cr(e,i?$e(t)?function(o){return r=t(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Bn,h=0,d=t.length,f,u;d--;)r?(f=t[d].x-a,u=t[d].y-l,f=f*f+u*u):f=Math.abs(t[d]-a),f<c&&(c=f,h=d);return h=!n||c<=n?t[h]:o,r||h===o||Ls(o)?h:h+Ii(o)}:xd(t))},Y0=function(t,e,i,n){return cr(Hi(t)?!e:i===!0?!!(i=0):!n,function(){return Hi(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},Cb=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(r,o){return o(r)},n)}},Rb=function(t,e){return function(i){return t(parseFloat(i))+(e||Ii(i))}},Pb=function(t,e,i){return J0(t,e,0,1,i)},Z0=function(t,e,i){return cr(i,function(n){return t[~~e(n)]})},Ib=function s(t,e,i){var n=e-t;return Hi(t)?Z0(t,s(0,t.length),e):cr(i,function(r){return(n+(r-t)%n)%n+t})},Lb=function s(t,e,i){var n=e-t,r=n*2;return Hi(t)?Z0(t,s(0,t.length-1),e):cr(i,function(o){return o=(r+(o-t)%r)%r||0,t+(o>n?r-o:o)})},Bo=function(t){return t.replace(ub,function(e){var i=e.indexOf("[")+1,n=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(fb);return Y0(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},J0=function(t,e,i,n,r){var o=e-t,a=n-i;return cr(r,function(l){return i+((l-t)/o*a||0)})},Db=function s(t,e,i,n){var r=isNaN(t+e)?0:function(u){return(1-u)*t+u*e};if(!r){var o=pi(t),a={},l,c,h,d,f;if(i===!0&&(n=1)&&(i=null),o)t={p:t},e={p:e};else if(Hi(t)&&!Hi(e)){for(h=[],d=t.length,f=d-2,c=1;c<d;c++)h.push(s(t[c-1],t[c]));d--,r=function(p){p*=d;var _=Math.min(f,~~p);return h[_](p-_)},i=e}else n||(t=No(Hi(t)?[]:{},t));if(!h){for(l in e)Dd.call(a,t,l,"get",e[l]);r=function(p){return Bd(p,a)||(o?t.p:t)}}}return cr(i,r)},E0=function(t,e,i){var n=t.labels,r=Bn,o,a,l;for(o in n)a=n[o]-e,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},wn=function(t,e,i){var n=t.vars,r=n[e],o=Ve,a=t._ctx,l,c,h;if(r)return l=n[e+"Params"],c=n.callbackScope||t,i&&or.length&&Wh(),a&&(Ve=a),h=l?r.apply(c,l):r.call(c),Ve=o,h},Ja=function(t){return lr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Pi),t.progress()<1&&wn(t,"onInterrupt"),t},Do,$0=[],K0=function(t){if(t)if(t=!t.name&&t.default||t,Md()||t.headless){var e=t.name,i=$e(t),n=e&&!i&&t.init?function(){this._props=[]}:t,r={init:il,render:Bd,add:Dd,kill:$b,modifier:Jb,rawVars:0},o={targetTest:0,get:0,getSetter:eu,aliases:{},register:0};if(Oo(),t!==n){if(cn[e])return;En(n,En(Xh(t,r),o)),No(n.prototype,No(r,Xh(t,o))),cn[n.prop=e]=n,t.targetTest&&(Vh.push(n),Ed[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}N0(e,n),t.register&&t.register(Wi,n,ji)}else $0.push(t)},Ne=255,$a={aqua:[0,Ne,Ne],lime:[0,Ne,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ne],navy:[0,0,128],white:[Ne,Ne,Ne],olive:[128,128,0],yellow:[Ne,Ne,0],orange:[Ne,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ne,0,0],pink:[Ne,192,203],cyan:[0,Ne,Ne],transparent:[Ne,Ne,Ne,0]},ld=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*Ne+.5|0},Q0=function(t,e,i){var n=t?Ls(t)?[t>>16,t>>8&Ne,t&Ne]:0:$a.black,r,o,a,l,c,h,d,f,u,p;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),$a[t])n=$a[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&Ne,n&Ne,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&Ne,t&Ne]}else if(t.substr(0,3)==="hsl"){if(n=p=t.match(S0),!e)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,n.length>3&&(n[3]*=1),n[0]=ld(l+1/3,r,o),n[1]=ld(l,r,o),n[2]=ld(l-1/3,r,o);else if(~t.indexOf("="))return n=t.match(bd),i&&n.length<4&&(n[3]=1),n}else n=t.match(S0)||$a.transparent;n=n.map(Number)}return e&&!p&&(r=n[0]/Ne,o=n[1]/Ne,a=n[2]/Ne,d=Math.max(r,o,a),f=Math.min(r,o,a),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===r?(o-a)/u+(o<a?6:0):d===o?(a-r)/u+2:(r-o)/u+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},j0=function(t){var e=[],i=[],n=-1;return t.split(Is).forEach(function(r){var o=r.match(Ur)||[];e.push.apply(e,o),i.push(n+=o.length+1)}),e.c=i,e},A0=function(t,e,i){var n="",r=(t+n).match(Is),o=e?"hsla(":"rgba(",a=0,l,c,h,d;if(!r)return t;if(r=r.map(function(f){return(f=Q0(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(h=j0(t),l=i.c,l.join(n)!==h.c.join(n)))for(c=t.replace(Is,"1").split(Ur),d=c.length-1;a<d;a++)n+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=t.split(Is),d=c.length-1;a<d;a++)n+=c[a]+r[a];return n+c[d]},Is=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in $a)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),Nb=/hsl[a]?\(/,Id=function(t){var e=t.join(" "),i;if(Is.lastIndex=0,Is.test(e))return i=Nb.test(e),t[1]=A0(t[1],i),t[0]=A0(t[0],i,j0(t[1])),!0},nl,hn=(function(){var s=Date.now,t=500,e=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,c,h,d,f,u,p=function _(m){var g=s()-n,x=m===!0,M,y,w,T;if((g>t||g<0)&&(i+=g-e),n+=g,w=n-i,M=w-o,(M>0||x)&&(T=++d.frame,f=w-d.time*1e3,d.time=w=w/1e3,o+=M+(M>=r?0:r-M),y=1),x||(l=c(_)),y)for(u=0;u<a.length;u++)a[u](w,f,T,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){L0&&(!pd&&Md()&&(ls=pd=window,Td=ls.document||{},Tn.gsap=Wi,(ls.gsapVersions||(ls.gsapVersions=[])).push(Wi.version),D0(Hh||ls.GreenSockGlobals||!ls.gsap&&ls||{}),$0.forEach(K0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,o-d.time*1e3+1|0)},nl=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),nl=0,c=il},lagSmoothing:function(m,g){t=m||1/0,e=Math.min(g||33,t)},fps:function(m){r=1e3/(m||240),o=d.time*1e3+r},add:function(m,g,x){var M=g?function(y,w,T,v){m(y,w,T,v),d.remove(M)}:m;return d.remove(m),a[x?"unshift":"push"](M),Oo(),M},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&u>=g&&u--},_listeners:a},d})(),Oo=function(){return!nl&&hn.wake()},pe={},Fb=/^[\d.\-M][\d.\-,\s]/,Ub=/["']/g,Ob=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,c;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[n]=isNaN(c)?c.replace(Ub,"").trim():+c,n=l.substr(a+1).trim();return e},Bb=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},zb=function(t){var e=(t+"").split("("),i=pe[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[Ob(e[1])]:Bb(t).split(",").map(O0)):pe._CE&&Fb.test(t)?pe._CE("",t):i},kb=function(t){return function(e){return 1-t(1-e)}},Nr=function(t,e){return t&&($e(t)?t:pe[t]||zb(t))||e},Br=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:i,easeInOut:n},o;return Qi(t,function(a){pe[a]=Tn[a]=r,pe[o=a.toLowerCase()]=i;for(var l in r)pe[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=pe[a+"."+l]=r[l]}),r},tg=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},cd=function s(t,e,i){var n=e>=1?e:1,r=(i||(t?.3:.45))/(e<1?e:1),o=r/dd*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*hb((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:tg(a);return r=dd/r,l.config=function(c,h){return s(t,c,h)},l},hd=function s(t,e){e===void 0&&(e=1.70158);var i=function(o){return o?--o*o*((e+1)*o+e)+1:0},n=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:tg(i);return n.config=function(r){return s(t,r)},n};Qi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;Br(s+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});pe.Linear.easeNone=pe.none=pe.Linear.easeIn;Br("Elastic",cd("in"),cd("out"),cd());(function(s,t){var e=1/t,i=2*e,n=2.5*e,r=function(a){return a<e?s*a*a:a<i?s*Math.pow(a-1.5/t,2)+.75:a<n?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};Br("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Br("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Br("Circ",function(s){return-(P0(1-s*s)-1)});Br("Sine",function(s){return s===1?1:-cb(s*ab)+1});Br("Back",hd("in"),hd("out"),hd());pe.SteppedEase=pe.steps=Tn.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),r=e?1:0,o=1-Re;return function(a){return((n*ol(0,o,a)|0)+r)*i}}};tl.ease=pe["quad.out"];Qi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Ad+=s+","+s+"Params,"});var Ld=function(t,e){this.id=lb++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Rd,this.set=e?e.getSetter:eu},sl=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Uo(this,+e.duration,1,1),this.data=e.data,Ve&&(this._ctx=Ve,Ve.data.push(this)),nl||hn.wake()}var t=s.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,Uo(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(Oo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(tu(this,i),!r._dp||r.parent||k0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&cs(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Re||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),U0(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+w0(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+w0(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?Fo(this._tTime,r)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-Re?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?qh(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Re?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(ol(-Math.abs(this._delay),a,r),n!==!1),jh(this),yb(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Oo(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Re,o;if(r)for(this._tTime-=Re,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Re){r=!1;break}o=o._next}this.totalTime(n,r)}return this},t.startTime=function(i){if(arguments.length){this._start=We(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&cs(n,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(un(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?qh(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=gb);var n=Pi;return Pi=i,Pd(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Pi=n,this},t.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,T0(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,T0(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(On(this,i),un(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,un(n)),this._dur||(this._zTime=-Re),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Re:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Re,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-Re)},t.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},t.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=$e(i)?i:B0,l=function(){var h=n.then;n.then=null,r&&r(),$e(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},t.kill=function(){Ja(this)},s})();En(sl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Re,_prom:0,_ps:!1,_rts:1});var Gi=(function(s){R0(t,s);function t(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=un(i.sortChildren),Xe&&cs(i.parent||Xe,Ps(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&V0(Ps(r),i.scrollTrigger),r}var e=t.prototype;return e.to=function(n,r,o){return Qa(0,arguments,this),this},e.from=function(n,r,o){return Qa(1,arguments,this),this},e.fromTo=function(n,r,o,a){return Qa(2,arguments,this),this},e.set=function(n,r,o){return r.duration=0,r.parent=this,Ka(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new ei(n,r,On(this,o),1),this},e.call=function(n,r,o){return cs(this,ei.delayedCall(0,n,r),o)},e.staggerTo=function(n,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new ei(n,o,On(this,l)),this},e.staggerFrom=function(n,r,o,a,l,c,h){return o.runBackwards=1,Ka(o).immediateRender=un(o.immediateRender),this.staggerTo(n,r,o,a,l,c,h)},e.staggerFromTo=function(n,r,o,a,l,c,h,d){return a.startAt=o,Ka(a).immediateRender=un(a.immediateRender),this.staggerTo(n,r,a,l,c,h,d)},e.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:We(n),d=this._zTime<0!=n<0&&(this._initted||!c),f,u,p,_,m,g,x,M,y,w,T,v;if(this!==Xe&&h>l&&n>=0&&(h=l),h!==this._tTime||o||d){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),f=h,y=this._start,M=this._ts,g=!M,d&&(c||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,r,o);if(f=We(h%m),h===l?(_=this._repeat,f=c):(w=We(h/m),_=~~w,_&&_===w&&(f=c,_--),f>c&&(f=c)),w=Fo(this._tTime,m),!a&&this._tTime&&w!==_&&this._tTime-w*m-this._dur<=0&&(w=_),T&&_&1&&(f=c-f,v=1),_!==w&&!this._lock){var S=T&&w&1,P=S===(T&&_&1);if(_<w&&(S=!S),a=S?0:h%c?c:h,this._lock=1,this.render(a||(v?0:We(_*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&wn(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,w=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,P&&(this._lock=2,a=S?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=wb(this,We(a),We(f)),x&&(h-=f-(f=x._start))),this._tTime=h,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!r&&!w&&(wn(this,"onStart"),this._tTime!==h))return this;if(f>=a&&n>=0)for(u=this._first;u;){if(p=u._next,(u._act||f>=u._start)&&u._ts&&x!==u){if(u.parent!==this)return this.render(n,r,o);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,r,o),f!==this._time||!this._ts&&!g){x=0,p&&(h+=this._zTime=-Re);break}}u=p}else{u=this._last;for(var A=n<0?n:f;u;){if(p=u._prev,(u._act||A<=u._end)&&u._ts&&x!==u){if(u.parent!==this)return this.render(n,r,o);if(u.render(u._ts>0?(A-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(A-u._start)*u._ts,r,o||Pi&&Pd(u)),f!==this._time||!this._ts&&!g){x=0,p&&(h+=this._zTime=A?-Re:Re);break}}u=p}}if(x&&!r&&(this.pause(),x.render(f>=a?0:-Re)._zTime=f>=a?1:-1,this._ts))return this._start=y,jh(this),this.render(n,r,o);this._onUpdate&&!r&&wn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&lr(this,1),!r&&!(n<0&&!a)&&(h||a||!l)&&(wn(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,r){var o=this;if(Ls(r)||(r=On(this,r,n)),!(n instanceof sl)){if(Hi(n))return n.forEach(function(a){return o.add(a,r)}),this;if(pi(n))return this.addLabel(n,r);if($e(n))n=ei.delayedCall(0,n);else return this}return this!==n?cs(this,n,r):this},e.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Bn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof ei?r&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},e.remove=function(n){return pi(n)?this.removeLabel(n):$e(n)?this.killTweensOf(n):(n.parent===this&&Qh(this,n),n===this._recent&&(this._recent=this._last),Dr(this))},e.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=We(hn.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},e.addLabel=function(n,r){return this.labels[n]=On(this,r),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,r,o){var a=ei.delayedCall(0,r||il,o);return a.data="isPause",this._hasPause=1,cs(this,a,On(this,n))},e.removePause=function(n){var r=this._first;for(n=On(this,n);r;)r._start===n&&r.data==="isPause"&&lr(r),r=r._next},e.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)rr!==a[l]&&a[l].kill(n,r);return this},e.getTweensOf=function(n,r){for(var o=[],a=zn(n),l=this._first,c=Ls(r),h;l;)l instanceof ei?_b(l._targets,a)&&(c?(!rr||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(n,r){r=r||{};var o=this,a=On(o,n),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,p=ei.to(o,En({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Re,onStart:function(){if(o.pause(),!u){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Uo(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,d||[])}},r));return f?p.render(0):p},e.tweenFromTo=function(n,r,o){return this.tweenTo(r,En({startAt:{time:On(this,n)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),E0(this,On(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),E0(this,On(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Re)},e.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=We(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=n);return Dr(this)},e.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),Dr(this)},e.totalDuration=function(n){var r=0,o=this,a=o._last,l=Bn,c,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,cs(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=We(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Uo(o,o===Xe&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(n){if(Xe._ts&&(U0(Xe,qh(n,Xe)),F0=hn.frame),hn.frame>=M0){M0+=fn.autoSleep||120;var r=Xe._first;if((!r||!r._ts)&&fn.autoSleep&&hn._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||hn.sleep()}}},t})(sl);En(Gi.prototype,{_lock:0,_hasPause:0,_forcing:0});var Vb=function(t,e,i,n,r,o,a){var l=new ji(this._pt,t,e,0,1,Od,null,r),c=0,h=0,d,f,u,p,_,m,g,x;for(l.b=i,l.e=n,i+="",n+="",(g=~n.indexOf("random("))&&(n=Bo(n)),o&&(x=[i,n],o(x,t,e),i=x[0],n=x[1]),f=i.match(od)||[];d=od.exec(n);)p=d[0],_=n.substring(c,d.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),p!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?Or(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},c=od.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(wd.test(n)||g)&&(l.e=0),this._pt=l,l},Dd=function(t,e,i,n,r,o,a,l,c,h){$e(n)&&(n=n(r||0,t,o));var d=t[e],f=i!=="get"?i:$e(d)?c?t[e.indexOf("set")||!$e(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,u=$e(d)?c?qb:ig:Ud,p;if(pi(n)&&(~n.indexOf("random(")&&(n=Bo(n)),n.charAt(1)==="="&&(p=Or(f,n)+(Ii(f)||0),(p||p===0)&&(n=p))),!h||f!==n||yd)return!isNaN(f*n)&&n!==""?(p=new ji(this._pt,t,e,+f||0,n-(f||0),typeof d=="boolean"?Zb:ng,0,u),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!d&&!(e in t)&&Kh(e,n),Vb.call(this,t,e,f,n,u,l||fn.stringFilter,c))},Gb=function(t,e,i,n,r){if($e(t)&&(t=ja(t,r,e,i,n)),!hs(t)||t.style&&t.nodeType||Hi(t)||I0(t))return pi(t)?ja(t,r,e,i,n):t;var o={},a;for(a in t)o[a]=ja(t[a],r,e,i,n);return o},Nd=function(t,e,i,n,r,o){var a,l,c,h;if(cn[t]&&(a=new cn[t]).init(r,a.rawVars?e[t]:Gb(e[t],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new ji(i._pt,r,t,0,1,a.render,a,0,a.priority),i!==Do))for(c=i._ptLookup[i._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},rr,yd,Fd=function s(t,e,i){var n=t.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,d=n.yoyoEase,f=n.keyframes,u=n.autoRevert,p=t._dur,_=t._startAt,m=t._targets,g=t.parent,x=g&&g.data==="nested"?g.vars.targets:m,M=t._overwrite==="auto"&&!Sd,y=t.timeline,w=n.easeReverse||d,T,v,S,P,A,O,N,J,D,Y,q,G,at;if(y&&(!f||!r)&&(r="none"),t._ease=Nr(r,tl.ease),t._rEase=w&&(Nr(w)||t._ease),t._from=!y&&!!n.runBackwards,t._from&&(t.ratio=1),!y||f&&!n.stagger){if(J=m[0]?ar(m[0]).harness:0,G=J&&n[J.prop],T=Xh(n,Ed),_&&(_._zTime<0&&_.progress(1),e<0&&h&&a&&!u?_.render(-1,!0):_.revert(h&&p?kh:mb),_._lazy=0),o){if(lr(t._startAt=ei.set(m,En({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&un(l),startAt:null,delay:0,onUpdate:c&&function(){return wn(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pi||!a&&!u)&&t._startAt.revert(kh),a&&p&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(h&&p&&!_){if(e&&(a=!1),S=En({overwrite:!1,data:"isFromStart",lazy:a&&!_&&un(l),immediateRender:a,stagger:0,parent:g},T),G&&(S[J.prop]=G),lr(t._startAt=ei.set(m,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Pi?t._startAt.revert(kh):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,Re,Re);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&un(l)||l&&!p,v=0;v<m.length;v++){if(A=m[v],N=A._gsap||Cd(m)[v]._gsap,t._ptLookup[v]=Y={},md[N.id]&&or.length&&Wh(),q=x===m?v:x.indexOf(A),J&&(D=new J).init(A,G||T,t,q,x)!==!1&&(t._pt=P=new ji(t._pt,A,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(Q){Y[Q]=P}),D.priority&&(O=1)),!J||G)for(S in T)cn[S]&&(D=Nd(S,T,t,q,A,x))?D.priority&&(O=1):Y[S]=P=Dd.call(t,A,S,"get",T[S],q,x,0,n.stringFilter);t._op&&t._op[v]&&t.kill(A,t._op[v]),M&&t._pt&&(rr=t,Xe.killTweensOf(A,Y,t.globalTime(e)),at=!t.parent,rr=0),t._pt&&l&&(md[N.id]=1)}O&&zd(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!at,f&&e<=0&&y.render(Bn,!0,!0)},Hb=function(t,e,i,n,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,d,f,u;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,u=t._targets.length;u--;){if(h=f[u][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return yd=1,t.vars[e]="+=0",Fd(t,a),yd=0,l?el(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(n||n===0)&&!r?n:h.s+(n||0)+o*h.c,h.c=i-h.s,d.e&&(d.e=Ke(i)+Ii(d.e)),d.b&&(d.b=h.s+Ii(d.b))},Wb=function(t,e){var i=t[0]?ar(t[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return e;r=No({},e);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Xb=function(t,e,i,n){var r=e.ease||n||"power1.inOut",o,a;if(Hi(e))a=i[t]||(i[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},ja=function(t,e,i,n,r){return $e(t)?t.call(e,i,n,r):pi(t)&&~t.indexOf("random(")?Bo(t):t},Zh=Ad+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",eg={};Qi(Zh+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return eg[s]=1});Zh=Zh.split(",");var ei=(function(s){R0(t,s);function t(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:Ka(n))||this;var l=a.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=n.parent||Xe,x=(Hi(i)||I0(i)?Ls(i[0]):"length"in n)?[i]:zn(i),M,y,w,T,v,S,P,A;if(a._targets=x.length?Cd(x):el("GSAP target "+i+" not found. https://gsap.com",!fn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||f||zh(c)||zh(h)){n=a.vars;var O=n.easeReverse||n.yoyoEase;if(M=a.timeline=new Gi({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:x}),M.kill(),M.parent=M._dp=Ps(a),M._start=0,f||zh(c)||zh(h)){if(T=x.length,P=f&&X0(f),hs(f))for(v in f)~Zh.indexOf(v)&&(A||(A={}),A[v]=f[v]);for(y=0;y<T;y++)w=Xh(n,eg),w.stagger=0,O&&(w.easeReverse=O),A&&No(w,A),S=x[y],w.duration=+ja(c,Ps(a),y,S,x),w.delay=(+ja(h,Ps(a),y,S,x)||0)-a._delay,!f&&T===1&&w.delay&&(a._delay=h=w.delay,a._start+=h,w.delay=0),M.to(S,w,P?P(y,S,x):0),M._ease=pe.none;M.duration()?c=h=0:a.timeline=0}else if(p){Ka(En(M.vars.defaults,{ease:"none"})),M._ease=Nr(p.ease||n.ease||"none");var N=0,J,D,Y;if(Hi(p))p.forEach(function(q){return M.to(x,q,">")}),M.duration();else{w={};for(v in p)v==="ease"||v==="easeEach"||Xb(v,p[v],w,p.easeEach);for(v in w)for(J=w[v].sort(function(q,G){return q.t-G.t}),N=0,y=0;y<J.length;y++)D=J[y],Y={ease:D.e,duration:(D.t-(y?J[y-1].t:0))/100*c},Y[v]=D.v,M.to(x,Y,N),N+=Y.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return u===!0&&!Sd&&(rr=Ps(a),Xe.killTweensOf(x),rr=0),cs(g,Ps(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(d||!c&&!p&&a._start===We(g._time)&&un(d)&&Sb(Ps(a))&&g.data!=="nested")&&(a._tTime=-Re,a.render(Math.max(0,-h)||0)),m&&V0(Ps(a),m),a}var e=t.prototype;return e.render=function(n,r,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,d=n>l-Re&&!h?l:n<Re?0:n,f,u,p,_,m,g,x,M;if(!c)bb(this,n,r,o);else if(d!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+n,r,o);if(f=We(d%_),d===l?(p=this._repeat,f=c):(m=We(d/_),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),g=this._yoyo&&p&1,g&&(f=c-f),m=Fo(this._tTime,_),f===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(We(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(G0(this,h?n:f,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(n,r,o)}if(this._rEase){var y=f<a;if(y!==this._inv){var w=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=w?(y?-1:1)/w:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(f/c);if(this._from&&(this.ratio=x=1-x),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!m&&(wn(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(x,u.d),u=u._next;M&&M.render(n<0?n:M._dur*M._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&gd(this,n,r,o),wn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&wn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&gd(this,n,!0,!0),(n||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&lr(this,1),!r&&!(h&&!a)&&(d||a||g)&&(wn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},e.resetTo=function(n,r,o,a,l){nl||hn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Fd(this,c),h=this._ease(c/this._dur),Hb(this,n,r,o,a,h,c,l)?this.resetTo(n,r,o,a,1):(tu(this,0),this.parent||z0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Ja(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Pi),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,rr&&rr.vars.overwrite!==!0)._first||Ja(this),this.parent&&o!==this.timeline.totalDuration()&&Uo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?zn(n):a,c=this._ptLookup,h=this._pt,d,f,u,p,_,m,g;if((!r||r==="all")&&xb(a,l))return r==="all"&&(this._pt=0),Ja(this);for(d=this._op=this._op||[],r!=="all"&&(pi(r)&&(_={},Qi(r,function(x){return _[x]=1}),r=_),r=Wb(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){f=c[g],r==="all"?(d[g]=r,p=f,u={}):(u=d[g]=d[g]||{},p=r);for(_ in p)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Qh(this,m,"_pt"),delete f[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&h&&Ja(this),this},t.to=function(n,r){return new t(n,r,arguments[2])},t.from=function(n,r){return Qa(1,arguments)},t.delayedCall=function(n,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(n,r,o){return Qa(2,arguments)},t.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(n,r)},t.killTweensOf=function(n,r,o){return Xe.killTweensOf(n,r,o)},t})(sl);En(ei.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Qi("staggerTo,staggerFrom,staggerFromTo",function(s){ei[s]=function(){var t=new Gi,e=_d.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var Ud=function(t,e,i){return t[e]=i},ig=function(t,e,i){return t[e](i)},qb=function(t,e,i,n){return t[e](n.fp,i)},Yb=function(t,e,i){return t.setAttribute(e,i)},eu=function(t,e){return $e(t[e])?ig:$h(t[e])&&t.setAttribute?Yb:Ud},ng=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},Zb=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Od=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},Bd=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},Jb=function(t,e,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(t,e,i),r=o},$b=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?Qh(this,e,"_pt"):e.dep||(i=1),e=n;return!i},Kb=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},zd=function(t){for(var e=t._pt,i,n,r,o;e;){for(i=e._next,n=r;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:o)?e._prev._next=e:r=e,(e._next=n)?n._prev=e:o=e,e=i}t._pt=r},ji=(function(){function s(e,i,n,r,o,a,l,c,h){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||ng,this.d=l||this,this.set=c||Ud,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=Kb,this.m=i,this.mt=r,this.tween=n},s})();Qi(Ad+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Ed[s]=1});Tn.TweenMax=Tn.TweenLite=ei;Tn.TimelineLite=Tn.TimelineMax=Gi;Xe=new Gi({sortChildren:!1,defaults:tl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});fn.stringFilter=Id;var Fr=[],Gh={},Qb=[],C0=0,jb=0,ud=function(t){return(Gh[t]||Qb).map(function(e){return e()})},rl=function(){var t=Date.now(),e=[];t-C0>2&&(ud("matchMediaInit"),Fr.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,c;for(a in n)o=ls.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(i.revert(),l&&e.push(i))}),ud("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),C0=t,ud("matchMedia"))},sg=(function(){function s(e,i){this.selector=i&&vd(i),this.data=[],this._r=[],this.isReverted=!1,this.id=jb++,e&&this.add(e)}var t=s.prototype;return t.add=function(i,n,r){$e(i)&&(r=n,n=i,i=$e);var o=this,a=function(){var c=Ve,h=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=vd(r)),Ve=o,d=n.apply(o,arguments),$e(d)&&o._r.push(d),Ve=c,o.selector=h,o.isReverted=!1,d};return o.last=a,i===$e?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},t.ignore=function(i){var n=Ve;Ve=null,i(this),Ve=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof ei&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var r=this;if(i?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof Gi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ei)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=Fr.length;o--;)Fr[o].id===this.id&&Fr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(rl):a.removeEventListener("change",rl)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},s})(),t1=(function(){function s(e){this.contexts=[],this.scope=e,Ve&&Ve.data.push(this)}var t=s.prototype;return t.add=function(i,n,r){hs(i)||(i={matches:i});var o=new sg(0,r||this.scope),a=o.conditions={},l,c,h;Ve&&!o.selector&&(o.selector=Ve.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=ls.matchMedia(i[c]),l&&(Fr.indexOf(o)<0&&Fr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(rl):l.addEventListener("change",rl),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(d){return o.add(null,d)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),Jh={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return K0(n)})},timeline:function(t){return new Gi(t)},getTweensOf:function(t,e){return Xe.getTweensOf(t,e)},getProperty:function(t,e,i,n){pi(t)&&(t=zn(t)[0]);var r=ar(t||{}).get,o=i?B0:O0;return i==="native"&&(i=""),t&&(e?o((cn[e]&&cn[e].get||r)(t,e,i,n)):function(a,l,c){return o((cn[a]&&cn[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,i){if(t=zn(t),t.length>1){var n=t.map(function(h){return Wi.quickSetter(h,e,i)}),r=n.length;return function(h){for(var d=r;d--;)n[d](h)}}t=t[0]||{};var o=cn[e],a=ar(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var d=new o;Do._pt=0,d.init(t,i?h+i:h,Do,0,[t]),d.render(1,d),Do._pt&&Bd(1,Do)}:a.set(t,l);return o?c:function(h){return c(t,l,i?h+i:h,a,1)}},quickTo:function(t,e,i){var n,r=Wi.to(t,En((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Xe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Nr(t.ease,tl.ease)),b0(tl,t||{})},config:function(t){return b0(fn,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,r=t.defaults,o=t.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!cn[a]&&!Tn[a]&&el(e+" effect requires "+a+" plugin.")}),ad[e]=function(a,l,c){return i(zn(a),En(l||{},r),c)},o&&(Gi.prototype[e]=function(a,l,c){return this.add(ad[e](a,hs(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){pe[t]=Nr(e)},parseEase:function(t,e){return arguments.length?Nr(t,e):pe},getById:function(t){return Xe.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new Gi(t),n,r;for(i.smoothChildTiming=un(t.smoothChildTiming),Xe.remove(i),i._dp=0,i._time=i._tTime=Xe._time,n=Xe._first;n;)r=n._next,(e||!(!n._dur&&n instanceof ei&&n.vars.onComplete===n._targets[0]))&&cs(i,n,n._start-n._delay),n=r;return cs(Xe,i,0),i},context:function(t,e){return t?new sg(t,e):Ve},matchMedia:function(t){return new t1(t)},matchMediaRefresh:function(){return Fr.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||rl()},addEventListener:function(t,e){var i=Gh[t]||(Gh[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=Gh[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:Ib,wrapYoyo:Lb,distribute:X0,random:Y0,snap:q0,normalize:Pb,getUnit:Ii,clamp:Eb,splitColor:Q0,toArray:zn,selector:vd,mapRange:J0,pipe:Cb,unitize:Rb,interpolate:Db,shuffle:W0},install:D0,effects:ad,ticker:hn,updateRoot:Gi.updateRoot,plugins:cn,globalTimeline:Xe,core:{PropTween:ji,globals:N0,Tween:ei,Timeline:Gi,Animation:sl,getCache:ar,_removeLinkedListItem:Qh,reverting:function(){return Pi},context:function(t){return t&&Ve&&(Ve.data.push(t),t._ctx=Ve),Ve},suppressOverwrites:function(t){return Sd=t}}};Qi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Jh[s]=ei[s]});hn.add(Gi.updateRoot);Do=Jh.to({},{duration:0});var e1=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},i1=function(t,e){var i=t._targets,n,r,o;for(n in e)for(r=i.length;r--;)o=t._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=e1(o,n)),o&&o.modifier&&o.modifier(e[n],t,i[r],n))},fd=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,c;if(pi(r)&&(l={},Qi(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}i1(a,r)}}}},Wi=Jh.registerPlugin({name:"attr",init:function(t,e,i,n,r){var o,a,l;this.tween=i;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var i=e._pt;i;)Pi?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},fd("roundProps",xd),fd("modifiers"),fd("snap",q0))||Jh;ei.version=Gi.version=Wi.version="3.15.1";L0=1;Md()&&Oo();var n1=pe.Power0,s1=pe.Power1,r1=pe.Power2,o1=pe.Power3,a1=pe.Power4,l1=pe.Linear,c1=pe.Quad,h1=pe.Cubic,u1=pe.Quart,f1=pe.Quint,d1=pe.Strong,p1=pe.Elastic,m1=pe.Back,g1=pe.SteppedEase,_1=pe.Bounce,v1=pe.Sine,x1=pe.Expo,y1=pe.Circ;var rg,hr,ko,Xd,Gr,S1,og,qd,M1=function(){return typeof window<"u"},Ns={},Vr=180/Math.PI,Vo=Math.PI/180,zo=Math.atan2,ag=1e8,Yd=/([A-Z])/g,b1=/(left|right|width|margin|padding|x)/i,w1=/[\s,\(]\S/,us={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Vd=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},T1=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},E1=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},A1=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},C1=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},mg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},gg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},R1=function(t,e,i){return t.style[e]=i},P1=function(t,e,i){return t.style.setProperty(e,i)},I1=function(t,e,i){return t._gsap[e]=i},L1=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},D1=function(t,e,i,n,r){var o=t._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},N1=function(t,e,i,n,r){var o=t._gsap;o[e]=i,o.renderTransform(r,o)},qe="transform",dn=qe+"Origin",F1=function s(t,e){var i=this,n=this.target,r=n.style,o=n._gsap;if(t in Ns&&r){if(this.tfm=this.tfm||{},t!=="transform")t=us[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return i.tfm[a]=Ds(n,a)}):this.tfm[t]=o.x?o[t]:Ds(n,t),t===dn&&(this.tfm.zOrigin=o.zOrigin);else return us.transform.split(",").forEach(function(a){return s.call(i,a,e)});if(this.props.indexOf(qe)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(dn,e,"")),t=qe}(r||e)&&this.props.push(t,e,r[t])},_g=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},U1=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Yd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=qd(),(!r||!r.isStart)&&!i[qe]&&(_g(i),n.zOrigin&&i[dn]&&(i[dn]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},vg=function(t,e){var i={target:t,props:[],revert:U1,save:F1};return t._gsap||Wi.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},xg,Gd=function(t,e){var i=hr.createElementNS?hr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):hr.createElement(t);return i&&i.style?i:hr.createElement(t)},An=function s(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(Yd,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&s(t,Go(e)||e,1)||""},lg="O,Moz,ms,Ms,Webkit".split(","),Go=function(t,e,i){var n=e||Gr,r=n.style,o=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(lg[o]+t in r););return o<0?null:(o===3?"ms":o>=0?lg[o]:"")+t},Hd=function(){M1()&&window.document&&(rg=window,hr=rg.document,ko=hr.documentElement,Gr=Gd("div")||{style:{}},S1=Gd("div"),qe=Go(qe),dn=qe+"Origin",Gr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",xg=!!Go("perspective"),qd=Wi.core.reverting,Xd=1)},cg=function(t){var e=t.ownerSVGElement,i=Gd("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),r;n.style.display="block",i.appendChild(n),ko.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),ko.removeChild(i),r},hg=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},yg=function(t){var e,i;try{e=t.getBBox()}catch{e=cg(t),i=1}return e&&(e.width||e.height)||i||(e=cg(t)),e&&!e.width&&!e.x&&!e.y?{x:+hg(t,["x","cx","x1"])||0,y:+hg(t,["y","cy","y1"])||0,width:0,height:0}:e},Sg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&yg(t))},fr=function(t,e){if(e){var i=t.style,n;e in Ns&&e!==dn&&(e=qe),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(Yd,"-$1").toLowerCase())):i.removeAttribute(e)}},ur=function(t,e,i,n,r,o){var a=new ji(t._pt,e,i,0,1,o?gg:mg);return t._pt=a,a.b=n,a.e=r,t._props.push(i),a},ug={deg:1,rad:1,turn:1},O1={grid:1,flex:1},dr=function s(t,e,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=Gr.style,l=b1.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=n==="px",u=n==="%",p,_,m,g;if(n===o||!r||ug[n]||ug[o])return r;if(o!=="px"&&!f&&(r=s(t,e,i,"px")),g=t.getCTM&&Sg(t),(u||o==="%")&&(Ns[e]||~e.indexOf("adius")))return p=g?t.getBBox()[l?"width":"height"]:t[h],Ke(u?r/p*d:r/100*p);if(a[l?"width":"height"]=d+(f?o:n),_=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!c?t:t.parentNode,g&&(_=(t.ownerSVGElement||{}).parentNode),(!_||_===hr||!_.appendChild)&&(_=hr.body),m=_._gsap,m&&u&&m.width&&l&&m.time===hn.time&&!m.uncache)return Ke(r/m.width*d);if(u&&(e==="height"||e==="width")){var x=t.style[e];t.style[e]=d+n,p=t[h],x?t.style[e]=x:fr(t,e)}else(u||o==="%")&&!O1[An(_,"display")]&&(a.position=An(t,"position")),_===t&&(a.position="static"),_.appendChild(Gr),p=Gr[h],_.removeChild(Gr),a.position="absolute";return l&&u&&(m=ar(_),m.time=hn.time,m.width=_[h]),Ke(f?p*r/d:p&&r?d/p*r:0)},Ds=function(t,e,i,n){var r;return Xd||Hd(),e in us&&e!=="transform"&&(e=us[e],~e.indexOf(",")&&(e=e.split(",")[0])),Ns[e]&&e!=="transform"?(r=cl(t,n),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:nu(An(t,dn))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=iu[e]&&iu[e](t,e,i)||An(t,e)||Rd(t,e)||(e==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?dr(t,e,r,i)+i:r},B1=function(t,e,i,n){if(!i||i==="none"){var r=Go(e,t,1),o=r&&An(t,r,1);o&&o!==i?(e=r,i=o):e==="borderColor"&&(i=An(t,"borderTopColor"))}var a=new ji(this._pt,t.style,e,0,1,Od),l=0,c=0,h,d,f,u,p,_,m,g,x,M,y,w;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=An(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(_=t.style[e],t.style[e]=n,n=An(t,e)||n,_?t.style[e]=_:fr(t,e)),h=[i,n],Id(h),i=h[0],n=h[1],f=i.match(Ur)||[],w=n.match(Ur)||[],w.length){for(;d=Ur.exec(n);)m=d[0],x=n.substring(l,d.index),p?p=(p+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(p=1),m!==(_=f[c++]||"")&&(u=parseFloat(_)||0,y=_.substr((u+"").length),m.charAt(1)==="="&&(m=Or(u,m)+y),g=parseFloat(m),M=m.substr((g+"").length),l=Ur.lastIndex-M.length,M||(M=M||fn.units[e]||y,l===n.length&&(n+=M,a.e+=M)),y!==M&&(u=dr(t,e,_,M)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:u,c:g-u,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=e==="display"&&n==="none"?gg:mg;return wd.test(n)&&(a.e=0),this._pt=a,a},fg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},z1=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=fg[i]||i,e[1]=fg[n]||n,e.join(" ")},k1=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,r=e.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ns[a]&&(l=1,a=a==="transformOrigin"?dn:qe),fr(i,a);l&&(fr(i,qe),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",cl(i,1),o.uncache=1,_g(n)))}},iu={clearProps:function(t,e,i,n,r){if(r.data!=="isFromStart"){var o=t._pt=new ji(t._pt,e,i,0,0,k1);return o.u=n,o.pr=-10,o.tween=r,t._props.push(i),1}}},ll=[1,0,0,1,0,0],Mg={},bg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},dg=function(t){var e=An(t,qe);return bg(e)?ll:e.substr(7).match(bd).map(Ke)},Zd=function(t,e){var i=t._gsap||ar(t),n=t.style,r=dg(t),o,a,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ll:r):(r===ll&&!t.offsetParent&&t!==ko&&!i.svg&&(l=n.display,n.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,ko.appendChild(t)),r=dg(t),l?n.display=l:fr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):ko.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Wd=function(t,e,i,n,r,o){var a=t._gsap,l=r||Zd(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,u=l[0],p=l[1],_=l[2],m=l[3],g=l[4],x=l[5],M=e.split(" "),y=parseFloat(M[0])||0,w=parseFloat(M[1])||0,T,v,S,P;i?l!==ll&&(v=u*m-p*_)&&(S=y*(m/v)+w*(-_/v)+(_*x-m*g)/v,P=y*(-p/v)+w*(u/v)-(u*x-p*g)/v,y=S,w=P):(T=yg(t),y=T.x+(~M[0].indexOf("%")?y/100*T.width:y),w=T.y+(~(M[1]||M[0]).indexOf("%")?w/100*T.height:w)),n||n!==!1&&a.smooth?(g=y-c,x=w-h,a.xOffset=d+(g*u+x*_)-g,a.yOffset=f+(g*p+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=w,a.smooth=!!n,a.origin=e,a.originIsAbsolute=!!i,t.style[dn]="0px 0px",o&&(ur(o,a,"xOrigin",c,y),ur(o,a,"yOrigin",h,w),ur(o,a,"xOffset",d,a.xOffset),ur(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+w)},cl=function(t,e){var i=t._gsap||new Ld(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=An(t,dn)||"0",h,d,f,u,p,_,m,g,x,M,y,w,T,v,S,P,A,O,N,J,D,Y,q,G,at,Q,L,ct,vt,St,it,mt;return h=d=f=_=m=g=x=M=y=0,u=p=1,i.svg=!!(t.getCTM&&Sg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[qe]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[qe]!=="none"?l[qe]:"")),n.scale=n.rotate=n.translate="none"),v=Zd(t,i.svg),i.svg&&(i.uncache?(at=t.getBBox(),c=i.xOrigin-at.x+"px "+(i.yOrigin-at.y)+"px",G=""):G=!e&&t.getAttribute("data-svg-origin"),Wd(t,G||c,!!G||i.originIsAbsolute,i.smooth!==!1,v)),w=i.xOrigin||0,T=i.yOrigin||0,v!==ll&&(O=v[0],N=v[1],J=v[2],D=v[3],h=Y=v[4],d=q=v[5],v.length===6?(u=Math.sqrt(O*O+N*N),p=Math.sqrt(D*D+J*J),_=O||N?zo(N,O)*Vr:0,x=J||D?zo(J,D)*Vr+_:0,x&&(p*=Math.abs(Math.cos(x*Vo))),i.svg&&(h-=w-(w*O+T*J),d-=T-(w*N+T*D))):(mt=v[6],St=v[7],L=v[8],ct=v[9],vt=v[10],it=v[11],h=v[12],d=v[13],f=v[14],S=zo(mt,vt),m=S*Vr,S&&(P=Math.cos(-S),A=Math.sin(-S),G=Y*P+L*A,at=q*P+ct*A,Q=mt*P+vt*A,L=Y*-A+L*P,ct=q*-A+ct*P,vt=mt*-A+vt*P,it=St*-A+it*P,Y=G,q=at,mt=Q),S=zo(-J,vt),g=S*Vr,S&&(P=Math.cos(-S),A=Math.sin(-S),G=O*P-L*A,at=N*P-ct*A,Q=J*P-vt*A,it=D*A+it*P,O=G,N=at,J=Q),S=zo(N,O),_=S*Vr,S&&(P=Math.cos(S),A=Math.sin(S),G=O*P+N*A,at=Y*P+q*A,N=N*P-O*A,q=q*P-Y*A,O=G,Y=at),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),u=Ke(Math.sqrt(O*O+N*N+J*J)),p=Ke(Math.sqrt(q*q+mt*mt)),S=zo(Y,q),x=Math.abs(S)>2e-4?S*Vr:0,y=it?1/(it<0?-it:it):0),i.svg&&(G=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!bg(An(t,qe)),G&&t.setAttribute("transform",G))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(u*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,x+=x<=0?180:-180)),e=e||i.uncache,i.x=h-((i.xPercent=h&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+o,i.y=d-((i.yPercent=d&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=Ke(u),i.scaleY=Ke(p),i.rotation=Ke(_)+a,i.rotationX=Ke(m)+a,i.rotationY=Ke(g)+a,i.skewX=x+a,i.skewY=M+a,i.transformPerspective=y+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(n[dn]=nu(c)),i.xOffset=i.yOffset=0,i.force3D=fn.force3D,i.renderTransform=i.svg?G1:xg?wg:V1,i.uncache=0,i},nu=function(t){return(t=t.split(" "))[0]+" "+t[1]},kd=function(t,e,i){var n=Ii(e);return Ke(parseFloat(e)+parseFloat(dr(t,"x",i+"px",n)))+n},V1=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,wg(t,e)},zr="0deg",al="0px",kr=") ",wg=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,d=i.rotationX,f=i.skewX,u=i.skewY,p=i.scaleX,_=i.scaleY,m=i.transformPerspective,g=i.force3D,x=i.target,M=i.zOrigin,y="",w=g==="auto"&&t&&t!==1||g===!0;if(M&&(d!==zr||h!==zr)){var T=parseFloat(h)*Vo,v=Math.sin(T),S=Math.cos(T),P;T=parseFloat(d)*Vo,P=Math.cos(T),o=kd(x,o,v*P*-M),a=kd(x,a,-Math.sin(T)*-M),l=kd(x,l,S*P*-M+M)}m!==al&&(y+="perspective("+m+kr),(n||r)&&(y+="translate("+n+"%, "+r+"%) "),(w||o!==al||a!==al||l!==al)&&(y+=l!==al||w?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+kr),c!==zr&&(y+="rotate("+c+kr),h!==zr&&(y+="rotateY("+h+kr),d!==zr&&(y+="rotateX("+d+kr),(f!==zr||u!==zr)&&(y+="skew("+f+", "+u+kr),(p!==1||_!==1)&&(y+="scale("+p+", "+_+kr),x.style[qe]=y||"translate(0, 0)"},G1=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,d=i.scaleX,f=i.scaleY,u=i.target,p=i.xOrigin,_=i.yOrigin,m=i.xOffset,g=i.yOffset,x=i.forceCSS,M=parseFloat(o),y=parseFloat(a),w,T,v,S,P;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Vo,c*=Vo,w=Math.cos(l)*d,T=Math.sin(l)*d,v=Math.sin(l-c)*-f,S=Math.cos(l-c)*f,c&&(h*=Vo,P=Math.tan(c-h),P=Math.sqrt(1+P*P),v*=P,S*=P,h&&(P=Math.tan(h),P=Math.sqrt(1+P*P),w*=P,T*=P)),w=Ke(w),T=Ke(T),v=Ke(v),S=Ke(S)):(w=d,S=f,T=v=0),(M&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(M=dr(u,"x",o,"px"),y=dr(u,"y",a,"px")),(p||_||m||g)&&(M=Ke(M+p-(p*w+_*v)+m),y=Ke(y+_-(p*T+_*S)+g)),(n||r)&&(P=u.getBBox(),M=Ke(M+n/100*P.width),y=Ke(y+r/100*P.height)),P="matrix("+w+","+T+","+v+","+S+","+M+","+y+")",u.setAttribute("transform",P),x&&(u.style[qe]=P)},H1=function(t,e,i,n,r){var o=360,a=pi(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Vr:1),c=l-n,h=n+c+"deg",d,f;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*ag)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*ag)%o-~~(c/o)*o)),t._pt=f=new ji(t._pt,e,i,n,c,T1),f.e=h,f.u="deg",t._props.push(i),f},pg=function(t,e){for(var i in e)t[i]=e[i];return t},W1=function(t,e,i){var n=pg({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,d,f,u,p;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[qe]=e,a=cl(i,1),fr(i,qe),i.setAttribute("transform",c)):(c=getComputedStyle(i)[qe],o[qe]=e,a=cl(i,1),o[qe]=c);for(l in Ns)c=n[l],h=a[l],c!==h&&r.indexOf(l)<0&&(u=Ii(c),p=Ii(h),d=u!==p?dr(i,l,c,p):parseFloat(c),f=parseFloat(h),t._pt=new ji(t._pt,a,l,d,f-d,Vd),t._pt.u=p||0,t._props.push(l));pg(a,n)};Qi("padding,margin,Width,Radius",function(s,t){var e="Top",i="Right",n="Bottom",r="Left",o=(t<3?[e,i,n,r]:[e+r,e+i,n+i,n+r]).map(function(a){return t<2?s+a:"border"+a+s});iu[t>1?"border"+s:s]=function(a,l,c,h,d){var f,u;if(arguments.length<4)return f=o.map(function(p){return Ds(a,p,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},o.forEach(function(p,_){return u[p]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,u,d)}});var Jd={name:"css",register:Hd,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,r){var o=this._props,a=t.style,l=i.vars.startAt,c,h,d,f,u,p,_,m,g,x,M,y,w,T,v,S,P;Xd||Hd(),this.styles=this.styles||vg(t),S=this.styles.props,this.tween=i;for(_ in e)if(_!=="autoRound"&&(h=e[_],!(cn[_]&&Nd(_,e,i,n,t,r)))){if(u=typeof h,p=iu[_],u==="function"&&(h=h.call(i,n,t,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=Bo(h)),p)p(this,t,_,h,i)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(_)+"").trim(),h+="",Is.lastIndex=0,Is.test(c)||(m=Ii(c),g=Ii(h),g?m!==g&&(c=dr(t,_,c,g)+g):m&&(h+=m)),this.add(a,"setProperty",c,h,n,r,0,0,_),o.push(_),S.push(_,0,a[_]);else if(u!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(i,n,t,r):l[_],pi(c)&&~c.indexOf("random(")&&(c=Bo(c)),Ii(c+"")||c==="auto"||(c+=fn.units[_]||Ii(Ds(t,_))||""),(c+"").charAt(1)==="="&&(c=Ds(t,_))):c=Ds(t,_),f=parseFloat(c),x=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),x&&(h=h.substr(2)),d=parseFloat(h),_ in us&&(_==="autoAlpha"&&(f===1&&Ds(t,"visibility")==="hidden"&&d&&(f=0),S.push("visibility",0,a.visibility),ur(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=us[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in Ns,M){if(this.styles.save(_),P=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=An(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=h,h=An(t,"perspective"),A?t.style.perspective=A:fr(t,"perspective")}d=parseFloat(h)}if(y||(w=t._gsap,w.renderTransform&&!e.parseTransform||cl(t,e.parseTransform),T=e.smoothOrigin!==!1&&w.smooth,y=this._pt=new ji(this._pt,a,qe,0,1,w.renderTransform,w,0,-1),y.dep=1),_==="scale")this._pt=new ji(this._pt,w,"scaleY",w.scaleY,(x?Or(w.scaleY,x+d):d)-w.scaleY||0,Vd),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){S.push(dn,0,a[dn]),h=z1(h),w.svg?Wd(t,h,0,T,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==w.zOrigin&&ur(this,w,"zOrigin",w.zOrigin,g),ur(this,a,_,nu(c),nu(h)));continue}else if(_==="svgOrigin"){Wd(t,h,1,T,0,this);continue}else if(_ in Mg){H1(this,w,_,f,x?Or(f,x+h):h);continue}else if(_==="smoothOrigin"){ur(this,w,"smooth",w.smooth,h);continue}else if(_==="force3D"){w[_]=h;continue}else if(_==="transform"){W1(this,h,t);continue}}else _ in a||(_=Go(_)||_);if(M||(d||d===0)&&(f||f===0)&&!w1.test(h)&&_ in a)m=(c+"").substr((f+"").length),d||(d=0),g=Ii(h)||(_ in fn.units?fn.units[_]:m),m!==g&&(f=dr(t,_,c,g)),this._pt=new ji(this._pt,M?w:a,_,f,(x?Or(f,x+d):d)-f,!M&&(g==="px"||_==="zIndex")&&e.autoRound!==!1?C1:Vd),this._pt.u=g||0,M&&P!==h?(this._pt.b=c,this._pt.e=P,this._pt.r=A1):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=E1);else if(_ in a)B1.call(this,t,_,c,x?x+h:h);else if(_ in t)this.add(t,_,c||t[_],x?x+h:h,n,r);else if(_!=="parseTransform"){Kh(_,h);continue}M||(_ in a?S.push(_,0,a[_]):typeof t[_]=="function"?S.push(_,2,t[_]()):S.push(_,1,c||t[_])),o.push(_)}}v&&zd(this)},render:function(t,e){if(e.tween._time||!qd())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:Ds,aliases:us,getSetter:function(t,e,i){var n=us[e];return n&&n.indexOf(",")<0&&(e=n),e in Ns&&e!==dn&&(t._gsap.x||Ds(t,"x"))?i&&og===i?e==="scale"?L1:I1:(og=i||{})&&(e==="scale"?D1:N1):t.style&&!$h(t.style[e])?R1:~e.indexOf("-")?P1:eu(t,e)},core:{_removeProperty:fr,_getMatrix:Zd}};Wi.utils.checkPrefix=Go;Wi.core.getStyleSaver=vg;(function(s,t,e,i){var n=Qi(s+","+t+","+e,function(r){Ns[r]=1});Qi(t,function(r){fn.units[r]="deg",Mg[r]=1}),us[n[13]]=s+","+t,Qi(i,function(r){var o=r.split(":");us[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Qi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){fn.units[s]="px"});Wi.registerPlugin(Jd);var Fs=Wi.registerPlugin(Jd)||Wi,$A=Fs.core.Tween;function Tg(s,t){for(var e=0;e<t.length;e++){var i=t[e];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(s,i.key,i)}}function X1(s,t,e){return t&&Tg(s.prototype,t),e&&Tg(s,e),s}var Li,ou,q1,pn,pr,mr,Wo,Ag,Hr,Xo,Cg,Us,Qn,Rg,Pg=function(){return Li||typeof window<"u"&&(Li=window.gsap)&&Li.registerPlugin&&Li},Ig=1,Ho=[],se=[],jn=[],ul=Date.now,$d=function(t,e){return e},Y1=function(){var t=Xo.core,e=t.bridge||{},i=t._scrollers,n=t._proxies;i.push.apply(i,se),n.push.apply(n,jn),se=i,jn=n,$d=function(o,a){return e[o](a)}},Bs=function(t,e){return~jn.indexOf(t)&&jn[jn.indexOf(t)+1][e]},fl=function(t){return!!~Cg.indexOf(t)},en=function(t,e,i,n,r){return t.addEventListener(e,i,{passive:n!==!1,capture:!!r})},tn=function(t,e,i,n){return t.removeEventListener(e,i,!!n)},su="scrollLeft",ru="scrollTop",Kd=function(){return Us&&Us.isPressed||se.cache++},au=function(t,e){var i=function n(r){if(r||r===0){Ig&&pn.history.scrollRestoration!=="manual"&&(pn.history.scrollRestoration="manual");var o=Us&&Us.isPressed;r=n.v=Math.round(r)||(Us&&Us.iOS?1:0),t(r),n.cacheID=se.cache,o&&$d("ss",r)}else(e||se.cache!==n.cacheID||$d("ref"))&&(n.cacheID=se.cache,n.v=t());return n.v+n.offset};return i.offset=0,t&&i},Xi={s:su,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:au(function(s){return arguments.length?pn.scrollTo(s,ai.sc()):pn.pageXOffset||pr[su]||mr[su]||Wo[su]||0})},ai={s:ru,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Xi,sc:au(function(s){return arguments.length?pn.scrollTo(Xi.sc(),s):pn.pageYOffset||pr[ru]||mr[ru]||Wo[ru]||0})},nn=function(t,e){return(e&&e._ctx&&e._ctx.selector||Li.utils.toArray)(t)[0]||(typeof t=="string"&&Li.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Z1=function(t,e){for(var i=e.length;i--;)if(e[i]===t||e[i].contains(t))return!0;return!1},Os=function(t,e){var i=e.s,n=e.sc;fl(t)&&(t=pr.scrollingElement||mr);var r=se.indexOf(t),o=n===ai.sc?1:2;!~r&&(r=se.push(t)-1),se[r+o]||en(t,"scroll",Kd);var a=se[r+o],l=a||(se[r+o]=au(Bs(t,i),!0)||(fl(t)?n:au(function(c){return arguments.length?t[i]=c:t[i]})));return l.target=t,a||(l.smooth=Li.getProperty(t,"scrollBehavior")==="smooth"),l},lu=function(t,e,i){var n=t,r=t,o=ul(),a=o,l=e||50,c=Math.max(500,l*3),h=function(p,_){var m=ul();_||m-o>l?(r=n,n=p,a=o,o=m):i?n+=p:n=r+(p-r)/(m-a)*(o-a)},d=function(){r=n=i?0:n,a=o=0},f=function(p){var _=a,m=r,g=ul();return(p||p===0)&&p!==n&&h(p),o===a||g-a>c?0:(n+(i?m:-m))/((i?g:o)-_)*1e3};return{update:h,reset:d,getVelocity:f}},hl=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},Eg=function(t){var e=Math.max.apply(Math,t),i=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(i)?e:i},Lg=function(){Xo=Li.core.globals().ScrollTrigger,Xo&&Xo.core&&Y1()},Dg=function(t){return Li=t||Pg(),!ou&&Li&&typeof document<"u"&&document.body&&(pn=window,pr=document,mr=pr.documentElement,Wo=pr.body,Cg=[pn,pr,mr,Wo],q1=Li.utils.clamp,Rg=Li.core.context||function(){},Hr="onpointerenter"in Wo?"pointer":"mouse",Ag=Qe.isTouch=pn.matchMedia&&pn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in pn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Qn=Qe.eventTypes=("ontouchstart"in mr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in mr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Ig=0},500),ou=1),Xo||Lg(),ou};Xi.op=ai;se.cache=0;var Qe=(function(){function s(e){this.init(e)}var t=s.prototype;return t.init=function(i){ou||Dg(Li)||console.warn("Please gsap.registerPlugin(Observer)"),Xo||Lg();var n=i.tolerance,r=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,c=i.debounce,h=i.preventDefault,d=i.onStop,f=i.onStopDelay,u=i.ignore,p=i.wheelSpeed,_=i.event,m=i.onDragStart,g=i.onDragEnd,x=i.onDrag,M=i.onPress,y=i.onRelease,w=i.onRight,T=i.onLeft,v=i.onUp,S=i.onDown,P=i.onChangeX,A=i.onChangeY,O=i.onChange,N=i.onToggleX,J=i.onToggleY,D=i.onHover,Y=i.onHoverEnd,q=i.onMove,G=i.ignoreCheck,at=i.isNormalizer,Q=i.onGestureStart,L=i.onGestureEnd,ct=i.onWheel,vt=i.onEnable,St=i.onDisable,it=i.onClick,mt=i.scrollSpeed,Mt=i.capture,gt=i.allowClicks,xt=i.lockAxis,Ct=i.onLockAxis;this.target=a=nn(a)||mr,this.vars=i,u&&(u=Li.utils.toArray(u)),n=n||1e-9,r=r||0,p=p||1,mt=mt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(pn.getComputedStyle(Wo).lineHeight)||22);var Ht,wt,Wt,It,Rt,jt,Kt,st=this,Zt=0,Ae=0,me=i.passive||!h&&i.passive!==!1,te=Os(a,Xi),ge=Os(a,ai),Se=te(),k=ge(),ie=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Qn[0]==="pointerdown",re=fl(a),kt=a.ownerDocument||pr,yt=[0,0,0],Qt=[0,0,0],Pt=0,Ot=function(){return Pt=ul()},C=function(tt,X){return(st.event=tt)&&u&&Z1(tt.target,u)||X&&ie&&tt.pointerType!=="touch"||G&&G(tt,X)},b=function(){st._vx.reset(),st._vy.reset(),wt.pause(),d&&d(st)},Z=function(){var tt=st.deltaX=Eg(yt),X=st.deltaY=Eg(Qt),j=Math.abs(tt)>=n,ft=Math.abs(X)>=n;O&&(j||ft)&&O(st,tt,X,yt,Qt),j&&(w&&st.deltaX>0&&w(st),T&&st.deltaX<0&&T(st),P&&P(st),N&&st.deltaX<0!=Zt<0&&N(st),Zt=st.deltaX,yt[0]=yt[1]=yt[2]=0),ft&&(S&&st.deltaY>0&&S(st),v&&st.deltaY<0&&v(st),A&&A(st),J&&st.deltaY<0!=Ae<0&&J(st),Ae=st.deltaY,Qt[0]=Qt[1]=Qt[2]=0),(It||Wt)&&(q&&q(st),Wt&&(m&&Wt===1&&m(st),x&&x(st),Wt=0),It=!1),jt&&!(jt=!1)&&Ct&&Ct(st),Rt&&(ct(st),Rt=!1),Ht=0},dt=function(tt,X,j){yt[j]+=tt,Qt[j]+=X,st._vx.update(tt),st._vy.update(X),c?Ht||(Ht=requestAnimationFrame(Z)):Z()},lt=function(tt,X){xt&&!Kt&&(st.axis=Kt=Math.abs(tt)>Math.abs(X)?"x":"y",jt=!0),Kt!=="y"&&(yt[2]+=tt,st._vx.update(tt,!0)),Kt!=="x"&&(Qt[2]+=X,st._vy.update(X,!0)),c?Ht||(Ht=requestAnimationFrame(Z)):Z()},_t=function(tt){if(!C(tt,1)){tt=hl(tt,h);var X=tt.clientX,j=tt.clientY,ft=X-st.x,nt=j-st.y,pt=st.isDragging;st.x=X,st.y=j,(pt||(ft||nt)&&(Math.abs(st.startX-X)>=r||Math.abs(st.startY-j)>=r))&&(Wt||(Wt=pt?2:1),pt||(st.isDragging=!0),lt(ft,nt))}},B=st.onPress=function(W){C(W,1)||W&&W.button||(st.axis=Kt=null,wt.pause(),st.isPressed=!0,W=hl(W),Zt=Ae=0,st.startX=st.x=W.clientX,st.startY=st.y=W.clientY,st._vx.reset(),st._vy.reset(),en(at?a:kt,Qn[1],_t,me,!0),st.deltaX=st.deltaY=0,M&&M(st))},R=st.onRelease=function(W){if(!C(W,1)){tn(at?a:kt,Qn[1],_t,!0);var tt=!isNaN(st.y-st.startY),X=st.isDragging,j=X&&(Math.abs(st.x-st.startX)>3||Math.abs(st.y-st.startY)>3),ft=hl(W);!j&&tt&&(st._vx.reset(),st._vy.reset(),h&&gt&&Li.delayedCall(.08,function(){if(ul()-Pt>300&&!W.defaultPrevented){if(W.target.click)W.target.click();else if(kt.createEvent){var nt=kt.createEvent("MouseEvents");nt.initMouseEvent("click",!0,!0,pn,1,ft.screenX,ft.screenY,ft.clientX,ft.clientY,!1,!1,!1,!1,0,null),W.target.dispatchEvent(nt)}}})),st.isDragging=st.isGesturing=st.isPressed=!1,d&&X&&!at&&wt.restart(!0),Wt&&Z(),g&&X&&g(st),y&&y(st,j)}},U=function(tt){return tt.touches&&tt.touches.length>1&&(st.isGesturing=!0)&&Q(tt,st.isDragging)},V=function(){return(st.isGesturing=!1)||L(st)},I=function(tt){if(!C(tt)){var X=te(),j=ge();dt((X-Se)*mt,(j-k)*mt,1),Se=X,k=j,d&&wt.restart(!0)}},H=function(tt){if(!C(tt)){tt=hl(tt,h),ct&&(Rt=!0);var X=(tt.deltaMode===1?l:tt.deltaMode===2?pn.innerHeight:1)*p;dt(tt.deltaX*X,tt.deltaY*X,0),d&&!at&&wt.restart(!0)}},$=function(tt){if(!C(tt)){var X=tt.clientX,j=tt.clientY,ft=X-st.x,nt=j-st.y;st.x=X,st.y=j,It=!0,d&&wt.restart(!0),(ft||nt)&&lt(ft,nt)}},ut=function(tt){st.event=tt,D(st)},ot=function(tt){st.event=tt,Y(st)},ht=function(tt){return C(tt)||hl(tt,h)&&it(st)};wt=st._dc=Li.delayedCall(f||.25,b).pause(),st.deltaX=st.deltaY=0,st._vx=lu(0,50,!0),st._vy=lu(0,50,!0),st.scrollX=te,st.scrollY=ge,st.isDragging=st.isGesturing=st.isPressed=!1,Rg(this),st.enable=function(W){return st.isEnabled||(en(re?kt:a,"scroll",Kd),o.indexOf("scroll")>=0&&en(re?kt:a,"scroll",I,me,Mt),o.indexOf("wheel")>=0&&en(a,"wheel",H,me,Mt),(o.indexOf("touch")>=0&&Ag||o.indexOf("pointer")>=0)&&(en(a,Qn[0],B,me,Mt),en(kt,Qn[2],R),en(kt,Qn[3],R),gt&&en(a,"click",Ot,!0,!0),it&&en(a,"click",ht),Q&&en(kt,"gesturestart",U),L&&en(kt,"gestureend",V),D&&en(a,Hr+"enter",ut),Y&&en(a,Hr+"leave",ot),q&&en(a,Hr+"move",$)),st.isEnabled=!0,st.isDragging=st.isGesturing=st.isPressed=It=Wt=!1,st._vx.reset(),st._vy.reset(),Se=te(),k=ge(),W&&W.type&&B(W),vt&&vt(st)),st},st.disable=function(){st.isEnabled&&(Ho.filter(function(W){return W!==st&&fl(W.target)}).length||tn(re?kt:a,"scroll",Kd),st.isPressed&&(st._vx.reset(),st._vy.reset(),tn(at?a:kt,Qn[1],_t,!0)),tn(re?kt:a,"scroll",I,Mt),tn(a,"wheel",H,Mt),tn(a,Qn[0],B,Mt),tn(kt,Qn[2],R),tn(kt,Qn[3],R),tn(a,"click",Ot,!0),tn(a,"click",ht),tn(kt,"gesturestart",U),tn(kt,"gestureend",V),tn(a,Hr+"enter",ut),tn(a,Hr+"leave",ot),tn(a,Hr+"move",$),st.isEnabled=st.isPressed=st.isDragging=!1,St&&St(st))},st.kill=st.revert=function(){st.disable();var W=Ho.indexOf(st);W>=0&&Ho.splice(W,1),Us===st&&(Us=0)},Ho.push(st),at&&fl(a)&&(Us=st),st.enable(_)},X1(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();Qe.version="3.15.1";Qe.create=function(s){return new Qe(s)};Qe.register=Dg;Qe.getAll=function(){return Ho.slice()};Qe.getById=function(s){return Ho.filter(function(t){return t.vars.id===s})[0]};Pg()&&Li.registerPlugin(Qe);var Lt,Jo,ae,Ee,Pn,we,up,wu,Tl,xl,pl,cu,qi,Au,sp,rn,Ng,Fg,$o,Kg,Qd,Qg,sn,rp,jg,t_,gr,op,fp,Ko,dp,_r,ap,jd,hu=1,Yi=Date.now,tp=Yi(),Gn=0,ml=0,Ug=function(t,e,i){var n=Rn(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return i["_"+e+"Clamp"]=n,n?t.substr(6,t.length-7):t},Og=function(t,e){return e&&(!Rn(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},J1=function s(){return ml&&requestAnimationFrame(s)},Bg=function(){return Au=1},zg=function(){return Au=0},fs=function(t){return t},gl=function(t){return Math.round(t*1e5)/1e5||0},e_=function(){return typeof window<"u"},i_=function(){return Lt||e_()&&(Lt=window.gsap)&&Lt.registerPlugin&&Lt},Jr=function(t){return!!~up.indexOf(t)},n_=function(t){return(t==="Height"?dp:ae["inner"+t])||Pn["client"+t]||we["client"+t]},s_=function(t){return Bs(t,"getBoundingClientRect")||(Jr(t)?function(){return bu.width=ae.innerWidth,bu.height=dp,bu}:function(){return zs(t)})},$1=function(t,e,i){var n=i.d,r=i.d2,o=i.a;return(o=Bs(t,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(e?n_(r):t["client"+r])||0}},K1=function(t,e){return!e||~jn.indexOf(t)?s_(t):function(){return bu}},ds=function(t,e){var i=e.s,n=e.d2,r=e.d,o=e.a;return Math.max(0,(i="scroll"+n)&&(o=Bs(t,i))?o()-s_(t)()[r]:Jr(t)?(Pn[i]||we[i])-n_(n):t[i]-t["offset"+n])},uu=function(t,e){for(var i=0;i<$o.length;i+=3)(!e||~e.indexOf($o[i+1]))&&t($o[i],$o[i+1],$o[i+2])},Rn=function(t){return typeof t=="string"},Zi=function(t){return typeof t=="function"},_l=function(t){return typeof t=="number"},Wr=function(t){return typeof t=="object"},dl=function(t,e,i){return t&&t.progress(e?0:1)&&i&&t.pause()},qo=function(t,e,i){if(t.enabled){var n=t._ctx?t._ctx.add(function(){return e(t,i)}):e(t,i);n&&n.totalTime&&(t.callbackAnimation=n)}},Yo=Math.abs,r_="left",o_="top",pp="right",mp="bottom",qr="width",Yr="height",yl="Right",Sl="Left",Ml="Top",bl="Bottom",li="padding",kn="margin",jo="Width",gp="Height",mi="px",Vn=function(t){return ae.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Q1=function(t){var e=Vn(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},kg=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},zs=function(t,e){var i=e&&Vn(t)[sp]!=="matrix(1, 0, 0, 1, 0, 0)"&&Lt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},Tu=function(t,e){var i=e.d2;return t["offset"+i]||t["client"+i]||0},a_=function(t){var e=[],i=t.labels,n=t.duration(),r;for(r in i)e.push(i[r]/n);return e},j1=function(t){return function(e){return Lt.utils.snap(a_(t),e)}},_p=function(t){var e=Lt.utils.snap(t),i=Array.isArray(t)&&t.slice(0).sort(function(n,r){return n-r});return i?function(n,r,o){o===void 0&&(o=.001);var a;if(!r)return e(n);if(r>0){for(n-=o,a=0;a<i.length;a++)if(i[a]>=n)return i[a];return i[a-1]}else for(a=i.length,n+=o;a--;)if(i[a]<=n)return i[a];return i[0]}:function(n,r,o){o===void 0&&(o=.001);var a=e(n);return!r||Math.abs(a-n)<o||a-n<0==r<0?a:e(r<0?n-t:n+t)}},tw=function(t){return function(e,i){return _p(a_(t))(e,i.direction)}},fu=function(t,e,i,n){return i.split(",").forEach(function(r){return t(e,r,n)})},bi=function(t,e,i,n,r){return t.addEventListener(e,i,{passive:!n,capture:!!r})},Mi=function(t,e,i,n){return t.removeEventListener(e,i,!!n)},du=function(t,e,i){i=i&&i.wheelHandler,i&&(t(e,"wheel",i),t(e,"touchmove",i))},Vg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},pu={toggleActions:"play",anticipatePin:0},Eu={top:0,left:0,center:.5,bottom:1,right:1},xu=function(t,e){if(Rn(t)){var i=t.indexOf("="),n=~i?+(t.charAt(i-1)+1)*parseFloat(t.substr(i+1)):0;~i&&(t.indexOf("%")>i&&(n*=e/100),t=t.substr(0,i-1)),t=n+(t in Eu?Eu[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},mu=function(t,e,i,n,r,o,a,l){var c=r.startColor,h=r.endColor,d=r.fontSize,f=r.indent,u=r.fontWeight,p=Ee.createElement("div"),_=Jr(i)||Bs(i,"pinType")==="fixed",m=t.indexOf("scroller")!==-1,g=_?we:i.tagName==="IFRAME"?i.contentDocument.body:i,x=t.indexOf("start")!==-1,M=x?c:h,y="border-color:"+M+";font-size:"+d+";color:"+M+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(y+=(n===ai?pp:mp)+":"+(o+parseFloat(f))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=x,p.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),p.style.cssText=y,p.innerText=e||e===0?t+"-"+e:t,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+n.op.d2],yu(p,0,n,x),p},yu=function(t,e,i,n){var r={display:"block"},o=i[n?"os2":"p2"],a=i[n?"p2":"os2"];t._isFlipped=n,r[i.a+"Percent"]=n?-100:0,r[i.a]=n?"1px":0,r["border"+o+jo]=1,r["border"+a+jo]=0,r[i.p]=e+"px",Lt.set(t,r)},oe=[],lp={},El,Gg=function(){return Yi()-Gn>34&&(El||(El=requestAnimationFrame(ks)))},Zo=function(){(!sn||!sn.isPressed||sn.startX>we.clientWidth)&&(se.cache++,sn?El||(El=requestAnimationFrame(ks)):ks(),Gn||Kr("scrollStart"),Gn=Yi())},ep=function(){t_=ae.innerWidth,jg=ae.innerHeight},vl=function(t){se.cache++,(t===!0||!qi&&!Qg&&!Ee.fullscreenElement&&!Ee.webkitFullscreenElement&&(!rp||t_!==ae.innerWidth||Math.abs(ae.innerHeight-jg)>ae.innerHeight*.25))&&wu.restart(!0)},$r={},ew=[],l_=function s(){return Mi(ee,"scrollEnd",s)||Xr(!0)},Kr=function(t){return $r[t]&&$r[t].map(function(e){return e()})||ew},Cn=[],c_=function(t){for(var e=0;e<Cn.length;e+=5)(!t||Cn[e+4]&&Cn[e+4].query===t)&&(Cn[e].style.cssText=Cn[e+1],Cn[e].getBBox&&Cn[e].setAttribute("transform",Cn[e+2]||""),Cn[e+3].uncache=1)},h_=function(){se.cache++,se.forEach(function(t){return Zi(t)&&(t.rec=t())})},vp=function(t,e){var i;for(rn=0;rn<oe.length;rn++)i=oe[rn],i&&(!e||i._ctx===e)&&(t?i.kill(1):i.revert(!0,!0));_r=!0,e&&c_(e),e||Kr("revert")},u_=function(t,e){se.cache++,(e||!on)&&se.forEach(function(i){return Zi(i)&&i.cacheID++&&(i.rec=0)}),Rn(t)&&(fp=t,ae.history.scrollRestoration!==t&&(ae.history.scrollRestoration=t))},on,Zr=0,Hg,iw=function(){if(Hg!==Zr){var t=Hg=Zr;requestAnimationFrame(function(){return t===Zr&&Xr(!0)})}},f_=function(){we.appendChild(Ko),dp=!sn&&Ko.offsetHeight||ae.innerHeight,we.removeChild(Ko)},Wg=function(t){return Tl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Xr=function(t,e){if(Pn=Ee.documentElement,we=Ee.body,up=[ae,Ee,Pn,we],Gn&&!t&&!_r){bi(ee,"scrollEnd",l_);return}f_(),on=ee.isRefreshing=!0,_r||h_();var i=Kr("refreshInit");Kg&&ee.sort(),e||vp(),se.forEach(function(n){Zi(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),oe.slice(0).forEach(function(n){return n.refresh()}),_r=!1,oe.forEach(function(n){if(n._subPinOffset&&n.pin){var r=n.vars.horizontal?"offsetWidth":"offsetHeight",o=n.pin[r];n.revert(!0,1),n.adjustPinSpacing(n.pin[r]-o),n.refresh()}}),ap=1,Wg(!0),oe.forEach(function(n){var r=ds(n.scroller,n._dir),o=n.vars.end==="max"||n._endClamp&&n.end>r,a=n._startClamp&&n.start>=r;(o||a)&&n.setPositions(a?r-1:n.start,o?Math.max(a?r:n.start+1,r):n.end,!0)}),Wg(!1),ap=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),se.forEach(function(n){Zi(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),u_(fp,1),wu.pause(),Zr++,on=2,ks(2),oe.forEach(function(n){return Zi(n.vars.onRefresh)&&n.vars.onRefresh(n)}),on=ee.isRefreshing=!1,Kr("refresh")},cp=0,Su=1,wl,ks=function(t){if(t===2||!on&&!_r){ee.isUpdating=!0,wl&&wl.update(0);var e=oe.length,i=Yi(),n=i-tp>=50,r=e&&oe[0].scroll();if(Su=cp>r?-1:1,on||(cp=r),n&&(Gn&&!Au&&i-Gn>200&&(Gn=0,Kr("scrollEnd")),pl=tp,tp=i),Su<0){for(rn=e;rn-- >0;)oe[rn]&&oe[rn].update(0,n);Su=1}else for(rn=0;rn<e;rn++)oe[rn]&&oe[rn].update(0,n);ee.isUpdating=!1}El=0},hp=[r_,o_,mp,pp,kn+bl,kn+yl,kn+Ml,kn+Sl,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Mu=hp.concat([qr,Yr,"boxSizing","max"+jo,"max"+gp,"position",kn,li,li+Ml,li+yl,li+bl,li+Sl]),nw=function(t,e,i){Qo(i);var n=t._gsap;if(n.spacerIsNative)Qo(n.spacerState);else if(t._gsap.swappedIn){var r=e.parentNode;r&&(r.insertBefore(t,e),r.removeChild(e))}t._gsap.swappedIn=!1},ip=function(t,e,i,n){if(!t._gsap.swappedIn){for(var r=hp.length,o=e.style,a=t.style,l;r--;)l=hp[r],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[mp]=a[pp]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[qr]=Tu(t,Xi)+mi,o[Yr]=Tu(t,ai)+mi,o[li]=a[kn]=a[o_]=a[r_]="0",Qo(n),a[qr]=a["max"+jo]=i[qr],a[Yr]=a["max"+gp]=i[Yr],a[li]=i[li],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},sw=/([A-Z])/g,Qo=function(t){if(t){var e=t.t.style,i=t.length,n=0,r,o;for((t.t._gsap||Lt.core.getCache(t.t)).uncache=1;n<i;n+=2)o=t[n+1],r=t[n],o?e[r]=o:e[r]&&e.removeProperty(r.replace(sw,"-$1").toLowerCase())}},gu=function(t){for(var e=Mu.length,i=t.style,n=[],r=0;r<e;r++)n.push(Mu[r],i[Mu[r]]);return n.t=t,n},rw=function(t,e,i){for(var n=[],r=t.length,o=i?8:0,a;o<r;o+=2)a=t[o],n.push(a,a in e?e[a]:t[o+1]);return n.t=t.t,n},bu={left:0,top:0},Xg=function(t,e,i,n,r,o,a,l,c,h,d,f,u,p){Zi(t)&&(t=t(l)),Rn(t)&&t.substr(0,3)==="max"&&(t=f+(t.charAt(4)==="="?xu("0"+t.substr(3),i):0));var _=u?u.time():0,m,g,x;if(u&&u.seek(0),isNaN(t)||(t=+t),_l(t))u&&(t=Lt.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,t)),a&&yu(a,i,n,!0);else{Zi(e)&&(e=e(l));var M=(t||"0").split(" "),y,w,T,v;x=nn(e,l)||we,y=zs(x)||{},(!y||!y.left&&!y.top)&&Vn(x).display==="none"&&(v=x.style.display,x.style.display="block",y=zs(x),v?x.style.display=v:x.style.removeProperty("display")),w=xu(M[0],y[n.d]),T=xu(M[1]||"0",i),t=y[n.p]-c[n.p]-h+w+r-T,a&&yu(a,T,n,i-T<20||a._isStart&&T>20),i-=i-T}if(p&&(l[p]=t||-.001,t<0&&(t=0)),o){var S=t+i,P=o._isStart;m="scroll"+n.d2,yu(o,S,n,P&&S>20||!P&&(d?Math.max(we[m],Pn[m]):o.parentNode[m])<=S+1),d&&(c=zs(a),d&&(o.style[n.op.p]=c[n.op.p]-n.op.m-o._offset+mi))}return u&&x&&(m=zs(x),u.seek(f),g=zs(x),u._caScrollDist=m[n.p]-g[n.p],t=t/u._caScrollDist*f),u&&u.seek(_),u?t:Math.round(t)},ow=/(webkit|moz|length|cssText|inset)/i,qg=function(t,e,i,n){if(t.parentNode!==e){var r=t.style,o,a;if(e===we){t._stOrig=r.cssText,a=Vn(t);for(o in a)!+o&&!ow.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=i,r.left=n}else r.cssText=t._stOrig;Lt.core.getCache(t).uncache=1,e.appendChild(t)}},d_=function(t,e,i){var n=e,r=n;return function(o){var a=Math.round(t());return a!==n&&a!==r&&Math.abs(a-n)>3&&Math.abs(a-r)>3&&(o=a,i&&i()),r=n,n=Math.round(o),n}},_u=function(t,e,i){var n={};n[e.p]="+="+i,Lt.set(t,n)},Yg=function(t,e){var i=Os(t,e),n="_scroll"+e.p2,r=function o(a,l,c,h,d){var f=o.tween,u=l.onComplete,p={};c=c||i();var _=d_(i,c,function(){f.kill(),o.tween=0});return d=h&&d||0,h=h||a-c,f&&f.kill(),l[n]=a,l.inherit=!1,l.modifiers=p,p[n]=function(){return _(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){se.cache++,o.tween&&ks()},l.onComplete=function(){o.tween=0,u&&u.call(f)},f=o.tween=Lt.to(t,l),f};return t[n]=i,i.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},bi(t,"wheel",i.wheelHandler),ee.isTouch&&bi(t,"touchmove",i.wheelHandler),r},ee=(function(){function s(e,i){Jo||s.register(Lt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),op(this),this.init(e,i)}var t=s.prototype;return t.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ml){this.update=this.refresh=this.kill=fs;return}i=kg(Rn(i)||_l(i)||i.nodeType?{trigger:i}:i,pu);var r=i,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,d=r.scrub,f=r.trigger,u=r.pin,p=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,g=r.onScrubComplete,x=r.onSnapComplete,M=r.once,y=r.snap,w=r.pinReparent,T=r.pinSpacer,v=r.containerAnimation,S=r.fastScrollEnd,P=r.preventOverlaps,A=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Xi:ai,O=!d&&d!==0,N=nn(i.scroller||ae),J=Lt.core.getCache(N),D=Jr(N),Y=("pinType"in i?i.pinType:Bs(N,"pinType")||D&&"fixed")==="fixed",q=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],G=O&&i.toggleActions.split(" "),at="markers"in i?i.markers:pu.markers,Q=D?0:parseFloat(Vn(N)["border"+A.p2+jo])||0,L=this,ct=i.onRefreshInit&&function(){return i.onRefreshInit(L)},vt=$1(N,D,A),St=K1(N,D),it=0,mt=0,Mt=0,gt=Os(N,A),xt,Ct,Ht,wt,Wt,It,Rt,jt,Kt,st,Zt,Ae,me,te,ge,Se,k,ie,re,kt,yt,Qt,Pt,Ot,C,b,Z,dt,lt,_t,B,R,U,V,I,H,$,ut,ot;if(L._startClamp=L._endClamp=!1,L._dir=A,m*=45,L.scroller=N,L.scroll=v?v.time.bind(v):gt,wt=gt(),_r&&gt.rec==null&&(gt.rec=wt),L.vars=i,n=n||i.animation,"refreshPriority"in i&&(Kg=1,i.refreshPriority===-9999&&(wl=L)),J.tweenScroll=J.tweenScroll||{top:Yg(N,ai),left:Yg(N,Xi)},L.tweenTo=xt=J.tweenScroll[A.p],L.scrubDuration=function(j){U=_l(j)&&j,U?R?R.duration(j):R=Lt.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:U,paused:!0,onComplete:function(){return g&&g(L)}}):(R&&R.progress(1).kill(),R=0)},n&&(n.vars.lazy=!1,n._initted&&!L.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),L.animation=n.pause(),n.scrollTrigger=L,L.scrubDuration(d),_t=0,l||(l=n.vars.id)),y&&((!Wr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in we.style&&Lt.set(D?[we,Pn]:N,{scrollBehavior:"auto"}),se.forEach(function(j){return Zi(j)&&j.target===(D?Ee.scrollingElement||Pn:N)&&(j.smooth=!1)}),Ht=Zi(y.snapTo)?y.snapTo:y.snapTo==="labels"?j1(n):y.snapTo==="labelsDirectional"?tw(n):y.directional!==!1?function(j,ft){return _p(y.snapTo)(j,Yi()-mt<500?0:ft.direction)}:Lt.utils.snap(y.snapTo),V=y.duration||{min:.1,max:2},V=Wr(V)?xl(V.min,V.max):xl(V,V),I=Lt.delayedCall(y.delay||U/2||.1,function(){var j=gt(),ft=Yi()-mt<500,nt=xt.tween;if((ft||Math.abs(L.getVelocity())<10)&&!nt&&!Au&&it!==j){var pt=(j-It)/te,Vt=n&&!O?n.totalProgress():pt,Gt=ft?0:(Vt-B)/(Yi()-pl)*1e3||0,xe=Lt.utils.clamp(-pt,1-pt,Yo(Gt/2)*Gt/.185),Be=pt+(y.inertia===!1?0:xe),Ce,Pe,Me=y,ci=Me.onStart,Ie=Me.onInterrupt,Di=Me.onComplete;if(Ce=Ht(Be,L),_l(Ce)||(Ce=Be),Pe=Math.max(0,Math.round(It+Ce*te)),j<=Rt&&j>=It&&Pe!==j){if(nt&&!nt._initted&&nt.data<=Yo(Pe-j))return;y.inertia===!1&&(xe=Ce-pt),xt(Pe,{duration:V(Yo(Math.max(Yo(Be-Vt),Yo(Ce-Vt))*.185/Gt/.05||0)),ease:y.ease||"power3",data:Yo(Pe-j),onInterrupt:function(){return I.restart(!0)&&Ie&&qo(L,Ie)},onComplete:function(){L.update(),it=gt(),n&&!O&&(R?R.resetTo("totalProgress",Ce,n._tTime/n._tDur):n.progress(Ce)),_t=B=n&&!O?n.totalProgress():L.progress,x&&x(L),Di&&qo(L,Di)}},j,xe*te,Pe-j-xe*te),ci&&qo(L,ci,xt.tween)}}else L.isActive&&it!==j&&I.restart(!0)}).pause()),l&&(lp[l]=L),f=L.trigger=nn(f||u!==!0&&u),ot=f&&f._gsap&&f._gsap.stRevert,ot&&(ot=ot(L)),u=u===!0?f:nn(u),Rn(a)&&(a={targets:f,className:a}),u&&(p===!1||p===kn||(p=!p&&u.parentNode&&u.parentNode.style&&Vn(u.parentNode).display==="flex"?!1:li),L.pin=u,Ct=Lt.core.getCache(u),Ct.spacer?ge=Ct.pinState:(T&&(T=nn(T),T&&!T.nodeType&&(T=T.current||T.nativeElement),Ct.spacerIsNative=!!T,T&&(Ct.spacerState=gu(T))),Ct.spacer=ie=T||Ee.createElement("div"),ie.classList.add("pin-spacer"),l&&ie.classList.add("pin-spacer-"+l),Ct.pinState=ge=gu(u)),i.force3D!==!1&&Lt.set(u,{force3D:!0}),L.spacer=ie=Ct.spacer,lt=Vn(u),Ot=lt[p+A.os2],kt=Lt.getProperty(u),yt=Lt.quickSetter(u,A.a,mi),ip(u,ie,lt),k=gu(u)),at){Ae=Wr(at)?kg(at,Vg):Vg,st=mu("scroller-start",l,N,A,Ae,0),Zt=mu("scroller-end",l,N,A,Ae,0,st),re=st["offset"+A.op.d2];var ht=nn(Bs(N,"content")||N);jt=this.markerStart=mu("start",l,ht,A,Ae,re,0,v),Kt=this.markerEnd=mu("end",l,ht,A,Ae,re,0,v),v&&(ut=Lt.quickSetter([jt,Kt],A.a,mi)),!Y&&!(jn.length&&Bs(N,"fixedMarkers")===!0)&&(Q1(D?we:N),Lt.set([st,Zt],{force3D:!0}),b=Lt.quickSetter(st,A.a,mi),dt=Lt.quickSetter(Zt,A.a,mi))}if(v){var W=v.vars.onUpdate,tt=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){L.update(0,0,1),W&&W.apply(v,tt||[])})}if(L.previous=function(){return oe[oe.indexOf(L)-1]},L.next=function(){return oe[oe.indexOf(L)+1]},L.revert=function(j,ft){if(!ft)return L.kill(!0);var nt=j!==!1||!L.enabled,pt=qi;nt!==L.isReverted&&(nt&&(H=Math.max(gt(),L.scroll.rec||0),Mt=L.progress,$=n&&n.progress()),jt&&[jt,Kt,st,Zt].forEach(function(Vt){return Vt.style.display=nt?"none":"block"}),nt&&(qi=L,L.update(nt)),u&&(!w||!L.isActive)&&(nt?nw(u,ie,ge):ip(u,ie,Vn(u),C)),nt||L.update(nt),qi=pt,L.isReverted=nt)},L.refresh=function(j,ft,nt,pt){if(!((qi||!L.enabled)&&!ft)){if(u&&j&&Gn){bi(s,"scrollEnd",l_);return}!on&&ct&&ct(L),qi=L,xt.tween&&!nt&&(xt.tween.kill(),xt.tween=0),R&&R.pause(),_&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(K){return K.vars.immediateRender&&K.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),L.isReverted||L.revert(!0,!0),L._subPinOffset=!1;var Vt=vt(),Gt=St(),xe=v?v.duration():ds(N,A),Be=te<=.01||!te,Ce=0,Pe=pt||0,Me=Wr(nt)?nt.end:i.end,ci=i.endTrigger||f,Ie=Wr(nt)?nt.start:i.start||(i.start===0||!f?0:u?"0 0":"0 100%"),Di=L.pinnedContainer=i.pinnedContainer&&nn(i.pinnedContainer,L),mn=f&&Math.max(0,oe.indexOf(L))||0,Ze=mn,si,hi,gn,to,ui,Je,In,ea,Nl,Gs,E,z,rt;for(at&&Wr(nt)&&(z=Lt.getProperty(st,A.p),rt=Lt.getProperty(Zt,A.p));Ze-- >0;)Je=oe[Ze],Je.end||Je.refresh(0,1)||(qi=L),In=Je.pin,In&&(In===f||In===u||In===Di)&&!Je.isReverted&&(Gs||(Gs=[]),Gs.unshift(Je),Je.revert(!0,!0)),Je!==oe[Ze]&&(mn--,Ze--);for(Zi(Ie)&&(Ie=Ie(L)),Ie=Ug(Ie,"start",L),It=Xg(Ie,f,Vt,A,gt(),jt,st,L,Gt,Q,Y,xe,v,L._startClamp&&"_startClamp")||(u?-.001:0),Zi(Me)&&(Me=Me(L)),Rn(Me)&&!Me.indexOf("+=")&&(~Me.indexOf(" ")?Me=(Rn(Ie)?Ie.split(" ")[0]:"")+Me:(Ce=xu(Me.substr(2),Vt),Me=Rn(Ie)?Ie:(v?Lt.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,It):It)+Ce,ci=f)),Me=Ug(Me,"end",L),Rt=Math.max(It,Xg(Me||(ci?"100% 0":xe),ci,Vt,A,gt()+Ce,Kt,Zt,L,Gt,Q,Y,xe,v,L._endClamp&&"_endClamp"))||-.001,Ce=0,Ze=mn;Ze--;)Je=oe[Ze]||{},In=Je.pin,In&&Je.start-Je._pinPush<=It&&!v&&Je.end>0&&(si=Je.end-(L._startClamp?Math.max(0,Je.start):Je.start),(In===f&&Je.start-Je._pinPush<It||In===Di)&&isNaN(Ie)&&(Ce+=si*(1-Je.progress)),In===u&&(Pe+=si));if(It+=Ce,Rt+=Ce,L._startClamp&&(L._startClamp+=Ce),L._endClamp&&!on&&(L._endClamp=Rt||-.001,Rt=Math.min(Rt,ds(N,A))),te=Rt-It||(It-=.01)&&.001,Be&&(Mt=Lt.utils.clamp(0,1,Lt.utils.normalize(It,Rt,H))),L._pinPush=Pe,jt&&Ce&&(si={},si[A.a]="+="+Ce,Di&&(si[A.p]="-="+gt()),Lt.set([jt,Kt],si)),u&&!(ap&&L.end>=ds(N,A)))si=Vn(u),to=A===ai,gn=gt(),Qt=parseFloat(kt(A.a))+Pe,!xe&&Rt>1&&(E=(D?Ee.scrollingElement||Pn:N).style,E={style:E,value:E["overflow"+A.a.toUpperCase()]},D&&Vn(we)["overflow"+A.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+A.a.toUpperCase()]="scroll")),ip(u,ie,si),k=gu(u),hi=zs(u,!0),ea=Y&&Os(N,to?Xi:ai)(),p?(C=[p+A.os2,te+Pe+mi],C.t=ie,Ze=p===li?Tu(u,A)+te+Pe:0,Ze&&(C.push(A.d,Ze+mi),ie.style.flexBasis!=="auto"&&(ie.style.flexBasis=Ze+mi)),Qo(C),Di&&oe.forEach(function(K){K.pin===Di&&K.vars.pinSpacing!==!1&&(K._subPinOffset=!0)}),Y&&gt(H)):(Ze=Tu(u,A),Ze&&ie.style.flexBasis!=="auto"&&(ie.style.flexBasis=Ze+mi)),Y&&(ui={top:hi.top+(to?gn-It:ea)+mi,left:hi.left+(to?ea:gn-It)+mi,boxSizing:"border-box",position:"fixed"},ui[qr]=ui["max"+jo]=Math.ceil(hi.width)+mi,ui[Yr]=ui["max"+gp]=Math.ceil(hi.height)+mi,ui[kn]=ui[kn+Ml]=ui[kn+yl]=ui[kn+bl]=ui[kn+Sl]="0",ui[li]=si[li],ui[li+Ml]=si[li+Ml],ui[li+yl]=si[li+yl],ui[li+bl]=si[li+bl],ui[li+Sl]=si[li+Sl],Se=rw(ge,ui,w),on&&gt(0)),n?(Nl=n._initted,Qd(1),n.render(n.duration(),!0,!0),Pt=kt(A.a)-Qt+te+Pe,Z=Math.abs(te-Pt)>1,Y&&Z&&Se.splice(Se.length-2,2),n.render(0,!0,!0),Nl||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),Qd(0)):Pt=te,E&&(E.value?E.style["overflow"+A.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+A.a));else if(f&&gt()&&!v)for(hi=f.parentNode;hi&&hi!==we;)hi._pinOffset&&(It-=hi._pinOffset,Rt-=hi._pinOffset),hi=hi.parentNode;Gs&&Gs.forEach(function(K){return K.revert(!1,!0)}),L.start=It,L.end=Rt,wt=Wt=on?H:gt(),!v&&!on&&!_r&&(wt<H&&gt(H),L.scroll.rec=0),L.revert(!1,!0),mt=Yi(),I&&(it=-1,I.restart(!0)),qi=0,n&&O&&(n._initted||$)&&n.progress()!==$&&n.progress($||0,!0).render(n.time(),!0,!0),(Be||Mt!==L.progress||v||_||n&&!n._initted)&&(n&&!O&&(n._initted||Mt||n.vars.immediateRender!==!1)&&n.totalProgress(v&&It<-.001&&!Mt?Lt.utils.normalize(It,Rt,0):Mt,!0),L.progress=Be||(wt-It)/te===Mt?0:Mt),u&&p&&(ie._pinOffset=Math.round(L.progress*Pt)),R&&R.invalidate(),isNaN(z)||(z-=Lt.getProperty(st,A.p),rt-=Lt.getProperty(Zt,A.p),_u(st,A,z),_u(jt,A,z-(pt||0)),_u(Zt,A,rt),_u(Kt,A,rt-(pt||0))),Be&&!on&&L.update(),h&&!on&&!me&&(me=!0,h(L),me=!1)}},L.getVelocity=function(){return(gt()-Wt)/(Yi()-pl)*1e3||0},L.endAnimation=function(){dl(L.callbackAnimation),n&&(R?R.progress(1):n.paused()?O||dl(n,L.direction<0,1):dl(n,n.reversed()))},L.labelToScroll=function(j){return n&&n.labels&&(It||L.refresh()||It)+n.labels[j]/n.duration()*te||0},L.getTrailing=function(j){var ft=oe.indexOf(L),nt=L.direction>0?oe.slice(0,ft).reverse():oe.slice(ft+1);return(Rn(j)?nt.filter(function(pt){return pt.vars.preventOverlaps===j}):nt).filter(function(pt){return L.direction>0?pt.end<=It:pt.start>=Rt})},L.update=function(j,ft,nt){if(!(v&&!nt&&!j)){var pt=on===!0?H:L.scroll(),Vt=j?0:(pt-It)/te,Gt=Vt<0?0:Vt>1?1:Vt||0,xe=L.progress,Be,Ce,Pe,Me,ci,Ie,Di,mn;if(ft&&(Wt=wt,wt=v?gt():pt,y&&(B=_t,_t=n&&!O?n.totalProgress():Gt)),m&&u&&!qi&&!hu&&Gn&&(!Gt&&It<pt+(pt-Wt)/(Yi()-pl)*m?Gt=1e-4:Gt===1&&Rt>pt+(pt-Wt)/(Yi()-pl)*m&&(Gt=.9999)),Gt!==xe&&L.enabled){if(Be=L.isActive=!!Gt&&Gt<1,Ce=!!xe&&xe<1,Ie=Be!==Ce,ci=Ie||!!Gt!=!!xe,L.direction=Gt>xe?1:-1,L.progress=Gt,ci&&!qi&&(Pe=Gt&&!xe?0:Gt===1?1:xe===1?2:3,O&&(Me=!Ie&&G[Pe+1]!=="none"&&G[Pe+1]||G[Pe],mn=n&&(Me==="complete"||Me==="reset"||Me in n))),P&&(Ie||mn)&&(mn||d||!n)&&(Zi(P)?P(L):L.getTrailing(P).forEach(function(gn){return gn.endAnimation()})),O||(R&&!qi&&!hu?(R._dp._time-R._start!==R._time&&R.render(R._dp._time-R._start),R.resetTo?R.resetTo("totalProgress",Gt,n._tTime/n._tDur):(R.vars.totalProgress=Gt,R.invalidate().restart())):n&&n.totalProgress(Gt,!!(qi&&(mt||j)))),u){if(j&&p&&(ie.style[p+A.os2]=Ot),!Y)yt(gl(Qt+Pt*Gt));else if(ci){if(Di=!j&&Gt>xe&&Rt+1>pt&&pt+1>=ds(N,A),w)if(!j&&(Be||Di)){var Ze=zs(u,!0),si=pt-It;qg(u,we,Ze.top+(A===ai?si:0)+mi,Ze.left+(A===ai?0:si)+mi)}else qg(u,ie);Qo(Be||Di?Se:k),Z&&Gt<1&&Be||yt(Qt+(Gt===1&&!Di?Pt:0))}}y&&!xt.tween&&!qi&&!hu&&I.restart(!0),a&&(Ie||M&&Gt&&(Gt<1||!jd))&&Tl(a.targets).forEach(function(gn){return gn.classList[Be||M?"add":"remove"](a.className)}),o&&!O&&!j&&o(L),ci&&!qi?(O&&(mn&&(Me==="complete"?n.pause().totalProgress(1):Me==="reset"?n.restart(!0).pause():Me==="restart"?n.restart(!0):n[Me]()),o&&o(L)),(Ie||!jd)&&(c&&Ie&&qo(L,c),q[Pe]&&qo(L,q[Pe]),M&&(Gt===1?L.kill(!1,1):q[Pe]=0),Ie||(Pe=Gt===1?1:3,q[Pe]&&qo(L,q[Pe]))),S&&!Be&&Math.abs(L.getVelocity())>(_l(S)?S:2500)&&(dl(L.callbackAnimation),R?R.progress(1):dl(n,Me==="reverse"?1:!Gt,1))):O&&o&&!qi&&o(L)}if(dt){var hi=v?pt/v.duration()*(v._caScrollDist||0):pt;b(hi+(st._isFlipped?1:0)),dt(hi)}ut&&ut(-pt/v.duration()*(v._caScrollDist||0))}},L.enable=function(j,ft){L.enabled||(L.enabled=!0,bi(N,"resize",vl),D||bi(N,"scroll",Zo),ct&&bi(s,"refreshInit",ct),j!==!1&&(L.progress=Mt=0,wt=Wt=it=gt()),ft!==!1&&L.refresh())},L.getTween=function(j){return j&&xt?xt.tween:R},L.setPositions=function(j,ft,nt,pt){if(v){var Vt=v.scrollTrigger,Gt=v.duration(),xe=Vt.end-Vt.start;j=Vt.start+xe*j/Gt,ft=Vt.start+xe*ft/Gt}L.refresh(!1,!1,{start:Og(j,nt&&!!L._startClamp),end:Og(ft,nt&&!!L._endClamp)},pt),L.update()},L.adjustPinSpacing=function(j){if(C&&j){var ft=C.indexOf(A.d)+1;C[ft]=parseFloat(C[ft])+j+mi,C[1]=parseFloat(C[1])+j+mi,Qo(C)}},L.disable=function(j,ft){if(j!==!1&&L.revert(!0,!0),L.enabled&&(L.enabled=L.isActive=!1,ft||R&&R.pause(),H=0,Ct&&(Ct.uncache=1),ct&&Mi(s,"refreshInit",ct),I&&(I.pause(),xt.tween&&xt.tween.kill()&&(xt.tween=0)),!D)){for(var nt=oe.length;nt--;)if(oe[nt].scroller===N&&oe[nt]!==L)return;Mi(N,"resize",vl),D||Mi(N,"scroll",Zo)}},L.kill=function(j,ft){L.disable(j,ft),R&&!ft&&R.kill(),l&&delete lp[l];var nt=oe.indexOf(L);nt>=0&&oe.splice(nt,1),nt===rn&&Su>0&&rn--,nt=0,oe.forEach(function(pt){return pt.scroller===L.scroller&&(nt=1)}),nt||on||_r||(L.scroll.rec=0),n&&(n.scrollTrigger=null,j&&n.revert({kill:!1}),ft||n.kill()),jt&&[jt,Kt,st,Zt].forEach(function(pt){return pt.parentNode&&pt.parentNode.removeChild(pt)}),wl===L&&(wl=0),u&&(Ct&&(Ct.uncache=1),nt=0,oe.forEach(function(pt){return pt.pin===u&&nt++}),nt||(Ct.spacer=0)),i.onKill&&i.onKill(L)},oe.push(L),L.enable(!1,!1),ot&&ot(L),n&&n.add&&!te){var X=L.update;L.update=function(){L.update=X,se.cache++,It||Rt||L.refresh()},Lt.delayedCall(.01,L.update),te=.01,It=Rt=0}else L.refresh();u&&iw()},s.register=function(i){return Jo||(Lt=i||i_(),e_()&&window.document&&s.enable(),Jo=ml),Jo},s.defaults=function(i){if(i)for(var n in i)pu[n]=i[n];return pu},s.disable=function(i,n){ml=0,oe.forEach(function(o){return o[n?"kill":"disable"](i)}),Mi(ae,"wheel",Zo),Mi(Ee,"scroll",Zo),clearInterval(cu),Mi(Ee,"touchcancel",fs),Mi(we,"touchstart",fs),fu(Mi,Ee,"pointerdown,touchstart,mousedown",Bg),fu(Mi,Ee,"pointerup,touchend,mouseup",zg),wu.kill(),uu(Mi);for(var r=0;r<se.length;r+=3)du(Mi,se[r],se[r+1]),du(Mi,se[r],se[r+2])},s.enable=function(){if(ae=window,Ee=document,Pn=Ee.documentElement,we=Ee.body,Lt){if(Tl=Lt.utils.toArray,xl=Lt.utils.clamp,op=Lt.core.context||fs,Qd=Lt.core.suppressOverwrites||fs,fp=ae.history.scrollRestoration||"auto",cp=ae.pageYOffset||0,Lt.core.globals("ScrollTrigger",s),we){ml=1,Ko=document.createElement("div"),Ko.style.height="100vh",Ko.style.position="absolute",f_(),J1(),Qe.register(Lt),s.isTouch=Qe.isTouch,gr=Qe.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),rp=Qe.isTouch===1,bi(ae,"wheel",Zo),up=[ae,Ee,Pn,we],Lt.matchMedia?(s.matchMedia=function(h){var d=Lt.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},Lt.addEventListener("matchMediaInit",function(){h_(),vp()}),Lt.addEventListener("matchMediaRevert",function(){return c_()}),Lt.addEventListener("matchMedia",function(){Xr(0,1),Kr("matchMedia")}),Lt.matchMedia().add("(orientation: portrait)",function(){return ep(),ep})):console.warn("Requires GSAP 3.11.0 or later"),ep(),bi(Ee,"scroll",Zo);var i=we.hasAttribute("style"),n=we.style,r=n.borderTopStyle,o=Lt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=zs(we),ai.m=Math.round(a.top+ai.sc())||0,Xi.m=Math.round(a.left+Xi.sc())||0,r?n.borderTopStyle=r:n.removeProperty("border-top-style"),i||(we.setAttribute("style",""),we.removeAttribute("style")),cu=setInterval(Gg,250),Lt.delayedCall(.5,function(){return hu=0}),bi(Ee,"touchcancel",fs),bi(we,"touchstart",fs),fu(bi,Ee,"pointerdown,touchstart,mousedown",Bg),fu(bi,Ee,"pointerup,touchend,mouseup",zg),sp=Lt.utils.checkPrefix("transform"),Mu.push(sp),Jo=Yi(),wu=Lt.delayedCall(.2,Xr).pause(),$o=[Ee,"visibilitychange",function(){var h=ae.innerWidth,d=ae.innerHeight;Ee.hidden?(Ng=h,Fg=d):(Ng!==h||Fg!==d)&&vl()},Ee,"DOMContentLoaded",Xr,ae,"load",Xr,ae,"resize",vl],uu(bi),oe.forEach(function(h){return h.enable(0,1)}),l=0;l<se.length;l+=3)du(Mi,se[l],se[l+1]),du(Mi,se[l],se[l+2])}else if(Ee){var c=function h(){s.enable(),Ee.removeEventListener("DOMContentLoaded",h)};Ee.addEventListener("DOMContentLoaded",c)}}},s.config=function(i){"limitCallbacks"in i&&(jd=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(cu)||(cu=n)&&setInterval(Gg,n),"ignoreMobileResize"in i&&(rp=s.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(uu(Mi)||uu(bi,i.autoRefreshEvents||"none"),Qg=(i.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(i,n){var r=nn(i),o=se.indexOf(r),a=Jr(r);~o&&se.splice(o,a?6:2),n&&(a?jn.unshift(ae,n,we,n,Pn,n):jn.unshift(r,n))},s.clearMatchMedia=function(i){oe.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},s.isInViewport=function(i,n,r){var o=(Rn(i)?nn(i):i).getBoundingClientRect(),a=o[r?qr:Yr]*n||0;return r?o.right-a>0&&o.left+a<ae.innerWidth:o.bottom-a>0&&o.top+a<ae.innerHeight},s.positionInViewport=function(i,n,r){Rn(i)&&(i=nn(i));var o=i.getBoundingClientRect(),a=o[r?qr:Yr],l=n==null?a/2:n in Eu?Eu[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return r?(o.left+l)/ae.innerWidth:(o.top+l)/ae.innerHeight},s.killAll=function(i){if(oe.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),i!==!0){var n=$r.killAll||[];$r={},n.forEach(function(r){return r()})}},s})();ee.version="3.15.1";ee.saveStyles=function(s){return s?Tl(s).forEach(function(t){if(t&&t.style){var e=Cn.indexOf(t);e>=0&&Cn.splice(e,5),Cn.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Lt.core.getCache(t),op())}}):Cn};ee.revert=function(s,t){return vp(!s,t)};ee.create=function(s,t){return new ee(s,t)};ee.refresh=function(s){return s?vl(!0):(Jo||ee.register())&&Xr(!0)};ee.update=function(s){return++se.cache&&ks(s===!0?2:0)};ee.clearScrollMemory=u_;ee.maxScroll=function(s,t){return ds(s,t?Xi:ai)};ee.getScrollFunc=function(s,t){return Os(nn(s),t?Xi:ai)};ee.getById=function(s){return lp[s]};ee.getAll=function(){return oe.filter(function(s){return s.vars.id!=="ScrollSmoother"})};ee.isScrolling=function(){return!!Gn};ee.snapDirectional=_p;ee.addEventListener=function(s,t){var e=$r[s]||($r[s]=[]);~e.indexOf(t)||e.push(t)};ee.removeEventListener=function(s,t){var e=$r[s],i=e&&e.indexOf(t);i>=0&&e.splice(i,1)};ee.batch=function(s,t){var e=[],i={},n=t.interval||.016,r=t.batchMax||1e9,o=function(c,h){var d=[],f=[],u=Lt.delayedCall(n,function(){h(d,f),d=[],f=[]}).pause();return function(p){d.length||u.restart(!0),d.push(p.trigger),f.push(p),r<=d.length&&u.progress(1)}},a;for(a in t)i[a]=a.substr(0,2)==="on"&&Zi(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return Zi(r)&&(r=r(),bi(ee,"refresh",function(){return r=t.batchMax()})),Tl(s).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,e.push(ee.create(c))}),e};var Zg=function(t,e,i,n){return e>n?t(n):e<0&&t(0),i>n?(n-e)/(i-e):i<0?e/(e-i):1},np=function s(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(Qe.isTouch?" pinch-zoom":""):"none",t===Pn&&s(we,e)},vu={auto:1,scroll:1},aw=function(t){var e=t.event,i=t.target,n=t.axis,r=(e.changedTouches?e.changedTouches[0]:e).target,o=r._gsap||Lt.core.getCache(r),a=Yi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==we&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(vu[(l=Vn(r)).overflowY]||vu[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==i&&!Jr(r)&&(vu[(l=Vn(r)).overflowY]||vu[l.overflowX]),o._isScrollT=a}(o._isScroll||n==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},p_=function(t,e,i,n){return Qe.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:n=n&&aw,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&bi(Ee,Qe.eventTypes[0],$g,!1,!0)},onDisable:function(){return Mi(Ee,Qe.eventTypes[0],$g,!0)}})},lw=/(input|label|select|textarea)/i,Jg,$g=function(t){var e=lw.test(t.target.tagName);(e||Jg)&&(t._gsapAllow=!0,Jg=e)},cw=function(t){Wr(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,i=e.normalizeScrollX,n=e.momentum,r=e.allowNestedScroll,o=e.onRelease,a,l,c=nn(t.target)||Pn,h=Lt.core.globals().ScrollSmoother,d=h&&h.get(),f=gr&&(t.content&&nn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),u=Os(c,ai),p=Os(c,Xi),_=1,m=(Qe.isTouch&&ae.visualViewport?ae.visualViewport.scale*ae.visualViewport.width:ae.outerWidth)/ae.innerWidth,g=0,x=Zi(n)?function(){return n(a)}:function(){return n||2.8},M,y,w=p_(c,t.type,!0,r),T=function(){return y=!1},v=fs,S=fs,P=function(){l=ds(c,ai),S=xl(gr?1:0,l),i&&(v=xl(0,ds(c,Xi))),M=Zr},A=function(){f._gsap.y=gl(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},O=function(){if(y){requestAnimationFrame(T);var at=gl(a.deltaY/2),Q=S(u.v-at);if(f&&Q!==u.v+u.offset){u.offset=Q-u.v;var L=gl((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+L+", 0, 1)",f._gsap.y=L+"px",u.cacheID=se.cache,ks()}return!0}u.offset&&A(),y=!0},N,J,D,Y,q=function(){P(),N.isActive()&&N.vars.scrollY>l&&(u()>l?N.progress(1)&&u(l):N.resetTo("scrollY",l))};return f&&Lt.set(f,{y:"+=0"}),t.ignoreCheck=function(G){return gr&&G.type==="touchmove"&&O(G)||_>1.05&&G.type!=="touchstart"||a.isGesturing||G.touches&&G.touches.length>1},t.onPress=function(){y=!1;var G=_;_=gl((ae.visualViewport&&ae.visualViewport.scale||1)/m),N.pause(),G!==_&&np(c,_>1.01?!0:i?!1:"x"),J=p(),D=u(),P(),M=Zr},t.onRelease=t.onGestureStart=function(G,at){if(u.offset&&A(),!at)Y.restart(!0);else{se.cache++;var Q=x(),L,ct;i&&(L=p(),ct=L+Q*.05*-G.velocityX/.227,Q*=Zg(p,L,ct,ds(c,Xi)),N.vars.scrollX=v(ct)),L=u(),ct=L+Q*.05*-G.velocityY/.227,Q*=Zg(u,L,ct,ds(c,ai)),N.vars.scrollY=S(ct),N.invalidate().duration(Q).play(.01),(gr&&N.vars.scrollY>=l||L>=l-1)&&Lt.to({},{onUpdate:q,duration:Q})}o&&o(G)},t.onWheel=function(){N._ts&&N.pause(),Yi()-g>1e3&&(M=0,g=Yi())},t.onChange=function(G,at,Q,L,ct){if(Zr!==M&&P(),at&&i&&p(v(L[2]===at?J+(G.startX-G.x):p()+at-L[1])),Q){u.offset&&A();var vt=ct[2]===Q,St=vt?D+G.startY-G.y:u()+Q-ct[1],it=S(St);vt&&St!==it&&(D+=it-St),u(it)}(Q||at)&&ks()},t.onEnable=function(){np(c,i?!1:"x"),ee.addEventListener("refresh",q),bi(ae,"resize",q),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),w.enable()},t.onDisable=function(){np(c,!0),Mi(ae,"resize",q),ee.removeEventListener("refresh",q),w.kill()},t.lockAxis=t.lockAxis!==!1,a=new Qe(t),a.iOS=gr,gr&&!u()&&u(1),gr&&Lt.ticker.add(fs),Y=a._dc,N=Lt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:d_(u,u(),function(){return N.pause()})},onUpdate:ks,onComplete:Y.vars.onComplete}),a};ee.sort=function(s){if(Zi(s))return oe.sort(s);var t=ae.pageYOffset||0;return ee.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+ae.innerHeight}),oe.sort(s||function(e,i){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};ee.observe=function(s){return new Qe(s)};ee.normalizeScroll=function(s){if(typeof s>"u")return sn;if(s===!0&&sn)return sn.enable();if(s===!1){sn&&sn.kill(),sn=s;return}var t=s instanceof Qe?s:cw(s);return sn&&sn.target===t.target&&sn.kill(),Jr(t.target)&&(sn=t),t};ee.core={_getVelocityProp:lu,_inputObserver:p_,_scrollers:se,_proxies:jn,bridge:{ss:function(){Gn||Kr("scrollStart"),Gn=Yi()},ref:function(){return qi}}};i_()&&Lt.registerPlugin(ee);var m_="1.3.27";function v_(s,t,e){return Math.max(s,Math.min(t,e))}function hw(s,t,e){return(1-e)*s+e*t}function uw(s,t,e,i){return hw(s,t,1-Math.exp(-e*i))}function fw(s,t){return(s%t+t)%t}var dw=class{constructor(){zt(this,"isRunning",!1);zt(this,"value",0);zt(this,"from",0);zt(this,"to",0);zt(this,"currentTime",0);zt(this,"lerp");zt(this,"duration");zt(this,"easing");zt(this,"onUpdate")}advance(s){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=s;let e=v_(0,this.currentTime/this.duration,1);t=e>=1;let i=t?1:this.easing(e);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=uw(this.value,this.to,this.lerp*60,s),Math.round(this.value)===Math.round(this.to)&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(s,t,{lerp:e,duration:i,easing:n,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=t,this.lerp=e,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};function pw(s,t){let e;return function(...i){clearTimeout(e),e=setTimeout(()=>{e=void 0,s.apply(this,i)},t)}}var mw=class{constructor(s,t,{autoResize:e=!0,debounce:i=250}={}){zt(this,"width",0);zt(this,"height",0);zt(this,"scrollHeight",0);zt(this,"scrollWidth",0);zt(this,"debouncedResize");zt(this,"wrapperResizeObserver");zt(this,"contentResizeObserver");zt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});zt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});zt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=t,e&&(this.debouncedResize=pw(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},x_=class{constructor(){zt(this,"events",{})}emit(s,...t){let e=this.events[s]||[];for(let i=0,n=e.length;i<n;i++)e[i]?.(...t)}on(s,t){return this.events[s]?this.events[s].push(t):this.events[s]=[t],()=>{this.events[s]=this.events[s]?.filter(e=>t!==e)}}off(s,t){this.events[s]=this.events[s]?.filter(e=>t!==e)}destroy(){this.events={}}},gw=100/6,vr={passive:!1};function g_(s,t){return s===1?gw:s===2?t:1}var _w=class{constructor(s,t={wheelMultiplier:1,touchMultiplier:1}){zt(this,"touchStart",{x:0,y:0});zt(this,"lastDelta",{x:0,y:0});zt(this,"window",{width:0,height:0});zt(this,"emitter",new x_);zt(this,"onTouchStart",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});zt(this,"onTouchMove",s=>{let{clientX:t,clientY:e}=s.targetTouches?s.targetTouches[0]:s,i=-(t-this.touchStart.x)*this.options.touchMultiplier,n=-(e-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=e,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:s})});zt(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});zt(this,"onWheel",s=>{let{deltaX:t,deltaY:e,deltaMode:i}=s,n=g_(i,this.window.width),r=g_(i,this.window.height);t*=n,e*=r,t*=this.options.wheelMultiplier,e*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:e,event:s})});zt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=t,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vr),this.element.addEventListener("touchstart",this.onTouchStart,vr),this.element.addEventListener("touchmove",this.onTouchMove,vr),this.element.addEventListener("touchend",this.onTouchEnd,vr)}on(s,t){return this.emitter.on(s,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,vr),this.element.removeEventListener("touchstart",this.onTouchStart,vr),this.element.removeEventListener("touchmove",this.onTouchMove,vr),this.element.removeEventListener("touchend",this.onTouchEnd,vr)}},__=s=>Math.min(1,1.001-2**(-10*s)),y_=class{constructor({wrapper:s=window,content:t=document.documentElement,eventsTarget:e=s,smoothWheel:i=!0,syncTouch:n=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:a,easing:l,lerp:c=.1,infinite:h=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:u=1,wheelMultiplier:p=1,autoResize:_=!0,prevent:m,virtualScroll:g,overscroll:x=!0,autoRaf:M=!1,anchors:y=!1,autoToggle:w=!1,allowNestedScroll:T=!1,__experimental__naiveDimensions:v=!1,naiveDimensions:S=v,stopInertiaOnNavigate:P=!1,respectReducedMotion:A=!0}={}){zt(this,"_isScrolling",!1);zt(this,"_isStopped",!1);zt(this,"_isLocked",!1);zt(this,"_preventNextNativeScrollEvent",!1);zt(this,"_resetVelocityTimeout",null);zt(this,"_rafId",null);zt(this,"_isDraggingSelection",!1);zt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));zt(this,"isTouching");zt(this,"isIos");zt(this,"time",0);zt(this,"userData",{});zt(this,"lastVelocity",0);zt(this,"velocity",0);zt(this,"direction",0);zt(this,"options");zt(this,"targetScroll");zt(this,"animatedScroll");zt(this,"animate",new dw);zt(this,"emitter",new x_);zt(this,"dimensions");zt(this,"virtualScroll");zt(this,"onScrollEnd",s=>{s instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&s.stopPropagation()});zt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});zt(this,"onTransitionEnd",s=>{s.propertyName?.includes("overflow")&&s.target===this.rootElement&&this.checkOverflow()});zt(this,"onClick",s=>{let t=s.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),e=new URL(window.location.href);if(this.options.anchors){let i=t.find(n=>e.host===n.host&&e.pathname===n.pathname&&n.hash);if(i){let n=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,r=decodeURIComponent(i.hash);this.scrollTo(r,n);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>e.host===i.host&&e.pathname!==i.pathname)){this.reset();return}});zt(this,"onPointerDown",s=>{s.button===1&&this.reset()});zt(this,"onVirtualScroll",s=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(s)===!1)return;let{deltaX:t,deltaY:e,event:i}=s;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:e,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let n=i.type.includes("touch"),r=i.type.includes("wheel");if(n&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let o=t===0&&e===0;if(this.options.syncTouch&&n&&i.type==="touchstart"&&o&&!this.isStopped&&!this.isLocked){this.reset();return}let a=this.options.gestureOrientation==="vertical"&&e===0||this.options.gestureOrientation==="horizontal"&&t===0;if(o||a)return;let l=i.composedPath();l=l.slice(0,l.indexOf(this.rootElement));let c=this.options.prevent,h=Math.abs(t)>=Math.abs(e)?"horizontal":"vertical";if(l.find(p=>p instanceof HTMLElement&&(typeof c=="function"&&c?.(p)||p.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&p.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&p.hasAttribute?.("data-lenis-prevent-horizontal")||n&&p.hasAttribute?.("data-lenis-prevent-touch")||r&&p.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.hasNestedScroll(p,{deltaX:t,deltaY:e}))))return;if(this.isStopped||this.isLocked){i.cancelable&&i.preventDefault();return}if(!(this.options.syncTouch&&n||this.options.smoothWheel&&r)){this.isScrolling="native",this.animate.stop(),i.lenisStopPropagation=!0;return}let d=e;this.options.gestureOrientation==="both"?d=Math.abs(e)>Math.abs(t)?e:t:this.options.gestureOrientation==="horizontal"&&(d=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&e>0||this.animatedScroll===this.limit&&e<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let f=n&&this.options.syncTouch,u=n&&i.type==="touchend";u&&(d=Math.sign(d)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+d,{programmatic:!1,...f?{lerp:u?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});zt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let s=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-s,this.direction=Math.sign(this.animatedScroll-s),this.isStopped||(this.isScrolling="native"),this.emit(),this.velocity!==0&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}});zt(this,"raf",s=>{let t=s-(this.time||s);this.time=s,this.animate.advance(t*.001),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))});window.lenisVersion=m_,window.lenis||(window.lenis={}),window.lenis.version=m_,d==="horizontal"&&(window.lenis.horizontal=!0),n===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!s||s===document.documentElement)&&(s=window),typeof a=="number"&&typeof l!="function"?l=__:typeof l=="function"&&typeof a!="number"&&(a=1),this.options={wrapper:s,content:t,eventsTarget:e,smoothWheel:i,syncTouch:n,syncTouchLerp:r,touchInertiaExponent:o,duration:a,easing:l,lerp:c,infinite:h,gestureOrientation:f,orientation:d,touchMultiplier:u,wheelMultiplier:p,autoResize:_,prevent:m,virtualScroll:g,overscroll:x,autoRaf:M,anchors:y,autoToggle:w,allowNestedScroll:T,naiveDimensions:S,stopInertiaOnNavigate:P,respectReducedMotion:A},this.dimensions=new mw(s,t,{autoResize:_}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new _w(e,{touchMultiplier:u,wheelMultiplier:p}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(s,t){return this.emitter.on(s,t)}off(s,t){return this.emitter.off(s,t)}get overflow(){let s=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[s]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(s){this.isHorizontal?this.options.wrapper.scrollTo({left:s,behavior:"instant"}):this.options.wrapper.scrollTo({top:s,behavior:"instant"})}isTouchOnSelectionHandle(s){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let e=s.targetTouches[0]??s.changedTouches[0];if(!e)return!1;let i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;let n=i[0],r=i[i.length-1],o=40,a=Math.hypot(e.clientX-n.left,e.clientY-n.top)<=o,l=Math.hypot(e.clientX-r.right,e.clientY-r.bottom)<=o;return a||l}resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}scrollTo(s,{offset:t=0,immediate:e=!1,lock:i=!1,programmatic:n=!0,lerp:r=n?this.options.lerp:void 0,duration:o=n?this.options.duration:void 0,easing:a=n?this.options.easing:void 0,onStart:l,onComplete:c,force:h=!1,userData:d}={}){if(this.prefersReducedMotion&&(n?e=!0:(r=1,o=void 0,a=void 0)),(this.isStopped||this.isLocked)&&!h)return;let f=s,u=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let p=null;if(typeof f=="string"?(p=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),p||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(p=f),p){if(this.options.wrapper!==window){let y=this.rootElement.getBoundingClientRect();u-=this.isHorizontal?y.left:y.top}let _=p.getBoundingClientRect(),m=getComputedStyle(p),g=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),x=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(x.scrollPaddingLeft):Number.parseFloat(x.scrollPaddingTop);f=(this.isHorizontal?_.left:_.top)+this.animatedScroll-(Number.isNaN(g)?0:g)-(Number.isNaN(M)?0:M)}}if(typeof f=="number"){if(f+=u,this.options.infinite){if(n){this.targetScroll=this.animatedScroll=this.scroll;let p=f-this.animatedScroll;p>this.limit/2?f-=this.limit:p<-this.limit/2&&(f+=this.limit)}}else f=v_(0,f,this.limit);if(f===this.targetScroll){l?.(this),c?.(this);return}if(this.userData=d??{},e){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}n||(this.targetScroll=f),typeof o=="number"&&typeof a!="function"?a=__:typeof a=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:a,lerp:r,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",l?.(this)},onUpdate:(p,_)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=p-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=p,this.setScroll(this.scroll),n&&(this.targetScroll=p),_||this.emit(),_&&(this.reset(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(s,{deltaX:t,deltaY:e}){let i=Date.now();s._lenis||(s._lenis={});let n=s._lenis,r,o,a,l,c,h,d,f,u,p;if(i-(n.time??0)>2e3){n.time=Date.now();let T=window.getComputedStyle(s);if(n.computedStyle=T,r=["auto","overlay","scroll"].includes(T.overflowX),o=["auto","overlay","scroll"].includes(T.overflowY),c=["auto"].includes(T.overscrollBehaviorX),h=["auto"].includes(T.overscrollBehaviorY),n.hasOverflowX=r,n.hasOverflowY=o,!(r||o))return!1;d=s.scrollWidth,f=s.scrollHeight,u=s.clientWidth,p=s.clientHeight,a=d>u,l=f>p,n.isScrollableX=a,n.isScrollableY=l,n.scrollWidth=d,n.scrollHeight=f,n.clientWidth=u,n.clientHeight=p,n.hasOverscrollBehaviorX=c,n.hasOverscrollBehaviorY=h}else a=n.isScrollableX,l=n.isScrollableY,r=n.hasOverflowX,o=n.hasOverflowY,d=n.scrollWidth,f=n.scrollHeight,u=n.clientWidth,p=n.clientHeight,c=n.hasOverscrollBehaviorX,h=n.hasOverscrollBehaviorY;if(!(r&&a||o&&l))return!1;let _=Math.abs(t)>=Math.abs(e)?"horizontal":"vertical",m,g,x,M,y,w;if(_==="horizontal")m=Math.round(s.scrollLeft),g=d-u,x=t,M=r,y=a,w=c;else if(_==="vertical")m=Math.round(s.scrollTop),g=f-p,x=e,M=o,y=l,w=h;else return!1;return!w&&(m>=g||m<=0)?!0:(x>0?m<g:m>0)&&M&&y}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let s=this.options.wrapper;return this.isHorizontal?s.scrollX??s.scrollLeft:s.scrollY??s.scrollTop}get scroll(){return this.options.infinite?fw(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(s){this._isScrolling!==s&&(this._isScrolling=s,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(s){this._isStopped!==s&&(this._isStopped=s,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(s){this._isLocked!==s&&(this._isLocked=s,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let s="lenis";return this.options.autoToggle&&(s+=" lenis-autoToggle"),this.isStopped&&(s+=" lenis-stopped"),this.isLocked&&(s+=" lenis-locked"),this.isScrolling&&(s+=" lenis-scrolling"),this.isScrolling==="smooth"&&(s+=" lenis-smooth"),s}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(s=>{this.rootElement.classList.add(s)})}cleanUpClassName(){for(let s of Array.from(this.rootElement.classList))(s==="lenis"||s.startsWith("lenis-"))&&this.rootElement.classList.remove(s)}};var Al=new F;function Hn(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),l=Math.PI/4;Al.copy(t),Al[i]=0,Al.normalize();let c=.5*o/(o+a),h=1-Al.angleTo(s)/l;return Math.sign(Al[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Cu=class s extends Ai{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,_=new F,m=.5/o;for(let g=0,x=0;g<d.length;g+=3,x+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),d[g+0]=h.x*Math.sign(l.x)+c.x*r,d[g+1]=h.y*Math.sign(l.y)+c.y*r,d[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:_.set(1,0,0),u[x+0]=Hn(_,c,"z","y",r,i),u[x+1]=1-Hn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[x+0]=1-Hn(_,c,"z","y",r,i),u[x+1]=1-Hn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[x+0]=1-Hn(_,c,"x","z",r,t),u[x+1]=Hn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),u[x+0]=1-Hn(_,c,"x","z",r,t),u[x+1]=1-Hn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),u[x+0]=1-Hn(_,c,"x","y",r,t),u[x+1]=1-Hn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[x+0]=Hn(_,c,"x","y",r,t),u[x+1]=1-Hn(_,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var S_=new qt("#B4412A"),Cl=!1;function M_(s){Cl=!!s}var Ru=()=>Cl?`#define MS_LEGGERO
`:"",Rl=`
float msHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float msNoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(msHash(i + vec3(0,0,0)), msHash(i + vec3(1,0,0)), f.x),
                 mix(msHash(i + vec3(0,1,0)), msHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(msHash(i + vec3(0,0,1)), msHash(i + vec3(1,0,1)), f.x),
                 mix(msHash(i + vec3(0,1,1)), msHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float msFbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 3; i++) { s += a * msNoise(p); p *= 2.03; a *= 0.5; } return s; }
// Quanto un dettaglio di frequenza f (cicli al metro) \xE8 ancora distinguibile sullo schermo: 1 da vicino,
// 0 quando diventa pi\xF9 piccolo di un pixel. Serve a spegnere i dettagli fini in lontananza, che altrimenti
// "friggono" quando la camera si muove (non ci sono texture con mipmap a filtrarli).
float msVicino(vec3 p, float f){ return clamp(1.25 - length(fwidth(p)) * f * 0.7, 0.0, 1.0); }
// corsi di mattoni sul piano del muro (metri): x = 1 sul mattone, 0 nel giunto; y = tono del singolo mattone
vec2 msMattoni(vec2 p){
  vec2 q = p / vec2(0.26, 0.075);
  q.x += 0.5 * mod(floor(q.y), 2.0);
  vec2 f = fract(q); vec2 id = floor(q);
  float m = smoothstep(0.0, 0.05, f.x) * smoothstep(1.0, 0.95, f.x) * smoothstep(0.0, 0.14, f.y) * smoothstep(1.0, 0.86, f.y);
  return vec2(m, fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453));
}
// rilievo senza texture: piega la normale secondo la pendenza di un'altezza procedurale
vec3 msRilievo(vec3 N, vec3 vp, float h, float forza){
  #ifdef MS_LEGGERO
    return N;
  #endif
  vec3 dp1 = dFdx(vp), dp2 = dFdy(vp);
  float dh1 = dFdx(h) * forza, dh2 = dFdy(h) * forza;
  vec3 r1 = cross(dp2, N), r2 = cross(N, dp1);
  float det = dot(dp1, r1);
  vec3 g = sign(det) * (dh1 * r1 + dh2 * r2);
  return normalize(abs(det) * N - g);
}
`;function Qr(s={}){let t=new De({color:16777215,roughness:1,metalness:0}),e={uFronte:{value:0},uAsse:{value:(s.asse||new F(0,1,0)).clone().normalize()},uCorsa:{value:[s.da??0,s.a??1]},uVecchio:{value:new qt(s.vecchio??"#8d8a83")},uNuovo:{value:new qt(s.nuovo??"#eceeed")},uBordo:{value:S_.clone().multiplyScalar(3.2)},uMacchie:{value:s.macchie??.6},uRuvido:{value:[s.ruvidoVecchio??.95,s.ruvidoNuovo??.82]},uBicolore:{value:s.bicolore?1:0},uDissolvi:{value:s.dissolvi?1:0},uTrama:{value:s.trama??.04},uScrostato:{value:s.mattoni??0},uForza:{value:s.rilievo??.022}};return t.userData.u=e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMsPos; varying vec3 vMsN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 msW = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          msW = instanceMatrix * msW;
        #endif
        vMsPos = (modelMatrix * msW).xyz;
        vMsN = normalize(mat3(modelMatrix) * objectNormal);`),i.fragmentShader=Ru()+i.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vMsPos; varying vec3 vMsN;
        uniform float uScrostato; uniform float uForza; float msH;
        uniform float uFronte; uniform vec3 uAsse; uniform vec2 uCorsa;
        uniform vec3 uVecchio; uniform vec3 uNuovo; uniform vec3 uBordo;
        uniform float uMacchie; uniform vec2 uRuvido; uniform float uBicolore;
        uniform float uDissolvi; uniform float uTrama;
        float msT; float msD;
        ${Rl}`).replace("#include <color_fragment>",`#include <color_fragment>
        float msS = dot(vMsPos, uAsse);
        float msF = mix(uCorsa.x, uCorsa.y, uFronte);
        msD = msS - msF;
        float msN = msFbm(vMsPos * 1.7);
        // il fronte non \xE8 una riga perfetta: avanza con un bordo leggermente frastagliato
        float msDj = msD + (msN - 0.5) * 0.18;
        msT = 1.0 - smoothstep(-0.015, 0.015, msDj);
        if (uDissolvi > 0.5 && msT > 0.5) discard;
        // vecchio: colore spento, macchie d'umidit\xE0 e colature verso il basso
        float msMacchia = smoothstep(0.42, 0.78, msFbm(vMsPos * vec3(0.9, 0.35, 0.9) + 3.1));
        float msColata = smoothstep(0.55, 0.9, msNoise(vec3(vMsPos.x * 6.0, vMsPos.y * 0.6, vMsPos.z * 6.0)));
        vec3 msOld = uVecchio * (1.0 - uMacchie * (0.32 * msMacchia + 0.14 * msColata)) * (0.92 + 0.16 * msN);
        // crepe sottili e, sulle facciate, intonaco scrostato che lascia vedere i mattoni
        float msCrepa = 0.0;
        #ifndef MS_LEGGERO
          msCrepa = (1.0 - smoothstep(0.0, 0.006, abs(msFbm(vMsPos * vec3(0.7, 0.35, 0.7) + 11.0) - 0.5))) * uMacchie * smoothstep(0.45, 0.7, msNoise(vMsPos * 0.9 + 4.0)) * msVicino(vMsPos, 40.0);
          msOld *= 1.0 - 0.3 * msCrepa;
        #endif
        float msHold = msN * 0.7 + msMacchia * 0.25 - msCrepa * 0.8;
        if (uScrostato > 0.0) {
          float sc = smoothstep(0.6 - 0.08 * uScrostato, 0.64 - 0.08 * uScrostato, msFbm(vMsPos * 0.6 + 7.0) + 0.12 * msNoise(vMsPos * 5.0)) * step(0.01, uScrostato);
          vec2 mb = msMattoni(abs(vMsN.x) > 0.5 ? vMsPos.zy : vMsPos.xy);
          mb = mix(vec2(0.82, 0.5), mb, msVicino(vMsPos, 13.0));
          vec3 mat = mix(vec3(0.4, 0.37, 0.33), mix(vec3(0.34, 0.16, 0.11), vec3(0.46, 0.24, 0.16), mb.y), mb.x);
          msOld = mix(msOld, mat * (0.85 + 0.3 * msN), sc);
          msHold = mix(msHold, mb.x * 0.9 - 1.2, sc);
        }
        // nuovo: tinta pulita con una grana appena percettibile
        vec3 msNew = uNuovo;
        if (uBicolore > 0.5) {
          float y = vMsPos.y;
          float zoccolo = 1.0 - step(2.6, y);
          // fasce marcapiano all'altezza dei solai (ogni 3 m)
          float fascia = step(fract((y + 0.12) / 3.0) * 3.0, 0.32) * step(2.0, y);
          msNew = mix(vec3(0.82, 0.82, 0.79), vec3(0.36, 0.385, 0.39), max(zoccolo, fascia));
        }
        float msGrana = mix(0.5, msNoise(vMsPos * 38.0), msVicino(vMsPos, 38.0));
        msNew *= 1.0 - uTrama + uTrama * 2.0 * msGrana;
        // una leggera ombra dove le superfici si incontrano (pavimento e soffitto)
        msH = mix(msHold, msGrana * 0.12, msT);
        diffuseColor.rgb = mix(msOld, msNew, msT);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(uRuvido.x, uRuvido.y, msT);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = msRilievo(normal, -vViewPosition, msH, uForza);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float msAttivo = step(0.0005, uFronte) * step(uFronte, 0.9995);
        float msLinea = exp(-abs(msDj) * 26.0) * msAttivo;
        totalEmissiveRadiance += uBordo * msLinea * (uDissolvi > 0.5 ? 1.6 : 1.0);`)},t.customProgramCacheKey=()=>"rinnovo"+Cl,t}function ta(s={}){let t=new De({color:s.colore??16777215,roughness:s.ruvido??.6,metalness:0}),e={uPosa:{value:0},uCaduta:{value:s.caduta??.7},uDurata:{value:s.durata??.18},uTogli:{value:s.togli?1:0},uVaria:{value:s.varia??.12},uVena:{value:s.venatura??0},uBordo:{value:S_.clone().multiplyScalar(2.2)}};return t.userData.u=e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute float aRitardo; attribute float aTono;
        uniform float uPosa; uniform float uCaduta; uniform float uDurata; uniform float uTogli;
        varying float vMsQ; varying float vMsTono; varying vec3 vMsW;`).replace("#include <project_vertex>",`#include <project_vertex>
        vMsW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float q = clamp((uPosa - aRitardo * (1.0 - uDurata)) / uDurata, 0.0, 1.0);
        if (uTogli > 0.5) q = 1.0 - q;
        // discesa morbida con un piccolo assestamento finale ("si posa come un mattone")
        float e = 1.0 - pow(1.0 - q, 3.0);
        float rimbalzo = sin(q * 3.14159) * 0.06 * (1.0 - q);
        transformed *= max(e, 0.0001);
        transformed.y += (1.0 - e) * uCaduta + rimbalzo;
        vMsQ = q; vMsTono = aTono;`),i.fragmentShader=Ru()+i.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uVaria; uniform vec3 uBordo; uniform float uTogli; uniform float uVena;
        varying float vMsQ; varying float vMsTono; varying vec3 vMsW; float msH;
        ${Rl}`).replace("#include <color_fragment>",`#include <color_fragment>
        if (vMsQ < 0.002) discard;
        diffuseColor.rgb *= 1.0 + (vMsTono - 0.5) * uVaria * 2.0;
        if (uVena > 0.5) {
          // venatura lungo il listello, diversa per ogni pezzo
          float v = mix(0.5, msNoise(vec3(vMsW.x * 1.4 + vMsTono * 37.0, vMsW.y * 3.0, vMsW.z * 55.0 + vMsTono * 19.0)), msVicino(vMsW, 50.0));
          float nodi = msNoise(vec3(vMsW.x * 6.0, vMsTono * 9.0, vMsW.z * 9.0));
          diffuseColor.rgb *= 0.8 + 0.34 * v - 0.12 * smoothstep(0.7, 0.9, nodi);
          msH = v * 0.5;
        } else {
          float u = msFbm(vMsW * 3.5 + vMsTono * 5.0);
          diffuseColor.rgb *= 0.88 + 0.24 * u;
          msH = u * 0.6;
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = msRilievo(normal, -vViewPosition, msH, 0.012);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += uBordo * smoothstep(0.0, 0.4, vMsQ) * (1.0 - smoothstep(0.55, 1.0, vMsQ)) * (1.0 - uTogli) * 0.9;`)},t.customProgramCacheKey=()=>"posa"+Cl,t}function Pu(s){let t=new De({color:1118481,roughness:.5,emissive:new qt(s)}),e={uTraccia:{value:0},uLuce:{value:1}};return t.userData.u=e,t.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying float vMsL;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMsL = uv.x;`),i.fragmentShader=Ru()+i.fragmentShader.replace("#include <common>",`#include <common>
varying float vMsL; uniform float uTraccia; uniform float uLuce;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        if (vMsL > uTraccia) discard;
        float testa = exp(-(uTraccia - vMsL) * 40.0);
        totalEmissiveRadiance *= (1.3 + testa * 5.0) * uLuce;`)},t.customProgramCacheKey=()=>"traccia",t}var vw={taglioMuro:`vec2 mb = mix(vec2(0.82, 0.5), msMattoni(vMsPos.xy + vec2(0.07, 0.02)), msVicino(vMsPos, 13.0));
    c = mix(vec3(0.42, 0.4, 0.36), mix(vec3(0.38, 0.17, 0.11), vec3(0.5, 0.25, 0.16), mb.y), mb.x) * (0.8 + 0.36 * n);
    h = mb.x; r = 0.92;`,taglioSolaio:`float gh = smoothstep(0.7, 0.78, msNoise(vMsPos * 42.0)) * msVicino(vMsPos, 42.0);
    c = vec3(0.3, 0.3, 0.285) * (0.75 + 0.45 * msFbm(vMsPos * 5.0)) + gh * 0.06;
    h = n + gh; r = 0.95;`,asfalto:`float toppe = msFbm(vMsPos * vec3(0.35, 1.0, 0.35));
    c = vec3(0.105, 0.108, 0.112) * (0.7 + 0.6 * toppe) + smoothstep(0.76, 0.84, msNoise(vMsPos * 55.0)) * 0.035 * msVicino(vMsPos, 55.0);
    h = msNoise(vMsPos * 48.0) * msVicino(vMsPos, 48.0); r = 0.62 + 0.3 * toppe;`,marciapiede:`vec2 g = fract(vMsPos.xz / 0.4); vec2 id = floor(vMsPos.xz / 0.4);
    float giunto = smoothstep(0.0, 0.04, g.x) * smoothstep(1.0, 0.96, g.x) * smoothstep(0.0, 0.04, g.y) * smoothstep(1.0, 0.96, g.y);
    float tono = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
    c = vec3(0.34, 0.33, 0.31) * (0.85 + 0.2 * tono) * (0.55 + 0.45 * mix(0.9, giunto, msVicino(vMsPos, 5.0))) * (0.85 + 0.3 * msFbm(vMsPos * 2.0));
    h = giunto + n * 0.4; r = 0.9;`,prato:`float f1 = msFbm(vMsPos * 0.7);
    c = mix(vec3(0.05, 0.09, 0.03), vec3(0.13, 0.18, 0.06), f1) * (0.7 + 0.6 * mix(0.5, msNoise(vMsPos * 28.0), msVicino(vMsPos, 28.0)));
    h = msNoise(vMsPos * 30.0) * 2.0 * msVicino(vMsPos, 30.0); r = 1.0;`,terra:`float f1 = msFbm(vMsPos * 0.06);
    c = mix(vec3(0.09, 0.11, 0.06), vec3(0.17, 0.16, 0.11), f1) * (0.8 + 0.4 * msNoise(vMsPos * 3.0));
    h = n; r = 1.0;`,chioma:`float f1 = msFbm(vMsPos * 1.3);
    float foglie = msFbm(vMsPos * 6.0);
    c = mix(vec3(0.018, 0.045, 0.014), vec3(0.085, 0.14, 0.04), f1 * 0.55 + foglie * 0.6);
    h = foglie * 4.0; r = 0.8;`,legno:`float v = msNoise(vec3(vMsPos.x * 30.0, vMsPos.y * 30.0, vMsPos.z * 0.9));
    float asse = smoothstep(0.0, 0.06, fract(vMsPos.z / 0.22));
    c = vec3(0.36, 0.25, 0.16) * (0.7 + 0.5 * v) * (0.5 + 0.5 * asse);
    h = v + asse; r = 0.8;`,tronco:`float v = msNoise(vec3(vMsPos.x * 22.0, vMsPos.y * 2.5, vMsPos.z * 22.0));
    c = vec3(0.2, 0.15, 0.11) * (0.6 + 0.8 * v); h = v * 3.0; r = 1.0;`,vicini:`if (vMsN.y > 0.5) { c = vec3(0.42, 0.2, 0.13) * (0.75 + 0.5 * msFbm(vMsPos * 2.0)); h = fract(vMsPos.x / 0.3); r = 0.85; }
    else {
      vec2 pw = abs(vMsN.x) > 0.5 ? vMsPos.zy : vMsPos.xy;
      vec2 cella = fract(pw / vec2(2.6, 3.0));
      float fin = step(0.3, cella.x) * step(cella.x, 0.7) * step(0.34, cella.y) * step(cella.y, 0.8) * step(0.4, pw.y);
      float tapp = step(0.62, fract(sin(dot(floor(pw / vec2(2.6, 3.0)), vec2(41.3, 17.7))) * 4375.5));
      vec3 muro = uTinta * 0.62 * (0.82 + 0.3 * msFbm(vMsPos * 0.8)) * (1.0 - 0.25 * smoothstep(0.55, 0.9, msNoise(vec3(vMsPos.x * 5.0, vMsPos.y * 0.5, vMsPos.z * 5.0))));
      c = mix(muro, mix(vec3(0.03, 0.045, 0.06), vec3(0.3, 0.3, 0.27), tapp), fin);
      h = n * 0.5 - fin * 2.0; r = mix(0.95, mix(0.12, 0.8, tapp), fin);
    }`};function Wn(s,t={}){let e=new De({color:16777215,roughness:1,metalness:0}),i={uTinta:{value:new qt(t.tinta??"#b8b0a2")},uForza:{value:t.rilievo??.02}};return e.userData.u=i,e.onBeforeCompile=n=>{Object.assign(n.uniforms,i),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMsPos; varying vec3 vMsN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 msW = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          msW = instanceMatrix * msW;
        #endif
        vMsPos = (modelMatrix * msW).xyz;
        vMsN = normalize(mat3(modelMatrix) * objectNormal);`),n.fragmentShader=Ru()+n.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vMsPos; varying vec3 vMsN; uniform vec3 uTinta; uniform float uForza;
        float msH; float msR;
        ${Rl}`).replace("#include <color_fragment>",`#include <color_fragment>
        { vec3 c; float h; float r; float n = msNoise(vMsPos * 9.0);
          ${vw[s]}
          diffuseColor.rgb = c; msH = h; msR = r; }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = msR;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal = msRilievo(normal, -vViewPosition, msH, uForza);`)},e.customProgramCacheKey=()=>"proc-"+s+Cl,e}var le=[.3,3.3,6.3,9.3],Iu=2.7,Ye=-6,ii=6,Ue=-3.5,gi=3.5,ni=.3,ts=-1,Pl=12,Ge={taglio:"#2a3238",solaio:"#b9bdbb",vecchioMuro:"#8a8479",nuovoMuro:["#d9dbd8","#d5d8d4","#dcdad2"],bagnoNuovo:"#e4e8e6",vecchioEst:"#7f7b72",pavVecchio:"#6f6a62",gres:"#aeb0ab",rovere:"#a8875f",piastrBagno:"#bcc2c0",coppoVecchio:"#6f5e52",coppoNuovo:"#a8553a",telaioVecchio:"#4b3a2c",telaioNuovo:"#30373c",vetro:"#9fb7c4",elettrico:"#F2B71D",idraulico:"#2E7CE0"};function an(s,t,e,i,n,r,o,a=!0){let l=new de(new Ai(s,t,e),i);return l.position.set(n,r,o),l.castShadow=a,l.receiveShadow=!0,l}function Te(s,t,e,i,n,r,o,a=!0){return an(t-s,i-e,r-n,o,(s+t)/2,(e+i)/2,(n+r)/2,a)}function Il(s,t,e,i,n,r,o,a,l,c){let h=[],d=(p,_,m,g)=>{_-p<.001||g-m<.001||h.push(t==="x"?Te(p,_,m,g,o,a,c):Te(o,a,m,g,p,_,c))},f=[...l].sort((p,_)=>p.c-_.c),u=e;for(let p of f){let _=p.c-p.w/2,m=p.c+p.w/2;d(u,_,n,r),d(_,m,n,p.y0),d(_,m,p.y1,r),u=m}return d(u,i,n,r),h.forEach(p=>s.add(p)),h}function Ji(s){let t=Math.sin(s*12.9898+78.233)*43758.5453;return t-Math.floor(t)}function b_(s,t,e){let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),o=s-i,a=t-n,l=e-r,c=(p,_,m)=>Ji(p*127.1+_*311.7+m*74.7),h=o*o*(3-2*o),d=a*a*(3-2*a),f=l*l*(3-2*l),u=(p,_,m)=>p+(_-p)*m;return u(u(u(c(i,n,r),c(i+1,n,r),h),u(c(i,n+1,r),c(i+1,n+1,r),h),d),u(u(c(i,n,r+1),c(i+1,n,r+1),h),u(c(i,n+1,r+1),c(i+1,n+1,r+1),h),d),f)}function w_(s,t,e){let i=new Aa(s,e),n=i.attributes.position;for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),l=n.getZ(r),h=.72+(b_(o*1.3+t,a*1.3,l*1.3)*.55+b_(o*3.7,a*3.7+t,l*3.7)*.28)*.62;n.setXYZ(r,o*h,a*h*.92,l*h)}return i.computeVertexNormals(),i}function Ll(s,t,e){let i=new ya(s,t,e.length),n=new ti,r=new Float32Array(e.length),o=new Float32Array(e.length);return e.forEach((a,l)=>{n.position.copy(a.pos),n.quaternion.copy(a.q||new je),n.scale.set(1,1,1),n.updateMatrix(),i.setMatrixAt(l,n.matrix),r[l]=a.ritardo,o[l]=a.tono??Ji(l*3.1)}),s.setAttribute("aRitardo",new Ks(r,1)),s.setAttribute("aTono",new Ks(o,1)),i.receiveShadow=!0,i.frustumCulled=!1,i}async function T_(s,{leggera:t=!1,pausa:e=async()=>{}}={}){let i={},n=new xi;s.add(n);let r=new de(new Tr(160,32,16),new Ci({side:Ri,depthWrite:!1,uniforms:{uSera:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uSera; varying vec3 vP;
        ${Rl}
        void main(){
          float h = clamp(vP.y * 2.6 + 0.02, 0.0, 1.0);
          vec3 basso = mix(vec3(0.72, 0.82, 0.92), vec3(1.0, 0.72, 0.46), uSera);
          vec3 alto = mix(vec3(0.2, 0.42, 0.78), vec3(0.24, 0.3, 0.56), uSera);
          vec3 c = mix(basso, alto, pow(h, 0.7));
          // nuvole alte e sottili
          vec2 q = vP.xz / (max(vP.y, 0.0) + 0.22);
          float nu = smoothstep(0.48, 0.78, msFbm(vec3(q * 0.9, 1.7)) * 0.75 + msNoise(vec3(q * 3.1, 4.0)) * 0.25) * smoothstep(0.0, 0.12, vP.y);
          c = mix(c, mix(vec3(1.0), vec3(1.0, 0.78, 0.6), uSera), nu * 0.7);
          vec3 sole = normalize(mix(vec3(0.62, 0.42, 0.5), vec3(0.75, 0.2, 0.42), uSera));
          c += pow(max(dot(vP, sole), 0.0), 24.0) * mix(vec3(0.5, 0.42, 0.3), vec3(0.9, 0.45, 0.15), uSera);
          gl_FragColor = vec4(c, 1.0);
        }`}));s.add(r),i.cielo=r,s.fog=new ga(new qt("#c9d6e0"),70,300),i.fog=s.fog;let o=new Ra("#e3e8ee","#8d8576",.5);s.add(o),i.emi=o;let a=new Da("#ffe9c9",4.2);a.position.set(21,15,17),a.target.position.set(0,5,0),a.castShadow=!0,a.shadow.mapSize.set(t?1024:4096,t?1024:4096);let l=a.shadow.camera;l.left=-22,l.right=22,l.top=20,l.bottom=-12,l.near=2,l.far=80,a.shadow.bias=-4e-4,a.shadow.normalBias=.03,a.shadow.radius=4,s.add(a,a.target),i.sole=a,await e();let c=new de(new Es(420,420),Wn("terra"));c.rotation.x=-Math.PI/2,c.receiveShadow=!0,s.add(c);let h=Wn("marciapiede",{rilievo:.012}),d=Wn("asfalto",{rilievo:.01}),f=Wn("prato",{rilievo:.03}),u=new De({color:"#8f8b83",roughness:.85}),p=Te(-70,70,0,.14,3.5,7.2,h,!1),_=Te(-70,70,0,.16,7.2,7.45,u,!1),m=Te(-120,120,0,.02,7.45,16.5,d,!1),g=Te(-120,120,0,.14,16.5,19.5,h,!1);s.add(p,_,m,g);let x=new De({color:"#b9b7b0",roughness:.7,transparent:!0,opacity:.82});for(let B=-116;B<118;B+=6)s.add(Te(B,B+3,.021,.026,11.9,12.05,x,!1));s.add(Te(-120,120,.021,.026,7.75,7.87,x,!1));let M=new de(new Kn(.34,.34,.012,20),new De({color:"#2b2d2e",roughness:.5,metalness:.7}));M.position.set(-3.2,.026,10.2),s.add(M),s.add(Te(-16,16,0,.05,-14,3.5,f,!1)),s.add(Te(-16,-6.9,0,.55,3.25,3.5,u)),s.add(Te(6.9,16,0,.55,3.25,3.5,u));let y=Wn("chioma",{rilievo:.09}),w=Wn("tronco",{rilievo:.05}),T=(B,R,U)=>{for(let V=B;V<R;V+=1.25){let I=new de(w_(.85,V*3.1,t?2:3),y);I.position.set(V+.4,.95,U),I.scale.set(1,.85+Ji(V)*.25,.62),I.castShadow=I.receiveShadow=!0,s.add(I)}};T(-15.6,-7.2,2.7),T(8.6,15.6,2.7);let v=(B,R,U,V)=>{let I=new xi,H=new de(new Kn(.11*U,.2*U,3.4*U,9),w);H.position.y=1.7*U,H.castShadow=!0,I.add(H),[[0,4.6,0,1.75],[1,4,.4,1.15],[-.95,4.1,-.3,1.2],[.3,5.5,-.5,1.1],[-.2,3.7,.9,1],[.5,4.3,-1,.95]].slice(0,t?4:6).forEach(([ut,ot,ht,W],tt)=>{let X=new de(w_(W*U,V+tt*7.3,t?2:4),y);X.position.set(ut*U,ot*U,ht*U),X.rotation.y=Ji(V+tt)*6,X.castShadow=X.receiveShadow=!0,I.add(X)}),I.position.set(B,0,R),I.rotation.y=Ji(V)*6,s.add(I)};v(-11.2,5.5,1.05,3),await e(),v(12.6,5.6,.92,11),await e(),v(-12.5,-7.5,1.25,23),await e(),v(13.5,-8.5,1.15,31),await e(),t||(v(-24,5.8,1.1,41),await e(),v(26,5.4,1,53),await e(),v(-3,-11.5,1.3,61),await e());let S=(B,R,U,V,I,H)=>{let $=Te(B,R,0,I,U,V,Wn("vicini",{tinta:H}));s.add($);let ut=Te(B-.4,R+.4,I,I+.35,U-.4,V+.4,Wn("vicini",{tinta:H}),!0);s.add(ut)};S(-44,-27,-9,3,12.4,"#b9a78f"),S(30,45,-10,3,9.4,"#a8a59c"),S(-22,-4,-34,-22,15.4,"#b3ab9d"),S(2,24,-36,-23,12.4,"#c0b196"),S(-62,-48,-30,-14,18.4,"#9f9a90"),S(50,70,-32,-16,15.4,"#b5a58e");let P=new xi,A=new de(new Kn(.05,.07,4.6,8),new De({color:"#2f363b",roughness:.6}));A.position.y=2.3;let O=an(.7,.12,.25,A.material,.3,4.6,0),N=new De({color:"#ffffff",emissive:new qt("#ffcf8a"),emissiveIntensity:0}),J=an(.5,.04,.18,N,.35,4.52,0,!1);P.add(A,O,J),P.position.set(9.6,.14,6.6),P.rotation.y=Math.PI,s.add(P),i.lampada=N,await e();let D=Wn("taglioMuro",{rilievo:.03}),Y=Wn("taglioSolaio",{rilievo:.03}),q=new De({color:Ge.solaio,roughness:.95});i.pittura=[0,1,2].map(B=>Qr({vecchio:Ge.vecchioMuro,nuovo:Ge.nuovoMuro[B],asse:new F(1,.05,0),da:Ye-.6,a:ii+.6,macchie:.8,trama:.03,mattoni:.3}));let G=Qr({vecchio:Ge.vecchioEst,nuovo:Ge.vecchioEst,macchie:.9,mattoni:1,rilievo:.03});i.cappottoMat=Qr({vecchio:Ge.vecchioEst,nuovo:"#ffffff",asse:new F(0,1,0),da:-.4,a:10.2,macchie:.9,bicolore:!0,trama:.05,mattoni:1,rilievo:.03}),await e();let at=[q,q,q,q,Y,q];le.forEach((B,R)=>{let U=new de(new Ai(ii-Ye,.3,gi-Ue),at);U.position.set(0,B-.15,0),U.castShadow=U.receiveShadow=!0,n.add(U)}),n.add(Te(Ye-.1,ii+.1,0,.12,Ue-.1,gi,Y)),await e(),i.finestre=[];let Q=B=>[{c:-3.6,w:1.4,y0:B+.9,y1:B+2.25},{c:2.6,w:1.6,y0:B+.9,y1:B+2.25}],L=B=>[{c:-1.6,w:1.3,y0:B+.9,y1:B+2.25},{c:1.7,w:1.3,y0:B+.9,y1:B+2.25}];for(let B=0;B<3;B++){let R=le[B],U=le[B]+Iu,V=i.pittura[B];Il(n,"x",Ye,ii,R,U,Ue,Ue+ni,Q(R),V).forEach(ht=>ht.material=[V,V,V,V,V,G]),Q(R).forEach(ht=>i.finestre.push({x:ht.c,z:Ue+ni/2,y0:ht.y0,y1:ht.y1,w:ht.w,rotY:0,fuori:new F(0,0,-1),piano:B})),Il(n,"z",Ue,gi,R,U,ii-ni,ii,L(R),V).forEach(ht=>ht.material=[G,V,V,V,D,V]),L(R).forEach(ht=>i.finestre.push({x:ii-ni/2,z:ht.c,y0:ht.y0,y1:ht.y1,w:ht.w,rotY:-Math.PI/2,fuori:new F(1,0,0),piano:B}));let $=Te(Ye,Ye+ni,R,U,Ue,gi,[V,G,V,V,D,V]);n.add($);let ut={c:1.6,w:.9,y0:R,y1:R+2.1};Il(n,"z",Ue+ni,gi,R,U,ts-.06,ts+.06,[ut],V).forEach(ht=>ht.material=[V,V,V,V,D,V]),B===2&&(i.tappoPorta=Qr({vecchio:Ge.vecchioMuro,nuovo:Ge.vecchioMuro,asse:new F(0,-1,0),da:-(R+2.2),a:-(R-.1),dissolvi:!0,macchie:.75}),n.add(Te(ts-.06,ts+.06,R,R+2.1,ut.c-ut.w/2,ut.c+ut.w/2,i.tappoPorta)))}n.add(Te(Ye,Ye+ni,le[3],le[3]+.6,Ue,gi,[G,G,q,q,D,q])),n.add(Te(ii-ni,ii,le[3],le[3]+.6,Ue,gi,[G,G,q,q,D,q]));{let B=new Ei,R=le[3]+.6,U=new Float32Array([Ye,R,Ue+.15,ii,R,Ue+.15,0,Pl-.15,Ue+.15]);B.setAttribute("position",new zi(U,3)),B.computeVertexNormals();let V=new de(B,G);V.receiveShadow=!0,n.add(V)}await e(),i.tramezzoMat=Qr({vecchio:Ge.vecchioMuro,nuovo:Ge.vecchioMuro,asse:new F(0,-1,0),da:-(le[1]+Iu+.2),a:-(le[1]-.2),dissolvi:!0,macchie:.85}),n.add(Te(2.4,2.52,le[1],le[1]+Iu,Ue+ni,gi,[i.tramezzoMat,i.tramezzoMat,i.tramezzoMat,i.tramezzoMat,D,i.tramezzoMat])),await e(),i.filiVecchi=new xi;let ct=new De({color:"#1b1b1b",roughness:.6});[[[-5.6,2.7,-3.12],[-4.4,2.35,-3.12],[-3,2.62,-3.12],[-1.6,2.3,-3.12],[-1.2,1.4,-3.12]],[[.2,5.6,-3.12],[1.4,5.25,-3.12],[3,5.55,-3.12],[4.6,5.2,-3.12],[5.5,5.5,-3.12]],[[-5.6,8.6,-3.12],[-4,8.15,-3.12],[-2.4,8.55,-3.12]]].forEach(B=>{let R=new Fn(B.map(U=>new F(...U)));i.filiVecchi.add(new de(new js(R,40,.022,5),ct))}),n.add(i.filiVecchi),await e(),i.cavi=[],i.tubi=[];let St=Ue+ni+.04;for(let B=0;B<3;B++){let R=le[B],U=[[-5.5,R+2.45,St],[-3.6,R+2.45,St],[-1.5,R+2.45,St],[.6,R+2.45,St],[2.6,R+2.45,St],[5.4,R+2.45,St]],V=Pu(Ge.elettrico);i.cavi.push(V),n.add(new de(new js(new Fn(U.map(I=>new F(...I)),!1,"catmullrom",.01),64,.035,6),V)),[-4.6,-.3,1.2,4.4].forEach((I,H)=>{let $=H%2?R+1.1:R+.35,ut=new Fn([new F(I,R+2.45,St),new F(I,(R+2.45+$)/2,St),new F(I,$,St)]),ot=Pu(Ge.elettrico);i.cavi.push(ot),n.add(new de(new js(ut,12,.03,6),ot)),n.add(an(.14,.14,.03,new De({color:"#f4f4f2",roughness:.5}),I,$,St+.02,!1))})}let it=(B,R=.05)=>{let U=Pu(Ge.idraulico);i.tubi.push(U),n.add(new de(new js(new Fn(B.map(V=>new F(...V)),!1,"catmullrom",.02),48,R,8),U))};it([[-1.6,.35,St+.04],[-1.6,3.4,St+.04],[-1.6,6.4,St+.04]],.07),it([[-1.6,.6,St+.04],[-3,.6,St+.04],[-4.6,.6,St+.04],[-4.6,.95,St+.04]]),it([[-1.6,3.6,St+.04],[-2.8,3.6,St+.04],[-4.2,3.6,St+.04],[-4.2,4.2,St+.04]]),it([[-1.6,3.5,St+.04],[-1.6,3.5,-1.2],[-3.6,3.45,-.5]]),i.quadri=[];for(let B=0;B<3;B++){let R=new De({color:"#e8e6e1",roughness:.4,emissive:new qt(Ge.elettrico),emissiveIntensity:0});i.quadri.push(R),n.add(an(.42,.52,.08,R,-.3,le[B]+1.55,St+.03,!1))}await e();let mt=new De({color:Ge.pavVecchio,roughness:1}),Mt=[[0,Ye+ni,ts-.06,"gres"],[0,ts+.06,ii-ni,"parquet"],[1,Ye+ni,ts-.06,"bagno"],[1,ts+.06,ii-ni,"parquet"],[2,Ye+ni,ts-.06,"parquet"],[2,ts+.06,ii-ni,"parquet"]],gt=Ue+ni,xt=gi-.02,Ct={gres:[],parquet:[],bagno:[],pareteBagno:[]},Ht=t?1.5:1;Mt.forEach(([B,R,U,V],I)=>{let H=le[B];n.add(Te(R,U,H,H+.012,gt,gi,mt,!1));let $=I/Mt.length,ut=H+.035;if(V==="parquet"){let ot=.19*Ht,ht=1.2*Ht,W=0;for(let tt=gt+ot/2;tt<xt;tt+=ot,W++){let X=Ji(W+I*31)*ht%ht;for(let j=R-X;j<U;j+=ht){let ft=Math.max(j,R),nt=Math.min(j+ht,U);nt-ft<.08||Ct.parquet.push({pos:new F((ft+nt)/2,ut,tt),sx:nt-ft-.012,ritardo:$*.82+(tt-gt)/(xt-gt)*.16+Ji(W*7+j)*.015})}}}else{let ot=(V==="bagno"?.3:.6)*Ht,ht=0;for(let W=gt+ot/2;W<xt;W+=ot,ht++)for(let tt=R+ot/2;tt<U;tt+=ot)Ct[V==="bagno"?"bagno":"gres"].push({pos:new F(tt,ut,W),ritardo:$*.82+(W-gt)/(xt-gt)*.16+(tt-R)*.004})}});{let B=le[1],R=.3*Ht;for(let U=B+R/2;U<B+2.2;U+=R)for(let V=Ye+ni+R/2;V<ts-.06;V+=R)V>-4.35&&V<-2.85&&U>B+.9||Ct.pareteBagno.push({pos:new F(V,U,Ue+ni+.02),q:new je().setFromAxisAngle(new F(1,0,0),Math.PI/2),ritardo:.36+(U-B)/2.2*.14+V*.002});for(let U=B+R/2;U<B+2.2;U+=R)for(let V=Ue+ni+R/2;V<gi;V+=R)Ct.pareteBagno.push({pos:new F(Ye+ni+.02,U,V),q:new je().setFromAxisAngle(new F(0,0,-1),Math.PI/2),ritardo:.36+(U-B)/2.2*.14+(V+3)*.002})}i.posa=[];let wt=(B,R,U,V,I=!1)=>{if(!V.length)return;let H=ta({colore:R,ruvido:U,caduta:.6,durata:.12,varia:R===Ge.rovere?.2:.06,venatura:R===Ge.rovere?1:0});i.posa.push(H);let $=Ll(B,H,V);if(I){let ut=new ti;V.forEach((ot,ht)=>{ut.position.copy(ot.pos),ut.quaternion.copy(ot.q||new je),ut.scale.set(ot.sx/(1.2*Ht),1,1),ut.updateMatrix(),$.setMatrixAt(ht,ut.matrix)})}n.add($)};wt(new Ai(1.2*Ht,.04,.19*Ht-.012),Ge.rovere,.55,Ct.parquet,!0),wt(new Ai(.6*Ht-.012,.04,.6*Ht-.012),Ge.gres,.42,Ct.gres),wt(new Ai(.3*Ht-.01,.035,.3*Ht-.01),Ge.piastrBagno,.25,Ct.bagno),wt(new Ai(.3*Ht-.01,.025,.3*Ht-.01),"#cfd4d2",.2,Ct.pareteBagno),await e();let Wt=new De({color:Ge.telaioVecchio,roughness:.85}),It=new De({color:"#59625f",roughness:.35,metalness:.5,transparent:!0,opacity:.62}),Rt=new De({color:Ge.telaioNuovo,roughness:.35,metalness:.3});i.vetroNuovo=new De({color:"#6f8894",roughness:.04,metalness:.85,envMapIntensity:1.6,transparent:!0,opacity:.5,emissive:new qt("#ffc98a"),emissiveIntensity:0}),i.serramenti=[];let jt=new De({color:"#d9d6cf",roughness:.7});i.finestre.forEach((B,R)=>{let U=B.w,V=B.y1-B.y0,I=(ot,ht,W)=>{let tt=new xi,X=.07;tt.add(an(U,X,.12,ot,0,V/2-X/2,0,!1),an(U,X,.12,ot,0,-V/2+X/2,0,!1)),tt.add(an(X,V,.12,ot,-U/2+X/2,0,0,!1),an(X,V,.12,ot,U/2-X/2,0,0,!1));let j=[];return[-1,1].forEach(ft=>{let nt=new xi,pt=U/2-X,Vt=new xi;Vt.add(an(pt,.06,.06,ot,ft*-pt/2,V/2-X-.03,0,!1),an(pt,.06,.06,ot,ft*-pt/2,-V/2+X+.03,0,!1)),Vt.add(an(.06,V-2*X,.06,ot,ft*-.03,0,0,!1),an(.06,V-2*X,.06,ot,ft*-(pt-.03),0,0,!1));let Gt=an(pt-.08,V-2*X-.08,.012,ht,ft*-pt/2,0,0,!1);Gt.castShadow=!1,nt.add(Vt,Gt),nt.position.set(ft*(U/2-X),0,0),tt.add(nt),j.push({anta:nt,lato:ft}),W||(nt.rotation.y=ft*(.08+Ji(R+ft)*.25))}),tt.position.set(B.x,(B.y0+B.y1)/2,B.z),tt.rotation.y=B.rotY,tt.userData.servizio="serramenti",n.add(tt),{g:tt,ante:j}},H=I(Wt,It,!1),$=I(Rt,i.vetroNuovo,!0),ut=an(U+.16,.05,.36,jt,0,-V/2-.025,.12,!1);$.g.add(ut),i.serramenti.push({f:B,vecchio:H,nuovo:$,base:$.g.position.clone(),ritardo:(B.piano*2+R%2)/6})}),await e();let Kt=le[3]+.6,st=Math.atan2(Pl-Kt,6.6),Zt=Math.hypot(6.6,Pl-Kt)+.08,Ae=Wn("legno",{rilievo:.02});i.falde=[],[-1,1].forEach(B=>{let R=new xi,U=new de(new Ai(Zt,.22,gi-Ue+.9),[Ae,Ae,Ae,Ae,Y,Ae]);U.castShadow=U.receiveShadow=!0,U.position.set(0,-.11,0),R.add(U),R.position.set(B*3.3,(Kt+Pl)/2,-.1),R.rotation.z=-B*st,R.userData.servizio="rifacimento-tetti",n.add(R),i.falde.push(R)}),n.add(Te(2.3,3,10.6,12.6,-1.8,-1.1,new De({color:"#8f8a82",roughness:1})));let me=B=>{let R=new Kn(B,B,.46*Ht,8,1,!0,0,Math.PI);return R.rotateZ(Math.PI/2),R.rotateY(0),R},te=[],ge=[],Se=.4*Ht,k=.28*Ht,ie=Math.floor(Zt/Se),re=Math.floor((gi-Ue+.8)/k);i.falde.forEach((B,R)=>{B.updateMatrixWorld(!0);let U=R===0?-1:1;for(let V=0;V<ie;V++)for(let I=0;I<re;I++){let H=U*(-Zt/2+Se/2+V*Se)*-1,$=-(gi-Ue+.8)/2+k/2+I*k,ot=new F(H,.06,$).clone().applyMatrix4(B.matrixWorld),ht=new je().setFromRotationMatrix(new ve().extractRotation(B.matrixWorld));if(ht.multiply(new je().setFromAxisAngle(new F(0,0,1),U*.06)),te.push({pos:ot,q:ht,ritardo:V/ie*.85+I*.004+R*.02}),Ji(V*41+I*7+R)>.07){let W=ht.clone().multiply(new je().setFromAxisAngle(new F(0,1,0),(Ji(V+I*3)-.5)*.25));ge.push({pos:ot.clone().add(new F(0,(Ji(I+V)-.5)*.04,0)),q:W,ritardo:(1-V/ie)*.85+I*.003,tono:Ji(V*3+I)})}}}),i.tegoleNuove=ta({colore:Ge.coppoNuovo,ruvido:.75,caduta:1.4,durata:.15,varia:.14}),i.tegoleVecchie=ta({colore:Ge.coppoVecchio,ruvido:1,caduta:1.6,durata:.15,varia:.35,togli:!0}),i.tegoleVecchie.userData.u.uPosa.value=0,i.tegoleNuove.side=i.tegoleVecchie.side=yn;let kt=Ll(me(.155*Ht),i.tegoleNuove,te),yt=Ll(me(.155*Ht),i.tegoleVecchie,ge);kt.castShadow=yt.castShadow=!0,kt.userData.servizio=yt.userData.servizio="rifacimento-tetti",n.add(kt,yt),await e();let Qt=new De({color:"#6b4a36",roughness:.45,metalness:.75});[-1,1].forEach(B=>{let R=new Kn(.09,.09,gi-Ue+.9,10,1,!0,0,Math.PI);R.rotateX(Math.PI/2),R.rotateZ(-Math.PI/2);let U=new de(R,Qt);Qt.side=yn,U.position.set(B*6.7,Kt-.22,-.1),n.add(U);let V=new de(new Kn(.05,.05,Kt-.3,8),Qt);V.position.set(B*6.3,(Kt-.3)/2+.05,Ue-.12),V.castShadow=!0,n.add(V)}),await e();{let B=[],R=[],U=[-3.45,-1.72,0,1.72,3.45],V=[6.55,7.5],I=5,H=2,$=new je().setFromAxisAngle(new F(1,0,0),Math.PI/2),ut=new je().setFromAxisAngle(new F(0,0,1),Math.PI/2);for(let X=0;X<I;X++){let j=.14+X*H,ft=X/I;U.forEach((nt,pt)=>{V.forEach(Vt=>B.push({pos:new F(Vt,j+H/2,nt),sy:H,ritardo:ft*.8+pt*.01})),B.push({pos:new F(7.02,j+H,nt),q:ut,sy:.95,ritardo:ft*.8+.1}),pt<U.length-1&&(V.forEach(Vt=>B.push({pos:new F(Vt,j+H,nt+.86),q:$,sy:1.72,ritardo:ft*.8+.08})),B.push({pos:new F(7.5,j+H+1,nt+.86),q:$,sy:1.72,ritardo:ft*.8+.14}),R.push({pos:new F(7.02,j+H+.05,nt+.86),ritardo:ft*.8+.12}))})}let ot=new Kn(.027,.027,1,6);i.ponteggioTubi=ta({colore:"#9aa0a3",ruvido:.35,caduta:.9,durata:.2,varia:.1}),i.ponteggioTubi.metalness=.85;let ht=Ll(ot,i.ponteggioTubi,B),W=new ti;B.forEach((X,j)=>{W.position.copy(X.pos),W.quaternion.copy(X.q||new je),W.scale.set(1,X.sy,1),W.updateMatrix(),ht.setMatrixAt(j,W.matrix)}),i.ponteggioTavole=ta({colore:"#a98a5e",ruvido:.8,caduta:.9,durata:.2,varia:.2,venatura:1});let tt=Ll(new Ai(.86,.045,1.68),i.ponteggioTavole,R);ht.castShadow=tt.castShadow=!0,n.add(ht,tt)}await e(),i.cappotti=[];let Pt=(B,R,U)=>{let V=new xi,I=U>0?0:-.16,H=I+.16,$=[i.cappottoMat,i.cappottoMat,i.cappottoMat,i.cappottoMat,D,i.cappottoMat];for(let ut=0;ut<3;ut++){let ot=le[ut],ht=ut===0?.12:ot,W=ot+3;Il(V,"z",Ue-.15,gi,ht,W,I,H,U>0?L(ot):[],i.cappottoMat).forEach(X=>X.material=$)}V.add(Te(I,H,le[3],le[3]+.6,Ue-.15,gi,$)),V.position.x=U>0?R:B,V.userData.servizio="facciate-e-cappotto-termico",V.traverse(ut=>ut.userData.servizio="facciate-e-cappotto-termico"),n.add(V),i.cappotti.push({g:V,verso:U})};Pt(Ye,ii,1),Pt(Ye,ii,-1),i.cappotti.forEach(B=>B.g.scale.x=.05),await e(),i.fronte=[];let Ot=Qr({vecchio:"#ffffff",nuovo:"#ffffff",asse:new F(0,-1,0),da:-20,a:20,bicolore:!0,trama:.05});Ot.userData.u.uFronte.value=1;let C=i.vetroNuovo;for(let B=0;B<3;B++){let R=new xi,U=le[B],V=B===0?.12:U-.3,I=[{c:-3.8,w:1.3,y0:U+.9,y1:U+2.25},{c:-.2,w:1,y0:B===0?U:U+.9,y1:U+2.25},{c:3.4,w:1.6,y0:U+.9,y1:U+2.25}];if(Il(R,"x",Ye-.16,ii+.16,V,U+Iu,0,.3,I,Ot),I.forEach(H=>{R.add(Te(H.c-H.w/2+.05,H.c+H.w/2-.05,H.y0+.05,H.y1-.05,.12,.14,C,!1)),R.add(Te(H.c-.03,H.c+.03,H.y0,H.y1,.1,.18,Rt,!1)),R.add(Te(H.c-H.w/2,H.c+H.w/2,H.y0-.03,H.y0,.1,.18,Rt,!1)),R.add(Te(H.c-H.w/2,H.c+H.w/2,H.y1,H.y1+.03,.1,.18,Rt,!1)),B>0&&R.add(Te(H.c-H.w/2-.1,H.c+H.w/2+.1,H.y0-.06,H.y0-.02,.1,.45,jt,!1))}),B>0){R.add(Te(1.5,5.3,U-.3,U-.12,.3,1.5,jt)),R.add(Te(1.5,5.3,U+.85,U+.9,1.45,1.5,Rt,!1));for(let H=1.6;H<5.3;H+=.42)R.add(Te(H,H+.03,U-.12,U+.85,1.46,1.49,Rt,!1))}R.position.z=gi-.02,R.userData.servizio="facciate-e-cappotto-termico",R.visible=!1,n.add(R),i.fronte.push(R)}{let B=new Ei,R=le[3]-.3,U=new Float32Array([Ye-.16,R,0,ii+.16,R,0,ii+.16,le[3]+.6,0,Ye-.16,R,0,ii+.16,le[3]+.6,0,Ye-.16,le[3]+.6,0,Ye-.16,le[3]+.6,0,ii+.16,le[3]+.6,0,0,Pl-.12,0]);B.setAttribute("position",new zi(U,3)),B.computeVertexNormals();let V=new de(B,Ot);V.position.z=gi+.28,V.visible=!1,V.castShadow=!0,V.userData.servizio="facciate-e-cappotto-termico",n.add(V),i.frontone=V}await e(),i.arredi=[];let b=(B,R,U,V,I,H,$,ut=.06)=>{let ot=new de(new Cu(B,R,U,2,ut),new De({color:V,roughness:.8}));ot.position.set(I,H+R/2,$),ot.castShadow=!0,ot.receiveShadow=!0,ot.scale.setScalar(1e-4),n.add(ot),i.arredi.push(ot)};b(3.6,.9,.62,"#e9e7e2",-3.5,le[0],-2.85),b(1.4,.75,.9,"#9a7b5b",-3.4,le[0],.6),b(2.4,.42,.95,"#56616a",2.4,le[0],-1.2,.12),b(2.4,.5,.25,"#56616a",2.4,le[0]+.4,-1.6,.1),b(1.7,.55,.75,"#f5f6f5",-4.6,le[1],1.8,.14),b(.8,.82,.5,"#f5f6f5",-3.2,le[1],-2.95),b(2.6,.42,1,"#b8a58e",1.6,le[1],.9,.12),b(1.2,.4,.7,"#2f363b",4.1,le[1],-1.4),b(1.7,.5,2.1,"#e7e1d6",-3.6,le[2],-1.8,.1),b(1.9,.5,2.1,"#d9d3c8",2.4,le[2],-1.9,.1),b(1.9,.9,.12,"#8a7158",2.4,le[2],-3.08),i.luciInterne=[0,1,2].map(B=>{let R=new Ia("#ffc78a",0,9,1.6);return R.position.set(.5,le[B]+2.3,.5),n.add(R),R}),await e();let Z=t?140:360,dt=new Float32Array(Z*3),lt=new Float32Array(Z);for(let B=0;B<Z;B++)dt[B*3]=Ye+.5+Ji(B)*(ii-Ye-1),dt[B*3+1]=.4+Ji(B+100)*9,dt[B*3+2]=Ue+.5+Ji(B+200)*6.5,lt[B]=Ji(B+300)*6.28;let _t=new Ei;return _t.setAttribute("position",new zi(dt,3)),_t.setAttribute("aFase",new zi(lt,1)),i.polvere=new Sa(_t,new Ci({transparent:!0,depthWrite:!1,blending:Fa,uniforms:{uT:{value:0},uA:{value:1},uPx:{value:1}},vertexShader:`attribute float aFase; uniform float uT; uniform float uPx; varying float vA;
        void main(){
          vec3 p = position;
          p.x += sin(uT * 0.21 + aFase) * 0.35; p.y += sin(uT * 0.13 + aFase * 1.7) * 0.25 + mod(uT * 0.05 + aFase, 1.0) * 0.2;
          p.z += cos(uT * 0.17 + aFase) * 0.3;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = (2.0 + 2.5 * fract(aFase * 3.7)) * uPx * (16.0 / -mv.z);
          vA = 0.35 + 0.65 * (0.5 + 0.5 * sin(uT * 0.8 + aFase * 4.0));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`uniform float uA; varying float vA;
        void main(){ vec2 c = gl_PointCoord - 0.5; float d = dot(c, c); if (d > 0.25) discard;
          gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * 0.55, (1.0 - d * 4.0) * vA * uA); }`})),i.polvere.frustumCulled=!1,s.add(i.polvere),i.interattivi=[],n.traverse(B=>{B.isMesh&&B.userData.servizio&&i.interattivi.push(B)}),i.serramenti.forEach(B=>B.nuovo.g.traverse(R=>{R.userData.servizio="serramenti",R.isMesh&&i.interattivi.push(R)})),i.fronte.forEach(B=>B.traverse(R=>{R.isMesh&&(R.userData.servizio=R.material===C||R.material===Rt?"serramenti":"facciate-e-cappotto-termico",i.interattivi.push(R))})),i.falde.forEach(B=>B.traverse(R=>{R.isMesh&&(R.userData.servizio="rifacimento-tetti",i.interattivi.push(R))})),i.cappotti.forEach(B=>B.g.traverse(R=>{R.isMesh&&(R.userData.servizio="facciate-e-cappotto-termico",i.interattivi.push(R))})),i.interattivi.push(kt),i}var Vs=s=>s<=0?0:s>=1?1:1-Math.pow(1-s,3),ps=s=>Math.min(1,Math.max(0,s));function E_(s,t,e){s.tramezzoMat.userData.u.uFronte.value=t.tramezzo,s.tappoPorta.userData.u.uFronte.value=t.porta,s.filiVecchi.visible=t.vecchiFili>.01,s.filiVecchi.scale.setScalar(Math.max(.001,t.vecchiFili)),s.filiVecchi.position.set(0,(1-t.vecchiFili)*.4,0),s.cavi.forEach((n,r)=>{n.userData.u.uTraccia.value=ps(t.cavi*1.25-r%5*.06),n.userData.u.uLuce.value=t.impiantiLuce}),s.tubi.forEach((n,r)=>{n.userData.u.uTraccia.value=ps(t.tubi*1.2-r*.05),n.userData.u.uLuce.value=t.impiantiLuce}),s.quadri.forEach((n,r)=>n.emissiveIntensity=ps(t.quadri*3-r)*1.4*(.35+.65*t.impiantiLuce)),s.posa.forEach(n=>n.userData.u.uPosa.value=t.posa),s.pittura.forEach((n,r)=>n.userData.u.uFronte.value=t.pittura[r]),s.serramenti.forEach(n=>{let r=n.f.fuori,o=ps((t.finVecchie-n.ritardo*.5)/.5);n.vecchio.g.visible=o<.999,n.vecchio.g.position.set(n.base.x+r.x*Vs(o)*1.6,n.base.y+Vs(o)*.3,n.base.z+r.z*Vs(o)*1.6);let a=ps((t.finNuove-n.ritardo*.5)/.5);n.nuovo.g.visible=a>.001;let l=Vs(a);n.nuovo.g.position.set(n.base.x+r.x*(1-l)*1.8,n.base.y,n.base.z+r.z*(1-l)*1.8);let c=ps((t.chiusura-n.ritardo*.4)/.6);n.nuovo.ante.forEach(({anta:h,lato:d})=>h.rotation.y=d*(1-Vs(c))*1.1)}),s.tegoleVecchie.userData.u.uPosa.value=t.tettoVecchio,s.tegoleNuove.userData.u.uPosa.value=t.tettoNuovo,s.cappottoMat.userData.u.uFronte.value=t.cappotto,s.ponteggioTubi.userData.u.uPosa.value=t.ponteggio,s.ponteggioTavole.userData.u.uPosa.value=t.ponteggio,s.cappotti.forEach(n=>n.g.scale.x=.05+.95*Vs(ps(t.cappotto*1.4))),s.fronte.forEach((n,r)=>{let o=ps((t.facciata-r*.22)/.56);n.visible=o>.001;let a=Vs(o);n.position.y=(1-a)*-.6,n.position.z=3.48+(1-a)*5.5,n.scale.setScalar(.94+.06*a)});{let n=ps((t.facciata-.6)/.4),r=Vs(n);s.frontone.visible=n>.001,s.frontone.position.z=3.78+(1-r)*5.5}s.arredi.forEach((n,r)=>n.scale.setScalar(Math.max(1e-4,Vs(ps(t.arredi*1.6-r*.05)))));let i=t.sera;s.cielo.material.uniforms.uSera.value=i,s.fog.color.setRGB(.6+.3*i,.7-.05*i,.8-.3*i),s.sole.color.setRGB(1,.94-.24*i,.85-.4*i),s.sole.intensity=4.2-1.4*i,s.sole.position.set(21+5*i,15-6.5*i,17-3*i),s.emi.intensity=.55-.2*i,s.emi.color.setRGB(.89+.08*i,.91-.05*i,.93-.18*i),s.vetroNuovo.emissiveIntensity=t.luci*2.2,s.lampada.emissiveIntensity=t.luci*4,s.luciInterne.forEach(n=>n.intensity=t.luci*14),s.polvere.material.uniforms.uT.value=e,s.polvere.material.uniforms.uA.value=t.polvere,s.polvere.visible=t.polvere>.01&&s.polvereAttiva!==!1}var xp={ristrutturazioni:[2.45,4.9,1.6],"impianti-elettrici-ed-idraulici":[-1.6,2.8,-3.1],rivestimenti:[3.6,3.35,1.4],imbiancature:[-3.2,8.1,-3.15],serramenti:[6.05,5.2,1.7],"rifacimento-tetti":[3.2,11,.5],"facciate-e-cappotto-termico":[6.2,2.4,-2.2]};var yp=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,xw=`
uniform sampler2D tCol; varying vec2 vUv;
void main(){
  vec3 c = texture2D(tCol, vUv).rgb;
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor = vec4(c * smoothstep(0.85, 1.6, l), 1.0);
}`,yw=`
uniform sampler2D tCol; uniform vec2 uDir; varying vec2 vUv;
void main(){
  vec3 s = texture2D(tCol, vUv).rgb * 0.227;
  s += texture2D(tCol, vUv + uDir * 1.385).rgb * 0.316;
  s += texture2D(tCol, vUv - uDir * 1.385).rgb * 0.316;
  s += texture2D(tCol, vUv + uDir * 3.23).rgb * 0.07;
  s += texture2D(tCol, vUv - uDir * 3.23).rgb * 0.07;
  gl_FragColor = vec4(s, 1.0);
}`,Sw=`
uniform sampler2D tCol; uniform sampler2D tDepth; uniform sampler2D tBloom;
uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform float uFuoco; uniform float uCampo; uniform float uSfocatura;
uniform float uBloom; uniform float uTempo; uniform float uGrana; uniform float uEsposizione;
uniform float uAo; uniform float uAberra; uniform float uSera;
varying vec2 vUv;
float lin(float d){ float z = d * 2.0 - 1.0; return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear)); }
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
const vec2 DISCO[12] = vec2[12](
  vec2(-0.326,-0.406), vec2(-0.840,-0.074), vec2(-0.696,0.457), vec2(-0.203,0.621),
  vec2(0.962,-0.195), vec2(0.473,-0.480), vec2(0.519,0.767), vec2(0.185,-0.893),
  vec2(0.507,0.064), vec2(0.896,0.412), vec2(-0.322,-0.933), vec2(-0.792,-0.598));
void main(){
  vec3 c = texture2D(tCol, vUv).rgb;
  float z = lin(texture2D(tDepth, vUv).x);
  // aberrazione cromatica appena accennata verso i bordi, come una lente vera
  if (uAberra > 0.0) {
    vec2 d = (vUv - 0.5) * dot(vUv - 0.5, vUv - 0.5) * uAberra;
    c.r = texture2D(tCol, vUv + d).r;
    c.b = texture2D(tCol, vUv - d).b;
  }
  // occlusione ambientale dalla profondit\xE0: scurisce angoli e punti di contatto.
  // Il confronto \xE8 fatto rispetto al piano locale (pendenza della profondit\xE0), cos\xEC le superfici inclinate non si auto-ombreggiano
  if (uAo > 0.0 && z < uFar * 0.6) {
    float dzx = dFdx(z), dzy = dFdy(z);
    float raggio = uAo * uRes.y / z;
    float occ = 0.0;
    float ang = rnd(vUv * uRes) * 6.2831;
    mat2 rot = mat2(cos(ang), -sin(ang), sin(ang), cos(ang));
    for (int i = 0; i < 12; i++) {
      vec2 o = rot * DISCO[i] * raggio;
      float zs = lin(texture2D(tDepth, vUv + o / uRes).x);
      float atteso = z + dzx * o.x + dzy * o.y;
      float diff = atteso - zs;
      occ += smoothstep(0.03, 0.25, diff) * (1.0 - smoothstep(0.6, 1.6, diff));
    }
    c *= 1.0 - 0.62 * occ / 12.0;
  }
  if (uSfocatura > 0.0) {
    float coc = clamp(abs(z - uFuoco) / uCampo - 0.15, 0.0, 1.0) * uSfocatura;
    if (coc > 0.05) {
      vec3 acc = c; float w = 1.0;
      for (int i = 0; i < 12; i++) {
        vec2 o = DISCO[i] * coc / uRes;
        float zs = lin(texture2D(tDepth, vUv + o).x);
        // un campione pi\xF9 vicino del fuoco non sporca un pixel a fuoco
        float k = zs < z - 0.5 ? 0.35 : 1.0;
        acc += texture2D(tCol, vUv + o).rgb * k; w += k;
      }
      c = acc / w;
    }
  }
  c += texture2D(tBloom, vUv).rgb * uBloom;
  c = aces(c * uEsposizione);
  c = pow(c, vec3(1.0 / 2.2));
  // color grading da pellicola: curva a S, ombre fredde e luci calde, saturazione un filo pi\xF9 alta
  float lu = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.42);
  c += mix(vec3(-0.012, 0.004, 0.022), vec3(0.03, 0.012, -0.03), smoothstep(0.15, 0.85, lu)) * (0.8 + 0.6 * uSera);
  c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.1);
  vec2 q = vUv - 0.5;
  c *= 1.0 - dot(q * vec2(1.0, 1.25), q * vec2(1.0, 1.25)) * 0.7;
  // grana fissa: fa da dithering contro le bande di colore senza sfarfallare quando la scena \xE8 ferma
  c += (rnd(vUv * uRes) - 0.5) * uGrana;
  gl_FragColor = vec4(c, 1.0);
}`,Lu=class{constructor(t,{hdr:e=!0,msaa:i=4}={}){this.r=t,this.tipo=e?Mn:ki,this.scena=new Ti(1,1,{type:this.tipo,format:bn,samples:i}),this.scena.depthTexture=new $n(1,1,Sn);let n={type:this.tipo,minFilter:Si,magFilter:Si};this.a=new Ti(1,1,n),this.b=new Ti(1,1,n),this.cam=new Er,this.quad=new de(new Es(2,2)),this.quad.frustumCulled=!1,this.sq=new $s,this.sq.add(this.quad),this.mSoglia=new Ci({vertexShader:yp,fragmentShader:xw,uniforms:{tCol:{value:null}}}),this.mSfoca=new Ci({vertexShader:yp,fragmentShader:yw,uniforms:{tCol:{value:null},uDir:{value:new Ut}}}),this.mFinale=new Ci({vertexShader:yp,fragmentShader:Sw,uniforms:{tCol:{value:this.scena.texture},tDepth:{value:this.scena.depthTexture},tBloom:{value:this.a.texture},uRes:{value:new Ut(1,1)},uNear:{value:.1},uFar:{value:200},uFuoco:{value:20},uCampo:{value:24},uSfocatura:{value:0},uBloom:{value:.6},uTempo:{value:0},uGrana:{value:.016},uEsposizione:{value:.92},uAo:{value:.55},uAberra:{value:.012},uSera:{value:0}}}),this.bloom=!0,this.dof=!0,this.ao=!0}setSize(t,e){this.scena.setSize(t,e);let i=Math.max(1,Math.round(t/4)),n=Math.max(1,Math.round(e/4));this.a.setSize(i,n),this.b.setSize(i,n),this.mFinale.uniforms.uRes.value.set(t,e),this.qw=i,this.qh=n}passa(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.sq,this.cam)}render(t,e,i,n){let r=this.r;r.setRenderTarget(this.scena),r.render(t,e);let o=this.mFinale.uniforms;if(this.bloom){this.mSoglia.uniforms.tCol.value=this.scena.texture,this.passa(this.mSoglia,this.a);for(let a=0;a<2;a++)this.mSfoca.uniforms.tCol.value=this.a.texture,this.mSfoca.uniforms.uDir.value.set(1/this.qw,0),this.passa(this.mSfoca,this.b),this.mSfoca.uniforms.tCol.value=this.b.texture,this.mSfoca.uniforms.uDir.value.set(0,1/this.qh),this.passa(this.mSfoca,this.a);o.uBloom.value=.55}else o.uBloom.value=0;o.uNear.value=e.near,o.uFar.value=e.far,o.uFuoco.value=n,o.uSfocatura.value=this.dof?5*(r.getPixelRatio()||1):0,o.uTempo.value=i,o.uAo.value=this.ao?.55:0,this.passa(this.mFinale,null)}};Fs.registerPlugin(ee);ee.config({ignoreMobileResize:!0});var Dl=[[0,[20,6.2,35],[0,5.3,0],1],[.09,[18.6,6.4,33],[0,5.3,0],1],[.18,[8.5,7.8,21],[.8,5.4,-.2],.25],[.34,[-3.5,5.2,18],[-1,3.4,-2],0],[.49,[3.5,10.5,15.5],[-.2,2.6,-.6],0],[.62,[-7,8.6,18],[-.6,5.6,-1.2],0],[.73,[20,6.6,13.5],[3.2,5,0],0],[.85,[19,17.5,20],[1,7.8,0],.2],[1,[21.5,5.4,32],[0,5.5,0],1]],Sp=class{constructor(){this.p=Dl.map(n=>n[0]),this.pos=new Fn(Dl.map(n=>new F(...n[1])),!1,"centripetal"),this.guarda=new Fn(Dl.map(n=>new F(...n[2])),!1,"centripetal"),this.n=Dl.length-1,this.sposta=Dl.map(n=>n[3]);let t=this.p,e=this.n,i=[];for(let n=0;n<e;n++)i.push(1/(t[n+1]-t[n]));this.m=[i[0]];for(let n=1;n<e;n++){let r=2*(t[n+1]-t[n])+(t[n]-t[n-1]),o=t[n+1]-t[n]+2*(t[n]-t[n-1]);this.m.push((r+o)/(r/i[n-1]+o/i[n]))}this.m.push(i[e-1])}segmento(t){let e=0;for(;e<this.n-1&&t>this.p[e+1];)e++;let i=this.p[e+1]-this.p[e];return[e,Math.min(1,Math.max(0,(t-this.p[e])/i)),i]}spazio(t){let[e,i]=this.segmento(t),n=i*i*i*(i*(i*6-15)+10);return this.sposta[e]+(this.sposta[e+1]-this.sposta[e])*n}t(t){let[e,i,n]=this.segmento(t),r=i*i,o=r*i,a=(2*o-3*r+1)*e+(o-2*r+i)*n*this.m[e]+(-2*o+3*r)*(e+1)+(o-r)*n*this.m[e+1];return Math.min(1,Math.max(0,a/this.n))}};function Mw(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}function TC(s,t={}){return Mw()?{pronto:bw(s,t).catch(i=>{console.error(i),t.onErrore&&t.onErrore()})}:null}var jr=()=>new Promise(s=>setTimeout(s,0));async function bw(s,t={}){let e=t.fotogramma,i=performance.now(),n=/[?&]tempi\b/.test(location.search),r=W=>n&&console.log(`[hero] ${W}: ${Math.round(performance.now()-i)} ms`),o=s.querySelector(".hero__canvas"),a=JSON.parse(document.getElementById("hero-fasi")?.textContent||"[]"),l=e===void 0&&(window.matchMedia("(pointer: coarse)").matches||window.innerWidth<760),c=new Uh({antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:e!==void 0});c.outputColorSpace=Ki,c.toneMapping=Ua,c.shadowMap.enabled=!0,c.shadowMap.type=Ar,o.appendChild(c.domElement);let h=new $s,d=new Bi(32,1,.5,260);M_(l),await jr(),r("renderer");let f=await T_(h,{leggera:l,pausa:jr});r("scena costruita");let u=new Lu(c,{hdr:!0,msaa:l?0:4}),p=new Io(c),_=[];for(let W of[0,1]){await jr();let tt=new $s,X=f.cielo.material.clone();X.uniforms={uSera:{value:W}},tt.add(new de(new Tr(50,24,12),X)),_.push(p.fromScene(tt,.03).texture)}p.dispose(),r("ambiente"),h.environment=_[0],h.environmentIntensity=.32;let m=0,g=e!==void 0?3:l?1:3,x=g,M=l?1.25:1.5,y=[1,.85,.72,.6],w=0;function T(){u.dof=x>=3&&!l,u.ao=x>=2&&!l,u.bloom=x>=2||l&&x>=1,f.polvereAttiva=x>=1;let W=e!==void 0?1:Math.min(window.devicePixelRatio||1,M)*y[w];Math.abs(c.getPixelRatio()-W)>.001&&(c.setPixelRatio(W),Q()),S=Math.max(S,14)}let v=[],S=90,P=0,A=0,O=!1,N=0,J=0,D=!1;function Y(W){if(e!==void 0||O)return;if(S>0){S--;return}if(v.push(Math.min(W,100)),v.length<36)return;let tt=v.slice().sort((j,ft)=>j-ft),X=tt[tt.length>>1];if(v.length=0,X>19.5){if(A=0,++P<2)return;if(P=0,D&&M>1.5){M=1.5,T();return}N||(N=X);let j=X<N*.88;if(j&&(N=X,J=0),J>=3&&!j){x=g,w=0,O=!0,T();return}if(x===0&&w===y.length-1){O=!0;return}x>0?x--:w++,J++,T()}else P=0,!l&&!D&&x===g&&w===0&&X<10.5&&(window.devicePixelRatio||1)>1.5?++A>=3&&(D=!0,M=2,T()):A=0}let q=1,G=1,at=1;function Q(){q=o.clientWidth||window.innerWidth,G=o.clientHeight||window.innerHeight,at=q/G,c.setSize(q,G,!1);let W=c.getPixelRatio();u.setSize(Math.round(q*W),Math.round(G*W)),d.aspect=at,d.fov=at<1?34:26,d.updateProjectionMatrix(),f.polvere.material.uniforms.uPx.value=W,Qt=!0}let L={ponteggio:0,polvere:1,vecchiFili:1,tramezzo:0,porta:0,cavi:0,tubi:0,quadri:0,impiantiLuce:1,posa:0,pittura:[0,0,0],finVecchie:0,finNuove:0,chiusura:0,tettoVecchio:0,tettoNuovo:0,cappotto:0,arredi:0,facciata:0,sera:0,luci:0},ct=Fs.timeline({paused:!0,defaults:{ease:"none"}}),vt=(W,tt,X,j,ft="power1.inOut")=>ct.to(L,{[W]:j,duration:X-tt,ease:ft},tt);vt("tramezzo",.11,.19,1),vt("porta",.16,.24,1),vt("polvere",.2,.4,0),vt("vecchiFili",.25,.29,0),vt("cavi",.27,.38,1),vt("tubi",.29,.4,1),vt("quadri",.35,.41,1),vt("posa",.43,.555,1),ct.to(L.pittura,{0:1,duration:.05,ease:"power1.inOut"},.565),ct.to(L.pittura,{1:1,duration:.05,ease:"power1.inOut"},.592),ct.to(L.pittura,{2:1,duration:.055,ease:"power1.inOut"},.62),vt("impiantiLuce",.56,.665,0),vt("finVecchie",.685,.72,1),vt("finNuove",.7,.745,1),vt("chiusura",.74,.775,1),vt("tettoVecchio",.785,.825,1),vt("tettoNuovo",.81,.865,1),vt("ponteggio",.768,.8,1),vt("cappotto",.835,.89,1),vt("ponteggio",.89,.915,0),vt("arredi",.87,.905,1),vt("facciata",.905,.958,1),vt("sera",.915,1,1),vt("luci",.95,1,1),ct.to({},{duration:0},1);let St=new Sp,it=new F,mt=new F,Mt=new F,gt={az:0,azT:0,el:0,elT:0},xt=0;function Ct(W,tt){let X=St.t(W);St.pos.getPoint(X,d.position),St.guarda.getPoint(X,it);let j=(at>=1.5?1:1+(1.5/at-1)*.32)*(at<1?1.1:1.2);if(mt.subVectors(d.position,it).multiplyScalar(j),(gt.az||gt.el)&&(mt.applyAxisAngle(new F(0,1,0),gt.az),mt.y+=gt.el*6),xt=(W<.12?1:.35)*(e===void 0&&!l?1:0),mt.x+=Math.sin(tt*.25)*.35*xt,mt.y+=Math.sin(tt*.19)*.18*xt,at>1.15){let ft=St.spazio(W)*Math.min(1,(at-1.15)*2.5)*.36*mt.length()*Math.tan(d.fov*Math.PI/360)*at;Mt.set(mt.z,0,-mt.x).normalize(),it.addScaledVector(Mt,-ft)}d.position.copy(it).add(mt),at<1&&(it.y+=.2*mt.length()*Math.tan(d.fov*Math.PI/360)*St.spazio(W)),d.lookAt(it)}let Ht=Array.from(s.querySelectorAll("[data-servizio]")),wt=s.querySelector(".hero__etichetta"),Wt=wt&&wt.querySelector(".hero__etichetta-testo"),It=s.querySelector("[data-fase-nome]"),Rt=s.querySelector("[data-fase-testo]"),jt=s.querySelector("[data-fase-link]"),Kt=s.querySelector(".hero__avanzamento span"),st=-1,Zt=new F;function Ae(W){let tt=a.findIndex(pt=>W>=pt.da&&W<pt.a);tt<0&&(tt=a.length-1);let X=s.dataset.stato,j=W<(X==="intro"?.08:.055)?"intro":W>(X==="fine"?.915:.935)?"fine":"fasi";if(X!==j&&(s.dataset.stato=j),Kt&&(Kt.style.transform=`scaleX(${W.toFixed(4)})`),tt!==st){st=tt;let pt=a[tt]||{};It&&(It.textContent=pt.nome||""),Rt&&(Rt.textContent=pt.testo||""),jt&&(pt.url?(jt.href=pt.url,jt.hidden=!1,jt.textContent=pt.link||"Scopri il servizio"):jt.hidden=!0),Ht.forEach(Vt=>{let Gt=Vt.dataset.servizio,xe=(pt.servizi||[]).includes(Gt),Be=a.slice(0,tt).some(Ce=>(Ce.servizi||[]).includes(Gt))||j==="fine";Vt.classList.toggle("is-attivo",xe),Vt.classList.toggle("is-fatto",Be&&!xe),xe?Vt.setAttribute("aria-current","step"):Vt.removeAttribute("aria-current")}),Wt&&(Wt.textContent=pt.servizi&&pt.servizi.length&&pt.etichetta||""),s.dataset.fase=String(tt)}let ft=a[tt]||{},nt=ft.servizi&&ft.servizi[0];if(wt&&nt&&xp[nt]&&j==="fasi"){Zt.set(...xp[nt]).project(d);let pt=(Zt.x*.5+.5)*q,Vt=(-Zt.y*.5+.5)*G,Gt=Zt.z<1&&pt>20&&pt<q-40&&Vt>40&&Vt<G-20,xe=(W-ft.da)/(ft.a-ft.da),Be=Gt&&xe>.12&&xe<.92;wt.style.transform=`translate3d(${pt.toFixed(2)}px, ${Vt.toFixed(2)}px, 0)`,wt.classList.toggle("is-visibile",Be);let Ce=wt.classList.contains("is-sinistra");wt.classList.toggle("is-sinistra",pt>q*(Ce?.55:.68))}else wt&&wt.classList.remove("is-visibile")}let me=new Na,te=new Ut,ge=s.querySelector(".hero__suggerimento"),Se=Object.fromEntries(Ht.map(W=>[W.dataset.servizio,{nome:W.dataset.nome||W.textContent.trim(),href:W.getAttribute("href")}])),k=null,ie=null,re=()=>s.dataset.stato==="fine",kt=c.domElement;kt.addEventListener("pointerdown",W=>{re()&&(k={x:W.clientX,y:W.clientY,az:gt.azT,el:gt.elT,mosso:!1})}),window.addEventListener("pointerup",()=>{k&&!k.mosso&&ie&&Se[ie]&&(window.location.href=Se[ie].href),k=null}),kt.addEventListener("pointermove",W=>{if(!re())return;if(k){let ft=W.clientX-k.x,nt=W.clientY-k.y;Math.abs(ft)+Math.abs(nt)>4&&(k.mosso=!0),gt.azT=Math.max(-.95,Math.min(.6,k.az-ft*.005)),W.pointerType==="mouse"&&(gt.elT=Math.max(-.2,Math.min(.5,k.el+nt*.003))),Qt=!0;return}if(W.pointerType!=="mouse")return;let tt=kt.getBoundingClientRect();te.set((W.clientX-tt.left)/tt.width*2-1,-((W.clientY-tt.top)/tt.height)*2+1),me.setFromCamera(te,d);let X=me.intersectObjects(f.interattivi,!1)[0],j=X&&(X.object.userData.servizio||X.object.parent?.userData.servizio);ie=j||null,kt.style.cursor=j?"pointer":"grab",ge&&(j&&Se[j]?(ge.textContent=Se[j].nome,ge.style.transform=`translate3d(${(W.clientX-tt.left).toFixed(0)}px, ${(W.clientY-tt.top).toFixed(0)}px, 0)`,ge.classList.add("is-visibile")):ge.classList.remove("is-visibile"))}),kt.addEventListener("pointerleave",()=>ge&&ge.classList.remove("is-visibile"));let yt=!0,Qt=!0,Pt=-1,Ot=0,C=0,b=!1,Z=performance.now();function dt(W){if(b)return;let tt=(W-Z)/1e3,X=e!==void 0?e:ct.progress();Math.abs(X-Pt)>1e-5&&(Pt=X,C=W,Qt=!0),!re()&&(gt.azT||gt.elT)&&(gt.azT=0,gt.elT=0),gt.az+=(gt.azT-gt.az)*.08,gt.el+=(gt.elT-gt.el)*.08,Math.abs(gt.azT-gt.az)>5e-4&&(Qt=!0);let j=W-C>900&&!k,ft=L.polvere>.01&&f.polvereAttiva!==!1||xt>0;if(j&&!Qt&&(!ft||W-Ot<32))return;let nt=Ot?W-Ot:16;Ot=W,Qt=!1,E_(f,L,tt);let pt=L.sera>.5?1:0;pt!==m&&(m=pt,h.environment=_[pt]),h.environmentIntensity=.32+.3*L.sera,u.mFinale.uniforms.uSera.value=L.sera,Ct(X,tt),Ae(X),u.render(h,d,tt,d.position.distanceTo(it)),j||Y(nt)}if(Q(),T(),e!==void 0){ct.progress(e),document.documentElement.dataset.fotogramma="carica";let W=0,tt=()=>{dt(performance.now()+4e3),++W<4?requestAnimationFrame(tt):(window.__msSagoma=ww(d,q,G),document.documentElement.dataset.fotogramma="pronto")};return requestAnimationFrame(tt),{renderer:c}}let lt=l?null:new y_({lerp:.085,wheelMultiplier:.9,anchors:!0,autoRaf:!1}),_t="",B=()=>{let W=s.getBoundingClientRect(),tt=W.top>0?"prima":W.bottom<window.innerHeight?"dopo":"dentro";tt!==_t&&(_t=tt,s.dataset.pin=tt)};lt&&(s.classList.add("hero--fissata"),B(),lt.on("scroll",()=>{B(),ee.update()}),window.addEventListener("resize",B));let R=W=>lt&&lt.raf(W*1e3);Fs.ticker.add(R),Fs.ticker.lagSmoothing(0);let U=ee.create({trigger:s,start:"top top",end:"bottom bottom",animation:ct,scrub:l?.6:.35}),V=!1,I=()=>{V&&yt&&!document.hidden&&dt(performance.now())};Fs.ticker.add(I);let H=new IntersectionObserver(W=>{yt=W[0].isIntersecting});H.observe(s);let $=new ResizeObserver(()=>Q());$.observe(o);let ut=()=>requestAnimationFrame(()=>{dt(performance.now()),r("primo disegno"),s.classList.add("is-3d-pronto")});await jr();let ot=[];h.traverse(W=>{W.visible=!0,(W.isMesh||W.isPoints)&&ot.push(W)}),ot.forEach(W=>W.visible=!1),u.setSize(32,32);let ht=new Set;for(let W of ot){let tt=[].concat(W.material).map(X=>X.uuid).join()+(W.isInstancedMesh?"i":"")+(W.castShadow?"o":"");ht.has(tt)||(ht.add(tt),W.visible=!0,c.setRenderTarget(u.scena),c.render(h,d),W.visible=!1,await jr())}return c.setRenderTarget(null),u.render(h,d,0,20),await jr(),ot.forEach(W=>W.visible=!0),Q(),r("materiali compilati"),await jr(),V=!0,dt(performance.now()),r("primo disegno"),s.classList.add("is-3d-pronto"),{lenis:lt,vaiA(W){let tt=U.start+(U.end-U.start)*W;lt?lt.scrollTo(tt,{duration:1.6}):window.scrollTo(0,tt)},distruggi(){b=!0,Fs.ticker.remove(I),Fs.ticker.remove(R),U.kill(),lt&&lt.destroy(),s.classList.remove("hero--fissata"),H.disconnect(),$.disconnect(),c.dispose()}}}function ww(s,t,e){let i=(a,l,c)=>{let h=new F(a,l,c).project(s);return`${((h.x*.5+.5)*t).toFixed(1)} ${((-h.y*.5+.5)*e).toFixed(1)}`},n=[],r=(...a)=>n.push("M"+a.map(l=>i(...l)).join("L"));return r([-6,0,3.5],[-6,9.9,3.5],[-6.6,9.75,3.5+.35],[0,12,3.5+.35],[6.6,9.75,3.5+.35],[6,9.9,3.5],[6,0,3.5]),r([6,0,3.5],[6,0,-3.5],[6,9.9,-3.5],[6.6,9.75,-3.85],[0,12,-3.85],[0,12,3.5+.35]),r([6.6,9.75,3.5+.35],[6.6,9.75,-3.85]),[3.3,6.3,9.3].forEach(a=>r([-6,a,3.5],[6,a,3.5])),[.3,3.3,6.3].forEach(a=>r([-1,a,3.5],[-1,a+2.7,3.5])),[.3,3.3,6.3].forEach(a=>[-1.6,1.7].forEach(l=>r([6,a+.9,l-.65],[6,a+2.25,l-.65],[6,a+2.25,l+.65],[6,a+.9,l+.65],[6,a+.9,l-.65]))),r([-14,0,3.5],[14,0,3.5]),n.join("")}export{TC as avvia};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/Observer.js:
  (*!
   * Observer 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/ScrollTrigger.js:
  (*!
   * ScrollTrigger 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
